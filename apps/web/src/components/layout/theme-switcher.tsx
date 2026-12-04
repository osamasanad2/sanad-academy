"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";

const themeChangeEvent = "sanad-theme-change";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  return () => window.removeEventListener(themeChangeEvent, onChange);
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

export function ThemeSwitcher() {
  const t = useTranslations("ThemeSwitcher");
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(new Event(themeChangeEvent));
    try {
      window.localStorage.setItem("sanad-theme", nextTheme);
    } catch (error) {
      console.error("Unable to save the theme preference.", error);
    }
  }

  return (
    <button
      aria-label={theme === "light" ? t("enableDark") : t("enableLight")}
      className="inline-grid size-9 place-items-center rounded-md border border-border bg-surface text-foreground-subtle transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      onClick={toggleTheme}
      type="button"
    >
      {theme === "light" ? (
        <svg
          aria-hidden="true"
          className="size-5"
          viewBox="0 0 20 20"
          fill="none"
        >
          <path
            d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          className="size-5"
          viewBox="0 0 20 20"
          fill="none"
        >
          <circle
            cx="10"
            cy="10"
            r="3.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M16 4l-1.4 1.4M5.4 14.6 4 16"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </svg>
      )}
    </button>
  );
}
