import type { PrismTheme } from "prism-react-renderer";

// Code highlighting in the site's colours (the --omp-* tokens in src/css/custom.css):
// keywords in the purple accent, functions blue, strings green, numbers orange, tags
// such as Float: amber. Every colour keeps 4.5:1 contrast on its background.

export const lightCodeTheme: PrismTheme = {
  plain: { color: "#1f2328", backgroundColor: "#f6f7fb" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "#5e6670", fontStyle: "italic" } },
    { types: ["punctuation"], style: { color: "#4f5763" } },
    { types: ["operator"], style: { color: "#4f5763" } },
    { types: ["keyword", "atrule", "important"], style: { color: "#5a43c8" } },
    { types: ["function", "function-variable"], style: { color: "#0b5cad" } },
    { types: ["string", "char", "attr-value", "regex", "inserted"], style: { color: "#1a7340" } },
    { types: ["number", "boolean", "constant"], style: { color: "#a34e00" } },
    { types: ["class-name", "builtin", "tag"], style: { color: "#8a5a00" } },
    { types: ["macro", "directive", "property", "selector", "attr-name"], style: { color: "#b0285f" } },
    { types: ["deleted"], style: { color: "#c0312d" } },
    // Pawn strings: \n escapes, format() placeholders (%d, %s) and {RRGGBB} colours
    { types: ["escape", "placeholder"], style: { color: "#a34e00", fontWeight: "600" } },
    { types: ["color-code"], style: { color: "#b0285f", fontWeight: "600" } },
    { types: ["variable"], style: { color: "#1f2328" } },
    { types: ["bold"], style: { fontWeight: "bold" } },
    { types: ["italic"], style: { fontStyle: "italic" } },
  ],
};

export const darkCodeTheme: PrismTheme = {
  plain: { color: "#e6e6ec", backgroundColor: "#222227" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "#8d919d", fontStyle: "italic" } },
    { types: ["punctuation"], style: { color: "#a7a9b4" } },
    { types: ["operator"], style: { color: "#a7a9b4" } },
    { types: ["keyword", "atrule", "important"], style: { color: "#b9adff" } },
    { types: ["function", "function-variable"], style: { color: "#7cb8ff" } },
    { types: ["string", "char", "attr-value", "regex", "inserted"], style: { color: "#8fdb9c" } },
    { types: ["number", "boolean", "constant"], style: { color: "#ffb46b" } },
    { types: ["class-name", "builtin", "tag"], style: { color: "#f5c96a" } },
    { types: ["macro", "directive", "property", "selector", "attr-name"], style: { color: "#ff8ab8" } },
    { types: ["deleted"], style: { color: "#ff7b7b" } },
    { types: ["escape", "placeholder"], style: { color: "#ffb46b", fontWeight: "600" } },
    { types: ["color-code"], style: { color: "#ff8ab8", fontWeight: "600" } },
    { types: ["variable"], style: { color: "#e6e6ec" } },
    { types: ["bold"], style: { fontWeight: "bold" } },
    { types: ["italic"], style: { fontStyle: "italic" } },
  ],
};
