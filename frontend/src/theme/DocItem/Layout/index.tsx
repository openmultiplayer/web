import Translate from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useWindowSize } from "@docusaurus/theme-common";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import ContentVisibility from "@theme/ContentVisibility";
import DocBreadcrumbs from "@theme/DocBreadcrumbs";
import DocItemContent from "@theme/DocItem/Content";
import DocItemFooter from "@theme/DocItem/Footer";
import DocItemPaginator from "@theme/DocItem/Paginator";
import DocItemTOCDesktop from "@theme/DocItem/TOC/Desktop";
import type { Props } from "@theme/DocItem/Layout";
import DocVersionBadge from "@theme/DocVersionBadge";
import DocVersionBanner from "@theme/DocVersionBanner";
import React, { useState } from "react";
import { FiCheck, FiEdit2, FiFileText, FiLink } from "react-icons/fi";

// A docs page: the content, and a column with "On this page" and the page's own actions:
// on the right on desktop, under the content on phones. Pages without headings only get the column on wide screens
// (ui.css), so wide tables like the one on Keys keep their room on smaller ones.
// Docusaurus' version caps the content at 75% and leaves the right side empty on pages
// without headings.

// `inline` is the copy under the content; it only needs its own heading id.
const PageActions = ({ inline = false }: { inline?: boolean }) => {
  const { metadata } = useDoc();
  const {
    i18n: { currentLocale, defaultLocale },
  } = useDocusaurusContext();
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href.split("#")[0]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <nav
      className="omp-doc-actions"
      aria-labelledby={inline ? "omp-doc-actions-title-inline" : "omp-doc-actions-title"}
    >
      <p id={inline ? "omp-doc-actions-title-inline" : "omp-doc-actions-title"} className="omp-doc-actions-title">
        <Translate id="docs.pageActions.title" description="Heading of the box with actions for the current docs page">This page</Translate>
      </p>
      <ul>
        {metadata.editUrl && (
          <li>
            <a href={metadata.editUrl} target="_blank" rel="noopener noreferrer">
              <FiEdit2 aria-hidden="true" />
              <Translate id="docs.pageActions.edit" description="Link to edit the current docs page on GitHub">Edit on GitHub</Translate>
            </a>
          </li>
        )}
        {/* npm run build writes a Markdown copy of each English page (scripts/agent-build.mjs) */}
        {currentLocale === defaultLocale && (
          <li>
            <a href={`${metadata.permalink}.md`}>
              <FiFileText aria-hidden="true" />
              <Translate id="docs.pageActions.markdown" description="Link to the current docs page as plain Markdown">View as Markdown</Translate>
            </a>
          </li>
        )}
        <li>
          <button type="button" onClick={copyLink}>
            {copied ? <FiCheck aria-hidden="true" /> : <FiLink aria-hidden="true" />}
            <span aria-live="polite">
              {copied ? (
                <Translate id="docs.pageActions.copied" description="Shown after the link to the current docs page was copied">Link copied</Translate>
              ) : (
                <Translate id="docs.pageActions.copyLink" description="Button that copies the link to the current docs page">Copy link</Translate>
              )}
            </span>
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default function DocItemLayout({ children }: Props): React.ReactElement {
  const { frontMatter, toc, metadata } = useDoc();
  const windowSize = useWindowSize();
  const hasTOC = !frontMatter.hide_table_of_contents && toc.length > 0;
  const desktop = windowSize === "desktop" || windowSize === "ssr";

  return (
    <div className="row omp-doc-row">
      <div className="col omp-doc-main">
        <ContentVisibility metadata={metadata} />
        <DocVersionBanner />
        <div className="omp-doc-container">
          <article>
            <DocBreadcrumbs />
            <DocVersionBadge />
            <DocItemContent>{children}</DocItemContent>
            <DocItemFooter />
            {/* The right column's contents under the page wherever the column isn't shown
                (phones, and pages without headings below 1700px) */}
            <div className={hasTOC ? "omp-doc-actions-below" : "omp-doc-actions-below omp-doc-actions-below--wide"}>
              {hasTOC && (
                <div className="omp-doc-toc-below">
                  <DocItemTOCDesktop />
                </div>
              )}
              <PageActions inline />
            </div>
          </article>
          <DocItemPaginator />
        </div>
      </div>
      {desktop && (
        <aside className={hasTOC ? "col omp-doc-rail" : "col omp-doc-rail omp-doc-rail--actions"}>
          <div className="omp-doc-rail-inner">
            {hasTOC && <DocItemTOCDesktop />}
            <PageActions />
          </div>
        </aside>
      )}
    </div>
  );
}
