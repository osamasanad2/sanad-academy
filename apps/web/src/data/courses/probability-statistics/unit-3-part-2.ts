import type { CourseLesson } from "@/data/course-types";

export const probabilityUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "correlation-linear-regression",
    titleAr:
      "الارتباط والانحدار الخطي البسيط (Correlation and Simple Linear Regression): علاقة وتنبؤ بلا سببية زائفة",
    titleEn:
      "Correlation and simple linear regression: relationship and prediction without false causation",
    summaryAr:
      "مخطط مبعثر ومعامل ارتباط بيرسون، خط أقل مربعات وميل وقاطع، معامل تحديد وبواقٍ، تنبؤ داخل المدى وخارجه، وخلط وسببية وانحدار للمتوسط.",
    summaryEn:
      "Scatter plot and Pearson correlation, least-squares line with slope and intercept, coefficient of determination and residuals, prediction inside and outside range, and confounding, causation, and regression to the mean.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: اختبارات t ومربع كاي وتحليل التباين (t-Tests, Chi-Square and ANOVA): اختيار الاختبار بسؤال البيانات.",
    ],
    prerequisitesEn: [
      "Previous lesson: t-tests, chi-square, and ANOVA: choosing the test by the data question.",
    ],
    objectivesAr: [
      "قراءة مبعثر: اتجاه وقوة وشكل وشاذ.",
      "حساب ارتباط بيرسون وتفسيره بلا سببية.",
      "بناء خط انحدار أقل مربعات وتفسير ميل وقاطع بوحدات.",
      "حساب R² وبواقٍ وفحص نمطها.",
      "التنبؤ بحذر داخل مدى البيانات وتمييز خلط.",
    ],
    objectivesEn: [
      "Read scatter: direction, strength, shape, outliers.",
      "Compute Pearson correlation and interpret without causation.",
      "Build least-squares regression line and interpret slope/intercept with units.",
      "Compute R² and residuals and inspect their pattern.",
      "Predict cautiously within data range and identify confounding.",
    ],
    explanationAr: [
      "المبعثر (Scatter Plot) نقطة لكل فرد بمتغيرين: اتجاه موجب أو سالب، قوة تكدس حول نمط، شكل خطي أو منحنى، وشاذ مؤثر. ارسم قبل أي رقم؛ ارتباط واحد قد يخفي منحنى أو مجموعتين (أنسكومب).",
      "ارتباط بيرسون (Pearson Correlation, r) بين −1 و1 يقيس قوة واتجاه علاقة خطية فقط. r=0 لا يعني لا علاقة، قد تكون منحنى كاملة. ارتباط لا يعني سببية (Correlation ≠ Causation): متغير خالط (Confounder) كحرارة صيف يرفع آيس كريم وغرقًا معًا.",
      "انحدار خطي بسيط (Simple Linear Regression) خط ŷ=a+bx يقلل مجموع مربعات البواقي (Residuals: مشاهد ناقص متنبأ). الميل b تغير متنبأ في y لكل وحدة x بوحداتهما، والقاطع a تنبؤ عند x=0 قد لا معنى عملي له خارج المدى. استقراء (Extrapolation) خارج بيانات مقامرة.",
      "معامل التحديد R² نسبة تباين y المفسر خطيًا بـx في العينة؛ عالٍ لا يعني سببيًا ولا تنبؤًا مستقبليًا مضمونًا. بواقٍ بنمط منحنى تعني نموذجًا خطيًا ناقصًا. انحدار للمتوسط: متطرف اليوم أقرب للمتوسط غدًا بلا تدخل.",
    ],
    explanationEn: [
      "Scatter plot gives each individual a point with two variables: positive or negative direction, strength of clustering around pattern, linear or curved shape, influential outliers. Plot before any number; one correlation can hide a curve or two groups (Anscombe).",
      "Pearson correlation r between −1 and 1 measures strength and direction of linear relation only. R=0 does not mean no relation; it may be a perfect curve. Correlation is not causation: a confounder like summer heat raises both ice cream and drowning.",
      "Simple linear regression line ŷ=a+bx minimizes sum of squared residuals (observed minus predicted). Slope b is predicted y change per x unit, in their units; intercept a is prediction at x=0, possibly meaningless outside range. Extrapolation beyond data is gambling.",
      "Coefficient of determination R² is share of y variance explained linearly by x in sample; high does not mean causal or guaranteed future prediction. Patterned residuals mean linear model is lacking. Regression to the mean: today's extreme is nearer average tomorrow without intervention.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ساعات مذاكرة ودرجات خمسة طلاب: كلما زادت الساعات ارتفعت الدرجة تقريبًا. البرنامج يحسب ارتباطًا وخط انحدار ويتنبأ لست ساعات.",
            "شرح سطرًا سطرًا: (1) x ساعات وy درجات قوائم متناظرة. (2) correlation من statistics معامل بيرسون. (3) linear_regression يعيد ميلًا وقاطعًا بأقل مربعات. (4) تنبؤ عند x=6 بالخط. لاحظ وحدات الميل: درجات لكل ساعة.",
            "أضف طالبًا يذاكر 12 ساعة ودرجته 40 ولاحظ انهيار الارتباط: شاذ واحد قد يقود خطًا صغير العينة.",
          ],
          en: [
            "Study hours and scores of five students: more hours, higher score roughly. Program computes correlation, regression line, predicts at six hours.",
            "Line by line: (1) x hours and y scores paired lists. (2) correlation from statistics is Pearson r. (3) linear_regression returns least-squares slope and intercept. (4) prediction at x=6 from line. Note slope units: score points per hour.",
            "Add a student studying 12 hours scoring 40 and watch correlation collapse: one outlier can drive a small-sample line.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from statistics import correlation, linear_regression\nx = [1, 2, 3, 4, 5]\ny = [55, 62, 70, 78, 85]\nr = correlation(x, y)\nslope, intercept = linear_regression(x, y)\nprint("r:", round(r, 3), "R2:", round(r*r, 3))\nprint("slope:", round(slope, 2), "intercept:", round(intercept, 2))\nprint("predict 6h:", round(intercept + slope*6, 1))',
          explanation: {
            ar: "ارتباط وانحدار ساعات ودرجات.",
            en: "Correlation and regression of hours and scores.",
          },
          expectedOutput:
            "r: 1.0 R2: 0.999\nslope: 7.6 intercept: 47.2\npredict 6h: 92.8",
        },
      },
      {
        title: {
          ar: "بواقٍ تكشف نموذجًا ناقصًا",
          en: "Residuals reveal a lacking model",
        },
        paragraphs: {
          ar: [
            "بواقٍ عشوائية حول صفر تدعم خطيًا؛ قوس في البواقي يعني منحنى، وقمع متسع يعني تباينًا متغيرًا. R² وحده لا يرى النمط. نموذج تنبؤ يفحص بواقيه على بيانات لم يبنَ عليها (تحقق خارجي) قبل ثقة تشغيلية.",
            "شاذ مؤثر بعيد x قد يجر الميل؛ فحص حساسية بحذفه مؤقتًا واجب إفصاح لا حذف صامت.",
          ],
          en: [
            "Random residuals around zero support linearity; an arc means curve, widening funnel means changing variance. R² alone cannot see pattern. A prediction model checks residuals on data it was not built on (external validation) before operational trust.",
            "An influential far-x outlier can drag slope; sensitivity check temporarily removing it is disclosure duty, not silent deletion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from statistics import linear_regression\nx = [1,2,3,4,5]\ny = [55,62,70,78,85]\nslope, intercept = linear_regression(x, y)\nfor xi, yi in zip(x, y):\n    print(xi, yi, round(yi-(intercept+slope*xi),1))",
          explanation: {
            ar: "بواقي خط انحدار درجات.",
            en: "Residuals of score regression line.",
          },
          expectedOutput: "1 55 0.2\n2 62 -0.4\n3 70 0.0\n4 78 0.4\n5 85 -0.2",
        },
      },
      {
        title: {
          ar: "خلط وسببية وتجربة",
          en: "Confounding, causation, experiment",
        },
        paragraphs: {
          ar: [
            "ارتباط قهوة وقلق قد يخلطه نوم قليل أو ضغط عمل. دفاعات سببية: تجربة عشوائية، ضبط متغيرات بانحدار متعدد لاحقًا، ترتيب زمني، آلية معقولة، تكرار. انحدار رصدي يتنبأ جيدًا أحيانًا ويفسر سببيًا بحذر شديد.",
            "ضبط متغير وسيط أو مصادم قد يخلق انحيازًا؛ رسم سببي قبل اختيار ضوابط.",
          ],
          en: [
            "Coffee-anxiety association may be confounded by poor sleep or work stress. Causal defenses: randomized experiment, adjusting variables by multiple regression later, temporal order, plausible mechanism, replication. Observational regression sometimes predicts well and explains causally only with great caution.",
            "Adjusting a mediator or collider can create bias; causal diagram before choosing controls.",
          ],
        },
      },
      {
        title: {
          ar: "استقراء وانحدار للمتوسط",
          en: "Extrapolation and regression to the mean",
        },
        paragraphs: {
          ar: [
            "خط مبيعات بإعلان حتى 10 آلاف لا يتنبأ عند مليون: تشبع وسوق محدود. تنبؤ داخل مدى x المشاهد أأمن، وخارجه سيناريو افتراضي معلن. لاعب سجل رقمًا قياسيًا يتراجع غالبًا تاليًا بانحدار متوسط لا لعنة غلاف مجلة.",
            "تدخل بعد فترة سيئة قد يبدو ناجحًا لأن التالي أقرب للمتوسط أصلًا؛ مجموعة مقارنة تحسم.",
          ],
          en: [
            "Sales line on advertising up to 10 thousand does not predict at a million: saturation and finite market. Prediction inside observed x range is safer; outside is a declared hypothetical scenario. A record-breaking player usually declines next by regression to mean, not magazine-cover curse.",
            "Intervention after a bad period may look successful because next is nearer average anyway; a comparison group decides.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ارتباط أم انحدار أم تجربة؟",
            en: "Decision: correlation, regression, or experiment?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "حذر"],
            en: ["Question", "Tool", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "قوة علاقة خطية واتجاهها",
                "ارتباط r",
                "لا سببية ولا منحنى",
              ],
              cellsEn: [
                "Linear relation strength/direction",
                "Correlation r",
                "No causation, no curve",
              ],
            },
            {
              cellsAr: [
                "تنبؤ y من x داخل مدى",
                "انحدار خطي وبواقٍ",
                "استقراء خطر",
              ],
              cellsEn: [
                "Predict y from x within range",
                "Linear regression, residuals",
                "Extrapolation risk",
              ],
            },
            {
              cellsAr: ["أثر سببي تدخل", "تجربة عشوائية", "خلط رصدي"],
              cellsEn: [
                "Causal effect of intervention",
                "Randomized experiment",
                "Observational confounding",
              ],
            },
            {
              cellsAr: ["علاقة منحنى", "رسم ونموذج منحنى", "r قد يقرب صفرًا"],
              cellsEn: [
                "Curved relation",
                "Plot and curve model",
                "R may near zero",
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
          ar: "خطأ: ارتباط يعني سببية",
          en: "Mistake: correlation means causation",
        },
        body: {
          ar: "خالط أو عكس اتجاه أو صدفة؛ سببية تحتاج تصميمًا وآلية.",
          en: "Confounder, reverse direction, or chance; causation needs design and mechanism.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: r=0 يعني لا علاقة",
          en: "Mistake: r=0 means no relationship",
        },
        body: {
          ar: "علاقة منحنى كاملة قد تعطي r صفرًا؛ ارسم مبعثرًا دائمًا.",
          en: "Perfect curve can give r zero; always scatter-plot.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استقراء بعيد بخط مستقيم",
          en: "Mistake: far extrapolation with straight line",
        },
        body: {
          ar: "تشبع وحدود طبيعية تكسر الخط خارج المدى المشاهد.",
          en: "Saturation and natural limits break line outside observed range.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعلان ومبيعات",
          en: "Exercise: advertising and sales",
        },
        prompt: {
          ar: "بيانات إعلان x ومبيعات y لستة أشهر: احسب r وخطًا وتنبأ عند x=7 داخل مدى قريب.",
          en: "Advertising x and sales y for six months: compute r, line, predict at x=7 near range.",
        },
        requirements: {
          ar: ["استخدم statistics.", "فسر ميلًا بوحدات."],
          en: ["Use statistics.", "Interpret slope with units."],
        },
        hint: {
          ar: "ميل مبيعات لكل وحدة إعلان.",
          en: "Sales per advertising unit.",
        },
        solution: {
          language: "python",
          code: "from statistics import correlation, linear_regression\nx=[1,2,3,4,5,6]\ny=[20,24,27,33,36,41]\nslope, intercept = linear_regression(x,y)\nprint(round(correlation(x,y),3), round(slope,2), round(intercept,2))\nprint(round(intercept+slope*7,1))",
          explanation: {
            ar: "ارتباط قوي وميل قرب 4.2 مبيعات لكل إعلان.",
            en: "Strong correlation, slope about 4.2 sales per ad unit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بواقي نموذج",
          en: "Exercise: model residuals",
        },
        prompt: {
          ar: "لخط ŷ=10+2x احسب بواقي نقاط (1,13) و(2,14) و(3,17) ومجموع مربعاتها.",
          en: "For line ŷ=10+2x compute residuals at (1,13),(2,14),(3,17) and squared sum.",
        },
        requirements: {
          ar: ["مشاهد ناقص متنبأ.", "ربع واجمع."],
          en: ["Observed minus predicted.", "Square and sum."],
        },
        hint: {
          ar: "تنبؤات 12 و14 و16.",
          en: "Predictions 12, 14, 16.",
        },
        solution: {
          language: "python",
          code: "pts=[(1,13),(2,14),(3,17)]\nres=[y-(10+2*x) for x,y in pts]\nprint(res, sum(r*r for r in res))",
          explanation: {
            ar: "بواقٍ 1 و0 و1 ومجموع مربعات 2.",
            en: "Residuals 1, 0, 1; squared sum 2.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ارسم مبعثرًا قبل أي رقم.",
      "r خطي فقط ولا يعني سببية.",
      "الميل بوحدات y لكل x.",
      "R² تفسير عينة لا ضمان مستقبل.",
      "تنبؤ داخل مدى وبواقٍ مفحوصة.",
    ],
    takeawaysEn: [
      "Scatter-plot before any number.",
      "R is linear only, not causation.",
      "Slope is y units per x unit.",
      "R² is sample explanation, not future guarantee.",
      "Predict within range, residuals inspected.",
    ],
    glossary: [
      {
        term: "Pearson correlation",
        termAr: "ارتباط بيرسون",
        definition: {
          ar: "قوة واتجاه علاقة خطية بين −1 و1.",
          en: "Strength and direction of linear relation, −1 to 1.",
        },
      },
      {
        term: "Residual",
        termAr: "باقٍ",
        definition: {
          ar: "مشاهد ناقص متنبأ بالنموذج.",
          en: "Observed minus model-predicted.",
        },
      },
      {
        term: "R-squared",
        termAr: "معامل تحديد",
        definition: {
          ar: "نسبة تباين y المفسر خطيًا في العينة.",
          en: "Share of y variance explained linearly in sample.",
        },
      },
      {
        term: "Confounder",
        termAr: "متغير خالط",
        definition: {
          ar: "عامل يؤثر في متغيرين فيصنع ارتباطًا مضللًا.",
          en: "Factor affecting both variables, creating misleading association.",
        },
      },
      {
        term: "Extrapolation",
        termAr: "استقراء",
        definition: {
          ar: "تنبؤ خارج مدى البيانات المشاهد.",
          en: "Prediction outside observed data range.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Regression demo: slope with units\nfrom statistics import linear_regression\nx=[2,4,6,8]\ny=[50,60,72,80]\nslope, intercept = linear_regression(x,y)\nprint(round(slope,2), round(intercept,2))",
    quiz: [
      {
        questionAr: "r=−0.9 يعني؟",
        questionEn: "R=−0.9 means?",
        optionsAr: [
          "سببية سالبة مؤكدة",
          "لا علاقة",
          "علاقة خطية سالبة قوية",
          "ميل −0.9 حتمًا بوحدات y",
        ],
        optionsEn: [
          "Certain negative causation",
          "No relation",
          "Strong negative linear relation",
          "Slope necessarily −0.9 in y units",
        ],
        answer: 2,
        explanationAr: "إشارة اتجاه وقيمة قرب 1 قوة خطية.",
        explanationEn: "Sign direction, near 1 linear strength.",
      },
      {
        questionAr: "ميل انحدار 3 درجات لكل ساعة. تفسيره؟",
        questionEn: "Regression slope 3 points per hour. Interpretation?",
        optionsAr: [
          "كل ساعة تسبب 3 حتمًا",
          "ارتباط 3",
          "قاطع 3",
          "تنبؤ درجة يزيد 3 لكل ساعة إضافية داخل المدى",
        ],
        optionsEn: [
          "Each hour certainly causes 3",
          "Correlation 3",
          "Intercept 3",
          "Predicted score rises 3 per extra hour within range",
        ],
        answer: 3,
        explanationAr: "ميل تنبؤ بوحدات، سببية غير مضمونة.",
        explanationEn: "Predictive slope with units; causation not guaranteed.",
      },
      {
        questionAr: "R²=0.64 يعني؟",
        questionEn: "R²=0.64 means?",
        optionsAr: [
          "64% من تباين y مفسر خطيًا في العينة",
          "64% من النقاط على الخط",
          "احتمال سببية 64%",
          "ارتباط 0.64 حتمًا إشارة موجبة",
        ],
        optionsEn: [
          "64% of y variance explained linearly in sample",
          "64% of points on line",
          "Causation probability 64%",
          "Correlation necessarily +0.64",
        ],
        answer: 0,
        explanationAr: "نسبة تباين مفسر لا نقاط ولا سببية.",
        explanationEn: "Variance share explained, not points or causation.",
      },
      {
        questionAr: "آيس كريم وغرق يرتبطان صيفًا. التفسير الأرجح؟",
        questionEn:
          "Ice cream and drowning correlate in summer. Likely explanation?",
        optionsAr: [
          "آيس كريم يسبب غرقًا",
          "خالط حرارة وسباحة",
          "غرق يسبب آيس كريم",
          "ارتباط مستحيل",
        ],
        optionsEn: [
          "Ice cream causes drowning",
          "Confounding by heat and swimming",
          "Drowning causes ice cream",
          "Correlation impossible",
        ],
        answer: 1,
        explanationAr: "عامل ثالث يؤثر في الاثنين.",
        explanationEn: "Third factor affects both.",
      },
    ],
  },
  {
    slug: "multiple-regression-model-choice",
    titleAr:
      "الانحدار المتعدد واختيار النموذج والأخلاقيات (Multiple Regression, Model Choice and Ethics): ضبط بلا خداع",
    titleEn:
      "Multiple regression, model choice, and ethics: adjustment without deception",
    summaryAr:
      "انحدار بمتغيرات متعددة ومعاملات جزئية، اختيار متغيرات وإفراط ملاءمة وتحقق متقاطع، افتراضات وبواقٍ، وأخلاقيات بيانات وخصوصية وتحيز خوارزمي.",
    summaryEn:
      "Regression with multiple variables and partial coefficients, variable selection, overfitting and cross-validation, assumptions and residuals, and data ethics, privacy, and algorithmic bias.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: الارتباط والانحدار الخطي البسيط (Correlation and Simple Linear Regression): علاقة وتنبؤ بلا سببية زائفة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Correlation and simple linear regression: relationship and prediction without false causation.",
    ],
    objectivesAr: [
      "تفسير معامل جزئي بثبات بقية المتغيرات.",
      "تمييز ضبط خالط من ضبط وسيط أو مصادم.",
      "شرح إفراط ملاءمة وتحقق متقاطع وبيانات اختبار.",
      "فحص افتراضات انحدار متعدد وبواقيه.",
      "تطبيق أخلاقيات خصوصية وتحيز وشفافية نموذج.",
    ],
    objectivesEn: [
      "Interpret partial coefficient holding other variables fixed.",
      "Distinguish adjusting confounder from mediator or collider.",
      "Explain overfitting, cross-validation, and test data.",
      "Check multiple regression assumptions and residuals.",
      "Apply ethics of privacy, bias, and model transparency.",
    ],
    explanationAr: [
      "انحدار متعدد (Multiple Regression) ŷ=a+b1x1+b2x2+... معامل كل متغير أثره الجزئي بثبات الباقي رياضيًا. سعر منزل بمساحة وغرف وحي: معامل مساحة بعد ضبط حي يختلف عن ارتباطها الخام. ضبط جيد يزيل خلطًا، وضبط وسيط يخفي أثرًا، وضبط مصادم يصنع ارتباطًا وهميًا؛ رسم سببي قبل اختيار.",
      "إفراط ملاءمة (Overfitting) نموذج يحفظ ضجيج عينة فيفشل على جديد: متغيرات كثيرة وR² عالٍ داخل عينة لا يكفي. تحقق متقاطع (Cross-Validation) تدريب واختبار على أجزاء متبادلة، وبيانات اختبار محتجزة لم تلمس حتى النهاية، وبساطة مفضلة عند تساوي أداء.",
      "افتراضات: علاقة خطية بمعاملات، استقلال أخطاء، تباين ثابت تقريبًا، لا تعدد خطي شديد يهز معاملات، وبواقٍ بلا نمط. انتهاك يعالج بتحويل أو نموذج آخر أو أخطاء معيارية قوية، لا بتجاهل.",
      "أخلاقيات: موافقة وخصوصية وتقليل بيانات، تحيز تاريخي يتعلمه نموذج فيديمه، شفافية حدود وقرارات مؤثرة وحق اعتراض بشري. إحصاء بلا أخلاق تقنية عمياء؛ نموذج دقيق ظالم ليس نجاحًا مهنيًا.",
    ],
    explanationEn: [
      "Multiple regression ŷ=a+b1x1+b2x2+... each coefficient is partial effect holding others mathematically fixed. House price by area, rooms, neighborhood: area coefficient after adjusting neighborhood differs from raw correlation. Good adjustment removes confounding; adjusting mediator hides effect; adjusting collider creates illusory association; causal diagram before choosing.",
      "Overfitting memorizes sample noise and fails on new data: many variables and high in-sample R² do not suffice. Cross-validation trains and tests on rotating parts; held-out test data untouched until end; simplicity preferred at equal performance.",
      "Assumptions: linear-in-coefficients relation, independent errors, roughly constant variance, no severe multicollinearity shaking coefficients, patternless residuals. Violations are treated by transform, another model, or robust standard errors—not ignoring.",
      "Ethics: consent, privacy, data minimization; historical bias learned and perpetuated by models; transparency of limits and consequential decisions with human appeal. Statistics without ethics is blind technique; an accurate unjust model is not professional success.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نموذج درجة: ŷ=40+5×ساعات+2×نوم. طالب يذاكر 4 وينام 7 تنبؤه 74. معامل ساعات 5 بثبات نوم، ومعامل نوم 2 بثبات مذاكرة.",
            "شرح سطرًا سطرًا: (1) دالة predict تجمع قاطعًا ومعاملين مضروبين بقيمتيهما. (2) نطبع تنبؤ طالبين يختلفان بساعة مذاكرة فيفرق التنبؤ 5. (3) وطالبين يختلفان بساعة نوم فيفرق 2. هكذا يقرأ معامل جزئي عمليًا.",
            "اسأل: هل نوم خالط أم وسيط بين مذاكرة ودرجة؟ إجابتك تغير هل تضبطه لتقدير أثر مذاكرة كلي.",
          ],
          en: [
            "Score model: ŷ=40+5×hours+2×sleep. Student studying 4, sleeping 7 predicts 74. Hours coefficient 5 holding sleep fixed; sleep coefficient 2 holding study fixed.",
            "Line by line: (1) predict function sums intercept and two coefficients times values. (2) print two students differing by study hour: prediction differs 5. (3) two differing by sleep hour: differs 2. That is reading a partial coefficient practically.",
            "Ask: is sleep a confounder or mediator between study and score? Your answer changes whether to adjust it for total study effect.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def predict(hours, sleep):\n    return 40 + 5*hours + 2*sleep\nprint(predict(4, 7))\nprint(predict(5, 7) - predict(4, 7))\nprint(predict(4, 8) - predict(4, 7))",
          explanation: {
            ar: "معاملات جزئية في نموذج درجتين.",
            en: "Partial coefficients in a two-variable score model.",
          },
          expectedOutput: "74\n5\n2",
        },
      },
      {
        title: {
          ar: "إفراط ملاءمة ببيانات اختبار",
          en: "Overfitting with test data",
        },
        paragraphs: {
          ar: [
            "نموذج بمتغيرات كثيرة قد يطابق تدريبًا بR²=0.99 ويهبط اختبارًا إلى 0.40، وبسيط تدريبه 0.80 واختباره 0.78 أصدق تعميمًا. الفجوة تشخيص إفراط. تحقق متقاطع يقدر أداء جديد قبل إطلاق.",
            "تسرب بيانات (Data Leakage) معلومة من مستقبل أو هدف تدخل تدريبًا فيضخم أداء وهميًا؛ افصل زمنيًا ووظيفيًا.",
          ],
          en: [
            "A many-variable model may fit training R²=0.99 and drop to test 0.40; a simple one training 0.80 test 0.78 generalizes honester. The gap diagnoses overfitting. Cross-validation estimates new-data performance before launch.",
            "Data leakage lets future or target information enter training, inflating illusory performance; separate temporally and functionally.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'models = [("complex", 0.99, 0.40), ("simple", 0.80, 0.78)]\nfor name, train, test in models:\n    print(name, "gap", round(train-test, 2))',
          explanation: {
            ar: "فجوة تدريب واختبار تشخص إفراطًا.",
            en: "Train-test gap diagnoses overfitting.",
          },
          expectedOutput: "complex gap 0.59\nsimple gap 0.02",
        },
      },
      {
        title: {
          ar: "تعدد خطي ومعاملات مهتزة",
          en: "Multicollinearity and shaky coefficients",
        },
        paragraphs: {
          ar: [
            "مساحة منزل وعدد غرفه مترابطان بشدة: معاملاتهما الفردية تتذبذب وإشارات قد تنقلب رغم تنبؤ كلي جيد. تفسير جزئي عندئذ هش؛ اجمع متغيرًا أو نظّم نموذجًا أو اكتفِ بتنبؤ معلن الحدود.",
            "أهمية متغير ليست معاملًا وحده عند ترابط؛ حذف وإعادة ملاءمة وتحقق يكشفان مساهمة.",
          ],
          en: [
            "House area and room count correlate strongly: individual coefficients fluctuate and signs may flip despite good overall prediction. Partial interpretation is then fragile; combine variables, regularize, or settle for prediction with declared limits.",
            "Variable importance is not coefficient alone under correlation; drop-and-refit with validation reveals contribution.",
          ],
        },
      },
      {
        title: {
          ar: "تحيز وخصوصية وشفافية",
          en: "Bias, privacy, transparency",
        },
        paragraphs: {
          ar: [
            "بيانات توظيف تاريخية متحيزة تعلم نموذجًا يرفض فئات؛ دقة على ماضٍ ظالم تديم ظلمًا. تدقيق أداء بمجموعات، وبيانات ممثلة، وإزالة وكلاء تمييز، ومراجعة بشرية لقرارات مصيرية. خصوصية: جمع أقل، إخفاء هوية حقيقي لا شكلي، وموافقة لغرض معلن.",
            "بطاقة نموذج توثق بيانات وحدود وأداء مجموعات واستخدامات محظورة.",
          ],
          en: [
            "Historically biased hiring data teaches a model to reject groups; accuracy on an unjust past perpetuates injustice. Audit performance by groups, representative data, remove discrimination proxies, human review for fateful decisions. Privacy: collect less, real not cosmetic anonymization, consent for declared purpose.",
            "A model card documents data, limits, group performance, and prohibited uses.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ضبط متغير أم لا؟",
            en: "Decision: adjust a variable or not?",
          },
          headers: {
            ar: ["دور المتغير", "الضبط", "سبب"],
            en: ["Variable role", "Adjust?", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "خالط يؤثر في سبب ونتيجة",
                "نعم غالبًا",
                "يزيل ارتباطًا وهميًا",
              ],
              cellsEn: [
                "Confounder affecting cause and outcome",
                "Usually yes",
                "Removes illusory association",
              ],
            },
            {
              cellsAr: [
                "وسيط على طريق الأثر",
                "لا لأثر كلي",
                "يخفي جزء أثر حقيقي",
              ],
              cellsEn: [
                "Mediator on effect path",
                "No for total effect",
                "Hides part of real effect",
              ],
            },
            {
              cellsAr: ["مصادم نتيجة مشتركة", "لا", "يصنع ارتباطًا وهميًا"],
              cellsEn: [
                "Collider common effect",
                "No",
                "Creates illusory association",
              ],
            },
            {
              cellsAr: [
                "متنبئ مستقل للتنبؤ فقط",
                "بحسب تحقق خارجي",
                "أداء لا سببية",
              ],
              cellsEn: [
                "Independent predictor for prediction",
                "By external validation",
                "Performance, not causation",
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
          ar: "خطأ: R² تدريب عالٍ يعني نموذجًا جيدًا",
          en: "Mistake: high training R² means good model",
        },
        body: {
          ar: "إفراط ملاءمة يحفظ ضجيجًا؛ أداء اختبار محتجَز هو الحكم.",
          en: "Overfitting memorizes noise; held-out test performance judges.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط كل متغير متاح",
          en: "Mistake: adjusting every available variable",
        },
        body: {
          ar: "وسيط ومصادم يفسدان سببية؛ رسم سببي يختار ضوابط.",
          en: "Mediator and collider corrupt causality; causal diagram chooses controls.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة كلية تخفي ظلم مجموعات",
          en: "Mistake: overall accuracy hides group injustice",
        },
        body: {
          ar: "دقق أداء بفئات متأثرة ووثق حدودًا وحق اعتراض.",
          en: "Audit performance by affected groups, document limits and appeal.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تنبؤ متعدد وحساسية",
          en: "Exercise: multiple prediction and sensitivity",
        },
        prompt: {
          ar: "نموذج سعر ŷ=50+2×مساحة−5×عمر+10×قرب. تنبأ لمساحة 100 وعمر 10 وقرب 1، وأثر زيادة مساحة 10 بثبات الباقي؟",
          en: "Price model ŷ=50+2×area−5×age+10×near. Predict area 100 age 10 near 1; effect of +10 area holding rest?",
        },
        requirements: {
          ar: ["عوض مباشرة.", "معامل مساحة ×10."],
          en: ["Substitute directly.", "Area coefficient ×10."],
        },
        hint: {
          ar: "50+200−50+10.",
          en: "50+200−50+10.",
        },
        solution: {
          language: "python",
          code: "def price(area, age, near):\n    return 50 + 2*area - 5*age + 10*near\nprint(price(100,10,1))\nprint(price(110,10,1)-price(100,10,1))",
          explanation: {
            ar: "تنبؤ 210 وزيادة مساحة ترفعه 20 بثبات الباقي.",
            en: "Prediction 210; area increase raises it 20 holding rest.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص إفراط",
          en: "Exercise: overfitting diagnosis",
        },
        prompt: {
          ar: "نموذجان: أ تدريب 0.95 اختبار 0.60، ب تدريب 0.82 اختبار 0.80. أيهما تختار ولماذا؟",
          en: "Two models: A train 0.95 test 0.60, B train 0.82 test 0.80. Which choose and why?",
        },
        requirements: {
          ar: ["قارن فجوة وأداء اختبار.", "تعميم لا حفظ."],
          en: [
            "Compare gap and test performance.",
            "Generalization, not memorization.",
          ],
        },
        hint: {
          ar: "اختبار أعلى وفجوة أصغر.",
          en: "Higher test, smaller gap.",
        },
        solution: {
          language: "python",
          code: 'for name, tr, te in [("A",0.95,0.60),("B",0.82,0.80)]:\n    print(name, round(tr-te,2), te)',
          explanation: {
            ar: "ب: اختبار 0.80 وفجوة 0.02 تعميم أصدق.",
            en: "B: test 0.80, gap 0.02, honester generalization.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معامل جزئي بثبات الباقي.",
      "ضبط بحسب دور سببي لا توفر.",
      "إفراط ملاءمة يفضحه اختبار محتجَز.",
      "بواقٍ وافتراضات فحص واجب.",
      "أخلاقيات وخصوصية وتحيز جزء نموذج.",
    ],
    takeawaysEn: [
      "Partial coefficient holds others fixed.",
      "Adjustment by causal role, not availability.",
      "Overfitting is exposed by held-out test.",
      "Residuals and assumptions must be checked.",
      "Ethics, privacy, bias are part of the model.",
    ],
    glossary: [
      {
        term: "Multiple regression",
        termAr: "انحدار متعدد",
        definition: {
          ar: "تنبؤ بمتغيرات متعددة ومعاملات جزئية.",
          en: "Prediction with multiple variables and partial coefficients.",
        },
      },
      {
        term: "Overfitting",
        termAr: "إفراط ملاءمة",
        definition: {
          ar: "حفظ ضجيج عينة وفشل على بيانات جديدة.",
          en: "Memorizing sample noise, failing on new data.",
        },
      },
      {
        term: "Cross-validation",
        termAr: "تحقق متقاطع",
        definition: {
          ar: "تدريب واختبار متبادل على أجزاء بيانات.",
          en: "Rotating train/test across data parts.",
        },
      },
      {
        term: "Multicollinearity",
        termAr: "تعدد خطي",
        definition: {
          ar: "ترابط شديد بين متنبئات يهز معاملاتها.",
          en: "Strong predictor correlation shaking coefficients.",
        },
      },
      {
        term: "Data leakage",
        termAr: "تسرب بيانات",
        definition: {
          ar: "دخول معلومة مستقبل أو هدف في تدريب.",
          en: "Future or target information entering training.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Multiple regression demo: partial effects\ndef predict(hours, sleep):\n    return 40 + 5*hours + 2*sleep\nprint([predict(h, 7) for h in [2,4,6]])",
    quiz: [
      {
        questionAr: "معامل مساحة في نموذج سعر بضبط حي يعني؟",
        questionEn:
          "Area coefficient in price model adjusting neighborhood means?",
        optionsAr: [
          "ارتباط مساحة الخام وحده",
          "سببية مؤكدة",
          "أهمية مساحة مطلقة",
          "أثر مساحة جزئي بثبات بقية متغيرات النموذج",
        ],
        optionsEn: [
          "Raw area correlation alone",
          "Certain causation",
          "Absolute area importance",
          "Partial area effect holding other model variables fixed",
        ],
        answer: 3,
        explanationAr: "تفسير جزئي داخل نموذج وافتراضاته.",
        explanationEn: "Partial interpretation inside model and assumptions.",
      },
      {
        questionAr: "تدريب R²=0.99 واختبار 0.40 تشخيصه؟",
        questionEn: "Train R²=0.99 test 0.40 diagnosis?",
        optionsAr: [
          "إفراط ملاءمة شديد",
          "نموذج مثالي",
          "بيانات اختبار خاطئة حتمًا",
          "لا مشكلة",
        ],
        optionsEn: [
          "Severe overfitting",
          "Perfect model",
          "Test data necessarily wrong",
          "No problem",
        ],
        answer: 0,
        explanationAr: "فجوة تعميم ضخمة.",
        explanationEn: "Huge generalization gap.",
      },
      {
        questionAr: "ضبط متغير وسيط عند تقدير أثر كلي؟",
        questionEn: "Adjusting mediator when estimating total effect?",
        optionsAr: [
          "ضروري دائمًا",
          "يخفي جزءًا من الأثر الحقيقي",
          "يزيل خلطًا فقط",
          "يرفع قوة حتمًا",
        ],
        optionsEn: [
          "Always necessary",
          "Hides part of real effect",
          "Only removes confounding",
          "Necessarily raises power",
        ],
        answer: 1,
        explanationAr: "الوسيط على طريق السبب إلى النتيجة.",
        explanationEn: "Mediator lies on cause-to-outcome path.",
      },
      {
        questionAr:
          "نموذج دقيق كليًا لكنه يرفض فئة تاريخيًا بلا مبرر. الحكم المهني؟",
        questionEn:
          "Overall accurate model rejecting a group historically without justification. Professional judgment?",
        optionsAr: [
          "نشر فوري لدقته",
          "إخفاء أداء مجموعات",
          "تدقيق تحيز وحدود ومراجعة بشرية قبل استخدام",
          "زيادة بيانات متحيزة",
        ],
        optionsEn: [
          "Immediate deployment for accuracy",
          "Hide group performance",
          "Bias audit, limits, human review before use",
          "Add biased data",
        ],
        answer: 2,
        explanationAr: "دقة على ماضٍ ظالم تديم ظلمًا.",
        explanationEn: "Accuracy on unjust past perpetuates injustice.",
      },
    ],
  },
  {
    slug: "statistics-capstone-study",
    titleAr:
      "مشروع ختامي: دراسة إحصائية كاملة (Capstone: A Complete Statistical Study) من سؤال إلى قرار موثق",
    titleEn:
      "Capstone: a complete statistical study from question to documented decision",
    summaryAr:
      "تتويج الكورس: تصميم دراسة أو تجربة A/B، جمع بيانات أخلاقي، وصف واستدلال ونموذج، تقرير بقرار وحدود وقابلية إعادة إنتاج، وسلّم تقييم 100 نقطة وخارطة تعلم تالية.",
    summaryEn:
      "Course culmination: design a study or A/B experiment, ethical data collection, description, inference, and model, a report with decision, limits, and reproducibility, a 100-point rubric, and next-learning roadmap.",
    duration: "180 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: الانحدار المتعدد واختيار النموذج والأخلاقيات (Multiple Regression, Model Choice and Ethics): ضبط بلا خداع.",
    ],
    prerequisitesEn: [
      "Previous lesson: Multiple regression, model choice, and ethics: adjustment without deception.",
    ],
    objectivesAr: [
      "صياغة سؤال قابل للقياس وتصميم دراسة أو تجربة مناسبة.",
      "جمع بيانات بتمثيل وأخلاقيات وتوثيق مصدر.",
      "تحليل وصفي واستدلالي باختيار أدوات مبرر.",
      "كتابة تقرير قرار بفترات وأحجام أثر وحدود.",
      "عرض إعادة إنتاج كاملة وخطة تعلم تالية.",
    ],
    objectivesEn: [
      "Formulate measurable question and design suitable study or experiment.",
      "Collect data with representation, ethics, and documented source.",
      "Analyze descriptively and inferentially with justified tool choice.",
      "Write decision report with intervals, effect sizes, and limits.",
      "Present full reproducibility and next-learning plan.",
    ],
    explanationAr: [
      "مشروعك الختامي دراسة كاملة لا تمرين صيغ: سؤال قرار حقيقي (تحويل صفحة، رضا عملاء، زمن استجابة، درجات تدخل تعليمي) وتصميم قبل جمع: مجتمع وعينة عشوائية أو تجربة مخصصة، متغيرات وتعريفات، حجم عينة بقوة أو هامش، وأخلاقيات موافقة وخصوصية. سؤال غامض ينتج تحليلًا غامضًا مهما دقت حساباته.",
      "تحليل بترتيب الكورس: وصف بشكل ومركز وانتشار، نموذج احتمالي أو توزيع مناسب، استدلال بفترة واختبار وحجم أثر، وانحدار عند سؤال علاقة بضبط مبرر. كل أداة تبرر بسؤال وشروط، وكل نتيجة بفترة لا رقم عارٍ.",
      "تقرير قرار: ملخص تنفيذي، سؤال وتصميم، بيانات وحدود تمثيل، نتائج برسوم صادقة، تفسير عملي وكلفة خطأ، قرار وتوصية ومتابعة قياس. إعادة إنتاج: كود وبذرة وبيانات أو وصف توليدها ونسخ أدوات. قارئ مستقل يجب أن يصل لنتيجتك.",
      "سلّم 100: سؤال وتصميم 20، بيانات وأخلاقيات 15، وصف 15، استدلال ونموذج 25، تفسير قرار وحدود 15، إعادة إنتاج وعرض 10. بعده: تحليل بيانات وعلوم بيانات وتعلم آلة وانحدار متقدم وبايزي، بأساس احتمالي الآن متين.",
    ],
    explanationEn: [
      "Your capstone is a complete study, not formula exercise: a real decision question (page conversion, customer satisfaction, response time, educational intervention scores) and design before collection: population and random sample or assigned experiment, variables and definitions, sample size by power or margin, consent and privacy ethics. A vague question yields vague analysis however precise its arithmetic.",
      "Analyze in course order: description by shape, center, spread; suitable probability model or distribution; inference by interval, test, effect size; regression for relationship questions with justified adjustment. Every tool justified by question and conditions, every result with interval not naked number.",
      "Decision report: executive summary, question and design, data and representation limits, results with honest charts, practical interpretation and error cost, decision, recommendation, follow-up measurement. Reproducibility: code, seed, data or generation description, tool versions. An independent reader must reach your result.",
      "Rubric 100: question and design 20, data and ethics 15, description 15, inference and model 25, decision interpretation and limits 15, reproducibility and presentation 10. Next: data analysis, data science, machine learning, advanced and Bayesian regression, now on solid probability foundation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نموذج مصغر: تجربة A/B تحويل صفحة، أ 120/1000 وب 150/1000. فرق 3 نقاط وفترة ثقة تقريبًا 0 إلى 6 نقاط؛ قرار إطلاق يحتاج عينة أكبر أو كلفة منخفضة تبرر مخاطرة.",
            "شرح سطرًا سطرًا: (1) نسبتا تحويل وحجم كل مجموعة. (2) فرق وخطأ معياري فرق نسبتين. (3) فترة 95% فرق ±1.96 خطأ. (4) نطبع قرارًا مشروطًا بكلفة: فترة تشمل صفرًا فلا حسم إحصائي. هكذا يربط رقم بقرار وحدود.",
            "صمم نسختك: سؤالك وبياناتك وأدواتك، واكتب قرارك المتوقع قبل التحليل لتقارن بعد النتيجة بصدق.",
          ],
          en: [
            "Miniature model: A/B page conversion, A 120/1000, B 150/1000. Difference 3 points, confidence interval roughly 0 to 6 points; launch decision needs larger sample or low cost justifying risk.",
            "Line by line: (1) two conversion proportions and group sizes. (2) difference and its standard error. (3) 95% interval difference ±1.96 error. (4) print cost-conditional decision: interval includes zero, no statistical settlement. That links number to decision and limits.",
            "Design your version: your question, data, tools; write expected decision before analysis to compare honestly after results.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'p_a, p_b, n = 120/1000, 150/1000, 1000\ndiff = p_b - p_a\nse = (p_a*(1-p_a)/n + p_b*(1-p_b)/n) ** 0.5\nlo, hi = diff - 1.96*se, diff + 1.96*se\nprint("diff:", round(diff,3), "95% CI:", round(lo,3), "to", round(hi,3))\nprint("includes zero:", lo <= 0 <= hi)',
          explanation: {
            ar: "نموذج مصغر لقرار A/B بفترة فرق.",
            en: "Miniature A/B decision by difference interval.",
          },
          expectedOutput:
            "diff: 0.03 95% CI: 0.0 to 0.06\nincludes zero: False",
        },
      },
      {
        title: {
          ar: "تصميم قبل بيانات: بروتوكول دراسة",
          en: "Design before data: study protocol",
        },
        paragraphs: {
          ar: [
            "اكتب بروتوكول صفحة: سؤال وقرار، مجتمع وعينة وطريقة عشوائية أو تخصيص، متغيرات وتعريفات قياس، حجم عينة مبرر، تحليل مخطط وفرضيات باتجاه، أخلاقيات وخصوصية، ومعيار نجاح عملي. تسجيل مسبق يحمي من صيد دلالة وتغيير سؤال بعد نتائج.",
            "بيانات موجودة؟ وثق مصدرها وفترة جمعها ومن غاب وتحيزات محتملة قبل تحليلها كأنها مصممة لك.",
          ],
          en: [
            "Write a one-page protocol: question and decision, population, sample, randomization or assignment, variables and measurement definitions, justified sample size, planned analysis and directional hypotheses, ethics and privacy, practical success criterion. Preregistration protects against significance hunting and changing question after results.",
            "Existing data? Document source, collection period, who is missing, likely biases before analyzing as if designed for you.",
          ],
        },
      },
      {
        title: {
          ar: "تحليل متكامل بلا قفزات",
          en: "Integrated analysis without leaps",
        },
        paragraphs: {
          ar: [
            "ابدأ وصفًا: جداول ورسوم وشكل ومركز وانتشار وشاذ مفحوص. ثم نموذج: توزيع أو انحدار بشروط. ثم استدلال: فترة واختبار وحجم أثر وقوة. ثم حساسية: نتيجة ببدائل معقولة وشاذ وبدونه. قفز من بيانات خام لقيمة p يخفي كل فهم.",
            "كل رقم في تقرير له مصدر حسابي قابل تتبع في كودك.",
          ],
          en: [
            "Start descriptive: tables, charts, shape, center, spread, inspected outliers. Then model: distribution or regression with conditions. Then inference: interval, test, effect size, power. Then sensitivity: results under reasonable alternatives, with and without outliers. Jumping raw data to p-value hides all understanding.",
            "Every report number has a traceable computational source in your code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from statistics import mean, median, stdev\nscores=[52,58,61,64,66,68,70,71,73,75,77,79,82,85,88,91]\nprint(len(scores), round(mean(scores),1), median(scores), round(stdev(scores),1), min(scores), max(scores))",
          explanation: {
            ar: "وصف أولي لبيانات مشروع.",
            en: "Initial description of project data.",
          },
          expectedOutput: "16 72.5 72.0 11.0 52 91",
        },
      },
      {
        title: {
          ar: "تقرير وعرض وشهادة وخارطة تالية",
          en: "Report, presentation, certificate, next roadmap",
        },
        paragraphs: {
          ar: [
            "اعرض في عشر دقائق: سؤال وقرار، تصميم، نتيجة رئيسية بفترة ورسم، حدود، توصية ومتابعة. أسئلة لجنة متوقعة: لماذا هذه العينة؟ لماذا هذا الاختبار؟ ماذا لو شاذ؟ ما كلفة خطأ؟ إجابات موثقة بسلّمك.",
            "اجتياز وحدات ببوابات 60% ومشروع ختامي وامتحان نهائي يمنح شهادة إتمام مسار احتمالات وإحصاء. تالٍ طبيعي: تحليل بيانات وتصورها، علوم بيانات، تعلم آلة، واستدلال بايزي متقدم.",
          ],
          en: [
            "Present in ten minutes: question and decision, design, main result with interval and chart, limits, recommendation and follow-up. Expected panel questions: why this sample? why this test? what about outliers? error cost? Answers documented in your rubric.",
            "Passing units at 60% gates, capstone, and final exam earns a Probability and Statistics track completion certificate. Natural next: data analysis and visualization, data science, machine learning, advanced Bayesian inference.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سلّم تقييم المشروع الختامي",
            en: "Decision: capstone rubric",
          },
          headers: {
            ar: ["البند", "نقاط", "دليل"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "سؤال وتصميم وبروتوكول",
                "20",
                "سؤال قرار وحجم عينة مبرر",
              ],
              cellsEn: [
                "Question, design, protocol",
                "20",
                "Decision question, justified sample size",
              ],
            },
            {
              cellsAr: [
                "بيانات وأخلاقيات وتمثيل",
                "15",
                "مصدر وموافقة وحدود غياب",
              ],
              cellsEn: [
                "Data, ethics, representation",
                "15",
                "Source, consent, missingness limits",
              ],
            },
            {
              cellsAr: ["وصف ونموذج واستدلال", "40", "شكل وفترة وأثر وشروط"],
              cellsEn: [
                "Description, model, inference",
                "40",
                "Shape, interval, effect, conditions",
              ],
            },
            {
              cellsAr: [
                "قرار وحدود وإعادة إنتاج",
                "25",
                "توصية وكود وبذرة وعرض",
              ],
              cellsEn: [
                "Decision, limits, reproducibility",
                "25",
                "Recommendation, code, seed, presentation",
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
          ar: "خطأ: سؤال يتغير بعد رؤية نتائج",
          en: "Mistake: question changes after seeing results",
        },
        body: {
          ar: "صيد دلالة مقنع؛ بروتوكول مسبق وفرضيات معلنة قبل تحليل.",
          en: "Disguised significance hunting; prior protocol and declared hypotheses before analysis.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير قيمة p وحيدة",
          en: "Mistake: reporting a lone p-value",
        },
        body: {
          ar: "بلا أثر وفترة وتصميم وحدود لا قرار مهني ممكن.",
          en: "Without effect, interval, design, limits no professional decision is possible.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات بلا مصدر أو أخلاقيات",
          en: "Mistake: data without source or ethics",
        },
        body: {
          ar: "تمثيل وموافقة وخصوصية شروط صدق لا ملحق شكلي.",
          en: "Representation, consent, privacy are truth conditions, not formal appendix.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مشروع: دراسة أو تجربة كاملة",
          en: "Project: complete study or experiment",
        },
        prompt: {
          ar: "نفذ دراسة بسؤال قرار وتصميم مسبق وبيانات موثقة وتحليل وصفي واستدلالي وتقرير قرار بحدود وإعادة إنتاج.",
          en: "Execute a study with decision question, prior design, documented data, descriptive and inferential analysis, decision report with limits and reproducibility.",
        },
        requirements: {
          ar: [
            "بروتوكول قبل جمع أو تحليل.",
            "فترة وحجم أثر لا p وحيدة.",
            "كود وبذرة ومصدر بيانات.",
          ],
          en: [
            "Protocol before collection or analysis.",
            "Interval and effect size, not lone p.",
            "Code, seed, data source.",
          ],
        },
        hint: {
          ar: "ابدأ بسؤال قرار واحد ضيق قابل قياس.",
          en: "Start with one narrow measurable decision question.",
        },
        solution: {
          language: "python",
          code: '# Capstone skeleton: replace with your study data\nfrom statistics import mean, median, stdev\ndata = [52,58,61,64,66,68,70,71,73,75,77,79,82,85,88,91]\nprint("n", len(data), "mean", round(mean(data),1), "median", median(data), "sd", round(stdev(data),1))\nprint("next: interval, test, effect, limits, decision")',
          explanation: {
            ar: "هيكل بداية وصفية لمشروعك الكامل.",
            en: "Descriptive starting skeleton for your full project.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة تقرير زميل",
          en: "Exercise: peer report review",
        },
        prompt: {
          ar: "راجع تقريرًا بسلّم المشروع: سؤال وتصميم وبيانات وأدوات وفترة وأثر وحدود وإعادة إنتاج، واكتب ثلاث ملاحظات قابلة تنفيذ.",
          en: "Review a report by capstone rubric: question, design, data, tools, interval, effect, limits, reproducibility; write three actionable notes.",
        },
        requirements: {
          ar: ["نقد منهج لا شخص.", "كل ملاحظة بدليل واقتراح."],
          en: [
            "Critique method, not person.",
            "Each note with evidence and suggestion.",
          ],
        },
        hint: {
          ar: "ابحث عن قفزة من رقم لقرار بلا حدود.",
          en: "Find leaps from number to decision without limits.",
        },
        solution: {
          language: "python",
          code: 'checks = ["question", "design", "data source", "interval", "effect", "limits", "seed"]\nfor c in checks:\n    print("review:", c)',
          explanation: {
            ar: "قائمة مراجعة منهجية لتقرير إحصائي.",
            en: "Systematic review checklist for a statistical report.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سؤال وتصميم قبل بيانات.",
      "وصف ثم نموذج ثم استدلال ثم قرار.",
      "فترة وأثر وحدود مع كل نتيجة.",
      "أخلاقيات وتمثيل شرطا صدق.",
      "إعادة إنتاج بكود وبذرة ومصدر.",
    ],
    takeawaysEn: [
      "Question and design before data.",
      "Description, model, inference, decision.",
      "Interval, effect, limits with every result.",
      "Ethics and representation are truth conditions.",
      "Reproducibility by code, seed, source.",
    ],
    glossary: [
      {
        term: "Preregistration",
        termAr: "تسجيل مسبق",
        definition: {
          ar: "إعلان سؤال وفرضيات وتحليل قبل رؤية نتائج.",
          en: "Declaring question, hypotheses, analysis before seeing results.",
        },
      },
      {
        term: "Reproducibility",
        termAr: "قابلية إعادة إنتاج",
        definition: {
          ar: "قدرة مستقل على الوصول للنتيجة بكود وبيانات موثقة.",
          en: "Independent ability to reach result with documented code and data.",
        },
      },
      {
        term: "Sensitivity analysis",
        termAr: "تحليل حساسية",
        definition: {
          ar: "فحص تغير نتيجة بافتراضات بديلة معقولة.",
          en: "Checking result change under reasonable alternative assumptions.",
        },
      },
      {
        term: "Capstone rubric",
        termAr: "سلّم مشروع ختامي",
        definition: {
          ar: "معايير تقييم موزعة بنقاط معلنة سلفًا.",
          en: "Assessment criteria with points declared in advance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Capstone demo: A/B decision summary\np_a, p_b, n = 0.12, 0.15, 1000\ndiff = p_b-p_a\nse = (p_a*(1-p_a)/n + p_b*(1-p_b)/n)**0.5\nprint(round(diff,3), round(diff-1.96*se,3), round(diff+1.96*se,3))",
    quiz: [
      {
        questionAr: "أول خطوة مشروع إحصائي مهني؟",
        questionEn: "First step of a professional statistical project?",
        optionsAr: [
          "سؤال قرار وتصميم وبروتوكول قبل بيانات",
          "حساب p فورًا",
          "رسم بلا سؤال",
          "جمع أكبر بيانات ممكنة بلا تعريف",
        ],
        optionsEn: [
          "Decision question, design, protocol before data",
          "Compute p immediately",
          "Chart without question",
          "Collect largest possible data undefined",
        ],
        answer: 0,
        explanationAr: "تصميم يحدد بيانات وأدوات صالحة.",
        explanationEn: "Design determines valid data and tools.",
      },
      {
        questionAr: "تقرير نتيجة مهنية يشمل حتمًا؟",
        questionEn: "Professional result report necessarily includes?",
        optionsAr: [
          "قيمة p فقط",
          "تقدير وفترة وحجم أثر وتصميم وحدود",
          "نجمة دلالة فقط",
          "متوسط بلا عينة",
        ],
        optionsEn: [
          "P-value only",
          "Estimate, interval, effect size, design, limits",
          "Significance star only",
          "Mean without sample",
        ],
        answer: 1,
        explanationAr: "قرار يحتاج دقة وأثرًا وسياقًا.",
        explanationEn: "Decision needs precision, effect, context.",
      },
      {
        questionAr: "تغيير فرضية بعد رؤية دلالة يسمى؟",
        questionEn: "Changing hypothesis after seeing significance is?",
        optionsAr: [
          "تسجيل مسبق",
          "تحقق متقاطع",
          "صيد دلالة يفسد خطأ معلنًا",
          "انحدار متوسط",
        ],
        optionsEn: [
          "Preregistration",
          "Cross-validation",
          "Significance hunting corrupting declared error",
          "Regression to mean",
        ],
        answer: 2,
        explanationAr: "فرضيات تعلن قبل تحليل تأكيدي.",
        explanationEn: "Hypotheses declared before confirmatory analysis.",
      },
      {
        questionAr: "إعادة إنتاج تتطلب؟",
        questionEn: "Reproducibility requires?",
        optionsAr: [
          "ذاكرة باحث فقط",
          "نتيجة نهائية فقط",
          "رسم جميل فقط",
          "كود وبذرة ومصدر بيانات وخطوات موثقة",
        ],
        optionsEn: [
          "Researcher memory only",
          "Final result only",
          "Pretty chart only",
          "Code, seed, data source, documented steps",
        ],
        answer: 3,
        explanationAr: "مستقل يجب أن يصل للنتيجة.",
        explanationEn: "An independent reader must reach the result.",
      },
    ],
  },
];
