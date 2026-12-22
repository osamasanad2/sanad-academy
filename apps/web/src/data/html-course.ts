import type { HtmlLesson } from "@/data/courses/html/types";
import { htmlUnit1Lessons } from "@/data/courses/html/unit-1-foundations";
import { htmlUnit2Lessons } from "@/data/courses/html/unit-2-structure-media";
import { htmlUnit3Lessons } from "@/data/courses/html/unit-3-advanced-projects";

export type { HtmlLesson };

export const htmlLessons: HtmlLesson[] = [
  ...htmlUnit1Lessons,
  ...htmlUnit2Lessons,
  ...htmlUnit3Lessons,
  {
    slug: "html-classes-ids",
    title: {
      ar: "الفئات والمعرفات وخصائص البيانات",
      en: "Classes, IDs, and data attributes",
    },
    description: {
      ar: "تعريف هوية وفئات ومعلومات بيانات مخصصة تربط HTML بـCSS وJavaScript.",
      en: "Use identities, reusable classes, and custom data attributes with HTML, CSS, and JavaScript.",
    },
    duration: "22 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/HTML/How_to/Use_data_attributes",
    objectives: {
      ar: [
        "الفرق بين id وclass وdata-*",
        "الوصول إلى dataset في JavaScript",
        "استخدام data-* في selectors وCSS",
      ],
      en: [
        "Distinguish id, class, and data-*",
        "Read dataset from JavaScript",
        "Use data-* in CSS selectors",
      ],
    },
    sections: [
      {
        title: { ar: "هوية وفئة", en: "Identity and class" },
        body: {
          ar: "`id` هوية فريدة للعنصر وتستعمل للـanchors والـDOM وARIA; `class` مجموعة يمكن مشاركتها بين عدة عناصر.",
          en: "`id` uniquely identifies an element for anchors, DOM, and ARIA; `class` is reusable across elements.",
        },
        code: '<article id="lesson-html" class="lesson-card">...</article>',
      },
      {
        title: { ar: "خصائص البيانات", en: "Data attributes" },
        body: {
          ar: "يخزن `data-*` معلومات إضافية مرتبطة بعنصر ولا يجب أن يحل محل الحقول الدلالية. تصلها JavaScript عبر `dataset`.",
          en: "`data-*` stores extra element-specific information and should not replace semantics. JavaScript reads it via `dataset`.",
        },
        code: '<button data-status="draft">حفظ</button>\n<script>\n  const button = document.querySelector("button");\n  console.log(button.dataset.status);\n</script>',
      },
    ],
    exercise: {
      ar: "أنشئ بطاقة درس لها id وفئة وحالتان data-status وdata-level، واقرأهما بـJavaScript.",
      en: "Create a lesson card with id, class, data-status, and data-level, then read them with JavaScript.",
    },
  },
  {
    slug: "html-block-inline",
    title: { ar: "عناصر Block وInline", en: "Block and inline elements" },
    description: {
      ar: "فهم أنماط الترتيب الطبيعية للعناصر ومدى احتواءها.",
      en: "Understand normal element flow and valid content categories.",
    },
    duration: "18 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Content_categories",
    objectives: {
      ar: [
        "الفرق القديم بين block وinline",
        "فهم content categories الحديثة",
        "اختيار عنصر دلالي صالح",
      ],
      en: [
        "Distinguish flow and phrasing concepts",
        "Understand modern content categories",
        "Choose valid semantic elements",
      ],
    },
    sections: [
      {
        title: { ar: "الفئات الحديثة", en: "Modern content categories" },
        body: {
          ar: "المواصفة الحديثة تصنف العناصر في فئات مثل Flow وPhrasing وInteractive وMetadata بدلاً من الاعتماد فقط على Block وInline. مثلًا `div` عنصر Flow و`span` Phrasing.",
          en: "HTML defines categories such as Flow, Phrasing, Interactive, and Metadata rather than only block and inline. `div` is flow content and `span` is phrasing content.",
        },
        code: "<div><p>فقرة داخل Flow</p></div>\n<p>نص <span>داخل phrasing</span> طبيعي.</p>",
      },
      {
        title: { ar: "نماذج احتواء صالحة", en: "Valid content models" },
        body: {
          ar: "لا يجوز وضع `h1` أو `p` داخل روابط أو عناصر phrasing فقط عندما تمنع مواصفة العنصر ذلك. استخدام العنصر الصحيح يحسن التحقق والدلالة.",
          en: "Do not place block-only structures inside phrasing-only elements when the content model forbids it. Valid nesting improves semantics and validation.",
        },
        code: '<a href="/course">\n  <article><h2>دورة HTML</h2></article>\n</a>',
      },
    ],
    exercise: {
      ar: "اصنف 10 عناصر HTML إلى metadata وflow وphrasing وinteractive واختبر nesting فيها.",
      en: "Classify ten HTML elements as metadata, flow, phrasing, or interactive and validate their nesting.",
    },
  },
  {
    slug: "html-responsive",
    title: { ar: "HTML متجاوب وViewport", en: "Responsive HTML and viewport" },
    description: {
      ar: "تهيئة المستند للأجهزة ومحتوى المتصفح المتجاوب.",
      en: "Configure documents for device layouts and responsive browser content.",
    },
    duration: "20 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Mobile",
    objectives: {
      ar: ["استخدام meta viewport", "اختيار صور متجاوبة", "فهم المقياس العرضي"],
      en: [
        "Use meta viewport",
        "Choose responsive images",
        "Understand viewport scaling",
      ],
    },
    sections: [
      {
        title: { ar: "Viewport", en: "Viewport" },
        body: {
          ar: 'يطلب `meta name="viewport" content="width=device-width, initial-scale=1"` أن يتطابق عرض التخطيط مع عرض الجهاز ويمنع قياسًا خاطئًا افتراضيًا.',
          en: "A viewport meta tag matching width to device-width prevents misleading default scaling on mobile.",
        },
        code: '<meta name="viewport" content="width=device-width, initial-scale=1">',
      },
      {
        title: { ar: "محتوى متجاوب", en: "Responsive content" },
        body: {
          ar: "اجعل الصور مرنة بـ`max-width: 100%` واستخدم `picture` و`srcset` لتقديم أحجام مناسبة دون التضحية بالجودة.",
          en: "Make images fluid and use `picture` and `srcset` to deliver suitable sizes.",
        },
        code: '<picture>\n  <source media="(max-width: 600px)" srcset="mobile.webp" type="image/webp">\n  <img src="desktop.webp" alt="كورس HTML">\n</picture>',
      },
    ],
    exercise: {
      ar: "حوّل صفحة ثابتة إلى صفحة بها viewport وصورة متجاوبة وتخطيط لا يتجاوز العرض.",
      en: "Convert a fixed page to use viewport and responsive image candidates.",
    },
  },
  {
    slug: "html-entities-symbols",
    title: {
      ar: "الرموز والكيانات والتشفير",
      en: "Entities, symbols, and character encoding",
    },
    description: {
      ar: "كتابة رموز عربية ولاتينية وHTML Entities وUnicode بطريقة صحيحة.",
      en: "Write Arabic, Latin, HTML entities, and Unicode characters correctly.",
    },
    duration: "18 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Glossary/Character_set",
    objectives: {
      ar: [
        "استخدام UTF-8",
        "تشفير الرموز المحجوزة",
        "كتابة رمز رياضي أو emoji صحيح",
      ],
      en: [
        "Use UTF-8",
        "Encode reserved characters",
        "Write mathematical symbols or emoji",
      ],
    },
    sections: [
      {
        title: { ar: "UTF-8", en: "UTF-8" },
        body: {
          ar: 'يجب أن يصرح المستند بـ`meta charset="utf-8"` ويُحفظ الملف بنفس الترميز لدعم العربية والرموز.',
          en: "A document should declare UTF-8 and be saved with that encoding for Arabic and symbols.",
        },
        code: '<meta charset="utf-8">\n<p>أكاديمية سند — HTML &amp; CSS</p>',
      },
      {
        title: { ar: "Entities", en: "Entities" },
        body: {
          ar: "تعبر entities مثل `&lt;` و`&gt;` و`&amp;` عن الرموز المحجوزة، ويجب أن تطابقها يدويًا عند كتابة النص البرمجي الظاهر.",
          en: "Entities such as `&lt;`, `&gt;`, and `&amp;` represent reserved characters in visible text.",
        },
        code: "<p>علامة أقل: &lt;</p>\n<p>علامة أكبر: &gt;</p>\n<p>علامة &: &amp;</p>\n<p>علامة يورو: &euro;</p>",
      },
    ],
    exercise: {
      ar: "أنشئ فقرة عربية تحوي HTML محجوزًا وعملات رموز وemoji وتأكد أن UTF-8 يعمل.",
      en: "Create Arabic text containing reserved HTML, currency symbols, and emoji.",
    },
  },
  {
    slug: "html-details-dialog-template",
    title: {
      ar: "العناصر التفاعلية والقوالب",
      en: "Details, dialog, and templates",
    },
    description: {
      ar: "إضافة واجهات HTML تفاعلية أصلية وHTML قابل لإعادة الاستخدام.",
      en: "Add native interactive UI and reusable HTML templates.",
    },
    duration: "24 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details",
    objectives: {
      ar: [
        "استخدام details وsummary",
        "فتح Modal بـdialog",
        "نسخ template DOM",
      ],
      en: [
        "Use details and summary",
        "Open modal with dialog",
        "Clone template DOM",
      ],
    },
    sections: [
      {
        title: { ar: "تفاصيل قابلة للطي", en: "Disclosure widget" },
        body: {
          ar: "يوفر `details` و`summary` عنصر كشف native لا يحتاج JavaScript للتكبير والتصغير.",
          en: "`details` and `summary` provide native disclosure without JavaScript.",
        },
        code: "<details>\n  <summary>عرض الأسئلة الشائعة</summary>\n  <p>المحتوى مخفي إلى أن يُفتح الملخص.</p>\n</details>",
      },
      {
        title: { ar: "Dialog والقوالب", en: "Dialog and templates" },
        body: {
          ar: "`dialog` يمثل نافذة حوار native ويُعرض بـshowModal، بينما يحتفظ `template` بعلامات غير مترجمة حتى تستنسخ في JavaScript.",
          en: "`dialog` represents native dialog UI and `template` stores markup for later cloning.",
        },
        code: '<dialog id="lesson-dialog"><p>مرحبًا بالدرس</p><button>إغلاق</button></dialog>\n<template id="card-template"><article>بطاقة درس</article></template>',
      },
    ],
    exercise: {
      ar: "أنشئ قسم FAQ يطوي ويُعرض وقالب بطاقة يُنسخ بأسماء دروس متعددة.",
      en: "Build a collapsible FAQ and clone a card template for several lessons.",
    },
  },
  {
    slug: "html-validation-best-practices",
    title: {
      ar: "التحقق والممارسات النهائية",
      en: "Validation and final HTML practices",
    },
    description: {
      ar: "مراجعة صحة HTML والأداء والإتاحة وقواعد المواصفة قبل التسليم.",
      en: "Review HTML validity, performance, accessibility, and specification practices.",
    },
    duration: "30 دقيقة",
    source: "https://html.spec.whatwg.org/multipage/",
    objectives: {
      ar: [
        "تحقق من parser والـDOM",
        "استخدم أدوات W3C وWHATWG",
        "مراجعة احتواء النطاقات والتسمية",
      ],
      en: [
        "Validate parsing and DOM",
        "Use W3C and WHATWG references",
        "Review nesting and naming",
      ],
    },
    sections: [
      {
        title: { ar: "التحقق الرسمي", en: "Official validation" },
        body: {
          ar: "استعمل validator.w3.org وMDN وWHATWG. لا يعتمد بناء الدليل على validator وحده؛ اختبر Keyboard وScreen Readers والمتصفحات.",
          en: "Use the W3C validator, MDN, and WHATWG. Validation alone does not prove accessibility or behavior.",
        },
        code: '<!-- استخدم https://validator.w3.org/ للتحقق -->\n<!doctype html>\n<html lang="ar" dir="rtl">...</html>',
      },
      {
        title: { ar: "ممارسات التسليم", en: "Delivery checklist" },
        body: {
          ar: "راجع `lang` و`dir` و`meta` وalt وlabels وHeadings وlinks وiframe وmedia والتسلسل الهرمي قبل التسليم.",
          en: "Review lang, dir, meta, alt, labels, headings, links, iframe, media, and heading hierarchy before delivery.",
        },
        code: "<main>\n  <h1>عنوان واضح</h1>\n  <section><h2>قسم واضح</h2><p>محتوى دلالي.</p></section>\n</main>",
      },
    ],
    exercise: {
      ar: "مرّر مشروعك عبر validator وأداة Keyboard وخصص تقريرًا بجميع الأخطاء التي أصلحتها.",
      en: "Run the project through validation, keyboard testing, and report each issue fixed.",
    },
  },
  {
    slug: "html-project",
    title: { ar: "مشروع HTML كامل", en: "Complete HTML project" },
    description: {
      ar: "دمج بنية الصفحة والنماذج والجداول والصور والإتاحة في مشروع واحد.",
      en: "Combine page structure, forms, tables, images, and accessibility in one project.",
    },
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website",
    objectives: {
      ar: [
        "بناء صفحة شخصية أو أكاديمية",
        "استخدام Semantics وAccessibility",
        "اختبار الصفحة في المتصفح",
      ],
      en: [
        "Build a profile or academy page",
        "Use semantics and accessibility",
        "Test in a browser",
      ],
    },
    sections: [
      {
        title: { ar: "خطة المشروع", en: "Project plan" },
        body: {
          ar: "ابدأ بتحديد الجمهور والمحتوى ثم ارسم بنية الرأس والمحتوى الرئيسي والمقالات والنماذج والتذييل قبل الكتابة.",
          en: "Define audience and content, then plan header, main content, articles, forms, and footer before coding.",
        },
        code: "<header>شعار وتنقل</header>\n<main>\n  <article>مقال رئيسي</article>\n  <aside>محتوى إضافي</aside>\n</main>\n<footer>معلومات الصفحة</footer>",
      },
      {
        title: { ar: "قائمة مراجعة الجودة", en: "Quality checklist" },
        body: {
          ar: "راجع عنوان المستند والـlang والـdir وhierarchy والعناوين البديلة والروابط والنموذج والـkeyboard.",
          en: "Review title, lang, dir, heading hierarchy, alt text, links, form labels, and keyboard access.",
        },
        code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>مشروعي</title></head>\n  <body><main><h1>مشروعي الأول</h1></main></body>\n</html>',
      },
    ],
    exercise: {
      ar: "أنشئ صفحة أكاديمية كاملة تتضمن مقالًا وصورًا وجدولًا ونموذجًا وتخطيطًا دلاليًا.",
      en: "Create a complete academy page with article, images, table, form, and semantic layout.",
    },
  },
];
