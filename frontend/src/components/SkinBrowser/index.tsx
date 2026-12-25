import Translate, { translate } from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import clsx from "clsx";
import React, { useMemo, useState } from "react";
import { FiCheck, FiCopy, FiMapPin, FiSearch, FiX } from "react-icons/fi";

import { SKINS, SKIN_TRANSLATIONS, type Skin } from "@site/src/data/skins";

// The skin list as a searchable grid of cards (docs/scripting/resources/skins.md), with
// the same look as the vehicle browser. Each card opens the skin in the open.mp model
// viewer. Every card is in the server-rendered page, for search engines and the
// Markdown copies.

const PHOTOS = "https://assets.open.mp/assets/images/skins";
const viewerUrl = (id: number) => `https://models.open.mp/?cat=skins&model=${id}`;

// Added in SA-MP 0.3.7 RC3; earlier clients don't have them
const isAdditional = (id: number) => id >= 300;

type Gender = "male" | "female";

const fold = (text: string) => text.toLocaleLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

const CopyId = ({ id }: { id: number }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={clsx("omp-vehicle-id", copied && "omp-vehicle-id--copied")}
      onClick={() => {
        navigator.clipboard?.writeText(String(id));
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      title={translate({ id: "vehicles.copyId", message: "Copy ID", description: "Tooltip on a vehicle's ID button" })}
    >
      {id}
      {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span className="omp-visually-hidden" aria-live="polite">
        {copied ? translate({ id: "vehicles.copied", message: "Copied", description: "Shown after a vehicle ID was copied" }) : ""}
      </span>
    </button>
  );
};

const genderLabel = (gender: Gender) =>
  gender === "male"
    ? translate({ id: "skins.male", message: "Male", description: "Skin gender" })
    : translate({ id: "skins.female", message: "Female", description: "Skin gender" });

type ShownSkin = Skin & { label: string; place: string };

const SkinCard = ({ skin }: { skin: ShownSkin }) => (
  <li className="omp-vehicle omp-vehicle--skin">
    <div className="omp-skin-photo-frame">
      <img className="omp-skin-photo" src={`${PHOTOS}/${skin.id}.png`} alt="" width={165} height={300} loading="lazy" decoding="async" />
      {isAdditional(skin.id) && (
        <span className="omp-skin-badge" title={translate({ id: "skins.additionalHint", message: "Added in SA-MP 0.3.7 RC3; older clients don't have it", description: "Tooltip on the badge of skins 300 to 311" })}>
          0.3.7 RC3+
        </span>
      )}
      {/* On the photo, so long names get the card's full width */}
      <span className="omp-skin-id">
        <CopyId id={skin.id} />
      </span>
    </div>
    <div className="omp-vehicle-body">
      <div className="omp-vehicle-head">
        <h3 className="omp-vehicle-name omp-skin-name" title={skin.label}>
          <a
            href={viewerUrl(skin.id)}
            target="_blank"
            rel="noopener noreferrer"
            title={translate({ id: "vehicles.viewModel", message: "View in the model viewer", description: "Tooltip on a vehicle card, which opens it in models.open.mp" })}
          >
            {skin.label}
          </a>
        </h3>
      </div>
      <p className="omp-vehicle-category">{genderLabel(skin.gender)}</p>
      {skin.place !== "-" && (
        <ul className="omp-vehicle-facts">
          <li>
            <FiMapPin aria-hidden="true" />
            <span>{skin.place}</span>
          </li>
        </ul>
      )}
      <code className="omp-vehicle-model" title={translate({ id: "vehicles.modelName", message: "Model name", description: "The game's internal name of a vehicle model" })}>
        {skin.model}
      </code>
    </div>
  </li>
);

export const SkinBrowser = (): React.ReactElement => {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const [query, setQuery] = useState("");
  const [gender, setGender] = useState<Gender | null>(null);

  // Names and locations in the reader's language where the translated page had them
  const skins: ShownSkin[] = useMemo(() => {
    const local = SKIN_TRANSLATIONS[currentLocale];
    return SKINS.map((skin) => ({ ...skin, label: local?.[skin.id]?.[0] ?? skin.name, place: local?.[skin.id]?.[1] ?? skin.location }));
  }, [currentLocale]);

  const shown = useMemo(() => {
    const q = fold(query.trim());
    return skins.filter(
      (s) =>
        (!gender || s.gender === gender) &&
        (!q || String(s.id).startsWith(q) || fold(s.label).includes(q) || fold(s.name).includes(q) || fold(s.model).includes(q) || fold(s.place).includes(q)),
    );
  }, [skins, gender, query]);

  const count = (g: Gender) => skins.filter((s) => s.gender === g).length;

  return (
    <div className="omp-vehicles">
      <div className="omp-vehicles-toolbar">
        <label className="omp-vehicles-search">
          <FiSearch aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={translate({ id: "skins.search", message: "Search by name, ID, model or place", description: "Placeholder of the skin search box" })}
            aria-label={translate({ id: "skins.searchLabel", message: "Search skins", description: "Accessible label of the skin search box" })}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={translate({ id: "vehicles.clearSearch", message: "Clear search", description: "Button that clears the vehicle search" })}
            >
              <FiX aria-hidden="true" />
            </button>
          )}
        </label>
        <p className="omp-vehicles-count" aria-live="polite">
          <Translate
            id="skins.count"
            description="How many skins the filters show. {shown} and {total} are numbers."
            values={{ shown: <strong>{shown.length}</strong>, total: skins.length }}
          >
            {"{shown} of {total} skins"}
          </Translate>
        </p>
      </div>

      <div className="omp-vehicles-categories" role="group" aria-label={translate({ id: "skins.genders", message: "Gender", description: "Accessible label of the skin gender filters" })}>
        <button type="button" aria-pressed={gender === null} onClick={() => setGender(null)}>
          <Translate id="vehicles.all" description="Filter that shows vehicles of every category">All</Translate>
          <span>{skins.length}</span>
        </button>
        {(["male", "female"] as Gender[]).map((g) => (
          <button key={g} type="button" aria-pressed={gender === g} onClick={() => setGender(gender === g ? null : g)}>
            {genderLabel(g)}
            <span>{count(g)}</span>
          </button>
        ))}
      </div>

      {shown.length > 0 ? (
        <ul className="omp-vehicles-grid omp-skins-grid">
          {shown.map((skin) => (
            <SkinCard key={skin.id} skin={skin} />
          ))}
        </ul>
      ) : (
        <p className="omp-vehicles-empty">
          <Translate id="skins.none" description="Shown when no skin matches the search and filters">
            No skins match. Try another name, or show both genders.
          </Translate>
        </p>
      )}
    </div>
  );
};

export default SkinBrowser;
