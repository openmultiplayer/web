import Link from "@docusaurus/Link";
import { useColorMode } from "@docusaurus/theme-common";
import Translate, { translate } from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import LoadingBanner from "@site/src/components/LoadingBanner";
import Modal from "@site/src/components/ui/Modal";
import { Page, PageHeader } from "@site/src/components/ui/Page";
import Tooltip from "@site/src/components/ui/Tooltip";
import { API_ADDRESS } from "@site/src/constants";
import { languageName } from "@site/src/lib/languages";
import { loadServerOrder, type ServerStep } from "@site/src/lib/serverOrder";
import { formatElapsed } from "@site/src/lib/time";
import { weatherInfo, type WeatherKind } from "@site/src/lib/weather";
import { ServerAllData } from "@site/src/types";
import Layout from "@theme/Layout";
import React, { useEffect, useRef, useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaDiscord, FaUserGroup } from "react-icons/fa6";
import {
  FiActivity,
  FiAlertTriangle,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiCheck,
  FiClock,
  FiCloud,
  FiCloudDrizzle,
  FiCloudRain,
  FiCopy,
  FiGlobe,
  FiHash,
  FiImage,
  FiList,
  FiLock,
  FiMap,
  FiMonitor,
  FiMoon,
  FiPlay,
  FiSun,
  FiTag,
  FiWind,
} from "react-icons/fi";
import { IoLanguage } from "react-icons/io5";

import { Icon } from "./LauncherSim";
import { getServers } from "./ServerList";

const API_SERVER = (ip: string) => `${API_ADDRESS}/servers/${ip}`;

const getServer = async (ip: string): Promise<ServerAllData | undefined> => {
  try {
    const r: Response = await fetch(API_SERVER(ip));
    if (!r.ok) return undefined;
    const server: ServerAllData = await r.json();
    return server;
  } catch (e) {
    return undefined;
  }
};

// Rule values are typed in by server owners. Only plain web addresses become links.
const toWebUrl = (value: string | undefined): URL | undefined => {
  const text = value?.trim();
  if (!text) return undefined;
  const withScheme = /^https?:\/\//i.test(text) ? text : text.includes("://") ? "" : `https://${text}`;
  try {
    const url = new URL(withScheme);
    return url.hostname.includes(".") ? url : undefined;
  } catch {
    return undefined;
  }
};

const bareHost = (url: URL) => url.hostname.replace(/^www\./i, "").toLowerCase();

// The weburl a server gets when its owner never set one.
const DEFAULT_WEBURLS = new Set(["open.mp", "sa-mp.com", "sa-mp.mp"]);

// Servers name this rule themselves: "discord", "Discord", "discord.invite".
const isDiscordRule = (rule: string) => /^discord(\.invite)?$/i.test(rule);

const isOpenMp = (url: URL) => bareHost(url) === "open.mp" || bareHost(url).endsWith(".open.mp");

const usePrefersReducedMotion = (): boolean => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
};

// Draws the image's first frame onto the canvas, so an animated GIF holds still.
const freezeFrame = (image: HTMLImageElement) => {
  const canvas = image.nextElementSibling;
  if (!(canvas instanceof HTMLCanvasElement) || !image.naturalWidth) return;
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  canvas.getContext("2d")?.drawImage(image, 0, 0);
};

