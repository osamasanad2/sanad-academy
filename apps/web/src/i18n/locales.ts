// Single source of truth for the site's interface languages. Course and
// lesson content exists in Arabic and English only for now; every other
// locale shows the English content with a translated notice (see layout).
export const LOCALES = [
  { code: "ar", nativeName: "العربية", dir: "rtl" },
  { code: "en", nativeName: "English", dir: "ltr" },
  { code: "es", nativeName: "Español", dir: "ltr" },
  { code: "fr", nativeName: "Français", dir: "ltr" },
  { code: "de", nativeName: "Deutsch", dir: "ltr" },
  { code: "pt", nativeName: "Português", dir: "ltr" },
  { code: "it", nativeName: "Italiano", dir: "ltr" },
  { code: "ru", nativeName: "Русский", dir: "ltr" },
  { code: "tr", nativeName: "Türkçe", dir: "ltr" },
  { code: "ur", nativeName: "اردو", dir: "rtl" },
  { code: "hi", nativeName: "हिन्दी", dir: "ltr" },
  { code: "zh", nativeName: "中文", dir: "ltr" },
  { code: "ja", nativeName: "日本語", dir: "ltr" },
  { code: "ko", nativeName: "한국어", dir: "ltr" },
  { code: "id", nativeName: "Bahasa Indonesia", dir: "ltr" },
  { code: "fa", nativeName: "فارسی", dir: "rtl" },
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];

export const LOCALE_CODES = LOCALES.map((locale) => locale.code) as [
  LocaleCode,
  ...LocaleCode[],
];

export function localeDir(code: string): "rtl" | "ltr" {
  return LOCALES.find((locale) => locale.code === code)?.dir ?? "ltr";
}

// Locales whose lesson content is not translated yet; they read English.
export function showsEnglishContent(code: string): boolean {
  return code !== "ar" && code !== "en";
}
