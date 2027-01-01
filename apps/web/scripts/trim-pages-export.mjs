// Post-build trim for the GitHub Pages static export.
//
// The export writes an RSC payload (.txt) next to every page; across
// ~2,400 lesson pages x 2 locales (ar/en) those payloads alone push the
// artifact over the 1 GB GitHub Pages limit, which froze deploys at
// 88 courses. Dropping them keeps every page reachable; in-site
// navigation falls back to full page loads instead of client transitions.
//
// Deferred locale roots (/es/, /fr/, ...) get a tiny redirect stub to
// /en/ so old links land somewhere useful instead of 404. The 14 extra
// interface languages return when a real server hosts the site; their
// translations stay in messages/ and the full 16-language state is
// preserved on the archive/i18n-16-languages branch.
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

if (process.env.GITHUB_PAGES !== "true") {
  process.exit(0);
}

const outDir = join(process.cwd(), "out");
if (!existsSync(outDir)) {
  console.log("trim-pages-export: no out/ directory, skipping");
  process.exit(0);
}

function totalBytes(dir) {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    total += entry.isDirectory() ? totalBytes(path) : statSync(path).size;
  }
  return total;
}

function dropTxtPayloads(dir) {
  let removed = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      removed += dropTxtPayloads(path);
    } else if (entry.name.endsWith(".txt") && entry.name !== "robots.txt") {
      rmSync(path);
      removed += 1;
    }
  }
  return removed;
}

const before = totalBytes(outDir);
const removed = dropTxtPayloads(outDir);

const deferredLocales = [
  "es", "fr", "de", "pt", "it", "ru", "tr",
  "ur", "hi", "zh", "ja", "ko", "id", "fa",
];
for (const locale of deferredLocales) {
  const dir = join(outDir, locale);
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "index.html"),
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=../en/" />
    <title>Sanad Academy</title>
    <link rel="canonical" href="../en/" />
  </head>
  <body>
    <p><a href="../en/">Enter Sanad Academy</a></p>
  </body>
</html>
`,
  );
}

const after = totalBytes(outDir);
console.log(
  `trim-pages-export: removed ${removed} RSC .txt payloads, ` +
    `${(before / 1e9).toFixed(2)} GB -> ${(after / 1e9).toFixed(2)} GB`,
);