// An image a server hosts. It loads from the server's own site, so it sends no
// referrer, and it disappears (with its frame) if the address doesn't serve an image.
// With reduced motion on, only its first frame is shown, since banners can be GIFs.
const ServerImage = ({ src, className, frame }: { src: string; className: string; frame?: string }) => {
  const [failed, setFailed] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  useEffect(() => setFailed(false), [src]);
  if (failed) return null;
  const image = reducedMotion ? (
    <>
      <img
        src={src}
        alt=""
        hidden
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={(e) => freezeFrame(e.currentTarget)}
        onError={() => setFailed(true)}
      />
      <canvas className={className} aria-hidden="true" />
    </>
  ) : (
    <img
      src={src}
      alt=""
      className={className}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
  return frame ? <div className={frame}>{image}</div> : image;
};

// The banner for the current theme, falling back to the other one, as the launcher does.
const useBanner = (data: ServerAllData): string | undefined => {
  const { colorMode } = useColorMode();
  const { bannerLight, bannerDark } = data.extra ?? {};
  return colorMode === "dark" ? bannerDark || bannerLight : bannerLight || bannerDark;
};

// The banner again, blurred and faded behind the top of the page, like the
// map behind the homepage hero.
const ServerBackdrop = ({ data }: { data: ServerAllData }) => {
  const banner = useBanner(data);
  if (!banner) return null;
  return <ServerImage src={banner} className="server-backdrop-image" frame="server-backdrop" />;
};

// The servers before and after this one, in the order of the list the reader came
// from. Opened from a shared link, it uses the default server list order instead.
const useNeighbours = (ip: string): { previous?: ServerStep; next?: ServerStep } => {
  const [order, setOrder] = useState<ServerStep[] | undefined>(undefined);

  useEffect(() => {
    const saved = loadServerOrder();
    if (saved?.some((server) => server.ip === ip)) {
      setOrder(saved);
      return undefined;
    }
    let cancelled = false;
    getServers().then((servers) => {
      if (!cancelled) setOrder(servers.map(({ ip, hn }) => ({ ip, hn })));
    });
    return () => {
      cancelled = true;
    };
  }, [ip]);

  const index = order?.findIndex((server) => server.ip === ip) ?? -1;
  if (!order || index === -1) return {};
  return { previous: order[index - 1], next: order[index + 1] };
};

const ServerNav = ({ ip, from }: { ip: string; from?: string }) => {
  const { previous, next } = useNeighbours(ip);
  const href = (server: ServerStep) => `/servers?ip=${encodeURIComponent(server.ip)}${from ? `&from=${from}` : ""}`;
  const step = (server: ServerStep | undefined, direction: "previous" | "next") => {
    const label =
      direction === "previous" ? (
        <Translate id="serverInfo.nav.previous" description="Button to the previous server in the list">Previous</Translate>
      ) : (
        <Translate id="serverInfo.nav.next" description="Button to the next server in the list">Next</Translate>
      );
    const content = (
      <>
        {direction === "previous" && <FiChevronLeft aria-hidden="true" />}
        <span>{label}</span>
        {direction === "next" && <FiChevronRight aria-hidden="true" />}
      </>
    );
    if (!server) {
      return (
        <span className="server-nav-step" aria-disabled="true">
          {content}
        </span>
      );
    }
    const name = server.hn.trim() || server.ip;
    return (
      <Link
        to={href(server)}
        className="server-nav-step"
        rel={direction === "previous" ? "prev" : "next"}
        title={name}
        aria-label={
          direction === "previous"
            ? translate(
                { id: "serverInfo.nav.previousLabel", message: "Previous server: {server}", description: "Accessible label of the previous server button. {server} is its name." },
                { server: name },
              )
            : translate(
                { id: "serverInfo.nav.nextLabel", message: "Next server: {server}", description: "Accessible label of the next server button. {server} is its name." },
                { server: name },
              )
        }
      >
        {content}
      </Link>
    );
  };

  if (!previous && !next) return null;

  return (
    <nav
      className="server-nav-steps"
      aria-label={translate({ id: "serverInfo.nav.label", message: "Other servers", description: "Accessible label for the previous/next server buttons" })}
    >
      {step(previous, "previous")}
      {step(next, "next")}
    </nav>
  );
};

const BackLink: React.FC<{ to: string }> = ({ to }) => {
  const isPartners = to === "/partners";

  return (
    <Link to={to} className="server-back">
      {isPartners ? (
        <Translate id="serverInfo.backToPartners" description="Back to partners link">← Back to Partner Servers</Translate>
      ) : (
        <Translate id="serverInfo.backToServers" description="Back to servers link">← Back to Servers</Translate>
      )}
    </Link>
  );
};

// A link a server put in its rules. Before leaving, the reader is told the site is
// the server's own, not open.mp's.
const ServerProvidedLink = ({
  url,
  serverName,
  className,
  children,
}: {
  url: URL;
  serverName: string;
  className?: string;
  children: ReactNode;
}) => {
  const [confirming, setConfirming] = useState(false);
  const href = url.toString();

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isOpenMp(url) || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setConfirming(true);
  };

  return (
    <>
      <a href={href} target="_blank" rel="noopener noreferrer nofollow ugc" className={className} onClick={onClick}>
        {children}
        <FiArrowUpRight className="server-link-arrow" aria-hidden="true" />
      </a>
      {confirming && (
        <Modal
          title={<Translate id="serverInfo.leaving.title" description="Title of the dialog shown before opening a link a server provided">Leaving open.mp</Translate>}
          icon={<FiAlertTriangle aria-hidden="true" />}
          onClose={() => setConfirming(false)}
        >
          <p className="omp-modal-text">
            <Translate
              id="serverInfo.leaving.body"
              description="Explains that a link given by a server leads to a site open.mp does not run. {server} is the server name."
              values={{ server: <strong>{serverName}</strong> }}
            >
              {"This link was added by {server}. It goes to a site open.mp doesn't run or check."}
            </Translate>
          </p>
          <p className="omp-modal-text">
            <Translate
              id="serverInfo.leaving.support"
              description="Tells readers to ask the server, not open.mp, about the server's own matters"
            >
              For anything about this server, like applications, factions or bans, ask the server's own staff. open.mp can't help with those.
            </Translate>
          </p>
          <div className="server-address server-address--url">
            <span className="server-address-text">
              {url.protocol}//<strong>{url.host}</strong>
              {url.pathname === "/" ? "" : url.pathname}
              {url.search}
            </span>
          </div>
          <div className="omp-modal-actions">
            <button type="button" className="button button--secondary" onClick={() => setConfirming(false)}>
              <Translate id="serverInfo.leaving.back" description="Button that cancels opening an outside link">Go back</Translate>
            </button>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer nofollow ugc"
              className="button button--primary"
              onClick={() => setConfirming(false)}
            >
              <Translate id="serverInfo.leaving.continue" description="Button that opens an outside link">Visit site</Translate>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </Modal>
      )}
    </>
  );
};

