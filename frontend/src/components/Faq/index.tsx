import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import React, { type ReactElement, type ReactNode } from "react";
import { FaDiscord } from "react-icons/fa6";
import { FiMessageCircle } from "react-icons/fi";

// The FAQ page (docs/faq.md). Sections are ordinary ## headings, so they show in the
// page's table of contents; under each, a <FaqGroup> frames that section's <FaqItem>s.
// <Faq> wraps it all and ends with a "still stuck?" card.

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

type ItemProps = { question: string; id?: string; children: ReactNode };

// One question and its answer, always shown. The id lets other pages link to it
// (/docs/faq#will-my-sa-mp-gamemode-work).
export const FaqItem = ({ question, id, children }: ItemProps): ReactElement => (
  <div id={id ?? slug(question)} className="omp-faq-item">
    <h3 className="omp-faq-question">{question}</h3>
    <div className="omp-faq-answer">{children}</div>
  </div>
);

// One section's questions, as a single framed list.
export const FaqGroup = ({ children }: { children: ReactNode }): ReactElement => <div className="omp-faq-group">{children}</div>;

export const Faq = ({ children }: { children: ReactNode }): ReactElement => (
  <div className="omp-faq">
    {children}

    <aside className="omp-faq-help">
      <span className="omp-faq-help-icon" aria-hidden="true">
        <FiMessageCircle />
      </span>
      <div className="omp-faq-help-text">
        <strong>
          <Translate id="faq.help.title" description="Title of the card at the end of the FAQ">Still stuck?</Translate>
        </strong>
        <p>
          <Translate id="faq.help.copy" description="Text of the card at the end of the FAQ">
            Ask the community. Include what you tried and any error you got, and someone will usually help quickly.
          </Translate>
        </p>
      </div>
      <div className="omp-faq-help-links">
        <Link to="https://discord.gg/samp" className="button button--primary">
          <FaDiscord aria-hidden="true" /> Discord
        </Link>
        <Link to="https://forum.open.mp" className="button button--secondary">
          <Translate id="faq.help.forum" description="Button to the open.mp forum">Forum</Translate>
        </Link>
      </div>
    </aside>
  </div>
);

export default Faq;
