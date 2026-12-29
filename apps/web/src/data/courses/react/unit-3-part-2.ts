import type { CourseLesson } from "@/data/course-types";

export const reactUnit3Part2: CourseLesson[] = [
  {
    slug: "performance-and-react-compiler",
    titleAr:
      "الأداء في React وReact Compiler: أسباب إعادة العرض، الـ Profiler، التركيب، الحفظ المؤقت، والتصيير المتزامن",
    titleEn:
      "Performance and React Compiler: re-renders, Profiler, composition, memoization, and concurrent rendering",
    summaryAr:
      "فهم دقيق لماذا يعيد React تصيير المكوّنات، قياس الاختناقات الفعلية عبر React DevTools Profiler قبل أي تحسين، تفضيل التركيب المعماري (إنزال الحالة وتمرير `children`) قبل `React.memo` و`useMemo` و`useCallback`، معرفة متى تفيد أدوات الحفظ المؤقت ومتى تكون عبئًا إضافيًا، إبقاء الواجهة متجاوبة بالتصيير المتزامن (`useTransition` و`useDeferredValue`)، نظرة عملية على React Compiler والحفظ التلقائي، وتقسيم الحزمة عبر `React.lazy` و`Suspense`.",
    summaryEn:
      "Understand exactly why React re-renders components, measure real bottlenecks with React DevTools Profiler before optimizing, favor composition (pushing state down and passing `children`) before `React.memo`/`useMemo`/`useCallback`, weigh memoization benefits against overhead, keep UIs responsive with concurrent rendering (`useTransition` and `useDeferredValue`), explore how React Compiler automates memoization through purity, and split bundles with `React.lazy` and `Suspense`.",
    duration: "110 دقيقة",
    source: "https://react.dev/reference/react/useMemo",
    prerequisitesAr: [
      "إتقان `useState` و`useEffect` وتدفّق البيانات من الأب إلى الابن في React 19.",
      "معرفة أساسيات `Suspense` والاستيراد الديناميكي (`import()`) في JavaScript.",
    ],
    prerequisitesEn: [
      "Solid grasp of `useState`, `useEffect`, and parent-to-child data flow in React 19.",
      "Basic familiarity with `Suspense` and dynamic `import()` in JavaScript.",
    ],
    objectivesAr: [
      "تشخيص أسباب إعادة العرض الحقيقية وقياس كلفتها باستخدام React DevTools Profiler بدلًا من التخمين.",
      "إعادة هيكلة المكوّنات عبر إنزال الحالة وتمرير `children` لتجنّب إعادة العرض غير الضرورية قبل اللجوء إلى `memo`.",
      "التمييز بين مواضع الفائدة ومواضع العبء في `React.memo` و`useMemo` و`useCallback`، وتطبيق `useTransition` و`useDeferredValue`.",
      "شرح كيف يعمل React Compiler اعتمادًا على نقاء المكوّنات (`purity`) وتطبيق تقسيم الشيفرة باستخدام `React.lazy` و`Suspense`.",
    ],
    objectivesEn: [
      "Diagnose true re-render triggers and measure commit costs with React DevTools Profiler instead of guessing.",
      "Restructure components by pushing state down and passing `children` to skip unnecessary work before reaching for `memo`.",
      "Evaluate when `React.memo`, `useMemo`, and `useCallback` help vs. add overhead, and apply `useTransition` and `useDeferredValue`.",
      "Explain how React Compiler relies on component purity for automatic memoization and implement code splitting with `React.lazy` and `Suspense`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا يعيد React العرض؟ وقياس الأداء عبر React DevTools Profiler",
          en: "Why React re-renders, and measuring with React DevTools Profiler",
        },
        paragraphs: {
          ar: [
            "يبدأ تحسين الأداء دائمًا بفهم القاعدة الذهبية لإعادة العرض (`re-render`) في React: عندما تتغيّر حالة مكوّن (`useState`/`useReducer`)، أو تتغيّر قيمة `Context` يستهلكه المكوّن، يعيد React استدعاء هذا المكوّن **ثم يعيد افتراضيًا استدعاء جميع المكوّنات الأبناء بداخله** نزولًا في الشجرة — حتى لو لم تتغيّر خصائص (`props`) أولئك الأبناء! من المهم التفريق بين **إعادة العرض (`Render phase`)** وهي استدعاء دوال المكوّنات لحساب Virtual DOM الجديد، وبين **تحديث DOM الفعلي (`Commit phase`)** الذي قد يكون خفيفًا جدًا إذا لم يتغيّر الناتج. لذلك ليست كل إعادة عرض مشكلة أداء.",
            "لا تُحسّن الأداء بالتخمين. القاعدة الأولى هي **القياس أولًا** باستخدام **React DevTools Profiler** (من إضافة المتصفح أو من حزمة `react-devtools`). اضغط **Record**، نفّذ التفاعل البطيء (مثل الكتابة في حقل بحث أو فتح تبويب)، ثم أوقف التسجيل. يعرض الـ **Flamegraph** مدة تصيير كل مكوّن في كل عملية `commit` بالمللي ثانية (الرمادي يعني لم يُعَد عرضه، والأصفر/البرتقالي يعني أبطأ)، بينما يرتّب **Ranked chart** المكوّنات من الأبطأ إلى الأسرع. فعّل خيار **Record why each component rendered while profiling** لتعرف السبب بدقة (`Props changed`، `State changed`، `Hooks changed`، أو `Parent rendered`). وتذكّر أن تقيس دائمًا على **بناء الإنتاج (`production build`)** أو تأخذ بالاعتبار أن وضع التطوير مع `StrictMode` يضاعف الاستدعاءات ويكون أبطأ بكثير.",
          ],
          en: [
            "Performance work starts with the real trigger model for React re-renders: when a component's state updates (`useState`/`useReducer`) or a `Context` value it reads changes, React re-invokes that component **and by default re-invokes every descendant inside it**—even if those children received identical props! Keep the distinction clear between the **Render phase** (calling component functions to compute the next tree) and the **Commit phase** (mutating the real DOM, which React skips when nothing changed). A re-render alone is not automatically a bug.",
            "Never optimize by guessing. **Measure first** with **React DevTools Profiler**. Hit **Record**, perform the slow interaction (typing in a filter box, switching tabs), and stop. The **Flamegraph** shows each component's render duration per commit (gray = skipped, yellow/orange = slower), while the **Ranked chart** sorts components from slowest to fastest. Enable **Record why each component rendered while profiling** to inspect exact causes (`Props changed`, `State changed`, `Hooks changed`, or `Parent rendered`). Always validate real bottlenecks against a **production build**, because development builds and `StrictMode` double-invocation inflate render timings significantly.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "لا تعلّق على كل إعادة عرض، بل على التفاعل البطيء",
            en: "Optimize slow interactions, not re-render counts",
          },
          body: {
            ar: "إذا أعاد React عرض 30 مكوّنًا صغيرًا في أقل من 2 مللي ثانية، فهذه ليست مشكلة. ركّز جهدك فقط على التفاعلات التي يشعر المستخدم فيها بتأخير ملحوظ (أكثر من ~16 مللي ثانية للإطار أو ~100 مللي ثانية للاستجابة).",
            en: "If React re-renders 30 tiny components in under 2 ms, leave them alone. Focus only on interactions where users perceive lag (dropped frames beyond ~16 ms or sluggish responses past ~100 ms).",
          },
        },
      },
      {
        title: {
          ar: "التركيب المعماري قبل الحفظ المؤقت: إنزال الحالة وتمرير `children`",
          en: "Composition before memoization: push state down and lift `children`",
        },
        paragraphs: {
          ar: [
            "قبل أن تكتب سطرًا واحدًا من `React.memo` أو `useMemo`، يوصي توثيق `react.dev` بحل المشكلة عبر **التركيب (`Composition`)**. النمط الأول هو **إنزال الحالة للأسفل (`Push State Down`)**: إذا كانت حالة حقل البحث أو نافذة منبثقة (`modal`) مخزّنة في المكوّن الأب الكبير بجانب رسم بياني أو قائمة ثقيلة، فإن كل ضغطة مفتاح تعيد عرض القائمة الثقيلة. بنقل هذه الحالة إلى مكوّن فرعي مستقل (`SearchInput` أو `ModalTrigger`)، تصبح إعادة العرض محصورة داخل هذا المكوّن الصغير فقط.",
            "النمط الثاني هو **تمرير المحتوى الثابت كخاصية `children`** (أو أي `prop` من نوع `ReactNode`). إذا اضطر المكوّن الأب إلى امتلاك الحالة (مثل موضع التمرير أو لون الخلفية)، فافصل المكوّن الذي يتفاعل مع الحالة في غلاف مثل `ScrollTracker` واستقبل المحتوى الثقيل عبر `{children}`. لأن العنصر المُنشأ في JSX داخل الأب الأعلى يحتفظ **بنفس المرجع (`same object reference`)** عندما تتغيّر حالة `ScrollTracker` فقط، فإن React يتخطّى تلقائيًا إعادة تصيير `children` دون الحاجة إلى `React.memo`!",
          ],
          en: [
            "Before reaching for `React.memo` or `useMemo`, `react.dev` recommends solving re-renders structurally with **composition**. The first pattern is **pushing state down**: if a modal flag or text input state lives inside a huge dashboard component next to an expensive chart, every keystroke or toggle re-renders the chart. Moving that state into a small sibling/child component isolates re-renders to that small subtree.",
            "The second pattern is **lifting content up via `children`** (or another JSX prop). When a stateful wrapper truly needs to surround expensive UI—like tracking scroll position or hover color—pass the expensive tree in as `{children}` from its parent. Because the JSX element created by the outer parent keeps the **exact same object reference** when the wrapper's internal state changes, React automatically bails out of re-rendering `children` without any `React.memo`!",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useState, type ReactNode } from "react";

function ScrollSurface({ children }: { children: ReactNode }) {
  const [scrollY, setScrollY] = useState(0);

  return (
    <div
      onScroll={(e) => setScrollY(e.currentTarget.scrollTop)}
      className="h-96 overflow-auto"
    >
      <p className="sticky top-0 bg-white">الموضع / Scroll: {scrollY}px</p>
      {/* \`children\` keeps the same reference across scrollY updates */}
      {children}
    </div>
  );
}

function HeavyAnalyticsTree() {
  // رسم أو جدول مكلف بآلاف العقد
  return <section>Heavy Analytics Content</section>;
}

export function DashboardPage() {
  return (
    <ScrollSurface>
      <HeavyAnalyticsTree />
    </ScrollSurface>
  );
}`,
          expectedOutput: "الموضع / Scroll: 0px أعلى منطقة التمرير\nالتمرير ← يتحدث الرقم، وHeavy Analytics Content لا يُعاد عرضه",
          explanation: {
            ar: "عندما تتغيّر `scrollY` داخل `ScrollSurface`، لا يُعاد استدعاء `DashboardPage`، لذا يظل مرجع عنصر `<HeavyAnalyticsTree />` كما هو ويتخطّى React إعادة عرضه تلقائيًا.",
            en: "When `scrollY` updates inside `ScrollSurface`, `DashboardPage` does not re-run. The `<HeavyAnalyticsTree />` element reference stays identical, so React skips re-rendering it automatically.",
          },
        },
      },
      {
        title: {
          ar: "`React.memo` و`useMemo` و`useCallback`: متى تفيد ومتى تكون عبئًا؟",
          en: "`React.memo`, `useMemo`, and `useCallback`: benefits vs. overhead",
        },
        paragraphs: {
          ar: [
            "إذا لم ينجح التركيب وحده وبقي مكوّن مكلف يُعاد عرضه كثيرًا بنفس المدخلات، هنا تأتي أدوات الحفظ المؤقت اليدوية (`manual memoization`). تغلّف **`React.memo(Component)`** المكوّن ليُجري مقارنة سطحية (`Object.is`) بين الخصائص السابقة والجديدة؛ فإذا تطابقت كلها يتخطّى React إعادة التصيير. وتخزّن **`useMemo(() => compute(a, b), [a, b])`** ناتج حساب ثقيل (مثل تصفية أو فرز آلاف العناصر)، بينما تخزّن **`useCallback((id) => ..., [deps])`** مرجع الدالة نفسه بين عمليات العرض. لاحظ أن `useCallback(fn, deps)` ما هي إلا اختصار لـ`useMemo(() => fn, deps)`.",
            "ومع ذلك، الحفظ المؤقت **ليس مجانيًا**: كل استدعاء يستهلك ذاكرة إضافية لحفظ القيمة أو الدالة القديمة ومصفوفة الاعتماديات (`deps`)، ويُجري مقارنات في كل عملية عرض، ويُعقّد قراءة الشيفرة وصيانتها. والأخطر أنه **يُكسر بصمت** إذا مرّرت كائنًا أو مصفوفة أو دالة حرفية جديدة مثل `style={{ color: 'red' }}` أو `onClick={() => ...}` إلى مكوّن مغلّف بـ`React.memo` دون تثبيت مرجعها — عندها تدفع تكلفة المقارنة **وتكلفة** إعادة العرض معًا! استخدم `useCallback` غالبًا عند تمرير دالة إلى مكوّن مغلّف بـ`memo`، أو عندما تكون الدالة ضمن اعتماديات `useEffect`.",
          ],
          en: [
            "When composition alone isn't enough and profiling confirms an expensive render with identical inputs, manual memoization helps. **`React.memo(Component)`** wraps a component to skip re-rendering when all props are shallowly equal (`Object.is`). **`useMemo(() => compute(a, b), [a, b])`** caches the result of an expensive pure calculation (like sorting/filtering thousands of rows), and **`useCallback((id) => ..., [deps])`** preserves a function reference across renders (`useCallback(fn, deps)` is equivalent to `useMemo(() => fn, deps)`).",
            "Memoization is **not free**. It allocates memory for cached values and dependency arrays, runs comparisons on every render, and adds cognitive overhead. Worse, it **breaks silently** if you pass an unstable inline object (`style={{ color: 'red' }}`) or inline callback (`onClick={() => ...}`) to a `React.memo` child—leaving you paying for both the shallow comparison **and** the full re-render. Reserve `useCallback` primarily for callbacks passed to memoized children or listed in effect dependencies.",
          ],
        },
        table: {
          title: {
            ar: "متى تستخدم كل أداة تحسين في React؟",
            en: "Choosing the right React performance tool",
          },
          headers: {
            ar: ["الأداة", "ما الذي تتخطّاه؟", "متى تستخدمها؟", "متى تتجنّبها؟"],
            en: ["Tool", "What it skips", "Best used when", "Avoid when"],
          },
          rows: [
            {
              cellsAr: [
                "التركيب (`children` / إنزال الحالة)",
                "إعادة عرض الأشجار الفرعية هيكليًا",
                "كخيار أول دائمًا قبل `memo`",
                "لا توجد تقريبًا؛ هو النمط الأنظف",
              ],
              cellsEn: [
                "Composition (`children` / push state down)",
                "Subtree re-renders structurally",
                "Always first, before reaching for `memo`",
                "Rarely; it is the cleanest pattern",
              ],
            },
            {
              cellsAr: [
                "`React.memo`",
                "إعادة عرض المكوّن عند ثبات `props`",
                "مكوّن بطيء يُعاد عرضه كثيرًا بنفس الخصائص",
                "مكوّنات سريعة أصلًا أو تتغيّر خصائصها كل عرض",
              ],
              cellsEn: [
                "`React.memo`",
                "Component re-render when props are unchanged",
                "Expensive component re-rendered frequently with same props",
                "Cheap components or props that change every render",
              ],
            },
            {
              cellsAr: [
                "`useMemo`",
                "إعادة تنفيذ حساب ثقيل / إنشاء مرجع جديد",
                "حساب بطيء (فرز/تصفية آلاف العناصر) أو قيمة لمكوّن `memo`",
                "عمليات حسابية بسيطة مثل جمع أو دمج نصّين",
              ],
              cellsEn: [
                "`useMemo`",
                "Re-running expensive calculation / object recreation",
                "Slow computation (sorting/filtering large lists) or memoized child prop",
                "Trivial work like string concatenation or small arrays",
              ],
            },
            {
              cellsAr: [
                "`useCallback`",
                "إنشاء مرجع دالة جديد بين العروض",
                "تمرير دالة لمكوّن `React.memo` أو استخدامها في `useEffect`",
                "دالة تُمرَّر لعنصر DOM أصلي مثل `<button onClick={...}>`",
              ],
              cellsEn: [
                "`useCallback`",
                "Recreating a function reference between renders",
                "Passing to a `React.memo` child or Effect dependency array",
                "Passing directly to native DOM elements like `<button>`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التصيير المتزامن: `useTransition` و`useDeferredValue`",
          en: "Concurrent rendering: `useTransition` and `useDeferredValue`",
        },
        paragraphs: {
          ar: [
            "ماذا لو كان التحديث نفسه ثقيلًا حقًا — مثل تصفية جدول من 10,000 صف أو التبديل إلى تبويب مليء بالرسوم البيانية — وليس لديك حساب غير ضروري يمكن تخطّيه؟ في React 18 و19، يتيح **التصيير المتزامن (`Concurrent Rendering`)** تقسيم التحديثات إلى **عاجلة (`urgent`)** مثل الكتابة والنقر، و**انتقالية غير عاجلة (`transitions`)** يمكن مقاطعتها إذا كتب المستخدم حرفًا جديدًا.",
            "يمنحك **`const [isPending, startTransition] = useTransition()`** دالة `startTransition` تغلّف تحديث الحالة غير العاجل (مثل `setFilterQuery(next)` أو `setTab('posts')`) مع حالة **`isPending`** لعرض مؤشر انتظار لطيف دون حجب الواجهة. أما **`const deferredQuery = useDeferredValue(query)`** فتُستخدم عندما **لا تتحكم** في دالة `setState` (مثلاً القيمة تأتي كـ`prop`)؛ فيعيد React تصيير الواجهة فورًا بالقيمة الجديدة للمدخل ثم يؤجّل إعادة تصيير القائمة الثقيلة بالقيمة `deferredQuery` في الخلفية (وفي React 19 يدعم `useDeferredValue` معاملًا ثانيًا اختياريًا `initialValue`). تذكّر: في `useTransition`، يجب تحديث حالة حقل الإدخال **خارج** `startTransition` حتى يظل الإدخال لحظيًا.",
          ],
          en: [
            "What if the work itself is genuinely heavy—filtering 10,000 rows or switching to a chart-heavy tab—with nothing left to skip? In React 18 and 19, **Concurrent Rendering** lets you separate **urgent updates** (typing, clicking) from **non-urgent transitions** that React can interrupt and discard when newer input arrives.",
            "**`const [isPending, startTransition] = useTransition()`** gives you `startTransition` to wrap the non-urgent state update (e.g. `setFilter(next)` or `setTab('posts')`) plus an **`isPending`** boolean for subtle loading feedback while keeping the UI responsive. **`const deferredValue = useDeferredValue(value)`** shines when you **don't own** the `setState` call (for instance, `value` arrives as a prop): React renders urgently with the latest input and schedules the expensive subtree with the deferred value in the background (React 19 also accepts an optional `initialValue` second argument). Keep the controlled `<input>` update **outside** `startTransition` so keystrokes never lag.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useDeferredValue, useMemo, useState, useTransition } from "react";

type Item = { id: string; title: string };

export function ResponsiveCatalog({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"all" | "featured">("all");
  const [isPending, startTransition] = useTransition();

  // إبقاء الحقل سريعًا؛ والتصفية الثقيلة تقرأ البحث المؤجل
  const deferredQuery = useDeferredValue(query);

  const visibleItems = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return items.filter((item) => item.title.toLowerCase().includes(q));
  }, [items, deferredQuery]);

  function handleTabChange(nextTab: "all" | "featured") {
    startTransition(() => {
      setTab(nextTab);
    });
  }

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحث في الدروس / Search lessons..."
      />
      <button type="button" onClick={() => handleTabChange("featured")}>
        {isPending ? "جاري التحديث..." : "المميزة / Featured"}
      </button>
      <p aria-live="polite">
        {tab === "all" ? "الكل" : "المميزة"}: {visibleItems.length}
      </p>
    </div>
  );
}`,
          expectedOutput: "الكل: <عدد المطابق> ← كتابة في البحث تُصفّي دون تجميد الحقل\nنقر المميزة ← جاري التحديث... ثم المميزة: <عدد>",
          explanation: {
            ar: "`setQuery` يعمل فورًا كـتحديث عاجل، بينما تقرأ عملية التصفية الثقيلة `deferredQuery` كي لا يتجمّد حقل النص. أما تبديل التبويب فمغلّف بـ`startTransition` مع عرض حالة `isPending`.",
            en: "`setQuery` runs immediately as an urgent update, while the heavy filter consumes `deferredQuery` so typing stays fluid. Tab switching is wrapped in `startTransition` with an `isPending` indicator.",
          },
        },
      },
      {
        title: {
          ar: "نظرة على React Compiler وتقسيم الحزمة عبر `React.lazy`",
          en: "React Compiler overview and code splitting with `React.lazy`",
        },
        paragraphs: {
          ar: [
            "**React Compiler** هو مترجم في وقت البناء (`build-time compiler`) يقدّمه فريق React لأتمتة الحفظ المؤقت تلقائيًا في مكوّناتك وخطافاتك (`Hooks`)، مما يغنيك عن كتابة معظم `React.memo` و`useMemo` و`useCallback` يدويًا. يعمل المترجم بأمان فقط عندما تلتزم شيفرتك بـ**قواعد React (`Rules of React`)** وأهمها **النقاء (`Purity`)**: لا تعدّل `props` أو `state` أو قيمًا خارجية أثناء العرض، واستدعِ الـ Hooks دائمًا في المستوى الأعلى. وعندما يكتشف المترجم (أو قواعد lint المدمجة في `eslint-plugin-react-hooks`) مخالفة لهذه القواعد، يتخطّى تحسين ذلك المكوّن بأمان بدلًا من كسر السلوك. وبصدق عن حالته: React Compiler مستقر بإصدار 1.0 منذ أكتوبر 2025 ويعمل في الإنتاج لدى Meta، لكنه ليس جزءًا من حزمة `react` ولا يعمل تلقائيًا؛ تفعّله اختياريًا عبر إضافة بناء (`babel-plugin-react-compiler` أو خيار `reactCompiler` في Next.js، وهو معطّل افتراضيًا هناك)، ويُنصح بتفعيله تدريجيًا مع متابعة تحذيرات ESLint قبل تعميمه على كامل المشروع.",
            "أخيرًا، أحد أكبر مكاسب الأداء الحقيقية لا يتعلق بعدد عمليات العرض أصلًا، بل بـ**حجم ملف JavaScript الأولي**. عبر **`React.lazy(() => import('./HeavyChart'))`** مع حدود **`<Suspense fallback={...}>`**، يمكنك تأجيل تحميل الشيفرة الخاصة بالمسارات الثانوية أو النوافذ الثقيلة أو محررات الشيفرة حتى يحتاجها المستخدم فعليًا. احرص دائمًا على تعريف `React.lazy(...)` **في مستوى الوحدة (`module scope`)** خارج دالة المكوّن؛ لأن تعريفه داخل المكوّن يعيد إنشاء المكوّن الكسول في كل عرض ويفقد حالته.",
          ],
          en: [
            "The **React Compiler** is a build-time tool from the React team that automatically memoizes components and hooks so you rarely have to write manual `React.memo`, `useMemo`, or `useCallback`. It relies on the **Rules of React**—especially **component purity**: never mutate props, state, or external values during render, and call hooks only at the top level. When the compiler encounters impure code, it safely skips optimizing that component instead of introducing bugs. Honestly on status: React Compiler is stable at 1.0 since October 2025 and runs in production at Meta, but it is not part of the `react` package and never runs automatically; you opt in via a build plugin (`babel-plugin-react-compiler`, or Next.js's `reactCompiler` option, off by default there), ideally rolling out gradually with the lint rules in `eslint-plugin-react-hooks` flagging violations early.",
            "Finally, one of the biggest real-world wins isn't fewer re-renders at all—it's shipping **less initial JavaScript**. Using **`React.lazy(() => import('./HeavyChart'))`** wrapped in **`<Suspense fallback={...}>`** defers downloading heavy routes, modals, or editors until the user actually needs them. Always declare `React.lazy(...)` at **module scope** (outside any component function); calling it inside render recreates the lazy wrapper every render and resets its state.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { lazy, Suspense, useState } from "react";

// معلن في نطاق الوحدة لتبقى هويته ثابتة عبر العروض
const MarkdownEditor = lazy(() => import("./MarkdownEditor"));

export function LessonComposer() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setOpen((prev) => !prev)}>
        {open ? "إخفاء المحرّر / Hide editor" : "فتح المحرّر / Open editor"}
      </button>

      {open && (
        <Suspense fallback={<p>جاري تحميل المحرّر... / Loading editor...</p>}>
          <MarkdownEditor />
        </Suspense>
      )}
    </div>
  );
}`,
          expectedOutput: "ابتداءً: [فتح المحرّر / Open editor] فقط\nالنقر ← جاري تحميل المحرّر... ثم المحرّر نفسه",
          explanation: {
            ar: "لا يُحمَّل ملف `MarkdownEditor` من الشبكة إلا بعد أن ينقر المستخدم لفتحه، ويعرض `<Suspense>` حالة انتظار واضحة أثناء التنزيل.",
            en: "`MarkdownEditor` is fetched only after the user opens it, and `<Suspense>` shows an accessible fallback while the chunk downloads.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `useMemo` أو `useCallback` في كل مكان بدون قياس",
          en: "Wrapping everything in `useMemo` / `useCallback` without profiling",
        },
        body: {
          ar: "الحفظ المؤقت المفرط يستهلك ذاكرة ويزيد تعقيد الشيفرة دون فائدة ملموسة، بل قد يجعل المكوّنات البسيطة أبطأ قليلًا. قِس أولًا عبر React DevTools Profiler.",
          en: "Blanket memoization adds memory pressure, dependency bugs, and cognitive overhead—and can even slow down trivial renders. Profile first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تمرير كائن أو دالة جديدة إلى مكوّن مغلّف بـ`React.memo`",
          en: "Passing inline objects or functions to a `React.memo` child",
        },
        body: {
          ar: "كتابة `options={{ sort: 'asc' }}` أو `onSave={() => save()}` تُنتج مرجعًا جديدًا في كل عرض، ما يُبطل فائدة `React.memo` بالكامل.",
          en: "Writing `options={{ sort: 'asc' }}` or `onSave={() => save()}` creates a fresh reference every render, silently defeating `React.memo`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استدعاء `React.lazy(...)` داخل دالة المكوّن",
          en: "Declaring `React.lazy(...)` inside a component body",
        },
        body: {
          ar: "تعريف `lazy` داخل المكوّن يُنشئ نوع مكوّن جديد في كل إعادة عرض، مما يدمّر حالة الأبناء ويُعيد التحميل في كل مرة. ضعه دائمًا في أعلى الملف.",
          en: "Calling `lazy()` inside a component produces a new component type on every render, resetting child state and re-triggering fallbacks. Always declare it at module top level.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عزل إعادة العرض عبر التركيب (`children`) بدون `React.memo`",
          en: "Exercise 1: Isolate re-renders with `children` instead of `React.memo`",
        },
        prompt: {
          ar: "لديك مكوّن صفحة يجمع حالة `themeColor` (تتغيّر مع زر تبديل) بجانب مكوّن ثقيل `<CourseMap />`. أعد هيكلته بحيث لا يُعاد تصيير `<CourseMap />` عند تغيير `themeColor` دون استخدام `React.memo`.",
          en: "You have a page component holding `themeColor` state alongside an expensive `<CourseMap />`. Refactor it so changing `themeColor` never re-renders `<CourseMap />`, without using `React.memo`.",
        },
        requirements: {
          ar: [
            "انقل حالة `themeColor` إلى مكوّن غلاف `ThemeFrame` يستقبل `{children}`.",
            "أبقِ `<CourseMap />` داخل المكون الأب الأعلى `CoursePage`.",
          ],
          en: [
            "Move `themeColor` state into a `ThemeFrame` wrapper that accepts `{children}`.",
            "Keep `<CourseMap />` rendered inside the outer `CoursePage`.",
          ],
        },
        hint: {
          ar: "أنشئ `function ThemeFrame({ children }: { children: ReactNode })` وضع فيه `useState` وزر التبديل، ثم لفّ `<CourseMap />` به.",
          en: "Create `function ThemeFrame({ children }: { children: ReactNode })` holding the state and toggle button, then wrap `<CourseMap />` inside it.",
        },
        solution: {
          language: "TSX",
          code: `import { useState, type ReactNode } from "react";

function ThemeFrame({ children }: { children: ReactNode }) {
  const [accent, setAccent] = useState<"blue" | "teal">("blue");

  return (
    <div data-accent={accent} className="space-y-4">
      <button
        type="button"
        onClick={() => setAccent((c) => (c === "blue" ? "teal" : "blue"))}
      >
        تبديل اللون / Toggle accent ({accent})
      </button>
      {children}
    </div>
  );
}

function CourseMap() {
  return <section>Heavy Interactive Course Map</section>;
}

export function CoursePage() {
  return (
    <ThemeFrame>
      <CourseMap />
    </ThemeFrame>
  );
}`,
          explanation: {
            ar: "عند النقر على الزر يتغيّر `accent` داخل `ThemeFrame` فقط؛ ويحتفظ `children` بنفس المرجع القادم من `CoursePage` فيتخطّى React إعادة عرض `CourseMap` تمامًا.",
            en: "Clicking the button updates state only inside `ThemeFrame`. Because `children` keeps the same reference created by `CoursePage`, React skips re-rendering `CourseMap`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تأجيل تحميل نافذة تقارير ثقيلة بـ`React.lazy`",
          en: "Exercise 2: Lazy-load a heavy report panel with `React.lazy`",
        },
        prompt: {
          ar: "اجعل المكوّن `AnalyticsReport` يُحمَّل عند الطلب فقط عند ضغط زر «عرض التقرير»، مع إظهار رسالة تحميل واضحة أثناء التنزيل.",
          en: "Load `AnalyticsReport` on demand only when the user clicks 'Show report', displaying a clear loading message while fetching.",
        },
        hint: {
          ar: "عرّف `const AnalyticsReport = lazy(() => import('./AnalyticsReport'))` خارج المكوّن ولفّه داخل `<Suspense fallback={...}>`.",
          en: "Declare `const AnalyticsReport = lazy(() => import('./AnalyticsReport'))` at module scope and wrap it inside `<Suspense fallback={...}>`.",
        },
        solution: {
          language: "TSX",
          code: `import { lazy, Suspense, useState } from "react";

const AnalyticsReport = lazy(() => import("./AnalyticsReport"));

export function ReportToggle() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setShow(true)}>
        عرض التقرير / Show report
      </button>
      {show && (
        <Suspense fallback={<p role="status">جاري التحميل... / Loading...</p>}>
          <AnalyticsReport />
        </Suspense>
      )}
    </div>
  );
}`,
          explanation: {
            ar: "تعريف `AnalyticsReport` على مستوى الوحدة مع `<Suspense>` يقلّل الحزمة الأولية ويضمن عرض رسالة حالة متاحة أثناء التحميل.",
            en: "Keeping `AnalyticsReport` at module scope inside `<Suspense>` shrinks the initial bundle and shows an accessible status fallback during load.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يعيد React عرض المكوّن وأبنائه افتراضيًا عند تغيّر حالته أو `Context` يقرؤه؛ وليست كل إعادة عرض مشكلة أداء.",
      "قِس الاختناقات الحقيقية دائمًا باستخدام React DevTools Profiler (الـ Flamegraph وRanked chart) قبل التحسين.",
      "ابدأ بالتركيب (إنزال الحالة وتمرير `children`) قبل إضافة `React.memo` أو `useMemo` أو `useCallback`.",
      "استخدم `useTransition` و`useDeferredValue` لإبقاء التفاعلات العاجلة سريعة أثناء التحديثات الثقيلة.",
      "يؤتمت React Compiler الحفظ المؤقت عند التزام الشيفرة بالنقاء (`purity`)، ويقلّص `React.lazy` مع `Suspense` حجم الحزمة الأولية.",
    ],
    takeawaysEn: [
      "React re-renders a component and its descendants when its state or consumed Context changes; not every re-render is slow.",
      "Always profile real slow interactions with React DevTools Profiler before adding optimizations.",
      "Prefer structural composition (pushing state down and passing `children`) before manual memoization.",
      "Use `useTransition` and `useDeferredValue` to keep urgent input responsive during heavy updates.",
      "React Compiler automates memoization for pure code, while `React.lazy` + `Suspense` trims the initial bundle.",
    ],
    glossary: [
      {
        term: "Re-render vs. Commit",
        definition: {
          ar: "إعادة العرض تستدعي دالة المكوّن لحساب الشجرة الجديدة، أما الـ Commit فهو تطبيق الفروق الفعلية على DOM.",
          en: "Re-rendering calls your component function to compute the next tree; committing applies actual changes to the DOM.",
        },
      },
      {
        term: "Memoization",
        definition: {
          ar: "تخزين ناتج حساب أو مكوّن مؤقتًا لتجنّب إعادة تنفيذه إذا لم تتغيّر مدخلاته.",
          en: "Caching the result of a computation or rendered component to skip work when its inputs have not changed.",
        },
      },
      {
        term: "Transition (`useTransition`)",
        definition: {
          ar: "تحديث حالة منخفض الأولوية يمكن لـ React مقاطعته لإعطاء الأولوية لتفاعلات المستخدم العاجلة.",
          en: "A non-urgent state update that React can interrupt so urgent user input stays responsive.",
        },
      },
      {
        term: "React Compiler",
        definition: {
          ar: "مترجم وقت بناء يضيف الحفظ المؤقت تلقائيًا للمكوّنات النقية دون الحاجة إلى `useMemo`/`useCallback`/`memo` يدويًا.",
          en: "A build-time compiler that automatically memoizes pure React components and hooks without manual wrappers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useDeferredValue, useMemo, useState, useTransition } from "react";

type CourseItem = { id: string; title: string; level: "beginner" | "advanced" };

const SAMPLE_ITEMS: CourseItem[] = [
  { id: "1", title: "React Basics", level: "beginner" },
  { id: "2", title: "Hooks & Effects", level: "beginner" },
  { id: "3", title: "Performance & Profiler", level: "advanced" },
  { id: "4", title: "React Compiler", level: "advanced" },
];

export function CourseFilterWorkbench() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<"all" | "beginner" | "advanced">("all");
  const [isPending, startTransition] = useTransition();

  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return SAMPLE_ITEMS.filter((item) => {
      const matchesLevel = level === "all" || item.level === level;
      const matchesText = item.title.toLowerCase().includes(q);
      return matchesLevel && matchesText;
    });
  }, [deferredQuery, level]);

  function handleLevelChange(next: "all" | "beginner" | "advanced") {
    startTransition(() => setLevel(next));
  }

  return (
    <section aria-label="Course filter workbench" className="space-y-3">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter courses..."
      />
      <div className="flex gap-2">
        {(["all", "beginner", "advanced"] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            aria-pressed={level === lvl}
            onClick={() => handleLevelChange(lvl)}
          >
            {lvl}
          </button>
        ))}
      </div>
      {isPending && <p role="status">Updating list...</p>}
      <ul>
        {filtered.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما هي الخطوة الأولى الصحيحة قبل إضافة `React.memo` أو `useMemo` لتحسين أداء مكوّن؟",
        questionEn:
          "What is the recommended first step before adding `React.memo` or `useMemo`?",
        optionsAr: [
          "لفّ جميع المكوّنات في المشروع بـ`React.memo` احتياطيًا.",
          "قياس التفاعل البطيء باستخدام React DevTools Profiler لتحديد السبب الفعلي.",
          "تحويل كل `useState` إلى متغيرات عامة خارج React.",
          "إزالة `Suspense` من كامل التطبيق.",
        ],
        optionsEn: [
          "Wrap every component in the app with `React.memo` preemptively.",
          "Measure the slow interaction with React DevTools Profiler to identify the actual bottleneck.",
          "Replace every `useState` with global variables outside React.",
          "Remove `Suspense` from the entire application.",
        ],
        answer: 1,
        explanationAr:
          "بدون قياس فعلي في الـ Profiler قد تُضيف تعقيدًا وحفظًا مؤقتًا في مواضع ليست بطيئة أصلًا، وتُهمل السبب الحقيقي.",
        explanationEn:
          "Without profiling first, you risk adding complexity to fast code while missing the real bottleneck.",
      },
      {
        questionAr:
          "لماذا يتخطّى React عادةً إعادة تصيير `children` عندما تتغيّر حالة داخل مكوّن غلاف مثل `ScrollSurface`؟",
        questionEn:
          "Why does React typically skip re-rendering `children` when state updates inside a wrapper component like `ScrollSurface`?",
        optionsAr: [
          "لأن React يمنع `children` من التحديث في أي حال.",
          "لأن الخاصية `children` أُنشئت داخل الأب الأعلى فاحتفظت بنفس مرجع الكائن بين تحديثات الغلاف.",
          "لأن `ScrollSurface` لا يستخدم `useEffect`.",
          "لأن React يغلّف `children` تلقائيًا بـ`React.lazy`.",
        ],
        optionsEn: [
          "Because React forbids `children` from ever updating.",
          "Because the `children` element was created by the outer parent and retains the same object reference across wrapper updates.",
          "Because `ScrollSurface` does not use `useEffect`.",
          "Because React automatically wraps `children` in `React.lazy`.",
        ],
        answer: 1,
        explanationAr:
          "عند تغيّر حالة `ScrollSurface` لا يُعاد استدعاء الأب الأعلى، لذا يكون مرجع `children` متطابقًا تمامًا، فيتخطّى React إعادة تصييره دون `memo`.",
        explanationEn:
          "When `ScrollSurface` updates, its parent does not re-render, so the `children` element reference is unchanged and React bails out automatically.",
      },
      {
        questionAr: "ما الفرق الرئيسي بين `useTransition` و`useDeferredValue`؟",
        questionEn:
          "What is the key difference between `useTransition` and `useDeferredValue`?",
        optionsAr: [
          "`useTransition` تعمل فقط في Next.js، بينما `useDeferredValue` في Vite.",
          "`useDeferredValue` تُلغي عرض المكوّن تمامًا عند البطء.",
          "`useTransition` تغلّف استدعاء `setState` الذي تملكه وتمنحك `isPending`، بينما `useDeferredValue` تؤجّل قيمة لا تتحكم بتحديثها.",
          "كلاهما يمنع React من تنفيذ أي عملية حسابية على الخادم.",
        ],
        optionsEn: [
          "`useTransition` only works in Next.js, while `useDeferredValue` is for Vite.",
          "`useDeferredValue` unmounts the component when slow.",
          "`useTransition` wraps a `setState` call you own and provides `isPending`, while `useDeferredValue` defers a value you don't control updating.",
          "Both prevent React from running any code on the server.",
        ],
        answer: 2,
        explanationAr:
          "استخدم `useTransition` عندما تستطيع لفّ دالة تحديث الحالة داخل `startTransition`، و`useDeferredValue` عندما تستقبل قيمة جاهزة (مثلاً عبر `props`).",
        explanationEn:
          "Use `useTransition` when you control the state setter you want to mark non-urgent, and `useDeferredValue` when you only receive a value (such as a prop).",
      },
      {
        questionAr:
          "ما الشرط الجوهري الذي يعتمد عليه React Compiler لإضافة الحفظ المؤقت تلقائيًا بأمان؟",
        questionEn:
          "What core requirement does React Compiler rely on to safely apply automatic memoization?",
        optionsAr: [
          "الالتزام بقواعد React ونقاء المكوّنات (`purity`) وعدم تعديل `props`/`state` أثناء العرض.",
          "كتابة كل المكوّنات كأصناف (`Class Components`).",
          "استخدام `React.lazy` داخل كل دالة مكوّن.",
          "إزالة TypeScript من المشروع.",
        ],
        optionsEn: [
          "Following the Rules of React and component purity (no mutating props/state during render).",
          "Writing all components as class components.",
          "Calling `React.lazy` inside every component function.",
          "Removing TypeScript from the project.",
        ],
        answer: 0,
        explanationAr:
          "يعتمد المترجم على افتراض أن المكوّنات نقية وتلتزم بقواعد React؛ وعند رصد مخالفة يتخطّى تحسين ذلك المكوّن بأمان.",
        explanationEn:
          "The compiler assumes pure components following the Rules of React; if it detects a violation, it safely skips optimizing that component.",
      },
    ],
  },
  {
    slug: "testing-accessibility-security",
    titleAr:
      "الاختبارات وإتاحة الوصول والأمان في React: فلسفة React Testing Library، قائمة a11y، والحماية من XSS",
    titleEn:
      "Testing, accessibility, and security in React: RTL philosophy, a11y checklist, and XSS defense",
    summaryAr:
      "كتابة اختبارات تركّز على سلوك المستخدم الحقيقي بفلسفة React Testing Library (`getByRole` و`getByLabelText` و`userEvent` بدل تفاصيل التنفيذ)، اختبار الواجهات غير المتزامنة عبر `findBy*` و`waitFor`، تطبيق قائمة إتاحة الوصول الأساسية (العناصر الدلالية، استعادة التركيز، التنقل بلوحة المفاتيح، و`aria-live`)، وقواعد أمان React الأساسية: التهريب التلقائي ضد XSS مقابل `dangerouslySetInnerHTML` مع `DOMPurify`، حظر روابط `javascript:`، تجنّب نشر `props` غير الموثوقة، ومنع تسريب الأسرار في حزمة العميل و`NEXT_PUBLIC_*`.",
    summaryEn: [
      "Write user-centric tests with React Testing Library (`getByRole`, `getByLabelText`, `userEvent`, avoiding implementation details), test async UI with `findBy*` and `waitFor`, apply a practical React accessibility checklist (semantic HTML, focus restoration, keyboard navigation, `aria-live`), and enforce React security essentials: automatic XSS escaping vs. `dangerouslySetInnerHTML` + `DOMPurify`, blocking `javascript:` URLs, avoiding untrusted prop spreading, and never shipping secrets in client bundles / `NEXT_PUBLIC_*`.",
    ].join(" "),
    duration: "95 دقيقة",
    source: "https://react.dev/reference/react-dom/components/common",
    prerequisitesAr: [
      "بناء النماذج والأحداث والحالات غير المتزامنة في React 19.",
      "معرفة أساسيات HTML الدلالية وأساسيات `async/await` في JavaScript.",
    ],
    prerequisitesEn: [
      "Building forms, event handlers, and async state in React 19.",
      "Familiarity with semantic HTML elements and JavaScript `async/await`.",
    ],
    objectivesAr: [
      "كتابة اختبارات مكوّنات موثوقة تحاكي استخدام المستخدم الحقيقي باستخدام `getByRole` و`getByLabelText` و`userEvent`.",
      "اختبار حالات التحميل والنجاح والخطأ غير المتزامنة باستخدام `findBy*` و`waitFor`.",
      "تطبيق قائمة فحص إتاحة الوصول في React: الدلالة، التركيز، لوحة المفاتيح، ومناطق `aria-live`.",
      "حماية تطبيقات React من ثغرات XSS وروابط `javascript:` وتسريب الأسرار عبر حزمة العميل أو `NEXT_PUBLIC_*`.",
    ],
    objectivesEn: [
      "Write resilient component tests matching real user behavior with `getByRole`, `getByLabelText`, and `userEvent`.",
      "Test async loading, success, and error flows cleanly using `findBy*` and `waitFor`.",
      "Apply a React accessibility checklist covering semantics, focus restoration, keyboard navigation, and `aria-live`.",
      "Defend React apps against XSS, `javascript:` URLs, untrusted prop spreading, and leaking secrets in client bundles / `NEXT_PUBLIC_*`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "اختبارات موجّهة للمستخدم: فلسفة React Testing Library",
          en: "User-centric testing: the React Testing Library philosophy",
        },
        paragraphs: {
          ar: [
            "تقوم فلسفة **React Testing Library (RTL)** على مبدأ ذهبي: *كلما أشبه اختبارُك طريقة استخدام المستخدم الحقيقي لتطبيقك، زادت الثقة التي يمنحك إياها*. هذا يعني أننا لا نختبر **تفاصيل التنفيذ الداخلية (`implementation details`)** مثل أسماء متغيرات `useState`، أو استدعاء دالة داخلية، أو محددات CSS مثل `.btn-primary` أو `container.querySelector(...)`؛ لأن إعادة هيكلة المكوّن مع بقاء سلوكه صحيحًا ستكسر تلك الاختبارات الهشّة دون سبب حقيقي.",
            "ابدأ دائمًا بالاستعلامات التي تعكس ما يراه المستخدم وتقرؤه قارئات الشاشة: أولًا **`getByRole`** (مثل `getByRole('button', { name: /حفظ|save/i })`)، ثم **`getByLabelText`** لحقول النماذج، ثم `getByText`، واجعل `getByTestId` الملاذ الأخير فقط. وعند محاكاة التفاعل، استخدم **`@testing-library/user-event`** عبر `const user = userEvent.setup()` واستدعاء `await user.click(...)` و`await user.type(...)` بدلًا من `fireEvent`؛ لأن `userEvent` يُطلق تسلسل الأحداث الكامل الذي يُطلقه المتصفح الحقيقي (تركيز، ضغط مفتاح، إدخال، تحرير).",
          ],
          en: [
            "**React Testing Library (RTL)** centers on one guiding principle: *the more your tests resemble the way your software is used, the more confidence they can give you*. That means avoiding **implementation details** such as internal `useState` variable names, private helper calls, CSS class selectors, or `container.querySelector(...)`—tests coupled to internals break during harmless refactors.",
            "Always prefer queries that mirror how users and screen readers locate controls: **`getByRole`** first (e.g. `getByRole('button', { name: /save/i })`), then **`getByLabelText`** for form inputs, then `getByText`, leaving `getByTestId` as a last resort. For interactions, use **`@testing-library/user-event`** (`const user = userEvent.setup()`, then `await user.click(...)` / `await user.type(...)`) instead of `fireEvent`, because `userEvent` simulates the full sequence of real browser events (focus, keydown, input, keyup).",
          ],
        },
        table: {
          title: {
            ar: "ترتيب أولوية الاستعلامات في React Testing Library",
            en: "Query priority in React Testing Library",
          },
          headers: {
            ar: ["الأولوية", "الاستعلام", "الاستخدام المثالي"],
            en: ["Priority", "Query", "Best used for"],
          },
          rows: [
            {
              cellsAr: [
                "1 (الأفضل)",
                "`getByRole('button', { name })`",
                "الأزرار، الروابط، العناوين، مربعات الاختيار",
              ],
              cellsEn: [
                "1 (Best)",
                "`getByRole('button', { name })`",
                "Buttons, links, headings, checkboxes, dialogs",
              ],
            },
            {
              cellsAr: [
                "2",
                "`getByLabelText(/email/i)`",
                "حقول النماذج المرتبطة بـ`<label>`",
              ],
              cellsEn: [
                "2",
                "`getByLabelText(/email/i)`",
                "Form inputs associated with a `<label>`",
              ],
            },
            {
              cellsAr: [
                "3",
                "`getByText(...)`",
                "النصوص الثابتة أو رسائل الحالة غير التفاعلية",
              ],
              cellsEn: [
                "3",
                "`getByText(...)`",
                "Non-interactive text content and status messages",
              ],
            },
            {
              cellsAr: [
                "الملاذ الأخير",
                "`getByTestId(...)`",
                "عنصر ديناميكي بلا دور أو نص مميز بعد استنفاد الخيارات أعلاه",
              ],
              cellsEn: [
                "Last resort",
                "`getByTestId(...)`",
                "Dynamic elements with no accessible role or text",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اختبار الواجهات غير المتزامنة (`findBy*` و`waitFor`)",
          en: "Testing asynchronous UI (`findBy*` and `waitFor`)",
        },
        paragraphs: {
          ar: [
            "معظم ميزات الويب الحقيقية غير متزامنة: تضغط زر «إرسال»، يظهر مؤشر تحميل، يعود رد الشبكة، ثم تظهر رسالة نجاح أو خطأ. إذا استخدمت `getByText` فورًا بعد النقر، سيفشل الاختبار لأن النتيجة لم تُرسم بعد. الحل الصحيح في RTL هو عائلة **`findBy*`** (مثل `await screen.findByRole('status')` أو `await screen.findByText(/تم الحفظ/i)`) التي تجمع بين `getBy*` و`waitFor` وتنتظر تلقائيًا ظهور العنصر حتى مهلة افتراضية.",
            "استخدم **`waitFor(() => expect(...))`** للتحقّق من تأكيدات لا تقع في `findBy*` (مثل التأكّد من استدعاء `onSubmit` أو اختفاء رسالة تحميل). وتجنّب تمامًا `setTimeout` الثابتة داخل الاختبارات لأنها بطيئة وهشّة. ولإبقاء الاختبارات سريعة ومستقلة عن الإنترنت، زيّف طبقة الشبكة فقط (مثل `vi.spyOn(globalThis, 'fetch')` أو MSW) واختبر دائمًا المسارات الثلاثة: التحميل، النجاح، وفشل الطلب.",
          ],
          en: [
            "Real UIs are asynchronous: a user submits a form, sees a loading indicator, waits for a network response, and then sees success or error feedback. Calling `getByText` synchronously right after clicking fails because the element isn't in the DOM yet. Reach for **`findBy*`** queries (e.g. `await screen.findByRole('status')`), which automatically retry until the element appears or times out.",
            "Use **`waitFor(() => expect(...))`** for non-query assertions (such as checking that a mock callback was called or a spinner disappeared). Never rely on arbitrary `setTimeout` sleeps in tests. Mock only the network boundary (via MSW or `vi.spyOn(globalThis, 'fetch')`) so tests stay fast and deterministic, and cover loading, success, and error states.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { NewsletterForm } from "./NewsletterForm";

test("submits email and announces confirmation", async () => {
  const user = userEvent.setup();
  const onSubscribe = vi.fn().mockResolvedValue(undefined);

  render(<NewsletterForm onSubscribe={onSubscribe} />);

  const input = screen.getByLabelText(/email|البريد/i);
  await user.type(input, "student@sanad.academy");
  await user.click(screen.getByRole("button", { name: /subscribe|اشترك/i }));

  expect(onSubscribe).toHaveBeenCalledWith("student@sanad.academy");
  const status = await screen.findByRole("status");
  expect(status).toHaveTextContent(/subscribed|تم الاشتراك/i);
});`,
          expectedOutput: "$ vitest run\n✓ submits email and announces confirmation\n(onSubscribe استُدعي بـ student@sanad.academy وظهر تأكيد الاشتراك)",
          explanation: {
            ar: 'لا توجد أي إشارة إلى `useState` أو أسماء الأصناف؛ الاختبار يستخدم `getByLabelText` و`getByRole` و`userEvent` ثم ينتظر ظهور `role="status"` عبر `findByRole`.',
            en: "Zero references to `useState` or CSS classes: the test locates controls by label/role, drives them with `userEvent`, and awaits the live status region with `findByRole`.",
          },
        },
      },
      {
        title: {
          ar: "قائمة إتاحة الوصول في React (`a11y Checklist`)",
          en: "Practical React accessibility (`a11y`) checklist",
        },
        paragraphs: {
          ar: [
            "إتاحة الوصول ليست مجرّد إضافة خصائص `aria-*` عشوائية؛ القاعدة الأولى في ARIA هي *لا تستخدم ARIA إذا كان هناك عنصر HTML دلالي يؤدي الغرض*. استخدم `<button>` للأفعال، `<a>` للروابط، `<nav>`/`<main>`/`<header>` للمعالم (`landmarks`)، واربط كل حقل بـ`<label htmlFor={id}>` باستخدام **`useId()`** لضمان معرّفات فريدة حتى عند تكرار المكوّن في الصفحة. هذه التفاصيل نفسها هي التي تجعل اختبارات `getByRole` و`getByLabelText` تنجح بسلاسة!",
            'في المكوّنات الديناميكية (مثل النوافذ المنبثقة `Dialog` والقوائم المنسدلة والتنبيهات)، انتبه لثلاث ركائز: أولًا **التنقل بلوحة المفاتيح** (`Tab`/`Shift+Tab` للانتقال، `Escape` لإغلاق النوافذ، `Enter`/`Space` لتفعيل الأزرار). ثانيًا **إدارة واستعادة التركيز (`focus restoration`)**: عند فتح نافذة منبثقة انقل التركيز إلى أول عنصر تفاعلي بداخلها، وعند إغلاقها أعد التركيز إلى الزر الذي فتحها باستخدام `useRef` و`.focus()`. ثالثًا **المناطق الحية (`aria-live`)**: ضع رسائل الحالة العابرة في `<p role="status">` (تعادل `aria-live="polite"`) والأخطاء العاجلة في `<p role="alert">` كي تُعلنها قارئات الشاشة فورًا دون خطف التركيز.',
          ],
          en: [
            "Accessibility starts with native semantics—not scattering `aria-*` attributes everywhere. Use `<button>` for actions, `<a>` for navigation, `<main>`/`<nav>`/`<header>` for landmarks, and connect every input to `<label htmlFor={id}>` using **`useId()`** so IDs remain unique even when a component renders multiple times. Good semantics also make RTL `getByRole` / `getByLabelText` queries effortless.",
            'For dynamic widgets (dialogs, menus, live feedback), verify three essentials: **keyboard navigation** (`Tab`/`Shift+Tab`, `Escape` to dismiss, `Enter`/`Space` to activate), **focus restoration** (move focus inside a dialog when opened, and restore focus to the trigger button via `useRef` + `.focus()` when closed), and **live regions (`aria-live`)**: wrap routine status updates in `role="status"` (`aria-live="polite"`) and urgent errors in `role="alert"` so screen readers announce updates automatically without stealing focus.',
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useEffect, useRef, useState } from "react";

export function AccessibleModalDemo() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      closeRef.current?.focus();
    } else {
      triggerRef.current?.focus();
    }
  }, [open]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") setOpen(false);
  }

  return (
    <>
      <button ref={triggerRef} type="button" onClick={() => setOpen(true)}>
        فتح التفاصيل / Open details
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
          onKeyDown={handleKeyDown}
        >
          <h2 id="modal-heading">تفاصيل الدرس / Lesson details</h2>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)}>
            إغلاق / Close
          </button>
        </div>
      )}
    </>
  );
}`,
          expectedOutput: "[فتح التفاصيل / Open details] ← حوار «تفاصيل الدرس» والتركيز على [إغلاق]\nEscape أو إغلاق ← يختفي الحوار ويعود التركيز لزر الفتح",
          explanation: {
            ar: "تُدعم النافذة بدور `dialog` وعنوان مرتبط عبر `aria-labelledby` وإغلاق بمفتاح `Escape` واستعادة التركيز إلى زر الفتح عند الإغلاق.",
            en: 'The dialog exposes `role="dialog"` and `aria-labelledby`, closes on `Escape`, moves focus inside on open, and restores focus to the trigger on close.',
          },
        },
      },
      {
        title: {
          ar: "أساسيات الأمان في React: XSS، الروابط، نشر `props`، والأسرار",
          en: "React security essentials: XSS, URLs, prop spreading, and secrets",
        },
        paragraphs: {
          ar: [
            "يوفّر React **تهريبًا تلقائيًا (`automatic escaping`)** لأي نص يُعرض داخل JSX مثل `<p>{userComment}</p>`، ما يحميك افتراضيًا من هجمات حقن الشيفرة (**XSS**). لكن هذه الحماية تسقط فورًا إذا استخدمت **`dangerouslySetInnerHTML`** مع محتوى قادم من المستخدم أو من قاعدة البيانات؛ لذلك يجب دائمًا تطهير (`sanitize`) أي HTML خارجي أولًا باستخدام مكتبة موثوقة مثل **DOMPurify** (`DOMPurify.sanitize(rawHtml)`) مع تقليل استخدامها لأضيق نطاق ممكن.",
            "وهناك ثلاث ثغرات شائعة لا يحميك منها تهريب النصوص وحده: أولًا **روابط `javascript:`** — التحقّق من بروتوكول أي رابط قادم من المستخدم قبل وضعه في `<a href={url}>` باستخدام `new URL()` والسماح فقط بـ`https:` و`http:` و`mailto:`. ثانيًا **نشر خصائص غير موثوقة (`{...untrustedProps}`)** من مدخلات المستخدم أو استجابة خارجية؛ فقد تمرّر `dangerouslySetInnerHTML` أو معالجات أحداث خبيثة — استخرج الحقول المسموحة صراحةً (`allowlist`). ثالثًا **الأسرار في حزمة العميل**: أي متغير بيئة يبدأ بـ**`NEXT_PUBLIC_`** (أو `VITE_`) يُضمَّن **علنيًا** داخل ملفات JavaScript المرسلة للمتصفح؛ لذلك لا تضع فيه مفاتيح API خاصة أو كلمات مرور أو رموز وصول أبدًا.",
          ],
          en: [
            "React **automatically escapes** text interpolated in JSX (`<p>{userComment}</p>`), which prevents most **XSS** attacks by default. That safeguard is bypassed completely if you use **`dangerouslySetInnerHTML`** with untrusted data. Whenever you must render external HTML, sanitize it first with a battle-tested library like **DOMPurify** (`DOMPurify.sanitize(rawHtml)`)—and prefer structured data or Markdown rendering whenever possible.",
            "Text escaping alone does not cover three other common risks: (1) **`javascript:` URLs**—validate dynamic `href`/`src` values with `new URL()` and allowlist safe protocols (`https:`, `http:`, `mailto:`); (2) **Untrusted prop spreading (`{...userInput}`)**—an external object could sneak in `dangerouslySetInnerHTML` or event handlers, so always destructure and pass explicit allowlisted props; (3) **Client-bundle secrets**—any environment variable prefixed with **`NEXT_PUBLIC_`** (or `VITE_`) is inlined **publicly** into browser JavaScript. Keep private API keys, tokens, and database credentials strictly on the server.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تذكير حرج: لا أسرار في `NEXT_PUBLIC_*` ولا `{...userJson}`",
            en: "Critical rule: zero secrets in `NEXT_PUBLIC_*` and no blind `{...userJson}`",
          },
          body: {
            ar: "افترض أن كل سطر يصل إلى متصفح المستخدم مكشوف بالكامل لأي زائر. مرّر الطلبات التي تحتاج مفاتيح سرية عبر مسار خادم (`Server Action` / `Route Handler` / Backend API) فقط.",
            en: "Assume everything shipped to the browser is public to any visitor. Proxy calls requiring private keys through a server boundary (Server Action, Route Handler, or Backend API).",
          },
        },
        code: {
          language: "TSX",
          snippet: `import DOMPurify from "dompurify";

