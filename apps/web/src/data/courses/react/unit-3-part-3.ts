import type { CourseLesson } from "@/data/course-types";

export const reactUnit3Part3: CourseLesson[] = [
  {
    slug: "state-architecture-scaling",
    titleAr:
      "معمارية الحالة وتوسيع تطبيقات React (اختيار المكان الصحيح لكل حالة)",
    titleEn:
      "State architecture at scale (choosing the right home for every state)",
    summaryAr:
      "دليل هندسي حاسم لتصنيف الحالة في تطبيقات React الكبيرة: الحالة المحلية (`useState`)، الحالة المرفوعة، `useReducer` + Context، معاملات الرابط (`URL search params`)، حالة العميل العامة (Zustand / Redux Toolkit)، وذاكرة الخادم (RSC / TanStack Query) لتجنّب تضخّم الحالة العالمية.",
    summaryEn:
      "A practical engineering matrix for placing state in large React apps: local `useState`, lifted state, `useReducer` + Context, URL search params, external client stores (Zustand / Redux Toolkit), and server caches (RSC / TanStack Query).",
    duration: "50 دقيقة",
    source: "https://react.dev/learn/managing-state",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام الوحدتين الأولى والثانية في React (`useState`, `useReducer`, `useContext`, وCustom Hooks).",
      "فهم التمييز بين Server Components وClient Components.",
    ],
    prerequisitesEn: [
      "Completion of React Units 1 and 2 (`useState`, `useReducer`, `useContext`, custom hooks).",
      "Understanding of Server vs. Client Components.",
    ],
    objectivesAr: [
      "التمييز بوضوح بين **حالة الواجهة المحلية** و**حالة الرابط القابلة للمشاركة** و**حالة الخادم**.",
      "اختيار أصغر أداة تحل المشكلة دون إقحام Redux أو Context عام لحالة بسيطة.",
      "منع تخزين البيانات القادمة من الخادم يدويًا في Context عام يسبّب مشاكل تزامن وتكرار جلب.",
      "تطبيق مبدأ «توحيد مصدر الحقيقة» عند تصميم شجرة مكوّنات قابلة للصيانة والاختبار.",
    ],
    objectivesEn: [
      "Classify state cleanly into local UI state, shareable URL state, client global state, and server cache.",
      "Pick the simplest tool for each job instead of dumping everything into global Context or Redux.",
      "Avoid copying server responses into global client state where staleness bugs multiply.",
      "Preserve a single source of truth across scalable component trees.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "أخطر خطأ معماري: وضع كل شيء في حالة عالمية واحدة",
          en: "The costliest architecture mistake: putting everything in global state",
        },
        paragraphs: {
          ar: [
            "كثيرًا ما تبدأ تطبيقات React بوضوح تام، ثم تتضخّم مع الوقت لأن كل حقل بحث، وكل نافذة حوار، وكل استجابة API تُرمى داخل Context عالمي أو مخزن واحد. النتيجة: إعادة رسم مفرطة، وصعوبة تتبّع مصدر التغيير، ومشاكل تزامن بين بيانات الخادم والنسخة المنسوخة في المتصفح.",
            "الحل الاحترافي هو **تصنيف الحالة قبل اختيار الأداة**. اسأل دائمًا أربعة أسئلة بالترتيب: هل هذه القيمة **مشتقّة** (تُحسب أثناء الرسم)؟ هل يجب أن **تُشارَك عبر الرابط** (`?q=react&tab=hooks`)؟ هل هي **بيانات خادم** لها عمر وكاش؟ أم هي **حالة واجهة محلية** فقط لمكوّن واحد أو اثنين؟",
          ],
          en: [
            "React apps rarely get messy from syntax—they get messy because modals, search queries, and API payloads all get dumped into one global Context or store. The fallout is excess re-renders, stale server copies, and tangled ownership.",
            "Experienced teams **classify state before picking a tool**. Ask four questions in order: Can it be **derived** during render? Should it be **shareable in the URL**? Is it **server data** needing caching/revalidation? Or is it simply **local UI state**?",
          ],
        },
        table: {
          title: {
            ar: "مصفوفة اختيار مكان الحالة في تطبيقات React 19",
            en: "State-placement decision matrix for React 19",
          },
          headers: {
            ar: ["نوع الحالة", "المكان الأنسب", "مثال عملي"],
            en: ["State category", "Best home", "Practical example"],
          },
          rows: [
            {
              cellsAr: [
                "مشتقّة (Computed)",
                "لا تُخزَّن — تُحسب أثناء الرسم",
                "`filteredTasks`, `totalPrice`, `doneCount`",
              ],
              cellsEn: [
                "Derived / computed",
                "Nowhere — compute during render",
                "`filteredTasks`, `totalPrice`, `doneCount`",
              ],
            },
            {
              cellsAr: [
                "واجهة محلية",
                "`useState` أو `useReducer` داخل المكوّن",
                "فتح/إغلاق قائمة، خطوة داخل نموذج",
              ],
              cellsEn: [
                "Local UI state",
                "`useState` / `useReducer` in owner",
                "Dropdown open state, active tab inside a card",
              ],
            },
            {
              cellsAr: [
                "قابلة للمشاركة والرجوع",
                "معاملات الرابط (`URLSearchParams`)",
                "كلمة البحث، رقم الصفحة، ترتيب الجدول",
              ],
              cellsEn: [
                "Shareable / bookmarkable",
                "URL search params",
                "Search query, pagination page, sort order",
              ],
            },
            {
              cellsAr: [
                "عامة منخفضة التغيير",
                "Context مقسَّم (`Theme`, `Locale`, `Auth`)",
                "السمة داكن/فاتح، اللغة `ar`/`en`",
              ],
              cellsEn: [
                "Low-frequency global UI",
                "Split Context (`Theme`, `Locale`)",
                "Color theme, current locale `ar`/`en`",
              ],
            },
            {
              cellsAr: [
                "عامة عالية التحديث",
                "مخزن خفيف (Zustand / Redux Toolkit)",
                "سلة تسوّق معقّدة، محرّر رسومي تفاعلي",
              ],
              cellsEn: [
                "High-frequency client state",
                "External store (Zustand / Redux Toolkit)",
                "Complex cart, canvas/editor state",
              ],
            },
            {
              cellsAr: [
                "بيانات الخادم",
                "Server Components / TanStack Query / SWR",
                "قائمة المسارات، ملف المستخدم، التقييمات",
              ],
              cellsEn: [
                "Remote server state",
                "Server Components / TanStack Query / SWR",
                "Course catalog, user profile, submissions",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قوة `URL Search Params` كحالة واجهة",
          en: "Treating URL search params as first-class React state",
        },
        paragraphs: {
          ar: [
            "وضع الفلاتر (`?level=advanced&q=hooks`) داخل الرابط بدل `useState` وحده يمنح المستخدم ثلاث مزايا فورية مجانًا: **إمكانية مشاركة الرابط مع النتيجة نفسها**، **عمل زر الرجوع/التقدّم في المتصفح**، و**بقاء النتيجة بعد تحديث الصفحة (`F5`)**!",
          ],
          en: [
            "Storing filters (`?level=advanced&q=hooks`) in the URL instead of isolated `useState` gives users three superpowers for free: **shareable links**, working **Back/Forward history**, and **reload persistence**!",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تمرير كائن جديد غير ضروري داخل Context عالمي",
          en: "Passing unmemoized fresh objects into a high-traffic Context",
        },
        body: {
          ar: "كتابة `<AppContext value={{ user, setUser, theme }}>` تعيد رسم **كل** مستهلكي Context عند أي إعادة رسم للأب. افصل السياقات بحسب معدل التغيير.",
          en: "Writing `<AppContext value={{ user, setUser, theme }}>` re-renders every consumer whenever the provider re-renders. Split contexts by update frequency.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين معماري: صمّم أماكن الحالة لصفحة متجر إلكتروني",
          en: "Architecture exercise: classify state for an e-commerce page",
        },
        prompt: {
          ar: "صنّف كل عنصر إلى مكانه الأمثل: (1) قائمة المنتجات من API، (2) نص البحث الحالي، (3) المجموع الكلي للسلة، (4) حالة فتح نافذة التأكيد، (5) وضع اللغة.",
          en: "Assign the best home for each: (1) products from API, (2) current search query, (3) cart grand total, (4) confirm-modal open flag, (5) active locale.",
        },
        hint: {
          ar: "ابدأ باستبعاد ما يمكن اشتقاقه أثناء الرسم (المجموع الكلي) وما يحتاج للمشاركة بالرابط (البحث).",
          en: "Eliminate derived values first (cart total) and shareable filters (search query).",
        },
      },
    ],
    takeawaysAr: [
      "أفضل حالة هي الحالة التي لا تحتاج لتخزينها أصلًا (احسبها أثناء الرسم).",
      "ضع الفلاتر والتبويبات والصفحات القابلة للمشاركة داخل معاملات الرابط (URL).",
      "لا تنسخ بيانات الخادم داخل `useState`/Context عالمي بلا طبقة كاش مخصّصة أو Server Components.",
    ],
    takeawaysEn: [
      "The best state is the state you never store (derive it during render).",
      "Put shareable filters, pagination, and tabs in URL search params.",
      "Let Server Components or a dedicated server-state cache own remote API data.",
    ],
    glossary: [
      {
        term: "Server State",
        definition: {
          ar: "البيانات التي تعيش في الخادم/قاعدة البيانات وتصل عبر الشبكة، فتحتاج لكاش وتحديث وإدارة حالات تحميل وخطأ.",
          en: "Remote data owned by the server that requires caching, invalidation, loading, and error lifecycle handling.",
        },
      },
    ],
    code: `// مثال يوضّح الفصل النظيف بين بيانات الخادم وحالة الرابط والحالة المشتقّة
type CourseSummary = { id: string; title: string; level: "beginner" | "advanced" };

export function filterCoursesByUrl(
  courses: CourseSummary[],
  searchParams: { q?: string; level?: string },
): CourseSummary[] {
  const query = (searchParams.q ?? "").trim().toLowerCase();
  const level = searchParams.level ?? "all";

  return courses.filter((course) => {
    const matchesLevel = level === "all" || course.level === level;
    const matchesQuery = !query || course.title.toLowerCase().includes(query);
    return matchesLevel && matchesQuery;
  });
}`,
    quiz: [
      {
        questionAr:
          "أين يُفضَّل وضع نص البحث ورقم الصفحة في صفحة عرض مسارات تعليمية؟",
        questionEn:
          "Where should the current search query and pagination page ideally live on a course catalog page?",
        optionsAr: [
          "داخل `useRef`",
          "في معاملات الرابط (`URL search params`) لتكون قابلة للمشاركة والتحديث",
          "داخل `sessionStorage` فقط",
          "داخل ملف `env`",
        ],
        optionsEn: [
          "Inside `useRef`",
          "In URL search params so views are shareable and reload-safe",
          "Only in `sessionStorage`",
          "Inside an `.env` file",
        ],
        answer: 1,
        explanationAr:
          "الرابط يتيح مشاركة النتيجة نفسها ودعم أزرار الرجوع والتقدّم في المتصفح تلقائيًا.",
        explanationEn:
          "URL state unlocks bookmarking, link sharing, and native Back/Forward browser history.",
      },
      {
        questionAr: "ما الحل الأمثل لحساب «المجموع الكلي للسلة» داخل React؟",
        questionEn:
          "What is the cleanest way to manage a shopping cart's grand total in React?",
        optionsAr: [
          "تخزينه في `useState` وتحديثه داخل `useEffect`",
          "وضعه في Context عالمي منفصل",
          "حسابه مباشرةً أثناء الرسم عبر `reduce` كحالة مشتقّة",
          "حفظه في Cookie",
        ],
        optionsEn: [
          "Store it in `useState` and sync via `useEffect`",
          "Put it in a separate global Context",
          "Derive it directly during render with `reduce`",
          "Persist it inside a cookie",
        ],
        answer: 2,
        explanationAr:
          "المجموع الكلي مشتقّ 100% من عناصر السلة، فحسابه أثناء الرسم يمنع أي تباين.",
        explanationEn:
          "Because the total is 100% derived from cart items, computing it during render eliminates stale totals.",
      },
      {
        questionAr: "أي فئة من الحالة تُناسب `Context` بأفضل شكل؟",
        questionEn: "Which category of state is best suited for React Context?",
        optionsAr: [
          "البيانات العالمية منخفضة التغيير مثل السمة (`theme`) واللغة (`locale`)",
          "إحداثيات الفأرة في 60 إطارًا بالثانية",
          "كل استجابات API في التطبيق",
          "حالة حقل نصي داخل نموذج صغير",
        ],
        optionsEn: [
          "Low-frequency global UI state like `theme` and `locale`",
          "60fps pointer coordinates",
          "Every remote API response in the app",
          "Text input state inside a single small form",
        ],
        answer: 0,
        explanationAr:
          "تحديث Context يعيد رسم كل مستهلكيه، لذلك تبرع في القيم العالمية التي تتغير نادرًا.",
        explanationEn:
          "Context updates re-render all consumers, making it ideal for rare global updates like theme or locale.",
      },
      {
        questionAr: "لماذا لا يُنصح بنسخ بيانات API داخل Context عام؟",
        questionEn:
          "Why should you avoid copying remote API data into a plain global Context?",
        optionsAr: [
          "لأن React تمنع JSON داخل Context",
          "لأن `Context` لا يعمل مع TypeScript",
          "لأن `useEffect` لا يدعم المصفوفات",
          "لأنه يفتقر لإدارة الكاش وإعادة التحقق وتحديث البيانات القديمة (stale data)",
        ],
        optionsEn: [
          "Because React forbids JSON in Context",
          "Because Context does not support TypeScript",
          "Because `useEffect` rejects arrays",
          "Because plain Context lacks caching, deduplication, and revalidation for stale server data",
        ],
        answer: 3,
        explanationAr:
          "بيانات الخادم تحتاج إلى Server Components أو مكتبة متخصّصة مثل TanStack Query أو SWR.",
        explanationEn:
          "Remote data belongs in Server Components or dedicated caches like TanStack Query / SWR.",
      },
    ],
  },
  {
    slug: "react-capstone-project",
    titleAr:
      "المشروع الختامي لمسار React 19: لوحة تعلّم متكاملة (Server Components + Client Islands + Actions)",
    titleEn:
      "React 19 Capstone: Learning Dashboard (RSC + Client Islands + Actions)",
    summaryAr:
      "مخطّط معماري ختامي يجمع مسار React 19 كاملًا في نموذج واقعي: مكوّن خادم (Server Component) مع `<Suspense>` وError Boundary، جزيرة عميل تفاعلية للبحث بـ`useTransition`، تحديث تقدّم فوري بـ`useOptimistic` و`useActionState`، مع إتاحة WCAG وقائمة تحقق أمنية.",
    summaryEn:
      "A comprehensive React 19 capstone blueprint uniting the entire track: a Server Component loader wrapped in `<Suspense>` and Error Boundary, a Client island using `useTransition` for smooth filtering, `useOptimistic` + `useActionState` lesson toggles, full accessibility, and a security checklist.",
    duration: "120 دقيقة",
    source: "https://react.dev/reference/rsc/server-components",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام الوحدات الثلاث لمسار React 19: الأساسيات، الـHooks وActions، والمعمارية والأداء والأمان.",
    ],
    prerequisitesEn: [
      "Completion of all three React 19 units: foundations, hooks & Actions, and architecture/performance/security.",
    ],
    objectivesAr: [
      "رسم حدٍ واضح ونظيف بين Server Components و`'use client'` لتقليل حجم حزمة المتصفح.",
      "دمج `<Suspense>` للتحميل المتدفّق مع معالجة الأخطاء غير المتوقّعة والأخطاء المتوقّعة في النماذج.",
      "تطبيق `useTransition` للبحث غير الحاجب مع `useOptimistic` لتبديل حالة إكمال الدرس فورًا.",
      "مراجعة قائمة التحقق النهائية للأمان والإتاحة قبل نشر أي تطبيق React 19 للإنتاج.",
    ],
    objectivesEn: [
      "Draw a minimal `'use client'` boundary so data loading stays zero-bundle on the server.",
      "Combine `<Suspense>` streaming with clean separation of render errors vs. Action errors.",
      "Pair `useTransition` for non-blocking filtering with `useOptimistic` progress toggles.",
      "Apply a production security & accessibility checklist before shipping React 19 apps.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "تدفّق البيانات من الخادم إلى العميل في التطبيق الختامي",
          en: "End-to-end data flow in the React 19 capstone",
        },
        paragraphs: {
          ar: [
            "يجسّد هذا المشروع الختامي المعمارية الحديثة لتطبيقات React 19: يجلب **Server Component** (`DashboardPage`) بيانات الدروس والتقدّم من قاعدة البيانات أو API مباشرةً (بلا تسريب أسرار للعميل وبصفر JavaScript إضافي في الحزمة)، ويلفّ القائمة داخل **`<Suspense>`** لإظهار هيكل تحميل فوري.",
            "ثم يمرّر البيانات المسلسَلة (Plain Serializable Objects) إلى **جزيرة عميل صغيرة** (`CourseProgressIsland`) تستخدم `useTransition` لفلترة الدروس بسلاسة، و`useOptimistic` لتبديل علامة الإكمال فور نقر المستخدم مع استدعاء **Server Action** محميّ يتحقق من الجلسة والمدخلات قبل التحديث.",
          ],
          en: [
            "This capstone models production React 19 architecture: a **Server Component** (`DashboardPage`) loads courses and user progress securely with zero client bundle cost, streaming behind **`<Suspense>`**.",
            "Only plain serializable props cross into a slim **Client Island** (`CourseProgressIsland`), which uses `useTransition` for responsive filtering and `useOptimistic` to toggle lesson completion instantly while an authenticated **Server Action** validates and persists the mutation.",
          ],
        },
        table: {
          title: {
            ar: "قائمة التحقق النهائية لمسار React 19 (Rubric & Launch Checklist)",
            en: "React 19 capstone rubric & production checklist",
          },
          headers: {
            ar: ["المحور", "المتطلب الأساسي", "متحقق في المشروع"],
            en: ["Dimension", "Core requirement", "Applied in blueprint"],
          },
          rows: [
            {
              cellsAr: [
                "حدّ الخادم/العميل",
                "`'use client'` في أصغر جزيرة تفاعلية فقط",
                "نعم (`CourseProgressIsland`)",
              ],
              cellsEn: [
                "Server/Client boundary",
                "`'use client'` pushed to the smallest interactive leaf",
                "Yes (`CourseProgressIsland`)",
              ],
            },
            {
              cellsAr: [
                "المرونة وتدفّق التحميل",
                "`<Suspense>` للتحميل + خطأ متوقّع عبر Action",
                "نعم",
              ],
              cellsEn: [
                "Resilience & streaming",
                "`<Suspense>` fallback + expected Action error handling",
                "Yes",
              ],
            },
            {
              cellsAr: [
                "الأداء والاستجابة",
                "`useTransition` للفلترة و`useOptimistic` للتبديل",
                "نعم",
              ],
              cellsEn: [
                "Performance & UX",
                "`useTransition` filtering + `useOptimistic` toggles",
                "Yes",
              ],
            },
            {
              cellsAr: [
                "الأمن والإتاحة",
                "تحقق خادم، بلا `dangerouslySetInnerHTML`، `aria-pressed`/`aria-live`",
                "نعم",
              ],
              cellsEn: [
                "Security & a11y",
                "Server auth/validation, zero `dangerouslySetInnerHTML`, `aria-pressed`/`aria-live`",
                "Yes",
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
          ar: "افتراض أن Server Actions غير قابلة للاستدعاء من خارج الواجهة",
          en: "Assuming Server Actions cannot be invoked outside your UI",
        },
        body: {
          ar: "كل دالة `'use server'` هي نقطة نهاية HTTP عامة يمكن استدعاؤها مباشرةً. تحقق دائمًا من هوية المستخدم وصلاحياته ومدخلاته داخل الـAction نفسه.",
          en: "Every `'use server'` function is a public HTTP endpoint. Always enforce authentication, authorization, and schema validation inside the action.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحدي التخرّج: إضافة فلاتر URL وتبديل RTL/LTR",
          en: "Graduation challenge: add URL filter sync and RTL/LTR toggle",
        },
        prompt: {
          ar: "وسّع `CourseProgressIsland` بحيث تنعكس قيمة البحث في معامل الرابط `?q=...`، واكتب اختبار React Testing Library يتحقق من تفاعل المستخدم بالبحث والنقر على زر الإكمال عبر `getByRole`.",
          en: "Sync the search query with `?q=...` and write a React Testing Library test driving search and completion toggling via `getByRole`.",
        },
        hint: {
          ar: "اختبر السلوك الظاهر للمستخدم (النص وحالة `aria-pressed`) لا أسماء الحالات الداخلية.",
          en: "Assert user-visible behavior (text and `aria-pressed`) rather than internal state details.",
        },
      },
    ],
    takeawaysAr: [
      "أكملت الوحدات الثلاث الأساسية لمسار **React 19** (21 درسًا و84 سؤال اختبار مشروح) من Fiber وJSX حتى Server Components وActions، وتليها وحدة متقدمة في منظومة الإنتاج (React Router وTanStack Query وإدارة الحالة والنماذج والأنماط وTypeScript).",
      "ادفع `'use client'` لأطراف الشجرة، واستخدم `<Suspense>` و`useOptimistic` و`useTransition` لبناء تجربة سريعة ومتينة.",
      "الأمان (`'use server'` verification) والإتاحة (WCAG/ARIA) جزء أصيل من كل مكوّن وليس خطوة لاحقة.",
    ],
    takeawaysEn: [
      "You have completed the three core units of the **React 19** track (21 lessons, 84 explained questions) from Fiber/JSX to Server Components and Actions, followed by an advanced production-ecosystem unit (React Router, TanStack Query, state management, forms, patterns, and TypeScript).",
      "Push `'use client'` to leaf islands and compose `<Suspense>`, `useOptimistic`, and `useTransition` for fast, resilient UX.",
      "Security (server verification) and accessibility (semantic HTML/ARIA) belong inside every component.",
    ],
    glossary: [
      {
        term: "Client Island",
        definition: {
          ar: "مكوّن `'use client'` صغير ومحدّد النطاق يحتوي فقط على التفاعل اللازم داخل شجرة مبنية أساسًا من Server Components.",
          en: "A focused `'use client'` leaf component holding only interactive UI inside a mostly Server-Component tree.",
        },
      },
    ],
    code: `// 1. Server Component (صفر JavaScript إضافي للمتصفح)
import { Suspense } from "react";
import { CourseProgressIsland } from "./CourseProgressIsland";

export type LessonItem = { id: string; title: string; completed: boolean };

async function getLessons(): Promise<LessonItem[]> {
  return [
    { id: "react-1", title: "React Mental Model & Fiber", completed: true },
    { id: "react-2", title: "useActionState & useOptimistic", completed: false },
    { id: "react-3", title: "Server vs Client Components", completed: false },
  ];
}

export default async function DashboardPage() {
  return (
    <main dir="rtl">
      <h1>لوحة تقدّم المسار</h1>
      <Suspense fallback={<p>جارٍ تحميل الدروس...</p>}>
        <LessonsLoader />
      </Suspense>
    </main>
  );
}

async function LessonsLoader() {
  const lessons = await getLessons();
  return <CourseProgressIsland initialLessons={lessons} />;
}

// 2. Client Island (في ملف منفصل يبدأ بـ "use client")
// "use client";
import { useOptimistic, useState, useTransition } from "react";

export function CourseProgressIsland({
  initialLessons,
}: {
  initialLessons: LessonItem[];
}) {
  const [lessons, setLessons] = useState(initialLessons);
  const [query, setQuery] = useState("");
  const [isFiltering, startFiltering] = useTransition();
  const [optimisticLessons, toggleOptimistic] = useOptimistic(
    lessons,
    (current: LessonItem[], id: string) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
  );

  async function toggleLesson(id: string) {
    toggleOptimistic(id);
    // في الإنتاج: استدعِ Server Action محمي يتحقق من الجلسة والمدخلات
    await new Promise((r) => setTimeout(r, 250));
    setLessons((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  const visible = optimisticLessons.filter((item) =>
    item.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const doneCount = optimisticLessons.filter((l) => l.completed).length;

  return (
    <section>
      <p aria-live="polite">
        أكملت {doneCount} من {optimisticLessons.length} دروس
        {isFiltering ? " • جارٍ التصفية..." : ""}
      </p>
      <input
        type="search"
        aria-label="بحث في الدروس"
        placeholder="ابحث عن درس"
        onChange={(e) => {
          const next = e.target.value;
          startFiltering(() => setQuery(next));
        }}
      />
      <ul>
        {visible.map((lesson) => (
          <li key={lesson.id}>
            <span>{lesson.title}</span>
            <button
              type="button"
              aria-pressed={lesson.completed}
              onClick={() => {
                startFiltering(() => {
                  void toggleLesson(lesson.id);
                });
              }}
            >
              {lesson.completed ? "مكتمل ✓" : "تحديد كمكتمل"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "لماذا نضع التوجيه `'use client'` في `CourseProgressIsland` وليس في `DashboardPage`؟",
        questionEn:
          "Why place `'use client'` on `CourseProgressIsland` instead of `DashboardPage`?",
        optionsAr: [
          "لإبقاء جلب البيانات على الخادم بصفر حزمة JS وتقليل الكود المرسل للمتصفح",
          "لأن React تمنع `<Suspense>` داخل Client Components",
          "لأن `map()` لا تعمل في Server Components",
          "لتعطيل التحقق من TypeScript",
        ],
        optionsEn: [
          "To keep data loading zero-bundle on the server and ship minimal JS to the browser",
          "Because `<Suspense>` is forbidden inside Client Components",
          "Because `.map()` cannot run in Server Components",
          "To disable TypeScript checking",
        ],
        answer: 0,
        explanationAr:
          "دفع `'use client'` إلى أطراف الشجرة يمنحك أفضل أداء وأمان ممكنين في معمارية RSC.",
        explanationEn:
          "Pushing `'use client'` to leaf islands maximizes server-side security and minimizes client bundle size.",
      },
      {
        questionAr:
          "ما الفائدة من استخدام `useTransition` عند تحديث حالة البحث `query`؟",
        questionEn:
          "What benefit does `useTransition` provide when updating the search filter?",
        optionsAr: [
          "حفظ البحث في قاعدة البيانات تلقائيًا",
          "إبقاء حقل الكتابة مستجيبًا وعدم حجب التفاعل أثناء إعادة تصفية القوائم الكبيرة",
          "إلغاء `aria-live`",
          "منع تشغيل `useOptimistic`",
        ],
        optionsEn: [
          "Automatically persisting the search query to a database",
          "Keeping typing responsive by marking the list filter as a non-urgent transition",
          "Disabling `aria-live` updates",
          "Blocking `useOptimistic` updates",
        ],
        answer: 1,
        explanationAr:
          "يتيح `useTransition` لـReact إعطاء الأولوية لإدخال المستخدم السريع وتأجيل التحديث الأثقل بسلاسة.",
        explanationEn:
          "`useTransition` lets React prioritize urgent keystrokes while rendering heavier list updates interruptibly.",
      },
      {
        questionAr:
          "ما الإجراء الأمني الإلزامي داخل أي Server Action (`'use server'`)؟",
        questionEn:
          "Which security check is mandatory inside every `'use server'` Action?",
        optionsAr: [
          "تغليف الكود بـ`dangerouslySetInnerHTML`",
          "تخزين كلمة المرور في `localStorage`",
          "التحقق من الهوية والصلاحيات وصحة جميع المدخلات على الخادم",
          "إلغاء HTTPS في الإنتاج",
        ],
        optionsEn: [
          "Wrapping output in `dangerouslySetInnerHTML`",
          "Storing passwords in `localStorage`",
          "Authenticating, authorizing, and validating every input on the server",
          "Disabling HTTPS in production",
        ],
        answer: 2,
        explanationAr:
          "لأن Server Actions نقاط نهاية عامة على HTTP، يجب عدم الثقة أبدًا بالبيانات القادمة من المتصفح.",
        explanationEn:
          "Because Server Actions are public HTTP endpoints, never trust client inputs without server checks.",
      },
      {
        questionAr: "أي سمة ARIA توضّح ما إذا كان زر «تحديد كمكتمل» مفعّلًا؟",
        questionEn:
          "Which ARIA attribute expresses whether the lesson completion toggle button is active?",
        optionsAr: [
          "`aria-hidden`",
          '`role="img"`',
          '`tabindex="-1"`',
          "`aria-pressed={lesson.completed}`",
        ],
        optionsEn: [
          "`aria-hidden`",
          '`role="img"`',
          '`tabindex="-1"`',
          "`aria-pressed={lesson.completed}`",
        ],
        answer: 3,
        explanationAr:
          "تُعلن `aria-pressed` حالة التبديل (`true`/`false`) لمستخدمي قارئات الشاشة بوضوح.",
        explanationEn:
          "`aria-pressed` announces the toggle state cleanly to screen reader users.",
      },
    ],
  },
];
