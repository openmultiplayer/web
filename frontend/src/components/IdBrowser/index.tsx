import Translate, { translate } from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import clsx from "clsx";
import React, { useMemo, useState, type ReactNode } from "react";
import {
  FiAlertTriangle,
  FiCheck,
  FiCode,
  FiCopy,
  FiSearch,
  FiX,
} from "react-icons/fi";

import {
  animations as ANIMATIONS,
  ANIMATION_TRANSLATIONS,
} from "@site/src/data/animations";
import {
  INTERIOR_CATEGORY_TRANSLATIONS,
  INTERIOR_TRANSLATIONS,
  INTERIORS,
} from "@site/src/data/interiors";
import { MAP_ICONS, MAP_ICON_TRANSLATIONS } from "@site/src/data/mapIcons";
import {
  PICKUP_GROUP_TRANSLATIONS,
  PICKUP_TRANSLATIONS,
  PICKUPS,
} from "@site/src/data/pickups";
import {
  WEAPON_SLOT_TRANSLATIONS,
  WEAPON_TRANSLATIONS,
  WEAPONS,
} from "@site/src/data/weapons";

// One searchable, filterable browser for the ID lists in docs/scripting/resources
// (weapons, interiors, map icons, pickups, sounds, SA-MP objects), in the look of the
// vehicle and skin browsers: it reuses their toolbar, filter and card styles from
// ui.css. Every entry is in the server-rendered page, so search engines and the
// Markdown copies still get the whole list.

type Entry = {
  key: string;
  /** What the ID button shows and copies */
  id?: number;
  /** Shown instead of the ID, for ranges ("2–59") */
  idLabel?: string;
  name: string;
  image?: string;
  category?: string;
  facts?: ReactNode[];
  /** A line of code with its own copy button: a constant, or a ready snippet */
  code?: string;
  notes?: string;
  /** One short line in warning colour, for things that break the game */
  warning?: ReactNode;
  /** Where the name links to: the model viewer by default, opened in a new tab */
  href?: string;
  /** Rows: a small label before the name (an animation's library) */
  prefix?: string;
  /** Rows: faint text at the right end (a duration, a version) */
  aside?: string;
  /** Tooltip and tab behaviour for a link that isn't the model viewer */
  hrefTitle?: string;
  internal?: boolean;
  search: string;
};

type Layout = "photo" | "icon" | "row";

const fold = (text: string) =>
  text.toLocaleLowerCase("en").normalize("NFKD").replace(/[̀-ͯ]/g, "");

// Notes come from the old Markdown tables: plain text with [links](../functions/X).
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const Notes = ({ text }: { text: string }) => (
  <p className="omp-idb-notes" title={plain(text)}>
    {text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      return link ? (
        <a key={index} href={link[2]}>
          {link[1]}
        </a>
      ) : (
        <React.Fragment key={index}>{part}</React.Fragment>
      );
    })}
  </p>
);

const useCopy = (): [boolean, (value: string) => void] => {
  const [copied, setCopied] = useState(false);
  return [
    copied,
    (value: string) => {
      navigator.clipboard?.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    },
  ];
};

const copiedLabel = () =>
  translate({
    id: "idBrowser.copied",
    message: "Copied",
    description: "Shown after an ID or code was copied",
  });

