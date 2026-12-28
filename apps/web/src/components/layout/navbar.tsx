"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Navbar() {
  const t = useTranslations("Navigation");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen && !coursesMenuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setCoursesMenuOpen(false);
      }
    }
    function onPointerDown(event: MouseEvent) {
      if (
        coursesMenuOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCoursesMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobileOpen, coursesMenuOpen]);

  const availableCourseItems = [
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
      href: "/courses/typescript",
      label: "TypeScript 5",
      description: t("typescriptCourseDescription"),
    },
    {
      href: "/courses/react",
      label: "React 19",
      description: t("reactCourseDescription"),
    },
    {
      href: "/courses/angular",
      label: "Angular 19",
      description: t("angularCourseDescription"),
    },
    {
      href: "/courses/vue",
      label: "Vue 3",
      description: t("vueCourseDescription"),
    },
    {
      href: "/courses/nextjs",
      label: "Next.js",
      description: t("nextjsCourseDescription"),
    },
    {
      href: "/courses/nodejs",
      label: "Node.js 22",
      description: t("nodejsCourseDescription"),
    },
    {
      href: "/courses/django",
      label: "Django 5",
      description: t("djangoCourseDescription"),
    },
    {
      href: "/courses/rest-openapi",
      label: "REST / OpenAPI",
      description: t("restOpenapiCourseDescription"),
    },
    {
      href: "/courses/flutter",
      label: "Flutter",
      description: t("flutterCourseDescription"),
    },
    {
      href: "/courses/react-native",
      label: "React Native",
      description: t("reactNativeCourseDescription"),
    },
    {
      href: "/courses/git-github",
      label: "Git & GitHub",
      description: t("gitGithubCourseDescription"),
    },
    {
      href: "/courses/python",
      label: "Python 3.12+",
      description: t("pythonCourseDescription"),
    },
    {
      href: "/courses/java",
      label: "Java 21 LTS",
      description: t("javaCourseDescription"),
    },
    {
      href: "/courses/cpp",
      label: "C++20/23",
      description: t("cppCourseDescription"),
    },
    {
      href: "/courses/csharp",
      label: "C# · .NET",
      description: t("csharpCourseDescription"),
    },
    {
      href: "/courses/go",
      label: "Go",
      description: t("goCourseDescription"),
    },
    {
      href: "/courses/rust",
      label: "Rust",
      description: t("rustCourseDescription"),
    },
    {
      href: "/courses/tauri",
      label: "Tauri",
      description: t("tauriCourseDescription"),
    },
    {
      href: "/courses/php",
      label: "PHP",
      description: t("phpCourseDescription"),
    },
    {
      href: "/courses/laravel",
      label: "Laravel",
      description: t("laravelCourseDescription"),
    },
    {
      href: "/courses/networking-fundamentals",
      label: "Networking",
      description: t("networkingCourseDescription"),
    },
    {
      href: "/courses/linux",
      label: "Linux",
      description: t("linuxCourseDescription"),
    },
    {
      href: "/courses/cybersecurity-foundations",
      label: "Cybersecurity",
      description: t("cybersecurityCourseDescription"),
    },
    {
      href: "/courses/ccna",
      label: "CCNA",
      description: t("ccnaCourseDescription"),
    },
    {
      href: "/courses/sql",
      label: "SQL",
      description: t("sqlCourseDescription"),
    },
    {
      href: "/courses/web-security",
      label: "Web Security",
      description: t("webSecurityCourseDescription"),
    },
    {
      href: "/courses/computer-science-foundations",
      label: "Computer Science",
      description: t("computerScienceCourseDescription"),
    },
    {
      href: "/courses/ethical-security-labs",
      label: "Ethical Labs",
      description: t("ethicalLabsCourseDescription"),
    },
    {
      href: "/courses/soc-incident-response",
      label: "SOC & IR",
      description: t("socCourseDescription"),
    },
    {
      href: "/courses/cloud-security",
      label: "Cloud Security",
      description: t("cloudSecurityCourseDescription"),
    },
  ];

  // Hash targets match domain slugs in data/course-catalog-map.ts.
  const domainTrackItems = [
    { href: "/courses#web-development", label: t("fullStackCourse") },
    { href: "/courses#programming-languages", label: t("languagesCourse") },
    { href: "/courses#networking", label: t("networksCourse") },
    { href: "/courses#cybersecurity", label: t("cyberCourse") },
    { href: "/courses#artificial-intelligence", label: t("aiCourse") },
    { href: "/courses#devops-reliability", label: t("devopsCourse") },
  ];

  const desktopLinkClass =
    "rounded-md px-3 py-2 text-sm font-semibold text-foreground-subtle transition-colors hover:bg-surface-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
  const mobileLinkClass =
    "rounded-md px-3 py-3 text-sm font-bold text-foreground hover:bg-surface-soft";

  function closeAll() {
    setMobileOpen(false);
    setCoursesMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          href="/"
          onClick={closeAll}
        >
          <BrandLogo brand={t("brand")} />
        </Link>

        <nav
          aria-label={t("primaryNavigation")}
          className="hidden items-center gap-1 lg:flex"
        >
          <Link className={desktopLinkClass} href="/">
            {t("home")}
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              aria-expanded={coursesMenuOpen}
              aria-haspopup="true"
              className={`${desktopLinkClass} inline-flex items-center gap-1.5`}
              onClick={() => setCoursesMenuOpen((open) => !open)}
              type="button"
            >
              <span>{t("courses")}</span>
              <svg
                aria-hidden="true"
                className={`size-4 transition-transform ${coursesMenuOpen ? "rotate-180" : ""}`}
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

            {coursesMenuOpen && (
              <div className="absolute start-0 top-full z-50 mt-2 w-[34rem] rounded-lg border border-border bg-surface p-4 shadow-xl">
                <div className="mb-3 flex items-center justify-between border-b border-border pb-2">
                  <span className="text-xs font-bold text-foreground-subtle">
                    {t("availableCourses")}
                  </span>
                  <Link
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    href="/courses"
                    onClick={closeAll}
                  >
                    <span>{t("tracks")}</span>
                    <svg
                      aria-hidden="true"
                      className="size-3.5 rtl:rotate-180"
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

                <div className="grid grid-cols-2 gap-1.5">
                  {availableCourseItems.map((item) => (
                    <Link
                      className="rounded-md p-2.5 text-start transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-primary"
                      href={item.href}
                      key={item.href}
                      onClick={closeAll}
                    >
                      <div className="text-sm font-bold text-foreground">
                        {item.label}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="mt-3 border-t border-border pt-3">
                  <span className="mb-2 block text-xs font-bold text-foreground-subtle">
                    {t("domainTracks")}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {domainTrackItems.map((item) => (
                      <Link
                        className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground-subtle transition-colors hover:border-primary hover:text-primary"
                        href={item.href}
                        key={item.href}
                        onClick={closeAll}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link className={desktopLinkClass} href="/courses#web-development">
            {t("tracks")}
          </Link>
          <Link className={desktopLinkClass} href="/dashboard">
            {t("dashboard")}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeSwitcher />
          </div>
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <div className="hidden items-center gap-2 lg:flex">
            <Link className={buttonClassName("ghost")} href="/auth/login">
              {t("signIn")}
            </Link>
            <Link className={buttonClassName("primary")} href="/auth/register">
              {t("startFree")}
            </Link>
          </div>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
            className="inline-grid size-11 place-items-center rounded-md border border-border bg-surface text-foreground lg:hidden"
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
      </Container>

      {mobileOpen && (
        <nav
          aria-label={t("primaryNavigation")}
          className="border-t border-border bg-surface lg:hidden"
          id="mobile-navigation"
        >
          <Container className="grid max-h-[calc(100vh-5rem)] gap-1 overflow-y-auto py-4">
            <Link className={mobileLinkClass} href="/" onClick={closeAll}>
              {t("home")}
            </Link>
            <Link
              className={mobileLinkClass}
              href="/dashboard"
              onClick={closeAll}
            >
              {t("dashboard")}
            </Link>
            <Link
              className={mobileLinkClass}
              href="/courses"
              onClick={closeAll}
            >
              {t("courses")}
            </Link>
            {availableCourseItems.map((item) => (
              <Link
                className={`${mobileLinkClass} ps-6 font-semibold text-foreground-subtle`}
                href={item.href}
                key={item.href}
                onClick={closeAll}
              >
                {item.label}
              </Link>
            ))}
            <div className="my-2 border-t border-border pt-2">
              <span className="block px-3 pb-1 text-xs font-bold text-muted">
                {t("domainTracks")}
              </span>
              {domainTrackItems.map((item) => (
                <Link
                  className={`${mobileLinkClass} ps-6 font-semibold text-foreground-subtle`}
                  href={item.href}
                  key={item.href}
                  onClick={closeAll}
                >
                  {item.label}
                </Link>
              ))}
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
    </header>
  );
}
