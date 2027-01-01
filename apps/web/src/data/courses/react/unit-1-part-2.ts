import type { CourseLesson } from "@/data/course-types";

export const reactUnit1Part2: CourseLesson[] = [
  {
    slug: "events-and-interactivity",
    titleAr:
      "الأحداث والتفاعل في React: `SyntheticEvent` والتفويض على الجذر ومعالجة الأحداث بإتاحة",
    titleEn:
      "Events and interactivity in React: `SyntheticEvent`, root delegation, and accessible handlers",
    summaryAr:
      "كيف يعمل نظام الأحداث في React 19 عبر `SyntheticEvent` والتفويض على عقدة الجذر (`createRoot`) منذ React 17+، الفرق الحاسم بين تمرير معالج الحدث واستدعائه (`onClick={fn}` مقابل `onClick={fn()}`)، انتشار الأحداث (`stopPropagation` و`preventDefault`)، تمرير المعاملات عبر دوال السهم المغلِّفة، اصطلاحات التسمية (`on*` و`handle*`)، وقواعد إتاحة الوصول (استخدام `<button>` بدلًا من `<div>` القابل للنقر ودعم لوحة المفاتيح).",
    summaryEn:
      "How React 19 handles events through `SyntheticEvent` and root-level event delegation (React 17+), passing handler functions vs. invoking them (`onClick={fn}` vs. `onClick={fn()}`), event propagation (`stopPropagation` and `preventDefault`), passing arguments via arrow wrappers, `on*` / `handle*` naming conventions, and accessibility rules (native `<button>` elements and keyboard support).",
    duration: "80 دقيقة",
    source: "https://react.dev/learn/responding-to-events",
    prerequisitesAr: [
      "أساسيات JSX والمكوّنات وتمرير `props` في React 19.",
      "أحداث DOM الأصلية في JavaScript وانتشار الأحداث (`bubbling` و`capturing`).",
    ],
    prerequisitesEn: [
      "JSX, function components, and passing props in React 19.",
      "Native DOM events in JavaScript and event propagation (bubbling and capturing).",
    ],
    objectivesAr: [
      "تفسير كيف يغلّف React الأحداث الأصلية في `SyntheticEvent` ويفوّضها إلى عقدة الجذر منذ React 17+.",
      "التمييز بين تمرير دالة معالج الحدث (`onClick={fn}`) واستدعائها الفوري أثناء العرض (`onClick={fn()}`) وتمرير المعاملات بأمان.",
      "التحكم في انتشار الحدث وإيقاف السلوك الافتراضي للمتصفح عبر `e.stopPropagation()` و`e.preventDefault()`.",
      "تطبيق اصطلاحات التسمية (`on*` / `handle*`) ومعايير الإتاحة باستخدام عناصر HTML الدلالية ودعم لوحة المفاتيح.",
    ],
    objectivesEn: [
      "Explain how React wraps native browser events in `SyntheticEvent` and delegates them to the root container (React 17+).",
      "Distinguish passing an event handler (`onClick={fn}`) from invoking it during render (`onClick={fn()}`), and pass arguments safely.",
      "Control event propagation and default browser actions using `e.stopPropagation()` and `e.preventDefault()`.",
      "Apply `on*` / `handle*` naming conventions and accessibility best practices using semantic elements and keyboard support.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "كيف يعمل نظام الأحداث في React: `SyntheticEvent` والتفويض على الجذر",
          en: "How React's event system works: `SyntheticEvent` and root delegation",
        },
        paragraphs: {
          ar: [
            "عندما تُرفق خاصية مثل `onClick` بعنصر JSX في React، لا يستدعي React عادةً `addEventListener` على كل عقدة DOM فردية. بدلًا من ذلك، ومنذ إصدار **React 17** (ومستمرًا في React 18 و19)، يعلّق React مستمعي الأحداث على **عقدة الجذر الخاصة بالتطبيق** (`rootNode` التي تمرّرها إلى `createRoot(rootNode)`) بدلًا من `document`، وهو نمط يُعرَف بـ**تفويض الأحداث على الجذر (`root-level event delegation`)**. هذا يسهّل دمج أكثر من نسخة React في صفحة واحدة ويجعل `e.stopPropagation()` متّسقًا مع مستمعي DOM الخارجيين.",
            "يستلم معالج الحدث كائن **`SyntheticEvent`** (في TypeScript يُكتب مثل `React.MouseEvent<HTMLButtonElement>` أو `React.ChangeEvent<HTMLInputElement>`). يوفّر هذا الكائن واجهة موحّدة عبر المتصفحات تطابق معيار W3C وتضم خصائص مألوفة مثل `target` و`currentTarget` و`preventDefault()` و`stopPropagation()`، مع إمكانية الوصول إلى الحدث الأصلي عند الحاجة عبر `e.nativeEvent`. وملاحظة مهمة في React 17+: لم يعد React يجمع كائنات `SyntheticEvent` لإعادة استخدامها (**event pooling removed**)، لذا لم تعُد بحاجة إلى `e.persist()`.",
          ],
          en: [
            "When you attach a prop like `onClick` to a JSX element, React generally does **not** call `addEventListener` on each individual DOM node. Instead, starting in **React 17** (and continuing in React 18 and 19), React attaches event listeners to the **root DOM container** passed to `createRoot(rootNode)` rather than to `document`. This **root-level event delegation** reduces listener overhead, prevents collisions when multiple React trees coexist on one page, and ensures `e.stopPropagation()` behaves predictably alongside non-React DOM code.",
            "Your handler receives a **`SyntheticEvent`** wrapper (typed in TypeScript as e.g. `React.MouseEvent<HTMLButtonElement>` or `React.ChangeEvent<HTMLInputElement>`). It offers a consistent cross-browser W3C-compatible interface with familiar fields like `target`, `currentTarget`, `preventDefault()`, and `stopPropagation()`, and exposes the underlying browser event via `e.nativeEvent`. Also, React 17+ removed **event pooling**, so you no longer need `e.persist()` to read event properties asynchronously.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين أحداث DOM الأصلية ونظام أحداث React",
            en: "Quick comparison: native DOM events vs. React events",
          },
          headers: {
            ar: ["الجانب", "DOM الأصلي", "React 17–19"],
            en: ["Aspect", "Native DOM", "React 17–19"],
          },
          rows: [
            {
              cellsAr: [
                "مكان تعليق المستمع",
                "مباشرةً على العنصر المستهدف",
                "تفويض على عقدة الجذر `createRoot`",
              ],
              cellsEn: [
                "Where listener attaches",
                "Directly on the target element",
                "Delegated on the `createRoot` container",
              ],
            },
            {
              cellsAr: [
                "تسمية الحدث",
                "أحرف صغيرة مثل `onclick`",
                "`camelCase` مثل `onClick` و`onChange`",
              ],
              cellsEn: [
                "Event prop naming",
                "Lowercase like `onclick`",
                "`camelCase` like `onClick`, `onChange`",
              ],
            },
            {
              cellsAr: [
                "إيقاف السلوك الافتراضي",
                "`e.preventDefault()` أو `return false`",
                "`e.preventDefault()` صراحةً فقط",
              ],
              cellsEn: [
                "Preventing default",
                "`e.preventDefault()` or `return false`",
                "Explicit `e.preventDefault()` only",
              ],
            },
            {
              cellsAr: [
                "نوع الكائن المُمرَّر",
                "`Event` / `MouseEvent`",
                "`SyntheticEvent` (والأصل في `e.nativeEvent`)",
              ],
              cellsEn: [
                "Event object",
                "`Event` / `MouseEvent`",
                "`SyntheticEvent` (native in `e.nativeEvent`)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تمرير المعالج مقابل استدعائه وتمرير المعاملات",
          en: "Passing a handler vs. invoking it, and passing arguments",
        },
        paragraphs: {
          ar: [
            "أكثر خطأ شيوعًا لدى المبتدئين في React هو كتابة أقواس الاستدعاء داخل JSX: `onClick={handleClick()}` بدلًا من `onClick={handleClick}`. لأن التعبيرات بين القوسين المعقوفين `{}` تُنفَّذ **أثناء العرض (`render`)**، فإن إضافة `()` تُشغّل الدالة فورًا في كل إعادة عرض قبل أن يلمس المستخدم الزر، ثم تمرّر **قيمة الإرجاع** (غالبًا `undefined`) إلى `onClick`!",
            "إذا احتجت لتمرير معامل إضافي إلى المعالج — مثل معرّف العنصر أو نص الرسالة — لفّ الاستدعاء داخل **دالة سهمية (`arrow wrapper`)**: `onClick={() => onSelect(item.id)}`. هنا يظل التعبير المُمرَّر إلى `onClick` **مرجع دالة** لا يُستدعى إلا عند النقر الفعلي. وإذا احتجت كائن الحدث أيضًا، استقبله كمعامل: `onClick={(e) => handleDelete(item.id, e)}`.",
          ],
          en: [
            "The most common React event mistake is adding call parentheses inside JSX: `onClick={handleClick()}` instead of `onClick={handleClick}`. Because JSX expressions inside `{}` evaluate **during render**, adding `()` invokes the handler immediately on every render before the user clicks anything, and passes its **return value** (usually `undefined`) as the `onClick` prop.",
            "When you need to pass custom arguments—such as an item ID or message—wrap the call in an **arrow function**: `onClick={() => onSelect(item.id)}`. React now receives a **function reference** and runs it only when the click occurs. If you also need the event object, accept it as a parameter: `onClick={(e) => handleDelete(item.id, e)}`.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `type ActionRowProps = {
  lessonId: string;
  onOpen: (id: string) => void;
};

export function ActionRow({ lessonId, onOpen }: ActionRowProps) {
  function handlePreviewClick() {
    onOpen(lessonId);
  }

  return (
    <div className="flex gap-2">
      {/* ✅ مرّر مرجع الدالة */}
      <button type="button" onClick={handlePreviewClick}>
        معاينة / Preview
      </button>

      {/* ✅ غلّف بدالة سهمية لتمرير الوسائط */}
      <button type="button" onClick={() => onOpen(lessonId)}>
        فتح الدرس / Open lesson
      </button>

      {/* ❌ Bug: invokes immediately during render!
      <button type="button" onClick={onOpen(lessonId)}>خطأ</button> */}
    </div>
  );
}`,
          expectedOutput: "[يظهر] [معاينة / Preview] [فتح الدرس / Open lesson]\nلا يُستدعى onOpen عند العرض؛ فقط عند النقر",
          explanation: {
            ar: "المعالجات يجب أن تُمرَّر كدوال، لا أن تُستدعى أثناء العرض. الدالة السهمية تؤجّل التنفيذ إلى لحظة وقوع الحدث.",
            en: "Handlers must be passed as functions, never invoked during render. The arrow wrapper defers execution until the event fires.",
          },
        },
      },
      {
        title: {
          ar: "انتشار الأحداث: `e.stopPropagation()` و`e.preventDefault()`",
          en: "Event propagation: `e.stopPropagation()` and `e.preventDefault()`",
        },
        paragraphs: {
          ar: [
            'في React تنتشر (تتصاعد / **bubble**) معظم الأحداث للأعلى في شجرة JSX من العنصر المستهدف نحو آبائه. فإذا كان هناك `<button>` داخل `<div className="toolbar">` ولكل منهما `onClick`، فإن النقر على الزر يشغّل معالج الزر أولًا ثم يصعد لتشغيل معالج شريط الأدوات. لإيقاف هذا الصعود داخل معالج الابن نستدعي **`e.stopPropagation()`**. (ملاحظة: الحدث **`onScroll`** استثناء شهير لا ينتشر للأعلى في React.)',
            "أما **`e.preventDefault()`** فله وظيفة مختلفة تمامًا: لا يمنع الحدث من الانتشار إلى الآباء، بل يمنع **السلوك الافتراضي للمتصفح** المرتبط بالعنصر، مثل إعادة تحميل الصفحة عند إرسال `<form>` عبر `onSubmit`، أو انتقال `<a href>` إلى صفحة جديدة. تذكّر أن هاتين الدالتين مستقلّتان ويمكن استدعاؤهما معًا عند الحاجة.",
          ],
          en: [
            "In React, almost all events **bubble** up the JSX tree from the target element to its ancestors. If a `<button>` sits inside a `<div className=\"toolbar\">` and both define `onClick`, clicking the button fires the button's handler first and then the toolbar's handler. Call **`e.stopPropagation()`** in the child handler to stop that upward propagation. (Note: **`onScroll`** is a well-known exception that does not bubble in React.)",
            "**`e.preventDefault()`** serves a completely different purpose: it does not stop propagation, it cancels the **browser's default action** for that event—such as reloading the page on `<form>` submission (`onSubmit`) or navigating away on an `<a href>` click. The two methods are independent and can be called together when needed.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useState, type FormEvent, type MouseEvent } from "react";

export function QuickSearchBar({
  onSelectCard,
  onSearch,
}: {
  onSelectCard: () => void;
  onSearch: (query: string) => void;
}) {
  const [query, setQuery] = useState("");

  function handleClear(e: MouseEvent<HTMLButtonElement>) {
    // منع تفعيل نقرة البطاقة الأب
    e.stopPropagation();
    setQuery("");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    // منع إعادة تحميل الصفحة كاملة عند إرسال النموذج
    e.preventDefault();
    onSearch(query.trim());
  }

  return (
    <form onSubmit={handleSubmit} onClick={onSelectCard}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحث..."
      />
      <button type="button" onClick={handleClear}>
        مسح / Clear
      </button>
      <button type="submit">بحث / Search</button>
    </form>
  );
}`,
          expectedOutput: "[يظهر] حقل «ابحث...» [مسح / Clear] [بحث / Search]\nمسح ← يُفرَّغ الحقل دون تفعيل نقرة الأب\nبحث ← onSearch(النص المشذّب) دون إعادة تحميل",
          explanation: {
            ar: "`e.stopPropagation()` تمنع نقرة زر «مسح» من الوصول إلى `onClick` الخاص بالنموذج الأب، بينما `e.preventDefault()` تمنع إعادة تحميل الصفحة عند الإرسال.",
            en: "`e.stopPropagation()` prevents the Clear button click from reaching the parent form's `onClick`, while `e.preventDefault()` stops the browser from reloading the page on submit.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "مرحلة الالتقاط (`Capture`) في React",
            en: "Capture phase handlers in React",
          },
          body: {
            ar: "في حالات نادرة تحتاج لالتقاط الحدث قبل نزوله إلى الأبناء (مثل التحليلات أو أدوات التتبع). أضف `Capture` إلى اسم الحدث مثل `onClickCapture={handleCapture}` لتسجيل المعالج في مرحلة الالتقاط.",
            en: "In rare cases (such as analytics or global guards) where you must intercept an event on its way down, append `Capture` to the prop name—e.g. `onClickCapture={handleCapture}`.",
          },
        },
      },
      {
        title: {
          ar: "اصطلاحات التسمية (`on*` / `handle*`) وإتاحة الوصول (`Accessibility`)",
          en: "Naming conventions (`on*` / `handle*`) and accessibility",
        },
        paragraphs: {
          ar: [
            "يوصي توثيق `react.dev` باصطلاح تسمية واضح يميّز بين **الواجهة العامة للمكوّن** و**التنفيذ الداخلي**: سمِّ الخصائص (`props`) التي تستقبل معالجات أحداث بالبادئة **`on`** متبوعةً بحرف كبير مثل `onSelect` أو `onClose` أو `onSubmitNote`، وسمِّ الدوال الداخلية التي تعالج الحدث داخل المكوّن بالبادئة **`handle`** مثل `handleClick` أو `handleSelect` أو `handleKeyDown`. هذا يسهّل قراءة الشيفرة ويسمح للمكوّن الأب بتسمية المعالج وفق **معنى الإجراء في النطاق** لا وفق تفاصيل الزر الداخلية.",
            'أخيرًا، **الإتاحة (`Accessibility`) ليست خيارًا إضافيًا**: استخدم دائمًا عنصر **`<button type="button">`** (أو `type="submit"` داخل النماذج) للأفعال، وعنصر **`<a>`** للتنقل، وتجنّب تمامًا كتابة `<div onClick={...}>`. عنصر `<button>` الأصلي يمنحك مجانًا: التركيز بلوحة المفاتيح (`Tab`)، التفعيل عبر مفتاحَي `Enter` و`Space`، إعلان الدور لقارئات الشاشة (`role="button"`)، وحالة التعطيل عبر `disabled`. وإذا لم يبقَ أمامك خيار سوى عنصر غير تفاعلي، فيجب حينها إضافة `role` و`tabIndex={0}` ومعالج `onKeyDown` يطابق `Enter` و`Space` — لكن `<button>` هو الحل الصحيح دائمًا.',
          ],
          en: [
            "The official `react.dev` convention separates a component's **public event API** from its **internal handler**: name event handler props with **`on`** followed by a capital letter (e.g. `onSelect`, `onClose`, `onSaveNote`), and name internal handler functions with **`handle`** (e.g. `handleClick`, `handleKeyDown`, `handleSave`). This keeps JSX declarative and lets parent components express domain intent rather than low-level button mechanics.",
            'Finally, **accessibility is non-negotiable**: always use a native **`<button type="button">`** (or `type="submit"` inside forms) for actions and **`<a>`** for navigation—never a clickable `<div onClick={...}>`. A native `<button>` gives you keyboard focus (`Tab`), activation with `Enter` and `Space`, proper screen-reader semantics, and built-in `disabled` behavior for free. Only if a custom widget truly cannot use a button must you add `role`, `tabIndex={0}`, and an `onKeyDown` handler for `Enter`/`Space`.',
          ],
        },
        code: {
          language: "TSX",
          snippet: `type ToolbarButtonProps = {
  label: string;
  onActivate: () => void; // الخاصية العامة تستخدم on*
  disabled?: boolean;
};

export function ToolbarButton({
  label,
  onActivate,
  disabled = false,
}: ToolbarButtonProps) {
  function handleClick() {
    // المعالج الداخلي يستخدم handle*
    onActivate();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className="rounded px-3 py-1.5"
    >
      {label}
    </button>
  );
}`,
          expectedOutput: "[يظهر] زر بنص label؛ عند disabled يكون معطّلًا\nالنقر ← onActivate() مرة واحدة",
          explanation: {
            ar: 'لاحظ الفصل الواضح بين الخاصية `onActivate` والمعالج الداخلي `handleClick`، واستخدام `<button type="button">` لمنع الإرسال العرضي داخل النماذج وضمان دعم لوحة المفاتيح.',
            en: 'Notice the clean `onActivate` / `handleClick` split and the explicit `type="button"` so the button never accidentally submits a surrounding form while preserving full keyboard accessibility.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: 'نسيان `type="button"` داخل `<form>`',
          en: 'Omitting `type="button"` inside a `<form>`',
        },
        body: {
          ar: 'القيمة الافتراضية لسمة `type` في عنصر `<button>` هي `submit`. أي زر مساعد مثل «إلغاء» أو «مسح» داخل نموذج بدون `type="button"` سيُرسل النموذج عند النقر عليه.',
          en: 'A `<button>` defaults to `type="submit"`. Any secondary button (like Cancel or Clear) inside a `<form>` without `type="button"` will unexpectedly submit the form.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `<div onClick>` بدلًا من `<button>`",
          en: "Using `<div onClick>` instead of `<button>`",
        },
        body: {
          ar: "الـ`<div>` القابل للنقر غير قابل للتركيز بـ`Tab`، ولا يتفاعل مع `Enter`/`Space`، ولا يُعلَن كزر لقارئات الشاشة. استخدم `<button>` الأصلي دائمًا للأفعال.",
          en: "A clickable `<div>` cannot be focused via `Tab`, ignores `Enter`/`Space`, and is invisible as a control to screen readers. Always use a native `<button>` for actions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الخلط بين `stopPropagation` و`preventDefault`",
          en: "Confusing `stopPropagation` with `preventDefault`",
        },
        body: {
          ar: "`stopPropagation()` توقف صعود الحدث للعناصر الأب ولا تمنع إعادة تحميل النموذج؛ بينما `preventDefault()` توقف السلوك الافتراضي للمتصفح ولا تمنع صعود الحدث.",
          en: "`stopPropagation()` stops bubbling to parent handlers but will not stop a form reload; `preventDefault()` cancels the browser default but still lets the event bubble.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بطاقة درس قابلة للنقر مع زر مفضلة مستقل",
          en: "Exercise 1: Clickable lesson card with an isolated bookmark button",
        },
        prompt: {
          ar: "ابنِ مكوّن `LessonActionCard` يعرض عنوان درس وزر «فتح الدرس» وزر «حفظ في المفضلة» داخل حاوية تستمع إلى `onSelect(id)`. يجب ألا يؤدي النقر على زر المفضلة إلى فتح الدرس.",
          en: "Build a `LessonActionCard` displaying a lesson title, an Open button, and a Bookmark toggle button inside a container with an action. Clicking Bookmark must not trigger `onSelect(id)`.",
        },
        requirements: {
          ar: [
            'استخدم `<button type="button">` لكل فعل تفاعلي (لا `<div onClick>`).',
            "استدعِ `e.stopPropagation()` داخل معالج زر المفضلة.",
            "اتبع اصطلاح التسمية `on*` للخصائص و`handle*` للمعالجات الداخلية.",
          ],
          en: [
            'Use `<button type="button">` for every interactive control (no `<div onClick>`).',
            "Call `e.stopPropagation()` inside the bookmark handler.",
            "Follow the `on*` prop and `handle*` internal handler naming convention.",
          ],
        },
        hint: {
          ar: "اربط `onToggleBookmark` بـ`handleBookmarkClick(e: MouseEvent<HTMLButtonElement>)` واستدعِ `e.stopPropagation()` قبل `onToggleBookmark(id)`.",
          en: "Wire `onToggleBookmark` through `handleBookmarkClick(e: MouseEvent<HTMLButtonElement>)` and call `e.stopPropagation()` before `onToggleBookmark(id)`.",
        },
        solution: {
          language: "TSX",
          code: `import type { MouseEvent } from "react";

type LessonActionCardProps = {
  id: string;
  title: string;
  bookmarked: boolean;
  onSelect: (id: string) => void;
  onToggleBookmark: (id: string) => void;
};

export function LessonActionCard({
  id,
  title,
  bookmarked,
  onSelect,
  onToggleBookmark,
}: LessonActionCardProps) {
  function handleBookmarkClick(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    onToggleBookmark(id);
  }

  return (
    <article className="flex items-center justify-between gap-3 rounded border p-4">
      <button type="button" onClick={() => onSelect(id)}>
        {title}
      </button>
      <button
        type="button"
        aria-pressed={bookmarked}
        onClick={handleBookmarkClick}
      >
        {bookmarked ? "تم الحفظ" : "حفظ"}
      </button>
    </article>
  );
}`,
          explanation: {
            ar: 'كل فعل ممثَّل بـ`<button type="button">` حقيقي مع `aria-pressed` لزر التبديل، و`e.stopPropagation()` تضمن عزل نقرة المفضلة حتى لو أُضيف معالج على الحاوية.',
            en: 'Both actions are native `<button type="button">` controls (with `aria-pressed` for toggle state), and `e.stopPropagation()` keeps the bookmark click isolated even if the outer container attaches a click handler.',
          },
        },
      },
    ],
    takeawaysAr: [
      "منذ React 17 يفوّض React الأحداث إلى عقدة الجذر (`createRoot`) ويمرّر كائن `SyntheticEvent` بدون تجميع (`event pooling`).",
      "مرّر الدالة `onClick={handleClick}` ولا تستدعِها `onClick={handleClick()}`؛ ولفّ الاستدعاء بدالة سهمية عند تمرير معاملات.",
      "`e.stopPropagation()` توقف صعود الحدث، بينما `e.preventDefault()` توقف السلوك الافتراضي للمتصفح.",
      "سمِّ خصائص الأحداث بـ`on*` والمعالجات الداخلية بـ`handle*` لفصل الواجهة العامة عن التنفيذ.",
      'استخدم `<button type="button">` الأصلي للأفعال و`<a>` للتنقل لضمان دعم لوحة المفاتيح وقارئات الشاشة تلقائيًا.',
    ],
    takeawaysEn: [
      "Since React 17, React delegates events on the `createRoot` container and passes a non-pooled `SyntheticEvent`.",
      "Pass function references (`onClick={handleClick}`), never calls (`onClick={handleClick()}`); use arrow wrappers to pass arguments.",
      "`e.stopPropagation()` stops bubbling; `e.preventDefault()` cancels the browser's default action.",
      "Use `on*` for event handler props and `handle*` for internal handler functions.",
      'Prefer native `<button type="button">` for actions and `<a>` for links to get keyboard and screen-reader support by default.',
    ],
    glossary: [
      {
        term: "SyntheticEvent",
        definition: {
          ar: "غلاف يوفّره React حول الحدث الأصلي للمتصفح ليضمن واجهة وسلوكًا متّسقين عبر المتصفحات.",
          en: "React's cross-browser wrapper around a native browser event providing a consistent W3C-like API.",
        },
      },
      {
        term: "Event delegation",
        definition: {
          ar: "نمط يعلّق مستمعًا واحدًا على عنصر جذر (`createRoot`) بدلًا من تعليق مستمع منفصل على كل عنصر DOM.",
          en: "A pattern that attaches listeners to the root container (`createRoot`) rather than each individual DOM node.",
        },
      },
      {
        term: "Event bubbling",
        definition: {
          ar: "انتشار الحدث صعودًا من العنصر المستهدف عبر آبائه في شجرة المكونات/DOM (وتوقفه `stopPropagation`).",
          en: "The upward propagation of an event from the target element through its ancestors (stopped by `stopPropagation`).",
        },
      },
      {
        term: "preventDefault()",
        definition: {
          ar: "دالة تلغي السلوك الافتراضي للمتصفح مثل إعادة تحميل الصفحة عند إرسال `<form>` دون إيقاف انتشار الحدث.",
          en: "A method that cancels the browser's default action (e.g., form submission reload) without stopping event bubbling.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useState, type FormEvent, type MouseEvent } from "react";

type CommentBoxProps = {
  lessonTitle: string;
  onPublish: (text: string) => void;
};

export function CommentBox({ lessonTitle, onPublish }: CommentBoxProps) {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // احتفظ بحالة SPA بدل إعادة تحميل صفحة
    const trimmed = draft.trim();
    if (!trimmed) {
      setStatus("اكتب تعليقًا أولًا / Write a comment first.");
      return;
    }
    onPublish(trimmed);
    setDraft("");
    setStatus("تم الإرسال / Published!");
  }

  function handleClear(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    setDraft("");
    setStatus("تم المسح / Cleared.");
  }

  return (
    <form onSubmit={handleSubmit} aria-label={lessonTitle}>
      <label htmlFor="comment-input">تعليقك / Your comment</label>
      <input
        id="comment-input"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <div className="flex gap-2">
        <button type="submit">نشر / Publish</button>
        <button type="button" onClick={handleClear}>
          مسح / Clear
        </button>
      </div>
      {status && <p role="status">{status}</p>}
    </form>
  );
}`,
    quiz: [
      {
        questionAr:
          "ماذا يحدث عندما تكتب `<button onClick={saveItem()}>حفظ</button>` في JSX؟",
        questionEn:
          "What happens when you write `<button onClick={saveItem()}>Save</button>` in JSX?",
        optionsAr: [
          "لا تُستدعى `saveItem` إلا عند نقر المستخدم على الزر.",
          "تُستدعى `saveItem` فورًا أثناء كل عملية عرض (`render`)، وتُمرَّر قيمة إرجاعها إلى `onClick`.",
          "يمنع React تنفيذ الدالة تلقائيًا ويحذّر فقط في الإنتاج.",
          "تحوّل `onClick` الدالة تلقائيًا إلى `onClickCapture`.",
        ],
        optionsEn: [
          "`saveItem` runs only when the user clicks the button.",
          "`saveItem` runs immediately during every render, and its return value is passed to `onClick`.",
          "React automatically blocks the call and only warns in production.",
          "`onClick` converts the function into `onClickCapture` automatically.",
        ],
        answer: 1,
        explanationAr:
          "الأقواس `()` تنفّذ الدالة مباشرةً أثناء تقييم JSX في مرحلة العرض. الصحيح تمرير المرجع `onClick={saveItem}` أو دالة سهمية `onClick={() => saveItem()}`.",
        explanationEn:
          "Parentheses `()` invoke the function while JSX evaluates during render. Pass the reference `onClick={saveItem}` or wrap it in `onClick={() => saveItem()}`.",
      },
      {
        questionAr:
          "أين يعلّق React مستمعي الأحداث منذ إصدار React 17 (وفي React 19)؟",
        questionEn:
          "Where does React attach event listeners since React 17 (and in React 19)?",
        optionsAr: [
          "على كائن `window` مباشرةً.",
          "على كل عنصر HTML فردي يحمل `onClick`.",
          "على `document.body` فقط للأحداث المتزامنة.",
          "على عقدة الجذر المُمرَّرة إلى `createRoot(rootNode)` عبر تفويض الأحداث.",
        ],
        optionsEn: [
          "Directly on `window`.",
          "On every individual HTML element with an `onClick` prop.",
          "On `document.body` only for synchronous events.",
          "On the root container passed to `createRoot(rootNode)` via event delegation.",
        ],
        answer: 3,
        explanationAr:
          "منذ React 17 يفوّض React الأحداث على عقدة الجذر `createRoot` بدلًا من `document` لتجنّب تعارض النسخ المتعددة وتحسين التوافق مع `stopPropagation`.",
        explanationEn:
          "Since React 17, React delegates events on the `createRoot` container instead of `document` to avoid multi-root conflicts and keep `stopPropagation` consistent.",
      },
      {
        questionAr:
          'لماذا يجب تفضيل `<button type="button">` على `<div onClick={...}>`؟',
        questionEn:
          'Why should you prefer `<button type="button">` over `<div onClick={...}>`?',
        optionsAr: [
          "لأن `<button>` يوفّر دعم لوحة المفاتيح (`Tab`/`Enter`/`Space`) ودورًا دلاليًا لقارئات الشاشة ومنع إرسال النموذج عرضيًا.",
          "لأن `<div>` لا يدعم الخاصية `onClick` في React 19.",
          "لأن `<button>` يمنع انتشار الحدث للأعلى تلقائيًا.",
          "لأن `<div onClick>` لا يقبل `className`.",
        ],
        optionsEn: [
          "Because `<button>` provides keyboard access (`Tab`/`Enter`/`Space`), screen-reader semantics, and prevents accidental form submission.",
          "Because `<div>` does not support `onClick` in React 19.",
          "Because `<button>` stops event bubbling automatically.",
          "Because `<div onClick>` cannot accept `className`.",
        ],
        answer: 0,
        explanationAr:
          'العنصر الدلالي `<button type="button">` يمنحك التركيز والتفعيل بلوحة المفاتيح والتوافق مع التقنيات المساعدة مجانًا، و`type="button"` يمنعه من إرسال النماذج بالخطأ. أما onClick على div فيعمل بالفأرة، لكنه يقصي لوحة المفاتيح وقارئ الشاشة.',
        explanationEn:
          'A native `<button type="button">` gives you focusability, keyboard activation, and screen-reader semantics out of the box, while `type="button"` prevents unintended form submits. onClick on a div works with a mouse but excludes keyboard and screen-reader users.',
      },
      {
        questionAr:
          "ما الفرق الصحيح بين `e.stopPropagation()` و`e.preventDefault()`؟",
        questionEn:
          "What is the exact difference between `e.stopPropagation()` and `e.preventDefault()`?",
        optionsAr: [
          "كلاهما يمنع إعادة تحميل الصفحة عند إرسال `<form>`.",
          "`e.preventDefault()` توقف صعود الحدث للآباء بينما `e.stopPropagation()` تلغي السلوك الافتراضي.",
          "`e.stopPropagation()` توقف صعود الحدث إلى العناصر الأب، بينما `e.preventDefault()` تلغي السلوك الافتراضي للمتصفح.",
          "`e.stopPropagation()` تعمل فقط مع أحداث لوحة المفاتيح.",
        ],
        optionsEn: [
          "Both prevent page reloads on `<form>` submission.",
          "`e.preventDefault()` stops bubbling while `e.stopPropagation()` cancels default behavior.",
          "`e.stopPropagation()` stops the event from bubbling to parent handlers, whereas `e.preventDefault()` cancels the browser's default action.",
          "`e.stopPropagation()` only works on keyboard events.",
        ],
        answer: 2,
        explanationAr:
          "الدالتان مستقلّتان: الأولى تتحكم في مسار انتشار الحدث داخل شجرة المكوّنات، والثانية تمنع تصرّف المتصفح الافتراضي مثل إرسال نموذج أو فتح رابط.",
        explanationEn:
          "The two methods are independent: `stopPropagation()` controls bubbling up the component tree, while `preventDefault()` cancels the browser's built-in action.",
      },
    ],
  },
  {
    slug: "use-state-and-immutability",
    titleAr:
      "الحالة (`useState`) والثبات (`Immutability`): لقطات العرض والتجميع التلقائي والتحديثات النقية",
    titleEn:
      "State (`useState`) and immutability: render snapshots, automatic batching, and pure updates",
    summaryAr:
      "فهم الحالة كلقطة (`snapshot`) لكل عملية عرض ولماذا تطبع `console.log` بعد `setState` القيمة السابقة، التجميع التلقائي (`Automatic Batching`) في React 18/19 داخل الأحداث و`setTimeout` والوعود، دوال التحديث (`setCount(c => c + 1)`)، التحديث غير المتبدّل للكائنات والمصفوفات (`spread` و`map` و`filter` و`toSorted`)، تجنّب الحالة المكرّرة أو المشتقّة (`derived state`) وحسابها أثناء العرض، والمُهيّئ الكسول `useState(() => ...)`.",
    summaryEn: [
      "Understanding state as a snapshot per render (why logging after `setState` shows the previous value), automatic batching in React 18/19 across events, timeouts, and promises, updater functions (`setCount(c => c + 1)`), immutable object and array updates (spread, `map`, `filter`, `toSorted`), avoiding redundant/derived state by computing during render, and lazy initializers `useState(() => ...)`.",
    ].join(" "),
    duration: "80 دقيقة",
    source: "https://react.dev/learn/state-as-a-snapshot",
    prerequisitesAr: [
      "أساسيات React 19: المكوّنات وJSX و`props` ومعالجة الأحداث.",
      "مصفوفات وكائنات JavaScript غير المتبدّلة (`spread` و`map` و`filter` و`toSorted`).",
    ],
    prerequisitesEn: [
      "React 19 basics: components, JSX, props, and event handling.",
      "JavaScript immutable array and object operations (spread, `map`, `filter`, `toSorted`).",
    ],
    objectivesAr: [
      "تفسير نموذج «الحالة كلقطة للعرض» وتوقّع القيمة التي تراها `console.log` داخل معالج الحدث بعد استدعاء `setState`.",
      "استخدام دوال التحديث (`c => c + 1`) وفهم التجميع التلقائي (`Automatic Batching`) في React 18/19.",
      "تحديث الكائنات والمصفوفات داخل الحالة بأسلوب غير متبدّل (`immutable`) باستخدام `spread` و`map` و`filter` و`toSorted`.",
      "إزالة الحالة المشتقّة الزائدة بحسابها أثناء العرض، واستخدام المُهيّئ الكسول `useState(() => ...)` للتهيئة المكلفة.",
    ],
    objectivesEn: [
      "Explain the state-as-a-snapshot model and predict why logging right after `setState` prints the previous value.",
      "Use updater functions (`c => c + 1`) and reason about automatic batching in React 18/19.",
      "Update objects and arrays immutably using spread syntax, `map`, `filter`, and `toSorted`.",
      "Eliminate redundant/derived state by computing values during render, and apply lazy initializers `useState(() => ...)` for expensive initial setup.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "الحالة كلقطة عرض (`State as a Snapshot`)",
          en: "State as a render snapshot",
        },
        paragraphs: {
          ar: [
            "لا يتغيّر متغيّر الحالة الذي يرجعه `useState` مثل متغيّر JavaScript عادي داخل نفس تنفيذ الدالة. **كل عملية عرض (`render`) تحصل على لقطتها الثابتة (`snapshot`)** من قيم الحالة، وتلتقط معالجات الأحداث المُنشَأة أثناء ذلك العرض تلك القيم نفسها عبر الإغلاقة (`closure`). لذلك عندما تستدعي `setCount(count + 1)`، فأنت لا تعدّل المتغيّر `count` الحالي، بل تطلب من React جدولة **عرض جديد** تكون فيه قيمة `count` مساوية لـ`count + 1`.",
            "لهذا السبب تحديدًا، إذا كتبت `console.log(count)` مباشرةً بعد `setCount(count + 1)` داخل نفس المعالج، فستطبع **القيمة القديمة** (مثل `0` بدلًا من `1`). حتى لو شغّلت `setTimeout` داخل ذلك المعالج، فإنه يظل يقرأ قيمة `count` التي التُقطت لحظة إنشاء المعالج في ذلك العرض!",
          ],
          en: [
            "A state variable returned by `useState` does **not** mutate like an ordinary JavaScript variable within the same execution. **Every render sees its own fixed snapshot** of state, and event handlers created during that render close over those exact values. Calling `setCount(count + 1)` never changes `count` in the already-running code—it schedules a **new render** where `count` will be `count + 1`.",
            "That is precisely why `console.log(count)` right after `setCount(count + 1)` prints the **previous value** (e.g. `0` instead of `1`). Even a `setTimeout` scheduled inside that handler still reads the snapshot of `count` from the render in which the handler was created.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useState } from "react";

export function SnapshotCounter() {
  const [count, setCount] = useState(0);

  function handleTripleBug() {
    // الاستدعاءات الثلاثة تقرأ count === 0 من لقطة العرض الحالية!
    setCount(count + 1); // يجدول 0 + 1 ← 1
    setCount(count + 1); // يجدول 0 + 1 ← 1
    setCount(count + 1); // يجدول 0 + 1 ← 1
    console.log("Inside handler, still:", count); // يطبع 0
  }

  return (
    <button type="button" onClick={handleTripleBug}>
      العدد / Count: {count}
    </button>
  );
}`,
          expectedOutput: "ابتداءً: العدد / Count: 0\nبعد نقرة: Inside handler, still: 0 ← ثم العدد / Count: 1 (لا 3)",
          explanation: {
            ar: "النتيجة بعد نقرة واحدة هي `1` وليس `3` لأن الاستدعاءات الثلاثة قرأت نفس اللقطة (`count = 0`).",
            en: "After one click, `count` becomes `1`, not `3`, because all three calls read the same snapshot (`count = 0`).",
          },
        },
      },
      {
        title: {
          ar: "التجميع التلقائي (`Automatic Batching`) ودوال التحديث (`c => c + 1`)",
          en: "Automatic batching and updater functions (`c => c + 1`)",
        },
        paragraphs: {
          ar: [
            "ينتظر React حتى تنتهي جميع الأسطر داخل معالج الحدث قبل أن يعيد عرض المكوّن، فيدمج عدة استدعاءات `setState` في **إعادة عرض واحدة** — وهذا يُعرَف بـ**التجميع (`Batching`)**. ومنذ **React 18 و19** أصبح التجميع **تلقائيًا في كل مكان (`Automatic Batching`)**: ليس فقط داخل معالجات أحداث React، بل أيضًا داخل `setTimeout`، و`Promises` (`.then` / `async-await`)، ومستمعي الأحداث الأصليين (`addEventListener`).",
            "وإذا أردت تحديث نفس قيمة الحالة **أكثر من مرة** قبل العرض التالي، مرّر **دالة تحديث نقية (`updater function`)** مثل `setCount(c => c + 1)` بدلًا من قيمة ثابتة `setCount(count + 1)`. يضع React دوال التحديث في طابور (`queue`)، وخلال العرض التالي يمرّر ناتج كل دالة كمدخل للدالة التالية. يجب أن تكون دالة التحديث نقية تمامًا (بدون آثار جانبية) لأن React Strict Mode قد يستدعيها مرتين في التطوير لاكتشاف الأخطاء.",
          ],
          en: [
            "React waits until all code in an event handler finishes before re-rendering, merging multiple state updates into a **single re-render**—a behavior called **batching**. Starting in **React 18 and 19**, **automatic batching** applies **everywhere**: not only inside React event handlers, but also inside `setTimeout`, Promises (`.then` / `async-await`), and native DOM event listeners.",
            "When you need to update the same state variable **multiple times** before the next render, pass a pure **updater function** like `setCount(c => c + 1)` instead of replacing it with `setCount(count + 1)`. React queues updater functions and feeds each function's return value into the next during the following render. Keep updater functions strictly pure—React Strict Mode may run them twice in development to surface accidental side effects.",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useState } from "react";

export function BatchedCounter() {
  const [count, setCount] = useState(0);
  const [lastAction, setLastAction] = useState("idle");

  function handleAddThree() {
    // دوال تحديث في الطابور: 0 ← 1 ← 2 ← 3
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setLastAction("sync +3");
    // تحدث إعادة عرض واحدة فقط!
  }

  function handleAsyncAdd() {
    setTimeout(() => {
      // React 18/19 يجمع التحديثين في إعادة عرض واحدة حتى داخل setTimeout!
      setCount((c) => c + 1);
      setLastAction("timeout +1");
    }, 300);
  }

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={handleAddThree}>+3</button>
      <button type="button" onClick={handleAsyncAdd}>+1 (async)</button>
      <span>
        {count} ({lastAction})
      </span>
    </div>
  );
}`,
          expectedOutput: "ابتداءً: 0 (idle)\nنقر +3 ← 3 (sync +3) بإعادة عرض واحدة\nنقر +1 (async) ← بعد 300ms: 4 (timeout +1)",
          explanation: {
            ar: "كلٌّ من `handleAddThree` و`handleAsyncAdd` يدمج تحديثَي `count` و`lastAction` في إعادة عرض واحدة بفضل التجميع التلقائي في React 18/19.",
            en: "Both `handleAddThree` and `handleAsyncAdd` commit `count` and `lastAction` in a single re-render thanks to React 18/19 automatic batching.",
          },
        },
      },
      {
        title: {
          ar: "التحديث غير المتبدّل للكائنات والمصفوفات (`Immutability`)",
          en: "Immutable updates for objects and arrays",
        },
        paragraphs: {
          ar: [
            'يعتمد React في اكتشاف تغيّر الحالة على المقارنة المرجعية (`Object.is`). إذا عدّلت خاصية داخل كائن مباشرةً (`user.name = "Ali"; setUser(user)`) أو استخدمت طرق مصفوفة تغيّرها في مكانها مثل **`push()` أو `pop()` أو `splice()` أو `sort()`**، يبقى المرجع نفسه فيتجاهل React التحديث أو تتسلّل أخطاء دقيقة إلى المقارنات والذاكرة المؤقتة.',
            'القاعدة الذهبية: **عامل كل كائن ومصفوفة في الحالة كقيمة للقراءة فقط (`read-only`)** وأنشئ مرجعًا جديدًا عند التحديث. للكائنات استخدم معامل النشر **`spread` (`{ ...user, name: "Ali" }`)**. وللمصفوفات استخدم الطرق غير المتبدّلة: **`[...items, newItem]`** للإضافة، **`filter()`** للحذف، **`map()`** لتعديل عنصر بعينه، و**`toSorted()`** (المدمجة حديثًا في ES2023) أو `[...items].sort(...)` للترتيب دون تعديل المصفوفة الأصلية.',
          ],
          en: [
            'React checks whether state changed using reference comparison (`Object.is`). If you mutate an object directly (`user.name = "Ali"; setUser(user)`) or call mutating array methods like **`push()`, `pop()`, `splice()`, or `sort()`**, the reference stays identical—so React may skip re-rendering and subtle bugs creep into rendering and memoization.',
            'The golden rule: **treat every object and array in state as read-only** and produce a fresh copy when updating. For objects, use **spread syntax (`{ ...user, name: "Ali" }`)**. For arrays, use non-mutating methods: **`[...items, newItem]`** to append, **`filter()`** to remove, **`map()`** to replace one item, and **`toSorted()`** (ES2023) or `[...items].sort(...)` to sort without mutating the original array.',
          ],
        },
        table: {
          title: {
            ar: "طرق المصفوفات: المتبدّلة (تجنّبها) مقابل غير المتبدّلة (استخدمها في React)",
            en: "Array methods: mutating (avoid) vs. immutable (prefer in React)",
          },
          headers: {
            ar: [
              "العملية",
              "متبدّلة (لا تستخدمها مع state)",
              "غير متبدّلة (آمنة في React)",
            ],
            en: ["Operation", "Mutating (avoid)", "Immutable (use in React)"],
          },
          rows: [
            {
              cellsAr: [
                "الإضافة",
                "`push()` / `unshift()`",
                "`[...arr, item]` / `[item, ...arr]`",
              ],
              cellsEn: [
                "Add item",
                "`push()` / `unshift()`",
                "`[...arr, item]` / `[item, ...arr]`",
              ],
            },
            {
              cellsAr: [
                "الحذف",
                "`pop()` / `shift()` / `splice()`",
                "`filter()` / `slice()`",
              ],
              cellsEn: [
                "Remove item",
                "`pop()` / `shift()` / `splice()`",
                "`filter()` / `slice()`",
              ],
            },
            {
              cellsAr: ["التعديل", "`arr[i] = next`", "`map()`"],
              cellsEn: ["Replace item", "`arr[i] = next`", "`map()`"],
            },
            {
              cellsAr: [
                "الترتيب",
                "`sort()` / `reverse()`",
                "`toSorted()` / `toReversed()` (أو نسخ بـ`[...]`)",
              ],
              cellsEn: [
                "Sort / reverse",
                "`sort()` / `reverse()`",
                "`toSorted()` / `toReversed()` (or copy with `[...]`)",
              ],
            },
          ],
        },
        code: {
          language: "TSX",
          snippet: `type Task = { id: number; title: string; done: boolean };

// إضافة
setTasks((prev) => [...prev, { id: Date.now(), title: "قراءة التوثيق", done: false }]);

// تبديل عنصر واحد (map + نشر كائن)
setTasks((prev) =>
  prev.map((task) =>
    task.id === targetId ? { ...task, done: !task.done } : task
  )
);

// حذف (filter)
setTasks((prev) => prev.filter((task) => task.id !== targetId));

// فرز بلا تعديل الأصل (toSorted في ES2023 أو [...prev].sort(...) للأقدم)
setTasks((prev) =>
  prev.toSorted((a, b) => a.title.localeCompare(b.title))
);`,
          expectedOutput: "إضافة ← مصفوفة جديدة بعنصر { title: \"قراءة التوثيق\", done: false }\nتبديل ← done تنعكس للعنصر المستهدف فقط\nحذف ← يختفي العنصر | فرز ← مرتبة أبجديًا بالعنوان",
          explanation: {
            ar: "كل عملية تُنتج مصفوفة جديدة (وكائنًا جديدًا للعنصر المتغيّر فقط)، مع إبقاء العناصر الأخرى كما هي دون أي تعديل مباشر.",
            en: "Each operation produces a new array (and a new object only for the changed item), leaving untouched items and prior state intact.",
          },
        },
      },
      {
        title: {
          ar: "تجنّب الحالة المشتقّة (`Derived State`) والمُهيّئ الكسول (`Lazy Initializer`)",
          en: "Avoiding redundant/derived state and using lazy initializers",
        },
        paragraphs: {
          ar: [
            "كلما قلّت المتغيّرات المخزَّنة في `useState`، قلّت فرص عدم التزامن بينها. **لا تخزّن أبدًا في الحالة قيمةً يمكن حسابها مباشرةً من `props` أو من حالة أخرى موجودة**. على سبيل المثال، إذا كان لديك `items` و`searchQuery`، فإن `filteredItems` و`completedCount` و`fullName` هي **قيم مشتقّة (`derived values`)** تُحسب كمتغيرات عادية أثناء العرض، وليس في `useState` منفصل يحتاج لمزامنة يدوية.",
            "أما إذا كانت القيمة الأولية للحالة مكلفة في حسابها (مثل قراءة `localStorage` وتحويلها بـ`JSON.parse` أو إنشاء قائمة ضخمة)، فمرّر **دالة مُهيّئ كسول (`lazy initializer`)** إلى `useState(() => readInitialSettings())` بدلًا من تمرير نتيجة الاستدعاء `useState(readInitialSettings())`. هكذا ينفّذ React الدالة **مرّة واحدة فقط** في العرض الأول ويتجاهلها في كل إعادة عرض لاحقة. (احذر: مرّر الدالة نفسها بدون `()`.)",
          ],
          en: [
            "The fewer state variables a component holds, the fewer ways they can drift out of sync. **Never duplicate in `useState` anything you can compute directly from existing props or state.** If you already have `items` and `searchQuery`, values like `filteredItems`, `completedCount`, or `fullName` are **derived values**—compute them as plain variables during render instead of syncing extra state.",
            "When computing the *initial* value of state is expensive (for example reading and `JSON.parse`-ing `localStorage`, or building a large lookup array), pass a **lazy initializer function**: `useState(() => readSavedItems())` rather than `useState(readSavedItems())`. React calls that initializer function **only on the initial render** and skips it on every subsequent re-render. (Make sure to pass the function without `()`.)",
          ],
        },
        code: {
          language: "TSX",
          snippet: `import { useState } from "react";

type Item = { id: number; name: string; completed: boolean };

function loadInitialItems(): Item[] {
  try {
    const raw = localStorage.getItem("sanad-checklist");
    return raw ? (JSON.parse(raw) as Item[]) : [];
  } catch {
    return [];
  }
}

export function ChecklistSummary() {
  // ✅ مهيئ كسول: يعمل في العرض الأول فقط
  const [items, setItems] = useState<Item[]>(() => loadInitialItems());
  const [query, setQuery] = useState("");

  // ✅ قيم مشتقة تُحسب أثناء العرض — بلا useState زائدة!
  const visibleItems = items.filter((item) =>
    item.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  const completedCount = items.filter((item) => item.completed).length;

  return (
    <section>
      <p>
        المكتملة / Completed: {completedCount} / {items.length}
      </p>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="تصفية..."
      />
      <ul>
        {visibleItems.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() =>
          setItems((prev) => [
            ...prev,
            { id: Date.now(), name: "مهمة جديدة", completed: false },
          ])
        }
      >
        إضافة / Add
      </button>
    </section>
  );
}`,
          expectedOutput: "المكتملة / Completed: <عدد> / <المجموع>\nحقل «تصفية...» + قائمة العناصر المطابقة + [إضافة / Add]",
          explanation: {
            ar: "`visibleItems` و`completedCount` تُحسبان مباشرةً أثناء العرض دون حالة مكرّرة، و`loadInitialItems` لا تُقرأ من `localStorage` إلا مرة واحدة عبر المُهيّئ الكسول.",
            en: "`visibleItems` and `completedCount` are computed during render with zero duplicate state, and `loadInitialItems` runs only once via the lazy initializer.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل الكائن أو المصفوفة مباشرةً قبل `setState`",
          en: "Mutating an object or array in place before `setState`",
        },
        body: {
          ar: "كتابة `items.push(x); setItems(items);` أو `items.sort(); setItems(items);` تحافظ على نفس المرجع فيتجاهل React إعادة العرض. أنشئ دائمًا مرجعًا جديدًا عبر `spread` أو `toSorted()`.",
          en: "Calling `items.push(x); setItems(items);` or `items.sort(); setItems(items);` keeps the same reference so React skips re-rendering. Always return a new reference.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استدعاء المُهيّئ المكلف مباشرةً داخل `useState(...)`",
          en: "Calling an expensive initializer directly inside `useState(...)`",
        },
        body: {
          ar: "كتابة `useState(createHeavyList())` تنفّذ الدالة في **كل** إعادة عرض رغم أن React يتجاهل قيمتها بعد المرة الأولى. اكتب `useState(() => createHeavyList())` أو `useState(createHeavyList)`.",
          en: "`useState(createHeavyList())` invokes the function on **every** re-render even though React ignores its return value after mount. Pass `useState(() => createHeavyList())` or `useState(createHeavyList)`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إنشاء `useState` لقيم مشتقّة",
          en: "Storing derived values in separate `useState`",
        },
        body: {
          ar: "تخزين `fullName` أو `totalPrice` أو `filteredItems` في حالة منفصلة يسبّب تعقيدًا وأخطاء تزامن. احسبها كمتغيّرات عادية أثناء العرض.",
          en: "Keeping `fullName`, `totalPrice`, or `filteredItems` in extra state causes drift and sync bugs. Derive them cleanly during render instead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مدير مهام غير متبدّل مع عدّاد مشتق",
          en: "Exercise 1: Immutable task toggle list with derived remaining count",
        },
        prompt: {
          ar: "أنشئ مكوّن `StudyTasks` يخزّن مصفوفة مهام `Task[]` في `useState` (بمُهيّئ كسول). أضف دالتين: `handleToggle(id)` باستخدام `map` و`spread`، و`handleSortByTitle()` باستخدام `toSorted()`، واعرض عدد المهام المتبقية كقيمة مشتقّة.",
          en: "Create a `StudyTasks` component storing `Task[]` in `useState` (with a lazy initializer). Add `handleToggle(id)` using `map` + spread, `handleSortByTitle()` using `toSorted()`, and render the remaining count as a derived value.",
        },
        requirements: {
          ar: [
            "لا تستخدم `push` أو `sort` أو تعديلًا مباشرًا لأي كائن.",
            "لا تنشئ `useState` منفصلًا لعدد المهام المتبقية.",
            "استخدم دالة تحديث `prev => ...` في كل `setTasks`.",
          ],
          en: [
            "Do not use `push`, `sort`, or direct object mutation.",
            "Do not create a separate `useState` for the remaining count.",
            "Use the updater form `prev => ...` in every `setTasks` call.",
          ],
        },
        hint: {
          ar: "للتبديل استخدم `prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))`، وللعدّ استخدم `tasks.filter((t) => !t.done).length`.",
          en: "Toggle with `prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))` and derive remaining with `tasks.filter((t) => !t.done).length`.",
        },
        solution: {
          language: "TSX",
          code: `import { useState } from "react";

type Task = { id: number; title: string; done: boolean };

const createSeedTasks = (): Task[] => [
  { id: 1, title: "مراجعة الأحداث", done: true },
  { id: 2, title: "تطبيق useState", done: false },
  { id: 3, title: "اختبار toSorted", done: false },
];

export function StudyTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => createSeedTasks());
  const remainingCount = tasks.filter((t) => !t.done).length;

  function handleToggle(id: number) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function handleSortByTitle() {
    setTasks((prev) =>
      prev.toSorted((a, b) => a.title.localeCompare(b.title))
    );
  }

  return (
    <section>
      <p>المتبقي / Remaining: {remainingCount}</p>
      <button type="button" onClick={handleSortByTitle}>
        ترتيب أبجدي / Sort A–Z
      </button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <button
              type="button"
              aria-pressed={task.done}
              onClick={() => handleToggle(task.id)}
            >
              {task.done ? "✓" : "○"} {task.title}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`,
          explanation: {
            ar: "كل تحديث يعيد مصفوفة جديدة بـ`prev => ...`، و`remainingCount` مشتقّة أثناء العرض دون حالة زائدة، والمُهيّئ الكسول يعمل مرة واحدة فقط.",
            en: "Every update returns a fresh array via `prev => ...`, `remainingCount` is derived on render with zero duplicate state, and the lazy initializer runs once.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل عملية عرض لها لقطة ثابتة (`snapshot`) من الحالة؛ لذلك قراءة المتغيّر بعد `setState` داخل نفس المعالج تُظهر القيمة السابقة.",
      "React 18 و19 يجمّعان تحديثات الحالة تلقائيًا (`Automatic Batching`) داخل الأحداث و`setTimeout` والوعود.",
      "استخدم دالة التحديث `setCount(c => c + 1)` عندما تعتمد القيمة الجديدة على السابقة أو عند تتابع عدة تحديثات.",
      "حدّث الكائنات والمصفوفات بأسلوب غير متبدّل (`spread`، `map`، `filter`، `toSorted`) لأن React يقارن المراجع بـ`Object.is`.",
      "احسب القيم المشتقّة أثناء العرض واستخدم المُهيّئ الكسول `useState(() => ...)` لتجنّب الحساب المكلف في كل إعادة عرض.",
    ],
    takeawaysEn: [
      "Each render has its own fixed state snapshot, so reading the state variable right after `setState` shows the previous value.",
      "React 18 and 19 automatically batch state updates across events, `setTimeout`, and Promises.",
      "Pass an updater function (`setCount(c => c + 1)`) whenever the next state depends on the previous one.",
      "Update objects and arrays immutably (spread, `map`, `filter`, `toSorted`) because React compares references with `Object.is`.",
      "Compute derived values during render and use a lazy initializer `useState(() => ...)` for expensive initial computations.",
    ],
    glossary: [
      {
        term: "Render snapshot",
        definition: {
          ar: "لقطة ثابتة لقيم الحالة و`props` يراها كل عرض منفرد وتُلتقط داخل إغلاقات معالجات الأحداث الخاصة به.",
          en: "The fixed set of state and prop values visible during a single render and captured by event handlers created in that render.",
        },
      },
      {
        term: "Automatic batching",
        definition: {
          ar: "ميزة في React 18/19 تدمج عدة تحديثات `setState` في إعادة عرض واحدة سواء داخل الأحداث أو `setTimeout` أو الوعود.",
          en: "A React 18/19 feature that groups multiple state updates into one re-render across events, timeouts, and Promises.",
        },
      },
      {
        term: "Updater function",
        definition: {
          ar: "دالة نقية تُمرَّر إلى دالة التعيين (مثل `c => c + 1`) لاستلام أحدث حالة في الطابور وإرجاع الحالة التالية.",
          en: "A pure function passed to a state setter (e.g. `c => c + 1`) that receives the pending queued state and returns the next state.",
        },
      },
      {
        term: "Derived state",
        definition: {
          ar: "قيمة يمكن حسابها مباشرةً من `props` أو من حالة أخرى موجودة ولا يجب تخزينها في `useState` منفصل.",
          en: "A value computable from existing props or state that should be calculated during render instead of duplicated in `useState`.",
        },
      },
      {
        term: "Lazy initializer",
        definition: {
          ar: "دالة تُمرَّر إلى `useState(() => compute())` ليُنفّذ React التهيئة المكلفة مرة واحدة فقط عند أول عرض.",
          en: "A function passed to `useState(() => compute())` so React runs expensive initial setup only once on mount.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useState } from "react";

type Profile = { name: string; score: number };

function readInitialProfile(): Profile {
  // يعمل مرة عند تركيب بفضل مهيئ كسول
  return { name: "سند", score: 10 };
}

export function ScoreTracker() {
  const [profile, setProfile] = useState<Profile>(() => readInitialProfile());
  const [history, setHistory] = useState<number[]>([10]);

  function handleBonus(points: number) {
    // تحديث كائن ثابت بدالة محدث + نشر
    setProfile((prev) => ({ ...prev, score: prev.score + points }));
    // تحديث مصفوفة ثابت (تحديثان يجمعان في إعادة تصيير واحدة!)
    setHistory((prev) => [...prev, points]);
  }

  // قيمة مشتقة محسوبة أثناء تصيير (بلا حالة زائدة)
  const highestEntry = Math.max(...history);
  const sortedDesc = history.toSorted((a, b) => b - a);

  return (
    <section>
      <h3>
        {profile.name}: {profile.score}
      </h3>
      <p>أعلى دفعة / Highest entry: {highestEntry}</p>
      <p>مرتب / Sorted: {sortedDesc.join(", ")}</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => handleBonus(5)}>+5</button>
        <button type="button" onClick={() => handleBonus(10)}>+10</button>
      </div>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "في مكوّن عدّاد يبدأ بـ`count = 0`، تستدعي الدالة `setCount(count + 1); setCount(count + 1); console.log(count);`. ما القيمة المطبوعة وما قيمة `count` في العرض التالي؟",
        questionEn:
          "In a counter starting at `count = 0`, a handler calls `setCount(count + 1); setCount(count + 1); console.log(count);`. What is logged and what is `count` on the next render?",
        optionsAr: [
          "تطبع `1` ثم تصبح `2`.",
          "تطبع `2` ثم تصبح `2`.",
          "تطبع `0` ثم تصبح `1`.",
          "تطبع `0` ثم تصبح `2`.",
        ],
        optionsEn: [
          "Logs `1`, next render is `2`.",
          "Logs `2`, next render is `2`.",
          "Logs `0`, next render is `1`.",
          "Logs `0`, next render is `2`.",
        ],
        answer: 2,
        explanationAr:
          "داخل نفس المعالج تبقى لقطة `count` مساوية لـ`0`، لذلك تطبع `console.log` القيمة `0`، وكلٌّ من الاستدعاءين يجدول `0 + 1` فتصبح النتيجة `1` في العرض التالي.",
        explanationEn:
          "Within the handler, the render snapshot holds `count === 0`, so it logs `0` and both calls queue `0 + 1`, resulting in `1` on the next render.",
      },
      {
        questionAr:
          "ما الصيغة الصحيحة لتمرير مُهيّئ كسول إلى `useState` حتى لا يعمل إلا في العرض الأول؟",
        questionEn:
          "Which syntax correctly passes a lazy initializer to `useState` so it runs only on the initial render?",
        optionsAr: [
          "`useState(() => loadSavedData())`",
          "`useState(loadSavedData())`",
          "`useState(await loadSavedData())`",
          "`useState(return loadSavedData)`",
        ],
        optionsEn: [
          "`useState(() => loadSavedData())`",
          "`useState(loadSavedData())`",
          "`useState(await loadSavedData())`",
          "`useState(return loadSavedData)`",
        ],
        answer: 0,
        explanationAr:
          "تمرير دالة (بدون استدعائها بـ`()`) يجعل React ينفّذها مرة واحدة فقط في العرض الأول ويتجاهلها في إعادات العرض اللاحقة.",
        explanationEn:
          "Passing a function (without invoking it) tells React to call it only on the initial render and skip it on re-renders.",
      },
      {
        questionAr:
          "أيّ من الطرق التالية آمنة وغير متبدّلة لترتيب مصفوفة داخل `useState`؟",
        questionEn:
          "Which of the following safely sorts an array inside React state without mutating it?",
        optionsAr: [
          "`setItems(items.sort())`",
          "`items.sort(); setItems(items)`",
          "`items.splice(0); setItems(items)`",
          "`setItems((prev) => prev.toSorted((a, b) => a.localeCompare(b)))`",
        ],
        optionsEn: [
          "`setItems(items.sort())`",
          "`items.sort(); setItems(items)`",
          "`items.splice(0); setItems(items)`",
          "`setItems((prev) => prev.toSorted((a, b) => a.localeCompare(b)))`",
        ],
        answer: 3,
        explanationAr:
          "`toSorted()` (ES2023) ترجع مصفوفة جديدة مرتّبة دون تعديل الأصل، على عكس `sort()` و`splice()` اللتين تعدّلان المصفوفة في مكانها.",
        explanationEn:
          "`toSorted()` (ES2023) returns a new sorted array without mutating the original, whereas `sort()` and `splice()` mutate in place.",
      },
      {
        questionAr:
          "ما المقصود بالتجميع التلقائي (`Automatic Batching`) في React 18 و19؟",
        questionEn: "What does automatic batching mean in React 18 and 19?",
        optionsAr: [
          "حفظ كل قيم `useState` تلقائيًا في `localStorage`.",
          "دمج عدة استدعاءات `setState` في إعادة عرض واحدة حتى داخل `setTimeout` والوعود والأحداث الأصلية.",
          "منع المكوّن من إعادة العرض أكثر من مرة واحدة في الدقيقة.",
          "تحويل كل المصفوفات إلى `Set` تلقائيًا.",
        ],
        optionsEn: [
          "Automatically persisting every `useState` value to `localStorage`.",
          "Grouping multiple `setState` calls into one re-render even inside `setTimeout`, Promises, and native event listeners.",
          "Preventing a component from re-rendering more than once per minute.",
          "Converting all arrays into `Set` instances automatically.",
        ],
        answer: 1,
        explanationAr:
          "وسّع React 18/19 نطاق التجميع التلقائي ليشمل جميع السياقات غير المتزامنة (الوعود، المؤقّتات، والأحداث الأصلية) وليس معالجات أحداث React فقط.",
        explanationEn:
          "React 18/19 extended automatic batching beyond React event handlers to Promises, timeouts, and native event listeners.",
      },
    ],
  },
];
