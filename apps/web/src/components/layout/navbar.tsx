"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Container } from "@/components/ui/container";

export function Navbar() {
  const t = useTranslations("Navigation");
  const [openMenu, setOpenMenu] = useState<"community" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const courseItems = [
    {
      href: "/courses/html",
      label: t("htmlCourse"),
      description: t("htmlCourseDescription"),
    },
    {
      href: "/courses/css",
      label: "CSS",
      description: t("cssCourseDescription"),
    },
    {
      href: "/courses/javascript",
      label: "JavaScript",
      description: t("javascriptCourseDescription"),
    },
    {
      href: "/courses/react",
      label: "React",
      description: t("reactCourseDescription"),
    },
    {
      href: "/courses/angular",
      label: "Angular",
      description: t("angularCourseDescription"),
    },
    {
      href: "/courses/python",
      label: "Python",
      description: t("pythonCourseDescription"),
    },
    {
      href: "/courses/java",
      label: "Java",
      description: t("javaCourseDescription"),
    },
    {
      href: "/courses#ai",
      label: t("aiCourse"),
      description: t("aiCourseDescription"),
    },
    {
      href: "/courses#cybersecurity",
      label: t("cyberCourse"),
      description: t("cyberCourseDescription"),
    },
    {
      href: "/courses#full-stack",
      label: t("fullStackCourse"),
      description: t("fullStackCourseDescription"),
    },
    {
      href: "/courses#programming-languages",
      label: t("languagesCourse"),
      description: t("languagesCourseDescription"),
    },
    {
      href: "/courses#devops",
      label: t("devopsCourse"),
      description: t("devopsCourseDescription"),
    },
    {
      href: "/courses#networks",
      label: t("networksCourse"),
      description: t("networksCourseDescription"),
    },
  ];
  const communityItems = [
    {
      href: "/projects",
      label: t("projects"),
      description: t("projectsDescription"),
    },
    {
      href: "/articles",
      label: t("articles"),
      description: t("articlesDescription"),
    },
    {
      href: "/leaderboard",
      label: t("leaderboard"),
      description: t("leaderboardDescription"),
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-xl">
        <Container className="flex h-20 items-center justify-between gap-4">
          <nav
            aria-label={t("primaryNavigation")}
            className="flex items-center"
          >
            <Link
              className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              href="/"
              onClick={() => setMobileOpen(false)}
            >
              <BrandLogo brand={t("brand")} />
            </Link>
          </nav>

          <nav
            aria-label={t("primaryNavigation")}
            className="hidden items-center gap-1 lg:flex"
          >
            <Link
              className="rounded-md px-3 py-2 text-sm font-semibold text-foreground-subtle transition-colors hover:bg-surface-soft hover:text-primary"
              href="/"
            >
              {t("home")}
            </Link>
            <div className="relative">
              <Link
                className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold text-foreground-subtle transition-colors hover:bg-surface-soft hover:text-primary"
                href="/courses"
                onClick={() => setOpenMenu(null)}
              >
                {t("courses")}
              </Link>
            </div>

            <Link
              className="rounded-md px-3 py-2 text-sm font-semibold text-foreground-subtle transition-colors hover:bg-surface-soft hover:text-primary"
              href="/challenges"
            >
              {t("challenges")}
            </Link>
            <Link
              className="rounded-md px-3 py-2 text-sm font-semibold text-foreground-subtle transition-colors hover:bg-surface-soft hover:text-primary"
              href="/jobs"
            >
              {t("jobs")}
            </Link>
            <Link
              className="rounded-md px-3 py-2 text-sm font-semibold text-foreground-subtle transition-colors hover:bg-surface-soft hover:text-primary"
              href="/articles"
            >
              {t("articles")}
            </Link>

            <div className="relative">
              <button
                aria-expanded={openMenu === "community"}
                className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold text-foreground-subtle transition-colors hover:bg-surface-soft hover:text-primary"
                onClick={() =>
                  setOpenMenu(openMenu === "community" ? null : "community")
                }
                type="button"
              >
                {t("community")}
                <svg
                  aria-hidden="true"
                  className="size-3.5"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="m4 6 4 4 4-4"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
              {openMenu === "community" && (
                <div className="absolute start-0 top-[calc(100%+0.75rem)] w-72 rounded-md border border-border bg-surface p-2 shadow-2xl">
                  {communityItems.map((item) => (
                    <Link
                      className="block rounded-md px-3 py-3 transition-colors hover:bg-surface-soft"
                      href={item.href}
                      key={item.href}
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="block text-sm font-bold text-foreground">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-muted">
                        {item.description}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ThemeSwitcher />
            </div>
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            <Link
              className="hidden rounded-md bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-colors hover:bg-primary-hover lg:inline-flex"
              href="/register"
            >
              {t("startFree")}
            </Link>
            <button
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
              className="inline-grid size-11 place-items-center rounded-md border border-border bg-surface text-foreground lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="size-5"
                viewBox="0 0 20 20"
                fill="none"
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
        </Container>

        {mobileOpen && (
          <div className="border-t border-border bg-surface lg:hidden">
            <Container className="grid max-h-[calc(100vh-5rem)] gap-1 overflow-y-auto py-4">
              <Link
                className="rounded-md px-3 py-3 text-sm font-bold text-foreground hover:bg-surface-soft"
                href="/"
                onClick={() => setMobileOpen(false)}
              >
                {t("home")}
              </Link>
              {courseItems.map((item) => (
                <Link
                  className="rounded-md px-3 py-3 text-sm font-bold text-foreground hover:bg-surface-soft"
                  href={item.href}
                  key={item.label}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                className="rounded-md px-3 py-3 text-sm font-bold text-foreground hover:bg-surface-soft"
                href="/challenges"
                onClick={() => setMobileOpen(false)}
              >
                {t("challenges")}
              </Link>
              <Link
                className="rounded-md px-3 py-3 text-sm font-bold text-foreground hover:bg-surface-soft"
                href="/jobs"
                onClick={() => setMobileOpen(false)}
              >
                {t("jobs")}
              </Link>
              <Link
                className="rounded-md px-3 py-3 text-sm font-bold text-foreground hover:bg-surface-soft"
                href="/articles"
                onClick={() => setMobileOpen(false)}
              >
                {t("articles")}
              </Link>
              {communityItems.map((item) => (
                <Link
                  className="rounded-md px-3 py-3 text-sm font-bold text-foreground hover:bg-surface-soft"
                  href={item.href}
                  key={item.href}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex items-center gap-2 border-t border-border pt-4">
                <ThemeSwitcher />
                <LanguageSwitcher />
              </div>
            </Container>
          </div>
        )}
      </header>
    </>
  );
}
