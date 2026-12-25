import Translate, { translate } from "@docusaurus/Translate";
import { usePluralForm } from "@docusaurus/theme-common";
import clsx from "clsx";
import React, { useMemo, useState, type ReactNode } from "react";
import { FiCheck, FiCopy, FiSearch, FiTool, FiUsers, FiX } from "react-icons/fi";

import { VEHICLES, type Vehicle } from "@site/src/data/vehicles";

// The vehicle ID list as a searchable, filterable grid of cards (used on
// docs/scripting/resources/vehicleid.md). Every card is in the server-rendered page, so
// search engines and the Markdown copies still get the whole list.

const PHOTOS = "https://assets.open.mp/assets/images/vehiclePictures";
// The open.mp model viewer, where each vehicle can be turned around in 3D
const viewerUrl = (id: number) => `https://models.open.mp/?cat=vehicles&model=${id}`;

// Category names come from the game's data in English; the labels are translatable.
const CATEGORY_LABELS: Record<string, () => string> = {
  Saloons: () => translate({ id: "vehicles.category.saloons", message: "Saloons", description: "Vehicle category" }),
  Industrial: () => translate({ id: "vehicles.category.industrial", message: "Industrial", description: "Vehicle category" }),
  "Unique Vehicles": () => translate({ id: "vehicles.category.unique", message: "Unique Vehicles", description: "Vehicle category" }),
  "Sport Vehicles": () => translate({ id: "vehicles.category.sport", message: "Sport Vehicles", description: "Vehicle category" }),
  "Public Service": () => translate({ id: "vehicles.category.publicService", message: "Public Service", description: "Vehicle category" }),
  "Off Road": () => translate({ id: "vehicles.category.offRoad", message: "Off Road", description: "Vehicle category" }),
  Bikes: () => translate({ id: "vehicles.category.bikes", message: "Bikes", description: "Vehicle category" }),
  Trailers: () => translate({ id: "vehicles.category.trailers", message: "Trailers", description: "Vehicle category" }),
  Airplane: () => translate({ id: "vehicles.category.airplanes", message: "Airplanes", description: "Vehicle category" }),
  Boats: () => translate({ id: "vehicles.category.boats", message: "Boats", description: "Vehicle category" }),
  Helicopters: () => translate({ id: "vehicles.category.helicopters", message: "Helicopters", description: "Vehicle category" }),
  Lowriders: () => translate({ id: "vehicles.category.lowriders", message: "Lowriders", description: "Vehicle category" }),
  "RC Vehicles": () => translate({ id: "vehicles.category.rc", message: "RC Vehicles", description: "Vehicle category" }),
  "Station Wagons": () => translate({ id: "vehicles.category.stationWagons", message: "Station Wagons", description: "Vehicle category" }),
  Convertibles: () => translate({ id: "vehicles.category.convertibles", message: "Convertibles", description: "Vehicle category" }),
};

const categoryLabel = (category: string) => CATEGORY_LABELS[category]?.() ?? category;

// Biggest categories first, as in the game's own grouping
const CATEGORIES = Object.entries(
  VEHICLES.reduce<Record<string, number>>((counts, v) => ({ ...counts, [v.category]: (counts[v.category] ?? 0) + 1 }), {}),
).sort((a, b) => b[1] - a[1]);

const fold = (text: string) => text.toLocaleLowerCase("en").normalize("NFKD").replace(/[̀-ͯ]/g, "");

const matches = (vehicle: Vehicle, query: string) => {
  if (!query) return true;
  const q = fold(query.trim());
  return String(vehicle.id).startsWith(q) || fold(vehicle.name).includes(q) || fold(vehicle.model).includes(q);
};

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

const Fact = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <li>
    {icon}
    <span>{children}</span>
  </li>
);

const Seats = ({ count }: { count: number }) => {
  const { selectMessage } = usePluralForm();
  return (
    <>
      {selectMessage(
        count,
        translate(
          {
            id: "vehicles.seats",
            message: "{count} seat|{count} seats",
            description:
              'Number of seats in a vehicle. Use as many plural forms (separated by "|") as your language has; {count} is the number.',
          },
          { count },
        ),
      )}
    </>
  );
};

const VehicleCard = ({ vehicle }: { vehicle: Vehicle }) => (
  <li className="omp-vehicle">
    <img
      className="omp-vehicle-photo"
      src={`${PHOTOS}/Vehicle_${vehicle.id}.jpg`}
      alt=""
      width={204}
      height={125}
      loading="lazy"
      decoding="async"
    />
    <div className="omp-vehicle-body">
      <div className="omp-vehicle-head">
        <h3 className="omp-vehicle-name">
          {/* The whole card opens the model viewer (ui.css stretches this link) */}
          <a
            href={viewerUrl(vehicle.id)}
            target="_blank"
            rel="noopener noreferrer"
            title={translate({ id: "vehicles.viewModel", message: "View in the model viewer", description: "Tooltip on a vehicle card, which opens it in models.open.mp" })}
          >
            {vehicle.name}
          </a>
        </h3>
        <CopyId id={vehicle.id} />
      </div>
      <p className="omp-vehicle-category">{categoryLabel(vehicle.category)}</p>
      <ul className="omp-vehicle-facts">
        <Fact icon={<FiUsers aria-hidden="true" />}>
          <Seats count={vehicle.seats} />
        </Fact>
        {vehicle.mods !== "None" && <Fact icon={<FiTool aria-hidden="true" />}>{vehicle.mods}</Fact>}
      </ul>
      <code className="omp-vehicle-model" title={translate({ id: "vehicles.modelName", message: "Model name", description: "The game's internal name of a vehicle model" })}>
        {vehicle.model}
      </code>
    </div>
  </li>
);

export const VehicleBrowser = (): React.ReactElement => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const shown = useMemo(
    () => VEHICLES.filter((v) => (!category || v.category === category) && matches(v, query)),
    [category, query],
  );

  return (
    <div className="omp-vehicles">
      <div className="omp-vehicles-toolbar">
        <label className="omp-vehicles-search">
          <FiSearch aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={translate({ id: "vehicles.search", message: "Search by name, ID or model name", description: "Placeholder of the vehicle search box" })}
            aria-label={translate({ id: "vehicles.searchLabel", message: "Search vehicles", description: "Accessible label of the vehicle search box" })}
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
            id="vehicles.count"
            description="How many vehicles the filters show. {shown} and {total} are numbers."
            values={{ shown: <strong>{shown.length}</strong>, total: VEHICLES.length }}
          >
            {"{shown} of {total} vehicles"}
          </Translate>
        </p>
      </div>

      <div
        className="omp-vehicles-categories"
        role="group"
        aria-label={translate({ id: "vehicles.categories", message: "Categories", description: "Accessible label of the vehicle category filters" })}
      >
        <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)}>
          <Translate id="vehicles.all" description="Filter that shows vehicles of every category">All</Translate>
          <span>{VEHICLES.length}</span>
        </button>
        {CATEGORIES.map(([name, count]) => (
          <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(category === name ? null : name)}>
            {categoryLabel(name)}
            <span>{count}</span>
          </button>
        ))}
      </div>

      {shown.length > 0 ? (
        <ul className="omp-vehicles-grid">
          {shown.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </ul>
      ) : (
        <p className="omp-vehicles-empty">
          <Translate id="vehicles.none" description="Shown when no vehicle matches the search and filters">
            No vehicles match. Try another name, or show all categories.
          </Translate>
        </p>
      )}
    </div>
  );
};

export default VehicleBrowser;
