import type { HtmlLesson } from "@/data/courses/html/types";

export const htmlUnit4Part1: HtmlLesson[] = [
  {
    slug: "html-classes-ids",
    title: {
      ar: "الفئات والمعرفات وسمات البيانات المخصصة (`data-*`)",
      en: "Classes, IDs, and custom data attributes (`data-*`)",
    },
    description: {
      ar: "بناء جسر نظيف بين HTML وCSS وJavaScript: قواعد تفرد `id` وأثره على `Specificity` وARIA، إعادة استخدام `class`، وتخزين البيانات الهيكلية عبر `data-*` وقراءتها بـ`element.dataset` دون تسريب أسرار.",
      en: "Build a clean bridge between HTML, CSS, and JavaScript: `id` uniqueness and ARIA/specificity implications, reusable `class` tokens, and custom `data-*` attributes read via `element.dataset` without exposing secrets.",
    },
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/HTML/How_to/Use_data_attributes",
    prerequisites: {
      ar: ["فهم السمات العامة (`Global Attributes`) وبنية شجرة DOM."],
      en: ["Understanding of HTML `Global Attributes` and DOM structure."],
    },
    objectives: {
      ar: [
        "التمييز المعماري الدقيق بين استخدامات `id` و`class` و`data-*`.",
        "تحويل أسماء سمات `data-kebab-case` إلى خصائص `element.dataset.camelCase` في JavaScript واستهدافها في CSS.",
        "تجنب تخزين البيانات الحساسة أو استبدال العناصر الدلالية الأصلية بسمات `data-*`.",
      ],
      en: [
        "Distinguish the architectural roles of `id`, `class`, and `data-*`.",
        "Map `data-kebab-case` attributes to `element.dataset.camelCase` in JavaScript and target them in CSS.",
        "Avoid storing sensitive data in `data-*` or using `data-*` to replace standard semantic/ARIA attributes.",
      ],
    },
    sections: [
      {
        title: {
          ar: "الفرق المعماري بين `id` و`class` وسمات `data-*`",
          en: "Architectural boundaries among `id`, `class`, and `data-*`",
        },
        body: {
          ar: "متى تحتاج إلى معرف فريد، ومتى تستخدم فئة قابلة لإعادة الاستخدام، ومتى تخزن حالة في `data-*`.",
          en: "Choosing unique IDs, reusable classes, and custom data attributes purposefully.",
        },
        paragraphs: {
          ar: [
            "سمة **`id`** هي هوية **فريدة تمامًا على مستوى المستند كله**؛ تُستخدم لثلاث وظائف محورية: الروابط الداخلية (`#section`)، وربط الإتاحة (`<label for>` و`aria-labelledby` و`aria-describedby`)، والوصول السريع من JavaScript. أما في CSS فيُفضّل تجنّب التنسيق بمحدد `#id` قدر الإمكان لأن أولويته (`Specificity`) مرتفعة جدًا فتصعب إعادة الاستخدام والتعديل لاحقًا.",
            'سمة **`class`** تقبل قائمة فئات مفصولة بمسافات (`class="card card-featured"`) يمكن مشاركتها بين عشرات العناصر، وهي الواجهة الأساسية لتصميم الأنماط القابلة للتوسع في CSS.',
            'سمات **`data-*`** تسمح بإرفاق بيانات مخصصة خاصة بالتطبيق (مثل `data-lesson-id="22"` أو `data-theme="dark"`) دون اختراع سمات غير قياسية. في JavaScript، تتحول الشرطات تلقائيًا إلى `camelCase` عبر كائن **`dataset`** (`data-lesson-id` تصبح `el.dataset.lessonId`)، كما يمكن استهدافها في CSS بـ`[data-status="completed"]`.',
          ],
          en: [
            "**`id`** must be **strictly unique document-wide** and serves three primary jobs: fragment anchors (`#section`), accessibility wiring (`<label for>`, `aria-labelledby`, `aria-describedby`), and targeted JS hooks. Avoid styling with `#id` selectors in CSS because high specificity hurts reuse.",
            '**`class`** accepts space-separated tokens (`class="card card-featured"`) shared across any number of elements—the primary hook for scalable CSS.',
            '**`data-*`** attaches custom application metadata (`data-lesson-id="22"`, `data-theme="dark"`) cleanly within the HTML5 spec. JavaScript converts kebab-case names to camelCase on **`element.dataset`** (`data-lesson-id` → `el.dataset.lessonId`), and CSS matches them via `[data-status="completed"]`.',
          ],
        },
        code: '<article id="lesson-22" class="lesson-card" data-course="html" data-lesson-number="22" data-status="active">\n  <h2>الفئات والمعرفات وdata-*</h2>\n  <button type="button" id="toggle-btn">تبديل الحالة</button>\n</article>\n<script>\n  const card = document.getElementById("lesson-22");\n  const btn = document.getElementById("toggle-btn");\n  console.log("Course:", card.dataset.course, "Number:", card.dataset.lessonNumber);\n  btn.addEventListener("click", () => {\n    card.dataset.status = card.dataset.status === "active" ? "completed" : "active";\n    console.log("New status:", card.dataset.status);\n  });\n</script>',
        expectedOutput: "[يظهر] الفئات والمعرفات وdata-* [تبديل الحالة]\nوحدة التحكم: Course: html Number: 22\nالنقر ← New status: completed ثم active بالتناوب",
        table: {
          title: {
            ar: "مقارنة `id` و`class` و`data-*`",
            en: "Comparing `id`, `class`, and `data-*`",
          },
          headers: {
            ar: ["السمة", "التكرار في الصفحة", "الاستخدام المثالي"],
            en: ["Attribute", "Uniqueness", "Ideal usage"],
          },
          rows: [
            {
              cellsAr: [
                "`id`",
                "فريد مرة واحدة فقط",
                "المراسي `#id`، ربط `<label>` و`ARIA`.",
              ],
              cellsEn: [
                "`id`",
                "Strictly unique",
                "`#id` fragments, `<label>` and `ARIA` wiring.",
              ],
            },
            {
              cellsAr: [
                "`class`",
                "قابل للتكرار والتعدد",
                "تنسيق CSS القابل لإعادة الاستخدام.",
              ],
              cellsEn: [
                "`class`",
                "Reusable, multiple tokens",
                "Reusable CSS styling hooks.",
              ],
            },
            {
              cellsAr: [
                "`data-*`",
                "قابل للتكرار على أي عنصر",
                "حالات وبيانات مخصصة لـJS أو سمات ثيم (`data-theme`).",
              ],
              cellsEn: [
                "`data-*`",
                "Reusable on any element",
                "Custom JS metadata and state/theme hooks (`data-theme`).",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تضع أسرارًا أو صلاحيات في `data-*`",
            en: "Never store secrets or authorization decisions in `data-*`",
          },
          body: {
            ar: 'كل سمة `data-*` مرئية ومكشوفة تمامًا في HTML ويمكن لأي مستخدم تعديلها في `DevTools` (مثل تغيير `data-role="student"` إلى `"admin"` أو تعديل `data-price`). لا تضع رموز API أو قرارات صلاحية أو أسعار نهائية في `data-*` — تحقق دائمًا من الصلاحيات والأسعار على الخادم.',
            en: 'Every `data-*` attribute is completely visible and user-editable in `DevTools` (anyone can flip `data-role="student"` to `"admin"` or edit `data-price`). Never put API tokens, access control flags, or trusted prices in `data-*`—always enforce them on the server.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استبدال <time> أو ARIA بسمات data-*",
          en: "Replacing <time> or ARIA with data-* attributes",
        },
        body: {
          ar: "قارئات الشاشة ومحركات البحث **تتجاهل** سمات `data-*` لأنها مخصصة لتطبيقك فقط. لا تكتب `data-date` بدل `<time datetime>`، ولا `data-label` بدل `aria-label`.",
          en: "Screen readers and search engines ignore `data-*` attributes completely. Never replace `<time datetime>` or `aria-label` with `data-*`.",
        },
      },
    ],
    exercise: {
      ar: "ابنِ بطاقة مقرر تحمل `id` فريدًا و`class` وسمتي `data-track` و`data-completion` وزرًا يحدث `dataset.completion` ويطبع النتيجة في Console.",
      en: "Create a course card with unique `id`, `class`, `data-track`, and `data-completion` plus a button that updates `dataset.completion` and logs to Console.",
    },
    exercises: [
      {
        title: {
          ar: "ربط سمة `data-*` بحالة CSS وتفاعل `dataset` في JavaScript",
          en: "Drive CSS state and JS `dataset` updates from `data-*`",
        },
        prompt: {
          ar: 'أنشئ بطاقة درس يتغير لون حدودها عبر محدد CSS `[data-done="true"]` عند الضغط على زر يقلب `card.dataset.done` ويطبع الحالة الجديدة في Console.',
          en: 'Build a lesson card whose border color updates via `[data-done="true"]` when a button toggles `card.dataset.done` and logs the state.',
        },
        hint: {
          ar: 'تذكّر أن قيم `dataset` دائمًا سلاسل نصية (`"true"` و`"false"`) وليست قيمًا منطقية `boolean`.',
          en: 'Remember `dataset` values are always strings (`"true"` / `"false"`), never raw booleans.',
        },
        solution: {
          language: "HTML",
          code: '<style>\n  .lesson { border: 2px solid #cbd5e1; border-radius: 8px; padding: 1rem; }\n  .lesson[data-done="true"] { border-color: #166534; background: #dcfce7; }\n</style>\n<article id="card-1" class="lesson" data-lesson-slug="html-classes-ids" data-done="false">\n  <h3>الفئات والمعرفات</h3>\n  <button id="mark-btn" type="button">تحديد كمكتمل</button>\n</article>\n<script>\n  const card = document.getElementById("card-1");\n  document.getElementById("mark-btn").addEventListener("click", () => {\n    const next = card.dataset.done === "true" ? "false" : "true";\n    card.dataset.done = next;\n    console.log(card.dataset.lessonSlug, "done =", next);\n  });\n</script>',
          explanation: {
            ar: 'تحوّلت `data-lesson-slug` إلى `dataset.lessonSlug`، وتفاعل CSS تلقائيًا مع تغيير السمة عبر `[data-done="true"]`.',
            en: '`data-lesson-slug` maps to `dataset.lessonSlug`, and CSS automatically responds to `[data-done="true"]`.',
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "`id` فريد للمراسي والإتاحة، `class` لإعادة استخدام التنسيق، و`data-*` لبيانات التطبيق الخاصة.",
        "تُقرأ `data-user-level` في JavaScript عبر `element.dataset.userLevel` دائمًا كسلسلة نصية.",
        "لا تخزّن أسرارًا أو قرارات أمان في `data-*` لأنها مكشوفة وقابلة للتعديل في المتصفح.",
      ],
      en: [
        "`id` is unique for fragments/a11y, `class` powers reusable styling, and `data-*` stores private app metadata.",
        "`data-user-level` maps to `element.dataset.userLevel` as a string.",
        "Never place secrets or authorization flags in `data-*`.",
      ],
    },
    glossary: [
      {
        term: "`HTMLElement.dataset`",
        definition: {
          ar: "واجهة DOM تتيح قراءة وكتابة سمات `data-*` بصيغة `camelCase` في JavaScript.",
          en: "The DOM property exposing read/write access to `data-*` attributes in `camelCase`.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          'كيف تُقرأ السمة `data-course-level="beginner"` عبر خاصية `dataset` في JavaScript؟',
        questionEn:
          'How is `data-course-level="beginner"` read via `element.dataset` in JavaScript?',
        optionsAr: [
          "`el.dataset.dataCourseLevel`",
          "`el.dataset.courseLevel`",
          "`el.dataset['course-level']`",
          "`el.data.courseLevel`",
        ],
        optionsEn: [
          "`el.dataset.dataCourseLevel`",
          "`el.dataset.courseLevel`",
          "`el.dataset['course-level']`",
          "`el.data.courseLevel`",
        ],
        answer: 1,
        explanationAr:
          "يحذف المتصفح البادئة `data-` ويحوّل كل شرطة متبوعة بحرف إلى حرف كبير (`camelCase`)، فتصبح `courseLevel`.",
        explanationEn:
          "The browser strips `data-` and converts kebab-case hyphens into `camelCase` (`courseLevel`).",
      },
      {
        questionAr:
          'ما نوع القيمة التي تُرجعها `el.dataset.count` للسمة `data-count="42"`؟',
        questionEn:
          'What JavaScript type does `el.dataset.count` return for `data-count="42"`?',
        optionsAr: ["`number`", "`string`", "`boolean`", "`object`"],
        optionsEn: ["`number`", "`string`", "`boolean`", "`object`"],
        answer: 1,
        explanationAr:
          "جميع قيم سمات HTML و`dataset` هي سلاسل نصية (`string`) دائمًا، ويلزم تحويلها بـ`Number(...)` عند إجراء حسابات.",
        explanationEn:
          "All HTML attribute and `dataset` values are strings; convert explicitly with `Number(...)` for arithmetic.",
      },
      {
        questionAr:
          'لماذا يُمنع وضع `data-is-admin="true"` للتحكم بصلاحيات حذف المستخدمين؟',
        questionEn:
          'Why must you never rely on `data-is-admin="true"` to authorize deleting users?',
        optionsAr: [
          "لأن المتصفح لا يقرأ أكثر من 3 سمات `data-*`",
          "لأن أي مستخدم يستطيع تعديل سمات DOM في `DevTools`، ويجب فحص الصلاحيات دائمًا على الخادم",
          "لأن `data-*` لا تعمل في الوضع الداكن",
          "لأن CSS يغيّر قيمتها تلقائيًا",
        ],
        optionsEn: [
          "Browsers limit elements to 3 `data-*` attributes",
          "Any user can edit DOM attributes in `DevTools`; authorization must always be enforced server-side",
          "`data-*` attributes fail in dark mode",
          "CSS mutates `data-*` values automatically",
        ],
        answer: 1,
        explanationAr:
          "الواجهة الأمامية بيئة غير موثوقة أمنيًا؛ أي سمة في HTML قابلة للتزوير في ثوانٍ، لذا تبقى الصلاحيات مسؤولية الخادم.",
        explanationEn:
          "Client HTML is untrusted and trivially editable; access control belongs strictly on the server.",
      },
      {
        questionAr: "لماذا يفضّل مهندسو CSS التنسيق عبر `.class` بدل `#id`؟",
        questionEn:
          "Why do CSS engineers prefer styling with `.class` over `#id`?",
        optionsAr: [
          "لأن `#id` لا يدعم الألوان",
          "لأن `.class` قابلة لإعادة الاستخدام وأولويتها (`Specificity`) معتدلة وسهلة الصيانة",
          "لأن `#id` محذوفة في HTML5",
          "لأن `.class` أسرع 100 مرة في الشبكة",
        ],
        optionsEn: [
          "`#id` does not support color properties",
          "`.class` is reusable with balanced specificity, keeping stylesheets maintainable",
          "`#id` was removed from HTML5",
          "`.class` downloads 100x faster",
        ],
        answer: 1,
        explanationAr:
          "المحددات بالمعرف `#id` ترفع الأولوية بشدة وتقتصر على عنصر وحيد، بينما الفئات `.class` مرنة وقابلة للتكوين.",
        explanationEn:
          "`#id` selectors lock styles to one node with very high specificity, whereas `.class` enables modular, reusable styling.",
      },
    ],
  },
  {
    slug: "html-block-inline",
    title: {
      ar: "نماذج المحتوى الحديثة (`Content Categories`) بدل Block وInline",
      en: "Modern HTML Content Categories vs. legacy block/inline",
    },
    description: {
      ar: "لماذا استبدلت HTML5 التصنيف القديم (`Block` مقابل `Inline`) بسبع فئات محتوى دقيقة (`Metadata`, `Flow`, `Sectioning`, `Heading`, `Phrasing`, `Embedded`, `Interactive`) ونموذج المحتوى الشفاف (`Transparent`)؟",
      en: "Why HTML5 replaced the simplistic `block` vs. `inline` split with seven precise Content Categories (`Metadata`, `Flow`, `Sectioning`, `Heading`, `Phrasing`, `Embedded`, `Interactive`) plus the `Transparent` content model.",
    },
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Content_categories",
    prerequisites: {
      ar: ["فهم بنية العناصر المتداخلة والروابط والفقرات."],
      en: ["Understanding of nested HTML elements, links, and paragraphs."],
    },
    objectives: {
      ar: [
        "التمييز بين «فئة المحتوى في HTML» (التي تحدد صلاحية التعشيش) وخاصية `display` في CSS (التي تحدد التخطيط البصري فقط).",
        "تصنيف العناصر الشائعة ضمن الفئات السبع القياسية (`Flow`, `Phrasing`, `Sectioning`, `Interactive`, إلخ).",
        "شرح نموذج المحتوى الشفاف (`Transparent Content Model`) الذي يتيح لـ`<a>` احتواء `<article>` في HTML5، ومنع تعشيش عنصرين تفاعليين.",
      ],
      en: [
        "Distinguish HTML content categories (which govern valid nesting) from CSS `display` (which governs visual layout only).",
        "Classify common elements into HTML5's seven standard content categories.",
        "Explain the `Transparent` content model (allowing `<a>` to wrap `<article>`) and the prohibition against nested interactive elements.",
      ],
    },
    sections: [
      {
        title: {
          ar: "الفرق بين `Content Categories` في HTML و`display` في CSS",
          en: "HTML Content Categories vs. CSS `display`",
        },
        body: {
          ar: "لماذا لا يجعل `span { display: block }` وضع `<div>` داخل `<span>` صالحًا في HTML!",
          en: "Why setting `display: block` on `<span>` never makes `<span><div>...</div></span>` valid HTML.",
        },
        paragraphs: {
          ar: [
            "يقع كثير من المطورين في خلط مفاهيمي بين HTML وCSS: ففي CSS يمكنك جعل `<span>` يعرض كصندوق كتلي بـ`display: block` وجعل `<div>` يعرض سطريًا بـ`display: inline`. لكن **قواعد صلاحية التداخل في HTML لا تتأثر بـCSS إطلاقًا!** فهي محكومة بـ**فئات المحتوى (`Content Categories`)** في مواصفة WHATWG.",
            "الفئات السبع الأساسية هي: **`Metadata`** (داخل `<head>` مثل `<meta>`, `<title>`, `<link>`)، **`Flow`** (معظم عناصر `<body>` تقريبًا)، **`Sectioning`** (`<article>`, `<aside>`, `<nav>`, `<section>`)، **`Heading`** (`<h1>`–`<h6>`)، **`Phrasing`** (النصوص السطرية داخل الفقرات مثل `<span>`, `<em>`, `<code>`)، **`Embedded`** (`<img>`, `<svg>`, `<video>`, `<iframe>`)، و**`Interactive`** (عناصر التفاعل مع المستخدم مثل `<a href>`, `<button>`, `<input>`, `<select>`).",
            "المفاجأة التي تجعل HTML5 مرنة جدًا هي **النموذج الشفاف (`Transparent Content Model`)**: عنصر الرابط `<a>` (وكذلك `<ins>` و`<del>`) يرث ما يُسمح به في **العنصر الأب**! فإذا وُضع `<a>` داخل `<div>` (التي تقبل `Flow`) جاز له تغليف `<article>` و`<h2>` و`<p>` كبطاقة كاملة قابلة للنقر — بشرط ألا يضم داخله أي عنصر تفاعلي آخر كـ`<button>` أو `<a>` آخر!",
          ],
          en: [
            "Developers often confuse HTML nesting validity with CSS layout: CSS can turn `<span>` into `display: block`, yet **`<span><div>...</div></span>` remains invalid HTML** because nesting rules are governed solely by WHATWG **Content Categories**.",
            "The seven core categories are: **`Metadata`** (`<meta>`, `<title>`, `<link>`), **`Flow`** (nearly all `<body>` elements), **`Sectioning`** (`<article>`, `<aside>`, `<nav>`, `<section>`), **`Heading`** (`<h1>`–`<h6>`), **`Phrasing`** (text-level markup inside paragraphs like `<span>`, `<em>`, `<code>`), **`Embedded`** (`<img>`, `<svg>`, `<video>`, `<iframe>`), and **`Interactive`** (`<a href>`, `<button>`, `<input>`, `<select>`).",
            "HTML5 also defines the **Transparent Content Model**: elements like `<a>` (and `<ins>`/`<del>`) inherit whatever content model their **parent** permits. Inside a `<div>` (Flow), `<a>` may legally wrap an `<article>`, `<h2>`, and `<p>`—provided it never nests another `Interactive` element such as `<button>` or `<a>`!",
          ],
        },
        code: '<!-- صالح في HTML5 بفضل النموذج الشفاف لـ <a> داخل Flow -->\n<a href="/ar/courses/html" style="display:block;border:1px solid #cbd5e1;padding:1rem;border-radius:8px;text-decoration:none;color:inherit">\n  <article>\n    <h2>مقرر HTML الجامعي</h2>\n    <p>28 درسًا تطبيقيًا بمستوى مرجعي شامل.</p>\n  </article>\n</a>\n\n<!-- غير صالح: عنصر تفاعلي (<button>) داخل عنصر تفاعلي (<a>) -->\n<!-- <a href="/courses"><button>افتح</button></a> -->',
        expectedOutput: "بطاقة رابط كاملة قابلة للنقر:\nمقرر HTML الجامعي\n28 درسًا تطبيقيًا بمستوى مرجعي شامل.\n← /ar/courses/html",
        table: {
          title: {
            ar: "فئات المحتوى السبع في مواصفة HTML5",
            en: "HTML5's seven standard Content Categories",
          },
          headers: {
            ar: ["الفئة", "أمثلة عناصر", "قاعدة أساسية"],
            en: ["Category", "Example elements", "Key rule"],
          },
          rows: [
            {
              cellsAr: [
                "`Metadata`",
                "`<title>`, `<meta>`, `<link>`",
                "تُضبط سلوك المستند وعلاقاته (عادةً في `<head>`).",
              ],
              cellsEn: [
                "`Metadata`",
                "`<title>`, `<meta>`, `<link>`",
                "Sets document presentation/relationships (typically in `<head>`).",
              ],
            },
            {
              cellsAr: [
                "`Flow`",
                "`<div>`, `<p>`, `<ul>`, `<section>`, `<span>`",
                "معظم العناصر التي تظهر داخل `<body>`.",
              ],
              cellsEn: [
                "`Flow`",
                "`<div>`, `<p>`, `<ul>`, `<section>`, `<span>`",
                "Most elements used inside `<body>`.",
              ],
            },
            {
              cellsAr: [
                "`Phrasing`",
                "`<span>`, `<em>`, `<strong>`, `<code>`, `<img>`",
                "المحتوى النصي السطري المسموح داخل `<p>`.",
              ],
              cellsEn: [
                "`Phrasing`",
                "`<span>`, `<em>`, `<strong>`, `<code>`, `<img>`",
                "Text-level content permitted inside `<p>`.",
              ],
            },
            {
              cellsAr: [
                "`Interactive`",
                "`<a href>`, `<button>`, `<input>`, `<details>`",
                "لا يجوز تعشيش عنصر تفاعلي داخل عنصر تفاعلي آخر.",
              ],
              cellsEn: [
                "`Interactive`",
                "`<a href>`, `<button>`, `<input>`, `<details>`",
                "Interactive elements must never nest inside each other.",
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
          ar: "وضع عناصر Flow كتلية داخل <span> أو <p> أو <button>",
          en: "Placing block-level Flow elements inside <span>, <p>, or <button>",
        },
        body: {
          ar: "العناصر `<span>` و`<p>` و`<button>` تقبل محتوى `Phrasing` فقط (لا تقبل `<div>` أو `<h2>` أو `<ul>` داخلها). التزم بـ`<span>` داخل الأزرار والفقرات.",
          en: "`<span>`, `<p>`, and `<button>` only allow `Phrasing` content—never place `<div>`, `<h2>`, or `<ul>` inside them.",
        },
      },
    ],
    exercise: {
      ar: "صنّف 8 عناصر حسب فئات المحتوى السبع، ثم أعد كتابة بطاقة فيها `<button>` داخل `<a>` إلى بنية HTML5 صالحة تمامًا.",
      en: "Classify 8 elements into HTML5 content categories and refactor an invalid `<a><button>` card into valid HTML5.",
    },
    exercises: [
      {
        title: {
          ar: "تحويل بطاقة متداخلة خاطئة إلى بنية متوافقة مع Content Categories",
          en: "Refactor invalid nested interactive markup into valid HTML5",
        },
        prompt: {
          ar: 'أصلح المقتطف التالي الذي يخالف نماذج المحتوى: `<span><div><h3>درس</h3></div></span>` و`<a href="/start"><button>ابدأ الآن</button></a>`.',
          en: 'Repair both content-model violations: `<span><div><h3>Lesson</h3></div></span>` and `<a href="/start"><button>Start now</button></a>`.',
        },
        hint: {
          ar: "استبدل `<span>` الخارجي بـ`<section>` أو `<div>`، واستبدل `<a><button>` برابط `<a>` منسّق بصريًا كزر.",
          en: 'Replace the outer `<span>` with `<section>` or `<div>`, and style `<a href="/start">` directly as a button instead of nesting `<button>`.',
        },
        solution: {
          language: "HTML",
          code: '<section>\n  <div>\n    <h3>نماذج المحتوى الحديثة</h3>\n  </div>\n  <a href="/start" style="display:inline-block;padding:0.6rem 1.2rem;background:#2563eb;color:#fff;border-radius:6px;text-decoration:none;font-weight:bold">\n    ابدأ الآن\n  </a>\n</section>',
          explanation: {
            ar: "اختفت مخالفة `Flow` داخل `Phrasing` واختفت مخالفة التداخل التفاعلي، مع الحفاظ على المظهر المطلوب بـCSS.",
            en: "Both the `Flow`-in-`Phrasing` and nested-`Interactive` violations are eliminated while keeping button styling via CSS.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "قواعد التعشيش تحكمها `Content Categories` في HTML، وليس `display` في CSS.",
        "لا تضع عنصرًا تفاعليًا داخل عنصر تفاعلي آخر (مثل `<button>` داخل `<a>`).",
        "النموذج الشفاف يسمح لـ`<a>` بتغليف كتلة `<article>` كاملة عندما يكون أبوه يسمح بـ`Flow`.",
      ],
      en: [
        "Nesting validity is dictated by HTML `Content Categories`, never by CSS `display`.",
        "Never nest interactive elements (`<button>` inside `<a>` or vice versa).",
        "The `Transparent` model lets `<a>` wrap an `<article>` inside a `Flow` parent.",
      ],
    },
    glossary: [
      {
        term: "Transparent Content Model",
        definition: {
          ar: "نموذج محتوى يرث فيه العنصر (مثل `<a>` و`<ins>` و`<del>`) قائمة العناصر المسموح باحتوائها من عنصره الأب.",
          en: "A content model where an element (`<a>`, `<ins>`, `<del>`) inherits its allowed child categories from its parent.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "إذا طبّقنا `span { display: block; }` في CSS، هل يصبح وضع `<div>` داخل `<span>` صالحًا في HTML؟",
        questionEn:
          "If CSS sets `span { display: block; }`, does placing a `<div>` inside `<span>` become valid HTML?",
        optionsAr: [
          "نعم لأن `span` أصبح عنصرًا كتليًا",
          "لا، لأن قواعد صلاحية التعشيش تحددها فئات المحتوى في HTML (`Phrasing`) ولا تتغير بـCSS",
          'نعم بشرط إضافة `role="region"`',
          "فقط داخل `<section>`",
        ],
        optionsEn: [
          "Yes, because `span` is now block-level",
          "No—HTML nesting validity is governed strictly by HTML Content Categories (`Phrasing`), unaffected by CSS",
          'Yes, if `role="region"` is added',
          "Only inside `<section>`",
        ],
        answer: 1,
        explanationAr:
          "CSS تتحكم بالعرض البصري فقط، بينما يبقى `<span>` في HTML عنصر `Phrasing` لا يجوز أن يحتوي `<div>`.",
        explanationEn:
          "CSS controls visual rendering only; in HTML `<span>` always accepts phrasing content only.",
      },
      {
        questionAr:
          'لماذا يسمح HTML5 بوضع `<article>` و`<h2>` داخل `<a href="...">` عندما يقع الرابط داخل `<div>`؟',
        questionEn:
          'Why does HTML5 allow `<article>` and `<h2>` inside `<a href="...">` when `<a>` is inside a `<div>`?',
        optionsAr: [
          "لأن `<a>` يتبع النموذج الشفاف (`Transparent Content Model`) فيرث صلاحية `Flow` من أبيه",
          "لأن `<a>` عنصر `Metadata`",
          "لأن `<h2>` عنصر `Phrasing`",
          "لا يسمح HTML5 بذلك أبدًا",
        ],
        optionsEn: [
          "`<a>` has a `Transparent` content model, inheriting `Flow` allowance from its `<div>` parent",
          "`<a>` is a `Metadata` element",
          "`<h2>` is `Phrasing` content",
          "HTML5 forbids this",
        ],
        answer: 0,
        explanationAr:
          "النموذج الشفاف يجعل `<a>` يقبل محتوى `Flow` داخل أب `Flow`، بشرط خلوّه من أي عنصر `Interactive` متداخل.",
        explanationEn:
          "The transparent content model permits `Flow` children inside `<a>` when its parent allows `Flow`, excluding nested interactive elements.",
      },
      {
        questionAr:
          "أيّ من المقتطفات التالية يُعد خطأً في نموذج المحتوى التفاعلي (`Interactive Content`)؟",
        questionEn:
          "Which snippet violates the `Interactive Content` nesting rule?",
        optionsAr: [
          '`<a href="/courses"><span>الكورسات</span></a>`',
          '`<button type="button"><strong>حفظ</strong></button>`',
          '`<a href="/courses"><button type="button">الكورسات</button></a>`',
          '`<nav><a href="/courses">الكورسات</a></nav>`',
        ],
        optionsEn: [
          '`<a href="/courses"><span>Courses</span></a>`',
          '`<button type="button"><strong>Save</strong></button>`',
          '`<a href="/courses"><button type="button">Courses</button></a>`',
          '`<nav><a href="/courses">Courses</a></nav>`',
        ],
        answer: 2,
        explanationAr:
          "كل من `<a href>` و`<button>` ينتمي لفئة `Interactive` ولا يجوز تعشيش أحدهما داخل الآخر.",
        explanationEn:
          "Both `<a href>` and `<button>` are `Interactive` content and cannot be nested inside one another.",
      },
      {
        questionAr:
          "إلى أي فئة محتوى تنتمي عناصر `<article>` و`<section>` و`<nav>` و`<aside>`؟",
        questionEn:
          "Which content category groups `<article>`, `<section>`, `<nav>`, and `<aside>`?",
        optionsAr: [
          "`Metadata`",
          "`Sectioning Content`",
          "`Embedded Content`",
          "`Void Content`",
        ],
        optionsEn: [
          "`Metadata`",
          "`Sectioning Content`",
          "`Embedded Content`",
          "`Void Content`",
        ],
        answer: 1,
        explanationAr:
          "هذه العناصر الأربعة تشكل فئة `Sectioning Content` التي تقسّم المستند إلى مناطق ومعالم دلالية.",
        explanationEn:
          "These four elements form HTML5's `Sectioning Content` category.",
      },
    ],
  },
  {
    slug: "html-responsive",
    title: {
      ar: "تهيئة HTML للتصميم المتجاوب والأجهزة المتعددة",
      en: "Responsive HTML architecture across viewports and themes",
    },
    description: {
      ar: "دور HTML في التصميم المتجاوب قبل كتابة CSS: ضبط `viewport` و`color-scheme`، الصور المتكيفة مع الوضع الداكن (`prefers-color-scheme`)، الحقول الصديقة للمس (`inputmode`)، وتفادي التمرير الأفقي غير المقصود.",
      en: "HTML's foundation for responsive design before CSS: `viewport` and `color-scheme` metadata, dark-mode-aware `<picture>` assets (`prefers-color-scheme`), touch-friendly controls, and avoiding horizontal overflow.",
    },
    duration: "55 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Mobile",
    prerequisites: {
      ar: ['إتقان `<meta name="viewport">` و`<picture>` و`srcset`.'],
      en: [
        'Familiarity with `<meta name="viewport">`, `<picture>`, and `srcset`.',
      ],
    },
    objectives: {
      ar: [
        'إعداد `<meta name="viewport">` و`<meta name="color-scheme">` و`<meta name="theme-color">` لانسجام واجهة المتصفح مع التطبيق.',
        "تبديل المخططات والصور تلقائيًا بين الوضع الفاتح والداكن باستخدام `<picture>` مع `prefers-color-scheme`.",
        "تطبيق معايير الهواتف في HTML: أبعاد مرنة، حاويات تمرير للجداول، ولوحات مفاتيح ملائمة بـ`inputmode` و`type`.",
      ],
      en: [
        'Configure `<meta name="viewport">`, `<meta name="color-scheme">`, and `<meta name="theme-color">` for seamless browser chrome.',
        "Serve dark-mode-aware diagrams natively with `<picture>` and `(prefers-color-scheme: dark)`.",
        "Apply mobile-ready HTML patterns: intrinsic aspect ratios, scrollable table wrappers, and touch-friendly `inputmode`.",
      ],
    },
    sections: [
      {
        title: {
          ar: "تجهيز `<head>` للأجهزة المحمولة والوضع الداكن (`viewport`, `color-scheme`, `theme-color`)",
          en: "Mobile & dark-mode readiness in `<head>` (`viewport`, `color-scheme`, `theme-color`)",
        },
        body: {
          ar: "ثلاثة وسوم `<meta>` تمنح تطبيقك استجابة سلسة ومتناسقة على الهاتف والحاسوب منذ اللحظة الأولى.",
          en: "Three `<meta>` tags that align layout, native form controls, and browser chrome across devices.",
        },
        paragraphs: {
          ar: [
            'إلى جانب `<meta name="viewport" content="width=device-width, initial-scale=1">`، يتيح وسم **`<meta name="color-scheme" content="light dark">`** للمتصفح تلوين عناصر النظام الأصلية (مثل أشرطة التمرير، خلفيات `<select>`، والصفحة قبل تحميل CSS) وفق وضع النظام الفاتح أو الداكن دون وميض أبيض مزعج.',
            'كما يلوّن **`<meta name="theme-color">`** (مع سمة `media`) شريط العنوان في متصفحات الهواتف ليتناغم مع هوية الموقع في كلا الوضعين الفاتح والداكن.',
            'وبالمثل، يمكنك في HTML وحده تبديل رسم توضيحي (مثل مخطط معماري بخلفية بيضاء أو داكنة) داخل **`<picture>`** عبر `<source media="(prefers-color-scheme: dark)" srcset="diagram-dark.svg">`!',
          ],
          en: [
            'Alongside `<meta name="viewport" content="width=device-width, initial-scale=1">`, **`<meta name="color-scheme" content="light dark">`** tells browsers to render native scrollbars, form controls, and initial canvas backgrounds matching the user\'s light/dark preference without a white flash.',
            '**`<meta name="theme-color">`** (with `media`) tints mobile browser chrome to harmonize with your brand in both themes.',
            'Even better, **`<picture>`** supports `<source media="(prefers-color-scheme: dark)" srcset="diagram-dark.svg">` so light and dark diagrams switch natively in HTML!',
          ],
        },
        code: '<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="color-scheme" content="light dark">\n<meta name="theme-color" content="#f8fafc" media="(prefers-color-scheme: light)">\n<meta name="theme-color" content="#0b1220" media="(prefers-color-scheme: dark)">\n\n<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="/images/arch-dark.svg">\n  <img src="/images/arch-light.svg" alt="معمارية التطبيق" width="800" height="420">\n</picture>',
        expectedOutput: "شريط متصفح الجوال: #f8fafc فاتحًا و#0b1220 داكنًا\nصورة معمارية التطبيق تتبدل نسختها مع الوضع الداكن",
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تثبيت عرض صلب بالبكسل في HTML أو الجداول والصور فيسبب تمريرًا أفقيًا على الهاتف",
          en: "Hardcoded fixed pixel widths causing horizontal overflow on phones",
        },
        body: {
          ar: "سمتا `width` و`height` على `<img>` تحجزان نسبة الأبعاد، لكن لا بد من مرافقتها في CSS بـ`img, video, svg { max-width: 100%; height: auto; }` حتى تتقلص بسلاسة داخل شاشة 360px.",
          en: "`width` and `height` on `<img>` reserve aspect ratio, but pair them with CSS `img, video, svg { max-width: 100%; height: auto; }` so media scales down cleanly on 360px screens.",
        },
      },
    ],
    exercise: {
      ar: "اكتب ترويسة `<head>` متجاوبة ومتوافقة مع الوضعين الفاتح والداكن مع عنصر `<picture>` يبدّل الصورة حسب `prefers-color-scheme`.",
      en: "Author a responsive light/dark `<head>` paired with a `<picture>` element switching diagrams by `prefers-color-scheme`.",
    },
    exercises: [
      {
        title: {
          ar: "صفحة متجاوبة جاهزة للهواتف والوضعين الفاتح والداكن",
          en: "Mobile-first light/dark responsive HTML skeleton",
        },
        prompt: {
          ar: 'أنشئ مستند HTML5 يتضمن `viewport`، و`color-scheme`، و`theme-color` لكل وضع، وصورة مخطط بـ`<picture>` تدعم الوضع الداكن، وحقل هاتف يستخدم `type="tel"` و`autocomplete="tel"`.',
          en: 'Write an HTML5 document with `viewport`, `color-scheme`, light/dark `theme-color`, a dark-mode-aware `<picture>`, and a phone field with `type="tel"` and `autocomplete="tel"`.',
        },
        hint: {
          ar: 'ضع `<source media="(prefers-color-scheme: dark)">` قبل `<img>` الافتراضي داخل `<picture>`.',
          en: 'Place `<source media="(prefers-color-scheme: dark)">` before the default `<img>` inside `<picture>`.',
        },
        solution: {
          language: "HTML",
          code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <meta name="color-scheme" content="light dark">\n    <meta name="theme-color" content="#f8fafc" media="(prefers-color-scheme: light)">\n    <meta name="theme-color" content="#0b1220" media="(prefers-color-scheme: dark)">\n    <title>صفحة متجاوبة — أكاديمية سند</title>\n    <style>\n      body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; }\n      img { max-width: 100%; height: auto; }\n    </style>\n  </head>\n  <body>\n    <main>\n      <h1>تصميم متجاوب بالمعايير الحديثة</h1>\n      <picture>\n        <source media="(prefers-color-scheme: dark)" srcset="/images/network-dark.svg">\n        <img src="/images/network-light.svg" alt="مخطط الشبكة" width="800" height="400">\n      </picture>\n      <form action="/contact" method="post">\n        <label for="phone">رقم الهاتف</label>\n        <input id="phone" name="phone" type="tel" autocomplete="tel" required>\n        <button type="submit">إرسال</button>\n      </form>\n    </main>\n  </body>\n</html>',
          explanation: {
            ar: 'تتكامل وسوم `<head>` مع `<picture>` و`type="tel"` لتقديم تجربة سلسة ومتكيفة على الهواتف.',
            en: 'Combines responsive `<head>` metadata, dark-mode `<picture>`, and mobile-friendly `type="tel"`.',
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "`viewport` + `color-scheme` + `theme-color` تهيّئ الصفحة للهواتف والوضع الداكن قبل تحميل CSS.",
        "يدعم `<picture>` وسائط `prefers-color-scheme` لتقديم مخططات مريحة للعين في الوضع الداكن.",
      ],
      en: [
        "`viewport`, `color-scheme`, and `theme-color` prepare mobile chrome and dark mode before CSS loads.",
        "`<picture>` supports `prefers-color-scheme` for eye-friendly dark-mode diagrams.",
      ],
    },
    quiz: [
      {
        questionAr:
          'ما فائدة `<meta name="color-scheme" content="light dark">`؟',
        questionEn:
          'What does `<meta name="color-scheme" content="light dark">` achieve?',
        optionsAr: [
          "يعطّل الوضع الداكن في الموقع",
          "يُبلغ المتصفح بدعم الوضعين الفاتح والداكن فيلوّن أشرطة التمرير والعناصر الأصلية وخلفية التحميل وفق تفضيل النظام",
          "يغيّر حجم الخط تلقائيًا",
          "يستبدل ملف CSS بالكامل",
        ],
        optionsEn: [
          "Disables dark mode",
          "Signals support for light and dark themes so native scrollbars, form controls, and initial canvas match user preference",
          "Resizes fonts automatically",
          "Replaces CSS completely",
        ],
        answer: 1,
        explanationAr:
          "يساعد `color-scheme` المتصفح على تكييف عناصر واجهته الأصلية وتقليل الوميض الأبيض في الوضع الداكن.",
        explanationEn:
          "`color-scheme` adapts browser-native UI controls and prevents bright flashes in dark mode.",
      },
      {
        questionAr:
          "كيف نعرض مخططًا داكنًا تلقائيًا لمستخدمي الوضع الداكن باستخدام HTML وحده؟",
        questionEn:
          "How can you serve a dark-mode diagram automatically using HTML alone?",
        optionsAr: [
          'باستخدام `<picture>` مع `<source media="(prefers-color-scheme: dark)" srcset="...">`',
          'بإضافة `dark="true"` على `<img>`',
          'بكتابة `color="dark"` داخل `<head>`',
          "لا يمكن ذلك إلا عبر JavaScript",
        ],
        optionsEn: [
          'Using `<picture>` with `<source media="(prefers-color-scheme: dark)" srcset="...">`',
          'Adding `dark="true"` on `<img>`',
          'Setting `color="dark"` in `<head>`',
          "Only possible via JavaScript",
        ],
        answer: 0,
        explanationAr:
          "يدعم `<source media>` داخل `<picture>` استعلامات الوسائط بما فيها `prefers-color-scheme`.",
        explanationEn:
          "`<source media>` inside `<picture>` natively evaluates media queries including `prefers-color-scheme`.",
      },
      {
        questionAr:
          "ما القاعدة الأساسية في CSS المرافقة لسمتي `width`/`height` على `<img>` لضمان التجاوب؟",
        questionEn:
          "Which CSS rule pairs with HTML `width`/`height` on `<img>` for fluid responsiveness?",
        optionsAr: [
          "`img { width: 1200px; }`",
          "`img { max-width: 100%; height: auto; }`",
          "`img { overflow: hidden; }`",
          "`img { display: inline; }`",
        ],
        optionsEn: [
          "`img { width: 1200px; }`",
          "`img { max-width: 100%; height: auto; }`",
          "`img { overflow: hidden; }`",
          "`img { display: inline; }`",
        ],
        answer: 1,
        explanationAr:
          "`max-width: 100%; height: auto;` تمنع خروج الصورة عن عرض الشاشة مع الحفاظ على نسبة أبعادها المحجوزة.",
        explanationEn:
          "`max-width: 100%; height: auto;` prevents overflow while preserving the reserved aspect ratio.",
      },
      {
        questionAr:
          'ما تأثير `<meta name="theme-color" content="#0b1220" media="(prefers-color-scheme: dark)">`؟',
        questionEn:
          'What does `<meta name="theme-color" content="#0b1220" media="(prefers-color-scheme: dark)">` do?',
        optionsAr: [
          "يلوّن شريط المتصفح العلوي على الهواتف المتوافقة بلون متناسق مع الوضع الداكن",
          "يغيّر لون جميع الفقرات في الصفحة",
          "يمنع التمرير الأفقي",
          "يفعّل التشفير في المتصفح",
        ],
        optionsEn: [
          "Tints supported mobile browser chrome to harmonize with dark mode",
          "Recolors all paragraphs on the page",
          "Locks horizontal scroll",
          "Enables TLS encryption",
        ],
        answer: 0,
        explanationAr:
          "يضبط `theme-color` لون شريط واجهة المتصفح المحيط بالصفحة على الأجهزة الداعمة.",
        explanationEn:
          "`theme-color` suggests a tint color for surrounding browser chrome on supporting devices.",
      },
    ],
  },
  {
    slug: "html-entities-symbols",
    title: {
      ar: "الترميز وUnicode وكيانات HTML والرموز الاتجاهية",
      en: "Character encoding, Unicode, HTML entities, and BiDi marks",
    },
    description: {
      ar: "الأساس العلمي لتمثيل النصوص في الحاسوب والويب: من `ASCII` إلى `Unicode` و`UTF-8`، الفرق بين المراجع المسماة والعشرية والست عشرية (`&lt;` / `&#60;` / `&#x3C;`)، المسافة غير القابلة للكسر (`&nbsp;`)، وعلامات التحكم بالاتجاه العربي (`&rlm;` / `&lrm;`).",
      en: "The computer-science foundation of text on the web: `ASCII` to `Unicode` and `UTF-8`, named vs. decimal vs. hex character references (`&lt;` / `&#60;` / `&#x3C;`), non-breaking spaces (`&nbsp;`), and BiDi marks (`&rlm;` / `&lrm;`).",
    },
    duration: "60 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Glossary/Character_set",
    prerequisites: {
      ar: ['فهم `<meta charset="utf-8">` وترميـز الرموز المحجوزة ضد `XSS`.'],
      en: [
        'Familiarity with `<meta charset="utf-8">` and XSS character escaping.',
      ],
    },
    objectives: {
      ar: [
        "التمييز بين مجموعة المحارف (`Unicode Code Points`) ونظام الترميز (`UTF-8`).",
        "استخدام مراجع الكيانات المسماة والعشرية والست عشرية للرموز المحجوزة (`<`, `>`, `&`, `\"`, `'`).",
        "معرفة متى نكتب المحارف مباشرة بـ`UTF-8` (مثل `©` و`—` والرموز الرياضية) ومتى يلزم استخدام كيان (`&nbsp;`, `&rlm;`, `&lt;`).",
      ],
      en: [
        "Distinguish the character set (`Unicode Code Points`) from its byte encoding (`UTF-8`).",
        "Use named, decimal, and hexadecimal character references for reserved syntax characters.",
        "Know when direct `UTF-8` characters are preferred vs. when explicit entities (`&lt;`, `&nbsp;`, `&rlm;`) are necessary.",
      ],
    },
    sections: [
      {
        title: {
          ar: "من `Unicode` إلى `UTF-8` ومراجع الكيانات الثلاثة",
          en: "From `Unicode` to `UTF-8` and the three character reference forms",
        },
        body: {
          ar: "كيف تُمثَّل الحروف العربية والرموز رقميًا ولماذا لا تحتاج معظم الرموز إلى كيانات في UTF-8.",
          en: "How Arabic scripts and symbols map to bytes and which characters truly require HTML entities.",
        },
        paragraphs: {
          ar: [
            "يخصّص معيار **`Unicode`** رقمًا فريدًا (`Code Point`) لكل حرف أو رمز في لغات العالم (مثلاً الحرف العربي «أ» هو `U+0623`، وعلامة `<` هي `U+003C`). أما **`UTF-8`** فهي الخوارزمية الذكية التي تحوّل هذه الأرقام إلى بايتات: بايت واحد للأحرف الإنجليزية `ASCII`، وبايتان للحروف العربية، و3–4 بايتات للرموز النادرة والإيموجي.",
            "بما أن ملفاتنا محفوظة بـ`UTF-8`، يمكنك كتابة الحروف العربية والرموز مثل `©` و`—` و`×` و`≤` مباشرةً دون كيانات. لكن **خمسة محارف محجوزة** تحتاج دائمًا إلى مراجع كيانات عند عرضها كنص ظاهر أو داخل السمات: `&lt;` (`<`)، `&gt;` (`>`)، `&amp;` (`&`)، `&quot;` (`\"`)، و`&#39;` (`'`).",
            "كما توجد كيانات مفيدة للمحارف غير المرئية التي يصعب تمييزها في المحرر، مثل المسافة غير القابلة للكسر **`&nbsp;`** (تمنع فصل رقم عن وحدته مثل `100&nbsp;كم`)، وعلامة اليمين لليسار **`&rlm;`** وعلامة اليسار لليمين **`&lrm;`** لضبط علامات الترقيم عند الحاجة.",
          ],
          en: [
            "**`Unicode`** assigns a unique `Code Point` to every character across human scripts (e.g., Arabic `أ` is `U+0623`, `<` is `U+003C`). **`UTF-8`** encodes code points efficiently into bytes: 1 byte for ASCII, 2 bytes for Arabic, and 3–4 bytes for rare symbols and emoji.",
            "In `UTF-8` files, Arabic letters and symbols like `©`, `—`, `×`, and `≤` can be typed directly. However, **five reserved syntax characters** must be escaped as character references when rendered literally or inside attributes: `&lt;`, `&gt;`, `&amp;`, `&quot;`, and `&#39;`.",
            "Entities also clarify invisible control characters that would be unreadable as raw glyphs in source code—such as non-breaking space **`&nbsp;`** (`100&nbsp;km`) and directional marks **`&rlm;`** / **`&lrm;`**.",
          ],
        },
        code: "<p>الوسم الفارغ يُكتب هكذا: <code>&lt;meta charset=&quot;utf-8&quot;&gt;</code></p>\n<p>السرعة القصوى: 120&nbsp;كم/ساعة (لا ينفصل الرقم عن الوحدة عند التفاف السطر).</p>\n<p>حقوق النشر: &copy; 2026 &mdash; HTML &amp; CSS (صيغة عشرية: &#60;، ست عشرية: &#x3C;).</p>",
        expectedOutput: "الوسم الفارغ يُكتب هكذا: <meta charset=\"utf-8\">\nالسرعة القصوى: 120 كم/ساعة (لا ينفصل الرقم عن الوحدة)\nحقوق النشر: © 2026 — HTML & CSS (صيغة عشرية: <، ست عشرية: <).",
        table: {
          title: {
            ar: "مرجع الكيانات الأكثر استخدامًا في HTML",
            en: "Essential HTML character reference table",
          },
          headers: {
            ar: ["الرمز", "المرجع المسمى", "المرجع الرقمي", "الاستخدام"],
            en: ["Glyph", "Named", "Numeric", "Usage"],
          },
          rows: [
            {
              cellsAr: [
                "`<`",
                "`&lt;`",
                "`&#60;` / `&#x3C;`",
                "عرض `<` دون فتح وسم (حماية XSS).",
              ],
              cellsEn: [
                "`<`",
                "`&lt;`",
                "`&#60;` / `&#x3C;`",
                "Literal `<` without opening a tag (XSS defense).",
              ],
            },
            {
              cellsAr: [
                "`>`",
                "`&gt;`",
                "`&#62;` / `&#x3E;`",
                "عرض `>` كنص حرفي.",
              ],
              cellsEn: ["`>`", "`&gt;`", "`&#62;` / `&#x3E;`", "Literal `>`."],
            },
            {
              cellsAr: [
                "`&`",
                "`&amp;`",
                "`&#38;` / `&#x26;`",
                "عرض `&` داخل النص أو روابط الاستعلام.",
              ],
              cellsEn: [
                "`&`",
                "`&amp;`",
                "`&#38;` / `&#x26;`",
                "Literal `&` in prose and query URLs.",
              ],
            },
            {
              cellsAr: [
                '`"`',
                "`&quot;`",
                "`&#34;`",
                "عرض علامة التنصيص داخل قيم السمات.",
              ],
              cellsEn: [
                '`"`',
                "`&quot;`",
                "`&#34;`",
                "Double quote inside quoted attributes.",
              ],
            },
            {
              cellsAr: [
                "مسافة غير منكسرة",
                "`&nbsp;`",
                "`&#160;`",
                "منع كسر السطر بين كلمتين (`10&nbsp;ميجابايت`).",
              ],
              cellsEn: [
                "Non-breaking space",
                "`&nbsp;`",
                "`&#160;`",
                "Prevent line wrap between paired tokens (`10&nbsp;MB`).",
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
          ar: "تكديس &nbsp;&nbsp;&nbsp;&nbsp; لإنشاء مسافات تخطيط",
          en: "Repeating &nbsp;&nbsp;&nbsp;&nbsp; to create layout spacing",
        },
        body: {
          ar: "استخدام سلاسل `&nbsp;` لإزاحة العناصر يفسد الالتفاف المتجاوب على الهواتف. استخدم `padding` أو `margin` أو `gap` في CSS، واحصر `&nbsp;` لربط رقم بوحدته فقط.",
          en: "Chaining `&nbsp;` for indentation breaks responsive wrapping on narrow viewports. Use CSS `padding`/`margin`/`gap`, keeping `&nbsp;` strictly for glued pairs like `20&nbsp;ms`.",
        },
      },
    ],
    exercise: {
      ar: 'اكتب فقرة تعليمية تعرض مثالًا لوسم `<a href="...">` كنص ظاهر باستخدام الكيانات، وتستخدم `&nbsp;` لربط رقم بوحدته وعلامة `&amp;` في رابط يحتوي معاملي استعلام.',
      en: 'Write a paragraph displaying `<a href="...">` literally with entities, gluing a unit with `&nbsp;`, and escaping `&amp;` in a multi-param URL.',
    },
    exercises: [
      {
        title: {
          ar: "عرض شيفرة HTML وروابط متعددة المعاملات بترميز سليم",
          en: "Escape HTML syntax and query-string URLs properly",
        },
        prompt: {
          ar: 'اكتب فقرة تشرح وسم `<img src="a.webp" alt="صورة">` وتعرضه كنص حرفي، مع ذكر حجمه `45&nbsp;كيلوبايت`، ورابط استعلام `/search?lang=ar&amp;topic=html`.',
          en: 'Author a paragraph displaying `<img src="a.webp" alt="Photo">` literally, citing `45&nbsp;KB`, and linking to `/search?lang=en&amp;topic=html`.',
        },
        hint: {
          ar: "استبدل `&` بين معاملات الاستعلام داخل `href` بـ`&amp;` لتتجنب تداخلها مع أسماء الكيانات (مثل `&copy;` لو كان اسم المعامل `copy`).",
          en: "Escape `&` as `&amp;` inside `href` query strings so parameter names like `&copy=` are never misparsed as entities.",
        },
        solution: {
          language: "HTML",
          code: '<p>\n  يُكتب وسم الصورة بحجم 45&nbsp;كيلوبايت هكذا:\n  <code dir="ltr">&lt;img src=&quot;a.webp&quot; alt=&quot;صورة&quot;&gt;</code>\n</p>\n<p>\n  <a href="/search?lang=ar&amp;topic=html">استعرض نتائج البحث عن HTML بالعربية</a>\n</p>',
          explanation: {
            ar: "كل محرف محجوز مرمّز بدقة، و`&nbsp;` يمنع انفصال `45` عن `كيلوبايت`، و`&amp;` يضمن صلاحية رابط الاستعلام وفق W3C.",
            en: "Reserved characters are safely escaped, `&nbsp;` keeps `45` attached to its unit, and `&amp;` guarantees valid query-string markup.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "`Unicode` يحدد أرقام المحارف و`UTF-8` يرمّزها إلى بايتات بكفاءة عالمية.",
        "رمّز دائمًا `<` و`>` و`&` و`\"` و`'` بالكيانات عند عرضها حرفيًا، واستخدم `&nbsp;` لربط الرقم بوحدته لا للتباعد التصميمي.",
      ],
      en: [
        "`Unicode` defines code points; `UTF-8` encodes them efficiently into bytes.",
        "Always escape `<`, `>`, `&`, `\"`, and `'` when literal, and reserve `&nbsp;` for non-breaking pairs rather than layout spacing.",
      ],
    },
    glossary: [
      {
        term: "Code Point",
        definition: {
          ar: "الرقم الفريد المخصص لكل محرف في معيار Unicode (مثل `U+0623` لحرف «أ»).",
          en: "The unique numeric identifier assigned to a character in Unicode (e.g., `U+0623`).",
        },
      },
    ],
    quiz: [
      {
        questionAr: "ما الفرق بين `Unicode` و`UTF-8`؟",
        questionEn: "What distinguishes `Unicode` from `UTF-8`?",
        optionsAr: [
          "لا يوجد فرق؛ هما اسمان لنفس الشيء",
          "`Unicode` جدول يخصص رقمًا (`Code Point`) لكل حرف، بينما `UTF-8` طريقة ترميز تحوّل هذه الأرقام إلى بايتات",
          "`UTF-8` يدعم الإنجليزية فقط و`Unicode` للعربية فقط",
          "`Unicode` خاص بـCSS و`UTF-8` خاص بـHTML",
        ],
        optionsEn: [
          "They are identical",
          "`Unicode` assigns a numeric `Code Point` to each character; `UTF-8` is the encoding translating code points into bytes",
          "`UTF-8` is English-only while `Unicode` is Arabic-only",
          "`Unicode` is for CSS and `UTF-8` is for HTML",
        ],
        answer: 1,
        explanationAr:
          "`Unicode` هو المعيار الشامل للمحارف وأرقامها، و`UTF-8` هو الترميز المعياري لتمثيلها كبايتات على الشبكة والقرص.",
        explanationEn:
          "`Unicode` defines the character repertoire and code points; `UTF-8` encodes those code points into variable-length byte sequences.",
      },
      {
        questionAr:
          'لماذا يُفضَّل كتابة `&amp;` بدل `&` بين معاملات الرابط داخل `<a href="/s?a=1&amp;copy=2">`؟',
        questionEn:
          'Why write `&amp;` instead of raw `&` in `<a href="/s?a=1&amp;copy=2">`?',
        optionsAr: [
          "لأن المتصفح قد يفسّر `&copy` ككيان رمز حقوق النشر `©` ويُفسد الرابط!",
          "لأن الروابط لا تعمل إلا بـ`&amp;`",
          "لتشفير معاملات الرابط أمنيًا",
          "لإخفاء الرابط من شريط العنوان",
        ],
        optionsEn: [
          "The parser can interpret `&copy` as the copyright entity `©`, corrupting the query parameter!",
          "Links never work without `&amp;`",
          "It encrypts URL parameters",
          "It hides the URL from the address bar",
        ],
        answer: 0,
        explanationAr:
          "عندما يصادف محلّل HTML اسم معامل يطابق كيانًا مثل `&copy` أو `&reg` أو `&para` قد يحوّله لرمز ويكسر الرابط.",
        explanationEn:
          "Query parameters matching HTML entity names like `&copy` or `&reg` can be misparsed into symbols unless `&` is escaped as `&amp;`.",
      },
      {
        questionAr: "ما الاستخدام الصحيح للكيان `&nbsp;`؟",
        questionEn: "What is the proper use of `&nbsp;`?",
        optionsAr: [
          "تكراره 10 مرات لعمل هامش أفقي",
          "منع التفاف السطر بين كلمتين مرتبطتين مثل رقم ووحدة القياس (`50&nbsp;متر`)",
          "فصل الفقرات عموديًا",
          "ترميز علامة `<`",
        ],
        optionsEn: [
          "Repeating it 10 times for horizontal margins",
          "Preventing a line break between paired tokens like a number and its unit (`50&nbsp;m`)",
          "Separating paragraphs vertically",
          "Escaping `<`",
        ],
        answer: 1,
        explanationAr:
          "`&nbsp;` مسافة غير قابلة للكسر تحفظ ترابط الرقم والوحدة أو الاسم واللقب على سطر واحد.",
        explanationEn:
          "`&nbsp;` keeps paired tokens together on one line without breaking.",
      },
      {
        questionAr: "أيّ الثلاثية التالية تمثّل جميعها علامة `<` في HTML؟",
        questionEn: "Which trio all represent the `<` character in HTML?",
        optionsAr: [
          "`&lt;` و`&#60;` و`&#x3C;`",
          "`&gt;` و`&#62;` و`&#x3E;`",
          "`&amp;` و`&#38;` و`&#x26;`",
          "`&quot;` و`&#34;` و`&#x22;`",
        ],
        optionsEn: [
          "`&lt;`, `&#60;`, and `&#x3C;`",
          "`&gt;`, `&#62;`, and `&#x3E;`",
          "`&amp;`, `&#38;`, and `&#x26;`",
          "`&quot;`, `&#34;`, and `&#x22;`",
        ],
        answer: 0,
        explanationAr:
          "الرقم 60 بالعشري يكافئ `3C` بالست عشري والاسم `&lt;` (`Less Than`).",
        explanationEn:
          "Decimal `60` equals hex `0x3C`, and its named reference is `&lt;` (`Less Than`).",
      },
    ],
  },
];
