import type { HtmlLesson } from "@/data/courses/html/types";

export const htmlUnit3Part1: HtmlLesson[] = [
  {
    slug: "embedded-content",
    title: {
      ar: "المحتوى المضمّن و`<iframe>` وأمن العزل (Sandboxing)",
      en: "Embedded content, `<iframe>`, and sandboxing security",
    },
    description: {
      ar: 'دراسة أمنية ومعمارية لتضمين الموارد الخارجية عبر `<iframe>`: سياق التصفح المتداخل، نموذج الصلاحيات في `sandbox` و`allow`، الحماية من هجمات `Clickjacking` عبر `CSP frame-ancestors`، والأداء بـ`loading="lazy"`.',
      en: 'An architectural and security deep dive into `<iframe>`: nested browsing contexts, `sandbox` and `Permissions Policy` (`allow`), defending against `Clickjacking` with `CSP frame-ancestors`, and performance via `loading="lazy"`.',
    },
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/General_embedding_technologies",
    prerequisites: {
      ar: [
        "فهم بنية URL، سياسة نفس المصدر (`Same-Origin Policy`)، وأمن الروابط الخارجية.",
      ],
      en: [
        "Understanding of URL anatomy, the `Same-Origin Policy`, and external link security.",
      ],
    },
    objectives: {
      ar: [
        'تضمين صفحات أو معاينات معزولة بـ`<iframe>` مع `title` وصفي إلزامي للإتاحة و`loading="lazy"` للأداء.',
        "تطبيق مبدأ أقل صلاحية (`Least Privilege`) باستخدام رموز `sandbox` وتجنّب الدمج الخطير `allow-scripts allow-same-origin`.",
        "شرح هجوم `Clickjacking` وكيفية إيقافه من الخادم بترويسة `Content-Security-Policy: frame-ancestors`.",
        "التمييز بين `<iframe>` و`<object>` ومعرفة لماذا هجر الويب الحديث تقنيات `<embed>` وFlash.",
      ],
      en: [
        'Embed external documents or isolated previews with `<iframe>`, mandatory accessible `title`, and `loading="lazy"`.',
        "Apply `Least Privilege` with `sandbox` tokens and avoid the dangerous `allow-scripts allow-same-origin` combination.",
        "Explain `Clickjacking` attacks and server-side defense via `Content-Security-Policy: frame-ancestors`.",
        "Compare `<iframe>` and `<object>` and understand why modern browsers retired plugin embeds.",
      ],
    },
    sections: [
      {
        title: {
          ar: "كيف يعمل `<iframe>`؟ سياق التصفح المتداخل والإتاحة والأداء",
          en: "How `<iframe>` works: nested browsing contexts, accessibility, and performance",
        },
        body: {
          ar: "ما الذي يحدث داخل ذاكرة المتصفح عند تضمين صفحة داخل صفحة، ولماذا تُعد سمة `title` إلزامية.",
          en: "What browsers allocate for nested documents and why `title` is mandatory.",
        },
        paragraphs: {
          ar: [
            "عنصر **`<iframe>`** (`Inline Frame`) ينشئ **سياق تصفح متداخلًا (`Nested Browsing Context`)** مستقلًا داخل صفحتك؛ له نافذة `window` وشجرة `DOM` ودورة تحميل خاصة به. يُستخدم لتضمين خرائط تفاعلية، ومشغلات فيديو، ومختبرات الكود المعزولة (مثل المختبر الموجود في هذه المنصة عبر `srcdoc`).",
            'من ناحية الإتاحة (`WCAG 4.1.2`)، يجب تزويد كل `<iframe>` بسمة **`title`** وصفية موجزة (مثل `title="معاينة مخرجات الكود"`)؛ لأن قارئ الشاشة يقرأها قبل الدخول إلى محتوى الإطار. كما يُنصح بتحديد `width` و`height` (أو نسبة `aspect-ratio` في CSS) مع **`loading="lazy"`** للأطر التي لا تظهر أعلى الشاشة لأن كل إطار يستهلك ذاكرة واتصالات شبكة مستقلة.',
          ],
          en: [
            "**`<iframe>`** (`Inline Frame`) creates an independent **nested browsing context** with its own `window`, `DOM`, and lifecycle. Common uses include interactive maps, video players, and isolated code sandboxes (like this academy's own `srcdoc` playground).",
            'For accessibility (`WCAG 4.1.2`), every `<iframe>` must have a concise, meaningful **`title`** so screen readers identify its purpose before entering. Always declare `width`/`height` (to avoid `CLS`) and add **`loading="lazy"`** for below-the-fold embeds because each iframe consumes memory and network overhead.',
          ],
        },
        code: '<iframe\n  title="معاينة معزولة لمثال HTML"\n  srcdoc="<!doctype html><html lang=\'ar\' dir=\'rtl\'><body><h2>معاينة آمنة</h2><p>تعمل داخل إطار معزول.</p></body></html>"\n  width="100%"\n  height="180"\n  sandbox=""\n  loading="lazy"\n></iframe>',
        expectedOutput: "إطار 100%×180 بداخله:\nمعاينة آمنة\nتعمل داخل إطار معزول.\n(معزول بـsandbox وفارغ الصلاحيات)",
      },
      {
        title: {
          ar: "نموذج أمن العزل (`sandbox`) ومكافحة `Clickjacking`",
          en: "The `sandbox` security model and defending against `Clickjacking`",
        },
        body: {
          ar: "مبدأ أقل صلاحية في `sandbox` ولماذا يُلغي الجمع بين `allow-scripts` و`allow-same-origin` فائدة العزل.",
          en: "Applying least privilege in `sandbox` and why combining `allow-scripts` with `allow-same-origin` breaks isolation.",
        },
        paragraphs: {
          ar: [
            'وجود سمة **`sandbox=""`** فارغة يفرض أقصى درجات التقييد على الإطار: يمنع تشغيل JavaScript، ويمنع إرسال النماذج، ويمنع النوافذ المنبثقة، ويضع الإطار في **أصل فريد معزول (`Opaque / Null Origin`)** فلا يستطيع قراءة الكوكيز أو `localStorage` أو الوصول إلى `DOM` الصفحة الأم. ثم يمكنك فتح صلاحيات محددة جدًا عند الضرورة فقط.',
            "على الجانب الآخر، لحماية موقعك أنت من أن يضمّنه مهاجم داخل `<iframe>` شفاف فوق زر مزيف لخداع المستخدمين بالنقر على «حذف الحساب» أو «تحويل مبلغ» (هجوم **`Clickjacking`**)، أرسل من الخادم ترويسة **`Content-Security-Policy: frame-ancestors 'none'`** (أو `'self'` إذا أردت السماح لتطبيقك فقط بتضمين نفسه). هذه الترويسة هي البديل الحديث والأقوى لـ`X-Frame-Options`.",
          ],
          en: [
            'An empty **`sandbox=""`** applies maximum restrictions: it blocks JavaScript, form submission, popups, and top-level navigation, and forces the iframe into an **opaque `null` origin** incapable of accessing parent DOM, cookies, or `localStorage`. Only grant specific tokens when strictly required.',
            "Conversely, to stop attackers from embedding your own site inside an invisible `<iframe>` overlaid with decoy buttons (**`Clickjacking`**), configure your server to send **`Content-Security-Policy: frame-ancestors 'none'`** (or `'self'`), which supersedes legacy `X-Frame-Options`.",
          ],
        },
        table: {
          title: {
            ar: "أهم رموز سمة `sandbox` ومستوى خطورتها",
            en: "Key `sandbox` tokens and their security implications",
          },
          headers: {
            ar: ["الرمز / القيمة", "ماذا يسمح؟", "ملاحظة أمنية"],
            en: ["Token / Value", "What it permits", "Security note"],
          },
          rows: [
            {
              cellsAr: [
                '`sandbox=""`',
                "لا شيء (عرض HTML/CSS ثابت فقط بأصل `null`)",
                "الخيار الأكثر أمانًا للمعاينات غير الموثوقة.",
              ],
              cellsEn: [
                '`sandbox=""`',
                "Nothing (static HTML/CSS in a `null` origin)",
                "Safest option for untrusted HTML previews.",
              ],
            },
            {
              cellsAr: [
                "`allow-scripts`",
                "تشغيل JavaScript داخل الإطار المعزول",
                "آمن للمختبرات طالما **لم** يُجمع مع `allow-same-origin`.",
              ],
              cellsEn: [
                "`allow-scripts`",
                "Runs JavaScript inside the isolated frame",
                "Safe for playgrounds as long as **not** paired with `allow-same-origin`.",
              ],
            },
            {
              cellsAr: [
                "`allow-forms`",
                "إرسال النماذج داخل الإطار",
                "تجنبه مع محتوى غير موثوق لمنع تصيد البيانات.",
              ],
              cellsEn: [
                "`allow-forms`",
                "Allows form submissions inside the frame",
                "Avoid with untrusted embeds to curb phishing forms.",
              ],
            },
            {
              cellsAr: [
                "`allow-scripts allow-same-origin`",
                "تشغيل JS مع الاحتفاظ بنفس أصل الصفحة الأم!",
                "**خطر شديد:** يستطيع السكربت إزالة `sandbox` من نفسه وكسر العزل!",
              ],
              cellsEn: [
                "`allow-scripts allow-same-origin`",
                "Runs JS while retaining parent origin!",
                "**Critical risk:** embedded JS can strip its own `sandbox` attribute and escape!",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير حرج: لا تجمع allow-scripts مع allow-same-origin لمحتوى من نفس الأصل",
            en: "Critical warning: never combine allow-scripts and allow-same-origin on same-origin content",
          },
          body: {
            ar: 'إذا كان الإطار يشارك صفحتك نفس الأصل (`Same-Origin`) أو يستخدم `srcdoc` وجمعت فيه `allow-scripts` مع `allow-same-origin`، فسيستطيع الكود بداخله الوصول إلى `window.frameElement` وإزالة سمة `sandbox` ثم إعادة تحميل نفسه بصلاحيات كاملة! لذلك يعمل مختبر الكود في أكاديمية سند بـ`sandbox="allow-scripts"` فقط دون `allow-same-origin`.',
            en: 'When an iframe shares your origin (or uses `srcdoc`), pairing `allow-scripts` with `allow-same-origin` lets embedded JS access `window.frameElement`, delete the `sandbox` attribute, and escape isolation! That is why Sanad Academy\'s playground uses `sandbox="allow-scripts"` alone.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تضمين مواقع خارجية عبر HTTP غير مشفر داخل صفحة HTTPS",
          en: "Embedding plain HTTP iframes inside an HTTPS page",
        },
        body: {
          ar: "تمنع المتصفحات الحديثة تحميل إطار `http://` داخل صفحة `https://` (`Mixed Active Content`) للحفاظ على تشفير الجلسة. استخدم `https://` دائمًا.",
          en: "Modern browsers block `http://` iframes inside `https://` pages as `Mixed Active Content`. Always embed over `https://`.",
        },
      },
    ],
    exercise: {
      ar: 'أنشئ إطار معاينة معزول بـ`srcdoc` و`sandbox=""` و`title` وصفي و`referrerpolicy="no-referrer"`.',
      en: 'Create an isolated `srcdoc` preview iframe with `sandbox=""`, a descriptive `title`, and `referrerpolicy="no-referrer"`.',
    },
    exercises: [
      {
        title: {
          ar: "بناء حاوية تضمين آمنة بمبدأ أقل صلاحية",
          en: "Author a least-privilege sandboxed embed",
        },
        prompt: {
          ar: 'اكتب مقتطف HTML يتضمن: (1) إطار معاينة `srcdoc` ثابت بأقصى عزل، و(2) إطارًا خارجيًا موثوقًا بخريطة عبر `https://` مع `loading="lazy"` و`referrerpolicy="no-referrer"` وتقييد أذونات `allow`.',
          en: 'Write HTML containing (1) a maximally restricted `srcdoc` preview iframe, and (2) a lazy-loaded `https://` external map iframe with `referrerpolicy="no-referrer"` and explicit `allow` restrictions.',
        },
        requirements: {
          ar: [
            "سمة `title` وصفية على كل `<iframe>`.",
            '`sandbox=""` على معاينة `srcdoc`.',
            '`loading="lazy"` و`referrerpolicy="no-referrer"` وأبعاد واضحة على الإطار الخارجي.',
          ],
          en: [
            "Descriptive `title` on every `<iframe>`.",
            '`sandbox=""` on the `srcdoc` preview.',
            '`loading="lazy"`, `referrerpolicy="no-referrer"`, and explicit dimensions on the external frame.',
          ],
        },
        hint: {
          ar: 'تجنب إضافة `allow-same-origin` مع `allow-scripts`، وحدد `allow="fullscreen"` فقط عند الحاجة.',
          en: "Never pair `allow-same-origin` with `allow-scripts`, and only grant needed permissions in `allow`.",
        },
        solution: {
          language: "HTML",
          code: '<section>\n  <h2>معاينة بطاقة HTML معزولة</h2>\n  <iframe\n    title="معاينة بطاقة ترحيب ثابتة"\n    srcdoc="<!doctype html><html lang=\'ar\' dir=\'rtl\'><body style=\'font-family:sans-serif;padding:12px\'><h3>مرحبًا</h3><p>محتوى معزول بدون JavaScript.</p></body></html>"\n    width="100%"\n    height="140"\n    sandbox=""\n  ></iframe>\n\n  <h2>خريطة تفاعلية خارجية</h2>\n  <iframe\n    title="خريطة موقع الحرم الجامعي"\n    src="https://www.openstreetmap.org/export/embed.html"\n    width="100%"\n    height="320"\n    loading="lazy"\n    referrerpolicy="no-referrer"\n    sandbox="allow-scripts"\n  ></iframe>\n</section>',
          explanation: {
            ar: "الإطار الأول لا يشغّل أي سكربتات ويعيش في أصل `null`، والإطار الثاني مؤجل التحميل ولا يسرّب `Referer` ويطبق أقل صلاحية.",
            en: "The first frame runs zero scripts in an opaque origin, and the second lazy-loads without leaking `Referer` under least privilege.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        'امنح كل `<iframe>` سمة `title` وصفية و`loading="lazy"` وأبعادًا واضحة.',
        "لا تجمع أبدًا `allow-scripts` مع `allow-same-origin` لإطار من نفس الأصل أو `srcdoc`.",
        "احمِ تطبيقك من `Clickjacking` عبر ترويسة `Content-Security-Policy: frame-ancestors 'none'`.",
      ],
      en: [
        'Give every `<iframe>` a descriptive `title`, `loading="lazy"`, and explicit dimensions.',
        "Never combine `allow-scripts` with `allow-same-origin` on same-origin or `srcdoc` frames.",
        "Prevent `Clickjacking` server-side with `Content-Security-Policy: frame-ancestors 'none'`.",
      ],
    },
    glossary: [
      {
        term: "Clickjacking",
        definition: {
          ar: "هجوم يُضمّن فيه المهاجم موقعًا موثوقًا داخل `<iframe>` مخفي لخداع الضحية بالنقر على أزرار حساسة دون علمه.",
          en: "An UI-redressing attack embedding a target site in a transparent `<iframe>` to hijack user clicks.",
        },
      },
      {
        term: "Opaque Origin (`null`)",
        definition: {
          ar: "أصل فريد معزول يمنحه المتصفح للإطار المقيّد بـ`sandbox` فيمنعه من مشاركة الكوكيز أو DOM مع الصفحة الأم.",
          en: "An isolated unique origin assigned to sandboxed iframes blocking cookie, storage, and parent DOM access.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          'لماذا يُعد الجمع بين `sandbox="allow-scripts allow-same-origin"` خطيرًا على إطار `srcdoc` أو من نفس النطاق؟',
        questionEn:
          'Why is `sandbox="allow-scripts allow-same-origin"` dangerous on a `srcdoc` or same-origin iframe?',
        optionsAr: [
          "لأنه يعطّل عرض ألوان CSS داخل الإطار",
          "لأن السكربت داخل الإطار يستطيع الوصول لـ`frameElement` وإزالة سمة `sandbox` بالكامل وكسر العزل",
          "لأنه يمنع تحميل الصور داخل الإطار",
          "لأنه يحوّل الاتصال من HTTPS إلى HTTP",
        ],
        optionsEn: [
          "It disables CSS colors inside the frame",
          "Scripts inside the frame can access `frameElement`, strip the `sandbox` attribute, and escape isolation",
          "It blocks image loading inside the frame",
          "It downgrades HTTPS to HTTP",
        ],
        answer: 1,
        explanationAr:
          "عند توافر تشغيل السكربتات مع نفس الأصل، يملك الإطار صلاحية تعديل عنصره في DOM الصفحة الأم وإلغاء العزل.",
        explanationEn:
          "With both script execution and same-origin privileges, embedded JS can mutate its own iframe element in the parent DOM and remove sandboxing.",
      },
      {
        questionAr:
          "ما الترويسة الأمنية الحديثة التي يمنع بها الخادم تضمين موقعه داخل `<iframe>` في مواقع أخرى ضد `Clickjacking`؟",
        questionEn:
          "Which modern HTTP response header blocks other sites from framing your pages against `Clickjacking`?",
        optionsAr: [
          "`Content-Security-Policy: frame-ancestors 'none'`",
          "`Cache-Control: no-store`",
          "`Accept-Language: ar`",
          "`Content-Type: text/html`",
        ],
        optionsEn: [
          "`Content-Security-Policy: frame-ancestors 'none'`",
          "`Cache-Control: no-store`",
          "`Accept-Language: ar`",
          "`Content-Type: text/html`",
        ],
        answer: 0,
        explanationAr:
          "توجيه `frame-ancestors` ضمن `CSP` يحدد بدقة النطاقات المسموح لها بتضمين صفحاتك، وهو المعيار الحديث بديل `X-Frame-Options`.",
        explanationEn:
          "CSP's `frame-ancestors` directive controls which origins may embed your pages, superseding `X-Frame-Options`.",
      },
      {
        questionAr:
          "ما السمة الإلزامية لإتاحة الوصول على كل عنصر `<iframe>` حتى يعرف مستخدم قارئ الشاشة محتواه؟",
        questionEn:
          "Which attribute is required on every `<iframe>` so screen-reader users know what it embeds?",
        optionsAr: ["`alt`", "`title`", "`placeholder`", "`caption`"],
        optionsEn: ["`alt`", "`title`", "`placeholder`", "`caption`"],
        answer: 1,
        explanationAr:
          "عنصر `<iframe>` لا يستخدم `alt`؛ بل يعتمد على `title` لمنح الإطار اسمًا متاحًا في شجرة الإتاحة.",
        explanationEn:
          "`<iframe>` does not take `alt`; its accessible name comes from the `title` attribute.",
      },
      {
        questionAr: 'ماذا يفعل وضع `sandbox=""` (قيمة فارغة) على `<iframe>`؟',
        questionEn:
          'What does setting an empty `sandbox=""` on an `<iframe>` do?',
        optionsAr: [
          "يعطّل ميزة العزل تمامًا",
          "يفرض أقصى التقييدات (يمنع السكربتات والنماذج والنوافذ المنبثقة ويعزله في أصل `null`)",
          "يسمح بكل الصلاحيات ما عدا الصور",
          "يخفي الإطار من الصفحة",
        ],
        optionsEn: [
          "Disables sandboxing completely",
          "Applies maximum restrictions (blocks scripts, forms, popups, and isolates it in a `null` origin)",
          "Allows everything except images",
          "Hides the iframe visually",
        ],
        answer: 1,
        explanationAr:
          'قيمة `sandbox=""` الفارغة تمثّل أشد مستوى تقييد وفق مبدأ أقل صلاحية. أما تعطيل العزل فعكسه تمامًا؛ القيمة الفارغة أشد تقييد ممكن.',
        explanationEn:
          'An empty `sandbox=""` enforces the strictest sandbox policy under least privilege. Disabling isolation is the opposite; the empty value is the strictest restriction.',
      },
    ],
  },
  {
    slug: "svg-in-html",
    title: {
      ar: "الرسوميات المتجهة `SVG` داخل HTML",
      en: "Scalable Vector Graphics (`SVG`) in HTML",
    },
    description: {
      ar: "فهم الهندسة الرياضية لـ`SVG` مقابل الصور النقطية: نظام الإحداثيات و`viewBox`، الأشكال الأساسية (`rect`, `circle`, `line`, `path`)، تلوين الأيقونات بـ`currentColor`، وإتاحة الرسوم الزخرفية مقابل المعلوماتية.",
      en: "Understand vector math vs. raster pixels: the `SVG` coordinate system and `viewBox`, core primitives (`rect`, `circle`, `line`, `path`), theme-aware `currentColor` icons, and decorative vs. informative SVG accessibility.",
    },
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Including_vector_graphics_in_HTML",
    prerequisites: {
      ar: ["فهم عنصر `<img>` وإتاحة الصور والفرق بين الصيغ النقطية والمتجهة."],
      en: [
        "Understanding of `<img>`, image accessibility, and raster vs. vector formats.",
      ],
    },
    objectives: {
      ar: [
        'تفسير آلية عمل `viewBox="minX minY width height"` وعلاقته بالتكبير دون فقدان الدقة.',
        "رسم أشكال هندسية وأيقونات نظيفة بعناصر `<rect>` و`<circle>` و`<line>` و`<path>` و`<g>`.",
        'الاختيار الصحيح بين Inline `<svg>` و`<img src="icon.svg">` حسب الحاجة للتلوين بـ`currentColor` والتفاعل أو الأمان والتخزين المؤقت.',
        'تطبيق إتاحة `SVG` الصحيحة: `aria-hidden="true"` للأيقونات الزخرفية، و`role="img"` + `<title>`/`aria-labelledby` للرسوم المعلوماتية.',
      ],
      en: [
        'Explain how `viewBox="minX minY width height"` enables infinite resolution-independent scaling.',
        "Author clean vector shapes using `<rect>`, `<circle>`, `<line>`, `<path>`, and `<g>`.",
        'Choose between inline `<svg>` (for `currentColor` theming and DOM interaction) vs. `<img src="...svg">` (for caching and script isolation).',
        'Apply SVG accessibility: `aria-hidden="true"` for decorative icons vs. `role="img"` + `<title>`/`aria-labelledby` for informative graphics.',
      ],
    },
    sections: [
      {
        title: {
          ar: "الصور النقطية مقابل المتجهة ونظام الإحداثيات `viewBox`",
          en: "Raster vs. vector graphics and the `viewBox` coordinate system",
        },
        body: {
          ar: "لماذا تبقى `SVG` حادة على شاشات 4K وكيف تتحكم سمة `viewBox` في التمدد النسبي.",
          en: "Why `SVG` stays razor-sharp on high-DPI displays and how `viewBox` scales coordinates.",
        },
        paragraphs: {
          ar: [
            "الصور النقطية (`PNG`, `JPEG`, `WebP`) تخزّن شبكة ثابتة من البكسلات؛ لذا تتشوش عند التكبير. أما **`SVG` (Scalable Vector Graphics)** فتصف الرسم بمعادلات هندسية وعناصر XML (دائرة مركزها `(50, 50)` ونصف قطرها `30`)؛ فيعيد المتصفح رسمها بدقة مثالية على أي شاشة مهما كبرت.",
            'تحدد سمة **`viewBox="0 0 120 80"`** لوحة الإحداثيات الداخلية للرسم: نقطة البداية `(0, 0)` في أعلى اليسار، وعرض داخلي `120` وحدة، وارتفاع داخلي `80` وحدة. عندما تغيّر أبعاد العرض بـCSS (`width: 240px`)، يتمدد الرسم كله بسلاسة محافظًا على نسبه الهندسية دون قص!',
            'تتيح القيمة السحرية **`fill="currentColor"`** أو **`stroke="currentColor"`** في Inline SVG أن ترث الأيقونة لون النص المحيط بها تلقائيًا، فتتكيف مع الوضع الفاتح والداكن وحالة `:hover` دون تكرار ملفات الأيقونات.',
          ],
          en: [
            "Raster formats (`PNG`, `JPEG`, `WebP`) store a fixed pixel grid that blurs when scaled up. **`SVG` (Scalable Vector Graphics)** describes shapes mathematically in XML (e.g., a circle at `(50, 50)` with radius `30`), rendering crisply at any DPI.",
            '**`viewBox="0 0 120 80"`** defines the internal coordinate canvas: origin `(0, 0)` at top-left, width `120`, height `80`. Resizing via CSS (`width: 240px`) scales all vector paths proportionally without clipping.',
            'Using **`fill="currentColor"`** or **`stroke="currentColor"`** in inline SVG makes icons automatically inherit surrounding CSS `color`, adapting effortlessly to light/dark themes and `:hover` states.',
          ],
        },
        code: '<svg viewBox="0 0 160 90" width="240" height="135" role="img" aria-labelledby="badge-title">\n  <title id="badge-title">شعار هندسي يمثل طبقات الويب</title>\n  <rect x="10" y="12" width="140" height="66" rx="12" fill="#eef4ff" stroke="#2563eb" stroke-width="2" />\n  <circle cx="48" cy="45" r="18" fill="#2563eb" />\n  <path d="M84 32 L126 32 M84 45 L118 45 M84 58 L108 58" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />\n</svg>',
        expectedOutput: "رسم SVG بعرض 240×135: مستطيل فاتح بحد أزرق،\ndائرة زرقاء، وثلاثة خطوط نصية داكنة\nقارئ الشاشة: شعار هندسي يمثل طبقات الويب",
      },
      {
        title: {
          ar: "مقارنة طرق تضمين `SVG` وإتاحة الوصول",
          en: "Comparing `SVG` embedding strategies and accessibility",
        },
        body: {
          ar: "متى تكتب `<svg>` مباشرة في HTML ومتى تحمّله عبر `<img>`، وكيف تتعامل معه قارئات الشاشة.",
          en: "Choosing inline `<svg>` vs. `<img>` and marking decorative vs. informative SVGs.",
        },
        paragraphs: {
          ar: [
            'إذا كانت الأيقونة بجانب نص زر واضح مثل `<button><svg aria-hidden="true" ...></svg> حفظ</button>`، فالأيقونة **زخرفية** ويجب إخفاؤها عن قارئ الشاشة بـ`aria-hidden="true"` حتى لا تشتّت النطق. أما إذا كان الرسم يحمل معلومة مستقلة (مخطط أو شعار وحده)، فضع `role="img"` مع عنصر `<title id="...">` كأول ابن واربطه بـ`aria-labelledby`.',
          ],
          en: [
            'When an icon sits beside visible button text (`<button><svg aria-hidden="true" ...></svg> Save</button>`), hide the icon with `aria-hidden="true"` so assistive tech reads only the label. For standalone informative graphics, add `role="img"`, a first-child `<title id="...">`, and `aria-labelledby`.',
          ],
        },
        table: {
          title: {
            ar: 'مقارنة تضمين `SVG` مباشرةً (Inline) مقابل `<img src="...svg">`',
            en: 'Inline `<svg>` vs. `<img src="...svg">`',
          },
          headers: {
            ar: [
              "المعيار",
              "Inline `<svg>`",
              '`<img src="icon.svg" alt="...">`',
            ],
            en: [
              "Criterion",
              "Inline `<svg>`",
              '`<img src="icon.svg" alt="...">`',
            ],
          },
          rows: [
            {
              cellsAr: [
                "التحكم باللون عبر CSS (`currentColor`)",
                "نعم، كامل عبر DOM وCSS",
                "لا؛ معزول كملف خارجي",
              ],
              cellsEn: [
                "CSS styling (`currentColor`)",
                "Full DOM & CSS control",
                "No; isolated external resource",
              ],
            },
            {
              cellsAr: [
                "التخزين المؤقت بالمتصفح (`HTTP Cache`)",
                "لا يُخزّن منفصلًا (يتكرر في HTML)",
                "نعم، يُخزّن مؤقتًا ويُعاد استخدامه",
              ],
              cellsEn: [
                "Browser HTTP caching",
                "Not cached separately (inlined in HTML)",
                "Cached cleanly across pages",
              ],
            },
            {
              cellsAr: [
                "الأمان مع ملفات غير موثوقة",
                "خطر XSS إذا لم يُعقّم المحتوى",
                "آمن نسبيًا؛ يعطّل المتصفح السكربتات داخله",
              ],
              cellsEn: [
                "Security with untrusted SVG",
                "XSS risk unless sanitized",
                "Scripts disabled when loaded via `<img>`",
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
          ar: "حذف viewBox عند تعديل أبعاد SVG",
          en: "Omitting viewBox on scalable SVGs",
        },
        body: {
          ar: "بدون `viewBox`، تصغير `width` و`height` يقص الرسم بدل تصغيره نسبيًا. احتفظ دائمًا بـ`viewBox` مضبوطًا.",
          en: "Without `viewBox`, shrinking `width`/`height` crops the graphic instead of scaling it down proportionally.",
        },
      },
    ],
    exercise: {
      ar: 'ارسم بطاقة شارة SVG متكاملة باستخدام `viewBox` و`<rect>` و`<circle>` و`<path>` مع إتاحة كاملة عبر `role="img"` و`<title>`.',
      en: 'Create an accessible SVG badge using `viewBox`, `<rect>`, `<circle>`, and `<path>` with `role="img"` and `<title>`.',
    },
    exercises: [
      {
        title: {
          ar: "إنشاء أيقونة زر متكيفة مع اللون ورسم توضيحي متاح",
          en: "Build a `currentColor` button icon and an informative SVG badge",
        },
        prompt: {
          ar: 'اكتب مقتطف HTML يحتوي على: (1) زر «إضافة درس» مع أيقونة `+` مرسومة بـInline SVG تستخدم `currentColor` و`aria-hidden="true"`، و(2) شارة إنجاز SVG مستقلة تحمل `role="img"` و`<title>`.',
          en: 'Author HTML with (1) an \'Add lesson\' button featuring a `currentColor` `+` SVG icon marked `aria-hidden="true"`, and (2) a standalone informative achievement SVG with `role="img"` and `<title>`.',
        },
        requirements: {
          ar: [
            'أيقونة الزر تحوي `viewBox="0 0 20 20"` و`aria-hidden="true"` و`stroke="currentColor"`.',
            'الشارة المستقلة تحوي `viewBox` و`role="img"` و`<title id="...">` و`aria-labelledby`.',
          ],
          en: [
            'Button icon uses `viewBox="0 0 20 20"`, `aria-hidden="true"`, and `stroke="currentColor"`.',
            'Standalone badge uses `viewBox`, `role="img"`, `<title id="...">`, and `aria-labelledby`.',
          ],
        },
        hint: {
          ar: 'استخدم `<path d="M10 4v12M4 10h12" ... />` لرسم علامة `+` متناسقة داخل `viewBox="0 0 20 20"`.',
          en: 'Draw a clean `+` inside `viewBox="0 0 20 20"` with `<path d="M10 4v12M4 10h12" />`.',
        },
        solution: {
          language: "HTML",
          code: '<button type="button" style="display:inline-flex;align-items:center;gap:8px;color:#2563eb;padding:8px 14px;border:1px solid #2563eb;border-radius:8px;background:#fff;font-weight:bold">\n  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">\n    <path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />\n  </svg>\n  <span>إضافة درس</span>\n</button>\n\n<figure>\n  <svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-labelledby="medal-title">\n    <title id="medal-title">وسام إتقان HTML الدلالي</title>\n    <circle cx="60" cy="60" r="50" fill="#dbeafe" stroke="#2563eb" stroke-width="4" />\n    <path d="M38 62 L54 78 L84 44" fill="none" stroke="#166534" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />\n  </svg>\n  <figcaption>وسام إكمال الوحدة بنجاح</figcaption>\n</figure>',
          explanation: {
            ar: "أيقونة الزر ترث لون النص عبر `currentColor` ومخفية عن قارئ الشاشة، بينما الوسام المستقل يمتلك اسمًا متاحًا عبر `aria-labelledby` و`<title>`.",
            en: "The button icon inherits text color via `currentColor` and stays hidden from assistive tech, while the standalone badge exposes an accessible name via `aria-labelledby` and `<title>`.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "`SVG` رسوم متجهة قائمة على XML لا تفقد جودتها عند أي تكبير وتحتاج `viewBox` للتمدد السليم.",
        "استخدم `currentColor` في Inline SVG لتوريث ألوان السمات الفاتحة والداكنة تلقائيًا.",
        'أضف `aria-hidden="true"` لأيقونات الأزرار الزخرفية، و`role="img"` + `<title>` للرسوم المعلوماتية.',
      ],
      en: [
        "`SVG` is XML-based vector graphics that scales cleanly at any DPI when `viewBox` is defined.",
        "Use `currentColor` in inline SVG for automatic light/dark theme adaptation.",
        'Mark decorative icons `aria-hidden="true"` and informative SVGs with `role="img"` + `<title>`.',
      ],
    },
    glossary: [
      {
        term: "viewBox",
        definition: {
          ar: "سمة في `<svg>` تحدد الإحداثيات الداخلية والأبعاد النسبية (`minX minY width height`) التي يتمدد الرسم وفقها.",
          en: "An `<svg>` attribute defining internal user-space coordinates (`minX minY width height`) for proportional scaling.",
        },
      },
    ],
    quiz: [
      {
        questionAr: 'ما دور سمة `viewBox="0 0 100 100"` في عنصر `<svg>`؟',
        questionEn:
          'What does `viewBox="0 0 100 100"` control on an `<svg>` element?',
        optionsAr: [
          "تحويل SVG إلى PNG",
          "تحديد نظام الإحداثيات الداخلي ونسبة الأبعاد ليتمدد الرسم بسلاسة عند تغيير حجمه",
          "إخفاء الرسم عن قارئات الشاشة",
          "تحديد عدد الألوان المسموح بها",
        ],
        optionsEn: [
          "Converts SVG into PNG",
          "Defines the internal coordinate system and aspect ratio so the graphic scales proportionally",
          "Hides the graphic from screen readers",
          "Limits the color palette",
        ],
        answer: 1,
        explanationAr:
          "تعرّف `viewBox` مساحة الرسم المنطقية بحيث يعيد المتصفح تحجيم كل المسارات تلقائيًا بدل قصّها.",
        explanationEn:
          "`viewBox` sets the logical drawing canvas so resizing scales every shape rather than cropping it.",
      },
      {
        questionAr:
          "كيف نضبط إتاحة أيقونة `<svg>` زخرفية موضوعة داخل `<button>` يحمل نصًا واضحًا مثل «حفظ»؟",
        questionEn:
          "How should a decorative `<svg>` icon inside a clearly labeled `<button>` ('Save') be marked for accessibility?",
        optionsAr: [
          'بإضافة `aria-hidden="true"` حتى يقرأ قارئ الشاشة نص الزر فقط دون ضجيج',
          'بإضافة `alt="حفظ"` على `<svg>`',
          "بحذف نص الزر والاعتماد على الأيقونة فقط",
          "بوضع الأيقونة داخل `<head>`",
        ],
        optionsEn: [
          'Add `aria-hidden="true"` so screen readers announce only the button text cleanly',
          'Add `alt="Save"` onto `<svg>`',
          "Delete the button text and rely on the icon alone",
          "Move the icon into `<head>`",
        ],
        answer: 0,
        explanationAr:
          'الأيقونة المرافقة لنص صريح زخرفية؛ إخفاؤها بـ`aria-hidden="true"` يمنع التكرار المزعج في قارئ الشاشة. أما حذف نص الزر فيترك الأيقونة وحدها بلا اسم مفهوم لقارئ الشاشة.',
        explanationEn:
          'An icon next to explicit text is decorative; `aria-hidden="true"` prevents redundant announcements. Deleting the button text leaves the icon alone with no understandable name.',
      },
      {
        questionAr:
          'ما الفائدة العملية من كتابة `stroke="currentColor"` في Inline `<svg>`؟',
        questionEn:
          'What is the practical benefit of `stroke="currentColor"` in inline `<svg>`?',
        optionsAr: [
          "تجميد اللون على الأسود دائمًا",
          "توريث لون خاصية CSS `color` من العنصر الأب تلقائيًا في الوضع الفاتح والداكن وحالة hover",
          "تقليل حجم الملف بنسبة 90%",
          "منع تنفيذ JavaScript داخل SVG",
        ],
        optionsEn: [
          "Locks stroke color to black permanently",
          "Inherits the parent element's CSS `color` automatically across light/dark modes and hover states",
          "Compresses file size by 90%",
          "Disables JavaScript inside SVG",
        ],
        answer: 1,
        explanationAr:
          "`currentColor` يربط لون الأيقونة مباشرةً بلون النص في CSS دون الحاجة لإنشاء نسخ متعددة من الأيقونة.",
        explanationEn:
          "`currentColor` binds icon strokes/fills directly to CSS `color`, avoiding duplicate themed icon assets.",
      },
      {
        questionAr:
          'متى يُفضّل تحميل ملف `SVG` عبر `<img src="diagram.svg">` بدل Inline `<svg>`؟',
        questionEn:
          'When is `<img src="diagram.svg">` preferable to inline `<svg>`?',
        optionsAr: [
          "عندما تحتاج لتغيير لون أجزاء داخلية من الرسم بـCSS hover",
          "عندما تريد تخزين الرسم مؤقتًا في المتصفح وإعادة استخدامه في صفحات كثيرة أو عزل سكربتاته",
          "عندما تريد تحريك عقد `<path>` بـJavaScript",
          "لا يمكن تحميل SVG داخل `<img>`",
        ],
        optionsEn: [
          "When styling internal paths on CSS hover",
          "When you want separate HTTP caching across pages or script isolation for external SVGs",
          "When animating individual `<path>` nodes with JavaScript",
          "`<img>` does not support SVG",
        ],
        answer: 1,
        explanationAr:
          "تحميل SVG عبر `<img>` يسمح بالتخزين المؤقت المستقل ويعطّل تنفيذ أي سكربتات قد تكون داخل الملف.",
        explanationEn:
          "`<img>` enables independent browser caching and automatically disables script execution inside the SVG.",
      },
    ],
  },
  {
    slug: "responsive-images",
    title: {
      ar: "الصور المتجاوبة: `srcset` و`sizes` و`<picture>`",
      en: "Responsive images: `srcset`, `sizes`, and `<picture>`",
    },
    description: {
      ar: "تقديم الصورة الصحيحة بحجم البايتات المثالي لكل شاشة: تبديل الدقة (`Resolution Switching`) بواصفات العرض `w` والكثافة `x`، حساب `sizes`، والتوجيه الفني وتبديل الصيغ (`AVIF`/`WebP`) عبر `<picture>`.",
      en: "Deliver the right bytes to every screen: resolution switching with `w` and `x` descriptors, accurate `sizes` hints, and art direction + modern format negotiation (`AVIF`/`WebP`) via `<picture>`.",
    },
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Responsive_images",
    prerequisites: {
      ar: ["إتقان درس «الصور والتعليقات والأداء البصري» ومفهوم `viewport`."],
      en: [
        "Completion of 'Images, captions, and visual performance' and `viewport` basics.",
      ],
    },
    objectives: {
      ar: [
        "استخدام `srcset` مع واصفات العرض (`400w`, `800w`, `1200w`) وسمة `sizes` لتوفير بيانات الهاتف.",
        "التمييز بين واصفات العرض `w` وواصفات كثافة الشاشة `1x`/`2x` (للصور ثابتة العرض مثل الشعارات).",
        "تطبيق **التوجيه الفني (`Art Direction`)** وتبديل الصيغ الحديثة (`AVIF` → `WebP` → `JPEG`) باستخدام `<picture>` و`<source>`.",
        "ضمان وجود `<img>` احتياطي صالح داخل `<picture>` دائمًا للحفاظ على `alt` والأبعاد.",
      ],
      en: [
        "Combine `srcset` width descriptors (`400w`, `800w`, `1200w`) with `sizes` to avoid shipping desktop-sized bytes to phones.",
        "Distinguish `w` descriptors from pixel-density descriptors (`1x`, `2x`) for fixed-width visuals.",
        "Implement **Art Direction** and format fallback (`AVIF` → `WebP` → `JPEG`) using `<picture>` and `<source>`.",
        "Always include a valid fallback `<img>` inside `<picture>` carrying `alt` and intrinsic dimensions.",
      ],
    },
    sections: [
      {
        title: {
          ar: "تبديل الدقة (`Resolution Switching`): كيف يختار المتصفح من `srcset` و`sizes`؟",
          en: "Resolution switching: how browsers pick from `srcset` and `sizes`",
        },
        body: {
          ar: "كيف يحسب الماسح المسبق للمتصفح أفضل ملف صورة قبل تحميل CSS أصلًا.",
          en: "How the browser preload scanner chooses the right image candidate before CSS even loads.",
        },
        paragraphs: {
          ar: [
            "إرسال صورة عرضها `2000px` بحجم `600KB` إلى هاتف عرضه `375px` يهدر أكثر من 80% من البايتات ويبطّئ التحميل بشكل فادح. تحل سمتا **`srcset`** و**`sizes`** هذه المشكلة بتمكين المتصفح من اختيار أصغر ملف يكفي لوضوح الشاشة.",
            "لأن ماسح التحميل المسبق (`Preload Scanner`) يبدأ طلب الصور **قبل** تنزيل ملف CSS، يحتاج المتصفح إلى معلومتين مكتوبتين في HTML: الأولى في **`srcset`** تخبره بالعرض الفعلي لكل ملف بوحدة `w` (مثل `hero-800.webp 800w`)، والثانية في **`sizes`** تخبره بالعرض الذي ستشغله الصورة في التخطيط حسب عرض الشاشة (مثل `(max-width: 768px) 100vw, 50vw`). ثم يضرب المتصفح العرض المطلوب في كثافة الشاشة (`DPR` مثل `2x` على الهواتف الحديثة) ويختار الملف الأقرب!",
            "أما للصور ثابتة العرض (مثل أيقونة أو صورة شخصية دائمًا بعرض `64px`) فنكتفي بواصفات الكثافة `1x` و`2x` دون الحاجة إلى `sizes`.",
          ],
          en: [
            "Shipping a `2000px` (`600KB`) desktop photo to a `375px` mobile screen wastes over 80% of bytes and hurts load speed. **`srcset`** and **`sizes`** let the browser download the smallest crisp candidate.",
            "Because the browser's **Preload Scanner** fetches images **before** CSS finishes loading, HTML must declare two facts: **`srcset`** lists each candidate's intrinsic pixel width (`w`, e.g., `hero-800.webp 800w`), and **`sizes`** declares the rendered slot width per media condition (`(max-width: 768px) 100vw, 50vw`). The browser multiplies slot width by device pixel ratio (`DPR`, e.g., `2x`) and fetches the best match!",
            "For fixed-width assets (like a `64px` avatar), density descriptors (`1x`, `2x`) suffice without `sizes`.",
          ],
        },
        code: '<!-- تبديل الدقة حسب عرض الشاشة وكثافة البكسل -->\n<img\n  src="/images/course-800.webp"\n  srcset="/images/course-400.webp 400w, /images/course-800.webp 800w, /images/course-1200.webp 1200w"\n  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"\n  alt="غلاف مقرر تصميم الواجهات المتجاوبة"\n  width="1200"\n  height="675"\n  loading="lazy"\n>\n\n<!-- صورة ثابتة العرض بكثافتين 1x و2x -->\n<img\n  src="/images/avatar-64.webp"\n  srcset="/images/avatar-64.webp 1x, /images/avatar-128.webp 2x"\n  alt="صورة المحاضر"\n  width="64"\n  height="64"\n>',
        expectedOutput: "شاشة ضيقة ← course-400.webp | متوسطة ← course-800.webp\nواسعة/عالية الكثافة ← course-1200.webp\nصورة المحاضر: 64×64، وعلى شاشة 2x تُحمَّل avatar-128.webp",
      },
      {
        title: {
          ar: "عنصر `<picture>`: التوجيه الفني (`Art Direction`) وتبديل الصيغ",
          en: "The `<picture>` element: Art Direction and modern format negotiation",
        },
        body: {
          ar: "متى تحتاج إلى `<picture>` بدل الاكتفاء بـ`srcset` على `<img>`.",
          en: "When `<picture>` is necessary beyond `srcset` alone.",
        },
        paragraphs: {
          ar: [
            'استخدم **`<picture>`** في حالتين محددتين:\n1) **التوجيه الفني (`Art Direction`):** عندما تريد **قصًا أو تكوينًا مختلفًا تمامًا** على الهاتف مقابل الحاسوب (مثلاً صورة أفقية عريضة للحاسوب، وصورة مربعة مقربة للموضوع الرئيسي على الهاتف) باستخدام `<source media="...">`.\n2) **تبديل الصيغ الحديثة (`Format Switching`):** تقديم `AVIF` أولًا ثم `WebP` ثم `JPEG` احتياطي عبر `<source type="image/avif">` ليأخذ كل متصفح أحدث صيغة يدعمها.',
            "تذكّر دائمًا: عنصر `<picture>` مجرد غلاف اختيار؛ **عنصر `<img>` بداخله إلزامي** وهو الذي يحمل سمة `alt` ويُصيّر الصورة فعليًا في الصفحة.",
          ],
          en: [
            'Reach for **`<picture>`** in two specific scenarios:\n1) **Art Direction:** serving a differently cropped or composed image per viewport (e.g., wide landscape on desktop, tight square crop on mobile) via `<source media="...">`.\n2) **Format Negotiation:** offering `AVIF` first, then `WebP`, falling back to `JPEG` via `<source type="image/avif">`.',
            "Remember: `<picture>` is purely a wrapper; the inner **`<img>` is mandatory** and carries `alt` and actual image rendering.",
          ],
        },
        code: '<picture>\n  <source media="(max-width: 600px)" srcset="/images/campus-square.avif" type="image/avif">\n  <source media="(max-width: 600px)" srcset="/images/campus-square.webp" type="image/webp">\n  <source srcset="/images/campus-wide.avif" type="image/avif">\n  <source srcset="/images/campus-wide.webp" type="image/webp">\n  <img src="/images/campus-wide.jpg" alt="الحرم الجامعي لأكاديمية سند" width="1200" height="600">\n</picture>',
        expectedOutput: "شاشة ≤600px ← campus-square (AVIF ثم WebP)\nشاشة أوسع ← campus-wide (AVIF ثم WebP ثم JPG)\nالنص البديل: الحرم الجامعي لأكاديمية سند",
        table: {
          title: {
            ar: "متى تستخدم `srcset` وحدها مقابل `<picture>`؟",
            en: "When to use `srcset` alone vs. `<picture>`",
          },
          headers: {
            ar: ["الهدف", "الأداة الصحيحة", "السبب"],
            en: ["Goal", "Right tool", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "نفس الصورة بدقات مختلفة للشاشات",
                '`<img srcset="... w" sizes="...">`',
                "أبسط ويترك للمتصفح مرونة اختيار الدقة.",
              ],
              cellsEn: [
                "Same image at multiple resolutions",
                '`<img srcset="... w" sizes="...">`',
                "Simpler and gives browsers full DPR flexibility.",
              ],
            },
            {
              cellsAr: [
                "صورة ثابتة العرض لشاشات Retina",
                '`<img srcset="... 1x, ... 2x">`',
                "يطابق كثافة البكسل دون الحاجة لـ`sizes`.",
              ],
              cellsEn: [
                "Fixed-width asset for Retina screens",
                '`<img srcset="... 1x, ... 2x">`',
                "Matches DPR without needing `sizes`.",
              ],
            },
            {
              cellsAr: [
                "قصّ مختلف للموبايل أو تبديل `AVIF`/`WebP`",
                "`<picture>` + `<source>` + `<img>`",
                "يفرض قاعدة `media` أو `type` بالترتيب.",
              ],
              cellsEn: [
                "Different mobile crop or `AVIF`/`WebP` fallback",
                "`<picture>` + `<source>` + `<img>`",
                "Enforces strict `media` or `type` matching.",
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
          ar: "إهمال sizes مع واصفات العرض w",
          en: "Omitting sizes when using w descriptors",
        },
        body: {
          ar: "عند غياب `sizes` يفترض المتصفح `100vw` (كامل عرض الشاشة)، فيُنزّل صورة ضخمة لبطاقة صغيرة تشغل ثلث الشاشة فقط!",
          en: "Without `sizes`, browsers assume `100vw`, downloading huge images even for a narrow 1/3-column card.",
        },
      },
    ],
    exercise: {
      ar: "ابنِ عنصر `<picture>` يقدّم قصًا مربعًا للهاتف وأفقيًا للحاسوب بصيغتي `WebP` و`JPEG` مع أبعاد ثابتة و`alt` وصفي.",
      en: "Build a `<picture>` delivering a square crop on mobile and wide crop on desktop in `WebP` and `JPEG` with dimensions and `alt`.",
    },
    exercises: [
      {
        title: {
          ar: "تطبيق التوجيه الفني وتبديل الصيغ لصورة غلاف دورة",
          en: "Combine art direction and format negotiation for a course banner",
        },
        prompt: {
          ar: "اكتب عنصر `<picture>` لصورة غلاف مقرر يقدّم على الشاشات حتى `640px` صورة مربعة بـ`WebP`، وعلى الشاشات الأكبر صورتين بـ`AVIF` ثم `WebP`، مع صورة `JPEG` احتياطية.",
          en: "Write a `<picture>` course banner serving a square `WebP` up to `640px`, wide `AVIF` then `WebP` on larger screens, and a `JPEG` `<img>` fallback.",
        },
        requirements: {
          ar: [
            'عنصر `<source>` بـ`media="(max-width: 640px)"` و`type="image/webp"`.',
            "عنصرا `<source>` للشاشات الكبيرة (`image/avif` ثم `image/webp`).",
            "عنصر `<img>` احتياطي يحمل `src` و`alt` و`width` و`height`.",
          ],
          en: [
            'Mobile `<source>` with `media="(max-width: 640px)"` and `type="image/webp"`.',
            "Desktop `<source>` candidates (`image/avif` then `image/webp`).",
            "Fallback `<img>` carrying `src`, `alt`, `width`, and `height`.",
          ],
        },
        hint: {
          ar: "ضع `<source>` الخاص بـ`media` قبل المصادر العامة لأن المتصفح يأخذ أول `<source>` مطابق.",
          en: "Place the `media`-scoped `<source>` before general sources since browsers pick the first matching `<source>`.",
        },
        solution: {
          language: "HTML",
          code: '<picture>\n  <source media="(max-width: 640px)" srcset="/images/css-banner-square.webp" type="image/webp" width="600" height="600">\n  <source srcset="/images/css-banner-wide.avif" type="image/avif">\n  <source srcset="/images/css-banner-wide.webp" type="image/webp">\n  <img src="/images/css-banner-wide.jpg" alt="مخطط تخطيط CSS Grid وFlexbox" width="1200" height="500">\n</picture>',
          explanation: {
            ar: "تطابق المتصفحات الشاشات الصغيرة مع القصّ المربع أولًا، وتختار `AVIF` فـ`WebP` فـ`JPEG` على الشاشات الأكبر دون هدر بيانات.",
            en: "Mobile viewports match the square crop first, while larger screens negotiate `AVIF`, then `WebP`, then `JPEG` cleanly.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "استخدم `srcset` (بوحدة `w`) مع `sizes` لتبديل الدقة وتوفير بيانات الشبكة.",
        "استخدم `<picture>` للتوجيه الفني (`media`) أو تبديل الصيغ الحديثة (`AVIF`/`WebP`).",
        "لا تنسَ أبدًا وجود `<img>` داخل `<picture>` مع `alt` و`width`/`height`.",
      ],
      en: [
        "Pair `srcset` (`w` descriptors) with `sizes` for bandwidth-efficient resolution switching.",
        "Use `<picture>` for art direction (`media`) or format fallback (`AVIF`/`WebP`).",
        "Always include the fallback `<img>` with `alt` and `width`/`height` inside `<picture>`.",
      ],
    },
    glossary: [
      {
        term: "Art Direction",
        definition: {
          ar: "عرض قصّ أو تكوين مختلف للصورة حسب حجم الشاشة (مثل صورة مربعة للهاتف وعريضة للحاسوب) باستخدام `<picture>`.",
          en: "Serving differently cropped or composed images per viewport via `<picture>` and `<source media>`.",
        },
      },
      {
        term: "DPR (Device Pixel Ratio)",
        definition: {
          ar: "نسبة البكسلات الفيزيائية للشاشة إلى بكسلات CSS المنطقية (مثل `2x` أو `3x` في الهواتف عالية الدقة).",
          en: "The ratio of physical device pixels to logical CSS pixels (e.g., `2x` or `3x` on Retina displays).",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "لماذا نحتاج سمة `sizes` مع `srcset` عند استخدام واصفات العرض `w`؟",
        questionEn:
          "Why is `sizes` needed alongside `srcset` when using `w` width descriptors?",
        optionsAr: [
          "لإخبار ماسح التحميل المسبق بعرض الصورة في التخطيط قبل تحميل CSS، فيختار الملف الأنسب ولا يفترض `100vw`",
          "لتغيير أبعاد الصورة بالبكسل بعد التحميل",
          "لتفعيل الضغط داخل المتصفح",
          "لإخفاء الصورة على الهواتف",
        ],
        optionsEn: [
          "To tell the preload scanner the image's layout slot width before CSS loads so it doesn't default to `100vw`",
          "To resize the image after download",
          "To enable browser-side compression",
          "To hide the image on mobile",
        ],
        answer: 0,
        explanationAr:
          "يُنزّل المتصفح الصور قبل جاهزية CSS؛ فتزوده `sizes` بالعرض الفعلي المتوقع لاختيار أنسب مرشح من `srcset`.",
        explanationEn:
          "Browsers request images before CSS is parsed; `sizes` provides the expected slot width so the best `srcset` candidate is chosen.",
      },
      {
        questionAr:
          "أي عنصر يُستخدم عندما تريد عرض قصّ مربع على الهاتف وصورة أفقية عريضة على الحاسوب؟",
        questionEn:
          "Which element lets you show a square crop on phones and a wide landscape image on desktops?",
        optionsAr: [
          "`<figure>`",
          '`<picture>` مع `<source media="...">`',
          "`<canvas>`",
          '`<img loading="lazy">`',
        ],
        optionsEn: [
          "`<figure>`",
          '`<picture>` with `<source media="...">`',
          "`<canvas>`",
          '`<img loading="lazy">`',
        ],
        answer: 1,
        explanationAr:
          "هذا هو التوجيه الفني (`Art Direction`) الذي يفرضه `<picture>` عبر شروط `media` على `<source>`.",
        explanationEn:
          'Art direction requires `<picture>` with `<source media="...">` conditions.',
      },
      {
        questionAr: "أين يجب وضع سمة `alt` عند استخدام عنصر `<picture>`؟",
        questionEn:
          "Where must the `alt` attribute be placed when using `<picture>`?",
        optionsAr: [
          "على عنصر `<picture>` نفسه",
          "على كل عنصر `<source>`",
          "على عنصر `<img>` الاحتياطي داخل `<picture>`",
          "لا يحتاج `<picture>` إلى `alt`",
        ],
        optionsEn: [
          "On the `<picture>` tag itself",
          "On every `<source>` element",
          "On the fallback `<img>` inside `<picture>`",
          "`<picture>` does not need `alt`",
        ],
        answer: 2,
        explanationAr:
          "`<img>` داخل `<picture>` هو العنصر الفعلي الذي يمثّل الصورة في شجرة DOM وشجرة الإتاحة ويحمل `alt`.",
        explanationEn:
          "The inner `<img>` is the actual rendered image node in the DOM and Accessibility Tree and carries `alt`.",
      },
      {
        questionAr:
          "في `<picture>` يحوي مصادر بصيغ `AVIF` و`WebP` و`JPEG`، ما الترتيب الصحيح لعناصر `<source>`؟",
        questionEn:
          "Inside a `<picture>` offering `AVIF`, `WebP`, and `JPEG`, what is the right order?",
        optionsAr: [
          "`JPEG` أولًا ثم `WebP` ثم `AVIF`",
          "`AVIF` أولًا ثم `WebP` ثم `<img>` بصيغة `JPEG` احتياطيًا",
          "الترتيب لا يهم أبدًا",
          "`WebP` داخل `<img>` و`JPEG` داخل `<source>`",
        ],
        optionsEn: [
          "`JPEG` first, then `WebP`, then `AVIF`",
          "`AVIF` first, then `WebP`, with `JPEG` on the fallback `<img>`",
          "Order never matters",
          "`WebP` on `<img>` and `JPEG` on `<source>`",
        ],
        answer: 1,
        explanationAr:
          "يختار المتصفح أول `<source>` يدعمه؛ لذا تُرتّب الصيغ من الأحدث والأصغر حجمًا (`AVIF` → `WebP`) إلى الأوسع دعمًا (`JPEG`).",
        explanationEn:
          "Browsers select the first supported `<source>`, so list most efficient formats (`AVIF`, then `WebP`) before the broad `JPEG` fallback.",
      },
    ],
  },
  {
    slug: "html-forms-deep",
    title: {
      ar: "النماذج المتقدمة والتحقق المقيد وعناصر الاختيار",
      en: "Advanced forms, constraint validation, and rich controls",
    },
    description: {
      ar: 'استكمال هندسة النماذج المتقدمة في HTML5: `<select>` و`<optgroup>` و`<textarea>` و`<datalist>` و`<output>` و`<meter>` و`<progress>`، والتحقق الأصلي (`pattern`, `min`, `max`, `step`, `novalidate`)، ورسائل الأخطاء المتاحة (`aria-invalid` و`role="alert"`).',
      en: 'Complete HTML5 form engineering: `<select>`, `<optgroup>`, `<textarea>`, `<datalist>`, `<output>`, `<meter>`, and `<progress>`, native constraint validation (`pattern`, `min`, `max`, `step`, `novalidate`), and accessible errors (`aria-invalid`, `role="alert"`).',
    },
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms",
    prerequisites: {
      ar: ["إتقان درس «النماذج والأزرار والتحقق وأمن إرسال البيانات»."],
      en: [
        "Completion of 'HTML forms, buttons, validation, and submission security'.",
      ],
    },
    objectives: {
      ar: [
        "بناء قوائم اختيار مهيكلة بـ`<select>` و`<optgroup>` واقتراحات مرنة عبر `<datalist>`.",
        "التمييز الدلالي بين `<progress>` (تقدّم مهمة نحو الاكتمال) و`<meter>` (قياس قيمة ضمن نطاق معلوم مثل قوة كلمة المرور).",
        "تطبيق قيود التحقق (`required`، `minlength`، `maxlength`، `min`، `max`، `step`، `pattern`) وفهم متى نستخدم `novalidate` للتحقق المخصص.",
        'ربط حالات الخطأ بقارئات الشاشة باستخدام `aria-invalid="true"` و`aria-describedby` و`role="alert"`.',
      ],
      en: [
        "Build structured dropdowns with `<select>`/`<optgroup>` and flexible autocomplete suggestions with `<datalist>`.",
        "Distinguish `<progress>` (task completion) from `<meter>` (scalar gauge within a known range, e.g., password strength).",
        "Apply native constraints (`required`, `minlength`, `maxlength`, `min`, `max`, `step`, `pattern`) and understand `novalidate` for custom UX.",
        'Expose field errors to assistive tech via `aria-invalid="true"`, `aria-describedby`, and `role="alert"`.',
      ],
    },
    sections: [
      {
        title: {
          ar: "عناصر الاختيار المتقدمة والقياس (`select`, `datalist`, `progress`, `meter`)",
          en: "Rich selection and gauge controls (`select`, `datalist`, `progress`, `meter`)",
        },
        body: {
          ar: "الفرق الدقيق بين القائمة المغلقة `<select>` والاقتراحات المفتوحة `<datalist>`، وبين `<progress>` و`<meter>`.",
          en: "Distinguishing closed `<select>` menus from `<datalist>` suggestions, and `<progress>` from `<meter>`.",
        },
        paragraphs: {
          ar: [
            'يُقيّد عنصر **`<select>`** المستخدم بقائمة خيارات محددة سلفًا (ويمكن تصنيفها بمجموعات عبر **`<optgroup label="...">`**). أما إذا أردت اقتراح قيم شائعة مع السماح للمستخدم بكتابة قيمة حرة أخرى، فاستخدم **`<input list="...">`** مرتبطًا بـ**`<datalist id="...">`**.',
            'يخلط كثيرون بين **`<progress>`** و**`<meter>`**: يعبّر `<progress value="7" max="28">` عن **نسبة إنجاز مهمة جارية** (مثل إكمال 7 من 28 درسًا أو رفع ملف)، بينما يقيس `<meter value="85" min="0" max="100" low="40" high="80" optimum="95">` **مقياسًا عدديًا ضمن نطاق ثابت** مثل مساحة القرص المستخدمة أو قوة كلمة المرور أو درجة التقييم.',
          ],
          en: [
            '**`<select>`** restricts input to predefined options (groupable via **`<optgroup label="...">`**). When you want autocomplete suggestions while still permitting free-text input, pair **`<input list="...">`** with **`<datalist id="...">`**.',
            'Never confuse **`<progress>`** and **`<meter>`**: `<progress value="7" max="28">` tracks **task completion** (7 of 28 lessons done, file upload), whereas `<meter value="85" min="0" max="100" low="40" high="80" optimum="95">` represents a **scalar gauge** inside a known range (disk usage, password strength, score).',
          ],
        },
        code: '<label for="track">اختر المسار</label>\n<select id="track" name="track" required>\n  <option value="">— اختر مسارًا —</option>\n  <optgroup label="تطوير الويب">\n    <option value="html">HTML الجامعي</option>\n    <option value="css">CSS الجامعي</option>\n  </optgroup>\n  <optgroup label="لغات البرمجة">\n    <option value="python">Python</option>\n    <option value="java">Java</option>\n  </optgroup>\n</select>\n\n<label for="city">المدينة (مع اقتراحات)</label>\n<input id="city" name="city" list="cities-list">\n<datalist id="cities-list">\n  <option value="صنعاء"></option>\n  <option value="عدن"></option>\n  <option value="الرياض"></option>\n  <option value="القاهرة"></option>\n</datalist>\n\n<p>\n  <label for="course-progress">تقدم مقرر HTML:</label>\n  <progress id="course-progress" value="17" max="28">61%</progress>\n</p>\n<p>\n  <label for="pass-strength">قوة كلمة المرور:</label>\n  <meter id="pass-strength" min="0" max="100" low="40" high="75" optimum="90" value="85">قوية</meter>\n</p>',
        expectedOutput: "اختر المسار [قائمة: — اختر مسارًا — / HTML الجامعي / CSS الجامعي / Python / Java]\nالمدينة [حقل باقتراحات: صنعاء، عدن، الرياض، القاهرة]\nتقدم مقرر HTML: شريط 17/28 (61%)\nقوة كلمة المرور: مقياس 85/100 (قوية)",
      },
      {
        title: {
          ar: "التحقق المقيد (`Constraint Validation`) وإتاحة رسائل الأخطاء",
          en: "Constraint validation and accessible inline error reporting",
        },
        body: {
          ar: "تصميم رسائل خطأ واضحة مرتبطة بالحقول ومتاحة لقارئات الشاشة مع التحقق عبر التعبيرات النمطية.",
          en: "Associating clear, accessible error messages with fields and regex patterns.",
        },
        paragraphs: {
          ar: [
            "توفر HTML5 قيودًا تصريحية قوية دون سطر JavaScript واحد: `pattern` (تعبير نمطي RegExp يُطابق كامل النص تلقائيًا)، و`min`/`max`/`step` للأرقام والتواريخ، و`minlength`/`maxlength` للنصوص. عند استخدام `pattern`، اكتب دائمًا نصًا توضيحيًا مرئيًا يبيّن الصيغة المطلوبة (لا تكتفِ برسالة المتصفح المبهمة).",
            'عند بناء تجربة تحقق مخصصة في تطبيقات الإنتاج (مثل React/Next.js)، تُضاف `novalidate` على `<form>` لإيقاف الفقاعات الافتراضية غير المتسقة للمتصفح، مع عرض رسالة خطأ واضحة أسفل الحقل مرتبطة بـ`aria-describedby` و`aria-invalid="true"` على الحقل و`role="alert"` على رسالة الخطأ — مع استمرار **التحقق الكامل على الخادم**.',
          ],
          en: [
            "HTML5 provides declarative constraints out of the box: `pattern` (anchored full-string RegExp), `min`/`max`/`step` for numeric/date bounds, and `minlength`/`maxlength` for text length. Whenever you use `pattern`, always show visible format instructions rather than relying on cryptic browser tooltips.",
            'For custom production UX (e.g., React/Next.js), add `novalidate` on `<form>` to replace inconsistent native popups with inline errors wired via `aria-invalid="true"`, `aria-describedby`, and `role="alert"`—while keeping **authoritative server-side validation**.',
          ],
        },
        code: '<label for="course-code">رمز المقرر</label>\n<input\n  id="course-code"\n  name="courseCode"\n  type="text"\n  pattern="[A-Z]{2,4}-[0-9]{3}"\n  aria-describedby="code-hint code-error"\n  aria-invalid="true"\n  required\n>\n<p id="code-hint">الصيغة المطلوبة: حرفان إلى 4 أحرف كبيرة ثم شرطة ثم 3 أرقام (مثل CS-101).</p>\n<p id="code-error" role="alert" style="color:#991b1b;font-weight:bold">الرمز غير مطابق للصيغة المطلوبة.</p>',
        expectedOutput: "رمز المقرر [حقل] \nالصيغة المطلوبة: حرفان إلى 4 أحرف كبيرة ثم شرطة ثم 3 أرقام (مثل CS-101).\nالرمز غير مطابق للصيغة المطلوبة. (تنبيه أحمر عريض)\nCS-101 ← صالح | cs101 ← مرفوض",
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على لون الحدود الأحمر وحده للإشارة إلى خطأ في الحقل",
          en: "Relying solely on a red border to indicate validation errors",
        },
        body: {
          ar: 'ينتهك الاعتماد على اللون وحده معيار `WCAG 1.4.1 (Use of Color)` ويُخفي الخطأ عن مصابي عمى الألوان ومستخدمي قارئات الشاشة. أرفق دائمًا رسالة نصية واضحة و`aria-invalid="true"`.',
          en: 'Color-only error states fail `WCAG 1.4.1 (Use of Color)` for color-blind and screen-reader users. Always pair visual cues with explicit error text and `aria-invalid="true"`.',
        },
      },
    ],
    exercise: {
      ar: "صمّم نموذج طلب مشروع تخرج يتضمن `<select>` مع `<optgroup>`، و`<datalist>`، و`<textarea>` بحد طول، و`<meter>` لدرجة الجاهزية، وحقلًا مقيدًا بـ`pattern` مع `aria-describedby`.",
      en: "Build a capstone proposal form combining `<select>`/`<optgroup>`, `<datalist>`, `<textarea>`, `<meter>`, and a `pattern`-constrained input with `aria-describedby`.",
    },
    exercises: [
      {
        title: {
          ar: "بناء نموذج اقتراح مشروع جامعي بعناصر متقدمة وتحقق متاح",
          en: "Build an advanced university capstone proposal form",
        },
        prompt: {
          ar: "أنشئ نموذج `POST` يجمع التخصص عبر `<select>` مقسّم بـ`<optgroup>`، والتقنية المقترحة بـ`<datalist>`، ورمز الطالب بصيغة `STD-2026-001` عبر `pattern`، وملخص المشروع في `<textarea>` بين 50 و500 محرف.",
          en: "Author a `POST` form collecting major via `<select>`/`<optgroup>`, suggested stack via `<datalist>`, student ID matching `STD-2026-001` via `pattern`, and a 50–500 character `<textarea>` abstract.",
        },
        requirements: {
          ar: [
            '`<select>` مع مجموعتي `<optgroup>` وخيار افتراضي فارغ `value=""`.',
            '`<input list="...">` مرتبط بـ`<datalist>`.',
            '`pattern="STD-[0-9]{4}-[0-9]{3}"` مع شرح مرئي مرتبط بـ`aria-describedby`.',
            '`<textarea minlength="50" maxlength="500" rows="4" required>`.',
          ],
          en: [
            '`<select>` with two `<optgroup>` groups and an empty placeholder `<option value="">`.',
            '`<input list="...">` bound to `<datalist>`.',
            '`pattern="STD-[0-9]{4}-[0-9]{3}"` paired with visible `aria-describedby` guidance.',
            '`<textarea minlength="50" maxlength="500" rows="4" required>`.',
          ],
        },
        hint: {
          ar: 'خيار `<option value="">` الفارغ ضروري مع `required` على `<select>` حتى لا يعتبر المتصفح الخيار الأول المختار تلقائيًا قيمة صالحة.',
          en: 'An empty `<option value="">` is required with `required` on `<select>` so the browser enforces an explicit user choice.',
        },
        solution: {
          language: "HTML",
          code: '<form action="/api/proposals" method="post">\n  <div>\n    <label for="student-id">الرقم الجامعي</label>\n    <input id="student-id" name="studentId" type="text" pattern="STD-[0-9]{4}-[0-9]{3}" aria-describedby="sid-hint" required>\n    <p id="sid-hint">مثال: STD-2026-001</p>\n  </div>\n\n  <div>\n    <label for="major">التخصص</label>\n    <select id="major" name="major" required>\n      <option value="">— اختر التخصص —</option>\n      <optgroup label="الهندسة والأنظمة">\n        <option value="se">هندسة البرمجيات</option>\n        <option value="cyber">الأمن السيبراني</option>\n      </optgroup>\n      <optgroup label="البيانات والذكاء">\n        <option value="ai">الذكاء الاصطناعي</option>\n        <option value="ds">علوم البيانات</option>\n      </optgroup>\n    </select>\n  </div>\n\n  <div>\n    <label for="tech">التقنية المقترحة</label>\n    <input id="tech" name="tech" list="tech-options" required>\n    <datalist id="tech-options">\n      <option value="Next.js + Django"></option>\n      <option value="Python + FastAPI"></option>\n      <option value="React + PostgreSQL"></option>\n    </datalist>\n  </div>\n\n  <div>\n    <label for="abstract">ملخص المشروع</label>\n    <textarea id="abstract" name="abstract" rows="4" minlength="50" maxlength="500" required></textarea>\n  </div>\n\n  <button type="submit">إرسال المقترح</button>\n</form>',
          explanation: {
            ar: "يجمع النموذج بين الاختيار المقيّد (`select`), والاختيار المرن (`datalist`), والتحقق التصريحي بالصيغ والطول، والتسميات المتاحة.",
            en: "Combines constrained selection (`select`), open suggestions (`datalist`), declarative pattern/length checks, and accessible labels.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "`<select>` للخيارات المغلقة و`<datalist>` للاقتراحات مع حرية الكتابة.",
        "`<progress>` لتقدّم مهمة نحو الاكتمال، و`<meter>` لمقياس ضمن نطاق معروف.",
        'اربط رسائل الخطأ بـ`aria-describedby` و`aria-invalid="true"` و`role="alert"`، ولا تعتمد على اللون وحده.',
      ],
      en: [
        "Use `<select>` for closed option sets and `<datalist>` for free-text autocomplete hints.",
        "Use `<progress>` for task completion and `<meter>` for scalar measurements in a known range.",
        'Wire errors with `aria-describedby`, `aria-invalid="true"`, and `role="alert"`, never color alone.',
      ],
    },
    glossary: [
      {
        term: "`<meter>` vs. `<progress>`",
        definition: {
          ar: "`<meter>` يعرض قياسًا ثابت النطاق كاستخدام الذاكرة أو قوة كلمة المرور، بينما `<progress>` يعرض تقدّم عملية جارية نحو الاكتمال.",
          en: "`<meter>` gauges a scalar within a fixed range (disk/password strength); `<progress>` tracks completion of an ongoing task.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "أي عنصر هو الأنسب لتمثيل «مساحة التخزين المستخدمة: 72 جيجابايت من 100 جيجابايت»؟",
        questionEn:
          "Which element best represents 'Disk space used: 72 GB of 100 GB'?",
        optionsAr: ["`<progress>`", "`<meter>`", "`<output>`", "`<datalist>`"],
        optionsEn: ["`<progress>`", "`<meter>`", "`<output>`", "`<datalist>`"],
        answer: 1,
        explanationAr:
          "مساحة القرص قياس عددي ضمن نطاق معروف (`0` إلى `100`) وليست مهمة جارية في طريقها للاكتمال؛ لذا فـ`<meter>` هو الأنسب.",
        explanationEn:
          "Disk usage is a scalar measurement within a known range rather than a task progressing toward completion, making `<meter>` the exact match.",
      },
      {
        questionAr: "ما الفرق بين `<select>` و`<datalist>`؟",
        questionEn:
          "What is the key difference between `<select>` and `<datalist>`?",
        optionsAr: [
          "`<select>` يقيّد المستخدم بالخيارات المحددة فقط، بينما `<datalist>` يقترح خيارات مع السماح بكتابة أي نص حر",
          "`<datalist>` لا يعمل داخل `<form>`",
          "`<select>` يسمح بكتابة نصوص حرة دائمًا",
          "لا يوجد فرق بينهما",
        ],
        optionsEn: [
          "`<select>` restricts input to listed options, whereas `<datalist>` offers suggestions while still permitting free-text entry",
          "`<datalist>` cannot be used inside `<form>`",
          "`<select>` always allows free-text typing",
          "There is no difference",
        ],
        answer: 0,
        explanationAr:
          '`<datalist>` يرتبط بـ`<input list="...">` لتقديم قائمة اقتراحات غير مُلزمة، بينما `<select>` يفرض الاختيار من القائمة فقط. أما السماح بنص حر فهو ميزة datalist لا select.',
        explanationEn:
          "`<datalist>` attaches non-binding autocomplete suggestions to `<input>`, whereas `<select>` enforces choosing from predefined options. Free text is datalist's feature, not select's.",
      },
      {
        questionAr:
          'لماذا نضيف `<option value="">` كخيار أول داخل `<select required>`؟',
        questionEn:
          'Why place an empty `<option value="">` first inside `<select required>`?',
        optionsAr: [
          "لإخفاء القائمة",
          "حتى يعتبر المتصفح الحقل غير مُختار بعد ويُلزم المستخدم بالاختيار قبل الإرسال",
          "لزيادة سرعة تحميل النموذج",
          "لتحويل القائمة إلى `checkbox`",
        ],
        optionsEn: [
          "To hide the dropdown",
          "So the browser treats the initial state as unselected and enforces an explicit user choice",
          "To speed up form rendering",
          "To turn the dropdown into checkboxes",
        ],
        answer: 1,
        explanationAr:
          'بدون خيار قيمته فارغة `""`، يُعد الخيار الأول مختارًا تلقائيًا فينجح شرط `required` دون أن يختار المستخدم شيئًا. أما إخفاء القائمة فلا علاقة له بقيمة الخيار الأول.',
        explanationEn:
          "Without an empty-value placeholder option, the first real option is preselected and satisfies `required` automatically. Hiding the list has nothing to do with the first option's value.",
      },
      {
        questionAr:
          "أي توليفة سمات تضمن قراءة رسالة الخطأ فورًا وربطها بالحقل في قارئات الشاشة؟",
        questionEn:
          "Which attribute combination reliably communicates a field error to screen readers?",
        optionsAr: [
          "تلوين الإطار بالأحمر فقط",
          '`aria-invalid="true"` و`aria-describedby` على الحقل، مع `role="alert"` على عنصر رسالة الخطأ',
          "`disabled` على الحقل مع `title`",
          '`placeholder="خطأ"` فقط',
        ],
        optionsEn: [
          "A red border alone",
          '`aria-invalid="true"` and `aria-describedby` on the input, paired with `role="alert"` on the error text',
          "`disabled` on the input plus `title`",
          '`placeholder="Error"` alone',
        ],
        answer: 1,
        explanationAr:
          'تُعلن `aria-invalid="true"` حالة الخطأ، وتربط `aria-describedby` الرسالة بالحقل، وتنبه `role="alert"` المستخدم فور ظهور الخطأ. أما placeholder="خطأ" فيختفي عند الكتابة ولا يرتبط بالحقل دلاليًا.',
        explanationEn:
          '`aria-invalid="true"` flags error state, `aria-describedby` binds the explanation, and `role="alert"` announces it immediately. placeholder="error" vanishes while typing and is not semantically linked to the field.',
      },
    ],
  },
];
