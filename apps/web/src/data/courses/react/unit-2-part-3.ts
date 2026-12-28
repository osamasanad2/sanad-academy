import type { CourseLesson } from "@/data/course-types";

export const reactUnit2Part3: CourseLesson[] = [
  {
    slug: "react-19-actions-hooks",
    titleAr:
      "خطافات React 19 الجديدة: `useActionState` و`useFormStatus` و`useOptimistic` و`use()`",
    titleEn:
      "React 19 Actions hooks: `useActionState`, `useFormStatus`, `useOptimistic`, and `use()`",
    summaryAr:
      "إتقان الجيل الجديد من خطافات React 19 المصمّمة للتزامن والنماذج والبيانات غير المتزامنة: إدارة حالات الإرسال والأخطاء بـ`useActionState`، قراءة حالة النموذج الأب بـ`useFormStatus`، التحديث المتفائل مع التراجع التلقائي بـ`useOptimistic`، وقراءة الوعود وContext شرطيًا بـ`use()`.",
    summaryEn:
      "Master React 19's flagship hooks for async actions and forms: `useActionState` for pending/error/result lifecycles, `useFormStatus` for nested submit controls, `useOptimistic` for instant UX with automatic rollback, and `use()` for Suspense-integrated promise and conditional context reads.",
    duration: "50 دقيقة",
    source: "https://react.dev/blog/2024/12/05/react-19",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان `useState` و`useContext` و`<form action={fn}>` في React 19.",
      "فهم الوعود (`Promises`) و`async/await`.",
    ],
    prerequisitesEn: [
      "Comfort with `useState`, `useContext`, and React 19's `<form action={fn}>`.",
      "Understanding of Promises and `async/await`.",
    ],
    objectivesAr: [
      "استبدال مثلث `isLoading / error / data` اليدوي بخطاف `useActionState` الواضح.",
      "بناء زر إرسال مستقل يقرأ `pending` من النموذج الأب تلقائيًا عبر `useFormStatus()`.",
      "تقديم تحديث فوري متفائل للمستخدم عبر `useOptimistic` مع ضمان التراجع التلقائي عند الفشل.",
      "تمييز قدرات `use()` الفريدة: إمكانية استدعائها داخل `if` وحلّ الوعود بالتكامل مع `Suspense`.",
    ],
    objectivesEn: [
      "Replace manual `isPending / error / data` state triplets with `useActionState`.",
      "Build reusable submit buttons that read parent form status via `useFormStatus()`.",
      "Deliver instant optimistic updates with `useOptimistic` and automatic rollback on failure.",
      "Use `use()` accurately for Suspense-backed promises and conditional context reads.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا قدّمت React 19 مفهوم `Actions`؟",
          en: "Why React 19 introduced Actions",
        },
        paragraphs: {
          ar: [
            "قبل React 19، كل عملية إرسال نموذج أو تحديث بيانات كانت تفرض كتابة ثلاث حالات متفرّقة (`isSubmitting`, `error`, `result`) وتغليف الدالة بـ`try/catch/finally` لمنع النقر المزدوج. في React 19، تُسمّى أي دالة غير متزامنة تعمل داخل Transition باسم **Action**، ويتكفّل React تلقائيًا بإدارة حالة الانتظار (`pending`) والتحديث المتفائل والأخطاء وإعادة ضبط النموذج.",
            "يربط **`useActionState(actionFn, initialState)`** دالة الإرسال مباشرةً بحالة النتيجة والخطأ، ويعيد مصفوفة ثلاثية `[state, formAction, isPending]`. تمرّر `formAction` إلى `<form action={formAction}>` وتستخدم `isPending` لتعطيل الأزرار أو إظهار مؤشّر التحميل.",
          ],
          en: [
            "Before React 19, every mutation required manual `isSubmitting`, `error`, and `result` states wrapped in `try/catch/finally`. In React 19, async functions running inside Transitions are first-class **Actions**: React coordinates pending state, optimistic updates, error handling, and form resets automatically.",
            "**`useActionState(actionFn, initialState)`** binds an async action to its latest return state and returns `[state, formAction, isPending]`, letting you drop `formAction` straight onto `<form action={formAction}>`.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useActionState } from "react";
import { useFormStatus } from "react-dom";

type FormState = { error: string | null; savedTitle: string | null };

async function saveTitleAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const title = String(formData.get("title") ?? "").trim();
  if (title.length < 3) {
    return { error: "العنوان يجب أن يكون 3 أحرف على الأقل.", savedTitle: null };
  }
  await new Promise((r) => setTimeout(r, 400)); // محاكاة حفظ على الخادم
  return { error: null, savedTitle: title };
}

function SubmitButton() {
  // يجب أن يُستدعى داخل مكوّن ابن لـ<form>، وليس داخل المكوّن الذي يرسم <form> نفسه!
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "جارٍ الحفظ..." : "حفظ العنوان"}
    </button>
  );
}

