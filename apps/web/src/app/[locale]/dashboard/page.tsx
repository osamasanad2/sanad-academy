import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import {
  DashboardClient,
  type DashboardCourseSummary,
} from "@/components/dashboard/dashboard-client";
import { courseCatalog } from "@/data/course-catalog";
import {
  getCourseLessonsSummary,
  getCourseModules,
} from "@/data/course-modules";

export default async function DashboardPage() {
  const locale = await getLocale();
  const t = await getTranslations("Dashboard");

  const coreSlugs = [
    "html",
    "css",
    "javascript",
    "react",
    "python",
    "angular",
    "java",
    "typescript",
    "vue",
    "nextjs",
    "nodejs",
    "django",
    "rest-openapi",
    "flutter",
    "react-native",
    "git-github",
    "cpp",
    "csharp",
    "go",
    "rust",
    "tauri",
    "php",
    "laravel",
    "networking-fundamentals",
    "linux",
    "cybersecurity-foundations",
    "ccna",
    "sql",
    "web-security",
    "computer-science-foundations",
    "ethical-security-labs",
    "soc-incident-response",
    "cloud-security",
    "ccnp",
    "database-fundamentals",
    "postgresql",
    "computational-thinking",
    "algorithms",
    "data-structures",
    "discrete-math",
    "linear-algebra",
    "operating-systems",
    "cryptography",
    "mongodb",
    "data-analysis",
    "data-visualization",
    "machine-learning",
    "deep-learning",
    "generative-ai",
    "natural-language-processing",
    "computer-vision",
    "mlops",
    "cloud-fundamentals",
    "aws",
    "azure",
    "docker",
    "ci-cd",
    "kubernetes",
    "terraform",
    "agile",
    "software-testing",
    "test-automation",
    "android-kotlin",
    "ios-swift",
    "compilers",
    "software-engineering",
    "ui-ux-design",
    "computer-architecture",
    "logic",
    "probability-statistics",
    "calculus",
    "data-science",
    "business-intelligence",
    "data-engineering",
    "google-cloud",
    "site-reliability-engineering",
    "object-oriented-programming",
    "design-patterns",
    "software-architecture",
    "system-design",
    "tableau",
    "power-bi",
    "ai-fundamentals",
    "nestjs",
    "windows-security",
    "web-performance",
    "dart",
    "graphql",
    "math-foundations",
    "network-security",
    "ansible",
    "tailwind-css",
    "c-programming",
    "excel-data-analysis",
    "identity-access-management",
    "assembly-fundamentals",
    "observability",
  ] as const;
  const courses: DashboardCourseSummary[] = coreSlugs.map((slug) => {
    const modules = getCourseModules(slug);
    const lessons = getCourseLessonsSummary(slug);

    if (slug === "html") {
      return {
        slug: "html",
        code: "HTML",
        titleAr: "تعلم HTML",
        titleEn: "Learn HTML",
        totalLessons: lessons.length,
        modules,
      };
    }

    const meta = courseCatalog.find((item) => item.slug === slug);
    return {
      slug,
      code: meta?.code ?? slug.toUpperCase(),
      titleAr: meta?.titleAr ?? slug,
      titleEn: meta?.titleEn ?? slug,
      totalLessons: lessons.length,
      modules,
    };
  });

  return (
    <div className="bg-background py-10 sm:py-14">
      <Container>
        <header className="rounded-md border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-bold text-primary">
            {t("welcomeEyebrow")}
          </p>
          <h1 className="mt-2 text-3xl font-black text-foreground sm:text-4xl">
            {t("title")}
          </h1>
        </header>

        <DashboardClient courses={courses} locale={locale} />
      </Container>
    </div>
  );
}
