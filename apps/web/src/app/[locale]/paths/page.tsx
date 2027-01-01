import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { BilingualTitle } from "@/components/course/bilingual-title";
import { courseCatalogMap } from "@/data/course-catalog-map";
import { guidedPaths } from "@/data/guided-paths";
import { miniCourses } from "@/data/mini-courses";

type CourseRef = {
  titleAr: string;
  titleEn: string;
  href?: string;
  planned: boolean;
};

function buildCourseRefs(): Map<string, CourseRef> {
  const refs = new Map<string, CourseRef>();
  for (const domain of courseCatalogMap) {
    for (const course of domain.courses) {
      refs.set(course.slug, {
        titleAr: course.titleAr,
        titleEn: course.titleEn,
        href: course.href,
        planned: course.status === "planned",
      });
    }
  }
  for (const mini of miniCourses) {
    if (!refs.has(mini.slug)) {
      refs.set(mini.slug, {
        titleAr: mini.titleAr,
        titleEn: mini.titleEn,
        href: `/courses/mini/${mini.slug}`,
        planned: false,
      });
    }
  }
  return refs;
}

const labels = {
  ar: {
    eyebrow: "مسارات موجهة من الصفر إلى الاحتراف",
    title: "اختر تخصصك وامشِ الطريق بترتيبه",
    description:
      "كل تخصص له مسار موجه: متطلبات صريحة، وبداية «اليوم صفر»، وترتيب كورسات لا يقفز فوق الأساس، ومختبر آمن، ومشروع ختامي بسلّم تقييم من 100، وحكم صادق على ما توصلك إليه المنصة وحدها وما يحتاج ممارسة خارجها.",
    prerequisites: "المتطلبات قبل البدء",
    tools: "أدوات البداية",
    firstWin: "أول نجاح",
    lab: "المختبر",
    stages: "مراحل الطريق بترتيبها",
    capstone: "المشروع الختامي",
    starter: "قالب بداية واختبارات تصحيح آلي في المستودع",
    rubric: "سلّم التقييم (100 نقطة)",
    points: "نقطة",
    cv: "قائمة السيرة الذاتية وGitHub",
    readiness: "حكم الجاهزية الصادق",
    planned: "ضمن الخطة",
    startDayZero: "ابدأ باليوم صفر ←",
  },
  en: {
    eyebrow: "Guided paths from zero to professional",
    title: "Choose your specialization and walk the road in order",
    description:
      "Every specialization has a guided path: explicit prerequisites, a Day Zero start, a course order that never skips foundations, a safe lab, a capstone project with a 100-point rubric, and an honest verdict on what the platform alone gives you and what needs practice beyond it.",
    prerequisites: "Prerequisites before starting",
    tools: "Starting tools",
    firstWin: "First win",
    lab: "Lab",
    stages: "Road stages in order",
    capstone: "Capstone project",
    starter: "Starter template and auto-grading tests in the repository",
    rubric: "Grading rubric (100 points)",
    points: "points",
    cv: "CV and GitHub checklist",
    readiness: "Honest readiness verdict",
    planned: "Planned",
    startDayZero: "Start with Day Zero →",
  },
};

