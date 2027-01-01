import type { CourseLesson } from "@/data/course-types";

export const dataScienceUnit3Lessons: CourseLesson[] = [
  {
    slug: "feature-engineering-pipelines-validation",
    titleAr:
      "هندسة الخصائص وخطوط المعالجة (Features & Pipelines): تحويل خام إلى إشارة نظيفة",
    titleEn:
      "Feature engineering and pipelines: turning raw data into clean signal",
    summaryAr:
      "خصائص من تاريخ ونص وفئات، ترميز وتقييس، خط معالجة يمنع التسرب، وتحقق متقاطع يقدر الأداء بثبات.",
    summaryEn:
      "Features from dates, text, and categories, encoding and scaling, pipelines preventing leakage, and cross-validation estimating performance stably.",
    duration: "100 دقيقة",
    source: "https://scikit-learn.org/stable/modules/compose.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «التجميع وتقليل الأبعاد (Clustering & PCA): اكتشاف شرائح بلا تسميات». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 15 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Clustering and dimensionality reduction: discovering segments without labels”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 15 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "اشتقاق خصائص مفيدة من تاريخ وسلوك.",
      "ترميز فئات بلا فرض ترتيب وهمي.",
      "بناء خط معالجة يركّب على التدريب فقط.",
      "تقدير أداء بتحقق متقاطع متعدد الطيات.",
      "اختيار خصائص بلا تسرب من الهدف.",
    ],
    objectivesEn: [
      "Derive useful features from dates and behaviour.",
      "Encode categories without imposing fake order.",
      "Build a pipeline fitted on training only.",
      "Estimate performance with multi-fold cross-validation.",
      "Select features without target leakage.",
    ],
    explanationAr: [
      "هندسة الخصائص (Feature Engineering) تحويل خام لإشارة: من تاريخ طلب نشتق يوم أسبوع وشهرًا وحداثة آخر شراء، ومن سلوك نشتق معدل شراء. نموذج بسيط بخصائص ذكية يهزم معقدًا بخام أعمى غالبًا.",
      "ترميز الفئات: ترميز أحادي (One-Hot) عمود لكل مدينة بلا ترتيب، وترميز رقمي 1,2,3 يفرض ترتيبًا وهميًا على مدن لا ترتيب لها. للفئات كثيرة القيم حلول أخرى كتجميع نادر في أخرى.",
      "خط المعالجة (Pipeline) سلسلة خطوات تعويض وترميز وتقييس ونموذج تُركّب معًا على التدريب وتطبق كما هي على الجديد، فيمنع تسربًا واختلاف معالجة بين تدريب ونشر.",
      "التحقق المتقاطع (Cross-Validation) تقسيم التدريب طيات متعددة: ندرب على بعضها ونختبر على الباقي بالتناوب، فيقدر الأداء بمتوسط وانتشار لا بتقسيم واحد محظوظ.",
    ],
    explanationEn: [
      "Feature engineering turns raw data into signal: from an order date derive weekday, month, and recency of last purchase; from behaviour derive purchase rate. A simple model with smart features often beats a complex one on blind raw data.",
      "Category encoding: one-hot gives a column per city with no order; numeric 1,2,3 imposes fake order on unordered cities. High-cardinality categories need other handling such as grouping rare into other.",
      "A pipeline chains imputation, encoding, scaling, and model fitted together on training and applied identically to new data, preventing leakage and train-serve processing mismatch.",
      "Cross-validation splits training into folds: train on some, test on the rest in rotation, estimating performance with mean and spread instead of one lucky split.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "من تاريخ واحد نشتق يوم الأسبوع والشهر كخصائص.",
            "شرح الأسطر بالترتيب: (1) datetime وحدة تواريخ وdate يبني تاريخًا. (2) طلب في 28 ديسمبر 2026. (3) weekday يعطي 0 للاثنين حتى 6 للأحد. (4) month يعطي الشهر 12 خاصية موسمية.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "From one date derive weekday and month as features.",
            "Line by line: (1) datetime is the dates module; date builds a date. (2) An order on 28 December 2026. (3) weekday gives 0 for Monday to 6 for Sunday. (4) month gives 12, a seasonal feature.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from datetime import date\n\norder = date(2026, 12, 28)\nprint(order.weekday())\nprint(order.month)",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "0\n12",
        },
      },
      {
        title: {
          ar: "ترميز وتقييس بلا ترتيب وهمي",
          en: "Encoding and scaling without fake order",
        },
        paragraphs: {
          ar: [
            "مدن القاهرة والجيزة والإسكندرية بترميز 1 و2 و3 توحي أن الإسكندرية أكبر من القاهرة؛ الأحادي أعمدة صفر وواحد بلا ترتيب. أشجار القرار تتحمل ترميزات أكثر لكن المعنى يبقى.",
            "التقييس لخوارزميات مسافة وانحدار منتظم مهم، وللأشجار غالبًا غير لازم. اعرف حساسية نموذجك قبل خطوات زائدة.",
          ],
          en: [
            "Cities encoded 1, 2, 3 imply Alexandria exceeds Cairo; one-hot columns of zero and one carry no order. Trees tolerate more encodings, but meaning remains.",
            "Scaling matters for distance algorithms and regularised regression, usually unnecessary for trees. Know your model's sensitivities before extra steps.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\n\ndf = pd.DataFrame({"city": ["Cairo", "Giza", "Cairo"]})\nprint(pd.get_dummies(df["city"]).astype(int).values.tolist())',
          explanation: {
            ar: "ترميز أحادي لمدينتين.",
            en: "One-hot encoding for two cities.",
          },
          expectedOutput: "[[1, 0], [0, 1], [1, 0]]",
        },
      },
      {
        title: {
          ar: "تحقق متقاطع وخط معالجة",
          en: "Cross-validation and pipelines",
        },
        paragraphs: {
          ar: [
            "خمس طيات تعطي خمسة تقديرات أداء؛ متوسطها وانتشارها أصدق من تقسيم واحد. انتشار واسع يعني أداء غير مستقر يحتاج بيانات أو بساطة.",
            "داخل كل طية تُركّب المعالجة على طيات التدريب فقط؛ خط معالجة واحد يضمن ذلك تلقائيًا بدل انضباط يدوي ينسى.",
          ],
          en: [
            "Five folds give five performance estimates; their mean and spread are honester than one split. Wide spread means unstable performance needing data or simplicity.",
            "Inside each fold, preprocessing fits training folds only; one pipeline guarantees this automatically instead of forgettable manual discipline.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "scores = [0.82, 0.79, 0.85, 0.80, 0.84]\nmean = sum(scores) / len(scores)\nprint(round(mean, 3))\nprint(round(max(scores) - min(scores), 3))",
          explanation: {
            ar: "متوسط ومدى درجات طيات.",
            en: "Mean and range of fold scores.",
          },
          expectedOutput: "0.82\n0.06",
        },
        table: {
          title: {
            ar: "قرار: معالجة خاصية",
            en: "Decision: feature treatment",
          },
          headers: {
            ar: ["الحالة", "المعالجة", "لماذا"],
            en: ["Case", "Treatment", "Why"],
          },
          rows: [
            {
              cellsAr: ["مدن بلا ترتيب", "ترميز أحادي", "لا ترتيب وهمي"],
              cellsEn: [
                "Unordered cities",
                "One-hot encoding",
                "No fake order",
              ],
            },
            {
              cellsAr: ["مستوى تعليم مرتب", "ترميز ترتيبي واعٍ", "ترتيب حقيقي"],
              cellsEn: [
                "Ordered education level",
                "Conscious ordinal encoding",
                "Real order",
              ],
            },
            {
              cellsAr: [
                "ميزات لمسافة أو انحدار منتظم",
                "تقييس",
                "مقاييس موحدة",
              ],
              cellsEn: [
                "Features for distance or regularised regression",
                "Scaling",
                "Unified scales",
              ],
            },
            {
              cellsAr: ["فئات نادرة كثيرة", "تجميع نادر في أخرى", "تقليل ضجيج"],
              cellsEn: [
                "Many rare categories",
                "Group rare into other",
                "Reduce noise",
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
          ar: "ترميز مدن بأرقام مرتبة",
          en: "Encoding cities as ordered numbers",
        },
        body: {
          ar: "النموذج يقرأ ترتيبًا غير موجود.",
          en: "Model reads a non-existent order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "معالجة قبل التقسيم",
          en: "Preprocessing before splitting",
        },
        body: {
          ar: "تسرب من الاختبار للتدريب يفائل الأداء.",
          en: "Test-to-train leakage flatters performance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تقسيم واحد محظوظ",
          en: "One lucky split",
        },
        body: {
          ar: "تقدير متقلب؛ تحقق متقاطع أثبت.",
          en: "Volatile estimate; cross-validation is steadier.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خاصية حداثة",
          en: "Exercise 1: recency feature",
        },
        prompt: {
          ar: "آخر شراء قبل 5 أيام واليوم مرجع: خاصية حداثة؟",
          en: "Last purchase 5 days ago, today reference: recency feature?",
        },
        requirements: {
          ar: ["أيام منذ آخر شراء."],
          en: ["Days since last purchase."],
        },
        hint: {
          ar: "الفرق بالأيام.",
          en: "Difference in days.",
        },
        solution: {
          language: "python",
          code: "from datetime import date\n\nlast = date(2026, 12, 23)\ntoday = date(2026, 12, 28)\nprint((today - last).days)",
          explanation: {
            ar: "حداثة 5 أيام.",
            en: "Recency 5 days.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: متوسط طيات",
          en: "Exercise 2: fold mean",
        },
        prompt: {
          ar: "احسب متوسط درجات [0.8, 0.9, 0.85].",
          en: "Mean of scores [0.8, 0.9, 0.85].",
        },
        requirements: {
          ar: ["مجموع على عدد."],
          en: ["Sum over count."],
        },
        hint: {
          ar: "2.55 على 3.",
          en: "2.55 over 3.",
        },
        solution: {
          language: "python",
          code: "scores = [0.8, 0.9, 0.85]\nprint(round(sum(scores) / len(scores), 3))",
          explanation: {
            ar: "المتوسط 0.85.",
            en: "Mean is 0.85.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خصائص ذكية تهزم تعقيدًا أعمى غالبًا.",
      "أحادي لفئات بلا ترتيب.",
      "خط معالجة يمنع تسربًا واختلاف نشر.",
      "تحقق متقاطع تقدير بمتوسط وانتشار.",
      "كل خاصية تسأل: تعرف لحظة التنبؤ؟",
    ],
    takeawaysEn: [
      "Smart features often beat blind complexity.",
      "One-hot for unordered categories.",
      "Pipelines prevent leakage and serve mismatch.",
      "Cross-validation estimates with mean and spread.",
      "Every feature asks: known at prediction time?",
    ],
    glossary: [
      {
        term: "Feature engineering",
        termAr: "هندسة خصائص",
        definition: {
          ar: "اشتقاق إشارات مفيدة من خام.",
          en: "Deriving useful signals from raw data.",
        },
      },
      {
        term: "One-hot encoding",
        termAr: "ترميز أحادي",
        definition: {
          ar: "عمود صفر وواحد لكل فئة.",
          en: "Zero-one column per category.",
        },
      },
      {
        term: "Pipeline",
        termAr: "خط معالجة",
        definition: {
          ar: "سلسلة معالجة ونموذج تركب معًا.",
          en: "Chain of preprocessing and model fitted together.",
        },
      },
      {
        term: "Cross-validation",
        termAr: "تحقق متقاطع",
        definition: {
          ar: "طيات متناوبة لتقدير أداء ثابت.",
          en: "Rotating folds for stable performance estimation.",
        },
      },
      {
        term: "Recency",
        termAr: "حداثة",
        definition: {
          ar: "أيام منذ آخر حدث مهم.",
          en: "Days since last important event.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — date features\nfrom datetime import date\n\norder = date(2026, 12, 28)\nprint(order.weekday())\nprint(order.month)",
    quiz: [
      {
        questionAr: "مدن مرمزة 1 و2 و3 لنموذج خطي. الخلل؟",
        questionEn: "Cities encoded 1,2,3 for a linear model. Flaw?",
        optionsAr: [
          "أعمدة كثيرة",
          "تقييس زائد",
          "ترتيب وهمي لا معنى له",
          "لا خلل",
        ],
        optionsEn: [
          "Too many columns",
          "Excess scaling",
          "Meaningless fake order",
          "No flaw",
        ],
        answer: 2,
        explanationAr: "المدن لا ترتيب عددي لها.",
        explanationEn: "Cities have no numeric order.",
      },
      {
        questionAr: "تقييس كل البيانات قبل تقسيم تدريب واختبار. المشكلة؟",
        questionEn: "Scaling all data before train-test split. Problem?",
        optionsAr: [
          "سرعة",
          "أعمدة أقل",
          "لا مشكلة",
          "تسرب معلومات الاختبار للتدريب",
        ],
        optionsEn: [
          "Speed",
          "Fewer columns",
          "No problem",
          "Test information leaking into training",
        ],
        answer: 3,
        explanationAr: "المعالجة تركب على التدريب فقط.",
        explanationEn: "Preprocessing fits training only.",
      },
      {
        questionAr: "درجات طيات بين 0.60 و0.95. قراءة؟",
        questionEn: "Fold scores between 0.60 and 0.95. Reading?",
        optionsAr: [
          "أداء غير مستقر يحتاج فحصًا",
          "ممتاز حتمًا",
          "متوسط يكفي",
          "احذف الطيات",
        ],
        optionsEn: [
          "Unstable performance needing inspection",
          "Certainly excellent",
          "Mean suffices",
          "Delete folds",
        ],
        answer: 0,
        explanationAr: "الانتشار الواسع إنذار.",
        explanationEn: "Wide spread is a warning.",
      },
      {
        questionAr: "خاصية مشتقة من حالة الطلب النهائية لتنبؤ مبكر. الحكم؟",
        questionEn:
          "Feature derived from final order status for early prediction. Verdict?",
        optionsAr: ["هندسة ذكية", "تسرب هدف مستقبلي", "ترميز أحادي", "تقييس"],
        optionsEn: [
          "Smart engineering",
          "Future target leakage",
          "One-hot",
          "Scaling",
        ],
        answer: 1,
        explanationAr: "لا تعرف لحظة التنبؤ.",
        explanationEn: "Unknown at prediction time.",
      },
    ],
  },
  {
    slug: "model-tuning-overfitting-regularization",
    titleAr:
      "ضبط النماذج وفرط التخصيص (Tuning & Regularization): تعقيد محسوب لا حفظ",
    titleEn:
      "Model tuning and overfitting: measured complexity, not memorisation",
    summaryAr:
      "معلمات فائقة وبحث شبكي وعشوائي، تنظيم يحد التعقيد، منحنيات تعلم، واختيار نموذج بتحقق لا بذوق.",
    summaryEn:
      "Hyperparameters with grid and random search, regularisation limiting complexity, learning curves, and model choice by validation, not taste.",
    duration: "95 دقيقة",
    source: "https://scikit-learn.org/stable/modules/grid_search.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «هندسة الخصائص وخطوط المعالجة (Features & Pipelines): تحويل خام إلى إشارة نظيفة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 16 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Feature engineering and pipelines: turning raw data into clean signal”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 16 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "التمييز بين معلمات نموذج ومعلمات فائقة.",
      "بحث شبكي وعشوائي بميزانية حساب معقولة.",
      "شرح تنظيم L1 وL2 وأثره على معاملات.",
      "قراءة منحنى تعلم لتشخيص تحيز وتباين.",
      "اختيار نموذج أبسط عند تعادل أداء.",
    ],
    objectivesEn: [
      "Distinguish model parameters from hyperparameters.",
      "Grid and random search with a sensible compute budget.",
      "Explain L1 and L2 regularisation effects on coefficients.",
      "Read a learning curve diagnosing bias and variance.",
      "Choose the simpler model when performance ties.",
    ],
    explanationAr: [
      "المعلمات (Parameters) يتعلمها النموذج من البيانات كمعاملات انحدار، والمعلمات الفائقة (Hyperparameters) تختارها أنت قبل التدريب كعمق شجرة وقوة تنظيم. ضبطها يكون بتحقق متقاطع لا باختبار نهائي تستهلكه.",
      "بحث شبكي (Grid Search) يجرب كل تركيبات قائمة، وعشوائي (Random Search) عينات من توزيعات وغالبًا أكفأ بميزانية محدودة لأن معلمات قليلة تهم فعلًا.",
      "التنظيم (Regularization) عقوبة على تعقيد المعاملات: L2 يصغّرها بسلاسة، وL1 قد يصفر بعضها فيختار خصائص. قوة العقوبة معلمة فائقة توازن حفظًا وتعميمًا.",
      "التحيز (Bias) خطأ بساطة مفرطة، والتباين (Variance) تقلب حساسية للبيانات. نموذج مثالي يوازنهما؛ منحنى تعلم يبين أيهما يهيمن فتعالج السبب لا العرض.",
    ],
    explanationEn: [
      "Parameters are learned from data such as regression coefficients; hyperparameters you choose before training such as tree depth and regularisation strength. Tune them by cross-validation, not by consuming the final test set.",
      "Grid search tries every combination in a list; random search samples from distributions and is often more efficient under a budget because few hyperparameters truly matter.",
      "Regularisation penalises coefficient complexity: L2 shrinks smoothly, L1 can zero some out selecting features. Penalty strength is a hyperparameter balancing memorisation and generalisation.",
      "Bias is error from oversimplicity; variance is fluctuation from data sensitivity. A good model balances them; a learning curve shows which dominates so you treat the cause.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "أخطاء اختبار لأعماق شجرة ونختار الأقل خطأ.",
            "شرح الأسطر بالترتيب: (1) قاموس عمق إلى خطأ تحقق. (2) min بمفتاح القيمة يجد عمق أقل خطأ. (3) نعرض العمق الأفضل 8 ثم خطأه 0.14.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Test errors for tree depths; pick the lowest.",
            "Line by line: (1) Dict of depth to validation error. (2) min by value finds the lowest-error depth. (3) Print best depth 8 then its error 0.14.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "results = {2: 0.22, 4: 0.15, 8: 0.14, 16: 0.19}\nbest_depth = min(results, key=results.get)\nprint(best_depth)\nprint(results[best_depth])",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "8\n0.14",
        },
      },
      {
        title: {
          ar: "بحث بميزانية واختبار نهائي محفوظ",
          en: "Budgeted search and a preserved final test",
        },
        paragraphs: {
          ar: [
            "كل تجربة ضبط تستهلك معلومة من التحقق؛ مئات التجارب قد تفرط في تخصيص التحقق نفسه. احتفظ باختبار نهائي لا يمس إلا مرة أخيرة لتقدير صادق.",
            "ابدأ بأساس ونموذج بسيط، ثم اضبط معلمات مؤثرة قليلة، وسجل كل تجربة ببذرة وإصدار بيانات لقابلية تكرار.",
          ],
          en: [
            "Each tuning trial consumes validation information; hundreds of trials can overfit validation itself. Preserve a final test touched once at the end for an honest estimate.",
            "Start with baseline and simple model, tune few influential hyperparameters, and log every trial with seed and data version for reproducibility.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "grid = [0.01, 0.1, 1.0, 10.0]\nerrors = [0.30, 0.22, 0.18, 0.25]\nbest = grid[errors.index(min(errors))]\nprint(best)",
          explanation: {
            ar: "أفضل قوة تنظيم بأقل خطأ تحقق.",
            en: "Best regularisation strength by validation error.",
          },
          expectedOutput: "1.0",
        },
      },
      {
        title: {
          ar: "منحنى تعلم وتشخيص",
          en: "Learning curves and diagnosis",
        },
        paragraphs: {
          ar: [
            "خطأ تدريب واختبار مرتفعان متقاربان: تحيز وبساطة، زد خصائص أو تعقيدًا. فجوة واسعة بينهما: تباين وحفظ، زد بيانات أو تنظيمًا أو قلّل تعقيدًا.",
            "بيانات أكثر تعالج تباينًا غالبًا ولا تعالج تحيز نموذج أعمى عن العلاقة؛ شخّص قبل الشراء.",
          ],
          en: [
            "High, close training and test errors: bias and oversimplicity; add features or complexity. Wide gap: variance and memorisation; add data or regularisation, or reduce complexity.",
            "More data usually treats variance, not bias of a model blind to the relation; diagnose before buying.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "train_err, test_err = 0.02, 0.20\nprint(round(test_err - train_err, 2))",
          explanation: {
            ar: "فجوة واسعة تشير لتباين وفرط تخصيص.",
            en: "Wide gap signals variance and overfitting.",
          },
          expectedOutput: "0.18",
        },
        table: {
          title: {
            ar: "قرار: علاج تشخيص",
            en: "Decision: treating a diagnosis",
          },
          headers: {
            ar: ["التشخيص", "العلاج", "لماذا"],
            en: ["Diagnosis", "Remedy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تحيز عالٍ خطآن مرتفعان",
                "خصائص أو تعقيد أكثر",
                "النموذج أبسط من العلاقة",
              ],
              cellsEn: [
                "High bias, both errors high",
                "More features or complexity",
                "Model simpler than relation",
              ],
            },
            {
              cellsAr: [
                "تباين عالٍ فجوة واسعة",
                "تنظيم أو بيانات أو بساطة",
                "حفظ ضجيج",
              ],
              cellsEn: [
                "High variance, wide gap",
                "Regularise, data, or simplify",
                "Noise memorisation",
              ],
            },
            {
              cellsAr: ["تعادل أداء نموذجين", "الأبسط", "صيانة وتفسير أسهل"],
              cellsEn: [
                "Two models tie",
                "The simpler",
                "Easier maintenance and explanation",
              ],
            },
            {
              cellsAr: [
                "تجارب ضبط مئات",
                "اختبار نهائي محفوظ",
                "منع فرط تخصيص التحقق",
              ],
              cellsEn: [
                "Hundreds of tuning trials",
                "Preserved final test",
                "Prevent validation overfitting",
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
          ar: "ضبط على الاختبار النهائي",
          en: "Tuning on the final test",
        },
        body: {
          ar: "يستهلكه فيفقد صدقه تقديرًا أخيرًا.",
          en: "Consumes it, losing honest final estimation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعقيد بلا مكسب تحقق",
          en: "Complexity without validation gain",
        },
        body: {
          ar: "صيانة أغلى بلا فائدة مقاسة.",
          en: "Costlier maintenance with no measured benefit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بيانات أكثر لعلاج تحيز أعمى",
          en: "More data for blind bias",
        },
        body: {
          ar: "نموذج لا يرى العلاقة لن يتعلمها بتكرارها.",
          en: "A model blind to the relation will not learn it by repetition.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أفضل معلمة",
          en: "Exercise 1: best hyperparameter",
        },
        prompt: {
          ar: "أخطاء أعماق {3:0.2, 5:0.16, 9:0.18}: الأفضل؟",
          en: "Depth errors {3:0.2, 5:0.16, 9:0.18}: best?",
        },
        requirements: {
          ar: ["أقل خطأ تحقق."],
          en: ["Lowest validation error."],
        },
        hint: {
          ar: "min بالقيمة.",
          en: "min by value.",
        },
        solution: {
          language: "python",
          code: "results = {3: 0.2, 5: 0.16, 9: 0.18}\nprint(min(results, key=results.get))",
          explanation: {
            ar: "عمق 5 أقل خطأ.",
            en: "Depth 5 has lowest error.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص فجوة",
          en: "Exercise 2: gap diagnosis",
        },
        prompt: {
          ar: "خطأ تدريب 0.01 واختبار 0.25: تشخيص وعلاج؟",
          en: "Train error 0.01, test 0.25: diagnosis and remedy?",
        },
        requirements: {
          ar: ["تباين وعلاجان."],
          en: ["Variance and two remedies."],
        },
        hint: {
          ar: "فجوة واسعة.",
          en: "Wide gap.",
        },
        solution: {
          language: "text",
          code: "فرط تخصيص بتباين عالٍ؛ العلاج تنظيم أقوى أو تعقيد أقل أو بيانات أكثر.",
          explanation: {
            ar: "تشخيص بفجوة.",
            en: "Diagnosis by gap.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معلمات فائقة تضبط بتحقق لا اختبار نهائي.",
      "بحث عشوائي أكفأ غالبًا بميزانية محدودة.",
      "تنظيم عقوبة تعقيد توازن تعميمًا.",
      "فجوة خطأ تشخص تباينًا وارتفاعهما تحيزًا.",
      "تعادل أداء يعني نموذجًا أبسط.",
    ],
    takeawaysEn: [
      "Hyperparameters tune by validation, not final test.",
      "Random search is often more efficient under budget.",
      "Regularisation penalises complexity balancing generalisation.",
      "Error gap diagnoses variance; both high means bias.",
      "Tied performance means simpler model.",
    ],
    glossary: [
      {
        term: "Hyperparameter",
        termAr: "معلمة فائقة",
        definition: {
          ar: "إعداد يختار قبل التدريب كعمق شجرة.",
          en: "Setting chosen before training, such as tree depth.",
        },
      },
      {
        term: "Regularization",
        termAr: "تنظيم",
        definition: {
          ar: "عقوبة تعقيد تحد حفظ النموذج.",
          en: "Complexity penalty limiting memorisation.",
        },
      },
      {
        term: "Bias",
        termAr: "تحيز نموذج",
        definition: {
          ar: "خطأ بساطة مفرطة عن العلاقة.",
          en: "Error from oversimplifying the relation.",
        },
      },
      {
        term: "Variance",
        termAr: "تباين نموذج",
        definition: {
          ar: "تقلب حساسية لبيانات التدريب.",
          en: "Fluctuation from training-data sensitivity.",
        },
      },
      {
        term: "Grid search",
        termAr: "بحث شبكي",
        definition: {
          ar: "تجربة كل تركيبات معلمات قائمة.",
          en: "Trying every listed hyperparameter combination.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — choose depth by validation error\nresults = {2: 0.22, 4: 0.15, 8: 0.14, 16: 0.19}\nbest_depth = min(results, key=results.get)\nprint(best_depth)\nprint(results[best_depth])",
    quiz: [
      {
        questionAr:
          "ضبطت مئات النماذج على الاختبار النهائي واخترت الأفضل. الخلل؟",
        questionEn:
          "Tuned hundreds of models on final test and picked best. Flaw?",
        optionsAr: [
          "بحث عشوائي ممنوع",
          "نموذج بسيط",
          "لا خلل",
          "استهلكت الاختبار ففقد صدقه",
        ],
        optionsEn: [
          "Random search forbidden",
          "Simple model",
          "No flaw",
          "Consumed the test, losing its honesty",
        ],
        answer: 3,
        explanationAr: "الاختبار النهائي يمس مرة أخيرة.",
        explanationEn: "Final test is touched once at the end.",
      },
      {
        questionAr: "خطأ تدريب واختبار مرتفعان متقاربان. التشخيص؟",
        questionEn: "Training and test errors high and close. Diagnosis?",
        optionsAr: ["تحيز وبساطة مفرطة", "فرط تخصيص", "تسرب", "عينة كبيرة"],
        optionsEn: [
          "Bias and oversimplicity",
          "Overfitting",
          "Leakage",
          "Large sample",
        ],
        answer: 0,
        explanationAr: "النموذج أبسط من العلاقة.",
        explanationEn: "Model is simpler than relation.",
      },
      {
        questionAr: "L1 يختلف عن L2 بأنه؟",
        questionEn: "L1 differs from L2 in that it?",
        optionsAr: [
          "لا يعاقب أبدًا",
          "قد يصفر معاملات فيختار خصائص",
          "يزيد العمق",
          "يحذف الاختبار",
        ],
        optionsEn: [
          "Never penalises",
          "Can zero coefficients, selecting features",
          "Increases depth",
          "Deletes test",
        ],
        answer: 1,
        explanationAr: "تصفير يعني اختيار ضمني.",
        explanationEn: "Zeroing means implicit selection.",
      },
      {
        questionAr: "نموذجان متعادلان تحققًا وأحدهما أبسط بكثير. الاختيار؟",
        questionEn: "Two models tie on validation, one far simpler. Choice?",
        optionsAr: [
          "الأعقد دائمًا",
          "الأحدث اسمًا",
          "الأبسط لصيانة وتفسير",
          "الأبطأ",
        ],
        optionsEn: [
          "Always complex",
          "Newer name",
          "Simpler for maintenance and explanation",
          "Slowest",
        ],
        answer: 2,
        explanationAr: "تعادل أداء يحسم بالبساطة.",
        explanationEn: "Tied performance is decided by simplicity.",
      },
    ],
  },
  {
    slug: "time-series-forecasting",
    titleAr:
      "السلاسل الزمنية والتنبؤ (Time Series): اتجاه وموسمية وتقسيم يحترم الزمن",
    titleEn:
      "Time series and forecasting: trend, seasonality, and time-respecting splits",
    summaryAr:
      "مبيعات عبر زمن: اتجاه وموسمية وضجيج، خصائص تأخر ومتوسط متحرك، تقسيم زمني لا عشوائي، وأساس موسمي يهزم تعقيدًا.",
    summaryEn:
      "Sales over time: trend, seasonality, and noise, lag and moving-average features, time-based not random splitting, and a seasonal baseline beating complexity.",
    duration: "95 دقيقة",
    source: "https://www.statsmodels.org/stable/tsa.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «ضبط النماذج وفرط التخصيص (Tuning & Regularization): تعقيد محسوب لا حفظ». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 17 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Model tuning and overfitting: measured complexity, not memorisation”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 17 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "تفكيك سلسلة لاتجاه وموسمية وضجيج.",
      "بناء خصائص تأخر ومتوسط متحرك بلا تسرب مستقبلي.",
      "تقسيم تدريب واختبار بترتيب زمني.",
      "مقارنة تنبؤ بأساس موسمي ساذج.",
      "عرض تنبؤ بفترة عدم يقين لا نقطة فقط.",
    ],
    objectivesEn: [
      "Decompose a series into trend, seasonality, and noise.",
      "Build lag and moving-average features without future leakage.",
      "Split train and test in time order.",
      "Compare forecasts to a seasonal naive baseline.",
      "Present forecasts with uncertainty intervals, not points only.",
    ],
    explanationAr: [
      "السلسلة الزمنية (Time Series) قياسات مرتبة بزمن: اتجاه (Trend) صعود أو هبوط طويل، وموسمية (Seasonality) نمط متكرر كعطلة أسبوع، وضجيج (Noise) تقلب عشوائي. ترتيبها جزء من معناها.",
      "خاصية تأخر (Lag) قيمة أمس للتنبؤ باليوم، ومتوسط متحرك (Moving Average) متوسط آخر أيام. احذر تسربًا: متوسط يشمل اليوم نفسه للتنبؤ باليوم معلومة مستقبلية متنكرة.",
      "تقسيم عشوائي يخلط مستقبلًا بماضٍ فيتعلم النموذج من الغد ليتنبأ بالأمس. التقسيم الزمني يدرب على الماضي ويختبر على المستقبل كما سيحدث نشرًا.",
      "أساس موسمي ساذج: تنبؤ الغد بقيمة نفس اليوم الأسبوع الماضي. نموذج لا يهزمه لا قيمة له، وكثير من التعقيد يخسر أمامه في مبيعات موسمية.",
    ],
    explanationEn: [
      "A time series is time-ordered measurements: trend is long rise or fall, seasonality a repeating pattern such as weekends, noise random fluctuation. Order is part of its meaning.",
      "A lag feature is yesterday's value to predict today; a moving average averages recent days. Beware leakage: an average including today to predict today is disguised future information.",
      "Random splitting mixes future with past, letting the model learn from tomorrow to predict yesterday. Time splitting trains on the past and tests on the future as deployment will.",
      "Seasonal naive baseline: predict tomorrow as same weekday last week. A model not beating it is worthless, and much complexity loses to it in seasonal sales.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "مبيعات أسبوع: متوسط آخر ثلاثة أيام وأساس موسمي.",
            "شرح الأسطر بالترتيب: (1) قائمة مبيعات سبعة أيام مرتبة زمنيًا. (2) sales[-3:] آخر ثلاثة أيام ومتوسطها تنبؤ بسيط. (3) نعرض المتوسط المتحرك 133.33. (4) أساس موسمي: قيمة أول يوم لنفس اليوم أسبوعيًا.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "A week of sales: last-three-day average and seasonal baseline.",
            "Line by line: (1) Seven days of sales in time order. (2) sales[-3:] is the last three days; their mean is a simple forecast. (3) Print moving average 133.33. (4) Seasonal baseline: first day's value for same weekday.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "sales = [100, 120, 110, 130, 125, 140, 135]\nmoving = sum(sales[-3:]) / 3\nprint(round(moving, 2))\nprint(sales[-7] if len(sales) >= 7 else sales[-1])",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "133.33\n100",
        },
      },
      {
        title: {
          ar: "خصائص تأخر بلا تسرب",
          en: "Lag features without leakage",
        },
        paragraphs: {
          ar: [
            "لتنبؤ يوم t استخدم قيم t-1 وt-7 ومتوسط ما قبل t فقط. إزاحة (Shift) في pandas تصنع التأخر، وكل خاصية تسأل: تعرف قبل لحظة التنبؤ؟",
            "عطلات وحملات وأسعار مستقبلية مخططة خصائص مشروعة إن عرفت مسبقًا؛ مبيعات مستقبلية فعلية ليست كذلك.",
          ],
          en: [
            "To predict day t use values t-1, t-7, and averages before t only. pandas shift creates lags; every feature asks: known before prediction moment?",
            "Planned holidays, campaigns, and future prices are legitimate features if known ahead; actual future sales are not.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import pandas as pd\n\ns = pd.Series([100, 120, 110, 130])\nprint(s.shift(1).tolist())",
          explanation: {
            ar: "تأخر يوم واحد يترك أول قيمة مفقودة.",
            en: "One-day lag leaves first value missing.",
          },
          expectedOutput: "[nan, 100.0, 120.0, 110.0]",
        },
      },
      {
        title: {
          ar: "تقسيم زمني وفترة تنبؤ",
          en: "Time split and forecast interval",
        },
        paragraphs: {
          ar: [
            "درب على أول 80% زمنيًا واختبر على آخر 20%، وكرر بنوافذ متحركة لتقدير أثبت. تنبؤ نقطة بلا فترة يوحي يقينًا كاذبًا؛ اعرض مدى يضيق أو يتسع بأفق التنبؤ.",
            "أفق أبعد عدم يقين أكبر: تنبؤ غد أضيق من تنبؤ بعد سنة. خطط مخزونًا بفترة لا برقم واحد.",
          ],
          en: [
            "Train on the first 80% in time, test on the last 20%, repeat with rolling windows for steadier estimates. A point forecast without interval implies false certainty; show a range widening with horizon.",
            "Farther horizon means more uncertainty: tomorrow is narrower than next year. Plan inventory with a range, not one number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "sales = list(range(100, 200, 10))\ncut = int(len(sales) * 0.8)\nprint(sales[:cut])\nprint(sales[cut:])",
          explanation: {
            ar: "تقسيم زمني: ماضٍ تدريب ومستقبل اختبار.",
            en: "Time split: past trains, future tests.",
          },
          expectedOutput:
            "[100, 110, 120, 130, 140, 150, 160, 170]\n[180, 190]",
        },
        table: {
          title: {
            ar: "قرار: أساس تنبؤ",
            en: "Decision: forecast baseline",
          },
          headers: {
            ar: ["النمط", "الأساس", "لماذا"],
            en: ["Pattern", "Baseline", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "موسمية أسبوعية قوية",
                "نفس اليوم أسبوع ماضٍ",
                "يلتقط الموسمية",
              ],
              cellsEn: [
                "Strong weekly seasonality",
                "Same weekday last week",
                "Captures seasonality",
              ],
            },
            {
              cellsAr: ["اتجاه مستقر بلا موسمية", "متوسط متحرك", "ينعم الضجيج"],
              cellsEn: [
                "Stable trend, no seasonality",
                "Moving average",
                "Smooths noise",
              ],
            },
            {
              cellsAr: ["قيمة شبه ثابتة", "آخر قيمة", "بساطة قصوى"],
              cellsEn: [
                "Near-constant value",
                "Last value",
                "Maximum simplicity",
              ],
            },
            {
              cellsAr: [
                "نموذج معقد مقترح",
                "يهزم الأساس زمنيًا أولًا",
                "شرط قيمة",
              ],
              cellsEn: [
                "Proposed complex model",
                "Beat baseline in time first",
                "Value condition",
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
          ar: "تقسيم عشوائي لسلسلة زمنية",
          en: "Random split for time series",
        },
        body: {
          ar: "مستقبل يتسرب لماضٍ فيفائل الأداء.",
          en: "Future leaks into past, flattering performance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "متوسط يشمل يوم التنبؤ",
          en: "Average including forecast day",
        },
        body: {
          ar: "معلومة مستقبلية متنكرة خاصية.",
          en: "Future information disguised as feature.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تنبؤ نقطة بلا فترة",
          en: "Point forecast without interval",
        },
        body: {
          ar: "يقين كاذب يفسد تخطيط مخزون.",
          en: "False certainty ruins inventory planning.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: متوسط متحرك",
          en: "Exercise 1: moving average",
        },
        prompt: {
          ar: "متوسط آخر قيمتين في [10, 20, 30, 40].",
          en: "Mean of last two in [10, 20, 30, 40].",
        },
        requirements: {
          ar: ["شريحة أخيرة ومتوسط."],
          en: ["Last slice and mean."],
        },
        hint: {
          ar: "sales[-2:].",
          en: "sales[-2:].",
        },
        solution: {
          language: "python",
          code: "sales = [10, 20, 30, 40]\nprint(sum(sales[-2:]) / 2)",
          explanation: {
            ar: "المتوسط 35.0.",
            en: "Mean is 35.0.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقسيم زمني",
          en: "Exercise 2: time split",
        },
        prompt: {
          ar: "لماذا لا نخلط أيام مبيعات عشوائيًا قبل التقسيم؟",
          en: "Why not shuffle sales days randomly before splitting?",
        },
        requirements: {
          ar: ["تسرب مستقبل لماضٍ."],
          en: ["Future leaking into past."],
        },
        hint: {
          ar: "النشر يتنبأ بمستقبل من ماضٍ.",
          en: "Deployment predicts future from past.",
        },
        solution: {
          language: "text",
          code: "الخلط يدرب النموذج على مستقبل ليتنبأ بماضٍ، فيفائل الأداء ولا يشبه النشر الحقيقي.",
          explanation: {
            ar: "ترتيب زمني شرط صدق.",
            en: "Time order is an honesty condition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سلسلة اتجاه وموسمية وضجيج بترتيب زمني.",
      "تأخر ومتوسط قبل لحظة التنبؤ فقط.",
      "تقسيم زمني لا عشوائي أبدًا.",
      "أساس موسمي شرط قيمة أي نموذج.",
      "تنبؤ بفترة عدم يقين وأفق واضح.",
    ],
    takeawaysEn: [
      "Series is trend, seasonality, noise in time order.",
      "Lags and averages before prediction moment only.",
      "Time split, never random.",
      "Seasonal baseline is any model's value condition.",
      "Forecast with uncertainty interval and clear horizon.",
    ],
    glossary: [
      {
        term: "Trend",
        termAr: "اتجاه",
        definition: {
          ar: "صعود أو هبوط طويل الأجل.",
          en: "Long-term rise or fall.",
        },
      },
      {
        term: "Seasonality",
        termAr: "موسمية",
        definition: {
          ar: "نمط متكرر بفترة ثابتة.",
          en: "Repeating pattern with fixed period.",
        },
      },
      {
        term: "Lag feature",
        termAr: "خاصية تأخر",
        definition: {
          ar: "قيمة ماضية للتنبؤ بحاضر.",
          en: "Past value predicting present.",
        },
      },
      {
        term: "Moving average",
        termAr: "متوسط متحرك",
        definition: {
          ar: "متوسط نافذة أيام أخيرة.",
          en: "Average of a recent-days window.",
        },
      },
      {
        term: "Forecast horizon",
        termAr: "أفق تنبؤ",
        definition: {
          ar: "كم يبعد المستقبل المتنبأ به.",
          en: "How far ahead the forecast reaches.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — moving average and seasonal baseline\nsales = [100, 120, 110, 130, 125, 140, 135]\nmoving = sum(sales[-3:]) / 3\nprint(round(moving, 2))\nprint(sales[-7] if len(sales) >= 7 else sales[-1])",
    quiz: [
      {
        questionAr: "خلطت أيام مبيعات عشوائيًا ثم قسمت تدريبًا واختبارًا. الخلل؟",
        questionEn: "Shuffled sales days randomly then split. Flaw?",
        optionsAr: [
          "مستقبل تسرب لتدريب ماضٍ",
          "عينة صغيرة",
          "موسمية قوية",
          "لا خلل",
        ],
        optionsEn: [
          "Future leaked into past training",
          "Small sample",
          "Strong seasonality",
          "No flaw",
        ],
        answer: 0,
        explanationAr: "النشر لا يعرف المستقبل.",
        explanationEn: "Deployment does not know the future.",
      },
      {
        questionAr: "مبيعات سبت دائمًا ضعف ثلاثاء. أساس تنبؤ أنسب؟",
        questionEn: "Saturday sales always double Tuesday. Baseline?",
        optionsAr: [
          "متوسط عام فقط",
          "نفس اليوم من أسبوع ماضٍ",
          "آخر قيمة دائمًا",
          "صفر",
        ],
        optionsEn: [
          "Overall mean only",
          "Same weekday last week",
          "Always last value",
          "Zero",
        ],
        answer: 1,
        explanationAr: "أساس موسمي يلتقط النمط.",
        explanationEn: "Seasonal baseline captures pattern.",
      },
      {
        questionAr: "متوسط متحرك للتنبؤ باليوم يشمل مبيعات اليوم. الحكم؟",
        questionEn:
          "Moving average predicting today includes today's sales. Verdict?",
        optionsAr: ["هندسة ذكية", "موسمية", "تسرب مستقبلي", "تقييس"],
        optionsEn: [
          "Smart engineering",
          "Seasonality",
          "Future leakage",
          "Scaling",
        ],
        answer: 2,
        explanationAr: "لا تعرف قبل التنبؤ.",
        explanationEn: "Unknown before prediction.",
      },
      {
        questionAr: "تنبؤ مخزون برقم واحد بلا مدى. خطر قرار؟",
        questionEn:
          "Inventory forecast as one number, no range. Decision risk?",
        optionsAr: [
          "دقة زائدة",
          "موسمية زائدة",
          "بيانات كثيرة",
          "يقين كاذب بلا عدم يقين",
        ],
        optionsEn: [
          "Excess accuracy",
          "Excess seasonality",
          "Too much data",
          "False certainty without uncertainty",
        ],
        answer: 3,
        explanationAr: "الفترة تخطط للمخاطر.",
        explanationEn: "Interval plans for risk.",
      },
    ],
  },
  {
    slug: "text-classification-tfidf-nlp-basics",
    titleAr:
      "تصنيف النصوص وTF-IDF (Text Classification): من تعليقات عربية إلى فئات قابلة للفعل",
    titleEn:
      "Text classification and TF-IDF: from Arabic comments to actionable categories",
    summaryAr:
      "تحويل نص لأرقام بحقيبة كلمات وTF-IDF، تصنيف مشاعر وشكاوى، تحديات عربية من تشكيل ولهجات، وتقييم بلا تسرب.",
    summaryEn:
      "Turning text into numbers with bag of words and TF-IDF, sentiment and complaint classification, Arabic challenges of diacritics and dialects, and leakage-free evaluation.",
    duration: "95 دقيقة",
    source: "https://scikit-learn.org/stable/modules/feature_extraction.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «السلاسل الزمنية والتنبؤ (Time Series): اتجاه وموسمية وتقسيم يحترم الزمن». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 18 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Time series and forecasting: trend, seasonality, and time-respecting splits”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 18 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "تحويل نص لخصائص رقمية بحقيبة كلمات.",
      "شرح TF-IDF بحدس كلمات مميزة لا شائعة.",
      "تصنيف تعليقات لفئات وتقييمه بمصفوفة ارتباك.",
      "معالجة نص عربي بتوحيد وتشكيل ولهجات بحذر.",
      "كشف تسرب مفردات من اختبار لتدريب.",
    ],
    objectivesEn: [
      "Turn text into numeric features with bag of words.",
      "Explain TF-IDF as distinctive, not common, words.",
      "Classify comments into categories and evaluate with a confusion matrix.",
      "Handle Arabic text normalisation, diacritics, and dialects carefully.",
      "Spot vocabulary leakage from test into training.",
    ],
    explanationAr: [
      "النموذج لا يقرأ نصًا بل أرقامًا. حقيبة الكلمات (Bag of Words) تعدّ ظهور كل كلمة في وثيقة متجاهلة الترتيب غالبًا. مفردات التدريب تبنى من التدريب فقط؛ كلمات اختبار جديدة تتجاهل أو تعالج.",
      "TF-IDF يوزن كلمة بتكرارها في الوثيقة ندرتها في كل الوثائق: «ممتاز» في تعليق إيجابي مميزة، و«المنتج» في كل تعليق قليلة التمييز. كلمات شائعة وزنها منخفض تلقائيًا.",
      "نص عربي تحدياته: تشكيل اختياري، وصور همزة وألف، ولهجات «عايز» و«بدي» و«أبغى» بمعنى واحد، وإطالة حروف للحماس. توحيد واعٍ يقلل تفتت المفردات دون محو معنى لهجي مهم أحيانًا.",
      "تصنيف مشاعر بسيط قد يخدع بسخرية ونفي: «مش وحش» إيجابي و«رائع، وصل مكسور» سلبي ساخر. أخطاء النموذج تقرأ يدويًا عينة عينة لتحسين بيانات وخصائص.",
    ],
    explanationEn: [
      "Models read numbers, not text. Bag of words counts each word's occurrences in a document, mostly ignoring order. Vocabulary is built from training only; new test words are ignored or handled.",
      "TF-IDF weights a word by frequency in the document and rarity across documents: “excellent” in a positive review is distinctive; “product” in every review discriminates little. Common words get low weight automatically.",
      "Arabic text challenges: optional diacritics, hamza and alif forms, dialects for the same meaning, and letter elongation for emphasis. Conscious normalisation reduces vocabulary fragmentation without erasing sometimes-important dialect meaning.",
      "Simple sentiment classification is fooled by sarcasm and negation. Model errors are read manually sample by sample to improve data and features.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "ثلاث وثائق قصيرة نبني مفرداتها ونعدّ كلمة مميزة.",
            "شرح الأسطر بالترتيب: (1) docs ثلاث وثائق نصية قصيرة. (2) split تقسم كلمات وset تزيل تكرار وsorted ترتب مفردات. (3) نعرض المفردات أربع كلمات. (4) عدّ good في كل وثيقة خاصية رقمية.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Three short documents: build vocabulary and count a distinctive word.",
            "Line by line: (1) docs are three short text documents. (2) split tokenises, set deduplicates, sorted orders vocabulary. (3) Print four-word vocabulary. (4) Count good per document as numeric feature.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'docs = ["good product", "bad product", "good service"]\nvocab = sorted(set(word for doc in docs for word in doc.split()))\nprint(vocab)\nprint([doc.split().count("good") for doc in docs])',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "['bad', 'good', 'product', 'service']\n[1, 0, 1]",
        },
      },
      {
        title: {
          ar: "TF-IDF بحدس رقمي",
          en: "TF-IDF by numeric intuition",
        },
        paragraphs: {
          ar: [
            "كلمة تظهر في كل الوثائق وزنها قريب من صفر تمييزًا، وكلمة في وثيقة واحدة من مئة وزنها عالٍ. TF-IDF يوازن حضورًا محليًا وندرة عامة.",
            "في sklearn خط معالجة TfidfVectorizer ثم مصنّف لوجستي أساس قوي لتصنيف نصوص قبل نماذج عميقة أغلى.",
          ],
          en: [
            "A word in every document has near-zero discriminating weight; a word in one of a hundred has high weight. TF-IDF balances local presence and global rarity.",
            "In sklearn, a TfidfVectorizer plus logistic classifier pipeline is a strong text baseline before costlier deep models.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\n\ndocs = 100\nfor word, containing in [("product", 100), ("excellent", 5)]:\n    idf = math.log(docs / containing)\n    print(word, round(idf, 2))',
          explanation: {
            ar: "ندرة كلمة ترفع وزنها التمييزي.",
            en: "Word rarity raises discriminating weight.",
          },
          expectedOutput: "product 0.0\nexcellent 3.0",
        },
      },
      {
        title: {
          ar: "عربي ولهجات وأخطاء تقرأ",
          en: "Arabic, dialects, and reading errors",
        },
        paragraphs: {
          ar: [
            "وحّد صور الألف والهمزة والتاء المربوطة بحذر موثق، واحذف تشكيلًا إن لم يميز معنى في مهمتك، واجمع إطالات الحروف. كل توحيد قرار يختبر أثره تحققًا لا ذوقًا.",
            "عينة أخطاء يدوية تكشف سخرية ونفيًا ولهجة غائبة عن التدريب؛ علاجها بيانات ممثلة لا معلمات فقط.",
          ],
          en: [
            "Normalise alif, hamza, and ta marbuta forms with documented care, strip diacritics if they do not distinguish meaning in your task, and collapse letter elongations. Each normalisation is tested by validation, not taste.",
            "A manual error sample reveals sarcasm, negation, and dialects absent from training; remedy is representative data, not only hyperparameters.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "text = \"رائععع المنتج وصل مكسور\"\nimport re\nnormalized = re.sub(r'(.)\\1{2,}', r'\\1', text)\nprint(normalized)",
          explanation: {
            ar: "تجميع إطالة حرف بسيط كمثال توحيد.",
            en: "Collapsing letter elongation as normalisation example.",
          },
          expectedOutput: "رائع المنتج وصل مكسور",
        },
        table: {
          title: {
            ar: "قرار: تمثيل نص",
            en: "Decision: text representation",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تصنيف شكاوى أساسي", "TF-IDF ولوجستي", "أساس قوي رخيص"],
              cellsEn: [
                "Basic complaint classification",
                "TF-IDF and logistic",
                "Strong cheap baseline",
              ],
            },
            {
              cellsAr: [
                "ترتيب كلمات ونفي حاسم",
                "ن-غرامات أو نموذج سياقي",
                "الترتيب يحمل معنى",
              ],
              cellsEn: [
                "Word order and negation crucial",
                "N-grams or contextual model",
                "Order carries meaning",
              ],
            },
            {
              cellsAr: [
                "لهجات متعددة",
                "بيانات ممثلة وتوحيد واعٍ",
                "مفردات لا تتفتت",
              ],
              cellsEn: [
                "Multiple dialects",
                "Representative data, conscious normalisation",
                "Vocabulary does not fragment",
              ],
            },
            {
              cellsAr: [
                "مفردات من كل البيانات",
                "ممنوع قبل التقسيم",
                "تسرب اختبار",
              ],
              cellsEn: [
                "Vocabulary from all data",
                "Forbidden before splitting",
                "Test leakage",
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
          ar: "مفردات مبنية على الاختبار",
          en: "Vocabulary built on test data",
        },
        body: {
          ar: "تسرب يفائل الأداء؛ ابنِ على التدريب فقط.",
          en: "Leakage flatters performance; build on training only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توحيد عربي يمحو معنى",
          en: "Arabic normalisation erasing meaning",
        },
        body: {
          ar: "لهجة أو تشكيل قد يميز فئة؛ اختبر الأثر.",
          en: "Dialect or diacritics may distinguish class; test impact.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "دقة مشاعر بلا قراءة أخطاء",
          en: "Sentiment accuracy without reading errors",
        },
        body: {
          ar: "سخرية ونفي يختبئان في المتوسط.",
          en: "Sarcasm and negation hide in the average.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: نصوص المستخدمين ليست مادة تدريب مجانية",
          "en": "Security and privacy: user texts are not free training material"
        },
        "body": {
          "ar": "رسائل الدعم وتعليقات المستخدمين قد تحوي أسرارًا وبيانات صحية أو مالية كتبها أصحابها لغرض محدد. تدريب نموذج عليها أو مشاركتها يحتاج أساسًا قانونيًا وموافقة، وإخفاء هوية حقيقيًا لا مجرد حذف الاسم، فالنص نفسه قد يعرّف صاحبه. عامل النص الخام كبيانات حساسة من أول يوم.",
          "en": "Support messages and user comments may contain secrets and health or financial data written for a specific purpose. Training a model on them or sharing them needs a legal basis and consent, plus real anonymization, not merely deleting the name, since the text itself may identify its author. Treat raw text as sensitive data from day one."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عدّ كلمة",
          en: "Exercise 1: word count",
        },
        prompt: {
          ar: 'عدّ bad في ["bad", "good", "bad"].',
          en: 'Count bad in ["bad", "good", "bad"].',
        },
        requirements: {
          ar: ["count على قائمة."],
          en: ["count on list."],
        },
        hint: {
          ar: "مرتان.",
          en: "Twice.",
        },
        solution: {
          language: "python",
          code: 'words = ["bad", "good", "bad"]\nprint(words.count("bad"))',
          explanation: {
            ar: "العدد 2.",
            en: "Count is 2.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: كلمة مميزة",
          en: "Exercise 2: distinctive word",
        },
        prompt: {
          ar: "أي كلمة أعلى TF-IDF: «المنتج» في كل تعليق أم «مكسور» في قلة؟",
          en: "Which has higher TF-IDF: “product” in every review or “broken” in few?",
        },
        requirements: {
          ar: ["ندرة عامة."],
          en: ["Global rarity."],
        },
        hint: {
          ar: "الأندر أميز.",
          en: "Rarer is more distinctive.",
        },
        solution: {
          language: "text",
          code: "«مكسور» أعلى لأنها نادرة عامة ومميزة لفئة الشكاوى، بينما «المنتج» شائعة في الكل.",
          explanation: {
            ar: "ندرة ترفع الوزن.",
            en: "Rarity raises weight.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نص يتحول أرقامًا بمفردات تدريب فقط.",
      "TF-IDF يكافئ كلمات مميزة نادرة.",
      "عربي يحتاج توحيدًا واعيًا مختبرًا.",
      "أخطاء نص تقرأ يدويًا عينة عينة.",
      "أساس TF-IDF قوي قبل تعقيد عميق.",
    ],
    takeawaysEn: [
      "Text becomes numbers with training-only vocabulary.",
      "TF-IDF rewards rare distinctive words.",
      "Arabic needs conscious, tested normalisation.",
      "Text errors are read manually sample by sample.",
      "TF-IDF baseline is strong before deep complexity.",
    ],
    glossary: [
      {
        term: "Bag of words",
        termAr: "حقيبة كلمات",
        definition: {
          ar: "عدّ كلمات وثيقة متجاهلًا ترتيبًا غالبًا.",
          en: "Counting document words, mostly ignoring order.",
        },
      },
      {
        term: "TF-IDF",
        termAr: "تكرار وندرة كلمة",
        definition: {
          ar: "وزن حضور محلي وندرة عامة.",
          en: "Weight of local presence and global rarity.",
        },
      },
      {
        term: "Vocabulary",
        termAr: "مفردات",
        definition: {
          ar: "كل كلمات التدريب المعروفة للنموذج.",
          en: "All training words known to the model.",
        },
      },
      {
        term: "Normalisation",
        termAr: "توحيد نص",
        definition: {
          ar: "توحيد صور حروف وإطالات بقواعد موثقة.",
          en: "Unifying letter forms and elongations by documented rules.",
        },
      },
      {
        term: "N-gram",
        termAr: "ن-غرام",
        definition: {
          ar: "تسلسل كلمات متجاورة كخاصية.",
          en: "Sequence of adjacent words as a feature.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — bag of words vocabulary\ndocs = ["good product", "bad product", "good service"]\nvocab = sorted(set(word for doc in docs for word in doc.split()))\nprint(vocab)\nprint([doc.split().count("good") for doc in docs])',
    quiz: [
      {
        questionAr: "بنيت مفردات TF-IDF على كل البيانات قبل التقسيم. الخلل؟",
        questionEn:
          "Built TF-IDF vocabulary on all data before splitting. Flaw?",
        optionsAr: [
          "كلمات كثيرة",
          "تسرب اختبار للتدريب",
          "ترتيب أبجدي",
          "لا خلل",
        ],
        optionsEn: [
          "Too many words",
          "Test leakage into training",
          "Alphabetical order",
          "No flaw",
        ],
        answer: 1,
        explanationAr: "المفردات من التدريب فقط.",
        explanationEn: "Vocabulary from training only.",
      },
      {
        questionAr: "كلمة في كل وثيقة وزن TF-IDF لها؟",
        questionEn: "Word in every document, its TF-IDF weight?",
        optionsAr: [
          "الأعلى دائمًا",
          "سالب كبير",
          "منخفض قريب من صفر تمييزًا",
          "واحد حتمًا",
        ],
        optionsEn: [
          "Always highest",
          "Large negative",
          "Low, near zero discriminating",
          "Certainly one",
        ],
        answer: 2,
        explanationAr: "الشائع لا يميز فئات.",
        explanationEn: "Common words do not distinguish classes.",
      },
      {
        questionAr: "تعليق ساخر صُنّف إيجابيًا. خطوة تحسين أولى؟",
        questionEn:
          "Sarcastic comment classified positive. First improvement step?",
        optionsAr: [
          "حذف كل التعليقات",
          "رفع العتبة عشوائيًا",
          "تجاهل السخرية",
          "قراءة عينة أخطاء وجمع بيانات ممثلة",
        ],
        optionsEn: [
          "Delete all comments",
          "Raise threshold randomly",
          "Ignore sarcasm",
          "Read error sample and collect representative data",
        ],
        answer: 3,
        explanationAr: "الأخطاء تكشف نقص بيانات.",
        explanationEn: "Errors reveal data gaps.",
      },
      {
        questionAr: "لهجات بمعنى واحد فتتت المفردات. علاج واعٍ؟",
        questionEn:
          "Dialects with one meaning fragmented vocabulary. Conscious remedy?",
        optionsAr: [
          "توحيد موثق مختبر الأثر",
          "حذف لهجة كاملة",
          "ترجمة آلية عمياء",
          "لا علاج",
        ],
        optionsEn: [
          "Documented normalisation with tested effect",
          "Delete a whole dialect",
          "Blind machine translation",
          "No remedy",
        ],
        answer: 0,
        explanationAr: "توحيد يختبر لا يفرض ذوقًا.",
        explanationEn: "Normalisation is tested, not imposed by taste.",
      },
    ],
  },
  {
    slug: "ab-testing-causal-measurement",
    titleAr: "تجارب A/B والقياس السببي (A/B Testing): قرار بلا خداع ذاتي",
    titleEn:
      "A/B testing and causal measurement: decisions without self-deception",
    summaryAr:
      "تجربة عشوائية مضبوطة من فرضية وعينة ومقياس أساسي، ووقف مبكر واختبارات متعددة، وقراءة أثر بفترة وكلفة.",
    summaryEn:
      "A controlled randomised experiment from hypothesis, sample, and primary metric, with early stopping and multiple testing, reading effect with interval and cost.",
    duration: "100 دقيقة",
    source:
      "https://www.microsoft.com/en-us/research/group/experimentation-platform-exp/",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «تصنيف النصوص وTF-IDF (Text Classification): من تعليقات عربية إلى فئات قابلة للفعل». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 19 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Text classification and TF-IDF: from Arabic comments to actionable categories”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 19 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "صياغة فرضية ومقياس أساسي قبل التجربة.",
      "عشوائية سليمة ووحدة تخصيص صحيحة.",
      "حساب حجم عينة تقريبي لأثر مستهدف.",
      "تجنب وقف مبكر وانتقاء مقاييس بعد النتيجة.",
      "قراءة أثر بفترة ثقة وقيمة مال.",
    ],
    objectivesEn: [
      "State hypothesis and primary metric before the experiment.",
      "Sound randomisation and correct assignment unit.",
      "Approximate sample size for a target effect.",
      "Avoid early stopping and metric picking after results.",
      "Read effect with confidence interval and money value.",
    ],
    explanationAr: [
      "تجربة A/B تخصيص عشوائي لمستخدمين بين نسخة حالية وجديدة لقياس أثر سببي. العشوائية توازن مربكات معروفة ومجهولة في المتوسط، ففرق النتيجة ينسب للنسخة بثقة مقاسة.",
      "قبل البدء: فرضية، ومقياس أساسي واحد (Primary Metric)، وأثر أدنى يستحق، وحجم عينة ومدة. تغيير المقياس بعد رؤية النتائج انتقاء يصنع دلالة وهمية.",
      "الوقف المبكر عند أول دلالة يضخم إيجابيات كاذبة لأن التقلب يعبر العتبة صدفة مرات. التزم حجمًا مخططًا أو أساليب تسلسلية مصممة لذلك.",
      "اقرأ الأثر بفترة ثقة وقيمة: رفع تحويل 0.4 نقطة بفترة 0.1 إلى 0.7 على مليون زائر يعني طلبات وإيرادًا يقارن بكلفة. دلالة وحدها لا تقرر إطلاقًا.",
    ],
    explanationEn: [
      "An A/B test randomly assigns users between current and new versions to measure causal effect. Randomisation balances known and unknown confounders on average, so outcome differences attribute to version with measured confidence.",
      "Before starting: hypothesis, one primary metric, minimum worthwhile effect, sample size, and duration. Changing the metric after seeing results is cherry-picking that manufactures illusory significance.",
      "Stopping early at first significance inflates false positives because fluctuation crosses thresholds by chance repeatedly. Commit to planned size or sequential methods designed for it.",
      "Read effect with interval and value: conversion lift 0.4 points, interval 0.1 to 0.7, on a million visitors means orders and revenue compared with cost. Significance alone does not decide launch.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "تخصيص عشوائي لعشرة مستخدمين بين مجموعتين.",
            "شرح الأسطر بالترتيب: (1) random للعشوائية وبذرة ثابتة للتكرار. (2) users قائمة معرفات من صفر لتسعة. (3) shuffle تخلط الترتيب عشوائيًا. (4) أول خمسة مجموعة أ وآخر خمسة مجموعة ب مرتبين للعرض.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Randomly assigning ten users between two groups.",
            "Line by line: (1) random for randomness, fixed seed for reproducibility. (2) users are ids zero to nine. (3) shuffle randomises order. (4) First five group A, last five group B, sorted for display.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import random\n\nrandom.seed(3)\nusers = list(range(10))\nrandom.shuffle(users)\nprint(sorted(users[:5]))\nprint(sorted(users[5:]))",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "[0, 1, 5, 6, 9]\n[2, 3, 4, 7, 8]",
        },
      },
      {
        title: {
          ar: "حجم عينة وأثر أدنى",
          en: "Sample size and minimum effect",
        },
        paragraphs: {
          ar: [
            "أثر صغير يحتاج عينة ضخمة لكشفه، وأثر كبير يظهر بعينة أقل. حدد أثرًا أدنى يستحق كلفة التنفيذ قبل حساب عينة، وإلا تجربة تبحث عن لا شيء مهم.",
            "معدل أساسي منخفض كتحويل 1% يحتاج زوارًا أكثر من 20% لنفس الرفع النسبي. خطط بمدة تشمل دورة أسبوع كاملة لموسمية أيام.",
          ],
          en: [
            "Small effects need huge samples to detect; large effects appear with fewer. Define a minimum effect worth implementation cost before sizing, otherwise the experiment hunts for nothing important.",
            "A low baseline like 1% conversion needs more visitors than 20% for the same relative lift. Plan duration covering a full weekly cycle for day seasonality.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "visitors = 20000\nbaseline = 0.10\nlift = 0.01\nprint(int(visitors * baseline))\nprint(int(visitors * (baseline + lift)))",
          explanation: {
            ar: "طلبات أساسية ومتوقعة برفع نقطة واحدة.",
            en: "Baseline and expected orders with one-point lift.",
          },
          expectedOutput: "2000\n2200",
        },
      },
      {
        title: {
          ar: "مخاطر: تداخل وانتقاء ووقف مبكر",
          en: "Risks: interference, cherry-picking, early stopping",
        },
        paragraphs: {
          ar: [
            "تداخل (Interference) مستخدمو نسخة يؤثرون في أخرى كسوق مشترك يفسد عزل التجربة. وحدة تخصيص قد تحتاج مدينة لا مستخدمًا.",
            "مقاييس ثانوية كثيرة بلا تصحيح تضمن واحدة دالة صدفة. عيّن أساسيًا واحدًا وحارسات قليلة قبل البدء ووثّق خطة.",
          ],
          en: [
            "Interference, where one version's users affect the other's in a shared market, breaks experiment isolation. Assignment unit may need to be city, not user.",
            "Many secondary metrics without correction guarantee one significant by chance. Predefine one primary and few guardrails and document the plan.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "metrics = 20\nalpha = 0.05\nprint(round(1 - (1 - alpha) ** metrics, 3))",
          explanation: {
            ar: "احتمال دلالة كاذبة واحدة على الأقل في عشرين مقياسًا.",
            en: "Probability of at least one false significance in twenty metrics.",
          },
          expectedOutput: "0.642",
        },
        table: {
          title: {
            ar: "قرار: إطلاق نسخة؟",
            en: "Decision: launch the version?",
          },
          headers: {
            ar: ["النتيجة", "القرار", "لماذا"],
            en: ["Result", "Decision", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أثر فوق أدنى يستحق وفترة موجبة",
                "إطلاق بمتابعة حارسات",
                "قيمة ودليل معًا",
              ],
              cellsEn: [
                "Effect above minimum, positive interval",
                "Launch monitoring guardrails",
                "Value and evidence together",
              ],
            },
            {
              cellsAr: ["دال لكن أثر دون كلفة", "لا إطلاق", "دلالة بلا قيمة"],
              cellsEn: [
                "Significant but effect below cost",
                "No launch",
                "Significance without value",
              ],
            },
            {
              cellsAr: [
                "فترة واسعة تشمل صفرًا وكبيرًا",
                "تمديد أو عينة أكبر",
                "عدم يقين عالٍ",
              ],
              cellsEn: [
                "Wide interval spanning zero and large",
                "Extend or larger sample",
                "High uncertainty",
              ],
            },
            {
              cellsAr: ["حارسة تدهورت بشدة", "وقف أو إصلاح", "مكسب يكسر أساسًا"],
              cellsEn: [
                "Guardrail badly degraded",
                "Stop or fix",
                "Gain breaking a foundation",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: هل زر الشراء الجديد أفضل فعلًا؟ اختبار أ/ب",
          "en": "Hands-on: is the new buy button really better? An A/B test"
        },
        "paragraphs": {
          "ar": [
            "اختبار أ/ب (A/B Test) تقسيم الزوار عشوائيًا بين نسختين لقياس أيهما يحقق هدفًا أكثر، مع حساب هل الفرق حقيقي أم ضجيج صدفة. تخيّل متجرًا جرّب زر شراء أخضر بدل الأزرق أسبوعًا: اشترى 120 من 1000 زائر مع الأزرق، و150 من 1000 مع الأخضر. الفرق يبدو واضحًا، لكن العشوائية وحدها تصنع فروقًا أحيانًا.",
            "سطرًا سطرًا: نحسب نسبة الشراء في كل مجموعة: 12% مقابل 15%. ثم الخطأ المعياري للفرق يجمع تذبذب المجموعتين، وقيمة z تقسم الفرق على هذا التذبذب. إن تجاوزت z نحو 1.96 فالفرق دال إحصائيًا عند مستوى 5% الشائع، أي احتمال أن تصنعه الصدفة وحدها صغير. هنا z تساوي نحو 1.96، على الحافة تمامًا: قرار حكيم أن تجمع بيانات أكثر قبل التعميم، لا أن تحتفل مبكرًا."
          ],
          "en": [
            "An A/B test randomly splits visitors between two versions to measure which achieves a goal more, while checking whether the difference is real or chance noise. Imagine a shop trying a green buy button instead of blue for a week: 120 of 1000 visitors bought with blue, 150 of 1000 with green. The gap looks clear, but randomness alone sometimes manufactures gaps.",
            "Line by line: we compute each group's purchase rate: 12% versus 15%. Then the standard error of the difference combines both groups' variability, and the z value divides the difference by that variability. If z exceeds about 1.96 the difference is statistically significant at the common 5% level, meaning chance alone is unlikely to have made it. Here z is about 1.96, right on the edge: the wise decision is collecting more data before rolling out, not celebrating early."
          ]
        },
        "code": {
          "language": "python",
          "snippet": "import math\n# نتائج أسبوع: مشترون من كل 1000 زائر\nblue_buyers, green_buyers, n = 120, 150, 1000\np_blue = blue_buyers / n      # نسبة الشراء مع الأزرق\np_green = green_buyers / n    # نسبة الشراء مع الأخضر\nse = math.sqrt(p_blue*(1-p_blue)/n + p_green*(1-p_green)/n)\nz = (p_green - p_blue) / se   # الفرق مقسومًا على تذبذبه\nprint(f'blue: {p_blue:.0%}, green: {p_green:.0%}')\nprint(f'z = {z:.2f} (significant if above ~1.96)')",
          "explanation": {
            "ar": "قيمة z على الحافة تعني: الفرق واعد لكنه يحتاج بيانات أكثر قبل قرار التعميم.",
            "en": "A borderline z means the difference is promising but needs more data before a rollout decision."
          },
          "expectedOutput": "blue: 12%, green: 15%\nz = 1.96 (significant if above ~1.96)"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وقف عند أول دلالة",
          en: "Stopping at first significance",
        },
        body: {
          ar: "تقلب يعبر عتبة صدفة فيضخم كاذبًا.",
          en: "Fluctuation crosses threshold by chance, inflating false positives.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "انتقاء مقياس بعد النتيجة",
          en: "Picking metric after results",
        },
        body: {
          ar: "من مقاييس كثيرة واحدة دالة صدفة غالبًا.",
          en: "Among many metrics one is significant by chance often.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخصيص غير عشوائي فعليًا",
          en: "Effectively non-random assignment",
        },
        body: {
          ar: "أوائل مستخدمين لنسخة يخلط زمنًا بأثر.",
          en: "Early users to one version confounds time with effect.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أثر بطلبات",
          en: "Exercise 1: effect in orders",
        },
        prompt: {
          ar: "رفع تحويل 0.5 نقطة على 40000 زائر: طلبات إضافية؟",
          en: "Conversion lift 0.5 points on 40,000 visitors: extra orders?",
        },
        requirements: {
          ar: ["نسبة في زوار."],
          en: ["Rate times visitors."],
        },
        hint: {
          ar: "0.005 في 40000.",
          en: "0.005 times 40000.",
        },
        solution: {
          language: "python",
          code: "print(int(40000 * 0.005))",
          explanation: {
            ar: "200 طلب إضافي.",
            en: "200 extra orders.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة تجربة",
          en: "Exercise 2: experiment plan",
        },
        prompt: {
          ar: "اكتب فرضية ومقياسًا أساسيًا لزر شراء جديد.",
          en: "Write hypothesis and primary metric for a new buy button.",
        },
        requirements: {
          ar: ["فرضية قابلة قياس ومقياس واحد."],
          en: ["Measurable hypothesis and one metric."],
        },
        hint: {
          ar: "تحويل شراء لكل زائر.",
          en: "Purchase conversion per visitor.",
        },
        solution: {
          language: "text",
          code: "الفرضية: زر أوضح يرفع تحويل الشراء. المقياس الأساسي: نسبة زوار أكملوا شراءً خلال 7 أيام.",
          explanation: {
            ar: "خطة قبل النتيجة.",
            en: "Plan before results.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عشوائية تصنع قياسًا سببيًا.",
      "مقياس أساسي وخطة قبل البدء.",
      "وقف مبكر وانتقاء يصنعان دلالة وهمية.",
      "أثر بفترة وقيمة مال يقرر إطلاقًا.",
      "حارسات تحمي مكسبًا من كسر أساس.",
    ],
    takeawaysEn: [
      "Randomisation creates causal measurement.",
      "Primary metric and plan before starting.",
      "Early stopping and cherry-picking manufacture significance.",
      "Effect with interval and money value decides launch.",
      "Guardrails protect gains from breaking foundations.",
    ],
    glossary: [
      {
        term: "A/B test",
        termAr: "تجربة أ ب",
        definition: {
          ar: "تخصيص عشوائي بين نسختين لقياس أثر.",
          en: "Random assignment between versions measuring effect.",
        },
      },
      {
        term: "Primary metric",
        termAr: "مقياس أساسي",
        definition: {
          ar: "مقياس قرار واحد معيّن مسبقًا.",
          en: "One predeclared decision metric.",
        },
      },
      {
        term: "Guardrail metric",
        termAr: "مقياس حارس",
        definition: {
          ar: "مقياس لا يجب تدهوره رغم المكسب.",
          en: "Metric that must not degrade despite gain.",
        },
      },
      {
        term: "Interference",
        termAr: "تداخل تجربة",
        definition: {
          ar: "تأثير نسخة في مستخدمي أخرى.",
          en: "One version affecting another's users.",
        },
      },
      {
        term: "Minimum detectable effect",
        termAr: "أدنى أثر قابل كشف",
        definition: {
          ar: "أصغر أثر تصمم التجربة لرؤيته.",
          en: "Smallest effect the experiment is designed to see.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — random assignment\nimport random\n\nrandom.seed(3)\nusers = list(range(10))\nrandom.shuffle(users)\nprint(sorted(users[:5]))\nprint(sorted(users[5:]))",
    quiz: [
      {
        questionAr: "دلالة ظهرت يومًا ثانيًا فأوقفت التجربة وأطلقت. الخلل؟",
        questionEn:
          "Significance appeared day two; stopped and launched. Flaw?",
        optionsAr: [
          "عينة كبيرة",
          "مقياس أساسي",
          "وقف مبكر يضخم إيجابية كاذبة",
          "عشوائية سليمة",
        ],
        optionsEn: [
          "Large sample",
          "Primary metric",
          "Early stopping inflates false positives",
          "Sound randomisation",
        ],
        answer: 2,
        explanationAr: "تقلب يعبر عتبة صدفة.",
        explanationEn: "Fluctuation crosses threshold by chance.",
      },
      {
        questionAr: "عشرون مقياسًا ثانويًا واحدها دال فاحتفلت به. المشكلة؟",
        questionEn:
          "Twenty secondary metrics, one significant, celebrated. Problem?",
        optionsAr: [
          "حارسة جيدة",
          "أثر كبير",
          "فترة ضيقة",
          "اختبارات متعددة وانتقاء بعد نتيجة",
        ],
        optionsEn: [
          "Good guardrail",
          "Large effect",
          "Narrow interval",
          "Multiple testing and post-result picking",
        ],
        answer: 3,
        explanationAr: "واحدة دالة صدفة متوقعة.",
        explanationEn: "One significant by chance is expected.",
      },
      {
        questionAr: "أثر دال 0.01 نقطة وكلفة تنفيذ ضخمة. قرار إطلاق؟",
        questionEn:
          "Significant 0.01-point effect, huge implementation cost. Launch?",
        optionsAr: [
          "لا، أثر دون قيمة كلفته",
          "نعم للدلالة",
          "نعم فورًا",
          "بلا حساب",
        ],
        optionsEn: [
          "No, effect below its cost value",
          "Yes for significance",
          "Yes immediately",
          "Without calculation",
        ],
        answer: 0,
        explanationAr: "قيمة الأثر تقرر.",
        explanationEn: "Effect value decides.",
      },
      {
        questionAr: "سوق مشترك بائعو نسخة يؤثرون في مشتري أخرى. خطر؟",
        questionEn:
          "Shared marketplace, one version's sellers affect other's buyers. Risk?",
        optionsAr: [
          "موسمية فقط",
          "تداخل يفسد عزل التجربة",
          "عينة طبقية",
          "ترميز أحادي",
        ],
        optionsEn: [
          "Seasonality only",
          "Interference breaking isolation",
          "Stratified sample",
          "One-hot encoding",
        ],
        answer: 1,
        explanationAr: "وحدة تخصيص قد تحتاج مدينة.",
        explanationEn: "Assignment unit may need city.",
      },
    ],
  },
  {
    slug: "model-deployment-monitoring-ethics",
    titleAr:
      "نشر النموذج ومراقبته وأخلاقياته (Deployment & Monitoring): من دفتر إلى خدمة مسؤولة",
    titleEn:
      "Model deployment, monitoring, and ethics: from notebook to responsible service",
    summaryAr:
      "تغليف نموذج بواجهة، مراقبة انحراف بيانات وأداء، إعادة تدريب منضبطة، وخصوصية وعدالة وشفافية قرار آلي.",
    summaryEn:
      "Packaging a model behind an interface, monitoring data and performance drift, disciplined retraining, and privacy, fairness, and transparency of automated decisions.",
    duration: "95 دقيقة",
    source: "https://scikit-learn.org/stable/model_persistence.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «تجارب A/B والقياس السببي (A/B Testing): قرار بلا خداع ذاتي». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 20 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “A/B testing and causal measurement: decisions without self-deception”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 20 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "تغليف نموذج وخط معالجته بإصدار موثق.",
      "مراقبة انحراف مدخلات وأداء بإنذارات.",
      "إعادة تدريب بمعيار وتحقق لا بجدول أعمى فقط.",
      "فحص عدالة عبر مجموعات وخصوصية بيانات.",
      "توثيق حدود نموذج وبطاقة نموذج للمستخدم.",
    ],
    objectivesEn: [
      "Package a model and its pipeline with documented version.",
      "Monitor input and performance drift with alerts.",
      "Retrain by criterion and validation, not blind schedule only.",
      "Check fairness across groups and data privacy.",
      "Document model limits and a model card for users.",
    ],
    explanationAr: [
      "النشر (Deployment) تحويل نموذج مدرب لخدمة تستقبل مدخلات وتعطي تنبؤًا، غالبًا واجهة برمجية API. خط المعالجة ينشر مع النموذج كوحدة واحدة بإصدار، وإلا اختلفت معالجة نشر عن تدريب.",
      "انحراف البيانات (Data Drift) تغير توزيع مدخلات عن تدريب: عملاء جدد أو موسم أو سعر. وانحراف أداء تدهور دقة فعلية يقاس بتسميات متأخرة. راقب الاثنين بإنذارات ولوحات.",
      "إعادة تدريب عند انحراف أو تدهور موثق، بتحقق على بيانات حديثة ومقارنة بالنموذج الحالي قبل استبدال. نشر صامت لنموذج جديد بلا مقارنة مخاطرة إنتاج.",
      "أخلاقيات: بيانات شخصية بأقل قدر وغرض معلن وحماية، وعدالة بفحص أخطاء عبر مجموعات، وشفافية ببطاقة نموذج (Model Card) تقول استخدامًا مقصودًا وحدودًا وأداء مجموعات. قرار آلي مؤثر يحتاج مسار اعتراض بشري.",
    ],
    explanationEn: [
      "Deployment turns a trained model into a service receiving inputs and returning predictions, often an API. The pipeline deploys with the model as one versioned unit, otherwise serving preprocessing diverges from training.",
      "Data drift is input distribution changing from training: new customers, season, or price. Performance drift is actual accuracy decay measured with delayed labels. Monitor both with alerts and dashboards.",
      "Retrain on documented drift or decay, validating on recent data and comparing with the current model before replacement. Silent deployment of a new model without comparison is a production risk.",
      "Ethics: minimal personal data with declared purpose and protection, fairness by checking errors across groups, transparency via a model card stating intended use, limits, and group performance. Consequential automated decisions need a human appeal path.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "دالة تنبؤ بسيطة كواجهة نموذج: مدخلات واحتمال مخرج.",
            "شرح الأسطر بالترتيب: (1) دالة تأخذ حداثة أيام وعدد مشتريات. (2) درجة تزيد بحداثة قديمة وتنقص بمشتريات كثيرة. (3) حصر بين صفر وواحد كاحتمال وتقريب. (4) عميل غائب شهرًا احتمال تخلفه عالٍ ونشط حديث منخفض.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "A simple prediction function as model interface: inputs in, probability out.",
            "Line by line: (1) Function takes recency days and purchase count. (2) Score rises with old recency, falls with many purchases. (3) Clamp between zero and one as probability and round. (4) Month-absent customer high churn probability; recent active low.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def predict_churn(recency_days, purchases):\n    score = 0.02 * recency_days - 0.1 * purchases\n    return round(max(0.0, min(1.0, 0.5 + score)), 3)\n\nprint(predict_churn(30, 2))\nprint(predict_churn(2, 10))",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "0.9\n0.0",
        },
      },
      {
        title: {
          ar: "مراقبة انحراف بإنذار عملي",
          en: "Drift monitoring with practical alerts",
        },
        paragraphs: {
          ar: [
            "قارن توزيع مدخلات أسبوعيًا بمرجع تدريب: متوسط ونسب مفقود وفئات جديدة. تجاوز عتبة موثقة يفتح تحقيقًا لا إعادة تدريب تلقائية عمياء.",
            "تسميات أداء تتأخر غالبًا: تخلف يعرف بعد شهر. مؤشرات وكيلة مبكرة كتوزيع تنبؤات تنذر قبل اكتمال حقيقة.",
          ],
          en: [
            "Compare weekly input distributions with training reference: means, missing rates, new categories. Crossing a documented threshold opens investigation, not blind automatic retraining.",
            "Performance labels often lag: churn is known after a month. Early proxy indicators such as prediction distribution warn before truth completes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "train_mean = 120\nweek_means = [118, 122, 160, 175]\nfor mean in week_means:\n    print(mean, abs(mean - train_mean) / train_mean > 0.2)",
          explanation: {
            ar: "إنذار انحراف عند تجاوز تغير 20%.",
            en: "Drift alert beyond 20% change.",
          },
          expectedOutput: "118 False\n122 False\n160 True\n175 True",
        },
      },
      {
        title: {
          ar: "عدالة وخصوصية وبطاقة نموذج",
          en: "Fairness, privacy, and model card",
        },
        paragraphs: {
          ar: [
            "دقة إجمالية قد تخفي خطأ مضاعفًا لمجموعة صغيرة. قارن استدعاء ودقة عبر مجموعات ذات صلة قانونية وأخلاقية، وعالج بيانات أو عتبات بوعي موثق.",
            "بطاقة نموذج: غرض وبيانات تدريب وحدود وأداء مجموعات وإصدار ومالك ومسار اعتراض. بلا بطاقة لا يعرف مستخدم متى يثق ومتى يراجع بشريًا.",
          ],
          en: [
            "Overall accuracy can hide doubled error for a small group. Compare recall and precision across legally and ethically relevant groups, and remedy data or thresholds with documented awareness.",
            "A model card: purpose, training data, limits, group performance, version, owner, and appeal path. Without it users do not know when to trust or seek human review.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'recall = {"group_a": 0.90, "group_b": 0.65}\nprint(round(recall["group_a"] - recall["group_b"], 2))',
          explanation: {
            ar: "فجوة استدعاء بين مجموعتين تستحق تحقيقًا.",
            en: "Recall gap between groups deserving investigation.",
          },
          expectedOutput: "0.25",
        },
        table: {
          title: {
            ar: "قرار: تشغيل نموذج",
            en: "Decision: operating a model",
          },
          headers: {
            ar: ["الإشارة", "الإجراء", "لماذا"],
            en: ["Signal", "Action", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "انحراف مدخلات فوق عتبة",
                "تحقيق مصدر قبل إعادة تدريب",
                "سبب قد يكون عطل بيانات",
              ],
              cellsEn: [
                "Input drift above threshold",
                "Investigate source before retraining",
                "Cause may be data outage",
              ],
            },
            {
              cellsAr: [
                "أداء حديث أفضل بتحقق",
                "استبدال تدريجي بمراقبة",
                "مقارنة قبل مخاطرة",
              ],
              cellsEn: [
                "Recent performance better validated",
                "Gradual replacement with monitoring",
                "Compare before risk",
              ],
            },
            {
              cellsAr: [
                "فجوة عدالة كبيرة",
                "إيقاف أو علاج موثق",
                "ضرر مجموعة لا يخفيه متوسط",
              ],
              cellsEn: [
                "Large fairness gap",
                "Stop or documented remedy",
                "Group harm not hidden by average",
              ],
            },
            {
              cellsAr: [
                "قرار مؤثر بلا اعتراض",
                "مسار مراجعة بشرية",
                "مساءلة وتصحيح",
              ],
              cellsEn: [
                "Consequential decision, no appeal",
                "Human review path",
                "Accountability and correction",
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
          ar: "نشر نموذج بلا خط معالجته",
          en: "Deploying model without its pipeline",
        },
        body: {
          ar: "معالجة مختلفة تنتج تنبؤات غريبة صامتة.",
          en: "Different preprocessing yields silently strange predictions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة تدريب تلقائية على بيانات منحرفة فاسدة",
          en: "Auto-retraining on corrupted drifted data",
        },
        body: {
          ar: "عطل مصدر يصبح نموذجًا جديدًا أسوأ.",
          en: "A source outage becomes a worse new model.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "دقة إجمالية تخفي ظلم مجموعة",
          en: "Overall accuracy hiding group harm",
        },
        body: {
          ar: "متوسط يبتلع خطأ أقلية مضاعفًا.",
          en: "Average swallows doubled minority error.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: النموذج المنشور قد يسرّب بيانات تدريبه",
          "en": "Security and privacy: a deployed model may leak its training data"
        },
        "body": {
          "ar": "نماذج مدرّبة على بيانات حساسة قد تعيد إنتاج أجزاء منها عند استجوابها بذكاء، وواجهة تنبؤ مفتوحة بلا حدود تتيح استخراج سلوك النموذج كله. الدفاع: حدّد معدل الطلبات، وراقب أنماط الاستجواب الشاذة، واختبر قبل النشر هل يستطيع مهاجم استرجاع سجلات تدريب حقيقية، ولا تنشر نموذجًا مدرّبًا على بيانات لا تملك حق استخدامها.",
          "en": "Models trained on sensitive data may reproduce parts of it when cleverly interrogated, and an unbounded prediction API lets attackers extract the model's whole behavior. Defense: rate-limit requests, monitor anomalous interrogation patterns, test before deployment whether an attacker can recover real training records, and never deploy a model trained on data you have no right to use."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إنذار انحراف",
          en: "Exercise 1: drift alert",
        },
        prompt: {
          ar: "متوسط تدريب 100 وأسبوعي 130 وعتبة 20%: إنذار؟",
          en: "Training mean 100, weekly 130, threshold 20%: alert?",
        },
        requirements: {
          ar: ["تغير نسبي."],
          en: ["Relative change."],
        },
        hint: {
          ar: "30 على 100.",
          en: "30 over 100.",
        },
        solution: {
          language: "python",
          code: "print(abs(130 - 100) / 100 > 0.2)",
          explanation: {
            ar: "نعم تجاوز العتبة.",
            en: "Yes, exceeds threshold.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بطاقة نموذج",
          en: "Exercise 2: model card",
        },
        prompt: {
          ar: "اكتب سطر حدود لنموذج تخلف عملاء تجزئة.",
          en: "Write a limits line for a retail churn model.",
        },
        requirements: {
          ar: ["نطاق استخدام وحد واضح."],
          en: ["Use scope and clear limit."],
        },
        hint: {
          ar: "لا يستخدم لقرارات ائتمان.",
          en: "Not for credit decisions.",
        },
        solution: {
          language: "text",
          code: "الحدود: درب على عملاء تجزئة 2025 ولا يستخدم لقرارات ائتمان أو عملاء شركات دون تحقق جديد.",
          explanation: {
            ar: "حد استخدام صريح.",
            en: "Explicit use limit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نموذج وخط معالجته وحدة إصدار واحدة.",
      "انحراف مدخلات وأداء يراقبان بإنذارات.",
      "إعادة تدريب بتحقق ومقارنة قبل استبدال.",
      "عدالة مجموعات لا تخفيها دقة إجمالية.",
      "بطاقة نموذج واعتراض بشري لقرار مؤثر.",
    ],
    takeawaysEn: [
      "Model and pipeline are one versioned unit.",
      "Input and performance drift are monitored with alerts.",
      "Retrain with validation and comparison before replacement.",
      "Group fairness is not hidden by overall accuracy.",
      "Model card and human appeal for consequential decisions.",
    ],
    glossary: [
      {
        term: "Deployment",
        termAr: "نشر نموذج",
        definition: {
          ar: "تحويل نموذج لخدمة تنبؤ عاملة.",
          en: "Turning a model into a working prediction service.",
        },
      },
      {
        term: "Data drift",
        termAr: "انحراف بيانات",
        definition: {
          ar: "تغير توزيع مدخلات عن تدريب.",
          en: "Input distribution changing from training.",
        },
      },
      {
        term: "Model card",
        termAr: "بطاقة نموذج",
        definition: {
          ar: "وثيقة غرض وحدود وأداء مجموعات.",
          en: "Document of purpose, limits, and group performance.",
        },
      },
      {
        term: "Fairness",
        termAr: "عدالة نموذج",
        definition: {
          ar: "أخطاء متوازنة عبر مجموعات ذات صلة.",
          en: "Balanced errors across relevant groups.",
        },
      },
      {
        term: "API",
        termAr: "واجهة برمجية",
        definition: {
          ar: "باب تستقبل به خدمة طلبات وتعطي ردودًا.",
          en: "Door through which a service receives requests and replies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — prediction function interface\ndef predict_churn(recency_days, purchases):\n    score = 0.02 * recency_days - 0.1 * purchases\n    return round(max(0.0, min(1.0, 0.5 + score)), 3)\n\nprint(predict_churn(30, 2))\nprint(predict_churn(2, 10))",
    quiz: [
      {
        questionAr: "متوسط مدخلات قفز 60% بعد عطل مصدر بيانات. إجراء أول؟",
        questionEn:
          "Input mean jumped 60% after a data source outage. First action?",
        optionsAr: [
          "إعادة تدريب فورية",
          "حذف المراقبة",
          "نشر صامت",
          "تحقيق مصدر قبل إعادة تدريب",
        ],
        optionsEn: [
          "Immediate retraining",
          "Delete monitoring",
          "Silent deployment",
          "Investigate source before retraining",
        ],
        answer: 3,
        explanationAr: "عطل بيانات ليس تغير عالم حقيقيًا.",
        explanationEn: "Data outage is not real world change.",
      },
      {
        questionAr: "دقة إجمالية 95% واستدعاء مجموعة صغيرة نصف الباقي. قراءة؟",
        questionEn:
          "Overall accuracy 95%, small-group recall half the rest. Reading?",
        optionsAr: [
          "فجوة عدالة تستحق علاجًا موثقًا",
          "نموذج مثالي",
          "تجاهل أقلية",
          "رفع دقة إجمالية فقط",
        ],
        optionsEn: [
          "Fairness gap deserving documented remedy",
          "Perfect model",
          "Ignore minority",
          "Raise overall accuracy only",
        ],
        answer: 0,
        explanationAr: "متوسط يخفي ضرر مجموعة.",
        explanationEn: "Average hides group harm.",
      },
      {
        questionAr: "نشرت نموذجًا بمعالجة يدوية مختلفة عن تدريب. خطر؟",
        questionEn:
          "Deployed model with manual preprocessing differing from training. Risk?",
        optionsAr: [
          "سرعة زائدة",
          "تنبؤات غريبة صامتة لاختلاف معالجة",
          "إصدار أوضح",
          "لا خطر",
        ],
        optionsEn: [
          "Excess speed",
          "Silently strange predictions from preprocessing mismatch",
          "Clearer version",
          "No risk",
        ],
        answer: 1,
        explanationAr: "خط معالجة ينشر مع نموذج.",
        explanationEn: "Pipeline deploys with model.",
      },
      {
        questionAr: "قرار آلي يرفض خدمة مؤثرة بلا اعتراض. نقص أخلاقي؟",
        questionEn:
          "Automated decision denies consequential service with no appeal. Ethical gap?",
        optionsAr: [
          "لون واجهة",
          "حجم نموذج",
          "غياب مراجعة بشرية ومساءلة",
          "سرعة رد",
        ],
        optionsEn: [
          "Interface colour",
          "Model size",
          "Missing human review and accountability",
          "Reply speed",
        ],
        answer: 2,
        explanationAr: "قرار مؤثر يحتاج مسار اعتراض.",
        explanationEn: "Consequential decisions need appeal path.",
      },
    ],
  },
  {
    slug: "data-science-capstone-portfolio-project",
    titleAr:
      "المشروع الختامي علوم البيانات (Capstone): مشروع محفظة كامل من سؤال إلى عرض قرار",
    titleEn:
      "Data science capstone: a complete portfolio project from question to decision presentation",
    summaryAr:
      "مشروع متكامل بسلم تقييم 100 نقطة: سؤال وبيانات وتنظيف واستكشاف ونموذج متحقق ومراقبة وعرض، جاهز لمحفظة أعمال.",
    summaryEn:
      "An integrated project with a 100-point rubric: question, data, cleaning, exploration, validated model, monitoring, and presentation, ready for a portfolio.",
    duration: "180 دقيقة",
    source: "https://scikit-learn.org/stable/user_guide.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «نشر النموذج ومراقبته وأخلاقياته (Deployment & Monitoring): من دفتر إلى خدمة مسؤولة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 21 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Model deployment, monitoring, and ethics: from notebook to responsible service”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 21 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "صياغة سؤال قرار ومعيار نجاح قبل بيانات.",
      "بناء خط كامل تنظيف واستكشاف ونموذج بلا تسرب.",
      "تقييم بأساس واختبار زمني أو محفوظ ومقاييس كلفة.",
      "عرض نتائج بحدود وعدالة وخطوة تالية.",
      "توثيق مشروع محفظة قابل إعادة تشغيل.",
    ],
    objectivesEn: [
      "Frame a decision question and success criterion before data.",
      "Build a full cleaning, exploration, and modelling pipeline without leakage.",
      "Evaluate with baseline, preserved or time test, and cost metrics.",
      "Present results with limits, fairness, and next step.",
      "Document a reproducible portfolio project.",
    ],
    explanationAr: [
      "المشروع الختامي (Capstone) يجمع الكورس في منتج واحد: سؤال قرار حقيقي لمتجر أو خدمة، وبيانات موثقة المصدر، وخط معالجة قابل إعادة تشغيل، ونموذج يهزم أساسًا، وعرض يقول ماذا نفعل وكم نثق.",
      "اختر نطاقًا يكمل: تنبؤ تخلف أو مبيعات أسبوع أو تصنيف شكاوى. مشروع صغير مكتمل بتحقق صادق أقوى محفظة من مشروع ضخم ناقص بدقة وهمية.",
      "سلم تقييم 100: سؤال ومعيار 15، بيانات وتنظيف موثق 20، استكشاف ورسوم صادقة 15، نموذج وأساس وتقييم بلا تسرب 30، حدود وعدالة ومراقبة 10، عرض وتوثيق إعادة تشغيل 10.",
      "محفظة أعمال (Portfolio) تعرض قرارك لا كودك فقط: ملخص تنفيذي، ورسم رسالة، وجدول مقاييس بأساس، وبطاقة نموذج، ورابط مستودع يعيد تشغيل النتائج ببذرة ثابتة.",
    ],
    explanationEn: [
      "The capstone combines the course into one product: a real decision question for a store or service, documented data source, reproducible pipeline, model beating a baseline, and presentation stating what to do and how much to trust.",
      "Choose completable scope: churn prediction, weekly sales, or complaint classification. A small complete project with honest validation is a stronger portfolio piece than a huge unfinished one with illusory accuracy.",
      "Rubric 100: question and criterion 15, data and documented cleaning 20, exploration and honest charts 15, model, baseline, and leakage-free evaluation 30, limits, fairness, and monitoring 10, presentation and reproducibility documentation 10.",
      "A portfolio shows your decision, not only code: executive summary, message chart, metrics table with baseline, model card, and repository link reproducing results with a fixed seed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "سلم تقييم المشروع ومجموعه وأثقل بند فيه.",
            "شرح الأسطر بالترتيب: (1) قاموس بنود تقييم ونقاطها. (2) sum تجمع النقاط لمئة كاملة. (3) max بالمفتاح يعطي أثقل بند: النموذج والتقييم.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Project rubric, its total, and heaviest item.",
            "Line by line: (1) Dict of rubric items and points. (2) sum totals points to a full hundred. (3) max by key gives heaviest item: model and evaluation.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rubric = {"question": 15, "data": 20, "explore": 15, "model": 30, "limits": 10, "present": 10}\nprint(sum(rubric.values()))\nprint(max(rubric, key=rubric.get))',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "100\nmodel",
        },
      },
      {
        title: {
          ar: "خطة تنفيذ بمراحل وفحوص",
          en: "Execution plan with stages and checks",
        },
        paragraphs: {
          ar: [
            "مراحل: (1) سؤال ومعيار ومالك قرار، (2) مصدر وترخيص وخصوصية، (3) تنظيف بسجل صفوف، (4) استكشاف بثلاث رسوم رسالة، (5) أساس ثم نموذج بخط معالجة وتقسيم صادق، (6) أخطاء وعدالة وحدود، (7) عرض ومراقبة مقترحة.",
            "فحص كل مرحلة: إجماليات قبل وبعد، ولا تسرب، وأساس مهزوم أو اعتراف صريح، ورسوم محاور صادقة، وبذرة ثابتة تعيد النتيجة.",
          ],
          en: [
            "Stages: (1) question, criterion, decision owner, (2) source, licence, privacy, (3) cleaning with row log, (4) exploration with three message charts, (5) baseline then model with pipeline and honest split, (6) errors, fairness, limits, (7) presentation and proposed monitoring.",
            "Each stage check: totals before and after, no leakage, baseline beaten or explicit admission, honest chart axes, fixed seed reproducing results.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stages = ["question", "data", "clean", "explore", "baseline", "model", "present"]\nfor i, stage in enumerate(stages, 1):\n    print(i, stage)',
          explanation: {
            ar: "مراحل مشروع مرقمة للتنفيذ.",
            en: "Numbered project stages for execution.",
          },
          expectedOutput:
            "1 question\n2 data\n3 clean\n4 explore\n5 baseline\n6 model\n7 present",
        },
      },
      {
        title: {
          ar: "عرض قرار لا عرض كود",
          en: "Presenting a decision, not code",
        },
        paragraphs: {
          ar: [
            "افتح بتوصية ورقم أثر وفترة ثقة، ثم دليل رسم وجدول أساس، ثم حدود ومخاطر وخطوة تالية بمالك وموعد. كود في ملحق ومستودع لمن يريد تدقيقًا.",
            "اعترف بما لا يعرفه نموذجك: نطاق بياناته ومجموعات ضعفه وانحراف متوقع. صدق الحدود علامة احتراف لا ضعف.",
          ],
          en: [
            "Open with recommendation, effect number, and confidence interval, then chart evidence and baseline table, then limits, risks, and next step with owner and date. Code belongs in appendix and repository for auditors.",
            "Admit what your model does not know: data scope, weak groups, expected drift. Honest limits signal professionalism, not weakness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "baseline_mae, model_mae = 30.0, 22.0\nimprovement = (baseline_mae - model_mae) / baseline_mae\nprint(round(improvement * 100, 1))",
          explanation: {
            ar: "تحسن نموذج عن أساس كنسبة مئوية.",
            en: "Model improvement over baseline as percentage.",
          },
          expectedOutput: "26.7",
        },
        table: {
          title: {
            ar: "سلم تقييم 100 نقطة",
            en: "100-point rubric",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل إنجاز"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["سؤال ومعيار نجاح", "15", "قرار ومالك وأثر أدنى"],
              cellsEn: [
                "Question and success criterion",
                "15",
                "Decision, owner, minimum effect",
              ],
            },
            {
              cellsAr: ["بيانات وتنظيف موثق", "20", "مصدر وسجل صفوف وقرارات"],
              cellsEn: [
                "Data and documented cleaning",
                "20",
                "Source, row log, decisions",
              ],
            },
            {
              cellsAr: [
                "استكشاف ورسوم صادقة",
                "15",
                "ثلاث رسوم رسالة بمحاور سليمة",
              ],
              cellsEn: [
                "Exploration and honest charts",
                "15",
                "Three message charts, sound axes",
              ],
            },
            {
              cellsAr: [
                "نموذج وأساس وتقييم بلا تسرب",
                "30",
                "اختبار صادق ومقاييس كلفة",
              ],
              cellsEn: [
                "Model, baseline, leakage-free evaluation",
                "30",
                "Honest test, cost metrics",
              ],
            },
            {
              cellsAr: ["حدود وعدالة ومراقبة", "10", "بطاقة نموذج وإنذارات"],
              cellsEn: [
                "Limits, fairness, monitoring",
                "10",
                "Model card and alerts",
              ],
            },
            {
              cellsAr: ["عرض وإعادة تشغيل", "10", "ملخص وبذرة ومستودع"],
              cellsEn: [
                "Presentation and reproducibility",
                "10",
                "Summary, seed, repository",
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
          ar: "نطاق ضخم لا يكمل",
          en: "Huge scope never finishing",
        },
        body: {
          ar: "مشروع صغير مكتمل أقوى من ضخم ناقص.",
          en: "Small complete beats huge unfinished.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "دقة بلا أساس ولا تسرب فحص",
          en: "Accuracy without baseline or leakage check",
        },
        body: {
          ar: "رقم وهمي ينهار عند تدقيق.",
          en: "Illusory number collapses under audit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عرض كود بلا توصية قرار",
          en: "Code presentation without decision recommendation",
        },
        body: {
          ar: "صاحب قرار يحتاج فعلًا وأثرًا وحدودًا.",
          en: "Decision maker needs action, effect, and limits.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نطاق مشروع",
          en: "Exercise 1: project scope",
        },
        prompt: {
          ar: "اختر مشروعًا يكمل في أسبوع واكتب سؤال قراره ومقياس نجاحه.",
          en: "Choose a one-week project; write its decision question and success metric.",
        },
        requirements: {
          ar: ["سؤال ومقياس وأثر أدنى."],
          en: ["Question, metric, minimum effect."],
        },
        hint: {
          ar: "تخلف أو مبيعات أو شكاوى.",
          en: "Churn, sales, or complaints.",
        },
        solution: {
          language: "text",
          code: "السؤال: أي عملاء تجزئة سيتخلفون خلال 30 يومًا لاستهداف احتفاظ؟ النجاح: استدعاء أعلى من أساس حداثة بكلفة إنذار مقبولة على اختبار زمني.",
          explanation: {
            ar: "نطاق قابل إكمال وقياس.",
            en: "Completable, measurable scope.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحسن عن أساس",
          en: "Exercise 2: baseline improvement",
        },
        prompt: {
          ar: "أساس MAE 40 ونموذج 32: نسبة تحسن؟",
          en: "Baseline MAE 40, model 32: improvement percentage?",
        },
        requirements: {
          ar: ["فرق على أساس."],
          en: ["Difference over baseline."],
        },
        hint: {
          ar: "8 على 40.",
          en: "8 over 40.",
        },
        solution: {
          language: "python",
          code: "print(round((40 - 32) / 40 * 100, 1))",
          explanation: {
            ar: "تحسن 20%.",
            en: "20% improvement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع كامل صغير أقوى من ضخم ناقص.",
      "سلم 100 يوزع جهدًا على قيمة حقيقية.",
      "أساس وتسرب فحص شرطا صدق نموذج.",
      "عرض يفتح بتوصية وأثر وحدود.",
      "محفظة تعرض قرارًا قابل تدقيق وإعادة تشغيل.",
    ],
    takeawaysEn: [
      "Small complete project beats huge unfinished.",
      "Rubric 100 allocates effort to real value.",
      "Baseline and leakage check are model honesty conditions.",
      "Presentation opens with recommendation, effect, limits.",
      "Portfolio shows an auditable, reproducible decision.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "مشروع ختامي",
        definition: {
          ar: "مشروع متكامل يجمع مهارات كورس.",
          en: "Integrated project combining course skills.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلم تقييم",
        definition: {
          ar: "بنود ونقاط معيار إنجاز معلن.",
          en: "Declared items and points for achievement.",
        },
      },
      {
        term: "Portfolio",
        termAr: "محفظة أعمال",
        definition: {
          ar: "عرض مشاريع وقرارات لصاحب عمل.",
          en: "Showcase of projects and decisions for employers.",
        },
      },
      {
        term: "Reproducibility",
        termAr: "قابلية إعادة تشغيل",
        definition: {
          ar: "نفس بيانات وكود وبذرة تعطي نفس نتيجة.",
          en: "Same data, code, and seed give same result.",
        },
      },
      {
        term: "Executive summary",
        termAr: "ملخص تنفيذي",
        definition: {
          ar: "توصية وأثر وحدود في فقرة قرار.",
          en: "Recommendation, effect, and limits in a decision paragraph.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — capstone rubric\nrubric = {"question": 15, "data": 20, "explore": 15, "model": 30, "limits": 10, "present": 10}\nprint(sum(rubric.values()))\nprint(max(rubric, key=rubric.get))',
    quiz: [
      {
        questionAr: "مشروع ضخم بدقة 99% بلا أساس وميزة مستقبلية. تقييم محفظة؟",
        questionEn:
          "Huge project, 99% accuracy, no baseline, future feature. Portfolio assessment?",
        optionsAr: [
          "ضعيف لاحتمال تسرب وغياب مقارنة",
          "ممتاز للدقة",
          "يكفي الحجم",
          "لا يحتاج حدودًا",
        ],
        optionsEn: [
          "Weak for likely leakage and missing comparison",
          "Excellent for accuracy",
          "Size suffices",
          "No limits needed",
        ],
        answer: 0,
        explanationAr: "صدق تقييم قبل رقم.",
        explanationEn: "Evaluation honesty before number.",
      },
      {
        questionAr: "أثقل بند بسلم المشروع؟",
        questionEn: "Heaviest rubric item?",
        optionsAr: [
          "عرض 10",
          "نموذج وأساس وتقييم بلا تسرب 30",
          "سؤال 15",
          "استكشاف 15",
        ],
        optionsEn: [
          "Presentation 10",
          "Model, baseline, leakage-free evaluation 30",
          "Question 15",
          "Exploration 15",
        ],
        answer: 1,
        explanationAr: "قلب المشروع تقييم صادق.",
        explanationEn: "Project core is honest evaluation.",
      },
      {
        questionAr: "عرض إدارة يبدأ بماذا؟",
        questionEn: "Management presentation opens with?",
        optionsAr: [
          "كود طويل",
          "قائمة مكتبات",
          "توصية وأثر وفترة وحدود",
          "تاريخ Python",
        ],
        optionsEn: [
          "Long code",
          "Library list",
          "Recommendation, effect, interval, limits",
          "Python history",
        ],
        answer: 2,
        explanationAr: "قرار قبل تفاصيل.",
        explanationEn: "Decision before details.",
      },
      {
        questionAr: "نموذج لم يهزم أساسًا على اختبار صادق. عرض أمين؟",
        questionEn:
          "Model did not beat baseline on honest test. Honest presentation?",
        optionsAr: [
          "إخفاء الأساس",
          "تغيير اختبار حتى ينجح",
          "ادعاء دقة تدريب",
          "اعتراف وتحليل سبب وخطوة تالية",
        ],
        optionsEn: [
          "Hide baseline",
          "Change test until it wins",
          "Claim training accuracy",
          "Admit, analyse cause, next step",
        ],
        answer: 3,
        explanationAr: "صدق نتيجة سلبية احتراف.",
        explanationEn: "Honest negative result is professionalism.",
      },
    ],
  },
];
