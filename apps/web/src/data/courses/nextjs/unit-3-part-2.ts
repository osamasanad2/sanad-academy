import type { CourseLesson } from "@/data/course-types";

export const nextjsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "nextjs-monorepo-pnpm-architecture",
    titleAr: "هيكلة Next.js داخل Monorepo بـ `pnpm` وعقود OpenAPI",
    titleEn: "Next.js in a `pnpm` monorepo with OpenAPI contracts",
    summaryAr:
      "تصميم معمارية Monorepo احترافية لتطبيق Next.js 15/16 App Router باستخدام `pnpm-workspace.yaml` وخيار `transpilePackages`، ومشاركة أنواع TypeScript DTOs المولَّدة تلقائيًا من عقد OpenAPI أولًا (Contract-First) مع خادم خلفي منفصل مثل Django REST، مع فرض حدود استيراد صارمة عبر `exports` و`server-only` لمنع تسرب أسرار الخادم، وتسريع خطوط التكامل المستمر (CI) عبر التخزين المؤقت وبناء الحزم المتأثرة فقط.",
    summaryEn:
      "Architecting a production Next.js 15/16 App Router application inside a `pnpm` monorepo using `pnpm-workspace.yaml` and `transpilePackages`, sharing contract-first OpenAPI TypeScript DTOs with a separate Django/REST backend, enforcing strict package boundaries via `exports` and `server-only` to prevent secret leakage, and accelerating CI pipelines with content-addressable store caching and filtered workspace execution.",
    duration: "110 دقيقة",
    source:
      "https://nextjs.org/docs/app/api-reference/config/next-config-js/transpilePackages",
    prerequisitesAr: [
      "إتقان بنية Next.js 15/16 App Router والتمييز الصارم بين مكوّنات الخادم (RSC) ومكوّنات العميل (`\"use client\"`).",
      "فهم أساسيات `package.json` وTypeScript في الوضع الصارم (`strict: true`) وعمليات `fetch` المكتوبة بالأنواع.",
      "معرفة مبدئية بعقود REST وOpenAPI وتنسيق YAML وبناء خطوط التكامل المستمر (CI).",
    ],
    prerequisitesEn: [
      "Fluency with the Next.js 15/16 App Router and the strict boundary between Server Components and Client Components (`\"use client\"`).",
      "Solid grasp of `package.json`, strict TypeScript (`strict: true`), and typed `fetch` wrappers.",
      "Foundational familiarity with REST APIs, OpenAPI YAML specifications, and CI pipelines.",
    ],
    objectivesAr: [
      "إعداد مساحة عمل `pnpm` منظمة (`apps/*` و`packages/*`) وربط الحزم الداخلية بتطبيق Next.js باستخدام بروتوكول `workspace:*` وخيار `transpilePackages`.",
      "تبني منهجية «العقد أولًا» (Contract-First) لتوليد أنواع TypeScript DTOs من مواصفة OpenAPI مشتركة بين Next.js وخادم Django/REST منفصل وكشف أي انحراف (Schema Drift) في CI.",
      "فرض حدود معمارية صارمة عبر حقل `exports` وحزمة `server-only` لمنع استيراد الشيفرة الخادمية أو أسرار البيئة داخل الحزم المشتركة أو حزم المتصفح.",
      "تهيئة التخزين المؤقت في CI لكل من مخزن `pnpm` و`.next/cache` مع تنفيذ أوامر الفحص والبناء للحزم المتأثرة فقط.",
    ],
    objectivesEn: [
      "Structure a `pnpm` workspace (`apps/*`, `packages/*`) and link internal workspace packages into Next.js via `workspace:*` and `transpilePackages`.",
      "Implement a contract-first OpenAPI workflow that generates TypeScript DTOs shared between Next.js and a separate Django/REST backend while detecting schema drift in CI.",
      "Enforce hard workspace boundaries with `package.json` `exports` and `server-only` so backend secrets and server modules never leak into shared or client bundles.",
      "Configure CI caching for the `pnpm` store and `.next/cache` alongside filtered workspace lint, type-check, and build commands.",
    ],
    explanationAr: [
      "عندما تنمو المنصة التعليمية لتضم تطبيق ويب بـ Next.js وخدمة خلفية مستقلة بـ Django ووثائق OpenAPI ومكتبات واجهة ومكونات مساعدة، يؤدي فصلها في مستودعات متفرقة إلى معضلة مزمنة تُعرف بـ **انحراف العقود (Contract Drift)**؛ حيث يعدّل فريق الخادم الخلفي حقلًا في استجابة JSON بينما يستمر تطبيق الويب في قراءة الاسم القديم حتى يتعطل الإنتاج. يحل نمط **المستودع الأحادي (Monorepo)** المُدار بواسطة `pnpm` هذه المشكلة عبر جمع التطبيقات (`apps/`) والحزم المشتركة (`packages/`) وعقد API (`docs/api-contract/`) تحت سجل التزامات (Git history) واحد وقفل تبعيات حتمي واحد (`pnpm-lock.yaml`).",
      "يتميّز `pnpm` عن مديري الحزم التقليديين بمخزن معنون بالمحتوى (Content-Addressable Store) وهيكل `node_modules` صارم يمنع **التبعيات الشبحية (Phantom Dependencies)**—أي أنه لا يسمح لتطبيق `apps/web` باستيراد مكتبة لم تُصرَّح بوضوح في ملف `package.json` الخاص به. ولأن الحزم الداخلية مثل `@sanad/api-contract` و`@sanad/ui` غالبًا ما تُكتب مباشرةً بـ TypeScript دون خطوة تجميع مسبقة، يوفّر Next.js خيار `transpilePackages` في `next.config.ts` لترجمة تلك الحزم ودمجها ضمن مسار البناء بسلاسة.",
      "أما الجسر الذهبي بين Next.js وخادم خلفي بلغة مختلفة مثل Python/Django فهو **عقد OpenAPI**؛ فبدلًا من نسخ الواجهات يدويًا بين اللغتين، يصبح ملف `openapi.yaml` هو المصدر الوحيد للحقيقة (Single Source of Truth). تُولَّد منه أنواع TypeScript آليًا داخل حزمة `@sanad/api-contract` (بحيث لا تحتوي إلا على أنواع DTOs ومخططات المسارات دون أي منطق خادمي أو أسرار)، بينما يختبر الخادم الخلفي مطابقة استجاباته للعقد نفسه.",
      "ولكي لا يتحول الـ Monorepo إلى «كرة متشابكة من الاعتماديات»، يجب وضع حدود صارمة على مستوى الحزم: لا استيراد بمسارات نسبية طويلة تتخطى جذر الحزمة (`../../../packages/...`)، بل استيراد حصري عبر أسماء الحزم المعلنة في `exports`، مع عزل طبقة الوصول الخادمي داخل `apps/web` بحزمة `server-only`، وتسريع خطوط CI بتخزين مستودع `pnpm` و`.next/cache` واستخدام الفلاتر المستهدفة (`pnpm --filter`) لبناء الحزم المتأثرة فقط.",
    ],
    explanationEn: [
      "As a learning platform grows to include a Next.js web application, an independent Django/REST backend, OpenAPI specifications, and shared UI primitives, splitting them across separate repositories invites **contract drift**: backend endpoints evolve while frontend TypeScript interfaces silently lag behind until runtime failures appear in production. A **`pnpm` Monorepo** resolves this by co-locating applications (`apps/`), internal packages (`packages/`), and API contracts (`docs/api-contract/`) under a single atomic Git history and one deterministic `pnpm-lock.yaml`.",
      "`pnpm` stands out for its content-addressable global store and strict, non-flat `node_modules` layout that eliminates **phantom dependencies**—meaning `apps/web` cannot accidentally import a package unless it is explicitly declared in `apps/web/package.json`. Because internal packages such as `@sanad/api-contract` and `@sanad/ui` are often authored directly in TypeScript without a separate pre-publish build step, Next.js provides `transpilePackages` in `next.config.ts` so SWC/Turbopack compiles them cleanly as part of the app build.",
      "When the backend runs on a different runtime such as Python/Django, the **OpenAPI specification** becomes the cross-language bridge. Instead of hand-maintaining duplicate TypeScript types, `docs/api-contract/openapi.yaml` serves as the single source of truth: a generator emits pure TypeScript DTOs into `@sanad/api-contract` (types only—zero secrets or server credentials), while backend tests validate responses against that exact schema.",
      "Without explicit architectural guardrails, however, a monorepo quickly degrades into a tangled monolith. Enforcing `package.json` `exports` maps, forbidding deep relative cross-workspace imports, guarding server helpers with `server-only`, and combining `pnpm` store caching with `.next/cache` and filtered workspace commands (`pnpm --filter`) keeps both runtime security and CI latency tightly controlled.",
    ],
    sections: [
      {
        title: {
          ar: "إعداد `pnpm-workspace.yaml` وخيار `transpilePackages` و`outputFileTracingRoot`",
          en: "Configuring `pnpm-workspace.yaml`, `transpilePackages`, and `outputFileTracingRoot`",
        },
        paragraphs: {
          ar: [
            "يبدأ الـ Monorepo بملف `pnpm-workspace.yaml` في جذر المستودع لتعريف مجلدات التطبيقات (`apps/*`) والحزم المشتركة (`packages/*`). داخل `apps/web/package.json` نُشير إلى الحزم الداخلية عبر البروتوكول `\"workspace:*\"` حتى يربطها `pnpm` محليًا دون نشرها على npm، مع ضمان التطابق الفوري أثناء التطوير.",
            "عند تجميع تطبيق Next.js، يفترض المجمّع افتراضيًا أن الحزم داخل `node_modules` مترجمة مسبقًا إلى JavaScript؛ لذا ندرج أسماء حزمنا الداخلية المكتوبة بـ TypeScript داخل `transpilePackages` في `next.config.ts`. كما نضبط `outputFileTracingRoot` ليشير إلى جذر الـ Monorepo حتى يتتبع Next.js ملفات الحزم المشتركة بدقة عند بناء حزم النشر المستقلة (`standalone`).",
          ],
          en: [
            "A `pnpm` monorepo starts with `pnpm-workspace.yaml` at the repository root declaring workspace globs (`apps/*` and `packages/*`). Inside `apps/web/package.json`, internal dependencies use the `\"workspace:*\"` protocol so `pnpm` links them directly from the repository without publishing to a registry.",
            "By default, Next.js assumes dependencies resolved through `node_modules` are already compiled to JavaScript. Listing internal TypeScript packages in `transpilePackages` inside `next.config.ts` instructs Next.js to compile them automatically, while setting `outputFileTracingRoot` to the monorepo root ensures file tracing captures shared workspace packages during production builds.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Repository layout & pnpm-workspace.yaml reference:
// pnpm-workspace.yaml:
//   packages:
//     - "apps/*"
//     - "packages/*"
//
// sanad-academy/
// ├── pnpm-workspace.yaml
// ├── pnpm-lock.yaml
// ├── docs/api-contract/openapi.yaml
// ├── apps/
// │   ├── web/                -> @sanad/web (Next.js 15/16 App Router)
// │   └── api/                -> Django / REST backend (Python)
// └── packages/
//     ├── api-contract/       -> @sanad/api-contract (Generated OpenAPI TS types)
//     └── ui/                 -> @sanad/ui (Shared RTL/LTR UI primitives)

// apps/web/next.config.ts
import path from "node:path";
import type { NextConfig } from "next";

const monorepoRoot = path.resolve(process.cwd(), "../..");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@sanad/api-contract", "@sanad/ui"],
  outputFileTracingRoot: monorepoRoot,
  typedRoutes: true,
};

export default nextConfig;`,
          explanation: {
            ar: "يُخبر `transpilePackages` محرك بناء Next.js بترجمة حزم `@sanad/api-contract` و`@sanad/ui` المكتوبة بـ TypeScript مباشرةً، بينما يضمن `outputFileTracingRoot` تضمين تبعيات الجذر عند تتبع ملفات الإنتاج.",
            en: "`transpilePackages` tells Next.js to compile the internal TypeScript packages `@sanad/api-contract` and `@sanad/ui`, while `outputFileTracingRoot` anchors production dependency tracing at the monorepo root.",
          },
          expectedOutput:
            "`pnpm --filter @sanad/web build` compiles both `@sanad/api-contract` and `@sanad/ui` without a separate build step and traces workspace dependencies from the repository root.",
        },
        table: {
          title: {
            ar: "مقارنة استراتيجيات مشاركة الشيفرة داخل Monorepo مع Next.js",
            en: "Comparing internal code-sharing strategies in a Next.js monorepo",
          },
          headers: {
            ar: ["الاستراتيجية", "سرعة التطوير (HMR)", "صرامة الحدود", "مناسبة لـ"],
            en: ["Strategy", "Dev Speed (HMR)", "Boundary Strictness", "Best Fit"],
          },
          rows: [
            {
              cellsAr: [
                "حزمة `workspace:*` + `transpilePackages`",
                "فورية بدون خطوة بناء مسبقة",
                "عالية عبر `package.json` `exports`",
                "أنواع OpenAPI ومكوّنات UI الداخلية داخل المستودع نفسه",
              ],
              cellsEn: [
                "`workspace:*` + `transpilePackages` (JIT package)",
                "Instant HMR with no pre-build step",
                "High when paired with `package.json` `exports`",
                "Internal OpenAPI DTOs and shared UI packages in the same repo",
              ],
            },
            {
              cellsAr: [
                "حزمة مجمَّعة مسبقًا (`dist/` + `tsc`/`tsup`)",
                "تحتاج إعادة بناء أو watch mode",
                "عالية جدًا (عقود نشر خارجية)",
                "حزم تُنشر أيضًا خارج المستودع إلى npm",
              ],
              cellsEn: [
                "Pre-compiled package (`dist/` via `tsc`/`tsup`)",
                "Requires build step or background watch mode",
                "Very high (ready for external publishing)",
                "Libraries also published externally to npm",
              ],
            },
            {
              cellsAr: [
                "استيراد نسبي مباشر (`../../../packages/...`)",
                "سريع ظاهريًا لكنه هش",
                "منعدمة (يكسر العزل ويتجاوز `exports`)",
                "غير موصى به أبدًا في الإنتاج",
              ],
              cellsEn: [
                "Direct relative imports (`../../../packages/...`)",
                "Seemingly fast but fragile",
                "None (bypasses `exports` and breaks encapsulation)",
                "Never recommended in production monorepos",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "منهجية العقد أولًا (Contract-First): توليد OpenAPI DTOs ومشاركتها مع Django/REST",
          en: "Contract-first OpenAPI DTO generation shared with a separate Django/REST backend",
        },
        paragraphs: {
          ar: [
            "في المعماريات ثنائية اللغات (Next.js بـ TypeScript مع Django بـ Python)، لا يمكن مشاركة نماذج قاعدة البيانات مباشرةً. لذلك يُعرَّف عقد HTTP بالكامل في `docs/api-contract/openapi.yaml`، ثم تُشغَّل أداة توليد مثل `openapi-typescript` لإنتاج ملف `packages/api-contract/src/generated/schema.d.ts` يحتوي على المسارات والطلبات والاستجابات وأكواد الأخطاء بدقة كاملة.",
            "يستورد تطبيق Next.js هذه الأنواع فقط عبر `@sanad/api-contract` لبناء عميل `fetch` مكتوب بالأنواع (Typed Client). إذا غيّر فريق Django اسم حقل مثل `pass_threshold_percent` في العقد وأعاد التوليد، يكشف `pnpm type-check` فورًا كل مكوّن في Next.js تأثر بالتغيير قبل دمج طلب السحب (PR)، ما يلغي فئة كاملة من أعطال التكامل الصامتة.",
          ],
          en: [
            "In polyglot stacks (a TypeScript Next.js frontend paired with a Python/Django backend), ORM models cannot be imported directly across runtimes. Instead, `docs/api-contract/openapi.yaml` defines every endpoint, payload, and error envelope, and a generator such as `openapi-typescript` emits `packages/api-contract/src/generated/schema.d.ts` into `@sanad/api-contract`.",
            "Next.js consumes those generated DTOs through a lightweight typed `fetch` helper. Whenever the Django team renames a field such as `pass_threshold_percent` in the contract and regenerates types, `pnpm type-check` immediately flags every affected component before a pull request merges—eliminating silent frontend/backend drift.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// packages/api-contract/src/index.ts
// Generated from docs/api-contract/openapi.yaml (never hand-edit generated files)

export interface CourseProgressDTO {
  readonly courseSlug: string;
  readonly completedLessons: number;
  readonly totalLessons: number;
  readonly passThresholdPercent: 60;
  readonly unlockedUnitCount: number;
}

export interface ApiPaths {
  "/api/v1/courses/{slug}/progress": {
    get: {
      params: { slug: string };
      responses: {
        200: CourseProgressDTO;
        401: { detail: string };
        404: { detail: string };
      };
    };
  };
}

export type GetResponse200<P extends keyof ApiPaths> =
  ApiPaths[P]["get"]["responses"][200];

// apps/web/src/lib/contract-client.ts
import type { ApiPaths, GetResponse200 } from "@sanad/api-contract";

export async function fetchContractGet<P extends keyof ApiPaths>(
  baseUrl: string,
  path: P,
  resolvedPath: string,
  headers?: HeadersInit,
): Promise<GetResponse200<P>> {
  const response = await fetch(\`\${baseUrl}\${resolvedPath}\`, {
    method: "GET",
    headers: { Accept: "application/json", ...headers },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(\`API contract request failed (\${path}): HTTP \${response.status}\`);
  }

  return (await response.json()) as GetResponse200<P>;
}`,
          explanation: {
            ar: "يصدّر `@sanad/api-contract` أنواع DTOs ومسارات OpenAPI فقط دون أي شيفرة تعتمد على متغيرات البيئة أو خادم محدد، بينما يستهلك `fetchContractGet` في `apps/web` تلك الأنواع لضمان تطابق المسار ونوع الاستجابة عند وقت الترجمة.",
            en: "`@sanad/api-contract` exports pure generated DTO and path types with zero runtime secrets, and `fetchContractGet` inside `apps/web` enforces compile-time response alignment against the OpenAPI contract.",
          },
          expectedOutput:
            "TypeScript infers `CourseProgressDTO` automatically for `fetchContractGet(baseUrl, \"/api/v1/courses/{slug}/progress\", \"/api/v1/courses/nextjs/progress\")`, and fails compilation if the OpenAPI schema changes a property name.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "فحص انحراف العقد آليًا داخل CI",
            en: "Detect OpenAPI schema drift automatically in CI",
          },
          body: {
            ar: "أضف خطوة في CI تُعيد تشغيل سكربت التوليد (`pnpm --filter @sanad/api-contract generate`) ثم تنفّذ `git diff --exit-code packages/api-contract`. إذا عدّل مطوّر ملف `openapi.yaml` ونسي تحديث أنواع TypeScript المولَّدة، يفشل البناء فورًا برسالة واضحة.",
            en: "Run `pnpm --filter @sanad/api-contract generate && git diff --exit-code packages/api-contract` in CI. If anyone edits `openapi.yaml` without regenerating TypeScript types, CI fails immediately before merge.",
          },
        },
      },
      {
        title: {
          ar: "الحدود الصارمة بين الحزم (`exports` و`server-only`) ومنع تسرب الأسرار",
          en: "Strict workspace boundaries (`exports`, `server-only`) and preventing secret leakage",
        },
        paragraphs: {
          ar: [
            "أكبر خطر أمني ومعماري في المستودعات الأحادية هو **تسرّب التبعيات عبر الحدود**: كأن يضع مطوّر أداة اتصال بقاعدة البيانات أو مفتاح API داخلي داخل حزمة مشتركة، ثم يستورد مكوّن عميل (`\"use client\"`) دالة مساعدة بريئة من ملف `index.ts` نفسه فيُضمّن المجمّع الشيفرة الخادمية أو يفشل البناء.",
            "للوقاية الجذرية نطبّق ثلاث طبقات حماية متكاملة: أولًا، تعريف حقل `exports` صريح في `package.json` لكل حزمة مشتركة لمنع استيراد الملفات الداخلية؛ ثانيًا، إبقاء الحزم المشتركة مثل `@sanad/api-contract` و`@sanad/ui` خالية تمامًا من الأسرار ومتغيرات البيئة الخادمية؛ ثالثًا، وسم كل ملف يقرأ `process.env` السري داخل `apps/web` بالسطر `import \"server-only\"` حتى يُوقف Next.js البناء فورًا إذا حاول أي مكوّن عميل استيراده.",
          ],
          en: [
            "The biggest architectural and security hazard in a monorepo is **boundary bleed**: placing server-only config or internal backend credentials inside a shared package barrel (`index.ts`), where a `\"use client\"` component accidentally imports a sibling helper and pulls sensitive logic into browser bundles.",
            "Prevent this with three layered controls: (1) declare explicit `package.json` `exports` maps so internal files cannot be deep-imported; (2) keep shared packages (`@sanad/api-contract`, `@sanad/ui`) 100% pure and free of secrets or `process.env` reads; and (3) mark every server-side API adapter inside `apps/web` with `import \"server-only\"` so Next.js aborts the build if any Client Component attempts to import it.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// packages/api-contract/package.json (exports boundary reference):
// {
//   "name": "@sanad/api-contract",
//   "private": true,
//   "exports": {
//     ".": { "types": "./src/index.ts", "default": "./src/index.ts" }
//   }
// }

// apps/web/src/server/api/progress.ts
import "server-only";
import { cookies } from "next/headers";
import type { CourseProgressDTO } from "@sanad/api-contract";
import { fetchContractGet } from "@/lib/contract-client";

function getInternalApiBaseUrl(): string {
  // Server-only internal network address (NEVER prefixed with NEXT_PUBLIC_)
  const url = process.env.INTERNAL_API_BASE_URL;
  if (!url) {
    throw new Error("Missing INTERNAL_API_BASE_URL in server runtime");
  }
  return url;
}

export async function getServerCourseProgress(
  slug: string,
): Promise<CourseProgressDTO> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("sanad_session")?.value;

  return fetchContractGet(
    getInternalApiBaseUrl(),
    "/api/v1/courses/{slug}/progress",
    \`/api/v1/courses/\${encodeURIComponent(slug)}/progress\`,
    sessionCookie ? { Cookie: \`sanad_session=\${sessionCookie}\` } : undefined,
  );
}

// apps/web/src/app/[locale]/courses/[slug]/ProgressBanner.tsx (Server Component)
export async function ProgressBanner({ slug }: { slug: string }) {
  const progress = await getServerCourseProgress(slug);
  return (
    <section
      aria-label="Course progress summary"
      className="rounded-xl border border-slate-200 bg-white p-4"
    >
      <p className="text-sm font-medium text-slate-900">
        {progress.completedLessons} / {progress.totalLessons}
      </p>
    </section>
  );
}`,
          explanation: {
            ar: "تفرض تعليمة `import \"server-only\"` حاجزًا حاسمًا عند وقت البناء يمنع أي مكوّن عميل من استيراد `getServerCourseProgress` أو قراءة `INTERNAL_API_BASE_URL` أو تمرير ملف تعريف الجلسة، بينما تظل الحزمة `@sanad/api-contract` مقتصرة على الأنواع الآمنة فقط.",
            en: "`import \"server-only\"` establishes a compile-time firewall preventing Client Components from importing `getServerCourseProgress` or reading `INTERNAL_API_BASE_URL` and session cookies, while `@sanad/api-contract` stays pure types.",
          },
          expectedOutput:
            "Importing `getServerCourseProgress` from a `\"use client\"` file fails `next build` immediately with a `server-only` boundary error; calling it from an RSC renders safely on the server.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: لا تضع أسرار الخادم أبدًا في الحزم المشتركة أو `NEXT_PUBLIC_*`",
            en: "Security rule: never place backend secrets in shared packages or `NEXT_PUBLIC_*`",
          },
          body: {
            ar: "كل متغير يبدأ بـ `NEXT_PUBLIC_` يُحقَن حرفيًا داخل ملفات JavaScript المرسَلة لكل متصفح، وأي حزمة داخل `packages/*` تُعَدّ قابلة للاستيراد من العميل ما لم تُعزل صراحةً. احفظ مفاتيح الربط الخلفي وعناوين الشبكة الداخلية (`INTERNAL_API_BASE_URL` و`DJANGO_SIGNING_SECRET` وبيانات PostgreSQL/Redis) خارج الحزم المشتركة، ولا تقرأها إلا في وحدات خادمية موسومة بـ `server-only`.",
            en: "Every `NEXT_PUBLIC_*` variable is literally inlined into browser-visible JavaScript bundles, and any shared package under `packages/*` can easily be imported by client code. Never place backend secrets, database URLs, or internal service tokens in shared packages or `NEXT_PUBLIC_*`; keep them strictly inside `server-only` server modules.",
          },
        },
      },
      {
        title: {
          ar: "التخزين المؤقت في CI (CI Caching) وبناء الحزم المتأثرة فقط",
          en: "CI caching and affected-only workspace pipelines",
        },
        paragraphs: {
          ar: [
            "مع تعدد الحزم داخل الـ Monorepo، قد يتضخم زمن خط CI إذا أُعيد تثبيت جميع الحزم وبناء كامل المشروع عند كل تعديل بسيط. يعتمد التسريع المنضبط في `pnpm` على ثلاث ركائز: التثبيت الحتمي بـ `pnpm install --frozen-lockfile` مع تخزين مؤقت لمخزن `pnpm` العالمي المرتبط ببصمة `pnpm-lock.yaml`، وتخزين مجلد `.next/cache` لتسريع ترجمة SWC وتحسين الأصول، واستخدام فلاتر `pnpm --filter` لاستهداف الحزم المتأثرة فقط.",
            "يسمح بناء الجملة `pnpm --filter \"...[origin/main]\"` في `pnpm` بتشغيل `lint` و`type-check` و`test` فقط على الحزم التي تغيّرت مقارنةً بفرع `main` وتوابعها. مثلًا: إذا تغيّر ملف في `packages/api-contract`، يُدرك `pnpm` تلقائيًا أن `@sanad/web` يعتمد عليه فيشغّل فحوصهما معًا؛ أما إذا تغيّر ملف توثيق منفصل فقط فيتخطى إعادة بناء تطبيق الويب بأمان.",
          ],
          en: [
            "Without caching and workspace filtering, monorepo CI pipelines grow linearly as packages multiply. Fast, deterministic `pnpm` CI rests on three pillars: installing with `pnpm install --frozen-lockfile` backed by a cached `pnpm` store keyed on `pnpm-lock.yaml`, caching `apps/web/.next/cache` across runs, and running filtered workspace pipelines with `pnpm --filter`.",
            "`pnpm`'s git-range selector `pnpm --filter \"...[origin/main]\"` inspects the workspace dependency graph and runs `lint`, `type-check`, and `build` only for changed packages and their dependents. Editing `packages/api-contract` automatically triggers `@sanad/web` checks, while unrelated edits skip redundant Next.js builds.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// scripts/ci-workspace-plan.ts
// Typed helper illustrating deterministic pnpm workspace CI command matrix

export interface WorkspaceCheckStep {
  readonly name: string;
  readonly command: string;
  readonly cacheKeyInputs: readonly string[];
}

export const ciWorkspaceSteps: readonly WorkspaceCheckStep[] = [
  {
    name: "Install workspace dependencies",
    command: "pnpm install --frozen-lockfile",
    cacheKeyInputs: ["pnpm-lock.yaml"],
  },
  {
    name: "Verify OpenAPI contract has zero drift",
    command:
      "pnpm --filter @sanad/api-contract generate && git diff --exit-code packages/api-contract",
    cacheKeyInputs: ["docs/api-contract/openapi.yaml"],
  },
  {
    name: "Lint & type-check affected packages and dependents",
    command:
      'pnpm --filter "...[origin/main]" run lint && pnpm --filter "...[origin/main]" run type-check',
    cacheKeyInputs: ["pnpm-lock.yaml", "tsconfig.base.json"],
  },
  {
    name: "Build Next.js web app with .next/cache restored",
    command: "pnpm --filter @sanad/web... build",
    cacheKeyInputs: ["pnpm-lock.yaml", "apps/web/next.config.ts"],
  },
];

export function formatPipelineSummary(
  steps: readonly WorkspaceCheckStep[],
): string {
  return steps.map((step, i) => \`\${i + 1}. \${step.name}: \${step.command}\`).join("\\n");
}`,
          explanation: {
            ar: "يلخص الجدول البرمجي تسلسل خط CI المنضبط: تثبيت حتمي عبر `--frozen-lockfile`، تحقق من عدم انحراف OpenAPI، فحص الحزم المتأثرة وتوابعها عبر `...[origin/main]`، ثم بناء `@sanad/web` وتبعياته مع الاستفادة من `.next/cache`.",
            en: "This structured CI step matrix captures the deterministic monorepo pipeline: `--frozen-lockfile` install, OpenAPI drift verification, affected-plus-dependent `lint`/`type-check` via `...[origin/main]`, and cached Next.js builds via `--filter @sanad/web...`.",
          },
          expectedOutput:
            "CI restores the `pnpm` store and `.next/cache`, verifies zero OpenAPI drift, and runs lint/type-check/build only on affected workspace packages and their dependents.",
        },
        table: {
          title: {
            ar: "طبقات التخزين المؤقت في CI لمشروع Next.js + `pnpm` Monorepo",
            en: "CI cache layers for a Next.js + `pnpm` monorepo",
          },
          headers: {
            ar: ["المسار المخزَّن مؤقتًا", "مفتاح الذاكرة المؤقتة (Cache Key)", "الأثر الفعلي"],
            en: ["Cached Path", "Cache Key Inputs", "Measured Impact"],
          },
          rows: [
            {
              cellsAr: [
                "مخزن `pnpm` (`pnpm store path`)",
                "نظام التشغيل + `hashFiles('**/pnpm-lock.yaml')`",
                "يتجنب إعادة تنزيل مئات الحزم من الشبكة في كل تشغيل",
              ],
              cellsEn: [
                "`pnpm` store (`pnpm store path`)",
                "OS + `hashFiles('**/pnpm-lock.yaml')`",
                "Eliminates repeated registry downloads across CI runs",
              ],
            },
            {
              cellsAr: [
                "`apps/web/.next/cache`",
                "نظام التشغيل + `pnpm-lock.yaml` + بصمة ملفات `apps/web/src`",
                "يعيد استخدام ترجمة SWC وبيانات التحسين لخفض زمن `next build`",
              ],
              cellsEn: [
                "`apps/web/.next/cache`",
                "OS + `pnpm-lock.yaml` + source file hash",
                "Reuses SWC compilation and build artifacts to cut `next build` time",
              ],
            },
            {
              cellsAr: [
                "مخرجات فحص `tsbuildinfo` (إن استُخدمت Project References)",
                "بصمة ملفات `tsconfig*.json` والمصدر",
                "يسرّع `type-check` التزايدي في المستودعات الكبيرة",
              ],
              cellsEn: [
                "`*.tsbuildinfo` (when using TS project references)",
                "`tsconfig*.json` + package source hashes",
                "Accelerates incremental `type-check` in large workspaces",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تجاوز `package.json` `exports` عبر الاستيراد النسبي العميق (`../../../packages/...`)",
          en: "Bypassing `package.json` `exports` with deep relative imports (`../../../packages/...`)",
        },
        body: {
          ar: "يؤدي الاستيراد النسبي بين `apps/web` و`packages/ui` إلى تخطي حدود الحزمة وتعطيل تتبع التبعيات في `pnpm --filter` وإفشال `transpilePackages`. استخدم دائمًا اسم الحزمة الرسمي (مثل `@sanad/ui`) مع تصريحها في `package.json` عبر `workspace:*`.",
          en: "Importing `../../../packages/ui/src/Button` bypasses encapsulation, breaks `pnpm --filter` dependency graph tracking, and undermines `transpilePackages`. Always declare `\"workspace:*\"` in `package.json` and import through the package's public `exports` name (`@sanad/ui`).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خلط أنواع OpenAPI مع أدوات اتصال خادمية أو أسرار في حزمة مشتركة واحدة",
          en: "Mixing OpenAPI DTO types with server-only fetchers or secrets in one shared package",
        },
        body: {
          ar: "إذا صدّرت الحزمة `@sanad/api-contract` دالة تقرأ `process.env.INTERNAL_API_SECRET` إلى جانب الأنواع، فقد يستورد مكوّن عميل تلك الحزمة ويكسر البناء أو يسرّب إعدادات داخلية. اجعل حزمة العقد مقتصرة على الأنواع النقية والمخططات، وضع طبقة الاتصال السرية داخل وحدات `server-only` في `apps/web`.",
          en: "If `@sanad/api-contract` exports both pure DTOs and helpers reading `process.env.INTERNAL_API_SECRET`, any Client Component importing the barrel risks build failures or leaked internal configuration. Keep contract packages strictly type-only and isolate server adapters behind `import \"server-only\"`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تهيئة `next.config.ts` وربط حزمة عقد OpenAPI بـ `workspace:*`",
          en: "Exercise 1: Configure `next.config.ts` and link an OpenAPI contract package via `workspace:*`",
        },
        prompt: {
          ar: "اكتب ملف `apps/web/next.config.ts` لترجمة الحزمتين `@sanad/api-contract` و`@sanad/i18n-types` داخل `pnpm` Monorepo، مع ضبط `outputFileTracingRoot` على جذر المستودع، ثم اكتب دالة TypeScript صارمة تستهلك نوع `LessonSummaryDTO` من `@sanad/api-contract`.",
          en: "Author `apps/web/next.config.ts` to transpile `@sanad/api-contract` and `@sanad/i18n-types` in a `pnpm` monorepo with `outputFileTracingRoot` set to the workspace root, then write a strict TypeScript mapper consuming `LessonSummaryDTO` from `@sanad/api-contract`.",
        },
        requirements: {
          ar: [
            "أضف `transpilePackages: [\"@sanad/api-contract\", \"@sanad/i18n-types\"]` في `next.config.ts`.",
            "اضبط `outputFileTracingRoot` باستخدام `path.resolve(process.cwd(), \"../..\")`.",
            "استورد `LessonSummaryDTO` بـ `import type` فقط لضمان عدم إضافة أي شيفرة تشغيلية غير ضرورية.",
            "أرجع كائنًا منسّقًا لعرض البطاقة يدعم اللغتين العربية والإنجليزية (`locale: \"ar\" | \"en\"`).",
          ],
          en: [
            "Include `transpilePackages: [\"@sanad/api-contract\", \"@sanad/i18n-types\"]` in `next.config.ts`.",
            "Set `outputFileTracingRoot` using `path.resolve(process.cwd(), \"../..\")`.",
            "Use `import type` for `LessonSummaryDTO` so zero runtime overhead is bundled.",
            "Return a localized card view-model supporting both `\"ar\"` and `\"en\"` locales.",
          ],
        },
        hint: {
          ar: "استخدم `import path from \"node:path\"` في `next.config.ts`، واحرص على فصل ملف أنواع OpenAPI عن أي شيفرة خادمية.",
          en: "Use `import path from \"node:path\"` in `next.config.ts`, and keep OpenAPI DTO imports strictly type-only.",
        },
        solution: {
          language: "typescript",
          code: `// apps/web/next.config.ts
import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@sanad/api-contract", "@sanad/i18n-types"],
  outputFileTracingRoot: path.resolve(process.cwd(), "../.."),
};

export default nextConfig;

// apps/web/src/lib/mappers/lesson-card.ts
export interface LessonSummaryDTO {
  readonly slug: string;
  readonly title_ar: string;
  readonly title_en: string;
  readonly duration_minutes: number;
}

export interface LessonCardViewModel {
  readonly slug: string;
  readonly title: string;
  readonly durationMinutes: number;
}

export function toLessonCardViewModel(
  dto: LessonSummaryDTO,
  locale: "ar" | "en",
): LessonCardViewModel {
  return {
    slug: dto.slug,
    title: locale === "ar" ? dto.title_ar : dto.title_en,
    durationMinutes: dto.duration_minutes,
  };
}`,
          explanation: {
            ar: "يتكامل `transpilePackages` مع `outputFileTracingRoot` لترجمة الحزم الداخلية وتتبعها في الإنتاج، بينما تفصل دالة `toLessonCardViewModel` بين تسمية `snake_case` القادمة من خادم Django وبين نموذج العرض في Next.js.",
            en: "`transpilePackages` and `outputFileTracingRoot` ensure clean compilation and tracing, while `toLessonCardViewModel` cleanly adapts Django's `snake_case` OpenAPI DTO into a localized Next.js view-model.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فرض حاجز `server-only` لعميل API الخادمي داخل `apps/web`",
          en: "Exercise 2: Enforce a `server-only` boundary for the server API client in `apps/web`",
        },
        prompt: {
          ar: "اكتب وحدة خادمية محمية بـ `server-only` تقرأ `INTERNAL_API_BASE_URL` وتتحقق من وجوده دون تسجيل أي قيمة سرية في السجلات، وترسل طلب `GET` مكتوب بالأنواع إلى مسار `/api/v1/me` المعرَّف في عقد OpenAPI.",
          en: "Author a `server-only` module that reads and validates `INTERNAL_API_BASE_URL` without logging secrets, and performs a typed `GET` request to `/api/v1/me` defined by the OpenAPI contract.",
        },
        requirements: {
          ar: [
            "ابدأ الملف بتعليمة `import \"server-only\";`.",
            "تحقّق أن `INTERNAL_API_BASE_URL` يبدأ بـ `http://` أو `https://` وارمِ خطأً واضحًا دون طباعة الرموز السرية.",
            "مرّر `Accept: application/json` وملف تعريف الجلسة `Cookie` فقط إذا كان موجودًا.",
            "حدّد نوع الإرجاع بدقة `Promise<CurrentUserDTO | null>` مع معالجة حالة `401` بإرجاع `null`.",
          ],
          en: [
            "Begin the module with `import \"server-only\";`.",
            "Validate that `INTERNAL_API_BASE_URL` uses `http://` or `https://` and never log cookies or tokens.",
            "Forward `Accept: application/json` and the session `Cookie` header only when present.",
            "Return `Promise<CurrentUserDTO | null>`, mapping HTTP `401` cleanly to `null`.",
          ],
        },
        hint: {
          ar: "استخدم `new URL(rawUrl)` للتحقق الصارم من صيغة العنوان قبل استدعاء `fetch`، وتجنب تمرير `sessionCookie` في أي رسالة خطأ.",
          en: "Validate the base URL via `new URL(rawUrl)` before calling `fetch`, and never interpolate `sessionCookie` into error messages.",
        },
        solution: {
          language: "typescript",
          code: `// apps/web/src/server/api/current-user.ts
import "server-only";

export interface CurrentUserDTO {
  readonly id: string;
  readonly email: string;
  readonly role: "student" | "instructor";
}

function getValidatedInternalApiUrl(): string {
  const raw = process.env.INTERNAL_API_BASE_URL;
  if (!raw) {
    throw new Error("INTERNAL_API_BASE_URL is not configured");
  }
  const parsed = new URL(raw);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("INTERNAL_API_BASE_URL must use http or https");
  }
  return parsed.origin;
}

export async function fetchCurrentUser(
  sessionCookieValue?: string,
): Promise<CurrentUserDTO | null> {
  const baseUrl = getValidatedInternalApiUrl();
  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (sessionCookieValue) {
    headers.Cookie = \`sanad_session=\${sessionCookieValue}\`;
  }

  const res = await fetch(\`\${baseUrl}/api/v1/me\`, {
    method: "GET",
    headers,
    cache: "no-store",
  });

  if (res.status === 401) {
    return null;
  }
  if (!res.ok) {
    throw new Error(\`Failed to fetch current user: HTTP \${res.status}\`);
  }

  return (await res.json()) as CurrentUserDTO;
}`,
          explanation: {
            ar: "تحمي `server-only` هذه الوحدة من أي استيراد عرضي داخل المتصفح، ولا تكتب قيمة ملف تعريف الارتباط في أي سجل أو استثناء، كما تعامل حالة `401` بشكل صريح كجلسة غير مصادق عليها.",
            en: "`server-only` blocks client imports at build time, error messages never expose session cookies, and HTTP `401` cleanly resolves to `null` for unauthenticated visitors.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يدير `pnpm-workspace.yaml` التطبيقات والحزم المشتركة تحت ملف قفل واحد (`pnpm-lock.yaml`) ويمنع التبعيات الشبحية تلقائيًا.",
      "يُمكّن `transpilePackages` و`outputFileTracingRoot` تطبيق Next.js من استهلاك حزم TypeScript الداخلية وتتبعها بدقة عند النشر.",
      "يجعل توليد أنواع TypeScript من عقد OpenAPI (`docs/api-contract`) التواصل بين Next.js وخادم Django/REST مضمونًا عند وقت الترجمة مع كشف فوري لانحراف المخطط في CI.",
      "حافظ على الحزم المشتركة نقية من الأسرار واستخدم `package.json` `exports` و`import \"server-only\"` لعزل متغيرات الخادم عن حزم المتصفح.",
      "يخفض تخزين مستودع `pnpm` و`.next/cache` واستخدام `pnpm --filter \"...[origin/main]\"` زمن CI بشكل كبير مع الحفاظ على الحتمية عبر `--frozen-lockfile`.",
    ],
    takeawaysEn: [
      "`pnpm-workspace.yaml` unifies apps and internal packages under one deterministic `pnpm-lock.yaml` while eliminating phantom dependencies.",
      "`transpilePackages` and `outputFileTracingRoot` allow Next.js to compile internal TypeScript packages directly and trace them accurately for production.",
      "Generating TypeScript DTOs from a shared OpenAPI contract keeps Next.js and a separate Django/REST backend strictly aligned and catches schema drift in CI.",
      "Keep shared packages secret-free and enforce boundaries with `package.json` `exports` and `import \"server-only\"`.",
      "Combining `pnpm` store caching, `.next/cache`, `--frozen-lockfile`, and `pnpm --filter \"...[origin/main]\"` yields fast, reliable monorepo CI.",
    ],
    glossary: [
      {
        term: "`pnpm-workspace.yaml`",
        definition: {
          ar: "ملف التكوين الجذري الذي يحدد مسارات التطبيقات والحزم الداخلة في مساحة عمل `pnpm` لربطها محليًا عبر `workspace:*`.",
          en: "The root configuration file declaring which app and package directories belong to a `pnpm` monorepo for local `workspace:*` linking.",
        },
      },
      {
        term: "`transpilePackages`",
        definition: {
          ar: "خيار في `next.config.ts` يأمر Next.js بترجمة حزم داخلية أو خارجية مكتوبة بـ TypeScript/ESM تلقائيًا أثناء البناء.",
          en: "A `next.config.ts` option instructing Next.js to compile listed workspace or external TypeScript/ESM packages during bundling.",
        },
      },
      {
        term: "Contract-First OpenAPI",
        definition: {
          ar: "منهجية هندسية يُكتب فيها عقد OpenAPI أولًا ثم تُولَّد منه أنواع TypeScript للواجهة وتُختبر مطابقة الخادم الخلفي له لمنع انحراف العقود.",
          en: "An API design workflow where the OpenAPI specification is authored first, driving generated frontend TypeScript DTOs and backend conformance checks.",
        },
      },
      {
        term: "Phantom Dependency",
        definition: {
          ar: "استيراد حزمة غير مصرَّح بها في `package.json` لتطبيقك بالاعتماد المصادف على رفعها (hoisting) في `node_modules`—وهو خطأ يمنعه `pnpm` بنيويًا.",
          en: "Importing a package not declared in your own `package.json` because a flat `node_modules` hoisted it—prevented by `pnpm`'s strict symlink layout.",
        },
      },
      {
        term: "`outputFileTracingRoot`",
        definition: {
          ar: "إعداد في `next.config.ts` يحدد الجذر الذي يتتبع Next.js انطلاقًا منه الملفات المطلوبة لحزم النشر المستقلة داخل Monorepo.",
          en: "A `next.config.ts` setting pointing Next.js to the monorepo root when tracing runtime files for standalone deployments.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Monorepo Contract-First Reference (pnpm + Next.js 15/16 + OpenAPI)
// 1. packages/api-contract/src/index.ts (type-only shared workspace package)
export interface UnitStatusDTO {
  readonly unitCode: string;
  readonly unlocked: boolean;
  readonly bestScorePercent: number | null;
}

// 2. apps/web/src/server/api/units.ts (server-only boundary)
// import "server-only";
export async function fetchUnitStatuses(
  apiBaseUrl: string,
  courseSlug: string,
  cookieHeader?: string,
): Promise<readonly UnitStatusDTO[]> {
  const endpoint = new URL(
    \`/api/v1/courses/\${encodeURIComponent(courseSlug)}/units\`,
    apiBaseUrl,
  );
  const res = await fetch(endpoint, {
    headers: {
      Accept: "application/json",
      ...(cookieHeader ? { Cookie: cookieHeader } : {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(\`OpenAPI request failed with HTTP \${res.status}\`);
  }
  return (await res.json()) as readonly UnitStatusDTO[];
}

// 3. Pure view helper safe for both Server & Client Components
export function countUnlockedUnits(units: readonly UnitStatusDTO[]): number {
  return units.filter((u) => u.unlocked).length;
}`,
    quiz: [
      {
        questionAr:
          "لماذا نضيف الحزمة الداخلية `@sanad/api-contract` إلى `transpilePackages` داخل `apps/web/next.config.ts`؟",
        questionEn:
          "Why do we list an internal workspace package such as `@sanad/api-contract` in `transpilePackages` inside `apps/web/next.config.ts`?",
        optionsAr: [
          "لإرسال متغيرات البيئة السرية إلى المتصفح تلقائيًا",
          "لأن Next.js يفترض افتراضيًا أن حزم `node_modules` مترجمة مسبقًا إلى JavaScript ويحتاج `transpilePackages` لترجمة حزم TypeScript الداخلية مباشرةً",
          "لتحويل مشروع Next.js إلى تصدير ثابت (`output: \"export\"`) تلقائيًا",
          "لإلغاء الحاجة إلى ملف `pnpm-lock.yaml` في بيئة CI",
        ],
        optionsEn: [
          "To inject server secrets into browser bundles automatically",
          "Because Next.js assumes `node_modules` packages are pre-compiled JavaScript and needs `transpilePackages` to compile internal TypeScript packages directly",
          "To switch Next.js automatically into static export mode",
          "To remove the need for `pnpm-lock.yaml` in CI",
        ],
        answer: 1,
        explanationAr:
          "يتخطى Next.js ترجمة ملفات TypeScript/JSX داخل `node_modules` افتراضيًا؛ إدراج الحزم الداخلية في `transpilePackages` يجعله يترجمها مباشرةً دون خطوة بناء منفصلة.",
        explanationEn:
          "Next.js skips transpiling `node_modules` by default; listing internal workspace packages in `transpilePackages` instructs SWC/Turbopack to compile their TypeScript/JSX source directly.",
      },
      {
        questionAr:
          "ما الممارسة الأصح أمنيًا ومعماريًا عند مشاركة عقد OpenAPI بين تطبيق Next.js وخادم Django/REST داخل Monorepo؟",
        questionEn:
          "What is the most secure and maintainable way to share an OpenAPI contract between Next.js and a separate Django/REST backend in a monorepo?",
        optionsAr: [
          "تصدير مفتاح API السري وعنوان قاعدة البيانات داخل حزمة `@sanad/api-contract` لتسهيل الاتصال",
          "كتابة الواجهات يدويًا في كل مكوّن React حسب الحاجة دون استخدام العقد",
          "توليد أنواع TypeScript نقية في `@sanad/api-contract` من `openapi.yaml` وعزل قراءة الأسرار والاتصال الخادمي داخل وحدات `server-only` في `apps/web`",
          "تخزين رموز التوثيق في متغيرات `NEXT_PUBLIC_*` حتى تعمل من أي حزمة",
        ],
        optionsEn: [
          "Export backend API secrets and database URLs from `@sanad/api-contract` for convenience",
          "Hand-write ad-hoc interfaces inside each React component without referencing the contract",
          "Generate pure TypeScript DTOs into `@sanad/api-contract` from `openapi.yaml` and isolate secret env reads and server adapters behind `server-only` modules in `apps/web`",
          "Store backend tokens in `NEXT_PUBLIC_*` variables so every package can read them",
        ],
        answer: 2,
        explanationAr:
          "إبقاء حزمة العقد مقتصرة على الأنواع المولَّدة يمنع تسرب الأسرار إلى حزم العميل ويضمن تطابق الأنواع مع خادم Django، بينما تفرض `server-only` عزل الأسرار داخل الخادم.",
        explanationEn:
          "Keeping the contract package strictly type-only prevents secret exposure in client bundles while ensuring compile-time parity with Django, and `server-only` isolates server credentials.",
      },
      {
        questionAr:
          "ما فائدة تشغيل الأمر `pnpm --filter \"...[origin/main]\" run type-check` داخل خط CI؟",
        questionEn:
          "What is the benefit of running `pnpm --filter \"...[origin/main]\" run type-check` in CI?",
        optionsAr: [
          "يفحص فقط الحزم التي تغيّرت مقارنةً بفرع `main` والحزم التي تعتمد عليها، ما يسرّع CI مع الحفاظ على دقة التحقق",
          "يحدّث جميع الحزم في `pnpm-lock.yaml` إلى أحدث إصدار تلقائيًا",
          "يتجاهل أخطاء TypeScript في الحزم المشتركة داخل `packages/*`",
          "يعطّل التخزين المؤقت لمخزن `pnpm` لضمان بناء أبطأ وأنظف",
        ],
        optionsEn: [
          "It type-checks only packages changed relative to `origin/main` and their dependents, speeding up CI without missing regressions",
          "It automatically upgrades every dependency in `pnpm-lock.yaml`",
          "It ignores TypeScript errors inside `packages/*`",
          "It disables the `pnpm` store cache",
        ],
        answer: 0,
        explanationAr:
          "يقرأ عامل التصفية `...[origin/main]` مخطط اعتماديات مساحة العمل ليفحص الحزم المعدَّلة وتوابعها فقط (مثل `@sanad/web` عند تعديل `@sanad/api-contract`).",
        explanationEn:
          "The `...[origin/main]` filter traverses the workspace dependency graph to run checks only on changed packages and packages that depend on them.",
      },
      {
        questionAr:
          "لماذا يُعدّ الاستيراد النسبي العميق مثل `import { Button } from \"../../../packages/ui/src/Button\"` داخل `apps/web` خطأً معماريًا في `pnpm` Monorepo؟",
        questionEn:
          "Why is a deep relative import like `import { Button } from \"../../../packages/ui/src/Button\"` inside `apps/web` an architectural anti-pattern in a `pnpm` monorepo?",
        optionsAr: [
          "لأن TypeScript لا يدعم المسارات النسبية مطلقًا",
          "لأنه يمنع استخدام Tailwind CSS داخل المكوّن",
          "لأنه يحوّل المكوّن تلقائيًا إلى Server Action",
          "لأنه يتجاوز حدود `package.json` `exports`، ويكسر تتبع اعتماديات `pnpm --filter`، ويعرّض الملفات الداخلية للحزمة للربط غير المقصود",
        ],
        optionsEn: [
          "Because TypeScript does not support relative paths at all",
          "Because it disables Tailwind CSS inside the component",
          "Because it turns the component into a Server Action",
          "Because it bypasses `package.json` `exports`, breaks `pnpm --filter` dependency graph tracking, and tightly couples apps to internal package file layouts",
        ],
        answer: 3,
        explanationAr:
          "يجب أن يتم الربط بين الحزم عبر `workspace:*` ونقاط الدخول المعلنة في `exports` لضمان العزل المعماري ودقة فلاتر `pnpm` وتتبع ملفات Next.js.",
        explanationEn:
          "Cross-workspace imports must flow through declared `workspace:*` dependencies and `package.json` `exports` so encapsulation, `pnpm --filter`, and Next.js tracing remain accurate.",
      },
    ],
  },
  {
    slug: "nextjs-deployment-docker-github-pages",
    titleAr: "النشر الإنتاجي: Docker و`standalone` وGitHub Pages",
    titleEn: "Production deployment: Docker standalone and GitHub Pages",
    summaryAr:
      "إتقان مسارات النشر الإنتاجي لتطبيقات Next.js 15/16 App Router: بناء حاوية Docker متعددة المراحل ومصغّرة باستخدام `output: \"standalone\"` ومستخدم غير جذري (Non-Root)، وتهيئة التبديل الشرطي نحو `output: \"export\"` مع `basePath` للاستضافة الثابتة على GitHub Pages، والتمييز الحاسم بين متغيرات وقت البناء (`NEXT_PUBLIC_*`) ومتغيرات وقت التشغيل، وتطبيق فحوصات الصحة (`/api/health`) وانضباط التراجع السريع (Rollback Discipline).",
    summaryEn:
      "Mastering production deployment topologies for the Next.js 15/16 App Router: building minimal multi-stage non-root Docker images with `output: \"standalone\"`, configuring conditional `output: \"export\"` plus `basePath` for GitHub Pages static hosting, enforcing build-time (`NEXT_PUBLIC_*`) versus runtime server environment hygiene, and implementing `/api/health` checks alongside disciplined zero-downtime rollbacks.",
    duration: "115 دقيقة",
    source: "https://nextjs.org/docs/app/getting-started/deploying",
    prerequisitesAr: [
      "فهم دورة البناء (`next build`) والفرق بين الصفحات الثابتة والديناميكية ومسارات `route.ts` في Next.js App Router.",
      "معرفة أساسية بـ Docker (`Dockerfile` والطبقات والمتغيرات البيئية) وببنية Monorepo في `pnpm`.",
      "فهم المبادئ الأساسية لأمن الحاويات وتهيئة متغيرات البيئة (`.env.example`).",
    ],
    prerequisitesEn: [
      "Understanding of `next build`, static vs dynamic rendering, and App Router Route Handlers (`route.ts`).",
      "Basic familiarity with Dockerfiles, container image layers, and `pnpm` monorepo builds.",
      "Foundational awareness of container security and environment variable management (`.env.example`).",
    ],
    objectivesAr: [
      "تهيئة `output: \"standalone\"` وبناء Dockerfile متعدد المراحل يشغّل الخادم بمستخدم غير جذري (`nextjs`) وبأصغر سطح هجوم ممكن.",
      "إعداد `next.config.ts` بشكل شرطي لدعم كل من حاويات Docker (`standalone`) والاستضافة الثابتة على GitHub Pages (`output: \"export\"` مع `basePath` و`images.unoptimized`).",
      "تطبيق نظافة متغيرات البيئة بالتمييز الدقيق بين `NEXT_PUBLIC_*` المحقونة وقت البناء وبين متغيرات الخادم المقروءة وقت التشغيل.",
      "كتابة نقطة فحص صحة `/api/health` ومراقبة جاهزية الحاوية وتطبيق انضباط التراجع الفوري عبر بصمات الصور الثابتة (Immutable Digests).",
    ],
    objectivesEn: [
      "Configure `output: \"standalone\"` and author a minimal multi-stage Dockerfile running Next.js as an unprivileged non-root user (`nextjs`).",
      "Conditionally configure `next.config.ts` to support both Docker (`standalone`) and GitHub Pages (`output: \"export\"`, `basePath`, `images.unoptimized`).",
      "Apply strict environment hygiene by distinguishing build-time inlined `NEXT_PUBLIC_*` values from runtime server `process.env` reads.",
      "Implement a hardened `/api/health` Route Handler, container `HEALTHCHECK` probes, and immutable-digest rollback discipline.",
    ],
    explanationAr: [
      "الانتقال بتطبيق Next.js من بيئة التطوير `pnpm dev` إلى بيئة إنتاج موثوقة يتطلب قرارًا معماريًا واضحًا حول **نموذج التشغيل المستهدف (Deployment Target)**. عندما يعتمد التطبيق على مكوّنات خادم ديناميكية وجلسات `HttpOnly` ومسارات API ووكيل عكسي نحو خادم Django، فإن الخيار الإنتاجي المعياري هو وضع **`output: \"standalone\"`** داخل حاوية Docker مصغّرة؛ حيث يحلّل Next.js شجرة الاستيراد بدقة وينتج مجلد `.next/standalone` يحتوي على خادم Node خفيف ونسخة مقتضبة جدًا من `node_modules` فقط، ما يخفض حجم الصورة من أكثر من 1 GB إلى أقل من ~180 MB.",
      "في المقابل، قد يحتاج المشروع نفسه—أو نسخة عرض وثائقية/أكاديمية مفتوحة منه—إلى الاستضافة المجانية على **GitHub Pages** حيث لا يوجد خادم Node إطلاقًا. يتيح Next.js ذلك عبر التبديل الشرطي إلى **`output: \"export\"`** مع ضبط `basePath` لمطابقة مسار المستودع (مثل `/sanad-academy`) وتعطيل خادم تحسين الصور (`images: { unoptimized: true }`). الفهم الواعي للفارق بين الوضعين يمنع الصدمات المفاجئة عندما يحاول مطوّر تشغيل `cookies()` أو `route.ts` ديناميكي فوق استضافة ملفات ثابتة.",
      "أحد أكثر الأخطاء شيوعًا في نشر حاويات Next.js يتعلق بـ **متغيرات البيئة**: أي متغير يبدأ بالبادئة `NEXT_PUBLIC_` يُستبدل نصيًا بقيمته الثابتة أثناء `next build` داخل ملفات JavaScript الخاصة بالعميل، وبالتالي فإن تمرير قيمة جديدة له لاحقًا عبر `docker run -e` لن يغيّر سلوك المتصفح إطلاقًا. أما متغيرات الخادم غير المسبوقة بـ `NEXT_PUBLIC_` فتُقرأ ديناميكيًا عند وقت التشغيل في وضع `standalone` بشرط عدم تجميد الصفحة كـ static pre-render وقت البناء.",
      "أخيرًا، لا يكتمل النشر الإنتاجي دون **قابلية الرصد والتراجع الآمن**: توفير مسار فحص صحة (`/api/health`) سريع لا يسرب تفاصيل داخلية، وتشغيل الحاوية بصلاحيات مستخدم غير جذري (`USER nextjs`) على صورة خفيفة بلا أدوات بناء أو ملفات `.env`، وتوسيم الصور ببصمة `git SHA` أو Digest ثابت حتى يتمكن الفريق من التراجع (Rollback) إلى الإصدار السليم السابق خلال ثوانٍ إذا ظهر عطل في الإنتاج.",
    ],
    explanationEn: [
      "Taking a Next.js App Router application from `pnpm dev` to reliable production begins with choosing the right **deployment topology**. When the application relies on dynamic Server Components, `HttpOnly` sessions, Route Handlers, or server-side proxy calls to a Django backend, **`output: \"standalone\"`** inside a multi-stage Docker container is the gold standard: Next.js traces exact runtime imports into `.next/standalone`, shipping a lean Node server and minimal `node_modules` subset that shrinks container images from >1 GB down to under ~180 MB.",
      "Conversely, public documentation or static course mirrors may deploy directly to **GitHub Pages**, where no Node.js process exists. Next.js supports this via conditional **`output: \"export\"`** combined with a repository `basePath` (such as `/sanad-academy`) and `images: { unoptimized: true }`. Knowing exactly which App Router capabilities require a runtime server prevents broken static deployments.",
      "The single most common Docker deployment bug in Next.js is misunderstanding **build-time versus runtime environment variables**. Any `NEXT_PUBLIC_*` variable is statically inlined into browser JavaScript bundles during `next build`, so changing it via `docker run -e` at startup has zero effect on already-compiled client bundles. Server-only `process.env` variables, by contrast, are evaluated at request time in `standalone` mode provided the route opts into dynamic rendering rather than static build-time prerendering.",
      "Finally, production readiness demands **observability and rollback discipline**: a fast `/api/health` Route Handler that never leaks stack traces or credentials, a minimal non-root container (`USER nextjs`) free of build tools and baked `.env` secrets, and immutable image tags/digests paired with backward-compatible database migrations so failed releases can roll back cleanly in seconds.",
    ],
    sections: [
      {
        title: {
          ar: "وضع `output: \"standalone\"` وDockerfile متعدد المراحل بمستخدم غير جذري (Non-Root)",
          en: "`output: \"standalone\"` and a multi-stage non-root Dockerfile",
        },
        paragraphs: {
          ar: [
            "ينقسم ملف `Dockerfile` الإنتاجي الاحترافي لـ Next.js داخل `pnpm` Monorepo إلى أربع مراحل واضحة: `base` (تثبيت صورة `node:22-alpine` وتفعيل `corepack`)، و`deps` (تثبيت التبعيات باستخدام `pnpm-lock.yaml` فقط للاستفادة من ذاكرة طبقات Docker)، و`builder` (تشغيل `next build` لإنتاج `.next/standalone` و`.next/static`)، وأخيرًا `runner` التي تنسخ فقط المخرجات التشغيلية دون شيفرة المصدر أو `pnpm` أو أدوات البناء.",
            "تفصيل بالغ الأهمية يغفل عنه كثيرون: مجلد `.next/standalone` لا ينسخ تلقائيًا مجلدي `public/` و`.next/static/` (لأن Next.js يفترض إمكانية خدمتهما عبر CDN). لذلك يجب نسخهما صراحةً داخل مرحلة `runner` إلى المسار الصحيح مع ملكية المستخدم غير الجذري `--chown=nextjs:nodejs`، وضبط `HOSTNAME=\"0.0.0.0\"` حتى يستقبل الخادم الاتصالات من خارج الحاوية.",
          ],
          en: [
            "A production Dockerfile for Next.js inside a `pnpm` monorepo separates concerns into four stages: `base` (`node:22-alpine` with `corepack`), `deps` (lockfile-only install for optimal Docker layer caching), `builder` (`next build` producing `.next/standalone` and `.next/static`), and a minimal `runner` stage copying only runtime artifacts—never source files, devDependencies, or package managers.",
            "One critical detail often missed: `.next/standalone` intentionally omits `public/` and `.next/static/` so teams can optionally serve them from a CDN. When serving directly from Docker, copy both folders explicitly with `--chown=nextjs:nodejs`, switch to `USER nextjs` (UID 1001), and set `HOSTNAME=\"0.0.0.0\"` so the container accepts external traffic.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Production multi-stage non-root Dockerfile blueprint (apps/web/Dockerfile):
// -------------------------------------------------------------------------
// FROM node:22-alpine AS base
// ENV PNPM_HOME="/pnpm" PATH="$PNPM_HOME:$PATH" NEXT_TELEMETRY_DISABLED=1
// RUN corepack enable
//
// FROM base AS deps
// WORKDIR /app
// COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
// COPY apps/web/package.json ./apps/web/
// COPY packages/api-contract/package.json ./packages/api-contract/
// RUN pnpm install --frozen-lockfile
//
// FROM base AS builder
// WORKDIR /app
// COPY --from=deps /app/node_modules ./node_modules
// COPY --from=deps /app/apps/web/node_modules ./apps/web/node_modules
// COPY . .
// ENV NEXT_OUTPUT_MODE=standalone
// RUN pnpm --filter @sanad/web build
//
// FROM node:22-alpine AS runner
// WORKDIR /app
// ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME="0.0.0.0"
// RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
// COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
// COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static
// COPY --from=builder --chown=nextjs:nodejs /app/apps/web/public ./apps/web/public
// USER nextjs
// EXPOSE 3000
// HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \\
//   CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
// CMD ["node", "apps/web/server.js"]
// -------------------------------------------------------------------------

// Typed verification script for standalone artifact completeness
import { existsSync } from "node:fs";
import path from "node:path";

export interface StandaloneArtifactReport {
  readonly serverEntryExists: boolean;
  readonly staticAssetsExist: boolean;
  readonly publicDirExists: boolean;
}

export function verifyStandaloneBundle(
  webAppDir: string,
): StandaloneArtifactReport {
  return {
    serverEntryExists: existsSync(
      path.join(webAppDir, ".next", "standalone", "apps", "web", "server.js"),
    ),
    staticAssetsExist: existsSync(path.join(webAppDir, ".next", "static")),
    publicDirExists: existsSync(path.join(webAppDir, "public")),
  };
}`,
          explanation: {
            ar: "يوضح المخطط أربع مراحل بناء Docker نظيفة تنتهي بمستخدم غير جذري `nextjs` (`UID 1001`) مع نسخ `.next/standalone` و`.next/static` و`public` فقط، وتتحقق دالة `verifyStandaloneBundle` من اكتمال المخرجات قبل النشر.",
            en: "The four-stage Dockerfile drops all build tools and runs as non-root `nextjs` (`UID 1001`) with `.next/standalone`, `.next/static`, and `public` explicitly copied, while `verifyStandaloneBundle` validates build completeness.",
          },
          expectedOutput:
            "Produces an alpine runner image running `node apps/web/server.js` as UID 1001 (`nextjs`), responding 200 OK on `http://127.0.0.1:3000/api/health` with minimal image surface.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: مستخدم Docker غير جذري وسطْح صورة أدنى بلا أسرار محقونة",
            en: "Security rule: non-root Docker user, minimal image surface, and zero baked secrets",
          },
          body: {
            ar: "لا تشغّل حاوية Next.js أبدًا بصلاحيات `root`؛ أنشئ مستخدمًا نظاميًا غير جذري (`adduser --system --uid 1001 nextjs`) وبدّل إليه بـ `USER nextjs`. ولا تنسخ أبدًا ملفات `.env` أو مفاتيح SSH إلى الصورة (استخدم `.dockerignore` صارمًا)، ولا تمرر أسرارًا خادمية عبر `ARG` لأنها تبقى ظاهرة في سجل طبقات الصورة (`docker history`).",
            en: "Never run a Next.js container as `root`; always switch to an unprivileged user (`USER nextjs`, UID 1001). Exclude `.env*`, `.git`, and keys via `.dockerignore`, and never pass runtime secrets through Dockerfile `ARG` instructions since they remain inspectable in `docker history`.",
          },
        },
      },
      {
        title: {
          ar: "التبديل الشرطي نحو `output: \"export\"` و`basePath` لاستضافة GitHub Pages",
          en: "Conditional `output: \"export\"` and `basePath` for GitHub Pages static hosting",
        },
        paragraphs: {
          ar: [
            "عند استضافة موقع ثابت على GitHub Pages تحت مسار مستودع مثل `https://org.github.io/sanad-academy/`، يجب توليد ملفات HTML/CSS/JS ثابتة بالكامل في مجلد `out/` عبر `output: \"export\"`، مع ضبط `basePath: \"/sanad-academy\"` و`assetPrefix` ليُعيد Next.js كتابة جميع الروابط `<Link>` وملفات `_next/static/*` تلقائيًا، بالإضافة إلى `images: { unoptimized: true }` لغياب خادم تحسين الصور.",
            "بفضل التهيئة الشرطية في `next.config.ts` المبنية على متغير بناء واحد مثل `NEXT_OUTPUT_MODE` (قيمته `\"standalone\"` لـ Docker أو `\"export\"` لـ GitHub Pages)، يحافظ الفريق على شيفرة تهيئة واحدة موحّدة مع تذكّر القيود المعمارية لوضع التصدير الثابت: لا توجد Route Handlers ديناميكية، ولا Middleware يعمل على الخادم، ولا Server Actions، ويجب تعريف `generateStaticParams` لكل مسار ديناميكي مثل `[locale]` و`[slug]`.",
          ],
          en: [
            "Deploying a static build to GitHub Pages under a repository subpath such as `https://org.github.io/sanad-academy/` requires `output: \"export\"` (which emits static HTML/CSS/JS into `out/`), `basePath: \"/sanad-academy\"` so `<Link>` routes and `_next/static/*` assets resolve under the subpath, `trailingSlash: true` for clean static directory index resolution, and `images: { unoptimized: true }` because no Node image optimizer is running.",
            "Driving `next.config.ts` conditionally from a single build flag (`NEXT_OUTPUT_MODE=standalone|export`) keeps one clean configuration across targets—while respecting static export constraints: no dynamic Route Handlers, no server Middleware, no Server Actions, and every dynamic route (`[locale]`, `[slug]`) must implement `generateStaticParams`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/next.config.ts
import path from "node:path";
import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_OUTPUT_MODE === "export";
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";

// Normalize basePath: must be empty or start with "/" and have no trailing "/"
const normalizedBasePath =
  rawBasePath && rawBasePath !== "/"
    ? \`/\${rawBasePath.replace(/^\\/+|\\/+$/g, "")}\`
    : undefined;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: isStaticExport ? "export" : "standalone",
  outputFileTracingRoot: isStaticExport
    ? undefined
    : path.resolve(process.cwd(), "../.."),
  basePath: isStaticExport ? normalizedBasePath : undefined,
  trailingSlash: isStaticExport,
  images: {
    unoptimized: isStaticExport,
  },
};

export default nextConfig;`,
          explanation: {
            ar: "يبدّل هذا الملف بسلاسة بين بناء Docker المستقل (`output: \"standalone\"`) وبين تصدير GitHub Pages الثابت (`output: \"export\"` مع تطبيع `basePath` و`trailingSlash: true` و`images.unoptimized: true`).",
            en: "This config cleanly toggles between Docker `output: \"standalone\"` and GitHub Pages `output: \"export\"` with normalized `basePath`, `trailingSlash: true`, and `images.unoptimized: true`.",
          },
          expectedOutput:
            "`NEXT_OUTPUT_MODE=export NEXT_PUBLIC_BASE_PATH=/sanad-academy pnpm build` emits a self-contained static `out/` folder ready for GitHub Pages (plus a `.nojekyll` file in CI so `_next/` is served).",
        },
        table: {
          title: {
            ar: "مقارنة `output: \"standalone\"` (Docker) مقابل `output: \"export\"` (GitHub Pages)",
            en: "Comparing `output: \"standalone\"` (Docker) vs `output: \"export\"` (GitHub Pages)",
          },
          headers: {
            ar: ["الخاصية", "`output: \"standalone\"` (Docker / Node)", "`output: \"export\"` (GitHub Pages)"],
            en: ["Capability", "`output: \"standalone\"` (Docker / Node)", "`output: \"export\"` (GitHub Pages)"],
          },
          rows: [
            {
              cellsAr: [
                "مخرجات البناء",
                "`.next/standalone/server.js` + `.next/static` + `public`",
                "مجلد `out/` ثابت بالكامل (HTML/CSS/JS)",
              ],
              cellsEn: [
                "Build artifact",
                "`.next/standalone/server.js` + `.next/static` + `public`",
                "Fully static `out/` directory (HTML/CSS/JS)",
              ],
            },
            {
              cellsAr: [
                "المصادقة الخادمية وRoute Handlers وServer Actions",
                "مدعومة بالكامل (مع `cookies()` و`headers()`)",
                "غير مدعومة (يجب الاتصال بـ API خارجي من المتصفح)",
              ],
              cellsEn: [
                "Server auth, Route Handlers, Server Actions",
                "Fully supported (`cookies()`, `headers()`, dynamic RSC)",
                "Unsupported (requires static pages + external API)",
              ],
            },
            {
              cellsAr: [
                "متغيرات وقت التشغيل (`process.env`)",
                "تُقرأ ديناميكيًا عند تشغيل الحاوية",
                "لا يوجد وقت تشغيل خادمي؛ كل القيم ثابتة وقت البناء",
              ],
              cellsEn: [
                "Runtime `process.env`",
                "Read dynamically on container startup / per request",
                "No server runtime; values are frozen at build time",
              ],
            },
            {
              cellsAr: [
                "تحسين الصور (`next/image`)",
                "مدعوم عبر خادم Next.js أو محمّل مخصص",
                "يتطلب `images: { unoptimized: true }` أو محمّل CDN خارجي",
              ],
              cellsEn: [
                "`next/image` optimization",
                "Supported via Node optimizer or custom loader",
                "Requires `images: { unoptimized: true }` or external CDN loader",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نظافة متغيرات البيئة: وقت البناء (`NEXT_PUBLIC_*`) مقابل وقت التشغيل (Runtime)",
          en: "Environment hygiene: build-time `NEXT_PUBLIC_*` vs runtime server env",
        },
        paragraphs: {
          ar: [
            "يؤدي الخلط بين متغيرات وقت البناء ووقت التشغيل إلى إرباك بالغ في مبدأ **«ابنِ الصورة مرة واحدة وانشرها في Staging ثم Production» (Build Once, Deploy Many)**. فبما أن Next.js يستبدل كل تعبير `process.env.NEXT_PUBLIC_*` بسلسلة نصية ثابتة داخل حزم العميل أثناء `next build`، فإن الصورة المبنية بـ `NEXT_PUBLIC_API_URL=https://staging.api...` ستظل تتصل بـ Staging حتى لو أعدت تشغيلها في الإنتاج بمتغير مختلف.",
            "الحل الإنتاجي الأنظف في وضع `standalone` هو إبقاء الإعدادات المتغيرة حسب البيئة (مثل عنوان API الداخلي `INTERNAL_API_BASE_URL` أو إعدادات التكامل) متغيرات خادمية نقية (دون `NEXT_PUBLIC_`) تُقرأ عند وقت الطلب في Server Components أو Route Handlers بعد استدعاء `await connection()` من `next/server` (في Next.js 15/16)، مع التحقق الصارم من المخطط دون طباعة أي قيمة سرية في السجلات.",
          ],
          en: [
            "Confusing build-time and runtime variables breaks the **Build Once, Deploy Many** container principle. Because Next.js statically replaces every `process.env.NEXT_PUBLIC_*` reference in client bundles during `next build`, an image built with `NEXT_PUBLIC_API_URL=https://staging.example.com` keeps calling staging even when launched in production with a different `-e` flag.",
            "The cleanest production pattern in `standalone` mode is keeping environment-specific endpoints and credentials strictly server-side (no `NEXT_PUBLIC_` prefix), reading them at request time inside dynamic Server Components or Route Handlers (calling `await connection()` from `next/server` in Next.js 15/16 so they are not frozen during static prerendering), and passing only safe, non-secret runtime values down as props when the UI needs them.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// apps/web/src/server/config/runtime-env.ts
import "server-only";

export interface RuntimeServerConfig {
  readonly internalApiBaseUrl: string;
  readonly publicSiteOrigin: string;
  readonly appEnvironment: "development" | "staging" | "production";
}

export function readRuntimeServerConfig(): RuntimeServerConfig {
  const internalApiBaseUrl = process.env.INTERNAL_API_BASE_URL;
  const publicSiteOrigin = process.env.SITE_ORIGIN;
  const rawEnv = process.env.APP_ENV ?? "production";

  if (!internalApiBaseUrl || !publicSiteOrigin) {
    // Log missing key names only — NEVER log secret values
    throw new Error(
      "Missing required server runtime env vars: INTERNAL_API_BASE_URL or SITE_ORIGIN",
    );
  }

  const appEnvironment =
    rawEnv === "development" || rawEnv === "staging" ? rawEnv : "production";

  return {
    internalApiBaseUrl: new URL(internalApiBaseUrl).origin,
    publicSiteOrigin: new URL(publicSiteOrigin).origin,
    appEnvironment,
  };
}

// apps/web/src/app/[locale]/status/page.tsx (Dynamic Server Component)
import { connection } from "next/server";
import { readRuntimeServerConfig } from "@/server/config/runtime-env";

export default async function RuntimeStatusPage() {
  // Opt into request-time rendering so runtime container env vars are read per environment
  await connection();
  const config = readRuntimeServerConfig();

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-xl font-bold text-slate-900">Environment Status</h1>
      <dl className="mt-4 space-y-2 text-sm text-slate-700">
        <div>
          <dt className="font-semibold">Environment</dt>
          <dd>{config.appEnvironment}</dd>
        </div>
        <div>
          <dt className="font-semibold">Public Origin</dt>
          <dd>{config.publicSiteOrigin}</dd>
        </div>
      </dl>
    </main>
  );
}`,
          explanation: {
            ar: "يضمن استدعاء `await connection()` في Next.js 15/16 أن تُقرأ `SITE_ORIGIN` و`APP_ENV` عند وقت التشغيل الحقيقي داخل الحاوية، لا وقت البناء، مما يتيح ترويج صورة Docker نفسها من Staging إلى Production بأمان دون إعادة بناء.",
            en: "Calling `await connection()` in Next.js 15/16 ensures `SITE_ORIGIN` and `APP_ENV` are read from the live container environment rather than frozen during `next build`, enabling true build-once promotion across staging and production.",
          },
          expectedOutput:
            "Promoting the exact same Docker image digest from Staging (`APP_ENV=staging`) to Production (`APP_ENV=production`) updates the rendered status immediately without rebuilding.",
        },
        table: {
          title: {
            ar: "مصفوفة نظافة متغيرات البيئة في Next.js",
            en: "Next.js environment variable hygiene matrix",
          },
          headers: {
            ar: ["نوع المتغير", "متى يُقرأ؟", "مرئي في المتصفح؟", "الاستخدام الصحيح"],
            en: ["Variable Class", "Evaluation Time", "Visible in Browser?", "Proper Usage"],
          },
          rows: [
            {
              cellsAr: [
                "`NEXT_PUBLIC_*`",
                "وقت البناء (`next build`) ويُحقن في JS",
                "نعم — علني بالكامل",
                "ثوابت عامة غير سرية مثل `NEXT_PUBLIC_BASE_PATH` أو معرّف تحليلات عام",
              ],
              cellsEn: [
                "`NEXT_PUBLIC_*`",
                "Build time (`next build`), statically inlined",
                "Yes — completely public",
                "Public build constants like `NEXT_PUBLIC_BASE_PATH` or public app version",
              ],
            },
            {
              cellsAr: [
                "متغير خادم في صفحة ثابتة (`force-static`)",
                "وقت البناء فقط",
                "لا (إلا إذا مرّرته كـ prop)",
                "مصادر محتوى وقت البناء فقط (ليست إعدادات متغيرة بين البيئات)",
              ],
              cellsEn: [
                "Server env in statically prerendered page",
                "Build time only",
                "No (unless serialized in props)",
                "Build-time CMS/static generation config only",
              ],
            },
            {
              cellsAr: [
                "متغير خادم مع `await connection()` أو `force-dynamic`",
                "وقت التشغيل (Runtime)",
                "لا — محصور بالخادم",
                "عناوين الشبكة الداخلية (`INTERNAL_API_BASE_URL`) وأسرار التكامل الخلفي",
              ],
              cellsEn: [
                "Server env with `await connection()` or `force-dynamic`",
                "Runtime (per request)",
                "No — server-only",
                "Internal backend URLs (`INTERNAL_API_BASE_URL`) and server secrets",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فحوصات الصحة (`/api/health`) وانضباط التراجع السريع (Rollback Discipline)",
          en: "Healthchecks (`/api/health`) and rollback discipline",
        },
        paragraphs: {
          ar: [
            "يعتمد منسّق الحاويات (Docker Compose أو Kubernetes أو موازن الأحمال) على نقطتي فحص متميزتين: **فحص الحيوية (Liveness)** للتحقق من أن عملية Node.js ما زالت تستجيب ولا تعاني من تجمّد، و**فحص الجاهزية (Readiness)** للتحقق من قدرة التطبيق على خدمة الطلبات (مثل الوصول إلى الخادم الخلفي ضمن مهلة صارمة). يجب أن يعيد `/api/health` استجابة JSON مقتضبة (`200` أو `503`) مع ترويسة `Cache-Control: no-store` دون كشف إصدارات مكتبات أو رسائل استثناءات خام.",
            "أما **انضباط التراجع السريع (Rollback Discipline)** فيقوم على ثلاث قواعد ذهبية: أولًا، عدم استخدام وسم `:latest` في الإنتاج مطلقًا، بل تثبيت كل إصدار ببصمة فريدة (مثل `ghcr.io/org/web:sha-8f3c1a2` أو `@sha256:...`)؛ ثانيًا، تنفيذ ترحيلات قاعدة البيانات في الخادم الخلفي بنمط **التوسيع ثم التقليص (Expand & Contract)** حتى يبقى الإصدار السابق متوافقًا مع المخطط إذا لزم التراجع؛ ثالثًا، التحقق الآلي من `/api/health` قبل تحويل حركة المرور (Blue/Green أو Rolling) وإرجاع الإصدار السابق تلقائيًا عند الفشل.",
          ],
          en: [
            "Container orchestrators and load balancers rely on crisp health endpoints: **liveness** confirms the Node.js event loop is responsive, while **readiness** confirms the app can reach critical upstream dependencies within a strict timeout. `/api/health` must set `Cache-Control: no-store`, return `200` or `503`, and never expose internal stack traces, dependency versions, or hostnames.",
            "**Rollback discipline** relies on three operational habits: (1) never deploy mutable `:latest` tags—pin immutable `git-sha` tags or `@sha256:` image digests; (2) apply backward-compatible **expand-and-contract** database migrations on the backend so the previous web container still works if rolled back; and (3) gate traffic cutover on passing `/api/health` probes so unhealthy releases abort automatically.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/app/api/health/route.ts
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface HealthPayload {
  readonly status: "ok" | "degraded";
  readonly service: "sanad-web";
  readonly checks: {
    readonly process: "up";
    readonly upstreamApi: "up" | "down" | "skipped";
  };
  readonly timestamp: string;
}

async function probeUpstreamApi(): Promise<"up" | "down" | "skipped"> {
  const baseUrl = process.env.INTERNAL_API_BASE_URL;
  if (!baseUrl) return "skipped";

  try {
    const res = await fetch(\`\${new URL(baseUrl).origin}/healthz\`, {
      method: "GET",
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });
    return res.ok ? "up" : "down";
  } catch {
    return "down";
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const checkReadiness = url.searchParams.get("mode") === "ready";
  const upstreamApi = checkReadiness ? await probeUpstreamApi() : "skipped";
  const isHealthy = upstreamApi !== "down";

  const payload: HealthPayload = {
    status: isHealthy ? "ok" : "degraded",
    service: "sanad-web",
    checks: { process: "up", upstreamApi },
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(payload, {
    status: isHealthy ? 200 : 503,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}`,
          explanation: {
            ar: "يخدم المسار `/api/health` فحص الحيوية الفوري دون تعطيل (Liveness)، بينما يفحص `/api/health?mode=ready` جاهزية الاتصال بالخادم الخلفي بمهلة `1500ms` عبر `AbortSignal.timeout` ويعيد `503` عند التعطل دون تسريب أي تفاصيل داخلية.",
            en: "`/api/health` provides fast liveness checks, while `/api/health?mode=ready` runs a 1500 ms bounded upstream probe via `AbortSignal.timeout`, returning `503` on degradation with zero internal error leakage.",
          },
          expectedOutput:
            "`GET /api/health` returns HTTP 200 `{ \"status\": \"ok\", \"checks\": { \"process\": \"up\", \"upstreamApi\": \"skipped\" } }`; `GET /api/health?mode=ready` returns HTTP 503 if the backend `/healthz` fails or times out.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اختبر مسار التراجع قبل وقوع الحادث (Rollback Drill)",
            en: "Practice rollbacks before an incident happens",
          },
          body: {
            ar: "وثّق أمر التراجع الإنتاجي في سطر واحد باستخدام بصمة الصورة السابقة المثبتة (مثل إعادة نشر `image@sha256:<previous>` عبر `docker compose up -d` أو أداة النشر)، واختبره دوريًا في بيئة Staging للتأكد من عدم وجود اعتماد على ملفات أو مخططات غير متوافقة رجعيًا.",
            en: "Keep a one-command rollback runbook pinned to the previous immutable image digest (`image@sha256:<previous>`) and rehearse it periodically in staging to verify backward compatibility.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توقّع تغيّر `NEXT_PUBLIC_*` عند تشغيل الحاوية بـ `docker run -e`",
          en: "Expecting `docker run -e NEXT_PUBLIC_...` to change an already-built Docker image",
        },
        body: {
          ar: "يُستبدل كل متغير `NEXT_PUBLIC_*` بنصه الثابت أثناء `next build` داخل حزم المتصفح؛ لذا فإن تعديله وقت تشغيل الحاوية لا يؤثر على الشيفرة المرسَلة للعميل. للإعدادات التي تتبدل بين البيئات في Docker، اقرأ متغيرات خادمية بدون `NEXT_PUBLIC_` داخل مكوّنات خادم ديناميكية (`await connection()`).",
          en: "Every `NEXT_PUBLIC_*` value is inlined during `next build`; overriding it with `docker run -e` at container startup has no effect on compiled client bundles. Use non-prefixed server env vars read inside dynamic Server Components (`await connection()`) for per-environment runtime configuration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان نسخ `.next/static` و`public` مع `.next/standalone` أو نسيان `.nojekyll` على GitHub Pages",
          en: "Forgetting to copy `.next/static` and `public` in Docker or `.nojekyll` on GitHub Pages",
        },
        body: {
          ar: "في Docker لا يضم `.next/standalone` الأصول الثابتة تلقائيًا، ما يؤدي إلى تحميل صفحات بلا تنسيقات CSS (`404` على `/_next/static/*`). وبالمثل في GitHub Pages يتجاهل Jekyll أي مجلد يبدأ بشرطة سفلية مثل `_next/` ما لم تضع ملفًا فارغًا باسم `.nojekyll` داخل مجلد `out/`.",
          en: "In Docker, omitting `.next/static` and `public` from the runner stage leaves production pages unstyled with 404s on `/_next/static/*`. On GitHub Pages, Jekyll strips underscore-prefixed folders like `_next/` unless you emit an empty `.nojekyll` file inside `out/`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إعداد `next.config.ts` ثنائي الهدف (Docker `standalone` + GitHub Pages `export`)",
          en: "Exercise 1: Dual-target `next.config.ts` (Docker `standalone` + GitHub Pages `export`)",
        },
        prompt: {
          ar: "اكتب ملف `next.config.ts` يدعم الوضع الافتراضي `standalone` للنشر عبر Docker، ويتحول إلى `output: \"export\"` مع `basePath` و`trailingSlash: true` و`images: { unoptimized: true }` فقط عندما يكون `DEPLOY_TARGET === \"github-pages\"`.",
          en: "Write `next.config.ts` defaulting to `output: \"standalone\"` for Docker, and switching to `output: \"export\"` with `basePath`, `trailingSlash: true`, and `images: { unoptimized: true }` only when `DEPLOY_TARGET === \"github-pages\"`.",
        },
        requirements: {
          ar: [
            "اقرأ `DEPLOY_TARGET` وحدد الوضع بدقة (`\"export\"` مقابل `\"standalone\"`).",
            "طبّع `GITHUB_PAGES_BASE_PATH` بحيث يبدأ بـ `/` ولا ينتهي بـ `/` (أو `undefined` إذا كان فارغًا).",
            "عطّل تحسين الصور (`unoptimized: true`) فقط في وضع التصدير الثابت.",
            "أبقِ `reactStrictMode: true` مفعلًا في كلا الوضعين.",
          ],
          en: [
            "Read `DEPLOY_TARGET` to toggle cleanly between `\"export\"` and `\"standalone\"`.",
            "Normalize `GITHUB_PAGES_BASE_PATH` to start with `/` and have no trailing `/` (or `undefined` when empty).",
            "Set `images: { unoptimized: true }` only during static export.",
            "Keep `reactStrictMode: true` enabled across both deployment modes.",
          ],
        },
        hint: {
          ar: "تذكّر إزالة الشرطات المائلة الزائدة من البداية والنهاية ثم إضافة `/` واحدة في البداية عند وجود قيمة لـ `basePath`.",
          en: "Strip leading/trailing slashes from the raw path and prepend a single `/` only when non-empty.",
        },
        solution: {
          language: "typescript",
          code: `// apps/web/next.config.ts
import type { NextConfig } from "next";

const isGitHubPages = process.env.DEPLOY_TARGET === "github-pages";

function normalizeBasePath(input?: string): string | undefined {
  const trimmed = input?.trim().replace(/^\\/+|\\/+$/g, "");
  return trimmed ? \`/\${trimmed}\` : undefined;
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: isGitHubPages ? "export" : "standalone",
  basePath: isGitHubPages
    ? normalizeBasePath(process.env.GITHUB_PAGES_BASE_PATH)
    : undefined,
  trailingSlash: isGitHubPages,
  images: {
    unoptimized: isGitHubPages,
  },
};

export default nextConfig;`,
          explanation: {
            ar: "يمنع تطبيع `basePath` أخطاء البناء الناتجة عن الشرطات المائلة المزدوجة أو اللاحقة، كما يحافظ على تشغيل تحسين الصور ووضع `standalone` في Docker.",
            en: "Normalizing `basePath` prevents malformed asset URLs on GitHub Pages while preserving Node `standalone` and image optimization in Docker.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نقطة فحص صحة `/api/health/route.ts` آمنة ومقيّدة بمهلة",
          en: "Exercise 2: Hardened, timeout-bounded `/api/health/route.ts` Route Handler",
        },
        prompt: {
          ar: "اكتب معالج `GET` في `apps/web/src/app/api/health/route.ts` يفرض التنفيذ الديناميكي (`force-dynamic`) ويفحص اتصال الخادم الخلفي بمهلة ثانية واحدة (`AbortSignal.timeout(1000)`) ويعيد `200` عند النجاح أو `503` عند الفشل دون تسريب تفاصيل الأخطاء أو عناوين الشبكة الداخلية.",
          en: "Implement a `GET` Route Handler in `apps/web/src/app/api/health/route.ts` with `force-dynamic`, a 1-second bounded backend probe (`AbortSignal.timeout(1000)`), and HTTP `200`/`503` JSON responses that never leak internal URLs or raw exceptions.",
        },
        requirements: {
          ar: [
            "صدّر `export const dynamic = \"force-dynamic\";` لمنع التخزين المؤقت لاستجابة الفحص.",
            "استخدم `AbortSignal.timeout(1000)` عند استدعاء `fetch` للخادم الخلفي.",
            "اضبط الترويسة `Cache-Control: no-store` على الاستجابة.",
            "أعد استجابة JSON مقتضبة (`status`, `upstream`, `checkedAt`) دون تضمين `INTERNAL_API_BASE_URL` أو نص الخطأ الخام.",
          ],
          en: [
            "Export `export const dynamic = \"force-dynamic\";` so health responses are never statically cached.",
            "Apply `AbortSignal.timeout(1000)` to the upstream `fetch` check.",
            "Set `Cache-Control: no-store` on the HTTP response.",
            "Return minimal JSON (`status`, `upstream`, `checkedAt`) without exposing `INTERNAL_API_BASE_URL` or raw error messages.",
          ],
        },
        hint: {
          ar: "احصر `fetch` داخل كتلة `try/catch` وأرجع `\"unreachable\"` عند أي خطأ شبكة أو انتهاء مهلة.",
          en: "Wrap the upstream `fetch` in `try/catch` and map any network failure or timeout cleanly to `\"unreachable\"`.",
        },
        solution: {
          language: "typescript",
          code: `// apps/web/src/app/api/health/route.ts
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const internalApi = process.env.INTERNAL_API_BASE_URL;
  let upstream: "ok" | "unreachable" | "unconfigured" = "unconfigured";

  if (internalApi) {
    try {
      const response = await fetch(\`\${new URL(internalApi).origin}/healthz\`, {
        method: "GET",
        cache: "no-store",
        signal: AbortSignal.timeout(1000),
      });
      upstream = response.ok ? "ok" : "unreachable";
    } catch {
      upstream = "unreachable";
    }
  }

  const healthy = upstream !== "unreachable";
  return NextResponse.json(
    {
      status: healthy ? "ok" : "degraded",
      upstream,
      checkedAt: new Date().toISOString(),
    },
    {
      status: healthy ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    },
  );
}`,
          explanation: {
            ar: "يتحكم `AbortSignal.timeout(1000)` في زمن انتظار فحص الجاهزية حتى لا تتكدس فحوصات موازن الأحمال، وتُخفى تفاصيل الشبكة الداخلية عن المستجيب الخارجي.",
            en: "`AbortSignal.timeout(1000)` prevents slow upstream hangs from stalling load-balancer probes, and internal hostnames and stack traces are never exposed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ينتج وضع `output: \"standalone\"` خادم Node مصغّرًا ومثاليًا لحاويات Docker متعددة المراحل بحجم أصغر بكثير من الصورة الكاملة.",
      "شغّل حاوية الإنتاج دائمًا بمستخدم غير جذري (`USER nextjs`) وانسخ `.next/static` و`public` صراحةً دون إدخال ملفات `.env` أو أدوات البناء.",
      "يتطلب النشر الثابت على GitHub Pages التبديل الشرطي إلى `output: \"export\"` مع `basePath` و`images: { unoptimized: true }` وملف `.nojekyll`.",
      "تُحقن متغيرات `NEXT_PUBLIC_*` وقت البناء في شيفرة المتصفح؛ استخدم متغيرات خادمية بدون البادئة مع `await connection()` للقراءة الديناميكية وقت التشغيل.",
      "اقرن فحص الصحة (`/api/health` بمهلة محددة) ببصمات صور ثابتة (`@sha256:`) وترحيلات متوافقة رجعيًا لضمان تراجع فوري وآمن عند أي عطل.",
    ],
    takeawaysEn: [
      "`output: \"standalone\"` traces minimal Node runtime dependencies, producing lean multi-stage Docker images.",
      "Always run production containers as a non-root user (`USER nextjs`), copy `.next/static` and `public` explicitly, and keep `.env` files and build tools out of the runner image.",
      "GitHub Pages static hosting requires conditional `output: \"export\"`, a normalized `basePath`, `images: { unoptimized: true }`, and a `.nojekyll` file.",
      "`NEXT_PUBLIC_*` variables are statically inlined at build time; use server-only runtime env vars with `await connection()` for build-once container promotion.",
      "Pair bounded `/api/health` checks with immutable image digests and backward-compatible migrations for fast, safe rollbacks.",
    ],
    glossary: [
      {
        term: "`output: \"standalone\"`",
        definition: {
          ar: "وضع بناء في Next.js ينتج مجلدًا مستقلًا يحتوي على `server.js` والحد الأدنى فقط من ملفات `node_modules` اللازمة لتشغيل الإنتاج في Docker.",
          en: "A Next.js build mode that outputs a self-contained folder with `server.js` and only the traced `node_modules` files required for Docker/Node production.",
        },
      },
      {
        term: "`output: \"export\"`",
        definition: {
          ar: "وضع تصدير ثابت ينتج ملفات HTML وCSS وJS خالصة في مجلد `out/` للاستضافة على خوادم ملفات ثابتة مثل GitHub Pages دون عملية Node.",
          en: "A static-site generation mode that outputs plain HTML, CSS, and JS into `out/` for static hosts like GitHub Pages with no Node.js runtime.",
        },
      },
      {
        term: "Multi-stage Non-Root Dockerfile",
        definition: {
          ar: "ملف بناء حاويات يفصل مراحل التثبيت والبناء عن مرحلة التشغيل النهائية التي تعمل بمستخدم محدود الصلاحيات لتقليل الحجم وسطح الهجوم.",
          en: "A Dockerfile separating dependency installation and compilation from a minimal final runtime stage executed as an unprivileged non-root user.",
        },
      },
      {
        term: "Liveness vs Readiness Probe",
        definition: {
          ar: "فحص الحيوية يتحقق من استجابة العملية نفسها، بينما يتحقق فحص الجاهزية من قدرتها على استقبال حركة المرور والتواصل مع التبعيات الحرجة.",
          en: "Liveness probes check whether the process is alive, whereas readiness probes confirm the instance can serve live traffic and reach critical upstreams.",
        },
      },
      {
        term: "Immutable Image Digest (`@sha256:`)",
        definition: {
          ar: "معرّف تشفيري ثابت لا يتغير لصورة حاوية بعينها، يضمن تطابق النسخة المنشورة وإمكانية التراجع الدقيق مقارنةً بالوسوم المتحركة مثل `:latest`.",
          en: "A content-addressed cryptographic identifier for a specific container image, guaranteeing deterministic deployments and exact rollbacks unlike mutable `:latest` tags.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Production Deployment Configuration & Healthcheck Summary (Next.js 15/16)
export type DeployMode = "standalone" | "export";

export interface DeploymentPlan {
  readonly mode: DeployMode;
  readonly basePath?: string;
  readonly requiresNodeServer: boolean;
  readonly nonRootUser: string;
  readonly healthEndpoint: string | null;
}

export function createDeploymentPlan(
  mode: DeployMode,
  repoBasePath?: string,
): DeploymentPlan {
  if (mode === "export") {
    const clean = repoBasePath?.replace(/^\\/+|\\/+$/g, "");
    return {
      mode: "export",
      basePath: clean ? \`/\${clean}\` : undefined,
      requiresNodeServer: false,
      nonRootUser: "n/a (static host)",
      healthEndpoint: null,
    };
  }

  return {
    mode: "standalone",
    requiresNodeServer: true,
    nonRootUser: "nextjs (uid=1001, gid=1001)",
    healthEndpoint: "/api/health",
  };
}

export const dockerPlan = createDeploymentPlan("standalone");
export const ghPagesPlan = createDeploymentPlan("export", "/sanad-academy/");`,
    quiz: [
      {
        questionAr:
          "بعد بناء صورة Docker لتطبيق Next.js بوضع `output: \"standalone\"` ونسخ `.next/standalone` فقط إلى مرحلة `runner`، ظهرت الصفحات في الإنتاج بلا تنسيقات CSS مع أخطاء `404` على `/_next/static/*`. ما السبب الأرجح؟",
        questionEn:
          "After building a Docker image with `output: \"standalone\"` and copying only `.next/standalone` into the `runner` stage, production pages load unstyled with 404s on `/_next/static/*`. What is the most likely cause?",
        optionsAr: [
          "تعطّل `reactStrictMode` داخل `next.config.ts`",
          "استخدام Node.js 22 بدلًا من Node.js 18",
          "عدم نسخ مجلدي `.next/static` و`public` صراحةً إلى مرحلة `runner`، لأن وضع `standalone` لا ينسخهما تلقائيًا",
          "تفعيل مستخدم غير جذري (`USER nextjs`) يمنع قراءة ملفات CSS",
        ],
        optionsEn: [
          "`reactStrictMode` was disabled in `next.config.ts`",
          "Node.js 22 was used instead of Node.js 18",
          "`.next/static` and `public` were not explicitly copied into the `runner` stage because `standalone` omits them by default",
          "Switching to non-root `USER nextjs` blocks CSS serving",
        ],
        answer: 2,
        explanationAr:
          "يتعمد Next.js عدم نسخ `.next/static` و`public` داخل `.next/standalone` لإتاحة خدمتهما عبر CDN؛ وعند الخدمة المباشرة من Docker يجب نسخهما صراحةً مع `--chown=nextjs:nodejs`.",
        explanationEn:
          "Next.js intentionally excludes `.next/static` and `public` from `.next/standalone` for optional CDN offloading; self-hosted Docker runners must copy both directories explicitly with proper ownership.",
      },
      {
        questionAr:
          "بنى الفريق صورة Docker بتمرير `NEXT_PUBLIC_API_URL=https://staging.example.com` وقت `next build`، ثم شغّل الصورة نفسها في الإنتاج عبر `docker run -e NEXT_PUBLIC_API_URL=https://api.example.com`. أي عنوان سيستدعيه المتصفح؟",
        questionEn:
          "A team builds a Docker image with `NEXT_PUBLIC_API_URL=https://staging.example.com` during `next build`, then runs that same image in production with `docker run -e NEXT_PUBLIC_API_URL=https://api.example.com`. Which URL will browser bundles call?",
        optionsAr: [
          "`https://staging.example.com` لأن `NEXT_PUBLIC_*` تُحقن نصيًا في حزم العميل أثناء `next build` ولا تتغير وقت التشغيل",
          "`https://api.example.com` لأن متغيرات `docker run -e` تستبدل دائمًا ملفات JavaScript المجمَّعة",
          "سيرفض Next.js الإقلاع ويرمي خطأ تعارض في البيئة",
          "سيختار المتصفح العنوان الأسرع تلقائيًا",
        ],
        optionsEn: [
          "`https://staging.example.com`, because `NEXT_PUBLIC_*` values are statically inlined into client bundles at `next build` time",
          "`https://api.example.com`, because `docker run -e` dynamically rewrites compiled client JS",
          "Next.js refuses to start and throws a mismatch error",
          "The browser automatically chooses the faster origin",
        ],
        answer: 0,
        explanationAr:
          "تُستبدل متغيرات `NEXT_PUBLIC_*` بقيمتها الثابتة وقت البناء داخل شيفرة المتصفح؛ لتغيير الإعدادات بين البيئات في الحاوية نفسها استخدم متغيرات خادمية وقت التشغيل مع `await connection()`.",
        explanationEn:
          "`NEXT_PUBLIC_*` variables are replaced with literal strings at build time; runtime container configuration requires server-only env vars read dynamically at request time.",
      },
      {
        questionAr:
          "أي مجموعة إعدادات مطلوبة لنشر تطبيق Next.js كـموقع ثابت على GitHub Pages تحت المسار `/sanad-academy`؟",
        questionEn:
          "Which configuration combination is required to deploy a Next.js app as a static site to GitHub Pages under `/sanad-academy`?",
        optionsAr: [
          "`output: \"standalone\"` مع خادم Node داخل GitHub Actions",
          "`output: \"export\"` مع `basePath: \"/sanad-academy\"` و`images: { unoptimized: true }` وملف `.nojekyll` في مجلد النشر",
          "تفعيل `Server Actions` وتمرير أسرار قاعدة البيانات في `NEXT_PUBLIC_*`",
          "تشغيل `pnpm dev` مباشرةً فوق GitHub Pages",
        ],
        optionsEn: [
          "`output: \"standalone\"` with a persistent Node server inside GitHub Actions",
          "`output: \"export\"`, `basePath: \"/sanad-academy\"`, `images: { unoptimized: true }`, and a `.nojekyll` file in the published directory",
          "Enabling Server Actions and placing database credentials in `NEXT_PUBLIC_*`",
          "Running `pnpm dev` directly on GitHub Pages",
        ],
        answer: 1,
        explanationAr:
          "لا يشغّل GitHub Pages خادم Node، لذلك يلزم `output: \"export\"` و`basePath` و`images: { unoptimized: true }` وملف `.nojekyll` حتى لا يحجب Jekyll مجلد `_next/`.",
        explanationEn:
          "GitHub Pages serves static files only, so it requires `output: \"export\"`, matching `basePath`, `images: { unoptimized: true }`, and `.nojekyll` so `_next/` assets are served.",
      },
      {
        questionAr:
          "ما الممارسة الأكثر أمانًا وموثوقية لتشغيل حاوية Next.js وإتاحة التراجع الفوري (Rollback) في الإنتاج؟",
        questionEn:
          "Which practice provides the strongest container security and rollback reliability in production?",
        optionsAr: [
          "تشغيل الحاوية بـ `USER root` ووسم الصورة بـ `:latest` لتبسيط أوامر النشر",
          "نسخ ملف `.env` الإنتاجي داخل الصورة النهائية لتجنب تهيئة الخادم",
          "إرجاع رسائل استثناءات قاعدة البيانات الكاملة من `/api/health` لتسهيل التشخيص",
          "تشغيل الحاوية بمستخدم غير جذري (`USER nextjs`) على صورة متعددة المراحل خالية من الأسرار، وتثبيت بصمات صور ثابتة (`@sha256:`) مع فحص `/api/health` بمهلة محددة",
        ],
        optionsEn: [
          "Running as `USER root` and deploying the mutable `:latest` tag for convenience",
          "Baking the production `.env` file directly into the final Docker image",
          "Returning full database exception stack traces from `/api/health`",
          "Running as non-root `USER nextjs` in a minimal multi-stage image with zero baked secrets, pinning immutable `@sha256:` digests, and gating rollouts on timeout-bounded `/api/health` probes",
        ],
        answer: 3,
        explanationAr:
          "تقليل الصلاحيات وسطح الصورة يمنع تصعيد الامتيازات وتسرب الأسرار، بينما يتيح تثبيت البصمات الثابتة وفحوصات الصحة المحددة بالمهلة تراجعًا دقيقًا وفوريًا عند أي عطل.",
        explanationEn:
          "Non-root execution and secret-free multi-stage images minimize attack surface, while immutable digests and timeout-bounded `/api/health` checks enable deterministic, rapid rollbacks.",
      },
    ],
  },
  {
    slug: "nextjs-capstone-bilingual-lms",
    titleAr: "المشروع الختامي: منصة تعليمية ثنائية اللغة بـNext.js App Router",
    titleEn: "Capstone: bilingual RTL/LTR learning platform in Next.js App Router",
    summaryAr:
      "دمج جميع مفاهيم المسار لبناء منصة تعليمية إنتاجية ثنائية اللغة (العربية RTL والإنجليزية LTR) بـ Next.js 15/16 App Router: توجيه `/[locale]` وصفحات RSC مع جزر عميل رقيقة (Thin Client Islands)، وبوابة إتقان الوحدات بنسبة ≥ 60% بتصحيح خادمي صارم، وعميل OpenAPI واعٍ بـ CSRF وملفات تعريف الارتباط `HttpOnly`، وتوليد `sitemap.ts` و`robots.ts` مع روابط `hreflang`، والتحقق الآلي بـ Vitest وPlaywright وقائمة فحص الأمن الإنتاجي.",
    summaryEn:
      "Synthesizing the full curriculum into a production bilingual (Arabic RTL / English LTR) learning platform in the Next.js 15/16 App Router: `/[locale]` routing, Server Component pages paired with thin Client Islands, server-enforced ≥ 60% module gating, a CSRF-aware OpenAPI client over `HttpOnly` session cookies, static `sitemap.ts`/`robots.ts` SEO with `hreflang`, automated Vitest and Playwright verification, and a production security checklist.",
    duration: "120 دقيقة",
    source: "https://nextjs.org/docs/app/guides/internationalization",
    prerequisitesAr: [
      "إتمام دروس الوحدتين الأولى والثانية ودروس التدويل والأمن والـ Monorepo والنشر في الوحدة الثالثة.",
      "إتقان TypeScript الصارم وTailwind CSS بالخصائص المنطقية (`ms-*`, `pe-*`, `text-start`) ومعايير إمكانية الوصول (WCAG).",
      "فهم آليات المصادقة الخادمية بـ `HttpOnly` Cookies وحماية CSRF واختبارات Vitest وPlaywright.",
    ],
    prerequisitesEn: [
      "Completion of Units 1–2 and the earlier Unit 3 lessons covering i18n, security, monorepos, and deployment.",
      "Proficiency in strict TypeScript, RTL/LTR logical Tailwind utilities (`ms-*`, `pe-*`, `text-start`), and WCAG accessibility basics.",
      "Understanding of server-side `HttpOnly` cookie auth, CSRF protection, Vitest unit tests, and Playwright E2E tests.",
    ],
    objectivesAr: [
      "بناء هيكل `/[locale]` كامل يضبط `lang` و`dir` (`rtl`/`ltr`) على الخادم، ويُبقي قواميس النصوص ومنطق الصفحات في RSC مع حصر `\"use client\"` في الجزر التفاعلية الدقيقة فقط.",
      "تطبيق بوابة إتقان الوحدات (≥ 60%) عبر عميل OpenAPI واعٍ بـ CSRF وملفات تعريف ارتباط `HttpOnly` بحيث يتم التصحيح وفتح الوحدة التالية حصريًا على الخادم.",
      "تهيئة تحسين محركات البحث الثنائي اللغة عبر `generateMetadata` (`alternates.languages`) وملفات `app/sitemap.ts` و`app/robots.ts`.",
      "كتابة اختبارات Vitest لمنطق الأعمال النقي واختبارات Playwright للتحقق من اتجاه RTL/LTR والوصولية وبوابة الـ 60%، ثم تطبيق قائمة فحص الأمن الإنتاجي قبل الإطلاق.",
    ],
    objectivesEn: [
      "Architect a `/[locale]` App Router shell setting `lang` and `dir` (`rtl`/`ltr`) on the server, keeping dictionaries and page layouts in RSCs and isolating `\"use client\"` to thin interactive islands.",
      "Implement ≥ 60% module gating through a CSRF-aware OpenAPI client using `HttpOnly` session cookies so exam grading and unit unlocking happen exclusively on the server.",
      "Configure bilingual SEO using `generateMetadata` (`alternates.languages`), static `app/sitemap.ts`, and `app/robots.ts`.",
      "Author Vitest unit tests and Playwright E2E checks covering RTL/LTR directionality, keyboard accessibility, and 60% module gating alongside a production security checklist.",
    ],
    explanationAr: [
      "يمثّل هذا المشروع الختامي التتويج العملي لكل القرارات الهندسية التي درستها طوال المسار: بناء **منصة تعليمية ثنائية اللغة (Sanad Academy LMS)** تعمل بسلاسة متكافئة بالعربية (RTL) والإنجليزية (LTR)، وتجمع بين الأداء العالي وسهولة الفهرسة والأمن غير القابل للتفاوض. يبدأ التصميم من المقطع الجذري `/[locale]` حيث يتحقق `app/[locale]/layout.tsx` من صحة اللغة (`ar` أو `en`)، ويضبط سمتي `<html lang={locale} dir={dir}>` على الخادم مباشرةً قبل وصول أي بايت JavaScript إلى المتصفح، ما يمنع وميض الاتجاه (Direction Flash) ويضمن تجربة قراءة أصيلة.",
      "لتفادي تضخم حزمة العميل، تتبع المنصة نمط **مكوّنات الخادم افتراضيًا مع جزر عميل رقيقة (RSC + Thin Client Islands)**: تُحمَّل بيانات المساق والدروس وقواميس النصوص بالكامل داخل مكوّنات الخادم (RSC)، ولا تُرسل إلى المتصفح إلا الجزر التفاعلية الضرورية فقط—مثل `LocaleSwitcher` و`ModuleExamIsland`—ومعها فقط المفاتيح النصية التي تحتاجها. كما نستخدم الخصائص المنطقية في CSS (`ps-*`, `pe-*`, `ms-*`, `border-s`) بدلًا من `left`/`right` حتى تنعكس الواجهة بدقة هندسية في الاتجاهين.",
      "أما العمود الفقري الوظيفي والأمني للمنصة فهو **بوابة إتقان الوحدات بنسبة ≥ 60% (Module Gating)**: لا يجوز فتح الوحدة الثانية لطالب إلا بعد اجتياز اختبار الوحدة الأولى بنسبة لا تقل عن 60%. وفي الممارسة الهندسية الصحيحة لا تُحسب الدرجة أبدًا داخل المتصفح ولا يُخزَّن قرار الفتح في `localStorage`؛ بل يُرسل نموذج الاختبار إجابات الطالب عبر عميل OpenAPI واعٍ بحماية **CSRF** (`credentials: \"include\"` وترويسة `X-CSRFToken`) إلى الخادم الخلفي، حيث يصحّح الخادم الإجابات وفق مفتاح الإجابات السري، ويحفظ النتيجة في PostgreSQL، ويعيد القرار الموثَّق، ثم يستدعي العميل `router.refresh()` لإعادة تصيير حالة الفتح من الخادم.",
      "وتكتمل الجاهزية الإنتاجية بطبقتين متوازيتين: **قابلية الاكتشاف (SEO)** عبر `app/sitemap.ts` و`app/robots.ts` وروابط `hreflang` ثنائية اللغة التي تفهرس صفحات المساقات العامة وتحجب مسارات الطالب الخاصة، و**التحقق الآلي** الذي يجمع بين Vitest للوحدات المنطقية النقية، وPlaywright لاختبار المسارات الحرجة في المتصفح (تبديل RTL/LTR، التنقل بلوحة المفاتيح، وتدفق بوابة الـ 60%)، متوَّجًا بقائمة فحص أمنية وجودة شاملة قبل الإطلاق.",
    ],
    explanationEn: [
      "This capstone integrates every architectural discipline across the curriculum into a production-ready **bilingual Learning Management System (LMS)** supporting Arabic (RTL) and English (LTR) as first-class experiences. The foundation is the `/[locale]` segment: `app/[locale]/layout.tsx` validates `locale` (`ar` or `en`) and sets `<html lang={locale} dir={dir}>` directly on the server before any JavaScript executes, eliminating layout direction flash and ensuring screen readers announce the correct language immediately.",
      "To keep browser bundles lean, the platform follows the **RSC + Thin Client Islands** architecture: course catalogs, lesson bodies, and translation dictionaries load strictly inside Server Components, passing only minimal localized strings down to small `\"use client\"` leaves such as `LocaleSwitcher` and `ModuleExamIsland`. All layout spacing uses logical CSS properties (`ps-*`, `pe-*`, `ms-*`, `border-s`) rather than physical `left`/`right` utilities so RTL and LTR mirror seamlessly.",
      "The core domain and security invariant is **≥ 60% Module Gating**: Unit 2 unlocks only after the learner scores at least 60% on Unit 1's checkpoint exam. Crucially, grading never happens in the browser and unlock state is never trusted from `localStorage`. Instead, the exam island submits raw answer selections through a **CSRF-aware OpenAPI client** (`credentials: \"include\"` plus `X-CSRFToken`) over `HttpOnly` session cookies; the backend grades against server-held answer keys, persists the attempt in PostgreSQL, returns the authoritative verdict, and the island triggers `router.refresh()` so Server Components reflect the unlocked unit.",
      "Production polish finishes with two complementary layers: **bilingual SEO** via `generateMetadata` (`alternates.languages`), `app/sitemap.ts`, and `app/robots.ts` (indexing public courses while disallowing private student dashboards), and **automated verification** combining Vitest unit tests, Playwright E2E checks for RTL/LTR, accessibility, and 60% gating, and a strict pre-release security checklist.",
    ],
    sections: [
      {
        title: {
          ar: "توجيه `/[locale]` ثنائي اللغة (RTL/LTR) ومكوّنات الخادم مع جزر العميل الرقيقة",
          en: "Bilingual `/[locale]` App Router (RTL/LTR) with RSC pages and thin Client Islands",
        },
        paragraphs: {
          ar: [
            "في Next.js 15/16 تكون الخاصية `params` غير متزامنة (`Promise<{ locale: string }>`). يتحقق `app/[locale]/layout.tsx` من أن `locale` يطابق `\"ar\"` أو `\"en\"` وإلا يستدعي `notFound()`، ويصدّر `generateStaticParams` لتوليد كلا المسارين، ويحمّل القاموس على الخادم لتمرير النصوص الضرورية فقط إلى جزيرة تبديل اللغة `LocaleSwitcher`.",
            "لاحظ استخدام خصائص Tailwind المنطقية (`border-s`, `ps-4`, `ms-auto`, `text-start`) وسمات الوصولية (`aria-label`, `dir`, `lang`)، مع وضع علامة `\"use client\"` في أصغر مكوّن تفاعلي ممكن حتى يظل باقي التخطيط وصفحات الدروس صفرية الحجم في حزمة JavaScript المرسَلة للمتصفح.",
          ],
          en: [
            "In Next.js 15/16, `params` is asynchronous (`Promise<{ locale: string }>`). `app/[locale]/layout.tsx` awaits and narrows `locale` to `\"ar\" | \"en\"` (calling `notFound()` otherwise), exports `generateStaticParams` for both locales, sets `<html lang={locale} dir={dir}>`, and loads server dictionaries so only minimal label strings cross into thin Client Islands like `LocaleSwitcher`.",
            "Every spacing and border utility uses logical directions (`border-s`, `ps-4`, `ms-auto`, `text-start`) paired with semantic landmarks and ARIA labels, guaranteeing identical visual polish in Arabic RTL and English LTR while keeping the JavaScript footprint tiny.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// apps/web/src/app/[locale]/layout.tsx (Server Component)
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";

export const SUPPORTED_LOCALES = ["ar", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

const NAV_COPY: Record<Locale, { brand: string; switchLabel: string; skip: string }> = {
  ar: {
    brand: "أكاديمية سند",
    switchLabel: "Switch to English",
    skip: "تخطَّ إلى المحتوى الرئيسي",
  },
  en: {
    brand: "Sanad Academy",
    switchLabel: "التبديل إلى العربية",
    skip: "Skip to main content",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dir = locale === "ar" ? "rtl" : "ltr";
  const copy = NAV_COPY[locale];

  return (
    <html lang={locale} dir={dir}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-white"
        >
          {copy.skip}
        </a>
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <span className="text-lg font-bold text-start">{copy.brand}</span>
            <LocaleSwitcher
              currentLocale={locale}
              switchLabel={copy.switchLabel}
            />
          </div>
        </header>
        <main id="main-content" className="mx-auto max-w-6xl px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}`,
          explanation: {
            ar: "يضبط التخطيط الجذري `lang` و`dir` على الخادم ويدعم رابط تخطي المحتوى لمستخدمي لوحة المفاتيح (`focus:start-4`)، ويمرّر فقط نص زر التبديل إلى جزيرة العميل الرقيقة `LocaleSwitcher` بدل إرسال كامل القواميس للمتصفح.",
            en: "The root Server Layout sets `lang` and `dir` on the server, provides a keyboard skip-link using logical positioning (`focus:start-4`), and passes only a single label string into the thin `LocaleSwitcher` Client Island.",
          },
          expectedOutput:
            "Visiting `/ar/courses/nextjs` renders `<html lang=\"ar\" dir=\"rtl\">` with RTL-mirrored logical spacing; visiting `/en/courses/nextjs` renders `<html lang=\"en\" dir=\"ltr\">` with zero layout flash.",
        },
        table: {
          title: {
            ar: "توزيع المسؤوليات المعمارية في المنصة التعليمية الثنائية اللغة",
            en: "Architectural responsibility split in the bilingual LMS",
          },
          headers: {
            ar: ["الطبقة", "نوع التنفيذ", "المسؤولية الأساسية"],
            en: ["Layer", "Execution Mode", "Primary Responsibility"],
          },
          rows: [
            {
              cellsAr: [
                "`app/[locale]/layout.tsx` وصفحات المساقات والدروس",
                "Server Components (RSC)",
                "ضبط `dir`/`lang`، تحميل القواميس، قراءة حالة الفتح الموثَّقة من الخادم، وتوليد SEO",
              ],
              cellsEn: [
                "`app/[locale]/layout.tsx` & course/lesson pages",
                "Server Components (RSC)",
                "Set `dir`/`lang`, load dictionaries, fetch server-verified unlock status, generate SEO",
              ],
            },
            {
              cellsAr: [
                "`LocaleSwitcher` و`ModuleExamIsland`",
                "Thin Client Islands (`\"use client\"`)",
                "تبديل اللغة، إدارة اختيارات الطالب قبل الإرسال، واستدعاء `router.refresh()` بعد الرد الخادمي",
              ],
              cellsEn: [
                "`LocaleSwitcher`, `ModuleExamIsland`",
                "Thin Client Islands (`\"use client\"`)",
                "Locale toggle, radio answer state before submit, and `router.refresh()` after server verdict",
              ],
            },
            {
              cellsAr: [
                "خادم Django / REST خلف عقد OpenAPI",
                "Backend Service + PostgreSQL",
                "تصحيح الاختبار بمفتاح الإجابات السري، تطبيق قاعدة ≥ 60%، وإصدار جلسات `HttpOnly` ورموز CSRF",
              ],
              cellsEn: [
                "Django / REST backend behind OpenAPI contract",
                "Backend Service + PostgreSQL",
                "Grade exams with server-held answer keys, enforce ≥ 60% unlock, manage `HttpOnly` sessions and CSRF",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بوابة إتقان الوحدات (≥ 60%) وعميل OpenAPI الواعي بـ CSRF و`HttpOnly` Cookies",
          en: "≥ 60% module gating and CSRF-aware OpenAPI client over `HttpOnly` cookies",
        },
        paragraphs: {
          ar: [
            "تُعدّ بوابة الإتقان بنسبة ≥ 60% قاعدة أعمال أمنية لا مجرد تفصيل واجهة: عندما يُنهي الطالب اختبار الوحدة الأولى، يُرسل `ModuleExamIsland` مصفوفة الاختيارات الخام فقط (`answers: number[]`) عبر عميل OpenAPI مضبوط بـ `credentials: \"include\"` (لإرسال ملف تعريف الجلسة `HttpOnly` تلقائيًا دون قراءته بـ JavaScript) وترويسة `X-CSRFToken` المقروءة من ملف تعريف CSRF غير السري (`csrftoken`) الذي يصدره خادم Django.",
            "يحتفظ الخادم الخلفي وحده بمفاتيح الإجابات الصحيحة، فيحسب النسبة المئوية، ويتحقق مما إذا كانت `scorePercent >= 60`، ويسجّل فتح الوحدة التالية في قاعدة البيانات، ويعيد استجابة OpenAPI مكتوبة بالأنواع (`ExamAttemptResultDTO`). وبالتوازي، يتحقق ملف `app/[locale]/courses/[slug]/units/[unitNumber]/page.tsx` على الخادم عند كل زيارة من أن الوحدة مفتوحة فعلًا للطالب، فإذا حاول مستخدم القفز مباشرةً إلى رابط الوحدة الثانية عبر المتصفح دون اجتياز الأولى يعيد الخادم توجيهه أو يمنع الوصول فورًا.",
          ],
          en: [
            "The ≥ 60% module unlock gate is a server-enforced business invariant, never a UI-only toggle. When a learner submits a unit exam, `ModuleExamIsland` sends only the raw selected option indices (`answers: number[]`) via an OpenAPI client configured with `credentials: \"include\"` (automatically attaching the `HttpOnly` session cookie without JavaScript ever touching it) and `X-CSRFToken` read from Django's non-HttpOnly CSRF cookie.",
            "Only the backend holds the authoritative answer key: it computes `scorePercent`, evaluates `scorePercent >= 60`, persists the unlock state in PostgreSQL, and returns a typed `ExamAttemptResultDTO`. Simultaneously, every unit page Server Component checks the backend's authoritative unlock status on the server—blocking direct URL navigation to Unit 2 until Unit 1 is genuinely passed.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/lib/api/csrf-openapi-client.ts
// Contract DTOs imported from @sanad/api-contract in the monorepo
export interface SubmitExamRequestDTO {
  readonly unitCode: string;
  readonly answers: readonly number[];
}

export interface ExamAttemptResultDTO {
  readonly attemptId: string;
  readonly scorePercent: number;
  readonly passThresholdPercent: 60;
  readonly passed: boolean;
  readonly unlockedNextUnitCode: string | null;
}

export function readCookieValue(cookieHeader: string, name: string): string | null {
  const prefix = \`\${name}=\`;
  for (const part of cookieHeader.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

export async function submitModuleExam(
  apiBaseUrl: string,
  courseSlug: string,
  payload: SubmitExamRequestDTO,
): Promise<ExamAttemptResultDTO> {
  const csrfToken =
    typeof document !== "undefined"
      ? readCookieValue(document.cookie, "csrftoken")
      : null;

  if (!csrfToken) {
    throw new Error("Missing CSRF token cookie; cannot submit exam safely");
  }

  const response = await fetch(
    \`\${apiBaseUrl}/api/v1/courses/\${encodeURIComponent(courseSlug)}/exams/submit\`,
    {
      method: "POST",
      credentials: "include", // Sends HttpOnly session cookie automatically
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-CSRFToken": csrfToken,
      },
      body: JSON.stringify(payload),
    },
  );

  if (response.status === 401) {
    throw new Error("AUTH_REQUIRED");
  }
  if (!response.ok) {
    throw new Error(\`Exam submission failed: HTTP \${response.status}\`);
  }

  return (await response.json()) as ExamAttemptResultDTO;
}`,
          explanation: {
            ar: "يرسل `submitModuleExam` اختيارات الطالب الخام فقط مع `credentials: \"include\"` و`X-CSRFToken` دون إرسال أي درجة محسوبة محليًا، ويعيد القرار الموثَّق من الخادم حول اجتياز عتبة 60% وفتح الوحدة التالية.",
            en: "`submitModuleExam` posts only raw learner choices with `credentials: \"include\"` and `X-CSRFToken`, never trusting client-computed grades, and returns the server's authoritative ≥ 60% pass/unlock DTO.",
          },
          expectedOutput:
            "Submitting valid answers sends `POST /api/v1/courses/nextjs/exams/submit` with the `HttpOnly` session cookie and `X-CSRFToken`, returning `{ scorePercent: 80, passThresholdPercent: 60, passed: true, unlockedNextUnitCode: \"unit-2\" }`.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: التصحيح الخادمي لعتبة 60% وملفات تعريف `HttpOnly` وحماية CSRF",
            en: "Security rule: server-side 60% exam grading, `HttpOnly` cookies, and CSRF protection",
          },
          body: {
            ar: "لا تُرسل مفاتيح إجابات الاختبار النهائي للوحدة إلى المتصفح، ولا تقبل أبدًا حقولًا مثل `scorePercent` أو `passed: true` من طلب العميل، ولا تخزّن رمز الجلسة في `localStorage` المعرَّض لهجمات XSS. احفظ الجلسات حصريًا في ملفات تعريف ارتباط `HttpOnly; Secure; SameSite=Lax`، وافرض التحقق من `X-CSRFToken` في كل طلب مُغيِّر للحالة (`POST`/`PATCH`/`DELETE`)، وتحقّق من حالة فتح الوحدة على الخادم في كل صفحة محمية.",
            en: "Never ship graded exam answer keys to the browser, never accept client-submitted `scorePercent` or `passed: true` flags, and never store session tokens in `localStorage` where XSS can steal them. Keep sessions strictly in `HttpOnly; Secure; SameSite=Lax` cookies, require `X-CSRFToken` on every state-changing request, and re-verify module unlock authorization on the server for every gated route.",
          },
        },
      },
      {
        title: {
          ar: "تحسين محركات البحث الثنائي اللغة (`sitemap.ts` و`robots.ts` و`hreflang`)",
          en: "Bilingual static SEO (`sitemap.ts`, `robots.ts`, and `hreflang` metadata)",
        },
        paragraphs: {
          ar: [
            "لكي تفهرس محركات البحث النسختين العربية والإنجليزية من كل مساق ودرس دون عدّهما محتوى مكررًا، نستخدم اتفاقيات الملفات المدمجة في App Router: يولّد `app/sitemap.ts` خريطة الموقع المتضمنة روابط `/ar/...` و`/en/...` مع كائن `alternates.languages` (توسيم `hreflang`) لكل مسار، بينما يصرّح `app/robots.ts` بوضوح بالمسارات العامة المسموح بفهرستها ويحجب المسارات الخاصة مثل `/api/` و`/ar/dashboard/` و`/en/dashboard/`.",
            "وعلى مستوى كل صفحة مساق أو درس، تُعيد دالة `generateMetadata` عنوانًا ووصفًا مترجمَين مع `alternates.canonical` و`alternates.languages`، مع استخدام `SITE_ORIGIN` ثابت ومُحقَّق منه حتى لا تظهر روابط نسبية أو روابط `localhost` في خريطة الموقع الإنتاجية.",
          ],
          en: [
            "To help search engines index both Arabic and English editions of every public course and lesson without duplicate-content penalties, leverage App Router metadata file conventions: `app/sitemap.ts` enumerates every localized route with `alternates.languages` (`hreflang`) mappings, while `app/robots.ts` explicitly permits public catalog paths and disallows private areas such as `/api/`, `/ar/dashboard/`, and `/en/dashboard/`.",
            "At the route level, `generateMetadata` outputs localized titles, descriptions, `alternates.canonical`, and `alternates.languages` anchored to a validated canonical `SITE_ORIGIN`—ensuring `localhost` URLs never leak into production sitemaps.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/app/sitemap.ts
import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sanad.academy";
const PUBLIC_COURSE_SLUGS = ["html", "css", "javascript", "typescript", "nextjs"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const slug of PUBLIC_COURSE_SLUGS) {
    const arUrl = \`\${SITE_URL}/ar/courses/\${slug}\`;
    const enUrl = \`\${SITE_URL}/en/courses/\${slug}\`;

    entries.push(
      {
        url: arUrl,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates: { languages: { ar: arUrl, en: enUrl } },
      },
      {
        url: enUrl,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates: { languages: { ar: arUrl, en: enUrl } },
      },
    );
  }

  return entries;
}

// apps/web/src/app/robots.ts
export function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/ar/", "/en/"],
        disallow: ["/api/", "/ar/dashboard/", "/en/dashboard/", "/ar/attempts/", "/en/attempts/"],
      },
    ],
    sitemap: \`\${SITE_URL}/sitemap.xml\`,
  };
}`,
          explanation: {
            ar: "تولّد الدالة `sitemap` روابط ثنائية اللغة متبادلة بـ `alternates.languages` لتعريف محركات البحث بتكافؤ النسختين العربية والإنجليزية، بينما يمنع `robots` زحف المحركات إلى مسارات API ومحاولات الطلاب الخاصة.",
            en: "`sitemap()` emits reciprocal `alternates.languages` (`hreflang`) entries linking Arabic and English course URLs, while `robots()` keeps `/api/` and private student routes out of search indexes.",
          },
          expectedOutput:
            "`GET /sitemap.xml` serves valid XML with `xhtml:link rel=\"alternate\" hreflang=\"ar\"/\"en\"` entries, and `GET /robots.txt` disallows `/api/` and dashboard routes while pointing to `/sitemap.xml`.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "التوافق مع وضع التصدير الثابت (`output: \"export\"`)",
            en: "Static export compatibility for `sitemap.ts` and `robots.ts`",
          },
          body: {
            ar: "عند البناء بوضع `output: \"export\"` لـ GitHub Pages، أضف السطر `export const dynamic = \"force-static\";` داخل `sitemap.ts` و`robots.ts` حتى يولّد Next.js ملفي `sitemap.xml` و`robots.txt` كملفات ثابتة داخل `out/` دون الحاجة إلى خادم Node.",
            en: "When building with `output: \"export\"` for GitHub Pages, add `export const dynamic = \"force-static\";` to both `sitemap.ts` and `robots.ts` so Next.js emits static `sitemap.xml` and `robots.txt` inside `out/`.",
          },
        },
      },
      {
        title: {
          ar: "التحقق الآلي بـ Vitest وPlaywright وقائمة فحص الأمن الإنتاجي",
          en: "Automated Vitest & Playwright verification and production security checklist",
        },
        paragraphs: {
          ar: [
            "يعتمد التحقق الهندسي الناضج على هرم اختبارات متوازن: نختبر بالسرعة القصوى عبر **Vitest** القواعد النقية غير المعتمدة على المتصفح (مثل التحقق من اللغة، وتنسيق روابط التبديل، وقراءة ملف تعريف `csrftoken`، وحساب ملخص التقدم)، بينما نخصّص **Playwright** للرحلات الحقيقية الشاملة في المتصفح (E2E): التحقق من أن `/ar/...` يضبط `dir=\"rtl\"` وأن `/en/...` يضبط `dir=\"ltr\"`، وإمكانية التنقل بلوحة المفاتيح، وتدفق اجتياز اختبار الوحدة ≥ 60% وفتح الوحدة التالية.",
            "قبل كل إصدار إنتاجي، يجب اجتياز بوابات الجودة الأربعة بلا استثناء: `pnpm lint`، و`pnpm type-check`، و`pnpm build`، ومجموعة الاختبارات الآلية، إلى جانب مراجعة قائمة الأمن الإنتاجي (ترويسات CSP/HSTS/X-Content-Type-Options، وعدم تسرب الأسرار، وعزل الحاويات بمستخدم غير جذري، والتحقق من الصلاحيات على الخادم).",
          ],
          en: [
            "Reliable verification follows a balanced test pyramid: **Vitest** fast-tests pure domain modules (locale narrowing, cookie parsing, localized path switching, and progress state selectors) in milliseconds, while **Playwright** validates real browser behavior end-to-end—verifying `<html dir=\"rtl\" lang=\"ar\">` vs `<html dir=\"ltr\" lang=\"en\">`, keyboard focus navigation, and the ≥ 60% unit exam unlock flow.",
            "Every release must pass the full verification gate—`pnpm lint`, `pnpm type-check`, `pnpm build`, Vitest, and Playwright—followed by a structured production security checklist covering HTTP security headers, server-side authorization, non-root containers, and zero secret exposure.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// 1. Vitest unit test: apps/web/src/lib/api/__tests__/csrf-openapi-client.test.ts
import { describe, expect, it } from "vitest";
import { readCookieValue } from "../csrf-openapi-client";

describe("readCookieValue", () => {
  it("extracts csrftoken accurately without matching similar prefixes", () => {
    const header = "theme=dark; my_csrftoken=wrong; csrftoken=abc123%3D; lang=ar";
    expect(readCookieValue(header, "csrftoken")).toBe("abc123=");
    expect(readCookieValue(header, "missing")).toBeNull();
  });
});

// 2. Playwright E2E spec: apps/web/e2e/bilingual-lms.spec.ts
import { expect, test } from "@playwright/test";

test.describe("Bilingual LMS RTL/LTR and 60% gating", () => {
  test("renders Arabic RTL and switches cleanly to English LTR", async ({ page }) => {
    await page.goto("/ar/courses/nextjs");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

    await page.getByRole("button", { name: "Switch to English" }).click();
    await expect(page).toHaveURL(/\\/en\\/courses\\/nextjs$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  });

  test("unlocks Unit 2 only after server confirms >= 60% exam pass", async ({ page }) => {
    await page.route("**/api/v1/courses/nextjs/exams/submit", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          attemptId: "att_901",
          scorePercent: 80,
          passThresholdPercent: 60,
          passed: true,
          unlockedNextUnitCode: "unit-2",
        }),
      });
    });

    await page.goto("/en/courses/nextjs/units/unit-1/exam");
    await page.getByRole("button", { name: /submit exam/i }).click();
    await expect(page.getByRole("status")).toContainText("80%");
  });
});`,
          explanation: {
            ar: "يتحقق اختبار Vitest من دقة استخلاص `csrftoken` دون التباس مع أسماء متشابهة، بينما يتحقق Playwright في متصفح حقيقي من تبديل `dir=\"rtl\"`/`dir=\"ltr\"` ومن استجابة الواجهة للقرار الخادمي لاجتياز عتبة 60%.",
            en: "Vitest validates exact `csrftoken` cookie parsing in milliseconds, while Playwright verifies real browser RTL/LTR switching and UI updates driven by the server's ≥ 60% exam verdict.",
          },
          expectedOutput:
            "`pnpm --filter @sanad/web test` passes unit specs and `pnpm --filter @sanad/web test:e2e` confirms RTL/LTR attributes, accessible roles, and the mocked server gating contract.",
        },
        table: {
          title: {
            ar: "قائمة فحص الإطلاق والأمن الإنتاجي للمشروع الختامي",
            en: "Capstone production release & security checklist",
          },
          headers: {
            ar: ["المجال", "المتطلب الإنتاجي", "آلية التحقق"],
            en: ["Domain", "Production Requirement", "Verification Method"],
          },
          rows: [
            {
              cellsAr: [
                "الأمن والمصادقة",
                "جلسات `HttpOnly; Secure; SameSite=Lax` + تحقق `X-CSRFToken` + تصحيح خادمي لعتبة 60%",
                "اختبارات تكامل API ومراجعة عدم وجود أسرار في `NEXT_PUBLIC_*` أو `localStorage`",
              ],
              cellsEn: [
                "Auth & Gating Security",
                "`HttpOnly; Secure; SameSite=Lax` cookies + `X-CSRFToken` + server-side ≥ 60% grading",
                "Backend integration tests + bundle scan confirming zero secrets in `NEXT_PUBLIC_*` or `localStorage`",
              ],
            },
            {
              cellsAr: [
                "التدويل والوصولية (i18n & A11y)",
                "كل نص عبر طبقة i18n، و`dir`/`lang` خادمي، وخصائص CSS منطقية، وتنقل كامل بلوحة المفاتيح",
                "اختبارات Playwright على `/ar/...` و`/en/...` مع فحص أدوار ARIA والتركيز",
              ],
              cellsEn: [
                "i18n & Accessibility",
                "100% i18n strings, server-set `dir`/`lang`, logical CSS, full keyboard navigation",
                "Playwright specs on `/ar/...` and `/en/...` verifying ARIA roles and focus order",
              ],
            },
            {
              cellsAr: [
                "العقد والجودة البرمجية",
                "صفر انحراف في OpenAPI، واجتياز `pnpm lint` و`pnpm type-check` و`pnpm build`",
                "خط CI حتمي بـ `--frozen-lockfile` وفحص `git diff --exit-code`",
              ],
              cellsEn: [
                "Contract & Code Quality",
                "Zero OpenAPI drift; passing `pnpm lint`, `pnpm type-check`, and `pnpm build`",
                "Deterministic CI with `--frozen-lockfile` and OpenAPI diff gate",
              ],
            },
            {
              cellsAr: [
                "النشر والموثوقية",
                "حاوية `standalone` بمستخدم `USER nextjs`، وفحص `/api/health`، وبصمات صور ثابتة",
                "اختبار تشغيل Docker وفحص `200 OK` على `/api/health` وتجربة Rollback في Staging",
              ],
              cellsEn: [
                "Deployment & Reliability",
                "Non-root `standalone` Docker image, bounded `/api/health`, immutable `@sha256:` digests",
                "Container smoke test (`200 OK` on `/api/health`) and staging rollback drill",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تطبيق بوابة الـ 60% في الواجهة فقط أو تخزين حالة الفتح في `localStorage`",
          en: "Enforcing the 60% module gate only in React state or `localStorage`",
        },
        body: {
          ar: "إذا احتسب المتصفح نتيجة الاختبار أو خزّن `unlockedUnits` في `localStorage`، يمكن لأي مستخدم فتح جميع الوحدات بسطر واحد في أدوات المطور. يجب أن يتم التصحيح وحفظ النتيجة والتحقق من أهلية الدخول للوحدة التالية حصريًا على الخادم.",
          en: "Computing exam scores in the browser or trusting `localStorage` unlock flags lets anyone bypass the 60% gate in one DevTools command. Always grade exams, persist progress, and authorize gated unit pages exclusively on the server.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وضع `\"use client\"` في `[locale]/layout.tsx` أو استخدام خصائص CSS فيزيائية (`ml-4`, `text-left`)",
          en: "Marking `[locale]/layout.tsx` as `\"use client\"` or using physical CSS utilities (`ml-4`, `text-left`)",
        },
        body: {
          ar: "تحويل التخطيط الجذري إلى مكوّن عميل يجبر إرسال قواميس اللغات وبنية التطبيق في حزمة JavaScript ويُضعف SEO وLCP؛ كما يؤدي استخدام `ml-4` و`border-l` إلى تشوّه التخطيط العربي (RTL). أبقِ `[locale]/layout.tsx` خادميًا، واعزل التفاعل في جزر صغيرة، واستخدم الخصائص المنطقية (`ms-4`, `border-s`, `text-start`).",
          en: "Adding `\"use client\"` to `[locale]/layout.tsx` ships dictionaries and layout code to the browser and degrades LCP, while physical `ml-4`/`border-l` classes break Arabic RTL symmetry. Keep the layout as an RSC, isolate thin client islands, and use logical Tailwind classes (`ms-4`, `border-s`, `text-start`).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جزيرة عميل رقيقة `LocaleSwitcher` تحافظ على المسار الحالي وتدعم الوصولية",
          en: "Exercise 1: Accessible thin Client Island `LocaleSwitcher` preserving the current path",
        },
        prompt: {
          ar: "اكتب مكوّن العميل `apps/web/src/components/LocaleSwitcher.tsx` الذي يستقبل `currentLocale` (`\"ar\" | \"en\"`) و`switchLabel` (ممرَّرًا من الخادم عبر i18n)، ويبدّل مقطع اللغة في المسار الحالي باستخدام `usePathname` و`useRouter` مع الحفاظ على المسار الفرعي (مثل `/ar/courses/nextjs` -> `/en/courses/nextjs`).",
          en: "Implement the `\"use client\"` component `apps/web/src/components/LocaleSwitcher.tsx` accepting `currentLocale` (`\"ar\" | \"en\"`) and server-supplied `switchLabel`, replacing the leading locale segment via `usePathname` and `useRouter` while preserving subpaths (`/ar/courses/nextjs` -> `/en/courses/nextjs`).",
        },
        requirements: {
          ar: [
            "ضع `\"use client\";` في السطر الأول دون استيراد أي قاموس ترجمة ثقيل.",
            "استبدل البادئة `/ar` أو `/en` بدالة نقية قابلة للاختبار بـ Vitest (`replaceLocaleInPath`).",
            "استخدم عنصر `<button type=\"button\">` دلاليًا مع `aria-label` و`lang` للغة المستهدفة.",
            "نفّذ الانتقال عبر `router.push(nextPath)` دون فقدان المسار الفرعي.",
          ],
          en: [
            "Start with `\"use client\";` and avoid importing any full translation dictionary.",
            "Extract a pure, Vitest-testable `replaceLocaleInPath(pathname, nextLocale)` helper.",
            "Render a semantic `<button type=\"button\">` with `lang` set to the target locale.",
            "Navigate via `router.push(nextPath)` preserving nested segments.",
          ],
        },
        hint: {
          ar: "انتبه لحالة المسار الجذري `/ar` نفسه (بدون مسار فرعي بعده) ليتحول إلى `/en` دون إضافة شرطة مائلة زائدة.",
          en: "Handle the root locale path `/ar` cleanly so it transforms to `/en` without leaving a stray trailing slash.",
        },
        solution: {
          language: "tsx",
          code: `"use client";

import { usePathname, useRouter } from "next/navigation";

export type Locale = "ar" | "en";

export function replaceLocaleInPath(
  pathname: string,
  nextLocale: Locale,
): string {
  const withoutLocale = pathname.replace(/^\\/(ar|en)(?=\\/|$)/, "");
  return \`/\${nextLocale}\${withoutLocale}\`;
}

interface LocaleSwitcherProps {
  readonly currentLocale: Locale;
  readonly switchLabel: string;
}

export function LocaleSwitcher({
  currentLocale,
  switchLabel,
}: LocaleSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale: Locale = currentLocale === "ar" ? "en" : "ar";

  function handleSwitch() {
    const targetPath = replaceLocaleInPath(pathname || \`/\${currentLocale}\`, nextLocale);
    router.push(targetPath);
  }

  return (
    <button
      type="button"
      lang={nextLocale}
      onClick={handleSwitch}
      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {switchLabel}
    </button>
  );
}`,
          explanation: {
            ar: "فصل الدالة النقية `replaceLocaleInPath` يسهّل اختبارها بـ Vitest، كما يبقي المكوّن جزيرة عميل رقيقة للغاية تتلقى نص الزر المترجم من مكوّن الخادم الأب.",
            en: "Extracting `replaceLocaleInPath` makes path rewriting trivially unit-testable in Vitest, while the button itself remains a minimal Client Island receiving its localized label from the parent RSC.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: منطق حالة بوابة الـ 60% مع اختبار Vitest للتحقق من فتح الوحدة التالية",
          en: "Exercise 2: Server-driven ≥ 60% gating view-model with Vitest unit tests",
        },
        prompt: {
          ar: "اكتب دالة نقية `deriveUnitGateBanner(result, locale)` تحوّل استجابة الخادم `ExamAttemptResultDTO` إلى رسالة ثنائية اللغة (`ar`/`en`) تشير إلى النتيجة وحالة فتح الوحدة التالية (اعتمادًا على حقل `result.passed` القادم من الخادم فقط)، ثم اكتب اختباري Vitest يغطيان حالتي النجاح (≥ 60%) والرسوب (< 60%).",
          en: "Write a pure helper `deriveUnitGateBanner(result, locale)` mapping a server-returned `ExamAttemptResultDTO` into a localized (`ar`/`en`) status banner relying solely on server-verified `result.passed`, plus two Vitest unit tests covering pass (≥ 60%) and retry (< 60%) outcomes.",
        },
        requirements: {
          ar: [
            "اعتمد على `result.passed` و`result.unlockedNextUnitCode` القادمين من الخادم دون إعادة تصحيح الإجابات.",
            "أعد كائنًا يحوي `tone` (`\"success\" | \"retry\"`) و`message` مترجمًا لـ `ar` و`en`.",
            "تحقّق في اختبار Vitest من الحالتين: 60% (نجاح وفتح `unit-2`) و55% (طلب إعادة المحاولة).",
            "استخدم TypeScript الصارم دون `any`.",
          ],
          en: [
            "Trust only server-returned `result.passed` and `result.unlockedNextUnitCode` without re-grading answers client-side.",
            "Return `{ tone: \"success\" | \"retry\"; message: string }` localized for both `ar` and `en`.",
            "Assert both boundary cases in Vitest: 60% passing with `unit-2` unlocked, and 55% prompting retry.",
            "Use strict TypeScript with zero `any`.",
          ],
        },
        hint: {
          ar: "اختبر القيمة الحدية الدقيقة `scorePercent: 60` للتأكد من أن الشرط ≥ 60% وليس > 60%.",
          en: "Test the exact boundary value `scorePercent: 60` to confirm the threshold is inclusive (≥ 60%).",
        },
        solution: {
          language: "typescript",
          code: `// apps/web/src/lib/lms/unit-gate-banner.ts
import type { ExamAttemptResultDTO } from "@/lib/api/csrf-openapi-client";

export interface UnitGateBanner {
  readonly tone: "success" | "retry";
  readonly message: string;
}

export function deriveUnitGateBanner(
  result: ExamAttemptResultDTO,
  locale: "ar" | "en",
): UnitGateBanner {
  if (result.passed) {
    return {
      tone: "success",
      message:
        locale === "ar"
          ? \`تهانينا! حققت \${result.scorePercent}% وتم فتح الوحدة التالية.\`
          : \`Passed with \${result.scorePercent}%. Next unit unlocked.\`,
    };
  }

  return {
    tone: "retry",
    message:
      locale === "ar"
        ? \`حققت \${result.scorePercent}%. يلزم \${result.passThresholdPercent}% على الأقل لفتح الوحدة التالية.\`
        : \`Scored \${result.scorePercent}%. At least \${result.passThresholdPercent}% is required to unlock the next unit.\`,
  };
}

// apps/web/src/lib/lms/__tests__/unit-gate-banner.test.ts
import { describe, expect, it } from "vitest";

describe("deriveUnitGateBanner", () => {
  it("renders Arabic success banner when server verifies >= 60% pass", () => {
    const banner = deriveUnitGateBanner(
      {
        attemptId: "att_1",
        scorePercent: 60,
        passThresholdPercent: 60,
        passed: true,
        unlockedNextUnitCode: "unit-2",
      },
      "ar",
    );
    expect(banner.tone).toBe("success");
    expect(banner.message).toContain("60%");
  });

  it("renders English retry banner when server returns < 60%", () => {
    const banner = deriveUnitGateBanner(
      {
        attemptId: "att_2",
        scorePercent: 55,
        passThresholdPercent: 60,
        passed: false,
        unlockedNextUnitCode: null,
      },
      "en",
    );
    expect(banner.tone).toBe("retry");
    expect(banner.message).toContain("55%");
    expect(banner.message).toContain("60%");
  });
});`,
          explanation: {
            ar: "تفصل الدالة النقية عرض النتيجة الثنائية اللغة عن التصحيح الخادمي وتقبل الاختبار السريع في Vitest، مع احترام قاعدة عدم حساب الدرجة في المتصفح.",
            en: "The pure view-model mapper cleanly formats server-verified results in Arabic and English without duplicating grading rules in the browser.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تضبط البنية السليمة لـ `/[locale]/layout.tsx` سمتي `lang` و`dir` على الخادم، وتُبقي القواميس في RSC مع حصر `\"use client\"` في جزر تفاعلية رقيقة.",
      "استخدم خصائص CSS المنطقية (`ms-*`, `pe-*`, `border-s`, `text-start`) وسمات الوصولية لضمان تكافؤ تام بين العربية (RTL) والإنجليزية (LTR).",
      "يجب أن يتم تصحيح اختبارات الوحدات وتطبيق بوابة الـ 60% على الخادم حصريًا عبر عميل OpenAPI يرسل ملفات تعريف `HttpOnly` وترويسة `X-CSRFToken`.",
      "توفر ملفات `sitemap.ts` و`robots.ts` و`alternates.languages` (`hreflang`) فهرسة ثنائية اللغة نظيفة مع حجب مسارات الطالب الخاصة.",
      "يضمن الجمع بين Vitest وPlaywright و`pnpm lint`/`type-check`/`build` وقائمة الأمن الإنتاجي إطلاقًا موثوقًا وقابلًا للصيانة.",
    ],
    takeawaysEn: [
      "A clean `/[locale]/layout.tsx` sets `lang` and `dir` on the server, keeps dictionaries inside RSCs, and confines `\"use client\"` to thin interactive islands.",
      "Logical CSS utilities (`ms-*`, `pe-*`, `border-s`, `text-start`) and semantic ARIA attributes ensure first-class Arabic RTL and English LTR parity.",
      "Module exam grading and ≥ 60% unlocking must run strictly on the server via a CSRF-aware OpenAPI client over `HttpOnly` session cookies.",
      "`sitemap.ts`, `robots.ts`, and `alternates.languages` (`hreflang`) deliver clean bilingual SEO while disallowing private student routes.",
      "Combining Vitest unit tests, Playwright E2E checks, `pnpm lint`/`type-check`/`build`, and a security checklist ensures production readiness.",
    ],
    glossary: [
      {
        term: "Thin Client Island",
        definition: {
          ar: "مكوّن صغير موسوم بـ `\"use client\"` يُوضع عند الأوراق التفاعلية فقط (مثل زر تبديل اللغة أو نموذج الاختبار) بينما يظل باقي الصفحة مكوّنات خادم.",
          en: "A small `\"use client\"` leaf component dedicated solely to browser interactivity (such as a locale switcher or exam form) inside an otherwise Server-rendered page.",
        },
      },
      {
        term: "Server-Enforced Module Gating",
        definition: {
          ar: "آلية أكاديمية وأمنية تمنع فتح الوحدة التالية حتى يصحح الخادم اختبار الوحدة الحالية ويؤكد تحقيق النسبة المطلوبة (≥ 60%) ويسجلها في قاعدة البيانات.",
          en: "An academic and security invariant where the next unit unlocks only after the backend grades the exam, verifies the ≥ 60% threshold, and persists the unlock.",
        },
      },
      {
        term: "CSRF Double-Submit / `X-CSRFToken`",
        definition: {
          ar: "آلية حماية ضد تزوير الطلبات عبر المواقع تفرض إرسال رمز CSRF في ترويسة مخصصة (`X-CSRFToken`) إلى جانب ملف تعريف الجلسة `HttpOnly` في الطلبات المُغيِّرة للحالة.",
          en: "A cross-site request forgery defense requiring a custom `X-CSRFToken` header alongside `HttpOnly` session cookies on state-changing requests.",
        },
      },
      {
        term: "`hreflang` (`alternates.languages`)",
        definition: {
          ar: "بيانات وصفية في `sitemap.ts` و`generateMetadata` تُعلم محركات البحث بالنسخ اللغوية المتكافئة للصفحة نفسها (`/ar/...` و`/en/...`).",
          en: "Metadata in `sitemap.ts` and `generateMetadata` telling search engines which localized URLs (`/ar/...`, `/en/...`) are equivalent translations.",
        },
      },
      {
        term: "Logical CSS Properties",
        definition: {
          ar: "خصائص تنسيق تعتمد على اتجاه التدفق (`inline-start`/`inline-end` مثل `ps-4` و`border-s`) بدلًا من اليسار واليمين الثابتين لدعم RTL وLTR تلقائيًا.",
          en: "Flow-relative styling properties (`inline-start`/`inline-end`, e.g., `ps-4`, `border-s`) that automatically adapt between RTL and LTR layouts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Capstone Reference: Bilingual LMS Server Page + Module Gate Check (Next.js 15/16)
import { redirect } from "next/navigation";

export type Locale = "ar" | "en";

export interface UnitGateState {
  readonly unitCode: string;
  readonly unlocked: boolean;
  readonly bestScorePercent: number | null;
}

const COPY: Record<Locale, { heading: string; scoreLabel: string }> = {
  ar: { heading: "الوحدة الثانية: أنماط Full-Stack", scoreLabel: "أفضل نتيجة:" },
  en: { heading: "Unit 2: Full-Stack Patterns", scoreLabel: "Best score:" },
};

async function fetchServerUnitGate(
  courseSlug: string,
  unitCode: string,
): Promise<UnitGateState> {
  // In production, call the OpenAPI backend from a server-only DAL with HttpOnly session cookie
  return {
    unitCode,
    unlocked: courseSlug === "nextjs",
    bestScorePercent: 80,
  };
}

export default async function GatedUnitPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string; unitCode: string }>;
}) {
  const { locale, slug, unitCode } = await params;
  const gate = await fetchServerUnitGate(slug, unitCode);

  if (!gate.unlocked) {
    redirect(\`/\${locale}/courses/\${slug}?locked=\${encodeURIComponent(unitCode)}\`);
  }

  const copy = COPY[locale];
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-start">
      <h1 className="text-2xl font-bold text-slate-900">{copy.heading}</h1>
      <p className="text-sm text-slate-600">
        {copy.scoreLabel} {gate.bestScorePercent ?? 0}%
      </p>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "في منصة تعليمية تشترط تحقيق ≥ 60% في اختبار الوحدة الأولى لفتح الوحدة الثانية، أين يجب أن يتم تصحيح الإجابات والتحقق من صلاحية دخول الوحدة الثانية؟",
        questionEn:
          "In an LMS requiring ≥ 60% on Unit 1's exam to unlock Unit 2, where must exam grading and Unit 2 access authorization occur?",
        optionsAr: [
          "داخل مكوّن العميل `ModuleExamIsland` مع حفظ `unlockedUnits` في `localStorage`",
          "حصريًا على الخادم (التصحيح وحفظ النتيجة في قاعدة البيانات والتحقق من حالة الفتح في كل صفحة محمية على الخادم)",
          "داخل ملف `robots.ts` عبر حجب رابط الوحدة الثانية",
          "في متغير بيئة `NEXT_PUBLIC_EXAM_KEY` لتسريع التصحيح في المتصفح",
        ],
        optionsEn: [
          "Inside the `ModuleExamIsland` Client Component with `unlockedUnits` persisted in `localStorage`",
          "Exclusively on the server—grading against server-held keys, persisting the unlock in the database, and verifying authorization on every gated route",
          "Inside `robots.ts` by disallowing Unit 2's URL",
          "Using a `NEXT_PUBLIC_EXAM_KEY` variable for fast client-side grading",
        ],
        answer: 1,
        explanationAr:
          "أي تصحيح أو تخزين لحالة الفتح في المتصفح سهل التجاوز عبر أدوات المطور؛ يجب أن يبقى مفتاح الإجابات والتصحيح والتحقق من الصلاحيات حصريًا على الخادم.",
        explanationEn:
          "Client-side grading or `localStorage` flags are trivially bypassed; answer keys, grading, persistence, and route authorization must all live strictly on the server.",
      },
      {
        questionAr:
          "لماذا يُمرّر عميل OpenAPI الخيارين `credentials: \"include\"` وترويسة `X-CSRFToken` عند إرسال طلب `POST` لتسليم اختبار الوحدة؟",
        questionEn:
          "Why does the OpenAPI client send both `credentials: \"include\"` and an `X-CSRFToken` header when submitting a `POST` exam request?",
        optionsAr: [
          "لإلغاء الحاجة إلى HTTPS في الإنتاج",
          "لكي يقرأ JavaScript قيمة ملف تعريف الجلسة `HttpOnly` ويضعها في جسم الطلب",
          "لتعطيل التخزين المؤقت لـ Next.js Image",
          "لإرفاق ملف تعريف الجلسة `HttpOnly` تلقائيًا دون كشفه لـ JavaScript، مع إثبات أن الطلب المُغيِّر للحالة صادر عن التطبيق الشرعي لمنع هجمات CSRF",
        ],
        optionsEn: [
          "To eliminate the need for HTTPS in production",
          "So JavaScript can read the `HttpOnly` session cookie and put it in the JSON body",
          "To disable Next.js image caching",
          "To attach the `HttpOnly` session cookie automatically without exposing it to JavaScript, while proving the state-changing request came from the legitimate app to prevent CSRF",
        ],
        answer: 3,
        explanationAr:
          "يحمي `HttpOnly` الجلسة من سرقة XSS، بينما يمنع `X-CSRFToken` المواقع الخبيثة من استغلال إرسال ملف تعريف الارتباط تلقائيًا لتنفيذ طلبات غير مصرح بها.",
        explanationEn:
          "`HttpOnly` protects the session cookie from XSS theft, while `X-CSRFToken` prevents cross-site attackers from forging authenticated state-changing requests.",
      },
      {
        questionAr:
          "ما الفائدة المعمارية الرئيسية لإبقاء `app/[locale]/layout.tsx` مكوّن خادم (RSC) وحصر `\"use client\"` في `LocaleSwitcher` و`ModuleExamIsland` فقط؟",
        questionEn:
          "What is the primary architectural benefit of keeping `app/[locale]/layout.tsx` as a Server Component and confining `\"use client\"` to thin islands like `LocaleSwitcher` and `ModuleExamIsland`?",
        optionsAr: [
          "يُضبط `lang` و`dir` على الخادم بلا وميض اتجاه، وتبقى قواميس النصوص والشيفرة الخادمية خارج حزمة JavaScript المرسَلة للمتصفح",
          "يمنع المتصفح من تنفيذ أي حدث `onClick` في كامل التطبيق",
          "يلغي الحاجة إلى `generateStaticParams` أو `sitemap.ts`",
          "يجبر جميع المسارات على استخدام `output: \"export\"` تلقائيًا",
        ],
        optionsEn: [
          "`lang` and `dir` render on the server with zero direction flash, and dictionaries plus layout code stay out of the browser JavaScript bundle",
          "It disables all `onClick` handlers across the entire app",
          "It removes the need for `generateStaticParams` or `sitemap.ts`",
          "It forces every route into `output: \"export\"` automatically",
        ],
        answer: 0,
        explanationAr:
          "إبقاء التخطيط الجذري على الخادم يمنع وميض RTL/LTR ويقلّص حجم JavaScript الذي ينزّله المتصفح ويفسّره، ما يحسّن الأداء وإمكانية الوصول وSEO معًا.",
        explanationEn:
          "Server-rendering the root locale layout prevents RTL/LTR flicker and keeps translation catalogs off the client bundle, improving performance, accessibility, and SEO.",
      },
      {
        questionAr:
          "كيف يتكامل Vitest مع Playwright عند التحقق الآلي من المنصة التعليمية الثنائية اللغة؟",
        questionEn:
          "How do Vitest and Playwright complement each other when verifying the bilingual LMS?",
        optionsAr: [
          "يُستخدم Vitest فقط لتوليد `sitemap.xml`، وPlaywright فقط لتنسيق CSS",
          "يستغني Playwright بالكامل عن `pnpm type-check` و`pnpm lint`",
          "يتحقق Vitest بسرعة فائقة من الوحدات النقية (مثل `replaceLocaleInPath` و`readCookieValue` ومنطق رسائل البوابة)، بينما يتحقق Playwright في متصفح حقيقي من سمات RTL/LTR وإمكانية الوصول وتدفق بوابة الـ 60%",
          "يُشغَّل كلاهما داخل حاوية الإنتاج النهائية (`runner`) مع كل طلب مستخدم",
        ],
        optionsEn: [
          "Vitest only generates `sitemap.xml` and Playwright only formats CSS",
          "Playwright completely replaces `pnpm type-check` and `pnpm lint`",
          "Vitest rapidly unit-tests pure logic (`replaceLocaleInPath`, `readCookieValue`, gate view-models), while Playwright validates real browser RTL/LTR attributes, accessibility, and the 60% gating workflow",
          "Both execute inside the production `runner` container on every user request",
        ],
        answer: 2,
        explanationAr:
          "يوفر Vitest تغذية راجعة فورية للمنطق النقي، ويكمّله Playwright بالتحقق من سلوك المتصفح الحقيقي (DOM، والاتجاه RTL/LTR، والوصولية، وتفاعل الشبكة) قبل الإطلاق.",
        explanationEn:
          "Vitest gives millisecond feedback on pure functions while Playwright verifies end-to-end browser behavior—including `dir`/`lang`, ARIA roles, and gated workflows—prior to release.",
      },
    ],
  },
];
