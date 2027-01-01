"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { ACTIVE_LOCALES } from "@/i18n/locales";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("LanguageSwitcher");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const choose = (code: (typeof ACTIVE_LOCALES)[number]["code"]) => {
    setOpen(false);
    if (code !== locale) router.replace(pathname, { locale: code });
  };

  return (
    <div className="relative" ref={rootRef}>
      <Button
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t("label")}
        onClick={() => setOpen((value) => !value)}
        variant="secondary"
        className="h-8 min-h-8 px-2 text-[10px]"
        title={t("label")}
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
        <span aria-hidden="true" className="font-mono text-[9px] uppercase">
          {locale}
        </span>
      </Button>
      {open ? (
        <ul
          aria-label={t("label")}
          className="absolute end-0 top-full z-[70] mt-2 grid max-h-[70vh] w-56 grid-cols-2 gap-0.5 overflow-y-auto rounded-lg border border-border bg-surface p-1.5 shadow-xl"
          role="listbox"
        >
          {ACTIVE_LOCALES.map((item) => (
            <li key={item.code}>
              <button
                aria-selected={item.code === locale}
                className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-start text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                  item.code === locale
                    ? "bg-primary-soft font-bold text-primary"
                    : "text-foreground hover:bg-surface-soft"
                }`}
                dir={item.dir}
                lang={item.code}
                onClick={() => choose(item.code)}
                role="option"
                type="button"
              >
                <span>{item.nativeName}</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] uppercase text-muted"
                >
                  {item.code}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
