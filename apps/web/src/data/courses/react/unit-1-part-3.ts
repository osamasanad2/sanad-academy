import type { CourseLesson } from "@/data/course-types";

export const reactUnit1Part3: CourseLesson[] = [
  {
    slug: "forms-controlled-uncontrolled",
    titleAr: "النماذج في React 19: المضبوطة مقابل غير المضبوطة وخاصية `action`",
    titleEn:
      "Forms in React 19: Controlled vs. Uncontrolled and native `action`",
    summaryAr:
      'فهم استراتيجيات إدارة النماذج في React 19: الحقول المضبوطة (`value` + `onChange`) متى ولماذا، الحقول غير المضبوطة (`defaultValue` + `FormData`) لتقليل إعادة الرسم، ميزة `<form action={fn}>` الجديدة في React 19، معالجة `checkbox`/`select`/`radio`، إمكانية الوصول (`htmlFor`, `aria-invalid`, `role="alert"`)، وتنبيه أمني.',
    summaryEn:
      "Compare form strategies in React 19: controlled inputs (`value` + `onChange`), uncontrolled inputs (`defaultValue` + `FormData`) for lean re-renders, native `<form action={fn}>` in React 19, handling checkboxes/selects/radios, accessible error announcements, and server-side validation hygiene.",
    duration: "50 دقيقة",
    source: "https://react.dev/reference/react-dom/components/form",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان `useState` وتحديث الكائنات دون تعديل مباشر (immutability).",
      "فهم `FormData` والتحقق من النماذج في HTML وJavaScript.",
    ],
    prerequisitesEn: [
      "Comfort with `useState` and immutable object updates.",
      "Familiarity with HTML forms and `FormData`.",
    ],
    objectivesAr: [
      "الاختيار الواعي بين الحقول المضبوطة وغير المضبوطة وفق حاجة الواجهة (تحقق لحظي مقابل إرسال بسيط).",
      "استخدام `<form action={handleSubmit}>` في React 19 لاستلام `FormData` وإعادة ضبط النموذج تلقائيًا.",
      "ربط حقول `checkbox` و`radio` و`select` بحالة React دون أخطاء `checked` مقابل `value`.",
      'بناء نماذج متاحة (`htmlFor`, `aria-invalid`, `aria-describedby`, `role="alert"`) مع التحقق النهائي على الخادم.',
    ],
    objectivesEn: [
      "Choose intentionally between controlled and uncontrolled inputs based on UX needs.",
      "Use React 19's `<form action={fn}>` to receive `FormData` cleanly with automatic reset.",
      "Wire checkboxes, radios, and `<select>` correctly using `checked` vs. `value`.",
      'Build accessible forms (`htmlFor`, `aria-invalid`, `aria-describedby`, `role="alert"`) with server validation.',
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "المضبوط (`Controlled`) مقابل غير المضبوط (`Uncontrolled`)",
          en: "Controlled vs. uncontrolled inputs: single source of truth",
        },
        paragraphs: {
          ar: [
            "في **الحقل المضبوط (Controlled Input)** تكون حالة React هي **مصدر الحقيقة الوحيد**: تمرّر `value={name}` وتحدّثها عبر `onChange={(e) => setName(e.target.value)}`. هذا النمط ضروري عندما تريد تحققًا لحظيًا أثناء الكتابة، أو تنسيق النص تلقائيًا، أو تعطيل زر الإرسال بناءً على طول المدخل.",
            "في **الحقل غير المضبوط (Uncontrolled Input)** يحتفظ عنصر DOM نفسه بالقيمة عبر `defaultValue`، وتقرأها فقط عند الإرسال بـ**`FormData`**. هذا أبسط وأخف لأن كتابة كل حرف لا تعيد رسم المكوّن بأكمله.",
          ],
          en: [
            "In a **controlled input**, React state is the **single source of truth**: you pass `value={name}` and update it via `onChange`. Reach for it when you need live formatting, per-keystroke validation, or conditional UI tied to the current value.",
            "In an **uncontrolled input**, the DOM keeps the input's value (`defaultValue`), and you read everything on submit via **`FormData`**. It reduces boilerplate and avoids re-rendering the component on every keystroke.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين أنماط النماذج في React 19",
            en: "Quick comparison of form patterns in React 19",
          },
          headers: {
            ar: ["النمط", "مصدر الحقيقة", "متى تختاره؟"],
            en: ["Pattern", "Source of truth", "When to choose it"],
          },
          rows: [
            {
              cellsAr: [
                "Controlled (`value` + `onChange`)",
                "حالة React (`useState`)",
                "بحث لحظي، عدّاد أحرف، تعطيل زر ديناميكي، تنسيق تلقائي",
              ],
              cellsEn: [
                "Controlled (`value` + `onChange`)",
                "React state (`useState`)",
                "Live search, char counter, dynamic disabled state, masking",
              ],
            },
            {
              cellsAr: [
                "Uncontrolled (`defaultValue` + `FormData`)",
                "عنصر DOM",
                "نماذج تسجيل أو تعليقات طويلة تُعالَج عند الإرسال فقط",
              ],
              cellsEn: [
                "Uncontrolled (`defaultValue` + `FormData`)",
                "DOM element",
                "Long forms or simple submissions processed only on submit",
              ],
            },
            {
              cellsAr: [
                "React 19 `<form action={fn}>`",
                "`FormData` (+ حالة خادم/انتقال)",
                "النماذج الحديثة التي تتكامل مع `useActionState` وServer Actions",
              ],
              cellsEn: [
                "React 19 `<form action={fn}>`",
                "`FormData` (+ transition/action state)",
                "Modern forms integrating with `useActionState` & Server Actions",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الجديد في React 19: تمرير دالة إلى `action`",
          en: "New in React 19: passing functions to `<form action>`",
        },
        paragraphs: {
          ar: [
            "يسمح React 19 بتمرير دالة JavaScript مباشرةً إلى **`<form action={submitTask}>`** بدل كتابة `onSubmit` و`event.preventDefault()` و`new FormData(event.currentTarget)` يدويًا في كل مرة. تستقبل الدالة `formData` مباشرةً، وإذا كانت `async` أو داخل Transition، يعيد React ضبط الحقول غير المضبوطة تلقائيًا عند النجاح!",
            "وفي الوحدة الثانية سنبني فوق هذا الأساس باستخدام **`useActionState`** و**`useFormStatus`** و**`useOptimistic`** لإدارة حالات الإرسال والأخطاء بسلاسة.",
          ],
          en: [
            "React 19 lets you pass a function directly to **`<form action={submitTask}>`**. React prevents full-page reload, passes the constructed **`FormData`** automatically, and resets uncontrolled inputs upon completion—cutting repetitive boilerplate.",
            "In Unit 2, we will layer **`useActionState`**, **`useFormStatus`**, and **`useOptimistic`** directly on top of this native `<form action>` foundation.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useState } from "react";

export function QuickTaskForm({ onAdd }: { onAdd: (title: string) => void }) {
  const [error, setError] = useState<string | null>(null);

  function handleAction(formData: FormData) {
    const title = String(formData.get("title") ?? "").trim();
    if (title.length < 2) {
      setError("أدخل عنوانًا من حرفين على الأقل.");
      return;
    }
    setError(null);
    onAdd(title);
  }

  return (
    <form action={handleAction} noValidate>
      <label htmlFor="task-title">المهمة</label>
      <input
        id="task-title"
        name="title"
        type="text"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "task-error" : undefined}
      />
      <button type="submit">إضافة</button>
      {error && (
        <p id="task-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}`,
          expectedOutput: "إرسال عنوان «أ» ← تنبيه: أدخل عنوانًا من حرفين على الأقل.\nإرسال «مراجعة» ← onAdd(\"مراجعة\") ولا رسالة خطأ",
          explanation: {
            ar: "تمرير `action={handleAction}` يلغي الحاجة لـ`event.preventDefault()` اليدوي ويعطيك `FormData` جاهزًا مع ربط كامل لسمات الإتاحة.",
            en: "`action={handleAction}` removes manual `event.preventDefault()` boilerplate, delivers ready `FormData`, and wires accessible error attributes cleanly.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: التحقق في React للـUX فقط وليس حمايةً",
            en: "Security callout: client-side validation is UX, never security",
          },
          body: {
            ar: "يمكن لأي مهاجم تجاوز نموذج React وإرسال طلب HTTP مباشر للخادم ببيانات مزوّرة. تحقّق دائمًا من كل مدخل على الخادم (النوع، الطول، الصلاحيات، وحماية CSRF) قبل الحفظ.",
            en: "Attackers can bypass React entirely and POST raw payloads to your API. Always revalidate types, lengths, authorization, and CSRF tokens on the server.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تبديل الحقل بين `undefined` وقيمة نصية",
          en: "Switching an input from uncontrolled (`undefined`) to controlled",
        },
        body: {
          ar: 'إذا بدأت `useState()` بلا قيمة ابتدائية ثم أصبحت `"abc"` يحذّرك React لأن الحقل تحوّل من غير مضبوط إلى مضبوط. هيّئ الحالة دائمًا بقيمة نصية `useState("")`.',
          en: 'Initializing state as `undefined` and later setting a string causes React to warn about switching from uncontrolled to controlled. Always initialize with `""`.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `value` بدل `checked` مع `checkbox`",
          en: "Binding `value` instead of `checked` on a checkbox",
        },
        body: {
          ar: "حالة مربع الاختيار تُضبط عبر `checked={isDone}` وتُقرأ في `onChange` عبر `e.target.checked` (قيمة boolean)، وليس `e.target.value`.",
          en: "Checkboxes are controlled via `checked={bool}` and read through `e.target.checked`, not `e.target.value`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: حقل كلمة مرور مضبوط بعدّاد قوة",
          en: "Hands-on exercise: controlled password field with strength indicator",
        },
        prompt: {
          ar: "ابنِ مكوّنًا يضم حقل كلمة مرور مضبوطًا (`value` + `onChange`) ومربع اختيار `إظهار كلمة المرور` يبدّل `type` بين `password` و`text`، مع شارة تعرض القوة فورًا (ضعيفة/متوسطة/قوية).",
          en: "Build a component with a controlled password input, a `Show password` checkbox toggling `type`, and a live strength label (Weak / Medium / Strong).",
        },
        hint: {
          ar: "احسب القوة أثناء الرسم مباشرةً (`const strength = ...`) ولا تخزّنها في `useState` منفصلة!",
          en: "Derive strength during render instead of duplicating it into a separate `useState`.",
        },
      },
    ],
    takeawaysAr: [
      "استخدم Controlled Inputs عند الحاجة لمنطق لحظي، وUncontrolled + `FormData` للنماذج البسيطة.",
      "في React 19 يمرّر `<form action={fn}>` كائن `FormData` مباشرةً ويبسّط إعادة الضبط.",
      'هيّئ حالة الحقول النصية بـ`""` وتجنّب `undefined`.',
      'اربط رسائل الخطأ بـ`aria-invalid` و`aria-describedby` و`role="alert"`، وتحقق دائمًا على الخادم.',
    ],
    takeawaysEn: [
      "Use controlled inputs for real-time UX and uncontrolled + `FormData` for lean forms.",
      "React 19's `<form action={fn}>` delivers `FormData` cleanly without manual `preventDefault()`.",
      'Always initialize controlled text inputs with `""` instead of `undefined`.',
      'Wire `aria-invalid`, `aria-describedby`, and `role="alert"`, and revalidate on the server.',
    ],
    glossary: [
      {
        term: "Controlled Component",
        definition: {
          ar: "عنصر نموذج تتحكم فيه حالة React بالكامل عبر تمرير `value`/`checked` ودالة `onChange`.",
          en: "A form element whose displayed value is fully driven by React state via `value`/`checked` and `onChange`.",
        },
      },
    ],
    code: `import { useState } from "react";

export function ProfileForm() {
  const [name, setName] = useState("");
  const [newsletter, setNewsletter] = useState(false);

  function handleSubmit(formData: FormData) {
    const bio = String(formData.get("bio") ?? "").trim();
    console.log({ name, newsletter, bio });
  }

  return (
    <form action={handleSubmit}>
      <label htmlFor="name">الاسم</label>
      <input
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="اكتب اسمك"
      />

      <label htmlFor="bio">نبذة (غير مضبوط)</label>
      <textarea id="bio" name="bio" defaultValue="" />

      <label>
        <input
          type="checkbox"
          checked={newsletter}
          onChange={(e) => setNewsletter(e.target.checked)}
        />
        أوافق على النشرة الأسبوعية
      </label>

      <button type="submit" disabled={name.trim().length < 2}>
        حفظ ({name.length} حرف)
      </button>
    </form>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما الفرق الجوهري بين الحقل المضبوط (`Controlled`) وغير المضبوط (`Uncontrolled`)؟",
        questionEn:
          "What is the fundamental difference between controlled and uncontrolled inputs?",
        optionsAr: [
          "المضبوط يخزّن قيمته في `localStorage`",
          "في المضبوط تكون حالة React مصدر الحقيقة الوحيد، وفي غير المضبوط يحتفظ DOM بالقيمة",
          "غير المضبوط لا يعمل مع أزرار الإرسال",
          "المضبوط لا يدعم `aria-invalid`",
        ],
        optionsEn: [
          "Controlled inputs persist values in `localStorage`",
          "Controlled inputs keep React state as the source of truth; uncontrolled inputs keep value in the DOM",
          "Uncontrolled inputs cannot submit forms",
          "Controlled inputs do not support `aria-invalid`",
        ],
        answer: 1,
        explanationAr:
          "الحقل المضبوط يُقرأ ويُحدَّث عبر `value`/`onChange`، أما غير المضبوط فيُقرأ عادةً عبر `FormData` أو `ref`.",
        explanationEn:
          "Controlled inputs sync with React via `value`/`onChange`, whereas uncontrolled inputs live in DOM state and are read via `FormData` or refs.",
      },
      {
        questionAr:
          "ماذا يمرّر React 19 تلقائيًا كمعامل أوّل إلى دالة `<form action={fn}>`؟",
        questionEn:
          "What does React 19 pass automatically as the first argument to `<form action={fn}>`?",
        optionsAr: [
          "`KeyboardEvent`",
          "`FormData`",
          "`Window`",
          "`SyntheticEvent` فقط",
        ],
        optionsEn: [
          "`KeyboardEvent`",
          "`FormData`",
          "`Window`",
          "Only `SyntheticEvent`",
        ],
        answer: 1,
        explanationAr:
          "تُبنى `FormData` من كل الحقول التي تملك سمة `name` وتُمرَّر مباشرةً إلى دالة `action`.",
        explanationEn:
          "React constructs a `FormData` object from all named controls and passes it straight into your `action` function.",
      },
      {
        questionAr:
          'كيف تُضبط حالة عنصر `<input type="checkbox" />` مضبوط في React؟',
        questionEn:
          'How do you control an `<input type="checkbox" />` in React?',
        optionsAr: [
          "`checked` و`e.target.checked`",
          "`value` و`e.target.value`",
          "`selected` و`e.target.selected`",
          "`active` و`e.target.active`",
        ],
        optionsEn: [
          "`checked` and `e.target.checked`",
          "`value` and `e.target.value`",
          "`selected` and `e.target.selected`",
          "`active` and `e.target.active`",
        ],
        answer: 0,
        explanationAr:
          "مربع الاختيار يمثّل قيمة منطقية (boolean) تُدار عبر الخاصية `checked`.",
        explanationEn:
          "Checkboxes represent boolean state controlled through the `checked` prop and `e.target.checked`.",
      },
      {
        questionAr:
          "لماذا يجب التحقق من البيانات على الخادم حتى مع وجود تحقق كامل في React؟",
        questionEn:
          "Why is server-side validation mandatory even with thorough React form validation?",
        optionsAr: [
          "لأن React لا يدعم النصوص العربية",
          "لأن `FormData` يحذف الحقول الرقمية",
          "لأن `aria-invalid` يعطّل التحقق في المتصفح",
          "لأن المهاجم يمكنه تجاوز الواجهة وإرسال طلبات HTTP مباشرة للخادم",
        ],
        optionsEn: [
          "Because React cannot validate Arabic text",
          "Because `FormData` strips numeric fields",
          "Because `aria-invalid` disables browser validation",
          "Because attackers can bypass the UI and send arbitrary HTTP requests directly",
        ],
        answer: 3,
        explanationAr:
          "التحقق في المتصفح يحسّن تجربة المستخدم فقط؛ الأمان الحقيقي يبدأ بالتحقق الصارم على الخادم.",
        explanationEn:
          "Client validation only improves UX; real security enforcement must live on the server.",
      },
    ],
  },
  {
    slug: "react-unit-1-project",
    titleAr:
      "مشروع الوحدة 1 في React: مدير المهام القابل للتصفية (`Thinking in React`)",
    titleEn:
      "React Unit 1 Project: Filterable Task Manager (`Thinking in React`)",
    summaryAr:
      "تطبيق عملي لمنهجية `Thinking in React` الرسمية في React 19: تفكيك الواجهة إلى مكوّنات صغيرة، رفع الحالة للأب المشترك (Lifting State Up)، التحديثات غير القابلة للتغيير، حساب الإحصاءات والقائمة المصفّاة كحالة مشتقّة (Derived State)، ومفاتيح مستقرة مع نموذج متاح.",
    summaryEn:
      "Apply the official `Thinking in React` methodology in React 19: decomposing UI into focused components, lifting state up, immutable CRUD handlers, computing filtered lists and counters as derived state, stable `key`s, and an accessible `<form action>`.",
    duration: "90 دقيقة",
    source: "https://react.dev/learn/thinking-in-react",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام دروس الوحدة الأولى في React: Fiber، JSX وProps، القوائم والمفاتيح، الأحداث، `useState`، والنماذج.",
    ],
    prerequisitesEn: [
      "Completion of React Unit 1: Fiber, JSX & props, lists/keys, events, `useState`, and forms.",
    ],
    objectivesAr: [
      "تقسيم واجهة كاملة إلى مكوّنات ذات مسؤولية واحدة (`TaskForm`, `FilterBar`, `TaskList`, `TaskRow`).",
      "تحديد الحد الأدنى من الحالة (`tasks`, `filter`) وحساب الباقي (`visibleTasks`, `doneCount`) أثناء الرسم.",
      "تنفيذ عمليات الإضافة والتبديل والحذف دون تعديل المصفوفة الأصلية (`map`/`filter`/spread).",
      "تمرير دوال التحديث عبر Props مع الحفاظ على تدفق البيانات أحادي الاتجاه.",
    ],
    objectivesEn: [
      "Decompose a feature into single-responsibility components (`TaskForm`, `FilterBar`, `TaskList`, `TaskRow`).",
      "Keep minimal state (`tasks`, `filter`) and derive `visibleTasks` and `doneCount` during render.",
      "Perform immutable create, toggle, and delete operations (`spread`, `map`, `filter`).",
      "Pass inverse data-flow callbacks cleanly via props.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "الخطوات الخمس في `Thinking in React`",
          en: "The five steps of `Thinking in React`",
        },
        paragraphs: {
          ar: [
            "يوصي توثيق React الرسمي بخمس خطوات عملية قبل كتابة تطبيق: (1) قسّم التصميم إلى هرم مكوّنات، (2) ابنِ نسخة ساكنة بالـProps فقط، (3) حدّد **الحد الأدنى** لتمثيل الحالة (تجنّب تخزين ما يمكن حسابه)، (4) حدّد **أين يجب أن تعيش الحالة** (أقرب أب مشترك)، و(5) أضف تدفّق البيانات العكسي بتمرير callbacks من الأب للأبناء.",
            "لاحظ في شيفرة المشروع أدناه كيف أن `visibleTasks` و`doneCount` **ليستا في `useState`**؛ يُعاد حسابهما مباشرةً أثناء كل رسم فيستحيل أن يختلفا عن `tasks`!",
          ],
          en: [
            "The official React docs outline five timeless steps: (1) break the UI into a component hierarchy, (2) build a static version from props, (3) find the **minimal** representation of UI state, (4) identify **where state should live** (nearest common owner), and (5) add inverse data flow via callbacks.",
            "Notice in the code below that `visibleTasks` and `doneCount` are **never stored in `useState`**—they are derived cleanly during render, making out-of-sync counts impossible!",
          ],
        },
        table: {
          title: {
            ar: "تقييم المشروع الختامي للوحدة الأولى (Rubric)",
            en: "React Unit 1 project rubric",
          },
          headers: {
            ar: ["المعيار", "دليل الإتقان"],
            en: ["Criterion", "Evidence of mastery"],
          },
          rows: [
            {
              cellsAr: [
                "تفكيك المكوّنات",
                "فصل واضح بين `TaskForm` و`FilterBar` و`TaskList` و`TaskRow`",
              ],
              cellsEn: [
                "Component decomposition",
                "Focused `TaskForm`, `FilterBar`, `TaskList`, and `TaskRow`",
              ],
            },
            {
              cellsAr: [
                "الحالة الدنيا والمشتقّة",
                "`tasks` و`filter` فقط في `useState`؛ `visibleTasks` و`doneCount` مشتقّتان",
              ],
              cellsEn: [
                "Minimal & derived state",
                "Only `tasks` and `filter` in `useState`; counts and filters derived",
              ],
            },
            {
              cellsAr: [
                "عدم القابلية للتغيير",
                "تحديثات باستخدام spread و`map` و`filter` بلا `push` أو تعديل مباشر",
              ],
              cellsEn: [
                "Immutability",
                "Updates via spread, `map`, and `filter` with zero direct mutation",
              ],
            },
            {
              cellsAr: [
                "المفاتيح والإتاحة",
                "`key={task.id}` ثابت، `<button>` دلالية، `aria-pressed`، و`aria-live`",
              ],
              cellsEn: [
                "Keys & accessibility",
                "Stable `key={task.id}`, semantic `<button>`, `aria-pressed`, `aria-live`",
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
          ar: "تخزين القائمة المصفّاة داخل `useState` منفصلة",
          en: "Storing `filteredTasks` inside a separate `useState`",
        },
        body: {
          ar: "تخزين نسخة مصفّاة من `tasks` يفرض مزامنتها يدويًا بعد كل إضافة أو تعديل أو حذف، ويولّد أخطاءً خفيّة. احسبها مباشرةً أثناء الرسم.",
          en: "Duplicating a filtered array into state forces manual syncing on every mutation and invites subtle bugs. Derive it during render instead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "توسعة: تعديل عنوان المهمة داخل السطر (`inline edit`)",
          en: "Extension: inline task title editing",
        },
        prompt: {
          ar: "أضف زر `تعديل` لكل صف يحوّل العنوان إلى `<input>` مضبوط، وعند الحفظ يحدّث `tasks` عبر `map` ويغلق وضع التعديل.",
          en: "Add an `Edit` button per row that swaps the title for a controlled `<input>` and saves updates immutably via `map`.",
        },
        hint: {
          ar: "احتفظ بـ`editingId` في `TaskManager` أو بحالة `isEditing` محلية داخل `TaskRow`.",
          en: "Keep `editingId` in `TaskManager` (or local `isEditing` state inside `TaskRow`).",
        },
      },
    ],
    takeawaysAr: [
      "ارفع الحالة إلى أقرب أب مشترك ولا تكرّر البيانات المشتقّة في `useState`.",
      "حدّث المصفوفات والكائنات بطريقة غير قابلة للتغيير دائمًا ليكتشف React التغيير.",
      "اعتمد `key={task.id}` المستقر لتجنّب اختلاط حالة الصفوف عند التصفية أو الحذف.",
    ],
    takeawaysEn: [
      "Lift shared state to the nearest common owner and derive computed values on render.",
      "Update arrays and objects immutably so React reliably detects state changes.",
      "Use stable IDs (`key={task.id}`) so row identity survives filtering and deletion.",
    ],
    glossary: [
      {
        term: "Lifting State Up",
        definition: {
          ar: "نقل حالة مشتركة بين مكوّنين شقيقين إلى أقرب مكوّن أبّ مشترك وتمريرها لهما عبر Props.",
          en: "Moving shared state from sibling components up to their closest common ancestor and passing it down via props.",
        },
      },
    ],
    code: `import { useState } from "react";

type Task = { id: string; title: string; done: boolean };
type Filter = "all" | "active" | "done";

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "t-1", title: "مراجعة React Fiber", done: true },
    { id: "t-2", title: "تطبيق Lifting State Up", done: false },
  ]);
  const [filter, setFilter] = useState<Filter>("all");

  // حالة مشتقّة تُحسب أثناء الرسم — لا توضع في useState!
  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });
  const doneCount = tasks.filter((t) => t.done).length;

  function addTask(formData: FormData) {
    const title = String(formData.get("title") ?? "").trim();
    if (title.length < 2) return;
    setTasks((prev) => [
      { id: crypto.randomUUID(), title, done: false },
      ...prev,
    ]);
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <section dir="rtl">
      <h1>مدير المهام</h1>
      <p aria-live="polite">
        {tasks.length} مهام • {doneCount} مكتملة
      </p>

      <form action={addTask}>
        <label htmlFor="new-task">مهمة جديدة</label>
        <input id="new-task" name="title" type="text" required minLength={2} />
        <button type="submit">إضافة</button>
      </form>

      <div role="group" aria-label="تصفية المهام">
        {(["all", "active", "done"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {value === "all" ? "الكل" : value === "active" ? "النشطة" : "المكتملة"}
          </button>
        ))}
      </div>

      <ul>
        {visibleTasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        ))}
      </ul>
    </section>
  );
}

