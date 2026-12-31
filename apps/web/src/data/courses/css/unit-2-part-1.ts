import type { CourseLesson } from "@/data/course-types";

export const cssUnit2Part1: CourseLesson[] = [
  {
    slug: "cascade-conflicts",
    titleAr: "التتالي (Cascade) والأولوية (Specificity) والإرث وحل التعارضات",
    titleEn: "The Cascade, Specificity, Inheritance, and resolving conflicts",
    summaryAr:
      "فهم الخوارزمية الرياضية الكاملة التي يحسم بها المتصفح تعارضات CSS: الأصل والأهمية (`!important`)، سياق التغليف، طبقات التتالي (`@layer`)، حساب متجه الأولوية (`Specificity`)، ترتيب المصدر، والإرث والكلمات المفتاحية الشاملة الخمس.",
    summaryEn:
      "Master the exact W3C algorithm browsers run to resolve conflicting CSS rules: origin and importance (`!important`), encapsulation context, cascade layers, specificity tuple math, source order, inheritance, and all five CSS-wide keywords.",
    duration: "85 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts",
    prerequisitesAr: [
      "إتقان محددات CSS الأساسية والمركّبة (`class`، `id`، الفئات الزائفة، والروابط).",
      "فهم شجرة DOM وتوريث البنية الهرمية بين العناصر الآباء والأبناء.",
    ],
    prerequisitesEn: [
      "Mastery of basic and compound CSS selectors (`class`, `id`, pseudo-classes, combinators).",
      "Understanding of DOM hierarchy between parent and descendant elements.",
    ],
    objectivesAr: [
      "تتبع مراحل خوارزمية التتالي (`Cascade`) الخمس بالترتيب القياسي وفق مواصفة `CSS Cascading and Inheritance Level 4/5`.",
      "شرح لماذا يعكس `!important` ترتيب الأصول بحيث تنتصر أنماط إتاحة المستخدم دائمًا على أنماط المطوّر.",
      "حساب متجه الأولوية الثلاثي `(ID, Class/Attr/Pseudo-class, Element/Pseudo-element)` بدقة، وفهم أثر `:where()` و`:is()` و`:not()` و`:has()`.",
      "التمييز بين الخصائص الموروثة وغير الموروثة، وتطبيق الكلمات المفتاحية الخمس (`inherit`, `initial`, `unset`, `revert`, `revert-layer`) في مواضعها الصحيحة.",
    ],
    objectivesEn: [
      "Trace all stages of the W3C Cascade algorithm (`CSS Cascading and Inheritance Level 4/5`) in exact precedence order.",
      "Explain why `!important` reverses origin precedence so user accessibility stylesheets always beat author `!important` rules.",
      "Calculate the three-component specificity tuple `(ID, Class/Attr/Pseudo-class, Element/Pseudo-element)` accurately, including `:where()`, `:is()`, `:not()`, and `:has()`.",
      "Distinguish inherited from non-inherited properties and choose accurately among `inherit`, `initial`, `unset`, `revert`, and `revert-layer`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "خوارزمية التتالي (`Cascade`) الكاملة: كيف يختار المتصفح قيمة واحدة لكل خاصية؟",
          en: "The full Cascade algorithm: how browsers pick one winning value per property",
        },
        paragraphs: {
          ar: [
            "عندما تستهدف خمس قواعد CSS مختلفة الزرّ نفسه وتعطيه خمسة ألوان متضاربة، لا يخمّن المتصفح؛ بل ينفّذ خوارزمية حتمية تُسمّى **التتالي (`The Cascade`)** على مستوى كل **تصريح (`Declaration`)** على حدة (وليس القاعدة كاملة). إذا فازت قاعدة باللون `color` وفازت قاعدة أخرى بالخلفية `background-color`، يدمج المتصفح الفائزين معًا في النتيجة النهائية.",
            "يمرّ حسم التعارض عبر **مراتب متسلسلة صارمة**؛ إذا حُسم التعارض في مرتبة عليا، يتوقف المتصفح ولا ينظر أبدًا للمراتب الأدنى: (1) **الأصل والأهمية (`Origin & Importance`)**، ثم (2) **سياق التغليف (`Encapsulation Context / Shadow DOM`)**، ثم (3) **طبقات التتالي (`@layer`)**، ثم (4) **الأنماط السطرية (`Inline style`) وأولوية المحدد (`Specificity`)**، وأخيرًا (5) **ترتيب الظهور في المصدر (`Source Order`)** حيث يفوز التصريح الأحدث.",
            "تُعدّ مرتبة **الأصل والأهمية** من أعمق الأسرار الهندسية في CSS: توجد ثلاثة أصول رئيسية هي **المتصفح (`User-Agent`)**، و**المستخدم (`User`)** (مثلاً ورقة أنماط يضيفها مستخدم ضعيف البصر لتكبير الخطوط)، و**المطوّر (`Author`)**. في القواعد العادية، يتفوّق المطوّر على المستخدم وعلى المتصفح. لكن عند إضافة `!important` **ينعكس الترتيب تمامًا**! فتصبح أنماط المتصفح `!important`، ثم أنماط المستخدم `!important`، **أقوى** من أنماط المطوّر `!important` — وهو تصميم مقصود يضمن ألّا يستطيع أي موقع مصادرة تفضيلات إتاحة المستخدم.",
          ],
          en: [
            "When five CSS rules target the same button with conflicting colors, the browser never guesses. It runs a deterministic algorithm called **the Cascade** independently for every single **declaration** (not per ruleset). One rule can win `color` while another wins `background-color`, and the engine merges the winners.",
            "Conflict resolution evaluates strict tiers from highest to lowest—stopping as soon as one tier breaks the tie: (1) **Origin & Importance**, (2) **Encapsulation Context (Shadow DOM)**, (3) **Cascade Layers (`@layer`)**, (4) **Inline styles & Selector Specificity**, and (5) **Source Order** (last declared wins).",
            "A crucial insight of **Origin & Importance** is how `!important` works across the three stylesheet origins—**User-Agent (browser)**, **User**, and **Author**. For normal declarations, Author beats User beats User-Agent. For `!important` declarations, **origin order reverses**: User-Agent `!important` beats User `!important` beats Author `!important`. This guarantees a website can never override critical browser or user accessibility overrides.",
          ],
        },
        table: {
          title: {
            ar: "ترتيب الأسبقية في التتالي (من الأقوى إلى الأضعف)",
            en: "Cascade precedence order (strongest to weakest)",
          },
          headers: {
            ar: ["المرتبة", "المصدر / الآلية", "ملاحظة هندسية"],
            en: ["Rank", "Origin / Mechanism", "Engineering note"],
          },
          rows: [
            {
              cellsAr: [
                "1 (الأقوى)",
                "انتقالات CSS النشطة (`Transition declarations`)",
                "تتقدم أثناء الانتقال لضمان سلاسة الحركة البصرية.",
              ],
              cellsEn: [
                "1 (Strongest)",
                "Active CSS transitions (`Transition declarations`)",
                "Takes precedence during an active transition for smooth interpolation.",
              ],
            },
            {
              cellsAr: [
                "2",
                "تصريحات المتصفح المهمة (`User-Agent !important`)",
                "تحمي قواعد المتصفح الجوهرية (مثل عناصر لا ينبغي كسر سلوكها).",
              ],
              cellsEn: [
                "2",
                "User-Agent `!important`",
                "Protects essential browser invariants.",
              ],
            },
            {
              cellsAr: [
                "3",
                "تصريحات المستخدم المهمة (`User !important`)",
                "تمنح المستخدم وإضافات الإتاحة الكلمة العليا فوق أي موقع.",
              ],
              cellsEn: [
                "3",
                "User `!important`",
                "Gives end users and assistive extensions final authority over websites.",
              ],
            },
            {
              cellsAr: [
                "4",
                "تصريحات المطوّر المهمة (`Author !important`)",
                "تكسر الأولوية العادية لكنها تعقّد الصيانة — تجنّبها إلا للضرورات.",
              ],
              cellsEn: [
                "4",
                "Author `!important`",
                "Overrides normal author rules but triggers specificity wars—avoid by default.",
              ],
            },
            {
              cellsAr: [
                "5",
                "حركات `@keyframes` النشطة (`Animation declarations`)",
                "تتفوّق على تصريحات المطوّر العادية أثناء تشغيل الحركة.",
              ],
              cellsEn: [
                "5",
                "Active `@keyframes` animations",
                "Overrides normal author styles while animating.",
              ],
            },
            {
              cellsAr: [
                "6",
                "تصريحات المطوّر العادية (`Author normal`)",
                "تُحسم داخليًا عبر `@layer` ← `Inline style` ← `Specificity` ← `Source order`.",
              ],
              cellsEn: [
                "6",
                "Author normal declarations",
                "Resolved internally via `@layer` → `Inline style` → `Specificity` → `Source order`.",
              ],
            },
            {
              cellsAr: [
                "7–8 (الأضعف)",
                "تصريحات المستخدم العادية ثم المتصفح العادية (`UA normal`)",
                "الأنماط الافتراضية للمتصفح مثل هوامش `<h1>` وخط `<a>` السفلي.",
              ],
              cellsEn: [
                "7–8 (Weakest)",
                "User normal, then User-Agent normal",
                "Default browser stylesheet (e.g., `<h1>` margins, link underlines).",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حساب متجه الأولوية (`Specificity`) وأثر `:where()` و`:is()` و`:has()`",
          en: "Specificity tuple math and `:where()`, `:is()`, `:not()`, `:has()`",
        },
        paragraphs: {
          ar: [
            "داخل المرتبة الواحدة، تُقارن المحددات عبر **متجه ثلاثي القيم `(A, B, C)`** — وليس رقمًا عشريًا واحدًا! يمثّل **`A`** عدد محددات المعرّف (`#id`)، و**`B`** عدد الفئات (`.class`) والسمات (`[type='text']`) والفئات الزائفة (`:hover`)، و**`C`** عدد أسماء العناصر (`button`, `p`) والعناصر الزائفة (`::before`). المقارنة **معجمية خانةً بخانة**: أي محدد بوزن `(1, 0, 0)` يهزم **دائمًا** محددًا بوزن `(0, 99, 0)` مهما كثرت الفئات؛ لأن الخانة `A` لا «تفيض» من الخانة `B`.",
            'المحدد الشامل `*` والروابط التركيبية (`>`, `+`, `~`, المسافة) تضيف **`(0, 0, 0)`** لا وزن لها. أما الأنماط السطرية (`style="..."`) فتقع في مرتبة أعلى من أي محدد في ورقة الأنماط، ولا يكسرها سوى `!important` أو طبقة أعلى في سياق آخر.',
            "قدّمت CSS الحديثة أداة ثورية لإدارة الأولوية: الفئة الزائفة **`:where(...)`** تحمل دائمًا أولوية **صفرية `(0, 0, 0)`** مهما كان بداخلها (حتى `#id`!)، مما يجعلها مثالية لقواعد الأساس وإعادة الضبط التي تريد تسهيل تجاوزها لاحقًا. على العكس، كل من **`:is(...)`** و**`:not(...)`** و**`:has(...)`** لا تضيف وزنًا لنفسها بل تتبنّى **أعلى أولوية بين وسطائها** — فمثلاً `:is(.btn, #cta)` يكتسب الوزن `(1, 0, 0)` حتى لو طابق عنصرًا عبر `.btn` فقط!",
          ],
          en: [
            "Within the same cascade layer and origin, selectors compete using a **three-component tuple `(A, B, C)`**—never a single base-10 number. **`A`** counts `#id` selectors; **`B`** counts `.class`, `[attribute]`, and `:pseudo-class` selectors; **`C`** counts element (`button`) and `::pseudo-element` selectors. Comparison is **lexicographic**: `(1, 0, 0)` ALWAYS beats `(0, 99, 0)` because columns never carry over.",
            'The universal selector `*` and combinators (`>`, `+`, `~`, descendant space) contribute **`(0, 0, 0)`**. Inline `style="..."` declarations sit above every stylesheet selector regardless of ID count (only `!important` beats them).',
            "Modern CSS adds fine-grained specificity control: **`:where(...)`** always evaluates to **`(0, 0, 0)`** regardless of its arguments—ideal for overridable base/reset styles. In contrast, **`:is(...)`**, **`:not(...)`**, and **`:has(...)`** contribute zero weight of their own but adopt the **highest specificity among their arguments**—so `:is(.btn, #cta)` carries `(1, 0, 0)` even when matching `.btn`!",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* (0, 0, 0) — أولوية صفرية بفضل :where() يسهل تجاوزها بأي فئة */
:where(button, .btn) {
  background: #e2e8f0;
  color: #0f172a;
}

/* (0, 1, 0) — فئة واحدة فقط تفوز فورًا على :where() */
.btn-primary {
  background: #1d4ed8;
  color: #ffffff;
}

/* (1, 0, 0) — :is() يرث أعلى وزن من وسطائه (#hero-cta) */
:is(.btn-secondary, #hero-cta) {
  background: #0f766e;
}`,
          expectedOutput: "زر عادي ← خلفية #e2e8f0 ونص #0f172a\n.btn-primary ← خلفية #1d4ed8 ونص أبيض (يفوز على :where)\n#hero-cta ← خلفية #0f766e",
          explanation: {
            ar: "استخدم `:where()` لتغليف أنماط المكوّن الافتراضية بحيث يستطيع المستهلك تجاوزها بفئة بسيطة واحدة دون اللجوء إلى `!important` أو تضخيم المحددات.",
            en: "Wrap default component rules in `:where()` so consumers can override them with a single class instead of escalating selectors or reaching for `!important`.",
          },
        },
      },
      {
        title: {
          ar: "الإرث (`Inheritance`) والكلمات المفتاحية الشاملة الخمس للتحكم الدقيق",
          en: "Inheritance and the five CSS-wide keywords",
        },
        paragraphs: {
          ar: [
            "إذا لم يطابق أي تصريح خاصيةً ما على عنصر معيّن، يتحقق المتصفح هل هذه الخاصية **موروثة (`Inherited`)** أم لا. الخصائص المتعلقة بالخط والنص واللغة (مثل `color`, `font-family`, `font-size`, `line-height`, `direction`, `text-align`, `visibility`, والمتغيرات `--*`) تُورّث تلقائيًا من العنصر الأب إلى الأبناء؛ لأنك لا تريد تكرار `font-family` على كل `<span>` و`<strong>`. في المقابل، خصائص الصندوق والتخطيط (`margin`, `padding`, `border`, `background`, `width`, `display`) **لا تُورّث**؛ تخيّل الفوضى لو ورث كل ابن `border: 1px solid` من الحاوية الأب!",
            "للتحكم الصريح في الإرث وإعادة الضبط، توفّر CSS خمس **كلمات مفتاحية شاملة (`CSS-wide Keywords`)** تقبلها كل خاصية تقريبًا: **`inherit`** (إجبار الإرث من الأب حتى لخصائص مثل `border`)، و**`initial`** (إرجاع الخاصية إلى القيمة الأولية في مواصفة W3C — انتبه: القيمة الأولية لـ`display` على `<div>` هي `inline` وليست `block`!)، و**`unset`** (يعمل كـ`inherit` للخصائص الموروثة وكـ`initial` لغير الموروثة)، و**`revert`** (الأكثر فائدة عمليًا: يتراجع عن أنماط المطوّر ويعيد القيمة إلى **ورقة أنماط المتصفح/المستخدم** فيبقى `<div>` بقيمة `block`!)، وأخيرًا **`revert-layer`** (يتراجع عن الطبقة `@layer` الحالية فقط إلى الطبقة السابقة).",
          ],
          en: [
            "When no declaration sets a property on an element, the browser checks whether it is **inherited**. Typographic and linguistic properties (`color`, `font-family`, `font-size`, `line-height`, `direction`, `text-align`, `visibility`, and custom properties `--*`) inherit down the DOM tree. Box-model and layout properties (`margin`, `padding`, `border`, `background`, `width`, `display`) do **not** inherit—otherwise every child inside a bordered card would gain duplicate borders.",
            "Five **CSS-wide keywords** work on virtually every property: **`inherit`** forces inheritance from the parent; **`initial`** resets to the W3C specification's initial value (caution: `display: initial` makes a `<div>` become `inline`!); **`unset`** acts like `inherit` for inherited properties and `initial` for non-inherited ones; **`revert`** rolls back author styles to the **User-Agent/User stylesheet** (keeping `<div>` as `block`!); and **`revert-layer`** rolls back only the current `@layer`.",
          ],
        },
        table: {
          title: {
            ar: "الفرق الدقيق بين الكلمات المفتاحية الشاملة الخمس في CSS",
            en: "Exact behavior of the five CSS-wide keywords",
          },
          headers: {
            ar: [
              "الكلمة المفتاحية",
              "للخاصية الموروثة (مثل `color`)",
              "لغير الموروثة (مثل `display` على `<div>`)",
            ],
            en: [
              "Keyword",
              "Inherited property (e.g., `color`)",
              "Non-inherited (e.g., `display` on `<div>`)",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`inherit`",
                "يأخذ القيمة المحسوبة للأب.",
                "يجبر العنصر على وراثة قيمة الأب.",
              ],
              cellsEn: [
                "`inherit`",
                "Takes parent's computed value.",
                "Forces inheritance from parent.",
              ],
            },
            {
              cellsAr: [
                "`initial`",
                "القيمة الأولية في المواصفة (`canvastext`).",
                "القيمة الأولية في المواصفة (`inline`!).",
              ],
              cellsEn: [
                "`initial`",
                "W3C spec initial value (`canvastext`).",
                "W3C spec initial value (`inline`!).",
              ],
            },
            {
              cellsAr: [
                "`unset`",
                "يعمل مثل `inherit`.",
                "يعمل مثل `initial` (`inline`!).",
              ],
              cellsEn: [
                "`unset`",
                "Behaves like `inherit`.",
                "Behaves like `initial` (`inline`!).",
              ],
            },
            {
              cellsAr: [
                "`revert`",
                "يرجع لأنماط المتصفح/المستخدم ثم الإرث.",
                "يرجع لأنماط المتصفح (`block` لـ`<div>`).",
              ],
              cellsEn: [
                "`revert`",
                "Reverts to UA/User origin, then inherits.",
                "Reverts to UA stylesheet (`block` for `<div>`).",
              ],
            },
            {
              cellsAr: [
                "`revert-layer`",
                "يتراجع للطبقة `@layer` السابقة فقط.",
                "يتراجع للطبقة `@layer` السابقة فقط.",
              ],
              cellsEn: [
                "`revert-layer`",
                "Rolls back only the current `@layer`.",
                "Rolls back only the current `@layer`.",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية وإتاحة: `CSP style-src` وإساءة استخدام `!important`",
            en: "Security & accessibility note: `CSP style-src` and `!important` misuse",
          },
          body: {
            ar: "في التطبيقات المحمية بسياسة أمن محتوى صارمة (`Content-Security-Policy: style-src 'self'`), يحظر المتصفح الأنماط السطرية `style=\"...\"` ما لم تتوفر `nonce` أو `unsafe-inline` (التي تفتح ثغرات حقن CSS لقراءة بيانات حساسة عبر محددات السمات). كما أن الإفراط في `!important` ورفع الأولوية بالمعرّفات `#id` يعقّد صيانة التصميم ويصطدم بأدوات التخصيص الخاصة بالمستخدمين.",
            en: "Under a strict `Content-Security-Policy: style-src 'self'`, inline `style=\"...\"` attributes are blocked unless you weaken CSP with `unsafe-inline` (which increases CSS injection risk). Avoid inline styles and `!important` wars by keeping styles in external stylesheets with low, flat specificity.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن 11 فئة (`.a.b.c...`) تهزم معرّفًا واحدًا (`#id`)",
          en: "Thinking 11 classes can outweigh a single `#id`",
        },
        body: {
          ar: "الأولوية متجه `(A, B, C)` وليست عددًا عشريًا؛ `(0, 11, 0)` يظل أصغر من `(1, 0, 0)`. الحل الصحيح هو تجنّب `#id` تمامًا في محددات التنسيق والاكتفاء بالفئات و`@layer`.",
          en: "Specificity is a tuple `(A, B, C)`, not a base-10 integer; `(0, 11, 0)` always loses to `(1, 0, 0)`. Keep `#id` for anchors/ARIA and style with classes and `@layer`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `all: unset` على `<button>` أو `<input>` دون حذر",
          en: "Applying `all: unset` blindly to `<button>` or `<input>`",
        },
        body: {
          ar: "`all: unset` يمحو حتى مؤشر التركيز الافتراضي (`outline`) والـ`cursor` ومظهر الزر، مما يكسر إتاحة لوحة المفاتيح. إذا استخدمت `all: revert` أو `all: unset`، أعد دائمًا تعريف `:focus-visible` بوضوح.",
          en: "`all: unset` strips default focus outlines and native affordances, breaking keyboard accessibility. Always restore clear `:focus-visible` styles whenever resetting controls.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: تفكيك حرب الأولوية (`!important`) باستخدام `:where()` و`revert`",
          en: "Hands-on exercise: dismantle a `!important` war using `:where()` and `revert`",
        },
        prompt: {
          ar: "لديك قاعدة قديمة `#toolbar .action-btn { background: #475569; }` وقعت في تعارض مع `.btn-danger { background: #dc2626; }` فاضطر مطوّر سابق لكتابة `!important`. أعد هيكلة القواعد في المحرر دون أي `#id` ودون أي `!important` بحيث تفوز فئة الحالة `.btn-danger` بسلاسة، واستخدم `revert` لاستعادة سلوك متصفح أصلي.",
          en: "A legacy rule `#toolbar .action-btn { background: #475569; }` blocked `.btn-danger`, prompting someone to add `!important`. Refactor the CSS without `#id` or `!important` using `:where()` so `.btn-danger` wins cleanly, and demonstrate `revert`.",
        },
        requirements: {
          ar: [
            "تغليف نمط الزر الأساسي داخل `:where(.action-btn)` ليكون وزنه `(0, 0, 0)`.",
            "جعل `.btn-danger` (بوزن `(0, 1, 0)`) يفوز تلقائيًا دون `!important`.",
            "إظهار فرق `all: revert` مقابل `all: initial` على عنصر تنبيه أو زر.",
          ],
          en: [
            "Wrap base button styling in `:where(.action-btn)` for `(0, 0, 0)` specificity.",
            "Let `.btn-danger` at `(0, 1, 0)` override the base cleanly without `!important`.",
            "Show how `revert` restores User-Agent styling cleanly.",
          ],
        },
        hint: {
          ar: "استبدل `#toolbar .action-btn` بـ`:where(.toolbar .action-btn)` حتى يظل السياق واضحًا لكن الوزن يساوي صفرًا.",
          en: "Replace `#toolbar .action-btn` with `:where(.toolbar .action-btn)` to preserve context with zero specificity.",
        },
        solution: {
          language: "CSS",
          code: `:where(.toolbar .action-btn) {\n  padding: 0.55rem 1rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.5rem;\n  background: #475569;\n  color: #ffffff;\n  font: inherit;\n}\n\n/* وزن (0, 1, 0) يتفوق بسهولة على (0, 0, 0) بدون !important */\n.btn-danger {\n  background: #dc2626;\n  border-color: #991b1b;\n}\n\n.btn-native-reset {\n  all: revert;\n  font: inherit;\n}`,
          explanation: {
            ar: "انخفض وزن النمط الأساسي من `(1, 1, 0)` إلى `(0, 0, 0)`، فأصبحت فئة حالة واحدة كافية للتخصيص بدون `!important`.",
            en: "Dropping the base rule from `(1, 1, 0)` to `(0, 0, 0)` lets a single state class win with zero `!important` flags.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يحسم التتالي كل تصريح عبر: الأصل والأهمية ← سياق Shadow DOM ← `@layer` ← السطري والأولوية `(A,B,C)` ← ترتيب المصدر.",
      "يعكس `!important` ترتيب الأصول لحماية أنماط إتاحة المستخدم فوق أنماط الموقع.",
      "`:where()` يعطي أولوية `(0,0,0)`، بينما `:is()` و`:not()` و`:has()` تأخذ أعلى أولوية بين وسطائها.",
      "استخدم `revert` لاستعادة نمط المتصفح الافتراضي بدل `initial` الذي قد يحوّل `<div>` إلى `inline`.",
    ],
    takeawaysEn: [
      "The cascade resolves every declaration via Origin & Importance → Encapsulation → `@layer` → Inline/Specificity `(A,B,C)` → Source Order.",
      "`!important` reverses origin precedence so user accessibility styles always win.",
      "`:where()` has `(0,0,0)` specificity; `:is()`, `:not()`, and `:has()` adopt their highest-weight argument.",
      "Prefer `revert` over `initial` when rolling back to default browser element styles.",
    ],
    glossary: [
      {
        term: "Specificity Tuple (A, B, C)",
        definition: {
          ar: "متجه ثلاثي يقارن عدد المعرّفات (`A`)، ثم الفئات والسمات والفئات الزائفة (`B`)، ثم العناصر والعناصر الزائفة (`C`) معجميًا.",
          en: "A three-part vector comparing IDs (`A`), classes/attributes/pseudo-classes (`B`), and elements/pseudo-elements (`C`) lexicographically.",
        },
      },
      {
        term: "CSS-wide Keywords",
        definition: {
          ar: "الكلمات المفتاحية الخمس (`inherit`, `initial`, `unset`, `revert`, `revert-layer`) المقبولة في جميع خصائص CSS للتحكم في التتالي والإرث.",
          en: "The five universal values (`inherit`, `initial`, `unset`, `revert`, `revert-layer`) accepted by all CSS properties.",
        },
      },
      {
        term: "User-Agent Stylesheet",
        definition: {
          ar: "ورقة الأنماط الافتراضية المدمجة في المتصفح التي تحدد المظهر المبدئي لعناصر HTML قبل إضافة أي CSS من المطوّر.",
          en: "The browser's built-in default stylesheet defining baseline HTML rendering before author CSS loads.",
        },
      },
    ],
    code: `<style>
  .demo-wrap {
    display: grid;
    gap: 1rem;
    font-family: system-ui, sans-serif;
    color: #0f172a; /* خاصية موروثة للأبناء */
  }
  .btn-row { display: flex; flex-wrap: wrap; gap: 0.75rem; }

  /* (0, 0, 0) بفضل :where() — أساس نظيف يسهل تجاوزه */
  :where(.btn-row button) {
    padding: 0.6rem 1.1rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.5rem;
    background: #e2e8f0;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  /* (0, 1, 0) فئة واحدة تهزم :where() بسهولة */
  .primary {
    background: #1d4ed8;
    border-color: #1e40af;
    color: #ffffff;
  }

  /* (1, 0, 0) المعرّف يهزم الفئات حتى لو سبقها أو تبعها */
  #submit {
    background: #0f766e;
    border-color: #115e59;
    color: #ffffff;
  }

  /* (0, 2, 0) فئتان لن تهزما #submit (1, 0, 0) */
  .btn-row .primary.override-attempt {
    background: #dc2626;
  }

  .revert-btn {
    all: revert;
    font: inherit;
  }
</style>

<div class="demo-wrap">
  <p>جرّب إزالة <code>#submit</code> أو استبداله بـ <code>:where(#submit)</code> وراقب أي لون يفوز:</p>
  <div class="btn-row">
    <button type="button">زر أساسي (:where 0,0,0)</button>
    <button type="button" class="primary">زر فئة (.primary 0,1,0)</button>
    <button type="button" id="submit" class="primary override-attempt">معرّف (#submit 1,0,0 يهزم فئتين)</button>
    <button type="button" class="primary revert-btn">مُعاد للمتصفح (all: revert)</button>
  </div>
</div>`,
    quiz: [
      {
        questionAr:
          "أي التصريحين يفوز عند تطبيقهما على العنصر نفسه: تصريح المطوّر `Author !important` أم تصريح المستخدم `User !important`؟",
        questionEn:
          "Which declaration wins on the same element: an `Author !important` rule or a `User !important` rule?",
        optionsAr: [
          "يفوز `Author !important` دائمًا لأن الموقع أحدث من المتصفح.",
          "يفوز `User !important` لأن `!important` يعكس ترتيب الأصول لحماية إتاحة المستخدم.",
          "يتعادلان فيحسم ترتيب السطر فقط.",
          "يتجاهل المتصفح كليهما ويعود للقيمة الأولية.",
        ],
        optionsEn: [
          "`Author !important` always wins because site styles load last.",
          "`User !important` wins because `!important` reverses origin precedence to protect user accessibility.",
          "They tie and source order decides.",
          "The browser ignores both and uses `initial`.",
        ],
        answer: 1,
        explanationAr:
          "في القواعد العادية يتفوّق المطوّر على المستخدم، لكن عند استخدام `!important` ينعكس الترتيب فتتفوّق أنماط المستخدم والمتصفح المهمة على أنماط المطوّر المهمة.",
        explanationEn:
          "Normal declarations favor Author over User, but `!important` reverses origin precedence so User `!important` styles override Author `!important` styles.",
      },
      {
        questionAr:
          "ما متجه الأولوية `(A, B, C)` للمحدد `:where(#nav) .menu > li:hover::after`؟",
        questionEn:
          "What is the `(A, B, C)` specificity tuple of `:where(#nav) .menu > li:hover::after`?",
        optionsAr: ["`(1, 2, 2)`", "`(0, 2, 2)`", "`(0, 1, 2)`", "`(0, 0, 0)`"],
        optionsEn: ["`(1, 2, 2)`", "`(0, 2, 2)`", "`(0, 1, 2)`", "`(0, 0, 0)`"],
        answer: 1,
        explanationAr:
          "`:where(#nav)` يضيف `(0, 0, 0)` رغم وجود `#nav`؛ وتضيف `.menu` و`:hover` قيمتين في الخانة `B`، وتضيف `li` و`::after` قيمتين في الخانة `C`، فيكون المجموع `(0, 2, 2)`.",
        explanationEn:
          "`:where(#nav)` contributes `(0, 0, 0)`; `.menu` and `:hover` add 2 to `B`; `li` and `::after` add 2 to `C`, yielding `(0, 2, 2)`.",
      },
      {
        questionAr:
          "ماذا يحدث لعنصر `<div>` عند تطبيق `display: initial` مقارنةً بـ`display: revert`؟",
        questionEn:
          "What happens to a `<div>` when you apply `display: initial` versus `display: revert`?",
        optionsAr: [
          "كلاهما يجعله `block`.",
          "`initial` يجعله `inline` (القيمة الأولية بالمواصفة)، بينما `revert` يعيده إلى `block` (نمط المتصفح).",
          "`initial` يخفيه (`none`)، بينما `revert` يبقيه `flex`.",
          "لا تأثير لهما لأن `display` خاصية موروثة.",
        ],
        optionsEn: [
          "Both make it `block`.",
          "`initial` sets it to `inline` (the W3C spec initial value), while `revert` restores `block` (from the User-Agent stylesheet).",
          "`initial` hides it (`none`), while `revert` sets `flex`.",
          "Neither has any effect because `display` is inherited.",
        ],
        answer: 1,
        explanationAr:
          "القيمة الأولية لخاصية `display` في المواصفة هي `inline` لكل العناصر؛ أما `block` على `<div>` فمصدرها ورقة أنماط المتصفح (`UA`) ولذلك يستعيدها `revert`.",
        explanationEn:
          "`display`'s specification initial value is `inline`; `<div>` is `block` only because of the User-Agent stylesheet, which `revert` restores.",
      },
      {
        questionAr:
          "أي المجموعات التالية تحتوي فقط على خصائص **تُورّث تلقائيًا** في CSS؟",
        questionEn:
          "Which group contains ONLY CSS properties that **inherit automatically**?",
        optionsAr: [
          "`color`, `font-family`, `line-height`, `direction`",
          "`color`, `padding`, `border`, `font-size`",
          "`margin`, `background-color`, `display`, `width`",
          "`line-height`, `border-radius`, `opacity`, `z-index`",
        ],
        optionsEn: [
          "`color`, `font-family`, `line-height`, `direction`",
          "`color`, `padding`, `border`, `font-size`",
          "`margin`, `background-color`, `display`, `width`",
          "`line-height`, `border-radius`, `opacity`, `z-index`",
        ],
        answer: 0,
        explanationAr:
          "خصائص النص والاتجاه (`color`, `font-family`, `line-height`, `direction`) موروثة تلقائيًا، بينما خصائص الصندوق (`padding`, `margin`, `border`, `background-color`) لا تُورّث.",
        explanationEn:
          "Text and directionality properties inherit automatically, whereas box-model and background properties never inherit by default.",
      },
    ],
  },
  {
    slug: "values-units",
    titleAr:
      "القيم والوحدات ونماذج الألوان الحديثة (`rem`, `ch`, `dvh`, `oklch`)",
    titleEn:
      "Values, units, and modern color spaces (`rem`, `ch`, `dvh`, `oklch`)",
    summaryAr:
      "فهم البكسل المرجعي في CSS، الفارق الرياضي بين `em` و`rem` و`ch` و`lh`، حل قفز شريط المتصفح عبر `svh`/`lvh`/`dvh`، قواعد النسبة المئوية، والانتقال إلى الفضاء اللوني الإدراكي `oklch()` ودالة `color-mix()`.",
    summaryEn:
      "Understand the CSS reference pixel, `em` compounding vs. `rem`/`ch`/`lh`, mobile viewport units (`svh`/`lvh`/`dvh`), percentage resolution contexts, perceptually uniform `oklch()` colors, and `color-mix()`.",
    duration: "80 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units",
    prerequisitesAr: [
      "فهم الإرث في CSS والعنصر الجذري `:root` (`<html>`).",
      "الإلمام بالخصائص النصية الأساسية ونموذج الصندوق.",
    ],
    prerequisitesEn: [
      "Understanding of CSS inheritance and the `:root` (`<html>`) element.",
      "Familiarity with basic typography and box-model properties.",
    ],
    objectivesAr: [
      "التمييز بين البكسل المرجعي في CSS (`1px`) والبكسل الفيزيائي على الشاشات عالية الكثافة (`DPR`).",
      "اختيار الوحدة النسبية الأنسب: `rem` للنصوص والمباعدات الميسّرة، `em` للحشوة المتناسبة مع المكوّن، `ch` لطول السطر القرائي، و`lh`/`rlh` للإيقاع العمودي.",
      "تشخيص مشكلة `100vh` على الهواتف الذكية وحلّها بالوحدات الحديثة `svh` و`lvh` و`dvh`.",
      "استخدام فضاء الألوان الإدراكي `oklch()` ودالة `color-mix()` لتوليد تدرجات وتباينات متسقة وفق WCAG.",
    ],
    objectivesEn: [
      "Distinguish the CSS reference pixel (`1px`) from physical device pixels (`DPR`).",
      "Choose the right relative unit: `rem` for zoom-safe typography, `em` for component-scaled padding, `ch` for reading measure, and `lh`/`rlh` for vertical rhythm.",
      "Diagnose the mobile `100vh` jump problem and solve it with `svh`, `lvh`, and `dvh`.",
      "Author consistent, accessible color palettes using perceptually uniform `oklch()` and `color-mix()`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "الوحدات المطلقة مقابل الوحدات النسبية للخط (`em`، `rem`، `ch`، `lh`)",
          en: "Absolute vs. font-relative units (`em`, `rem`, `ch`, `lh`)",
        },
        paragraphs: {
          ar: [
            "في CSS، لا يعني `1px` بكسلًا واحدًا في لوحة الشاشة الفيزيائية! بل هو **بكسل مرجعي زاوي (`Reference Pixel`)** يُعرّف قياسيًا بـ`1/96` من البوصة عند مسافة القراءة المعتادة؛ فعلى شاشة هاتف بكثافة `DPR = 3` يرسم المتصفح كل `1px` من CSS باستخدام `3 × 3 = 9` بكسلات فيزيائية لتحقيق حدة نصية فائقة. وتصلح `px` لحدود رفيعة (`1px solid`) أو ظلال دقيقة، لكنها **غير مناسبة لأحجام الخطوط الأساسية** لأنها تتجاهل إعداد حجم الخط الافتراضي في متصفح المستخدم.",
            "تحلّ الوحدات النسبية للخط هذه المشكلة بدقة هندسية: وحدة **`rem` (Root `em`)** ترتبط دائمًا بحجم خط العنصر الجذري `<html>` (الذي يساوي افتراضيًا `16px` ما لم يغيّره المستخدم في إعدادات المتصفح لاحتياجات بصرية). أما وحدة **`em`** فترتبط بحجم خط **العنصر نفسه** (أو الأب عند استخدامها داخل `font-size`). وهذا يخلق فخًّا شهيرًا يُعرف بـ**تضاعف `em` (`em Compounding`)**: إذا أعطيت `ul { font-size: 1.2em; }` وتداخلت 3 قوائم فرعية، فسيصبح حجم الخط في المستوى الثالث `1.2³ = 1.728` من الأصل! ومع ذلك تبقى `em` مثالية لـ`padding: 0.5em 1em` داخل الأزرار والشارات لأنها تكبر وتصغر تلقائيًا مع حجم خط الزر.",
            "توفّر CSS أيضًا وحدات طباعية ذكية: **`ch`** تساوي عرض المحرف `0` في الخط الحالي، وتُعدّ المعيار الذهبي لضبط طول السطر القرائي المريح بين **`60ch` و`75ch`** (`max-inline-size: 65ch`). أما **`lh` و`rlh`** فتساويان ارتفاع السطر المحسوب للعنصر أو للجذر، مما يتيح بناء مسافات عمودية (`margin-block: 1rlh`) متناسقة تمامًا مع إيقاع الأسطر.",
          ],
          en: [
            "In CSS, `1px` is NOT a physical hardware pixel—it is a **CSS reference pixel** (`1/96in` angular unit). On a `3x` Retina screen, `1px` maps to `3 × 3 = 9` physical pixels. Use `px` for hairline borders (`1px solid`) or crisp shadows, but avoid it for body font sizes because fixed `px` ignores the user's browser default font-size preference.",
            "Font-relative units solve this cleanly: **`rem`** scales strictly from the root `<html>` font size (usually `16px`, or whatever the user configured). **`em`** scales from the element's own computed `font-size` (or its parent's inside `font-size`), which causes **`em` compounding** in nested lists (`1.2em` nested 3 levels deep becomes `1.2³ = 1.728`). Still, `em` shines for button/badge padding (`padding: 0.5em 1em`) that should scale proportionally with button text.",
            "Two typographic gems complete the toolkit: **`ch`** equals the advance width of the `0` glyph—ideal for setting a comfortable reading measure of **`60ch`–`75ch`** (`max-inline-size: 65ch`). **`lh` and `rlh`** equal the element's or root's computed line height, making vertical rhythm (`margin-block: 1rlh`) effortless.",
          ],
        },
        table: {
          title: {
            ar: "دليل اختيار وحدة القياس المناسبة في CSS",
            en: "Decision matrix for CSS length units",
          },
          headers: {
            ar: ["الوحدة", "المرجع المحسوب منه", "أفضل استخدام عملي"],
            en: ["Unit", "Computed relative to", "Best practical use"],
          },
          rows: [
            {
              cellsAr: [
                "`rem`",
                "حجم خط العنصر الجذري `:root` (`<html>`).",
                "أحجام الخطوط، الهوامش، والمسافات العامة الميسّرة.",
              ],
              cellsEn: [
                "`rem`",
                "Root `<html>` font size.",
                "Typography scale, spacing tokens, and zoom-safe layouts.",
              ],
            },
            {
              cellsAr: [
                "`em`",
                "حجم خط العنصر نفسه (أو الأب في `font-size`).",
                "حشوة الأزرار والشارات وأيقونات النص المرافقة.",
              ],
              cellsEn: [
                "`em`",
                "Element's own font size (parent for `font-size`).",
                "Button/badge padding and inline icon sizing.",
              ],
            },
            {
              cellsAr: [
                "`ch`",
                "عرض الرقم `0` في الخط الحالي.",
                "تحديد أقصى عرض للفقرات القرائية (`60ch`–`75ch`).",
              ],
              cellsEn: [
                "`ch`",
                "Width of glyph `0` in current font.",
                "Optimal prose reading measure (`60ch`–`75ch`).",
              ],
            },
            {
              cellsAr: [
                "`px`",
                "البكسل المرجعي (`1/96` بوصة).",
                "الحدود الدقيقة (`1px`) والظلال الصغيرة.",
              ],
              cellsEn: [
                "`px`",
                "CSS reference pixel (`1/96in`).",
                "Hairline borders (`1px`) and fine shadows.",
              ],
            },
            {
              cellsAr: [
                "`svh` / `dvh`",
                "ارتفاع منفذ العرض الصغير أو الديناميكي على الهواتف.",
                "أقسام ملء الشاشة (`min-block-size: 100svh`) دون قص.",
              ],
              cellsEn: [
                "`svh` / `dvh`",
                "Small or dynamic mobile viewport height.",
                "Full-screen heroes (`min-block-size: 100svh`) without clipping.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "وحدات منفذ العرض الحديثة (`svh`, `lvh`, `dvh`) وفخوخ النسب المئوية (`%`)",
          en: "Modern viewport units (`svh`, `lvh`, `dvh`) and percentage (`%`) pitfalls",
        },
        paragraphs: {
          ar: [
            "لطالما عانى مطوّرو الهواتف الذكية من وحدة `100vh`: عندما يظهر شريط العنوان السفلي أو العلوي في متصفح الهاتف، تبقى قيمة `100vh` محسوبةً على **الارتفاع الأكبر (بعد إخفاء الشريط)**، فيختفي زر الإجراء السفلي خلف واجهة المتصفح! لحل هذا الإشكال جذريًا، قدّمت المواصفة ثلاث عائلات دقيقة: **`svh` (Small Viewport Height)** يفترض أن أشرطة المتصفح ظاهرة (الاختيار الأضمن والأكثر استقرارًا لأقسام البداية دون ارتجاج)، و**`lvh` (Large Viewport Height)** يفترض اختفاء الأشرطة، و**`dvh` (Dynamic Viewport Height)** يتكيّف لحظيًا أثناء التمرير (انتبه: قد يسبب إعادة تخطيط خفيفة عند ظهور/اختفاء الشريط). كما توفّر المواصفة الوحدات المنطقية `vi` (محور السطر) و`vb` (محور الكتلة).",
            "أما النسب المئوية **`%`** فتختلف مرجعيتها بحسب الخاصية، وهناك فخّان مشهوران يربكان الطلبة: الأول أن **`padding-top: 20%` و`margin-bottom: 10%` تُحسب من عرض (`inline-size`) الكتلة الحاوية وليس ارتفاعها**! والثاني يتعلق بخاصية **`line-height`**: إذا كتبت `body { line-height: 150%; }` (مع خط `16px`) فإن الأبناء يرثون القيمة المحسوبة **`24px` ثابتة**؛ فتتداخل أسطر `<h1>` بحجم `40px` فوق بعضها! أما إذا كتبت قيمة **بلا وحدة (`line-height: 1.5`)** فيرث الأبناء المعامل `1.5` ويُحسب لكل عنصر حسب خطه (`60px` للـ`<h1>`).",
          ],
          en: [
            "Classic `100vh` has long broken mobile layouts: when mobile browser toolbars are visible, `100vh` matches the *expanded* viewport, hiding bottom CTAs beneath browser chrome. CSS Values Level 4 solves this with three families: **`svh` (Small Viewport Height)** assumes browser UI is expanded (safest, jitter-free choice for hero sections), **`lvh` (Large Viewport Height)** assumes UI is retracted, and **`dvh` (Dynamic Viewport Height)** updates live as toolbars animate (use judiciously to avoid scroll reflow). Logical equivalents `vi` and `vb` adapt to writing modes.",
            "Percentages (`%`) resolve against property-specific references, hiding two classic traps: first, vertical **`padding-top: 20%` and `margin-bottom: 10%` resolve against the containing block's inline width**, not its height. Second, **`line-height: 150%`** inherits its *computed pixel value* (`24px` from `16px`), crushing larger `<h1>` headings—always write **unitless `line-height: 1.5`** so every descendant multiplies by its own font size.",
          ],
        },
      },
      {
        title: {
          ar: "نماذج الألوان الحديثة: من `Hex`/`RGB`/`HSL` إلى `oklch()` و`color-mix()`",
          en: "Modern color models: from `Hex`/`RGB`/`HSL` to `oklch()` and `color-mix()`",
        },
        paragraphs: {
          ar: [
            "تُعدّ صيغ `Hex` (`#2563eb`) و`rgb(37 99 235 / 80%)` و`hsl(221 83% 53%)` مألوفة، لكن **`HSL` يعاني عيبًا إدراكيًا خطيرًا**: اللون الأصفر `hsl(60 100% 50%)` والأزرق `hsl(240 100% 50%)` يحملان قيمة السطوع نفسها (`50%`) نظريًا، لكن العين البشرية ترى الأصفر ساطعًا جدًا والأزرق داكنًا جدًا! ولذلك فإن تغيير درجة اللون (`Hue`) في `HSL` يدمّر نسبة التباين في WCAG فجأة.",
            "جاء فضاء الألوان **`oklch(L C H / alpha)`** ليحل هذه المشكلة علميًا بناءً على إدراك العين البشرية: **`L` (Lightness)** هو السطوع الإدراكي الحقيقي (`0%` أسود إلى `100%` أبيض)، و**`C` (Chroma)** كثافة التشبّع اللوني (`0` رمادي إلى `~0.37`)، و**`H` (Hue)** زاوية اللون (`0` إلى `360`). إذا ثبّتَّ `L = 48%` وغيّرت `H` من الأزرق إلى الأخضر أو البنفسجي، تحصل على ألوان **متساوية السطوع البصري ونسبة التباين** بدقة مذهلة — كما يدعم `oklch()` الألوان الواسعة (`Display-P3`) على الشاشات الحديثة.",
            "ومع دالة **`color-mix(in oklch, var(--brand) 82%, white)`** يمكنك توليد حالات التمرير (`hover`) والخلفيات الفاتحة والحدود الشفافة مباشرة في CSS من متغير لوني واحد فقط دون الحاجة لمحول Sass أو كتابة عشرات القيم يدويًا.",
          ],
          en: [
            "`Hex` (`#2563eb`), space-separated `rgb(37 99 235 / 80%)`, and `hsl(221 83% 53%)` are widely known, yet **`HSL` is not perceptually uniform**: `hsl(60 100% 50%)` (yellow) and `hsl(240 100% 50%)` (blue) share the exact same `50%` lightness parameter, yet humans perceive yellow as dazzlingly bright and blue as dark—causing sudden WCAG contrast failures when rotating hues.",
            "**`oklch(L C H / alpha)`** solves this mathematically around human vision: **`L`** is true perceptual lightness (`0%`–`100%`), **`C`** is chroma/saturation, and **`H`** is hue angle (`0`–`360`). Holding `L` constant across different hues yields consistent visual weight and WCAG contrast ratios, while unlocking wide-gamut `Display-P3` vibrancy.",
            "Paired with **`color-mix(in oklch, var(--brand) 82%, white)`**, you can derive hover tints, subtle backgrounds, and borders directly in native CSS from a single design token.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `:root {
  --brand: #1d4ed8;                  /* تراجع آمن للمتصفحات القديمة */
  --brand: oklch(48% 0.21 262);      /* سطوع إدراكي موحّد */
  --brand-hover: color-mix(in oklch, var(--brand) 85%, black);
  --brand-soft: color-mix(in oklch, var(--brand) 12%, white);
}

.article-body {
  font-size: 1rem;
  line-height: 1.65;                 /* بلا وحدة: يُحسب لكل ابن حسب خطه */
  max-inline-size: 65ch;             /* طول سطر قرائي مثالي */
}`,
          expectedOutput: "--brand = oklch(48% 0.21 262)\n--brand-hover = أغمق بنسبة 15% | --brand-soft = 12% لون + أبيض\nنص المقال: خط 1rem، سطر 1.65، عرض أقصى 65ch",
          explanation: {
            ar: "نجمع بين Fallback صريح بـHex ثم `oklch()` و`color-mix()`، مع `line-height` بلا وحدة و`max-inline-size: 65ch` لراحة القراءة.",
            en: "Combines a Hex fallback with `oklch()` and `color-mix()`, plus unitless `line-height` and `65ch` measure for optimal legibility.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة إتاحة: لا تقفل `:root { font-size: 10px; }` بوحدة `px`!",
            en: "Accessibility rule: never hardcode `:root { font-size: 10px; }` in `px`!",
          },
          body: {
            ar: "الحيلة القديمة `html { font-size: 10px; }` لتسهيل الحساب العشري **تُبطل إعداد حجم الخط الافتراضي** الذي يختاره المستخدم في المتصفح (مثلاً `24px` لضعاف البصر). إذا أردت احترام تفضيلات المستخدم دائمًا، اترك `:root` على `100%` (أو استخدم `62.5%` فقط مع ضبط `body { font-size: 1.6rem; }`) واختبر دائمًا التكبير حتى `200%`.",
            en: "Setting `html { font-size: 10px; }` overrides the user's browser default font-size preference. Leave `:root` at `100%` (or use a percentage if you insist on base-10 scaling) and always verify WCAG 1.4.4 text zoom up to `200%`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تضاعف `em` في القوائم والمكوّنات المتداخلة",
          en: "`em` compounding inside nested lists and widgets",
        },
        body: {
          ar: "إعطاء `li { font-size: 0.9em; }` يقلّص الخط إلى `0.81` ثم `0.729` في القوائم المتداخلة حتى يصبح غير مقروء. استخدم `rem` لـ`font-size` واحصر `em` في `padding` و`gap`.",
          en: "Declaring `li { font-size: 0.9em; }` shrinks nested lists to `0.81`, `0.729`, and smaller. Use `rem` for `font-size` and reserve `em` for local padding and spacing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `line-height: 150%` على `body`",
          en: "Declaring percentage `line-height: 150%` on `body`",
        },
        body: {
          ar: "القيمة النسبية المئوية تُورّث محسوبة بالبكسل فتسحق العناوين الكبيرة. اكتب دائمًا رقمًا مجردًا مثل `line-height: 1.6`.",
          en: "Percentage `line-height` inherits its computed pixel length and crushes large headings. Always declare a unitless multiplier like `line-height: 1.6`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: نظام ألوان `oklch()` ومقياس طباعي آمن للتكبير",
          en: "Hands-on exercise: build an `oklch()` palette and zoom-safe typography scale",
        },
        prompt: {
          ar: "أنشئ بطاقة مقال عربية/إنجليزية تحقق الشروط الآتية: عرض قرائي محصور بـ`60ch`، عنوان مرن باستخدام `rem` و`vw`، ولوحة من ثلاث شارات بألوان `oklch()` لها السطوع الإدراكي نفسه (`L = 46%`) بزوايا لون مختلفة (`H = 260`, `155`, `25`) مع خلفية ناعمة مولّدة بـ`color-mix()`.",
          en: "Build an article card with a `60ch` measure, fluid heading using `rem` + `vw`, and three `oklch()` badges sharing equal perceptual lightness (`L = 46%`) across three hues (`260`, `155`, `25`) with `color-mix()` soft surfaces.",
        },
        requirements: {
          ar: [
            "ضبط `line-height` بلا وحدة على الحاوية.",
            "استخدام `max-inline-size: 60ch` للفقرة القرائية.",
            "توليد ألوان الشارات بـ`oklch()` وخلفياتها بـ`color-mix(in oklch, ...)`.",
          ],
          en: [
            "Set a unitless `line-height` on the container.",
            "Constrain prose width with `max-inline-size: 60ch`.",
            "Generate badge text via `oklch()` and soft fills via `color-mix(in oklch, ...)`.",
          ],
        },
        hint: {
          ar: "أضف تصريح لون `Hex` قبل تصريح `oklch()` ليكون Fallback آمنًا، ثم استخدم `color-mix(in oklch, var(--tone) 14%, white)` للخلفية.",
          en: "Place a Hex fallback before each `oklch()` value, then compute backgrounds via `color-mix(in oklch, var(--tone) 14%, white)`.",
        },
        solution: {
          language: "CSS",
          code: `.reading-card {\n  font-size: 1rem;\n  line-height: 1.65;\n  max-inline-size: 60ch;\n  padding: 1.5rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n}\n.badge {\n  display: inline-block;\n  padding: 0.25em 0.75em;\n  border-radius: 999px;\n  color: var(--tone);\n  background: color-mix(in oklch, var(--tone) 14%, white);\n}\n.badge-blue { --tone: oklch(46% 0.19 260); }\n.badge-green { --tone: oklch(46% 0.16 155); }\n.badge-red { --tone: oklch(46% 0.19 25); }`,
          explanation: {
            ar: "توحيد `L = 46%` في `oklch()` يحافظ على تباين متقارب بصريًا عبر كل الشارات الثلاث رغم اختلاف ألوانها تمامًا.",
            en: "Holding `L = 46%` constant across hues keeps perceived weight and contrast remarkably consistent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`1px` في CSS هو بكسل مرجعي زاوي وليس بكسلًا فيزيائيًا على الشاشات عالية الكثافة.",
      "اعتمد `rem` للخطوط والمسافات العامة، `em` للحشوة الداخلية للمكوّنات، و`ch` لضبط عرض القراءة (`60ch`–`75ch`).",
      "استخدم `svh` بدل `100vh` لأقسام ملء الشاشة على الهواتف، و`line-height` بلا وحدة دائمًا.",
      "`oklch()` و`color-mix()` يقدمان سطوعًا إدراكيًا صادقًا وتوليدًا نظيفًا لتدرجات التباين.",
    ],
    takeawaysEn: [
      "A CSS `px` is a reference pixel, not a hardware pixel on high-DPR displays.",
      "Use `rem` for global typography/spacing, `em` for local component padding, and `ch` (`60ch`–`75ch`) for readable line length.",
      "Prefer `svh` over `100vh` on mobile heroes, and always write unitless `line-height`.",
      "`oklch()` and `color-mix()` deliver perceptually uniform contrast and native color derivation.",
    ],
    glossary: [
      {
        term: "CSS Reference Pixel",
        definition: {
          ar: "وحدة زاوية قياسية تعادل `1/96` من البوصة عند مسافة القراءة النموذجية، تُترجم إلى عدة بكسلات فيزيائية على الشاشات عالية الكثافة.",
          en: "A standardized angular unit (`1/96in` at arm's length) that maps to multiple device pixels on high-DPR screens.",
        },
      },
      {
        term: "oklch()",
        definition: {
          ar: "فضاء لوني إدراكي حديث يعرّف اللون بالسطوع الحقيقي (`L`)، التشبّع (`C`)، وزاوية اللون (`H`) لضمان تباين بصري متسق.",
          en: "A perceptually uniform color space defined by Lightness (`L`), Chroma (`C`), and Hue (`H`) for predictable contrast.",
        },
      },
      {
        term: "svh / lvh / dvh",
        definition: {
          ar: "وحدات ارتفاع منفذ العرض الصغير والكبير والديناميكي المصممة لمعالجة شريط العنوان المتحرك في متصفحات الهواتف.",
          en: "Small, Large, and Dynamic Viewport Height units designed to account for collapsible mobile browser toolbars.",
        },
      },
    ],
    code: `<style>
  .units-demo {
    display: grid;
    gap: 1rem;
    font-family: system-ui, sans-serif;
    line-height: 1.65; /* معامل بلا وحدة */
    color: #0f172a;
  }
  .measure-box {
    max-inline-size: 55ch;
    padding: 1.25rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
    background: #ffffff;
  }
  .measure-box h3 {
    margin: 0 0 0.5rem;
    font-size: clamp(1.15rem, 1rem + 1.5vw, 1.85rem);
  }
  .swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: 0.75rem;
  }
  .swatch {
    padding: 0.4em 0.9em;
    border-radius: 999px;
    font-weight: 600;
    font-size: 0.9rem;
    color: var(--c);
    border: 1px solid color-mix(in oklch, var(--c) 35%, white);
    background: color-mix(in oklch, var(--c) 12%, white);
  }
  .s-blue  { --c: #1d4ed8; --c: oklch(46% 0.20 262); }
  .s-green { --c: #15803d; --c: oklch(46% 0.16 150); }
  .s-amber { --c: #b45309; --c: oklch(46% 0.14 60); }
  .s-rose  { --c: #be123c; --c: oklch(46% 0.19 15); }
</style>

<div class="units-demo">
  <article class="measure-box">
    <h3>سطر قرائي مثالي بوحدة <code>ch</code> وألوان <code>oklch()</code></h3>
    <p>تحدد الخاصية <code>max-inline-size: 55ch</code> عرض الفقرة بعدد الحروف لا بالبكسلات، بينما تحمل الشارات أدناه السطوع الإدراكي نفسه <code>L = 46%</code> في <code>oklch()</code> مع خلفيات مولّدة عبر <code>color-mix()</code>:</p>
    <div class="swatches">
      <span class="swatch s-blue">أزرق (H=262)</span>
      <span class="swatch s-green">أخضر (H=150)</span>
      <span class="swatch s-amber">كهرماني (H=60)</span>
      <span class="swatch s-rose">وردي (H=15)</span>
    </div>
  </article>
</div>`,
    quiz: [
      {
        questionAr:
          "لماذا يُفضّل كتابة `line-height: 1.5` بدلًا من `line-height: 150%` على عنصر `body`؟",
        questionEn:
          "Why is unitless `line-height: 1.5` preferred over `line-height: 150%` on `body`?",
        optionsAr: [
          "لأن المتصفحات لا تدعم النسب المئوية في `line-height`.",
          "لأن القيمة بلا وحدة تورّث المعامل نفسه فيُحسب لكل ابن حسب حجم خطه، بينما `150%` تورّث قيمة البكسل المحسوبة للأب.",
          "لأن `1.5` تعني `1.5rem` ثابتة للجميع.",
          "لا يوجد أي فرق بينهما في الإرث.",
        ],
        optionsEn: [
          "Browsers do not support percentages in `line-height`.",
          "Unitless `1.5` inherits the multiplier so each descendant scales with its own font size, whereas `150%` inherits the parent's computed pixel value.",
          "`1.5` means a fixed `1.5rem` everywhere.",
          "There is no inheritance difference between them.",
        ],
        answer: 1,
        explanationAr:
          "مع `150%` على خط `16px` يرث العنوان `<h1>` ذو الخط `40px` ارتفاع سطر `24px` فقط فتتراكب أسطره؛ أما `1.5` بلا وحدة فتمنحه `60px`.",
        explanationEn:
          "`150%` on a `16px` body passes a fixed `24px` line height down to a `40px` `<h1>`, causing overlapping lines; unitless `1.5` yields `60px`.",
      },
      {
        questionAr:
          "أي وحدة منفذ عرض تُعد الأكثر أمانًا واستقرارًا لضبط `min-block-size` لقسم بداية ملء الشاشة على الهواتف دون قص خلف شريط العنوان؟",
        questionEn:
          "Which viewport height unit is safest and most stable for a full-screen mobile hero without clipping behind browser toolbars?",
        optionsAr: ["`100vh`", "`100lvh`", "`100svh`", "`100ch`"],
        optionsEn: ["`100vh`", "`100lvh`", "`100svh`", "`100ch`"],
        answer: 2,
        explanationAr:
          "تقيس `svh` (Small Viewport Height) الارتفاع المتاح عندما تكون أشرطة المتصفح ظاهرة بالكامل، فتضمن رؤية المحتوى كاملًا دون ارتجاج أثناء التمرير.",
        explanationEn:
          "`svh` (Small Viewport Height) measures the height with browser toolbars expanded, preventing clipped CTAs and avoiding scroll-time layout shifts.",
      },
      {
        questionAr:
          "ما الميزة الإدراكية الأساسية لفضاء الألوان `oklch(L C H)` مقارنة بـ`hsl(H S L)`؟",
        questionEn:
          "What is the primary perceptual advantage of `oklch(L C H)` over `hsl(H S L)`?",
        optionsAr: [
          "يدعم `oklch()` الشفافية بينما لا يدعمها `hsl()`.",
          "تثبيت قيمة `L` في `oklch()` يحافظ على سطوع بصري وتباين متسق عند تغيير زاوية اللون `H`.",
          "`oklch()` أصغر في عدد الحروف من Hex.",
          "`oklch()` يعمل فقط في الوضع الداكن.",
        ],
        optionsEn: [
          "`oklch()` supports alpha transparency while `hsl()` does not.",
          "Holding `L` constant in `oklch()` preserves consistent perceived brightness and WCAG contrast across hue rotations.",
          "`oklch()` is shorter to type than Hex.",
          "`oklch()` only works in dark mode.",
        ],
        answer: 1,
        explanationAr:
          "صُمم `oklch()` حول استجابة العين البشرية؛ لذا تمنح القيمة `L` نفسها سطوعًا وتباينًا متسقين بين الأصفر والأزرق والأخضر، عكس `HSL`.",
        explanationEn:
          "`oklch()` models human brightness perception, keeping visual weight and contrast uniform across hues unlike `HSL`.",
      },
      {
        questionAr:
          "إلى ماذا تُنسب القيمة المئوية في التصريح `padding-top: 25%`؟",
        questionEn:
          "What dimension does the percentage in `padding-top: 25%` resolve against?",
        optionsAr: [
          "ارتفاع الكتلة الحاوية (`containing block height`).",
          "ارتفاع منفذ العرض (`viewport height`).",
          "عرض الكتلة الحاوية (`containing block inline-size / width`).",
          "حجم خط العنصر نفسه.",
        ],
        optionsEn: [
          "The containing block's height.",
          "The viewport height.",
          "The containing block's inline width.",
          "The element's own font size.",
        ],
        answer: 2,
        explanationAr:
          "بحسب مواصفة نموذج الصندوق في CSS، تُحسب النسب المئوية في جميع الجهات الأربع لـ`padding` و`margin` نسبةً إلى **عرض الكتلة الحاوية** لتجنب الحلقات الدائرية في حساب الارتفاع.",
        explanationEn:
          "By CSS Box Model spec, percentages on all four sides of `padding` and `margin` resolve against the containing block's inline width to prevent circular height dependencies.",
      },
    ],
  },
  {
    slug: "sizing",
    titleAr:
      "تحديد الأحجام: القياس الجوهري والخارجي (`min-content`, `clamp()`, `aspect-ratio`)",
    titleEn:
      "Sizing items: intrinsic vs. extrinsic sizing, `clamp()`, and `aspect-ratio`",
    summaryAr:
      "الانتقال من الأبعاد الصلبة الهشة إلى التخطيط الجوهري المرن: كلمات `min-content` و`max-content` و`fit-content()`، الخصائص المنطقية `inline-size`/`block-size`، دوال `min()`/`max()`/`clamp()` الآمنة للتكبير، `aspect-ratio`، وحل مشكلة `min-inline-size: 0` في Flex وGrid.",
    summaryEn:
      "Move from fragile fixed dimensions to intrinsic, fluid sizing: `min-content`, `max-content`, `fit-content()`, logical `inline-size`/`block-size`, zoom-safe `min()`/`max()`/`clamp()`, `aspect-ratio`, and the `min-inline-size: 0` Flex/Grid overflow fix.",
    duration: "75 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Sizing",
    prerequisitesAr: [
      "إتقان نموذج الصندوق (`box-sizing: border-box`) والوحدات النسبية (`rem`, `vw`, `%`).",
      "فهم أساسيات Flexbox وCSS Grid.",
    ],
    prerequisitesEn: [
      "Mastery of the Box Model (`box-sizing: border-box`) and relative units (`rem`, `vw`, `%`).",
      "Familiarity with Flexbox and CSS Grid fundamentals.",
    ],
    objectivesAr: [
      "التمييز بين القياس الخارجي (`Extrinsic`) والقياس الجوهري (`Intrinsic`) عبر `min-content` و`max-content` و`fit-content()`.",
      "كتابة دوال `min()` و`max()` و`clamp()` لتصميم حاويات وخطوط سائلة تحترم التكبير البصري (`WCAG 1.4.4`).",
      "استخدام `aspect-ratio` لمنع قفز التخطيط (`CLS`) مع السماح بالتمدد الآمن عند زيادة المحتوى.",
      "تشخيص وحل خطأ تجاوز أبناء Flex وGrid الشهير عبر `min-inline-size: 0`.",
    ],
    objectivesEn: [
      "Contrast extrinsic sizing with intrinsic sizing (`min-content`, `max-content`, `fit-content()`).",
      "Author fluid containers and typography with `min()`, `max()`, and zoom-safe `clamp()` formulas.",
      "Apply `aspect-ratio` to prevent Cumulative Layout Shift (`CLS`) without clipping unexpected content growth.",
      "Diagnose and fix Flex/Grid item overflow using `min-inline-size: 0`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "القياس الخارجي (`Extrinsic`) مقابل الجوهري (`Intrinsic`) والخصائص المنطقية",
          en: "Extrinsic vs. intrinsic sizing and logical dimensions",
        },
        paragraphs: {
          ar: [
            "يقع الكثير من المبتدئين في فخ **القياس الخارجي الصلب (`Extrinsic Sizing`)** مثل `width: 400px; height: 220px;`، فينكسر التخطيط فورًا عند ترجمة النص من الإنجليزية إلى العربية أو الألمانية أو عند تكبير الخط. في المقابل، يعتمد **القياس الجوهري (`Intrinsic Sizing`)** على محتوى العنصر نفسه عبر ثلاث كلمات مفتاحية قوية: **`min-content`** (أصغر عرض ممكن دون تجاوز أي كلمة، أي عرض أطول كلمة غير قابلة للكسر)، و**`max-content`** (العرض المثالي لعرض المحتوى كاملًا في سطر واحد دون التفاف)، و**`fit-content`** (الذي يختار `max-content` لكنه يلتزم بالمساحة المتاحة ولا يتجاوزها، ويساوي رياضيًا `min(max-content, max(min-content, available-size))`).",
            "في الواجهات ثنائية اللغة (العربية RTL والإنجليزية LTR)، يُستحسن الاعتماد على **الأبعاد المنطقية**: **`inline-size`** (تقابل `width` في الكتابة الأفقية) و**`block-size`** (تقابل `height`)، ومعها `min-inline-size` و`max-inline-size`. وقاعدة ذهبية في التصميم المتجاوب: استخدم `min-block-size` بدل `block-size` (أو `height`) الثابت للبطاقات والأقسام حتى تتمدد عموديًا بأمان إذا زاد عدد الأسطر دون أن يفيض النص خارج الصندوق!",
          ],
          en: [
            "Hardcoding **extrinsic dimensions** like `width: 400px; height: 220px;` breaks as soon as copy is translated or font sizes increase. **Intrinsic sizing** lets content drive dimensions via three keywords: **`min-content`** (narrowest size without overflowing the longest unbreakable word), **`max-content`** (ideal width with zero wrapping), and **`fit-content`** (shrink-to-fit up to available space: `min(max-content, max(min-content, available))`).",
            "For bilingual RTL/LTR apps, prefer **logical dimensions**: **`inline-size`** (horizontal width) and **`block-size`** (vertical height), plus `min-`/`max-` variants. As a golden rule, use `min-block-size` instead of a rigid `block-size`/`height` on text cards so taller translations expand gracefully instead of overflowing.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة كلمات القياس الجوهري (`Intrinsic Keywords`)",
            en: "Comparison of intrinsic sizing keywords",
          },
          headers: {
            ar: ["القيمة", "السلوك الحسابي", "حالة استخدام مثالية"],
            en: ["Keyword", "Sizing behavior", "Ideal use case"],
          },
          rows: [
            {
              cellsAr: [
                "`min-content`",
                "يتقلص إلى عرض أطول كلمة أو صورة داخلية.",
                "تسميات الصور (`<figcaption>`) لتطابق عرض الصورة فوقها.",
              ],
              cellsEn: [
                "`min-content`",
                "Shrinks to the longest unbreakable word or replaced child.",
                "Keeping `<figcaption>` widths aligned with their figure image.",
              ],
            },
            {
              cellsAr: [
                "`max-content`",
                "يتمدد لاحتواء النص كاملًا دون التفاف أسطر.",
                "أعمدة الشارات والأزرار القصيرة في CSS Grid.",
              ],
              cellsEn: [
                "`max-content`",
                "Expands so text never wraps.",
                "Compact badge or action columns in CSS Grid.",
              ],
            },
            {
              cellsAr: [
                "`fit-content`",
                "يتسع بحجم المحتوى لكنه يلتف عند حدود الحاوية.",
                "عناوين أو بطاقات مختصرة تلتصق بمحتواها دون تجاوز الشاشة.",
              ],
              cellsEn: [
                "`fit-content`",
                "Sizes to content up to available space, then wraps safely.",
                "Shrink-wrapped pills or headings that still wrap on narrow screens.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "دوال المقارنة الرياضية (`min()`, `max()`, `clamp()`) وشرط أمان التكبير في WCAG",
          en: "Mathematical sizing (`min()`, `max()`, `clamp()`) and WCAG zoom safety",
        },
        paragraphs: {
          ar: [
            "تُغنيك الدوال الرياضية المدمجة عن عشرات استعلامات الوسائط (`@media`): تُكتب الحاوية المتجاوبة الحديثة بسطر واحد فقط **`inline-size: min(100% - 2rem, 72rem); margin-inline: auto;`**، حيث يختار المتصفح تلقائيًا الأصغر بين `72rem` على الشاشات العريضة و`100% - 2rem` (مع هامش تنفّس `1rem` من كل جانب) على الهواتف! ودالة `max(44px, 3rem)` تضمن ألّا يقل هدف اللمس عن الحد الموصى به للإتاحة.",
            "أما **`clamp(MIN, PREFERRED, MAX)`** فتجمع الحدين الأدنى والأقصى حول قيمة مرنة متوسطة. لكن انتبه لخطأ إتاحة خطير يقع فيه الكثيرون: إذا كتبت `font-size: clamp(1rem, 4vw, 3rem);` فإن القيمة الوسطى **`4vw` وحدها تعتمد على عرض الشاشة فقط ولا تستجيب لتكبير النص في المتصفح (`Zoom 200%`)**، مما يخالف معيار **`WCAG 1.4.4 Resize Text`**! الحل الهندسي المعتمد هو مزج وحدة `rem` مع `vw` داخل القيمة الوسطى مثل **`clamp(1.25rem, 0.9rem + 1.8vw, 2.5rem)`** حتى يتجاوب الخط دائمًا مع تكبير المستخدم ومع عرض الشاشة معًا.",
          ],
          en: [
            "CSS comparison functions replace boilerplate `@media` breakpoints. A modern responsive container is a single line: **`inline-size: min(100% - 2rem, 72rem); margin-inline: auto;`**, automatically capping width at `72rem` on desktop while preserving `1rem` side gutters on mobile. Likewise, `max(44px, 2.75rem)` enforces accessible touch targets.",
            "**`clamp(MIN, PREFERRED, MAX)`** creates fluid scales, but watch out for a serious accessibility trap: writing `font-size: clamp(1rem, 4vw, 3rem)` uses pure `vw` in the middle argument, which **does not scale with browser zoom** and can fail **`WCAG 1.4.4 Resize Text`**! Always blend `rem` into the preferred value—e.g. **`clamp(1.25rem, 0.9rem + 1.8vw, 2.5rem)`**—so text scales smoothly with both viewport width and user zoom.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* حاوية متجاوبة بلا media queries */
.page-shell {
  inline-size: min(100% - 2rem, 70rem);
  margin-inline: auto;
}

/* عنوان سائل يحترم تكبير المتصفح (مزج rem + vw) */
.fluid-heading {
  font-size: clamp(1.35rem, 1rem + 1.8vw, 2.6rem);
}

/* تحذير: calc() يشترط وجود مسافات حول + و - */
.split-panel {
  inline-size: calc(100% - 2rem); /* صحيح */
  /* calc(100%-2rem) ← خطأ نحوي يُهمل بالكامل! */
}`,
          expectedOutput: "حاوية بعرض min(100%-2rem, 70rem) متمركزة\nعنوان بخط clamp: بين 1.35rem و2.6rem حسب عرض الشاشة",
          explanation: {
            ar: "لاحِظ اشتراط المسافة حول علامتي `+` و`-` داخل `calc()` و`min()` و`clamp()` لأن `-2rem` بلا مسافة تُفسّر كقيمة سالبة واحدة.",
            en: "Always include spaces around `+` and `-` in `calc()`, `min()`, and `clamp()`; without spaces, `-2rem` parses as a negative token rather than subtraction.",
          },
        },
      },
      {
        title: {
          ar: "`aspect-ratio` ومنع قفز التخطيط (`CLS`) + لغز `min-inline-size: 0` في Flex/Grid",
          en: "`aspect-ratio` for zero `CLS` and the `min-inline-size: 0` Flex/Grid fix",
        },
        paragraphs: {
          ar: [
            "تحافظ خاصية **`aspect-ratio: 16 / 9`** (أو `1` للمربعات والصور الرمزية) على تناسب العرض والارتفاع دون الحيل القديمة (`padding-top: 56.25%`). وهي أساسية لتقليل **التحول التراكمي للتخطيط (`Cumulative Layout Shift - CLS`)** لأن المتصفح يحجز المساحة الدقيقة للوسائط قبل اكتمال تحميلها. والأذكى في تصميم `aspect-ratio` أنها **لا تسبّب قصًّا للمحتوى**: إذا حُدّد أحد البعدين فقط وزاد النص الداخلي عن النسبة المقررة، يتمدد الصندوق عموديًا لحماية النص من التجاوز (إلا إذا فرضت بُعدين معًا أو أضفت `overflow`).",
            "أخيرًا، أحد أكثر الأخطاء شيوعًا في مشاريع الإنتاج: تضع كتلة `<pre><code>` أو عنوانًا طويلًا داخل عنصر ابن في **Flexbox** أو **CSS Grid**، فتتفاجأ بأنه يتمدد ويكسر الصفحة أفقيًا رغم وجود `overflow-x: auto`! السبب من المواصفة نفسها: القيمة الافتراضية لـ`min-width` / `min-inline-size` على أبناء Flex وGrid هي **`auto`** (وليس `0`)، مما يمنع العنصر الابن من التقلّص أصغر من عرضه الجوهري `min-content`! الحل السحري الفوري هو إضافة **`min-inline-size: 0;`** على العنصر الابن (أو استخدام `minmax(0, 1fr)` في Grid بدل `1fr` وحدها).",
          ],
          en: [
            "**`aspect-ratio: 16 / 9`** (or `1` for square avatars) replaces the legacy `padding-top: 56.25%` hack and prevents **Cumulative Layout Shift (`CLS`)** by reserving exact media space before download completes. Better yet, when only one dimension is constrained, `aspect-ratio` automatically yields if inner text grows taller, avoiding accidental content clipping.",
            "Finally, one of production CSS's most notorious bugs: placing a long URL or `<pre>` block inside a **Flex** or **Grid** item blows out the entire page horizontally even with `overflow-x: auto`! Why? Flex and Grid items default to **`min-inline-size: auto`**, refusing to shrink below their intrinsic `min-content` width. The surgical fix is setting **`min-inline-size: 0;`** on the Flex/Grid child (or `minmax(0, 1fr)` on Grid tracks).",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تذكّر الفرق بين `1fr` و`minmax(0, 1fr)` في CSS Grid",
            en: "Remember `1fr` vs. `minmax(0, 1fr)` in CSS Grid",
          },
          body: {
            ar: "في CSS Grid، تمثل `1fr` اختصارًا لـ`minmax(auto, 1fr)`؛ أي إنها لن تتقلص أصغر من أطول كلمة أو كود داخل العمود. إذا أردت عمودًا يقبل التقلّص والالتفاف أو التمرير الداخلي دائمًا، اكتب `minmax(0, 1fr)`.",
            en: "In CSS Grid, `1fr` is shorthand for `minmax(auto, 1fr)` and refuses to shrink below `min-content`. Write `minmax(0, 1fr)` whenever a column holds code blocks or truncatable text.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تحديد `height` ثابت لبطاقات تحتوي نصًا ديناميكيًا",
          en: "Hardcoding `height` on cards containing dynamic text",
        },
        body: {
          ar: "تؤدي `height: 180px` إلى خروج النص فوق البطاقة المجاورة عند تكبير الخط أو تغيير اللغة. استبدلها بـ`min-block-size: 11rem`.",
          en: "Fixed `height: 180px` causes text collisions on zoom or longer translations. Replace it with `min-block-size: 11rem`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كتابة `clamp(1rem, 4vw, 2.5rem)` بدون `rem` في القيمة الوسطى",
          en: "Using pure `vw` as the preferred value in `clamp()` typography",
        },
        body: {
          ar: "قد يمنع هذا المستخدم من تكبير النص إلى 200% في المتصفح (مخالفة `WCAG 1.4.4`). اكتب دائمًا مزيجًا مثل `clamp(1rem, 0.75rem + 1.5vw, 2.5rem)`.",
          en: "Pure `vw` ignores browser text zoom and can violate `WCAG 1.4.4`. Blend `rem` + `vw`, e.g. `clamp(1rem, 0.75rem + 1.5vw, 2.5rem)`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: إصلاح تجاوز بطاقة Flex وإضافة نسبة أبعاد متجاوبة",
          en: "Hands-on exercise: fix a Flex card blowout and enforce responsive `aspect-ratio`",
        },
        prompt: {
          ar: "صمّم بطاقة درس مرنة بعرض `min(100%, 34rem)` تحتوي على صورة رمزية مربعة (`aspect-ratio: 1`) بقياس `clamp(3rem, 2rem + 4vw, 5rem)`، وبجانبها عمود نصي فيه رابط طويل جدًا. امنع البطاقة من التمدد الأفقي بإضافة `min-inline-size: 0` و`overflow-wrap: anywhere`.",
          en: "Build a flexible lesson card sized `min(100%, 34rem)` containing a square avatar (`aspect-ratio: 1`, `clamp(3rem, 2rem + 4vw, 5rem)`) beside a text column with a very long URL. Prevent horizontal blowout using `min-inline-size: 0` and `overflow-wrap: anywhere`.",
        },
        requirements: {
          ar: [
            "تقييد عرض البطاقة عبر `inline-size: min(100%, 34rem)`.",
            "استخدام `aspect-ratio: 1` و`flex-shrink: 0` للغلاف الرمزي.",
            "إضافة `min-inline-size: 0` على العمود المرن للسماح بتقليص المحتوى.",
          ],
          en: [
            "Size the card with `inline-size: min(100%, 34rem)`.",
            "Keep the avatar square via `aspect-ratio: 1` and `flex-shrink: 0`.",
            "Add `min-inline-size: 0` on the flex text column to permit shrinking.",
          ],
        },
        hint: {
          ar: "تُضاف `min-inline-size: 0` على العنصر الابن المباشر لحاوية Flex (`display: flex`) وليس على الفقرة الداخلية فقط.",
          en: "Apply `min-inline-size: 0` directly to the Flex item itself (not only its inner `<p>`).",
        },
        solution: {
          language: "CSS",
          code: `.lesson-card {\n  display: flex;\n  gap: 1rem;\n  align-items: start;\n  inline-size: min(100%, 34rem);\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n}\n.lesson-avatar {\n  inline-size: clamp(3rem, 2rem + 4vw, 5rem);\n  aspect-ratio: 1;\n  flex-shrink: 0;\n  border-radius: 0.75rem;\n  background: linear-gradient(135deg, #2563eb, #0ea5e9);\n}\n.lesson-body {\n  flex: 1;\n  min-inline-size: 0;\n  overflow-wrap: anywhere;\n}`,
          explanation: {
            ar: "بفضل `min-inline-size: 0` يسمح Flexbox للعمود بالتقلص داخل حدود البطاقة بدل فرض عرض الكلمة الطويلة.",
            en: "`min-inline-size: 0` overrides Flexbox's `auto` minimum size so the column stays inside the card.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استبدل الأبعاد الصلبة بالقياس الجوهري (`min-content`, `max-content`, `fit-content`) وبـ`min-block-size` لمنع تجاوز النصوص.",
      "استخدم `min(100% - 2rem, 70rem)` للحاويات المتجاوبة، وامزج `rem` مع `vw` داخل `clamp()` لاحترام التكبير.",
      "`aspect-ratio` يمنع `CLS` ويحمي النصوص من القص إذا كان بُعد واحد فقط محددًا.",
      "أضف `min-inline-size: 0` على أبناء Flex أو `minmax(0, 1fr)` في Grid لمنع التجاوز الأفقي.",
    ],
    takeawaysEn: [
      "Favor intrinsic keywords (`min-content`, `max-content`, `fit-content`) and `min-block-size` over rigid heights.",
      "Use `min(100% - 2rem, 70rem)` for fluid wrappers, and combine `rem` + `vw` inside `clamp()` for WCAG zoom safety.",
      "`aspect-ratio` prevents `CLS` while still expanding gracefully when content grows.",
      "Apply `min-inline-size: 0` on Flex items or `minmax(0, 1fr)` on Grid tracks to stop horizontal overflow.",
    ],
    glossary: [
      {
        term: "Intrinsic Sizing",
        definition: {
          ar: "تحديد أبعاد الصندوق انطلاقًا من حجم محتواه الداخلي (نصوص أو وسائط) بدل فرض قيم ثابتة خارجية.",
          en: "Deriving a box's dimensions from its internal content rather than rigid author-imposed lengths.",
        },
      },
      {
        term: "Cumulative Layout Shift (CLS)",
        definition: {
          ar: "مقياس من Core Web Vitals يقيس مقدار القفز المفاجئ غير المتوقع لعناصر الصفحة أثناء التحميل.",
          en: "A Core Web Vitals metric measuring unexpected visual movement of page elements during loading.",
        },
      },
      {
        term: "Logical Dimensions (inline-size / block-size)",
        definition: {
          ar: "بدائل `width` و`height` المتكيفة تلقائيًا مع اتجاه الكتابة (أفقي أو عمودي، RTL أو LTR).",
          en: "Writing-mode-aware equivalents of `width` and `height`.",
        },
      },
    ],
    code: `<style>
  .sizing-lab {
    display: grid;
    gap: 1rem;
    font-family: system-ui, sans-serif;
  }
  .fluid-card {
    display: flex;
    gap: 1rem;
    align-items: center;
    inline-size: min(100%, 36rem);
    padding: 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
    background: #ffffff;
  }
  .avatar-box {
    inline-size: clamp(3.25rem, 2.5rem + 3vw, 5rem);
    aspect-ratio: 1;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    border-radius: 0.75rem;
    background: linear-gradient(135deg, #1d4ed8, #0284c7);
    color: #ffffff;
    font-weight: 700;
  }
  .card-body {
    flex: 1;
    min-inline-size: 0; /* جرّب حذف هذا السطر وراقب تمدّد الرابط! */
  }
  .card-body h3 {
    margin: 0 0 0.25rem;
    font-size: clamp(1rem, 0.9rem + 1vw, 1.35rem);
  }
  .long-url {
    margin: 0;
    font-size: 0.85rem;
    color: #475569;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .intrinsic-tag {
    inline-size: fit-content;
    padding: 0.35rem 0.75rem;
    border-radius: 0.5rem;
    background: #eff6ff;
    color: #1e40af;
    border: 1px solid #bfdbfe;
    font-size: 0.85rem;
  }
</style>

<div class="sizing-lab">
  <div class="fluid-card">
    <div class="avatar-box">1:1</div>
    <div class="card-body">
      <h3>بطاقة مرنة بـ <code>clamp()</code> و <code>min-inline-size: 0</code></h3>
      <p class="long-url">https://sanad.academy/courses/css/sizing/very-long-unbreakable-identifier-2026-example</p>
    </div>
  </div>
  <div class="intrinsic-tag">وسم بقياس <code>inline-size: fit-content</code> يلتصق بحجم محتواه فقط</div>
</div>`,
    quiz: [
      {
        questionAr:
          "لماذا يتمدد عنصر ابن داخل Flexbox أحيانًا خارج حدود الحاوية رغم احتوائه على `text-overflow: ellipsis` و`overflow: hidden`؟",
        questionEn:
          "Why can a Flex item overflow its container even when its text has `overflow: hidden` and `text-overflow: ellipsis`?",
        optionsAr: [
          "لأن Flexbox لا يدعم `overflow: hidden`.",
          "لأن القيمة الافتراضية لـ`min-inline-size` على أبناء Flex هي `auto` فلا يتقلص الابن أصغر من `min-content` حتى تضع `min-inline-size: 0`.",
          "لأن `ellipsis` يعمل في Grid فقط.",
          "بسبب `box-sizing: border-box`.",
        ],
        optionsEn: [
          "Flexbox does not support `overflow: hidden`.",
          "Flex items default to `min-inline-size: auto`, preventing shrinking below `min-content` unless you set `min-inline-size: 0`.",
          "`ellipsis` only works inside CSS Grid.",
          "Because of `box-sizing: border-box`.",
        ],
        answer: 1,
        explanationAr:
          "يفرض `min-inline-size: auto` حدًا أدنى يساوي عرض المحتوى غير القابل للكسر؛ وضع `min-inline-size: 0` يسمح للابن بالتقلص وتفعيل القصّ أو الالتفاف.",
        explanationEn:
          "`min-inline-size: auto` enforces an automatic minimum equal to `min-content`; setting `min-inline-size: 0` lets the item shrink and truncate properly.",
      },
      {
        questionAr:
          "أي صيغة `clamp()` التالية تحقق شرط إتاحة تكبير النص (`WCAG 1.4.4`) بشكل صحيح؟",
        questionEn:
          "Which `clamp()` font-size declaration properly respects browser text zoom (`WCAG 1.4.4`)?",
        optionsAr: [
          "`font-size: clamp(16px, 5vw, 48px);`",
          "`font-size: clamp(1.25rem, 4vw, 3rem);`",
          "`font-size: clamp(1.25rem, 0.9rem + 1.8vw, 2.5rem);`",
          "`font-size: clamp(12px, 3vh, 30px);`",
        ],
        optionsEn: [
          "`font-size: clamp(16px, 5vw, 48px);`",
          "`font-size: clamp(1.25rem, 4vw, 3rem);`",
          "`font-size: clamp(1.25rem, 0.9rem + 1.8vw, 2.5rem);`",
          "`font-size: clamp(12px, 3vh, 30px);`",
        ],
        answer: 2,
        explanationAr:
          "مزج `rem` مع `vw` داخل القيمة الوسطى (`0.9rem + 1.8vw`) يضمن استجابة الخط لكلٍ من عرض الشاشة وتكبير المتصفح معًا.",
        explanationEn:
          "Combining `rem` with `vw` in the middle preferred argument ensures font size responds to both viewport width and user zoom.",
      },
      {
        questionAr:
          "ماذا تفعل العبارة `inline-size: min(100% - 2rem, 70rem);` على شاشة عرضها `360px` مقابل شاشة `1440px`؟",
        questionEn:
          "What does `inline-size: min(100% - 2rem, 70rem);` evaluate to on a `360px` screen vs. a `1440px` screen (assuming `1rem = 16px`)?",
        optionsAr: [
          "تعطي `70rem` على الشاشتين.",
          "تختار `100% - 2rem` (`328px`) على الشاشة الضيقة و`70rem` (`1120px`) على الشاشة العريضة.",
          "تفشل لأن `min()` لا يقبل الجمع أو الطرح بداخله.",
          "تختار `2rem` على الشاشة الضيقة.",
        ],
        optionsEn: [
          "It uses `70rem` on both screens.",
          "It picks `100% - 2rem` (`328px`) on mobile and caps at `70rem` (`1120px`) on wide desktops.",
          "It is invalid because `min()` cannot contain subtraction.",
          "It evaluates to `2rem` on mobile.",
        ],
        answer: 1,
        explanationAr:
          "تقبل `min()` التعبيرات الحسابية مباشرة دون الحاجة لتغليفها بـ`calc()`، وتنتقي القيمة الأصغر منهما ديناميكيًا.",
        explanationEn:
          "`min()` supports arithmetic directly without nesting `calc()` and selects whichever expression evaluates smaller.",
      },
      {
        questionAr:
          "ماذا يحدث لبطاقة لها `inline-size: 16rem; aspect-ratio: 16 / 9;` إذا كان النص بداخلها أطول من ارتفاع `9rem`؟",
        questionEn:
          "What happens to a card with `inline-size: 16rem; aspect-ratio: 16 / 9;` if its inner text is taller than `9rem`?",
        optionsAr: [
          "يقصّ المتصفح النص تلقائيًا.",
          "يتمدد الصندوق عموديًا لاحتواء النص كاملًا لأن `aspect-ratio` تتنازل أمام فيضان المحتوى عندما يكون بُعد واحد فقط محددًا.",
          "يتقلص حجم الخط تلقائيًا ليناسب النسبة.",
          "تنهار النسبة ويصبح العرض `0`.",
        ],
        optionsEn: [
          "The browser automatically clips the text.",
          "The box expands vertically to fit the text because `aspect-ratio` yields to content overflow when only one axis is constrained.",
          "The browser shrinks `font-size` automatically.",
          "Width collapses to `0`.",
        ],
        answer: 1,
        explanationAr:
          "تعمل `aspect-ratio` كحجم مفضّل ذكي يمنع فقدان البيانات؛ فلن يقصّ النص إلا إذا فرضت `block-size` ثابتًا أو `overflow: hidden`.",
        explanationEn:
          "`aspect-ratio` acts as a preferred ratio that avoids data loss—expanding to fit content unless both axes or clipping are explicitly forced.",
      },
    ],
  },
  {
    slug: "background-borders",
    titleAr: "الخلفيات متعددة الطبقات والتدرجات والحدود ومؤشرات التركيز",
    titleEn:
      "Layered backgrounds, gradients, borders, and accessible focus outlines",
    summaryAr:
      "ترتيب تكديس الخلفيات المتعددة، `background-size` (`cover` مقابل `contain`)، التدرجات الخطية والشعاعية والمخروطية (`linear`/`radial`/`conic-gradient`) في فضاء `oklch`، الحدود المنطقية لـRTL، والفرق الجوهري بين `border` و`outline` و`box-shadow` في التخطيط ووضع التباين العالي.",
    summaryEn:
      "Master multi-layer background stacking, `cover` vs. `contain`, `linear`/`radial`/`conic` gradients in `oklch`, logical RTL borders, and the critical layout and High Contrast Mode differences between `border`, `outline`, and `box-shadow`.",
    duration: "75 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Backgrounds_and_borders",
    prerequisitesAr: [
      "فهم نموذج الصندوق (`padding`, `border`, `margin`) ونماذج الألوان (`oklch`, `rgb`).",
    ],
    prerequisitesEn: [
      "Understanding of the Box Model (`padding`, `border`, `margin`) and color formats (`oklch`, `rgb`).",
    ],
    objectivesAr: [
      "تكديس عدة طبقات خلفية (تدرج + صورة + لون) بترتيب رسم صحيح والتحكم في `background-size` و`background-clip`.",
      "بناء تدرجات `linear-gradient` و`radial-gradient` و`conic-gradient` احترافية وتجنّب «المنطقة الرمادية الباهتة» باستخدام `in oklch`.",
      "تطبيق الحدود المنطقية (`border-inline-start`) وأنصاف الأقطار البيضوية (`border-radius: X / Y`) لواجهات RTL وLTR.",
      "التمييز الدقيق بين `border` و`outline` و`box-shadow` من حيث تأثير التخطيط (`Reflow`) ووضع التباين العالي (`forced-colors`).",
    ],
    objectivesEn: [
      "Stack multiple background layers (gradient + image + color) in proper paint order and configure `background-size` and `background-clip`.",
      "Create `linear-gradient`, `radial-gradient`, and `conic-gradient` visuals, using `in oklch` interpolation to eliminate muddy gray midpoints.",
      "Use logical borders (`border-inline-start`) and elliptical `border-radius` for RTL/LTR interfaces.",
      "Distinguish `border`, `outline`, and `box-shadow` across layout impact (`Reflow`) and Windows High Contrast Mode (`forced-colors`).",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "تكديس الخلفيات المتعددة و`background-size` و`background-clip`",
          en: "Multi-layer background stacking, `background-size`, and `background-clip`",
        },
        paragraphs: {
          ar: [
            "يقبل أي عنصر HTML **عددًا غير محدود من طبقات الخلفية** مفصولة بفواصل في `background` أو `background-image`. القاعدة الذهبية لترتيب الرسم: **الطبقة الأولى في القائمة تُرسم في الأعلى (الأقرب للعين)**، والطبقة الأخيرة في الأسفل، ولا يجوز وضع **`background-color` إلا في الطبقة الأخيرة فقط** (لتعمل كأرضية صلبة وتراجع آمن إذا فشلت الصورة في التحميل!). لذا لوضع طبقة تظليل فوق صورة خلفية لتحسين تباين النص الأبيض، اكتب التدرج الشفاف أولًا ثم `url(...)` ثانيًا.",
            "يضبط **`background-size`** علاقة الصورة بصندوقها: **`cover`** يملأ الصندوق كاملًا دون تشويه النسبة مع قصّ الزوائد من الحواف، بينما **`contain`** يظهر الصورة كاملة دون أي قصّ حتى لو بقيت فراغات جانبية. وتتحكم **`background-clip`** في حدود رسم الخلفية: `border-box` (الافتراضي، تمتد تحت الحد)، أو `padding-box` (تتوقف قبل الحد — ضروري مع الحدود شبه الشفافة)، أو `content-box`، أو القيمة الإبداعية **`text`** التي تقصّ التدرج اللوني على شكل حروف النص نفسه (مع وضع لون احتياطي للنص قبل `color: transparent`!).",
          ],
          en: [
            "Any element can paint **multiple comma-separated background layers**. Paint order is top-down: **the first layer listed renders on top**, subsequent layers render beneath it, and a solid **`background-color` is allowed only on the final bottom layer** (acting as a fallback if images fail to load). To darken a hero photo for legible white text, list the dark translucent gradient *first* and the `url(...)` *second*.",
            "**`background-size: cover`** fills the entire box without distortion by cropping excess edges, whereas **`contain`** preserves the full image inside the box (leaving letterbox space if ratios differ). **`background-clip`** controls where the background paints: `border-box` (default), `padding-box` (stops inside translucent borders), `content-box`, or **`text`** (clips gradients to letterforms when paired with `color: transparent`).",
          ],
        },
      },
      {
        title: {
          ar: "التدرجات المولّدة (`linear`, `radial`, `conic`) وجودة المزج في `oklch`",
          en: "Generated gradients (`linear`, `radial`, `conic`) and `in oklch` interpolation",
        },
        paragraphs: {
          ar: [
            "التدرجات في CSS ليست ألوانًا بل **صورًا مولّدة رياضيًا (`<image>`)** تخلو من طلبات الشبكة وتبقى حادة على كل دقّة شاشة: **`linear-gradient()`** للتدرج على محور مستقيم (بزاوية مثل `135deg` أو اتجاه منطقي مثل `to inline-end`)، و**`radial-gradient()`** للتوهجات الدائرية أو البيضوية، و**`conic-gradient()`** الذي يدور حول مركز دائري مثل عقارب الساعة — وهو مثالي لبناء **حلقات التقدّم (`Progress Donuts`) والمخططات الدائرية** بسطرين من CSS دون أي مكتبة رسوميات!",
            "مشكلة تقنية دقيقة في التدرجات الكلاسيكية: عند المزج بين لونين متقابلين (مثل الأزرق والأصفر أو الأخضر والوردي) في الفضاء الافتراضي `sRGB`، يمرّ التدرج عبر **منطقة رمادية باهتة (`Gray Dead Zone`)** في المنتصف! إضافة **`in oklch`** (مثل `linear-gradient(in oklch to right, #2563eb, #f59e0b)`) أو `in oklch longer hue` تحافظ على التشبّع اللوني المشرق طوال مسار التدرج.",
          ],
          en: [
            "CSS gradients are mathematically generated **`<image>`** values—zero HTTP requests and infinitely crisp on every DPR: **`linear-gradient()`** interpolates along a line, **`radial-gradient()`** radiates from an ellipse/circle, and **`conic-gradient()`** sweeps around a center point—ideal for **progress rings and pie charts** in pure CSS.",
            "In default `sRGB`, blending opposite hues (like blue to yellow) passes through a muddy **gray dead zone**. Adding **`in oklch`**—e.g. `linear-gradient(in oklch to right, #2563eb, #f59e0b)`—preserves vivid chroma smoothly across the transition.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* حلقة تقدم (75%) باستخدام conic-gradient بدون SVG أو مكتبات */
.progress-ring {
  --pct: 75%;
  inline-size: 5.5rem;
  aspect-ratio: 1;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background:
    radial-gradient(closest-side, #ffffff 74%, transparent 75% 100%),
    conic-gradient(#1d4ed8 var(--pct), #e2e8f0 0);
}

/* حد منطقي للتنبيهات يعمل تلقائيًا في العربية RTL والإنجليزية LTR */
.callout-box {
  border: 1px solid #cbd5e1;
  border-inline-start: 4px solid #1d4ed8;
  border-radius: 0.5rem;
}`,
          expectedOutput: "[يظهر] حلقة دائرية 5.5rem ممتلئة 75% بالأزرق #1d4ed8\nوالباقي #e2e8f0، ووسطها أبيض مجوّف",
          explanation: {
            ar: "في `.progress-ring` رُسم `radial-gradient` الأبيض أولًا ليظهر فوق `conic-gradient` ويصنع حلقة مجوّفة مثالية، واستُخدم `border-inline-start` ليتحول الحد البارز إلى اليمين في العربية واليسار في الإنجليزية تلقائيًا.",
            en: "`.progress-ring` stacks a white radial center above the conic sweep; `.callout-box` uses `border-inline-start` so the accent stripe flips automatically between RTL and LTR.",
          },
        },
      },
      {
        title: {
          ar: "المقارنة الهندسية بين `border` و`outline` و`box-shadow` (التخطيط وإتاحة `forced-colors`)",
          en: "`border` vs. `outline` vs. `box-shadow`: layout impact and `forced-colors` accessibility",
        },
        paragraphs: {
          ar: [
            "رغم تشابهها بصريًا، تختلف الخصائص الثلاث جذريًا في محرك التخطيط وفي إتاحة الوصول: **`border`** جزء أصيل من نموذج الصندوق؛ إضافته عند `:hover` أو `:focus` يغيّر أبعاد العنصر وقد يسبّب **اهتزازًا في الصفحة (`Reflow / Layout Shift`)** إلا إذا حجزت له حدًا شفافًا مسبقًا (`border: 2px solid transparent`). كما أن `border` يسمح بتخصيص كل جهة على حدة (`border-inline-start`) ويستجيب لـ`border-radius`.",
            "أما **`outline`** فلا يشغل أي مساحة في التخطيط إطلاقًا (يُرسم في مرحلة `Paint` فوق الصندوق دون إزاحة جيرانه)، ويقبل **`outline-offset`** لترك فراغ أنيق بين الزر وحلقة التركيز، كما يتبع `border-radius` تلقائيًا في جميع المتصفحات الحديثة. والأهم أمنيًا وإتاحيًا: في **وضع التباين العالي (`Windows High Contrast / forced-colors: active`)**، يقوم النظام **بإلغاء جميع `box-shadow` بالكامل**! لذلك إذا استبدلت `outline` بـ`box-shadow` وحذفت `outline: none`، فسيختفي مؤشر التركيز كليًا لمستخدمي وضع التباين العالي. الحل القياسي المعتمد هو استخدام `outline` مباشر مع `:focus-visible`، أو على الأقل إبقاء `outline: 2px solid transparent` إلى جانب الظل حتى يظهر بلون النظام في `forced-colors`.",
          ],
          en: [
            "Despite looking similar, these three properties behave very differently in rendering and accessibility. **`border`** occupies Box Model space—adding it on `:hover` or `:focus` causes **layout shift (`Reflow`)** unless pre-reserved with `transparent`. It supports per-side logical styling (`border-inline-start`).",
            "**`outline`** takes zero layout space (paint-only), supports **`outline-offset`** for crisp breathing room, and follows `border-radius` in modern browsers. Crucially for accessibility: **Windows High Contrast Mode (`forced-colors: active`) strips all `box-shadow` values!** If you write `outline: none` and draw a focus ring with `box-shadow` alone, keyboard users in High Contrast Mode lose their focus indicator completely. Prefer `outline` on `:focus-visible` (or keep `outline: 2px solid transparent` alongside any custom ring).",
          ],
        },
        table: {
          title: {
            ar: "مقارنة `border` و`outline` و`box-shadow`",
            en: "Comparison of `border`, `outline`, and `box-shadow`",
          },
          headers: {
            ar: ["المعيار", "`border`", "`outline`", "`box-shadow`"],
            en: ["Criterion", "`border`", "`outline`", "`box-shadow`"],
          },
          rows: [
            {
              cellsAr: [
                "التأثير على التخطيط (`Reflow`)",
                "نعم — يشغل مساحة في الصندوق.",
                "لا — لا يزيح أي عنصر.",
                "لا — لا يزيح أي عنصر.",
              ],
              cellsEn: [
                "Affects layout (`Reflow`)",
                "Yes — takes box space.",
                "No — zero layout impact.",
                "No — zero layout impact.",
              ],
            },
            {
              cellsAr: [
                "التحكم بكل جهة منفردة",
                "نعم (`border-inline-start`).",
                "لا — يحيط بجميع الجهات معًا.",
                "عبر إزاحات `x`/`y` أو `inset`.",
              ],
              cellsEn: [
                "Per-side control",
                "Yes (`border-inline-start`).",
                "No — all four sides together.",
                "Via `x`/`y` offsets or `inset`.",
              ],
            },
            {
              cellsAr: [
                "البقاء في `forced-colors` (التباين العالي)",
                "نعم — يُرسم بلون النظام.",
                "نعم — يُرسم بلون النظام (الأفضل للتركيز).",
                "لا — يُزال بالكامل!",
              ],
              cellsEn: [
                "Survives `forced-colors` (High Contrast)",
                "Yes — mapped to system color.",
                "Yes — best for focus rings.",
                "No — stripped completely!",
              ],
            },
            {
              cellsAr: [
                "فراغ فاصل عن الصندوق",
                "لا يوجد.",
                "نعم عبر `outline-offset`.",
                "عبر تكديس ظلين متتابعين.",
              ],
              cellsEn: [
                "Offset gap from box",
                "None.",
                "Yes via `outline-offset`.",
                "Only by stacking multiple shadows.",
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
          ar: "حذف مؤشر التركيز عبر `outline: none` دون بديل متوافق مع `forced-colors`",
          en: "Writing `outline: none` without a `forced-colors`-safe replacement",
        },
        body: {
          ar: "استبدل `outline: none` دائمًا بتصميم واضح على `:focus-visible { outline: 2px solid #1d4ed8; outline-offset: 2px; }` ليبقى التركيز ظاهرًا لمستخدمي لوحة المفاتيح ووضع التباين العالي.",
          en: "Never strip focus outlines blindly; style `:focus-visible { outline: 2px solid #1d4ed8; outline-offset: 2px; }` so keyboard and High Contrast users always see focus.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاهل تباين النص فوق صور الخلفية (`background-image`)",
          en: "Placing text directly over busy background photos without an overlay scrim",
        },
        body: {
          ar: "إذا تعذّر تحميل الصورة أو كانت فاتحة في بعض مناطقها يختفي النص الأبيض. أضف دائمًا طبقة `linear-gradient` داكنة فوق الصورة ولون `background-color` داكن كطبقة أخيرة.",
          en: "Always layer a dark translucent `linear-gradient` scrim above hero photos and specify a dark fallback `background-color` on the bottom layer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: بطاقة إنجاز مع حلقة `conic-gradient` وحد منطقي لـRTL",
          en: "Hands-on exercise: build a progress card with a `conic-gradient` donut and logical RTL border",
        },
        prompt: {
          ar: "صمّم بطاقة تقدّم دراسي تحتوي على: خلفية بتدرج خفيف في `oklch`، وحد بارز منطقي `border-inline-start: 4px solid #1d4ed8`، وحلقة تقدم دائرية تعرض `80%` بـ`conic-gradient`، وزر تفاعلي يستخدم `:focus-visible` مع `outline` و`outline-offset: 3px`.",
          en: "Design a course progress card featuring a subtle `oklch` linear gradient background, a logical `border-inline-start: 4px solid #1d4ed8` accent, an `80%` `conic-gradient` progress donut, and an action button with a `:focus-visible` `outline` + `outline-offset: 3px`.",
        },
        requirements: {
          ar: [
            "استخدام `border-inline-start` بدل `border-left` لدعم RTL/LTR.",
            "بناء الحلقة الدائرية بتكديس `radial-gradient` فوق `conic-gradient`.",
            "تخصيص `:focus-visible` بـ`outline` دون التسبب بأي قفز تخطيطي.",
          ],
          en: [
            "Use `border-inline-start` instead of `border-left` for automatic RTL/LTR flipping.",
            "Stack `radial-gradient` over `conic-gradient` to form the donut ring.",
            "Style `:focus-visible` with `outline` and `outline-offset` (zero reflow).",
          ],
        },
        hint: {
          ar: "ضع `radial-gradient(closest-side, #ffffff 74%, transparent 75%)` كطبقة أولى و`conic-gradient(#1d4ed8 80%, #e2e8f0 0)` كطبقة ثانية.",
          en: "List `radial-gradient(closest-side, #ffffff 74%, transparent 75%)` first and `conic-gradient(#1d4ed8 80%, #e2e8f0 0)` second.",
        },
        solution: {
          language: "CSS",
          code: `.progress-card {\n  display: flex;\n  align-items: center;\n  gap: 1.25rem;\n  padding: 1.25rem;\n  border: 1px solid #cbd5e1;\n  border-inline-start: 4px solid #1d4ed8;\n  border-radius: 0.75rem;\n  background: linear-gradient(in oklch 135deg, #eff6ff, #ffffff);\n}\n.donut {\n  inline-size: 4.5rem;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  font-weight: 700;\n  background:\n    radial-gradient(closest-side, #ffffff 74%, transparent 75%),\n    conic-gradient(#1d4ed8 80%, #e2e8f0 0);\n}\n.action-btn:focus-visible {\n  outline: 2px solid #1d4ed8;\n  outline-offset: 3px;\n}`,
          explanation: {
            ar: "تحقق البطاقة تباينًا واضحًا ودعمًا تلقائيًا لاتجاه الكتابة وحلقة تقدم خالية من أي صورة خارجية.",
            en: "Delivers crisp contrast, automatic RTL mirroring, a zero-asset donut chart, and a High-Contrast-safe focus ring.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تُرسم الخلفيات المتعددة من الأولى (في الأعلى) إلى الأخيرة (في الأسفل)، ويُوضع `background-color` في الطبقة الأخيرة فقط.",
      "أضف `in oklch` إلى التدرجات لتفادي المنطقة الرمادية الباهتة بين الألوان المتقابلة.",
      "اعتمد الحدود المنطقية مثل `border-inline-start` لدعم العربية والإنجليزية تلقائيًا.",
      "استخدم `outline` مع `outline-offset` لـ`:focus-visible`؛ لأنه لا يسبب `Reflow` ويبقى مرئيًا في وضع التباين العالي (`forced-colors`).",
    ],
    takeawaysEn: [
      "Multiple backgrounds paint first-on-top to last-on-bottom, with `background-color` allowed only on the bottom layer.",
      "Interpolate gradients `in oklch` to avoid muddy gray midpoints.",
      "Use logical borders like `border-inline-start` for automatic RTL/LTR adaptation.",
      "Prefer `outline` + `outline-offset` for `:focus-visible`: zero reflow and guaranteed visibility in `forced-colors` mode.",
    ],
    glossary: [
      {
        term: "conic-gradient()",
        definition: {
          ar: "دالة تدرج تدور فيها نقاط اللون حول نقطة مركزية مثل عقارب الساعة، مثالية لحلقات التقدم والمخططات الدائرية.",
          en: "A CSS gradient sweeping color stops clockwise around a center point, ideal for progress rings and pie charts.",
        },
      },
      {
        term: "background-clip",
        definition: {
          ar: "خاصية تحدد مدى امتداد رسم الخلفية داخل الصندوق (`border-box`, `padding-box`, `content-box`, أو `text`).",
          en: "Specifies how far an element's background extends (`border-box`, `padding-box`, `content-box`, or `text`).",
        },
      },
      {
        term: "forced-colors",
        definition: {
          ar: "ميزة وسائط تمثّل وضع التباين العالي في نظام التشغيل حيث يستبدل النظام ألوان الموقع ويزيل `box-shadow`.",
          en: "A media feature representing OS High Contrast Mode, where system colors override author palettes and strip `box-shadow`.",
        },
      },
    ],
    code: `<style>
  .bg-lab {
    display: grid;
    gap: 1rem;
    font-family: system-ui, sans-serif;
  }
  .hero-banner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.25rem;
    border: 1px solid #bfdbfe;
    border-inline-start: 5px solid #1d4ed8;
    border-radius: 0.75rem;
    /* تكديس طبقتين: التوهج الشعاعي فوق التدرج الخطي في oklch */
    background:
      radial-gradient(circle at 90% 15%, rgb(59 130 246 / 0.18), transparent 45%),
      linear-gradient(in oklch 135deg, #eff6ff, #f8fafc 60%, #e0f2fe),
      #eff6ff;
  }
  .ring {
    --pct: 78%;
    inline-size: 5rem;
    aspect-ratio: 1;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-weight: 800;
    color: #1e3a8a;
    background:
      radial-gradient(closest-side, #ffffff 72%, transparent 73%),
      conic-gradient(#1d4ed8 var(--pct), #cbd5e1 0);
  }
  .focus-btn {
    padding: 0.6rem 1.15rem;
    border: 1px solid #1e40af;
    border-radius: 0.5rem;
    background: #1d4ed8;
    color: #ffffff;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  .focus-btn:focus-visible {
    outline: 3px solid #0284c7;
    outline-offset: 3px;
  }
</style>

<div class="bg-lab">
  <section class="hero-banner">
    <div>
      <h3 style="margin: 0 0 0.35rem;">خلفيات متعددة الطبقات وحد منطقي لـ RTL</h3>
      <p style="margin: 0 0 0.75rem; color: #334155;">اضغط مفتاح <strong>Tab</strong> للتركيز على الزر وملاحظة <code>outline-offset</code> بدون أي اهتزاز تخطيطي:</p>
      <button type="button" class="focus-btn">اختبر حلقة التركيز (Tab)</button>
    </div>
    <div class="ring" aria-label="نسبة الإنجاز 78 بالمئة">78%</div>
  </section>
</div>`,
    quiz: [
      {
        questionAr:
          "عند تعريف طبقتين في `background-image: linear-gradient(...), url('hero.jpg')`، أيهما تُرسم فوق الأخرى؟",
        questionEn:
          "Given `background-image: linear-gradient(...), url('hero.jpg')`, which layer paints on top?",
        optionsAr: [
          "تُرسم `url('hero.jpg')` في الأعلى لأنها الأخيرة.",
          "يُرسم `linear-gradient(...)` في الأعلى لأن الطبقة الأولى في القائمة تُرسم أقرب للمستخدم.",
          "تندمجان عشوائيًا حسب سرعة التحميل.",
          "يلغي المتصفح الأولى ويطبق الثانية فقط.",
        ],
        optionsEn: [
          "`url('hero.jpg')` paints on top because it is listed last.",
          "`linear-gradient(...)` paints on top because the first listed layer renders closest to the viewer.",
          "Paint order depends on network arrival time.",
          "The first layer is discarded.",
        ],
        answer: 1,
        explanationAr:
          "في الخلفيات المتعددة تُرسم الطبقة الأولى في المقدّمة واللاحقة خلفها، ولذلك نضع طبقة التعتيم (scrim) قبل صورة الخلفية.",
        explanationEn:
          "Background layers stack front-to-back in list order, so contrast scrims always go before the underlying photo.",
      },
      {
        questionAr:
          "لماذا يُعد حذف `outline` واستبداله بـ`box-shadow` وحده خطأ إتاحة خطيرًا؟",
        questionEn:
          "Why is removing `outline` and relying solely on `box-shadow` for focus rings an accessibility failure?",
        optionsAr: [
          "لأن `box-shadow` يسبب إعادة تخطيط (`Reflow`).",
          "لأن وضع التباين العالي في نظام التشغيل (`forced-colors`) يزيل `box-shadow` بالكامل فيختفي مؤشر التركيز.",
          "لأن `box-shadow` لا يعمل مع `border-radius`.",
          "لأن لوحة المفاتيح لا تشغّل `:focus-visible`.",
        ],
        optionsEn: [
          "`box-shadow` triggers layout reflow.",
          "OS High Contrast Mode (`forced-colors`) strips `box-shadow` completely, making keyboard focus invisible.",
          "`box-shadow` ignores `border-radius`.",
          "Keyboards do not trigger `:focus-visible`.",
        ],
        answer: 1,
        explanationAr:
          "يحافظ وضع التباين العالي (`forced-colors`) على `outline` و`border` بألوان النظام، بينما يمحو `box-shadow` كليًا.",
        explanationEn:
          "High Contrast Mode preserves `outline` and `border` using system colors but removes `box-shadow` entirely.",
      },
      {
        questionAr:
          "ما الفرق الجوهري بين `background-size: cover` و`background-size: contain`؟",
        questionEn:
          "What is the key difference between `background-size: cover` and `background-size: contain`?",
        optionsAr: [
          "`cover` يمطّ الصورة ويشوّه نسبتها، بينما `contain` يقصّها.",
          "`cover` يملأ الصندوق كاملًا مع قصّ الحواف الزائدة، بينما `contain` يعرض الصورة كاملة دون قصّ مع احتمال بقاء فراغ.",
          "كلاهما يعطي النتيجة نفسها دائمًا.",
          "`contain` يعمل مع SVG فقط.",
        ],
        optionsEn: [
          "`cover` stretches and distorts the image; `contain` crops it.",
          "`cover` fills the box completely (cropping overflow edges), while `contain` shows the entire image uncropped (possibly leaving empty space).",
          "They always produce identical rendering.",
          "`contain` only supports SVG.",
        ],
        answer: 1,
        explanationAr:
          "كلاهما يحافظ على نسبة أبعاد الصورة دون تشويه؛ يفضّل `cover` تغطية المساحة كاملة بينما يفضّل `contain` إظهار كامل الصورة.",
        explanationEn:
          "Both preserve aspect ratio; `cover` prioritizes full box coverage while `contain` prioritizes showing the entire image.",
      },
      {
        questionAr:
          "أي خاصية حدود يجب استخدامها لإضافة شريط لوني على بداية البطاقة بحيث يظهر يمينًا في العربية (RTL) ويسارًا في الإنجليزية (LTR) تلقائيًا؟",
        questionEn:
          "Which border property places an accent bar on the start edge so it appears on the right in Arabic (RTL) and left in English (LTR) automatically?",
        optionsAr: [
          "`border-left`",
          "`border-right`",
          "`border-inline-start`",
          "`border-block-start`",
        ],
        optionsEn: [
          "`border-left`",
          "`border-right`",
          "`border-inline-start`",
          "`border-block-start`",
        ],
        answer: 2,
        explanationAr:
          'ترتبط `border-inline-start` ببداية محور السطر، فتنعكس تلقائيًا مع `dir="rtl"` و`dir="ltr"` دون كتابة قواعد إضافية. أما border-left فثابتة فيزيائيًا ولا تنعكس مع اتجاه الصفحة.',
        explanationEn:
          '`border-inline-start` maps to the start of the inline axis, automatically flipping between `dir="rtl"` and `dir="ltr"`. border-left is physically fixed and never flips with page direction.',
      },
    ],
  },
];
