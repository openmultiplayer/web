import { ThemeClassNames } from "@docusaurus/theme-common";
import type { Props } from "@theme/Admonition/Layout";
import clsx from "clsx";
import React from "react";
import { FiAlertOctagon, FiAlertTriangle, FiCheckCircle, FiInfo } from "react-icons/fi";

// Markdown admonitions (:::note, :::tip, :::warning...) drawn as the site's Notice card
// (src/components/ui/Notice.tsx): a quiet card where only the icon carries the kind.
const ICONS: Record<string, typeof FiInfo> = {
  note: FiInfo,
  info: FiInfo,
  tip: FiCheckCircle,
  warning: FiAlertTriangle,
  caution: FiAlertTriangle,
  danger: FiAlertOctagon,
};

// Caution reads as a warning, as in Docusaurus itself.
const KIND: Record<string, string> = { caution: "warning" };

export default function AdmonitionLayout({ type, title, children, className, id }: Props): React.ReactElement {
  const Icon = ICONS[type] ?? FiInfo;
  return (
    <div
      id={id}
      className={clsx(
        ThemeClassNames.common.admonition,
        ThemeClassNames.common.admonitionType(type),
        "omp-notice",
        `omp-notice--${KIND[type] ?? type}`,
        "omp-admonition",
        // Infima's alert classes stay off: they paint the whole box in the type's colour.
        className?.replace(/\balert(--\w+)?\b/g, "").trim() || undefined,
      )}
    >
      <Icon className="omp-notice-icon" aria-hidden="true" />
      <div className="omp-notice-text">
        {title && <strong className="omp-admonition-title">{title}</strong>}
        {children && <div className="omp-admonition-content">{children}</div>}
      </div>
    </div>
  );
}
