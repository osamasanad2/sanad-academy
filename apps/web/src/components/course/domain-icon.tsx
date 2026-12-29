import type { ReactNode } from "react";

/**
 * Professional line icons for every catalog family, drawn inline so the
 * homepage ships no image assets and stays crisp in light and dark mode.
 * Each icon depicts the field itself (browser, phone, chip, shield…)
 * instead of letter initials.
 */
const PATHS: Record<string, ReactNode> = {
  // Browser window with code brackets
  "web-development": (
    <>
      <rect height="16" rx="2.5" width="20" x="2" y="4" />
      <path d="M2 9h20" />
      <path d="m9.5 13-2 2 2 2M14.5 13l2 2-2 2" />
    </>
  ),
  // Pen tool over a design canvas
  "design-user-experience": (
    <>
      <rect height="16" rx="2.5" width="20" x="2" y="4" />
      <path d="m15.5 7.5-6 6-1 3.5 3.5-1 6-6a2.12 2.12 0 0 0-3-3Z" />
      <path d="m13.5 9.5 2 2" />
    </>
  ),
  // Smartphone in front of a desktop monitor
  "mobile-desktop-apps": (
    <>
      <rect height="13" rx="2" width="15" x="7" y="3" />
      <path d="M11 20h7M14.5 16v4" />
      <rect height="12" rx="2" width="6.5" x="2" y="9" />
      <path d="M5.25 18.2h.01" />
    </>
  ),
  // Code brackets with a slash
  "programming-languages": (
    <>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
      <path d="m13.5 4-3 16" />
    </>
  ),
  // CPU chip
  "computer-science": (
    <>
      <rect height="12" rx="2" width="12" x="6" y="6" />
      <rect height="5" rx="1" width="5" x="9.5" y="9.5" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </>
  ),
  // Sigma summation
  mathematics: (
    <>
      <path d="M18 4H7l6.5 8L7 20h11" />
      <path d="M18 4v3M18 17v3" />
    </>
  ),
  // Terminal window with prompt
  "operating-systems": (
    <>
      <rect height="16" rx="2.5" width="20" x="2" y="4" />
      <path d="m6 9.5 3 3-3 3M12.5 16H18" />
    </>
  ),
  // Connected network nodes
  networking: (
    <>
      <circle cx="12" cy="5" r="2.6" />
      <circle cx="5" cy="19" r="2.6" />
      <circle cx="19" cy="19" r="2.6" />
      <path d="M10.8 7.3 6.4 16.7M13.2 7.3l4.4 9.4M7.6 19h8.8" />
    </>
  ),
  // Shield with a check
  cybersecurity: (
    <>
      <path d="M12 2.5 4.5 5.5v6c0 4.8 3.2 8.2 7.5 10 4.3-1.8 7.5-5.2 7.5-10v-6L12 2.5Z" />
      <path d="m8.8 11.8 2.3 2.3 4.1-4.4" />
    </>
  ),
  // Database cylinder
  databases: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
      <path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13" />
      <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
    </>
  ),
  // Bar chart with a rising trend line
  "data-analysis": (
    <>
      <path d="M3 3v18h18" />
      <path d="M7.5 20v-5M12 20V9.5M16.5 20v-8" />
      <path d="m6.5 10 4-3.5 3.5 2.5 4.5-4.5" />
    </>
  ),
  // Neural-network nodes
  "artificial-intelligence": (
    <>
      <circle cx="5" cy="6" r="2.2" />
      <circle cx="5" cy="18" r="2.2" />
      <circle cx="12" cy="12" r="2.6" />
      <circle cx="19" cy="6" r="2.2" />
      <circle cx="19" cy="18" r="2.2" />
      <path d="M7 7.2 9.8 10M7 16.8 9.8 14M14.2 10 17 7.2M14.2 14l2.8 2.8" />
    </>
  ),
  // Cloud
  "cloud-computing": (
    <path d="M17.5 18.5h-10a4.5 4.5 0 1 1 .9-8.9 6 6 0 0 1 11.5 1.6 4 4 0 0 1-2.4 7.3Z" />
  ),
  // Infinity loop (continuous delivery)
  "devops-reliability": (
    <path d="M18.2 8.2a3.8 3.8 0 1 1 0 7.6c-4.6 0-7.8-7.6-12.4-7.6a3.8 3.8 0 1 0 0 7.6c4.6 0 7.8-7.6 12.4-7.6Z" />
  ),
  // Git branch
  "software-engineering": (
    <>
      <circle cx="6" cy="5" r="2.6" />
      <circle cx="6" cy="19" r="2.6" />
      <circle cx="18" cy="7" r="2.6" />
      <path d="M6 7.6v8.8M18 9.6c0 5-6.5 3.4-9.5 6" />
    </>
  ),
  // Clipboard with a check
  "software-testing": (
    <>
      <rect height="18" rx="2.5" width="15" x="4.5" y="4" />
      <path d="M9.5 2.5h5V6h-5z" />
      <path d="m8.8 13.5 2.3 2.3 4.1-4.6" />
    </>
  ),
  // Lightning bolt for focused intensive programs
  "intensive-programs": (
    <path d="M13 2.5 4.5 13.5H11L9.5 21.5l8.5-11H12L13 2.5Z" />
  ),
};

export function DomainIcon({
  slug,
  className = "size-7",
}: {
  slug: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {PATHS[slug] ?? PATHS["programming-languages"]}
    </svg>
  );
}
