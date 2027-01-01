import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { ModuleRoadmap } from "@/components/course/module-roadmap";
import { BilingualTitle } from "@/components/course/bilingual-title";
import { CapstoneSection } from "@/components/course/capstone-section";
import { courseCatalog } from "@/data/course-catalog";
import {
  getCourseLessonsSummary,
  getCourseModules,
} from "@/data/course-modules";

export default async function CssRoadmapPage() {
  const locale = await getLocale();
  const ar = locale === "ar";
  const t = await getTranslations("CourseRoadmap");
  const course = courseCatalog.find((item) => item.slug === "css");

  if (!course) return null;

  const modules = getCourseModules("css");
  const lessonsSummary = getCourseLessonsSummary("css");
  const totalHours = Math.round(
    course.lessons.reduce(
      (sum, lesson) => sum + (Number.parseInt(lesson.duration, 10) || 0),
      0,
    ) / 60,
  );

  return (
    <div className="bg-background py-10 sm:py-14">
      <Container>
        <header className="relative overflow-hidden rounded-md border border-border bg-surface p-6 shadow-sm md:p-10">
          <div className="absolute -start-20 -top-28 size-72 rounded-full bg-primary-soft blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-bold text-primary">
              CSS · {ar ? course.levelAr : course.levelEn}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-snug text-foreground sm:text-4xl">
              <BilingualTitle
                layout="stacked"
                locale={locale}
                titleAr="تعلم CSS من الصفر للاحتراف"
                titleEn="Learn CSS from zero to professional"
              />
            </h1>
            <p className="mt-5 text-lg leading-9 text-foreground-subtle">
              {ar
                ? "مسار شامل يشرح لغة CSS حسب مواصفاتها الرسمية، من القواعد والمحددات إلى Box Model وFlex وGrid والتجاوب والحركة والمتغيرات وأفضل ممارسات الأداء والإتاحة."
                : "A complete CSS track covering rules and selectors, box model, Flex and Grid, responsive design, animation, custom properties, performance, and accessibility."}
            </p>
            <Link
              className="mt-7 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
              href={`/courses/css/${course.lessons[0].slug}`}
            >
              {ar ? "ابدأ أول درس" : "Start first lesson"}
            </Link>
          </div>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            [ar ? "الوحدات (Modules)" : "Modules", String(modules.length)],
            [
              ar ? "الدروس (Lessons)" : "Lessons",
              String(course.lessons.length),
            ],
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
            {ar ? "وحدات مسار CSS" : "CSS course modules"}
          </h2>
          <ModuleRoadmap
            courseSlug="css"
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

        <CapstoneSection courseSlug="css" locale={locale} />
      </Container>
    </div>
  );
}
