import { NormalizedSidebarItem } from "@docusaurus/plugin-content-docs/src/sidebars/types.js";
import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import { darkCodeTheme, lightCodeTheme } from "./src/lib/prismThemes";
import { groupSidebar } from "./src/lib/resourceGroups";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const currentYear = new Date().getFullYear();

const copyrightByLocale: Record<string, string> = {
  en: `Copyright © ${currentYear} open.mp. Built with Docusaurus.`,
  uk: `Copyright © ${currentYear} open.mp. Створено на Docusaurus.`,
  "pt-BR": `Copyright © ${currentYear} open.mp. Feito com Docusaurus.`,
  "zh-CN": `版权所有 © ${currentYear} open.mp。基于Docusaurus构建。`,
  tr: `Telif Hakkı © ${currentYear} open.mp. Docusaurus ile yapıldı.`,
  fa: `حق نشر © ${currentYear} open.mp. ساخته شده با Docusaurus.`,
};

const config: Config = {
  title: "open.mp",
  tagline: "Open Multiplayer",
  favicon: "favicon.ico",

  // Set the production url of your site here
  url: process.env.SITE_URL || "https://open.mp/",
  // Set OMP_API_ADDRESS to try the site against a local or staging API.
  customFields: {
    apiAddress: process.env.OMP_API_ADDRESS || "https://api.open.mp",
  },
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // Remove trailing slash at the end, it's added by either the host or CF
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "openmultiplayer", // Usually your GitHub org/user name.
  projectName: "web", // Usually your repo name.

  future: {
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
      useCssCascadeLayers: true,
    },
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: true,
      lightningCssMinimizer: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: true,
      mdxCrossCompilerCache: true,
    },
  },

  onBrokenLinks: "ignore",
  onBrokenAnchors: "ignore",

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "ignore",
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: [
      "en",
      "es",
      "ru",
      "ar",
      "bs",
      "de",
      "fil",
      "fr",
      "fa",
      "hu",
      "id",
      "it",
      "nl",
      "pl",
      "pt-BR",
      "ro",
      "sl",
      "sr",
      "ta",
      "th",
      "tr",
      "uk",
      "vi",
      "zh-CN",
      "zh-TW",
    ],
    localeConfigs: {
      "zh-CN": {
        label: "简体中文",
      },
      "zh-TW": {
        label: "繁體中文",
      },
    },
  },

  staticDirectories: ["public"],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          sidebarItemsGenerator: async ({
            defaultSidebarItemsGenerator,
            ...args
          }) => {
            args.categoriesMetadata = {
              scripting: {
                label: "Scripting",
                position: 1,
              },
              server: {
                label: "Server",
                position: 2,
              },
              client: {
                label: "Client",
                position: 3,
              },
              tutorials: {
                label: "Tutorials",
                position: 4,
              },
              meta: {
                label: "Meta",
                position: 5,
              },
            };

            const normalizeCategoryNames = (items: NormalizedSidebarItem[]) => {
              const categories: NormalizedSidebarItem[] = [];
              const nonCategories: NormalizedSidebarItem[] = [];

              items.forEach((item) => {
                if (item.type === "category") {
                  item.label =
                    item.label.charAt(0).toUpperCase() + item.label.slice(1);
                  item.items = normalizeCategoryNames(item.items);

                  categories.push(item);
                } else {
                  if (item.type === "doc") {
                    if (!item.label) {
                      const split = item.id.split("/");
                      const name = split[split.length - 1];
                      item.label = name.charAt(0).toUpperCase() + name.slice(1);
                    }
                  }
                  nonCategories.push(item);
                }
              });

              return [...categories, ...nonCategories];
            };

            const items = await defaultSidebarItemsGenerator(args);

            items.forEach((item) => {
              if (item.type === "category") {
                item.items = normalizeCategoryNames(item.items);
              } else if (item.type === "doc") {
                if (!item.label) {
                  const split = item.id.split("/");
                  const name = split[split.length - 1];
                  item.label = name.charAt(0).toUpperCase() + name.slice(1);
                }
              }
            });

            // Resources, Functions and Callbacks are grouped by topic (src/lib/resourceGroups.ts)
            return groupSidebar(items, args.docs);
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: ({ locale, version, versionDocsDirPath, docPath }) => {
            const baseUrl =
              "https://github.com/openmultiplayer/web/edit/master/frontend/";
            if (locale === "en") {
              return `${baseUrl}${versionDocsDirPath}/${docPath}`;
            }
            return `${baseUrl}i18n/${locale}/docusaurus-plugin-content-docs/${version}/${docPath}`;
          },
        },
        blog: {
          showReadingTime: true,
          // The index lists every post itself (src/theme/BlogListPage), so there is no
          // sidebar of recent posts and no paging.
          blogSidebarCount: 0,
          postsPerPage: "ALL",
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            "https://github.com/openmultiplayer/web/edit/master/frontend/blog",
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: ["./src/css/custom.css", "./src/css/ui.css"],
        },
      } satisfies Preset.Options,
    ],
  ],

  headTags: [
    {
      tagName: "script",
      attributes: {},
      innerHTML: `
(function() {
    var locales = ["en","es","ru","ar","bs","de","fil","fr","fa","hu","id","it","nl","pl","pt-BR","ro","sl","sr","ta","th","tr","uk","vi","zh-CN","zh-TW"];
    var path = window.location.pathname;
    var firstSegment = path.split("/")[1];

    var pageLocale = document.documentElement.getAttribute("lang") || "en";
    var lastSegment = path.split("/").pop();
    var is404Page = lastSegment === "404" || lastSegment === "404.html";

    var localePrefix = locales.indexOf(firstSegment) !== -1 ? "/" + firstSegment : "";
    var rest = path.slice(localePrefix.length);
    var serversPrefix = "/servers/";

    if(rest.indexOf(serversPrefix) === 0 && rest.length > serversPrefix.length) {
        var address = rest.slice(serversPrefix.length);
        if(address.charAt(address.length - 1) === "/") address = address.slice(0, -1);
        try { address = decodeURIComponent(address); } catch (e) {}
        window.location.replace(localePrefix + "/servers?ip=" + encodeURIComponent(address));
        return;
    }

    function redirectLocale404() {
        if(is404Page || firstSegment === pageLocale || locales.indexOf(firstSegment) === -1) return;
        if(!document.querySelector("meta[name=omp-not-found]")) return;

        localStorage.setItem("omp-locale", firstSegment);
        window.location.replace("/" + firstSegment + "/404");
    }

    redirectLocale404();
    document.addEventListener("DOMContentLoaded", redirectLocale404);

    if(locales.indexOf(firstSegment) !== -1) {
        localStorage.setItem("omp-locale", firstSegment);
        return;
    }

    var saved = localStorage.getItem("omp-locale");

    if(saved && saved !== "en") {
        localStorage.setItem("omp-locale", "en");
        return;
    }

    if(saved === "en") return;

    var navLang = (navigator.language || navigator.userLanguage || "en").toLowerCase();

    var map = {
        "pt": "pt-BR", "pt-br": "pt-BR",
        "zh": "zh-CN", "zh-cn": "zh-CN", "zh-tw": "zh-TW",
        "zh-hans": "zh-CN", "zh-hant": "zh-TW"
    };

    var target = map[navLang] || navLang;

    if(locales.indexOf(target) === -1 && navLang.indexOf("-") !== -1) {
        target = navLang.split("-")[0];
    }

    if(locales.indexOf(target) !== -1 && target !== "en") {
        localStorage.setItem("omp-locale", target);
        window.location.href = "/" + target + path + window.location.search + window.location.hash;
    } else {
        localStorage.setItem("omp-locale", "en");
    }
})();
      `,
    },
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "images/assets/wordmark-coloured-bg.png",
    navbar: {
      title: "Open Multiplayer",
      logo: {
        alt: "open.mp logo",
        src: "images/assets/logo-light-trans.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docsSidebar",
          position: "left",
          label: "Docs",
          className: "navbar-icon navbar-icon-docs",
        },
        { to: "/blog", label: "Blog", position: "left", className: "navbar-icon navbar-icon-blog" },
        { to: "https://forum.open.mp/", label: "Forums", position: "left", className: "navbar-icon navbar-icon-forums" },
        { to: "/servers", label: "Servers", position: "left", className: "navbar-icon navbar-icon-servers" },
        { to: "/partners", label: "Partners", position: "left", className: "navbar-icon navbar-icon-partners" },
        {
          href: "https://opencollective.com/openmultiplayer",
          label: "Donate to us",
          position: "left",
          className: "navbar-icon navbar-icon-donate navbar-donate",
        },
        // {
        //   href: "https://github.com/openmultiplayer",
        //   label: "GitHub",
        //   position: "right",
        // },
        {
          type: "localeDropdown", // This adds the language switcher
          position: "right",
        },
      ],
    },
    footer: {
      logo: {
        alt: "open.mp",
        src: "images/assets/wordmark-coloured.svg",
        href: "/",
        height: 44,
      },
      links: [
        {
          title: "Documentation",
          items: [
            {
              label: "Introduction",
              to: "docs",
            },
            {
              label: "open.mp Migration",
              to: "docs/server/Installation",
            },
            {
              label: "config.json",
              to: "docs/server/config.json",
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Discord",
              href: "https://discord.gg/samp",
            },
            {
              label: "GitHub",
              href: "https://github.com/openmultiplayer/open.mp",
            },
            {
              label: "Donate",
              href: "https://opencollective.com/openmultiplayer",
            },
            {
              label: "YouTube",
              href: "https://youtube.com/openmultiplayer",
            },
            {
              label: "X",
              href: "https://x.com/openmultiplayer",
            },
          ],
        },
        {
          title: "Links",
          items: [
            {
              label: "Download Launcher",
              to: "/downloads/launcher",
            },
            {
              label: "Download Server",
              to: "/downloads/server",
            },
            {
              label: "Servers",
              to: "/servers",
            },
            {
              label: "Blog",
              to: "/blog",
            },
            {
              label: "SA-MP",
              href: "https://sa-mp.mp/",
            },
          ],
        },
        {
          title: "Tools",
          items: [
            {
              label: "Animations",
              to: "/animations",
            },
            {
              label: "Vehicles",
              to: "/docs/scripting/resources/vehicleid",
            },
            {
              label: "Model Viewer",
              href: "https://models.open.mp/",
            },
            {
              label: "Pawn Playground",
              href: "https://pg.open.mp/",
            },
            {
              label: "Packages",
              href: "https://packages.open.mp/",
            },
            {
              label: "UID Generator",
              to: "/uid",
            },
          ],
        },
      ],
      copyright:
        copyrightByLocale[
        process.env.DOCUSAURUS_CURRENT_LOCALE || "en"
        ] || copyrightByLocale.en,
    },
    prism: {
      theme: lightCodeTheme,
      darkTheme: darkCodeTheme,
    },
    algolia: {
      // The application ID provided by Algolia
      appId: "AOKXGK39Z7",

      // Public API key: it is safe to commit it
      apiKey: "54204f37e5c8fc2871052d595ee0505e",

      indexName: "open",

      // Optional: see doc section below
      contextualSearch: true,

      // Optional: path for search page that enabled by default (\`false\` to disable it)
      searchPagePath: "search",

      // Optional: whether the insights feature is enabled or not on Docsearch (\`false\` by default)
      insights: false,
    },
    colorMode: {
      defaultMode: "light",
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        autoCollapseCategories: true,
      },
    },
  } satisfies Preset.ThemeConfig,

  stylesheets: [
    {
      rel: "preconnect",
      href: "https://rsms.me/",
    },
    {
      rel: "stylesheet",
      href: "https://rsms.me/inter/inter.css",
    },
  ],
};

export default config;
