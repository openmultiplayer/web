import clsx from "clsx";
import React, { type ReactNode } from "react";

// Every standalone page is built from these two, so its width, spacing and header
// styling are changed here and in src/css/ui.css, not page by page.
export const Page = ({
  children,
  narrow = false,
  backdrop = true,
}: {
  children: ReactNode;
  narrow?: boolean;
  /** The map fading out behind the top; off for pages with a backdrop of their own */
  backdrop?: boolean;
}): React.ReactElement => {
  const main = <main className={clsx("omp-page", narrow && "omp-page--narrow")}>{children}</main>;
  return backdrop ? <div className="omp-backdrop">{main}</div> : main;
};

export const PageHeader = ({
  title,
  meta,
  subtitle,
  actions,
}: {
  title: ReactNode;
  meta?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
}): React.ReactElement => (
  <header className="omp-page-head omp-enter">
    <div className="omp-page-head-text">
      <h1 className="omp-page-title">{title}</h1>
      {meta && <div className="omp-page-meta">{meta}</div>}
      {subtitle && <p className="omp-page-subtitle">{subtitle}</p>}
    </div>
    {actions && <div className="omp-page-actions">{actions}</div>}
  </header>
);

// Explains what a page can't do without JavaScript. Browsers running it never show this.
export const NoScriptNotice = ({ children }: { children: ReactNode }): React.ReactElement => (
  <noscript>
    <p className="omp-noscript">{children}</p>
  </noscript>
);
