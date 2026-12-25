import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import { useAllDocsData } from "@docusaurus/plugin-content-docs/client";
import React, { type ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiBox,
  FiCode,
  FiFilm,
  FiHash,
  FiMonitor,
  FiPackage,
  FiPlay,
  FiServer,
  FiTruck,
} from "react-icons/fi";

// The docs Introduction (docs/index.md): where to start for each kind of reader, as
// cards, with live counts of what the reference holds. The sidebar is generated from
// folders and its big categories have no overview pages, so this page is the map.

type Area = {
  icon: IconType;
  title: ReactNode;
  copy: ReactNode;
  links: { to: string; label: ReactNode }[];
};

const AREAS: Area[] = [
  {
    icon: FiServer,
    title: <Translate id="docsIntro.server.title" description="Docs intro card: running a server">Run a server</Translate>,
    copy: (
      <Translate id="docsIntro.server.copy" description="Docs intro card: running a server">
        Install the server, bring a SA-MP gamemode over and set it up.
      </Translate>
    ),
    links: [
      { to: "/docs/server/Installation", label: <Translate id="docsIntro.server.install" description="Docs intro link">Installation and migration</Translate> },
      { to: "/docs/server/config.json", label: "config.json" },
      { to: "/docs/server/LinuxServerInstallation", label: <Translate id="docsIntro.server.linux" description="Docs intro link">Linux server</Translate> },
      { to: "/docs/server/CommonServerIssues", label: <Translate id="docsIntro.server.issues" description="Docs intro link">Common server issues</Translate> },
    ],
  },
  {
    icon: FiCode,
    title: <Translate id="docsIntro.scripting.title" description="Docs intro card: scripting">Scripting</Translate>,
    copy: (
      <Translate id="docsIntro.scripting.copy" description="Docs intro card: scripting">
        The Pawn language and every function, callback and ID list you'll script with.
      </Translate>
    ),
    links: [
      { to: "/docs/scripting/language/Variables", label: <Translate id="docsIntro.scripting.language" description="Docs intro link">Pawn language</Translate> },
      { to: "/docs/scripting/callbacks/OnGameModeInit", label: <Translate id="docsIntro.scripting.callbacks" description="Docs intro link">Callbacks, from OnGameModeInit</Translate> },
      { to: "/docs/server/omp-functions", label: <Translate id="docsIntro.scripting.ompFunctions" description="Docs intro link">What open.mp adds</Translate> },
      { to: "/docs/scripting/resources/vehicleid", label: <Translate id="docsIntro.scripting.resources" description="Docs intro link">IDs: vehicles, skins, weapons...</Translate> },
    ],
  },
  {
    icon: FiMonitor,
    title: <Translate id="docsIntro.client.title" description="Docs intro card: the game client">Client and playing</Translate>,
    copy: (
      <Translate id="docsIntro.client.copy" description="Docs intro card: the game client">
        Commands, settings and fixes for playing on open.mp and SA-MP servers.
      </Translate>
    ),
    links: [
      { to: "/docs/client/ClientCommands", label: <Translate id="docsIntro.client.commands" description="Docs intro link">Client commands</Translate> },
      { to: "/docs/client/CommonClientIssues", label: <Translate id="docsIntro.client.issues" description="Docs intro link">Common client issues</Translate> },
      { to: "/docs/client/ClientOnLinux", label: <Translate id="docsIntro.client.linux" description="Docs intro link">Playing on Linux</Translate> },
    ],
  },
  {
    icon: FiBookOpen,
    title: <Translate id="docsIntro.tutorials.title" description="Docs intro card: tutorials">Tutorials</Translate>,
    copy: (
      <Translate id="docsIntro.tutorials.copy" description="Docs intro card: tutorials">
        Step-by-step guides, from port forwarding to writing plugins.
      </Translate>
    ),
    links: [
      { to: "/docs/tutorials/PortForwarding", label: <Translate id="docsIntro.tutorials.ports" description="Docs intro link">Port forwarding</Translate> },
      { to: "/docs/tutorials/stringmanipulation", label: <Translate id="docsIntro.tutorials.strings" description="Docs intro link">String manipulation</Translate> },
      { to: "/docs/tutorials/PluginDevelopmentGuide", label: <Translate id="docsIntro.tutorials.plugins" description="Docs intro link">Plugin development</Translate> },
    ],
  },
];

type Tool = { icon: IconType; to: string; external?: boolean; name: ReactNode; copy: ReactNode };

