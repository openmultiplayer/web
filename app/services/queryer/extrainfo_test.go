package queryer

import (
	"encoding/binary"
	"testing"
)

// appendLength adds a little-endian uint32 (binary.LittleEndian.AppendUint32
// needs Go 1.19, and CI runs 1.17).
func appendLength(p []byte, n int) []byte {
	var b [4]byte
	binary.LittleEndian.PutUint32(b[:], uint32(n))
	return append(p, b[:]...)
}

func packetWith(fields ...string) []byte {
	p := []byte{'S', 'A', 'M', 'P', 127, 0, 0, 1, 0x61, 0x1e, 'o'}
	for _, f := range fields {
		p = appendLength(p, len(f))
		p = append(p, f...)
	}
	return p
}

func TestParseExtraInfo(t *testing.T) {
	info, err := parseExtraInfo(packetWith(
		"discord.gg/example",
		"https://example.com/light.png",
		"https://example.com/dark.png",
		"https://example.com/logo.png",
	))
	if err != nil {
		t.Fatal(err)
	}
	want := ExtraInfo{
		Discord:     "discord.gg/example",
		BannerLight: "https://example.com/light.png",
		BannerDark:  "https://example.com/dark.png",
		Logo:        "https://example.com/logo.png",
	}
	if info != want {
		t.Fatalf("got %+v, want %+v", info, want)
	}
}

func TestParseExtraInfoWithoutLogo(t *testing.T) {
	info, err := parseExtraInfo(packetWith("", "https://example.com/light.png", ""))
	if err != nil {
		t.Fatal(err)
	}
	if info.BannerLight != "https://example.com/light.png" || info.Logo != "" || info.BannerDark != "" {
		t.Fatalf("unexpected %+v", info)
	}
}

func TestParseExtraInfoDropsNonWebURLs(t *testing.T) {
	info, err := parseExtraInfo(packetWith("", "javascript:alert(1)", "example.com/dark.png", "data:image/png;base64,AAAA"))
	if err != nil {
		t.Fatal(err)
	}
	if info.BannerLight != "" || info.BannerDark != "" || info.Logo != "" {
		t.Fatalf("non-web URLs kept: %+v", info)
	}
}

func TestParseExtraInfoRejectsBadPackets(t *testing.T) {
	tooLong := make([]byte, maxURLLength+1)
	for i := range tooLong {
		tooLong[i] = 'a'
	}
	truncated := packetWith("discord.gg/x")
	truncated = appendLength(truncated, 40) // claims 40 bytes, has none

	cases := map[string][]byte{
		"short":      []byte("SAMP"),
		"wrong type": append(packetWith()[:10], 'r'),
		"too long":   packetWith("", string(tooLong), ""),
		"truncated":  truncated,
	}
	for name, p := range cases {
		if _, err := parseExtraInfo(p); err == nil {
			t.Errorf("%s: expected an error", name)
		}
	}
}
