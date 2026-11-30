import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { HtmlClassNameProvider, PageMetadata, ThemeClassNames } from "@docusaurus/theme-common";
import type { Props } from "@theme/BlogListPage";
import BlogListPageStructuredData from "@theme/BlogListPage/StructuredData";
import Layout from "@theme/Layout";
import SearchMetadata from "@theme/SearchMetadata";
import clsx from "clsx";
import React from "react";
import { FiArrowRight, FiRss } from "react-icons/fi";

import { Page, PageHeader } from "@site/src/components/ui/Page";
import { AuthorChips, PostMeta } from "@site/src/components/blog/parts";

// The blog's index: the newest post as a large card, then the rest in a grid.
// Every post is on this one page (postsPerPage: "ALL" in docusaurus.config.ts).

type Post = Props["items"][number]["content"]["metadata"];

const PostCard = ({ post, featured = false }: { post: Post; featured?: boolean }) => (
  <article className={clsx("omp-blog-card", featured && "omp-blog-card--featured")}>
    {featured && (
      <span className="omp-blog-badge">
        <Translate id="blog.latest" description="Badge on the newest blog post">Latest</Translate>
      </span>
    )}
    <h2 className="omp-blog-card-title">
      <Link to={post.permalink}>{post.title}</Link>
    </h2>
    <PostMeta date={post.date} readingTime={post.readingTime} />
    {post.description && <p className="omp-blog-card-excerpt">{post.description}</p>}
    <div className="omp-blog-card-foot">
      <AuthorChips authors={post.authors} size="sm" />
      <span className="omp-blog-card-more" aria-hidden="true">
        <Translate id="theme.blog.post.readMore" description="The label used in blog post item excerpts to link to full blog posts">
          Read more
        </Translate>
        <FiArrowRight />
      </span>
    </div>
  </article>
);

export default function BlogListPage(props: Props): React.ReactElement {
  const { metadata, items } = props;
  const posts = items.map((item) => item.content.metadata);
  const [latest, ...rest] = posts;
  const rss = useBaseUrl("/blog/rss.xml");

  return (
    <HtmlClassNameProvider className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogListPage)}>
      <PageMetadata title={metadata.blogTitle} description={metadata.blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
      <BlogListPageStructuredData {...props} />
      <Layout>
        <Page>
          <PageHeader
            title={metadata.blogTitle}
            subtitle={
              <Translate id="blog.subtitle" description="Subtitle of the blog's index page">
                News, releases and behind-the-scenes from the open.mp team.
              </Translate>
            }
            actions={
              <a href={rss} className="button button--secondary omp-blog-rss">
                <FiRss aria-hidden="true" />
                <Translate id="blog.rss" description="Link to the blog's RSS feed">RSS feed</Translate>
              </a>
            }
          />
          {latest && <PostCard post={latest} featured />}
          {rest.length > 0 && (
            <div
              className="omp-blog-grid"
              aria-label={translate({ id: "blog.olderPosts", message: "Older posts", description: "Accessible label for the grid of older blog posts" })}
              role="region"
            >
              {rest.map((post) => (
                <PostCard key={post.permalink} post={post} />
              ))}
            </div>
          )}
        </Page>
      </Layout>
    </HtmlClassNameProvider>
  );
}