const useNow = (intervalMs = 60_000): number | null => {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return now;
};

const playersLine = (data: ServerAllData) => (
  <span className="server-meta-item">
    <FaUserGroup className="server-meta-icon server-meta-icon--accent" aria-hidden="true" />
    <span>
      <Translate
        id="serverInfo.players"
        description="Players online, under the server name. {count} is the number online, {max} the slots."
        values={{ count: <strong>{data.core.pc}</strong>, max: data.core.pm }}
      >
        {"{count}/{max} players"}
      </Translate>
    </span>
  </span>
);

const ServerMeta = ({ data, locale }: { data: ServerAllData; locale: string }) => {
  const website = toWebUrl(data.ru?.weburl);
  const showWebsite = website && !DEFAULT_WEBURLS.has(bareHost(website));
  const language = data.core.la?.trim();
  const discordRule = Object.entries(data.ru ?? {}).find(([key]) => isDiscordRule(key))?.[1];
  const discord = toWebUrl(data.extra?.discord || discordRule);

  return (
    <>
      {playersLine(data)}
      {language && language !== "-" && (
        <span className="server-meta-item" title={language}>
          <IoLanguage className="server-meta-icon" aria-label={translate({ id: "serverInfo.language", message: "Language", description: "Language label" })} />
          <span>{languageName(language, locale)}</span>
        </span>
      )}
      {/* The server's own links, as buttons on their own line so they're hard to miss. */}
      {(showWebsite || discord) && (
        <div className="server-links">
          {showWebsite && (
            <Tooltip content="weburl">
              <ServerProvidedLink url={website} serverName={data.core.hn} className="server-link">
                <FiGlobe className="server-link-icon" aria-hidden="true" />
                <span className="server-link-label">{bareHost(website) + (website.pathname === "/" ? "" : website.pathname)}</span>
              </ServerProvidedLink>
            </Tooltip>
          )}
          {discord && (
            <ServerProvidedLink url={discord} serverName={data.core.hn} className="server-link server-link--discord">
              <FaDiscord className="server-link-icon" aria-hidden="true" />
              <span className="server-link-label">Discord</span>
            </ServerProvidedLink>
          )}
        </div>
      )}
    </>
  );
};

