import type { HtmlLesson } from "@/data/courses/html/types";

export const htmlUnit2Part2: HtmlLesson[] = [
  {
    slug: "debugging-html",
    title: {
      ar: "تصحيح أخطاء HTML وخوارزميات الاسترداد وأدوات المطور",
      en: "Debugging HTML, parser error recovery, and DevTools",
    },
    description: {
      ar: "لماذا لا يتوقف المتصفح عند أخطاء HTML كما تفعل لغات البرمجة؟ فهم خوارزمية إصلاح الأخطاء (`Error Recovery`) في HTML5، وفحص شجرة DOM الحية في `DevTools`، والتحقق الآلي بمدقق `W3C Nu HTML Checker`.",
      en: "Why browsers don't crash on malformed HTML like compilers do: HTML5 tree-construction error recovery, inspecting live DOM vs. raw source in `DevTools`, and automated validation with the `W3C Nu HTML Checker`.",
    },
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Debugging_HTML",
    prerequisites: {
      ar: ["إتقان قواعد التعشيش (`LIFO`) والوسوم المغلقة والفارغة."],
      en: ["Understanding of `LIFO` nesting and normal vs. void tags."],
    },
    objectives: {
      ar: [
        "تفسير الفرق بين **عرض المصدر (`View Source`)** و**شجرة DOM الحية (`Elements Inspector`)** في `DevTools`.",
        "فهم أسلوب HTML5 المتسامح في إصلاح الأخطاء (`Permissive Parsing`) ومخاطره الخفية على CSS وJavaScript.",
        "تشخيص أكثر 5 أخطاء HTML شيوعًا (الوسوم غير المغلقة، علامات التنصيص الناقصة، التعشيش الخاطئ، `id` المكرر، والروابط المكسورة).",
        "استخدام مدقق `W3C Nu HTML Checker` وتبويبي `Elements` و`Accessibility` في `DevTools` للتحقق المنهجي.",
      ],
      en: [
        "Explain the difference between **View Source** and the live **DOM Inspector (`Elements`)** in `DevTools`.",
        "Understand HTML5's permissive error-recovery parsing and how silent DOM repairs break CSS and JavaScript.",
        "Diagnose the 5 most frequent HTML bugs (unclosed tags, missing quotes, invalid nesting, duplicate `id`s, broken asset paths).",
        "Audit pages systematically with the `W3C Nu HTML Checker` and DevTools `Elements`, `Console`, `Network`, and `Accessibility` panels.",
      ],
    },
    sections: [
      {
        title: {
          ar: "لماذا لا «ينهار» HTML؟ وخدعة الفرق بين المصدر وDOM",
          en: "Why HTML doesn't crash—and View Source vs. live DOM",
        },
        body: {
          ar: "كيف يصلح المتصفح الشيفرة المعطوبة بصمت ولماذا يجب فحص تبويب Elements دائمًا.",
          en: "How browsers silently repair malformed markup and why inspecting the live DOM matters.",
        },
        paragraphs: {
          ar: [
            "في لغات مثل `TypeScript` أو `Java` أو `Python`، يؤدي نسيان قوس أو علامة تنصيص إلى إيقاف التنفيذ برسالة خطأ صريحة (`SyntaxError`). أما HTML فيتبع فلسفة **التسامح مع الأخطاء (`Permissive / Resilient Parsing`)**؛ لأن الويب صُمم بحيث لا يرى المستخدم العادي شاشة خطأ فارغة بسبب وسم ناقص في صفحة ما.",
            'حدّدت مواصفة `HTML5` خوارزمية دقيقة وموحّدة لإصلاح الأخطاء (`Tree Construction Error Recovery`) حتى تتصرف جميع المتصفحات بالطريقة نفسها. لكن هذا الإصلاح الصامت قد يخدع المطور: فعندما تنسى علامة تنصيص إغلاق في سمة مثل `<a href="/courses>الكورسات</a>`، قد «يبتلع» المتصفح الوسوم التالية داخل قيمة `href` فتختفي نصف الصفحة!',
            "لهذا يجب التمييز دائمًا بين أمرين في المتصفح: **عرض المصدر (`View Source — Ctrl+U`)** الذي يُظهر النص الخام القادم من الخادم قبل التحليل، و**لوحة العناصر (`DevTools → Elements`)** التي تعرض شجرة DOM الحقيقية **بعد** إصلاح المتصفح وتشغيل JavaScript.",
          ],
          en: [
            "In compiled or interpreted languages such as `TypeScript`, `Java`, or `Python`, a missing brace or quote halts execution with a `SyntaxError`. HTML intentionally uses **permissive, resilient parsing** so end users never face a blank crash screen due to one broken tag.",
            'HTML5 standardized exact **error-recovery rules** across browsers. However, silent repair can cause baffling bugs: forgetting a closing quote in `<a href="/courses>Courses</a>` causes the parser to swallow subsequent tags into `href`, making half the page vanish!',
            "Always distinguish two browser views: **View Source (`Ctrl+U`)** shows raw bytes sent by the server before parsing, whereas **DevTools `Elements`** displays the live DOM tree **after** browser error recovery and JavaScript execution.",
          ],
        },
        code: '<!-- مثال به 3 أخطاء صامتة -->\n<p>تعلّم <strong>HTML\n<p>الفقرة الثانية</p>\n<a href="/courses>تصفح المقررات</a>\n\n<!-- النسخة المصحّحة -->\n<p>تعلّم <strong>HTML</strong></p>\n<p>الفقرة الثانية</p>\n<a href="/courses">تصفح المقررات</a>',
        expectedOutput: "المتصفح يُصلح الأخطاء صامتًا ويعرض:\nتعلّم HTML\nالفقرة الثانية\nتصفح المقررات (رابط)\n(والنسخة المصحّحة تعرض النص نفسه ببنية سليمة)",
        codeExplanation: {
          ar: "في النسخة الخاطئة، يُغلق المتصفح `<p>` الأولى تلقائيًا عند رؤية `<p>` الثانية لكنه قد يكرر وسم `<strong>` مفتوحًا في الفقرة التالية (`Adoption Agency Algorithm`)، كما يبتلع الرابط غير المغلق النص التالي.",
          en: "In the broken markup, the parser auto-closes the first `<p>` when seeing the second, re-opens unclosed `<strong>` via the Adoption Agency Algorithm, and swallows markup into the unclosed `href` quote.",
        },
      },
      {
        title: {
          ar: "منهجية التصحيح الاحترافية (DevTools + W3C Validator)",
          en: "Systematic HTML debugging workflow (DevTools + W3C Validator)",
        },
        body: {
          ar: "أربع خطوات منهجية لاكتشاف أي خلل في البنية أو الموارد أو الإتاحة خلال دقائق.",
          en: "A four-step engineering checklist to pinpoint markup, asset, and accessibility bugs rapidly.",
        },
        paragraphs: {
          ar: [
            "عند حدوث خلل غير متوقع في عرض صفحة HTML، اتبع هذه المنهجية بدل التخمين العشوائي:\n1) **افحص شجرة DOM في `Elements`:** قارن بين ما كتبته في المحرر وبين الشجرة الفعلية؛ هل أُغلق عنصر قبل أوانه؟ هل خرجت بطاقة من حاويتها؟\n2) **افحص تبويبي `Console` و`Network`:** للتحقق من أخطاء `404 Not Found` في مسارات الصور أو CSS أو السكربتات (تذكّر أن أنظمة Linux حساسة لحالة الأحرف: `Logo.png` يختلف عن `logo.png`!).\n3) **شغّل مدقق `W3C Nu HTML Checker`:** يكشف فورًا الوسوم غير المغلقة، ومعرّفات `id` المكررة، والسمات المهجورة، وأخطاء التعشيش.\n4) **افحص تبويب `Accessibility` في `DevTools`:** تأكد أن كل زر ورابط وحقل يملك `Accessible Name` ودورًا صحيحًا.",
          ],
          en: [
            "When a page renders unexpectedly, follow a repeatable workflow instead of guessing:\n1) **Inspect `DevTools → Elements`:** compare your source against the live DOM—was an element closed prematurely or pushed outside its container?\n2) **Check `Console` and `Network`:** spot `404` failures on images, stylesheets, or scripts (remember Linux servers are case-sensitive: `Logo.png` ≠ `logo.png`).\n3) **Run the `W3C Nu HTML Checker`:** catches unclosed tags, duplicate `id`s, invalid nesting, and obsolete attributes instantly.\n4) **Inspect the `Accessibility` pane:** verify every button, link, and input exposes a clear `Accessible Name` and role.",
          ],
        },
        table: {
          title: {
            ar: "دليل تشخيص أعراض أخطاء HTML الشائعة",
            en: "Diagnostic guide for common HTML bug symptoms",
          },
          headers: {
            ar: ["العَرَض الظاهر", "السبب المحتمل في HTML", "أداة الاكتشاف"],
            en: [
              "Visible symptom",
              "Likely HTML root cause",
              "Best tool to verify",
            ],
          },
          rows: [
            {
              cellsAr: [
                "اختفاء قسم كامل من الصفحة",
                "علامة تنصيص غير مغلقة في سمة أو تعليق `<!--` غير مغلق بـ`-->`",
                "`DevTools Elements` + `W3C Validator`",
              ],
              cellsEn: [
                "A whole page section disappears",
                "Unclosed attribute quote or unclosed `<!--` comment",
                "`DevTools Elements` + `W3C Validator`",
              ],
            },
            {
              cellsAr: [
                "تنسيق CSS لا يُطبّق أو أبعاد الصندوق غريبة",
                "غياب `<!doctype html>` (وضع `Quirks Mode`) أو خطأ إملائي في اسم `class`",
                "كتابة `document.compatMode` في `Console`",
              ],
              cellsEn: [
                "Unexpected CSS box-model behavior",
                "Missing `<!doctype html>` (`Quirks Mode`) or `class` typo",
                "Run `document.compatMode` in `Console`",
              ],
            },
            {
              cellsAr: [
                "الصورة أو ملف CSS لا يُحمّل على الخادم رغم عمله محليًا",
                "مسار نسبي خاطئ أو اختلاف حالة الأحرف (`Case Sensitivity`)",
                "`DevTools Network` (حالة 404)",
              ],
              cellsEn: [
                "Image or CSS works locally but 404s in production",
                "Wrong relative path or filename case mismatch",
                "`DevTools Network` (404 status)",
              ],
            },
            {
              cellsAr: [
                "النقر على `<label>` يفعّل الحقل الخطأ",
                "تكرار نفس قيمة `id` في أكثر من عنصر",
                "`W3C Nu HTML Checker`",
              ],
              cellsEn: [
                "Clicking a `<label>` focuses the wrong field",
                "Duplicate `id` values in the document",
                "`W3C Nu HTML Checker`",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "tip",
        title: {
          ar: "تحقق من وضع المعايير بسطر واحد في Console",
          en: "Verify Standards Mode with one Console expression",
        },
        body: {
          ar: 'افتح `DevTools → Console` واكتب `document.compatMode`. إذا طبع `"CSS1Compat"` فصفحتك تعمل بوضع المعايير القياسي، أما إذا طبع `"BackCompat"` فصفحتك عالقة في `Quirks Mode` بسبب غياب أو خطأ في `<!doctype html>`.',
          en: 'Run `document.compatMode` in DevTools Console: `"CSS1Compat"` confirms Standards Mode, whereas `"BackCompat"` reveals your page fell back to `Quirks Mode`.',
        },
      },
    ],
    exercise: {
      ar: "اكتشف وأصلح جميع الأخطاء الخمسة في مقتطف HTML معطوب (اقتباس ناقص، تعشيش خاطئ، `id` مكرر، عنصر فارغ مغلق، ورابط بلا نص وصفي).",
      en: "Identify and repair all five defects in a broken HTML snippet (unclosed quote, invalid nesting, duplicate `id`, closed void tag, and non-descriptive link).",
    },
    exercises: [
      {
        title: {
          ar: "ورشة تصحيح شيفرة HTML معطوبة (5 عيوب)",
          en: "Debugging lab: repair 5 HTML defects",
        },
        prompt: {
          ar: 'انسخ المقتطف المعطوب التالي إلى المختبر وشخّص عيوبه الخمسة ثم أعد كتابته سليمًا: `<section><h2 id="info">معلومات</h2><p id="info">اقرأ <a href="/guide>هنا</a><ul><li>بند</li></ul></p><br></br></section>`',
          en: 'Diagnose and repair all 5 bugs in: `<section><h2 id="info">Info</h2><p id="info">Read <a href="/guide>here</a><ul><li>Item</li></ul></p><br></br></section>`',
        },
        requirements: {
          ar: [
            'إزالة تكرار `id="info"`.',
            'إغلاق علامة التنصيص في `href="/guide"` وكتابة نص رابط وصفي بدل «هنا».',
            "إخراج `<ul>` من داخل `<p>` لأن `<p>` لا تقبل عناصر كتلية.",
            "إزالة الوسم الختامي غير الصالح `</br>` (أو استبدال `<br>` بتباعد مناسب).",
          ],
          en: [
            'Eliminate duplicate `id="info"`.',
            "Close the `href=\"/guide\"` quote and use descriptive link text instead of 'here'.",
            "Move `<ul>` outside `<p>` since `<p>` cannot contain block elements.",
            "Remove the invalid closing `</br>` tag.",
          ],
        },
        hint: {
          ar: "انتبه إلى أن المتصفح أغلق `<p>` تلقائيًا قبل `<ul>` وترك `</p>` زائدًا في النهاية.",
          en: "Notice the browser auto-closed `<p>` right before `<ul>`, leaving a stray `</p>` after `</ul>`.",
        },
        solution: {
          language: "HTML",
          code: '<section aria-labelledby="info-heading">\n  <h2 id="info-heading">معلومات الدرس</h2>\n  <p>اطّلع على <a href="/guide">دليل تصحيح أخطاء HTML الكامل</a>.</p>\n  <ul>\n    <li>افحص شجرة DOM في DevTools.</li>\n  </ul>\n</section>',
          explanation: {
            ar: "كل عيب عُولج من جذره: معرفات فريدة، سمة `href` مغلقة، نص رابط وصفي، خروج `<ul>` من `<p>`، وحذف `</br>` غير الصالح.",
            en: "All five defects are resolved: unique `id`, closed `href` quote, descriptive link text, `<ul>` moved outside `<p>`, and invalid `</br>` removed.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "محلل HTML5 يصلح الأخطاء بصمت وفق خوارزمية قياسية، مما قد يولّد شجرة DOM مختلفة عمّا تتخيله.",
        "استخدم `DevTools Elements` لرؤية DOM الحي، و`Network` لمسارات 404، و`W3C Nu HTML Checker` للتحقق الصارم.",
        'تأكد من عمل الصفحة في وضع المعايير عبر `document.compatMode === "CSS1Compat"`.',
      ],
      en: [
        "HTML5 parsers repair errors silently, which can generate unexpected DOM structures.",
        "Combine `DevTools Elements`, `Network`, `Accessibility`, and `W3C Nu HTML Checker` for reliable debugging.",
        'Verify Standards Mode via `document.compatMode === "CSS1Compat"`.',
      ],
    },
    glossary: [
      {
        term: "Error Recovery (HTML5 Parsing)",
        definition: {
          ar: "مجموعة القواعد القياسية التي يطبقها المتصفح لتحويل شيفرة HTML غير المكتملة أو المتداخلة خطأً إلى شجرة DOM متماسكة.",
          en: "Standardized parser rules that convert malformed HTML into a predictable DOM tree without crashing.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "ما الفرق بين `View Source` ولوحة `Elements` في أدوات المطور (`DevTools`)؟",
        questionEn:
          "What is the difference between `View Source` and the `DevTools Elements` panel?",
        optionsAr: [
          "لا يوجد فرق بينهما",
          "`View Source` يعرض النص الخام القادم من الخادم، بينما `Elements` يعرض شجرة DOM الحية بعد إصلاح المتصفح وتشغيل JavaScript",
          "`Elements` يعرض ملفات CSS فقط",
          "`View Source` يعمل على الهواتف فقط",
        ],
        optionsEn: [
          "They show identical output",
          "`View Source` shows the raw HTML sent by the server, whereas `Elements` shows the live DOM after parser recovery and JavaScript updates",
          "`Elements` displays CSS files only",
          "`View Source` works on mobile browsers only",
        ],
        answer: 1,
        explanationAr:
          "أداة `Elements` تكشف النتيجة الفعلية التي بناها المتصفح في الذاكرة، لذا فهي المكان الأول لاكتشاف إصلاحات HTML الصامتة.",
        explanationEn:
          "`Elements` exposes the actual in-memory DOM tree, making it essential for spotting silent parser repairs.",
      },
      {
        questionAr:
          'ماذا يعني أن يُرجع التعبير `document.compatMode` القيمة `"BackCompat"` في Console؟',
        questionEn:
          'What does `document.compatMode` returning `"BackCompat"` mean in the DevTools Console?',
        optionsAr: [
          "الصفحة تعمل بأحدث معايير HTML5",
          "الصفحة تعمل بوضع التوافق القديم (`Quirks Mode`) بسبب غياب أو خطأ في `<!doctype html>`",
          "المتصفح غير متصل بالإنترنت",
          "JavaScript معطّل في الصفحة",
        ],
        optionsEn: [
          "The page is running in modern HTML5 Standards Mode",
          "The page is in legacy `Quirks Mode` due to a missing or malformed `<!doctype html>`",
          "The browser is offline",
          "JavaScript is disabled",
        ],
        answer: 1,
        explanationAr:
          '`"CSS1Compat"` تعني وضع المعايير، بينما `"BackCompat"` تشير إلى `Quirks Mode`. أما أحدث معايير HTML5 فتعيد CSS1Compat لا BackCompat.',
        explanationEn:
          '`"CSS1Compat"` indicates Standards Mode, whereas `"BackCompat"` indicates legacy `Quirks Mode`. Modern standards mode returns CSS1Compat, not BackCompat.',
      },
      {
        questionAr:
          'ما النتيجة الشائعة لنسيان علامة التنصيص الختامية في سمة مثل `<a href="/about>عن الموقع</a>`؟',
        questionEn:
          'What commonly happens when a closing quote is forgotten in `<a href="/about>About</a>`?',
        optionsAr: [
          "يعمل الرابط بشكل طبيعي دائمًا",
          "يستمر المحلل في قراءة الوسوم والنصوص التالية كجزء من قيمة `href` حتى يصادف علامة تنصيص أخرى، فيختفي محتوى من الصفحة",
          "يعرض المتصفح نافذة خطأ حمراء",
          "تُحذف ورقة أنماط CSS",
        ],
        optionsEn: [
          "The link works normally",
          "The parser consumes subsequent markup into `href` until the next quote, hiding parts of the page",
          "The browser displays a red fatal error modal",
          "CSS stylesheets are unloaded",
        ],
        answer: 1,
        explanationAr:
          "علامة التنصيص المفتوحة تبتلع الوسوم اللاحقة ضمن قيمة السمة حتى أقرب علامة تنصيص مماثلة في المستند.",
        explanationEn:
          "An unclosed attribute quote swallows following tags into the attribute value until the next matching quote.",
      },
      {
        questionAr:
          "لماذا قد تظهر صورة على جهازك المحلي (`Windows/macOS`) ثم تعطي `404` بعد رفعها لخادم `Linux`؟",
        questionEn:
          "Why might an image load locally on Windows/macOS yet return `404` on a Linux server?",
        optionsAr: [
          "لأن Linux لا يدعم صور PNG",
          "لأن أنظمة ملفات Linux حساسة لحالة الأحرف (`Case-Sensitive`) فـ`Image.png` يختلف عن `image.png`",
          "لأن `img` لا يعمل مع HTTPS",
          "لأن المتصفح يحذف الصور عند الرفع",
        ],
        optionsEn: [
          "Linux does not support PNG files",
          "Linux filesystems are case-sensitive, so `Image.png` and `image.png` are different files",
          "`img` does not work over HTTPS",
          "Browsers delete images after upload",
        ],
        answer: 1,
        explanationAr:
          "تطابق حالة الأحرف إلزامي على خوادم Linux؛ لذا اعتمد أسماء ملفات بأحرف صغيرة فقط مع شرطات (`hero-banner.webp`).",
        explanationEn:
          "Linux paths are strictly case-sensitive; stick to lowercase kebab-case filenames (`hero-banner.webp`) everywhere.",
      },
    ],
  },
  {
    slug: "advanced-text-features",
    title: {
      ar: "ميزات النصوص المتقدمة والتوثيق الأكاديمي",
      en: "Advanced text semantics and academic documentation",
    },
    description: {
      ar: "تعميق التوثيق العلمي والأكاديمي في HTML: عزو الاقتباسات بـ`<cite>` و`<blockquote>`، نطاق `<address>` الدلالي، تعريف المصطلحات بـ`<dfn>`، القيم المقروءة آليًا بـ`<data>`، والتحكم الصريح بالاتجاه بـ`<bdo>`.",
      en: "Academic and scholarly markup in HTML: attributing quotes with `<cite>` and `<blockquote>`, scoping `<address>`, defining terms with `<dfn>`, machine-readable values with `<data>`, and explicit direction overrides with `<bdo>`.",
    },
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Advanced_text_features",
    prerequisites: {
      ar: ["إتقان درسي «العناوين والفقرات» و«التأكيد والأهمية»."],
      en: [
        "Completion of 'Headings and paragraphs' and 'Emphasis and importance'.",
      ],
    },
    objectives: {
      ar: [
        "ربط الاقتباسات بمصادرها بشكل مرئي ودلالي باستخدام `<figure>` و`<blockquote>` و`<cite>`.",
        "تطبيق القاعدة الصحيحة لنطاق `<address>` (معلومات التواصل الخاصة بأقرب `<article>` أو `<body>` فقط).",
        "استخدام `<dfn>` و`<data>` و`<pre><code>` و`<bdo>` في المستندات العلمية والتقنية.",
      ],
      en: [
        "Attribute quotations visibly and semantically using `<figure>`, `<blockquote>`, and `<cite>`.",
        "Scope `<address>` accurately to contact details of the nearest `<article>` or `<body>`.",
        "Apply `<dfn>`, `<data>`, `<pre><code>`, and `<bdo>` in scientific and technical writing.",
      ],
    },
    sections: [
      {
        title: {
          ar: "عزو الاقتباسات الأكاديمية (`<blockquote>` + `<cite>` + `<figure>`)",
          en: "Attributing academic quotations (`<blockquote>`, `<cite>`, and `<figure>`)",
        },
        body: {
          ar: "كيف تعرض اسم المؤلف وعنوان الكتاب بجانب الاقتباس وفق معيار WHATWG.",
          en: "Pairing visible citations with blockquotes according to the WHATWG specification.",
        },
        paragraphs: {
          ar: [
            'سمة `cite="https://..."` على `<blockquote>` مفيدة للآلات لكن المتصفح لا يعرضها بصريًا للمستخدم! ولإظهار مصدر الاقتباس بشكل مرئي ودلالي سليم، توصي مواصفة HTML بوضع `<blockquote>` داخل **`<figure>`**، ثم وضع اسم المؤلف وعنوان العمل داخل **`<figcaption>`** باستخدام عنصر **`<cite>`** لاسم العمل الإبداعي (كتاب، ورقة بحثية، مواصفة، موقع).',
            "انتبه: وفق مواصفة WHATWG، يُخصَّص عنصر `<cite>` لعنوان **العمل** (مثل `<cite>HTML Living Standard</cite>`) وليس لمجرد أي اسم شخص في نص عادي.",
          ],
          en: [
            'The `cite="https://..."` attribute on `<blockquote>` is machine-readable only and invisible to readers. To display attribution visibly and semantically, wrap `<blockquote>` inside **`<figure>`** and place the author and work title in **`<figcaption>`**, marking the creative work\'s title with **`<cite>`**.',
            "Per WHATWG, `<cite>` represents the title of a **work** (book, paper, specification, website)—such as `<cite>HTML Living Standard</cite>`.",
          ],
        },
        code: '<figure>\n  <blockquote cite="https://www.w3.org/WAI/">\n    <p>قوة الويب تكمن في شموليته؛ إتاحة الوصول للجميع بغض النظر عن الإعاقة جانب جوهري فيه.</p>\n  </blockquote>\n  <figcaption>— Tim Berners-Lee، <cite>مبادرة إتاحة الويب W3C WAI</cite></figcaption>\n</figure>',
        expectedOutput: "اقتباس: قوة الويب تكمن في شموليته؛ إتاحة الوصول للجميع...\n— Tim Berners-Lee، مبادرة إتاحة الويب W3C WAI",
      },
      {
        title: {
          ar: "نطاق `<address>` وعناصر `<dfn>` و`<data>` و`<pre><code>`",
          en: "`<address>` scoping and `<dfn>`, `<data>`, and `<pre><code>`",
        },
        body: {
          ar: "الفرق الدقيق بين العنوان البريدي العادي و`<address>`، وتمييز أول تعريف للمصطلح.",
          en: "When `<address>` applies (and when it does not), plus defining instances and code blocks.",
        },
        paragraphs: {
          ar: [
            "يخطئ كثيرون بوضع أي عنوان شارع أو مبنى داخل **`<address>`**. الحقيقة أن `<address>` مخصص حصريًا لـ**معلومات التواصل مع مؤلف أو مالك** أقرب `<article>` أو المستند كله (بريد إلكتروني، رابط صفحة المؤلف، هاتف الدعم). أما العناوين الجغرافية العشوائية داخل نص مقال فتُكتب في `<p>` مع `<br>`.",
            'عند تعريف مصطلح تقني للمرة الأولى في فقرة، نغلّفه بـ**`<dfn>`** (`Defining Instance`) ليعلم القارئ والآلة أن هذه الفقرة تعرّفه. ولعرض كتل الشيفرة متعددة الأسطر نجمع **`<pre><code>...</code></pre>`** معًا (مع `dir="ltr"` في المواقع العربية!)؛ حيث يحافظ `<pre>` على الأسطر والمسافات البادئة بينما يمنح `<code>` الدلالة البرمجية.',
            'أخيرًا، يربط **`<data value="...">`** نصًا بشريًا بقيمة آلية (مثل رمز منتج أو درجة)، بينما يفرض **`<bdo dir="ltr">`** عكسًا أو اتجاهًا قسريًا صريحًا عند شرح قواعد الكتابة ثنائية الاتجاه.',
          ],
          en: [
            "**`<address>`** is not for arbitrary postal addresses—it exclusively provides **contact information for the author or owner** of the nearest `<article>` or the whole document (email, author link, support contact). Unrelated physical addresses belong in `<p>`.",
            'Wrap the first defining mention of a term in **`<dfn>`** (`Defining Instance`). For multi-line code listings, always pair **`<pre><code>...</code></pre>`** (with `dir="ltr"` on RTL pages): `<pre>` preserves indentation/line breaks while `<code>` supplies programming semantics.',
            '**`<data value="...">`** pairs human text with a machine-readable value (e.g., SKU or numeric score), while **`<bdo dir="ltr">`** overrides bidirectional rendering explicitly when demonstrating text direction.',
          ],
        },
        code: '<p>يُعرَّف <dfn id="def-dom">نموذج كائن المستند (DOM)</dfn> بأنه شجرة عقد تمثل صفحة HTML في الذاكرة.</p>\n\n<pre dir="ltr"><code>function greet(name) {\n  return `Hello, ${name}`;\n}</code></pre>\n\n<p>رقم المقرر: <data value="CS-101">مقدمة في علوم الحاسوب</data></p>\n\n<address>\n  تواصل مع فريق المنهج: <a href="mailto:curriculum@sanad.academy">curriculum@sanad.academy</a>\n</address>',
        expectedOutput: "يُعرَّف نموذج كائن المستند (DOM) بأنه شجرة عقد...\nfunction greet(name) { return `Hello, ${name}`; } (كما هو، LTR)\nرقم المقرر: مقدمة في علوم الحاسوب\nتواصل مع فريق المنهج: curriculum@sanad.academy",
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع عناوين جغرافية لا علاقة لها بالمؤلف داخل <address>",
          en: "Wrapping unrelated street addresses inside <address>",
        },
        body: {
          ar: "`<address>` يشير دائمًا إلى جهة التواصل المسؤولة عن المقال أو الصفحة. إذا كنت تكتب مقالًا تاريخيًا يذكر عنوان متحف في القاهرة، ضعه في `<p>` وليس `<address>`.",
          en: "`<address>` always refers to the contact owner of the article or page. A historical museum's street address mentioned in an article belongs in `<p>`, not `<address>`.",
        },
      },
    ],
    exercise: {
      ar: "اكتب بطاقة مرجع أكاديمي تحتوي على اقتباس معزو بـ`<figure>`/`<blockquote>`/`<cite>`، وتعريف مصطلح بـ`<dfn>`، وكتلة شيفرة `<pre><code>`، ومعلومات تواصل المؤلف بـ`<address>`.",
      en: "Create an academic reference card with a `<figure>`/`<blockquote>`/`<cite>` quote, a `<dfn>` definition, a `<pre><code>` block, and author `<address>`.",
    },
    exercises: [
      {
        title: {
          ar: "بناء مقتطف كتاب جامعي متكامل بالتوثيق والعزو",
          en: "Build a scholarly textbook excerpt with citation and code listing",
        },
        prompt: {
          ar: "أنشئ `<article>` صغيرًا يقدّم تعريف مصطلح `Idempotency` في HTTP، ويقتبس جملة من مواصفة RFC مع العزو المرئي، ويعرض مثال طلب HTTP داخل `<pre><code>`، ويختم بـ`<address>` للمؤلف.",
          en: "Author a short `<article>` defining `Idempotency` in HTTP with `<dfn>`, quoting an RFC inside `<figure>`/`<blockquote>`/`<cite>`, showing an HTTP request in `<pre><code>`, and closing with author `<address>`.",
        },
        requirements: {
          ar: [
            "تعريف المصطلح بـ`<dfn>`.",
            "اقتباس داخل `<figure>` مع `<blockquote>` و`<figcaption>` يحوي `<cite>`.",
            'كتلة `<pre dir="ltr"><code>` لطلب `GET`.',
            "`<address>` داخل `<footer>` المقال بمعلومات تواصل المؤلف.",
          ],
          en: [
            "Define the term using `<dfn>`.",
            "Quote inside `<figure>` with `<blockquote>` and `<figcaption>` containing `<cite>`.",
            '`<pre dir="ltr"><code>` showing an HTTP `GET` request.',
            "`<address>` inside the article `<footer>` for author contact.",
          ],
        },
        hint: {
          ar: "ضع `<address>` داخل `<footer>` المقال ليُربط بالمقال الحالي لا بالموقع كله.",
          en: "Place `<address>` inside the `<article>`'s `<footer>` so it scopes specifically to the article's author.",
        },
        solution: {
          language: "HTML",
          code: '<article>\n  <h2>خاصية الثبات عند التكرار في HTTP</h2>\n  <p>\n    تُعرَّف <dfn>Idempotency</dfn> بأن تنفيذ نفس الطلب عدة مرات يترك حالة الخادم\n    كما لو نُفِّذ مرة واحدة فقط.\n  </p>\n\n  <figure>\n    <blockquote cite="https://www.rfc-editor.org/rfc/rfc9110">\n      <p>تُعد طرق GET وHEAD وOPTIONS وPUT وDELETE طرقًا ثابتة الأثر عند التكرار.</p>\n    </blockquote>\n    <figcaption>— <cite>RFC 9110: HTTP Semantics</cite></figcaption>\n  </figure>\n\n  <pre dir="ltr"><code>GET /api/v1/courses/html HTTP/1.1\nHost: sanad.academy</code></pre>\n\n  <footer>\n    <address>\n      كتبها فريق المناهج: <a href="mailto:team@sanad.academy">team@sanad.academy</a>\n    </address>\n  </footer>\n</article>',
          explanation: {
            ar: 'يجمع المقتطف بين الدقة الدلالية والعزو الأكاديمي واتجاه الكود الصحيح `dir="ltr"` داخل نص عربي.',
            en: 'The excerpt combines semantic precision, visible scholarly attribution, and proper `dir="ltr"` code rendering inside Arabic prose.',
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "اجمع `<figure>` و`<blockquote>` و`<figcaption>` و`<cite>` لعزو الاقتباسات بشكل مرئي ودلالي.",
        'استخدم `<pre><code>` لكتل الشيفرة متعددة الأسطر مع `dir="ltr"` في المواقع العربية.',
        "احصر `<address>` لمعلومات التواصل الخاصة بمؤلف المقال أو مالك الصفحة فقط.",
      ],
      en: [
        "Combine `<figure>`, `<blockquote>`, `<figcaption>`, and `<cite>` for visible, semantic attribution.",
        'Pair `<pre><code>` (with `dir="ltr"` in RTL layouts) for multi-line code listings.',
        "Scope `<address>` strictly to author/owner contact information.",
      ],
    },
    glossary: [
      {
        term: "Defining Instance (`<dfn>`)",
        definition: {
          ar: "عنصر يُحيط بأول ظهور تعريفي لمصطلح داخل فقرة أو قائمة وصفية.",
          en: "An element marking the defining occurrence of a term within its surrounding paragraph or description list.",
        },
      },
    ],
    quiz: [
      {
        questionAr: "ما الاستخدام الدلالي الصحيح لعنصر `<address>` في HTML5؟",
        questionEn:
          "What is the valid semantic purpose of `<address>` in HTML5?",
        optionsAr: [
          "أي عنوان شارع أو مبنى يُذكر داخل قصة أو خبر",
          "معلومات التواصل الخاصة بمؤلف أقرب `<article>` أو مالك المستند",
          "عناوين الروابط URL فقط",
          "تحديد عنوان الصفحة في شريط المتصفح",
        ],
        optionsEn: [
          "Any street address mentioned inside a story or article",
          "Contact information for the author of the nearest `<article>` or owner of the document",
          "Formatting URL strings only",
          "Setting the browser tab title",
        ],
        answer: 1,
        explanationAr:
          "`<address>` يمثل معلومات التواصل المسؤولة عن المقال أو الصفحة فقط، وليس أي موقع جغرافي عابر.",
        explanationEn:
          "`<address>` strictly represents contact details for the document or article author/owner.",
      },
      {
        questionAr:
          "لماذا نستخدم `<pre><code>...</code></pre>` معًا لكتل الشيفرة متعددة الأسطر بدل `<code>` وحدها؟",
        questionEn:
          "Why combine `<pre><code>...</code></pre>` for multi-line code blocks instead of `<code>` alone?",
        optionsAr: [
          "لأن `<code>` تحذف المسافات والأسطر الجديدة عند العرض بينما `<pre>` يحافظ عليها و`<code>` يضيف دلالة الشيفرة",
          "لأن `<code>` لا يعمل في الوضع الداكن",
          "لأن `<pre>` ينفّذ الشيفرة تلقائيًا",
          "لأن `<code>` مخصص لـHTML فقط",
        ],
        optionsEn: [
          "Normal whitespace collapses inside `<code>` alone, so `<pre>` preserves formatting while `<code>` conveys code semantics",
          "`<code>` does not support dark mode",
          "`<pre>` executes the code automatically",
          "`<code>` is limited to HTML snippets",
        ],
        answer: 0,
        explanationAr:
          "`<pre>` يمنع انهيار المسافات والأسطر (`Whitespace Collapsing`) و`<code>` يعلن للمتصفح والآلات أن النص برمجي.",
        explanationEn:
          "`<pre>` prevents whitespace collapsing while `<code>` communicates that the preformatted text is computer code.",
      },
      {
        questionAr:
          "كيف نعرض مصدر الاقتباس بصريًا ودلاليًا إلى جانب `<blockquote>`؟",
        questionEn:
          "How should a quotation's visible attribution be marked up alongside `<blockquote>`?",
        optionsAr: [
          "نكتفي بسمة `cite` لأن المتصفح يعرضها تلقائيًا أسفل الاقتباس",
          "نضع `<blockquote>` داخل `<figure>` ونكتب المصدر داخل `<figcaption>` مع `<cite>` لاسم العمل",
          "نضع `<cite>` داخل `<head>`",
          "نستخدم `alt` على `<blockquote>`",
        ],
        optionsEn: [
          "Rely solely on the `cite` attribute because browsers render it visibly",
          "Wrap `<blockquote>` in `<figure>` and place the attribution in `<figcaption>` with `<cite>` for the work title",
          "Put `<cite>` inside `<head>`",
          "Add an `alt` attribute to `<blockquote>`",
        ],
        answer: 1,
        explanationAr:
          "سمة `cite` غير مرئية افتراضيًا؛ النمط المعتمد في WHATWG هو `<figure>` + `<blockquote>` + `<figcaption>` مع `<cite>`.",
        explanationEn:
          "The `cite` attribute is not rendered visibly; the WHATWG pattern pairs `<figure>`, `<blockquote>`, `<figcaption>`, and `<cite>`.",
      },
      {
        questionAr: "ما دور عنصر `<dfn>` داخل فقرة علمية؟",
        questionEn: "What is the role of `<dfn>` inside a technical paragraph?",
        optionsAr: [
          "حذف كلمة غير مطلوبة",
          "تمييز المصطلح الذي يجري تعريفه داخل تلك الفقرة",
          "إدراج رابط تحميل ملف",
          "عكس اتجاه النص",
        ],
        optionsEn: [
          "Deleting obsolete text",
          "Marking the term currently being defined in that surrounding paragraph",
          "Creating a file download link",
          "Reversing text direction",
        ],
        answer: 1,
        explanationAr:
          "يميز `<dfn>` موضع التعريف الرسمي للمصطلح (`Defining Instance`) في المستند.",
        explanationEn:
          "`<dfn>` identifies the defining instance of a term within its surrounding context.",
      },
    ],
  },
  {
    slug: "video-and-audio",
    title: {
      ar: "الوسائط المتعددة: الفيديو والصوت والترجمة النصية",
      en: "Multimedia: HTML video, audio, codecs, and captions",
    },
    description: {
      ar: "إتقان الوسائط الأصلية في HTML5 دون إضافات خارجية: `<video>` و`<audio>`، الفرق بين الحاوية والترميز (`Container` vs. `Codec`)، سياسات التشغيل التلقائي (`autoplay` + `muted`)، التحميل (`preload` و`poster`)، والترجمة الإلزامية للإتاحة عبر `<track>` وصيغة `WebVTT`.",
      en: "Master native HTML5 multimedia: `<video>` and `<audio>`, containers vs. codecs, browser autoplay policies (`autoplay` + `muted`), `preload` and `poster` tuning, and WCAG-required captions via `<track>` and `WebVTT`.",
    },
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_video_and_audio",
    prerequisites: {
      ar: [
        "فهم مسارات الموارد، ومنع `CLS` عبر `width`/`height`، ومبادئ إتاحة الوصول.",
      ],
      en: [
        "Familiarity with asset paths, `CLS` prevention via `width`/`height`, and accessibility fundamentals.",
      ],
    },
    objectives: {
      ar: [
        "تضمين الفيديو والصوت عبر `<video>` و`<audio>` مع تعدد مصادر `<source>` ومحتوى بديل (`Fallback`).",
        "التمييز بين صيغة الحاوية (`MP4`، `WebM`) وخوارزمية الترميز (`AV1`، `VP9`، `H.264`، `Opus`).",
        "التحكم بالأداء وتجربة المستخدم عبر `controls` و`poster` و`preload` و`playsinline` وسياسات `autoplay`.",
        "كتابة وربط مسارات الترجمة النصية والوصف السمعي عبر `<track>` وملفات `WebVTT` لتحقيق إتاحة كاملة.",
      ],
      en: [
        "Embed video and audio with `<video>`, `<audio>`, ordered `<source>` fallbacks, and accessible fallback links.",
        "Distinguish media containers (`MP4`, `WebM`) from codecs (`AV1`, `VP9`, `H.264`, `Opus`).",
        "Tune performance and playback via `controls`, `poster`, `preload`, `playsinline`, and autoplay policies.",
        "Author and attach `WebVTT` `<track>` captions, subtitles, and chapters for WCAG compliance.",
      ],
    },
    sections: [
      {
        title: {
          ar: "عنصرا `<video>` و`<audio>`، الحاويات مقابل الترميزات (`Container` vs. `Codec`)",
          en: "`<video>` and `<audio>`, containers vs. codecs, and `<source>` ordering",
        },
        body: {
          ar: "كيف يختار المتصفح أفضل صيغة مدعومة تلقائيًا ولماذا نرتّب عناصر `<source>` من الأحدث للأوسع دعمًا.",
          en: "How browsers pick the first supported `<source>` and why format ordering matters.",
        },
        paragraphs: {
          ar: [
            "قبل HTML5 كان تشغيل الفيديو يتطلب إضافات خارجية ثقيلة وغير آمنة مثل Flash. اليوم توفر HTML5 عنصري **`<video>`** و**`<audio>`** مباشرة داخل محرك المتصفح مع واجهة تحكم قياسية (`controls`) وواجهات برمجية غنية في JavaScript.",
            "لإدارة جودة وحجم الوسائط باحتراف، فرّق بين **الحاوية (`Container`)** مثل `.mp4` و`.webm` (الغلاف الذي يجمع مسار الفيديو ومسار الصوت والترجمة) وبين **الترميز (`Codec`)** مثل `AV1` و`VP9` و`H.264` للفيديو، و`Opus` و`AAC` للصوت (الخوارزمية التي تضغط البيانات وتفكها).",
            "يقرأ المتصفح عناصر **`<source>`** بالترتيب من الأعلى إلى الأسفل ويختار **أول صيغة يدعمها** استنادًا إلى سمة `type` دون الحاجة لتنزيل الملف لاختباره! لذلك ضع الصيغة الأعلى كفاءة وأصغر حجمًا أولًا (`WebM/VP9` أو `MP4/AV1`) ثم الصيغة الأوسع توافقًا (`MP4/H.264`) ثانيًا، وفي النهاية نصًا بديلًا مع رابط تنزيل مباشر.",
          ],
          en: [
            "HTML5 replaced insecure browser plugins like Flash with native **`<video>`** and **`<audio>`** elements featuring built-in `controls` and rich JavaScript media APIs.",
            "Distinguish **containers** (`.mp4`, `.webm`—the wrapper bundling video, audio, and metadata streams) from **codecs** (`AV1`, `VP9`, `H.264` for video; `Opus`, `AAC` for audio—the compression algorithms inside).",
            "Browsers evaluate **`<source>`** elements top-to-bottom and choose the **first supported format** via its `type` attribute without downloading unsupported files. Order the most efficient format first (`WebM`) followed by the broadest fallback (`MP4`), ending with a direct download link.",
          ],
        },
        code: '<video controls width="800" height="450" poster="/media/lesson-poster.webp" preload="metadata" playsinline>\n  <source src="/media/dom-lecture.webm" type="video/webm">\n  <source src="/media/dom-lecture.mp4" type="video/mp4">\n  <track src="/media/dom-lecture.ar.vtt" kind="captions" srclang="ar" label="العربية" default>\n  <track src="/media/dom-lecture.en.vtt" kind="subtitles" srclang="en" label="English">\n  <p>متصفحك لا يدعم تشغيل الفيديو. يمكنك <a href="/media/dom-lecture.mp4">تحميل المحاضرة بصيغة MP4</a>.</p>\n</video>',
        expectedOutput: "مشغّل فيديو 800×450 بصورة ملصق وأزرار تحكم\nترجمة عربية افتراضية وإنجليزية اختيارية\nمتصفح بلا دعم ← رابط تحميل المحاضرة MP4",
        codeExplanation: {
          ar: 'تُظهر `poster` صورة غلاف قبل التشغيل، وتمنع `preload="metadata"` استهلاك باقة المستخدم قبل أن يضغط تشغيل (تُحمّل المدة والأبعاد فقط)، وتحجز `width`/`height` المساحة لمنع `CLS`.',
          en: '`poster` displays a preview frame, `preload="metadata"` avoids wasting bandwidth before playback starts, and `width`/`height` prevent `CLS`.',
        },
      },
      {
        title: {
          ar: "سياسات التشغيل التلقائي (`autoplay`) وإتاحة الترجمة عبر `<track>` و`WebVTT`",
          en: "Autoplay policies and WCAG accessibility via `<track>` and `WebVTT`",
        },
        body: {
          ar: "لماذا تحظر المتصفحات الصوت التلقائي، وكيف تُكتب ملفات WebVTT للترجمة والوصف.",
          en: "Why browsers block unmuted autoplay and how WebVTT tracks make media accessible.",
        },
        paragraphs: {
          ar: [
            "تمنع جميع المتصفحات الحديثة التشغيل التلقائي للفيديو الذي يحتوي على صوت (`autoplay` وحدها تُرفض) حمايةً للمستخدمين من الإزعاج واستهلاك البيانات. إذا احتجت لفيديو خلفية صامت، يجب الجمع بين **`autoplay muted loop playsinline`**، مع احترام تفضيل المستخدم `prefers-reduced-motion` وتوفير زر إيقاف دائمًا.",
            "لإتاحة الوصول (`WCAG 1.2`)، لا يجوز أبدًا تقديم محاضرة فيديو أو صوت بدون نص بديل! يربط عنصر **`<track>`** ملفات **`WebVTT` (`.vtt`)** الزمنية بالفيديو أو الصوت بأنواع دلالية متعددة: **`captions`** (للصم وضعاف السمع: تشمل الحوار والأصوات المهمة مثل `[موسيقى]` أو `[تنبيه]`)، و**`subtitles`** (ترجمة الحوار للغة أخرى)، و**`descriptions`** (وصف صوتي للمشاهد المرئية للمكفوفين)، و**`chapters`** (فصول للتنقل السريع داخل المحاضرة).",
          ],
          en: [
            "Modern browsers block unmuted `autoplay` to protect users from disruptive noise and data drain. Silent ambient videos require **`autoplay muted loop playsinline`**—and must still respect `prefers-reduced-motion` and expose a pause control.",
            "Under `WCAG 1.2`, audio/video instruction must never rely on sound alone. **`<track>`** attaches time-synced **`WebVTT` (`.vtt`)** files using semantic `kind` values: **`captions`** (dialogue plus sound cues like `[chime]` for deaf/hard-of-hearing users), **`subtitles`** (translated dialogue), **`descriptions`** (visual scene descriptions), and **`chapters`** (lecture navigation markers).",
          ],
        },
        table: {
          title: {
            ar: "أنواع مسارات `<track>` وسمات التحكم في الوسائط",
            en: "`<track>` kinds and key HTML media attributes",
          },
          headers: {
            ar: ["السمة / القيمة", "الوظيفة", "التأثير على الأداء أو الإتاحة"],
            en: [
              "Attribute / Value",
              "Function",
              "Performance or accessibility impact",
            ],
          },
          rows: [
            {
              cellsAr: [
                '`kind="captions"`',
                "تفريغ نصي للحوار والمؤثرات الصوتية",
                "إلزامي للصم وضعاف السمع (`WCAG Level A`).",
              ],
              cellsEn: [
                '`kind="captions"`',
                "Transcript of dialogue and sound effects",
                "Mandatory for deaf/hard-of-hearing access (`WCAG Level A`).",
              ],
            },
            {
              cellsAr: [
                '`kind="subtitles"`',
                "ترجمة الحوار إلى لغة أخرى",
                "يدعم المتعلمين متعددي اللغات.",
              ],
              cellsEn: [
                '`kind="subtitles"`',
                "Dialogue translation into another language",
                "Supports multilingual learners.",
              ],
            },
            {
              cellsAr: [
                '`preload="metadata"`',
                "جلب المدة والأبعاد فقط قبل النقر",
                'يوفر الباقة مقارنة بـ`preload="auto"`.',
              ],
              cellsEn: [
                '`preload="metadata"`',
                "Fetches only duration and dimensions upfront",
                'Saves user bandwidth compared to `preload="auto"`.',
              ],
            },
            {
              cellsAr: [
                "`controls`",
                "إظهار أزرار التشغيل والصوت والترجمة",
                "يضمن إمكانية التشغيل بلوحة المفاتيح افتراضيًا.",
              ],
              cellsEn: [
                "`controls`",
                "Displays native play, volume, and caption UI",
                "Provides built-in keyboard-accessible controls.",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "مثال لبنية ملف WebVTT القياسي (`.vtt`)",
            en: "Example standard WebVTT (`.vtt`) file structure",
          },
          body: {
            ar: 'يبدأ كل ملف WebVTT بالسطر `WEBVTT` متبوعًا بمقاطع زمنية بصيغة `00:00:01.000 --> 00:00:04.500` ثم نص الترجمة في السطر التالي. وإذا استُضيف ملف `.vtt` على نطاق مختلف، فيجب إضافة `crossorigin="anonymous"` على `<video>` وإعداد ترويسة `CORS` على الخادم وإلا سيرفض المتصفح تحميل الترجمة.',
            en: 'Every WebVTT file opens with `WEBVTT` followed by cue timestamps like `00:00:01.000 --> 00:00:04.500` and caption lines. If hosted on another origin, add `crossorigin="anonymous"` on `<video>` with matching server `CORS` headers or the track will fail to load.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إهمال النص الكامل (Transcript) مع ملفات <audio>",
          en: "Omitting a text transcript alongside <audio> elements",
        },
        body: {
          ar: "لا تعرض معظم المتصفحات مسارات `<track>` بصريًا فوق عنصر `<audio>` الصغير؛ لذا أرفق دائمًا تفريغًا نصيًا (`Transcript`) قابلًا للقراءة أو داخل `<details>` أسفل المشغّل الصوتي.",
          en: "Most browsers do not render visual `<track>` overlays on `<audio>` players; always provide an accompanying readable transcript (or collapsible `<details>`) next to audio clips.",
        },
      },
    ],
    exercise: {
      ar: 'ابنِ مشغل محاضرة فيديو متكاملًا بمصدري WebM وMP4، وصورة غلاف، و`preload="metadata"`، ومساري ترجمة عربية وإنجليزية، ومشغل صوتي مع تفريغ نصي.',
      en: 'Build an accessible lecture `<video>` player with WebM/MP4 sources, poster, `preload="metadata"`, Arabic/English `<track>`s, and an `<audio>` player with a transcript.',
    },
    exercises: [
      {
        title: {
          ar: "بناء مشغّل محاضرة فيديو وصوت متوافق مع WCAG",
          en: "Build a WCAG-compliant lecture video and audio section",
        },
        prompt: {
          ar: "أنشئ قسم HTML يعرض محاضرة فيديو بصيغتي WebM وMP4 مع صورة غلاف وملفي ترجمة عربية (`captions` افتراضية) وإنجليزية (`subtitles`)، متبوعًا بملخص صوتي `<audio>` مع تفريغ نصي قابل للطي.",
          en: "Create an HTML section featuring a WebM+MP4 lecture `<video>` with poster and Arabic captions (default) + English subtitles, followed by an `<audio>` summary with a collapsible transcript.",
        },
        requirements: {
          ar: [
            '`<video>` مع `controls` و`width`/`height` و`poster` و`preload="metadata"`.',
            "مصدرا `<source>` (`video/webm` ثم `video/mp4`) ورابط تحميل بديل.",
            'عنصرا `<track>` أحدهما `kind="captions" srclang="ar" default` والآخر `kind="subtitles" srclang="en"`.',
            '`<audio controls preload="metadata">` متبوع بعنصر `<details>` يحوي التفريغ النصي.',
          ],
          en: [
            '`<video>` with `controls`, `width`/`height`, `poster`, and `preload="metadata"`.',
            "Ordered `<source>` elements (`video/webm` then `video/mp4`) plus a fallback download link.",
            "Two `<track>` elements: Arabic `captions` (`default`) and English `subtitles`.",
            '`<audio controls preload="metadata">` paired with a `<details>` text transcript.',
          ],
        },
        hint: {
          ar: "ضع السمة المنطقية `default` على مسار واحد فقط من مسارات `<track>`.",
          en: "Apply the Boolean `default` attribute to at most one `<track>` element.",
        },
        solution: {
          language: "HTML",
          code: '<section>\n  <h2>محاضرة: مسار تصيير الصفحة</h2>\n  <video controls width="800" height="450" poster="/media/render-poster.webp" preload="metadata" playsinline>\n    <source src="/media/render-pipeline.webm" type="video/webm">\n    <source src="/media/render-pipeline.mp4" type="video/mp4">\n    <track src="/media/render.ar.vtt" kind="captions" srclang="ar" label="العربية" default>\n    <track src="/media/render.en.vtt" kind="subtitles" srclang="en" label="English">\n    <p>متصفحك لا يدعم تشغيل الفيديو؛ <a href="/media/render-pipeline.mp4">حمّل الملف (MP4)</a>.</p>\n  </video>\n\n  <h3>ملخص صوتي للدرس</h3>\n  <audio controls preload="metadata">\n    <source src="/media/summary.ogg" type="audio/ogg">\n    <source src="/media/summary.mp3" type="audio/mpeg">\n    <p><a href="/media/summary.mp3">تحميل الملخص الصوتي (MP3)</a></p>\n  </audio>\n  <details>\n    <summary>عرض التفريغ النصي للملخص الصوتي</summary>\n    <p>يبدأ المتصفح ببناء DOM وCSSOM ثم يدمجهما في شجرة التصيير لحساب التخطيط والرسم.</p>\n  </details>\n</section>',
          explanation: {
            ar: 'يدعم المشغّل التوافق عبر الصيغ المتعددة، ويوفر الباقة بـ`preload="metadata"`، ويحقق الإتاحة بمسارات `WebVTT` والتفريغ النصي.',
            en: 'The players maximize cross-browser compatibility, save bandwidth with `preload="metadata"`, and meet WCAG via `WebVTT` tracks and a written transcript.',
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "رتّب عناصر `<source>` من الأعلى كفاءة (`WebM`) إلى الأوسع دعمًا (`MP4`) مع رابط تحميل بديل.",
        'اضبط `preload="metadata"` و`poster` و`width`/`height` لتحسين الأداء ومنع قفز التخطيط.',
        'أضف مسارات `<track kind="captions">` بصيغة `WebVTT` للفيديو وتفريغًا نصيًا للصوت لضمان الإتاحة الكاملة.',
      ],
      en: [
        "Order `<source>` tags from most efficient (`WebM`) to broadest fallback (`MP4`) with a download link.",
        'Use `preload="metadata"`, `poster`, and `width`/`height` for fast loading and zero layout shift.',
        'Provide `WebVTT` `<track kind="captions">` for video and text transcripts for audio.',
      ],
    },
    glossary: [
      {
        term: "Codec vs. Container",
        definition: {
          ar: "الحاوية (`MP4`/`WebM`) هي صيغة الملف التي تجمع المسارات، أما الترميز (`H.264`/`VP9`/`AV1`/`Opus`) فهو خوارزمية الضغط وفك الضغط بداخلها.",
          en: "A container (`MP4`/`WebM`) packages streams together; a codec (`H.264`/`VP9`/`AV1`/`Opus`) compresses and decodes the media data.",
        },
      },
      {
        term: "WebVTT",
        definition: {
          ar: "صيغة نصية قياسية (`.vtt`) لكتابة الترجمات المصاحبة الموقّتة زمنيًا والمستخدمة داخل عنصر `<track>`.",
          en: "Web Video Text Tracks (`.vtt`)—the standard format for time-aligned captions, subtitles, and chapters via `<track>`.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "كيف يختار المتصفح الملف الذي سيشغّله عند وجود عدة عناصر `<source>` داخل `<video>`؟",
        questionEn:
          "How does the browser pick a file when multiple `<source>` elements exist inside `<video>`?",
        optionsAr: [
          "ينزّل جميع الملفات ثم يشغّل أكبرها حجمًا",
          "يختار آخر ملف في القائمة دائمًا",
          "يفحصها بالترتيب من الأعلى للأسفل ويختار أول صيغة يدعمها حسب `type`",
          "يعرض قائمة للمستخدم ليختار الصيغة يدويًا",
        ],
        optionsEn: [
          "Downloads all files and plays the largest",
          "Always plays the last `<source>`",
          "Evaluates them top-to-bottom and picks the first format it supports based on `type`",
          "Prompts the user to choose a codec",
        ],
        answer: 2,
        explanationAr:
          "يفحص المتصفح `type` بالترتيب ويشغّل أول صيغة مدعومة؛ لذلك تُوضع الصيغ الأحدث والأصغر حجمًا أولًا ثم الصيغة الاحتياطية.",
        explanationEn:
          "Browsers inspect `type` in document order and pick the first supported format, so list modern efficient formats before broad fallbacks.",
      },
      {
        questionAr:
          "لماذا ترفض المتصفحات الحديثة تشغيل `<video autoplay>` عندما يحتوي على صوت؟",
        questionEn:
          "Why do modern browsers block `<video autoplay>` when audio is unmuted?",
        optionsAr: [
          "لأن HTML5 ألغت سمة `autoplay`",
          "لحماية المستخدمين من الصوت المفاجئ واستهلاك البيانات؛ ويُسمح بالتشغيل التلقائي الصامت فقط مع `muted`",
          "لأن `autoplay` يعمل مع `<audio>` فقط",
          "لأن `autoplay` يتطلب JavaScript دائمًا",
        ],
        optionsEn: [
          "HTML5 removed `autoplay`",
          "To prevent disruptive audio and data waste; browsers generally allow autoplay only when `muted` is also set",
          "`autoplay` works only on `<audio>`",
          "`autoplay` always requires JavaScript",
        ],
        answer: 1,
        explanationAr:
          "سياسات المتصفحات تحظر الصوت التلقائي دون تفاعل مسبق؛ لذلك تتطلب فيديوهات الخلفية الجمع بين `autoplay muted playsinline`.",
        explanationEn:
          "Browser autoplay policies require user gesture for audio, so ambient autoplay videos must include `muted` (and `playsinline` on mobile).",
      },
      {
        questionAr:
          'ما الفرق الدلالي بين `kind="captions"` و`kind="subtitles"` في عنصر `<track>`؟',
        questionEn:
          'What is the semantic difference between `kind="captions"` and `kind="subtitles"` on `<track>`?',
        optionsAr: [
          "لا يوجد فرق بينهما",
          "`captions` تفريغ كامل يشمل الحوار والمؤثرات الصوتية للصم وضعاف السمع، بينما `subtitles` تترجم الحوار إلى لغة أخرى",
          "`subtitles` للصوت فقط و`captions` للصور فقط",
          "`captions` لا تستخدم صيغة WebVTT",
        ],
        optionsEn: [
          "They are identical",
          "`captions` transcribe dialogue plus important sound cues for deaf/hard-of-hearing users, while `subtitles` translate dialogue for other languages",
          "`subtitles` is for audio and `captions` is for images",
          "`captions` does not use WebVTT",
        ],
        answer: 1,
        explanationAr:
          "تتضمن `captions` المؤثرات الصوتية غير الكلامية (`[جرس]`، `[موسيقى]`) الضرورية لفهم السياق عند انعدام الصوت.",
        explanationEn:
          "`captions` include non-speech audio cues essential when audio cannot be heard, whereas `subtitles` assume the viewer hears audio cues and only need translation.",
      },
      {
        questionAr:
          'ما الفائدة الأساسية من ضبط `preload="metadata"` على فيديو محاضرة؟',
        questionEn:
          'What is the main advantage of setting `preload="metadata"` on a lecture video?',
        optionsAr: [
          "تنزيل كامل ملف الفيديو فور فتح الصفحة",
          "جلب البيانات الأساسية فقط (المدة والأبعاد) دون استهلاك باقة المستخدم قبل ضغط التشغيل",
          "منع المستخدم من تشغيل الفيديو",
          "حذف الترجمة المصاحبة",
        ],
        optionsEn: [
          "Downloads the entire video immediately on page load",
          "Fetches only duration and dimensions without wasting user bandwidth before playback starts",
          "Prevents the user from playing the video",
          "Disables captions",
        ],
        answer: 1,
        explanationAr:
          '`preload="metadata"` يوازن بين تجربة المستخدم (معرفة طول الفيديو وأبعاده) وتوفير استهلاك الشبكة. أما تنزيل الفيديو كاملًا فهو سلوك preload="auto" لا metadata.',
        explanationEn:
          '`preload="metadata"` displays duration and dimensions immediately while deferring heavy media bytes until playback. Downloading the whole video is preload="auto", not metadata.',
      },
    ],
  },
];
