#!/usr/bin/env node
/**
 * Guard for guided zero-to-professional paths.
 * Verifies, textually and without dependencies:
 *  1. Every course in course-catalog-map.ts (available and planned)
 *     appears exactly once as a step in its own family path.
 *  2. Day Zero onboards the web path before HTML.
 *  3. Every capstone rubric sums to 100 points.
 *  4. No path claims platform-alone job readiness.
 * Usage: node scripts/check-guided-paths.mjs (from apps/web)
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data");
const map = readFileSync(join(dataDir, "course-catalog-map.ts"), "utf8");
const paths = readFileSync(join(dataDir, "guided-paths.ts"), "utf8");

// --- parse catalog map: domains with their course slugs -------------------
const domains = [];
let current = null;
for (const line of map.split("\n")) {
  const domain = line.match(/^    slug: "([a-z0-9-]+)",$/);
  const course = line.match(/^        slug: "([a-z0-9-]+)",$/);
  if (domain) {
    current = { slug: domain[1], courses: [] };
    domains.push(current);
  } else if (course && current) {
    current.courses.push(course[1]);
  }
}

// --- parse guided paths: slug -> ordered step slugs ------------------------
const pathSteps = new Map();
const pathChunks = paths.split(/\n  \{\n    slug: /).slice(1);
for (const chunk of pathChunks) {
  const slug = chunk.match(/^"([a-z0-9-]+)"/)?.[1];
  if (!slug) continue;
  const steps = [...chunk.matchAll(/courseSlugs: \[([^\]]*)\]/g)].flatMap(
    (m) => [...m[1].matchAll(/"([a-z0-9-]+)"/g)].map((x) => x[1]),
  );
  pathSteps.set(slug, steps);
}

let failures = 0;
const fail = (msg) => {
  failures += 1;
  console.error(`FAIL ${msg}`);
};

for (const domain of domains) {
  const steps = pathSteps.get(domain.slug);
  if (!steps) {
    fail(`no guided path for family ${domain.slug}`);
    continue;
  }
  for (const course of domain.courses) {
    const count = steps.filter((s) => s === course).length;
    if (count !== 1) {
      fail(`${domain.slug}: course ${course} appears ${count} times (want 1)`);
    }
  }
}

const web = pathSteps.get("web-development") ?? [];
const order = [
  "computational-thinking",
  "day-zero",
  "html",
  "css",
  "javascript",
  "git-github",
  "typescript",
  "react",
  "nextjs",
  "sql",
  "postgresql",
  "nodejs",
  "rest-openapi",
  "web-security",
];
let last = -1;
for (const slug of order) {
  const idx = web.indexOf(slug);
  if (idx === -1) fail(`web path missing ${slug}`);
  else if (idx < last) fail(`web path order broken at ${slug}`);
  last = Math.max(last, idx);
}
if (!(web.indexOf("day-zero") < web.indexOf("html"))) {
  fail("Day Zero must come before HTML");
}

// Rubric sums: each path chunk's points must total 100.
for (const chunk of pathChunks) {
  const slug = chunk.match(/^"([a-z0-9-]+)"/)?.[1];
  const points = [...chunk.matchAll(/points: (\d+)/g)].map((m) =>
    Number(m[1]),
  );
  const sum = points.reduce((a, b) => a + b, 0);
  if (sum !== 100) fail(`${slug}: rubric sums to ${sum} (want 100)`);
}

if (paths.includes('level: "platform-alone"')) {
  fail("a path claims platform-alone readiness");
}

const totalCourses = domains.reduce((n, d) => n + d.courses.length, 0);
console.log(
  `guided paths: ${pathSteps.size} paths, ${domains.length} families, ${totalCourses} catalog courses covered`,
);
if (failures > 0) {
  console.error(`${failures} guided-path check(s) failed`);
  process.exit(1);
}
console.log("guided paths OK: full coverage, web order, rubrics sum to 100");
