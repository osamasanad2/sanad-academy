import type { CourseLesson } from "@/data/course-types";

export const cssUnit4Part1: CourseLesson[] = [
  {
    slug: "container-queries",
    titleAr:
      "استعلامات الحاوية (`@container` و`cqi`) والاستجابة على مستوى المكوّن",
    titleEn:
      "Container Queries (`@container`, `cqi`) and component-driven responsiveness",
    summaryAr:
      "الانتقال من الاستجابة المرتبطة بحجم الشاشة (`@media`) إلى مكوّنات ذكية مستقلة تتكيّف مع مساحة حاويتها المباشرة: `container-type: inline-size` مقابل `size`، التسمية بـ`container-name`، وحدات الحاوية (`cqi`, `cqb`)، قاعدة عدم قدرة الحاوية على الاستعلام عن نفسها، واستعلامات الأنماط (`@container style(...)`).",
    summaryEn:
      "Shift from viewport-bound `@media` rules to self-contained, reusable components that adapt to their parent container: `container-type: inline-size` vs. `size`, named containers, container query units (`cqi`, `cqb`), why containers cannot query themselves, and Style Queries.",
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries",
    prerequisitesAr: [
      "إتقان CSS Grid وFlexbox والخصائص المنطقية واستعلامات الوسائط (`@media`).",
    ],
    prerequisitesEn: [
      "Mastery of CSS Grid, Flexbox, Logical Properties, and `@media` queries.",
    ],
    objectivesAr: [
      "شرح سبب فشل `@media` وحدها عند إعادة استخدام المكوّن نفسه في الشريط الجانبي الضيق وفي القسم الرئيسي العريض معًا.",
      "تعريف حاوية استعلام بـ`container-type: inline-size` و`container-name` والاختصار `container: name / inline-size` دون كسر ارتفاع الصندوق.",
      "استخدام صيغة النطاق الحديثة `@container card (inline-size >= 26rem)` ووحدات الحاوية (`cqi`, `cqb`) للخطوط السائلة داخل المكوّنات.",
      "فهم لماذا لا تستطيع الحاوية تنسيق نفسها عبر `@container` وكيف تفتح استعلامات الأنماط (`@container style(--theme: dark)`) آفاقًا جديدة.",
    ],
    objectivesEn: [
      "Explain why viewport `@media` queries break down when the same component lives in both a narrow sidebar and a wide hero.",
      "Declare containment safely using `container-type: inline-size` and shorthand `container: name / inline-size` without collapsing height.",
      "Write modern range syntax `@container card (inline-size >= 26rem)` and container units (`cqi`, `cqb`) for container-fluid typography.",
      "Explain why a container cannot query itself, and preview Style Queries (`@container style(--variant: featured)`).",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا غيّرت `@container` قواعد اللعبة في هندسة المكوّنات؟",
          en: "Why `@container` transformed component-driven design systems",
        },
        paragraphs: {
          ar: [
            "على مدى عقد كامل، اضطر المطوّرون لتكييف البطاقات عبر `@media (min-width: 1024px)`. لكن فكّر في بطاقة مسار دراسي تظهر في شاشة سطح مكتب عريضة (`1440px`): في القسم الرئيسي العريض تملك البطاقة `720px` فتظهر أفقيًا بشكل رائع، أما في الشريط الجانبي على الشاشة نفسها فلا تملك سوى `260px` — ومع ذلك يظل `@media (min-width: 1024px)` صحيحًا فينسحق التصميم الأفقي داخل الشريط الجانبي الضيق! تحلّ **`@container` (CSS Containment Module Level 3)** هذه المعضلة جذريًا: المكوّن يسأل **حجم حاويته المباشرة** لا حجم الشاشة، فيصبح قابلًا للنقل وإعادة الاستخدام في أي صفحة أو عمود أو نافذة حوارية بلا أي كود إضافي!",
            "لتفعيل الاستعلام على غلاف المكوّن، أعلن **`container-type: inline-size;`** (أو مع اسم: **`container: course-card / inline-size;`**). انتبه جدًا للفرق بين `inline-size` و`size`: قيمة **`inline-size`** تفصل حساب عرض الحاوية عن أبنائها (لمنع الحلقات اللانهائية) لكنها **تُبقي الارتفاع مرنًا حسب المحتوى** — وهي الاختيار الصحيح في 99% من الحالات. أما **`container-type: size`** فتحتوي المحورين معًا؛ فإذا لم تحدّد ارتفاعًا صريحًا (`block-size`) للحاوية **ينهار ارتفاعها إلى `0px` وتختفي البطاقة!**",
          ],
          en: [
            "Viewport `@media` queries fail whenever a component is reused in different layout slots: on a `1440px` desktop, a course card might get `720px` in the main feed (room for a horizontal split) and only `260px` in a sidebar—yet `@media (min-width: 1024px)` triggers for both, crushing the sidebar card! **`@container`** lets components query their **own container's size**, unlocking truly portable design-system widgets.",
            "Opt a wrapper into containment with **`container-type: inline-size;`** (or named shorthand **`container: course-card / inline-size;`**). Always prefer **`inline-size`** over `size`: `inline-size` isolates width to prevent circular layout loops while letting height grow naturally with content, whereas `container-type: size` isolates *both* axes and **collapses height to `0px`** unless you declare an explicit `block-size`!",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* 1. الغلاف هو الحاوية — ولا يستطيع الاستعلام عن نفسه */
.card-shell {
  container: course-card / inline-size;
}

/* 2. التنسيق الافتراضي (Mobile / Sidebar-First) للابن المباشر */
.course-card {
  display: grid;
  gap: 0.85rem;
}

/* 3. يتحول تلقائيًا لتخطيط أفقي عندما يتسع الغلاف لـ 26rem فأكثر! */
@container course-card (inline-size >= 26rem) {
  .course-card {
    grid-template-columns: 10rem 1fr;
    align-items: center;
  }
  .course-card__title {
    /* وحدة cqi = 1% من عرض الحاوية (لا عرض الشاشة!) */
    font-size: clamp(1.05rem, 0.85rem + 2.2cqi, 1.55rem);
  }
}`,
          expectedOutput: "غلاف أضيق من 26rem ← بطاقة عمودية\nغلاف 26rem فأكثر ← عمودان: 10rem + الباقي، عنوان أكبر بـcqi",
          explanation: {
            ar: "لاحظ قاعدتين أساسيتين: الغلاف `.card-shell` يحمل `container` بينما الابن `.course-card` هو الذي يتغير داخل `@container`؛ والوحدة `cqi` تقيس `1%` من عرض الحاوية نفسها!",
            en: "Notice two core rules: `.card-shell` declares `container` while its descendant `.course-card` adapts inside `@container`, and `cqi` measures `1%` of the container's inline size.",
          },
        },
      },
      {
        title: {
          ar: "وحدات الحاوية (`cqi`, `cqb`, `cqmin`) واستعلامات الأنماط (`@container style(...)`)",
          en: "Container Query units (`cqi`, `cqb`) and Style Queries (`@container style(...)`)",
        },
        paragraphs: {
          ar: [
            "مع استعلامات الحاوية تأتي عائلة وحدات طول منطقية تتبع أبعاد الحاوية لا الشاشة: **`cqi`** (`1%` من `inline-size` الحاوية)، و**`cqb`** (`1%` من `block-size`)، و**`cqmin`** / **`cqmax`**. ومثل `vw`، تذكّر دائمًا مزج `rem` مع `cqi` داخل `clamp(1rem, 0.85rem + 2cqi, 1.6rem)` ليظل النص مستجيبًا لتكبير المتصفح (`WCAG 1.4.4`).",
            "إضافة إلى استعلامات الحجم، يتيح المعيار أيضًا **استعلامات الأنماط (`Style Queries`)** لفحص قيمة متغير مخصّص على الحاوية مثل `@container style(--tone: warning) { .card { ... } }`، بحيث يغيّر تبديل متغير واحد فقط منظومة كاملة من الألوان والحدود والأيقونات لدى الأبناء دون الحاجة لتمرير عدة فئات CSS! وتعمل `Style Queries` على جميع العناصر تلقائيًا دون الحاجة لـ`container-type: inline-size`.",
          ],
          en: [
            "Container queries introduce container-relative length units: **`cqi`** (`1%` of container inline size), **`cqb`** (`1%` of block size), **`cqmin`**, and **`cqmax`**. Just like `vw`, blend `rem` with `cqi` inside `clamp(1rem, 0.85rem + 2cqi, 1.6rem)` to preserve browser zoom accessibility.",
            "Beyond size, **Style Queries** (`@container style(--tone: warning)`) inspect custom property values on a parent container—allowing one CSS variable switch to restyle an entire subtree without adding extra modifier classes, and without requiring `container-type: inline-size`.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محاولة تنسيق عنصر الحاوية نفسه داخل `@container`",
          en: "Trying to style the container element itself inside `@container`",
        },
        body: {
          ar: "لا يمكن للحاوية تغيير حجمها أو أسلوبها استنادًا إلى حجمها نفسه (لأن ذلك يخلق حلقة لا نهائية!). اجعل الغلاف الخارجي `.card-shell` هو الحاوية، ونسّق المكوّن الداخلي `.card` بداخلها.",
          en: "A container cannot query and restyle itself (that would create a circular layout loop). Always put `container-type: inline-size` on a wrapper and style descendants inside `@container`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `container-type: size` على بطاقة بدون ارتفاع ثابت",
          en: "Declaring `container-type: size` on a card without an explicit height",
        },
        body: {
          ar: "يؤدي `container-type: size` إلى تجاهل ارتفاع الأبناء فتنهار البطاقة إلى `height: 0`. استخدم `container-type: inline-size` في الغالبية العظمى من المكوّنات.",
          en: "`container-type: size` stops children from contributing to height, collapsing the box to `0px`. Use `container-type: inline-size` for almost all UI components.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: بطاقة واحدة تتكيّف تلقائيًا في عمود عريض وآخر ضيق",
          en: "Hands-on exercise: reuse one `@container` card across a wide slot and a narrow sidebar",
        },
        prompt: {
          ar: "ضع نسختين متطابقتين تمامًا من HTML لبطاقة مسار داخل غلافين: الأول عريض (`max-inline-size: 36rem`) والثاني ضيق (`max-inline-size: 16rem`). عرّف `container: course-slot / inline-size` على الغلاف واجعل البطاقة تتحول إلى عمودين مع تكبير عنوانها بوحدة `cqi` عندما يبلغ العرض `24rem` فأكثر.",
          en: "Render two identical copies of a course card inside a wide slot (`36rem`) and a narrow sidebar (`16rem`). Declare `container: course-slot / inline-size` on each slot so the wide copy switches to a 2-column layout with `cqi`-scaled heading at `inline-size >= 24rem`.",
        },
        requirements: {
          ar: [
            "تعريف الحاوية `container: course-slot / inline-size` على الغلاف لا على البطاقة نفسها.",
            "استخدام صيغة النطاق `@container course-slot (inline-size >= 24rem)`.",
            "استخدام `clamp(..., ... + ...cqi, ...)` لعنوان البطاقة.",
          ],
          en: [
            "Set `container: course-slot / inline-size` on the outer wrapper.",
            "Use range syntax `@container course-slot (inline-size >= 24rem)`.",
            "Scale the title via `clamp()` mixing `rem` and `cqi`.",
          ],
        },
        hint: {
          ar: "أضف `resize: horizontal; overflow: auto;` على الغلاف في المختبر لتجربة سحب عرضه بالفأرة ومشاهدة البطاقة تتحول لحظيًا!",
          en: "Add `resize: horizontal; overflow: auto;` to a wrapper in the playground so you can drag-resize it live!",
        },
        solution: {
          language: "CSS",
          code: `.slot {\n  container: course-slot / inline-size;\n}\n.course-item {\n  display: grid;\n  gap: 0.75rem;\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n}\n@container course-slot (inline-size >= 24rem) {\n  .course-item {\n    grid-template-columns: 8.5rem 1fr;\n    align-items: center;\n  }\n  .course-item h3 {\n    font-size: clamp(1rem, 0.85rem + 2cqi, 1.45rem);\n  }\n}`,
          explanation: {
            ar: "تُظهر البطاقة نفسها تخطيطًا عموديًا في الشريط الضيق وتخطيطًا أفقيًا في المنطقة العريضة في اللحظة نفسها دون `@media`.",
            en: "The identical component adapts simultaneously to narrow and wide parent slots without a single viewport `@media` rule.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `@media` لتخطيط الصفحة العام، و`@container` لاستجابة المكوّنات المستقلة القابلة لإعادة الاستخدام.",
      "اختر `container-type: inline-size` (وليس `size`) حتى يبقى ارتفاع البطاقة مرنًا مع محتواها.",
      "الحاوية تستعلم عن نفسها لتنسيق أبنائها فقط — ضع `container` على الغلاف الخارجي.",
      "امزج `rem` مع `cqi` داخل `clamp()` للخطوط السائلة الآمنة للتكبير داخل المكوّنات.",
    ],
    takeawaysEn: [
      "Use `@media` for macro page layout and `@container` for reusable micro components.",
      "Prefer `container-type: inline-size` over `size` so component height never collapses to `0`.",
      "Containers style descendants, never themselves—apply `container` on the wrapper.",
      "Combine `rem` + `cqi` inside `clamp()` for zoom-safe container-fluid typography.",
    ],
    glossary: [
      {
        term: "Container Query (`@container`)",
        definition: {
          ar: "قاعدة CSS تطبّق أنماطًا على أبناء عنصر ما بناءً على أبعاد حاويته المعلنة (`inline-size`) لا على عرض نافذة المتصفح.",
          en: "A CSS rule applying styles to descendants based on an ancestor container's dimensions rather than the viewport.",
        },
      },
      {
        term: "cqi / cqb",
        definition: {
          ar: "وحدات قياس نسبية تساوي `1%` من البُعد المنطقي (`inline-size` أو `block-size`) لأقرب حاوية استعلام.",
          en: "Container query length units equal to `1%` of the nearest query container's `inline-size` or `block-size`.",
        },
      },
    ],
    code: `<style>
  .cq-lab {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: start;
    font-family: system-ui, sans-serif;
  }
  .slot-wide {
    flex: 1 1 28rem;
    container: card-slot / inline-size;
  }
  .slot-narrow {
    inline-size: 14.5rem;
    container: card-slot / inline-size;
  }
  /* بطاقة واحدة فقط تتكيّف تلقائيًا حسب غلافها! */
  .smart-card {
    display: grid;
    gap: 0.85rem;
    padding: 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.85rem;
    background: #ffffff;
  }
  .smart-thumb {
    aspect-ratio: 16 / 9;
    border-radius: 0.6rem;
    background: linear-gradient(135deg, #1d4ed8, #0284c7);
    color: #ffffff;
    display: grid;
    place-items: center;
    font-weight: 800;
  }
  .smart-card h3 {
    margin: 0 0 0.3rem;
    font-size: clamp(0.95rem, 0.8rem + 2.4cqi, 1.4rem);
  }
  .smart-card p { margin: 0; font-size: 0.85rem; color: #475569; }

  @container card-slot (inline-size >= 23rem) {
    .smart-card {
      grid-template-columns: 9.5rem 1fr;
      align-items: center;
    }
    .smart-thumb {
      aspect-ratio: 1;
    }
  }
</style>

<div class="cq-lab">
  <div class="slot-wide">
    <article class="smart-card">
      <div class="smart-thumb">عريض</div>
      <div>
        <h3>نسخة القسم الرئيسي (&ge; 23rem)</h3>
        <p>نفس HTML وCSS بالضبط! تحولت البطاقة تلقائيًا لتخطيط أفقي مع تكبير الخط عبر <code>cqi</code>.</p>
      </div>
    </article>
  </div>

  <div class="slot-narrow">
    <article class="smart-card">
      <div class="smart-thumb">ضيق</div>
      <div>
        <h3>نسخة الشريط الجانبي</h3>
        <p>في الغلاف الضيق تبقى عمودية مريحة دون أي <code>@media</code>!</p>
      </div>
    </article>
  </div>
</div>`,
    quiz: [
      {
        questionAr:
          "لماذا يُنصح باستخدام `container-type: inline-size` بدل `container-type: size` في معظم المكوّنات؟",
        questionEn:
          "Why is `container-type: inline-size` preferred over `container-type: size` for most UI components?",
        optionsAr: [
          "لأن `inline-size` يبقي ارتفاع الحاوية مرنًا حسب محتواها، بينما `size` قد يجعل الارتفاع ينهار إلى `0` إن لم تحدّده صراحة.",
          "لأن `size` لا يعمل مع CSS Grid.",
          "لأن `inline-size` يعمل على الشاشة كلها مثل `@media`.",
          "لأن `size` ملغاة من المواصفة.",
        ],
        optionsEn: [
          "`inline-size` keeps height intrinsic to content, while `size` collapses height to `0` unless explicitly constrained.",
          "`size` is incompatible with CSS Grid.",
          "`inline-size` queries the viewport like `@media`.",
          "`size` was deprecated.",
        ],
        answer: 0,
        explanationAr:
          "تُطبّق `size` احتواءً على المحورين معًا فتفصل الارتفاع عن الأبناء؛ أما `inline-size` فتحتوي محور العرض فقط وتبقي الارتفاع طبيعيًا.",
        explanationEn:
          "`size` applies block-axis containment too, preventing children from sizing the container's height; `inline-size` avoids that collapse.",
      },
      {
        questionAr:
          "لماذا لا يمكن لقاعدة `@container (inline-size >= 30rem)` تغيير `background` عنصر الحاوية `.wrapper` نفسه (الذي يحمل `container-type: inline-size`)؟",
        questionEn:
          "Why can't `@container (inline-size >= 30rem)` restyle the `.wrapper` element itself (which declares `container-type: inline-size`)?",
        optionsAr: [
          "لأن `@container` لا تدعم الألوان.",
          "لأن العنصر لا يستطيع الاستعلام عن نفسه تفاديًا للحلقات التخطيطية اللانهائية؛ إنما يستعلم الأبناء عن أسلافهم الحاويات.",
          "بسبب نقص `!important`.",
          "لأن `min-width` غير مدعومة.",
        ],
        optionsEn: [
          "`@container` does not support colors.",
          "An element cannot query itself to prevent circular layout loops; only descendants match a container's `@container` rules.",
          "It requires `!important`.",
          "`min-width` is unsupported.",
        ],
        answer: 1,
        explanationAr:
          "تقتضي المواصفة وضع `container-type` على غلاف خارجي ثم تنسيق العنصر الابن بداخله عبر `@container`.",
        explanationEn:
          "The spec forbids self-querying to avoid infinite resize feedback loops; always wrap and style descendants.",
      },
      {
        questionAr:
          "ماذا تقيس الوحدة `10cqi` داخل عنصر يقع ضمن حاوية استعلام عرضها `400px` على شاشة عرضها `1440px`؟",
        questionEn:
          "What does `10cqi` resolve to inside a `400px`-wide query container on a `1440px` desktop viewport?",
        optionsAr: ["`144px`", "`40px`", "`10px`", "`400px`"],
        optionsEn: ["`144px`", "`40px`", "`10px`", "`400px`"],
        answer: 1,
        explanationAr:
          "`1cqi` يساوي `1%` من عرض الحاوية (`400px`)، لذا `10cqi = 40px` بغض النظر عن عرض الشاشة `1440px`.",
        explanationEn:
          "`1cqi` is `1%` of the query container's inline size (`400px`), so `10cqi` computes to `40px`.",
      },
      {
        questionAr:
          "ما الشرط اللازم لاستخدام استعلامات الأنماط `@container style(--variant: featured)` على عنصر؟",
        questionEn:
          "What is required to query a custom property via `@container style(--variant: featured)`?",
        optionsAr: [
          "يجب وضع `container-type: size` على كل عنصر في الصفحة.",
          "لا تحتاج `container-type: inline-size` أصلًا؛ فكل عنصر يُعد حاوية أنماط افتراضيًا لأبنائه.",
          "يجب كتابتها داخل `@media`.",
          "تعمل مع `data-*` فقط وليس المتغيرات.",
        ],
        optionsEn: [
          "Every element must declare `container-type: size`.",
          "No `container-type` is required; every element is a style container for its descendants by default.",
          "It must live inside `@media`.",
          "It only inspects `data-*` attributes.",
        ],
        answer: 1,
        explanationAr:
          "بحسب المواصفة، الاستعلام عن قيم المتغيرات المخصّصة لا يخلق حلقة أبعاد؛ لذا فكل عنصر حاوية أنماط تلقائيًا.",
        explanationEn:
          "Because querying custom properties on ancestors cannot cause resize loops, every element acts as a style container by default.",
      },
    ],
  },
  {
    slug: "css-animations",
    titleAr:
      "الانتقالات والحركات الميسّرة (`transition`, `@keyframes`, `@starting-style`)",
    titleEn:
      "Transitions, `@keyframes` animations, `@starting-style`, and reduced motion",
    summaryAr:
      "هندسة الحركة السلسة بسرعة 60–120 إطارًا بالثانية: الفارق بين `transition` و`@keyframes`، منحنيات التوقيت `cubic-bezier()` و`linear()` للحركة النابضية، تحريك الظهور من `display: none` عبر `@starting-style` و`transition-behavior: allow-discrete`، حصر الحركة في طبقة الـCompositor، واحترام `prefers-reduced-motion` وفق WCAG.",
    summaryEn:
      "Engineer silky 60–120fps motion: `transition` vs. `@keyframes`, `cubic-bezier()` and spring-like `linear()` easing, entry animations from `display: none` via `@starting-style` + `transition-behavior: allow-discrete`, compositor-only properties, and WCAG `prefers-reduced-motion`.",
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using",
    prerequisitesAr: [
      "فهم مراحل تصيير المتصفح (`Layout` → `Paint` → `Composite`).",
    ],
    prerequisitesEn: [
      "Understanding of the browser rendering pipeline (`Layout` → `Paint` → `Composite`).",
    ],
    objectivesAr: [
      "الاختيار الدقيق بين `transition` (تفاعل بين حالتين) و`@keyframes` (تسلسل متعدد المراحل أو حلقة مستمرة).",
      "حصر الحركات المتكررة في خصائص الـGPU Compositor (`transform`, `opacity`, `clip-path`) لتجنب تقطّع الإطارات (`Jank`).",
      "تحريك ظهور وإخفاء النوافذ الحوارية (`<dialog>`) والعناصر من `display: none` عبر **`@starting-style`** و**`transition-behavior: allow-discrete`**.",
      "بناء حركة آمنة لمستخدمي الاضطرابات الدهليزية باستخدام النهج التقدمي `@media (prefers-reduced-motion: no-preference)`.",
    ],
    objectivesEn: [
      "Choose cleanly between `transition` (two-state interpolation) and `@keyframes` (multi-stage or looping choreography).",
      "Restrict animations to GPU compositor properties (`transform`, `opacity`, `clip-path`) to avoid frame drops (`jank`).",
      "Animate entry/exit from `display: none` (e.g. `<dialog>`, popovers) using **`@starting-style`** and **`transition-behavior: allow-discrete`**.",
      "Protect users with vestibular sensitivities via progressive `@media (prefers-reduced-motion: no-preference)`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "`transition` مقابل `@keyframes`، ومنحنيات التوقيت (`cubic-bezier` و`linear()`)",
          en: "`transition` vs. `@keyframes`, and expressive easing (`cubic-bezier`, `linear()`)",
        },
        paragraphs: {
          ar: [
            'تُستخدم **`transition`** للتحول السلس بين **حالتين محددتين** (مثل `:hover`, `:focus-visible`, `[aria-expanded="true"]`) وتتميز بأنها **قابلة للانعكاس الفوري بسلاسة** إذا سحب المستخدم المؤشر في منتصف الحركة! احذر دائمًا من كتابة `transition: all 200ms` لأنها تراقب كل خاصية في العنصر وتسبّب آثارًا جانبية عند تغيير السمة أو الحجم؛ حدّد دائمًا الخصائص صراحةً: `transition: transform 180ms ease-out, opacity 180ms ease-out;`.',
            "أما **`@keyframes`** مع **`animation`** فتُستخدم لتسلسلات متعددة المحطات (`0%`, `50%`, `100%`) أو حركات تعمل تلقائيًا مثل مؤشرات التحميل (`loading spinners`) مع تحكم دقيق عبر `animation-fill-mode: both` و`animation-iteration-count`. ولحركة طبيعية فيزيائيًا: استخدم `ease-out` للعناصر **الداخلة** (سريعة البداية ناعمة التوقف)، و`ease-in` للعناصر **الخارجة**، أو دالة **`linear(0, 0.4 30%, 1.05 70%, 1)`** الحديثة لمحاكاة فيزياء النوابض (`Spring Physics`) دون JavaScript!",
          ],
          en: [
            "**`transition`** smoothly interpolates between two states (`:hover`, `:focus-visible`, `[open]`) and gracefully reverses mid-flight if interrupted. Never write `transition: all 200ms`—it unintentionally animates theme switches or layout changes; always list exact properties (`transition: transform 180ms ease-out, opacity 180ms ease-out;`).",
            "**`@keyframes` + `animation`** handles multi-stop choreography or looping indicators (`animation-fill-mode: both`). For natural physics, use `ease-out` on entering UI, `ease-in` on exits, or CSS's modern **`linear(...)`** easing function for crisp spring bounces in pure CSS.",
          ],
        },
      },
      {
        title: {
          ar: "تحريك `display: none` عبر `@starting-style` وأداء الـCompositor وإتاحة `prefers-reduced-motion`",
          en: "Animating from `display: none` with `@starting-style`, GPU performance, and `prefers-reduced-motion`",
        },
        paragraphs: {
          ar: [
            "لسنوات كان تحريك ظهور عنصر يتغير من `display: none` إلى `display: block` (مثل `<dialog>` و`<details>` و`[popover]`) مستحيلًا بـ`transition` وحدها لأن المتصفح لم يكن يملك «حالة بداية» ليرسم الانتقال منها! تحلّ CSS الحديثة ذلك بثنائي ساحر: قاعدة **`@starting-style`** التي تعرّف الحالة الأولية لحظة الإدراج الأولى (مثلاً `opacity: 0; translate: 0 8px;`)، وخاصية **`transition-behavior: allow-discrete`** التي تؤخّر عودة `display: none` حتى تنتهي حركة الخروج كاملة!",
            "من ناحية الأداء والإتاحة: حرّك فقط **`transform` (`translate`/`scale`/`rotate`) و`opacity`** لأن المتصفح ينفّذها على **طبقة GPU Compositor** دون إعادة حساب `Layout` أو `Paint` (بخلاف تحريك `width`/`height`/`top`/`left` الذي يُرهق المعالج ويُفقدك الإطارات). والأهم إتاحيًا (**`WCAG 2.3.3 Animation from Interactions`**): قد تسبّب الحركات المنزلقة أو المتكبرة دوارًا وغثيانًا لمستخدمي الاضطرابات الدهليزية! القاعدة الذهبية هي **الحركة التقدمية**: اكتب الحركات الكبيرة داخل `@media (prefers-reduced-motion: no-preference)`، أو استبدل الإزاحة والدوران بتلاشٍ لطيف للشفافية (`opacity`) عند تفعيل `prefers-reduced-motion: reduce`.",
          ],
          en: [
            "For years, transitioning an element out of `display: none` (`<dialog>`, `[popover]`) failed because browsers had no pre-render starting state. Modern CSS fixes this natively with **`@starting-style`** (defining initial entry values like `opacity: 0; translate: 0 8px;`) paired with **`transition-behavior: allow-discrete`** (delaying `display: none` until the exit transition completes).",
            "For performance, animate **`transform` and `opacity`** on the GPU compositor thread instead of triggering `Layout` with `width`/`top`/`left`. For accessibility (**`WCAG 2.3.3`**), vestibular motion sensitivity can cause nausea—guard spatial movement inside `@media (prefers-reduced-motion: no-preference)` or replace slides/zooms with gentle `opacity` fades when `prefers-reduced-motion: reduce` is active.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* حركة دخول وخروج سلسة من display: none بدون JavaScript */
.toast-box {
  opacity: 1;
  translate: 0 0;
  transition:
    opacity 220ms ease,
    translate 220ms ease,
    display 220ms allow-discrete;
}

@starting-style {
  .toast-box {
    opacity: 0;
    translate: 0 0.75rem;
  }
}

/* حماية مستخدمي الاضطرابات الدهليزية (WCAG 2.3.3) */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`,
          expectedOutput: "إشعار يظهر منزلقًا من أسفل 0.75rem مع تلاشٍ خلال 220ms\nمع prefers-reduced-motion: الحركات شبه فورية (0.01ms)",
          explanation: {
            ar: "تُظهر `@starting-style` الإشعار بسلاسة من أسفل دون `Layout Reflow`، ولاحظ استخدام `0.01ms` بدل `0s` في كتلة `prefers-reduced-motion` حتى تظل أحداث JavaScript مثل `transitionend` تعمل دون تعطّل!",
            en: "`@starting-style` animates entry cleanly without reflow; notice `0.01ms` instead of `0s` in the reduced-motion block so JS `transitionend` listeners still fire reliably.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تحريك `height: 0` إلى `height: auto` أو `width` و`margin-left`",
          en: "Animating `width`, `height`, or `margin-left` for hover/drawer effects",
        },
        body: {
          ar: "تحريك خصائص هندسية يطلق `Layout` في كل إطار (`60` مرة في الثانية!) فيتقطع الأداء على الهواتف. حرّك `transform: translateX(...)` أو `scale` و`opacity` بدلًا منها (وللأكورديون يمكن استخدام `grid-template-rows: 0fr → 1fr` أو `interpolate-size: allow-keywords`).",
          en: "Animating layout geometry recalculates `Layout` every frame, causing mobile jank. Animate `transform` and `opacity` instead (and for accordions, use `grid-template-rows: 0fr → 1fr` or `interpolate-size: allow-keywords`).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: زر تفاعلي وبطاقة نبض بـCompositor فقط مع احترام `prefers-reduced-motion`",
          en: "Hands-on exercise: compositor-only micro-interaction + accessible loading pulse",
        },
        prompt: {
          ar: "أنشئ بطاقة تفاعلية ترتفع بمقدار `-4px` باستخدام `translate` (لا `margin-top`!) عند التمرير مع `transition` محدد الخصائص (لا `all`)، وأضف نقطة حالة «مباشر» تنبض بحركة `@keyframes` باستخدام `transform: scale()` و`opacity` فقط، مع تعطيل الحركة عند `prefers-reduced-motion: reduce`.",
          en: "Build an interactive card that lifts `-4px` using `translate` (never `margin-top`) with an explicit `transition`, plus a live status dot pulsing via `@keyframes` using only `scale` and `opacity`, honoring `prefers-reduced-motion: reduce`.",
        },
        requirements: {
          ar: [
            "عدم استخدام `transition: all` أو تحريك أي خاصية تسبب `Layout`.",
            "بناء `@keyframes pulse-ring` بـ`transform: scale()` و`opacity` فقط.",
            "إضافة `@media (prefers-reduced-motion: reduce)` لتعطيل الحركة بأمان.",
          ],
          en: [
            "Avoid `transition: all` and any layout-triggering properties.",
            "Animate `@keyframes pulse-ring` strictly with `transform` and `opacity`.",
            "Include `@media (prefers-reduced-motion: reduce)` safeguards.",
          ],
        },
        hint: {
          ar: "استخدم عنصرًا زائفًا `::after` فوق نقطة الحالة لتحريك موجة النبض بالشفافية والتكبير (`scale(1)` → `scale(2.2)` و`opacity: 0`).",
          en: "Attach a `::after` ring to the status dot and animate `scale(1) → scale(2.2)` while fading `opacity` to `0`.",
        },
        solution: {
          language: "CSS",
          code: `.motion-card {\n  transition: transform 180ms ease-out, box-shadow 180ms ease-out;\n}\n.motion-card:hover {\n  transform: translateY(-4px);\n}\n@keyframes pulse-ring {\n  from { transform: scale(1); opacity: 0.7; }\n  to { transform: scale(2.3); opacity: 0; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .motion-card { transition: none; }\n  .pulse-dot::after { animation: none; }\n}`,
          explanation: {
            ar: "حركة سلسة على GPU Compositor خالية من الـReflow وتحترم المستخدمين الحساسين للحركة.",
            en: "Smooth GPU-composited motion with zero reflow and full vestibular accessibility.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `transition` للحالات التفاعلية و`@keyframes` للتسلسلات متعددة المراحل، وتجنب `transition: all`.",
      "حرّك `transform` و`opacity` فقط ليعمل الأنيميشن على GPU Compositor بسلاسة 60fps+.",
      "استخدم `@starting-style` و`transition-behavior: allow-discrete` لتحريك الظهور من `display: none`.",
      "احترم `prefers-reduced-motion` دائمًا (مع `0.01ms` للحفاظ على أحداث `transitionend`).",
    ],
    takeawaysEn: [
      "Use `transition` for state changes and `@keyframes` for multi-step choreography; avoid `transition: all`.",
      "Animate only `transform` and `opacity` for 60fps+ GPU compositor performance.",
      "Use `@starting-style` + `transition-behavior: allow-discrete` to animate from `display: none`.",
      "Always respect `prefers-reduced-motion` (using `0.01ms` if JS listens to `transitionend`).",
    ],
    glossary: [
      {
        term: "@starting-style",
        definition: {
          ar: "قاعدة CSS تعرّف القيم الابتدائية لعنصر لحظة ظهوره الأول لتمكين الانتقال السلس من `display: none`.",
          en: "An at-rule defining initial pre-render styles so elements can smoothly transition from `display: none`.",
        },
      },
      {
        term: "prefers-reduced-motion",
        definition: {
          ar: "ميزة وسائط تكشف تفعيل خيار «تقليل الحركة» في نظام تشغيل المستخدم لحماية ذوي الحساسية الدهليزية.",
          en: "A media feature detecting the OS reduced-motion setting to protect users with vestibular sensitivities.",
        },
      },
    ],
    code: `<style>
  .anim-lab {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: center;
    font-family: system-ui, sans-serif;
  }
  .lift-card {
    flex: 1 1 16rem;
    padding: 1.15rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.85rem;
    background: #ffffff;
    cursor: pointer;
    /* خصائص محددة على Compositor فقط — لا نستخدم transition: all */
    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease;
  }
  .lift-card:is(:hover, :focus-visible) {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px -10px rgb(29 78 216 / 28%);
    outline: 2px solid #1d4ed8;
    outline-offset: 2px;
  }
  .live-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    background: #dcfce7;
    color: #166534;
    font-size: 0.82rem;
    font-weight: 700;
  }
  .pulse-dot {
    position: relative;
    inline-size: 0.6rem;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #16a34a;
  }
  .pulse-dot::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: #16a34a;
    animation: pulse-wave 1.5s ease-out infinite;
  }
  @keyframes pulse-wave {
    from { transform: scale(1); opacity: 0.75; }
    to   { transform: scale(2.4); opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .lift-card { transition: none; }
    .lift-card:is(:hover, :focus-visible) { transform: none; }
    .pulse-dot::after { animation: none; }
  }
</style>

<div class="anim-lab">
  <div class="lift-card" tabindex="0">
    <span class="live-pill"><span class="pulse-dot" aria-hidden="true"></span>بث مباشر (Compositor GPU)</span>
    <h3 style="margin:0.65rem 0 0.25rem;">مرّر المؤشر أو اضغط Tab فوق البطاقة</h3>
    <p style="margin:0; font-size:0.86rem; color:#475569;">تتحرك فقط خصائص <code>transform</code> و<code>opacity</code> بسلاسة فائقة مع تعطيل تلقائي عند <code>prefers-reduced-motion: reduce</code>.</p>
  </div>
</div>`,
    quiz: [
      {
        questionAr:
          "لماذا يتفوّق تحريك `transform: translateY(-4px)` على تحريك `margin-top: -4px` في الأداء؟",
        questionEn:
          "Why does animating `transform: translateY(-4px)` dramatically outperform animating `margin-top: -4px`?",
        optionsAr: [
          "لأن `transform` أقصر في الكتابة.",
          "لأن `margin-top` يطلق `Layout` و`Paint` في كل إطار، بينما `transform` يعمل على GPU Compositor دون إعادة حساب التخطيط.",
          "لأن `margin-top` لا يقبل قيمًا سالبة.",
          "لأن `transform` يتجاهل `prefers-reduced-motion`.",
        ],
        optionsEn: [
          "`transform` is shorter to write.",
          "`margin-top` triggers `Layout` + `Paint` every frame, whereas `transform` runs on the GPU compositor with zero layout reflow.",
          "`margin-top` rejects negative numbers.",
          "`transform` bypasses `prefers-reduced-motion`.",
        ],
        answer: 1,
        explanationAr:
          "تجنّب مرحلة `Layout` أثناء الحركة هو سر الوصول إلى 60–120 إطارًا في الثانية بدون تقطّع.",
        explanationEn:
          "Skipping `Layout` and `Paint` on the main thread is the key to silky 60–120fps animations.",
      },
      {
        questionAr:
          "ما الدور الذي تقوم به قاعدة `@starting-style` مع `transition-behavior: allow-discrete`؟",
        questionEn:
          "What do `@starting-style` and `transition-behavior: allow-discrete` enable together?",
        optionsAr: [
          "تشغيل خطوط الويب دون FOIT.",
          "تحريك دخول وخروج العناصر التي تتغير من وإلى `display: none` (مثل `<dialog>` و`[popover]`) بسلاسة بـCSS خالصة.",
          "إنشاء تخطيط شبكي ثلاثي الأبعاد.",
          "تعطيل `transition` في الهواتف.",
        ],
        optionsEn: [
          "Loading web fonts without FOIT.",
          "Smoothly animating entry and exit transitions on elements toggling `display: none` (like `<dialog>` and `[popover]`) in pure CSS.",
          "Creating 3D grid layouts.",
          "Disabling transitions on mobile.",
        ],
        answer: 1,
        explanationAr:
          "توفّر `@starting-style` حالة البداية لحظة الظهور، وتؤخّر `allow-discrete` اختفاء العنصر حتى ينتهي الانتقال.",
        explanationEn:
          "`@starting-style` supplies the initial render frame, and `allow-discrete` defers `display: none` until the exit transition finishes.",
      },
      {
        questionAr:
          "لماذا يفضّل المهندسون كتابة `transition-duration: 0.01ms` بدل `transition: none` داخل كتلة `@media (prefers-reduced-motion: reduce)` العامة في التطبيقات التفاعلية؟",
        questionEn:
          "Why do engineers often use `0.01ms` instead of `none` in a global `@media (prefers-reduced-motion: reduce)` reset?",
        optionsAr: [
          "لأن المتصفح لا يدعم `transition: none`.",
          "لضمان استمرار إطلاق أحداث JavaScript مثل `transitionend` و`animationend` التي قد تعتمد عليها النوافذ الحوارية أو القوائم دون تجميد الواجهة.",
          "لجعل الحركة أبطأ.",
          "لرفع الأولوية فقط.",
        ],
        optionsEn: [
          "Browsers don't support `transition: none`.",
          "So JavaScript listeners awaiting `transitionend` or `animationend` (e.g., modal unmount logic) still fire instantly without hanging.",
          "To slow the animation down.",
          "To increase specificity.",
        ],
        answer: 1,
        explanationAr:
          "`0.01ms` غير مرئية للعين البشرية فتحمي المستخدم من الحركة، لكنها تطلق `transitionend` فورًا فلا تتوقف شيفرة التطبيق.",
        explanationEn:
          "`0.01ms` eliminates visible motion while still firing DOM `transitionend`/`animationend` callbacks immediately.",
      },
      {
        questionAr:
          "لماذا يُعدّ التصريح `transition: all 200ms ease;` عادة سيئة في مشاريع الإنتاج؟",
        questionEn:
          "Why is `transition: all 200ms ease;` considered an anti-pattern in production CSS?",
        optionsAr: [
          "لأنه يحرّك كل خاصية متغيرة عن غير قصد (بما فيها خصائص التخطيط وتبديل السمة الداكنة)، مما يسبب بطئًا ومؤثرات غير مرغوبة.",
          "لأنه لا يعمل مع `opacity`.",
          "لأنه يعمل في Chrome فقط.",
          "لأنه يوقف `@keyframes`.",
        ],
        optionsEn: [
          "It unintentionally animates every changing property (including layout geometry and theme switches), hurting performance and causing visual glitches.",
          "It ignores `opacity`.",
          "It only works in Chrome.",
          "It blocks `@keyframes`.",
        ],
        answer: 0,
        explanationAr:
          "حدّد دائمًا قائمة الخصائص المستهدفة صراحةً مثل `transition: transform 180ms ease, opacity 180ms ease;`.",
        explanationEn:
          "Always declare an explicit allowlist of animated properties such as `transform` and `opacity`.",
      },
    ],
  },
  {
    slug: "css-transforms",
    titleAr:
      "التحويلات ثنائية وثلاثية الأبعاد (`Transforms`, `Perspective`, و`3D Space`)",
    titleEn: "2D & 3D Transforms, Transform Order, and Perspective",
    summaryAr:
      "فهم الرياضيات العملية وراء `transform`: عدم التبديل في ترتيب الدوال (`translate` ثم `rotate` ≠ `rotate` ثم `translate`)، الخصائص المستقلة الحديثة (`translate`, `rotate`, `scale`) وترتيبها الثابت، `transform-origin`، الفضاء ثلاثي الأبعاد (`perspective`, `transform-style: preserve-3d`, `backface-visibility`)، وتأثير التحويل على سياق التكديس و`fixed`.",
    summaryEn:
      "Master CSS transform geometry: why function order is non-commutative (`translate` then `rotate` ≠ `rotate` then `translate`), individual transform properties (`translate`, `rotate`, `scale`), `transform-origin`, 3D depth (`perspective`, `preserve-3d`, `backface-visibility`), and Stacking Context side effects.",
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transforms/Using",
    prerequisitesAr: [
      "فهم نظام الإحداثيات السينية والصادية والانتقالات (`transition`) وسياقات التكديس.",
    ],
    prerequisitesEn: [
      "Understanding of 2D coordinates, CSS transitions, and Stacking Contexts.",
    ],
    objectivesAr: [
      "تفسير لماذا يغيّر **ترتيب دوال `transform`** النتيجة النهائية (تطبيق المصفوفات غير التبديلي).",
      "استخدام الخصائص المستقلة الحديثة (`translate`, `rotate`, `scale`) لتعديل تحويل واحد في `:hover` دون إعادة كتابة بقية الدوال.",
      "بناء بطاقات قلب ثلاثية الأبعاد (`3D Flip Cards`) باستخدام `perspective` و`transform-style: preserve-3d` و`backface-visibility: hidden`.",
      "الانتباه لآثار `transform` الجانبية: إنشاء سياق تكديس جديد واحتجاز العناصر `position: fixed` بداخله.",
    ],
    objectivesEn: [
      "Explain why `transform` function order is non-commutative (`translate` + `rotate` vs. `rotate` + `translate`).",
      "Use individual transform properties (`translate`, `rotate`, `scale`) to update one axis on `:hover` cleanly.",
      "Construct crisp 3D flip cards using `perspective`, `transform-style: preserve-3d`, and `backface-visibility: hidden`.",
      "Account for `transform`'s side effects: spawning a Stacking Context and trapping `position: fixed` descendants.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا يهمّ ترتيب دوال `transform`؟ والخصائص المستقلة الحديثة (`translate`, `rotate`, `scale`)",
          en: "Non-commutative `transform` order and individual properties (`translate`, `rotate`, `scale`)",
        },
        paragraphs: {
          ar: [
            "يطبّق `transform` تحويلات هندسية (إزاحة `translate`، تدوير `rotate`، تكبير `scale`، إمالة `skew`) حول نقطة الارتكاز **`transform-origin`** (الافتراضي `50% 50%` أي المركز) **دون تغيير مساحة العنصر في التدفق الطبيعي**. لكن انتبه لحقيقة رياضية من الجبر الخطي: **ضرب المصفوفات غير تبديلي!** فالعبارة `transform: translateX(80px) rotate(45deg);` تزيح العنصر أولًا ثم تدوره حول مركزه الجديد، بينما `transform: rotate(45deg) translateX(80px);` تدور محاوره بزاوية 45° ثم تزيحه قطريًا على طول المحور المائل — فينتهي في مكان مختلف تمامًا!",
            "قديمًا، إذا كان لعنصر `transform: translateY(-50%) scale(1);` وأردت تكبيره عند `:hover` إلى `scale(1.05)`، كنت مضطرًا لتكرار `translateY(-50%)` وإلا اختفت الإزاحة! تحلّ **الخصائص المستقلة الحديثة (`Individual Transform Properties`)** هذه المعاناة: اكتب `translate: 0 -50%;` و`scale: 1;` و`rotate: 0deg;` كخصائص منفصلة، ثم عدّل `scale: 1.06;` وحدها عند `:hover`! وتطبّقها المواصفة دائمًا بترتيب ثابت متوقع: **`translate` ← ثم `rotate` ← ثم `scale` ← ثم أي دالة في `transform`**.",
          ],
          en: [
            "`transform` applies geometric transformations around **`transform-origin`** (`50% 50%` by default) without altering Normal Flow geometry. From linear algebra, **matrix multiplication is non-commutative**: `translateX(80px) rotate(45deg)` moves horizontally then spins in place, whereas `rotate(45deg) translateX(80px)` tilts the local coordinate axes first and then moves diagonally!",
            "Modern **Individual Transform Properties** (`translate`, `rotate`, `scale`) eliminate repeating entire `transform` lists on `:hover`: set `translate: 0 -50%;` once and override only `scale: 1.06;` on hover! The browser always composes them in a deterministic order: **`translate` → `rotate` → `scale` → `transform`**.",
          ],
        },
      },
      {
        title: {
          ar: "المنظور ثلاثي الأبعاد (`perspective`, `preserve-3d`, `backface-visibility`)",
          en: "3D space: `perspective`, `transform-style: preserve-3d`, and `backface-visibility`",
        },
        paragraphs: {
          ar: [
            "بدون منظور (`perspective`)، يبدو الدوران ثلاثي الأبعاد `rotateY(60deg)` مجرد انكماش مسطّح ثنائي الأبعاد! تحدد خاصية **`perspective: 900px;`** (على الأب المشهدي `.stage`) المسافة الافتراضية بين عين المشاهد ومستوى الشاشة: القيم الأصغر (`300px`) تمنح عمقًا دراميًا حادًا، والقيم الأكبر (`900px–1200px`) تمنح عمقًا واقعيًا هادئًا. ولإنشاء بطاقة تعليمية تقلب بين الوجهين (`Flashcard`) تحتاج ثلاثة عناصر متكاملة: `perspective: 900px` على المشهد، و**`transform-style: preserve-3d`** على البطاقة الدوّارة (كي يبقى الوجهان في فضاء 3D لا يُسطّحان)، و**`backface-visibility: hidden`** على كل وجه مع تدوير الوجه الخلفي `rotateY(180deg)`.",
          ],
          en: [
            "Without perspective, `rotateY(60deg)` looks like a flat 2D squish! Declaring **`perspective: 900px;`** on a parent `.stage` sets the viewer's virtual distance from the Z=0 plane (smaller values exaggerate depth; `800px–1200px` feels natural). A crisp 3D flashcard requires three pieces working together: `perspective` on the stage, **`transform-style: preserve-3d`** on the flipping inner card, and **`backface-visibility: hidden`** on both faces (with the back face pre-rotated `rotateY(180deg)`).",
          ],
        },
        code: {
          language: "CSS",
          snippet: `.flashcard-stage {
  perspective: 900px;
}
.flashcard-inner {
  position: relative;
  transform-style: preserve-3d;
  transition: rotate 550ms cubic-bezier(0.22, 1, 0.36, 1);
}
.flashcard-stage:is(:hover, :focus-within) .flashcard-inner {
  rotate: y 180deg; /* خاصية rotate المستقلة ثلاثية الأبعاد! */
}
.flashcard-face {
  backface-visibility: hidden;
}
.flashcard-back {
  rotate: y 180deg;
}`,
          expectedOutput: "تمرير الفأرة أو تركيز لوحة المفاتيح ← البطاقة تنقلب 180° حول Y\nخلال 550ms ويظهر وجهها الخلفي",
          explanation: {
            ar: "تلاحظ استخدام `rotate: y 180deg` المستقلة و`:focus-within` حتى يستطيع مستخدم لوحة المفاتيح قلب البطاقة أيضًا لا مستخدم الفأرة فقط!",
            en: "Uses the individual 3D `rotate: y 180deg` property and `:focus-within` so keyboard users can flip the card just like mouse users.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إخفاء بطاقة 3D عن مستخدمي لوحة المفاتيح والاعتماد على `:hover` فقط",
          en: "Flipping 3D flashcards exclusively on `:hover`",
        },
        body: {
          ar: "لا يملك مستخدمو الهواتف اللمسية ولوحة المفاتيح `:hover` موثوقًا. فعّل القلب عبر `:focus-within` أو زر `<button aria-pressed>` حقيقي، ولا تضع نصوصًا غير مقروءة على الوجه المقلوب دون إدارتها لقارئ الشاشة.",
          en: "Touch and keyboard users cannot rely on `:hover`. Trigger flips via `:focus-within` or a real `<button>` toggle, and respect `prefers-reduced-motion`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: بطاقة مراجعة تعليمية ثلاثية الأبعاد قابلة للقلب بلوحة المفاتيح",
          en: "Hands-on exercise: build a keyboard-accessible 3D study flashcard",
        },
        prompt: {
          ar: "ابنِ بطاقة مراجعة (السؤال على الوجه الأمامي والإجابة على الوجه الخلفي) باستخدام `perspective: 900px`، `transform-style: preserve-3d`، `backface-visibility: hidden`، والخاصية المستقلة `rotate: y 180deg` عند `:hover` و`:focus-within` مع تعطيل الدوران ثلاثي الأبعاد عند `prefers-reduced-motion: reduce`.",
          en: "Build a 3D study flashcard (question front, answer back) using `perspective: 900px`, `transform-style: preserve-3d`, `backface-visibility: hidden`, and `rotate: y 180deg` on `:hover`/`:focus-within`, honoring `prefers-reduced-motion`.",
        },
        requirements: {
          ar: [
            "ضبط `perspective` على الغلاف و`transform-style: preserve-3d` على الجسم الداخلي.",
            "إخفاء الوجه الخلفي بـ`backface-visibility: hidden` وتدويره `180deg`.",
            "دعم `:focus-within` للوحة المفاتيح و`prefers-reduced-motion`.",
          ],
          en: [
            "Set `perspective` on the stage and `transform-style: preserve-3d` on the flipper.",
            "Apply `backface-visibility: hidden` to both faces and pre-rotate the back face `180deg`.",
            "Support `:focus-within` and `prefers-reduced-motion`.",
          ],
        },
        hint: {
          ar: "ضع الوجهين داخل شبكة `display: grid` وفي الخلية نفسها (`grid-area: 1 / 1`) ليتطابق ارتفاعهما تلقائيًا دون `height` ثابت!",
          en: "Stack both faces in the same Grid cell (`grid-area: 1 / 1`) so they automatically share equal height without a hardcoded `height`!",
        },
        solution: {
          language: "CSS",
          code: `.stage { perspective: 900px; }\n.flipper {\n  display: grid;\n  transform-style: preserve-3d;\n  transition: rotate 500ms ease;\n}\n.stage:is(:hover, :focus-within) .flipper { rotate: y 180deg; }\n.face { grid-area: 1 / 1; backface-visibility: hidden; padding: 1.25rem; border-radius: 0.75rem; }\n.face-back { rotate: y 180deg; }`,
          explanation: {
            ar: "وضع الوجهين في `grid-area: 1 / 1` يضمن تطابق ارتفاعهما ديناميكيًا مهما تغيّر طول النص.",
            en: "Placing both faces in `grid-area: 1 / 1` keeps front and back heights perfectly matched without hardcoded heights.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا تغيّر التحويلات (`transform`) مساحة العنصر في التدفق الطبيعي وتعمل بكفاءة على GPU.",
      "ترتيب الدوال داخل `transform` غير تبديلي؛ واستخدام الخصائص المستقلة (`translate`, `rotate`, `scale`) يحفظ الترتيب ويسهّل التعديل.",
      "يتطلب التأثير ثلاثي الأبعاد ثلاثيًّا متكاملًا: `perspective` + `transform-style: preserve-3d` + `backface-visibility: hidden`.",
      "تذكّر أن أي `transform` غير `none` ينشئ سياق تكديس جديدًا ويحتجز العناصر `position: fixed` بداخله.",
    ],
    takeawaysEn: [
      "Transforms preserve Normal Flow geometry and run efficiently on the GPU compositor.",
      "`transform` function order is non-commutative; individual properties (`translate`, `rotate`, `scale`) compose deterministically and avoid repetition.",
      "True 3D cards combine `perspective`, `transform-style: preserve-3d`, and `backface-visibility: hidden`.",
      "Remember that non-`none` `transform` creates a Stacking Context and traps `position: fixed` descendants.",
    ],
    glossary: [
      {
        term: "transform-origin",
        definition: {
          ar: "نقطة الارتكاز التي يدور أو يتكبر حولها العنصر (الافتراضي `center` أي `50% 50%`).",
          en: "The pivot point around which rotations and scaling occur (`50% 50%` by default).",
        },
      },
      {
        term: "transform-style: preserve-3d",
        definition: {
          ar: "يحفظ وجود العناصر الأبناء في الفضاء ثلاثي الأبعاد بدل تسطيحها على مستوى الأب.",
          en: "Preserves 3D spatial depth for child elements instead of flattening them onto the parent plane.",
        },
      },
    ],
    code: `<style>
  .tf-lab {
    display: grid;
    place-items: center;
    padding: 0.5rem;
    font-family: system-ui, sans-serif;
  }
  .flash-stage {
    inline-size: min(100%, 24rem);
    perspective: 900px;
  }
  .flash-card {
    display: grid;
    transform-style: preserve-3d;
    transition: rotate 550ms cubic-bezier(0.22, 1, 0.36, 1);
    cursor: pointer;
  }
  .flash-stage:is(:hover, :focus-within) .flash-card {
    rotate: y 180deg;
  }
  .flash-face {
    grid-area: 1 / 1;
    backface-visibility: hidden;
    padding: 1.5rem;
    border-radius: 0.9rem;
    border: 1px solid #cbd5e1;
    display: grid;
    gap: 0.4rem;
    align-content: center;
    min-block-size: 9.5rem;
  }
  .flash-front {
    background: linear-gradient(135deg, #eff6ff, #ffffff);
    color: #0f172a;
  }
  .flash-back {
    rotate: y 180deg;
    background: linear-gradient(135deg, #1d4ed8, #1e3a8a);
    color: #ffffff;
  }
  .flash-card:focus-visible {
    outline: 3px solid #0284c7;
    outline-offset: 4px;
    border-radius: 0.9rem;
  }
  @media (prefers-reduced-motion: reduce) {
    .flash-card { transition: none; }
  }
</style>

<div class="tf-lab">
  <div class="flash-stage">
    <div class="flash-card" tabindex="0" role="button" aria-label="اقلب بطاقة المراجعة">
      <div class="flash-face flash-front">
        <span style="font-size:0.78rem; font-weight:700; color:#1d4ed8;">بطاقة 3D — مرّر المؤشر أو اضغط Tab</span>
        <strong style="font-size:1.1rem;">بأي ترتيب تُطبّق الخصائص المستقلة <code>translate</code> و<code>rotate</code> و<code>scale</code>؟</strong>
      </div>
      <div class="flash-face flash-back">
        <span style="font-size:0.78rem; opacity:0.85;">الإجابة القياسية (W3C)</span>
        <strong style="font-size:1.05rem; direction:ltr;">translate → rotate → scale → transform</strong>
        <span style="font-size:0.85rem; opacity:0.9;">دائمًا بالترتيب الثابت نفسه بغض النظر عن ترتيب كتابتها!</span>
      </div>
    </div>
  </div>
</div>`,
    quiz: [
      {
        questionAr:
          "بأي ترتيب ثابت تطبّق المواصفة الخصائص المستقلة `scale` و`rotate` و`translate` عند كتابتها معًا على العنصر نفسه؟",
        questionEn:
          "In what fixed order does the W3C spec compose individual `translate`, `rotate`, and `scale` properties?",
        optionsAr: [
          "بحسب ترتيب الأسطر داخل ملف CSS.",
          "`translate` ← ثم `rotate` ← ثم `scale` ← ثم أي دالة في `transform`.",
          "`scale` ← ثم `translate` ← ثم `rotate`.",
          "لا يمكن استخدامها معًا على عنصر واحد.",
        ],
        optionsEn: [
          "In whatever line order they are written.",
          "`translate` → `rotate` → `scale` → any `transform` functions.",
          "`scale` → `translate` → `rotate`.",
          "They cannot be combined on one element.",
        ],
        answer: 1,
        explanationAr:
          "تضمن المواصفة ترتيبًا ثابتًا (`translate` ثم `rotate` ثم `scale`) ما يمنح سلوكًا متوقعًا ومستقرًا.",
        explanationEn:
          "The spec fixes composition order as `translate` → `rotate` → `scale` → `transform` for predictability.",
      },
      {
        questionAr:
          "ما وظيفة `backface-visibility: hidden;` في بطاقة قلب ثلاثية الأبعاد؟",
        questionEn:
          "What does `backface-visibility: hidden;` do in a 3D flip card?",
        optionsAr: [
          "تخفي البطاقة بالكامل عن الشاشة.",
          "تخفي الوجه الذي أصبح ظهره مواجهًا للمشاهد بعد دورانه أكثر من `90deg` حتى لا يظهر معكوسًا فوق الوجه الآخر.",
          "تعطّل `perspective`.",
          "تمنع التفاعل مع البطاقة.",
        ],
        optionsEn: [
          "Hides the entire card from view.",
          "Hides whichever face is turned away from the viewer (> `90deg`) so mirrored text doesn't bleed through.",
          "Disables `perspective`.",
          "Blocks pointer events.",
        ],
        answer: 1,
        explanationAr:
          "عند تدوير الوجه الأمامي 180° يصبح ظهره مواجهًا للمستخدم؛ فتخفيه `backface-visibility: hidden` ليظهر الوجه الخلفي وحده بوضوح.",
        explanationEn:
          "Once rotated past 90°, a face's back side faces the viewer; `backface-visibility: hidden` hides it cleanly so the opposite face shows.",
      },
      {
        questionAr:
          "هل تعطي القاعدتان `transform: translateX(80px) rotate(45deg);` و`transform: rotate(45deg) translateX(80px);` الموضع نفسه؟",
        questionEn:
          "Do `transform: translateX(80px) rotate(45deg);` and `transform: rotate(45deg) translateX(80px);` place an element in the same spot?",
        optionsAr: [
          "نعم، لأن الدوال تبديلية.",
          "لا؛ ضرب المصفوفات غير تبديلي، فالتدوير أولًا يميل محور `X` فيتحرك العنصر قطريًا بدل التحرك أفقيًا.",
          "نعم، فقط عند `transform-origin: center`.",
          "نعم في المتصفحات الحديثة فقط.",
        ],
        optionsEn: [
          "Yes, transform functions are commutative.",
          "No; matrix multiplication is non-commutative—rotating first tilts the local X-axis so translation moves diagonally.",
          "Yes, whenever `transform-origin` is `center`.",
          "Yes in modern browsers.",
        ],
        answer: 1,
        explanationAr:
          "يؤثر التدوير على نظام الإحداثيات المحلي للتحويلات اللاحقة؛ لذا فالترتيب يغيّر الموضع النهائي جذريًا.",
        explanationEn:
          "Rotation tilts the element's local axes for subsequent transforms, producing a completely different final position.",
      },
      {
        questionAr:
          "ما الخاصية اللازمة على البطاقة الدوّارة (الابن المباشر لـ`.stage`) حتى يحافظ وجهاها الأمامي والخلفي على عمقهما ثلاثي الأبعاد بدل تسطيحهما؟",
        questionEn:
          "Which declaration must be placed on the flipping card wrapper so its front and back faces keep their 3D space instead of flattening?",
        optionsAr: [
          "`overflow: hidden`",
          "`transform-style: preserve-3d`",
          "`display: contents`",
          "`perspective-origin: center`",
        ],
        optionsEn: [
          "`overflow: hidden`",
          "`transform-style: preserve-3d`",
          "`display: contents`",
          "`perspective-origin: center`",
        ],
        answer: 1,
        explanationAr:
          "القيمة الافتراضية لـ`transform-style` هي `flat` التي تسطّح الأبناء؛ وتفعيل `preserve-3d` يبقي الوجهين في الفضاء ثلاثي الأبعاد.",
        explanationEn:
          "`transform-style` defaults to `flat`, flattening children; `preserve-3d` maintains true 3D depth for both faces.",
      },
    ],
  },
  {
    slug: "css-architecture-bem",
    titleAr:
      "إتقان BEM وCUBE CSS والتعشيش الأصلي (`CSS Nesting`) في المعماريات الكبرى",
    titleEn:
      "Mastering BEM, CUBE CSS, `data-state`, and disciplined Native CSS Nesting",
    summaryAr:
      "تطبيق متقدم لهندسة التسمية والمكوّنات في فرق كبيرة: التشريح الدقيق لـBEM (`Block`, `Element`, `Modifier`) والأخطاء الخمسة القاتلة فيه، نموذج **CUBE CSS** (التكوين + الأدوات + الكتل + الاستثناءات بسمات `data-*`)، وضوابط **التعشيش الأصلي (`&` Native Nesting)** دون تضخيم الأولوية.",
    summaryEn:
      "Production-grade component CSS architecture: strict BEM (`Block`, `Element`, `Modifier`) rules and anti-patterns, the **CUBE CSS** model (Composition, Utility, Block, Exception via `data-*` attributes), and disciplined **Native CSS Nesting (`&`)** without specificity bloat.",
    duration: "65 دقيقة",
    source: "https://getbem.com/introduction/",
    prerequisitesAr: [
      "فهم التتالي والأولوية وطبقات `@layer` وتنظيم CSS من الوحدة الثالثة.",
    ],
    prerequisitesEn: [
      "Understanding of the Cascade, Specificity, `@layer`, and Organizing CSS from Unit 3.",
    ],
    objectivesAr: [
      "كتابة مكوّنات BEM نقية خالية من التداخلات الهرمية (`.block__el` وليس `.block__a__b`) مع قواعد واضحة لـ**Mixes**.",
      'فهم منهجية **CUBE CSS** واستخدام سمات `data-state` و`aria-*` (مثل `[aria-expanded="true"]`) كاستثناءات دلالية واضحة بدل تضاعف فئات التعديل.',
      "استخدام **التعشيش الأصلي في CSS (`&`)** بحكمة للحالات الزائفة و`@media`/`@container` فقط دون تعشيش محددات عميق.",
      "دمج BEM أو المكوّنات المعزولة مع طبقات `@layer` وأدوات Tailwind دون تعارضات معمارية.",
    ],
    objectivesEn: [
      "Author clean BEM components free of multi-level element chaining, leveraging **BEM Mixes** for spacing/layout decoupling.",
      "Apply **CUBE CSS** (Composition, Utility, Block, Exception) using semantic `data-*` and `aria-*` hooks.",
      "Use **Native CSS Nesting (`&`)** cleanly for states (`&:hover`) and media/container queries without creating deep selector chains.",
      "Harmonize component Blocks with `@layer` and utility-first systems cleanly.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "الضوابط الصارمة لـBEM ومفهوم الدمج (`BEM Mix`) ومنهجية `CUBE CSS`",
          en: "Strict BEM rules, BEM Mixes, and the `CUBE CSS` methodology",
        },
        paragraphs: {
          ar: [
            'ينجح **BEM** حين تُطبّق ثلاث قواعد ذهبية بصرامة: (1) **لا تعشّش العناصر أبدًا في الاسم**: كل عنصر ينتمي مباشرة للـBlock (`.nav__link` وليس `.nav__list__item__link`)؛ (2) **لا تضع `margin` خارجي على الـBlock نفسه** حتى يظل قابلًا لإعادة الاستخدام في أي سياق — بل استخدم **BEM Mix** (دمج فئة تخطيط من الأب مع فئة المكوّن مثل `<button class="toolbar__submit btn btn--primary">`) أو استخدم `gap` في الحاوية الأب! (3) **لا تُضف الـModifier وحده بلا Block** (اكتب `class="btn btn--danger"` لا `class="btn--danger"` فقط).',
            'وتوسّع منهجية **CUBE CSS** (اختصارًا لـ**Composition, Utility, Block, Exception**) هذا الفكر لتتكامل بسلاسة مع CSS الحديثة و`Tailwind`: تتولى طبقة **Composition** التخطيط المرن العام (`.stack`, `.grid-auto`)، وتتولى **Utility** القيم الفردية، وتتولى **Block** تفاصيل المكوّن الخاصة، بينما تُعبّر **Exception** عن الحالات المتغيرة باستخدام **سمات دلالية حقيقية** مثل `data-variant="featured"` أو `aria-expanded="true"` أو `aria-current="page"` — فتضرب عصفورين بحجر: تنسيق CSS واضح + إتاحة وصول أصيلة متزامنة تلقائيًا مع حالة الواجهة!',
          ],
          en: [
            'Three non-negotiable **BEM** rules keep codebases healthy: (1) **Never chain elements** (`.nav__link`, never `.nav__list__item__link`); (2) **Never put external `margin` on a standalone Block**—let parent `gap` or a **BEM Mix** (`class="header__cta btn btn--primary"`) handle placement; (3) **Always pair a Modifier with its Block** (`class="btn btn--danger"`).',
            '**CUBE CSS** (**Composition, Utility, Block, Exception**) evolves this for modern CSS and utility systems: macro layouts live in **Composition** (`.stack`, `.auto-grid`), single-purpose tokens in **Utility**, specific widget details in **Block**, and dynamic state **Exceptions** hook directly onto semantic HTML/ARIA attributes (`[data-status="error"]`, `[aria-expanded="true"]`, `[aria-current="page"]`)—ensuring visual state and accessibility state can never drift out of sync!',
          ],
        },
      },
      {
        title: {
          ar: "التعشيش الأصلي في CSS (`Native CSS Nesting &`) دون السقوط في فخ التضخم",
          en: "Native CSS Nesting (`&`) without recreating selector bloat",
        },
        paragraphs: {
          ar: [
            'تدعم المتصفحات الحديثة اليوم **التعشيش الأصلي (`CSS Nesting`)** دون الحاجة إلى Sass! لكن تذكّر القاعدة الهندسية: **التعشيش أداة للتنظيم لا لرفع الأولوية**. استخدم `&` لجمع الحالات التفاعلية (`&:hover`, `&:focus-visible`, `&[aria-current="page"]`) واستعلامات `@media`/`@container` داخل كتلة المكوّن نفسها، ولا تتجاوز **مستويين من التعشيش** أبدًا — ولا تكتب سلاسل `.page { .sidebar { .list { li { a { ... } } } } }` التي تنتج أولوية ثقيلة وهشاشة شديدة. (ملاحظة تقنية: في CSS Nesting، يعمل `&` داخليًا مثل `:is(...)` فيأخذ أعلى أولوية في قائمة المحددات الأب!).',
          ],
          en: [
            'Modern browsers natively support **CSS Nesting (`&`)** without Sass! Treat nesting as a locality tool, never a specificity ladder: nest pseudo-states (`&:hover`, `&:focus-visible`, `&[aria-current="page"]`) and `@media`/`@container` queries inside the component block, capping depth at **2 levels max**. Note a key spec detail: `&` desugars like `:is(...)`, adopting the highest specificity of its parent selector list.',
          ],
        },
        code: {
          language: "CSS",
          snippet: `@layer components {
  .tab-btn {
    padding: 0.55rem 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.5rem;
    background: #ffffff;
    color: #334155;
    font: inherit;

    /* تعشيش نظيف للحالات والاستثناءات الدلالية (CUBE Exception) */
    &:hover {
      background: #f1f5f9;
    }
    &:focus-visible {
      outline: 2px solid #1d4ed8;
      outline-offset: 2px;
    }
    &[aria-selected="true"] {
      background: #1d4ed8;
      border-color: #1e40af;
      color: #ffffff;
    }
  }
}`,
          expectedOutput: "زر تبويب أبيض ← hover: خلفية #f1f5f9\nتركيز لوحة مفاتيح ← إطار #1d4ed8 بسماكة 2px\nمحدد aria-selected ← خلفية #1d4ed8 ونص أبيض",
          explanation: {
            ar: 'ربط التنسيق بـ`&[aria-selected="true"]` يضمن أن الحالة البصرية وحالة قارئ الشاشة متطابقتان دائمًا بلا فئة مزدوجة `.is-active` قد تُنسى!',
            en: 'Styling `&[aria-selected="true"]` guarantees visual state and screen-reader ARIA state stay permanently synchronized.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محاولة تركيب أسماء فئات بـ`&__title` داخل CSS Nesting الأصلي",
          en: "Expecting Sass-style `&__title` string concatenation in Native CSS Nesting",
        },
        body: {
          ar: "خلافًا لـSass، لا يقوم CSS Nesting الأصلي بدمج السلاسل النصية! كتابة `.card { &__title { ... } }` **غير صالحة نحويًا** في CSS الأصلي؛ اكتب `.card__title` كفئة مسطّحة منفصلة أو استخدم `&` فقط للحالات والسمات (`&:hover`, `&[data-featured]`).",
          en: "Unlike Sass, Native CSS Nesting does NOT concatenate class-name strings! Writing `&__title` is invalid CSS; keep `.card__title` flat and use `&` for states, attributes, and combinators.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: 'تمرين عملي: شريط تبويبات بنمط CUBE + CSS Nesting + `[aria-selected="true"]`',
          en: 'Hands-on exercise: build a CUBE + Native Nesting tab bar driven by `[aria-selected="true"]`',
        },
        prompt: {
          ar: 'صمّم شريط تبويبات يستخدم فئة التخطيط `.cluster` (Composition) لترك `gap: 0.5rem` دون أي `margin` على الأزرار، وفئة `.tab-pill` مع Native CSS Nesting لتنسيق `&:hover` و`&:focus-visible` والاستثناء الدلالي `&[aria-selected="true"]`.',
          en: 'Build a tab strip combining a `.cluster` Composition (`gap: 0.5rem`, zero button margins) with a `.tab-pill` Block using Native CSS Nesting for `&:hover`, `&:focus-visible`, and the semantic `&[aria-selected="true"]` exception.',
        },
        requirements: {
          ar: [
            "فصل التباعد في طبقة Composition (`.cluster { display: flex; gap: 0.5rem; }`).",
            "عدم وضع `margin` خارجي على `.tab-pill`.",
            'استخدام `&[aria-selected="true"]` بدل فئة `.active` منفصلة.',
          ],
          en: [
            "Delegate spacing to a `.cluster` Composition (`display: flex; gap: 0.5rem`).",
            "Keep `.tab-pill` free of outer margins.",
            'Drive selected visuals directly from `&[aria-selected="true"]`.',
          ],
        },
        hint: {
          ar: 'لا تنسَ وضع `role="tablist"` على الحاوية و`role="tab"` مع `aria-selected` على كل زر في HTML.',
          en: 'Pair `role="tablist"` on the container with `role="tab"` and `aria-selected` on each button in HTML.',
        },
        solution: {
          language: "CSS",
          code: `.cluster { display: flex; flex-wrap: wrap; gap: 0.5rem; }\n.tab-pill {\n  padding: 0.5rem 1rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 999px;\n  background: #fff;\n  font: inherit;\n  &:hover { background: #f1f5f9; }\n  &:focus-visible { outline: 2px solid #1d4ed8; outline-offset: 2px; }\n  &[aria-selected="true"] { background: #1d4ed8; border-color: #1d4ed8; color: #fff; }\n}`,
          explanation: {
            ar: "شيفرة مسطّحة ونظيفة تضمن تزامن الإتاحة والتنسيق وسهولة إعادة استخدام الزر في أي حاوية.",
            en: "Flat, portable styling that guarantees ARIA-visual parity and margin-free reusability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "في BEM: لا تكرر عمق DOM في الأسماء، ولا تضع `margin` خارجيًا على الـBlock، واقرن الـModifier بكتلته دائمًا.",
      "اربط الحالات البصرية بسمات `aria-*` و`data-*` (CUBE Exception) لتتطابق الواجهة مع الإتاحة تلقائيًا.",
      "استخدم Native CSS Nesting (`&`) للحالات والاستعلامات بحد أقصى مستويين، وتذكّر أنه لا يدمج نصوصًا مثل `&__el`.",
    ],
    takeawaysEn: [
      "In BEM: avoid multi-level element chaining, keep outer margins off standalone Blocks, and pair Modifiers with Blocks.",
      "Drive visual state from `aria-*` and `data-*` attributes (CUBE Exceptions) so UI and accessibility stay in sync.",
      "Limit Native CSS Nesting (`&`) to shallow states/media/container queries—and remember it does not concatenate `&__el` strings.",
    ],
    glossary: [
      {
        term: "CUBE CSS",
        definition: {
          ar: "منهجية CSS حديثة (Composition, Utility, Block, Exception) تستفيد من التتالي والسمات الدلالية `data-*`/`aria-*`.",
          en: "A modern CSS methodology (Composition, Utility, Block, Exception) embracing the cascade and semantic attribute hooks.",
        },
      },
      {
        term: "BEM Mix",
        definition: {
          ar: "وضع فئتين على عنصر واحد (مثل `header__nav nav`) لفصل دور التموضع الخارجي عن المكوّن المستقل.",
          en: "Combining a layout-context class and a standalone Block class on one element to keep Blocks margin-free and reusable.",
        },
      },
    ],
    code: `<style>
  @layer composition, components;

  @layer composition {
    /* فصل التخطيط والمسافات تمامًا عن المكوّنات */
    .cluster {
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem;
      font-family: system-ui, sans-serif;
    }
  }

  @layer components {
    .tab-pill {
      padding: 0.5rem 1.05rem;
      border: 1px solid #cbd5e1;
      border-radius: 999px;
      background: #ffffff;
      color: #334155;
      font: inherit;
      font-weight: 600;
      cursor: pointer;

      &:hover {
        background: #f1f5f9;
      }
      &:focus-visible {
        outline: 2px solid #1d4ed8;
        outline-offset: 2px;
      }
      /* الاستثناء الدلالي: الحالة البصرية مرتبطة مباشرة بسمة ARIA! */
      &[aria-selected="true"] {
        background: #1d4ed8;
        border-color: #1e40af;
        color: #ffffff;
      }
    }
  }
</style>

<div class="cluster" role="tablist" aria-label="أقسام المسار">
  <button type="button" class="tab-pill" role="tab" aria-selected="true">المعمارية (aria-selected="true")</button>
  <button type="button" class="tab-pill" role="tab" aria-selected="false">الأداء</button>
  <button type="button" class="tab-pill" role="tab" aria-selected="false">إتاحة الوصول</button>
</div>`,
    quiz: [
      {
        questionAr:
          "لماذا لا تعمل الشيفرة `.card { &__title { color: blue; } }` في **Native CSS Nesting** بالمتصفح (خلافًا لـSass)؟",
        questionEn:
          "Why is `.card { &__title { color: blue; } }` invalid in **Native CSS Nesting** (unlike Sass)?",
        optionsAr: [
          "لأن CSS Nesting لا يدمج السلاسل النصية لتوليد أسماء فئات جديدة، بل يمثّل `&` محدد الأب كاملًا.",
          "لأن اللون الأزرق غير مدعوم في التعشيش.",
          "لأن `__` محجوز لـJavaScript.",
          "لأن التعشيش يعمل فقط داخل `@layer`.",
        ],
        optionsEn: [
          "Native CSS Nesting does not perform string concatenation; `&` represents the full parent selector.",
          "Named colors are unsupported in nesting.",
          "`__` is reserved for JavaScript.",
          "Nesting only works inside `@layer`.",
        ],
        answer: 0,
        explanationAr:
          "في CSS الأصلي يمثّل `&` المحدد الأب (`.card`) مثل `:is(.card)` ولا يلصق سلاسل نصية؛ اكتب `.card__title` صراحةً.",
        explanationEn:
          "In native CSS, `&` references the parent selector object rather than concatenating text strings; write `.card__title` explicitly.",
      },
      {
        questionAr:
          'ما الميزة الإتاحية والهندسية لربط تنسيق التبويب النشط بالمحدد `.tab[aria-selected="true"]` بدل فئة `.tab--active` منفصلة؟',
        questionEn:
          'What is the accessibility and engineering advantage of styling `.tab[aria-selected="true"]` instead of a separate `.tab--active` class?',
        optionsAr: [
          "يجعل الملف أكبر حجمًا.",
          "يضمن أن الحالة البصرية وحالة قارئ الشاشة (`ARIA`) لا يمكن أن تنفصلا أبدًا لأن السمة نفسها تحرك كليهما.",
          "يخفي العنصر عن لوحة المفاتيح.",
          "يلغي الحاجة إلى `:focus-visible`.",
        ],
        optionsEn: [
          "It increases CSS size.",
          "It guarantees visual state and screen-reader ARIA state can never drift out of sync because one attribute drives both.",
          "It hides the tab from keyboards.",
          "It replaces `:focus-visible`.",
        ],
        answer: 1,
        explanationAr:
          "استخدام سمات ARIA كخطافات تنسيق (مبدأ CUBE Exception) يفرض إتاحة صحيحة بحكم التصميم.",
        explanationEn:
          "Tying styling directly to ARIA state enforces accessibility correctness by construction.",
      },
      {
        questionAr:
          "لماذا يُنصح في BEM وCUBE CSS بعدم وضع `margin-bottom: 1.5rem` على كتلة مكوّن مستقل مثل `.alert-box`؟",
        questionEn:
          "Why do BEM and CUBE CSS advise against placing external `margin-bottom` on a standalone Block like `.alert-box`?",
        optionsAr: [
          "لأن `margin` محظور داخل المكوّنات.",
          "لكي يبقى المكوّن قابلًا لإعادة الاستخدام في أي سياق (قائمة، شبكة، شريط جانبي) وتتحكم الحاوية الأب في التباعد عبر `gap` أو Mix.",
          "لأن `margin-bottom` يبطئ GPU.",
          "لأن `gap` لا يعمل مع Flexbox.",
        ],
        optionsEn: [
          "`margin` is deprecated inside components.",
          "So the Block stays portable across any parent layout, delegating spacing to parent `gap` or a BEM Mix.",
          "`margin-bottom` slows down the GPU.",
          "`gap` does not work in Flexbox.",
        ],
        answer: 1,
        explanationAr:
          "عزل المكوّن عن محيطه يمنع الفراغات الشاذة عند نقله إلى حاوية جديدة ويحصر التباعد في طبقة التخطيط.",
        explanationEn:
          "Keeping Blocks margin-free prevents awkward stray gaps when reusing components in new layouts.",
      },
      {
        questionAr:
          "في منهجية BEM، أي من الآتي يمثّل **BEM Mix** صحيحًا يفصل تموضع الزر داخل شريط التنقل عن تصميم الزر نفسه؟",
        questionEn:
          "Which HTML class attribute demonstrates a clean **BEM Mix** separating navbar layout placement from the button's own styling?",
        optionsAr: [
          '`class="navbar__cta btn btn--primary"`',
          '`class="navbar__header__nav__btn--primary"`',
          '`class="btn--primary"`',
          '`class="#navbar .btn"`',
        ],
        optionsEn: [
          '`class="navbar__cta btn btn--primary"`',
          '`class="navbar__header__nav__btn--primary"`',
          '`class="btn--primary"`',
          '`class="#navbar .btn"`',
        ],
        answer: 0,
        explanationAr:
          "تتولى `navbar__cta` موضع الزر داخل الشريط فقط، بينما تتولى `btn btn--primary` المظهر المستقل للزر.",
        explanationEn:
          "`navbar__cta` handles layout placement inside the navbar while `btn btn--primary` owns the button's independent appearance.",
      },
    ],
  },
];
