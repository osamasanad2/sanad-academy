"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { CourseModule } from "@/data/course-modules";
import {
  getPassedModulesCount,
  isFinalExamUnlocked,
  syncProgressFromServer,
  useCourseProgress,
} from "@/lib/course-progress";

export type DashboardCourseSummary = {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
  totalLessons: number;
  modules: CourseModule[];
};

type DashboardClientProps = {
  locale: string;
  courses: DashboardCourseSummary[];
};

function CourseProgressCard({
  course,
  locale,
}: {
  course: DashboardCourseSummary;
  locale: string;
}) {
  const ar = locale === "ar";
  const t = useTranslations("Dashboard");
  const tMod = useTranslations("CourseModules");
  const progress = useCourseProgress(course.slug);

  const passedModules = getPassedModulesCount(progress, course.modules);
  const totalModules = course.modules.length;
  const percent =
    totalModules > 0 ? Math.round((passedModules / totalModules) * 100) : 0;
  const finalUnlocked = isFinalExamUnlocked(progress, course.modules);
  const finalPassed = Boolean(progress.finalExam?.passed);
  const completedLessonsCount = progress.completedLessons.length;

  return (
    <article className="flex flex-col rounded-md border border-border bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-md bg-primary-soft px-2.5 py-1 font-mono text-xs font-bold text-primary">
          {course.code}
        </span>
        <span
          className={
            finalPassed
              ? "rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-bold text-success"
              : "text-xs font-bold text-primary"
          }
          dir="ltr"
        >
          {finalPassed ? `${progress.finalExam?.bestScore}% ★` : `${percent}%`}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-black text-foreground">
        {ar ? course.titleAr : course.titleEn}
      </h3>

      <p className="mt-1 text-xs font-semibold text-muted">
        {tMod("courseProgress", { passed: passedModules, total: totalModules })}
        {" · "}
        {ar
          ? `${completedLessonsCount} / ${course.totalLessons} درس`
          : `${completedLessonsCount} / ${course.totalLessons} lessons`}
      </p>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-strong">
        <div
          className={
            finalPassed
              ? "h-full rounded-full bg-success transition-all"
              : "h-full rounded-full bg-primary transition-all"
          }
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          className="inline-flex rounded-md border border-primary px-4 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
          href={`/courses/${course.slug}`}
        >
          {t("continue")}
        </Link>
        {finalUnlocked && (
          <Link
            className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:opacity-90"
            href={`/courses/${course.slug}/final-exam`}
          >
            {finalPassed ? tMod("retakeExam") : tMod("takeFinalExam")}
          </Link>
        )}
      </div>
    </article>
  );
}

