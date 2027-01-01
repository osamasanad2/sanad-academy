/**
 * Export server-side exam answer keys from the course data.
 *
 * Usage (Node 22+):
 *   node scripts/export-question-keys.mjs > question-keys.json
 *   # then, on the API host (never commit the output):
 *   python manage.py seed_question_keys question-keys.json
 *
 * Question IDs match the exam UI convention: "<moduleId>-q<n>" for module
 * exams and "__final__-q<n>" for the final exam, where n is the 1-based
 * position in the deterministic question list before display shuffling.
 *
 * NOTE: these keys are derived from questions that also ship in the public
 * web bundle, so server grading records results authoritatively but does not
 * make answers secret. A separate, unshipped final-exam bank is required
 * before certificates can claim proctored-grade integrity.
 */
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(here, "../src");

// Resolve "@/..." and extensionless relative imports to .ts files so Node's
// type stripping can load the course data directly. This file doubles as its
// own loader module (see register() below).
export async function resolve(specifier, context, next) {
  const candidates = [];
  if (specifier.startsWith("@/")) {
    candidates.push(path.join(srcDir, specifier.slice(2)));
  } else if (
    (specifier.startsWith("./") || specifier.startsWith("../")) &&
    context.parentURL
  ) {
    candidates.push(
      path.resolve(
        path.dirname(new URL(context.parentURL).pathname),
        specifier,
      ),
    );
  }
  for (const base of candidates) {
    for (const candidate of [
      `${base}.ts`,
      `${base}.tsx`,
      path.join(base, "index.ts"),
    ]) {
      if (existsSync(candidate)) {
        return { url: pathToFileURL(candidate).href, shortCircuit: true };
      }
    }
  }
  return next(specifier, context);
}

async function main() {
  const { register } = await import("node:module");
  process.env.SANAD_QUESTION_KEYS_LOADER = "1";
  register(import.meta.url);

  const courseModules = await import(
    pathToFileURL(path.join(srcDir, "data/course-modules.ts")).href
  );
  const { courseCatalog } = await import(
    pathToFileURL(path.join(srcDir, "data/course-catalog.ts")).href
  );

  const slugs = ["html", ...courseCatalog.map((course) => course.slug)];
  const keys = [];
  for (const courseSlug of new Set(slugs)) {
    for (const mod of courseModules.getCourseModules(courseSlug)) {
      const questions = courseModules.buildModuleExamQuestions(
        courseSlug,
        mod.id,
        12,
      );
      questions.forEach((question, index) => {
        keys.push({
          course_slug: courseSlug,
          module_id: mod.id,
          question_id: `${mod.id}-q${index + 1}`,
          correct_option: question.answer,
        });
      });
    }
    const finalQuestions = courseModules.buildFinalExamQuestions(
      courseSlug,
      20,
    );
    finalQuestions.forEach((question, index) => {
      keys.push({
        course_slug: courseSlug,
        module_id: "__final__",
        question_id: `__final__-q${index + 1}`,
        correct_option: question.answer,
      });
    });
  }

  const output = `${JSON.stringify(keys, null, 2)}\n`;
  const outPath = process.argv[2];
  if (outPath) {
    writeFileSync(outPath, output);
    console.error(`Wrote ${keys.length} question keys to ${outPath}`);
  } else {
    process.stdout.write(output);
  }
}

if (!process.env.SANAD_QUESTION_KEYS_LOADER) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