const AddressBox = ({ address }: { address: string }) => {
  const [hasCopied, setHasCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard?.writeText(address);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <div className="server-address">
      <span className="server-address-text">{address}</span>
      <button type="button" className="server-address-copy" onClick={onCopy}>
        {hasCopied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
        <span>
          {hasCopied ? (
            <Translate id="serverInfo.copied" description="Copied server address state">Copied</Translate>
          ) : (
            <Translate id="serverInfo.copy" description="Copy server address state">Copy</Translate>
          )}
        </span>
      </button>
    </div>
  );
};

// How long to wait for omp:// to take focus away before trying samp:// instead.
const PROTOCOL_FALLBACK_MS = 1500;

// omp:// hands the address to the open.mp launcher. A browser can't report whether a
// protocol link opened anything, so if the page keeps focus (no handler, no "open app?"
// prompt) we retry with samp://, which the legacy SA-MP client also handles. A small
// card wishes a good game and points to the launcher if nothing happened.
const JoinButton = ({ data, address }: { data: ServerAllData; address: string }) => {
  const [joined, setJoined] = useState(false);
  const cancelFallback = useRef<(() => void) | null>(null);

  useEffect(() => () => cancelFallback.current?.(), []);

  const join = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Let modified clicks (new tab, copy link) behave like a normal link.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setJoined(true);
    cancelFallback.current?.();

    const stop = () => {
      window.clearTimeout(timer);
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", onHidden);
      cancelFallback.current = null;
    };
    const onHidden = () => document.visibilityState === "hidden" && stop();
    const timer = window.setTimeout(() => {
      stop();
      window.location.href = `samp://${address}`;
    }, PROTOCOL_FALLBACK_MS);

    window.addEventListener("blur", stop);
    document.addEventListener("visibilitychange", onHidden);
    cancelFallback.current = stop;
    window.location.href = `omp://${address}`;
  };

  return (
    <>
      <a href={`omp://${address}`} className="button button--primary server-join" onClick={join}>
        <FiPlay aria-hidden="true" />
        <Translate id="serverInfo.join" description="Button that opens the game and joins the server">Join</Translate>
      </a>
      {joined && (
        <Modal
          title={<Translate id="serverInfo.joined.title" description="Title of the card shown after pressing Join">Have fun!</Translate>}
          icon={
            data.extra?.logo ? (
              <ServerImage src={data.extra.logo} className="server-joined-logo" />
            ) : (
              <img src="/images/launcher/omp.png" width={22} height={22} alt="" />
            )
          }
          onClose={() => setJoined(false)}
        >
          <p className="omp-modal-text">
            <Translate id="serverInfo.joined.opening" description="Shown after pressing Join, while the launcher opens">
              Your launcher should be opening the game now.
            </Translate>
          </p>
          <dl className="server-joined">
            <dt><Translate id="launcherSim.join.server" description="Launcher preview join dialog">Server</Translate></dt>
            <dd>{data.core.hn}</dd>
            <dt><Translate id="launcherSim.join.address" description="Launcher preview join dialog">Address</Translate></dt>
            <dd>{address}</dd>
            <dt><Translate id="launcherSim.column.players" description="Launcher preview column">Players</Translate></dt>
            <dd>{data.core.pc}/{data.core.pm}</dd>
          </dl>
          <p className="omp-modal-note">
            <Translate
              id="serverInfo.joined.didntWork"
              description="Shown after pressing Join. {retry} opens the server with samp:// instead."
              values={{
                retry: (
                  <a href={`samp://${address}`}>
                    <Translate id="serverInfo.joined.retry" description="Link that retries joining through samp://">Click here</Translate>
                  </a>
                ),
              }}
            >
              {"Didn't work? {retry} to try again."}
            </Translate>
            <br />
            <Translate
              id="serverInfo.joined.download"
              description="Shown after pressing Join, under the retry line. {link} links to the launcher download page."
              values={{
                link: (
                  <Link to="/downloads/launcher" onClick={() => setJoined(false)}>
                    <Translate id="serverInfo.joined.getLauncher" description="Link to the launcher download page">open.mp launcher</Translate>
                  </Link>
                ),
              }}
            >
              {"Still nothing? You may need the {link}."}
            </Translate>
          </p>
        </Modal>
      )}
    </>
  );
};