function toSafeHref(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl, "https://example.com");
    if (parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:") {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function SafeUserCard({
  name,
  bioHtml,
  websiteUrl,
}: {
  name: string;
  bioHtml: string;
  websiteUrl: string;
}) {
  const safeHref = toSafeHref(websiteUrl);
  const cleanHtml = DOMPurify.sanitize(bioHtml, {
    ALLOWED_TAGS: ["b", "i", "em", "strong", "p", "br"],
    ALLOWED_ATTR: [],
  });

  return (
    <article>
      <h3>{name}</h3>
      <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />
      {safeHref ? (
        <a href={safeHref} rel="noopener noreferrer">
          زيارة الموقع / Visit site
        </a>
      ) : null}
    </article>
  );
}`,
          expectedOutput: "اسم المستخدم عنوانًا، ونبذة HTML مطهّرة (وسوم آمنة فقط)\nرابط https ← زيارة الموقع / Visit site\nرابط javascript: ← لا يظهر أي رابط",
          explanation: {
            ar: "يُطهَّر HTML بـ`DOMPurify` مع قائمة وسوم ضيقة، ويُفحَص الرابط عبر `new URL()` لحظر `javascript:` أو `data:` قبل تمريره إلى `href`، وتُمرَّر كل خاصية صراحةً بدل `{...props}`.",
            en: "HTML is sanitized with a strict `DOMPurify` allowlist, URLs are validated with `new URL()` to block `javascript:`/`data:` schemes, and every prop is passed explicitly instead of spreading untrusted objects.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختبار `className` أو حالة داخلية بدل سلوك المستخدم",
          en: "Testing CSS classes or internal state instead of user behavior",
        },
        body: {
          ar: "الاعتماد على `container.querySelector('.active')` يربط الاختبار بالتنفيذ الداخلي ويكسره عند أي تحسين بصري، حتى لو كانت الميزة تعمل تمامًا.",
          en: "Asserting against `container.querySelector('.active')` couples tests to styling/implementation details that break on harmless refactors.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تمرير رابط غير مفحوص إلى `<a href={userUrl}>`",
          en: "Passing unvalidated user URLs to `<a href={userUrl}>`",
        },
        body: {
          ar: "التهريب التلقائي في React لا يمنع تنفيذ `javascript:alert(1)` داخل سمة `href`. تحقّق دائمًا من البروتوكول قبل العرض.",
          en: "React's JSX escaping does not block `javascript:alert(1)` in `href`. Always allowlist safe URL protocols before rendering.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تخزين مفاتيح API السرية في متغيرات `NEXT_PUBLIC_*`",
          en: "Storing secret API keys in `NEXT_PUBLIC_*` variables",
        },
        body: {
          ar: "كل متغير يبدأ بـ`NEXT_PUBLIC_` يُحقن مباشرةً داخل حزمة المتصفح ويراه أي مستخدم عبر DevTools.",
          en: "Every `NEXT_PUBLIC_*` env var is bundled into client-side JavaScript and visible to anyone opening DevTools.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل اختبار هش إلى اختبار موجّه للمستخدم",
          en: "Exercise 1: Rewrite a brittle test into a user-centric RTL test",
        },
        prompt: {
          ar: "لديك زر تبديل إشعارات يعرض «مفعّل» أو «معطّل» ويستخدم `aria-pressed`. اكتب اختبارًا باستخدام React Testing Library و`userEvent` يتحقّق من تغيّر حالته عند النقر دون استخدام `querySelector`.",
          en: "You have a notifications toggle button using `aria-pressed`. Write a React Testing Library test with `userEvent` verifying its state toggles on click without `querySelector`.",
        },
        hint: {
          ar: "ابحث عن الزر عبر `screen.getByRole('button', { name: /notifications|الإشعارات/i })` وتحقّق من `toHaveAttribute('aria-pressed', 'true')`.",
          en: "Query with `screen.getByRole('button', { name: /notifications/i })` and assert `toHaveAttribute('aria-pressed', 'true')`.",
        },
        solution: {
          language: "TSX",
          code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { NotificationsToggle } from "./NotificationsToggle";

test("toggles aria-pressed when clicked", async () => {
  const user = userEvent.setup();
  render(<NotificationsToggle />);

  const button = screen.getByRole("button", { name: /notifications|الإشعارات/i });
  expect(button).toHaveAttribute("aria-pressed", "false");

  await user.click(button);
  expect(button).toHaveAttribute("aria-pressed", "true");
});`,
          explanation: {
            ar: "يتحقّق الاختبار من الدور الدلالي وحالة الإتاحة (`aria-pressed`) مع محاكاة نقرة مستخدم حقيقية عبر `userEvent`.",
            en: "The test verifies the button's accessible role and `aria-pressed` state through a real `userEvent.click`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة `getSafeExternalHref` تحظر الروابط الخطرة",
          en: "Exercise 2: Write `getSafeExternalHref` to block unsafe URLs",
        },
        prompt: {
          ar: "اكتب دالة تستقبل نص رابط `raw` وترجع الرابط إذا كان ببروتوكول `https:` أو `http:` فقط، وترجع `null` لروابط مثل `javascript:alert(1)` أو `data:text/html,...` أو النصوص غير الصالحة.",
          en: "Write a helper that accepts `raw: string`, returns the URL only when its protocol is `https:` or `http:`, and returns `null` for `javascript:`, `data:`, or invalid strings.",
        },
        hint: {
          ar: "لفّ `new URL(raw)` داخل `try/catch` ثم افحص `parsed.protocol`.",
          en: "Wrap `new URL(raw)` in `try/catch` and check `parsed.protocol`.",
        },
        solution: {
          language: "TS",
          code: `export function getSafeExternalHref(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}`,
          explanation: {
            ar: "استخدام `new URL()` يعالج الحروف الكبيرة والمسافات المخفية التي قد تفلت من التعبير النمطي البسيط (`regex`).",
            en: "Parsing with `new URL()` handles casing and whitespace tricks that naive regex checks often miss.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبر ما يفعله المستخدم لا تفاصيل التنفيذ: استعلم بـ`getByRole` و`getByLabelText` وتفاعل عبر `userEvent`.",
      "في الواجهات غير المتزامنة استخدم `await screen.findBy*` و`waitFor` وزيّف حدود الشبكة فقط.",
      "إتاحة الوصول تجمع بين HTML الدلالي (`<button>`, `<label>`) وإدارة/استعادة التركيز ولوحة المفاتيح ومناطق `aria-live`.",
      "يهرب React النصوص تلقائيًا، لكن يجب تطهير أي `dangerouslySetInnerHTML` بـ`DOMPurify` وفحص بروتوكول الروابط وتجنّب `{...untrustedProps}`.",
      "لا تضع أي مفتاح سري في متغيرات `NEXT_PUBLIC_*` أو أي شيفرة تصل إلى المتصفح.",
    ],
    takeawaysEn: [
      "Test user behavior, not internals: query with `getByRole`/`getByLabelText` and interact via `userEvent`.",
      "Use `await screen.findBy*` and `waitFor` for async UI flows, mocking only the network boundary.",
      "Combine semantic HTML, focus restoration, keyboard support, and `aria-live` regions for accessible React apps.",
      "React escapes text automatically, but sanitize `dangerouslySetInnerHTML` with `DOMPurify`, allowlist URL protocols, and never spread untrusted props.",
      "Never place private secrets inside `NEXT_PUBLIC_*` env vars or client-side bundles.",
    ],
    glossary: [
      {
        term: "React Testing Library (RTL)",
        definition: {
          ar: "مكتبة اختبار لـ React تشجّع على اختبار المكوّنات عبر تفاعلات المستخدم الحقيقية والأدوار الدلالية بدل تفاصيل التنفيذ.",
          en: "A testing library encouraging tests driven by real user interactions and accessible queries rather than implementation details.",
        },
      },
      {
        term: "aria-live",
        definition: {
          ar: "سمة إتاحة تُخبر قارئات الشاشة بإعلان تحديثات المحتوى الديناميكية (`polite` أو `assertive`) دون نقل التركيز.",
          en: "An ARIA attribute instructing screen readers to announce dynamic content changes without moving focus.",
        },
      },
      {
        term: "XSS (Cross-Site Scripting)",
        definition: {
          ar: "ثغرة أمنية تسمح بحقن شيفرة JavaScript خبيثة وتنفيذها في متصفح المستخدم.",
          en: "A vulnerability allowing an attacker to inject and execute malicious JavaScript inside a victim's browser.",
        },
      },
      {
        term: "DOMPurify",
        definition: {
          ar: "مكتبة موثوقة لتطهير نصوص HTML وحذف الوسوم والسمات الخطرة قبل عرضها عبر `dangerouslySetInnerHTML`.",
          en: "A widely used HTML sanitizer that strips dangerous tags and attributes before rendering untrusted HTML.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useId, useState, type FormEvent } from "react";

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function SafeResourceForm() {
  const titleId = useId();
  const urlId = useId();
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [feedback, setFeedback] = useState<{ kind: "status" | "alert"; text: string } | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) {
      setFeedback({ kind: "alert", text: "Please enter a resource title." });
      return;
    }
    if (!isSafeHttpUrl(url.trim())) {
      setFeedback({ kind: "alert", text: "Only https:// or http:// URLs are allowed." });
      return;
    }
    setFeedback({ kind: "status", text: "Resource saved safely." });
    setTitle("");
    setUrl("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor={titleId}>Resource title</label>
        <input id={titleId} value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div>
        <label htmlFor={urlId}>HTTPS URL</label>
        <input id={urlId} value={url} onChange={(e) => setUrl(e.target.value)} />
      </div>
      <button type="submit">Save resource</button>
      {feedback && (
        <p role={feedback.kind}>{feedback.text}</p>
      )}
    </form>
  );
}`,
    quiz: [
      {
        questionAr:
          "أي استعلام في React Testing Library يُفضَّل استخدامه أولًا للوصول إلى زر «إرسال»؟",
        questionEn:
          "Which React Testing Library query should you try first to locate a 'Submit' button?",
        optionsAr: [
          "`container.querySelector('.submit-btn')`",
          "`screen.getByTestId('submit-button')`",
          "`screen.getByRole('button', { name: /submit|إرسال/i })`",
          "`screen.getByClassName('btn')`",
        ],
        optionsEn: [
          "`container.querySelector('.submit-btn')`",
          "`screen.getByTestId('submit-button')`",
          "`screen.getByRole('button', { name: /submit/i })`",
          "`screen.getByClassName('btn')`",
        ],
        answer: 2,
        explanationAr:
          "`getByRole` يعكس كيفية إدراك المستخدم وقارئات الشاشة للزر، ويتحقّق ضمنيًا من صحة دلالات إتاحة الوصول.",
        explanationEn:
          "`getByRole` mirrors how users and screen readers locate controls, implicitly verifying accessibility semantics too.",
      },
      {
        questionAr:
          "ما الطريقة الصحيحة لانتظار ظهور رسالة نجاح بعد عملية غير متزامنة في اختبار RTL؟",
        questionEn:
          "What is the recommended way to wait for a success message after an async action in an RTL test?",
        optionsAr: [
          "`await screen.findByRole('status')`",
          "`await new Promise(r => setTimeout(r, 3000))`",
          "`screen.getByRole('status')` مباشرةً بدون `await`",
          "تعديل `useState` يدويًا داخل الاختبار.",
        ],
        optionsEn: [
          "`await screen.findByRole('status')`",
          "`await new Promise(r => setTimeout(r, 3000))`",
          "Calling `screen.getByRole('status')` synchronously without `await`",
          "Mutating `useState` directly from the test.",
        ],
        answer: 0,
        explanationAr:
          "`findBy*` تنتظر ظهور العنصر تلقائيًا وتُنهي الاختبار فور ظهوره دون الانتظار العشوائي بـ`setTimeout`.",
        explanationEn:
          "`findBy*` retries until the element appears and finishes as soon as it does, avoiding flaky fixed timeouts.",
      },
      {
        questionAr:
          "ماذا يجب أن تفعل قبل تمرير محتوى HTML قادم من المستخدم إلى `dangerouslySetInnerHTML`؟",
        questionEn:
          "What must you do before passing user-supplied HTML to `dangerouslySetInnerHTML`?",
        optionsAr: [
          "لا شيء؛ React يهرّب محتوى `dangerouslySetInnerHTML` تلقائيًا.",
          "نشر الخصائص عبر `{...props}` لتشفيرها.",
          "تطهير النص بمكتبة موثوقة مثل `DOMPurify.sanitize(...)` بقائمة وسوم مسموحة.",
          "تخزينه في `NEXT_PUBLIC_HTML`.",
        ],
        optionsEn: [
          "Nothing; React automatically escapes `dangerouslySetInnerHTML`.",
          "Spread it with `{...props}` to encode it.",
          "Sanitize it with a proven library like `DOMPurify.sanitize(...)` using an allowlist.",
          "Store it inside `NEXT_PUBLIC_HTML`.",
        ],
        answer: 2,
        explanationAr:
          "`dangerouslySetInnerHTML` يتجاوز التهريب التلقائي في React تمامًا، لذا لا بد من تطهير المحتوى بـ`DOMPurify` لمنع ثغرات XSS.",
        explanationEn:
          "`dangerouslySetInnerHTML` bypasses React's automatic escaping completely, so sanitizing with `DOMPurify` is mandatory to prevent XSS.",
      },
      {
        questionAr:
          "لماذا لا يجوز وضع مفتاح API سري في متغير بيئة باسم `NEXT_PUBLIC_API_SECRET`؟",
        questionEn:
          "Why must you never store a private API key in an env var named `NEXT_PUBLIC_API_SECRET`?",
        optionsAr: [
          "لأن Next.js يحذف المتغيرات التي تبدأ بـ`NEXT_PUBLIC_` في الإنتاج.",
          "لأن Next.js لا يقبل حرف `_` في أسماء المتغيرات.",
          "لأن `NEXT_PUBLIC_` تعمل فقط داخل ملفات CSS.",
          "لأن كل متغير يبدأ بـ`NEXT_PUBLIC_` يُضمَّن علنيًا داخل حزمة JavaScript المرسلة للمتصفح.",
        ],
        optionsEn: [
          "Because Next.js deletes `NEXT_PUBLIC_` variables in production.",
          "Because Next.js forbids underscores in env var names.",
          "Because `NEXT_PUBLIC_` only works inside CSS files.",
          "Because every `NEXT_PUBLIC_*` variable is inlined publicly into client-side JavaScript sent to the browser.",
        ],
        answer: 3,
        explanationAr:
          "أي قيمة تبدأ بـ`NEXT_PUBLIC_` تصبح مرئية لكل زائر في المتصفح عبر أدوات المطور. احتفظ بالأسرار على الخادم فقط دون تلك البادئة.",
        explanationEn:
          "Any `NEXT_PUBLIC_*` value is shipped to every visitor's browser. Keep private secrets server-only without that prefix.",
      },
    ],
  },
];
