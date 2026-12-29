"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type GoatCounter = {
  no_onload?: boolean;
  count?: (options: { path: string; title: string }) => void;
};

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

// Public site code only; never a secret or API key. It is visible in the
// page source of every site using GoatCounter. The env var can override it
// at build time; the default is Sanad Academy's live dashboard code:
// https://sanad-academy.goatcounter.com
const SITE_CODE =
  process.env.NEXT_PUBLIC_GOATCOUNTER_CODE?.trim() || "sanad-academy";
const VALID_CODE = /^[a-z0-9][a-z0-9-]*$/i;

function isLocalOrPreview(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname.endsWith(".local")
  );
}

/**
 * Privacy-friendly GoatCounter pageview counting (no cookies).
 * Official SPA pattern: no_onload + manual count() per route change.
 * https://www.goatcounter.com/help/spa
 */
export function GoatCounterAnalytics() {
  const pathname = usePathname();
  const lastCountedPath = useRef<string | null>(null);
  const pendingPaths = useRef<Array<{ path: string; title: string }>>([]);

  useEffect(() => {
    if (!SITE_CODE || !VALID_CODE.test(SITE_CODE)) return;
    if (isLocalOrPreview(window.location.hostname)) return;
    if (document.querySelector("script[data-goatcounter]")) return;

    window.goatcounter = { ...(window.goatcounter ?? {}), no_onload: true };

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.dataset.goatcounter = `https://${SITE_CODE}.goatcounter.com/count`;
    script.addEventListener("load", () => {
      for (const pending of pendingPaths.current.splice(0)) {
        window.goatcounter?.count?.(pending);
      }
    });
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    if (!SITE_CODE || !VALID_CODE.test(SITE_CODE)) return;
    if (isLocalOrPreview(window.location.hostname)) return;

    const path = `${window.location.pathname}${window.location.search}`;
    if (lastCountedPath.current === path) return;
    lastCountedPath.current = path;

    const entry = { path, title: document.title };
    if (window.goatcounter?.count) {
      window.goatcounter.count(entry);
    } else {
      pendingPaths.current.push(entry);
    }
  }, [pathname]);

  return null;
}
