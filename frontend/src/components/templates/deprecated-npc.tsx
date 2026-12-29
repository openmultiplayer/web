import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import Admonition from "../Admonition";

const PAWN_CMD = (
  <Link key="plugin" to="https://github.com/katursis/Pawn.CMD">
    Pawn.CMD
  </Link>
);

// Shown on the pages for SA-MP's NPC script API (a_npc.inc).
// The children are an optional old/new code sample.
export default function DeprecatedNPC({
  name = "function",
  replacement,
  children,
}: {
  name?: "function" | "callback";
  /** Page name of the open.mp equivalent, in the same section as this page. */
  replacement?: string;
  children?: ReactNode;
}) {
  const include = <code key="include">a_npc.inc</code>;

  return (
    <Admonition
      type="warning"
      title={translate({
        id: "deprecatedNpc.title",
        message: "Deprecated",
        description: "Title of the warning on old SA-MP NPC script pages",
      })}
    >
      <p>
        {name === "callback" ? (
          <Translate
            id="deprecatedNpc.callback"
            description="Why an old SA-MP NPC script callback is deprecated"
            values={{ include }}
          >
            {
              "This callback is from {include}, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib."
            }
          </Translate>
        ) : (
          <Translate
            id="deprecatedNpc.function"
            description="Why an old SA-MP NPC script function is deprecated"
            values={{ include }}
          >
            {
              "This function is from {include}, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib."
            }
          </Translate>
        )}
      </p>
      <p>
        {replacement === "PC_EmulateCommand" ? (
          <Translate
            id="deprecatedNpc.command"
            description="Replacement hint for the old SendCommand NPC function"
            values={{ plugin: PAWN_CMD, function: <code key="function">PC_EmulateCommand</code> }}
          >
            {"There is no direct replacement. If you use {plugin}, call {function} instead."}
          </Translate>
        ) : replacement ? (
          <Translate
            id="deprecatedNpc.replacement"
            description="Points to the open.mp equivalent of an old NPC function or callback"
            values={{
              replacement: (
                <Link key="replacement" to={`/docs/scripting/${name}s/${replacement}`}>
                  <code>{replacement}</code>
                </Link>
              ),
            }}
          >
            {"Use {replacement} instead."}
          </Translate>
        ) : (
          <Translate
            id="deprecatedNpc.none"
            description="Shown when an old NPC function or callback has no open.mp equivalent"
          >
            There is no direct replacement.
          </Translate>
        )}
      </p>
      {children}
    </Admonition>
  );
}
