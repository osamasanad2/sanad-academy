import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import {
  CourseSearch,
  type CourseSearchItem,
} from "@/components/layout/course-search";
import { BilingualTitle } from "@/components/course/bilingual-title";
import { DomainIcon } from "@/components/course/domain-icon";
import { MiniCoursesSection } from "@/components/course/mini-courses-section";
import { courseCatalog } from "@/data/course-catalog";
import { courseCatalogMap } from "@/data/course-catalog-map";
import { htmlLessons } from "@/data/html-course";
import { miniCourses } from "@/data/mini-courses";

const FEATURED_SLUGS = [
  "python",
  "javascript",
  "react",
  "cybersecurity-foundations",
  "ccna",
  "sql",
  "flutter",
  "laravel",
];

const PATHS = [
  {
    titleKey: "pathOneTitle",
    descriptionKey: "pathOneDescription",
    steps: ["html", "css", "javascript", "react", "nextjs", "nodejs"],
  },
  {
    titleKey: "pathTwoTitle",
    descriptionKey: "pathTwoDescription",
    steps: [
      "networking-fundamentals",
      "ccna",
      "linux",
      "cybersecurity-foundations",
      "web-security",
      "soc-incident-response",
    ],
  },
  {
    titleKey: "pathThreeTitle",
    descriptionKey: "pathThreeDescription",
    steps: [
      "computer-science-foundations",
      "computational-thinking",
      "python",
      "git-github",
      "sql",
    ],
  },
  {
    titleKey: "pathFourTitle",
    descriptionKey: "pathFourDescription",
    steps: [
      "javascript",
      "typescript",
      "react",
      "react-native",
      "flutter",
      "tauri",
    ],
  },
] as const;

// Deterministic accent per course/domain so cards feel branded without
// shipping any image assets.
const ACCENTS = [
  ["#2563eb", "#7c3aed"],
  ["#0891b2", "#2563eb"],
  ["#db2777", "#f59e0b"],
  ["#059669", "#0891b2"],
  ["#dc2626", "#f97316"],
  ["#7c3aed", "#db2777"],
  ["#0f766e", "#65a30d"],
  ["#b45309", "#dc2626"],
] as const;

function accentFor(index: number) {
  const [from, to] = ACCENTS[index % ACCENTS.length];
  return { backgroundImage: `linear-gradient(135deg, ${from}, ${to})` };
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-8 text-muted">{description}</p>
    </div>
  );
}

