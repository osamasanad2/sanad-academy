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

// Locales prerendered in the static export. The other 14 interface
// languages are deferred until a real server hosts the site: prerendering
// all 16 multiplied the GitHub Pages artifact to ~10.5 GB (limit 1 GB),
// so deploys failed and the live site froze at 88 courses. Their
// translations stay in messages/ and the full 16-language state is
// preserved on the archive/i18n-16-languages branch; restoring a language
// is adding its code back to this list.
export const ACTIVE_LOCALE_CODES = ["ar", "en"] as const;

export const ACTIVE_LOCALES = LOCALES.filter((locale) =>
  (ACTIVE_LOCALE_CODES as readonly string[]).includes(locale.code),
);

export function localeDir(code: string): "rtl" | "ltr" {
  return LOCALES.find((locale) => locale.code === code)?.dir ?? "ltr";
}

// Locales whose lesson content is not translated yet; they read English.
export function showsEnglishContent(code: string): boolean {
  return code !== "ar" && code !== "en";
}