// The same tools as the footer's Tools column, each with a line on what it's for.
const TOOLS: Tool[] = [
  {
    icon: FiFilm,
    to: "/animations",
    name: <Translate id="docsIntro.tools.animations" description="Docs intro tool name">Animations</Translate>,
    copy: <Translate id="docsIntro.tools.animations.copy" description="Docs intro tool description">Every animation, with a video preview.</Translate>,
  },
  {
    icon: FiTruck,
    to: "/docs/scripting/resources/vehicleid",
    name: <Translate id="docsIntro.tools.vehicles" description="Docs intro tool name">Vehicles</Translate>,
    copy: <Translate id="docsIntro.tools.vehicles.copy" description="Docs intro tool description">Browse every vehicle model and its ID.</Translate>,
  },
  {
    icon: FiBox,
    to: "https://models.open.mp/",
    external: true,
    name: <Translate id="docsIntro.tools.models" description="Docs intro tool name">Model Viewer</Translate>,
    copy: <Translate id="docsIntro.tools.models.copy" description="Docs intro tool description">Find object models in the open.mp model library.</Translate>,
  },
  {
    icon: FiPlay,
    to: "https://pg.open.mp/",
    external: true,
    name: <Translate id="docsIntro.tools.playground" description="Docs intro tool name">Pawn Playground</Translate>,
    copy: <Translate id="docsIntro.tools.playground.copy" description="Docs intro tool description">Write, compile and run Pawn in your browser.</Translate>,
  },
  {
    icon: FiPackage,
    to: "https://packages.open.mp/",
    external: true,
    name: <Translate id="docsIntro.tools.packages" description="Docs intro tool name">Packages</Translate>,
    copy: <Translate id="docsIntro.tools.packages.copy" description="Docs intro tool description">Find includes and plugins for your gamemode.</Translate>,
  },
  {
    icon: FiHash,
    to: "/uid",
    name: <Translate id="docsIntro.tools.uid" description="Docs intro tool name">UID Generator</Translate>,
    copy: <Translate id="docsIntro.tools.uid.copy" description="Docs intro tool description">Unique IDs for open.mp components.</Translate>,
  },
];

export const DocsIntroTools = (): React.ReactElement => (
  <ul className="omp-docs-tools">
    {TOOLS.map((tool) => {
      const Icon = tool.icon;
      const Arrow = tool.external ? FiArrowUpRight : FiArrowRight;
      return (
        <li key={tool.to}>
          <Link to={tool.to} className="omp-docs-tool">
            <span className="omp-docs-tool-icon" aria-hidden="true">
              <Icon />
            </span>
            <span className="omp-docs-tool-text">
              <span className="omp-docs-tool-name">{tool.name}</span>
              <span className="omp-docs-tool-copy">{tool.copy}</span>
            </span>
            <Arrow className="omp-docs-tool-arrow" aria-hidden="true" />
          </Link>
        </li>
      );
    })}
  </ul>
);

// How many pages each part of the reference has, from the docs themselves.
const useCounts = () => {
  const docs = useAllDocsData().default?.versions[0]?.docs ?? [];
  const count = (folder: string) => docs.filter((doc) => doc.id.startsWith(`${folder}/`)).length;
  return {
    functions: count("scripting/functions"),
    callbacks: count("scripting/callbacks"),
    resources: count("scripting/resources"),
  };
};

export const DocsIntroCards = (): React.ReactElement => {
  const { functions, callbacks, resources } = useCounts();

  return (
    <div className="omp-docs-intro">
      <p className="omp-docs-intro-counts">
        <Translate
          id="docsIntro.counts"
          description="Docs intro: how much the reference holds. Each value is a number."
          values={{ functions: <strong>{functions.toLocaleString()}</strong>, callbacks: <strong>{callbacks}</strong>, resources: <strong>{resources}</strong> }}
        >
          {"{functions} functions · {callbacks} callbacks · {resources} resource lists"}
        </Translate>
      </p>
      <div className="omp-docs-intro-grid">
        {AREAS.map((area, index) => {
          const Icon = area.icon;
          return (
            <section key={index} className="omp-docs-intro-card">
              <span className="omp-docs-intro-icon" aria-hidden="true">
                <Icon />
              </span>
              <h2 className="omp-docs-intro-title">{area.title}</h2>
              <p className="omp-docs-intro-copy">{area.copy}</p>
              <ul className="omp-docs-intro-links">
                {area.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>
                      {link.label}
                      <FiArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default DocsIntroCards;
