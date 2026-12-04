"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("LanguageSwitcher");
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <Button
      aria-label={locale === "ar" ? t("switchToEnglish") : t("switchToArabic")}
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      variant="secondary"
      className="size-8 min-h-8 px-0 text-[10px]"
      title={locale === "ar" ? t("switchToEnglish") : t("switchToArabic")}
    >
      <svg
        aria-hidden="true"
        className="size-3.5"
        viewBox="0 0 20 20"
        fill="none"
      >
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M3 10h14M10 3c2 2 3 4.3 3 7s-1 5-3 7c-2-2-3-4.3-3-7s1-5 3-7Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </svg>
      <span aria-hidden="true" className="font-mono text-[9px]">
        {locale === "ar" ? "EN" : "AR"}
      </span>
    </Button>
  );
}
