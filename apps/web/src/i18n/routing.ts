import { defineRouting } from "next-intl/routing";
import { ACTIVE_LOCALE_CODES } from "./locales";

export const routing = defineRouting({
  // Only ar/en are prerendered for GitHub Pages; the other 14 interface
  // languages are deferred until a real server hosts the site (see locales.ts).
  locales: [...ACTIVE_LOCALE_CODES],
  defaultLocale: "ar",
  localePrefix: "always",
  localeDetection: false,
});
