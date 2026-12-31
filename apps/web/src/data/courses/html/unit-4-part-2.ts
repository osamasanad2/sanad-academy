import type { HtmlLesson } from "@/data/courses/html/types";

export const htmlUnit4Part2: HtmlLesson[] = [
  {
    slug: "html-details-dialog-template",
    title: {
      ar: "العناصر التفاعلية الأصلية: `<details>` و`<dialog>` و`<template>` و`Popover`",
      en: "Native interactive HTML: `<details>`, `<dialog>`, `<template>`, and `Popover`",
    },
    description: {
      ar: "بناء قوائم قابلة للطي (`Accordion`)، ونوافذ حوار (`Modal`) بالطبقة العليا (`Top Layer`) مع إغلاق بـ`Escape`، وقوالب خاملة (`<template>`)، وقوائم منبثقة بـ`Popover API` بأقل قدر ممكن من JavaScript.",
      en: 'Build zero-JS accordions with `<details name>`, Top-Layer modals with `<dialog>` (`showModal`, `::backdrop`, `method="dialog"`), inert `<template>` cloning, and native `Popover API` menus.',
    },
    duration: "65 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details",
    prerequisites: {
      ar: ["إتقان إتاحة الوصول (`ARIA` وإدارة التركيز) وأساسيات DOM."],
      en: [
        "Familiarity with accessibility (`ARIA`, focus management) and DOM basics.",
      ],
    },
    objectives: {
      ar: [
        'إنشاء أقسام قابلة للطي و`Accordion` حصري بلا JavaScript عبر `<details name="...">` و`<summary>`.',
        'فتح وإغلاق نوافذ حوار متاحة عبر `<dialog>` و`showModal()` مقابل `show()` مع فهم الطبقة العليا (`Top Layer`) و`form method="dialog"`.',
        "تخزين واستنساخ شيفرة HTML خاملة بأمان عبر `<template>` و`content.cloneNode(true)` دون حقن `innerHTML`.",
        "توظيف واجهة `Popover API` (`popover` + `popovertarget`) للتلميحات والقوائم المنسدلة الأصلية.",
      ],
      en: [
        'Create disclosure widgets and exclusive accordions with zero JS using `<details name="...">` and `<summary>`.',
        'Operate accessible modal dialogs via `<dialog>`, `showModal()` vs. `show()`, Top Layer, `::backdrop`, and `form method="dialog"`.',
        "Store and clone inert markup cleanly via `<template>` and `content.cloneNode(true)` instead of `innerHTML` string concatenation.",
        "Use the native `Popover API` (`popover` + `popovertarget`) for light-dismiss menus and tooltips.",
      ],
    },
    sections: [
      {
        title: {
          ar: "عنصر الكشف `<details>` والأكورديون الحصري (`name`)",
          en: "Native disclosure (`<details>`) and exclusive accordions (`name`)",
        },
        body: {
          ar: "عنصر تفاعلي مدمج في HTML يدعم لوحة المفاتيح وقارئات الشاشة دون سطر JavaScript.",
          en: "Built-in keyboard- and screen-reader-accessible disclosure with zero JavaScript.",
        },
        paragraphs: {
          ar: [
            "يقدّم **`<details>`** مع أول ابن له **`<summary>`** أداة إظهار/إخفاء أصلية (`Disclosure Widget`) تعمل فورًا بالماوس ولوحة المفاتيح (`Enter` و`Space`) وتُعلن حالتها المفتوحة أو المغلقة لقارئ الشاشة تلقائيًا.",
            'في HTML الحديثة، إذا أعطيت عدة عناصر `<details>` نفس قيمة السمة **`name="faq-group"`** (تمامًا مثل أزرار `radio`)، يحوّلها المتصفح تلقائيًا إلى **أكورديون حصري (`Exclusive Accordion`)** يغلق القسم السابق بمجرد فتح قسم جديد — دون سطر JavaScript واحد!',
          ],
          en: [
            "**`<details>`** with its first-child **`<summary>`** provides a native disclosure widget working out of the box with mouse, `Enter`/`Space`, and automatic screen-reader expanded state.",
            'Modern HTML also supports giving sibling `<details>` elements a shared **`name="faq-group"`** attribute (just like radio inputs) to create an **exclusive accordion** with zero JavaScript!',
          ],
        },
        code: '<details name="faq" open>\n  <summary>هل أحتاج JavaScript لبناء قسم أسئلة شائعة؟</summary>\n  <p>لا! عنصر details وsummary مع سمة name ينشئان أكورديون كاملًا بـHTML فقط.</p>\n</details>\n<details name="faq">\n  <summary>هل يدعم التنقل بلوحة المفاتيح؟</summary>\n  <p>نعم، يعمل تلقائيًا بـTab وEnter وSpace.</p>\n</details>',
        expectedOutput: "هل أحتاج JavaScript لبناء قسم أسئلة شائعة؟ (مفتوح)\nلا! عنصر details وsummary مع سمة name ينشئان أكورديون كاملًا بـHTML فقط.\nهل يدعم التنقل بلوحة المفاتيح؟ (مغلق؛ فتحه يغلق الأول)",
      },
      {
        title: {
          ar: "نوافذ الحوار `<dialog>` والطبقة العليا (`Top Layer`) و`Popover` و`<template>`",
          en: "`<dialog>`, Top Layer modals, `Popover API`, and inert `<template>`",
        },
        body: {
          ar: "لماذا يتفوق `<dialog>` + `showModal()` على نوافذ `div` المخصصة، وكيف يحميك `<template>` من `innerHTML`.",
          en: "Why `<dialog>` + `showModal()` beats custom `div` modals and how `<template>` replaces fragile `innerHTML` strings.",
        },
        paragraphs: {
          ar: [
            'بناء نافذة حوار (`Modal`) يدويًا باستخدام `<div>` يتطلب حل مشاكل صعبة: حصر التركيز (`Focus Trap`)، إغلاق بـ`Escape`، تجميد الصفحة الخلفية (`inert`)، وإصلاح صراعات `z-index`. عنصر **`<dialog>`** عند فتحه بدالة **`dialog.showModal()`** يحل كل ذلك أصليًا في المتصفح: يُرسم في **الطبقة العليا (`Top Layer`)** فوق كل `z-index`، ويجمد الصفحة الخلفية تلقائيًا، ويدعم الخلفية المظللة `::backdrop`، ويُغلق بـ`Escape` أو عبر `<form method="dialog"><button>إغلاق</button></form>`! (انتبه: `dialog.show()` يفتحه غير مقيد دون `backdrop` ولا تجميد خلفية).',
            'للمكوّنات الخفيفة التي تُغلق تلقائيًا عند النقر خارجها (`Light Dismiss`) كالقوائم والتلميحات، توفر HTML الحديثة **`popover`** مع **`popovertarget="id"`** دون JavaScript على الإطلاق.',
            "أما عنصر **`<template>`** فيحفظ أجزاء HTML **خاملة تمامًا (`Inert`)**: لا تُصيّر على الشاشة، ولا تُحمّل صورها، ولا تُنفّذ سكربتاتها حتى تستنسخها في JavaScript عبر `template.content.cloneNode(true)` وتملأ نصوصها بـ`textContent` الآمن ضد `XSS`.",
          ],
          en: [
            'Hand-rolling a modal `<div>` requires solving focus trapping, `Escape` closing, background `inert` state, and `z-index` wars. Calling **`dialog.showModal()`** on **`<dialog>`** solves all of it natively: it promotes the dialog to the browser\'s **Top Layer** above every `z-index`, renders `::backdrop`, makes background content inert, closes on `Escape`, and integrates with `<form method="dialog">`! (By contrast, `dialog.show()` opens a non-modal dialog without backdrop or inert background.)',
            'For light-dismiss overlays (menus, tooltips), modern HTML adds **`popover`** + **`popovertarget="id"`** requiring zero JavaScript.',
            "**`<template>`** holds **inert** DOM fragments—unrendered, images unfetched, scripts unexecuted—until cloned with `template.content.cloneNode(true)` and populated safely via `textContent` (avoiding `innerHTML` XSS risks).",
          ],
        },
        code: '<button type="button" id="open-modal">فتح نافذة الحوار</button>\n<button type="button" popovertarget="quick-tip">تلميح سريع (Popover)</button>\n\n<div id="quick-tip" popover style="padding:0.75rem 1rem;border:1px solid #2563eb;border-radius:8px">\n  هذا Popover أصلي يغلق بالنقر خارجه أو بزر Esc دون JavaScript!\n</div>\n\n<dialog id="course-modal" style="border:1px solid #cbd5e1;border-radius:10px;padding:1.25rem;max-width:26rem">\n  <h3>تأكيد إكمال الدرس</h3>\n  <p>نافذة حوار أصلية في الطبقة العليا Top Layer.</p>\n  <form method="dialog">\n    <button type="submit">إغلاق</button>\n  </form>\n</dialog>\n\n<template id="item-tpl">\n  <li class="item"></li>\n</template>\n<ul id="list"></ul>\n\n<script>\n  const modal = document.getElementById("course-modal");\n  document.getElementById("open-modal").addEventListener("click", () => modal.showModal());\n\n  const tpl = document.getElementById("item-tpl");\n  const list = document.getElementById("list");\n  ["HTML", "CSS", "JavaScript"].forEach((name) => {\n    const clone = tpl.content.cloneNode(true);\n    clone.querySelector(".item").textContent = name;\n    list.appendChild(clone);\n  });\n</script>',
        expectedOutput: "[فتح نافذة الحوار] [تلميح سريع (Popover)]\nتلميح ← هذا Popover أصلي يغلق بالنقر خارجه أو بزر Esc دون JavaScript!\nفتح الحوار ← تأكيد إكمال الدرس [إغلاق]\nقائمة مولّدة من القالب: HTML / CSS / JavaScript",
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فتح <dialog> بإضافة سمة open أو show() عند الحاجة لـModal حقيقي",
          en: "Opening a modal <dialog> via the open attribute or show() instead of showModal()",
        },
        body: {
          ar: "إضافة السمة `open` أو استدعاء `show()` لا يضع الحوار في `Top Layer` ولا يعرض `::backdrop` ولا يجمّد الصفحة الخلفية. استخدم دائمًا `dialog.showModal()` للنوافذ الشرطية (Modals).",
          en: "Setting `open` or calling `show()` skips the Top Layer, `::backdrop`, and background inertness. Always call `dialog.showModal()` for true modal dialogs.",
        },
      },
    ],
    exercise: {
      ar: "ابنِ واجهة تفاعلية تجمع أكورديون بـ`<details name>` ونافذة `<dialog>` تُفتح بـ`showModal()` وقالب `<template>` يستنسخ قائمة مهام بـ`textContent`.",
      en: "Build an interactive page combining a `<details name>` accordion, a `showModal()` `<dialog>`, and a `<template>` cloning tasks safely with `textContent`.",
    },
    exercises: [
      {
        title: {
          ar: "مختبر العناصر التفاعلية الأصلية (Accordion + Modal + Template)",
          en: "Native interactive UI lab (Accordion + Modal + Template)",
        },
        prompt: {
          ar: 'أنشئ مقتطف HTML يضم عنصري `<details name="unit">`، وزرًا يفتح `<dialog>` بـ`showModal()` ويغلق بـ`<form method="dialog">`، وقالب `<template>` يُستنسخ منه عنصران عبر `textContent`.',
          en: 'Create HTML combining two `<details name="unit">` disclosures, a `<dialog>` opened with `showModal()` and closed with `<form method="dialog">`, and a `<template>` cloned twice using `textContent`.',
        },
        hint: {
          ar: "استخدم `tpl.content.cloneNode(true)` ثم حدّث النص بـ`textContent` بدل `innerHTML`.",
          en: "Clone with `tpl.content.cloneNode(true)` and assign text safely via `textContent` rather than `innerHTML`.",
        },
        solution: {
          language: "HTML",
          code: '<details name="unit" open>\n  <summary>الوحدة 1: الأساسيات</summary>\n  <p>تشمل صياغة HTML وDOM والروابط.</p>\n</details>\n<details name="unit">\n  <summary>الوحدة 2: الوسائط والنماذج</summary>\n  <p>تشمل الصور والجداول والنماذج الآمنة.</p>\n</details>\n\n<button id="show-info" type="button">عرض ملخص المقرر</button>\n<dialog id="info-dialog">\n  <h3>ملخص المقرر</h3>\n  <ul id="summary-list"></ul>\n  <form method="dialog">\n    <button type="submit">حسنًا</button>\n  </form>\n</dialog>\n\n<template id="row-tpl">\n  <li></li>\n</template>\n\n<script>\n  const dialog = document.getElementById("info-dialog");\n  const tpl = document.getElementById("row-tpl");\n  const ul = document.getElementById("summary-list");\n  ["28 درسًا جامعيًا", "112 سؤال اختبار مفسّر"].forEach((txt) => {\n    const node = tpl.content.cloneNode(true);\n    node.querySelector("li").textContent = txt;\n    ul.appendChild(node);\n  });\n  document.getElementById("show-info").addEventListener("click", () => dialog.showModal());\n</script>',
          explanation: {
            ar: "كل مكوّن يستثمر القدرات الأصلية لـHTML5: أكورديون بلا JS، وحوار Modal في `Top Layer`، واستنساخ قالب خامل وآمن ضد XSS.",
            en: "Leverages native HTML5 primitives throughout: zero-JS accordion, Top-Layer modal dialog, and XSS-safe inert template cloning.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        '`<details name="...">` و`<summary>` ينشئان أكورديون متاحًا دون JavaScript.',
        '`dialog.showModal()` يقدّم Modal حقيقيًا في `Top Layer` مع `::backdrop` وإغلاق بـ`Escape` و`form method="dialog"`.',
        "`<template>` يحفظ HTML خاملًا لاستنساخه بأمان عبر `cloneNode(true)` و`textContent`.",
      ],
      en: [
        '`<details name="...">` + `<summary>` build accessible zero-JS accordions.',
        '`dialog.showModal()` delivers native Top-Layer modals with `::backdrop`, `Escape` dismissal, and `form method="dialog"`.',
        "`<template>` stores inert markup for safe cloning with `cloneNode(true)` and `textContent`.",
      ],
    },
    glossary: [
      {
        term: "Top Layer",
        definition: {
          ar: "طبقة عرض خاصة في المتصفح ترسم عناصر `dialog.showModal()` و`popover` و`fullscreen` فوق كل عناصر الصفحة بغض النظر عن `z-index`.",
          en: "A dedicated browser rendering layer placing `showModal()` dialogs, popovers, and fullscreen elements above all `z-index` stacks.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "كيف تُحوّل مجموعة من عناصر `<details>` إلى أكورديون حصري (يُغلق السابق عند فتح الجديد) دون JavaScript؟",
        questionEn:
          "How do you turn sibling `<details>` elements into an exclusive accordion with zero JavaScript?",
        optionsAr: [
          'بإعطائها نفس قيمة السمة `name` (مثل `name="faq"`)',
          "بإعطائها نفس قيمة `id`",
          "بوضعها داخل `<table>`",
          "بإضافة `required` على `<summary>`",
        ],
        optionsEn: [
          'Give them the same `name` attribute (e.g., `name="faq"`)',
          "Give them the same `id`",
          "Wrap them inside a `<table>`",
          "Add `required` on `<summary>`",
        ],
        answer: 0,
        explanationAr:
          'سمة `name` المشتركة على `<details>` تربطها في مجموعة حصرية تمامًا مثل `input type="radio"`. أما نفس id فمكرر غير صالح ولا يربط المجموعة أصلًا.',
        explanationEn:
          "A shared `name` attribute links `<details>` elements into an exclusive disclosure group just like radio buttons. A repeated id is invalid and never groups the elements.",
      },
      {
        questionAr:
          "ما الفرق الأساسي بين `dialog.showModal()` و`dialog.show()`؟",
        questionEn:
          "What is the key difference between `dialog.showModal()` and `dialog.show()`?",
        optionsAr: [
          "لا يوجد فرق",
          "`showModal()` يفتح الحوار في `Top Layer` مع `::backdrop` وتجميد الخلفية وإغلاق بـ`Escape`، بينما `show()` يفتحه غير مقيد",
          "`show()` يعمل على الهاتف فقط",
          "`showModal()` يمنع استخدام `<form>` داخله",
        ],
        optionsEn: [
          "No difference",
          "`showModal()` opens a Top-Layer modal with `::backdrop`, inert background, and `Escape` close; `show()` opens a non-modal dialog",
          "`show()` works on mobile only",
          "`showModal()` forbids `<form>` inside the dialog",
        ],
        answer: 1,
        explanationAr:
          "للنوافذ الشرطية الحقيقية (Modals) يجب استدعاء `showModal()` للحصول على التجميد والطبقة العليا و`::backdrop`.",
        explanationEn:
          "Use `showModal()` for true modals to get Top Layer placement, `::backdrop`, and automatic inert background.",
      },
      {
        questionAr:
          'ماذا يحدث لصورة `<img src="heavy.png">` موضوعة داخل عنصر `<template>` عند تحميل الصفحة؟',
        questionEn:
          'What happens to `<img src="heavy.png">` placed inside a `<template>` element on page load?',
        optionsAr: [
          "تُنزّل الصورة فورًا وتُخفى بـCSS",
          "لا تُنزّل ولا تُصيّر لأن محتوى `<template>` خامل (`Inert`) حتى يُستنسخ ويُضاف إلى DOM",
          "يُرجع المتصفح خطأ `SyntaxError`",
          "تظهر في أعلى الصفحة",
        ],
        optionsEn: [
          "It downloads immediately and is hidden by CSS",
          "It is neither fetched nor rendered because `<template>` content stays inert until cloned into the live DOM",
          "The browser throws a `SyntaxError`",
          "It renders at the top of the page",
        ],
        answer: 1,
        explanationAr:
          "ميزة `<template>` الجوهرية هي الخمول الكامل لمحتواه حتى لحظة الاستنساخ والإدراج في DOM.",
        explanationEn:
          "`<template>` keeps its DOM fragment completely inert—zero network fetches or script execution—until cloned.",
      },
      {
        questionAr: 'ما وظيفة `<form method="dialog">` داخل عنصر `<dialog>`؟',
        questionEn:
          'What does `<form method="dialog">` do inside a `<dialog>`?',
        optionsAr: [
          "يرسل البيانات إلى الخادم عبر `POST`",
          "يُغلق نافذة `<dialog>` تلقائيًا عند الضغط على زر الإرسال ويحفظ قيمة الزر في `dialog.returnValue` دون إرسال HTTP",
          "يحذف عنصر `<dialog>` من الذاكرة",
          "يعيد تحميل الصفحة بالكامل",
        ],
        optionsEn: [
          "Sends a `POST` request to the server",
          "Closes the `<dialog>` on submit and stores the submit button's value in `dialog.returnValue` without an HTTP request",
          "Deletes `<dialog>` from memory",
          "Reloads the entire page",
        ],
        answer: 1,
        explanationAr:
          '`method="dialog"` آلية مدمجة نظيفة لإغلاق الحوار وقراءة اختيار المستخدم (`تأكيد`/`إلغاء`) عبر `dialog.returnValue`.',
        explanationEn:
          '`method="dialog"` natively dismisses the dialog and exposes the clicked button\'s value on `dialog.returnValue`. No server submission happens; method="dialog" is entirely local.',
      },
    ],
  },
  {
    slug: "html-validation-best-practices",
    title: {
      ar: "التحقق الهندسي وقائمة فحص الإنتاج النهائية لـHTML",
      en: "Engineering validation and the production HTML checklist",
    },
    description: {
      ar: "كيف يراجع مهندس البرمجيات المحترف صفحة HTML قبل إطلاقها للإنتاج: التحقق الآلي (`W3C Nu`, `Lighthouse`, `axe`)، اختبار لوحة المفاتيح وقارئات الشاشة، ومراجعة الأمن والأداء والـSEO.",
      en: "How professional software engineers audit HTML before production release: automated checks (`W3C Nu`, `Lighthouse`, `axe`), manual keyboard and screen-reader testing, and security/performance/SEO checklists.",
    },
    duration: "60 دقيقة",
    source: "https://html.spec.whatwg.org/multipage/",
    prerequisites: {
      ar: ["إتقان جميع الدروس السابقة في مقرر HTML."],
      en: ["Completion of prior lessons in the HTML curriculum."],
    },
    objectives: {
      ar: [
        "تنفيذ مراجعة شاملة من 5 طبقات: الصلاحية النحوية، الإتاحة، الأداء، الأمن، وتحسين محركات البحث.",
        "التمييز بين ما تكتشفه الأدوات الآلية (`W3C`, `axe`) وما يتطلب اختبارًا يدويًا (ترتيب `Tab` وجودة نصوص `alt` والروابط).",
        "تطبيق قائمة فحص قياسية قابلة للتكرار قبل كل Pull Request.",
      ],
      en: [
        "Execute a 5-layer HTML audit covering syntax validity, accessibility, performance, security, and SEO.",
        "Distinguish issues caught by automated tools (`W3C`, `axe`) from defects requiring manual keyboard and screen-reader checks.",
        "Apply a repeatable pre-PR production checklist.",
      ],
    },
    sections: [
      {
        title: {
          ar: "مصفوفة فحص الإنتاج الخماسية قبل النشر (Pre-Ship Audit)",
          en: "The five-layer pre-ship HTML production audit",
        },
        body: {
          ar: "قائمة فحص عملية موحدة يعتمدها مهندسو الواجهات لضمان جودة كل صفحة.",
          en: "A unified engineering checklist used before shipping any web page.",
        },
        paragraphs: {
          ar: [
            'الأدوات الآلية مثل `W3C Nu HTML Checker` و`Lighthouse` و`axe DevTools` رائعة لكنها لا تكتشف سوى نحو 30–40% من مشكلات الإتاحة الحقيقية! فلا توجد أداة آلية تعرف إن كان نص `alt="صورة 1"` مفيدًا أم عديم الفائدة، أو إن كان تنقل `Tab` منطقيًا ومريحًا.',
            "لذلك يجمع المهندسون بين **الفحص الآلي** و**الفحص اليدوي السريع** (دقيقتان بـ`Tab` و`Shift+Tab` و`Enter` و`Space` و`Esc` بدون فأرة!) وفق الجدول المرجعي التالي:",
          ],
          en: [
            'Automated tools (`W3C Nu HTML Checker`, `Lighthouse`, `axe DevTools`) catch only ~30–40% of real accessibility barriers—no linter knows whether `alt="photo 1"` is helpful or whether keyboard flow feels coherent.',
            "Strong engineering pairs **automated validation** with a **2-minute mouse-free keyboard pass** (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc`) guided by the five-layer matrix below:",
          ],
        },
        table: {
          title: {
            ar: "قائمة فحص الإنتاج النهائية لـHTML",
            en: "Production HTML pre-release checklist",
          },
          headers: {
            ar: ["المحور", "نقاط التحقق الإلزامية", "أداة الاختبار"],
            en: ["Layer", "Mandatory checks", "Verification tool"],
          },
          rows: [
            {
              cellsAr: [
                "1. الصلاحية والبنية",
                "`<!doctype html>`، `lang`/`dir`، عدم تكرار `id`، تعشيش صالح وفق `Content Categories`.",
                "`W3C Nu HTML Checker`",
              ],
              cellsEn: [
                "1. Validity & structure",
                "`<!doctype html>`, `lang`/`dir`, unique `id`s, valid `Content Categories` nesting.",
                "`W3C Nu HTML Checker`",
              ],
            },
            {
              cellsAr: [
                "2. الإتاحة (`WCAG`)",
                "معالم `<main>`/`<nav>`، `<h1>` واحد متسلسل، `alt` مناسب، `<label>` صريح، اختبار لوحة المفاتيح كاملًا.",
                "`axe DevTools` + اختبار `Tab` يدوي",
              ],
              cellsEn: [
                "2. Accessibility (`WCAG`)",
                "Landmarks, ordered `<h1>`–`<h6>`, meaningful `alt`, explicit `<label>`, full keyboard pass.",
                "`axe DevTools` + manual `Tab` test",
              ],
            },
            {
              cellsAr: [
                "3. الأداء (`Core Web Vitals`)",
                '`width`/`height` على الصور، `fetchpriority="high"` للـHero، `loading="lazy"` لما أسفل الطية، `script defer`.',
                "`Chrome Lighthouse` + `Network`",
              ],
              cellsEn: [
                "3. Performance (`CWV`)",
                'Intrinsic image `width`/`height`, `fetchpriority="high"` on LCP hero, below-fold `lazy`, `script defer`.',
                "`Chrome Lighthouse` + `Network`",
              ],
            },
            {
              cellsAr: [
                "4. الأمن (`AppSec`)",
                'ترميز مدخلات المستخدم ضد `XSS`، `rel="noopener noreferrer"`، عزل `iframe sandbox`، تحقق الخادم + `CSRF`، ترويسة `CSP`.',
                "مراجعة شيفرة + فحص ترويسات HTTP",
              ],
              cellsEn: [
                "4. Security (`AppSec`)",
                'Output escaping against `XSS`, `rel="noopener noreferrer"`, least-privilege `sandbox`, server validation + `CSRF`, `CSP`.',
                "Code review + HTTP header audit",
              ],
            },
            {
              cellsAr: [
                "5. محركات البحث (`SEO`)",
                '`<title>` فريد، `<meta name="description">`، `<link rel="canonical">`، ووسوم `Open Graph`.',
                "`Lighthouse SEO` + فحص `<head>`",
              ],
              cellsEn: [
                "5. Search (`SEO`)",
                'Unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, `Open Graph` tags.',
                "`Lighthouse SEO` + `<head>` inspection",
              ],
            },
          ],
        },
        code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <meta name="color-scheme" content="light dark">\n    <title>صفحة متوافقة مع معايير الإنتاج | أكاديمية سند</title>\n    <meta name="description" content="نموذج مرجعي لصفحة HTML5 مستوفية لشروط الصلاحية والإتاحة والأداء والأمن.">\n  </head>\n  <body>\n    <a href="#main">تخطّي إلى المحتوى</a>\n    <main id="main">\n      <h1>معايير تسليم HTML</h1>\n      <p>صفحة نظيفة، متاحة، سريعة، وآمنة.</p>\n    </main>\n  </body>\n</html>',
        expectedOutput: "عنوان التبويب: صفحة متوافقة مع معايير الإنتاج | أكاديمية سند\n[رابط] تخطّي إلى المحتوى\nمعايير تسليم HTML\nصفحة نظيفة، متاحة، سريعة، وآمنة.",
      },
    ],
    pitfalls: [
      {
        kind: "tip",
        title: {
          ar: "درجة 100 في Lighthouse Accessibility لا تعني أن الموقع متاح بنسبة 100%",
          en: "A 100 Lighthouse Accessibility score does not guarantee 100% accessibility",
        },
        body: {
          ar: "تفحص Lighthouse القواعد القابلة للأتمتة فقط. الاختبار الفعلي بلوحة المفاتيح (`Tab` فقط) وبقارئ شاشة (`NVDA` أو `VoiceOver`) يكشف فخاخ التركيز ونصوص `alt` الرديئة.",
          en: "Lighthouse tests automatable rules only. Real keyboard-only passes and screen-reader checks (`NVDA`/`VoiceOver`) catch focus traps and meaningless `alt` text.",
        },
      },
    ],
    exercise: {
      ar: "طبّق مصفوفة الفحص الخماسية على صفحة HTML بها 6 عيوب (بنية، إتاحة، أداء، وأمن) وأعد كتابتها صالحة للإنتاج.",
      en: "Audit a 6-defect HTML snippet across validity, accessibility, performance, and security and rewrite it production-ready.",
    },
    exercises: [
      {
        title: {
          ar: "مراجعة إنتاجية لصفحة قبل دمج Pull Request",
          en: "Pre-merge production HTML code review",
        },
        prompt: {
          ar: 'اكتشف وأصلح جميع العيوب الستة: (1) غياب `doctype`، (2) `user-scalable=no`، (3) `loading="lazy"` على صورة Hero بلا `alt`، (4) `<a href="https://ext.test" target="_blank">هنا</a>`، (5) `<form method="get">` لكلمة مرور، (6) `<div onclick="...">إرسال</div>`.',
          en: "Fix all 6 defects: missing `doctype`, `user-scalable=no`, lazy-loaded hero `<img>` missing `alt`, generic `_blank` link without `rel`, `GET` password form, and clickable `<div>` submit.",
        },
        hint: {
          ar: 'راجع جدول الفحص الخماسي لكل بند: `POST` + `button type="submit"` + `fetchpriority="high"` + `rel="noopener noreferrer"`.',
          en: 'Cross-check each item against the 5-layer table: `POST`, native `button type="submit"`, `fetchpriority="high"`, and `rel="noopener noreferrer"`.',
        },
        solution: {
          language: "HTML",
          code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>تسجيل الدخول | أكاديمية سند</title>\n  </head>\n  <body>\n    <main>\n      <img src="/images/hero.webp" alt="بوابة التعلم في أكاديمية سند" width="1200" height="500" fetchpriority="high">\n      <h1>تسجيل الدخول</h1>\n      <form action="/api/login" method="post">\n        <label for="pwd">كلمة المرور</label>\n        <input id="pwd" name="password" type="password" autocomplete="current-password" required>\n        <button type="submit">تسجيل الدخول</button>\n      </form>\n      <p>\n        <a href="https://ext.test" target="_blank" rel="noopener noreferrer">\n          قراءة سياسة الأمان الكاملة (تُفتح في نافذة جديدة)\n        </a>\n      </p>\n    </main>\n  </body>\n</html>',
          explanation: {
            ar: "تجاوزت الصفحة الآن فحوص الصلاحية والإتاحة والأداء والأمن جميعها.",
            en: "All six structural, accessibility, performance, and security defects are resolved.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "اجمع بين التحقق الآلي (`W3C Nu`, `Lighthouse`, `axe`) والاختبار اليدوي بلوحة المفاتيح وقارئ الشاشة.",
        "راجع دائمًا المحاور الخمسة قبل التسليم: الصلاحية، الإتاحة، الأداء، الأمن، وSEO.",
      ],
      en: [
        "Combine automated validators (`W3C Nu`, `Lighthouse`, `axe`) with manual keyboard and screen-reader testing.",
        "Audit all five layers before release: validity, accessibility, performance, security, and SEO.",
      ],
    },
    quiz: [
      {
        questionAr:
          "لماذا لا تكفي أداة فحص آلية مثل `Lighthouse` وحدها لضمان إتاحة الموقع؟",
        questionEn:
          "Why is an automated tool like `Lighthouse` alone insufficient to guarantee accessibility?",
        optionsAr: [
          "لأنها تفحص الألوان فقط",
          "لأنها لا تستطيع تقييم جودة المعنى البشري (مثل دقة نص `alt` وتسلسل `Tab` المنطقي ووضوح نصوص الروابط)",
          "لأنها لا تعمل مع HTML5",
          "لأنها تتطلب خادمًا خاصًا",
        ],
        optionsEn: [
          "It only checks colors",
          "It cannot judge human meaning such as helpful `alt` phrasing, logical `Tab` ergonomics, or meaningful link labels",
          "It does not support HTML5",
          "It requires a dedicated server",
        ],
        answer: 1,
        explanationAr:
          "تغطي الفحوص الآلية نسبة محدودة فقط؛ الاختبار اليدوي بلوحة المفاتيح وقارئ الشاشة يكشف المشكلات السياقية الحقيقية.",
        explanationEn:
          "Automated tools catch structural patterns only; manual keyboard and screen-reader testing uncovers contextual usability gaps.",
      },
      {
        questionAr:
          "أي فحص يكشف فورًا الوسوم غير المغلقة ومعرفات `id` المكررة ومخالفات `Content Categories`؟",
        questionEn:
          "Which tool immediately catches unclosed tags, duplicate `id`s, and `Content Categories` violations?",
        optionsAr: [
          "`W3C Nu HTML Checker`",
          "`CSS Minifier`",
          "`Git Status`",
          "`DNS Lookup`",
        ],
        optionsEn: [
          "`W3C Nu HTML Checker`",
          "`CSS Minifier`",
          "`Git Status`",
          "`DNS Lookup`",
        ],
        answer: 0,
        explanationAr:
          "مدقق `W3C Nu HTML Checker` مبني مباشرةً على قواعد مواصفة WHATWG HTML.",
        explanationEn:
          "The `W3C Nu HTML Checker` validates documents directly against the WHATWG HTML specification.",
      },
      {
        questionAr: "أي عنصرين يُعدّان خرقًا أمنيًا مباشرًا إذا وُجدا في صفحة إنتاج؟",
        questionEn:
          "Which pair represents direct security defects in a production HTML page?",
        optionsAr: [
          'إرسال كلمة مرور بـ`method="get"` وعرض مدخلات مستخدم دون ترميز HTML (`XSS`)',
          'استخدام `loading="lazy"` و`decoding="async"`',
          "استخدام `<caption>` و`<colgroup>`",
          "استخدام `<details>` و`<summary>`",
        ],
        optionsEn: [
          'Submitting passwords via `method="get"` and interpolating raw unescaped user input (`XSS`)',
          'Using `loading="lazy"` and `decoding="async"`',
          "Using `<caption>` and `<colgroup>`",
          "Using `<details>` and `<summary>`",
        ],
        answer: 0,
        explanationAr:
          "كلمات المرور في `GET` تنكشف في URL وسجلات الخادم، وترك المدخلات دون ترميز يفتح ثغرة `XSS`.",
        explanationEn:
          "`GET` exposes credentials in URLs/logs, and unescaped user output enables `XSS`.",
      },
      {
        questionAr:
          "ما أبسط اختبار يدوي يجب إجراؤه لكل صفحة جديدة قبل تسليمها؟",
        questionEn:
          "What is the simplest manual accessibility test every developer should run before shipping a page?",
        optionsAr: [
          "استخدام لوحة المفاتيح وحدها (`Tab` و`Shift+Tab` و`Enter` و`Space` و`Esc`) للوصول لكل رابط وزر وحقل مع متابعة مؤشر التركيز",
          "تغيير خلفية المتصفح",
          "تكبير الخط إلى 400% فقط",
          "حذف ملف CSS وإعادة إضافته",
        ],
        optionsEn: [
          "Navigate the entire page keyboard-only (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc`) verifying every control and visible focus ring",
          "Change the browser theme",
          "Only test at 400% zoom",
          "Delete and re-add CSS",
        ],
        answer: 0,
        explanationAr:
          "دقيقتان من التنقل بلوحة المفاتيح فقط تكشفان فورًا الأزرار غير القابلة للوصول وفخاخ التركيز ومؤشرات التركيز المخفية.",
        explanationEn:
          "A 2-minute keyboard-only pass immediately reveals unreachable controls, focus traps, and missing focus indicators.",
      },
    ],
  },
  {
    slug: "html-project",
    title: {
      ar: "المشروع الختامي الجامع لمقرر HTML",
      en: "Final Capstone Project: Complete Production HTML Portal",
    },
    description: {
      ar: "التتويج النهائي لمقرر HTML الجامعي: بناء بوابة أكاديمية متكاملة تجمع كل ما درسته في الـ27 درسًا السابقة (المعالم، رابط التخطي، `<picture>`، SVG، جدول `<colgroup>`، أكورديون `<details>`، نافذة `<dialog>`، ونموذج `POST` متاح بالكامل) مع معيار تقييم شامل.",
      en: "The final capstone synthesizing all 27 preceding HTML lessons: a complete academic portal uniting landmarks, skip link, `<picture>`, accessible SVG, `<colgroup>` table, `<details>` accordion, `<dialog>` modal, and a fully accessible `POST` registration form with a grading rubric.",
    },
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website",
    prerequisites: {
      ar: ["إكمال جميع وحدات مقرر HTML (الدروس 1–27)."],
      en: ["Completion of all HTML curriculum units (Lessons 1–27)."],
    },
    objectives: {
      ar: [
        "تصميم وبناء صفحة بوابة أكاديمية إنتاجية كاملة تدمج البنية الدلالية، الوسائط، الجداول، التفاعل الأصلي، والنماذج الآمنة.",
        "التحقق الكامل من المشروع عبر مصفوفة التقييم الخماسية (الصلاحية، الإتاحة، الأداء، الأمن، وSEO).",
        "إثبات الجاهزية التامة للانتقال إلى مقرر **CSS الجامعي** لتنسيق وتخطيط هذه البنية باحترافية.",
      ],
      en: [
        "Architect and build a complete production-ready academic portal combining landmarks, media, tables, native interactive widgets, and secure forms.",
        "Audit the final deliverable against the 5-layer rubric (validity, accessibility, performance, security, SEO).",
        "Demonstrate full readiness to advance to the **University CSS track**.",
      ],
    },
    sections: [
      {
        title: {
          ar: "متطلبات المشروع الختامي ومعيار التخرج من مقرر HTML",
          en: "Final capstone requirements and HTML graduation rubric",
        },
        body: {
          ar: "كل عنصر رئيسي درسته في المقرر له دور محدد داخل هذا المشروع الختامي القابل للتجربة والتوسعة.",
          en: "Every major concept from the track plays a concrete role in this runnable capstone.",
        },
        paragraphs: {
          ar: [
            "تهانينا على وصولك إلى الدرس الثامن والعشرين والأخير في مقرر **HTML الجامعي**! في هذا المشروع الختامي، تجمع كل أدواتك لبناء صفحة «بوابة التسجيل في معسكر هندسة الويب» كاملةً.",
            "المشروع أدناه يعمل فورًا في المحرر التفاعلي؛ اقرأ بنيته بعناية، جرّب فتح نافذة `<dialog>` والأكورديون وتجربة التحقق في النموذج، ثم أنجز التوسعة المطلوبة في التمرين الختامي.",
          ],
          en: [
            "Congratulations on reaching Lesson 28—the final capstone of the **University HTML track**! Here you synthesize every concept into a complete 'Web Engineering Bootcamp Portal'.",
            "The complete capstone runs live in the playground below: inspect its markup, test the `<dialog>` modal, `<details>` accordion, and form validation, then complete the graduation extension challenge.",
          ],
        },
        table: {
          title: {
            ar: "معيار التخرج لمشروع HTML الختامي (100 نقطة)",
            en: "Final HTML capstone graduation rubric (100 points)",
          },
          headers: {
            ar: ["المجال", "المتطلب الملموس", "النقاط"],
            en: ["Area", "Concrete requirement", "Points"],
          },
          rows: [
            {
              cellsAr: [
                "`<head>` والمعالم والهرم",
                "`doctype`، `UTF-8`، `viewport`، `color-scheme`، Skip Link، معالم كاملة، `h1`–`h3` بلا تخطي",
                "25",
              ],
              cellsEn: [
                "`<head>`, landmarks & outline",
                "`doctype`, `UTF-8`, `viewport`, `color-scheme`, skip link, landmarks, ordered `h1`–`h3`",
                "25",
              ],
            },
            {
              cellsAr: [
                "الجدول والأيقونة المتجهة",
                "جدول بـ`caption` و`<colgroup>` و`scope` داخل حاوية تمرير + `<svg>` متاح",
                "20",
              ],
              cellsEn: [
                "Table & vector graphic",
                "Scrollable `<table>` with `caption`, `<colgroup>`, `scope` + accessible `<svg>`",
                "20",
              ],
            },
            {
              cellsAr: [
                "التفاعل الأصلي",
                'أكورديون `<details name>` + نافذة `<dialog>` بـ`showModal()` و`method="dialog"`',
                "25",
              ],
              cellsEn: [
                "Native interactivity",
                '`<details name>` accordion + `showModal()` `<dialog>` with `method="dialog"`',
                "25",
              ],
            },
            {
              cellsAr: [
                "النموذج والأمن والإتاحة",
                "نموذج `POST` مع `<label>`، `autocomplete`، `<fieldset>`، `<datalist>`، `<meter>`، وروابط `noopener noreferrer`",
                "30",
              ],
              cellsEn: [
                "Form, security & a11y",
                "`POST` form with `<label>`, `autocomplete`, `<fieldset>`, `<datalist>`, `<meter>`, and `noopener noreferrer` links",
                "30",
              ],
            },
          ],
        },
      },
    ],
    playgroundCode: `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <title>معسكر هندسة الويب — المشروع الختامي لمقرر HTML</title>
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.75; color: #0f172a; background: #f8fafc; }
      header, footer { background: #fff; border-bottom: 1px solid #dbe3ef; padding: 1rem 1.5rem; }
      nav ul { display: flex; flex-wrap: wrap; gap: 1rem; list-style: none; padding: 0; margin: 0.5rem 0 0; }
      main { max-width: 56rem; margin: 0 auto; padding: 1.5rem; display: grid; gap: 1.5rem; }
      section { background: #fff; border: 1px solid #dbe3ef; border-radius: 10px; padding: 1.25rem; }
      table { width: 100%; border-collapse: collapse; table-layout: fixed; margin-top: 0.75rem; }
      th, td { border: 1px solid #dbe3ef; padding: 0.6rem; text-align: start; }
      .col-accent { background: #eef4ff; }
      details { border: 1px solid #dbe3ef; border-radius: 8px; padding: 0.65rem 0.9rem; margin-top: 0.5rem; }
      summary { cursor: pointer; font-weight: bold; }
      form { display: grid; gap: 0.85rem; }
      label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
      input, select { width: 100%; padding: 0.55rem 0.75rem; border: 1px solid #cbd5e1; border-radius: 6px; }
      button { padding: 0.6rem 1.1rem; border-radius: 6px; border: 1px solid #2563eb; background: #2563eb; color: #fff; font-weight: bold; cursor: pointer; }
      dialog { border: 1px solid #cbd5e1; border-radius: 10px; padding: 1.25rem; max-width: 26rem; }
    </style>
  </head>
  <body>
    <a href="#main-content">تخطّي إلى المحتوى الرئيسي</a>

    <header>
      <div style="display:flex;align-items:center;gap:0.6rem">
        <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
          <rect width="28" height="28" rx="6" fill="#2563eb" />
          <path d="M8 14l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <strong>معسكر هندسة الويب — أكاديمية سند</strong>
      </div>
      <nav aria-label="التنقل الرئيسي">
        <ul>
          <li><a href="#curriculum">المنهج</a></li>
          <li><a href="#faq">الأسئلة الشائعة</a></li>
          <li><a href="#register">التسجيل</a></li>
        </ul>
      </nav>
    </header>

    <main id="main-content">
      <article>
        <h1>مرحلة التخرج: HTML الجامعي</h1>
        <p>يجمع هذا النموذج العملي كل معايير <strong>HTML5</strong> والإتاحة والأمن في صفحة واحدة.</p>
        <p>
          <label for="bootcamp-progress">اكتمال مسار HTML:</label>
          <progress id="bootcamp-progress" value="28" max="28">100%</progress>
          <span>28 / 28 درسًا</span>
        </p>
        <button type="button" id="open-rubric">عرض شروط الشهادة</button>
      </article>

      <section id="curriculum" aria-labelledby="curr-title">
        <h2 id="curr-title">خطة المسارات</h2>
        <div role="region" aria-labelledby="curr-cap" tabindex="0" style="overflow-x:auto">
          <table>
            <caption id="curr-cap">جدول الوحدات الأربع لمقرر HTML</caption>
            <colgroup>
              <col style="width: 45%">
              <col style="width: 25%">
              <col class="col-accent" style="width: 30%">
            </colgroup>
            <thead>
              <tr>
                <th scope="col">الوحدة</th>
                <th scope="col">عدد الدروس</th>
                <th scope="col">التركيز الهندسي</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">1. الأساسيات والنصوص</th><td>6</td><td>DOM، UTF-8، وأمن الروابط</td></tr>
              <tr><th scope="row">2. الوسائط والنماذج</th><td>7</td><td>CLS، WCAG، وCSRF</td></tr>
              <tr><th scope="row">3. التضمين والمشاريع</th><td>8</td><td>Sandbox، ARIA، وتطبيقان</td></tr>
              <tr><th scope="row">4. الاحتراف والختام</th><td>7</td><td>Content Models، Dialog، والتخرج</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">الأسئلة الشائعة</h2>
        <details name="bootcamp-faq" open>
          <summary>ما الخطوة التالية بعد إنهاء HTML؟</summary>
          <p>الانتقال مباشرة إلى مقرر CSS الجامعي لإتقان التخطيط والتجاوب والحركات.</p>
        </details>
        <details name="bootcamp-faq">
          <summary>هل يكفي التحقق في HTML لحماية النماذج؟</summary>
          <p>لا؛ يجب دائمًا تكرار التحقق على الخادم وتفعيل حماية CSRF.</p>
        </details>
      </section>

      <section id="register" aria-labelledby="reg-title">
        <h2 id="reg-title">نموذج التقديم للمرحلة التالية (CSS)</h2>
        <form action="/api/enroll" method="post">
          <div>
            <label for="learner-name">الاسم الكامل</label>
            <input id="learner-name" name="fullName" type="text" autocomplete="name" required>
          </div>
          <div>
            <label for="learner-email">البريد الإلكتروني</label>
            <input id="learner-email" name="email" type="email" autocomplete="email" required>
          </div>
          <fieldset>
            <legend>مستوى الجاهزية</legend>
            <label><input type="radio" name="ready" value="ready" checked style="width:auto"> جاهز للانتقال إلى CSS</label>
            <label><input type="radio" name="ready" value="review" style="width:auto"> سأراجع المشاريع أولًا</label>
          </fieldset>
          <button type="submit">تأكيد التقديم</button>
        </form>
      </section>
    </main>

    <dialog id="rubric-dialog">
      <h3>شروط إتمام مقرر HTML</h3>
      <p>إكمال جميع الدروس الـ28 والاختبارات والمشاريع الثلاثة وفق معايير W3C وWCAG.</p>
      <form method="dialog">
        <button type="submit">إغلاق</button>
      </form>
    </dialog>

    <footer>
      <address>
        تواصل مع الفريق الأكاديمي: <a href="mailto:academy@sanad.academy">academy@sanad.academy</a>
      </address>
      <p><small>© <time datetime="2026">2026</time> أكاديمية سند.</small></p>
    </footer>

    <script>
      const dlg = document.getElementById("rubric-dialog");
      document.getElementById("open-rubric").addEventListener("click", () => dlg.showModal());
    </script>
  </body>
</html>`,
    exercise: {
      ar: "أضف إلى بوابة التخرج في المختبر قسمًا رابعًا بعنوان «المراجع الرسمية» يضم قائمة `<dl>` للمصادر، وحقل `<datalist>` لاختيار المسار المستقبلي داخل النموذج، ثم اختبر الصفحة بالكامل بلوحة المفاتيح فقط.",
      en: "Extend the graduation portal with a `<dl>` references section and a `<datalist>` next-track input inside the form, then run a full keyboard-only pass.",
    },
    exercises: [
      {
        title: {
          ar: "توسعة التخرج: إضافة قاموس المراجع وحقل المسار المستقبلي",
          en: "Graduation extension: add a `<dl>` references section and `<datalist>` field",
        },
        prompt: {
          ar: 'اكتب قسم مراجع رسمية بـ`<dl>` يضم روابط آمنة لـWHATWG وMDN وWCAG، وأضف حقل `<input list="next-tracks">` داخل النموذج.',
          en: 'Author a `<dl>` official references section with secured links to WHATWG, MDN, and WCAG, plus a `<input list="next-tracks">` field for the form.',
        },
        hint: {
          ar: 'لا تنسَ `target="_blank" rel="noopener noreferrer"` على الروابط الخارجية و`<label for>` على الحقل الجديد.',
          en: 'Include `target="_blank" rel="noopener noreferrer"` on external links and an explicit `<label for>` on the new input.',
        },
        solution: {
          language: "HTML",
          code: '<section aria-labelledby="refs-title">\n  <h2 id="refs-title">المراجع الرسمية المعتمدة</h2>\n  <dl>\n    <dt><a href="https://html.spec.whatwg.org/" target="_blank" rel="noopener noreferrer">WHATWG HTML Living Standard</a></dt>\n    <dd>المواصفة القياسية الحية للغة HTML وخوارزميات التحليل.</dd>\n    <dt><a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer">W3C WCAG 2.2</a></dt>\n    <dd>الإرشادات الدولية لإتاحة محتوى الويب.</dd>\n  </dl>\n</section>\n\n<div>\n  <label for="next-track">المسار المستقبلي المفضّل</label>\n  <input id="next-track" name="nextTrack" list="next-tracks">\n  <datalist id="next-tracks">\n    <option value="CSS الجامعي"></option>\n    <option value="JavaScript الجامعي"></option>\n    <option value="Python وعلوم الحاسوب"></option>\n  </datalist>\n</div>',
          explanation: {
            ar: "يكتمل بذلك دمج كل تقنيات HTML5 القياسية بانسجام تام في مشروع تخرج جاهز للانتقال إلى CSS.",
            en: "Completes a cohesive, spec-compliant HTML5 graduation portal ready for the CSS track.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "بإنهاء الدروس الـ28، أتقنت البنية الدلالية، شجرة DOM والإتاحة، الوسائط المتجاوبة، النماذج الآمنة، العزل الأمني، والعناصر التفاعلية الحديثة.",
        "أنت الآن جاهز للانتقال إلى مقرر **CSS الجامعي** لبناء تخطيطات وتجارب بصرية احترافية فوق هذه البنية الصلبة.",
      ],
      en: [
        "Across all 28 lessons, you mastered semantic architecture, DOM & accessibility, responsive media, secure forms, sandboxing, and native interactive primitives.",
        "You are now ready to move to the **University CSS track** to style and lay out these solid semantic foundations.",
      ],
    },
    quiz: [
      {
        questionAr:
          "أيّ تسلسل يُمثّل الترتيب الصحيح لإنشاء صفحة إنتاجية من الصفر؟",
        questionEn:
          "Which workflow represents the proper order for engineering a production web page?",
        optionsAr: [
          "كتابة CSS أولًا ثم اختيار عناصر `<div>` عشوائيًا",
          "بناء HTML الدلالي الصالح والمتاح واختباره بلوحة المفاتيح وبدون CSS، ثم إضافة طبقة CSS، ثم تحسين التفاعل بـJavaScript",
          "كتابة كل الصفحة عبر `innerHTML` في JavaScript",
          "استخدام `<table>` لتقسيم أعمدة الصفحة ثم إضافة الصور",
        ],
        optionsEn: [
          "Write CSS first, then sprinkle random `<div>` wrappers",
          "Build valid semantic, accessible HTML (verified keyboard-only & no-CSS), layer CSS presentation, then progressively enhance with JavaScript",
          "Generate the entire document with `innerHTML`",
          "Lay out columns using `<table>` first",
        ],
        answer: 1,
        explanationAr:
          "التحسين التدريجي (`Progressive Enhancement`) يبدأ دائمًا ببنية HTML دلالية متينة تعمل للجميع قبل إضافة CSS وJavaScript.",
        explanationEn:
          "`Progressive Enhancement` always starts from resilient semantic HTML before layering CSS and JavaScript.",
      },
      {
        questionAr:
          'في المشروع الختامي، لماذا وُضع `aria-hidden="true"` على أيقونة الشعار `<svg>` بجانب اسم «معسكر هندسة الويب»؟',
        questionEn:
          'In the final capstone, why does the logo `<svg>` next to the visible site name have `aria-hidden="true"`?',
        optionsAr: [
          "لإخفاء الأيقونة عن جميع المستخدمين بصريًا",
          "لأن النص المجاور يعبّر بالفعل عن اسم المعسكر فتكون الأيقونة زخرفية ولا نريد تكرارًا في قارئ الشاشة",
          "لأن `<svg>` لا يعمل داخل `<header>` بدونها",
          "لتسريع تحميل خطوط الصفحة",
        ],
        optionsEn: [
          "To hide the icon visually from everyone",
          "Because the adjacent text already names the brand, making the icon decorative so screen readers avoid noise",
          "Because `<svg>` fails in `<header>` without it",
          "To speed up font loading",
        ],
        answer: 1,
        explanationAr:
          'الأيقونات المرافقة لنص صريح زخرفية؛ إخفاؤها عن شجرة الإتاحة بـ`aria-hidden="true"` يبقي النطق نظيفًا. أما الإخفاء البصري فلا يحدث؛ aria-hidden يخص شجرة الإتاحة فقط.',
        explanationEn:
          'Icons paired with explicit text are decorative; `aria-hidden="true"` keeps screen-reader output clean. Nothing is hidden visually; aria-hidden affects only the accessibility tree.',
      },
      {
        questionAr:
          "ما الجمع الأمني الصحيح الذي طبّقناه عبر مقرر HTML لحماية النماذج والروابط والتضمين؟",
        questionEn:
          "Which security trio from the HTML track protects forms, external links, and embeds?",
        optionsAr: [
          '`GET` لكلمات المرور + `target="_blank"` وحدها + `allow-scripts allow-same-origin`',
          '`POST` مع تحقق الخادم و`CSRF` + `rel="noopener noreferrer"` والتحقق من البروتوكول + `iframe sandbox` بأقل صلاحية و`CSP frame-ancestors`',
          'تخزين الصلاحيات في `data-*` + `disabled="false"`',
          "إزالة `<!doctype html>`",
        ],
        optionsEn: [
          '`GET` for passwords + bare `target="_blank"` + `allow-scripts allow-same-origin`',
          '`POST` with server validation & `CSRF` + `rel="noopener noreferrer"` & protocol allowlisting + least-privilege `sandbox` & `CSP frame-ancestors`',
          'Storing roles in `data-*` + `disabled="false"`',
          "Omitting `<!doctype html>`",
        ],
        answer: 1,
        explanationAr:
          "هذه الممارسات تشكل الأساس الأمني المتكامل لكل مهندس واجهات أمامية محترف.",
        explanationEn:
          "Together these form the essential frontend HTML security baseline for production web apps.",
      },
      {
        questionAr:
          "ما العنصران الأصليان في HTML5 اللذان قدّما الأكورديون والنافذة الشرطية (Modal) في المشروع الختامي دون مكتبات خارجية؟",
        questionEn:
          "Which two native HTML5 elements powered the accordion and modal in the final capstone with zero external libraries?",
        optionsAr: [
          "`<div>` و`<span>`",
          '`<details name="...">` و`<dialog>` مع `showModal()`',
          "`<iframe>` و`<object>`",
          "`<marquee>` و`<center>`",
        ],
        optionsEn: [
          "`<div>` and `<span>`",
          '`<details name="...">` and `<dialog>` with `showModal()`',
          "`<iframe>` and `<object>`",
          "`<marquee>` and `<center>`",
        ],
        answer: 1,
        explanationAr:
          "العناصر التفاعلية الأصلية في HTML الحديثة تقلّل JavaScript وتمنحك إتاحة مدمجة وموثوقة.",
        explanationEn:
          "Modern native HTML interactive elements cut JavaScript bloat while delivering built-in accessibility.",
      },
    ],
  },
];
