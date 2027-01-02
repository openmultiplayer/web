import originalIncludeLanguages from "@theme-original/prism-include-languages";
import type * as PrismNamespace from "prismjs";

// Pawn highlighting for code blocks. Prism has no Pawn, so this is a port of the rules in
// Pawn Studio's TextMate grammar (syntaxes/pawn.tmLanguage.json in devbluen/pawn-studio,
// MIT licence): packed and raw strings with format placeholders and {RRGGBB} colours,
// tags (Float:, {Float, _}:, E_PLAYER_DATA:), directives, YSI keywords and ALL_CAPS
// constants. The docs mark most Pawn examples as ```c, so c uses it too; real C/C++
// examples are ```cpp, which Prism keeps as it is.

const KEYWORDS =
  "if|else|for|while|do|switch|case|default|break|continue|return|goto|sleep|exit|state|new|decl|static|const|stock|public|native|forward|enum|operator|sizeof|tagof|char|defined|foreach|using|yield";

const BUILTIN_TAGS =
  "Float|bool|File|Text|PlayerText|Text3D|PlayerText3D|DB|DBResult|DBStatement|Menu|Fixed|Cache|MySQL|ORM|Timer|Iterator|Group|Language|Style|DynamicObject|string|STREAMER_TAG_[A-Z_0-9]+|_";

const stringInside = {
  escape: /\\(?:x[0-9A-Fa-f]+;?|[0-9]+;?|[abefnrtv0\\"'%])/,
  placeholder: /%%|%[-+0#]*(?:[0-9]+|\*)?(?:\.(?:[0-9]+|\*))?[dibcfsxXqeuph]/,
  "color-code": /\{[0-9A-Fa-f]{6}\}/,
};

// Plain, packed (!"..."), raw (\"...") and packed raw strings, including line continuations.
const pawnString = {
  pattern: /(?:!\\|\\!|!|\\)?"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,
  greedy: true,
  inside: stringInside,
};

const pawnChar = { pattern: /'(?:\\(?:x[0-9A-Fa-f]+;?|[0-9]+;?|.)|[^'\\\r\n])'/, greedy: true };

export default function prismIncludeLanguages(Prism: typeof PrismNamespace): void {
  originalIncludeLanguages(Prism);

  const pawn: PrismNamespace.Grammar = {
    comment: [
      { pattern: /\/\*[\s\S]*?(?:\*\/|$)/, greedy: true },
      { pattern: /\/\/.*/, greedy: true },
    ],
    macro: {
      // Match whole literals so only // and /* outside quotes end the directive.
      pattern: new RegExp(
        String.raw`(^[\t ]*)#[\t ]*[a-z]+\b(?:${pawnString.pattern.source}|${pawnChar.pattern.source}|[^\r\n\\/]|\/(?![*/])|\\(?:\r\n|[\s\S]))*`,
        "m",
      ),
      lookbehind: true,
      greedy: true,
      inside: {
        string: [
          { pattern: /^(#\s*(?:include|tryinclude)\s*)<[^>]*>/, lookbehind: true },
          pawnString,
        ],
        char: pawnChar,
        directive: { pattern: /^#\s*[a-z]+/, alias: "keyword" },
        "macro-name": { pattern: /(^#\s*define\s+)[A-Za-z_@][\w@]*/, lookbehind: true, alias: "function" },
        "pragma-option": {
          pattern:
            /(^#\s*pragma\s+)\b(?:align|amxlimit|amxram|codepage|compress|ctrlchar|deprecated|dynamic|library|naked|nodestruct|option|overlay|pack|rational|semicolon|tabsize|unused|unread|unwritten|warning|disable|enable|push|pop|compat|stack|heap)\b/,
          lookbehind: true,
          alias: "attr-name",
        },
        comment: Prism.languages.c?.comment ?? /\/\/.*|\/\*[\s\S]*?\*\//,
        number: /\b(?:0[xX][0-9A-Fa-f_]+|0[bB][01_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][-+]?\d+)?)\b/,
      },
    },
    string: pawnString,
    char: pawnChar,
    "class-name": [
      // Tags: built-in ones, {Tag, _}: groups, and any other name followed by a single colon,
      // except keywords (default:) and the constants after case (case SOME_STATE:).
      { pattern: new RegExp(`(?<![\\w@])(?:${BUILTIN_TAGS}):(?!:)`) },
      { pattern: /\{\s*[A-Za-z_@][\w@]*(?:\s*,\s*[A-Za-z_@][\w@]*)*\s*\}:(?!:)/ },
      {
        pattern: new RegExp(`(?<![\\w@])(?<!\\bcase\\b[^:;\\n]*)(?!(?:${KEYWORDS})(?![\\w@]))[A-Za-z_@][\\w@]*:(?!:)`),
      },
    ],
    keyword: [
      /(?<![\w@])(?:if|else|for|while|do|switch|case|default|break|continue|return|goto|sleep|exit|state)(?![\w@])/,
      /(?<![\w@])(?:new|decl|enum|static|const|stock|public|native|forward|operator)(?![\w@])/,
      /(?<![\w@])(?:sizeof|tagof|char|defined|__addressof|__nameof|__emit)(?![\w@])/,
      // YSI
      /(?<![\w@])(?:hook|foreach|inline|using|remotefunc|loadtext|iterator|yield|defer|global|foreign|master_func|group_hook)(?![\w@])/,
      /(?<![\w@])(?:task|ptask|timer)(?=\s+[A-Za-z_@][\w@]*)/,
    ],
    boolean: /(?<![\w@])(?:true|false)(?![\w@])/,
    builtin:
      /(?<![\w@])(?:cellmax|cellmin|cellbits|charmax|charmin|charbits|ucharmax|debug|__Pawn|__PawnBuild|__line|__file|__date|__time|__compat)(?![\w@])/,
    function: [/(?<![\w@])@?[A-Za-z_][\w@]*(?=\s*\()/, /@[A-Za-z_][\w@]*/],
    constant: /(?<![\w@])_*[A-Z][A-Z0-9_]*[A-Z0-9](?![\w@])/,
    number: /\b(?:0[xX][0-9A-Fa-f][0-9A-Fa-f_]*|0[bB][01][01_]*|[0-9][0-9_]*\.[0-9][0-9_]*(?:[eE][-+]?[0-9]+)?|[0-9][0-9_]*[eE][-+]?[0-9]+|[0-9][0-9_]*)\b/,
    operator: /\.\.\.?|>>>=|<<=|>>=|[-+*/%&|^]=|==|!=|<=|>=|\+\+|--|&&|\|\||>>>|<<|>>|[-+*/%=!<>&|^~?:]/,
    punctuation: /[{}[\];(),.]/,
  };

  Prism.languages.pawn = pawn;
  Prism.languages.pwn = pawn;
  Prism.languages.inc = pawn;
  Prism.languages.c = pawn;
}
