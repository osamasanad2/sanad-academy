import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit3Part3Lessons: CourseLesson[] = [
  {
    slug: "hyperparameter-search-grid-random-bayesian",
    titleAr:
      "بحث المعاملات الفائقة (Hyperparameter Search): شبكي وعشوائي وبايزي",
    titleEn: "Hyperparameter Search: Grid, Random, and Bayesian",
    summaryAr:
      "معاملات فائقة (Hyperparameters) كمعامل تعلم وقوة تنظيم وحجم دفعة لا تتعلمها الخوارزمية بل تبحث عنها أنت. تقارن بحثًا شبكيًا (Grid Search) وعشوائيًا (Random Search) وبايزيًا (Bayesian Optimization) حدسًا وتجربة محاكاة، وتتعلم ميزانية بحث وتحققًا لا يتسرب.",
    summaryEn:
      "Hyperparameters like learning rate, regularization strength, and batch size are not learned by the algorithm; you search them. You compare grid, random, and Bayesian optimization in intuition and simulated experiment, learning search budgets and leak-free validation.",
    duration: "80 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: ["معدل تعلم وتنظيم وجداول ودفعات من الدروس السابقة."],
    prerequisitesEn: [
      "Learning rate, regularization, schedules, and batches from previous lessons.",
    ],
    objectivesAr: [
      "التمييز بين معاملات تتعلم ومعاملات فائقة (Hyperparameters) تبحث.",
      "مقارنة بحث شبكي وعشوائي تغطية وكلفة في أبعاد متعددة.",
      "شرح حدس تحسين بايزي (Bayesian Optimization): نموذج بديل ودالة اقتناء.",
      "تنفيذ محاكاة بحث شبكي وعشوائي على دالة هدف مكلفة مبسطة.",
      "تصميم ميزانية بحث وتحقق يمنع تسرب ضبط مفرط على تحقق.",
    ],
    objectivesEn: [
      "Distinguish learned parameters from searched hyperparameters.",
      "Compare grid and random search coverage and cost in multiple dimensions.",
      "Explain Bayesian optimization intuition: surrogate model and acquisition function.",
      "Implement simulated grid and random search on a miniature costly objective.",
      "Design search budget and validation preventing over-tuning leakage on validation.",
    ],
    explanationAr: [
      "معاملات نموذج تتعلمها خوارزمية من بيانات، أما معاملات فائقة (Hyperparameters) — معدل تعلم وقوة تنظيم وحجم دفعة وعمق شبكة — فتختار قبل تدريب وتحدد كيف يتعلم النموذج أصلًا. بحثها تحسين فوق تحسين: كل تجربة تدريب كامل مكلفة تقييم دالة هدف صاخبة هي أداء تحقق. بحث شبكي (Grid Search) يجرب تركيبات منتظمة من قيم محددة لكل معامل: شامل ومنظم في بعدين، وينفجر أسيًا في أبعاد كثيرة ويهدر تجارب على قيم مكررة لمعامل غير مهم بينما معامل حاسم يأخذ قيمًا قليلة خشنة.",
      "بحث عشوائي (Random Search) يسحب تركيبات عشوائية من توزيعات محددة: كل تجربة قيمة جديدة لكل معامل، فيغطي معاملًا حاسمًا بقيم مميزة كثيرة بميزانية نفسها، ولهذا يتفوق شبكيًا غالبًا عندما قليل من المعاملات مهم فعلًا وهو حال واقعي شائع. مقاييس لوغاريتمية لمعدل تعلم وقوة تنظيم لأن أثرها ضربي لا جمعي: جرّب 0.001 و0.01 و0.1 لا فواصل خطية ضيقة. عشوائية ببذرة موثقة قابلة إعادة إنتاج وميزانية تجارب معلنة قبل بدء بحث لا بعده.",
      "تحسين بايزي (Bayesian Optimization) يتعلم من تجارب سابقة: نموذج بديل (Surrogate Model) غالبًا عملية غاوسية (Gaussian Process) يتنبأ بأداء تركيبات لم تجرب وعدم يقينه، ودالة اقتناء (Acquisition Function) توازن استغلال مناطق واعدة واستكشاف مناطق مجهولة لاختيار تجربة تالية. يتألق عندما كل تجربة مكلفة جدًا وأبعاد قليلة، ويتعثر في أبعاد عالية وضجيج شديد وتوازٍ واسع يفضل عشوائيًا بسيطًا. وفي كل بحث احذر تسرب تحقق: ضبط مئات تجارب على مجموعة تحقق واحدة يحولها تدريبًا مقنعًا، فاحتفظ باختبار نهائي لم يلمس أو تحقق متقاطع متداخل عند قرارات كبرى.",
    ],
    explanationEn: [
      "Model parameters are learned by algorithm from data; hyperparameters — learning rate, regularization strength, batch size, network depth — are chosen before training deciding how the model learns at all. Searching them is optimization over optimization: each full costly training trial evaluates a noisy objective, validation performance. Grid search tries regular combinations of specified values per parameter: exhaustive and organized in two dimensions, exploding exponentially in many dimensions, wasting trials on repeated values of an unimportant parameter while a crucial one gets few coarse values.",
      "Random search draws random combinations from specified distributions: every trial a new value per parameter, covering a crucial parameter with many distinct values at the same budget, hence usually beating grid when few parameters truly matter, a common realistic case. Log scales for learning rate and regularization strength because their effect is multiplicative not additive: try 0.001, 0.01, 0.1 not narrow linear intervals. Randomness with documented seed is reproducible, trial budget declared before search starts not after.",
      "Bayesian optimization learns from past trials: a surrogate model, often a Gaussian process, predicts untried combinations' performance and uncertainty; an acquisition function balances exploiting promising regions and exploring unknown ones choosing the next trial. It shines when each trial is very costly and dimensions few, struggling in high dimensions, severe noise, and wide parallelism favoring simple random. In every search beware validation leakage: tuning hundreds of trials on one validation set turns it into disguised training, so keep an untouched final test or nested cross-validation for major decisions.",
    ],
    sections: [
      {
        title: {
          ar: "شبكي مقابل عشوائي في محاكاة (Grid versus Random in Simulation)",
          en: "Grid versus Random in Simulation",
        },
        paragraphs: {
          ar: [
            "دالة أداء مبسطة تعتمد بقوة على معامل أول x قرب قيمة مثلى خفية، وبضعف شديد على معامل ثانٍ y شبه غير مهم. بحث شبكي بعشر قيم لكل معامل مئة تجربة لكنه يجرب عشر قيم مميزة فقط للمعامل الحاسم، وعشوائي بمئة تجربة يجرب مئة قيمة مميزة له فيقترب من مثله أقرب غالبًا. محاكاة ببذرة ثابتة تظهر الفرق رقمًا، وحدسها عام: شبكة تهدر ميزانية على أبعاد غير مهمة بتكرار قيم حاسمة، وعشوائي يغطي كل بعد بقيم جديدة كل تجربة.",
            "لا يعني هذا موت شبكي: بعدان مهمان وميزانية كافية وقيم مرشحة معلومة من خبرة سابقة تجعل شبكيًا منظمًا قابل تفسير ممتازًا. قرار بحث بحسب أبعاد وأهمية متوقعة وكلفة تجربة وتوازٍ متاح. وثّق فضاء بحثك وتوزيعاته وميزانيته وبذرته قبل تشغيل، فبحث بلا توثيق فضاء لا يمكن إعادة إنتاجه ولا الحكم على عدالة مقارنته ببحث آخر.",
          ],
          en: [
            "A miniature performance function depends strongly on first parameter x near a hidden optimum, weakly on second nearly unimportant y. Grid search with ten values per parameter is a hundred trials but only ten distinct crucial-parameter values; random with a hundred trials tries a hundred distinct values approaching its optimum closer usually. Fixed-seed simulation shows the difference numerically; intuition is general: grid wastes budget on unimportant dimensions repeating crucial values, random covers every dimension with new values each trial.",
            "This does not kill grid: two important dimensions, sufficient budget, and candidate values known from prior experience make grid organized and excellently interpretable. Search decision by dimensions, expected importance, trial cost, and available parallelism. Document search space, distributions, budget, and seed before running; undocumented-space search cannot be reproduced or fairly compared with another search.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة بحث شبكي مقابل عشوائي بميزانية موحدة\nimport random\n\ndef performance(x, y):\n    # x حاسم قرب 0.37، وy شبه غير مهم\n    return -((x - 0.37) ** 2) - 0.001 * (y - 0.5) ** 2\n\n# شبكي: 10 قيم لكل معامل = 100 تجربة، 10 قيم مميزة فقط للحاسم\ngrid_best = max(\n    (performance(i / 9, j / 9), i / 9, j / 9)\n    for i in range(10) for j in range(10))\nprint(f"grid best performance={grid_best[0]:.5f} at x={grid_best[1]:.3f}")\n\n# عشوائي: 100 تجربة، 100 قيمة مميزة للمعامل الحاسم\nrandom.seed(4)\nrandom_best = max(\n    (performance(x := random.random(), y := random.random()), x, y)\n    for _ in range(100))\nprint(f"random best performance={random_best[0]:.5f} at x={random_best[1]:.3f}")',
          explanation: {
            ar: "دالة أداء تعتمد بقوة على x قرب 0.37 وبضعف على y، وميزانية مئة تجربة للطريقتين. شبكي يجرب عشر قيم حاسمة مميزة فقط وعشوائي مئة قيمة، فقارن أفضل أداء وموضع x بينهما حرفيًا.",
            en: "Performance depends strongly on x near 0.37, weakly on y, budget a hundred trials both methods. Grid tries only ten distinct crucial values, random a hundred, so compare best performance and x position literally.",
          },
          expectedOutput:
            "grid best performance=-0.00135 at x=0.333\nrandom best performance=-0.00026 at x=0.356",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "مقياس لوغاريتمي لمعاملات ضربية (Log Scale for Multiplicative Parameters)",
            en: "Log Scale for Multiplicative Parameters",
          },
          body: {
            ar: "معدل تعلم وقوة تنظيم أثرهما ضربي: ابحثهما على مقياس لوغاريتمي بقيم متباعدة أضعافًا، لا فواصل خطية ضيقة تهدر ميزانية في منطقة واحدة.",
            en: "Learning rate and regularization strength act multiplicatively: search them on log scale with fold-spaced values, not narrow linear intervals wasting budget in one region.",
          },
        },
      },
      {
        title: {
          ar: "بايزي: تعلم من تجارب سابقة (Bayesian: Learning from Past Trials)",
          en: "Bayesian: Learning from Past Trials",
        },
        paragraphs: {
          ar: [
            "كل تجربة تدريب كاملة قد تكلف ساعات، فإهدارها عشوائيًا مؤلم. تحسين بايزي يبني نموذجًا بديلًا من نتائج سابقة: تنبؤ أداء وعدم يقين لكل تركيبة مرشحة، ثم دالة اقتناء تختار تجربة توازن وعدًا عاليًا وفضول منطقة مجهولة. تجربة بعد تجربة يتعلم البديل شكل سطح أداء ويتركز بحثه في مناطق واعدة. حدسه كمنقّب يرسم خريطة ذهب من حفر سابقة بدل حفر أعمى أو شبكة جامدة، وقيمته تكبر بكلفة تجربة وتصغر بأبعاد كثيرة وضجيج يربك بديله.",
            "عمليًا ابدأ عشوائيًا أو شبكيًا صغيرًا لخط أساس وفضاء معقول، ثم بايزيًا عندما تجارب مكلفة وأبعاد قليلة، وتوازيًا عشوائيًا واسعًا عندما عتاد كثير وتجارب رخيصة نسبيًا. أوقف بحثًا عندما تحسن تحقق هامشي لا يبرر كلفة تجارب إضافية، واحتفظ باختبار نهائي لم يلمس لحكم أخير صادق. بحث معاملات فائقة بلا ميزانية إيقاف يتحول مقامرة مفتوحة تلتهم زمن مشروع كله.",
          ],
          en: [
            "Each full training trial may cost hours, wasting it randomly hurts. Bayesian optimization builds a surrogate from past results: performance prediction and uncertainty per candidate combination, then acquisition function choosing a trial balancing high promise and unknown-region curiosity. Trial after trial the surrogate learns performance surface shape concentrating search in promising regions. Its intuition is a prospector mapping gold from past digs instead of blind digging or rigid grid; value grows with trial cost, shrinks with many dimensions and surrogate-confusing noise.",
            "Practically start random or small grid for baseline and reasonable space, then Bayesian when trials costly and dimensions few, wide parallel random when hardware plentiful and trials relatively cheap. Stop search when marginal validation improvement does not justify further trial cost, keeping an untouched final test for honest last judgment. Hyperparameter search without stopping budget becomes open gambling devouring a whole project's time.",
          ],
        },
        table: {
          title: {
            ar: "اختيار بحث معاملات فائقة (Choosing Hyperparameter Search)",
            en: "Choosing Hyperparameter Search",
          },
          headers: {
            ar: ["البحث", "يتألق عندما", "يضعف عندما"],
            en: ["Search", "Shines when", "Weakens when"],
          },
          rows: [
            {
              cellsAr: [
                "شبكي (Grid)",
                "بعدان مهمان وقيم مرشحة معلومة",
                "أبعاد كثيرة ومعاملات غير مهمة",
              ],
              cellsEn: [
                "Grid",
                "Two important dimensions, known candidates",
                "Many dimensions, unimportant parameters",
              ],
            },
            {
              cellsAr: [
                "عشوائي (Random)",
                "قليل معاملات حاسم وتوازٍ واسع",
                "تجارب شديدة الكلفة وأبعاد قليلة",
              ],
              cellsEn: [
                "Random",
                "Few crucial parameters, wide parallelism",
                "Very costly trials, few dimensions",
              ],
            },
            {
              cellsAr: [
                "بايزي (Bayesian)",
                "تجارب مكلفة وأبعاد قليلة ناعمة",
                "أبعاد عالية وضجيج شديد وتوازٍ ضخم",
              ],
              cellsEn: [
                "Bayesian",
                "Costly trials, few smooth dimensions",
                "High dimensions, severe noise, huge parallelism",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "فضاء بحث موثق (Documented Search Space)",
          en: "Documented Search Space",
        },
        headers: {
          ar: ["العنصر", "مثال توثيق", "سبب"],
          en: ["Element", "Documentation example", "Reason"],
        },
        rows: [
          {
            cellsAr: [
              "معاملات ومديات",
              "معدل تعلم لوغاريتمي 1e-4 إلى 1e-1",
              "إعادة إنتاج وعدالة مقارنة",
            ],
            cellsEn: [
              "Parameters and ranges",
              "Log learning rate 1e-4 to 1e-1",
              "Reproducibility and fair comparison",
            ],
          },
          {
            cellsAr: [
              "ميزانية تجارب",
              "خمسون تجربة كحد أقصى معلن",
              "إيقاف منضبط لا مقامرة مفتوحة",
            ],
            cellsEn: [
              "Trial budget",
              "Fifty trials declared maximum",
              "Disciplined stopping, not open gambling",
            ],
          },
          {
            cellsAr: [
              "معيار حكم",
              "خسارة تحقق واختبار نهائي محفوظ",
              "منع تسرب ضبط على تحقق",
            ],
            cellsEn: [
              "Judging criterion",
              "Validation loss, preserved final test",
              "Preventing tuning leakage on validation",
            ],
          },
          {
            cellsAr: [
              "بذرة عشوائية",
              "بذرة ثابتة مذكورة في تقرير",
              "تكرار حرفي لتركيبات مجربة",
            ],
            cellsEn: [
              "Random seed",
              "Fixed seed stated in report",
              "Literal repetition of tried combinations",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ضبط مفرط على تحقق تسرب (Over-Tuning on Validation Leaks)",
          en: "Over-Tuning on Validation Leaks",
        },
        body: {
          ar: "مئات تجارب على تحقق واحد تحوله تدريبًا مقنعًا متفائلًا. اختبار نهائي محفوظ أو تحقق متقاطع متداخل لقرارات كبرى.",
          en: "Hundreds of trials on one validation set turn it into optimistic disguised training. Preserved final test or nested cross-validation for major decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مدى خطي لمعامل ضربي (Linear Range for Multiplicative Parameter)",
          en: "Linear Range for Multiplicative Parameter",
        },
        body: {
          ar: "فواصل خطية ضيقة لمعدل تعلم تهدر تجارب في منطقة واحدة وتفوت مراتب حجم حاسمة. مقياس لوغاريتمي أضعافًا هو الصحيح.",
          en: "Narrow linear intervals for learning rate waste trials in one region missing crucial orders of magnitude. Fold-spaced log scale is correct.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "بحث بلا ميزانية إيقاف (Search Without Stopping Budget)",
          en: "Search Without Stopping Budget",
        },
        body: {
          ar: "تحسن هامشي لا يبرر كلفة تجارب لا نهائية. أعلن ميزانية ومعيار إيقاف قبل بدء بحث والتزم بهما.",
          en: "Marginal improvement does not justify endless trial cost. Declare budget and stopping criterion before search starts and honor them.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "عشوائي لوغاريتمي (Log-Scale Random)",
          en: "Log-Scale Random",
        },
        prompt: {
          ar: "اسحب عشر قيم معدل تعلم عشوائية لوغاريتميًا بين 1e-4 و1e-1 ببذرة ثابتة واطبعها مرتبة، ولاحظ انتشارها أضعافًا.",
          en: "Draw ten log-scale random learning rates between 1e-4 and 1e-1 with fixed seed, print sorted, note fold-spread.",
        },
        hint: {
          ar: "اسحب أسًا منتظمًا بين سالب أربعة وسالب واحد.",
          en: "Draw a uniform exponent between minus four and minus one.",
        },
        solution: {
          language: "python",
          code: 'import random\nrandom.seed(6)\nrates = sorted(10 ** random.uniform(-4, -1) for _ in range(10))\nfor rate in rates:\n    print(f"{rate:.5f}")',
          explanation: {
            ar: "سحب أس لوغاريتمي منتظم يوزع قيمًا على مراتب حجم متساوية الاحتمال، وهو فضاء بحث صحيح لمعامل ضربي الأثر.",
            en: "Uniform log-exponent drawing distributes values across equally likely orders of magnitude, correct search space for a multiplicative-effect parameter.",
          },
        },
      },
      {
        title: {
          ar: "كلفة شبكة تنفجر (Grid Cost Explodes)",
          en: "Grid Cost Explodes",
        },
        prompt: {
          ar: "احسب تجارب شبكة خمس قيم لكل معامل لأعداد معاملات 2 و4 و6 و8 واطبعها، وفسّر لماذا عشوائي أو بايزي ضرورة أبعاد عالية.",
          en: "Compute grid trials at five values per parameter for parameter counts 2, 4, 6, and 8, print them, explain why random or Bayesian is high-dimension necessity.",
        },
        hint: {
          ar: "تجارب شبكة قيم لكل معامل أس عدد معاملات.",
          en: "Grid trials are values-per-parameter to the power of parameter count.",
        },
        solution: {
          language: "python",
          code: 'for dimensions in [2, 4, 6, 8]:\n    print(f"dimensions={dimensions} grid trials={5 ** dimensions}")',
          explanation: {
            ar: "تجارب شبكة تنفجر أسيًا مع أبعاد فتصبح مستحيلة سريعًا، بينما عشوائي وبايزي يثبتان ميزانية تجارب بغض نظر عن أبعاد.",
            en: "Grid trials explode exponentially with dimensions becoming impossible fast, while random and Bayesian fix trial budget regardless of dimensions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معاملات فائقة تبحث لا تتعلم، وبحثها تحسين فوق تدريب مكلف صاخب.",
      "عشوائي يغطي معاملًا حاسمًا بقيم مميزة أكثر من شبكي بميزانية نفسها.",
      "بايزي نموذج بديل واقتناء يوازن وعدًا واستكشافًا لتجارب مكلفة قليلة أبعاد.",
      "فضاء وميزانية وبذرة موثقة واختبار محفوظ يمنعون تسرب ضبط تحقق.",
    ],
    takeawaysEn: [
      "Hyperparameters are searched, not learned; searching them is optimization over costly noisy training.",
      "Random covers a crucial parameter with more distinct values than grid at same budget.",
      "Bayesian surrogate plus acquisition balances promise and exploration for costly few-dimension trials.",
      "Documented space, budget, seed, and preserved test prevent validation tuning leakage.",
    ],
    glossary: [
      {
        term: "Hyperparameter",
        termAr: "المعامل الفائق",
        definition: {
          ar: "إعداد يختار قبل تدريب يحدد كيف يتعلم نموذج، كمعامل تعلم.",
          en: "Setting chosen before training deciding how a model learns, like learning rate.",
        },
      },
      {
        term: "Grid Search",
        termAr: "البحث الشبكي",
        definition: {
          ar: "تجربة تركيبات منتظمة من قيم محددة لكل معامل فائق.",
          en: "Trying regular combinations of specified values per hyperparameter.",
        },
      },
      {
        term: "Random Search",
        termAr: "البحث العشوائي",
        definition: {
          ar: "سحب تركيبات عشوائية من توزيعات محددة بميزانية تجارب ثابتة.",
          en: "Drawing random combinations from specified distributions at fixed trial budget.",
        },
      },
      {
        term: "Bayesian Optimization",
        termAr: "التحسين البايزي",
        definition: {
          ar: "بحث بنموذج بديل ودالة اقتناء يتعلم من تجارب سابقة مكلفة.",
          en: "Search with surrogate model and acquisition learning from costly past trials.",
        },
      },
      {
        term: "Acquisition Function",
        termAr: "دالة الاقتناء",
        definition: {
          ar: "قاعدة اختيار تجربة تالية توازن وعد أداء واستكشاف مجهول.",
          en: "Next-trial selection rule balancing performance promise and unknown exploration.",
        },
      },
    ],
    code: '# بحث عشوائي مبسطًا بميزانية معلنة وبذرة موثقة\nimport random\nrandom.seed(4)\n\ndef performance(x, y):\n    return -((x - 0.37) ** 2) - 0.001 * (y - 0.5) ** 2\n\nbest = max((performance(x := random.random(), y := random.random()), x)\n           for _ in range(100))\nprint(f"best performance={best[0]:.5f} at x={best[1]:.3f} trials=100")',
    quiz: [
      {
        questionAr: "بحث عشوائي يتفوق شبكيًا غالبًا عندما:",
        questionEn: "Random search usually beats grid when:",
        optionsAr: [
          "قليل من المعاملات حاسم فعلًا",
          "كل المعاملات مهمة بالتساوي تمامًا",
          "لا توجد ميزانية تجارب أصلًا",
          "التجارب بلا أي كلفة إطلاقًا",
        ],
        optionsEn: [
          "Few parameters are truly crucial",
          "All parameters matter exactly equally",
          "No trial budget exists at all",
          "Trials have absolutely no cost",
        ],
        answer: 0,
        explanationAr:
          "قيم مميزة كثيرة لمعامل حاسم بميزانية نفسها بدل تكرارها عبر أبعاد غير مهمة.",
        explanationEn:
          "Many distinct crucial-parameter values at same budget instead of repeating them across unimportant dimensions.",
      },
      {
        questionAr: "تحسين بايزي يختار تجربة تالية بواسطة:",
        questionEn: "Bayesian optimization chooses next trial via:",
        optionsAr: [
          "شبكة منتظمة ثابتة دائمًا",
          "نموذج بديل ودالة اقتناء توازن وعدًا واستكشافًا",
          "حذف نتائج تجارب سابقة كلها في كل مسألة وكل بيانات متاحة",
          "أكبر معدل تعلم متاح دائمًا",
        ],
        optionsEn: [
          "Always a fixed regular grid",
          "Surrogate model and acquisition balancing promise and exploration",
          "Deleting all past trial results in every problem and all available data",
          "Always the largest available learning rate",
        ],
        answer: 1,
        explanationAr:
          "بديل يتنبأ أداء وعدم يقين واقتناء يوازن استغلال واعد واستكشاف مجهول.",
        explanationEn:
          "Surrogate predicts performance and uncertainty; acquisition balances exploiting promising and exploring unknown.",
      },
      {
        questionAr: "معدل تعلم يبحث سليمًا على مقياس:",
        questionEn: "Learning rate is soundly searched on:",
        optionsAr: [
          "خطي بفواصل ضيقة جدًا",
          "ثابت قيمة واحدة لا تتغير",
          "لوغاريتمي بقيم متباعدة أضعافًا",
          "عشوائي بلا مدى معلن أصلًا بصورة مطلقة لا تقبل أي تقييد",
        ],
        optionsEn: [
          "Linear with very narrow intervals",
          "Fixed single unchanging value",
          "Log scale with fold-spaced values",
          "Random with no declared range at all in an absolute way allowing no qualification",
        ],
        answer: 2,
        explanationAr:
          "أثر ضربي يعني مراتب حجم متساوية أهمية، فأس لوغاريتمي منتظم توزيع صحيح.",
        explanationEn:
          "Multiplicative effect means equally important orders of magnitude; uniform log exponent is correct distribution.",
      },
      {
        questionAr: "ضبط مئات تجارب على تحقق واحد يسبب:",
        questionEn: "Tuning hundreds of trials on one validation set causes:",
        optionsAr: [
          "معاملات فائقة تتعلم ذاتيًا",
          "اختبارًا نهائيًا أنقى تلقائيًا في جميع الحالات الممكنة دائمًا",
          "بيانات أكثر بلا أي كلفة",
          "تحققًا يتحول تدريبًا مقنعًا متفائلًا",
        ],
        optionsEn: [
          "Hyperparameters learning themselves",
          "Automatically purer final test in all possible cases always",
          "More data at absolutely no cost",
          "Validation becoming optimistic disguised training",
        ],
        answer: 3,
        explanationAr:
          "اختيار أفضل مئات على تحقق واحد يفرط ملاءمته، فاختبار محفوظ حكم أخير صادق.",
        explanationEn:
          "Selecting best of hundreds on one validation overfits it; preserved test is honest final judge.",
      },
    ],
  },
  {
    slug: "capstone-compare-optimizers-report",
    titleAr:
      "المشروع الختامي (Capstone): تدريب ومقارنة محسنات على مسألة حقيقية وتقرير مهني",
    titleEn:
      "Capstone: Training and Comparing Optimizers on a Real Problem with a Professional Report",
    summaryAr:
      "المشروع الختامي يجمع الكورس كله: تصوغ مسألة حقيقية صغيرة، وتبني خط أساس، وتقارن محسنات وجداول وتنظيمًا وبحث معاملات فائقة ببروتوكول عادل، وتسلم تقريرًا مهنيًا بمعايير قبول قابلة للقياس وسلّم تقييم موزون من مئة نقطة.",
    summaryEn:
      "The capstone combines the whole course: formulate a small real problem, build a baseline, compare optimizers, schedules, regularization, and hyperparameter search under a fair protocol, and deliver a professional report with measurable acceptance criteria and a weighted 100-point rubric.",
    duration: "240 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: [
      "كل دروس الكورس من هدف وخسارة إلى قيود وتنظيم وبحث معاملات فائقة.",
    ],
    prerequisitesEn: [
      "All course lessons from objective and loss to constraints, regularization, and hyperparameter search.",
    ],
    objectivesAr: [
      "صياغة مسألة تحسين حقيقية صغيرة بهدف وقيود وبيانات تحقق منفصلة.",
      "بناء خط أساس بسيط قبل أي محسن متقدم ومقارنة كل تحسين به.",
      "مقارنة محسنات وجداول وتنظيم ببروتوكول عادل وميزانيات موثقة.",
      "بحث معاملات فائقة بميزانية معلنة دون تسرب تحقق.",
      "تسليم تقرير مهني بمعايير قبول قابلة للقياس وسلّم مئة نقطة.",
    ],
    objectivesEn: [
      "Formulate a small real optimization problem with objective, constraints, separate validation.",
      "Build a simple baseline before any advanced optimizer, comparing every improvement to it.",
      "Compare optimizers, schedules, and regularization under fair protocol and documented budgets.",
      "Search hyperparameters at declared budget without validation leakage.",
      "Deliver a professional report with measurable acceptance criteria and 100-point rubric.",
    ],
    explanationAr: [
      "مشروع ختامي محترم يبدأ صياغة لا كودًا: ما القرار؟ ما الهدف برقم واحد؟ ما القيود؟ ما بيانات تدريب وتحقق واختبار محفوظ؟ اختر مسألة حقيقية صغيرة قابلة إنجاز: تنبؤ أسعار أو طلب أو استهلاك طاقة ببيانات تولدها ببذرة موثقة أو تجمعها صغيرة نظيفة، ونموذج انحدار أو شبكة صغيرة من الصفر. خط أساس بسيط — متوسط هدف أو انحدار خطي بلا تنظيم — يثبت قبل أي تعقيد، فكل تحسين لاحق يقاس ضده لا ضد فراغ يضخم الإنجاز.",
      "ثم سباق منضبط: نزول بسيط وSGD بزخم وآدم، وجدول ثابت مقابل متناقص، وتنظيم بقوى مجربة، وبحث معاملات فائقة عشوائي أو بايزي حدسي بميزانية معلنة. بروتوكول مكتوب قبل نتائج وميزانيتا تحديث وحساب وضبط موثق لكل طرف وبذور متعددة إن أمكن. لا تنس دروس قيود: حد زمن استدلال أو حجم نموذج قيد صريح يحكم قبول حل، وسعر ظلي أو KKT حيث ينطبق. تقريرك يربط كل اختيار درسًا تعلمته بدليل رقمي من تجربتك لا بسمعة طريقة.",
      "معايير قبول قابلة للقياس تعني عتبات رقمية معلنة: تحسن تحقق عن خط أساس بنسبة محددة، وكلفة تدريب ضمن ميزانية، وقيد زمن أو حجم محقق، وإعادة إنتاج ببذرة موثقة. وسلّم تقييم موزون من مئة نقطة في جدول الدرس يوزع درجات صياغة وبروتوكول وتجارب وتحليل وتقرير، فتعرف أين تذهب نقاطك قبل تسليم لا بعده. مشروع بلا معايير مسبقة قصة، وبمعايير وسلّم هندسة قابلة حكم وتحسين.",
    ],
    explanationEn: [
      "A respectable capstone starts with formulation, not code: what decision? What one-number objective? What constraints? What training, validation, and preserved test data? Choose a small achievable real problem: predicting prices, demand, or energy use with seed-documented generated or small clean collected data, regression or small network from scratch. A simple baseline — target mean or unregularized linear regression — establishes before any complexity, every later improvement measured against it, not against a void inflating achievement.",
      "Then a disciplined race: plain descent, momentum SGD, Adam; constant versus decaying schedule; regularization at tried strengths; random or intuitive Bayesian hyperparameter search at declared budget. Protocol written before results, update and compute budgets, documented tuning per side, multiple seeds if possible. Do not forget constraint lessons: inference-time or model-size limit as explicit constraint governing solution acceptance, shadow price or KKT where applicable. Your report ties every choice to a lesson learned with numeric evidence from your experiment, not method reputation.",
      "Measurable acceptance criteria mean declared numeric thresholds: validation improvement over baseline by a specified ratio, training cost within budget, time or size constraint satisfied, reproducibility at documented seed. A weighted 100-point rubric in the lesson table distributes marks across formulation, protocol, experiments, analysis, and report, so you know where points go before submission, not after. A project without prior criteria is a story; with criteria and rubric it is judgeable, improvable engineering.",
    ],
    sections: [
      {
        title: {
          ar: "صياغة وخط أساس وبيانات منفصلة (Formulation, Baseline, Separate Data)",
          en: "Formulation, Baseline, Separate Data",
        },
        paragraphs: {
          ar: [
            "اكتب صياغتك صفحة واحدة قبل كود: قرار وهدف وقيود وبيانات ومقياس حكم وميزانية. ولّد أو اجمع بيانات ببذرة ومصدر موثقين، وافصل تدريبًا وتحققًا واختبارًا محفوظًا لا يلمس إلا حكمًا أخيرًا. ابن خط أساس متوسط هدف وانحدارًا بسيطًا واطبع خسائر تحققهما، فهما عتبة أي ادعاء تحسين لاحق. نموذج متقدم لا يهزم خط أساس بسيطًا بتحقق منفصل مشروع لم ينجح مهما تعقدت محسناته، واكتشاف ذلك مبكرًا فضيلة لا فضيحة.",
            "في كود الدرس هيكل مشروع مبسط: بيانات موثقة بذرة، وخط أساس متوسط، وانحدار آدم منظّم، وخسائر تدريب وتحقق واختبار محفوظ أخيرًا. استبدل بياناته ومسألته بمسألتك محافظًا على هيكل فصل وبروتوكول وحكم. لا تبدأ سباق محسنات قبل خط أساس مطبوع؛ ترتيب العمل نفسه جزء من احترافية تقريرك ودرجات سلّمك.",
          ],
          en: [
            "Write your formulation one page before code: decision, objective, constraints, data, judging metric, budget. Generate or collect data with documented seed and source, separating training, validation, and preserved test touched only for final judgment. Build target-mean and simple-regression baselines printing validation losses; they threshold any later improvement claim. An advanced model not beating a simple baseline on separate validation is a failed project however complex its optimizers, and discovering that early is virtue, not scandal.",
            "Lesson code is a miniature project skeleton: seed-documented data, mean baseline, regularized Adam regression, training, validation, and finally preserved test losses. Replace its data and problem with yours keeping separation, protocol, and judgment structure. Never start an optimizer race before a printed baseline; work order itself is part of report professionalism and rubric marks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# هيكل مشروع ختامي مبسط: خط أساس ثم نموذج منظّم وحكم محفوظ\nimport random, math\nrandom.seed(123)\ntrue_w = [1.5, -0.8, 0.0]\n\ndef make_data(count):\n    rows = []\n    for _ in range(count):\n        x = [random.gauss(0, 1) for _ in range(3)]\n        y = sum(wi * xi for wi, xi in zip(true_w, x)) + random.gauss(0, 0.4)\n        rows.append((x, y))\n    return rows\n\ntrain, validation, test = make_data(120), make_data(60), make_data(60)\n\ndef loss(w, b, data):\n    return sum((sum(wi * xi for wi, xi in zip(w, x)) + b - y) ** 2\n               for x, y in data) / len(data)\n\n# خط أساس: تنبؤ بمتوسط هدف التدريب دائمًا\nmean_y = sum(y for _, y in train) / len(train)\nbaseline = sum((mean_y - y) ** 2 for _, y in validation) / len(validation)\nprint(f"mean baseline validation loss={baseline:.4f}")\n\n# نموذج آدم منظّم L2 من الصفر\nparams = [0.0, 0.0, 0.0, 0.0]  # ثلاثة أوزان وانحياز\nm, v = [0.0] * 4, [0.0] * 4\nfor t in range(1, 401):\n    grad = [0.0] * 4\n    for x, y in train:\n        error = sum(params[i] * x[i] for i in range(3)) + params[3] - y\n        for i in range(3):\n            grad[i] += 2 * x[i] * error / len(train)\n        grad[3] += 2 * error / len(train)\n    for i in range(3):\n        grad[i] += 2 * 0.01 * params[i]  # تنظيم L2 بقوة 0.01\n    m = [0.9 * mi + 0.1 * gi for mi, gi in zip(m, grad)]\n    v = [0.999 * vi + 0.001 * gi * gi for vi, gi in zip(v, grad)]\n    params = [p - 0.05 * (mi / (1 - 0.9 ** t))\n              / (math.sqrt(vi / (1 - 0.999 ** t)) + 1e-8)\n              for p, mi, vi in zip(params, m, v)]\nw, b = params[:3], params[3]\nprint(f"adam+l2 train={loss(w, b, train):.4f} "\n      f"validation={loss(w, b, validation):.4f}")\nprint(f"preserved test loss (final judgment only)={loss(w, b, test):.4f}")',
          explanation: {
            ar: "بيانات موثقة بذرة منفصلة تدريبًا وتحققًا واختبارًا محفوظًا، وخط أساس متوسط يطبع أولًا، ثم آدم منظّم L2 أربعمئة خطوة. قارن تحقق نموذج بخط أساس، ولا تنظر اختبارًا محفوظًا إلا حكمًا أخيرًا بعد قراراتك كلها.",
            en: "Seed-documented data separated into training, validation, preserved test; mean baseline printed first, then L2-regularized Adam four hundred steps. Compare model validation against baseline, looking at preserved test only as final judgment after all decisions.",
          },
          expectedOutput:
            "mean baseline validation loss=3.1137\nadam+l2 train=0.1317 validation=0.1681\npreserved test loss (final judgment only)=0.1584",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "اختبار محفوظ يلمس مرة أخيرة (Preserved Test Touched Once, Last)",
            en: "Preserved Test Touched Once, Last",
          },
          body: {
            ar: "كل نظر إلى اختبار أثناء ضبط يحوله تحققًا مقنعًا ويفسد حكمه الأخير. قرر كل شيء بتحقق، ثم افتح اختبارًا مرة واحدة ووثّق نتيجته مهما كانت.",
            en: "Every test look during tuning turns it into disguised validation ruining final judgment. Decide everything by validation, then open test once documenting its result whatever it is.",
          },
        },
      },
      {
        title: {
          ar: "سباق وتقرير وسلّم مئة نقطة (Race, Report, and 100-Point Rubric)",
          en: "Race, Report, and 100-Point Rubric",
        },
        paragraphs: {
          ar: [
            "شغّل سباقك ببروتوكول مكتوب: طرق وجداول وتنظيم وبحث معاملات بميزانيات موثقة وبذور متعددة إن أمكن، وجدول مقارنة واحد يجمع ضبطًا وكلفة وخسارة تحقق لكل طرف. حلل لا تصف فقط: لماذا فاز فائز؟ أي قيد كلف أكثر؟ أين انكسرت طريقة ولماذا؟ ما تجربة تالية لو زادت ميزانية؟ تحليل يربط أرقامًا بدروس كورس — انحناء وضجيج وتكييف وقيود وتنظيم — هو ما يميز تقرير مهندس عن جدول نتائج صامت.",
            "سلّم تقريرك بمعايير قبول معلنة قبل نتائج وسلّم موزون تعرفه سلفًا: صياغة وبروتوكول وتجارب وتحليل وإعادة إنتاج وتقرير. قيّم نفسك بالسلّم قبل تسليم واصلح أضعف بند أولًا؛ سلّم شفاف أداة تحسين ذاتي لا حكم خارجي فقط. واختم بحدود تعميم صريحة وتجربة تالية مقترحة بميزانيتها، فمشروع يعرف حدوده وخطوته التالية مشروع مهني مكتمل.",
          ],
          en: [
            "Run your race under written protocol: methods, schedules, regularization, hyperparameter search at documented budgets, multiple seeds if possible, one comparison table gathering tuning, cost, and validation loss per side. Analyze, do not merely describe: why did the winner win? Which constraint cost most? Where did a method break and why? What next experiment if budget grows? Analysis tying numbers to course lessons — curvature, noise, adaptation, constraints, regularization — distinguishes an engineer's report from a silent results table.",
            "Submit your report with acceptance criteria declared before results and a weighted rubric known ahead: formulation, protocol, experiments, analysis, reproducibility, report. Grade yourself by the rubric before submission fixing weakest item first; a transparent rubric is a self-improvement tool, not only external judgment. Close with explicit generalization limits and a proposed next experiment with its budget; a project knowing its limits and next step is a complete professional project.",
          ],
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع الختامي من مئة نقطة (Capstone 100-Point Rubric)",
            en: "Capstone 100-Point Rubric",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل استحقاق كامل"],
            en: ["Item", "Points", "Full-credit evidence"],
          },
          rows: [
            {
              cellsAr: [
                "صياغة وخط أساس",
                "20",
                "هدف وقيود وبيانات منفصلة وخط أساس مطبوع قبل سباق",
              ],
              cellsEn: [
                "Formulation and baseline",
                "20",
                "Objective, constraints, separate data, baseline printed before race",
              ],
            },
            {
              cellsAr: [
                "بروتوكول عادل",
                "20",
                "ميزانيات وضبط موثق وبذور ومعيار فوز مكتوب سلفًا",
              ],
              cellsEn: [
                "Fair protocol",
                "20",
                "Budgets, documented tuning, seeds, pre-written winning criterion",
              ],
            },
            {
              cellsAr: [
                "تجارب مقارنة",
                "25",
                "محسنات وجداول وتنظيم وبحث معاملات بجدول مقارنة مكتمل",
              ],
              cellsEn: [
                "Comparison experiments",
                "25",
                "Optimizers, schedules, regularization, hyperparameter search, complete table",
              ],
            },
            {
              cellsAr: [
                "تحليل وقيود",
                "20",
                "تفسير فائز وانكسارات وسعر قيود وحدود تعميم صريحة",
              ],
              cellsEn: [
                "Analysis and constraints",
                "20",
                "Winner and failure explanation, constraint price, explicit limits",
              ],
            },
            {
              cellsAr: [
                "تقرير وإعادة إنتاج",
                "15",
                "أرقام قابلة إعادة تشغيل ببذرة موثقة واختبار محفوظ أخير",
              ],
              cellsEn: [
                "Report and reproducibility",
                "15",
                "Rerunnable numbers at documented seed, preserved final test",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "معايير قبول قابلة للقياس (Measurable Acceptance Criteria)",
          en: "Measurable Acceptance Criteria",
        },
        headers: {
          ar: ["المعيار", "عتبة مثال تعلنها سلفًا", "دليل"],
          en: ["Criterion", "Example threshold declared ahead", "Evidence"],
        },
        rows: [
          {
            cellsAr: [
              "تحسن عن خط أساس",
              "خسارة تحقق أقل بخمسين بالمئة على الأقل",
              "رقما خط أساس ونموذج مطبوعان",
            ],
            cellsEn: [
              "Baseline improvement",
              "Validation loss at least fifty percent lower",
              "Printed baseline and model numbers",
            ],
          },
          {
            cellsAr: [
              "كلفة ضمن ميزانية",
              "تجارب وخطوات لا تتجاوز معلنًا",
              "عدّ تجارب وتقييمات موثق",
            ],
            cellsEn: [
              "Cost within budget",
              "Trials and steps not exceeding declared",
              "Documented trial and evaluation counts",
            ],
          },
          {
            cellsAr: [
              "قيد محقق",
              "زمن أو حجم نموذج ضمن حد معلن",
              "قياس قيد مطبوع بجانب أداء",
            ],
            cellsEn: [
              "Constraint satisfied",
              "Model time or size within declared limit",
              "Printed constraint measurement beside performance",
            ],
          },
          {
            cellsAr: [
              "إعادة إنتاج",
              "بذرة موثقة تعيد أرقامًا حرفية",
              "تشغيل ثانٍ مطابق موثق",
            ],
            cellsEn: [
              "Reproducibility",
              "Documented seed returns literal numbers",
              "Documented identical second run",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "سباق قبل خط أساس (Race Before Baseline)",
          en: "Race Before Baseline",
        },
        body: {
          ar: "تحسين بلا خط أساس ادعاء بلا مرجع قد يخفي نموذجًا لا يهزم متوسطًا بسيطًا. خط أساس مطبوع أولًا دائمًا.",
          en: "Improvement without baseline is claim without reference possibly hiding a model not beating a simple mean. Printed baseline first, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "لمس اختبار أثناء ضبط (Touching Test During Tuning)",
          en: "Touching Test During Tuning",
        },
        body: {
          ar: "كل نظرة اختبار أثناء قرارات تفسد حكمه الأخير وتحوله تحققًا مقنعًا. قرارات بتحقق واختبار مرة أخيرة واحدة.",
          en: "Every test look during decisions ruins final judgment turning it into disguised validation. Decisions by validation, test once last.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "جدول نتائج بلا تحليل (Results Table Without Analysis)",
          en: "Results Table Without Analysis",
        },
        body: {
          ar: "أرقام صامتة لا تعلم ولا تقنع. فسّر فائزًا وانكسارات وقيودًا وحدودًا وخطوة تالية مربوطة بدروس وأدلة.",
          en: "Silent numbers neither teach nor persuade. Explain winner, failures, constraints, limits, and next step tied to lessons and evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قيّم نفسك بالسلّم (Grade Yourself by the Rubric)",
          en: "Grade Yourself by the Rubric",
        },
        prompt: {
          ar: "اكتب جدول تقييم ذاتي لبنود السلّم الخمسة بدرجات متوقعة ودليل كل درجة، وحدد أضعف بند وخطة إصلاحه قبل تسليم.",
          en: "Write a self-grading table for the five rubric items with expected scores and evidence per score, identifying weakest item and its fix plan before submission.",
        },
        hint: {
          ar: "اجمع نقاط بنود وتحقق أنها مئة تمامًا.",
          en: "Sum item points verifying exactly one hundred.",
        },
        solution: {
          language: "python",
          code: 'rubric = {\n    "formulation_baseline": 20,\n    "fair_protocol": 20,\n    "experiments": 25,\n    "analysis_constraints": 20,\n    "report_reproducibility": 15,\n}\nprint("total points:", sum(rubric.values()))\nfor item, points in rubric.items():\n    print(f"{item}: /{points}  evidence: ______  self-score: ______")',
          explanation: {
            ar: "سلّم مجموع مئة نقطة يطبع بنوده لتقييم ذاتي موثق بدليل لكل درجة، فتصلح أضعف بند قبل تسليم لا بعده.",
            en: "A hundred-point rubric prints its items for evidence-documented self-grading, fixing weakest item before submission not after.",
          },
        },
      },
      {
        title: {
          ar: "معيار قبول رقمي (Numeric Acceptance Criterion)",
          en: "Numeric Acceptance Criterion",
        },
        prompt: {
          ar: "صغ معيار قبول مشروعك رقميًا: تحسن تحقق عن خط أساس بنسبة وكلفة قصوى وقيد واحد، واطبعه قالبًا قابل فحص آليًا.",
          en: "Formulate your project acceptance criterion numerically: validation improvement ratio over baseline, maximum cost, one constraint, print it as an automatically checkable template.",
        },
        hint: {
          ar: "احسب نسبة تحسن واجمع شروطًا بعملية منطقية واحدة.",
          en: "Compute improvement ratio combining conditions in one logical operation.",
        },
        solution: {
          language: "python",
          code: 'def accepted(baseline_loss, validation_loss, trials, budget, constraint_ok):\n    improvement = (baseline_loss - validation_loss) / baseline_loss\n    return improvement >= 0.5 and trials <= budget and constraint_ok\n\nprint("example accepted:", accepted(2.0, 0.8, 40, 50, True))\nprint("example rejected:", accepted(2.0, 1.5, 40, 50, True))',
          explanation: {
            ar: "معيار مركب قابل فحص آليًا: تحسن خمسين بالمئة وكلفة ضمن ميزانية وقيد محقق، بلا عبارات انطباعية غامضة.",
            en: "Composite automatically checkable criterion: fifty percent improvement, cost within budget, constraint satisfied, no vague impression phrases.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي صياغة وخط أساس قبل سباق محسنات متقدمة.",
      "بروتوكول عادل وميزانيات موثقة واختبار محفوظ حكم أخير صادق.",
      "معايير قبول رقمية معلنة سلفًا وسلّم مئة نقطة شفاف.",
      "تحليل يربط أرقامًا بدروس انحناء وضجيج وتكييف وقيود وتنظيم.",
    ],
    takeawaysEn: [
      "Capstone is formulation and baseline before advanced optimizer race.",
      "Fair protocol, documented budgets, preserved test as honest final judge.",
      "Numeric acceptance criteria declared ahead and transparent 100-point rubric.",
      "Analysis ties numbers to curvature, noise, adaptation, constraint, and regularization lessons.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع جامع يطبق دروس كورس كله على مسألة حقيقية بتقرير مهني.",
          en: "Integrating project applying a whole course to a real problem with professional report.",
        },
      },
      {
        term: "Baseline",
        termAr: "خط الأساس",
        definition: {
          ar: "حل بسيط مرجعي يقاس ضده كل تحسين لاحق بتحقق منفصل.",
          en: "Simple reference solution against which every later improvement is measured on separate validation.",
        },
      },
      {
        term: "Acceptance Criteria",
        termAr: "معايير القبول",
        definition: {
          ar: "عتبات رقمية معلنة سلفًا تحسم نجاح مشروع قابلة فحص آليًا.",
          en: "Pre-declared numeric thresholds deciding project success, automatically checkable.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلّم التقييم",
        definition: {
          ar: "توزيع نقاط موزون على بنود عمل يعرف قبل تسليم ويوجه تحسينًا.",
          en: "Weighted point distribution over work items known before submission guiding improvement.",
        },
      },
      {
        term: "Preserved Test Set",
        termAr: "مجموعة اختبار محفوظة",
        definition: {
          ar: "بيانات لا تلمس أثناء ضبط تحكم أخيرًا مرة واحدة بصدق.",
          en: "Data untouched during tuning judging finally once honestly.",
        },
      },
    ],
    code: '# مشروع ختامي مبسطًا: خط أساس وحكم رقمي\nimport random\nrandom.seed(123)\ndata = []\nfor _ in range(180):\n    x = [random.gauss(0, 1) for _ in range(3)]\n    data.append((x, 1.5 * x[0] - 0.8 * x[1] + random.gauss(0, 0.4)))\ntrain, validation = data[:120], data[120:]\nmean_y = sum(y for _, y in train) / len(train)\nbaseline = sum((mean_y - y) ** 2 for _, y in validation) / len(validation)\nprint(f"mean baseline validation loss={baseline:.4f}")\nprint("beat this by declared margin before claiming success")',
    quiz: [
      {
        questionAr: "مشروع ختامي محترم يبدأ قبل سباق محسنات بـ:",
        questionEn: "A respectable capstone begins before optimizer race with:",
        optionsAr: [
          "صياغة وخط أساس بسيط مطبوع",
          "أكبر شبكة ممكنة فورًا",
          "لمس اختبار محفوظ مرارًا دون أي استثناء يذكر أبدًا",
          "حذف قيود مسألة كلها",
        ],
        optionsEn: [
          "Formulation and printed simple baseline",
          "Largest possible network immediately",
          "Touching preserved test repeatedly without any exception ever",
          "Deleting all problem constraints",
        ],
        answer: 0,
        explanationAr:
          "هدف وقيود وبيانات منفصلة وخط أساس مرجع قبل أي تعقيد أو ادعاء تحسين.",
        explanationEn:
          "Objective, constraints, separate data, and reference baseline before any complexity or improvement claim.",
      },
      {
        questionAr: "مجموعة اختبار محفوظة تلمس سليمًا:",
        questionEn: "A preserved test set is soundly touched:",
        optionsAr: [
          "بعد كل تجربة ضبط مباشرة",
          "مرة أخيرة واحدة بعد كل قرارات تحقق",
          "قبل بناء خط أساس أصلًا",
          "كلما بدت نتائج تحقق محبطة مهما كانت طبيعة المسألة المدروسة",
        ],
        optionsEn: [
          "Immediately after every tuning trial",
          "Once last after all validation decisions",
          "Before building a baseline at all",
          "Whenever validation results look disappointing whatever the studied problem's nature",
        ],
        answer: 1,
        explanationAr:
          "لمس متكرر يحولها تحققًا مقنعًا ويفسد حكمًا أخيرًا صادقًا على تعميم.",
        explanationEn:
          "Repeated touching turns it into disguised validation ruining honest final generalization judgment.",
      },
      {
        questionAr: "معيار قبول قابل للقياس يعني عتبة:",
        questionEn: "Measurable acceptance criterion means a threshold:",
        optionsAr: [
          "انطباعية يقررها مزاج قارئ",
          "سرية لا تعلن إلا بعد تسليم",
          "رقمية معلنة سلفًا قابلة فحص وإعادة إنتاج",
          "متغيرة بعد رؤية نتائج دائمًا في كل مسألة وكل بيانات متاحة",
        ],
        optionsEn: [
          "Impressionistic decided by reader mood",
          "Secret undeclared until after submission",
          "Numeric pre-declared, checkable and reproducible",
          "Always changing after seeing results in every problem and all available data",
        ],
        answer: 2,
        explanationAr: "رقم معلن سلفًا يحسم نجاحًا بلا تحريك خط نهاية بعد نتائج.",
        explanationEn:
          "A pre-declared number decides success without moving finish line after results.",
      },
      {
        questionAr: "سلّم مئة نقطة شفاف يفيد طالبًا لأنه:",
        questionEn:
          "A transparent 100-point rubric helps a student because it:",
        optionsAr: [
          "يخفي أين تذهب درجاته تمامًا بصورة مطلقة لا تقبل أي تقييد",
          "يضمن نجاحًا بلا أي عمل",
          "يلغي حاجة تقرير مكتوب أصلًا",
          "يوجه إصلاح أضعف بند قبل تسليم",
        ],
        optionsEn: [
          "Completely hides where marks go in an absolute way allowing no qualification",
          "Guarantees success without any work",
          "Removes need for written report at all",
          "Guides fixing weakest item before submission",
        ],
        answer: 3,
        explanationAr:
          "معرفة توزيع نقاط سلفًا تجعل سلّمًا أداة تحسين ذاتي لا حكمًا خارجيًا فقط.",
        explanationEn:
          "Knowing point distribution ahead makes rubric a self-improvement tool, not only external judgment.",
      },
    ],
  },
];
