import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import type { Props } from "@theme/BlogPostPaginator";
import React from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

// The newer and older post, as two cards under the post.
export default function BlogPostPaginator({ nextItem, prevItem }: Props): React.ReactElement {
  return (
    <nav
      className="omp-blog-pager"
      aria-label={translate({
        id: "theme.blog.post.paginator.navAriaLabel",
        message: "Blog post page navigation",
        description: "The ARIA label for the blog posts pagination",
      })}
    >
      {prevItem ? (
        <Link to={prevItem.permalink} className="omp-blog-pager-card">
          <span className="omp-label">
            <FiArrowLeft aria-hidden="true" />
            <Translate id="theme.blog.post.paginator.newerPost" description="The blog post button label to navigate to the newer/previous post">
              Newer post
            </Translate>
          </span>
          <strong>{prevItem.title}</strong>
        </Link>
      ) : (
        <span />
      )}
      {nextItem && (
        <Link to={nextItem.permalink} className="omp-blog-pager-card omp-blog-pager-card--next">
          <span className="omp-label">
            <Translate id="theme.blog.post.paginator.olderPost" description="The blog post button label to navigate to the older/next post">
              Older post
            </Translate>
            <FiArrowRight aria-hidden="true" />
          </span>
          <strong>{nextItem.title}</strong>
        </Link>
      )}
    </nav>
  );
}
