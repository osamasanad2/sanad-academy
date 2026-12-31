#!/usr/bin/env node
/**
 * Automatic checker for lesson code examples (Python / JavaScript).
 *
 * What it does
 * ------------
 * Extracts every `sections[].code` block from the course data under
 * `src/data/courses/<course>/*.ts` whose language is Python or JavaScript
 * and that carries a literal `expectedOutput`, runs the snippet alone in a
 * short-lived child process (clean environment, empty temporary working
 * directory, hard timeout, capped output), and compares stdout with the
 * documented output. Every failure is classified so a maintainer can tell
 * a genuinely broken example from one that merely needs a package, a
 * server, a fixture file, or the previous snippet's variables:
 *
 *   pass               stdout matches expectedOutput (after trimming
 *                      trailing whitespace / blank lines only)
 *   missing-env        an import/package/browser/server the clean
 *                      environment does not provide (ModuleNotFoundError
 *                      for a non-stdlib module, ERR_MODULE_NOT_FOUND for a
 *                      package, `document`/`window`, connection refused…)
 *   timeout            did not finish within --timeout (servers, sleeps,
 *                      infinite loops, waiting on something external)
 *   variable-output    output legitimately changes between runs
 *                      (random/time/uuid/memory address/set order…):
 *                      proven by a second run differing, or strongly
 *                      indicated by nondeterminism markers in the code
 *   partial-output     the documented output is an excerpt: its lines are
 *                      a subsequence of the real output (or vice versa),
 *                      or it contains an explicit "..." elision line
 *   incomplete         the snippet does not stand alone: it references
 *                      names/files/input from surrounding context, is a
 *                      fragment, or defines things but prints nothing
 *   real-error         everything else: the example as written is wrong
 *                      (runtime error, syntax error, or a stable output
 *                      that contradicts the documented one)
 *
 * Extraction loads the data modules with Node's built-in TypeScript type
 * stripping (Node >= 22.18) plus a tiny loader hook that resolves the
 * "@/…" path alias, so builder helpers (e.g. data-analysis) and string
 * concatenation/interpolation are evaluated exactly as the site sees
 * them. Aggregator files that only re-export `*-part-*` lesson arrays are
 * skipped, and lessons are de-duplicated by course/slug. Only trusted
 * repository content should be checked: snippets run as ordinary child
 * processes, this is isolation (env/cwd/timeout), not a security sandbox.
 *
 * Usage (from apps/web, or via `pnpm check:examples` at the repo root):
 *   node --no-warnings scripts/check-examples.mjs [options]
 *     --course a,b,c     only these course slugs (order preserved)
 *     --timeout <ms>     per-example timeout (default 10000; heavy imports like pandas need it under parallel load)
 *     --concurrency <n>  parallel child processes (default 4; higher values make heavy imports time out on small machines)
 *     --json <path>      also write the full JSON report to <path>
 *     --dry-run          extract and count only, run nothing
 *     --strict           exit 1 if any real-error/incomplete remain
 *     --max-real-errors <n>
 *                        exit 1 if real-error + incomplete exceed <n>
 *                        (ratchet guard for CI once the backlog is known)
 *
 * Default mode is report-only and always exits 0, so wiring the package
 * script does not break current CI. See docs/example-checker.md.
 */
import { spawn } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { register } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const webDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(webDir, "src", "data");
const coursesDir = join(dataDir, "courses");

