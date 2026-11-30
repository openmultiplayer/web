// Servers describe their language in free text ("EN", "Português - Brasil", "RO/EN").
// `keywords` drive the server list's language filter (substring match, as before).
// `aliases` add spellings that are only safe to match as whole words, for showing a
// server's language by name. Entries without `filter` are only used for display.
type Language = {
  name: string;
  code: string;
  keywords: string[];
  aliases?: string[];
  filter?: boolean;
};

const LANGUAGES: Language[] = [
  { name: "English", code: "en", keywords: ["English", "EN", "Eng"], filter: true },
  { name: "Arabic", code: "ar", keywords: ["Arabic", "العربية"], aliases: ["AR"], filter: true },
  { name: "Czech", code: "cs", keywords: ["Czech", "CZ", "Čeština"], aliases: ["Cestina"], filter: true },
  { name: "Chinese", code: "zh", keywords: ["Chinese", "CN", "ZH", "中文"], filter: true },
  { name: "Dutch", code: "nl", keywords: ["Dutch", "NL", "Nederlands"], filter: true },
  { name: "French", code: "fr", keywords: ["French", "FR", "Français"], aliases: ["Francais"], filter: true },
  { name: "German", code: "de", keywords: ["German", "DE", "GER", "Deutsch"], filter: true },
  { name: "Hungarian", code: "hu", keywords: ["Hungarian", "HU", "Magyar"], filter: true },
  { name: "Indonesian", code: "id", keywords: ["Indonesian", "ID", "Bahasa Indonesia"], aliases: ["Indonesia", "Bahasa"], filter: true },
  { name: "Italian", code: "it", keywords: ["Italian", "IT", "Italiano"], filter: true },
  { name: "Polish", code: "pl", keywords: ["Polish", "PL", "Polski"], filter: true },
  { name: "Portuguese", code: "pt", keywords: ["Portuguese", "PT", "Português"], aliases: ["Portugues", "BR", "Brasil", "Brasileiro"], filter: true },
  { name: "Romanian", code: "ro", keywords: ["Romanian", "RO", "Română"], aliases: ["Romana"], filter: true },
  { name: "Russian", code: "ru", keywords: ["Russian", "RU", "RUS", "Русский"], aliases: ["Russia"], filter: true },
  { name: "Spanish", code: "es", keywords: ["Spanish", "ES", "Español"], aliases: ["Espanol", "ESP"], filter: true },
  { name: "Turkish", code: "tr", keywords: ["Turkish", "TR", "Türkçe"], aliases: ["Turkce"], filter: true },
  { name: "Ukrainian", code: "uk", keywords: ["Ukrainian", "UK", "Українська"], filter: true },
  { name: "Vietnamese", code: "vi", keywords: ["Vietnamese", "VI", "Viet Nam", "Tiếng Việt"], filter: true },
  { name: "Bulgarian", code: "bg", keywords: ["Bulgarian", "BG"] },
  { name: "Filipino", code: "fil", keywords: ["Filipino", "Tagalog"] },
  { name: "Lithuanian", code: "lt", keywords: ["Lithuanian", "LT", "Lietuvių"], aliases: ["Lietuviu"] },
  { name: "Macedonian", code: "mk", keywords: ["Macedonian", "MK"] },
  { name: "Malayalam", code: "ml", keywords: ["Malayalam"] },
  { name: "Tamil", code: "ta", keywords: ["Tamil"] },
];

export const languageFilters = LANGUAGES.filter((language) => language.filter);

export const checkLanguage = (serverLanguage: string, filterName: string): boolean => {
  if (!filterName) {
    return true;
  }

  const filter = languageFilters.find((item) => item.name === filterName);

  if (!filter) {
    return true;
  }

  const normalizedLanguage = serverLanguage.toLowerCase();
  return filter.keywords.some((keyword) => normalizedLanguage.includes(keyword.toLowerCase()));
};

const fold = (text: string) => text.toLocaleLowerCase("en");

// The languages named in a server's language text, in the order they appear.
const matchLanguages = (serverLanguage: string): Language[] => {
  const words = serverLanguage.split(/[^\p{L}]+/u).filter(Boolean).map(fold);
  const text = ` ${words.join(" ")} `;
  const found: { language: Language; at: number }[] = [];

  for (const language of LANGUAGES) {
    let at = -1;
    for (const spelling of [...language.keywords, ...(language.aliases ?? [])]) {
      const phrase = fold(spelling).split(/[^\p{L}]+/u).filter(Boolean).join(" ");
      if (!phrase) continue;
      const index = text.indexOf(` ${phrase} `);
      if (index !== -1 && (at === -1 || index < at)) at = index;
    }
    if (at !== -1) found.push({ language, at });
  }

  return found.sort((a, b) => a.at - b.at).map(({ language }) => language);
};

const displayNames = new Map<string, Intl.DisplayNames | null>();

const localName = (code: string, fallback: string, locale: string): string => {
  if (!displayNames.has(locale)) {
    try {
      displayNames.set(locale, new Intl.DisplayNames([locale, "en"], { type: "language" }));
    } catch {
      displayNames.set(locale, null);
    }
  }
  const name = displayNames.get(locale)?.of(code);
  if (!name || name === code) return fallback;
  return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
};

// "EN" → "English", "RO/EN" → "Romanian / English", in the reader's language.
// Text that names no known language is shown as the server wrote it.
export const languageName = (serverLanguage: string, locale: string): string => {
  const languages = matchLanguages(serverLanguage);
  if (languages.length === 0) return serverLanguage.trim();
  return languages.map((language) => localName(language.code, language.name, locale)).join(" / ");
};
