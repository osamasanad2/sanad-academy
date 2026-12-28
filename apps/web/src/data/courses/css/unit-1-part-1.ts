import type { CourseLesson } from "@/data/course-types";

export const cssUnit1Part1: CourseLesson[] = [
  {
    slug: "css-fundamentals",
    titleAr: "أساسيات CSS ومسار تصيير المتصفح (CSSOM وRender Tree)",
    titleEn: "CSS fundamentals and the browser rendering pipeline",
    summaryAr:
      "فهم لغة أوراق الأنماط المتتالية (CSS) من الداخل: بنية القاعدة والتصريحات، طرق الربط الثلاث، وكيف يدمج المتصفح شجرة DOM مع CSSOM لبناء Render Tree ورسم البكسلات على الشاشة.",
    summaryEn:
      "Understand Cascading Style Sheets from the inside out: rule and declaration anatomy, linking methods, and how browsers combine DOM and CSSOM into the Render Tree, Layout, and Paint stages.",
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS",
    prerequisitesAr: [
      "إتقان أساسيات HTML5 وشجرة DOM ووسوم `<head>` و`<link>`.",
    ],
    prerequisitesEn: [
      "Familiarity with HTML5 fundamentals, the DOM, and `<head>`/`<link>` tags.",
    ],
    objectivesAr: [
      "تفكيك بنية قاعدة CSS (`Selector`, `Declaration Block`, `Property`, `Value`, و`At-Rules`).",
      'المقارنة الهندسية بين أوراق الأنماط الخارجية (`<link>`)، والمضمّنة (`<style>`)، والسطرية (`style="..."`).',
      "تتبّع المسار الحرج للتصيير (`Critical Rendering Path`): `DOM` + `CSSOM` → `Render Tree` → `Layout` → `Paint` → `Composite`.",
      "فهم سلوك المعالجة المتسامح لـCSS عند تجاهل الخصائص أو القيم غير المعروفة (`Graceful Degradation`).",
    ],
    objectivesEn: [
      "Deconstruct CSS syntax (`Selector`, `Declaration Block`, `Property`, `Value`, and `At-Rules`).",
      'Compare external (`<link>`), embedded (`<style>`), and inline (`style="..."`) stylesheets.',
      "Trace the Critical Rendering Path: `DOM` + `CSSOM` → `Render Tree` → `Layout` → `Paint` → `Composite`.",
      "Explain CSS's forward-compatible error handling when browsers ignore unknown properties or values.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما CSS؟",
            "en": "From zero, no background 1: what is CSS?"
          },
          "paragraphs": {
            "ar": [
              "لغة تنسيق صفحات الويب: الألوان والخطوط والمسافات والتخطيط، وهي المظهر بينما HTML هي البنية.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات CSS خطوة بخطوة",
            "en": "From zero 2: set up CSS tools step by step"
          },
          "paragraphs": {
            "ar": [
              "لا تثبيت: متصفح حديث ومحرر VS Code يكفيان. أنشئ index.html وstyle.css في مجلد واحد واربطهما بسطر link داخل head.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في CSS",
            "en": "From zero 3: your first practical success in CSS"
          },
          "paragraphs": {
            "ar": [
              "اكتب قاعدة h1 { color: blue; } واحفظ وحدّث المتصفح؛ تلوّن العنوان يعني نجاحك الأول.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: HTML أولًا ثم محددات CSS وخصائصها ثم نموذج الصندوق والتخطيط ثم التجاوب مع الشاشات ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: ["قبل الحديث عن كيفية بناء المتصفح للصفحة من الداخل، انظر إلى قاعدة CSS واحدة بسيطة: نختار العنوان الرئيسي، ونغيّر لونه وحجمه. ثلاث كلمات فقط تصنع فرقًا تراه بعينك فورًا."],
          en: ["Before how the browser builds the page internally, look at one simple CSS rule: select the main heading and change its color and size. Three lines make a difference you can see immediately."],
        },
        code: {
          language: "css",
          snippet: "h1 {\n  color: teal;\n  font-size: 32px;\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `h1 {` يعني: اختر كل عنوان رئيسي h1 في الصفحة، والقوس { يفتح قائمة التنسيقات الخاصة به. (2) `color: teal;` يغيّر لون النص إلى الأخضر المزرقّ، وما قبل النقطتين اسم الخاصية وما بعدهما قيمتها، والفاصلة المنقوطة تنهي السطر. (3) `font-size: 32px;` يجعل حجم الخط 32 بكسل. (4) `}` يغلق قائمة التنسيقات. جرّب تغيير teal إلى red ولاحظ النتيجة بنفسك.",
            en: "Line by line: (1) `h1 {` selects every main heading and opens its list of styles. (2) `color: teal;` sets the text color; before the colon is the property name, after it the value, and the semicolon ends the line. (3) `font-size: 32px;` sets the font size to 32 pixels. (4) `}` closes the list. Try changing teal to red and watch the result.",
          },
          expectedOutput: "يظهر العنوان الرئيسي باللون الأخضر المزرقّ وبحجم خط 32 بكسل",
        },
      },
      {
        title: {
          ar: "تشريح قاعدة CSS وكيف يبني المتصفح `CSSOM` و`Render Tree`",
          en: "CSS rule anatomy and how browsers build `CSSOM` and `Render Tree`",
        },
        paragraphs: {
          ar: [
            "**`CSS`** اختصار لـ`Cascading Style Sheets` (أوراق الأنماط المتتالية). تتألف كل **مجموعة قواعد (`Ruleset`)** من **محدد (`Selector`)** يطابق عناصر في DOM، متبوعًا بكتلة تصريحات محصورة بين `{ ... }`. داخل الكتلة، يتكون كل **تصريح (`Declaration`)** من اسم خاصية وقيمتها مفصولين بنقطتين ومنتهيين بفاصلة منقوطة (`color: #2563eb;`).",
            "عندما يحمّل المتصفح ملف CSS، يحوّله إلى شجرة كائنات في الذاكرة تُسمى **`CSSOM` (CSS Object Model)**. وتُعد CSS موردًا **حاجبًا للتصيير (`Render-Blocking`)** عمدًا؛ لأن المتصفح يفضّل انتظار اكتمال CSSOM بدل عرض صفحة عارية مشوّهة (`FOUC`) ثم إعادة رسمها! بعد ذلك يدمج المتصفح `DOM` مع `CSSOM` لتوليد **`Render Tree`** (التي تحتوي فقط العناصر المرئية وتستبعد `display: none` و`<head>`), ثم يحسب الأبعاد والمواقع (**`Layout / Reflow`**)، ثم يرسم الألوان والخطوط (**`Paint`**)، وأخيرًا يدمج الطبقات على وحدة الرسوميات (**`Composite`**).",
            "تتميّز CSS بنموذج **التوافق الأمامي المتسامح**: إذا واجه متصفح قديم خاصية حديثة لا يعرفها (مثل `text-wrap: balance`)، فإنه **يتجاهل هذا التصريح وحده بصمت** ويواصل تطبيق بقية القواعد دون أن ينهار المستند!",
          ],
          en: [
            "**`CSS`** stands for `Cascading Style Sheets`. Each **ruleset** pairs a **selector** matching DOM nodes with a `{ ... }` **declaration block** containing semicolon-terminated `property: value;` declarations.",
            "Browsers parse CSS into an in-memory **`CSSOM` (CSS Object Model)**. CSS is intentionally **render-blocking** so the browser avoids flashing unstyled HTML (`FOUC`). The engine combines `DOM` + `CSSOM` into the **`Render Tree`** (visible nodes only, omitting `display: none` and `<head>`), computes geometry (**`Layout / Reflow`**), rasterizes pixels (**`Paint`**), and merges GPU layers (**`Composite`**).",
            "CSS is **forward-compatible by design**: when an older browser encounters an unknown property or value (such as `text-wrap: balance`), it silently skips that single declaration and continues parsing everything else.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* قواعد CSS مع تراجع آمن (Graceful Fallback) */\n.hero-title {\n  color: #1d4ed8;                /* Fallback عام */\n  color: oklch(48% 0.2 260);     /* لون حديث يتجاهله المتصفح القديم بأمان */\n  line-height: 1.3;\n  text-wrap: balance;\n}`,
          expectedOutput: "[يظهر] عنوان بلون oklch(48% 0.2 260) في المتصفح الحديث،\nوبلون #1d4ed8 في القديم؛ ارتفاع السطر 1.3 وأسطر متوازنة",
          explanation: {
            ar: "المتصفحات الحديثة تعتمد السطر الثاني `oklch(...)`، بينما تتجاهله المتصفحات القديمة وتبقى على اللون `#1d4ed8` في السطر الأول.",
            en: "Modern browsers adopt `oklch(...)`, while older engines ignore the unknown function and safely keep `#1d4ed8`.",
          },
        },
      },
      {
        title: {
          ar: "طرق ربط CSS الثلاث بالمستند والمقارنة الهندسية بينها",
          en: "Comparing external, embedded, and inline CSS",
        },
        paragraphs: {
          ar: [
            'يمكن تطبيق CSS بثلاث طرق: **ورقة أنماط خارجية** عبر `<link rel="stylesheet" href="/styles.css">` داخل `<head>` (الأفضل في الإنتاج لإعادة الاستخدام والتخزين المؤقت `HTTP Cache`)، و**ورقة مضمّنة** داخل `<style>` في `<head>` (مفيدة للـ`Critical CSS` الصغير أو صفحات البريد والنماذج التعليمية)، و**الأنماط السطرية** عبر سمة `style="..."` على العنصر نفسه (تُحصر في القيم الديناميكية المحسوبة برمجيًا مثل `style="width: 65%"` لشريط تقدم، لأنها ترفع الأولوية بشدة وتصعّب الصيانة).',
          ],
          en: [
            'CSS can be attached in three ways: **external stylesheets** via `<link rel="stylesheet">` in `<head>` (production standard for reuse and HTTP caching), **embedded `<style>`** in `<head>` (handy for small critical CSS or demos), and **inline `style="..."`** (reserve strictly for runtime-computed values like `width: 65%` on progress bars, as inline styles carry high specificity and break reuse).',
          ],
        },
        table: {
          title: {
            ar: "مقارنة طرق إدراج CSS في تطبيقات الويب",
            en: "Comparison of CSS attachment methods",
          },
          headers: {
            ar: [
              "الطريقة",
              "التخزين المؤقت وإعادة الاستخدام",
              "الأولوية (Specificity)",
              "الاستخدام الأمثل",
            ],
            en: ["Method", "Caching & reuse", "Specificity", "Best use case"],
          },
          rows: [
            {
              cellsAr: [
                'خارجية (`<link rel="stylesheet">`)',
                "ممتاز عبر كل الصفحات",
                "طبيعية حسب المحدد",
                "القاعدة الأساسية في جميع المشاريع.",
              ],
              cellsEn: [
                'External (`<link rel="stylesheet">`)',
                "Cached across all pages",
                "Normal selector weight",
                "Default for production applications.",
              ],
            },
            {
              cellsAr: [
                "مضمّنة (`<style>`)",
                "ضمن صفحة واحدة فقط",
                "طبيعية حسب المحدد",
                "أنماط حرجة صغيرة أو أمثلة معزولة.",
              ],
              cellsEn: [
                "Embedded (`<style>`)",
                "Scoped to a single document",
                "Normal selector weight",
                "Small critical CSS or isolated demos.",
              ],
            },
            {
              cellsAr: [
                'سطرية (`style="..."`)',
                "معدومة",
                "مرتفعة جدًا (تتغلب على `#id`)",
                "قيم ديناميكية محسوبة من JS فقط.",
              ],
              cellsEn: [
                'Inline (`style="..."`)',
                "None",
                "Very high (beats `#id`)",
                "Dynamic runtime values from JS only.",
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
          ar: "نسيان الفاصلة المنقوطة ; في نهاية التصريح",
          en: "Forgetting the trailing semicolon ; on a declaration",
        },
        body: {
          ar: "نسيان `;` بين تصريحين مثل `color: red background: blue;` يفسد **كلا التصريحين معًا**! التزم دائمًا بإنهاء كل تصريح بـ`;` حتى السطر الأخير داخل الكتلة.",
          en: "Omitting `;` between `color: red background: blue;` invalidates **both declarations**. Always terminate every declaration with `;`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "كتابة قاعدة CSS متدرجة مع Fallback آمن",
          en: "Write a progressively enhanced CSS ruleset with safe fallbacks",
        },
        prompt: {
          ar: "نسّق بطاقة مقرر `.card` بحيث تملك خلفية ناعمة وحدودًا مستديرة ولون عنوان مع قيمة `Fallback` تقليدية متبوعة بقيمة حديثة.",
          en: "Style a `.card` component with soft background, rounded border, and a heading color using a classic hex fallback plus a modern CSS value.",
        },
        hint: {
          ar: "ضع القيمة المدعومة عالميًا (مثل `#2563eb`) أولًا، ثم القيمة الأحدث بعدها مباشرةً داخل نفس الكتلة.",
          en: "Place the universally supported hex value first, followed immediately by the modern value in the same block.",
        },
        solution: {
          language: "CSS",
          code: ".card {\n  background: #f8fafc;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  padding: 1.25rem;\n}\n.card h1 {\n  color: #2563eb;\n  color: oklch(54% 0.22 262);\n  line-height: 1.4;\n}",
          explanation: {
            ar: "تفصل هذه القواعد التصميم عن بنية HTML وتضمن مظهرًا متسقًا على المتصفحات القديمة والحديثة.",
            en: "Separates presentation cleanly from HTML while providing graceful progressive enhancement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يدمج المتصفح `DOM` + `CSSOM` لبناء `Render Tree` ثم ينفّذ `Layout` → `Paint` → `Composite`.",
      'ملفات CSS الخارجية عبر `<link rel="stylesheet">` هي المعيار الإنتاجي للتخزين المؤقت وسهولة الصيانة.',
      "تتجاهل CSS الخصائص أو القيم غير المعروفة بصمت، مما يمكّن التحسين التدريجي الآمن.",
    ],
    takeawaysEn: [
      "Browsers merge `DOM` + `CSSOM` into the `Render Tree`, then run `Layout`, `Paint`, and `Composite`.",
      'External stylesheets via `<link rel="stylesheet">` are the production standard for caching and reuse.',
      "CSS silently ignores unrecognized declarations, enabling safe progressive enhancement.",
    ],
    glossary: [
      {
        term: "CSSOM (CSS Object Model)",
        definition: {
          ar: "التمثيل الشجري الحي لقواعد وأنماط CSS في ذاكرة المتصفح الذي يُدمج مع DOM لحساب مظهر كل عنصر.",
          en: "The in-memory tree representation of CSS rules merged with the DOM to compute element styles.",
        },
      },
      {
        term: "Render Tree",
        definition: {
          ar: "الشجرة الناتجة عن دمج DOM وCSSOM وتحتوي العناصر المرئية فقط (تستثني `display: none` و`<head>`).",
          en: "The merged DOM + CSSOM tree containing only visually rendered nodes (excluding `display: none` and `<head>`).",
        },
      },
    ],
    code: '<style>\n  .card {\n    background: #eef4ff;\n    border: 1px solid #bfdbfe;\n    border-radius: 12px;\n    padding: 1.25rem;\n  }\n  h1 { color: #1d4ed8; margin-top: 0; }\n  p { line-height: 1.8; color: #334155; }\n</style>\n<article class="card">\n  <h1>أكاديمية سند — CSS الجامعي</h1>\n  <p>تفصل CSS المظهر البصري عن بنية HTML الدلالية وتبني شجرة CSSOM.</p>\n</article>',
    quiz: [
      {
        questionAr: "ما الترتيب الصحيح لمراحل المسار الحرج للتصيير في المتصفح؟",
        questionEn:
          "What is the accurate sequence of stages in the browser Critical Rendering Path?",
        optionsAr: [
          "`Paint` → `DOM` → `CSSOM` → `Layout`",
          "`DOM + CSSOM` → `Render Tree` → `Layout` → `Paint` → `Composite`",
          "`JavaScript` → `Composite` → `DOM`",
          "`Layout` → `Render Tree` → `CSSOM`",
        ],
        optionsEn: [
          "`Paint` → `DOM` → `CSSOM` → `Layout`",
          "`DOM + CSSOM` → `Render Tree` → `Layout` → `Paint` → `Composite`",
          "`JavaScript` → `Composite` → `DOM`",
          "`Layout` → `Render Tree` → `CSSOM`",
        ],
        answer: 1,
        explanationAr:
          "يبني المتصفح DOM وCSSOM ثم يدمجهما في Render Tree، ثم يحسب الأبعاد (Layout)، ثم يرسم البكسلات (Paint)، ثم يجمع الطبقات (Composite).",
        explanationEn:
          "Browsers construct DOM and CSSOM, combine them into the Render Tree, compute Layout, Paint pixels, and Composite layers.",
      },
      {
        questionAr:
          "أي عنصر من العناصر التالية **لا** يظهر داخل شجرة التصيير (`Render Tree`)؟",
        questionEn:
          "Which of the following nodes is **excluded** from the `Render Tree`?",
        optionsAr: [
          "عنصر له `visibility: hidden`",
          "عنصر له `opacity: 0`",
          "عنصر له `display: none` (وكذلك `<head>`)",
          "عنصر له `color: transparent`",
        ],
        optionsEn: [
          "An element with `visibility: hidden`",
          "An element with `opacity: 0`",
          "An element with `display: none` (and `<head>`)",
          "An element with `color: transparent`",
        ],
        answer: 2,
        explanationAr:
          "`visibility: hidden` و`opacity: 0` يحجزان مساحة في التخطيط ويبقيان في Render Tree، بينما `display: none` يُستبعد كليًا منها.",
        explanationEn:
          "`visibility: hidden` and `opacity: 0` still occupy layout space in the Render Tree, whereas `display: none` removes the node from rendering entirely.",
      },
      {
        questionAr:
          "ماذا يفعل متصفح قديم عندما يصادف خاصية CSS جديدة لا يدعمها داخل قاعدة صالحة؟",
        questionEn:
          "How does an older browser handle an unrecognized CSS property inside an otherwise valid rule?",
        optionsAr: [
          "يوقف تحميل ملف CSS بالكامل",
          "يتجاهل ذلك التصريح وحده بصمت ويطبّق بقية التصريحات الصالحة",
          "يعرض رسالة خطأ للمستخدم",
          "يحذف العنصر من DOM",
        ],
        optionsEn: [
          "Aborts loading the entire stylesheet",
          "Silently ignores that single declaration and applies all other valid declarations",
          "Displays a fatal syntax dialog",
          "Removes the element from the DOM",
        ],
        answer: 1,
        explanationAr:
          "التجاهل الصامت للتصريحات غير المعروفة هو ما يسمح بكتابة قيم Fallback متبوعة بخصائص حديثة بأمان.",
        explanationEn:
          "Silently skipping unrecognized declarations enables safe fallbacks and progressive enhancement.",
      },
      {
        questionAr:
          "ما الطريقة الموصى بها لربط CSS في مشاريع الإنتاج متعددة الصفحات؟",
        questionEn:
          "What is the recommended way to load CSS in multi-page production applications?",
        optionsAr: [
          'سمات `style="..."` على كل عنصر',
          'ورقة أنماط خارجية عبر `<link rel="stylesheet" href="...">` داخل `<head>`',
          "كتابة CSS داخل `<footer>`",
          "وضعها في تعليقات HTML",
        ],
        optionsEn: [
          'Inline `style="..."` on every tag',
          'External stylesheet via `<link rel="stylesheet" href="...">` inside `<head>`',
          "Inline `<style>` inside `<footer>`",
          "Inside HTML comments",
        ],
        answer: 1,
        explanationAr:
          "أوراق الأنماط الخارجية تُخزّن مؤقتًا في المتصفح وتُعاد مشاركتها عبر جميع الصفحات وتفصل البنية عن التصميم.",
        explanationEn:
          "External stylesheets are cached by the browser across pages and maintain clean separation of concerns.",
      },
    ],
  },
  {
    slug: "selectors",
    titleAr: "محددات CSS وحساب الأولوية (`Specificity`) بدقة رياضية",
    titleEn: "CSS selectors and exact Specificity mathematics",
    summaryAr:
      "دليل مرجعي لمحددات CSS الأساسية والمركّبة وقوائم المحددات، مع خوارزمية حساب الأولوية الثلاثية `(A, B, C)` وكيفية إبقاء الأولوية منخفضة وقابلة للصيانة.",
    summaryEn:
      "A comprehensive guide to basic, compound, and grouped CSS selectors alongside the exact `(A, B, C)` specificity weight model for maintainable stylesheets.",
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors",
    prerequisitesAr: [
      "إتقان أساسيات CSS وسمات `id` و`class` والسمات العامة في HTML.",
    ],
    prerequisitesEn: [
      "Familiarity with CSS fundamentals and HTML `id`, `class`, and global attributes.",
    ],
    objectivesAr: [
      'التمييز الدقيق بين محدد النوع (`p`)، الشامل (`*`)، الفئة (`.card`)، المعرف (`#title`)، والسمة (`[type="email"]`).',
      "حساب متجه الأولوية الثلاثي `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` لأي محدد مركب.",
      "التمييز بين المحدد المركّب (`.card.featured` بدون مسافة) ومحدد النسل (`.card .featured` بمسافة).",
      "كتابة قوائم محددات مرنة بـ`:is()` و`:where()` لتجنب فشل القائمة كلها عند وجود محدد غير مدعوم.",
    ],
    objectivesEn: [
      'Master type (`p`), universal (`*`), class (`.card`), ID (`#title`), and attribute (`[type="email"]`) selectors.',
      "Compute the exact 3-column `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` specificity vector for any selector.",
      "Distinguish compound selectors (`.card.featured`) from descendant selectors (`.card .featured`).",
      "Use forgiving selector lists (`:is()` and `:where()`) cleanly.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "أنواع المحددات الأساسية والمحدّدات المركّبة (`Compound Selectors`)",
          en: "Basic selectors and compound selector precision",
        },
        paragraphs: {
          ar: [
            "يستهدف **محدد النوع (`Type Selector`)** جميع العناصر من نفس الوسم مثل `p` أو `h2`، ويطابق **المحدد الشامل (`*`)** كل العناصر (يُستخدم عادةً لضبط `*, *::before, *::after { box-sizing: border-box; }`). أما **محدد الفئة (`.card`)** فيطابق كل عنصر يحوي الفئة `card`، و**محدد المعرف (`#title`)** يطابق العنصر الوحيد صاحب المعرف `title`.",
            "انتبه جدًا لفرق المسافة الواحدة: كتابة **`.card.featured`** (بلا مسافة) تعني «عنصر واحد يملك **كلتا الفئتين معًا**»، بينما **`.card .featured`** (بمسافة) تعني «عنصر له `.featured` يقع **داخل** عنصر آخر له `.card`»!",
          ],
          en: [
            "**Type selectors** (`p`, `h2`) match by tag name, while the **universal selector (`*`)** matches every element (commonly used for `*, *::before, *::after { box-sizing: border-box; }`). **Class selectors** (`.card`) match reusable class tokens, and **ID selectors** (`#title`) match a single unique ID.",
            "Watch whitespace carefully: **`.card.featured`** (no space) matches one element having **both classes**, whereas **`.card .featured`** (with a space) matches a `.featured` descendant **inside** `.card`!",
          ],
        },
        table: {
          title: {
            ar: "أنواع محددات CSS الأساسية ووزن الأولوية `(A, B, C)`",
            en: "Core CSS selector types and `(A, B, C)` specificity weight",
          },
          headers: {
            ar: ["النوع", "مثال", "وزن `(A, B, C)`", "الاستخدام"],
            en: ["Type", "Example", "`(A, B, C)` weight", "Usage"],
          },
          rows: [
            {
              cellsAr: [
                "شامل (`Universal`)",
                "`*`",
                "`(0, 0, 0)`",
                "إعادة ضبط عامة مثل `box-sizing`.",
              ],
              cellsEn: [
                "Universal",
                "`*`",
                "`(0, 0, 0)`",
                "Global resets like `box-sizing`.",
              ],
            },
            {
              cellsAr: [
                "نوع / عنصر زائف",
                "`p`، `::before`",
                "`(0, 0, 1)`",
                "أنماط افتراضية للعناصر الأساسية.",
              ],
              cellsEn: [
                "Type / pseudo-element",
                "`p`, `::before`",
                "`(0, 0, 1)`",
                "Base element defaults.",
              ],
            },
            {
              cellsAr: [
                "فئة / سمة / فئة زائفة",
                "`.card`، `[required]`، `:hover`",
                "`(0, 1, 0)`",
                "العمود الفقري لتصميم المكونات.",
              ],
              cellsEn: [
                "Class / attr / pseudo-class",
                "`.card`, `[required]`, `:hover`",
                "`(0, 1, 0)`",
                "Primary hook for modular components.",
              ],
            },
            {
              cellsAr: [
                "معرّف (`ID`)",
                "`#title`",
                "`(1, 0, 0)`",
                "يُفضل تجنبه للتنسيق العام لارتفاع وزنه.",
              ],
              cellsEn: [
                "ID",
                "`#title`",
                "`(1, 0, 0)`",
                "Avoid for general styling due to high weight.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "رياضيات الأولوية (`Specificity`) ولماذا لا تتفوق 100 فئة على `#id` واحد",
          en: "Specificity arithmetic: why 100 classes never beat a single `#id`",
        },
        paragraphs: {
          ar: [
            "تُقارن الأولوية **كمتجه ثلاثي مرتب `(A, B, C)`** عمودًا بعمود من اليسار إلى اليمين — **وليس كرقم عشري واحد!** العمود `A` يعدّ محددات `#id`، والعمود `B` يعدّ الفئات `.class` ومحددات السمات `[attr]` والفئات الزائفة `:hover`، والعمود `C` يعدّ أسماء العناصر `div` والعناصر الزائفة `::before`.",
            "لذلك فإن `#header` بوزن `(1, 0, 0)` يتغلب دائمًا على سلسلة من 15 فئة `(0, 15, 0)` لأن `1 > 0` في العمود الأول `A`! هذا هو السبب الهندسي الذي يدفع الفرق المحترفة لاعتماد فئات مسطحة بوزن `(0, 1, 0)` وتجنب `#id` في CSS.",
            "كما تمنحنا CSS الحديثة محدد **`where(...)`** الذي يجمع محددات بوزن **`(0, 0, 0)`** صفر دائمًا (سهل التجاوز)، مقابل **`:is(...)`** الذي يأخذ أعلى وزن بين محدداته.",
          ],
          en: [
            "Specificity is compared lexicographically as a **3-column tuple `(A, B, C)`**, never as a base-10 integer! `A` counts `#id` selectors, `B` counts `.class`, `[attr]`, and `:pseudo-class`, and `C` counts element types and `::pseudo-elements`.",
            "Consequently, a single `#header` `(1, 0, 0)` beats even 15 chained classes `(0, 15, 0)` because `1 > 0` in column `A`! That is why scalable design systems standardize on flat `(0, 1, 0)` classes.",
            "Modern CSS adds **`:where(...)`** (always **zero specificity `(0, 0, 0)`**, trivially overridable) vs. **`:is(...)`** (takes the highest specificity among its arguments).",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* (0, 0, 1) */  p { color: #334155; }\n/* (0, 1, 0) */  .card { border: 1px solid #cbd5e1; }\n/* (0, 2, 0) */  .card.featured { border-color: #2563eb; }\n/* (0, 0, 0) */  :where(.card) p { margin: 0; }`,
          expectedOutput: "[المحسوب] p ← color:#334155 | .card ← حد 1px #cbd5e1\n.card.featured ← لون الحد #2563eb (0,2,0 يفوز)\nفقرة داخل .card ← margin:0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قوائم المحددات التقليدية تتعطل بالكامل عند وجود محدد واحد غير صالح",
          en: "Classic comma-separated selector lists fail entirely if one selector is invalid",
        },
        body: {
          ar: "في القائمة العادية `h1, :unknown-pseudo { color: blue; }` يسقط المتصفح **القاعدة كلها** فلا يُلوّن حتى `h1`! أما داخل `:is(h1, :unknown-pseudo)` (قائمة متسامحة `Forgiving Selector List`) فيُطبّق `h1` بنجاح ويتجاهل المجهول فقط.",
          en: "In `h1, :unknown-pseudo { color: blue; }`, the browser discards the **entire rule**! Wrapping them in `:is(h1, :unknown-pseudo)` uses forgiving parsing so `h1` still matches.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحديد الفائز في صراع الأولوية وتبسيط المحددات",
          en: "Resolve a specificity conflict and flatten selector weights",
        },
        prompt: {
          ar: 'لديك زر `<button id="save" class="btn primary">حفظ</button>`. احسب وزن كل من `button.btn.primary` و`#save` و`:where(#save)`، ثم أعد كتابة الأنماط بفئات مسطحة فقط.',
          en: 'Given `<button id="save" class="btn primary">Save</button>`, compute the weights of `button.btn.primary`, `#save`, and `:where(#save)`, then rewrite cleanly with flat classes.',
        },
        hint: {
          ar: "`button.btn.primary` = `(0, 2, 1)`، `#save` = `(1, 0, 0)`، `:where(#save)` = `(0, 0, 0)`.",
          en: "`button.btn.primary` = `(0, 2, 1)`, `#save` = `(1, 0, 0)`, `:where(#save)` = `(0, 0, 0)`.",
        },
        solution: {
          language: "CSS",
          code: ".btn {\n  padding: 0.6rem 1.1rem;\n  border-radius: 8px;\n  border: 1px solid #cbd5e1;\n  background: #fff;\n  color: #0f172a;\n}\n.btn-primary {\n  background: #2563eb;\n  border-color: #2563eb;\n  color: #fff;\n}",
          explanation: {
            ar: "كلا المحددين `.btn` و`.btn-primary` بوزن `(0, 1, 0)`، فيتحكم ترتيب المصدر النظيف دون صراعات `#id`.",
            en: "Both `.btn` and `.btn-primary` stay at `(0, 1, 0)`, letting clean source order govern overrides without `#id` wars.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأولوية متجه ثلاثي `(A, B, C)` يُقارن عمودًا بعمود؛ `#id` واحد يهزم أي عدد من الفئات.",
      "`.a.b` (بلا مسافة) تعني نفس العنصر؛ `.a .b` (بمسافة) تعني عنصرًا بداخل عنصر.",
      "استخدم `:where()` لإنشاء أنماط افتراضية بوزن صفر `(0, 0, 0)` يسهل تخصيصها.",
    ],
    takeawaysEn: [
      "Specificity is a 3-column `(A, B, C)` tuple compared column-by-column; one `#id` outranks any number of classes.",
      "`.a.b` targets one element with both classes; `.a .b` targets a descendant.",
      "Use `:where()` for zero-specificity `(0, 0, 0)` defaults that are effortless to override.",
    ],
    glossary: [
      {
        term: "Specificity `(A, B, C)`",
        definition: {
          ar: "خوارزمية ترجيح تحدد أي قاعدة CSS تفوز عند تطابق عدة محددات على نفس العنصر.",
          en: "The deterministic weighting tuple determining which matching CSS rule wins a declaration conflict.",
        },
      },
    ],
    code: '<style>\n  p { color: #334155; }\n  .card { border: 1px solid #dbe3ef; border-radius: 8px; padding: 16px; }\n  .card.featured { border-color: #2563eb; background: #eef4ff; }\n  #title { color: #1d4ed8; }\n  [type="email"] { direction: ltr; padding: 8px; border: 1px solid #94a3b8; border-radius: 6px; }\n</style>\n<p>فقرة عادية بوزن (0, 0, 1)</p>\n<h2 id="title" class="card featured">عنوان بوزن المعرف (1, 0, 0)</h2>\n<input type="email" placeholder="learner@sanad.academy">',
    quiz: [
      {
        questionAr:
          "أيّ محدد له أعلى أولوية (`Specificity`) من بين المحددات التالية؟",
        questionEn: "Which selector has the highest `Specificity`?",
        optionsAr: [
          "`ul li a.nav-link.active` → `(0, 2, 3)`",
          "`#main-nav` → `(1, 0, 0)`",
          "`:where(#main-nav)` → `(0, 0, 0)`",
          "`div > p::first-line` → `(0, 0, 3)`",
        ],
        optionsEn: [
          "`ul li a.nav-link.active` → `(0, 2, 3)`",
          "`#main-nav` → `(1, 0, 0)`",
          "`:where(#main-nav)` → `(0, 0, 0)`",
          "`div > p::first-line` → `(0, 0, 3)`",
        ],
        answer: 1,
        explanationAr:
          "`#main-nav` يملك `1` في عمود المعرفات `A`، فيتفوق على أي عدد من الفئات والعناصر؛ بينما `:where(...)` وزنه دائمًا صفر.",
        explanationEn:
          "`#main-nav` scores `1` in column `A`, beating any number of classes/elements, while `:where(...)` always has zero weight.",
      },
      {
        questionAr: "ما الفرق بين `.card.active` و`.card .active`؟",
        questionEn:
          "What is the difference between `.card.active` and `.card .active`?",
        optionsAr: [
          "لا يوجد فرق",
          "`.card.active` يطابق عنصرًا واحدًا يملك الفئتين معًا، بينما `.card .active` يطابق عنصر `.active` داخل عنصر `.card`",
          "`.card.active` خطأ نحوي",
          "`.card .active` يستهدف الأخ المجاور",
        ],
        optionsEn: [
          "No difference",
          "`.card.active` matches one element holding both classes; `.card .active` matches an `.active` descendant inside `.card`",
          "`.card.active` is a syntax error",
          "`.card .active` targets an adjacent sibling",
        ],
        answer: 1,
        explanationAr:
          "المسافة في CSS هي رابط النسل (`Descendant Combinator`)، بينما غيابها يدمج الشروط على نفس العنصر.",
        explanationEn:
          "Whitespace acts as the descendant combinator; omitting it creates a compound selector on a single element.",
      },
      {
        questionAr:
          "ما وزن الأولوية (`Specificity`) للمحدد `:where(#hero, .card, h1)`؟",
        questionEn: "What is the specificity of `:where(#hero, .card, h1)`?",
        optionsAr: ["`(1, 0, 0)`", "`(1, 1, 1)`", "`(0, 0, 0)`", "`(0, 1, 1)`"],
        optionsEn: ["`(1, 0, 0)`", "`(1, 1, 1)`", "`(0, 0, 0)`", "`(0, 1, 1)`"],
        answer: 2,
        explanationAr:
          "القاعدة القياسية لـ`:where()` أن وزنه دائمًا `(0, 0, 0)` مهما كانت المحددات بداخله، بخلاف `:is()` الذي يأخذ الوزن الأعلى.",
        explanationEn:
          "`:where()` always contributes `(0, 0, 0)` regardless of its arguments, unlike `:is()` which adopts the highest argument's weight.",
      },
      {
        questionAr: 'ما وزن الأولوية للمحدد `nav a[href^="https"]:hover`؟',
        questionEn:
          'What is the specificity vector of `nav a[href^="https"]:hover`?',
        optionsAr: ["`(0, 2, 2)`", "`(1, 1, 2)`", "`(0, 1, 3)`", "`(0, 3, 1)`"],
        optionsEn: ["`(0, 2, 2)`", "`(1, 1, 2)`", "`(0, 1, 3)`", "`(0, 3, 1)`"],
        answer: 0,
        explanationAr:
          "لا توجد معرفات (`0`)، ويوجد محدد سمة + فئة زائفة (`2`)، وعنصران `nav` و`a` (`2`) → `(0, 2, 2)`.",
        explanationEn:
          "Zero IDs (`0`), one attribute + one pseudo-class (`2`), and two element types `nav` and `a` (`2`) → `(0, 2, 2)`.",
      },
    ],
  },
  {
    slug: "box-model",
    titleAr:
      "نموذج الصندوق (`Box Model`) وانهيار الهوامش (`Margin Collapsing`)",
    titleEn: "The CSS Box Model and Margin Collapsing",
    summaryAr:
      "النموذج الهندسي لحساب أبعاد كل عنصر على الويب: طبقات الصندوق الأربع، الفارق الحسابي بين `content-box` و`border-box`، ظاهرة انهيار الهوامش العمودية، والخصائص المنطقية الصديقة لـRTL.",
    summaryEn:
      "The geometric engine behind every web element: the four box layers, `content-box` vs. `border-box` math, vertical `Margin Collapsing`, and RTL-ready logical box properties.",
    duration: "55 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model",
    prerequisitesAr: ["إتقان محددات CSS الأساسية."],
    prerequisitesEn: ["Understanding of basic CSS selectors."],
    objectivesAr: [
      "حساب العرض والارتفاع الكلي لأي عنصر بدقة في وضعي `content-box` و`border-box`.",
      "التمييز بين الصناديق الكتلية (`block`) والسطرية (`inline`) و`inline-block` في قبول الأبعاد والهوامش.",
      "تفسير ظاهرة **انهيار الهوامش العمودية (`Margin Collapsing`)** ومعرفة متى تحدث وكيف نمنعها (أو نستفيد منها).",
      "توظيف الخصائص المنطقية (`padding-inline`, `margin-block`, `border-inline-start`) ليعمل التصميم تلقائيًا في RTL وLTR.",
    ],
    objectivesEn: [
      "Compute exact rendered box dimensions under both `content-box` and `border-box`.",
      "Distinguish how `block`, `inline`, and `inline-block` boxes treat `width`, `height`, `padding`, and `margin`.",
      "Explain vertical `Margin Collapsing`, when it occurs, and how `Flex`/`Grid` or `BFC` prevent it.",
      "Use logical properties (`padding-inline`, `margin-block`, `border-inline-start`) for native RTL/LTR support.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "طبقات الصندوق الأربع ومعادلة `content-box` مقابل `border-box`",
          en: "The four box layers and `content-box` vs. `border-box` math",
        },
        paragraphs: {
          ar: [
            "يرسم محرك CSS كل عنصر كمستطيل من أربع طبقات متحدة المركز من الداخل إلى الخارج: **المحتوى (`Content`)** → **الحشو الداخلي (`Padding`)** (يرث لون الخلفية) → **الحدود (`Border`)** → **الهامش الخارجي (`Margin`)** (شفاف دائمًا يفصل الصندوق عن جيرانه).",
            "في الوضع الافتراضي التاريخي **`box-sizing: content-box`**، إذا حدّدت `width: 300px; padding: 20px; border: 5px solid;` فسيصبح العرض الفعلي المرسوم **`300 + 20×2 + 5×2 = 350px`** — وهو ما يسبب كسر تخطيط الشبكات والأعمدة! أما في الوضع الحديث **`box-sizing: border-box`** فيُحسب `padding` و`border` **داخل** الـ`300px` ليبقى العرض النهائي `300px` بالضبط (ويبقى المحتوى `250px`). لذلك تبدأ معظم المشاريع بالقاعدة القياسية: `*, *::before, *::after { box-sizing: border-box; }`.",
          ],
          en: [
            "Every rendered element is a rectangular box of four nested layers from inside out: **Content** → **Padding** (shows element background) → **Border** → **Margin** (transparent outer separation).",
            "Under legacy **`box-sizing: content-box`**, `width: 300px; padding: 20px; border: 5px solid;` actually renders at **`300 + 40 + 10 = 350px`**, breaking column math. Under **`box-sizing: border-box`**, `padding` and `border` stay **inside** `300px` (content shrinks to `250px`), which is why production stylesheets begin with `*, *::before, *::after { box-sizing: border-box; }`.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سلوك الصناديق `block` و`inline` و`inline-block`",
            en: "Comparing `block`, `inline`, and `inline-block` box behavior",
          },
          headers: {
            ar: [
              "السلوك",
              "`display: block`",
              "`display: inline`",
              "`display: inline-block`",
            ],
            en: [
              "Behavior",
              "`display: block`",
              "`display: inline`",
              "`display: inline-block`",
            ],
          },
          rows: [
            {
              cellsAr: [
                "يبدأ سطرًا جديدًا؟",
                "نعم",
                "لا (يجري مع النص)",
                "لا (يجري مع النص)",
              ],
              cellsEn: [
                "Starts a new line?",
                "Yes",
                "No (flows inline)",
                "No (flows inline)",
              ],
            },
            {
              cellsAr: [
                "يحترم `width` و`height`؟",
                "نعم",
                "**لا** (تُتجاهل)",
                "نعم",
              ],
              cellsEn: [
                "Respects `width`/`height`?",
                "Yes",
                "**No** (ignored)",
                "Yes",
              ],
            },
            {
              cellsAr: [
                "`margin-top`/`bottom` و`padding` العمودي",
                "تدفع العناصر المجاورة",
                "الهامش العمودي يُتجاهل؛ والحشو العمودي لا يدفع الأسطر",
                "تدفع العناصر المجاورة بالكامل",
              ],
              cellsEn: [
                "Vertical margin & padding",
                "Pushes neighbors",
                "Vertical margin ignored; vertical padding overlaps lines",
                "Pushes neighbors properly",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "انهيار الهوامش العمودية (`Margin Collapsing`) والخصائص المنطقية لـRTL",
          en: "Vertical `Margin Collapsing` and RTL-friendly logical properties",
        },
        paragraphs: {
          ar: [
            "في التدفق الكتلي العادي (`Normal Block Flow`)، عندما يتلامس هامش سفلي لفقرة (`margin-bottom: 24px`) مع هامش علوي لفقرة تليها (`margin-top: 16px`)، **لا يُجمعان إلى `40px`!** بل يندمجان (**ينهاران**) إلى القيمة الأكبر فقط (`24px`). يحدث هذا أيضًا بين الأب وأول/آخر ابن له إذا لم يفصلهما `padding` أو `border`. انتبه: الهوامش الأفقية لا تنهار أبدًا، وكذلك الهوامش داخل حاويات `display: flex` و`display: grid` لا تنهار!",
            'في التطبيقات ثنائية اللغة (عربي RTL وإنجليزي LTR)، استبدل `margin-left`/`padding-right`/`border-left` بالخصائص **المنطقية** مثل `margin-inline-start` و`padding-inline` و`border-inline-start`؛ فتنعكس تلقائيًا مع `dir="rtl"` دون كتابة قاعدة CSS واحدة إضافية!',
          ],
          en: [
            "In normal block flow, adjacent vertical margins—say `margin-bottom: 24px` above `margin-top: 16px`—do **not** sum to `40px`; they **collapse** to the larger value (`24px`). Parent/first-child margins can also collapse unless separated by `padding`, `border`, or a new Block Formatting Context. Horizontal margins and margins inside `display: flex` or `display: grid` **never collapse**!",
            "For bilingual Arabic/English sites, replace physical `margin-left`/`border-left` with **logical properties** (`margin-inline-start`, `padding-inline`, `border-inline-start`) so layouts mirror automatically in RTL and LTR.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `*, *::before, *::after { box-sizing: border-box; }\n.callout {\n  inline-size: min(100%, 36rem);\n  padding-block: 1rem;\n  padding-inline: 1.25rem;\n  border-inline-start: 4px solid #2563eb;\n  background: #eef4ff;\n}`,
          expectedOutput: "[يظهر] صندوق بعرض min(100%,36rem)، حشوة 1rem×1.25rem،\nحد بداية 4px #2563eb (يمين في RTL، يسار في LTR)، خلفية #eef4ff",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محاولة ضبط width أو margin-top على <span> أو <a> دون تغيير display",
          en: "Setting width or margin-top on inline <span> or <a>",
        },
        body: {
          ar: "العناصر السطرية (`inline`) تتجاهل `width` و`height` و`margin-top`/`bottom`. لتنسيق رابط كزر بأبعاد وحشو كامل، حوّله إلى `display: inline-flex` أو `inline-block`.",
          en: "Inline elements ignore `width`, `height`, and top/bottom margins. Switch a button-styled `<a>` to `display: inline-flex` or `inline-block`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مقارنة عملية بين content-box وborder-box في المحرر",
          en: "Hands-on comparison of content-box vs. border-box",
        },
        prompt: {
          ar: "أنشئ صندوقين بنفس `width: 240px; padding: 20px; border: 4px solid #2563eb;`؛ الأول `content-box` والثاني `border-box` وشاهد الفرق البصري في العرض الكلي.",
          en: "Render two boxes with identical `width: 240px; padding: 20px; border: 4px solid #2563eb;`—one `content-box` and one `border-box`—and inspect the width difference.",
        },
        hint: {
          ar: "سيكون عرض الأول `288px` بينما سيبقى الثاني `240px` بالضبط.",
          en: "The first renders at `288px` total while the second stays strictly `240px`.",
        },
        solution: {
          language: "HTML",
          code: '<style>\n  .demo { width: 240px; padding: 20px; border: 4px solid #2563eb; margin-block: 12px; background: #eef4ff; }\n  .legacy { box-sizing: content-box; }\n  .modern { box-sizing: border-box; border-color: #166534; background: #dcfce7; }\n</style>\n<div class="demo legacy">content-box (العرض الفعلي 288px)</div>\n<div class="demo modern">border-box (العرض الفعلي 240px)</div>',
          explanation: {
            ar: "يوضح المثال سبب اعتماد `border-box` عالميًا لتوقع الأبعاد بدقة.",
            en: "Demonstrates visually why `border-box` is the universal modern standard.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `*, *::before, *::after { box-sizing: border-box; }` في بداية كل مشروع.",
      "الهوامش العمودية المتجاورة تنهار إلى الأكبر في التدفق العادي، ولا تنهار داخل Flex/Grid.",
      "استخدم الخصائص المنطقية (`padding-inline`, `border-inline-start`) لدعم RTL وLTR تلقائيًا.",
    ],
    takeawaysEn: [
      "Start every project with `*, *::before, *::after { box-sizing: border-box; }`.",
      "Adjacent vertical margins collapse in normal flow, but never in Flex or Grid containers.",
      "Prefer logical box properties (`padding-inline`, `border-inline-start`) for effortless RTL/LTR layouts.",
    ],
    glossary: [
      {
        term: "Margin Collapsing",
        definition: {
          ar: "اندماج هامشين عموديين متلامسين في التدفق الكتلي العادي ليصبحا هامشًا واحدًا بقيمة الأكبر منهما.",
          en: "The merging of two adjacent vertical margins in normal block flow into a single margin equal to the larger of the two.",
        },
      },
    ],
    code: '<style>\n  .box { width: 240px; padding: 20px; border: 4px solid #2563eb; margin-block: 12px; background: #eef4ff; border-radius: 8px; }\n  .content-box { box-sizing: content-box; }\n  .border-box { box-sizing: border-box; border-color: #166534; background: #dcfce7; }\n</style>\n<div class="box content-box">content-box → 288px</div>\n<div class="box border-box">border-box → 240px</div>',
    quiz: [
      {
        questionAr:
          "ما العرض الفعلي المرسوم لعنصر لديه `box-sizing: content-box; width: 200px; padding: 15px; border: 5px solid;`؟",
        questionEn:
          "What is the total rendered width of `box-sizing: content-box; width: 200px; padding: 15px; border: 5px solid;`?",
        optionsAr: ["`200px`", "`220px`", "`240px`", "`260px`"],
        optionsEn: ["`200px`", "`220px`", "`240px`", "`260px`"],
        answer: 2,
        explanationAr:
          "في `content-box`: العرض الكلي = `200 + 15×2 + 5×2 = 240px`.",
        explanationEn:
          "Under `content-box`: total width = `200 + 15*2 + 5*2 = 240px`.",
      },
      {
        questionAr:
          "في التدفق الكتلي العادي، إذا كان لفقرة `margin-bottom: 30px` وللفقرة التالية `margin-top: 20px`، فكم تبلغ المسافة بينهما؟",
        questionEn:
          "In normal block flow, if a paragraph has `margin-bottom: 30px` and the next has `margin-top: 20px`, what is the vertical gap?",
        optionsAr: [
          "`50px`",
          "`30px` (بسبب انهيار الهوامش العمودية)",
          "`20px`",
          "`10px`",
        ],
        optionsEn: [
          "`50px`",
          "`30px` (vertical margin collapsing)",
          "`20px`",
          "`10px`",
        ],
        answer: 1,
        explanationAr:
          "تنهار الهوامش العمودية المتجاورة في التدفق العادي إلى القيمة الأكبر (`max(30px, 20px) = 30px`).",
        explanationEn:
          "Adjacent vertical block margins collapse to the larger value (`max(30px, 20px) = 30px`).",
      },
      {
        questionAr:
          "ما الخاصية المنطقية المكافئة لـ`border-right` في RTL و`border-left` في LTR معًا؟",
        questionEn:
          "Which logical property automatically maps to `border-right` in RTL and `border-left` in LTR?",
        optionsAr: [
          "`border-block-start`",
          "`border-inline-start`",
          "`border-top`",
          "`border-inline-end`",
        ],
        optionsEn: [
          "`border-block-start`",
          "`border-inline-start`",
          "`border-top`",
          "`border-inline-end`",
        ],
        answer: 1,
        explanationAr:
          "محور `inline` يتبع اتجاه الكتابة الأفقي، و`start` هي بداية السطر (اليمين في العربية واليسار في الإنجليزية).",
        explanationEn:
          "The `inline` axis follows text direction, so `inline-start` is right in RTL and left in LTR.",
      },
      {
        questionAr:
          "ماذا يحدث عند تطبيق `width: 200px; margin-top: 30px;` على عنصر `<span>` افتراضي (`display: inline`)؟",
        questionEn:
          "What happens when `width: 200px; margin-top: 30px;` is applied to a default `display: inline` `<span>`?",
        optionsAr: [
          "يتمدد إلى `200px` ويدفع السطر الأعلى بمقدار `30px`",
          "يتجاهل المتصفح كلاً من `width` و`margin-top` لأن العنصر `inline`",
          "يتحول تلقائيًا إلى `block`",
          "يختفي النص",
        ],
        optionsEn: [
          "Expands to `200px` and pushes the line above by `30px`",
          "Both `width` and `margin-top` are ignored because the element is `inline`",
          "Automatically converts to `block`",
          "Hides the text",
        ],
        answer: 1,
        explanationAr:
          "العناصر السطرية (`inline`) تحجم حسب محتواها وتتجاهل `width`/`height` والهوامش العمودية.",
        explanationEn:
          "Inline elements size strictly to content and ignore `width`, `height`, and top/bottom margins.",
      },
    ],
  },
  {
    slug: "flexbox-grid",
    titleAr:
      "التخطيط الحديث: `Flexbox` (أحادي البعد) و`CSS Grid` (ثنائي البعد)",
    titleEn: "Modern CSS Layout: Flexbox (1D) and CSS Grid (2D)",
    summaryAr:
      "هندسة التخطيطات الاحترافية دون Hacks قديمة: محاور Flexbox وخصائص المرونة (`flex: grow shrink basis`)، وبناء شبكات متجاوبة تلقائية بـCSS Grid عبر `fr` و`repeat(auto-fit, minmax(...))` و`gap`.",
    summaryEn:
      "Architect modern responsive layouts cleanly: Flexbox axes and `flex: grow shrink basis`, plus two-dimensional CSS Grid with `fr`, `repeat(auto-fit, minmax(...))`, `grid-template-areas`, and `gap`.",
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout",
    prerequisitesAr: ["إتقان نموذج الصندوق (`Box Model`) و`border-box`."],
    prerequisitesEn: ["Mastery of the `Box Model` and `border-box`."],
    objectivesAr: [
      "التمييز المعماري بين `Flexbox` (توزيع محتوى على محور واحد) و`CSS Grid` (تخطيط صفوف وأعمدة معًا).",
      "إتقان المحور الرئيسي (`Main Axis`) والمتقاطع (`Cross Axis`) في Flexbox وخصائص `justify-content` و`align-items` و`flex`.",
      "بناء شبكة بطاقات متجاوبة تلقائيًا بلا `@media` باستخدام `grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`.",
      "الحذر من إعادة الترتيب البصري (`order`) التي تخالف ترتيب DOM فتضر بلوحة المفاتيح وقارئات الشاشة.",
    ],
    objectivesEn: [
      "Choose purposefully between `Flexbox` (1D content-out flow) and `CSS Grid` (2D layout-in structure).",
      "Master Flexbox main/cross axes, `justify-content`, `align-items`, `flex-wrap`, and `flex: grow shrink basis`.",
      "Build intrinsic responsive grids without media queries via `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`.",
      "Avoid visual reordering (`order`) that diverges from DOM/Tab focus order.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        "title": {
          "ar": "أساس التجاوب أولًا: @media قبل التخطيطات الكبيرة",
          "en": "Responsive basics first: @media before big layouts"
        },
        "paragraphs": {
          "ar": [
            "قبل Flexbox وGrid، امتلك أداة التجاوب الأصلية: قاعدة @media تطبّق تنسيقات مختلفة بحسب عرض الشاشة، فتقرأ الصفحة جيدًا على الهاتف والحاسوب معًا. ابدأ دائمًا بتنسيق الهاتف أولًا (Mobile First)، ثم أضف قواعد للشاشات الأوسع عند نقاط تحوّل (Breakpoints) تختارها حيث يبدأ التصميم بالانكسار، لا حيث تنتهي أسماء الأجهزة.",
            "جرّب المثال أدناه ثم صغّر نافذة المتصفح وكبّرها ببطء: عند عرض 700 بكسل فأقل تصغر الحروف وتتكدس البطاقات، وفوقه تتسع. هذه القاعدة الواحدة هي أساس كل تصميم متجاوب، وما يأتي بعدها في الدرس يبني التخطيط داخل كل حجم."
          ],
          "en": [
            "Before Flexbox and Grid, own the original responsive tool: an @media rule applies different styles by screen width, so the page reads well on phone and computer alike. Always start with the phone layout first (mobile first), then add rules for wider screens at breakpoints chosen where the design starts to break, not where device names end.",
            "Try the example below, then slowly shrink and grow your browser window: at 700 pixels and below the text shrinks and cards stack; above it they spread out. This single rule is the foundation of all responsive design, and what follows in the lesson builds layout inside each size."
          ]
        },
        "code": {
          "language": "css",
          "snippet": "/* الأساس: تنسيق الهاتف أولًا */\n.cards { display: grid; gap: 12px; }\nh1 { font-size: 24px; }\n\n/* الشاشات الأوسع من 700px: بطاقات متجاورة وحروف أكبر */\n@media (min-width: 700px) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n  h1 { font-size: 40px; }\n}",
          "explanation": {
            "ar": "قاعدة واحدة بنقطة تحوّل واحدة تغيّر التخطيط وحجم الحروف معًا؛ صغّر النافذة وكبّرها لترى لحظة التحوّل بعينك.",
            "en": "One rule with one breakpoint changes layout and type size together; resize the window to see the exact moment of change."
          },
          "expectedOutput": "(عرض ضيق: بطاقات متكدسة وعنوان صغير؛ عرض واسع: ثلاث بطاقات متجاورة وعنوان كبير)"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "اختر نقطة التحوّل حيث ينكسر محتواك أنت، لا من قائمة أجهزة جاهزة؛ المحتوى هو من يقرر، والأجهزة تتغير كل عام.",
            "en": "Choose the breakpoint where your own content breaks, not from a ready-made device list; content decides, and devices change every year."
          }
        }
      },
      {
        title: {
          ar: "محاور `Flexbox` وقوة الخاصية المختصرة `flex`",
          en: "Flexbox axes and the `flex` shorthand",
        },
        paragraphs: {
          ar: [
            'يعتمد **`Flexbox`** على محورين: **المحور الرئيسي (`Main Axis`)** يحدده `flex-direction` (افتراضيًا `row`، وينعكس تلقائيًا مع `dir="rtl"` فيبدأ من اليمين!)، و**المحور المتقاطع (`Cross Axis`)** العمودي عليه. تتحكم **`justify-content`** بالتوزيع على المحور الرئيسي، بينما تتحكم **`align-items`** بالمحاذاة على المحور المتقاطع.',
            "على العناصر الأبناء (`Flex Items`)، تختصر **`flex: 1 1 14rem`** ثلاث خصائص: `flex-grow` (معامل التمدد لملء الفراغ)، `flex-shrink` (معامل الانكماش عند ضيق المساحة)، و`flex-basis` (الحجم الابتدائي المثالي قبل التوزيع). وتُستخدم **`gap`** للفواصل النظيفة بين العناصر دون الحاجة لهوامش سالبة!",
          ],
          en: [
            '**`Flexbox`** aligns items along two axes: the **Main Axis** controlled by `flex-direction` (`row` by default—reversing automatically in `dir="rtl"`!), and the perpendicular **Cross Axis**. **`justify-content`** distributes space along the main axis; **`align-items`** aligns along the cross axis.',
            "On child flex items, **`flex: 1 1 14rem`** combines `flex-grow`, `flex-shrink`, and `flex-basis`. Always prefer **`gap`** for clean gutters without negative margin hacks.",
          ],
        },
      },
      {
        title: {
          ar: "شبكات `CSS Grid` ثنائية الأبعاد والنمط الذهبي المتجاوب بلا Media Queries",
          en: "Two-dimensional `CSS Grid` and the intrinsic responsive grid pattern",
        },
        paragraphs: {
          ar: [
            "عندما تحتاج لمحاذاة عناصر عبر **الصفوف والأعمدة معًا** (مثل شبكة البطاقات أو هيكل الصفحة `Header + Main + Aside + Footer`)، فإن **`CSS Grid`** هو الأداة المثلى. تُمثّل وحدة **`1fr`** حصة مرنة من المساحة المتبقية بعد المسارات الثابتة والـ`gap`.",
            "النمط الذهبي للشبكات المتجاوبة الحديثة: **`grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr))`**. وجود `min(100%, 15rem)` يحمي الشاشات الأضيق من `15rem` من التمرير الأفقي، بينما يتكفل `auto-fit` بإضافة أو إنقاص الأعمدة تلقائيًا حسب عرض الحاوية!",
          ],
          en: [
            "When aligning items across **both rows and columns simultaneously** (card grids, page shells), **`CSS Grid`** excels. The **`fr`** unit allocates fractions of remaining free space after fixed tracks and `gap`.",
            "The golden intrinsic grid pattern—**`grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr))`**—automatically adapts column counts to viewport width without media queries, while `min(100%, 15rem)` prevents overflow on ultra-narrow screens.",
          ],
        },
        table: {
          title: {
            ar: "متى نختار `Flexbox` ومتى نختار `CSS Grid`؟",
            en: "Choosing `Flexbox` vs. `CSS Grid`",
          },
          headers: {
            ar: ["السيناريو", "الأداة الأنسب", "السبب"],
            en: ["Scenario", "Best tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "شريط تنقل، مجموعة أزرار، شارات، أيقونة + نص",
                "`Flexbox`",
                "توزيع أحادي المحور يعتمد على أحجام المحتوى.",
              ],
              cellsEn: [
                "Navbar, button groups, badges, icon + label",
                "`Flexbox`",
                "1D content-driven distribution.",
              ],
            },
            {
              cellsAr: [
                "شبكة بطاقات متساوية، هيكل صفحة كامل",
                "`CSS Grid`",
                "تحكم ثنائي الأبعاد في الصفوف والأعمدة مع محاذاة دقيقة.",
              ],
              cellsEn: [
                "Card grids, full page shells",
                "`CSS Grid`",
                "2D row + column track control.",
              ],
            },
            {
              cellsAr: [
                "توسيط عنصر واحد أفقيًا وعموديًا",
                "`display: grid; place-items: center;`",
                "سطران فقط بأوضح دلالة ممكنة.",
              ],
              cellsEn: [
                "Centering a single item both ways",
                "`display: grid; place-items: center;`",
                "Concise two-line centering.",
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
          ar: "استخدام خاصية order لتغيير الترتيب المنطقي للروابط والأزرار",
          en: "Using CSS order to rearrange interactive elements",
        },
        body: {
          ar: "خاصية `order` (و`flex-direction: row-reverse`) تغيّر الترتيب **البصري فقط** بينما يبقى ترتيب `Tab` وقارئات الشاشة مطابقًا لـDOM، مما يربك مستخدمي لوحة المفاتيح (`WCAG 2.4.3`). عدّل ترتيب HTML نفسه بدل `order`.",
          en: "`order` and `row-reverse` change visual order without changing DOM or `Tab` focus order, confusing keyboard users (`WCAG 2.4.3`). Fix the HTML source order instead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء شريط تنقل بـFlexbox وشبكة بطاقات تلقائية بـGrid",
          en: "Combine a Flexbox header with an intrinsic CSS Grid of cards",
        },
        prompt: {
          ar: "أنشئ تخطيطًا يضم شريطًا علويًا بـ`Flexbox` (`justify-content: space-between; align-items: center;`) وشبكة من 3 بطاقات بـ`CSS Grid` تستخدم `auto-fit` و`minmax` و`gap`.",
          en: "Build a Flexbox header (`justify-content: space-between; align-items: center;`) above a 3-card intrinsic CSS Grid using `auto-fit`, `minmax`, and `gap`.",
        },
        hint: {
          ar: "استخدم `minmax(min(100%, 11rem), 1fr)` حتى تعمل البطاقات بسلاسة داخل عرض نافذة المعاينة.",
          en: "Use `minmax(min(100%, 11rem), 1fr)` so cards wrap smoothly inside the preview pane.",
        },
        solution: {
          language: "HTML",
          code: '<style>\n  .bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; background: #0f172a; color: #fff; border-radius: 8px; }\n  .grid { margin-top: 1rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr)); gap: 0.75rem; }\n  .card { background: #eef4ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 1rem; font-weight: bold; }\n</style>\n<header class="bar">\n  <strong>أكاديمية سند</strong>\n  <span>Flexbox + Grid</span>\n</header>\n<section class="grid">\n  <article class="card">البطاقة 1</article>\n  <article class="card">البطاقة 2</article>\n  <article class="card">البطاقة 3</article>\n</section>',
          explanation: {
            ar: "يستخدم الشريط العلوي Flexbox للتوزيع أحادي البعد، بينما تبني البطاقات شبكة ثنائية الأبعاد تتكيف تلقائيًا مع المساحة.",
            en: "Flexbox handles the 1D header bar while CSS Grid auto-fits the 2D card grid.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `Flexbox` للمحور الواحد و`CSS Grid` للصفوف والأعمدة معًا، واعتمد `gap` للفواصل.",
      "النمط `repeat(auto-fit, minmax(min(100%, 15rem), 1fr))` يبني شبكات متجاوبة بلا `@media`.",
      "تجنب `order` على العناصر التفاعلية للحفاظ على توافق `Tab` مع الترتيب البصري.",
    ],
    takeawaysEn: [
      "Use `Flexbox` for 1D alignment, `CSS Grid` for 2D tracks, and `gap` for gutters.",
      "`repeat(auto-fit, minmax(min(100%, 15rem), 1fr))` creates media-query-free responsive grids.",
      "Avoid `order` on interactive elements so keyboard focus order stays coherent.",
    ],
    glossary: [
      {
        term: "`fr` (Fraction Unit)",
        definition: {
          ar: "وحدة مرنة في CSS Grid تمثّل حصة نسبية من المساحة الحرة المتبقية داخل حاوية الشبكة.",
          en: "A CSS Grid length unit representing a fraction of available free space inside the grid container.",
        },
      },
    ],
    code: '<style>\n  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); gap: 12px; }\n  .card { display: flex; flex-direction: column; justify-content: space-between; background: #eef4ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 16px; min-height: 100px; }\n</style>\n<div class="grid">\n  <div class="card"><strong>HTML</strong><span>28 درسًا</span></div>\n  <div class="card"><strong>CSS</strong><span>31 درسًا</span></div>\n  <div class="card"><strong>JavaScript</strong><span>قريبًا</span></div>\n</div>',
    quiz: [
      {
        questionAr:
          "في حاوية `display: flex; flex-direction: row;`، أي خاصية تتحكم بالمحاذاة على المحور الرئيسي (الأفقي)؟",
        questionEn:
          "Inside `display: flex; flex-direction: row;`, which property aligns items along the main (horizontal) axis?",
        optionsAr: [
          "`align-items`",
          "`justify-content`",
          "`align-content`",
          "`grid-auto-flow`",
        ],
        optionsEn: [
          "`align-items`",
          "`justify-content`",
          "`align-content`",
          "`grid-auto-flow`",
        ],
        answer: 1,
        explanationAr:
          "`justify-content` تعمل دائمًا على المحور الرئيسي (`Main Axis`)، بينما `align-items` على المحور المتقاطع (`Cross Axis`).",
        explanationEn:
          "`justify-content` always controls the main axis, whereas `align-items` aligns along the cross axis.",
      },
      {
        questionAr:
          "ماذا تمثّل الوحدة `1fr` في `grid-template-columns: 200px 1fr 2fr;`؟",
        questionEn:
          "What does `1fr` represent in `grid-template-columns: 200px 1fr 2fr;`?",
        optionsAr: [
          "100 بكسل ثابتة",
          "حصة واحدة (ثلث) من المساحة المتبقية بعد خصم `200px` والـ`gap`، بينما يأخذ `2fr` الثلثين",
          "نسبة من ارتفاع الشاشة",
          "حجم خط الجذر `rem`",
        ],
        optionsEn: [
          "A fixed 100px track",
          "One-third of remaining free space after subtracting `200px` and gaps, while `2fr` receives two-thirds",
          "A percentage of viewport height",
          "Root font size `rem`",
        ],
        answer: 1,
        explanationAr:
          "يُخصم المسار الثابت `200px` والفواصل أولًا، ثم تُقسم المساحة الحرة بنسبة `1:2`.",
        explanationEn:
          "Fixed tracks and gaps are subtracted first, then leftover free space is split in a `1:2` ratio.",
      },
      {
        questionAr:
          "لماذا نضع `min(100%, 16rem)` داخل `minmax(min(100%, 16rem), 1fr)` في CSS Grid؟",
        questionEn:
          "Why wrap `16rem` inside `min(100%, 16rem)` in `minmax(min(100%, 16rem), 1fr)`?",
        optionsAr: [
          "لمنع التمرير الأفقي عندما يصبح عرض الحاوية أو الهاتف أضيق من `16rem`",
          "لزيادة عدد الأعمدة إلى 16 عمودًا",
          "لتفعيل Flexbox تلقائيًا",
          "لإخفاء البطاقات الزائدة",
        ],
        optionsEn: [
          "To prevent horizontal overflow when the container or viewport is narrower than `16rem`",
          "To force 16 columns",
          "To enable Flexbox fallback",
          "To hide overflowing cards",
        ],
        answer: 0,
        explanationAr:
          "إذا كان عرض الشاشة `220px` فقط (`< 16rem`)، فإن `min(100%, 16rem)` يقلّص الحد الأدنى للعمود إلى `100%` بدل الخروج عن الشاشة.",
        explanationEn:
          "On narrow containers smaller than `16rem`, `min(100%, 16rem)` caps the track minimum to `100%` so it never overflows.",
      },
      {
        questionAr:
          "ما خطر استخدام `order: -1` في Flexbox على عنصر رابط أو زر؟",
        questionEn:
          "What accessibility risk does `order: -1` introduce on interactive links or buttons?",
        optionsAr: [
          "يعطل النقر بالفأرة",
          "يفصل الترتيب البصري عن ترتيب DOM وتسلسل `Tab` في لوحة المفاتيح",
          "يحذف العنصر من `Render Tree`",
          "يمنع تطبيق الألوان",
        ],
        optionsEn: [
          "Disables mouse clicks",
          "Disconnects visual order from DOM and keyboard `Tab` focus order",
          "Removes the element from the Render Tree",
          "Disables background colors",
        ],
        answer: 1,
        explanationAr:
          "لوحة المفاتيح وقارئات الشاشة تتبع ترتيب DOM؛ لذا فإن التلاعب البصري بـ`order` يصنع قفزات تركيز مربكة.",
        explanationEn:
          "Keyboards and screen readers follow DOM order, so visual reordering causes jarring focus jumps.",
      },
    ],
  },
];
