import { Page, PageHeader } from "@site/src/components/ui/Page";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import { FaGithub, FaLinux, FaWindows } from "react-icons/fa";
import { FiChevronRight, FiDownload } from "react-icons/fi";

import { Notice } from "../../components/ui/Notice";
import styles from "../../pages/downloads.module.css";

export interface Release {
  tag: string;
  publishedAt: string;
  htmlUrl: string;
  body: React.ComponentType;
  highlights?: string[];
  admonition?: {
    type: "tip" | "info" | "warning" | "danger" | "note";
    title: React.ReactNode;
    body: React.ReactNode;
  };
  assets: { label: string; url: string; size: string }[];
}

export interface ProductConfig {
  layoutTitle: string;
  layoutDescription: string;
  pageTitle: React.ReactNode;
  pageSubtitle: React.ReactNode;
  releasesUrl: string;
  releases: Release[];
  announcement?: {
    type: "tip" | "info" | "warning" | "danger" | "note";
    title: React.ReactNode;
    body: React.ReactNode;
  };
}

const isLinux = (label: string) => /linux/i.test(label);
const isDynSsl = (label: string) => /dynssl/i.test(label);

const AssetIcon = ({ label }: { label: string }) => {
  const Icon = isLinux(label) ? FaLinux : /windows|\.exe/i.test(label) ? FaWindows : FiDownload;
  return <Icon aria-hidden="true" />;
};

const ReleaseDate = ({ iso }: { iso: string }) => {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  // Browsers and the build may word a language's dates slightly differently
  return (
    <time dateTime={iso} suppressHydrationWarning>
      {new Intl.DateTimeFormat(currentLocale === "en" ? "en-GB" : currentLocale, {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(date)}
    </time>
  );
};

const Downloads = ({ release, main }: { release: Release; main?: string }) => (
  <>
    <div className={styles.downloadRow}>
      {release.assets.map((asset) => (
        <Link
          key={asset.url}
          className={clsx(
            "button",
            asset.url === main ? "button--primary" : "button--secondary",
            styles.downloadButton,
          )}
          to={asset.url}
        >
          <AssetIcon label={asset.label} />
          <span className={styles.downloadLabel}>
            <span>
              {asset.label}
              {isDynSsl(asset.label) && " *"}
            </span>
            <span className={styles.buttonSize}>({asset.size})</span>
          </span>
        </Link>
      ))}
      <Link
        className={clsx("button button--secondary", styles.githubButton)}
        to={release.htmlUrl}
        title={translate({
          id: "downloads.release.githubTitle",
          message: "View release on GitHub",
          description: "Title attribute for the GitHub release link",
        })}
      >
        <FaGithub aria-hidden="true" />
        <Translate id="downloads.release.github" description="Link to release page on GitHub">
          GitHub
        </Translate>
      </Link>
    </div>
    {release.assets.some((asset) => isDynSsl(asset.label)) && (
      <p className={styles.dynSslNote}>
        <Translate id="downloads.release.dynSslNote" description="Note about DynSSL version requiring libssl">
          * The DynSSL version requires libssl to be installed on your Linux distribution.
        </Translate>
      </p>
    )}
  </>
);

const ReleaseNotice = ({ release }: { release: Release }) =>
  release.admonition ? (
    <Notice className={styles.releaseNotice} type={release.admonition.type} title={release.admonition.title}>
      {release.admonition.body}
    </Notice>
  ) : null;

const LatestRelease = ({ release }: { release: Release }) => {
  // The first download is the main one, except for Linux visitors when there's a Linux build
  const [onLinux, setOnLinux] = useState(false);
  useEffect(() => {
    setOnLinux(/linux/i.test(navigator.userAgent) && !/android/i.test(navigator.userAgent));
  }, []);
  const main = (onLinux && release.assets.find((asset) => isLinux(asset.label))) || release.assets[0];
  const Changelog = release.body;

  return (
    <section className="omp-panel">
      <Heading as="h2" className={styles.latestTitle}>
        {release.tag}
        <span className={styles.newBadge}>
          <Translate id="downloads.latestBadge" description="Badge for latest release">
            LATEST
          </Translate>
        </span>
      </Heading>
      <p className={styles.date}>
        <Translate
          id="downloads.releaseDate"
          description="Release date label"
          values={{ date: <ReleaseDate iso={release.publishedAt} /> }}
        >
          {"Released {date}"}
        </Translate>
      </p>

      <ReleaseNotice release={release} />
      <Downloads release={release} main={main?.url} />

      {!!release.highlights?.length && (
        <div className={styles.highlights}>
          <h3 className={styles.highlightsTitle}>
            <Translate id="downloads.release.highlights" description="Release highlights heading">
              Highlights
            </Translate>
          </h3>
          <ul>
            {release.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      )}

      <details className={styles.changelog}>
        <summary>
          <FiChevronRight className={styles.chevron} aria-hidden="true" />
          <Translate id="downloads.release.viewChangelog" description="Expandable changelog summary">
            View full changelog
          </Translate>
        </summary>
        <div className={styles.changelogContent}>
          <Changelog />
        </div>
      </details>
    </section>
  );
};

const OlderRelease = ({ release }: { release: Release }) => {
  const Changelog = release.body;
  return (
    <details className={styles.older}>
      <summary>
        <FiChevronRight className={styles.chevron} aria-hidden="true" />
        <span className={styles.olderTag}>{release.tag}</span>
        <span className={styles.olderDate}>
          <ReleaseDate iso={release.publishedAt} />
        </span>
      </summary>
      <div className={styles.olderBody}>
        <ReleaseNotice release={release} />
        <Downloads release={release} />
        <div className={styles.changelogContent}>
          <Changelog />
        </div>
      </div>
    </details>
  );
};

export function ReleaseListPage({ config }: { config: ProductConfig }): React.ReactElement {
  const [latest, ...older] = config.releases;

  return (
    <Layout title={config.layoutTitle} description={config.layoutDescription}>
      <Page narrow>
        <PageHeader title={config.pageTitle} subtitle={config.pageSubtitle} />

        {config.announcement && (
          <Notice
            className={styles.topNotice}
            type={config.announcement.type}
            title={config.announcement.title}
          >
            {config.announcement.body}
          </Notice>
        )}

        {latest && <LatestRelease release={latest} />}

        {older.length > 0 && (
          <section>
            <Heading as="h2" className={styles.olderTitle}>
              <Translate id="downloads.olderReleases" description="Heading above the list of older releases">
                Older releases
              </Translate>
            </Heading>
            <div className={styles.olderList}>
              {older.map((release) => (
                <OlderRelease key={release.tag} release={release} />
              ))}
            </div>
          </section>
        )}

        <p className={styles.trust}>
          <Translate id="downloads.opensourceTrust" description="Open source trust message for downloads pages">
            Every release is open source. Build from source, or download directly from GitHub.
          </Translate>{" "}
          <Link to={config.releasesUrl}>
            <Translate id="downloads.downloadFromGithub" description="Button label to open GitHub releases page">
              Download from GitHub
            </Translate>
          </Link>
        </p>
      </Page>
    </Layout>
  );
}
