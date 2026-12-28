import type { CourseLesson } from "@/data/course-types";

export const nextjsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "nextjs-parallel-intercepting-routes",
    titleAr: "المسارات المتوازية `@slot` والمعترضة `(.)`",
    titleEn: "Parallel routes (`@slot`) and intercepting routes (`(.)`)",
    summaryAr:
      "بناء واجهات متعددة الشقوق المتزامنة في Next.js 15/16 App Router باستخدام المسارات المتوازية `@slot` ذات التدفق المستقل (`loading.tsx` و`error.tsx`)، وضبط ملف `default.tsx` لمنع أخطاء `404` عند إعادة التحميل الكامل، والجمع بين `@modal` والمسارات المعترضة `(.)` لتقديم نوافذ منبثقة ميسّرة (Accessible) تحافظ على عناوين URL القابلة للمشاركة والربط العميق، مع تطبيق التحقق الصارم من الصلاحيات على كل من المسار المعترض والمسار المستقل.",
    summaryEn:
      "Architecting simultaneous multi-slot layouts in the Next.js 15/16 App Router with `@slot` Parallel Routes and independent `loading.tsx`/`error.tsx` streaming boundaries, authoring `default.tsx` fallbacks to prevent 404s on hard reloads, combining `@modal` slots with `(.)` Intercepting Routes for accessible shareable modal URLs and deep-linking, and enforcing server-side authorization consistently on both intercepted and standalone routes.",
    duration: "115 دقيقة",
    source:
      "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    prerequisitesAr: [
      "إتقان التخطيطات المتداخلة (`layout.tsx`) وحدود التحميل والأخطاء (`loading.tsx` و`error.tsx`) في Next.js App Router.",
      "فهم المسارات الديناميكية (`[slug]` و`[id]`) وانتظار الخاصية غير المتزامنة `params: Promise<...>` في Next.js 15/16.",
      "معرفة أساسية بمكوّنات الخادم والعميل وخطاف التوجيه `useRouter` من `next/navigation`.",
    ],
    prerequisitesEn: [
      "Mastery of nested layouts (`layout.tsx`), `loading.tsx` streaming fallbacks, and `error.tsx` boundaries in the App Router.",
      "Understanding of dynamic segments (`[slug]`, `[id]`) and awaiting async `params: Promise<...>` in Next.js 15/16.",
      "Familiarity with Server vs Client Components and client navigation hooks (`useRouter`) from `next/navigation`.",
    ],
    objectivesAr: [
      "تصميم لوحات تحكم متعددة الألواح باستخدام الشقوق المتوازية (`@slot`) بحيث يتدفق كل شق ويتعافى من أخطائه بشكل مستقل.",
      "كتابة ملفات `default.tsx` المناسبة لمنع ظهور خطأ `404 Not Found` عند إعادة التحميل الكامل (Hard Reload) لأي مسار فرعي.",
      "تطبيق اتفاقيات المسارات المعترضة (`(.)` و`(..)` و`(...)`) لبناء نوافذ منبثقة ميسّرة تحافظ على رابط URL قابل للمشاركة والربط العميق.",
      "التحقق من الهوية والصلاحيات على الخادم داخل كل شق متوازٍ وفي كل من المسار المعترض والمسار الكامل المستقل لمنع تجاوز الصلاحيات.",
    ],
    objectivesEn: [
      "Design multi-pane dashboards with `@slot` Parallel Routes where each slot streams and recovers from errors independently.",
      "Author `default.tsx` fallbacks so hard browser reloads never trigger unexpected `404 Not Found` responses on unmatched slots.",
      "Apply Intercepting Route conventions (`(.)`, `(..)`, `(...)`) to build accessible route-backed modals that preserve shareable URLs and deep-linking.",
      "Enforce server-side authentication and authorization inside every parallel slot as well as both the intercepted modal page and the full standalone page.",
    ],
    explanationAr: [
      "في التطبيقات الأكاديمية والإدارية الحديثة، غالبًا ما تحتاج الصفحة الواحدة إلى عرض عدة مناطق مستقلة في الوقت نفسه—مثل لوحة تحكم تحتوي على إحصاءات التقدم الدراسي وجدول المواعيد النهائية وسجل الأنشطة—بحيث لا يوقف بطء استعلام إحدى المناطق بقية الصفحة، ولا يؤدي فشلها إلى إسقاط الواجهة بالكامل. تقدّم **المسارات المتوازية (Parallel Routes)** في Next.js App Router آلية معمارية أنيقة لهذا الغرض عبر **الشقوق المسماة (Named Slots)** التي تُعرَّف بمجلدات تبدأ بالرمز `@` مثل `@analytics` و`@activity`.",
      "لا تضيف الشقوق المسماة `@slot` أي مقطع جديد إلى عنوان URL؛ بل تُمرَّر تلقائيًا كخصائص (`props`) إلى ملف `layout.tsx` الأب مباشرةً إلى جانب الخاصية القياسية `children` (والتي تُعد فعليًا شقًا ضمنيًا باسم `@children`). وبما أن كل شق يمثّل شجرة توجيه مصغّرة مستقلة، يمكن لكل شق امتلاك ملف `loading.tsx` خاص به لتدفق الهيكل العظمي (Skeleton)، وملف `error.tsx` مستقل لعزل الأعطال، بل وحتى مسارات فرعية داخلية خاصة به.",
      "غير أن هذه المرونة تتطلب فهمًا دقيقًا للفرق بين **التنقل الناعم (Soft Navigation)** عبر `<Link>` وبين **إعادة التحميل الكامل (Hard Reload)** في المتصفح. عند التنقل الناعم إلى مسار فرعي موجود داخل أحد الشقوق فقط، يحتفظ Next.js بالحالة النشطة السابقة للشقوق الأخرى؛ أما عند إعادة التحميل الكامل فلا يملك الخادم سجلًا لحالة تلك الشقوق غير المطابقة، فيبحث عن ملف `default.tsx` داخل كل شق غير مطابق، وإذا لم يجده يُعيد فورًا استجابة `404 Not Found`.",
      "عندما نجمع بين الشقوق المتوازية (مثل `@modal`) وبين **المسارات المعترضة (Intercepting Routes)** عبر البادئات `(.)` أو `(..)` أو `(...)`، نصل إلى أحد أقوى أنماط تجربة المستخدم على الويب: فتح معاينة درس أو تفصيل مهمة داخل نافذة منبثقة ميسّرة (`role=\"dialog\"`) فوق الصفحة الحالية مع تحديث شريط العنوان إلى رابط حقيقي قابل للمشاركة مثل `/courses/nextjs-routing`. وإذا نسخ المستخدم هذا الرابط وفتحه في تبويب جديد أو أجرى تحديثًا كاملًا، يعرض Next.js الصفحة الكاملة المستقلة تلقائيًا دون كسر السياق أو إضعاف محركات البحث.",
    ],
    explanationEn: [
      "Modern academic portals and operational dashboards routinely render multiple independent regions at once—such as a progress analytics pane, an upcoming deadlines pane, and an activity feed—where a slow query in one pane must not block the others and an error in one region must not crash the entire screen. **Parallel Routes** in the Next.js App Router solve this natively through **Named Slots**, declared with `@`-prefixed folders such as `@analytics` and `@activity`.",
      "Named slots never add a segment to the browser URL; instead, Next.js injects each slot as a typed prop into the nearest parent `layout.tsx` alongside `children` (which is itself an implicit `@children` slot). Because every slot behaves as an independent route subtree, each slot can define its own `loading.tsx` streaming fallback, its own `error.tsx` recovery boundary, and even its own nested sub-routes.",
      "That independence introduces a critical lifecycle distinction between **soft navigation** (client transitions via `<Link>`) and **hard navigation** (a full page reload or direct URL visit). During soft navigation to a sub-route that only matches one slot, Next.js preserves the previously active UI of unmatched sibling slots. On a hard reload, however, the server has no prior client state for unmatched slots—so it renders each unmatched slot's `default.tsx`, and returns `404 Not Found` if `default.tsx` is missing.",
      "Combining a Parallel Route slot (such as `@modal`) with **Intercepting Routes** (`(.)`, `(..)`, `(...)`) unlocks shareable, deep-linkable route modals: clicking a card on `/courses` intercepts `/courses/[slug]` and presents an accessible modal overlay while updating the browser URL, whereas pasting that same URL into a new tab or pressing refresh renders the full standalone `/courses/[slug]` page seamlessly.",
    ],
    sections: [
      {
        title: {
          ar: "الشقوق المتوازية `@slot` والتدفق وعزل الأخطاء بشكل مستقل",
          en: "Parallel slots (`@slot`) with independent streaming and error boundaries",
        },
        paragraphs: {
          ar: [
            "يُعرَّف الشق المتوازي بإنشاء مجلد يبدأ بـ `@` داخل مجلد المسار الأب، مثل `app/dashboard/@analytics/page.tsx` و`app/dashboard/@deadlines/page.tsx`. يستقبل ملف `app/dashboard/layout.tsx` هذه الشقوق كخصائص بالاسم نفسه تمامًا (`analytics` و`deadlines`) إلى جانب `children`، ويمكنه ترتيبها في شبكة متجاوبة تدعم RTL وLTR بسهولة.",
            "الميزة الجوهرية مقارنةً بتمرير مكوّنات عادية هي أن كل شق يحصل على **حدود `Suspense` و`ErrorBoundary` معيارية** عبر ملفاته الخاصة `loading.tsx` و`error.tsx`، ويمكن أيضًا عرض شقوق شرطية على الخادم (مثل عرض `@instructor` أو `@student` حسب دور المستخدم) دون إرسال شيفرة الشق غير المختار إلى المتصفح.",
          ],
          en: [
            "You declare a Parallel Route slot by creating an `@`-prefixed folder inside a segment, such as `app/dashboard/@analytics/page.tsx` and `app/dashboard/@deadlines/page.tsx`. The parent `app/dashboard/layout.tsx` receives those rendered subtrees as strictly typed props (`analytics`, `deadlines`) alongside `children` and places them inside an RTL/LTR-safe layout grid.",
            "Unlike plain child components, each slot owns its own routable sub-navigation, its own `loading.tsx` streaming skeleton, and its own `error.tsx` fault-isolation boundary. A parent Server Layout can also conditionally render different slots (for instance, `@instructor` vs `@student`) based on verified server session roles without shipping the unused slot's UI.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// Directory tree:
// app/dashboard/
// ├── layout.tsx                 -> Receives { children, analytics, deadlines }
// ├── page.tsx                   -> Implicit @children slot (URL: /dashboard)
// ├── @analytics/
// │   ├── page.tsx               -> Streams independently
// │   ├── loading.tsx            -> Slot-scoped skeleton
// │   ├── error.tsx              -> Slot-scoped recovery ("use client")
// │   └── default.tsx            -> Fallback on hard reload
// └── @deadlines/
//     ├── page.tsx               -> Streams independently
//     ├── loading.tsx            -> Slot-scoped skeleton
//     └── default.tsx            -> Fallback on hard reload

// app/dashboard/layout.tsx
import type { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
  analytics: ReactNode;
  deadlines: ReactNode;
}

export default function DashboardLayout({
  children,
  analytics,
  deadlines,
}: DashboardLayoutProps) {
  return (
    <div className="space-y-6">
      <section aria-label="Primary overview">{children}</section>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section
          aria-label="Learning analytics"
          className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7"
        >
          {analytics}
        </section>
        <aside
          aria-label="Upcoming deadlines"
          className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5"
        >
          {deadlines}
        </aside>
      </div>
    </div>
  );
}`,
          explanation: {
            ar: "يتلقى `DashboardLayout` الشقين `analytics` و`deadlines` كخصائص مستقلة؛ فإذا استغرق استعلام التحليلات 1.5 ثانية يعرض شق التحليلات وحده ملف `loading.tsx` الخاص به بينما تظهر المواعيد النهائية والمحتوى الرئيسي فورًا.",
            en: "`DashboardLayout` receives `analytics` and `deadlines` as independent props; if analytics takes 1.5s to query, only its slot displays its `loading.tsx` skeleton while the primary overview and deadlines stream immediately.",
          },
          expectedOutput:
            "Renders `/dashboard` with 3 independently streamed regions; throwing an error inside `@analytics/page.tsx` triggers `@analytics/error.tsx` while keeping `children` and `@deadlines` interactive.",
        },
        table: {
          title: {
            ar: "متى تختار الشقوق المتوازية `@slot` مقابل `<Suspense>` العادي ومجموعات المسارات `(group)`",
            en: "Choosing between Parallel Slots (`@slot`), plain `<Suspense>`, and Route Groups (`(group)`)",
          },
          headers: {
            ar: ["الآلية", "الأثر على URL", "يدعم مسارات فرعية مستقلة", "أفضل حالة استخدام"],
            en: ["Mechanism", "URL Impact", "Independent Sub-routes", "Best Use Case"],
          },
          rows: [
            {
              cellsAr: [
                "شقوق متوازية `@slot`",
                "لا يظهر اسم الشق في URL",
                "نعم، مع `loading.tsx` و`error.tsx` و`default.tsx` لكل شق",
                "لوحات تحكم متعددة الألواح، العرض الشرطي حسب الدور، والنوافذ المعترضة `@modal`",
              ],
              cellsEn: [
                "Parallel Slots (`@slot`)",
                "Slot name is omitted from URL",
                "Yes, with per-slot `loading.tsx`, `error.tsx`, and `default.tsx`",
                "Multi-pane dashboards, role-switched views, and `@modal` route overlays",
              ],
            },
            {
              cellsAr: [
                "مكوّنات داخل `<Suspense>`",
                "لا يوجد",
                "لا (مكوّنات داخل صفحة واحدة فقط)",
                "بث بيانات مستقلة داخل الصفحة نفسها دون حاجة لتوجيه فرعي مستقل",
              ],
              cellsEn: [
                "Components inside `<Suspense>`",
                "None",
                "No (plain components within one page)",
                "Streaming slow data widgets on a single page without independent sub-routing",
              ],
            },
            {
              cellsAr: [
                "مجموعات المسارات `(group)`",
                "لا يظهر اسم المجموعة في URL",
                "تجمع صفحات متباعدة تحت `layout.tsx` مشترك واحد في كل مرة",
                "فصل تخطيط صفحات التسويق عن تخطيط بوابة الطالب",
              ],
              cellsEn: [
                "Route Groups (`(group)`)",
                "Group name is omitted from URL",
                "Groups mutually exclusive routes under a shared `layout.tsx`",
                "Separating public marketing shells from authenticated portal shells",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ملف `default.tsx` ومنع أخطاء `404` عند إعادة التحميل الكامل",
          en: "`default.tsx` and preventing 404 errors on hard reload",
        },
        paragraphs: {
          ar: [
            "تخيل أن الشق `@analytics` يحتوي على مسار فرعي `app/dashboard/@analytics/details/page.tsx` للانتقال إلى `/dashboard/details`، بينما لا يحتوي الشق `@deadlines` ولا الشق الضمني `children` على مجلد `details/`. عند النقر على `<Link href=\"/dashboard/details\">` (تنقل ناعم)، يُحدّث Next.js الشق `@analytics` فقط ويُبقي المحتوى السابق للشقين `@deadlines` و`children` ظاهرًا.",
            "لكن إذا ضغط المستخدم زر التحديث `F5` أو زار `/dashboard/details` مباشرةً (تنقل صلب / Hard Reload)، لا يعرف الخادم ما الذي كان معروضًا سابقًا في الشقين غير المطابقين. هنا يبحث Next.js عن `app/dashboard/default.tsx` و`app/dashboard/@deadlines/default.tsx`. إذا غاب أحدهما، يفشل تطابق الصفحة بالكامل ويعيد الخادم **`404 Not Found`**. وفي شقوق النوافذ المنبثقة مثل `@modal`، يُعيد `app/@modal/default.tsx` القيمة `null` ببساطة كي لا تظهر أي نافذة عندما لا يكون المسار المعترض نشطًا.",
          ],
          en: [
            "Suppose `@analytics` defines a sub-route `app/dashboard/@analytics/details/page.tsx` matching `/dashboard/details`, while neither `@deadlines` nor the implicit `children` slot has a `details/` folder. On a soft navigation via `<Link href=\"/dashboard/details\">`, Next.js swaps only `@analytics` and keeps the previously rendered UI for `@deadlines` and `children` intact.",
            "On a hard reload (`F5`) or direct URL visit to `/dashboard/details`, however, the server has no prior active state to preserve for those unmatched slots. Next.js therefore renders `app/dashboard/default.tsx` and `app/dashboard/@deadlines/default.tsx`. If either file is missing, Next.js responds with **`404 Not Found`**. For overlay slots like `@modal`, `default.tsx` typically returns `null` so nothing renders when no modal route is active.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/dashboard/@deadlines/default.tsx
// Ensures /dashboard/details never returns 404 on hard browser reload
import DeadlinesPanel from "./_components/DeadlinesPanel";

export default async function DeadlinesDefault() {
  // Reuse the same Server Component view rendered on /dashboard
  return <DeadlinesPanel limit={5} />;
}

// app/dashboard/default.tsx
// Fallback for the implicit @children slot when navigating to /dashboard/details
export default function DashboardDefault() {
  return (
    <header className="space-y-1">
      <h1 className="text-2xl font-bold text-slate-900">Student Dashboard</h1>
      <p className="text-sm text-slate-600">
        Viewing detailed analytics breakdown.
      </p>
    </header>
  );
}

// app/courses/@modal/default.tsx
// Modal slot renders nothing until an intercepting route matches
export default function ModalDefault() {
  return null;
}`,
          explanation: {
            ar: "يوفر كل شق غير مطابق ملف `default.tsx` صريحًا؛ فالشق `@deadlines` يعرض قائمة المواعيد المعتادة، والشق الضمني `children` يعرض ترويسة اللوحة، بينما يعيد `@modal/default.tsx` القيمة `null`.",
            en: "Every unmatched slot provides an explicit `default.tsx`: `@deadlines` renders its standard panel, the implicit `children` slot renders the header summary, and `@modal/default.tsx` returns `null`.",
          },
          expectedOutput:
            "Hard-reloading `/dashboard/details` returns HTTP 200 with `@analytics/details/page.tsx`, `@deadlines/default.tsx`, and `dashboard/default.tsx` rendered together cleanly.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة معمارية: أضف `default.tsx` منذ اللحظة الأولى لكل شق متوازٍ",
            en: "Architecture tip: create `default.tsx` for every parallel slot up front",
          },
          body: {
            ar: "تُكتشف أخطاء غياب `default.tsx` عادةً في وقت متأخر لأن التنقل بالنقر عبر `<Link>` يعمل بنجاح أثناء التطوير، ثم ينكسر المسار فجأة عند إعادة التحميل (`F5`) أو مشاركة الرابط. اجعل اختبار إعادة التحميل الكامل جزءًا ثابتًا من فحص أي مسار يستخدم `@slot`.",
            en: "Missing `default.tsx` bugs often hide during development because `<Link>` soft navigations succeed while hard reloads (`F5`) or shared links fail with 404. Always test a full browser reload on every sub-route whenever `@slot` directories are present.",
          },
        },
      },
      {
        title: {
          ar: "المسارات المعترضة `(.)` و`(..)` وبناء نوافذ منبثقة ميسّرة قابلة للمشاركة",
          en: "Intercepting routes (`(.)`, `(..)`) and accessible shareable modals",
        },
        paragraphs: {
          ar: [
            "تتيح **المسارات المعترضة (Intercepting Routes)** تحميل مسار من جزء آخر من التطبيق داخل التخطيط الحالي أثناء التنقل الناعم، مع تحديث شريط العنوان إلى عنوان المسار الهدف نفسه. تُحدَّد المسافة النسبية للمسار الهدف بأربع بادئات قياسية تقيس **مقاطع URL** فقط (وليس مجلدات نظام الملفات—أي أن الشقوق `@slot` والمجموعات `(group)` لا تُحسب ضمن المقاطع!).",
            "لبناء نافذة منبثقة احترافية وميسّرة (Accessible) لمعاينة مقرر عند النقر على بطاقته في `/courses`، نضع الشق `@modal` داخل `app/courses/` مع مسار معترض `app/courses/@modal/(.)[slug]/page.tsx` إلى جانب المسار الكامل `app/courses/[slug]/page.tsx`. يجب أن تدعم النافذة المنبثقة خصائص الوصول (`role=\"dialog\"` و`aria-modal=\"true\"` و`aria-labelledby`)، والإغلاق بمفتاح `Escape` أو النقر خارج الإطار عبر `router.back()`، مع إبقاء زر الإغلاق قابلاً للوصول بلوحة المفاتيح.",
          ],
          en: [
            "**Intercepting Routes** load a route from another part of your application inside the current layout during soft navigation while still updating the browser URL to the target route. Matching uses four relative prefixes that count **URL route segments**—NOT file-system folders (`@slot` and `(group)` folders do not count as segments!).",
            "To build an accessible, shareable course preview modal from `/courses`, pair an `@modal` slot in `app/courses/` with `app/courses/@modal/(.)[slug]/page.tsx` alongside the standalone `app/courses/[slug]/page.tsx`. Ensure the modal component implements WAI-ARIA dialog semantics (`role=\"dialog\"`, `aria-modal=\"true\"`, `aria-labelledby`), handles the `Escape` key cleanly, and closes via `router.back()` so browser history stays accurate.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// Directory tree:
// app/courses/
// ├── layout.tsx                       -> Renders {children} and {modal}
// ├── page.tsx                         -> /courses (catalog grid with <Link href="/courses/nextjs">)
// ├── [slug]/
// │   └── page.tsx                     -> Full standalone page on hard reload / direct link
// └── @modal/
//     ├── default.tsx                  -> Returns null
//     └── (.)[slug]/
//         └── page.tsx                 -> Intercepts /courses/[slug] on soft navigation

// app/courses/@modal/_components/AccessibleRouteModal.tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";

interface AccessibleRouteModalProps {
  titleId: string;
  closeLabel: string;
  children: ReactNode;
}

export function AccessibleRouteModal({
  titleId,
  closeLabel,
  children,
}: AccessibleRouteModalProps) {
  const router = useRouter();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        router.back();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      onClick={() => router.back()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex justify-end">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600"
          >
            {closeLabel}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}`,
          explanation: {
            ar: "يضبط المكوّن `AccessibleRouteModal` التركيز الأولي للوحة المفاتيح، ويستمع لمفتاح `Escape`، ويستخدم `router.back()` لإغلاق النافذة وإرجاع عنوان URL إلى `/courses` دون إفساد سجل التصفح.",
            en: "`AccessibleRouteModal` manages initial focus, listens for `Escape`, prevents backdrop clicks from closing when clicking inside the dialog, and calls `router.back()` to close the modal and restore `/courses` in browser history.",
          },
          expectedOutput:
            "Clicking `/courses/nextjs-routing` from `/courses` opens the accessible dialog overlay over the catalog; reloading the page or opening the copied URL in a new tab renders `app/courses/[slug]/page.tsx` full-screen.",
        },
        table: {
          title: {
            ar: "اتفاقيات المسارات المعترضة الأربعة (تحسب مقاطع URL فقط)",
            en: "The four Intercepting Route conventions (counting URL segments only)",
          },
          headers: {
            ar: ["البادئة", "المستوى المُطابَق", "مثال موقع الملف المعترض", "المسار الهدف"],
            en: ["Prefix", "Matched Level", "Intercepting File Example", "Target Route"],
          },
          rows: [
            {
              cellsAr: [
                "`(.)`",
                "نفس مقطع URL",
                "`app/courses/@modal/(.)[slug]/page.tsx`",
                "`app/courses/[slug]/page.tsx`",
              ],
              cellsEn: [
                "`(.)`",
                "Same URL segment level",
                "`app/courses/@modal/(.)[slug]/page.tsx`",
                "`app/courses/[slug]/page.tsx`",
              ],
            },
            {
              cellsAr: [
                "`(..)`",
                "مقطع واحد للأعلى",
                "`app/feed/@modal/(..)photo/[id]/page.tsx`",
                "`app/photo/[id]/page.tsx`",
              ],
              cellsEn: [
                "`(..)`",
                "One URL segment above",
                "`app/feed/@modal/(..)photo/[id]/page.tsx`",
                "`app/photo/[id]/page.tsx`",
              ],
            },
            {
              cellsAr: [
                "`(..)(..)`",
                "مقطعان للأعلى",
                "`app/a/b/@modal/(..)(..)item/[id]/page.tsx`",
                "`app/item/[id]/page.tsx`",
              ],
              cellsEn: [
                "`(..)(..)`",
                "Two URL segments above",
                "`app/a/b/@modal/(..)(..)item/[id]/page.tsx`",
                "`app/item/[id]/page.tsx`",
              ],
            },
            {
              cellsAr: [
                "`(...)`",
                "من جذر `app/` مباشرةً",
                "`app/tracks/web/@modal/(...)login/page.tsx`",
                "`app/login/page.tsx`",
              ],
              cellsEn: [
                "`(...)`",
                "From the root `app/` directory",
                "`app/tracks/web/@modal/(...)login/page.tsx`",
                "`app/login/page.tsx`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تفويض الصلاحيات في الشقوق المتوازية والنوافذ المعترضة عند التنقل وإعادة التحميل",
          en: "Enforcing authorization on both intercepted modals and hard-reloaded pages",
        },
        paragraphs: {
          ar: [
            "يقع كثير من المطورين في ثغرة أمنية دقيقة عند استخدام `@modal` والمسارات المعترضة: يفترضون أن التحقق من الجلسة أو الصلاحيات الموجود داخل `app/dashboard/layout.tsx` أو داخل الصفحة المعترضة يكفي لحماية المورد. لكن في Next.js App Router، **لا تُعاد تنفيذ التخطيطات (`layout.tsx`) عند التنقل الجزئي بين المسارات الشقيقة**، كما أن المسار المستقل (`app/submissions/[id]/page.tsx`) يعمل كمسار دخول مستقل تمامًا عند إعادة التحميل الكامل أو فتح الرابط المباشر.",
            "لذلك فإن القاعدة الذهبية هي **الدفاع في العمق عبر طبقة وصول بيانات موحّدة (Shared Server Authorization / DAL)**: يجب أن يستدعي كل من المسار المعترض `app/submissions/@modal/(.)[id]/page.tsx` والمسار الكامل `app/submissions/[id]/page.tsx` وكل شق متوازٍ (`@analytics` و`@deadlines`) دالة تحقق خادمية صريحة تتحقق من هوية المستخدم وملكيته للمورد قبل إرجاع أي بيانات أو تصيير أي واجهة.",
          ],
          en: [
            "A subtle authorization bug frequently appears in apps using `@modal` and Intercepting Routes: developers enforce a session or ownership check in `app/dashboard/layout.tsx` or only in the intercepted modal, forgetting that **layouts do not re-execute on sibling soft navigations** and that the standalone route (`app/submissions/[id]/page.tsx`) is an independent HTTP entry point on hard reloads or direct links.",
            "The production-grade rule is **defense in depth through a shared server-side Data Access Layer (DAL)**: both `app/submissions/@modal/(.)[id]/page.tsx` and `app/submissions/[id]/page.tsx`—as well as every parallel slot `page.tsx`—must invoke the exact same server authorization helper that verifies session identity and resource ownership before fetching or rendering any private record.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// src/server/dal/submissions.ts
import "server-only";
import { notFound, redirect } from "next/navigation";
import { getVerifiedSession } from "@/server/auth/session";

export interface SubmissionDetailDTO {
  id: string;
  courseTitle: string;
  score: number;
  feedback: string;
}

// Single source of truth called by BOTH intercepted modal and standalone page
export async function getAuthorizedSubmission(
  submissionId: string,
): Promise<SubmissionDetailDTO> {
  const session = await getVerifiedSession();
  if (!session) {
    redirect("/login");
  }

  // Server-side ownership check prevents IDOR on soft nav AND hard reload
  const record = await findSubmissionForOwner(submissionId, session.userId);
  if (!record) {
    notFound();
  }
  return record;
}

// app/submissions/@modal/(.)[id]/page.tsx
import { AccessibleRouteModal } from "../_components/AccessibleRouteModal";
import { getAuthorizedSubmission } from "@/server/dal/submissions";

interface InterceptedSubmissionPageProps {
  params: Promise<{ id: string }>;
}

export default async function InterceptedSubmissionModal({
  params,
}: InterceptedSubmissionPageProps) {
  const { id } = await params;
  const submission = await getAuthorizedSubmission(id);

  return (
    <AccessibleRouteModal titleId="submission-modal-title" closeLabel="Close">
      <h2 id="submission-modal-title" className="text-lg font-semibold">
        {submission.courseTitle}
      </h2>
      <p className="mt-2 text-sm text-slate-700">Score: {submission.score}%</p>
      <p className="mt-1 text-sm text-slate-600">{submission.feedback}</p>
    </AccessibleRouteModal>
  );
}

// app/submissions/[id]/page.tsx (hard reload / shared deep link)
export default async function StandaloneSubmissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const submission = await getAuthorizedSubmission(id);

  return (
    <main className="mx-auto max-w-2xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">{submission.courseTitle}</h1>
      <p className="text-slate-700">Score: {submission.score}%</p>
      <p className="text-slate-600">{submission.feedback}</p>
    </main>
  );
}

declare function findSubmissionForOwner(
  id: string,
  userId: string,
): Promise<SubmissionDetailDTO | null>;`,
          explanation: {
            ar: "يستدعي كل من المسار المعترض والمسار المستقل دالة `getAuthorizedSubmission` نفسها، مما يمنع ثغرات الوصول غير المصرح به للمعرفات (IDOR) سواء فُتح الرابط كنافذة منبثقة أو عبر إعادة تحميل كاملة.",
            en: "Both the intercepted modal route and the full standalone route delegate to `getAuthorizedSubmission`, preventing IDOR and authorization bypasses across both soft navigations and hard reloads.",
          },
          expectedOutput:
            "Unauthorized users visiting `/submissions/sub_42` (either via modal click or hard reload) are redirected to `/login`, and users requesting another student's submission receive HTTP 404.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: افحص الصلاحيات في المسار المعترض والمسار المستقل وكل شق متوازٍ",
            en: "Security rule: authorize intercepted modals, standalone reload pages, and every parallel slot",
          },
          body: {
            ar: "لا تعتمد أبدًا على فحص الجلسة في `layout.tsx` وحده، ولا تتحقق من الملكية في النافذة المعترضة مع إغفال الصفحة الكاملة المستقلة (أو العكس). أي مسار يمكن الوصول إليه بإعادة التحميل الكامل (`F5`) هو نقطة دخول HTTP مستقلة؛ نفّذ التحقق من الهوية والملكية داخل طبقة وصول بيانات خادمية (`server-only`) واستدعها في كل `page.tsx` وكل شق `@slot`.",
            en: "Never rely solely on a `layout.tsx` auth check, and never guard only the intercepted modal while leaving the standalone route unprotected (or vice versa). Every route reachable via hard reload is an independent HTTP entry point; enforce authentication and ownership inside a `server-only` DAL called by every slot `page.tsx` and standalone `page.tsx`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان ملف `default.tsx` في الشقوق المتوازية مما يسبب `404` عند التحديث الكامل",
          en: "Omitting `default.tsx` in parallel slots and breaking hard reloads with 404",
        },
        body: {
          ar: "يعمل التنقل عبر `<Link>` بسلاسة حتى لو غاب `default.tsx` لأن Next.js يحتفظ بحالة الشقوق السابقة في المتصفح، لكن فور ضغط المستخدم على زر التحديث أو فتح الرابط في نافذة جديدة يفشل الخادم ويعيد `404`. أنشئ `default.tsx` لكل شق متوازٍ (بما في ذلك `@modal/default.tsx` الذي يُعيد `null`) واختبر إعادة التحميل الكامل دومًا.",
          en: "Client `<Link>` transitions mask a missing `default.tsx` because Next.js keeps previously mounted slots alive. The moment a user presses refresh or opens a shared URL directly, Next.js cannot recover unmatched slot state and serves `404`. Always add `default.tsx` to every slot (returning `null` for `@modal`) and verify hard reloads.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "احتساب مجلد `@slot` أو `(group)` كمقطع URL عند كتابة `(.)` أو `(..)`",
          en: "Counting `@slot` or `(group)` folders as URL segments in intercepting prefixes",
        },
        body: {
          ar: "من الأخطاء الشائعة كتابة `(..)[slug]` داخل `app/courses/@modal/` ظنًا أن `@modal` مجلد أعلى بمستوى واحد. في الواقع `@modal` ليس مقطع URL؛ لذا فإن المسار الهدف `app/courses/[slug]` يقع على **نفس مستوى المقطع** ويتطلب `(.)[slug]`. استخدام بادئة خاطئة يجعل الاعتراض يتوقف بصمت وينتقل المتصفح مباشرة للصفحة الكاملة.",
          en: "Developers often write `(..)[slug]` inside `app/courses/@modal/`, mistakenly counting `@modal` as a directory level. Because `@slot` and `(group)` folders do not create URL segments, `app/courses/[slug]` is at the **same segment level** and requires `(.)[slug]`. A mismatched prefix silently disables interception.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: لوحة طالب بشقّين متوازيين مع تدفق مستقل و`default.tsx`",
          en: "Exercise 1: Two-slot student dashboard with independent streaming and `default.tsx`",
        },
        prompt: {
          ar: "اكتب ملف `app/portal/layout.tsx` الذي يستقبل الشقين المتوازيين `progress` و`notices` إلى جانب `children`، مع ملف `app/portal/@progress/loading.tsx` وملف `app/portal/@notices/default.tsx` بحيث يدعم التخطيط RTL وLTR ويمنع أخطاء `404` عند التحديث الكامل.",
          en: "Author `app/portal/layout.tsx` accepting parallel slots `progress` and `notices` alongside `children`, plus `app/portal/@progress/loading.tsx` and `app/portal/@notices/default.tsx`, using RTL/LTR-safe logical spacing and preventing hard-reload 404s.",
        },
        requirements: {
          ar: [
            "عرّف واجهة `PortalLayoutProps` بالوضع الصارم لـ TypeScript (`children`, `progress`, `notices`).",
            "استخدم وسومًا دلالية مع سمات `aria-label` وخصائص Tailwind المنطقية (`border-s` أو `ps-`).",
            "وفّر `loading.tsx` خاصًا بشق `@progress` مع `role=\"status\"` و`aria-busy=\"true\"`.",
            "وفّر `default.tsx` في `@notices` لكي تنجح إعادة التحميل الكامل على المسارات الفرعية.",
          ],
          en: [
            "Strictly type `PortalLayoutProps` with `children`, `progress`, and `notices` as `ReactNode`.",
            "Use semantic landmarks with `aria-label` and RTL/LTR logical utilities (`border-s`, `ps-`).",
            "Provide `@progress/loading.tsx` with `role=\"status\"` and `aria-busy=\"true\"`.",
            "Provide `@notices/default.tsx` so hard reloads on sibling sub-routes return HTTP 200.",
          ],
        },
        hint: {
          ar: "تذكّر أن أسماء الخصائص في `layout.tsx` تطابق أسماء مجلدات الشقوق بدون رمز `@` (`@progress` يصبح `progress`).",
          en: "Remember that prop names in `layout.tsx` match slot folder names without the `@` prefix (`@progress` becomes `progress`).",
        },
        solution: {
          language: "tsx",
          code: `// app/portal/layout.tsx
import type { ReactNode } from "react";

interface PortalLayoutProps {
  children: ReactNode;
  progress: ReactNode;
  notices: ReactNode;
}

export default function PortalLayout({
  children,
  progress,
  notices,
}: PortalLayoutProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <main>{children}</main>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <section
          aria-label="Course progress"
          className="rounded-xl border border-slate-200 bg-white p-5 md:col-span-8"
        >
          {progress}
        </section>
        <aside
          aria-label="Academic notices"
          className="border-s border-slate-200 ps-4 md:col-span-4"
        >
          {notices}
        </aside>
      </div>
    </div>
  );
}

// app/portal/@progress/loading.tsx
export default function ProgressLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading course progress"
      className="space-y-3"
    >
      <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
      <div className="h-24 w-full animate-pulse rounded bg-slate-100" />
    </div>
  );
}

// app/portal/@notices/default.tsx
export default function NoticesDefault() {
  return (
    <p className="text-sm text-slate-600">
      No new academic announcements right now.
    </p>
  );
}`,
          explanation: {
            ar: "يضمن هذا الهيكل تدفق شق `@progress` باستقلال تام عن `@notices`، كما يضمن عدم حدوث `404` عند التحديث الكامل لأي مسار فرعي داخل الشق الآخر.",
            en: "This setup streams `@progress` independently from `@notices` while guaranteeing hard reloads on nested sub-routes never hit a 404.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نافذة معاينة درس معترضة `(.)` مع تحقق صلاحيات مزدوج",
          en: "Exercise 2: Intercepted `(.)` lesson preview modal with dual-path authorization",
        },
        prompt: {
          ar: "اكتب ملفات الشق `app/tracks/@modal/default.tsx` و`app/tracks/@modal/(.)lessons/[id]/page.tsx` بحيث يعرض المسار المعترض معاينة الدرس داخل نافذة ميسّرة بعد انتظار `params` والتحقق من صلاحية وصول الطالب للدرس على الخادم.",
          en: "Write `app/tracks/@modal/default.tsx` and `app/tracks/@modal/(.)lessons/[id]/page.tsx` so clicking a lesson from `/tracks` opens an accessible preview modal after awaiting `params` and enforcing server-side lesson access authorization.",
        },
        requirements: {
          ar: [
            "أرجع `null` في `app/tracks/@modal/default.tsx`.",
            "انتظر `const { id } = await params;` مع تحديد النوع `Promise<{ id: string }>`.",
            "استدعِ دالة خادمية `getAuthorizedLessonPreview(id)` قبل عرض المحتوى.",
            "أضف رابطًا داخل النافذة يفتح الدرس كاملًا باستخدام تنقل كامل أو عرض تفصيلي، مع احترام إمكانية الوصول (`aria-labelledby`).",
          ],
          en: [
            "Return `null` from `app/tracks/@modal/default.tsx`.",
            "Await `const { id } = await params;` typed as `Promise<{ id: string }>`.",
            "Call a server-side `getAuthorizedLessonPreview(id)` helper before rendering content.",
            "Wire `aria-labelledby` properly inside the modal dialog.",
          ],
        },
        hint: {
          ar: "لأن الهدف `app/tracks/lessons/[id]/page.tsx` يبدأ من نفس مستوى `app/tracks/` (مع تجاهل `@modal` لأنه ليس مقطع URL)، فإن البادئة الصحيحة هي `(.)lessons/[id]`.",
          en: "Because `app/tracks/lessons/[id]/page.tsx` sits at the same URL level as `app/tracks/` (`@modal` is not a URL segment), the correct prefix is `(.)lessons/[id]`.",
        },
        solution: {
          language: "tsx",
          code: `// app/tracks/@modal/default.tsx
export default function TracksModalDefault() {
  return null;
}

// app/tracks/@modal/(.)lessons/[id]/page.tsx
import { notFound } from "next/navigation";
import { AccessibleRouteModal } from "../_components/AccessibleRouteModal";
import { getAuthorizedLessonPreview } from "@/server/dal/lessons";

interface InterceptedLessonModalProps {
  params: Promise<{ id: string }>;
}

export default async function InterceptedLessonModal({
  params,
}: InterceptedLessonModalProps) {
  const { id } = await params;
  const lesson = await getAuthorizedLessonPreview(id);

  if (!lesson) {
    notFound();
  }

  return (
    <AccessibleRouteModal titleId="lesson-preview-heading" closeLabel="Close">
      <article className="space-y-3">
        <h2
          id="lesson-preview-heading"
          className="text-xl font-bold text-slate-900"
        >
          {lesson.title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          {lesson.summary}
        </p>
        <p className="text-xs font-medium text-slate-500">
          Estimated reading time: {lesson.duration}
        </p>
      </article>
    </AccessibleRouteModal>
  );
}`,
          explanation: {
            ar: "يُغلَق الشق `@modal` تلقائيًا عبر `default.tsx` عندما لا يكون هناك اعتراض، ويعرض معاينة مصرحًا بها وميسّرة عند النقر من `/tracks`، بينما يُخدم الرابط الكامل عبر `app/tracks/lessons/[id]/page.tsx` عند التحديث الكامل.",
            en: "`default.tsx` keeps `@modal` empty when inactive, while `(.)lessons/[id]/page.tsx` authorizes and renders an accessible preview on soft navigation and falls back to the full page on hard reload.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المسارات المتوازية `@slot` تُمرَّر كخصائص إلى `layout.tsx` دون تعديل عنوان URL وتتيح `loading.tsx` و`error.tsx` مستقلين لكل شق.",
      "ملف `default.tsx` ضروري لكل شق غير مطابق (ولـ `@modal` حيث يعيد `null`) لمنع أخطاء `404` عند إعادة التحميل الكامل.",
      "تحسب بادئات المسارات المعترضة `(.)` و`(..)` و`(...)` مقاطع URL فقط وتتجاهل `@slot` و`(group)`.",
      "الجمع بين `@modal` و`(.)` يوفّر نوافذ منبثقة ميسّرة (`role=\"dialog\"` و`Escape` و`router.back()`) تحافظ على روابط قابلة للمشاركة والربط العميق.",
      "تحقّق دائمًا من المصادقة والملكية على الخادم في كل من المسار المعترض والمسار المستقل وكل شق متوازٍ.",
    ],
    takeawaysEn: [
      "`@slot` Parallel Routes inject named props into `layout.tsx` without altering URLs and give every slot independent `loading.tsx` and `error.tsx` boundaries.",
      "`default.tsx` is required for unmatched slots (and returns `null` for `@modal`) to prevent `404` errors on hard browser reloads.",
      "Intercepting Route prefixes (`(.)`, `(..)`, `(...)`) count URL segments only—ignoring `@slot` and `(group)` directories.",
      "Combining `@modal` with `(.)` delivers accessible route-backed dialogs (`role=\"dialog\"`, `Escape`, `router.back()`) with shareable, deep-linkable URLs.",
      "Always enforce server-side auth and ownership checks in both the intercepted modal route and the standalone page reached on hard reload.",
    ],
    glossary: [
      {
        term: "Parallel Route Slot (`@slot`)",
        definition: {
          ar: "مجلد يبدأ بـ `@` يُصيَّر بالتوازي داخل التخطيط الأب كخاصية مسماة دون أن يظهر في عنوان URL.",
          en: "An `@`-prefixed folder rendered concurrently inside a parent layout as a named prop without affecting the URL path.",
        },
      },
      {
        term: "`default.tsx`",
        definition: {
          ar: "ملف احتياطي داخل الشق المتوازي يُعرض عند إعادة التحميل الكامل إذا لم يطابق الشق المسار الحالي، لمنع خطأ `404`.",
          en: "A fallback file rendered inside a parallel slot during a hard reload when Next.js cannot recover the slot's active sub-route, preventing `404` errors.",
        },
      },
      {
        term: "Intercepting Route (`(.)`, `(..)`, `(...)`)",
        definition: {
          ar: "مسار يعترض التنقل الناعم نحو مسار آخر ليعرضه داخل السياق الحالي (مثل نافذة منبثقة) مع الحفاظ على عنوان URL الحقيقي.",
          en: "A route convention that intercepts soft navigation to another route so it can render in the current layout context (such as a modal) while preserving the target URL.",
        },
      },
      {
        term: "Soft vs Hard Navigation",
        definition: {
          ar: "التنقل الناعم يحدث عبر `<Link>` ويحافظ على حالة الشقوق غير المطابقة، بينما التنقل الصلب (التحديث الكامل أو الرابط المباشر) يعيد بناء الشجرة من الخادم ويحتاج `default.tsx`.",
          en: "Soft navigation transitions client-side via `<Link>` and preserves unmatched slot state, whereas hard navigation reloads from the server and relies on `default.tsx`.",
        },
      },
      {
        term: "Deep Linking",
        definition: {
          ar: "القدرة على مشاركة رابط URL يشير مباشرةً إلى حالة أو مورد محدد بحيث يعمل عند فتحه في متصفح أو تبويب جديد دون فقدان المحتوى.",
          en: "The ability to share a URL pointing directly to a specific view or resource so opening it in a fresh tab renders the intended destination reliably.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Complete Parallel + Intercepting Route Modal reference (Next.js 15/16)
// File 1: app/courses/layout.tsx
import type { ReactNode } from "react";

interface CoursesLayoutProps {
  children: ReactNode;
  modal: ReactNode;
}

export default function CoursesLayout({ children, modal }: CoursesLayoutProps) {
  return (
    <div className="relative min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
      {modal}
    </div>
  );
}

// File 2: app/courses/@modal/default.tsx
export function ModalDefault() {
  return null;
}

// File 3: app/courses/@modal/(.)[slug]/page.tsx
import { notFound } from "next/navigation";

interface CoursePreview {
  slug: string;
  title: string;
  level: string;
}

async function getAuthorizedCoursePreview(
  slug: string,
): Promise<CoursePreview | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return {
    slug,
    title: "Next.js App Router Architecture",
    level: "Intermediate",
  };
}

export async function InterceptedCourseModal({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getAuthorizedCoursePreview(slug);
  if (!course) notFound();

  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 id="course-modal-heading" className="text-xl font-bold text-slate-900">
          {course.title}
        </h2>
        <p className="mt-2 text-sm text-slate-600">Level: {course.level}</p>
      </div>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "في شجرة المسارات `app/dashboard/@analytics/details/page.tsx` و`app/dashboard/@deadlines/page.tsx`، ماذا يحدث عند إجراء إعادة تحميل كامل (`F5`) على `/dashboard/details` إذا لم يوجد ملف `app/dashboard/@deadlines/default.tsx`؟",
        questionEn:
          "Given `app/dashboard/@analytics/details/page.tsx` and `app/dashboard/@deadlines/page.tsx`, what happens on a hard browser reload (`F5`) of `/dashboard/details` if `app/dashboard/@deadlines/default.tsx` does not exist?",
        optionsAr: [
          "يعرض Next.js ملف `app/dashboard/@deadlines/page.tsx` تلقائيًا كبديل",
          "يُرجع Next.js استجابة `404 Not Found` لأن الشق غير المطابق يفتقر إلى `default.tsx`",
          "يُخفي الشق `@deadlines` بصمت دون أي خطأ",
          "يتحول التطبيق تلقائيًا إلى التصيير على العميل (CSR)",
        ],
        optionsEn: [
          "Next.js automatically falls back to `app/dashboard/@deadlines/page.tsx`",
          "Next.js returns `404 Not Found` because the unmatched slot is missing `default.tsx`",
          "Next.js silently hides `@deadlines` with HTTP 200",
          "The route automatically switches to client-side rendering",
        ],
        answer: 1,
        explanationAr:
          "عند إعادة التحميل الكامل لا يملك Next.js حالة سابقة للشقوق غير المطابقة، لذا يتطلب وجود `default.tsx` داخل كل شق غير مطابق وإلا أعاد `404`.",
        explanationEn:
          "On hard reloads Next.js cannot recover prior unmatched slot state and renders `default.tsx`; if `default.tsx` is missing, it returns `404 Not Found`.",
      },
      {
        questionAr:
          "أي مسار ملف معترض يطابق `app/courses/[slug]/page.tsx` بنجاح عند وضعه داخل الشق `app/courses/@modal/`؟",
        questionEn:
          "Which intercepting route file path inside `app/courses/@modal/` correctly intercepts `app/courses/[slug]/page.tsx`?",
        optionsAr: [
          "`app/courses/@modal/(.)[slug]/page.tsx`",
          "`app/courses/@modal/(..)[slug]/page.tsx`",
          "`app/courses/@modal/(..)(..)[slug]/page.tsx`",
          "`app/courses/@modal/@[slug]/page.tsx`",
        ],
        optionsEn: [
          "`app/courses/@modal/(.)[slug]/page.tsx`",
          "`app/courses/@modal/(..)[slug]/page.tsx`",
          "`app/courses/@modal/(..)(..)[slug]/page.tsx`",
          "`app/courses/@modal/@[slug]/page.tsx`",
        ],
        answer: 0,
        explanationAr:
          "الشقوق المسماة `@modal` لا تُحسب ضمن مقاطع URL، لذا يقع `[slug]` في نفس مستوى المقطع ويتطلب البادئة `(.)`.",
        explanationEn:
          "Named slots like `@modal` do not count as URL segments, so `[slug]` is at the same segment level and uses `(.)`.",
      },
      {
        questionAr:
          "ما القيمة التي ينبغي أن يُعيدها عادةً ملف `app/courses/@modal/default.tsx` عند عدم وجود نافذة منبثقة نشطة؟",
        questionEn:
          "What should `app/courses/@modal/default.tsx` normally return when no modal route is active?",
        optionsAr: [
          "دالة `notFound()` دائمًا",
          "القيمة `null` كي لا يُعرض أي عنصر متراكب فوق الصفحة",
          "إعادة توجيه `redirect(\"/\")`",
          "نسخة مكررة من `app/courses/page.tsx`",
        ],
        optionsEn: [
          "Calling `notFound()` unconditionally",
          "`null` so no modal overlay renders when inactive",
          "Calling `redirect(\"/\")`",
          "A duplicate copy of `app/courses/page.tsx`",
        ],
        answer: 1,
        explanationAr:
          "إرجاع `null` من `@modal/default.tsx` يضمن بقاء الشق فارغًا دون أخطاء `404` عند زيارة `/courses` أو أي مسار آخر لا يطابق النافذة المنبثقة.",
        explanationEn:
          "Returning `null` from `@modal/default.tsx` keeps the modal slot empty with HTTP 200 whenever no intercepted modal route is matched.",
      },
      {
        questionAr:
          "لماذا لا يكفي التحقق من صلاحية المستخدم في الصفحة المعترضة `app/submissions/@modal/(.)[id]/page.tsx` وحدها عند حماية مورد خاص؟",
        questionEn:
          "Why is checking user authorization solely inside the intercepted modal `app/submissions/@modal/(.)[id]/page.tsx` insufficient for protecting a private resource?",
        optionsAr: [
          "لأن المسارات المعترضة لا تدعم `async/await`",
          "لأن إعادة التحميل الكامل أو فتح الرابط المباشر ينفّذ المسار المستقل `app/submissions/[id]/page.tsx` متجاوزًا النافذة المعترضة",
          "لأن `@modal` يعمل فقط في المتصفح ولا يملك وصولًا للخادم",
          "لأن Next.js يعطّل ملفات تعريف الارتباط داخل الشقوق المتوازية",
        ],
        optionsEn: [
          "Because intercepting routes do not support `async/await`",
          "Because hard reloads or direct links execute the standalone `app/submissions/[id]/page.tsx`, bypassing the intercepted modal completely",
          "Because `@modal` runs exclusively on the client",
          "Because Next.js strips cookies inside parallel slots",
        ],
        answer: 1,
        explanationAr:
          "المسار الكامل المستقل هو نقطة دخول مستقلة عند إعادة التحميل أو مشاركة الرابط؛ لذا يجب تطبيق التحقق نفسه على الخادم في كلا المسارين عبر طبقة وصول بيانات موحّدة.",
        explanationEn:
          "Hard reloads and direct deep links invoke the standalone route directly; both routes must enforce the exact same server-side authorization check.",
      },
    ],
  },
  {
    slug: "nextjs-rendering-ssg-isr-ppr",
    titleAr: "استراتيجيات التصيير: `SSG` و`SSR` و`ISR` و`Static Export`",
    titleEn: "Rendering strategies: SSG, SSR, ISR, and Static Export",
    summaryAr:
      "إتقان اختيار استراتيجية التصيير المثلى لكل مسار في Next.js 15/16 App Router: فهم محفّزات التحوّل من التصيير الساكن (`SSG`) إلى التصيير الديناميكي (`SSR`) مثل `cookies()` و`headers()`، وتطبيق إعادة التوليد الساكن التزايدي (`ISR`) الزمني والوسمي (`revalidateTag`)، وإعداد التصدير الساكن الكامل (`output: \"export\"` و`basePath`) للاستضافات الساكنة مثل GitHub Pages، واستيعاب التدفق والتصيير المسبق الجزئي (`PPR`) مع `<Suspense>` مع منع تسرب البيانات الخاصة داخل HTML الساكن.",
    summaryEn:
      "Mastering per-route rendering strategies in the Next.js 15/16 App Router: understanding static (`SSG`) vs dynamic (`SSR`) rendering triggers like `cookies()` and `headers()`, configuring time-based and tag-based Incremental Static Regeneration (`ISR`), shipping fully static builds with `output: \"export\"` and `basePath` for hosts like GitHub Pages, composing streaming and Partial Prerendering (`PPR`) shells with `<Suspense>`, and strictly preventing private user data from leaking into static HTML.",
    duration: "115 دقيقة",
    source:
      "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    prerequisitesAr: [
      "فهم مكوّنات الخادم (Server Components) وجلب البيانات والتخزين المؤقت في Next.js 15/16.",
      "معرفة المسارات الديناميكية و`generateStaticParams` وحدود `<Suspense>`.",
      "إلمام بأساسيات HTTP Caching (التخزين المؤقت على CDN وإعادة التحقق).",
    ],
    prerequisitesEn: [
      "Solid understanding of Server Components, data fetching, and caching defaults in Next.js 15/16.",
      "Familiarity with dynamic routes, `generateStaticParams`, and React `<Suspense>` boundaries.",
      "Foundational knowledge of HTTP caching, CDNs, and stale-while-revalidate semantics.",
    ],
    objectivesAr: [
      "التمييز الدقيق بين محفّزات التصيير الساكن (`SSG`) والتصيير الديناميكي (`SSR`) في Next.js 15/16 (`cookies()` و`headers()` و`searchParams` و`connection()`).",
      "تنفيذ إعادة التوليد الساكن التزايدي (`ISR`) بالطريقتين الزمنية والوسمية (`revalidateTag` و`revalidatePath`) لتحديث المحتوى دون إعادة بناء كاملة.",
      "تهيئة `next.config.ts` للتصدير الساكن الكامل (`output: \"export\"`) مع `basePath` و`images: { unoptimized: true }` للنشر على GitHub Pages.",
      "تطبيق نموذج القشرة الساكنة مع ثقوب البث الديناميكية (`<Suspense>` و`PPR`) ومنع تضمين أي بيانات شخصية خاصة في HTML مُصيَّر مسبقًا.",
    ],
    objectivesEn: [
      "Distinguish static (`SSG`) from dynamic (`SSR`) rendering triggers in Next.js 15/16 (`cookies()`, `headers()`, `searchParams`, `connection()`).",
      "Implement time-based and on-demand tag-based Incremental Static Regeneration (`ISR`) with `revalidateTag` and `revalidatePath`.",
      "Configure `next.config.ts` for Static Export (`output: \"export\"`) with `basePath` and `images: { unoptimized: true }` for static hosts like GitHub Pages.",
      "Design static-shell + `<Suspense>` streaming / Partial Prerendering (`PPR`) architectures while guaranteeing zero private user data enters static or shared cached HTML.",
    ],
    explanationAr: [
      "لا تفرض تطبيقات الويب الحديثة استراتيجية تصيير واحدة على جميع صفحاتها: فصفحة دليل المقررات العامة يمكن تصييرها مسبقًا لمرة واحدة وتوزيعها عبر CDN بسرعة شبه لحظية، بينما تحتاج لوحة درجات الطالب إلى بيانات شخصية محدثة عند كل طلب، وتحتاج مقالات المدونة إلى تحديث تلقائي عند تعديلها دون إعادة بناء آلاف الصفحات. يتيح لك Next.js App Router المزج بين **SSG** و**SSR** و**ISR** و**Streaming/PPR** على مستوى كل مسار بل وعلى مستوى أجزاء الصفحة الواحدة.",
      "بشكل افتراضي، يحاول Next.js تصيير كل مسار تصييرًا ساكنًا وقت البناء (**Static Rendering / SSG**) ما لم يكتشف استخدام **واجهة برمجية ديناميكية (Dynamic API)** تقرأ بيانات لا تُعرف إلا وقت الطلب، مثل `await cookies()` أو `await headers()` أو `await searchParams` أو `await connection()` أو استدعاء `fetch` غير مخزّن مؤقتًا. وفي Next.js 15 و16، أصبحت طلبات `fetch` غير مخزنة مؤقتًا افتراضيًا، مما يمنح المطور تحكمًا صريحًا وشفافًا في تحديد ما يُخزَّن مؤقتًا وما يُجلب حيًا.",
      "عندما يتجاوز حجم المحتوى آلاف الصفحات المتغيرة دوريًا، يقدّم **ISR (Incremental Static Regeneration)** حلًا متوازنًا يجمع سرعة الصفحات الساكنة مع حداثة البيانات، سواء بمهلة زمنية (`revalidate`) أو بإبطال فوري عند الطلب عبر الوسوم (`revalidateTag`). أما للمشاريع التي تُستضاف على خوادم ملفات ساكنة بالكامل مثل **GitHub Pages** دون خادم Node.js، فيتيح الخيار `output: \"export\"` توليد مجلد `out/` يحتوي على ملفات HTML وCSS وJS خالصة مع ضبط `basePath` لمسارات المستودعات الفرعية.",
      "وأخيرًا، يوحّد مفهوم **التدفق (Streaming)** و**التصيير المسبق الجزئي (Partial Prerendering / PPR)** أفضل ما في العالمين داخل مسار واحد: يُرسَل هيكل الصفحة الساكن (الترويسة، منهج الدرس، المحتوى العام) فورًا من الذاكرة المخبأة، بينما تتدفق الأجزاء الشخصية الديناميكية المغلفة داخل حدود `<Suspense>` بالتوازي عبر استجابة HTTP نفسها—مع الالتزام بقاعدة أمنية حاسمة: ألا تتسرب أي بيانات خاصة لمستخدم إلى HTML ساكن أو مخزّن مؤقتًا ومشترك بين الزوار.",
    ],
    explanationEn: [
      "Production web applications rarely fit a single rendering strategy: a public course catalog thrives on instant prebuilt HTML served from a CDN, a student gradebook requires fresh per-request authorization, and documentation pages benefit from updating on publish without rebuilding the entire site. The Next.js App Router lets you choose **SSG**, **SSR**, **ISR**, and **Streaming / Partial Prerendering** per route—and even per component boundary.",
      "By default, Next.js prerenders routes statically at build time (**SSG**) unless a route opts into **Dynamic Rendering (SSR)** by reading request-time information—such as `await cookies()`, `await headers()`, `await searchParams`, `await connection()`, or an uncached `fetch()`—or via `export const dynamic = \"force-dynamic\"`. In Next.js 15 and 16, `fetch()` is uncached by default, making caching opt-in explicit and predictable.",
      "When content changes periodically across hundreds or thousands of pages, **Incremental Static Regeneration (ISR)** serves cached HTML instantly and refreshes pages either on a time interval (`revalidate`) or immediately on demand via `revalidateTag()`. Conversely, when deploying to pure static hosts with no Node.js runtime—such as **GitHub Pages**—setting `output: \"export\"` compiles the app into standalone HTML/CSS/JS assets in `out/`, paired with `basePath` for repository subpaths.",
      "Looking even further, **Streaming** and **Partial Prerendering (PPR)** eliminate the all-or-nothing trade-off between static and dynamic routes: Next.js delivers an immediate prerendered static shell (navigation, layout, public lesson body) and streams personalized dynamic holes wrapped in `<Suspense>` over the same HTTP stream—always honoring the non-negotiable security boundary that private user data must never be baked into static or shared cached HTML.",
    ],
    sections: [
      {
        title: {
          ar: "التصيير الساكن (`SSG`) مقابل الديناميكي (`SSR`) ومحفّزات التحوّل",
          en: "Static (`SSG`) vs Dynamic (`SSR`) rendering and dynamic triggers",
        },
        paragraphs: {
          ar: [
            "يُصيّر Next.js المسار تصييرًا ساكنًا (`SSG`) وقت البناء (`next build`) عندما لا يعتمد المسار على أي بيانات خاصة بالطلب الوارد؛ وللمسارات الديناميكية مثل `/courses/[slug]` تُستخدم الدالة `generateStaticParams()` لتحديد قائمة الـ `slug` التي تُبنى مسبقًا في ملفات HTML جاهزة.",
            "بمجرد أن يستدعي مكوّن خادم داخل المسار أي دالة مرتبطة بالطلب مثل `await cookies()` أو `await headers()` أو `await connection()` (من `next/server`) أو يقرأ `await searchParams` أو يضبط `export const dynamic = \"force-dynamic\"`، يتحوّل ذلك المسار (أو حدود `<Suspense>` الخاصة به) إلى التصيير الديناميكي (`SSR`) عند كل طلب HTTP.",
          ],
          en: [
            "Next.js builds a route statically (`SSG`) during `next build` whenever its rendering does not depend on incoming request state. For dynamic segments such as `/courses/[slug]`, exporting `generateStaticParams()` enumerates the parameter combinations to prerender ahead of time.",
            "The moment a Server Component reads request-specific inputs—`await cookies()`, `await headers()`, `await searchParams`, `await connection()` (from `next/server`), an uncached `fetch()`, or `export const dynamic = \"force-dynamic\"`—Next.js switches that route (or its enclosing `<Suspense>` boundary) to request-time Dynamic Rendering (`SSR`).",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// 1. Static Route (SSG) with generateStaticParams
// app/courses/[slug]/page.tsx
import { notFound } from "next/navigation";

const PUBLIC_SLUGS = ["nextjs-app-router", "typescript-strict", "sql-fundamentals"] as const;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return PUBLIC_SLUGS.map((slug) => ({ slug }));
}

export default async function StaticCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!PUBLIC_SLUGS.includes(slug as (typeof PUBLIC_SLUGS)[number])) {
    notFound();
  }
  return <article className="prose"><h1>Course: {slug}</h1></article>;
}

// 2. Dynamic Route (SSR) triggered explicitly by cookies() / connection()
// app/account/grades/page.tsx
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";

export default async function DynamicGradesPage() {
  // Explicitly opts into request-time rendering in Next.js 15/16
  await connection();
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session_id")?.value;

  if (!sessionToken) {
    redirect("/login");
  }

  return (
    <section aria-label="Personal grades">
      <h1 className="text-2xl font-bold">My Verified Grades</h1>
      <p className="text-sm text-slate-600">Rendered fresh per authenticated request.</p>
    </section>
  );
}`,
          explanation: {
            ar: "المسار الأول يُبنى مرة واحدة وقت `next build` لجميع القيم المعلنة في `generateStaticParams`، بينما ينتقل المسار الثاني إلى `SSR` عند كل طلب لأنه يقرأ `connection()` و`cookies()` للتحقق من الجلسة الشخصية.",
            en: "The first route prerenders at build time via `generateStaticParams`, whereas the second opts into per-request `SSR` via `connection()` and `cookies()` to authenticate the visitor.",
          },
          expectedOutput:
            "`next build` marks `/courses/[slug]` as static (`●` SSG) and `/account/grades` as dynamic (`ƒ` SSR rendered on demand).",
        },
        table: {
          title: {
            ar: "مقارنة شاملة بين استراتيجيات التصيير في Next.js 15/16",
            en: "Comparison of rendering strategies in Next.js 15/16",
          },
          headers: {
            ar: ["الاستراتيجية", "وقت التصيير", "يتطلب خادم Node.js", "حداثة البيانات", "أنسب استخدام"],
            en: ["Strategy", "Render Timing", "Requires Node Server", "Data Freshness", "Best Fit"],
          },
          rows: [
            {
              cellsAr: [
                "`SSG` (ساكن)",
                "وقت البناء فقط (`next build`)",
                "لا (أو خادم اختياري)",
                "ثابت حتى البناء التالي",
                "صفحات التوثيق، التسويق، ومناهج الدروس الثابتة",
              ],
              cellsEn: [
                "`SSG` (Static)",
                "Build time only (`next build`)",
                "No (CDN / optional server)",
                "Frozen until next build",
                "Documentation, marketing pages, static curriculum",
              ],
            },
            {
              cellsAr: [
                "`ISR` (ساكن متجدد)",
                "وقت البناء + إعادة توليد بالخلفية أو بالوسم",
                "نعم (أو منصة تدعم ISR)",
                "شبه فورية عبر `revalidateTag` أو كل N ثانية",
                "دليل المقررات، المقالات، والصفحات العامة المتجددة",
              ],
              cellsEn: [
                "`ISR` (Incremental Static)",
                "Build time + background or on-demand refresh",
                "Yes (or ISR-capable host)",
                "Near-instant via `revalidateTag` or every N seconds",
                "Course catalogs, blogs, public listings updated via CMS",
              ],
            },
            {
              cellsAr: [
                "`SSR` (ديناميكي)",
                "عند كل طلب HTTP",
                "نعم",
                "فورية ومخصصة لكل مستخدم",
                "لوحات الطالب الخاصة، الدرجات، والمدفوعات",
              ],
              cellsEn: [
                "`SSR` (Dynamic)",
                "On every incoming HTTP request",
                "Yes",
                "Real-time and user-personalized",
                "Private student dashboards, grades, checkout",
              ],
            },
            {
              cellsAr: [
                "`Static Export`",
                "وقت البناء فقط إلى مجلد `out/`",
                "لا نهائيًا",
                "ثابت حتى إعادة النشر",
                "الاستضافة الساكنة مثل GitHub Pages وS3/CDN",
              ],
              cellsEn: [
                "`Static Export`",
                "Build time only into `out/`",
                "Never",
                "Frozen until next deploy",
                "Pure static hosting such as GitHub Pages or S3/CDN",
              ],
            },
            {
              cellsAr: [
                "`Streaming / PPR`",
                "قشرة ساكنة فورية + ثقوب `<Suspense>` ديناميكية",
                "نعم",
                "قشرة مخبأة + أجزاء شخصية حيّة",
                "صفحة درس عامة تتضمن شريط تقدم شخصي حي للطالب",
              ],
              cellsEn: [
                "`Streaming / PPR`",
                "Instant static shell + dynamic `<Suspense>` holes",
                "Yes",
                "Cached public shell + live personalized fragments",
                "Public lesson page with a live personal progress widget",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة التوليد الساكن التزايدي (`ISR`): الزمني والوسمي (`revalidateTag`)",
          en: "Incremental Static Regeneration (ISR): time-based and tag-based revalidation",
        },
        paragraphs: {
          ar: [
            "يسمح **ISR** بتحديث الصفحات المُصيَّرة مسبقًا بعد النشر دون إعادة بناء الموقع بالكامل. في النمط **الزمني (Time-based ISR)**، تعلن عن مدة صلاحية بالثواني عبر `export const revalidate = 300` أو عبر `fetch(url, { next: { revalidate: 300 } })`. خلال أول 300 ثانية تُخدم النسخة المخبأة فورًا؛ وبعد انقضائها، يحصل أول زائر على النسخة القديمة فورًا (Stale-While-Revalidate) بينما يُعيد Next.js بناء نسخة جديدة في الخلفية لبقية الزوار.",
            "أما في النمط **الوسمي عند الطلب (On-Demand Tag-based ISR)**—وهو الأفضل لأنظمة إدارة المحتوى وقواعد البيانات—فتُوسم استدعاءات `fetch` بـ `next: { tags: [\"courses\"] }`، وعند تعديل مقرر في الخادم أو عبر Webhook محمي بتوقيع سري تستدعي `revalidateTag(\"courses\", \"max\")` (أو `revalidatePath(\"/courses\")`) لإبطال الذاكرة المخبأة فورًا بدقة متناهية.",
          ],
          en: [
            "**ISR** refreshes prerendered pages in production without triggering a full site rebuild. With **time-based ISR**, setting `export const revalidate = 300` or `fetch(url, { next: { revalidate: 300 } })` serves cached HTML instantaneously for 300 seconds; the next request after expiry receives the cached copy immediately (stale-while-revalidate) while Next.js regenerates fresh HTML in the background.",
            "With **on-demand tag-based ISR**—preferred for CMS and database updates—you tag fetches using `next: { tags: [\"courses\"] }` and invoke `revalidateTag(\"courses\", \"max\")` (or `revalidatePath(\"/courses\")`) from a Server Action or an authenticated webhook handler immediately after content changes.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// app/catalog/page.tsx (Time + Tag-based ISR)
export const revalidate = 3600; // Fallback refresh every hour

interface CatalogCourse {
  slug: string;
  title: string;
  lessonsCount: number;
}

async function fetchPublicCatalog(): Promise<CatalogCourse[]> {
  const res = await fetch("https://api.sanad.example/v1/public/courses", {
    // Next.js 15/16 requires explicit opt-in for cached ISR fetches
    cache: "force-cache",
    next: {
      revalidate: 3600,
      tags: ["public-courses"],
    },
  });
  if (!res.ok) {
    throw new Error(\`Catalog fetch failed with HTTP \${res.status}\`);
  }
  return res.json() as Promise<CatalogCourse[]>;
}

// app/api/revalidate/courses/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

function verifySecretHeader(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.REVALIDATE_WEBHOOK_SECRET;
  if (!expectedSecret) {
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
  }

  const signature = request.headers.get("x-revalidate-secret");
  if (!verifySecretHeader(signature, expectedSecret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidateTag("public-courses", "max");
  return NextResponse.json({ revalidated: true, tag: "public-courses" });
}`,
          explanation: {
            ar: "يُوسم الجلب العام بوسم `public-courses` مع مهلة احتياطية قدرها ساعة، وتُتحقق نقطة `POST /api/revalidate/courses` من التوقيع السري بمقارنة آمنة زمنيًا (`timingSafeEqual`) قبل إبطال الوسم.",
            en: "Public catalog fetches opt into `force-cache` with the `public-courses` tag and a 1-hour fallback interval, while the webhook handler validates a server secret using `timingSafeEqual` before calling `revalidateTag`.",
          },
          expectedOutput:
            "Authenticated POST to `/api/revalidate/courses` returns `{ revalidated: true, tag: \"public-courses\" }` and immediately refreshes cached `/catalog` HTML on next visit.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة أداء: فضّل الإبطال بالوسم (`revalidateTag`) على الفترات الزمنية القصيرة جدًا",
            en: "Performance tip: prefer `revalidateTag` over ultra-short time intervals",
          },
          body: {
            ar: "تعيين `revalidate = 5` يُجبر الخادم على إعادة التصيير كل 5 ثوانٍ حتى لو لم يتغير المحتوى لأسابيع. استخدم مهلة طويلة (مثل 3600 ثانية) مع إبطال فوري بالوسم `revalidateTag` عند النشر الفعلي لتحقيق أقصى نسبة إصابة للذاكرة المخبأة (Cache Hit Ratio).",
            en: "Setting `revalidate = 5` churns server CPU every 5 seconds even when content stays unchanged for weeks. Pair a generous fallback interval (e.g., 3600s) with `revalidateTag` triggered on publish for maximum cache hit ratio and instant freshness.",
          },
        },
      },
      {
        title: {
          ar: "التصدير الساكن الكامل (`output: \"export\"`) و`basePath` للاستضافات الساكنة مثل GitHub Pages",
          en: "Static Export (`output: \"export\"`) and `basePath` for static hosts like GitHub Pages",
        },
        paragraphs: {
          ar: [
            "عندما ترغب في استضافة تطبيق Next.js على خدمة ملفات ساكنة مجانية أو CDN خالص مثل **GitHub Pages** دون تشغيل خادم Node.js، أضف `output: \"export\"` في `next.config.ts`. عند تشغيل `next build`، ينتج Next.js مجلد `out/` متكاملًا يحتوي على ملفات `index.html` لكل مسار ساكن وملفات JavaScript وCSS الخاصة به.",
            "عند النشر على مسار فرعي مثل `https://username.github.io/sanad-academy`، يجب ضبط **`basePath`** (ويمكن إقرانه بـ `trailingSlash: true` ليتوافق مع بحث خوادم GitHub Pages عن `route/index.html`)، كما يجب ضبط **`images: { unoptimized: true }`** لأن خادم تحسين الصور المدمج في Next.js غير متوفر في الاستضافة الساكنة. وتذكّر أن التصدير الساكن لا يدعم الميزات المعتمدة على خادم حي مثل `cookies()` و`headers()` وServer Actions وMiddleware/Proxy و`dynamicParams = true`.",
          ],
          en: [
            "When hosting a Next.js site on pure static infrastructure such as **GitHub Pages** without a Node.js server, configure `output: \"export\"` in `next.config.ts`. Running `next build` emits a self-contained `out/` directory of static HTML, CSS, and JavaScript files ready to upload anywhere.",
            "For repository subpaths like `https://username.github.io/sanad-academy`, set **`basePath`** (often paired with `trailingSlash: true` so static hosts resolve `/courses/` cleanly to `/courses/index.html`) and **`images: { unoptimized: true }`** because Next.js's server-side Image Optimization API is unavailable without a Node runtime. Static Export disallows request-time server features including `cookies()`, `headers()`, Server Actions, Middleware/Proxy, and dynamic runtime route generation.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// next.config.ts — Dual-mode configuration supporting Static Export (GitHub Pages)
import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Emit pure HTML/CSS/JS to ./out when deploying to GitHub Pages
  ...(isStaticExport ? { output: "export" } : {}),
  // Mount all <Link> routes and static assets under /sanad-academy when set
  ...(basePath ? { basePath } : {}),
  trailingSlash: isStaticExport,
  images: {
    // Required under output: "export" unless using a custom external image loader
    unoptimized: isStaticExport,
  },
};

export default nextConfig;

// Every dynamic segment under output: "export" MUST pre-declare all params:
// app/lessons/[slug]/page.tsx
export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return [
    { slug: "nextjs-app-router-architecture" },
    { slug: "nextjs-rendering-ssg-isr-ppr" },
  ];
}`,
          explanation: {
            ar: "يتيح هذا الإعداد تشغيل `STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/sanad-academy pnpm build` لإنتاج مجلد `out/` متوافق تمامًا مع GitHub Pages، بينما يبقي التطوير المحلي والخوادم الكاملة تعمل بمرونة دون تعديل الشيفرة.",
            en: "Running `STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/sanad-academy pnpm build` produces a GitHub Pages-ready `out/` folder with rewritten `<Link>` paths and unoptimized images while keeping standard Node deployments untouched.",
          },
          expectedOutput:
            "Generates `out/index.html`, `out/lessons/nextjs-rendering-ssg-isr-ppr/index.html`, and prefixed `_next/static/*` URLs under `/sanad-academy`.",
        },
      },
      {
        title: {
          ar: "التدفق (`Streaming`) والتصيير المسبق الجزئي (`PPR`) مع `<Suspense>` وحدود الأمان",
          en: "Streaming, Partial Prerendering (`PPR`) concepts with `<Suspense>`, and caching security",
        },
        paragraphs: {
          ar: [
            "تقليديًا، إذا كانت صفحة مقرر تعليمي تحتوي على 95% محتوى عامًا مشتركًا و5% فقط بيانات خاصة بالطالب (مثل شارة \"مُكمَل\" في الزاوية)، كان استدعاء `await cookies()` لإظهار تلك الشارة يُجبر الصفحة بأكملها على التحول إلى `SSR` بطيء في كل طلب. يعالج **التدفق مع `<Suspense>`** ونموذج **التصيير المسبق الجزئي (Partial Prerendering / PPR)** في Next.js 15/16 هذه المعضلة عبر فصل **القشرة الساكنة (Static Shell)** عن **الثقوب الديناميكية (Dynamic Holes)**.",
            "بوضع المكوّن الذي يقرأ `cookies()` أو يجلب التقدم الشخصي داخل `<Suspense fallback={<ProgressSkeleton />}>`، يستطيع Next.js إرسال القشرة الساكنة كاملةً فورًا (مع سرعة LCP ممتازة)، ثم بث HTML الخاص بالجزء الشخصي بمجرد انتهاء الاستعلام. ومن الناحية الأمنية، هذا الفصل حاسم: يجب أن تبقى القشرة الساكنة خالية تمامًا من أي بيانات مستخدم خاصة أو رموز جلسة أو معلومات تعريف شخصية (PII)، وألا يُستدعى أي محتوى خاص داخل صفحة `SSG` أو `ISR` أو `output: \"export\"` أبدًا.",
          ],
          en: [
            "Traditionally, if a course page was 95% shared public curriculum and 5% personalized student state (such as a \"Completed\" badge), calling `await cookies()` for that badge forced the entire route into per-request `SSR`. **Streaming with `<Suspense>`** and **Partial Prerendering (PPR)** in Next.js 15/16 break that bottleneck by separating a prerendered **static shell** from streamed **dynamic holes**.",
            "By isolating the component that calls `await cookies()` inside `<Suspense fallback={<ProgressSkeleton />}>`, Next.js delivers the static shell immediately for fast Time-to-First-Byte and LCP, then streams the personalized fragment over the same HTTP response as soon as it resolves. Security-wise, this separation is mandatory: static shells, ISR caches, and `output: \"export\"` HTML are shared across all visitors and must never contain private user data, PII, or session state.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/courses/[slug]/page.tsx — Static public shell + Dynamic <Suspense> hole
import { Suspense } from "react";
import { cookies } from "next/headers";

interface PublicCourse {
  slug: string;
  title: string;
  syllabus: string[];
}

// Dynamic Server Component: isolated inside <Suspense> so it never pollutes static HTML
async function StudentEnrollmentBadge({ slug }: { slug: string }) {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("session_id")?.value;

  if (!sessionId) {
    return (
      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
        Sign in to track progress
      </span>
    );
  }

  const completed = await checkStudentCompletion(sessionId, slug);
  return (
    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
      {completed ? "Completed" : "In Progress"}
    </span>
  );
}

export default async function CourseLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await fetchPublicCourseCached(slug);

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-slate-900">{course.title}</h1>
        <Suspense
          fallback={
            <span
              role="status"
              aria-label="Checking enrollment status"
              className="h-6 w-28 animate-pulse rounded-full bg-slate-200"
            />
          }
        >
          <StudentEnrollmentBadge slug={slug} />
        </Suspense>
      </div>
      <ul className="list-disc space-y-2 ps-6 text-slate-700">
        {course.syllabus.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  );
}

declare function fetchPublicCourseCached(slug: string): Promise<PublicCourse>;
declare function checkStudentCompletion(sessionId: string, slug: string): Promise<boolean>;`,
          explanation: {
            ar: "يبقى عنوان المقرر والمنهج الدراسي جزءًا من القشرة الساكنة العامة، بينما يتدفق مكوّن `StudentEnrollmentBadge` ديناميكيًا لكل طالب داخل `<Suspense>` دون تخزين حالته الخاصة في الذاكرة المخبأة العامة.",
            en: "The public course title and syllabus remain part of the cacheable static shell, while `StudentEnrollmentBadge` streams dynamically per request inside `<Suspense>` without leaking personal state into shared caches.",
          },
          expectedOutput:
            "Streams static heading and syllabus immediately with a pulse badge placeholder, then swaps in the authenticated user's completion status without caching private data.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: لا تضع أي بيانات شخصية خاصة داخل `SSG` أو `ISR` أو `Static Export`",
            en: "Security rule: never bake private user data into SSG, ISR, or Static Export HTML",
          },
          body: {
            ar: "كل ملف HTML ينتجه `SSG` أو `ISR` أو `output: \"export\"` يُعد موردًا عامًا مشتركًا يُخزَّن على CDN ويُوزَّع على جميع الزوار. تضمين بيانات مستخدم خاصة (كالبريد الإلكتروني أو الدرجات أو مفاتيح API) داخل صفحة مخزّنة مؤقتًا—أو إجبار مسار يحتوي على بيانات خاصة على `export const dynamic = \"force-static\"`—يؤدي إلى ثغرة تسريب بيانات بين المستخدمين (Cross-User Cache Leak). اعزل كل بيانات خاصة داخل مسار ديناميكي أو ثقب `<Suspense>` غير مخبأ يتحقق من الجلسة عند كل طلب.",
            en: "HTML produced by `SSG`, `ISR`, or `output: \"export\"` is a shared public artifact cached at the CDN edge for every visitor. Baking private user fields (emails, grades, tokens) into prerendered pages—or forcing `export const dynamic = \"force-static\"` on authenticated queries—causes severe cross-user cache leaks. Keep private data strictly inside uncached dynamic routes or request-time `<Suspense>` boundaries.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استدعاء `cookies()` أو `headers()` مباشرةً داخل `app/layout.tsx` الجذري",
          en: "Calling `cookies()` or `headers()` directly in the root `app/layout.tsx`",
        },
        body: {
          ar: "لأن التخطيط الجذري يلتف حول كل صفحة في التطبيق، فإن استدعاء `await cookies()` في المستوى الأعلى منه دون عزله داخل `<Suspense>` يدفع كامل التطبيق إلى `SSR` ديناميكي ويُلغي فوائد `SSG` و`ISR` ويُفشل بناء `output: \"export\"`. انقل قراءة الجلسة إلى مكوّن خادم فرعي مغلَّف بـ `<Suspense>` أو إلى المسارات الخاصة فقط.",
          en: "Because the root layout wraps every route in the app, calling `await cookies()` directly at its top level without a `<Suspense>` boundary opts the entire site into dynamic `SSR`, disables `SSG`/`ISR`, and breaks `output: \"export\"` builds. Isolate session reads inside a `<Suspense>`-wrapped child component or private routes only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان `images: { unoptimized: true }` أو `basePath` عند النشر على GitHub Pages",
          en: "Forgetting `images: { unoptimized: true }` or `basePath` when exporting to GitHub Pages",
        },
        body: {
          ar: "عند تفعيل `output: \"export\"` يفشل البناء إذا استُخدم مكوّن `<Image>` دون `unoptimized: true` أو محمّل مخصص، كما تنكسر روابط الملفات الثابتة وملفات CSS إذا نُشر الموقع في مسار فرعي مثل `/repo-name` دون تحديد `basePath`. تحقق دائمًا من المجلد `out/` محليًا قبل النشر.",
          en: "With `output: \"export\"`, `next build` fails when using `next/image` unless `images: { unoptimized: true }` (or a custom loader) is configured, and stylesheets/assets break with 404s on repository subpaths without `basePath`. Always inspect and serve the generated `out/` output before deploying.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إعداد `next.config.ts` ومسار دروس ساكن للنشر على GitHub Pages",
          en: "Exercise 1: Configure `next.config.ts` and a static lesson route for GitHub Pages",
        },
        prompt: {
          ar: "اكتب إعدادًا في `next.config.ts` يفعّل `output: \"export\"` و`basePath: \"/sanad-academy\"` و`images: { unoptimized: true }` و`trailingSlash: true`، ثم اكتب صفحة `app/guides/[slug]/page.tsx` تستخدم `generateStaticParams()` و`dynamicParams = false`.",
          en: "Write a `next.config.ts` enabling `output: \"export\"`, `basePath: \"/sanad-academy\"`, `images: { unoptimized: true }`, and `trailingSlash: true`, alongside `app/guides/[slug]/page.tsx` using `generateStaticParams()` and `dynamicParams = false`.",
        },
        requirements: {
          ar: [
            "استخدم النوع `NextConfig` من `next` بـ TypeScript الصارم.",
            "حدّد `export const dynamicParams = false;` لمنع محاولة توليد مسارات غير معروفة وقت التشغيل.",
            "انتظر `params` بشكل غير متزامن (`Promise<{ slug: string }>`).",
            "تجنّب استدعاء أي واجهة ديناميكية مثل `cookies()` أو `headers()`.",
          ],
          en: [
            "Type the config strictly with `NextConfig` from `next`.",
            "Export `dynamicParams = false` so unknown slugs never attempt runtime generation.",
            "Await `params` typed as `Promise<{ slug: string }>`.",
            "Avoid dynamic server APIs such as `cookies()` or `headers()`.",
          ],
        },
        hint: {
          ar: "كل مسار ديناميكي داخل تطبيق `output: \"export\"` يجب أن يصدّر `generateStaticParams` وإلا أوقف `next build` عملية التصدير.",
          en: "Every dynamic route in an `output: \"export\"` project must export `generateStaticParams` or `next build` will abort.",
        },
        solution: {
          language: "tsx",
          code: `// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/sanad-academy",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

// app/guides/[slug]/page.tsx
import { notFound } from "next/navigation";

const GUIDES = [
  { slug: "routing", title: "App Router Routing" },
  { slug: "static-export", title: "Deploying Static Exports" },
] as const;

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-2xl space-y-4 p-6">
      <h1 className="text-3xl font-bold text-slate-900">{guide.title}</h1>
      <p className="text-slate-600">
        Prerendered statically for zero-server GitHub Pages hosting.
      </p>
    </article>
  );
}`,
          explanation: {
            ar: "يُنتج هذا الإعداد مجلد `out/` كاملًا يعمل على GitHub Pages تحت المسار `/sanad-academy` دون أي تبعية لخادم Node.js.",
            en: "This configuration emits a complete `out/` directory ready for GitHub Pages under `/sanad-academy` with zero Node.js server requirement.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فصل المحتوى العام بـ ISR عن حالة المستخدم الحية داخل `<Suspense>`",
          en: "Exercise 2: Separate ISR public data from live user state inside `<Suspense>`",
        },
        prompt: {
          ar: "أعد هيكلة صفحة مقرر بحيث يُجلب المحتوى العام باستخدام `fetch` مخبأ بوسم `course:${slug}` ومهلة `revalidate: 1800`، بينما تُعرض حالة الاشتراك الخاصة بالمستخدم داخل مكوّن خادم منفصل مغلّف بـ `<Suspense>` يقرأ `cookies()` دون تسريب بيانات المستخدم للذاكرة المخبأة العامة.",
          en: "Refactor a course page so public syllabus data is fetched with `cache: \"force-cache\"` and `next: { revalidate: 1800, tags: [\`course:\${slug}\`] }`, while personalized enrollment status streams from a `<Suspense>`-wrapped Server Component reading `cookies()`.",
        },
        requirements: {
          ar: [
            "فعّل التخزين المؤقت الصريح (`cache: \"force-cache\"`) مع الوسم `course:${slug}`.",
            "اعزل قراءة `await cookies()` داخل مكوّن فرعي مخصص مغلّف بـ `<Suspense>`.",
            "قدّم مؤشر تحميل ميسّر (`role=\"status\"`) كـ `fallback` لـ `<Suspense>`.",
            "لا تُمرّر قيمة ملف تعريف الارتباط الخام إلى مكوّن عميل أو إلى استجابة HTML عامة.",
          ],
          en: [
            "Opt into explicit ISR caching (`cache: \"force-cache\"`) with the `course:${slug}` tag.",
            "Isolate `await cookies()` inside a dedicated child Server Component wrapped in `<Suspense>`.",
            "Provide an accessible `fallback` with `role=\"status\"`.",
            "Never pass raw session cookie values to Client Components or shared static HTML.",
          ],
        },
        hint: {
          ar: "مرّر فقط المعرّف العام `slug` إلى المكوّن الفرعي `EnrollmentBanner`، ودع المكوّن الفرعي يقرأ `await cookies()` بنفسه داخل `<Suspense>`.",
          en: "Pass only the public `slug` prop into `EnrollmentBanner`, and let that child component call `await cookies()` inside `<Suspense>`.",
        },
        solution: {
          language: "tsx",
          code: `// app/courses/[slug]/page.tsx
import { Suspense } from "react";
import { cookies } from "next/headers";

interface CourseData {
  slug: string;
  title: string;
  summary: string;
}

async function getPublicCourse(slug: string): Promise<CourseData> {
  const response = await fetch(\`https://api.sanad.example/v1/courses/\${encodeURIComponent(slug)}\`, {
    cache: "force-cache",
    next: {
      revalidate: 1800,
      tags: [\`course:\${slug}\`],
    },
  });
  if (!response.ok) {
    throw new Error("Unable to load public course");
  }
  return response.json() as Promise<CourseData>;
}

async function EnrollmentBanner({ slug }: { slug: string }) {
  const cookieStore = await cookies();
  const hasSession = Boolean(cookieStore.get("session_id")?.value);

  return (
    <div className="rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
      {hasSession
        ? \`Your live progress for \${slug} is synced.\`
        : "Sign in to save your lesson progress."}
    </div>
  );
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getPublicCourse(slug);

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-3xl font-bold text-slate-900">{course.title}</h1>
      <p className="text-slate-700">{course.summary}</p>
      <Suspense
        fallback={
          <div
            role="status"
            aria-label="Loading enrollment banner"
            className="h-12 animate-pulse rounded-lg bg-slate-200"
          />
        }
      >
        <EnrollmentBanner slug={slug} />
      </Suspense>
    </main>
  );
}`,
          explanation: {
            ar: "يستفيد المقرر العام من سرعة ISR وإمكانية إبطاله بوسم محدد، بينما تبقى حالة الجلسة محصورة داخل حدود `<Suspense>` الديناميكية دون تسرب.",
            en: "Public course content benefits from tag-based ISR while session-dependent UI stays strictly confined to the dynamic `<Suspense>` boundary.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يحاول Next.js تصيير المسارات ساكنًا (`SSG`) افتراضيًا، ويتحوّل إلى `SSR` عند استخدام `cookies()` أو `headers()` أو `searchParams` أو `connection()` أو `fetch` غير مخبأ.",
      "يجمع `ISR` بين سرعة HTML الساكن وتحديث البيانات دون إعادة بناء كاملة عبر `revalidate` الزمني أو الإبطال الفوري بالوسم `revalidateTag`.",
      "يتطلب النشر على استضافات ساكنة مثل GitHub Pages تفعيل `output: \"export\"` مع `basePath` و`images: { unoptimized: true }` و`generateStaticParams`.",
      "يمكّن التدفق و`PPR` عبر `<Suspense>` من إرسال قشرة ساكنة فورية مع بث الثقوب الشخصية الديناميكية بالتوازي.",
      "لا تُضمّن أبدًا بيانات مستخدم خاصة أو أسرارًا في `SSG` أو `ISR` أو `output: \"export\"` منعًا لتسرب البيانات بين المستخدمين.",
    ],
    takeawaysEn: [
      "Next.js defaults to Static Rendering (`SSG`) and opts into Dynamic Rendering (`SSR`) when reading `cookies()`, `headers()`, `searchParams`, `connection()`, or uncached fetches.",
      "`ISR` combines static speed with live freshness via time-based `revalidate` or instant on-demand `revalidateTag` invalidation.",
      "Static hosts like GitHub Pages require `output: \"export\"`, `basePath`, `images: { unoptimized: true }`, and `generateStaticParams` for dynamic routes.",
      "Streaming and Partial Prerendering (`PPR`) with `<Suspense>` serve an instant static shell while streaming dynamic personalized holes in parallel.",
      "Never bake private user data, PII, or secrets into `SSG`, `ISR`, or `Static Export` HTML.",
    ],
    glossary: [
      {
        term: "SSG (Static Site Generation)",
        definition: {
          ar: "تصيير المسار إلى ملفات HTML وبيانات RSC مرة واحدة وقت البناء (`next build`) وتوزيعها مباشرةً من الذاكرة المخبأة أو CDN.",
          en: "Prerendering a route's HTML and RSC payload once at build time (`next build`) so it can be served instantaneously from a CDN.",
        },
      },
      {
        term: "ISR (Incremental Static Regeneration)",
        definition: {
          ar: "تحديث الصفحات المُصيَّرة مسبقًا في الإنتاج بمهلة زمنية (`revalidate`) أو عند الطلب بالوسوم (`revalidateTag`) دون إعادة بناء التطبيق بأكمله.",
          en: "Updating prerendered static pages in production after a time window (`revalidate`) or on demand via cache tags (`revalidateTag`) without a full rebuild.",
        },
      },
      {
        term: "Static Export (`output: \"export\"`)",
        definition: {
          ar: "وضع بناء يولّد موقعًا ساكنًا خالصًا داخل مجلد `out/` يعمل على خوادم الملفات الساكنة مثل GitHub Pages دون خادم Node.js.",
          en: "A build mode that outputs pure static HTML/CSS/JS files into `out/` for zero-server static hosts such as GitHub Pages.",
        },
      },
      {
        term: "Partial Prerendering (PPR)",
        definition: {
          ar: "نموذج تصيير يجمع قشرة صفحة ساكنة فورية مع أجزاء ديناميكية تتدفق عند الطلب داخل حدود `<Suspense>` في استجابة HTTP واحدة.",
          en: "A hybrid rendering model that delivers an instant prerendered static shell while streaming request-time dynamic holes inside `<Suspense>` boundaries.",
        },
      },
      {
        term: "`basePath`",
        definition: {
          ar: "بادئة مسار في `next.config.ts` تُضاف تلقائيًا لجميع روابط `<Link>` والأصول عند استضافة التطبيق تحت مسار فرعي مثل `/sanad-academy`.",
          en: "A URL prefix in `next.config.ts` automatically prepended to `<Link>` routes and static assets when hosting under a subpath like `/sanad-academy`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Rendering strategies architecture reference (Next.js 15/16)
// 1. next.config.ts — Static Export + GitHub Pages basePath
import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "true";

export const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export", trailingSlash: true } : {}),
  ...(process.env.NEXT_PUBLIC_BASE_PATH
    ? { basePath: process.env.NEXT_PUBLIC_BASE_PATH }
    : {}),
  images: {
    unoptimized: staticExport,
  },
};

// 2. Hybrid ISR + <Suspense> Streaming page
import { Suspense } from "react";
import { cookies } from "next/headers";

export const revalidate = 3600;

async function LiveUserGreeting() {
  const cookieStore = await cookies();
  const displayName = cookieStore.get("display_name")?.value;
  return (
    <p className="text-sm font-medium text-sky-800">
      {displayName ? \`Welcome back, \${displayName}\` : "Welcome, Guest"}
    </p>
  );
}

export default async function AcademyHomePage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-3xl font-bold text-slate-900">Sanad Academy</h1>
      <Suspense fallback={<div className="h-5 w-44 animate-pulse rounded bg-slate-200" />}>
        <LiveUserGreeting />
      </Suspense>
    </main>
  );
}`,
    quiz: [
      {
        questionAr:
          "أيّ من الاستدعاءات التالية يُعد مُحفّزًا صريحًا لتحويل مسار في Next.js 15/16 من التصيير الساكن (`SSG`) إلى التصيير الديناميكي (`SSR`)؟",
        questionEn:
          "Which of the following explicitly triggers Dynamic Rendering (`SSR`) instead of Static Rendering (`SSG`) in Next.js 15/16?",
        optionsAr: [
          "استخدام `generateStaticParams()` في مسار `[slug]`",
          "استدعاء `await cookies()` أو `await headers()` أو `await connection()` داخل مكوّن الخادم",
          "استخدام مكوّن `<Link>` من `next/link`",
          "تصدير كائن `metadata` ثابت في `page.tsx`",
        ],
        optionsEn: [
          "Exporting `generateStaticParams()` in a `[slug]` route",
          "Calling `await cookies()`, `await headers()`, or `await connection()` in a Server Component",
          "Rendering `<Link>` from `next/link`",
          "Exporting a static `metadata` object in `page.tsx`",
        ],
        answer: 1,
        explanationAr:
          "الدوال المرتبطة بالطلب مثل `cookies()` و`headers()` و`connection()` لا تتوفر قيمها وقت البناء، لذا تحوّل المسار (أو حدود `<Suspense>` الخاصة به) إلى التصيير وقت الطلب.",
        explanationEn:
          "Request-time APIs like `cookies()`, `headers()`, and `connection()` depend on incoming HTTP requests, opting the route or `<Suspense>` boundary into dynamic rendering.",
      },
      {
        questionAr:
          "عند نشر تطبيق Next.js باستخدام `output: \"export\"` على GitHub Pages في المسار `/sanad-academy`، ما الإعدادان الأساسيان اللازمان لعمل الروابط والصور بشكل سليم؟",
        questionEn:
          "When deploying a Next.js app with `output: \"export\"` to GitHub Pages under `/sanad-academy`, which two config options are essential for assets and `next/image` to work?",
        optionsAr: [
          "`dynamic: \"force-dynamic\"` و`revalidate: 60`",
          "`basePath: \"/sanad-academy\"` و`images: { unoptimized: true }`",
          "`runtime: \"edge\"` و`cookies: true`",
          "`experimental.serverActions: true` و`middleware: true`",
        ],
        optionsEn: [
          "`dynamic: \"force-dynamic\"` and `revalidate: 60`",
          "`basePath: \"/sanad-academy\"` and `images: { unoptimized: true }`",
          "`runtime: \"edge\"` and `cookies: true`",
          "`experimental.serverActions: true` and `middleware: true`",
        ],
        answer: 1,
        explanationAr:
          "يضبط `basePath` بادئة المسارات والأصول للمستودع الفرعي، بينما يعطّل `images: { unoptimized: true }` الحاجة لخادم تحسين الصور غير الموجود على GitHub Pages.",
        explanationEn:
          "`basePath` prefixes routes and assets for the subpath, while `images: { unoptimized: true }` avoids requiring Next.js's Node.js Image Optimization server.",
      },
      {
        questionAr:
          "كيف يحسّن نمط التدفق والتصيير المسبق الجزئي (`PPR`) مع `<Suspense>` أداء صفحة مقرر عام تحتوي على شارة تقدم شخصية للطالب؟",
        questionEn:
          "How do Streaming and Partial Prerendering (`PPR`) with `<Suspense>` improve a public course page that includes a personalized student progress badge?",
        optionsAr: [
          "بحذف شارة التقدم الشخصية من الخادم تمامًا",
          "بإرسال القشرة الساكنة العامة فورًا من الذاكرة المخبأة مع بث مكوّن الشارة الديناميكي فقط عند الطلب داخل `<Suspense>`",
          "بتخزين شارة الطالب الأول في CDN وعرضها لكل الزوار اللاحقين",
          "بإجبار المتصفح على تنزيل قاعدة البيانات كاملة",
        ],
        optionsEn: [
          "By removing the personalized progress badge from the server completely",
          "By serving the public static shell immediately from cache while streaming only the dynamic badge inside `<Suspense>` per request",
          "By caching the first student's badge on the CDN for all subsequent visitors",
          "By downloading the full database into the browser",
        ],
        answer: 1,
        explanationAr:
          "يتيح `<Suspense>` إرسال الهيكل العام الساكن فورًا مع عزل الجزء الشخصي ليتدفق حيًا لكل مستخدم دون تلوث الذاكرة المخبأة العامة.",
        explanationEn:
          "`<Suspense>` lets Next.js deliver the cached static shell immediately while streaming the personalized component per request without polluting shared caches.",
      },
      {
        questionAr:
          "ما الخطر الأمني الرئيسي عند تضمين بيانات مستخدم مسجّل الدخول داخل صفحة تستخدم `ISR` أو `SSG`؟",
        questionEn:
          "What is the primary security risk of rendering authenticated user data inside an `ISR` or `SSG` cached page?",
        optionsAr: [
          "تباطؤ تجميع CSS بواسطة Tailwind",
          "تسرب بيانات المستخدم الخاصة إلى مستخدمين آخرين عبر الذاكرة المخبأة المشتركة أو ملفات HTML الساكنة",
          "توقّف خطاف `useState` عن العمل في المتصفح",
          "زيادة حجم ملف `tsconfig.json`",
        ],
        optionsEn: [
          "Slower Tailwind CSS compilation",
          "Cross-user data leakage where private user data is served to other visitors from shared static/ISR HTML",
          "Disabling React `useState` in the browser",
          "Increasing the size of `tsconfig.json`",
        ],
        answer: 1,
        explanationAr:
          "مخرجات `SSG` و`ISR` و`Static Export` مشتركة بين جميع الزوار، لذا فإن طباعة بيانات شخصية داخلها يكشف خصوصية المستخدم لأي زائر لاحق.",
        explanationEn:
          "`SSG`, `ISR`, and `Static Export` HTML artifacts are shared across all visitors; baking private data into them exposes one user's data to others.",
      },
    ],
  },
  {
    slug: "nextjs-database-orm-transactions",
    titleAr: "قواعد البيانات والـORM والمعاملات في Next.js",
    titleEn: "Databases, ORMs, and transactions in Next.js",
    summaryAr:
      "هندسة طبقة وصول آمنة ومستقرة لقواعد البيانات في Next.js 15/16 App Router: إدارة تجميع الاتصالات (Connection Pooling) ونمط الكائن الوحيد عبر `globalThis` لتجنب استنزاف الاتصالات أثناء إعادة التحميل الساخن (HMR)، وكتابة الاستعلامات المُعامَلة (Parameterized Queries) لمنع حقن SQL، وتنفيذ معاملات ACID الذرية لحماية التسجيل والرصيد من حالات السباق (Race Conditions)، مع عزل أسرار قاعدة البيانات بحزمة `server-only` ومنع استخدام `NEXT_PUBLIC_` نهائيًا.",
    summaryEn:
      "Engineering a reliable, secure database layer in the Next.js 15/16 App Router: managing PostgreSQL connection pooling and the `globalThis` singleton pattern to survive development HMR without exhausting connections, writing parameterized queries and strict DTO projections to eliminate SQL injection, executing atomic ACID transactions with row locking to prevent race conditions, and locking database credentials strictly server-side with `server-only` and never `NEXT_PUBLIC_`.",
    duration: "120 دقيقة",
    source: "https://nextjs.org/docs/app/guides/data-security",
    prerequisitesAr: [
      "فهم مكوّنات الخادم وRoute Handlers وServer Actions في Next.js 15/16.",
      "معرفة أساسيات قواعد البيانات العلائقية (PostgreSQL وSQL والمفاتيح الأساسية والأجنبية).",
      "إتقان TypeScript بالوضع الصارم ومعالجة الأخطاء بـ `try / catch / finally`.",
    ],
    prerequisitesEn: [
      "Solid understanding of Server Components, Route Handlers, and Server Actions in Next.js 15/16.",
      "Foundational knowledge of relational databases (PostgreSQL, SQL, primary/foreign keys).",
      "Proficiency in strict TypeScript and structured error handling with `try / catch / finally`.",
    ],
    objectivesAr: [
      "إعداد مجمّع اتصالات (Connection Pool) أو عميل ORM باستخدام نمط الكائن الوحيد عبر `globalThis` لمنع تسرب الاتصالات أثناء التطوير.",
      "كتابة استعلامات مُعامَلة (`$1, $2` أو استعلامات ORM مقيدة) مع قوائم بيضاء للفرز لمنع هجمات حقن SQL تمامًا.",
      "تنفيذ معاملات قاعدة بيانات ذرية (`BEGIN` / `COMMIT` / `ROLLBACK`) مع قفل الصفوف (`FOR UPDATE`) لمنع حالات السباق (TOCTOU).",
      "تطبيق طبقة وصول بيانات (`DAL`) محمية بـ `import \"server-only\"` وإسقاط DTO وتنقية رسائل الأخطاء وعزل `DATABASE_URL` عن حزمة العميل.",
    ],
    objectivesEn: [
      "Configure a PostgreSQL connection pool or ORM client with the `globalThis` singleton pattern so development HMR never exhausts `max_connections`.",
      "Write parameterized SQL queries (`$1, $2` or ORM bound queries) with strict allowlists for dynamic sorting to eliminate SQL injection.",
      "Implement atomic ACID database transactions (`BEGIN`/`COMMIT`/`ROLLBACK`) with row-level locking (`FOR UPDATE`) to eliminate race conditions.",
      "Build a `server-only` Data Access Layer (DAL) with minimal DTO projection, sanitized error mapping, and zero `NEXT_PUBLIC_` credential exposure.",
    ],
    explanationAr: [
      "يمنح Next.js App Router مكوّنات الخادم ومعالجات المسارات (`route.ts`) وServer Actions قدرة مباشرة على التواصل مع قاعدة البيانات PostgreSQL دون طبقة وسيطة غير ضرورية. لكن هذه القوة تتطلب انضباطًا هندسيًا صارمًا؛ لأن فتح اتصال قاعدة بيانات خام في كل طلب HTTP يستنزف موارد الخادم بسرعة، كما أن آلية التحديث الساخن (HMR) في بيئة التطوير تعيد تقييم الوحدات البرمجية مرارًا، مما يُنشئ عشرات مجمّعات الاتصال (Pools) المتراكمة حتى ترفض PostgreSQL أي اتصال جديد برسالة `too many clients already`.",
      "لمعالجة ذلك، نعتمد **تجميع الاتصالات (Connection Pooling)** المقترن بنمط **الكائن الوحيد عبر `globalThis`** في بيئة التطوير، بحيث يُعاد استخدام نفس مثيل `Pool` أو عميل الـORM (مثل Prisma أو Drizzle) عبر عمليات إعادة التحميل الساخن. وبالتوازي، نُنظّم جميع استعلامات التطبيق داخل **طبقة وصول بيانات (Data Access Layer — DAL)** مركزية تُعيد كائنات نقل بيانات محدودة (DTOs) بدلًا من إرجاع صفوف الجدول الخام التي قد تحوي أعمدة حساسة مثل `password_hash`.",
      "على صعيد سلامة البيانات، فإن العمليات المتعددة الخطوات—مثل تسجيل طالب في دفعة ذات مقاعد محدودة أو تحويل نقاط تعليمية بين حسابين—تتعرض لخطرين جسيمين إن لم تُكتب بعناية: **فشل جزئي** يترك قاعدة البيانات في حالة متناقضة، و**حالات السباق (Race Conditions / TOCTOU)** عندما يتنافس طلبان متزامنان على آخر مقعد شاغر. الحل الجذري هو **المعاملات الذرية (ACID Transactions)** مع قفل الصفوف (`SELECT ... FOR UPDATE`) أو التحديث الشرطي الذري، وضمان تحرير الاتصال داخل كتلة `finally` دائمًا.",
      "وأخيرًا، يشكّل الأمن العمود الفقري لطبقة قواعد البيانات: لا يُسمح أبدًا بدمج مدخلات المستخدم نصيًا داخل عبارات SQL (نستخدم الاستعلامات المُعامَلة حصرًا لمنع SQL Injection)، ولا يُسمح أبدًا بتسمية سلسلة الاتصال ببادئة `NEXT_PUBLIC_`، وتُحصَّن كل وحدة قاعدة بيانات بتعليمة `import \"server-only\"` حتى يرفض المترجم وقت البناء أي محاولة عرضية لاستيرادها من مكوّن عميل (`\"use client\"`).",
    ],
    explanationEn: [
      "The Next.js App Router lets Server Components, Route Handlers, and Server Actions query PostgreSQL directly on the server. That power demands disciplined database engineering: opening a fresh TCP/TLS connection per request destroys latency and saturates PostgreSQL's `max_connections` limit, while Hot Module Replacement (HMR) in development re-evaluates module files on every edit—silently spawning leaked connection pools until PostgreSQL fails with `FATAL: sorry, too many clients already`.",
      "The standard remedy combines **Connection Pooling** with a **`globalThis` singleton** in non-production environments so the exact same `Pool` or ORM client (such as Prisma or Drizzle) survives HMR reloads cleanly. Alongside pooling, production Next.js teams centralize all queries inside a **Data Access Layer (DAL)** that returns narrowly projected DTOs rather than raw database records that might accidentally expose `password_hash` or internal audit columns.",
      "For multi-step writes—such as enrolling a student into a limited-capacity cohort or transferring learning credits—naive sequential queries suffer from two severe failure modes: **partial writes** leaving corrupted state after a mid-operation crash, and **TOCTOU race conditions** where two concurrent requests claim the final seat simultaneously. Atomic **ACID transactions** paired with row-level locking (`SELECT ... FOR UPDATE`) or conditional atomic updates guarantee strict consistency, provided every acquired client is released in a `finally` block.",
      "Above all, database security is non-negotiable: every untrusted value must flow through **parameterized queries** (never string interpolation), database credentials must live strictly in non-`NEXT_PUBLIC_` server environment variables, and every database or DAL module must declare `import \"server-only\"` so accidental client imports fail loudly at build time.",
    ],
    sections: [
      {
        "title": {
          "ar": "ابدأ عمليًا أولًا: أنشئ تطبيق Next.js وشغّله",
          "en": "Start hands-on: create and run a Next.js app"
        },
        "paragraphs": {
          "ar": [
            "أنشئ تطبيقك بالأداة الرسمية create-next-app كما في الأوامر أدناه، واختر TypeScript وApp Router عند الأسئلة، ثم شغّل خادم التطوير وافتح http://localhost:3000. الصفحة التي تراها يولّدها ملف app/page.tsx؛ غيّر عنوانها واحفظ وشاهد التحديث الفوري.",
            "بهذا امتلكت خريطة الملفات الأساسية قبل شرحها: مجلد app للمسارات، وكل مجلد داخله مسار، وملف page.tsx هو واجهة المسار. بقية الدرس تشرح لماذا صُممت هذه البنية هكذا، وأنت تقرأها ومشروعك يعمل أمامك."
          ],
          "en": [
            "Create your app with the official create-next-app tool as below, choosing TypeScript and the App Router when asked, then start the dev server and open http://localhost:3000. The page you see is generated by app/page.tsx; change its heading, save, and watch the instant update.",
            "You now own the essential file map before it is explained: the app folder holds routes, each folder inside is a route, and page.tsx is that route's UI. The rest of the lesson explains why the structure is designed this way while your project runs in front of you."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "# إنشاء تطبيق Next.js رسمي وتشغيله\nnpx create-next-app@latest sanad-next\ncd sanad-next\nnpm run dev\n# افتح http://localhost:3000\n# ثم غيّر العنوان في app/page.tsx واحفظ",
          "explanation": {
            "ar": "أمر إنشاء واحد يجهّز TypeScript وTailwind والمسارات، وأمر تشغيل واحد يفتح خادم التطوير؛ لا إعداد يدوي في أول يوم.",
            "en": "One create command sets up TypeScript, Tailwind, and routing; one run command starts the dev server—no manual setup on day one."
          },
          "expectedOutput": "▲ Next.js 15.x\n- Local: http://localhost:3000\n✓ Ready in 1200ms"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "أنشئ مجلدًا جديدًا داخل app باسم about وضع فيه page.tsx بسيطًا، ثم زر /about؛ هكذا تولد المسارات في Next.js، بلا ملف إعدادات.",
            "en": "Create a new folder inside app named about with a simple page.tsx, then visit /about; that is how routes are born in Next.js, with no config file."
          }
        }
      },
      {
        title: {
          ar: "تجميع الاتصالات (`Connection Pooling`) ونمط `globalThis` في التطوير",
          en: "Connection pooling and the `globalThis` singleton pattern in development",
        },
        paragraphs: {
          ar: [
            "يُبقي مجمّع الاتصالات (`Pool`) عددًا مضبوطًا من الاتصالات الجاهزة مع PostgreSQL ويوزّعها على الطلبات المتزامنة دون تكلفة المصافحة الكاملة لـ TCP/TLS في كل استعلام. لكن عند التعديل على الشيفرة أثناء تشغيل `next dev`، يُعيد محرك التجميع تحميل وحدات TypeScript، وإذا كان إنشاء `new Pool(...)` على المستوى الأعلى دون حفظه على `globalThis`، تتراكم مجمّعات جديدة في الذاكرة مع كل حفظ ملف.",
            "يحل نمط `globalThis` هذه المشكلة بنظافة تامة وبـ TypeScript الصارم عبر توسيع نوع الكائن العالمي `globalForDb` وتخزين المجمّع عليه في بيئة التطوير فقط (`NODE_ENV !== \"production\"`)، مع فرض `import \"server-only\"` في السطر الأول لمنع تسرب وحدة قاعدة البيانات إلى حزمة المتصفح.",
          ],
          en: [
            "A connection pool maintains a bounded set of reusable PostgreSQL connections, amortizing TCP/TLS handshake overhead across concurrent requests. During `next dev`, however, Hot Module Replacement re-executes module scope on file saves; without caching the pool instance on `globalThis`, each save leaks a brand-new pool until PostgreSQL rejects new connections.",
            "Storing the initialized `Pool` (or Prisma/Drizzle instance) on a strictly typed `globalThis` handle when `process.env.NODE_ENV !== \"production\"` prevents HMR connection exhaustion, while placing `import \"server-only\"` at line 1 guarantees the module can never enter a client bundle.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/server/db/pool.ts
import "server-only";
import { Pool, type QueryResultRow } from "pg";

function getRequiredDatabaseUrl(): string {
  // Never read from NEXT_PUBLIC_DATABASE_URL — DB credentials are strictly server-side
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("Missing server environment variable: DATABASE_URL");
  }
  return url;
}

const globalForDb = globalThis as unknown as {
  sanadPgPool?: Pool;
};

function createPool(): Pool {
  return new Pool({
    connectionString: getRequiredDatabaseUrl(),
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    ssl:
      process.env.NODE_ENV === "production"
        ? { rejectUnauthorized: true }
        : undefined,
  });
}

// Reuse the same Pool across Next.js dev HMR reloads
export const dbPool: Pool = globalForDb.sanadPgPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForDb.sanadPgPool = dbPool;
}

export async function queryRows<T extends QueryResultRow>(
  sql: string,
  params: readonly unknown[],
): Promise<T[]> {
  const result = await dbPool.query<T>(sql, [...params]);
  return result.rows;
}`,
          explanation: {
            ar: "يحفظ هذا الملف مثيل `Pool` وحيدًا على `globalThis` أثناء التطوير، ويضبط حدود الاتصالات والمُهل الزمنية وتشفير TLS في الإنتاج، ويمنع أي استيراد من جهة العميل عبر `server-only`.",
            en: "Caches a single `Pool` on `globalThis` across development HMR reloads, enforces bounded pool limits and production TLS verification, and blocks client bundling via `server-only`.",
          },
          expectedOutput:
            "Saving files 50 times in `next dev` keeps exactly 1 PostgreSQL Pool instance active instead of leaking 50 pools.",
        },
        table: {
          title: {
            ar: "مقارنة خيارات الوصول لقواعد البيانات في مشاريع Next.js 15/16",
            en: "Comparing database access layers in Next.js 15/16",
          },
          headers: {
            ar: ["الأداة", "نمط العمل", "أمان الأنواع", "ملاحظة معمارية في Next.js"],
            en: ["Tool", "Paradigm", "Type Safety", "Next.js Architecture Note"],
          },
          rows: [
            {
              cellsAr: [
                "`pg` (مشغّل PostgreSQL)",
                "SQL مباشر مُعامَل (`$1, $2`)",
                "يدوي عبر واجهات TypeScript",
                "تحكم كامل في خطط الاستعلام و`FOR UPDATE`؛ احفظ `Pool` على `globalThis`",
              ],
              cellsEn: [
                "`pg` (PostgreSQL driver)",
                "Direct parameterized SQL (`$1, $2`)",
                "Manual TypeScript interfaces",
                "Full SQL & `FOR UPDATE` control; cache `Pool` on `globalThis`",
              ],
            },
            {
              cellsAr: [
                "Drizzle ORM",
                "باني استعلامات SQL قريب من SQL القياسي",
                "استدلال صارم من مخطط TypeScript",
                "خفيف الوزن، يولّد استعلامات مُعامَلة تلقائيًا ويدعم `db.transaction()`",
              ],
              cellsEn: [
                "Drizzle ORM",
                "SQL-like typed query builder",
                "Strict inference from TS schema",
                "Lightweight, auto-parameterized, supports `db.transaction()` cleanly",
              ],
            },
            {
              cellsAr: [
                "Prisma ORM",
                "مخطط مركزي (`schema.prisma`) وعميل مُولَّد",
                "أنواع مُولَّدة كاملة مع علاقات",
                "غني بترحيلات جاهزة و`$transaction`؛ احفظ `PrismaClient` على `globalThis`",
              ],
              cellsEn: [
                "Prisma ORM",
                "Schema-first (`schema.prisma`) client",
                "Fully generated relational types",
                "Rich migrations & `$transaction`; cache `PrismaClient` on `globalThis`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الاستعلامات المُعامَلة (`Parameterized Queries`) وإسقاط DTO لمنع حقن SQL وتسرب الأعمدة",
          en: "Parameterized queries and DTO projection to prevent SQL injection and column leaks",
        },
        paragraphs: {
          ar: [
            "تحدث ثغرة **حقن SQL (SQL Injection)** عندما يُدمج مُدخل غير موثوق من المستخدم نصيًا داخل جملة SQL، مما يتيح للمهاجم تغيير بنية الاستعلام نفسه (مثل إغلاق علامة اقتباس وحقن `OR 1=1 --`). في الاستعلامات المُعامَلة (`$1, $2` في PostgreSQL أو استعلامات ORM المربوطة)، يُرسَل هيكل الاستعلام منفصلًا عن قيم المعاملات إلى محرك قاعدة البيانات، فيُعامل المدخل كبيانات حرفية بحتة ولا يُفسَّر أبدًا كأمر SQL.",
            "وهناك قاعدة تقنية مهمة يغفل عنها كثيرون: **المعاملات `$1` ترتبط بالقيم فقط وليس بأسماء الأعمدة أو الجداول**. لذلك عند بناء فرز ديناميكي (`ORDER BY`)، يجب تمرير اختيار المستخدم عبر **قائمة بيضاء ثابتة (Allowlist Map)** في TypeScript وليس دمجه مباشرة في الاستعلام. كذلك يجب تحديد الأعمدة المطلوبة صراحةً في `SELECT` (إسقاط DTO) وتجنّب `SELECT *` حتى لا تُسرَّب أعمدة داخلية عبر حمولة RSC.",
          ],
          en: [
            "**SQL Injection** occurs when untrusted user input is concatenated into a SQL string, allowing an attacker to alter query syntax itself (e.g., breaking out of quotes with `OR 1=1 --`). With parameterized queries (`$1, $2` in PostgreSQL or ORM bound predicates), the database protocol sends the SQL statement template and parameter values separately, guaranteeing user input is strictly treated as data and never executable SQL.",
            "One vital nuance: **SQL placeholders (`$1`) bind values only, never identifiers like column or table names**. For dynamic `ORDER BY` sorting, always translate user input through a strict TypeScript **allowlist map**. In addition, explicitly select only the fields required by your DTO—never `SELECT *`—so sensitive internal columns never enter RSC serialization payloads.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/server/dal/courses.ts
import "server-only";
import { queryRows } from "@/server/db/pool";

export interface PublicCourseDTO {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  enrolledCount: number;
}

type SortKey = "newest" | "popular" | "title";

// Strict allowlist for SQL ORDER BY identifiers (never interpolate raw user strings)
const SORT_CLAUSE_BY_KEY: Record<SortKey, string> = {
  newest: "created_at DESC",
  popular: "enrolled_count DESC",
  title: "title_en ASC",
};

export async function searchPublishedCourses(input: {
  query: string;
  sort?: string;
  limit?: number;
}): Promise<PublicCourseDTO[]> {
  const trimmed = input.query.trim().slice(0, 80);
  const sortKey: SortKey =
    input.sort && input.sort in SORT_CLAUSE_BY_KEY
      ? (input.sort as SortKey)
      : "popular";
  const safeLimit = Math.min(Math.max(Math.trunc(input.limit ?? 20), 1), 50);

  // Explicit column projection (DTO) + bound parameters $1 and $2
  const sql = \`
    SELECT
      id,
      slug,
      title_ar AS "titleAr",
      title_en AS "titleEn",
      enrolled_count AS "enrolledCount"
    FROM courses
    WHERE is_published = true
      AND (title_en ILIKE $1 OR title_ar ILIKE $1)
    ORDER BY \${SORT_CLAUSE_BY_KEY[sortKey]}
    LIMIT $2
  \`;

  return queryRows<PublicCourseDTO>(sql, [\`%\${trimmed}%\`, safeLimit]);
}`,
          explanation: {
            ar: "يمر مصطلح البحث وحد النتائج عبر المعاملات المربوطة `$1` و`$2`، بينما يمر `ORDER BY` عبر قاموس قائمة بيضاء مغلق، وتُحدد أعمدة الـ DTO المطلوبة فقط دون `SELECT *`.",
            en: "Search input and result limit are bound via `$1` and `$2`, `ORDER BY` is resolved strictly from a closed allowlist map, and explicit column projection ensures only public DTO fields leave the database.",
          },
          expectedOutput:
            "Calling `searchPublishedCourses({ query: \"' OR 1=1 --\", sort: \"invalid; DROP TABLE courses\" })` safely searches literally for that text sorted by `enrolled_count DESC` without SQL injection.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تنبيه هندسي: `ORDER BY` وأسماء الأعمدة تحتاج قائمة بيضاء ثابتة",
            en: "Engineering tip: dynamic `ORDER BY` and column identifiers require an allowlist",
          },
          body: {
            ar: "لأن PostgreSQL لا يسمح بوضع `$1` مكان اسم عمود في `ORDER BY $1`، يضطر بعض المطورين لدمج القيمة مباشرة في النص. استخدم دائمًا `Record<AllowedKey, SafeSqlFragment>` بحيث تكون كل قطعة SQL مُدرَجة في القالب ثابتة ومكتوبة يدويًا داخل الشيفرة المصدرية فقط.",
            en: "Because PostgreSQL does not accept `$1` for column identifiers in `ORDER BY`, never interpolate raw query params. Always map untrusted keys through a closed `Record<AllowedKey, SafeSqlFragment>` so only hardcoded SQL clauses can ever be emitted.",
          },
        },
      },
      {
        title: {
          ar: "المعاملات الذرية (`ACID Transactions`) ومنع حالات السباق (`FOR UPDATE`)",
          en: "Atomic ACID transactions and preventing race conditions (`FOR UPDATE`)",
        },
        paragraphs: {
          ar: [
            "عند تنفيذ عملية مركّبة—مثل تسجيل طالب في دفعة تعليمية ذات مقاعد محدودة: (1) التحقق من توفر مقعد، (2) إدراج سجل التسجيل، (3) إنقاص عدد المقاعد المتبقية—فإن تنفيذ هذه الخطوات كاستعلامات منفصلة يفتح الباب أمام حالتين كارثيتين: تعطل الخادم بعد الخطوة (2) فيُسجَّل الطالب دون إنقاص المقعد، أو وصول طلبين في اللحظة نفسها عندما يتبقى مقعد واحد فيقرأ كلاهما `seats_remaining = 1` وينتهي الأمر بمقعد سالب (`-1`)!",
            "لضمان **الذرية والعزل (Atomicity & Isolation)**، نطلب عميلًا واحدًا من المجمّع (`await dbPool.connect()`)، نبدأ معاملة بـ `BEGIN`، نقفل صف الدفعة باستخدام **`SELECT ... FOR UPDATE`** حتى تنتهي معاملتنا، ننفذ التحقق والإدراج والتحديث، ثم نعتمد بـ `COMMIT` (أو نتراجع بـ `ROLLBACK` عند أي خطأ)، ولا ننسى أبدًا استدعاء **`client.release()` داخل `finally`** لتجنب تجمّد مجمّع الاتصالات.",
          ],
          en: [
            "When executing a multi-step business workflow—such as enrolling a student into a limited-capacity cohort: (1) verify a seat is available, (2) insert the enrollment row, and (3) decrement remaining seats—running separate standalone queries invites both partial corruption on failure and TOCTOU race conditions when two concurrent requests read `seats_remaining = 1` and oversell the cohort to `-1`.",
            "To guarantee **ACID atomicity and concurrency safety**, acquire a dedicated client from the pool (`await dbPool.connect()`), run `BEGIN`, lock the target cohort row with **`SELECT ... FOR UPDATE`**, perform all checks and writes, commit with `COMMIT` (or `ROLLBACK` on any error), and unconditionally call **`client.release()` inside `finally`** so pooled connections never leak.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/server/dal/enrollments.ts
import "server-only";
import { dbPool } from "@/server/db/pool";

export type EnrollResult =
  | { ok: true; enrollmentId: string; seatsRemaining: number }
  | { ok: false; code: "COHORT_NOT_FOUND" | "COHORT_FULL" | "ALREADY_ENROLLED" };

export async function enrollStudentAtomically(
  studentId: string,
  cohortId: string,
): Promise<EnrollResult> {
  const client = await dbPool.connect();

  try {
    await client.query("BEGIN");

    // Row-level lock serializes concurrent enrollment attempts on the same cohort
    const cohortRes = await client.query<{ seats_remaining: number }>(
      \`SELECT seats_remaining FROM cohorts WHERE id = $1 FOR UPDATE\`,
      [cohortId],
    );

    if (cohortRes.rowCount === 0) {
      await client.query("ROLLBACK");
      return { ok: false, code: "COHORT_NOT_FOUND" };
    }

    const seatsRemaining = cohortRes.rows[0].seats_remaining;
    if (seatsRemaining <= 0) {
      await client.query("ROLLBACK");
      return { ok: false, code: "COHORT_FULL" };
    }

    // ON CONFLICT enforces idempotency via UNIQUE(student_id, cohort_id)
    const insertRes = await client.query<{ id: string }>(
      \`
        INSERT INTO enrollments (student_id, cohort_id)
        VALUES ($1, $2)
        ON CONFLICT (student_id, cohort_id) DO NOTHING
        RETURNING id
      \`,
      [studentId, cohortId],
    );

    if (insertRes.rowCount === 0) {
      await client.query("ROLLBACK");
      return { ok: false, code: "ALREADY_ENROLLED" };
    }

    const updatedRes = await client.query<{ seats_remaining: number }>(
      \`
        UPDATE cohorts
        SET seats_remaining = seats_remaining - 1
        WHERE id = $1
        RETURNING seats_remaining
      \`,
      [cohortId],
    );

    await client.query("COMMIT");
    return {
      ok: true,
      enrollmentId: insertRes.rows[0].id,
      seatsRemaining: updatedRes.rows[0].seats_remaining,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    // Always return the connection to the pool to prevent pool starvation
    client.release();
  }
}`,
          explanation: {
            ar: "يقفل `FOR UPDATE` صف الدفعة أثناء المعاملة فيمنع تسجيل طالبين في المقعد الأخير نفسه، ويمنع `ON CONFLICT` التكرار، بينما يضمن `ROLLBACK` و`finally { client.release(); }` سلامة البيانات واستقرار مجمّع الاتصالات.",
            en: "`FOR UPDATE` serializes concurrent enrollments on the same cohort, `ON CONFLICT` prevents duplicate enrollments, and `ROLLBACK` plus `finally { client.release(); }` preserve both database integrity and pool health.",
          },
          expectedOutput:
            "When two students race for the final seat concurrently, one receives `{ ok: true, seatsRemaining: 0 }` and the second receives `{ ok: false, code: \"COHORT_FULL\" }` with zero overselling.",
        },
      },
      {
        title: {
          ar: "حماية أسرار قاعدة البيانات بـ `server-only` وتنقية الأخطاء والسجلات",
          en: "Protecting database secrets with `server-only` and sanitizing errors and logs",
        },
        paragraphs: {
          ar: [
            "في Next.js، أي متغير بيئة يبدأ بـ `NEXT_PUBLIC_` يُنسخ نصيًا داخل ملفات JavaScript العامة التي يستقبلها كل متصفح. لذلك يجب تخزين سلسلة الاتصال `DATABASE_URL` وبيانات اعتماد قاعدة البيانات في متغيرات خادمية بحتة (بدون `NEXT_PUBLIC_`) مع حفظ قالب خالٍ من الأسرار في `.env.example` فقط وإدراج `.env.local` في `.gitignore`.",
            "كذلك يجب تغليف كل ملف يتعامل مع قاعدة البيانات بـ `import \"server-only\"` لضمان فشل البناء فورًا إذا حاول أي مكوّن عميل استيراده. وعند حدوث خطأ قاعدة بيانات (مثل انتهاك قيد فريد `23505` أو انقطاع اتصال)، لا تُرجع كائن الخطأ الخام من PostgreSQL إلى الواجهة ولا تطبع `DATABASE_URL` في السجلات (Logs)؛ بل سجّل رمز الخطأ الآمن فقط على الخادم وأعد رسالة نطاق عامة ومفهومة للمستخدم.",
          ],
          en: [
            "In Next.js, every `NEXT_PUBLIC_*` environment variable is statically inlined into public browser JavaScript bundles. Always store `DATABASE_URL` and database credentials exclusively in server-only environment variables (never `NEXT_PUBLIC_`), commit only placeholder keys in `.env.example`, and keep `.env.local` gitignored.",
            "Guard every database and DAL module with `import \"server-only\"` so accidental Client Component imports fail immediately at build time. When database errors occur (such as PostgreSQL unique violation `23505` or transient disconnects), never forward raw driver errors containing table names or SQL fragments to the client, and never log connection strings or secrets—log sanitized metadata server-side and return generic domain error codes.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/server/db/errors.ts
import "server-only";

interface PgErrorShape {
  code?: string;
  constraint?: string;
}

export interface SafeActionError {
  status: number;
  errorCode: "DUPLICATE_RECORD" | "INVALID_REFERENCE" | "DATABASE_UNAVAILABLE";
  messageEn: string;
  messageAr: string;
}

export function mapDatabaseError(err: unknown): SafeActionError {
  const pgErr = err as PgErrorShape;

  // Log only non-sensitive error codes — never log DATABASE_URL, SQL params, or tokens
  console.error("[db] query failed", {
    pgCode: pgErr?.code ?? "UNKNOWN",
  });

  if (pgErr?.code === "23505") {
    return {
      status: 409,
      errorCode: "DUPLICATE_RECORD",
      messageEn: "This record already exists.",
      messageAr: "هذا السجل موجود بالفعل.",
    };
  }

  if (pgErr?.code === "23503") {
    return {
      status: 400,
      errorCode: "INVALID_REFERENCE",
      messageEn: "The referenced resource does not exist.",
      messageAr: "المورد المرتبط غير موجود.",
    };
  }

  return {
    status: 500,
    errorCode: "DATABASE_UNAVAILABLE",
    messageEn: "A temporary service error occurred. Please try again.",
    messageAr: "حدث خطأ مؤقت في الخدمة. يرجى المحاولة لاحقًا.",
  };
}`,
          explanation: {
            ar: "تحوّل الدالة رموز أخطاء PostgreSQL القياسية (`23505` و`23503`) إلى استجابات آمنة وثنائية اللغة دون تسريب أسماء الجداول أو القيود أو سلسلة الاتصال للعميل أو السجلات.",
            en: "Translates PostgreSQL SQLSTATE codes (`23505`, `23503`) into safe bilingual domain errors without leaking schema details, constraints, or credentials to clients or logs.",
          },
          expectedOutput:
            "A unique constraint violation (`23505`) logs `{ pgCode: \"23505\" }` server-side and returns HTTP 409 with `DUPLICATE_RECORD` instead of raw SQL details.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: استعلامات مُعامَلة + `server-only` + منع `NEXT_PUBLIC_` لأسرار القاعدة",
            en: "Security rule: parameterized SQL + `server-only` + never `NEXT_PUBLIC_` for DB secrets",
          },
          body: {
            ar: "التزم بأربع ضمانات غير قابلة للتفاوض في طبقة البيانات: (1) مرّر كل قيمة قادمة من المستخدم عبر المعاملات المربوطة (`$1, $2` أو ORM) ولا تدمج المدخلات نصيًا في SQL، (2) ضع `import \"server-only\"` في كل ملف قاعدة بيانات وDAL، (3) لا تضع `DATABASE_URL` أو أي كلمة مرور في `NEXT_PUBLIC_*` أو في Git، (4) أعد DTOs محدودة ورسائل خطأ منقّاة دون طباعة أسرار في السجلات.",
            en: "Enforce four non-negotiable data-layer guarantees: (1) bind every untrusted value via parameterized SQL (`$1, $2` or ORM) and allowlist identifiers, (2) place `import \"server-only\"` in every DB and DAL module, (3) never store `DATABASE_URL` or credentials in `NEXT_PUBLIC_*` or Git, and (4) project minimal DTOs with sanitized error messages and secret-free logs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إنشاء `new Pool()` أو `new PrismaClient()` بدون `globalThis` أو نسيان `client.release()`",
          en: "Instantiating pools without `globalThis` or forgetting `client.release()`",
        },
        body: {
          ar: "عدم حفظ المجمّع على `globalThis` في التطوير يستنزف حد `max_connections` في PostgreSQL مع كل إعادة تحميل ساخن (HMR)، كما أن نسيان `client.release()` داخل `finally` بعد المعاملات يؤدي إلى تجمّد التطبيق بالكامل فور امتلاء المجمّع بالاتصالات المعلّقة.",
          en: "Skipping the `globalThis` singleton in dev exhausts PostgreSQL `max_connections` during HMR, and forgetting `client.release()` inside `finally` after manual transactions starves the pool until every subsequent request hangs indefinitely.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إرجاع صفوف قاعدة البيانات الخام (`SELECT *`) وتمريرها إلى مكوّنات العميل",
          en: "Returning raw `SELECT *` database rows and passing them to Client Components",
        },
        body: {
          ar: "أي خاصية تمرّرها من مكوّن خادم إلى مكوّن عميل تُسلسَل (Serialize) وتُرسَل في حمولة الشبكة للمتصفح حتى لو لم تعرضها الواجهة. استخدم إسقاطًا صريحًا للأعمدة (DTO) داخل طبقة DAL لكي لا تتسرب حقول مثل `password_hash` أو `reset_token` أو ملاحظات إدارية داخلية.",
          en: "Every prop passed from a Server Component to a Client Component is serialized over the network—even fields never rendered in JSX. Always project minimal DTO columns inside your DAL so `password_hash`, `reset_token`, or internal staff notes never leave the server.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء وحدة مجمّع اتصالات `server-only` محمية بـ `globalThis`",
          en: "Exercise 1: Build a `server-only` `globalThis`-cached PostgreSQL pool module",
        },
        prompt: {
          ar: "اكتب ملف `src/server/db/client.ts` محميًا بـ `import \"server-only\"` يتحقق من وجود متغير البيئة `DATABASE_URL`، ويُنشئ مجمّع اتصالات `Pool` محفوظًا على `globalThis` في غير بيئة الإنتاج، ويصدّر دالة مساعدة مُعامَلة `queryOne<T>(sql, params)` تُعيد الصف الأول أو `null`.",
          en: "Create `src/server/db/client.ts` guarded by `import \"server-only\"` that validates `DATABASE_URL`, caches a `Pool` singleton on `globalThis` outside production, and exports a parameterized helper `queryOne<T>(sql, params)` returning the first row or `null`.",
        },
        requirements: {
          ar: [
            "ابدأ الملف بـ `import \"server-only\";`.",
            "اقرأ `process.env.DATABASE_URL` فقط (دون `NEXT_PUBLIC_`) وارمِ خطأً واضحًا إذا كان غائبًا.",
            "اضبط `max` و`connectionTimeoutMillis` و`idleTimeoutMillis` على `Pool`.",
            "اكتب `queryOne<T extends QueryResultRow>` باستخدام معاملات مربوطة وبـ TypeScript الصارم.",
          ],
          en: [
            "Start the file with `import \"server-only\";`.",
            "Read strictly from `process.env.DATABASE_URL` (never `NEXT_PUBLIC_`) and throw if missing.",
            "Configure bounded `max`, `connectionTimeoutMillis`, and `idleTimeoutMillis` on `Pool`.",
            "Type `queryOne<T extends QueryResultRow>` strictly with bound query parameters.",
          ],
        },
        hint: {
          ar: "استخدم `const globalForPg = globalThis as unknown as { pgPool?: Pool };` ثم خزّن المثيل فيه عندما لا تكون `NODE_ENV === \"production\"`.",
          en: "Type the global handle as `const globalForPg = globalThis as unknown as { pgPool?: Pool };` and assign it when `process.env.NODE_ENV !== \"production\"`.",
        },
        solution: {
          language: "typescript",
          code: `// src/server/db/client.ts
import "server-only";
import { Pool, type QueryResultRow } from "pg";

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
};

function buildPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is required on the server");
  }

  return new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });
}

export const pgPool: Pool = globalForPg.pgPool ?? buildPool();

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = pgPool;
}

export async function queryOne<T extends QueryResultRow>(
  sql: string,
  params: readonly unknown[],
): Promise<T | null> {
  const result = await pgPool.query<T>(sql, [...params]);
  return result.rows[0] ?? null;
}`,
          explanation: {
            ar: "توفّر الوحدة اتصالًا آمنًا ومُجمَّعًا يصمد أمام إعادة التحميل الساخن في التطوير ويدعم الاستعلامات المُعامَلة بأنواع صارمة.",
            en: "Provides a leak-free, HMR-safe connection pool with strict TypeScript parameterized row querying.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: معاملة ذرية لتحويل نقاط تعلم بين حسابين مع منع الجمود (Deadlock)",
          en: "Exercise 2: Atomic learning-credit transfer transaction with deadlock prevention",
        },
        prompt: {
          ar: "اكتب دالة خادمية `transferLearningCredits(fromUserId, toUserId, amount)` تتحقق من أن المبلغ عدد صحيح موجب وأن الحسابين مختلفان، وتقفل صفّي الحسابين بترتيب ثابت (`ORDER BY user_id ASC FOR UPDATE`) لمنع الجمود (Deadlock)، وتتحقق من كفاية الرصيد، وتحدّث الرصيدين وتُسجّل قيدًا في جدول `credit_ledger` ضمن معاملة ذرية واحدة.",
          en: "Author a server-only function `transferLearningCredits(fromUserId, toUserId, amount)` that validates a positive integer amount and distinct accounts, locks both rows in deterministic ID order (`ORDER BY user_id ASC FOR UPDATE`) to avoid deadlocks, checks sufficient balance, updates both accounts, and inserts a `credit_ledger` entry inside a single ACID transaction.",
        },
        requirements: {
          ar: [
            "تحقّق على الخادم أن `amount` عدد صحيح أكبر من صفر وأن `fromUserId !== toUserId`.",
            "اقفل الصفين في استعلام واحد مرتّب بـ `ORDER BY user_id ASC FOR UPDATE` لمنع الـ Deadlock بين التحويلات المتعاكسة.",
            "استخدم استعلامات مُعامَلة حصرًا (`$1, $2, $3`).",
            "نفّذ `ROLLBACK` عند أي فشل واستدعِ `client.release()` داخل `finally` دائمًا.",
          ],
          en: [
            "Validate server-side that `amount` is a positive integer and `fromUserId !== toUserId`.",
            "Lock both rows in a single `ORDER BY user_id ASC FOR UPDATE` query to prevent opposite-direction deadlocks.",
            "Use parameterized SQL (`$1, $2, $3`) exclusively.",
            "Execute `ROLLBACK` on any failure and always call `client.release()` inside `finally`.",
          ],
        },
        hint: {
          ar: "قفل الحسابين بترتيب معرّف تصاعدي (`WHERE user_id IN ($1, $2) ORDER BY user_id ASC FOR UPDATE`) يضمن أن أي تحويلين متعاكسين يطلبان الأقفال بالترتيب نفسه فلا يحدث Deadlock.",
          en: "Locking both accounts via `WHERE user_id IN ($1, $2) ORDER BY user_id ASC FOR UPDATE` ensures concurrent reverse transfers acquire locks in the exact same order, eliminating deadlocks.",
        },
        solution: {
          language: "typescript",
          code: `// src/server/dal/credits.ts
import "server-only";
import { dbPool } from "@/server/db/pool";

export type TransferResult =
  | { ok: true; newSenderBalance: number }
  | { ok: false; code: "INVALID_INPUT" | "ACCOUNT_NOT_FOUND" | "INSUFFICIENT_FUNDS" };

export async function transferLearningCredits(
  fromUserId: string,
  toUserId: string,
  amount: number,
): Promise<TransferResult> {
  if (
    !Number.isInteger(amount) ||
    amount <= 0 ||
    fromUserId === toUserId
  ) {
    return { ok: false, code: "INVALID_INPUT" };
  }

  const client = await dbPool.connect();

  try {
    await client.query("BEGIN");

    // Deterministic lock ordering prevents deadlocks on simultaneous reverse transfers
    const accountsRes = await client.query<{ user_id: string; balance: number }>(
      \`
        SELECT user_id, balance
        FROM credit_accounts
        WHERE user_id IN ($1, $2)
        ORDER BY user_id ASC
        FOR UPDATE
      \`,
      [fromUserId, toUserId],
    );

    if (accountsRes.rowCount !== 2) {
      await client.query("ROLLBACK");
      return { ok: false, code: "ACCOUNT_NOT_FOUND" };
    }

    const sender = accountsRes.rows.find((row) => row.user_id === fromUserId);
    if (!sender || sender.balance < amount) {
      await client.query("ROLLBACK");
      return { ok: false, code: "INSUFFICIENT_FUNDS" };
    }

    const debited = await client.query<{ balance: number }>(
      \`UPDATE credit_accounts SET balance = balance - $1 WHERE user_id = $2 RETURNING balance\`,
      [amount, fromUserId],
    );

    await client.query(
      \`UPDATE credit_accounts SET balance = balance + $1 WHERE user_id = $2\`,
      [amount, toUserId],
    );

    await client.query(
      \`INSERT INTO credit_ledger (from_user_id, to_user_id, amount) VALUES ($1, $2, $3)\`,
      [fromUserId, toUserId, amount],
    );

    await client.query("COMMIT");
    return { ok: true, newSenderBalance: debited.rows[0].balance };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}`,
          explanation: {
            ar: "تحمي هذه المعاملة الرصيد من السالب والازدواج والجمود المتبادل، وتضمن إما نجاح الخصم والإيداع وتسجيل القيد معًا أو التراجع عنها جميعًا.",
            en: "Protects balances against overdrafts, partial updates, and deadlocks—committing debit, credit, and ledger entry atomically or rolling back all three.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم Connection Pooling مع حفظ المثيل الوحيد على `globalThis` في التطوير لمنع استنزاف اتصالات PostgreSQL أثناء HMR.",
      "مرّر جميع القيم غير الموثوقة عبر الاستعلامات المُعامَلة (`$1, $2` أو ORM) واستخدم قائمة بيضاء ثابتة لأسماء الأعمدة في `ORDER BY`.",
      "نفّذ العمليات المتعددة الخطوات داخل معاملات ACID ذرية (`BEGIN`/`COMMIT`/`ROLLBACK`) مع `FOR UPDATE` وحرّر الاتصال دائمًا في `finally`.",
      "حصّن وحدات قاعدة البيانات وطبقة DAL بـ `import \"server-only\"` ولا تضع `DATABASE_URL` في `NEXT_PUBLIC_*` أبدًا.",
      "اعتمد إسقاط DTO الصريح وتنقية أخطاء قاعدة البيانات لمنع تسرب الأعمدة الحساسة أو تفاصيل المخطط إلى المتصفح.",
    ],
    takeawaysEn: [
      "Use connection pooling cached on `globalThis` in development so HMR reloads never exhaust PostgreSQL `max_connections`.",
      "Pass all untrusted values through parameterized queries (`$1, $2` or ORM) and use a closed allowlist for dynamic `ORDER BY` columns.",
      "Wrap multi-step writes in atomic ACID transactions (`BEGIN`/`COMMIT`/`ROLLBACK`) with `FOR UPDATE` locking and always call `client.release()` in `finally`.",
      "Protect every database and DAL module with `import \"server-only\"` and never expose `DATABASE_URL` via `NEXT_PUBLIC_*`.",
      "Project minimal DTOs and map raw database errors to sanitized domain codes so schema details and secrets never reach the browser.",
    ],
    glossary: [
      {
        term: "Connection Pool",
        definition: {
          ar: "مجموعة مُدارة ومحدودة من الاتصالات المفتوحة بقاعدة البيانات يُعاد استخدامها عبر الطلبات لتقليل زمن الاستجابة ومنع استنزاف الخادم.",
          en: "A bounded, managed cache of open database connections reused across requests to minimize handshake latency and prevent server exhaustion.",
        },
      },
      {
        term: "Parameterized Query",
        definition: {
          ar: "استعلام SQL يفصل بين نص الأمر البرمجي وقيم المعاملات (`$1, $2`)، مما يمنع تفسير مدخلات المستخدم كشيفرة SQL ويحبط حقن SQL.",
          en: "A SQL query that sends query structure and bound parameter values (`$1, $2`) separately so user input can never execute as SQL code.",
        },
      },
      {
        term: "ACID Transaction",
        definition: {
          ar: "وحدة عمل ذرية ومتماسكة ومعزولة ودائمة في قاعدة البيانات؛ إما أن تُعتمد جميع خطواتها (`COMMIT`) أو يُتراجع عنها جميعًا (`ROLLBACK`).",
          en: "An Atomic, Consistent, Isolated, and Durable unit of database work that either commits every step together or rolls back completely.",
        },
      },
      {
        term: "`SELECT ... FOR UPDATE`",
        definition: {
          ar: "قفل على مستوى الصف داخل معاملة PostgreSQL يمنع معاملات متزامنة أخرى من تعديل الصف نفسه حتى تكتمل المعاملة الحالية.",
          en: "A PostgreSQL row-level lock inside a transaction that serializes concurrent modifications to the locked rows until commit or rollback.",
        },
      },
      {
        term: "`server-only`",
        definition: {
          ar: "حزمة حراسة في Next.js تُسبّب خطأ بناء فوريًا إذا جرى استيراد وحدة خادمية داخل مكوّن عميل (`\"use client\"`).",
          en: "A Next.js guard package that fails compilation immediately if a server-only module is accidentally imported into a `\"use client\"` bundle.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Complete server-only DAL + Pool singleton + Atomic Transaction reference
import "server-only";
import { Pool } from "pg";

const globalForDb = globalThis as unknown as { academyPool?: Pool };

const pool =
  globalForDb.academyPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.academyPool = pool;
}

export interface CourseEnrollmentDTO {
  enrollmentId: string;
  courseSlug: string;
}

export async function enrollInCourse(
  userId: string,
  courseSlug: string,
): Promise<CourseEnrollmentDTO | null> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const course = await client.query<{ id: string; seats_remaining: number }>(
      "SELECT id, seats_remaining FROM courses WHERE slug = $1 FOR UPDATE",
      [courseSlug],
    );

    if (course.rowCount === 0 || course.rows[0].seats_remaining <= 0) {
      await client.query("ROLLBACK");
      return null;
    }

    const enrollment = await client.query<{ id: string }>(
      "INSERT INTO enrollments (user_id, course_id) VALUES ($1, $2) RETURNING id",
      [userId, course.rows[0].id],
    );

    await client.query(
      "UPDATE courses SET seats_remaining = seats_remaining - 1 WHERE id = $1",
      [course.rows[0].id],
    );

    await client.query("COMMIT");
    return { enrollmentId: enrollment.rows[0].id, courseSlug };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}`,
    quiz: [
      {
        questionAr:
          "لماذا نُخزّن مثيل مجمّع الاتصالات (`Pool`) أو عميل الـ ORM على `globalThis` في بيئة التطوير في Next.js؟",
        questionEn:
          "Why should a database `Pool` or ORM client be cached on `globalThis` during Next.js development?",
        optionsAr: [
          "لإتاحة وصول مكوّنات العميل في المتصفح إلى قاعدة البيانات مباشرةً",
          "لمنع إنشاء مجمّع اتصالات جديد مع كل عملية إعادة تحميل ساخن (HMR) واستنزاف حد اتصالات قاعدة البيانات",
          "لأن Next.js يمنع استخدام `const` في ملفات الخادم",
          "لتعطيل تشفير TLS أثناء تشغيل الاستعلامات",
        ],
        optionsEn: [
          "To expose the database connection directly to browser Client Components",
          "To prevent Hot Module Replacement (HMR) from creating leaked pools on every reload and exhausting database connections",
          "Because Next.js forbids `const` declarations in server modules",
          "To disable TLS encryption during queries",
        ],
        answer: 1,
        explanationAr:
          "يعيد التحديث الساخن (HMR) تقييم الوحدات البرمجية عند كل تعديل؛ وحفظ المجمّع على `globalThis` في التطوير يضمن إعادة استخدامه وعدم تراكم الاتصالات المفتوحة.",
        explanationEn:
          "HMR re-evaluates module scope on every edit; storing the singleton on `globalThis` in development reuses the pool instead of leaking connections.",
      },
      {
        questionAr:
          "كيف تمنع هجوم حقن SQL (SQL Injection) بشكل صحيح عند بناء استعلام بحث مع خيار فرز (`ORDER BY`) يختاره المستخدم؟",
        questionEn:
          "How do you properly prevent SQL injection when building a search query that includes a user-selected `ORDER BY` sort option?",
        optionsAr: [
          "بإزالة علامات الاقتباس المفردة فقط من مدخل المستخدم بـ `.replace(\"'\", \"\")`",
          "بتمرير نص البحث عبر معامل مربوط (`$1`)، وتعيين عمود `ORDER BY` عبر قاموس قائمة بيضاء ثابت (Allowlist) في TypeScript",
          "بدمج جميع المدخلات داخل Template Literal لأن TypeScript يمنع حقن SQL تلقائيًا",
          "بتشغيل الاستعلام داخل مكوّن عميل بدل الخادم",
        ],
        optionsEn: [
          "By stripping single quotes with `.replace(\"'\", \"\")` before concatenation",
          "By binding the search value via a parameter (`$1`) and mapping the `ORDER BY` column through a closed TypeScript allowlist",
          "By interpolating all inputs in a template literal since TypeScript prevents SQL injection automatically",
          "By running the SQL query inside a Client Component",
        ],
        answer: 1,
        explanationAr:
          "تُمرَّر القيم دائمًا كمعاملات مربوطة (`$1`)، أما أسماء الأعمدة في `ORDER BY` فلا تقبل `$1` وتُضبط عبر قائمة بيضاء مغلقة من عبارات SQL الثابتة.",
        explanationEn:
          "Values must always be bound via `$1` parameters, while column identifiers in `ORDER BY` must be selected from a strict closed allowlist.",
      },
      {
        questionAr:
          "ما الدور المحدد لاستخدام `SELECT ... FOR UPDATE` داخل معاملة `BEGIN ... COMMIT` عند تسجيل الطلاب في دفعة ذات مقاعد محدودة؟",
        questionEn:
          "What is the specific role of `SELECT ... FOR UPDATE` inside a `BEGIN ... COMMIT` transaction when enrolling students into a limited-seat cohort?",
        optionsAr: [
          "تخزين نتيجة الاستعلام مؤقتًا على CDN لمدة ساعة",
          "قفل صف الدفعة أثناء المعاملة لمنع حالتي سباق متزامنتين من حجز المقعد الأخير نفسه مرتين",
          "إلغاء الحاجة إلى استدعاء `client.release()` بعد انتهاء المعاملة",
          "تحويل الاستعلام تلقائيًا إلى Static Export",
        ],
        optionsEn: [
          "Caching the query result on a CDN for one hour",
          "Locking the cohort row for the transaction duration so concurrent requests cannot double-book the final seat",
          "Eliminating the need to call `client.release()` afterward",
          "Converting the query into a Static Export",
        ],
        answer: 1,
        explanationAr:
          "يُتسلسل `FOR UPDATE` المعاملات المتزامنة على الصف نفسه، فيقرأ الطلب الثاني عدد المقاعد المحدَّث بعد `COMMIT` للطلب الأول ويمنع تجاوز السعة.",
        explanationEn:
          "`FOR UPDATE` serializes concurrent transactions touching the same row so the second request sees the committed seat count and cannot oversell.",
      },
      {
        questionAr:
          "ما الغرض من إضافة `import \"server-only\"` في ملفات قاعدة البيانات، وما الخطأ الفادح في تسمية سلسلة الاتصال `NEXT_PUBLIC_DATABASE_URL`؟",
        questionEn:
          "What does `import \"server-only\"` enforce in database modules, and why is naming the connection string `NEXT_PUBLIC_DATABASE_URL` a critical vulnerability?",
        optionsAr: [
          "تُسرّع `server-only` الاستعلامات، و`NEXT_PUBLIC_` تجعل المتغير أبطأ فقط",
          "تفشل `server-only` البناء فورًا إذا استورد مكوّن عميل وحدة قاعدة البيانات، بينما تضمّن بادئة `NEXT_PUBLIC_` كلمة مرور القاعدة علنًا في حزمة المتصفح",
          "تُشفّر `server-only` بيانات `NEXT_PUBLIC_` تلقائيًا قبل إرسالها للعميل",
          "كلاهما خيارات تنسيق لـ ESLint فقط ولا تؤثر على وقت البناء",
        ],
        optionsEn: [
          "`server-only` speeds up SQL queries, while `NEXT_PUBLIC_` merely slows down env lookups",
          "`server-only` fails the build if a Client Component imports the DB module, whereas `NEXT_PUBLIC_` inlines the database credentials publicly into browser JavaScript bundles",
          "`server-only` automatically encrypts `NEXT_PUBLIC_` values for the browser",
          "Both are lint-only annotations with no build-time effect",
        ],
        answer: 1,
        explanationAr:
          "تمنع `server-only` تسرّب وحدات الخادم إلى حزمة العميل وقت البناء، بينما تنشر بادئة `NEXT_PUBLIC_` أي قيمة علنًا لكل زائر للموقع.",
        explanationEn:
          "`server-only` creates a build-time guardrail against accidental client imports, while `NEXT_PUBLIC_` embeds credentials directly into public client bundles.",
      },
    ],
  },
];
