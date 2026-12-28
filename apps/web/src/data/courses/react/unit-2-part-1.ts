import type { CourseLesson } from "@/data/course-types";

export const reactUnit2Part1: CourseLesson[] = [
  {
    slug: "rules-of-hooks-internals",
    titleAr:
      "قواعد الـ Hooks من الداخل: قائمة Fiber المترابطة، ثبات ترتيب الاستدعاء، `useId`، وفحص ESLint",
    titleEn:
      "Rules of Hooks Internals: Fiber linked lists, call-order invariants, `useId`, and ESLint",
    summaryAr:
      "لماذا أُنشئت الـ Hooks كبديل عملي لإعادة استخدام المنطق في مكوّنات الدوال، وكيف يخزّن React حالة كل Hook في قائمة مترابطة أحادية (`memoizedState`) على عقدة Fiber الخاصة بكل نسخة من المكوّن، ولماذا يجب أن يبقى ترتيب الاستدعاء مطابقًا تمامًا في كل تصيير، وتشريح انتهاكات الشروط والحلقات والـ Early Returns، وكيف تمنع إضافة ESLint (`react-hooks/rules-of-hooks`) هذه الأخطاء، واستخدام `useId` لتوليد معرّفات وصول فريدة وآمنة للـ SSR.",
    summaryEn:
      "Why Hooks exist for reusing stateful logic in function components, how React stores each Hook inside a singly linked list (`memoizedState`) on the component instance's Fiber node, why call order must stay identical on every render, concrete violations in conditionals/loops/early returns, how `eslint-plugin-react-hooks` enforces the rules statically, and using `useId` for SSR-safe unique accessibility IDs.",
    duration: "85 دقيقة",
    source: "https://react.dev/reference/rules/rules-of-hooks",
    prerequisitesAr: [
      "الوحدة الأولى: فهم النموذج الذهني لـ React، وعقدة Fiber، ومرحلتَي Render وCommit.",
      "إتقان أساسيات `useState` وإعادة التصيير (Re-rendering) في React.",
    ],
    prerequisitesEn: [
      "Unit 1: understanding React's mental model, Fiber nodes, and the Render vs Commit phases.",
      "Comfort with basic `useState` and how React triggers re-renders.",
    ],
    objectivesAr: [
      "شرح المشكلات التي حلّتها الـ Hooks مقارنةً بمشاركة المنطق عبر أنماط المجموعات القديمة (HOCs وRender Props).",
      "تفسير كيف يحتفظ React بحالة كل Hook عبر قائمة مترابطة أحادية (`memoizedState`) على عقدة Fiber.",
      "تشخيص انتهاكات ترتيب الاستدعاء في الشروط والحلقات والإرجاعات المبكرة وإصلاحها.",
      "استخدام `useId` لتوليد معرّفات وصول (`htmlFor` / `aria-describedby`) ثابتة ومتوافقة مع SSR والـ Hydration.",
    ],
    objectivesEn: [
      "Explain the problems Hooks solved compared with legacy stateful-logic reuse patterns (HOCs and Render Props).",
      "Trace how React stores Hook nodes in a singly linked list (`memoizedState`) on each component instance's Fiber.",
      "Diagnose and fix call-order violations caused by conditionals, loops, and early returns.",
      "Use `useId` to generate stable, SSR- and hydration-safe accessibility IDs (`htmlFor`, `aria-describedby`).",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا وُجدت الـ Hooks؟ إعادة استخدام المنطق دون تعقيد الشجرة",
          en: "Why Hooks exist: reusing stateful logic without wrapper hell",
        },
        paragraphs: {
          ar: [
            "قبل ظهور الـ Hooks في React 16.8، كانت مكوّنات الدوال عاجزة عن امتلاك حالة داخلية أو الاستجابة للتزامن مع أنظمة خارجية. إذا أراد الفريق مشاركة منطق ذي حالة (مثل تتبّع حجم النافذة أو إدارة نموذج أو اشتراك في حدث)، كان يلجأ إلى أنماط مثل **Higher-Order Components (HOCs)** أو **Render Props** أو **Mixins** في الكلاسات، مما أنتج شجرة مكوّنات عميقة متداخلة («Wrapper Hell») تصعب قراءتها وتصحيحها.",
            "قدّمت الـ **Hooks** طريقة مباشرة لاستدعاء الحالة والتأثيرات والقدرات الداخلية لـ React **من داخل مكوّنات الدوال نفسها** ومن داخل **Custom Hooks**. هذا يفصل المنطق القابل لإعادة الاستخدام إلى دوال بسيطة يمكن تركيبها معًا بحرية دون إضافة أي عقد إضافية إلى شجرة React أو DOM، مع الحفاظ على نموذج `UI = f(state)` الواضح.",
          ],
          en: [
            "Before Hooks arrived in React 16.8, function components could not hold local state or synchronize with external systems. Teams had to reuse stateful logic with **Higher-Order Components (HOCs)**, **Render Props**, or class mixins — patterns that wrapped components in layers of indirection («wrapper hell») and obscured data flow in DevTools.",
            "**Hooks** let function components and **Custom Hooks** tap directly into React features like state, refs, and effects. Instead of restructuring your component hierarchy to share behavior, you compose plain functions together without adding extra wrapper nodes to the React tree or DOM.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة طرق إعادة استخدام المنطق ذي الحالة في React",
            en: "Comparing stateful-logic reuse patterns in React",
          },
          headers: {
            ar: [
              "الأسلوب",
              "التأثير على شجرة المكوّنات",
              "تعارض الأسماء",
              "الوضع في React 19",
            ],
            en: [
              "Pattern",
              "Component tree impact",
              "Naming collisions",
              "Status in React 19",
            ],
          },
          rows: [
            {
              cellsAr: [
                "Class Mixins",
                "لا يضيف أغلفة، لكنه يخلط الأساليب ضمنيًا",
                "مرتفع جدًا (تعارض دوال دورة الحياة)",
                "مهجور منذ سنوات",
              ],
              cellsEn: [
                "Class mixins",
                "No extra wrappers, but implicit method merging",
                "High (lifecycle method collisions)",
                "Deprecated long ago",
              ],
            },
            {
              cellsAr: [
                "HOCs / Render Props",
                "يضيف طبقات غلاف عميقة (Wrapper Hell)",
                "متوسط (تعارض `props` بين الأغلفة)",
                "لا يزال يعمل لكنه نادر للمنطق الجديد",
              ],
              cellsEn: [
                "HOCs / Render Props",
                "Adds deep nesting layers (wrapper hell)",
                "Moderate (prop name collisions)",
                "Still works, rarely preferred for new logic",
              ],
            },
            {
              cellsAr: [
                "Custom Hooks",
                "صفر عقد إضافية في الشجرة أو DOM",
                "منعدم (تعيد قيَمًا وتُسمّيها كما تشاء)",
                "الأسلوب القياسي والموصى به",
              ],
              cellsEn: [
                "Custom Hooks",
                "Zero extra nodes in React tree or DOM",
                "None (you name returned values locally)",
                "Standard recommended pattern",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "البنية الداخلية: قائمة مترابطة أحادية (`memoizedState`) على عقدة Fiber",
          en: "Under the hood: Fiber's singly linked list (`memoizedState`)",
        },
        paragraphs: {
          ar: [
            "السؤال الجوهري الذي يحلّ غموض قواعد الـ Hooks هو: **كيف يعرف React أي قيمة حالة تخص أي استدعاء `useState` عندما لا تمرّر له أي اسم أو مفتاح؟** الإجابة تكمن في بنية Fiber التي تعلّمتها في الوحدة الأولى. كل نسخة حيّة من مكوّن دالة تمتلك عقدة Fiber خاصة بها، وتحمل هذه العقدة حقلًا اسمه **`memoizedState`** يشير إلى أول عقدة في **قائمة مترابطة أحادية (Singly Linked List)** من كائنات الـ Hook.",
            "أثناء **أول تصيير (Mount)**، كلما استدعيت Hook (`useState`، `useRef`، `useEffect`...) ينشئ React كائن Hook جديدًا ويضيفه إلى نهاية القائمة المترابطة، ثم يربط كل عقدة بالعقدة التالية عبر المؤشّر `next`. وأثناء **كل تصيير لاحق (Update)**، يبدأ React بمؤشّر `workInProgressHook` من رأس القائمة (`memoizedState`) ويمشي خطوة بخطوة: الاستدعاء الأول يقرأ العقدة الأولى، والثاني يقرأ العقدة الثانية، والثالث يقرأ الثالثة — **بالترتيب الزمني للاستدعاء فقط**.",
          ],
          en: [
            "The key insight behind the Rules of Hooks answers a simple question: **how does React know which state slot belongs to which `useState` call when you pass no string key or name?** Every mounted instance of a function component owns a Fiber node, and that Fiber stores a **`memoizedState`** pointer to the head of a **singly linked list** of Hook objects.",
            "During the **initial mount**, each Hook call (`useState`, `useRef`, `useEffect`, etc.) appends a new Hook node linked by its `next` pointer. On every **subsequent re-render**, React walks that exact list from head to tail using an internal cursor: the 1st Hook call reads node 1, the 2nd reads node 2, the 3rd reads node 3. React identifies Hooks **strictly by call order**, never by variable name.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// الشكل المفهومي المبسط لقائمة Hooks المترابطة في Fiber:
type HookNode = {
  memoizedState: unknown; // قيمة حالة أو كائن ref أو كائن أثر أو معرّف
  queue: unknown; // طابور تحديثات معلّقة (لـuseState/useReducer)
  next: HookNode | null; // مؤشر إلى Hook التالي المستدعى في هذا العرض
};

// لهذا المكوّن:
export function ProfileHeader() {
  const [name, setName] = useState("Amira");     // عقدة Hook رقم 1
  const [isOnline, setIsOnline] = useState(true); // عقدة Hook رقم 2
  const headingId = useId();                      // عقدة Hook رقم 3

  return <h2 id={headingId}>{name} ({isOnline ? "online" : "away"})</h2>;
}

// Fiber.memoizedState يشير إلى:
//   Node #1 ("Amira") -> Node #2 (true) -> Node #3 (":r0:") -> null`,
          expectedOutput: "[يظهر] Amira (online)\nقائمة Hooks: \"Amira\" ← true ← \":r0:\" ← null",
          explanation: {
            ar: "كل استدعاء Hook يتقدّم خطوة واحدة عبر المؤشّر `next`. لهذا السبب لا يرى React أسماء المتغيّرات مثل `name` أو `isOnline` إطلاقًا؛ بل يرى «الخانة 1» و«الخانة 2» و«الخانة 3».",
            en: "Each Hook call advances the cursor by one `next` pointer. React never sees your local variable names `name` or `isOnline` — it only sees slot #1, slot #2, and slot #3.",
          },
        },
      },
      {
        title: {
          ar: "لماذا يؤدي استدعاء الـ Hooks داخل شروط أو حلقات إلى انهيار الحالة؟",
          en: "Why calling Hooks in conditionals, loops, or after early returns breaks state",
        },
        paragraphs: {
          ar: [
            "إذا أضفت شرطًا مثل `if (isLoggedIn) { useState(...); }`، ففي التصيير الأول عندما تكون `isLoggedIn = true` تُنشأ 3 عقد في القائمة. أما إذا أصبحت `isLoggedIn = false` في التصيير الثاني، فسيُتخطّى الاستدعاء الأول، مما يجعل الاستدعاء الثاني يقرأ **عقدة الخانة الأولى**، والثالث يقرأ **عقدة الخانة الثانية** — تنزاح جميع القيم خانة واحدة إلى الوراء (`Pointer Shift`)!",
            "النفس الخلل يقع داخل الحلقات (`for` / `map`) عندما يتغيّر طول المصفوفة، أو بعد عبارة **`return` مبكرة** تمنع استدعاء بقية الـ Hooks في بعض التصييرات. لهذا تفرض React قاعدتَين صارمتَين: **(1) استدعِ الـ Hooks في المستوى الأعلى فقط (Top Level)** قبل أي `return` مبكر وخارج الشروط والحلقات والدوال المتداخلة، و**(2) استدعِ الـ Hooks من دوال React فقط** (مكوّنات أو Custom Hooks تبدأ بـ `use`).",
          ],
          en: [
            "If you wrap a Hook in `if (isLoggedIn)`, mount creates three nodes while `isLoggedIn` is `true`. The moment `isLoggedIn` flips to `false`, the skipped call shifts the cursor off by one: the next Hook silently reads the **wrong slot**, corrupting state types and values across the rest of the component.",
            "Dynamic loops (`for`, `.map`) cause the same mismatch whenever array length changes, and placing a Hook after an **early `return`** skips it conditionally. That is why React enforces two invariants: **(1) only call Hooks at the top level** — never inside conditions, loops, nested functions, `try/catch`, or after early returns; and **(2) only call Hooks from React function components or Custom Hooks** (names starting with `use`).",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// ❌ معطوب: Hook داخل شرط يزيح قائمة Fiber المترابطة
export function UserFormBroken({ showBio }: { showBio: boolean }) {
  const [name, setName] = useState("");
  if (showBio) {
    // عندما تصبح showBio خاطئة تُتخطى هذه العقدة!
    const [bio, setBio] = useState("");
  }
  const [email, setEmail] = useState(""); // يقرأ خانة bio عند تغيّر showBio!
  return null;
}

// ✅ مصلّح: استدعِ Hooks دائمًا بلا شروط في المستوى الأعلى
export function UserFormFixed({ showBio }: { showBio: boolean }) {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");

  return (
    <form>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      {showBio && <textarea value={bio} onChange={(e) => setBio(e.target.value)} />}
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
    </form>
  );
}`,
          expectedOutput: "النسخة المعطوبة: تبديل showBio يزيح الخانات فتختلط bio/email\nالنسخة الصحيحة: 3 حقول ثابتة الترتيب، وtextarea تظهر/تختفي فقط",
          explanation: {
            ar: "ضع الشرط داخل JSX أو داخل جسم الـ Effect نفسه، لكن اترك استدعاءات `useState` و`useEffect` في المستوى الأعلى دائمًا ليتطابق طول وترتيب القائمة المترابطة.",
            en: "Move the condition inside the returned JSX (or inside an Effect callback) while keeping every Hook call unconditional at the top level so the linked list length and order stay identical.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "الحماية الثابتة عبر ESLint: قاعدة `react-hooks/rules-of-hooks`",
            en: "Static enforcement with ESLint: `react-hooks/rules-of-hooks`",
          },
          body: {
            ar: "تقوم حزمة **`eslint-plugin-react-hooks`** بتحليل شجرة البناء النحوي (AST) لملفاتك أثناء الكتابة وداخل CI. تضمن قاعدة `react-hooks/rules-of-hooks` عدم استدعاء أي Hook داخل شرط أو حلقة أو دالة عادية، وتكتشف الخطأ قبل أن يصل إلى المتصفح أصلًا. كما يرمي React نفسه خطأ وقت التشغيل مثل `Rendered fewer hooks than expected` عند كسر الترتيب.",
            en: "**`eslint-plugin-react-hooks`** statically analyzes your code's AST inside your editor and CI pipeline. Its `react-hooks/rules-of-hooks` rule catches conditional, loop, and non-React calls before runtime. At runtime, React also throws errors such as `Rendered fewer hooks than expected` whenever the list length changes.",
          },
        },
      },
      {
        title: {
          ar: "توليد معرّفات وصول فريدة وآمنة للـ SSR عبر `useId`",
          en: "Generating SSR-safe unique accessibility IDs with `useId`",
        },
        paragraphs: {
          ar: [
            'يحتاج المطورون غالبًا إلى ربط عنصر `<label htmlFor={...}>` بعنصر `<input id={...}>` أو ربط `aria-describedby` برسالة مساعدة. إذا وضعت معرّفًا ثابتًا مثل `id="email"` ثم استُخدم المكوّن مرتين في الصفحة نفسها، ينكسر التفرّد في DOM وتركّز النقرة على الحقل الخطأ. وإذا حاولت استخدام `Math.random()` أو عدّاد عام مثل `let nextId = 0`، فسوف تختلف القيمة المُنتَجة على الخادم (SSR) عن القيمة أثناء **Hydration** في المتصفح وتظهر أخطاء عدم تطابق.',
            "يحل **`useId()`** هذه المشكلة بالاعتماد على **موضع المكوّن داخل شجرة React (Tree Position)** بدل العدّادات العالمية أو العشوائية. يولّد الخادم والعميل نفس المعرّف الفريد بالضبط (مثل `«:r0:»` أو في React 19 بصيغة `«_r_0_»` المتوافقة مع CSS selectors)، حتى لو استُخدم المكوّن مائة مرة. انتبه: **لا تستخدم `useId` أبدًا كمفتاح `key` لقائمة عناصر**؛ فالمفاتيح يجب أن تأتي من بياناتك نفسها.",
          ],
          en: [
            'Accessible forms pair `<label htmlFor={...}>` with `<input id={...}>` and link help text via `aria-describedby`. Hardcoding `id="email"` breaks uniqueness whenever a component renders twice on the same page. Using `Math.random()` or a mutable module counter (`let nextId = 0`) breaks **Server-Side Rendering (SSR)** because server and client generate different IDs, causing hydration mismatches.',
            "**`useId()`** derives a deterministic, globally unique string from the component's **position in the React tree**, guaranteeing identical IDs across SSR and client hydration (React 19 uses CSS-selector-safe `_r_0_`-style IDs). One rule to remember: **never pass `useId()` as a list `key`** — keys must come from your domain data.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useId } from "react";

export function PasswordField({ hint }: { hint: string }) {
  // استدعاء useId() واحد لكل نسخة مكوّن؛ واشتق لواحق للخانات المرتبطة
  const id = useId();
  const inputId = \`\${id}-password\`;
  const hintId = \`\${id}-hint\`;

  return (
    <div>
      <label htmlFor={inputId}>Password</label>
      <input
        id={inputId}
        type="password"
        aria-describedby={hintId}
        autoComplete="current-password"
      />
      <p id={hintId}>{hint}</p>
    </div>
  );
}`,
          expectedOutput: "[يظهر] Password [حقل كلمة مرور] ونص التلميح أسفله\nid الحقل = :r0:-password وid التلميح = :r0:-hint (مثال)",
          explanation: {
            ar: "يكفي استدعاء `useId()` مرة واحدة داخل المكوّن ثم اشتقاق لاحقات واضحة (`-password` و`-hint`) للمعرّفات المرتبطة ببعضها. هذا يضمن عدم تصادم أي حقول متكررة في الصفحة.",
            en: "Call `useId()` once per component instance and append readable suffixes (`-password`, `-hint`) for related elements so multiple instances never collide on the same page.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "الاستثناء الوحيد في React 19: دالة `use()`",
            en: "React 19's intentional exception: the `use()` API",
          },
          body: {
            ar: "رغم أن جميع الـ Hooks التي تبدأ بـ `use` مثل `useState` و`useEffect` و`useId` يجب استدعاؤها في المستوى الأعلى دون استثناء، فإن API الجديدة في React 19 المسماة **`use(promiseOrContext)`** ليست Hook تقليدية؛ ويمكن استدعاؤها داخل الشروط والحلقات (لكن ليس داخل `try/catch`).",
            en: "Every traditional Hook (`useState`, `useEffect`, `useId`, etc.) must stay at the top level. React 19's **`use(promiseOrContext)`** API is an intentional exception: it can be called inside conditionals and loops (though not inside `try/catch`).",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع `useState` أو `useEffect` بعد `if (!user) return null;`",
          en: "Placing Hooks after an early `return` guard",
        },
        body: {
          ar: "يقع هذا الخطأ كثيرًا عند إضافة فحص تحميل أو صلاحيات أعلى المكوّن. ضع جميع استدعاءات الـ Hooks أولًا في أعلى الدالة، ثم ضع عبارات الـ `return` الشرطية بعدها.",
          en: "This commonly slips in when adding loading or auth guards at the top of a component. Move all Hook calls above every early `return` statement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `useId()` كـ `key` داخل `.map()`",
          en: "Using `useId()` to generate list `key` props",
        },
        body: {
          ar: "`useId()` مصمّم لمعرّفات DOM الخاصة بالوصول (`id` / `htmlFor` / `aria-*`). للمفاتيح في القوائم استخدم معرّف البيانات الثابت مثل `item.id`.",
          en: "`useId()` is strictly for DOM accessibility relationships (`id`, `htmlFor`, `aria-*`). List keys must come from your data (e.g., `item.id`).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إصلاح انتهاك ترتيب الـ Hooks مع Return مبكر",
          en: "Exercise 1: Fix a Hook-order violation caused by an early return",
        },
        prompt: {
          ar: "يعيد المكوّن التالي `null` عندما تكون `isHidden = true` قبل استدعاء `useState` و`useId`. أصلحه ليعمل بأمان دون أي تحذير من `react-hooks/rules-of-hooks`.",
          en: "The component below returns `null` when `isHidden` is `true` before calling `useState` and `useId`. Refactor it so it never violates `react-hooks/rules-of-hooks`.",
        },
        hint: {
          ar: "انقل استدعاءَي `useState` و`useId` إلى بداية الدالة، ثم احتفظ بـ `if (isHidden) return null;` بعدهما.",
          en: "Hoist both `useState` and `useId` calls to the very top of the function, keeping `if (isHidden) return null;` right after them.",
        },
        solution: {
          language: "tsx",
          code: `import { useId, useState } from "react";

export function QuickNote({ isHidden }: { isHidden: boolean }) {
  // Always called in the exact same order on every render
  const [text, setText] = useState("");
  const inputId = useId();

  if (isHidden) return null;

  return (
    <div>
      <label htmlFor={inputId}>Note</label>
      <input
        id={inputId}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}`,
          explanation: {
            ar: "بوضع الـ Hooks قبل شرط الإرجاع المبكر، تبقى القائمة المترابطة `memoizedState` ثابتة الطول والترتيب حتى عندما تكون `isHidden = true`.",
            en: "Keeping Hooks above the early return ensures the Fiber linked list stays the exact same length and order whether `isHidden` is `true` or `false`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وُجدت الـ Hooks لإعادة استخدام المنطق ذي الحالة في دوال بسيطة دون طبقات أغلفة (HOCs/Render Props).",
      "يخزّن React الـ Hooks في قائمة مترابطة أحادية (`memoizedState`) على عقدة Fiber ويطابقها بالترتيب فقط لا بالاسم.",
      "يجب استدعاء الـ Hooks في المستوى الأعلى فقط ومن داخل مكوّنات React أو Custom Hooks، وتفرض قاعدة `react-hooks/rules-of-hooks` ذلك ثابتًا.",
      "يولّد `useId()` معرّفات وصول فريدة وثابتة بين SSR وHydration، ولا يُستخدم كمفتاح `key` للقوائم.",
    ],
    takeawaysEn: [
      "Hooks enable clean reuse of stateful logic without wrapper hell from HOCs or Render Props.",
      "React stores Hooks in a singly linked list (`memoizedState`) on each Fiber node and matches them strictly by call order.",
      "Always call Hooks at the top level of React components or Custom Hooks; `react-hooks/rules-of-hooks` enforces this statically.",
      "`useId()` produces deterministic, SSR-safe accessibility IDs — never use it as a list `key`.",
    ],
    glossary: [
      {
        term: "memoizedState",
        definition: {
          ar: "الحقل الداخلي في عقدة Fiber الذي يشير إلى أول عقدة في القائمة المترابطة الخاصة بـ Hooks المكوّن.",
          en: "The internal Fiber field pointing to the head of a component instance's Hook singly linked list.",
        },
      },
      {
        term: "Singly Linked List",
        definition: {
          ar: "بنية بيانات خطية تحمل كل عقدة فيها قيمتها ومؤشّر `next` يشير إلى العقدة التالية فقط.",
          en: "A linear data structure where each node stores its value and a `next` pointer to the following node.",
        },
      },
      {
        term: "Hydration",
        definition: {
          ar: "عملية ربط React لشجرة HTML المُنتَجة على الخادم بمعالجات الأحداث والحالة في المتصفح.",
          en: "The process where React attaches event handlers and state to server-rendered HTML in the browser.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useId, useState } from "react";

export function AccessibleEmailField() {
  // Top-level Hooks keep a fixed order inside Fiber.memoizedState
  const [email, setEmail] = useState("");
  const id = useId();
  const inputId = \`\${id}-email\`;
  const helpId = \`\${id}-help\`;

  return (
    <div className="field">
      <label htmlFor={inputId}>Email address</label>
      <input
        id={inputId}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-describedby={helpId}
      />
      <small id={helpId}>We never share your email.</small>
    </div>
  );
}`,
    quiz: [
      {
        questionAr:
          "كيف يميّز React بين استدعاءَي `useState` متتاليَين داخل نفس المكوّن؟",
        questionEn:
          "How does React tell two consecutive `useState` calls apart inside the same component?",
        optionsAr: [
          "بقراءة اسم المتغيّر المحلي في JavaScript أثناء التنفيذ",
          "حسب ترتيب الاستدعاء داخل القائمة المترابطة (`memoizedState`) على عقدة Fiber",
          "عن طريق توليد `useId()` خفي لكل `useState` تلقائيًا",
          "بتحويل نوع القيمة الابتدائية إلى مفتاح نصي داخل `props`",
        ],
        optionsEn: [
          "By inspecting the local variable name in JavaScript at runtime",
          "By call order along the Fiber node's `memoizedState` singly linked list",
          "By auto-generating a hidden `useId()` for every `useState`",
          "By serializing the initial value into a string key inside `props`",
        ],
        answer: 1,
        explanationAr:
          "لا يرى React أسماء المتغيّرات المحلية؛ بل يمشي على قائمة Hook المترابطة (`next`) بنفس الترتيب في كل تصيير.",
        explanationEn:
          "React never sees local variable names; it walks the Hook linked list (`next`) in exact call order on every render.",
      },
      {
        questionAr:
          "ماذا يحدث عندما يُوضَع استدعاء `useState` داخل جملة `if (flag)` وتتغيّر قيمة `flag` بين التصييرين؟",
        questionEn:
          "What goes wrong if `useState` is placed inside `if (flag)` and `flag` changes between renders?",
        optionsAr: [
          "يقوم React بإعادة تسمية المتغيّر تلقائيًا لتفادي الخطأ",
          "ينزاح مؤشّر القائمة المترابطة فتقرأ الـ Hooks اللاحقة خانات خاطئة أو يطلق React خطأ",
          "يتحوّل `useState` إلى `useRef` دون إعادة تصيير",
          "لا يحدث أي تأثير في الإنتاج بل يظهر تحذير في التطوير فقط",
        ],
        optionsEn: [
          "React automatically renames the variable to avoid collisions",
          "The linked-list cursor shifts so subsequent Hooks read wrong slots or React throws",
          "The Hook silently degrades into a `useRef`",
          "It only logs a dev warning and works safely in production",
        ],
        answer: 1,
        explanationAr:
          "تخطّي Hook في أحد التصييرات يغيّر طول القائمة المترابطة ويزيح كل العقد اللاحقة، مما يفسد الحالة ويرمي خطأ وقت التشغيل.",
        explanationEn:
          "Skipping a Hook shifts every subsequent node's position in the linked list, corrupting state and causing runtime errors.",
      },
      {
        questionAr:
          "ما الميزة الرئيسية لاستخدام `useId()` بدل `Math.random()` لتوليد `htmlFor` و`id`؟",
        questionEn:
          "What is the main advantage of `useId()` over `Math.random()` for `htmlFor` and `id` attributes?",
        optionsAr: [
          "يمنع إعادة تصيير المكوّن عند كتابة المستخدم داخل الحقل",
          "يحفظ قيمة الحقل في `localStorage` تلقائيًا",
          "يولّد معرّفات فريدة ومتطابقة تمامًا بين الخادم (SSR) والعميل أثناء Hydration",
          "يجعله مناسبًا كقيمة `key` لعناصر القوائم المتغيّرة",
        ],
        optionsEn: [
          "It prevents the component from re-rendering as the user types",
          "It persists the input value to `localStorage` automatically",
          "It generates unique IDs that match identically between SSR and client hydration",
          "It works best as a `key` prop for dynamic lists",
        ],
        answer: 2,
        explanationAr:
          "يشتق `useId()` المعرّف من موقع المكوّن في الشجرة، لذلك يتطابق الناتج على الخادم والمتصفح ويمنع أخطاء Hydration.",
        explanationEn:
          "`useId()` derives IDs from tree position, so server and browser produce the exact same string and avoid hydration mismatches.",
      },
      {
        questionAr:
          "أي أداة تتحقّق من قواعد الـ Hooks ثابتًا قبل تشغيل التطبيق في المتصفح؟",
        questionEn:
          "Which rule enforces the Rules of Hooks statically before the app runs in the browser?",
        optionsAr: [
          "`react-hooks/rules-of-hooks` في إضافة ESLint",
          "`no-unused-vars` في مترجم TypeScript",
          "`StrictMode` في بناء الإنتاج",
          "`Object.is` داخل محرّك DOM",
        ],
        optionsEn: [
          "`react-hooks/rules-of-hooks` from `eslint-plugin-react-hooks`",
          "`no-unused-vars` in the TypeScript compiler",
          "`StrictMode` inside production builds",
          "`Object.is` inside the DOM engine",
        ],
        answer: 0,
        explanationAr:
          "قاعدة `react-hooks/rules-of-hooks` تحلّل الشيفرة أثناء التطوير وCI لاكتشاف أي Hook داخل شرط أو حلقة أو دالة غير React.",
        explanationEn:
          "`react-hooks/rules-of-hooks` statically analyzes your AST to catch Hooks inside conditionals, loops, or plain functions.",
      },
    ],
  },
  {
    slug: "use-effect-deep-dive",
    titleAr:
      "فهم `useEffect` بعمق: المزامنة مع الأنظمة الخارجية، التنظيف، سباقات البيانات، ومتى لا تحتاجه",
    titleEn:
      "`useEffect` Deep Dive: synchronizing external systems, cleanup, race conditions, and You Might Not Need an Effect",
    summaryAr:
      "إعادة تشكيل النموذج الذهني لـ `useEffect` كأداة **مزامنة مع أنظمة خارجية** لا كبديل لدوال دورة الحياة القديمة، وكيف يقارن React مصفوفة الاعتماديات باستخدام `Object.is`، وتوقيت تشغيل دالة التنظيف (Cleanup) قبل كل إعادة تشغيل وعند الإزالة، وفحص `StrictMode` المزدوج، ومنع سباقات البيانات (Race Conditions) عبر علم `ignore` و`AbortController`، وجدول شامل بعنوان **قد لا تحتاج إلى Effect**.",
    summaryEn:
      "Reframing `useEffect` as **synchronization with external systems** rather than lifecycle methods, how dependencies are compared with `Object.is`, exact cleanup timing before re-runs and on unmount, `StrictMode` double-invocation checks, preventing race conditions with an `ignore` flag and `AbortController`, and a comprehensive **You Might Not Need an Effect** decision table.",
    duration: "80 دقيقة",
    source: "https://react.dev/learn/synchronizing-with-effects",
    prerequisitesAr: [
      "الدرس السابق: قواعد الـ Hooks وترتيب الاستدعاء داخل Fiber.",
      "فهم أساسي للوعود (Promises) و`fetch` وإدارة الحالة في React.",
    ],
    prerequisitesEn: [
      "Previous lesson: Rules of Hooks and Fiber call-order invariants.",
      "Basic familiarity with Promises, `fetch`, and React state updates.",
    ],
    objectivesAr: [
      "التمييز بين منطق معالجات الأحداث (Event-driven) ومنطق المزامنة مع الأنظمة الخارجية (`useEffect`).",
      "تتبّع آلية مقارنة الاعتماديات عبر `Object.is` وتوقيت تنفيذ دالة التنظيف (Cleanup) في React.",
      "تطبيق أنماط منع سباقات البيانات (Race Conditions) داخل `useEffect` باستخدام `ignore` و`AbortController`.",
      "تحديد الحالات التي لا تحتاج فيها إلى `useEffect` واستبدالها بحالة مشتقّة أو معالج حدث أو `key`.",
    ],
    objectivesEn: [
      "Distinguish event-driven logic in handlers from synchronization logic in `useEffect`.",
      "Trace `Object.is` dependency comparisons and exact cleanup timing across re-renders and unmounts.",
      "Prevent async race conditions inside Effects using an `ignore` flag and `AbortController`.",
      "Identify cases where you do not need an Effect and replace them with derived state, event logic, or `key`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "النموذج الذهني الصحيح: المزامنة مع أنظمة خارجية لا دورة حياة",
          en: "Mental model: synchronizing with external systems, not lifecycle methods",
        },
        paragraphs: {
          ar: [
            "يخطئ كثير من المطورين عند التفكير في `useEffect` باعتباره بديلًا مباشرًا لـ `componentDidMount` و`componentDidUpdate` و`componentWillUnmount`. هذا التشبيه القديم يقود إلى شيفرات هشة تنسى حالات إعادة المزامنة. النموذج الذهني الرسمي في وثائق React 19 أبسط وأدق: **كل Effect يصف كيفية إبقاء نظام خارجي متزامنًا مع القيم الحالية (`props` و`state`) في مكوّنك.**",
            "المقصود بـ **نظام خارجي** هو أي شيء لا يتحكّم فيه React بنفسه: اتصال WebSocket، مؤقّت `setInterval`، مكتبة خرائط غير تفاعلية، مستمع حدث على `window`، أو طلب شبكة يجلب بيانات بناءً على معرّف معروض. أما إذا كان التفاعل سببه نقرة مستخدم (مثل إرسال نموذج أو إضافة منتج للسلة)، فمكانه **معالج الحدث (Event Handler)** وليس `useEffect`.",
          ],
          en: [
            "Treating `useEffect` as a shorthand for `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` leads to subtle bugs. React's official mental model is cleaner: **every Effect describes how to start synchronizing an external system with your current props and state, and how to stop synchronizing it.**",
            "An **external system** is anything outside React's control: a WebSocket connection, a `setInterval` timer, a `window` event listener, a third-party widget, or a network request triggered because a view is visible. By contrast, logic caused by a specific user action (submitting a form, clicking Buy) belongs in an **event handler**, not in an Effect.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useEffect } from "react";

// نظام خارجي: عنوان مستند المتصفح + مستمع لوحة مفاتيح
export function DialogShortcuts({
  title,
  onClose,
}: {
  title: string;
  onClose: () => void;
}) {
  useEffect(() => {
    document.title = title;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      // إيقاف المزامنة: إزالة المستمع بنظافة
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [title, onClose]);

  return null;
}`,
          expectedOutput: "لا شيء مرئي؛ عنوان تبويب المتصفح يصبح title\nضغط Escape ← onClose() | إزالة المكوّن ← يُزال المستمع",
          explanation: {
            ar: "الـ Effect لا يسأل «هل رُكّب المكوّن للتو؟»؛ بل يصف علاقة مستمرة: «طالما الحوار معروض، يجب أن يتطابق عنوان الصفحة ومستمع زر Escape مع `title` و`onClose`».",
            en: "The Effect never asks 'did I just mount?'. It declares an ongoing sync: 'while this dialog is on screen, keep `document.title` and the Escape listener matched to `title` and `onClose`.'",
          },
        },
      },
      {
        title: {
          ar: "مقارنة الاعتماديات بـ `Object.is` وتوقيت دالة التنظيف (Cleanup)",
          en: "Dependency comparison with `Object.is` and cleanup timing",
        },
        paragraphs: {
          ar: [
            "بعد أن ينهي React مرحلة Commit ويرسم المتصفح الإطار على الشاشة، يقارن كل عنصر في مصفوفة الاعتماديات الجديدة بنظيره من التصيير السابق باستخدام **`Object.is(prev, next)`**. إذا طابقت جميع العناصر (`true`) يتخطّى React تشغيل الـ Effect. وإذا تغيّر عنصر واحد على الأقل، يعيد المزامنة. تذكّر أن `Object.is` تقارن الكائنات والدوال والمصفوفات **بالمرجع (Reference)**؛ لذا فإن إنشاء كائن مثل `const options = { roomId }` داخل المكوّن يجعل `Object.is(prevOptions, nextOptions)` تعيد `false` في كل تصيير.",
            "أما **دالة التنظيف (Cleanup Function)** التي تعيدها من الـ Effect، فتشغَّل في موضعَين: **(1) قبل إعادة تشغيل الـ Effect مباشرةً** عندما تتغيّر إحدى الاعتماديات (وتستقبل قيم اللقطة القديمة!)، و**(2) عند إزالة المكوّن من الشاشة (Unmount)**. وفي وضع التطوير داخل **`<StrictMode>`**، يشغّل React الدورة **`setup → cleanup → setup`** مرّة إضافية عند التركيب لاختبار أن التنظيف يزيل كل أثر جانبي بنجاح.",
          ],
          en: [
            "After committing to the DOM and letting the browser paint, React compares every value in your dependency array against the previous render using **`Object.is(prev, next)`**. If every entry matches, React skips the Effect; if any entry changed, it re-synchronizes. Because `Object.is` compares objects, arrays, and functions **by reference**, an object literal like `const options = { roomId }` recreated on every render triggers the Effect every time.",
            "Your **cleanup function** runs at two moments: **(1) right before the Effect re-runs** with new dependencies (cleaning up the *previous* render's snapshot), and **(2) when the component unmounts**. In development under **`<StrictMode>`**, React intentionally runs **`setup → cleanup → setup`** on mount to verify your cleanup truly undoes your setup.",
          ],
        },
        table: {
          title: {
            ar: "تأثير الأشكال المختلفة لمصفوفة الاعتماديات",
            en: "Effect of different dependency array shapes",
          },
          headers: {
            ar: ["الصيغة", "متى يعمل الـ Effect؟", "حالة استخدام شائعة"],
            en: ["Syntax", "When the Effect runs", "Common use case"],
          },
          rows: [
            {
              cellsAr: [
                "`useEffect(fn)` (بدون مصفوفة)",
                "بعد **كل** تصيير للمكوّن",
                "نادر جدًا؛ غالبًا ما يكون خطأً سهوًا",
              ],
              cellsEn: [
                "`useEffect(fn)` (no array)",
                "After **every** single render",
                "Rare; usually an accidental omission",
              ],
            },
            {
              cellsAr: [
                "`useEffect(fn, [])` (مصفوفة فارغة)",
                "عند التركيب فقط (+ فحص StrictMode في التطوير)",
                "الاتصال بنظام خارجي لا يعتمد على أي `props` أو `state`",
              ],
              cellsEn: [
                "`useEffect(fn, [])` (empty array)",
                "Only on mount (+ StrictMode double-check in dev)",
                "Syncing with something independent of props/state",
              ],
            },
            {
              cellsAr: [
                "`useEffect(fn, [a, b])`",
                "عند التركيب وعندما يتغيّر `a` أو `b` وفق `Object.is`",
                "الحالة القياسية لمعظم الـ Effects",
              ],
              cellsEn: [
                "`useEffect(fn, [a, b])`",
                "On mount and whenever `Object.is(prev, next)` is `false` for `a` or `b`",
                "Standard form for reactive Effects",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "منع سباقات البيانات (Race Conditions): علم `ignore` و`AbortController`",
          en: "Preventing race conditions with an `ignore` flag and `AbortController`",
        },
        paragraphs: {
          ar: [
            'تخيّل أن المستخدم كتب `"a"` ثم بسرعة كتب `"ab"` داخل مربع بحث. ينطلق طلبان للشبكة، لكن استجابة `"a"` تصل **بعد** استجابة `"ab"` فتكتب النتائج القديمة فوق الجديدة! تُسمّى هذه المشكلة **سباق البيانات (Race Condition)**، وتحدث في كل جلب بيانات داخل `useEffect` لا يُلغي الطلبات القديمة أو لا يتجاهل نتائجها.',
            "الحل الموصى به يجمع طريقتَين بسيطتَين: **علم `ignore`** المحلي داخل كل استدعاء للـ Effect (يُقلَب إلى `true` داخل دالة التنظيف لمنع استدعاء `setState` إذا وصلت استجابة متأخّرة)، و**`AbortController`** لإلغاء طلب `fetch` الفعلي وتوفير عرض النطاق الترددي. عند الإلغاء يطلق `fetch` استثناء `AbortError`، لذا نتجاهله ولا نعرضه كخطأ للمستخدم.",
          ],
          en: [
            'Suppose a user types `"a"` and quickly types `"ab"` into a search box. Two network requests fly out, and if the response for `"a"` arrives **after** `"ab"`, it overwrites fresh results with stale ones. That classic **race condition** hits any `useEffect` fetch that doesn\'t cancel or discard outdated responses.',
            "Combine two simple guards: a local **`ignore` boolean flag** flipped to `true` in the cleanup function (guaranteeing stale responses never call `setState`), and an **`AbortController`** passed as `signal` to `fetch` to cancel the in-flight HTTP request. Ignore the resulting `AbortError` in `catch` so normal cancellations never look like failures.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useEffect, useState } from "react";

export function SearchResults({ query }: { query: string }) {
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setError(null);
      return;
    }

    let ignore = false;
    const controller = new AbortController();

    async function load() {
      try {
        setError(null);
        const res = await fetch(\`/api/search?q=\${encodeURIComponent(trimmed)}\`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data: { items: string[] } = await res.json();
        if (!ignore) setResults(data.items);
      } catch (err) {
        if (ignore) return;
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Request failed");
      }
    }

    void load();
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [query]);

  if (error) return <p role="alert">{error}</p>;
  return <ul>{results.map((item) => <li key={item}>{item}</li>)}</ul>;
}`,
          expectedOutput: "query فارغ ← قائمة فارغة\nأثناء الجلب/بعده ← عناصر النتائج في <ul>\nخطأ HTTP ← <p role=\"alert\">HTTP <status></p>",
          explanation: {
            ar: "عند تغيّر `query` أو إزالة المكوّن، تضبط دالة التنظيف `ignore = true` وتستدعي `controller.abort()`. هكذا لا يمكن لأي استجابة متأخرة الكتابة فوق النتائج الأحدث.",
            en: "Whenever `query` changes or the component unmounts, cleanup flips `ignore = true` and calls `controller.abort()`, guaranteeing late responses can never overwrite fresher results.",
          },
        },
      },
      {
        title: {
          ar: "قد لا تحتاج إلى `useEffect` (You Might Not Need an Effect)",
          en: "You Might Not Need an Effect",
        },
        paragraphs: {
          ar: [
            "القاعدة الذهبية في React 19: **إذا لم يتعلّق الأمر بمزامنة نظام خارجي، فأنت غالبًا لا تحتاج إلى `useEffect`.** إزالة الـ Effects غير الضرورية يجعل تطبيقك أسرع (لأنه يتجنّب تصييرًا إضافيًا غير لازم) وأسهل تتبّعًا وأقل عرضةً لحالات السباق أو الحلقات اللانهائية.",
            "راجع الجدول التالي قبل كتابة أي `useEffect` جديد لتختار البديل التصريحي الأنظف والأسرع:",
          ],
          en: [
            "React 19's golden rule: **if there is no external system to synchronize with, you probably don't need an Effect.** Removing unnecessary Effects eliminates wasted extra render passes, prevents cascading state bugs, and keeps data flow obvious.",
            "Check this decision table before reaching for `useEffect`:",
          ],
        },
        table: {
          title: {
            ar: "جدول «قد لا تحتاج إلى Effect»",
            en: "You Might Not Need an Effect table",
          },
          headers: {
            ar: [
              "الحالة الشائعة",
              "خطأ شائع (لا تفعل)",
              "البديل الصحيح في React 19",
            ],
            en: [
              "Common scenario",
              "Anti-pattern (avoid)",
              "Recommended React 19 approach",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تحويل بيانات للعرض (حالة مشتقّة)",
                "حفظ `filteredItems` داخل `useState` وتحديثها بـ `useEffect`",
                "احسبها مباشرةً أثناء التصيير (أو بـ `useMemo` إذا كانت مكلفة)",
              ],
              cellsEn: [
                "Transforming data for rendering (derived state)",
                "Storing `filteredItems` in `useState` and syncing via `useEffect`",
                "Compute it directly during render (or `useMemo` if genuinely expensive)",
              ],
            },
            {
              cellsAr: [
                "إعادة ضبط كل حالة المكوّن عند تغيّر `prop`",
                "كتابة `useEffect(() => setComment(''), [userId])`",
                "مرّر `key={userId}` على المكوّن ليُعاد تركيبه بحالة نظيفة تلقائيًا",
              ],
              cellsEn: [
                "Resetting all state when a prop changes",
                "Writing `useEffect(() => setComment(''), [userId])`",
                "Pass `key={userId}` so React remounts with fresh state automatically",
              ],
            },
            {
              cellsAr: [
                "منطق ناتج عن فعل المستخدم (شراء/إرسال)",
                "ضبط علم `submitted` ثم إرسال الطلب في `useEffect`",
                "ضع منطق الإرسال مباشرةً داخل معالج الحدث (`onClick` / `onSubmit`)",
              ],
              cellsEn: [
                "Handling a user-triggered action (submit/buy)",
                "Setting a `submitted` flag and firing the request in `useEffect`",
                "Run the action directly inside the event handler (`onClick` / `onSubmit`)",
              ],
            },
            {
              cellsAr: [
                "سلاسل تحديثات حالة (Chained Effects)",
                "تعديل `stateB` في Effect يراقب `stateA` ثم `stateC` يراقب `stateB`",
                "احسب كل القيم التالية معًا داخل معالج الحدث الواحد",
              ],
              cellsEn: [
                "Chained state updates",
                "Effect A sets B, Effect B sets C in cascading renders",
                "Compute all next state values together in the single event handler",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه: لا تكذب على مصفوفة الاعتماديات!",
            en: "Warning: never lie to the dependency array",
          },
          body: {
            ar: "تجاهل تحذير `react-hooks/exhaustive-deps` وإزالة متغيّر مستخدم داخل الـ Effect يسبّب **إغلاقات قديمة (Stale Closures)** وأخطاء صعبة الاكتشاف. إذا تسبّب وجود متغيّر في إعادة تشغيل متكرّرة، فالحل نقل التعريف داخل الـ Effect أو إزالة الحالة غير الضرورية — وليس إخفاء المتغيّر عن المصفوفة.",
            en: "Silencing `react-hooks/exhaustive-deps` and omitting a value read inside the Effect creates **stale closures**. If a dependency causes unwanted re-runs, move it inside the Effect or remove the unnecessary state instead of hiding it from the array.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "جعل دالة الـ Effect نفسها `async`",
          en: "Making the `useEffect` callback itself `async`",
        },
        body: {
          ar: "الدالة `async` تعيد `Promise` وليس دالة تنظيف، فيتجاهل React قيمتها المرجعة ويفشل TypeScript. عرّف دالة `async` داخلية مثل `async function load() { ... }` ثم استدعِها.",
          en: "An `async` callback returns a `Promise` instead of a cleanup function (or `undefined`). Define an inner `async` function and invoke it inside the synchronous Effect callback.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعطيل `<StrictMode>` لإخفاء استدعاء مزدوج للـ Effect",
          en: "Removing `<StrictMode>` to silence double Effect runs",
        },
        body: {
          ar: "تشغيل `setup → cleanup → setup` في التطوير يكشف بالضبط ما يحدث إذا انتقل المستخدم بعيدًا وعاد. أصلح دالة التنظيف (مثل `abort()` أو `clearInterval()`) بدل تعطيل الفحص.",
          en: "In dev, `setup → cleanup → setup` simulates a quick unmount/remount. Fix your missing cleanup (`abort()`, `clearInterval()`, `removeEventListener()`) instead of removing `<StrictMode>`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: استبدال Effect غير ضروري بحساب مشتقّ + `key`",
          en: "Exercise 1: Replace unnecessary Effects with derived state and `key`",
        },
        prompt: {
          ar: "يستخدم المكوّن التالي `useEffect` لحساب `fullName` وتصفير `draft` عند تغيّر `user.id`. أعد كتابته بدون أي `useEffect`.",
          en: "The component below uses two Effects to derive `fullName` and reset `draft` when `user.id` changes. Refactor it to use zero Effects.",
        },
        hint: {
          ar: "احسب `fullName` مباشرةً كمتغيّر عادي أثناء التصيير، واستخدم `key={user.id}` عند تمرير المكوّن الفرعي.",
          en: "Compute `fullName` as a plain variable during render, and pass `key={user.id}` on the child editor component to reset `draft`.",
        },
        solution: {
          language: "tsx",
          code: `import { useState } from "react";

type User = { id: string; firstName: string; lastName: string };

function BioEditor({ user }: { user: User }) {
  // Derived directly during render — zero Effect needed
  const fullName = \`\${user.firstName} \${user.lastName}\`;
  const [draft, setDraft] = useState("");

  return (
    <section>
      <h3>{fullName}</h3>
      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
    </section>
  );
}

export function ProfilePage({ user }: { user: User }) {
  // Changing key resets BioEditor's local state automatically
  return <BioEditor key={user.id} user={user} />;
}`,
          explanation: {
            ar: "إزالة الـ Effects تجنّب تصييرًا إضافيًا غير لازم: `fullName` دائمًا حديث، و`key={user.id}` يصفّر `draft` فور تغيّر المستخدم.",
            en: "Removing both Effects avoids extra render passes: `fullName` is always up to date, and `key={user.id}` cleanly resets `draft` whenever `user.id` changes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`useEffect` أداة لمزامنة الأنظمة الخارجية مع الحالة والـ `props`، وليس بديلًا عن دوال دورة الحياة القديمة.",
      "يقارن React مصفوفة الاعتماديات بـ `Object.is`، وتشغَّل دالة التنظيف قبل كل إعادة تشغيل وعند الإزالة.",
      "امنع سباقات البيانات داخل `useEffect` باستخدام علم `ignore` و`AbortController`.",
      "لا تستخدم `useEffect` للحالة المشتقّة أو منطق الأحداث أو تصفير الحالة؛ استخدم الحساب المباشر ومعالجات الأحداث و`key`.",
    ],
    takeawaysEn: [
      "`useEffect` synchronizes external systems with props and state — it is not a lifecycle method.",
      "React compares dependencies with `Object.is`, and cleanup runs before every re-run and on unmount.",
      "Guard async Effects against race conditions with an `ignore` flag and `AbortController`.",
      "Skip Effects for derived state, user-event logic, or state resets; prefer plain calculations, handlers, and `key`.",
    ],
    glossary: [
      {
        term: "Cleanup Function",
        definition: {
          ar: "دالة اختيارية تعيدها من `useEffect` لإيقاف المزامنة السابقة (مثل إلغاء اشتراك أو مؤقّت أو طلب شبكة).",
          en: "An optional function returned from `useEffect` that tears down the previous synchronization (e.g., aborting a fetch or removing a listener).",
        },
      },
      {
        term: "Race Condition",
        definition: {
          ar: "خلل توقيت تصل فيه استجابة قديمة بعد استجابة أحدث فتكتب فوق الحالة الصحيحة.",
          en: "A timing bug where an older async response resolves after a newer one and overwrites fresh state.",
        },
      },
      {
        term: "Object.is",
        definition: {
          ar: "دالة مقارنة القيم في JavaScript التي يعتمدها React لفحص تغيّر عناصر مصفوفة الاعتماديات.",
          en: "The JavaScript same-value equality algorithm React uses to detect changes in dependency arrays.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useEffect, useState } from "react";

export function LiveWindowWidth() {
  const [width, setWidth] = useState(() =>
    typeof window === "undefined" ? 0 : window.innerWidth,
  );

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    // Subscribe to external browser resize system
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <p>Viewport width: {width}px</p>;
}`,
    quiz: [
      {
        questionAr:
          "ما الدالة التي يستخدمها React لمقارنة كل عنصر في مصفوفة اعتماديات `useEffect` بقيمته السابقة؟",
        questionEn:
          "Which equality check does React use to compare each `useEffect` dependency with its previous value?",
        optionsAr: [
          "مقارنة عميقة لكافة الخصائص (`JSON.stringify`)",
          "المعامل المزدوج `==`",
          "`Object.is(prev, next)`",
          "مقارنة السلاسل النصية بعد `toString()`",
        ],
        optionsEn: [
          "Deep structural equality via `JSON.stringify`",
          "Loose equality (`==`)",
          "`Object.is(prev, next)`",
          "String comparison after `toString()`",
        ],
        answer: 2,
        explanationAr:
          "يعتمد React خوارزمية `Object.is` السريعة؛ لذلك الكائنات والدوال الجديدة في كل تصيير تُعتبر مختلفة بالمرجع.",
        explanationEn:
          "React uses `Object.is`, which compares primitives by value and objects/functions by reference.",
      },
      {
        questionAr:
          "متى يشغّل React دالة التنظيف (Cleanup) المُعادة من `useEffect`؟",
        questionEn:
          "When does React run the cleanup function returned from a `useEffect`?",
        optionsAr: [
          "قبل كل إعادة تشغيل للـ Effect عند تغيّر الاعتماديات، وعند إزالة المكوّن (Unmount)",
          "مرة واحدة فقط قبل أول تصيير على الإطلاق",
          "فقط عندما يرمي المكوّن استثناءً",
          "بعد أن تتوقّف الصفحة عن استقبال أحداث المستخدم",
        ],
        optionsEn: [
          "Before each Effect re-run when dependencies change, and when the component unmounts",
          "Only once before the very first render",
          "Only when the component throws an error",
          "Only after the tab goes idle",
        ],
        answer: 0,
        explanationAr:
          "تشغَّل دالة التنظيف قبل تشغيل المزامنة الجديدة لتفكيك المزامنة السابقة، وكذلك عند إزالة المكوّن (وتشغّلها StrictMode في التطوير).",
        explanationEn:
          "Cleanup runs before the Effect re-synchronizes with new dependencies and when the component unmounts (plus once extra in dev StrictMode).",
      },
      {
        questionAr:
          "ما أفضل طريقة لتصفير كل الحالة المحلية لمكوّن محرّر `<Editor />` عند تغيّر `selectedDocId`؟",
        questionEn:
          "What is the cleanest way to reset all local state in `<Editor />` when `selectedDocId` changes?",
        optionsAr: [
          "كتابة `useEffect` يصفّر كل `useState` واحدًا تلو الآخر",
          "استخدام `setTimeout` داخل `onClick`",
          "إضافة `key={selectedDocId}` على `<Editor />`",
          "تعطيل `StrictMode` حتى لا تتضاعف الحالة",
        ],
        optionsEn: [
          "Writing a `useEffect` that resets every state variable one by one",
          "Wrapping resets in `setTimeout` inside `onClick`",
          "Passing `key={selectedDocId}` to `<Editor />`",
          "Removing `StrictMode`",
        ],
        answer: 2,
        explanationAr:
          "تغيير `key` يخبر React أن هذا مثيل جديد للمكوّن، فيُعيد تركيبه بحالة ابتدائية نظيفة دون الحاجة إلى `useEffect`.",
        explanationEn:
          "Changing `key` tells React to unmount the old instance and mount a fresh one with clean initial state — no Effect required.",
      },
      {
        questionAr:
          "لماذا نجمع بين علم `ignore` و`AbortController` عند استدعاء `fetch` داخل `useEffect`؟",
        questionEn:
          "Why combine an `ignore` flag with `AbortController` when fetching inside `useEffect`?",
        optionsAr: [
          "لتسريع تحليل JSON داخل المتصفح",
          "لتحويل دالة `useEffect` إلى `async` مباشرةً",
          "لإلغاء الطلب القديم وتجاهل أي استجابة متأخّرة تسبّب Race Condition",
          "لإجبار React على تحديث DOM بشكل متزامن قبل الرسم",
        ],
        optionsEn: [
          "To speed up JSON parsing inside the browser",
          "To allow making the `useEffect` callback `async`",
          "To cancel superseded requests and ignore stale responses causing race conditions",
          "To force synchronous DOM updates before painting",
        ],
        answer: 2,
        explanationAr:
          "`controller.abort()` يلغي طلب الشبكة الجاري، بينما يضمن `ignore = true` عدم استدعاء `setState` إذا وصلت استجابة قديمة بالفعل.",
        explanationEn:
          "`controller.abort()` cancels the in-flight HTTP request while `ignore = true` prevents any already-resolved stale response from calling `setState`.",
      },
    ],
  },
  {
    slug: "use-ref-and-dom-escape",
    titleAr:
      "`useRef` ومخارج الطوارئ إلى DOM: `ref` كخاصية عادية في React 19، دوال التنظيف، و`useImperativeHandle`",
    titleEn:
      "`useRef` & DOM Escape Hatches: React 19 `ref` as a prop, ref cleanups, and `useImperativeHandle`",
    summaryAr:
      "الفرق الجوهري بين `useRef` و`useState` (صندوق قابل للتغيير لا يسبّب إعادة تصيير)، وإدارة عقد DOM مباشرةً للتركيز والتمرير والقياس، وميزة **React 19** بتمرير `ref` كخاصية عادية دون `forwardRef`، ودوال التنظيف الخاصة بـ **Callback Refs** الجديدة في React 19، وكيفية تقليص الواجهة المكشوفة عبر `useImperativeHandle`، والقاعدة الصارمة بعدم قراءة أو كتابة `ref.current` أثناء التصيير.",
    summaryEn:
      "How `useRef` differs from `useState` (a mutable box that survives renders without triggering re-renders), DOM refs for focus/scrolling/measurement, **React 19's `ref` as a regular prop** (eliminating `forwardRef`), **ref cleanup callbacks** in React 19, restricting exposed handles with `useImperativeHandle`, and why reading or writing `ref.current` during render breaks purity.",
    duration: "75 دقيقة",
    source: "https://react.dev/learn/referencing-values-with-refs",
    prerequisitesAr: [
      "الدرس الأول والثاني من هذه الوحدة: قواعد الـ Hooks و`useEffect`.",
      "فهم أساسي لعقد DOM الشائعة مثل `HTMLInputElement` و`focus()`.",
    ],
    prerequisitesEn: [
      "Lessons 1 and 2 of this unit: Rules of Hooks and `useEffect`.",
      "Basic familiarity with DOM APIs like `HTMLInputElement` and `focus()`.",
    ],
    objectivesAr: [
      "المقارنة بين `useRef` و`useState` واختيار الأداة الصحيحة لكل نوع من البيانات.",
      "ربط عقد DOM وتمرير `ref` كخاصية عادية في **React 19** دون الحاجة إلى `forwardRef`.",
      "تطبيق **دوال تنظيف Callback Refs** الجديدة في React 19 و`useImperativeHandle` لتقييد الواجهة الأمرية.",
      "الالتزام بقاعدة عدم قراءة أو كتابة `ref.current` أثناء مرحلة Render.",
    ],
    objectivesEn: [
      "Contrast `useRef` vs `useState` and pick the right tool for render vs non-render values.",
      "Attach DOM refs and pass `ref` as a regular prop in **React 19** without `forwardRef`.",
      "Use React 19 **ref cleanup callbacks** and `useImperativeHandle` to expose minimal imperative APIs.",
      "Enforce the purity rule of never reading or writing `ref.current` during rendering.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "`useRef` مقابل `useState`: صندوق قابل للتغيير دون إعادة تصيير",
          en: "`useRef` vs `useState`: a mutable box without re-renders",
        },
        paragraphs: {
          ar: [
            "يمنحك `useRef(initialValue)` كائن JavaScript عاديًا ثابتًا طوال عمر المكوّن بالشكل **`{ current: initialValue }`**. بخلاف المتغيّر المحلي داخل الدالة (الذي يُعاد إنشاؤه من الصفر في كل تصيير)، يحتفظ React بهذا الكائن داخل القائمة المترابطة على عقدة Fiber. وبخلاف `useState`، فإن **تغيير `ref.current` لا يجدول إعادة تصيير (No Re-render)**.",
            "لهذا تُستخدم الـ Refs للقيم التي يحتاج المكوّن إلى «تذكّرها» دون أن يعتمد عليها ناتج JSX المعروض: معرّف مؤقّت `setInterval`، نسخة `AbortController`، القيمة السابقة لقياس داخلي، أو مرجع مباشر إلى عقدة DOM (مثل `<input>` أو `<video>`).",
          ],
          en: [
            "`useRef(initialValue)` returns a persistent plain object shaped **`{ current: initialValue }`** that survives across re-renders for the lifetime of the component instance. Unlike a local variable (recreated on every render), React stores it on the Fiber node. Unlike `useState`, **mutating `ref.current` never triggers a re-render**.",
            "That makes refs ideal for «escape hatch» values that your UI never displays directly: a timer ID from `setInterval`, a live WebSocket or `AbortController`, a previous measurement, or a direct handle to a DOM node like `<input>` or `<video>`.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين `useRef` و`useState`",
            en: "Quick comparison: `useRef` vs `useState`",
          },
          headers: {
            ar: ["الخاصية", "`useRef(initial)`", "`useState(initial)`"],
            en: ["Characteristic", "`useRef(initial)`", "`useState(initial)`"],
          },
          rows: [
            {
              cellsAr: [
                "القيمة المُعادة",
                "`{ current: initial }`",
                "`[value, setValue]`",
              ],
              cellsEn: [
                "Return value",
                "`{ current: initial }`",
                "`[value, setValue]`",
              ],
            },
            {
              cellsAr: [
                "تعديل القيمة يسبّب إعادة تصيير؟",
                "لا — التغيير فوري وصامت",
                "نعم — يجدول تصييرًا جديدًا",
              ],
              cellsEn: [
                "Triggers re-render on update?",
                "No — mutates immediately in place",
                "Yes — schedules a new render pass",
              ],
            },
            {
              cellsAr: [
                "قابل للتغيير المباشر؟",
                "نعم (خارج التصيير، في الأحداث والـ Effects)",
                "لا — استخدم دالة `setState` غير القابلة للتغيير",
              ],
              cellsEn: [
                "Directly mutable?",
                "Yes (inside event handlers and Effects)",
                "No — replace immutably via `setState`",
              ],
            },
            {
              cellsAr: [
                "القراءة داخل JSX أثناء Render؟",
                "ممنوعة (غير نقية)",
                "آمنة وهو الاستخدام الأساسي",
              ],
              cellsEn: [
                "Safe to read during render?",
                "No (breaks render purity)",
                "Yes — primary purpose",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مراجع DOM وميزة React 19: تمرير `ref` كخاصية عادية (بلا `forwardRef`)",
          en: "DOM refs & React 19: `ref` as a regular prop (no `forwardRef` needed)",
        },
        paragraphs: {
          ar: [
            "في الإصدارات الأقدم من React، كان تمرير `ref` من مكوّن أب إلى `<input>` داخل مكوّن ابن يتطلّب تغليف الابن داخل **`forwardRef((props, ref) => ...)`**، مما كان يزيد الشيفرة تعقيدًا في TypeScript. **في React 19، أصبح `ref` خاصية عادية (`prop`)** تصل مباشرةً مع بقية الـ `props` إلى أي مكوّن دالة!",
            "هذا يعني أنك تكتب نوع `ref` مباشرةً ضمن نوع خصائص المكوّن (`ref?: Ref<HTMLInputElement>`) وتمرّره للوسم الداخلي `<input ref={ref} />` ببساطة. تذكّر أن React يُعيّن `ref.current` إلى عقدة DOM في مرحلة **Commit**، ويعيده إلى `null` تلقائيًا عند إزالة العقدة من الشاشة.",
          ],
          en: [
            "Before React 19, passing a `ref` from a parent component down to a child's `<input>` required wrapping the child in **`forwardRef((props, ref) => ...)`**, adding boilerplate and awkward generic typing. **In React 19, `ref` is just a regular prop** on function components — no `forwardRef` wrapper needed!",
            "Declare `ref?: Ref<HTMLInputElement>` right alongside your other props and forward it to the underlying DOM element. React assigns `ref.current` to the real DOM node during the **Commit phase** and automatically resets it to `null` on unmount.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useRef, type Ref } from "react";

type TextInputProps = {
  label: string;
  ref?: Ref<HTMLInputElement>; // React 19: ‏ref خاصية عادية!
};

export function TextInput({ label, ref }: TextInputProps) {
  return (
    <label>
      <span>{label}</span>
      <input ref={ref} type="text" />
    </label>
  );
}

export function SearchBar() {
  const inputRef = useRef<HTMLInputElement>(null);

  function focusSearch() {
    inputRef.current?.focus();
  }

  return (
    <div>
      <TextInput label="Search" ref={inputRef} />
      <button type="button" onClick={focusSearch}>
        Focus input
      </button>
    </div>
  );
}`,
          expectedOutput: "[يظهر] Search [حقل نص] [Focus input]\nنقر Focus input ← ينتقل تركيز لوحة المفاتيح إلى الحقل",
          explanation: {
            ar: "بفضل دعم React 19، يتلقّى `TextInput` خاصية `ref` تمامًا مثل `label` دون أي `forwardRef`، ويستطيع الأب استدعاء `focus()` مباشرةً داخل معالج النقر.",
            en: "In React 19, `TextInput` accepts `ref` directly like any other prop without `forwardRef`, letting the parent call `focus()` inside its click handler.",
          },
        },
      },
      {
        title: {
          ar: "دوال تنظيف Callback Refs الجديدة في React 19 و`useImperativeHandle`",
          en: "React 19 ref cleanup callbacks and `useImperativeHandle`",
        },
        paragraphs: {
          ar: [
            "أحيانًا تحتاج إلى ربط مراقب (`ResizeObserver` أو `IntersectionObserver`) فور تركيب عنصر DOM، أو إدارة قائمة ديناميكية من العقد. يمكنك تمرير دالة **Callback Ref** مباشرةً مثل `ref={(node) => { ... }}`. والجديد في **React 19** أن هذه الدالة تستطيع **إرجاع دالة تنظيف (Cleanup Function)** يستدعيها React تلقائيًا عند إزالة العنصر أو تغيّر الدالة — فلا يعود React يستدعي Callback بـ `null` إذا أرجعتَ دالة تنظيف!",
            "أما إذا أردت أن تعرض للمكوّن الأب واجهة أمرية مصغّرة وآمنة بدل كشف عقدة `<input>` كاملةً (كي لا يعبث الأب بالـ `style` أو `remove()`)، فاستخدم **`useImperativeHandle(ref, createHandle)`** لتعريض أساليب محددة فقط مثل `focus()` و`clear()`.",
          ],
          en: [
            "When you need to attach a `ResizeObserver` or manage dynamic DOM elements, pass a **callback ref**: `ref={(node) => { ... }}`. **New in React 19**, a callback ref can **return a cleanup function** that React automatically calls when the element detaches or the callback changes. (When a cleanup is returned, React skips the legacy `callback(null)` call.)",
            "If you want to expose only a narrow, safe imperative API instead of the entire raw DOM node, pair `ref` with **`useImperativeHandle(ref, () => ({ ... }))`** so parents can call `focus()` or `clear()` without arbitrarily mutating the element.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useImperativeHandle, useRef, useState, type Ref } from "react";

export type FocusableHandle = {
  focus: () => void;
  clear: () => void;
};

export function MeasuredInput({ ref }: { ref?: Ref<FocusableHandle> }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [width, setWidth] = useState(0);

  // حصر وصول الأب في focus() وclear() فقط
  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current?.focus();
    },
    clear() {
      if (inputRef.current) inputRef.current.value = "";
    },
  }));

  // دالة تنظيف ref في React 19: تعمل تلقائيًا عند الفصل
  function observeSize(node: HTMLInputElement | null) {
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }

  return (
    <div>
      <input
        ref={(node) => {
          inputRef.current = node;
          return observeSize(node);
        }}
        placeholder="Resize me"
      />
      <span>{width}px</span>
    </div>
  );
}`,
          expectedOutput: "[يظهر] حقل Resize me وبجانبه عرضه مثل 320px\nfocus() ← تركيز الحقل | clear() ← تفريغه",
          explanation: {
            ar: "تُظهر هذه الشيفرة ميزتَين حديثتَين معًا: تقليص الواجهة المكشوفة عبر `useImperativeHandle` دون `forwardRef`، وإرجاع `() => observer.disconnect()` من Callback Ref لتنظيف المراقب تلقائيًا في React 19.",
            en: "This example combines both patterns cleanly: exposing a minimal `FocusableHandle` via `useImperativeHandle` (no `forwardRef`), and returning `() => observer.disconnect()` from a React 19 ref cleanup callback.",
          },
        },
      },
      {
        title: {
          ar: "القاعدة الصارمة: لا تقرأ أو تكتب `ref.current` أثناء التصيير",
          en: "Purity invariant: never read or write `ref.current` during render",
        },
        paragraphs: {
          ar: [
            "يجب أن تبقى مرحلة **Render** نقية وحتمية (`UI = f(state)`)؛ إذا قرأت `ref.current` داخل JSX أو كتبت فيها أثناء جسم المكوّن، فلا يعلم React متى تغيّرت تلك القيمة ولن يعيد التصيير، ما يجعل الواجهة غير متوقّعة خصوصًا مع **StrictMode** والتصيير المتزامن القابل للمقاطعة (Concurrent Rendering).",
            "المكانان الصحيحان لقراءة أو تعديل `ref.current` هما: **(1) معالجات الأحداث (Event Handlers)** مثل `onClick`، و**(2) داخل `useEffect` أو `useLayoutEffect`**. الاستثناء الوحيد المقبول هو التهيئة الكسولة لمرة واحدة عندما يكون `ref.current === null` (مثل `if (ref.current === null) ref.current = createExpensiveThing();`).",
          ],
          en: [
            "The **Render phase** must stay pure and deterministic (`UI = f(state)`). Reading or writing `ref.current` directly inside the render body makes your output depend on mutable side effects that React cannot track — breaking under `<StrictMode>` double-renders and interruptible concurrent rendering.",
            "Keep reads and writes to `ref.current` inside **(1) event handlers** (`onClick`, `onSubmit`) or **(2) Effects** (`useEffect` / `useLayoutEffect`). The only sanctioned exception is one-time lazy initialization (`if (ref.current === null) ref.current = createThing()`).",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تستخدم `useImperativeHandle` لما يمكن التعبير عنه عبر `props`",
            en: "Caution: prefer props over `useImperativeHandle`",
          },
          body: {
            ar: "الـ Refs و`useImperativeHandle` هما **مخارج طوارئ (Escape Hatches)** لأفعال أمرية لا يمكن وصفها تصريحيًا مثل `focus()` أو `scrollIntoView()` أو التحكم بوسائط `<video>`. إذا كان بإمكانك تمرير حالة مثل `isOpen={true}` عبر `props`، فالتصريح أفضل دائمًا.",
            en: "Refs and `useImperativeHandle` are **escape hatches** for genuinely imperative actions like `focus()`, `scrollIntoView()`, or video playback. Whenever something can be expressed declaratively with props (like `isOpen`), prefer props.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توقّع تحديث الشاشة عند تعديل `countRef.current++`",
          en: "Expecting the UI to update after `countRef.current++`",
        },
        body: {
          ar: "تعديل `ref.current` لا يجدول إعادة تصيير إطلاقًا. إذا كانت القيمة تظهر للمستخدم على الشاشة، فاستخدم `useState`.",
          en: "Mutating `ref.current` never schedules a re-render. Any value rendered in JSX belongs in `useState`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاستمرار في كتابة `forwardRef` بلا حاجة في مشاريع React 19 الجديدة",
          en: "Wrapping new React 19 components in unnecessary `forwardRef`",
        },
        body: {
          ar: "في React 19 يمكنك استقبال `ref` كخاصية عادية ضمن `props` مباشرةً. احتفظ بـ `forwardRef` فقط لدعم مكتبات قديمة أو إصدارات React 18 وما قبلها.",
          en: "React 19 lets function components accept `ref` directly as a prop. Keep `forwardRef` only when supporting React 18 or older.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل عدّاد ساعة إيقاف إلى `useRef` لمعرّف المؤقّت",
          en: "Exercise 1: Store a stopwatch interval ID in `useRef`",
        },
        prompt: {
          ar: "لديك مكوّن ساعة إيقاف يحفظ قيمة الثواني `seconds` ومعرّف `setInterval`. أين يجب حفظ `seconds` وأين يجب حفظ معرّف المؤقّت؟ اكتب المكوّن الكامل مع زرّي Start وStop.",
          en: "Build a stopwatch with Start and Stop buttons that tracks elapsed `seconds` and an interval ID. Decide which belongs in `useState` and which belongs in `useRef`.",
        },
        hint: {
          ar: "`seconds` تظهر على الشاشة لذا مكانها `useState`؛ أما معرّف المؤقّت فلا يظهر في JSX لذا مكانه `useRef<number | null>(null)`.",
          en: "`seconds` is displayed in JSX (`useState`); the interval ID is never rendered (`useRef<number | null>(null)`).",
        },
        solution: {
          language: "tsx",
          code: `import { useEffect, useRef, useState } from "react";

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<number | null>(null);

  function start() {
    if (intervalRef.current !== null) return;
    intervalRef.current = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
  }

  function stop() {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  useEffect(() => stop, []);

  return (
    <div>
      <p>{seconds}s</p>
      <button type="button" onClick={start}>Start</button>
      <button type="button" onClick={stop}>Stop</button>
    </div>
  );
}`,
          explanation: {
            ar: "تعديل `intervalRef.current` لا يسبّب أي تصيير زائد، ويسمح لنا `stop()` وتنظيف `useEffect` بإلغاء المؤقّت بأمان عند التوقّف أو الإزالة.",
            en: "Storing the interval ID in `intervalRef` avoids wasted re-renders and guarantees both `stop()` and the unmount Effect can clear it cleanly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`useRef` يحتفظ بكائن `{ current }` ثابت عبر التصييرات، وتعديله لا يسبّب إعادة تصيير.",
      "في React 19 يُمرَّر `ref` كخاصية عادية لمكوّنات الدوال دون الحاجة إلى `forwardRef`.",
      "تستطيع Callback Refs في React 19 إرجاع دالة تنظيف تُشغَّل تلقائيًا عند إزالة العقدة.",
      "استخدم `useImperativeHandle` لتقليص الواجهة المكشوفة، ولا تقرأ أو تكتب `ref.current` أثناء مرحلة Render.",
    ],
    takeawaysEn: [
      "`useRef` persists a mutable `{ current }` box across renders without triggering re-renders.",
      "In React 19, `ref` is a regular prop on function components — no `forwardRef` required.",
      "React 19 callback refs can return cleanup functions that run automatically when the node detaches.",
      "Use `useImperativeHandle` to expose minimal imperative handles, and never read or write `ref.current` during render.",
    ],
    glossary: [
      {
        term: "Callback Ref",
        definition: {
          ar: "دالة تُمرَّر إلى خاصية `ref` لتشغيل منطق فوري عند ربط عقدة DOM، وتدعم إرجاع دالة تنظيف في React 19.",
          en: "A function passed to the `ref` prop that runs when a DOM node attaches, supporting returned cleanup functions in React 19.",
        },
      },
      {
        term: "useImperativeHandle",
        definition: {
          ar: "Hook يتيح تخصيص الكائن الذي يتلقّاه المكوّن الأب عبر `ref` بدل كشف عقدة DOM الكاملة.",
          en: "A Hook that customizes the handle object exposed to parent components via `ref` instead of the raw DOM node.",
        },
      },
      {
        term: "Escape Hatch",
        definition: {
          ar: "آلية مثل `useRef` تسمح بالخروج مؤقتًا من النموذج التصريحي للتعامل المباشر مع DOM أو واجهات المتصفح الأمرية.",
          en: "A controlled mechanism like `useRef` for stepping outside declarative rendering to interact with imperative browser APIs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useRef, type Ref } from "react";

function FocusInput({ ref }: { ref?: Ref<HTMLInputElement> }) {
  return <input ref={ref} placeholder="Type here..." />;
}

export function FocusDemo() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <FocusInput ref={inputRef} />
      <button type="button" onClick={() => inputRef.current?.focus()}>
        Focus
      </button>
    </div>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما الفرق الجوهري بين تعديل `ref.current` واستدعاء دالة `setState` من `useState`؟",
        questionEn:
          "What is the core difference between mutating `ref.current` and calling `setState`?",
        optionsAr: [
          "تعديل `ref.current` يحدّث DOM تلقائيًا بينما `setState` لا يفعل",
          "تعديل `ref.current` لا يسبّب إعادة تصيير، بينما `setState` يجدول تصييرًا جديدًا",
          "`useRef` يُصفَّر في كل تصيير بينما `useState` يبقى محفوظًا",
          "`useRef` يعمل فقط داخل Server Components",
        ],
        optionsEn: [
          "Mutating `ref.current` updates the DOM automatically while `setState` does not",
          "Mutating `ref.current` never triggers a re-render, whereas `setState` schedules one",
          "`useRef` resets on every render while `useState` persists",
          "`useRef` only works inside Server Components",
        ],
        answer: 1,
        explanationAr:
          "كلاهما يحفظ القيمة بين التصييرات، لكن `useState` فقط يخبر React بإعادة تشغيل المكوّن وتحديث الشاشة.",
        explanationEn:
          "Both persist values across renders, but only `useState` tells React to re-render the component.",
      },
      {
        questionAr:
          "كيف تستقبل خاصية `ref` داخل مكوّن دالة مخصّص في **React 19**؟",
        questionEn:
          "How do you accept a `ref` in a custom function component in **React 19**?",
        optionsAr: [
          "يجب تغليف المكوّن دائمًا داخل `React.forwardRef`",
          "باستخدام `useRef()` دون تمرير أي خاصية",
          "عن طريق خاصية `key` لأنها مرادفة لـ `ref`",
          "مباشرةً كخاصية عادية ضمن `props` مثل `function Input({ ref })`",
        ],
        optionsEn: [
          "You must always wrap the component in `React.forwardRef`",
          "By calling `useRef()` without accepting a prop",
          "Through the `key` prop, which aliases `ref`",
          "Directly as a regular prop, e.g. `function Input({ ref })`",
        ],
        answer: 3,
        explanationAr:
          "ألغى React 19 الحاجة إلى `forwardRef` في معظم الحالات عبر تمرير `ref` كخاصية عادية داخل `props`.",
        explanationEn:
          "React 19 passes `ref` as a regular prop to function components, eliminating the need for `forwardRef` in new code.",
      },
      {
        questionAr:
          "ما الميزة الجديدة في **Callback Refs** عند ترقية التطبيق إلى **React 19**؟",
        questionEn:
          "What new capability do **callback refs** gain in **React 19**?",
        optionsAr: [
          "القدرة على إرجاع دالة تنظيف تُنفَّذ تلقائيًا عند فصل عنصر DOM",
          "استدعاء المكوّن الأب مرتين لتحديث `className`",
          "تخزين القيمة في `sessionStorage` تلقائيًا",
          "السماح بقراءة `ref.current` بأمان داخل JSX",
        ],
        optionsEn: [
          "Returning a cleanup function that runs automatically when the DOM node detaches",
          "Double-rendering the parent to sync `className`",
          "Persisting values in `sessionStorage` automatically",
          "Making it safe to read `ref.current` inside JSX",
        ],
        answer: 0,
        explanationAr:
          "أصبح بإمكان Callback Ref إرجاع دالة تنظيف مثل `useEffect` لتفكيك مراقبين مثل `ResizeObserver` تلقائيًا عند الإزالة.",
        explanationEn:
          "Callback refs can now return a cleanup function (just like Effects) to tear down observers such as `ResizeObserver` on detach.",
      },
      {
        questionAr:
          "لماذا لا يجب قراءة أو كتابة `ref.current` مباشرةً أثناء مرحلة Render (في جسم المكوّن)؟",
        questionEn:
          "Why should you avoid reading or writing `ref.current` during the Render phase?",
        optionsAr: [
          "لأن React يحذف `ref.current` عند أول استدعاء لـ `useState`",
          "لأنه يكسر نقاء التصيير ولا يخبر React متى يعيد الرسم، ما يسبّب سلوكًا غير متوقّع مع Concurrent Rendering وStrictMode",
          "لأن JavaScript يمنع الوصول إلى الحقل `.current` داخل الدوال",
          "لأنه يوقف فحص `eslint-plugin-react-hooks` بالكامل",
        ],
        optionsEn: [
          "Because React deletes `ref.current` on the first `useState` call",
          "Because it breaks render purity and hides mutations from React, causing unpredictable UI under Concurrent Rendering and StrictMode",
          "Because JavaScript forbids accessing `.current` inside functions",
          "Because it disables `eslint-plugin-react-hooks` entirely",
        ],
        answer: 1,
        explanationAr:
          "احتفظ بعمليات قراءة وكتابة `ref.current` داخل معالجات الأحداث أو الـ Effects ليبقى ناتج التصيير نقيًا ومتوقّعًا.",
        explanationEn:
          "Keep `ref.current` reads and writes inside event handlers or Effects so render output remains pure and predictable.",
      },
    ],
  },
];
