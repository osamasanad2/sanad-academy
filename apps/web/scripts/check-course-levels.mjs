#!/usr/bin/env node
/**
 * Guard for honest beginner levels (src/data/course-levels.ts).
 * Verifies, textually and without dependencies:
 *  1. Every catalog course (course-catalog-map.ts) and every intensive
 *     program (mini-courses.ts) has exactly one level entry, and there
 *     are no entries for unknown slugs.
 *  2. Every specialty-beginner course names explicit prerequisites
 *     (prerequisite course slugs and/or a prerequisite note).
 *  3. Prerequisite slugs and guided-path slugs all exist; no course
 *     requires itself.
 *  4. No specialty-beginner course is marketed as "from zero" / "no
 *     background" in its catalog title, description, or level tag.
 *  5. The four beginner gateways point at existing paths and courses.
 * Usage: node scripts/check-course-levels.mjs (from apps/web)
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "src",
  "data",
);
const read = (name) => readFileSync(join(dataDir, name), "utf8");
const map = read("course-catalog-map.ts");
const mini = read("mini-courses.ts");
const paths = read("guided-paths.ts");
const levels = read("course-levels.ts");
const catalog = read("course-catalog.ts");

let failures = 0;
const fail = (msg) => {
  failures += 1;
  console.error(`FAIL ${msg}`);
};

const catalogSlugs = [...map.matchAll(/^        slug: "([a-z0-9-]+)",$/gm)].map(
  (m) => m[1],
);
const miniSlugs = [...mini.matchAll(/^    slug: "([a-z0-9-]+)",$/gm)].map(
  (m) => m[1],
);
const pathSlugs = new Set(
  [...paths.matchAll(/^    slug: "([a-z0-9-]+)",$/gm)].map((m) => m[1]),
);
const knownSlugs = new Set([...catalogSlugs, ...miniSlugs]);

// --- parse level entries -----------------------------------------------------
const entries = new Map();
const levelsBlock = levels.split("export const courseLevels")[1] ?? "";
const entryMatches = [
  ...levelsBlock.matchAll(/^  "?([a-z0-9-]+)"?: \{\n([\s\S]*?)^  \},$/gm),
  ...levelsBlock.matchAll(/^  "?([a-z0-9-]+)"?: \{([^\n]*)\},$/gm),
];
for (const match of entryMatches) {
  const [, slug, body] = match;
  const level = body.match(/level: "([a-z-]+)"/)?.[1];
  if (!level) continue;
  if (entries.has(slug)) fail(`duplicate level entry for ${slug}`);
  const prerequisiteSlugs = [
    ...(body.match(/prerequisiteSlugs: \[([^\]]*)\]/)?.[1] ?? "").matchAll(
      /"([a-z0-9-]+)"/g,
    ),
  ].map((m) => m[1]);
  entries.set(slug, {
    level,
    prerequisiteSlugs,
    hasNote: body.includes("prerequisiteNote:"),
    pathSlug: body.match(/pathSlug: "([a-z0-9-]+)"/)?.[1],
  });
}

for (const slug of knownSlugs) {
  if (!entries.has(slug)) fail(`no level entry for ${slug}`);
}
for (const slug of entries.keys()) {
  if (!knownSlugs.has(slug)) fail(`level entry for unknown slug ${slug}`);
}

const counts = {
  "absolute-zero": 0,
  "programming-beginner": 0,
  "specialty-beginner": 0,
};
for (const [slug, entry] of entries) {
  if (!(entry.level in counts)) {
    fail(`${slug}: unknown level ${entry.level}`);
    continue;
  }
  counts[entry.level] += 1;
  if (!entry.pathSlug || !pathSlugs.has(entry.pathSlug)) {
    fail(`${slug}: unknown guided path ${entry.pathSlug}`);
  }
  for (const prerequisite of entry.prerequisiteSlugs) {
    if (!knownSlugs.has(prerequisite)) {
      fail(`${slug}: unknown prerequisite ${prerequisite}`);
    }
    if (prerequisite === slug) fail(`${slug}: requires itself`);
  }
  if (
    entry.level === "specialty-beginner" &&
    entry.prerequisiteSlugs.length === 0 &&
    !entry.hasNote
  ) {
    fail(`${slug}: specialty-beginner without explicit prerequisites`);
  }
}

// The named absolute-zero entry points must stay absolute-zero.
for (const slug of [
  "day-zero",
  "computational-thinking",
  "computer-science-foundations",
  "html",
  ...miniSlugs,
]) {
  if (entries.get(slug)?.level !== "absolute-zero") {
    fail(`${slug} must be absolute-zero`);
  }
}

// --- no "from zero" marketing for specialty-beginner catalog metadata -------
const banned =
  /من الصفر|بلا خلفية|بلا خبرة|from zero|from-zero|absolute zero|no background|no prior (background|experience|programming|container)/i;
for (const chunk of catalog.split(/\n  \{\n    slug: "/).slice(1)) {
  const slug = chunk.split('"', 1)[0];
  if (entries.get(slug)?.level !== "specialty-beginner") continue;
  const head = chunk.split("lessons:")[0];
  for (const field of [
    "titleAr",
    "titleEn",
    "descriptionAr",
    "descriptionEn",
    "levelAr",
    "levelEn",
  ]) {
    const value = head.match(new RegExp(`${field}:\\s*"([^"]*)"`, "s"))?.[1];
    if (value && banned.test(value)) {
      fail(`${slug}: ${field} still claims from-zero/no-background`);
    }
  }
}

// --- gateways ----------------------------------------------------------------
const gatewayChunks = levels.split("beginnerGateways")[1] ?? "";
const gatewayPaths = [
  ...gatewayChunks.matchAll(/pathSlug: "([a-z0-9-]+)"/g),
].map((m) => m[1]);
const gatewayFirst = [
  ...gatewayChunks.matchAll(/firstCourseSlug: "([a-z0-9-]+)"/g),
].map((m) => m[1]);
if (gatewayPaths.length !== 4 || gatewayFirst.length !== 4) {
  fail(`expected 4 beginner gateways, found ${gatewayPaths.length}`);
}
for (const slug of gatewayPaths) {
  if (!pathSlugs.has(slug)) fail(`gateway path ${slug} does not exist`);
}
for (const slug of gatewayFirst) {
  if (!knownSlugs.has(slug))
    fail(`gateway first course ${slug} does not exist`);
}

console.log(
  `course levels: ${catalogSlugs.length} catalog + ${miniSlugs.length} intensive, ` +
    `absolute-zero ${counts["absolute-zero"]}, ` +
    `programming-beginner ${counts["programming-beginner"]}, ` +
    `specialty-beginner ${counts["specialty-beginner"]}`,
);
if (failures > 0) {
  console.error(`${failures} course-level check(s) failed`);
  process.exit(1);
}
console.log(
  "course levels OK: full coverage, explicit prerequisites, no from-zero specialty claims",
);