export default async function GuidedPathsPage() {
  const locale = await getLocale();
  const ar = locale === "ar";
  const t = ar ? labels.ar : labels.en;
  const refs = buildCourseRefs();
  const pick = (text: { ar: string; en: string }) => (ar ? text.ar : text.en);

  return (
    <div className="overflow-x-clip bg-background">
      <Container className="py-12 sm:py-16">
        <p className="text-sm font-bold text-primary">{t.eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-black text-foreground sm:text-4xl">
          {t.title}
        </h1>
        <p className="mt-3 max-w-3xl leading-8 text-muted">{t.description}</p>
        <Link
          className="mt-5 inline-flex rounded-md border border-primary px-4 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
          href="/courses/day-zero"
        >
          {t.startDayZero}
        </Link>

        <nav aria-label={t.eyebrow} className="mt-8 flex flex-wrap gap-2">
          {guidedPaths.map((path) => (
            <a
              className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-bold text-foreground-subtle hover:border-primary hover:text-primary"
              href={`#path-${path.slug}`}
              key={path.slug}
            >
              {pick(path.title)}
            </a>
          ))}
        </nav>

        <div className="mt-10 space-y-10">
          {guidedPaths.map((path) => (
            <section
              aria-labelledby={`path-title-${path.slug}`}
              className="scroll-mt-28 rounded-md border border-border bg-surface p-5 sm:p-7"
              id={`path-${path.slug}`}
              key={path.slug}
            >
              <h2
                className="text-2xl font-black text-foreground"
                id={`path-title-${path.slug}`}
              >
                <BilingualTitle
                  locale={locale}
                  titleAr={path.title.ar}
                  titleEn={path.title.en}
                />
              </h2>
              <p className="mt-2 max-w-3xl leading-8 text-foreground-subtle">
                {pick(path.goal)}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="min-w-0 rounded-md border border-border bg-background p-4">
                  <h3 className="font-black text-foreground">
                    {t.prerequisites}
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 ps-5 leading-7 text-muted">
                    {(ar ? path.prerequisites.ar : path.prerequisites.en).map(
                      (item) => (
                        <li key={item}>{item}</li>
                      ),
                    )}
                  </ul>
                  <h3 className="mt-4 font-black text-foreground">{t.tools}</h3>
                  <p className="mt-1 leading-7 text-muted">
                    {pick(path.onboarding.tools)}
                  </p>
                  <h3 className="mt-4 font-black text-foreground">
                    {t.firstWin}
                  </h3>
                  <p className="mt-1 leading-7 text-muted">
                    {pick(path.onboarding.firstWin)}
                  </p>
                  <h3 className="mt-4 font-black text-foreground">{t.lab}</h3>
                  <p className="mt-1 leading-7 text-muted">
                    {pick(path.lab.route)}
                  </p>
                </div>

                <div className="min-w-0 rounded-md border border-border bg-background p-4">
                  <h3 className="font-black text-foreground">{t.capstone}</h3>
                  <p className="mt-1 font-bold text-foreground-subtle">
                    {pick(path.capstone.title)}
                  </p>
                  <p className="mt-1 leading-7 text-muted">
                    {pick(path.capstone.spec)}
                  </p>
                  {path.capstone.starter && (
                    <p className="mt-2 break-words text-sm leading-7 text-muted">
                      {t.starter}:{" "}
                      <code className="font-mono" dir="ltr">
                        {path.capstone.starter}
                      </code>
                    </p>
                  )}
                  <h4 className="mt-4 font-black text-foreground">
                    {t.rubric}
                  </h4>
                  <ul className="mt-2 space-y-1 leading-7 text-muted">
                    {path.capstone.rubric.map((row) => (
                      <li
                        className="flex min-w-0 items-baseline justify-between gap-3"
                        key={row.criterion.en}
                      >
                        <span className="min-w-0 break-words">
                          {pick(row.criterion)}
                        </span>
                        <span className="shrink-0 font-bold text-foreground-subtle">
                          {row.points} {t.points}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <h3 className="mt-7 font-black text-foreground">{t.stages}</h3>
              <ol className="mt-3 space-y-4">
                {path.stages.map((stage, stageIndex) => (
                  <li
                    className="min-w-0 rounded-md border border-border bg-background p-4"
                    key={stage.title.en}
                  >
                    <p className="font-black text-foreground">
                      {stageIndex + 1}. {pick(stage.title)}
                    </p>
                    <p className="mt-1 leading-7 text-muted">
                      {pick(stage.note)}
                    </p>
                    <ol className="mt-3 flex flex-wrap items-center gap-2">
                      {stage.courseSlugs.map((slug, index) => {
                        const ref = refs.get(slug);
                        const name = ref
                          ? ar
                            ? ref.titleAr
                            : ref.titleEn
                          : slug;
                        return (
                          <li
                            className="flex min-w-0 items-center gap-2"
                            key={slug}
                          >
                            {index > 0 && (
                              <span aria-hidden="true" className="text-muted">
                                {ar ? "←" : "→"}
                              </span>
                            )}
                            {ref?.href ? (
                              <Link
                                className="max-w-full break-words rounded-md border border-primary px-3 py-1.5 text-sm font-bold text-primary hover:bg-primary-soft"
                                href={ref.href}
                              >
                                {name}
                              </Link>
                            ) : (
                              <span className="max-w-full break-words rounded-md border border-border bg-surface-strong px-3 py-1.5 text-sm font-bold text-muted">
                                {name}
                                {ref?.planned ? ` · ${t.planned}` : ""}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </li>
                ))}
              </ol>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="min-w-0 rounded-md border border-border bg-background p-4">
                  <h3 className="font-black text-foreground">{t.cv}</h3>
                  <ul className="mt-2 list-disc space-y-1 ps-5 leading-7 text-muted">
                    {(ar ? path.cvChecklist.ar : path.cvChecklist.en).map(
                      (item) => (
                        <li key={item}>{item}</li>
                      ),
                    )}
                  </ul>
                </div>
                <div className="min-w-0 rounded-md border border-warning bg-warning-soft p-4">
                  <h3 className="font-black text-foreground">{t.readiness}</h3>
                  <p className="mt-1 leading-8 text-foreground-subtle">
                    {pick(path.readiness.verdict)}
                  </p>
                </div>
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