function TaskRow({
  task,
  onToggle,
  onDelete,
}: {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <li>
      <span>{task.done ? "✓ " : ""}{task.title}</span>
      <button type="button" onClick={() => onToggle(task.id)}>
        {task.done ? "تراجع" : "إنجاز"}
      </button>
      <button type="button" onClick={() => onDelete(task.id)}>
        حذف
      </button>
    </li>
  );
}`,
    quiz: [
      {
        questionAr:
          "لماذا لم نضع `visibleTasks` أو `doneCount` داخل `useState`؟",
        questionEn:
          "Why are `visibleTasks` and `doneCount` NOT stored in `useState`?",
        optionsAr: [
          "لأنهما مشتقّان مباشرةً من `tasks` و`filter` فيُحسبان أثناء الرسم بلا مخاطر تباين",
          "لأن `useState` لا تقبل الأرقام",
          "لأن React تمنع أكثر من استدعاء `useState` واحد",
          "لتسريع استجابة الشبكة",
        ],
        optionsEn: [
          "They are derived straight from `tasks` and `filter`, avoiding out-of-sync state",
          "Because `useState` cannot hold numbers",
          "Because React only allows one `useState` per component",
          "To make network requests faster",
        ],
        answer: 0,
        explanationAr:
          "حساب القيم المشتقّة أثناء الرسم هو المبدأ الذهبي للحد الأدنى من الحالة في React.",
        explanationEn:
          "Deriving computed values during render keeps state minimal and prevents synchronization bugs.",
      },
      {
        questionAr: "ماذا يعني مفهوم `Lifting State Up`؟",
        questionEn: "What does `Lifting State Up` mean in React?",
        optionsAr: [
          "نقل الحالة إلى `window` العام",
          "حفظ كل الحالات داخل `localStorage`",
          "نقل الحالة المشتركة لأقرب أب مشترك وتمريرها للأبناء عبر Props",
          "تحويل الدالة إلى صنف Class",
        ],
        optionsEn: [
          "Attaching state to the global `window` object",
          "Saving all state into `localStorage`",
          "Moving shared state to the closest common parent and passing it down via props",
          "Converting a function component into a class",
        ],
        answer: 2,
        explanationAr:
          "عندما يحتاج مكوّنان لمزامنة البيانات نفسها، يمتلك الأب المشترك الحالة ويمرّر القيم والـcallbacks لهما.",
        explanationEn:
          "When siblings share state, their common owner holds it and coordinates updates via props.",
      },
      {
        questionAr: "أي طريقة صحيحة لتبديل `done` لمهمة واحدة داخل `setTasks`؟",
        questionEn:
          "Which snippet correctly toggles `done` for one task immutably inside `setTasks`?",
        optionsAr: [
          "`tasks[0].done = true; setTasks(tasks);`",
          "`setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));`",
          "`tasks.splice(0, 1);`",
          "`setTasks(tasks.push(item));`",
        ],
        optionsEn: [
          "`tasks[0].done = true; setTasks(tasks);`",
          "`setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));`",
          "`tasks.splice(0, 1);`",
          "`setTasks(tasks.push(item));`",
        ],
        answer: 1,
        explanationAr:
          "`map` مع `{ ...t, done: !t.done }` تنشئ مصفوفة وكائنًا جديدين فيكتشف React التحديث فورًا.",
        explanationEn:
          "`map` plus object spread returns a new array and updated object reference so React re-renders reliably.",
      },
      {
        questionAr:
          "أي سمة ARIA توضّح حالة زر التصفية النشط (`FilterBar`) لقارئات الشاشة؟",
        questionEn:
          "Which ARIA attribute communicates the active state of a filter toggle button?",
        optionsAr: [
          '`aria-hidden="true"`',
          '`tabindex="0"`',
          '`role="alert"`',
          "`aria-pressed={filter === value}`",
        ],
        optionsEn: [
          '`aria-hidden="true"`',
          '`tabindex="0"`',
          '`role="alert"`',
          "`aria-pressed={filter === value}`",
        ],
        answer: 3,
        explanationAr:
          "سمة `aria-pressed` تخبر التقنيات المساعدة أي زر تصفية مفعّل حاليًا.",
        explanationEn:
          "`aria-pressed` tells assistive technology which toggle button is currently active.",
      },
    ],
  },
];
