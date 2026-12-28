import type { CourseLesson } from "@/data/course-types";

export const nextjsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "nextjs-app-router-architecture",
    titleAr: "معمارية Next.js App Router وبنية المجلدات واتفاقيات الملفات",
    titleEn: "Next.js App Router architecture and file conventions",
    summaryAr:
      "تشريح معمارية التوجيه المستند إلى نظام الملفات في مجلد `app/` في Next.js 15/16، والتمييز الدقيق بين الملفات المحجوزة (`page.tsx` و`layout.tsx` و`template.tsx`)، وتنظيم المشروع عبر مجموعات المسارات `(group)` والمجلدات الخاصة `_components`، وفهم التموضع المشترك الآمن (Colocation) دون كشف الملفات غير الصفحية، ودور محرك البناء السريع Turbopack في التطوير والإنتاج، مع ضوابط أمنية تمنع تسرب الأسرار أو تعريض وحدات الخادم للعامة.",
    summaryEn:
      "Dissecting file-system routing inside the Next.js 15/16 `app/` directory, contrasting reserved file conventions (`page.tsx`, `layout.tsx`, `template.tsx`), organizing large codebases with Route Groups `(group)` and Private Folders `_components`, leveraging safe colocation without exposing non-page modules, understanding Turbopack's role in development and builds, and enforcing strict security boundaries so server secrets and internal modules never leak.",
    duration: "110 دقيقة",
    source: "https://nextjs.org/docs/app/getting-started/project-structure",
    prerequisitesAr: [
      "إتقان أساسيات React الحديثة (المكوّنات والخصائص والتركيب) وTypeScript بالوضع الصارم (`strict`).",
      "فهم مفاهيم HTTP الأساسية (المسارات URL، والطلبات والاستجابات، والفارق بين العميل والخادم).",
    ],
    prerequisitesEn: [
      "Solid command of modern React (components, props, composition) and TypeScript in `strict` mode.",
      "Understanding of core HTTP concepts (URL paths, request/response lifecycles, and client-vs-server execution).",
    ],
    objectivesAr: [
      "تصميم هيكل مسارات كامل داخل مجلد `app/` باستخدام الملفات المحجوزة `page.tsx` و`layout.tsx` و`template.tsx`.",
      "التمييز بين سلوك `layout.tsx` الذي يحافظ على الحالة عبر التنقل وبين `template.tsx` الذي يُعيد تركيب نسخة جديدة في كل انتقال.",
      "تنظيم التطبيقات الكبيرة باستخدام مجموعات المسارات `(group)` والمجلدات الخاصة `_components` مع الاستفادة من التموضع المشترك الآمن (Colocation).",
      "شرح كيف يسرّع Turbopack التحديث اللحظي (HMR) وتجميع الوحدات التزايدي في Next.js 15/16.",
      "تطبيق قواعد أمنية تمنع تعريض وحدات الخادم عبر ملفات محجوزة بالخطأ أو تسريب الأسرار عبر متغيرات `NEXT_PUBLIC_*`.",
    ],
    objectivesEn: [
      "Architect a complete route tree inside `app/` using reserved conventions (`page.tsx`, `layout.tsx`, `template.tsx`).",
      "Distinguish state-preserving `layout.tsx` wrappers from per-navigation remounting `template.tsx` wrappers.",
      "Structure scalable applications with Route Groups `(group)`, Private Folders `_components`, and safe module colocation.",
      "Explain how Turbopack accelerates incremental bundling and Fast Refresh in Next.js 15/16.",
      "Enforce security boundaries that prevent accidental exposure of internal files or secret leakage via `NEXT_PUBLIC_*` variables.",
    ],
    explanationAr: [
      "أعاد **Next.js App Router** صياغة كيفية بناء تطبيقات الويب الكاملة فوق React من خلال اعتماد مجلد `app/` كنقطة مركزية للتوجيه والتصيير المتداخل. بدلًا من أن يصبح كل ملف داخل مجلد التوجيه مسارًا عامًا متاحًا عبر المتصفح (كما كان شائعًا في النماذج الأقدم)، يعتمد App Router على **المجلدات لتعريف مقاطع المسار (Route Segments)** وعلى **ملفات محجوزة محددة** لتحديد السلوك الذي يُعرض فعليًا للمستخدم. لا يصبح أي مجلد مسارًا قابلاً للوصول عبر HTTP إلا إذا احتوى صراحةً على ملف `page.tsx` (لواجهات المستخدم) أو `route.ts` (لنقاط نهاية API).",
      "يمنحك هذا التصميم ميزة هندسية بالغة الأهمية تُعرف باسم **التموضع المشترك الآمن (Safe Colocation)**: يمكنك وضع مكوّنات واجهة مساعدة مثل `CourseCard.tsx`، وملفات أنواع `types.ts`، واختبارات الوحدة `helpers.test.ts` جنبًا إلى جنب داخل مجلد المسار نفسه دون أن يولّد Next.js مسارات URL لتلك الملفات. وإذا أردت التصريح بوضوح للفريق وللموجّه بأن مجلدًا بالكامل هو مجلد داخلي مستثنى من التوجيه حتى لو احتوى على ملفات بأسماء خاصة، يمكنك تسميته ببادئة شرطة سفلية مثل `_components/` أو `_lib/`.",
      "عندما تنمو التطبيقات إلى عشرات الصفحات بواجهات مختلفة (مثل صفحات التسويق العامة مقابل لوحة تحكم الطالب)، تتيح **مجموعات المسارات (Route Groups)** المحاطة بأقواس مثل `(marketing)/` و`(dashboard)/` تجميع المسارات منطقيًا وإعطاء كل مجموعة ملف `layout.tsx` مستقلًا دون أن يظهر اسم المجموعة في عنوان URL النهائي. وبالتوازي مع ذلك، يفرّق الإطار بدقة بين `layout.tsx` الذي يبقى مُركّبًا ويحفظ حالة المكوّنات الفرعية أثناء التنقل، وبين `template.tsx` الذي يُنشئ نسخة DOM وحالة جديدة كليًا عند كل انتقال بين المسارات الشقيقة.",
      "على صعيد أدوات البناء، انتقل Next.js 15 و16 للاعتماد على **Turbopack** (المكتوب بلغة Rust) كمحرك تجميع تزايدي يبني فقط المسارات والوحدات المطلوبة فعليًا أثناء التطوير مع تخزين مؤقت دقيق على مستوى الدوال، مما يقلص زمن بدء الخادم وزمن التحديث اللحظي (Fast Refresh) بشكل ملحوظ مقارنةً بـ Webpack في المشاريع الضخمة—مع الحفاظ على اتفاقيات App Router ونظام التحقق الصارم من TypeScript.",
    ],
    explanationEn: [
      "The **Next.js App Router** reimagines full-stack React architecture around the `app/` directory as a nested, file-system-driven routing and rendering hierarchy. Rather than turning every file in a routing folder into a public URL (as older pages-based routers did), the App Router uses **folders to define URL segments** and **reserved filenames** to opt segments into public routing. A directory is never publicly routable over HTTP unless it explicitly contains a `page.tsx` (for UI routes) or a `route.ts` (for HTTP route handlers).",
      "This model unlocks **safe colocation** by default: you can place feature-specific components (`CourseCard.tsx`), TypeScript types (`types.ts`), and unit tests right alongside `page.tsx` without exposing them as routes. Whenever you want to exclude an entire folder and all of its subfolders from routing explicitly—signaling architectural intent to both teammates and the router—prefix the folder name with an underscore, such as `_components/` or `_lib/`.",
      "As applications scale into distinct sections (such as public marketing pages versus an authenticated student portal), **Route Groups** wrapped in parentheses like `(marketing)/` and `(dashboard)/` let you organize routes logically and attach separate `layout.tsx` shells without adding the group name to the browser URL. Alongside layouts, Next.js distinguishes `layout.tsx` (which persists across sibling navigations and preserves state) from `template.tsx` (which creates a fresh component instance and resets DOM/state on every navigation).",
      "Under the hood, Next.js 15 and 16 adopt **Turbopack**—an incremental Rust-based bundler—to compile only the routes and modules actually requested during development and cache granular build work. This dramatically shortens cold starts and Fast Refresh turnaround on large monorepos while keeping App Router file conventions and strict TypeScript checking intact.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Next.js؟",
            "en": "From zero, no background 1: what is Next.js?"
          },
          "paragraphs": {
            "ar": [
              "إطار فوق React لبناء مواقع كاملة: صفحات سريعة وخادم وبيانات في مشروع واحد.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Next.js خطوة بخطوة",
            "en": "From zero 2: set up Next.js tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Node.js ثم أنشئ مشروعًا بـ npx create-next-app@latest my-app ثم npm run dev وافتح الرابط المحلي. ثبّت VS Code.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Next.js",
            "en": "From zero 3: your first practical success in Next.js"
          },
          "paragraphs": {
            "ar": [
              "غيّر نص الصفحة الرئيسية في app/page.tsx إلى Hello, World! واحفظ وشاهد التحديث.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: HTML/CSS/JavaScript ثم React ثم صفحات Next.js والتنقل ثم جلب البيانات ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: ["قبل خريطة مجلدات Next.js كاملة، هذه هي الفكرة في أبسط صورها: ملف واحد يمثل صفحة، ودالة ترجع ما يظهر فيها. إذا فهمت هذا الملف الصغير، فكل تنظيم لاحق يخدم هذه الفكرة نفسها."],
          en: ["Before the full Next.js folder map, here is the idea in its simplest form: one file is a page, and a function returns what appears on it. Once this small file makes sense, all later organization serves this same idea."],
        },
        code: {
          language: "tsx",
          snippet: "export default function Page() {\n  return <h1>مرحبًا بك في سند</h1>;\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `export default function Page() {` يعرّف دالة اسمها Page، وكلمتا export default تعنيان أن Next.js سيستخدم هذه الدالة صفحةً لهذا المسار. (2) `return <h1>مرحبًا بك في سند</h1>;` يرجع العنوان الذي يراه الزائر، وهذه الكتابة الشبيهة بـHTML داخل JavaScript اسمها JSX. (3) `}` يغلق الدالة. ضع هذا الملف باسم page.tsx داخل مجلد app وستصبح عندك صفحة تعمل.",
            en: "Line by line: (1) `export default function Page() {` defines a function named Page; export default tells Next.js to use it as the page for this route. (2) `return <h1>...</h1>;` returns the heading the visitor sees; this HTML-like syntax is JSX. (3) `}` closes the function. Put this in page.tsx inside the app folder and you have a working page.",
          },
          expectedOutput: "تظهر صفحة فيها عنوان رئيسي: مرحبًا بك في سند",
        },
      },
      {
        title: {
          ar: "شجرة `app/` والتموضع المشترك الآمن (Colocation)",
          en: "The `app/` route tree and safe colocation",
        },
        paragraphs: {
          ar: [
            "في App Router، يُمثّل الجذر `app/` المسار `/`، وكل مجلد متداخل يضيف مقطعًا جديدًا إلى عنوان URL. الملف `app/layout.tsx` هو **التخطيط الجذري (Root Layout)** الإلزامي الذي يجب أن يعرّف وسمَي `<html>` و`<body>` مرة واحدة فقط، بينما يعرض `app/page.tsx` المحتوى الفعلي للصفحة الرئيسية.",
            "بفضل قاعدة أن الملفات المحجوزة فقط تُعرّف المسارات، يمكنك وضع ملف `CourseSummaryCard.tsx` داخل `app/courses/` دون أن يصبح الرابط `/courses/CourseSummaryCard` صالحًا (سيُعيد الخادم `404`). هذا يمكّن الفرق من تنظيم الشيفرة حسب الميزة (Feature-based Architecture) مع ضمان عدم تعريض أي وحدة مساعدة بطريق الخطأ.",
          ],
          en: [
            "Inside `app/`, the root directory maps to `/` and every nested folder appends a URL segment. The root `app/layout.tsx` is mandatory and must render the document's `<html>` and `<body>` tags, while `app/page.tsx` defines the UI rendered at `/`.",
            "Because only reserved filenames create public endpoints, placing `CourseSummaryCard.tsx` directly inside `app/courses/` never creates a `/courses/CourseSummaryCard` URL (requesting it returns `404`). Teams can therefore colocate feature helpers right beside their routes without accidentally publishing internal files.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// شجرة مجلدات داخل apps/web/src/app/:
// app/
// ├── layout.tsx              -> تخطيط جذري مطلوب (<html> و<body>)
// ├── page.tsx                -> مسار عام: /
// └── courses/
//     ├── page.tsx            -> مسار عام: /courses
//     ├── CourseCard.tsx      -> مكوّن مجاور (ليس مسارًا عامًا)
//     └── _lib/
//         └── formatters.ts   -> مجلد خاص (مستبعد صراحة من التوجيه)

// app/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Sanad Academy",
  description: "Bilingual computer science and engineering curriculum",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}`,
          explanation: {
            ar: "يعرّف `app/layout.tsx` بنية المستند الجذرية (`html` و`body`) واتجاه اللغة، بينما تبقى الملفات المتوضعة بجانبه مثل `CourseCard.tsx` غير قابلة للوصول كمسار URL.",
            en: "`app/layout.tsx` defines the required document shell (`html` and `body`) with RTL/language attributes, while colocated files like `CourseCard.tsx` remain non-routable.",
          },
          expectedOutput:
            "Serves `/` via `app/page.tsx` wrapped in RootLayout, serves `/courses` via `app/courses/page.tsx`, and returns HTTP 404 for `/courses/CourseCard` or `/courses/_lib/formatters`.",
        },
      },
      {
        title: {
          ar: "الملفات المحجوزة: `page.tsx` مقابل `layout.tsx` مقابل `template.tsx`",
          en: "Reserved files: `page.tsx` vs `layout.tsx` vs `template.tsx`",
        },
        paragraphs: {
          ar: [
            "يُشترك `layout.tsx` و`template.tsx` في التفافهما حول المسارات الأبناء عبر الخاصية `children`، لكن الفارق السلوكي بينهما حاسم: **يبقى `layout.tsx` حيًا ومثبّتًا** عند التنقل بين صفحات داخل نفس المقطع، فيحفظ حالة المكوّنات الداخلية (مثل نص مكتوب في شريط بحث أو موضع التمرير) ولا يُعيد تشغيل تأثيرات `useEffect`.",
            "أما **`template.tsx`** فيُنشئ نسخة جديدة تمامًا من كل مكوّن بداخله عند كل انتقال مسار، فيُصفّر الحالة المحلية ويُعيد تشغيل `useEffect` وحركات الدخول CSS. يُستخدم `template.tsx` فقط عند وجود حاجة محددة مثل تسجيل مشاهدات الصفحة عند كل تنقل أو تشغيل حركة انتقال دخول لكل صفحة أو إعادة تعيين نموذج تقييم تلقائيًا.",
          ],
          en: [
            "Both `layout.tsx` and `template.tsx` wrap child segments via `children`, yet their runtime lifecycle differs fundamentally: **`layout.tsx` persists across navigations** between sibling routes, preserving interactive component state (such as search input text or sidebar scroll offset) and avoiding unnecessary effect re-runs.",
            "By contrast, **`template.tsx` mounts a brand-new instance** on every route navigation, resetting client state, re-running `useEffect`, and re-triggering entry animations. Reach for `template.tsx` only when remounting is explicitly required—for example, per-page enter animations or resetting feedback forms on route change.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/courses/template.tsx
// يُعاد تركيبه عند كل تنقل بين /courses/nextjs و/courses/react
import type { ReactNode } from "react";

interface CoursesTemplateProps {
  children: ReactNode;
}

export default function CoursesTemplate({ children }: CoursesTemplateProps) {
  return (
    <div className="animate-fade-in" data-transition-boundary="course-view">
      {children}
    </div>
  );
}

// ترتيب تعشيش التصيير داخل أي مقطع:
// <Layout>
//   <Template key={routeParam}>
//     <ErrorBoundary fallback={<Error />}>
//       <Suspense fallback={<Loading />}>
//         <Page />
//       </Suspense>
//     </ErrorBoundary>
//   </Template>
// </Layout>`,
          explanation: {
            ar: "يقع `template.tsx` داخليًا أسفل `layout.tsx` وفوق `page.tsx`، ويحصل تلقائيًا على مفتاح فريد يتبدل عند التنقل لإجبار React على إعادة التركيب.",
            en: "`template.tsx` sits inside `layout.tsx` and above `page.tsx`, receiving a route-keyed boundary so React remounts its subtree on each navigation.",
          },
          expectedOutput:
            "Navigating from `/courses/nextjs` to `/courses/react` preserves `app/courses/layout.tsx` state while remounting `CoursesTemplate` and replaying `animate-fade-in`.",
        },
        table: {
          title: {
            ar: "مقارنة الملفات والمجلدات المحجوزة في Next.js App Router",
            en: "Comparison of core Next.js App Router file and folder conventions",
          },
          headers: {
            ar: ["الاتفاقية", "يُنشئ مسار URL؟", "السلوك الأساسي"],
            en: ["Convention", "Creates URL segment?", "Primary behavior"],
          },
          rows: [
            {
              cellsAr: [
                "`page.tsx`",
                "نعم (يجعل المجلد متاحًا)",
                "يعرّف واجهة المستخدم الفريدة لمقطع المسار الحالي",
              ],
              cellsEn: [
                "`page.tsx`",
                "Yes (makes folder public)",
                "Defines the unique UI rendered for the current route segment",
              ],
            },
            {
              cellsAr: [
                "`layout.tsx`",
                "لا (يغلف المسارات الأبناء)",
                "واجهة مشتركة تبقى مركّبة وتحفظ الحالة أثناء التنقل",
              ],
              cellsEn: [
                "`layout.tsx`",
                "No (wraps child routes)",
                "Shared shell that persists and preserves state across navigations",
              ],
            },
            {
              cellsAr: [
                "`template.tsx`",
                "لا (يغلف المسارات الأبناء)",
                "يُعيد تركيب نسخة جديدة وتصفير الحالة عند كل تنقل",
              ],
              cellsEn: [
                "`template.tsx`",
                "No (wraps child routes)",
                "Creates a fresh instance and resets state on every navigation",
              ],
            },
            {
              cellsAr: [
                "`(group)/`",
                "لا (مجموعة مسارات)",
                "ينظم المسارات ويسمح بـ `layout.tsx` مستقل دون تغيير URL",
              ],
              cellsEn: [
                "`(group)/`",
                "No (Route Group)",
                "Organizes routes and attaches scoped layouts without affecting URLs",
              ],
            },
            {
              cellsAr: [
                "`_folder/`",
                "لا (مجلد خاص)",
                "يستثني المجلد وكل ما بداخله من نظام التوجيه نهائيًا",
              ],
              cellsEn: [
                "`_folder/`",
                "No (Private Folder)",
                "Opts the folder and all nested files out of routing completely",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مجموعات المسارات `(group)` والمجلدات الخاصة `_components`",
          en: "Route Groups `(group)` and Private Folders `_components`",
        },
        paragraphs: {
          ar: [
            "تتيح **مجموعات المسارات (Route Groups)** — وهي مجلدات تُسمّى داخل قوسين مثل `(public)` و`(portal)` — فصل التطبيق إلى نطاقات معمارية بتخطيطات مستقلة دون تشويه عناوين URL. فمثلًا يطابق الملف `app/(public)/about/page.tsx` المسار `/about` مباشرةً مع استخدام تخطيط التسويق، بينما يطابق `app/(portal)/billing/page.tsx` المسار `/billing` مع شريط جانبي للوحة التحكم.",
            "احذر من تعارض المسارات بين مجموعتين مختلفتين: إذا أنشأت `app/(public)/page.tsx` و`app/(portal)/page.tsx` معًا فسيطابق كلاهما المسار `/` وسيفشل البناء بخطأ تعارض صريح. كما أن المجلدات الخاصة المسبوقة بشرطة سفلية مثل `_components/` تضمن أنه حتى لو احتوى المجلد على ملف باسم `page.tsx` (مثل نموذج اختباري أو مكون داخلي)، فلن يُعامله Next.js كمسار عام أبدًا.",
          ],
          en: [
            "**Route Groups**—folders wrapped in parentheses such as `(public)` and `(portal)`—let you partition an application into distinct layout domains without polluting URL paths. For instance, `app/(public)/about/page.tsx` resolves to `/about` with a marketing header, while `app/(portal)/billing/page.tsx` resolves to `/billing` with a dashboard sidebar.",
            "Never define two routes in different groups that resolve to the exact same URL path (such as both `(public)/page.tsx` and `(portal)/page.tsx` resolving to `/`), as Next.js will fail the build with a route conflict error. Meanwhile, Private Folders prefixed with an underscore like `_components/` opt their entire subtree out of routing even if a nested file happens to share a reserved filename.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// مثال معمارية تخطيطات متعددة بمجموعات مسارات ومجلدات خاصة:
// app/
// ├── (marketing)/
// │   ├── layout.tsx          -> شريط تنقل وتذييل عامان
// │   ├── page.tsx            -> URL: /
// │   └── pricing/
// │       ├── page.tsx        -> URL: /pricing
// │       └── _components/
// │           └── PlanGrid.tsx -> مستبعد من التوجيه
// └── (dashboard)/
//     ├── layout.tsx          -> هيكل شريط جانبي للمصادقين
//     └── tracks/
//         └── page.tsx        -> URL: /tracks

// app/(dashboard)/layout.tsx
import type { ReactNode } from "react";
import Link from "next/link";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[16rem_1fr]">
      <aside className="border-e border-slate-200 bg-white p-4">
        <nav aria-label="Dashboard navigation" className="flex flex-col gap-2">
          <Link href="/tracks" className="rounded px-3 py-2 hover:bg-slate-100">
            Learning Tracks
          </Link>
        </nav>
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}`,
          explanation: {
            ar: "توفّر مجموعة `(dashboard)` تخطيطًا جانبيًا خاصًا بمسار `/tracks` دون إضافة كلمة `dashboard` إلى عنوان المتصفح، مع استخدام `border-e` لدعم RTL وLTR.",
            en: "The `(dashboard)` route group gives `/tracks` a dedicated sidebar layout without adding `dashboard` to the URL, using logical `border-e` for RTL/LTR compatibility.",
          },
          expectedOutput:
            "Renders `/` and `/pricing` inside `(marketing)/layout.tsx`, and `/tracks` inside `(dashboard)/layout.tsx` with clean URLs.",
        },
      },
      {
        title: {
          ar: "محرك البناء Turbopack وحدود الأمان في بنية `app/`",
          en: "Turbopack incremental bundling and security boundaries in `app/`",
        },
        paragraphs: {
          ar: [
            "يعتمد Next.js 15/16 على **Turbopack** لتقديم تجربة تطوير سريعة للغاية عبر تجميع المسار الذي تزوره فعليًا فقط (On-demand Route Compilation) مع تخزين مؤقت تزايدي للوحدات. يُفعَّل Turbopack تلقائيًا في Next.js 16 (أو عبر الراية `--turbopack` في Next.js 15)، مما يتيح للمشروع أن ينمو إلى مئات المسارات دون تباطؤ بدء خادم التطوير.",
            "من الناحية الأمنية، من الأخطاء الشائعة الاعتقاد بأن المجلدات الخاصة `_lib/` أو التموضع المشترك يمنعان تسرب الأسرار إلى المتصفح. في الواقع، المجلد الخاص يمنع **توليد مسار URL فقط**، لكنه لا يمنع حزمة العميل من استيراد ملف بداخله بالخطأ إذا استورده مكوّن عميل (`\"use client\"`). كذلك فإن أي متغير بيئة يبدأ بالبادئة `NEXT_PUBLIC_` يُضمَّن حرفيًا داخل شيفرة JavaScript المُرسلة لكل متصفح، ولذلك يجب ألا يحمل أي مفتاح سري أو سلسلة اتصال قاعدة بيانات أبدًا.",
          ],
          en: [
            "Next.js 15/16 leverages **Turbopack** to deliver fast development cycles through on-demand route compilation and fine-grained incremental caching. Enabled by default in Next.js 16 (and via `--turbopack` in Next.js 15), Turbopack compiles only the active route graph so large applications remain snappy as they scale.",
            "From a security perspective, never mistake Private Folders (`_lib/`) or colocation for a client-bundle boundary. A `_folder` only prevents **URL route generation**—if a Client Component imports a file inside `_lib/`, the bundler will still ship that module to the browser. Likewise, every `NEXT_PUBLIC_*` environment variable is statically inlined into the public client bundle and must never hold API secrets, database URLs, or signing keys.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// app/courses/_lib/env-config.ts
// فصل آمن للإعداد العام مقابل أسرار الخادم فقط

// قيمة عامة غير حساسة (آمنة للتضمين في حزم المتصفح)
export const PUBLIC_APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

// مساعد خادم فقط: أبقِ الأسرار خارج NEXT_PUBLIC_* واستيرادات العميل
export function getInternalApiOrigin(): string {
  const origin = process.env.INTERNAL_API_ORIGIN;
  if (!origin) {
    throw new Error("Missing INTERNAL_API_ORIGIN environment variable");
  }
  return origin;
}`,
          explanation: {
            ar: "يُفصل بين الإعدادات العامة غير الحساسة (`NEXT_PUBLIC_APP_URL`) وبين إعدادات الخادم الخاصة (`INTERNAL_API_ORIGIN`) التي لا تُضمّن في حزمة العميل.",
            en: "Separates safe public config (`NEXT_PUBLIC_APP_URL`) from private server-only configuration (`INTERNAL_API_ORIGIN`) that is never exposed to browser bundles.",
          },
          expectedOutput:
            "Exposes only `PUBLIC_APP_URL` to browser code while keeping `INTERNAL_API_ORIGIN` strictly confined to the Node.js server runtime.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: المجلدات الخاصة لا تعزل الأسرار عن حزمة العميل",
            en: "Security rule: Private Folders and colocation are not secret boundaries",
          },
          body: {
            ar: "تسمية مجلد بـ `_lib/` تمنع إنشاء مسار HTTP له فقط، لكنها لا تمنع استيراده من مكوّن عميل. احفظ الأسرار دائمًا في متغيرات بيئة بدون بادئة `NEXT_PUBLIC_`، وأضف `import \"server-only\"` في وحدات الخادم الحساسة لمنع تجميعها في المتصفح وقت البناء، وتجنّب إنشاء ملفات `route.ts` غير محمية بالمصادقة والتحقق.",
            en: "Prefixing a folder with `_lib/` only opts it out of URL routing; it does not block a Client Component from importing it into the browser bundle. Store secrets strictly in non-`NEXT_PUBLIC_*` environment variables, guard server modules with `import \"server-only\"`, and never expose internal endpoints in `route.ts` without server-side authentication and authorization.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعارض المسارات الناتج عن مجموعتَي Route Groups بمسار URL متطابق",
          en: "Route collisions across sibling Route Groups",
        },
        body: {
          ar: "لأن أسماء المجموعات مثل `(marketing)` و`(shop)` تُحذف من عنوان URL، فإن وجود `app/(marketing)/page.tsx` و`app/(shop)/page.tsx` في الوقت نفسه يولّد مسارين للرابط `/` ويؤدي إلى فشل البناء. تأكد من أن لكل مسار نهائي ملف `page.tsx` وحيد.",
          en: "Because parenthesized group names like `(marketing)` and `(shop)` are stripped from URLs, defining both `app/(marketing)/page.tsx` and `app/(shop)/page.tsx` creates two handlers for `/` and fails the build. Ensure every resolved URL path maps to a single `page.tsx`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `template.tsx` بدل `layout.tsx` للتنقل العام في التطبيق",
          en: "Using `template.tsx` instead of `layout.tsx` for persistent navigation shells",
        },
        body: {
          ar: "وضع شريط التنقل أو القائمة الجانبية داخل `template.tsx` يؤدي إلى هدمها وإعادة بنائها في كل نقرة رابط، مما يُفقد المستخدم موضع التمرير وحالة حقول البحث ويُعيد تشغيل التأثيرات بلا مبرر. اجعل `layout.tsx` هو الخيار الافتراضي دائمًا.",
          en: "Placing a global navbar or sidebar inside `template.tsx` tears it down and remounts it on every navigation, wiping scroll positions and search inputs while re-triggering effects unnecessarily. Default to `layout.tsx` unless remounting is explicitly desired.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: هيكلة تطبيق أكاديمي باستخدام مجموعات المسارات والمجلدات الخاصة",
          en: "Exercise 1: Structure an academic web app with Route Groups and Private Folders",
        },
        prompt: {
          ar: "صمّم بنية مجلد `app/` وملف التخطيط الخاص بمجموعة `(student)` بحيث تعرض المسارات العامة (`/`, `/catalog`) تخطيطًا تسويقيًا، بينما تعرض مسارات الطالب (`/courses`, `/progress`) شريطًا جانبيًا مشتركًا، مع عزل المكوّنات المساعدة داخل `_components`.",
          en: "Design an `app/` folder hierarchy and write `app/(student)/layout.tsx` so public routes (`/`, `/catalog`) share a marketing layout, student routes (`/courses`, `/progress`) share a persistent sidebar layout, and helper UI lives inside `_components`.",
        },
        requirements: {
          ar: [
            "استخدم مجموعتي مسارات `(marketing)` و`(student)` دون ظهور أسمائهما في URL.",
            "ضع مكوّن `SidebarLink` داخل مجلد خاص `_components/` لمنع توجيهه.",
            "اكتب `app/(student)/layout.tsx` بـ TypeScript الصارم مع دعم RTL/LTR باستخدام خصائص CSS المنطقية (`border-e` و`ps-`).",
            "تجنّب أي تعارض على المسار الجذري `/`.",
          ],
          en: [
            "Use `(marketing)` and `(student)` Route Groups without adding group names to URLs.",
            "Place `SidebarLink` inside a `_components/` Private Folder so it is excluded from routing.",
            "Write `app/(student)/layout.tsx` in strict TypeScript with RTL/LTR-safe logical classes (`border-e`, `ps-`).",
            "Ensure zero URL collision on `/`.",
          ],
        },
        hint: {
          ar: "اجعل `page.tsx` الخاص بالصفحة الرئيسية `/` داخل `(marketing)/page.tsx` فقط، وأنشئ مسار `/courses` داخل `(student)/courses/page.tsx`.",
          en: "Place the root `/` page strictly in `(marketing)/page.tsx`, and define `/courses` in `(student)/courses/page.tsx`.",
        },
        solution: {
          language: "tsx",
          code: `// بنية المجلدات:
// app/
// ├── layout.tsx                     -> الجذر <html> و<body>
// ├── (marketing)/
// │   ├── layout.tsx                 -> ترويسة/تذييل عامان
// │   ├── page.tsx                   -> /
// │   └── catalog/page.tsx           -> /catalog
// └── (student)/
//     ├── layout.tsx                 -> شريط طالب جانبي دائم
//     ├── _components/
//     │   └── SidebarNav.tsx         -> مساعد خاص (غير قابل للتوجيه)
//     ├── courses/page.tsx           -> /courses
//     └── progress/page.tsx          -> /progress

// app/(student)/layout.tsx
import type { ReactNode } from "react";
import Link from "next/link";

interface StudentLayoutProps {
  children: ReactNode;
}

const STUDENT_LINKS = [
  { href: "/courses", label: "My Courses" },
  { href: "/progress", label: "Progress" },
] as const;

export default function StudentLayout({ children }: StudentLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[15rem_1fr]">
      <aside className="border-e border-slate-200 bg-white p-4">
        <nav aria-label="Student portal" className="flex flex-col gap-1">
          {STUDENT_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="ps-0 lg:ps-6 p-6">{children}</main>
    </div>
  );
}`,
          explanation: {
            ar: "يُفصل التخطيط العام عن تخطيط الطالب دون تغيير عناوين URL، وتبقى حالة القائمة الجانبية محفوظة عند التنقل بين `/courses` و`/progress`.",
            en: "Separates marketing and student shells without altering URLs, while keeping the sidebar mounted and stateful across `/courses` and `/progress`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختيار `template.tsx` لإعادة تعيين انتقالات الصفحة بأمان",
          en: "Exercise 2: Implementing a per-navigation transition wrapper with `template.tsx`",
        },
        prompt: {
          ar: "اكتب ملف `app/(student)/courses/template.tsx` يُعيد تركيب حاوية المحتوى عند الانتقال بين الدروس مع الحفاظ على التخطيط الأب `app/(student)/layout.tsx` ثابتًا، وتأكد من عدم تمرير أي متغير سري عبر `NEXT_PUBLIC_*`.",
          en: "Author `app/(student)/courses/template.tsx` so the lesson content wrapper remounts cleanly on every navigation while `app/(student)/layout.tsx` remains mounted, keeping all config strictly type-safe and free of leaked secrets.",
        },
        requirements: {
          ar: [
            "عرّف نوع خصائص `CoursesTemplateProps` بدقة (`children: ReactNode`).",
            "أضف سمة دلالية أو صنف حركة دخول يُعاد تشغيله عند كل انتقال.",
            "اشرح في تعليق قصير لماذا اختير `template.tsx` هنا بدل `layout.tsx`.",
          ],
          en: [
            "Type `CoursesTemplateProps` strictly with `children: ReactNode`.",
            "Include a semantic wrapper or CSS entry animation class that replays on navigation.",
            "Include a concise comment explaining why `template.tsx` is chosen over `layout.tsx`.",
          ],
        },
        hint: {
          ar: "يستقبل `template.tsx` الخاصية `children` فقط تمامًا مثل `layout.tsx`، لكن Next.js يُعيد تركيبه تلقائيًا عند تغيّر المسار الابن.",
          en: "`template.tsx` accepts `children` just like `layout.tsx`, and Next.js automatically remounts it whenever the active child route changes.",
        },
        solution: {
          language: "tsx",
          code: `// app/(student)/courses/template.tsx
import type { ReactNode } from "react";

interface CoursesTemplateProps {
  children: ReactNode;
}

// template.tsx يُعاد تركيبه عند كل تنقل ابن فتُصفّر حركات الدخول
// وحالة واجهة محلية لكل درس دون فك تخطيط الشريط الأب.
export default function CoursesTemplate({ children }: CoursesTemplateProps) {
  return (
    <section
      aria-live="polite"
      className="motion-safe:animate-fade-in space-y-6"
    >
      {children}
    </section>
  );
}`,
          explanation: {
            ar: "يحترم الصنف `motion-safe:animate-fade-in` تفضيلات إمكانية الوصول (تقليل الحركة)، ويُعيد تركيب القسم فقط دون المساس بالتخطيط الأب.",
            en: "`motion-safe:animate-fade-in` respects reduced-motion accessibility preferences while remounting only the content area inside the persistent parent layout.",
          },
        },
      },
    ],
    takeawaysAr: [
      "في Next.js App Router تحدّد المجلدات مقاطع URL، ولا يصبح المجلد مسارًا عامًا إلا بوجود `page.tsx` أو `route.ts`.",
      "التموضع المشترك (Colocation) آمن افتراضيًا، والمجلدات الخاصة `_components/` تستثني كامل شجرتها الفرعية من التوجيه صراحةً.",
      "مجموعات المسارات `(group)` تتيح تنظيم المشروع وتخصيص `layout.tsx` لكل نطاق دون إضافة اسم المجموعة إلى عنوان URL.",
      "يحافظ `layout.tsx` على التركيب والحالة عبر التنقلات، بينما يُعيد `template.tsx` التركيب وتصفير الحالة عند كل انتقال.",
      "المجلدات الخاصة لا تمنع تسرّب الأسرار إلى المتصفح؛ اعزل الأسرار عن `NEXT_PUBLIC_*` واستخدم `server-only` لوحدات الخادم.",
    ],
    takeawaysEn: [
      "In the Next.js App Router, folders define URL segments and only `page.tsx` or `route.ts` make a segment publicly routable.",
      "Colocation is safe by default, and `_folder/` Private Folders explicitly opt their entire subtree out of routing.",
      "Route Groups `(group)` organize features and attach scoped layouts without changing browser URLs.",
      "`layout.tsx` preserves mounted state across sibling navigations, whereas `template.tsx` remounts on every navigation.",
      "Private Folders are not a secret boundary: keep secrets out of `NEXT_PUBLIC_*` and protect server modules with `server-only`.",
    ],
    glossary: [
      {
        term: "Route Segment",
        definition: {
          ar: "مجلد داخل `app/` يمثّل جزءًا واحدًا من مسار URL (مثل `courses` في `/courses/nextjs`).",
          en: "A folder inside `app/` corresponding to a single segment of a URL path (such as `courses` in `/courses/nextjs`).",
        },
      },
      {
        term: "Route Group `(group)`",
        definition: {
          ar: "مجلد محاط بأقواس يُستخدم لتجميع المسارات وتطبيق تخطيطات مستقلة دون تضمين اسمه في عنوان URL.",
          en: "A parenthesized folder used to group routes and scope layouts without adding the folder name to the URL path.",
        },
      },
      {
        term: "Private Folder `_folder`",
        definition: {
          ar: "مجلد يبدأ بشرطة سفلية يستبعده App Router مع كافة ملفاته الفرعية من التوجيه تلقائيًا.",
          en: "An underscore-prefixed folder explicitly excluded—along with all its children—from App Router URL matching.",
        },
      },
      {
        term: "Colocation",
        definition: {
          ar: "وضع المكوّنات والأنواع والاختبارات المساعدة بجانب `page.tsx` داخل مجلد المسار نفسه دون تعريضها كمسارات عامة.",
          en: "Placing helper components, types, and tests alongside `page.tsx` inside a route folder without exposing them as public routes.",
        },
      },
      {
        term: "Turbopack",
        definition: {
          ar: "محرك تجميع تزايدي مكتوب بلغة Rust مدمج في Next.js 15/16 لتسريع البناء والتحديث اللحظي عند الطلب.",
          en: "A Rust-powered incremental bundler integrated into Next.js 15/16 for fast on-demand route compilation and Fast Refresh.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// مرجع كامل لمعمارية جذر App Router ومجموعة مسارات
// ملف: app/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    default: "Sanad Academy",
    template: "%s | Sanad Academy",
  },
  description: "University-grade full-stack engineering curriculum",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" dir="ltr">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white px-6 py-4">
          <nav aria-label="Primary" className="flex items-center gap-6">
            <Link href="/" className="font-semibold">
              Home
            </Link>
            <Link href="/courses" className="text-slate-600 hover:text-slate-900">
              Courses
            </Link>
          </nav>
        </header>
        <div className="mx-auto max-w-5xl px-6 py-8">{children}</div>
      </body>
    </html>
  );
}`,
    quiz: [
      {
        questionAr:
          "في Next.js App Router، إذا وضعت ملفًا باسم `CourseCard.tsx` داخل `app/courses/` بجانب `page.tsx`، ماذا يحدث عند زيارة `/courses/CourseCard`؟",
        questionEn:
          "In the Next.js App Router, if you place `CourseCard.tsx` inside `app/courses/` alongside `page.tsx`, what happens when a user visits `/courses/CourseCard`?",
        optionsAr: [
          "يعرض Next.js المكوّن `CourseCard` كصفحة مستقلة تلقائيًا",
          "يُعيد Next.js استجابة `404 Not Found` لأن الملفات المحجوزة فقط مثل `page.tsx` تُنشئ مسارات عامة",
          "يفشل بناء المشروع لأن `app/` لا يسمح إلا بملفات `page.tsx`",
          "يُحمَّل الملف كملف نصي خام إلى المتصفح",
        ],
        optionsEn: [
          "Next.js automatically renders `CourseCard` as a standalone page",
          "Next.js returns `404 Not Found` because only reserved files like `page.tsx` create public routes",
          "The build fails because `app/` only permits `page.tsx` files",
          "The raw TypeScript source file is downloaded by the browser",
        ],
        answer: 1,
        explanationAr:
          "يدعم App Router التموضع المشترك الآمن (Colocation): لا يصبح أي ملف مسارًا قابلاً للوصول إلا إذا كان ملفًا محجوزًا مثل `page.tsx` أو `route.ts`.",
        explanationEn:
          "The App Router supports safe colocation by default: non-reserved files inside `app/` are never exposed as public URLs.",
      },
      {
        questionAr:
          "ما الفرق الأساسي بين `layout.tsx` و`template.tsx` عند التنقل بين صفحتين شقيقتين داخل نفس المقطع؟",
        questionEn:
          "What is the key behavioral difference between `layout.tsx` and `template.tsx` when navigating between sibling pages in the same segment?",
        optionsAr: [
          "`template.tsx` يعمل على الخادم فقط بينما `layout.tsx` يعمل على العميل فقط",
          "`layout.tsx` يحافظ على التركيب والحالة المحلية، بينما يُعيد `template.tsx` تركيب نسخة جديدة وتصفير الحالة عند كل تنقل",
          "`template.tsx` يحل محل وسم `<html>` و`<body>` في كل صفحة",
          "لا يوجد فرق سلوكي؛ إنهما مجرد اسمين بديلين للملف نفسه",
        ],
        optionsEn: [
          "`template.tsx` is server-only while `layout.tsx` is client-only",
          "`layout.tsx` stays mounted and preserves state, whereas `template.tsx` creates a fresh instance and resets state on every navigation",
          "`template.tsx` replaces the root `<html>` and `<body>` tags on every route",
          "There is no runtime difference; they are aliases for the same file",
        ],
        answer: 1,
        explanationAr:
          "يحافظ `layout.tsx` على حالة المكوّنات الداخلية وموضع التمرير بين التنقلات، بينما يفرض `template.tsx` إعادة التركيب في كل انتقال.",
        explanationEn:
          "`layout.tsx` persists across sibling route changes to preserve state, while `template.tsx` remounts a fresh subtree on each navigation.",
      },
      {
        questionAr:
          "ما عنوان URL الذي يطابقه الملف `app/(dashboard)/settings/page.tsx`؟",
        questionEn:
          "Which URL path does `app/(dashboard)/settings/page.tsx` resolve to?",
        optionsAr: [
          "`/(dashboard)/settings`",
          "`/dashboard/settings`",
          "`/settings`",
          "لا يُنشئ مسارًا لأن الأقواس تعطّل التوجيه للمجلد بالكامل",
        ],
        optionsEn: [
          "`/(dashboard)/settings`",
          "`/dashboard/settings`",
          "`/settings`",
          "It creates no route because parentheses disable routing for the entire folder",
        ],
        answer: 2,
        explanationAr:
          "المجلدات المحاطة بأقواس هي Route Groups تُحذف من مسار URL النهائي وتُستخدم لتنظيم الملفات وتخصيص الـLayouts.",
        explanationEn:
          "Parenthesized folders are Route Groups omitted from the resolved URL path, so the route resolves cleanly to `/settings`.",
      },
      {
        questionAr:
          "أي عبارة صحيحة أمنيًا بخصوص المجلد الخاص `app/_lib/` ومتغيرات `NEXT_PUBLIC_*`؟",
        questionEn:
          "Which security statement is accurate regarding `app/_lib/` Private Folders and `NEXT_PUBLIC_*` variables?",
        optionsAr: [
          "وضع مفتاح API سري داخل `app/_lib/` يمنع المتصفح من الحصول عليه حتى لو استورده مكوّن عميل",
          "بادئة `NEXT_PUBLIC_` تُشفّر قيمة المتغير قبل إرسالها إلى المتصفح",
          "مجلد `_lib/` يمنع إنشاء مسار URL فقط ولا يمنع تسرب الملف لحزمة العميل إذا استُورد من عميل، وأي متغير `NEXT_PUBLIC_*` يُضمّن علنًا في حزمة المتصفح",
          "متغيرات البيئة في Next.js غير مقروءة داخل `app/` أصلًا",
        ],
        optionsEn: [
          "Placing an API secret inside `app/_lib/` prevents it from reaching the browser even if imported by a Client Component",
          "The `NEXT_PUBLIC_` prefix automatically encrypts values before sending them to the browser",
          "`_lib/` only opts out of URL routing (not client bundling), and every `NEXT_PUBLIC_*` variable is publicly inlined into browser JavaScript",
          "Environment variables cannot be read anywhere inside `app/`",
        ],
        answer: 2,
        explanationAr:
          "لا يُعدّ `_lib/` حاجزًا أمنيًا ضد التجميع على العميل؛ يجب حماية وحدات الخادم بـ `import \"server-only\"` وحصر الأسرار في متغيرات بدون `NEXT_PUBLIC_`.",
        explanationEn:
          "`_lib/` only opts out of URL routing; secrets must stay out of `NEXT_PUBLIC_*` and sensitive server modules should enforce `import \"server-only\"`.",
      },
    ],
  },
  {
    slug: "nextjs-server-client-components",
    titleAr: "مكوّنات الخادم مقابل مكوّنات العميل (`RSC` و`\"use client\"`)",
    titleEn: "Server Components vs Client Components (`RSC` and `\"use client\"`)",
    summaryAr:
      "فهم نموذج React Server Components (RSC) الافتراضي في Next.js App Router، وكيف تقلّص شجرة الخادم حجم JavaScript المرسلة للمتصفح إلى الصفر عبر حزمة RSC Payload، وإستراتيجية وضع حدّ `\"use client\"` عند أوراق الشجرة (Leaf Boundaries)، ونمط تركيب وتمرير مكوّنات الخادم كـ `children` داخل مكوّنات العميل، وحماية الأسرار وعملاء قواعد البيانات بحاجز `import \"server-only\"`.",
    summaryEn:
      "Mastering the Server-Components-by-default model in the Next.js App Router, understanding how server subtrees ship zero client JavaScript via the RSC Payload, pushing `\"use client\"` boundaries down to interactive leaves, composing Server Components inside Client Components via `children` slots, and enforcing compile-time secret isolation with `import \"server-only\"`.",
    duration: "110 دقيقة",
    source: "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    prerequisitesAr: [
      "فهم بنية مجلد `app/` والملفات المحجوزة في Next.js App Router.",
      "إلمام بحالة React (`useState` و`useEffect`) ومفاهيم الدوال غير المتزامنة `async/await`.",
    ],
    prerequisitesEn: [
      "Understanding of the `app/` directory and reserved file conventions in Next.js.",
      "Familiarity with React Hooks (`useState`, `useEffect`) and TypeScript `async/await`.",
    ],
    objectivesAr: [
      "التمييز بين React Server Components (RSC) ومكوّنات العميل (`\"use client\"`) من حيث بيئة التنفيذ وحجم الحزمة والإمكانات.",
      "شرح آلية عمل RSC Payload ولماذا لا تُرسل المكتبات الثقيلة المستخدمة على الخادم (مثل محلّلات Markdown) إلى المتصفح.",
      "تطبيق مبدأ دفع حدود `\"use client\"` إلى أصغر مكوّن تفاعلي ورقي (Leaf Component) لتقليل JavaScript العميل.",
      "تمرير مكوّنات الخادم كـ `children` أو خصائص ReactNode داخل مكوّنات العميل دون تحويل شجرة الخادم إلى شيفرة عميل.",
      "استخدام `import \"server-only\"` وقواعد تسلسل الخصائص (Serialization) لمنع تسرب الأسرار وبيانات الخادم إلى المتصفح.",
    ],
    objectivesEn: [
      "Contrast React Server Components (RSC) and Client Components (`\"use client\"`) across execution environment, bundle impact, and capabilities.",
      "Explain how the RSC Payload works and why heavy server-only dependencies (e.g., Markdown parsers) add zero bytes to browser bundles.",
      "Apply leaf boundary placement by isolating `\"use client\"` strictly to small interactive subcomponents.",
      "Compose Server Components inside Client Components via `children` (slot pattern) without turning server trees into client code.",
      "Use `import \"server-only\"` and strict prop serialization discipline to prevent secrets or sensitive records from leaking to browsers.",
    ],
    explanationAr: [
      "في Next.js App Router، **جميع المكوّنات داخل `app/` هي مكوّنات خادم (React Server Components — RSC) افتراضيًا**. هذا يعني أن المكوّن يُنفَّذ حصريًا على الخادم: يمكن أن يكون دالة `async` تقرأ مباشرةً من قاعدة بيانات أو نظام ملفات أو تستدعي خدمات خلفية بمفاتيح سرية، دون أن يُرسل سطرًا واحدًا من شيفرة ذلك المكوّن أو مكتباته الثقيلة إلى متصفح المستخدم. بدلًا من إرسال شيفرة المكوّن، يولّد React تمثيلًا مضغوطًا لنتيجة التصيير يُسمّى **RSC Payload** إلى جانب HTML الأولي لعرض سريع ومحسّن لمحركات البحث.",
      "تأتي **مكوّنات العميل (Client Components)** — المُعلَّمة بتوجيه `\"use client\"` في السطر الأول من الملف — عندما تحتاج الواجهة إلى تفاعلية المتصفح: مثل `useState` و`useReducer` و`useEffect` ومعالجات الأحداث (`onClick` و`onChange`) وواجهات المتصفح مثل `window` أو `localStorage`. لاحظ حقيقة معمارية يسيء الكثيرون فهمها: التوجيه `\"use client\"` لا يعني أن المكوّن «لا يُصيَّر على الخادم أبدًا»؛ بل يُصيَّر مبدئيًا إلى HTML على الخادم (SSR) عند الطلب الأول ثم يُفعَّل (Hydrated) في المتصفح بشيفرته التفاعلية.",
      "القاعدة الذهبية للأداء في App Router هي **إنشاء حدود `\"use client\"` عند أدنى مستوى ممكن (Push Client Boundaries to the Leaves)**. لأن التوجيه `\"use client\"` يعمل كبوابة على مستوى رسم الاستيراد (Module Graph Boundary)، فإن كل ملف يستورده مكوّن العميل يُضمَّن تلقائيًا داخل حزمة المتصفح حتى لو لم يحتوِ على `\"use client\"`. لذلك، بدل تحويل صفحة كاملة إلى مكوّن عميل بسبب زر إعجاب أو مربع بحث واحد، استخرج الزر أو مربع البحث في ملف صغير مع `\"use client\"` وأبقِ الصفحة وبياناتها وتخطيطها كمكوّنات خادم.",
      "وماذا لو احتجت إلى غلاف تفاعلي على العميل (مثل نافذة منبثقة Modal أو تبويبات أو مزوّد سياق Context) يحتوي بداخله على محتوى خادم غني بالبيانات؟ لا يمكنك استيراد مكوّن خادم مباشرةً داخل ملف `\"use client\"`، ولكن يمكنك **تمريره كخاصية `children`** من مكوّن خادم أب! في هذه الحالة يُصيّر الخادم `children` مسبقًا إلى شجرة RSC ويسلّم نتيجتها الجاهزة لمكوّن العميل دون إرسال شيفرة الخادم للمتصفح.",
    ],
    explanationEn: [
      "In the Next.js App Router, **every component inside `app/` is a React Server Component (RSC) by default**. Server Components execute strictly on the server: they can be `async` functions that query databases, read local files, or call internal APIs with private credentials—without shipping a single byte of their source code or heavy server dependencies to the browser. Instead of sending component code, React streams a compact serialized tree called the **RSC Payload** alongside initial HTML.",
      "**Client Components**—opted into by placing the `\"use client\"` directive at the very top of a module—are used whenever UI requires browser interactivity: hooks like `useState`, `useEffect`, or `useOptimistic`, DOM event handlers (`onClick`, `onChange`), or Web APIs (`window`, `localStorage`). Crucially, `\"use client\"` does not skip server rendering: Next.js still pre-renders Client Components into initial HTML on the server, then hydrates them in the browser using the client JavaScript bundle.",
      "The golden performance rule of App Router architecture is to **push `\"use client\"` boundaries down to leaf components**. Because `\"use client\"` defines a module-graph boundary, every module imported by a Client Component is automatically pulled into the client bundle—even if those imported files omit `\"use client\"`. Rather than turning an entire page into a Client Component for one search bar or bookmark button, extract only that interactive widget into a small client file and keep the surrounding page on the server.",
      "When an interactive client wrapper—such as a modal, accordion, or ThemeProvider—must wrap server-rendered content, you cannot directly `import` a Server Component inside a `\"use client\"` file. Instead, pass the Server Component as **`children` (or another `ReactNode` prop)** from a parent Server Component. React renders the server child on the server and slots its resolved output into the Client Component without bundling any server code for the browser.",
    ],
    sections: [
      {
        title: {
          ar: "مكوّنات الخادم الافتراضية وحزمة RSC Payload",
          en: "Default Server Components and the RSC Payload",
        },
        paragraphs: {
          ar: [
            "يمكن لمكوّن الخادم استخدام `async/await` مباشرةً في جسم الدالة لجلب البيانات أو معالجة ملفات Markdown بمكتبات كبيرة دون أي تأثير على حجم حزمة JavaScript في المتصفح. تُرسَل فقط النتيجة المُصيَّرة ضمن RSC Payload، وهي بنية نصية متدفقة تصف عناصر DOM ومواضع فتحات مكوّنات العميل والخصائص المُسلسَلة الممرَّرة لها.",
            "نظرًا لأن الخصائص التي تعبر من مكوّن خادم إلى مكوّن عميل يجب تسلسلها عبر الشبكة داخل RSC Payload، فهي تقتصر على الأنواع القابلة للتسلسل في React (مثل النصوص والأرقام والقيم المنطقية والكائنات العادية والمصفوفات والتواريخ و`ReactNode`)، ولا يمكن تمرير دوال عادية أو كائنات فئات (Class Instances) إلا إذا كانت الدالة Server Action صريحة.",
          ],
          en: [
            "A Server Component can use `async/await` directly at the component level to fetch records or run heavy server-only libraries with zero impact on browser JavaScript bundle size. Only the rendered output travels over the wire inside the **RSC Payload**—a compact streamed representation of rendered Server Component trees, client component placeholders, and serialized props.",
            "Because props crossing from Server to Client must serialize across the network in the RSC Payload, they are restricted to React-serializable types (primitives, plain objects, arrays, Dates, Maps/Sets, and `ReactNode`). Plain functions, class instances, or database connection handles cannot be passed across the boundary (except explicit Server Actions).",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/courses/[slug]/_components/LessonOutline.tsx
// مكوّن خادم افتراضيًا (بلا توجيه "use client")
import { getLessonOutlineBySlug } from "@/lib/server/lessons-repo";

interface LessonOutlineProps {
  slug: string;
}

export async function LessonOutline({ slug }: LessonOutlineProps) {
  // ينفذ على الخادم حصرًا؛ وشيفرة قاعدة/ORM لا تُرسل للمتصفح أبدًا
  const outline = await getLessonOutlineBySlug(slug);

  return (
    <section aria-labelledby="outline-heading" className="space-y-3">
      <h2 id="outline-heading" className="text-lg font-semibold">
        {outline.title}
      </h2>
      <ol className="list-decimal space-y-1 ps-5 text-slate-700">
        {outline.topics.map((topic) => (
          <li key={topic.id}>{topic.label}</li>
        ))}
      </ol>
    </section>
  );
}`,
          explanation: {
            ar: "المكوّن `LessonOutline` هو مكوّن خادم `async` يجلب البيانات مباشرةً ويُرسل فقط نتيجة JSX في RSC Payload دون إضافة أي JavaScript لمتصفح المستخدم.",
            en: "`LessonOutline` is an `async` Server Component that reads directly from a server repository and ships zero component JavaScript to the browser.",
          },
          expectedOutput:
            "Streams pre-rendered semantic HTML `<section>` and `<ol>` items directly from the server with 0 KB added to the client JS bundle.",
        },
        table: {
          title: {
            ar: "متى تستخدم مكوّن خادم مقابل مكوّن عميل؟",
            en: "Choosing between Server Components and Client Components",
          },
          headers: {
            ar: ["المتطلب أو الميزة", "مكوّن خادم (RSC)", "مكوّن عميل (`\"use client\"`)"],
            en: ["Requirement / Capability", "Server Component (RSC)", "Client Component (`\"use client\"`)"],
          },
          rows: [
            {
              cellsAr: [
                "جلب البيانات القريب من قاعدة البيانات واستخدام مفاتيح سرية",
                "نعم (موصى به)",
                "لا (استدعِ واجهة API محمية أو مرّر بيانات مصفّاة)",
              ],
              cellsEn: [
                "Direct DB/backend access & secret API keys",
                "Yes (recommended)",
                "No (call a protected API or receive safe DTO props)",
              ],
            },
            {
              cellsAr: [
                "حالة React التفاعلية (`useState`, `useEffect`) ومعالجات الأحداث",
                "لا",
                "نعم",
              ],
              cellsEn: [
                "Interactive hooks (`useState`, `useEffect`) & event handlers",
                "No",
                "Yes",
              ],
            },
            {
              cellsAr: [
                "واجهات المتصفح (`window`, `localStorage`, `IntersectionObserver`)",
                "لا",
                "نعم",
              ],
              cellsEn: [
                "Browser Web APIs (`window`, `localStorage`, `IntersectionObserver`)",
                "No",
                "Yes",
              ],
            },
            {
              cellsAr: [
                "تأثير المكتبات الثقيلة على حجم حزمة المتصفح",
                "صفر بايت على العميل",
                "تُضاف بالكامل إلى حزمة JavaScript العميل",
              ],
              cellsEn: [
                "Impact of heavy dependencies on browser bundle size",
                "0 bytes shipped to client",
                "Included in the downloaded client JS bundle",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "دفع حدّ `\"use client\"` إلى أوراق الشجرة (Leaf Boundary Placement)",
          en: "Pushing `\"use client\"` boundaries down to interactive leaves",
        },
        paragraphs: {
          ar: [
            "يُخطئ كثير من المطورين بوضع `\"use client\"` أعلى ملف `page.tsx` أو `layout.tsx` بمجرد الحاجة إلى زر تفاعلي أو قائمة منسدلة. هذا القرار يُجبر كامل شجرة الصفحة ومكتباتها على الدخول في حزمة المتصفح ويفقدك ميزة الجلب المباشر على الخادم.",
            "الحل الهندسي الصحيح هو إبقاء `page.tsx` و`layout.tsx` كمكوّنات خادم، وعزل الجزء التفاعلي الصغير فقط (مثل `BookmarkButton.tsx`) في ملف مستقل يحمل `\"use client\"`. عندها لا يُحمّل المتصفح إلا بضع مئات من البايتات للزر التفاعلي، بينما تبقى بقية الصفحة ساكنة وسريعة التحميل.",
          ],
          en: [
            "A common mistake is adding `\"use client\"` to the top of `page.tsx` or `layout.tsx` the moment a single button or dropdown needs state. Doing so pulls the entire route subtree and its imports into the browser bundle and forfeits server-side async data fetching.",
            "Instead, keep `page.tsx` and `layout.tsx` as Server Components and extract only the tiny interactive control (such as `BookmarkButton.tsx`) into its own `\"use client\"` file. The browser then downloads JavaScript only for that interactive leaf while the surrounding page remains zero-JS server markup.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/courses/_components/BookmarkButton.tsx
"use client";

import { useState } from "react";

interface BookmarkButtonProps {
  lessonSlug: string;
  initialBookmarked: boolean;
}

export function BookmarkButton({
  lessonSlug,
  initialBookmarked,
}: BookmarkButtonProps) {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);

  return (
    <button
      type="button"
      aria-pressed={bookmarked}
      data-lesson={lessonSlug}
      onClick={() => setBookmarked((prev) => !prev)}
      className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
    >
      {bookmarked ? "Bookmarked" : "Bookmark Lesson"}
    </button>
  );
}`,
          explanation: {
            ar: "حدّ `\"use client\"` محصور في زر الإشارة المرجعية فقط، وتستقبل الخصائص قيَمًا بسيطة قابلة للتسلسل (`string` و`boolean`) من مكوّن الخادم الأب.",
            en: "The `\"use client\"` boundary wraps only the interactive button leaf, receiving minimal serializable props (`string`, `boolean`) from its Server Component parent.",
          },
          expectedOutput:
            "Hydrates only `BookmarkButton` in the browser and toggles `aria-pressed` state on click without turning the parent page into client JS.",
        },
      },
      {
        title: {
          ar: "نمط التركيب: تمرير مكوّنات الخادم كـ `children` داخل مكوّنات العميل",
          en: "Composition pattern: passing Server Components as `children` to Client Components",
        },
        paragraphs: {
          ar: [
            "إذا استوردت مكوّن خادم مباشرةً عبر `import` داخل ملف يحمل `\"use client\"`، فسيحاول المُجمّع تحويله إلى مكوّن عميل وسيفشل البناء إذا استخدم شيفرة خادم أو `async`. ومع ذلك، كثيرًا ما نحتاج إلى غلاف تفاعلي على العميل مثل لوحة قابلة للطي أو مزوّد سياق (`Context.Provider`) يحيط بمحتوى مُصيَّر على الخادم.",
            "الحل المعتمد في React وNext.js هو **عكس التبعية عبر خاصية `children`** (أو أي خاصية من نوع `ReactNode`): يستورد مكوّن خادم أب كلًا من غلاف العميل ومكوّن الخادم الابن، ثم يمرّر الابن داخل الغلاف `<CollapsiblePanel><ServerLessonStats /></CollapsiblePanel>`. لا يعلم غلاف العميل ما بداخل `children` أصلًا؛ بل يستقبل شجرة RSC جاهزة ومُصيّرة مسبقًا على الخادم!",
          ],
          en: [
            "Directly importing a Server Component inside a `\"use client\"` file forces the bundler to treat it as client code, which breaks if it is `async` or accesses server APIs. Yet real applications routinely need interactive client wrappers—such as collapsible drawers, modals, or React Context providers—around server-fetched UI.",
            "The idiomatic solution is **composition via `children`** (or named `ReactNode` slots): a parent Server Component imports both the Client wrapper and the Server child, rendering `<CollapsiblePanel><ServerLessonStats /></CollapsiblePanel>`. Because `CollapsiblePanel` only sees an opaque `children` prop, React renders `ServerLessonStats` on the server and slots its output cleanly into the client shell.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// 1. مغلّف عميل: app/courses/_components/CollapsiblePanel.tsx
"use client";

import { useState, type ReactNode } from "react";

interface CollapsiblePanelProps {
  title: string;
  children: ReactNode;
}

export function CollapsiblePanel({ title, children }: CollapsiblePanelProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-4 py-3 font-medium"
      >
        <span>{title}</span>
        <span>{open ? "−" : "+"}</span>
      </button>
      {open ? <div className="border-t border-slate-100 p-4">{children}</div> : null}
    </div>
  );
}

// 2. مكوّن خادم أب: app/courses/page.tsx
// يعرض مكوّن خادم <EnrollmentSummary /> داخل عميل <CollapsiblePanel />
// export default async function CoursesPage() {
//   return (
//     <CollapsiblePanel title="Cohort Statistics">
//       <EnrollmentSummary />
//     </CollapsiblePanel>
//   );
// }`,
          explanation: {
            ar: "لا يستورد `CollapsiblePanel` مكوّن الخادم مباشرةً، بل يعرض `children` فقط، مما يبقي `EnrollmentSummary` يعمل على الخادم بالكامل.",
            en: "`CollapsiblePanel` never imports the server child directly; accepting `children: ReactNode` keeps `EnrollmentSummary` strictly server-rendered.",
          },
          expectedOutput:
            "Toggles visibility of server-rendered statistics in the browser while keeping all database queries inside `EnrollmentSummary` strictly on the server.",
        },
      },
      {
        title: {
          ar: "حاجز `import \"server-only\"` وحماية حدود البيانات السرية",
          en: "Enforcing `import \"server-only\"` and protecting prop serialization boundaries",
        },
        paragraphs: {
          ar: [
            "في قواعد الشيفرة التي يشارك فيها عدة مطورين، قد يستورد أحدهم عن غير قصد دالة وصول لقاعدة البيانات أو ملف مفاتيح API داخل مكوّن عميل. لمنع هذا الخطر وقت البناء قبل وصوله للإنتاج، توفّر حزمة `server-only` حاجزًا صارمًا: يكفي وضع السطر `import \"server-only\";` في أعلى أي وحدة خادم حساسة ليرفض مُجمّع Next.js البناء فورًا برسالة خطأ واضحة إذا حاول أي ملف عميل استيرادها.",
            "ومع ذلك، لا يكفي `server-only` وحده إذا مرّر مكوّن الخادم كائن مستخدم خام من قاعدة البيانات (مثل `user` الذي يحتوي على `passwordHash` أو `internalFlags` أو `resetToken`) كخاصية إلى مكوّن عميل! كل خاصية تمر إلى مكوّن عميل تُكتب صراحةً داخل RSC Payload في استجابة HTTP وتكون مرئية لأي مستخدم يفتح DevTools أو يعاين مصدر الصفحة. لذا يجب دائمًا تحويل البيانات على الخادم إلى **كائن نقل بيانات مصفّى (Safe DTO)** يضم الحقول العلنية المطلوبة للعرض فقط.",
          ],
          en: [
            "In multi-developer codebases, someone can easily import a database helper or private signing utility into a Client Component by mistake. Placing `import \"server-only\";` at the top of sensitive server modules turns that mistake into an immediate **build-time error** if any Client Component attempts to import the module.",
            "However, `server-only` alone cannot save you if a Server Component passes a raw database row (containing `passwordHash`, `sessionToken`, or internal audit fields) as props to a Client Component. Every prop crossing the Server-to-Client boundary is serialized in plain view inside the RSC Payload and initial HTML. Always map database records into a minimal, explicit **Data Transfer Object (DTO)** containing only public UI fields before passing props to Client Components.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// lib/server/student-dto.ts
import "server-only";

// سجل داخلي خام تعيده طبقة ORM / قاعدة بياناتك
interface StudentDbRecord {
  id: string;
  displayName: string;
  role: "student" | "instructor";
  email: string;
  passwordHash: string;
  mfaRecoverySecret: string;
}

// DTO قائمة سماح صارمة آمن للتسلسل عبر حد RSC
export interface PublicStudentCardDto {
  id: string;
  displayName: string;
  role: "student" | "instructor";
}

export function toPublicStudentCardDto(
  record: StudentDbRecord,
): PublicStudentCardDto {
  return {
    id: record.id,
    displayName: record.displayName,
    role: record.role,
  };
}`,
          explanation: {
            ar: "يمنع `import \"server-only\"` استيراد الملف من العميل، وتضمن الدالة `toPublicStudentCardDto` تصفية `passwordHash` و`mfaRecoverySecret` و`email` قبل تسلسل الخصائص للعميل.",
            en: "`import \"server-only\"` blocks accidental client imports at build time, while `toPublicStudentCardDto` strips `passwordHash`, `mfaRecoverySecret`, and `email` before props enter the RSC Payload.",
          },
          expectedOutput:
            "Produces a minimal `{ id, displayName, role }` object safe for Client Component props and throws a build error if imported inside any `\"use client\"` module.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: كل خاصية لمكوّن عميل مكشوفة في RSC Payload",
            en: "Security rule: every Client Component prop is publicly visible in the RSC Payload",
          },
          body: {
            ar: "لا تمرّر أبدًا كائنات ORM كاملة أو مفاتيح API أو رموز جلسات إلى مكوّن يحمل `\"use client\"` حتى لو لم يعرضها المكوّن على الشاشة؛ لأنها تُسلسَل حرفيًا داخل حمولة الصفحة ويمكن قراءتها من أدوات المطوّر. استخدم `import \"server-only\"` لكل وحدة تتعامل مع أسرار أو قاعدة بيانات، واعتمد دائمًا على طبقة DTO بآلية قائمة السماح (Allowlist) لاختيار الحقول المرسلة للعميل.",
            en: "Never pass full ORM models, API keys, or session secrets as props to a `\"use client\"` component—even if the UI never renders those fields—because React serializes all passed props into the browser-visible RSC Payload. Guard every DB/secret module with `import \"server-only\"` and project records through an explicit allowlist DTO before crossing to the client.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع `\"use client\"` في أعلى `layout.tsx` لمجرد استخدام مزوّد سياق (Context Provider)",
          en: "Marking root `layout.tsx` with `\"use client\"` just to add a Context Provider",
        },
        body: {
          ar: "لا تحوّل `app/layout.tsx` إلى مكوّن عميل؛ بل أنشئ مكوّنًا صغيرًا باسم `Providers.tsx` يحمل `\"use client\"` ويستقبل `children`، ثم استورده داخل `app/layout.tsx` (الذي يبقى مكوّن خادم) ومرّر `{children}` بداخله.",
          en: "Never add `\"use client\"` to `app/layout.tsx`. Instead, create a dedicated `Providers.tsx` Client Component accepting `children`, import it inside your server `app/layout.tsx`, and wrap `{children}` so nested pages stay Server Components.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن مكوّن العميل لا يُصيَّر على الخادم واستدعاء `window` مباشرةً أثناء التصيير",
          en: "Assuming `\"use client\"` disables SSR and reading `window` during render",
        },
        body: {
          ar: "تُصيَّر مكوّنات العميل مبدئيًا على الخادم لإنتاج HTML أولي سريع. الوصول المباشر إلى `window` أو `document` أو `localStorage` في جسم المكوّن سيُطلق خطأ `ReferenceError` على الخادم أو خطأ عدم تطابق Hydration. احصر استدعاء واجهات المتصفح داخل `useEffect` أو معالجات الأحداث.",
          en: "Client Components are still pre-rendered on the server during initial SSR. Reading `window`, `document`, or `localStorage` directly in the render body causes server `ReferenceError` crashes or hydration mismatches. Access browser-only APIs inside `useEffect` or event handlers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تقسيم صفحة درس إلى شجرة خادم وحدّ عميل ورقي",
          en: "Exercise 1: Split a lesson view into a Server Component and a leaf Client Component",
        },
        prompt: {
          ar: "لديك صفحة تعرض نص درس طويل مع زر لزيادة عدّاد التصفيق (Applause Counter). قسّم التنفيذ إلى مكوّن خادم يعرض المحتوى ومكوّن عميل ورقي `LessonApplauseButton` مع تمرير عدد التصفيقات الأولي كخاصية رقمية فقط.",
          en: "Refactor a lesson view that renders long-form content plus an interactive applause counter into a Server Component page paired with a minimal leaf Client Component `LessonApplauseButton`.",
        },
        requirements: {
          ar: [
            "أبقِ مكوّن الصفحة `async` بدون `\"use client\"`.",
            "ضع `\"use client\"` فقط في `LessonApplauseButton.tsx` واستخدم `useState<number>`.",
            "أضف سمة إمكانية الوصول `aria-live=\"polite\"` لإعلان تحديث العدّاد لقارئات الشاشة.",
            "لا تمرّر أي حقول غير ضرورية عبر حدّ الخادم-العميل.",
          ],
          en: [
            "Keep the page component `async` with no `\"use client\"` directive.",
            "Place `\"use client\"` strictly in `LessonApplauseButton.tsx` using `useState<number>`.",
            "Include `aria-live=\"polite\"` so screen readers announce count updates.",
            "Pass only minimal serializable props across the server-client boundary.",
          ],
        },
        hint: {
          ar: "مرّر `initialCount: number` و`lessonSlug: string` فقط من الصفحة الخادم إلى `LessonApplauseButton`.",
          en: "Pass only `initialCount: number` and `lessonSlug: string` from the Server Component page into `LessonApplauseButton`.",
        },
        solution: {
          language: "tsx",
          code: `// app/courses/_components/LessonApplauseButton.tsx
"use client";

import { useState } from "react";

interface LessonApplauseButtonProps {
  lessonSlug: string;
  initialCount: number;
}

export function LessonApplauseButton({
  lessonSlug,
  initialCount,
}: LessonApplauseButtonProps) {
  const [count, setCount] = useState<number>(initialCount);

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        data-lesson={lessonSlug}
        onClick={() => setCount((c) => c + 1)}
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Appreciate Lesson
      </button>
      <span aria-live="polite" className="text-sm text-slate-600">
        {count} appreciations
      </span>
    </div>
  );
}

// app/courses/rsc-demo/page.tsx (مكوّن خادم)
// import { LessonApplauseButton } from "../_components/LessonApplauseButton";
//
// export default async function RscDemoPage() {
//   const lesson = { slug: "rsc-demo", title: "Server Components", initialApplause: 42 };
//   return (
//     <article className="space-y-4">
//       <h1 className="text-2xl font-bold">{lesson.title}</h1>
//       <LessonApplauseButton lessonSlug={lesson.slug} initialCount={lesson.initialApplause} />
//     </article>
//   );
// }`,
          explanation: {
            ar: "يبقى محتوى المقال على الخادم بصفر JavaScript إضافي، بينما يُحمَّل المتصفح الشيفرة التفاعلية لزر التصفيق فقط.",
            en: "The article markup stays 100% server-rendered while only `LessonApplauseButton` ships interactive JavaScript to the browser.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تأمين وحدة استعلام خادم بـ `server-only` وتصفية DTO",
          en: "Exercise 2: Harden a server query module with `server-only` and an allowlist DTO",
        },
        prompt: {
          ar: "اكتب وحدة خادم `getInstructorBadge` محمية بـ `import \"server-only\"` تأخذ سجل مُدرّس يحتوي على `apiSecretKey` و`internalNotes` وتُعيد فقط كائنًا آمنًا `{ id, fullName, department }` صالحًا للتمرير إلى مكوّن عميل.",
          en: "Write a server module `getInstructorBadge` guarded by `import \"server-only\"` that maps an internal instructor record containing `apiSecretKey` and `internalNotes` into a safe `{ id, fullName, department }` DTO for a Client Component.",
        },
        requirements: {
          ar: [
            "ابدأ الملف بـ `import \"server-only\";`.",
            "عرّف واجهتي `InternalInstructorRow` و`InstructorBadgeDto` في TypeScript الصارم.",
            "استخدم اختيار حقول صريح (Allowlist) بدل حذف الحقول (`delete` أو rest spread) لتجنب تسرب أي حقل سري جديد يُضاف مستقبلًا.",
          ],
          en: [
            "Start the module with `import \"server-only\";`.",
            "Define strict TypeScript interfaces `InternalInstructorRow` and `InstructorBadgeDto`.",
            "Use explicit field allowlisting rather than rest-spread omitting so future sensitive columns never leak automatically.",
          ],
        },
        hint: {
          ar: "الـ Allowlist الصريح (`return { id: row.id, ... }`) أكثر أمانًا بكثير من `const { apiSecretKey, ...rest } = row` لأنه يحميك لو أضاف الفريق عمود `salary` أو `token` لاحقًا.",
          en: "Explicit allowlisting (`return { id: row.id, ... }`) is far safer than `const { apiSecretKey, ...rest } = row` because newly added sensitive database columns will never leak by default.",
        },
        solution: {
          language: "typescript",
          code: `// lib/server/instructor-badge.ts
import "server-only";

interface InternalInstructorRow {
  id: string;
  fullName: string;
  department: string;
  apiSecretKey: string;
  internalNotes: string;
}

export interface InstructorBadgeDto {
  id: string;
  fullName: string;
  department: string;
}

export async function getInstructorBadge(
  row: InternalInstructorRow,
): Promise<InstructorBadgeDto> {
  // قائمة سماح صريحة تضمن ألا تعبر أعمدة قاعدة حساسة جديدة حد RSC أبدًا
  return {
    id: row.id,
    fullName: row.fullName,
    department: row.department,
  };
}`,
          explanation: {
            ar: "يجمع الحل بين المنع وقت البناء (`server-only`) والمنع وقت التشغيل (DTO بقائمة سماح صريحة) لضمان عدم تسرب أي سر إلى RSC Payload.",
            en: "Combines build-time import protection (`server-only`) with runtime allowlist DTO projection so secrets never enter the RSC Payload.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جميع المكوّنات داخل `app/` هي React Server Components افتراضيًا ولا تُرسل شيفرتها أو مكتباتها إلى المتصفح.",
      "يحدّد التوجيه `\"use client\"` حدّ حزمة العميل على مستوى رسم الاستيراد؛ ادفعه دائمًا إلى أصغر مكوّن تفاعلي ورقي.",
      "مكوّنات العميل تُصيَّر مبدئيًا إلى HTML على الخادم ثم تُفعَّل (Hydrated) في المتصفح؛ لا تقرأ `window` خارج `useEffect` أو الأحداث.",
      "لتغليف مكوّن خادم داخل غلاف عميل تفاعلي، مرّره عبر خاصية `children` من مكوّن خادم أب.",
      "احمِ وحدات الخادم بـ `import \"server-only\"` ومرّر للعميل كائنات DTO مصفّاة فقط لأن جميع خصائص العميل مكشوفة في RSC Payload.",
    ],
    takeawaysEn: [
      "All components in `app/` are React Server Components by default and ship zero component JavaScript to browsers.",
      "`\"use client\"` marks a module-graph client bundle boundary—push it down to small interactive leaves.",
      "Client Components still undergo initial SSR before browser hydration; keep browser APIs inside `useEffect` or event handlers.",
      "Pass Server Components into Client wrappers via `children` slots from a parent Server Component.",
      "Guard server modules with `import \"server-only\"` and pass only allowlisted DTO props because all client props appear in the RSC Payload.",
    ],
    glossary: [
      {
        term: "React Server Component (RSC)",
        definition: {
          ar: "مكوّن React يُنفَّذ على الخادم فقط ولا يُضمَّن في حزمة JavaScript الخاصة بالمتصفح، ويمكنه أن يكون دالة `async`.",
          en: "A React component that executes exclusively on the server, can be `async`, and ships zero JS code to the browser bundle.",
        },
      },
      {
        term: "RSC Payload",
        definition: {
          ar: "تمثيل متدفق مضغوط لشجرة مكوّنات الخادم المُصيَّرة وفتحات مكوّنات العميل وخصائصها المُسلسَلة، يستخدمه React لتحديث DOM.",
          en: "A compact streamed representation of rendered Server Component trees, Client Component references, and serialized props.",
        },
      },
      {
        term: "Client Boundary (`\"use client\"`)",
        definition: {
          ar: "توجيه في السطر الأول من الملف يُعلن نقطة الدخول لشيفرة العميل، ويجرّ كل الوحدات المستوردة داخله إلى حزمة المتصفح.",
          en: "A top-of-file directive declaring a Client Component entry point, pulling its module imports into the browser bundle.",
        },
      },
      {
        term: "`server-only` Package",
        definition: {
          ar: "حزمة تحرس وحدات الخادم بإطلاق خطأ بناء فوري إذا حاول أي مكوّن عميل استيرادها.",
          en: "A marker package (`import \"server-only\"`) that triggers a build-time error if a server module is imported into a Client Component.",
        },
      },
      {
        term: "Hydration",
        definition: {
          ar: "عملية ربط React لشيفرة JavaScript العميل ومعالجات الأحداث بشجرة HTML المُصيّرة مسبقًا من الخادم.",
          en: "The client-side phase where React attaches event listeners and interactive state onto server-rendered HTML.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// نمط: صفحة خادم -> مغلّف عميل (فتحة) وابن خادم وورقة عميل
// ملف: app/courses/architecture-demo/page.tsx (مكوّن خادم)
import type { ReactNode } from "react";

interface CourseMetricsDto {
  courseCode: string;
  enrolledCount: number;
  completionRate: number;
}

// إسقاط DTO خادمي محاكى (يبقي الأسرار على الخادم حصرًا)
async function fetchSafeCourseMetrics(): Promise<CourseMetricsDto> {
  return {
    courseCode: "NEXT-101",
    enrolledCount: 1240,
    completionRate: 88,
  };
}

// تخيل <ExpandableCard> مستوردًا من وحدة "use client" تقبل أبناء: ReactNode
function ExpandableCardShell({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="mb-3 text-lg font-semibold text-slate-900">{heading}</h2>
      {children}
    </section>
  );
}

export default async function ArchitectureDemoPage() {
  const metrics = await fetchSafeCourseMetrics();

  return (
    <main className="space-y-6">
      <ExpandableCardShell heading={\`Course \${metrics.courseCode} Overview\`}>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-slate-500">Enrolled Students</dt>
            <dd className="text-xl font-bold">{metrics.enrolledCount}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Completion Rate</dt>
            <dd className="text-xl font-bold">{metrics.completionRate}%</dd>
          </div>
        </dl>
      </ExpandableCardShell>
    </main>
  );
}`,
    quiz: [
      {
        questionAr:
          "لماذا لا تُزيد مكتبة تنسيق Markdown الثقيلة حجم حزمة JavaScript في المتصفح عند استخدامها داخل مكوّن خادم (RSC)؟",
        questionEn:
          "Why does a heavy Markdown parser add zero bytes to the browser JavaScript bundle when used inside a React Server Component?",
        optionsAr: [
          "لأن Next.js يحذف كل المكتبات الخارجية تلقائيًا من التطبيق",
          "لأن مكوّن الخادم يُنفَّذ على الخادم فقط ويُرسل ناتج التصيير عبر RSC Payload دون إرسال شيفرة المكتبة للعميل",
          "لأن المتصفحات الحديثة تضم محلّلات Markdown مدمجة",
          "لأن `\"use client\"` يضغط المكتبة إلى 0 بايت",
        ],
        optionsEn: [
          "Because Next.js strips all third-party libraries from the application",
          "Because Server Components execute exclusively on the server and stream rendered output via the RSC Payload without bundling the library for browsers",
          "Because modern browsers include built-in Markdown parsers",
          "Because `\"use client\"` compresses the library to 0 bytes",
        ],
        answer: 1,
        explanationAr:
          "تبقى شيفرة مكوّنات الخادم واعتمادياتها على الخادم فقط، ولا يُرسل إلى المتصفح إلا نتيجة التصيير.",
        explanationEn:
          "Server Component code and its dependencies execute strictly on the server; only the rendered RSC Payload is transmitted to the browser.",
      },
      {
        questionAr:
          "ما الطريقة الصحيحة لوضع مكوّن خادم `CourseSyllabus` (الذي يستعلم من قاعدة البيانات) داخل مكوّن عميل `DrawerModal`؟",
        questionEn:
          "What is the correct way to place a database-querying Server Component `CourseSyllabus` inside a Client Component `DrawerModal`?",
        optionsAr: [
          "استيراد `CourseSyllabus` مباشرةً داخل `DrawerModal.tsx` واستدعاؤه بالداخل",
          "إضافة `\"use client\"` أعلى `CourseSyllabus.tsx` واستدعاء قاعدة البيانات من المتصفح",
          "استيراد كليهما في مكوّن خادم أب وتمرير `<CourseSyllabus />` كخاصية `children` داخل `<DrawerModal>`",
          "تحويل `CourseSyllabus` إلى نص JSON وتمريره لـ `dangerouslySetInnerHTML`",
        ],
        optionsEn: [
          "Import `CourseSyllabus` directly inside `DrawerModal.tsx` and render it there",
          "Add `\"use client\"` to `CourseSyllabus.tsx` and query the database from the browser",
          "Import both in a parent Server Component and pass `<CourseSyllabus />` as `children` into `<DrawerModal>`",
          "Serialize `CourseSyllabus` to JSON and inject it via `dangerouslySetInnerHTML`",
        ],
        answer: 2,
        explanationAr:
          "تمرير مكوّن الخادم كـ `children` يتيح للخادم تصييره مسبقًا وإدراج نتيجته داخل غلاف العميل دون سحبه لحزمة العميل.",
        explanationEn:
          "Passing `<CourseSyllabus />` as `children` from a parent Server Component lets React render it on the server and slot its output into `DrawerModal`.",
      },
      {
        questionAr:
          "ماذا يحدث عند إضافة `import \"server-only\";` في أعلى ملف `lib/db.ts` ثم استيراد `lib/db.ts` داخل مكوّن يحمل `\"use client\"`؟",
        questionEn:
          "What happens when `lib/db.ts` begins with `import \"server-only\";` and a `\"use client\"` component imports it?",
        optionsAr: [
          "يتجاهل المتصفح الاستيراد بصمت في وقت التشغيل",
          "يفشل بناء Next.js برسالة خطأ صريحة وقت البناء تمنع تسرب الوحدة إلى حزمة العميل",
          "ينفّذ Next.js الاستعلام تلقائيًا عبر WebSockets",
          "يتحوّل مكوّن العميل تلقائيًا إلى مكوّن خادم",
        ],
        optionsEn: [
          "The browser silently ignores the import at runtime",
          "The Next.js build fails with an explicit build-time error preventing the server module from entering the client bundle",
          "Next.js automatically proxies the query over WebSockets",
          "The Client Component is automatically converted into a Server Component",
        ],
        answer: 1,
        explanationAr:
          "تُطلق حزمة `server-only` خطأ بناء فوريًا عند استيرادها في رسم وحدات العميل لحماية الأسرار وأكواد الخادم.",
        explanationEn:
          "`server-only` fails compilation immediately whenever a server-guarded module enters the Client Component module graph.",
      },
      {
        questionAr:
          "لماذا يُعدّ تمرير سجل مستخدم كامل من قاعدة البيانات (يضم `passwordHash`) إلى مكوّن عميل ثغرة أمنية خطيرة حتى لو لم يعرض المكوّن `passwordHash` في JSX؟",
        questionEn:
          "Why is passing a full database user record (including `passwordHash`) as a prop to a Client Component a critical security flaw even if the JSX never renders `passwordHash`?",
        optionsAr: [
          "لأن React يرفض تصيير الكائنات التي تحتوي على أكثر من ثلاث خصائص",
          "لأن جميع الخصائص الممرَّرة من الخادم إلى مكوّن العميل تُسلسَل حرفيًا داخل RSC Payload المرسَل للمتصفح ويمكن قراءتها بسهولة",
          "لأن `passwordHash` يبطئ محرك CSS فقط",
          "لأن TypeScript يحذف الحقول غير المستخدمة وقت التشغيل",
        ],
        optionsEn: [
          "Because React refuses to render objects with more than three keys",
          "Because every prop crossing from Server to Client is serialized verbatim into the browser-visible RSC Payload",
          "Because `passwordHash` only slows down CSS parsing",
          "Because TypeScript strips unused object properties at runtime",
        ],
        answer: 1,
        explanationAr:
          "كل خاصية تعبر حدّ الخادم-العميل تصل للمتصفح داخل حمولة RSC حتى لو لم تظهر على الشاشة؛ لذا يجب دائمًا تصفية البيانات إلى DTO آمن أولًا.",
        explanationEn:
          "All props passed across the Server-to-Client boundary are serialized into the network payload; always project records through an allowlist DTO first.",
      },
    ],
  },
  {
    slug: "nextjs-dynamic-routes-static-params",
    titleAr: "التوجيه الديناميكي و`generateStaticParams` في Next.js 15/16",
    titleEn: "Dynamic routes and `generateStaticParams` in Next.js 15/16",
    summaryAr:
      "بناء المسارات الديناميكية بأنواعها الثلاثة (`[slug]` و`[...slug]` و`[[...slug]]`)، وتطبيق التغيير الجوهري في Next.js 15/16 بانتظار `params: Promise<{...}>` و`searchParams: Promise<{...}>` عبر `await`، والتعامل السليم مع الموارد غير الموجودة عبر `notFound()`، وتوليد الصفحات الساكنة مسبقًا بـ `generateStaticParams` والتحكم بـ `dynamicParams`، مع التحقق الصارم من المعاملات على الخادم لمنع ثغرات Path Traversal وIDOR.",
    summaryEn:
      "Building dynamic route segments (`[slug]`, `[...slug]`, `[[...slug]]`), handling Next.js 15/16 asynchronous `params: Promise<{...}>` and `searchParams: Promise<{...}>` with `await`, returning proper 404 responses via `notFound()`, pre-rendering static paths with `generateStaticParams` and `dynamicParams`, and enforcing strict server-side parameter validation and authorization to prevent path traversal and IDOR vulnerabilities.",
    duration: "85 دقيقة",
    source: "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    prerequisitesAr: [
      "إتقان بنية `app/` ومكوّنات الخادم `async` في Next.js App Router.",
      "معرفة بـ TypeScript Generics و`Promise<T>` والتعابير النمطية (RegExp) للتحقق من السلاسل النصية.",
    ],
    prerequisitesEn: [
      "Command of the `app/` directory and `async` React Server Components.",
      "Familiarity with TypeScript Generics, `Promise<T>`, and regular expressions for input validation.",
    ],
    objectivesAr: [
      "تصميم مسارات ديناميكية مفردة `[slug]`، وشاملة `[...slug]` (Catch-all)، وشاملة اختيارية `[[...slug]]` (Optional Catch-all).",
      "كتابة خصائص الصفحات والتخطيطات وفق عقد Next.js 15/16 الصارم حيث تكون `params` و`searchParams` كائنات `Promise` تتطلب `await`.",
      "استخدام `generateStaticParams` لتوليد الصفحات الساكنة وقت البناء (SSG / Static Export) وضبط السلوك عبر `export const dynamicParams`.",
      "استدعاء `notFound()` عند غياب المورد أو عدم صلاحية المعامل لإطلاق استجابة HTTP 404 دقيقة.",
      "تطبيق تحقق صارم من معاملات URL وتفويض خادمي (Authorization) قبل أي استعلام قاعدة بيانات أو قراءة ملفات.",
    ],
    objectivesEn: [
      "Design single dynamic segments `[slug]`, catch-all segments `[...slug]`, and optional catch-all segments `[[...slug]]`.",
      "Type and await Next.js 15/16 asynchronous `params` and `searchParams` props in strict TypeScript.",
      "Pre-render static routes at build time with `generateStaticParams` and control unknown slugs with `dynamicParams`.",
      "Invoke `notFound()` when a resource is missing or invalid so Next.js emits a true HTTP 404 response.",
      "Validate untrusted URL segments strictly and enforce server-side authorization before querying databases or reading files.",
    ],
    explanationAr: [
      "عندما لا تكون أسماء مقاطع المسار معروفة مسبقًا — مثل مقالات المدونة أو صفحات الدورات أو توثيق متداخل — يتيح Next.js App Router إنشاء **مقاطع مسار ديناميكية (Dynamic Segments)** بتغليف اسم المجلد بأقواس مربعة. يلتقط `[slug]` مقطعًا واحدًا فقط (مثل `/courses/nextjs`)، بينما يلتقط `[...slug]` (**Catch-all**) مقطعًا واحدًا أو أكثر كمصفوفة نصوص (`string[]`) مثل `/docs/app/routing`، ويضيف `[[...slug]]` (**Optional Catch-all**) مطابقة المسار الأب نفسه دون أي مقاطع إضافية (`/docs`) حيث تكون قيمة `slug` عندها `undefined`.",
      "أدخل **Next.js 15** تغييرًا معماريًا مهمًا استمر في **Next.js 16**: أصبحت واجهات الطلب الديناميكية — وعلى رأسها `params` و`searchParams` في `page.tsx` و`layout.tsx` و`generateMetadata` — **غير متزامنة (`Promise<...>`)**. جاء هذا القرار لتمكين الإطار من بدء التصيير الساكن والتدفق المسبق قبل حل معاملات الطلب، ومنع القراءة المتزامنة التي كانت تعيق التحسينات المستقبلية مثل Partial Prerendering (PPR). لذلك يجب دائمًا تعريفها كـ `Promise` وانتظارها بـ `await` داخل مكوّنات الخادم (أو عبر `React.use(params)` داخل مكوّنات العميل).",
      "لتحقيق أقصى سرعة استجابة أو لتوليد موقع ساكن بالكامل (**SSG / Static Export**)، تُصدَّر الدالة غير المتزامنة **`generateStaticParams()`** من ملف الصفحة لإرجاع مصفوفة بجميع قيم المعاملات المراد تصييرها مسبقًا وقت البناء. وإذا كان لديك مساران ديناميكيان متداخلان مثل `app/courses/[courseSlug]/[lessonSlug]/page.tsx`، فيمكن لـ `generateStaticParams` الابنة استقبال المعاملات المُولَّدة من الأب لتوليد التركيبات الصالحة فقط. أما الثابت `export const dynamicParams = false` فيخبر Next.js بإرجاع `404` فوري لأي مسار لم يُذكر في `generateStaticParams` بدل محاولة تصييره عند الطلب.",
      "أمنيًا، يجب معاملة كل قيمة قادمة من `params` أو `searchParams` كـ **مدخل مستخدم غير موثوق تمامًا**؛ فالمهاجم يستطيع كتابة أي نص في شريط العنوان بما في ذلك محاولات اجتياز المسارات (`../../etc/passwd`) أو رموز حقن أو معرفات لمستخدمين آخرين (ثغرة **IDOR**). القاعدة الحازمة هي: تحقّق من الصيغة والطول بقائمة سماح (Allowlist) قبل استخدام المعامل، واستدعِ `notFound()` عند فشل التحقق، وتحقّق دائمًا على الخادم من أن المستخدم المصادَق يملك صلاحية الوصول إلى ذلك المورد تحديدًا.",
    ],
    explanationEn: [
      "When URL segment values are driven by data—such as courses, lessons, or nested documentation—the Next.js App Router provides **Dynamic Route Segments** using square-bracket folder names. `[slug]` matches a single segment (`/courses/nextjs`), `[...slug]` (**Catch-all**) matches one or more segments as a `string[]` (`/docs/app/routing`), and `[[...slug]]` (**Optional Catch-all**) additionally matches the parent path itself (`/docs`), yielding `slug: undefined`.",
      "Starting in **Next.js 15** and continuing in **Next.js 16**, request-bound props—specifically `params` and `searchParams` in `page.tsx`, `layout.tsx`, and `generateMetadata`—are **asynchronous `Promise` objects**. This architectural change allows Next.js to prerender static shells and stream work before request-specific parameters resolve. Always type them as `Promise<{...}>` and `await` them inside `async` Server Components (or unwrap them with `React.use(params)` in Client Components).",
      "For blazing-fast static delivery or full static exports, export an async **`generateStaticParams()`** function from your dynamic route so Next.js pre-renders known parameter combinations at build time. In nested dynamic segments such as `app/courses/[courseSlug]/[lessonSlug]/page.tsx`, child `generateStaticParams` receives resolved parent params to generate only valid pairs. Setting `export const dynamicParams = false` instructs Next.js to return `404` immediately for any unknown segment not returned by `generateStaticParams`.",
      "From a security standpoint, every value inside `params` and `searchParams` is **completely untrusted user input**. An attacker can craft arbitrary URL segments attempting path traversal (`../../etc/passwd`), oversized strings, or unauthorized resource IDs (**IDOR**). Always validate parameter syntax against a strict allowlist before touching the database or filesystem, call `notFound()` on invalid or missing slugs, and enforce server-side authorization on every private resource lookup.",
    ],
    sections: [
      {
        title: {
          ar: "أنواع المقاطع الديناميكية: `[slug]` و`[...slug]` و`[[...slug]]`",
          en: "Dynamic segment patterns: `[slug]`, `[...slug]`, and `[[...slug]]`",
        },
        paragraphs: {
          ar: [
            "يُختار نوع المقطع الديناميكي بناءً على عمق التسلسل الهرمي المطلوب في URL. يُستخدم `[slug]` لمعرّف واحد ثابت المستوى مثل صفحة دورة أو درس، بينما يُناسب `[...slug]` شجرة فئات أو مستندات بعمق غير محدد (مثل `/docs/routing/dynamic-routes`) حيث يتسلّم التطبيق مصفوفة المقاطع مرتّبة.",
            "أما `[[...slug]]` فيجمع بين الصفحة الفهرسية والمقاطع العميقة في ملف `page.tsx` واحد؛ إذ يطابق `/docs` (`slug` تساوي `undefined`) كما يطابق `/docs/a/b` (`slug` تساوي `[\"a\", \"b\"]`). لاحظ أنه لا يمكنك وضع `page.tsx` عادي في نفس المجلد الذي يحتوي على `[[...slug]]/page.tsx` لأن ذلك يسبب تعارضًا على المسار الأب.",
          ],
          en: [
            "Choose the dynamic bracket syntax that matches your URL hierarchy. Use `[slug]` for a fixed single-level identifier (like a course or lesson), and `[...slug]` when paths can nest arbitrarily deep (like `/docs/routing/dynamic-routes`), giving your page an ordered `string[]` array.",
            "Optional catch-all `[[...slug]]` handles both the index route and all nested subpaths inside one `page.tsx`: `/docs` resolves with `slug: undefined`, whereas `/docs/a/b` resolves with `[\"a\", \"b\"]`. Do not place a sibling `page.tsx` directly above `[[...slug]]/page.tsx` because both would match the parent path.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/docs/[[...slug]]/page.tsx (معاملات غير متزامنة Next.js 15/16)
import { notFound } from "next/navigation";

interface DocsPageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

const VALID_SEGMENT = /^[a-z0-9-]{1,64}$/;

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug = [] } = await params;

  // ارفض مقاطع مشوهة أو مشبوهة مبكرًا
  if (slug.length > 5 || !slug.every((part) => VALID_SEGMENT.test(part))) {
    notFound();
  }

  const docPath = slug.length === 0 ? "overview" : slug.join("/");

  return (
    <article className="space-y-2">
      <h1 className="text-2xl font-bold">Documentation</h1>
      <p className="text-slate-600">Resolved guide path: {docPath}</p>
    </article>
  );
}`,
          explanation: {
            ar: "يتحقق المكوّن من طول المصفوفة وصيغة كل مقطع عبر تعبير نمطي صارم بعد انتظار `await params`، ويستدعي `notFound()` فورًا عند أي إدخال مشبوه.",
            en: "After awaiting `params`, the component bounds array depth and checks every segment against an allowlist regex before computing `docPath`, calling `notFound()` on invalid input.",
          },
          expectedOutput:
            "Renders `overview` at `/docs`, renders `app/routing` at `/docs/app/routing`, and returns HTTP 404 for `/docs/../secret` or overly deep paths.",
        },
        table: {
          title: {
            ar: "جدول مطابقة المقاطع الديناميكية وقيمة `await params`",
            en: "Dynamic segment matching table and resolved `await params` values",
          },
          headers: {
            ar: ["مسار الملف", "مثال URL", "قيمة `await params`"],
            en: ["File path", "Example URL", "Resolved `await params`"],
          },
          rows: [
            {
              cellsAr: [
                "`app/courses/[slug]/page.tsx`",
                "`/courses/nextjs`",
                "`{ slug: \"nextjs\" }`",
              ],
              cellsEn: [
                "`app/courses/[slug]/page.tsx`",
                "`/courses/nextjs`",
                "`{ slug: \"nextjs\" }`",
              ],
            },
            {
              cellsAr: [
                "`app/docs/[...slug]/page.tsx`",
                "`/docs/app/layouts`",
                "`{ slug: [\"app\", \"layouts\"] }`",
              ],
              cellsEn: [
                "`app/docs/[...slug]/page.tsx`",
                "`/docs/app/layouts`",
                "`{ slug: [\"app\", \"layouts\"] }`",
              ],
            },
            {
              cellsAr: [
                "`app/docs/[[...slug]]/page.tsx`",
                "`/docs`",
                "`{}` (حيث `slug` تكون `undefined`)",
              ],
              cellsEn: [
                "`app/docs/[[...slug]]/page.tsx`",
                "`/docs`",
                "`{}` (`slug` is `undefined`)",
              ],
            },
            {
              cellsAr: [
                "`app/courses/[course]/[lesson]/page.tsx`",
                "`/courses/nextjs/rsc`",
                "`{ course: \"nextjs\", lesson: \"rsc\" }`",
              ],
              cellsEn: [
                "`app/courses/[course]/[lesson]/page.tsx`",
                "`/courses/nextjs/rsc`",
                "`{ course: \"nextjs\", lesson: \"rsc\" }`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "انتظار `params` و`searchParams` في Next.js 15/16",
          en: "Awaiting `params` and `searchParams` in Next.js 15/16",
        },
        paragraphs: {
          ar: [
            "في Next.js 15 و16، تُمرَّر كل من `params` و`searchParams` كـ `Promise` إلى مكوّن الصفحة، وكذلك تُمرَّر `params` كـ `Promise` إلى `generateMetadata` و`layout.tsx`. لاحظ أن قراءة `searchParams` في صفحة ما يجعل تصيير تلك الصفحة ديناميكيًا عند وقت الطلب (Dynamic Rendering) لأن معاملات الاستعلام مثل `?level=advanced&page=2` لا تُعرف وقت البناء.",
            "بما أن معاملات `searchParams` قد تأتي كسلسلة مفردة `string` أو مصفوفة `string[]` (إذا تكرّر المفتاح مثل `?tag=rsc&tag=ssg`) أو `undefined`، ينبغي دائمًا كتابة نوعها بدقة `Promise<Record<string, string | string[] | undefined>>` وتطبيعها والتحقق من نطاقها قبل تمريرها لمرشّحات البحث أو الترقيم.",
          ],
          en: [
            "In Next.js 15 and 16, both `params` and `searchParams` arrive as `Promise` props in `page.tsx` (and `params` as a `Promise` in `layout.tsx` and `generateMetadata`). Note that awaiting `searchParams` opts the route into dynamic request-time rendering because query strings like `?level=advanced&page=2` are only known per request.",
            "Because query keys can resolve to `string`, `string[]` (for repeated keys like `?tag=rsc&tag=ssg`), or `undefined`, always type `searchParams` strictly as `Promise<Record<string, string | string[] | undefined>>` and normalize/validate values before using them in pagination or filters.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/courses/[track]/page.tsx
import { notFound } from "next/navigation";

interface TrackPageProps {
  params: Promise<{ track: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const ALLOWED_TRACKS = new Set(["nextjs", "react", "typescript"]);
const ALLOWED_LEVELS = new Set(["all", "beginner", "advanced"]);

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function TrackPage({ params, searchParams }: TrackPageProps) {
  const [{ track }, query] = await Promise.all([params, searchParams]);

  if (!ALLOWED_TRACKS.has(track)) {
    notFound();
  }

  const rawLevel = firstParam(query.level) ?? "all";
  const safeLevel = ALLOWED_LEVELS.has(rawLevel) ? rawLevel : "all";

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold">Track: {track}</h1>
      <p className="text-slate-600">Active difficulty filter: {safeLevel}</p>
    </section>
  );
}`,
          explanation: {
            ar: "ينتظر المكوّن `params` و`searchParams` بالتوازي بـ `Promise.all`، ويتحقق من `track` عبر قائمة سماح، ويطبّع `level` بقيمة افتراضية آمنة.",
            en: "Awaits `params` and `searchParams` concurrently via `Promise.all`, validates `track` against an allowlist, and normalizes `level` with a safe fallback.",
          },
          expectedOutput:
            "Renders `Track: nextjs` with `advanced` for `/courses/nextjs?level=advanced`, falls back to `all` for unknown levels, and returns 404 for unknown tracks.",
        },
      },
      {
        title: {
          ar: "التوليد الساكن المسبق بـ `generateStaticParams` والتحكم بـ `dynamicParams`",
          en: "Static pre-rendering with `generateStaticParams` and `dynamicParams`",
        },
        paragraphs: {
          ar: [
            "تتيح الدالة `generateStaticParams()` إخبار Next.js وقت البناء (`next build`) بجميع قيم المقاطع الديناميكية التي يجب توليدها مسبقًا كصفحات HTML وRSC Payload ساكنة. وعند تفعيل `output: \"export\"` في `next.config.ts` لتوليد موقع ساكن خالص، تصبح `generateStaticParams()` إلزامية لكل مسار ديناميكي.",
            "يُستخدم تصدير إعداد المقطع `export const dynamicParams = false` عندما تكون القائمة المُعادة من `generateStaticParams` شاملة ونهائية (مثل منهج دورات معروف وقت البناء)، فيعيد الخادم `404` مباشرةً لأي رابط عشوائي دون إهدار موارد الخادم. أما القيمة الافتراضية (`true`) فتسمح بتوليد المسارات الجديدة عند أول زيارة وتخزينها مؤقتًا (ISR/Dynamic).",
          ],
          en: [
            "Exporting `generateStaticParams()` tells Next.js during `next build` which dynamic parameter values to pre-render into static HTML and RSC Payloads. When using `output: \"export\"` for fully static deployments, `generateStaticParams()` is mandatory on every dynamic route.",
            "Exporting `export const dynamicParams = false` locks the route strictly to the slugs returned by `generateStaticParams`: any unknown URL immediately triggers a 404 without running server render logic. Leaving the default (`true`) lets Next.js generate unbuilt paths on demand on first request.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/courses/[courseSlug]/[lessonSlug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// أعد 404 لأي تركيبة اسم لم تنتجها generateStaticParams
export const dynamicParams = false;

interface LessonParams {
  courseSlug: string;
  lessonSlug: string;
}

const LESSONS: Record<string, { slug: string; title: string }[]> = {
  nextjs: [
    { slug: "app-router", title: "App Router Architecture" },
    { slug: "server-client", title: "Server vs Client Components" },
  ],
};

export async function generateStaticParams(): Promise<LessonParams[]> {
  return Object.entries(LESSONS).flatMap(([courseSlug, lessons]) =>
    lessons.map((lesson) => ({
      courseSlug,
      lessonSlug: lesson.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<LessonParams>;
}): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const lesson = LESSONS[courseSlug]?.find((item) => item.slug === lessonSlug);
  return { title: lesson ? lesson.title : "Lesson Not Found" };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<LessonParams>;
}) {
  const { courseSlug, lessonSlug } = await params;
  const lesson = LESSONS[courseSlug]?.find((item) => item.slug === lessonSlug);

  if (!lesson) {
    notFound();
  }

  return (
    <article className="space-y-2">
      <p className="text-xs uppercase text-slate-500">{courseSlug}</p>
      <h1 className="text-2xl font-bold">{lesson.title}</h1>
    </article>
  );
}`,
          explanation: {
            ar: "تولّد `generateStaticParams` جميع أزواج `(courseSlug, lessonSlug)` وقت البناء، وتعمل `generateMetadata` والصفحة بـ `await params` مع إغلاق المسارات المجهولة عبر `dynamicParams = false`.",
            en: "`generateStaticParams` pre-builds every `(courseSlug, lessonSlug)` pair at build time, while both `generateMetadata` and the page await `params` and lock unknown paths with `dynamicParams = false`.",
          },
          expectedOutput:
            "Pre-renders `/courses/nextjs/app-router` and `/courses/nextjs/server-client` as static pages during `next build` and returns 404 for any unlisted slug.",
        },
      },
      {
        title: {
          ar: "التحقق الصارم من المعاملات ومنع Path Traversal وIDOR",
          en: "Strict parameter validation and preventing Path Traversal & IDOR",
        },
        paragraphs: {
          ar: [
            "كثيرًا ما تُستخدم المسارات الديناميكية لقراءة ملفات محتوى محلية (مثل `content/guides/${slug}.mdx`) أو لجلب سجل خاص بمستخدم (مثل `/submissions/[id]`). في الحالة الأولى، دمج `slug` مباشرةً مع مسار الملف دون تحقق يفتح ثغرة **اجتياز المسار (Path Traversal)** إذا أرسل المهاجم مقطعًا مشفّرًا مثل `%2e%2e%2f`؛ وفي الحالة الثانية، جلب السجل بـ `id` وحده دون التحقق من ملكية الجلسة الحالية يفتح ثغرة **IDOR (Insecure Direct Object Reference)**.",
            "لإغلاق الثغرتين جذريًا: طبّق أولًا تعبيرًا نمطيًا ضيقًا (`^[a-z0-9-]+$`) أو خريطة بحث صريحة للملفات المسموحة بدل بناء مسارات ملفات حرة، وثانيًا اربط كل استعلام قاعدة بيانات لمورد خاص بمعرّف المستخدم المصادَق على الخادم (`WHERE id = $1 AND owner_id = $2`) مع استدعاء `notFound()` دون كشف ما إذا كان السجل موجودًا لشخص آخر.",
          ],
          en: [
            "Dynamic routes often read local content files (e.g., `content/guides/${slug}.mdx`) or fetch private user records (e.g., `/submissions/[id]`). Concatenating an unvalidated `slug` into a filesystem path risks **Path Traversal** attacks (via encoded `..` sequences), while querying a private row by `id` alone without checking ownership creates an **IDOR (Insecure Direct Object Reference)** vulnerability.",
            "Eliminate both risks with defense in depth: first, validate slugs against a strict character allowlist (`^[a-z0-9-]+$`) and resolve against a canonical root check or explicit lookup map; second, scope every private database query to the authenticated user's session ID on the server (`WHERE id = $1 AND owner_id = $2`) and return `notFound()` without revealing whether the record belongs to another user.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// lib/server/safe-route-params.ts
import "server-only";
import path from "node:path";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function parseSafeSlug(raw: string): string | null {
  if (raw.length > 80 || !SLUG_PATTERN.test(raw)) {
    return null;
  }
  return raw;
}

export function resolveSafeGuideFile(baseDir: string, rawSlug: string): string | null {
  const safeSlug = parseSafeSlug(rawSlug);
  if (!safeSlug) return null;

  const resolvedBase = path.resolve(baseDir);
  const candidate = path.resolve(resolvedBase, \`\${safeSlug}.mdx\`);

  // تحقق أن المسار القانوني يبقى داخل resolvedBase حصرًا
  if (!candidate.startsWith(resolvedBase + path.sep)) {
    return null;
  }
  return candidate;
}

export function parseSafeUuid(raw: string): string | null {
  return UUID_PATTERN.test(raw) ? raw : null;
}`,
          explanation: {
            ar: "تفرض الدوال قائمة سماح صارمة للمعرفات وتتحقق من أن المسار النهائي للملف يقع حصريًا داخل المجلد الأساسي `baseDir`.",
            en: "Enforces strict allowlist validation for slugs and UUIDs and verifies canonical path containment within `baseDir` to block path traversal.",
          },
          expectedOutput:
            "Returns a validated path for `\"app-router\"` and returns `null` (triggering `notFound()`) for `\"../.env\"`, `\"foo/bar\"`, or malformed UUIDs.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: لا تثق بمقاطع URL دون تحقق وتفويض خادمي",
            en: "Security rule: never trust URL segments without validation and authorization",
          },
          body: {
            ar: "كل قيمة في `params` و`searchParams` يتحكم بها المستخدم بالكامل. لا تبنِ مسار ملفات ولا استعلام SQL بدمج سلاسل نصية من `params`؛ استخدم دائمًا التحقق بقائمة السماح والاستعلامات المعلّمة (Parameterized Queries)، وتحقّق على الخادم من صلاحية المستخدم الحالي للوصول إلى المورد قبل عرضه.",
            en: "Every `params` and `searchParams` value is attacker-controlled. Never concatenate route params into filesystem paths or raw SQL; always enforce allowlist validation, parameterized queries, and server-side ownership/authorization checks before returning private resources.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قراءة `params.slug` بشكل متزامن بدون `await` في Next.js 15/16",
          en: "Accessing `params.slug` synchronously without `await` in Next.js 15/16",
        },
        body: {
          ar: "في Next.js 15/16 أصبحت `params` و`searchParams` كائنات `Promise`. كتابة `params.slug` مباشرةً تفشل في فحص TypeScript الصارم وتُطلق أخطاء وقت التشغيل في Next.js 16. اجعل مكوّن الخادم `async` واكتب `const { slug } = await params;`.",
          en: "In Next.js 15/16, `params` and `searchParams` are `Promise` objects. Reading `params.slug` synchronously fails strict TypeScript checks and throws at runtime in Next.js 16. Mark the Server Component `async` and `await params`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قراءة `searchParams` داخل صفحة يُراد توليدها ساكنًا بـ `generateStaticParams`",
          en: "Awaiting `searchParams` inside a page intended for static pre-rendering",
        },
        body: {
          ar: "قراءة `searchParams` في مكوّن الصفحة الخادم تُخرج المسار من التصيير الساكن إلى التصيير الديناميكي عند كل طلب، وتفشل عند استخدام `output: \"export\"`. إذا أردت بقاء الصفحة ساكنة مع فرز أو تصفية اختيارية، نفّذ قراءة معاملات الاستعلام داخل مكوّن عميل مغلّف بـ `<Suspense>` عبر `useSearchParams()`.",
          en: "Awaiting `searchParams` in a Server Component opts the route into dynamic rendering and fails under `output: \"export\"`. To keep a page statically pre-rendered while supporting optional client filtering, read query parameters inside a `<Suspense>`-wrapped Client Component via `useSearchParams()`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صفحة دورة ديناميكية مع `generateStaticParams` و`notFound()`",
          en: "Exercise 1: Dynamic course page with `generateStaticParams` and `notFound()`",
        },
        prompt: {
          ar: "اكتب ملف `app/courses/[slug]/page.tsx` بـ TypeScript الصارم لـ Next.js 15/16 يعرّف قائمة دورات معروفة، ويولّدها مسبقًا عبر `generateStaticParams` مع `dynamicParams = false`، ويتحقق من `slug` قبل العرض ويستدعي `notFound()` عند عدم التطابق.",
          en: "Write `app/courses/[slug]/page.tsx` in strict TypeScript for Next.js 15/16 with a typed course catalog, `generateStaticParams`, `dynamicParams = false`, strict `await params` validation, and `notFound()` handling.",
        },
        requirements: {
          ar: [
            "عرّف `params: Promise<{ slug: string }>` واستخدم `await params`.",
            "صدّر `export const dynamicParams = false` و`generateStaticParams()`.",
            "تحقّق من صيغة `slug` بنمط `^[a-z0-9-]+$` قبل البحث في البيانات.",
            "استدعِ `notFound()` من `next/navigation` إذا لم تكن الدورة موجودة.",
          ],
          en: [
            "Type `params: Promise<{ slug: string }>` and resolve it with `await params`.",
            "Export `export const dynamicParams = false` and `generateStaticParams()`.",
            "Validate `slug` against `/^[a-z0-9-]+$/` before looking up the course.",
            "Call `notFound()` from `next/navigation` if no course matches.",
          ],
        },
        hint: {
          ar: "لا يرجع `notFound()` قيمة أبدًا؛ نوعه في TypeScript هو `never` مما يُضيّق تلقائيًا نوع المتغير `course` بعد جملة `if (!course) notFound();`.",
          en: "`notFound()` has return type `never`, so TypeScript automatically narrows `course` to non-undefined right after `if (!course) notFound();`.",
        },
        solution: {
          language: "tsx",
          code: `// app/courses/[slug]/page.tsx
import { notFound } from "next/navigation";

export const dynamicParams = false;

interface CourseRecord {
  slug: string;
  title: string;
  units: number;
}

const COURSES: readonly CourseRecord[] = [
  { slug: "nextjs-app-router", title: "Next.js App Router", units: 3 },
  { slug: "typescript-strict", title: "TypeScript Strict Engineering", units: 4 },
];

const SLUG_REGEX = /^[a-z0-9-]+$/;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return COURSES.map((course) => ({ slug: course.slug }));
}

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;

  if (!SLUG_REGEX.test(slug)) {
    notFound();
  }

  const course = COURSES.find((item) => item.slug === slug);
  if (!course) {
    notFound();
  }

  return (
    <main className="space-y-3">
      <h1 className="text-2xl font-bold">{course.title}</h1>
      <p className="text-slate-600">{course.units} units</p>
    </main>
  );
}`,
          explanation: {
            ar: "يضيق `notFound()` النوع تلقائيًا في TypeScript الصارم، وتمنع `dynamicParams = false` توليد أي مسار خارج الكتالوج المعتمد.",
            en: "`notFound()` narrows types cleanly under strict TypeScript, while `dynamicParams = false` rejects unlisted slugs with 404.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مسار تسليم واجب خاص محمي ضد IDOR",
          en: "Exercise 2: Private submission route hardened against IDOR",
        },
        prompt: {
          ar: "لديك مسار ديناميكي `app/submissions/[id]/page.tsx` يعرض تسليم واجب خاص بالطالب. اكتب منطق الصفحة بحيث يتحقق من أن `id` هو UUID صالح، ثم يستعلم عن التسليم مقترنًا بمعرّف المستخدم الحالي من الجلسة، ويعرض `notFound()` عند غياب السجل أو عدم الملكية.",
          en: "Implement `app/submissions/[id]/page.tsx` so it validates that `id` is a well-formed UUID, fetches the submission scoped to the authenticated session's `userId`, and invokes `notFound()` when missing or unauthorized.",
        },
        requirements: {
          ar: [
            "انتظر `await params` وتحقق من `id` بتعبير UUID صارم.",
            "افترض وجود دالتي خادم `getCurrentUserId()` و`findSubmissionForOwner(id, userId)`.",
            "لا تكشف عبر رسالة خطأ مختلفة ما إذا كان السجل موجودًا لطالب آخر (استدعِ `notFound()`).",
          ],
          en: [
            "Await `params` and validate `id` with a strict UUID pattern.",
            "Use server helpers `getCurrentUserId()` and `findSubmissionForOwner(id, userId)`.",
            "Avoid leaking record existence across users by calling `notFound()` when unauthorized or absent.",
          ],
        },
        hint: {
          ar: "إرجاع `notFound()` عند فشل الملكية يمنع المهاجم من اكتشاف المعرفات الصحيحة الموجودة في قاعدة البيانات (Enumeration).",
          en: "Returning `notFound()` on ownership mismatch prevents attackers from enumerating valid submission IDs belonging to other students.",
        },
        solution: {
          language: "tsx",
          code: `// app/submissions/[id]/page.tsx
import { notFound, redirect } from "next/navigation";

interface Submission {
  id: string;
  assignmentTitle: string;
  status: "submitted" | "graded";
}

// مساعدو خادم نائبون (محروسون بـ"server-only" في الإنتاج)
declare function getCurrentUserId(): Promise<string | null>;
declare function findSubmissionForOwner(
  submissionId: string,
  ownerId: string,
): Promise<Submission | null>;

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

interface SubmissionPageProps {
  params: Promise<{ id: string }>;
}

export default async function SubmissionPage({ params }: SubmissionPageProps) {
  const userId = await getCurrentUserId();
  if (!userId) {
    redirect("/login");
  }

  const { id } = await params;
  if (!UUID_REGEX.test(id)) {
    notFound();
  }

  // استعلام مقيد يمنع IDOR بربط البحث بالمالك المصادق
  const submission = await findSubmissionForOwner(id, userId);
  if (!submission) {
    notFound();
  }

  return (
    <section className="space-y-2">
      <h1 className="text-xl font-bold">{submission.assignmentTitle}</h1>
      <p className="text-sm text-slate-600">Status: {submission.status}</p>
    </section>
  );
}`,
          explanation: {
            ar: "يتحقق الخادم أولًا من الجلسة ثم من صيغة `id` ثم من ملكية المورد في استعلام واحد مقيد بـ `ownerId`.",
            en: "Authenticates the session first, validates the UUID format, and scopes the database query by `ownerId` so unauthorized IDs return a uniform 404.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `[slug]` لمقطع واحد، و`[...slug]` لمقاطع متعددة إلزامية، و`[[...slug]]` لتضمين المسار الأب أيضًا.",
      "في Next.js 15/16، تكون `params` و`searchParams` كائنات `Promise` ويجب انتظارها بـ `await` في مكوّنات الخادم.",
      "صدّر `generateStaticParams()` لتوليد المسارات الديناميكية وقت البناء، واستخدم `dynamicParams = false` لقفل المسارات المجهولة.",
      "استدعِ `notFound()` لإصدار استجابة HTTP 404 قياسية وتضييق أنواع TypeScript بعد التحقق.",
      "تحقّق دائمًا من صيغة معاملات URL بقائمة سماح وطبّق تفويض الملكية على الخادم لمنع Path Traversal وIDOR.",
    ],
    takeawaysEn: [
      "Use `[slug]` for one segment, `[...slug]` for required multi-segment paths, and `[[...slug]]` to also match the index route.",
      "In Next.js 15/16, `params` and `searchParams` are `Promise` objects that must be awaited in Server Components.",
      "Export `generateStaticParams()` for build-time SSG, and set `dynamicParams = false` to reject unknown slugs with 404.",
      "Call `notFound()` to emit a true HTTP 404 status and narrow TypeScript types cleanly.",
      "Always validate URL segments with an allowlist and enforce server-side ownership checks to prevent path traversal and IDOR.",
    ],
    glossary: [
      {
        term: "Catch-all Segment (`[...slug]`)",
        definition: {
          ar: "مقطع ديناميكي يلتقط مقطعًا واحدًا أو أكثر من URL ويمرّره كمصفوفة `string[]` داخل `params`.",
          en: "A dynamic folder matching one or more URL segments, delivered as a `string[]` array inside `params`.",
        },
      },
      {
        term: "Optional Catch-all (`[[...slug]]`)",
        definition: {
          ar: "مقطع شامل اختياري يطابق المسار الأب الفارغ (`undefined`) بالإضافة إلى أي مقاطع فرعية.",
          en: "An optional catch-all segment that matches both the bare parent path (`undefined`) and nested subpaths.",
        },
      },
      {
        term: "`generateStaticParams`",
        definition: {
          ar: "دالة غير متزامنة تُصدَّر من المسار الديناميكي لتحديد قائمة المعاملات المراد تصييرها ساكنًا وقت البناء.",
          en: "An exported async function returning parameter objects for Next.js to pre-render statically at build time.",
        },
      },
      {
        term: "`dynamicParams`",
        definition: {
          ar: "إعداد لمقطع المسار يحدد ما إذا كانت القيم غير المذكورة في `generateStaticParams` تُصيّر عند الطلب (`true`) أم تُعيد 404 (`false`).",
          en: "A route segment config boolean controlling whether slugs omitted from `generateStaticParams` render on demand (`true`) or return 404 (`false`).",
        },
      },
      {
        term: "IDOR (Insecure Direct Object Reference)",
        definition: {
          ar: "ثغرة أمنية تسمح للمهاجم بالوصول لموارد مستخدمين آخرين بتغيير المعرّف في URL لغياب التحقق من الملكية على الخادم.",
          en: "An authorization vulnerability where modifying a URL identifier exposes another user's private record due to missing server-side ownership checks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// مرجع مسار ديناميكي كامل Next.js 15/16
// ملف: app/tracks/[trackSlug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

interface TrackInfo {
  slug: string;
  name: string;
  summary: string;
}

const TRACKS: readonly TrackInfo[] = [
  {
    slug: "nextjs",
    name: "Next.js 15/16 App Router",
    summary: "Server Components, streaming layouts, and secure full-stack routing.",
  },
  {
    slug: "typescript",
    name: "TypeScript Strict Mode",
    summary: "Type-level engineering, discriminated unions, and runtime schema guards.",
  },
];

const SLUG_ALLOWLIST = /^[a-z0-9-]+$/;

export async function generateStaticParams(): Promise<{ trackSlug: string }[]> {
  return TRACKS.map((track) => ({ trackSlug: track.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ trackSlug: string }>;
}): Promise<Metadata> {
  const { trackSlug } = await params;
  const track = SLUG_ALLOWLIST.test(trackSlug)
    ? TRACKS.find((item) => item.slug === trackSlug)
    : undefined;

  return {
    title: track ? track.name : "Track Not Found",
    description: track?.summary,
  };
}

export default async function TrackDetailPage({
  params,
}: {
  params: Promise<{ trackSlug: string }>;
}) {
  const { trackSlug } = await params;
  if (!SLUG_ALLOWLIST.test(trackSlug)) {
    notFound();
  }

  const track = TRACKS.find((item) => item.slug === trackSlug);
  if (!track) {
    notFound();
  }

  return (
    <article className="space-y-4">
      <h1 className="text-3xl font-bold text-slate-900">{track.name}</h1>
      <p className="text-slate-600">{track.summary}</p>
    </article>
  );
}`,
    quiz: [
      {
        questionAr:
          "في Next.js 15 و16، كيف يجب تعريف وقراءة الخاصية `params` داخل مكوّن صفحة خادم `app/courses/[slug]/page.tsx`؟",
        questionEn:
          "In Next.js 15 and 16, how should `params` be typed and read inside a Server Component `app/courses/[slug]/page.tsx`?",
        optionsAr: [
          "ككائن متزامن عادي `params: { slug: string }` دون `await`",
          "كـ `params: Promise<{ slug: string }>` مع انتظارها عبر `const { slug } = await params;`",
          "عبر استيراد `window.location.pathname` على الخادم",
          "عبر قراءة `process.env.ROUTE_SLUG`",
        ],
        optionsEn: [
          "As a plain synchronous object `params: { slug: string }` without `await`",
          "As `params: Promise<{ slug: string }>` awaited via `const { slug } = await params;`",
          "By reading `window.location.pathname` on the server",
          "By reading `process.env.ROUTE_SLUG`",
        ],
        answer: 1,
        explanationAr:
          "أصبحت `params` و`searchParams` كائنات `Promise` في Next.js 15/16 لدعم التصيير المتدفق والتحسينات الساكنة المسبقة.",
        explanationEn:
          "`params` and `searchParams` are asynchronous Promises in Next.js 15/16 and must be awaited inside async Server Components.",
      },
      {
        questionAr:
          "ما الفرق بين `app/docs/[...slug]/page.tsx` و`app/docs/[[...slug]]/page.tsx` عند زيارة الرابط `/docs` دون مقاطع إضافية؟",
        questionEn:
          "What is the difference between `app/docs/[...slug]/page.tsx` and `app/docs/[[...slug]]/page.tsx` when visiting `/docs` with no trailing segments?",
        optionsAr: [
          "كلاهما يطابق `/docs` ويعيد مصفوفة فارغة `[]`",
          "`[...slug]` لا يطابق `/docs` (يتطلب مقطعًا واحدًا على الأقل)، بينما يطابق `[[...slug]]` المسار `/docs` بقيمة `slug` تساوي `undefined`",
          "`[[...slug]]` يعمل مع مكوّنات العميل فقط",
          "`[...slug]` يلتقط مقطعًا واحدًا فقط بينما `[[...slug]]` يلتقط مقطعين بالضبط",
        ],
        optionsEn: [
          "Both match `/docs` and return an empty array `[]`",
          "`[...slug]` does not match `/docs` (requires at least one segment), while `[[...slug]]` matches `/docs` with `slug` as `undefined`",
          "`[[...slug]]` works only in Client Components",
          "`[...slug]` matches one segment while `[[...slug]]` matches exactly two",
        ],
        answer: 1,
        explanationAr:
          "الأقواس المزدوجة `[[...slug]]` تجعل المقطع الشامل اختياريًا بحيث يغطي المسار الأب نفسه أيضًا.",
        explanationEn:
          "Double brackets `[[...slug]]` make the catch-all segment optional so the bare parent route `/docs` matches with `slug: undefined`.",
      },
      {
        questionAr:
          "ما تأثير تصدير `export const dynamicParams = false;` بجانب `generateStaticParams()` في مسار ديناميكي؟",
        questionEn:
          "What is the effect of exporting `export const dynamicParams = false;` alongside `generateStaticParams()` in a dynamic route?",
        optionsAr: [
          "يعطّل التوليد الساكن ويجبر كل الصفحات على التصيير الديناميكي",
          "يُرجع Next.js استجابة `404` لأي معامل لم يُرجَع من `generateStaticParams()` بدل تصييره عند الطلب",
          "يحذف معاملات الاستعلام `searchParams` من المتصفح",
          "يمنع استخدام `notFound()` داخل الصفحة",
        ],
        optionsEn: [
          "It disables static generation and forces every page to render dynamically",
          "Next.js immediately returns `404` for any segment not returned by `generateStaticParams()` instead of rendering on demand",
          "It strips query strings from `searchParams` in the browser",
          "It disables `notFound()` inside the page",
        ],
        answer: 1,
        explanationAr:
          "يغلق `dynamicParams = false` المسار على القيم المُولَّدة مسبقًا فقط ويرد بـ 404 لأي مسار غير مدرج.",
        explanationEn:
          "`dynamicParams = false` restricts the route strictly to pre-generated params and returns 404 for unknown paths.",
      },
      {
        questionAr:
          "ما الدفاع الصحيح ضد ثغرة IDOR عند عرض سجل شخصي في المسار `/invoices/[id]`؟",
        questionEn:
          "What is the proper defense against an IDOR vulnerability when rendering a private record at `/invoices/[id]`?",
        optionsAr: [
          "إخفاء رابط الفاتورة من القائمة الجانبية فقط",
          "تشفير اسم المجلد `[id]` في نظام الملفات",
          "التحقق من صيغة `id` ثم تقييد استعلام الخادم بمعرّف المستخدم المصادَق من الجلسة وإرجاع `notFound()` عند عدم الملكية",
          "التحقق من الملكية في المتصفح بعد جلب الفاتورة كاملة عبر `fetch`",
        ],
        optionsEn: [
          "Hiding the invoice link from the sidebar navigation",
          "Obfuscating the `[id]` folder name on disk",
          "Validating `id` format, scoping the server query to the authenticated session's user ID, and calling `notFound()` on mismatch",
          "Fetching the full invoice in the browser and hiding it with CSS if the owner differs",
        ],
        answer: 2,
        explanationAr:
          "الأمان الحقيقي ضد IDOR يكون بالتحقق والتفويض على الخادم وربط الاستعلام بهوية صاحب الجلسة قبل إرجاع أي بيانات.",
        explanationEn:
          "True IDOR protection validates input and enforces ownership in the server-side query bound to the authenticated session before any data leaves the server.",
      },
    ],
  },
  {
    slug: "nextjs-layouts-loading-error-boundaries",
    titleAr: "الـLayouts المتداخلة و`loading.tsx` و`error.tsx` والتدفق (`Streaming`)",
    titleEn: "Nested layouts, streaming (`loading.tsx`), and error boundaries (`error.tsx`)",
    summaryAr:
      "إتقان التخطيطات المتداخلة الحافظة للحالة في Next.js App Router، وبناء تجارب تحميل متدفقة فورية باستخدام `loading.tsx` (تغليف `<Suspense>` التلقائي) و`<Suspense>` اليدوي الدقيق لتسريع الوقت لأول بايت (TTFB)، والتعافي المنضبط من الأخطاء عبر `error.tsx` (`\"use client\"`) مع `reset()` و`digest` و`global-error.tsx` وصفحات `not-found.tsx`، مع قاعدة أمنية حاسمة تمنع تسريب تتبعات المكدس (Stack Traces) أو أخطاء قاعدة البيانات للمستخدمين.",
    summaryEn:
      "Mastering state-preserving nested layouts in the Next.js App Router, delivering instant streaming UX via automatic `<Suspense>` boundaries (`loading.tsx`) and granular manual `<Suspense>`, building resilient recovery flows with Client-Component `error.tsx` (`reset()` and `digest`), `global-error.tsx`, and `not-found.tsx`, and enforcing a strict security boundary that never leaks raw stack traces or database errors to end users.",
    duration: "105 دقيقة",
    source: "https://nextjs.org/docs/app/api-reference/file-conventions/error",
    prerequisitesAr: [
      "فهم معمارية `app/` ومكوّنات الخادم مقابل مكوّنات العميل (`\"use client\"`).",
      "إلمام بمفهوم `notFound()` والتوجيه الديناميكي في Next.js 15/16.",
    ],
    prerequisitesEn: [
      "Understanding of `app/` file conventions and Server vs Client Components (`\"use client\"`).",
      "Familiarity with dynamic routes and `notFound()` in Next.js 15/16.",
    ],
    objectivesAr: [
      "تصميم تخطيطات متداخلة تحافظ على الحالة المحلية وعناصر التنقل عبر المسارات الفرعية دون إعادة تصيير غير لازمة.",
      "تسريع التحميل الأولي باستخدام `loading.tsx` و`<Suspense>` الدقيق لتدفق الأجزاء البطيئة تدريجيًا (HTML Streaming).",
      "بناء حدود أخطاء معزولة لكل مقطع مسار عبر `error.tsx` (بـ `\"use client\"`) واستخدام `reset()` و`error.digest` والتفريق بينها وبين `global-error.tsx`.",
      "تخصيص صفحات عدم العثور `not-found.tsx` على مستوى المقطع أو الجذر وربطها باستدعاء `notFound()`.",
      "تطبيق سياسة تنقيح الأخطاء (Error Redaction) لمنع تسريب Stack Traces أو استعلامات SQL أو تفاصيل البنية التحتية للمستخدم النهائي.",
    ],
    objectivesEn: [
      "Architect nested layouts that preserve UI state and shared shells across child route transitions.",
      "Accelerate perceived and actual load performance using `loading.tsx` and granular `<Suspense>` boundaries for HTML streaming.",
      "Build isolated segment recovery boundaries with `error.tsx` (`\"use client\"`), `reset()`, `error.digest`, and root-level `global-error.tsx`.",
      "Customize scoped and global `not-found.tsx` pages triggered by `notFound()`.",
      "Enforce strict error redaction so raw stack traces, SQL errors, and internal file paths never leak to users.",
    ],
    explanationAr: [
      "يعتمد Next.js App Router على هرمية متداخلة وذكية من الملفات الخاصة داخل كل مجلد مسار. في المستوى الخارجي يلتف `layout.tsx` حول المقطع ليحفظ الحالة والتنقل الثابت بين المسارات الأبناء، وداخله يولّد Next.js تلقائيًا تسلسل حدود React قياسية: حدّ خطأ `<ErrorBoundary>` يمثّله **`error.tsx`**، وحدّ تعليق `<Suspense>` يمثّله **`loading.tsx`**، وحدّ `not-found.tsx`، ثم محتوى **`page.tsx`** في القلب. هذا الترتيب الحتمي يمنح كل جزء من الصفحة عزلاً مستقلًا؛ فإذا تعثّر مقطع واحد أو تأخر استعلامه، يبقى التخطيط الأب وشريط التنقل يعملان بسلاسة تامة.",
      "تقليديًا، كان تصيير الخادم ينتظر اكتمال أبطأ استعلام بيانات في الصفحة قبل إرسال أول بايت HTML للمتصفح. يعالج App Router هذا الاختناق عبر **التدفق (HTTP Streaming)** المبني على React Suspense: بمجرد إضافة ملف **`loading.tsx`** داخل مجلد المسار، يلفّ Next.js ملف `page.tsx` والأبناء تلقائيًا داخل `<Suspense fallback={<Loading />}>`. يُرسل الخادم التخطيط وهيكل التحميل (Skeleton) فورًا، ثم يتدفق محتوى الصفحة الفعلي بمجرد جهوزه—ولتحكم أدق، يمكنك وضع `<Suspense>` يدويًا حول مكوّنات خادم `async` فردية داخل الصفحة نفسها بحيث تظهر المعلومات السريعة فورًا بينما تتدفق التوصيات أو الإحصائيات البطيئة لاحقًا.",
      "عند وقوع استثناء غير متوقع في وقت التشغيل، يلتقط **`error.tsx`** الخطأ على مستوى المقطع دون إسقاط التطبيق بالكامل. يجب أن يكون `error.tsx` دائمًا **مكوّن عميل (`\"use client\"`)** لأنه يستند إلى React Error Boundary التي تعتمد على دورة حياة العميل والتفاعل. يستقبل المكوّن خاصيتين: كائن `error` (مع خاصية اختيارية `digest?: string` وهي بصمة مختصرة يولّدها Next.js لربط خطأ الإنتاج بسجلات الخادم)، ودالة **`reset()`** التي تحاول إعادة تصيير المقطع المتأثر عند نقر المستخدم على «إعادة المحاولة». وبما أن `error.tsx` يقع داخل `layout.tsx` في المجلد نفسه، فإنه لا يلتقط الأخطاء التي تحدث داخل `layout.tsx` الشقيق؛ وللأخطاء في التخطيط الجذري `app/layout.tsx` يُستخدم ملف **`app/global-error.tsx`** الذي يعرّف وسمَي `<html>` و`<body>` بنفسه.",
      "من المنظور الأمني، تُعدّ حدود الأخطاء خط دفاع حرجًا ضد **تسريب المعلومات الحساسة (Information Disclosure)**. في بيئة الإنتاج، يقوم Next.js تلقائيًا بإخفاء رسالة الخطأ الأصلية الصادرة من مكوّنات الخادم واستبدالها برسالة عامة مع إرفاق **`error.digest`** فريد، وذلك لمنع تسرّب أسماء جداول قواعد البيانات أو مسارات الملفات أو متغيرات البيئة إلى المتصفح. واجبك كمطور هو عدم إبطال هذه الحماية: لا تعرض أبدًا `error.stack` ولا رسائل ORM الخام للمستخدم، بل اعرض رسالة واضحة ومهذّبة مع رمز المرجع `digest` وسجّل التفاصيل الكاملة في نظام رصد خادمي آمن خالٍ من الأسرار وكلمات المرور.",
    ],
    explanationEn: [
      "Every route segment in the Next.js App Router compiles into a deterministic hierarchy of React boundaries. On the outside, `layout.tsx` stays mounted to preserve shared chrome and state; inside it, Next.js automatically nests an `<ErrorBoundary>` powered by **`error.tsx`**, a `<Suspense>` boundary powered by **`loading.tsx`**, a `not-found.tsx` boundary, and finally **`page.tsx`** at the center. This layered isolation guarantees that a slow query or runtime failure inside one route segment never breaks the surrounding navigation shell.",
      "Classic Server-Side Rendering blocks the entire HTML response until the slowest data fetch finishes. The App Router solves this bottleneck with **Streaming**: adding **`loading.tsx`** to a folder automatically wraps `page.tsx` and nested children in `<Suspense fallback={<Loading />}>`. The browser immediately receives the parent layout and skeleton UI while the server streams the resolved segment as soon as data arrives. For even finer control, wrap individual `async` Server Components in manual `<Suspense>` boundaries so fast content renders immediately while slower widgets stream in independently.",
      "When an unexpected runtime error occurs, **`error.tsx`** isolates the failure to its segment instead of crashing the whole app. Because React Error Boundaries rely on client lifecycle and interactive recovery, **`error.tsx` must be a Client Component (`\"use client\"`)**. It receives `error: Error & { digest?: string }` and a **`reset: () => void`** function that re-attempts rendering the failed segment. Note that `error.tsx` sits *inside* its sibling `layout.tsx`, so it catches errors in child pages and nested layouts—never errors thrown by its own sibling `layout.tsx`. To catch failures in the root `app/layout.tsx`, define **`app/global-error.tsx`**, which must render its own `<html>` and `<body>` tags.",
      "Security-wise, error boundaries are a critical control against **Information Disclosure**. In production builds, Next.js automatically strips raw Server Component error messages and attaches an opaque **`error.digest`** hash so internal database schemas, SQL queries, or server file paths never reach the browser. Never undermine this safeguard: never display `error.stack` or raw driver exceptions in UI; present a calm, user-safe fallback with the `digest` reference code and log full diagnostics strictly on the server with all secrets scrubbed.",
    ],
    sections: [
      {
        title: {
          ar: "تداخل التخطيطات (Nested Layouts) والحفاظ على الحالة",
          en: "Nested layouts and state preservation across routes",
        },
        paragraphs: {
          ar: [
            "تُركَّب التخطيطات في App Router بشكل متداخل تلقائيًا: تخطيط الجذر `app/layout.tsx` يغلف `app/courses/layout.tsx`، وهذا بدوره يغلف `app/courses/[slug]/page.tsx`. عند انتقال المستخدم من `/courses/nextjs` إلى `/courses/react`، لا يُعيد Next.js تصيير تخطيط الجذر ولا تخطيط `/courses`، مما يحفظ حالة القوائم المفتوحة وشريط البحث وموضع التمرير.",
            "يدعم التخطيط المتداخل جلب بيانات خادم مشتركة (مثل قائمة الوحدات في الدورة) عبر `async`، لكنه لا يستطيع الوصول المباشر إلى `searchParams` أو مسار الابن النشط في الخادم—ولإبراز الرابط النشط في القائمة الجانبية نضع مكوّن عميل ورقي صغير يستخدم `usePathname()` من `next/navigation`.",
          ],
          en: [
            "Layouts compose automatically down the route tree: `app/layout.tsx` wraps `app/courses/layout.tsx`, which wraps `app/courses/[slug]/page.tsx`. Navigating from `/courses/nextjs` to `/courses/react` leaves both parent layouts mounted, keeping sidebar scroll positions, open accordions, and search inputs intact.",
            "Nested layouts can be `async` Server Components fetching shared shell data, though layouts do not receive `searchParams` or re-render on child segment changes. To highlight the active navigation item, place a small `\"use client\"` link leaf inside the layout using `usePathname()` from `next/navigation`.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/courses/layout.tsx (مكوّن خادم — يبقى عبر كل مسارات /courses/*)
import type { ReactNode } from "react";
import Link from "next/link";

interface CoursesLayoutProps {
  children: ReactNode;
}

const TRACK_LINKS = [
  { href: "/courses/nextjs", title: "Next.js App Router" },
  { href: "/courses/react", title: "React 19 Foundations" },
  { href: "/courses/typescript", title: "TypeScript Strict" },
] as const;

export default function CoursesLayout({ children }: CoursesLayoutProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[14rem_1fr]">
      <aside className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-500">Tracks</h2>
        <nav aria-label="Course tracks" className="flex flex-col gap-1">
          {TRACK_LINKS.map((track) => (
            <Link
              key={track.href}
              href={track.href}
              className="rounded-md px-3 py-2 text-sm hover:bg-slate-100"
            >
              {track.title}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}`,
          explanation: {
            ar: "يبقى الشريط الجانبي في `app/courses/layout.tsx` مُركَّبًا دون إعادة بناء أثناء تنقل الطالب بين مسارات الدورات المختلفة.",
            en: "The sidebar inside `app/courses/layout.tsx` stays mounted and preserves state while switching between `/courses/nextjs`, `/courses/react`, and `/courses/typescript`.",
          },
          expectedOutput:
            "Renders a persistent two-column layout where only `{children}` swaps during client-side route transitions.",
        },
      },
      {
        title: {
          ar: "التدفق الفوري بـ `loading.tsx` و`<Suspense>` الدقيق",
          en: "Instant streaming with `loading.tsx` and granular `<Suspense>`",
        },
        paragraphs: {
          ar: [
            "إنشاء ملف `app/courses/[slug]/loading.tsx` يمنحك واجهة تحميل هيكلية (Skeleton) فورية أثناء انتظار استعلامات الخادم في `page.tsx`. داخليًا، يلفّ Next.js الصفحة بـ `<Suspense fallback={<Loading />}>` ويجعل التنقل قابلاً للمقاطعة (Interruptible): إذا نقر المستخدم على رابط آخر قبل اكتمال تحميل الصفحة الحالية، يلغي الموجّه الانتظار فورًا وينتقل إلى الوجهة الجديدة دون تجمّد.",
            "ومع ذلك، يعلّق `loading.tsx` كامل محتوى الصفحة حتى تنتهي كل عمليات `await` داخل `page.tsx`. إذا كانت معلومات الدرس الأساسية سريعة بينما لوحة الإحصائيات أو التوصيات بطيئة، انقل الجزء البطيء إلى مكوّن خادم `async` مستقل وغلّفه بـ `<Suspense fallback={...}>` داخل الصفحة؛ وبذلك يرى الطالب نص الدرس فورًا ويتدفق الجزء البطيء مستقلًا بعد أجزاء من الثانية.",
          ],
          en: [
            "Adding `app/courses/[slug]/loading.tsx` provides an instant skeleton UI while server fetches inside `page.tsx` resolve. Under the hood, Next.js wraps the page in `<Suspense fallback={<Loading />}>` and makes navigation interruptible—clicking another link mid-load cancels the pending route immediately without freezing the UI.",
            "Because `loading.tsx` suspends the entire page, combine it with **granular `<Suspense>` boundaries** whenever a page mixes fast and slow data. Extract the slower widget into its own `async` Server Component wrapped in `<Suspense>`, allowing primary content to render immediately while secondary widgets stream in independently.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// 1. app/courses/[slug]/loading.tsx — هيكل فوري مستوى مسار
export default function CourseLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading course content"
      className="animate-pulse space-y-4"
    >
      <div className="h-8 w-2/3 rounded bg-slate-200" />
      <div className="h-4 w-full rounded bg-slate-200" />
      <div className="h-4 w-5/6 rounded bg-slate-200" />
    </div>
  );
}

// 2. <Suspense> دقيق داخل page.tsx لعناصر ثانوية بطيئة:
// import { Suspense } from "react";
//
// export default async function CoursePage() {
//   const lesson = await getFastLessonContent();
//   return (
//     <div className="space-y-6">
//       <article>{lesson.title}</article>
//       <Suspense fallback={<p className="text-sm text-slate-500">Loading cohort progress…</p>}>
//         <SlowCohortProgressWidget />
//       </Suspense>
//     </div>
//   );
// }`,
          explanation: {
            ar: "يوفّر `loading.tsx` استجابة فورية مع سمات `role=\"status\"` و`aria-busy=\"true\"` لإمكانية الوصول، بينما يعزل `<Suspense>` اليدوي الأجزاء البطيئة عن المحتوى الأساسي.",
            en: "`loading.tsx` provides accessible instant feedback (`role=\"status\"`, `aria-busy=\"true\"`), while manual `<Suspense>` streams slow widgets without blocking primary content.",
          },
          expectedOutput:
            "Streams the layout and skeleton immediately on navigation, then swaps in fast lesson text first and streams `SlowCohortProgressWidget` once resolved.",
        },
        table: {
          title: {
            ar: "تسلسل حدود الملفات الخاصة داخل كل مقطع مسار",
            en: "Boundary hierarchy and responsibilities inside a route segment",
          },
          headers: {
            ar: ["الملف", "النوع المطلوب", "ما الذي يلتقطه / يغطيه؟"],
            en: ["File", "Component type", "What it wraps / handles"],
          },
          rows: [
            {
              cellsAr: [
                "`layout.tsx`",
                "خادم افتراضيًا",
                "يغلف كامل المقطع ويحفظ الحالة عبر التنقلات الأبناء",
              ],
              cellsEn: [
                "`layout.tsx`",
                "Server by default",
                "Wraps the segment and persists state across child navigations",
              ],
            },
            {
              cellsAr: [
                "`error.tsx`",
                "عميل إلزاميًا (`\"use client\"`)",
                "يلتقط أخطاء وقت التشغيل في `page.tsx` والأبناء (وليس `layout.tsx` الشقيق)",
              ],
              cellsEn: [
                "`error.tsx`",
                "Client required (`\"use client\"`)",
                "Catches runtime errors in `page.tsx` and children (not sibling `layout.tsx`)",
              ],
            },
            {
              cellsAr: [
                "`loading.tsx`",
                "خادم أو عميل",
                "واجهة `<Suspense>` الفورية أثناء تدفق `page.tsx`",
              ],
              cellsEn: [
                "`loading.tsx`",
                "Server or Client",
                "Automatic `<Suspense>` fallback while `page.tsx` streams",
              ],
            },
            {
              cellsAr: [
                "`not-found.tsx`",
                "خادم أو عميل",
                "واجهة مخصّصة عند استدعاء `notFound()` أو عدم مطابقة URL",
              ],
              cellsEn: [
                "`not-found.tsx`",
                "Server or Client",
                "Custom 404 UI triggered by `notFound()` or unmatched URLs",
              ],
            },
            {
              cellsAr: [
                "`global-error.tsx`",
                "عميل إلزاميًا (`\"use client\"`)",
                "يلتقط الأخطاء الكارثية في `app/layout.tsx` الجذري ويجب أن يضم `<html>` و`<body>`",
              ],
              cellsEn: [
                "`global-error.tsx`",
                "Client required (`\"use client\"`)",
                "Catches failures in root `app/layout.tsx`; must render `<html>` and `<body>`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدود الأخطاء `error.tsx` مع `reset()` و`digest` و`not-found.tsx`",
          en: "Error boundaries (`error.tsx` with `reset()` & `digest`) and `not-found.tsx`",
        },
        paragraphs: {
          ar: [
            "عند حدوث عطل مؤقت — مثل انقطاع شبكة عابر مع خدمة خلفية — يلتقط `error.tsx` الخطأ ويعرض واجهة بديلة أنيقة داخل التخطيط الأب مع زر يستدعي `reset()`. عند النقر على الزر، يعيد Next.js محاولة تصيير المقطع المتأثر فقط دون الحاجة لإعادة تحميل الصفحة بالكامل.",
            "أما الأخطاء المتوقعة مثل غياب مورد (`404`) فلا يجب رميها كاستثناء عام (`throw new Error`) لأن ذلك يُصدر حالة HTTP 500 غير صحيحة؛ بل استدعِ `notFound()` ليُظهر Next.js أقرب ملف **`not-found.tsx`** في تسلسل المجلدات مع حالة HTTP 404 سليمة لمحركات البحث والمستخدمين.",
          ],
          en: [
            "When a transient failure occurs—such as an upstream timeout—`error.tsx` catches the exception inside the intact parent layout and exposes `reset()` so users can retry rendering only the failed segment without a full browser reload.",
            "Expected missing resources should never throw generic errors (which emit HTTP 500). Instead, call `notFound()` so Next.js renders the nearest **`not-found.tsx`** boundary with a proper HTTP 404 status code.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// 1. app/courses/[slug]/error.tsx
"use client";

import { useEffect } from "react";

interface CourseErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function CourseError({ error, reset }: CourseErrorProps) {
  useEffect(() => {
    // بلّغ قياسًا غير حساس فقط (بصمة تجزئة مثلًا) للمراقبة
    console.error("[CourseRouteError]", { digest: error.digest ?? "unknown" });
  }, [error.digest]);

  return (
    <section
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-900"
    >
      <h2 className="text-lg font-semibold">Unable to load this course right now</h2>
      <p className="mt-2 text-sm text-red-800">
        A temporary problem occurred while loading the lesson. Please try again.
      </p>
      {error.digest ? (
        <p className="mt-2 font-mono text-xs text-red-700">
          Reference ID: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-red-900 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
      >
        Try Again
      </button>
    </section>
  );
}

// 2. app/courses/[slug]/not-found.tsx
// import Link from "next/link";
// export default function CourseNotFound() {
//   return (
//     <section className="space-y-3 py-10">
//       <h2 className="text-xl font-bold">Course not found</h2>
//       <Link href="/courses" className="underline">Return to catalog</Link>
//     </section>
//   );
// }`,
          explanation: {
            ar: "يعرض `CourseError` رسالة آمنة للمستخدم مع رمز `error.digest` فقط دون إظهار `error.message` أو `error.stack` الخام، ويوفر زرًا لاستدعاء `reset()`.",
            en: "`CourseError` renders a user-safe alert with only the opaque `error.digest` reference—never raw `error.stack` or internal messages—plus a `reset()` recovery button.",
          },
          expectedOutput:
            "Catches runtime failures inside `/courses/[slug]`, keeps the parent courses sidebar usable, displays an accessible `role=\"alert\"` box with the digest ID, and retries rendering when \"Try Again\" is clicked.",
        },
      },
      {
        title: {
          ar: "حماية `global-error.tsx` وسياسة عدم تسريب تفاصيل الأخطاء الداخلية",
          en: "Hardening `global-error.tsx` and preventing internal error leakage",
        },
        paragraphs: {
          ar: [
            "إذا حدث خطأ داخل `app/layout.tsx` نفسه، لن يتمكن `app/error.tsx` من التقاطه لأنه يعيش داخله. هنا يأتي دور **`app/global-error.tsx`** (بـ `\"use client\"`) الذي يستبدل المستند الجذري كاملًا عند التفعيل في الإنتاج، لذا يجب أن يُرجع وسمَي `<html>` و`<body>` مع واجهة تعافٍ بسيطة وموثوقة.",
            "على مستوى الأمان، لا تعمد أبدًا إلى إرسال تفاصيل الاستثناءات الخادمية (مثل رسائل PostgreSQL أو عناوين IP الداخلية أو مسارات الملفات أو Stack Traces) إلى العميل سواء في `error.tsx` أو في استجابات أخطاء مخصّصة. تساعد هذه التفاصيل المهاجمين في رسم خريطة البنية التحتية (Reconnaissance) واكتشاف إصدارات المكتبات وقواعد البيانات؛ التزم دائمًا برسالة عامة آمنة للمستخدم مع رمز `digest` للتتبع الخادمي.",
          ],
          en: [
            "Because `app/error.tsx` renders inside `app/layout.tsx`, it cannot catch errors thrown by the root layout itself. **`app/global-error.tsx`** (`\"use client\"`) acts as the last-resort root boundary in production and replaces the entire document—meaning it must define its own `<html>` and `<body>` tags.",
            "From a security standpoint, never leak server exception details—PostgreSQL driver errors, internal hostnames, file paths, or raw `error.stack` traces—to browser users. Such output hands attackers free reconnaissance into your database schema and dependency stack. Always present a generic, calm error message paired with `error.digest` and keep full stack traces strictly inside protected server logs.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// app/global-error.tsx
"use client";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="en" dir="ltr">
      <body className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-slate-900">
        <main role="alert" className="max-w-md space-y-4 rounded-xl border bg-white p-6">
          <h1 className="text-xl font-bold">Something went wrong</h1>
          <p className="text-sm text-slate-600">
            An unexpected error interrupted this page. Our team has been notified.
          </p>
          {error.digest ? (
            <p className="font-mono text-xs text-slate-500">
              Error digest: {error.digest}
            </p>
          ) : null}
          {/* NEVER render error.stack or raw DB/internal messages to end users */}
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            Reload View
          </button>
        </main>
      </body>
    </html>
  );
}`,
          explanation: {
            ar: "يوفّر `app/global-error.tsx` مستند HTML بديلًا كاملًا مع رسالة منقّحة ورمز `digest` فقط، مما يمنع شاشة بيضاء ويمنع تسريب أي أسرار أو مسارات خادم.",
            en: "`app/global-error.tsx` supplies a self-contained `<html>`/`<body>` recovery shell that displays only a generic message and `error.digest`, avoiding both blank screens and information leakage.",
          },
          expectedOutput:
            "Renders a clean, accessible recovery screen if the root layout crashes in production without exposing stack traces or internal server details.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: لا تُظهر Stack Traces أو أخطاء قاعدة البيانات في `error.tsx`",
            en: "Security rule: never leak stack traces or raw DB errors in `error.tsx`",
          },
          body: {
            ar: "لا تعرض أبدًا `error.stack` ولا نصوص استثناءات ORM/SQL أو عناوين الخدمات الداخلية للمستخدم النهائي. اعتمد على `error.digest` كمرجع آمن للربط مع سجلات الخادم المراقَبة، وتأكد أيضًا عند تسجيل الخطأ على الخادم من تنقيح كلمات المرور ورموز الجلسات ومفاتيح API قبل كتابة السجلات.",
            en: "Never render `error.stack`, raw SQL/ORM error messages, or internal host details in `error.tsx` or `global-error.tsx`. Surface only a generic user-facing message plus the opaque `error.digest` for support correlation, and scrub passwords, tokens, and API secrets from server-side error logs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان توجيه `\"use client\"` في أعلى `error.tsx` أو `global-error.tsx`",
          en: "Forgetting `\"use client\"` at the top of `error.tsx` or `global-error.tsx`",
        },
        body: {
          ar: "حدود الأخطاء في React (`ErrorBoundary`) هي آلية عميل حصرًا؛ لذلك يفشل بناء Next.js فورًا إذا لم تبدأ ملفات `error.tsx` و`global-error.tsx` بـ `\"use client\"` في السطر الأول.",
          en: "React Error Boundaries only run as Client Components; Next.js immediately fails compilation if `error.tsx` or `global-error.tsx` omits the top-level `\"use client\"` directive.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توقّع أن يلتقط `app/courses/error.tsx` خطأ وقع داخل `app/courses/layout.tsx`",
          en: "Expecting `error.tsx` to catch errors thrown by its sibling `layout.tsx`",
        },
        body: {
          ar: "في هرمية App Router يقع `error.tsx` داخل `layout.tsx` في المجلد نفسه. لالتقاط خطأ يحدث في `app/courses/layout.tsx`، يجب وضع `error.tsx` في المجلد الأب (`app/error.tsx`)، ولأخطاء التخطيط الجذري `app/layout.tsx` يجب إنشاء `app/global-error.tsx`.",
          en: "Because `error.tsx` mounts inside the same folder's `layout.tsx`, it cannot catch errors thrown by that sibling layout. Errors in `app/courses/layout.tsx` bubble up to `app/error.tsx`, while errors in root `app/layout.tsx` require `app/global-error.tsx`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تدفق متدرّج بـ `<Suspense>` لصفحة تحتوي على استعلام سريع وآخر بطيء",
          en: "Exercise 1: Granular `<Suspense>` streaming for mixed fast and slow data",
        },
        prompt: {
          ar: "لديك صفحة لوحة تحكم الطالب تحتاج إلى عرض عنوان الترحيب السريع فورًا، بينما يستغرق مكوّن خادم `RecommendationsPanel` ثانيتين لجلب التوصيات. اكتب صفحة الخادم ومكوّن التوصيات باستخدام `<Suspense>` حتى لا يحجب الجزء البطيء عرض الصفحة الأساسية.",
          en: "Build a student dashboard Server Component page that renders the fast greeting immediately while streaming a slow `async` Server Component `RecommendationsPanel` inside a granular `<Suspense>` boundary.",
        },
        requirements: {
          ar: [
            "أبقِ الصفحة والمكوّن `RecommendationsPanel` كمكوّنات خادم بدون `\"use client\"`.",
            "غلّف `<RecommendationsPanel />` بـ `<Suspense fallback={...}>` يحتوي على سمة `role=\"status\"`.",
            "لا تنتظر الاستعلام البطيء في جسم المكوّن الأب `DashboardPage`.",
          ],
          en: [
            "Keep both the page and `RecommendationsPanel` as Server Components without `\"use client\"`.",
            "Wrap `<RecommendationsPanel />` in `<Suspense fallback={...}>` with an accessible `role=\"status\"` fallback.",
            "Do not await the slow recommendations query inside the parent `DashboardPage`.",
          ],
        },
        hint: {
          ar: "لو استدعيت `await fetchRecommendations()` داخل `DashboardPage` نفسها فستحجب كامل الصفحة حتى ينتهي الجلب؛ انقل `await` إلى داخل `RecommendationsPanel` نفسه.",
          en: "Calling `await fetchRecommendations()` directly in `DashboardPage` blocks the whole page; move the `await` inside `RecommendationsPanel` so `<Suspense>` can stream it independently.",
        },
        solution: {
          language: "tsx",
          code: `// app/dashboard/page.tsx (مكوّن خادم بتدفق دقيق)
import { Suspense } from "react";

interface Recommendation {
  slug: string;
  title: string;
}

async function fetchSlowRecommendations(): Promise<Recommendation[]> {
  return [
    { slug: "nextjs-server-client-components", title: "Server vs Client Components" },
    { slug: "nextjs-dynamic-routes-static-params", title: "Dynamic Routes & SSG" },
  ];
}

async function RecommendationsPanel() {
  const items = await fetchSlowRecommendations();

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.slug} className="rounded-lg border border-slate-200 p-3">
          {item.title}
        </li>
      ))}
    </ul>
  );
}

function RecommendationsSkeleton() {
  return (
    <div role="status" aria-busy="true" className="animate-pulse space-y-2">
      <div className="h-12 rounded-lg bg-slate-200" />
      <div className="h-12 rounded-lg bg-slate-200" />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <main className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <p className="text-slate-600">Continue where you left off.</p>
      </header>

      <section aria-labelledby="recs-heading" className="space-y-3">
        <h2 id="recs-heading" className="text-lg font-semibold">
          Recommended Next Lessons
        </h2>
        <Suspense fallback={<RecommendationsSkeleton />}>
          <RecommendationsPanel />
        </Suspense>
      </section>
    </main>
  );
}`,
          explanation: {
            ar: "يتدفق العنوان وهيكل التحميل فورًا للمتصفح، ثم يُستبدل `RecommendationsSkeleton` بالقائمة الحقيقية لحظة اكتمال `fetchSlowRecommendations`.",
            en: "The header and skeleton stream immediately, and React swaps `RecommendationsSkeleton` for the rendered list as soon as `fetchSlowRecommendations` resolves.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تدقيق وإصلاح حدّ خطأ `error.tsx` يسرّب بيانات حساسة",
          en: "Exercise 2: Audit and harden an `error.tsx` boundary leaking stack traces",
        },
        prompt: {
          ar: "وجدت في المشروع ملف `app/billing/error.tsx` يعرض `<pre>{error.stack}</pre>` و`<p>{error.message}</p>` مباشرةً للمستخدم دون `reset()`. أعد كتابته ليصبح آمنًا ومتوافقًا مع إمكانية الوصول ويوفر التعافي عبر `reset()` ورمز `error.digest` فقط.",
          en: "An existing `app/billing/error.tsx` renders `<pre>{error.stack}</pre>` and `<p>{error.message}</p>` directly to users with no recovery path. Refactor it into an accessible, secure error boundary displaying only a safe message, optional `error.digest`, and a `reset()` button.",
        },
        requirements: {
          ar: [
            "ابدأ الملف بـ `\"use client\"`.",
            "أزل عرض `error.stack` و`error.message` نهائيًا من واجهة المستخدم.",
            "اعرض `error.digest` فقط إن وُجد مع وسم `role=\"alert\"` وزر يستدعي `reset()`.",
          ],
          en: [
            "Include `\"use client\"` at the top of the file.",
            "Remove `error.stack` and raw `error.message` from rendered JSX completely.",
            "Display `error.digest` only when present inside a `role=\"alert\"` container with a `reset()` retry button.",
          ],
        },
        hint: {
          ar: "يمكن استخدام `useTransition` أو استدعاء `reset()` مباشرةً مع زر واضح يمكّن المستخدم من إعادة محاولة تصيير المقطع.",
          en: "Invoke `reset()` from a clearly labeled `type=\"button\"` element so users can retry rendering the billing segment safely.",
        },
        solution: {
          language: "tsx",
          code: `// app/billing/error.tsx
"use client";

import { useEffect } from "react";

interface BillingErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function BillingError({ error, reset }: BillingErrorProps) {
  useEffect(() => {
    // أصدر حدثًا مهيكلًا أدنى دون تسريب رموز أو تتبعات خام
    console.error("[BillingBoundary]", { digest: error.digest ?? "none" });
  }, [error.digest]);

  return (
    <section
      role="alert"
      className="mx-auto max-w-lg rounded-xl border border-amber-300 bg-amber-50 p-6 text-amber-950"
    >
      <h2 className="text-lg font-semibold">Billing details temporarily unavailable</h2>
      <p className="mt-2 text-sm">
        We could not load your billing section right now. Please try again in a moment.
      </p>
      {error.digest ? (
        <p className="mt-2 font-mono text-xs text-amber-800">
          Support reference: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-amber-900 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800"
      >
        Retry Billing Section
      </button>
    </section>
  );
}`,
          explanation: {
            ar: "يمنع الحل تسرب تتبعات المكدس أو تفاصيل الدفع/قاعدة البيانات، ويحفظ بقية تخطيط التطبيق شغّالًا مع خيار إعادة المحاولة الفوري.",
            en: "Eliminates stack trace and internal error leakage while keeping the rest of the app shell interactive and offering one-click recovery via `reset()`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تتداخل الـLayouts تلقائيًا عبر شجرة `app/` وتحفظ حالة الواجهة والتنقل أثناء تبدّل المسارات الأبناء.",
      "يلفّ `loading.tsx` الصفحة بـ `<Suspense>` تلقائيًا، بينما يتيح `<Suspense>` اليدوي تدفق الأجزاء البطيئة دون حجب المحتوى السريع.",
      "يجب أن يكون `error.tsx` مكوّن عميل (`\"use client\"`) ويستقبل `error` (مع `digest`) و`reset()` للتعافي المعزول.",
      "لا يلتقط `error.tsx` أخطاء `layout.tsx` الشقيق له؛ استخدم `app/global-error.tsx` لأخطاء التخطيط الجذري مع وسمَي `<html>` و`<body>`.",
      "لا تعرّض أبدًا `error.stack` أو أخطاء قاعدة البيانات للمستخدم؛ اعرض رسالة آمنة مع رمز `error.digest` فقط.",
    ],
    takeawaysEn: [
      "Nested layouts compose down `app/` and preserve mounted state during child route transitions.",
      "`loading.tsx` creates an automatic route-level `<Suspense>` boundary, while manual `<Suspense>` streams slow widgets independently.",
      "`error.tsx` must be a Client Component (`\"use client\"`) receiving `error` (with `digest`) and `reset()` for scoped recovery.",
      "`error.tsx` sits inside its sibling `layout.tsx`; use `app/global-error.tsx` (with `<html>` and `<body>`) for root layout failures.",
      "Never leak `error.stack` or raw DB errors to end users; display a safe fallback with only `error.digest`.",
    ],
    glossary: [
      {
        term: "HTTP Streaming",
        definition: {
          ar: "إرسال أجزاء HTML وRSC Payload تدريجيًا من الخادم إلى المتصفح فور جهوزها بدل انتظار أبطأ استعلام في الصفحة.",
          en: "Progressively sending HTML and RSC Payload chunks from server to browser as each `<Suspense>` boundary resolves.",
        },
      },
      {
        term: "`loading.tsx`",
        definition: {
          ar: "ملف محجوز ينشئ تلقائيًا حدّ `<Suspense>` حول `page.tsx` لعرض هيكل تحميل فوري وقابل للمقاطعة.",
          en: "A reserved file convention that automatically wraps a segment's `page.tsx` in a React `<Suspense>` fallback.",
        },
      },
      {
        term: "`error.tsx`",
        definition: {
          ar: "مكوّن عميل محجوز ينشئ React Error Boundary على مستوى المقطع ويعرض واجهة تعافٍ مع `reset()` و`digest`.",
          en: "A reserved Client Component creating a segment-scoped React Error Boundary with `reset()` recovery and `error.digest`.",
        },
      },
      {
        term: "Error `digest`",
        definition: {
          ar: "بصمة نصية مختصرة يولّدها Next.js تلقائيًا لأخطاء الخادم في الإنتاج لربطها بسجلات الخادم دون كشف الرسالة الأصلية للمستخدم.",
          en: "An opaque hash generated by Next.js for production server errors to correlate user reports with server logs without leaking sensitive messages.",
        },
      },
      {
        term: "`global-error.tsx`",
        definition: {
          ar: "حدّ خطأ جذري (عميل) يلتقط أخطاء `app/layout.tsx` في الإنتاج ويستبدل مستند HTML بالكامل.",
          en: "A root-level Client Component boundary that catches failures in `app/layout.tsx` in production and renders its own `<html>` and `<body>`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// نمط مقطع مرن كامل: Suspense دقيق وحد خطأ آمن
// ملف: app/courses/[slug]/error.tsx
"use client";

import { useEffect } from "react";

interface SegmentErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function SegmentError({ error, reset }: SegmentErrorProps) {
  useEffect(() => {
    // سجّل بصمة ارتباط معتمة فقط؛ وأبقِ التتبعات الكاملة على الخادم
    console.error("[SegmentErrorBoundary]", {
      digest: error.digest ?? "unavailable",
    });
  }, [error.digest]);

  return (
    <section
      role="alert"
      className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-rose-950"
    >
      <h2 className="text-lg font-semibold">
        We hit a snag while loading this section
      </h2>
      <p className="mt-2 text-sm text-rose-800">
        Your navigation and other sections are still available. Try reloading this
        section below.
      </p>
      {error.digest ? (
        <p className="mt-2 font-mono text-xs text-rose-700">
          Reference: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-rose-900 px-4 py-2 text-sm font-medium text-white hover:bg-rose-800"
      >
        Try Again
      </button>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما الذي يفعله Next.js تلقائيًا عند إضافة ملف `loading.tsx` داخل مجلد مسار `app/courses/[slug]/`؟",
        questionEn:
          "What does Next.js automatically do when you add `loading.tsx` inside `app/courses/[slug]/`?",
        optionsAr: [
          "يحوّل كامل المسار إلى صفحة عميل فقط ويعطّل SSR",
          "يلفّ `page.tsx` والأبناء تلقائيًا داخل `<Suspense fallback={<Loading />}>` لتمكين التدفق الفوري والتنقل القابل للمقاطعة",
          "يخزّن نتائج قاعدة البيانات في `localStorage` للمتصفح",
          "يؤخّر إرسال التخطيط الأب `layout.tsx` حتى تنتهي كل الاستعلامات",
        ],
        optionsEn: [
          "It converts the entire route into a client-only SPA and disables SSR",
          "It automatically wraps `page.tsx` and nested children in `<Suspense fallback={<Loading />}>` for instant streaming and interruptible navigation",
          "It caches database query results inside browser `localStorage`",
          "It delays sending the parent `layout.tsx` until all queries finish",
        ],
        answer: 1,
        explanationAr:
          "يعمل `loading.tsx` كحدّ `<Suspense>` تلقائي يتيح إرسال التخطيط وهيكل التحميل فورًا وتدفق محتوى الصفحة عند جهوزه.",
        explanationEn:
          "`loading.tsx` creates an automatic `<Suspense>` boundary so the shell and skeleton stream immediately while the page resolves.",
      },
      {
        questionAr:
          "لماذا يُشترط وضع `\"use client\"` في السطر الأول من ملف `error.tsx`؟",
        questionEn:
          "Why is `\"use client\"` mandatory at the top of `error.tsx`?",
        optionsAr: [
          "لأن ملفات الأخطاء لا تدعم TypeScript على الخادم",
          "لأن React Error Boundaries وزر التعافي التفاعلي `reset()` يتطلبان بيئة مكوّن عميل",
          "لأن `error.tsx` يجب أن يقرأ كلمات مرور المستخدم من `localStorage`",
          "لأن Next.js لا يدعم إرسال HTML من ملفات الأخطاء",
        ],
        optionsEn: [
          "Because error files do not support TypeScript on the server",
          "Because React Error Boundaries and interactive `reset()` recovery require a Client Component boundary",
          "Because `error.tsx` must read user credentials from `localStorage`",
          "Because Next.js cannot render HTML for error files",
        ],
        answer: 1,
        explanationAr:
          "تعتمد حدود أخطاء React على دورة حياة العميل وتحتاج إلى معالج حدث لاستدعاء `reset()` عند رغبة المستخدم في إعادة المحاولة.",
        explanationEn:
          "React Error Boundaries are client-side constructs, and interactive `reset()` handlers require a Client Component.",
      },
      {
        questionAr:
          "إذا رمى التخطيط الجذري `app/layout.tsx` خطأ غير متوقع في الإنتاج، أي ملف يلتقط هذا الخطأ؟",
        questionEn:
          "If the root `app/layout.tsx` throws an unexpected error in production, which file catches it?",
        optionsAr: [
          "`app/error.tsx`",
          "`app/not-found.tsx`",
          "`app/global-error.tsx` (بـ `\"use client\"` ومع وسمَي `<html>` و`<body>`)",
          "`app/loading.tsx`",
        ],
        optionsEn: [
          "`app/error.tsx`",
          "`app/not-found.tsx`",
          "`app/global-error.tsx` (`\"use client\"` defining its own `<html>` and `<body>`)",
          "`app/loading.tsx`",
        ],
        answer: 2,
        explanationAr:
          "يقع `app/error.tsx` داخل `app/layout.tsx` لذا لا يلتقط أخطاءه؛ أما `app/global-error.tsx` فيلتقط أخطاء التخطيط الجذري ويستبدل المستند كاملًا.",
        explanationEn:
          "`app/error.tsx` renders inside `app/layout.tsx` and cannot catch its errors; `app/global-error.tsx` catches root layout failures and must render `<html>` and `<body>`.",
      },
      {
        questionAr:
          "ما الممارسة الأمنية الصحيحة عند عرض معلومات الخطأ للمستخدم داخل `error.tsx` في بيئة الإنتاج؟",
        questionEn:
          "What is the secure practice for displaying error details to users inside `error.tsx` in production?",
        optionsAr: [
          "عرض `error.stack` بالكامل ليتمكن المستخدم من إرساله للدعم الفني",
          "عرض نص استعلام SQL الفاشل لتسهيل التشخيص",
          "عرض رسالة عامة آمنة للمستخدم وإرفاق رمز `error.digest` فقط، مع الاحتفاظ بالتفاصيل المنقّحة في سجلات الخادم",
          "إرسال جميع متغيرات البيئة `process.env` في تقرير الخطأ للعميل",
        ],
        optionsEn: [
          "Rendering the full `error.stack` so users can paste it to support",
          "Showing the failing SQL query string for easier debugging",
          "Displaying a generic user-safe message with only `error.digest`, while keeping scrubbed diagnostic details in server logs",
          "Attaching `process.env` variables to the client error box",
        ],
        answer: 2,
        explanationAr:
          "إخفاء تتبعات المكدس وتفاصيل قاعدة البيانات يمنع تسريب معلومات البنية التحتية، بينما يكفي `error.digest` لربط البلاغ بسجلات الخادم.",
        explanationEn:
          "Redacting stack traces and DB errors prevents information disclosure while `error.digest` safely correlates reports with server-side logs.",
      },
    ],
  },
];