export function TitleEditor() {
  const [state, formAction] = useActionState(saveTitleAction, {
    error: null,
    savedTitle: null,
  });

  return (
    <form action={formAction}>
      <label htmlFor="course-title">عنوان الدرس</label>
      <input id="course-title" name="title" type="text" />
      <SubmitButton />
      {state.error && <p role="alert">{state.error}</p>}
      {state.savedTitle && <p role="status">تم حفظ: {state.savedTitle}</p>}
    </form>
  );
}`,
          expectedOutput: "عنوان أقل من 3 أحرف ← تنبيه: العنوان يجب أن يكون 3 أحرف على الأقل.\nأثناء الحفظ ← الزر معطّل: جارٍ الحفظ...\nبعد ~400ms ← تم حفظ: <العنوان>",
          explanation: {
            ar: "لاحظ القاعدة الذهبية لـ`useFormStatus()`: يجب أن يعيش في مكوّن **ابن** داخل `<form>` (`SubmitButton`) كي يلتقط حالة النموذج الأب بنجاح.",
            en: "Notice the golden rule of `useFormStatus()`: it must be called inside a **child** component rendered under `<form>` (`SubmitButton`) to read the parent form's `pending` status.",
          },
        },
      },
      {
        title: {
          ar: "`useOptimistic` و`use()`: تجربة فورية وقراءة مرنة للوعود",
          en: "`useOptimistic` and `use()`: instant UX and flexible resource reads",
        },
        paragraphs: {
          ar: [
            "يسمح **`useOptimistic(serverState, updateFn)`** بعرض التغيير فور نقر المستخدم قبل عودة رد الخادم. تُظهر React القيمة المتفائلة أثناء تنفيذ الـAction فقط؛ فإذا نجح الطلب وتحدّثت `serverState` تتطابقان بسلاسة، وإذا فشل الطلب **يتراجع React تلقائيًا** إلى القيمة الحقيقية السابقة!",
            "أما واجهة **`use(resource)`** الجديدة فهي ليست Hook تقليديًا يخضع لقاعدة الترتيب: **يمكنك استدعاؤها داخل `if` أو حلقة!** تقبل `use()` إمّا **Promise** (فتعلّق الرسم حتى تُحلّ داخل أقرب `<Suspense>`) أو **Context** (فتقرأه شرطيًا دون الحاجة لقراءته دائمًا أعلى المكوّن).",
          ],
          en: [
            "**`useOptimistic(baseState, updateFn)`** displays an optimistic value immediately while an async Action is in flight. Once the action finishes, React automatically syncs back to `baseState`—giving you **automatic rollback** if the server mutation fails.",
            "**`use(resource)`** is unique among React APIs because it **can be called conditionally** inside `if` blocks or loops! Pass a **Promise** (suspending rendering to the nearest `<Suspense>` boundary) or a **Context** (reading it only when a branch actually needs it).",
          ],
        },
        table: {
          title: {
            ar: "دليل سريع لاختيار واجهة React 19 المناسبة",
            en: "Quick guide to React 19's action & resource APIs",
          },
          headers: {
            ar: ["الأداة", "الوظيفة الأساسية", "ملاحظة مهمة"],
            en: ["API", "Primary role", "Key caveat"],
          },
          rows: [
            {
              cellsAr: [
                "`useActionState`",
                "حالة نتيجة/خطأ/انتظار لـAction",
                "يُستخدم مباشرةً مع `<form action={formAction}>`",
              ],
              cellsEn: [
                "`useActionState`",
                "Result/error/pending state for an Action",
                "Wire `formAction` directly onto `<form action={...}>`",
              ],
            },
            {
              cellsAr: [
                "`useFormStatus`",
                "معرفة `pending` للنموذج الأب",
                "يُستدعى داخل مكوّن **ابن** لـ`<form>` فقط",
              ],
              cellsEn: [
                "`useFormStatus`",
                "Reads parent `<form>` `pending` status",
                "Must live inside a child rendered inside `<form>`",
              ],
            },
            {
              cellsAr: [
                "`useOptimistic`",
                "تحديث فوري متفائل أثناء الـAction",
                "يتراجع تلقائيًا عند انتهاء/فشل العملية",
              ],
              cellsEn: [
                "`useOptimistic`",
                "Temporary optimistic UI during an Action",
                "Auto-reverts to base state if the action fails",
              ],
            },
            {
              cellsAr: [
                "`use(resource)`",
                "قراءة Promise أو Context",
                "مسموح داخل الشروط (`if`)؛ الوعود تحتاج `<Suspense>`",
              ],
              cellsEn: [
                "`use(resource)`",
                "Reads a Promise or Context value",
                "Allowed inside conditionals; Promises require `<Suspense>`",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "لا تنشئ Promise جديدة داخل الرسم عند استخدام `use(promise)`",
            en: "Never create a fresh Promise inside render for `use(promise)`",
          },
          body: {
            ar: "مرّر Promise مُخزّنة أو قادمة من Server Component أو مكتبة cache؛ إنشاء `fetch(...)` مباشرةً داخل المكوّن مع `use()` يطلق وعدًا جديدًا في كل محاولة رسم ويسبّب حلقة لا نهائية!",
            en: "Pass a stable/cached Promise (e.g., from a Server Component or data cache). Creating `fetch()` directly inside render with `use()` spawns a new Promise on every render retry.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استدعاء `useFormStatus()` في المكوّن نفسه الذي يرسم `<form>`",
          en: "Calling `useFormStatus()` in the same component that renders `<form>`",
        },
        body: {
          ar: "لا يرى `useFormStatus()` إلا `<form>` **أبًا** له في شجرة المكوّنات، لذلك يعيد دائمًا `{ pending: false }` إن استُدعي بجوار `<form>` وليس بداخلها.",
          en: "`useFormStatus()` only tracks an ancestor `<form>`, so calling it in the component that defines `<form>` always returns `{ pending: false }`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: زر إعجاب متفائل بـ`useOptimistic`",
          en: "Hands-on exercise: optimistic Like button with `useOptimistic`",
        },
        prompt: {
          ar: "اكتب مكوّن `LikeButton` يستلم `initialLikes` ودالة `onToggleOnServer()` غير متزامنة، ويعرض الزيادة فورًا بـ`useOptimistic` مع التراجع التلقائي إذا رفض الوعد.",
          en: "Write a `LikeButton` taking `initialLikes` and an async `saveLike()` callback that increments immediately via `useOptimistic` and reverts on rejection.",
        },
        hint: {
          ar: "غلّف استدعاء `addOptimistic(1)` و`await saveLike()` داخل `startTransition` أو `<form action={...}>`.",
          en: "Call `addOptimistic(1)` and `await saveLike()` inside `startTransition` or a `<form action>`.",
        },
      },
    ],
    takeawaysAr: [
      "`useActionState` تختزل إدارة التحميل والأخطاء والنتيجة لنماذج React 19.",
      "`useFormStatus` تُقرأ داخل مكوّن ابن لـ`<form>` وتُغنيك عن تمرير `isPending` كـprop.",
      "`useOptimistic` تمنحك استجابة فورية مع تراجع آمن تلقائي عند فشل الخادم.",
      "`use()` تقبل `Promise` أو `Context` ويمكن استدعاؤها شرطيًا داخل `if`.",
    ],
    takeawaysEn: [
      "`useActionState` unifies result, error, and pending state for React 19 form Actions.",
      "`useFormStatus` works inside a child of `<form>`, eliminating `isPending` prop drilling.",
      "`useOptimistic` provides instant feedback with automatic rollback on failure.",
      "`use()` reads Promises or Context and is uniquely valid inside conditionals.",
    ],
    glossary: [
      {
        term: "Optimistic UI",
        definition: {
          ar: "عرض النتيجة المتوقّعة للمستخدم فورًا قبل وصول رد الخادم، مع التراجع التلقائي إذا فشلت العملية.",
          en: "Updating the UI immediately with the expected outcome before server confirmation, reverting automatically on error.",
        },
      },
    ],
    code: `import { useOptimistic, useState } from "react";

