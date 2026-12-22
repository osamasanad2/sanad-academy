import type {
  GlossaryTerm,
  LessonCallout,
  LessonExercise,
  LessonQuizQuestion,
  LessonTable,
  LocalizedList,
  LocalizedText,
} from "@/data/course-types";

export type HtmlLesson = {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  duration: string;
  source: string;
  prerequisites?: LocalizedList;
  objectives: LocalizedList;
  sections: {
    title: LocalizedText;
    body: LocalizedText;
    paragraphs?: LocalizedList;
    code?: string;
    codeExplanation?: LocalizedText;
    table?: LessonTable;
    callout?: LessonCallout;
  }[];
  tables?: LessonTable[];
  pitfalls?: LessonCallout[];
  exercise: LocalizedText;
  exercises?: LessonExercise[];
  takeaways?: LocalizedList;
  glossary?: GlossaryTerm[];
  quiz?: LessonQuizQuestion[];
};

export const htmlLessons: HtmlLesson[] = [
  {
    slug: "basic-html-syntax",
    title: { ar: "أساسيات صياغة HTML", en: "Basic HTML syntax" },
    description: {
      ar: "تعرف على العناصر والوسوم والسمات وطريقة بناء صفحة HTML الأولى.",
      en: "Learn elements, tags, attributes, and how to build your first HTML page.",
    },
    duration: "18 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax",
    objectives: {
      ar: [
        "فهم الفرق بين العنصر والوسم والسمة",
        "كتابة بنية صفحة HTML صالحة",
        "استخدام التعليقات والعناصر الفارغة",
      ],
      en: [
        "Distinguish elements, tags, and attributes",
        "Write a valid HTML document",
        "Use comments and void elements",
      ],
    },
    sections: [
      {
        title: { ar: "ما هو HTML؟", en: "What is HTML?" },
        body: {
          ar: "`HTML` اختصار لـ`HyperText Markup Language`؛ وهي ليست لغة برمجة بل لغة توصيف تنظم محتوى الوثيقة وتمنحه معنى. ابتكر Tim Berners-Lee مفهوم الويب وعمل HTML المبكر في CERN عام 1989، ثم تطورت المواصفات عبر HTML 2.0 وHTML 4 وXHTML وصولًا إلى HTML5 الذي يضيف عناصر دلالية وMedia وAPIs للمتصفح.",
          en: "`HTML` means `HyperText Markup Language`; it is a markup language rather than a programming language. Tim Berners-Lee established the web at CERN around 1989, with HTML evolving through HTML 2.0, HTML 4, XHTML, and HTML5.",
        },
        code: "<h1>أهلًا بالعالم</h1>\n<p>هذه فقرة في صفحة HTML.</p>",
      },
      {
        title: { ar: "بنينة الصفحة", en: "Document structure" },
        body: {
          ar: "تبدأ صفحة HTML بـ `<!doctype html>` لإعلان HTML5، ثم يغلف `html` المستند ويحدد `lang` و`dir`. يحتوي `head` على `title` و`meta` وملفات الأنماط، ويحتوي `body` على كل ما يظهر ويُقرأ للمستخدم.",
          en: "An HTML page starts with `<!doctype html>` to identify HTML5, then wraps the document in `html` with `lang` and `dir`. `head` contains title, metadata, and styles; `body` contains visible and accessible content.",
        },
        code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <title>صفحتي الأولى</title>\n  </head>\n  <body>\n    <h1>مرحبًا</h1>\n  </body>\n</html>',
      },
      {
        title: { ar: "تشريح العنصر والوسم", en: "Element and tag anatomy" },
        body: {
          ar: "يتكون العنصر من `opening tag` ومحتوى و`closing tag`. في `<p>نص</p>` يخبر الوسم الافتتاحي المتصفح ببداية فقرة، والمحتوى ما يعرض، والوسم الختامي ينهيها. العناصر الفارغة مثل `img` و`meta` و`br` لا تحتوي محتوى ولا تحتاج وسماً ختامياً.",
          en: "An element consists of an opening tag, content, and closing tag. In `<p>text</p>`, the opening tag starts a paragraph and the closing tag ends it. Void elements such as `img`, `meta`, and `br` have no closing tag.",
        },
        code: '<p>عنصر عادي بوسم افتتاحي وختامي</p>\n<img src="cover.png" alt="غلاف الدرس">\n<meta charset="utf-8">',
      },
      {
        title: { ar: "السمات والقيم", en: "Attributes and values" },
        body: {
          ar: 'تكتب سمة داخل الوسم الافتتاحي بصيغة `name="value"`. تحدد `lang` اللغة و`dir` الاتجاه و`id` هوية فريدة و`class` مجموعة نمطية و`src` مصدر المرفق و`alt` وصف البديل. القيم المنطقية مثل `required` و`disabled` تستعمل حسب مواصفات العنصر.',
          en: 'Attributes use `name="value"` inside an opening tag. `lang`, `dir`, `id`, `class`, `src`, and `alt` communicate language, direction, identity, styling, sources, and alternatives. Boolean attributes such as `required` or `disabled` follow element specifications.',
        },
        code: '<p id="lesson" class="note" lang="ar">محتوى الدرس</p>',
      },
      {
        title: { ar: "كيف يتحول HTML إلى DOM؟", en: "How HTML becomes a DOM" },
        body: {
          ar: "يحلل المتصفح مصدر HTML ويبنيه كـ`DOM`؛ شجرة عقد تمثل العناصر والسمات والنصوص. ثم يربط JavaScript عناصرها ويوجه التفاعل، ويعالج CSS الأنماط. Semantic HTML يجعل الشجرة مفهومة للأجهزة المساعدة ومحركات البحث ويحسن قابلية الصيانة.",
          en: "The browser parses HTML into a DOM tree of elements, attributes, and text nodes. JavaScript selects and updates nodes, while CSS presents them. Semantic HTML makes the tree meaningful to assistive technology and search engines.",
        },
        code: '<h1 id="title">مرحبًا</h1>\n<script>\n  document.getElementById("title").textContent = "مرحبًا بـDOM";\n</script>',
      },
    ],
    exercise: {
      ar: "أنشئ صفحة بها عنوان رئيسي وفقرتين، واحفظها بامتداد `.html` ثم افتحها في المتصفح.",
      en: "Create a page with a main heading and two paragraphs. Save it with a `.html` extension and open it in a browser.",
    },
  },
  {
    slug: "document-metadata",
    title: { ar: "بيانات الصفحة والوصف", en: "Document metadata" },
    description: {
      ar: "تعرف على عناصر `<head>` التي تؤثر في العرض ومحركات البحث وإتاحة الصفحة.",
      en: "Learn `<head>` elements that affect rendering, search engines, and accessibility.",
    },
    duration: "15 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Webpage_metadata",
    objectives: {
      ar: [
        "ضبط الترميز والاتجاه واللغة",
        "كتابة عنوان ووصف للصفحة",
        "ربط أنماط CSS وأيقونة الموقع",
      ],
      en: [
        "Set charset, direction, and language",
        "Write a page title and description",
        "Link CSS and a favicon",
      ],
    },
    sections: [
      {
        title: { ar: "عنوان المستند", en: "Document title" },
        body: {
          ar: "يظهر نص `title` في علامة تبويب المتصفح ونتائج البحث. اجعله موجزًا وواضحًا ويدل على محتوى الصفحة.",
          en: "The `title` text appears in browser tabs and search results. Keep it concise and descriptive.",
        },
        code: "<title>دليل HTML – أكاديمية سند</title>",
      },
      {
        title: { ar: "البيانات الوصفية", en: "Metadata" },
        body: {
          ar: "يسمح `meta charset` للمتصفح بقراءة النصوص العربية؛ ويقصر `viewport` العرض ليطابق أجهزة الهاتف.",
          en: "`meta charset` ensures Arabic text is decoded correctly; `viewport` makes the layout match mobile widths.",
        },
        code: '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="description" content="تعلم HTML بالعربية خطوة بخطوة">',
      },
    ],
    exercise: {
      ar: "أنشئ `<head>` كاملًا مع عنوان ووصف و`viewport`، واختر لغة واتجاه مناسبين.",
      en: "Build a complete `<head>` with title, description, and `viewport`, and choose language and direction.",
    },
  },
  {
    slug: "headings-paragraphs",
    title: { ar: "العناوين والفقرات", en: "Headings and paragraphs" },
    description: {
      ar: "بناء تسلسل هرمي واضح للنصوص يسهل القراءة ودعم `Screen Readers`.",
      en: "Build a clear text hierarchy for readability and screen readers.",
    },
    duration: "14 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Headings_and_paragraphs",
    objectives: {
      ar: [
        "اختيار مستوى عنوان مناسب",
        "تنظيم الفقرات",
        "استخدام النصوص الدلالية",
      ],
      en: [
        "Choose appropriate heading levels",
        "Organize paragraphs",
        "Use semantic text",
      ],
    },
    sections: [
      {
        title: { ar: "هرم العناوين", en: "Heading hierarchy" },
        body: {
          ar: "يوجد من `h1` إلى `h6`. استخدم واحدًا فقط لـعنوان الصفحة، ثم قسّم الأقسام بالترتيب دون تخطي المستويات.",
          en: "`h1` through `h6` represent heading levels. Use one `h1` for the page title and keep section levels ordered.",
        },
        code: "<h1>تعلم HTML</h1>\n<h2>البنية الأساسية</h2>\n<h3>العناصر والوسوم</h3>",
      },
      {
        title: { ar: "الفقرات والأسطر", en: "Paragraphs and breaks" },
        body: {
          ar: "يُنشئ كل `p` فقرة مستقلة؛ ولا تستخدمه لتطبيق مسافات تصميمية؛ استخدم CSS للتنسيق.",
          en: "Each `p` creates a paragraph. Do not use paragraphs merely to add visual spacing; use CSS for layout.",
        },
        code: "<p>الفقرات تنظم الأفكار داخل الصفحة.</p>\n<p>سيتم ترتيبها بصورة دلالية من دون الاعتماد على الخطوط فقط.</p>",
      },
    ],
    exercise: {
      ar: "حوّل مقالة صغيرة إلى عنوان رئيسي وعناوين أقسام وفقرات وفق الترتيب الهرمي.",
      en: "Convert a short article into one title, section headings, and paragraphs using semantic hierarchy.",
    },
  },
  {
    slug: "emphasis-importance",
    title: { ar: "التأكيد والأهمية", en: "Emphasis and importance" },
    description: {
      ar: "إضافة معنى للدلالات المشددة والقوية بدل الاعتماد على التصميم فقط.",
      en: "Add meaning to emphasized and strongly important text.",
    },
    duration: "12 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Emphasis_and_importance",
    objectives: {
      ar: [
        "الفرق بين `em` و`strong`",
        "تجنب الاستخدام المبالغ فيه",
        "اختيار semantics مناسبة",
      ],
      en: [
        "Distinguish `em` and `strong`",
        "Avoid overemphasis",
        "Choose suitable semantics",
      ],
    },
    sections: [
      {
        title: { ar: "التأكيد", en: "Emphasis" },
        body: {
          ar: "يستخدم `em` للتأكيد على نبرة الكلام، ويصفه قارئ الشاشة بصوت مختلف تقريبًا.",
          en: "`em` emphasizes a word or phrase and can be conveyed with different inflection by assistive technology.",
        },
        code: "<p>لا تنسَ حفظ <em>ملفك</em> قبل الإغلاق.</p>",
      },
      {
        title: { ar: "الأهمية", en: "Strong importance" },
        body: {
          ar: "يستخدم `strong` للمحتوى ذي أهمية كبيرة، مثل تحذير أو معلومة مطلوبة.",
          en: "`strong` marks text with strong importance, such as a warning or required instruction.",
        },
        code: "<p><strong>تنبيه:</strong> لا تشارك كلمات المرور مع أي شخص.</p>",
      },
    ],
    exercise: {
      ar: "أعد صياغة رسالة قصيرة باستخدام `em` و`strong` في الأماكن التي تحمل معنى فعليًا.",
      en: "Rewrite a short notice using `em` and `strong` only where they carry real meaning.",
    },
  },
  {
    slug: "lists",
    title: { ar: "القوائم: مرتبة وغير مرتبة ووصفية", en: "Lists" },
    description: {
      ar: "اختيار نوع القائمة المناسب للمحتوى وتحسين قابلية القراءة.",
      en: "Choose the appropriate list type and improve readability.",
    },
    duration: "16 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Lists",
    objectives: {
      ar: [
        "استخدام `ul` و`ol` و`dl`",
        "تداخل القوائم بصورة صحيحة",
        "فهم الاختلاف الدلالي",
      ],
      en: [
        "Use `ul`, `ol`, and `dl`",
        "Nest lists correctly",
        "Understand semantic differences",
      ],
    },
    sections: [
      {
        title: { ar: "القوائم غير المرتبة", en: "Unordered lists" },
        body: {
          ar: "تستخدم `ul` للعناصر التي لا تعتمد على ترتيبها، ويكون كل عنصر داخل `li`.",
          en: "`ul` is used for items whose sequence is not important; each item is inside `li`.",
        },
        code: "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>",
      },
      {
        title: {
          ar: "القوائم المرتبة والوصفية",
          en: "Ordered and description lists",
        },
        body: {
          ar: "تستخدم `ol` عند وجود ترتيب، و`dl` لزوج من المصطلح وتعريفه.",
          en: "`ol` is used for sequential steps, while `dl` pairs terms with descriptions.",
        },
        code: "<ol>\n  <li>إنشاء الملف</li>\n  <li>كتابة العنصر</li>\n  <li>فتح الصفحة</li>\n</ol>\n<dl>\n  <dt>HTML</dt>\n  <dd>لغة بنية المحتوى.</dd>\n</dl>",
      },
    ],
    exercise: {
      ar: "اصنع قائمة لمكونات الحاسوب، وقائمة خطوات، وقائمة مصطلحات وتعريفات.",
      en: "Create an unordered equipment list, ordered steps, and a description list.",
    },
  },
  {
    slug: "links",
    title: { ar: "الروابط والتنقل", en: "Links and navigation" },
    description: {
      ar: "إنشاء روابط داخلية وخارجية صحيحة مع نصوص وصول واضحة.",
      en: "Create clear internal and external links with accessible link text.",
    },
    duration: "18 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links",
    objectives: {
      ar: [
        "استخدام `href` و`target`",
        "كتابة نص رابط واضح",
        "فهم المسارات النسبية والمطلقة",
      ],
      en: [
        "Use `href` and `target`",
        "Write descriptive link text",
        "Understand relative and absolute paths",
      ],
    },
    sections: [
      {
        title: { ar: "بناء الرابط", en: "Building a link" },
        body: {
          ar: "يعرّف عنصر `a` رابطًا، وتحدد `href` وجهته. تجنب نصوص مثل «اضغط هنا»؛ اجعل النص يدل على وجهة الرابط.",
          en: "The `a` element defines a link, and `href` specifies its destination. Avoid generic text such as ‘click here’; make the text descriptive.",
        },
        code: '<a href="https://developer.mozilla.org/">توثيق Mozilla MDN</a>',
      },
      {
        title: { ar: "روابط الإنديريد", en: "Anchors" },
        body: {
          ar: "يمكن استخدام معرف `id` والقيمة `#` للانتقال إلى قسم داخل الصفحة نفسها.",
          en: "Use an `id` and a `#` fragment to navigate to a section in the same document.",
        },
        code: '<h2 id="forms">نماذج HTML</h2>\n<a href="#forms">انتقل إلى النماذج</a>',
      },
    ],
    exercise: {
      ar: "أنشئ صفحة بها رابط داخلي لقسم وروابط لموقعين خارجيين بنص وصفي.",
      en: "Create a page with an internal section link and two descriptive external links.",
    },
  },
  {
    slug: "images",
    title: { ar: "الصور والتعليقات", en: "Images and captions" },
    description: {
      ar: "إدراج صور متجاوبة وكتابة بدائل نصية وصفية.",
      en: "Embed responsive images and write descriptive alternative text.",
    },
    duration: "20 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images",
    objectives: {
      ar: [
        "استخدام `img` و`alt`",
        "ربط الصورة بتعليق `figure`",
        "اختيار العرض والارتفاع المناسبين",
      ],
      en: [
        "Use `img` and `alt`",
        "Pair images with `figure`",
        "Choose suitable dimensions",
      ],
    },
    sections: [
      {
        title: { ar: "البديل النصي", en: "Alternative text" },
        body: {
          ar: 'تصف سمة `alt` معنى الصورة للمستخدمين الذين لا يرونها. إذا كانت الصورة زينة لا معنى لها، استخدم `alt=""`.',
          en: '`alt` describes image meaning for users who cannot see it. For decorative images, use `alt=""`.',
        },
        code: '<img src="course-map.png" alt="خريطة مسار تعلم HTML" width="800" height="450">',
      },
      {
        title: { ar: "الشكل والتعليق", en: "Figure and caption" },
        body: {
          ar: "يجمع `figure` المحتوى المرئي و`figcaption` تعليقه الدلالي.",
          en: "`figure` groups visual content with a semantic `figcaption`.",
        },
        code: '<figure>\n  <img src="html-code.png" alt="مثال لبنية HTML">\n  <figcaption>مثال لبنية صفحة HTML بسيطة.</figcaption>\n</figure>',
      },
    ],
    exercise: {
      ar: "أضف صورتين: الأولى ذات معنى وصفها بـ`alt`، والثانية زخرفية واستخدم لها بديلًا فارغًا.",
      en: "Add a meaningful image with `alt` and a decorative image with an empty alternative.",
    },
  },
  {
    slug: "tables",
    title: {
      ar: "الجداول والقابلية لإتاحة الوصول",
      en: "Tables and accessibility",
    },
    description: {
      ar: "بناء جداول ذات رؤوس وتعليقات ومناطق صفية واضحة.",
      en: "Build tables with headings, captions, and clear row groups.",
    },
    duration: "22 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Table_accessibility",
    objectives: {
      ar: [
        "استخدام `thead` و`tbody`",
        "ربط الرؤوس بالمحتوى",
        "كتابة وصف `caption`",
      ],
      en: [
        "Use `thead` and `tbody`",
        "Associate headers with cells",
        "Write a `caption`",
      ],
    },
    sections: [
      {
        title: { ar: "بنية الجدول", en: "Table structure" },
        body: {
          ar: "تُستخدم `table` للجداول ثنائية الأبعاد، و`caption` للعناون، و`th` لرؤوس الأعمدة أو الصفوف.",
          en: "`table` represents two-dimensional data, `caption` names it, and `th` marks column or row headers.",
        },
        code: "<table>\n  <caption>مواد مسار HTML</caption>\n  <thead><tr><th>المادة</th><th>المستوى</th></tr></thead>\n  <tbody><tr><td>HTML</td><td>مبتدئ</td></tr></tbody>\n</table>",
      },
      {
        title: {
          ar: "الدمج وإتاحة البيانات",
          en: "Spanning and data association",
        },
        body: {
          ar: "تستخدم `scope` لتوضيح أن رأس `th` ينطبق على عمود أو صف؛ وتستخدم `colspan` و`rowspan` للدمج فقط عند الحاجة.",
          en: "`scope` explains whether a `th` applies to a column or row; use `colspan` and `rowspan` only when needed.",
        },
        code: '<th scope="col">الدرس</th>\n<th scope="col">المدة</th>',
      },
    ],
    exercise: {
      ar: "أنشئ جدولًا لمواعيد الدروس يحتوي على عنوان ورؤوس أعمدة وصفوف ودمجًا واضحًا.",
      en: "Create a timetable with a caption, row and column headers, and clear spans.",
    },
  },
  {
    slug: "forms-buttons",
    title: { ar: "النماذج والأزرار", en: "Forms and buttons" },
    description: {
      ar: "جمع مدخلات المستخدم بإتاحة وسمات تحقق مناسبة.",
      en: "Collect user input with labels and suitable validation.",
    },
    duration: "26 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms",
    objectives: {
      ar: [
        "ربط `label` بـ`input`",
        "اختيار نوع `input` مناسبًا",
        "استخدام `button` و`fieldset`",
      ],
      en: [
        "Associate `label` with `input`",
        "Choose appropriate input types",
        "Use `button` and `fieldset`",
      ],
    },
    sections: [
      {
        title: { ar: "التسمية وإدخال البيانات", en: "Labels and inputs" },
        body: {
          ar: "يجب أن يكون لكل حقل تسمية مرئية أو قابلة للوصول. يربط `label for` الحقل بواسطة قيمة `id` نفسها.",
          en: "Every field needs a visible or accessible label. `label for` associates a label with the matching `id`.",
        },
        code: '<label for="email">البريد الإلكتروني</label>\n<input id="email" name="email" type="email" required>',
      },
      {
        title: { ar: "مجموعة الحقول والأزرار", en: "Fieldsets and buttons" },
        body: {
          ar: "يجمع `fieldset` الحقول ذات العلاقة ويستخدم `legend` عنوان المجموعة؛ ويختار `button` نصًا واضحًا.",
          en: "`fieldset` groups related fields and `legend` names the group; `button` should have clear text.",
        },
        code: '<fieldset>\n  <legend>مستوى المتعلم</legend>\n  <label><input type="radio" name="level" value="beginner"> مبتدئ</label>\n</fieldset>\n<button type="submit">إرسال</button>',
      },
    ],
    exercise: {
      ar: "ابنِ نموذج تسجيل يتضمن الاسم والبريد وكلمة المرور ومستوى المتعلم وزر إرسال.",
      en: "Build a registration form with name, email, password, learner level, and submit button.",
    },
  },
  {
    slug: "document-semantics",
    title: { ar: "بنية الصفحة الدلالية", en: "Semantic page structure" },
    description: {
      ar: "تنظيم صفحة بمناطق عنوان وتنقل ومحتوى وشريط جانبي وتذييل.",
      en: "Organize a page into header, navigation, content, aside, and footer regions.",
    },
    duration: "24 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents",
    objectives: {
      ar: [
        "اختيار عناصر المنطقة المناسبة",
        "استخدام `main` و`article` و`aside`",
        "تجنب العناصر العامة عند وجود عنصر دلالي",
      ],
      en: [
        "Choose suitable region elements",
        "Use `main`, `article`, and `aside`",
        "Avoid generic containers when semantics exist",
      ],
    },
    sections: [
      {
        title: { ar: "المناطق الدلالية", en: "Semantic regions" },
        body: {
          ar: "`header` للرأس، و`nav` للتنقل، و`main` للمحتوى الأساسي، و`article` لمحتوى مستقل، و`footer` للتذييل.",
          en: "`header` represents introductory content, `nav` navigation, `main` primary content, `article` standalone content, and `footer` closing content.",
        },
        code: '<header>...</header>\n<nav aria-label="التنقل الرئيسي">...</nav>\n<main>\n  <article>...</article>\n  <aside>...</aside>\n</main>\n<footer>...</footer>',
      },
      {
        title: { ar: "عنصر واحد رئيسي", en: "One primary region" },
        body: {
          ar: "يجب أن يحتوي المستند على عنصر `main` واحد؛ وتُستخدم العناصر الأخرى لتحديد العلاقات البصرية والدلالية.",
          en: "A document should contain one `main` element; other landmarks identify related visual and semantic regions.",
        },
        code: "<main>\n  <h1>دليل الدروس</h1>\n  <article>محتوى الدرس...</article>\n</main>",
      },
    ],
    exercise: {
      ar: "حوّل تخطيط مقال إلى قائمة مناطق دلالية، وحدد أين يجب أن يقع كل جزء.",
      en: "Convert an article layout into semantic regions and identify the place of each section.",
    },
  },
  {
    slug: "debugging-html",
    title: { ar: "تصحيح أخطاء HTML", en: "Debugging HTML" },
    description: {
      ar: "اكتشاف أخطاء الوسوم وبنية الصفحة باستخدام أدوات المتصفح ومدققات HTML.",
      en: "Find tag and document structure errors with browser tools and validators.",
    },
    duration: "16 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Debugging_HTML",
    objectives: {
      ar: [
        "قراءة رسالة خطأ المتصفح",
        "استخدام DevTools",
        "تحليل أخطاء الوسوم غير المغلقة",
      ],
      en: ["Read browser errors", "Use DevTools", "Analyze unclosed tags"],
    },
    sections: [
      {
        title: { ar: "تحليل DOM", en: "Inspecting the DOM" },
        body: {
          ar: "يعالج المتصفح HTML ويُنشئ `DOM`. أداة العناصر تعرض البنية الناتجة، حتى لو أصلح المتصفح خطأ Markdown-like في الكود.",
          en: "The browser parses HTML into a `DOM`. Elements tools show the resulting structure, even when the browser repairs malformed markup.",
        },
        code: "<p>فقرة غير مغلقة\n<p>فقرة ثانية</p>",
      },
      {
        title: { ar: "التصحيح المنظم", en: "Systematic debugging" },
        body: {
          ar: "ابدأ بتأكد من اسم الوسم والإغلاق والاقتباسات؛ ثم افتح الـ`DevTools` واقرأ `Console` و`Elements`.",
          en: "Check tag names, closing tags, and quotes first; then use DevTools `Console` and `Elements`.",
        },
        code: '<!-- تحقق من الإغلاق والقيمة والاقتباسات -->\n<img src="image.png" alt="تعليم HTML">',
      },
    ],
    exercise: {
      ar: "صحح نموذج HTML يحتوي وسمًا غير مغلق وقيمة اقتباس مفقودة ووسمًا غير مناسب.",
      en: "Fix HTML with an unclosed tag, missing quote, and improper element.",
    },
  },
  {
    slug: "advanced-text-features",
    title: { ar: "ميزات النص المتقدمة", en: "Advanced text features" },
    description: {
      ar: "اقتباسات وشيفرة وعناوين فرعية ومعلومات الاتصال ودلالات نصية متخصصة.",
      en: "Quotations, code, subscripts, contact details, and specialized text semantics.",
    },
    duration: "22 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Advanced_text_features",
    objectives: {
      ar: [
        "استخدام الاقتباسات والدالة البرمجية",
        "تمييز معلومات الاتصال والاختصارات",
        "عرض بيانات علمية مثل Subscript وSuperscript",
      ],
      en: [
        "Use quotations and code",
        "Mark contact details and abbreviations",
        "Present subscripts and superscripts",
      ],
    },
    sections: [
      {
        title: { ar: "الاقتباسات والشيفرة", en: "Quotations and code" },
        body: {
          ar: "يسمح `blockquote` باقتباس طويل و`q` باقتباس قصير، بينما تعرض `code` و`pre` الشيفرة بصورة دلالية وجاهزة للتنسيق.",
          en: "`blockquote` represents a long quotation and `q` a short inline quotation; `code` and `pre` represent code.",
        },
        code: '<blockquote cite="https://example.com">\n  محتوى اقتباس مهم.\n</blockquote>\n<pre><code>const value = 10;</code></pre>',
      },
      {
        title: { ar: "النصوص المتخصصة", en: "Specialized text" },
        body: {
          ar: "يمثل `abbr` الاختصارات و`address` معلومات الاتصال و`time` وقتًا أو تاريخًا مع إمكان `datetime`.",
          en: "`abbr` marks abbreviations, `address` represents contact details, and `time` represents dates or times.",
        },
        code: '<abbr title="HyperText Markup Language">HTML</abbr>\n<address>support@example.com</address>\n<time datetime="2026-12-04">4 ديسمبر 2026</time>',
      },
    ],
    exercise: {
      ar: "أنشئ مقالة قصيرة تستخدم اقتباسًا ومقتطف شيفرة ومعلومات وصفًا للاتصال.",
      en: "Create an article using one quotation, code sample, and contact detail.",
    },
  },
  {
    slug: "video-and-audio",
    title: { ar: "الفيديو والصوت", en: "Video and audio" },
    description: {
      ar: "إتاحة ملفات Media وتشغيلها بمتحكمات وروابط بديلة.",
      en: "Embed accessible media with controls and fallback sources.",
    },
    duration: "24 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_video_and_audio",
    objectives: {
      ar: [
        "استخدام video وaudio",
        "تقديم مصادر متعددة",
        "إضافة captions وfallback",
      ],
      en: [
        "Use video and audio",
        "Provide multiple sources",
        "Add captions and fallback",
      ],
    },
    sections: [
      {
        title: { ar: "تشغيل Media", en: "Playing media" },
        body: {
          ar: "يعرض `video` وسائط مرئية ويحتوي `audio` على ملف صوتي. سمة `controls` تتيح تشغيل الوسيط، ويمكن استخدام عدة عناصر `source` لتعدد الصيغ.",
          en: "`video` embeds visual media and `audio` embeds sound. `controls` exposes playback controls; `source` elements provide format fallbacks.",
        },
        code: '<video controls width="640">\n  <source src="lesson.mp4" type="video/mp4">\n  متصفحك لا يدعم الفيديو.\n</video>',
      },
      {
        title: { ar: "إتاحة الترجمة", en: "Accessible captions" },
        body: {
          ar: 'يوفر `track kind="captions"` نصًا قابلًا للقراءة والـScreen Readers للتلفزيون والصوت المرئي. يجب ألا يعتمد أي درس على الصوت وحده.',
          en: '`track kind="captions"` provides readable text for visual and accessible media. Lessons must not rely on audio alone.',
        },
        code: '<video controls>\n  <source src="lesson.webm" type="video/webm">\n  <track src="captions.ar.vtt" kind="captions" srclang="ar" label="العربية">\n</video>',
      },
    ],
    exercise: {
      ar: "أضف مشغل فيديو مع مصدر بديل وملف ترجمة عربية.",
      en: "Add a video player with fallback source and Arabic captions.",
    },
  },
  {
    slug: "embedded-content",
    title: { ar: "المحتوى المضمن وIframe", en: "Embedded content and iframe" },
    description: {
      ar: "تضمين موارد خارجية مع حدود أمنية وإتاحة واضحة.",
      en: "Embed external resources with security boundaries and accessibility.",
    },
    duration: "26 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/General_embedding_technologies",
    objectives: {
      ar: ["استخدام iframe وobject", "ضبط sandbox وtitle", "فهم CSP وorigin"],
      en: [
        "Use iframe and object",
        "Set sandbox and title",
        "Understand CSP and origins",
      ],
    },
    sections: [
      {
        title: { ar: "Iframe", en: "Iframe" },
        body: {
          ar: "`iframe` ينشئ سياق تصفح مضمّن لمورد آخر ويحتاج `title` ووضع Sandbox مناسبًا. تجنب `allow` و`src` غير الموثوقة.",
          en: "`iframe` creates a nested browsing context for another resource and needs `title` and appropriate `sandbox`. Avoid untrusted `src` or broad permissions.",
        },
        code: '<iframe src="https://example.com/lesson" title="درس مضمن" width="100%" height="500" sandbox="allow-scripts"></iframe>',
      },
      {
        title: { ar: "أمن التضمين", en: "Embedding security" },
        body: {
          ar: "يحدد `sandbox` صلاحيات الفريم ويقلل مخاطر scripts والأذونات. ضوابط Origin وCSP تحمي الصفحة الأم.",
          en: "`sandbox` limits iframe capabilities and permissions. Origin controls and CSP protect the embedding page.",
        },
        code: '<iframe title="معاينة آمنة" srcdoc="<h1>معاينة</h1>" sandbox=""></iframe>',
      },
    ],
    exercise: {
      ar: "صمم صفحة تعرض معاينة sandbox مع عنوان ووصف ومساحة ثابتة.",
      en: "Create a sandboxed preview with title, description, and fixed dimensions.",
    },
  },
  {
    slug: "svg-in-html",
    title: { ar: "SVG داخل HTML", en: "SVG in HTML" },
    description: {
      ar: "إضافة رسوم متجهية قابلة للتوسع وإتاحة نصية.",
      en: "Add scalable vector graphics with accessible text.",
    },
    duration: "20 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Including_vector_graphics_in_HTML",
    objectives: {
      ar: ["إضافة SVG مضمّنًا", "استخدام viewBox وtitle", "الفرق بين SVG وPNG"],
      en: ["Embed SVG", "Use viewBox and title", "Compare SVG and PNG"],
    },
    sections: [
      {
        title: { ar: "رسوم المتجهات", en: "Vector graphics" },
        body: {
          ar: "`SVG` يستخدم هندسة وعناصر XML ولا يفقد الجودة عند التكبير. يمكن دمجه مباشرة في HTML للوصول إلى DOM الخاص به.",
          en: "`SVG` uses XML geometry and remains sharp when scaled. Inline SVG is part of the DOM.",
        },
        code: '<svg viewBox="0 0 100 100" role="img" aria-labelledby="svg-title">\n  <title id="svg-title">دائرة تعلم</title>\n  <circle cx="50" cy="50" r="30" fill="#2563eb" />\n</svg>',
      },
    ],
    exercise: {
      ar: "ارسم شعارًا متجهًا بسيطًا من circle وrect وأضف title وaria.",
      en: "Draw a simple vector logo using circle and rect with title and ARIA.",
    },
  },
  {
    slug: "responsive-images",
    title: { ar: "الصور المتجاوبة", en: "Responsive images" },
    description: {
      ar: "اختيار حجم أو صيغة صورة مناسبة للشاشة واحتياجات الجهاز.",
      en: "Choose image sizes and formats for screens and devices.",
    },
    duration: "22 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Responsive_images",
    objectives: {
      ar: [
        "استخدام srcset وsizes",
        "اختيار picture وsource",
        "الحفاظ على حفظ نسبة العرض",
      ],
      en: [
        "Use srcset and sizes",
        "Choose picture and source",
        "Preserve aspect ratio",
      ],
    },
    sections: [
      {
        title: { ar: "مستويات الدقة", en: "Resolution switching" },
        body: {
          ar: "تحدد `srcset` عدة موارد دقة ويختار المتصفح الأنسب وفق عرض الجهاز وكثافة البكسل.",
          en: "`srcset` lists image candidates and the browser chooses based on viewport and pixel density.",
        },
        code: '<img src="course-800.jpg" srcset="course-400.jpg 400w, course-800.jpg 800w" sizes="(max-width: 600px) 100vw, 800px" alt="مسار تعلم HTML">',
      },
      {
        title: { ar: "التوجيه الفني", en: "Art direction" },
        body: {
          ar: "يسمح `picture` بتبديل صورة كاملة عند شروط media أو صيغة، لا مجرد الدقة.",
          en: "`picture` can switch a complete image crop or format under media conditions.",
        },
        code: '<picture>\n  <source media="(max-width: 600px)" srcset="mobile.webp" type="image/webp">\n  <img src="desktop.jpg" alt="معاينة HTML">\n</picture>',
      },
    ],
    exercise: {
      ar: "أنشئ صورة بطاقة ببديلين للصغر والكبير واحترام عرض الشاشة.",
      en: "Create a card image with mobile and desktop candidates.",
    },
  },
  {
    slug: "html-forms-deep",
    title: {
      ar: "النماذج المتقدمة والتحقق",
      en: "Advanced forms and validation",
    },
    description: {
      ar: "تحسين النماذج بالحالات والدلالات والتحقق قبل الإرسال.",
      en: "Improve forms with validation, states, and semantic controls.",
    },
    duration: "30 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms",
    objectives: {
      ar: [
        "تعريف مجموعة حقول كاملة",
        "استخدام constraint validation",
        "ربط رسائل الخطأ بالحقول",
      ],
      en: [
        "Build complete fieldsets",
        "Use constraint validation",
        "Associate errors with fields",
      ],
    },
    sections: [
      {
        title: { ar: "أنواع المدخلات", en: "Input types" },
        body: {
          ar: "توجد أنواع مثل `email` و`tel` و`number` و`date` و`checkbox` و`radio`. يسهل النوع الإدخال ويساعد المتصفح على التحقق واختيار لوحة المفاتيح المناسبة.",
          en: "Types include `email`, `tel`, `number`, `date`, `checkbox`, and `radio`. They improve entry and native validation.",
        },
        code: '<label for="email">البريد الإلكتروني</label>\n<input id="email" type="email" required autocomplete="email">',
      },
      {
        title: { ar: "التحقق والوصول", en: "Validation and access" },
        body: {
          ar: "توفر السمات مثل `required` و`minlength` و`pattern` constraints قبل الإرسال، وتستخدم `aria-describedby` لربط وصف الخطأ.",
          en: "`required`, `minlength`, and `pattern` define constraints; `aria-describedby` associates error text.",
        },
        code: '<input id="name" minlength="3" required aria-describedby="name-error">\n<p id="name-error">ادخل ثلاثة أحرف على الأقل.</p>',
      },
    ],
    exercise: {
      ar: "ابنِ نموذجًا يحتوي حقولًا إلزامية ورسائل وصفية واتجاهًا ولغة مناسبة.",
      en: "Build a validated form with required fields and descriptive errors.",
    },
  },
  {
    slug: "html-accessibility",
    title: { ar: "إتاحة الوصول في HTML", en: "HTML accessibility" },
    description: {
      ar: "استخدام HTML الدلالي وARIA وKeyboard focus بصورة صحيحة.",
      en: "Use semantic HTML, ARIA, and keyboard focus correctly.",
    },
    duration: "28 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML",
    objectives: {
      ar: [
        "استخدام landmarks وlabels",
        "إدارة Keyboard focus",
        "تجنب الإساءة لاستخدام ARIA",
      ],
      en: [
        "Use landmarks and labels",
        "Manage keyboard focus",
        "Avoid ARIA misuse",
      ],
    },
    sections: [
      {
        title: { ar: "دعم لوحة المفاتيح", en: "Keyboard support" },
        body: {
          ar: "يجب أن يكون المسار المرئي والترتيب و`Tab` متناسقين، ويجب أن تكون عناصر الأزرار و`a` قابلة للوصول دون JS لتطبيق السلوك.",
          en: "Visual order, tab order, and focus must align. Native buttons and links provide keyboard behavior.",
        },
        code: '<button type="button">حفظ التقدم</button>\n<a href="#lessons">انتقل للدروس</a>',
      },
      {
        title: { ar: "ARIA بحذر", en: "ARIA with care" },
        body: {
          ar: "لا تحل ARIA محل HTML الدلالي؛ استخدمها لتوسيع المعلومات عندما لا يتوفر عنصر native مناسب.",
          en: "ARIA supplements native semantics and should not replace appropriate HTML elements.",
        },
        code: '<nav aria-label="التنقل الرئيسي">...</nav>\n<main>...</main>',
      },
    ],
    exercise: {
      ar: "اختبر نموذجًا بلوحة المفاتيح وحدد عناصره الدلالية وتسميات كل حقل.",
      en: "Test a form with keyboard navigation and label every control.",
    },
  },
  {
    slug: "html-table-basics",
    title: { ar: "أساسيات الجداول", en: "HTML table basics" },
    description: {
      ar: "بناء جدول بيانات صحيح بالصفوف والخلايا والرؤوس والدمج والتجميع.",
      en: "Build a valid data table with rows, cells, headers, spans, and column groups.",
    },
    duration: "25 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics",
    objectives: {
      ar: [
        "التفريق بين جدول العرض وجدول التخطيط",
        "استخدام table وtr وth وtd",
        "دمج الأعمدة والصفوف وتجميعها",
      ],
      en: [
        "Distinguish data tables from layout",
        "Use table, tr, th, and td",
        "Span and group rows and columns",
      ],
    },
    sections: [
      {
        title: { ar: "جدول البيانات", en: "Tabular data" },
        body: {
          ar: "الجداول مخصصة للبيانات الثنائية الأبعاد مثل أسماء وأعمار أو مواعيد. لا تستخدم `table` لتخطيط الصفحة؛ استخدم CSS Layout وHTML الدلالي.",
          en: "Tables represent two-dimensional data such as names, ages, or timetables. Never use tables for page layout; use CSS layout and semantic HTML.",
        },
        code: '<table>\n  <caption>درجات المتعلمين</caption>\n  <tr>\n    <th scope="col">الاسم</th>\n    <th scope="col">الدرجة</th>\n  </tr>\n  <tr>\n    <td>سندس</td>\n    <td>92</td>\n  </tr>\n</table>',
      },
      {
        title: { ar: "الرؤوس والدمج", en: "Headers and spans" },
        body: {
          ar: "يعرّف `th` رأسًا ويحدد `scope` ما يغطيه. يعكس `colspan` طول الخلية عبر الأعمدة ويعكس `rowspan` امتدادها عبر الصفوف.",
          en: "`th` defines a header and `scope` identifies what it covers. `colspan` spans columns and `rowspan` spans rows.",
        },
        code: '<tr>\n  <th scope="col">المادة</th>\n  <th scope="col" colspan="2">الدرجة</th>\n</tr>\n<tr>\n  <td>HTML</td><td>النظري 20</td><td>العملي 25</td>\n</tr>',
      },
      {
        title: { ar: "تجميع الأعمدة والصفوف", en: "Grouping columns and rows" },
        body: {
          ar: "تجعل `thead` و`tbody` و`tfoot` بنية الجدول واضحة. تساعد `colgroup` و`col` على تطبيق خصائص على مجموعات أعمدة دون تكرار HTML.",
          en: "`thead`, `tbody`, and `tfoot` clarify table structure. `colgroup` and `col` address groups of columns.",
        },
        code: '<table>\n  <colgroup>\n    <col style="width: 60%">\n    <col span="2">\n  </colgroup>\n  <thead>...</thead>\n  <tbody>...</tbody>\n</table>',
      },
      {
        title: { ar: "التنسيق والإتاحة", en: "Styling and accessibility" },
        body: {
          ar: "اجعل الجدول قابلًا للتحليل بصريًا باستخدام رؤوس واضحة و`caption`، ولا تستخدم `pre` أو مسافات لتقليد الأعمدة.",
          en: "Keep tables readable with clear headers and `caption`, and never imitate columns with plain text or spacing.",
        },
        code: "table { border-collapse: collapse; }\nth, td { border: 1px solid #dbe3ef; padding: 12px; }",
      },
    ],
    exercise: {
      ar: "أنشئ جدول حضور وفصول يحتوي على caption ورؤوس أعمدة وصفوف ودمج لخلايا مناسبة.",
      en: "Create an attendance table with a caption, column and row headers, and appropriate spans.",
    },
  },
  {
    slug: "html-letter-project",
    title: {
      ar: "مشروع: تنسيق رسالة رسمية",
      en: "Challenge: Marking up a letter",
    },
    description: {
      ar: "تطبيق النصوص والعناوين والعناوين الفرعية والتواريخ والعناوين والقوائم في مشروع رسالة أكاديمية.",
      en: "Practice text, headings, dates, addresses, abbreviations, lists, and inline semantics in a letter.",
    },
    duration: "45 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Marking_up_a_letter",
    objectives: {
      ar: [
        "استخدام عنوان كامل وبنية head صحيحة",
        "تنسيق العناوين والفقرات والعناوين البريدية",
        "تمييز التواريخ والاختصارات وSup/Subscript",
      ],
      en: [
        "Build a complete head and document structure",
        "Mark up headings, paragraphs, and postal addresses",
        "Represent dates, abbreviations, and sub/superscripts",
      ],
    },
    sections: [
      {
        title: { ar: "البنية الدلالية للرسالة", en: "Letter structure" },
        body: {
          ar: "ابدأ بـ`doctype` و`html` و`head` و`body`، ثم استخدم address للعناوين، ورؤوس h1/h2 للفقرات، وقوائم مرتبة وغير مرتبة للمحتوى.",
          en: "Start with doctype, html, head, and body; use address for postal addresses, headings for sections, and lists for structured data.",
        },
        code: '<address class="sender-column">\n  Dr. Eleanor Gaye<br>\n  University of Awesome<br>\n  <a href="mailto:no_reply@example.com">no_reply@example.com</a>\n</address>\n<h1>Re: University application</h1>',
      },
      {
        title: { ar: "التواريخ والاختصارات", en: "Dates and abbreviations" },
        body: {
          ar: "اربط التاريخ ب`time datetime` واستخدم `abbr title` لاختصارات مثل HTML وPhD وEsq.",
          en: "Represent dates with `time datetime` and abbreviations with `abbr title`.",
        },
        code: '<time datetime="2016-01-20">20 January 2016</time>\n<abbr title="Doctor of Philosophy">PhD</abbr>',
      },
      {
        title: { ar: "النصوص العلمية", en: "Scientific text" },
        body: {
          ar: "يمثل `sub` و`sup` المعادلات الكيميائية والأسس الرياضية، ويقدم `blockquote` الاقتباسات الطويلة و`cite` المصدر.",
          en: "`sub` and `sup` represent chemical and mathematical notation; `blockquote` and `cite` represent quotations.",
        },
        code: '<p>H<sub>2</sub>O</p>\n<p>10<sup>3</sup></p>\n<blockquote cite="...">\n  <p>Be awesome to each other.</p>\n  <cite>University motto</cite>\n</blockquote>',
      },
    ],
    exercise: {
      ar: "أنشئ رسالة قبول جامعية كاملة وفق الهيكل المذكور، ثم تحقق من صحة HTML عبر validator رسمي.",
      en: "Create the complete university letter and validate it with an official HTML validator.",
    },
  },
  {
    slug: "html-page-content-project",
    title: {
      ar: "مشروع: بنية صفحة كاملة",
      en: "Challenge: Structuring a page",
    },
    description: {
      ar: "اختيار عناصر المحتوى الدلالي لتخطيط صفحة ذات مقال وتنقل وصور وشريط جانبي وتذييل.",
      en: "Choose semantic elements for a page with article, navigation, media, aside, and footer.",
    },
    duration: "50 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_a_page_of_content",
    objectives: {
      ar: [
        "خطة المناطق الدلالية",
        "تحويل مخطط بصري إلى عناصر HTML",
        "استخدام article وaside وnav وfooter",
      ],
      en: [
        "Plan semantic regions",
        "Translate a layout into HTML",
        "Use article, aside, nav, and footer",
      ],
    },
    sections: [
      {
        title: { ar: "خطة التخطيط", en: "Layout plan" },
        body: {
          ar: "يبدأ الرأس بعلامة الهوية والتنقل، ثم يحتوي `main` مقالات الصفحة، ويحتوي `aside` مواد مرتبطة، ويخلص `footer` المعلومات المستقلة.",
          en: "A header introduces identity and navigation; `main` holds primary content, `aside` holds related content, and `footer` holds closing information.",
        },
        code: "<header>...</header>\n<nav>...</nav>\n<main>\n  <article>...</article>\n  <aside>...</aside>\n</main>\n<footer>...</footer>",
      },
      {
        title: { ar: "ترتيب المحتوى", en: "Content hierarchy" },
        body: {
          ar: "استخدم h1 واحدًا للعنوان الأساسي، وh2 للأقسام، وصورًا بعناصر figure وfigcaption عند الحاجة.",
          en: "Use one h1 for the page, h2 for sections, and figure/figcaption for paired media.",
        },
        code: "<main>\n  <h1>المقالات التقنية</h1>\n  <article><h2>HTML الدلالي</h2><p>...</p></article>\n</main>",
      },
    ],
    exercise: {
      ar: "حوّل مخطط صفحة بحثية إلى HTML دون CSS، ثم تحقق من أن كل منطقة لها معنى مستقلاً.",
      en: "Convert a research page wireframe to HTML without CSS and verify each region's semantics.",
    },
  },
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
