"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Container } from "@/components/ui/container";

// Challenges, jobs, articles, community, and registration links stay hidden
// until their pages exist, so visitors never land on a 404.
export function Navbar() {
  const t = useTranslations("Navigation");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Hash targets must match domain slugs in data/course-catalog-map.ts.
  const courseItems = [
    { href: "/courses/html", label: t("htmlCourse") },
    { href: "/courses/css", label: "CSS" },
    { href: "/courses/javascript", label: "JavaScript" },
    { href: "/courses/react", label: "React" },
    { href: "/courses/angular", label: "Angular" },
    { href: "/courses/python", label: "Python" },
    { href: "/courses/java", label: "Java" },
    { href: "/courses#web-development", label: t("fullStackCourse") },
    { href: "/courses#programming-languages", label: t("languagesCourse") },
    { href: "/courses#data-ai", label: t("aiCourse") },
    { href: "/courses#cybersecurity-networks", label: t("cyberCourse") },
    { href: "/courses#cloud-devops", label: t("devopsCourse") },
  ];

  const desktopLinkClass =
    "rounded-md px-3 py-2 text-sm font-semibold text-foreground-subtle transition-colors hover:bg-surface-soft hover:text-primary";
  const mobileLinkClass =
    "rounded-md px-3 py-3 text-sm font-bold text-foreground hover:bg-surface-soft";

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          href="/"
          onClick={() => setMobileOpen(false)}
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
          <Link className={desktopLinkClass} href="/courses">
            {t("courses")}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeSwitcher />
          </div>
          <div className="hidden md:block">
            <LanguageSwitcher />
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
        <nav
          aria-label={t("primaryNavigation")}
          className="border-t border-border bg-surface lg:hidden"
          id="mobile-navigation"
        >
          <Container className="grid max-h-[calc(100vh-5rem)] gap-1 overflow-y-auto py-4">
            <Link
              className={mobileLinkClass}
              href="/"
              onClick={() => setMobileOpen(false)}
            >
              {t("home")}
            </Link>
            <Link
              className={mobileLinkClass}
              href="/courses"
              onClick={() => setMobileOpen(false)}
            >
              {t("courses")}
            </Link>
            {courseItems.map((item) => (
              <Link
                className={`${mobileLinkClass} ps-6 font-semibold text-foreground-subtle`}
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
        </nav>
      )}
    </header>
  );
}
