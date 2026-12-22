import type {
  GlossaryTerm,
  LessonCallout,
  LessonExercise,
  LessonQuizQuestion,
  LessonSection,
  LessonTable,
  PlaygroundMode,
} from "@/data/course-types";

export type CourseLesson = {
  slug: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  duration: string;
  source: string;
  prerequisitesAr?: string[];
  prerequisitesEn?: string[];
  objectivesAr?: string[];
  objectivesEn?: string[];
  explanationAr: string[];
  explanationEn: string[];
  sections?: LessonSection[];
  tables?: LessonTable[];
  pitfalls?: LessonCallout[];
  exercises?: LessonExercise[];
  takeawaysAr?: string[];
  takeawaysEn?: string[];
  glossary?: GlossaryTerm[];
  playgroundMode?: PlaygroundMode;
  code: string;
  quiz: LessonQuizQuestion[];
};

export type Course = {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  levelAr: string;
  levelEn: string;
  playgroundMode?: PlaygroundMode;
  languageLabel?: string;
  roadmapAr: string[];
  roadmapEn: string[];
  lessons: CourseLesson[];
};

export const courseCatalog: Course[] = [
  {
    slug: "css",
    code: "CSS",
    playgroundMode: "html",
    languageLabel: "HTML / CSS",
    titleAr: "تعلم CSS",
    titleEn: "Learn CSS",
    descriptionAr:
      "أتقن تنسيق الصفحات والتخطيط والاستجابة من الأساسيات إلى الأنماط المتقدمة.",
    descriptionEn:
      "Master styling, layout, and responsive design from fundamentals to advanced patterns.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "أساسيات CSS",
      "المحددات والمجموعات",
      "الصندوق والتخطيط",
      "Flexbox وGrid",
      "الاستجابة والتجربة",
    ],
    roadmapEn: [
      "CSS fundamentals",
      "Selectors",
      "Box model and layout",
      "Flexbox and Grid",
      "Responsive design",
    ],
    lessons: [
      {
        slug: "css-fundamentals",
        titleAr: "أساسيات CSS",
        titleEn: "CSS fundamentals",
        summaryAr: "ربط CSS وفهم القواعد والمحددات.",
        summaryEn: "Link CSS and understand rules and selectors.",
        duration: "20 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS",
        explanationAr: [
          "تصف CSS قواعد يتم فيها ربط `selector` بعناصر HTML و`property` بقيمة معينة.",
          "تعمل قاعدة CSS كسطر كامل يتكون من المحدد ثم كتلة declarations تحوي اسم الخاصية وقيمتها.",
          "أكثر طريقتين شيوعًا هي ورقة الأنماط الخارجية عبر `link`، و`style` داخل المستند.",
          "تبدأ الأنماط الخارجية بملف `.css` منفصل ويستحسن استخدامه مع المشاريع الكبيرة لإعادة الاستخدام.",
          "تُطبّق القيم وفق الـcascade والـspecificity والإرث؛ لذلك يجب اختبار ترتيب القواعد عند التعارض.",
        ],
        explanationEn: [
          "CSS matches HTML elements with `selectors` and assigns values to presentation `properties`.",
          "A rule consists of a selector followed by a declaration block containing properties and values.",
          "The common methods are an external stylesheet with `link` and embedded styles with `style`.",
          "External `.css` files improve reuse and maintainability for larger projects.",
          "Conflicting declarations are resolved through the cascade, specificity, inheritance, and source order.",
        ],
        code: "<style>\n  h1 { color: #2563eb; }\n  p { line-height: 1.8; }\n</style>\n<h1>أكاديمية سند</h1>\n<p>تعلم البرمجة خطوة بخطوة.</p>",
        quiz: [
          {
            questionAr: "ما وسيلة الربط الخارجية لـCSS؟",
            questionEn: "Which element loads external CSS?",
            optionsAr: ["style", "link", "script"],
            optionsEn: ["style", "link", "script"],
            answer: 1,
          },
        ],
      },
      {
        slug: "selectors",
        titleAr: "المحددات",
        titleEn: "Selectors",
        summaryAr: "دليل شامل لمحددات CSS وأنواعها وترتيب استخدامها وأمثلتها.",
        summaryEn:
          "A complete guide to CSS selector types, syntax, and practical examples.",
        duration: "35 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors",
        tables: [
          {
            title: {
              ar: "أنواع محددات CSS الأساسية",
              en: "Types of core CSS selectors",
            },
            headers: {
              ar: ["النوع", "الصيغة", "الاستخدام"],
              en: ["Type", "Syntax", "Usage"],
            },
            rows: [
              {
                cellsAr: [
                  "محدد العنصر",
                  "`p`",
                  "يستهدف كل عناصر العنصر المحدد.",
                ],
                cellsEn: [
                  "Element selector",
                  "`p`",
                  "Targets all elements of the given type.",
                ],
              },
              {
                cellsAr: [
                  "محدد الفئة",
                  "`.card`",
                  "يستهدف العناصر التي لها `class` بنفس الاسم.",
                ],
                cellsEn: [
                  "Class selector",
                  "`.card`",
                  "Targets elements sharing a `class` name.",
                ],
              },
              {
                cellsAr: [
                  "محدد المعرف",
                  "`#title`",
                  "يستهدف العنصر الذي له `id` فريد.",
                ],
                cellsEn: [
                  "ID selector",
                  "`#title`",
                  "Targets one uniquely identified element.",
                ],
              },
              {
                cellsAr: [
                  "محدد السمات",
                  '`[type="email"]`',
                  "يستهدف العناصر بناءً على السمات والقيم.",
                ],
                cellsEn: [
                  "Attribute selector",
                  '`[type="email"]`',
                  "Targets elements based on attributes and values.",
                ],
              },
            ],
          },
        ],
        explanationAr: [
          "محدد CSS يربط قاعدة النمط بعنصر أو مجموعة عناصر في DOM؛ وصيغة القاعدة هي `selector { property: value; }`.",
          "محدد العنصر `p` يطابق كل فقرات الصفحة، بينما يطابق `*` كل العناصر. تجنب المحدد العام العريض في قواعد لا تحتاجه.",
          'محدد الفئة يبدأ بنقطة: `.card` يطابق كل العناصر التي تحتوي `class="card"`. ويمكن أن يملك العنصر عدة فئات مفصولة بمسافات.',
          'محدد المعرف يبدأ بعلامة `#`: `#title` يطابق العنصر صاحب `id="title"`. يجب أن يكون المعرف فريدًا داخل المستند.',
          'محدد السمات يربط CSS بقيمة attribute: `[type="email"]` يطابق حقول البريد، و`[href^="https"]` يطابق روابط HTTPS.',
          "تربط Combinators العناصر ببنية DOM: المسافة للنسل، و`>` للأبناء المباشرين، و`+` للأخ المجاور، و`~` للأخوة التالية.",
          "Pseudo-classes تصف الحالات مثل `:hover` و`:focus` و`:checked` و`:disabled`؛ Pseudo-elements تصف أجزاء مولدة مثل `::before` و`::selection`.",
          "يمكن تجميع محددات متعددة بفاصلة لتطبيق نفس declarations عليها جميعًا، مثل `h1, h2, h3 { line-height: 1.2; }`.",
          "تؤثر Specificity في التحديد النهائي: المعرف أقوى من الفئة والمُحدد العام، ثم يأتي ترتيب المصدر والـcascade.",
          "أفضِل الفئات الدلالية القابلة لإعادة الاستخدام عند بناء الأنظمة، واحجز المعرفات للربط الفريد والـanchors والـJavaScript.",
        ],
        explanationEn: [
          "A CSS selector connects declarations to DOM elements using `selector { property: value; }`.",
          "A type selector matches element names. `p` matches paragraphs while `*` matches every element.",
          'Class selectors begin with a dot: `.card` matches elements with `class="card"`; one element can have several classes.',
          "ID selectors begin with `#`: `#title` matches the element whose ID is title. IDs should be unique.",
          'Attribute selectors match presence or values, including prefixes and suffixes such as `[href^="https"]`.',
          "Combinators express DOM relationships: descendant, direct child `>`, adjacent sibling `+`, and general sibling `~`.",
          "Pseudo-classes represent states; pseudo-elements represent generated or special parts such as `::before`.",
          "A selector list applies declarations to several targets: `h1, h2, h3 { line-height: 1.2; }`.",
          "Specificity determines conflicts: IDs outrank classes and element selectors, followed by source order and the cascade.",
          "Prefer reusable semantic classes and reserve IDs for unique relationships, anchors, and JavaScript.",
        ],
        code: '<style>\n  p { color: #334155; }\n  .card { border: 1px solid #dbe3ef; padding: 16px; }\n  #title { color: #2563eb; }\n  [type="email"] { direction: ltr; }\n  nav > a:hover { color: #1d4ed8; }\n</style>\n<p>فقرة عادية</p>\n<h2 id="title" class="card">بطاقتي</h2>\n<input type="email" placeholder="name@example.com">',
        quiz: [
          {
            questionAr: "ما المحدد الذي يستهدف class؟",
            questionEn: "Which selector targets a class?",
            optionsAr: ["#card", ".card", "card"],
            optionsEn: ["#card", ".card", "card"],
            answer: 1,
          },
        ],
      },
      {
        slug: "box-model",
        titleAr: "نموذج الصندوق",
        titleEn: "Box model",
        summaryAr: "فهم المحتوى والحشو والحدود والهامش.",
        summaryEn: "Understand content, padding, border, and margin.",
        duration: "24 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model",
        explanationAr: [
          "يمثل كل عنصر صندوقًا يتكون من `content` و`padding` و`border` و`margin`.",
          "تحسب خاصية `width` و`height` مع `box-sizing`، والنموذج الافتراضي لا يشمل الحشو والحدود.",
          "`padding` يضيف مسافة داخل الحدود، بينما يضيف `margin` مسافة خارجية تفصل العنصر عن غيره.",
          "تستخدم `border` لرسم حد الصندوق، ويضبط `border-radius` انحناء الزوايا.",
          "تستخدم `box-sizing: border-box` لإبقاء العرض الكلي مشتملًا الحشو والحدود ويُسهّل التخطيط.",
        ],
        explanationEn: [
          "Every element is a box containing `content`, `padding`, `border`, and `margin`.",
          "`width` and `height` interact with `box-sizing`; the default content-box excludes padding and border.",
          "`padding` adds inner space; `margin` adds outer space between elements.",
          "`border` draws a box boundary, and `border-radius` rounds its corners.",
          "`box-sizing: border-box` includes padding and border in the declared width and simplifies layouts.",
        ],
        code: '<style>\n  .box { box-sizing: border-box; width: 240px; padding: 16px; border: 2px solid #2563eb; margin: 16px; }\n</style>\n<div class="box">محتوى الصندوق</div>',
        quiz: [
          {
            questionAr: "أي خاصية تضيف مسافة داخل الصندوق؟",
            questionEn: "Which property adds inner space?",
            optionsAr: ["margin", "padding", "border"],
            optionsEn: ["margin", "padding", "border"],
            answer: 1,
          },
        ],
      },
      {
        slug: "flexbox-grid",
        titleAr: "Flexbox وGrid",
        titleEn: "Flexbox and Grid",
        summaryAr: "إنشاء تخطيطات مرنة ومتجاوبة.",
        summaryEn: "Create flexible and responsive layouts.",
        duration: "30 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout",
        explanationAr: [
          "Flexbox يناسب صفًا أو عمودًا أحادي المحور.",
          "يعين المحور على `flex-direction` ويترتب المحتوى وفقه، ويمكن محاذاته عبر `justify-content` و`align-items`.",
          "Grid يناسب التخطيطات ثنائية الأبعاد ويعرّف الأعمدة والصفوف بصريح.",
          "يمكن إنشاء أعمدة متساوية بـ`repeat` و`fr` مع `gap` للفواصل.",
          "يبدأ المتجاوب بالعرض الطبيعي و`minmax` و`@media` لتعديل التخطيط حسب مساحات الشاشة.",
        ],
        explanationEn: [
          "Flexbox suits one-dimensional rows or columns.",
          "`flex-direction` sets the main axis; `justify-content` and `align-items` control alignment.",
          "Grid suits two-dimensional layouts and explicitly defines rows and columns.",
          "Use `repeat` and `fr` with `gap` for balanced column tracks.",
          "Responsive layouts begin with natural sizing, `minmax`, and `@media` at meaningful breakpoints.",
        ],
        code: '<style>\n  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }\n  .card { background: #eef4ff; padding: 20px; }\n</style>\n<div class="grid"><div class="card">أول</div><div class="card">ثاني</div></div>',
        quiz: [
          {
            questionAr: "أي خاصية تفعّل Flexbox؟",
            questionEn: "Which property enables Flexbox?",
            optionsAr: ["display: flex", "position: flex", "layout: flex"],
            optionsEn: ["display: flex", "position: flex", "layout: flex"],
            answer: 0,
          },
        ],
      },
      {
        slug: "getting-started-css",
        titleAr: "البدء العملي بـCSS",
        titleEn: "Getting started with CSS",
        summaryAr:
          "تطبيق أول ورقة أنماط على مستند HTML حقيقي وفهم Cascade الأساسي.",
        summaryEn: "Apply a first stylesheet and understand the cascade.",
        duration: "22 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started",
        explanationAr: [
          "تربط ورقة الأنماط الخارجية بعنصر `link` داخل `head`، ثم تطبق قاعدة على العنصر أو الفئة.",
          "تتكون القاعدة من selector وقسم declarations، وكل declaration يتكون من `property: value` وينتهي بفاصلة منقوطة.",
          "يفضل استخدام ملف مستقل لإعادة الاستخدام والتنظيم والـCaching.",
          "تستطيع DevTools تعديل القواعد حيًا لفهم النتيجة قبل حفظها في الملف.",
        ],
        explanationEn: [
          "A stylesheet is linked with `link` inside `head`, then selectors apply rules to elements.",
          "A rule contains a selector and declarations of `property: value` pairs.",
          "External CSS improves reuse, organization, and caching.",
          "Browser DevTools let you inspect and edit live rules.",
        ],
        code: '<link rel="stylesheet" href="styles.css">\n\n/* styles.css */\nbody { font-family: system-ui; margin: 0; }\n.card { max-width: 40rem; padding: 1.5rem; }',
        quiz: [
          {
            questionAr: "أين يربط ملف CSS خارجيًا؟",
            questionEn: "Where is external CSS linked?",
            optionsAr: ["body", "head", "footer"],
            optionsEn: ["body", "head", "footer"],
            answer: 1,
          },
        ],
      },
      {
        slug: "attribute-selectors",
        titleAr: "محددات السمات",
        titleEn: "Attribute selectors",
        summaryAr: "استهداف العناصر حسب وجود السمات والقيم وأنماط النص.",
        summaryEn: "Target elements by attribute presence, value, and pattern.",
        duration: "20 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Attribute_selectors",
        explanationAr: [
          "يقيس `[attr]` وجود السمة، ويقيس `[attr=value]` تطابق القيمة بالكامل.",
          "تقدم `^=` و`$=` و`*=` مطابقة للبداية والنهاية والتواجد داخل القيمة.",
          "تسهل Selectors الـdata attributes والتنقل والتصنيف عند عدم الحاجة لـفئات إضافية.",
          "استخدم أسماء سمات ثابتة والمواضيع الدلالية قبل تعقيد المحددات.",
        ],
        explanationEn: [
          "`[attr]` checks presence and `[attr=value]` checks exact value.",
          "Use `^=`, `$=`, and `*=` for prefixes, suffixes, and substrings.",
          "Attribute selectors work well with data attributes and navigation states.",
          "Prefer semantic HTML and simple selectors before complex patterns.",
        ],
        code: 'a[href^="https://"] { text-decoration-color: #2563eb; }\ninput[required] { border-inline-start: 3px solid #f59e0b; }\narticle[data-level="beginner"] { background: #eef4ff; }',
        quiz: [
          {
            questionAr: "أي محدد يطابق قيمة تبدأ بـhttps؟",
            questionEn: "Which selector matches an https prefix?",
            optionsAr: [
              '[href$="https"]',
              '[href^="https"]',
              '[href*="https"]',
            ],
            optionsEn: [
              '[href$="https"]',
              '[href^="https"]',
              '[href*="https"]',
            ],
            answer: 1,
          },
        ],
      },
      {
        slug: "pseudo-classes-elements",
        titleAr: "Pseudo-classes وPseudo-elements",
        titleEn: "Pseudo-classes and pseudo-elements",
        summaryAr: "تنسيق حالات التفاعل وأجزاء العنصر دون إضافات HTML زائدة.",
        summaryEn:
          "Style interaction states and element parts without extra markup.",
        duration: "24 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Pseudo_classes_and_elements",
        explanationAr: [
          "Pseudo-classes تصف الحالة مثل `:hover` و`:focus-visible` و`:first-child` و`:not()`.",
          "Pseudo-elements تصف جزءًا مولّدًا مثل `::before` و`::after` و`::selection`.",
          "استخدم `:focus-visible` للملاحظات keyboard دون إخفاء indication لكل التفاعلات.",
          "لا تستخدم pseudo-element لنص مهم لا يمكن الوصول إليه؛ فهو يجب أن يعالج حليًا فقط.",
        ],
        explanationEn: [
          "Pseudo-classes describe states such as `:hover`, `:focus-visible`, and `:first-child`.",
          "Pseudo-elements style generated parts such as `::before`, `::after`, and `::selection`.",
          "`:focus-visible` improves keyboard focus without removing every focus indication.",
          "Do not put essential text in pseudo-elements.",
        ],
        code: 'a:hover { color: #1d4ed8; }\nbutton:focus-visible { outline: 3px solid #2563eb; }\np::first-line { font-weight: 700; }\n.note::before { content: "ملاحظة: "; }',
        quiz: [
          {
            questionAr: "ما تستخدمه لتنسيق النص الأول داخل فقرة؟",
            questionEn: "Which pseudo-element targets the first line?",
            optionsAr: ["::first-line", ":first-line", ":first-child"],
            optionsEn: ["::first-line", ":first-line", ":first-child"],
            answer: 0,
          },
        ],
      },
      {
        slug: "combinators",
        titleAr: "Combinators والنطاق النسبي",
        titleEn: "Combinators",
        summaryAr: "ربط المحددات بموقع العناصر داخل DOM.",
        summaryEn: "Relate selectors through DOM structure.",
        duration: "18 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Combinators",
        explanationAr: [
          "المسافة تضع descendant، و`>` يختار الأبناء المباشرين، و`+` الأخ التالي، و`~` الأخوات التالية.",
          "المحدِد النسبي في `:has()` وداخل `:is()` يقوي الدقة في حالات محددة.",
          "تجنب سلاسل محددات طويلة تعتمد عميقًا على DOM.",
          "الفئات البصرية الواضحة غالبًا أوضح وأكثر قابلية للصيانة من combinator معقد.",
        ],
        explanationEn: [
          "A space means descendant, `>` direct child, `+` adjacent sibling, and `~` following siblings.",
          "Relative selectors and `:has()` support state-aware structures.",
          "Avoid deeply coupled selector chains.",
          "Clear classes are often easier to maintain than complex combinators.",
        ],
        code: "nav > ul { display: flex; }\nh2 + p { margin-top: 0.5rem; }\n.card:is(.featured, .active) { border-color: #2563eb; }",
        quiz: [
          {
            questionAr: "ما Combinator يختار ابناً مباشراً؟",
            questionEn: "Which combinator selects a direct child?",
            optionsAr: [">", "+", "~"],
            optionsEn: [">", "+", "~"],
            answer: 0,
          },
        ],
      },
      {
        slug: "cascade-conflicts",
        titleAr: "Cascade وSpecificity والإرث",
        titleEn: "Cascade and specificity",
        summaryAr: "حل التعارضات وفهم ترتيب ومرجحية القواعد.",
        summaryEn: "Resolve conflicts and understand rule precedence.",
        duration: "28 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts",
        explanationAr: [
          "يحل Cascade التعارضات عبر الأصل والأهمية والأولوية والوزن وترتيب المصدر.",
          "Specificity يحسب inline وIDs وclasses وattributes والpseudo-classes والعناصر.",
          "الإرث ينقل بعض الخصائص مثل الخط والألوان، لكن كل خصائص النمط لا تورث.",
          "لا تستخدم `!important` إلا للظروف الضرورية؛ فأفضل حل هو تنظيم specificity وCSS.",
          "الـCascade يحل قواعد أصلية مثل browser وauthor وuser، أما الأهمية فتغلق ترتيب المصدر عند !important.",
        ],
        explanationEn: [
          "The cascade resolves origin, importance, specificity, and source order.",
          "Specificity counts inline styles, IDs, classes, attributes, and element types.",
          "Inheritance transfers properties such as typography but not every property.",
          "Avoid `!important`; reduce specificity through maintainable selectors.",
        ],
        code: "/* source order */\nbutton { color: #334155; }\n.primary { color: #2563eb; }\n#submit { color: #1d4ed8; }",
        quiz: [
          {
            questionAr: "ما الذي يرفع specificity؟",
            questionEn: "What increases specificity?",
            optionsAr: ["class أكثر", "مسافة بيضاء", "تنسيق العنصر فقط"],
            optionsEn: [
              "more classes",
              "whitespace",
              "element formatting only",
            ],
            answer: 0,
          },
        ],
      },
      {
        slug: "values-units",
        titleAr: "القيم والوحدات",
        titleEn: "Values and units",
        summaryAr: "تحويل الألوان والأطوال والنسب والوحدات المطلقة والنسبية.",
        summaryEn: "Use colors, lengths, percentages, and relative units.",
        duration: "26 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units",
        explanationAr: [
          "الوحدات المطلقة تشمل px وcm وpt، والوحدات النسبية تشمل em وrem وvw وvh وch.",
          "تستخدم نسب مثل % بالنسبة إلى الخصائص الخاصة بالسياق أو الحاوية.",
          "يدعم Modern CSS ألوانًا مثل hex وrgb وhsl وoklch وcolor-mix().",
          "الـ`rem` أفضل للنصوص الأساسية لأنه مرتبط بـroot؛ والـ`em` يورث سياق العنصر.",
        ],
        explanationEn: [
          "Absolute units include px and pt; relative units include em, rem, vw, vh, and ch.",
          "Percentages resolve against their relevant containing or parent context.",
          "Modern CSS supports hex, rgb, hsl, oklch, and color-mix().",
          "`rem` bases typography on the root; `em` bases it on the element context.",
        ],
        code: ":root { font-size: 16px; }\n.container { width: min(100% - 2rem, 75rem); }\n.heading { font-size: clamp(1.5rem, 4vw, 3rem); }",
        quiz: [
          {
            questionAr: "ما الوحدة المرتبطة بحجم الخط الجذري؟",
            questionEn: "Which unit follows the root font size?",
            optionsAr: ["em", "rem", "ch"],
            optionsEn: ["em", "rem", "ch"],
            answer: 1,
          },
        ],
      },
      {
        slug: "sizing",
        titleAr: "تحديد الأحجام",
        titleEn: "Sizing items",
        summaryAr: "إدارة العرض والارتفاع وAuto وMin/Max والتدفق.",
        summaryEn:
          "Manage width, height, intrinsic sizing, and min/max constraints.",
        duration: "24 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Sizing",
        explanationAr: [
          "Block elements تملأ العرض المتاح افتراضيًا؛ أما `width: auto` فيحافظ على التدفق.",
          "تسمح min-width وmax-width وclamp بقيود مرنة لا تمنع التجاوب.",
          "ينشئ intrinsic sizing العناصر من حجم محتواها والصور والخطوط.",
          "دوال `min()` و`max()` و`clamp()` تستبدل media queries البسيطة في كثير من الحالات.",
        ],
        explanationEn: [
          "Block elements fill available width by default; `width: auto` follows normal flow.",
          "`min-*`, `max-*`, and `clamp()` create flexible constraints.",
          "Intrinsic sizing derives dimensions from content and media.",
          "Use `min()`, `max()`, and `clamp()` for fluid sizing.",
        ],
        code: ".card { inline-size: min(100%, 42rem); }\n.avatar { inline-size: clamp(3rem, 10vw, 6rem); aspect-ratio: 1; }",
        quiz: [
          {
            questionAr: "ما يجعل قيمة العرض محكومة بحد أدنى وأقصى؟",
            questionEn:
              "Which function combines minimum and maximum preferred sizes?",
            optionsAr: ["clamp()", "calc()", "var()"],
            optionsEn: ["clamp()", "calc()", "var()"],
            answer: 0,
          },
        ],
      },
      {
        slug: "background-borders",
        titleAr: "الخلفيات والحدود",
        titleEn: "Backgrounds and borders",
        summaryAr: "ألوان وخلفيات صور وتدرجات وحدود وأنصاف زوايا.",
        summaryEn: "Style colors, images, gradients, borders, and radii.",
        duration: "24 دقيقة",
        source:
          "https://developer.mozilla.org/en_US/docs/Learn_web_development/Core/Styling_basics/Backgrounds_and_borders",
        explanationAr: [
          "تتكدس ألوان وخلفيات في property واحدة أو خصائص منفصلة مثل background-size وposition.",
          "يدعم `linear-gradient` و`radial-gradient` تدرجات مرنة لا تحتاج صورًا.",
          "تتحكم border وoutline وborder-radius بالحدود، لكن outline لا يأخذ مساحة ولا يتكرر في التخطيط.",
          "تفضل حدودًا خفيفة وتباينات واضحة للعناصر التفاعلية.",
        ],
        explanationEn: [
          "Background layers are declared as shorthands or individual properties.",
          "Gradients provide flexible decoration without image assets.",
          "Borders affect layout while outlines do not.",
          "Use subtle borders and strong control contrast.",
        ],
        code: ".panel { background: linear-gradient(135deg, #eef4ff, #ffffff); border: 1px solid #dbe3ef; border-radius: 0.375rem; }",
        quiz: [
          {
            questionAr: "أي خاصية لا تأخذ مساحة تخطيطية؟",
            questionEn: "Which focus affordance does not affect layout?",
            optionsAr: ["border", "outline", "padding"],
            optionsEn: ["border", "outline", "padding"],
            answer: 1,
          },
        ],
      },
      {
        slug: "overflow",
        titleAr: "تجاوز المحتوى",
        titleEn: "Overflow",
        summaryAr: "تحكم بظهور المحتوى الكبير داخل الحاويات والقوائم.",
        summaryEn: "Control content that exceeds its containing box.",
        duration: "18 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Overflow",
        explanationAr: [
          "القيمة الافتراضية `visible` تسمح للمحتوى بالخروج؛ و`hidden` تقصه، و`scroll` تنشئ أشرطة دائمًا، و`auto` عند الحاجة.",
          "تستخدم overflow-x وoverflow-y للاتجاهات، لكن القيم المختلفة قد تنشئ formatting context.",
          "لا تستخدم overflow لإخفاء مشاكل ارتفاع غير مخططة؛ اختبر المحتوى الديناميكي والـRTL.",
        ],
        explanationEn: [
          "`visible` allows overflow; `hidden` clips; `scroll` always scrolls; `auto` scrolls as needed.",
          "Independent overflow axes can create formatting contexts.",
          "Do not hide layout mistakes with overflow.",
        ],
        code: ".code { max-inline-size: 100%; overflow-x: auto; }\n.card { max-block-size: 20rem; overflow-y: auto; }",
        quiz: [
          {
            questionAr: "ما القيمة التي تظهر scroll عند حاجته فقط؟",
            questionEn: "Which overflow value scrolls only when needed?",
            optionsAr: ["hidden", "auto", "visible"],
            optionsEn: ["hidden", "auto", "visible"],
            answer: 1,
          },
        ],
      },
      {
        slug: "images-media-forms",
        titleAr: "الصور والوسائط والنماذج",
        titleEn: "Images, media, and forms",
        summaryAr: "تنسيق العناصر الاستبدالية والنماذج دون كسر سلوك المتصفح.",
        summaryEn: "Style replaced elements and forms safely.",
        duration: "24 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Images_media_forms",
        explanationAr: [
          "تمتلك الصور والفيديو النسب والأبعاد الجوهرية؛ استخدم object-fit وaspect-ratio لتقليل التشوه.",
          "النماذج عناصر استبدالية جزئية؛ حدد font وbox-sizing للحفاظ على تجربة إدخال متناسقة.",
          "لا تخفي focus، بل استخدم outline واضحًا و`accent-color` للأزرار اختياريا.",
          "اختبر native controls باعتماد المتصفح والتخطيط المحلي.",
        ],
        explanationEn: [
          "Images and video have intrinsic dimensions; use object-fit and aspect-ratio.",
          "Form controls require explicit font and sizing.",
          "Do not remove focus; use visible outlines and accent-color.",
          "Test native controls across browsers.",
        ],
        code: "img, video { max-inline-size: 100%; block-size: auto; }\ninput, button, textarea { font: inherit; box-sizing: border-box; }",
        quiz: [
          {
            questionAr: "ما الخاصية التي تحافظ على نسبة الأبعاد؟",
            questionEn: "Which property preserves a declared ratio?",
            optionsAr: ["object-fit", "aspect-ratio", "overflow"],
            optionsEn: ["object-fit", "aspect-ratio", "overflow"],
            answer: 1,
          },
        ],
      },
      {
        slug: "css-tables",
        titleAr: "تنسيق الجداول",
        titleEn: "Styling tables",
        summaryAr: "تحسين قراءة الجداول بحدود وصفوف alternate وتخطيط ثابت.",
        summaryEn: "Improve table readability with borders and spacing.",
        duration: "20 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Tables",
        explanationAr: [
          "تتحكم `border-collapse` في حدود الخلايا وتستخدم `caption-side` موقع الوصف.",
          "توفر zebra striping تباينًا بصريًا عبر tr:nth-child(even).",
          "تجنب استخدام table layout للكروت أو الصفحة.",
          "أضف overflow-auto للحاوية على الشاشات الضيقة دون فقد رؤوس الجدول.",
        ],
        explanationEn: [
          "`border-collapse` controls shared borders and `caption-side` positions captions.",
          "Zebra striping uses `tr:nth-child(even)`.",
          "Use tables only for tabular data.",
          "Wrap tables in horizontally scrollable containers on small screens.",
        ],
        code: "table { width: 100%; border-collapse: collapse; }\nth, td { padding: 0.75rem; border: 1px solid #dbe3ef; }\ntbody tr:nth-child(even) { background: #f8fafc; }",
        quiz: [
          {
            questionAr: "أي محدد ينسق صفوفًا زوجية؟",
            questionEn: "Which selector targets even rows?",
            optionsAr: [":nth-child(even)", ":even", "::even"],
            optionsEn: [":nth-child(even)", ":even", "::even"],
            answer: 0,
          },
        ],
      },
      {
        slug: "css-debugging",
        titleAr: "تصحيح CSS",
        titleEn: "Debugging CSS",
        summaryAr: "استخدام DevTools وفحص Cascade وComputed وBox Model.",
        summaryEn:
          "Use DevTools and inspect cascade, computed values, and box metrics.",
        duration: "20 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Debugging_CSS",
        explanationAr: [
          "يعرض Inspector الخصائص المطبقة والمتعادية، وتعرض تبويبة Computed القيمة النهائية.",
          "يساعد Box Model Viewer في معرفة margin وborder وpadding والحجم.",
          "إذا سقطت خاصية، تحقق من كتابة spelling وunit وsupport المتصفح.",
          "اختبر RTL وعرضًا ضيقًا ومتغيرات CSS والوضع الداكن.",
        ],
        explanationEn: [
          "The Inspector shows applied and overridden declarations.",
          "Computed shows final values.",
          "Check spelling, units, and browser support.",
          "Test RTL, narrow viewports, variables, and themes.",
        ],
        code: "/* Inspect with DevTools */\n.card {\n  display: grid;\n  gap: 1rem;\n  color: var(--foreground);\n}",
        quiz: [
          {
            questionAr: "أين ترى القيمة المحسوبة النهائية للخاصية؟",
            questionEn: "Where do you inspect final computed values?",
            optionsAr: ["Styles only", "Computed tab", "Network tab"],
            optionsEn: ["Styles only", "Computed tab", "Network tab"],
            answer: 1,
          },
        ],
      },
      {
        slug: "cascade-layers",
        titleAr: "Cascade Layers",
        titleEn: "Cascade layers",
        summaryAr: "تنظيم مصادر CSS داخل طبقات ذات أولويات واضحة.",
        summaryEn: "Organize CSS into layers with explicit precedence.",
        duration: "28 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers",
        explanationAr: [
          "يعرّف `@layer` ترتيبًا للطبقات؛ فالقاعدة في طبقة متقدمة قد تتفوق حتى لو كان specificity أقل.",
          "تقبل الطبقات ترتيبًا اسميًا مثل reset وbase وcomponents وutilities.",
          "يمكن عدم اليقين في ترتيب imports؛ تعريف order عبر `@layer reset, base, components, utilities` أولًا.",
        ],
        explanationEn: [
          "`@layer` organizes precedence independently from selector specificity.",
          "Common layers include reset, base, components, and utilities.",
          "Declare the layer order explicitly before writing rules.",
        ],
        code: "@layer reset, base, components, utilities;\n@layer base { button { font: inherit; } }\n@layer utilities { .text-center { text-align: center; } }",
        quiz: [
          {
            questionAr: "ما فائدة @layer؟",
            questionEn: "What does @layer provide?",
            optionsAr: [
              "تنظيم Cascade وأولوية المصدر",
              "حذف HTML",
              "تحميل الصور",
            ],
            optionsEn: [
              "Cascade precedence organization",
              "HTML removal",
              "image loading",
            ],
            answer: 0,
          },
        ],
      },
      {
        slug: "writing-modes",
        titleAr: "اتجاهات الكتابة وLogical Properties",
        titleEn: "Writing modes and logical properties",
        summaryAr: "بناء واجهات تعمل في RTL وLTR بخصائص منطقية.",
        summaryEn: "Build RTL and LTR layouts with logical properties.",
        duration: "26 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_different_text_directions",
        explanationAr: [
          "تستبدل الخصائص الفيزيائية مثل margin-left خصائص منطقية مثل margin-inline-start.",
          "يدعم CSS inline وبداية ونهاية وفق اتجاه الكتابة، وليس دائما يسر أو يمين.",
          "تتحكم `direction` و`writing-mode` في الاتجاه، لكن استخدم dir في HTML للغة الفعلية.",
          "نمط Logical Properties يفيد العربية والإنجليزية والصينية والصفحات المتعددة الاتجاهات.",
        ],
        explanationEn: [
          "Logical properties such as margin-inline-start replace left/right assumptions.",
          "`inline` follows text direction and `block` follows reading mode.",
          "Set HTML `dir` and `lang`; CSS adds layout behavior.",
          "Logical properties support international layouts.",
        ],
        code: ".card { margin-inline-start: 1rem; padding-inline: 1.5rem; border-inline-end: 1px solid #dbe3ef; }",
        quiz: [
          {
            questionAr: "ما البديل المنطقي لـmargin-left؟",
            questionEn: "Which is the logical replacement for margin-left?",
            optionsAr: [
              "margin-inline-start",
              "margin-left-inline",
              "start-margin",
            ],
            optionsEn: [
              "margin-inline-start",
              "margin-left-inline",
              "start-margin",
            ],
            answer: 0,
          },
        ],
      },
      {
        slug: "organizing-css",
        titleAr: "تنظيم CSS للمشاريع",
        titleEn: "Organizing CSS",
        summaryAr: "طرق BEM وITCSS ومكونات CSS وTokens.",
        summaryEn:
          "Structure CSS with BEM, ITCSS, components, and design tokens.",
        duration: "26 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing",
        explanationAr: [
          "تقسم النماذج إلى reset وtokens وbase وlayout وcomponents وutilities.",
          "يساعد BEM في تسمية المسؤولية؛ ومكونات CSS تعزل Styles مع framework.",
          "يوفر Design Token variables مثل --color-primary قيمة مشتركة بين themes.",
          "لا تجعل utility وcomponent classes تتعارض بلا system واضح.",
        ],
        explanationEn: [
          "Separate reset, tokens, base, layout, components, and utilities.",
          "BEM names component responsibility; framework components can scope styles.",
          "Design tokens provide shared theme values.",
          "Avoid unplanned utility/component conflicts.",
        ],
        code: ":root { --color-primary: #2563eb; }\n.card { background: var(--color-surface); }\n.card__title { color: var(--color-primary); }\n.card--featured { border-inline-start: 3px solid var(--color-primary); }",
        quiz: [
          {
            questionAr: "ما الغرض من design tokens؟",
            questionEn: "What is a design token for?",
            optionsAr: [
              "توحيد القيم وتصميم Themes",
              "استبدال HTML",
              "زيادة DOM",
            ],
            optionsEn: [
              "Share design values and themes",
              "Replace HTML",
              "Increase DOM",
            ],
            answer: 0,
          },
        ],
      },
      {
        slug: "css-text",
        titleAr: "تنسيق النص والخطوط",
        titleEn: "Text styling",
        summaryAr: "Font وline-height وweight وwhite-space واختيار الخط.",
        summaryEn: "Style type with font, line-height, weight, and wrapping.",
        duration: "24 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling",
        explanationAr: [
          "font-family وfont-weight وfont-style وfont-size تنشئ الهرمية.",
          "يحتاج Arabic line-height عادةً مساحة أكبر من Latin للفقرات الطويلة.",
          "تتحكم text-wrap وoverflow-wrap وwhite-space بتدفق النص.",
          "يستعمل @font-face أو next/font لخطوط عربية محلية وInter لاتيني.",
        ],
        explanationEn: [
          "Font family, weight, style, and size create type hierarchy.",
          "Arabic paragraphs often require taller line-height.",
          "`text-wrap`, `overflow-wrap`, and `white-space` control text flow.",
          "Self-host fonts or use framework font loaders.",
        ],
        code: 'html[lang="ar"] body { line-height: 1.9; text-wrap: pretty; }\ncode { direction: ltr; font-family: "SFMono-Regular", monospace; unicode-bidi: isolate; }',
        quiz: [
          {
            questionAr: "ما الخاصية المناسبة لارتفاع سطر النص؟",
            questionEn: "Which property controls line spacing?",
            optionsAr: ["line-height", "text-height", "font-line"],
            optionsEn: ["line-height", "text-height", "font-line"],
            answer: 0,
          },
        ],
      },
      {
        slug: "positioning-floats",
        titleAr: "Position وFloats",
        titleEn: "Positioning and floats",
        summaryAr: "فهم التدفق ووضع العناصر النسبي والمطلق والثابت واللزج.",
        summaryEn:
          "Understand normal flow and relative, absolute, fixed, and sticky positioning.",
        duration: "28 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Positioning",
        explanationAr: [
          "Position relative يحافظ مكان العنصر ويغير reference داخليًا؛ absolute يخرجه من التدفق ويوضع نسبة للcontaining block.",
          "fixed ينسب إلى viewport؛ sticky يعمل كعادي حتى حد التمرير.",
          "Floats مفيد للنص حول الصور لكنه غير الأساس للتخطيط الحديث.",
          "يستخدم Grid وFlexbox للتخطيطات والـposition للحالات الخاصة فقط.",
        ],
        explanationEn: [
          "Relative keeps flow and offsets the element; absolute removes it from flow.",
          "Fixed anchors to viewport; sticky switches from flow to pinned.",
          "Floats suit text wrapping but not modern layout.",
          "Use Grid/Flexbox for structure and position for overlays.",
        ],
        code: ".navbar { position: sticky; inset-block-start: 0; z-index: 50; }\n.badge { position: absolute; inset-block-start: 0; inset-inline-end: 0; }",
        quiz: [
          {
            questionAr: "ما الذي يلتصق عند تمرير الصفحة؟",
            questionEn: "Which position is sticky?",
            optionsAr: ["fixed", "sticky", "absolute"],
            optionsEn: ["fixed", "sticky", "absolute"],
            answer: 1,
          },
        ],
      },
      {
        slug: "multicolumn",
        titleAr: "CSS Multi-column",
        titleEn: "Multi-column layout",
        summaryAr: "توزيع النصوص في أعمدة صحفية دون complex grids.",
        summaryEn: "Flow text through newspaper-style columns.",
        duration: "18 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Multicol_layout",
        explanationAr: [
          "تضبط column-count أو column-width عدد الأعمدة، ويمكن استخدام column-gap وcolumn-rule.",
          "break-inside يحمى عناصر كالحاويات من الانقسام.",
          "هذه تخطيط للنصوص، ولا تحل محل Grid للمناطق الواجهة.",
        ],
        explanationEn: [
          "Use column-count or column-width and `column-gap`/`column-rule`.",
          "`break-inside` protects elements from splitting.",
          "Multi-column is for prose, not UI regions.",
        ],
        code: ".article { column-width: 22rem; column-gap: 2rem; column-rule: 1px solid #dbe3ef; }",
        quiz: [
          {
            questionAr: "ما الخاصية التي تحدد عرض عمود المحتوى؟",
            questionEn: "Which property sets desired column width?",
            optionsAr: ["column-width", "column-count", "column-gap"],
            optionsEn: ["column-width", "column-count", "column-gap"],
            answer: 0,
          },
        ],
      },
      {
        slug: "css-functions",
        titleAr: "دوال CSS الحديثة",
        titleEn: "Modern CSS functions",
        summaryAr: "استخدام calc وclamp وmin وmax وcolor-mix وvar.",
        summaryEn: "Use calc, clamp, min, max, color-mix, and var.",
        duration: "26 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Functions",
        explanationAr: [
          "`calc()` يجمع وحدات متوافقة ويقوي التصميم المرن.",
          "`clamp()` يحدد قيمة وسطية بحد أدنى وأقصى.",
          "`var()` يستخدم Custom Properties ويحسن Theme systems.",
          "`color-mix()` يمزج ألوانًا بمكان لون محدد في المتصفحات الحديثة.",
        ],
        explanationEn: [
          "`calc()` combines compatible units.",
          "`clamp()` provides a bounded preferred value.",
          "`var()` reads custom properties.",
          "`color-mix()` blends colors in supported color spaces.",
        ],
        code: ":root { --brand: #2563eb; }\n.card { width: clamp(18rem, 60vw, 48rem); border-color: color-mix(in srgb, var(--brand) 30%, white); }",
        quiz: [
          {
            questionAr: "ما الدالة التي تجري قيمة بين حدين؟",
            questionEn: "Which function bounds a preferred value?",
            optionsAr: ["clamp()", "calc()", "attr()"],
            optionsEn: ["clamp()", "calc()", "attr()"],
            answer: 0,
          },
        ],
      },
      {
        slug: "css-custom-properties",
        titleAr: "Custom Properties وThemes",
        titleEn: "Custom properties and themes",
        summaryAr: "بناء توكنز تصميم ودعم dark وlight themes.",
        summaryEn: "Build design tokens and theme switching.",
        duration: "24 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables",
        explanationAr: [
          "Custom Properties تبدأ بـ`--` وتندرج كإرث ويمكن تبديلها حسب :root أو data-theme.",
          "توفر var fallback مثل var(--color, #fff) حالة آمنة.",
          "يجب فصل التوكِنز عن أسماء المكونات لتسهيل theme switching.",
          "تعيين color-scheme ينسق أدوات التحكم native.",
        ],
        explanationEn: [
          "Custom properties inherit and are overridden by theme scopes.",
          "`var()` supports fallbacks.",
          "Separate semantic tokens from component names.",
          "`color-scheme` improves native controls.",
        ],
        code: ':root { color-scheme: light; --surface: #fff; }\n:root[data-theme="dark"] { color-scheme: dark; --surface: #111827; }\n.card { background: var(--surface); }',
        quiz: [
          {
            questionAr: "كيف نعرّف custom property؟",
            questionEn: "How do you declare a custom property?",
            optionsAr: ["$color", "--color", "@color"],
            optionsEn: ["$color", "--color", "@color"],
            answer: 1,
          },
        ],
      },
      {
        slug: "container-queries",
        titleAr: "Container Queries",
        titleEn: "Container queries",
        summaryAr: "جعْل المكونات تستجيب لحجم حاويتها لا viewport فقط.",
        summaryEn: "Make components respond to container size.",
        duration: "26 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries",
        explanationAr: [
          "تعرّف الحاوية بـcontainer-type، ويستجيب `@container` إلى عرضها أو نمطها.",
          "هذا يفصل المكوّن عن مكانه في الصفحة ويعزز reuse.",
          "تحتاج container queries لfallback أو قواعد مساحة عامة في المتصفحات القديمة.",
        ],
        explanationEn: [
          "Container queries use `container-type` and `@container` rules.",
          "They make components reusable across layouts.",
          "Provide fallbacks for unsupported environments.",
        ],
        code: ".card-shell { container-type: inline-size; }\n@container (min-width: 40rem) { .card { grid-template-columns: 12rem 1fr; } }",
        quiz: [
          {
            questionAr: "ما الذي يقاس في container query؟",
            questionEn: "What does a container query measure?",
            optionsAr: [
              "حجم الحاوية المعلنة",
              "حجم الشاشة دائمًا",
              "عدد الأحرف",
            ],
            optionsEn: [
              "Declared container size",
              "always viewport",
              "character count",
            ],
            answer: 0,
          },
        ],
      },
      {
        slug: "css-animations",
        titleAr: "الانتقالات والحركات",
        titleEn: "Transitions and animations",
        summaryAr:
          "إنشاء transitions و@keyframes وحركة تسير وفق reduced motion.",
        summaryEn: "Create transitions, keyframes, and accessible motion.",
        duration: "30 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using",
        explanationAr: [
          "الـtransition ينشط تغيرًا تلقائيًا بين حالتين مثل hover، أما animation يحدد تسلسلًا بـ@keyframes.",
          "تستخدم transform وopacity للحركة البصرية الأكثر أداءً، وتقلل Layout thrashing.",
          "احترم prefers-reduced-motion وأوقف الحركة الزائدة.",
          "تستخدم WAI guidance للحركة والحمل الحسي.",
        ],
        explanationEn: [
          "Transitions animate state changes; animations use keyframes.",
          "Use transform and opacity for performance.",
          "Respect prefers-reduced-motion.",
          "Keep motion purposeful and brief.",
        ],
        code: ".card { transition: transform 180ms ease, box-shadow 180ms ease; }\n.card:hover { transform: translateY(-4px); }\n@media (prefers-reduced-motion: reduce) { .card { transition: none; } }",
        quiz: [
          {
            questionAr: "أي Media query يحترم تقليل الحركة؟",
            questionEn: "Which media query detects reduced motion?",
            optionsAr: [
              "prefers-reduced-motion",
              "prefers-dark-mode",
              "prefers-animation",
            ],
            optionsEn: [
              "prefers-reduced-motion",
              "prefers-dark-mode",
              "prefers-animation",
            ],
            answer: 0,
          },
        ],
      },
      {
        slug: "css-transforms",
        titleAr: "Transforms وPerspective",
        titleEn: "Transforms",
        summaryAr: "تحويل العناصر بمقياس ودوران وتمدد ومنظور دون تغيير تدفقها.",
        summaryEn: "Translate, scale, rotate, and add 3D perspective.",
        duration: "20 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transforms/Using",
        explanationAr: [
          "Transform لا يغير normal flow، بل يغير صورة العنصر البصرية.",
          "ترتيب الدوال يهم لأن التحولات تُطبق من اليمين لليسار في المصفوفة التنفيذية.",
          "تستخدم transform-origin لتحديد نقطة الدوران.",
          "يدعم 3D transform وperspective وتحتاج stacking وclipping واضح.",
        ],
        explanationEn: [
          "Transform changes visual rendering without normal-flow size.",
          "Function order matters.",
          "transform-origin sets the transform pivot.",
          "3D transforms require careful perspective and overflow.",
        ],
        code: ".tile { transform: rotate(-2deg) scale(1.02); transform-origin: center; }\n.stage { perspective: 800px; }",
        quiz: [
          {
            questionAr: "هل transform يغير مساحة التدفق؟",
            questionEn: "Does transform change normal-flow space?",
            optionsAr: [
              "نعم دائمًا",
              "لا، غالبًا لا يغير التدفق",
              "يغير HTML فقط",
            ],
            optionsEn: ["always", "generally not", "changes HTML"],
            answer: 1,
          },
        ],
      },
      {
        slug: "css-architecture-bem",
        titleAr: "BEM وArchitecture",
        titleEn: "CSS architecture",
        summaryAr: "تسمية المكونات والحالات والأجزاء بصورة قابلة للصيانة.",
        summaryEn:
          "Name components, elements, and modifiers with maintainable architecture.",
        duration: "24 دقيقة",
        source: "https://getbem.com/introduction/",
        explanationAr: [
          "Block هو مكوّن مستقل مثل card، Element مثل card__title، Modifier مثل card--featured.",
          "لا يستخدم nesting عميقًا في CSS لتنفيذ الهيكلية كبديل عن BEM.",
          "تتبنى CSS Modules أو Scoped components لتقليل التسرب العالمي.",
          "توحد الأدوات داخل واحد من النمطين بدلاً من خلط BEM وutility عشوائي.",
        ],
        explanationEn: [
          "Block is independent, element belongs to it, and modifier describes state.",
          "Avoid deep nesting as the architecture mechanism.",
          "CSS Modules or scoped components reduce global leaks.",
          "Choose one consistent naming strategy.",
        ],
        code: ".course-card { } .course-card__title { } .course-card--featured { }",
        quiz: [
          {
            questionAr: "ما يميز modifier في BEM؟",
            questionEn: "What marks a BEM modifier?",
            optionsAr: ["__element", "--modifier", "_variant"],
            optionsEn: ["__element", "--modifier", "_variant"],
            answer: 1,
          },
        ],
      },
      {
        slug: "css-performance",
        titleAr: "أداء CSS",
        titleEn: "CSS performance",
        summaryAr: "تقليل ملفات CSS والتخفيضات وLayout shift وanimations.",
        summaryEn: "Reduce CSS cost, layout shift, and animation work.",
        duration: "24 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS",
        explanationAr: [
          "قلل CSS غير المستخدم وقسمه على routes أو components.",
          "تتطلب animation transform وopacity عملاً أقل من width وtop وleft.",
          "استخدم font-display وpreload بحذر لتقليل shift.",
          "لا تجعل selectors عميقة أو متغيرة؛ فهي تقلل قابلية الصيانة.",
        ],
        explanationEn: [
          "Remove unused CSS and split by route/components.",
          "Animate transform and opacity rather than layout properties.",
          "Use font loading carefully to reduce shifts.",
          "Avoid deep, expensive selectors.",
        ],
        code: "@media (prefers-reduced-motion: no-preference) {\n  .card { transition: transform 180ms, box-shadow 180ms; }\n}",
        quiz: [
          {
            questionAr: "أي خاصية أفضل للحركة المعادة؟",
            questionEn: "Which property is generally better for animation?",
            optionsAr: ["left", "transform", "width"],
            optionsEn: ["left", "transform", "width"],
            answer: 1,
          },
        ],
      },
      {
        slug: "css-accessibility",
        titleAr: "CSS وإتاحة الوصول",
        titleEn: "CSS and accessibility",
        summaryAr: "ألوان متباينة ووضوح focus وrelative text وreduced motion.",
        summaryEn: "Use contrast, focus, fluid text, and reduced motion.",
        duration: "26 دقيقة",
        source: "https://developer.mozilla.org/en-US/docs/Web/Accessibility",
        explanationAr: [
          "نسبة التباين للنص العادي 4.5:1 والنص الكبير 3:1 وفق WCAG.",
          "لا تعتمد على اللون وحده لنقل الحالة؛ أضف نصًا أو أيقونة أو pattern.",
          "لا تزيل outline؛ استخدم focus-visible بأسلوب واضح.",
          "نصوص zoom وrem وlayout لا تنقطع عند التكبير 200%.",
        ],
        explanationEn: [
          "Normal text needs 4.5:1 contrast and large text 3:1.",
          "Do not communicate state by color alone.",
          "Preserve visible focus.",
          "Test 200% zoom and reflow.",
        ],
        code: ":focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }\n.error { color: #991b1b; border-inline-start: 3px solid currentColor; }",
        quiz: [
          {
            questionAr: "ما الحد الأدنى القياسي للنص العادي؟",
            questionEn:
              "What is the standard contrast minimum for normal text?",
            optionsAr: ["3:1", "4.5:1", "7:1"],
            optionsEn: ["3:1", "4.5:1", "7:1"],
            answer: 1,
          },
        ],
      },
      {
        slug: "css-responsive-project",
        titleAr: "مشروع CSS متجاوب",
        titleEn: "Responsive CSS project",
        summaryAr: "بناء بطاقة أكاديمية متجاوبة بـGrid وContainer وDark theme.",
        summaryEn:
          "Build a responsive academy card with Grid, containers, and themes.",
        duration: "60 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
        explanationAr: [
          "ابدأ بتخطيط mobile أولًا، ثم وسع بالعناصر المرنة وmedia/container queries.",
          "استخدم semantic HTML وCSS logical properties وfocus and contrast.",
          "أنشئ theme tokens ودعم dark/light بدلاً من تعديل المكونات.",
          "اختبر العرض الضيق والعربي والإنجليزي والتكبير والحركة.",
        ],
        explanationEn: [
          "Start mobile-first, then add Grid/Flex and container/media queries.",
          "Use semantic HTML, logical properties, focus, and contrast.",
          "Use theme tokens instead of component-specific theme styles.",
          "Test narrow screens, languages, zoom, and motion.",
        ],
        code: ".course-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr)); gap: 1rem; }\n.course-card { background: var(--surface); border: 1px solid var(--border); }",
        quiz: [
          {
            questionAr: "ما أسلوب التصميم الذي يبدأ بالشاشات الصغيرة؟",
            questionEn: "Which approach starts from small screens?",
            optionsAr: ["desktop-first", "mobile-first", "print-first"],
            optionsEn: ["desktop-first", "mobile-first", "print-first"],
            answer: 1,
          },
        ],
      },
    ],
  },
  {
    slug: "javascript",
    code: "JS",
    playgroundMode: "javascript",
    languageLabel: "JavaScript",
    titleAr: "تعلم JavaScript",
    titleEn: "Learn JavaScript",
    descriptionAr: "ابنِ منطق الويب بمتغيرات الدوال وDOM والتزامن.",
    descriptionEn:
      "Build web logic with variables, functions, DOM, and asynchronous code.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "أساسيات Syntax",
      "الدوال والنطاق",
      "المصفوفات والكائنات",
      "DOM والأحداث",
      "Async وAPIs",
    ],
    roadmapEn: [
      "Syntax fundamentals",
      "Functions and scope",
      "Arrays and objects",
      "DOM and events",
      "Async and APIs",
    ],
    lessons: [
      {
        slug: "js-basics",
        titleAr: "أساسيات JavaScript",
        titleEn: "JavaScript basics",
        summaryAr: "المتغيرات وأنواع القيم والتعاملات.",
        summaryEn: "Variables, values, and operations.",
        duration: "22 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables",
        explanationAr: [
          "تُعلَن القيم بـ`const` و`let`؛ فـ`const` يمنع إعادة ربط المتغير بينما لا تمنع الكائنات التعديل الداخلي.",
          "تملك JavaScript أنواعًا ديناميكية، وتشمل الأمثلة الأكثر شيوعًا string وnumber وboolean وnull وundefined.",
          "تستخدم المقارنة الصارمة `===` لمقارنة النوع والقيمة معًا وتتجنب تحويل الأنواع غير المقصود.",
          "يمكن دمج النصوص بـtemplate literals التي تستخدم backticks وتدعم interpolation عبر `${}`.",
          "يتيح console.log كتابة القيم في Console أثناء التطوير ولا يُعد واجهة للمستخدم النهائي.",
        ],
        explanationEn: [
          "Declare values with `const` and `let`; `const` prevents reassignment but objects can still mutate.",
          "JavaScript has dynamic types, including string, number, boolean, null, and undefined.",
          "Use strict equality `===` to compare both type and value and avoid implicit coercion.",
          "Template literals use backticks and support interpolation with `${}`.",
          "`console.log` writes values to the developer console and is not a user-facing interface.",
        ],
        code: 'const name = "سند";\nlet points = 10;\npoints += 5;\nconsole.log(name, points);',
        quiz: [
          {
            questionAr: "أي إعلان مناسب لقيمة لن تتغير؟",
            questionEn: "Which declaration fits a constant value?",
            optionsAr: ["let", "const", "value"],
            optionsEn: ["let", "const", "value"],
            answer: 1,
          },
        ],
      },
      {
        slug: "functions",
        titleAr: "الدوال والنطاق",
        titleEn: "Functions and scope",
        summaryAr: "تعريف الدوال وإعادة القيم وتمرير المعاملات.",
        summaryEn: "Define functions, return values, and pass arguments.",
        duration: "24 دقيقة",
        source:
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions",
        explanationAr: [
          "تغلف الدالة مجموعة خطوات قابلة للاستدعاء وتقلل تكرار المنطق.",
          "تستقبل الدالة parameters وتعالج arguments المرسلة عند الاستدعاء.",
          "تعيد الدالة قيمة بـ`return`؛ وإذا حذفتها تعود النتيجة إلى `undefined`.",
          "تختلف Arrow Functions في صياغتها وتعاملها مع `this`، ولا تستبدل Function Declaration في كل سياق.",
          "لكل دالة نطاق يحدد الرؤية؛ متغيرات كتلة الكود لا تظهر خارجها ما لم تُعرّف خارج النطاق.",
        ],
        explanationEn: [
          "A function encapsulates steps that can be invoked repeatedly and reduces duplicated logic.",
          "Parameters receive arguments passed by the caller.",
          "`return` sends a value back; omitting it produces `undefined`.",
          "Arrow functions differ in syntax and `this` behavior and do not replace every function declaration.",
          "Scope controls visibility: block variables are inaccessible outside their block.",
        ],
        code: "function multiply(a, b) {\n  return a * b;\n}\nconsole.log(multiply(5, 20));",
        quiz: [
          {
            questionAr: "أي كلمة تعيد قيمة من الدالة؟",
            questionEn: "Which keyword returns a value?",
            optionsAr: ["return", "send", "output"],
            optionsEn: ["return", "send", "output"],
            answer: 0,
          },
        ],
      },
    ],
  },
  {
    slug: "react",
    code: "React",
    playgroundMode: "readonly",
    languageLabel: "React (JSX)",
    titleAr: "React للتطبيقات",
    titleEn: "React applications",
    descriptionAr:
      "ابنِ واجهات قابلة لإعادة الاستخدام من Components وHooks وState.",
    descriptionEn:
      "Build reusable interfaces with components, hooks, and state.",
    levelAr: "متوسط",
    levelEn: "Intermediate",
    roadmapAr: [
      "Components وJSX",
      "Props وState",
      "Hooks",
      "الأحداث والنماذج",
      "Routing وData",
    ],
    roadmapEn: [
      "Components and JSX",
      "Props and state",
      "Hooks",
      "Events and forms",
      "Routing and data",
    ],
    lessons: [
      {
        slug: "react-components",
        titleAr: "Components وJSX",
        titleEn: "Components and JSX",
        summaryAr: "إنشاء أول component وتمرير البيانات بـprops.",
        summaryEn: "Create your first component and pass props.",
        duration: "28 دقيقة",
        source: "https://react.dev/learn",
        explanationAr: [
          "المكون دالة أو كائن يقبل props ويعيد JSX يصف واجهة قابلة للتحديث.",
          "JSX يشبه HTML لكنه يعبر عنه داخل JavaScript ويتحول إلى calls لبناء React Elements.",
          "يجب أن يعيد المكون عنصرًا واحدًا جذريًا أو Fragment أو مصفوفة من العناصر.",
          "تتدفق props من المكوّن الأب إلى الابن ولا تعدلها المكونات الابنة مباشرة.",
          "تُقسم واجهة التفاعل إلى Components صغيرة بمسؤوليات واضحة؛ وهذا يسهل الاختبار وإعادة الاستخدام.",
        ],
        explanationEn: [
          "A component accepts props and returns JSX that describes an updatable interface.",
          "JSX resembles HTML but lives inside JavaScript and is compiled into React element calls.",
          "A component must return one root element, Fragment, or array of elements.",
          "Props flow from parent to child and should not be mutated by the child.",
          "Break interactions into small components with clear responsibilities to improve reuse and testing.",
        ],
        code: "function Welcome({ name }) {\n  return <h1>أهلاً {name}</h1>;\n}",
        quiz: [
          {
            questionAr: "ما اسم المكون؟",
            questionEn: "What is the component name?",
            optionsAr: ["Welcome", "name", "h1"],
            optionsEn: ["Welcome", "name", "h1"],
            answer: 0,
          },
        ],
      },
    ],
  },
  {
    slug: "angular",
    code: "Ng",
    playgroundMode: "readonly",
    languageLabel: "Angular (TypeScript)",
    titleAr: "Angular للمؤسسات",
    titleEn: "Angular for applications",
    descriptionAr:
      "بناء تطبيقات ذات TypeScript وComponents وServices وRouting.",
    descriptionEn:
      "Build applications with TypeScript, components, services, and routing.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "TypeScript وAngular",
      "Components",
      "Templates وData binding",
      "Services وDI",
      "Routing وForms",
    ],
    roadmapEn: [
      "TypeScript and Angular",
      "Components",
      "Templates and binding",
      "Services and DI",
      "Routing and forms",
    ],
    lessons: [
      {
        slug: "angular-component",
        titleAr: "أول Component",
        titleEn: "First Angular component",
        summaryAr: "تعرف على Template والمكونات والبيانات.",
        summaryEn: "Learn templates, components, and data.",
        duration: "30 دقيقة",
        source: "https://angular.dev/overview",
        explanationAr: [
          "Angular Component يجمع Selector وTemplate والـStyles والـClass المنطقي.",
          "يكتب قالب HTML ويوجه البيانات بـInterpolation وProperty Binding وEvent Binding.",
          "تُستخدم الخدمات مع Dependency Injection لمشاركة المنطق والبيانات بين المكونات.",
          "ينظم Module أو Standalone Component اعتماداته ضمن بنية واضحة.",
          "تُفحص القيم وTypeScript Compiler يساعدك على اكتشاف الأخطاء قبل التشغيل.",
        ],
        explanationEn: [
          "An Angular component combines a selector, template, styles, and a logic class.",
          "Templates use interpolation, property binding, and event binding.",
          "Services with dependency injection share logic and data across components.",
          "Modules or standalone components organize application dependencies.",
          "Template and TypeScript checks help catch errors before runtime.",
        ],
        code: "@Component({\n  selector: 'app-welcome',\n  template: '<h1>أهلاً {{ name }}</h1>'\n})\nexport class WelcomeComponent { name = 'سند'; }",
        quiz: [
          {
            questionAr: "ما decorator المستخدم لتعريف المكون؟",
            questionEn: "Which decorator defines a component?",
            optionsAr: ["@Component", "@Module", "@Route"],
            optionsEn: ["@Component", "@Module", "@Route"],
            answer: 0,
          },
        ],
      },
    ],
  },
  {
    slug: "python",
    code: "PY",
    playgroundMode: "readonly",
    languageLabel: "Python 3",
    titleAr: "Python للمبتدئين",
    titleEn: "Python fundamentals",
    descriptionAr: "تعلم المتغيرات والهياكل والدوال ومكتبات Python.",
    descriptionEn:
      "Learn variables, structures, functions, and Python libraries.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "Python syntax",
      "أنواع البيانات",
      "الدوال",
      "الوحدات والمكتبات",
      "مشروع عملي",
    ],
    roadmapEn: [
      "Python syntax",
      "Data types",
      "Functions",
      "Modules and libraries",
      "Practical project",
    ],
    lessons: [
      {
        slug: "python-basics",
        titleAr: "أساسيات Python",
        titleEn: "Python basics",
        summaryAr: "كتابة أول برنامج والمتغيرات والجمل الشرطية.",
        summaryEn: "Write your first program, variables, and conditions.",
        duration: "20 دقيقة",
        source: "https://docs.python.org/3/tutorial/",
        explanationAr: [
          "Python تعتمد `indentation` لتحديد كتل الدوال والجمل الشرطية والحلقات.",
          "تستند المتغيرات إلى مراجع Objects، ولا يلزم إعلان النوع صراحةً.",
          "أنواع القيم الأساسية تشمل `str` و`int` و`float` و`bool` و`list` و`dict`.",
          "يُعرّف الشرط بـ`if` ويُكمل بـ`elif` و`else` مع شرط منطقي.",
          "تُستورد المكتبات بـ`import` وتُستخدم الدوال والأنواع الموجودة في Module المحدد.",
        ],
        explanationEn: [
          "Python uses indentation to define blocks for functions, conditions, and loops.",
          "Variables reference objects, and explicit type declarations are normally unnecessary.",
          "Core types include `str`, `int`, `float`, `bool`, `list`, and `dict`.",
          "Conditions use `if`, `elif`, and `else` with Boolean expressions.",
          "Use `import` to load modules and reuse their functions or types.",
        ],
        code: 'name = "سند"\nif name:\n    print(f"أهلاً {name}")',
        quiz: [
          {
            questionAr: "ما الدالة لطباعة النص؟",
            questionEn: "Which function prints text?",
            optionsAr: ["echo()", "print()", "write()"],
            optionsEn: ["echo()", "print()", "write()"],
            answer: 1,
          },
        ],
      },
    ],
  },
  {
    slug: "java",
    code: "JAVA",
    playgroundMode: "readonly",
    languageLabel: "Java",
    titleAr: "Java للمطورين",
    titleEn: "Java development",
    descriptionAr: "اتقن Type System والكائنات والمجموعات وواجهات Java.",
    descriptionEn: "Master types, objects, collections, and Java APIs.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "Java syntax",
      "الأنواع والمتغيرات",
      "OOP",
      "Collections",
      "الاستثناءات والمشاريع",
    ],
    roadmapEn: [
      "Java syntax",
      "Types and variables",
      "OOP",
      "Collections",
      "Exceptions and projects",
    ],
    lessons: [
      {
        slug: "java-basics",
        titleAr: "أول برنامج Java",
        titleEn: "First Java program",
        summaryAr: "فهم Class وMethod وmain.",
        summaryEn: "Understand classes, methods, and main.",
        duration: "22 دقيقة",
        source: "https://docs.oracle.com/javase/tutorial/java/",
        explanationAr: [
          "كل برنامج Java يبدأ بـ`Class` يحتوي method باسم `main` ويستقبل مصفوفة arguments.",
          "تتحدد الأنواع صراحةً؛ وتشمل الأنواع البدائية `int` و`double` و`boolean` والكائنات مثل `String`.",
          "تستخدم `System.out.println` لطباعة سطر، ويجب أن تتطابق الطريقة مع اسمها وSignature.",
          "يدعم Java البرمجة الكائنية عبر Encapsulation وInheritance وPolymorphism وAbstraction.",
          "تجمع واجهات Java الأساسية مثل Collections الكائنات وتوفر أنواعًا مثل `List` و`Set` و`Map`.",
        ],
        explanationEn: [
          "A Java program starts with a class containing `main`, which receives a string array.",
          "Types are explicit: primitives include `int`, `double`, and `boolean`, while `String` is an object.",
          "`System.out.println` prints a line and must match the declared method signature.",
          "Java supports encapsulation, inheritance, polymorphism, and abstraction.",
          "Collections APIs provide types such as `List`, `Set`, and `Map`.",
        ],
        code: 'public class Hello {\n  public static void main(String[] args) {\n    System.out.println("أهلاً Java");\n  }\n}',
        quiz: [
          {
            questionAr: "ما توقيع نقطة البداية?",
            questionEn: "What is the entry method signature?",
            optionsAr: ["start()", "main()", "run()"],
            optionsEn: ["start()", "main()", "run()"],
            answer: 1,
          },
        ],
      },
    ],
  },
];
