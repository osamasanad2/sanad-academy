// قياس جودة الأسئلة: تغطية الشرح، نسبة «الإجابة الصحيحة هي الأطول»،
// توزيع مواضع الإجابة الخام، وتصنيف تقريبي لأنواع الأسئلة الأربعة
// (مفهومي/تتبّع/تصحيح-أمن/سيناريو) بكلمات مفتاحية معلنة.
// التشغيل: node scripts/check-question-quality.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const webRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const coursesRoot = join(webRoot, "src/data/courses");

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory()
      ? walk(path)
      : path.endsWith(".ts")
        ? [path]
        : [];
  });
}

const TRACING =
  /ما ناتج|ماذا يطبع|ماذا يعيد|ما قيمة|output|evaluate|prints|returns|result of/i;
const DEBUGGING =
  /خطأ|ثغرة|أمن|آمن|خطر|هجوم|حقن|تسرب|انهيار|bug|error|security|secure|attack|injection|xss|vulnerab/i;
const SCENARIO =
  /سيناريو|فريق|عميل|مدير|عندما|أفضل ممارسة|ما القرار|تختار|scenario|team|client|manager|best practice|which .*choose/i;

function classify(question) {
  if (TRACING.test(question)) return "tracing";
  if (DEBUGGING.test(question)) return "debugging";
  if (SCENARIO.test(question)) return "scenario";
  return "concept";
}

function extractQuestions(file) {
  const source = readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const questions = [];
  const visit = (node) => {
    if (ts.isObjectLiteralExpression(node)) {
      const props = {};
      for (const prop of node.properties) {
        if (ts.isPropertyAssignment(prop)) {
          props[prop.name.getText(sf).replace(/["']/g, "")] = prop.initializer;
        }
      }
      if (props.questionAr && props.optionsAr && props.answer) {
        const str = (x) => (ts.isStringLiteral(x) ? x.text : "");
        const arr = (x) =>
          ts.isArrayLiteralExpression(x) ? x.elements.map(str) : [];
        questions.push({
          question: str(props.questionAr) + " " + str(props.questionEn),
          options: arr(props.optionsAr),
          answer: Number(props.answer.text),
          hasExplanationAr: Boolean(
            props.explanationAr && str(props.explanationAr).trim(),
          ),
          hasExplanationEn: Boolean(
            props.explanationEn && str(props.explanationEn).trim(),
          ),
          kind: props.kind ? str(props.kind) : undefined,
        });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return questions;
}

function report(label, questions) {
  const total = questions.length;
  const longest = questions.filter((q) => {
    const lengths = q.options.map((o) => o.length);
    return lengths[q.answer] === Math.max(...lengths);
  }).length;
  const positions = [0, 0, 0, 0];
  for (const q of questions)
    if (q.answer >= 0 && q.answer < 4) positions[q.answer] += 1;
  const kinds = { concept: 0, tracing: 0, debugging: 0, scenario: 0 };
  for (const q of questions) kinds[q.kind ?? classify(q.question)] += 1;
  const missingAr = questions.filter((q) => !q.hasExplanationAr).length;
  const missingEn = questions.filter((q) => !q.hasExplanationEn).length;
  const pct = (n) => (total ? ((n / total) * 100).toFixed(1) : "0.0");
  console.log(
    `${label}: total=${total} missingExplanationAr=${missingAr} missingExplanationEn=${missingEn} correctLongest=${longest} (${pct(longest)}%) positions=${positions.join("/")} kinds=concept:${kinds.concept} tracing:${kinds.tracing} debugging:${kinds.debugging} scenario:${kinds.scenario}`,
  );
}

const allFiles = walk(coursesRoot).filter((f) => !f.includes("lesson-builder"));
const touchedCourses = [
  "angular",
  "css",
  "html",
  "javascript",
  "python",
  "react",
  "vue",
];
const foundational = [
  "html",
  "css",
  "javascript",
  "python",
  "react",
  "sql",
  "git-github",
  "networking-fundamentals",
  "cybersecurity-foundations",
  "linux",
  "java",
  "cpp",
  "data-analysis",
  "machine-learning",
  "docker",
];

const byCourse = new Map();
for (const file of allFiles) {
  const course = file.replace(coursesRoot + "/", "").split("/")[0];
  byCourse.set(course, [
    ...(byCourse.get(course) ?? []),
    ...extractQuestions(file),
  ]);
}

report("all-courses", [...byCourse.values()].flat());
report(
  "touched-courses(angular,css,html,javascript,python,react,vue)",
  touchedCourses.flatMap((c) => byCourse.get(c) ?? []),
);
report(
  "foundational-15",
  foundational.flatMap((c) => byCourse.get(c) ?? []),
);
report(
  "capstone-readiness-quiz",
  extractQuestions(join(webRoot, "src/data/capstone-quiz.ts")),
);
