/**
 * Classifies a lesson code example so students know before copying it:
 * - "standalone": meant to run on its own (entry point / self-contained).
 * - "fragment": an architectural excerpt that lives inside a larger project
 *   and will not run alone — badged «مقتطف معماري / ضمن مشروع» in the UI.
 *
 * The heuristic is deliberately conservative: anything that references
 * project-local modules, framework wiring, placeholders, or partial syntax
 * is a fragment. scripts/check-examples.mjs verifies standalone Python/JS
 * examples by actually running them.
 */
export type ExampleKind = "standalone" | "fragment";

const FRAGMENT_PATTERNS: RegExp[] = [
  /from\s+["']\.\.?\//, // relative project import
  /from\s+["']@\//, // path-alias project import
  /require\(["']\.\.?\//,
  /\bimport\s+.*\bfrom\s+["'](?!node:)[a-z@][^"']*["']/, // bare package import in a snippet
  /\.\.\./, // placeholder ellipsis
  /\/\/\s*(rest|remaining|existing) (of|code)/i,
  /#\s*(rest|remaining|existing) (of|code)/i,
  /<your[-_ ]/i,
  /\bTODO\b/,
  /@app\.(get|post|put|delete|route)/, // framework route wiring
  /app\.(get|post|put|delete|use)\(/,
  /router\.(get|post|put|delete)\(/,
  /export\s+default\s+function\s+\w+\s*\(/, // React component excerpt
  /class\s+\w+\s+extends\s+(React\.)?Component/,
  /@Component\(|@Injectable\(|@Module\(/, // Angular/Nest wiring
  /urlpatterns\s*=/,
  /class\s+\w+\(models\.Model\)/,
  /db\.\w+\.(find|insert|update|delete|aggregate)/, // mongosh session excerpt
  /^\s*(GET|POST|PUT|DELETE|PATCH)\s+\//m, // raw HTTP request excerpt
  /^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP)\b/im, // SQL against an existing schema
];

const STANDALONE_SIGNALS: RegExp[] = [
  /^\s*(#|\/\/|--|<!--)/m, // header comment with run instructions
  /\bdef\s+main\s*\(/,
  /\bif\s+__name__\s*==/,
  /\bprint\s*\(/,
  /console\.log\s*\(/,
  /System\.out\.println/,
  /Console\.WriteLine/,
  /fmt\.Print/,
  /println!/,
  /std::cout/,
  /^\s*package\s+main/m,
  /^\s*fn\s+main\s*\(/m,
  /^\s*int\s+main\s*\(/m,
  /<!doctype\s+html/i,
  /^\s*echo\s+/m,
  /^\s*git\s+/m,
];

export function classifyExample(
  language: string,
  snippet: string,
): ExampleKind {
  const code = snippet.trim();
  if (!code) return "fragment";
  const lang = language.toLowerCase();
  // Pure markup/styles and shell transcripts are self-contained by nature
  // unless they contain placeholders.
  if (["html", "css", "text", "markdown", "yaml", "json"].includes(lang)) {
    return /\.\.\.|<your[-_ ]/i.test(code) ? "fragment" : "standalone";
  }
  if (lang === "sql") {
    // A script that creates its own schema runs alone; a lone query does not.
    return /CREATE\s+TABLE/i.test(code) ? "standalone" : "fragment";
  }
  for (const pattern of FRAGMENT_PATTERNS) {
    if (pattern.test(code)) return "fragment";
  }
  for (const pattern of STANDALONE_SIGNALS) {
    if (pattern.test(code)) return "standalone";
  }
  // Short expression-only snippets are excerpts, not programs.
  return code.split("\n").filter((line) => line.trim()).length <= 3
    ? "fragment"
    : "standalone";
}