function DashboardStatsAndCertificates({
  courses,
  locale,
}: DashboardClientProps) {
  const ar = locale === "ar";
  const t = useTranslations("Dashboard");

  // Hooks are called in a stable order over the fixed courses list.
  const htmlProgress = useCourseProgress(courses[0]?.slug ?? "html");
  const cssProgress = useCourseProgress(courses[1]?.slug ?? "css");
  const jsProgress = useCourseProgress(courses[2]?.slug ?? "javascript");
  const reactProgress = useCourseProgress(courses[3]?.slug ?? "react");
  const pythonProgress = useCourseProgress(courses[4]?.slug ?? "python");
  const angularProgress = useCourseProgress(courses[5]?.slug ?? "angular");
  const javaProgress = useCourseProgress(courses[6]?.slug ?? "java");
  const tsProgress = useCourseProgress(courses[7]?.slug ?? "typescript");
  const vueProgress = useCourseProgress(courses[8]?.slug ?? "vue");
  const nextjsProgress = useCourseProgress(courses[9]?.slug ?? "nextjs");
  const nodejsProgress = useCourseProgress(courses[10]?.slug ?? "nodejs");
  const djangoProgress = useCourseProgress(courses[11]?.slug ?? "django");
  const restOpenapiProgress = useCourseProgress(
    courses[12]?.slug ?? "rest-openapi",
  );
  const flutterProgress = useCourseProgress(courses[13]?.slug ?? "flutter");
  const reactNativeProgress = useCourseProgress(
    courses[14]?.slug ?? "react-native",
  );
  const gitGithubProgress = useCourseProgress(
    courses[15]?.slug ?? "git-github",
  );
  const cppProgress = useCourseProgress(courses[16]?.slug ?? "cpp");
  const csharpProgress = useCourseProgress(courses[17]?.slug ?? "csharp");
  const goProgress = useCourseProgress(courses[18]?.slug ?? "go");
  const rustProgress = useCourseProgress(courses[19]?.slug ?? "rust");
  const tauriProgress = useCourseProgress(courses[20]?.slug ?? "tauri");
  const phpProgress = useCourseProgress(courses[21]?.slug ?? "php");
  const laravelProgress = useCourseProgress(courses[22]?.slug ?? "laravel");
  const networkingProgress = useCourseProgress(
    courses[23]?.slug ?? "networking-fundamentals",
  );
  const linuxProgress = useCourseProgress(courses[24]?.slug ?? "linux");
  const cybersecurityProgress = useCourseProgress(
    courses[25]?.slug ?? "cybersecurity-foundations",
  );
  const ccnaProgress = useCourseProgress(courses[26]?.slug ?? "ccna");
  const sqlProgress = useCourseProgress(courses[27]?.slug ?? "sql");
  const webSecurityProgress = useCourseProgress(
    courses[28]?.slug ?? "web-security",
  );
  const computerScienceProgress = useCourseProgress(
    courses[29]?.slug ?? "computer-science-foundations",
  );
  const ethicalLabsProgress = useCourseProgress(
    courses[30]?.slug ?? "ethical-security-labs",
  );
  const socProgress = useCourseProgress(
    courses[31]?.slug ?? "soc-incident-response",
  );
  const cloudSecurityProgress = useCourseProgress(
    courses[32]?.slug ?? "cloud-security",
  );
  const ccnpProgress = useCourseProgress(courses[33]?.slug ?? "ccnp");
  const databaseProgress = useCourseProgress(
    courses[34]?.slug ?? "database-fundamentals",
  );
  const postgresqlProgress = useCourseProgress(
    courses[35]?.slug ?? "postgresql",
  );
  const computationalThinkingProgress = useCourseProgress(
    courses[36]?.slug ?? "computational-thinking",
  );
  const algorithmsProgress = useCourseProgress(
    courses[37]?.slug ?? "algorithms",
  );
  const dataStructuresProgress = useCourseProgress(
    courses[38]?.slug ?? "data-structures",
  );
  const discreteMathProgress = useCourseProgress(
    courses[39]?.slug ?? "discrete-math",
  );
  const linearAlgebraProgress = useCourseProgress(
    courses[40]?.slug ?? "linear-algebra",
  );
  const operatingSystemsProgress = useCourseProgress(
    courses[41]?.slug ?? "operating-systems",
  );
  const cryptographyProgress = useCourseProgress(
    courses[42]?.slug ?? "cryptography",
  );
  const mongodbProgress = useCourseProgress(courses[43]?.slug ?? "mongodb");
  const dataAnalysisProgress = useCourseProgress(
    courses[44]?.slug ?? "data-analysis",
  );
  const dataVisualizationProgress = useCourseProgress(
    courses[45]?.slug ?? "data-visualization",
  );
  const machineLearningProgress = useCourseProgress(
    courses[46]?.slug ?? "machine-learning",
  );
  const deepLearningProgress = useCourseProgress(
    courses[47]?.slug ?? "deep-learning",
  );
  const generativeAiProgress = useCourseProgress(
    courses[48]?.slug ?? "generative-ai",
  );
  const nlpProgress = useCourseProgress(
    courses[49]?.slug ?? "natural-language-processing",
  );
  const computerVisionProgress = useCourseProgress(
    courses[50]?.slug ?? "computer-vision",
  );
  const mlopsProgress = useCourseProgress(courses[51]?.slug ?? "mlops");
  const cloudProgress = useCourseProgress(
    courses[52]?.slug ?? "cloud-fundamentals",
  );
  const awsProgress = useCourseProgress(courses[53]?.slug ?? "aws");
  const azureProgress = useCourseProgress(courses[54]?.slug ?? "azure");
  const dockerProgress = useCourseProgress(courses[55]?.slug ?? "docker");
  const cicdProgress = useCourseProgress(courses[56]?.slug ?? "ci-cd");
  const kubernetesProgress = useCourseProgress(
    courses[57]?.slug ?? "kubernetes",
  );
  const terraformProgress = useCourseProgress(courses[58]?.slug ?? "terraform");
  const agileProgress = useCourseProgress(courses[59]?.slug ?? "agile");
  const softwareTestingProgress = useCourseProgress(
    courses[60]?.slug ?? "software-testing",
  );
  const testAutomationProgress = useCourseProgress(
    courses[61]?.slug ?? "test-automation",
  );
  const androidKotlinProgress = useCourseProgress(
    courses[62]?.slug ?? "android-kotlin",
  );
  const iosSwiftProgress = useCourseProgress(courses[63]?.slug ?? "ios-swift");
  const compilersProgress = useCourseProgress(courses[64]?.slug ?? "compilers");
  const softwareEngineeringProgress = useCourseProgress(
    courses[65]?.slug ?? "software-engineering",
  );
  const uiUxProgress = useCourseProgress(courses[66]?.slug ?? "ui-ux-design");
  const computerArchitectureProgress = useCourseProgress(
    courses[67]?.slug ?? "computer-architecture",
  );
  const logicProgress = useCourseProgress(courses[68]?.slug ?? "logic");
  const probabilityProgress = useCourseProgress(
    courses[69]?.slug ?? "probability-statistics",
  );
  const calculusProgress = useCourseProgress(courses[70]?.slug ?? "calculus");
  const dataScienceProgress = useCourseProgress(
    courses[71]?.slug ?? "data-science",
  );
  const businessIntelligenceProgress = useCourseProgress(
    courses[72]?.slug ?? "business-intelligence",
  );
  const dataEngineeringProgress = useCourseProgress(
    courses[73]?.slug ?? "data-engineering",
  );
  const googleCloudProgress = useCourseProgress(
    courses[74]?.slug ?? "google-cloud",
  );
  const sreProgress = useCourseProgress(
    courses[75]?.slug ?? "site-reliability-engineering",
  );
  const oopProgress = useCourseProgress(
    courses[76]?.slug ?? "object-oriented-programming",
  );
  const designPatternsProgress = useCourseProgress(
    courses[77]?.slug ?? "design-patterns",
  );
  const softwareArchitectureProgress = useCourseProgress(
    courses[78]?.slug ?? "software-architecture",
  );
  const systemDesignProgress = useCourseProgress(
    courses[79]?.slug ?? "system-design",
  );
  const tableauProgress = useCourseProgress(courses[80]?.slug ?? "tableau");
  const powerBiProgress = useCourseProgress(courses[81]?.slug ?? "power-bi");
  const aiFundamentalsProgress = useCourseProgress(
    courses[82]?.slug ?? "ai-fundamentals",
  );
  const nestjsProgress = useCourseProgress(courses[83]?.slug ?? "nestjs");
  const windowsSecurityProgress = useCourseProgress("windows-security");
  const dartProgress = useCourseProgress(courses[86]?.slug ?? "dart");
  const graphqlProgress = useCourseProgress(courses[87]?.slug ?? "graphql");
  const mathFoundationsProgress = useCourseProgress(
    courses[88]?.slug ?? "math-foundations",
  );
  const networkSecurityProgress = useCourseProgress(
    courses[89]?.slug ?? "network-security",
  );
  const ansibleProgress = useCourseProgress(courses[90]?.slug ?? "ansible");
  const tailwindProgress = useCourseProgress(
    courses[91]?.slug ?? "tailwind-css",
  );
  const cProgrammingProgress = useCourseProgress(
    courses[92]?.slug ?? "c-programming",
  );
  const excelDataAnalysisProgress = useCourseProgress(
    courses[93]?.slug ?? "excel-data-analysis",
  );
  const iamProgress = useCourseProgress(
    courses[94]?.slug ?? "identity-access-management",
  );
  const assemblyProgress = useCourseProgress(
    courses[95]?.slug ?? "assembly-fundamentals",
  );
  const observabilityProgress = useCourseProgress(
    courses[96]?.slug ?? "observability",
  );
  const progressList = [
    htmlProgress,
    cssProgress,
    jsProgress,
    reactProgress,
    pythonProgress,
    angularProgress,
    javaProgress,
    tsProgress,
    vueProgress,
    nextjsProgress,
    nodejsProgress,
    djangoProgress,
    restOpenapiProgress,
    flutterProgress,
    reactNativeProgress,
    gitGithubProgress,
    cppProgress,
    csharpProgress,
    goProgress,
    rustProgress,
    tauriProgress,
    phpProgress,
    laravelProgress,
    networkingProgress,
    linuxProgress,
    cybersecurityProgress,
    ccnaProgress,
    sqlProgress,
    webSecurityProgress,
    computerScienceProgress,
    ethicalLabsProgress,
    socProgress,
    cloudSecurityProgress,
    ccnpProgress,
    databaseProgress,
    postgresqlProgress,
    computationalThinkingProgress,
    algorithmsProgress,
    dataStructuresProgress,
    discreteMathProgress,
    linearAlgebraProgress,
    operatingSystemsProgress,
    cryptographyProgress,
    mongodbProgress,
    dataAnalysisProgress,
    dataVisualizationProgress,
    machineLearningProgress,
    deepLearningProgress,
    generativeAiProgress,
    nlpProgress,
    computerVisionProgress,
    mlopsProgress,
    cloudProgress,
    awsProgress,
    azureProgress,
    dockerProgress,
    cicdProgress,
    kubernetesProgress,
    terraformProgress,
    agileProgress,
    softwareTestingProgress,
    testAutomationProgress,
    androidKotlinProgress,
    iosSwiftProgress,
    compilersProgress,
    softwareEngineeringProgress,
    uiUxProgress,
    computerArchitectureProgress,
    logicProgress,
    probabilityProgress,
    calculusProgress,
    dataScienceProgress,
    businessIntelligenceProgress,
    dataEngineeringProgress,
    googleCloudProgress,
    sreProgress,
    oopProgress,
    designPatternsProgress,
    softwareArchitectureProgress,
    systemDesignProgress,
    tableauProgress,
    powerBiProgress,
    aiFundamentalsProgress,
    nestjsProgress,
    windowsSecurityProgress,
    dartProgress,
    graphqlProgress,
    mathFoundationsProgress,
    networkSecurityProgress,
    ansibleProgress,
    tailwindProgress,
    cProgrammingProgress,
    excelDataAnalysisProgress,
    iamProgress,
    assemblyProgress,
    observabilityProgress,
  ];

  let completedLessons = 0;
  let passedModules = 0;
  let totalModules = 0;
  const scores: number[] = [];
  const earnedCertificates: {
    code: string;
    title: string;
    score: number;
    slug: string;
  }[] = [];

  courses.forEach((course, idx) => {
    const p = progressList[idx];
    if (!p) return;
    completedLessons += p.completedLessons.length;
    totalModules += course.modules.length;
    passedModules += getPassedModulesCount(p, course.modules);

    for (const exam of Object.values(p.moduleExams)) {
      if (exam.attempts > 0) scores.push(exam.bestScore);
    }
    if (p.finalExam && p.finalExam.attempts > 0) {
      scores.push(p.finalExam.bestScore);
    }
    if (p.finalExam?.passed) {
      earnedCertificates.push({
        code: course.code,
        title: ar ? course.titleAr : course.titleEn,
        score: p.finalExam.bestScore,
        slug: course.slug,
      });
    }
  });

  const avgGrade =
    scores.length > 0
      ? `${Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length)}%`
      : "—";

  return (
    <>
      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <article className="rounded-md border border-border bg-surface p-5">
          <p className="text-sm text-muted">{t("completedLessons")}</p>
          <p className="mt-2 text-3xl font-black text-foreground" dir="ltr">
            {completedLessons}
          </p>
        </article>
        <article className="rounded-md border border-border bg-surface p-5">
          <p className="text-sm text-muted">
            {ar ? "الوحدات المجتازة" : "Passed modules"}
          </p>
          <p className="mt-2 text-3xl font-black text-foreground" dir="ltr">
            {passedModules}{" "}
            <span className="text-sm font-bold text-muted">
              / {totalModules}
            </span>
          </p>
        </article>
        <article className="rounded-md border border-border bg-surface p-5">
          <p className="text-sm text-muted">{t("averageGrade")}</p>
          <p className="mt-2 text-3xl font-black text-foreground" dir="ltr">
            {avgGrade}
          </p>
        </article>
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-primary">{t("active")}</p>
            <h2 className="mt-1 text-2xl font-black text-foreground">
              {t("learningPlan")}
            </h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <CourseProgressCard
              course={course}
              key={course.slug}
              locale={locale}
            />
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-[1fr_20rem]">
        <article className="rounded-md border border-border bg-surface p-5">
          <p className="text-sm font-bold text-primary">{t("thisWeek")}</p>
          <div className="mt-4 grid gap-3">
            {[t("taskOne"), t("taskTwo"), t("taskThree")].map((task) => (
              <div
                className="flex items-center justify-between gap-3 rounded-md bg-surface-soft px-4 py-3"
                key={task}
              >
                <span className="text-sm font-bold text-foreground">
                  {task}
                </span>
                <span className="size-5 shrink-0 rounded-full border-2 border-primary/40" />
              </div>
            ))}
          </div>
        </article>

        <aside className="rounded-md border border-accent/30 bg-accent-soft p-5">
          <p className="text-sm font-bold text-foreground">
            {t("certificate")}
          </p>
          {earnedCertificates.length > 0 ? (
            <div className="mt-3 grid gap-2.5">
              {earnedCertificates.map((cert) => (
                <Link
                  className="block rounded-md border border-success/40 bg-surface p-3 hover:border-success"
                  href={`/courses/${cert.slug}/certificate`}
                  key={cert.slug}
                >
                  <p className="font-mono text-xs font-bold text-success">
                    {cert.code} · {cert.score}% ★
                  </p>
                  <p className="mt-1 text-sm font-black text-foreground">
                    {cert.title}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm leading-7 text-foreground-subtle">
              {t("certificateHint")}
            </p>
          )}
        </aside>
      </section>
    </>
  );
}

export function DashboardClient({ locale, courses }: DashboardClientProps) {
  useEffect(() => {
    void syncProgressFromServer();
  }, []);

  return <DashboardStatsAndCertificates courses={courses} locale={locale} />;
}
