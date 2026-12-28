"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";

export type CourseSearchItem = {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
  domainAr: string;
  domainEn: string;
  href: string;
  status: "available" | "planned" | "intensive";
  lessons?: number;
};

// Arabic-friendly normalization: strip diacritics/tatweel and unify letter
// variants so "الامن" finds "الأمن" and "شبكات" matches regardless of ة/ه.
function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

type CourseSearchProps = {
  items: CourseSearchItem[];
  variant?: "hero" | "nav" | "mobile";
  onNavigate?: () => void;
};

export function CourseSearch({
  items,
  variant = "nav",
  onNavigate,
}: CourseSearchProps) {
  const t = useTranslations("Navigation");
  const locale = useLocale();
  const ar = locale === "ar";
  const router = useRouter();
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => {
    const needle = normalize(query);
    if (!needle) return [];
    const scored = items
      .map((item) => {
        const haystack = normalize(
          `${item.titleAr} ${item.titleEn} ${item.code} ${item.domainAr} ${item.domainEn} ${item.slug.replaceAll("-", " ")}`,
        );
        const title = normalize(ar ? item.titleAr : item.titleEn);
        let score = -1;
        if (title.startsWith(needle)) score = 3;
        else if (haystack.split(" ").some((word) => word.startsWith(needle)))
          score = 2;
        else if (haystack.includes(needle)) score = 1;
        if (score >= 0 && item.status !== "planned") score += 0.5;
        return { item, score };
      })
      .filter((entry) => entry.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
    return scored.map((entry) => entry.item);
  }, [items, query, ar]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  function go(item: CourseSearchItem) {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    router.push(item.href);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && open && results[activeIndex]) {
      event.preventDefault();
      go(results[activeIndex]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  const isHero = variant === "hero";

  return (
    <div className="relative w-full" ref={rootRef}>
      <div
        className={
          isHero
            ? "flex items-center gap-2 rounded-xl border border-border bg-surface p-2 shadow-lg shadow-primary/5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25"
            : "flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25"
        }
      >
        <svg
          aria-hidden="true"
          className={`shrink-0 text-muted ${isHero ? "ms-2 size-5" : "size-4"}`}
          fill="none"
          viewBox="0 0 20 20"
        >
          <circle
            cx="9"
            cy="9"
            r="6"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="m13.5 13.5 4 4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.75"
          />
        </svg>
        <input
          aria-activedescendant={
            open && results[activeIndex]
              ? `${listboxId}-${results[activeIndex].slug}`
              : undefined
          }
          aria-autocomplete="list"
          aria-controls={listboxId}
          aria-expanded={open && query.length > 0}
          aria-label={t("searchLabel")}
          className={`min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted ${
            isHero ? "py-2.5 text-base" : "py-1 text-sm"
          }`}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={t("searchPlaceholder")}
          role="combobox"
          type="search"
          value={query}
        />
        {isHero && (
          <span className="hidden shrink-0 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white sm:block">
            {t("searchAction")}
          </span>
        )}
      </div>

      {open && query.trim().length > 0 && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-surface shadow-2xl">
          {results.length > 0 ? (
            <ul
              aria-label={t("searchLabel")}
              className="max-h-96 overflow-y-auto p-1.5"
              id={listboxId}
              role="listbox"
            >
              {results.map((item, index) => (
                <li
                  aria-selected={index === activeIndex}
                  id={`${listboxId}-${item.slug}`}
                  key={item.slug}
                  role="option"
                >
                  <Link
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-start transition-colors ${
                      index === activeIndex
                        ? "bg-primary-soft"
                        : "hover:bg-surface-soft"
                    }`}
                    href={item.href}
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                      onNavigate?.();
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-soft px-1 text-center font-mono text-[0.65rem] font-bold leading-tight text-primary">
                      {item.code}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-foreground">
                        {ar ? item.titleAr : item.titleEn}
                      </span>
                      <span className="block truncate text-xs text-muted">
                        {ar ? item.domainAr : item.domainEn}
                        {item.lessons
                          ? ` · ${t("lessonsCount", { count: item.lessons })}`
                          : ""}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[0.65rem] font-bold ${
                        item.status === "planned"
                          ? "bg-accent-soft text-warning"
                          : "bg-success-soft text-success"
                      }`}
                    >
                      {item.status === "planned"
                        ? t("plannedBadge")
                        : item.status === "intensive"
                          ? t("intensiveBadge")
                          : t("availableNow")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-5 text-center text-sm text-muted">
              {t("searchNoResults", { query: query.trim() })}
            </p>
          )}
          <Link
            className="block border-t border-border bg-surface-soft px-4 py-2.5 text-center text-xs font-bold text-primary hover:underline"
            href="/courses"
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
          >
            {t("allCourses")}
          </Link>
        </div>
      )}
    </div>
  );
}
