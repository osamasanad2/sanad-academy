import type { CourseLesson } from "@/data/course-types";

export const reactUnit2Part2: CourseLesson[] = [
  {
    slug: "use-reducer-and-context",
    titleAr:
      "تحجيم الحالة عبر `useReducer` و`Context` في React 19: إدارة قابلة للتوسّع بدون `prop drilling`",
    titleEn:
      "Scaling state with `useReducer` and `Context` in React 19: predictable updates without prop drilling",
    summaryAr:
      "متى ننتقل من `useState` إلى `useReducer` لمركزة تحديثات الحالة المعقّدة في دالة نقية (`pure reducer`)، كتابة الأفعال باستخدام `discriminated unions` في TypeScript مع التهيئة الكسولة (`lazy initialization`)، القضاء على حفر الخصائص (`prop drilling`) عبر `createContext` و`useContext` وصياغة React 19 الحديثة `<Context value={...}>` (بدون `.Provider`)، فصل سياق الحالة عن سياق الإرسال (`dispatch`) لتقليل إعادة العرض، والتمييز بين `Context` والمخازن الخارجية وذاكرة الخادم (`server cache`).",
    summaryEn:
      "When to graduate from `useState` to `useReducer` to centralize complex transitions inside a pure reducer, typing actions with TypeScript discriminated unions and lazy initialization, eliminating prop drilling with `createContext`, `useContext`, and React 19's `<Context value={...}>` syntax (no `.Provider` required), splitting state and dispatch contexts to avoid wasted re-renders, combining `useReducer` + `Context`, and knowing when to pick Context vs. external stores or server caches.",
    duration: "105 دقيقة",
    source: "https://react.dev/learn/scaling-up-with-reducer-and-context",
    prerequisitesAr: [
      "إتقان `useState` وتحديث الكائنات والمصفوفات بشكل غير قابل للتغيير (`immutable updates`).",
      "أساسيات TypeScript: الأنواع الاتحادية المميَّزة (`discriminated unions`) وتمرير `children`.",
    ],
    prerequisitesEn: [
      "Solid grasp of `useState` and immutable object/array updates.",
      "TypeScript basics: discriminated unions and typing `children` props.",
    ],
    objectivesAr: [
      "كتابة `reducer` نقي في TypeScript مع أفعال `discriminated union` والتهيئة الكسولة عبر المعامل الثالث لـ`useReducer`.",
      "تمرير البيانات عبر الشجرة باستخدام `createContext` و`useContext` وصياغة React 19 `<Context value={...}>` مع hook مخصّص يحمي من القيمة `null`.",
      "دمج `useReducer` مع `Context` وفصل سياق الحالة عن سياق `dispatch` لتقليل عمليات إعادة العرض غير الضرورية.",
      "اتخاذ قرار معماري واضح بين استخدام `Context` والمخازن الخارجية (`Zustand`/`Redux`) وذاكرة الخادم (`TanStack Query` / `Server Components`).",
    ],
    objectivesEn: [
      "Write a pure TypeScript reducer with discriminated union actions and lazy initialization via `useReducer`'s third argument.",
      "Share values down a component tree using `createContext`, `useContext`, and React 19's `<Context value={...}>` syntax with a type-safe consumer hook.",
      "Combine `useReducer` with `Context` and split state vs. dispatch contexts to minimize unnecessary re-renders.",
      "Choose deliberately between React Context, external state stores, and server caches for different kinds of data.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "متى ننتقل من `useState` إلى `useReducer`؟ والدالة النقية (`pure reducer`)",
          en: "When to move from `useState` to `useReducer`, and writing a pure reducer",
        },
        paragraphs: {
          ar: [
            "يُعد `useState` ممتازًا للقيم البسيطة والمستقلة (مثل نص حقل البحث أو فتح/إغلاق نافذة منبثقة). لكن مع نمو المكوّن، قد تجد نفسك تنثر منطق تحديث الحالة نفسه داخل عدة معالجات أحداث (`handleAdd` و`handleEdit` و`handleToggle` و`handleReset`). هنا يصبح **`useReducer`** خيارًا أوضح: بدلًا من أن يصف كل معالج حدث *كيف* تتغيّر الحالة مباشرةً، يرسل **فعلًا (`action`)** يصف *ماذا حدث*، بينما تتولى دالة واحدة نقية تُسمّى **`reducer`** حساب الحالة التالية.",
            "وفق توثيق `react.dev` الرسمي، يجب أن تكون دالة `reducer(state, action)` **نقية تمامًا (`pure`)**: تأخذ الحالة الحالية والفعل وتعيد **الحالة الجديدة** دون أي تعديل مباشر (`mutation`) على الكائن أو المصفوفة القديمة، ودون أي آثار جانبية مثل استدعاء API أو كتابة إلى `localStorage` أو توليد قيم عشوائية (`Math.random()` / `Date.now()`). ولأن React قد يستدعي الـ`reducer` مرتين في وضع `StrictMode` أثناء التطوير لاكتشاف الشوائب، فإن نقاء الدالة يضمن سلوكًا متوقّعًا وسهولة عالية في اختبارها بمعزل عن واجهة المستخدم.",
          ],
          en: [
            "`useState` shines for simple, independent values like a search string or a modal toggle. As a component grows, however, state update logic can scatter across many event handlers (`handleAdd`, `handleEdit`, `handleToggle`, `handleReset`). That is when **`useReducer`** pays off: instead of every handler describing *how* to mutate state, it dispatches an **action** describing *what happened*, and one pure function—the **reducer**—computes the next state.",
            "Per the official `react.dev` guide, a `reducer(state, action)` must be **strictly pure**: given the current state and an action, it returns the **next state** without mutating the existing object or array and without side effects (no API calls, no `localStorage` writes, no `Math.random()` or `Date.now()`). Because React may invoke reducers twice in development `StrictMode` to surface bugs, purity guarantees predictable updates and makes reducers trivially unit-testable outside React.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين `useState` و`useReducer`",
            en: "Quick comparison: `useState` vs. `useReducer`",
          },
          headers: {
            ar: ["المعيار", "`useState`", "`useReducer`"],
            en: ["Criterion", "`useState`", "`useReducer`"],
          },
          rows: [
            {
              cellsAr: [
                "حجم الكود لحالة بسيطة",
                "أقل وأسرع كتابةً",
                "أكثر صراحةً وتنظيمًا (boilerplate خفيف)",
              ],
              cellsEn: [
                "Code size for simple state",
                "Minimal and concise",
                "More explicit boilerplate",
              ],
            },
            {
              cellsAr: [
                "وضوح الانتقالات المعقّدة",
                "يتشتت المنطق عبر عدة معالجات",
                "يتمركز في دالة `reducer` واحدة قابلة للقراءة",
              ],
              cellsEn: [
                "Clarity for complex transitions",
                "Update logic scatters across handlers",
                "Centralized in one readable `reducer` function",
              ],
            },
            {
              cellsAr: [
                "سهولة اختبار المنطق",
                "يتطلب غالبًا عرض المكوّن",
                "تُختبَر كدالة JavaScript نقية مباشرةً",
              ],
              cellsEn: [
                "Unit testability",
                "Usually requires rendering the component",
                "Directly testable as a pure JS function",
              ],
            },
            {
              cellsAr: [
                "هوية دالة التحديث عبر الإعادات",
                "دالة `setState` ثابتة الهوية",
                "دالة `dispatch` ثابتة الهوية (مثالية مع `Context`)",
              ],
              cellsEn: [
                "Setter identity stability",
                "`setState` is stable across renders",
                "`dispatch` is stable across renders (ideal for Context)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تصميم الأفعال في TypeScript (`Discriminated Unions`) والتهيئة الكسولة (`Lazy Initialization`)",
          en: "Typing actions with TypeScript discriminated unions and lazy initialization",
        },
        paragraphs: {
          ar: [
            'أقوى ميزة عند استخدام `useReducer` مع TypeScript هي تمثيل الأفعال باستخدام **الاتحاد المميَّز (`discriminated union`)**: لكل فعل خاصية نصية حرفية `type` (مثل `"added"` أو `"toggled"` أو `"deleted"`) وبيانات `payload` الخاصة به فقط. داخل عبارة `switch (action.type)` يضيّق TypeScript النوع تلقائيًا في كل فرع `case`، فيمنعك من قراءة حقل غير موجود في ذلك الفعل أو تمرير نوع خاطئ عند استدعاء `dispatch`.',
            "أما إذا كان حساب الحالة الابتدائية مكلفًا — مثل قراءة مصفوفة كبيرة من التخزين أو تحويل بيانات أولية معقّدة — فلا تكتب `useReducer(reducer, buildExpensiveState(props))` لأن JavaScript سيحسب القيمة **في كل إعادة عرض** ثم يتجاهلها React بعد المرة الأولى. بدلًا من ذلك، استخدم **التهيئة الكسولة (`lazy initialization`)** بتمرير دالة تهيئة كمعامل ثالث: `useReducer(reducer, initialArg, init)`. عندها يستدعي React الدالة `init(initialArg)` **مرة واحدة فقط** عند إنشاء المكوّن.",
          ],
          en: [
            'The biggest TypeScript win with `useReducer` is modeling actions as a **discriminated union**: each action carries a literal `type` string (such as `"added"`, `"toggled"`, or `"deleted"`) paired with only the payload fields that action needs. Inside `switch (action.type)`, TypeScript automatically narrows the action in every `case`, catching typos, missing fields, and invalid `dispatch` calls at compile time.',
            "If computing the initial state is expensive—such as building a large list or parsing raw JSON—avoid calling `useReducer(reducer, buildExpensiveState(props))`, because JavaScript evaluates that expression on **every render** even though React only uses it on mount. Instead, pass an initializer function as the **third argument**: `useReducer(reducer, initialArg, init)`. React calls `init(initialArg)` **only once** during the initial render.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useReducer } from "react";

type StudyTask = {
  id: string;
  title: string;
  done: boolean;
};

type TaskAction =
  | { type: "added"; id: string; title: string }
  | { type: "toggled"; id: string }
  | { type: "deleted"; id: string }
  | { type: "cleared_completed" };

function createInitialTasks(seedTitles: string[]): StudyTask[] {
  // يعمل مرة واحدة فقط عند تمريره وسيطًا ثالثًا إلى useReducer
  return seedTitles.map((title, index) => ({
    id: \`seed-\${index}\`,
    title,
    done: false,
  }));
}

function tasksReducer(state: StudyTask[], action: TaskAction): StudyTask[] {
  switch (action.type) {
    case "added":
      return [...state, { id: action.id, title: action.title, done: false }];
    case "toggled":
      return state.map((task) =>
        task.id === action.id ? { ...task, done: !task.done } : task,
      );
    case "deleted":
      return state.filter((task) => task.id !== action.id);
    case "cleared_completed":
      return state.filter((task) => !task.done);
    default: {
      const _exhaustive: never = action;
      return _exhaustive;
    }
  }
}

export function StudyTasksPanel({ seedTitles }: { seedTitles: string[] }) {
  const [tasks, dispatch] = useReducer(
    tasksReducer,
    seedTitles,
    createInitialTasks,
  );

  return (
    <button
      type="button"
      onClick={() =>
        dispatch({ type: "added", id: crypto.randomUUID(), title: "مراجعة Hooks" })
      }
    >
      إضافة مهمة ({tasks.length})
    </button>
  );
}`,
          expectedOutput: "[يظهر] إضافة مهمة (<عدد المهام>)\nالنقر ← تُضاف «مراجعة Hooks» ويزيد العدد واحدًا",
          explanation: {
            ar: "لاحظ أن `const _exhaustive: never = action` يجبر TypeScript على التنبيه إذا أُضيف فعل جديد إلى `TaskAction` دون معالجته في `switch`، وتعمل `createInitialTasks` مرة واحدة فقط عند التثبيت الأول.",
            en: "The `const _exhaustive: never = action` check makes TypeScript fail compilation if a new action variant is added without handling it, while `createInitialTasks` runs only once on mount.",
          },
        },
      },
      {
        title: {
          ar: "تجنّب `prop drilling` مع `createContext` وصياغة React 19 `<Context value={...}>`",
          en: "Avoiding prop drilling with `createContext` and React 19's `<Context value={...}>`",
        },
        paragraphs: {
          ar: [
            "يحدث **حفر الخصائص (`prop drilling`)** عندما تمرّر قيمة من مكوّن أب علوي إلى حفيد عميق عبر عدة مكوّنات وسيطة لا تستخدم هذه القيمة أصلًا، بل تعيد تمريرها فقط. يحل **React Context** هذه المشكلة بالسماح لمكوّن أب بتوفير قيمة لكامل الشجرة تحته مباشرةً، فيقرأها أي مكوّن عميق عبر `useContext` دون تلويث توقيعات المكوّنات الوسيطة.",
            "في **React 19**، أصبح توفير السياق أبسط وأوضح: يمكنك تصيير السياق نفسه مباشرةً كمزوّد **`<ThemeContext value={theme}>`** دون الحاجة إلى كتابة `<ThemeContext.Provider value={theme}>`. (لا تزال صياغة `.Provider` تعمل للتوافق، لكن `<Context value={...}>` هي المعيار الرسمي الجديد في React 19 وتوصي بها وثائق `react.dev`.)",
            "عند استخدام TypeScript، من أفضل الممارسات تهيئة السياق بقيمة `null` (`createContext<T | null>(null)`) ثم تغليف `useContext` داخل hook مخصّص يتحقق من أن القيمة ليست `null` ويرمي خطأ واضحًا إذا استُخدم المكوّن خارج المزوّد. بهذه الطريقة تحصل على أمان نوعي كامل دون قيم وهمية مضلِّلة.",
          ],
          en: [
            "**Prop drilling** happens when you thread a prop from a high-level parent down to a deeply nested child through intermediate components that do not actually use it. **React Context** solves this by letting an ancestor provide a value to the entire subtree beneath it so any descendant can read it with `useContext` without cluttering middle components.",
            "In **React 19**, rendering a provider got cleaner: render the context object itself as **`<ThemeContext value={theme}>`** instead of `<ThemeContext.Provider value={theme}>`. (`.Provider` remains supported for backwards compatibility, but `<Context value={...}>` is the modern React 19 standard recommended in `react.dev`.)",
            "In TypeScript, a reliable pattern is initializing the context with `null` (`createContext<T | null>(null)`) and wrapping `useContext` in a tiny custom hook that throws a descriptive error if the hook is called outside its provider. That eliminates fake fallback objects and gives callers guaranteed non-null types.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { createContext, useContext, useState, type ReactNode } from "react";

type Theme = "light" | "dark";

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
} | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  // صياغة React 19: عرض ThemeContext مباشرة (بلا حاجة إلى .Provider)
  return (
    <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (ctx === null) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }
  return ctx;
}`,
          expectedOutput: "theme يبدأ light ← toggleTheme() يجعله dark ثم light\nuseTheme خارج المزوّد ← Error: useTheme must be used inside <ThemeProvider>",
          explanation: {
            ar: "صياغة `<ThemeContext value={...}>` الخاصة بـReact 19 تختصر `.Provider`، والحارس داخل `useTheme()` يضيّق النوع تلقائيًا ويمنع الأخطاء الصامتة عند نسيان لفّ التطبيق بالمزوّد.",
            en: "React 19's `<ThemeContext value={...}>` drops the `.Provider` suffix, and the guard inside `useTheme()` narrows the type automatically while catching missing providers early.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "لا تتسرّع نحو Context قبل `composition`",
            en: "Check component composition before reaching for Context",
          },
          body: {
            ar: "قبل إنشاء `Context` جديد لمجرد تمرير خاصية لمستوى أو مستويين، جرّب تمرير JSX كـ`children` (**composition**). كثير من حالات `prop drilling` تختفي تمامًا بتمرير `<Sidebar><UserBadge user={user} /></Sidebar>` مباشرةً.",
            en: "Before introducing a new Context just to avoid passing props two levels down, try passing JSX via `children` (**composition**). Many prop-drilling problems disappear with `<Sidebar><UserBadge user={user} /></Sidebar>`.",
          },
        },
      },
      {
        title: {
          ar: "الجمع بين `useReducer` و`Context` وفصل سياق الحالة عن سياق `dispatch`",
          en: "Combining `useReducer` + `Context` and splitting state from dispatch",
        },
        paragraphs: {
          ar: [
            "النمط الرسمي الذي يشرحه توثيق `react.dev` لتحجيم حالة ميزة متوسطة الحجم هو دمج **`useReducer` مع زوج من السياقات (`Contexts`)**: الأول يحمل **الحالة الحالية (`TasksStateContext`)**، والثاني يحمل دالة **`dispatch` (`TasksDispatchContext`)** فقط.",
            "لماذا نفضّل فصل السياقين بدلًا من وضعهما معًا في كائن واحد؟ لأن **هوية دالة `dispatch` ثابتة تمامًا** طوال عمر المكوّن في React. إذا كانت مكونات مثل «نموذج إضافة مهمة» أو «زر حذف» تقرأ من `TasksDispatchContext` فقط، فإنها **لا تعيد العرض** عندما تتغيّر قائمة المهام داخل `TasksStateContext`. أما لو وضعتهما في سياق واحد، فكل تغيير في القائمة سيجبر كل مكوّن يقرأ `dispatch` على إعادة العرض بلا داعٍ.",
          ],
          en: [
            "The canonical `react.dev` architecture for scaling a feature's state is pairing **`useReducer` with two separate contexts**: one for the **current state (`TasksStateContext`)** and one solely for **`dispatch` (`TasksDispatchContext`)**.",
            "Why split them instead of sharing a single `{ state, dispatch }` object? Because React guarantees **`dispatch` has a stable identity** across every render. Components that only need to trigger updates—such as an `AddTaskForm` or `DeleteButton`—subscribe only to `TasksDispatchContext` and will **not re-render** whenever `state` changes. Bundling both into one context forces every dispatch-only consumer to re-render on every state update.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import {
  createContext,
  useContext,
  useReducer,
  type ActionDispatch,
  type ReactNode,
} from "react";

type Task = { id: string; title: string; done: boolean };
type Action =
  | { type: "added"; id: string; title: string }
  | { type: "toggled"; id: string };

const TasksStateContext = createContext<Task[] | null>(null);
const TasksDispatchContext = createContext<ActionDispatch<[action: Action]> | null>(
  null,
);

function tasksReducer(tasks: Task[], action: Action): Task[] {
  switch (action.type) {
    case "added":
      return [...tasks, { id: action.id, title: action.title, done: false }];
    case "toggled":
      return tasks.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      );
  }
}

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(tasksReducer, []);

  return (
    <TasksStateContext value={tasks}>
      <TasksDispatchContext value={dispatch}>
        {children}
      </TasksDispatchContext>
    </TasksStateContext>
  );
}

export function useTasks(): Task[] {
  const state = useContext(TasksStateContext);
  if (state === null) {
    throw new Error("useTasks must be used within <TasksProvider>");
  }
  return state;
}

export function useTasksDispatch() {
  const dispatch = useContext(TasksDispatchContext);
  if (dispatch === null) {
    throw new Error("useTasksDispatch must be used within <TasksProvider>");
  }
  return dispatch;
}`,
          expectedOutput: "ابتداءً tasks = []\nadded ← مهمة جديدة done:false | toggled ← تنعكس done\nاستخدام الخطافات خارج المزوّد ← Error واضح",
          explanation: {
            ar: "المكوّن الذي يستدعي `useTasksDispatch()` فقط لا يعتمد على `TasksStateContext`، لذلك يبقى بمنأى عن إعادة العرض عند تغيّر المهام. كما يمكنك استخدام `type Dispatch<Action>` من React في الإصدارات السابقة أو `ActionDispatch` في React 19.",
            en: "Any component calling only `useTasksDispatch()` never subscribes to `TasksStateContext`, so it avoids re-rendering when tasks change. (React 19 adds `ActionDispatch`; `React.Dispatch<Action>` also works cleanly.)",
          },
        },
      },
      {
        title: {
          ar: "اختيار الأداة المناسبة: `Context` مقابل المخازن الخارجية وذاكرة الخادم",
          en: "Choosing the right tool: Context vs. external stores vs. server caches",
        },
        paragraphs: {
          ar: [
            "من المهم أن تتذكر أن **React Context هو آلية لحقن التبعيات (`dependency injection`)** وليس محركًا لإدارة الحالة عالية التردد. كل مرة تتغيّر فيها قيمة `value` الخاصة بالسياق، يعيد React عرض **كل مكوّن مستهلك** لذلك السياق حتى لو كان يهتم بحقل صغير واحد داخل كائن كبير — فالسياق المدمج لا يدعم الاشتراك الانتقائي (`selectors`) تلقائيًا.",
            "لذلك قسّم بيانات تطبيقك بوضوح: استخدم `Context` + `useReducer` للحالة **منخفضة التردد** المرتبطة بالواجهة (السمة `theme`، اللغة/الاتجاه `locale/dir`، المستخدم الحالي، أو ميزة معزولة صغيرة). واستخدم **مخزنًا خارجيًا** يدعم `selectors` (مثل `Zustand` أو `Redux Toolkit`) للحالة المعقّدة سريعة التغيّر على العميل. أما بيانات **الخادم** (قائمة الدورات، تقدم الطالب، نتائج البحث) فهي تنتمي إلى **ذاكرة خادم (`server cache`)** مثل `TanStack Query` أو `SWR` أو جلب البيانات في `Server Components`، لا إلى `useReducer` يدوي.",
          ],
          en: [
            "Remember that **React Context is primarily a dependency-injection mechanism**, not a high-frequency state engine. Whenever a context's `value` reference changes, React re-renders **every consumer** of that context—even if a consumer only reads one unchanged field inside a larger object—because built-in Context has no automatic selector subscriptions.",
            "Categorize your state deliberately: use `Context` + `useReducer` for **low-frequency UI/feature state** (theme, locale/RTL direction, authenticated session metadata, or a self-contained feature subtree). Reach for an **external store** with selectors (like Zustand or Redux Toolkit) for complex, frequently updated client state. And keep **server data** (course catalogs, student progress, search results) in a dedicated **server cache** (TanStack Query, SWR, or Next.js Server Components) rather than mirroring it manually inside a reducer.",
          ],
        },
        table: {
          title: {
            ar: "دليل اختيار أداة إدارة الحالة",
            en: "Decision matrix for state management tools",
          },
          headers: {
            ar: ["نوع البيانات", "الأداة الأنسب", "السبب"],
            en: ["Kind of data", "Best fit", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حالة محلية في مكوّن أو مكوّنين",
                "`useState` / `useReducer` محلي",
                "أبسط حل وبلا أي تعقيد عالمي",
              ],
              cellsEn: [
                "Local UI state (1–2 components)",
                "Local `useState` / `useReducer`",
                "Simplest possible mental model",
              ],
            },
            {
              cellsAr: [
                "حالة مشتركة منخفضة التردد (لغة، سمة، ميزة صغيرة)",
                "`useReducer` + `Context` منفصلان",
                "مدمجة في React وبلا تبعيات إضافية",
              ],
              cellsEn: [
                "Low-frequency shared UI (theme, locale, small feature)",
                "Split `useReducer` + `Context`",
                "Built into React with zero extra dependencies",
              ],
            },
            {
              cellsAr: [
                "حالة عميل معقّدة عالية التردد",
                "مخزن خارجي (`Zustand` / `Redux`)",
                "يدعم `selectors` لتحديث المكوّن المعني فقط",
              ],
              cellsEn: [
                "Complex, high-frequency client state",
                "External store (Zustand / Redux)",
                "Fine-grained selectors prevent broad re-renders",
              ],
            },
            {
              cellsAr: [
                "بيانات قادمة من API / قاعدة بيانات",
                "`Server Cache` (`TanStack Query` / `Server Components`)",
                "يعالج التخزين المؤقت وإعادة الجلب والتزامن تلقائيًا",
              ],
              cellsEn: [
                "Remote API / database data",
                "Server cache (TanStack Query / Server Components)",
                "Handles caching, deduplication, and revalidation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ثبّت مرجع الكائن المُمرَّر إلى `value`",
            en: "Keep provider `value` references stable",
          },
          body: {
            ar: "إذا مرّرت كائنًا جديدًا مثل `<AuthContext value={{ user, logout }}>` داخل مزوّد يعيد العرض لأسباب أخرى (مثل حالة أخرى في نفس المكوّن)، سيعتبر React القيمة *مختلفة* في كل مرة ويعيد عرض كل المستهلكين. افصل السياقات أو غلّف الكائن بـ`useMemo` عند الحاجة.",
            en: "Passing a fresh inline object `<AuthContext value={{ user, logout }}>` inside a provider that re-renders for unrelated reasons creates a new reference each time and forces every consumer to re-render. Split contexts or wrap the object in `useMemo` when needed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل الحالة مباشرةً (`mutation`) داخل الـ`reducer`",
          en: "Mutating `state` directly inside the reducer",
        },
        body: {
          ar: "كتابة `state.push(newItem); return state;` تكسر مقارنة المرجع في React فلا يحدث إعادة عرض! أعد دائمًا نسخة جديدة باستخدام `[...state, newItem]` أو `.map()` أو `.filter()`.",
          en: "Writing `state.push(newItem); return state;` preserves the same array reference so React skips re-rendering. Always return a new copy using spread syntax, `.map()`, or `.filter()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وضع الحالة و`dispatch` في سياق واحد متضخم",
          en: "Stuffing state and `dispatch` into one monolithic Context",
        },
        body: {
          ar: "جمع الحالة عالية التغيّر مع `dispatch` (أو مع بيانات أخرى غير مترابطة) في كائن سياق واحد يجبر كل زر أو نموذج على إعادة العرض مع كل تحديث حتى لو لم يقرأ الحالة.",
          en: "Bundling frequently changing state with `dispatch` (or unrelated slices) in a single Context object forces every button or form that only dispatches actions to re-render on every update.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `Context` كبديل عن ذاكرة الخادم (`server cache`)",
          en: "Using Context as a makeshift server cache",
        },
        body: {
          ar: "نسخ استجابات API إلى `useReducer` + `Context` يدويًا يفرض عليك كتابة منطق التخزين المؤقت وإلغاء الطلبات وإعادة المحاولة والتحديث من الصفر. استعمل `Server Components` أو `TanStack Query` / `SWR` لهذه البيانات.",
          en: "Mirroring API responses into `useReducer` + `Context` forces you to reinvent caching, request cancellation, retries, and stale-data revalidation. Use Server Components or TanStack Query / SWR instead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مزوّد فلترة الدروس (`CourseFilterProvider`) مع فصل السياقات",
          en: "Exercise 1: `CourseFilterProvider` with split contexts",
        },
        prompt: {
          ar: "أنشئ مزوّدًا يدير حالة فلترة الدروس (`query: string` و`onlyCompleted: boolean`) باستخدام `useReducer` وأفعال `discriminated union` (`set_query` و`toggle_completed` و`reset`). وفّر الحالة و`dispatch` عبر سياقين منفصلين باستخدام صياغة React 19 `<Context value={...}>`.",
          en: "Create a provider managing lesson filter state (`query: string`, `onlyCompleted: boolean`) with `useReducer` and discriminated union actions (`set_query`, `toggle_completed`, `reset`). Expose state and `dispatch` through two separate contexts using React 19's `<Context value={...}>`.",
        },
        requirements: {
          ar: [
            "اجعل `filterReducer` دالة نقية مع فحص شمولي (`never`) في فرع `default`.",
            "وفّر الدالتين `useFilterState()` و`useFilterDispatch()` مع رمي خطأ واضح إذا استُخدمتا خارج المزوّد.",
            "استخدم `<FilterStateContext value={state}>` بدون `.Provider`.",
          ],
          en: [
            "Keep `filterReducer` pure with an exhaustive `never` check in `default`.",
            "Export `useFilterState()` and `useFilterDispatch()` that throw if used outside the provider.",
            "Render `<FilterStateContext value={state}>` without `.Provider`.",
          ],
        },
        hint: {
          ar: 'عرّف `initialFilter: FilterState = { query: "", onlyCompleted: false }` خارج المكوّن ثم استخدمه في الحالة الأولية وفي حالة `"reset"` داخل الـ`reducer`.',
          en: 'Define `initialFilter: FilterState = { query: "", onlyCompleted: false }` outside the component and reuse it both as the initial state and in the `"reset"` reducer branch.',
        },
        solution: {
          language: "TSX",
          code: `import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";

type FilterState = {
  query: string;
  onlyCompleted: boolean;
};

type FilterAction =
  | { type: "set_query"; query: string }
  | { type: "toggle_completed" }
  | { type: "reset" };

const initialFilter: FilterState = {
  query: "",
  onlyCompleted: false,
};

function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case "set_query":
      return { ...state, query: action.query };
    case "toggle_completed":
      return { ...state, onlyCompleted: !state.onlyCompleted };
    case "reset":
      return initialFilter;
    default: {
      const _never: never = action;
      return _never;
    }
  }
}

const FilterStateContext = createContext<FilterState | null>(null);
const FilterDispatchContext = createContext<Dispatch<FilterAction> | null>(null);

export function CourseFilterProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(filterReducer, initialFilter);

  return (
    <FilterStateContext value={state}>
      <FilterDispatchContext value={dispatch}>
        {children}
      </FilterDispatchContext>
    </FilterStateContext>
  );
}

export function useFilterState() {
  const ctx = useContext(FilterStateContext);
  if (ctx === null) {
    throw new Error("useFilterState must be used inside <CourseFilterProvider>");
  }
  return ctx;
}

export function useFilterDispatch() {
  const ctx = useContext(FilterDispatchContext);
  if (ctx === null) {
    throw new Error("useFilterDispatch must be used inside <CourseFilterProvider>");
  }
  return ctx;
}`,
          explanation: {
            ar: 'المكوّن الذي يعيد تعيين الفلتر (`<button onClick={() => dispatch({ type: "reset" })}>`) يستهلك `useFilterDispatch()` فقط، فلا يعيد العرض عندما يكتب المستخدم داخل حقل البحث.',
            en: "A reset button consuming only `useFilterDispatch()` never re-renders as the user types in the search query input.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تهيئة كسولة (`lazy initialization`) لقائمة ملاحظات",
          en: "Exercise 2: Lazy initialization for a lesson notes reducer",
        },
        prompt: {
          ar: "أضف دالة تهيئة كسولة `initNotes(rawLines: string[])` كمعامل ثالث لـ`useReducer` تحوّل سطور النص إلى كائنات `{ id, text }` مع تجاهل السطور الفارغة، وتأكّد من أنها لا تُنفَّذ إلا عند العرض الأول فقط.",
          en: "Write a lazy initializer `initNotes(rawLines: string[])` passed as the third argument to `useReducer` that converts non-empty lines into `{ id, text }` items, ensuring it runs only on mount.",
        },
        requirements: {
          ar: [
            "أزل المسافات البيضاء وتجاهل السطور الفارغة باستخدام `.map().filter()`.",
            "مرّر `initNotes` كمرجع دالة (لا تستدعِها داخل `useReducer`).",
          ],
          en: [
            "Trim whitespace and discard blank lines.",
            "Pass `initNotes` as a function reference (do not invoke it inline inside `useReducer`).",
          ],
        },
        hint: {
          ar: "استخدم الصيغة: `useReducer(notesReducer, rawLines, initNotes)`.",
          en: "Use the signature: `useReducer(notesReducer, rawLines, initNotes)`.",
        },
        solution: {
          language: "TSX",
          code: `type Note = { id: string; text: string };
type NoteAction = { type: "added"; id: string; text: string };

function initNotes(rawLines: string[]): Note[] {
  return rawLines
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((text, index) => ({ id: \`note-\${index}\`, text }));
}

function notesReducer(state: Note[], action: NoteAction): Note[] {
  switch (action.type) {
    case "added":
      return [...state, { id: action.id, text: action.text }];
  }
}

// Inside component:
// const [notes, dispatch] = useReducer(notesReducer, rawLines, initNotes);`,
          explanation: {
            ar: "تمرير مرجع `initNotes` يجعل React ينفّذ عملية التحويل والتنظيف مرة واحدة فقط عند إنشاء المكوّن، وليس مع كل إعادة عرض.",
            en: "Passing the `initNotes` reference tells React to perform trimming and mapping only once during the initial mount.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `useReducer` عندما تتعدد تحديثات الحالة أو تترابط فيما بينها، واجعل دالة `reducer` نقية تمامًا دون `mutation` أو آثار جانبية.",
      "صمّم الأفعال في TypeScript كـ`discriminated union` مع فحص شمولي بـ`never`، واستفد من المعامل الثالث `init` للتهيئة الكسولة.",
      "في React 19 يمكنك عرض السياق مباشرةً بصياغة `<Context value={...}>` دون الحاجة إلى `.Provider`.",
      "دمج `useReducer` مع سياقين منفصلين (`StateContext` و`DispatchContext`) يمنع إعادة عرض المكونات التي ترسل الأفعال فقط.",
      "`Context` مخصّص لحقن التبعيات والحالة منخفضة التردد؛ استخدم مخزنًا خارجيًا أو `server cache` للبيانات عالية التردد أو بيانات الخادم.",
    ],
    takeawaysEn: [
      "Use `useReducer` when state transitions grow interconnected, and keep the reducer strictly pure with zero mutations or side effects.",
      "Model TypeScript actions as discriminated unions with exhaustive `never` checks, and pass a 3rd `init` argument for expensive initial state.",
      "React 19 lets you render `<Context value={...}>` directly without the `.Provider` suffix.",
      "Splitting `StateContext` and `DispatchContext` prevents dispatch-only components from re-rendering when state changes.",
      "Treat Context as dependency injection for low-frequency state; use external stores or server caches for high-frequency or remote data.",
    ],
    glossary: [
      {
        term: "Reducer",
        definition: {
          ar: "دالة نقية `(state, action) => nextState` تحسب الحالة التالية بناءً على نوع الفعل دون تعديل الحالة السابقة.",
          en: "A pure function `(state, action) => nextState` that computes the next state from the action without mutating the previous state.",
        },
      },
      {
        term: "Discriminated Union",
        definition: {
          ar: "نمط في TypeScript يجمع عدة أنواع كائنات تشترك في حقل حرفي مميِّز (مثل `type`) يتيح تضييق النوع بأمان داخل `switch`.",
          en: "A TypeScript union of object types sharing a literal discriminant field (like `type`) for safe narrowing in `switch` statements.",
        },
      },
      {
        term: "Prop Drilling",
        definition: {
          ar: "تمرير الخصائص يدويًا عبر عدة مستويات من المكونات الوسيطة التي لا تستخدمها أصلًا.",
          en: "Passing props manually through multiple intermediate components that do not use them.",
        },
      },
      {
        term: "Context",
        definition: {
          ar: "آلية مدمجة في React لتوفير قيمة لأي مكوّن عميق داخل الشجرة عبر `createContext` و`useContext` دون تمريرها كـ`props`.",
          en: "React's built-in dependency injection mechanism for passing values down a tree via `createContext` and `useContext` without prop drilling.",
        },
      },
      {
        term: "Lazy Initialization",
        definition: {
          ar: "تمرير دالة تهيئة كمعامل ثالث لـ`useReducer(reducer, initialArg, init)` لكي يُحسب الوضع الابتدائي المكلف مرة واحدة فقط عند التثبيت.",
          en: "Passing an initializer function as the 3rd argument to `useReducer(reducer, initialArg, init)` so expensive setup runs only on mount.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";

type ChecklistItem = { id: string; title: string; done: boolean };
type ChecklistAction =
  | { type: "added"; id: string; title: string }
  | { type: "toggled"; id: string }
  | { type: "deleted"; id: string };

function checklistReducer(
  state: ChecklistItem[],
  action: ChecklistAction,
): ChecklistItem[] {
  switch (action.type) {
    case "added":
      return [...state, { id: action.id, title: action.title, done: false }];
    case "toggled":
      return state.map((item) =>
        item.id === action.id ? { ...item, done: !item.done } : item,
      );
    case "deleted":
      return state.filter((item) => item.id !== action.id);
    default: {
      const _exhaustive: never = action;
      return _exhaustive;
    }
  }
}

const ChecklistStateContext = createContext<ChecklistItem[] | null>(null);
const ChecklistDispatchContext = createContext<Dispatch<ChecklistAction> | null>(
  null,
);

export function StudyChecklistProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(checklistReducer, [
    { id: "1", title: "قراءة فصل useReducer", done: true },
    { id: "2", title: "تطبيق فصل السياقات", done: false },
  ]);

  // React 19: <Context value={...}> replaces <Context.Provider value={...}>
  return (
    <ChecklistStateContext value={items}>
      <ChecklistDispatchContext value={dispatch}>
        {children}
      </ChecklistDispatchContext>
    </ChecklistStateContext>
  );
}

export function useChecklist() {
  const items = useContext(ChecklistStateContext);
  if (items === null) {
    throw new Error("useChecklist must be inside StudyChecklistProvider");
  }
  return items;
}

export function useChecklistDispatch() {
  const dispatch = useContext(ChecklistDispatchContext);
  if (dispatch === null) {
    throw new Error("useChecklistDispatch must be inside StudyChecklistProvider");
  }
  return dispatch;
}`,
    quiz: [
      {
        questionAr:
          "ما الفائدة الرئيسية من فصل `TasksStateContext` عن `TasksDispatchContext`؟",
        questionEn:
          "What is the primary benefit of splitting `TasksStateContext` from `TasksDispatchContext`?",
        optionsAr: [
          "السماح باستدعاء `dispatch` خارج مكوّنات React.",
          "جعل دالة `reducer` تعمل بشكل غير متزامن (`async`).",
          "منع المكونات التي تستخدم `dispatch` فقط من إعادة العرض عند تغيّر الحالة.",
          "إلغاء الحاجة إلى استخدام `createContext` في React 19.",
        ],
        optionsEn: [
          "It lets you call `dispatch` outside React components.",
          "It allows the reducer function to be `async`.",
          "It prevents dispatch-only consumers from re-rendering whenever state changes.",
          "It removes the need for `createContext` in React 19.",
        ],
        answer: 2,
        explanationAr:
          "لأن هوية دالة `dispatch` ثابتة طوال عمر المزوّد، فإن فصلها في سياق مستقل يضمن أن النماذج والأزرار التي ترسل أفعالًا فقط لا تعيد العرض كلما تغيّرت قائمة المهام.",
        explanationEn:
          "Because `dispatch` has a stable identity for the lifetime of the provider, putting it in its own context keeps dispatch-only forms and buttons from re-rendering when state updates.",
      },
      {
        questionAr: "كيف توفّر قيمة سياق بالصياغة الحديثة في React 19؟",
        questionEn:
          "What is the modern React 19 syntax for rendering a Context provider?",
        optionsAr: [
          "`<ThemeContext value={theme}>{children}</ThemeContext>`",
          "`<ThemeContext.Consumer value={theme}>{children}</ThemeContext.Consumer>`",
          "`<useContext value={theme}>{children}</useContext>`",
          "`<ProvideContext target={ThemeContext} value={theme} />`",
        ],
        optionsEn: [
          "`<ThemeContext value={theme}>{children}</ThemeContext>`",
          "`<ThemeContext.Consumer value={theme}>{children}</ThemeContext.Consumer>`",
          "`<useContext value={theme}>{children}</useContext>`",
          "`<ProvideContext target={ThemeContext} value={theme} />`",
        ],
        answer: 0,
        explanationAr:
          "في React 19 لم تعُد بحاجة إلى اللاحقة `.Provider`؛ يمكنك تصيير كائن السياق نفسه مباشرةً مع خاصية `value`.",
        explanationEn:
          "React 19 lets you render the context object directly as `<ThemeContext value={theme}>` without needing `.Provider`.",
      },
      {
        questionAr:
          "لماذا نمرّر دالة `init` كمعامل ثالث في `useReducer(reducer, initialArg, init)`؟",
        questionEn:
          "Why pass an `init` function as the third argument to `useReducer(reducer, initialArg, init)`?",
        optionsAr: [
          "لتشغيلها بعد كل إعادة عرض لمزامنة DOM.",
          "لتمكين تخزين الحالة تلقائيًا داخل `localStorage`.",
          "لسماح React باستدعاء `reducer` في خيط منفصل (`Web Worker`).",
          "لحساب الحالة الابتدائية المكلفة مرة واحدة فقط عند تثبيت المكوّن (`lazy initialization`).",
        ],
        optionsEn: [
          "To run it after every re-render to synchronize the DOM.",
          "To persist state automatically into `localStorage`.",
          "To run the reducer inside a background Web Worker.",
          "To compute expensive initial state only once on mount (lazy initialization).",
        ],
        answer: 3,
        explanationAr:
          "لو كتبت استدعاء الدالة مباشرةً كمعامل ثانٍ فسيُنفَّذ في كل عرض. تمرير مرجع `init` كمعامل ثالث يخبر React بتنفيذها مرة واحدة فقط عند الإنشاء.",
        explanationEn:
          "Calling an expensive initializer inline as the 2nd argument re-runs it on every render; passing `init` as the 3rd argument executes it only once on mount.",
      },
      {
        questionAr:
          "أي قاعدة **يجب** الالتزام بها داخل دالة `reducer(state, action)`؟",
        questionEn:
          "Which rule **must** a `reducer(state, action)` function follow?",
        optionsAr: [
          "استدعاء `fetch` داخل الـ`reducer` لجلب البيانات الجديدة.",
          "أن تكون نقية (`pure`) وتُعيد نسخة جديدة من الحالة دون تعديل الكائن/المصفوفة الأصلية.",
          "تعديل `state.items.push(...)` مباشرةً لتحسين الأداء.",
          "تخزين نتيجة الحساب في متغير عام خارج الملف.",
        ],
        optionsEn: [
          "Call `fetch` inside the reducer to load updated server data.",
          "Stay pure and return a new state value without mutating the existing object or array.",
          "Mutate `state.items.push(...)` directly for better performance.",
          "Store computed results in a global variable outside the module.",
        ],
        answer: 1,
        explanationAr:
          "الـ`reducer` يجب أن يكون دالة نقية تمامًا بدون آثار جانبية أو `mutation`؛ لأن React يعتمد على تغيّر المرجع وقد يشغّله مرتين في `StrictMode`.",
        explanationEn:
          "Reducers must be strictly pure with no side effects or mutations because React relies on reference inequality and may invoke reducers twice in `StrictMode`.",
      },
    ],
  },
  {
    slug: "custom-hooks-patterns",
    titleAr:
      "أنماط الـ Custom Hooks: إعادة استخدام المنطق التفاعلي وتصميم واجهات نظيفة",
    titleEn:
      "Custom Hooks patterns: reusing stateful logic and designing clean APIs",
    summaryAr:
      "المفهوم الأساسي في React 19 بأن الـ Custom Hooks تعيد استخدام **المنطق التفاعلي لا الحالة المشتركة**، عقد التسمية `use*` ولماذا يعتمد عليه مدقق القواعد، المقارنة بين إرجاع `tuple` مقابل `object`، ثلاثة أمثلة إنتاجية متكاملة (`useDebouncedValue` و`useMediaQuery` باستخدام `useSyncExternalStore` و`useLocalStorage` مع `try/catch` وحماية SSR)، كيف تتجنب الـ `god-hooks` المنتفخة، والنموذج الذهني لاختبار الـ Custom Hooks.",
    summaryEn:
      "The core React 19 rule that custom hooks share **stateful logic, not state itself**, the `use*` naming contract, designing clean tuple vs. object return APIs, three production-ready examples (`useDebouncedValue`, `useMediaQuery` with `useSyncExternalStore`, and SSR-safe `useLocalStorage` with `try/catch`), avoiding bloated god-hooks, and the right mental model for testing custom hooks.",
    duration: "95 دقيقة",
    source: "https://react.dev/learn/reusing-logic-with-custom-hooks",
    prerequisitesAr: [
      "فهم `useState` و`useEffect` ووظيفة التنظيف (`cleanup`).",
      "الإلمام بقواعد الـ Hooks (الاستدعاء في المستوى الأعلى فقط وداخل مكوّنات أو Hooks).",
    ],
    prerequisitesEn: [
      "Understanding `useState`, `useEffect`, and effect cleanup functions.",
      "Familiarity with the Rules of Hooks (top-level calls only inside components or hooks).",
    ],
    objectivesAr: [
      "التمييز بوضوح بين إعادة استخدام المنطق التفاعلي (`Custom Hooks`) ومشاركة الحالة نفسها (`Context` أو مخزن خارجي).",
      "تطبيق عقد التسمية `use*` واختيار شكل الإرجاع الأنسب (`tuple` مقابل `object`) حسب طبيعة الـ Hook.",
      "بناء Hooks إنتاجية نظيفة مثل `useDebouncedValue` و`useMediaQuery` (بـ`useSyncExternalStore`) و`useLocalStorage` (بـ`try/catch` وحماية SSR).",
      "تجنّب الـ `god-hooks` المتضخمة واختبار العقد العام للـ Hook بدلًا من تفاصيله الداخلية.",
    ],
    objectivesEn: [
      "Distinguish reusing stateful logic (custom hooks) from sharing actual state (Context or external stores).",
      "Follow the `use*` naming contract and pick between tuple and object return APIs deliberately.",
      "Implement production-grade hooks: `useDebouncedValue`, `useMediaQuery` via `useSyncExternalStore`, and SSR-safe `useLocalStorage` with `try/catch`.",
      "Avoid bloated god-hooks and test a hook's public behavior rather than its internal implementation.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "القاعدة الذهبية: Custom Hooks تعيد استخدام المنطق، لا الحالة المشتركة!",
          en: "The golden rule: Custom Hooks share logic, NOT state itself",
        },
        paragraphs: {
          ar: [
            "الخطأ المفاهيمي الأكبر عند تعلم الـ **Custom Hooks** هو الظن بأن استدعاء `useCounter()` داخل مكوّنين مختلفين يجعل المكوّنين يشتركان في نفس العداد. في الحقيقة، يؤكد توثيق `react.dev` أن كل استدعاء لـ Custom Hook ينشئ **نسخة مستقلة تمامًا من الحالة والآثار (`Effects`)** داخل المكوّن الذي استدعاه. الـ Hook يشارك **المنطق (الوصفة)** فقط، لا البيانات نفسها. إذا أردت مشاركة **نفس القيمة** بين مكوّنين، فارفع الحالة إلى أب مشترك أو استخدم `Context`.",
            "أما **عقد التسمية (`use*`)** فليس مجرد ذوق جمالي: يجب أن يبدأ اسم كل Custom Hook بكلمة **`use`** متبوعةً بحرف كبير (مثل `useOnlineStatus` أو `useDebouncedValue`). يعتمد React وملحق ESLint (`eslint-plugin-react-hooks`) على هذه البادئة للتأكد من أن الـ Hook لا يُستدعى داخل شروط أو حلقات، وأن أي دالة *لا* تبدأ بـ`use` لا يُفترض بها استدعاء Hooks داخلها.",
          ],
          en: [
            "The biggest misconception about **custom hooks** is assuming that two components calling `useCounter()` share the same counter value. In reality, `react.dev` emphasizes that every call to a custom hook creates **completely isolated state and Effects** inside the calling component. Custom hooks reuse **stateful logic**, never the state itself. When two components must share the **same live value**, lift state up or use `Context`.",
            "The **`use*` naming contract** is also structural, not merely stylistic: every custom hook must start with **`use`** followed by a capital letter (e.g., `useOnlineStatus`, `useDebouncedValue`). React's linter (`eslint-plugin-react-hooks`) relies on this prefix to enforce the Rules of Hooks—ensuring hooks are never called conditionally or inside loops—and signaling that plain functions without `use` must not call hooks internally.",
          ],
        },
        table: {
          title: {
            ar: "متى تستخدم Custom Hook مقابل `Context`؟",
            en: "Custom Hook vs. Context",
          },
          headers: {
            ar: ["السؤال", "`Custom Hook`", "`Context`"],
            en: ["Question", "Custom Hook", "Context"],
          },
          rows: [
            {
              cellsAr: [
                "ماذا يُشارك؟",
                "المنطق (الحالة والآثار تعاد لكل مكوّن)",
                "القيمة/الحالة نفسها عبر الشجرة",
              ],
              cellsEn: [
                "What is shared?",
                "Logic only (each caller gets fresh state)",
                "The actual live value across a subtree",
              ],
            },
            {
              cellsAr: [
                "هل يتطلب Wrapper في JSX؟",
                "لا — يُستدعى مباشرةً",
                "نعم — يتطلب `<MyContext value={...}>`",
              ],
              cellsEn: [
                "Requires a JSX wrapper?",
                "No — call directly in any component",
                "Yes — requires `<MyContext value={...}>`",
              ],
            },
            {
              cellsAr: [
                "مثال نموذجي",
                "`useDebouncedValue`، `useMediaQuery`",
                "`ThemeContext`، `LocaleContext`، `AuthContext`",
              ],
              cellsEn: [
                "Typical example",
                "`useDebouncedValue`, `useMediaQuery`",
                "`ThemeContext`, `LocaleContext`, `AuthContext`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تصميم واجهة الإرجاع: `Tuple` مقابل `Object` API",
          en: "Designing return APIs: Tuple vs. Object",
        },
        paragraphs: {
          ar: [
            "قبل أن يستهلك فريقك الـ Hook، فكّر في شكل القيمة التي يُرجِعها. إذا كان الـ Hook يُرجِع **قيمتين مترابطتين** يشبهان `useState` (مثل القيمة الحالية ودالة تحديثها) ويرغب المستدعي كثيرًا في إعادة تسميتهما بحرية، فإرجاع **`tuple`** (`[value, setValue] as const`) ممتاز ومختصر.",
            "أما إذا كان الـ Hook يُرجِع **ثلاث قيم أو أكثر**، أو حقولًا اختيارية، فإرجاع **`object`** (مثل `{ data, error, isLoading, retry }`) أوضح بكثير لأنه يسمح بتفكيك الأسماء التي يحتاجها المستدعي فقط دون الاهتمام بالترتيب. تذكّر دائمًا إضافة **`as const`** في TypeScript عند إرجاع `tuple` حتى لا يوسّع المترجم النوع إلى مصفوفة عامة `(T | U)[]`.",
          ],
          en: [
            "Think intentionally about what your hook returns. When a hook yields **two tightly paired values** resembling `useState` (like a value and its setter) that callers frequently rename, returning a **`tuple`** (`[value, setValue] as const`) feels idiomatic and concise.",
            "When a hook returns **three or more values** or optional helpers, return an **`object`** (such as `{ data, error, isLoading, retry }`) so callers can destructure only the fields they need by name without memorizing positional order. Always append **`as const`** to tuple returns in TypeScript so the compiler preserves exact positional types instead of widening them to a union array `(T | U)[]`.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة بين إرجاع `tuple` وإرجاع `object`",
            en: "Comparing tuple vs. object return shapes",
          },
          headers: {
            ar: ["الشكل", "الميزة الأساسية", "متى نختاره؟"],
            en: ["Shape", "Key advantage", "When to choose"],
          },
          rows: [
            {
              cellsAr: [
                "`[value, toggle] as const`",
                "سهولة إعادة التسمية عند التفكيك",
                "2 قيم فقط (يشبه `useState`)",
              ],
              cellsEn: [
                "`[value, toggle] as const`",
                "Easy renaming during destructuring",
                "2 values (like `useState`)",
              ],
            },
            {
              cellsAr: [
                "`{ data, isLoading, retry }`",
                "توثيق ذاتي وتجاهل الحقول غير المطلوبة",
                "3 قيم فأكثر أو خيارات قابلة للتوسع مستقبلًا",
              ],
              cellsEn: [
                "`{ data, isLoading, retry }`",
                "Self-documenting; easy to skip unused fields",
                "3+ values or APIs likely to grow",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أمثلة إنتاجية (1): `useDebouncedValue` و`useMediaQuery` مع `useSyncExternalStore`",
          en: "Production examples (1): `useDebouncedValue` and `useMediaQuery` with `useSyncExternalStore`",
        },
        paragraphs: {
          ar: [
            "أحد أكثر الـ Hooks فائدةً في البحث الفوري هو **`useDebouncedValue`**: يؤجّل تحديث القيمة المشتقّة لمدة محددة (مثلاً 300ms) بعد توقّف المستخدم عن الكتابة. في كل مرة تتغيّر `value`، تلغي دالة التنظيف `clearTimeout` المؤقت السابق وتبدأ مؤقتًا جديدًا، مما يمنع إغراق الخادم بعشرات الطلبات مع كل حرف.",
            "أما للاشتراك في واجهات المتصفح الخارجية مثل `window.matchMedia`، فتجنّب النمط القديم (`useState` + `useEffect`). الحل الرسمي في React 18 و19 هو **`useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)`**: يضمن تزامن القراءة دون تمزّق (`tearing`) ويوفر قيمة آمنة لـ SSR عبر `getServerSnapshot` تمنع أخطاء `hydration mismatch` عند تصيير الصفحة على الخادم.",
          ],
          en: [
            "A classic workhorse for search inputs is **`useDebouncedValue`**: it delays updating a derived value until the user pauses typing for `delayMs` (e.g., 300ms). On every change, the effect cleanup calls `clearTimeout` on the previous timer before scheduling a new one, sparing your backend from firing a request on every single keystroke.",
            "For subscribing to external browser APIs like `window.matchMedia`, skip the legacy `useState` + `useEffect` pattern. React 18/19's official primitive is **`useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)`**: it guarantees tear-free reads and supplies an SSR-safe `getServerSnapshot` to prevent hydration mismatches during server rendering.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

// 1) يؤجل القيم سريعة التغير (مثل استعلامات البحث)
export function useDebouncedValue<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebounced(value);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}

// 2) يشترك بأمان في استعلامات وسائط CSS (آمن للخادم، بلا عدم تطابق تفعيل)
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  const getSnapshot = () => window.matchMedia(query).matches;
  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}`,
          expectedOutput: "useDebouncedValue('rea') ← تبقى القيمة السابقة 300ms ثم تصبح 'rea'\nuseMediaQuery ← true/false حسب مطابقة الاستعلام، وعلى الخادم false",
          explanation: {
            ar: "لاحظ أن `useMediaQuery` يمرّر `subscribe` مثبّتًا بـ`useCallback` لكل `query`، ولا يستدعي `window` أثناء SSR بفضل `getServerSnapshot` الذي يرجع `false`.",
            en: "`useMediaQuery` stabilizes `subscribe` with `useCallback` keyed on `query`, and `getServerSnapshot` safely returns `false` during SSR so `window` is never touched on the server.",
          },
        },
      },
      {
        title: {
          ar: "أمثلة إنتاجية (2): `useLocalStorage` مع معالجة الأخطاء بـ`try/catch` وأمان SSR",
          en: "Production examples (2): SSR-safe `useLocalStorage` with `try/catch`",
        },
        paragraphs: {
          ar: [
            'القراءة والكتابة في `window.localStorage` قد تفشل في بيئات حقيقية كثيرة: وضع التصفّح الخاص (`private browsing`) قد يمنع التخزين، قد تمتلئ المساحة (`QuotaExceededError`)، أو قد يحتوي المفتاح على نص JSON تالف. لذلك يجب تغليف كل قراءة وكتابة داخل **`try/catch`** مع التحقق من `typeof window === "undefined"` حتى لا ينهار التطبيق أثناء التصيير على الخادم (Next.js SSR).',
            "وتذكّر جانب الأمان: استخدم `localStorage` لتفضيلات الواجهة غير الحساسة فقط (مثل اللغة أو فتح/طي القائمة الجانبية)، ولا تخزّن فيه كلمات مرور أو رموز وصول (`access tokens`) حساسة.",
          ],
          en: [
            'Reading and writing `window.localStorage` fails more often in production than beginners expect: private browsing may block storage, quotas can fill up (`QuotaExceededError`), or stored JSON may be corrupted. Always wrap both reads and writes in **`try/catch`** and guard against `typeof window === "undefined"` for Next.js SSR safety.',
            "Keep security in mind too: reserve `localStorage` strictly for non-sensitive UI preferences (like sidebar state or display density)—never store passwords or sensitive access tokens there.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useCallback, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }
    try {
      const raw = window.localStorage.getItem(key);
      return raw !== null ? (JSON.parse(raw) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const valueToStore = next instanceof Function ? next(prev) : next;
        try {
          if (typeof window !== "undefined") {
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
          }
        } catch {
          // تجاهل أخطاء الحصة/الخصوصية لتبقى الواجهة مستجيبة
        }
        return valueToStore;
      });
    },
    [key],
  );

  return [storedValue, setValue] as const;
}`,
          expectedOutput: "أول عرض ← القيمة المحفوظة في localStorage أو initialValue\nsetValue ← تُحدَّث الواجهة ويُحفظ JSON في localStorage",
          explanation: {
            ar: "المُهيِّئ الكسول داخل `useState(() => ...)` يقرأ `localStorage` مرة واحدة فقط، كما أن `setValue` يدعم تمرير دالة تحديث تمامًا مثل `useState` مع الحفاظ على استجابة الواجهة حتى لو رُفضت الكتابة.",
            en: "The lazy initializer in `useState` reads `localStorage` only once on mount, and `setValue` supports functional updaters just like `useState` while keeping the UI working even if storage writes fail.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تخزّن الأسرار أو رموز الجلسة في `localStorage`",
            en: "Never store secrets or session tokens in `localStorage`",
          },
          body: {
            ar: "أي شيفرة JavaScript تعمل داخل الصفحة (بما في ذلك هجمات XSS) تستطيع قراءة `localStorage` بحرية. احتفظ برموز المصادقة في `HttpOnly; Secure; SameSite` cookies يُديرها الخادم.",
            en: "Any JavaScript executing on the page (including XSS payloads) can read `localStorage`. Keep auth tokens in server-managed `HttpOnly; Secure; SameSite` cookies.",
          },
        },
      },
      {
        title: {
          ar: "تجنّب الـ `god-hooks` ونموذج التفكير في اختبار الـ Custom Hooks",
          en: "Avoiding bloated god-hooks and the mental model for testing",
        },
        paragraphs: {
          ar: [
            "تمامًا مثل المكوّنات، قد ينمو الـ Custom Hook ليصبح **`god-hook`** ضخمًا يجمع جلب البيانات والتحقق من النماذج والرسوم المتحركة والتنقل داخل دالة واحدة بطول 400 سطر تُسمّى `usePageLogic`. الحل هو **التماسك (`cohesion`)**: استخرج كل سلوك واضح باسم يعكس *هدفه للمستخدم* (مثل `useDebouncedValue` و`useMediaQuery` و`useLessonFilters`) واجعل المكوّن يركّبها معًا بوضوح.",
            "وعند **اختبار** الـ Custom Hook، لا تختبر تفاصيله الداخلية (مثل محاولة mock لـ`useState` أو التأكد من عدد مرات استدعاء `useEffect`). بدلًا من ذلك، تعامل معه كـ**صندوق أسود له عقد عام**: اعرضه داخل مكوّن مضيف صغير (أو استخدم `renderHook` من React Testing Library)، شغّل التفاعلات عبر `act`، ثم تحقّق من **القيم المُرجَعة والسلوك الخارجي** بما في ذلك التنظيف عند إلغاء التثبيت (`unmount`).",
          ],
          en: [
            "Just like components, a custom hook can degenerate into a 400-line **`god-hook`** named `usePageLogic` that mixes fetching, form validation, analytics, and modals. Favor **cohesion** instead: keep hooks small and named for *what* they accomplish (`useDebouncedValue`, `useMediaQuery`, `useLessonFilters`), and compose them transparently inside your component.",
            "When **testing** a custom hook, do not assert on internal implementation details (like mocking `useState` or counting effect runs). Treat it as a **black box with a public contract**: render it via a minimal host component (or React Testing Library's `renderHook`), trigger updates inside `act`, and assert on **returned values, external side effects, and unmount cleanup**.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توقّع مشاركة الحالة بين مكوّنين يستدعيان نفس الـ Custom Hook",
          en: "Expecting two components calling the same hook to share state",
        },
        body: {
          ar: "كل استدعاء لـ`useMyHook()` يعطي المكوّن نسخته الخاصة تمامًا من `useState` و`useEffect`. لمشاركة نفس القيمة الحيّة بين مكوّنات متعددة، استخدم `lift state up` أو `Context`.",
          en: "Each call to `useMyHook()` gives the calling component its own isolated `useState` and `useEffect` instances. To share live state across components, lift state up or use `Context`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إهمال البادئة `use` عند كتابة دالة تستدعي Hooks",
          en: "Omitting the `use` prefix on a function that calls Hooks",
        },
        body: {
          ar: "تسمية الدالة `getMediaQuery()` بينما تستدعي `useSyncExternalStore` داخلها تكسر اصطلاح React وتمنع ESLint من اكتشاف مخالفات قواعد الـ Hooks. استخدم البادئة `use` دائمًا.",
          en: "Naming a function `getMediaQuery()` while calling `useSyncExternalStore` inside breaks React's contract and blinds the ESLint Rules of Hooks checker. Always prefix with `use`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `useEffect` للاشتراك في واجهات المتصفح بدلًا من `useSyncExternalStore`",
          en: "Using `useEffect` instead of `useSyncExternalStore` for browser subscriptions",
        },
        body: {
          ar: "قراءة `window.matchMedia` داخل `useState` + `useEffect` تؤدي غالبًا إلى وميض بصري وأخطاء `hydration mismatch` في SSR. اعتمد على `useSyncExternalStore` مع `getServerSnapshot`.",
          en: "Reading `window.matchMedia` inside `useState` + `useEffect` frequently causes visual flicker and SSR hydration mismatches. Prefer `useSyncExternalStore` with `getServerSnapshot`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء `useToggle` بواجهة `tuple` نظيفة",
          en: "Exercise 1: Build `useToggle` with a clean tuple API",
        },
        prompt: {
          ar: "اكتب Hook مخصّصًا باسم `useToggle(initial?: boolean)` يُرجِع `[isOpen, toggle, setIsOpen] as const` حيث تكون `toggle` ثابتة الهوية باستخدام `useCallback`.",
          en: "Write a `useToggle(initial?: boolean)` custom hook returning `[isOpen, toggle, setIsOpen] as const` where `toggle` has a stable reference via `useCallback`.",
        },
        requirements: {
          ar: [
            "القيمة الافتراضية لـ`initial` هي `false`.",
            "استخدم دالة تحديث وظيفية `setValue((prev) => !prev)` داخل `toggle`.",
            "أضف `as const` للحفاظ على دقة أنواع `tuple` في TypeScript.",
          ],
          en: [
            "Default `initial` to `false`.",
            "Use the functional updater `setValue((prev) => !prev)` inside `toggle`.",
            "Return `as const` to preserve exact tuple typing in TypeScript.",
          ],
        },
        hint: {
          ar: "لأن `toggle` تعتمد على `setValue((prev) => !prev)`، فإن مصفوفة اعتماديات `useCallback` ستكون فارغة `[]`.",
          en: "Because `toggle` uses the functional updater `setValue((prev) => !prev)`, `useCallback`'s dependency array can be `[]`.",
        },
        solution: {
          language: "TSX",
          code: `import { useCallback, useState } from "react";

export function useToggle(initial = false) {
  const [value, setValue] = useState(initial);

  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  return [value, toggle, setValue] as const;
}`,
          explanation: {
            ar: "واجهة `tuple` تسمح للمستدعي بتسمية القيم كما يشاء: `const [isMenuOpen, toggleMenu] = useToggle()`.",
            en: "The tuple API lets callers pick contextual names: `const [isMenuOpen, toggleMenu] = useToggle()`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بناء `useOnlineStatus` باستخدام `useSyncExternalStore`",
          en: "Exercise 2: Build `useOnlineStatus` with `useSyncExternalStore`",
        },
        prompt: {
          ar: "اكتب `useOnlineStatus()` يشترك في حدثَي `online` و`offline` على كائن `window` ويرجع `true` على الخادم (`getServerSnapshot`) لتفادي أخطاء SSR.",
          en: "Write `useOnlineStatus()` subscribing to `window`'s `online` and `offline` events and returning `true` on the server (`getServerSnapshot`) for SSR safety.",
        },
        requirements: {
          ar: [
            "عرّف الدالة `subscribe` خارج الـ Hook حتى تبقى ثابتة المرجع دائمًا.",
            "أزل المستمعين داخل دالة التنظيف المُرجَعة من `subscribe`.",
          ],
          en: [
            "Define `subscribe` at module scope so its reference never changes.",
            "Remove both event listeners inside the cleanup function returned by `subscribe`.",
          ],
        },
        hint: {
          ar: "مرّر الدوال الثلاث إلى `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)`.",
          en: "Pass the three callbacks to `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)`.",
        },
        solution: {
          language: "TSX",
          code: `import { useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("online", onStoreChange);
  window.addEventListener("offline", onStoreChange);
  return () => {
    window.removeEventListener("online", onStoreChange);
    window.removeEventListener("offline", onStoreChange);
  };
}

function getSnapshot() {
  return navigator.onLine;
}

function getServerSnapshot() {
  return true;
}

export function useOnlineStatus(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}`,
          explanation: {
            ar: "هذا النمط يطابق تمامًا المثال الموصى به في توثيق `react.dev`: خالٍ من `useEffect` وآمن تمامًا في SSR.",
            en: "This matches the exact pattern recommended on `react.dev`: zero `useEffect` boilerplate and completely SSR-safe.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الـ Custom Hooks تعيد استخدام **المنطق التفاعلي** فقط؛ كل استدعاء يمنح المكوّن حالة مستقلة تمامًا.",
      "ابدأ اسم كل Hook بالبادئة `use` متبوعةً بحرف كبير ليعمل مدقّق قواعد الـ Hooks بنجاح.",
      "استخدم `tuple` (`as const`) لواجهة ثنائية القيم قابلة لإعادة التسمية، و`object` للواجهات ذات 3 حقول أو أكثر.",
      "اعتمد `useSyncExternalStore` للاشتراك في واجهات المتصفح الخارجية، وغلّف `localStorage` بـ`try/catch` وحارس SSR.",
      "أبقِ الـ Hooks صغيرة ومتماسكة، واختبرها عبر سلوكها العام ومخرجاتها لا عبر تفاصيلها الداخلية.",
    ],
    takeawaysEn: [
      "Custom hooks reuse **stateful logic**, never state itself—every call creates isolated state inside the caller.",
      "Always prefix hook names with `use` followed by a capital letter so the Rules of Hooks linter can verify calls.",
      "Return tuples (`as const`) for 2-value renameable APIs and objects for 3+ fields.",
      "Use `useSyncExternalStore` for external browser subscriptions, and wrap `localStorage` with `try/catch` plus SSR guards.",
      "Keep hooks small and cohesive, and test their public contract rather than internal implementation details.",
    ],
    glossary: [
      {
        term: "Custom Hook",
        definition: {
          ar: "دالة JavaScript يبدأ اسمها بـ`use` ويمكنها استدعاء Hooks أخرى لإعادة استخدام منطق الحالة والتأثيرات بين عدة مكونات.",
          en: "A JavaScript function prefixed with `use` that composes built-in hooks to reuse stateful logic across components.",
        },
      },
      {
        term: "useSyncExternalStore",
        definition: {
          ar: "Hook مدمج في React 18/19 للاشتراك الآمن في مصادر حالة خارجية (مثل `matchMedia` أو مخزن خارجي) مع دعم `getServerSnapshot` لـ SSR.",
          en: "A built-in React 18/19 hook for tear-free subscriptions to external stores and browser APIs with SSR snapshot support.",
        },
      },
      {
        term: "Debounce",
        definition: {
          ar: "تأجيل تنفيذ أو تحديث قيمة حتى يمر فاصل زمني محدد دون تغيّرات جديدة (شائع في حقول البحث).",
          en: "Delaying an update or action until a quiet period passes with no new events (commonly used for search inputs).",
        },
      },
      {
        term: "Hydration Mismatch",
        definition: {
          ar: "خطأ يحدث عندما يختلف ناتج HTML المصيَّر على الخادم عن أول عرض على المتصفح (مثلاً بسبب قراءة `window` مباشرةً أثناء العرض).",
          en: "An error occurring when server-rendered HTML does not match the client's initial render (often from reading `window` directly during render).",
        },
      },
      {
        term: "God-Hook",
        definition: {
          ar: "نمط مضاد يكون فيه Hook واحد ضخم يجمع عدة مسؤوليات غير مترابطة، مما يصعّب صيانته واختباره.",
          en: "An anti-pattern where a single oversized hook bundles unrelated responsibilities, making it hard to maintain and test.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

export function useDebouncedValue<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function SearchResponsiveDemo() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 350);
  const isWide = useMediaQuery("(min-width: 768px)");

  return (
    <section aria-label="تجربة Custom Hooks">
      <label htmlFor="course-search">ابحث في الدروس / Search lessons</label>
      <input
        id="course-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="اكتب للبحث..."
      />
      <p>القيمة المؤجّلة: {debouncedQuery || "—"}</p>
      <p>العرض: {isWide ? "شاشة عريضة / Desktop" : "شاشة صغيرة / Mobile"}</p>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "إذا استدعى مكوّن `Header` ومكوّن `Sidebar` نفس الـ Custom Hook `useCounter()`، فماذا يحدث عند زيادة العداد داخل `Header`؟",
        questionEn:
          "If both `Header` and `Sidebar` call the same custom hook `useCounter()`, what happens when `Header` increments its count?",
        optionsAr: [
          "يتغيّر العداد في `Header` و`Sidebar` معًا تلقائيًا لأن الحالة مشتركة.",
          "يتغيّر العداد في `Header` فقط؛ لأن كل استدعاء للـ Hook ينشئ حالة مستقلة تمامًا.",
          "يرمي React خطأ لأن استدعاء نفس الـ Hook مرتين ممنوع.",
          "يُعاد عرض التطبيق كاملًا لمزامنة القيمة.",
        ],
        optionsEn: [
          "Both `Header` and `Sidebar` update automatically because the state is shared.",
          "Only `Header` updates because every hook call creates completely isolated state.",
          "React throws an error because calling the same hook twice is forbidden.",
          "The entire app re-renders to synchronize the value.",
        ],
        answer: 1,
        explanationAr:
          "الـ Custom Hooks تعيد استخدام المنطق التفاعلي لا الحالة نفسها. لمشاركة نفس العداد بين مكوّنين يجب رفع الحالة إلى أب مشترك أو استخدام `Context`.",
        explanationEn:
          "Custom hooks reuse stateful logic, not the state itself. Lift state up or use `Context` when two components need to share the exact same live value.",
      },
      {
        questionAr:
          "أي React Hook هو الخيار الرسمي الأفضل لبناء `useMediaQuery` آمن في SSR؟",
        questionEn:
          "Which built-in React hook is the official choice for building an SSR-safe `useMediaQuery`?",
        optionsAr: [
          "`useLayoutEffect`",
          "`useMemo`",
          "`useReducer`",
          "`useSyncExternalStore`",
        ],
        optionsEn: [
          "`useLayoutEffect`",
          "`useMemo`",
          "`useReducer`",
          "`useSyncExternalStore`",
        ],
        answer: 3,
        explanationAr:
          "`useSyncExternalStore` مصمّم تحديدًا للاشتراك في مصادر خارجية مثل `window.matchMedia` ويوفر معامل `getServerSnapshot` لتفادي أخطاء `hydration mismatch`.",
        explanationEn:
          "`useSyncExternalStore` is designed specifically for external subscriptions like `window.matchMedia` and includes `getServerSnapshot` to avoid hydration mismatches.",
      },
      {
        questionAr:
          "متى يُفضَّل إرجاع كائن (`object`) من Custom Hook بدلًا من مصفوفة ثنائية (`tuple`)؟",
        questionEn:
          "When should a custom hook prefer returning an object over a tuple?",
        optionsAr: [
          "عندما يعيد 3 قيم أو أكثر أو حقولًا اختيارية يريد المستدعي تفكيكها بالاسم.",
          "عندما يعيد قيمة واحدة فقط مثل `boolean`.",
          "لا يُنصح بإرجاع كائن أبدًا في TypeScript.",
          "فقط عندما يستخدم الـ Hook دالة `useReducer`.",
        ],
        optionsEn: [
          "When returning 3 or more values or optional fields that callers should destructure by name.",
          "When returning only a single `boolean` value.",
          "Never—objects are discouraged for custom hooks in TypeScript.",
          "Only when the hook internally uses `useReducer`.",
        ],
        answer: 0,
        explanationAr:
          "إرجاع كائن يجعل الواجهة ذاتية التوثيق ويسمح للمستدعي بأخذ الحقول التي يحتاجها فقط دون تذكّر ترتيبها، بينما يناسب `tuple` الواجهات الثنائية مثل `useState`.",
        explanationEn:
          "Objects are self-documenting and let callers pick only the fields they need without remembering positional order, whereas tuples fit 2-value APIs like `useState`.",
      },
      {
        questionAr:
          "ما هو الأسلوب الصحيح للتعامل مع أخطاء التخزين عند بناء `useLocalStorage`؟",
        questionEn:
          "What is the right way to handle storage failures when writing `useLocalStorage`?",
        optionsAr: [
          "افتراض أن `window.localStorage` متاح دائمًا ويعمل بلا أخطاء.",
          "تخزين كلمات المرور ورموز الوصول فيه لتجنّب فقدانها عند التحديث.",
          'التحقق من `typeof window !== "undefined"` وتغليف القراءة/الكتابة بـ`try/catch` والرجوع إلى `initialValue` عند الفشل.',
          "إعادة تحميل الصفحة تلقائيًا عند حدوث `QuotaExceededError`.",
        ],
        optionsEn: [
          "Assume `window.localStorage` always exists and never throws.",
          "Store passwords and access tokens there so refreshes keep users logged in.",
          'Guard with `typeof window !== "undefined"`, wrap reads/writes in `try/catch`, and fall back to `initialValue`.',
          "Force a full page reload whenever `QuotaExceededError` occurs.",
        ],
        answer: 2,
        explanationAr:
          "قد يكون `localStorage` محجوبًا أو ممتلئًا أو يحتوي على JSON تالف، كما لا وجود لـ`window` على الخادم؛ لذا تحمي حراسة SSR و`try/catch` الواجهة من الانهيار.",
        explanationEn:
          "`localStorage` can be blocked, full, or contain corrupted JSON, and `window` does not exist on the server; SSR guards plus `try/catch` keep the UI resilient.",
      },
    ],
  },
];
