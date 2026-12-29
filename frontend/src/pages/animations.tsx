import Layout from "@theme/Layout";
import Translate, { translate } from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import clsx from "clsx";
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiCheck, FiCopy, FiSearch, FiX } from "react-icons/fi";
import {
  animations,
  ANIMATION_TRANSLATIONS,
  getAnimation,
  getVideoPath,
  type Animation,
} from "@site/src/data/animations";
import { NoScriptNotice, Page, PageHeader } from "../components/ui/Page";
import styles from "./animations.module.css";

// A searchable list next to a preview. The selection lives in the URL
// (?library=X&animation=Y), which the animation list in the docs links to.

const fold = (text: string) => text.toLowerCase();

const LIBRARIES = Array.from(new Set(animations.map((a) => a.library))).sort((a, b) =>
  a.localeCompare(b, "en", { sensitivity: "base" }),
);
const DEFAULT_ANIMATION = getAnimation("DANCING", "dance_loop") ?? animations[0];

const setUrl = (animation: Animation) => {
  const url = new URL(window.location.href);
  url.searchParams.set("library", animation.library);
  url.searchParams.set("animation", animation.name);
  window.history.replaceState(window.history.state, "", url);
};

const CopyCode = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={clsx("omp-idb-code", styles.code, copied && "omp-idb-code--copied")}
      dir="ltr"
      onClick={() => {
        navigator.clipboard?.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      <code>{code}</code>
      {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span className="omp-visually-hidden" aria-live="polite">
        {copied
          ? translate({ id: "vehicles.copied", message: "Copied", description: "Shown after a vehicle ID was copied" })
          : ""}
      </span>
    </button>
  );
};

const Preview = ({ animation }: { animation: Animation }) => {
  const [failed, setFailed] = useState(false);
  const { library, name, frames, duration, notes } = animation;
  return (
    <>
      <div className={styles.video}>
        {failed ? (
          <p>
            {translate({
              id: "animations.videoUnavailable",
              message: "Video not available",
              description: "Fallback message when an animation video fails to load",
            })}
          </p>
        ) : (
          <video
            src={getVideoPath(library, name)}
            controls
            autoPlay
            loop
            muted
            playsInline
            onError={() => setFailed(true)}
          />
        )}
      </div>

      <div className={styles.head}>
        <span className="omp-idb-row-prefix">{library}</span>
        <h2 className={styles.name}>{name}</h2>
        {animation.description && <p>{animation.description}</p>}
      </div>

      <dl className={styles.facts}>
        <div>
          <dt>
            <Translate id="animations.index" description="Index label">Index:</Translate>
          </dt>
          <dd>{animation.index}</dd>
        </div>
        {frames > 0 && (
          <div>
            <dt>
              <Translate id="animations.frames" description="Frames label">Frames:</Translate>
            </dt>
            <dd>{frames}</dd>
          </div>
        )}
        {duration > 0 && (
          <div>
            <dt>
              <Translate id="animations.duration" description="Duration label">Duration:</Translate>
            </dt>
            <dd>
              {duration}{" "}
              <Translate id="animations.seconds" description="Seconds label">seconds</Translate>
            </dd>
          </div>
        )}
        {notes && (
          <div>
            <dt>
              <Translate id="animations.notes" description="Notes label">Notes:</Translate>
            </dt>
            <dd>{notes}</dd>
          </div>
        )}
      </dl>

      <h3 className="omp-field-label">
        <Translate id="animations.usageExamples" description="Usage examples heading">Usage Examples:</Translate>
      </h3>
      <CopyCode code={`ApplyAnimation(playerid, "${library}", "${name}", 4.1, false, false, false, false, SYNC_ALL);`} />
      <CopyCode code={`ApplyActorAnimation(actorid, "${library}", "${name}", 4.1, false, false, false, false, SYNC_ALL);`} />

      <p className={styles.credits}>
        <Translate id="animations.videoCredits" description="Video credits label">Video credits:</Translate>{" "}
        <a href="https://github.com/leamir/samp-animation-videos" target="_blank" rel="noopener noreferrer">
          leamir
        </a>
      </p>
    </>
  );
};

const Row = memo(
  ({
    animation,
    selected,
    focusable,
    onSelect,
  }: {
    animation: Animation;
    selected: boolean;
    focusable: boolean;
    onSelect: (animation: Animation) => void;
  }) => (
    <li>
      <button
        type="button"
        className={styles.row}
        data-index={animation.index}
        aria-pressed={selected}
        tabIndex={focusable ? 0 : -1}
        onClick={() => onSelect(animation)}
      >
        <span className={styles.rowName}>{animation.name}</span>
        {animation.duration > 0 && (
          <span className="omp-idb-row-aside">{animation.duration.toFixed(2)} s</span>
        )}
        {animation.description && <span className={styles.rowDescription}>{animation.description}</span>}
      </button>
    </li>
  ),
);

const AnimationsViewer = () => {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const [query, setQuery] = useState("");
  const [library, setLibrary] = useState("");
  // Empty until the URL was read, so a shared link doesn't load the default video first
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => {
    const local = ANIMATION_TRANSLATIONS[currentLocale] ?? {};
    return animations.map((original) => {
      const animation = { ...original, ...local[String(original.index)] };
      return {
        animation,
        search: fold(
          [original.library, original.name, original.description, original.notes, animation.description, animation.notes].join(" "),
        ),
      };
    });
  }, [currentLocale]);

  const shown = useMemo(() => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    return items
      .filter(
        ({ animation, search }) =>
          (!library || animation.library === library) &&
          words.every((word) => search.includes(word) || String(animation.index) === word),
      )
      .map(({ animation }) => animation);
  }, [items, library, query]);

  const groups = useMemo(() => {
    const byLibrary = new Map<string, Animation[]>();
    for (const animation of shown) {
      const group = byLibrary.get(animation.library);
      if (group) group.push(animation);
      else byLibrary.set(animation.library, [animation]);
    }
    return LIBRARIES.filter((name) => byLibrary.has(name)).map(
      (name) => [name, byLibrary.get(name) as Animation[]] as const,
    );
  }, [shown]);

  const selected = items.find(({ animation }) => animation.index === selectedIndex)?.animation;
  const focusIndex = shown.some((a) => a.index === selectedIndex) ? selectedIndex : groups[0]?.[1][0].index;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLibrary = params.get("library") ?? "";
    const linked = getAnimation(urlLibrary, params.get("animation") ?? "");
    if (!linked && LIBRARIES.includes(urlLibrary)) {
      setLibrary(urlLibrary);
      setSelectedIndex(animations.find((a) => a.library === urlLibrary)?.index ?? null);
    } else {
      setSelectedIndex((linked ?? DEFAULT_ANIMATION).index);
    }
  }, []);

  // Bring the selected row into view inside the list, without scrolling the page
  const ready = selectedIndex !== null;
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const row = list.querySelector<HTMLElement>('[aria-pressed="true"]');
    list.scrollTop = row
      ? list.scrollTop + row.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientHeight / 3
      : 0;
  }, [ready, query, library]);

  const select = useCallback((animation: Animation) => {
    setSelectedIndex(animation.index);
    setUrl(animation);
    // On phones the video is above the list and may be scrolled out of view
    previewRef.current?.firstElementChild?.scrollIntoView({ block: "nearest" });
  }, []);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    const rows = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    const next = rows[rows.indexOf(document.activeElement as HTMLButtonElement) + step];
    event.preventDefault();
    next?.focus();
    next?.click();
  };

  const searchLabel = translate({
    id: "idBrowser.animations.search",
    message: "Search by library, name, description or index",
    description: "Placeholder of the animation search box",
  });

  return (
    <div className={styles.viewer}>
      <div className={styles.browser}>
        <label className={clsx("omp-vehicles-search", styles.search)}>
          <FiSearch aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchLabel}
            aria-label={searchLabel}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={translate({
                id: "vehicles.clearSearch",
                message: "Clear search",
                description: "Button that clears the vehicle search",
              })}
            >
              <FiX aria-hidden="true" />
            </button>
          )}
        </label>

        <div className={styles.filter}>
          <select
            className="omp-select"
            value={library}
            onChange={(e) => setLibrary(e.target.value)}
            aria-label={translate({ id: "animations.library", message: "Library:", description: "Library label" })}
          >
            <option value="">
              {translate({
                id: "vehicles.all",
                message: "All",
                description: "Filter that shows vehicles of every category",
              })}
            </option>
            {LIBRARIES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <p className="omp-vehicles-count" aria-live="polite">
            <Translate
              id="idBrowser.animations.count"
              values={{ shown: <strong>{shown.length}</strong>, total: animations.length }}
              description="How many animations the search shows. {shown} and {total} are numbers."
            >
              {"{shown} of {total} animations"}
            </Translate>
          </p>
        </div>

        <div ref={listRef} className={styles.list} onKeyDown={onKeyDown}>
          {groups.map(([name, group]) => (
            <section key={name}>
              <h2 className={styles.library}>{name}</h2>
              <ul>
                {group.map((animation) => (
                  <Row
                    key={animation.index}
                    animation={animation}
                    selected={animation.index === selectedIndex}
                    focusable={animation.index === focusIndex}
                    onSelect={select}
                  />
                ))}
              </ul>
            </section>
          ))}
          {shown.length === 0 && (
            <p className={styles.empty}>
              <Translate
                id="idBrowser.none"
                description="Shown when nothing in an ID browser matches the search and filters"
              >
                Nothing matches. Try other words, or show every category.
              </Translate>
            </p>
          )}
        </div>
      </div>

      <div ref={previewRef} className={clsx("omp-panel", styles.preview)}>
        {selected ? <Preview key={selected.index} animation={selected} /> : <div className={styles.video} />}
      </div>
    </div>
  );
};

const AnimationsPage = (): React.ReactElement => (
  <Layout
    title={translate({
      id: "animations.layoutTitle",
      message: "Animations",
      description: "Animations page browser title",
    })}
    description={translate({
      id: "animations.layoutDescription",
      message: "Interactive open.mp (SA-MP) animations viewer with video previews",
      description: "Animations page meta description",
    })}
  >
    <Page>
      <PageHeader
        title={
          <Translate id="animations.title" description="Animations page title">
            open.mp Animations Viewer
          </Translate>
        }
        subtitle={
          <Translate id="animations.subtitle" description="Animations page subtitle">
            Browse and preview all available open.mp animations.
          </Translate>
        }
      />
      <NoScriptNotice>
        <Translate id="noscript.animations" description="Shown on the animations viewer when JavaScript is off">
          Previewing animations needs JavaScript.
        </Translate>
      </NoScriptNotice>
      <AnimationsViewer />
    </Page>
  </Layout>
);

export default AnimationsPage;
