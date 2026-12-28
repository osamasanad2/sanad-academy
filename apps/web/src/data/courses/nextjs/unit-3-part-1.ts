import type { CourseLesson } from "@/data/course-types";

export const nextjsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "nextjs-performance-core-web-vitals",
    titleAr: "الأداء ومؤشرات Core Web Vitals وتحسين الحزم",
    titleEn: "Performance, Core Web Vitals, and bundle optimization",
    summaryAr:
      "دراسة هندسية معمّقة لأداء تطبيقات Next.js 15/16 App Router: قياس مؤشرات الويب الأساسية (`LCP` و`INP` و`CLS`) في بيئة الإنتاج عبر `useReportWebVitals`، وحصر توجيه `\"use client\"` في أصغر أوراق الشجرة (Client Leaves) لتقليل تكلفة التمييه (Hydration)، وتحميل الوحدات الثقيلة كسولًا باستخدام `next/dynamic`، وبث أشجار الخادم البطيئة تدريجيًا عبر `<Suspense>`، وتفادي تضخّم الحزم الناتج عن ملفات التجميع (Barrel Files) وواجهات التوافق (Polyfills) غير الضرورية.",
    summaryEn:
      "An engineering-grade study of performance in Next.js 15/16 App Router applications: measuring production Core Web Vitals (`LCP`, `INP`, and `CLS`) with `useReportWebVitals`, pushing `\"use client\"` boundaries down to minimal leaf components to shrink hydration cost, lazy-loading heavy browser-only modules with `next/dynamic`, streaming slow server subtrees with `<Suspense>`, and eliminating bundle bloat caused by barrel files and unnecessary client polyfills.",
    duration: "120 دقيقة",
    source: "https://nextjs.org/docs/app/guides/package-bundling",
    prerequisitesAr: [
      "إتقان التمييز بين مكوّنات الخادم (Server Components) ومكوّنات العميل (Client Components) وآلية التمييه (Hydration) في React 19 وNext.js.",
      "فهم أساسي لبث الاستجابات (Streaming) وحدود `<Suspense>` في App Router.",
      "إلمام بكيفية بناء الحزم (Bundling) وإزالة الشيفرة الميتة (Tree-Shaking) في وحدات ES Modules وTypeScript الصارم.",
    ],
    prerequisitesEn: [
      "Solid command of Server Components, Client Components, and React 19 hydration mechanics in Next.js.",
      "Working knowledge of HTTP streaming and `<Suspense>` boundaries in the App Router.",
      "Familiarity with ES module bundling, tree-shaking, and strict TypeScript.",
    ],
    objectivesAr: [
      "قياس وتشخيص مؤشرات Core Web Vitals الثلاثة (`LCP` و`INP` و`CLS`) في الإنتاج وربط كل مؤشر بقرارات معمارية ملموسة في Next.js.",
      "إعادة هيكلة أشجار الواجهة بحيث تبقى حدود `\"use client\"` ضيّقة ومقتصرة على العناصر التفاعلية الفعلية دون تسريب مكتبات التنسيق أو التحليل إلى المتصفح.",
      "استخدام `next/dynamic` لتأجيل تحميل الحزم العميلة الثقيلة وتوظيف `<Suspense>` لبث البيانات البطيئة من الخادم دون حجب أول رسم للصفحة.",
      "التحكم بحجم حزمة JavaScript عبر تفادي ملفات التجميع (Barrel Files)، وضبط `optimizePackageImports` و`serverExternalPackages`، وفحص الحزم دوريًا بمحلّل الحزم.",
    ],
    objectivesEn: [
      "Measure and diagnose the three Core Web Vitals (`LCP`, `INP`, and `CLS`) in production and map each metric to concrete Next.js architectural decisions.",
      "Refactor component trees so `\"use client\"` boundaries remain minimal interactive leaves without leaking formatting or parsing libraries to the browser.",
      "Defer heavy client chunks with `next/dynamic` and stream slow server subtrees with `<Suspense>` without blocking initial paint.",
      "Control JavaScript bundle size by avoiding barrel-file bloat, configuring `optimizePackageImports` and `serverExternalPackages`, and auditing bundles regularly.",
    ],
    explanationAr: [
      "لا يُقاس أداء تطبيقات الويب الحديثة بسرعة زمن البناء وحده، بل بتجربة المستخدم الفعلية عبر الشبكات والأجهزة الحقيقية كما تلتقطها مؤشرات **Core Web Vitals** الثلاثة: زمن رسم أكبر عنصر مرئي (**LCP — Largest Contentful Paint**) الذي يعكس سرعة ظهور المحتوى الرئيسي، واستجابة التفاعل حتى الرسم التالي (**INP — Interaction to Next Paint**) التي تقيس سلاسة استجابة الخيط الرئيسي عند النقر والكتابة، وتراكم الإزاحة البصرية (**CLS — Cumulative Layout Shift**) الذي يكشف القفزات المفاجئة في التخطيط أثناء تحميل الصور أو الخطوط أو البيانات غير المتزامنة.",
      "يمنح App Router في Next.js 15/16 ميزة بنيوية هائلة لتحسين هذه المؤشرات: فكل مكوّن يكون **مكوّن خادم (Server Component)** افتراضيًا، مما يعني أن شيفرته وتبعياته (مثل محلّلات Markdown أو مكتبات تنسيق التواريخ أو التحقق من المخططات) تُنفّذ على الخادم ولا تُرسَل بايتًا واحدًا منها إلى المتصفح. لكن هذه الميزة تتبخر فورًا إذا وُضع التوجيه `\"use client\"` على غلاف علوي (مثل `layout.tsx` أو الصفحة بأكملها)، لأن كل وحدة تُستورد داخل ذلك الملف تصبح جزءًا من حزمة المتصفح وتزيد زمن التحليل والتمييه (Hydration) وتُضعف مؤشر `INP` على الهواتف المتوسطة.",
      "عندما توجد مكوّنات عميلة ثقيلة لا يحتاجها المستخدم في اللحظة الأولى — مثل محرّر شيفرة، أو خريطة تفاعلية، أو رسم بياني متقدم يعتمد على Canvas — يوفّر Next.js أداة **`next/dynamic`** لتقسيم تلك الشيفرة إلى حزمة منفصلة (Lazy Chunk) لا تُحمّل إلا عند الحاجة مع هيكل بديل (Skeleton) يحفظ الأبعاد ويمنع `CLS`. وعلى جانب الخادم، تتيح حدود **`<Suspense>`** إرسال الهيكل الأساسي والمحتوى الحرج فورًا (لتحسين `LCP` و`TTFB`) ثم بثّ الأجزاء المعتمدة على استعلامات بطيئة تدريجيًا في اتصال HTTP واحد.",
      "أخيرًا، تُعدّ **ملفات التجميع الواسعة (Barrel Files)** — مثل ملف `components/index.ts` أو مكتبات الأيقونات التي تُعيد تصدير آلاف الوحدات — و**واجهات التوافق (Client Polyfills)** غير الضرورية من أكثر أسباب تضخّم الحزم خفاءً. فاستيراد دالة واحدة من ملف تجميع غير موسوم بـ `sideEffects: false` قد يُجبر المجمّع على تحليل مئات الملفات ويزيد زمن البناء وحجم الحزمة. عبر الاستيراد المباشر من المسار الفرعي، وتفعيل `experimental.optimizePackageImports`، ومراقبة ميزانية الحزمة في CI، يصبح الأداء خاصية هندسية قابلة للقياس لا مجرد تخمين.",
    ],
    explanationEn: [
      "Production web performance is governed by real-user experience across constrained devices and networks, quantified by the three **Core Web Vitals**: **LCP (Largest Contentful Paint)** measuring how quickly primary visual content renders, **INP (Interaction to Next Paint)** measuring main-thread responsiveness across user clicks and keystrokes, and **CLS (Cumulative Layout Shift)** measuring unexpected layout jumps as images, fonts, or async panels arrive.",
      "The Next.js 15/16 App Router provides a structural performance advantage because components default to **Server Components**: their code and heavy dependencies (Markdown parsers, date formatters, schema validators) execute strictly on the server and ship zero JavaScript to the browser. That advantage collapses when developers place `\"use client\"` high in the tree—such as on a page or shell layout—dragging entire dependency subgraphs into the client bundle, inflating parse/hydration work, and degrading `INP` on mid-tier mobile CPUs.",
      "For legitimately interactive yet heavy client widgets—such as code editors, rich charts, or Canvas-based visualizers not required above the fold—**`next/dynamic`** splits them into on-demand JavaScript chunks with dimension-preserving loading skeletons that guard against `CLS`. On the server side, wrapping slow data fetches in **`<Suspense>`** streams the critical shell immediately for strong `LCP` while resolving slower secondary panels progressively over the same HTTP stream.",
      "Finally, hidden bundle bloat frequently stems from **barrel files** (`index.ts` files re-exporting dozens of modules or icon packs) and **unnecessary client polyfills** (such as Node `Buffer` or `crypto` shims pulled into browser bundles). Adopting direct subpath imports, configuring `experimental.optimizePackageImports` and `serverExternalPackages`, and auditing bundle composition turn performance into a repeatable engineering discipline.",
    ],
    sections: [
      {
        title: {
          ar: "قياس Core Web Vitals (`LCP` و`INP` و`CLS`) في Next.js App Router",
          en: "Measuring Core Web Vitals (`LCP`, `INP`, and `CLS`) in the App Router",
        },
        paragraphs: {
          ar: [
            "يوفّر Next.js الخطاف **`useReportWebVitals`** من الحزمة `next/web-vitals` لالتقاط قياسات الأداء الحقيقية من متصفح المستخدم (`LCP` و`INP` و`CLS` و`FCP` و`TTFB`) وإرسالها إلى نقطة مراقبة داخلية. القاعدة الذهبية هنا هي إرسال هذه القياسات بشكل غير حاجب للخيط الرئيسي باستخدام `navigator.sendBeacon` (مع `fetch(..., { keepalive: true })` كبديل)، مع تطبيع المسار لتجنب إرسال معرفات شخصية أو معاملات استعلام حساسة.",
            "يرتبط كل مؤشر بمجموعة محددة من قرارات التطوير: تحسين `LCP` يتطلب إعطاء صورة البطل `priority` (أو `preload`) عبر `next/image` وتجنب حجب البث باستعلامات ثانوية؛ وتحسين `INP` يتطلب تقليص حجم JavaScript المُميّهة وتفادي المهام الطويلة (> 50ms) في معالجات الأحداث؛ أما منع `CLS` فيعتمد على حجز أبعاد ثابتة للصور والهياكل البديلة (`Skeleton`) واستخدام `next/font` لضبط الخطوط دون وميض أو تبدّل مفاجئ في العرض.",
          ],
          en: [
            "Next.js exposes **`useReportWebVitals`** from `next/web-vitals` so Client Components can observe real-user metrics (`LCP`, `INP`, `CLS`, `FCP`, `TTFB`) and forward them to an internal telemetry endpoint. Always transmit beacons without blocking the main thread via `navigator.sendBeacon` (falling back to `fetch(..., { keepalive: true })`), and normalize route paths so sensitive query parameters or tokens are never transmitted.",
            "Each vital maps directly to concrete engineering levers: `LCP` depends on preloading above-the-fold hero media via `next/image` and avoiding slow blocking server queries; `INP` depends on minimizing hydrated JavaScript and eliminating long tasks (> 50 ms) in event handlers; `CLS` depends on reserving explicit dimensions for images and `<Suspense>` skeletons and using `next/font` for zero-shift font metrics.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `"use client";

import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";

type CoreVitalName = "LCP" | "INP" | "CLS" | "FCP" | "TTFB";

interface WebVitalPayload {
  id: string;
  name: CoreVitalName;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  route: string;
}

const TRACKED_METRICS = new Set<string>(["LCP", "INP", "CLS", "FCP", "TTFB"]);

function isCoreVital(name: string): name is CoreVitalName {
  return TRACKED_METRICS.has(name);
}

export function WebVitalsReporter() {
  const pathname = usePathname();

  useReportWebVitals((metric) => {
    if (!isCoreVital(metric.name)) return;

    const payload: WebVitalPayload = {
      id: metric.id,
      name: metric.name,
      // CLS is unitless (keep 4 decimals); timing metrics are rounded to ms
      value:
        metric.name === "CLS"
          ? Math.round(metric.value * 10_000) / 10_000
          : Math.round(metric.value),
      rating: metric.rating,
      // Never include query strings or hash fragments that might hold PII
      route: pathname || "/",
    };

    const body = JSON.stringify(payload);
    const endpoint = "/api/telemetry/web-vitals";

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon(endpoint, blob);
      return;
    }

    void fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    });
  });

  return null;
}`,
          explanation: {
            ar: "مكوّن عميل خفيف جدًا (`WebVitalsReporter`) يُدرج مرة واحدة في الجذر لقياس Core Web Vitals وإرسالها عبر `sendBeacon` مع استبعاد `query string` حفاظًا على الخصوصية وعدم حجب التفاعل.",
            en: "A tiny Client Component (`WebVitalsReporter`) mounted once in the root layout that captures Core Web Vitals and reports them via `sendBeacon`, stripping query parameters for privacy and keeping the main thread free.",
          },
          expectedOutput:
            "Emits compact JSON beacons such as `{\"id\":\"v4-173...\",\"name\":\"LCP\",\"value\":1420,\"rating\":\"good\",\"route\":\"/courses/nextjs\"}` without delaying navigation or user input.",
        },
        table: {
          title: {
            ar: "عتبات مؤشرات Core Web Vitals ومصادر الخلل والحلول في Next.js",
            en: "Core Web Vitals thresholds, App Router bottlenecks, and Next.js mitigations",
          },
          headers: {
            ar: ["المؤشر", "حد الأداء الجيد", "سبب شائع في Next.js", "المعالجة المعمارية"],
            en: ["Metric", "Good threshold", "Common Next.js cause", "Architectural fix"],
          },
          rows: [
            {
              cellsAr: [
                "`LCP` (أكبر رسم للمحتوى)",
                "≤ 2.5 ثانية",
                "حجب الصفحة باستعلام بطيء أو تحميل صورة البطل كسولًا دون أولوية",
                "بث الأجزاء الثانوية عبر `<Suspense>` وضبط `priority` وأحجام `sizes` في `next/image`",
              ],
              cellsEn: [
                "`LCP` (Largest Contentful Paint)",
                "≤ 2.5 s",
                "Blocking page render on slow secondary queries or lazy-loading the hero image",
                "Stream secondary blocks with `<Suspense>` and set `priority` + accurate `sizes` on `next/image`",
              ],
            },
            {
              cellsAr: [
                "`INP` (الاستجابة للرسم التالي)",
                "≤ 200 ملّي ثانية",
                "تمييه شجرة عميل ضخمة أو تشغيل عمليات فرز/ترشيح ثقيلة على الخيط الرئيسي",
                "تصغير أوراق `\"use client\"`، واستخدام `next/dynamic`، وتغليف التحديثات غير العاجلة بـ `useTransition`",
              ],
              cellsEn: [
                "`INP` (Interaction to Next Paint)",
                "≤ 200 ms",
                "Hydrating oversized client trees or running synchronous heavy filtering on the main thread",
                "Shrink `\"use client\"` leaves, split heavy widgets with `next/dynamic`, wrap non-urgent state in `useTransition`",
              ],
            },
            {
              cellsAr: [
                "`CLS` (تراكم الإزاحة البصرية)",
                "≤ 0.1",
                "صور بلا `width`/`height` أو بدائل `<Suspense>` بأطوال مختلفة عن المحتوى الحقيقي",
                "حجز أبعاد ثابتة (`aspect-*` / `min-h-*`) للصور والهياكل البديلة وتحميل الخطوط عبر `next/font`",
              ],
              cellsEn: [
                "`CLS` (Cumulative Layout Shift)",
                "≤ 0.1",
                "Images without intrinsic dimensions or `<Suspense>` fallbacks shorter than resolved content",
                "Reserve explicit `width`/`height` or `aspect-*` slots, match skeleton heights, and self-host fonts via `next/font`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إبقاء أوراق `\"use client\"` صغيرة عبر نمط التركيب (`children` Slot)",
          en: "Keeping `\"use client\"` leaves small via the `children` composition pattern",
        },
        paragraphs: {
          ar: [
            "أكبر خطأ شائع يدمّر أداء تطبيقات App Router هو إضافة `\"use client\"` في أعلى ملف صفحة أو شريط جانبي كامل لمجرد وجود زر طيّ (Collapse) أو مربع بحث واحد. بمجرد تحويل ملف إلى Client Component، تتحوّل جميع المكوّنات والمكتبات التي يستوردها مباشرة إلى شيفرة عميل تُرسل وتُحلَّل وتُميَّه في المتصفح.",
            "الحل المعماري الأنيق في React Server Components هو **دفع التوجيه `\"use client\"` إلى أسفل الشجرة قدر الإمكان** واستخدام خاصية **`children`** (أو props من نوع `React.ReactNode`) لتمرير شجرة مُصيَّرة على الخادم داخل غلاف عميل تفاعلي. بهذه الطريقة، يحتفظ الغلاف العميل بحالة الفتح والإغلاق فقط (بضع مئات من البايتات)، بينما تبقى قوائم المقررات وتنسيق النصوص وتبعيات قاعدة البيانات على الخادم بصفر بايت من JavaScript.",
          ],
          en: [
            "The single most common performance regression in App Router apps is slapping `\"use client\"` onto an entire page or layout shell just to power a sidebar toggle or search input. Every module imported by a Client Component joins the client dependency graph, increasing download size, parse time, and hydration cost.",
            "The idiomatic React Server Components pattern is to **push `\"use client\"` down to minimal interactive leaves** and pass server-rendered subtrees through `children` (or named `React.ReactNode` slot props). The client wrapper ships only the tiny toggle state machine, while heavy server-rendered content and its formatting libraries never enter the browser bundle.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// 1) Minimal Client Leaf: components/collapsible-drawer.tsx
"use client";

import { useState, type ReactNode } from "react";

interface CollapsibleDrawerProps {
  toggleLabel: string;
  children: ReactNode;
}

export function CollapsibleDrawer({
  toggleLabel,
  children,
}: CollapsibleDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <aside className="rounded-xl border border-slate-200 p-4">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full text-start text-sm font-semibold"
      >
        {toggleLabel}
      </button>
      {open ? <div className="mt-3">{children}</div> : null}
    </aside>
  );
}

// 2) Server Page: app/courses/[slug]/page.tsx (ZERO client JS for markdown/syllabus)
import { CollapsibleDrawer } from "@/components/collapsible-drawer";
import { renderSyllabusHtml } from "@/lib/server-markdown"; // stays strictly on server
import { getCourseBySlug } from "@/lib/dal/courses";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  const syllabusNodes = renderSyllabusHtml(course.syllabusMarkdown);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">{course.title}</h1>
      <CollapsibleDrawer toggleLabel="Show full syllabus">
        {/* Server-rendered JSX passed as children: parser never reaches browser */}
        <article className="prose max-w-none">{syllabusNodes}</article>
      </CollapsibleDrawer>
    </main>
  );
}`,
          explanation: {
            ar: "تمرير محتوى المنهج المُصيَّر على الخادم عبر `children` إلى المكوّن العميل الصغير `CollapsibleDrawer` يمنع تضمين مكتبة تحليل Markdown داخل حزمة المتصفح مع الحفاظ على التفاعل الفوري.",
            en: "Passing server-rendered syllabus content through `children` into the tiny `CollapsibleDrawer` Client Component keeps the Markdown parser out of the browser bundle while retaining instant toggle interactivity.",
          },
          expectedOutput:
            "Client bundle includes only `CollapsibleDrawer` (~0.5 kB gzipped); `renderSyllabusHtml` and `getCourseBySlug` remain 100% server-side.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة التحقق السريع من حدود العميل",
            en: "Quick audit rule for Client Component boundaries",
          },
          body: {
            ar: "قبل إضافة `\"use client\"` لأي ملف، اسأل نفسك: هل يحتاج هذا الملف كله إلى `useState` أو `useEffect` أو مستمعي أحداث المتصفح؟ إذا كان الجواب لا، فاستخرج العنصر التفاعلي وحده إلى ملف صغير ومرّر البقية عبر `children`.",
            en: "Before adding `\"use client\"` to a file, ask whether the entire component needs hooks or browser event handlers. If only one button or input is interactive, extract that leaf into its own small file and pass static markup via `children`.",
          },
        },
      },
      {
        title: {
          ar: "التحميل الكسول بـ `next/dynamic` وبث الخادم عبر `<Suspense>`",
          en: "Lazy client chunks with `next/dynamic` and server streaming with `<Suspense>`",
        },
        paragraphs: {
          ar: [
            "حتى بعد تصغير أوراق العميل، تبقى هناك مكوّنات تفاعلية ضخمة بطبيعتها — مثل محرّر شيفرة أو لوحة رسوم بيانية متقدمة. استيرادها بشكل ثابت في أعلى الصفحة يفرض على كل زائر تنزيل عشرات أو مئات الكيلوبايتات قبل أن تصبح الصفحة تفاعلية. يتيح **`next/dynamic`** فصل المكوّن إلى حزمة مستقلة تُحمّل فقط عند تصييره فعليًا، مع عرض `loading` ثابت الارتفاع لمنع `CLS`. تذكّر أن خيار `ssr: false` في Next.js 15/16 لا يُسمح به إلا داخل ملف `\"use client\"` (وليس مباشرة داخل مكوّن خادم).",
            "بالتوازي مع ذلك، إذا كانت الصفحة تعرض بيانات سريعة (عنوان المقرر وملخصه) إلى جانب بيانات أبطأ (إحصاءات تقدّم الطلبة أو توصيات مخصّصة)، فإن انتظار الاستعلام الأبطأ في أعلى `page.tsx` يحجب كامل الاستجابة ويرفع `TTFB` و`LCP`. تغليف المكوّن الخادم البطيء داخل **`<Suspense fallback={...}>`** يجعل الخادم يُرسل الهيكل الأساسي فورًا ثم يبثّ الجزء البطيء بمجرد جاهزيته.",
          ],
          en: [
            "Even with disciplined Client Component leaves, some widgets—code editors, interactive charts, or diagram canvases—are inherently heavy. Importing them statically forces every visitor to download and parse them upfront. **`next/dynamic`** splits such widgets into deferred chunks with a fixed-height `loading` skeleton that prevents `CLS`. Note that in Next.js 15/16 App Router, `ssr: false` is only permitted inside a `\"use client\"` module, not directly inside a Server Component.",
            "In parallel, when a route mixes fast primary content (course title and overview) with slower queries (cohort analytics or personalized recommendations), awaiting the slow query at the top of `page.tsx` delays `TTFB` and `LCP`. Wrapping the slow async Server Component in **`<Suspense fallback={...}>`** streams the shell immediately and flushes the heavy panel as soon as it resolves.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// 1) Client lazy wrapper: components/progress-chart-slot.tsx
"use client";

import dynamic from "next/dynamic";

export interface ProgressPoint {
  week: string;
  completedLessons: number;
}

const HeavyCanvasChart = dynamic(
  () => import("./heavy-canvas-chart").then((mod) => mod.HeavyCanvasChart),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-label="Loading progress chart"
        className="h-64 w-full animate-pulse rounded-xl bg-slate-100"
      />
    ),
  },
);

export function ProgressChartSlot({ data }: { data: ProgressPoint[] }) {
  return <HeavyCanvasChart data={data} />;
}

// 2) Streaming Server Page: app/dashboard/page.tsx
import { Suspense } from "react";
import { getStudentSummary, getWeeklyProgress } from "@/lib/dal/progress";
import { ProgressChartSlot } from "@/components/progress-chart-slot";

async function WeeklyProgressPanel({ userId }: { userId: string }) {
  // Slow aggregation query streams independently without delaying LCP
  const points = await getWeeklyProgress(userId);
  return <ProgressChartSlot data={points} />;
}

export default async function DashboardPage() {
  const summary = await getStudentSummary();

  return (
    <main className="mx-auto max-w-5xl space-y-8 p-6">
      <section>
        <h1 className="text-3xl font-bold">{summary.welcomeHeading}</h1>
        <p className="mt-2 text-slate-600">{summary.activeTrackLabel}</p>
      </section>

      <Suspense
        fallback={
          <div className="h-64 w-full animate-pulse rounded-xl bg-slate-100" />
        }
      >
        <WeeklyProgressPanel userId={summary.userId} />
      </Suspense>
    </main>
  );
}`,
          explanation: {
            ar: "نجمع هنا بين التقنيتين: `<Suspense>` يبثّ عنوان الصفحة السريع أولًا دون انتظار الاستعلام الثقيل، بينما يؤجّل `next/dynamic` تنزيل شيفرة الرسم البياني حتى وصول بياناته مع حجز ارتفاع `h-64` ثابت لمنع الإزاحة البصرية.",
            en: "Both layers work together: `<Suspense>` streams the fast heading immediately without waiting for the heavy aggregation query, while `next/dynamic` defers downloading the chart library until needed and reserves a matching `h-64` height to avoid CLS.",
          },
          expectedOutput:
            "Initial HTML streams immediately with the heading and `h-64` skeleton; once `getWeeklyProgress` resolves, Next.js streams the chart payload and loads `heavy-canvas-chart` as a separate lazy chunk.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: لا تحمّل سكربتات خارجية غير موثوقة بحجة تحسين الأداء",
            en: "Security warning: Never load untrusted third-party scripts or unvetted CDN bundles",
          },
          body: {
            ar: "استخدام `next/script` أو التحميل الكسول لجلب سكربتات تحليلات أو خطوط أو أدوات من خوادم خارجية غير موثوقة يفتح ثغرة تنفيذ شيفرة خبيثة (XSS / Supply-Chain Attack). استضف الخطوط والأصول محليًا عبر `next/font` قدر الإمكان، وإذا اضطررت لسكربت خارجي فقيّده بسياسة `CSP` صارمة (مع `nonce`) وتحقق من سلامة المورد الفرعي باستخدام `integrity` و`crossOrigin=\"anonymous\"` (SRI) وراجع تبعيات العميل قبل إضافتها.",
            en: "Lazy-loading third-party analytics or widget scripts from untrusted external origins introduces XSS and supply-chain risks. Self-host fonts and assets via `next/font` whenever possible; when an external script is strictly necessary, constrain it with a strict nonce-based CSP, pin Subresource Integrity (`integrity` + `crossOrigin=\"anonymous\"`), and audit every client package before shipping.",
          },
        },
      },
      {
        title: {
          ar: "تجنّب تضخّم ملفات التجميع (Barrel Files) والـ Polyfills غير الضرورية",
          en: "Avoiding barrel-file bloat and unnecessary client polyfills",
        },
        paragraphs: {
          ar: [
            "يبدو ملف التجميع `components/index.ts` الذي يُعيد تصدير خمسين مكوّنًا مريحًا أثناء الكتابة، لكنه يفرض عبئًا حقيقيًا على المجمّع ووقت التطوير والبناء، وقد يمنع إزالة الشيفرة الميتة (Tree-Shaking) عندما يحتوي أي ملف مُعاد تصديره على آثار جانبية (Side Effects). في Next.js 15/16، يُوصى بالاستيراد المباشر من المسار الفرعي لملفات مشروعك، مع ضبط **`experimental.optimizePackageImports`** للمكتبات الخارجية الكبيرة (مثل مكتبات الأيقونات أو الأدوات المساعدة) حتى يعيد Next.js كتابة الاستيرادات تلقائيًا إلى استيرادات فرعية دقيقة.",
            "كذلك احذر من جرّ **واجهات التوافق (Polyfills)** أو الحزم الثقيلة المخصّصة للخادم إلى المتصفح: فاستيراد مكتبة تاريخ ضخمة أو حزمة تعتمد على `fs`/`crypto`/`Buffer` داخل ملف عميل يضخّم الحزمة بعشرات الكيلوبايتات. استخدم واجهات المنصة الأصلية مثل `Intl.DateTimeFormat` و`Intl.NumberFormat` و`crypto.randomUUID()` في المتصفح، وأضف الحزم الخادمة الخالصة إلى **`serverExternalPackages`** في `next.config.ts`، وفعّل `@next/bundle-analyzer` لمراجعة تركيبة الحزم قبل كل إطلاق رئيسي.",
          ],
          en: [
            "A sprawling `components/index.ts` barrel file that re-exports fifty modules looks convenient, yet slows down builds and can defeat tree-shaking whenever any re-exported module carries side effects. In Next.js 15/16, prefer direct subpath imports for your own modules and configure **`experimental.optimizePackageImports`** for large third-party icon or utility packages so Next.js rewrites barrel imports into targeted module imports automatically.",
            "Equally important is eliminating **unnecessary client polyfills** and heavy legacy libraries: importing a Node-oriented library or legacy date library into a Client Component pulls bulky shims into every visitor's download. Lean on native browser APIs (`Intl.DateTimeFormat`, `Intl.NumberFormat`, `URL`, `AbortSignal.timeout`), register server-only native/ORM packages under **`serverExternalPackages`** in `next.config.ts`, and run `@next/bundle-analyzer` to verify budgets before releases.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// next.config.ts — bundle hygiene & package import optimization
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Node-native / heavy server packages out of bundled server/client graphs
  serverExternalPackages: ["pino", "sharp"],

  experimental: {
    // Automatically transform barrel imports into direct module imports
    optimizePackageImports: ["lucide-react", "date-fns"],
  },

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1024, 1280, 1536],
  },
};

