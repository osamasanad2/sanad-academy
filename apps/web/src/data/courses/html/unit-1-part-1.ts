import type { HtmlLesson } from "@/data/courses/html/types";

export const htmlUnit1Part1: HtmlLesson[] = [
  {
    slug: "basic-html-syntax-deep-dive",
    title: {
      ar: "غوص عميق اختياري: أساسيات صياغة HTML وبناء شجرة DOM",
      en: "Optional deep dive: basic HTML syntax and DOM construction",
    },
    description: {
      ar: "مدخل أكاديمي شامل إلى لغة توصيف النص التشعبي (HTML): تشريح العناصر والوسوم والسمات، بنية المستند القياسية، وكيف يحوّل المتصفح النص الخام إلى شجرة DOM وشجرة الإتاحة.",
      en: "A comprehensive academic introduction to HyperText Markup Language (HTML): element, tag, and attribute anatomy, standard document structure, and how browsers transform raw bytes into the DOM and Accessibility Tree.",
    },
    duration: "120 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax",
    prerequisites: {
      ar: [
        "لا توجد متطلبات برمجية سابقة؛ يكفي الإلمام بإنشاء ملف نصي وفتحه في متصفح حديث.",
        "محرر نصوص برمجي مثل VS Code ومتصفح حديث مع أدوات المطور (`DevTools`).",
      ],
      en: [
        "No prior programming knowledge required; basic familiarity with creating and opening text files in a browser.",
        "A code editor such as VS Code and a modern browser with developer tools (`DevTools`).",
      ],
    },
    objectives: {
      ar: [
        "تفسير لماذا تُعد `HTML` لغة توصيف (Markup Language) وليس لغة برمجة، ودورها ضمن معمارية الويب بجانب `CSS` و`JavaScript`.",
        "التمييز الدقيق بين العنصر (`Element`)، الوسم (`Tag`)، السمة (`Attribute`)، والعناصر الفارغة (`Void Elements`).",
        "كتابة مستند `HTML5` صالح يعمل في وضع المعايير (`Standards Mode`) مع دعم كامل للعربية (`lang` و`dir`).",
        "تطبيق قواعد التعشيش الصحيح وانهيار المسافات البيضاء وترميـز الكيانات المحجوزة (`Character References`).",
        "تتبّع رحلة التحليل (`Parsing`) من ملف HTML إلى شجرة `DOM` وشجرة الإتاحة (`Accessibility Tree`).",
      ],
      en: [
        "Explain why `HTML` is a markup language rather than a programming language, and its role alongside `CSS` and `JavaScript`.",
        "Accurately distinguish elements, tags, attributes, Boolean attributes, and void elements.",
        "Author a valid `HTML5` document running in `Standards Mode` with proper Arabic/RTL metadata (`lang` and `dir`).",
        "Apply nesting rules, whitespace collapsing behavior, and reserved character entity escaping.",
        "Trace how a browser parses raw HTML bytes into both the `DOM` tree and the `Accessibility Tree`.",
      ],
    },
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما HTML وما الموقع أصلًا؟",
            "en": "From zero 1: what HTML and a website are"
          },
          "body": {
            "ar": "بداية مطلقة بلا خلفية.",
            "en": "Absolute-zero start."
          },
          "paragraphs": {
            "ar": [
              "الموقع صفحة أو صفحات يفتحها المتصفح (Browser) مثل Chrome. HTML لغة توصيف تبني هيكل الصفحة: عنوان وفقرة وصورة ورابط، مثل هيكل البيت قبل الدهان. CSS هي الدهان والديكور، وJavaScript هي الكهرباء والحركة. هذا الكورس من الصفر بلا أي خلفية، وكل مصطلح يُشرح عند أول ظهوره."
            ],
            "en": [
              "A website is pages a browser opens. HTML builds the structure like a house frame, CSS is paint and decor, JavaScript is electricity and movement. This course assumes no background."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز المحرر وأول صفحة Hello World",
            "en": "From zero 2: editor setup and first Hello World page"
          },
          "body": {
            "ar": "أول صفحة بيدك.",
            "en": "Your first page by hand."
          },
          "paragraphs": {
            "ar": [
              "ثبّت VS Code من code.visualstudio.com، وأنشئ مجلدًا وملفًا اسمه index.html، واكتب الكود التالي واحفظ ثم افتح الملف في المتصفح بنقرة مزدوجة. شرح سطرًا سطرًا: DOCTYPE يخبر المتصفح أن هذا HTML حديث، html جذر الصفحة، head معلومات غير ظاهرة، title عنوان التبويب، body كل ما يراه الزائر، h1 أكبر عنوان."
            ],
            "en": [
              "Install VS Code, create index.html, write this code, save, and open it in your browser."
            ]
          },
          "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <title>صفحتي الأولى</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n  <p>هذه أول صفحة أكتبها بنفسي.</p>\n</body>\n</html>",
          "expectedOutput": "Hello, World! (عنوان كبير)\nهذه أول صفحة أكتبها بنفسي.",
          "codeExplanation": {
            "ar": "إذا رأيت العنوان والفقرة في المتصفح فقد نجحت؛ غيّر النص واحفظ وحدّث الصفحة لترى الفرق.",
            "en": "Seeing the heading and paragraph means success; change the text, save, and refresh."
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: خريطة الترتيب حتى المتقدم",
            "en": "From zero 3: the order through to advanced"
          },
          "body": {
            "ar": "الترتيب المنطقي.",
            "en": "Logical order."
          },
          "paragraphs": {
            "ar": [
              "الترتيب: عناصر النص والروابط والصور، ثم القوائم والجداول والنماذج، ثم هياكل البيانات في الصفحة ومعالجة الأخطاء وتصحيحها، ثم الإتاحة والأداء والموضوعات المتقدمة. بعد HTML انتقل إلى CSS ثم JavaScript من الصفر أيضًا."
            ],
            "en": [
              "Text, links, images, then lists, tables, forms, then error handling, accessibility, performance, and advanced topics. Then CSS, then JavaScript, also from zero."
            ]
          }
        },
      {
        "title": {
          "ar": "أساسيات مبكرة: class وid والكتلة مقابل السطر",
          "en": "Early essentials: class, id, and block vs inline"
        },
        "paragraphs": {
          "ar": [
            "ثلاثة مفاهيم ستحتاجها من أول صفحة، نقدّمها الآن باختصار ونعمّقها لاحقًا في دروسها: السمة class تصنّف عناصر كثيرة لتنسيقها معًا، والسمة id تسمّي عنصرًا واحدًا فريدًا في الصفحة، وبعض العناصر كتلية (Block) تبدأ سطرًا جديدًا وتأخذ العرض كله مثل p وdiv، وبعضها سطري (Inline) يجري داخل النص مثل a وstrong.",
            "جرّب المثال أدناه في ملف index.html وافتحه في المتصفح: ستلاحظ أن الفقرتين تتكدسان عموديًا لأنهما كتليتان، بينما الرابط والنص العريض يجريان داخل السطر. تذكّر القاعدة العملية: class للتنسيق المتكرر، وid لعنصر وحيد تريد الوصول إليه بعينه."
          ],
          "en": [
            "Three ideas you need from your first page, introduced briefly now and deepened in their own lessons later: the class attribute groups many elements to style together, the id attribute names one unique element on the page, and some elements are block-level—starting a new line and taking the full width, like p and div—while others are inline, flowing inside text, like a and strong.",
            "Try the example below in index.html and open it in your browser: the two paragraphs stack vertically because they are block-level, while the link and bold text flow within the line. Keep the practical rule: class for repeated styling, id for one element you want to reach specifically."
          ]
        },
        "body": {
          "ar": "صنف واحد مكرر على فقرتين، ومعرّف فريد واحد، وعناصر كتلية وسطرية في مثال واحد صغير تراه بعينك في المتصفح: فقرتان متكدستان، وداخلهما نص عريض ورابط يجريان في السطر، ثم عنوان البداية.",
          "en": "One class repeated on two paragraphs, one unique id, and block and inline elements in a single small example you can see in the browser: two stacked paragraphs with bold text and a link flowing inline, then the start heading."
        },
        "code": "<!-- فقرة كتلية تحمل صنفًا للتنسيق المتكرر -->\n<p class=\"intro\">أهلًا بك في <strong>أكاديمية سند</strong></p>\n<!-- فقرة ثانية تبدأ سطرًا جديدًا لأنها كتلية -->\n<p class=\"intro\">تعلّم <a href=\"#start\">من هنا</a> خطوة خطوة</p>\n<!-- عنوان وحيد بمعرّف فريد يصل إليه الرابط أعلاه -->\n<h2 id=\"start\">البداية</h2>",
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "لا تكرر id نفسه مرتين في صفحة واحدة أبدًا؛ المتصفح قد يتسامح، لكن الروابط والتنسيق سيتصرفان بغرابة.",
            "en": "Never repeat the same id twice on one page; the browser may tolerate it, but links and styling will behave strangely."
          }
        }
      },
      {
        title: {
          ar: "ما هو HTML؟ ولماذا هو لغة توصيف وليس لغة برمجة؟",
          en: "What is HTML, and why is it a markup language?",
        },
        body: {
          ar: "تشرح هذه الفقرة المفهوم الأساسي لـHTML وتطوره التاريخي وموقعه ضمن طبقات الويب الثلاث.",
          en: "This section defines HTML, its historical evolution, and its layer in the web platform.",
        },
        paragraphs: {
          ar: [
            "`HTML` هي اختصار لـ`HyperText Markup Language` (لغة توصيف النص التشعبي). كلمة **HyperText** تشير إلى النصوص المترابطة بروابط تنقلك بين وثائق متفرقة عبر الشبكة، بينما تعني **Markup** إضافة وسوم بنيوية حول النص الخام لإخبار البرمجيات بدور كل جزء: هل هذا عنوان رئيسي؟ فقرة؟ جدول بيانات؟ أم زر تنفيذ؟",
            "تُصنّف HTML كلغة **توصيف تصريحية** (`Declarative Markup Language`) وليست لغة برمجة؛ لأنها لا تملك بنى تحكم تنفيذية مثل الحلقات (`loops`) أو الشروط المنطقية (`if/else`) أو المتغيرات الحسابية. في هندسة الويب الحديثة تُفصل المسؤوليات إلى ثلاث طبقات: تتولى `HTML` البنية والمعنى الدلالي، وتتحكم `CSS` بالمظهر والتخطيط، وتقود `JavaScript` السلوك والتفاعل.",
            "بدأت الفكرة عام 1989 عندما اقترح عالم الحاسوب `Tim Berners-Lee` في مختبر `CERN` نظامًا لربط الأوراق البحثية. تطورت المواصفة عبر `HTML 2.0` (1995) و`HTML 4.01` (1999) ومحاولة `XHTML` الصارمة، حتى تأسست مجموعة `WHATWG` لتقود اليوم **HTML Living Standard** (المعروفة عمليًا بـHTML5)، وهي مواصفة حيّة تتحدث باستمرار بالتعاون مع مصنّعي المتصفحات.",
          ],
          en: [
            "`HTML` stands for `HyperText Markup Language`. **HyperText** refers to documents interconnected through hyperlinks across a network, while **Markup** means annotating raw text with structural tags so software understands each fragment's role: heading, paragraph, data table, navigation landmark, or interactive button.",
            "HTML is a **declarative markup language**, not a programming language: it has no runtime loops, branching logic, or arithmetic variables. Modern web engineering separates concerns across three layers: `HTML` defines structure and semantics, `CSS` controls presentation and layout, and `JavaScript` implements behavior and state.",
            "The language originated in 1989 with `Tim Berners-Lee` at `CERN` to interlink scientific papers. It evolved through `HTML 2.0` (1995), `HTML 4.01` (1999), and XML-based `XHTML`, before consolidating under the `WHATWG` **HTML Living Standard** (widely called HTML5), a continuously maintained specification shared by browser vendors.",
          ],
        },
        code: "<h1>مقدمة في هندسة الويب</h1>\n<p>يُعرّف HTML معنى كل جزء من المحتوى قبل تطبيق أي تنسيق بصري.</p>",
        expectedOutput: "[يظهر]\nمقدمة في هندسة الويب (عنوان رئيسي)\nيُعرّف HTML معنى كل جزء من المحتوى قبل تطبيق أي تنسيق بصري.",
        codeExplanation: {
          ar: "الوسم `<h1>` لا يعني مجرد «خط كبير»؛ بل يُخبر المتصفح ومحركات البحث وقارئات الشاشة أن هذا النص هو العنوان الأعلى مرتبة في الصفحة، بينما يعلن `<p>` عن فقرة نصية مستقلة.",
          en: "The `<h1>` tag does not simply mean 'large font'; it informs browsers, search engines, and screen readers that this text is the top-level heading, while `<p>` denotes an independent paragraph.",
        },
      },
      {
        title: {
          ar: "تشريح العنصر والوسوم والسمات والعناصر الفارغة",
          en: "Anatomy of elements, tags, attributes, and void elements",
        },
        body: {
          ar: "تفكيك دقيق للمكونات النحوية لأي عنصر HTML وكيفية كتابة السمات النصية والمنطقية.",
          en: "A precise breakdown of HTML syntactic components and attribute forms.",
        },
        paragraphs: {
          ar: [
            "يتكوّن العنصر الاعتيادي (`Normal Element`) من ثلاثة أجزاء: **وسم افتتاحي** (`Opening Tag`) مثل `<p>`، و**محتوى** (`Content`) قد يكون نصًا أو عناصر أخرى متداخلة، و**وسم ختامي** (`Closing Tag`) يبدأ بشرطة مائلة مثل `</p>`. يُطلق مصطلح **العنصر** (`Element`) على الكتلة الكاملة من الوسم الافتتاحي حتى الختامي.",
            "على النقيض، توجد **العناصر الفارغة** (`Void Elements`) مثل `<img>` و`<meta>` و`<link>` و`<input>` و`<br>` و`<hr>`. هذه العناصر لا يمكن أن تحتوي على أبناء أو محتوى نصي وفق المواصفة، ولذلك لا يُكتب لها وسم ختامي أبدًا (كتابة `</img>` خطأ نحوي). كما أن إضافة `/` قبل `>` مثل `<br />` اختيارية ولا تؤثر في محلل HTML5، لكن المواصفة تفضّل الصيغة البسيطة `<br>`.",
            'تُضاف **السمات** (`Attributes`) داخل الوسم الافتتاحي فقط لتعديل سلوك العنصر أو ربطه ببيانات إضافية، وتُكتب عادةً بالصيغة `name="value"`. أما **السمات المنطقية** (`Boolean Attributes`) مثل `disabled` و`required` و`hidden` فتكون قيمتها «صحيحة» لمجرد وجود اسم السمة، و«خاطئة» عند غيابها تمامًا — أي أن كتابة `disabled="false"` تبقى تُعطّل العنصر لأن السمة موجودة!',
          ],
          en: [
            "A normal HTML element has three parts: an **opening tag** such as `<p>`, **content** (text or nested child elements), and a **closing tag** with a forward slash such as `</p>`. The term **element** refers to the entire unit from opening tag through closing tag.",
            "By contrast, **void elements**—including `<img>`, `<meta>`, `<link>`, `<input>`, `<br>`, and `<hr>`—cannot contain child nodes or text by specification, so they must never have closing tags (`</img>` is invalid). A trailing slash like `<br />` is ignored by the HTML5 parser, and modern style favors `<br>`.",
            '**Attributes** belong strictly inside opening tags using `name="value"` syntax. **Boolean attributes** such as `disabled`, `required`, and `hidden` evaluate to true simply by being present, and false only when omitted—writing `disabled="false"` still disables the control because the attribute exists!',
          ],
        },
        code: '<!-- عنصر عادي بسمات عامة -->\n<p id="intro" class="lead" lang="ar">تعلم البنية الصحيحة أولًا.</p>\n\n<!-- عنصر فارغ بسمات مطلوبة -->\n<img src="architecture.png" alt="مخطط طبقات الويب" width="640" height="360">\n\n<!-- سمة منطقية: وجودها يعني true -->\n<button type="button" disabled>غير متاح حاليًا</button>',
        expectedOutput: "[يظهر]\nتعلم البنية الصحيحة أولًا.\nصورة 640×360 (نصها البديل: مخطط طبقات الويب)\n[زر معطّل] غير متاح حاليًا",
        codeExplanation: {
          ar: "تُستخدم التعليقات `<!-- ... -->` لتوثيق ملاحظات للمطورين ولا تظهر في العرض البصري، لكنها تبقى مرئية لكل من يفتح «عرض المصدر»؛ لذا لا تضع فيها أسرارًا أو ملاحظات حساسة أبدًا.",
          en: "Comments `<!-- ... -->` document intent for developers and are hidden visually, yet remain visible in View Source—never store credentials or internal notes in HTML comments.",
        },
        table: {
          title: {
            ar: "مقارنة بين أنواع العناصر والسمات في HTML5",
            en: "Comparison of element and attribute categories in HTML5",
          },
          headers: {
            ar: ["الفئة", "أمثلة", "القاعدة النحوية"],
            en: ["Category", "Examples", "Syntactic rule"],
          },
          rows: [
            {
              cellsAr: [
                "عنصر عادي (`Normal Element`)",
                "`<p>`، `<section>`، `<a>`",
                "وسم افتتاحي + محتوى + وسم ختامي إلزامي أو متوازن.",
              ],
              cellsEn: [
                "Normal element",
                "`<p>`, `<section>`, `<a>`",
                "Opening tag + content + matching closing tag.",
              ],
            },
            {
              cellsAr: [
                "عنصر فارغ (`Void Element`)",
                "`<img>`، `<meta>`، `<input>`، `<br>`",
                "وسم واحد فقط؛ لا يقبل محتوى ولا وسمًا ختاميًا.",
              ],
              cellsEn: [
                "Void element",
                "`<img>`, `<meta>`, `<input>`, `<br>`",
                "Single tag only; cannot have content or a closing tag.",
              ],
            },
            {
              cellsAr: [
                "سمة نصية (`Enumerated / Value`)",
                '`lang="ar"`، `href="/courses"`',
                "اسم السمة متبوعًا بـ`=` وقيمة محصورة بعلامتي تنصيص.",
              ],
              cellsEn: [
                "Valued attribute",
                '`lang="ar"`, `href="/courses"`',
                "Attribute name followed by `=` and a quoted value.",
              ],
            },
            {
              cellsAr: [
                "سمة منطقية (`Boolean Attribute`)",
                "`disabled`، `required`، `defer`",
                "وجودها يعني `true`، وغيابها يعني `false`.",
              ],
              cellsEn: [
                "Boolean attribute",
                "`disabled`, `required`, `defer`",
                "Presence means `true`; absence means `false`.",
              ],
            },
            {
              cellsAr: [
                "سمات عامة (`Global Attributes`)",
                "`id`، `class`، `lang`، `dir`، `data-*`",
                "يمكن إضافتها تقريبًا لأي عنصر HTML في المستند.",
              ],
              cellsEn: [
                "Global attributes",
                "`id`, `class`, `lang`, `dir`, `data-*`",
                "Valid on virtually every HTML element in the document.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بنية المستند الكاملة ووضع المعايير (Standards Mode)",
          en: "Complete document anatomy and Standards Mode",
        },
        body: {
          ar: "أهمية إعلان DOCTYPE وعنصر الجذر html وتقسيم المستند إلى head وbody.",
          en: "The role of DOCTYPE, the root html element, and the head/body split.",
        },
        paragraphs: {
          ar: [
            "يبدأ كل مستند HTML حديث بالسطر `<!doctype html>`. هذا السطر ليس وسمًا عاديًا؛ بل هو **تعليمة تاريخية** تُبلغ المتصفح بتفعيل **وضع المعايير (`Standards Mode`)** بدل **وضع التوافق القديم (`Quirks Mode`)** الذي يحاكي أخطاء متصفحات التسعينيات في حساب أبعاد الصناديق (`Box Model`) وتوريث الأنماط. نسيان `<!doctype html>` قد يغيّر تخطيط الصفحة بالكامل بطرق يصعب تتبعها.",
            'يحتوي المستند بعد ذلك على عنصر جذر واحد هو `<html>`، ومن الضروري تزويده بسمتين أساسيتين للمواقع العربية: `lang="ar"` لإبلاغ قارئات الشاشة ومحركات البحث ومدقّقات الإملاء بلغة المحتوى، و`dir="rtl"` لضبط اتجاه التدفق من اليمين إلى اليسار للكتابة والجداول وعناصر التخطيط.',
            "يتفرع من `<html>` عنصران مباشران فقط: `<head>` للبيانات الوصفية والموارد غير المرئية مباشرة في جسم الصفحة (مثل الترميز والعنوان وأوراق الأنماط)، و`<body>` الذي يضم كل ما يراه المستخدم أو يتفاعل معه.",
          ],
          en: [
            "Every modern HTML document starts with `<!doctype html>`. Rather than a regular tag, this preamble instructs the browser to render in **Standards Mode** instead of **Quirks Mode** (a legacy compatibility mode emulating 1990s box-model and styling bugs). Omitting it can silently break CSS layout calculations.",
            'Next comes the single root `<html>` element. For Arabic or multilingual pages, setting `lang="ar"` tells screen readers which pronunciation voice to select and helps search engines index language accurately, while `dir="rtl"` establishes right-to-left base direction for text flow, tables, and logical layouts.',
            "Inside `<html>` live exactly two direct children: `<head>` for document metadata and linked resources, and `<body>` for all visible and interactive page content.",
          ],
        },
        code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>بنية مستند HTML5 القياسية</title>\n  </head>\n  <body>\n    <main>\n      <h1>مرحبًا بك في أكاديمية سند</h1>\n      <p>هذا مستند HTML5 صالح يعمل في وضع المعايير.</p>\n    </main>\n  </body>\n</html>',
        expectedOutput: "عنوان التبويب: بنية مستند HTML5 القياسية\n[يظهر باتجاه RTL]\nمرحبًا بك في أكاديمية سند\nهذا مستند HTML5 صالح يعمل في وضع المعايير.",
        codeExplanation: {
          ar: 'يوضع `<meta charset="utf-8">` في أول `<head>` حتى يقرأ المتصفح الحروف العربية داخل `<title>` وبقية المستند دون تشويه (Mojibake).',
          en: 'Placing `<meta charset="utf-8">` first inside `<head>` ensures the browser decodes Arabic characters in `<title>` and the rest of the document without garbled text.',
        },
      },
      {
        title: {
          ar: "التعشيش الصحيح وانهيار المسافات وترميـز الكيانات",
          en: "Proper nesting, whitespace collapsing, and character entities",
        },
        body: {
          ar: "قواعد التداخل السليم بين العناصر وكيفية عرض الرموز المحجوزة مثل < و> بأمان.",
          en: "Nesting invariants, whitespace collapsing, and escaping reserved markup characters.",
        },
        paragraphs: {
          ar: [
            "يجب أن تتداخل عناصر HTML بنظام **الأخير دخولًا هو الأول خروجًا (`LIFO`)** كما في بنية المكدّس (`Stack`). أي إذا فتحت `<strong>` داخل `<p>` فعليك إغلاق `</strong>` قبل إغلاق `</p>`. التداخل المتقاطع مثل `<p>نص <strong>مهم</p></strong>` غير صالح ويُجبر المتصفح على تطبيق خوارزمية إصلاح تخمينية قد تنتج شجرة DOM غير متوقعة.",
            "يتبع المتصفح قاعدة **انهيار المسافات البيضاء (`Whitespace Collapsing`)**: أي سلسلة متتالية من المسافات أو الأسطر الجديدة أو علامات الجدولة (`Tab`) داخل النص العادي تُدمج إلى مسافة واحدة فقط عند العرض. تمنحك هذه القاعدة حرية تنسيق شيفرة HTML بمسافات بادئة منظمة لسهولة القراءة دون إفساد شكل النص النهائي.",
            'لأن الرموز `<` و`>` و`&` و`"` لها معنى خاص في بنية HTML، يجب استبدالها بـ**مراجع الكيانات (`Character References`)** عند الرغبة في عرضها كنص حرفي: `&lt;` لـ`<`، و`&gt;` لـ`>`، و`&amp;` لـ`&`، و`&quot;` لـ`"`.',
          ],
          en: [
            "HTML elements must nest in strict **Last-In, First-Out (`LIFO`)** order like a stack. If you open `<strong>` inside `<p>`, you must close `</strong>` before `</p>`. Overlapping tags such as `<p>Text <strong>important</p></strong>` are invalid and force error-recovery heuristics that produce surprising DOM trees.",
            "Browsers apply **whitespace collapsing**: consecutive spaces, tabs, and line breaks inside normal text collapse into a single space during rendering. This lets you indent and format HTML source cleanly for human readability without distorting visual typography.",
            'Because `<`, `>`, `&`, and `"` carry syntactic meaning in HTML, display them literally using **character references**: `&lt;` for `<`, `&gt;` for `>`, `&amp;` for `&`, and `&quot;` for `"`.',
          ],
        },
        code: "<p>لكتابة وسم فقرة كنص ظاهر نكتب: &lt;p&gt;مرحبًا&lt;/p&gt;.</p>\n<p>المسافات     المتعددة\n   والأسطر الفارغة تُدمج في مسافة واحدة.</p>",
        expectedOutput: "[يظهر]\nلكتابة وسم فقرة كنص ظاهر نكتب: <p>مرحبًا</p>.\nالمسافات المتعددة والأسطر الفارغة تُدمج في مسافة واحدة.",
        callout: {
          kind: "security",
          title: {
            ar: "ترميز الرموز هو خط الدفاع الأول ضد XSS",
            en: "Escaping HTML characters is the first line of defense against XSS",
          },
          body: {
            ar: "إذا أدخل مستخدم نصًا مثل `<script>...</script>` وعرضه الخادم داخل صفحة HTML دون تحويل `<` و`>` إلى `&lt;` و`&gt;`، فسيفسّره المتصفح كوسم برمجي وينفّذه! تُعرف هذه الثغرة بـ`Cross-Site Scripting (XSS)`. تعتمد أُطر العمل الحديثة مثل React وDjango Templates على الترميز التلقائي للنصوص لمنعها.",
            en: "If user input such as `<script>...</script>` is injected into an HTML response without escaping `<` and `>` to `&lt;` and `&gt;`, the browser parses and executes it as code—a `Cross-Site Scripting (XSS)` vulnerability. Modern frameworks such as React and Django Templates auto-escape interpolated text by default.",
          },
        },
      },
      {
        title: {
          ar: "رحلة HTML داخل المتصفح: من البايتات إلى DOM وشجرة الإتاحة",
          en: "Inside the browser: from raw bytes to the DOM and Accessibility Tree",
        },
        body: {
          ar: "كيف يحلل محرك المتصفح ملف HTML لبناء شجرة العقد القابلة للبرمجة وشجرة الإتاحة.",
          en: "How the browser engine parses HTML into the programmable DOM and Accessibility Tree.",
        },
        paragraphs: {
          ar: [
            "عندما تطلب صفحة ويب، يستقبل المتصفح تيارًا من **البايتات (`Bytes`)** عبر الشبكة، ثم يفك ترميزها إلى **محارف (`Characters`)** باستخدام الترميز المحدد (`UTF-8`). بعدها يمر النص على **المحلّل اللفظي (`Tokenizer`)** الذي يقطّعه إلى رموز مثل «بداية وسم `h1`» و«نص» و«نهاية وسم `h1`»، ثم يبني **مُنشئ الشجرة (`Tree Builder`)** كائنات عقد مرتبطة في الذاكرة تُسمى **نموذج كائن المستند (`DOM — Document Object Model`)**.",
            "بالتوازي مع الـDOM، يبني المتصفح بنية أخرى حيوية تُسمى **شجرة الإتاحة (`Accessibility Tree`)**؛ تستخلص منها قارئات الشاشة وأدوات التحكم الصوتي دور كل عنصر (`role`) واسمه المتاح (`accessible name`) وحالته (`state`). لهذا السبب يصنع اختيار الوسم الصحيح (مثل `<button>` بدل `<div>`) فارقًا حقيقيًا لملايين المستخدمين.",
            "تُعد شجرة DOM الجسر الذي تقرأ منه `CSS` لتطبيق الأنماط (بدمجها مع `CSSOM` لتكوين `Render Tree`)، وتعدّله `JavaScript` لحظيًا لتحديث الصفحة دون إعادة تحميلها بالكامل.",
          ],
          en: [
            "When you request a web page, the browser receives raw **bytes** over the network and decodes them into **characters** using the declared encoding (`UTF-8`). A **tokenizer** scans characters into tokens (start tag, text, end tag), and a **tree builder** constructs linked in-memory node objects called the **Document Object Model (`DOM`)**.",
            "Alongside the DOM, browsers construct the **Accessibility Tree**, exposing each element's semantic `role`, `accessible name`, and `state` to screen readers and voice-control software. That is why semantic tags (such as `<button>` instead of a clickable `<div>`) directly impact real-world usability.",
            "The DOM serves as the live bridge that `CSS` combines with the `CSSOM` to compute the `Render Tree`, and that `JavaScript` queries and mutates dynamically without full page reloads.",
          ],
        },
        code: '<article>\n  <h1 id="course-title">أساسيات HTML</h1>\n  <p id="status">قيد القراءة...</p>\n</article>\n<script>\n  const statusEl = document.getElementById("status");\n  if (statusEl) {\n    statusEl.textContent = "تم بناء شجرة DOM وتحديث العقدة بنجاح!";\n  }\n</script>',
        expectedOutput: "[يظهر]\nأساسيات HTML\nتم بناء شجرة DOM وتحديث العقدة بنجاح!\n(تستبدل السكربت نص «قيد القراءة...»)",
        codeExplanation: {
          ar: "تستخدم الشيفرة `textContent` بدل `innerHTML` لتحديث النص داخل عقدة DOM، لأن `textContent` يعامل النص دائمًا كنص خام آمن ولا يفسّر أي وسوم HTML.",
          en: "The script updates the DOM node using `textContent` rather than `innerHTML` because `textContent` always treats input as plain text and never parses HTML tags.",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: 'كتابة disabled="false" ظنًا أنها تُفعّل الزر',
          en: 'Writing disabled="false" expecting an enabled button',
        },
        body: {
          ar: 'السمات المنطقية (`disabled`، `required`، `readonly`، `hidden`) تعتمد على **الوجود أو الغياب** فقط. لإلغاء التعطيل يجب حذف السمة كليًا من الوسم، لا إسناد القيمة `"false"` لها.',
          en: 'Boolean attributes (`disabled`, `required`, `readonly`, `hidden`) depend solely on **presence or absence**. To enable a button, remove the attribute entirely instead of writing `disabled="false"`.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إغلاق العناصر الفارغة بوسم ختامي أو نسيان إغلاق عناصر التداخل",
          en: "Closing void elements or overlapping nested tags",
        },
        body: {
          ar: 'كتابة `<img src="a.png" alt="..."></img>` غير صالحة، كما أن التداخل الخاطئ مثل `<p><b>نص</p></b>` يدفع المتصفح لتوليد عقد إضافية غير مقصودة في شجرة DOM. افحص مستندك دائمًا بأداة `W3C Nu HTML Checker`.',
          en: 'Writing `<img src="a.png" alt="..."></img>` is invalid, and overlapping tags like `<p><b>text</p></b>` force browsers to synthesize extra DOM nodes. Validate documents regularly with the `W3C Nu HTML Checker`.',
        },
      },
      {
        kind: "tip",
        title: {
          ar: "احرص على تفرّد قيمة id داخل الصفحة كلها",
          en: "Keep every id value strictly unique across the document",
        },
        body: {
          ar: 'تكرار نفس `id` في عنصرين يربك `document.getElementById()` وروابط الانتقال الداخلي `#id` وربط التسميات `<label for="...">`. استخدم `class` للأنماط المتكررة واحصر `id` للهوية الفريدة.',
          en: 'Duplicate `id` attributes break `document.getElementById()`, fragment links `#id`, and form `<label for="...">` associations. Use `class` for reusable styles and reserve `id` for unique targets.',
        },
      },
    ],
    exercise: {
      ar: "ابنِ مستند HTML5 متكاملًا باللغة العربية في وضع المعايير يتضمن `doctype`، و`lang`/`dir`، وعنصرًا فارغًا، ونصًا يعرض وسم `<p>` حرفيًا باستخدام الكيانات.",
      en: "Build a valid Arabic HTML5 document in Standards Mode featuring `doctype`, `lang`/`dir`, a void element, and text displaying `<p>` literally via character entities.",
    },
    exercises: [
      {
        title: {
          ar: "بناء بطاقة تعريفية صالحة وفق معيار HTML5",
          en: "Build a valid HTML5 profile document",
        },
        prompt: {
          ar: "اكتب مستند HTML5 كاملًا يعرض بطاقة تعريفية لمبرمج مبتدئ مع مراعاة قواعد وضع المعايير، والاتجاه العربي، والسمات المنطقية، وترميز الرموز المحجوزة.",
          en: "Write a complete HTML5 document displaying a beginner developer card following Standards Mode, RTL direction, Boolean attributes, and character entity escaping.",
        },
        requirements: {
          ar: [
            'يبدأ بـ`<!doctype html>` ويضبط `lang="ar"` و`dir="rtl"` على `<html>`.',
            'يحتوي على `<meta charset="utf-8">` و`<title>` وصفي داخل `<head>`.',
            "يتضمن عنوانًا `<h1>` وفقرة تشرح وسم `<h1>` وتعرضه كنص حرفي باستخدام `&lt;` و`&gt;`.",
            "يضيف زرًا معطّلًا مؤقتًا باستخدام السمة المنطقية `disabled` بالطريقة القياسية.",
          ],
          en: [
            'Start with `<!doctype html>` and set `lang="ar"` and `dir="rtl"` on `<html>`.',
            'Include `<meta charset="utf-8">` and a descriptive `<title>` inside `<head>`.',
            "Include an `<h1>` heading and a paragraph that displays `<h1>` literally using `&lt;` and `&gt;`.",
            "Add a temporarily disabled button using the standard Boolean `disabled` attribute.",
          ],
        },
        hint: {
          ar: 'تذكّر أن تكتب `&lt;h1&gt;` بدل `<h1>` داخل النص لكي لا يفسّرها المتصفح كوسم عنوان جديد، واكتب `disabled` دون قيمة `"false"`.',
          en: "Remember to write `&lt;h1&gt;` instead of `<h1>` inside prose so the browser does not parse it as a new heading tag, and write `disabled` as a Boolean attribute.",
        },
        solution: {
          language: "HTML",
          code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>بطاقة متعلّم — أكاديمية سند</title>\n  </head>\n  <body>\n    <main>\n      <h1 id="learner-name">أسامة — مسار تطوير الويب</h1>\n      <p>\n        تعلّمت اليوم أن وسم &lt;h1&gt; يحدد العنوان الرئيسي للصفحة،\n        وأن المتصفح يحوّل ملف HTML إلى شجرة DOM.\n      </p>\n      <hr>\n      <button type="button" disabled>تحميل الشهادة (بعد إكمال المسار)</button>\n    </main>\n  </body>\n</html>',
          explanation: {
            ar: "يبدأ المستند بإعلان `doctype`، ويعرّف الترميز قبل `<title>`، ويستخدم العنصر الفارغ `<hr>` دون وسم إغلاق، ويعرض `&lt;h1&gt;` بأمان، ويُعطّل الزر بسمة `disabled` المنطقية.",
            en: "The document opens with `doctype`, declares UTF-8 before `<title>`, uses the void element `<hr>` without a closing tag, escapes `&lt;h1&gt;` safely, and disables the button with the Boolean `disabled` attribute.",
          },
        },
      },
      {
        title: {
          ar: "اكتشاف وإصلاح 4 أخطاء نحوية شائعة",
          en: "Spot and fix 4 common syntax errors",
        },
        prompt: {
          ar: 'راجع المقتطف التالي وحدد الأخطاء الأربعة فيه ثم أعد كتابته بصيغة HTML5 صالحة: `<p>مرحبًا <strong>بك</p></strong> <img src="logo.png"></img> <button disabled="false">إرسال</button>`',
          en: 'Inspect the snippet and fix all four defects: `<p>Hello <strong>world</p></strong> <img src="logo.png"></img> <button disabled="false">Submit</button>`',
        },
        hint: {
          ar: "تحقق من: (1) ترتيب الإغلاق LIFO، (2) وسم إغلاق لعنصر فارغ، (3) سمة `alt` المفقودة في الصورة، (4) سلوك السمة المنطقية `disabled`.",
          en: "Check: (1) LIFO closing order, (2) closing tag on a void element, (3) missing `alt` attribute on `<img>`, and (4) Boolean `disabled` behavior.",
        },
        solution: {
          language: "HTML",
          code: '<p>مرحبًا <strong>بك</strong></p>\n<img src="logo.png" alt="شعار أكاديمية سند">\n<button type="button">إرسال</button>',
          explanation: {
            ar: 'أُغلق `<strong>` قبل `</p>`، وحُذف الوسم الختامي غير الصالح `</img>` مع إضافة `alt` وصفي، وأُزيلت سمة `disabled` بالكامل ليصبح الزر مفعّلًا، وأُضيفت `type="button"`.',
            en: '`<strong>` now closes before `</p>`, the invalid `</img>` tag is removed with descriptive `alt` text added, `disabled` is removed entirely so the button is active, and `type="button"` is specified.',
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "`HTML` لغة توصيف تصريحية مسؤولة عن البنية والمعنى، بينما تتولى `CSS` المظهر و`JavaScript` السلوك.",
        "إعلان `<!doctype html>` إلزامي في السطر الأول لتشغيل وضع المعايير (`Standards Mode`).",
        "العناصر الفارغة مثل `<img>` و`<meta>` و`<br>` لا تملك محتوى ولا وسمًا ختاميًا.",
        'السمات المنطقية تعمل بالوجود والغياب فقط، وليس بالقيمة النصية `"true"` أو `"false"`.',
        "المتصفح يبني شجرة `DOM` وشجرة الإتاحة (`Accessibility Tree`) من مصدر HTML؛ والترميز السليم للرموز يحمي من ثغرات `XSS`.",
      ],
      en: [
        "`HTML` is a declarative markup language defining structure and semantics; `CSS` handles presentation and `JavaScript` handles behavior.",
        "`<!doctype html>` on line one is mandatory to activate `Standards Mode`.",
        "Void elements such as `<img>`, `<meta>`, and `<br>` take no content and no closing tag.",
        'Boolean attributes are controlled purely by presence or absence, never by `"true"`/`"false"` string values.',
        "Browsers build both the `DOM` and the `Accessibility Tree` from HTML, and proper escaping protects against `XSS`.",
      ],
    },
    glossary: [
      {
        term: "DOM (Document Object Model)",
        definition: {
          ar: "تمثيل شجري حي في ذاكرة المتصفح لعناصر وسمات ونصوص مستند HTML تتيح لـJavaScript وCSS قراءته وتعديله.",
          en: "The live in-memory tree representation of an HTML document's elements, attributes, and text nodes accessed by CSS and JavaScript.",
        },
      },
      {
        term: "Void Element",
        definition: {
          ar: "عنصر HTML لا يمكن أن يحوي محتوى داخليًا ولا يُكتب له وسم إغلاق، مثل `<img>` و`<meta>` و`<input>`.",
          en: "An HTML element that cannot contain child content and must not have a closing tag, such as `<img>`, `<meta>`, and `<input>`.",
        },
      },
      {
        term: "Boolean Attribute",
        definition: {
          ar: "سمة يمثّل وجودها القيمة المنطقية `true` وغيابها القيمة `false`، مثل `disabled` و`required`.",
          en: "An attribute whose presence represents `true` and whose absence represents `false`, such as `disabled` or `required`.",
        },
      },
      {
        term: "Quirks Mode",
        definition: {
          ar: "وضع توافق قديم يفعّله المتصفح عند غياب `<!doctype html>` لمحاكاة سلوك المتصفحات التاريخية غير القياسي.",
          en: "A legacy browser rendering mode triggered when `<!doctype html>` is missing, emulating non-standard 1990s layout quirks.",
        },
      },
      {
        term: "Character Reference",
        definition: {
          ar: "ترميز خاص مثل `&lt;` و`&amp;` يُستخدم لتمثيل المحارف المحجوزة في HTML كنص ظاهر بأمان.",
          en: "An escape sequence such as `&lt;` or `&amp;` used to render reserved markup characters literally and safely.",
        },
      },
      {
        term: "Accessibility Tree",
        definition: {
          ar: "شجرة دلالية مشتقة من DOM يستخدمها قارئ الشاشة والتقنيات المساعدة لفهم أدوار العناصر وأسمائها وحالاتها.",
          en: "A semantic tree derived from the DOM that screen readers and assistive technologies query for element roles, names, and states.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "ما الغرض الأساسي من كتابة `<!doctype html>` في السطر الأول من المستند؟",
        questionEn:
          "What is the primary purpose of placing `<!doctype html>` on the first line of a document?",
        optionsAr: [
          "تحميل مكتبة CSS الافتراضية للمتصفح",
          "تفعيل وضع المعايير (`Standards Mode`) ومنع وضع التوافق القديم (`Quirks Mode`)",
          "إخبار الخادم بتشغيل شيفرة JavaScript على السيرفر",
          "تحديد ترميز النصوص العربية UTF-8 تلقائيًا",
        ],
        optionsEn: [
          "Load the browser's default CSS framework",
          "Activate `Standards Mode` and prevent legacy `Quirks Mode`",
          "Tell the server to execute JavaScript server-side",
          "Automatically set UTF-8 encoding for Arabic text",
        ],
        answer: 1,
        explanationAr:
          "إعلان `<!doctype html>` يُلزم المتصفح باتباع معايير HTML وCSS الحديثة (`Standards Mode`) بدل محاكاة أخطاء المتصفحات القديمة (`Quirks Mode`).",
        explanationEn:
          "`<!doctype html>` ensures the browser follows modern HTML and CSS specifications (`Standards Mode`) instead of legacy `Quirks Mode`.",
      },
      {
        questionAr:
          'ماذا يحدث عند كتابة `<button disabled="false">حفظ</button>` في متصفح حديث؟',
        questionEn:
          'What happens when a modern browser renders `<button disabled="false">Save</button>`?',
        optionsAr: [
          "يعمل الزر بشكل طبيعي لأن القيمة هي `false`",
          "يرفض المتصفح عرض الصفحة تمامًا بسبب خطأ نحوي",
          "يبقى الزر معطّلًا لأن `disabled` سمة منطقية تعتمد على الوجود لا القيمة",
          "يتحول الزر إلى رابط تشعبي",
        ],
        optionsEn: [
          "The button stays enabled because the value is `false`",
          "The browser aborts rendering with a syntax error",
          "The button remains disabled because `disabled` is a Boolean attribute governed by presence",
          "The button converts into a hyperlink",
        ],
        answer: 2,
        explanationAr:
          "في HTML، مجرد وجود السمة المنطقية `disabled` يعني التفعيل (`true`) بغض النظر عن النص المكتوب داخلها؛ لتفعيل الزر يجب حذف السمة كليًا.",
        explanationEn:
          "In HTML, the mere presence of a Boolean attribute like `disabled` evaluates to true regardless of its string value; omit the attribute to enable the control.",
      },
      {
        questionAr:
          "أيّ من العناصر التالية يُعد عنصرًا فارغًا (`Void Element`) ولا يصح إغلاقه بوسم ختامي؟",
        questionEn:
          "Which of the following is a `Void Element` that must never have a closing tag?",
        optionsAr: ["`<script>`", "`<textarea>`", "`<img>`", "`<button>`"],
        optionsEn: ["`<script>`", "`<textarea>`", "`<img>`", "`<button>`"],
        answer: 2,
        explanationAr:
          "عنصر `<img>` عنصر فارغ لا يقبل أبناء ولا وسمًا ختاميًا، بينما `<script>` و`<textarea>` و`<button>` عناصر عادية تحتاج وسمًا ختاميًا حتى لو كانت فارغة.",
        explanationEn:
          "`<img>` is a void element with no closing tag, whereas `<script>`, `<textarea>`, and `<button>` are normal elements requiring closing tags even when empty.",
      },
      {
        questionAr:
          "لماذا يجب ترميز `<` و`>` إلى `&lt;` و`&gt;` عند عرض مدخلات المستخدم داخل HTML؟",
        questionEn:
          "Why must `<` and `>` be escaped to `&lt;` and `&gt;` when displaying user input in HTML?",
        optionsAr: [
          "لضغط حجم الملف وتسريع الشبكة",
          "لمنع المتصفح من تفسير مدخلات المستخدم كوسوم HTML أو سكربتات ضارة (`XSS`)",
          "لأن متصفحات الهواتف لا تدعم علامات الأكبر والأصغر",
          "لتحويل النص تلقائيًا من LTR إلى RTL",
        ],
        optionsEn: [
          "To compress file size and speed up downloads",
          "To prevent the browser from parsing user input as HTML tags or malicious scripts (`XSS`)",
          "Because mobile browsers cannot display angle brackets",
          "To automatically convert LTR text to RTL",
        ],
        answer: 1,
        explanationAr:
          "ترك المحارف المحجوزة غير مرمّزة يسمح للمهاجم بحقن وسوم أو سكربتات تُنفَّذ في متصفح الضحية، وهي ثغرة حقن الشيفرة عبر المواقع (`XSS`).",
        explanationEn:
          "Unescaped angle brackets allow attackers to inject arbitrary tags or scripts that execute in victims' browsers—a `Cross-Site Scripting (XSS)` attack.",
      },
    ],
  },
  {
    slug: "document-metadata",
    title: {
      ar: "البيانات الوصفية للمستند وعناصر `<head>`",
      en: "Document metadata and `<head>` architecture",
    },
    description: {
      ar: "دراسة متعمقة لما يحدث داخل `<head>`: ترميز `UTF-8` وقاعدة أول 1024 بايت، تحسين محركات البحث وبطاقات المشاركة، التجاوب عبر `viewport`، ربط الموارد، وتحميل السكربتات دون حجب التصيير.",
      en: "An in-depth study of `<head>`: `UTF-8` decoding and the first-1024-bytes rule, SEO and social metadata, responsive `viewport` design, resource hints, and non-render-blocking script loading.",
    },
    duration: "80 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Webpage_metadata",
    prerequisites: {
      ar: [
        "إتقان درس «أساسيات صياغة HTML وبناء شجرة DOM».",
        "فهم الفرق بين `<head>` و`<body>` في بنية مستند HTML5.",
      ],
      en: [
        "Completion of 'Basic HTML syntax and DOM construction'.",
        "Understanding of the `<head>` and `<body>` separation in HTML5.",
      ],
    },
    objectives: {
      ar: [
        "ضبط ترميز `UTF-8` في الموضع الصحيح لتجنب تلف النصوص العربية وتأخير إعادة التحليل.",
        'صياغة `<title>` و`<meta name="description">` ووسوم `Open Graph` لتحسين محركات البحث والمشاركة.',
        'تكوين `<meta name="viewport">` بشكل متجاوب يحترم إتاحة الوصول ولا يمنع التكبير.',
        "التمييز بين استخدامات `<link>` المختلفة (`stylesheet`، `icon`، `canonical`، `preconnect`).",
        "المقارنة الهندسية بين `<script>` العادي و`defer` و`async` وتأثيرها في `Render Blocking`.",
      ],
      en: [
        "Position `UTF-8` charset metadata correctly to avoid garbled Arabic text and parser restarts.",
        'Author effective `<title>`, `<meta name="description">`, and `Open Graph` tags for search and sharing.',
        'Configure `<meta name="viewport">` responsively without disabling user zoom.',
        "Distinguish `<link>` relations including `stylesheet`, `icon`, `canonical`, and `preconnect`.",
        "Compare classic `<script>`, `defer`, and `async` loading strategies and their render-blocking impact.",
      ],
    },
    sections: [
      {
        title: {
          ar: "دور `<head>` وترميـز UTF-8 وقاعدة أول 1024 بايت",
          en: "The role of `<head>`, UTF-8, and the first-1024-bytes rule",
        },
        body: {
          ar: 'لماذا يسبق `<meta charset="utf-8">` كل شيء آخر داخل `<head>`.',
          en: 'Why `<meta charset="utf-8">` belongs at the very top of `<head>`.',
        },
        paragraphs: {
          ar: [
            "يمثّل `<head>` «غرفة التحكم» للمستند: فهو لا يعرض محتوى مرئيًا داخل مساحة الصفحة نفسها، لكنه يحدد للمتصفح كيفية فك ترميز البايتات، وكيفية عرض الصفحة على شاشات الهواتف، وما أوراق الأنماط والخطوط والسكربتات المطلوب جلبها، وكيف تقدّم محركات البحث وتطبيقات التواصل بطاقة الموقع.",
            'تنص مواصفة HTML على أن `<meta charset="utf-8">` يجب أن يقع بالكامل ضمن **أول 1024 بايت** من الملف؛ لأن محلّل المتصفح يمسح البايتات الأولى مسبقًا لمعرفة الترميز قبل بناء الشجرة. وضع سطر طويل من التعليقات أو `<title>` عربي قبله قد يجبر المتصفح على إعادة تحليل الصفحة أو عرض رموز تالفة (`Mojibake`).',
            "يغطي ترميز `UTF-8` جميع الحروف العربية (مع التشكيل)، واللاتينية، والرموز الرياضية، والإيموجي في معيار عالمي موحّد، ويُعد الخيار القياسي الوحيد الموصى به للويب الحديث.",
          ],
          en: [
            "`<head>` acts as the document's control plane: its elements do not render inside the page body, yet they dictate character decoding, mobile viewport scaling, stylesheets and scripts to fetch, and how search engines and social apps preview the page.",
            'The HTML specification requires `<meta charset="utf-8">` to appear completely within the **first 1024 bytes** of the file. Browsers prescan those initial bytes to determine encoding before building the DOM; placing lengthy comments or an Arabic `<title>` ahead of it risks parser restarts or garbled characters (`Mojibake`).',
            "`UTF-8` encodes Arabic (including diacritics), Latin scripts, mathematical notation, and emoji in a single universal encoding and is the mandatory standard for modern web documents.",
          ],
        },
        code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>أساسيات الترميز — أكاديمية سند</title>\n  </head>\n  <body>\n    <h1>مرحبًا بك في درس البيانات الوصفية</h1>\n    <p>يضمن ترميز UTF-8 ظهور النصوص العربية بوضوح داخل العنوان والصفحة.</p>\n  </body>\n</html>',
        expectedOutput: "عنوان التبويب: أساسيات الترميز — أكاديمية سند\n[يظهر]\nمرحبًا بك في درس البيانات الوصفية\nيضمن ترميز UTF-8 ظهور النصوص العربية بوضوح داخل العنوان والصفحة.",
      },
      {
        title: {
          ar: "العنوان والوصف ووسوم البحث والمشاركة (SEO & Open Graph)",
          en: "Title, description, SEO, and Open Graph social metadata",
        },
        body: {
          ar: "تصميم `<title>` و`description` و`canonical` ووسوم Open Graph لظهور احترافي.",
          en: "Crafting `<title>`, `description`, `canonical`, and Open Graph tags.",
        },
        paragraphs: {
          ar: [
            "يظهر `<title>` في ثلاثة مواضع حيوية: لسان تبويب المتصفح، وقائمة المفضلة (`Bookmarks`)، والعنوان الأزرق القابل للنقر في نتائج محركات البحث، كما يقرأه قارئ الشاشة فور تحميل الصفحة. اجعل لكل صفحة عنوانًا فريدًا موجزًا (نحو 50–60 حرفًا) يضع موضوع الصفحة أولًا ثم اسم الموقع.",
            'يقدّم `<meta name="description">` ملخصًا من سطرين (نحو 140–160 حرفًا) قد تعرضه محركات البحث أسفل العنوان. أما `<link rel="canonical">` فيحدّد الرابط الأصلي المعتمد للصفحة لمنع تشتت الفهرسة عند وجود معاملات رابط (`?utm_source=...`).',
            "عند مشاركة رابط الصفحة في واتساب أو إكس أو لينكدإن، تقرأ المنصات وسوم **Open Graph** (`og:title`، `og:description`، `og:image`، `og:type`) لبناء بطاقة معاينة غنية بالعنوان والصورة.",
          ],
          en: [
            "`<title>` appears in browser tabs, bookmarks, and clickable search-engine headings, and is the first thing screen readers announce on navigation. Keep every page's title unique and concise (~50–60 characters), leading with the specific topic followed by the site name.",
            '`<meta name="description">` provides a concise ~140–160 character summary often displayed as a search snippet. `<link rel="canonical">` declares the authoritative URL to prevent duplicate indexing when query parameters (`?utm_source=...`) are appended.',
            "When a URL is shared on messaging or social platforms, crawlers inspect **Open Graph** tags (`og:title`, `og:description`, `og:image`, `og:type`) to render rich preview cards.",
          ],
        },
        code: '<title>البيانات الوصفية في HTML | أكاديمية سند</title>\n<meta name="description" content="شرح جامعي شامل لعناصر head وUTF-8 وviewport وربط CSS وJavaScript في HTML5.">\n<link rel="canonical" href="https://sanad.academy/ar/courses/html/document-metadata">\n<meta property="og:title" content="البيانات الوصفية في HTML | أكاديمية سند">\n<meta property="og:description" content="أتقن بناء head احترافي متوافق مع محركات البحث والإتاحة.">\n<meta property="og:type" content="article">',
        expectedOutput: "عنوان التبويب ونتائج البحث: البيانات الوصفية في HTML | أكاديمية سند\nالوصف: شرح جامعي شامل لعناصر head وUTF-8 وviewport...\nعند المشاركة: أتقن بناء head احترافي متوافق مع محركات البحث والإتاحة.",
      },
      {
        title: {
          ar: "ضبط العرض المتجاوب (`viewport`) وإتاحة التكبير",
          en: "Responsive `viewport` configuration and zoom accessibility",
        },
        body: {
          ar: "كيف يتعامل الهاتف مع عرض الصفحة ولماذا يُمنع تعطيل التكبير.",
          en: "How mobile browsers scale pages and why disabling zoom breaks accessibility.",
        },
        paragraphs: {
          ar: [
            'بدون وسم `<meta name="viewport">` تفترض متصفحات الهواتف أن الصفحة مصممة لشاشة حاسوب (بعرض افتراضي ~980px) ثم تصغّرها بالكامل لتناسب شاشة الهاتف، فتبدو النصوص مجهرية وغير قابلة للقراءة.',
            "القيمة القياسية `width=device-width, initial-scale=1` تُطابق عرض إطار العرض مع عرض الجهاز المنطقي وتضبط مقياس التكبير الابتدائي عند `100%`، ما يمكّن استعلامات الوسائط (`CSS Media Queries`) من العمل بدقة.",
          ],
          en: [
            'Without `<meta name="viewport">`, mobile browsers assume a desktop layout (~980px wide) and zoom the entire page out to fit the screen, rendering text tiny and hard to tap.',
            "The standard value `width=device-width, initial-scale=1` matches the layout viewport to the device's CSS pixel width at 100% initial zoom, allowing responsive `CSS Media Queries` to work accurately.",
          ],
        },
        code: '<meta name="viewport" content="width=device-width, initial-scale=1">',
        expectedOutput: "على الجوال: عرض الصفحة = عرض الجهاز، والتكبير الابتدائي 1\n(لا تصغير قسري ولا منع للتكبير)",
        callout: {
          kind: "warning",
          title: {
            ar: "لا تكتب user-scalable=no أو maximum-scale=1",
            en: "Never set user-scalable=no or maximum-scale=1",
          },
          body: {
            ar: "منع المستخدم من التكبير بالإصبعين ينتهك معيار الإتاحة `WCAG 2.1 (Resize Text)` ويحرم ضعاف البصر من قراءة النصوص بوضوح. اعتمد فقط على `width=device-width, initial-scale=1`.",
            en: "Preventing pinch-to-zoom violates `WCAG 2.1 (Resize Text)` and locks out users with low vision. Stick strictly to `width=device-width, initial-scale=1`.",
          },
        },
      },
      {
        title: {
          ar: "ربط الموارد بـ`<link>` واستراتيجيات تحميل `<script>`",
          en: "Linking resources with `<link>` and `<script>` loading strategies",
        },
        body: {
          ar: "الفرق الهندسي بين defer وasync والسكربت التقليدي وتأثيرها على سرعة ظهور الصفحة.",
          en: "Engineering trade-offs among classic, defer, and async script loading.",
        },
        paragraphs: {
          ar: [
            'يربط العنصر الفارغ `<link>` المستند بموارد خارجية عبر سمة `rel` (العلاقة): `rel="stylesheet"` لأوراق أنماط CSS، و`rel="icon"` لأيقونة الموقع (`Favicon`)، و`rel="preconnect"` لإنشاء اتصال مبكر بخادم خطوط أو API قبل طلبه فعليًا.',
            'عندما يصادف محلّل HTML وسم `<script src="...">` تقليديًا داخل `<head>` بدون سمات، يتوقف **كليًا** عن بناء شجرة DOM حتى يُنزّل الملف ويُنفّذه (`Parser Blocking`)، مما يؤخّر ظهور الصفحة للمستخدم.',
            "الحل الحديث هو استخدام السمة المنطقية `defer`: ينزّل المتصفح السكربت بالتوازي أثناء تحليل HTML، ثم ينفّذه بالترتيب بعد اكتمال بناء شجرة DOM مباشرة وقبل حدث `DOMContentLoaded`. أما `async` فينفّذ السكربت فور انتهاء تنزيله دون ضمان الترتيب — وهو مناسب لسكربتات القياس المستقلة فقط.",
          ],
          en: [
            'The void `<link>` element connects external resources via its `rel` attribute: `rel="stylesheet"` for CSS, `rel="icon"` for favicons, and `rel="preconnect"` to warm up DNS/TLS connections early.',
            'When the HTML parser encounters a classic `<script src="...">` in `<head>` with no attributes, it **halts** DOM construction until the script downloads and executes (`Parser Blocking`), delaying first paint.',
            "The modern default for application scripts is `defer`: the browser downloads the script in parallel with HTML parsing and executes scripts in document order right after the DOM is parsed, before `DOMContentLoaded`. `async` executes as soon as downloaded without preserving order, fitting only independent analytics or widget scripts.",
          ],
        },
        code: '<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="stylesheet" href="/styles/main.css">\n<script src="/scripts/app.js" defer></script>',
        expectedOutput: "أيقونة تبويب من /favicon.ico، وتنسيق من /styles/main.css\nوapp.js يُحمَّل بالتوازي ويُنفَّذ بعد تحليل HTML (defer)",
        table: {
          title: {
            ar: "مقارنة استراتيجيات تحميل `<script>` في `<head>`",
            en: "Comparison of `<script>` loading strategies in `<head>`",
          },
          headers: {
            ar: [
              "الصيغة",
              "حجب تحليل HTML",
              "ترتيب التنفيذ",
              "الاستخدام الأمثل",
            ],
            en: [
              "Form",
              "Blocks HTML parsing?",
              "Execution order",
              "Best use case",
            ],
          },
          rows: [
            {
              cellsAr: [
                '`<script src="...">`',
                "نعم (أثناء التنزيل والتنفيذ)",
                "مضمون حسب الترتيب",
                "نادراً؛ يُفضَّل تجنّبه في `<head>`.",
              ],
              cellsEn: [
                '`<script src="...">`',
                "Yes (download & execution)",
                "Guaranteed document order",
                "Rare; avoid in `<head>`.",
              ],
            },
            {
              cellsAr: [
                '`<script src="..." defer>`',
                "لا (تنزيل متوازٍ)",
                "مضمون حسب الترتيب بعد اكتمال DOM",
                "الخيار الافتراضي لمعظم سكربتات التطبيق.",
              ],
              cellsEn: [
                '`<script src="..." defer>`',
                "No (parallel download)",
                "Guaranteed order after DOM is ready",
                "Default choice for most application scripts.",
              ],
            },
            {
              cellsAr: [
                '`<script src="..." async>`',
                "يوقف التحليل لحظة التنفيذ فقط",
                "غير مضمون (الأسرع تنزيلًا ينفّذ أولًا)",
                "السكربتات المستقلة تمامًا مثل الإحصائيات.",
              ],
              cellsEn: [
                '`<script src="..." async>`',
                "Pauses only during execution",
                "Not guaranteed (first downloaded runs first)",
                "Fully independent scripts such as analytics.",
              ],
            },
            {
              cellsAr: [
                '`<script type="module" src="...">`',
                "لا (يعمل كـ`defer` تلقائيًا)",
                "مضمون حسب الترتيب",
                "وحدات ES Modules الحديثة.",
              ],
              cellsEn: [
                '`<script type="module" src="...">`',
                "No (deferred by default)",
                "Guaranteed order",
                "Modern ES Modules.",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "التحكم في الخصوصية والأمن من `<head>`",
            en: "Controlling privacy and security from `<head>`",
          },
          body: {
            ar: 'تتيح سمة `<meta name="referrer" content="strict-origin-when-cross-origin">` تقليص بيانات الرابط المرسلة للمواقع الخارجية، بينما تُفضّل ضبط سياسات الأمن الكبرى مثل `Content-Security-Policy (CSP)` عبر ترويسات HTTP من الخادم بدل `<meta>` كلما أمكن لتشمل حماية إضافية مثل `frame-ancestors`.',
            en: '`<meta name="referrer" content="strict-origin-when-cross-origin">` minimizes URL leakage to third-party origins. Major security controls such as `Content-Security-Policy (CSP)` are best delivered via HTTP response headers so directives like `frame-ancestors` are enforced.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع عناصر مرئية مثل <h1> أو <p> داخل <head>",
          en: "Placing visible elements like <h1> or <p> inside <head>",
        },
        body: {
          ar: "يُغلق محلّل HTML5 عنصر `<head>` ضمنيًا بمجرد رؤية وسم غير مسموح به داخل `<head>` وينقل بقية الوسوم إلى `<body>`، مما قد يخرّب مكان وسوم `<meta>` و`<link>` التي تليه.",
          en: "The HTML5 parser implicitly closes `<head>` upon encountering a body-only element and moves subsequent tags into `<body>`, potentially breaking metadata tags placed below it.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "تجنب تكرار نفس <title> لجميع صفحات الموقع",
          en: "Avoid identical <title> values across every page",
        },
        body: {
          ar: "تكرار العنوان مثل «أكاديمية سند» في كل الصفحات يصعّب على المستخدم التمييز بين الألسنة المفتوحة ويُضعف إتاحة الوصول وترتيب محركات البحث.",
          en: "Using a generic title like 'Sanad Academy' on every route makes open browser tabs indistinguishable and hurts both accessibility and SEO.",
        },
      },
    ],
    exercise: {
      ar: "صمّم قسم `<head>` متكاملًا لصفحة مقرر برمجي يتضمن الترميز، و`viewport` المتاح، و`title` و`description` و`Open Graph`، وورقة أنماط وسكربت غير حاجب للتصيير.",
      en: "Design a production-ready `<head>` for a programming course page with UTF-8, accessible `viewport`, `title`, `description`, `Open Graph`, stylesheet, and a non-blocking script.",
    },
    exercises: [
      {
        title: {
          ar: "بناء `<head>` إنتاجي كامل لصفحة دورة",
          en: "Author a production-grade `<head>` for a course page",
        },
        prompt: {
          ar: "أنشئ مستند HTML5 لصفحة «دورة خوارزميات وهياكل البيانات» يحتوي على `<head>` احترافي يراعي الأداء ومحركات البحث وإتاحة الوصول.",
          en: "Create an HTML5 document for an 'Algorithms & Data Structures' course page with a production `<head>` optimizing performance, SEO, and accessibility.",
        },
        requirements: {
          ar: [
            'يضع `<meta charset="utf-8">` أول عنصر داخل `<head>`.',
            'يضيف `<meta name="viewport">` دون تعطيل التكبير.',
            'يضيف `<title>` فريدًا، و`<meta name="description">`، و`<link rel="canonical">`، ووسمي `og:title` و`og:description`.',
            "يربط ملف `styles.css` ويحمّل `analytics.js` بشكل مستقل (`async`) و`course.js` دون حجب وبترتيب مضمون (`defer`).",
          ],
          en: [
            'Place `<meta charset="utf-8">` as the very first element in `<head>`.',
            'Add `<meta name="viewport">` without disabling user zoom.',
            'Include a unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, and `og:title`/`og:description`.',
            "Link `styles.css`, load independent `analytics.js` with `async`, and load `course.js` with `defer`.",
          ],
        },
        hint: {
          ar: "استخدم `async` للسكربت المستقل (`analytics.js`) و`defer` لسكربت الصفحة الذي يحتاج شجرة DOM (`course.js`).",
          en: "Use `async` for the independent script (`analytics.js`) and `defer` for the application script that interacts with the DOM (`course.js`).",
        },
        solution: {
          language: "HTML",
          code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>الخوارزميات وهياكل البيانات | أكاديمية سند</title>\n    <meta name="description" content="مقرر جامعي عربي يشرح الخوارزميات وتعقيد الوقت والمكان وهياكل البيانات بأمثلة تطبيقية.">\n    <meta name="referrer" content="strict-origin-when-cross-origin">\n    <link rel="canonical" href="https://sanad.academy/ar/courses/algorithms">\n    <link rel="icon" href="/favicon.ico">\n    <link rel="stylesheet" href="/styles.css">\n    <meta property="og:title" content="الخوارزميات وهياكل البيانات | أكاديمية سند">\n    <meta property="og:description" content="تعلم الخوارزميات وهياكل البيانات من الأساسيات حتى التصميم المتقدم.">\n    <script src="/analytics.js" async></script>\n    <script src="/course.js" defer></script>\n  </head>\n  <body>\n    <main>\n      <h1>الخوارزميات وهياكل البيانات</h1>\n    </main>\n  </body>\n</html>',
          explanation: {
            ar: "يحقق هذا الترتيب فك ترميز فوريًا، وتجاوبًا سليمًا يحترم التكبير، وفهرسة دقيقة، وتحميلًا غير حاجب لسكربتات الصفحة.",
            en: "This ordering guarantees immediate UTF-8 decoding, zoom-friendly responsiveness, clean SEO metadata, and non-blocking script execution.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        'ضع `<meta charset="utf-8">` في بداية `<head>` ضمن أول 1024 بايت من الملف.',
        "اضبط `viewport` على `width=device-width, initial-scale=1` دون منع التكبير.",
        "امنح كل صفحة `<title>` فريدًا ووصفًا واضحًا ورابطًا أصليًا (`canonical`) ووسوم `Open Graph`.",
        'استخدم `defer` (أو `type="module"`) لتحميل سكربتات التطبيق دون إيقاف بناء DOM.',
      ],
      en: [
        'Place `<meta charset="utf-8">` at the start of `<head>` within the first 1024 bytes.',
        "Configure `viewport` as `width=device-width, initial-scale=1` and never disable zoom.",
        "Give every page a unique `<title>`, clear description, `canonical` URL, and `Open Graph` tags.",
        'Prefer `defer` (or `type="module"`) so application scripts do not block HTML parsing.',
      ],
    },
    glossary: [
      {
        term: "UTF-8",
        definition: {
          ar: "ترميز محارف قياسي متعدد البايتات يدعم جميع لغات العالم بما فيها العربية والرموز التقنية.",
          en: "A variable-width Unicode character encoding supporting all world scripts, including Arabic and technical symbols.",
        },
      },
      {
        term: "Viewport",
        definition: {
          ar: "المنطقة المرئية من صفحة الويب داخل نافذة المتصفح، والتي تتحكم في قياس التخطيط على الهواتف والحواسيب.",
          en: "The visible area of a web page in the browser window that governs responsive layout width.",
        },
      },
      {
        term: "Parser Blocking",
        definition: {
          ar: "توقّف محلّل HTML مؤقتًا عن بناء شجرة DOM بانتظار تنزيل وتنفيذ سكربت تقليدي.",
          en: "The pause in HTML DOM construction while the browser downloads and executes a synchronous script.",
        },
      },
      {
        term: "Canonical URL",
        definition: {
          ar: "الرابط الرسمي المعتمد لصفحة ما لإخبار محركات البحث بتوحيد الفهرسة وتجنب التكرار.",
          en: 'The authoritative URL for a page declared via `<link rel="canonical">` to consolidate duplicate search indexing.',
        },
      },
    ],
    quiz: [
      {
        questionAr:
          'لماذا توصي مواصفة HTML بوضع `<meta charset="utf-8">` في بداية `<head>`؟',
        questionEn:
          'Why does the HTML specification require `<meta charset="utf-8">` near the start of `<head>`?',
        optionsAr: [
          "لأنه لا يعمل إلا قبل وسم `<!doctype html>`",
          "ليقع ضمن أول 1024 بايت فيفك المتصفح ترميز العنوان والنصوص دون إعادة تحليل أو تشويه",
          "لأنه يسرّع تنزيل الصور داخل `<body>`",
          "لأنه يمنع تشغيل ملفات JavaScript الخبيثة",
        ],
        optionsEn: [
          "Because it only works before `<!doctype html>`",
          "So it falls within the first 1024 bytes, allowing accurate decoding of the title and text without parser restarts",
          "Because it speeds up image decoding in `<body>`",
          "Because it blocks malicious JavaScript files",
        ],
        answer: 1,
        explanationAr:
          "يمسح المتصفح أول 1024 بايت لاكتشاف الترميز مبكرًا؛ وجوده في الأعلى يمنع عرض الحروف العربية مشوّهة داخل `<title>` وبقية الصفحة.",
        explanationEn:
          "Browsers prescan the first 1024 bytes to determine encoding; placing it first prevents garbled text in `<title>` and avoids re-parsing.",
      },
      {
        questionAr:
          'ما المشكلة في إضافة `user-scalable=no` داخل `<meta name="viewport">`؟',
        questionEn:
          'What is wrong with adding `user-scalable=no` to `<meta name="viewport">`?',
        optionsAr: [
          "تعطّل عمل أوراق أنماط CSS تمامًا",
          "تمنع تكبير الصفحة فتنتهك معايير الإتاحة وتضر بضعاف البصر",
          "تمنع محركات البحث من قراءة `<title>`",
          "تجعل الصفحة تعمل بوضع `Quirks Mode`",
        ],
        optionsEn: [
          "It disables CSS stylesheets entirely",
          "It blocks user zooming, violating WCAG accessibility guidelines and harming users with low vision",
          "It stops search engines from indexing `<title>`",
          "It switches the page into `Quirks Mode`",
        ],
        answer: 1,
        explanationAr:
          "تعطيل التكبير يضر بإتاحة الوصول (`WCAG 2.1`)؛ ولذلك يجب الاكتفاء بـ`width=device-width, initial-scale=1`.",
        explanationEn:
          "Disabling zoom violates `WCAG 2.1` accessibility standards; always use `width=device-width, initial-scale=1` alone.",
      },
      {
        questionAr:
          "أي سمة لوسم `<script>` تضمن تنزيلًا متوازيًا مع الحفاظ على ترتيب التنفيذ بعد اكتمال بناء DOM؟",
        questionEn:
          "Which `<script>` attribute downloads in parallel while preserving execution order after DOM parsing finishes?",
        optionsAr: ["`async`", "`defer`", "`preload`", "`novalidate`"],
        optionsEn: ["`async`", "`defer`", "`preload`", "`novalidate`"],
        answer: 1,
        explanationAr:
          "سمة `defer` لا تحجب تحليل HTML وتنفّذ السكربتات بترتيبها في المستند فور اكتمال شجرة DOM.",
        explanationEn:
          "`defer` downloads scripts without blocking parsing and runs them in document order once DOM construction completes.",
      },
      {
        questionAr: 'ما وظيفة `<link rel="canonical" href="...">`؟',
        questionEn: 'What is the role of `<link rel="canonical" href="...">`?',
        optionsAr: [
          "تحديد أيقونة التبويب في المتصفح",
          "ربط خط ويب خارجي بالصفحة",
          "إبلاغ محركات البحث بالرابط الرسمي المعتمد للصفحة لتجنب تكرار الفهرسة",
          "تحويل المستخدم تلقائيًا إلى صفحة أخرى",
        ],
        optionsEn: [
          "Set the browser tab favicon",
          "Load an external web font",
          "Inform search engines of the preferred authoritative URL to avoid duplicate indexing",
          "Automatically redirect the user to another URL",
        ],
        answer: 2,
        explanationAr:
          "يساعد الرابط الرسمي (`canonical`) محركات البحث على دمج إشارات الترتيب لرابط واحد حتى عند مشاركة الرابط بمعاملات تتبع مختلفة.",
        explanationEn:
          "A `canonical` link tells search engines which single URL is authoritative even when tracking parameters create URL variations.",
      },
    ],
  },
  {
    slug: "headings-paragraphs",
    title: {
      ar: "التسلسل الهرمي للعناوين والفقرات وبنية النص",
      en: "Heading hierarchy, paragraphs, and text structure",
    },
    description: {
      ar: "فهم المخطط التفصيلي للمستند (`Document Outline`) باستخدام `h1`–`h6`، ودور الفقرات والفواصل والاقتباسات، ومعالجة النصوص العربية المختلطة بالإنجليزية عبر `<bdi>`.",
      en: "Master document outlining with `h1`–`h6`, semantic paragraphs, breaks, and quotations, and handle mixed Arabic/English bidirectional text safely with `<bdi>`.",
    },
    duration: "75 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Headings_and_paragraphs",
    prerequisites: {
      ar: ["إتقان أساسيات الوسوم والتعشيش وسمات `lang` و`dir`."],
      en: [
        "Familiarity with basic HTML tags, nesting, and `lang`/`dir` attributes.",
      ],
    },
    objectives: {
      ar: [
        "تصميم هرم عناوين منطقي متسلسل (`h1` إلى `h6`) يدعم التنقل بقارئات الشاشة.",
        "التمييز الدلالي بين `<p>` و`<br>` و`<hr>` و`<pre>` و`<blockquote>`.",
        "فصل المستوى الدلالي للعنوان عن حجمه البصري (الذي يُضبط بـCSS).",
        'منع تداخل اتجاه النصوص المختلطة (عربي + إنجليزي/أرقام) باستخدام `<bdi>` و`dir="auto"`.',
      ],
      en: [
        "Design a logical, sequential heading outline (`h1`–`h6`) optimized for screen-reader navigation.",
        "Distinguish `<p>`, `<br>`, `<hr>`, `<pre>`, and `<blockquote>` semantically.",
        "Separate a heading's semantic rank from its visual size (controlled via CSS).",
        'Prevent bidirectional text scrambling in mixed Arabic/English strings with `<bdi>` and `dir="auto"`.',
      ],
    },
    sections: [
      {
        title: {
          ar: "نظرية المخطط الهرمي للعناوين (`h1`–`h6`)",
          en: "Heading hierarchy and document outlining (`h1`–`h6`)",
        },
        body: {
          ar: "كيف تنظّم العناوين المستند مثل فهرس كتاب جامعي وتخدم قارئات الشاشة.",
          en: "How headings structure a page like a textbook table of contents for readers and assistive tools.",
        },
        paragraphs: {
          ar: [
            "توفر HTML ستة مستويات للعناوين من `<h1>` (الأعلى) إلى `<h6>` (الأدنى). فكّر فيها كفهرس كتاب جامعي: `<h1>` هو عنوان الفصل أو الصفحة، و`<h2>` هي الأقسام الرئيسية، و`<h3>` هي الفروع داخل كل قسم.",
            "تشير استطلاعات مستخدمي قارئات الشاشة (مثل استطلاع `WebAIM`) إلى أن الغالبية العظمى من المكفوفين يستكشفون الصفحة أولًا بالقفز بين العناوين عبر اختصارات لوحة المفاتيح. عندما يتخطى المطور المستويات (مثل الانتقال من `<h1>` إلى `<h4>` فقط لأن حجم خط `<h4>` أعجبه)، يصبح فهرس الصفحة مشوّشًا ويوحي بوجود أقسام مفقودة.",
            "القاعدة الذهبية: اختر مستوى العنوان بناءً على **رتبته المنطقية في البنية**، ثم اضبط حجمه ووزنه ولونه في CSS. كما يُوصى بوجود عنصر `<h1>` واحد رئيسي في كل صفحة لتوضيح الموضوع الأهم.",
          ],
          en: [
            "HTML provides six heading ranks from `<h1>` (highest) to `<h6>` (lowest). Think of them as a textbook table of contents: `<h1>` is the page or chapter title, `<h2>` introduces major sections, and `<h3>` introduces subsections inside an `<h2>`.",
            "Screen-reader surveys (such as `WebAIM`) consistently show that most screen-reader users orient themselves by jumping through headings. Skipping levels (such as jumping from `<h1>` directly to `<h4>` purely for visual font size) creates a broken outline that suggests missing sections.",
            "Golden rule: choose heading tags strictly by **structural rank**, and control visual typography in CSS. Use a single primary `<h1>` per page to anchor the main topic.",
          ],
        },
        code: "<article>\n  <h1>معمارية الشبكات الحديثة</h1>\n  <h2>1. نموذج الطبقات OSI</h2>\n  <h3>طبقة النقل (Transport Layer)</h3>\n  <h3>طبقة الشبكة (Network Layer)</h3>\n  <h2>2. بروتوكول HTTP</h2>\n</article>",
        expectedOutput: "[يظهر بتدرج هرمي]\nمعمارية الشبكات الحديثة\n1. نموذج الطبقات OSI\nطبقة النقل (Transport Layer) / طبقة الشبكة (Network Layer)\n2. بروتوكول HTTP",
      },
      {
        title: {
          ar: "الفقرات والفواصل والنص المُنسّق والاقتباسات",
          en: "Paragraphs, breaks, preformatted text, and quotations",
        },
        body: {
          ar: "متى تستخدم كل عنصر نصي ولماذا لا تُستخدم الفقرات الفارغة أو `<br>` للتباعد.",
          en: "When to use each block text element and why breaks must not be used for layout spacing.",
        },
        paragraphs: {
          ar: [
            "يمثّل عنصر `<p>` وحدة فكرية متكاملة (فقرة). تقع `<p>` ضمن نماذج المحتوى التي لا تقبل عناصر كتلية أخرى بداخلها — فوضع `<div>` أو `<ul>` داخل `<p>` غير صالح ويُجبر المتصفح على إغلاق `<p>` تلقائيًا قبل العنصر الكتلي!",
            "يُستخدم `<br>` فقط عندما يكون كسر السطر جزءًا من **معنى النص نفسه** مثل أبيات الشعر أو العناوين البريدية، وليس لخلق فراغ بين الفقرات (استخدم `margin` في CSS لذلك). أما `<hr>` فيدل دلاليًا على **انتقال موضوعي** (`Thematic Break`) بين فكرتين، وليس مجرد خط زخرفي.",
            "لعرض نص يحتفظ بمسافاته وأسطره حرفيًا (مثل مخرجات طرفية أو رسوم ASCII) نستخدم `<pre>`، وللاقتباسات الطويلة نستخدم `<blockquote>` مع سمة `cite` الاختيارية، بينما يُستخدم `<q>` للاقتباس القصير داخل السطر.",
          ],
          en: [
            "`<p>` represents a cohesive unit of thought. By HTML's content model, `<p>` only accepts phrasing (inline) content—placing a `<div>` or `<ul>` inside `<p>` is invalid and forces the parser to auto-close `<p>` immediately!",
            "Use `<br>` strictly when line breaks are part of the **meaning** (poetry lines or postal addresses), never to push layout elements apart (use CSS `margin`). Similarly, `<hr>` signals a **thematic break** between topics, not a purely decorative divider.",
            "Use `<pre>` when literal whitespace and line breaks matter (such as terminal output or ASCII diagrams), `<blockquote>` (optionally with `cite`) for multi-line quotations, and `<q>` for short inline quotes.",
          ],
        },
        code: '<p>تُعدّ جودة البنية أساس سهولة الصيانة في تطبيقات الويب.</p>\n\n<address>\n  أكاديمية سند<br>\n  قسم هندسة البرمجيات<br>\n  صنعاء — اليمن\n</address>\n\n<hr>\n\n<blockquote cite="https://html.spec.whatwg.org/">\n  <p>استخدم العناصر وفق معناها الدلالي لا وفق مظهرها الافتراضي.</p>\n</blockquote>',
        expectedOutput: "تُعدّ جودة البنية أساس سهولة الصيانة في تطبيقات الويب.\nأكاديمية سند / قسم هندسة البرمجيات / صنعاء — اليمن\n——— (خط فاصل)\nاقتباس مميز: استخدم العناصر وفق معناها الدلالي لا وفق مظهرها الافتراضي.",
        table: {
          title: {
            ar: "الفرق الدلالي بين العناصر النصية البنيوية",
            en: "Semantic comparison of structural text elements",
          },
          headers: {
            ar: ["العنصر", "الدلالة", "خطأ شائع يجب تجنبه"],
            en: ["Element", "Semantic meaning", "Pitfall to avoid"],
          },
          rows: [
            {
              cellsAr: [
                "`<p>`",
                "فقرة نصية مستقلة.",
                "وضع فقرات فارغة `<p></p>` لزيادة المسافة العمودية.",
              ],
              cellsEn: [
                "`<p>`",
                "Standalone paragraph of text.",
                "Inserting empty `<p></p>` tags for vertical spacing.",
              ],
            },
            {
              cellsAr: [
                "`<br>`",
                "كسر سطر ذو معنى (شعر/عنوان بريدي).",
                "تكديس `<br><br><br>` بدل الفقرات و`margin`.",
              ],
              cellsEn: [
                "`<br>`",
                "Meaningful line break (poetry/address).",
                "Stacking `<br><br><br>` instead of paragraphs and CSS `margin`.",
              ],
            },
            {
              cellsAr: [
                "`<hr>`",
                "فاصل موضوعي بين فكرتين أو مشهدين.",
                "استخدامه لمجرد رسم خط بصري دون انتقال موضوعي.",
              ],
              cellsEn: [
                "`<hr>`",
                "Thematic transition between topics.",
                "Using it purely for decorative borders (use CSS `border`).",
              ],
            },
            {
              cellsAr: [
                "`<pre>`",
                "نص مُنسّق مسبقًا يحافظ على المسافات والأسطر.",
                "استخدامه للنصوص العادية فيكسر التفاف الأسطر على الهواتف.",
              ],
              cellsEn: [
                "`<pre>`",
                "Preformatted text preserving spaces and newlines.",
                "Using it for prose, causing horizontal overflow on mobile.",
              ],
            },
            {
              cellsAr: [
                "`<blockquote>`",
                "اقتباس كتلي من مصدر آخر.",
                "استخدامه لإزاحة النص بصريًا إلى الداخل فقط.",
              ],
              cellsEn: [
                "`<blockquote>`",
                "Block quotation from another source.",
                "Using it merely to indent text visually.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: 'النصوص ثنائية الاتجاه في العربية (`<bdi>` و`dir="auto"`)',
          en: 'Bidirectional text in Arabic pages (`<bdi>` and `dir="auto"`)',
        },
        body: {
          ar: "كيف تمنع خوارزمية Unicode BiDi من قلب أسماء المستخدمين أو الأرقام داخل الجمل العربية.",
          en: "Preventing the Unicode BiDi algorithm from scrambling mixed LTR tokens inside Arabic sentences.",
        },
        paragraphs: {
          ar: [
            "في التطبيقات العربية، كثيرًا ما تظهر سلاسل نصية غير متوقعة الاتجاه مثل أسماء المستخدمين الإنجليزية أو أسماء الملفات أو أرقام الإصدارات بجانب علامات الترقيم والأرقام. بدون عزل اتجاهي، قد تعيد خوارزمية `Unicode Bidirectional Algorithm` ترتيب الأرقام والنقطتين بشكل خاطئ.",
            'يحل عنصر **`<bdi>`** (`Bidirectional Isolate`) هذه المشكلة بعزل النص بداخله اتجاهيًا عن محيطه حتى لا يؤثر في ترتيب النصوص المجاورة. كما تتيح سمة `dir="auto"` للمتصفح استنتاج الاتجاه تلقائيًا من أول حرف قوي الاتجاه داخل الفقرة — وهو أمر ضروري عند عرض تعليقات المستخدمين متعددة اللغات.',
          ],
          en: [
            "In Arabic interfaces, dynamically inserted strings—such as English usernames, file paths, or version numbers adjacent to punctuation and digits—can be misordered by the `Unicode Bidirectional Algorithm`.",
            'The **`<bdi>`** (`Bidirectional Isolate`) element isolates its inner text from surrounding directionality so punctuation and numbers stay in logical order. Similarly, `dir="auto"` lets the browser infer base direction from the first strongly directional character—essential for multilingual user-generated comments.',
          ],
        },
        code: '<ul>\n  <li>المستخدم <bdi>osama_dev</bdi>: 95 نقطة</li>\n  <li>المستخدم <bdi>سارة</bdi>: 98 نقطة</li>\n</ul>\n<p dir="auto">Mixed comment starting in English stays LTR cleanly.</p>',
        expectedOutput: "• المستخدم osama_dev: 95 نقطة\n• المستخدم سارة: 98 نقطة\nMixed comment starting in English stays LTR cleanly.",
        codeExplanation: {
          ar: "بدون `<bdi>` حول `osama_dev`، قد تقفز الأرقام `95` والنقطتان إلى الجانب الخاطئ من الاسم الإنجليزي داخل الجملة العربية.",
          en: "Without `<bdi>` around `osama_dev`, the colon and `95` can visually jump to the wrong side of the Latin username inside an RTL sentence.",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تخطي مستويات العناوين لأغراض جمالية",
          en: "Skipping heading levels for visual styling",
        },
        body: {
          ar: "الانتقال من `<h1>` مباشرة إلى `<h4>` لمجرد تصغير الخط يضر ببنية الصفحة وإتاحة الوصول. استخدم `<h2>` مع فئة CSS مناسبة للحجم المطلوب.",
          en: "Jumping from `<h1>` to `<h4>` simply to get smaller text breaks document outlines and assistive navigation. Use `<h2>` and style its size with CSS.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وضع عناصر كتلية داخل <p>",
          en: "Nesting block elements inside <p>",
        },
        body: {
          ar: "لا تضع `<ul>` أو `<table>` أو `<div>` داخل `<p>`؛ لأن محلّل HTML يغلق `<p>` تلقائيًا قبل العنصر الكتلي ويترك `</p>` يتيمًا.",
          en: "Never place `<ul>`, `<table>`, or `<div>` inside `<p>`; the HTML parser auto-closes `<p>` before the block element and leaves a stray closing tag.",
        },
      },
    ],
    exercise: {
      ar: "حوّل نصًا أكاديميًا عن «تاريخ الحوسبة» إلى بنية دلالية متكاملة بعناوين هرمية متسلسلة وفقرات واقتباس ومخرجات بـ`<bdi>`.",
      en: "Structure an academic excerpt on 'History of Computing' using sequential headings, paragraphs, a blockquote, and `<bdi>`.",
    },
    exercises: [
      {
        title: {
          ar: "هيكلة مقال أكاديمي بهرم عناوين سليم ونصوص ثنائية الاتجاه",
          en: "Structure an academic article with a valid heading outline and BiDi isolation",
        },
        prompt: {
          ar: "اكتب بنية مقال بعنوان رئيسي وقسمين رئيسيين وقسمين فرعيين، يتضمن اقتباسًا وملاحظة تعرض اسم متعلم إنجليزي مع درجته الرقمية دون تداخل اتجاهي.",
          en: "Author an article with one main title, two top-level sections, two subsections, a blockquote, and a score line isolating an English username inside Arabic text.",
        },
        requirements: {
          ar: [
            "عنصر `<h1>` واحد، وعنصران `<h2>`، وعنصران `<h3>` دون أي تخطٍ للمستويات.",
            "فقرات `<p>` صالحة بدون عناصر كتلية متداخلة داخلها.",
            "اقتباس `<blockquote>` وفصل موضوعي `<hr>`.",
            "استخدام `<bdi>` لعزل اسم المستخدم الإنجليزي بجانب الرقم.",
          ],
          en: [
            "One `<h1>`, two `<h2>`, and two `<h3>` elements with no skipped levels.",
            "Valid `<p>` elements with no nested block children.",
            "A `<blockquote>` and a thematic `<hr>`.",
            "`<bdi>` isolating an English username next to a numeric score.",
          ],
        },
        hint: {
          ar: "تأكد أن كل `<h3>` يأتي تحت `<h2>` مناسب، وأن `<bdi>` يحيط بالاسم فقط قبل النقطتين والرقم.",
          en: "Verify every `<h3>` lives under an `<h2>`, and wrap only the username inside `<bdi>` before the colon and number.",
        },
        solution: {
          language: "HTML",
          code: "<article>\n  <h1>تطور لغات البرمجة</h1>\n  <p>مرت لغات البرمجة بمراحل متعددة لتقريب التعبير البرمجي من التفكير البشري.</p>\n\n  <h2>الجيل الأول والثاني</h2>\n  <h3>لغة الآلة</h3>\n  <p>تعتمد مباشرة على التمثيل الثنائي لتعليمات المعالج.</p>\n  <h3>لغة التجميع (Assembly)</h3>\n  <p>تستبدل الشيفرات الثنائية باختصارات رمزية أسهل للقراءة.</p>\n\n  <hr>\n\n  <h2>اللغات عالية المستوى</h2>\n  <blockquote>\n    <p>تُكتب البرامج ليقرأها البشر أولًا، وتُنفَّذ على الآلة ثانيًا.</p>\n  </blockquote>\n  <p>أعلى نتيجة في المختبر: <bdi>ali_coder</bdi>: 100 نقطة.</p>\n</article>",
          explanation: {
            ar: "التسلسل الهرمي `h1 -> h2 -> h3` نظيف ومتوقع لقارئات الشاشة، و`<bdi>` يحفظ موضع النقطتين والرقم `100` داخل الجملة العربية.",
            en: "The `h1 -> h2 -> h3` hierarchy creates a clean assistive outline, and `<bdi>` keeps the colon and `100` properly ordered in RTL prose.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "اختر `h1`–`h6` وفق الترتيب الهرمي للمعنى لا وفق الحجم البصري.",
        "عنصر `<p>` للفقرات الفكرية فقط، ولا يقبل عناصر كتلية داخله.",
        "استخدم `<br>` لكسر السطر ذي المعنى فقط و`<hr>` للانتقال الموضوعي فقط.",
        'استخدم `<bdi>` و`dir="auto"` لحماية النصوص العربية المختلطة بمصطلحات إنجليزية وأرقام.',
      ],
      en: [
        "Choose `h1`–`h6` by logical outline rank, never by default visual size.",
        "`<p>` is for prose paragraphs and cannot contain block elements.",
        "Reserve `<br>` for meaningful line breaks and `<hr>` for thematic shifts.",
        'Use `<bdi>` and `dir="auto"` to prevent bidirectional text scrambling in Arabic UIs.',
      ],
    },
    glossary: [
      {
        term: "Document Outline",
        definition: {
          ar: "الهيكل الهرمي للأقسام والعناوين داخل الصفحة الذي يكشف تنظيم المحتوى للقراء والتقنيات المساعدة.",
          en: "The hierarchical structure of headings and sections exposing a page's organization to readers and assistive tech.",
        },
      },
      {
        term: "Phrasing Content",
        definition: {
          ar: "فئة العناصر النصية السطرية المسموح بوجودها داخل الفقرات مثل `<span>` و`<em>` و`<a>`.",
          en: "Inline text-level elements permitted inside paragraphs, such as `<span>`, `<em>`, and `<a>`.",
        },
      },
      {
        term: "BiDi (Bidirectional Text)",
        definition: {
          ar: "النصوص التي تجمع بين لغات من اليمين لليسار كالعربية ولغات من اليسار لليمين كالإنجليزية داخل نفس السطر.",
          en: "Text combining right-to-left scripts such as Arabic with left-to-right scripts such as English in the same flow.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "ما الخطأ المنهجي في استخدام `<h4>` مباشرة بعد `<h1>` لأن خطه أصغر؟",
        questionEn:
          "What is the structural flaw in jumping straight from `<h1>` to `<h4>` for a smaller font?",
        optionsAr: [
          "المتصفح لا يعرض `<h4>` إلا إذا وُجد `<h3>` قبله",
          "يكسر التسلسل الهرمي للمستند ويربك التنقل بقارئات الشاشة",
          "يمنع تطبيق CSS على العنوان",
          "يزيد وقت تحميل الصفحة بشكل كبير",
        ],
        optionsEn: [
          "Browsers refuse to render `<h4>` without a preceding `<h3>`",
          "It breaks the document outline and confuses screen-reader navigation",
          "It prevents CSS styling on the heading",
          "It significantly increases page download time",
        ],
        answer: 1,
        explanationAr:
          "قارئات الشاشة تعتمد على مستويات العناوين لبناء خريطة الصفحة؛ تخطي المستويات يوهم المستخدم بغياب أقسام، بينما الحجم مسؤولية CSS.",
        explanationEn:
          "Screen readers rely on sequential heading ranks to map pages; skipping levels misleads users, whereas visual size belongs in CSS.",
      },
      {
        questionAr:
          "ماذا يفعل محلّل HTML5 عند وضع `<ul><li>عنصر</li></ul>` داخل `<p>...</p>`؟",
        questionEn:
          "What does the HTML5 parser do when `<ul><li>Item</li></ul>` is placed inside `<p>...</p>`?",
        optionsAr: [
          "يعرض القائمة داخل الفقرة كجزء منها",
          "يُغلق `<p>` تلقائيًا قبل `<ul>` لأن `<p>` لا يقبل عناصر كتلية",
          "يحذف القائمة بالكامل من الصفحة",
          "يحوّل `<ul>` إلى `<span>`",
        ],
        optionsEn: [
          "Renders the list nested inside the paragraph",
          "Automatically closes `<p>` before `<ul>` because `<p>` cannot contain block elements",
          "Deletes the list from the page",
          "Converts `<ul>` into a `<span>`",
        ],
        answer: 1,
        explanationAr:
          "نموذج محتوى `<p>` يسمح بـ`Phrasing Content` فقط؛ أي عنصر كتلي مثل `<ul>` أو `<div>` يُنهي الفقرة ضمنيًا في شجرة DOM.",
        explanationEn:
          "`<p>` only permits phrasing content; encountering a block element like `<ul>` or `<div>` implicitly closes the paragraph in the DOM.",
      },
      {
        questionAr: "ما الاستخدام الصحيح لعنصر `<bdi>` في الواجهات العربية؟",
        questionEn: "What is the correct use of `<bdi>` in Arabic interfaces?",
        optionsAr: [
          "تغميق النص بصريًا مثل `<b>`",
          "عزل نص غير معروف الاتجاه (كاسم مستخدم إنجليزي) عن محيطه لمنع تشوّه ترتيب الأرقام والترقيم",
          "ترجمة النص تلقائيًا إلى الإنجليزية",
          "إضافة مسافة بادئة قبل الفقرة",
        ],
        optionsEn: [
          "Making text visually bold like `<b>`",
          "Isolating text of unknown direction (like an English username) so surrounding digits and punctuation stay ordered",
          "Automatically translating text into English",
          "Adding indentation before a paragraph",
        ],
        answer: 1,
        explanationAr:
          "يعزل `<bdi>` اتجاه النص بداخله عن خوارزمية BiDi المحيطة، فيمنع قفز الأرقام وعلامات الترقيم في الجمل العربية المختلطة.",
        explanationEn:
          "`<bdi>` isolates its inner string from surrounding BiDi reordering, keeping adjacent numbers and punctuation properly placed.",
      },
      {
        questionAr:
          "أيّ الحالات التالية تمثّل استخدامًا دلاليًا صحيحًا لوسم `<br>`؟",
        questionEn:
          "Which of the following is a semantically valid use of `<br>`?",
        optionsAr: [
          "ترك مسافة 40px بين بطاقتين",
          "الفصل بين فقرتين طويلتين في مقال",
          "فصل أسطر بيت شعر أو عنوان بريدي",
          "إنشاء قائمة عناصر عمودية",
        ],
        optionsEn: [
          "Adding 40px of space between two cards",
          "Separating two long article paragraphs",
          "Separating lines of a poem or a postal address",
          "Creating a vertical list of items",
        ],
        answer: 2,
        explanationAr:
          "يُحصر `<br>` في كسر السطر الذي يُعد جزءًا من معنى النص نفسه (الشعر والعناوين البريدية)، بينما التباعد والفقرات والقوائم لها عناصرها وCSS الخاص بها.",
        explanationEn:
          "`<br>` is reserved for line breaks inherent to the text itself (poetry and postal addresses); spacing, paragraphs, and lists have dedicated markup and CSS.",
      },
    ],
  },
];
