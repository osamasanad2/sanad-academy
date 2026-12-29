import type { CourseLesson } from "@/data/course-types";

export const reactUnit4Part1: CourseLesson[] = [
  {
    slug: "react-router-data-apis",
    titleAr:
      "React Router بعمق: المسارات المتداخلة وLoaders وActions والمسارات المحمية",
    titleEn:
      "React Router in depth: nested routes, loaders, actions & protected routes",
    summaryAr:
      "وضع البيانات (Data mode) في React Router: شجرة مسارات متداخلة مع `<Outlet />`، جلب البيانات قبل التصيير عبر `loader`، تنفيذ التعديلات عبر `action` و`<Form>`، حماية المسارات بإعادة التوجيه من الـloader، ومعالجة الأخطاء عبر `errorElement` — مع التمييز الصادق بين حماية الواجهة وحماية الخادم.",
    summaryEn:
      "React Router data mode: nested route trees with `<Outlet />`, fetching before render with loaders, mutations with actions and `<Form>`, protected routes via loader redirects, and error handling with `errorElement` — plus the honest line between UI gating and server authorization.",
    duration: "95 دقيقة",
    source: "https://reactrouter.com/start/data/route-object",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام وحدات React الثلاث: المكوّنات، Hooks، ودرس التوجيه وجلب البيانات.",
      "فهم `fetch` والوعود (Promises) ونماذج HTML الأساسية.",
    ],
    prerequisitesEn: [
      "React Units 1–3: components, hooks, and the routing & data-fetching lesson.",
      "Basic `fetch`, Promises, and HTML forms.",
    ],
    objectivesAr: [
      "بناء شجرة مسارات متداخلة (Nested Routes) بتخطيط مشترك و`<Outlet />` ومسار فهرس (Index Route).",
      "جلب بيانات الصفحة في `loader` قبل التصيير وقراءتها بـ`useLoaderData` بدل شلال `useEffect`.",
      "تنفيذ تعديل (Mutation) عبر `action` ونموذج `<Form>` مع إعادة تحقق تلقائية من الـloaders.",
      "حماية مسارات كاملة بإعادة توجيه من loader أب، وفهم أن هذه حماية تجربة لا أمان خادم.",
      "اختيار وضع التوجيه المناسب (تصريحي/بيانات/إطار) وقراءة `params` ومعاملات البحث بأمان.",
    ],
    objectivesEn: [
      "Build a nested route tree with a shared layout, `<Outlet />`, and an index route.",
      "Fetch page data in a `loader` before render and read it with `useLoaderData` instead of an effect waterfall.",
      "Run a mutation through an `action` and `<Form>` with automatic loader revalidation.",
      "Protect whole route subtrees with a parent-loader redirect, knowing it gates UX, not server security.",
      "Choose the right router mode (declarative/data/framework) and read params and search params safely.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — صفحتان وتخطيط واحد",
          en: "Start here: an easy example first — two pages, one layout",
        },
        paragraphs: {
          ar: [
            'التوجيه (Routing) يعني: عندما يتغير عنوان URL، اعرض مكوّنًا مختلفًا دون إعادة تحميل الصفحة. أبسط صورة: تخطيط (Layout) فيه شريط علوي ثابت، وتحته مكان فارغ اسمه `<Outlet />` تظهر فيه الصفحة الحالية. جرّب المثال ثم غيّر قيمة `path` الثانية إلى `"lessons"` ولاحظ أن الرابط يجب أن يتغير معها.',
          ],
          en: [
            'Routing means: when the URL changes, show a different component without reloading the page. The simplest shape is a layout with a fixed header and an `<Outlet />` slot where the current page appears. Try it, then change the second `path` to `"lessons"` and notice the link must change with it.',
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { createBrowserRouter, Link, Outlet, RouterProvider } from "react-router";\n\nfunction Layout() {\n  return (\n    <div>\n      <nav><Link to="/">الرئيسية</Link> | <Link to="/about">من نحن</Link></nav>\n      <Outlet />\n    </div>\n  );\n}\n\nconst router = createBrowserRouter([\n  {\n    path: "/",\n    element: <Layout />,\n    children: [\n      { index: true, element: <h1>مرحبًا بك في سند</h1> },\n      { path: "about", element: <h1>من نحن</h1> },\n    ],\n  },\n]);\n\nexport default function App() {\n  return <RouterProvider router={router} />;\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) الاستيراد يجلب أدوات التوجيه من حزمة `react-router` الحالية. (2) `Layout` مكوّن عادي يعرض شريط تنقل. (3) `<Link to="/about">` رابط لا يعيد تحميل الصفحة بل يغيّر URL فقط. (4) `<Outlet />` هو المكان الذي سيظهر فيه مكوّن الصفحة المطابقة. (5) `createBrowserRouter([...])` يعرّف شجرة المسارات كبيانات. (6) المسار الأب `path: "/"` عنصره التخطيط، وأبناؤه `children` صفحات تظهر داخل الـOutlet. (7) `index: true` تعني الصفحة الافتراضية عند `/` بالضبط. (8) `path: "about"` نسبي، فيصبح العنوان الكامل `/about`. (9) `<RouterProvider router={router} />` يشغّل كل شيء.',
            en: 'Line by line: (1) import the routing tools from the current `react-router` package. (2) `Layout` is a plain component with a nav bar. (3) `<Link to="/about">` changes the URL without a page reload. (4) `<Outlet />` is where the matched page renders. (5) `createBrowserRouter([...])` defines the route tree as data. (6) The parent route `/` renders the layout; its `children` render inside the Outlet. (7) `index: true` is the default page at exactly `/`. (8) `path: "about"` is relative, giving `/about`. (9) `<RouterProvider>` runs it all.',
          },
          expectedOutput:
            "عند فتح / يظهر شريط التنقل وتحته «مرحبًا بك في سند»، وعند النقر على «من نحن» يتغير العنوان إلى /about ويظهر «من نحن» دون إعادة تحميل الصفحة.",
        },
      },
      {
        title: {
          ar: "من الداخل: لماذا يعمل وضع البيانات قبل التصيير؟",
          en: "Inside: why data mode runs before render",
        },
        paragraphs: {
          ar: [
            "في الوضع التصريحي (`<BrowserRouter>` + `<Routes>`) يطابق الموجّه العنوان ثم يصيّر المكوّن، وبعدها فقط يبدأ المكوّن جلب بياناته في `useEffect` — فيرى المستخدم هيكلًا فارغًا ثم وميض تحميل، وتتكرر المشكلة في كل مكوّن متداخل (شلال). في وضع البيانات (Data mode، منذ 6.4) شجرة المسارات بيانات يعرفها الموجّه مسبقًا، فيستطيع تشغيل `loader` كل مسار مطابق **بالتوازي قبل التصيير**، وإلغاء التنقل القديم إذا بدأ تنقل أحدث، ثم تصيير الصفحة وبياناتها جاهزة. هذا هو الفرق الجوهري: البيانات جزء من تعريف المسار لا أثر جانبي داخل المكوّن.",
            "ثلاثة أوضاع اليوم: تصريحي (مطابقة وروابط فقط)، بيانات (`createBrowserRouter` + loaders/actions وأخطاء)، وإطار (Framework mode: ملفات مسارات وبناء Vite وتصيير خادم اختياري وأنواع مولّدة). ما تتعلمه في وضع البيانات ينتقل كما هو إلى وضع الإطار، لذلك ندرّسه هنا.",
          ],
          en: [
            "In declarative mode (`<BrowserRouter>` + `<Routes>`) the router matches, renders, and only then does the component fetch in `useEffect` — empty shell, loading flash, repeated per nested component (a waterfall). In data mode (since 6.4) the route tree is data the router knows upfront, so it runs every matched route's `loader` **in parallel before render**, cancels a superseded navigation, then renders with data ready. Data is part of the route definition, not a side effect inside the component.",
            "Three modes today: declarative (matching and links only), data (`createBrowserRouter` + loaders/actions/errors), and framework (route files, Vite build, optional SSR, generated types). Data-mode skills transfer unchanged to framework mode, which is why we teach them here.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { createBrowserRouter, Outlet, redirect, RouterProvider, useLoaderData } from "react-router";\n\ntype Course = { id: string; title: string };\n\nasync function courseLoader({ params }: { params: { courseId?: string } }): Promise<Course> {\n  const res = await fetch(`/api/courses/${params.courseId}`);\n  if (res.status === 404) throw new Response("غير موجود", { status: 404 });\n  if (!res.ok) throw new Response("خطأ في الخادم", { status: res.status });\n  return (await res.json()) as Course;\n}\n\nfunction CoursePage() {\n  const course = useLoaderData() as Course;\n  return <h1>{course.title}</h1>;\n}\n\nasync function requireUser({ request }: { request: Request }) {\n  const res = await fetch("/api/me", { credentials: "include" });\n  if (!res.ok) {\n    const from = new URL(request.url).pathname;\n    throw redirect(`/login?from=${encodeURIComponent(from)}`);\n  }\n  return null;\n}\n\nconst router = createBrowserRouter([\n  {\n    path: "/",\n    element: <Outlet />,\n    errorElement: <p>حدث خطأ. حاول مجددًا.</p>,\n    children: [\n      { path: "login", element: <h1>تسجيل الدخول</h1> },\n      {\n        loader: requireUser,\n        children: [\n          { path: "courses/:courseId", element: <CoursePage />, loader: courseLoader },\n        ],\n      },\n    ],\n  },\n]);\n\nexport default function App() {\n  return <RouterProvider router={router} />;\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `courseLoader` دالة عادية خارج المكوّن تستقبل `params` من URL. (2) تجلب البيانات؛ عند 404 أو خطأ **ترمي** `Response` فيلتقطه أقرب `errorElement`. (3) `useLoaderData` داخل الصفحة يقرأ ما أعاده الـloader، فالبيانات جاهزة في أول تصيير. (4) `requireUser` loader أب بلا `path`: يفحص الجلسة، وإن غابت يرمي `redirect` إلى تسجيل الدخول مع حفظ الوجهة الأصلية في `from`. (5) كل أبناء هذا المسار محميون دفعة واحدة لأن loader الأب يعمل قبل أي ابن. (6) `:courseId` مقطع ديناميكي يصل إلى الـloader في `params.courseId`.",
            en: "Line by line: (1) `courseLoader` is a plain function outside the component receiving URL `params`. (2) It fetches; on 404 or failure it **throws** a `Response`, caught by the nearest `errorElement`. (3) `useLoaderData` reads the loader's return value — data is ready on first render. (4) `requireUser` is a pathless parent loader: it checks the session and throws a `redirect` to login, preserving the original destination in `from`. (5) Every child is protected at once because the parent loader runs first. (6) `:courseId` is a dynamic segment delivered as `params.courseId`.",
          },
          expectedOutput:
            "زائر بلا جلسة يفتح /courses/react فيُحوَّل فورًا إلى /login?from=%2Fcourses%2Freact دون وميض صفحة الكورس؛ ومستخدم مسجّل يرى عنوان الكورس مباشرة، وكورس غير موجود يعرض رسالة الخطأ.",
        },
      },
      {
        title: {
          ar: "Actions: التعديلات بنموذج ويب حقيقي",
          en: "Actions: mutations as real web forms",
        },
        paragraphs: {
          ar: [
            'الـ`action` هو توأم الـloader للكتابة: دالة تستقبل `request` وفيها `formData` عند إرسال `<Form method="post">` من React Router. بعد نجاح الـaction يعيد الموجّه تشغيل loaders الصفحة تلقائيًا (Revalidation) فتتحدث القوائم دون أن تدير كاشًا يدويًا. وللتعديلات دون تنقل (زر إعجاب داخل قائمة) استخدم `useFetcher` الذي يرسل إلى action دون تغيير URL. تذكّر الفرق عن React 19 Actions: تلك دوال داخل المكوّنات/الخادم، أما هنا فالتعديل مرتبط بالمسار نفسه.',
          ],
          en: [
            "An `action` is the loader's write-side twin: it receives the `request` with `formData` when a React Router `<Form method=\"post\">` submits. After it succeeds, the router revalidates the page's loaders automatically, so lists refresh with no manual cache work. For no-navigation mutations (a like button in a list) use `useFetcher`, which posts to an action without changing the URL. Note the difference from React 19 Actions: those live in components/server functions; here the mutation belongs to the route.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { Form, redirect, useNavigation } from "react-router";\n\nasync function renameAction({ request, params }: { request: Request; params: { courseId?: string } }) {\n  const form = await request.formData();\n  const title = String(form.get("title") ?? "").trim();\n  if (!title) return { error: "العنوان مطلوب" };\n  const res = await fetch(`/api/courses/${params.courseId}`, {\n    method: "PATCH",\n    headers: { "Content-Type": "application/json" },\n    credentials: "include",\n    body: JSON.stringify({ title }),\n  });\n  if (!res.ok) return { error: "تعذّر الحفظ، حاول مجددًا" };\n  return redirect(`/courses/${params.courseId}`);\n}\n\nfunction RenameForm() {\n  const navigation = useNavigation();\n  const busy = navigation.state === "submitting";\n  return (\n    <Form method="post">\n      <label>العنوان الجديد <input name="title" required /></label>\n      <button type="submit" disabled={busy}>{busy ? "جارٍ الحفظ..." : "حفظ"}</button>\n    </Form>\n  );\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `renameAction` يقرأ `formData` من الطلب كما يفعل خادم ويب تقليدي. (2) التحقق الأولي يعيد كائن خطأ بدل الرمي، لأن خطأ إدخال متوقّع يعرض في النموذج لا في صفحة خطأ. (3) طلب PATCH مع `credentials: "include"` لإرسال كوكيز الجلسة. (4) النجاح يعيد `redirect`، والفشل يعيد رسالة. (5) `<Form method="post">` من الموجّه لا `<form>` العادية، وإلا تجاوز الإرسالُ الـaction. (6) `useNavigation` يعطي حالة الإرسال لتعطيل الزر ومنع الإرسال المزدوج.',
            en: 'Line by line: (1) `renameAction` reads `formData` from the request like a classic web server. (2) Validation returns an error object instead of throwing — expected input errors belong in the form, not an error page. (3) The PATCH sends session cookies via `credentials: "include"`. (4) Success returns a `redirect`; failure returns a message. (5) Use the router\'s `<Form method="post">`, not a plain `<form>`, or the submission bypasses the action. (6) `useNavigation` exposes submitting state to disable the button and prevent double submits.',
          },
          expectedOutput:
            "إرسال عنوان فارغ يعيد خطأ «العنوان مطلوب» داخل الصفحة؛ وإرسال عنوان صحيح يحفظ ثم ينتقل لصفحة الكورس بالعنوان الجديد، والزر معطّل أثناء الحفظ.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي وضع توجيه وأي أداة بيانات؟",
            en: "Decision table: which router mode and data tool?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choose", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صفحات ثابتة وروابط فقط",
                "الوضع التصريحي",
                "أبسط إعداد، بلا loaders",
              ],
              cellsEn: [
                "Static pages and links only",
                "Declarative mode",
                "Simplest setup, no loaders",
              ],
            },
            {
              cellsAr: [
                "بيانات لكل صفحة + حماية + نماذج",
                "وضع البيانات (هذا الدرس)",
                "loaders/actions قبل التصيير وبالتوازي",
              ],
              cellsEn: [
                "Per-page data + guards + forms",
                "Data mode (this lesson)",
                "Loaders/actions before render, in parallel",
              ],
            },
            {
              cellsAr: [
                "SSR/SEO وأنواع مسارات مولّدة",
                "وضع الإطار أو Next.js",
                "بناء كامل وتصيير خادم",
              ],
              cellsEn: [
                "SSR/SEO and generated route types",
                "Framework mode or Next.js",
                "Full build with server rendering",
              ],
            },
            {
              cellsAr: [
                "بيانات تتحدث كثيرًا داخل الصفحة",
                "TanStack Query (الدرس التالي)",
                "كاش وإبطال وإعادة جلب دقيقة",
              ],
              cellsEn: [
                "Frequently refreshing in-page data",
                "TanStack Query (next lesson)",
                "Fine-grained cache, invalidation, refetch",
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
          ar: "اعتبار المسار المحمي في الواجهة أمانًا حقيقيًا",
          en: "Treating a protected route as real security",
        },
        body: {
          ar: "إخفاء صفحة أو إعادة التوجيه منها لا يمنع أحدًا من استدعاء API مباشرة. كل endpoint يجب أن يتحقق من الجلسة والصلاحية على الخادم؛ حماية المسار تجربة استخدام فقط.",
          en: "Hiding a page or redirecting away from it stops nobody from calling the API directly. Every endpoint must check session and permission on the server; route guards are UX only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعريف شجرة المسارات داخل مكوّن",
          en: "Defining the route tree inside a component",
        },
        body: {
          ar: "إنشاء `createBrowserRouter` داخل `App` يعيد بناء الموجّه مع كل تصيير ويفقد حالة التنقل. عرّفه مرة واحدة على مستوى الوحدة (Module scope).",
          en: "Creating `createBrowserRouter` inside `App` rebuilds the router on every render and loses navigation state. Define it once at module scope.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `<form>` عادية وتوقّع عمل الـaction",
          en: "Using a plain `<form>` and expecting the action to run",
        },
        body: {
          ar: "النموذج العادي يرسل طلبًا كاملًا للمتصفح ويتجاوز الموجّه. استخدم `<Form>` من React Router، أو `useFetcher` للإرسال دون تنقل.",
          en: "A plain form makes a full browser request and bypasses the router. Use React Router's `<Form>`, or `useFetcher` to submit without navigating.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صفحة درس بـloader وخطأ 404",
          en: "Exercise 1: a lesson page with loader and 404",
        },
        prompt: {
          ar: "ابنِ مسار `lessons/:lessonId` يجلب الدرس من `/api/lessons/:id` في loader، ويعرض عنوانه، ويرمي Response بحالة 404 عند غيابه ليلتقطه `errorElement` في الأب.",
          en: "Build a `lessons/:lessonId` route that fetches from `/api/lessons/:id` in a loader, renders the title, and throws a 404 Response when missing so the parent `errorElement` catches it.",
        },
        requirements: {
          ar: [
            "loader خارج المكوّن",
            "قراءة البيانات بـuseLoaderData",
            "errorElement في المسار الأب",
          ],
          en: [
            "Loader outside the component",
            "Read data with useLoaderData",
            "errorElement on the parent route",
          ],
        },
        hint: {
          ar: "ابدأ من مثال الكورس في الدرس وغيّر الأسماء فقط، ثم اختبر معرفًا غير موجود.",
          en: "Start from the course example in the lesson, rename, then test a missing id.",
        },
        solution: {
          language: "tsx",
          code: 'import { createBrowserRouter, Outlet, RouterProvider, useLoaderData } from "react-router";\n\ntype Lesson = { id: string; title: string };\n\nasync function lessonLoader({ params }: { params: { lessonId?: string } }): Promise<Lesson> {\n  const res = await fetch(`/api/lessons/${params.lessonId}`);\n  if (res.status === 404) throw new Response("الدرس غير موجود", { status: 404 });\n  if (!res.ok) throw new Response("خطأ في الخادم", { status: res.status });\n  return (await res.json()) as Lesson;\n}\n\nfunction LessonPage() {\n  const lesson = useLoaderData() as Lesson;\n  return <h1>{lesson.title}</h1>;\n}\n\nconst router = createBrowserRouter([\n  {\n    path: "/",\n    element: <Outlet />,\n    errorElement: <p>تعذّر عرض الدرس.</p>,\n    children: [{ path: "lessons/:lessonId", element: <LessonPage />, loader: lessonLoader }],\n  },\n]);\n\nexport default function App() {\n  return <RouterProvider router={router} />;\n}',
          explanation: {
            ar: "الـloader يجلب قبل التصيير ويرمي عند الفشل، والصفحة تقرأ نتيجة جاهزة، والأب يعرض الخطأ دون أن تنهار بقية الواجهة.",
            en: "The loader fetches before render and throws on failure, the page reads ready data, and the parent shows the error without crashing the rest of the UI.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حماية قسم كامل بـloader أب",
          en: "Exercise 2: protect a whole section with a parent loader",
        },
        prompt: {
          ar: "احمِ مسارَي `dashboard` و`settings` دفعة واحدة بمسار أب بلا path يفحص `/api/me` ويحوّل إلى `/login` مع حفظ الوجهة، دون تكرار الفحص في كل صفحة.",
          en: "Protect `dashboard` and `settings` at once with a pathless parent route that checks `/api/me` and redirects to `/login` preserving the destination, without repeating the check per page.",
        },
        hint: {
          ar: "المسار بلا `path` لا يضيف مقطعًا إلى URL لكن loaderه يعمل قبل أبنائه.",
          en: "A pathless route adds no URL segment, but its loader still runs before its children.",
        },
        solution: {
          language: "tsx",
          code: 'import { Outlet, redirect } from "react-router";\n\nasync function requireUser({ request }: { request: Request }) {\n  const res = await fetch("/api/me", { credentials: "include" });\n  if (!res.ok) {\n    const from = new URL(request.url).pathname;\n    throw redirect(`/login?from=${encodeURIComponent(from)}`);\n  }\n  return null;\n}\n\n// داخل شجرة المسارات:\nconst protectedBranch = {\n  loader: requireUser,\n  element: <Outlet />,\n  children: [\n    { path: "dashboard", element: <h1>لوحة التحكم</h1> },\n    { path: "settings", element: <h1>الإعدادات</h1> },\n  ],\n};',
          explanation: {
            ar: "فحص واحد في الأب يحمي الفرع كله، والوجهة الأصلية محفوظة للعودة بعد تسجيل الدخول. يبقى التحقق الحقيقي على الخادم في كل API.",
            en: "One check in the parent protects the whole branch, and the original destination is preserved for after login. Real enforcement still lives on the server in every API.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وضع البيانات يجعل البيانات جزءًا من تعريف المسار: loaders بالتوازي قبل التصيير، لا شلال useEffect.",
      "التخطيط المشترك + `<Outlet />` + مسار فهرس هو هيكل أي تطبيق متعدد الصفحات.",
      "الـaction مع `<Form>` يعالج التعديلات ويعيد التحقق من الـloaders تلقائيًا.",
      "حماية المسار تجربة استخدام؛ الأمان الحقيقي تحقق خادم في كل endpoint.",
    ],
    takeawaysEn: [
      "Data mode makes data part of the route definition: parallel loaders before render, no effect waterfall.",
      "Shared layout + `<Outlet />` + index route is the skeleton of any multi-page app.",
      "Actions with `<Form>` handle mutations and revalidate loaders automatically.",
      "Route guards are UX; real security is server checks on every endpoint.",
    ],
    glossary: [
      {
        term: "Loader",
        definition: {
          ar: "دالة مرتبطة بمسار تجلب بياناته قبل تصيير مكوّنه، وتعمل بالتوازي مع loaders المسارات المطابقة الأخرى.",
          en: "A function bound to a route that fetches its data before the component renders, in parallel with other matched loaders.",
        },
      },
      {
        term: "Nested Routes",
        definition: {
          ar: "مسارات أبناء تظهر داخل تخطيط أب عبر `<Outlet />`، فيبقى التخطيط ثابتًا ويتغير المحتوى فقط.",
          en: "Child routes rendered inside a parent layout via `<Outlet />`, so the layout stays mounted while content changes.",
        },
      },
      {
        term: "Revalidation",
        definition: {
          ar: "إعادة تشغيل loaders الصفحة بعد action ناجح لتحديث البيانات المعروضة تلقائيًا.",
          en: "Re-running a page's loaders after a successful action so displayed data refreshes automatically.",
        },
      },
    ],
    code: 'import { createBrowserRouter, Form, Link, Outlet, redirect, RouterProvider, useLoaderData, useNavigation } from "react-router";\n\ntype Course = { id: string; title: string };\n\nasync function coursesLoader(): Promise<Course[]> {\n  const res = await fetch("/api/courses");\n  if (!res.ok) throw new Response("تعذّر تحميل الكورسات", { status: res.status });\n  return (await res.json()) as Course[];\n}\n\nasync function addCourseAction({ request }: { request: Request }) {\n  const form = await request.formData();\n  const title = String(form.get("title") ?? "").trim();\n  if (!title) return { error: "العنوان مطلوب" };\n  const res = await fetch("/api/courses", {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    credentials: "include",\n    body: JSON.stringify({ title }),\n  });\n  if (!res.ok) return { error: "تعذّر الإضافة" };\n  return redirect("/courses");\n}\n\nfunction Layout() {\n  return (\n    <div>\n      <nav><Link to="/courses">الكورسات</Link></nav>\n      <Outlet />\n    </div>\n  );\n}\n\nfunction CoursesPage() {\n  const courses = useLoaderData() as Course[];\n  const navigation = useNavigation();\n  return (\n    <main>\n      <ul>{courses.map((c) => <li key={c.id}>{c.title}</li>)}</ul>\n      <Form method="post">\n        <input name="title" required aria-label="عنوان الكورس" />\n        <button type="submit" disabled={navigation.state === "submitting"}>إضافة</button>\n      </Form>\n    </main>\n  );\n}\n\nconst router = createBrowserRouter([\n  {\n    path: "/",\n    element: <Layout />,\n    errorElement: <p>حدث خطأ غير متوقع.</p>,\n    children: [\n      { path: "courses", element: <CoursesPage />, loader: coursesLoader, action: addCourseAction },\n    ],\n  },\n]);\n\nexport default function App() {\n  return <RouterProvider router={router} />;\n}',
    quiz: [
      {
        questionAr: "ما الميزة الجوهرية لـloader على الجلب داخل useEffect؟",
        questionEn:
          "What is the core advantage of a loader over fetching in useEffect?",
        optionsAr: [
          "أنه أسرع دائمًا مهما كان الخادم",
          "أنه يعمل قبل التصيير وبالتوازي مع بقية المسارات المطابقة، فلا شلال ولا وميض فارغ",
          "أنه يلغي الحاجة إلى API",
          "أنه يعمل دون اتصال بالشبكة",
        ],
        optionsEn: [
          "It is always faster regardless of the server",
          "It runs before render, in parallel with other matched routes — no waterfall, no empty flash",
          "It removes the need for an API",
          "It works offline",
        ],
        answer: 1,
        explanationAr:
          "شجرة المسارات بيانات معروفة مسبقًا، فيبدأ الجلب قبل التصيير لا بعده.",
        explanationEn:
          "The route tree is known upfront, so fetching starts before render, not after it.",
      },
      {
        questionAr:
          "صفحة محمية تظهر لحظة ثم تتحول إلى تسجيل الدخول. ما الإصلاح الأفضل في وضع البيانات؟",
        questionEn:
          "A protected page flashes before redirecting to login. Best fix in data mode?",
        optionsAr: [
          "إخفاء الصفحة بـCSS حتى يكتمل الفحص",
          "تأخير التحويل ثانية كاملة",
          "فحص الجلسة في loader أب يرمي redirect قبل تصيير أي ابن",
          "حذف صفحة تسجيل الدخول",
        ],
        optionsEn: [
          "Hide the page with CSS until the check finishes",
          "Delay the redirect by a full second",
          "Check the session in a parent loader that throws redirect before any child renders",
          "Remove the login page",
        ],
        answer: 2,
        explanationAr:
          "loader الأب يعمل قبل التصيير، فلا تظهر الصفحة المحمية أصلًا لغير المسجّل.",
        explanationEn:
          "The parent loader runs before render, so the protected page never appears to signed-out users.",
      },
      {
        questionAr:
          "بعد نجاح action إضافة كورس، لماذا تتحدث القائمة دون كود إضافي؟",
        questionEn:
          "After a successful add-course action, why does the list refresh with no extra code?",
        optionsAr: [
          "لأن الموجّه يعيد التحقق (revalidation) من loaders الصفحة تلقائيًا",
          "لأن المتصفح يعيد تحميل الصفحة كاملة",
          "لأن React يعيد تشغيل كل useEffect",
          "لأن الخادم يدفع تحديثًا عبر WebSocket",
        ],
        optionsEn: [
          "Because the router automatically revalidates the page's loaders",
          "Because the browser reloads the whole page",
          "Because React re-runs every useEffect",
          "Because the server pushes a WebSocket update",
        ],
        answer: 0,
        explanationAr: "إعادة التحقق بعد الـaction سلوك مدمج في وضع البيانات.",
        explanationEn: "Post-action revalidation is built into data mode.",
      },
      {
        questionAr:
          "مستخدم غير مسجّل استدعى API الحذف مباشرة من أداة خارجية. ما الذي يحمي البيانات فعلًا؟",
        questionEn:
          "A signed-out user calls the delete API directly from an external tool. What actually protects the data?",
        optionsAr: [
          "المسار المحمي في React Router",
          "إخفاء زر الحذف في الواجهة",
          "اسم المسار غير المتوقع",
          "تحقق الخادم من الجلسة والصلاحية داخل endpoint نفسه",
        ],
        optionsEn: [
          "The protected route in React Router",
          "Hiding the delete button in the UI",
          "An unpredictable route name",
          "Server-side session and permission checks inside the endpoint itself",
        ],
        answer: 3,
        explanationAr: "حماية الواجهة تجربة استخدام؛ الأمان قرار خادم دائمًا.",
        explanationEn: "UI gating is UX; security is always a server decision.",
      },
    ],
  },
  {
    slug: "tanstack-query-server-state",
    titleAr: "TanStack Query: حالة الخادم ككاش ذكي (استعلامات وتعديلات وإبطال)",
    titleEn:
      "TanStack Query: server state as a smart cache (queries, mutations, invalidation)",
    summaryAr:
      "لماذا بيانات الخادم ليست حالة واجهة: `QueryClient` ومفاتيح الاستعلام (Query Keys)، حالات `isPending/isError/data`، زمن القدم (staleTime) وإعادة الجلب، التعديلات بـ`useMutation` مع إبطال الكاش (Invalidation) والتحديث المتفائل، ومتى تختارها مقابل loaders أو Server Components.",
    summaryEn:
      "Why server data is not UI state: `QueryClient` and query keys, `isPending/isError/data`, staleTime and refetching, mutations with cache invalidation and optimistic updates, and when to choose it over loaders or Server Components.",
    duration: "95 دقيقة",
    source: "https://tanstack.com/query/latest/docs/framework/react/overview",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "درس React Router بعمق في هذه الوحدة، وفهم `fetch` ومعالجة الأخطاء.",
      "التمييز بين حالة الواجهة وحالة الخادم من درس معمارية الحالة.",
    ],
    prerequisitesEn: [
      "The React Router lesson in this unit, plus `fetch` and error handling.",
      "The UI-state vs server-state distinction from the state architecture lesson.",
    ],
    objectivesAr: [
      "شرح لماذا تحتاج بيانات الخادم كاشًا بعمر وإبطال لا نسخًا في `useState`/Context.",
      "إعداد `QueryClientProvider` وكتابة `useQuery` بمفتاح استعلام يصف البيانات بدقة.",
      "ضبط `staleTime` وفهم إعادة الجلب عند التركيز/إعادة الاتصال دون إزعاج المستخدم.",
      "تنفيذ تعديل بـ`useMutation` وإبطال الاستعلامات المتأثرة وتحديث متفائل مع تراجع عند الفشل.",
      "الاختيار بين TanStack Query وloaders وServer Components بحسب شكل البيانات وتفاعلها.",
    ],
    objectivesEn: [
      "Explain why server data needs a cache with lifetime and invalidation, not copies in `useState`/Context.",
      "Set up `QueryClientProvider` and write `useQuery` with a query key that precisely describes the data.",
      "Tune `staleTime` and understand refetch on focus/reconnect without annoying users.",
      "Run a mutation with `useMutation`, invalidate affected queries, and update optimistically with rollback.",
      "Choose between TanStack Query, loaders, and Server Components by data shape and interactivity.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قائمة كورسات بثلاث حالات",
          en: "Start here: an easy example first — a course list with three states",
        },
        paragraphs: {
          ar: [
            "أي جلب بيانات له ثلاث لحظات: جارٍ التحميل، فشل، نجح. المثال التالي يعرضها كلها بسطور قليلة. ثبّت الحزمة أولًا بـ`npm install @tanstack/react-query`، وغيّر رابط API إلى رابط خاطئ لترى حالة الخطأ بنفسك.",
          ],
          en: [
            "Every fetch has three moments: loading, failed, succeeded. This example shows all three in a few lines. Install first with `npm install @tanstack/react-query`, then break the API URL to see the error state yourself.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";\n\ntype Course = { id: string; title: string };\n\nasync function fetchCourses(): Promise<Course[]> {\n  const res = await fetch("/api/courses");\n  if (!res.ok) throw new Error("تعذّر تحميل الكورسات");\n  return (await res.json()) as Course[];\n}\n\nfunction CourseList() {\n  const { data, isPending, isError, error } = useQuery({\n    queryKey: ["courses"],\n    queryFn: fetchCourses,\n  });\n  if (isPending) return <p>جارٍ التحميل...</p>;\n  if (isError) return <p role="alert">{error.message}</p>;\n  return (\n    <ul>\n      {data.map((course) => (\n        <li key={course.id}>{course.title}</li>\n      ))}\n    </ul>\n  );\n}\n\nconst queryClient = new QueryClient();\n\nexport default function App() {\n  return (\n    <QueryClientProvider client={queryClient}>\n      <CourseList />\n    </QueryClientProvider>\n  );\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `fetchCourses` دالة جلب عادية ترمي عند الفشل — الرمي هنا هو إشارة الخطأ التي تفهمها المكتبة. (2) `useQuery` يربط مفتاحًا `queryKey: ["courses"]` يعرّف هذه البيانات في الكاش بدالة الجلب `queryFn`. (3) `isPending` تعني لا بيانات بعد ولا خطأ: اعرض تحميلًا. (4) `isError` مع `error.message` لعرض الفشل بوضوح. (5) عند النجاح `data` مصفوفة جاهزة للعرض. (6) `QueryClient` هو الكاش نفسه، ويُنشأ مرة واحدة خارج المكوّنات. (7) `QueryClientProvider` يوصله بكل الشجرة.',
            en: 'Line by line: (1) `fetchCourses` is a plain fetcher that throws on failure — throwing is the error signal the library understands. (2) `useQuery` binds a `queryKey: ["courses"]` identifying this data in the cache to its `queryFn`. (3) `isPending` means no data and no error yet: show loading. (4) `isError` plus `error.message` surfaces failure. (5) On success `data` is ready to render. (6) `QueryClient` is the cache itself, created once outside components. (7) `QueryClientProvider` connects it to the whole tree.',
          },
          expectedOutput:
            "يظهر «جارٍ التحميل...» لحظة، ثم قائمة عناوين الكورسات؛ وإذا فشل الطلب تظهر رسالة «تعذّر تحميل الكورسات» بدل قائمة فارغة صامتة.",
        },
      },
      {
        title: {
          ar: "من الداخل: الكاش ومفتاح الاستعلام وزمن القدم",
          en: "Inside: the cache, query keys, and stale time",
        },
        paragraphs: {
          ar: [
            'المفتاح هو هوية البيانات: `["courses"]` للقائمة، و`["course", id]` لتفاصيل كورس، و`["courses", { level }]` لقائمة مفلترة. كل مكوّن يطلب المفتاح نفسه يشارك النتيجة نفسها وطلب شبكة واحدًا (إزالة تكرار Deduplication)، بدل أن يجلب كل مكوّن نسخته. البيانات بعد جلبها تُعدّ «قديمة» (Stale) فورًا افتراضيًا (`staleTime: 0`)، فتعيد المكتبة جلبها في الخلفية عند إعادة تركيب المكوّن أو عودة التركيز للنافذة أو عودة الاتصال — مع إبقاء البيانات القديمة على الشاشة أثناء ذلك، فلا وميض. ارفع `staleTime` للبيانات شبه الثابتة (قائمة كورسات: دقائق) واتركه صفرًا للبيانات الحية (إشعارات). ولاحظ الفرق بين `isPending` (لا بيانات أصلًا) و`isFetching` (جلب جارٍ ولو مع بيانات قديمة معروضة): الثاني مناسب لمؤشر تحديث صغير لا لشاشة تحميل كاملة.',
          ],
          en: [
            'The key is the data\'s identity: `["courses"]` for the list, `["course", id]` for details, `["courses", { level }]` for a filtered list. Every component asking for the same key shares one result and one network request (deduplication) instead of fetching its own copy. Fetched data is stale immediately by default (`staleTime: 0`), so the library refetches in the background on remount, window refocus, or reconnect — keeping old data on screen meanwhile, so no flash. Raise `staleTime` for near-static data (a course catalog: minutes), keep zero for live data (notifications). Note `isPending` (no data at all) vs `isFetching` (a fetch is running, possibly with old data shown): the latter fits a small refresh indicator, not a full loading screen.',
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { useQuery } from "@tanstack/react-query";\n\ntype Course = { id: string; title: string; level: string };\n\nfunction CourseDetails({ courseId }: { courseId: string }) {\n  const { data, isPending, isFetching } = useQuery({\n    queryKey: ["course", courseId],\n    queryFn: async ({ signal }) => {\n      const res = await fetch(`/api/courses/${courseId}`, { signal });\n      if (!res.ok) throw new Error("تعذّر تحميل الكورس");\n      return (await res.json()) as Course;\n    },\n    staleTime: 60_000,\n  });\n  if (isPending) return <p>جارٍ التحميل...</p>;\n  return (\n    <article>\n      <h1>{data?.title}</h1>\n      {isFetching ? <small>يُحدَّث الآن...</small> : null}\n    </article>\n  );\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) المفتاح `["course", courseId]` يجعل كل كورس مدخل كاش مستقلًا، فتغيير المعرف يجلب بيانات جديدة تلقائيًا. (2) `signal` إشارة إلغاء تمررها المكتبة إلى `fetch` فتُلغى الطلبات التي لم تعد مطلوبة. (3) `staleTime: 60_000` يعني البيانات طازجة دقيقة كاملة لا إعادة جلب خلالها. (4) `isPending` لشاشة التحميل الأولى فقط. (5) `isFetching` لمؤشر تحديث صغير فوق بيانات معروضة أصلًا.',
            en: 'Line by line: (1) Key `["course", courseId]` makes each course its own cache entry, so changing the id fetches fresh data automatically. (2) `signal` is an abort signal the library passes to `fetch`, cancelling requests no longer needed. (3) `staleTime: 60_000` keeps data fresh for a full minute with no refetch. (4) `isPending` is only for the first loading screen. (5) `isFetching` drives a small refresh indicator over already-shown data.',
          },
          expectedOutput:
            "أول فتح يعرض «جارٍ التحميل...» ثم العنوان؛ والعودة للكورس نفسه خلال دقيقة تعرض العنوان فورًا من الكاش دون طلب شبكة.",
        },
      },
      {
        title: {
          ar: "التعديلات: useMutation والإبطال والتحديث المتفائل",
          en: "Mutations: useMutation, invalidation, optimistic updates",
        },
        paragraphs: {
          ar: [
            "الكتابة عبر `useMutation`: تنفّذ الطلب، وعند النجاح تُبطل (Invalidate) الاستعلامات المتأثرة فتعيد المكتبة جلبها وتتحدث الواجهة من مصدر الحقيقة. ولإحساس فوري، التحديث المتفائل (Optimistic Update) يعدّل الكاش قبل رد الخادم مع حفظ نسخة للتراجع عند الفشل — وهو النمط نفسه الذي رأيته في `useOptimistic` لكن على مستوى الكاش المشترك بين مكوّنات كثيرة.",
          ],
          en: [
            "Writes go through `useMutation`: run the request, and on success invalidate affected queries so the library refetches and the UI updates from the source of truth. For instant feel, an optimistic update edits the cache before the server replies, keeping a snapshot to roll back on failure — the same idea as `useOptimistic`, but at the shared-cache level across many components.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { useMutation, useQueryClient } from "@tanstack/react-query";\n\nfunction AddCourseButton() {\n  const queryClient = useQueryClient();\n  const addCourse = useMutation({\n    mutationFn: async (title: string) => {\n      const res = await fetch("/api/courses", {\n        method: "POST",\n        headers: { "Content-Type": "application/json" },\n        credentials: "include",\n        body: JSON.stringify({ title }),\n      });\n      if (!res.ok) throw new Error("تعذّرت الإضافة");\n      return res.json();\n    },\n    onSuccess: () => {\n      void queryClient.invalidateQueries({ queryKey: ["courses"] });\n    },\n  });\n  return (\n    <button\n      type="button"\n      disabled={addCourse.isPending}\n      onClick={() => addCourse.mutate("React متقدم")}\n    >\n      {addCourse.isPending ? "جارٍ الإضافة..." : "إضافة كورس"}\n    </button>\n  );\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `useQueryClient` يصل إلى الكاش المشترك. (2) `mutationFn` ينفّذ طلب POST ويرمي عند الفشل. (3) `onSuccess` يُبطل مفتاح `["courses"]` فتُعاد إعادة جلب القائمة وتظهر الإضافة من الخادم نفسه. (4) `addCourse.isPending` يعطّل الزر أثناء التنفيذ. (5) `mutate(...)` يبدأ التعديل بوسيطه.',
            en: 'Line by line: (1) `useQueryClient` reaches the shared cache. (2) `mutationFn` runs the POST and throws on failure. (3) `onSuccess` invalidates `["courses"]`, so the list refetches and the new item appears from the server itself. (4) `addCourse.isPending` disables the button while running. (5) `mutate(...)` starts the mutation with its argument.',
          },
          expectedOutput:
            "النقر يعطّل الزر ويعرض «جارٍ الإضافة...»، ثم يظهر الكورس الجديد في القائمة تلقائيًا دون تحديث الصفحة.",
        },
        table: {
          title: {
            ar: "جدول قرار: أين تعيش بيانات الخادم؟",
            en: "Decision table: where does server data live?",
          },
          headers: {
            ar: ["الشكل", "الأداة", "متى"],
            en: ["Shape", "Tool", "When"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات صفحة عند التنقل",
                "Router loaders",
                "SPA بصفحات واضحة، بيانات قبل التصيير",
              ],
              cellsEn: [
                "Page data on navigation",
                "Router loaders",
                "Page-based SPA, data before render",
              ],
            },
            {
              cellsAr: [
                "بيانات تفاعلية تتحدث وتُبطل كثيرًا",
                "TanStack Query",
                "لوحات، فلاتر حية، تعديلات متكررة",
              ],
              cellsEn: [
                "Interactive, frequently invalidated data",
                "TanStack Query",
                "Dashboards, live filters, frequent mutations",
              ],
            },
            {
              cellsAr: [
                "محتوى يُصيَّر على الخادم",
                "Server Components",
                "Next.js، SEO، صفر حزمة للبيانات",
              ],
              cellsEn: [
                "Server-rendered content",
                "Server Components",
                "Next.js, SEO, zero bundle for data",
              ],
            },
            {
              cellsAr: [
                "حالة واجهة فقط",
                "useState/Context",
                "فتح قائمة، سمة، تبويب — لا خادم هنا",
              ],
              cellsEn: [
                "Pure UI state",
                "useState/Context",
                "Open menu, theme, tab — no server involved",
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
          ar: "مفتاح استعلام لا يشمل المتغيرات",
          en: "A query key that omits its variables",
        },
        body: {
          ar: 'كتابة `queryKey: ["course"]` مع جلب يعتمد على `courseId` تعرض بيانات الكورس السابق لكل الكورسات. كل قيمة تؤثر في النتيجة يجب أن تكون داخل المفتاح.',
          en: 'Writing `queryKey: ["course"]` while the fetch depends on `courseId` shows the previous course\'s data everywhere. Every value affecting the result belongs in the key.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسخ نتيجة الاستعلام إلى useState",
          en: "Copying query results into useState",
        },
        body: {
          ar: "نسخ `data` إلى حالة محلية يخلق مصدرَي حقيقة يتباعدان عند أول إعادة جلب. اقرأ من الاستعلام مباشرة واشتق ما تحتاجه أثناء التصيير.",
          en: "Copying `data` into local state creates two sources of truth that diverge at the first refetch. Read from the query directly and derive during render.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إنشاء QueryClient داخل المكوّن",
          en: "Creating QueryClient inside a component",
        },
        body: {
          ar: "كاش جديد مع كل تصيير يعني فقدان كل البيانات المخزنة وإعادة جلب دائمة. أنشئه مرة واحدة خارج المكوّنات (أو بـ`useState(() => new QueryClient())` عند الحاجة لعزل لكل طلب في SSR).",
          en: "A new cache per render loses everything stored and refetches forever. Create it once outside components (or via `useState(() => new QueryClient())` when SSR needs per-request isolation).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قائمة مفلترة بمفتاح صحيح",
          en: "Exercise 1: a filtered list with a correct key",
        },
        prompt: {
          ar: "اكتب مكوّنًا يستقبل `level` ويجلب `/api/courses?level=...` بمفتاح يشمل المستوى، مع `staleTime` خمس دقائق وحالات تحميل وخطأ كاملة.",
          en: "Write a component receiving `level` that fetches `/api/courses?level=...` with the level inside the key, a five-minute `staleTime`, and full loading/error states.",
        },
        hint: {
          ar: 'المفتاح `["courses", { level }]` يجعل كل مستوى مدخل كاش مستقلًا.',
          en: 'Key `["courses", { level }]` gives each level its own cache entry.',
        },
        solution: {
          language: "tsx",
          code: 'import { useQuery } from "@tanstack/react-query";\n\ntype Course = { id: string; title: string };\n\nfunction CoursesByLevel({ level }: { level: string }) {\n  const { data, isPending, isError, error } = useQuery({\n    queryKey: ["courses", { level }],\n    queryFn: async ({ signal }) => {\n      const res = await fetch(`/api/courses?level=${encodeURIComponent(level)}`, { signal });\n      if (!res.ok) throw new Error("تعذّر تحميل الكورسات");\n      return (await res.json()) as Course[];\n    },\n    staleTime: 5 * 60_000,\n  });\n  if (isPending) return <p>جارٍ التحميل...</p>;\n  if (isError) return <p role="alert">{error.message}</p>;\n  return (\n    <ul>\n      {data.map((course) => (\n        <li key={course.id}>{course.title}</li>\n      ))}\n    </ul>\n  );\n}',
          explanation: {
            ar: "تغيير المستوى يغيّر المفتاح فيجلب بياناته، والعودة لمستوى سابق خلال خمس دقائق تعرض الكاش فورًا.",
            en: "Changing the level changes the key and fetches its data; returning within five minutes shows the cache instantly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حذف مع إبطال",
          en: "Exercise 2: delete with invalidation",
        },
        prompt: {
          ar: 'اكتب زر حذف كورس بـ`useMutation` يرسل DELETE ثم يُبطل `["courses"]` عند النجاح، ويعطّل نفسه أثناء التنفيذ ويعرض الخطأ عند الفشل.',
          en: 'Write a delete-course button with `useMutation` that sends DELETE, invalidates `["courses"]` on success, disables itself while running, and shows the error on failure.',
        },
        hint: {
          ar: "حالة الخطأ في التعديل: `isError` و`error.message` كما في الاستعلام.",
          en: "Mutation error state mirrors queries: `isError` and `error.message`.",
        },
        solution: {
          language: "tsx",
          code: 'import { useMutation, useQueryClient } from "@tanstack/react-query";\n\nfunction DeleteCourseButton({ courseId }: { courseId: string }) {\n  const queryClient = useQueryClient();\n  const remove = useMutation({\n    mutationFn: async () => {\n      const res = await fetch(`/api/courses/${courseId}`, {\n        method: "DELETE",\n        credentials: "include",\n      });\n      if (!res.ok) throw new Error("تعذّر الحذف");\n    },\n    onSuccess: () => {\n      void queryClient.invalidateQueries({ queryKey: ["courses"] });\n    },\n  });\n  return (\n    <span>\n      <button type="button" disabled={remove.isPending} onClick={() => remove.mutate()}>\n        {remove.isPending ? "جارٍ الحذف..." : "حذف"}\n      </button>\n      {remove.isError ? <span role="alert">{remove.error.message}</span> : null}\n    </span>\n  );\n}',
          explanation: {
            ar: "بعد نجاح الحذف يُبطل مفتاح القائمة فتُعاد إعادة جلبها وتختفي العناصر المحذوفة من مصدر الحقيقة.",
            en: "After a successful delete the list key is invalidated and refetched, so removed items disappear from the source of truth.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بيانات الخادم كاش له عمر وإبطال، لا حالة واجهة تُنسخ في useState.",
      "مفتاح الاستعلام هوية البيانات: كل متغير مؤثر داخل المفتاح.",
      "staleTime يضبط طزاجة البيانات؛ isPending للتحميل الأول وisFetching للتحديث الخلفي.",
      "التعديلات تُبطل ما تأثر بها، والتحديث المتفائل يحتاج تراجعًا عند الفشل.",
    ],
    takeawaysEn: [
      "Server data is a cache with lifetime and invalidation, not UI state copied into useState.",
      "The query key is the data's identity: every affecting variable goes in the key.",
      "staleTime tunes freshness; isPending is first load, isFetching is background refresh.",
      "Mutations invalidate what they affect; optimistic updates need rollback on failure.",
    ],
    glossary: [
      {
        term: "Query Key",
        definition: {
          ar: "مصفوفة تعرّف بيانات معينة في الكاش بدقة، وتشمل كل متغير يغيّر النتيجة.",
          en: "An array precisely identifying cached data, including every variable that changes the result.",
        },
      },
      {
        term: "Stale Time",
        definition: {
          ar: "المدة التي تُعدّ فيها البيانات طازجة فلا تُعاد إعادة جلبها في الخلفية.",
          en: "How long data counts as fresh before background refetching may occur.",
        },
      },
      {
        term: "Invalidation",
        definition: {
          ar: "وسم استعلامات بأنها قديمة بعد تعديل، فتعيد المكتبة جلب النشط منها فورًا.",
          en: "Marking queries stale after a mutation so active ones refetch immediately.",
        },
      },
    ],
    code: 'import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";\n\ntype Lesson = { id: string; title: string; done: boolean };\n\nasync function fetchLessons(): Promise<Lesson[]> {\n  const res = await fetch("/api/lessons");\n  if (!res.ok) throw new Error("تعذّر تحميل الدروس");\n  return (await res.json()) as Lesson[];\n}\n\nfunction LessonList() {\n  const queryClient = useQueryClient();\n  const { data, isPending, isError, error } = useQuery({\n    queryKey: ["lessons"],\n    queryFn: fetchLessons,\n    staleTime: 30_000,\n  });\n  const toggle = useMutation({\n    mutationFn: async (lesson: Lesson) => {\n      const res = await fetch(`/api/lessons/${lesson.id}`, {\n        method: "PATCH",\n        headers: { "Content-Type": "application/json" },\n        credentials: "include",\n        body: JSON.stringify({ done: !lesson.done }),\n      });\n      if (!res.ok) throw new Error("تعذّر التحديث");\n    },\n    onSuccess: () => {\n      void queryClient.invalidateQueries({ queryKey: ["lessons"] });\n    },\n  });\n  if (isPending) return <p>جارٍ التحميل...</p>;\n  if (isError) return <p role="alert">{error.message}</p>;\n  return (\n    <ul>\n      {data.map((lesson) => (\n        <li key={lesson.id}>\n          <button type="button" aria-pressed={lesson.done} onClick={() => toggle.mutate(lesson)}>\n            {lesson.done ? "مكتمل" : "تحديد كمكتمل"}\n          </button>{" "}\n          {lesson.title}\n        </li>\n      ))}\n    </ul>\n  );\n}\n\nconst queryClient = new QueryClient();\n\nexport default function App() {\n  return (\n    <QueryClientProvider client={queryClient}>\n      <LessonList />\n    </QueryClientProvider>\n  );\n}',
    quiz: [
      {
        questionAr:
          "مكوّنان يطلبان queryKey نفسه في الصفحة نفسها. كم طلب شبكة يحدث؟",
        questionEn:
          "Two components request the same queryKey on one page. How many network requests?",
        optionsAr: [
          "طلبان دائمًا",
          "طلب لكل تصيير",
          "طلب واحد مشترك بفضل إزالة التكرار في الكاش",
          "لا طلبات إطلاقًا",
        ],
        optionsEn: [
          "Always two",
          "One per render",
          "One shared request thanks to cache deduplication",
          "No requests at all",
        ],
        answer: 2,
        explanationAr: "المفتاح الواحد مدخل كاش واحد يشاركه كل الطالبين.",
        explanationEn: "One key is one cache entry shared by all requesters.",
      },
      {
        questionAr:
          "قائمة كورسات شبه ثابتة تُعاد إعادة جلبها عند كل عودة تركيز للنافذة. ما الضبط الأنسب؟",
        questionEn:
          "A near-static catalog refetches on every window refocus. Best adjustment?",
        optionsAr: [
          "رفع staleTime إلى دقائق لأن البيانات لا تتغير بهذه السرعة",
          "حذف QueryClientProvider",
          "نسخ البيانات إلى localStorage",
          "تعطيل إعادة الجلب نهائيًا لكل الاستعلامات",
        ],
        optionsEn: [
          "Raise staleTime to minutes since the data changes slowly",
          "Remove QueryClientProvider",
          "Copy the data into localStorage",
          "Disable refetching globally for all queries",
        ],
        answer: 0,
        explanationAr:
          "staleTime يعبّر عن عمر طزاجة البيانات الحقيقي لكل استعلام على حدة.",
        explanationEn:
          "staleTime expresses each query's real freshness lifetime.",
      },
      {
        questionAr:
          "بعد تعديل ناجح لم تظهر البيانات الجديدة في القائمة. ما السبب الأرجح؟",
        questionEn:
          "After a successful mutation the list shows old data. Most likely cause?",
        optionsAr: [
          "الخادم بطيء دائمًا",
          "React لا يعيد التصيير أبدًا",
          "المفتاح طويل أكثر من اللازم",
          "لم تُبطل الاستعلامات المتأثرة في onSuccess",
        ],
        optionsEn: [
          "The server is always slow",
          "React never re-renders",
          "The key is too long",
          "Affected queries were not invalidated in onSuccess",
        ],
        answer: 3,
        explanationAr: "الكاش لا يعرف أن التعديل غيّر البيانات حتى تُبطله صراحة.",
        explanationEn:
          "The cache cannot know the mutation changed data until you invalidate it.",
      },
      {
        questionAr:
          "أي حالة تعرض مؤشر «يُحدَّث الآن» فوق بيانات موجودة دون إخفائها؟",
        questionEn:
          "Which state drives a small “refreshing” indicator over existing data?",
        optionsAr: [
          "isPending",
          "isFetching مع بقاء data معروضة",
          "isError",
          "isSuccess فقط",
        ],
        optionsEn: [
          "isPending",
          "isFetching while data stays on screen",
          "isError",
          "isSuccess alone",
        ],
        answer: 1,
        explanationAr:
          "isPending تعني غياب البيانات أصلًا؛ isFetching تعني جلبًا جاريًا ولو مع بيانات قديمة.",
        explanationEn:
          "isPending means no data yet; isFetching means a fetch is running, possibly with old data shown.",
      },
    ],
  },
  {
    slug: "redux-toolkit-and-zustand",
    titleAr:
      "إدارة حالة العميل العامة: Redux Toolkit وZustand ومتى لا تحتاجهما",
    titleEn:
      "Global client state: Redux Toolkit, Zustand, and when you need neither",
    summaryAr:
      "مخازن خارجية لحالة عميل عامة عالية التحديث: شريحة Redux Toolkit بـ`createSlice` و`configureStore` وخطافات مكتوبة الأنواع، ومخزن Zustand بـ`create` ومحددات (Selectors) تمنع إعادة التصيير الزائدة، مع جدول قرار صادق مقابل Context وTanStack Query.",
    summaryEn:
      "External stores for high-frequency global client state: a Redux Toolkit slice with `createSlice`, `configureStore`, and typed hooks; a Zustand store with `create` and selectors that prevent excess re-renders; and an honest decision table against Context and TanStack Query.",
    duration: "95 دقيقة",
    source: "https://redux-toolkit.js.org/introduction/getting-started",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "درس `useReducer` وContext ودرس معمارية الحالة في الوحدتين الثانية والثالثة.",
      "أساسيات TypeScript: الأنواع والواجهات.",
    ],
    prerequisitesEn: [
      "The useReducer/Context lesson and the state architecture lesson.",
      "TypeScript basics: types and interfaces.",
    ],
    objectivesAr: [
      "تمييز حالة العميل العامة التي تستحق مخزنًا خارجيًا من الحالة المحلية وحالة الخادم.",
      "بناء شريحة Redux Toolkit بـ`createSlice` وقراءة الحالة بمحددات وخطافات مكتوبة الأنواع.",
      "بناء مخزن Zustand بـ`create` والاشتراك في شرائح ضيقة بمحددات لمنع إعادة التصيير.",
      "فهم أن Immer داخل Redux Toolkit يجعل «التعديل المباشر» آمنًا لأنه ينتج نسخة غير قابلة للتغيير.",
      "اختيار الأداة بجدول قرار: Context أم Zustand أم Redux Toolkit أم TanStack Query.",
    ],
    objectivesEn: [
      "Distinguish global client state deserving an external store from local and server state.",
      "Build a Redux Toolkit slice with `createSlice` and read state via selectors and typed hooks.",
      "Build a Zustand store with `create` and subscribe to narrow slices via selectors.",
      "Understand that Immer inside Redux Toolkit makes apparent mutation safe by producing immutable updates.",
      "Choose with a decision table: Context, Zustand, Redux Toolkit, or TanStack Query.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عدّاد Zustand في عشرة أسطر",
          en: "Start here: an easy example first — a Zustand counter in ten lines",
        },
        paragraphs: {
          ar: [
            "المخزن الخارجي (External Store) هو كائن حالة يعيش خارج شجرة المكوّنات، وتشترك فيه المكوّنات التي تحتاجه فقط. أبسط صورة مع Zustand: ثبّت `npm install zustand` ثم جرّب العدّاد، وغيّر خطوة الزيادة من 1 إلى 5 لترى أثرها فورًا.",
          ],
          en: [
            "An external store is a state object living outside the component tree; only components that need it subscribe. The simplest form with Zustand: install `npm install zustand`, try the counter, then change the step from 1 to 5 and see the effect immediately.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { create } from "zustand";\n\ntype CounterState = {\n  count: number;\n  increment: () => void;\n};\n\nconst useCounterStore = create<CounterState>()((set) => ({\n  count: 0,\n  increment: () => set((state) => ({ count: state.count + 1 })),\n}));\n\nfunction Counter() {\n  const count = useCounterStore((state) => state.count);\n  const increment = useCounterStore((state) => state.increment);\n  return <button type="button" onClick={increment}>العدد: {count}</button>;\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) نوع الحالة يصف البيانات والدوال معًا. (2) `create<CounterState>()(...)` يبني المخزن؛ القوسان الفارغان الأولان حيلة TypeScript لاستنتاج الأنواع بدقة. (3) `set` يدمج التحديث جزئيًا، و`increment` يقرأ الحالة الحالية ويعيد القيمة الجديدة. (4) داخل المكوّن، المحدد `(state) => state.count` يشترك في `count` فقط، فلا يعيد المكوّن تصييره عند تغير أجزاء أخرى من المخزن. (5) لا Provider ولا Context: الخطاف نفسه هو الواجهة.",
            en: "Line by line: (1) The state type describes data and actions together. (2) `create<CounterState>()(...)` builds the store; the first empty parentheses are a TypeScript trick for precise inference. (3) `set` merges partial updates; `increment` reads current state and returns the new value. (4) In the component, the selector `(state) => state.count` subscribes to `count` only, so other store changes do not re-render it. (5) No Provider, no Context: the hook itself is the interface.",
          },
          expectedOutput:
            "زر يعرض «العدد: 0»، وكل نقرة تزيده واحدًا فورًا في أي مكوّن آخر يقرأ المخزن نفسه.",
        },
      },
      {
        title: {
          ar: "Redux Toolkit: شرائح وأحداث قابلة للتتبع",
          en: "Redux Toolkit: slices and traceable events",
        },
        paragraphs: {
          ar: [
            "Redux يفرض انضباطًا: حالة واحدة، وتغييرات عبر أحداث مسماة (Actions) تمر بمخفّضات نقية (Reducers)، فيصبح كل تغيير قابلًا للتسجيل وإعادة التشغيل والفحص في DevTools. Redux Toolkit هو الطريقة الرسمية الحديثة: `createSlice` يولّد الـactions والمخفّض معًا، وImmer داخله يسمح بكتابة «تعديل مباشر» ظاهريًا بينما ينتج فعليًا نسخة جديدة غير قابلة للتغيير — فلا تكسر قاعدة عدم التغيير التي تعلمتها. ثبّت `npm install @reduxjs/toolkit react-redux`.",
          ],
          en: [
            "Redux imposes discipline: one state tree, changes via named actions through pure reducers, so every change is loggable, replayable, and inspectable in DevTools. Redux Toolkit is the official modern way: `createSlice` generates actions and reducer together, and Immer inside lets you write apparent mutation while actually producing a new immutable copy — the immutability rule you learned still holds. Install `npm install @reduxjs/toolkit react-redux`.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";\nimport { Provider, useDispatch, useSelector } from "react-redux";\n\ntype CartItem = { id: string; title: string; qty: number };\ntype CartState = { items: CartItem[] };\n\nconst cartSlice = createSlice({\n  name: "cart",\n  initialState: { items: [] } as CartState,\n  reducers: {\n    addItem(state, action: PayloadAction<CartItem>) {\n      const existing = state.items.find((item) => item.id === action.payload.id);\n      if (existing) existing.qty += 1;\n      else state.items.push(action.payload);\n    },\n    clearCart(state) {\n      state.items = [];\n    },\n  },\n});\n\nexport const { addItem, clearCart } = cartSlice.actions;\n\nconst store = configureStore({ reducer: { cart: cartSlice.reducer } });\ntype RootState = ReturnType<typeof store.getState>;\ntype AppDispatch = typeof store.dispatch;\n\nfunction CartBadge() {\n  const totalQty = useSelector((state: RootState) =>\n    state.cart.items.reduce((sum, item) => sum + item.qty, 0),\n  );\n  const dispatch = useDispatch<AppDispatch>();\n  return (\n    <button\n      type="button"\n      onClick={() => dispatch(addItem({ id: "react", title: "React", qty: 1 }))}\n    >\n      السلة: {totalQty}\n    </button>\n  );\n}\n\nexport default function App() {\n  return (\n    <Provider store={store}>\n      <CartBadge />\n    </Provider>\n  );\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `createSlice` يجمع الاسم والحالة الابتدائية والمخفّضات في مكان واحد. (2) داخل `addItem` نكتب `existing.qty += 1` و`push` مباشرة — آمن لأن Immer يحوّلها إلى تحديث غير قابل للتغيير، وهذا استثناء خاص بـRedux Toolkit لا قاعدة عامة في React. (3) `PayloadAction<CartItem>` يكتب نوع حمولة الحدث. (4) `configureStore` يجمع الشرائح ويضيف DevTools وفحوص التطوير تلقائيًا. (5) `RootState` و`AppDispatch` نوعان مشتقان من المخزن نفسه فلا يتباعدان عنه. (6) `useSelector` يقرأ قيمة مشتقة (مجموع الكميات) ويعيد التصيير فقط عند تغيرها. (7) `dispatch(addItem(...))` يرسل حدثًا مسمى يظهر في DevTools بسجل واضح.",
            en: "Line by line: (1) `createSlice` gathers name, initial state, and reducers in one place. (2) Inside `addItem` we write `existing.qty += 1` and `push` directly — safe because Immer turns it into an immutable update; this is a Redux Toolkit exception, not a general React rule. (3) `PayloadAction<CartItem>` types the action payload. (4) `configureStore` combines slices and adds DevTools and dev checks automatically. (5) `RootState` and `AppDispatch` derive from the store itself so they never drift. (6) `useSelector` reads a derived value (total quantity) and re-renders only when it changes. (7) `dispatch(addItem(...))` sends a named event visible in DevTools with a clear log.",
          },
          expectedOutput:
            "زر «السلة: 0» يصبح 1 ثم 2 مع كل نقرة على الكورس نفسه، وسجل DevTools يعرض أحداث cart/addItem متتالية بحمولاتها.",
        },
      },
      {
        title: {
          ar: "من الداخل: لماذا المحددات أهم من المخزن نفسه؟",
          en: "Inside: why selectors matter more than the store itself",
        },
        paragraphs: {
          ar: [
            "مشكلة Context في الحالة عالية التحديث أن كل مستهلك يعيد التصيير عند أي تغيير في القيمة. المخازن الخارجية تحلها بالاشتراك الدقيق: المكوّن يعلن الشريحة التي يقرأها بمحدد (Selector)، ولا يعيد التصيير إلا إذا تغيرت نتيجة المحدد بمقارنة `Object.is`. لذلك احذر محددًا يعيد كائنًا أو مصفوفة جديدة كل مرة (`state => ({ a: state.a })`) فهو «يتغير» دائمًا؛ اختر قيمًا بدائية أو استخدم مقارنة سطحية (Shallow) عند الحاجة. القاعدة نفسها في Zustand وRedux: اقرأ أضيق شريحة ممكنة.",
          ],
          en: [
            "Context's problem with high-frequency state is that every consumer re-renders on any value change. External stores solve it with precise subscription: a component declares the slice it reads via a selector and re-renders only when the selector result changes by `Object.is`. Beware a selector returning a fresh object or array each time (`state => ({ a: state.a })`) — it always “changes”; select primitives or use shallow comparison when needed. Same rule in Zustand and Redux: read the narrowest slice possible.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أداة الحالة العامة المناسبة",
            en: "Decision table: the right global-state tool",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["State", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سمة/لغة/جلسة نادرة التغير",
                "Context مقسّم",
                "مدمج في React، بلا تبعيات",
              ],
              cellsEn: [
                "Theme/locale/session, rare changes",
                "Split Context",
                "Built into React, no dependency",
              ],
            },
            {
              cellsAr: [
                "حالة عميل عامة متوسطة، فريق صغير",
                "Zustand",
                "واجهة صغيرة، محددات دقيقة، بلا Provider",
              ],
              cellsEn: [
                "Medium global client state, small team",
                "Zustand",
                "Tiny API, precise selectors, no Provider",
              ],
            },
            {
              cellsAr: [
                "حالة معقدة، أحداث كثيرة، تتبع صارم",
                "Redux Toolkit",
                "سجل أحداث، DevTools، انضباط فريق كبير",
              ],
              cellsEn: [
                "Complex state, many events, strict tracing",
                "Redux Toolkit",
                "Event log, DevTools, large-team discipline",
              ],
            },
            {
              cellsAr: [
                "بيانات من خادم",
                "TanStack Query / loaders / RSC",
                "كاش وإبطال، ليست حالة عميل أصلًا",
              ],
              cellsEn: [
                "Data from a server",
                "TanStack Query / loaders / RSC",
                "Cache and invalidation; not client state at all",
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
          ar: "وضع بيانات الخادم في Redux/Zustand",
          en: "Putting server data in Redux/Zustand",
        },
        body: {
          ar: "نسخ استجابات API إلى مخزن عميل يعيد بناء كاش رديء بلا إبطال ولا إعادة جلب. بيانات الخادم مكانها TanStack Query أو loaders أو Server Components.",
          en: "Copying API responses into a client store rebuilds a poor cache with no invalidation or refetch. Server data belongs in TanStack Query, loaders, or Server Components.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "محدد يعيد كائنًا جديدًا كل مرة",
          en: "A selector returning a fresh object every time",
        },
        body: {
          ar: "`useStore(state => ({ count: state.count }))` يعيد التصيير مع كل تحديث للمخزن لأن الكائن جديد دائمًا. اختر قيمًا مفردة أو قارن سطحيًا.",
          en: "`useStore(state => ({ count: state.count }))` re-renders on every store update because the object is always new. Select individual values or compare shallowly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "التعديل المباشر خارج مخفّضات Redux Toolkit",
          en: "Direct mutation outside Redux Toolkit reducers",
        },
        body: {
          ar: "كتابة `state.items.push(...)` آمنة داخل `createSlice` بفضل Immer فقط. في `useState` أو Zustand أو أي مكان آخر التزم بالتحديث غير القابل للتغيير.",
          en: "Writing `state.items.push(...)` is safe only inside `createSlice` thanks to Immer. In `useState`, Zustand, or anywhere else, keep updates immutable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مخزن مفضلة بـZustand",
          en: "Exercise 1: a favorites store with Zustand",
        },
        prompt: {
          ar: "ابنِ مخزنًا فيه `favoriteIds: string[]` ودالة `toggle(id)` تضيف أو تزيل دون تغيير المصفوفة الأصلية، ومكوّنًا يعرض العدد فقط بمحدد ضيق.",
          en: "Build a store with `favoriteIds: string[]` and a `toggle(id)` that adds or removes immutably, plus a component showing only the count via a narrow selector.",
        },
        hint: {
          ar: "الإزالة بـ`filter` والإضافة بمصفوفة جديدة `[...ids, id]`.",
          en: "Remove with `filter`, add with a new array `[...ids, id]`.",
        },
        solution: {
          language: "tsx",
          code: 'import { create } from "zustand";\n\ntype FavoritesState = {\n  favoriteIds: string[];\n  toggle: (id: string) => void;\n};\n\nconst useFavoritesStore = create<FavoritesState>()((set) => ({\n  favoriteIds: [],\n  toggle: (id) =>\n    set((state) => ({\n      favoriteIds: state.favoriteIds.includes(id)\n        ? state.favoriteIds.filter((fav) => fav !== id)\n        : [...state.favoriteIds, id],\n    })),\n}));\n\nfunction FavoritesBadge() {\n  const count = useFavoritesStore((state) => state.favoriteIds.length);\n  return <span>المفضلة: {count}</span>;\n}',
          explanation: {
            ar: "المحدد يقرأ العدد فقط، فلا يعيد الشارة تصييرها إلا عند تغير العدد فعلًا، والتحديثات كلها غير قابلة للتغيير.",
            en: "The selector reads only the count, so the badge re-renders only when the count truly changes, and every update is immutable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شريحة إشعارات بـRedux Toolkit",
          en: "Exercise 2: a notifications slice with Redux Toolkit",
        },
        prompt: {
          ar: "اكتب شريحة `notifications` فيها قائمة رسائل ودالتا `push(message)` و`dismiss(id)`، واعرض العدد بمحدد مكتوب الأنواع.",
          en: "Write a `notifications` slice with a message list and `push(message)` / `dismiss(id)` reducers, and render the count with a typed selector.",
        },
        hint: {
          ar: "داخل المخفّضات اكتب بأسلوب Immer المباشر، وخارجها لا تعدّل أبدًا.",
          en: "Inside reducers write in Immer's direct style; outside them, never mutate.",
        },
        solution: {
          language: "tsx",
          code: 'import { createSlice, type PayloadAction } from "@reduxjs/toolkit";\nimport { useSelector } from "react-redux";\n\ntype Notice = { id: string; text: string };\n\nconst notificationsSlice = createSlice({\n  name: "notifications",\n  initialState: { items: [] as Notice[] },\n  reducers: {\n    push(state, action: PayloadAction<Notice>) {\n      state.items.push(action.payload);\n    },\n    dismiss(state, action: PayloadAction<string>) {\n      state.items = state.items.filter((item) => item.id !== action.payload);\n    },\n  },\n});\n\nexport const { push, dismiss } = notificationsSlice.actions;\nexport const notificationsReducer = notificationsSlice.reducer;\n\ntype RootState = { notifications: { items: Notice[] } };\n\nfunction NotificationsBadge() {\n  const count = useSelector((state: RootState) => state.notifications.items.length);\n  return <span>الإشعارات: {count}</span>;\n}',
          explanation: {
            ar: "الأحداث مسماة (`notifications/push`) وقابلة للتتبع في DevTools، والمحدد يقرأ العدد فقط.",
            en: "Events are named (`notifications/push`) and traceable in DevTools, and the selector reads only the count.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المخزن الخارجي لحالة عميل عامة عالية التحديث، لا لبيانات الخادم ولا للحالة المحلية.",
      "Zustand: واجهة صغيرة ومحددات دقيقة بلا Provider؛ Redux Toolkit: أحداث مسماة وتتبع صارم.",
      "المحدد الضيق هو سر الأداء: اقرأ أضيق شريحة ولا تعد كائنات جديدة من المحدد.",
      "التعديل المباشر آمن داخل createSlice فقط بفضل Immer.",
    ],
    takeawaysEn: [
      "External stores are for high-frequency global client state, not server data or local state.",
      "Zustand: tiny API and precise selectors, no Provider. Redux Toolkit: named events and strict tracing.",
      "Narrow selectors are the performance secret; never return fresh objects from a selector.",
      "Direct mutation is safe only inside createSlice, thanks to Immer.",
    ],
    glossary: [
      {
        term: "Slice",
        definition: {
          ar: "جزء من حالة Redux مع مخفّضاته وأحداثه المولّدة معًا عبر createSlice.",
          en: "A portion of Redux state with its reducers and generated actions via createSlice.",
        },
      },
      {
        term: "Selector",
        definition: {
          ar: "دالة تقرأ شريحة ضيقة من المخزن، فيعيد المكوّن التصيير فقط عند تغير نتيجتها.",
          en: "A function reading a narrow store slice; the component re-renders only when its result changes.",
        },
      },
      {
        term: "Immer",
        definition: {
          ar: "مكتبة تتيح كتابة تحديثات بأسلوب التعديل المباشر وتنتج نسخة جديدة غير قابلة للتغيير.",
          en: "A library letting you write mutation-style updates while producing a new immutable copy.",
        },
      },
    ],
    code: 'import { create } from "zustand";\n\ntype UiState = {\n  sidebarOpen: boolean;\n  theme: "light" | "dark";\n  toggleSidebar: () => void;\n  toggleTheme: () => void;\n};\n\nconst useUiStore = create<UiState>()((set) => ({\n  sidebarOpen: false,\n  theme: "light",\n  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),\n  toggleTheme: () =>\n    set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),\n}));\n\nfunction Header() {\n  const theme = useUiStore((state) => state.theme);\n  const toggleTheme = useUiStore((state) => state.toggleTheme);\n  return (\n    <header>\n      <button type="button" onClick={toggleTheme}>\n        السمة الحالية: {theme === "light" ? "فاتحة" : "داكنة"}\n      </button>\n    </header>\n  );\n}\n\nfunction Sidebar() {\n  const open = useUiStore((state) => state.sidebarOpen);\n  return open ? <aside>روابط التنقل</aside> : null;\n}',
    quiz: [
      {
        questionAr:
          "سلة تسوق معقدة بأحداث كثيرة وفريق كبير يحتاج تتبع كل تغيير. ما الاختيار الأنسب؟",
        questionEn:
          "A complex cart with many events and a large team needing full change tracing. Best fit?",
        optionsAr: [
          "Redux Toolkit بأحداث مسماة وسجل DevTools",
          "useState في كل مكوّن على حدة",
          "localStorage مباشرة",
          "Context واحد ضخم بكل شيء",
        ],
        optionsEn: [
          "Redux Toolkit with named actions and a DevTools log",
          "Separate useState in every component",
          "Direct localStorage",
          "One giant Context holding everything",
        ],
        answer: 0,
        explanationAr:
          "الانضباط والتتبع هما قيمة Redux الأساسية في الفرق الكبيرة.",
        explanationEn:
          "Discipline and traceability are Redux's core value in large teams.",
      },
      {
        questionAr:
          "مكوّن يعيد التصيير مع كل تحديث للمخزن رغم أنه يعرض العدد فقط. ما السبب الأرجح؟",
        questionEn:
          "A component re-renders on every store update though it shows only a count. Likely cause?",
        optionsAr: [
          "المخزن كبير أكثر من اللازم",
          "React بطيء بطبيعته",
          "الشاشة صغيرة",
          "المحدد يعيد كائنًا جديدًا كل مرة بدل قيمة بدائية",
        ],
        optionsEn: [
          "The store is too large",
          "React is inherently slow",
          "The screen is small",
          "The selector returns a fresh object instead of a primitive",
        ],
        answer: 3,
        explanationAr:
          "المقارنة بـObject.is ترى كائنًا جديدًا دائمًا فتعدّه تغييرًا.",
        explanationEn:
          "Object.is comparison sees a new object every time and counts it as a change.",
      },
      {
        questionAr:
          "لماذا كتابة state.items.push آمنة داخل createSlice وخطرة في useState؟",
        questionEn:
          "Why is state.items.push safe inside createSlice but dangerous with useState?",
        optionsAr: [
          "لأن Redux لا يعيد التصيير",
          "لأن Immer داخل Redux Toolkit يحوّلها إلى تحديث غير قابل للتغيير",
          "لأن المصفوفات في Redux ثابتة",
          "لأن TypeScript يمنع الخطأ",
        ],
        optionsEn: [
          "Because Redux never re-renders",
          "Because Immer inside Redux Toolkit converts it to an immutable update",
          "Because Redux arrays are frozen constants",
          "Because TypeScript prevents the bug",
        ],
        answer: 1,
        explanationAr:
          "الأمان من Immer لا من Redux نفسه، ولا يمتد خارج المخفّضات.",
        explanationEn:
          "The safety comes from Immer, not Redux itself, and does not extend outside reducers.",
      },
      {
        questionAr:
          "أين تضع قائمة كورسات قادمة من API تتحدث وتُبطل بعد كل تعديل؟",
        questionEn:
          "Where does an API course list that refreshes and invalidates after edits belong?",
        optionsAr: [
          "في Redux Toolkit",
          "في Zustand",
          "في TanStack Query أو loaders، لأنها حالة خادم لا حالة عميل",
          "في Context عالمي",
        ],
        optionsEn: [
          "In Redux Toolkit",
          "In Zustand",
          "In TanStack Query or loaders — it is server state, not client state",
          "In a global Context",
        ],
        answer: 2,
        explanationAr:
          "مخازن العميل لا توفر كاشًا وإبطالًا وإعادة جلب كما تفعل أدوات حالة الخادم.",
        explanationEn:
          "Client stores provide no cache, invalidation, or refetch like server-state tools do.",
      },
    ],
  },
];