// ---------------------------------------------------------------- args ----
const args = process.argv.slice(2);
function argValue(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : fallback;
}
const onlyCourses = argValue("--course", "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const timeoutMs = Number(argValue("--timeout", "10000"));
const concurrency = Math.max(1, Number(argValue("--concurrency", "4")));
const jsonPath = argValue("--json", "");
const dryRun = args.includes("--dry-run");
const strict = args.includes("--strict");
const maxRealErrors = argValue("--max-real-errors", "");
const pythonBin = process.env.PYTHON_BIN || "python3";

const CATEGORIES = [
  "pass",
  "missing-env",
  "timeout",
  "variable-output",
  "partial-output",
  "incomplete",
  "real-error",
];

// ------------------------------------------------------------ extraction ----
// Resolve the "@/…" alias used by data modules (builder helpers) to files.
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(spec, ctx, next) {
         if (spec.startsWith("@/")) {
           return { url: new URL(spec.slice(2) + ".ts", ${JSON.stringify(
             pathToFileURL(join(webDir, "src") + "/").href,
           )}).href, shortCircuit: true };
         }
         return next(spec, ctx);
       }`,
    ),
);

function courseDirs() {
  const all = readdirSync(coursesDir)
    .filter((name) => statSync(join(coursesDir, name)).isDirectory())
    .sort();
  if (onlyCourses.length === 0) return all;
  const missing = onlyCourses.filter((c) => !all.includes(c));
  if (missing.length) console.error(`warning: unknown course(s): ${missing.join(", ")}`);
  return onlyCourses.filter((c) => all.includes(c));
}

/** Lesson-bearing files of a course, aggregators and registries excluded. */
function lessonFiles(course) {
  return readdirSync(join(coursesDir, course))
    .filter((name) => name.endsWith(".ts"))
    .filter((name) => !["interactives.ts", "types.ts", "lesson-builder.ts"].includes(name))
    .filter((name) => {
      const text = readFileSync(join(coursesDir, course, name), "utf8");
      if (!/\bslug:\s*"/.test(text)) return false; // aggregator / types / registry
      return true;
    })
    .sort()
    .map((name) => join(coursesDir, course, name));
}

async function extract() {
  const examples = [];
  const stats = {
    filesLoaded: 0,
    filesFailed: [],
    lessons: 0,
    duplicateLessons: 0,
    codeBlocks: 0,
    skippedNoExpectedOutput: 0,
    skippedOtherLanguage: 0,
    skippedEmptyExpectedOutput: 0,
  };
  const seenLessons = new Set();
  for (const course of courseDirs()) {
    for (const file of lessonFiles(course)) {
      let mod;
      try {
        mod = await import(pathToFileURL(file).href);
        stats.filesLoaded += 1;
      } catch (err) {
        stats.filesFailed.push({ file: file.slice(dataDir.length + 1), error: String(err).slice(0, 300) });
        continue;
      }
      for (const value of Object.values(mod)) {
        if (!Array.isArray(value)) continue;
        for (const lesson of value) {
          if (!lesson || typeof lesson !== "object" || typeof lesson.slug !== "string") continue;
          const key = `${course}/${lesson.slug}`;
          if (seenLessons.has(key)) {
            stats.duplicateLessons += 1;
            continue;
          }
          seenLessons.add(key);
          stats.lessons += 1;
          (lesson.sections ?? []).forEach((section, sectionIndex) => {
            const code = section?.code;
            if (!code || typeof code.snippet !== "string") return;
            stats.codeBlocks += 1;
            const language = String(code.language ?? "").toLowerCase();
            if (language !== "python" && language !== "javascript" && language !== "js") {
              stats.skippedOtherLanguage += 1;
              return;
            }
            if (typeof code.expectedOutput !== "string") {
              stats.skippedNoExpectedOutput += 1;
              return;
            }
            if (code.expectedOutput.trim() === "") {
              stats.skippedEmptyExpectedOutput += 1;
              return;
            }
            examples.push({
              course,
              lesson: lesson.slug,
              file: file.slice(dataDir.length + 1),
              sectionIndex,
              language: language === "js" ? "javascript" : language,
              snippet: code.snippet,
              expectedOutput: code.expectedOutput,
            });
          });
        }
      }
    }
  }
  return { examples, stats };
}

// -------------------------------------------------------------- execution ---
// One shared cache dir per checker run: a fresh MPLCONFIGDIR/HOME per
// example makes matplotlib rebuild its font cache every time (~15s),
// which would masquerade as example timeouts.
const sharedCacheDir = mkdtempSync(join(tmpdir(), "sanad-example-cache-"));

function cleanEnv(workDir) {
  return {
    PATH: process.env.PATH ?? "/usr/bin:/bin",
    HOME: workDir,
    TMPDIR: workDir,
    LANG: "C.UTF-8",
    LC_ALL: "C.UTF-8",
    TZ: "UTC",
    NO_COLOR: "1",
    PYTHONDONTWRITEBYTECODE: "1",
    PYTHONIOENCODING: "utf-8",
    MPLBACKEND: "Agg",
    MPLCONFIGDIR: sharedCacheDir,
    XDG_CACHE_HOME: sharedCacheDir,
  };
}

const MAX_OUTPUT = 1024 * 1024;

function runOnce(example, limitMs = timeoutMs) {
  return new Promise((resolve) => {
    const workDir = mkdtempSync(join(tmpdir(), "sanad-example-"));
    const isPython = example.language === "python";
    const file = join(workDir, isPython ? "example.py" : "example.mjs");
    writeFileSync(file, example.snippet);
    const child = spawn(isPython ? pythonBin : process.execPath, isPython ? ["-I", file] : [file], {
      cwd: workDir,
      env: cleanEnv(workDir),
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let overflow = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, limitMs);
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
      if (stdout.length > MAX_OUTPUT && !overflow) {
        overflow = true;
        child.kill("SIGKILL");
      }
    });
    child.stderr.on("data", (chunk) => {
      if (stderr.length < MAX_OUTPUT) stderr += chunk;
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      rmSync(workDir, { recursive: true, force: true });
      resolve({ code: -1, stdout, stderr: String(err), timedOut, overflow });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      rmSync(workDir, { recursive: true, force: true });
      resolve({ code, stdout, stderr, timedOut, overflow });
    });
  });
}

// ----------------------------------------------------------- classification -
function normalize(text) {
  return text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""))
    .join("\n")
    .replace(/^\n+|\n+$/g, "");
}

function isSubsequence(needle, haystack) {
  let i = 0;
  for (const line of haystack) if (line === needle[i]) i += 1;
  return i >= needle.length;
}

const VARIABLE_MARKERS =
  /\b(random\.|np\.random|numpy\.random|Math\.random|uuid|secrets\.|time\.time|time\.sleep|datetime\.now|datetime\.today|date\.today|Date\.now|new Date\(|performance\.now|os\.getpid|process\.pid|id\(|0x[0-9a-f]{6,}|hash\(|shuffle|sample\(|choice\(|randint|randrange|getpass|input\(|perf_counter|dis\.|sys\.path|platform\.|os\.getcwd|__file__|gethostname|hrtime|process\.cwd|__version__|sys\.version|process\.version)/;

const LOCAL_MODULE =
  /^(my_|your_|app$|main$|config$|settings$|utils?$|helpers?$|models?$|services?$|views?$|urls?$|forms?$|serializers?$|tasks?$|routes?$|db$|database$|example|demo|sample|lesson|exercise|solution|module\d*$|package)/;

let stdlibModules = new Set();
async function loadStdlibNames() {
  const probe = {
    language: "python",
    snippet: "import sys; print('\\n'.join(sorted(sys.stdlib_module_names)))",
  };
  const { stdout } = await runOnce(probe);
  stdlibModules = new Set(stdout.split("\n").map((s) => s.trim()).filter(Boolean));
}

function classifyError(example, result) {
  // Some runners (node:test) report failures on stdout, not stderr.
  const err = result.stderr + "\n" + result.stdout;
  // The informative line: a Python exception line or a JS "XxxError: …"
  // line, not the stack frames / "Node.js v…" footer that follow it.
  const errLines = err.trim().split("\n").map((l) => l.trim()).filter(Boolean);
  const tail =
    [...errLines].reverse().find((l) => /^[A-Za-z_.]*(Error|Exception|Quit|Interrupt|Exit)\b/.test(l)) ??
    errLines[errLines.length - 1] ??
    "";
  const snippet = example.snippet;
  const placeholder = /(\.\.\.|TODO|your[_-]|<your|PLACEHOLDER)/.test(snippet);

  // Missing package / module.
  const pyModule = err.match(/ModuleNotFoundError: No module named '([^']+)'/);
  if (pyModule) {
    const top = pyModule[1].split(".")[0];
    if (LOCAL_MODULE.test(top)) return ["incomplete", `imports local module '${pyModule[1]}' not provided`];
    if (stdlibModules.has(top)) return ["real-error", tail];
    return ["missing-env", `python package '${top}' not installed`];
  }
  const jsModule = err.match(/Cannot find (?:package|module) '([^']+)'/);
  if (jsModule) {
    if (jsModule[1].startsWith(".") || jsModule[1].startsWith("/"))
      return ["incomplete", `imports local file '${jsModule[1]}' not provided`];
    return ["missing-env", `node package '${jsModule[1]}' not installed`];
  }
  if (/ImportError: cannot import name/.test(err)) {
    const from = err.match(/from '([^']+)'/)?.[1]?.split(".")[0] ?? "";
    if (from && !stdlibModules.has(from)) return ["missing-env", tail];
    return ["real-error", tail];
  }

  // Browser / server / database environment the snippet assumes.
  if (/ReferenceError: (document|window|localStorage|sessionStorage|navigator|alert|prompt) is not defined/.test(err) ||
      (/Invalid URL/.test(err) && /fetch\(\s*['"`]\//.test(snippet)))
    return ["missing-env", "needs a browser environment"];
  if (/(ConnectionRefusedError|ConnectionError|OperationalError|gaierror|ECONNREFUSED|ENOTFOUND|Cannot connect|Connection refused)/.test(err))
    return ["missing-env", `needs a running service: ${tail}`];
  if (/(SSLError|URLError|requests\.exceptions|Max retries exceeded|Name or service not known|Temporary failure in name resolution)/.test(err))
    return ["missing-env", `needs network/a reachable service: ${tail}`];
  if (/KeyError/.test(err) && /environ|getenv/.test(snippet))
    return ["missing-env", `needs an environment variable: ${tail}`];
  if (/attempted relative import/.test(err))
    return ["incomplete", "relative import from a project package that is not shown"];
  if (/(BdbQuit|pdb\.set_trace|breakpoint\()/.test(err + snippet))
    return ["incomplete", "interactive debugger session"];
  if (/(ImproperlyConfigured|AppRegistryNotReady|settings are not configured)/.test(err))
    return ["incomplete", `needs project setup: ${tail}`];

  // Depends on surrounding context.
  if (/NameError: name '([^']+)' is not defined/.test(err))
    return ["incomplete", tail];
  if (/ReferenceError: (\w+) is not defined/.test(err)) return ["incomplete", tail];
  if (/EOFError/.test(err) || /\binput\(/.test(snippet) && /EOF/.test(err))
    return ["incomplete", "waits for interactive input()"];
  if (/FileNotFoundError/.test(err)) return ["incomplete", `needs a fixture file: ${tail}`];
  if (/IndentationError/.test(err)) return ["incomplete", `indented fragment: ${tail}`];
  if (placeholder && /(SyntaxError|NameError|ReferenceError)/.test(err))
    return ["incomplete", `placeholder fragment: ${tail}`];

  return ["real-error", tail || `exit code ${result.code}`];
}

