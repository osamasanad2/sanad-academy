import type { HtmlLesson } from "@/data/courses/html/types";

export const htmlUnit2Part1: HtmlLesson[] = [
  {
    slug: "images",
    title: {
      ar: "الصور والتعليقات والأداء البصري",
      en: "Images, captions, and visual performance",
    },
    description: {
      ar: "دليل شامل لإدراج الصور في الويب الحديث: هندسة النص البديل (`alt`) وفق WCAG، منع قفزات التخطيط (`CLS`)، التحميل الكسول، الترابط الدلالي بـ`<figure>`، واختيار الصيغ الحديثة (`WebP` و`AVIF` و`SVG`).",
      en: "A thorough guide to web images: WCAG-compliant `alt` text engineering, preventing Cumulative Layout Shift (`CLS`), lazy loading, semantic `<figure>` captions, and choosing modern formats (`WebP`, `AVIF`, `SVG`).",
    },
    duration: "75 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images",
    prerequisites: {
      ar: [
        "إتقان العناصر الفارغة (`Void Elements`) والمسارات المطلقة والنسبية في HTML.",
      ],
      en: [
        "Familiarity with `Void Elements` and absolute/relative URL paths in HTML.",
      ],
    },
    objectives: {
      ar: [
        'كتابة نصوص بديلة (`alt`) دقيقة للصور المعلوماتية والوظيفية، وتركها فارغة (`alt=""`) للصور الزخرفية فقط.',
        "منع قفزات التخطيط (`CLS`) باستخدام `width` و`height` الفطريين مع تحسين الأداء عبر `loading` و`decoding` و`fetchpriority`.",
        "التمييز بين الصيغ النقطية (`AVIF`، `WebP`، `JPEG`، `PNG`) والمتجهة (`SVG`).",
        "ربط الصور والرسوم البيانية بتعليقاتها الدلالية عبر `<figure>` و`<figcaption>`.",
      ],
      en: [
        'Author purposeful `alt` text for informative and functional images while using `alt=""` for purely decorative visuals.',
        "Eliminate Cumulative Layout Shift (`CLS`) via intrinsic `width`/`height` and optimize loading with `loading`, `decoding`, and `fetchpriority`.",
        "Choose effectively between raster formats (`AVIF`, `WebP`, `JPEG`, `PNG`) and vector graphics (`SVG`).",
        "Associate visuals and diagrams with semantic captions using `<figure>` and `<figcaption>`.",
      ],
    },
    sections: [
      {
        title: {
          ar: "تشريح عنصر `<img>` وهندسة النص البديل (`alt`)",
          en: "Anatomy of `<img>` and engineering effective `alt` text",
        },
        body: {
          ar: "لماذا تُعد سمة `alt` حجر الأساس في الإتاحة وتجربة المستخدم عند فشل الشبكة.",
          en: "Why `alt` is essential for accessibility, SEO, and resilient fallback rendering.",
        },
        paragraphs: {
          ar: [
            "العنصر الفارغ **`<img>`** يُدرج موردًا مرئيًا داخل تدفق المستند عبر سمة المصدر `src` وسمة البديل النصي `alt`. عندما تتعذّر الشبكة عن تحميل الصورة، أو عندما يتصفح مستخدم كفيف الصفحة عبر قارئ الشاشة، أو عندما تفهرس محركات البحث الصفحة، يصبح نص `alt` هو الممثل الوحيد لمعنى الصورة.",
            'يعتمد نص `alt` الجيد على **وظيفة الصورة داخل السياق** لا على وصف ميكانيكي جامد: في الصورة المعلوماتية صف المعلومة التي تضيفها (دون البدء بعبارة «صورة لـ...» لأن قارئ الشاشة يعلن تلقائيًا أنها صورة). في الصورة الوظيفية (مثل شعار الموقع داخل رابط الصفحة الرئيسية) صف **الوجهة** مثل `alt="أكاديمية سند — الرئيسية"`. أما الصورة الزخرفية البحتة فيُكتب لها **`alt=""`** (سلسلة فارغة) حتى يتجاهلها قارئ الشاشة، لأن **حذف سمة `alt` تمامًا** يدفع قارئ الشاشة لقراءة اسم الملف المزعج مثل `img_4821.jpg`!',
          ],
          en: [
            "The void element **`<img>`** embeds visual media via `src` and `alt`. Whenever a network request fails, a screen-reader user explores the page, or a search crawler indexes content, `alt` carries the entire semantic payload of the image.",
            "Strong `alt` text depends on **context and role**: for informative images, convey the core message concisely (without saying 'Image of...', since screen readers already announce 'graphic'); for functional images (such as a logo inside a home link), describe the destination (`alt=\"Sanad Academy home\"`); for purely decorative graphics, set **`alt=\"\"`** so assistive tech skips them—**omitting `alt` completely** causes screen readers to read raw filenames like `img_4821.jpg`!",
          ],
        },
        code: '<!-- صورة معلوماتية -->\n<img src="/images/dom-tree.webp" alt="مخطط يوضح تفرع شجرة DOM من html إلى head وbody" width="800" height="450">\n\n<!-- صورة زخرفية يتجاهلها قارئ الشاشة -->\n<img src="/images/divider-pattern.svg" alt="" width="240" height="12">',
        expectedOutput: "صورة 800×450 (قارئ الشاشة: مخطط يوضح تفرع شجرة DOM...)\nصورة زخرفية 240×12 يتجاهلها قارئ الشاشة (alt فارغ)",
        table: {
          title: {
            ar: "مصفوفة قرار كتابة سمة `alt` وفق معيار WCAG",
            en: "WCAG `alt` text decision matrix",
          },
          headers: {
            ar: ["نوع الصورة", "قيمة `alt` الصحيحة", "مثال"],
            en: ["Image role", "Correct `alt` value", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "معلوماتية (توضّح محتوى)",
                "وصف موجز للمعلومة دون كلمة «صورة»",
                '`alt="منحنى نمو O(n log n) مقارنة بـ O(n²)"`',
              ],
              cellsEn: [
                "Informative",
                "Concise summary of meaning without 'Image of'",
                '`alt="Growth curve comparing O(n log n) to O(n²)"`',
              ],
            },
            {
              cellsAr: [
                "وظيفية (داخل رابط أو زر)",
                "وصف الإجراء أو الوجهة",
                '`alt="طباعة الشهادة"`',
              ],
              cellsEn: [
                "Functional (inside link/button)",
                "Describe the action or destination",
                '`alt="Print certificate"`',
              ],
            },
            {
              cellsAr: ["زخرفية بحتة", 'سلسلة فارغة `alt=""`', '`alt=""`'],
              cellsEn: [
                "Purely decorative",
                'Empty string `alt=""`',
                '`alt=""`',
              ],
            },
            {
              cellsAr: [
                "مخطط معقد (رسم بياني مفصّل)",
                "ملخص في `alt` + شرح نصي أو جدول مجاور",
                '`alt="توزيع الدرجات (التفاصيل في الجدول أدناه)"`',
              ],
              cellsEn: [
                "Complex chart/diagram",
                "Short `alt` summary + adjacent text/table",
                '`alt="Grade distribution (full data in table below)"`',
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الأداء ومنع قفزات التخطيط (`CLS`) وصيغ الصور الحديثة",
          en: "Performance, preventing Layout Shift (`CLS`), and modern formats",
        },
        body: {
          ar: "كيف تحجز مساحة الصورة مسبقًا وتختار الصيغة الأمثل واستراتيجية التحميل.",
          en: "Reserving image layout space upfront, choosing formats, and tuning load priority.",
        },
        paragraphs: {
          ar: [
            "إذا لم تحدد سمتي `width` و`height` (بالأبعاد الأصلية للبكسل)، فلن يعرف المتصفح نسبة العرض إلى الارتفاع (`Aspect Ratio`) قبل تنزيل الملف، فيبدأ بارتفاع `0` ثم يدفع النصوص فجأة للأسفل عند اكتمال التحميل؛ وهي ظاهرة تدمّر تجربة القراءة وتُقاس بمؤشر الأداء **`CLS` (Cumulative Layout Shift)**. إضافة `width` و`height` مع قاعدة CSS مثل `img { max-width: 100%; height: auto; }` تتيح للمتصفح حجز المساحة بدقة منذ اللحظة الأولى.",
            'للصور الواقعة أسفل شاشة العرض الأولى (`Below the Fold`)، أضف **`loading="lazy"`** لتأجيل تنزيلها حتى يقترب المستخدم منها، وأضف **`decoding="async"`** لفك ضغط الصورة دون تعطيل المسار الرئيسي للواجهة. أما الصورة الرئيسية الكبرى في أعلى الصفحة (`Hero / LCP Image`)، فلا تضع عليها `loading="lazy"` أبدًا؛ بل أضف **`fetchpriority="high"`** لتسريع أول ظهور محتوى رئيسي.',
            "في اختيار الصيغة: استخدم **`SVG`** للشعارات والأيقونات والرسوم التوضيحية الحادة (لا تتأثر بالتكبير وحجمها ضئيل)، واستخدم **`AVIF`** أو **`WebP`** للصور الفوتوغرافية ولقطات الشاشة (توفّر 30–60% من الحجم مقارنة بـ`JPEG` و`PNG`).",
          ],
          en: [
            "Without intrinsic `width` and `height` attributes, the browser cannot compute the image's aspect ratio before download, starting at height `0` and suddenly shoving text downward once loaded—degrading **`CLS` (Cumulative Layout Shift)**. Providing `width` and `height` alongside `img { max-width: 100%; height: auto; }` reserves exact space immediately.",
            'For below-the-fold images, add **`loading="lazy"`** to defer network fetches until the user scrolls near, and **`decoding="async"`** so image decoding does not stall the main thread. Conversely, never lazy-load the primary above-the-fold `LCP` hero image; mark it with **`fetchpriority="high"`** instead.',
            "Format rule of thumb: use **`SVG`** for logos, icons, and crisp diagrams (resolution-independent), and **`AVIF`** or **`WebP`** for photographs and screenshots (30–60% smaller than legacy `JPEG`/`PNG`).",
          ],
        },
        code: '<!-- صورة رئيسية في أعلى الصفحة (LCP) -->\n<img src="/images/hero.webp" alt="بيئة تعلم البرمجة في أكاديمية سند" width="1200" height="630" fetchpriority="high">\n\n<!-- صورة في منتصف المقال (أسفل الطيّة) -->\n<img src="/images/box-model.webp" alt="طبقات نموذج الصندوق في CSS" width="800" height="480" loading="lazy" decoding="async">',
        expectedOutput: "صورة رئيسية 1200×630 تُحمَّل بأولوية عالية ومساحتها محجوزة\nصورة 800×480 تُحمَّل كسولًا عند الاقتراب منها (lazy)",
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية حول رفع صور SVG من المستخدمين",
            en: "Security note on user-uploaded SVG files",
          },
          body: {
            ar: 'ملف `SVG` هو مستند XML يمكن أن يحتوي على وسوم `<script>` داخلية! عند عرضه عبر `<img src="...">` يعطّل المتصفح تنفيذ السكربتات داخله، لكن فتحه مباشرةً من نفس النطاق (`https://site.com/uploads/avatar.svg`) قد يؤدي لثغرة `Stored XSS`. لذا لا تقدّم ملفات SVG المرفوعة من المستخدمين مباشرة دون تعقيم صارم أو عزلها على نطاق فرعي منفصل مع ترويسة `Content-Disposition: attachment`.',
            en: '`SVG` is an XML document that can embed `<script>` tags! While `<img src="...">` disables scripts inside SVG, serving user-uploaded SVGs directly on your primary origin risks `Stored XSS`. Sanitize untrusted SVGs or serve them from a sandboxed domain.',
          },
        },
      },
      {
        title: {
          ar: "تجميع الأشكال والتعليقات الدلالية عبر `<figure>` و`<figcaption>`",
          en: "Grouping figures and captions semantically with `<figure>` and `<figcaption>`",
        },
        body: {
          ar: "الفرق بين `alt` و`<figcaption>` ومتى نستخدم `<figure>`.",
          en: "How `alt` and `<figcaption>` complement rather than duplicate each other.",
        },
        paragraphs: {
          ar: [
            "يُغلّف العنصر **`<figure>`** محتوى مستقلًا بذاته يُشار إليه من النص الرئيسي (صورة، مخطط، مقتطف شيفرة، جدول، أو اقتباس)، بحيث يمكن نقله للهامش أو ذيل الصفحة دون إفساد تدفق الكلام. ويمنحه **`<figcaption>`** عنوانًا أو شرحًا مرئيًا مرتبطًا به دلاليًا.",
            "احذر من نسخ نفس الجملة حرفيًا داخل `alt` و`<figcaption>`! يصف `alt` ما يظهر في الصورة لمن لا يراها، بينما يضيف `<figcaption>` السياق التحليلي أو رقم الشكل والمصدر لجميع القراء.",
          ],
          en: [
            "**`<figure>`** wraps self-contained illustrative content referenced from prose (an image, diagram, code listing, or chart) that could be moved aside without breaking document flow. **`<figcaption>`** provides its visible, semantically associated caption.",
            "Avoid duplicating identical text in `alt` and `<figcaption>`: `alt` describes the visual content for non-sighted users, while `<figcaption>` supplies analytical context, figure numbering, or attribution for everyone.",
          ],
        },
        code: '<figure>\n  <img\n    src="/images/http-cycle.webp"\n    alt="مخطط تسلسلي يوضح إرسال طلب HTTP GET من المتصفح ورد الخادم بحالة 200 OK"\n    width="900"\n    height="420"\n    loading="lazy"\n  >\n  <figcaption>الشكل 1-2: دورة الطلب والاستجابة الأساسية في بروتوكول HTTP/1.1.</figcaption>\n</figure>',
        expectedOutput: "صورة 900×420 لمخطط دورة HTTP\nالشكل 1-2: دورة الطلب والاستجابة الأساسية في بروتوكول HTTP/1.1.",
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: 'استخدام loading="lazy" على الصورة الأولى البارزة في أعلى الصفحة',
          en: 'Applying loading="lazy" to the above-the-fold hero image',
        },
        body: {
          ar: 'تأجيل تحميل صورة الـHero يؤخّر اكتشافها حتى انتهاء حساب التخطيط فيبطّئ مؤشر `LCP`. استخدم `loading="lazy"` للصور التي تظهر بعد التمرير فقط.',
          en: 'Lazy-loading the top hero image delays discovery until layout runs, hurting `LCP`. Apply `loading="lazy"` exclusively to below-the-fold images.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حذف سمة alt بدل تعيينها فارغة للصور الزخرفية",
          en: 'Omitting alt instead of setting alt="" on decorative images',
        },
        body: {
          ar: 'غياب سمة `alt` بالكامل يجعل قارئ الشاشة ينطق مسار الملف الكامل. للصور الزخرفية اكتب `alt=""` صراحةً.',
          en: 'Omitting `alt` forces screen readers to announce raw URLs or filenames. Always set explicit `alt=""` for purely decorative images.',
        },
      },
    ],
    exercise: {
      ar: 'أضف شكلًا توضيحيًا داخل `<figure>` مع أبعاد ثابتة و`loading="lazy"` ونص `alt` غير مكرر مع `<figcaption>`، إضافة إلى صورة زخرفية بـ`alt=""`.',
      en: 'Create a `<figure>` with intrinsic dimensions, `loading="lazy"`, non-duplicated `alt` and `<figcaption>`, plus a decorative image with `alt=""`.',
    },
    exercises: [
      {
        title: {
          ar: "تجهيز صور مقال تقني دون قفزات تخطيط وبإتاحة كاملة",
          en: "Author zero-CLS, fully accessible article images",
        },
        prompt: {
          ar: "اكتب مقتطف HTML لمقال يحتوي على صورة غلاف عالية الأولوية، وشكل توضيحي في منتصف المقال داخل `<figure>`، وزخرفة فاصلة غير إعلامية.",
          en: "Write HTML for an article containing a high-priority hero image, a mid-article `<figure>` diagram, and a decorative flourish.",
        },
        requirements: {
          ar: [
            'صورة الغلاف بأبعاد `width`/`height` و`fetchpriority="high"` ودون `loading="lazy"`.',
            'الشكل التوضيحي داخل `<figure>` مع `loading="lazy"` و`decoding="async"` و`alt` مختلف عن `<figcaption>`.',
            'الصورة الزخرفية بسمة `alt=""`.',
          ],
          en: [
            'Hero image with `width`/`height`, `fetchpriority="high"`, and no `loading="lazy"`.',
            'Diagram inside `<figure>` with `loading="lazy"`, `decoding="async"`, and complementary `alt` vs. `<figcaption>`.',
            'Decorative image using `alt=""`.',
          ],
        },
        hint: {
          ar: "تأكد أن `alt` في الشكل يصف محتوى الرسم، بينما يقدّم `<figcaption>` عنوان الشكل ورقمه.",
          en: "Make `alt` describe what the diagram visually depicts while `<figcaption>` gives the figure number and takeaway.",
        },
        solution: {
          language: "HTML",
          code: '<article>\n  <img\n    src="/images/web-layers-hero.webp"\n    alt="طبقات الويب الثلاث: HTML للبنية وCSS للتنسيق وJavaScript للسلوك"\n    width="1200"\n    height="600"\n    fetchpriority="high"\n  >\n\n  <img src="/images/wave-divider.svg" alt="" width="300" height="16">\n\n  <figure>\n    <img\n      src="/images/render-pipeline.webp"\n      alt="مخطط تدفق من DOM وCSSOM إلى Render Tree ثم Layout وPaint"\n      width="880"\n      height="400"\n      loading="lazy"\n      decoding="async"\n    >\n    <figcaption>الشكل 2-1: المسار الحرج لتصيير الصفحة في المتصفح.</figcaption>\n  </figure>\n</article>',
          explanation: {
            ar: "تحجز الأبعاد الفطرية المساحة لمنع `CLS`، وتُحمّل صورة الغلاف بأولوية قصوى، وتُؤجّل الصورة الثانية، وتُتجاهل الزخرفة في قارئات الشاشة.",
            en: "Intrinsic dimensions eliminate `CLS`, the hero loads eagerly with high priority, the diagram lazy-loads asynchronously, and the decorative divider is skipped by assistive tech.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        'سمة `alt` إلزامية دلاليًا: وصفية للصور المعلوماتية والوظيفية، وفارغة (`alt=""`) للصور الزخرفية فقط.',
        'تحديد `width` و`height` يمنع `CLS`؛ و`loading="lazy"` يُستخدم للصور أسفل الطيّة فقط.',
        "`<figure>` و`<figcaption>` يربطان الوسائط بشرحها، دون تكرار حرفي مع `alt`.",
      ],
      en: [
        '`alt` is mandatory: descriptive for informative/functional images, empty (`alt=""`) strictly for decorative ones.',
        'Intrinsic `width` and `height` prevent `CLS`; apply `loading="lazy"` only below the fold.',
        "`<figure>` and `<figcaption>` pair media with captions without duplicating `alt`.",
      ],
    },
    glossary: [
      {
        term: "CLS (Cumulative Layout Shift)",
        definition: {
          ar: "مقياس أداء يقيس مدى تحرّك عناصر الصفحة بصريًا بشكل غير متوقع أثناء التحميل.",
          en: "A Core Web Vital measuring unexpected visual movement of page elements during loading.",
        },
      },
      {
        term: "LCP (Largest Contentful Paint)",
        definition: {
          ar: "الزمن اللازم لظهور أكبر عنصر مرئي (غالبًا صورة الغلاف أو العنوان الرئيسي) في الجزء الظاهر من الشاشة.",
          en: "A Core Web Vital tracking render time of the largest visible content element in the viewport.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "ما القيمة الصحيحة لسمة `alt` في صورة زخرفية بحتة لا تضيف أي معلومة للنص؟",
        questionEn:
          "What is the correct `alt` attribute for a purely decorative image?",
        optionsAr: [
          "حذف سمة `alt` بالكامل من الوسم",
          'كتابة `alt="صورة زخرفية"`',
          'كتابة `alt=""` (قيمة نصية فارغة)',
          'كتابة `alt="none"`',
        ],
        optionsEn: [
          "Omit the `alt` attribute completely",
          'Write `alt="decorative image"`',
          'Write `alt=""` (empty string)',
          'Write `alt="none"`',
        ],
        answer: 2,
        explanationAr:
          '`alt=""` يخبر قارئات الشاشة بتجاهل الصورة تمامًا، بينما حذف السمة يدفعه لقراءة اسم الملف. أما alt="صورة زخرفية" فيضيف ضجيجًا مسموعًا بلا معلومة جديدة.',
        explanationEn:
          '`alt=""` instructs screen readers to ignore the image, whereas omitting `alt` causes them to announce raw filenames. alt="decorative image" adds audible noise with no new information.',
      },
      {
        questionAr:
          "لماذا يُعد تحديد `width` و`height` على عنصر `<img>` مهمًا حتى عند تصغير الصورة بـCSS؟",
        questionEn:
          "Why should `width` and `height` be set on `<img>` even when CSS resizes the image responsively?",
        optionsAr: [
          "لأن المتصفح يحسب نسبة العرض للارتفاع مسبقًا ويحجز المساحة فيمنع قفز التخطيط (`CLS`)",
          "لأنه يقلل حجم ملف الصورة على الخادم",
          "لأن CSS لا يعمل على الصور بدون `width`",
          "لأنه يحوّل JPEG إلى WebP تلقائيًا",
        ],
        optionsEn: [
          "Browsers compute the aspect ratio upfront and reserve layout space, preventing `CLS`",
          "It compresses the image file size on the server",
          "CSS rules cannot target images without `width`",
          "It automatically converts JPEG to WebP",
        ],
        answer: 0,
        explanationAr:
          "يحسب المتصفح نسبة الأبعاد من `width`/`height` قبل اكتمال التنزيل ويحجز الارتفاع المطلوب، مما يمنع اهتزاز الصفحة.",
        explanationEn:
          "Browsers derive aspect ratio from intrinsic `width`/`height` before downloading bytes, reserving exact space and avoiding layout shifts.",
      },
      {
        questionAr:
          "أيّ سمة يجب تجنّبها على صورة الغلاف الرئيسية الظاهرة فورًا أعلى الشاشة (`LCP`)؟",
        questionEn:
          "Which attribute should be avoided on the primary above-the-fold hero (`LCP`) image?",
        optionsAr: [
          "`alt`",
          "`width` و`height`",
          '`loading="lazy"`',
          '`fetchpriority="high"`',
        ],
        optionsEn: [
          "`alt`",
          "`width` and `height`",
          '`loading="lazy"`',
          '`fetchpriority="high"`',
        ],
        answer: 2,
        explanationAr:
          '`loading="lazy"` يؤجّل طلب الصورة حتى حساب التخطيط، وهو ما يضر بسرعة ظهور أكبر عنصر مرئي (`LCP`). أما fetchpriority="high" فهو المطلوب هنا لا المحظور.',
        explanationEn:
          '`loading="lazy"` defers fetching until layout completes, directly regressing `LCP` on above-the-fold hero images. fetchpriority="high" is what you want here, not what to avoid.',
      },
      {
        questionAr:
          "ما الفرق الصحيح بين `alt` و`<figcaption>` داخل `<figure>`؟",
        questionEn:
          "How should `alt` and `<figcaption>` differ inside a `<figure>`?",
        optionsAr: [
          "يجب أن يكونا متطابقين حرفيًا",
          "`alt` يصف محتوى الصورة البصري لغير المبصرين، بينما `<figcaption>` يضيف عنوانًا وسياقًا تحليليًا لجميع القراء",
          "`<figcaption>` بديل كامل يُلغي الحاجة لسمة `alt`",
          "`alt` يظهر للجميع و`<figcaption>` مخفي",
        ],
        optionsEn: [
          "They must contain identical text",
          "`alt` describes the visual content for non-sighted users, while `<figcaption>` supplies visible context or captioning for all readers",
          "`<figcaption>` eliminates the need for `alt`",
          "`alt` is visible to all users while `<figcaption>` is hidden",
        ],
        answer: 1,
        explanationAr:
          "تكرار النص ذاته يجعل قارئ الشاشة يقرأ الجملة مرتين؛ `alt` يصف المرئي و`<figcaption>` يفسّر السياق.",
        explanationEn:
          "Duplicating text makes screen readers read it twice; `alt` describes what is shown while `<figcaption>` adds contextual captioning.",
      },
    ],
  },
  {
    slug: "tables",
    title: {
      ar: "الجداول الدلالية وإتاحة البيانات الجدولية",
      en: "Semantic HTML tables and tabular accessibility",
    },
    description: {
      ar: "هندسة الجداول ثنائية الأبعاد: التقسيم المنطقي (`caption`، `thead`، `tbody`، `tfoot`)، ربط الرؤوس بالخلايا عبر `scope` و`headers`/`id` في الجداول المعقدة، وضبط العرض المتجاوب دون تدمير الإتاحة.",
      en: "Engineering two-dimensional data tables: structural grouping (`caption`, `thead`, `tbody`, `tfoot`), associating headers with cells via `scope` and `headers`/`id`, and responsive scrolling without breaking accessibility.",
    },
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Table_accessibility",
    prerequisites: {
      ar: ["فهم بنية العناصر المتداخلة والفرق بين الدلالة والتخطيط البصري."],
      en: [
        "Understanding of nested HTML structure and separating semantics from layout.",
      ],
    },
    objectives: {
      ar: [
        "بناء جدول بيانات قياسي يضم `<caption>` و`<thead>` و`<tbody>` و`<tfoot>`.",
        "التمييز بين `<th>` و`<td>` واستخدام سمة `scope` (`col`، `row`، `colgroup`، `rowgroup`).",
        "دمج الخلايا عبر `colspan` و`rowspan` وربط الجداول متعددة الرؤوس بسمتي `id` و`headers`.",
        "جعل الجداول العريضة متجاوبة عبر حاوية تمرير أفقي متاحة دون استبدال `display: table`.",
      ],
      en: [
        "Build standard data tables with `<caption>`, `<thead>`, `<tbody>`, and `<tfoot>`.",
        "Distinguish `<th>` vs. `<td>` and apply `scope` (`col`, `row`, `colgroup`, `rowgroup`).",
        "Merge cells cleanly with `colspan`/`rowspan` and associate complex multi-level headers via `id` and `headers`.",
        "Make wide tables responsive with an accessible horizontal scroll wrapper without breaking table semantics.",
      ],
    },
    sections: [
      {
        title: {
          ar: "البنية الدلالية للجدول (`caption`، `thead`، `tbody`، `tfoot`)",
          en: "Semantic table anatomy (`caption`, `thead`, `tbody`, `tfoot`)",
        },
        body: {
          ar: "متى يُستخدم `<table>` وكيف تُقسَّم صفوفه إلى رأس وجسم وتذييل ملخَّص.",
          en: "When `<table>` is appropriate and how row groups organize data.",
        },
        paragraphs: {
          ar: [
            "صُمم عنصر **`<table>`** حصريًا لتمثيل **البيانات الجدولية ثنائية الأبعاد** (مثل جداول الدرجات، المقارنات المالية، الجداول الزمنية) حيث ترتبط كل خلية قيمة برأس عمود ورأس صف. استخدام الجداول لتخطيط أعمدة الصفحة كاملة ممارسة تاريخية من التسعينيات تُعد اليوم خطأً جسيمًا يضر بالإتاحة والتجاوب (استخدم CSS Grid وFlexbox للتخطيط).",
            "يبدأ الجدول المتاح بعنصر **`<caption>`** كأول ابن مباشر لـ`<table>` ليسمّي الجدول ويسهل العثور عليه بقارئات الشاشة. ثم تُقسَّم الصفوف (`<tr>`) إلى ثلاث مناطق: **`<thead>`** لرؤوس الأعمدة (يسمح المتصفح بتكرارها في كل صفحة عند الطباعة!)، و**`<tbody>`** لصفوف البيانات الفعلية، و**`<tfoot>`** لصفوف الإجماليات والملخصات.",
          ],
          en: [
            "**`<table>`** exists strictly for **two-dimensional tabular data** (gradebooks, financial comparisons, schedules) where each data cell relates to column and row headers. Using tables for overall page layout is an obsolete 1990s anti-pattern that breaks responsiveness and screen readers (use CSS Grid/Flexbox for layout).",
            "An accessible table opens with **`<caption>`** as its first child to name the dataset. Rows (`<tr>`) are grouped into **`<thead>`** (column headers—repeated automatically across printed pages!), **`<tbody>`** (data rows), and **`<tfoot>`** (totals and summaries).",
          ],
        },
        code: '<table>\n  <caption>توزيع درجات مقرر برمجة الويب</caption>\n  <thead>\n    <tr>\n      <th scope="col">التقييم</th>\n      <th scope="col">الوزن النسبي</th>\n      <th scope="col">الحد الأدنى للنجاح</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope="row">المختبرات الأسبوعية</th>\n      <td>30%</td>\n      <td>18%</td>\n    </tr>\n    <tr>\n      <th scope="row">المشروع النهائي</th>\n      <td>40%</td>\n      <td>24%</td>\n    </tr>\n    <tr>\n      <th scope="row">الاختبار النهائي</th>\n      <td>30%</td>\n      <td>18%</td>\n    </tr>\n  </tbody>\n  <tfoot>\n    <tr>\n      <th scope="row">المجموع</th>\n      <td>100%</td>\n      <td>60%</td>\n    </tr>\n  </tfoot>\n</table>',
        expectedOutput: "جدول: توزيع درجات مقرر برمجة الويب\nالتقييم | الوزن النسبي | الحد الأدنى للنجاح\nالمختبرات الأسبوعية | 30% | 18%\nالمشروع النهائي | 40% | 24%\nالاختبار النهائي | 30% | 18%\nالمجموع | 100% | 60%",
      },
      {
        title: {
          ar: "ربط الرؤوس بالخلايا: `scope` مقابل `headers` و`id` ودمج الخلايا",
          en: "Header-to-cell association: `scope` vs. `headers`/`id` and cell spanning",
        },
        body: {
          ar: "كيف تقرأ قارئات الشاشة الخلية الواحدة مقرونةً بعناوين صفها وعمودها بدقة.",
          en: "How screen readers announce row and column context as users navigate cell by cell.",
        },
        paragraphs: {
          ar: [
            'عندما يتنقل مستخدم كفيف داخل جدول بالأسهم، يقرأ قارئ الشاشة مثلًا: «المشروع النهائي، الوزن النسبي: 40%». يحدث هذا الربط الدقيق بفضل تمييز خلايا الرؤوس بـ**`<th>`** وتحديد نطاقها عبر **`scope="col"`** لرأس العمود، و**`scope="row"`** لرأس الصف.',
            'عند دمج عدة أعمدة عبر **`colspan`** أو عدة صفوف عبر **`rowspan`** (مثل عنوان رئيسي «الفصل الأول» يمتد فوق عمودي «الاختبار» و«المشروع»)، استخدم `scope="colgroup"` أو `scope="rowgroup"` على الرأس المدمج. أما في الجداول بالغة التعقيد ذات المستويات المتداخلة، فاربط كل خلية `<td>` صراحةً بمعرفات رؤوسها عبر **`headers="h-term1 h-exam"`** المطابقة لسمات `id` في خلايا `<th>`.',
          ],
          en: [
            'As a screen-reader user moves cell by cell, assistive tech announces context like \'Final Project, Weight: 40%\'. This works reliably when headers use **`<th>`** paired with **`scope="col"`** for columns and **`scope="row"`** for rows.',
            'When merging columns with **`colspan`** or rows with **`rowspan`**, mark group headers with `scope="colgroup"` or `scope="rowgroup"`. For deeply nested multi-tier headers, explicitly bind each `<td>` to its header `id`s using **`headers="h-term1 h-exam"`**.',
          ],
        },
        code: '<table>\n  <caption>مقارنة نتائج الفصول الدراسية</caption>\n  <thead>\n    <tr>\n      <th id="student" rowspan="2">الطالب</th>\n      <th id="term1" colspan="2" scope="colgroup">الفصل الأول</th>\n    </tr>\n    <tr>\n      <th id="t1-lab" scope="col">المختبر</th>\n      <th id="t1-exam" scope="col">الاختبار</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th id="s-noor" scope="row">نور</th>\n      <td headers="s-noor term1 t1-lab">28</td>\n      <td headers="s-noor term1 t1-exam">29</td>\n    </tr>\n  </tbody>\n</table>',
        expectedOutput: "جدول: مقارنة نتائج الفصول الدراسية\nالطالب | الفصل الأول (المختبر | الاختبار)\nنور | 28 | 29",
        callout: {
          kind: "tip",
          title: {
            ar: "التجاوب الآمن للجداول العريضة على الهاتف",
            en: "Making wide tables responsive safely on mobile",
          },
          body: {
            ar: 'غلّف الجدول بحاوية `<div role="region" aria-labelledby="table-title" tabindex="0" style="overflow-x: auto">`. وجود `tabindex="0"` يمكّن مستخدمي لوحة المفاتيح من التمرير الأفقي بالأسهم، مع بقاء دلالات `<table>` سليمة تمامًا.',
            en: 'Wrap wide tables in `<div role="region" aria-labelledby="table-title" tabindex="0" style="overflow-x: auto">`. Adding `tabindex="0"` lets keyboard users scroll horizontally while preserving native table semantics.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تغيير display على table/tr/td إلى block أو grid دون إعادة الأدوار",
          en: "Changing display on table/tr/td to block or grid breaks accessibility",
        },
        body: {
          ar: "تطبيق `display: block` أو `display: flex` على `<table>` أو `<tr>` يُزيل أدوار الجدول من شجرة الإتاحة في معظم المتصفحات! حافظ على الجدول قياسيًا واستخدم حاوية تمرير أفقي.",
          en: "Setting `display: block` or `flex` on `<table>` or `<tr>` strips native table semantics from the Accessibility Tree in many browsers. Keep standard table display inside a scrollable wrapper.",
        },
      },
    ],
    exercise: {
      ar: "أنشئ جدول مقارنة لثلاث خوارزميات فرز يتضمن `<caption>` و`<thead>` و`<tbody>` ورؤوس صفوف وأعمدة بـ`scope`.",
      en: "Build a sorting-algorithm comparison table with `<caption>`, `<thead>`, `<tbody>`, and properly scoped row and column headers.",
    },
    exercises: [
      {
        title: {
          ar: "جدول مقارنة تعقيد الخوارزميات بإتاحة كاملة",
          en: "Algorithm complexity comparison table with full accessibility",
        },
        prompt: {
          ar: "اكتب جدول HTML يقارن بين `Merge Sort` و`Quick Sort` و`Insertion Sort` من حيث أسوأ حالة ومتوسط حالة واستهلاك الذاكرة، ضمن حاوية تمرير متاحة للوحة المفاتيح.",
          en: "Build an HTML table comparing `Merge Sort`, `Quick Sort`, and `Insertion Sort` across average time, worst-case time, and space complexity inside a keyboard-scrollable region.",
        },
        requirements: {
          ar: [
            'حاوية تمرير مع `tabindex="0"` و`role="region"`.',
            "`<caption>` واضح و`<thead>` و`<tbody>`.",
            'سمة `scope="col"` على رؤوس الأعمدة و`scope="row"` على أسماء الخوارزميات.',
            "استخدام `<sup>` للأُس الرياضي في `O(n²)`.",
          ],
          en: [
            'Scrollable wrapper with `tabindex="0"` and `role="region"`.',
            "Clear `<caption>`, `<thead>`, and `<tbody>`.",
            '`scope="col"` on column headers and `scope="row"` on algorithm names.',
            "`<sup>` for the mathematical exponent in `O(n²)`.",
          ],
        },
        hint: {
          ar: 'تذكّر أن اسم الخوارزمية في العمود الأول يُكتب بـ`<th scope="row">` وليس `<td>`.',
          en: 'Remember to mark each algorithm name in the first column with `<th scope="row">` rather than `<td>`.',
        },
        solution: {
          language: "HTML",
          code: '<div role="region" aria-labelledby="sort-table-cap" tabindex="0" style="overflow-x: auto">\n  <table>\n    <caption id="sort-table-cap">مقارنة التعقيد الزمني والمكاني لخوارزميات الفرز</caption>\n    <thead>\n      <tr>\n        <th scope="col">الخوارزمية</th>\n        <th scope="col">متوسط الزمن</th>\n        <th scope="col">أسوأ زمن</th>\n        <th scope="col">الذاكرة الإضافية</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <th scope="row">Merge Sort</th>\n        <td dir="ltr">O(n log n)</td>\n        <td dir="ltr">O(n log n)</td>\n        <td dir="ltr">O(n)</td>\n      </tr>\n      <tr>\n        <th scope="row">Quick Sort</th>\n        <td dir="ltr">O(n log n)</td>\n        <td dir="ltr">O(n<sup>2</sup>)</td>\n        <td dir="ltr">O(log n)</td>\n      </tr>\n      <tr>\n        <th scope="row">Insertion Sort</th>\n        <td dir="ltr">O(n<sup>2</sup>)</td>\n        <td dir="ltr">O(n<sup>2</sup>)</td>\n        <td dir="ltr">O(1)</td>\n      </tr>\n    </tbody>\n  </table>\n</div>',
          explanation: {
            ar: 'كل خلية تعقيد ترتبط تلقائيًا باسم الخوارزمية (رأس الصف) ونوع المقياس (رأس العمود)، بينما يضمن `dir="ltr"` قراءة التعبيرات الرياضية بشكل سليم داخل الجدول العربي.',
            en: 'Every complexity cell associates cleanly with both its row algorithm and column metric, while `dir="ltr"` keeps Big-O notation properly oriented inside an RTL table.',
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "استخدم `<table>` للبيانات الجدولية فقط، وابدأه بـ`<caption>`، وقسّمه إلى `<thead>` و`<tbody>` و`<tfoot>`.",
        'حدّد `scope="col"` و`scope="row"` على `<th>`، واستخدم `headers`/`id` في الجداول المعقدة متعددة المستويات.',
        'اجعل الجداول متجاوبة عبر حاوية تمرير أفقي متاحة (`tabindex="0"`) بدل تغيير `display`.',
      ],
      en: [
        "Use `<table>` exclusively for tabular data, opening with `<caption>` and grouping with `<thead>`/`<tbody>`/`<tfoot>`.",
        'Use `scope="col"`/`scope="row"` on `<th>`, and `headers`/`id` for complex multi-level tables.',
        "Support mobile via a keyboard-focusable horizontal scroll container rather than overriding table `display`.",
      ],
    },
    glossary: [
      {
        term: "Tabular Data",
        definition: {
          ar: "بيانات منظمة في بعدين (صفوف وأعمدة) حيث يستمد كل رقم أو قيمة معناه من تقاطع رأس الصف ورأس العمود.",
          en: "Two-dimensional data organized in rows and columns where each cell derives meaning from intersecting headers.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "ما العنصر الصحيح لتسمية جدول بيانات كأول ابن مباشر لـ`<table>`؟",
        questionEn:
          "Which element names a data table as the first direct child of `<table>`?",
        optionsAr: [
          "`<legend>`",
          "`<caption>`",
          "`<figcaption>`",
          "`<summary>`",
        ],
        optionsEn: [
          "`<legend>`",
          "`<caption>`",
          "`<figcaption>`",
          "`<summary>`",
        ],
        answer: 1,
        explanationAr:
          "`<caption>` هو العنوان الدلالي الرسمي لـ`<table>`، بينما `<legend>` لـ`<fieldset>` و`<figcaption>` لـ`<figure>`.",
        explanationEn:
          "`<caption>` names a `<table>`; `<legend>` belongs to `<fieldset>`, `<figcaption>` to `<figure>`, and `<summary>` to `<details>`.",
      },
      {
        questionAr:
          'ما فائدة السمة `scope="row"` على خلية `<th>` في أول عمود من الصف؟',
        questionEn:
          'What does `scope="row"` accomplish on a `<th>` in the first column of a row?',
        optionsAr: [
          "دمج خلايا الصف معًا",
          "إخبار قارئات الشاشة أن هذه الخلية تمثل عنوانًا لكل خلايا البيانات في نفس الصف",
          "تثبيت الصف عند التمرير",
          "تلوين خلفية الصف تلقائيًا",
        ],
        optionsEn: [
          "Merges cells across the row",
          "Tells screen readers this cell is the header for every data cell in the same row",
          "Makes the row sticky on scroll",
          "Automatically styles the row background",
        ],
        answer: 1,
        explanationAr:
          'توضّح `scope="row"` اتجاه العلاقة الدلالية فتقرأ التقنيات المساعدة عنوان الصف مع كل خلية بيانات فيه. أما دمج الخلايا فوظيفة colspan لا علاقة لها بالعلاقة الدلالية.',
        explanationEn:
          '`scope="row"` establishes the header relationship so assistive technologies announce the row header alongside each data cell. Merging cells is the job of colspan, unrelated to the semantic relationship.',
      },
      {
        questionAr:
          "في الجداول المعقدة ذات مستويات متعددة من الرؤوس المدمجة، أي آلية تضمن أدق ربط بين `<td>` ورؤوسها؟",
        questionEn:
          "In complex tables with multi-level merged headers, which mechanism guarantees exact `<td>`-to-header binding?",
        optionsAr: [
          "إضافة `title` على كل خلية",
          "إعطاء كل `<th>` سمة `id` فريدة وذكر معرفاتها في سمة `headers` على `<td>`",
          "تكرار `<caption>` داخل كل صف",
          "تغيير `display: grid` على الجدول",
        ],
        optionsEn: [
          "Adding a `title` attribute to every cell",
          "Giving each `<th>` a unique `id` and listing them in the `headers` attribute of `<td>`",
          "Repeating `<caption>` inside every row",
          "Setting `display: grid` on the table",
        ],
        answer: 1,
        explanationAr:
          "الربط الصريح عبر `id` و`headers` يزيل أي غموض في الجداول متعددة المستويات عند استخدام `colspan` و`rowspan` معًا.",
        explanationEn:
          "Explicit `id` + `headers` association removes all ambiguity when multi-tier `colspan` and `rowspan` headers intersect.",
      },
      {
        questionAr:
          "ما أفضل طريقة لجعل جدول عريض قابلًا للقراءة على شاشات الهواتف دون كسر الإتاحة؟",
        questionEn:
          "What is the best way to make a wide table readable on mobile without breaking accessibility?",
        optionsAr: [
          "تطبيق `display: block` على `<tr>` و`<td>`",
          "تحويل الجدول إلى صورة PNG",
          'تغليف الجدول بحاوية `overflow-x: auto` قابلة للتركيز (`tabindex="0"`) مع الإبقاء على بنية `<table>`',
          "حذف رؤوس الأعمدة على الهاتف",
        ],
        optionsEn: [
          "Apply `display: block` to `<tr>` and `<td>`",
          "Export the table as a PNG image",
          'Wrap the table in a keyboard-focusable (`tabindex="0"`) `overflow-x: auto` container while preserving `<table>` semantics',
          "Hide column headers on mobile",
        ],
        answer: 2,
        explanationAr:
          "حاوية التمرير المتاحة للوحة المفاتيح تحافظ على كامل شجرة إتاحة الجدول وتتيح القراءة السلسة على الشاشات الصغيرة.",
        explanationEn:
          "A focusable horizontal scroll container preserves full table accessibility semantics while accommodating small screens.",
      },
    ],
  },
  {
    slug: "forms-buttons",
    title: {
      ar: "النماذج والأزرار والتحقق وأمن إرسال البيانات",
      en: "HTML forms, buttons, validation, and submission security",
    },
    description: {
      ar: "بناء نماذج تفاعلية احترافية: `GET` مقابل `POST`، الربط الإلزامي بين `<label>` و`<input>`، أنواع الحقول و`autocomplete`، التحقق الأصلي (`Constraint Validation`)، وأمن النماذج ضد `CSRF` وتجاوز التحقق على العميل.",
      en: "Engineering production HTML forms: `GET` vs. `POST`, explicit `<label>` association, input types and `autocomplete`, native `Constraint Validation`, and form security (server-side validation & `CSRF`).",
    },
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms",
    prerequisites: {
      ar: [
        "فهم السمات المنطقية (`required`، `disabled`) والمعرفات الفريدة `id`.",
      ],
      en: [
        "Understanding of Boolean attributes (`required`, `disabled`) and unique `id` values.",
      ],
    },
    objectives: {
      ar: [
        "اختيار طريقة الإرسال المناسبة (`GET` للاستعلامات مقابل `POST` لتغيير الحالة أو البيانات الحساسة).",
        "ربط كل عنصر إدخال بتسمية `<label>` واضحة وتجميع الخيارات المترابطة بـ`<fieldset>` و`<legend>`.",
        "توظيف أنواع `<input>` الحديثة وسمات `autocomplete` و`inputmode` لتحسين تجربة الهواتف ومديري كلمات المرور.",
        "التمييز بين أنواع `<button>` الثلاثة (`submit`، `button`، `reset`) وفهم لماذا لا يغني تحقق HTML عن التحقق على الخادم.",
      ],
      en: [
        "Choose the right HTTP method (`GET` for idempotent queries vs. `POST` for mutations and sensitive payloads).",
        "Associate every control with an explicit `<label>` and group related controls via `<fieldset>` and `<legend>`.",
        "Leverage modern `<input>` types, `autocomplete`, and `inputmode` for mobile keyboards and password managers.",
        "Distinguish `<button>` types (`submit`, `button`, `reset`) and explain why client-side HTML validation never replaces server-side validation.",
      ],
    },
    sections: [
      {
        title: {
          ar: "عنصر `<form>` وطرق الإرسال (`GET` مقابل `POST`) وسمة `name`",
          en: "The `<form>` element, `GET` vs. `POST`, and the `name` attribute",
        },
        body: {
          ar: "كيف تُجمَّع الحقول وتُرسل إلى الخادم ولماذا تُمنع `GET` مع كلمات المرور.",
          en: "How form controls serialize payloads and why sensitive data must never use `GET`.",
        },
        paragraphs: {
          ar: [
            'يحدّد **`<form action="..." method="...">`** وجهة إرسال البيانات وطريقة HTTP المستخدمة. كل حقل داخل النموذج يحتاج سمة **`name`** ليُدرج ضمن البيانات المرسلة (`name=value`)؛ أي حقل بلا `name` (أو يحمل `disabled`) لا يُرسل للخادم إطلاقًا!',
            'تُستخدم **`method="get"`** فقط للعمليات الآمنة القابلة للتكرار والحفظ في المفضلة مثل مربعات البحث والفلاتر؛ لأن القيم تُلحق مباشرةً برابط URL (`/search?q=html`). أما **`method="post"`** فتضع البيانات داخل جسم الطلب (`Request Body`) وهي الإلزامية لأي عملية تُنشئ أو تعدّل بيانات أو تحتوي معلومات حساسة ككلمات المرور.',
            'وعند رفع ملفات عبر `<input type="file">`، يجب إضافة **`enctype="multipart/form-data"`** مع `method="post"` وإلا سيُرسل اسم الملف فقط دون محتواه.',
          ],
          en: [
            '**`<form action="..." method="...">`** specifies where and how the browser submits data. Every control requires a **`name`** attribute to be included in the submitted payload; controls without `name` (or marked `disabled`) are omitted entirely.',
            'Use **`method="get"`** strictly for safe, bookmarkable queries like search and filters, since values append to the URL (`/search?q=html`). Use **`method="post"`**—which sends data in the HTTP request body—for all state mutations and any sensitive fields such as passwords.',
            'When uploading files via `<input type="file">`, you must set **`enctype="multipart/form-data"`** with `method="post"`, or only the filename string is transmitted.',
          ],
        },
        code: '<form action="/api/enroll" method="post">\n  <label for="full-name">الاسم الكامل</label>\n  <input id="full-name" name="fullName" type="text" autocomplete="name" required>\n\n  <label for="email">البريد الإلكتروني</label>\n  <input id="email" name="email" type="email" autocomplete="email" required>\n\n  <button type="submit">تأكيد التسجيل</button>\n</form>',
        expectedOutput: "[يظهر] الاسم الكامل [حقل] / البريد الإلكتروني [حقل] [تأكيد التسجيل]\nالإرسال ← POST إلى /api/enroll بـfullName وemail\nحقل فارغ ← رسالة تحقق أصلية تمنع الإرسال",
        callout: {
          kind: "security",
          title: {
            ar: "قواعد أمنية غير قابلة للتفاوض في النماذج",
            en: "Non-negotiable form security rules",
          },
          body: {
            ar: "1) **التحقق على الخادم إلزامي دائمًا:** يمكن لأي مهاجم فتح DevTools وإزالة `required` أو `maxlength` أو إرسال طلب HTTP مباشر؛ تحقق HTML مجرد تحسين لتجربة المستخدم. 2) **الحماية من `CSRF`:** يجب أن تحمل نماذج `POST` التي تعدّل حالة المستخدم رمز `CSRF Token` يُتحقق منه على الخادم (كما يوفر Django تلقائيًا عبر `{% csrf_token %}`). 3) **لا تستخدم `GET` لكلمات المرور** حتى لا تُسجَّل في سجل المتصفح وملفات Logs للخادم.",
            en: "1) **Always validate on the server:** anyone can strip `required` or `maxlength` in DevTools or send raw HTTP requests—HTML validation is UX only. 2) **Defend against `CSRF`:** state-changing `POST` forms need server-verified CSRF tokens (built into Django via `{% csrf_token %}`). 3) **Never submit passwords via `GET`**, which exposes them in browser history and server logs.",
          },
        },
      },
      {
        title: {
          ar: "إتاحة التسميات (`<label>`) والمجموعات (`<fieldset>`) وأنواع الأزرار",
          en: "Accessible `<label>` binding, `<fieldset>` grouping, and `<button>` types",
        },
        body: {
          ar: "لماذا لا يغني `placeholder` عن `<label>` ولماذا يجب تحديد `type` لكل زر داخل النموذج.",
          en: "Why `placeholder` cannot replace `<label>` and why explicit button `type` prevents accidental submits.",
        },
        paragraphs: {
          ar: [
            'يربط **`<label for="field-id">`** التسمية بالحقل المطابق لـ`id`. يمنحك هذا فائدتين فوريتين: تقرأ قارئات الشاشة التسمية عند التركيز على الحقل، والنقر على النص نفسه يُفعّل الحقل (وهو أمر بالغ الأهمية لصناديق الاختيار الصغيرة `checkbox` و`radio`). **لا تعتمد على `placeholder` وحده بدل `<label>`** لأنه يختفي فور البدء بالكتابة وتباينه اللوني ضعيف.',
            "لمجموعات خيارات `radio` أو `checkbox` المترابطة، يجمع **`<fieldset>`** الحقول ويشرح **`<legend>`** سؤال المجموعة بأكملها، كما يربط **`aria-describedby`** الحقل برسائل المساعدة أو الخطأ.",
            'انتبه لقيمة `type` الافتراضية في **`<button>`**: إذا لم تكتب `type` على زر داخل `<form>`، فالقيمة الافتراضية هي **`type="submit"`**! لذا اكتب دائمًا `type="button"` لأي زر إضافي (مثل «إظهار كلمة المرور» أو «إلغاء») حتى لا يُرسل النموذج بالخطأ.',
          ],
          en: [
            '**`<label for="field-id">`** binds text to the matching control `id`, letting screen readers announce the field and expanding the clickable hit target (crucial for checkboxes and radios). **Never substitute `placeholder` for `<label>`**: placeholders vanish as soon as typing begins and typically fail color contrast.',
            "Group related `radio` or `checkbox` controls inside **`<fieldset>`** titled by **`<legend>`**, and wire helper or error messages with **`aria-describedby`**.",
            "Watch **`<button>`** defaults: inside a `<form>`, a `<button>` with no `type` defaults to **`type=\"submit\"`**! Always specify `type=\"button\"` on secondary actions (such as 'Show password' or 'Cancel') to prevent accidental form submissions.",
          ],
        },
        code: '<fieldset>\n  <legend>اختر مسارك المفضل</legend>\n  <label>\n    <input type="radio" name="track" value="frontend" required>\n    تطوير الواجهات الأمامية\n  </label>\n  <label>\n    <input type="radio" name="track" value="backend">\n    تطوير الأنظمة الخلفية\n  </label>\n</fieldset>\n\n<button type="button">معاينة الخطة</button>\n<button type="submit">حفظ الاختيار</button>',
        expectedOutput: "اختر مسارك المفضل\n( ) تطوير الواجهات الأمامية  ( ) تطوير الأنظمة الخلفية\n[معاينة الخطة] [حفظ الاختيار]",
        table: {
          title: {
            ar: "أنواع `<input>` الحديثة وسمات تجربة المستخدم",
            en: "Modern `<input>` types and ergonomics attributes",
          },
          headers: {
            ar: ["النوع / السمة", "الميزة العملية", "مثال"],
            en: ["Type / Attribute", "Practical benefit", "Example"],
          },
          rows: [
            {
              cellsAr: [
                '`type="email"`',
                "لوحة مفاتيح بها `@` على الهاتف + تحقق صيغة أساسي",
                '`type="email" autocomplete="email"`',
              ],
              cellsEn: [
                '`type="email"`',
                "Mobile `@` keyboard + basic format check",
                '`type="email" autocomplete="email"`',
              ],
            },
            {
              cellsAr: [
                '`type="password"`',
                "إخفاء الأحرف + تكامل مع مديري كلمات المرور",
                '`autocomplete="new-password" minlength="12"`',
              ],
              cellsEn: [
                '`type="password"`',
                "Masked entry + password manager support",
                '`autocomplete="new-password" minlength="12"`',
              ],
            },
            {
              cellsAr: [
                '`inputmode="numeric"`',
                'لوحة أرقام على الهاتف لرموز التحقق والبطاقات دون أسهم `type="number"`',
                '`type="text" inputmode="numeric" pattern="[0-9]{6}"`',
              ],
              cellsEn: [
                '`inputmode="numeric"`',
                'Numeric mobile keypad for OTP/IDs without `type="number"` quirks',
                '`type="text" inputmode="numeric" pattern="[0-9]{6}"`',
              ],
            },
            {
              cellsAr: [
                "`readonly` مقابل `disabled`",
                "`readonly` يُرسل للخادم ويمكن نسخه؛ `disabled` لا يُرسل ولا يقبل التركيز",
                "`readonly` لرقم مرجعي ثابت",
              ],
              cellsEn: [
                "`readonly` vs. `disabled`",
                "`readonly` submits and is focusable; `disabled` is excluded from submission",
                "`readonly` for fixed reference IDs",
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
          ar: 'استخدام type="number" لأرقام الهواتف أو رموز التحقق OTP',
          en: 'Using type="number" for phone numbers or OTP codes',
        },
        body: {
          ar: '`type="number"` مخصص للكميات الحسابية فقط؛ فهو يحذف الأصفار البادئة (مثل `00967` أو `012345`) ويقبل الحرف `e` (للترميز العلمي) ويغيّر الرقم بالخطأ عند التمرير بعجلة الفأرة! استخدم `type="tel"` للهاتف و`type="text" inputmode="numeric"` لرموز OTP.',
          en: '`type="number"` is for arithmetic quantities: it strips leading zeros (`012345`), accepts `e`, and mutates values on mouse-wheel scroll. Use `type="tel"` for phone numbers and `type="text" inputmode="numeric"` for OTPs.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: 'نسيان type="button" على أزرار غير الإرسال داخل <form>',
          en: 'Forgetting type="button" on non-submit buttons inside a <form>',
        },
        body: {
          ar: "أي `<button>` بدون `type` داخل `<form>` يعمل تلقائيًا كزر إرسال (`submit`)، مما يسبب إرسال النموذج فور الضغط على زر «إغلاق» أو «إظهار كلمة المرور».",
          en: "Any `<button>` without an explicit `type` inside `<form>` defaults to `submit`, causing 'Cancel' or 'Toggle password' buttons to submit the form unexpectedly.",
        },
      },
    ],
    exercise: {
      ar: "ابنِ نموذج تسجيل متكاملًا باستخدام `POST` و`<label>` صريح و`autocomplete` و`<fieldset>` ورسالة مساعدة مرتبطة بـ`aria-describedby` وزرين محددي النوع.",
      en: "Build a complete `POST` registration form with explicit `<label>`s, `autocomplete`, `<fieldset>`, `aria-describedby` hints, and explicitly typed buttons.",
    },
    exercises: [
      {
        title: {
          ar: "بناء نموذج إنشاء حساب آمن ومتاح بالكامل",
          en: "Build a secure, WCAG-compliant sign-up form",
        },
        prompt: {
          ar: "صمّم نموذج HTML لتسجيل متعلم جديد يشمل الاسم، البريد الإلكتروني، كلمة مرور بحد أدنى 12 محرفًا مع نص إرشادي مرتبط بـ`aria-describedby`، واختيار لغة الواجهة داخل `<fieldset>`.",
          en: "Author an HTML sign-up form capturing name, email, a 12+ character password with an `aria-describedby` hint, and preferred UI language inside a `<fieldset>`.",
        },
        requirements: {
          ar: [
            '`method="post"` مع سمة `name` لكل حقل.',
            'وسم `<label for="...">` لكل حقل مع `autocomplete` مناسب (`name`، `email`، `new-password`).',
            "`aria-describedby` يربط حقل كلمة المرور بنص الشروط.",
            'زران: `type="button"` للإلغاء و`type="submit"` لإنشاء الحساب.',
          ],
          en: [
            '`method="post"` and a `name` attribute on every field.',
            'Explicit `<label for="...">` and appropriate `autocomplete` (`name`, `email`, `new-password`).',
            "`aria-describedby` linking the password input to its policy text.",
            'Two explicitly typed buttons: `type="button"` and `type="submit"`.',
          ],
        },
        hint: {
          ar: 'أعطِ فقرة إرشاد كلمة المرور `id="password-hint"` ثم مرّر `aria-describedby="password-hint"` في `<input>`.',
          en: 'Give the password hint paragraph `id="password-hint"` and reference it via `aria-describedby="password-hint"` on the `<input>`.',
        },
        solution: {
          language: "HTML",
          code: '<form action="/api/auth/register" method="post">\n  <div>\n    <label for="reg-name">الاسم الكامل</label>\n    <input id="reg-name" name="fullName" type="text" autocomplete="name" required>\n  </div>\n\n  <div>\n    <label for="reg-email">البريد الإلكتروني</label>\n    <input id="reg-email" name="email" type="email" autocomplete="email" required>\n  </div>\n\n  <div>\n    <label for="reg-password">كلمة المرور</label>\n    <input\n      id="reg-password"\n      name="password"\n      type="password"\n      autocomplete="new-password"\n      minlength="12"\n      aria-describedby="password-hint"\n      required\n    >\n    <p id="password-hint">استخدم 12 محرفًا على الأقل من حروف وأرقام ورموز.</p>\n  </div>\n\n  <fieldset>\n    <legend>لغة الواجهة المفضلة</legend>\n    <label><input type="radio" name="locale" value="ar" checked> العربية</label>\n    <label><input type="radio" name="locale" value="en"> English</label>\n  </fieldset>\n\n  <div>\n    <button type="button">إلغاء</button>\n    <button type="submit">إنشاء الحساب</button>\n  </div>\n</form>',
          explanation: {
            ar: "يطبّق النموذج كل ركائز الإتاحة والأمن على مستوى HTML: `POST`، تسميات صريحة، `autocomplete` لمديري كلمات المرور، `aria-describedby`، وأنواع أزرار صريحة.",
            en: "The form implements core HTML security and accessibility patterns: `POST`, explicit labels, password-manager `autocomplete`, `aria-describedby`, and explicit button types.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "استخدم `GET` للبحث والاستعلامات الآمنة، و`POST` لأي تغيير حالة أو بيانات حساسة (مع حماية CSRF).",
        "التحقق في HTML يحسّن تجربة المستخدم فقط ولا يغني أبدًا عن التحقق الصارم على الخادم.",
        'كل حقل يحتاج `<label>` صريحًا و`name` لإرساله، وكل زر غير إرسال داخل `<form>` يحتاج `type="button"`.',
      ],
      en: [
        "Use `GET` for safe bookmarkable queries and `POST` (with CSRF protection) for mutations or sensitive data.",
        "HTML validation enhances UX only—never skip authoritative server-side validation.",
        'Every input needs an explicit `<label>` and `name`, and non-submit buttons inside `<form>` require `type="button"`.',
      ],
    },
    glossary: [
      {
        term: "CSRF (Cross-Site Request Forgery)",
        definition: {
          ar: "هجوم يخدع متصفح المستخدم المسجّل لإرسال طلب `POST` غير مقصود إلى موقع يثق به؛ وتُمنع باستخدام رموز تحقق (`CSRF Tokens`) وسياسات `SameSite` للكوكيز.",
          en: "An attack tricking an authenticated browser into submitting an unintended request; mitigated via server-verified CSRF tokens and `SameSite` cookies.",
        },
      },
      {
        term: "Constraint Validation",
        definition: {
          ar: 'آلية التحقق المدمجة في المتصفح لسمات HTML مثل `required` و`minlength` و`pattern` و`type="email"`.',
          en: 'The browser\'s built-in validation engine for attributes like `required`, `minlength`, `pattern`, and `type="email"`.',
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "لماذا لا يجوز الاعتماد على سمات `required` و`pattern` في HTML وحدها لحماية الخادم؟",
        questionEn:
          "Why can you never rely solely on HTML's `required` and `pattern` attributes to protect the server?",
        optionsAr: [
          "لأنها لا تعمل في المتصفحات الحديثة",
          "لأن أي مستخدم يستطيع تعديل HTML في DevTools أو إرسال طلب HTTP مباشر يتجاوز المتصفح تمامًا",
          "لأنها تعمل مع `GET` فقط",
          "لأنها تبطّئ استجابة المتصفح",
        ],
        optionsEn: [
          "Because modern browsers dropped support for them",
          "Because any user can strip them in DevTools or send a raw HTTP request bypassing the browser completely",
          "Because they only work with `GET` forms",
          "Because they slow down browser rendering",
        ],
        answer: 1,
        explanationAr:
          "كل ما يعمل في المتصفح يقع تحت سيطرة المستخدم؛ لذا فالتحقق على العميل لتجربة المستخدم فقط بينما التحقق الأمني الحقيقي مكانه الخادم.",
        explanationEn:
          "Anything running in the browser is user-controlled; client-side validation is for UX, while security validation must always live on the server.",
      },
      {
        questionAr:
          "ما السلوك الافتراضي للوسم `<button>إلغاء</button>` عند وضعه داخل `<form>` دون تحديد `type`؟",
        questionEn:
          "What is the default behavior of `<button>Cancel</button>` inside a `<form>` when `type` is omitted?",
        optionsAr: [
          "لا يفعل شيئًا حتى يُربط بـJavaScript",
          "يمسح جميع الحقول كـ`reset`",
          'يعمل كزر إرسال (`type="submit"`) ويُرسل النموذج!',
          "يُغلق النافذة الحالية",
        ],
        optionsEn: [
          "Does nothing until wired with JavaScript",
          "Resets all form inputs",
          'Acts as `type="submit"` and submits the form!',
          "Closes the current window",
        ],
        answer: 2,
        explanationAr:
          'حسب مواصفة HTML، القيمة الافتراضية لـ`<button>` هي `submit`؛ لذا يجب كتابة `type="button"` للأزرار غير المرسِلة. أما reset فلا يحدث إلا بسمة type="reset" الصريحة.',
        explanationEn:
          'By HTML specification, `<button>` defaults to `submit`; explicitly add `type="button"` for non-submitting buttons. Reset only happens with an explicit type="reset".',
      },
      {
        questionAr:
          "ما الفرق العملي عند إرسال النموذج بين حقل `readonly` وحقل `disabled`؟",
        questionEn:
          "What is the submission difference between a `readonly` input and a `disabled` input?",
        optionsAr: [
          "كلاهما لا يُرسل للخادم",
          "`readonly` تُرسل قيمته مع النموذج ويقبل التركيز، بينما `disabled` لا تُرسل قيمته ولا يقبل التركيز",
          "`disabled` يمكن تعديله بـTab فقط",
          "لا يوجد فرق بينهما",
        ],
        optionsEn: [
          "Neither is submitted to the server",
          "`readonly` is focusable and included in form submission, while `disabled` is neither focusable nor submitted",
          "`disabled` can still be edited via keyboard",
          "There is no difference",
        ],
        answer: 1,
        explanationAr:
          "الحقول المعطّلة (`disabled`) تُستبعد من حمولة الإرسال ومن تسلسل `Tab`، بخلاف `readonly`.",
        explanationEn:
          "`disabled` controls are excluded from form submission and keyboard tab order, whereas `readonly` controls remain focusable and submitted.",
      },
      {
        questionAr:
          "ما الصيغة الأنسب لحقل رمز تحقق مؤقت (OTP) من 6 أرقام قد يبدأ بصفر مثل `048219`؟",
        questionEn:
          "Which markup is best for a 6-digit OTP code that may start with a zero such as `048219`?",
        optionsAr: [
          '`<input type="number" max="999999">`',
          '`<input type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}">`',
          '`<input type="range">`',
          '`<input type="search">`',
        ],
        optionsEn: [
          '`<input type="number" max="999999">`',
          '`<input type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}">`',
          '`<input type="range">`',
          '`<input type="search">`',
        ],
        answer: 1,
        explanationAr:
          '`type="text"` مع `inputmode="numeric"` يحفظ الأصفار البادئة ويفتح لوحة الأرقام على الهاتف ويدعم التعبئة التلقائية لرسائل SMS عبر `autocomplete="one-time-code"`. أما type="number" فيحذف الصفر البادئ ويضيف أسهم زيادة لا تناسب رمز تحقق.',
        explanationEn:
          '`type="text"` with `inputmode="numeric"` preserves leading zeros, opens the numeric keypad, and enables SMS autofill via `autocomplete="one-time-code"`. type="number" drops the leading zero and adds spinner arrows unsuited to a verification code.',
      },
    ],
  },
  {
    slug: "document-semantics",
    title: {
      ar: "بنية الصفحة الدلالية ومعالم الإتاحة (Landmarks)",
      en: "Semantic page architecture and ARIA landmarks",
    },
    description: {
      ar: "استبدال «حساء الـdiv» ببنية دلالية صافية: كيف تتحول `<header>` و`<nav>` و`<main>` و`<article>` و`<section>` و`<aside>` و`<footer>` إلى معالم تنقل مباشرة لقارئات الشاشة ومحركات البحث.",
      en: "Replacing 'div soup' with clean landmark architecture: how `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, and `<footer>` map directly to screen-reader landmarks and SEO structure.",
    },
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents",
    prerequisites: {
      ar: ["إتقان هرم العناوين (`h1`–`h6`) والقوائم والروابط."],
      en: ["Familiarity with heading hierarchy (`h1`–`h6`), lists, and links."],
    },
    objectives: {
      ar: [
        "ربط كل عنصر معلم HTML بدوره المكافئ في معيار ARIA (`banner`، `navigation`، `main`، `complementary`، `contentinfo`).",
        "التمييز الدقيق بين `<article>` و`<section>` و`<div>` متى نستخدم كلًا منها.",
        "تمييز المعالم المتكررة (مثل وجود أكثر من `<nav>`) باستخدام `aria-label` أو `aria-labelledby`.",
        "فهم تغيّر دلالة `<header>` و`<footer>` عندما يقعان داخل `<article>` مقارنة بوقوعهما كابنين مباشرين لـ`<body>`.",
      ],
      en: [
        "Map each HTML landmark element to its implicit ARIA role (`banner`, `navigation`, `main`, `complementary`, `contentinfo`).",
        "Distinguish precisely when to choose `<article>`, `<section>`, or `<div>`.",
        "Differentiate repeated landmarks (such as multiple `<nav>` regions) with `aria-label` or `aria-labelledby`.",
        "Explain how `<header>` and `<footer>` landmark roles change when nested inside `<article>` vs. top-level `<body>`.",
      ],
    },
    sections: [
      {
        title: {
          ar: "خريطة معالم الصفحة (`Landmarks`) وأدوار ARIA الضمنية",
          en: "Page landmarks and their implicit ARIA roles",
        },
        body: {
          ar: "كيف تمنح الوسوم الدلالية «خريطة GPS» لمستخدمي التقنيات المساعدة دون كود إضافي.",
          en: "How semantic sectioning tags expose instant navigation landmarks without extra ARIA boilerplate.",
        },
        paragraphs: {
          ar: [
            "عندما تُبنى الصفحة بعناصر `<div>` فقط، تصبح شجرة الإتاحة مسطّحة بلا معالم، فيعجز قارئ الشاشة عن القفز مباشرة إلى المحتوى أو القائمة أو التذييل. أما العناصر الدلالية في HTML5 فتحمل **أدوار معالم (`Landmark Roles`) مدمجة** تفهمها جميع المتصفحات وقارئات الشاشة ومحركات البحث تلقائيًا.",
            "يجب أن تحتوي الصفحة على عنصر **`<main>`** واحد مرئي فقط يضم المحتوى الفريد للصفحة (دون الشريط العلوي والتذييل المتكررين). كما أن **`<header>`** و**`<footer>`** يحملان دوري `banner` و`contentinfo` فقط عندما يكونان على المستوى الأعلى (خارج `<article>` و`<section>` و`<main>` و`<aside>`)، ويمكن استخدامهما أيضًا كرأس أو ذيل داخلي لمقال محدد دون تلويث قائمة معالم الصفحة!",
          ],
          en: [
            "Pages built purely from `<div>` tags flatten the Accessibility Tree, preventing screen-reader users from jumping straight to main content, navigation, or footer. HTML5 sectioning elements carry **built-in Landmark Roles** understood natively by browsers, assistive tech, and search engines.",
            "Every page should expose a single visible **`<main>`** containing its unique primary content (excluding repeated site chrome). Meanwhile, **`<header>`** and **`<footer>`** expose `banner` and `contentinfo` landmark roles only when scoped to the document root (not nested inside `<article>`, `<section>`, `<main>`, or `<aside>`), allowing reuse as internal headers/footers inside individual articles.",
          ],
        },
        code: '<header>\n  <a href="/ar">أكاديمية سند</a>\n  <nav aria-label="التنقل الرئيسي">\n    <ul>\n      <li><a href="/ar/courses">الكورسات</a></li>\n    </ul>\n  </nav>\n</header>\n\n<main id="main-content">\n  <article>\n    <header>\n      <h1>بنية الصفحة الدلالية</h1>\n    </header>\n    <p>محتوى الدرس الأساسي...</p>\n    <footer>آخر تحديث: ديسمبر 2026</footer>\n  </article>\n  <aside aria-label="روابط ذات صلة">\n    <h2>دروس مقترحة</h2>\n  </aside>\n</main>\n\n<footer>\n  <p>© 2026 أكاديمية سند</p>\n</footer>',
        expectedOutput: "أكاديمية سند | الكورسات (تنقّل رئيسي)\nبنية الصفحة الدلالية\nمحتوى الدرس الأساسي...\nآخر تحديث: ديسمبر 2026 | دروس مقترحة\n© 2026 أكاديمية سند",
        table: {
          title: {
            ar: "العناصر الدلالية ودورها الضمني في شجرة الإتاحة",
            en: "Semantic elements and their implicit Accessibility Tree roles",
          },
          headers: {
            ar: ["العنصر", "دور ARIA الضمني", "متى يُستخدم؟"],
            en: ["Element", "Implicit ARIA role", "When to use"],
          },
          rows: [
            {
              cellsAr: [
                "`<header>` (على مستوى الصفحة)",
                "`banner`",
                "شعار الموقع، البحث العام، والتنقل الرئيسي.",
              ],
              cellsEn: [
                "`<header>` (top-level)",
                "`banner`",
                "Site brand, global search, primary navigation.",
              ],
            },
            {
              cellsAr: [
                "`<nav>`",
                "`navigation`",
                "كتل الروابط الملاحية الرئيسية (مع `aria-label` عند التعدد).",
              ],
              cellsEn: [
                "`<nav>`",
                "`navigation`",
                "Major navigation link blocks (label when multiple exist).",
              ],
            },
            {
              cellsAr: [
                "`<main>`",
                "`main`",
                "المحتوى الفريد الرئيسي للصفحة (واحد فقط مرئي).",
              ],
              cellsEn: [
                "`<main>`",
                "`main`",
                "Unique primary content of the page (only one visible).",
              ],
            },
            {
              cellsAr: [
                "`<aside>`",
                "`complementary`",
                "محتوى جانبي داعم يمكن فصله عن المحتوى الرئيسي.",
              ],
              cellsEn: [
                "`<aside>`",
                "`complementary`",
                "Supporting tangential content (sidebar, glossary callout).",
              ],
            },
            {
              cellsAr: [
                "`<footer>` (على مستوى الصفحة)",
                "`contentinfo`",
                "حقوق النشر، روابط السياسات، معلومات الاتصال.",
              ],
              cellsEn: [
                "`<footer>` (top-level)",
                "`contentinfo`",
                "Copyright, policy links, contact metadata.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الفرق الدقيق بين `<article>` و`<section>` و`<div>`",
          en: "Choosing accurately between `<article>`, `<section>`, and `<div>`",
        },
        body: {
          ar: "اختبار عملي حاسم لاختيار الحاوية الصحيحة في كل موضع.",
          en: "A practical decision test for picking the right container every time.",
        },
        paragraphs: {
          ar: [
            "اسأل نفسك ثلاثة أسئلة بالترتيب:\n1) **هل يقف هذا الجزء مستقلًا بذاته لو نُقل إلى نشرة RSS أو أُعيد نشره في صفحة أخرى؟** (مثل مقال مدونة، بطاقة مقرر، تعليق مستخدم، خبر) — إذًا استخدم **`<article>`**.\n2) **هل يمثل تجميعًا موضوعيًا لجزء من محتوى الصفحة ويحمل عنوانًا خاصًا به (`<h2>`–`<h6>`)؟** (مثل قسم «أهداف التعلم» أو «الفصل الثاني») — إذًا استخدم **`<section>`** (وإذا أعطيته اسمًا بـ`aria-labelledby` يصبح معلمًا `region`).\n3) **هل الحاوية موجودة للتنسيق والتخطيط فقط (`Flex`/`Grid`/إطار/خلفية) دون معنى مستقل؟** — إذًا **`<div>`** هو الاختيار الصحيح تمامًا! استخدام `<div>` للتنسيق ليس خطأً؛ الخطأ هو استخدامه بدل `<nav>` أو `<main>` أو `<button>`.",
          ],
          en: [
            "Apply a three-step decision test:\n1) **Does this content make sense completely on its own if syndicated in an RSS feed or embedded elsewhere?** (blog post, course card, user comment, news story) → use **`<article>`**.\n2) **Does it represent a thematic grouping within a larger document with its own heading (`<h2>`–`<h6>`)?** (learning objectives, chapter section) → use **`<section>`** (labeling it with `aria-labelledby` exposes it as a `region` landmark).\n3) **Does the wrapper exist purely for styling/layout (`Flex`/`Grid`/padding) with no semantic meaning?** → **`<div>`** is the exact right choice! `<div>` is not bad—using `<div>` where `<nav>`, `<main>`, or `<button>` belongs is.",
          ],
        },
        code: '<section aria-labelledby="featured-courses-heading">\n  <h2 id="featured-courses-heading">المقررات المتاحة</h2>\n  <div class="grid-layout">\n    <article>\n      <h3>دورة HTML الجامعية</h3>\n      <p>مسار كامل من الأساسيات حتى الإتاحة.</p>\n    </article>\n    <article>\n      <h3>دورة CSS الجامعية</h3>\n      <p>التنسيق والتخطيط والاستجابة الحديثة.</p>\n    </article>\n  </div>\n</section>',
        expectedOutput: "المقررات المتاحة\nدورة HTML الجامعية — مسار كامل من الأساسيات حتى الإتاحة.\nدورة CSS الجامعية — التنسيق والتخطيط والاستجابة الحديثة.",
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وجود أكثر من <nav> بدون aria-label مميّز",
          en: "Having multiple <nav> elements without distinct aria-label names",
        },
        body: {
          ar: 'إذا احتوت الصفحة على شريط تنقل علوي وتنقل دروس وتنقل تذييل دون تسمية، سيقرأها قارئ الشاشة جميعًا كـ«تنقل، تنقل، تنقل». ميّز كل `<nav>` باسم مختصر مثل `aria-label="التنقل الرئيسي"` و`aria-label="تنقل الدروس"` (دون تكرار كلمة «قائمة تنقل» لأن الدور يُعلن تلقائيًا).',
          en: "Multiple unlabeled `<nav>` landmarks all announce identically as 'navigation'. Give each a concise label like `aria-label=\"Primary\"` and `aria-label=\"Lesson\"` (avoid repeating 'navigation' in the label).",
        },
      },
    ],
    exercise: {
      ar: "أعد هيكلة صفحة مدونة مبنية كليًا بـ`<div>` إلى معالم دلالية قياسية (`header`, `nav`, `main`, `article`, `section`, `aside`, `footer`) مع تسميات `aria-label` مميزة.",
      en: "Refactor a `<div>`-only blog page into clean HTML5 landmarks with distinct `aria-label` names for multiple `<nav>` regions.",
    },
    exercises: [
      {
        title: {
          ar: "تحويل صفحة «حساء div» إلى بنية معالم دلالية قياسية",
          en: "Refactor 'div soup' into standard HTML5 landmarks",
        },
        prompt: {
          ar: "ابنِ هيكل صفحة درس جامعي تتضمن: رأس الموقع بقائمة تنقل رئيسية، ومحتوى رئيسيًا يحتوي على مقال الدرس وقائمة تنقل فرعية للدروس، وشريطًا جانبيًا للمصادر، وتذييلًا.",
          en: "Author a university lesson page layout with a site header and primary nav, a `<main>` containing the lesson `<article>` and a lesson pagination `<nav>`, a related-resources `<aside>`, and a site `<footer>`.",
        },
        requirements: {
          ar: [
            "عنصر `<main>` واحد فقط، و`<header>` و`<footer>` على مستوى الصفحة.",
            "عنصرا `<nav>` لكل منهما `aria-label` مختلف وواضح.",
            "`<article>` لمحتوى الدرس و`<section>` مع `<h2>` لأقسامه، و`<aside>` للروابط الداعمة.",
          ],
          en: [
            "One `<main>`, plus root-level `<header>` and `<footer>`.",
            "Two `<nav>` landmarks with distinct, concise `aria-label` values.",
            "`<article>` for the lesson body, `<section>` + `<h2>` for subdivisions, and `<aside>` for supplementary resources.",
          ],
        },
        hint: {
          ar: "ضع `<aside>` كعنصر مجاور لـ`<article>` أو للمحتوى الرئيسي، ولا تضع `<main>` داخل `<article>`.",
          en: "Place `<aside>` alongside `<article>` or `<main>`, and never nest `<main>` inside `<article>`.",
        },
        solution: {
          language: "HTML",
          code: '<header>\n  <a href="/ar">أكاديمية سند</a>\n  <nav aria-label="الرئيسي">\n    <ul>\n      <li><a href="/ar/courses">الكورسات</a></li>\n    </ul>\n  </nav>\n</header>\n\n<main id="main-content">\n  <article>\n    <header>\n      <h1>بنية الصفحة الدلالية</h1>\n    </header>\n    <section aria-labelledby="landmarks-title">\n      <h2 id="landmarks-title">المعالم الرئيسية</h2>\n      <p>تشرح هذه الفقرة دور المعالم في الإتاحة.</p>\n    </section>\n    <nav aria-label="تنقل الدروس">\n      <a href="/ar/courses/html/forms-buttons">الدرس السابق</a>\n      <a href="/ar/courses/html/debugging-html">الدرس التالي</a>\n    </nav>\n  </article>\n\n  <aside aria-label="المراجع الداعمة">\n    <h2>مراجع إضافية</h2>\n    <ul>\n      <li><a href="https://developer.mozilla.org/" target="_blank" rel="noopener noreferrer">MDN</a></li>\n    </ul>\n  </aside>\n</main>\n\n<footer>\n  <p>© 2026 أكاديمية سند</p>\n</footer>',
          explanation: {
            ar: "كل منطقة تؤدي دورًا دلاليًا دقيقًا؛ ووجود `aria-label` مختلف لكل `<nav>` يمنح قارئ الشاشة قائمة معالم واضحة بلا لبس.",
            en: "Every region maps cleanly to its semantic role, and distinct `aria-label` values make both `<nav>` landmarks immediately distinguishable in assistive tech.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "استخدم `<header>` و`<nav>` و`<main>` و`<aside>` و`<footer>` لإنشاء معالم إتاحة فطرية دون ARIA زائدة.",
        "عنصر `<main>` واحد مرئي في الصفحة، وميّز المعالم المتكررة مثل `<nav>` بـ`aria-label` فريد.",
        "`<article>` للمحتوى المستقل القابل لإعادة النشر، و`<section>` للتقسيم الموضوعي بعنصر عنوان، و`<div>` للتنسيق البحت فقط.",
      ],
      en: [
        "Use `<header>`, `<nav>`, `<main>`, `<aside>`, and `<footer>` for native landmarks without redundant ARIA.",
        "Keep a single visible `<main>` per page and label repeated landmarks like `<nav>` uniquely.",
        "Use `<article>` for self-contained content, `<section>` for headed thematic groups, and `<div>` strictly for styling.",
      ],
    },
    glossary: [
      {
        term: "Landmark Role",
        definition: {
          ar: "دور بنيوي رئيسي في الصفحة (`banner`, `navigation`, `main`, `complementary`, `contentinfo`) يتيح لمستخدمي قارئات الشاشة القفز السريع بين أقسام الصفحة.",
          en: "A high-level structural region (`banner`, `navigation`, `main`, `complementary`, `contentinfo`) enabling fast assistive-tech navigation.",
        },
      },
    ],
    quiz: [
      {
        questionAr: "كم عنصر `<main>` مرئي يُسمح بوجوده في صفحة HTML واحدة؟",
        questionEn:
          "How many visible `<main>` elements should exist in a single HTML document?",
        optionsAr: [
          "واحد فقط",
          "واحد لكل `<section>`",
          "اثنان (للرأس والمحتوى)",
          "عدد غير محدود",
        ],
        optionsEn: [
          "Only one",
          "One per `<section>`",
          "Two (header and body)",
          "Unlimited",
        ],
        answer: 0,
        explanationAr:
          "تنص المواصفة على وجود عنصر `<main>` واحد مرئي يحدد نقطة القفز إلى المحتوى الفريد الأساسي للصفحة.",
        explanationEn:
          "HTML allows only one visible `<main>` element to unambiguously identify the page's primary content.",
      },
      {
        questionAr:
          "ما العنصر الأنسب لتغليف بطاقة خبر مستقل يمكن إعادة نشره كما هو في صفحة أخرى؟",
        questionEn:
          "Which element best wraps a standalone news card that makes sense if syndicated elsewhere?",
        optionsAr: ["`<div>`", "`<aside>`", "`<article>`", "`<header>`"],
        optionsEn: ["`<div>`", "`<aside>`", "`<article>`", "`<header>`"],
        answer: 2,
        explanationAr:
          "المعيار الحاسم لـ`<article>` هو استقلالية المحتوى وقابليته للتوزيع أو إعادة النشر بذاته.",
        explanationEn:
          "`<article>` is defined specifically for self-contained compositions capable of independent distribution or reuse.",
      },
      {
        questionAr: "متى يُفترض استخدام `<div>` بدل `<section>`؟",
        questionEn: "When should `<div>` be chosen over `<section>`?",
        optionsAr: [
          "عند إنشاء قسم موضوعي له عنوان `<h2>`",
          "عندما تكون الحاوية للتنسيق البصري فقط (مثل شبكة CSS Grid) دون دلالة موضوعية مستقلة",
          "عند تغليف قائمة الروابط الرئيسية",
          "لا يُستخدم `<div>` إطلاقًا في HTML5",
        ],
        optionsEn: [
          "When creating a thematic chapter with an `<h2>`",
          "When the wrapper exists purely for CSS layout/styling with no independent thematic semantics",
          "When wrapping primary navigation links",
          "`<div>` is banned in HTML5",
        ],
        answer: 1,
        explanationAr:
          "`<div>` هو الحاوية القياسية للتنسيق البصري الصرف، بينما `<section>` يتطلب تجميعًا موضوعيًا وعنوانًا في العادة.",
        explanationEn:
          "`<div>` is the right tool for pure styling hooks, whereas `<section>` implies a thematic grouping (typically with a heading).",
      },
      {
        questionAr:
          "عند وجود عنصري `<nav>` في نفس الصفحة (رئيسي وفرعي)، ما أفضل ممارسة إتاحة؟",
        questionEn:
          "When a page contains two `<nav>` elements (primary and pagination), what is the best accessibility practice?",
        optionsAr: [
          "حذف الثاني وتحويله إلى `<span>`",
          "إعطاء كل `<nav>` سمة `aria-label` فريدة وموجزة لتمييزهما في قارئ الشاشة",
          'إضافة `role="navigation"` مرتين',
          "وضعهما داخل `<head>`",
        ],
        optionsEn: [
          "Replace the second one with `<span>`",
          "Give each `<nav>` a distinct, concise `aria-label` so screen readers differentiate them",
          'Add redundant `role="navigation"` attributes',
          "Move both into `<head>`",
        ],
        answer: 1,
        explanationAr:
          "إضافة `aria-label` فريدة لكل `<nav>` تجعل قائمة المعالم في قارئ الشاشة واضحة وتميّز التنقل الرئيسي عن تنقل الدروس.",
        explanationEn:
          "Unique `aria-label` names distinguish multiple `<nav>` landmarks in screen-reader landmark lists.",
      },
    ],
  },
];