const CopyId = ({ id, label }: { id: number; label?: string }) => {
  const [copied, copy] = useCopy();
  return (
    <button
      type="button"
      className={clsx("omp-vehicle-id", copied && "omp-vehicle-id--copied")}
      onClick={() => copy(String(id))}
      title={translate({
        id: "idBrowser.copyId",
        message: "Copy ID",
        description: "Tooltip on an ID button in the ID browsers",
      })}
    >
      {label ?? id}
      {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span className="omp-visually-hidden" aria-live="polite">
        {copied ? copiedLabel() : ""}
      </span>
    </button>
  );
};

const CopyCode = ({ code }: { code: string }) => {
  const [copied, copy] = useCopy();
  return (
    <button
      type="button"
      className={clsx("omp-idb-code", copied && "omp-idb-code--copied")}
      onClick={() => copy(code)}
      title={translate({
        id: "idBrowser.copyCode",
        message: "Copy code",
        description: "Tooltip on a line of code in the ID browsers",
      })}
    >
      <code>{code}</code>
      {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span className="omp-visually-hidden" aria-live="polite">
        {copied ? copiedLabel() : ""}
      </span>
    </button>
  );
};

const CopyCodeIcon = ({ code }: { code: string }) => {
  const [copied, copy] = useCopy();
  return (
    <button
      type="button"
      className={clsx("omp-idb-copycode", copied && "omp-idb-copycode--copied")}
      onClick={() => copy(code)}
      title={`${translate({ id: "idBrowser.copyCode", message: "Copy code", description: "Tooltip on a line of code in the ID browsers" })}: ${code}`}
    >
      {copied ? <FiCheck aria-hidden="true" /> : <FiCode aria-hidden="true" />}
      <span className="omp-visually-hidden">
        {copied
          ? copiedLabel()
          : translate({
              id: "idBrowser.copyCode",
              message: "Copy code",
              description: "Tooltip on a line of code in the ID browsers",
            })}
      </span>
    </button>
  );
};

const Name = ({ entry }: { entry: Entry }) =>
  entry.href ? (
    <a
      href={entry.href}
      {...(entry.internal
        ? {}
        : { target: "_blank", rel: "noopener noreferrer" })}
      title={
        entry.hrefTitle ??
        translate({
          id: "vehicles.viewModel",
          message: "View in the model viewer",
          description:
            "Tooltip on a vehicle card, which opens it in models.open.mp",
        })
      }
    >
      {entry.name}
    </a>
  ) : (
    <>{entry.name}</>
  );

const Card = ({ entry, layout }: { entry: Entry; layout: Layout }) => {
  if (layout === "row") {
    const details = [...(entry.facts ?? [])];
    return (
      <li className="omp-idb-row">
        {entry.id !== undefined ? (
          <CopyId id={entry.id} label={entry.idLabel} />
        ) : (
          <span className="omp-idb-noid">—</span>
        )}
        <span className="omp-idb-row-main">
          <span className="omp-idb-row-name">
            {entry.prefix && (
              <span className="omp-idb-row-prefix">{entry.prefix}</span>
            )}
            <Name entry={entry} />
          </span>
          {(details.length > 0 || entry.notes) && (
            <span className="omp-idb-row-desc">
              {details.map((fact, i) => (
                <span key={i}>{fact}</span>
              ))}
              {entry.notes && <Notes text={entry.notes} />}
            </span>
          )}
        </span>
        {entry.aside && (
          <span className="omp-idb-row-aside">{entry.aside}</span>
        )}
        {entry.code && <CopyCodeIcon code={entry.code} />}
      </li>
    );
  }

  return (
    <li
      className={clsx(
        "omp-vehicle",
        layout === "icon" && "omp-idb-card--icon",
        entry.href && "omp-idb-card--link",
      )}
    >
      {entry.image &&
        (layout === "photo" ? (
          <img
            className="omp-vehicle-photo"
            src={entry.image}
            alt=""
            width={204}
            height={125}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="omp-idb-icon-frame">
            <img
              className="omp-idb-icon"
              src={entry.image}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </span>
        ))}
      <div className="omp-vehicle-body">
        <div className="omp-vehicle-head">
          <h3 className="omp-vehicle-name omp-idb-name" title={entry.name}>
            <Name entry={entry} />
          </h3>
          {entry.id !== undefined ? (
            <CopyId id={entry.id} label={entry.idLabel} />
          ) : (
            <span className="omp-idb-noid">—</span>
          )}
        </div>
        {entry.facts && entry.facts.length > 0 && (
          <ul className="omp-vehicle-facts">
            {entry.facts.map((fact, i) => (
              <li key={i}>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        )}
        {entry.warning && (
          <p className="omp-idb-warning">
            <FiAlertTriangle aria-hidden="true" />
            <span>{entry.warning}</span>
          </p>
        )}
        {entry.code && <CopyCode code={entry.code} />}
        {entry.notes && <Notes text={entry.notes} />}
      </div>
    </li>
  );
};

type BrowserProps = {
  entries: Entry[];
  layout: Layout;
  /** Filter chips, in this order; entries match by their category */
  categories?: string[];
  placeholder: string;
  label: string;
  count: (shown: ReactNode, total: number) => ReactNode;
  /** With more categories than fit as chips: the dropdown's "everything" option */
  allLabel?: string;
};

// Up to this many categories show as chips; more (131 animation libraries) as a dropdown
const MAX_CHIPS = 16;

const IdBrowser = ({
  entries,
  layout,
  categories,
  placeholder,
  label,
  count,
  allLabel,
}: BrowserProps): React.ReactElement => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const indexed = useMemo(
    () => entries.map((entry) => ({ entry, text: fold(entry.search) })),
    [entries],
  );
  const shown = useMemo(() => {
    const q = fold(query.trim());
    return indexed
      .filter(
        ({ entry, text }) =>
          (!category || entry.category === category) &&
          (!q || String(entry.id ?? "").startsWith(q) || text.includes(q)),
      )
      .map(({ entry }) => entry);
  }, [indexed, category, query]);

  // What's shown, split into one section per category, in the categories' order
  const sections = useMemo((): [string | null, Entry[]][] => {
    if (!categories) return [[null, shown]];
    return categories
      .map((name): [string | null, Entry[]] => [
        name,
        shown.filter((entry) => entry.category === name),
      ])
      .filter(([, items]) => items.length > 0);
  }, [categories, shown]);

  const chips = categories
    ?.map(
      (name) =>
        [
          name,
          entries.filter((entry) => entry.category === name).length,
        ] as const,
    )
    .filter(([, n]) => n > 0);

  return (
    <div className="omp-vehicles omp-idb">
      <div className="omp-vehicles-toolbar">
        <label className="omp-vehicles-search">
          <FiSearch aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label={label}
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
        <p className="omp-vehicles-count" aria-live="polite">
          {count(<strong>{shown.length}</strong>, entries.length)}
        </p>
      </div>

      {chips && chips.length > 1 && chips.length <= MAX_CHIPS && (
        <div
          className="omp-vehicles-categories"
          role="group"
          aria-label={translate({
            id: "vehicles.categories",
            message: "Categories",
            description: "Accessible label of the vehicle category filters",
          })}
        >
          <button
            type="button"
            aria-pressed={category === null}
            onClick={() => setCategory(null)}
          >
            <Translate
              id="vehicles.all"
              description="Filter that shows vehicles of every category"
            >
              All
            </Translate>
            <span>{entries.length}</span>
          </button>
          {chips.map(([name, n]) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(category === name ? null : name)}
            >
              {name}
              <span>{n}</span>
            </button>
          ))}
        </div>
      )}

      {chips && chips.length > MAX_CHIPS && (
        <select
          className="omp-select omp-idb-select"
          value={category ?? ""}
          onChange={(e) => setCategory(e.target.value || null)}
          aria-label={translate({
            id: "vehicles.categories",
            message: "Categories",
            description: "Accessible label of the vehicle category filters",
          })}
        >
          <option value="">
            {allLabel ??
              translate({
                id: "vehicles.all",
                message: "All",
                description: "Filter that shows vehicles of every category",
              })}{" "}
            ({entries.length})
          </option>
          {chips.map(([name, n]) => (
            <option key={name} value={name}>
              {name} ({n})
            </option>
          ))}
        </select>
      )}

      {shown.length > 0 ? (
        sections.map(([name, items]) => (
          <section key={name ?? "all"} className="omp-idb-section">
            {name && (
              <h3 className="omp-idb-section-title">
                {name}
                <span>{items.length}</span>
              </h3>
            )}
            <ul
              className={clsx(
                layout === "row" ? "omp-idb-rows" : "omp-vehicles-grid",
                layout === "icon" && "omp-idb-grid--icons",
              )}
            >
              {items.map((entry) => (
                <Card key={entry.key} entry={entry} layout={layout} />
              ))}
            </ul>
          </section>
        ))
      ) : (
        <p className="omp-vehicles-empty">
          <Translate
            id="idBrowser.none"
            description="Shown when nothing in an ID browser matches the search and filters"
          >
            Nothing matches. Try other words, or show every category.
          </Translate>
        </p>
      )}
    </div>
  );
};

const unique = <T,>(values: T[]) => Array.from(new Set(values));
const objectViewer = (model: number) =>
  `https://models.open.mp/?cat=objects&model=${model}`;

// ---- Weapons -------------------------------------------------------------------------

const SLOT_NAMES = [
  "Unarmed",
  "Melee",
  "Pistols",
  "Shotguns",
  "Machine guns",
  "Assault rifles",
  "Rifles",
  "Heavy weapons",
  "Explosives",
  "Equipment",
  "Gifts",
  "Gadgets",
  "Detonator",
];
const slotName = (slot?: number) =>
  slot === undefined ? "Death reasons" : (SLOT_NAMES[slot] ?? `Slot ${slot}`);

export const WeaponBrowser = (): React.ReactElement => {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const translations = WEAPON_TRANSLATIONS[currentLocale] ?? {};
  const slotTranslations = WEAPON_SLOT_TRANSLATIONS[currentLocale] ?? {};
  const slotLabel = (name: string) => slotTranslations[name] ?? name;
  const entries: Entry[] = WEAPONS.map((w, i) => {
    const translated = translations[w.id ?? w.name];
    const name = translated?.name ?? w.name;
    const notes = translated?.notes ?? w.notes;
    const clip = translated?.clip ?? w.clip;
    return {
      key: `${w.id ?? "x"}-${i}`,
      id: w.id,
      name,
      image: w.icon ?? w.death,
      category: slotLabel(slotName(w.slot)),
      facts: [
        w.slot !== undefined && (
          <Translate
            id="idBrowser.weapons.slot"
            values={{ slot: w.slot }}
            description="Weapon slot number. {slot} is a number."
          >
            {"Slot {slot}"}
          </Translate>
        ),
        w.model !== undefined && (
          <Translate
            id="idBrowser.weapons.model"
            values={{ model: w.model }}
            description="Weapon object model. {model} is a number."
          >
            {"Model {model}"}
          </Translate>
        ),
        clip && (
          <Translate
            id="idBrowser.weapons.clip"
            values={{ clip }}
            description="Weapon clip size. {clip} is a number or text."
          >
            {"Clip {clip}"}
          </Translate>
        ),
        w.death && w.icon && (
          <img
            className="omp-idb-death"
            src={w.death}
            alt={translate({
              id: "idBrowser.weapons.deathIcon",
              message: "Kill feed icon",
              description: "Alt text of a weapon's kill feed icon",
            })}
            title={translate({
              id: "idBrowser.weapons.deathIcon",
              message: "Kill feed icon",
              description: "Alt text of a weapon's kill feed icon",
            })}
          />
        ),
      ].filter(Boolean) as ReactNode[],
      code: w.constant,
      notes,
      href: w.model !== undefined ? objectViewer(w.model) : undefined,
      search: [name, w.name, w.constant, notes, w.notes].filter(Boolean).join(" "),
    };
  });
  return (
    <IdBrowser
      entries={entries}
      layout="icon"
      categories={[...SLOT_NAMES.map(slotLabel), slotLabel("Death reasons")]}
      placeholder={translate({
        id: "idBrowser.weapons.search",
        message: "Search by name, ID or WEAPON_ constant",
        description: "Placeholder of the weapon search box",
      })}
      label={translate({
        id: "idBrowser.weapons.label",
        message: "Search weapons",
        description: "Accessible label of the weapon search box",
      })}
      count={(shown, total) => (
        <Translate
          id="idBrowser.weapons.count"
          values={{ shown, total }}
          description="How many weapons the filters show. {shown} and {total} are numbers."
        >
          {"{shown} of {total} weapons and death reasons"}
        </Translate>
      )}
    />
  );
};

// ---- Interiors -----------------------------------------------------------------------

const position = (n: number) => n.toFixed(4);

export const InteriorBrowser = (): React.ReactElement => {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const translations = INTERIOR_TRANSLATIONS[currentLocale] ?? {};
  const categoryTranslations = INTERIOR_CATEGORY_TRANSLATIONS[currentLocale] ?? {};
  const categoryLabel = (category: string) =>
    categoryTranslations[category] ?? category;
  const entries: Entry[] = INTERIORS.map((it, i) => {
    const name = translations[it.name]?.name ?? it.name;
    const category = categoryLabel(it.category);
    return {
      key: `${it.name}-${i}`,
      id: it.interior,
      name,
      image: it.image,
      category,
      facts: [`${position(it.x)}, ${position(it.y)}, ${position(it.z)}`],
      code: `SetPlayerInterior(playerid, ${it.interior});\nSetPlayerPos(playerid, ${position(it.x)}, ${position(it.y)}, ${position(it.z)});`,
      search: `${name} ${it.name} ${category} ${it.category}`,
    };
  });
  return (
    <IdBrowser
      entries={entries}
      layout="photo"
      categories={unique(INTERIORS.map((it) => categoryLabel(it.category)))}
      placeholder={translate({
        id: "idBrowser.interiors.search",
        message: "Search by name or interior ID",
        description: "Placeholder of the interior search box",
      })}
      label={translate({
        id: "idBrowser.interiors.label",
        message: "Search interiors",
        description: "Accessible label of the interior search box",
      })}
      count={(shown, total) => (
        <Translate
          id="idBrowser.interiors.count"
          values={{ shown, total }}
          description="How many interiors the filters show. {shown} and {total} are numbers."
        >
          {"{shown} of {total} interiors"}
        </Translate>
      )}
    />
  );
};

// ---- Map icons -----------------------------------------------------------------------

export const MapIconBrowser = (): React.ReactElement => {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const translations = MAP_ICON_TRANSLATIONS[currentLocale] ?? {};
  const entries: Entry[] = MAP_ICONS.map((icon) => {
    const translated = translations[String(icon.id)];
    const name = translated?.name ?? icon.name;
    const notes = translated?.notes ?? icon.notes;
    return {
      key: String(icon.id),
      id: icon.id,
      name,
      image: icon.icon,
      notes,
      warning: icon.crashesWithLegend && (
        <Translate
          id="idBrowser.mapIcons.crash"
          description="Warning on map icons that crash the game when the map legend is shown"
        >
          Crashes the game when the map is viewed with legends on
        </Translate>
      ),
      search: [name, icon.name, notes, icon.notes].filter(Boolean).join(" "),
    };
  });
  return (
    <IdBrowser
      entries={entries}
      layout="icon"
      placeholder={translate({
        id: "idBrowser.mapIcons.search",
        message: "Search by name or ID",
        description: "Placeholder of the map icon search box",
      })}
      label={translate({
        id: "idBrowser.mapIcons.label",
        message: "Search map icons",
        description: "Accessible label of the map icon search box",
      })}
      count={(shown, total) => (
        <Translate
          id="idBrowser.mapIcons.count"
          values={{ shown, total }}
          description="How many map icons the search shows. {shown} and {total} are numbers."
        >
          {"{shown} of {total} map icons"}
        </Translate>
      )}
    />
  );
};

// ---- Pickups -------------------------------------------------------------------------

export const PickupBrowser = (): React.ReactElement => {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const translations = PICKUP_TRANSLATIONS[currentLocale] ?? {};
  const groupTranslations = PICKUP_GROUP_TRANSLATIONS[currentLocale] ?? {};
  const groupLabel = (group: string) => groupTranslations[group] ?? group;
  const entries: Entry[] = PICKUPS.map((p, i) => {
    const name = translations[String(p.id)]?.name ?? p.name;
    return {
      key: `${p.id}-${i}`,
      id: p.id,
      name,
      image: p.icon,
      category: groupLabel(p.group),
      href: objectViewer(p.id),
      search: `${name} ${p.name}`,
    };
  });
  return (
    <IdBrowser
      entries={entries}
      layout="icon"
      categories={unique(PICKUPS.map((p) => groupLabel(p.group)))}
      placeholder={translate({
        id: "idBrowser.pickups.search",
        message: "Search by name or model ID",
        description: "Placeholder of the pickup search box",
      })}
      label={translate({
        id: "idBrowser.pickups.label",
        message: "Search pickups",
        description: "Accessible label of the pickup search box",
      })}
      count={(shown, total) => (
        <Translate
          id="idBrowser.pickups.count"
          values={{ shown, total }}
          description="How many pickup models the filters show. {shown} and {total} are numbers."
        >
          {"{shown} of {total} pickup models"}
        </Translate>
      )}
    />
  );
};

// ---- Animations ----------------------------------------------------------------------

export const AnimationBrowser = (): React.ReactElement => {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const translations = ANIMATION_TRANSLATIONS[currentLocale] ?? {};
  const entries: Entry[] = ANIMATIONS.map((a) => {
    const translated = translations[String(a.index)];
    const description = translated?.description ?? a.description;
    const notes = translated?.notes ?? a.notes;
    return {
      key: String(a.index),
      id: a.index,
      name: a.name,
      category: a.library,
      facts: description ? [description] : undefined,
      aside: a.duration ? `${a.duration.toFixed(2)} s` : undefined,
      code: `ApplyAnimation(playerid, "${a.library}", "${a.name}", 4.1, false, false, false, false, 0);`,
      notes: notes || undefined,
      href: `/animations?library=${encodeURIComponent(a.library)}&animation=${encodeURIComponent(a.name)}`,
      hrefTitle: translate({
        id: "idBrowser.animations.preview",
        message: "Watch a preview",
        description:
          "Tooltip on an animation's name, which opens its video preview",
      }),
      internal: true,
      search: [a.library, a.name, description, a.description, notes, a.notes]
        .filter(Boolean)
        .join(" "),
    };
  });
  return (
    <IdBrowser
      entries={entries}
      layout="row"
      categories={unique(ANIMATIONS.map((a) => a.library)).sort((a, b) =>
        a.localeCompare(b, "en", { sensitivity: "base" }),
      )}
      allLabel={translate({
        id: "idBrowser.animations.allLibraries",
        message: "All libraries",
        description: "Dropdown option that shows animations of every library",
      })}
      placeholder={translate({
        id: "idBrowser.animations.search",
        message: "Search by library, name, description or index",
        description: "Placeholder of the animation search box",
      })}
      label={translate({
        id: "idBrowser.animations.label",
        message: "Search animations",
        description: "Accessible label of the animation search box",
      })}
      count={(shown, total) => (
        <Translate
          id="idBrowser.animations.count"
          values={{ shown, total }}
          description="How many animations the search shows. {shown} and {total} are numbers."
        >
          {"{shown} of {total} animations"}
        </Translate>
      )}
    />
  );
};

export default IdBrowser;