async function classify(example) {
  const first = await runOnce(example);
  const expected = normalize(example.expectedOutput);
  const actual = normalize(first.stdout);

  if (first.timedOut) return { category: "timeout", detail: `exceeded ${timeoutMs}ms`, actual };
  if (first.overflow) return { category: "timeout", detail: "output exceeded 1MB cap (killed)", actual: actual.slice(0, 500) };
  if (first.code !== 0) {
    const [category, detail] = classifyError(example, first);
    return { category, detail, actual, stderrTail: first.stderr.trim().split("\n").slice(-3).join("\n") };
  }
  if (actual === expected) return { category: "pass", detail: "", actual };

  // Documented output is an excerpt (explicit elision or subsequence).
  const expectedLines = expected.split("\n").filter((l) => l.trim() !== "");
  const actualLines = actual.split("\n").filter((l) => l.trim() !== "");
  const elided = expectedLines.filter((l) => !/^(\.\.\.|…)$/.test(l.trim()));
  // An abbreviated expected output may also be a plain substring of the
  // real output, or carry "..." elisions inside a line.
  const elisionSegments = expected.split(/\.\.\.|…/).map((s) => s.trim()).filter(Boolean);
  let cursor = 0;
  const segmentsInOrder =
    elisionSegments.length > 1 &&
    elisionSegments.every((segment) => {
      const at = actual.indexOf(segment, cursor);
      if (at < 0) return false;
      cursor = at + segment.length;
      return true;
    });
  if (
    (elided.length < expectedLines.length && isSubsequence(elided, actualLines)) ||
    (expectedLines.length > 0 && isSubsequence(expectedLines, actualLines)) ||
    (actualLines.length > 0 && isSubsequence(actualLines, expectedLines)) ||
    (expected.length > 0 && actual.includes(expected)) ||
    segmentsInOrder
  ) {
    return { category: "partial-output", detail: "documented output is an excerpt of the real output (or vice versa)", actual };
  }

  // Defines things but prints nothing: does not stand alone as shown.
  const prints =
    example.language === "python"
      ? /\bprint\s*\(|sys\.stdout\.write/.test(example.snippet)
      : /console\.(log|info|warn|error)|process\.stdout\.write/.test(example.snippet);
  if (actual === "" && !prints)
    return { category: "incomplete", detail: "snippet prints nothing; documented output needs a call/print that is not shown", actual };

  // A documented placeholder such as "<12 hex>" or "9f2c..." is a shape,
  // not a literal output: the value itself varies by construction.
  if (/<[^>\n]+>/.test(expected) || /\b[0-9a-f]{4,}\.\.\./.test(expected))
    return { category: "variable-output", detail: "documented output is a placeholder shape, not a literal value", actual };

  // Prove variability with a second run before blaming the example.
  const second = await runOnce(example);
  if (!second.timedOut && second.code === 0 && normalize(second.stdout) !== actual)
    return { category: "variable-output", detail: "two runs produced different output", actual };
  if (VARIABLE_MARKERS.test(example.snippet))
    return { category: "variable-output", detail: "code uses random/time/identity sources; documented output is one sample", actual };

  return { category: "real-error", detail: "stable output contradicts documented output", actual };
}

// ------------------------------------------------------------------ main ----
const { examples, stats } = await extract();
console.log(
  `extracted ${examples.length} python/javascript examples with literal expectedOutput ` +
    `from ${stats.lessons} lessons (${stats.filesLoaded} files, ${stats.duplicateLessons} duplicate lessons skipped)`,
);
console.log(
  `skipped: ${stats.skippedOtherLanguage} other-language, ${stats.skippedNoExpectedOutput} without expectedOutput, ` +
    `${stats.skippedEmptyExpectedOutput} empty expectedOutput; extraction failures: ${stats.filesFailed.length}`,
);
for (const failure of stats.filesFailed) console.log(`  EXTRACT-FAIL ${failure.file}: ${failure.error}`);

const byCourse = new Map();
for (const course of courseDirs()) {
  byCourse.set(course, Object.fromEntries([["total", 0], ...CATEGORIES.map((c) => [c, 0])]));
}
for (const example of examples) byCourse.get(example.course).total += 1;

const failures = [];
if (!dryRun) {
  await loadStdlibNames();
  // Warm the shared matplotlib font cache once, uncounted, so the first
  // chart example is not charged for building it.
  if (examples.some((e) => e.language === "python" && /matplotlib/.test(e.snippet))) {
    console.error("warming matplotlib font cache (one-off)…");
    await runOnce({ language: "python", snippet: "import matplotlib.pyplot" }, 120000);
  }
  let index = 0;
  let done = 0;
  async function worker() {
    while (index < examples.length) {
      const example = examples[index];
      index += 1;
      const result = await classify(example);
      byCourse.get(example.course)[result.category] += 1;
      if (result.category !== "pass") {
        failures.push({
          course: example.course,
          lesson: example.lesson,
          file: example.file,
          sectionIndex: example.sectionIndex,
          language: example.language,
          category: result.category,
          detail: result.detail,
          expectedOutput: example.expectedOutput.slice(0, 4000),
          actualOutput: (result.actual ?? "").slice(0, 4000),
          ...(result.stderrTail ? { stderrTail: result.stderrTail.slice(0, 4000) } : {}),
        });
      }
      done += 1;
      if (done % 500 === 0) console.error(`  …${done}/${examples.length}`);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, examples.length || 1) }, worker));
}

