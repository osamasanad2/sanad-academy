#!/usr/bin/env node
/**
 * Trust guard for lesson content (Wave 1 fixes). Textual, no dependencies.
 *
 * Fails (exit 1) when any of these regress:
 *  1. A non-JavaScript course ships a `*-demo.js` editor file
 *     (C++/C#/Git/Go/Rust/Tauri lessons must show native-language code).
 *  2. Broken Arabic+s tokens reappear (e.g. «حالة أساسs», «معامل مربوطs»).
 *  3. Known machine-substituted Arabic phrases reappear inside English
 *     fields (lines keyed *En / en:).
 *
 * Usage: node scripts/check-trust.mjs   (from apps/web, or pnpm check:trust)
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const coursesDir = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "src",
  "data",
  "courses",
);

// Courses whose editor language genuinely is JavaScript/TypeScript.
const JS_COURSES = new Set([
  "javascript",
  "typescript",
  "react",
  "nextjs",
  "vue",
  "angular",
  "nestjs",
  "nodejs",
  "react-native",
  "graphql",
  "rest-openapi",
  "web-security",
  "tailwind-css",
  "css",
  "html",
]);

const BROKEN_TOKENS = [
  "حالة أساسs",
  "معامل مربوطs",
  "هدف لمسs",
  "TTL صريحs",
  "حارس ثبات التكرارs",
  "ملف جديد غير متتبعs",
  "قالب حرفيs",
  "مورد مخفيs",
  "مفتاح بنطاق مستخدمs",
  "مالك مشارك حقيقيs",
  "طول كاذبs",
  "حتى عند الاستثناءs",
];

const POLLUTED_EN_PHRASES = [
  "حالة أساس",
  "معامل مربوط",
  "هدف لمس",
  "موجّه الروابط",
  "من جهة الخادم",
  "الكائنات الكبيرة",
  "خطأ مبرمج",
  "تجميعة محدودة",
  "تفكيك خصائص تفاعلي",
  "محلي مسمى",
  "غياب متوقع",
  "ضمان قوي",
  "ترويسات أمان",
  "منافذ مستمعة",
  "مجموعة متداخلة",
  "ثابت افتراضيًا",
];

let failures = 0;
const fail = (message) => {
  failures += 1;
  console.error(`FAIL ${message}`);
};

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else if (name.endsWith(".ts")) out.push(path);
  }
  return out;
}

let demoJs = 0;
let broken = 0;
let polluted = 0;

for (const file of walk(coursesDir)) {
  const course = file.slice(coursesDir.length + 1).split("/")[0];
  const text = readFileSync(file, "utf8");
  const rel = file.slice(coursesDir.length + 1);

  if (!JS_COURSES.has(course)) {
    for (const match of text.matchAll(/code:\s*["'`]\/\/\s*[\w-]+-demo\.js/g)) {
      demoJs += 1;
      fail(`${rel}: wrong-language demo.js editor (${match[0].slice(0, 60)}…)`);
    }
  }

  for (const token of BROKEN_TOKENS) {
    if (text.includes(token)) {
      broken += 1;
      fail(`${rel}: broken Arabic+s token «${token}»`);
    }
  }

  for (const line of text.split("\n")) {
    // Only inspect the English segment: ar/en pairs may share one line.
    const enMatch = line.match(/(?:\w+En|en):(.*)$/);
    if (!enMatch) continue;
    for (const phrase of POLLUTED_EN_PHRASES) {
      if (enMatch[1].includes(phrase)) {
        polluted += 1;
        fail(`${rel}: Arabic phrase «${phrase}» inside an English field`);
      }
    }
  }
}

console.log(
  `check:trust — wrong-language demo.js: ${demoJs}, broken Arabic+s: ${broken}, polluted English lines: ${polluted}`,
);
if (failures > 0) {
  console.error(`check:trust FAILED with ${failures} problem(s)`);
  process.exit(1);
}
console.log("check:trust passed");