export default nextConfig;

// Native browser formatting helper (0 kB polyfills, works in RTL & LTR)
export function formatLessonDate(isoDate: string, locale: "ar" | "en"): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    dateStyle: "medium",
  }).format(date);
}`,
          explanation: {
            ar: "يضبط `next.config.ts` تحسين استيرادات الحزم وتنسيقات الصور الحديثة، بينما تستبدل دالة `formatLessonDate` المكتبات الثقيلة بواجهة المتصفح القياسية `Intl.DateTimeFormat` دون أي حزمة إضافية.",
            en: "`next.config.ts` configures automatic package import optimization and modern image formats, while `formatLessonDate` replaces bulky date libraries with the zero-bundle native `Intl.DateTimeFormat` API.",
          },
          expectedOutput:
            "Importing `{ BookOpen } from \"lucide-react\"` pulls only the `book-open` icon module, AVIF/WebP images reduce transfer size, and date formatting adds 0 bytes of third-party JS.",
        },
        table: {
          title: {
            ar: "مقارنة مصادر تضخّم الحزمة والبديل الأمثل في Next.js 15/16",
            en: "Common client bundle bloat sources vs. Next.js 15/16 replacements",
          },
          headers: {
            ar: ["مصدر التضخّم", "الأثر على الأداء", "البديل الموصى به"],
            en: ["Bloat source", "Performance impact", "Recommended replacement"],
          },
          rows: [
            {
              cellsAr: [
                "ملف `components/index.ts` يُعيد تصدير عشرات المكوّنات",
                "إبطاء البناء وزيادة احتمال ضم شيفرة غير مستخدمة",
                "الاستيراد المباشر من المسار الفرعي + `optimizePackageImports` للحزم الخارجية",
              ],
              cellsEn: [
                "Project-wide `components/index.ts` barrel re-exports",
                "Slower builds and higher risk of broken tree-shaking",
                "Direct subpath imports + `optimizePackageImports` for third-party packages",
              ],
            },
            {
              cellsAr: [
                "استيراد مكتبة تنسيق تواريخ أو أرقام ثقيلة في Client Component",
                "إضافة 30–70 kB مضغوطة لحزمة المتصفح",
                "تنسيق البيانات داخل Server Component أو استخدام `Intl.DateTimeFormat` الأصلي",
              ],
              cellsEn: [
                "Shipping heavy date/number formatting libraries to Client Components",
                "Adds 30–70 kB gzipped to every client page load",
                "Format inside Server Components or use native `Intl.DateTimeFormat` / `Intl.NumberFormat`",
              ],
            },
            {
              cellsAr: [
                "استيراد محرّر شيفرة أو مكتبة رسوم بيانية بشكل ثابت أعلى الصفحة",
                "تأخير التمييه وتدهور مؤشر `INP`",
                "التحميل الكسول عبر `next/dynamic` داخل غلاف عميل مع هيكل ثابت الارتفاع",
              ],
              cellsEn: [
                "Statically importing a code editor or charting engine at page level",
                "Delays hydration and degrades `INP`",
                "Lazy-load via `next/dynamic` inside a Client wrapper with a fixed-height skeleton",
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
          ar: "فخ وضع `\"use client\"` في `layout.tsx` أو غلاف الصفحة الكامل",
          en: "Pitfall: Placing `\"use client\"` on `layout.tsx` or a full-page wrapper",
        },
        body: {
          ar: "تحويل التخطيط الجذري أو الصفحة بأكملها إلى مكوّن عميل من أجل مزوّد سمة أو شريط تنقل واحد يُسحب معه كل المكوّنات المستوردة إلى حزمة المتصفح ويفقدك مزايا Server Components. أنشئ بدلًا من ذلك مكوّن عميل صغيرًا يقبل `children` ويستضيف الحالة فقط.",
          en: "Marking a root layout or entire page with `\"use client\"` for a single theme toggle or nav drawer forces every directly imported module into the browser bundle. Extract a small client provider/shell that accepts `children` instead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ بدائل `<Suspense>` ذات الارتفاع الصفري ومفاجآت `CLS`",
          en: "Pitfall: Zero-height `<Suspense>` fallbacks causing severe `CLS`",
        },
        body: {
          ar: "استخدام `fallback={null}` أو نص قصير مثل `Loading...` فوق لوحة يبلغ ارتفاعها 320px يدفع كل العناصر أسفلها فجأة عند وصول البث، مما يدمّر مؤشر `CLS`. طابق أبعاد الهيكل البديل (`min-h-*` أو `h-*`) مع أبعاد المحتوى النهائي قدر الإمكان.",
          en: "Using `fallback={null}` or a one-line `Loading...` placeholder for a 320 px panel shifts everything below it when the stream resolves, spiking `CLS`. Always match fallback height and aspect ratio to the resolved layout.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تفكيك صفحة عميل متضخّمة إلى Server Component مع ورقة عميل صغيرة و`<Suspense>`",
          en: "Exercise 1: Refactor a bloated Client Page into a Server Component with a minimal Client Leaf and `<Suspense>`",
        },
        prompt: {
          ar: "أعد هيكلة صفحة تفاصيل مقرر كانت تستخدم `\"use client\"` بالكامل لمجرد زر «حفظ في المفضلة»، بحيث يصبح جلب تفاصيل المقرر وتصيير محتواه على الخادم، ويبقى زر المفضلة ورقة عميل صغيرة، وتُبث قائمة المقررات المشابهة البطيئة داخل `<Suspense>` بهيكل ثابت الارتفاع.",
          en: "Refactor a course detail page that previously used `\"use client\"` at the top solely for a bookmark toggle: keep course fetching and content rendering on the server, extract the bookmark button as a tiny Client Leaf, and stream a slower related-courses list inside `<Suspense>` with a fixed-height fallback.",
        },
        requirements: {
          ar: [
            "لا يضم ملف `page.tsx` التوجيه `\"use client\"` إطلاقًا.",
            "يستقبل مكوّن العميل `BookmarkToggle` خصائص بدائية قابلة للتسلسل فقط (`courseId`, `initialSaved`).",
            "يستخدم `<Suspense>` هيكلًا بديلًا بارتفاع محجوز لمنع `CLS`.",
          ],
          en: [
            "`page.tsx` contains no `\"use client\"` directive.",
            "`BookmarkToggle` accepts only serializable primitive props (`courseId`, `initialSaved`).",
            "`<Suspense>` provides a dimension-preserving skeleton fallback to prevent `CLS`.",
          ],
        },
        hint: {
          ar: "افصل استعلام `getRelatedCourses(slug)` في مكوّن خادم غير متزامن مستقل (`RelatedCoursesList`) داخل `page.tsx` بدلًا من انتظاره في أعلى الصفحة.",
          en: "Move `await getRelatedCourses(slug)` into a dedicated async Server Component (`RelatedCoursesList`) nested inside `<Suspense>` instead of awaiting it at the top of `page.tsx`.",
        },
        solution: {
          language: "tsx",
          code: `// components/bookmark-toggle.tsx
"use client";

import { useState } from "react";

export function BookmarkToggle({
  courseId,
  initialSaved,
}: {
  courseId: string;
  initialSaved: boolean;
}) {
  const [saved, setSaved] = useState(initialSaved);

  return (
    <button
      type="button"
      aria-pressed={saved}
      data-course-id={courseId}
      onClick={() => setSaved((prev) => !prev)}
      className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium"
    >
      {saved ? "Saved" : "Save course"}
    </button>
  );
}

// app/courses/[slug]/page.tsx
import { Suspense } from "react";
import { BookmarkToggle } from "@/components/bookmark-toggle";
import { getCourseOverview, getRelatedCourses } from "@/lib/dal/courses";

async function RelatedCoursesList({ slug }: { slug: string }) {
  const related = await getRelatedCourses(slug);
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {related.map((item) => (
        <li key={item.id} className="rounded-lg border border-slate-200 p-4">
          {item.title}
        </li>
      ))}
    </ul>
  );
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseOverview(slug);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">{course.title}</h1>
        <BookmarkToggle courseId={course.id} initialSaved={course.isBookmarked} />
      </header>

      <p className="text-slate-700">{course.summary}</p>

      <section aria-labelledby="related-heading" className="space-y-3">
        <h2 id="related-heading" className="text-xl font-semibold">
          Related courses
        </h2>
        <Suspense
          fallback={
            <div className="grid min-h-36 gap-3 sm:grid-cols-2">
              <div className="animate-pulse rounded-lg bg-slate-100" />
              <div className="animate-pulse rounded-lg bg-slate-100" />
            </div>
          }
        >
          <RelatedCoursesList slug={slug} />
        </Suspense>
      </section>
    </main>
  );
}`,
          explanation: {
            ar: "يبقى تصيير الصفحة الأساسية والمقررات المشابهة على الخادم تمامًا، ويُبث القسم الأبطأ دون حجب `LCP` مع حجز `min-h-36` لمنع `CLS`، بينما لا تُرسل إلى المتصفح إلا شيفرة `BookmarkToggle`.",
            en: "Course details and related items stay 100% server-rendered, the slower list streams without blocking `LCP` while `min-h-36` prevents `CLS`, and only `BookmarkToggle` ships to the browser.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحميل محرّر شيفرة كسولًا عبر `next/dynamic` عند طلب المستخدم فقط",
          en: "Exercise 2: Lazy-load a code sandbox on user intent with `next/dynamic`",
        },
        prompt: {
          ar: "ابنِ مكوّن عميل `InteractiveLabLauncher` يعرض معاينة ثابتة خفيفة للشيفرة افتراضيًا، ولا يحمّل حزمة `HeavyCodeEditor` الثقيلة عبر `next/dynamic` إلا بعد أن يضغط المستخدم على زر «فتح المختبر التفاعلي».",
          en: "Build an `InteractiveLabLauncher` Client Component that renders a lightweight static preview by default and only downloads the `HeavyCodeEditor` chunk via `next/dynamic` once the learner clicks \"Open interactive lab\".",
        },
        requirements: {
          ar: [
            "استخدم `next/dynamic` مع `ssr: false` وبديل تحميل (`loading`) بارتفاع `h-72` ثابت.",
            "لا تُصيّر `HeavyCodeEditor` قبل نقر المستخدم على الزر حتى لا يُنزَّل ملف الـ chunk تلقائيًا عند فتح الصفحة.",
            "مرّر `initialCode` كقيمة نصية مضبوطة بـ TypeScript صارم.",
          ],
          en: [
            "Use `next/dynamic` with `ssr: false` and a fixed `h-72` loading skeleton.",
            "Do not render `HeavyCodeEditor` until the user clicks the launch button so the chunk stays unloaded on initial visit.",
            "Pass `initialCode` with strict TypeScript prop typing.",
          ],
        },
        hint: {
          ar: "التحميل الفعلي لحزمة `next/dynamic` لا يبدأ إلا عند أول مرة يُصيَّر فيها المكوّن الديناميكي في شجرة React؛ اربط تصييره بحالة `isOpen`.",
          en: "A `next/dynamic` chunk only starts fetching when the dynamic component is conditionally rendered in JSX; gate it behind `isOpen` state.",
        },
        solution: {
          language: "tsx",
          code: `"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

interface HeavyEditorProps {
  initialCode: string;
}

const HeavyCodeEditor = dynamic<HeavyEditorProps>(
  () => import("./heavy-code-editor").then((mod) => mod.HeavyCodeEditor),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-label="Loading interactive editor"
        className="h-72 w-full animate-pulse rounded-xl bg-slate-900/10"
      />
    ),
  },
);

export function InteractiveLabLauncher({ initialCode }: HeavyEditorProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <div className="space-y-3 rounded-xl border border-slate-200 p-4">
        <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-100">
          <code>{initialCode}</code>
        </pre>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          Open interactive lab
        </button>
      </div>
    );
  }

  return <HeavyCodeEditor initialCode={initialCode} />;
}`,
          explanation: {
            ar: "عند زيارة الصفحة لا يُحمَّل المحرّر إطلاقًا، مما يحافظ على `LCP` و`INP` مثاليين؛ وفور نقر المستخدم يبدأ تنزيل الـ chunk المستقل مع هيكل بديل ثابت الارتفاع.",
            en: "On initial page load zero editor JavaScript is downloaded, protecting `LCP` and `INP`; clicking the button triggers the isolated chunk download with a fixed-height placeholder.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قِس مؤشرات `LCP` و`INP` و`CLS` في الإنتاج عبر `useReportWebVitals` وإرسال `sendBeacon` دون حجب الخيط الرئيسي أو تسريب معاملات الاستعلام.",
      "ادفع توجيه `\"use client\"` إلى أصغر أوراق الشجرة ومرّر المحتوى الخادمي عبر `children` للحفاظ على حزمة المتصفح رشيقة.",
      "استخدم `next/dynamic` (مع `ssr: false` داخل مكوّنات العميل فقط) للمكوّنات التفاعلية الثقيلة، و`<Suspense>` لبث استعلامات الخادم البطيئة مع هياكل ثابتة الارتفاع لمنع `CLS`.",
      "تجنّب ملفات التجميع الضخمة (Barrel Files) والـ Polyfills غير الضرورية، وفعّل `optimizePackageImports` و`serverExternalPackages` في `next.config.ts`.",
      "عامل كل سكربت أو حزمة عميل كمصدر محتمل لمخاطر الأداء والأمن معًا: راجع الحزم وقيّد الموارد الخارجية بـ `CSP` و`SRI`.",
    ],
    takeawaysEn: [
      "Measure real-user `LCP`, `INP`, and `CLS` with `useReportWebVitals` and `navigator.sendBeacon` without blocking input or leaking query strings.",
      "Push `\"use client\"` down to minimal interactive leaves and compose server-rendered markup via `children`.",
      "Use `next/dynamic` (with `ssr: false` strictly inside Client Components) for heavy widgets, and `<Suspense>` with dimension-matched skeletons to stream slow server subtrees without `CLS`.",
      "Eliminate barrel-file bloat and unnecessary client polyfills by using direct imports, native `Intl` APIs, `optimizePackageImports`, and `serverExternalPackages`.",
      "Audit client dependencies and external scripts for both performance budgets and security (CSP + SRI).",
    ],
    glossary: [
      {
        term: "LCP (Largest Contentful Paint)",
        definition: {
          ar: "مؤشر يقيس الزمن منذ بدء تحميل الصفحة حتى اكتمال رسم أكبر عنصر مرئي في نطاق الرؤية الأولي (الهدف ≤ 2.5 ثانية).",
          en: "Measures the time from navigation start until the largest visible content element in the viewport finishes rendering (target ≤ 2.5 s).",
        },
      },
      {
        term: "INP (Interaction to Next Paint)",
        definition: {
          ar: "مؤشر يقيس أسوأ زمن استجابة بين تفاعل المستخدم (نقر أو ضغط مفتاح) وحتى الرسم المرئي التالي عبر دورة حياة الصفحة (الهدف ≤ 200ms).",
          en: "Measures responsiveness across all user interactions on a page from input event to next visual paint (target ≤ 200 ms).",
        },
      },
      {
        term: "CLS (Cumulative Layout Shift)",
        definition: {
          ar: "مؤشر عديم الوحدة يقيس مجموع الإزاحات البصرية غير المتوقعة لعناصر الصفحة أثناء التحميل (الهدف ≤ 0.1).",
          en: "A unitless score quantifying unexpected layout jumps of visible elements during page load (target ≤ 0.1).",
        },
      },
      {
        term: "Barrel File",
        definition: {
          ar: "ملف مثل `index.ts` يُعيد تصدير وحدات متعددة من مكان واحد، ما قد يبطئ البناء ويُضعف إزالة الشيفرة الميتة إذا تضخّم.",
          en: "An `index.ts` re-export module aggregating multiple files; large barrels can slow builds and hurt tree-shaking.",
        },
      },
      {
        term: "Code Splitting (`next/dynamic`)",
        definition: {
          ar: "تقسيم حزمة JavaScript إلى أجزاء أصغر تُحمّل عند الحاجة فقط لتقليل زمن التحميل والتمييه الأولي.",
          en: "Splitting JavaScript bundles into deferred chunks loaded on demand to shrink initial download and hydration cost.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Performance architecture blueprint: Server Page + Suspense Streaming + Dynamic Client Leaf
import { Suspense } from "react";
import { WebVitalsReporter } from "@/components/web-vitals-reporter";
import { InteractiveLabLauncher } from "@/components/interactive-lab-launcher";
import { getLessonSummary, getSlowPeerStats } from "@/lib/dal/lessons";

async function PeerStatsPanel({ slug }: { slug: string }) {
  const stats = await getSlowPeerStats(slug);
  return (
    <dl className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 p-4">
      <div>
        <dt className="text-xs text-slate-500">Completions</dt>
        <dd className="text-2xl font-bold">{stats.completions}</dd>
      </div>
      <div>
        <dt className="text-xs text-slate-500">Avg. duration</dt>
        <dd className="text-2xl font-bold">{stats.averageMinutes} min</dd>
      </div>
    </dl>
  );
}

export default async function LessonPerformancePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = await getLessonSummary(slug);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <WebVitalsReporter />
      <h1 className="text-3xl font-bold">{lesson.title}</h1>
      <p className="text-slate-700">{lesson.summary}</p>

      {/* Deferred heavy editor chunk loads ONLY when user clicks launch */}
      <InteractiveLabLauncher initialCode={lesson.starterCode} />

      {/* Slow server query streams progressively with reserved height to avoid CLS */}
      <Suspense
        fallback={
          <div className="h-24 w-full animate-pulse rounded-xl bg-slate-100" />
        }
      >
        <PeerStatsPanel slug={slug} />
      </Suspense>
    </main>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما الأثر المباشر لوضع `\"use client\"` في أعلى `app/layout.tsx` لمجرد إضافة زر تبديل السمة (Theme Toggle)؟",
        questionEn:
          "What is the direct consequence of adding `\"use client\"` at the top of `app/layout.tsx` solely for a theme toggle button?",
        optionsAr: [
          "يُعطّل Next.js ميزة التوجيه بالكامل في التطبيق",
          "تُضمَّن جميع الوحدات المستوردة مباشرة داخل `layout.tsx` في حزمة المتصفح مما يرفع تكلفة التحميل والتمييه ويُضعف `INP`",
          "يمنع المتصفح من تخزين الخطوط المحلية عبر `next/font`",
          "لا يوجد أي أثر لأن Next.js يحذف `\"use client\"` أثناء بناء الإنتاج",
        ],
        optionsEn: [
          "Next.js disables client-side routing across the application",
          "All modules imported directly by `layout.tsx` are pulled into the browser bundle, increasing download and hydration cost and degrading `INP`",
          "Browsers stop caching `next/font` assets",
          "There is no effect because Next.js strips `\"use client\"` during production builds",
        ],
        answer: 1,
        explanationAr:
          "كل استيراد داخل ملف موسوم بـ `\"use client\"` ينضم إلى شجرة العميل؛ لذا يجب استخراج زر التبديل إلى ورقة عميل صغيرة وتمرير باقي المحتوى عبر `children`.",
        explanationEn:
          "Every direct import inside a `\"use client\"` file joins the client dependency graph; extract the toggle into a small client leaf and compose server content through `children`.",
      },
      {
        questionAr:
          "أين يُسمح باستخدام خيار `ssr: false` مع `next/dynamic` في Next.js 15/16 App Router؟",
        questionEn:
          "Where is the `ssr: false` option permitted with `next/dynamic` in Next.js 15/16 App Router?",
        optionsAr: [
          "داخل أي Server Component مباشرة دون قيود",
          "داخل ملف `next.config.ts` فقط",
          "داخل ملف Client Component يحمل التوجيه `\"use client\"`",
          "داخل Route Handlers (`route.ts`) فقط",
        ],
        optionsEn: [
          "Directly inside any Server Component without restriction",
          "Only inside `next.config.ts`",
          "Inside a Client Component module marked with `\"use client\"`",
          "Only inside Route Handlers (`route.ts`)",
        ],
        answer: 2,
        explanationAr:
          "في Next.js 15/16 يمنع إطار العمل استخدام `ssr: false` مباشرة في Server Components ويلزم تغليفه داخل Client Component مخصّص.",
        explanationEn:
          "Next.js 15/16 disallows `ssr: false` directly inside Server Components; wrap the `next/dynamic` call inside a dedicated `\"use client\"` wrapper.",
      },
      {
        questionAr:
          "لماذا يُنصح بضبط ارتفاع ثابت أو نسبة أبعاد للهيكل البديل (`fallback`) داخل `<Suspense>`؟",
        questionEn:
          "Why should a `<Suspense>` `fallback` skeleton reserve an explicit height or aspect ratio matching the resolved content?",
        optionsAr: [
          "لأن React يرفض تصيير `<Suspense>` بدون صنف `h-*`",
          "لتقليل تراكم الإزاحة البصرية (`CLS`) ومنع قفز العناصر الواقعة أسفل المكوّن عند وصول البث",
          "لإجبار المتصفح على تعطيل JavaScript أثناء التحميل",
          "لأن `next/image` لا يعمل داخل `<Suspense>`",
        ],
        optionsEn: [
          "Because React refuses to render `<Suspense>` without an `h-*` class",
          "To prevent Cumulative Layout Shift (`CLS`) by stopping elements below from jumping when the streamed panel arrives",
          "To force the browser to pause JavaScript execution while streaming",
          "Because `next/image` cannot render inside `<Suspense>`",
        ],
        answer: 1,
        explanationAr:
          "حجز المساحة الهندسية مسبقًا يضمن عدم تحرك النصوص أو الأزرار أسفل منطقة البث عند استبدال الهيكل البديل بالبيانات الحقيقية.",
        explanationEn:
          "Reserving the layout footprint ahead of time keeps content below the boundary stationary when streamed markup replaces the fallback.",
      },
      {
        questionAr:
          "أي خيار في `next.config.ts` يعيد كتابة استيرادات ملفات التجميع (Barrel Imports) من حزم كبيرة مثل مكتبات الأيقونات إلى استيرادات فرعية دقيقة تلقائيًا؟",
        questionEn:
          "Which `next.config.ts` option automatically rewrites barrel imports from large third-party packages (such as icon libraries) into targeted module imports?",
        optionsAr: [
          "`experimental.optimizePackageImports`",
          "`images.unoptimized`",
          "`reactStrictMode`",
          "`trailingSlash`",
        ],
        optionsEn: [
          "`experimental.optimizePackageImports`",
          "`images.unoptimized`",
          "`reactStrictMode`",
          "`trailingSlash`",
        ],
        answer: 0,
        explanationAr:
          "يقوم `experimental.optimizePackageImports` بتحويل الاستيرادات المسماة من ملف التجميع إلى استيرادات مباشرة للوحدات المستخدمة فقط، مما يقلص زمن البناء وحجم الحزمة.",
        explanationEn:
          "`experimental.optimizePackageImports` transforms named barrel imports into direct submodule imports so only the icons or utilities actually used are bundled.",
      },
    ],
  },
  {
    slug: "nextjs-security-csp-headers",
    titleAr: "أمن تطبيقات Next.js (`CSP` و`CSRF` و`SSRF` وعزل الأسرار)",
    titleEn: "Next.js security hardening (CSP, CSRF, SSRF, and secret isolation)",
    summaryAr:
      "دليل تحصين شامل لتطبيقات Next.js 15/16 الإنتاجية: بناء سياسة أمان المحتوى (`Content-Security-Policy`) المعتمدة على رموز `nonce` العشوائية لكل طلب، وتكوين ترويسات الحماية الحرجة (`X-Frame-Options` و`Strict-Transport-Security` و`X-Content-Type-Options`)، وفهم آلية حماية `Server Actions` ونقاط `Route Handlers` ضد تزوير الطلبات (`CSRF`) عبر التحقق من ترويسة `Origin`، وسدّ ثغرات تزوير الطلبات من جهة الخادم (`SSRF`) عبر قوائم السماح الصارمة لـ `fetch` الخادم، وفرض عزل الأسرار بـ `server-only` وقواعد `NEXT_PUBLIC_`.",
    summaryEn:
      "A comprehensive production hardening guide for Next.js 15/16 applications: constructing per-request nonce-based `Content-Security-Policy` headers, configuring essential defense-in-depth HTTP headers (`X-Frame-Options`, `Strict-Transport-Security`, `X-Content-Type-Options`), verifying `Origin`/`Host` CSRF protections across Server Actions and Route Handlers, preventing Server-Side Request Forgery (`SSRF`) with strict server-side `fetch` allowlists, and isolating secrets via `server-only` and strict `NEXT_PUBLIC_` boundaries.",
    duration: "115 دقيقة",
    source: "https://nextjs.org/docs/app/guides/content-security-policy",
    prerequisitesAr: [
      "فهم بنية الطلب والاستجابة في Next.js (`proxy.ts` / `middleware.ts`، و`Route Handlers`، و`Server Actions`).",
      "إلمام بأساسيات بروتوكول HTTP، وملفات تعريف الارتباط (`HttpOnly` و`SameSite` و`Secure`)، ونموذج الأصل الواحد (Same-Origin Policy).",
      "معرفة حدود التسلسل بين مكوّنات الخادم ومكوّنات العميل وكيفية عمل متغيرات البيئة في Next.js.",
    ],
    prerequisitesEn: [
      "Solid understanding of Next.js request lifecycle (`proxy.ts`/`middleware.ts`, Route Handlers, and Server Actions).",
      "Working knowledge of HTTP headers, cookies (`HttpOnly`, `SameSite`, `Secure`), and the Same-Origin Policy.",
      "Familiarity with the Server/Client serialization boundary and Next.js environment variable loading.",
    ],
    objectivesAr: [
      "تصميم سياسة `Content-Security-Policy` صارمة تعتمد على `nonce` متغيّر لكل طلب وإرفاق ترويسات `HSTS` و`X-Frame-Options` و`Referrer-Policy`.",
      "فهم آليات الحماية المدمجة ضد `CSRF` في `Server Actions` وتطبيق فحص `Origin` المكافئ داخل `Route Handlers` المعدِّلة للحالة.",
      "بناء طبقة `fetch` خادمية محصّنة ضد هجمات `SSRF` عبر فرض HTTPS وقائمة نطاقات مسموحة ومنع العناوين الخاصة وإعادة التوجيه غير الموثوقة.",
      "منع تسرب الأسرار وبيانات الخادم إلى حزمة المتصفح باستخدام `import \"server-only\"` وطبقة تحويل بيانات (DTO) صارمة.",
    ],
    objectivesEn: [
      "Design a strict per-request nonce-based `Content-Security-Policy` alongside `HSTS`, `X-Frame-Options`, and `Referrer-Policy`.",
      "Understand Next.js built-in `CSRF` defenses for Server Actions and enforce equivalent `Origin` checks in state-changing Route Handlers.",
      "Build an SSRF-resistant server-side `fetch` wrapper enforcing HTTPS, explicit host allowlists, private-network blocking, and redirect control.",
      "Prevent server secrets and raw internal records from crossing into client bundles using `import \"server-only\"` and strict DTO projection.",
    ],
    explanationAr: [
      "يجمع تطبيق Next.js الحديث بين واجهة متصفح تفاعلية وخادم كامل الصلاحيات يتصل بقواعد البيانات والخدمات الداخلية، ما يجعل السطح الأمني مزدوجًا: هجمات تستهدف المتصفح (مثل حقن الشيفرة `XSS` واختطاف النقرات `Clickjacking` وتزوير الطلبات `CSRF`)، وهجمات تستهدف الخادم نفسه (مثل تزوير الطلبات من جهة الخادم `SSRF` وتسريب الأسرار عبر حزمة العميل). التحصين الإنتاجي لا يعتمد على إجراء واحد، بل على مبدأ **الدفاع المتعمّق (Defense in Depth)** حيث تعزّز كل طبقة الطبقة الأخرى.",
      "في خط الدفاع الأول داخل المتصفح تقف **ترويسات الأمان HTTP** وعلى رأسها **`Content-Security-Policy` (CSP)**. بدلًا من السماح بالسكربتات المضمّنة العشوائية (`'unsafe-inline'`) التي تفتح الباب لهجمات XSS، يُولِّد الخادم في كل طلب رمزًا عشوائيًا مشفّرًا لمرة واحدة (**`nonce`**) عبر `crypto.randomUUID()` أو `crypto.getRandomValues`، ويضعه في ترويسة `Content-Security-Policy` ويُمرره عبر ترويسة داخلية للطلب حتى يُطبّقه Next.js تلقائيًا على سكربتاته ومكوّنات `<Script nonce={nonce}>`. وإلى جانب CSP، تحمي ترويسات `X-Frame-Options: DENY` (مع `frame-ancestors 'none'`) من اختطاف النقرات، بينما تُلزم `Strict-Transport-Security` المتصفح بالاتصال المشفّر HTTPS حصريًا.",
      "على صعيد حماية تعديلات الحالة، يوفّر Next.js حماية أساسية مدمجة ضد **`CSRF`** داخل `Server Actions` بمقارنة ترويسة `Origin` مع ترويسة `Host` (أو `X-Forwarded-Host` عبر قائمة `allowedOrigins` عند العمل خلف وكيل عكسي). غير أن هذه الحماية التلقائية لا تُغني عن شيئين أساسيين: أولهما التحقق الصريح من `Origin` وملفات تعريف الارتباط `SameSite=Lax/Strict` داخل نقاط **`Route Handlers`** التي تستقبل `POST` أو `PATCH` أو `DELETE`؛ وثانيهما التحقق دائمًا من المصادقة والصلاحيات داخل كل نقطة تعديل.",
      "أما على جانب الخادم، فتُعدّ ثغرة **`SSRF` (Server-Side Request Forgery)** من أخطر المخاطر عندما يمرّر التطبيق عنوان URL قادمًا من المستخدم (مثل رابط صورة ملف شخصي أو رابط webhook أو معاينة صفحة) مباشرة إلى `fetch()` الخادمي. يمكن لمهاجم توجيه الخادم لقراءة نقطة بيانات السحابة (`169.254.169.254`) أو خدمات Redis/PostgreSQL الداخلية على `127.0.0.1`. إلى جانب منع SSRF عبر قوائم السماح الصارمة، يجب عزل مفاتيح التوقيع وأسرار قواعد البيانات بـ `import \"server-only\"` وعدم إضافة بادئة `NEXT_PUBLIC_` لأي سر إطلاقًا.",
    ],
    explanationEn: [
      "A modern Next.js application combines a browser runtime with a privileged server runtime connected to databases and internal microservices, creating a dual attack surface: browser-targeted threats (`XSS`, `Clickjacking`, `CSRF`) and server-targeted threats (`SSRF`, secret leakage into client bundles). Production hardening relies on **Defense in Depth**, layering independent controls so no single oversight yields a full compromise.",
      "At the browser boundary, **HTTP security headers**—led by **`Content-Security-Policy` (CSP)**—form a critical guardrail. Rather than allowing `'unsafe-inline'` scripts (which neutralizes XSS protection), the server generates a cryptographically random per-request **`nonce`**, attaches it to the `Content-Security-Policy` header, and forwards it via an internal request header so Next.js injects that nonce onto framework scripts and `<Script nonce={nonce}>`. Complementary headers—`X-Frame-Options: DENY` (paired with CSP `frame-ancestors 'none'`), `Strict-Transport-Security` (HSTS), and `X-Content-Type-Options: nosniff`—block framing, protocol downgrades, and MIME sniffing.",
      "For state-changing requests, Next.js mitigates **`CSRF`** in Server Actions by comparing the request `Origin` header against `Host` (or `X-Forwarded-Host` configured via `allowedOrigins` behind reverse proxies). However, custom **`Route Handlers`** accepting `POST`, `PUT`, `PATCH`, or `DELETE` do not automatically enforce that check unless you validate `Origin` explicitly alongside `HttpOnly; Secure; SameSite=Lax` session cookies and server-side authorization.",
      "On the server side, **`SSRF` (Server-Side Request Forgery)** occurs whenever untrusted user input influences the target URL of a server-side `fetch()`—letting attackers probe cloud metadata services (`169.254.169.254`) or internal `localhost` ports. Combining strict URL allowlisting with build-time secret isolation (`import \"server-only\"` and strict `NEXT_PUBLIC_` hygiene) protects both your infrastructure perimeter and your credentials.",
    ],
    sections: [
      {
        title: {
          ar: "توليد `Content-Security-Policy` مع `nonce` لكل طلب وترويسات الأمان الأساسية",
          en: "Per-request nonce-based `Content-Security-Policy` and core security headers",
        },
        paragraphs: {
          ar: [
            "لتطبيق سياسة CSP ديناميكية تعتمد على `nonce` في Next.js 15/16، نُنشئ رمزًا عشوائيًا نقيًا لكل طلب داخل طبقة الاعتراض (`proxy.ts` في Next.js 16 أو `middleware.ts` في Next.js 15) باستخدام Web Crypto API (`crypto.getRandomValues` محوّل إلى Base64). ثم نُلحق السياسة بترويستي الطلب والاستجابة، ونضع `x-nonce` في ترويسات الطلب حتى يتمكن Next.js ومكوّنات الخادم من قراءته.",
            "لاحظ قاعدة مهمة في هندسة الأداء والأمن: الصفحات التي تعتمد على `nonce` متغيّر لكل طلب يجب أن تكون ديناميكية (Dynamic Rendering) لأن الاستجابة المخبّأة الثابتة ستعيد استخدام نفس الـ `nonce` لعدة مستخدمين، مما يُبطل الغرض الأمني للرمز العشوائي. أما الأصول الثابتة (`_next/static` والصور) فتُستثنى عبر `matcher` لتفادي العبء غير الضروري.",
          ],
          en: [
            "To enforce a dynamic nonce-based CSP in Next.js 15/16, generate a fresh cryptographically random nonce on every request inside `proxy.ts` (Next.js 16) or `middleware.ts` (Next.js 15) using the Web Crypto API (`crypto.getRandomValues` encoded as Base64). Attach the policy to both request and response headers and forward `x-nonce` on the request so Next.js and Server Components can apply it.",
            "Remember an essential architectural rule: routes using per-request nonces must render dynamically so a cached HTML response never replays the same nonce across visitors. Exclude static assets (`_next/static`, images, favicon) via the `matcher` config to avoid unnecessary overhead.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// proxy.ts (Next.js 16) / middleware.ts (Next.js 15)
import { NextResponse, type NextRequest } from "next/server";

function generateNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

export function proxy(request: NextRequest) {
  const nonce = generateNonce();
  const isProd = process.env.NODE_ENV === "production";

  const cspDirectives = [
    "default-src 'self'",
    // 'strict-dynamic' trusts scripts loaded by nonce-verified scripts
    \`script-src 'self' 'nonce-\${nonce}' 'strict-dynamic'\`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isProd ? ["upgrade-insecure-requests"] : []),
  ];

  const cspHeader = cspDirectives.join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", cspHeader);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  response.headers.set("Content-Security-Policy", cspHeader);
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );

  if (isProd) {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload",
    );
  }

  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};`,
          explanation: {
            ar: "يولّد الكود `nonce` عشوائيًا طوله 128-بت لكل طلب ديناميكي، ويبني سياسة CSP صارمة تمنع التضمين داخل إطارات (`frame-ancestors 'none'`) وتحظر `<object>` وتُفعّل HSTS في الإنتاج.",
            en: "Generates a 128-bit cryptographic nonce per dynamic request, builds a strict CSP blocking framing (`frame-ancestors 'none'`) and plugins (`object-src 'none'`), and enables HSTS in production.",
          },
          expectedOutput:
            "Every HTML response carries a unique `Content-Security-Policy` nonce plus `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and production `Strict-Transport-Security`.",
        },
        table: {
          title: {
            ar: "ترويسات الأمان الأساسية ودور كل منها في تحصين Next.js",
            en: "Core HTTP security headers and their defense roles in Next.js",
          },
          headers: {
            ar: ["الترويسة", "القيمة الموصى بها", "التهديد الذي تحدّ منه"],
            en: ["Header", "Recommended value", "Threat mitigated"],
          },
          rows: [
            {
              cellsAr: [
                "`Content-Security-Policy`",
                "`default-src 'self'; script-src 'self' 'nonce-...' 'strict-dynamic'; object-src 'none'; frame-ancestors 'none'`",
                "حقن الشيفرة عبر المواقع (`XSS`) وتضمين موارد غير مصرح بها",
              ],
              cellsEn: [
                "`Content-Security-Policy`",
                "`default-src 'self'; script-src 'self' 'nonce-...' 'strict-dynamic'; object-src 'none'; frame-ancestors 'none'`",
                "Cross-Site Scripting (`XSS`) and unauthorized script/data exfiltration",
              ],
            },
            {
              cellsAr: [
                "`Strict-Transport-Security`",
                "`max-age=63072000; includeSubDomains; preload` (في الإنتاج HTTPS فقط)",
                "هجمات خفض البروتوكول (SSL Stripping) واعتراض الجلسات عبر HTTP",
              ],
              cellsEn: [
                "`Strict-Transport-Security`",
                "`max-age=63072000; includeSubDomains; preload` (production HTTPS only)",
                "Protocol downgrade (SSL stripping) and plaintext session interception",
              ],
            },
            {
              cellsAr: [
                "`X-Frame-Options`",
                "`DENY` (مقترنة بـ `frame-ancestors 'none'`)",
                "اختطاف النقرات (`Clickjacking`) عبر تضمين التطبيق داخل `<iframe>` خبيث",
              ],
              cellsEn: [
                "`X-Frame-Options`",
                "`DENY` (paired with CSP `frame-ancestors 'none'`)",
                "`Clickjacking` via embedding the application inside an attacker's `<iframe>`",
              ],
            },
            {
              cellsAr: [
                "`X-Content-Type-Options`",
                "`nosniff`",
                "تفسير المتصفح لملفات مرفوعة كـ JavaScript أو HTML (MIME Sniffing)",
              ],
              cellsEn: [
                "`X-Content-Type-Options`",
                "`nosniff`",
                "MIME-type confusion executing uploaded files as scripts or HTML",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حماية `CSRF` والتحقق من `Origin` في `Server Actions` و`Route Handlers`",
          en: "`CSRF` protection and `Origin` verification in Server Actions and Route Handlers",
        },
        paragraphs: {
          ar: [
            "عند استدعاء **Server Action**، يتحقق Next.js تلقائيًا من تطابق ترويسة `Origin` للطلب مع ترويسة `Host` (أو `X-Forwarded-Host`) لمنع المواقع الخارجية من إرسال طلبات تعديل نيابةً عن المستخدم. وإذا كان تطبيقك يعمل خلف وكيل عكسي أو موازن حمل يغيّر `Host`، فاضبط `experimental.serverActions.allowedOrigins` في `next.config.ts` على النطاقات الموثوقة تحديدًا ولا تستخدم أحرف بدل واسعة مثل `*`.",
            "أما في نقاط **`Route Handlers`** (`app/api/**/route.ts`) التي تُنفّذ عمليات `POST` أو `PATCH` أو `DELETE` بالاعتماد على ملفات تعريف ارتباط الجلسة، فيجب تطبيق فحص `Origin` صريح بنفسك، بالإضافة إلى ضبط ملفات تعريف ارتباط الجلسة بـ `HttpOnly` و`Secure` و`SameSite=Lax` (أو `Strict`). كما يُمنع نهائيًا تنفيذ أي تعديل في حالة قاعدة البيانات داخل طلب `GET`.",
          ],
          en: [
            "When invoking a **Server Action**, Next.js automatically compares the request's `Origin` header against `Host` (or `X-Forwarded-Host`) to block cross-site request forgery. When deployed behind a reverse proxy or CDN that rewrites host headers, explicitly list only trusted hostnames in `experimental.serverActions.allowedOrigins` inside `next.config.ts`—never wildcards.",
            "In custom **`Route Handlers`** (`app/api/**/route.ts`) that mutate state via cookie-authenticated `POST`, `PATCH`, or `DELETE` requests, enforce an explicit `Origin` allowlist check yourself alongside `HttpOnly; Secure; SameSite=Lax` session cookies, and never perform state-changing mutations inside `GET` handlers.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// lib/security/csrf.ts
import "server-only";

const ALLOWED_ORIGINS = new Set<string>(
  (process.env.APP_ALLOWED_ORIGINS ?? "https://academy.example.com")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

export function assertTrustedOrigin(request: Request): boolean {
  // Only enforce on state-changing HTTP methods
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  const origin = request.headers.get("origin");
  if (!origin) {
    // Reject browser-less or stripped-origin cross-site POSTs to cookie routes
    return false;
  }

  try {
    const normalizedOrigin = new URL(origin).origin;
    return ALLOWED_ORIGINS.has(normalizedOrigin);
  } catch {
    return false;
  }
}

// app/api/enrollments/route.ts
import { NextResponse } from "next/server";
import { assertTrustedOrigin } from "@/lib/security/csrf";
import { verifySession } from "@/lib/dal/session";

export async function POST(request: Request) {
  if (!assertTrustedOrigin(request)) {
    return NextResponse.json(
      { error: "Forbidden origin" },
      { status: 403 },
    );
  }

  const session = await verifySession();
  if (!session) {
    return NextResponse.json(
      { error: "Authentication required" },
      { status: 401 },
    );
  }

  // Proceed with strict payload validation and authorized mutation...
  return NextResponse.json({ enrolled: true }, { status: 201 });
}`,
          explanation: {
            ar: "تطبع الدالة `assertTrustedOrigin` قيمة `Origin` وتقارنها بقائمة أصول مسموحة من متغيرات البيئة قبل أي معالجة، مما يحمي نقاط `Route Handlers` المعتمدة على الكوكيز من هجمات `CSRF`.",
            en: "`assertTrustedOrigin` normalizes the `Origin` header and verifies it against an environment-configured allowlist before running any mutation logic, closing the CSRF gap on cookie-authenticated Route Handlers.",
          },
          expectedOutput:
            "Cross-origin `POST` from `https://evil.example` receives `403 Forbidden origin` before touching session or database layers.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: `Origin` + `SameSite` + التحقق من الصلاحيات",
            en: "Security rule: Combine `Origin` checks, `SameSite` cookies, and server authorization",
          },
          body: {
            ar: "لا تعتمد على التحقق من `Referer` وحده لأن بعض المتصفحات تقتطعه، ولا تقبل طلب `POST` يفتقد ترويسة `Origin` على مسار محمي بالكوكيز. اجمع دائمًا بين `SameSite=Lax` (أو `Strict`) وفحص `Origin` والمصادقة والتفويض الصريح.",
            en: "Never rely solely on `Referer` (which policies can strip), and reject missing `Origin` headers on cookie-authenticated mutation routes. Always layer `SameSite=Lax`/`Strict` cookies with explicit `Origin` checks and server-side authorization.",
          },
        },
      },
      {
        title: {
          ar: "منع تزوير الطلبات من جهة الخادم (`SSRF`) في `fetch` الخادمي",
          en: "Preventing Server-Side Request Forgery (`SSRF`) on server-side `fetch`",
        },
        paragraphs: {
          ar: [
            "تحدث ثغرة **SSRF** عندما يُمرَّر رابط وارد من المستخدم — مثل رابط معاينة مقال، أو عنوان webhook، أو صورة خارجية — مباشرة إلى `fetch()` داخل Server Action أو Route Handler أو Server Component. لأن الطلب ينطلق من داخل شبكتك الخاصة، يستطيع المهاجم استغلاله للوصول إلى عناوين الشبكة الداخلية (`127.0.0.1` و`10.0.0.0/8` و`192.168.0.0/16`) أو نقطة البيانات الوصفية السحابية (`169.254.169.254`) لسرقة رموز IAM المؤقتة.",
            "الحل الهندسي الصحيح ليس «قائمة سوداء جزئية» سهلة التحايل (مثل منع كلمة `localhost` فقط)، بل **قائمة سماح صارمة (Allowlist)**: قصر البروتوكول على `https:`، ومطابقة اسم المضيف (`hostname`) ضد قائمة نطاقات مسموحة صراحةً، وحظر عناوين IP الخاصة والحلقية، ومنع إعادة التوجيه التلقائي (`redirect: \"error\"`) لأن خادمًا مسموحًا قد يُعيد التوجيه إلى عنوان داخلي (`302 -> http://169.254.169.254`)، وتعيين مهلة زمنية صارمة عبر `AbortSignal.timeout()`.",
          ],
          en: [
            "**SSRF** arises whenever user-controlled input determines the destination of a server-side `fetch()`—such as link previews, webhook verification, or remote avatar imports. Because the request originates inside your server's network perimeter, an attacker can reach loopback services (`127.0.0.1`), RFC 1918 private subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), or cloud instance metadata endpoints (`169.254.169.254`).",
            "Partial denylists (like blocking only the string `localhost`) are trivially bypassed via IPv6 (`[::1]`), decimal IPs, or HTTP redirects. Instead, enforce a **strict allowlist**: permit `https:` only, match `hostname` against an explicit trusted set, reject raw IP literals and private/link-local ranges, set `redirect: \"error\"` so an allowed host cannot bounce into internal addresses, and cap latency with `AbortSignal.timeout()`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// lib/security/safe-fetch.ts
import "server-only";

const ALLOWED_EXTERNAL_HOSTS = new Set<string>([
  "api.github.com",
  "raw.githubusercontent.com",
]);

const PRIVATE_IP_PATTERNS = [
  /^127\\./,
  /^10\\./,
  /^192\\.168\\./,
  /^169\\.254\\./,
  /^172\\.(1[6-9]|2\\d|3[0-1])\\./,
  /^0\\./,
];

function isDisallowedHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (lower === "localhost" || lower.endsWith(".local") || lower.endsWith(".internal")) {
    return true;
  }
  // Reject IPv6 literals (e.g., [::1], [fe80::1], [fc00::1])
  if (lower.startsWith("[") || lower.includes(":")) {
    return true;
  }
  return PRIVATE_IP_PATTERNS.some((pattern) => pattern.test(lower));
}

export async function safeServerFetch(
  rawUrl: string,
  timeoutMs = 5_000,
): Promise<Response> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("Invalid URL format");
  }

  if (parsed.protocol !== "https:") {
    throw new Error("Only HTTPS outbound requests are allowed");
  }

  if (parsed.username || parsed.password) {
    throw new Error("Embedded URL credentials are forbidden");
  }

  if (isDisallowedHost(parsed.hostname) || !ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname)) {
    throw new Error(\`Outbound host not permitted: \${parsed.hostname}\`);
  }

  // Disable automatic redirects to prevent 302-to-internal-IP SSRF bypasses
  return fetch(parsed.toString(), {
    method: "GET",
    redirect: "error",
    signal: AbortSignal.timeout(timeoutMs),
    headers: { Accept: "application/json" },
  });
}`,
          explanation: {
            ar: "تتحقق `safeServerFetch` من صيغة الرابط، وتفرض HTTPS، وتمنع بيانات الاعتماد المضمنة والعناوين الخاصة، وتُقصر الاتصال على `ALLOWED_EXTERNAL_HOSTS` فقط مع تعطيل إعادة التوجيه التلقائي وتحديد مهلة 5 ثوانٍ.",
            en: "`safeServerFetch` validates URL syntax, enforces HTTPS, rejects embedded credentials and private/IPv6 literals, restricts targets to `ALLOWED_EXTERNAL_HOSTS`, disables automatic redirects, and enforces a 5-second timeout.",
          },
          expectedOutput:
            "Calling `safeServerFetch(\"http://169.254.169.254/latest/meta-data/\")` throws immediately before opening any socket; `safeServerFetch(\"https://api.github.com/repos/...\")` executes safely.",
        },
        table: {
          title: {
            ar: "أساليب التحايل الشائعة في هجمات SSRF وكيفية سدّها",
            en: "Common SSRF bypass techniques and their architectural defenses",
          },
          headers: {
            ar: ["أسلوب التحايل", "مثال هجومي", "الدفاع المطلوب"],
            en: ["Bypass vector", "Attack example", "Required defense"],
          },
          rows: [
            {
              cellsAr: [
                "إعادة التوجيه المفتوحة (Redirect Bounce)",
                "رابط نطاق مسموح يرجع `302` إلى `http://169.254.169.254/`",
                "ضبط `redirect: \"error\"` أو إعادة فحص كل هدف تحويل بنفس قواعد السماح",
              ],
              cellsEn: [
                "HTTP redirect bounce",
                "Allowed host replies `302` pointing to `http://169.254.169.254/`",
                "Use `redirect: \"error\"` or re-validate every redirect hop against the allowlist",
              ],
            },
            {
              cellsAr: [
                "بروتوكولات غير HTTP/HTTPS أو بيانات اعتماد في الرابط",
                "`file:///etc/passwd` أو `https://trusted.com@evil.com`",
                "التحليل عبر `new URL()` وفرض `parsed.protocol === \"https:\"` ورفض `username`/`password`",
              ],
              cellsEn: [
                "Non-HTTPS schemes or URL userinfo spoofing",
                "`file:///etc/passwd` or `https://trusted.com@evil.com`",
                "Parse with `new URL()`, require `protocol === \"https:\"`, and reject `username`/`password`",
              ],
            },
            {
              cellsAr: [
                "تخطي حظر `localhost` عبر IPv6 أو DNS Rebinding",
                "`http://[::1]:5432` أو نطاق عام يُحلَّل إلى `127.0.0.1`",
                "قائمة سماح للنطاقات الموثوقة + فحص عنوان IP المُحلَّل وعزل شبكة الخروج (Egress Firewall)",
              ],
              cellsEn: [
                "IPv6 loopback or DNS rebinding",
                "`http://[::1]:5432` or a public domain resolving to `127.0.0.1`",
                "Strict hostname allowlist + resolved-IP verification + infrastructure egress firewall",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عزل الأسرار عبر `server-only` وضوابط `NEXT_PUBLIC_` وتنقية DTO",
          en: "Secret isolation with `server-only`, `NEXT_PUBLIC_` hygiene, and DTO projection",
        },
        paragraphs: {
          ar: [
            "في Next.js، أي متغير بيئة يبدأ بالبادئة **`NEXT_PUBLIC_`** يُضمَّن حرفيًا (Inlined) داخل شيفرة JavaScript المرسلة لكل متصفح وقت البناء. لذلك لا يجوز مطلقًا وضع مفاتيح API خاصة، أو سلاسل اتصال قواعد البيانات، أو مفاتيح توقيع الجلسات تحت `NEXT_PUBLIC_`. كما أن أي ملف يتعامل مع أسرار الخادم أو قاعدة البيانات يجب أن يبدأ بـ **`import \"server-only\"`** بحيث يُفشل Next.js عملية البناء فورًا إذا استورده مطور عن طريق الخطأ داخل Client Component.",
            "وحتى مع `server-only`، يبقى خطر آخر خفي: تمرير كائن مستخدم خام قادم من ORM (مثل `user` الذي يحتوي على `passwordHash` و`resetToken` و`internalNotes`) كخاصية `props` من Server Component إلى Client Component. لأن Next.js يُسلسل تلك الخصائص داخل حمولة RSC HTML، ستنكشف الحقول الحساسة في المتصفح حتى لو لم يعرضها المكوّن بصريًا! لذا اعتمد دائمًا طبقة **Data Access Layer (DAL)** تُسقط الحقول عبر **DTO صريح** لا يُرجع إلا ما تحتاجه الواجهة فعليًا.",
          ],
          en: [
            "In Next.js, any environment variable prefixed with **`NEXT_PUBLIC_`** is statically inlined into browser JavaScript bundles at build time. Never prefix database URLs, signing keys, or third-party API secrets with `NEXT_PUBLIC_`. Mark every server-secret and database module with **`import \"server-only\"`** so the build fails immediately if a Client Component ever imports it accidentally.",
            "Even with `server-only`, another subtle leak happens when a Server Component passes a raw ORM record (containing `passwordHash`, `sessionSalt`, or `internalFlags`) as props into a Client Component. Next.js serializes every prop into the RSC payload visible in browser DevTools even if the JSX never renders those fields. Always project records through a **Data Access Layer (DAL)** returning a minimal, explicit **DTO**.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// lib/dal/user-dto.ts
import "server-only";

interface RawUserRecord {
  id: string;
  displayName: string;
  locale: "ar" | "en";
  role: "student" | "instructor";
  passwordHash: string;
  mfaSecret: string | null;
}

export interface PublicUserDto {
  id: string;
  displayName: string;
  locale: "ar" | "en";
  role: "student" | "instructor";
}

export function getRequiredServerSecret(envName: "SESSION_SIGNING_SECRET" | "DATABASE_URL"): string {
  const value = process.env[envName];
  if (!value || value.trim().length < 16) {
    // Throw a generic message — never echo the secret value in error output
    throw new Error(\`Missing or invalid server configuration: \${envName}\`);
  }
  return value;
}

export function toPublicUserDto(record: RawUserRecord): PublicUserDto {
  // Explicit allowlist projection: passwordHash and mfaSecret can NEVER cross the RSC boundary
  return {
    id: record.id,
    displayName: record.displayName,
    locale: record.locale,
    role: record.role,
  };
}`,
          explanation: {
            ar: "يفرض `import \"server-only\"` بقاء الوحدة على الخادم وقت البناء، وتتحقق `getRequiredServerSecret` من وجود الأسرار دون طباعتها، وتُقيد `toPublicUserDto` البيانات العابرة إلى Client Components بقائمة حقول مسموحة فقط.",
            en: "`import \"server-only\"` enforces server-only compilation, `getRequiredServerSecret` validates server configuration without echoing secrets, and `toPublicUserDto` applies allowlist projection before data crosses to Client Components.",
          },
          expectedOutput:
            "Importing `lib/dal/user-dto.ts` from any `\"use client\"` file fails the Next.js build immediately; serialized RSC payloads contain only `id`, `displayName`, `locale`, and `role`.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قواعد نظافة الأسرار غير القابلة للتفاوض",
            en: "Non-negotiable secret hygiene rules",
          },
          body: {
            ar: "لا تحفظ أي سر في Git أو الشيفرة المصدرية أبدًا؛ احفظ في المستودع ملف `.env.example` بقيم وهمية توثيقية فقط، واستخدم `import \"server-only\"` في كل ملف يقرأ `process.env` الحساس، ولا تُمرر كائنات قاعدة البيانات الخام إلى مكوّنات العميل.",
            en: "Never commit secrets into Git or source code; commit only `.env.example` with placeholder documentation values, guard every secret-reading module with `import \"server-only\"`, and never forward raw database entities to Client Components.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "فخ إضافة `'unsafe-inline'` و`'unsafe-eval'` إلى `script-src` لإسكات أخطاء CSP",
          en: "Pitfall: Adding `'unsafe-inline'` and `'unsafe-eval'` to `script-src` to silence CSP errors",
        },
        body: {
          ar: "إضافة `'unsafe-inline'` و`'unsafe-eval'` في الإنتاج يُفرغ سياسة `Content-Security-Policy` من قيمتها الأساسية في صدّ هجمات XSS. استخدم بدلًا من ذلك رموز `nonce` عشوائية لكل طلب مع `'strict-dynamic'` وأزل أي سكربتات مضمّنة غير موثّقة.",
          en: "Allowing `'unsafe-inline'` and `'unsafe-eval'` in production guts CSP's core XSS protection. Use per-request cryptographic nonces paired with `'strict-dynamic'` and eliminate unverified inline scripts.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ تمرير رابط المستخدم مباشرة إلى `fetch()` الخادمي في نقطة معاينة أو استيراد",
          en: "Pitfall: Passing a user-supplied URL directly to server-side `fetch()`",
        },
        body: {
          ar: "بناء نقطة مثل `/api/preview?url=...` تستدعي `fetch(url)` مباشرة يحوّل خادم Next.js إلى وكيل هجومي (Open SSRF Proxy) قادر على استكشاف الشبكة الداخلية وبيانات السحابة. طبّق دائمًا قائمة سماح للنطاقات، وحظر IP الخاصة، وتعطيل إعادة التوجيه التلقائي.",
          en: "Exposing `/api/preview?url=...` that calls `fetch(url)` directly turns your Next.js server into an SSRF pivot into internal services and cloud metadata. Always enforce host allowlists, private IP blocking, and `redirect: \"error\"`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قراءة `x-nonce` في مكوّن خادم وتمريره بأمان إلى `next/script`",
          en: "Exercise 1: Reading `x-nonce` in a Server Component and passing it safely to `next/script`",
        },
        prompt: {
          ar: "اكتب مكوّن خادم `RootAnalyticsScript` يقرأ ترويسة `x-nonce` باستخدام `await headers()` في Next.js 15/16، ويُصيّر سكربت تحليلات أولي مستضاف محليًا عبر `next/script` باستراتيجية `afterInteractive` ومعرّف `nonce`، دون تضمين أي سكربت خارجي غير موثوق.",
          en: "Write a `RootAnalyticsScript` Server Component that reads the `x-nonce` header via `await headers()` in Next.js 15/16 and renders a first-party analytics script using `next/script` with `strategy=\"afterInteractive\"` and the verified `nonce`.",
        },
        requirements: {
          ar: [
            "استخدم `await headers()` من `next/headers` (الصيغة غير المتزامنة في Next.js 15/16).",
            "تحقّق من وجود `nonce` بصيغة صالحة قبل تمريره، وأرجع `null` إذا كان غائبًا.",
            "مرّر `nonce` إلى `<Script src=\"/scripts/metrics.js\" strategy=\"afterInteractive\" nonce={nonce} />`.",
          ],
          en: [
            "Use `await headers()` from `next/headers` (async API in Next.js 15/16).",
            "Validate that `nonce` is non-empty before rendering, returning `null` if absent.",
            "Pass `nonce` to `<Script src=\"/scripts/metrics.js\" strategy=\"afterInteractive\" nonce={nonce} />`.",
          ],
        },
        hint: {
          ar: "استدعاء `await headers()` يحوّل المسار تلقائيًا إلى تصيير ديناميكي، وهو ما يضمن توليد `nonce` فريد لكل طلب وعدم تسريبه في ذاكرة التخزين المؤقت.",
          en: "Calling `await headers()` automatically opts the route into dynamic rendering, ensuring each request gets a fresh, uncached nonce.",
        },
        solution: {
          language: "tsx",
          code: `// components/root-analytics-script.tsx
import { headers } from "next/headers";
import Script from "next/script";

const BASE64_NONCE_PATTERN = /^[A-Za-z0-9+/=]{16,64}$/;

export async function RootAnalyticsScript() {
  const headerStore = await headers();
  const nonce = headerStore.get("x-nonce");

  if (!nonce || !BASE64_NONCE_PATTERN.test(nonce)) {
    return null;
  }

  return (
    <Script
      id="first-party-metrics"
      src="/scripts/metrics.js"
      strategy="afterInteractive"
      nonce={nonce}
    />
  );
}`,
          explanation: {
            ar: "يتحقق المكوّن من وجود `x-nonce` وصلاحيته النمطية ثم يمرره إلى `next/script` بحيث يوافق المتصفح على تشغيل السكربت تحت سياسة CSP الصارمة دون الحاجة إلى `'unsafe-inline'`.",
            en: "Validates `x-nonce` against a strict Base64 pattern and attaches it to `next/script` so browsers authorize execution under a strict CSP without `'unsafe-inline'`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبار وحدات التحقق من روابط `SSRF` وتنقية DTO",
          en: "Exercise 2: Implementing a strict SSRF URL validator with allowlisted hosts",
        },
        prompt: {
          ar: "اكتب دالة خادمية صرفة `validateWebhookTarget(rawUrl: string, allowedHosts: ReadonlySet<string>): URL` تتحقق من أن الرابط يستخدم `https:`، ويقع ضمن قائمة النطاقات المسموحة، ولا يحتوي على منفذ غير قياسي أو بيانات اعتماد أو عناوين شبكة داخلية، وتُرجع كائن `URL` آمنًا أو ترمي خطأً واضحًا.",
          en: "Implement a pure server-side validator `validateWebhookTarget(rawUrl: string, allowedHosts: ReadonlySet<string>): URL` that requires `https:`, checks `allowedHosts`, rejects non-standard ports, embedded credentials, and private/loopback hosts, returning a validated `URL` or throwing a descriptive error.",
        },
        requirements: {
          ar: [
            "أضف `import \"server-only\"` في أعلى الوحدة.",
            "ارفض أي منفذ غير المنفذ الافتراضي (`parsed.port !== \"\"` و`parsed.port !== \"443\"`).",
            "ارفض `localhost` وعناوين IPv4 الخاصة (`127.*` و`10.*` و`169.254.*` و`192.168.*` و`172.16-31.*`) وعناوين IPv6.",
          ],
          en: [
            "Include `import \"server-only\"` at the top of the module.",
            "Reject non-standard ports (`parsed.port !== \"\"` and `parsed.port !== \"443\"`).",
            "Reject `localhost`, private IPv4 ranges (`127.*`, `10.*`, `169.254.*`, `192.168.*`, `172.16-31.*`), and IPv6 literals.",
          ],
        },
        hint: {
          ar: "طبّع `parsed.hostname.toLowerCase()` قبل مقارنته مع `allowedHosts` لأن أسماء النطاقات غير حساسة لحالة الأحرف.",
          en: "Normalize `parsed.hostname.toLowerCase()` before checking `allowedHosts` because DNS hostnames are case-insensitive.",
        },
        solution: {
          language: "typescript",
          code: `import "server-only";

const PRIVATE_IPV4 =
  /^(127\\.|10\\.|169\\.254\\.|192\\.168\\.|0\\.|172\\.(1[6-9]|2\\d|3[0-1])\\.)/;

export function validateWebhookTarget(
  rawUrl: string,
  allowedHosts: ReadonlySet<string>,
): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("Malformed webhook URL");
  }

  if (parsed.protocol !== "https:") {
    throw new Error("Webhook URL must use HTTPS");
  }

  if (parsed.username || parsed.password) {
    throw new Error("Webhook URL must not include credentials");
  }

  if (parsed.port !== "" && parsed.port !== "443") {
    throw new Error("Webhook URL must use standard HTTPS port 443");
  }

  const host = parsed.hostname.toLowerCase();
  if (
    host === "localhost" ||
    host.includes(":") ||
    PRIVATE_IPV4.test(host) ||
    !allowedHosts.has(host)
  ) {
    throw new Error("Webhook target host is not on the allowlist");
  }

  return parsed;
}`,
          explanation: {
            ar: "تغلق الدالة مسارات التحايل عبر المنافذ غير القياسية (`:6379` أو `:5432`)، وبيانات الاعتماد المضمّنة، والشبكات الداخلية، وتضمن أن الاستدعاء لا يخرج إلا نحو المضيفات المصرّح بها.",
            en: "Closes bypasses via internal ports (`:6379`, `:5432`), embedded credentials, and private ranges, guaranteeing outbound webhooks only target explicitly allowlisted hosts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم سياسة `Content-Security-Policy` قائمة على `nonce` متغيّر لكل طلب مع `'strict-dynamic'` و`frame-ancestors 'none'` وتجنّب `'unsafe-inline'` في الإنتاج.",
      "أرفق ترويسات `X-Frame-Options: DENY` و`X-Content-Type-Options: nosniff` و`Referrer-Policy` و`Strict-Transport-Security` (على HTTPS في الإنتاج).",
      "تحقّق من ترويسة `Origin` صراحةً داخل `Route Handlers` المعدّلة للحالة، واضبط `allowedOrigins` بدقة عند العمل خلف وكيل عكسي مع `Server Actions`.",
      "احمِ كل `fetch()` خادمي يتأثر بمدخلات المستخدم ضد `SSRF` بفرض HTTPS وقائمة نطاقات مسموحة ورفض العناوين الخاصة وضبط `redirect: \"error\"` ومهلة `AbortSignal.timeout`.",
      "اعزل وحدات الأسرار وقاعدة البيانات بـ `import \"server-only\"`، ولا تضع أي سر في `NEXT_PUBLIC_`، وأسقط الحقول الحساسة عبر DTO قبل تمرير البيانات إلى Client Components.",
    ],
    takeawaysEn: [
      "Enforce a per-request nonce-based `Content-Security-Policy` with `'strict-dynamic'` and `frame-ancestors 'none'`, avoiding `'unsafe-inline'` in production.",
      "Ship defense-in-depth headers: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and production `Strict-Transport-Security`.",
      "Explicitly validate `Origin` on cookie-authenticated mutating Route Handlers and scope `allowedOrigins` tightly for reverse-proxied Server Actions.",
      "Defend server-side `fetch()` against `SSRF` using HTTPS-only enforcement, hostname allowlists, private-IP blocking, `redirect: \"error\"`, and `AbortSignal.timeout`.",
      "Guard server modules with `import \"server-only\"`, keep secrets out of `NEXT_PUBLIC_`, and project database records into minimal DTOs before crossing the RSC boundary.",
    ],
    glossary: [
      {
        term: "CSP Nonce",
        definition: {
          ar: "رمز عشوائي مشفّر يُولّد لمرة واحدة لكل طلب HTTP ويُدرج في ترويسة `Content-Security-Policy` والوسوم المصرّح بتشغيلها فقط لمنع XSS.",
          en: "A cryptographically random per-request token placed in both the `Content-Security-Policy` header and authorized `<script>` tags to block injected XSS.",
        },
      },
      {
        term: "HSTS (`Strict-Transport-Security`)",
        definition: {
          ar: "ترويسة استجابة تُلزم المتصفح باستخدام HTTPS فقط للنطاق لفترة محددة لمنع هجمات خفض التشفير.",
          en: "An HTTP response header instructing browsers to communicate with the domain exclusively over HTTPS for a specified duration.",
        },
      },
      {
        term: "CSRF (Cross-Site Request Forgery)",
        definition: {
          ar: "هجوم يخدع متصفح مستخدم مسجّل الدخول لإرسال طلب تعديل غير مقصود إلى تطبيقك مستغلًا الإرسال التلقائي للكوكيز.",
          en: "An attack tricking an authenticated user's browser into sending an unintended state-changing request carrying ambient session cookies.",
        },
      },
      {
        term: "SSRF (Server-Side Request Forgery)",
        definition: {
          ar: "ثغرة تتيح للمهاجم إجبار الخادم على إرسال طلبات شبكة نحو عناوين داخلية أو نقاط بيانات سحابية غير متاحة من الإنترنت العام.",
          en: "A vulnerability letting an attacker induce the server to issue network requests toward internal subnets or cloud metadata endpoints.",
        },
      },
      {
        term: "`server-only`",
        definition: {
          ar: "حزمة فحص وقت البناء تُوقف التجميع بخطأ واضح إذا جرى استيراد وحدة خادمية حساسة داخل Client Component.",
          en: "A build-time marker package that fails compilation if a server-only module is accidentally imported into a Client Component.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Hardened Next.js security blueprint: CSP nonce + CSRF Origin check + SSRF allowlist
// 1) next.config.ts — reverse-proxy Server Action origins & static security headers
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["academy.example.com"],
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

// 2) lib/security/fetch-github-metadata.ts — server-only + SSRF-safe outbound call
import "server-only";

const TRUSTED_HOSTS = new Set(["api.github.com"]);

export async function fetchTrustedRepoMeta(repoPath: string) {
  if (!/^[a-zA-Z0-9_.-]+\\/[a-zA-Z0-9_.-]+$/.test(repoPath)) {
    throw new Error("Invalid repository identifier");
  }

  const target = new URL(\`https://api.github.com/repos/\${repoPath}\`);
  if (target.protocol !== "https:" || !TRUSTED_HOSTS.has(target.hostname)) {
    throw new Error("Blocked outbound host");
  }

  const res = await fetch(target.toString(), {
    redirect: "error",
    signal: AbortSignal.timeout(4_000),
    headers: { Accept: "application/vnd.github+json" },
  });

  if (!res.ok) {
    throw new Error(\`Upstream status \${res.status}\`);
  }

  const data = (await res.json()) as { full_name: string; stargazers_count: number };
  return { fullName: data.full_name, stars: data.stargazers_count };
}`,
    quiz: [
      {
        questionAr:
          "لماذا يجب توليد رمز `nonce` جديد لكل طلب HTTP بدلًا من استخدام قيمة `nonce` ثابتة في `next.config.ts`؟",
        questionEn:
          "Why must a CSP `nonce` be freshly generated per HTTP request rather than hardcoded statically in `next.config.ts`?",
        optionsAr: [
          "لأن المتصفح يرفض أي `nonce` يزيد طوله عن 8 أحرف",
          "لأن المهاجم إذا عرف قيمة `nonce` الثابتة يمكنه إرفاقها في سكربت XSS محقون وتجاوز سياسة CSP بالكامل",
          "لأن `next/config` لا يدعم ترويسة `Content-Security-Policy`",
          "لأن `nonce` الثابت يُعطّل خطوط `next/font`",
        ],
        optionsEn: [
          "Because browsers reject any `nonce` longer than 8 characters",
          "Because a static, predictable `nonce` lets an attacker stamp the same value onto an injected XSS `<script>` tag and bypass CSP",
          "Because `next.config.ts` cannot send a `Content-Security-Policy` header",
          "Because a static `nonce` disables `next/font`",
        ],
        answer: 1,
        explanationAr:
          "أمان الـ `nonce` يقوم على عدم إمكانية تخمينه؛ فإذا كان ثابتًا أو مخبّأً ومشتركًا بين الطلبات فقد قدرته على منع تنفيذ السكربتات المحقونة.",
        explanationEn:
          "A nonce only protects against XSS if attackers cannot predict it; a static or cached nonce can be reused in injected script tags.",
      },
      {
        questionAr:
          "ما أهمية ضبط `redirect: \"error\"` في دالة `fetch()` خادمية تستقبل رابطًا خارجيًا للوقاية من `SSRF`؟",
        questionEn:
          "Why is setting `redirect: \"error\"` critical on a server-side `fetch()` wrapper designed to mitigate `SSRF`?",
        optionsAr: [
          "لتسريع تحليل JSON في المتصفح",
          "لمنع نطاق مسموح خارجي من إرجاع استجابة `302` تُعيد توجيه الخادم تلقائيًا إلى عنوان داخلي مثل `http://169.254.169.254/`",
          "لإلغاء الحاجة إلى استخدام HTTPS",
          "لتمكين إرسال ملفات تعريف الارتباط عبر النطاقات تلقائيًا",
        ],
        optionsEn: [
          "To speed up browser JSON parsing",
          "To prevent an allowlisted external host from replying `302` and silently redirecting the server fetch to an internal address like `http://169.254.169.254/`",
          "To eliminate the need for HTTPS",
          "To enable automatic cross-origin cookie forwarding",
        ],
        answer: 1,
        explanationAr:
          "التحقق من الرابط الأول وحده لا يكفي إذا اتّبع `fetch` التحويلات تلقائيًا؛ لأن التحويل `302` يمكن أن يتجاوز قائمة السماح ويصل إلى الشبكة الداخلية.",
        explanationEn:
          "Validating only the initial URL is insufficient if `fetch` follows redirects automatically; a `302` hop can pivot directly into internal infrastructure.",
      },
      {
        questionAr:
          "ماذا يحدث عند إضافة `import \"server-only\"` في أعلى ملف `lib/db.ts` ثم استيراده خطأً داخل مكوّن يحمل `\"use client\"`؟",
        questionEn:
          "What happens when a module starting with `import \"server-only\"` (such as `lib/db.ts`) is accidentally imported by a `\"use client\"` component?",
        optionsAr: [
          "يُخفي Next.js متغيرات البيئة تلقائيًا ويستمر البناء بنجاح",
          "يفشل بناء Next.js فورًا برسالة خطأ واضحة تمنع تسرب الوحدة الخادمية إلى حزمة المتصفح",
          "يُحوّل Next.js مكوّن العميل تلقائيًا إلى Server Component",
          "يُنفّذ الملف داخل Web Worker في المتصفح",
        ],
        optionsEn: [
          "Next.js silently blanks out environment variables and completes the build",
          "The Next.js build fails immediately with a clear error preventing the server module from entering the client bundle",
          "Next.js automatically converts the Client Component into a Server Component",
          "The module executes inside a browser Web Worker",
        ],
        answer: 1,
        explanationAr:
          "تعمل حزمة `server-only` كحاجز أمان وقت البناء يوقف التجميع فورًا بدل السماح بتسرب شيفرة الخادم أو الأسرار إلى المتصفح.",
        explanationEn:
          "`server-only` acts as a compile-time guardrail that halts the build rather than letting server code or credentials leak into client bundles.",
      },
      {
        questionAr:
          "لماذا لا يكفي عدم عرض حقل `passwordHash` في JSX عند تمرير كائن `user` خام من Server Component إلى Client Component؟",
        questionEn:
          "Why is omitting `passwordHash` from JSX insufficient if you pass a raw `user` database object as a prop from a Server Component to a Client Component?",
        optionsAr: [
          "لأن React يحذف كل الخصائص غير المعروضة فقط في وضع التطوير",
          "لأن Next.js يُسلسل كامل كائن الـ prop داخل حمولة RSC HTML المرسلة إلى المتصفح، فيصبح الحقل مرئيًا لأي شخص يفحص الاستجابة",
          "لأن TypeScript يمنع إرسال كائنات تحتوي على أكثر من 3 حقول",
          "لأن `passwordHash` يُبطل ترويسة `Strict-Transport-Security`",
        ],
        optionsEn: [
          "Because React strips unused props only in development mode",
          "Because Next.js serializes the entire prop object into the RSC payload sent to the browser, exposing hidden fields in network responses",
          "Because TypeScript forbids passing objects with more than 3 properties",
          "Because `passwordHash` invalidates `Strict-Transport-Security`",
        ],
        answer: 1,
        explanationAr:
          "كل خاصية تُمرّر عبر حدود Server -> Client تُرسل عبر الشبكة ضمن حمولة RSC؛ لذا يجب تحويل السجل إلى DTO آمن قبل تمريره.",
        explanationEn:
          "Every prop crossing the Server-to-Client boundary is serialized over the wire in the RSC payload; always project records to a minimal DTO first.",
      },
    ],
  },
  {
    slug: "nextjs-testing-vitest-playwright",
    titleAr: "الاختبار الآلي بـ`Vitest` و`Playwright`",
    titleEn: "Automated testing with Vitest and Playwright",
    summaryAr:
      "منهجية هندسية لبناء شبكة أمان اختبارية متكاملة في تطبيقات Next.js 15/16 App Router: اختبار المنطق الصرف ومكوّنات العميل بسرعة فائقة عبر `Vitest` و`React Testing Library`، واختبار نقاط `Route Handlers` وطبقة الوصول للبيانات (`DAL`) للتحقق من التحقق من المدخلات ورموز الاستجابة والصلاحيات، وكتابة اختبارات طرف-إلى-طرف (`E2E`) بـ`Playwright` تغطي مكوّنات الخادم غير المتزامنة وتدفقات العربية (`ar` / `RTL`) والإنجليزية (`en` / `LTR`)، ودمجها في خطوط التكامل المستمر (`CI`) دون أسرار حقيقية أو اختبارات متذبذبة.",
    summaryEn:
      "An engineering guide to building a complete automated test safety net for Next.js 15/16 App Router applications: fast unit and component tests with `Vitest` and `React Testing Library`, direct tests for `Route Handlers` and Data Access Layer (`DAL`) modules verifying validation and authorization, end-to-end (`E2E`) tests with `Playwright` covering `async` Server Components and both Arabic (`ar` / `RTL`) and English (`en` / `LTR`) user journeys, and reliable CI pipelines using secret-free test fixtures.",
    duration: "110 دقيقة",
    source: "https://nextjs.org/docs/app/guides/testing/vitest",
    prerequisitesAr: [
      "فهم بنية App Router (مكوّنات الخادم غير المتزامنة، مكوّنات العميل، `Route Handlers`، وطبقة `DAL`).",
      "إلمام بأساسيات إمكانية الوصول (`ARIA roles` و`labels`) وطبقة التدويل (`RTL` و`LTR`).",
      "معرفة أولية بـ TypeScript الصارم وتشغيل أوامر `pnpm` في بيئة التطوير وCI.",
    ],
    prerequisitesEn: [
      "Solid understanding of App Router building blocks (async Server Components, Client Components, Route Handlers, and DAL).",
      "Working knowledge of accessibility (`ARIA` roles and labels) and `RTL`/`LTR` internationalization.",
      "Familiarity with strict TypeScript and running `pnpm` scripts locally and in CI.",
    ],
    objectivesAr: [
      "اختيار طبقة الاختبار المناسبة في هرم الاختبارات لتطبيق Next.js (Vitest للمنطق الصرف ومكوّنات العميل وRoute Handlers، وPlaywright لـ async Server Components وتدفقات المتصفح الكاملة).",
      "كتابة اختبارات وحدات ومكوّنات عميل قابلة للصيانة باستخدام `Vitest` و`Testing Library` و`user-event` بالاعتماد على أدوار إمكانية الوصول لا أصناف CSS.",
      "اختبار نقاط `Route Handlers` وطبقة `DAL` عبر طلبات `Request` حقيقية للتحقق من رفض المدخلات غير الصالحة والمستخدمين غير المصرح لهم (`400`/`401`/`403`).",
      "بناء اختبارات `Playwright` تتحقق من التدفقات ثنائية اللغة (`ar` RTL و`en` LTR) وتشغيلها بثبات داخل خط `CI` ببيانات اختبارية خالية من الأسرار.",
    ],
    objectivesEn: [
      "Choose the right test layer for each Next.js concern (Vitest for pure logic, Client Components, and Route Handlers; Playwright for async Server Components and full browser journeys).",
      "Author maintainable unit and Client Component tests using `Vitest`, `React Testing Library`, and `user-event` targeting accessible roles rather than styling classes.",
      "Test `Route Handlers` and `DAL` functions directly with real `Request` instances to verify `400`/`401`/`403` security and validation paths.",
      "Write deterministic `Playwright` E2E specs verifying both `ar` (`RTL`) and `en` (`LTR`) flows inside CI with secret-free fixtures.",
    ],
    explanationAr: [
      "لا يكفي التحقق اليدوي من الصفحات بعد كل تعديل في تطبيق إنتاجي يضم عشرات المسارات والتفاعلات وواجهتي `RTL` و`LTR`. لكن الخطأ المقابل هو محاولة اختبار كل شيء بأداة واحدة: فتشغيل متصفح كامل لاختبار دالة حساب درجات بسيطة يُبطئ التطوير، بينما محاولة محاكاة كامل بيئة خادم Next.js ومكوّنات الخادم غير المتزامنة داخل `jsdom` تنتج اختبارات هشة مليئة بالمحاكاة الزائفة (Mocks). لذلك تعتمد تطبيقات Next.js 15/16 الناضجة **توزيعًا مدروسًا بين `Vitest` و`Playwright`**.",
      "يبرع **`Vitest`** (مع `React Testing Library` و`jsdom`) في حلقة التغذية الراجعة السريعة التي تكتمل في بضع ثوانٍ: اختبار الدوال الصرفة (مثل التحقق من المدخلات، وحساب التقدم، وتنسيق DTO، وفلاتر SSRF)، واختبار **مكوّنات العميل المتزامنة** (Client Components) من منظور المستخدم عبر `getByRole` و`getByLabelText` و`userEvent`، وكذلك استدعاء دوال **`Route Handlers`** (`GET`/`POST`/`PATCH`) مباشرة بكائنات `Request` قياسية للتحقق من رموز الحالة وحدود التفويض.",
      "أما **مكوّنات الخادم غير المتزامنة (`async` Server Components)** وتكاملها مع التوجيه وملفات تعريف الارتباط والتخزين المؤقت وتبديل اتجاه المستند بين العربية (`dir=\"rtl\"`) والإنجليزية (`dir=\"ltr\"`)، فيوصي توثيق Next.js الرسمي باختبارها عبر اختبارات **طرف-إلى-طرف (`E2E`) باستخدام `Playwright`** ضد نسخة بناء إنتاجية حقيقية (`next build` ثم `next start`). بهذا الشكل يختبر Playwright ما يراه المستخدم تمامًا: HTML المبثوث، والتمييه، وترويسات الأمان، والتخطيط المرئي في الاتجاهين.",
      "ولكي يظل خط التكامل المستمر (**CI**) موثوقًا وسريعًا، يجب التزام قاعدتين صارمتين: **الحتمية (Determinism)** بعدم استخدام مهلات زمنية عشوائية مثل `waitForTimeout` والاعتماد على تأكيدات Playwright ذات الانتظار التلقائي (`expect(locator).toBeVisible()`)، و**النظافة الأمنية لبيانات الاختبار (Secret-Free Fixtures)** بعدم وضع أي مفاتيح API حقيقية أو كلمات مرور إنتاجية أو بيانات مستخدمين حقيقية داخل ملفات الاختبار أو لقطات التتبع (Traces).",
    ],
    explanationEn: [
      "Manual click-testing cannot reliably guard a production Next.js codebase spanning dozens of routes, security checks, and bilingual `RTL`/`LTR` layouts. Equally counterproductive is forcing one tool onto every layer: booting a headless browser to verify a pure scoring utility wastes CI minutes, while mocking away Next.js internals to run `async` Server Components in `jsdom` produces brittle tests with low confidence. Mature Next.js 15/16 teams pair **`Vitest`** and **`Playwright`** by responsibility.",
      "**`Vitest`** (paired with `React Testing Library` and `jsdom`) powers rapid feedback loops completing in seconds: unit-testing pure domain logic (input validators, progress calculators, DTO mappers, SSRF allowlists), testing synchronous **Client Components** via user-centric accessible queries (`getByRole`, `getByLabelText`, `userEvent`), and invoking **`Route Handlers`** (`GET`/`POST`/`PATCH`) directly with Web Standard `Request` objects to assert status codes and authorization boundaries.",
      "Because **`async` Server Components** rely on the Next.js server runtime, streaming, cookies, and routing, official Next.js guidance recommends verifying them through **`Playwright` E2E tests** running against a real production build (`next build` + `next start`). Playwright validates what real learners experience: streamed HTML, hydration, security headers, keyboard accessibility, and both `ar` (`dir=\"rtl\"`) and `en` (`dir=\"ltr\"`) layouts.",
      "Sustaining a trustworthy **CI pipeline** rests on two strict practices: **determinism** (replacing arbitrary `waitForTimeout` sleeps with Playwright's auto-retrying web-first assertions) and **secret-free test hygiene** (keeping real API keys, production credentials, and personal user data completely out of test fixtures, snapshots, and CI logs).",
    ],
    sections: [
      {
        title: {
          ar: "اختبار المنطق الصرف ومكوّنات العميل بـ `Vitest` و`React Testing Library`",
          en: "Unit-testing pure logic and Client Components with `Vitest` and `Testing Library`",
        },
        paragraphs: {
          ar: [
            "يتميّز `Vitest` بدعم TypeScript الأصلي وسرعة التنفيذ والتكامل السلس مع React عبر `@vitejs/plugin-react` وبيئة `jsdom`. القاعدة الذهبية عند اختبار مكوّنات العميل هي **الاستعلام كما يفعل المستخدم وتقنيات إمكانية الوصول**: استخدم `screen.getByRole(\"button\", { name: ... })` و`getByLabelText` بدلًا من الاستعلام عبر أسماء أصناف Tailwind أو `data-testid` إلا عند الضرورة القصوى. هذا النهج يختبر إمكانية الوصول والمنطق التفاعلي معًا في اختبار واحد.",
            "ابدأ دائمًا بفصل قواعد العمل الصرفة (مثل حساب نسبة الإنجاز أو التحقق من صيغة المدخلات) في دوال مستقلة سهلة الاختبار خلال أجزاء من الثانية، ثم اكتب اختبارات تكامل خفيفة لمكوّنات العميل باستخدام `userEvent.setup()` لمحاكاة النقرات والكتابة الحقيقية.",
          ],
          en: [
            "`Vitest` delivers native TypeScript support, fast execution, and seamless React integration via `@vitejs/plugin-react` and `jsdom`. When testing Client Components, query the DOM the way real users and assistive technologies do: prefer `screen.getByRole`, `getByLabelText`, and `getByText` over Tailwind classes or internal implementation details so every test simultaneously enforces accessibility.",
            "Keep pure business rules (score calculation, validation helpers, date formatters) in framework-agnostic modules that execute in milliseconds, then cover interactive Client Components with `@testing-library/user-event` to simulate realistic clicks and keyboard input.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// components/__tests__/enrollment-filter.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EnrollmentFilter } from "../enrollment-filter";

describe("EnrollmentFilter", () => {
  it("filters courses by accessible search input and announces result count", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(
      <EnrollmentFilter
        label="Search courses"
        courses={[
          { slug: "nextjs-app-router", title: "Next.js App Router" },
          { slug: "postgres-indexing", title: "PostgreSQL Indexing" },
        ]}
        onSelect={onSelect}
      />,
    );

    const searchBox = screen.getByRole("searchbox", { name: "Search courses" });
    await user.type(searchBox, "Next.js");

    expect(screen.getByRole("button", { name: "Next.js App Router" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "PostgreSQL Indexing" })).toBeNull();

    await user.click(screen.getByRole("button", { name: "Next.js App Router" }));
    expect(onSelect).toHaveBeenCalledWith("nextjs-app-router");
  });
});`,
          explanation: {
            ar: "يختبر المثال مكوّن العميل عبر `getByRole(\"searchbox\")` و`userEvent.type` للتحقق من سلوك الترشيح وإمكانية الوصول معًا دون الاعتماد على أصناف CSS.",
            en: "Exercises the Client Component via `getByRole(\"searchbox\")` and `userEvent.type`, validating both filtering logic and semantic accessibility without coupling to CSS classes.",
          },
          expectedOutput:
            "PASS  components/__tests__/enrollment-filter.test.tsx (1 passed, ~45 ms).",
        },
        table: {
          title: {
            ar: "توزيع طبقات الاختبار في تطبيقات Next.js 15/16 App Router",
            en: "Testing pyramid allocation for Next.js 15/16 App Router applications",
          },
          headers: {
            ar: ["الطبقة", "الأداة المناسبة", "ما الذي يُختبر فيها؟", "ملاحظة معمارية"],
            en: ["Layer", "Primary tool", "What to verify", "Architectural note"],
          },
          rows: [
            {
              cellsAr: [
                "اختبار الوحدات (Unit)",
                "`Vitest` (`node` environment)",
                "دوال التحقق، فلاتر SSRF، محوّلات DTO، منقّحات السجلات، المنطق الصرف",
                "الأسرع (ملّي ثوانٍ) ولا تحتاج إلى DOM أو متصفح",
              ],
              cellsEn: [
                "Unit tests",
                "`Vitest` (`node` environment)",
                "Validators, SSRF filters, DTO mappers, log redactors, pure domain logic",
                "Fastest feedback (milliseconds); no DOM or browser overhead",
              ],
            },
            {
              cellsAr: [
                "مكوّنات العميل (Component)",
                "`Vitest` + `Testing Library` (`jsdom`)",
                "التفاعل، حالة النماذج، سمات `ARIA`، الرسائل ثنائية اللغة",
                "مثالية لأوراق `\"use client\"` المتزامنة؛ لا تحاول تشغيل `async` RSC فيها",
              ],
              cellsEn: [
                "Client Components",
                "`Vitest` + `Testing Library` (`jsdom`)",
                "Interactivity, form feedback, `ARIA` semantics, bilingual labels",
                "Ideal for synchronous `\"use client\"` leaves; avoid hacking `async` RSC into `jsdom`",
              ],
            },
            {
              cellsAr: [
                "طبقة الخادم (`Route Handlers` / `DAL`)",
                "`Vitest` (`node` environment)",
                "رموز HTTP (`200`/`400`/`401`/`403`)، فحص `Origin`، تفويض الوصول، بنية JSON",
                "استدعِ `POST(new Request(...))` مباشرة وحقن تبعية قاعدة البيانات أو محاكاتها",
              ],
              cellsEn: [
                "Route Handlers & DAL",
                "`Vitest` (`node` environment)",
                "HTTP status codes (`200`/`400`/`401`/`403`), `Origin` checks, RBAC/ownership, JSON schemas",
                "Invoke `POST(new Request(...))` directly with injected/mocked repository dependencies",
              ],
            },
            {
              cellsAr: [
                "طرف-إلى-طرف (`E2E`)",
                "`Playwright` ضد `next build && next start`",
                "`async` Server Components، البث، الكوكيز، تدفقات `ar` (RTL) و`en` (LTR)، الترويسات الأمنية",
                "تغطي المسارات الحرجة للمستخدم ببيانات اختبارية معزولة وخالية من الأسرار",
              ],
              cellsEn: [
                "End-to-end (`E2E`)",
                "`Playwright` against `next build && next start`",
                "`async` Server Components, streaming, cookies, `ar` (RTL) & `en` (LTR) flows, security headers",
                "Covers critical user journeys against isolated, secret-free test state",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اختبار `Route Handlers` وطبقة `DAL` ببيانات اختبارية خالية من الأسرار",
          en: "Testing `Route Handlers` and `DAL` with secret-free fixtures",
        },
        paragraphs: {
          ar: [
            "لأن `Route Handlers` في App Router تستقبل كائن `Request` القياسي وتُرجع كائن `Response` قياسيًا، يمكنك استيراد الدوال `GET` و`POST` و`DELETE` مباشرة داخل `Vitest` في بيئة `node` دون تشغيل خادم HTTP! هذا يتيح اختبار المسارات السعيدة ومسارات الرفض الأمني (غياب الجلسة `401`، أصل `Origin` غير موثوق `403`، حمولة JSON غير صالحة `400`) بسرعة هائلة.",
            "احرص دائمًا على فصل طبقة المصادقة وقاعدة البيانات خلف وحدة `DAL` واضحة يسهل استبدالها في الاختبارات عبر `vi.mock` أو حقن التبعيات، واستخدم قيمًا اصطناعية واضحة (`student@example.com` ومعرّفات مثل `usr_test_001`) لا تشبه أي مفاتيح أو حسابات حقيقية.",
          ],
          en: [
            "Because App Router `Route Handlers` accept standard Web `Request` objects and return `Response` objects, you can import `GET`, `POST`, and `DELETE` directly inside `Vitest`'s `node` environment without spinning up an HTTP server. This makes it effortless to test happy paths alongside security failure modes (`401` unauthenticated, `403` untrusted `Origin`, `400` malformed JSON).",
            "Keep session lookup and persistence behind a clean `DAL` seam so tests can inject or mock dependencies cleanly, and always construct fixtures with clearly synthetic RFC 2606 identifiers (`student@example.com`, `usr_test_001`) rather than real credentials or PII.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// app/api/notes/__tests__/route.test.ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../route";

const mockVerifySession = vi.fn();
const mockCreateNote = vi.fn();

vi.mock("@/lib/dal/session", () => ({
  verifySession: () => mockVerifySession(),
}));

vi.mock("@/lib/dal/notes", () => ({
  createNote: (input: unknown) => mockCreateNote(input),
}));

describe("POST /api/notes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects unauthenticated requests with 401 before touching DAL", async () => {
    mockVerifySession.mockResolvedValue(null);

    const request = new Request("https://academy.example.com/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://academy.example.com",
      },
      body: JSON.stringify({ lessonSlug: "nextjs-security-csp-headers", body: "Great lesson!" }),
    });

    const response = await POST(request);
    expect(response.status).toBe(401);
    expect(mockCreateNote).not.toHaveBeenCalled();
  });

  it("validates payload and scopes creation to verified session userId", async () => {
    // Synthetic, secret-free test session fixture
    mockVerifySession.mockResolvedValue({ userId: "usr_test_001", role: "student" });
    mockCreateNote.mockResolvedValue({ id: "note_test_01" });

    const request = new Request("https://academy.example.com/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://academy.example.com",
      },
      body: JSON.stringify({
        lessonSlug: "nextjs-security-csp-headers",
        body: "Always enforce allowlists for SSRF defense.",
      }),
    });

    const response = await POST(request);
    const json = (await response.json()) as { id: string };

    expect(response.status).toBe(201);
    expect(json.id).toBe("note_test_01");
    expect(mockCreateNote).toHaveBeenCalledWith({
      authorId: "usr_test_001",
      lessonSlug: "nextjs-security-csp-headers",
      body: "Always enforce allowlists for SSRF defense.",
    });
  });
});`,
          explanation: {
            ar: "يتحقق الاختبار من رفض الطلب غير المصادق (`401`) وعدم استدعاء قاعدة البيانات، ثم يثبت أن عملية الإنشاء تُقيّد بـ `session.userId` باستخدام بيانات اختبارية اصطناعية خالية من الأسرار.",
            en: "Verifies that unauthenticated callers receive `401` without reaching the DAL, then proves creation binds strictly to `session.userId` using synthetic, secret-free fixtures.",
          },
          expectedOutput:
            "PASS  app/api/notes/__tests__/route.test.ts (2 passed, ~18 ms).",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: بيانات اختبار خالية تمامًا من الأسرار وبيانات المستخدمين الحقيقية",
            en: "Security rule: Strictly secret-free and PII-free test fixtures",
          },
          body: {
            ar: "لا تضع أبدًا مفاتيح API حقيقية، أو كلمات مرور قواعد بيانات إنتاجية، أو رسائل بريد وبيانات شخصية حقيقية داخل ملفات الاختبار أو `fixtures/` أو تقارير `Playwright`. استخدم نطاقات `example.com` المحجوزة، وقاعدة بيانات اختبارية مؤقتة منفصلة عن الإنتاج، وعطّل تسجيل الترويسات الحساسة في آثار Playwright المرفوعة كـ CI artifacts.",
            en: "Never commit real API keys, production database credentials, or real user PII into test suites, `fixtures/`, or Playwright artifacts. Use reserved `example.com` domains, isolated ephemeral test databases, and scrub sensitive headers/cookies from CI traces.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات `Playwright` طرف-إلى-طرف لتدفقات العربية (`ar` RTL) والإنجليزية (`en` LTR)",
          en: "`Playwright` E2E verification for Arabic (`ar` RTL) and English (`en` LTR) flows",
        },
        paragraphs: {
          ar: [
            "في تطبيقات ثنائية اللغة، قد تعمل شجرة المكوّنات بصريًا في الإنجليزية (`LTR`) بينما تتكسر المحاذاة أو اتجاه الأسهم أو التنقل في العربية (`RTL`)، أو يختفي وسم `lang` و`dir` عند التبديل بين المسارات. يتيح `Playwright` التحقق الآلي من كلا الاتجاهين في متصفح Chromium حقيقي: فحص سمات `html[lang]` و`html[dir]`، والتحقق من الخصائص الحسابية مثل `getComputedStyle(document.documentElement).direction`، والتأكد من خلو الصفحة من أخطاء Console أو استجابات `5xx`.",
            "يضمن استهداف العناصر عبر أدوار إمكانية الوصول (`page.getByRole(\"heading\", { level: 1 })` و`page.getByRole(\"navigation\")`) أن الاختبارات تتحقق من البنية الدلالية للصفحة في اللغتين معًا، بينما توفر تأكيدات Playwright ذات الانتظار التلقائي (`await expect(...).toHaveAttribute(...)`) مقاومة عالية للتذبذب دون الحاجة لأي `sleep`.",
          ],
          en: [
            "In bilingual apps, layouts frequently pass visual inspection in English (`LTR`) while breaking alignment, directional attributes, or navigation order in Arabic (`RTL`). `Playwright` automates verification for both locales inside a real browser: asserting `<html lang=\"ar\" dir=\"rtl\">` and `<html lang=\"en\" dir=\"ltr\">`, checking computed CSS direction, navigating through `async` Server Component routes, and catching uncaught page errors.",
            "Targeting landmarks via accessible locators (`page.getByRole(\"navigation\")`, `page.getByRole(\"heading\", { level: 1 })`) validates semantics across both languages, while Playwright's auto-retrying web-first assertions (`await expect(...).toHaveAttribute(...)`) eliminate flaky manual sleeps.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// e2e/bilingual-navigation.spec.ts
import { expect, test } from "@playwright/test";

const LOCALE_SCENARIOS = [
  {
    locale: "ar",
    expectedDir: "rtl",
    path: "/ar/courses/nextjs",
    headingPattern: /Next\\.js|الأداء|المسار/,
  },
  {
    locale: "en",
    expectedDir: "ltr",
    path: "/en/courses/nextjs",
    headingPattern: /Next\\.js|Course|App Router/i,
  },
] as const;

for (const scenario of LOCALE_SCENARIOS) {
  test(\`renders \${scenario.locale} (\${scenario.expectedDir}) route accessibly without runtime errors\`, async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const response = await page.goto(scenario.path, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);

    // 1. Verify HTML lang, dir, and computed CSS writing direction
    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", scenario.locale);
    await expect(html).toHaveAttribute("dir", scenario.expectedDir);

    const computedDir = await html.evaluate(
      (el) => window.getComputedStyle(el).direction,
    );
    expect(computedDir).toBe(scenario.expectedDir);

    // 2. Verify semantic landmarks and main heading are visible
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      scenario.headingPattern,
    );

    // 3. Verify security headers on the document response
    const headers = response?.headers() ?? {};
    expect(headers["x-content-type-options"]).toBe("nosniff");

    expect(pageErrors).toEqual([]);
  });
}`,
          explanation: {
            ar: "يختبر الملف المسارين `/ar` و`/en` آليًا: يتحقق من `lang` و`dir` واتجاه CSS المحسوب، ووجود معالم `<main>` و`<h1>`، وترويسات الأمان، وخلو المتصفح من أخطاء التشغيل.",
            en: "Exercises both `/ar` and `/en` routes in a real browser, asserting `lang`, `dir`, computed CSS direction, `<main>` and `<h1>` landmarks, security headers, and zero uncaught page errors.",
          },
          expectedOutput:
            "2 passed (ar RTL + en LTR flows verified against production build).",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تفضيل محدّدات إمكانية الوصول (Role Locators) على أصناف CSS",
            en: "Prefer accessible role locators over CSS or Tailwind selectors",
          },
          body: {
            ar: "تغيّر ألوان الأزرار أو أصناف Tailwind لا يعني تعطل الميزة. استخدم `getByRole` و`getByLabel` حتى لا ينكسر الاختبار مع تحسينات التصميم، وفي الوقت نفسه يلتقط أي تراجع في إمكانية الوصول فورًا.",
            en: "Styling refactors should never break functional tests. Using `getByRole` and `getByLabel` keeps E2E specs resilient to visual redesigns while immediately catching accessibility regressions.",
          },
        },
      },
      {
        title: {
          ar: "ضبط `Playwright` وتشغيل اختبارات موثوقة في خط `CI`",
          en: "Configuring `Playwright` and deterministic `CI` pipelines",
        },
        paragraphs: {
          ar: [
            "يجب تشغيل اختبارات `Playwright` في `CI` ضد **بناء الإنتاج الفعلي** (`pnpm build && pnpm start`) لا ضد خادم التطوير (`next dev`)، لأن وضع الإنتاج يكشف أخطاء التجميع، وأخطاء التمييه الصارمة، وترويسات CSP الحقيقية، ويعمل بسرعة وثبات أكبر بكثير. تتيح خاصية `webServer` في `playwright.config.ts` تشغيل الخادم وانتظار جاهزية نقطة `/api/health` قبل بدء الاختبارات.",
            "لضبط خط `CI` فعّال، رتّب المراحل من الأسرع إلى الأبطأ (Fail Fast): أولًا `pnpm type-check` و`pnpm lint`، ثم `pnpm test:unit` (Vitest)، ثم `pnpm build`، وأخيرًا `pnpm test:e2e` (Playwright) مع تفعيل `trace: \"on-first-retry\"` فقط لتشخيص الإخفاقات دون تضخيم التخزين أو تسريب بيانات حساسة.",
          ],
          en: [
            "Always run `Playwright` in `CI` against a **production build** (`pnpm build && pnpm start`) rather than `next dev`: production mode surfaces real bundling issues, strict hydration mismatches, and production CSP headers while running far faster and more predictably. Configure `playwright.config.ts`'s `webServer` block to wait for `/api/health` readiness before executing specs.",
            "Structure CI stages in fail-fast order: `pnpm type-check` and `pnpm lint` first, then `pnpm test:unit` (Vitest), then `pnpm build`, and finally `pnpm test:e2e` (Playwright) with `trace: \"on-first-retry\"` to capture diagnostics without storing unnecessary artifacts.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// playwright.config.ts — deterministic CI setup against production build
import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3000);
const BASE_URL = \`http://127.0.0.1:\${PORT}\`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",

  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  ],

  webServer: {
    command: "pnpm --filter web start",
    url: \`\${BASE_URL}/api/health\`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
    env: {
      NODE_ENV: "production",
      PORT: String(PORT),
    },
  },
});`,
          explanation: {
            ar: "يضبط `playwright.config.ts` الحماية من `test.only` في CI عبر `forbidOnly`، ويشغّل خادم الإنتاج منتظرًا نقطة `/api/health`، ويلتقط التتبع واللقطات عند الفشل أو إعادة المحاولة فقط.",
            en: "Enforces `forbidOnly` in CI, boots the production server waiting on `/api/health`, and captures traces/screenshots strictly on retries or failures.",
          },
          expectedOutput:
            "CI runs `type-check -> lint -> vitest run -> next build -> playwright test`, failing fast on static errors and verifying real production HTML/RTL/LTR behavior.",
        },
        table: {
          title: {
            ar: "أسباب تذبذب الاختبارات (`Flaky Tests`) في CI والحلول الحتمية",
            en: "Common causes of flaky tests in CI and deterministic fixes",
          },
          headers: {
            ar: ["سبب التذبذب", "مثال خاطئ", "الحل الحتمي"],
            en: ["Flakiness cause", "Anti-pattern", "Deterministic fix"],
          },
          rows: [
            {
              cellsAr: [
                "الانتظار الزمني الثابت",
                "`await page.waitForTimeout(2000)`",
                "استخدام تأكيدات الانتظار التلقائي مثل `await expect(locator).toBeVisible()`",
              ],
              cellsEn: [
                "Hard-coded sleeps",
                "`await page.waitForTimeout(2000)`",
                "Use auto-retrying assertions such as `await expect(locator).toBeVisible()`",
              ],
            },
            {
              cellsAr: [
                "حالة مشتركة بين الاختبارات المتوازية",
                "اختباران يعدّلان نفس سجل المستخدم في قاعدة البيانات في الوقت ذاته",
                "إنشاء معرّف فريد أو مساحة بيانات معزولة لكل اختبار مع تنظيف تلقائي",
              ],
              cellsEn: [
                "Shared mutable state across parallel workers",
                "Two specs mutating the exact same database user row concurrently",
                "Provision isolated per-test records/IDs or transactional fixtures",
              ],
            },
            {
              cellsAr: [
                "الاعتماد على خدمات خارجية عبر الإنترنت أثناء CI",
                "استدعاء GitHub API أو بوابة دفع حقيقية في كل تشغيل CI",
                "اعتراض الطلبات الخارجية في طبقة الاختبار أو استخدام خادم محاكاة محلي حتمي",
              ],
              cellsEn: [
                "Live third-party network calls in CI",
                "Calling live external APIs or payment gateways on every pull request",
                "Stub outbound adapters at the boundary or run a local deterministic mock server",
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
          ar: "فخ محاولة اختبار `async` Server Components مباشرة داخل `jsdom` في Vitest",
          en: "Pitfall: Trying to render `async` Server Components directly inside `jsdom`",
        },
        body: {
          ar: "مكوّنات الخادم غير المتزامنة تعتمد على واجهات خادم Next.js (`headers` و`cookies` و`next/cache` والبث) التي لا تتوفر أصليًا في `jsdom`. افصل المنطق الصرف في دوال تختبرها بـ `Vitest`، واختبر تدفقات `async` Server Components الحقيقية عبر `Playwright`.",
          en: "`async` Server Components depend on Next.js server primitives (`headers`, `cookies`, `next/cache`, streaming) absent in `jsdom`. Unit-test extracted pure helpers in `Vitest` and verify full `async` Server Components end-to-end with `Playwright`.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ تسريب أسرار أو ملفات تعريف ارتباط حقيقية في `fixtures` أو لقطات `Playwright`",
          en: "Pitfall: Leaking real credentials or session cookies in fixtures or Playwright traces",
        },
        body: {
          ar: "حفظ ملف حالة مصادقة حقيقي (`storageState.json`) في Git أو استخدام مفتاح API إنتاجي في الاختبارات يعرّض حسابات المنصة للاختراق. أضف ملفات الحالة المؤقتة إلى `.gitignore` واستخدم بيانات اصطناعية محلية فقط.",
          en: "Committing authenticated `storageState.json` files or running tests against production API keys exposes real accounts. Git-ignore ephemeral auth state files and run tests strictly against isolated synthetic fixtures.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبار مكوّن عميل لاختبار قصير (`QuizQuestionCard`) باستخدام `Vitest` و`Testing Library`",
          en: "Exercise 1: Unit-testing an interactive `QuizQuestionCard` with `Vitest` and `Testing Library`",
        },
        prompt: {
          ar: "اكتب مجموعة اختبارات `Vitest` لمكوّن العميل `QuizQuestionCard` تتحقق من اختيار إجابة عبر أزرار الراديو المتاحة (`role=\"radio\"`)، وتفعيل زر الإرسال، وإعلان النتيجة داخل عنصر `role=\"status\"` مع استدعاء `onAnswer(isCorrect)`.",
          en: "Write a `Vitest` + `Testing Library` suite for a `QuizQuestionCard` Client Component that verifies selecting an accessible radio option, submitting the answer, announcing feedback via `role=\"status\"`, and invoking `onAnswer(isCorrect)`.",
        },
        requirements: {
          ar: [
            "استخدم `userEvent.setup()` و`screen.getByRole` دون أي استعلام بأصناف CSS.",
            "اختبر حالتين: إجابة صحيحة (`onAnswer(true)`) وإجابة خاطئة (`onAnswer(false)`).",
            "تحقّق من تعطيل زر الإرسال قبل اختيار أي خيار.",
          ],
          en: [
            "Use `userEvent.setup()` and `screen.getByRole` with zero CSS-class selectors.",
            "Cover both a correct selection (`onAnswer(true)`) and an incorrect selection (`onAnswer(false)`).",
            "Assert that the submit button starts disabled until an option is selected.",
          ],
        },
        hint: {
          ar: "استخدم `toHaveProperty(\"disabled\", true)` أو `expect(button).toBeDisabled()` (عند تفعيل `@testing-library/jest-dom`) للتحقق من حالة التعطيل.",
          en: "Check button disabled state via `expect(submitBtn.hasAttribute(\"disabled\")).toBe(true)` (or `toBeDisabled()` with `@testing-library/jest-dom`).",
        },
        solution: {
          language: "tsx",
          code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { QuizQuestionCard } from "../quiz-question-card";

const SAMPLE_QUESTION = {
  prompt: "Which header enforces HTTPS-only connections?",
  options: ["X-Powered-By", "Strict-Transport-Security"],
  correctIndex: 1,
};

describe("QuizQuestionCard", () => {
  it("keeps submit disabled initially and reports true on the correct choice", async () => {
    const user = userEvent.setup();
    const onAnswer = vi.fn();

    render(<QuizQuestionCard question={SAMPLE_QUESTION} onAnswer={onAnswer} />);

    const submitBtn = screen.getByRole("button", { name: /check answer/i });
    expect((submitBtn as HTMLButtonElement).disabled).toBe(true);

    await user.click(
      screen.getByRole("radio", { name: "Strict-Transport-Security" }),
    );
    expect((submitBtn as HTMLButtonElement).disabled).toBe(false);

    await user.click(submitBtn);
    expect(onAnswer).toHaveBeenCalledWith(true);
    expect(screen.getByRole("status").textContent).toMatch(/correct/i);
  });

  it("reports false and displays guidance when an incorrect option is submitted", async () => {
    const user = userEvent.setup();
    const onAnswer = vi.fn();

    render(<QuizQuestionCard question={SAMPLE_QUESTION} onAnswer={onAnswer} />);

    await user.click(screen.getByRole("radio", { name: "X-Powered-By" }));
    await user.click(screen.getByRole("button", { name: /check answer/i }));

    expect(onAnswer).toHaveBeenCalledWith(false);
    expect(screen.getByRole("status").textContent).toMatch(/try again|incorrect/i);
  });
});`,
          explanation: {
            ar: "يغطي الاختبار دورة التفاعل الكاملة بأساليب إمكانية الوصول القياسية (`radio` و`button` و`status`) ويتأكد من منع الإرسال قبل الاختيار.",
            en: "Covers the complete interaction lifecycle via semantic ARIA roles (`radio`, `button`, `status`) and verifies initial disabled guardrails.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبار `Playwright` لتبديل اللغة من العربية (`RTL`) إلى الإنجليزية (`LTR`)",
          en: "Exercise 2: `Playwright` E2E test switching from Arabic (`RTL`) to English (`LTR`)",
        },
        prompt: {
          ar: "اكتب اختبار `Playwright` يبدأ من الصفحة الرئيسية العربية `/ar`، ويتحقق من `dir=\"rtl\"` و`lang=\"ar\"`، ثم ينقر زر تبديل اللغة للانتقال إلى `/en` ويتحقق من تحديث الرابط و`dir=\"ltr\"` و`lang=\"en\"` دون أي أخطاء وحدة تحكم.",
          en: "Write a `Playwright` test starting at `/ar`, asserting `dir=\"rtl\"` and `lang=\"ar\"`, clicking the accessible language switcher to navigate to `/en`, and confirming URL, `dir=\"ltr\"`, `lang=\"en\"`, and zero runtime errors.",
        },
        requirements: {
          ar: [
            "استخدم `await expect(page).toHaveURL(/\\/en/)` بدلًا من انتظار زمني ثابت.",
            "تحقّق من تغيّر السمتين `lang` و`dir` على عنصر `<html>`.",
            "سجّل أي خطأ `pageerror` وتأكد أن القائمة فارغة في نهاية الاختبار.",
          ],
          en: [
            "Use `await expect(page).toHaveURL(/\\/en/)` instead of fixed timeouts.",
            "Assert both `lang` and `dir` attribute updates on the `<html>` element.",
            "Capture `pageerror` events and assert none occurred.",
          ],
        },
        hint: {
          ar: "استخدم `page.getByRole(\"link\", { name: /English/i })` أو `getByRole(\"button\", ...)` حسب عنصر التبديل حتى يظل الاختبار مرتبطًا بإمكانية الوصول.",
          en: "Target the switcher with `page.getByRole(\"link\", { name: /English/i })` (or `button`) to keep the selector accessible.",
        },
        solution: {
          language: "typescript",
          code: `import { expect, test } from "@playwright/test";

test("switches cleanly from Arabic RTL to English LTR", async ({ page }) => {
  const runtimeErrors: string[] = [];
  page.on("pageerror", (err) => runtimeErrors.push(err.message));

  await page.goto("/ar");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("lang", "ar");
  await expect(html).toHaveAttribute("dir", "rtl");

  await page.getByRole("link", { name: /English/i }).click();

  await expect(page).toHaveURL(/\\/en(\\/|$)/);
  await expect(html).toHaveAttribute("lang", "en");
  await expect(html).toHaveAttribute("dir", "ltr");
  await expect(page.getByRole("main")).toBeVisible();
  expect(runtimeErrors).toEqual([]);
});`,
          explanation: {
            ar: "يتحقق الاختبار من سلامة الانتقال بين اتجاهي الكتابة واللغة في متصفح حقيقي مع استخدام تأكيدات ذات انتظار تلقائي تمنع التذبذب.",
            en: "Verifies real-browser locale and writing-direction transitions using auto-retrying assertions that stay deterministic in CI.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وزّع الاختبارات بذكاء: `Vitest` للمنطق الصرف ومكوّنات العميل و`Route Handlers`، و`Playwright` لمكوّنات الخادم غير المتزامنة وتدفقات المتصفح الكاملة.",
      "استعلم عن عناصر الواجهة عبر أدوار إمكانية الوصول (`getByRole` و`getByLabelText`) لتختبر الوظيفة وإمكانية الوصول معًا دون هشاشة.",
      "اختبر مسارات الرفض الأمني في `Route Handlers` (`400` و`401` و`403`) كما تختبر مسارات النجاح (`200`/`201`).",
      "تحقّق آليًا في `Playwright` من كلٍ من العربية (`ar` / `dir=\"rtl\"`) والإنجليزية (`en` / `dir=\"ltr\"`) ضد نسخة بناء الإنتاج الفعلية.",
      "حافظ على خلو بيانات الاختبار ولقطات CI تمامًا من الأسرار الحقيقية وبيانات المستخدمين الشخصية.",
    ],
    takeawaysEn: [
      "Split test responsibilities cleanly: `Vitest` for pure logic, Client Components, and Route Handlers; `Playwright` for `async` Server Components and full browser flows.",
      "Query UI elements via accessible roles (`getByRole`, `getByLabelText`) to test functionality and accessibility together without brittle selectors.",
      "Test security rejection paths (`400`, `401`, `403`) in Route Handlers alongside happy paths (`200`/`201`).",
      "Automate both `ar` (`dir=\"rtl\"`) and `en` (`dir=\"ltr\"`) verification in `Playwright` against a real production build.",
      "Keep all test fixtures, auth states, and CI artifacts strictly free of real secrets and PII.",
    ],
    glossary: [
      {
        term: "`Vitest`",
        definition: {
          ar: "إطار اختبار سريع مدعوم بـ Vite يدعم TypeScript أصليًا ويوفر واجهة اختبار حديثة للوحدات ومكوّنات العميل وRoute Handlers.",
          en: "A fast Vite-powered test runner with native TypeScript support suited for unit, Client Component, and Route Handler testing.",
        },
      },
      {
        term: "`React Testing Library`",
        definition: {
          ar: "مكتبة اختبار تشجّع على فحص المكوّنات من منظور المستخدم وأدوار ARIA بدلًا من اختبار تفاصيل التنفيذ الداخلية.",
          en: "A component testing library encouraging user-centric queries (`ARIA` roles and labels) over internal implementation details.",
        },
      },
      {
        term: "`Playwright`",
        definition: {
          ar: "أداة اختبار طرف-إلى-طرف (E2E) تشغّل متصفحات حقيقية للتحقق من المسارات الكاملة و`async` Server Components وتدفقات RTL/LTR.",
          en: "An end-to-end browser automation framework used to verify full Next.js routes, `async` Server Components, and RTL/LTR journeys.",
        },
      },
      {
        term: "Web-First Assertions",
        definition: {
          ar: "تأكيدات غير متزامنة في Playwright تُعيد المحاولة تلقائيًا حتى يتحقق الشرط أو تنتهي المهلة، مما يمنع تذبذب الاختبارات.",
          en: "Async Playwright assertions that automatically retry until the condition holds or times out, eliminating arbitrary sleeps.",
        },
      },
      {
        term: "Secret-Free Test Fixture",
        definition: {
          ar: "بيانات اختبار اصطناعية ومعزولة لا تحتوي على أي مفاتيح API حقيقية أو كلمات مرور أو بيانات شخصية حقيقية.",
          en: "Synthetic, isolated test data containing zero real API keys, production passwords, or real user PII.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// vitest.config.ts — Fast Next.js App Router unit & component testing config
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: false,
    include: ["src/**/*.test.{ts,tsx}"],
    exclude: ["e2e/**", "node_modules/**", ".next/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      include: ["src/lib/**", "src/components/**"],
    },
  },
});`,
    quiz: [
      {
        questionAr:
          "ما الطريقة الموصى بها رسميًا في Next.js 15/16 لاختبار مكوّنات الخادم غير المتزامنة (`async` Server Components)؟",
        questionEn:
          "What is the officially recommended approach in Next.js 15/16 for testing `async` Server Components?",
        optionsAr: [
          "تحويلها مؤقتًا إلى `\"use client\"` أثناء الاختبار فقط",
          "اختبارها عبر اختبارات طرف-إلى-طرف (`E2E`) مثل `Playwright` ضد التطبيق المبني، مع اختبار المنطق الصرف المستخرج منها في `Vitest`",
          "تعطيل `async/await` واستخدام `XMLHttpRequest` متزامن",
          "عدم اختبارها إطلاقًا والاكتفاء بـ TypeScript",
        ],
        optionsEn: [
          "Temporarily adding `\"use client\"` during test runs",
          "Verifying them through end-to-end (`E2E`) tests such as `Playwright` against the built app while unit-testing extracted pure logic in `Vitest`",
          "Disabling `async/await` in favor of synchronous requests",
          "Skipping tests entirely and relying solely on TypeScript",
        ],
        answer: 1,
        explanationAr:
          "تعتمد `async` Server Components على وقت تشغيل الخادم والبث وواجهات Next.js الخادمية؛ لذا تُختبر تكامليًا عبر `Playwright` بينما يُختبر المنطق الصرف بسرعة في `Vitest`.",
        explanationEn:
          "`async` Server Components rely on Next.js server runtime primitives and streaming, making `Playwright` E2E ideal for full routes while `Vitest` covers pure logic fast.",
      },
      {
        questionAr:
          "لماذا يُفضَّل تشغيل `Playwright` في CI ضد `pnpm build && pnpm start` بدلًا من خادم التطوير `next dev`؟",
        questionEn:
          "Why should `Playwright` CI suites run against `pnpm build && pnpm start` instead of `next dev`?",
        optionsAr: [
          "لأن `next dev` لا يدعم اللغة العربية",
          "لأن بناء الإنتاج أسرع وأكثر ثباتًا ويكشف أخطاء التجميع والتمييه وترويسات الأمان كما تعمل فعليًا في الإنتاج",
          "لأن `Playwright` يرفض الاتصال بالمنفذ 3000 في وضع التطوير",
          "لأن `next start` يحذف جميع ملفات تعريف الارتباط تلقائيًا",
        ],
        optionsEn: [
          "Because `next dev` does not support Arabic locales",
          "Because the production build is faster, more deterministic, and validates real bundling, hydration, and production security headers",
          "Because `Playwright` refuses to connect to port 3000 in dev mode",
          "Because `next start` clears cookies automatically",
        ],
        answer: 1,
        explanationAr:
          "وضع الإنتاج يُزيل بطء الترجمة عند الطلب (On-Demand Compilation) في `next dev` ويختبر الحزمة والترويسات التي ستصل للمستخدمين فعليًا.",
        explanationEn:
          "Production mode eliminates `next dev`'s on-demand compilation delays and exercises the exact bundle and headers shipped to users.",
      },
      {
        questionAr:
          "ما الخطأ الأمني الجسيم عند إنشاء ملفات `fixtures` لاختبارات `Vitest` و`Playwright`؟",
        questionEn:
          "Which practice represents a serious security mistake when authoring `Vitest` and `Playwright` test fixtures?",
        optionsAr: [
          "استخدام نطاق `example.com` الاصطناعي في عناوين البريد الوهمية",
          "تضمين مفاتيح API حقيقية أو كلمات مرور قاعدة بيانات إنتاجية أو بيانات مستخدمين حقيقية داخل المستودع",
          "محاكاة دالة `verifySession` لإرجاع معرّف مستخدم اختباري مثل `usr_test_001`",
          "إضافة `storageState.json` المؤقت إلى `.gitignore`",
        ],
        optionsEn: [
          "Using reserved `example.com` domains for synthetic email addresses",
          "Hardcoding real API keys, production DB credentials, or real user PII inside committed test files",
          "Mocking `verifySession` to return a synthetic ID like `usr_test_001`",
          "Listing ephemeral `storageState.json` files in `.gitignore`",
        ],
        answer: 1,
        explanationAr:
          "تخزين الأسرار الحقيقية أو بيانات المستخدمين في الاختبارات أو المستودع يفتح بابًا مباشرًا لتسرب البيانات والاختراق؛ يجب أن تكون كل بيانات الاختبار اصطناعية وخالية من الأسرار.",
        explanationEn:
          "Committing real secrets or user PII in tests exposes production systems and violates privacy; test fixtures must remain strictly synthetic and secret-free.",
      },
      {
        questionAr:
          "ما البديل الحتمي لاستخدام `await page.waitForTimeout(3000)` في اختبار `Playwright` ينتظر تغيّر اتجاه المستند بعد تبديل اللغة؟",
        questionEn:
          "What is the deterministic replacement for `await page.waitForTimeout(3000)` in a `Playwright` test waiting for document direction to update after switching locales?",
        optionsAr: [
          "زيادة المدة إلى `waitForTimeout(10000)`",
          "استخدام تأكيد ينتظر تلقائيًا مثل `await expect(page.locator(\"html\")).toHaveAttribute(\"dir\", \"ltr\")`",
          "إعادة تحميل الصفحة ثلاث مرات داخل حلقة `for`",
          "تعطيل `retries` في `playwright.config.ts`",
        ],
        optionsEn: [
          "Increasing the delay to `waitForTimeout(10000)`",
          "Using an auto-retrying web-first assertion like `await expect(page.locator(\"html\")).toHaveAttribute(\"dir\", \"ltr\")`",
          "Reloading the page three times in a `for` loop",
          "Disabling `retries` in `playwright.config.ts`",
        ],
        answer: 1,
        explanationAr:
          "تأكيدات Playwright ذات الانتظار التلقائي تتابع حالة DOM وتنتهي فور تحقق الشرط بدقة وسرعة دون إهدار زمن أو تذبذب.",
        explanationEn:
          "Web-first assertions poll the DOM cleanly and pass the moment the attribute matches, making tests both faster and flake-resistant.",
      },
    ],
  },
  {
    slug: "nextjs-observability-logging-errors",
    titleAr: "المراقبة والتسجيل (`Instrumentation`) والتعامل مع الأعطال",
    titleEn: "Observability, instrumentation, and error handling",
    summaryAr:
      "هندسة قابلية الملاحظة (Observability) في تطبيقات Next.js 15/16 الإنتاجية: تهيئة ملف `instrumentation.ts` عبر خطافي `register()` و`onRequestError` لالتقاط الأعطال الخادمية وربطها برمز `digest`، وبناء تسجيل JSON مهيكَل مرتبط بمعرّفات الطلبات (`x-request-id`)، وتطبيق تنقيح صارم للسجلات (Log Redaction) يضمن عدم تسجيل كلمات المرور أو ملفات تعريف الارتباط أو رموز المصادقة إطلاقًا، وتصميم نقطتي الفحص الصحي والجاهزية (`/api/health` و`/api/ready`) بأمان دون تسريب تفاصيل البنية الداخلية.",
    summaryEn:
      "Engineering production observability in Next.js 15/16 applications: wiring `instrumentation.ts` with `register()` and `onRequestError` to capture server faults with `digest` correlation, emitting structured JSON logs tagged with sanitized request IDs (`x-request-id`), enforcing strict log redaction so passwords, cookies, and authentication tokens are NEVER logged, and designing safe liveness and readiness endpoints (`/api/health` and `/api/ready`) without leaking internal infrastructure details.",
    duration: "115 دقيقة",
    source: "https://nextjs.org/docs/app/guides/instrumentation",
    prerequisitesAr: [
      "فهم دورة حياة الطلب وحدود معالجة الأخطاء في App Router (`error.tsx` و`global-error.tsx` و`Route Handlers`).",
      "إلمام ببيئتي التشغيل في Next.js (`nodejs` و`edge`) وبأساسيات التحقق من الترويسات والأمان الخادمي.",
      "معرفة أولية بكيفية عمل الحاويات (Docker / Kubernetes) وموازنات الحمل في فحص صحة الخدمات.",
    ],
    prerequisitesEn: [
      "Solid understanding of App Router request lifecycles and error boundaries (`error.tsx`, `global-error.tsx`, Route Handlers).",
      "Familiarity with Next.js runtimes (`nodejs` vs. `edge`) and server-side security fundamentals.",
      "Basic familiarity with container orchestrators (Docker / Kubernetes) and load-balancer health probes.",
    ],
    objectivesAr: [
      "إعداد ملف `instrumentation.ts` لتهيئة القياس عن بُعد في `register()` والتقاط أخطاء الخادم المهيكلة مركزيًا عبر `onRequestError`.",
      "إصدار سجلات JSON مهيكلة ومنضبطة مرتبطة بمعرّف طلب مُعقَّم (`x-request-id`) ومدة التنفيذ ومسار التوجيه لتسريع تشخيص الأعطال.",
      "بناء طبقة تنقيح إلزامية (`Log Redaction`) تزيل كلمات المرور، وترويسات `Authorization` و`Cookie`، ورموز الجلسات، وبيانات PII قبل كتابة أي سجل.",
      "التمييز بين نقطة الحياة (`/api/health`) ونقطة الجاهزية (`/api/ready`) وبناؤهما بمهل زمنية محدودة ومنع التخزين المؤقت دون كشف تفاصيل الأعطال الداخلية.",
    ],
    objectivesEn: [
      "Configure `instrumentation.ts` to initialize telemetry in `register()` and centrally capture server errors via `onRequestError`.",
      "Emit structured JSON logs correlated by a sanitized `x-request-id`, route template, status code, and latency for rapid incident triage.",
      "Build mandatory `Log Redaction` middleware that strips passwords, `Authorization` and `Cookie` headers, session tokens, and PII before any log leaves the process.",
      "Distinguish liveness (`/api/health`) from readiness (`/api/ready`) probes and implement both with strict timeouts, `no-store` caching, and sanitized responses.",
    ],
    explanationAr: [
      "عندما يعمل تطبيق Next.js في بيئة إنتاجية تخدم آلاف المتعلمين، لا يكفي أن يكون التطبيق «يعمل على جهازك»؛ بل تحتاج إلى **قابلية الملاحظة (Observability)** التي تجيب خلال ثوانٍ عن ثلاثة أسئلة حرجة: هل الخدمة حية وجاهزة؟ أي مسار يتباطأ أو يفشل؟ وما السبب الجذري لخطأ معيّن أبلغ عنه مستخدم برمز `digest` محدد؟ في Next.js 15/16، يشكّل ملف **`instrumentation.ts`** (في جذر التطبيق أو `src/instrumentation.ts`) نقطة الارتكاز الرسمية لهذا الغرض.",
      "يصدّر `instrumentation.ts` خطافين أساسيين: الأول **`register()`** الذي يُستدعى مرة واحدة عند إقلاع خادم Next.js لتهيئة OpenTelemetry أو نظام القياس، مع التحقق من `process.env.NEXT_RUNTIME === \"nodejs\"` قبل استيراد مكتبات Node الأصلية. والثاني **`onRequestError(err, request, context)`** الذي يلتقط مركزيًا كل خطأ خادمي غير مُعالَج عبر Server Components وServer Actions وRoute Handlers وProxy/Middleware، ويزوّدك بسياق غني (`routePath` و`routeType` و`routerKind`) إلى جانب `err.digest` الذي يظهر للمستخدم في `error.tsx` دون كشف الرسالة الداخلية.",
      "أما السجلات النصية العشوائية بـ `console.log(\"failed\", err)` فتنهار تمامًا تحت ضغط الإنتاج لأنها يصعب البحث فيها وتُغري بـ **تسريب الأسرار**. المعيار الهندسي الصحيح هو **التسجيل المهيكَل بصيغة JSON** (سطر JSON واحد لكل حدث) مقترنًا بمعرّف ربط للطلب (`x-request-id`) ويمر إلزاميًا عبر **مُنقِّح سجلات صارم (Strict Log Redactor)** يحجب كلمات المرور، وترويسات `Cookie` و`Authorization`، ورموز الجلسات، وأسرار API قبل أي إخراج إلى `stdout`/`stderr`.",
      "أخيرًا، تعتمد منصات التشغيل (Docker وKubernetes وموازنات الحمل) على نقطتين منفصلتين لفحص الحالة: **نقطة الحياة (`Liveness` — `/api/health`)** السريعة التي تؤكد أن عملية Node نفسها لم تتجمد دون الاتصال بقواعد بيانات خارجية، و**نقطة الجاهزية (`Readiness` — `/api/ready`)** التي تفحص اتصال PostgreSQL أو Redis ضمن مهلة قصيرة وتُرجع `200` عند الجاهزية أو `503` لإخراج النسخة مؤقتًا من التوزيع — مع ترويسة `Cache-Control: no-store` ومنع إرجاع أي `stack trace` أو سلسلة اتصال للمُستدعي.",
    ],
    explanationEn: [
      "Once a Next.js application serves real learners in production, observability determines how quickly your team can answer three questions: is each replica alive and ready, which route is degrading or failing, and what caused the exact error whose `digest` a user reported? In Next.js 15/16, **`instrumentation.ts`** (placed at the project root or `src/instrumentation.ts`) is the official hook for server-wide observability.",
      "`instrumentation.ts` exports two core hooks: **`register()`**, invoked once when a Next.js server instance boots so you can initialize OpenTelemetry or telemetry SDKs (guarding Node-only imports behind `process.env.NEXT_RUNTIME === \"nodejs\"`), and **`onRequestError(err, request, context)`**, which centrally captures unhandled server errors across Server Components, Server Actions, Route Handlers, and Proxy/Middleware along with `routePath`, `routeType`, `routerKind`, and `err.digest`.",
      "Ad-hoc `console.log(\"error:\", req, err)` statements fail under production scale—they are unsearchable and frequently leak credentials. Production services emit **structured single-line JSON logs** tagged with a sanitized correlation ID (`x-request-id`), routed through a **mandatory log redactor** that strips passwords, `Cookie`/`Set-Cookie`/`Authorization` headers, bearer tokens, secrets, and PII before anything reaches `stdout`, `stderr`, or external telemetry sinks.",
      "Finally, container orchestrators and load balancers rely on distinct **liveness (`/api/health`)** and **readiness (`/api/ready`)** probes: liveness stays fast and dependency-free so transient database hiccups do not trigger restart loops, while readiness checks PostgreSQL/Redis with strict short timeouts, sets `Cache-Control: no-store`, and returns sanitized `200` or `503` statuses without exposing stack traces or internal hostnames.",
    ],
    sections: [
      {
        title: {
          ar: "إعداد `instrumentation.ts` وخطافي `register()` و`onRequestError`",
          en: "Setting up `instrumentation.ts` with `register()` and `onRequestError`",
        },
        paragraphs: {
          ar: [
            "في Next.js 15/16، يكتشف الإطار ملف `src/instrumentation.ts` (أو `instrumentation.ts` في الجذر) تلقائيًا دون الحاجة لأي راية تجريبية. داخل `register()`، تحقّق دائمًا من `process.env.NEXT_RUNTIME === \"nodejs\"` قبل تحميل مكتبات OpenTelemetry الخاصة بـ Node.js حتى لا ينكسر التجميع في بيئة Edge.",
            "أما الدالة **`onRequestError`** من النوع الرسمي `Instrumentation.onRequestError`، فتمنحك نقطة مركزية واحدة لتسجيل الأعطال الخادمية وربط `error.digest` (وهو الهاش الآمن الذي يُعرض للمستخدم في `error.tsx`) بتفاصيل المسار وطريقة الطلب دون تسجيل الترويسات الحساسة مثل `cookie` أو `authorization`.",
          ],
          en: [
            "Next.js 15/16 automatically discovers `src/instrumentation.ts` (or root `instrumentation.ts`) without requiring experimental flags. Inside `register()`, always gate Node-native telemetry SDK imports behind `process.env.NEXT_RUNTIME === \"nodejs\"` so Edge runtime compilation remains clean.",
            "Exporting **`onRequestError`** typed with `Instrumentation.onRequestError` centralizes server-side fault reporting across the App Router, correlating the user-visible `error.digest` with `context.routePath` and `context.routeType` while carefully omitting sensitive request headers.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/instrumentation.ts
import type { Instrumentation } from "next";
import { logStructuredError, sanitizeRequestId } from "@/lib/observability/logger";

export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Load Node-only OpenTelemetry / metrics bootstrap lazily here
    // await import("@/lib/observability/otel-node");
  }
}

export const onRequestError: Instrumentation.onRequestError = async (
  err,
  request,
  context,
) => {
  const digest =
    typeof err === "object" && err !== null && "digest" in err
      ? String((err as { digest?: unknown }).digest ?? "")
      : undefined;

  const rawRequestId = Array.isArray(request.headers["x-request-id"])
    ? request.headers["x-request-id"][0]
    : request.headers["x-request-id"];

  logStructuredError({
    event: "next.request_error",
    requestId: sanitizeRequestId(rawRequestId),
    method: request.method,
    // Log route template (e.g. /courses/[slug]) rather than raw query strings
    routePath: context.routePath,
    routeType: context.routeType,
    routerKind: context.routerKind,
    digest,
    errorName: err instanceof Error ? err.name : "UnknownError",
    errorMessage: err instanceof Error ? err.message : "Unhandled server error",
  });
};`,
          explanation: {
            ar: "يُعزل تحميل أدوات Node داخل `NEXT_RUNTIME === \"nodejs\"`، بينما يلتقط `onRequestError` كل عطل خادمي مع `routePath` و`digest` و`requestId` المُعقَّم دون تسجيل `request.headers` الخام.",
            en: "Gates Node-only initialization behind `NEXT_RUNTIME === \"nodejs\"`, while `onRequestError` logs structured route metadata, `digest`, and a sanitized `requestId` without ever dumping raw `request.headers`.",
          },
          expectedOutput:
            "Emits a single redacted JSON error record to `stderr` whenever an unhandled Server Component, Server Action, or Route Handler error occurs.",
        },
        table: {
          title: {
            ar: "تكامل طبقات المراقبة ومعالجة الأخطاء في Next.js 15/16",
            en: "How observability and error-handling boundaries fit together in Next.js 15/16",
          },
          headers: {
            ar: ["الآلية / الملف", "أين تعمل؟", "المسؤولية الأساسية", "الحد الأمني"],
            en: ["Mechanism / file", "Runtime", "Primary responsibility", "Security boundary"],
          },
          rows: [
            {
              cellsAr: [
                "`instrumentation.ts` (`register`)",
                "إقلاع الخادم (`nodejs` / `edge`)",
                "تهيئة OpenTelemetry ومجمّعات المقاييس مرة واحدة عند التشغيل",
                "عزل حزم Node خلف فحص `NEXT_RUNTIME` وعدم طباعة أسرار البيئة",
              ],
              cellsEn: [
                "`instrumentation.ts` (`register`)",
                "Server startup (`nodejs` / `edge`)",
                "Initialize OpenTelemetry tracers and metrics once at boot",
                "Gate Node SDKs behind `NEXT_RUNTIME` and never log env secrets",
              ],
            },
            {
              cellsAr: [
                "`instrumentation.ts` (`onRequestError`)",
                "الخادم فقط",
                "التقاط مركزي لأخطاء الخادم مع `routePath` و`routeType` و`digest`",
                "تجاهل ترويسات `cookie`/`authorization` وتنقيح الرسائل قبل الإرسال",
              ],
              cellsEn: [
                "`instrumentation.ts` (`onRequestError`)",
                "Server only",
                "Centralized server fault capture with `routePath`, `routeType`, and `digest`",
                "Never dump `cookie`/`authorization` headers; redact payloads before export",
              ],
            },
            {
              cellsAr: [
                "`error.tsx` / `global-error.tsx`",
                "المتصفح (Client Component)",
                "عرض واجهة استرداد ودّية للمستخدم مع زر إعادة المحاولة وعرض `error.digest` فقط",
                "يُخفي Next.js رسالة الخطأ الخادمية الحقيقية في الإنتاج لمنع كشف التفاصيل الداخلية",
              ],
              cellsEn: [
                "`error.tsx` / `global-error.tsx`",
                "Browser (Client Component)",
                "Render accessible fallback UI with retry action and safe `error.digest` reference",
                "Next.js hides raw server error messages in production to avoid information disclosure",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التسجيل المهيكَل بصيغة JSON ومعرّفات تتبع الطلبات (`x-request-id`)",
          en: "Structured JSON logging with sanitized request correlation IDs (`x-request-id`)",
        },
        paragraphs: {
          ar: [
            "في الأنظمة الموزّعة التي تُعالج مئات الطلبات المتزامنة، تتداخل أسطر السجل النصية العادية ويستحيل ربط خطأ في قاعدة البيانات بالطلب الذي تسبب فيه. الحل هو **التسجيل المهيكَل بصيغة JSON** حيث يحمل كل سجل حقولًا ثابتة قابلة للفهرسة (`timestamp` و`level` و`event` و`requestId` و`route` و`durationMs` و`statusCode`) تلتقطها أنظمة جمع السجلات تلقائيًا.",
            "تذكّر أن ترويسة `x-request-id` القادمة من الخارج تُعدّ **مدخل مستخدم غير موثوق** إذا لم تُستبدل أو تُعقَّم عند الحافة؛ إذ يمكن لمهاجم إرسال محارف سطر جديد (`\\r\\n`) لتزوير أسطر سجل وهمية (Log Injection). لذلك نُعقِّم أي `x-request-id` وارد بنمط صارم (`^[A-Za-z0-9._-]{8,64}$`) أو نولّد معرّف UUID جديدًا عبر `crypto.randomUUID()`.",
          ],
          en: [
            "Under concurrent production traffic, interleaved plain-text logs make tracing a single request across layers nearly impossible. **Structured JSON logging** writes one machine-parseable JSON line per event with consistent indexed keys (`timestamp`, `level`, `event`, `requestId`, `route`, `durationMs`, `statusCode`).",
            "Treat any inbound `x-request-id` header as **untrusted input** unless sanitized at your edge: malicious clients can inject newline characters (`\\r\\n`) to forge fake log entries (Log Injection). Validate incoming IDs against a strict character allowlist (`^[A-Za-z0-9._-]{8,64}$`) or mint a fresh `crypto.randomUUID()`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/lib/observability/request-context.ts
import "server-only";

const SAFE_REQUEST_ID_RE = /^[A-Za-z0-9._-]{8,64}$/;

export function resolveRequestId(incomingHeader: string | null | undefined): string {
  if (incomingHeader && SAFE_REQUEST_ID_RE.test(incomingHeader)) {
    return incomingHeader;
  }
  return crypto.randomUUID();
}

export async function withRequestTiming<T>(
  meta: { requestId: string; route: string; method: string },
  operation: () => Promise<{ statusCode: number; result: T }>,
  onLog: (entry: Record<string, unknown>) => void,
): Promise<T> {
  const startedAt = performance.now();
  try {
    const { statusCode, result } = await operation();
    onLog({
      timestamp: new Date().toISOString(),
      level: statusCode >= 500 ? "error" : "info",
      event: "http.request.completed",
      requestId: meta.requestId,
      method: meta.method,
      route: meta.route,
      statusCode,
      durationMs: Math.round(performance.now() - startedAt),
    });
    return result;
  } catch (error) {
    onLog({
      timestamp: new Date().toISOString(),
      level: "error",
      event: "http.request.failed",
      requestId: meta.requestId,
      method: meta.method,
      route: meta.route,
      durationMs: Math.round(performance.now() - startedAt),
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
    throw error;
  }
}`,
          explanation: {
            ar: "تضمن `resolveRequestId` منع حقن السجلات عبر تعقيم `x-request-id` أو توليد UUID آمن، وتقيس `withRequestTiming` زمن التنفيذ بالملّي ثانية وتُصدر سجل JSON مهيكَلًا دون تسجيل محتوى الجسم أو الترويسات.",
            en: "`resolveRequestId` neutralizes log injection by validating or regenerating `x-request-id`, while `withRequestTiming` emits structured latency and status JSON without capturing raw bodies or headers.",
          },
          expectedOutput:
            "`{\"timestamp\":\"2026-12-25T12:00:00.000Z\",\"level\":\"info\",\"event\":\"http.request.completed\",\"requestId\":\"c8f3...\",\"method\":\"GET\",\"route\":\"/api/courses\",\"statusCode\":200,\"durationMs\":19}`",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "استخدم قالب المسار (`routePath`) بدل الرابط الخام المليء بالمعاملات",
            en: "Log route templates (`routePath`) rather than raw URLs with query strings",
          },
          body: {
            ar: "تسجيل `context.routePath` مثل `/courses/[slug]` يقلل تشتت التجميع (High Cardinality) في لوحات المراقبة ويحمي في الوقت ذاته من تسرب رموز إعادة تعيين كلمة المرور أو البريد الإلكتروني الموجود أحيانًا في معاملات الاستعلام.",
            en: "Logging parameterized routes like `/courses/[slug]` prevents high-cardinality metric explosions and avoids accidentally capturing reset tokens or emails embedded in query strings.",
          },
        },
      },
      {
        title: {
          ar: "التنقيح الصارم للسجلات (`Log Redaction`): منع تسرب كلمات المرور والكوكيز والرموز",
          en: "Strict log redaction: ensuring passwords, cookies, and tokens are NEVER logged",
        },
        paragraphs: {
          ar: [
            "يُعدّ تسرب البيانات الحساسة داخل السجلات المركزية من أكثر الحوادث الأمنية شيوعًا وخطورة، لأن السجلات تُنسخ عادةً إلى منصات تحليل خارجية ويطلع عليها عدد أكبر من المهندسين مقارنة بقاعدة البيانات الإنتاجية. القاعدة القطعية هنا: **لا يجوز أبدًا تسجيل كلمات المرور، أو ملفات تعريف الارتباط (`Cookie` / `Set-Cookie`)، أو ترويسات `Authorization`، أو رموز الجلسة/JWT، أو مفاتيح API، أو بيانات PII الحساسة**.",
            "لضمان عدم الاعتماد على ذاكرة المطور وحده، نبني **مُنقِّحًا تعاوديًا إلزاميًا (`redactValue`)** داخل طبقة التسجيل الموحّدة يعمل على مستويين: مستوى **أسماء المفاتيح** (حجب أي مفتاح يطابق `password` أو `token` أو `secret` أو `cookie` أو `authorization` أو `apikey` أو `session` أو `email`)، ومستوى **أنماط القيم النصية** (حجب سلاسل `Bearer ...` ورموز JWT الثلاثية المقاطع `eyJ...` وسلاسل اتصال `postgres://user:pass@...` حتى لو وردت داخل رسالة خطأ غير متوقعة).",
          ],
          en: [
            "Sensitive data leaking into centralized logs is one of the highest-impact security incidents because logs are shipped to third-party aggregators and read by broader teams than production databases. The absolute rule: **passwords, `Cookie`/`Set-Cookie` headers, `Authorization` headers, session/JWT tokens, API keys, and sensitive PII must NEVER be logged**.",
            "Never rely solely on developer discipline—enforce a **mandatory recursive redactor (`redactValue`)** inside your centralized logger operating on two layers: **key-name matching** (masking keys matching `password`, `token`, `secret`, `cookie`, `authorization`, `apikey`, `session`, `email`) and **value-pattern scrubbing** (stripping `Bearer ...`, JWT strings `eyJ...`, and embedded `postgres://user:pass@` credentials even if they appear inside an unexpected error string).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/lib/observability/logger.ts
import "server-only";

const REDACTED = "[REDACTED]";

const SENSITIVE_KEY_PATTERN =
  /(pass(word|phrase)?|secret|token|cookie|authorization|api[-_]?key|session|credential|private[-_]?key|email)/i;

const SENSITIVE_VALUE_PATTERNS: readonly RegExp[] = [
  /Bearer\\s+[A-Za-z0-9._~+/=-]+/gi,
  /\\beyJ[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]+\\b/g,
  /(postgres|postgresql|redis|rediss|mysql):\\/\\/[^:\\s]+:[^@\\s]+@/gi,
];

function scrubString(input: string): string {
  let clean = input.replace(/[\\r\\n]+/g, " ");
  for (const pattern of SENSITIVE_VALUE_PATTERNS) {
    clean = clean.replace(pattern, REDACTED);
  }
  return clean;
}

export function redactValue(value: unknown, depth = 0): unknown {
  if (depth > 6) return "[MAX_DEPTH]";
  if (value === null || value === undefined) return value;
  if (typeof value === "string") return scrubString(value);
  if (typeof value === "number" || typeof value === "boolean") return value;
  if (Array.isArray(value)) {
    return value.map((item) => redactValue(item, depth + 1));
  }
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      out[key] = SENSITIVE_KEY_PATTERN.test(key)
        ? REDACTED
        : redactValue(val, depth + 1);
    }
    return out;
  }
  return "[UNSERIALIZABLE]";
}

export function sanitizeRequestId(raw: string | undefined): string {
  return raw && /^[A-Za-z0-9._-]{8,64}$/.test(raw) ? raw : crypto.randomUUID();
}

export function logStructuredError(payload: Record<string, unknown>): void {
  const safeEntry = redactValue({
    timestamp: new Date().toISOString(),
    level: "error",
    ...payload,
  });
  process.stderr.write(\`\${JSON.stringify(safeEntry)}\\n\`);
}`,
          explanation: {
            ar: "تمرّ كل قيمة عبر `redactValue` قبل `JSON.stringify`، فتحجب المفاتيح الحساسة وتطمس أنماط `Bearer` و`JWT` وسلاسل اتصال قواعد البيانات وتزيل محارف كسر السطر (`\\r\\n`).",
            en: "Every log payload passes through `redactValue` before `JSON.stringify`, masking sensitive keys, scrubbing `Bearer`/JWT/database-credential patterns, and stripping line breaks.",
          },
          expectedOutput:
            "Input `{ password: \"s3cr3t\", auth: \"Bearer eyJ...\", route: \"/login\" }` serializes as `{\"password\":\"[REDACTED]\",\"auth\":\"[REDACTED]\",\"route\":\"/login\"}`.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية غير قابلة للتفاوض: صفر كلمات مرور أو كوكيز أو رموز في السجلات",
            en: "Non-negotiable security rule: Zero passwords, cookies, or auth tokens in logs",
          },
          body: {
            ar: "امنع تمامًا تمرير `request.headers` أو `formData` أو كائن `session` الكامل إلى `console.log` أو أدوات تتبع الأخطاء. وجّه جميع السجلات عبر طبقة `logger` مركزية تُنفّذ `redactValue` تلقائيًا، واختبر هذه الطبقة باختبارات وحدات في `Vitest` للتأكد من عدم تراجع التنقيح.",
            en: "Never pass raw `request.headers`, `formData`, or full `session` objects to `console.log` or error trackers. Route all server logging through a centralized redacting logger and pin its behavior with `Vitest` unit tests.",
          },
        },
      },
      {
        title: {
          ar: "تصميم نقطتي الحياة (`/api/health`) والجاهزية (`/api/ready`) بأمان",
          en: "Designing production liveness (`/api/health`) and readiness (`/api/ready`) endpoints",
        },
        paragraphs: {
          ar: [
            "يخلط كثير من الفرق بين **فحص الحياة (Liveness)** و**فحص الجاهزية (Readiness)**. نقطة الحياة (`/api/health`) يجب أن تكون فائقة السرعة ومستقلة تمامًا عن قاعدة البيانات أو الشبكة الخارجية، لأن فشلها يدفع Kubernetes أو Docker إلى إعادة تشغيل الحاوية فورًا؛ وإذا تعثّر PostgreSQL لثلاث ثوانٍ وكانت نقطة الحياة تفحصه، ستُعيد المنصة تشغيل جميع خوادم الويب في عاصفة إقلاع متتالية (Restart Storm)!",
            "أما نقطة الجاهزية (`/api/ready`) فتتحقق من التبعيات الجوهرية (مثل استعلام `SELECT 1` خفيف على PostgreSQL ضمن مهلة 1500ms) وتُرجع `200` عند الجاهزية أو `503 Service Unavailable` ليوقف موازن الحمل توجيه الطلبات الجديدة لهذه النسخة مؤقتًا دون قتلها. في كلتا النقطتين، اضبط `dynamic = \"force-dynamic\"` و`Cache-Control: no-store`، ولا تُرجِع أبدًا نص الخطأ الداخلي أو عنوان قاعدة البيانات في استجابة HTTP.",
          ],
          en: [
            "Teams often conflate **liveness** and **readiness** probes. A **liveness** endpoint (`/api/health`) must stay fast and dependency-free because failure tells Docker/Kubernetes to kill and restart the container—if liveness queried PostgreSQL during a brief 3-second database failover, the orchestrator would trigger a cascading restart storm across every web replica.",
            "A **readiness** endpoint (`/api/ready`) verifies critical dependencies (such as a bounded `SELECT 1` against PostgreSQL with a 1500 ms timeout) and returns `200` when ready or `503 Service Unavailable` so the load balancer drains traffic temporarily without killing the process. Both endpoints must enforce `dynamic = \"force-dynamic\"` and `Cache-Control: no-store`, and must NEVER expose stack traces, DB hostnames, or raw error messages in the response body.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// 1) app/api/health/route.ts — fast, dependency-free liveness probe
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    { status: "ok" },
    {
      status: 200,
      headers: { "Cache-Control": "no-store, max-age=0" },
    },
  );
}

// 2) app/api/ready/route.ts — bounded dependency readiness probe
import { NextResponse } from "next/server";
import { pingDatabase } from "@/lib/dal/health";
import { logStructuredError, sanitizeRequestId } from "@/lib/observability/logger";

export const dynamic = "force-dynamic";

const PROBE_TIMEOUT_MS = 1_500;

async function checkWithTimeout(check: () => Promise<void>): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      check(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("Dependency probe timeout")), PROBE_TIMEOUT_MS);
      }),
    ]);
    return true;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function GET(request: Request) {
  const requestId = sanitizeRequestId(request.headers.get("x-request-id") ?? undefined);

  try {
    await checkWithTimeout(pingDatabase);
    return NextResponse.json(
      { status: "ready" },
      { status: 200, headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  } catch (error) {
    // Log sanitized diagnostics server-side; return ONLY a generic 503 payload
    logStructuredError({
      event: "probe.readiness.failed",
      requestId,
      route: "/api/ready",
      errorName: error instanceof Error ? error.name : "ProbeError",
    });

    return NextResponse.json(
      { status: "unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  }
}`,
          explanation: {
            ar: "تفصل الشيفرة بوضوح بين `/api/health` المستقلة و`/api/ready` ذات المهلة المحددة (1.5 ثانية)؛ وعند فشل قاعدة البيانات تُسجّل التفاصيل المنقَّحة على الخادم وتُرجع للخارج `{ status: \"unavailable\" }` برمز `503` فقط.",
            en: "Cleanly separates dependency-free `/api/health` from timeout-bounded `/api/ready` (1.5 s); on database failure it logs sanitized server diagnostics and responds externally with only `{ status: \"unavailable\" }` (`503`).",
          },
          expectedOutput:
            "`GET /api/health` -> `200 {\"status\":\"ok\"}` (`Cache-Control: no-store`); `GET /api/ready` -> `200 {\"status\":\"ready\"}` or `503 {\"status\":\"unavailable\"}` when DB is unreachable.",
        },
        table: {
          title: {
            ar: "مقارنة فحص الحياة (`Liveness`) مقابل فحص الجاهزية (`Readiness`)",
            en: "Liveness (`/api/health`) vs. Readiness (`/api/ready`) probe comparison",
          },
          headers: {
            ar: ["المعيار", "فحص الحياة (`/api/health`)", "فحص الجاهزية (`/api/ready`)"],
            en: ["Dimension", "Liveness (`/api/health`)", "Readiness (`/api/ready`)"],
          },
          rows: [
            {
              cellsAr: [
                "السؤال الذي يجيب عنه",
                "هل عملية خادم Next.js حية وتستجيب؟",
                "هل النسخة جاهزة لاستقبال طلبات المستخدمين الآن؟",
              ],
              cellsEn: [
                "Question answered",
                "Is the Next.js server process alive and responsive?",
                "Is this replica ready to serve user traffic right now?",
              ],
            },
            {
              cellsAr: [
                "فحص قاعدة البيانات / Redis",
                "ممنوع (لتجنب عواصف إعادة التشغيل)",
                "نعم، بفحص خفيف ومهلة صارمة (1–2 ثانية)",
              ],
              cellsEn: [
                "Checks DB / Redis",
                "No (prevents cascading restart storms)",
                "Yes, via lightweight bounded probes (1–2 s timeout)",
              ],
            },
            {
              cellsAr: [
                "إجراء المنصة عند الفشل",
                "إعادة تشغيل الحاوية (Container Restart)",
                "إخراج النسخة مؤقتًا من موازن الحمل حتى تتعافى",
              ],
              cellsEn: [
                "Orchestrator action on failure",
                "Restart the container",
                "Remove replica from load-balancer rotation until healthy",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "فخ تسجيل `request.headers` أو `formData` أو كائن الخطأ الخام في السجلات",
          en: "Pitfall: Logging raw `request.headers`, `formData`, or unredacted error objects",
        },
        body: {
          ar: "تحتوي ترويسات الطلب على `cookie` و`authorization`، وقد يحتوي خطأ ORM على سلسلة الاتصال أو كلمة المرور أو بيانات نموذج المستخدم. مرّر كل سجل دائمًا عبر دالة تنقيح (`redactValue`) وسجّل الحقول المسموحة فقط.",
          en: "Request headers carry `cookie` and `authorization`, and raw ORM errors can include connection strings or submitted form values. Always route logs through a strict `redactValue` sanitizer and log explicit allowlisted fields.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ ربط نقطة الحياة `/api/health` بخدمات خارجية أو السماح بتخزينها مؤقتًا",
          en: "Pitfall: Coupling `/api/health` to external dependencies or omitting `no-store`",
        },
        body: {
          ar: "إذا خُزّنت استجابة `/api/ready` مؤقتًا في CDN أو Next.js cache فستبدو الخدمة سليمة رغم تعطل قاعدة البيانات! وإذا اعتمدت `/api/health` على API خارجي بطيء فستُعاد تشغيل الحاويات بلا داعٍ. افصل النقطتين وفرض `dynamic = \"force-dynamic\"` و`Cache-Control: no-store`.",
          en: "Cached readiness responses mask outages, while liveness checks hitting external APIs cause unnecessary container restarts. Separate liveness and readiness and enforce `dynamic = \"force-dynamic\"` plus `Cache-Control: no-store`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: كتابة اختبار `Vitest` يتحقق من أن مُنقِّح السجلات يحجب كلمات المرور والكوكيز وJWT",
          en: "Exercise 1: Writing a `Vitest` security test proving the log redactor strips passwords, cookies, and JWTs",
        },
        prompt: {
          ar: "اكتب مجموعة اختبارات `Vitest` لدالة `redactValue` تتأكد من حجب المفاتيح المتداخلة مثل `password` و`cookie` و`authorization`، وطمس رموز `Bearer` و`JWT` وسلاسل اتصال PostgreSQL المضمّنة في رسائل الأخطاء، مع الإبقاء على الحقول التشغيلية الآمنة (`requestId` و`route` و`durationMs`).",
          en: "Write a `Vitest` test suite for `redactValue` proving that nested `password`, `cookie`, and `authorization` keys are masked, `Bearer`/JWT/PostgreSQL credential patterns inside error messages are scrubbed, and safe telemetry fields (`requestId`, `route`, `durationMs`) remain intact.",
        },
        requirements: {
          ar: [
            "استخدم قيمًا اصطناعية واضحة فقط في الاختبار (مثل `dummy-pass-123` ورمز JWT وهمي).",
            "تحقّق من أن الناتج بعد `JSON.stringify` لا يحتوي على أي جزء من القيم الحساسة الأصلية.",
            "تحقّق من استبدال محارف `\\r\\n` لمنع Log Injection.",
          ],
          en: [
            "Use strictly synthetic dummy values in the test fixture (never real secrets).",
            "Assert that the serialized JSON output contains zero substrings of the sensitive inputs.",
            "Verify that `\\r\\n` newline sequences are stripped to prevent log injection.",
          ],
        },
        hint: {
          ar: "اختبر النتيجة عبر `const serialized = JSON.stringify(redactValue(sample)); expect(serialized).not.toContain(...)` للتأكد من عدم بقاء أي أثر سري على أي عمق في الكائن.",
          en: "Run `const serialized = JSON.stringify(redactValue(sample))` and assert `expect(serialized).not.toContain(...)` to guarantee no nested leak survives.",
        },
        solution: {
          language: "typescript",
          code: `import { describe, expect, it } from "vitest";
import { redactValue } from "@/lib/observability/logger";

describe("redactValue security guarantees", () => {
  it("strips sensitive keys, tokens, DB credentials, and newlines while preserving safe fields", () => {
    const fakeJwt = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0ZXN0In0.c2lnbmF0dXJl";
    const sample = {
      requestId: "req_test_9911",
      route: "/api/auth/login",
      durationMs: 42,
      body: {
        email: "learner@example.com",
        password: "dummy-password-value",
      },
      headers: {
        cookie: "session=dummy-cookie-token",
        authorization: \`Bearer \${fakeJwt}\`,
      },
      errorMessage:
        "Failed connecting to postgres://appuser:supersecret@db.internal:5432/app\\nFAKE_LOG_LINE",
    };

    const redacted = redactValue(sample) as Record<string, unknown>;
    const serialized = JSON.stringify(redacted);

    expect(serialized).not.toContain("dummy-password-value");
    expect(serialized).not.toContain("dummy-cookie-token");
    expect(serialized).not.toContain(fakeJwt);
    expect(serialized).not.toContain("supersecret");
    expect(serialized).not.toContain("learner@example.com");
    expect(serialized).not.toContain("\\\\n");

    expect(redacted.requestId).toBe("req_test_9911");
    expect(redacted.route).toBe("/api/auth/login");
    expect(redacted.durationMs).toBe(42);
  });
});`,
          explanation: {
            ar: "يوثّق هذا الاختبار عقد الأمان في طبقة التسجيل ويمنع أي تعديل مستقبلي من كسر قواعد الحجب عن طريق الخطأ في CI.",
            en: "Locks down the redaction security contract in CI so future refactors can never silently reintroduce secret logging.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: صفحة خطأ متاحة للجميع (`app/error.tsx`) تعرض `digest` فقط وتُتيح الاسترداد",
          en: "Exercise 2: Accessible `app/error.tsx` boundary displaying only `error.digest` with recovery",
        },
        prompt: {
          ar: "أنشئ مكوّن العميل `app/error.tsx` يعرض رسالة خطأ ودّية ثنائية المفهوم مع معرّف `error.digest` (إن وُجد) لمساعدة الدعم الفني على ربط العطل بسجلات `onRequestError`، ويوفر زرًا متاحًا لاستدعاء `reset()` دون عرض `error.stack` أو تفاصيل تقنية حساسة.",
          en: "Create an accessible `app/error.tsx` Client Component that renders a calm user-facing error notice, shows `error.digest` (when present) as a support reference tied to `onRequestError` logs, and provides a `reset()` recovery button without ever showing `error.stack`.",
        },
        requirements: {
          ar: [
            "يبدأ الملف بـ `\"use client\"` ويستقبل `{ error, reset }` بالأنواع الصارمة.",
            "يستخدم `role=\"alert\"` للإعلان الفوري لقارئات الشاشة.",
            "يعرض `error.digest` فقط إن كان موجودًا، ولا يعرض `error.message` أو `error.stack` في الإنتاج.",
          ],
          en: [
            "Starts with `\"use client\"` and strictly types `{ error, reset }`.",
            "Uses `role=\"alert\"` for immediate screen-reader announcement.",
            "Displays `error.digest` only when present, never exposing raw `error.stack`.",
          ],
        },
        hint: {
          ar: "يُضيف Next.js الخاصية الاختيارية `digest?: string` إلى كائن `Error` الممرر إلى `error.tsx` عند حدوث خطأ في Server Component.",
          en: "Next.js attaches an optional `digest?: string` property to the `Error` passed into `error.tsx` for server-side failures.",
        },
        solution: {
          language: "tsx",
          code: `"use client";

interface RouteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RouteErrorBoundary({ error, reset }: RouteErrorProps) {
  return (
    <main
      role="alert"
      className="mx-auto flex min-h-80 max-w-xl flex-col items-start justify-center gap-4 p-6"
    >
      <h1 className="text-2xl font-bold text-slate-900">
        Something went wrong while loading this page
      </h1>
      <p className="text-sm text-slate-600">
        Please try again. If the issue persists, share the reference code below with support.
      </p>
      {error.digest ? (
        <p className="rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-700">
          Reference: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        Try again
      </button>
    </main>
  );
}`,
          explanation: {
            ar: "يربط المكوّن تجربة المستخدم الهادئة بقدرة الفريق التشخيصية عبر `error.digest` فقط، ويُحافظ على إمكانية الوصول والأمان بمنع تسريب تفاصيل الخادم.",
            en: "Pairs graceful user recovery with support traceability via `error.digest` alone, upholding both accessibility and zero internal error disclosure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `instrumentation.ts` (`register()` و`onRequestError`) كنقطة مركزية رسمية لتهيئة القياس والتقاط أخطاء الخادم في Next.js 15/16.",
      "أصدر سجلات JSON مهيكلة مرتبطة بمعرّف طلب مُعقَّم (`x-request-id`) وقالب المسار (`routePath`) ومدة التنفيذ لتشخيص الأعطال بسرعة.",
      "طبّق تنقيحًا إلزاميًا (`Log Redaction`) يمنع نهائيًا تسجيل كلمات المرور وملفات تعريف الارتباط وترويسات `Authorization` ورموز JWT وبيانات PII.",
      "افصل بين نقطة الحياة `/api/health` (سريعة وبلا تبعيات خارجية) ونقطة الجاهزية `/api/ready` (تفحص DB/Redis بمهلة قصيرة وتُرجع `200`/`503`).",
      "اضبط `dynamic = \"force-dynamic\"` و`Cache-Control: no-store` على نقاط الفحص الصحي، ولا تكشف أبدًا `stack trace` أو تفاصيل الأعطال الداخلية للمستخدمين.",
    ],
    takeawaysEn: [
      "Use `instrumentation.ts` (`register()` and `onRequestError`) as the official centralized hub for telemetry bootstrap and server error capture in Next.js 15/16.",
      "Emit single-line structured JSON logs correlated by a sanitized `x-request-id`, `routePath`, status code, and latency.",
      "Enforce mandatory `Log Redaction` so passwords, cookies, `Authorization` headers, JWTs, API secrets, and PII can NEVER reach log outputs.",
      "Separate dependency-free liveness (`/api/health`) from timeout-bounded readiness (`/api/ready`) to avoid cascading restart storms.",
      "Mark health probes with `dynamic = \"force-dynamic\"` and `Cache-Control: no-store`, and never expose stack traces or raw database errors externally.",
    ],
    glossary: [
      {
        term: "`instrumentation.ts`",
        definition: {
          ar: "ملف اصطلاحي في Next.js يُشغّل `register()` عند بدء الخادم ويلتقط أخطاء الخادم مركزيًا عبر `onRequestError`.",
          en: "A Next.js convention file executing `register()` at server boot and capturing unhandled server faults via `onRequestError`.",
        },
      },
      {
        term: "Error `digest`",
        definition: {
          ar: "معرّف تجزئة آمن يولّده Next.js للأخطاء الخادمية لعرضه في `error.tsx` ومطابقته مع السجلات الداخلية دون كشف رسالة الخطأ الحقيقية.",
          en: "A safe hash generated by Next.js for server errors so `error.tsx` can display a support reference matched against internal logs without leaking internals.",
        },
      },
      {
        term: "Log Redaction",
        definition: {
          ar: "عملية حجب وتنقيح آلية تزيل كلمات المرور والكوكيز والرموز والبيانات الشخصية من السجلات قبل كتابتها أو تصديرها.",
          en: "Automated sanitization that strips passwords, cookies, auth tokens, and PII from log payloads prior to serialization or export.",
        },
      },
      {
        term: "Correlation ID (`x-request-id`)",
        definition: {
          ar: "معرّف فريد مُعقَّم يُرافق الطلب عبر طبقات النظام لربط جميع السجلات والأخطاء الناتجة عنه.",
          en: "A sanitized unique identifier attached to a request to correlate every log entry and error across system layers.",
        },
      },
      {
        term: "Liveness vs. Readiness Probe",
        definition: {
          ar: "فحص الحياة يؤكد أن العملية لم تتجمد، بينما فحص الجاهزية يتحقق من اتصال التبعيات الحرجة لتوجيه حركة المرور إلى النسخة.",
          en: "Liveness confirms the server process is alive; readiness verifies critical dependencies are reachable before receiving load-balanced traffic.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// End-to-end observability blueprint: instrumentation.ts + redacted JSON logger + readiness check
// File: src/instrumentation.ts
import type { Instrumentation } from "next";

const REDACTED = "[REDACTED]";
const SECRET_KEY_RE = /(password|cookie|authorization|token|secret|apikey)/i;
const BEARER_RE = /Bearer\\s+[A-Za-z0-9._~+/=-]+/gi;

function redact(input: Record<string, unknown>): Record<string, unknown> {
  const safe: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (SECRET_KEY_RE.test(key)) {
      safe[key] = REDACTED;
    } else if (typeof value === "string") {
      safe[key] = value.replace(/[\\r\\n]+/g, " ").replace(BEARER_RE, REDACTED);
    } else {
      safe[key] = value;
    }
  }
  return safe;
}

export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Initialize server telemetry once per Node.js instance
  }
}

export const onRequestError: Instrumentation.onRequestError = async (
  err,
  request,
  context,
) => {
  const rawId = Array.isArray(request.headers["x-request-id"])
    ? request.headers["x-request-id"][0]
    : request.headers["x-request-id"];
  const requestId =
    rawId && /^[A-Za-z0-9._-]{8,64}$/.test(rawId) ? rawId : crypto.randomUUID();

  const digest =
    typeof err === "object" && err !== null && "digest" in err
      ? String((err as { digest?: unknown }).digest ?? "")
      : undefined;

  const entry = redact({
    timestamp: new Date().toISOString(),
    level: "error",
    event: "next.on_request_error",
    requestId,
    method: request.method,
    routePath: context.routePath,
    routeType: context.routeType,
    digest,
    errorName: err instanceof Error ? err.name : "UnknownError",
  });

  process.stderr.write(\`\${JSON.stringify(entry)}\\n\`);
};`,
    quiz: [
      {
        questionAr:
          "لماذا نتحقّق من `process.env.NEXT_RUNTIME === \"nodejs\"` داخل دالة `register()` في `instrumentation.ts` قبل استيراد مكتبات OpenTelemetry الخاصة بـ Node؟",
        questionEn:
          "Why should `register()` in `instrumentation.ts` check `process.env.NEXT_RUNTIME === \"nodejs\"` before importing Node-specific OpenTelemetry SDKs?",
        optionsAr: [
          "لأن Next.js لا يُشغّل `instrumentation.ts` إلا في وضع التطوير فقط",
          "لأن `instrumentation.ts` يُجمَّع لبيئتي Node.js وEdge معًا، واستيراد واجهات Node الأصلية دون شرط يُفشل تجميع بيئة Edge",
          "لإلغاء الحاجة إلى تنقيح السجلات في الإنتاج",
          "لأن `NEXT_RUNTIME` يُحدد اللغة الافتراضية للمستخدم (`ar` أو `en`)",
        ],
        optionsEn: [
          "Because Next.js only runs `instrumentation.ts` in development mode",
          "Because `instrumentation.ts` is bundled for both Node.js and Edge runtimes, and unconditional Node-native imports break Edge compilation",
          "To disable log redaction in production",
          "Because `NEXT_RUNTIME` stores the user's locale (`ar` or `en`)",
        ],
        answer: 1,
        explanationAr:
          "يتيح فحص `NEXT_RUNTIME === \"nodejs\"` تحميل حزم Node الأصلية ديناميكيًا في بيئة Node فقط مع بقاء بناء Edge سليمًا.",
        explanationEn:
          "Checking `NEXT_RUNTIME === \"nodejs\"` ensures Node-only SDKs load exclusively in the Node runtime while keeping Edge bundles valid.",
      },
      {
        questionAr:
          "ما السبب الهندسي لعدم فحص اتصال PostgreSQL داخل نقطة الحياة (`/api/health` — Liveness Probe) وجعله داخل نقطة الجاهزية (`/api/ready` — Readiness Probe) فقط؟",
        questionEn:
          "Why should PostgreSQL connectivity be checked in `/api/ready` (Readiness) rather than `/api/health` (Liveness)?",
        optionsAr: [
          "لأن `Route Handlers` لا تستطيع الاتصال بقاعدة البيانات من مسار اسمه `health`",
          "لأن فشل فحص الحياة يدفع المنصة إلى قتل وإعادة تشغيل جميع حاويات الويب عند أي عارض مؤقت في قاعدة البيانات، بينما فحص الجاهزية يوقف توجيه المرور مؤقتًا دون عاصفة إعادة تشغيل",
          "لأن `/api/health` يُرجع دائمًا الرمز `404` في الإنتاج",
          "لأن فحص الجاهزية لا يدعم `Cache-Control: no-store`",
        ],
        optionsEn: [
          "Because Route Handlers named `health` cannot access PostgreSQL",
          "Because failing a liveness probe forces the orchestrator to restart every web container during transient DB hiccups, whereas readiness safely drains traffic without restart storms",
          "Because `/api/health` always returns `404` in production",
          "Because readiness probes cannot set `Cache-Control: no-store`",
        ],
        answer: 1,
        explanationAr:
          "إعادة تشغيل خوادم الويب لن تُصلح عطلًا مؤقتًا في قاعدة البيانات بل تُفاقم الحمل عند الإقلاع؛ لذلك يقتصر فحص التبعيات الخارجية على نقطة الجاهزية.",
        explanationEn:
          "Restarting healthy web containers does not fix a transient database issue and worsens recovery load; dependency checks belong strictly in readiness probes.",
      },
      {
        questionAr:
          "أي البيانات التالية يجب حجبها وإزالتها قطعًا في طبقة تنقيح السجلات (`Log Redaction`) قبل كتابة أي سجل JSON؟",
        questionEn:
          "Which of the following values MUST be strictly stripped by `Log Redaction` before emitting any JSON log?",
        optionsAr: [
          "مدة الطلب بالملّي ثانية (`durationMs`) وقالب المسار (`routePath`)",
          "رمز الحالة HTTP (`statusCode`) ومعرّف الخطأ الآمن (`digest`)",
          "كلمات المرور، وترويسات `Cookie` و`Authorization`، ورموز الجلسة/JWT، ومفاتيح API",
          "اسم طريقة الطلب (`GET` أو `POST`)",
        ],
        optionsEn: [
          "Request duration (`durationMs`) and parameterized `routePath`",
          "HTTP `statusCode` and Next.js error `digest`",
          "Passwords, `Cookie` and `Authorization` headers, session/JWT tokens, and API secrets",
          "HTTP request method (`GET` or `POST`)",
        ],
        answer: 2,
        explanationAr:
          "تسجيل كلمات المرور أو الكوكيز أو رموز المصادقة يحوّل نظام السجلات إلى مصدر اختراق مباشر؛ يجب حجبها بالكامل على مستوى المفاتيح وأنماط القيم.",
        explanationEn:
          "Logging passwords, cookies, or auth tokens turns log storage into a credential breach vector; both key-based and pattern-based redaction are mandatory.",
      },
      {
        questionAr:
          "لماذا يجب تعقيم ترويسة `x-request-id` الواردة من الخارج قبل تضمينها في السجلات؟",
        questionEn:
          "Why must an inbound `x-request-id` header be validated or regenerated before writing it to server logs?",
        optionsAr: [
          "لأن المتصفح لا يقبل `x-request-id` إلا باللغة العربية",
          "لمنع هجمات حقن السجلات (`Log Injection`) عبر محارف سطر جديد أو قيم ضخمة غير منضبطة يرسلها مهاجم",
          "لأن `JSON.stringify` يتوقف عن العمل عند وجود أرقام في المعرّف",
          "لأن Next.js يحظر قراءة أي ترويسة تبدأ بـ `x-`",
        ],
        optionsEn: [
          "Because browsers only accept localized `x-request-id` headers",
          "To prevent log injection via attacker-supplied newlines or oversized malformed strings",
          "Because `JSON.stringify` crashes on numeric IDs",
          "Because Next.js blocks reading headers prefixed with `x-`",
        ],
        answer: 1,
        explanationAr:
          "كل ترويسة واردة من الشبكة العامة مدخل غير موثوق؛ التحقق من مطابقتها لنمط آمن قصير (أو استبدالها بـ `crypto.randomUUID()`) يحمي سلامة السجلات.",
        explanationEn:
          "Any external header is untrusted input; validating against a strict allowlist pattern (or generating a fresh UUID) preserves log integrity.",
      },
    ],
  },
];
