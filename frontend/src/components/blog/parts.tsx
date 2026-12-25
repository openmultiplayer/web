import { translate } from "@docusaurus/Translate";
import { usePluralForm } from "@docusaurus/theme-common";
import { useDateTimeFormat } from "@docusaurus/theme-common/internal";
import type { Author } from "@docusaurus/plugin-content-blog";
import clsx from "clsx";
import React from "react";

// Pieces the blog list, post header and post cards share.

export const usePostDate = (): ((date: string) => string) => {
  const format = useDateTimeFormat({ day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (date) => format.format(new Date(date));
};

export const useReadingTime = (): ((minutes: number | undefined) => string | undefined) => {
  const { selectMessage } = usePluralForm();
  return (minutes) => {
    if (minutes === undefined) return undefined;
    const readingTime = Math.ceil(minutes);
    return selectMessage(
      readingTime,
      translate(
        {
          id: "theme.blog.post.readingTime.plurals",
          description:
            'Pluralized label for "{readingTime} min read". Use as much plural forms (separated by "|") as your language support (see https://www.unicode.org/cldr/cldr-aux/charts/34/supplemental/language_plural_rules.html)',
          message: "One min read|{readingTime} min read",
        },
        { readingTime },
      ),
    );
  };
};

export const PostMeta = ({
  date,
  readingTime,
  className,
}: {
  date: string;
  readingTime?: number;
  className?: string;
}): React.ReactElement => {
  const formatDate = usePostDate();
  const formatReadingTime = useReadingTime();
  const reading = formatReadingTime(readingTime);
  return (
    <p className={clsx("omp-blog-meta", className)}>
      <time dateTime={date}>{formatDate(date)}</time>
      {reading && (
        <>
          <span aria-hidden="true">·</span>
          <span>{reading}</span>
        </>
      )}
    </p>
  );
};

const initials = (name: string) =>
  name
    .replace(/[^\p{L}\p{N} ]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "?";

// The authors have no pictures, so each gets their initials in a tinted circle.
export const AuthorChips = ({
  authors,
  size = "md",
}: {
  authors: Author[];
  size?: "sm" | "md";
}): React.ReactElement | null => {
  if (authors.length === 0) return null;
  return (
    <ul className={clsx("omp-blog-authors", size === "sm" && "omp-blog-authors--sm")}>
      {authors.map((author, index) => {
        const name = author.name ?? author.key ?? "";
        const avatar = author.imageURL ? (
          <img src={author.imageURL} alt="" className="omp-blog-avatar" />
        ) : (
          <span className="omp-blog-avatar" aria-hidden="true">
            {initials(name)}
          </span>
        );
        return (
          <li key={author.key ?? index}>
            {author.url ? (
              <a href={author.url} target="_blank" rel="noopener noreferrer" className="omp-blog-author">
                {avatar}
                {name}
              </a>
            ) : (
              <span className="omp-blog-author">
                {avatar}
                {name}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
};