const ModeCard = ({ data }: { data: ServerAllData }) => (
  <div className="omp-panel server-mode">
    <div className="server-mode-head">
      <span className="server-mode-icon">
        <Icon name="mode" size={22} />
      </span>
      <div className="server-mode-text">
        <span className="omp-label">
          <Translate id="serverInfo.gameMode" description="Game mode label">Game Mode</Translate>
        </span>
        <strong title={data.core.gm}>{data.core.gm || "-"}</strong>
      </div>
    </div>
    <div className="server-mode-tags">
      {data.core.omp ? (
        <span className="server-tag server-tag--accent">
          <img src="/images/launcher/omp.png" width={14} height={14} alt="" />
          {data.core.vn || "open.mp"}
        </span>
      ) : (
        data.core.vn && <span className="server-tag">{data.core.vn}</span>
      )}
      {data.core.pr && (
        <span className="server-tag server-tag--accent">
          <Icon name="partner" size={14} />
          <Translate id="serverInfo.partner" description="Tag shown on partner servers">Partner</Translate>
        </span>
      )}
      {data.core.pa && (
        <span className="server-tag">
          <FiLock aria-hidden="true" />
          <Translate id="serverInfo.passworded" description="Tag shown on servers that need a password">Password</Translate>
        </span>
      )}
    </div>
  </div>
);

const UpdatedLine = ({ lastUpdated, locale }: { lastUpdated: string; locale: string }) => {
  const now = useNow();
  const timestamp = new Date(lastUpdated).getTime();

  if (now === null || Number.isNaN(timestamp)) {
    return null;
  }

  let exact: string;
  try {
    exact = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeStyle: "medium" }).format(timestamp);
  } catch {
    exact = new Date(timestamp).toLocaleString();
  }

  return (
    <p className="server-detail-updated">
      <FiClock aria-hidden="true" />
      <Translate
        id="serverInfo.lastUpdated"
        description="Last updated label"
        values={{
          time: (
            <Tooltip content={exact}>
              <time dateTime={lastUpdated} tabIndex={0} className="server-detail-time">
                {formatElapsed(locale, timestamp, now)}
              </time>
            </Tooltip>
          ),
        }}
      >
        {"Last updated {time} ago"}
      </Translate>
    </p>
  );
};

const WEATHER_ICONS: Record<WeatherKind, IconType> = {
  sun: FiSun,
  cloud: FiCloud,
  rain: FiCloudRain,
  fog: FiCloudDrizzle,
  sand: FiWind,
  night: FiMoon,
};

const RULE_ICONS: Record<string, IconType> = {
  allowed_clients: FiMonitor,
  artwork: FiImage,
  lagcomp: FiActivity,
  mapname: FiMap,
  version: FiTag,
  weather: FiSun,
  weburl: FiGlobe,
  worldtime: FiClock,
};

const WeatherValue = ({ value }: { value: string }) => {
  const [showId, setShowId] = useState(false);
  const weather = weatherInfo(value);
  if (!weather) return <>{value}</>;

  return (
    <button
      type="button"
      className="server-rule-toggle"
      onClick={() => setShowId((shown) => !shown)}
      aria-pressed={showId}
      title={translate({ id: "serverInfo.weatherId", message: "Show the weather ID", description: "Tooltip on a weather name that reveals its numeric ID" })}
    >
      {weather.name}
      {showId && <span className="server-rule-id"> ({weather.id})</span>}
    </button>
  );
};

const RuleValue = ({ rule, value, serverName }: { rule: string; value: string; serverName: string }) => {
  if (rule === "weather") return <WeatherValue value={value} />;
  if (rule === "weburl" || isDiscordRule(rule)) {
    const url = toWebUrl(value);
    if (url) {
      return (
        <ServerProvidedLink url={url} serverName={serverName}>
          {value}
        </ServerProvidedLink>
      );
    }
  }
  return <>{value}</>;
};

