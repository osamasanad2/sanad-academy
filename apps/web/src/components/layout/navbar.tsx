"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import {
  CourseSearch,
  type CourseSearchItem,
} from "@/components/layout/course-search";
import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { courseCatalogMap } from "@/data/course-catalog-map";

const POPULAR_SLUGS = [
  "python",
  "javascript",
  "react",
  "ccna",
  "cybersecurity-foundations",
  "sql",
  "flutter",
  "laravel",
];

export function Navbar() {
  const t = useTranslations("Navigation");
  const locale = useLocale();
  const ar = locale === "ar";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);

  // Search index and counts come straight from the catalog map, so the
  // navbar stays accurate as courses are added without manual updates.
  const { searchItems, popularCourses, availableCount, totalCount } =
    useMemo(() => {
      const items: CourseSearchItem[] = courseCatalogMap.flatMap((domain) =>
        domain.courses.map((course) => ({
          slug: course.slug,
          code: course.code,
          titleAr: course.titleAr,
          titleEn: course.titleEn,
          domainAr: domain.titleAr,
          domainEn: domain.titleEn,
          href: course.href ?? `/courses#${domain.slug}`,
          status:
            course.status === "available"
              ? ("available" as const)
              : ("planned" as const),
        })),
      );
      return {
        searchItems: items,
        popularCourses: POPULAR_SLUGS.map((slug) =>
          items.find((item) => item.slug === slug),
        ).filter((item): item is CourseSearchItem => Boolean(item)),
        availableCount: items.filter((item) => item.status === "available")
          .length,
        totalCount: items.length,
      };
    }, []);

  useEffect(() => {
    if (!mobileOpen && !exploreOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setExploreOpen(false);
      }
    }
    function onPointerDown(event: MouseEvent) {
      if (
        exploreOpen &&
        exploreRef.current &&
        !exploreRef.current.contains(event.target as Node)
      ) {
        setExploreOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobileOpen, exploreOpen]);

  const desktopLinkClass =
    "whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold xl:px-3 text-foreground-subtle transition-colors hover:bg-surface-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
  const mobileLinkClass =
    "rounded-lg px-3 py-3 text-sm font-bold text-foreground hover:bg-surface-soft";

  function closeAll() {
    setMobileOpen(false);
    setExploreOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 shadow-sm shadow-black/[0.03]">
      <div className="bg-primary text-white">
        <Container className="flex min-h-9 items-center justify-center py-1 text-center text-xs font-semibold sm:justify-between sm:text-[0.8rem]">
          <p>
            {t("announcement", {
              available: new Intl.NumberFormat(ar ? "ar-EG" : "en-US").format(
                availableCount,
              ),
              total: new Intl.NumberFormat(ar ? "ar-EG" : "en-US").format(
                totalCount,
              ),
            })}
          </p>
          <Link
            className="hidden shrink-0 font-bold underline-offset-4 hover:underline sm:inline"
            href="/courses"
            onClick={closeAll}
          >
            {t("allCourses")}
          </Link>
        </Container>
      </div>

      <div className="border-b border-border/80 bg-background/95 backdrop-blur-xl">
        <div className="relative mx-auto flex h-[4.5rem] w-full max-w-[80rem] items-center gap-2 px-4 sm:px-6 lg:px-8 xl:gap-3">
          <Link
            aria-label={t("brand")}
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            href="/"
            onClick={closeAll}
          >
            <BrandLogo brand={t("brand")} />
          </Link>

          <nav
            aria-label={t("primaryNavigation")}
            className="hidden items-center gap-0.5 lg:flex"
          >
            <div ref={exploreRef}>
              <button
                aria-expanded={exploreOpen}
                aria-haspopup="true"
                className={`${desktopLinkClass} inline-flex items-center gap-1.5`}
                onClick={() => setExploreOpen((open) => !open)}
                type="button"
              >
                <span>{t("explore")}</span>
                <svg
                  aria-hidden="true"
                  className={`size-4 transition-transform ${exploreOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="m5 7.5 5 5 5-5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.75"
                  />
                </svg>
              </button>

              {exploreOpen && (
                <div className="absolute start-4 top-full z-50 mt-3 max-h-[calc(100dvh-8.5rem)] w-[min(52rem,calc(100%-2rem))] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-surface p-5 shadow-2xl sm:start-6 sm:w-[min(52rem,calc(100%-3rem))] lg:start-8 lg:w-[min(52rem,calc(100%-4rem))]">
                  <div className="grid min-w-0 gap-6 md:grid-cols-[minmax(0,1fr)_15rem]">
                    <div className="min-w-0">
                      <p className="mb-3 break-words text-xs font-bold uppercase tracking-wide text-muted">
                        {t("domainTracks")}
                      </p>
                      <ul className="grid min-w-0 grid-cols-2 gap-1 xl:grid-cols-3">
                        {courseCatalogMap.map((domain) => {
                          const available = domain.courses.filter(
                            (course) => course.status === "available",
                          ).length;
                          return (
                            <li className="min-w-0" key={domain.slug}>
                              <Link
                                className="block min-w-0 rounded-lg px-3 py-2 transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-primary"
                                href={`/courses#${domain.slug}`}
                                onClick={closeAll}
                              >
                                <span className="block break-words text-sm font-bold leading-snug text-foreground">
                                  {ar ? domain.titleAr : domain.titleEn}
                                </span>
                                <span className="mt-0.5 block break-words text-xs text-muted">
                                  {t("coursesAvailableCount", {
                                    available,
                                    total: domain.courses.length,
                                  })}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    <div className="min-w-0 border-t border-border pt-4 md:border-s md:border-t-0 md:ps-5 md:pt-0">
                      <p className="mb-3 break-words text-xs font-bold uppercase tracking-wide text-muted">
                        {t("popularCourses")}
                      </p>
                      <ul className="grid min-w-0 gap-1">
                        {popularCourses.map((course) => (
                          <li className="min-w-0" key={course.slug}>
                            <Link
                              className="flex min-w-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-surface-soft hover:text-primary"
                              href={course.href}
                              onClick={closeAll}
                              title={ar ? course.titleAr : course.titleEn}
                            >
                              <span className="min-w-0 flex-1 truncate">
                                {ar ? course.titleAr : course.titleEn}
                              </span>
                              <span className="shrink-0 rounded-full bg-success-soft px-2 py-0.5 text-[0.65rem] font-bold text-success">
                                {t("availableNow")}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        className="mt-3 inline-flex max-w-full items-center gap-1 break-words px-3 text-sm font-bold text-primary hover:underline"
                        href="/courses"
                        onClick={closeAll}
                      >
                        {t("allCourses")}
                        <svg
                          aria-hidden="true"
                          className="size-4 shrink-0 rtl:rotate-180"
                          fill="none"
                          viewBox="0 0 20 20"
                        >
                          <path
                            d="m7.5 5 5 5-5 5"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.75"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link className={desktopLinkClass} href="/#paths">
              {t("paths")}
            </Link>
            <Link className={desktopLinkClass} href="/#certificates">
              {t("certificates")}
            </Link>
            <Link className={desktopLinkClass} href="/dashboard">
              {t("dashboard")}
            </Link>
          </nav>

          <div className="ms-auto hidden min-w-0 flex-1 max-w-[15rem] xl:block">
            <CourseSearch items={searchItems} variant="nav" />
          </div>

          <div className="ms-auto flex shrink-0 items-center gap-2 xl:ms-0">
            <div className="hidden sm:block lg:hidden xl:block">
              <ThemeSwitcher />
            </div>
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            <div className="hidden items-center gap-1 lg:flex">
              <Link className={buttonClassName("ghost")} href="/auth/login">
                {t("signIn")}
              </Link>
              <Link
                className={`${buttonClassName("primary")} rounded-full px-5`}
                href="/auth/register"
              >
                {t("startFree")}
              </Link>
            </div>
            <button
              aria-controls="mobile-navigation"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
              className="inline-grid size-11 place-items-center rounded-lg border border-border bg-surface text-foreground lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="size-5"
                fill="none"
                viewBox="0 0 20 20"
              >
                {mobileOpen ? (
                  <path
                    d="m5 5 10 10M15 5 5 15"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.75"
                  />
                ) : (
                  <path
                    d="M3 5h14M3 10h14M3 15h14"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.75"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label={t("primaryNavigation")}
            className="border-t border-border bg-surface lg:hidden"
            id="mobile-navigation"
          >
            <Container className="grid max-h-[calc(100dvh-7rem)] gap-1 overflow-y-auto py-4">
              <div className="pb-2">
                <CourseSearch
                  items={searchItems}
                  onNavigate={closeAll}
                  variant="mobile"
                />
              </div>
              <Link className={mobileLinkClass} href="/" onClick={closeAll}>
                {t("home")}
              </Link>
              <Link
                className={mobileLinkClass}
                href="/courses"
                onClick={closeAll}
              >
                {t("courses")}
              </Link>
              <Link
                className={mobileLinkClass}
                href="/#paths"
                onClick={closeAll}
              >
                {t("paths")}
              </Link>
              <Link
                className={mobileLinkClass}
                href="/#certificates"
                onClick={closeAll}
              >
                {t("certificates")}
              </Link>
              <Link
                className={mobileLinkClass}
                href="/#mini-courses"
                onClick={closeAll}
              >
                {t("intensive")}
              </Link>
              <Link
                className={mobileLinkClass}
                href="/dashboard"
                onClick={closeAll}
              >
                {t("dashboard")}
              </Link>

              <div className="my-2 border-t border-border pt-3">
                <span className="block px-3 pb-2 text-xs font-bold text-muted">
                  {t("popularCourses")}
                </span>
                <div className="flex flex-wrap gap-1.5 px-3">
                  {popularCourses.map((course) => (
                    <Link
                      className="max-w-full break-words rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground-subtle transition-colors hover:border-primary hover:text-primary"
                      href={course.href}
                      key={course.slug}
                      onClick={closeAll}
                    >
                      {ar ? course.titleAr : course.titleEn}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="my-2 border-t border-border pt-3">
                <span className="block px-3 pb-2 text-xs font-bold text-muted">
                  {t("domainTracks")}
                </span>
                <div className="grid min-w-0 grid-cols-2 gap-1">
                  {courseCatalogMap.map((domain) => (
                    <Link
                      className="min-w-0 break-words rounded-lg px-3 py-2 text-sm font-semibold leading-snug text-foreground-subtle hover:bg-surface-soft"
                      href={`/courses#${domain.slug}`}
                      key={domain.slug}
                      onClick={closeAll}
                    >
                      {ar ? domain.titleAr : domain.titleEn}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-4">
                <Link
                  className={buttonClassName("secondary")}
                  href="/auth/login"
                  onClick={closeAll}
                >
                  {t("signIn")}
                </Link>
                <Link
                  className={buttonClassName("primary")}
                  href="/auth/register"
                  onClick={closeAll}
                >
                  {t("startFree")}
                </Link>
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-border pt-4">
                <ThemeSwitcher />
                <LanguageSwitcher />
              </div>
            </Container>
          </nav>
        )}
      </div>
    </header>
  );
}
