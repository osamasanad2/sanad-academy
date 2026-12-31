#!/usr/bin/env node
/**
 * Guard against "dead" lesson interactives.
 *
 * `getLessonInteractive(courseSlug, lessonSlug)` in
 * `src/data/lesson-interactives.ts` only ever looks up
 * `${courseSlug}/${lessonSlug}`, so a registry entry is unreachable when:
 *   1. its key has no course prefix (bare lesson slug), or
 *   2. its `course/lesson` key matches no real lesson (orphan).
 *
 * This script reads the data files textually (no build, no dependencies),
 * counts both kinds of dead keys, and exits non-zero if any exist.
 * Duplicate keys across registries are reported as warnings only: the key
 * itself is reachable, one copy just shadows the other.
 *
 * Usage: node scripts/check-interactive-keys.mjs   (from apps/web)
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data");

// Top-level registry entries are quoted keys at 2-space indent, or 4-space
// when Prettier wraps `export const x: Record<...> =\n  {`.
const KEY_RE = /^(?: {2}| {4})"([a-z0-9][a-z0-9/-]*)":/gm;
const SLUG_RE = /slug: "([a-z0-9-]+)"/g;

function read(path) {
  return readFileSync(path, "utf8");
}

// --- collect registry keys -------------------------------------------------
const registryFiles = readdirSync(dataDir)
  .filter((name) => /^lesson-interactives.*\.ts$/.test(name))
  .map((name) => join(dataDir, name));

const coursesDir = join(dataDir, "courses");
const courseNames = readdirSync(coursesDir).filter((name) =>
  statSync(join(coursesDir, name)).isDirectory(),
);
for (const course of courseNames) {
  const file = join(coursesDir, course, "interactives.ts");
  try {
    statSync(file);
    registryFiles.push(file);
  } catch {
    // course has no interactives registry
  }
}

/** @type {{ key: string, file: string }[]} */
const entries = [];
for (const file of registryFiles.sort()) {
  // Depth-aware scan: only keys at depth 1 (direct children of the registry
  // object) are entries. Nested structural keys ("title", "nodes", …) in
  // JSON-style registries such as courses/linux/interactives.ts sit deeper
  // and must not be mistaken for bare lesson keys.
  let depth = 0;
  for (const line of read(file).split("\n")) {
    const stripped = line
      .replace(/"(?:[^"\\]|\\.)*"/g, '""')
      .replace(/'(?:[^'\\]|\\.)*'/g, "''")
      .replace(/`(?:[^`\\]|\\.)*`/g, "``");
    if (depth === 1) {
      const match = line.match(/^\s*"([a-z0-9][a-z0-9/-]*)":/);
      if (match) {
        entries.push({ key: match[1], file: file.slice(dataDir.length + 1) });
      }
    }
    for (const ch of stripped) {
      if (ch === "{") depth += 1;
      else if (ch === "}") depth -= 1;
    }
    if (depth < 0) depth = 0;
  }
}

// --- collect real lesson slugs per course ----------------------------------
/** @type {Map<string, Set<string>>} */
const lessonsByCourse = new Map();
for (const course of courseNames) {
  const slugs = new Set();
  for (const name of readdirSync(join(coursesDir, course))) {
    if (!name.endsWith(".ts") || name === "interactives.ts") continue;
    for (const match of read(join(coursesDir, course, name)).matchAll(SLUG_RE)) {
      slugs.add(match[1]);
    }
  }
  lessonsByCourse.set(course, slugs);
}

// --- classify ---------------------------------------------------------------
const bare = entries.filter((entry) => !entry.key.includes("/"));
const orphans = entries.filter((entry) => {
  if (!entry.key.includes("/")) return false;
  const [course, lesson] = entry.key.split("/", 2);
  return !lessonsByCourse.get(course)?.has(lesson);
});

const filesByKey = new Map();
for (const { key, file } of entries) {
  filesByKey.set(key, [...(filesByKey.get(key) ?? []), file]);
}
const duplicates = [...filesByKey.entries()].filter(
  ([, files]) => files.length > 1,
);

// --- report -----------------------------------------------------------------
const dead = bare.length + orphans.length;
console.log(
  `interactive keys: ${entries.length} entries, ${filesByKey.size} unique, ` +
    `in ${registryFiles.length} registry files`,
);
console.log(`dead keys: ${dead} (bare: ${bare.length}, orphan: ${orphans.length})`);
for (const { key, file } of bare) console.log(`  BARE   ${key}  (${file})`);
for (const { key, file } of orphans) console.log(`  ORPHAN ${key}  (${file})`);

if (duplicates.length > 0) {
  console.log(
    `warning: ${duplicates.length} duplicate keys shadowed across registries (reachable, not dead):`,
  );
  for (const [key, files] of duplicates.sort()) {
    console.log(`  DUP    ${key}  (${files.join(", ")})`);
  }
}

// Coverage for the courses repaired after the 2026-12-29 review.
for (const course of [
  "postgresql",
  "deep-learning",
  "mlops",
  "data-analysis",
  "cryptography",
  "computer-science-foundations",
]) {
  const covered = new Set(
    entries
      .map((entry) => entry.key)
      .filter((key) => key.startsWith(`${course}/`))
      .map((key) => key.slice(course.length + 1)),
  );
  const total = lessonsByCourse.get(course)?.size ?? 0;
  console.log(`coverage ${course}: ${covered.size}/${total} lessons`);
}

if (dead > 0) {
  console.error(`FAIL: ${dead} dead interactive key(s) unreachable from lesson pages`);
  process.exit(1);
}
console.log("OK: every interactive key is reachable as course/lesson");