const RuleIcon = ({ rule, value }: { rule: string; value: string }) => {
  const RuleIconType =
    rule === "weather" ? WEATHER_ICONS[weatherInfo(value)?.kind ?? "sun"] : isDiscordRule(rule) ? FaDiscord : RULE_ICONS[rule];
  return <span className="server-rule-icon">{RuleIconType && <RuleIconType aria-hidden="true" />}</span>;
};

const Rules = ({ data }: { data: ServerAllData }) => (
  <div className="omp-panel">
    <div className="omp-row omp-row--head">
      <span className="omp-label server-rule-name">
        <FiList aria-hidden="true" />
        <Translate id="serverInfo.rule" description="Rule table header">Rule</Translate>
      </span>
      <span className="omp-label server-rule-name">
        <FiHash aria-hidden="true" />
        <Translate id="serverInfo.value" description="Value table header">Value</Translate>
      </span>
    </div>
    <div className="omp-rows">
      {Object.entries(data.ru).map(([key, value]) => (
        <div key={key} className="omp-row">
          <span className="server-rule-name">
            <RuleIcon rule={key} value={value} />
            {key}
          </span>
          <span>
            <RuleValue rule={key} value={value} serverName={data.core.hn} />
          </span>
        </div>
      ))}
    </div>
  </div>
);

const Info = ({ data }: { data: ServerAllData }) => {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const address = data.dm ?? data.ip;
  const banner = useBanner(data);
  const logo = data.extra?.logo;

  return (
    <article>
      <PageHeader
        title={
          logo ? (
            <span className="server-title">
              <ServerImage src={logo} className="server-logo" />
              <span>{data.core.hn}</span>
            </span>
          ) : (
            data.core.hn
          )
        }
        meta={<ServerMeta data={data} locale={currentLocale} />}
        subtitle={data.description}
        actions={
          <>
            <AddressBox address={address} />
            <JoinButton data={data} address={address} />
          </>
        }
      />
      <div className="server-detail">
        <div className="server-detail-stats">
          <ModeCard data={data} />
          {banner && <ServerImage src={banner} className="server-banner-image" frame="omp-panel server-banner" />}
          <UpdatedLine lastUpdated={data.lastUpdated} locale={currentLocale} />
        </div>
        {data.ru && <Rules data={data} />}
      </div>
    </article>
  );
};

const useServer = (ip: string) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [data, setData] = useState<ServerAllData | undefined>(undefined);

  useEffect(() => {
    if (!ip) return undefined;
    let cancelled = false;

    setLoading(true);
    getServer(ip).then((server) => {
      if (cancelled) {
        return;
      }
      setData(server);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [ip]);

  return { loading, data };
};

const ServerInfoPage = ({ ip, from }: { ip: string; from?: string }) => {
  const { loading, data } = useServer(ip);

  if (!ip) {
    return <LoadingBanner />;
  }

  // Name the page after the server once it has loaded, so tabs, bookmarks and shared
  // links show something better than the address.
  const name = data?.core.hn?.trim();
  const title = name || ip;
  const description =
    data?.description?.trim() ||
    translate(
      {
        id: "serverInfo.metaDescription",
        message: "{server} on open.mp: players online, game mode, rules and the address to join.",
        description: "Page description of a server's page. {server} is the server name or address.",
      },
      { server: title },
    );

  return (
    <Layout title={title} description={description}>
      <div className="server-page">
      {data && <ServerBackdrop data={data} />}
      <Page backdrop={false}>
        <div className="server-nav">
          <BackLink to={from === "partners" ? "/partners" : "/servers"} />
          <ServerNav ip={ip} from={from} />
        </div>
        {loading ? (
          <LoadingBanner />
        ) : data ? (
          <Info data={data} />
        ) : (
          <p className="omp-empty">
            <Translate
              id="serverInfo.notFound"
              description="Shown when a server address is unknown or the server is gone"
            >
              This server could not be found. It may be offline or no longer listed.
            </Translate>
          </p>
        )}
      </Page>
      </div>
    </Layout>
  );
};

export default ServerInfoPage;
