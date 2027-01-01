"use client";

import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import { BilingualTitle } from "@/components/course/bilingual-title";
import type { BeginnerLevel } from "@/data/course-levels";

export type CatalogBrowserCourse = {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
  status: "available" | "inProgress" | "planned";
  statusLabel: string;
  description?: string;
  href?: string;
  level: BeginnerLevel;
  prerequisites: {
    slug: string;
    titleAr: string;
    titleEn: string;
    href?: string;
  }[];
  prerequisiteNote?: string;
  pathSlug: string;
};

export type CatalogBrowserDomain = {
  slug: string;
  titleAr: string;
  titleEn: string;
  description: string;
  courses: CatalogBrowserCourse[];
};

export type CatalogBrowserLabels = {
  filterLabel: string;
  filterAll: string;
  searchLabel: string;
  searchPlaceholder: string;
  resultsCount: string;
  noResults: string;
  clearFilters: string;
  openRoadmap: string;
  requiresBadge: string;
  prerequisitesLabel: string;
  preferredAfterLabel: string;
  prerequisitesPathLink: string;
  levels: Record<BeginnerLevel, { label: string; hint: string }>;
};

type LevelFilter = BeginnerLevel | "all";

const LEVEL_ORDER: BeginnerLevel[] = [
  "absolute-zero",
  "programming-beginner",
  "specialty-beginner",
];

const levelChipStyle: Record<BeginnerLevel, string> = {
  "absolute-zero": "bg-success-soft text-success",
  "programming-beginner": "bg-primary-soft text-primary",
  "specialty-beginner": "bg-accent-soft text-foreground",
};

const statusStyle: Record<CatalogBrowserCourse["status"], string> = {
  available: "bg-success-soft text-success",
  inProgress: "bg-accent-soft text-foreground",
  planned: "bg-surface-strong text-muted",
};

/** Arabic-aware search normalization: diacritics, hamza and ة/ي variants. */
function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

type CoursesCatalogBrowserProps = {
  domains: CatalogBrowserDomain[];
  labels: CatalogBrowserLabels;
  locale: string;
};

/**
 * Instant level filter + Arabic/English name search over the full catalog.
 * Specialty-beginner cards carry a "requires prior foundations" badge with
 * links to the prerequisite courses and to the guided path that orders them.
 */