type Comment = { id: string; text: string; pending?: boolean };

export function OptimisticComments() {
  const [comments, setComments] = useState<Comment[]>([
    { id: "c-1", text: "شرح واضح جدًا لخطافات React 19!" },
  ]);
  const [optimisticComments, addOptimistic] = useOptimistic(
    comments,
    (current: Comment[], newText: string) => [
      { id: \`temp-\${Date.now()}\`, text: newText, pending: true },
      ...current,
    ],
  );

  async function postComment(formData: FormData) {
    const text = String(formData.get("text") ?? "").trim();
    if (!text) return;
    addOptimistic(text);
    await new Promise((r) => setTimeout(r, 500));
    setComments((prev) => [{ id: crypto.randomUUID(), text }, ...prev]);
  }

  return (
    <section dir="rtl">
      <form action={postComment}>
        <label htmlFor="comment">أضف تعليقًا</label>
        <input id="comment" name="text" type="text" required />
        <button type="submit">نشر</button>
      </form>
      <ul>
        {optimisticComments.map((c) => (
          <li key={c.id} style={{ opacity: c.pending ? 0.6 : 1 }}>
            {c.text} {c.pending ? "(جارٍ الإرسال...)" : ""}
          </li>
        ))}
      </ul>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "أين يجب استدعاء `useFormStatus()` حتى تعود `pending` بالقيمة `true` أثناء إرسال النموذج؟",
        questionEn:
          "Where must `useFormStatus()` be called so `pending` becomes `true` during submission?",
        optionsAr: [
          "داخل ملف CSS",
          "داخل مكوّن ابن يُرسَم داخل `<form>`",
          "خارج React في `window.onload`",
          "في المكوّن الأب الذي يعلو `<form>`",
        ],
        optionsEn: [
          "Inside a CSS stylesheet",
          "Inside a child component rendered within `<form>`",
          "Outside React inside `window.onload`",
          "In a parent component above `<form>`",
        ],
        answer: 1,
        explanationAr:
          "تتتبّع `useFormStatus()` حالة أقرب `<form>` أبّ في الشجرة فقط.",
        explanationEn:
          "`useFormStatus()` only reads the status of an ancestor `<form>` element.",
      },
      {
        questionAr:
          "ماذا تفعل React عند فشل Action مع وجود تحديث متفائل عبر `useOptimistic`؟",
        questionEn:
          "What does React do if an Action fails after calling `addOptimistic()`?",
        optionsAr: [
          "تحذف كل البيانات من الذاكرة",
          "تُبقي الحالة الخاطئة للأبد",
          "تتراجع تلقائيًا إلى الحالة الأساسية الحقيقية",
          "تعيد تحميل الصفحة كاملة",
        ],
        optionsEn: [
          "Clears all application state",
          "Permanently leaves the optimistic value on screen",
          "Automatically reverts back to the base source state",
          "Triggers a full browser reload",
        ],
        answer: 2,
        explanationAr:
          "الحالة المتفائلة مؤقتة أثناء الانتقال فقط؛ بمجرّد انتهاء الـAction دون تحديث الحالة الأساسية تعود القيمة الأصلية تلقائيًا.",
        explanationEn:
          "Optimistic state only lives during the active Action; once it settles without updating base state, React rolls back automatically.",
      },
      {
        questionAr:
          "ما القاعدة التي يُستثنى منها `use(resource)` مقارنة ببقية الـHooks؟",
        questionEn:
          "Which Rule of Hooks constraint does `use(resource)` uniquely relax?",
        optionsAr: [
          "يمكن استدعاؤه شرطيًا داخل `if` أو حلقة",
          "يمكن استدعاؤه داخل `setTimeout`",
          "يمكن استدعاؤه خارج المكوّنات بالكامل",
          "يسمح بتعديل `props` مباشرةً",
        ],
        optionsEn: [
          "It can be called conditionally inside `if` blocks or loops",
          "It can be called inside `setTimeout`",
          "It can be called outside React components altogether",
          "It permits mutating `props` directly",
        ],
        answer: 0,
        explanationAr:
          "يسمح React 19 باستدعاء `use()` داخل الشروط والحلقات بشرط أن يبقى داخل جسم المكوّن أو Custom Hook.",
        explanationEn:
          "React 19 lets you call `use()` conditionally inside `if` statements or loops while still inside a component or hook.",
      },
      {
        questionAr:
          "ما القيم التي يعيدها `useActionState(action, initialState)`؟",
        questionEn:
          "What tuple does `useActionState(action, initialState)` return?",
        optionsAr: [
          "`[ref, clearRef]`",
          "`[context, Provider]`",
          "`[data, error]`",
          "`[state, formAction, isPending]`",
        ],
        optionsEn: [
          "`[ref, clearRef]`",
          "`[context, Provider]`",
          "`[data, error]`",
          "`[state, formAction, isPending]`",
        ],
        answer: 3,
        explanationAr:
          "يعيد `useActionState` آخر حالة أرجعتها الـAction، ودالة `formAction` لربطها بالنموذج، وراية `isPending`.",
        explanationEn:
          "`useActionState` returns the latest action state, a wrapped `formAction`, and the `isPending` boolean.",
      },
    ],
  },
  {
    slug: "react-unit-2-project",
    titleAr: "مشروع الوحدة 2 في React 19: سلسلة تعليقات وتفاعلات متفائلة",
    titleEn: "React 19 Unit 2 Project: Optimistic Comment & Reaction Thread",
    summaryAr:
      "مشروع ختامي متكامل للوحدة الثانية يجمع `useActionState` و`useFormStatus` و`useOptimistic` و`useId` و`useRef` لإدارة التركيز وCustom Hook `useDebouncedValue` للبحث مع إعلانات وصول `aria-live`.",
    summaryEn:
      "A cohesive Unit 2 capstone uniting `useActionState`, `useFormStatus`, `useOptimistic`, `useId`, `useRef` focus restoration, a `useDebouncedValue` search hook, and `aria-live` accessibility announcements.",
    duration: "90 دقيقة",
    source: "https://react.dev/reference/react/useOptimistic",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام دروس الوحدة الثانية في React: قواعد الـHooks، `useEffect`، `useRef`، `useReducer`/`useContext`، Custom Hooks، وخطافات React 19.",
    ],
    prerequisitesEn: [
      "Completion of React Unit 2: Rules of Hooks, `useEffect`, `useRef`, `useReducer`/`useContext`, custom hooks, and React 19 Action hooks.",
    ],
    objectivesAr: [
      "تنسيق `useActionState` مع `useFormStatus` في مكوّن زر إرسال مستقل.",
      "دمج `useOptimistic` لإظهار التعليق الجديد فورًا مع علامة انتظار واضحة.",
      "استخدام `useId` و`useRef` لضمان إتاحة النموذج وإعادة التركيز بعد النشر.",
      "استخلاص `useDebouncedValue` كخطاف مخصّص قابل لإعادة الاستخدام للبحث في التعليقات.",
    ],
    objectivesEn: [
      "Coordinate `useActionState` with `useFormStatus` inside a dedicated submit button.",
      "Integrate `useOptimistic` for instant comment rendering with a subtle pending indicator.",
      "Use `useId` and `useRef` for accessible labels and post-submit focus management.",
      "Extract a reusable `useDebouncedValue` custom hook for filtering comments smoothly.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "تصميم المشروع وتكامل الخطافات",
          en: "Architecture and hook composition",
        },
        paragraphs: {
          ar: [
            "يوضح هذا المشروع كيف تتكامل خطافات React 19 معًا في **أقل قدر ممكن من الشيفرة بلا `useEffect` واحد لجلب أو مزامنة حالة النموذج**: يتولّى `useActionState` التحقق والأخطاء، ويعرض `SubmitBtn` حالة `pending` عبر `useFormStatus`، ويضيف `useOptimistic` التعليق فورًا، بينما يعيد `useRef` التركيز لحقل الإدخال بعد النجاح.",
            "أما `useEffect` الوحيدة في الملف فهي داخل Custom Hook **`useDebouncedValue`** لمزامنة مؤقّت خارجي (`setTimeout`) مع تنظيفه بـ`clearTimeout` عند كل تغيير — وهو بالضبط الاستخدام الشرعي الوحيد لـ`useEffect`!",
          ],
          en: [
            "This project demonstrates modern React 19 composition with **zero unnecessary Effects**: `useActionState` handles validation/errors, `SubmitBtn` reads `pending` via `useFormStatus`, `useOptimistic` renders posts instantaneously, and `useRef` restores keyboard focus after submission.",
            "The sole `useEffect` lives inside `useDebouncedValue` to synchronize with an external browser timer (`setTimeout` / `clearTimeout`)—a textbook legitimate use case.",
          ],
        },
        table: {
          title: {
            ar: "معيار تقييم المشروع (Rubric)",
            en: "Unit 2 project rubric",
          },
          headers: {
            ar: ["المعيار", "الأداة المستخدمة", "الدليل"],
            en: ["Criterion", "Hook / API", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "إدارة النموذج والأخطاء",
                "`useActionState` + `useFormStatus`",
                "تحقق واضح وزر يتعطّل تلقائيًا أثناء الإرسال",
              ],
              cellsEn: [
                "Form & error lifecycle",
                "`useActionState` + `useFormStatus`",
                "Clear validation and auto-disabled submit button",
              ],
            },
            {
              cellsAr: [
                "استجابة فورية",
                "`useOptimistic`",
                "يظهر التعليق فورًا بشفافية خفيفة ثم يثبت عند النجاح",
              ],
              cellsEn: [
                "Instant feedback",
                "`useOptimistic`",
                "New comment appears immediately and commits on success",
              ],
            },
            {
              cellsAr: [
                "الإتاحة والتركيز",
                '`useId` + `useRef` + `role="alert"`',
                "معرّفات SSR آمنة وعودة التركيز لحقل الإدخال",
              ],
              cellsEn: [
                "A11y & focus",
                '`useId` + `useRef` + `role="alert"`',
                "SSR-safe label IDs and keyboard focus restoration",
              ],
            },
            {
              cellsAr: [
                "منطق قابل لإعادة الاستخدام",
                "`useDebouncedValue`",
                "Custom Hook مع تنظيف `clearTimeout`",
              ],
              cellsEn: [
                "Reusable logic",
                "`useDebouncedValue`",
                "Custom hook with deterministic `clearTimeout` cleanup",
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
          ar: "نسيان دالة التنظيف `clearTimeout` في `useDebouncedValue`",
          en: "Omitting `clearTimeout` cleanup in `useDebouncedValue`",
        },
        body: {
          ar: "بدون `return () => clearTimeout(id)` قد تتسابق المؤقّتات القديمة مع القيم الجديدة وتُرجع نتيجة بحث متأخّرة!",
          en: "Without `return () => clearTimeout(id)`, stale timers fire late and overwrite newer search terms.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "توسعة: إضافة زر تفاعل (إعجاب) متفائل لكل تعليق",
          en: "Extension: add an optimistic Like counter per comment",
        },
        prompt: {
          ar: "أضف خاصية `likes` لكل تعليق، واستخدم `useOptimistic` أو `useReducer` لزيادة الإعجابات فور النقر مع حفظ الحالة.",
          en: "Add a `likes` count to each comment and wire an optimistic toggle button for instant feedback.",
        },
        hint: {
          ar: "استخدم `map` لتحديث التعليق المطابق للـ`id` دون تعديل المصفوفة الأصلية.",
          en: "Use immutable `map` matching `comment.id` to bump the counter.",
        },
      },
    ],
    takeawaysAr: [
      "اجمع `useActionState` و`useFormStatus` و`useOptimistic` لتحصل على نماذج حديثة متينة بأقل كود.",
      "اجعل `useEffect` محصورة في المزامنة مع أنظمة خارجية (مؤقّتات، شبكات، اشتراكات) مع تنظيف إلزامي.",
      "اعتمد `useId` و`useRef` لضمان تجربة وصول ولوحة مفاتيح ممتازة.",
    ],
    takeawaysEn: [
      "Compose `useActionState`, `useFormStatus`, and `useOptimistic` for clean, resilient React 19 forms.",
      "Reserve `useEffect` strictly for external system synchronization with cleanup.",
      "Pair `useId` and `useRef` to craft accessible, keyboard-friendly interactions.",
    ],
    glossary: [
      {
        term: "Custom Hook",
        definition: {
          ar: "دالة JavaScript تبدأ بـ`use` تغلّف منطق حالة قابل لإعادة الاستخدام بين عدة مكوّنات دون مشاركة الحالة نفسها.",
          en: "A reusable `use*` function encapsulating stateful hook logic without sharing state instances.",
        },
      },
    ],
    code: `import { useActionState, useEffect, useId, useOptimistic, useRef, useState } from "react";
import { useFormStatus } from "react-dom";

type Comment = { id: string; body: string; pending?: boolean };
type ActionState = { error: string | null };

function useDebouncedValue<T>(value: T, delay = 250): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "جارٍ النشر..." : "نشر التعليق"}
    </button>
  );
}

export function CommentThread() {
  const inputId = useId();
  const searchId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 200);

  const [comments, setComments] = useState<Comment[]>([
    { id: "c-1", body: "استخدام useOptimistic يجعل الواجهة فورية!" },
    { id: "c-2", body: "تجنّب useEffect للحالة المشتقّة." },
  ]);

  const [optimisticList, addOptimistic] = useOptimistic(
    comments,
    (current: Comment[], body: string) => [
      { id: \`tmp-\${Date.now()}\`, body, pending: true },
      ...current,
    ],
  );

  const [state, formAction] = useActionState<ActionState, FormData>(
    async (_prev, formData) => {
      const body = String(formData.get("body") ?? "").trim();
      if (body.length < 3) {
        return { error: "اكتب تعليقًا من 3 أحرف على الأقل." };
      }
      addOptimistic(body);
      await new Promise((r) => setTimeout(r, 400));
      setComments((prev) => [{ id: crypto.randomUUID(), body }, ...prev]);
      inputRef.current?.focus();
      return { error: null };
    },
    { error: null },
  );

  const visible = debouncedQuery.trim()
    ? optimisticList.filter((c) =>
        c.body.toLowerCase().includes(debouncedQuery.trim().toLowerCase()),
      )
    : optimisticList;

  return (
    <section dir="rtl">
      <h2>التعليقات ({visible.length})</h2>

      <form action={formAction} noValidate>
        <label htmlFor={inputId}>تعليق جديد</label>
        <input
          ref={inputRef}
          id={inputId}
          name="body"
          type="text"
          aria-invalid={state.error ? true : undefined}
        />
        <SubmitButton />
        {state.error && <p role="alert">{state.error}</p>}
      </form>

      <div>
        <label htmlFor={searchId}>بحث</label>
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <ul>
        {visible.map((comment) => (
          <li key={comment.id} style={{ opacity: comment.pending ? 0.6 : 1 }}>
            {comment.body} {comment.pending ? "(جارٍ الحفظ...)" : ""}
          </li>
        ))}
      </ul>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "لماذا وُضعت `useEffect` داخل `useDebouncedValue` تحديدًا دون بقية المكوّن؟",
        questionEn:
          "Why is `useEffect` used inside `useDebouncedValue` and nowhere else in `CommentThread`?",
        optionsAr: [
          "لأنها تزامن مع مؤقّت خارجي (`setTimeout`) مع دالة تنظيف، بينما بقية الحالات مشتقّة أو مدارة بـActions",
          "لأن React تمنع أكثر من `useEffect` واحدة في المشروع",
          "لأن `useOptimistic` تستبدل `useState` بالكامل",
          "لتسريع `crypto.randomUUID()`",
        ],
        optionsEn: [
          "Because it synchronizes with an external timer (`setTimeout`) with cleanup; everything else is derived or Action-driven",
          "Because React forbids more than one `useEffect` per app",
          "Because `useOptimistic` replaces `useState` completely",
          "To speed up `crypto.randomUUID()`",
        ],
        answer: 0,
        explanationAr:
          "المؤقّتات والاشتراكات الخارجية هي الاستخدام المشروع الوحيد لـ`useEffect`؛ أما الحسابات والنماذج فلها أدوات أوضح.",
        explanationEn:
          "External timers and subscriptions are legitimate `useEffect` cases; derived values and forms belong in render and Actions.",
      },
      {
        questionAr:
          "ما الغرض من استخدام `useId()` لسمتَي `inputId` و`searchId`؟",
        questionEn:
          "What is the purpose of `useId()` for `inputId` and `searchId`?",
        optionsAr: [
          "إنشاء مفاتيح `key` لقوائم `.map()`",
          "توليد معرّفات فريدة ومتطابقة بين الخادم والمتصفح (SSR-safe) لربط `label` بالحقل",
          "تشفير نص التعليق قبل إرساله",
          "حفظ قيمة البحث في `localStorage`",
        ],
        optionsEn: [
          "Generating `key` props for `.map()` lists",
          "Generating unique, SSR-safe IDs to associate `<label htmlFor>` with inputs",
          "Encrypting comment text before submit",
          "Saving search queries to `localStorage`",
        ],
        answer: 1,
        explanationAr:
          "يضمن `useId()` عدم تصادم المعرّفات عند إعادة استخدام المكوّن وتطابقها أثناء Hydration.",
        explanationEn:
          "`useId()` guarantees collision-free IDs that match across server rendering and client hydration.",
      },
      {
        questionAr:
          "لماذا استدعينا `inputRef.current?.focus()` بعد نجاح إرسال التعليق؟",
        questionEn:
          "Why call `inputRef.current?.focus()` after a comment submits successfully?",
        optionsAr: [
          "لتفعيل `useFormStatus`",
          "لإعادة رسم القائمة",
          "لإعادة تركيز لوحة المفاتيح فورًا لتحسين الإتاحة وتجربة الاستخدام",
          "لمنع `useDebouncedValue` من العمل",
        ],
        optionsEn: [
          "To trigger `useFormStatus`",
          "To force a list re-render",
          "To restore keyboard focus immediately for smoother accessibility/UX",
          "To disable `useDebouncedValue`",
        ],
        answer: 2,
        explanationAr:
          "إدارة التركيز عبر `ref` هي إحدى أبرز حالات الاستخدام الصحيحة للتعامل المباشر مع DOM في React.",
        explanationEn:
          "Managing imperative focus via a ref is one of the canonical valid uses of DOM refs in React.",
      },
      {
        questionAr:
          "ماذا سيحدث إذا استخدمنا `visible` داخل `useState` بدل حسابها من `optimisticList` و`debouncedQuery`؟",
        questionEn:
          "What would go wrong if `visible` were stored in its own `useState` instead of derived during render?",
        optionsAr: [
          "سيُحذف `useId` تلقائيًا",
          "لن يعمل `useFormStatus`",
          "سيتعطل التصفح الخاص",
          "سنحتاج لمزامنتها يدويًا بعد كل إضافة أو بحث ما يولّد أخطاء تباين",
        ],
        optionsEn: [
          "`useId` would be removed automatically",
          "`useFormStatus` would stop working",
          "Private browsing would crash",
          "We would need manual sync logic on every add/search, inviting stale-state bugs",
        ],
        answer: 3,
        explanationAr:
          "حساب `visible` أثناء الرسم يضمن تطابق القائمة المعروضة دائمًا مع التعليقات واستعلام البحث.",
        explanationEn:
          "Deriving `visible` during render guarantees it is always synchronized with `optimisticList` and `debouncedQuery`.",
      },
    ],
  },
];
