import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { ModuleRoadmap } from "@/components/course/module-roadmap";
import { BilingualTitle } from "@/components/course/bilingual-title";
import { CapstoneSection } from "@/components/course/capstone-section";
import { htmlLessons } from "@/data/html-course";
import {
  getCourseLessonsSummary,
  getCourseModules,
} from "@/data/course-modules";

export default async function HtmlRoadmapPage() {
  const locale = await getLocale();
  const ar = locale === "ar";
  const t = await getTranslations("Courses");
  const modules = getCourseModules("html");
  const lessonsSummary = getCourseLessonsSummary("html");
  const totalHours = Math.round(
    htmlLessons.reduce(
      (sum, lesson) => sum + (Number.parseInt(lesson.duration, 10) || 0),
      0,
    ) / 60,
  );

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <header className="relative overflow-hidden rounded-md border border-border bg-surface p-6 shadow-sm md:p-10">
          <div className="absolute -start-16 -top-24 size-64 rounded-full bg-primary-soft blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-bold text-primary">
              HTML · {ar ? "مبتدئ إلى متقدم · من الصفر" : "Beginner to advanced · from zero"}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-snug text-foreground sm:text-4xl">
              <BilingualTitle
                layout="stacked"
                locale={locale}
                titleAr="لغة HTML من الصفر إلى الاحتراف"
                titleEn="HTML from zero to professional"
              />
            </h1>
            <p className="mt-5 text-lg leading-9 text-foreground-subtle">
              {ar
                ? "رحلة شاملة تبدأ بتاريخ اللغة ومفهوم HyperText وتتدرج إلى Semantic HTML والنماذج والجداول والإتاحة وبناء صفحات ويب منظمة."
                : "A complete track from the history of HTML and HyperText through semantic structure, forms, tables, accessibility, and maintainable web pages."}
            </p>
            <Link
              className="mt-7 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
              href={`/courses/html/${htmlLessons[0].slug}`}
            >
              {ar ? "ابدأ أول درس" : "Start first lesson"}
            </Link>
          </div>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            [ar ? "الوحدات (Modules)" : "Modules", String(modules.length)],
            [ar ? "الدروس (Lessons)" : "Lessons", String(htmlLessons.length)],
            [
              ar ? "اختبارات الوحدات (Module exams)" : "Module exams",
              String(modules.length),
            ],
            [
              ar ? "المدة الكلية التقريبية" : "Approx. total duration",
              ar ? `~${totalHours} ساعة` : `~${totalHours} hours`,
            ],
            [ar ? "درجة النجاح (Pass score)" : "Pass score", "60%"],
          ].map(([label, value]) => (
            <article
              className="rounded-md border border-border bg-surface p-5"
              key={label}
            >
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-2 text-2xl font-black text-foreground" dir="ltr">
                {value}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-10">
          <p className="text-sm font-bold text-primary">{t("roadmap")}</p>
          <h2 className="mt-2 text-3xl font-black text-foreground">
            {ar ? "وحدات مسار HTML" : "HTML course modules"}
          </h2>
          <ModuleRoadmap
            courseSlug="html"
            lessons={lessonsSummary.map((l) => ({
              slug: l.slug,
              titleAr: l.titleAr,
              titleEn: l.titleEn,
              duration: l.duration,
            }))}
            locale={locale}
            modules={modules}
          />
        </section>

        <CapstoneSection courseSlug="html" locale={locale} />
      </Container>
    </div>
  );
}