export function CoursesCatalogBrowser({
  domains,
  labels,
  locale,
}: CoursesCatalogBrowserProps) {
  const [level, setLevel] = useState<LevelFilter>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const result: Record<LevelFilter, number> = {
      all: 0,
      "absolute-zero": 0,
      "programming-beginner": 0,
      "specialty-beginner": 0,
    };
    for (const domain of domains) {
      for (const course of domain.courses) {
        result.all += 1;
        result[course.level] += 1;
      }
    }
    return result;
  }, [domains]);

  const visibleDomains = useMemo(() => {
    const needle = normalizeSearch(query);
    return domains
      .map((domain) => ({
        ...domain,
        courses: domain.courses.filter((course) => {
          if (level !== "all" && course.level !== level) return false;
          if (!needle) return true;
          const haystack = normalizeSearch(
            [course.titleAr, course.titleEn, course.code, course.slug].join(
              " ",
            ),
          );
          return needle.split(" ").every((word) => haystack.includes(word));
        }),
      }))
      .filter((domain) => domain.courses.length > 0);
  }, [domains, level, query]);

  const visibleCount = visibleDomains.reduce(
    (total, domain) => total + domain.courses.length,
    0,
  );
  const isFiltered = level !== "all" || query.trim() !== "";

  const filterButton = (value: LevelFilter, text: string) => {
    const active = level === value;
    return (
      <button
        aria-pressed={active}
        className={`inline-flex min-h-11 items-center gap-2 rounded-md border px-3 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          active
            ? "border-primary bg-primary text-white"
            : "border-border bg-surface text-foreground hover:border-primary hover:text-primary"
        }`}
        key={value}
        onClick={() => setLevel(value)}
        type="button"
      >
        {text}
        <span
          className={`rounded-md px-1.5 py-0.5 text-xs font-bold ${
            active ? "bg-white/20 text-white" : "bg-surface-strong text-muted"
          }`}
        >
          {counts[value]}
        </span>
      </button>
    );
  };

  return (
    <div>
      <div className="rounded-md border border-border bg-surface p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <label
              className="block text-sm font-bold text-foreground"
              htmlFor="course-search"
            >
              {labels.searchLabel}
            </label>
            <input
              className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground outline-none placeholder:text-muted focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              id="course-search"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.searchPlaceholder}
              type="search"
              value={query}
            />
          </div>
          <fieldset>
            <legend className="text-sm font-bold text-foreground">
              {labels.filterLabel}
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {filterButton("all", labels.filterAll)}
              {LEVEL_ORDER.map((value) =>
                filterButton(value, labels.levels[value].label),
              )}
            </div>
          </fieldset>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p aria-live="polite" className="text-sm font-semibold text-muted">
            {labels.resultsCount.replace("{count}", String(visibleCount))}
          </p>
          {level !== "all" && (
            <p className="text-sm leading-6 text-foreground-subtle">
              {labels.levels[level].hint}
            </p>
          )}
          {isFiltered && (
            <button
              className="text-sm font-bold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              onClick={() => {
                setLevel("all");
                setQuery("");
              }}
              type="button"
            >
              {labels.clearFilters}
            </button>
          )}
        </div>
      </div>

      {visibleCount === 0 ? (
        <p className="mt-6 rounded-md border border-border bg-surface p-5 leading-7 text-muted">
          {labels.noResults}
        </p>
      ) : (
        <div className="mt-6 space-y-8">
          {visibleDomains.map((domain) => (
            <section
              aria-labelledby={`domain-${domain.slug}`}
              className="scroll-mt-28 rounded-md border border-border bg-surface p-5 sm:p-6"
              id={domain.slug}
              key={domain.slug}
            >
              <header className="mb-5">
                <h2
                  className="text-xl font-black text-foreground sm:text-2xl"
                  id={`domain-${domain.slug}`}
                >
                  <BilingualTitle
                    locale={locale}
                    titleAr={domain.titleAr}
                    titleEn={domain.titleEn}
                  />
                </h2>
                <p className="mt-2 leading-7 text-foreground-subtle">
                  {domain.description}
                </p>
              </header>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {domain.courses.map((course) => {
                  const specialty = course.level === "specialty-beginner";
                  const hasPrerequisites =
                    course.prerequisites.length > 0 ||
                    Boolean(course.prerequisiteNote);
                  return (
                    <article
                      className="flex flex-col rounded-md border border-border bg-background p-4"
                      key={course.slug}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-surface-strong px-2.5 py-1 font-mono text-xs font-bold text-foreground-subtle">
                          <bdi dir="ltr">{course.code}</bdi>
                        </span>
                        <span
                          className={`rounded-md px-2.5 py-1 text-xs font-bold ${levelChipStyle[course.level]}`}
                        >
                          {labels.levels[course.level].label}
                        </span>
                        <span
                          className={`ms-auto rounded-md px-2.5 py-1 text-xs font-bold ${statusStyle[course.status]}`}
                        >
                          {course.statusLabel}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-black text-foreground">
                        <BilingualTitle
                          locale={locale}
                          titleAr={course.titleAr}
                          titleEn={course.titleEn}
                        />
                      </h3>
                      {course.description && (
                        <p className="mb-4 mt-2 line-clamp-2 overflow-hidden text-sm leading-7 text-muted">
                          {course.description}
                        </p>
                      )}
                      {(specialty || hasPrerequisites) && (
                        <div className="mb-4 rounded-md border border-border bg-surface p-3">
                          {specialty && (
                            <span className="inline-flex rounded-md bg-warning-soft px-2.5 py-1 text-xs font-black text-warning">
                              {labels.requiresBadge}
                            </span>
                          )}
                          {hasPrerequisites && (
                            <p className="mt-2 text-sm leading-7 text-foreground-subtle">
                              <span className="font-bold text-foreground">
                                {specialty
                                  ? labels.prerequisitesLabel
                                  : labels.preferredAfterLabel}
                                :{" "}
                              </span>
                              {course.prerequisites.map(
                                (prerequisite, index) => (
                                  <span key={prerequisite.slug}>
                                    {index > 0 &&
                                      (locale === "ar" ? "، " : ", ")}
                                    {prerequisite.href ? (
                                      <Link
                                        className="font-bold text-primary underline-offset-4 hover:underline"
                                        href={prerequisite.href}
                                      >
                                        <BilingualTitle
                                          locale={locale}
                                          titleAr={prerequisite.titleAr}
                                          titleEn={prerequisite.titleEn}
                                        />
                                      </Link>
                                    ) : (
                                      <BilingualTitle
                                        locale={locale}
                                        titleAr={prerequisite.titleAr}
                                        titleEn={prerequisite.titleEn}
                                      />
                                    )}
                                  </span>
                                ),
                              )}
                              {course.prerequisiteNote && (
                                <span>
                                  {course.prerequisites.length > 0 && " · "}
                                  {course.prerequisiteNote}
                                </span>
                              )}
                            </p>
                          )}
                          {specialty && (
                            <Link
                              className="mt-2 inline-flex text-sm font-bold text-primary underline-offset-4 hover:underline"
                              href={`/paths#path-${course.pathSlug}`}
                            >
                              {labels.prerequisitesPathLink}
                            </Link>
                          )}
                        </div>
                      )}
                      {course.href && (
                        <Link
                          className="mt-auto inline-flex self-start rounded-md border border-primary px-3 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
                          href={course.href}
                        >
                          {labels.openRoadmap}
                        </Link>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
