import type { Props } from "@theme/BlogLayout";
import Layout from "@theme/Layout";
import clsx from "clsx";
import React from "react";

// Blog posts, tag and author pages: one reading column, with the post's contents list
// beside it on wide screens. No sidebar of recent posts; the blog index lists them all.
export default function BlogLayout({ sidebar: _sidebar, toc, children, ...layoutProps }: Props): React.ReactElement {
  return (
    <Layout {...layoutProps}>
      <div className={clsx("omp-page", "omp-blog-layout", toc && "omp-blog-layout--toc")}>
        <main className="omp-blog-main">{children}</main>
        {toc && <aside className="omp-blog-toc">{toc}</aside>}
      </div>
    </Layout>
  );
}
