import * as rootParams from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

const messageLoaders = {
  ar: () => import("../../messages/ar.json").then((module) => module.default),
  en: () => import("../../messages/en.json").then((module) => module.default),
  es: () => import("../../messages/es.json").then((module) => module.default),
  fr: () => import("../../messages/fr.json").then((module) => module.default),
  de: () => import("../../messages/de.json").then((module) => module.default),
  pt: () => import("../../messages/pt.json").then((module) => module.default),
  it: () => import("../../messages/it.json").then((module) => module.default),
  ru: () => import("../../messages/ru.json").then((module) => module.default),
  tr: () => import("../../messages/tr.json").then((module) => module.default),
  ur: () => import("../../messages/ur.json").then((module) => module.default),
  hi: () => import("../../messages/hi.json").then((module) => module.default),
  zh: () => import("../../messages/zh.json").then((module) => module.default),
  ja: () => import("../../messages/ja.json").then((module) => module.default),
  ko: () => import("../../messages/ko.json").then((module) => module.default),
  id: () => import("../../messages/id.json").then((module) => module.default),
  fa: () => import("../../messages/fa.json").then((module) => module.default),
};

export default getRequestConfig(async ({ locale }) => {
  const requestedLocale = locale ?? (await rootParams.locale());

  if (!hasLocale(routing.locales, requestedLocale)) {
    notFound();
  }

  return {
    locale: requestedLocale,
    messages: await messageLoaders[requestedLocale](),
  };
});
