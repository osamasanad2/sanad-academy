#!/usr/bin/env node
/**
 * Guard for src/data/beginner-visuals.ts: every diagram / mini-project
 * anchor ("course/lesson") must be a real lesson slug in that course,
 * all seven diagrams must be placed at least once, and all four gateway
 * mini projects must be anchored. Reads data files textually.
 *
 * Usage: node scripts/check-beginner-visuals.mjs   (from apps/web)
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const webDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const registry = readFileSync(
  join(webDir, "src/data/beginner-visuals.ts"),
  "utf8",
);

// Lesson slugs per course, from the course data folders (+ html-course).
const coursesDir = join(webDir, "src/data/courses");
const slugsByCourse = new Map();
for (const course of readdirSync(coursesDir)) {
  const dir = join(coursesDir, course);
  if (!statSync(dir).isDirectory()) continue;
  const slugs = new Set();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".ts")) continue;
    const text = readFileSync(join(dir, file), "utf8");
    for (const m of text.matchAll(/slug:\s*"([a-z0-9-]+)"/g)) slugs.add(m[1]);
  }
  slugsByCourse.set(course, slugs);
}

const errors = [];
const anchors = [...registry.matchAll(/"([a-z0-9-]+)\/([a-z0-9-]+)":/g)].map(
  (m) => [m[1], m[2]],
);
if (anchors.length === 0) errors.push("no anchors found in registry");
for (const [course, lesson] of anchors) {
  if (!slugsByCourse.get(course)?.has(lesson)) {
    errors.push(`dead anchor: ${course}/${lesson} is not a real lesson`);
  }
}

const diagrams = [
  "variables",
  "loops",
  "dom-tree",
  "box-model",
  "tables-keys",
  "browser-server",
  "git-snapshots",
];
for (const id of diagrams) {
  if (!registry.includes(`["${id}"]`)) {
    errors.push(`diagram never placed: ${id}`);
  }
}
for (const id of ["foundation", "web", "data", "networks-security"]) {
  if (!new RegExp(`:\\s*"${id}"`).test(registry)) {
    errors.push(`mini project never anchored: ${id}`);
  }
}

if (errors.length > 0) {
  console.error("check-beginner-visuals FAILED:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `check-beginner-visuals OK: ${anchors.length} anchors, 7 diagrams placed, 4 mini projects anchored.`,
);
