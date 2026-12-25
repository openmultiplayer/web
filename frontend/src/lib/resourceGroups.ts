// Groups the big flat folders of the docs sidebar by topic, the way the old SA-MP wiki
// did: Scripting → Resources by a hand-made list, Functions and Callbacks by each page's
// first tag. Only the sidebar changes: files and URLs stay where they are. Used by
// sidebarItemsGenerator in docusaurus.config.ts.
//
// Each group has a translation key (sidebar.docsSidebar.category.<key> in
// i18n/<locale>/docusaurus-plugin-content-docs/current.json), so "Player" can exist under
// Resources, Functions and Callbacks at once.

type Group = { key: string; label: string };

const group = (key: string, label: string): Group => ({ key, label });

// Resources: by page
const RESOURCE_GROUPS: [Group, string[]][] = [
  [
    group("resources.ids", "IDs and models"),
    ["vehicleid", "skins", "weaponids", "interiorids", "sound-ids", "weatherid", "pickupids", "samp_objects", "mapicons", "animations", "startingids", "crimelist", "explosionlist", "shopnames", "vendingmachines"],
  ],
  [
    group("resources.player", "Player"),
    ["playerstates", "keys", "specialactions", "fightingstyles", "weaponskills", "weaponslots", "weaponstates", "spectatemodes", "spectatetypes", "bodyparts", "bullethittypes", "boneid", "cameramodes", "cameracutstyles", "markermodes", "recordtypes", "clicksources"],
  ],
  [
    group("resources.vehicles", "Vehicles"),
    ["vehiclecolorid", "original-car-colors", "carcomponentid", "componentslots", "paintjobs", "vehiclehealth", "vehicleinformationtypes", "damagestatus", "doorstates", "lightstates", "panelstates", "tirestates", "vehicle-door-status", "vehicle-light-status", "vehicle-panel-status", "vehicle-tire-status", "landinggearstate"],
  ],
  [
    group("resources.world", "Objects and world"),
    ["mapiconstyles", "pickuptypes", "objecteditionresponsetypes", "selectobjecttypes", "materialtextalignment", "materialtextsizes", "race-checkpoint-types", "path-nodes", "npc-constants", "anglemodes"],
  ],
  [group("resources.text", "Text and colours"), ["colorslist", "hexcolors", "escapecodes", "gametextstyles", "textdraws", "textdrawsprites", "dialogstyles"]],
  [
    group("resources.server", "Server and scripting"),
    ["start", "glossary", "limits", "constants", "callbacks-sequence", "connectionstatus", "networkstats", "pvartypes", "svartypes", "floatroundmodes", "file-modes", "file-seek-whence", "http-error-response-codes", "http-request-methods", "sqlite-open-flags", "download-requests", "opcodes"],
  ],
];

// Functions and callbacks: by the page's first tag
const TAG_GROUPS: [string, string, string[]][] = [
  ["player", "Player", ["player", "player variable", "class", "weapon", "animation", "custom skin", "chat", "dialog"]],
  ["npcs", "NPCs", ["npc"]],
  ["vehicles", "Vehicles", ["vehicle"]],
  ["actors", "Actors", ["actor"]],
  ["objects", "Objects", ["object", "custom model", "camera"]],
  ["textdraws", "Textdraws and menus", ["textdraw", "menu", "gametext"]],
  ["world", "World", ["pickup", "3dtextlabel", "gangzone", "zone", "world", "worldtime", "time", "interior", "explosion"]],
  // Pawn's own built-ins (funcidx, getarg, min/max, properties...) and the server's
  // command-line arguments: not server features, so not under Server
  ["core", "Core", ["core", "arguments"]],
  ["server", "Server", ["server", "server variable", "rule", "gamemode", "filterscript", "rcon", "console", "administration", "network monitoring", "datagram", "ip address", "timer", "http"]],
  ["strings", "Strings", ["string", "encryption"]],
  ["maths", "Maths", ["math", "floating-point"]],
  ["files", "Files and databases", ["sqlite", "file management"]],
];

type Item = { type: string; id?: string; label?: string; items?: Item[]; [key: string]: unknown };
type Doc = { id: string; frontMatter?: { tags?: unknown } };

const firstTag = (doc: Doc | undefined): string | undefined => {
  const tags = doc?.frontMatter?.tags;
  if (!Array.isArray(tags) || tags.length === 0) return undefined;
  const tag = tags[0];
  return (typeof tag === "string" ? tag : (tag as { label?: string })?.label)?.toLowerCase();
};

const isFolder = (item: Item, prefix: string) =>
  item.type === "category" &&
  Array.isArray(item.items) &&
  item.items.length > 0 &&
  item.items.every((child) => child.type === "doc" && typeof child.id === "string" && child.id.startsWith(prefix));

const category = (g: Group, items: Item[]): Item => ({ type: "category", key: g.key, label: g.label, collapsible: true, collapsed: true, items });

// Splits a folder's docs into groups; anything unmatched goes into "Other", so no page
// is ever dropped from the sidebar.
const split = (docs: Item[], groups: [Group, (doc: Item) => boolean][], otherKey: string): Item[] => {
  const used = new Set<Item>();
  const out: Item[] = [];
  for (const [g, test] of groups) {
    const members = docs.filter((doc) => !used.has(doc) && test(doc));
    members.forEach((doc) => used.add(doc));
    if (members.length) out.push(category(g, members));
  }
  const rest = docs.filter((doc) => !used.has(doc));
  if (rest.length) out.push(category(group(otherKey, "Other"), rest));
  return out;
};

export const groupSidebar = <T extends Item>(items: T[], allDocs: Doc[]): T[] => {
  const byId = new Map(allDocs.map((doc) => [doc.id, doc]));
  const walk = (list: Item[]): Item[] =>
    list.map((item) => {
      if (item.type !== "category" || !item.items) return item;

      if (isFolder(item, "scripting/resources/")) {
        const slug = (doc: Item) => (doc.id as string).slice("scripting/resources/".length);
        return { ...item, items: split(item.items, RESOURCE_GROUPS.map(([g, pages]) => [g, (doc: Item) => pages.includes(slug(doc))]), "resources.other") };
      }

      for (const folder of ["functions", "callbacks"]) {
        if (isFolder(item, `scripting/${folder}/`)) {
          const groups: [Group, (doc: Item) => boolean][] = TAG_GROUPS.map(([key, label, tags]) => [
            group(`${folder}.${key}`, label),
            (doc: Item) => tags.includes(firstTag(byId.get(doc.id as string)) ?? ""),
          ]);
          return { ...item, items: split(item.items, groups, `${folder}.other`) };
        }
      }

      return { ...item, items: walk(item.items) };
    });
  return walk(items) as T[];
};
