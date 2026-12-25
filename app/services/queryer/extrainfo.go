package queryer

import (
	"bytes"
	"context"
	"encoding/binary"
	"errors"
	"fmt"
	"net"
	"net/url"
	"strconv"
	"strings"
	"time"
)

// ExtraInfo is what an open.mp server returns to the 'o' query: the Discord
// invite, banners and logo set in its config.json. The launcher reads the same
// packet (src-tauri/src/query.rs in the launcher repo). Empty fields were not set.
type ExtraInfo struct {
	Discord     string
	BannerLight string
	BannerDark  string
	Logo        string
}

// Limits the launcher applies to each field.
const (
	maxDiscordLength = 50
	maxURLLength     = 160
)

var errExtraInfoMalformed = errors.New("malformed extra info packet")

// QueryExtraInfo sends the open.mp 'o' query to address. Only open.mp servers
// answer it; SA-MP servers ignore it and the call times out.
func QueryExtraInfo(ctx context.Context, address string) (ExtraInfo, error) {
	host, portText, err := net.SplitHostPort(address)
	if err != nil {
		return ExtraInfo{}, err
	}
	port, err := strconv.ParseUint(portText, 10, 16)
	if err != nil {
		return ExtraInfo{}, fmt.Errorf("invalid port %q: %w", portText, err)
	}

	ips, err := net.DefaultResolver.LookupIP(ctx, "ip4", host)
	if err != nil || len(ips) == 0 {
		return ExtraInfo{}, fmt.Errorf("could not resolve %q: %w", host, err)
	}
	ip := ips[0].To4()

	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()

	var d net.Dialer
	conn, err := d.DialContext(ctx, "udp4", net.JoinHostPort(ip.String(), portText))
	if err != nil {
		return ExtraInfo{}, err
	}
	defer conn.Close()
	if deadline, ok := ctx.Deadline(); ok {
		_ = conn.SetDeadline(deadline)
	}

	request := make([]byte, 0, 11)
	request = append(request, 'S', 'A', 'M', 'P')
	request = append(request, ip...)
	request = append(request, byte(port&0xFF), byte(port>>8&0xFF))
	request = append(request, 'o')
	if _, err := conn.Write(request); err != nil {
		return ExtraInfo{}, err
	}

	buf := make([]byte, 2048)
	n, err := conn.Read(buf)
	if err != nil {
		return ExtraInfo{}, err
	}

	return parseExtraInfo(buf[:n])
}

// parseExtraInfo reads the reply: the 11-byte query header, then the Discord
// link, light banner and dark banner, each a little-endian uint32 length
// followed by that many bytes, then an optional logo in the same form.
func parseExtraInfo(packet []byte) (ExtraInfo, error) {
	if len(packet) < 11 || !bytes.Equal(packet[:4], []byte("SAMP")) || packet[10] != 'o' {
		return ExtraInfo{}, errExtraInfoMalformed
	}
	r := bytes.NewReader(packet[11:])

	readString := func(limit uint32) (string, error) {
		var length uint32
		if err := binary.Read(r, binary.LittleEndian, &length); err != nil {
			return "", errExtraInfoMalformed
		}
		if length > limit || int(length) > r.Len() {
			return "", errExtraInfoMalformed
		}
		value := make([]byte, length)
		if _, err := r.Read(value); err != nil && length > 0 {
			return "", errExtraInfoMalformed
		}
		return strings.TrimSpace(string(value)), nil
	}

	var info ExtraInfo
	var err error
	if info.Discord, err = readString(maxDiscordLength); err != nil {
		return ExtraInfo{}, err
	}
	if info.BannerLight, err = readString(maxURLLength); err != nil {
		return ExtraInfo{}, err
	}
	if info.BannerDark, err = readString(maxURLLength); err != nil {
		return ExtraInfo{}, err
	}
	// Older open.mp versions stop before the logo.
	if r.Len() > 4 {
		if info.Logo, err = readString(maxURLLength); err != nil {
			return ExtraInfo{}, err
		}
	}

	info.BannerLight = webURL(info.BannerLight)
	info.BannerDark = webURL(info.BannerDark)
	info.Logo = webURL(info.Logo)
	return info, nil
}

// webURL keeps only absolute http(s) addresses, since these end up in <img src>.
func webURL(value string) string {
	u, err := url.Parse(value)
	if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" {
		return ""
	}
	return u.String()
}
