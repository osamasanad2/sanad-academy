import type { CourseLesson } from "@/data/course-types";

export const nextjsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "nextjs-data-fetching-caching",
    titleAr: "جلب البيانات والتخزين المؤقت وإعادة التحقق",
    titleEn: "Data fetching, caching, and revalidation",
    summaryAr:
      "إتقان جلب البيانات في مكوّنات الخادم غير المتزامنة (`Async Server Components`) في Next.js 15/16: فهم السلوك الافتراضي غير المخزّن لـ`fetch`، التحكم الصريح بالتخزين المؤقت عبر `cache: \"force-cache\"` و`cache: \"no-store\"`، إعادة التحقق الزمني (`next: { revalidate }`) وعند الطلب بالوسوم والمسارات (`revalidateTag` و`revalidatePath`)، القضاء على شلالات الشبكة بـ`Promise.all`، وعزل بيانات المستخدم الخاصة عن أي تخزين مؤقت مشترك.",
    summaryEn:
      "Mastering data fetching in Next.js 15/16 Async Server Components: understanding uncached-by-default `fetch`, explicit caching with `cache: \"force-cache\"` vs `cache: \"no-store\"`, time-based (`next: { revalidate }`) and on-demand (`revalidateTag`, `revalidatePath`) revalidation, eliminating request waterfalls with `Promise.all`, and isolating authenticated/PII data from shared caches.",
    duration: "120 دقيقة",
    source: "https://nextjs.org/docs/app/getting-started/fetching-data",
    prerequisitesAr: [
      "إتقان `async`/`await` و`Promise.all` والأنواع العامة (`Generics`) في TypeScript.",
      "فهم الفرق بين مكوّنات الخادم (`Server Components`) ومكوّنات العميل (`Client Components`) في App Router.",
      "إلمام أساسي برؤوس التخزين المؤقت في HTTP (`Cache-Control`) وواجهة `fetch`.",
    ],
    prerequisitesEn: [
      "Solid familiarity with `async`/`await`, `Promise.all`, and TypeScript generics.",
      "Understanding of Server Components vs Client Components in the Next.js App Router.",
      "Basic familiarity with HTTP caching concepts (`Cache-Control`) and the Fetch API.",
    ],
    objectivesAr: [
      "جلب البيانات مباشرةً داخل مكوّنات الخادم غير المتزامنة (`async function`) والاستفادة من توحيد الطلبات (`Request Memoization`) ضمن دورة التصيير الواحدة.",
      "التمييز الدقيق بين سلوك `fetch` الافتراضي غير المخزّن في Next.js 15/16 وخيارات `cache: \"force-cache\"` و`cache: \"no-store\"` و`next: { revalidate }`.",
      "تنفيذ إعادة التحقق عند الطلب (`On-Demand Revalidation`) عبر `revalidateTag` و`revalidatePath` بعد عمليات التعديل.",
      "منع شلالات الشبكة المتسلسلة (`Request Waterfalls`) عبر الجلب المتوازي بـ`Promise.all` وتدفق `<Suspense>` التدريجي.",
      "تطبيق قواعد العزل الأمني لضمان عدم تخزين أي استجابة مصادَق عليها أو تحتوي بيانات شخصية (`PII`) داخل ذاكرة تخزين مؤقت مشتركة.",
    ],
    objectivesEn: [
      "Fetch data directly inside Async Server Components and leverage per-render Request Memoization without client-side `useEffect` waterfalls.",
      "Differentiate Next.js 15/16's uncached-by-default `fetch` behavior from `cache: \"force-cache\"`, `cache: \"no-store\"`, and `next: { revalidate }`.",
      "Trigger on-demand cache invalidation using `revalidateTag` and `revalidatePath` after write mutations.",
      "Eliminate sequential network waterfalls with parallel `Promise.all` calls and progressive `<Suspense>` streaming.",
      "Enforce strict cache-isolation boundaries so authenticated or PII responses are never stored in shared public caches.",
    ],
    explanationAr: [
      "نقل App Router في Next.js مسؤولية جلب البيانات إلى **مكوّنات الخادم غير المتزامنة (`Async Server Components`)**، حيث يمكن لصفحة أو مكوّن خادمي أن يكون دالة `async` تستدعي `fetch` أو تستعلم من قاعدة البيانات مباشرةً على الخادم قبل إرسال HTML إلى المتصفح. يحقّق هذا النمط ثلاث مزايا هندسية حاسمة: تقليص حجم حزمة JavaScript المرسلة إلى المتصفح، إبقاء مفاتيح API واتصالات قواعد البيانات محصورةً داخل الخادم، وتقليص زمن الوصول (`Latency`) لأن الطلبات تنطلق من الخادم القريب من مصدر البيانات لا من متصفح المستخدم.",
      "في **Next.js 15 و16** حدث تغيير معماري جوهري مقارنةً بالإصدار 14: لم تعد استدعاءات `fetch` مُخزّنةً مؤقتًا تلقائيًا، بل أصبحت **غير مخزّنة افتراضيًا (`uncached by default`)**. هذا يعني أن كل طلب `fetch` يجلب بيانات حديثة ما لم تُفعّل التخزين المؤقت صراحةً عبر `cache: \"force-cache\"` أو `next: { revalidate: seconds }` أو `next: { tags: [...] }`. ومن الضروري التمييز بين طبقتين مختلفتين: **توحيد الطلبات (`Request Memoization`)** من React الذي يدمج استدعاءات `GET` المتطابقة أثناء تصيير طلب واحد فقط ثم يُمسح فور انتهائه، وبين **ذاكرة البيانات المؤقتة (`Data Cache`)** في Next.js التي تستمر عبر طلبات متعددة ومستخدمين متعددين حتى تنتهي صلاحيتها أو يُعاد التحقق منها.",
      "يوفّر Next.js استراتيجيتين متكاملتين لتحديث البيانات المخزّنة مؤقتًا دون إعادة بناء التطبيق بأكمله: **إعادة التحقق الزمني (`Time-based Revalidation`)** عبر `next: { revalidate: 300 }` الذي يطبّق نمط `stale-while-revalidate` لخدمة استجابة فورية مع تحديث النسخة في الخلفية بعد انقضاء المدة، و**إعادة التحقق عند الطلب (`On-Demand Revalidation`)** عبر `revalidateTag(\"courses\")` و`revalidatePath(\"/courses\")` من داخل Server Actions أو معالجات مسارات مصادَق عليها فور حدوث عملية إنشاء أو تعديل أو حذف.",
      "على صعيد الأداء والأمن معًا، تُعدّ **شلالات الشبكة (`Request Waterfalls`)** الناتجة عن كتابة عدة عبارات `await` متتابعة مستقلة من أكثر أسباب بطء الصفحات شيوعًا؛ وحلّها هو إطلاق الطلبات المستقلة بالتوازي باستخدام `Promise.all` أو فصل الأجزاء البطيئة داخل حدود `<Suspense>` لتتدفق تدريجيًا (`Streaming`). أما أمنيًا، فالقاعدة الذهبية غير القابلة للتفاوض هي: **لا تُخزّن أبدًا استجابات مصادَق عليها أو تحتوي بيانات شخصية (`PII`) داخل ذاكرة تخزين مؤقت مشتركة**، بل اجعلها دومًا ديناميكيةً بـ`cache: \"no-store\"` لمنع تسرب بيانات مستخدم إلى مستخدم آخر.",
    ],
    explanationEn: [
      "Next.js App Router moves primary data fetching into **Async Server Components**: any server page, layout, or child component can be declared `async` and call `fetch` or query a database directly on the server before streaming HTML to the browser. This architecture shrinks client JavaScript bundles, keeps API keys and database credentials strictly server-side, and cuts round-trip latency by fetching close to the data source.",
      "A pivotal architectural shift in **Next.js 15 and 16** is that `fetch` requests are **uncached by default**, reversing Next.js 14's implicit `force-cache` behavior. Caching is now explicit and predictable: opt in with `cache: \"force-cache\"`, `next: { revalidate: seconds }`, or `next: { tags: [...] }`. Always distinguish two separate layers: React's **Request Memoization**, which deduplicates identical `GET` requests only within a single server render pass and discards them immediately afterward, versus Next.js's **Data Cache**, which persists responses across requests and users until revalidated.",
      "To keep cached data fresh without full rebuilds, Next.js supports two complementary revalidation mechanisms: **time-based revalidation** (`next: { revalidate: 300 }`), which serves cached content instantaneously while refreshing stale entries in the background (Incremental Static Regeneration), and **on-demand revalidation** (`revalidateTag` and `revalidatePath`), invoked from Server Actions or authenticated Route Handlers immediately after mutations so updates appear right away.",
      "For both performance and security, two disciplines matter most. First, prevent sequential **request waterfalls** caused by independent `await` statements stacked back-to-back by starting independent fetches concurrently via `Promise.all` and isolating slow subtrees behind `<Suspense>` boundaries. Second, enforce strict cache boundaries: **never cache authenticated, session-dependent, or PII-bearing responses in shared public caches**—always mark them `cache: \"no-store\"` so one user's private payload can never leak to another.",
    ],
    sections: [
      {
        title: {
          ar: "مكوّنات الخادم غير المتزامنة وتوحيد الطلبات (`Request Memoization`)",
          en: "Async Server Components and Request Memoization",
        },
        paragraphs: {
          ar: [
            "بدل إنشاء حالة `useState` وتشغيل `useEffect` في المتصفح ثم عرض مؤشر تحميل لكل شاشة، يسمح App Router بكتابة مكوّن خادمي كدالة `async` تنتظر البيانات مباشرةً وتعيد JSX جاهزًا. وفي Next.js 15 و16، أصبحت الخاصية `params` في الصفحات والتخطيطات كائن `Promise` يجب انتظاره عبر `await params` قبل قراءة المعاملات الديناميكية مثل `slug`.",
            "أثناء تصيير طلب واحد، تقوم React تلقائيًا بـ**توحيد طلبات `fetch` المتطابقة (`Request Memoization`)** من نوع `GET` التي تملك نفس الرابط والخيارات. فإذا استدعت دالة `getCourse(slug)` نفس عنوان API داخل `generateMetadata` وداخل المكوّن `Page` وداخل مكوّن فرعي، فإن الخادم يُرسل طلب HTTP فعليًا **مرة واحدة فقط** خلال ذلك التصيير، ثم يُفرغ هذه الذاكرة المؤقتة فور انتهاء الطلب دون مشاركتها مع أي مستخدم آخر.",
          ],
          en: [
            "Instead of wiring `useState`, `useEffect`, and client-side loading spinners for initial page data, the App Router lets you author Server Components as `async` functions that await typed data directly on the server. Remember that in Next.js 15 and 16, route `params` are passed as a `Promise` that must be awaited (`await params`) before accessing dynamic segments like `slug`.",
            "Within a single server render pass, React automatically applies **Request Memoization** to identical `GET` `fetch` calls with matching URLs and options. If `getCourse(slug)` is called from `generateMetadata`, the page component, and a nested header component, Next.js executes the underlying HTTP request only **once** for that render pass and discards the memoized entry as soon as rendering finishes.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// apps/web/src/lib/courses-api.ts
export interface CourseSummary {
  slug: string;
  title: string;
  level: "beginner" | "intermediate" | "advanced";
  lessonCount: number;
}

export async function getCourseBySlug(slug: string): Promise<CourseSummary | null> {
  const baseUrl = process.env.API_INTERNAL_URL;
  if (!baseUrl) {
    throw new Error("Missing API_INTERNAL_URL environment variable");
  }

  // Uncached by default in Next.js 15/16, but deduplicated within one render pass
  const response = await fetch(\`\${baseUrl}/v1/courses/\${encodeURIComponent(slug)}\`, {
    headers: { Accept: "application/json" },
  });

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(\`Failed to load course (\${response.status})\`);
  }

  return (await response.json()) as CourseSummary;
}

// apps/web/src/app/courses/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/lib/courses-api";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">{course.title}</h1>
      <p className="mt-2 text-slate-600">
        {course.level} · {course.lessonCount} lessons
      </p>
    </main>
  );
}`,
          explanation: {
            ar: "نقرأ `API_INTERNAL_URL` من متغيرات البيئة على الخادم، ننتظر `await params` وفق معيار Next.js 15/16، ونتحقق صراحةً من `response.status === 404` لاستدعاء `notFound()` بدل تسريب أخطاء غامضة.",
            en: "We read `API_INTERNAL_URL` strictly on the server, await `params` per Next.js 15/16 conventions, and handle `404` explicitly via `notFound()` instead of surfacing raw runtime errors.",
          },
          expectedOutput: `GET /courses/nextjs-fundamentals -> 200 OK (1 upstream fetch executed)
HTML: <h1>Next.js App Router Fundamentals</h1><p>intermediate · 12 lessons</p>`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "توحيد الطلبات (`Request Memoization`) ليس تخزينًا مؤقتًا عبر المستخدمين",
            en: "Request Memoization is per-render, not cross-user caching",
          },
          body: {
            ar: "يقتصر توحيد الطلبات في React على عمر طلب HTTP واحد فقط لتفادي تكرار الاستعلامات بين التخطيط والصفحة والمكوّنات الفرعية. أما استعلامات قواعد البيانات المباشرة (مثل Prisma أو Drizzle) فلا تُوحّد تلقائيًا بـ`fetch`، ويمكن توحيدها بنفس الآلية عبر تغليف دالة القراءة بـ`React.cache()`.",
            en: "React's Request Memoization lives only for the duration of a single incoming HTTP request so layouts, metadata, and components can share data without prop drilling. For direct ORM/database queries that do not use `fetch`, wrap the reader function in `React.cache()` to achieve the exact same per-request deduplication.",
          },
        },
      },
      {
        title: {
          ar: "خيارات التخزين المؤقت لـ`fetch` في Next.js 15/16 (`force-cache` و`no-store` و`revalidate`)",
          en: "Next.js 15/16 `fetch` caching modes (`force-cache`, `no-store`, `revalidate`)",
        },
        paragraphs: {
          ar: [
            "في Next.js 15 و16، يُعامل `fetch(url)` بدون خيارات على أنه **غير مخزّن مؤقتًا (`uncached`)** مما يضمن بيانات فورية افتراضيًا ويُزيل مفاجآت البيانات القديمة التي كانت تربك المطوّرين في الإصدار 14. عندما تكون البيانات عامةً وقليلة التغيّر — مثل فهرس الدورات العام أو خطة المنهج — يمكنك تفعيل التخزين المؤقت صراحةً بـ`cache: \"force-cache\"` أو تحديد مدة صلاحية بالثواني عبر `next: { revalidate: 300 }`.",
            "يؤثّر اختيار وضع التخزين المؤقت أيضًا على طريقة تصيير المسار (`Route Rendering`): فاستخدام `cache: \"no-store\"` أو قراءة دوال ديناميكية مثل `await cookies()` أو `await headers()` ينقل المسار إلى **التصيير الديناميكي عند الطلب (`Dynamic Rendering`)** لكل مستخدم، بينما تتيح الطلبات المخزّنة بـ`force-cache` أو `revalidate` التصيير الثابت أو التحديث التدريجي (`ISR`) بسرعة استجابة فائقة.",
          ],
          en: [
            "In Next.js 15 and 16, a bare `fetch(url)` call is **uncached by default**, guaranteeing fresh reads and eliminating the stale-data surprises common in Next.js 14. When loading public, slow-changing catalog data—such as a public course syllabus—explicitly opt into the Data Cache with `cache: \"force-cache\"` or attach a time-to-live with `next: { revalidate: 300 }`.",
            "Your caching choice also determines route rendering behavior: `cache: \"no-store\"` (or calling dynamic APIs like `await cookies()` and `await headers()`) switches the route to **Dynamic Rendering** per request, whereas `force-cache` and timed `revalidate` allow static pre-rendering and Incremental Static Regeneration (ISR).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/lib/catalog-queries.ts
export interface PublicCourse {
  slug: string;
  title: string;
  updatedAt: string;
}

export interface LiveSeatAvailability {
  courseSlug: string;
  seatsLeft: number;
}

const API_URL = process.env.API_INTERNAL_URL ?? "https://api.internal.example";

// 1) Permanently cached in Data Cache until manual revalidation
export async function getStaticTrackMetadata(): Promise<{ version: string }> {
  const res = await fetch(\`\${API_URL}/v1/tracks/meta\`, {
    cache: "force-cache",
  });
  if (!res.ok) throw new Error("Failed to fetch track metadata");
  return (await res.json()) as { version: string };
}

// 2) Time-based ISR + tag for on-demand invalidation (public catalog only)
export async function getPublicCatalog(): Promise<PublicCourse[]> {
  const res = await fetch(\`\${API_URL}/v1/courses\`, {
    next: {
      revalidate: 300, // Revalidate every 5 minutes in background
      tags: ["courses"],
    },
  });
  if (!res.ok) throw new Error("Failed to fetch public catalog");
  return (await res.json()) as PublicCourse[];
}

// 3) Explicitly uncached for real-time volatile or personalized data
export async function getLiveSeats(slug: string): Promise<LiveSeatAvailability> {
  const res = await fetch(
    \`\${API_URL}/v1/courses/\${encodeURIComponent(slug)}/seats\`,
    { cache: "no-store" },
  );
  if (!res.ok) throw new Error("Failed to fetch live seats");
  return (await res.json()) as LiveSeatAvailability;
}`,
          explanation: {
            ar: "نُصرّح بنيّة التخزين المؤقت لكل دالة وفق طبيعة بياناتها: ثابتة دائمة (`force-cache`)، عامة قابلة للتجديد الدوري والوسمي (`revalidate: 300` + `tags`)، أو فورية غير قابلة للتخزين (`no-store`).",
            en: "Each loader declares its exact caching intent: immutable/manual (`force-cache`), public ISR with tags (`revalidate: 300` + `tags`), or strictly live (`no-store`).",
          },
          expectedOutput: `getStaticTrackMetadata() -> Data Cache HIT (force-cache)
getPublicCatalog()       -> Data Cache HIT / stale-while-revalidate after 300s
getLiveSeats("nextjs")   -> Data Cache BYPASS (fresh upstream request every time)`,
        },
        table: {
          title: {
            ar: "مقارنة أوضاع التخزين المؤقت لـ`fetch` في Next.js 15/16",
            en: "Comparison of `fetch` caching options in Next.js 15/16",
          },
          headers: {
            ar: ["الخيار", "سلوك Data Cache", "أثره على المسار", "الاستخدام المثالي"],
            en: ["Option", "Data Cache behavior", "Route impact", "Best use case"],
          },
          rows: [
            {
              cellsAr: [
                "بدون خيارات (افتراضي Next.js 15+)",
                "لا يُخزَّن (يُجلب عند كل طلب؛ يُوحَّد فقط داخل التصيير الواحد)",
                "ديناميكي ما لم يُصرّح بخلاف ذلك",
                "البيانات المتغيّرة باستمرار واللوحات الحية",
              ],
              cellsEn: [
                "No options (Next.js 15+ default)",
                "Uncached across requests (memoized per render pass only)",
                "Dynamic unless statically forced",
                "Frequently changing data and live views",
              ],
            },
            {
              cellsAr: [
                "`cache: \"no-store\"`",
                "يتجاوز الذاكرة المؤقتة صراحةً في كل طلب",
                "يفرض التصيير الديناميكي",
                "البيانات المصادَق عليها، الجلسات، المخزون اللحظي",
              ],
              cellsEn: [
                "`cache: \"no-store\"`",
                "Explicitly bypasses Data Cache on every request",
                "Forces Dynamic Rendering",
                "Authenticated responses, PII, real-time inventory",
              ],
            },
            {
              cellsAr: [
                "`cache: \"force-cache\"`",
                "يُخزَّن دائمًا حتى إعادة البناء أو `revalidateTag`/`revalidatePath`",
                "يسمح بالتصيير الثابت",
                "المحتوى العام الثابت (الوثائق، الفئات، الإعدادات العامة)",
              ],
              cellsEn: [
                "`cache: \"force-cache\"`",
                "Cached indefinitely until rebuild or on-demand revalidation",
                "Eligible for Static Rendering",
                "Static public content (docs, taxonomy, marketing copy)",
              ],
            },
            {
              cellsAr: [
                "`next: { revalidate: 300, tags: [...] }`",
                "يُخزَّن لمدة 300 ثانية ثم يُحدَّث في الخلفية أو فورًا بالوسم",
                "توليد ثابت تدريجي (`ISR`)",
                "كتالوج الدورات العام والمقالات الإخبارية",
              ],
              cellsEn: [
                "`next: { revalidate: 300, tags: [...] }`",
                "Cached for 300s (stale-while-revalidate) or invalidated via tag",
                "Incremental Static Regeneration (ISR)",
                "Public course catalogs, blog posts, product listings",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة التحقق عند الطلب عبر `revalidateTag` و`revalidatePath`",
          en: "On-demand revalidation with `revalidateTag` and `revalidatePath`",
        },
        paragraphs: {
          ar: [
            "الاعتماد على المؤقت الزمني وحده (`revalidate: 300`) قد يُبقي تعديلًا مهمًا قام به المحاضر مخفيًا لعدة دقائق. لحل ذلك، يتيح Next.js ربط كل طلب `fetch` عام بوسم منطقي واحد أو أكثر عبر `next: { tags: [\"courses\", \`course:\${slug}\`] }`. وعندما يُعدَّل المقرر في قاعدة البيانات عبر Server Action أو Route Handler، نستدعي `revalidateTag(\`course:\${slug}\`)` لإبطال النسخ المخزّنة المرتبطة بذلك الوسم فقط دون إهدار بقية الذاكرة المؤقتة.",
            "أما `revalidatePath(\"/courses\")` فتبطل الذاكرة المؤقتة المرتبطة بمسار URL محدد (أو بشجرة مسار كاملة عند تمرير النوع `\"layout\"` كمعامل ثانٍ). في التطبيقات الواقعية نجمع غالبًا بين `revalidateTag` لدقته العالية على مستوى الكيان، و`revalidatePath` عند الحاجة لتحديث صفحة أو تخطيط محدد فورًا بعد التعديل.",
          ],
          en: [
            "Relying solely on timed revalidation (`revalidate: 300`) can delay instructor edits from appearing for minutes. By tagging public `fetch` calls with domain identifiers such as `next: { tags: [\"courses\", \`course:\${slug}\`] }`, you can surgically purge stale entries the instant a mutation succeeds via `revalidateTag`—without flushing unrelated caches.",
            "`revalidatePath(\"/courses\")` invalidates cached data associated with a specific route path (or an entire nested layout subtree when passing `\"layout\"` as the second argument). Production systems commonly pair fine-grained `revalidateTag` keys (`course:${slug}`) for entity precision with `revalidatePath` when an entire route view must refresh.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/app/actions/course-actions.ts
"use server";

import { revalidatePath, revalidateTag } from "next/cache";

interface UpdateCourseTitleInput {
  slug: string;
  title: string;
}

export async function updateCourseTitle(input: UpdateCourseTitleInput): Promise<{ ok: boolean }> {
  const slug = input.slug.trim();
  const title = input.title.trim();

  if (!/^[a-z0-9-]+$/.test(slug) || title.length < 3 || title.length > 120) {
    throw new Error("Invalid course update payload");
  }

  const baseUrl = process.env.API_INTERNAL_URL;
  if (!baseUrl) {
    throw new Error("Missing API_INTERNAL_URL");
  }

  const response = await fetch(\`\${baseUrl}/v1/courses/\${encodeURIComponent(slug)}\`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(\`Upstream update failed with status \${response.status}\`);
  }

  // Purge both the specific course entry and the aggregate catalog list
  revalidateTag(\`course:\${slug}\`);
  revalidateTag("courses");
  revalidatePath(\`/courses/\${slug}\`);

  return { ok: true };
}`,
          explanation: {
            ar: "بعد نجاح عملية `PATCH` والتحقق من المدخلات على الخادم، نُبطل وسم المقرر المحدد `course:${slug}` ووسم القائمة العامة `courses` ثم مسار صفحة المقرر لضمان تطابق العرض فورًا.",
            en: "After server-side validation and a successful `PATCH` mutation, we invalidate the specific `course:${slug}` tag, the aggregate `courses` catalog tag, and the course detail route path.",
          },
          expectedOutput: `PATCH /v1/courses/nextjs-fundamentals -> 200 OK
Invalidated tags: ["course:nextjs-fundamentals", "courses"]
Invalidated path: "/courses/nextjs-fundamentals"`,
        },
        table: {
          title: {
            ar: "متى تستخدم `revalidate` الزمني مقابل `revalidateTag` مقابل `revalidatePath`؟",
            en: "Choosing between timed `revalidate`, `revalidateTag`, and `revalidatePath`",
          },
          headers: {
            ar: ["الآلية", "نطاق الإبطال", "المحفّز", "حالة الاستخدام المثلى"],
            en: ["Mechanism", "Invalidation scope", "Trigger", "Best fit"],
          },
          rows: [
            {
              cellsAr: [
                "`next: { revalidate: N }`",
                "طلب `fetch` محدد",
                "مرور `N` ثانية + وصول طلب جديد",
                "البيانات المتغيّرة خارجيًا دون Webhooks",
              ],
              cellsEn: [
                "`next: { revalidate: N }`",
                "Specific `fetch` entry",
                "Elapsed TTL + next request",
                "External feeds without mutation webhooks",
              ],
            },
            {
              cellsAr: [
                "`revalidateTag(tag)`",
                "جميع طلبات `fetch` الموسومة بالوسم عبر كل المسارات",
                "بعد Server Action أو Webhook",
                "كيانات مشتركة تظهر في عدة صفحات (مثل دورة أو مستخدم عام)",
              ],
              cellsEn: [
                "`revalidateTag(tag)`",
                "All `fetch` entries carrying that tag across all routes",
                "Post-mutation Server Action or webhook",
                "Shared domain entities rendered across multiple pages",
              ],
            },
            {
              cellsAr: [
                "`revalidatePath(path)`",
                "كل البيانات المرتبطة بمسار صفحة أو تخطيط محدد",
                "بعد Server Action أو Route Handler",
                "تحديث صفحة واحدة بعينها أو فرع تخطيط كامل",
              ],
              cellsEn: [
                "`revalidatePath(path)`",
                "All cached data bound to a specific URL path or layout",
                "Post-mutation Server Action or Route Handler",
                "Refreshing a single route or layout segment after edits",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "صمّم أسماء الوسوم بصيغة هرمية متّسقة",
            en: "Design hierarchical, predictable cache tag keys",
          },
          body: {
            ar: "اعتمد اصطلاحًا موحّدًا للوسوم مثل `courses` للقائمة الكاملة و`course:${slug}` لعنصر واحد. يتيح لك هذا الأسلوب إبطال صفحة دورة واحدة دون إعادة جلب مئات الدورات الأخرى، مع إبقاء الشيفرة قابلة للتدقيق والصيانة.",
            en: "Use a consistent naming convention such as `courses` for collections and `course:${slug}` for individual entities. This lets you invalidate a single course page without thrashing hundreds of unrelated cache entries.",
          },
        },
      },
      {
        title: {
          ar: "الجلب المتوازي بـ`Promise.all` وتدفق `<Suspense>` وعزل البيانات الخاصة",
          en: "Parallel fetching (`Promise.all`), `<Suspense>` streaming, and private cache isolation",
        },
        paragraphs: {
          ar: [
            "إذا احتاجت صفحة مقرر إلى ثلاثة مصادر مستقلة (تفاصيل المقرر، قائمة الدروس، وتقدّم الطالب)، فإن كتابة ثلاث عبارات `await` متتالية يُنشئ **شلال طلبات (`Request Waterfall`)** يجمع أزمنة الانتظار جمعًا تسلسليًا (`200ms + 250ms + 180ms = 630ms`). بدلًا من ذلك، أطلق الطلبات المستقلة معًا عبر `Promise.all` (أو `Promise.allSettled` إذا أردت استمرار الصفحة رغم فشل مصدر ثانوي) ليصبح الزمن الكلي مقاربًا لأبطأ طلب وحده (`250ms`).",
            "وإذا كان أحد الأجزاء أبطأ بوضوح أو مرتبطًا بجلسة المستخدم — مثل توصيات مخصّصة أو سجل تقدّم الطالب — فافصله في مكوّن خادمي فرعي مغلّف بحدّ `<Suspense fallback={...}>`. عندئذٍ يرسل Next.js هيكل الصفحة العام فورًا للمتصفح، ثم يُدفق الجزء الخاص حال اكتماله دون حجب العرض الأولي (`First Contentful Paint`).",
          ],
          en: [
            "When a course page needs three independent datasets (course details, syllabus lessons, and student progress), writing three consecutive `await` statements creates a **request waterfall** whose total latency is the sum of all three calls (`200ms + 250ms + 180ms = 630ms`). Launching independent requests concurrently with `Promise.all` (or `Promise.allSettled` for graceful partial degradation) collapses total latency to roughly the single slowest request (`250ms`).",
            "When one panel is noticeably slower or requires per-user authentication—such as personalized progress—extract it into a dedicated Async Server Component wrapped in `<Suspense fallback={...}>`. Next.js streams the fast public shell immediately and flushes the private section as soon as its uncached query resolves.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// apps/web/src/app/courses/[slug]/page.tsx
import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

interface CourseDetail {
  slug: string;
  title: string;
}

interface LessonItem {
  id: string;
  title: string;
}

interface StudentProgress {
  completedLessonIds: string[];
}

const API_URL = process.env.API_INTERNAL_URL ?? "https://api.internal.example";

async function getCourse(slug: string): Promise<CourseDetail | null> {
  const res = await fetch(\`\${API_URL}/v1/courses/\${encodeURIComponent(slug)}\`, {
    next: { revalidate: 300, tags: [\`course:\${slug}\`] },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Course lookup failed");
  return (await res.json()) as CourseDetail;
}

async function getLessons(slug: string): Promise<LessonItem[]> {
  const res = await fetch(\`\${API_URL}/v1/courses/\${encodeURIComponent(slug)}/lessons\`, {
    next: { revalidate: 300, tags: [\`course:\${slug}:lessons\`] },
  });
  if (!res.ok) throw new Error("Lessons lookup failed");
  return (await res.json()) as LessonItem[];
}

// Private, user-specific Server Component: strictly NO shared caching
async function StudentProgressPanel({ slug }: { slug: string }) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_token")?.value;

  if (!sessionToken) {
    return <p className="text-sm text-slate-600">Sign in to track your progress.</p>;
  }

  const res = await fetch(
    \`\${API_URL}/v1/me/courses/\${encodeURIComponent(slug)}/progress\`,
    {
      headers: { Authorization: \`Bearer \${sessionToken}\` },
      cache: "no-store",
    },
  );

  if (!res.ok) {
    return <p className="text-sm text-amber-700">Progress temporarily unavailable.</p>;
  }

  const progress = (await res.json()) as StudentProgress;
  return (
    <p className="text-sm font-medium text-emerald-700">
      Completed lessons: {progress.completedLessonIds.length}
    </p>
  );
}

export default async function CourseOverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Parallel public requests: eliminates sequential waterfall
  const [course, lessons] = await Promise.all([getCourse(slug), getLessons(slug)]);

  if (!course) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <header>
        <h1 className="text-3xl font-bold">{course.title}</h1>
        <Suspense fallback={<p className="text-sm text-slate-400">Loading progress...</p>}>
          <StudentProgressPanel slug={slug} />
        </Suspense>
      </header>
      <ul className="space-y-2">
        {lessons.map((lesson) => (
          <li key={lesson.id} className="rounded border p-3">
            {lesson.title}
          </li>
        ))}
      </ul>
    </main>
  );
}`,
          explanation: {
            ar: "نُطلق `getCourse` و`getLessons` بالتوازي عبر `Promise.all` مع تخزين مؤقت عام وموسوم، بينما نضع `StudentProgressPanel` داخل `<Suspense>` ونفرض `cache: \"no-store\"` مع قراءة الكوكي عبر `await cookies()` حتى لا تتداخل بيانات الطلاب أبدًا.",
            en: "Public course and lesson fetches run concurrently via `Promise.all` with tagged ISR, while `StudentProgressPanel` streams inside `<Suspense>` with `await cookies()` and `cache: \"no-store\"` to guarantee strict per-user isolation.",
          },
          expectedOutput: `Stream chunk 1 (t=140ms): <h1>Next.js App Router</h1> + lesson list + "Loading progress..."
Stream chunk 2 (t=260ms): "Completed lessons: 4" (private uncached response)`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تخزّن أبدًا استجابات مصادَق عليها أو تحتوي PII في ذاكرة تخزين مؤقت مشتركة",
            en: "Security: Never cache authenticated or PII responses in shared caches",
          },
          body: {
            ar: "ذاكرة البيانات المؤقتة (`Data Cache`) وشبكات CDN هي ذواكر **مشتركة بين جميع المستخدمين**. تمرير `cache: \"force-cache\"` أو `next: { revalidate: ... }` لطلب يحمل ترويسة `Authorization` أو كوكي جلسة أو يعيد بريدًا إلكترونيًا أو درجات طالب يُعدّ ثغرة جسيمة تؤدي إلى تسريب بيانات مستخدم لآخر (`Cross-User Cache Leak`). استخدم دومًا `cache: \"no-store\"` لكل استجابة خاصة، وتأكد أن الخادم الخلفي يعيد `Cache-Control: private, no-store`.",
            en: "Next.js's Data Cache and upstream CDNs are **shared across users**. Attaching `cache: \"force-cache\"` or `next: { revalidate }` to any request carrying an `Authorization` header, session cookie, or returning PII (emails, grades, billing data) creates a severe **cross-user data leak**. Always set `cache: \"no-store\"` for authenticated requests and ensure backend APIs respond with `Cache-Control: private, no-store`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "شلالات الشبكة المتسلسلة داخل مكوّنات الخادم",
          en: "Accidental sequential waterfalls in Server Components",
        },
        body: {
          ar: "كتابة `const a = await fetchA(); const b = await fetchB();` عندما لا يعتمد `fetchB` على نتيجة `fetchA` تُضاعف زمن الاستجابة بلا داعٍ. أطلق الوعود المستقلة بالتوازي عبر `Promise.all([fetchA(), fetchB()])` أو فكّك الأجزاء المستقلة إلى مكوّنات خادمية مغلفة بـ`<Suspense>`.",
          en: "Writing `const a = await fetchA(); const b = await fetchB();` when `fetchB` does not depend on `a` needlessly stacks network latency. Launch independent fetches in parallel via `Promise.all([fetchA(), fetchB()])` or split them into separate `<Suspense>`-wrapped Server Components.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تخزين استجابات خاصة بوسم `force-cache` أو نسيان `no-store`",
          en: "Caching authenticated payloads with `force-cache` or `revalidate`",
        },
        body: {
          ar: "قد يظن المطوّر أن إضافة `revalidate: 60` لملف الطالب الشخصي يُسرّع اللوحة، لكن النتيجة هي حفظ بيانات الطالب الأول في الذاكرة المشتركة وعرضها للطالب الثاني! افصل دائمًا البيانات العامة القابلة للتخزين عن البيانات الخاصة التي يجب أن تبقى `cache: \"no-store\"`.",
          en: "Adding `revalidate: 60` to a `/me/profile` fetch might look like a quick speedup, but it caches the first user's profile in the shared Data Cache and serves it to subsequent users. Always keep public catalog fetches strictly separate from private `cache: \"no-store\"` fetches.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحويل صفحة لوحة عامة وخاصة من الشلال التسلسلي إلى الجلب المتوازي الآمن",
          en: "Refactor a sequential waterfall dashboard into safe parallel + streaming fetches",
        },
        prompt: {
          ar: "لديك صفحة خادمية تجلب حاليًا `getFeaturedCourses()` ثم تنتظرها، ثم تجلب `getAnnouncements()` ثم تنتظرها، ثم تجلب `getMyEnrolledCourses(token)` بـ`revalidate: 60`. أعد كتابة الصفحة لإزالة الشلال وتأمين بيانات المستخدم الخاصة.",
          en: "You have a Server Component page that sequentially awaits `getFeaturedCourses()`, then `getAnnouncements()`, and finally calls `getMyEnrolledCourses(token)` with `revalidate: 60`. Refactor it to eliminate the waterfall and fix the cache-isolation vulnerability.",
        },
        requirements: {
          ar: [
            "جلب `getFeaturedCourses()` و`getAnnouncements()` بالتوازي عبر `Promise.all` مع `next: { revalidate: 120, tags: [...] }`.",
            "فصل `getMyEnrolledCourses` في مكوّن خادمي مستقل داخل `<Suspense>` واستخدام `await cookies()` و`cache: \"no-store\"`.",
            "التحقق من `response.ok` والتعامل النظيف مع غياب كوكي الجلسة دون تسريب أي رمز سري.",
          ],
          en: [
            "Fetch `getFeaturedCourses()` and `getAnnouncements()` concurrently with `Promise.all` using `next: { revalidate: 120, tags: [...] }`.",
            "Move `getMyEnrolledCourses` into a dedicated `<Suspense>`-wrapped Server Component using `await cookies()` and `cache: \"no-store\"`.",
            "Validate `response.ok` and handle unauthenticated visitors cleanly without logging tokens.",
          ],
        },
        hint: {
          ar: "ابدأ الجلبين العامّين معًا في `Promise.all` داخل الصفحة الرئيسية، واترك الجلب المعتمد على الكوكي في مكوّن فرعي حتى لا يمنع الكوكي عرض المحتوى العام بسرعة.",
          en: "Run the two public fetches together in `Promise.all` inside the page, and isolate the cookie-dependent fetch in a child component behind `<Suspense>`.",
        },
        solution: {
          language: "tsx",
          code: `import { Suspense } from "react";
import { cookies } from "next/headers";

interface CourseCard {
  slug: string;
  title: string;
}

interface Announcement {
  id: string;
  message: string;
}

const API_URL = process.env.API_INTERNAL_URL ?? "https://api.internal.example";

async function getFeaturedCourses(): Promise<CourseCard[]> {
  const res = await fetch(\`\${API_URL}/v1/courses?featured=true\`, {
    next: { revalidate: 120, tags: ["courses", "courses:featured"] },
  });
  if (!res.ok) throw new Error("Failed to load featured courses");
  return (await res.json()) as CourseCard[];
}

async function getAnnouncements(): Promise<Announcement[]> {
  const res = await fetch(\`\${API_URL}/v1/announcements\`, {
    next: { revalidate: 120, tags: ["announcements"] },
  });
  if (!res.ok) throw new Error("Failed to load announcements");
  return (await res.json()) as Announcement[];
}

async function MyEnrollmentsSection() {
  const token = (await cookies()).get("session_token")?.value;
  if (!token) {
    return <p>Sign in to view your enrolled courses.</p>;
  }

  const res = await fetch(\`\${API_URL}/v1/me/enrollments\`, {
    headers: { Authorization: \`Bearer \${token}\` },
    cache: "no-store",
  });
  if (!res.ok) {
    return <p>Could not load your enrollments right now.</p>;
  }

  const enrolled = (await res.json()) as CourseCard[];
  return (
    <ul>
      {enrolled.map((course) => (
        <li key={course.slug}>{course.title}</li>
      ))}
    </ul>
  );
}

export default async function HomeDashboardPage() {
  const [featured, announcements] = await Promise.all([
    getFeaturedCourses(),
    getAnnouncements(),
  ]);

  return (
    <main className="space-y-6 p-6">
      <section>
        <h2>Announcements ({announcements.length})</h2>
      </section>
      <section>
        <h2>Featured Courses ({featured.length})</h2>
      </section>
      <section>
        <h2>My Courses</h2>
        <Suspense fallback={<p>Loading your courses...</p>}>
          <MyEnrollmentsSection />
        </Suspense>
      </section>
    </main>
  );
}`,
          explanation: {
            ar: "ألغينا الشلال المتسلسل بتشغيل الاستعلامين العامّين عبر `Promise.all`، وأزلنا `revalidate: 60` الخطرة عن المسار الشخصي واستبدلناها بـ`cache: \"no-store\"` داخل `<Suspense>`.",
            en: "Both public requests execute concurrently via `Promise.all`, while the dangerous `revalidate: 60` on the private endpoint is replaced with `cache: \"no-store\"` inside a streamed `<Suspense>` boundary.",
          },
        },
      },
      {
        title: {
          ar: "بناء دورة قراءة موسومة وإعادة تحقق فورية بعد نشر درس جديد",
          en: "Implement tagged reads paired with on-demand revalidation after publishing a lesson",
        },
        prompt: {
          ar: "اكتب دالة خادمية `getUnitLessons(unitId)` تجلب الدروس بوسم مخصّص، ودالة Server Action باسم `publishLessonAction(unitId, title)` تنشر درسًا جديدًا وتُبطل الذاكرة المؤقتة المناسبة فورًا.",
          en: "Write a server data loader `getUnitLessons(unitId)` using granular cache tags, and a Server Action `publishLessonAction(unitId, title)` that creates a lesson and immediately invalidates the corresponding cache.",
        },
        requirements: {
          ar: [
            "استخدام وسمَي `\"lessons\"` و`unit:${unitId}` مع `revalidate: 600` داخل `getUnitLessons`.",
            "التحقق من صحة `unitId` و`title` على الخادم قبل استدعاء API الخلفي.",
            "استدعاء `revalidateTag` و`revalidatePath` فقط بعد التحقق من نجاح الاستجابة (`response.ok`).",
          ],
          en: [
            "Tag `getUnitLessons` with both `\"lessons\"` and `unit:${unitId}` alongside `revalidate: 600`.",
            "Validate `unitId` and `title` server-side before issuing the upstream `POST` request.",
            "Invoke `revalidateTag` and `revalidatePath` only after confirming `response.ok`.",
          ],
        },
        hint: {
          ar: "استخدم `encodeURIComponent(unitId)` في الرابط وتأكد من عدم استدعاء `revalidateTag` إذا فشلت عملية الكتابة.",
          en: "Always encode `unitId` with `encodeURIComponent` and only purge cache tags once the write request succeeds.",
        },
        solution: {
          language: "typescript",
          code: `// apps/web/src/lib/unit-lessons.ts
"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export interface UnitLessonDto {
  id: string;
  unitId: string;
  title: string;
}

const API_URL = process.env.API_INTERNAL_URL ?? "https://api.internal.example";

export async function getUnitLessons(unitId: string): Promise<UnitLessonDto[]> {
  const res = await fetch(
    \`\${API_URL}/v1/units/\${encodeURIComponent(unitId)}/lessons\`,
    {
      next: {
        revalidate: 600,
        tags: ["lessons", \`unit:\${unitId}\`],
      },
    },
  );
  if (!res.ok) {
    throw new Error(\`Unable to fetch lessons for unit \${unitId}\`);
  }
  return (await res.json()) as UnitLessonDto[];
}

export async function publishLessonAction(
  unitId: string,
  rawTitle: string,
): Promise<UnitLessonDto> {
  const cleanUnitId = unitId.trim();
  const title = rawTitle.trim();

  if (!/^[a-z0-9-]+$/.test(cleanUnitId)) {
    throw new Error("Invalid unit identifier");
  }
  if (title.length < 4 || title.length > 140) {
    throw new Error("Lesson title must be between 4 and 140 characters");
  }

  const res = await fetch(
    \`\${API_URL}/v1/units/\${encodeURIComponent(cleanUnitId)}/lessons\`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
      cache: "no-store",
    },
  );

  if (!res.ok) {
    throw new Error(\`Failed to publish lesson (\${res.status})\`);
  }

  const created = (await res.json()) as UnitLessonDto;

  revalidateTag(\`unit:\${cleanUnitId}\`);
  revalidateTag("lessons");
  revalidatePath(\`/units/\${cleanUnitId}\`);

  return created;
}`,
          explanation: {
            ar: "نربط كل وحدة بوسم `unit:${unitId}` وعند نجاح إنشاء الدرس فقط نُبطل الوسم المحدد والوسم العام ومسار الوحدة، فتتحدث الصفحة فورًا دون كسر التخزين المؤقت لبقية الوحدات.",
            en: "Each unit's lesson list carries a scoped `unit:${unitId}` tag; after the validated `POST` succeeds, only the affected tags and path are invalidated.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مكوّنات الخادم غير المتزامنة (`Async Server Components`) تجلب البيانات مباشرةً على الخادم وتقلل شيفرة المتصفح وزمن الاستجابة.",
      "في Next.js 15 و16 تكون طلبات `fetch` غير مخزّنة افتراضيًا؛ فعّل التخزين المؤقت صراحةً عبر `cache: \"force-cache\"` أو `next: { revalidate, tags }` للبيانات العامة فقط.",
      "فرّق بين توحيد الطلبات داخل التصيير الواحد (`Request Memoization`) وبين ذاكرة البيانات المؤقتة المشتركة عبر الطلبات (`Data Cache`).",
      "اقضِ على شلالات الشبكة بإطلاق الطلبات المستقلة بالتوازي عبر `Promise.all` وعزل الأجزاء البطيئة أو الخاصة داخل `<Suspense>`.",
      "لا تخزّن أبدًا بيانات مصادَق عليها أو شخصية (`PII`) في ذاكرة تخزين مؤقت مشتركة؛ استخدم دومًا `cache: \"no-store\"`.",
    ],
    takeawaysEn: [
      "Async Server Components fetch data directly on the server, shrinking client bundles and avoiding `useEffect` round-trips.",
      "In Next.js 15 and 16, `fetch` is uncached by default; opt into caching explicitly via `cache: \"force-cache\"` or `next: { revalidate, tags }` for public data only.",
      "Distinguish React's per-render Request Memoization from Next.js's cross-request shared Data Cache.",
      "Eliminate sequential waterfalls with `Promise.all` for independent fetches and `<Suspense>` for slow or personalized subtrees.",
      "Never place authenticated or PII payloads in shared caches—always enforce `cache: \"no-store\"`.",
    ],
    glossary: [
      {
        term: "Async Server Component",
        definition: {
          ar: "مكوّن React يعمل حصريًا على الخادم ويمكن تعريفه كدالة `async` لانتظار `fetch` أو استعلامات قواعد البيانات قبل تصيير HTML.",
          en: "A server-only React component declared `async` that awaits `fetch` or database calls directly before rendering HTML.",
        },
      },
      {
        term: "Request Memoization",
        definition: {
          ar: "آلية في React تدمج طلبات `GET` المتطابقة عبر `fetch` خلال دورة تصيير طلب واحد فقط ثم تتخلص منها فور الانتهاء.",
          en: "A React optimization that deduplicates identical `GET` `fetch` calls within a single render pass and discards the cache afterward.",
        },
      },
      {
        term: "Data Cache",
        definition: {
          ar: "ذاكرة تخزين مؤقت مستمرة في Next.js تحتفظ باستجابات `fetch` المفعَّل تخزينها عبر طلبات ومستخدمين متعددين حتى يُعاد التحقق منها.",
          en: "Next.js's persistent server-side cache storing opted-in `fetch` responses across requests and deployments until revalidated.",
        },
      },
      {
        term: "On-Demand Revalidation",
        definition: {
          ar: "إبطال البيانات المخزّنة مؤقتًا فورًا عند وقوع حدث تعديل باستخدام `revalidateTag` أو `revalidatePath` بدل انتظار انتهاء المؤقت الزمني.",
          en: "Event-driven cache invalidation using `revalidateTag` or `revalidatePath` immediately after data mutations.",
        },
      },
      {
        term: "Request Waterfall",
        definition: {
          ar: "تنفيذ طلبات شبكة مستقلة بالتتابع الواحد تلو الآخر بحيث يتراكم زمن الانتظار الكلي بدل تنفيذها بالتوازي.",
          en: "Sequential execution of independent network requests where each awaits the previous one, compounding total latency.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// apps/web/src/app/tracks/[slug]/page.tsx
import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

interface TrackInfo {
  slug: string;
  title: string;
  description: string;
}

interface TrackStats {
  totalCourses: number;
  totalHours: number;
}

const API_URL = process.env.API_INTERNAL_URL ?? "https://api.internal.example";

async function fetchTrackInfo(slug: string): Promise<TrackInfo | null> {
  const res = await fetch(\`\${API_URL}/v1/tracks/\${encodeURIComponent(slug)}\`, {
    next: { revalidate: 300, tags: ["tracks", \`track:\${slug}\`] },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Track fetch failed");
  return (await res.json()) as TrackInfo;
}

async function fetchTrackStats(slug: string): Promise<TrackStats> {
  const res = await fetch(\`\${API_URL}/v1/tracks/\${encodeURIComponent(slug)}/stats\`, {
    next: { revalidate: 300, tags: [\`track:\${slug}:stats\`] },
  });
  if (!res.ok) throw new Error("Stats fetch failed");
  return (await res.json()) as TrackStats;
}

async function PrivateEnrollmentBadge({ slug }: { slug: string }) {
  const session = (await cookies()).get("session_token")?.value;
  if (!session) return <span>Not enrolled</span>;

  // Strictly uncached: user-specific authorization header
  const res = await fetch(\`\${API_URL}/v1/me/tracks/\${encodeURIComponent(slug)}\`, {
    headers: { Authorization: \`Bearer \${session}\` },
    cache: "no-store",
  });
  if (!res.ok) return <span>Status unavailable</span>;

  const data = (await res.json()) as { enrolled: boolean };
  return <span>{data.enrolled ? "Enrolled" : "Available"}</span>;
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [track, stats] = await Promise.all([
    fetchTrackInfo(slug),
    fetchTrackStats(slug),
  ]);

  if (!track) notFound();

  return (
    <main className="mx-auto max-w-3xl space-y-4 p-6">
      <h1 className="text-3xl font-bold">{track.title}</h1>
      <p>{track.description}</p>
      <p className="text-sm text-slate-600">
        {stats.totalCourses} courses · {stats.totalHours} hours
      </p>
      <Suspense fallback={<span>Checking enrollment...</span>}>
        <PrivateEnrollmentBadge slug={slug} />
      </Suspense>
    </main>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما السلوك الافتراضي لاستدعاء `fetch(\"https://api.example.com/courses\")` دون تمرير خيارات تخزين مؤقت في Next.js 15 و16؟",
        questionEn:
          "What is the default caching behavior of a bare `fetch(\"https://api.example.com/courses\")` call in Next.js 15 and 16?",
        optionsAr: [
          "يُخزَّن تلقائيًا إلى الأبد بوضع `force-cache` مثل Next.js 14.",
          "لا يُخزَّن في Data Cache افتراضيًا (غير مخزّن عبر الطلبات)، ويجب تفعيل التخزين المؤقت صراحةً عند الحاجة.",
          "يُخزَّن تلقائيًا لمدة 60 ثانية في المتصفح فقط.",
          "يرفض Next.js تشغيل `fetch` دون تمرير خيار `cache` صريح.",
        ],
        optionsEn: [
          "It is cached indefinitely with `force-cache` just like Next.js 14.",
          "It is uncached in the Data Cache by default; caching must be explicitly opted into.",
          "It is automatically cached for 60 seconds in browser localStorage.",
          "Next.js throws a build error unless an explicit `cache` option is passed.",
        ],
        answer: 1,
        explanationAr:
          "بدءًا من Next.js 15 أصبحت استدعاءات `fetch` غير مخزّنة افتراضيًا، مما يتطلب التصريح الصريح بـ`cache: \"force-cache\"` أو `next: { revalidate }` للبيانات العامة القابلة للتخزين.",
        explanationEn:
          "Starting in Next.js 15, `fetch` calls are uncached by default; you opt into the Data Cache explicitly via `cache: \"force-cache\"` or `next: { revalidate }`.",
      },
      {
        questionAr:
          "ما الفرق الجوهري بين توحيد الطلبات (`Request Memoization`) وذاكرة البيانات المؤقتة (`Data Cache`) في Next.js؟",
        questionEn:
          "What is the key difference between React Request Memoization and the Next.js Data Cache?",
        optionsAr: [
          "توحيد الطلبات يعمل في المتصفح فقط، بينما Data Cache تعمل على الخادم.",
          "توحيد الطلبات يدمج استدعاءات `GET` المتطابقة خلال دورة تصيير طلب واحد فقط، بينما Data Cache تحتفظ بالاستجابات عبر طلبات متعددة حتى إعادة التحقق.",
          "كلاهما اسمان مختلفان لنفس الذاكرة المشتركة بين المستخدمين.",
          "توحيد الطلبات يُستخدم مع `POST` فقط، وData Cache مع `GET` فقط.",
        ],
        optionsEn: [
          "Request Memoization runs only in the browser, whereas Data Cache runs on the server.",
          "Request Memoization deduplicates identical `GET` calls within a single render pass only, whereas Data Cache persists opted-in responses across requests until revalidated.",
          "They are two names for the exact same cross-user cache.",
          "Request Memoization applies only to `POST` requests, and Data Cache only to `GET`.",
        ],
        answer: 1,
        explanationAr:
          "ينتهي عمر `Request Memoization` فور انتهاء تصيير الطلب الواحد، بينما تستمر `Data Cache` عبر طلبات متعددة ومستخدمين متعددين إلى حين انتهاء الصلاحية أو استدعاء `revalidateTag`/`revalidatePath`.",
        explanationEn:
          "Request Memoization is scoped to a single render pass and discarded immediately, whereas the Data Cache persists across requests and users until revalidated.",
      },
      {
        questionAr:
          "عندما تحتاج صفحة خادمية إلى جلب بيانات ثلاث نقاط API عامة ومستقلة عن بعضها، ما الطريقة المثلى لتجنّب شلال الشبكة (`Request Waterfall`)؟",
        questionEn:
          "When a Server Component page needs data from three independent public API endpoints, what is the best way to avoid a request waterfall?",
        optionsAr: [
          "انتظار كل طلب بـ`await` منفصل داخل حلقة `for...of`.",
          "نقل الجلب إلى `useEffect` داخل مكوّن عميل.",
          "إطلاق الطلبات الثلاثة معًا باستخدام `Promise.all([...])`.",
          "استدعاء `revalidatePath` قبل كل طلب `fetch`.",
        ],
        optionsEn: [
          "Await each request one by one inside a `for...of` loop.",
          "Move all three requests into `useEffect` inside a Client Component.",
          "Initiate all three fetches concurrently with `Promise.all([...])`.",
          "Call `revalidatePath` before each `fetch`.",
        ],
        answer: 2,
        explanationAr:
          "تشغيل الطلبات المستقلة عبر `Promise.all` يطلقها بالتوازي في اللحظة نفسها، مما يختصر زمن الانتظار الكلي من مجموع الأزمنة إلى زمن أبطأ طلب فقط.",
        explanationEn:
          "`Promise.all` dispatches all independent requests concurrently, reducing total wait time from the sum of latencies to roughly the slowest single request.",
      },
      {
        questionAr:
          "أي إعداد يُعدّ ثغرة أمنية خطيرة عند جلب بيانات مستخدم مصادَق عليه (مثل بريد الطالب ودرجاته باستخدام ترويسة `Authorization`)؟",
        questionEn:
          "Which configuration introduces a critical security vulnerability when fetching an authenticated user's grades using an `Authorization` header?",
        optionsAr: [
          "تمرير `cache: \"no-store\"` مع التحقق من الجلسة عبر `await cookies()`.",
          "تغليف مكوّن درجات الطالب داخل `<Suspense>`.",
          "تمرير `cache: \"force-cache\"` أو `next: { revalidate: 120 }` للطلب المصادَق عليه.",
          "قراءة عنوان API الخلفي من متغيّر بيئة خادمي (`process.env.API_INTERNAL_URL`).",
        ],
        optionsEn: [
          "Passing `cache: \"no-store\"` alongside session verification via `await cookies()`.",
          "Wrapping the student's grades Server Component in `<Suspense>`.",
          "Passing `cache: \"force-cache\"` or `next: { revalidate: 120 }` on the authenticated request.",
          "Reading the backend URL from a server environment variable (`process.env.API_INTERNAL_URL`).",
        ],
        answer: 2,
        explanationAr:
          "تفعيل `force-cache` أو `revalidate` على استجابة مصادَق عليها أو تحتوي PII يحفظها في الذاكرة المشتركة، ما قد يُظهر بيانات مستخدم خاص لمستخدمين آخرين.",
        explanationEn:
          "Enabling `force-cache` or `revalidate` on authenticated or PII responses places private data in the shared Data Cache, risking cross-user data exposure.",
      },
    ],
  },
  {
    slug: "nextjs-metadata-seo-assets",
    titleAr: "البيانات الوصفية `Metadata` و`next/image` و`next/font`",
    titleEn: "Metadata API, `next/image`, and `next/font`",
    summaryAr:
      "بناء صفحات عالية الظهور في محركات البحث وسريعة التحميل في Next.js 15/16: تعريف البيانات الوصفية الثابتة (`metadata`) والديناميكية غير المتزامنة (`generateMetadata`)، توليد `sitemap.ts` و`robots.ts` برمجيًا، تحسين الصور ومقياس `LCP` بـ`next/image` مع قفل `remotePatterns` ضد ثغرات SSRF، وتحميل الخطوط العربية واللاتينية عبر `next/font/google` دون أي إزاحة بصرية (`Zero CLS`).",
    summaryEn:
      "Engineering SEO-ready, high-performance pages in Next.js 15/16: static `metadata` vs async `generateMetadata`, programmatic `sitemap.ts` and `robots.ts`, Core Web Vitals and LCP optimization via `next/image` with strict `remotePatterns` allowlists against SSRF, and zero-CLS self-hosted Arabic/Latin typography using `next/font/google`.",
    duration: "110 دقيقة",
    source: "https://nextjs.org/docs/app/getting-started/metadata-and-og-images",
    prerequisitesAr: [
      "فهم التخطيطات المتداخلة (`layout.tsx`) والمسارات الديناميكية (`[slug]`) في Next.js App Router.",
      "معرفة أساسية بوسوم `<head>` و`Open Graph` ومقاييس الأداء الأساسية (`LCP` و`CLS`).",
    ],
    prerequisitesEn: [
      "Familiarity with nested layouts (`layout.tsx`) and dynamic route segments (`[slug]`) in Next.js App Router.",
      "Basic understanding of HTML `<head>` tags, Open Graph metadata, and Core Web Vitals (`LCP`, `CLS`).",
    ],
    objectivesAr: [
      "تهيئة البيانات الوصفية الثابتة (`export const metadata`) والديناميكية (`export async function generateMetadata`) مع `metadataBase` وقوالب العناوين والروابط البديلة متعددة اللغات (`alternates.languages`).",
      "إنشاء ملفي `app/sitemap.ts` و`app/robots.ts` بأنواع `MetadataRoute` صارمة لتنظيم فهرسة محركات البحث.",
      "تحسين الصور ومقياس `LCP` ومنع إزاحة التخطيط (`CLS`) باستخدام مكوّن `next/image` مع `sizes` و`priority`.",
      "تقييد `images.remotePatterns` بقائمة بيضاء صارمة في `next.config.ts` للحماية من هجمات `SSRF` وإساءة استغلال محوّل الصور.",
      "دمج الخطوط العربية واللاتينية ذاتية الاستضافة عبر `next/font/google` ومتغيرات CSS دون أي طلبات خارجية وقت التشغيل ودون إزاحة بصرية (`Zero CLS`).",
    ],
    objectivesEn: [
      "Configure static `metadata` and async `generateMetadata` with `metadataBase`, title templates, Open Graph tags, and bilingual `alternates.languages`.",
      "Generate type-safe `app/sitemap.ts` and `app/robots.ts` routes using `MetadataRoute`.",
      "Optimize images for LCP and eliminate layout shift (CLS) using `next/image`, accurate `sizes`, and `priority`.",
      "Harden `images.remotePatterns` in `next.config.ts` with a strict allowlist to block SSRF and Image Optimizer abuse.",
      "Self-host Arabic and Latin fonts via `next/font/google` and CSS variables with zero runtime third-party font requests and zero CLS.",
    ],
    explanationAr: [
      "يستبدل App Router في Next.js كتابة وسوم `<head>` اليدوية المعرّضة للتكرار والتضارب بواجهة **Metadata API** التصريحية والمطبّعة بالكامل عبر TypeScript. يمكنك تصدير كائن ثابت `export const metadata: Metadata` في الصفحات والتخطيطات الثابتة، أو تصدير دالة غير متزامنة `export async function generateMetadata(...)` عندما يعتمد العنوان والوصف وصورة المشاركة (`Open Graph`) على بيانات مجلوبة من قاعدة البيانات أو API. ويقوم Next.js تلقائيًا بدمج البيانات الوصفية نزولًا من التخطيط الجذري `app/layout.tsx` إلى المسارات المتداخلة مع دعم قوالب العناوين (`template: \"%s | Sanad Academy\"`) والروابط البديلة للغتين العربية والإنجليزية (`alternates.languages`).",
      "إلى جانب وسوم الصفحات، يتيح App Router إنشاء ملفي **`app/sitemap.ts`** و**`app/robots.ts`** بشيفرة TypeScript مطبّعة تُعيد كائنات `MetadataRoute.Sitemap` و`MetadataRoute.Robots`. تضمن خريطة الموقع الديناميكية اكتشاف محركات البحث للمقررات الجديدة فور نشرها مع الإشارة للنسختين العربية والإنجليزية، بينما يوجّه `robots.ts` زواحف الفهرسة لتجاهل المسارات غير العامة مثل `/dashboard/` و`/api/` — مع التذكير الدائم بأن `robots.txt` مجرد توجيه للزواحف وليس آلية حماية أو مصادقة.",
      "أما على مستوى الأصول المرئية، فتمثّل الصور والخطوط أكبر عاملين مؤثرين في مؤشرات **Core Web Vitals**: تحديدًا **أكبر عنصر مرئي (`LCP`)** و**الإزاحة التراكمية للتخطيط (`CLS`)**. يحلّ مكوّن **`next/image`** هاتين المشكلتين تلقائيًا عبر تحويل الصور إلى صيغ حديثة أصغر حجمًا (`AVIF` و`WebP`)، توليد `srcset` متجاوب حسب عرض الشاشة، حجز الأبعاد مسبقًا لمنع قفز المحتوى، وتسريع صورة الغلاف الرئيسية فوق الطية عبر `priority`. لكن لأن محوّل الصور يعمل كوكيل خادمي يجلب الصور البعيدة ويغيّر حجمها، يصبح ضبط **`images.remotePatterns`** بدقة صارمة ضرورةً أمنيةً حتميةً لمنع هجمات **SSRF** واستنزاف موارد الخادم.",
      "وبالمثل، يُلغي **`next/font/google`** العيوب التقليدية لتحميل الخطوط من خوادم خارجية: فبدل إرسال طلب من متصفح المستخدم إلى `fonts.googleapis.com` عند كل زيارة، يقوم Next.js بتنزيل ملفات الخطوط **وقت البناء** واستضافتها محليًا على نفس النطاق، كما يحسب تلقائيًا خصائص خط احتياطي مطابق للأبعاد (`size-adjust`) لمنع وميض أو إزاحة النص (`Zero CLS`) — وهو ما يضمن عرضًا فوريًا ومتوازنًا للخطوط العربية واللاتينية معًا مثل `Cairo` و`Inter`.",
    ],
    explanationEn: [
      "The Next.js App Router replaces error-prone manual `<head>` markup with a declarative, strictly typed **Metadata API**. Static routes export `export const metadata: Metadata`, while dynamic routes export `export async function generateMetadata(...)` to derive titles, descriptions, and Open Graph previews from fetched entities. Next.js merges metadata top-down from the root `app/layout.tsx` through nested segments, supporting title templates (`\"%s | Sanad Academy\"`), `metadataBase`, and bilingual `alternates.languages` for Arabic and English SEO.",
      "For crawler discoverability, the App Router provides file conventions **`app/sitemap.ts`** and **`app/robots.ts`** backed by `MetadataRoute.Sitemap` and `MetadataRoute.Robots`. Dynamic sitemaps automatically surface newly published courses alongside localized URLs, while `robots.ts` directs search engines away from private paths like `/dashboard/` and `/api/`—remembering that `robots.txt` is strictly a crawler hint, never an authorization boundary.",
      "Images and fonts dominate **Core Web Vitals**, specifically **Largest Contentful Paint (LCP)** and **Cumulative Layout Shift (CLS)**. **`next/image`** optimizes both by serving modern `AVIF`/`WebP` formats, generating responsive `srcset` variants, reserving aspect-ratio space to stop layout jumps, and prioritizing above-the-fold hero images via `priority`. Because the Next.js Image Optimizer fetches and resizes remote URLs server-side, restricting **`images.remotePatterns`** to an explicit allowlist is mandatory to prevent **SSRF** and optimizer DoS abuse.",
      "**`next/font/google`** solves font performance and privacy simultaneously: Next.js downloads Google Fonts at **build time** and self-hosts them from your own origin with zero runtime calls to Google servers. It also generates metric-matched fallback font overrides (`size-adjust`) to achieve **zero CLS**, enabling crisp, instant Arabic (`Cairo`) and Latin (`Inter`) typography via CSS variables.",
    ],
    sections: [
      {
        title: {
          ar: "البيانات الوصفية الثابتة (`metadata`) مقابل الديناميكية غير المتزامنة (`generateMetadata`)",
          en: "Static `metadata` vs async `generateMetadata`",
        },
        paragraphs: {
          ar: [
            "في التخطيط الجذري `app/layout.tsx` نُعرّف الأساس الثابت عبر `metadataBase` وقالب العنوان `title: { default, template }` بحيث تكتفي كل صفحة فرعية بإرجاع اسمها المختصر فيصبح العنوان النهائي تلقائيًا `Data Fetching | Sanad Academy`. كما نحدّد `openGraph` و`alternates.languages` لربط النسختين العربية والإنجليزية في نتائج البحث.",
            "في المسارات الديناميكية مثل `app/courses/[slug]/page.tsx` نصدّر الدالة `generateMetadata({ params }, parent)` غير المتزامنة. في Next.js 15 و16 يجب انتظار `await params` قبل جلب بيانات المقرر؛ وبفضل توحيد الطلبات (`Request Memoization`) إذا استدعت كل من `generateMetadata` والصفحة نفس دالة `getCourseBySlug(slug)` المعتمدة على `fetch` فسيُنفَّذ طلب الشبكة مرة واحدة فقط.",
          ],
          en: [
            "In the root `app/layout.tsx`, define shared defaults including `metadataBase` and `title: { default, template }`. Child pages then supply only a concise title string, automatically expanding to `Data Fetching | Sanad Academy`. Declaring `alternates.languages` informs search engines about Arabic and English equivalents.",
            "Dynamic routes such as `app/courses/[slug]/page.tsx` export an async `generateMetadata({ params }, parent)` function. In Next.js 15 and 16, always `await params` before querying the course. Because React deduplicates identical `GET` `fetch` calls within a single render pass, calling `getCourseBySlug(slug)` in both `generateMetadata` and `Page` executes only one upstream request.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// apps/web/src/app/layout.tsx (Static root metadata)
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://sanad.academy"),
  title: {
    default: "Sanad Academy | منصة سند التعليمية",
    template: "%s | Sanad Academy",
  },
  description: "Interactive Arabic & English software engineering tracks.",
  openGraph: {
    type: "website",
    siteName: "Sanad Academy",
    locale: "ar_YE",
    alternateLocale: ["en_US"],
  },
};

// apps/web/src/app/courses/[slug]/page.tsx (Dynamic async metadata)
import type { Metadata, ResolvingMetadata } from "next";
import { getCourseBySlug } from "@/lib/courses-api";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  { params }: CoursePageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return {
      title: "Course Not Found",
      robots: { index: false, follow: false },
    };
  }

  const previousImages = (await parent).openGraph?.images ?? [];

  return {
    title: course.title,
    description: \`Learn \${course.title} (\${course.lessonCount} structured lessons).\`,
    alternates: {
      canonical: \`/courses/\${course.slug}\`,
      languages: {
        ar: \`/ar/courses/\${course.slug}\`,
        en: \`/en/courses/\${course.slug}\`,
      },
    },
    openGraph: {
      title: course.title,
      url: \`/courses/\${course.slug}\`,
      images: [
        {
          url: \`/og/courses/\${course.slug}.png\`,
          width: 1200,
          height: 630,
          alt: course.title,
        },
        ...previousImages,
      ],
    },
  };
}`,
          explanation: {
            ar: "يضبط `metadataBase` الأصل الأساسي لتحويل المسارات النسبية مثل `/og/courses/...` إلى روابط مطلقة، وتنتظر `generateMetadata` كلًا من `params` و`parent` مع تعطيل فهرسة الصفحات غير الموجودة بـ`robots: { index: false }`.",
            en: "`metadataBase` resolves relative canonical and Open Graph URLs into absolute links, while `generateMetadata` awaits `params` and `parent` and marks missing courses `noindex`.",
          },
          expectedOutput: `<title>Next.js App Router | Sanad Academy</title>
<link rel="canonical" href="https://sanad.academy/courses/nextjs-app-router" />
<link rel="alternate" hreflang="ar" href="https://sanad.academy/ar/courses/nextjs-app-router" />
<meta property="og:image" content="https://sanad.academy/og/courses/nextjs-app-router.png" />`,
        },
        table: {
          title: {
            ar: "مقارنة `metadata` الثابتة و`generateMetadata` الديناميكية",
            en: "Comparing static `metadata` vs dynamic `generateMetadata`",
          },
          headers: {
            ar: ["المعيار", "`export const metadata`", "`export async function generateMetadata`"],
            en: ["Criterion", "`export const metadata`", "`export async function generateMetadata`"],
          },
          rows: [
            {
              cellsAr: [
                "متى يُستخدم؟",
                "الصفحات والتخطيطات ذات العناوين والأوصاف الثابتة",
                "المسارات الديناميكية المعتمدة على `params` أو `searchParams` أو API",
              ],
              cellsEn: [
                "When to use",
                "Static layouts and pages with fixed SEO tags",
                "Dynamic routes depending on `params`, `searchParams`, or fetched data",
              ],
            },
            {
              cellsAr: [
                "أين يُسمح بتصديره؟",
                "مكوّنات الخادم فقط (`layout.tsx` / `page.tsx`)",
                "مكوّنات الخادم فقط (`layout.tsx` / `page.tsx`)",
              ],
              cellsEn: [
                "Allowed files",
                "Server Components only (`layout.tsx` / `page.tsx`)",
                "Server Components only (`layout.tsx` / `page.tsx`)",
              ],
            },
            {
              cellsAr: [
                "الجمع بينهما في نفس الملف",
                "غير مسموح (اختر أحدهما فقط)",
                "غير مسموح (اختر أحدهما فقط)",
              ],
              cellsEn: [
                "Coexistence in one file",
                "Disallowed — export one or the other",
                "Disallowed — export one or the other",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توليد `sitemap.ts` و`robots.ts` برمجيًا",
          en: "Programmatic `sitemap.ts` and `robots.ts`",
        },
        paragraphs: {
          ar: [
            "يُنتج ملف `app/sitemap.ts` مسار `/sitemap.xml` تلقائيًا بتنسيق XML قياسي متوافق مع محركات البحث. يمكنك جعل الدالة `async` لجلب قائمة الدورات المنشورة وإضافة `lastModified` والروابط البديلة متعددة اللغات (`alternates.languages`) لكل مسار.",
            "ويُنتج ملف `app/robots.ts` مسار `/robots.txt` المطبّع بـ`MetadataRoute.Robots` ليُشير إلى رابط خريطة الموقع ويمنع الزواحف النظامية من فهرسة صفحات لوحة التحكم الخاصة أو نقاط `/api/`. تذكّر دائمًا أن أي مهاجم يمكنه قراءة `robots.txt` وتجاهل قواعده؛ لذلك يجب حماية المسارات الخاصة بالمصادقة والتفويض على الخادم لا عبر `robots.ts`.",
          ],
          en: [
            "Placing `sitemap.ts` in `app/` automatically serves a standards-compliant `/sitemap.xml`. Making the default export `async` lets you include live published courses with `lastModified` timestamps and localized `alternates.languages` entries.",
            "`app/robots.ts` generates `/robots.txt` using `MetadataRoute.Robots`, advertising your sitemap URL and instructing well-behaved crawlers to skip `/dashboard/` and `/api/`. Because `robots.txt` is public and purely advisory, never treat it as a security control—always enforce server-side authentication and authorization on private routes.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/app/sitemap.ts
import type { MetadataRoute } from "next";

const SITE_URL = "https://sanad.academy";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          ar: \`\${SITE_URL}/ar\`,
          en: \`\${SITE_URL}/en\`,
        },
      },
    },
    {
      url: \`\${SITE_URL}/courses\`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  // Dynamic published course slugs (example list or fetched from API)
  const publishedSlugs = ["nextjs-app-router", "typescript-strict", "django-apis"];
  const courseEntries: MetadataRoute.Sitemap = publishedSlugs.map((slug) => ({
    url: \`\${SITE_URL}/courses/\${slug}\`,
    lastModified: new Date("2026-12-20"),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...courseEntries];
}

// apps/web/src/app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard/", "/api/", "/admin/"],
      },
    ],
    sitemap: "https://sanad.academy/sitemap.xml",
  };
}`,
          explanation: {
            ar: "يولّد Next.js ملفي `/sitemap.xml` و`/robots.txt` تلقائيًا مع فحص كامل لأنواع الحقول عبر `MetadataRoute`، ويوجّه الزواحف للروابط العامة المتاحة للفهرسة فقط.",
            en: "Next.js compiles `sitemap.ts` and `robots.ts` into `/sitemap.xml` and `/robots.txt` with full `MetadataRoute` type safety.",
          },
          expectedOutput: `GET /robots.txt ->
User-Agent: *
Allow: /
Disallow: /dashboard/
Disallow: /api/
Disallow: /admin/
Sitemap: https://sanad.academy/sitemap.xml`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "`robots.ts` لتنظيم الفهرسة وليس لحماية المسارات السرية",
            en: "`robots.ts` guides crawlers; it is not an access control mechanism",
          },
          body: {
            ar: "إدراج مسار في `disallow` لا يمنع الوصول إليه بل يُعلن عن اسمه علنًا في `/robots.txt`. احمِ مسارات `/dashboard` و`/admin` و`/api` دائمًا بفحوصات مصادقة وصلاحيات صارمة على الخادم.",
            en: "Listing a path under `disallow` does not block HTTP access—it publicly advertises the path in `/robots.txt`. Always enforce authentication and authorization server-side for `/dashboard`, `/admin`, and `/api`.",
          },
        },
      },
      {
        title: {
          ar: "تحسين الصور بـ`next/image` وتقييد `remotePatterns` ضد SSRF",
          en: "Optimizing LCP with `next/image` and locking down `remotePatterns` against SSRF",
        },
        paragraphs: {
          ar: [
            "يؤدي استخدام وسم `<img>` الخام مع صور عالية الدقة إلى إبطاء مؤشر **LCP** وإحداث قفزات بصرية مزعجة (**CLS**) عند غياب الأبعاد. يعالج مكوّن `Image` من `next/image` ذلك عبر التحويل التلقائي إلى `AVIF`/`WebP`، التحميل الكسول افتراضيًا للصور أسفل الطية، وحجز نسبة العرض إلى الارتفاع عبر `width`/`height` أو `fill` داخل حاوية نسبية (`position: relative`) مع خاصية `sizes` الدقيقة التي تُخبر المتصفح بالعرض الفعلي للصورة على كل شاشة.",
            "لصورة الغلاف الرئيسية الظاهرة فورًا فوق الطية (`Hero / LCP Image`) أضف الخاصية **`priority`** حتى لا تُؤخَّر بالتحميل الكسول ويُرسل المتصفح طلبها بأعلى أولوية. وللصور البعيدة، يفرض Next.js تعريف قائمة بيضاء صريحة في `images.remotePatterns` داخل `next.config.ts` تقتصر على البروتوكول الآمن `https` والنطاق الموثوق والمسار المحدد فقط.",
          ],
          en: [
            "Raw `<img>` elements delivering unresized assets hurt **LCP** and trigger **CLS** whenever dimensions are omitted. `next/image` automatically transcodes images into modern `AVIF`/`WebP`, lazy-loads below-the-fold images, reserves aspect ratio via `width`/`height` or `fill` inside a `relative` container, and relies on an accurate `sizes` attribute so browsers pick the smallest matching `srcset` candidate.",
            "Mark only the primary above-the-fold hero image with **`priority`** so it preloads immediately instead of waiting for lazy intersection. For external images, Next.js requires declaring an explicit `images.remotePatterns` allowlist in `next.config.ts` locked to `https`, trusted CDN hostnames, and narrow path prefixes.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// apps/web/next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Strict allowlist: exact HTTPS CDN host and scoped path prefix only
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanad.academy",
        port: "",
        pathname: "/courses/**",
      },
    ],
    // Keep SVG optimization disabled to prevent script execution inside SVGs
    dangerouslyAllowSVG: false,
  },
};

export default nextConfig;

// apps/web/src/components/course-hero.tsx
import Image from "next/image";

interface CourseHeroProps {
  title: string;
  coverUrl: string;
}

export function CourseHero({ title, coverUrl }: CourseHeroProps) {
  return (
    <section className="space-y-4">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
        <Image
          src={coverUrl}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 960px"
          className="object-cover"
        />
      </div>
      <h1 className="text-3xl font-bold">{title}</h1>
    </section>
  );
}`,
          explanation: {
            ar: "نُقيّد `remotePatterns` بنطاق `cdn.sanad.academy` وبروتوكول `https` ومسار `/courses/**` فقط، ونبقي `dangerouslyAllowSVG: false`، ونستخدم `fill` مع `aspect-[16/9]` و`priority` و`sizes` دقيقة لصورة LCP.",
            en: "`remotePatterns` permits only `https://cdn.sanad.academy/courses/**` with `dangerouslyAllowSVG: false`, while `CourseHero` reserves a `16:9` box (`CLS = 0`), sets `priority` for LCP, and provides responsive `sizes`.",
          },
          expectedOutput: `Optimized asset served: /_next/image?url=https%3A%2F%2Fcdn.sanad.academy%2Fcourses%2Fnextjs.jpg&w=1080&q=75
Format: image/avif · FetchPriority: high · CLS: 0.000`,
        },
        table: {
          title: {
            ar: "الخصائص الأساسية لمكوّن `next/image` وأثرها على Core Web Vitals",
            en: "Core `next/image` props and their Core Web Vitals impact",
          },
          headers: {
            ar: ["الخاصية", "الوظيفة", "الأثر على الأداء"],
            en: ["Prop", "Purpose", "Performance impact"],
          },
          rows: [
            {
              cellsAr: [
                "`width` & `height`",
                "تحديد الأبعاد الأصلية للصورة لحجز المساحة مسبقًا",
                "يمنع إزاحة التخطيط (`CLS = 0`)",
              ],
              cellsEn: [
                "`width` & `height`",
                "Declares intrinsic dimensions to reserve layout space",
                "Prevents layout shift (`CLS = 0`)",
              ],
            },
            {
              cellsAr: [
                "`fill` + `sizes`",
                "ملء حاوية نسبية الأبعاد مع إعلام المتصفح بالعرض المتجاوب",
                "يمنع تنزيل صور أضخم من حجم البطاقة الفعلي",
              ],
              cellsEn: [
                "`fill` + `sizes`",
                "Fills a `relative` parent while guiding responsive `srcset` selection",
                "Prevents downloading oversized images on mobile/cards",
              ],
            },
            {
              cellsAr: [
                "`priority`",
                "تعطيل التحميل الكسول وإضافة تلميح تحميل مبكر لصورة الغلاف",
                "يُحسّن مؤشر `LCP` بشكل مباشر (تُستخدم لصورة الغلاف فقط)",
              ],
              cellsEn: [
                "`priority`",
                "Disables lazy loading and preloads the above-the-fold hero image",
                "Directly improves `LCP` (use only for the primary hero image)",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: قيّد `images.remotePatterns` بصرامة لمنع SSRF وإساءة استغلال محوّل الصور",
            en: "Security: Lock down `images.remotePatterns` against SSRF and Image Optimizer abuse",
          },
          body: {
            ar: "يعمل المسار الداخلي `/_next/image` كوكيل خادمي يجلب الصورة البعيدة ويعالجها. كتابة `hostname: \"**\"` أو تمرير روابط يكتبها المستخدم مباشرةً دون قائمة بيضاء صارمة يفتح باب هجمات **تزوير الطلبات من جانب الخادم (`SSRF`)** للوصول إلى عناوين الشبكة الداخلية أو بيانات السحابة (`169.254.169.254`)، كما يسمح للمهاجمين باستغلال خادمك كمحوّل صور مفتوح لاستنزاف المعالج والفاتورة (`DoS`). حدّد دومًا `protocol: \"https\"` واسم النطاق الدقيق وبادئة `pathname` الضيقة، وأبقِ `dangerouslyAllowSVG: false`.",
            en: "The built-in `/_next/image` endpoint acts as a server-side fetch-and-resize proxy. Allowing wildcards like `hostname: \"**\"` or unvalidated user-supplied URLs exposes your server to **Server-Side Request Forgery (SSRF)** against internal networks or cloud metadata endpoints (`169.254.169.254`), and lets attackers abuse your server for unbounded image-resizing DoS/cost amplification. Always pin `protocol: \"https\"`, exact hostnames, narrow `pathname` prefixes, and keep `dangerouslyAllowSVG: false`.",
          },
        },
      },
      {
        title: {
          ar: "الخطوط ذاتية الاستضافة بدون إزاحة بصرية (`Zero CLS`) عبر `next/font/google`",
          en: "Zero-CLS bilingual typography with `next/font/google`",
        },
        paragraphs: {
          ar: [
            "في التطبيقات ثنائية اللغة (عربي RTL وإنجليزي LTR)، يُعدّ تحميل خط عربي متقن مثل `Cairo` إلى جانب خط لاتيني مثل `Inter` من أهم عناصر جودة القراءة. عند استخدام `next/font/google`، يُنزّل Next.js ملفات الخطوط وقت البناء ويُضمّنها في أصول التطبيق نفسه، فلا يُرسل المتصفح أي طلب إلى خوادم Google أثناء تصفح المستخدم، ما يُلغي زمن الاتصال الخارجي ويحمي خصوصية المستخدمين.",
            "لربط الخطوط مع Tailwind CSS بأناقة، نمرّر خاصية `variable` لكل خط (`--font-cairo` و`--font-inter`) ونضيف كلا المتغيّرين إلى وسم `<html>` في التخطيط الجذري، ثم نُشير إليهما في إعدادات الخطوط في CSS. وبتفعيل `display: \"swap\"` مع آلية مطابقة الأبعاد التلقائية (`adjustFontFallback: true` افتراضيًا)، يظهر النص فورًا دون إخفاء ودون أي قفزة في ارتفاع السطور (`Zero CLS`).",
          ],
          en: [
            "Bilingual applications supporting both Arabic (`RTL`) and English (`LTR`) require crisp typography for each script—such as `Cairo` for Arabic and `Inter` for Latin. With `next/font/google`, Next.js downloads the font files at build time and self-hosts them alongside your static assets, eliminating third-party network round-trips and protecting user privacy.",
            "To integrate seamlessly with Tailwind CSS, assign each font a CSS custom property (`variable: \"--font-cairo\"` and `variable: \"--font-inter\"`), attach both `.variable` classes to `<html>` in the root layout, and reference them in your CSS font stacks. Combined with `display: \"swap\"` and automatic fallback metric adjustment, text renders immediately with **zero CLS**.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// apps/web/src/app/fonts.ts
import { Cairo, Inter } from "next/font/google";

export const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-cairo",
});

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// apps/web/src/app/layout.tsx
import type { ReactNode } from "react";
import { cairo, inter } from "./fonts";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={\`\${cairo.variable} \${inter.variable}\`}
    >
      <body className="font-sans antialiased bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}

/* apps/web/src/app/globals.css (Tailwind v4 @theme integration)
@theme inline {
  --font-sans: var(--font-cairo), var(--font-inter), system-ui, sans-serif;
}
*/`,
          explanation: {
            ar: "نعرّف `Cairo` بمجموعتي `arabic` و`latin` و`Inter` بمجموعة `latin` كمتغيرات CSS، ثم نرفقهما بوسم `<html>` ليعملا في RTL وLTR دون أي طلب خارجي وقت التشغيل ودون إزاحة بصرية.",
            en: "`Cairo` (Arabic + Latin) and `Inter` (Latin) are loaded as build-time self-hosted CSS variables on `<html>`, delivering instant bilingual typography in both RTL and LTR layouts with zero CLS.",
          },
          expectedOutput: `Build output: Self-hosted woff2 subsets emitted under /_next/static/media/
Runtime requests to fonts.googleapis.com: 0
Font-induced Cumulative Layout Shift (CLS): 0.000`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "عرّف الخطوط في ملف مخصّص (`fonts.ts`) ولا تنشئها داخل مكوّن يُعاد استدعاؤه",
            en: "Instantiate fonts once in a shared module (`fonts.ts`)",
          },
          body: {
            ar: "يجب استدعاء دوال `next/font/google` على المستوى الأعلى للملف (`module scope`) مرةً واحدة فقط حتى يلتقطها مصرّف Next.js وقت البناء. وضعها في ملف `src/app/fonts.ts` يمنع تكرار تنزيل نفس الخط عبر عدة تخطيطات.",
            en: "`next/font/google` loaders must be invoked at module scope so Next.js can statically analyze and self-host them at build time. Centralizing them in `src/app/fonts.ts` ensures each font is loaded once and reused cleanly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إهمال `sizes` مع `<Image fill />` أو وضع `priority` على كل الصور",
          en: "Omitting `sizes` on `<Image fill />` or putting `priority` on every image",
        },
        body: {
          ar: "عند استخدام `fill` دون تحديد `sizes` يفترض المتصفح أن عرض الصورة `100vw` فيُحمّل نسخة ضخمة حتى لبطاقة صغيرة بعرض 300px! وبالمثل، وضع `priority` على 12 بطاقة في الشبكة يُلغي فائدة الأولوية ويُنافس صورة LCP الحقيقية على عرض النطاق.",
          en: "Without `sizes`, a `fill` image defaults to `100vw`, causing browsers to download desktop-sized images for tiny 300px cards. Similarly, applying `priority` to a grid of 12 thumbnails saturates bandwidth and degrades LCP instead of improving it.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استخدام البدل العام `hostname: \"**\"` في `images.remotePatterns`",
          en: "Using wildcard `hostname: \"**\"` in `images.remotePatterns`",
        },
        body: {
          ar: "قد يبدو السماح لكل النطاقات عبر `\"**\"` حلًا سريعًا لخطأ النطاق غير المصرح به، لكنه يحوّل خادم Next.js إلى وكيل مفتوح معرّض لهجمات SSRF واستهلاك المعالج والشبكة على حسابك. أضف فقط النطاقات المملوكة لك أو شبكات CDN الموثوقة مع `pathname` محدد.",
          en: "Using `hostname: \"**\"` to silence unconfigured-host errors turns `/_next/image` into an open server-side proxy vulnerable to SSRF and compute/bandwidth exhaustion. Allowlist only owned or trusted CDN hostnames and narrow path prefixes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "كتابة `generateMetadata` ثنائية اللغة لمسار درس ديناميكي",
          en: "Author bilingual `generateMetadata` for a dynamic lesson route",
        },
        prompt: {
          ar: "أنشئ دالة `generateMetadata` لصفحة `[locale]/courses/[slug]` تنتظر `params`، وتجلب بيانات المقرر عبر دالة مساعدة، وتُعيد عنوانًا ووصفًا مناسبين للغة (`ar` أو `en`) مع روابط `canonical` و`alternates.languages` ووسوم `openGraph`.",
          en: "Write an async `generateMetadata` for `[locale]/courses/[slug]` that awaits `params`, fetches course metadata, and returns localized title/description, `canonical`, `alternates.languages`, and `openGraph` metadata.",
        },
        requirements: {
          ar: [
            "انتظار `await params` واستخراج `{ locale, slug }` بأنواع TypeScript صارمة.",
            "إرجاع `robots: { index: false, follow: false }` عند عدم العثور على المقرر.",
            "تحديد `alternates.languages` لكل من `ar` و`en` وإعداد صورة Open Graph بأبعاد `1200x630`.",
          ],
          en: [
            "Await `params` with strict TypeScript types (`Promise<{ locale: \"ar\" | \"en\"; slug: string }>`).",
            "Return `robots: { index: false, follow: false }` when the course does not exist.",
            "Include both `ar` and `en` entries in `alternates.languages` and a `1200x630` Open Graph image.",
          ],
        },
        hint: {
          ar: "تأكد من تهيئة `metadataBase` في التخطيط الجذري حتى يحوّل Next.js المسارات النسبية داخل `alternates` و`openGraph.images` إلى روابط مطلقة صالحة.",
          en: "Ensure `metadataBase` is configured in the root layout so relative paths in `alternates` and `openGraph.images` resolve to absolute URLs.",
        },
        solution: {
          language: "tsx",
          code: `import type { Metadata } from "next";

interface BilingualCourse {
  slug: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
}

async function fetchBilingualCourse(slug: string): Promise<BilingualCourse | null> {
  const baseUrl = process.env.API_INTERNAL_URL ?? "https://api.internal.example";
  const res = await fetch(\`\${baseUrl}/v1/courses/\${encodeURIComponent(slug)}\`, {
    next: { revalidate: 300, tags: [\`course:\${slug}\`] },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch course metadata");
  return (await res.json()) as BilingualCourse;
}

interface PageProps {
  params: Promise<{ locale: "ar" | "en"; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const course = await fetchBilingualCourse(slug);

  if (!course) {
    return {
      title: locale === "ar" ? "الدورة غير موجودة" : "Course Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = locale === "ar" ? course.titleAr : course.titleEn;
  const description = locale === "ar" ? course.summaryAr : course.summaryEn;

  return {
    title,
    description,
    alternates: {
      canonical: \`/\${locale}/courses/\${course.slug}\`,
      languages: {
        ar: \`/ar/courses/\${course.slug}\`,
        en: \`/en/courses/\${course.slug}\`,
      },
    },
    openGraph: {
      title,
      description,
      locale: locale === "ar" ? "ar_YE" : "en_US",
      images: [
        {
          url: \`/og/\${locale}/courses/\${course.slug}.png\`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}`,
          explanation: {
            ar: "نختار العنوان والوصف ولغة Open Graph وفق قيمة `locale` بعد انتظار `params`، ونوفّر روابط `hreflang` ثنائية اللغة لمنع تضارب الفهرسة.",
            en: "Title, description, and Open Graph locale adapt to the awaited `locale` param while `alternates.languages` links the Arabic and English canonicals cleanly.",
          },
        },
      },
      {
        title: {
          ar: "تأمين `images.remotePatterns` وبناء بطاقة مقرر متجاوبة بـ`next/image`",
          en: "Harden `images.remotePatterns` and build a responsive `CourseCover` with `next/image`",
        },
        prompt: {
          ar: "اضبط `next.config.ts` للسماح فقط بالصور المستضافة على `https://assets.sanad.academy/media/**`، ثم اكتب مكوّن `CourseCover` يستقبل `src` و`alt` و`isHero?: boolean` ويعرض الصورة بنسبة `16:9` دون إزاحة تخطيط.",
          en: "Configure `next.config.ts` to allowlist only `https://assets.sanad.academy/media/**`, then build a `CourseCover` component accepting `src`, `alt`, and `isHero?: boolean` that renders a zero-CLS `16:9` cover.",
        },
        requirements: {
          ar: [
            "ضبط `protocol: \"https\"` و`hostname: \"assets.sanad.academy\"` و`pathname: \"/media/**\"` و`dangerouslyAllowSVG: false`.",
            "استخدام `<Image fill />` داخل حاوية `relative aspect-[16/9]` مع `sizes` دقيقة للبطاقة مقابل صورة الغلاف.",
            "تمرير `priority={isHero}` بحيث تقتصر الأولوية العالية على صورة الغلاف الرئيسية فقط.",
          ],
          en: [
            "Pin `protocol: \"https\"`, `hostname: \"assets.sanad.academy\"`, `pathname: \"/media/**\"`, and `dangerouslyAllowSVG: false`.",
            "Render `<Image fill />` inside a `relative aspect-[16/9]` container with accurate `sizes`.",
            "Pass `priority={Boolean(isHero)}` so only above-the-fold hero images preload.",
          ],
        },
        hint: {
          ar: "اختصر قيمة `sizes` للبطاقات الشبكية إلى `(max-width: 768px) 100vw, 33vw` بينما تكون لصورة الغلاف `(max-width: 1024px) 100vw, 960px`.",
          en: "Use smaller `sizes` for grid cards (`(max-width: 768px) 100vw, 33vw`) and a wider value for hero banners (`(max-width: 1024px) 100vw, 960px`).",
        },
        solution: {
          language: "tsx",
          code: `// apps/web/next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.sanad.academy",
        port: "",
        pathname: "/media/**",
      },
    ],
    dangerouslyAllowSVG: false,
  },
};

export default nextConfig;

// apps/web/src/components/course-cover.tsx
import Image from "next/image";

interface CourseCoverProps {
  src: string;
  alt: string;
  isHero?: boolean;
}

export function CourseCover({ src, alt, isHero = false }: CourseCoverProps) {
  const sizes = isHero
    ? "(max-width: 1024px) 100vw, 960px"
    : "(max-width: 768px) 100vw, 33vw";

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-slate-100">
      <Image
        src={src}
        alt={alt}
        fill
        priority={isHero}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}`,
          explanation: {
            ar: "نغلق نطاق الصور المسموح به بـ`remotePatterns` محدد بدقة، ونضبط `sizes` و`priority` ديناميكيًا وفق كون الصورة غلافًا رئيسيًا أم بطاقةً داخل شبكة.",
            en: "The allowlist locks down remote image proxying to one HTTPS host and path prefix, while `CourseCover` adapts `sizes` and `priority` cleanly between hero and grid usage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `export const metadata` للتخطيطات والصفحات الثابتة، و`export async function generateMetadata` (مع `await params`) للمسارات الديناميكية.",
      "اضبط `metadataBase` و`alternates.languages` في التخطيطات والصفحات لضمان روابط canonical وOpen Graph وhreflang سليمة.",
      "استعمل `app/sitemap.ts` و`app/robots.ts` لتنظيم فهرسة محركات البحث، وتذكّر أن `robots.txt` ليس آلية حماية أمنية.",
      "اعتمد `next/image` مع `sizes` دقيقة و`priority` لصورة LCP فقط، وقيّد `images.remotePatterns` بقائمة بيضاء صارمة ضد SSRF.",
      "حمّل الخطوط العربية واللاتينية عبر `next/font/google` ومتغيرات CSS لاستضافتها محليًا وقت البناء وتحقيق `Zero CLS`.",
    ],
    takeawaysEn: [
      "Use static `export const metadata` for fixed routes and async `generateMetadata` (awaiting `params`) for dynamic routes.",
      "Configure `metadataBase` and `alternates.languages` so canonical URLs, Open Graph images, and multilingual `hreflang` links resolve accurately.",
      "Generate `app/sitemap.ts` and `app/robots.ts` programmatically, remembering `robots.txt` is advisory rather than a security control.",
      "Use `next/image` with accurate `sizes`, reserve `priority` for the single LCP hero image, and enforce a strict `images.remotePatterns` allowlist against SSRF.",
      "Load Arabic and Latin fonts with `next/font/google` and CSS variables for build-time self-hosting and zero CLS.",
    ],
    glossary: [
      {
        term: "Metadata API",
        definition: {
          ar: "واجهة مطبّعة في Next.js App Router لتعريف وسوم `<head>` وOpen Graph و`canonical` عبر كائن `metadata` أو دالة `generateMetadata`.",
          en: "Next.js App Router's type-safe API for declaring `<head>`, Open Graph, and canonical metadata via `metadata` or `generateMetadata`.",
        },
      },
      {
        term: "metadataBase",
        definition: {
          ar: "عنوان الأصل الأساسي (`URL`) الذي يستخدمه Next.js لتحويل المسارات النسبية للصور والروابط الوصفية إلى عناوين مطلقة.",
          en: "The base `URL` Next.js uses to resolve relative Open Graph image paths and canonical links into absolute URLs.",
        },
      },
      {
        term: "Largest Contentful Paint (LCP)",
        definition: {
          ar: "مقياس أساسي من Core Web Vitals يقيس زمن ظهور أكبر عنصر مرئي (غالبًا صورة الغلاف أو العنوان الرئيسي) داخل نطاق الرؤية الأولي.",
          en: "A Core Web Vitals metric measuring how quickly the largest above-the-fold visual element finishes rendering.",
        },
      },
      {
        term: "Cumulative Layout Shift (CLS)",
        definition: {
          ar: "مقياس يقيس مقدار القفز البصري غير المتوقع للعناصر أثناء تحميل الصفحة نتيجة الصور غير محددة الأبعاد أو تبدّل الخطوط.",
          en: "A Core Web Vitals metric quantifying unexpected visual layout movement caused by unsized media or late-swapping web fonts.",
        },
      },
      {
        term: "remotePatterns Allowlist",
        definition: {
          ar: "قائمة بيضاء صارمة في `next.config.ts` تحدد البروتوكول والنطاق والمسار المسموح لمحوّل صور Next.js بجلبها، لمنع SSRF وإساءة الاستخدام.",
          en: "A strict allowlist in `next.config.ts` constraining which protocols, hosts, and paths `/_next/image` may fetch, preventing SSRF and optimizer abuse.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// apps/web/src/app/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cairo, Inter } from "next/font/google";
import Image from "next/image";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-cairo",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sanad.academy"),
  title: {
    default: "Sanad Academy",
    template: "%s | Sanad Academy",
  },
  description: "Bilingual software engineering curriculum in Arabic and English.",
  alternates: {
    canonical: "/",
    languages: { ar: "/ar", en: "/en" },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={\`\${cairo.variable} \${inter.variable}\`}>
      <body className="font-sans antialiased">
        <header className="mx-auto flex max-w-5xl items-center gap-3 p-4">
          <Image
            src="/logo.png"
            alt="Sanad Academy"
            width={36}
            height={36}
            priority
          />
          <span className="text-lg font-bold">Sanad Academy</span>
        </header>
        {children}
      </body>
    </html>
  );
}`,
    quiz: [
      {
        questionAr:
          "في Next.js 15 و16، ما الخطوة الصحيحة عند كتابة `generateMetadata` لمسار ديناميكي `app/courses/[slug]/page.tsx`؟",
        questionEn:
          "In Next.js 15 and 16, what is required when authoring `generateMetadata` for a dynamic route `app/courses/[slug]/page.tsx`?",
        optionsAr: [
          "قراءة `params.slug` مباشرةً بشكل متزامن لأن `generateMetadata` لا تدعم `async`.",
          "انتظار `await params` داخل `export async function generateMetadata` قبل قراءة `slug`.",
          "تصدير كلٍّ من `export const metadata` و`export async function generateMetadata` معًا في نفس الملف.",
          "وضع `generateMetadata` داخل مكوّن عميل يحمل `\"use client\"`.",
        ],
        optionsEn: [
          "Read `params.slug` synchronously because `generateMetadata` cannot be `async`.",
          "Await `params` inside `export async function generateMetadata` before reading `slug`.",
          "Export both static `metadata` and `generateMetadata` in the same file.",
          "Place `generateMetadata` inside a `\"use client\"` component.",
        ],
        answer: 1,
        explanationAr:
          "في Next.js 15 و16 أصبحت `params` كائن `Promise` يجب انتظاره (`await params`)، وتُعرَّف `generateMetadata` حصريًا داخل مكوّنات الخادم دون الجمع بينها وبين كائن `metadata` الثابت في نفس الملف.",
        explanationEn:
          "In Next.js 15 and 16, `params` is a `Promise` that must be awaited inside a Server Component `generateMetadata` function, which cannot coexist with a static `metadata` export in the same file.",
      },
      {
        questionAr:
          "لماذا يُعدّ تقييد `images.remotePatterns` بنطاقات ومسارات محددة بدل `hostname: \"**\"` إجراءً أمنيًا ضروريًا؟",
        questionEn:
          "Why is restricting `images.remotePatterns` to specific hosts and path prefixes instead of `hostname: \"**\"` a critical security requirement?",
        optionsAr: [
          "لأن Next.js لا يدعم صيغة WebP إلا مع نطاق واحد فقط.",
          "لمنع استغلال `/_next/image` في هجمات SSRF ضد الشبكة الداخلية ومنع استنزاف موارد الخادم كمحوّل صور مفتوح.",
          "لأن `hostname: \"**\"` يعطّل عمل `next/font/google`.",
          "لزيادة سرعة ترجمة TypeScript فقط.",
        ],
        optionsEn: [
          "Because Next.js only converts images to WebP for a single domain.",
          "To prevent `/_next/image` from being exploited for SSRF against internal targets or abused as an open image-resizing proxy (DoS).",
          "Because `hostname: \"**\"` disables `next/font/google`.",
          "Solely to speed up TypeScript compilation.",
        ],
        answer: 1,
        explanationAr:
          "نقطة `/_next/image` تجلب الصور من جانب الخادم وتعيد تحجيمها؛ فتحها لكل النطاقات يعرّض البنية الداخلية لهجمات SSRF واستهلاك المعالج والتكلفة.",
        explanationEn:
          "`/_next/image` fetches and transforms images server-side; an open wildcard allows SSRF probes against internal addresses and resource/cost exhaustion attacks.",
      },
      {
        questionAr:
          "كيف يحقّق `next/font/google` أداءً عاليًا مع `Zero CLS` وحمايةً لخصوصية المستخدمين؟",
        questionEn:
          "How does `next/font/google` achieve high performance, zero CLS, and improved user privacy?",
        optionsAr: [
          "يحقن وسم `<link href=\"https://fonts.googleapis.com/...\">` في المتصفح عند كل تنقل.",
          "يُنزّل ملفات الخطوط وقت البناء ويستضيفها ذاتيًا من نفس النطاق مع حساب خصائص الخط الاحتياطي المطابق للأبعاد تلقائيًا.",
          "يحوّل جميع النصوص في الصفحة إلى صور PNG.",
          "يحمّل الخطوط داخل `useEffect` بعد اكتمال تصيير الصفحة.",
        ],
        optionsEn: [
          "It injects a runtime `<link href=\"https://fonts.googleapis.com/...\">` tag on every navigation.",
          "It downloads font files at build time, self-hosts them from the same origin, and computes metric-matched fallback overrides automatically.",
          "It rasterizes all page text into PNG images.",
          "It loads fonts inside `useEffect` after hydration completes.",
        ],
        answer: 1,
        explanationAr:
          "يستضيف Next.js الخطوط محليًا وقت البناء فلا يرسل المتصفح طلبات لخوادم Google، ويضبط `size-adjust` تلقائيًا لمنع قفز التخطيط (`CLS`).",
        explanationEn:
          "Next.js self-hosts the font files at build time (zero runtime requests to Google) and automatically generates metric-matched fallback CSS to prevent layout shifts.",
      },
      {
        questionAr:
          "ما الاستخدام الصحيح لخاصية `priority` في مكوّن `next/image` على صفحة تحتوي صورة غلاف رئيسية و10 بطاقات دورات أسفلها؟",
        questionEn:
          "How should the `priority` prop on `next/image` be applied on a page with one above-the-fold hero banner and 10 course cards below it?",
        optionsAr: [
          "إضافة `priority` لجميع الصور الـ11 حتى تُحمّل كلها دفعة واحدة.",
          "إضافة `priority` لصورة الغلاف الرئيسية فوق الطية فقط (عنصر LCP)، وترك بطاقات الدورات السفلية بالتحميل الكسول الافتراضي.",
          "عدم استخدام `priority` أبدًا لأن التحميل الكسول أفضل دائمًا لصورة الغلاف.",
          "استخدام `priority` فقط للصور التي تستخدم صيغة SVG.",
        ],
        optionsEn: [
          "Add `priority` to all 11 images so everything downloads at once.",
          "Add `priority` only to the above-the-fold hero image (the LCP element) and leave below-the-fold cards lazy-loaded.",
          "Never use `priority` because lazy loading always speeds up hero banners.",
          "Use `priority` only on SVG icons.",
        ],
        answer: 1,
        explanationAr:
          "تخصيص `priority` لصورة LCP الرئيسية فوق الطية يسرّع رسمها الأولي دون منافسة على النطاق الترددي من الصور الموجودة أسفل الشاشة.",
        explanationEn:
          "Reserving `priority` for the single above-the-fold LCP hero image accelerates initial paint without letting below-the-fold thumbnails compete for bandwidth.",
      },
    ],
  },
  {
    slug: "nextjs-route-handlers-rest",
    titleAr: "معالجات المسارات `Route Handlers` وبناء نقاط API",
    titleEn: "Route Handlers (`route.ts`) and secure HTTP endpoints",
    summaryAr:
      "بناء نقاط API احترافية وآمنة داخل Next.js 15/16 App Router عبر ملفات `route.ts`: معالجة أفعال HTTP (`GET`/`POST`/`PUT`/`DELETE`) باستخدام `NextRequest` و`NextResponse`، انتظار `params` و`cookies()` و`headers()` غير المتزامنة، التحقق الصارم من أجسام JSON على الخادم، الحماية من CSRF عبر فحص `Origin`/`Host`، وإرجاع استجابات أخطاء مهيكلة دون أي تسريب لتفاصيل داخلية.",
    summaryEn:
      "Building production-grade, secure HTTP endpoints in Next.js 15/16 App Router with `route.ts`: handling `GET`/`POST`/`PUT`/`DELETE` via `NextRequest` and `NextResponse`, awaiting async `params`, `cookies()`, and `headers()`, strict server-side JSON body validation, CSRF and `Origin` verification, and structured error envelopes without leaking internal details.",
    duration: "110 دقيقة",
    source: "https://nextjs.org/docs/app/getting-started/route-handlers",
    prerequisitesAr: [
      "إتقان بروتوكول HTTP (الأفعال `GET`/`POST`/`PUT`/`DELETE`، رموز الحالة، الرؤوس، والكوكيز).",
      "فهم التوجيه المبني على الملفات في Next.js App Router والأنواع الصارمة وحراس الأنواع (`Type Guards`) في TypeScript.",
    ],
    prerequisitesEn: [
      "Solid grasp of HTTP semantics (`GET`/`POST`/`PUT`/`DELETE`, status codes, headers, and cookies).",
      "Familiarity with Next.js App Router file-based routing and strict TypeScript type guards.",
    ],
    objectivesAr: [
      "تنظيم نقاط API في App Router باستخدام `app/api/.../route.ts` ودعم أفعال HTTP القياسية مع احترام قاعدة عدم التعارض مع `page.tsx`.",
      "استخدام `NextRequest` و`NextResponse` وانتظار `context.params` و`cookies()` و`headers()` وفق معيار Next.js 15/16.",
      "تنفيذ تحقق صارم لأجسام JSON على الخادم (التحقق من `Content-Type`، حماية `request.json()`، تقييد الحجم، واستخراج الحقول المصرح بها فقط).",
      "تطبيق دفاع متكامل ضد هجمات `CSRF` لنقاط التعديل المعتمدة على الكوكيز عبر التحقق من `Origin`/`Host` وخصائص الكوكيز الآمنة (`HttpOnly`, `Secure`, `SameSite`).",
      "تصميم استجابات أخطاء JSON مهيكلة وموحّدة مع رموز حالة HTTP دقيقة ومنع تسريب تتبّع المكدس (`Stack Traces`) أو أخطاء قاعدة البيانات أو الأسرار.",
    ],
    objectivesEn: [
      "Structure App Router API endpoints with `app/api/.../route.ts`, supporting standard HTTP verbs while avoiding `page.tsx` route conflicts.",
      "Use `NextRequest` and `NextResponse` alongside awaited `context.params`, `cookies()`, and `headers()` in Next.js 15/16.",
      "Implement strict server-side JSON body validation (`Content-Type` checks, guarded `request.json()` parsing, size bounds, and allowlisted field extraction).",
      "Defend cookie-authenticated mutation endpoints against CSRF using `Origin`/`Host` verification and hardened cookie flags (`HttpOnly`, `Secure`, `SameSite`).",
      "Return consistent structured JSON error envelopes with accurate HTTP status codes while never leaking stack traces, database errors, or secrets.",
    ],
    explanationAr: [
      "تُتيح **معالجات المسارات (`Route Handlers`)** في Next.js App Router بناء نقاط نهاية HTTP قياسية مباشرةً داخل شجرة `app/` عبر إنشاء ملف باسم **`route.ts`** (عادةً تحت `app/api/...`) يصدّر دوالًا مسمّاة بأفعال HTTP القياسية: `GET` و`POST` و`PUT` و`PATCH` و`DELETE` و`HEAD` و`OPTIONS`. وتُبنى هذه المعالجات على معيار Web Fetch API (`Request` و`Response`) مع إضافات مريحة عبر **`NextRequest`** و**`NextResponse`**. ومن القواعد البنيوية المهمة أنه لا يجوز وجود `route.ts` و`page.tsx` في نفس مجلد المسار لأن كليهما يستجيب لنفس عنوان URL.",
      "في **Next.js 15 و16** شهدت معالجات المسارات تغييرين محوريين يجب الانتباه لهما دائمًا: أولًا، لم تعد معالجات `GET` مخزّنةً مؤقتًا تلقائيًا (`uncached by default`)، ولا تُخزّن ثابتًا إلا إذا أضفت صراحةً `export const dynamic = \"force-static\"` لمسار عام ثابت. ثانيًا، أصبحت كل من `context.params` في المسارات الديناميكية (`app/api/courses/[slug]/route.ts`) ودالتي **`cookies()`** و**`headers()`** من `next/headers` دوالًا **غير متزامنة (`async`)** يجب انتظارها باستخدام `await`.",
      "على مستوى الهندسة الدفاعية، يُعامل الخادم كل ما يصل من العميل — سواء في جسم JSON أو معاملات الاستعلام أو الرؤوس — كمدخل **غير موثوق بالكامل**. لا يكفي أبدًا كتابة `const body = (await request.json()) as CreateCourseDto` لأن تحويلات TypeScript تختفي تمامًا وقت التشغيل! بدلًا من ذلك يجب التحقق من `Content-Type: application/json`، إحاطة `request.json()` بكتلة `try/catch` لالتقاط JSON المعطوب وإرجاع `400`، فحص حجم الحمولة، والتحقق من كل حقل ونوعه وطوله وقيمه المسموح بها وفق قائمة بيضاء صارمة تمنع ثغرة **الإسناد الجماعي (`Mass Assignment`)**.",
      "أخيرًا، تفرض نقاط API الإنتاجية طبقتين إضافيتين غير قابلتين للتفاوض: الأولى هي **الحماية من تزوير الطلبات عبر المواقع (`CSRF`)** لكل عملية تعديل حالة (`POST`/`PUT`/`PATCH`/`DELETE`) تعتمد على كوكيز المصادقة عبر التحقق من تطابق ترويسة `Origin` (و`Sec-Fetch-Site`) مع أصل التطبيق المسموح به إلى جانب كوكيز `HttpOnly; Secure; SameSite=Lax`. والثانية هي **استجابات الأخطاء المهيكلة الخالية من التسريب**: إرجاع غلاف JSON موحّد مثل `{ error: { code, message, requestId } }` برمز حالة HTTP دقيق مع تسجيل التفاصيل التقنية داخليًا فقط دون كلمات مرور أو رموز جلسة ودون كشف أي `stack` أو رسالة SQL للعميل.",
    ],
    explanationEn: [
      "**Route Handlers** in the Next.js App Router let you build standard HTTP endpoints inside `app/` via **`route.ts`** files (commonly under `app/api/...`) that export named HTTP verb functions: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, and `OPTIONS`. They build directly on Web `Request`/`Response` primitives enhanced by **`NextRequest`** and **`NextResponse`**. One strict routing rule applies: a `route.ts` and a `page.tsx` cannot coexist in the same route segment because both match the same URL.",
      "Two critical **Next.js 15 and 16** conventions govern every Route Handler. First, `GET` Route Handlers are **uncached by default**—they only become statically cached if you explicitly opt in with `export const dynamic = \"force-static\"` for public static endpoints. Second, dynamic `context.params` as well as **`cookies()`** and **`headers()`** from `next/headers` are **asynchronous APIs** that must be awaited (`await`).",
      "From a defensive engineering perspective, every incoming JSON body, query string, path parameter, and header is **untrusted input**. Writing `const body = (await request.json()) as CreateCourseDto` provides zero runtime protection because TypeScript assertions vanish after compilation. Always verify `Content-Type: application/json`, guard `request.json()` in `try/catch` (returning `400` on malformed JSON), bound payload sizes, and validate every field against a strict server-side schema/allowlist to prevent type confusion and **Mass Assignment**.",
      "Production endpoints enforce two final non-negotiable security controls. First, protect cookie-authenticated state-changing verbs (`POST`/`PUT`/`PATCH`/`DELETE`) against **CSRF** by verifying the `Origin` (and `Sec-Fetch-Site`) headers against your allowed origin alongside `HttpOnly; Secure; SameSite=Lax` cookies. Second, emit **structured, leak-free error envelopes** (`{ error: { code, message, requestId } }`) with precise HTTP status codes—logging technical diagnostics internally (never secrets or tokens) while never exposing stack traces or database errors to clients.",
    ],
    sections: [
      {
        title: {
          ar: "بناء نقاط `GET` و`DELETE` باستخدام `NextRequest` و`NextResponse` و`params` غير المتزامنة",
          en: "Building `GET` and `DELETE` endpoints with `NextRequest`, `NextResponse`, and async `params`",
        },
        paragraphs: {
          ar: [
            "يوفّر كائن `NextRequest` خاصية `request.nextUrl.searchParams` لقراءة معاملات الاستعلام مثل التصفية والترقيم بسهولة وأمان، بينما تُبسّط `NextResponse.json(body, { status, headers })` تسلسل JSON وتعيين رمز الحالة والرؤوس. احرص دائمًا على تحديد حدود دنيا وعليا لمعاملات الترقيم (مثل `limit` بين 1 و50) حتى لا يستطيع عميل طلب مليون سجل في استعلام واحد.",
            "في المسارات الديناميكية مثل `app/api/courses/[slug]/route.ts` يستقبل المعالج معاملًا ثانيًا `context` يحتوي على `params: Promise<{ slug: string }>`. ننتظر `await context.params`، نتحقق من صيغة `slug`، ونعيد `200` عند النجاح أو `204 No Content` بعد الحذف أو `404 Not Found` عند غياب المورد.",
          ],
          en: [
            "`NextRequest` exposes `request.nextUrl.searchParams` for clean query parsing, while `NextResponse.json(body, { status, headers })` serializes JSON responses with explicit status codes and headers. Always clamp pagination parameters (for example, `limit` between 1 and 50) so a caller cannot trigger unbounded queries.",
            "In dynamic handlers like `app/api/courses/[slug]/route.ts`, the second argument provides `params: Promise<{ slug: string }>`. Always `await context.params`, validate the slug pattern, and return semantically accurate status codes (`200`, `204`, or `404`).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/app/api/courses/route.ts
import { NextRequest, NextResponse } from "next/server";

interface CourseRecord {
  slug: string;
  title: string;
  level: "beginner" | "intermediate" | "advanced";
}

const COURSES: readonly CourseRecord[] = [
  { slug: "nextjs-app-router", title: "Next.js App Router", level: "intermediate" },
  { slug: "typescript-strict", title: "Strict TypeScript", level: "beginner" },
];

export async function GET(request: NextRequest) {
  const levelParam = request.nextUrl.searchParams.get("level");
  const rawLimit = Number(request.nextUrl.searchParams.get("limit") ?? "20");
  const limit = Number.isInteger(rawLimit) ? Math.min(Math.max(rawLimit, 1), 50) : 20;

  if (
    levelParam !== null &&
    levelParam !== "beginner" &&
    levelParam !== "intermediate" &&
    levelParam !== "advanced"
  ) {
    return NextResponse.json(
      { error: { code: "INVALID_QUERY", message: "Unsupported level filter." } },
      { status: 400 },
    );
  }

  const filtered = levelParam
    ? COURSES.filter((course) => course.level === levelParam)
    : COURSES;

  return NextResponse.json(
    { items: filtered.slice(0, limit), total: filtered.length },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

// apps/web/src/app/api/courses/[slug]/route.ts
export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json(
      { error: { code: "INVALID_SLUG", message: "Malformed course slug." } },
      { status: 400 },
    );
  }

  const exists = COURSES.some((course) => course.slug === slug);
  if (!exists) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Course not found." } },
      { status: 404 },
    );
  }

  // Delete from database after verifying authentication & authorization
  return new NextResponse(null, { status: 204 });
}`,
          explanation: {
            ar: "نقيّد `limit` بين 1 و50، نتحقق من أن `level` ينتمي للقيم المسموحة فقط قبل التصفية، وفي `DELETE` ننتظر `await context.params` ونتحقق من صيغة `slug` ثم نعيد `204 No Content` عند النجاح.",
            en: "`limit` is strictly clamped to 1–50, `level` is validated against an allowlist, and `DELETE` awaits `context.params`, validates the slug regex, and returns `204 No Content`.",
          },
          expectedOutput: `GET /api/courses?level=beginner&limit=10 -> 200 OK
{"items":[{"slug":"typescript-strict","title":"Strict TypeScript","level":"beginner"}],"total":1}`,
        },
        table: {
          title: {
            ar: "أفعال HTTP القياسية في `route.ts` وخصائصها الدلالية",
            en: "Standard HTTP verbs in `route.ts` and their semantics",
          },
          headers: {
            ar: ["الفعل", "آمن (`Safe`)؟", "مكرَّر بلا أثر إضافي (`Idempotent`)؟", "رمز النجاح الشائع"],
            en: ["Verb", "Safe?", "Idempotent?", "Typical success status"],
          },
          rows: [
            {
              cellsAr: ["`GET`", "نعم", "نعم", "`200 OK`"],
              cellsEn: ["`GET`", "Yes", "Yes", "`200 OK`"],
            },
            {
              cellsAr: ["`POST`", "لا", "لا", "`201 Created` أو `200 OK`"],
              cellsEn: ["`POST`", "No", "No", "`201 Created` or `200 OK`"],
            },
            {
              cellsAr: ["`PUT`", "لا", "نعم (استبدال كامل)", "`200 OK` أو `204 No Content`"],
              cellsEn: ["`PUT`", "No", "Yes (full replacement)", "`200 OK` or `204 No Content`"],
            },
            {
              cellsAr: ["`PATCH`", "لا", "حسب التنفيذ (تحديث جزئي)", "`200 OK`"],
              cellsEn: ["`PATCH`", "No", "Implementation-dependent (partial)", "`200 OK`"],
            },
            {
              cellsAr: ["`DELETE`", "لا", "نعم", "`204 No Content` أو `200 OK`"],
              cellsEn: ["`DELETE`", "No", "Yes", "`204 No Content` or `200 OK`"],
            },
          ],
        },
      },
      {
        title: {
          ar: "انتظار `cookies()` و`headers()` في Next.js 15/16 وإدارة الجلسات الآمنة",
          en: "Awaiting `cookies()` and `headers()` in Next.js 15/16 and hardened cookie handling",
        },
        paragraphs: {
          ar: [
            "بدءًا من Next.js 15 أصبحت `cookies()` و`headers()` المستوردتان من `next/headers` دوالًا غير متزامنة تعيد `Promise`. داخل أي `route.ts` يمكنك قراءة كوكي الجلسة عبر `const cookieStore = await cookies()` أو قراءة الترويسات الواردة عبر `const headerStore = await headers()` (أو مباشرةً من `request.headers`).",
            "عند إصدار كوكي جلسة من Route Handler (مثل مسار تسجيل الدخول أو تحديث الجلسة)، احرص دائمًا على تفعيل الأعلام الأمنية الثلاثة: `httpOnly: true` لمنع قراءتها من شيفرة JavaScript في المتصفح (حمايةً ضد XSS)، و`secure: process.env.NODE_ENV === \"production\"` لإرسالها عبر HTTPS فقط، و`sameSite: \"lax\"` (أو `\"strict\"`) للحد من هجمات CSRF. ولا تطبع قيمة الكوكي أو التوكن أبدًا في `console.log`.",
          ],
          en: [
            "Starting in Next.js 15, `cookies()` and `headers()` imported from `next/headers` are asynchronous and return Promises. Inside any `route.ts`, retrieve session cookies with `const cookieStore = await cookies()` and inspect headers with `const headerStore = await headers()` (or directly via `request.headers`).",
            "Whenever a Route Handler sets a session cookie, enforce all three hardening flags: `httpOnly: true` (blocking JavaScript access to mitigate XSS token theft), `secure: process.env.NODE_ENV === \"production\"` (HTTPS-only transport), and `sameSite: \"lax\"` or `\"strict\"` (CSRF mitigation). Never log cookie values or bearer tokens.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/app/api/session/me/route.ts
import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const headerStore = await headers();

  const sessionId = cookieStore.get("sanad_session")?.value;
  const requestId = headerStore.get("x-request-id") ?? crypto.randomUUID();

  if (!sessionId) {
    return NextResponse.json(
      {
        error: {
          code: "UNAUTHORIZED",
          message: "Authentication required.",
          requestId,
        },
      },
      {
        status: 401,
        headers: { "Cache-Control": "private, no-store" },
      },
    );
  }

  // Verify sessionId against backend session store (never log sessionId)
  const response = NextResponse.json(
    {
      authenticated: true,
      requestId,
    },
    {
      status: 200,
      headers: { "Cache-Control": "private, no-store" },
    },
  );

  // Example: refreshing an existing sliding session cookie safely
  response.cookies.set("sanad_session", sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}`,
          explanation: {
            ar: "ننتظر `await cookies()` و`await headers()` وفق Next.js 15/16، نعيد `Cache-Control: private, no-store` لمنع تخزين الاستجابة المصادَق عليها، ونضبط كوكي الجلسة بأعلام `httpOnly` و`secure` و`sameSite: \"lax\"`.",
            en: "We await `cookies()` and `headers()`, attach `Cache-Control: private, no-store` to prevent shared caching, and set the cookie with `httpOnly`, `secure`, and `sameSite: \"lax\"`.",
          },
          expectedOutput: `GET /api/session/me (no cookie) -> 401 Unauthorized
Set-Cookie (when authenticated): sanad_session=...; Path=/; Max-Age=604800; HttpOnly; SameSite=Lax`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "تغيير Next.js 15/16: `cookies()` و`headers()` و`params` أصبحت غير متزامنة",
            en: "Next.js 15/16 breaking change: `cookies()`, `headers()`, and `params` are async",
          },
          body: {
            ar: "الاستدعاء المتزامن القديم مثل `cookies().get(...)` أو `params.slug` لم يعد مدعومًا في Next.js 15/16 ويؤدي إلى خطأ وقت التشغيل أو فشل فحص TypeScript. استخدم دائمًا `await cookies()` و`await headers()` و`await context.params`.",
            en: "Legacy synchronous access like `cookies().get(...)` or `params.slug` is deprecated/removed in Next.js 15/16 and fails strict TypeScript checks. Always `await cookies()`, `await headers()`, and `await context.params`.",
          },
        },
      },
      {
        title: {
          ar: "التحقق الصارم من أجسام JSON على الخادم ومنع Mass Assignment",
          en: "Strict server-side JSON body validation and preventing Mass Assignment",
        },
        paragraphs: {
          ar: [
            "استقبال جسم JSON في `POST` أو `PUT` يمرّ بأربع بوابات دفاعية متتالية على الخادم: (1) التحقق من أن `Content-Type` يبدأ بـ`application/json` وإلا إرجاع `415 Unsupported Media Type`، (2) فحص حد حجم الجسم لمنع إغراق الذاكرة، (3) تحليل النص داخل `try/catch` لإرجاع `400 Bad Request` عند وصول JSON معطوب، و(4) تمرير الكائن الناتج (`unknown`) إلى دالة تحقق صارمة تُنتج كائنًا جديدًا يحتوي فقط الحقول المصرح بها.",
            "بناء كائن جديد من الحقول المصرح بها فقط (`slug`, `title`, `level`) بدل تمرير `...body` مباشرةً إلى قاعدة البيانات يُغلق تمامًا ثغرة **الإسناد الجماعي (`Mass Assignment`)**، التي يحاول فيها المهاجم حقن حقول إضافية مثل `\"role\": \"admin\"` أو `\"isPublished\": true` داخل جسم الطلب.",
          ],
          en: [
            "Every `POST` or `PUT` JSON endpoint should enforce four sequential server-side gates: (1) verify `Content-Type` starts with `application/json` (otherwise return `415 Unsupported Media Type`), (2) cap payload size to prevent memory exhaustion, (3) parse JSON inside `try/catch` (returning `400 Bad Request` on syntax errors), and (4) pass the `unknown` result through a strict validator that constructs a clean object containing only allowlisted fields.",
            "Constructing a fresh DTO with explicit fields (`slug`, `title`, `level`) instead of spreading `...body` into an ORM or upstream request completely eliminates **Mass Assignment** vulnerabilities where an attacker injects extra properties like `\"role\": \"admin\"` or `\"isVerified\": true`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/lib/course-validation.ts
export interface CreateCoursePayload {
  slug: string;
  title: string;
  level: "beginner" | "intermediate" | "advanced";
}

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; fieldErrors: Record<string, string> };

const ALLOWED_LEVELS = new Set(["beginner", "intermediate", "advanced"]);
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateCreateCourse(raw: unknown): ValidationResult<CreateCoursePayload> {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { ok: false, fieldErrors: { _body: "Request body must be a JSON object." } };
  }

  const record = raw as Record<string, unknown>;
  const fieldErrors: Record<string, string> = {};

  const slug = typeof record.slug === "string" ? record.slug.trim() : "";
  if (!SLUG_REGEX.test(slug) || slug.length < 3 || slug.length > 64) {
    fieldErrors.slug = "Slug must be 3-64 lowercase letters, digits, or hyphens.";
  }

  const title = typeof record.title === "string" ? record.title.trim() : "";
  if (title.length < 4 || title.length > 120) {
    fieldErrors.title = "Title must be between 4 and 120 characters.";
  }

  const level = typeof record.level === "string" ? record.level : "";
  if (!ALLOWED_LEVELS.has(level)) {
    fieldErrors.level = "Level must be beginner, intermediate, or advanced.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  // Explicit allowlist object: ignores any injected fields such as role/isAdmin
  return {
    ok: true,
    data: {
      slug,
      title,
      level: level as CreateCoursePayload["level"],
    },
  };
}`,
          explanation: {
            ar: "نستقبل الجسم كـ`unknown` ونفحص نوع كل حقل وطوله وقيمته المسموحة، ثم نعيد كائنًا جديدًا محصورًا بالحقول الثلاثة المصرح بها فقط دون تمرير أي حقول غير متوقعة.",
            en: "The payload is accepted as `unknown`, every field is checked for runtime type, length, and enum membership, and only the explicitly allowlisted fields are returned.",
          },
          expectedOutput: `validateCreateCourse({ slug: "bad!", title: "Hi", level: "expert", role: "admin" }) ->
{ ok: false, fieldErrors: { slug: "...", title: "...", level: "..." } }`,
        },
        table: {
          title: {
            ar: "خريطة رموز حالة أخطاء HTTP الدقيقة في معالجات المسارات",
            en: "Accurate HTTP error status codes for Route Handlers",
          },
          headers: {
            ar: ["الرمز", "المعنى", "متى نعيده؟"],
            en: ["Status", "Meaning", "When to return it"],
          },
          rows: [
            {
              cellsAr: ["`400`", "Bad Request", "جسم JSON معطوب النحو أو معامل استعلام غير صالح"],
              cellsEn: ["`400`", "Bad Request", "Malformed JSON syntax or invalid query/path parameter"],
            },
            {
              cellsAr: ["`401`", "Unauthorized", "المستخدم غير مصادَق عليه (لا توجد جلسة أو انتهت صلاحيتها)"],
              cellsEn: ["`401`", "Unauthorized", "Missing, invalid, or expired authentication credentials"],
            },
            {
              cellsAr: ["`403`", "Forbidden", "مستخدم مصادَق عليه بلا صلاحية أو فشل تحقق `Origin`/CSRF"],
              cellsEn: ["`403`", "Forbidden", "Authenticated user lacks permission or failed CSRF/`Origin` check"],
            },
            {
              cellsAr: ["`415`", "Unsupported Media Type", "إرسال نوع محتوى غير `application/json` لنقطة JSON"],
              cellsEn: ["`415`", "Unsupported Media Type", "Non-JSON `Content-Type` sent to a JSON endpoint"],
            },
            {
              cellsAr: ["`422`", "Unprocessable Entity", "JSON سليم نحويًا لكنه فشل في قواعد التحقق من الحقول"],
              cellsEn: ["`422`", "Unprocessable Entity", "Syntactically valid JSON that failed schema/domain validation"],
            },
            {
              cellsAr: ["`500`", "Internal Server Error", "خطأ غير متوقع على الخادم (دون تسريب أي تفاصيل داخلية)"],
              cellsEn: ["`500`", "Internal Server Error", "Unexpected server fault (generic message + `requestId` only)"],
            },
          ],
        },
      },
      {
        title: {
          ar: "حماية CSRF عبر `Origin`/`Host` واستجابات الأخطاء المهيكلة دون تسريب",
          en: "CSRF/`Origin` verification and leak-free structured error responses",
        },
        paragraphs: {
          ar: [
            "عندما تعتمد نقطة `POST` أو `PUT` أو `DELETE` على كوكي جلسة يرسله المتصفح تلقائيًا، فإن التحقق من ترويسة **`Origin`** (ومطابقتها مع `Host` المتوقع أو قائمة الأصول المصرح بها) إلى جانب فحص `Sec-Fetch-Site` يُشكّل خط دفاع قويًا وسريعًا ضد هجمات **CSRF**. إذا ورد طلب تعديل من موقع خارجي مختلف الأصل أو افتقر إلى `Origin` موثوق في طلبات المتصفح، نرفضه فورًا برمز **`403 Forbidden`** قبل تنفيذ أي منطق أعمال.",
            "وعند وقوع خطأ غير متوقع (مثل تعذّر الاتصال بقاعدة البيانات أو خطأ شبكة داخلي)، لا تُرجع أبدًا `error.message` أو `error.stack` للعميل؛ فذلك يكشف أسماء الجداول ومسارات الملفات وإصدارات المكتبات للمهاجمين. بدلًا من ذلك، أنشئ دالة موحّدة `jsonError(status, code, message, requestId)` تُسجّل الخطأ تقنيًا في سجلات الخادم مقرونًا بمعرّف التتبع `requestId` (دون أي كلمات مرور أو رموز جلسة) وتعيد للمستخدم رسالة عامة نظيفة.",
          ],
          en: [
            "Whenever a `POST`, `PUT`, `PATCH`, or `DELETE` handler relies on browser-sent session cookies, verifying the **`Origin`** header against the expected `Host` (or explicit allowed origins) alongside `Sec-Fetch-Site` provides strong, low-overhead **CSRF** defense. Reject cross-origin mutation requests immediately with **`403 Forbidden`** before running any business logic.",
            "When an unexpected exception occurs (such as a database timeout), never forward `error.message` or `error.stack` to the HTTP client—doing so leaks table names, file paths, and library internals. Instead, centralize responses in a `jsonError()` helper that logs sanitized diagnostics internally keyed by a `requestId` (never logging secrets or tokens) and returns a clean, uniform JSON error envelope.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// apps/web/src/lib/http-security.ts
import { NextRequest, NextResponse } from "next/server";

export function isTrustedSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const fetchSite = request.headers.get("sec-fetch-site");

  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return false;
  }

  if (!origin || !host) {
    return false;
  }

  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

export function apiError(
  status: number,
  code: string,
  message: string,
  requestId: string,
  details?: Record<string, string>,
): NextResponse {
  return NextResponse.json(
    {
      error: {
        code,
        message,
        requestId,
        ...(details ? { details } : {}),
      },
    },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

// apps/web/src/app/api/courses/create/route.ts
import { cookies } from "next/headers";
import { validateCreateCourse } from "@/lib/course-validation";

const MAX_BODY_BYTES = 16_384; // 16 KB cap

export async function POST(request: NextRequest) {
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();

  // 1) CSRF / Origin verification for cookie-authenticated mutation
  if (!isTrustedSameOrigin(request)) {
    return apiError(403, "CSRF_ORIGIN_MISMATCH", "Cross-origin request blocked.", requestId);
  }

  // 2) Authentication check via async cookies()
  const sessionToken = (await cookies()).get("sanad_session")?.value;
  if (!sessionToken) {
    return apiError(401, "UNAUTHORIZED", "Authentication required.", requestId);
  }

  // 3) Content-Type & payload size guard
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return apiError(415, "UNSUPPORTED_MEDIA_TYPE", "Content-Type must be application/json.", requestId);
  }

  const rawText = await request.text();
  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return apiError(413, "PAYLOAD_TOO_LARGE", "Request payload exceeds 16 KB limit.", requestId);
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawText);
  } catch {
    return apiError(400, "INVALID_JSON", "Request body is not valid JSON.", requestId);
  }

  // 4) Strict server-side schema validation
  const validation = validateCreateCourse(parsedBody);
  if (!validation.ok) {
    return apiError(
      422,
      "VALIDATION_FAILED",
      "One or more fields are invalid.",
      requestId,
      validation.fieldErrors,
    );
  }

  try {
    // Persist validated allowlisted fields only (validation.data)
    return NextResponse.json(
      { data: validation.data, requestId },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    // Log sanitized internal context only; never log tokens or leak stack to client
    console.error("[POST /api/courses/create] internal failure", {
      requestId,
      errorName: err instanceof Error ? err.name : "UnknownError",
    });
    return apiError(500, "INTERNAL_ERROR", "An unexpected error occurred.", requestId);
  }
}`,
          explanation: {
            ar: "نطبّق خمس طبقات دفاعية متسلسلة: التحقق من `Origin`/`Sec-Fetch-Site` ضد CSRF، المصادقة عبر `await cookies()`، التحقق من `Content-Type` وسقف 16KB، التحقق الصارم من الحقول، وأخيرًا غلاف خطأ موحّد يخفي التفاصيل الداخلية عن العميل.",
            en: "Five layered defenses execute in order: `Origin`/`Sec-Fetch-Site` CSRF check, async `cookies()` authentication, `Content-Type` + 16 KB size guard, strict field validation, and leak-free structured error responses.",
          },
          expectedOutput: `Cross-origin POST -> 403 Forbidden
{"error":{"code":"CSRF_ORIGIN_MISMATCH","message":"Cross-origin request blocked.","requestId":"..."}}
Valid same-origin POST -> 201 Created
{"data":{"slug":"nextjs-routing","title":"Next.js Routing","level":"beginner"},"requestId":"..."}`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: التحقق الصارم على الخادم وحماية CSRF ومنع تسريب التفاصيل الداخلية",
            en: "Security: Server-side validation, CSRF/`Origin` checks, and zero internal leaks",
          },
          body: {
            ar: "التحقق في الواجهة الأمامية مجرد تحسين لتجربة المستخدم ويمكن تجاوزه بأمر `curl` واحد. افحص دائمًا جسم الطلب على الخادم بحارس نوع صارم، تحقّق من ترويسة `Origin` و`Sec-Fetch-Site` في كل نقطة تعديل معتمدة على الكوكيز، استخرج الحقول المصرح بها فقط لمنع Mass Assignment، ولا تُعد أبدًا `err.stack` أو رسائل SQL في استجابات HTTP ولا تطبع كلمات المرور أو التوكنات في السجلات.",
            en: "Client-side form validation is strictly UX—any attacker can bypass it with `curl`. Always validate JSON bodies server-side with strict allowlists, enforce `Origin`/`Sec-Fetch-Site` checks on cookie-authenticated mutations to stop CSRF, never return raw `err.stack` or database errors in HTTP responses, and never write passwords or session tokens to logs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع `route.ts` و`page.tsx` في المجلد نفسه أو نسيان `await` لـ`params` و`cookies()`",
          en: "Colocating `route.ts` with `page.tsx` or forgetting `await` on `params`/`cookies()`",
        },
        body: {
          ar: "لا يسمح App Router بوجود `route.ts` و`page.tsx` في نفس المقطع (مثل `app/courses/page.tsx` و`app/courses/route.ts`) لأنهما يتعارضان على المسار نفسه؛ ضع نقاط API دائمًا تحت `app/api/...`. وكذلك احرص دائمًا على انتظار `await context.params` و`await cookies()` و`await headers()` في Next.js 15/16.",
          en: "App Router forbids placing `route.ts` and `page.tsx` in the exact same directory segment because both resolve to the same URL; isolate endpoints under `app/api/...`. Also remember to `await context.params`, `await cookies()`, and `await headers()` in Next.js 15/16.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "الاعتماد على `as MyType` بدل التحقق الفعلي أو إرجاع `err.message` في `500`",
          en: "Using TypeScript `as MyType` instead of runtime validation or returning `err.message` in `500`",
        },
        body: {
          ar: "كتابة `const dto = (await req.json()) as MyDto` لا تفحص أي قيمة وقت التشغيل، مما يسمح بمرور أنواع غير متوقعة أو حقول محقونة. وبالمثل، إرجاع `{ error: err.message, stack: err.stack }` عند الفشل يُسرّب تفاصيل قاعدة البيانات ومسارات الخادم للمهاجمين.",
          en: "Casting `(await req.json()) as MyDto` performs zero runtime checking, allowing malformed types and Mass Assignment fields straight through. Likewise, returning `{ error: err.message, stack: err.stack }` exposes database internals and server file paths to attackers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء نقطة `POST /api/enrollments` محمية ضد CSRF مع تحقق صارم",
          en: "Build a CSRF-protected `POST /api/enrollments` Route Handler with strict validation",
        },
        prompt: {
          ar: "اكتب معالج `POST` في `app/api/enrollments/route.ts` يتحقق من تطابق `Origin` و`Host`، يقرأ كوكي الجلسة عبر `await cookies()`، يتحقق من `courseSlug` و`track` (إما `\"self-paced\"` أو `\"cohort\"`)، ويعيد `201 Created` أو استجابة خطأ مهيكلة (`400`/`401`/`403`/`422`).",
          en: "Write a `POST` handler in `app/api/enrollments/route.ts` that enforces `Origin`/`Host` verification, authenticates via `await cookies()`, validates `courseSlug` and `track` (`\"self-paced\"` | `\"cohort\"`), and returns `201 Created` or structured `400`/`401`/`403`/`422` errors.",
        },
        requirements: {
          ar: [
            "رفض الطلبات عابرة الأصول برمز `403` والطلبات غير المصادَق عليها برمز `401`.",
            "التحقق من `Content-Type: application/json` والتقاط أخطاء `JSON.parse` برمز `400`.",
            "التحقق الصارم من `courseSlug` (تعبير منتظم) و`track` (قائمة بيضاء) وإرجاع `422` مع `details` عند الفشل.",
          ],
          en: [
            "Reject cross-origin requests with `403` and unauthenticated requests with `401`.",
            "Check `Content-Type: application/json` and return `400` on malformed JSON.",
            "Validate `courseSlug` via regex and `track` against an allowlist, returning `422` with `details` on failure.",
          ],
        },
        hint: {
          ar: "قارن `new URL(origin).host` مع `request.headers.get(\"host\")` داخل `try/catch` حتى لا ينهار المعالج إذا أرسل المهاجم قيمة `Origin` غير صالحة كعنوان URL.",
          en: "Parse `new URL(origin)` inside a `try/catch` before comparing `.host` with `request.headers.get(\"host\")` so a malformed `Origin` header never throws an unhandled error.",
        },
        solution: {
          language: "typescript",
          code: `// apps/web/src/app/api/enrollments/route.ts
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const ALLOWED_TRACKS = new Set(["self-paced", "cohort"]);
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function errorJson(
  status: number,
  code: string,
  message: string,
  details?: Record<string, string>,
) {
  return NextResponse.json(
    { error: { code, message, ...(details ? { details } : {}) } },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

function hasValidOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!hasValidOrigin(request)) {
    return errorJson(403, "CSRF_BLOCKED", "Invalid request origin.");
  }

  const session = (await cookies()).get("sanad_session")?.value;
  if (!session) {
    return errorJson(401, "UNAUTHORIZED", "Please sign in first.");
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return errorJson(415, "UNSUPPORTED_MEDIA_TYPE", "Expected application/json.");
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorJson(400, "INVALID_JSON", "Malformed JSON body.");
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return errorJson(422, "VALIDATION_FAILED", "Body must be a JSON object.");
  }

  const data = body as Record<string, unknown>;
  const details: Record<string, string> = {};
  const courseSlug = typeof data.courseSlug === "string" ? data.courseSlug.trim() : "";
  const track = typeof data.track === "string" ? data.track : "";

  if (!SLUG_PATTERN.test(courseSlug)) {
    details.courseSlug = "Invalid course slug format.";
  }
  if (!ALLOWED_TRACKS.has(track)) {
    details.track = "Track must be self-paced or cohort.";
  }

  if (Object.keys(details).length > 0) {
    return errorJson(422, "VALIDATION_FAILED", "Invalid enrollment input.", details);
  }

  return NextResponse.json(
    { enrollment: { courseSlug, track, status: "active" } },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}`,
          explanation: {
            ar: "يتحقق المعالج من `Origin` والمصادقة ونوع المحتوى وسلامة JSON وصلاحية الحقلين المسموح بهما فقط، ويعيد رموز حالة دقيقة مع منع التخزين المؤقت.",
            en: "The handler checks `Origin`, session cookie authentication, `Content-Type`, JSON syntax, and strict field rules before returning `201 Created` with `Cache-Control: no-store`.",
          },
        },
      },
      {
        title: {
          ar: "بناء معالجي `PUT` و`DELETE` لمسار ديناميكي `app/api/courses/[slug]/route.ts`",
          en: "Build dynamic `PUT` and `DELETE` handlers in `app/api/courses/[slug]/route.ts`",
        },
        prompt: {
          ar: "اكتب معالجي `PUT` و`DELETE` في `app/api/courses/[slug]/route.ts` بحيث ينتظر كل منهما `context.params`، ويتحقق من `Origin` والجلسة، ويسمح في `PUT` بتعديل `title` و`summary` فقط، ويعيد `500` خاليًا من التسريب عند أي خطأ غير متوقع.",
          en: "Implement `PUT` and `DELETE` in `app/api/courses/[slug]/route.ts` awaiting `context.params`, enforcing `Origin` + session checks, allowlisting only `title` and `summary` in `PUT`, and returning a leak-free `500` envelope on unexpected failures.",
        },
        requirements: {
          ar: [
            "انتظار `await context.params` والتحقق من صيغة `slug` قبل أي عملية.",
            "رفض تحديث أي حقول إضافية خارج `{ title, summary }` في `PUT` وإرجاع `200 OK` عند النجاح أو `404` إذا لم يوجد المقرر.",
            "إرجاع `204 No Content` في `DELETE` وتغليف أي استثناء غير متوقع بمعرّف `requestId` دون إرجاع `err.stack`.",
          ],
          en: [
            "Await `context.params` and validate the `slug` regex before touching data.",
            "Allowlist only `{ title, summary }` in `PUT`, returning `200 OK` on success or `404` when absent.",
            "Return `204 No Content` from `DELETE` and catch unexpected errors with a `requestId`-tagged `500` response that hides internal details.",
          ],
        },
        hint: {
          ar: "استخرج دالة مساعدة مشتركة `assertAuthorizedMutation(request)` لتوحيد فحص `Origin` و`await cookies()` بين `PUT` و`DELETE` بدل تكرار الشيفرة.",
          en: "Extract a shared `assertAuthorizedMutation(request)` helper so `PUT` and `DELETE` enforce identical `Origin` and cookie authentication rules.",
        },
        solution: {
          language: "typescript",
          code: `// apps/web/src/app/api/courses/[slug]/route.ts
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EXISTING_SLUGS = new Set(["nextjs-app-router", "typescript-strict"]);

function structuredError(status: number, code: string, message: string, requestId: string) {
  return NextResponse.json(
    { error: { code, message, requestId } },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

async function assertAuthorizedMutation(
  request: NextRequest,
  requestId: string,
): Promise<NextResponse | null> {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  let sameOrigin = false;
  if (origin && host) {
    try {
      sameOrigin = new URL(origin).host === host;
    } catch {
      sameOrigin = false;
    }
  }
  if (!sameOrigin) {
    return structuredError(403, "CSRF_FORBIDDEN", "Untrusted origin.", requestId);
  }

  const session = (await cookies()).get("sanad_session")?.value;
  if (!session) {
    return structuredError(401, "UNAUTHORIZED", "Authentication required.", requestId);
  }
  return null;
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();
  const guardResponse = await assertAuthorizedMutation(request, requestId);
  if (guardResponse) return guardResponse;

  const { slug } = await context.params;
  if (!SLUG_REGEX.test(slug)) {
    return structuredError(400, "INVALID_SLUG", "Malformed course slug.", requestId);
  }
  if (!EXISTING_SLUGS.has(slug)) {
    return structuredError(404, "NOT_FOUND", "Course not found.", requestId);
  }

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return structuredError(400, "INVALID_JSON", "Request body must be valid JSON.", requestId);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return structuredError(422, "VALIDATION_FAILED", "Body must be a JSON object.", requestId);
  }

  const input = parsed as Record<string, unknown>;
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const summary = typeof input.summary === "string" ? input.summary.trim() : "";

  if (title.length < 4 || title.length > 120 || summary.length < 10 || summary.length > 500) {
    return structuredError(
      422,
      "VALIDATION_FAILED",
      "Both title (4-120 chars) and summary (10-500 chars) are required.",
      requestId,
    );
  }

  try {
    return NextResponse.json(
      { data: { slug, title, summary }, requestId },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return structuredError(500, "INTERNAL_ERROR", "Unable to update course.", requestId);
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();
  const guardResponse = await assertAuthorizedMutation(request, requestId);
  if (guardResponse) return guardResponse;

  const { slug } = await context.params;
  if (!SLUG_REGEX.test(slug)) {
    return structuredError(400, "INVALID_SLUG", "Malformed course slug.", requestId);
  }
  if (!EXISTING_SLUGS.has(slug)) {
    return structuredError(404, "NOT_FOUND", "Course not found.", requestId);
  }

  try {
    return new NextResponse(null, { status: 204 });
  } catch {
    return structuredError(500, "INTERNAL_ERROR", "Unable to delete course.", requestId);
  }
}`,
          explanation: {
            ar: "توحّد الدالة المساعدة فحوصات `Origin` والكوكي لكلٍّ من `PUT` و`DELETE`، وتقتصر عملية التحديث على الحقلين المصرح بهما فقط مع إخفاء أي أخطاء داخلية خلف معرّف `requestId`.",
            en: "A shared guard enforces identical `Origin` and cookie checks across `PUT` and `DELETE`, while `PUT` allowlists only `title` and `summary` and masks unexpected server errors behind `requestId`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تُبنى نقاط API في App Router عبر ملفات `route.ts` تحت `app/api/...` مع عدم وضعها في نفس مجلد `page.tsx`.",
      "في Next.js 15 و16، تكون معالجات `GET` غير مخزّنة افتراضيًا، ويجب انتظار `await context.params` و`await cookies()` و`await headers()`.",
      "لا تثق أبدًا بـ`as MyDto`؛ افحص `Content-Type`، وحدود الحجم، وصحة JSON، وكل حقل على الخادم بقائمة بيضاء تمنع Mass Assignment.",
      "احمِ عمليات التعديل المعتمدة على الكوكيز من CSRF بالتحقق من `Origin`/`Host` و`Sec-Fetch-Site` مع كوكيز `HttpOnly; Secure; SameSite=Lax`.",
      "أعد دائمًا استجابات خطأ مهيكلة وموحّدة برموز حالة HTTP دقيقة، ولا تسرّب أبدًا `stack traces` أو أخطاء قواعد البيانات أو الأسرار.",
    ],
    takeawaysEn: [
      "Author App Router API endpoints in `app/api/.../route.ts` and never colocate `route.ts` with `page.tsx` in the same segment.",
      "In Next.js 15 and 16, `GET` Route Handlers are uncached by default, and `context.params`, `cookies()`, and `headers()` must all be awaited.",
      "Never rely on TypeScript `as` assertions at runtime—verify `Content-Type`, body size, JSON syntax, and allowlisted fields server-side to block Mass Assignment.",
      "Protect cookie-authenticated mutations against CSRF via `Origin`/`Host` and `Sec-Fetch-Site` checks alongside `HttpOnly; Secure; SameSite=Lax` cookies.",
      "Return consistent structured error envelopes with accurate HTTP status codes, and never leak stack traces, database errors, or secrets.",
    ],
    glossary: [
      {
        term: "Route Handler",
        definition: {
          ar: "ملف `route.ts` داخل App Router يصدّر دوال أفعال HTTP (`GET`, `POST`, `PUT`, `DELETE`) لمعالجة طلبات API وإرجاع استجابات Web قياسية.",
          en: "A `route.ts` file in the App Router exporting HTTP verb handlers (`GET`, `POST`, `PUT`, `DELETE`) built on Web Request/Response APIs.",
        },
      },
      {
        term: "NextRequest / NextResponse",
        definition: {
          ar: "امتدادان من Next.js فوق واجهتي `Request` و`Response` القياسيتين يوفّران أدوات مثل `nextUrl.searchParams` و`NextResponse.json()` وإدارة الكوكيز.",
          en: "Next.js extensions over standard Web `Request` and `Response` adding `nextUrl.searchParams`, `NextResponse.json()`, and ergonomic cookie helpers.",
        },
      },
      {
        term: "CSRF (Cross-Site Request Forgery)",
        definition: {
          ar: "هجوم يخدع متصفح المستخدم لإرسال طلب تعديل غير مقصود إلى تطبيق مسجّل دخوله فيه باستخدام كوكيز الجلسة تلقائيًا.",
          en: "An attack that tricks a logged-in user's browser into sending an unintended state-changing request carrying ambient session cookies.",
        },
      },
      {
        term: "Mass Assignment",
        definition: {
          ar: "ثغرة تحدث عند تمرير جسم طلب المستخدم مباشرةً إلى طبقة البيانات دون قائمة بيضاء، مما يسمح بحقن حقول حساسة مثل `role` أو `isAdmin`.",
          en: "A vulnerability where untrusted request properties are bound directly into data models without an allowlist, allowing attackers to overwrite privileged fields.",
        },
      },
      {
        term: "Structured Error Envelope",
        definition: {
          ar: "صيغة JSON موحّدة للاستجابات الفاشلة (مثل `{ error: { code, message, requestId } }`) تسهل معالجتها برمجيًا دون كشف تفاصيل الخادم الداخلية.",
          en: "A consistent JSON error format (e.g., `{ error: { code, message, requestId } }`) that clients can handle predictably without exposing internal diagnostics.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// apps/web/src/app/api/bookmarks/route.ts
import { cookies, headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function jsonError(status: number, code: string, message: string, requestId: string) {
  return NextResponse.json(
    { error: { code, message, requestId } },
    { status, headers: { "Cache-Control": "private, no-store" } },
  );
}

function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function GET() {
  const requestId = (await headers()).get("x-request-id") ?? crypto.randomUUID();
  const session = (await cookies()).get("sanad_session")?.value;

  if (!session) {
    return jsonError(401, "UNAUTHORIZED", "Authentication required.", requestId);
  }

  return NextResponse.json(
    { items: ["nextjs-data-fetching-caching", "nextjs-route-handlers-rest"], requestId },
    { status: 200, headers: { "Cache-Control": "private, no-store" } },
  );
}

export async function POST(request: NextRequest) {
  const requestId = (await headers()).get("x-request-id") ?? crypto.randomUUID();

  if (!isSameOrigin(request)) {
    return jsonError(403, "CSRF_ORIGIN_MISMATCH", "Cross-origin request rejected.", requestId);
  }

  const session = (await cookies()).get("sanad_session")?.value;
  if (!session) {
    return jsonError(401, "UNAUTHORIZED", "Authentication required.", requestId);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return jsonError(415, "UNSUPPORTED_MEDIA_TYPE", "Content-Type must be application/json.", requestId);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "INVALID_JSON", "Malformed JSON payload.", requestId);
  }

  const lessonSlug =
    typeof body === "object" && body !== null && "lessonSlug" in body && typeof body.lessonSlug === "string"
      ? body.lessonSlug.trim()
      : "";

  if (!SLUG_REGEX.test(lessonSlug)) {
    return jsonError(422, "VALIDATION_FAILED", "Valid lessonSlug is required.", requestId);
  }

  return NextResponse.json(
    { saved: { lessonSlug }, requestId },
    { status: 201, headers: { "Cache-Control": "private, no-store" } },
  );
}`,
    quiz: [
      {
        questionAr:
          "ماذا يحدث في Next.js App Router إذا وضعت ملفي `page.tsx` و`route.ts` في نفس مجلد المسار (مثل `app/courses/`)؟",
        questionEn:
          "What happens in Next.js App Router if you place both `page.tsx` and `route.ts` in the same directory segment (e.g., `app/courses/`)?",
        optionsAr: [
          "يعالج `page.tsx` طلبات `GET` ويعالج `route.ts` طلبات `POST` تلقائيًا.",
          "يحدث تعارض مسارات (`Route Conflict`) وقت البناء لأنهما يتنافسان على عنوان URL نفسه.",
          "يتجاهل Next.js ملف `route.ts` بصمت في الإنتاج فقط.",
          "يُدمج الاثنان في مكوّن واحد تلقائيًا.",
        ],
        optionsEn: [
          "`page.tsx` handles `GET` requests while `route.ts` handles `POST` automatically.",
          "A route conflict error occurs because both files match the exact same URL segment.",
          "Next.js silently ignores `route.ts` in production.",
          "Both files are merged into a single component automatically.",
        ],
        answer: 1,
        explanationAr:
          "لا يجوز وجود `route.ts` و`page.tsx` في نفس المقطع؛ افصل معالجات API دائمًا في مسار مخصّص مثل `app/api/courses/route.ts`.",
        explanationEn:
          "`route.ts` and `page.tsx` cannot coexist at the same route segment level; place API endpoints under a dedicated path such as `app/api/courses/route.ts`.",
      },
      {
        questionAr:
          "لماذا لا تكفي كتابة `const body = (await request.json()) as CreateUserDto` لحماية معالج `POST` في `route.ts`؟",
        questionEn:
          "Why is `const body = (await request.json()) as CreateUserDto` insufficient to protect a `POST` Route Handler?",
        optionsAr: [
          "لأن `request.json()` تعيد نصًا وليس كائنًا.",
          "لأن تأكيدات أنواع TypeScript (`as`) تُزال تمامًا وقت التشغيل ولا تتحقق من بنية البيانات أو تمنع حقن حقول غير مصرح بها.",
          "لأن `NextRequest` لا يدعم قراءة JSON.",
          "لأن `as` يبطئ أداء خادم Node.js.",
        ],
        optionsEn: [
          "Because `request.json()` returns a plain string rather than an object.",
          "Because TypeScript `as` assertions are erased at runtime and perform zero schema validation or Mass Assignment filtering.",
          "Because `NextRequest` does not support JSON bodies.",
          "Because `as` slows down the Node.js runtime.",
        ],
        answer: 1,
        explanationAr:
          "تُزال أنواع TypeScript عند الترجمة إلى JavaScript؛ لذا يجب دائمًا التحقق الفعلي من كل حقل وقت التشغيل واستخراج الحقول المصرح بها فقط.",
        explanationEn:
          "TypeScript assertions disappear after compilation; you must perform runtime validation and extract only explicitly allowlisted fields on the server.",
      },
      {
        questionAr:
          "ما رمز حالة HTTP الأنسب لإرجاعه عندما يرسل عميل طلب `POST` بجسم JSON سليم نحويًا لكنه يحتوي قيمة غير صالحة لحقل `level`، وما الرمز الأنسب عند فشل تحقق `Origin`/CSRF؟",
        questionEn:
          "Which HTTP status codes best match (1) syntactically valid JSON failing field validation, and (2) a blocked cross-origin CSRF mutation?",
        optionsAr: [
          "`200` لخطأ التحقق، و`404` لفشل CSRF.",
          "`422 Unprocessable Entity` (أو `400`) لخطأ التحقق من الحقول، و`403 Forbidden` لفشل تحقق `Origin`/CSRF.",
          "`500` لكليهما لإخفاء السبب.",
          "`302` لخطأ التحقق، و`401` لفشل CSRF.",
        ],
        optionsEn: [
          "`200` for validation errors and `404` for CSRF failure.",
          "`422 Unprocessable Entity` (or `400`) for field validation errors, and `403 Forbidden` for failed `Origin`/CSRF checks.",
          "`500` for both to hide the reason.",
          "`302` for validation errors and `401` for CSRF failure.",
        ],
        answer: 1,
        explanationAr:
          "يعبّر `422` بدقة عن JSON سليم نحويًا فشل في قواعد التحقق، بينما يُستخدم `403 Forbidden` لرفض الطلبات المحظورة أمنيًا مثل عدم تطابق `Origin`.",
        explanationEn:
          "`422` precisely indicates well-formed JSON that violates validation rules, while `403 Forbidden` signals an explicitly rejected security/origin check.",
      },
      {
        questionAr:
          "ما الممارسة الآمنة عند وقوع استثناء غير متوقع داخل `route.ts` أثناء الاتصال بقاعدة البيانات؟",
        questionEn:
          "What is the secure practice when an unexpected database exception is thrown inside a `route.ts` handler?",
        optionsAr: [
          "إرجاع `NextResponse.json({ error: err.message, stack: err.stack }, { status: 500 })` لتسهيل التصحيح على المستخدم.",
          "تسجيل ملخص تقني آمن على الخادم مع `requestId` (دون كلمات مرور أو توكنات) وإرجاع رسالة خطأ عامة مهيكلة برمز `500` للعميل.",
          "إرجاع `200 OK` مع كائن فارغ وتجاهل الخطأ تمامًا.",
          "تضمين قيمة `process.env.DATABASE_URL` في السجل والرد لتحديد الخادم المتأثر.",
        ],
        optionsEn: [
          "Return `NextResponse.json({ error: err.message, stack: err.stack }, { status: 500 })` so the client can debug it.",
          "Log sanitized diagnostics server-side keyed by `requestId` (never secrets/tokens) and return a generic structured `500` error envelope to the client.",
          "Return `200 OK` with an empty object and swallow the error.",
          "Include `process.env.DATABASE_URL` in the response to identify the failing host.",
        ],
        answer: 1,
        explanationAr:
          "إخفاء تفاصيل الأخطاء الداخلية عن استجابة HTTP مع ربط السجل الداخلي بـ`requestId` يمنع تسريب بنية الخادم وقاعدة البيانات مع إبقاء الأعطال قابلة للتتبع.",
        explanationEn:
          "Returning a generic structured `500` response tied to a `requestId` while keeping sanitized diagnostics in server logs prevents information leakage without sacrificing debuggability.",
      },
    ],
  },
];
