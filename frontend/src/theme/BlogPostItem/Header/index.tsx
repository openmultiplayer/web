import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import { useBlogPost } from "@docusaurus/plugin-content-blog/client";
import useBaseUrl from "@docusaurus/useBaseUrl";
import React from "react";

import { AuthorChips, PostMeta } from "@site/src/components/blog/parts";

// A post's header: back to the blog, the title, date and reading time, and who wrote it.
// On tag and author pages the title links to the post instead.
export default function BlogPostItemHeader(): React.ReactElement {
  const { metadata, isBlogPostPage } = useBlogPost();
  const blog = useBaseUrl("/blog");

  return (
    <header className="omp-blog-post-head">
      {isBlogPostPage && (
        <Link to={blog} className="server-back">
          <Translate id="blog.back" description="Link from a blog post back to the blog index">← Back to blog</Translate>
        </Link>
      )}
      {isBlogPostPage ? (
        <h1 className="omp-blog-post-title">{metadata.title}</h1>
      ) : (
        <h2 className="omp-blog-card-title">
          <Link to={metadata.permalink}>{metadata.title}</Link>
        </h2>
      )}
      <PostMeta date={metadata.date} readingTime={metadata.readingTime} />
      <AuthorChips authors={metadata.authors} />
    </header>
  );
}
