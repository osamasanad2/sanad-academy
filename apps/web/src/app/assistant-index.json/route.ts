import { courseCatalog } from "@/data/course-catalog";
import { htmlLessons } from "@/data/html-course";
import { miniCourses } from "@/data/mini-courses";
import type {
  AssistantCourseEntry,
  AssistantIndex,
  AssistantLessonEntry,
} from "@/lib/assistant/types";

/**
 * Static search index for the in-browser assistant. Generated at build time
 * from the platform's own course data and exported as a plain JSON file, so
 * it works on GitHub Pages with no server and no API key. The chat widget
 * fetches it lazily the first time it opens.
 */
export const dynamic = "force-static";

const BODY_LIMIT = 400;
const CODE_LIMIT = 420;

function excerpt(parts: (string | undefined)[], limit = BODY_LIMIT): string {
  return parts
    .filter(Boolean)
    .join("\n")
    .replace(/\s+\n/g, "\n")
    .slice(0, limit)
    .trim();
}

function buildIndex(): AssistantIndex {
  const courses: AssistantCourseEntry[] = [];
  const lessons: AssistantLessonEntry[] = [];

  // HTML is the platform's first course and keeps its own data shape.
  courses.push({
    slug: "html",
    code: "HTML",
    titleAr: "HTML",
    titleEn: "HTML",
    descriptionAr: "بناء صفحات الويب من أول وسم إلى صفحات دلالية متكاملة.",
    descriptionEn:
      "Build web pages from your first tag to complete semantic pages.",
    levelAr: "مبتدئ",
    levelEn: "Beginner",
    href: "/courses/html",
    lessonCount: htmlLessons.length,
    firstLessonHref: `/courses/html/${htmlLessons[0]?.slug ?? ""}`,
    roadmapAr: [
      "الوسوم والعناصر",
      "الروابط والصور",
      "النماذج والجداول",
      "الدلالات والمشروع الختامي",
    ],
    roadmapEn: [
      "Tags and elements",
      "Links and images",
      "Forms and tables",
      "Semantics and capstone",
    ],
  });
  for (const lesson of htmlLessons) {
    lessons.push({
      courseSlug: "html",
      courseTitleAr: "HTML",
      courseTitleEn: "HTML",
      lessonSlug: lesson.slug,
      titleAr: lesson.title.ar,
      titleEn: lesson.title.en,
      summaryAr: excerpt([lesson.description.ar], 220),
      summaryEn: excerpt([lesson.description.en], 220),
      bodyAr: excerpt([
        ...lesson.sections.map((section) => section.body.ar),
        ...(lesson.takeaways?.ar ?? []),
      ]),
      bodyEn: excerpt([
        ...lesson.sections.map((section) => section.body.en),
        ...(lesson.takeaways?.en ?? []),
      ]),
      code: excerpt(
        [lesson.playgroundCode, lesson.sections.find((s) => s.code)?.code],
        CODE_LIMIT,
      ),
      codeLanguage: "html",
      href: `/courses/html/${lesson.slug}`,
    });
  }

  for (const course of courseCatalog) {
    courses.push({
      slug: course.slug,
      code: course.code,
      titleAr: course.titleAr,
      titleEn: course.titleEn,
      descriptionAr: course.descriptionAr,
      descriptionEn: course.descriptionEn,
      levelAr: course.levelAr,
      levelEn: course.levelEn,
      href: `/courses/${course.slug}`,
      lessonCount: course.lessons.length,
      firstLessonHref: `/courses/${course.slug}/${course.lessons[0]?.slug ?? ""}`,
      roadmapAr: course.roadmapAr,
      roadmapEn: course.roadmapEn,
    });
    for (const lesson of course.lessons) {
      lessons.push({
        courseSlug: course.slug,
        courseTitleAr: course.titleAr,
        courseTitleEn: course.titleEn,
        lessonSlug: lesson.slug,
        titleAr: lesson.titleAr,
        titleEn: lesson.titleEn,
        summaryAr: excerpt([lesson.summaryAr], 220),
        summaryEn: excerpt([lesson.summaryEn], 220),
        bodyAr: excerpt([
          ...lesson.explanationAr,
          ...(lesson.sections?.flatMap((section) => section.paragraphs.ar) ??
            []),
          ...(lesson.takeawaysAr ?? []),
          ...(lesson.glossary?.map(
            (term) => `${term.term}: ${term.definition.ar}`,
          ) ?? []),
        ]),
        bodyEn: excerpt([
          ...lesson.explanationEn,
          ...(lesson.sections?.flatMap((section) => section.paragraphs.en) ??
            []),
          ...(lesson.takeawaysEn ?? []),
          ...(lesson.glossary?.map(
            (term) => `${term.term}: ${term.definition.en}`,
          ) ?? []),
        ]),
        code: excerpt([lesson.code], CODE_LIMIT),
        codeLanguage: course.languageLabel ?? course.code,
        href: `/courses/${course.slug}/${lesson.slug}`,
      });
    }
  }

  // Intensive programs (البرامج المكثفة) live under /courses/mini/<slug>.
  for (const mini of miniCourses) {
    courses.push({
      slug: `mini:${mini.slug}`,
      code: mini.titleEn,
      titleAr: mini.titleAr,
      titleEn: mini.titleEn,
      descriptionAr: mini.descriptionAr,
      descriptionEn: mini.descriptionEn,
      levelAr: "مبتدئ · برنامج مكثف",
      levelEn: "Beginner · intensive program",
      href: `/courses/mini/${mini.slug}`,
      lessonCount: mini.lessons.length,
      firstLessonHref: `/courses/mini/${mini.slug}/${mini.lessons[0]?.slug ?? ""}`,
      roadmapAr: mini.lessons.map((lesson) => lesson.titleAr),
      roadmapEn: mini.lessons.map((lesson) => lesson.titleEn),
    });
    for (const lesson of mini.lessons) {
      lessons.push({
        courseSlug: `mini:${mini.slug}`,
        courseTitleAr: mini.titleAr,
        courseTitleEn: mini.titleEn,
        lessonSlug: lesson.slug,
        titleAr: lesson.titleAr,
        titleEn: lesson.titleEn,
        summaryAr: excerpt([lesson.summaryAr], 220),
        summaryEn: excerpt([lesson.summaryEn], 220),
        bodyAr: excerpt([...lesson.keyPointsAr, ...lesson.objectivesAr]),
        bodyEn: excerpt([...lesson.keyPointsEn, ...lesson.objectivesEn]),
        code: "",
        codeLanguage: "",
        href: `/courses/mini/${mini.slug}/${lesson.slug}`,
      });
    }
  }

  return { version: 1, courses, lessons };
}

export function GET() {
  return Response.json(buildIndex(), {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}