const totals = Object.fromEntries([["total", examples.length], ...CATEGORIES.map((c) => [c, 0])]);
for (const row of byCourse.values()) for (const c of CATEGORIES) totals[c] += row[c];

if (!dryRun) {
  console.log(
    `\nresult: ${totals.pass}/${totals.total} pass | ` +
      CATEGORIES.slice(1).map((c) => `${c} ${totals[c]}`).join(" | "),
  );
  console.log("\nper course (total pass missing-env timeout variable partial incomplete real-error):");
  for (const [course, row] of byCourse) {
    if (row.total === 0) continue;
    console.log(
      `  ${course.padEnd(34)} ${String(row.total).padStart(4)} ${String(row.pass).padStart(4)} ` +
        `${String(row["missing-env"]).padStart(4)} ${String(row.timeout).padStart(4)} ` +
        `${String(row["variable-output"]).padStart(4)} ${String(row["partial-output"]).padStart(4)} ` +
        `${String(row.incomplete).padStart(4)} ${String(row["real-error"]).padStart(4)}`,
    );
  }
}

if (jsonPath) {
  failures.sort(
    (a, b) =>
      a.course.localeCompare(b.course) ||
      a.lesson.localeCompare(b.lesson) ||
      a.sectionIndex - b.sectionIndex,
  );
  writeFileSync(
    jsonPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        timeoutMs,
        extraction: stats,
        totals,
        byCourse: Object.fromEntries(byCourse),
        failures,
      },
      null,
      2,
    ),
  );
  console.log(`\nJSON report: ${jsonPath} (${failures.length} failures)`);
}

rmSync(sharedCacheDir, { recursive: true, force: true });
const bad = totals["real-error"] + totals.incomplete;
if (strict && bad > 0) {
  console.error(`FAIL (--strict): ${bad} real-error/incomplete example(s)`);
  process.exit(1);
}
if (maxRealErrors !== "" && bad > Number(maxRealErrors)) {
  console.error(`FAIL: real-error+incomplete ${bad} exceeds --max-real-errors ${maxRealErrors}`);
  process.exit(1);
}
console.log(dryRun ? "dry run: nothing executed" : "report mode: exit 0 (use --strict / --max-real-errors to guard)");
