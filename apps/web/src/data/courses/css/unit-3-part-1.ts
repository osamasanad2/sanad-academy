import type { CourseLesson } from "@/data/course-types";

export const cssUnit3Part1: CourseLesson[] = [
  {
    slug: "cascade-layers",
    titleAr: "طبقات التتالي (`@layer`) وهندسة الأولويات بدون `!important`",
    titleEn:
      "Cascade Layers (`@layer`) and deterministic precedence architecture",
    summaryAr:
      "إتقان أقوى آلية معمارية في CSS الحديثة للسيطرة الكاملة على التتالي: إعلان ترتيب الطبقات مسبقًا، لماذا تفوز الطبقة اللاحقة حتى بأولوية محدد أقل، تفوّق القواعد غير المُطبّقة (`Unlayered`)، عكس الترتيب مع `!important`، استيراد المكتبات داخل طبقات `@import ... layer()`، الطبقات المتداخلة، وكلمة `revert-layer`.",
    summaryEn:
      "Master CSS's most powerful architectural feature for deterministic precedence: upfront layer ordering, why later layers beat higher specificity, unlayered rules outranking layered ones, `!important` layer reversal, `@import ... layer()`, nested layers, and `revert-layer`.",
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers",
    prerequisitesAr: [
      "إتقان خوارزمية التتالي (`Cascade`) وحساب متجه الأولوية (`Specificity`) من الوحدة الثانية.",
    ],
    prerequisitesEn: [
      "Mastery of the CSS Cascade algorithm and Specificity tuple math from Unit 2.",
    ],
    objectivesAr: [
      "تحديد موقع `@layer` في خوارزمية التتالي (فوق `Specificity` وتحت `Origin & Importance`).",
      "كتابة سطر ترتيب الطبقات التصريحي (`@layer reset, base, vendor, components, utilities;`) في رأس المشروع.",
      "التنبؤ الدقيق بنتيجة التعارض بين قاعدة مُطبّقة (`Layered`)، وقاعدة غير مُطبّقة (`Unlayered`)، وتصريحات `!important` داخل الطبقات.",
      "عزل مكتبات CSS الخارجية عبر `@import url(...) layer(vendor)` والتراجع الانتقائي عبر `revert-layer`.",
    ],
    objectivesEn: [
      "Locate `@layer` accurately in the Cascade algorithm (above Selector Specificity, below Origin & Importance).",
      "Declare explicit upfront layer orders (`@layer reset, base, vendor, components, utilities;`).",
      "Predict outcomes cleanly across layered rules, unlayered rules, and `!important` inside layers.",
      "Quarantine third-party CSS via `@import url(...) layer(vendor)` and roll back selectively using `revert-layer`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "كيف تنهي `@layer` حروب الأولوية؟ ترتيب الطبقات فوق `Specificity`",
          en: "How `@layer` ends specificity wars: layer precedence outranks selector specificity",
        },
        paragraphs: {
          ar: [
            "قبل ظهور `@layer`، كانت الفرق الهندسية تعيش معركة مستمرة: تضيف مكتبة خارجية محددًا ثقيلًا مثل `#app .widget .btn.active` بوزن `(1, 3, 0)`، فيضطر المطوّر لكتابة محدد أثقل أو إقحام `!important` لتعديله! جاءت **`@layer` (CSS Cascading and Inheritance Level 5)** لتضيف مستوى أسبقية صريحًا **يعلو على `Specificity` بالكامل**: أي قاعدة في طبقة لاحقة (مثل `utilities`) تفوز **حتميًا** على أي قاعدة في طبقة أسبق (مثل `components` أو `vendor`) — حتى لو كانت الطبقة الأسبق تستخدم `#id` والطبقة اللاحقة تستخدم فئة بسيطة واحدة `.p-4`!",
            "لضمان حتمية الترتيب بغض النظر عن ترتيب تحميل الملفات أو الـBundler (مثل Webpack وTurbopack)، اكتب **تصريح ترتيب الطبقات فارغًا في السطر الأول** من نقطة الدخول الرئيسية: **`@layer reset, base, vendor, components, utilities;`**. حينها تُسجّل الطبقات بهذا الترتيب الصارم من الأضعف (`reset`) إلى الأقوى (`utilities`)، ويمكن لكل ملف لاحق الإضافة إلى أي طبقة (`@layer components { ... }`) دون أن يتغير موقع الطبقة في الهرم.",
          ],
          en: [
            "Before `@layer`, overriding a third-party rule like `#app .widget .btn.active` `(1, 3, 0)` forced developers into selector escalation or `!important` hacks. **Cascade Layers (`@layer`)** sit *above* selector specificity in the Cascade: a single-class utility in a later layer (`utilities`) cleanly beats an `#id`-heavy selector in an earlier layer (`vendor` or `components`)!",
            "Because module bundlers (Turbopack, Vite, Webpack) can reorder CSS imports, always declare an explicit **empty layer order statement at the very top** of your entry stylesheet: **`@layer reset, base, vendor, components, utilities;`**. Later files can append rules to any named layer without disturbing the global precedence hierarchy.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* 1. إعلان الهرمية مرة واحدة في أعلى ملف CSS (من الأضعف إلى الأقوى) */
@layer reset, vendor, base, components, utilities;

/* 2. عزل مكتبة خارجية في طبقة منخفضة الأولوية */
@import url("legacy-datepicker.css") layer(vendor);

@layer components {
  /* وزن (1, 1, 0) لكنه داخل طبقة components */
  #promo-card .cta-btn {
    background: #475569;
  }
}

@layer utilities {
  /* وزن (0, 1, 0) فقط — لكنه يفوز لأن utilities أعلى من components! */
  .bg-brand {
    background: #1d4ed8;
  }
}`,
          expectedOutput: "زر داخل #promo-card وبصنف .bg-brand ← خلفية #1d4ed8\n(طبقة utilities تفوز رغم وزنها الأقل)",
          explanation: {
            ar: "تنتصر `.bg-brand` ذات الوزن `(0, 1, 0)` على `#promo-card .cta-btn` ذات الوزن `(1, 1, 0)` دون `!important` لأن المتصفح يحسم التتالي بترتيب الطبقة قبل النظر إلى `Specificity`.",
            en: "`.bg-brand` `(0, 1, 0)` beats `#promo-card .cta-btn` `(1, 1, 0)` with zero `!important` because layer rank is evaluated before selector specificity.",
          },
        },
      },
      {
        title: {
          ar: "القواعد غير المُطبّقة (`Unlayered`) وعكس الترتيب مع `!important` والطبقات المتداخلة",
          en: "Unlayered styles, `!important` layer reversal, nested layers, and `revert-layer`",
        },
        paragraphs: {
          ar: [
            "تتبع `@layer` ثلاث قواعد دقيقة يجب حفظها كالمسلّمات الهندسية: أولًا، **أي قاعدة CSS مكتوبة خارج `@layer` (غير مُطبّقة `Unlayered`) تُعامل كطبقة أخيرة أقوى من جميع الطبقات المُسمّاة في القواعد العادية!** (وهذا مقصود لتسهيل التبني التدريجي في المشاريع القائمة، ولهذا يجب أن تلتزم بإدخال قواعد Reset وBase داخل `@layer` إن أردت لـ`utilities` التفوق عليها). ثانيًا، عند استخدام **`!important` داخل الطبقات ينعكس الترتيب تمامًا** تمامًا كما ينعكس في الأصول: فتصبح طبقة `reset` مع `!important` أقوى من `utilities` مع `!important` — مما يمكّن طبقة الأساس أو الإتاحة من حماية قواعد حرجة (مثل `[hidden] { display: none !important; }`)!",
            "ثالثًا، تدعم المواصفة **الطبقات المتداخلة (`Nested Layers`)** بنقطة التسمية مثل `@layer components.cards` و`@layer components.buttons` لتنظيم الأنظمة الضخمة، وكذلك الكلمة المفتاحية **`revert-layer`** التي تتراجع عن تصريح الطبقة الحالية فقط لتعود إلى الطبقة الأدنى مباشرة (وليس إلى المتصفح كما تفعل `revert`). وبالمناسبة، هكذا يعمل **Tailwind CSS v4** داخليًا عبر `@layer theme, base, components, utilities;`!",
          ],
          en: [
            "Three subtle rules govern `@layer`: First, **unlayered normal CSS always beats every named `@layer`**—making incremental adoption safe, while reminding you not to leave overrides randomly unlayered if you want `@layer utilities` to stay on top. Second, **`!important` reverses layer order** just like origin order: an `!important` declaration in an *earlier* layer (`reset`) beats `!important` in a *later* layer (`utilities`), letting base accessibility invariants like `[hidden] { display: none !important; }` stay unbreakable!",
            "Third, layers support **dot-separated nesting** (`@layer components.buttons`) for large design systems, and **`revert-layer`** rolls a property back to the previous cascade layer rather than all the way to the browser defaults. This exact architecture powers modern frameworks like **Tailwind CSS v4** (`@layer theme, base, components, utilities;`).",
          ],
        },
        table: {
          title: {
            ar: "ترتيب القوة الكامل بين الطبقات والقواعد غير المُطبّقة و`!important`",
            en: "Complete precedence ladder across layers, unlayered rules, and `!important`",
          },
          headers: {
            ar: ["المرتبة (من الأقوى للأضعف)", "نوع التصريح", "مثال"],
            en: [
              "Rank (strongest to weakest)",
              "Declaration bucket",
              "Example",
            ],
          },
          rows: [
            {
              cellsAr: [
                "1 (الأقوى)",
                "أول طبقة مُعلنة + `!important`",
                "`@layer reset { [hidden] { display: none !important; } }`",
              ],
              cellsEn: [
                "1 (Strongest)",
                "Earliest `@layer` + `!important`",
                "`@layer reset { [hidden] { display: none !important; } }`",
              ],
            },
            {
              cellsAr: [
                "2",
                "آخر طبقة مُعلنة + `!important`",
                "`@layer utilities { .sr-only { ... !important; } }`",
              ],
              cellsEn: [
                "2",
                "Latest `@layer` + `!important`",
                "`@layer utilities { .sr-only { ... !important; } }`",
              ],
            },
            {
              cellsAr: [
                "3",
                "قواعد غير مُطبّقة + `!important`",
                "تصريح `!important` خارج أي `@layer`",
              ],
              cellsEn: [
                "3",
                "Unlayered + `!important`",
                "`!important` outside any `@layer`",
              ],
            },
            {
              cellsAr: [
                "4",
                "قواعد غير مُطبّقة عادية (`Unlayered`)",
                "`.override { color: red; }` خارج الطبقات",
              ],
              cellsEn: [
                "4",
                "Unlayered normal rules",
                "`.override { color: red; }` outside layers",
              ],
            },
            {
              cellsAr: [
                "5",
                "آخر طبقة مُعلنة عادية (`utilities`)",
                "`@layer utilities { .text-brand { ... } }`",
              ],
              cellsEn: [
                "5",
                "Latest `@layer` normal (`utilities`)",
                "`@layer utilities { .text-brand { ... } }`",
              ],
            },
            {
              cellsAr: [
                "6 (الأضعف)",
                "أول طبقة مُعلنة عادية (`reset`)",
                "`@layer reset { * { box-sizing: border-box; } }`",
              ],
              cellsEn: [
                "6 (Weakest)",
                "Earliest `@layer` normal (`reset`)",
                "`@layer reset { * { box-sizing: border-box; } }`",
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
          ar: "نسيان إعلان ترتيب الطبقات مسبقًا في بداية التطبيق",
          en: "Omitting the upfront `@layer` order declaration",
        },
        body: {
          ar: "إذا لم تكتب `@layer reset, base, components, utilities;` في الأعلى، فسيتحدد ترتيب الطبقات بترتيب أول ظهور لها في ملفات الاستيراد، وقد ينقلب الترتيب فجأة عند تقسيم الحزم (`Code Splitting`)!",
          en: "Without an explicit top-level `@layer a, b, c;`, layer precedence depends on first-seen import order—which can silently flip during route code-splitting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: عزل نمط مكتبة قديمة عالية الأولوية بـ`@layer`",
          en: "Hands-on exercise: tame a high-specificity legacy stylesheet using `@layer`",
        },
        prompt: {
          ar: "لديك طبقة `vendor` تحتوي المحدد الثقيل `#legacy-box .btn.btn-default { background: #64748b; }`. أنشئ هرمية `@layer vendor, components, utilities;` واجعل الفئة البسيطة `.bg-accent` في طبقة `utilities` تتغلب عليها دون تعديل محدد `vendor` ودون `!important`، ثم أضف زرًا يستخدم `revert-layer` للعودة لنمط `components`.",
          en: "A `vendor` layer contains `#legacy-box .btn.btn-default { background: #64748b; }`. Declare `@layer vendor, components, utilities;` so a simple `.bg-accent` in `utilities` beats it without `!important`, and add a variant using `background: revert-layer` to fall back to `components`.",
        },
        requirements: {
          ar: [
            "تصريح الهرمية `@layer vendor, components, utilities;` في السطر الأول.",
            "فوز `.bg-accent` (وزن `0,1,0`) على `#legacy-box .btn.btn-default` (وزن `1,2,0`).",
            "استخدام `background: revert-layer;` على فئة ثانوية.",
          ],
          en: [
            "Declare `@layer vendor, components, utilities;` on line 1.",
            "Let `.bg-accent` `(0,1,0)` beat `#legacy-box .btn.btn-default` `(1,2,0)`.",
            "Demonstrate `background: revert-layer;` on a reset modifier.",
          ],
        },
        hint: {
          ar: "بمجرد إدراج قواعد المكتبة داخل `@layer vendor { ... }` تصبح أدنى مرتبة من `components` و`utilities` مهما احتوت على `#id`.",
          en: "Wrapping the vendor stylesheet in `@layer vendor { ... }` immediately lowers its precedence beneath `components` and `utilities` regardless of `#id` weight.",
        },
        solution: {
          language: "CSS",
          code: `@layer vendor, components, utilities;\n\n@layer vendor {\n  #legacy-box .btn.btn-default { background: #64748b; color: #fff; }\n}\n@layer components {\n  .btn { background: #0f766e; color: #fff; padding: 0.6rem 1rem; border: 0; border-radius: 0.5rem; }\n}\n@layer utilities {\n  .bg-accent { background: #1d4ed8; }\n  .bg-reset { background: revert-layer; }\n}`,
          explanation: {
            ar: "أُلغيت حرب المعرّفات تمامًا، ورجعت `.bg-reset` عبر `revert-layer` إلى لون طبقة `components` (`#0f766e`).",
            en: "Layer precedence eliminates `#id` wars, and `revert-layer` falls cleanly back from `utilities` to `components` (`#0f766e`).",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقع `@layer` فوق `Specificity` في التتالي؛ الطبقة اللاحقة تهزم المحددات الأثقل في الطبقة السابقة.",
      "أعلن ترتيب الطبقات فارغًا في السطر الأول (`@layer reset, base, vendor, components, utilities;`).",
      "القواعد غير المُطبّقة (`Unlayered`) تهزم كل الطبقات في الوضع العادي، بينما `!important` يعكس ترتيب الطبقات.",
      "استخدم `@import url(...) layer(vendor)` لعزل المكتبات الخارجية و`revert-layer` للتراجع للطبقة السابقة.",
    ],
    takeawaysEn: [
      "`@layer` outranks selector specificity: later layers beat heavier selectors in earlier layers.",
      "Always declare the layer order upfront (`@layer reset, base, vendor, components, utilities;`).",
      "Unlayered normal rules beat all layers; `!important` reverses layer priority.",
      "Quarantine third-party CSS with `@import ... layer(vendor)` and roll back with `revert-layer`.",
    ],
    glossary: [
      {
        term: "Cascade Layer (`@layer`)",
        definition: {
          ar: "آلية لتجميع قواعد CSS في طبقات مرتّبة صراحةً تُقيّم في التتالي قبل مقارنة أولوية المحددات.",
          en: "A CSS grouping mechanism with explicit precedence evaluated before selector specificity.",
        },
      },
      {
        term: "revert-layer",
        definition: {
          ar: "كلمة مفتاحية تعيد قيمة الخاصية إلى ما كانت عليه في طبقة التتالي السابقة مباشرة.",
          en: "A CSS-wide keyword rolling a property back to the previous cascade layer.",
        },
      },
    ],
    code: `<style>
  /* السطر الأهم: تحديد ترتيب الطبقات مسبقًا (من الأضعف للأقوى) */
  @layer vendor, components, utilities;

  @layer vendor {
    /* محدد ثقيل جدًا بوزن (1, 2, 0) من مكتبة خارجية */
    #app-shell .card-btn.legacy-btn {
      background: #64748b;
      color: #ffffff;
      border-radius: 0;
    }
  }

  @layer components {
    .card-btn {
      padding: 0.6rem 1.15rem;
      border: none;
      border-radius: 0.5rem;
      background: #0f766e;
      color: #ffffff;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
  }

  @layer utilities {
    /* وزن (0, 1, 0) فقط، ومع ذلك يهزم #app-shell .card-btn.legacy-btn! */
    .bg-primary {
      background: #1d4ed8;
    }
    .use-component-bg {
      background: revert-layer; /* يرجع لطبقة components (#0f766e) */
    }
  }

  .layer-demo { display: flex; flex-wrap: wrap; gap: 0.75rem; font-family: system-ui, sans-serif; }
</style>

<div id="app-shell" class="layer-demo">
  <button type="button" class="card-btn legacy-btn">طبقة components تهزم #id في vendor</button>
  <button type="button" class="card-btn legacy-btn bg-primary">طبقة utilities (.bg-primary) تفوز بوزن 0,1,0</button>
  <button type="button" class="card-btn legacy-btn bg-primary use-component-bg">revert-layer يعود لطبقة components</button>
</div>`,
    quiz: [
      {
        questionAr:
          'في الترتيب `@layer base, components, utilities;`، أي القاعدتين تفوز على العنصر `<button id="save" class="btn bg-blue">`؟',
        questionEn:
          'Given `@layer base, components, utilities;`, which rule wins on `<button id="save" class="btn bg-blue">`?',
        optionsAr: [
          "`@layer components { #save.btn { background: gray; } }` لأنها تحتوي `#id`.",
          "`@layer utilities { .bg-blue { background: blue; } }` لأن طبقة `utilities` أعلى من `components`.",
          "تتوقف النتيجة على ترتيب الفئات داخل سمة `class` في HTML.",
          "تُدمج القيمتان معًا.",
        ],
        optionsEn: [
          "`@layer components { #save.btn { background: gray; } }` because it has an `#id`.",
          "`@layer utilities { .bg-blue { background: blue; } }` because `utilities` outranks `components`.",
          "It depends on class order inside the HTML `class` attribute.",
          "Both colors blend automatically.",
        ],
        answer: 1,
        explanationAr:
          "تُقيّم مرتبة `@layer` قبل `Specificity`؛ لذلك تهزم فئة واحدة في `utilities` أي محدد `#id` في `components`.",
        explanationEn:
          "Layer order is resolved before specificity, so a single class in `utilities` beats an `#id` rule in `components`.",
      },
      {
        questionAr:
          "كيف تتعامل خوارزمية التتالي مع قاعدة CSS عادية مكتوبة **خارج أي `@layer`** مقارنة بقاعدة داخل `@layer utilities`؟",
        questionEn:
          "How does the Cascade rank a normal CSS rule written **outside any `@layer`** compared to a rule inside `@layer utilities`?",
        optionsAr: [
          "تفوز `@layer utilities` دائمًا.",
          "تفوز القاعدة غير المُطبّقة (`Unlayered`) لأن القواعد خارج الطبقات تسبق كل الطبقات المُسمّاة في الوضع العادي.",
          "تُتجاهل القاعدة غير المُطبّقة.",
          "تُضاف تلقائيًا إلى أول طبقة.",
        ],
        optionsEn: [
          "`@layer utilities` always wins.",
          "The unlayered rule wins because normal unlayered declarations outrank all named layers.",
          "Unlayered rules are ignored once `@layer` exists.",
          "It is automatically appended to the first layer.",
        ],
        answer: 1,
        explanationAr:
          "صُممت المواصفة بحيث تتغلب القواعد العادية غير المُطبّقة على جميع الطبقات لتسهيل دمج المكتبات المُطبّقة داخل مشاريع قائمة.",
        explanationEn:
          "By spec, normal unlayered styles outrank all named layers so teams can adopt layered frameworks incrementally.",
      },
      {
        questionAr:
          "ماذا يحدث لترتيب الطبقات `@layer reset, utilities;` عند استخدام `!important` داخل كلتا الطبقتين على الخاصية نفسها؟",
        questionEn:
          "Given `@layer reset, utilities;`, what happens when BOTH layers declare `!important` on the same property?",
        optionsAr: [
          "تفوز `utilities` لأنها الأخيرة.",
          "ينعكس ترتيب الطبقات وتفوز `reset` (الطبقة الأسبق)!",
          "يلغي المتصفح كلا التصريحين.",
          "يفوز المحدد الأطول فقط.",
        ],
        optionsEn: [
          "`utilities` wins because it comes last.",
          "Layer order reverses and `reset` (the earlier layer) wins!",
          "Both declarations cancel out.",
          "Only the longer selector wins.",
        ],
        answer: 1,
        explanationAr:
          "تمامًا مثل الأصول (`User` مقابل `Author`)، يعكس `!important` ترتيب الطبقات لتمكين طبقات الأساس من فرض ثوابت غير قابلة للكسر مثل `[hidden]`.",
        explanationEn:
          "Just like origins, `!important` reverses layer order so foundational layers can enforce unbreakable invariants like `[hidden]`.",
      },
      {
        questionAr:
          "ما الفرق بين `revert` و`revert-layer` داخل طبقة `@layer utilities`؟",
        questionEn:
          "What is the difference between `revert` and `revert-layer` inside `@layer utilities`?",
        optionsAr: [
          "`revert` يتراجع عن جميع طبقات المطوّر إلى أنماط المتصفح، بينما `revert-layer` يتراجع عن طبقة `utilities` فقط إلى الطبقة السابقة لها (مثل `components`).",
          "كلاهما متطابقان تمامًا.",
          "`revert-layer` يحذف الطبقة من ملف CSS.",
          "`revert` يعمل مع الألوان فقط.",
        ],
        optionsEn: [
          "`revert` rolls back all author styles to User-Agent defaults, whereas `revert-layer` rolls back only the current layer to the preceding layer (e.g., `components`).",
          "They are identical aliases.",
          "`revert-layer` deletes the layer from CSSOM.",
          "`revert` only applies to color properties.",
        ],
        answer: 0,
        explanationAr:
          "تتيح `revert-layer` إلغاء أداة في طبقة `utilities` مع الاحتفاظ بتصميم المكوّن في `components`.",
        explanationEn:
          "`revert-layer` undoes an override in the current layer while keeping the underlying component layer intact.",
      },
    ],
  },
  {
    slug: "writing-modes",
    titleAr:
      "اتجاهات الكتابة والخصائص المنطقية (`RTL/LTR`، `Logical Properties`، و`Bidi`)",
    titleEn:
      "Writing modes, Logical Properties, and Bidirectional (`RTL/LTR`) layout",
    summaryAr:
      "بناء واجهات عالمية حقيقية تعمل بأناقة تامة في العربية (`RTL`) والإنجليزية (`LTR`) واللغات العمودية دون تكرار ملفات CSS: الفارق بين سمة HTML `dir` وCSS `writing-mode`، الخريطة الكاملة للخصائص المنطقية، وعزل النصوص المختلطة (`unicode-bidi: isolate` و`<bdi>`).",
    summaryEn:
      "Build truly international UIs that adapt natively to Arabic (`RTL`), English (`LTR`), and vertical scripts without duplicate stylesheets: HTML `dir` vs. CSS `writing-mode`, the full physical-to-logical property map, and bidirectional text isolation (`unicode-bidi: isolate` & `<bdi>`).",
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_different_text_directions",
    prerequisitesAr: [
      "فهم نموذج الصندوق والحدود والتموضع (`margin`, `padding`, `border`, `top/left`).",
    ],
    prerequisitesEn: [
      "Understanding of the Box Model, borders, and positioning (`margin`, `padding`, `border`, `top/left`).",
    ],
    objectivesAr: [
      "التمييز بين محوري **`Inline` (اتجاه تدفق الكلمات)** و**`Block` (اتجاه تراكم الفقرات)** في مختلف أوضاع الكتابة.",
      "تحويل جميع الخصائص الفيزيائية (`left/right/top/bottom`, `width/height`, `border-top-left-radius`) إلى مكافئاتها المنطقية.",
      'احترام قاعدة W3C i18n بضبط اتجاه اللغة في HTML (`<html lang="ar" dir="rtl">`) لا عبر CSS `direction`.',
      "منع تشوّه الأرقام وعلامات الترقيم والروابط والشفرات الإنجليزية داخل الجمل العربية باستخدام `unicode-bidi: isolate` و`<bdi>`.",
    ],
    objectivesEn: [
      "Distinguish the **`Inline` axis (text flow)** from the **`Block` axis (paragraph stacking)** across writing modes.",
      "Translate physical CSS properties (`left/right/top/bottom`, `width/height`, corner radii) into logical equivalents.",
      'Follow W3C i18n guidance by declaring document direction in HTML (`dir="rtl"`) rather than CSS `direction`.',
      "Prevent scrambled punctuation, phone numbers, URLs, and LTR code inside Arabic prose via `unicode-bidi: isolate` and `<bdi>`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "محور `Inline` ومحور `Block` ولماذا يجب ترك `dir` في HTML",
          en: "The `Inline` and `Block` axes, and why `dir` belongs in HTML",
        },
        paragraphs: {
          ar: [
            "في بدايات الويب صُممت CSS بافتراض ثقافي ضيّق: النص يتدفق دائمًا من اليسار إلى اليمين (`LTR`) ومن الأعلى إلى الأسفل! لذا كانت الخصائص فيزيائية ثابتة (`margin-left`, `border-right`, `text-align: left`)؛ فكل موقع عربي كان يضطر لصيانة ملف ثانٍ `rtl.css` يقلب كل قاعدة يدويًا ويكثر فيه التناقض والأخطاء. جاءت مواصفة **الخصائص المنطقية (`CSS Logical Properties and Values`)** لتستبدل الاتجاهات الفيزيائية بمحورين نسبيين: محور **`Inline`** (اتجاه سريان الحروف داخل السطر: من اليمين لليسار في العربية، ومن اليسار لليمين في الإنجليزية، ومن الأعلى للأسفل في اليابانية العمودية `writing-mode: vertical-rl`)، ومحور **`Block`** (اتجاه تعاقب الفقرات والكتل المتعامد مع `Inline`).",
            'قاعدة عالمية من W3C Internationalization: **اتجاه اللغة جزء من دلالة المحتوى وليس زينة بصرية**؛ لذلك اضبطه دائمًا في HTML عبر `<html lang="ar" dir="rtl">` أو `<input dir="auto">`، وتجنّب استخدام خاصية CSS `direction: rtl` للمحتوى النصي (لأنها تضيع عند نسخ النص أو قراءته في قارئات الخلاصات وSEO!). أما خاصية `writing-mode: vertical-rl` فتُستخدم في CSS لأغراض تخطيطية أو للغات شرق آسيا العمودية أو لتدوير تسميات جانبية أنيقة.',
          ],
          en: [
            "Early CSS assumed Western LTR horizontal text, baking `left`/`right`/`top`/`bottom` into every property and forcing Arabic/Hebrew teams to maintain brittle duplicate `rtl.css` overrides. **CSS Logical Properties** replace physical sides with two flow-relative axes: the **`Inline` axis** (direction words flow—right-to-left in Arabic, left-to-right in English, top-to-bottom in `writing-mode: vertical-rl`) and the perpendicular **`Block` axis** (direction paragraphs stack).",
            'Follow W3C Internationalization best practice: **text direction is semantic content, not mere styling**. Always declare it in HTML (`<html lang="ar" dir="rtl">`, `<p dir="auto">`) instead of CSS `direction: rtl`, so screen readers, copy/paste, and non-CSS consumers preserve reading order.',
          ],
        },
        table: {
          title: {
            ar: "المرجع السريع للتحويل من الخصائص الفيزيائية إلى المنطقية",
            en: "Quick reference: Physical to Logical CSS properties",
          },
          headers: {
            ar: [
              "الخاصية الفيزيائية القديمة",
              "البديل المنطقي الحديث (RTL & LTR)",
              "المعنى الدلالي",
            ],
            en: [
              "Legacy physical property",
              "Modern logical equivalent",
              "Semantic meaning",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`width` / `height`",
                "`inline-size` / `block-size`",
                "امتداد محور السطر / محور الكتلة.",
              ],
              cellsEn: [
                "`width` / `height`",
                "`inline-size` / `block-size`",
                "Inline span / Block span.",
              ],
            },
            {
              cellsAr: [
                "`margin-left` / `margin-right`",
                "`margin-inline-start` / `margin-inline-end`",
                "هامش بداية السطر / نهاية السطر.",
              ],
              cellsEn: [
                "`margin-left` / `margin-right`",
                "`margin-inline-start` / `margin-inline-end`",
                "Start / end margin along text flow.",
              ],
            },
            {
              cellsAr: [
                "`padding-left` + `padding-right`",
                "`padding-inline` (و`padding-block` للعمودي)",
                "اختصار نظيف لحشوة المحور كاملًا.",
              ],
              cellsEn: [
                "`padding-left` + `padding-right`",
                "`padding-inline` (and `padding-block`)",
                "Shorthand for both edges of an axis.",
              ],
            },
            {
              cellsAr: [
                "`border-left` / `border-bottom`",
                "`border-inline-start` / `border-block-end`",
                "حد بداية السطر / نهاية الكتلة.",
              ],
              cellsEn: [
                "`border-left` / `border-bottom`",
                "`border-inline-start` / `border-block-end`",
                "Start inline / end block border.",
              ],
            },
            {
              cellsAr: [
                "`top` / `right` / `left`",
                "`inset-block-start` / `inset-inline-end` / `inset-inline-start`",
                "إزاحات التموضع المنطقية (`absolute`/`sticky`).",
              ],
              cellsEn: [
                "`top` / `right` / `left`",
                "`inset-block-start` / `inset-inline-end` / `inset-inline-start`",
                "Logical offsets for `absolute`/`sticky`.",
              ],
            },
            {
              cellsAr: [
                "`border-top-left-radius`",
                "`border-start-start-radius`",
                "نصف قطر زاوية بداية الكتلة وبداية السطر.",
              ],
              cellsEn: [
                "`border-top-left-radius`",
                "`border-start-start-radius`",
                "Block-start, inline-start corner radius.",
              ],
            },
            {
              cellsAr: [
                "`text-align: left` / `right`",
                "`text-align: start` / `end`",
                "محاذاة مع بداية أو نهاية القراءة.",
              ],
              cellsEn: [
                "`text-align: left` / `right`",
                "`text-align: start` / `end`",
                "Align to reading start or end.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إدارة النصوص ثنائية الاتجاه (`BiDi`): منع تشوّه الشفرة والهواتف والرموز داخل العربية",
          en: "Bidirectional text (`BiDi`): isolating code, phone numbers, and URLs in Arabic prose",
        },
        paragraphs: {
          ar: [
            "يواجه كل مطوّر عربي ظاهرة مزعجة: تكتب جملة عربية تحتوي على رقم هاتف `+967 771 234 567` أو اسم متغير `margin-inline-start: 1rem;` أو اسم مستخدم إنجليزي متبوعًا بنقطتين `:`، فتجد علامة `+` أو الفاصلة المنقوطة `;` قد قفزت إلى الجهة المعاكسة من السطر! يحدث ذلك بسبب **خوارزمية Unicode Bidirectional (`UBA`)** التي تعامل علامات الترقيم كمحارف محايدة ترث اتجاه النص المحيط.",
            "الحل القياسي الحاسم هو **عزل الاتجاه (`Directional Isolation`)**: في HTML استخدم الوسم الدلالي **`<bdi>`** حول أسماء المستخدمين والبيانات الديناميكية مجهولة اللغة، وفي CSS طبّق **`direction: ltr; unicode-bidi: isolate;`** على عناصر `<code>` وروابط URL وأرقام الهواتف! كما انتبه إلى أن الأيقونات **ذات الدلالة الاتجاهية** (مثل سهم «التالي» أو أيقونة «تسجيل الخروج») يجب قلبها في RTL عبر `:dir(rtl) .icon-directional { scale: -1 1; }`، بينما الأيقونات غير الاتجاهية (مثل علامة الصح ✓ أو الساعة أو البحث) لا تُقلب أبدًا!",
          ],
          en: [
            "Mixing LTR snippets (`+967 771 234 567`, `margin-inline-start: 1rem;`, URLs) inside RTL Arabic sentences often flips leading `+` signs or trailing semicolons to the wrong side due to the **Unicode Bidirectional Algorithm (`UBA`)** treating punctuation as directionally neutral.",
            "The standard fix is **directional isolation**: wrap dynamic unknown-language strings (like usernames) in HTML's **`<bdi>`**, and style inline `<code>`, URLs, and phone numbers with **`direction: ltr; unicode-bidi: isolate;`**. For icons, mirror directional arrows in RTL via `:dir(rtl) .icon-directional { scale: -1 1; }`, but never mirror non-directional icons like checkmarks, clocks, or magnifying glasses!",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* عزل الشيفرة البرمجية والأرقام اللاتينية داخل فقرات عربية RTL */
code, .phone-number, .url-text {
  direction: ltr;
  unicode-bidi: isolate;
}

/* بطاقة واحدة تعمل في RTL وLTR بدون سطر CSS مكرر! */
.alert-card {
  padding-block: 1rem;
  padding-inline: 1.25rem;
  border: 1px solid #cbd5e1;
  border-inline-start: 4px solid #1d4ed8;
  border-start-end-radius: 0.75rem;
  border-end-end-radius: 0.75rem;
  text-align: start;
}

/* قلب الأيقونات الاتجاهية تلقائيًا عند RTL باستخدام :dir(rtl) */
:dir(rtl) .icon-arrow {
  scale: -1 1;
}`,
          expectedOutput: "الشيفرة ورقم الهاتف يظهران LTR معزولين داخل النص العربي\nبطاقة تنبيه بحد بداية 4px يتبدل جهته مع الاتجاه تلقائيًا\nأيقونة السهم تنعكس أفقيًا في RTL",
          explanation: {
            ar: 'الفئة الزائفة `:dir(rtl)` تقرأ الاتجاه الحقيقي المحسوب للعنصر (حتى لو ورثه من `<html>` أو حُسب بـ`dir="auto"`)؛ وهو أدق بكثير من `[dir="rtl"]` الذي يطابق السمة المباشرة فقط.',
            en: '`:dir(rtl)` matches the element\'s resolved directionality (including inherited or `dir="auto"` values), making it far more reliable than `[dir="rtl"]`.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الخلط بين الاختصارات الفيزيائية (`margin: 0 0 0 1rem`) والخصائص المنطقية",
          en: "Mixing physical 4-value shorthands (`margin: 0 0 0 1rem`) with logical layouts",
        },
        body: {
          ar: "انتبه! الاختصار رباعي القيم `margin: 1rem 2rem 1rem 0;` لا يزال **فيزيائيًا** (أعلى، يمين، أسفل، يسار) ولا ينقلب في RTL! استبدله بـ`margin-block: 1rem; margin-inline: 0 2rem;` (بداية ثم نهاية).",
          en: "Remember: 4-value `margin: 1rem 2rem 1rem 0;` is still **physical** (top, right, bottom, left) and does NOT mirror in RTL! Write `margin-block: 1rem; margin-inline: 0 2rem;` instead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: تحويل بطاقة إشعار فيزيائية إلى بطاقة عالمية RTL/LTR",
          en: "Hands-on exercise: refactor a physical notification card into a bilingual RTL/LTR component",
        },
        prompt: {
          ar: 'لديك بطاقة إشعار تحتوي شارة علوية متموضعة (`position: absolute`) وحدًا جانبيًا بارزًا ورقمًا هاتفيًا داخل نص عربي. استخدم الخصائص المنطقية (`inset-block-start`, `inset-inline-end`, `border-inline-start`, `padding-inline`) و`unicode-bidi: isolate` واختبر النسختين `dir="rtl"` و`dir="ltr"` جنبًا إلى جنب في المحرر.',
          en: 'Refactor a notification card with an absolute corner badge, accent side border, and embedded phone/code snippet using logical properties (`inset-*`, `border-inline-start`, `padding-inline`) and `unicode-bidi: isolate`, verifying both `dir="rtl"` and `dir="ltr"` side by side.',
        },
        requirements: {
          ar: [
            "استبدال `right`/`top` بـ`inset-inline-end` و`inset-block-start`.",
            "استبدال `border-left` بـ`border-inline-start`.",
            "عزل رقم الهاتف أو الكود الإنجليزي بـ`direction: ltr; unicode-bidi: isolate;`.",
          ],
          en: [
            "Replace `right`/`top` with `inset-inline-end` and `inset-block-start`.",
            "Replace `border-left` with `border-inline-start`.",
            "Isolate embedded LTR code/phone strings with `direction: ltr; unicode-bidi: isolate;`.",
          ],
        },
        hint: {
          ar: 'ضع نسخة واحدة من CSS وطبّقها على حاويتين: الأولى `<section dir="rtl">` والثانية `<section dir="ltr">` لتشاهد الانعكاس المثالي فورًا.',
          en: 'Write one CSS ruleset and apply it to both `<section dir="rtl">` and `<section dir="ltr">` to verify seamless automatic mirroring.',
        },
        solution: {
          language: "CSS",
          code: `.notice-card {\n  position: relative;\n  padding-block: 1rem;\n  padding-inline: 1.25rem 4.5rem;\n  border: 1px solid #cbd5e1;\n  border-inline-start: 4px solid #1d4ed8;\n  border-radius: 0.75rem;\n  text-align: start;\n}\n.notice-badge {\n  position: absolute;\n  inset-block-start: 0.75rem;\n  inset-inline-end: 0.75rem;\n}\n.ltr-token {\n  direction: ltr;\n  unicode-bidi: isolate;\n}`,
          explanation: {
            ar: "انقلبت الحشوة `padding-inline` والحد البارز وموضع الشارة تلقائيًا بين العربية والإنجليزية بملف CSS واحد فقط.",
            en: "`padding-inline`, the accent border, and badge placement all mirror automatically across Arabic and English from a single CSS ruleset.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استبدل `left`/`right`/`top`/`bottom` و`width`/`height` بالخصائص المنطقية (`inline-start/end`, `block-start/end`, `inline-size/block-size`).",
      'اضبط اتجاه المستند في HTML (`dir="rtl"` أو `dir="auto"`) لا عبر CSS `direction`.',
      "اعزل الأكواد والأرقام داخل النصوص العربية بـ`direction: ltr; unicode-bidi: isolate;` أو `<bdi>`.",
      "استخدم `:dir(rtl)` لقلب الأيقونات الاتجاهية فقط دون لمس الأيقونات المحايدة.",
    ],
    takeawaysEn: [
      "Replace physical edges with logical properties (`inline-start/end`, `block-start/end`, `inline-size/block-size`).",
      'Declare language direction in HTML (`dir="rtl"` / `dir="auto"`), not CSS `direction`.',
      "Isolate LTR code/numbers in RTL text via `direction: ltr; unicode-bidi: isolate;` or `<bdi>`.",
      "Use `:dir(rtl)` to mirror only directional icons, never neutral symbols.",
    ],
    glossary: [
      {
        term: "Logical Properties",
        definition: {
          ar: "خصائص CSS تتبع محوري `Inline` و`Block` بدل الاتجاهات الفيزيائية الثابتة، فتدعم RTL وLTR والكتابة العمودية تلقائيًا.",
          en: "Flow-relative CSS properties mapped to `inline` and `block` axes instead of fixed physical edges.",
        },
      },
      {
        term: "unicode-bidi: isolate",
        definition: {
          ar: "خاصية تعزل اتجاه نص مضمّن عن النص المحيط به حتى لا تنقلب علامات الترقيم أو الأرقام.",
          en: "Isolates an inline run's directionality from surrounding text so punctuation and numbers don't scramble.",
        },
      },
    ],
    code: `<style>
  .bidi-lab {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 1rem;
    font-family: system-ui, sans-serif;
  }
  /* قاعدة CSS واحدة فقط تخدم RTL وLTR معًا دون أي تكرار! */
  .intl-card {
    position: relative;
    padding-block: 1rem;
    padding-inline: 1.15rem 4.75rem;
    border: 1px solid #cbd5e1;
    border-inline-start: 5px solid #1d4ed8;
    border-radius: 0.75rem;
    background: #ffffff;
    text-align: start;
  }
  .intl-badge {
    position: absolute;
    inset-block-start: 0.75rem;
    inset-inline-end: 0.75rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    background: #dbeafe;
    color: #1e40af;
    font-size: 0.75rem;
    font-weight: 700;
  }
  .isolated-code {
    direction: ltr;
    unicode-bidi: isolate;
    display: inline-block;
    padding: 0.1rem 0.35rem;
    border-radius: 0.3rem;
    background: #f1f5f9;
    font-family: monospace;
    font-size: 0.85em;
  }
  .cta-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    margin-block-start: 0.6rem;
    color: #1d4ed8;
    font-weight: 600;
    text-decoration: none;
  }
  :dir(rtl) .dir-arrow {
    display: inline-block;
    scale: -1 1;
  }
</style>

<div class="bidi-lab">
  <section class="intl-card" dir="rtl" lang="ar">
    <span class="intl-badge">RTL</span>
    <h3 style="margin:0 0 0.4rem;">الواجهة العربية</h3>
    <p style="margin:0; font-size:0.9rem;">الخاصية <code class="isolated-code">inset-inline-end: 0.75rem;</code> تعزل الترقيم وتضع الشارة تلقائيًا في اليسار.</p>
    <a class="cta-link" href="#demo">تابع الدرس <span class="dir-arrow" aria-hidden="true">→</span></a>
  </section>

  <section class="intl-card" dir="ltr" lang="en">
    <span class="intl-badge">LTR</span>
    <h3 style="margin:0 0 0.4rem;">English Interface</h3>
    <p style="margin:0; font-size:0.9rem;">The exact same CSS puts <code class="isolated-code">border-inline-start</code> on the left and the badge on the right.</p>
    <a class="cta-link" href="#demo">Continue lesson <span class="dir-arrow" aria-hidden="true">→</span></a>
  </section>
</div>`,
    quiz: [
      {
        questionAr:
          'في مستند عربي يحمل `<html lang="ar" dir="rtl">`، إلى أي جهة فيزيائية تشير الخاصيتان `margin-inline-start` و`inset-inline-end` على الترتيب؟',
        questionEn:
          'In an Arabic document with `<html lang="ar" dir="rtl">`, which physical edges do `margin-inline-start` and `inset-inline-end` map to respectively?',
        optionsAr: [
          "اليسار ثم اليمين.",
          "اليمين ثم اليسار.",
          "الأعلى ثم الأسفل.",
          "اليمين في كلتا الخاصيتين.",
        ],
        optionsEn: [
          "Left, then right.",
          "Right, then left.",
          "Top, then bottom.",
          "Right for both.",
        ],
        answer: 1,
        explanationAr:
          "في العربية `RTL` يبدأ السطر من اليمين (`inline-start` = يمين) وينتهي في اليسار (`inline-end` = يسار).",
        explanationEn:
          "In RTL horizontal text, the inline axis starts on the right (`inline-start`) and ends on the left (`inline-end`).",
      },
      {
        questionAr:
          'لماذا لا ينقلب الاختصار `padding: 1rem 0 1rem 2rem;` تلقائيًا عند التبديل إلى `dir="rtl"`؟',
        questionEn:
          'Why does the 4-value shorthand `padding: 1rem 0 1rem 2rem;` NOT mirror automatically in `dir="rtl"`?',
        optionsAr: [
          "لأن القيم الأربع في `padding` و`margin` تُفسّر فيزيائيًا دائمًا (أعلى، يمين، أسفل، يسار) ويجب استخدام `padding-block` و`padding-inline` بدلًا منها.",
          "لأن المتصفح يتجاهل `padding` في RTL.",
          "لأن القيمة `0` تعطل الانعكاس.",
          "لأن `rem` وحدة فيزيائية.",
        ],
        optionsEn: [
          "Because 4-value `padding`/`margin` shorthands are always physical (top, right, bottom, left); use `padding-block` and `padding-inline` for logical mirroring.",
          "Browsers ignore `padding` in RTL.",
          "A `0` value disables mirroring.",
          "`rem` is a physical unit.",
        ],
        answer: 0,
        explanationAr:
          "تُعرّف المواصفة الاختصار الرباعي بترتيب فيزيائي ثابت؛ للحصول على حشوة منطقية متكيفة اكتب `padding-inline: 2rem 0;`.",
        explanationEn:
          "Four-value `margin`/`padding` shorthands map physically; use `padding-inline: 2rem 0;` (start, end) for automatic mirroring.",
      },
      {
        questionAr:
          "ما أفضل حل لمنع قفز علامة `+` أو الفاصلة المنقوطة `;` في كود إنجليزي أو رقم هاتف مكتوب داخل فقرة عربية؟",
        questionEn:
          "What is the standard fix to stop `+` signs or trailing semicolons from jumping to the wrong side when embedding LTR code/phone numbers in Arabic prose?",
        optionsAr: [
          "إضافة مسافات إضافية حول الرمز.",
          "تطبيق `direction: ltr; unicode-bidi: isolate;` (أو استخدام `<bdi>` في HTML).",
          "تغيير `text-align` إلى `center`.",
          "استخدام `float: left`.",
        ],
        optionsEn: [
          "Add extra spaces around punctuation.",
          "Apply `direction: ltr; unicode-bidi: isolate;` (or wrap unknown text in `<bdi>`).",
          "Set `text-align: center`.",
          "Apply `float: left`.",
        ],
        answer: 1,
        explanationAr:
          "العزل الاتجاهي `unicode-bidi: isolate` يمنع تداخل خوارزمية BiDi بين اتجاه الكود الداخلي واتجاه الفقرة المحيطة.",
        explanationEn:
          "`unicode-bidi: isolate` isolates the embedded run from surrounding RTL text so neutral punctuation stays anchored properly.",
      },
      {
        questionAr:
          "أين يجب تحديد اتجاه الكتابة للغة الصفحة وفق توصيات W3C Internationalization؟",
        questionEn:
          "Where should document language direction be declared according to W3C Internationalization standards?",
        optionsAr: [
          "في ملف CSS فقط عبر `body { direction: rtl; }`.",
          'في HTML عبر سمة `dir="rtl"` أو `dir="ltr"` (أو `dir="auto"` للمدخلات) لأن الاتجاه جزء من دلالة المستند.',
          "في ملف `robots.txt`.",
          "داخل JavaScript بعد تحميل الصفحة فقط.",
        ],
        optionsEn: [
          "Only in CSS via `body { direction: rtl; }`.",
          'In HTML via `dir="rtl"`/`dir="ltr"` (or `dir="auto"` for user input) because direction is semantic content.',
          "In `robots.txt`.",
          "Only via JavaScript after load.",
        ],
        answer: 1,
        explanationAr:
          "تضمن سمة `dir` في HTML صحة الاتجاه حتى دون CSS وتُقرأ مباشرة بواسطة محركات البحث وقارئات الشاشة و`:dir(rtl)`.",
        explanationEn:
          "HTML `dir` conveys semantic direction to assistive tech, search engines, copy/paste, and CSS's `:dir()` pseudo-class.",
      },
    ],
  },
  {
    slug: "organizing-css",
    titleAr:
      "تنظيم وهندسة CSS للمشاريع الكبيرة (ITCSS، BEM، Design Tokens، و`@scope`)",
    titleEn: "Organizing CSS at scale: ITCSS, BEM, Design Tokens, and `@scope`",
    summaryAr:
      "كيف تصمّم معمارية CSS قابلة للنمو لسنوات وفِرق متعددة دون تآكل أو تسرّب أنماط: مثلث ITCSS المقلوب، منهجية التسمية BEM، طبقات الرموز التصميمية الثلاث (Primitive → Semantic → Component Tokens)، والمقارنة الهندسية بين CSS Modules وTailwind و`@scope` الأصلي.",
    summaryEn:
      "Architect scalable, maintainable CSS for multi-developer codebases: the ITCSS inverted triangle, BEM naming discipline, 3-tier Design Tokens (Primitive → Semantic → Component), and trade-offs across CSS Modules, Utility-First (Tailwind), and native `@scope`.",
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing",
    prerequisitesAr: ["فهم التتالي والأولوية وطبقات `@layer`."],
    prerequisitesEn: [
      "Understanding of the Cascade, Specificity, and `@layer`.",
    ],
    objectivesAr: [
      "تقسيم ملفات CSS وفق معمارية **ITCSS** المتدرجة في العمومية والأولوية (من Tokens وReset إلى Components وUtilities).",
      "كتابة أسماء فئات نظيفة ذات أولوية مسطّحة `(0, 1, 0)` وفق منهجية **BEM** (`block__element--modifier`).",
      "بناء نظام **Design Tokens** ثلاثي المستويات (`Primitive` ← `Semantic` ← `Component`) يسهّل تبديل السمات والوضع الداكن.",
      "اختيار إستراتيجية عزل الأنماط المناسبة للمشروع (CSS Modules، Utility-First مثل Tailwind، أو `@scope` الأصلي في CSS).",
    ],
    objectivesEn: [
      "Structure stylesheets with **ITCSS** from low-specificity globals to high-precision utilities.",
      "Write flat `(0, 1, 0)` component selectors using **BEM** (`block__element--modifier`).",
      "Design a 3-tier **Design Token** hierarchy (`Primitive` → `Semantic` → `Component`) for effortless theming.",
      "Evaluate scoping strategies: CSS Modules, Utility-First (Tailwind), and native CSS `@scope`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "معمارية ITCSS ونظام الرموز التصميمية ثلاثي الطبقات (`3-Tier Design Tokens`)",
          en: "ITCSS architecture and 3-tier Design Tokens",
        },
        paragraphs: {
          ar: [
            "في المشاريع الصغيرة تبدو أي ورقة أنماط سهلة؛ لكن حين تتجاوز الشيفرة 50 مكوّنًا و5 مطوّرين تظهر ظاهرة **«CSS Append-Only»**: يخشى الجميع تعديل قاعدة قديمة لئلا تنكسر صفحة أخرى، فيضيفون قواعد جديدة في نهاية الملف فتتضخم الأولوية! تعالج معمارية **ITCSS (Inverted Triangle CSS)** هذه المشكلة بترتيب الملفات داخل طبقات `@layer` من الأعم والأقل أولوية إلى الأخص: (1) **Tokens** (متغيرات الألوان والمباعدات)، (2) **Reset/Base** (إعادة ضبط العناصر المجردة مثل `body`, `a`, `img`)، (3) **Layout Primitives** (أنماط تخطيط متكررة مثل `.stack`, `.cluster`, `.container`)، (4) **Components** (بطاقات، أزرار، أشرطة تنقل)، (5) **Utilities** (أدوات أحادية الغرض مثل `.sr-only`).",
            "ولجعل التصميم قابلًا لتغيير الهوية أو الوضع الداكن بتعديل بضعة أسطر فقط، قسّم متغيراتك إلى **ثلاث طبقات من الـTokens**: الطبقة الأولى **الأولية (`Primitive Tokens`)** تخزّن القيم الخام مثل `--blue-600: #2563eb` (لا تُستخدم مباشرة داخل المكوّنات!)؛ الطبقة الثانية **الدلالية (`Semantic Tokens`)** تصف الدور مثل `--color-action-primary: var(--blue-600)` و`--color-surface: #ffffff` (وهي الطبقة التي تتبدل في الوضع الداكن!)؛ والطبقة الثالثة **المكوّنية (`Component Tokens`)** مثل `--btn-bg: var(--color-action-primary)` لتخصيص مكوّن بعينه دون كسر بقية النظام.",
          ],
          en: [
            "In growing apps, disorganized CSS decays into **append-only stylesheets** where engineers fear editing old selectors and pile overrides at the bottom. **ITCSS (Inverted Triangle CSS)**—paired cleanly with `@layer`—orders styles from broad, low-specificity foundations to narrow utilities: (1) **Tokens**, (2) **Reset & Base Elements**, (3) **Layout Primitives** (`.stack`, `.container`), (4) **Components**, and (5) **Utilities** (`.sr-only`).",
            "To support themes and dark mode cleanly, organize **Design Tokens into 3 tiers**: **Primitive** raw values (`--blue-600: #2563eb`—never referenced directly in components), **Semantic** intent tokens (`--color-action: var(--blue-600)`, `--color-surface`—reassigned in dark themes), and **Component** tokens (`--card-bg: var(--color-surface)`) for targeted overrides.",
          ],
        },
      },
      {
        title: {
          ar: "BEM وعزل الأنماط الحديث (`CSS Modules`، `Tailwind`، و`@scope` الأصلي)",
          en: "BEM and modern style scoping (`CSS Modules`, `Tailwind`, and native `@scope`)",
        },
        paragraphs: {
          ar: [
            "ترتكز منهجية **BEM (Block, Element, Modifier)** على قاعدة ذهبية: **أولوية مسطّحة `(0, 1, 0)` لكل جزء من المكوّن** بلا تداخل محددات (`nav ul li a`). يمثّل **Block** المكوّن المستقل (`.course-card`)، و**Element** جزءًا داخليًا مسبوقًا بشرطتين سفليتين (`.course-card__title`)، و**Modifier** حالة أو نسخة مسبوقة بشرطتين (`.course-card--featured`). لاحِظ خطأً شائعًا: لا تعكس شجرة DOM العميقة في الاسم (اكتب `.card__price` وليس `.card__body__footer__price`!).",
            "وفي مشاريع React/Next.js الحديثة تتكامل ثلاث إستراتيجيات رائدة: **CSS Modules** (تولّد أسماء فئات فريدة تلقائيًا وقت البناء)، و**Utility-First مثل Tailwind CSS** (المستخدم هنا في Sanad Academy لتسريع البناء وتقليص حجم CSS النهائي مع توحيد الـTokens)، والقاعدة الأصلية الحديثة **`@scope (.card) to (.card-slot)`** في CSS التي تحدّ نطاق القواعد بحد علوي (`Root`) وحد سفلي («ثقب الدونات» `Donut Scope`) يمنع تسرّب تنسيق البطاقة الخارجية إلى مكوّن متداخل بداخلها!",
          ],
          en: [
            "**BEM (Block, Element, Modifier)** enforces flat `(0, 1, 0)` specificity with zero descendant chains: **Block** (`.course-card`), **Element** (`.course-card__title`), and **Modifier** (`.course-card--featured`). Never mirror deep DOM nesting in BEM names—write `.card__price`, not `.card__body__footer__price`.",
            "Modern teams combine or pick among three scoping approaches: **CSS Modules** (build-time unique class hashes), **Utility-First (`Tailwind CSS`)** (used here in Sanad Academy for rapid, token-consistent styling and minimal bundle sizes), and native CSS **`@scope (.card) to (.nested-slot)`**, which introduces *donut scoping* so outer component styles never bleed into nested child widgets.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة إستراتيجيات تنظيم وعزل CSS في المشاريع الحديثة",
            en: "Comparison of modern CSS organization & scoping strategies",
          },
          headers: {
            ar: ["المنهجية", "آلية منع التعارض", "أبرز ميزة", "التحدي الأساسي"],
            en: [
              "Approach",
              "Collision prevention",
              "Key strength",
              "Main trade-off",
            ],
          },
          rows: [
            {
              cellsAr: [
                "BEM + `@layer`",
                "اتفاقية تسمية وأولوية مسطّحة",
                "لا تحتاج أدوات بناء؛ واضحة الدلالة.",
                "انضباط يدوي في أسماء الفئات.",
              ],
              cellsEn: [
                "BEM + `@layer`",
                "Naming convention + flat specificity",
                "Zero build tooling; self-documenting.",
                "Requires manual naming discipline.",
              ],
            },
            {
              cellsAr: [
                "CSS Modules",
                "تجزئة تلقائية للأسماء وقت البناء",
                "عزل محلي كامل لكل مكوّن.",
                "مشاركة القواعد بين الملفات تتطلب `Tokens`.",
              ],
              cellsEn: [
                "CSS Modules",
                "Build-time hashed class names",
                "True component-level encapsulation.",
                "Cross-component styling relies on tokens.",
              ],
            },
            {
              cellsAr: [
                "Tailwind (Utility-First)",
                "أدوات أحادية الغرض داخل `@layer utilities`",
                "سرعة تطوير فائقة وحجم CSS صغير جدًا.",
                "يحتاج ضبط Tokens ومكوّنات منظمة لتجنب التكرار.",
              ],
              cellsEn: [
                "Tailwind (Utility-First)",
                "Single-purpose classes in `@layer utilities`",
                "Rapid iteration and tiny production CSS.",
                "Needs well-structured components & tokens to stay clean.",
              ],
            },
            {
              cellsAr: [
                "`@scope` الأصلي",
                "نطاق جذري وحد سفلي (`Donut Scope`)",
                "عزل أصلي في المتصفح + أولوية قرب (`Proximity`).",
                "يُراعى دعمه التدريجي للمتصفحات الأقدم.",
              ],
              cellsEn: [
                "Native `@scope`",
                "Root + lower-bound donut scoping",
                "Browser-native isolation + proximity precedence.",
                "Check progressive fallback for older browsers.",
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
          ar: "ربط المكوّنات بالـPrimitive Tokens مباشرة (`var(--gray-100)`)",
          en: "Referencing Primitive Tokens (`var(--gray-100)`) directly inside components",
        },
        body: {
          ar: "عند تفعيل الوضع الداكن ستضطر لتعديل كل مكوّن على حدة. اربط المكوّنات دائمًا بـ**Semantic Tokens** مثل `var(--surface-muted)` و`var(--text-primary)` ليتبدل التطبيق كاملًا من مكان واحد.",
          en: "Hardcoding `var(--gray-100)` breaks dark mode. Bind components to **Semantic Tokens** (`var(--surface-muted)`, `var(--text-primary)`) so themes swap from one place.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: هيكلة بطاقة مسار باستخدام 3-Tier Tokens وBEM و`@layer`",
          en: "Hands-on exercise: architect a course card with 3-Tier Tokens, BEM, and `@layer`",
        },
        prompt: {
          ar: "أعد تنظيم بطاقة مسار في المحرر بـ3 طبقات Tokens (`--blue-600` ← `--color-accent` ← `--card-accent`) وبمحددات BEM مسطّحة (`.course-card`, `.course-card__title`, `.course-card--featured`) داخل `@layer tokens, components, utilities;`.",
          en: "Structure a course card with 3-tier tokens (`--blue-600` → `--color-accent` → `--card-accent`) and flat BEM selectors inside `@layer tokens, components, utilities;`.",
        },
        requirements: {
          ar: [
            "فصل Primitive Tokens عن Semantic Tokens.",
            "بقاء أولوية جميع محددات BEM مسطحة عند `(0, 1, 0)`.",
            "استخدام Modifier `.course-card--featured` يغيّر `--card-accent` فقط دون تكرار قواعد الحدود.",
          ],
          en: [
            "Separate Primitive from Semantic tokens.",
            "Keep every BEM selector at flat `(0, 1, 0)` specificity.",
            "Have `.course-card--featured` override only `--card-accent` rather than duplicating border declarations.",
          ],
        },
        hint: {
          ar: "ضع `border-inline-start: 4px solid var(--card-accent, var(--color-border));` في `.course-card` ثم بدّل `--card-accent` وحده داخل `.course-card--featured`!",
          en: "Declare `border-inline-start: 4px solid var(--card-accent, var(--color-border));` on `.course-card` and override only `--card-accent` in `.course-card--featured`.",
        },
        solution: {
          language: "CSS",
          code: `@layer tokens, components, utilities;\n@layer tokens {\n  :root {\n    --blue-700: #1d4ed8;\n    --slate-200: #e2e8f0;\n    --color-accent: var(--blue-700);\n    --color-border: var(--slate-200);\n  }\n}\n@layer components {\n  .course-card {\n    padding: 1rem;\n    border: 1px solid var(--color-border);\n    border-inline-start: 4px solid var(--card-accent, var(--color-border));\n    border-radius: 0.75rem;\n  }\n  .course-card--featured {\n    --card-accent: var(--color-accent);\n  }\n}`,
          explanation: {
            ar: "المعدّل `.course-card--featured` لا يكرر أي قاعدة تخطيط؛ يغيّر قيمة توكن المكوّن فقط فينعكس التصميم بأناقة.",
            en: "`.course-card--featured` updates a single component token instead of duplicating border declarations.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اجمع بين ITCSS و`@layer` لضمان نمو CSS بانتظام دون تصاعد الأولوية.",
      "افصل الرموز التصميمية إلى 3 طبقات: Primitive (خام) ← Semantic (دلالي للسمات) ← Component (مكوّني).",
      "حافظ في BEM على أولوية مسطّحة `(0, 1, 0)` وتجنب عكس عمق DOM في أسماء الفئات.",
      "اختَر بين CSS Modules وTailwind و`@scope` حسب طبيعة المشروع مع توحيد طبقة الـTokens.",
    ],
    takeawaysEn: [
      "Pair ITCSS with `@layer` so stylesheets scale without specificity creep.",
      "Structure tokens in 3 tiers: Primitive → Semantic → Component.",
      "Keep BEM selectors flat at `(0, 1, 0)` and never encode deep DOM hierarchies into class names.",
      "Unify design tokens regardless of whether you author with BEM, CSS Modules, Tailwind, or `@scope`.",
    ],
    glossary: [
      {
        term: "Design Tokens",
        definition: {
          ar: "قرارات تصميم مُسمّاة (ألوان، خطوط، مباعدات، زوايا) تُخزّن كمتغيرات مشتركة تفصل الهوية البصرية عن شيفرة المكوّنات.",
          en: "Named design decisions (colors, spacing, radii, typography) stored as shared variables decoupling visual themes from components.",
        },
      },
      {
        term: "BEM (Block Element Modifier)",
        definition: {
          ar: "منهجية تسمية لفئات CSS تحافظ على أولوية مسطّحة وتوضح انتماء الأجزاء وحالاتها (`.card__title`, `.card--featured`).",
          en: "A CSS class naming methodology preserving flat specificity and clear component ownership.",
        },
      },
      {
        term: "ITCSS",
        definition: {
          ar: "معمارية «المثلث المقلوب» لترتيب أوراق الأنماط من القواعد العامة منخفضة الأولوية إلى الأدوات الدقيقة عالية الأولوية.",
          en: "Inverted Triangle CSS—ordering styles from broad, low-specificity globals to explicit high-precedence utilities.",
        },
      },
    ],
    code: `<style>
  @layer tokens, components, utilities;

  @layer tokens {
    :root {
      /* 1. Primitive Tokens */
      --blue-700: #1d4ed8;
      --slate-50: #f8fafc;
      --slate-200: #e2e8f0;
      --slate-900: #0f172a;

      /* 2. Semantic Tokens */
      --surface-card: #ffffff;
      --surface-muted: var(--slate-50);
      --border-subtle: var(--slate-200);
      --text-main: var(--slate-900);
      --action-primary: var(--blue-700);
    }
  }

  @layer components {
    .course-card {
      padding: 1.1rem;
      border: 1px solid var(--border-subtle);
      border-inline-start: 4px solid var(--card-stripe, var(--border-subtle));
      border-radius: 0.75rem;
      background: var(--surface-card);
      color: var(--text-main);
      font-family: system-ui, sans-serif;
    }
    .course-card__title {
      margin: 0 0 0.35rem;
      color: var(--card-title-color, var(--text-main));
    }
    .course-card__meta {
      margin: 0;
      font-size: 0.85rem;
      color: #475569;
    }
    /* 3. Component Modifier يغيّر التوكن فقط! */
    .course-card--featured {
      --card-stripe: var(--action-primary);
      --card-title-color: var(--action-primary);
      background: var(--surface-muted);
    }
  }

  .stack { display: grid; gap: 0.85rem; }
</style>

<div class="stack">
  <article class="course-card">
    <h3 class="course-card__title">بطاقة قياسية (BEM 0,1,0)</h3>
    <p class="course-card__meta">تعتمد Semantic Tokens دون أي قيمة لونية صلبة مكررة.</p>
  </article>
  <article class="course-card course-card--featured">
    <h3 class="course-card__title">بطاقة مميزة (.course-card--featured)</h3>
    <p class="course-card__meta">الـModifier عدّل متغير المكوّن <code>--card-stripe</code> فقط دون تكرار قواعد الحدود.</p>
  </article>
</div>`,
    quiz: [
      {
        questionAr:
          "في نظام الرموز التصميمية ثلاثي الطبقات، أي طبقة يجب أن تشير إليها خصائص المكوّنات مثل `.card { background: var(...); }` لتسهيل الوضع الداكن؟",
        questionEn:
          "In a 3-tier Design Token system, which tier should component rules reference so dark mode works cleanly from a single place?",
        optionsAr: [
          "الطبقة الأولية (`--white-100`, `--gray-900`) مباشرة.",
          "الطبقة الدلالية (`--surface-card`, `--text-primary`) أو توكن المكوّن المرتبط بها.",
          "قيم Hex ثابتة داخل كل مكوّن.",
          "أسماء الفئات في HTML.",
        ],
        optionsEn: [
          "Primitive tokens (`--white-100`, `--gray-900`) directly.",
          "Semantic tokens (`--surface-card`, `--text-primary`) or component tokens pointing to them.",
          "Hardcoded Hex colors per component.",
          "HTML class names.",
        ],
        answer: 1,
        explanationAr:
          "ربط المكوّن بـSemantic Token يسمح بإعادة تعيينه مرة واحدة في السمة الداكنة دون المساس بشيفرة أي مكوّن.",
        explanationEn:
          "Binding to Semantic Tokens lets a theme reassign meaning once without editing individual components.",
      },
      {
        questionAr:
          "أي تسمية تتبع قواعد BEM الصحيحة دون عكس التداخل العميق لشجرة DOM؟",
        questionEn:
          "Which class name follows proper BEM rules without mirroring deep DOM nesting?",
        optionsAr: [
          "`.card__body__footer__actions__button`",
          "`.card__button` و`.card__button--primary`",
          "`#card > .body > .button`",
          "`.card--title__featured`",
        ],
        optionsEn: [
          "`.card__body__footer__actions__button`",
          "`.card__button` and `.card__button--primary`",
          "`#card > .body > .button`",
          "`.card--title__featured`",
        ],
        answer: 1,
        explanationAr:
          "في BEM ينتمي كل عنصر مباشرة إلى الـBlock (`block__element`) وتُضاف الحالة عبر `block__element--modifier` للحفاظ على البساطة والمرونة عند إعادة هيكلة HTML.",
        explanationEn:
          "BEM attaches elements directly to their Block (`block__element`) so restructuring inner wrapper divs never breaks CSS names.",
      },
      {
        questionAr:
          "ما المشكلة المحددة التي تحلها قاعدة CSS الأصلية `@scope (.card) to (.card-slot)` («نطاق الدونات»)?",
        questionEn:
          "What specific problem does native `@scope (.card) to (.card-slot)` («donut scoping») solve?",
        optionsAr: [
          "ضغط الصور تلقائيًا.",
          "منع تسرّب أنماط مكوّن خارجي إلى مكوّن آخر متداخل داخله عبر تحديد حد سفلي لنطاق التنسيق.",
          "استبدال المتغيرات المخصّصة.",
          "إنشاء تخطيط شبكي.",
        ],
        optionsEn: [
          "Automatic image compression.",
          "Stopping an outer component's styles from leaking into nested inner components by declaring a lower scope boundary.",
          "Replacing custom properties.",
          "Creating CSS Grid tracks.",
        ],
        answer: 1,
        explanationAr:
          "يحدّد الجزء `to (.card-slot)` نقطة توقف النطاق حتى لا تلوّث قواعد البطاقة الخارجية محتوى المكوّنات الداخلية.",
        explanationEn:
          "The `to (...)` lower boundary halts style matching before nested slots so outer component styles stay cleanly isolated.",
      },
      {
        questionAr:
          "في معمارية ITCSS المقترنة بـ`@layer`، ما الترتيب الصحيح من الأضعف إلى الأقوى؟",
        questionEn:
          "In ITCSS paired with `@layer`, what is the right order from lowest to highest precedence?",
        optionsAr: [
          "`utilities, components, base, reset`",
          "`reset, base, layout, components, utilities`",
          "`components, reset, utilities, base`",
          "الترتيب لا يؤثر ما دامت الأسماء مختلفة.",
        ],
        optionsEn: [
          "`utilities, components, base, reset`",
          "`reset, base, layout, components, utilities`",
          "`components, reset, utilities, base`",
          "Order does not matter when names differ.",
        ],
        answer: 1,
        explanationAr:
          "تتدرج ITCSS من الأساسيات العامة (`reset`, `base`) نحو التخطيط والمكوّنات وأخيرًا الأدوات التخصيصية (`utilities`) الأعلى أسبقية.",
        explanationEn:
          "ITCSS progresses from broad resets and base rules through layouts and components up to decisive single-purpose utilities.",
      },
    ],
  },
  {
    slug: "css-text",
    titleAr:
      "الطباعة الويبية المتقدمة وتنسيق النص العربي واللاتيني (`Typography`)",
    titleEn:
      "Web typography: bilingual Arabic/Latin text styling and font performance",
    summaryAr:
      "هندسة القراءة الاحترافية على الويب: تشريح الخط العربي مقابل اللاتيني وارتفاع السطر المثالي (`1.85` للعربية مقابل `1.6` للاتينية)، تحميل الخطوط بأداء عالٍ (`font-display: swap` و`size-adjust` لمنع CLS)، الخطوط المتغيرة (`Variable Fonts`)، `text-wrap: balance` و`pretty`، وتحقيق معيار الإتاحة `WCAG 1.4.12 Text Spacing`.",
    summaryEn:
      "Engineer legible web typography: Arabic vs. Latin line-height metrics, zero-CLS font loading (`font-display: swap`, `size-adjust`), Variable Fonts, `text-wrap: balance` and `pretty`, crisp underlines, and `WCAG 1.4.12 Text Spacing` compliance.",
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling",
    prerequisitesAr: [
      "إتقان الوحدات الطباعية (`rem`, `ch`, `lh`) والعزل الاتجاهي (`unicode-bidi: isolate`).",
    ],
    prerequisitesEn: [
      "Mastery of typographic units (`rem`, `ch`, `lh`) and BiDi isolation (`unicode-bidi: isolate`).",
    ],
    objectivesAr: [
      "ضبط التباعد الرأسي (`line-height`) وعرض السطر (`ch`) بما يناسب الخط العربي ذي النقاط والتشكيل مقارنة بالخط اللاتيني.",
      "تحسين تحميل خطوط الويب عبر `@font-face` (`woff2`, `unicode-range`, `font-display: swap`, `size-adjust`) لمنع `FOIT` و`CLS`.",
      "استخدام خصائص الطباعة الحديثة: `text-wrap: balance` للعناوين، `text-wrap: pretty` للفقرات، و`text-underline-offset` للروابط.",
      "ضمان عدم انكسار التخطيط عند تطبيق تباعد النص للمستخدمين ذوي عسر القراءة وفق **`WCAG 1.4.12`**.",
    ],
    objectivesEn: [
      "Tune `line-height` and `ch` measure appropriately for Arabic script (dots, tall ascenders, diacritics) versus Latin prose.",
      "Optimize web font loading with `woff2`, `unicode-range`, `font-display: swap`, and `size-adjust` to prevent `FOIT` and `CLS`.",
      "Apply modern typographic polish: `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs, and `text-underline-offset`.",
      "Ensure layouts survive user-applied spacing overrides under **`WCAG 1.4.12 Text Spacing`**.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "خصائص الخط العربي مقابل اللاتيني وهندسة قابلية القراءة",
          en: "Arabic vs. Latin script metrics and reading ergonomics",
        },
        paragraphs: {
          ar: [
            "يخطئ كثير من المصممين بنسخ قيم الطباعة اللاتينية حرفيًا إلى المواقع العربية! يتميز الخط العربي بطبيعته **المتصلة (`Cursive/Connected`)** ووجود النقاط والتشكيل وحروف عالية وصاعدة وهابطة (`أ، ط، ق، ي، ج`). لذلك فإن تطبيق `letter-spacing` على نص عربي **يكسر اتصال الحروف ويجعله غير مقروء** (يجب إبقاء `letter-spacing: 0` للعربية دائمًا!)، كما تحتاج الفقرات العربية ارتفاع سطر أرحب (**`line-height: 1.8` إلى `1.95`**) مقارنة باللاتينية (`1.5` إلى `1.65`)، وحجم خط أساسي لا يقل عن `1rem` (`16px` إلى `18px`) لأن الحروف العربية تبدو بصريًا أصغر من اللاتينية بالقياس نفسه.",
            "ومع الخاصية الحديثة **`text-wrap`** تحصل على لمسة تحريرية بجودة الكتب المطبوعة: **`text-wrap: balance`** على العناوين (`h1, h2, h3`) يوزّع الكلمات بالتساوي بين الأسطر بدل بقاء كلمة يتيمة في السطر الثاني (مصممة للعناوين القصيرة حتى ~6 أسطر حفاظًا على الأداء)، بينما **`text-wrap: pretty`** على الفقرات (`p`) يمنع بقاء كلمة وحيدة في السطر الأخير (`Orphan`) ويحسّن التوازن البصري للفقرات الطويلة. وللروابط، استبدل التسطير الملتصق بنقاط الحروف العربية بـ**`text-underline-offset: 0.25em; text-decoration-thickness: from-font; text-decoration-skip-ink: auto;`**.",
          ],
          en: [
            "Copying Latin typography blindly into Arabic UIs ruins readability! Arabic is a **connected script** with dots, diacritics, and tall ascenders/descenders. Adding **`letter-spacing` breaks Arabic letter connections** (always keep `letter-spacing: 0` on Arabic!), and Arabic body text needs a taller **`line-height` (`1.8`–`1.95`)** than Latin (`1.5`–`1.65`), plus at least `1rem` (`16px`–`18px`) body size because Arabic glyphs appear optically smaller at the same point size.",
            "Modern **`text-wrap`** brings print-grade polish: **`text-wrap: balance`** distributes heading words evenly across lines (best capped to short headings for performance), while **`text-wrap: pretty`** avoids awkward single-word orphans at the end of paragraphs. For links—especially under dotted Arabic letters like ي and ق—pair **`text-underline-offset: 0.25em`** with **`text-decoration-skip-ink: auto`** so underlines never collide with dots.",
          ],
        },
      },
      {
        title: {
          ar: "تحميل الخطوط بأداء فائق (`woff2`, `font-display`, `Variable Fonts`) ومعيار `WCAG 1.4.12`",
          en: "High-performance web font loading (`woff2`, `font-display`, Variable Fonts) and `WCAG 1.4.12`",
        },
        paragraphs: {
          ar: [
            "تُعد خطوط الويب من أكبر مسببات بطء العرض وقفز التخطيط (`CLS`). اعتمد صيغة **`WOFF2`** المضغوطة حصريًا (أصغر بـ30% من WOFF/TTF ومدعومة في كل المتصفحات الحديثة)، واستخدم **خطوطًا متغيرة (`Variable Fonts`)** تدمج الأوزان من `100` إلى `900` في ملف واحد بدل تحميل 6 ملفات منفصلة، وقسّم المجموعات عبر **`unicode-range`** حتى لا يحمّل زائر النسخة الإنجليزية ملف المحارف العربية (والعكس!).",
            "اضبط **`font-display: swap;`** (أو `optional` للأداء الأقصى) لتجنب **وميض النص الخفي (`FOIT`)** حيث يبقى النص مخفيًا لثوانٍ على الشبكات البطيئة، واستخدم واصف **`size-adjust`** في `@font-face` للخط الاحتياطي (وهو ما يفعله `next/font` تلقائيًا في Next.js!) لمطابقة عرض الخط الاحتياطي مع خط الويب فتختفي قفزة التخطيط `CLS` عند التبديل! ولا تنسَ اختبار معيار الإتاحة **`WCAG 1.4.12 Text Spacing`**: يجب ألّا يختفي أي نص أو يتراكب إذا رفع المستخدم `line-height` إلى `1.5×` و`word-spacing` إلى `0.16×` وتباعد الفقرات إلى `2×`.",
          ],
          en: [
            "Web fonts can tank performance and `CLS` if mishandled. Serve **`WOFF2`** exclusively, prefer **Variable Fonts** (one file spanning weights `100`–`900` instead of six HTTP requests), and subset by script with **`unicode-range`** so English visitors never download Arabic glyphs unnecessarily.",
            "Declare **`font-display: swap;`** to eliminate invisible text (**`FOIT`**) on slow networks, and pair a metric-matched fallback using **`size-adjust`** (automated by `next/font` in Next.js) to eliminate layout shift when the font swaps in. Finally, verify **`WCAG 1.4.12 Text Spacing`**: no text may clip or collide if a reader increases line height to `1.5×`, paragraph spacing to `2×`, and word spacing to `0.16×`.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `@font-face {
  font-family: "AcademySans";
  src: url("/fonts/academy-var.woff2") format("woff2");
  font-weight: 100 900;        /* خط متغير يغطي كل الأوزان في ملف واحد */
  font-display: swap;          /* يمنع النص الخفي FOIT */
  unicode-range: U+0600-06FF;  /* يُحمّل فقط عند وجود نص عربي */
}

html[lang="ar"] body {
  line-height: 1.9;
  letter-spacing: 0;           /* ممنوع letter-spacing على العربية! */
}

h1, h2, h3 {
  text-wrap: balance;
}

p {
  max-inline-size: 65ch;
  text-wrap: pretty;
}

a {
  text-underline-offset: 0.28em;
  text-decoration-thickness: 1.5px;
  text-decoration-skip-ink: auto;
}`,
          expectedOutput: "نص عربي بخط AcademySans المتغير (100–900)، ارتفاع سطر 1.9\nيظهر النص فورًا بخط بديل ثم يتبدل عند وصول woff2 (swap)",
          explanation: {
            ar: 'تكوين طباعي جامعي يراعي لغة المستند `html[lang="ar"]`، ويمنع كسر الحروف العربية، ويبعد التسطير عن نقاط الحروف، ويحمّل الخطوط بكفاءة.',
            en: "Production bilingual typography tuning Arabic `line-height` and zero `letter-spacing`, balanced headings, clean link underlines, and subsetted variable fonts.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تطبيق `letter-spacing` أو `text-transform: uppercase` بلا تمييز على النص العربي",
          en: "Applying `letter-spacing` globally across Arabic UI text",
        },
        body: {
          ar: 'قيمة مثل `letter-spacing: 0.08em` رائعة للشارات الإنجليزية الكبيرة (`UPPERCASE`)، لكنها تفكّك الحروف العربية المتصلة! احصرها دائمًا بـ`:lang(en)` أو `[dir="ltr"]`.',
          en: "`letter-spacing: 0.08em` looks crisp on English uppercase labels, but disconnects Arabic letters! Scope it strictly to `:lang(en)`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: تنسيق مقالة ثنائية اللغة بـ`text-wrap` و`text-underline-offset`",
          en: "Hands-on exercise: style a bilingual article with `text-wrap` and `text-underline-offset`",
        },
        prompt: {
          ar: "نسّق مقالة عربية وإنجليزية في المحرر بحيث تحصل العربية على `line-height: 1.9` و`letter-spacing: 0`، وتحصل العناوين على `text-wrap: balance`، والفقرات على `max-inline-size: 62ch` و`text-wrap: pretty`، والروابط على تسطير مريح لا يصطدم بنقاط حرفي (ي، ق).",
          en: "Style a bilingual Arabic/English article with `line-height: 1.9` and `letter-spacing: 0` for Arabic, `text-wrap: balance` on headings, `62ch` + `text-wrap: pretty` on paragraphs, and clean `text-underline-offset` links.",
        },
        requirements: {
          ar: [
            "استخدام `:lang(ar)` لتخصيص `line-height: 1.9` و`letter-spacing: 0`.",
            "ضبط `text-wrap: balance` على العنوان و`text-wrap: pretty` على الفقرة.",
            "استخدام `text-underline-offset: 0.3em` و`text-decoration-skip-ink: auto` للروابط.",
          ],
          en: [
            "Target `:lang(ar)` for `line-height: 1.9` and `letter-spacing: 0`.",
            "Apply `text-wrap: balance` to headings and `text-wrap: pretty` to paragraphs.",
            "Add `text-underline-offset: 0.3em` and `text-decoration-skip-ink: auto` to links.",
          ],
        },
        hint: {
          ar: 'الفئة الزائفة `:lang(ar)` تطابق العنصر حتى لو عُرّفت `lang="ar"` على أحد أسلافه، وتطابق أيضًا `ar-YE` أو `ar-SA`!',
          en: "`:lang(ar)` matches inherited language declarations and regional subtags like `ar-SA` or `ar-YE` automatically.",
        },
        solution: {
          language: "CSS",
          code: `.prose:lang(ar) { line-height: 1.9; letter-spacing: 0; }\n.prose:lang(en) { line-height: 1.6; }\n.prose h2 { text-wrap: balance; line-height: 1.35; }\n.prose p { max-inline-size: 62ch; text-wrap: pretty; }\n.prose a {\n  color: #1d4ed8;\n  text-underline-offset: 0.3em;\n  text-decoration-thickness: 1.5px;\n  text-decoration-skip-ink: auto;\n}`,
          explanation: {
            ar: "طباعة متكيفة مع لغة المحتوى تحترم اتصال الحروف العربية وتباعد الأسطر والتسطير النظيف.",
            en: "Language-aware typography respecting Arabic cursive geometry, optimal line spacing, and clean underlines.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أبقِ `letter-spacing: 0` دائمًا في العربية وارفع `line-height` إلى `1.8`–`1.95` لاحتواء النقاط والتشكيل.",
      "استخدم `text-wrap: balance` للعناوين و`text-wrap: pretty` للفقرات و`text-underline-offset` للروابط.",
      "اعتمد خطوط `WOFF2` المتغيرة مع `font-display: swap` و`unicode-range` لمنع `FOIT` وتقليل الحجم.",
      "تجنّب الارتفاعات الثابتة كي يصمد التصميم أمام معيار `WCAG 1.4.12 Text Spacing`.",
    ],
    takeawaysEn: [
      "Always keep `letter-spacing: 0` for Arabic and use a taller `line-height` (`1.8`–`1.95`).",
      "Use `text-wrap: balance` on headings, `text-wrap: pretty` on prose, and `text-underline-offset` on links.",
      "Serve subsetted `WOFF2` Variable Fonts with `font-display: swap` and `unicode-range`.",
      "Avoid fixed box heights so UIs stay readable under `WCAG 1.4.12 Text Spacing` overrides.",
    ],
    glossary: [
      {
        term: "FOIT / FOUT",
        definition: {
          ar: "وميض النص الخفي (`Flash of Invisible Text`) مقابل وميض النص غير المنسّق (`Flash of Unstyled Text`) أثناء تحميل خطوط الويب.",
          en: "Flash of Invisible Text vs. Flash of Unstyled Text while custom web fonts download.",
        },
      },
      {
        term: "Variable Font",
        definition: {
          ar: "ملف خط واحد مرن يضم طيفًا متصلًا من الأوزان (`wght`) أو المقاسات البصرية (`opsz`) بدل تحميل عدة ملفات منفصلة.",
          en: "A single font file encoding continuous weight (`wght`) or optical-size (`opsz`) axes instead of multiple static files.",
        },
      },
    ],
    code: `<style>
  .type-lab {
    display: grid;
    gap: 1rem;
    font-family: system-ui, sans-serif;
    color: #0f172a;
  }
  .prose-card {
    padding: 1.25rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
    background: #ffffff;
  }
  .prose-card:lang(ar) {
    line-height: 1.9;
    letter-spacing: 0;
  }
  .prose-card:lang(en) {
    line-height: 1.6;
  }
  .prose-card h2 {
    margin: 0 0 0.5rem;
    font-size: clamp(1.2rem, 1rem + 1.2vw, 1.65rem);
    line-height: 1.35;
    text-wrap: balance;
  }
  .prose-card p {
    margin: 0;
    max-inline-size: 62ch;
    text-wrap: pretty;
    color: #334155;
  }
  .prose-card a {
    color: #1d4ed8;
    font-weight: 600;
    text-underline-offset: 0.3em;
    text-decoration-thickness: 1.5px;
    text-decoration-skip-ink: auto;
  }
  .kicker {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    color: #1d4ed8;
    margin-block-end: 0.35rem;
  }
  .kicker:lang(en) {
    text-transform: uppercase;
    letter-spacing: 0.08em; /* يُطبّق على الإنجليزية فقط! */
  }
</style>

<div class="type-lab">
  <article class="prose-card" dir="rtl" lang="ar">
    <span class="kicker">طباعة عربية متوازنة</span>
    <h2>كيف تجعل القراءة العربية على الشاشات مريحة كالكتب المطبوعة؟</h2>
    <p>ارتفاع السطر <code>1.9</code> يمنح الحروف المتصلة والتشكيل متنفسًا بصريًا، ويبعد <a href="#ref">التسطير المخصّص بـ text-underline-offset</a> عن نقاط حروف مثل «ي» و«ق» دون تشويش.</p>
  </article>

  <article class="prose-card" dir="ltr" lang="en">
    <span class="kicker">Balanced Latin Typography</span>
    <h2>Designing legible interfaces with balanced headlines and clean underlines</h2>
    <p>Notice how <code>letter-spacing: 0.08em</code> is scoped strictly to <code>:lang(en)</code> while <a href="#ref">descender-aware underlines</a> stay crisp and effortless to scan.</p>
  </article>
</div>`,
    quiz: [
      {
        questionAr:
          "لماذا يُمنع تطبيق `letter-spacing: 0.08em` على النصوص العربية في CSS؟",
        questionEn:
          "Why should you NEVER apply positive `letter-spacing` to Arabic text?",
        optionsAr: [
          "لأن المتصفحات تتجاهله في RTL.",
          "لأن الخط العربي خط متصل الحروف؛ وزيادة تباعد الحروف تفكّك الكلمة وتدمّر قابليتها للقراءة.",
          "لأنه يبطئ تحميل ملفات WOFF2.",
          "لأنه يعطّل `text-wrap: balance`.",
        ],
        optionsEn: [
          "Browsers ignore it in RTL.",
          "Arabic is a cursive connected script; positive letter-spacing breaks glyph connections and ruins readability.",
          "It slows down WOFF2 downloads.",
          "It disables `text-wrap: balance`.",
        ],
        answer: 1,
        explanationAr:
          "يتطلب النص العربي اتصال الحروف داخل الكلمة؛ احصر `letter-spacing` في النصوص اللاتينية عبر `:lang(en)`.",
        explanationEn:
          "Arabic requires seamless cursive connections between glyphs; scope positive `letter-spacing` strictly to `:lang(en)`.",
      },
      {
        questionAr:
          "ما الفرق العملي بين `text-wrap: balance` و`text-wrap: pretty`؟",
        questionEn:
          "What is the practical difference between `text-wrap: balance` and `text-wrap: pretty`?",
        optionsAr: [
          "`balance` توازن أطوال أسطر العناوين القصيرة، بينما `pretty` تحسّن التفاف الفقرات الطويلة وتمنع بقاء كلمة يتيمة في السطر الأخير.",
          "`pretty` للعناوين فقط و`balance` للجداول.",
          "كلاهما يمنع التفاف النص تمامًا مثل `nowrap`.",
          "`balance` يحذف علامات الترقيم.",
        ],
        optionsEn: [
          "`balance` evens out line lengths on short headings, while `pretty` optimizes longer paragraphs and prevents trailing orphan words.",
          "`pretty` is for headings only and `balance` is for tables.",
          "Both prevent wrapping like `nowrap`.",
          "`balance` strips punctuation.",
        ],
        answer: 0,
        explanationAr:
          "توازن `balance` جميع أسطر العنوان القصير، أما `pretty` فتعمل بكفاءة على الفقرات المتعددة الأسطر لمنع الأيتام الطباعية.",
        explanationEn:
          "`balance` equalizes lines on headings (capped to ~6 lines for speed), while `pretty` improves paragraph line breaks and avoids orphans.",
      },
      {
        questionAr: "ما الغرض من وضع `font-display: swap;` داخل `@font-face`؟",
        questionEn:
          "What is the purpose of `font-display: swap;` inside `@font-face`?",
        optionsAr: [
          "إخفاء النص بالكامل حتى ينتهي تحميل الخط.",
          "عرض النص فورًا بخط احتياطي مقروء ثم تبديله بخط الويب فور تحميله لمنع وميض النص الخفي (`FOIT`).",
          "تحويل الخط إلى خط متغير تلقائيًا.",
          "تقليل حجم الخط بنسبة 50%.",
        ],
        optionsEn: [
          "Hide all text until the web font finishes downloading.",
          "Render readable fallback text immediately and swap in the web font once ready, eliminating `FOIT`.",
          "Convert static fonts into variable fonts.",
          "Reduce font file size by 50%.",
        ],
        answer: 1,
        explanationAr:
          "تضمن `font-display: swap` ألا يحدّق المستخدم في صفحة فارغة على الاتصالات البطيئة.",
        explanationEn:
          "`font-display: swap` keeps content readable immediately on slow connections instead of rendering invisible text.",
      },
      {
        questionAr:
          "ما الخاصية التي تبعد خط التسطير السفلي للروابط قليلًا عن نقاط الحروف العربية (مثل «ي» و«ق»)?",
        questionEn:
          "Which CSS property nudges link underlines downward so they don't collide with Arabic dots or Latin descenders?",
        optionsAr: [
          "`text-indent`",
          "`text-underline-offset`",
          "`word-spacing`",
          "`vertical-align`",
        ],
        optionsEn: [
          "`text-indent`",
          "`text-underline-offset`",
          "`word-spacing`",
          "`vertical-align`",
        ],
        answer: 1,
        explanationAr:
          "تتحكم `text-underline-offset` بالمسافة العمودية بين خط الأساس والتسطير، ومع `text-decoration-skip-ink: auto` يصبح الرابط في غاية الوضوح.",
        explanationEn:
          "`text-underline-offset` adjusts the gap beneath the baseline, pairing cleanly with `text-decoration-skip-ink: auto`.",
      },
    ],
  },
];
