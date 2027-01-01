import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import {
  GlossarySearch,
  type GlossaryEntry,
} from "@/components/course/glossary-search";
import { courseCatalog } from "@/data/course-catalog";
import { htmlLessons } from "@/data/html-course";
import { glossaryArabicFor } from "@/data/glossary-ar";

type CourseGlossaryProps = {
  courseSlug: string;
  locale: string;
};

// صفحة مسرد موحدة قابلة للبحث عبر الكورس كاملًا: تجمع مصطلحات كل الدروس،
// تزيل التكرار مع إبقاء أول ظهور، وتعرض الصيغة الموحدة عند أول ذكر:
// «المصطلح العربي — Term (فك الاختصار)».
export function CourseGlossary({ courseSlug, locale }: CourseGlossaryProps) {
  const ar = locale === "ar";
  const course = courseCatalog.find((item) => item.slug === courseSlug);
  const isHtml = courseSlug === "html";
  if (!course && !isHtml) notFound();

  const titleAr = isHtml ? "لغة HTML من الصفر إلى الاحتراف" : course!.titleAr;
  const titleEn = isHtml ? "HTML from zero to professional" : course!.titleEn;

  const lessons = isHtml
    ? htmlLessons.map((lesson) => ({
        titleAr: lesson.title.ar,
        titleEn: lesson.title.en,
        glossary: lesson.glossary,
      }))
    : course!.lessons.map((lesson) => ({
        titleAr: lesson.titleAr,
        titleEn: lesson.titleEn,
        glossary: lesson.glossary,
      }));

  const byTerm = new Map<string, GlossaryEntry>();
  for (const lesson of lessons) {
    for (const entry of lesson.glossary ?? []) {
      const key = entry.term.trim().toLowerCase();
      if (!key || byTerm.has(key)) continue;
      byTerm.set(key, {
        term: entry.term,
        termAr: entry.termAr ?? glossaryArabicFor(entry.term),
        definitionAr: entry.definition.ar,
        definitionEn: entry.definition.en,
        lessonTitleAr: lesson.titleAr,
        lessonTitleEn: lesson.titleEn,
      });
    }
  }
  const entries = [...byTerm.values()].sort((a, b) =>
    a.term.localeCompare(b.term, "en"),
  );

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <Link
          className="text-sm font-bold text-primary hover:underline"
          href={`/courses/${courseSlug}`}
        >
          {ar ? "العودة إلى خريطة الكورس" : "Back to the course roadmap"}
        </Link>
        <h1 className="mt-4 text-3xl font-black leading-snug text-foreground sm:text-4xl">
          {ar ? `مسرد كورس: ${titleAr}` : `Course glossary: ${titleEn}`}
        </h1>
        <p className="mt-4 max-w-3xl leading-9 text-foreground-subtle">
          {ar
            ? "كل مصطلحات الكورس في مكان واحد قابل للبحث بالعربية والإنجليزية. الصيغة الموحدة عند أول ذكر: المصطلح العربي الواضح متبوعًا بالإنجليزي بين قوسين، مع فك أي اختصار، ثم استخدام ثابت بعد ذلك."
            : "Every course term in one searchable place, in Arabic and English. The unified first-mention style: the clear Arabic term followed by the English in parentheses, with abbreviations expanded, then consistent use afterwards."}
        </p>
        {entries.length === 0 ? (
          <p className="mt-6 rounded-md border border-border bg-surface p-5 leading-8 text-foreground-subtle">
            {ar
              ? "لا مصطلحات مسرد مسجلة في دروس هذا الكورس بعد."
              : "No glossary terms are recorded in this course's lessons yet."}
          </p>
        ) : (
          <GlossarySearch entries={entries} locale={locale} />
        )}
      </Container>
    </div>
  );
}