export default async function HomePage() {
  const locale = await getLocale();
  const ar = locale === "ar";
  const t = await getTranslations("HomePage");
  const tNav = await getTranslations("Navigation");
  const formatNumber = new Intl.NumberFormat(ar ? "ar-EG" : "en-US");

  // Every number on this page is computed from the published course data,
  // so the homepage can never overstate what the platform offers.
  const mapCourses = courseCatalogMap.flatMap((domain) =>
    domain.courses.map((course) => ({ ...course, domain })),
  );
  const availableCourses = mapCourses.filter(
    (course) => course.status === "available",
  );
  const catalogBySlug = new Map(
    courseCatalog.map((course) => [course.slug, course]),
  );
  const miniLessons = miniCourses.reduce(
    (total, course) => total + course.lessons.length,
    0,
  );
  const publishedLessons =
    htmlLessons.length +
    courseCatalog.reduce((total, course) => total + course.lessons.length, 0) +
    miniLessons;

  const stats = [
    [t("statAvailable"), availableCourses.length],
    [t("statLessons"), publishedLessons],
    [t("statDomains"), courseCatalogMap.length],
    [t("statIntensive"), miniCourses.length],
  ] as const;

  const searchItems: CourseSearchItem[] = [
    ...mapCourses.map((course) => ({
      slug: course.slug,
      code: course.code,
      titleAr: course.titleAr,
      titleEn: course.titleEn,
      domainAr: course.domain.titleAr,
      domainEn: course.domain.titleEn,
      href: course.href ?? `/courses#${course.domain.slug}`,
      status:
        course.status === "available"
          ? ("available" as const)
          : ("planned" as const),
      lessons:
        course.slug === "html"
          ? htmlLessons.length
          : catalogBySlug.get(course.slug)?.lessons.length,
    })),
    ...miniCourses.map((course) => ({
      slug: `mini-${course.slug}`,
      code: "AI",
      titleAr: course.titleAr,
      titleEn: course.titleEn,
      domainAr: "البرامج المكثفة",
      domainEn: "Intensive programs",
      href: `/courses/mini/${course.slug}`,
      status: "intensive" as const,
      lessons: course.lessons.length,
    })),
  ];

  const featured = FEATURED_SLUGS.map((slug) => catalogBySlug.get(slug)).filter(
    (course) => course !== undefined,
  );

  const lessonCountFor = (slug: string) =>
    slug === "html"
      ? htmlLessons.length
      : (catalogBySlug.get(slug)?.lessons.length ?? 0);
  const titleFor = (slug: string) => {
    const fromMap = mapCourses.find((course) => course.slug === slug);
    return ar ? (fromMap?.titleAr ?? slug) : (fromMap?.titleEn ?? slug);
  };

  const popularSearches = [
    "Python",
    "CCNA",
    ar ? "الشبكات" : "Networking",
    "React",
    "SQL",
  ];

  return (
    <div className="overflow-hidden">
      {/* ---------- Hero ---------- */}
      <section className="relative border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,var(--primary-soft),transparent_30%),radial-gradient(circle_at_15%_85%,var(--accent-soft),transparent_26%)]" />
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-sm font-semibold text-primary">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-success"
              />
              {t("eyebrow")}
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.2] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              {t("title")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-foreground-subtle sm:text-xl">
              {t("description")}
            </p>

            <div className="mt-8 max-w-xl">
              <CourseSearch items={searchItems} variant="hero" />
              <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
                <span className="font-semibold">{t("popularSearches")}</span>
                {popularSearches.map((term) => (
                  <Link
                    className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-foreground-subtle transition-colors hover:border-primary hover:text-primary"
                    href="/courses"
                    key={term}
                  >
                    {term}
                  </Link>
                ))}
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                className={`${buttonClassName("primary")} rounded-full px-7 py-3 text-base`}
                href="/courses/html"
              >
                {t("primaryAction")}
              </Link>
              <Link
                className={`${buttonClassName("secondary")} rounded-full px-7 py-3 text-base`}
                href="/#paths"
              >
                {t("secondaryAction")}
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-foreground">
              {[t("proofOne"), t("proofTwo"), t("proofThree")].map((proof) => (
                <li className="flex items-center gap-1.5" key={proof}>
                  <svg
                    aria-hidden="true"
                    className="size-4 shrink-0 text-success"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="m4 10.5 4 4 8-9"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                  {proof}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <Card className="overflow-hidden border-primary/15 bg-surface p-3 shadow-2xl">
              <div className="rounded-lg border border-border bg-background">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-error" />
                    <span className="size-2.5 rounded-full bg-accent" />
                    <span className="size-2.5 rounded-full bg-success" />
                  </div>
                  <span
                    className="rounded bg-surface-strong px-2 py-1 font-mono text-xs text-foreground-subtle"
                    dir="ltr"
                  >
                    main.py
                  </span>
                </div>
                <div
                  className="grid min-h-56 grid-cols-[2.5rem_1fr] gap-4 p-5 font-mono text-sm leading-7"
                  dir="ltr"
                >
                  <div className="border-e border-border pe-3 text-end text-muted">
                    1<br />2<br />3<br />4<br />5
                  </div>
                  <pre className="overflow-x-auto text-foreground-subtle" dir="ltr">
                    <code>{`def greet(name):\n    return f"أهلاً {name}"\n\nprint(greet("بطل"))\n# أهلاً بطل`}</code>
                  </pre>
                </div>
                <div className="border-t border-border px-4 py-3" dir="ltr">
                  <p className="font-mono text-sm text-success">
                    Output: أهلاً بطل
                  </p>
                </div>
              </div>
            </Card>
            <div className="absolute -bottom-5 start-4 flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-xl sm:start-8">
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full text-white"
                style={accentFor(3)}
              >
                <svg className="size-5" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M12 3 2.5 8 12 13l9.5-5L12 3Zm-6 7.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5M21.5 8v6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>
              <span>
                <span
                  className="block text-lg font-black leading-none text-foreground"
                  dir="ltr"
                >
                  {formatNumber.format(availableCourses.length)}+
                </span>
                <span className="mt-1 block text-xs font-semibold text-muted">
                  {t("statAvailable")}
                </span>
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Live stats ---------- */}
      <section
        aria-label={t("statLessons")}
        className="border-b border-border bg-surface py-10"
      >
        <Container>
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map(([label, value]) => (
              <div className="text-center" key={label}>
                <dd
                  className="text-3xl font-black text-primary sm:text-4xl"
                  dir="ltr"
                >
                  {formatNumber.format(value)}
                </dd>
                <dt className="mt-1 text-sm font-semibold text-muted">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ---------- Featured courses ---------- */}
      <section className="scroll-mt-32 py-16 sm:py-20" id="featured">
        <Container>
          <SectionHeading
            description={t("featuredDescription")}
            eyebrow={t("featuredEyebrow")}
            title={t("featuredTitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((course, index) => (
              <article
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
                key={course.slug}
              >
                <div
                  className="relative flex h-28 items-end p-4 text-white"
                  style={accentFor(index)}
                >
                  <span className="font-mono text-2xl font-black tracking-tight drop-shadow">
                    {course.code}
                  </span>
                  <span className="absolute end-3 top-3 rounded-full bg-white/20 px-2.5 py-1 text-[0.65rem] font-bold backdrop-blur">
                    {t("freeBadge")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-black leading-snug text-foreground">
                    <BilingualTitle
                      layout="stacked"
                      locale={locale}
                      titleAr={course.titleAr}
                      titleEn={course.titleEn}
                    />
                  </h3>
                  <p className="mb-4 mt-2 line-clamp-2 overflow-hidden text-sm leading-6 text-muted">
                    {ar ? course.descriptionAr : course.descriptionEn}
                  </p>
                  <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 text-xs font-semibold text-foreground-subtle">
                    <span>{ar ? course.levelAr : course.levelEn}</span>
                    <span aria-hidden="true" className="text-muted">
                      ·
                    </span>
                    <span>
                      {tNav("lessonsCount", {
                        count: formatNumber.format(course.lessons.length),
                      })}
                    </span>
                  </p>
                  <Link
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-bold text-primary hover:underline"
                    href={`/courses/${course.slug}`}
                  >
                    {t("openCourse")}
                    <svg
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                      fill="none"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="m7.5 5 5 5-5 5"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.75"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              className={`${buttonClassName("secondary")} rounded-full px-7 py-3 text-base`}
              href="/courses"
            >
              {t("viewAllCourses")}
            </Link>
          </div>
        </Container>
      </section>

      {/* ---------- Domains ---------- */}
      <section
        className="border-y border-border bg-surface py-16 sm:py-20"
        id="domains"
      >
        <Container>
          <SectionHeading
            description={t("domainsDescription")}
            eyebrow={t("domainsEyebrow")}
            title={t("domainsTitle")}
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {courseCatalogMap.map((domain, index) => {
              const available = domain.courses.filter(
                (course) => course.status === "available",
              ).length;
              return (
                <li key={domain.slug}>
                  <Link
                    className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-background p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
                    href={`/courses#${domain.slug}`}
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-14 shrink-0 place-items-center rounded-2xl text-white shadow-md ring-1 ring-black/5 transition-transform group-hover:scale-105"
                      style={accentFor(index)}
                    >
                      <DomainIcon slug={domain.slug} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-black text-foreground">
                        {ar ? domain.titleAr : domain.titleEn}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold text-muted">
                        {t("domainAvailable", {
                          available: formatNumber.format(available),
                          total: formatNumber.format(domain.courses.length),
                        })}
                      </span>
                    </span>
                    <svg
                      aria-hidden="true"
                      className="size-5 shrink-0 text-muted transition-colors group-hover:text-primary rtl:rotate-180"
                      fill="none"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="m7.5 5 5 5-5 5"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.75"
                      />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ---------- Learning paths ---------- */}
      <section className="scroll-mt-32 py-16 sm:py-20" id="paths">
        <Container>
          <SectionHeading
            description={t("pathsDescription")}
            eyebrow={t("pathsEyebrow")}
            title={t("pathsTitle")}
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {PATHS.map((path, pathIndex) => {
              const totalLessons = path.steps.reduce(
                (total, slug) => total + lessonCountFor(slug),
                0,
              );
              return (
                <article
                  className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition-shadow hover:shadow-lg"
                  key={path.titleKey}
                >
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-xl font-mono text-base font-black text-white"
                      style={accentFor(pathIndex + 1)}
                    >
                      {formatNumber.format(pathIndex + 1)}
                    </span>
                    <div>
                      <h3 className="text-xl font-black text-foreground">
                        {t(path.titleKey)}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {t(path.descriptionKey)}
                      </p>
                    </div>
                  </div>
                  <ol className="mt-5 flex flex-wrap items-center gap-1.5">
                    {path.steps.map((slug, stepIndex) => (
                      <li className="flex items-center gap-1.5" key={slug}>
                        <Link
                          className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground-subtle transition-colors hover:border-primary hover:text-primary"
                          href={`/courses/${slug}`}
                        >
                          {titleFor(slug)}
                        </Link>
                        {stepIndex < path.steps.length - 1 && (
                          <svg
                            aria-hidden="true"
                            className="size-3.5 text-muted rtl:rotate-180"
                            fill="none"
                            viewBox="0 0 20 20"
                          >
                            <path
                              d="m7.5 5 5 5-5 5"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                          </svg>
                        )}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <p className="text-xs font-bold text-muted">
                      {t("pathSteps", {
                        count: formatNumber.format(path.steps.length),
                      })}
                      {" · "}
                      {t("pathLessons", {
                        count: formatNumber.format(totalLessons),
                      })}
                    </p>
                    <Link
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                      href={`/courses/${path.steps[0]}`}
                    >
                      {t("startPath")}
                      <svg
                        aria-hidden="true"
                        className="size-4 rtl:rotate-180"
                        fill="none"
                        viewBox="0 0 20 20"
                      >
                        <path
                          d="m7.5 5 5 5-5 5"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.75"
                        />
                      </svg>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <MiniCoursesSection />

      {/* ---------- Certificates ---------- */}
      <section className="scroll-mt-32 py-16 sm:py-20" id="certificates">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold text-primary">{t("certEyebrow")}</p>
            <h2 className="mt-3 text-3xl font-black text-foreground sm:text-4xl">
              {t("certTitle")}
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              {t("certDescription")}
            </p>
            <ul className="mt-6 grid gap-3">
              {[t("certPointOne"), t("certPointTwo"), t("certPointThree")].map(
                (point) => (
                  <li
                    className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm font-semibold leading-6 text-foreground-subtle"
                    key={point}
                  >
                    <svg
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 20 20"
                    >
                      <circle
                        cx="10"
                        cy="10"
                        r="8"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="m6.5 10.5 2.5 2.5 4.5-5.5"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.75"
                      />
                    </svg>
                    {point}
                  </li>
                ),
              )}
            </ul>
            <Link
              className={`${buttonClassName("primary")} mt-7 rounded-full px-7 py-3 text-base`}
              href="/courses"
            >
              {t("certCta")}
            </Link>
            <p className="mt-3 text-xs text-muted">{t("certNote")}</p>
          </div>

          <div
            aria-hidden="true"
            className="relative mx-auto w-full max-w-lg rotate-[-1.5deg] rounded-2xl border border-accent/50 bg-surface p-2 shadow-2xl"
          >
            <div className="rounded-xl border-2 border-dashed border-accent/60 px-6 py-10 text-center sm:px-10">
              <span
                className="mx-auto grid size-16 place-items-center rounded-full text-white shadow-lg"
                style={accentFor(4)}
              >
                <svg className="size-8" fill="none" viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="9"
                    r="5.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="m8.5 13.5-2 7 5.5-3 5.5 3-2-7"
                    stroke="currentColor"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-muted">
                Sanad Academy
              </p>
              <p className="mt-2 text-2xl font-black text-foreground">
                {t("certSampleCourse")}
              </p>
              <p className="mx-auto mt-6 max-w-xs border-b-2 border-border pb-2 text-lg font-bold text-foreground-subtle">
                {t("certSampleName")}
              </p>
              <div className="mx-auto mt-6 grid max-w-xs gap-2">
                <span className="h-2 rounded-full bg-surface-strong" />
                <span className="mx-auto h-2 w-2/3 rounded-full bg-surface-strong" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="border-y border-border bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeading
            description={t("featuresDescription")}
            eyebrow={t("howEyebrow")}
            title={t("howTitle")}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", t("featureOneTitle"), t("featureOneDescription")],
              ["02", t("featureTwoTitle"), t("featureTwoDescription")],
              ["03", t("featureFourTitle"), t("featureFourDescription")],
              ["04", t("featureThreeTitle"), t("featureThreeDescription")],
            ].map(([number, title, description]) => (
              <Card
                className="p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                key={number}
              >
                <div className="inline-grid size-11 place-items-center rounded-xl bg-primary-soft font-mono text-sm font-bold text-primary">
                  {number}
                </div>
                <h3 className="mt-5 text-lg font-black text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="scroll-mt-32 py-16 sm:py-20" id="faq">
        <Container className="max-w-3xl">
          <SectionHeading
            description={t("faqDescription")}
            eyebrow={t("faqEyebrow")}
            title={t("faqTitle")}
          />
          <div className="mt-10 grid gap-3">
            {[
              [t("faqOneQ"), t("faqOneA")],
              [t("faqTwoQ"), t("faqTwoA")],
              [t("faqThreeQ"), t("faqThreeA")],
              [t("faqFourQ"), t("faqFourA")],
            ].map(([question, answer]) => (
              <details
                className="group rounded-2xl border border-border bg-surface px-5 py-4 open:shadow-md"
                key={question}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-black text-foreground [&::-webkit-details-marker]:hidden">
                  {question}
                  <svg
                    aria-hidden="true"
                    className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="m5 7.5 5 5 5-5"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.75"
                    />
                  </svg>
                </summary>
                <p className="mt-3 leading-7 text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <div
            className="relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white shadow-2xl sm:px-12"
            style={accentFor(0)}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.25),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(255,255,255,0.18),transparent_30%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-black sm:text-4xl">
                {t("ctaTitle")}
              </h2>
              <p className="mt-4 text-lg leading-8 text-white/85">
                {t("ctaDescription")}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-8 py-3 text-base font-black text-primary shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href="/auth/register"
                >
                  {t("ctaPrimary")}
                </Link>
                <Link
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/60 px-8 py-3 text-base font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href="/#paths"
                >
                  {t("ctaSecondary")}
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
