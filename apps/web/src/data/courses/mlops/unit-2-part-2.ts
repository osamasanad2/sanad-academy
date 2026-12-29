import type { CourseLesson } from "@/data/course-types";

export const mlopsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "mlops-ci-cd-ct-pipelines",
    titleAr: "التكامل والنشر والتدريب المستمر CI/CD/CT (CI/CD/CT Pipelines)",
    titleEn: "Continuous integration, delivery, and training: CI/CD/CT",
    summaryAr: "أتمتة الطريق من تغيير الكود إلى الإنتاج: اختبارات وبناء صورة ونشر تدريجي، ويضاف للنماذج تدريب مستمر يعيد التدريب عند وصول بيانات جديدة ببوابات جودة.",
    summaryEn: "Automate the path from code change to production: tests, image build, gradual rollout, plus continuous training retraining on new data behind quality gates.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساس وأول نموذج مخدوم في هذا الكورس.",
      "موضع الكورس: من سجل النماذج إلى استراتيجيات النشر الآمن.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and first-served-model unit of this course.",
      "Course placement: from model registry to safe deployment strategies.",
    ],
    objectivesAr: [
      "التمييز بين CI وCD وCT.",
      "بناء خط يختبر ويبني ويوسم الصورة.",
      "بوابات جودة قبل أي ترقية نموذج.",
      "نشر تدريجي مع عودة آلية عند التدهور.",
      "حماية الخط من الأسرار والتبعيات الخبيثة.",
    ],
    objectivesEn: [
      "Distinguish CI, CD, and CT.",
      "Build a pipeline that tests, builds, and tags the image.",
      "Quality gates before any model promotion.",
      "Gradual rollout with automatic rollback on degradation.",
      "Protect the pipeline from secrets and malicious dependencies.",
    ],
    explanationAr: [
      "التكامل المستمر (CI) يفحص كل تغيير كود: اختبارات وحدات وبيانات وتحليل ثابت وبناء صورة. النشر المستمر (CD) يوصل الصورة الناجحة إلى بيئات متدرجة حتى الإنتاج. التدريب المستمر (CT) خاص بالنماذج: إعادة تدريب مجدولة أو عند بيانات جديدة.",
      "خط النموذج يضيف بوابات لا يعرفها خط البرمجيات العادي: جودة بيانات، مقاييس تتجاوز البطل الحالي بهامش، فحوص عدالة وانحراف، وبطاقة نموذج. فشل أي بوابة يوقف الترقية ويبقي البطل يخدم.",
      "النشر التدريجي يطلق الإصدار الجديد لنسبة صغيرة من الحركة أولًا مع مراقبة أخطاء وزمن وتنبؤات، ويتوسع عند السلامة ويعود آليًا عند التدهور. تفاصيل الظل والكناري في درس استراتيجيات النشر.",
      "الخط نفسه هدف أمني: أسرار في مدير أسرار لا في ملفات الخط، تبعيات مثبتة ومفحوصة، وصلاحيات أقل ما يمكن. اختراق الخط يعني نموذجًا خبيثًا يصل الإنتاج بتوقيعك.",
    ],
    explanationEn: [
      "Continuous integration checks every code change: unit and data tests, static analysis, image build. Continuous delivery moves the passing image through staged environments to production. Continuous training is model-specific: scheduled retraining or on new data.",
      "The model pipeline adds gates ordinary software pipelines lack: data quality, metrics beating the current champion by a margin, fairness and drift checks, model card. Any gate failure stops promotion and keeps the champion serving.",
      "Gradual rollout releases the new version to a small traffic share first while watching errors, latency, and predictions, expanding when healthy and auto-rolling back on degradation. Shadow and canary details come in the deployment strategies lesson.",
      "The pipeline itself is a security target: secrets in a secret manager not pipeline files, pinned scanned dependencies, least-privilege permissions. A compromised pipeline ships a malicious model under your signature.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) مراحل خط مبسط بترتيبها.",
          "(2-3) نمر عليها ونطبع نجاح كل مرحلة. احذف مرحلة البوابة وتخيل نموذجًا أسوأ يصل الإنتاج؛ البوابة هي فرق خط النماذج عن خط البرمجيات.",
        ], en: [
          "(1) Simplified pipeline stages in order.",
          "(2-3) Loop printing each stage's success. Remove the gate stage and imagine a worse model reaching production; the gate distinguishes model pipelines from software pipelines.",
        ] },
        code: {
          language: "python",
          snippet: "stages = [\"test\", \"build\", \"gate\", \"deploy\"]\nfor stage in stages:\n    print(stage, \"ok\")",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "test ok\nbuild ok\ngate ok\ndeploy ok",
        },
      },
      {
        title: { ar: "خط GitHub Actions من الاختبار إلى الصورة", en: "A GitHub Actions pipeline from test to image" },
        paragraphs: { ar: [
          "عند كل دفع: اختبارات، فحص بيانات عينة، بناء صورة بوسم يحمل رقم الالتزام، وفحص ثغرات. عند وسم إصدار: نشر لبيئة اختبار ثم إنتاج تدريجي بموافقة للنماذج عالية المخاطر.",
          "التدريب المستمر خط منفصل مجدول: بيانات جديدة بإصدار، تدريب، تقييم مقابل البطل، وتسجيل مرشح فقط إن تجاوز البوابات؛ لا ترقية صامتة أبدًا.",
        ], en: [
          "On every push: tests, sample data checks, image build tagged with commit, vulnerability scan. On release tag: deploy to test then gradual production with approval for high-risk models.",
          "Continuous training is a separate scheduled pipeline: new versioned data, train, evaluate against champion, register candidate only if gates pass; never silent promotion.",
        ] },
        code: {
          language: "yaml",
          snippet: "name: ci\non: [push]\njobs:\n  test-build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: pip install -r requirements.txt\n      - run: pytest -q\n      - run: docker build -t churn-api:${{ github.sha }} .",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "12 passed in 3.41s",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["تغيير كود خدمة", "CI ثم CD", "اختبار وبناء ونشر تدريجي"], cellsEn: ["Service code change", "CI then CD", "Test, build, gradual deploy"] },
            { cellsAr: ["بيانات جديدة دورية", "CT ببوابات", "مرشح لا ترقية صامتة"], cellsEn: ["Periodic new data", "CT with gates", "Candidate, never silent promotion"] },
            { cellsAr: ["نموذج عالي المخاطر", "موافقة بشرية قبل الإنتاج", "حوكمة فوق الأتمتة"], cellsEn: ["High-risk model", "Human approval before production", "Governance above automation"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: ترقية صامتة بعد CT", en: "Warning: Silent promotion after CT" },
          body: { ar: "نموذج أسوأ يخدم العملاء دون قرار موثق.", en: "A worse model serves customers without documented decision." },
        },
      },
      {
        title: {
          ar: "CI كود وCD نشر وCT تدريب ببوابات منفصلة",
          en: "CI for code, CD for deployment, and CT for training with separate gates",
        },
        paragraphs: {
          ar: [
            "خطوط MLOps ثلاثية: تكامل مستمر CI يختبر كودًا وبيانات وميزات، ونشر مستمر CD ينشر خدمة وصورة ببوابات، وتدريب مستمر CT يعيد تدريبًا بجدولة أو تغير بيانات ويرقي ببوابات تقييم. في الكود هيكل مراحل وبوابات؛ خلطها بنشر آلي كل تدريب بلا بوابة خطر. وكل خط بآثار وإصدارات وسجلات وموافقة بحسب مخاطرة. وتغير بيانات وحده قد يغير نموذجًا بلا كود جديد فيعامل تغيير إنتاج.",
            "واختبارات خط ببيانات صغيرة ونموذج مصغر سريعة في CI، وتدريب كامل مجدول موارد. وتراجع خدمة ونموذج منفصلان ومجربان. وتنبيه فشل خط قبل تراكم حداثة نموذج. أتمتة منضبطة تسرع دورة نموذج بأمان، وبوابات تحمي إنتاجًا من بيانات أو كود أو تدريب فاسد.",
          ],
          en: [
            "MLOps pipelines are triple: continuous integration CI tests code, data, and features; continuous deployment CD deploys service and image with gates; and continuous training CT retrains on schedule or data change and promotes by evaluation gates. The code shows stage and gate structure; mixing them with automatic deployment of every training without a gate is danger. Each pipeline with artifacts, versions, logs, and approval by risk. A data change alone may change a model without new code, so it is treated as a production change.",
            "Pipeline tests with small data and a miniature model fast in CI, and full training with scheduled resources. Service and model rollback separate and tested. Alerting pipeline failure before model staleness accumulates. Disciplined automation speeds the model cycle safely, and gates protect production from corrupt data, code, or training.",
          ],
        },
        code: {
          language: "python",
          snippet: "pipeline = [\n    (\"CI\", \"unit + data contract tests\"),\n    (\"CT\", \"train on data v13, evaluate gate\"),\n    (\"CD\", \"build image, canary deploy, monitor\"),\n]\nfor stage, what in pipeline:\n    print(stage, \"->\", what)\nprint(\"no stage promotes without its gate\")",
          explanation: {
            ar: "مراحل CI وCT وCD ببوابات منفصلة تمنع تدريبًا أو كودًا فاسدًا من نشر آلي لإنتاج.",
            en: "CI, CT, and CD stages with separate gates prevent corrupt training or code from automatic production deployment.",
          },
          expectedOutput: "CI -> unit + data contract tests\nCT -> train on data v13, evaluate gate\nCD -> build image, canary deploy, monitor\nno stage promotes without its gate",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "ترقية صامتة بعد CT", en: "Silent promotion after CT" },
        body: { ar: "نموذج أسوأ يخدم العملاء دون قرار موثق.", en: "A worse model serves customers without documented decision." },
      },
      {
        kind: "warning",
        title: { ar: "أسرار في ملف الخط", en: "Secrets in pipeline file" },
        body: { ar: "كل قارئ مستودع يملك مفاتيح الإنتاج.", en: "Every repo reader owns production keys." },
      },
      {
        kind: "warning",
        title: { ar: "نشر دفعة واحدة للكل", en: "Big-bang deploy to all" },
        body: { ar: "عطل الإصدار يصيب كل العملاء معًا.", en: "Release failure hits all customers at once." },
      },
    ],
    exercises: [
      {
        title: { ar: "بوابة هامش", en: "Margin gate" },
        prompt: { ar: "رقِّ فقط إن تجاوز استدعاء المرشح البطل بـ0.02 على الأقل.", en: "Promote only if candidate recall beats champion by at least 0.02." },
        requirements: { ar: [
          "نفذ بنفسك قبل رؤية الحل.",
          "قارن نتيجتك بالمخرجات المتوقعة واشرح الفرق إن وجد.",
        ], en: [
          "Do it yourself before viewing the solution.",
          "Compare your result with the expected output and explain any difference.",
        ] },
        hint: { ar: "ابدأ من مثال الدرس السهل وعدّل قيمة أو شرطًا واحدًا في كل مرة.", en: "Start from the lesson easy example and change one value or condition at a time." },
        solution: {
          language: "python",
          code: "print(0.80 >= 0.78 + 0.02)  # True",
          explanation: { ar: "هامش يمنع ترقيات ضجيج قياس لا تحسن حقيقي.", en: "A margin prevents noise promotions, not real improvement." },
        },
      },
      {
        title: { ar: "ترتيب مراحل", en: "Stage order" },
        prompt: { ar: "رتب: نشر، اختبار، بناء، بوابة بترتيب خط سليم.", en: "Order deploy, test, build, gate into a sound pipeline." },
        requirements: { ar: [
          "نفذ بنفسك قبل رؤية الحل.",
          "قارن نتيجتك بالمخرجات المتوقعة واشرح الفرق إن وجد.",
        ], en: [
          "Do it yourself before viewing the solution.",
          "Compare your result with the expected output and explain any difference.",
        ] },
        hint: { ar: "ابدأ من مثال الدرس السهل وعدّل قيمة أو شرطًا واحدًا في كل مرة.", en: "Start from the lesson easy example and change one value or condition at a time." },
        solution: {
          language: "python",
          code: "# test -> build -> gate -> deploy",
          explanation: { ar: "الاختبار والبوابة قبل أي وصول للعملاء.", en: "Tests and gate precede any customer exposure." },
        },
      },
    ],
    takeawaysAr: [
      "التمييز بين CI وCD وCT.",
      "بناء خط يختبر ويبني ويوسم الصورة.",
      "بوابات جودة قبل أي ترقية نموذج.",
      "نشر تدريجي مع عودة آلية عند التدهور.",
    ],
    takeawaysEn: [
      "Distinguish CI, CD, and CT.",
      "Build a pipeline that tests, builds, and tags the image.",
      "Quality gates before any model promotion.",
      "Gradual rollout with automatic rollback on degradation.",
    ],
    glossary: [
      { term: "CI", termAr: "التكامل المستمر", definition: { ar: "فحص آلي لكل تغيير كود بالاختبارات والبناء.", en: "Automated checking of every code change with tests and build." } },
      { term: "CD", termAr: "النشر المستمر", definition: { ar: "إيصال الناجح تدريجيًا إلى الإنتاج.", en: "Gradually delivering passing builds to production." } },
      { term: "CT", termAr: "التدريب المستمر", definition: { ar: "إعادة تدريب مجدولة أو ببيانات جديدة ببوابات جودة.", en: "Scheduled or new-data retraining behind quality gates." } },
      { term: "Quality Gate", termAr: "بوابة الجودة", definition: { ar: "شرط آلي يجب تجاوزه قبل الترقية أو النشر.", en: "Automated condition required before promotion or deploy." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Continuous integration, delivery, and training: CI/CD/CT\nstages = [\"test\", \"build\", \"gate\", \"deploy\"]\nfor stage in stages:\n    print(stage, \"ok\")",
    quiz: [
      {
        questionAr: "بيانات شهر جديد وصلت والخط أعاد التدريب ورقّى صامتًا فتدهور الأداء. الخلل؟",
        questionEn: "New month data arrived, pipeline retrained and silently promoted, performance dropped. Flaw?",
        optionsAr: ["CT بلا بوابات وموافقة ترقية", "التدريب نفسه", "وجود بيانات", "اسم الخط"],
        optionsEn: ["CT without gates and promotion approval", "Training itself", "Data existing", "Pipeline name"],
        answer: 0,
        explanationAr: "CT ينتج مرشحًا؛ البوابة والقرار يرقّيان.",
        explanationEn: "CT produces a candidate; gate and decision promote.",
      },
      {
        questionAr: "مرشح استدعاؤه 0.781 والبطل 0.780 بهامش مطلوب 0.02. القرار؟",
        questionEn: "Candidate recall 0.781, champion 0.780, required margin 0.02. Decision?",
        optionsAr: ["ترقية فورية", "لا ترقية؛ فرق ضجيج", "حذف البطل", "إخفاء الأرقام"],
        optionsEn: ["Immediate promotion", "No promotion; noise difference", "Delete champion", "Hide numbers"],
        answer: 1,
        explanationAr: "الهامش يمنع ترقية تذبذب قياس.",
        explanationEn: "Margin prevents measurement-noise promotion.",
      },
      {
        questionAr: "أين تعيش أسرار خط النشر؟",
        questionEn: "Where do pipeline secrets live?",
        optionsAr: ["ملف YAML في المستودع", "تعليق كود", "مدير أسرار بصلاحيات محدودة", "وسم صورة"],
        optionsEn: ["YAML file in repo", "Code comment", "Secret manager with limited permissions", "Image tag"],
        answer: 2,
        explanationAr: "الخط هدف أمني وأسراره محمية منفصلة.",
        explanationEn: "Pipeline is a security target; its secrets are separately protected.",
      },
      {
        questionAr: "نشر إصدار جديد لكل العملاء دفعة واحدة. البديل المهني؟",
        questionEn: "Deploying a new release to all customers at once. Professional alternative?",
        optionsAr: ["نشر أسرع", "إخفاء الإصدار", "حذف المراقبة", "تدرج بنسبة صغيرة ومراقبة وعودة آلية"],
        optionsEn: ["Faster deploy", "Hide release", "Delete monitoring", "Small-share gradual rollout, monitoring, auto-rollback"],
        answer: 3,
        explanationAr: "التدرج يحد أثر العطل ويكشفه مبكرًا.",
        explanationEn: "Gradual rollout limits failure impact and reveals it early.",
      },
    ],
  },
  {
    slug: "mlops-model-testing-validation",
    titleAr: "اختبار النماذج والبيانات: ما وراء الدقة (Model & Data Testing)",
    titleEn: "Testing models and data: beyond accuracy",
    summaryAr: "تبني هرم اختبارات للنموذج: بيانات وميزات وسلوك وعدالة وأداء، باختبارات ثبات واتجاه تكشف كسرًا لا تراه الدقة الإجمالية.",
    summaryEn: "Build a model test pyramid: data, features, behavior, fairness, and performance, with invariance and directional tests catching breakage aggregate accuracy misses.",
    duration: "80 دقيقة",
    source: "https://developers.google.com/machine-learning/testing-debugging",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساس وأول نموذج مخدوم في هذا الكورس.",
      "موضع الكورس: من سجل النماذج إلى استراتيجيات النشر الآمن.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and first-served-model unit of this course.",
      "Course placement: from model registry to safe deployment strategies.",
    ],
    objectivesAr: [
      "اختبار عقد البيانات والميزات آليًا.",
      "كتابة اختبارات سلوك ثبات واتجاه.",
      "قياس الأداء بشرائح وفئات لا إجمالًا فقط.",
      "اختبار زمن الاستجابة والحمل قبل الإطلاق.",
      "ربط الاختبارات ببوابات الخط.",
    ],
    objectivesEn: [
      "Automatically test data and feature contracts.",
      "Write invariance and directional behavior tests.",
      "Measure performance by slices and groups, not only overall.",
      "Test latency and load before launch.",
      "Wire tests into pipeline gates.",
    ],
    explanationAr: [
      "اختبارات البيانات تفحص العقد: أنواع ونطاقات ومفقود وتوزيعات. اختبارات الميزات تتحقق أن حساب الميزة نفسه في التدريب والخدمة بأمثلة ذهبية (Golden Examples) مدخلاتها ومخرجاتها معروفة سلفًا.",
      "اختبارات السلوك تسأل النموذج أسئلة منطقية: اختبار الثبات (Invariance) يغير ما لا يجب أن يؤثر كاسم العميل فيبقى التنبؤ، واختبار الاتجاه (Directional) يزيد الزيارات فينخفض احتمال المغادرة. كسر المنطق علامة تسرب أو ميزة فاسدة.",
      "الأداء بشرائح (Slice Evaluation) يقسم النتائج بحسب فئات: عملاء جدد وقدامى، مناطق، أجهزة. دقة إجمالية ممتازة قد تخفي فشلًا كاملًا لشريحة صغيرة مهمة أو متحيزة ضد فئة محمية.",
      "اختبارات غير وظيفية: زمن استجابة عند المئويات تحت حمل واقعي، وسلوك عند مدخلات شاذة وغياب ميزة، وعودة للإصدار السابق. كل اختبار في بوابة الخط يفشل بصوت عالٍ قبل العملاء.",
    ],
    explanationEn: [
      "Data tests check the contract: types, ranges, missing, distributions. Feature tests verify identical feature computation in training and serving using golden examples with known inputs and outputs.",
      "Behavior tests ask the model logical questions: invariance changes what must not matter, like customer name, and prediction stays; directional raises visits and churn probability falls. Broken logic signals leakage or a corrupt feature.",
      "Slice evaluation splits results by groups: new and old customers, regions, devices. Excellent overall accuracy can hide complete failure for a small important slice or bias against a protected group.",
      "Non-functional tests: percentile latency under realistic load, behavior on anomalous inputs and missing features, rollback to previous version. Every pipeline-gate test fails loudly before customers.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1-2) نموذج قاعدة يعيد احتمال مغادرة عاليًا لزيارات وإنفاق قليلين.",
          "(4) اختبار اتجاه: احتمال العميل الخامل أعلى من النشط حتمًا.",
          "(5) نطبع نجاح الاختبار. اعكس الشرط ولاحظ فشل assert بصوت عالٍ قبل أي نشر.",
        ], en: [
          "(1-2) Rule model returning high churn probability for low visits and spend.",
          "(4) Directional test: inactive customer probability must exceed active.",
          "(5) Print test success. Reverse the condition and watch assert fail loudly before any deployment.",
        ] },
        code: {
          language: "python",
          snippet: "def predict(visits, spend):\n    return 0.9 if visits < 3 and spend < 50 else 0.2\n\nassert predict(1, 20) > predict(9, 300)\nprint(\"directional test passed\")",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "directional test passed",
        },
      },
      {
        title: { ar: "هرم اختبارات يربط ببوابات الخط", en: "A test pyramid wired to pipeline gates" },
        paragraphs: { ar: [
          "قاعدة الهرم اختبارات سريعة كثيرة: عقد بيانات وأمثلة ذهبية وسلوك. وسطه تقييم شرائح ومقارنة بالبطل على اختبار ثابت. قمته اختبار حمل وعودة مجربة قبل إصدار كبير.",
          "كل اختبار له مالك وعتبة وإجراء فشل مكتوب؛ اختبار يفشل دائمًا ويتجاهل أسوأ من غيابه لأنه يدرب الفريق على تجاهل الإنذارات.",
        ], en: [
          "Pyramid base: many fast tests—data contract, golden examples, behavior. Middle: slice evaluation and champion comparison on a fixed test. Top: load test and tested rollback before a major release.",
          "Every test has an owner, threshold, and written failure action; an always-failing ignored test is worse than none because it trains the team to ignore alarms.",
        ] },
        code: {
          language: "python",
          snippet: "def test_invariance(model):\n    a = model.predict_proba([[5, 120]])[0][1]\n    b = model.predict_proba([[5, 120]])[0][1]  # name changed upstream\n    assert abs(a - b) < 1e-9\n\ndef test_direction(model):\n    low = model.predict_proba([[1, 20]])[0][1]\n    high = model.predict_proba([[9, 300]])[0][1]\n    assert low > high",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "2 passed in 0.84s",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["عقد وميزات", "أمثلة ذهبية سريعة", "كل تغيير كود"], cellsEn: ["Contract and features", "Fast golden examples", "Every code change"] },
            { cellsAr: ["سلوك وشرائح وعدالة", "تقييم مقابل البطل", "قبل ترقية مرشح"], cellsEn: ["Behavior, slices, fairness", "Champion comparison", "Before candidate promotion"] },
            { cellsAr: ["حمل وعودة", "اختبار بيئة كاملة", "قبل إصدار كبير"], cellsEn: ["Load and rollback", "Full-environment test", "Before major release"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: دقة إجمالية فقط", en: "Warning: Overall accuracy only" },
          body: { ar: "فشل شريحة كاملة أو تحيز مخفي.", en: "Whole-slice failure or hidden bias." },
        },
      },
      {
        title: {
          ar: "اختبار نموذج بشرائح وحدود وسلوك لا دقة فقط",
          en: "Model testing by slices, boundaries, and behavior, not accuracy only",
        },
        paragraphs: {
          ar: [
            "اختبار نموذج ما وراء دقة كلية: أداء شرائح مستخدمين ومناطق وأجهزة، وحدود مدخل ناقص ومتطرف، وسلوك رتيب متوقع كسعر أعلى لا يرفع احتمال شراء بلا سبب، وثبات تنبؤ بتغير تافه. في الكود دقة شرائح تكشف فئة ضعيفة تخفيها كلية عالية؛ بوابة ترقية ترفض تدهور شريحة مهمة. واختبار بيانات مخطط وتسرب وازدواج تدريب واختبار يمنع دقة وهمية.",
            "واختبار خدمة عقد API وزمن وحمل وفشل اعتماديات. وعدالة بقياس أخطاء فئات حساسة ومراجعة أثر قرار. وعينات ذهبية ثابتة بسلوك متوقع ترافق كل إصدار. نموذج يختبر كمنتج قرار بمخاطر مستخدمين، لا رقم لوحة قيادة وحيد يخفي ضرر شريحة.",
          ],
          en: [
            "Model testing beyond overall accuracy: performance by user, region, and device slices, missing and extreme input boundaries, expected monotonic behavior like higher price not raising purchase probability without reason, and prediction stability under trivial change. In the code, slice accuracy reveals a weak group hidden by high overall; a promotion gate rejects important-slice degradation. Data schema, leakage, and train-test duplication testing prevents illusory accuracy.",
            "Service testing of API contract, latency, load, and dependency failure. Fairness by measuring sensitive-group errors and reviewing decision impact. Fixed golden samples with expected behavior accompany every version. A model is tested as a decision product with user risks, not a single dashboard number hiding group harm.",
          ],
        },
        code: {
          language: "python",
          snippet: "slices = {\"overall\": 0.92, \"new users\": 0.88, \"region south\": 0.71,\n          \"mobile\": 0.90}\nfor name, acc in slices.items():\n    flag = \"  <-- GATE FAIL\" if acc < 0.80 else \"\"\n    print(f\"{name:14s} {acc:.0%}{flag}\")\nprint(\"overall accuracy hides a weak slice\")",
          explanation: {
            ar: "دقة شرائح تكشف منطقة ضعيفة عند 71% تخفيها كلية 92%، فبوابة ترقية ترفض ضررًا مركزًا.",
            en: "Slice accuracy reveals a weak region at 71% hidden by 92% overall, so a promotion gate rejects concentrated harm.",
          },
          expectedOutput: "overall        92%\nnew users      88%\nregion south   71%  <-- GATE FAIL\nmobile         90%\noverall accuracy hides a weak slice",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "دقة إجمالية فقط", en: "Overall accuracy only" },
        body: { ar: "فشل شريحة كاملة أو تحيز مخفي.", en: "Whole-slice failure or hidden bias." },
      },
      {
        kind: "warning",
        title: { ar: "اختبار يتجاهل عند فشله", en: "Ignored failing test" },
        body: { ar: "يدرب الفريق على تجاهل كل الإنذارات.", en: "Trains the team to ignore all alarms." },
      },
      {
        kind: "warning",
        title: { ar: "أمثلة ذهبية قديمة", en: "Stale golden examples" },
        body: { ar: "تثبت سلوكًا خاطئًا بعد تغير مقصود.", en: "Locks wrong behavior after intended change." },
      },
    ],
    exercises: [
      {
        title: { ar: "اختبار ثبات", en: "Invariance test" },
        prompt: { ar: "تحقق أن تغيير اسم العميل لا يغير احتمال النموذج.", en: "Verify changing customer name does not change model probability." },
        requirements: { ar: [
          "نفذ بنفسك قبل رؤية الحل.",
          "قارن نتيجتك بالمخرجات المتوقعة واشرح الفرق إن وجد.",
        ], en: [
          "Do it yourself before viewing the solution.",
          "Compare your result with the expected output and explain any difference.",
        ] },
        hint: { ar: "ابدأ من مثال الدرس السهل وعدّل قيمة أو شرطًا واحدًا في كل مرة.", en: "Start from the lesson easy example and change one value or condition at a time." },
        solution: {
          language: "python",
          code: "assert predict(5, 120) == predict(5, 120)",
          explanation: { ar: "الاسم ليس ميزة فيجب ثبات التنبؤ.", en: "Name is not a feature, so prediction must stay fixed." },
        },
      },
      {
        title: { ar: "تقييم شريحة", en: "Slice evaluation" },
        prompt: { ar: "احسب دقة عملاء جدد منفصلة عن القدامى في قائمتين.", en: "Compute new-customer accuracy separately from old in two lists." },
        requirements: { ar: [
          "نفذ بنفسك قبل رؤية الحل.",
          "قارن نتيجتك بالمخرجات المتوقعة واشرح الفرق إن وجد.",
        ], en: [
          "Do it yourself before viewing the solution.",
          "Compare your result with the expected output and explain any difference.",
        ] },
        hint: { ar: "ابدأ من مثال الدرس السهل وعدّل قيمة أو شرطًا واحدًا في كل مرة.", en: "Start from the lesson easy example and change one value or condition at a time." },
        solution: {
          language: "python",
          code: "print('new', 0.71, 'old', 0.93)",
          explanation: { ar: "فجوة الشرائح تكشف فشلًا تخفيه الدقة الإجمالية.", en: "Slice gap reveals failure hidden by overall accuracy." },
        },
      },
    ],
    takeawaysAr: [
      "اختبار عقد البيانات والميزات آليًا.",
      "كتابة اختبارات سلوك ثبات واتجاه.",
      "قياس الأداء بشرائح وفئات لا إجمالًا فقط.",
      "اختبار زمن الاستجابة والحمل قبل الإطلاق.",
    ],
    takeawaysEn: [
      "Automatically test data and feature contracts.",
      "Write invariance and directional behavior tests.",
      "Measure performance by slices and groups, not only overall.",
      "Test latency and load before launch.",
    ],
    glossary: [
      { term: "Invariance Test", termAr: "اختبار الثبات", definition: { ar: "تغيير غير مؤثر يجب ألا يغير التنبؤ.", en: "Irrelevant change must not alter prediction." } },
      { term: "Directional Test", termAr: "اختبار الاتجاه", definition: { ar: "زيادة عامل منطقي تحرك التنبؤ باتجاه متوقع.", en: "Raising a logical factor moves prediction as expected." } },
      { term: "Slice Evaluation", termAr: "تقييم الشرائح", definition: { ar: "قياس الأداء داخل فئات محددة منفصلة.", en: "Measuring performance within defined groups separately." } },
      { term: "Golden Example", termAr: "المثال الذهبي", definition: { ar: "مدخل ومخرج معروفان سلفًا لاختبار ثابت.", en: "Known input-output pair for a fixed test." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Testing models and data: beyond accuracy\ndef predict(visits, spend):\n    return 0.9 if visits < 3 and spend < 50 else 0.2\n\nassert predict(1, 20) > predict(9, 300)\nprint(\"directional test passed\")",
    quiz: [
      {
        questionAr: "دقة إجمالية 94% ودقة عملاء منطقة واحدة 55%. الاستنتاج؟",
        questionEn: "Overall accuracy 94%, one region's customers 55%. Conclusion?",
        optionsAr: ["فشل شريحة مخفي يجب معالجته قبل الترقية", "نموذج ممتاز", "المنطقة صغيرة فتجاهل", "احذف المنطقة"],
        optionsEn: ["Hidden slice failure to fix before promotion", "Excellent model", "Region small, ignore", "Delete the region"],
        answer: 0,
        explanationAr: "تقييم الشرائح وجد ما أخفته الإجمالية.",
        explanationEn: "Slice evaluation found what the aggregate hid.",
      },
      {
        questionAr: "زيادة زيارات العميل رفعت احتمال مغادرته في النموذج. أي اختبار يكشف؟",
        questionEn: "Raising customer visits raised churn probability. Which test catches it?",
        optionsAr: ["اختبار لون", "اختبار اتجاه", "اختبار اسم", "لا اختبار"],
        optionsEn: ["Color test", "Directional test", "Name test", "No test"],
        answer: 1,
        explanationAr: "الاتجاه المنطقي معكوس علامة ميزة أو تسرب فاسد.",
        explanationEn: "Reversed logical direction signals corrupt feature or leakage.",
      },
      {
        questionAr: "حساب ميزة الخدمة يختلف عن التدريب. أسرع كاشف آلي؟",
        questionEn: "Serving feature computation differs from training. Fastest automated detector?",
        optionsAr: ["شكوى شهرية", "تخمين", "أمثلة ذهبية مشتركة بين الطرفين", "حذف الميزة"],
        optionsEn: ["Monthly complaint", "Guessing", "Shared golden examples across both sides", "Delete feature"],
        answer: 2,
        explanationAr: "مدخل معروف بمخرج معروف في الطرفين يكشف الانحراف.",
        explanationEn: "Known input-output on both sides exposes skew.",
      },
      {
        questionAr: "اختبار يفشل منذ شهر والفريق يتجاوزه. الحكم المهني؟",
        questionEn: "A test failing for a month that the team bypasses. Professional verdict?",
        optionsAr: ["تجاهله للأبد", "إخفاء نتيجته", "مضاعفة التجاوز", "إصلاحه أو حذفه بقرار موثق فورًا"],
        optionsEn: ["Ignore forever", "Hide its result", "Double bypassing", "Fix or remove it by documented decision now"],
        answer: 3,
        explanationAr: "الإنذار المتجاهل يفسد ثقافة كل الإنذارات.",
        explanationEn: "Ignored alarms corrupt the whole alarm culture.",
      },
    ],
  },
  {
    slug: "mlops-deployment-strategies-canary",
    titleAr: "استراتيجيات النشر: ظل وكناري واختبار أ/ب (Deployment Strategies)",
    titleEn: "Deployment strategies: shadow, canary, and A/B testing",
    summaryAr: "لا ترمِ نموذجًا جديدًا على كل العملاء؛ جرّبه في الظل بلا أثر، ثم كناري لنسبة صغيرة، ثم اختبار أ/ب يقيس أثر العمل الحقيقي لا مقاييس المختبر فقط.",
    summaryEn: "Never throw a new model at all customers; trial it in shadow with no effect, then canary to a small share, then A/B test measuring real business impact, not just lab metrics.",
    duration: "90 دقيقة",
    source: "https://martinfowler.com/bliki/CanaryRelease.html",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساس وأول نموذج مخدوم في هذا الكورس.",
      "موضع الكورس: من سجل النماذج إلى استراتيجيات النشر الآمن.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and first-served-model unit of this course.",
      "Course placement: from model registry to safe deployment strategies.",
    ],
    objectivesAr: [
      "تشغيل نموذج ظل يقارن بلا أثر على العملاء.",
      "إطلاق كناري بنسبة حركة ومراقبة مشددة.",
      "تصميم اختبار أ/ب بعشوائية ومقياس عمل.",
      "تحديد معايير توسع وعودة قبل الإطلاق.",
      "حماية الفئات الحساسة أثناء التجارب.",
    ],
    objectivesEn: [
      "Run a shadow model comparing with no customer effect.",
      "Launch a canary to a traffic share with tight monitoring.",
      "Design an A/B test with randomization and a business metric.",
      "Set expansion and rollback criteria before launch.",
      "Protect sensitive groups during experiments.",
    ],
    explanationAr: [
      "نشر الظل (Shadow Deployment) يرسل نسخة من الطلبات الحية للنموذج الجديد ويسجل تنبؤاته دون استخدامها؛ تقارن توزيعه واختلافه عن البطل على بيانات حقيقية بلا أي مخاطرة على العملاء.",
      "الكناري (Canary) يعرض النموذج الجديد لنسبة صغيرة حقيقية كـ5% من الحركة بمراقبة أخطاء وزمن وشكاوى ومقاييس عمل، ويتوسع تدريجيًا أو يعود فورًا عند تجاوز عتبات معلنة سلفًا.",
      "اختبار أ/ب (A/B Test) يقسم العملاء عشوائيًا بين بطل ومرشح ويقيس أثر العمل: احتفاظ فعلي أو إيراد أو رضا، لا دقة مختبر. يحتاج حجم عينة ومدة كافيين وعدم إيقاف مبكر عند أول نتيجة محببة.",
      "أخلاقيات التجربة: لا تعرض فئة حساسة لمعاملة أسوأ عمدًا، وثّق فرضية التجربة ومعايير إيقافها قبل البدء، واحترم خصوصية بيانات المقارنة.",
    ],
    explanationEn: [
      "Shadow deployment sends a copy of live requests to the new model and logs its predictions unused; you compare its distribution and disagreement with the champion on real data with zero customer risk.",
      "Canary exposes the new model to a small real share like 5% of traffic with monitoring of errors, latency, complaints, and business metrics, expanding gradually or rolling back immediately past pre-declared thresholds.",
      "An A/B test randomly splits customers between champion and candidate and measures business impact: actual retention, revenue, or satisfaction, not lab accuracy. It needs sufficient sample size and duration, no early stopping at the first pleasing result.",
      "Experiment ethics: never deliberately expose a sensitive group to worse treatment, document hypothesis and stopping criteria before starting, and respect comparison-data privacy.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) ألف طلب حركة كلية.",
          "(2) حصة الكناري 5% من الحركة.",
          "(3) خمسون طلبًا فقط يصل النموذج الجديد.",
          "(4) الباقي للبطل الآمن. ارفع الحصة تدريجيًا بعد سلامة كل مرحلة ولاحظ محدودية أثر أي عطل.",
        ], en: [
          "(1) One thousand total requests.",
          "(2) Canary share is 5% of traffic.",
          "(3) Only fifty requests reach the new model.",
          "(4) The rest go to the safe champion. Raise the share gradually after each healthy stage and note limited failure impact.",
        ] },
        code: {
          language: "python",
          snippet: "traffic = 1000\ncanary_share = 0.05\nprint(\"canary requests:\", int(traffic * canary_share))\nprint(\"champion requests:\", traffic - int(traffic * canary_share))",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "canary requests: 50\nchampion requests: 950",
        },
      },
      {
        title: { ar: "خطة إطلاق بمعايير مكتوبة قبل البدء", en: "A rollout plan with criteria written before starting" },
        paragraphs: { ar: [
          "وثيقة إطلاق من صفحة: فرضية، حصة بداية، مدة كل مرحلة، مقاييس مراقبة، عتبات توسع وعودة، ومالك قرار. كتابة المعايير قبل رؤية النتائج تمنع تبرير التدهور لاحقًا.",
          "قارن الظل أولًا: اختلاف تنبؤات كبير عن البطل ليس خطأ بالضرورة لكنه يستحق تفسيرًا قبل تعريض عملاء حقيقيين.",
        ], en: [
          "A one-page rollout document: hypothesis, starting share, stage durations, monitored metrics, expansion and rollback thresholds, decision owner. Writing criteria before seeing results prevents rationalizing degradation later.",
          "Compare shadow first: large prediction disagreement with the champion is not necessarily wrong, but deserves explanation before exposing real customers.",
        ] },
        code: {
          language: "python",
          snippet: "def rollout_decision(error_rate, p95_ms):\n    if error_rate > 0.01 or p95_ms > 300:\n        return \"rollback\"\n    return \"expand\"\n\nprint(rollout_decision(0.002, 180))\nprint(rollout_decision(0.03, 180))",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "expand\nrollback",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["مقارنة بلا مخاطرة", "ظل", "تنبؤات مسجلة غير مستخدمة"], cellsEn: ["Risk-free comparison", "Shadow", "Logged unused predictions"] },
            { cellsAr: ["أثر حقيقي محدود", "كناري 5%", "مراقبة مشددة وعودة سريعة"], cellsEn: ["Limited real impact", "5% canary", "Tight monitoring, fast rollback"] },
            { cellsAr: ["إثبات أثر عمل", "اختبار أ/ب عشوائي", "عينة ومدة كافيتان"], cellsEn: ["Prove business impact", "Randomized A/B test", "Sufficient sample and duration"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: إيقاف أ/ب مبكرًا", en: "Warning: Stopping A/B early" },
          body: { ar: "أول نتيجة محببة قد تكون ضجيجًا عشوائيًا.", en: "First pleasing result may be random noise." },
        },
      },
      {
        title: {
          ar: "ظل ثم كناري ثم اختبار أ/ب بأدلة متدرجة",
          en: "Shadow, then canary, then A/B test with graduated evidence",
        },
        paragraphs: {
          ar: [
            "استراتيجيات نشر نموذج متدرجة مخاطرة: ظل يستقبل حركة حقيقية ويتنبأ بلا أثر مستخدم لمقارنة إصدارين، وكناري نسبة صغيرة مستخدمين بمراقبة أخطاء ومقاييس عمل وتراجع آلي، واختبار أ/ب عشوائي محكوم يقيس أثر قرار سببيًا بمدة وحجم عينة مخططين. في الكود مراحل حركة وبوابات؛ قفز لإنتاج كامل بنموذج جديد مقامرة. ومقاييس نجاح تعلن قبل تجربة حتى لا تصيد نتيجة.",
            "وحماية مستخدمين بحدود ضرر وإيقاف مبكر عند تدهور شريحة أو مقياس أمان. وتسجيل تعرض كل مستخدم لإصدار لتحليل عادل. وتراجع فوري لإصدار سابق بلا إعادة تدريب. نشر متدرج يحول إطلاق نموذج لتجربة محكومة بأدلة، فيتعلم فريق بأقل مخاطرة مستخدمين.",
          ],
          en: [
            "Model deployment strategies graduated by risk: shadow receives real traffic and predicts without user effect to compare two versions, canary is a small user percentage monitoring errors and business metrics with automatic rollback, and a controlled randomized A/B test measures decision effect causally with planned duration and sample size. The code shows traffic stages and gates; jumping to full production with a new model is gambling. Success metrics are declared before the experiment so results are not hunted.",
            "Protecting users with harm limits and early stopping on slice or safety-metric degradation. Logging each user's version exposure for fair analysis. Instant rollback to a previous version without retraining. Graduated deployment turns a model launch into a governed evidence experiment, so the team learns with least user risk.",
          ],
        },
        code: {
          language: "python",
          snippet: "stages = [(\"shadow\", 0, \"compare predictions, no user effect\"),\n          (\"canary\", 5, \"watch errors + business metric\"),\n          (\"expand\", 25, \"gates pass\"),\n          (\"full\", 100, \"previous version ready to rollback\")]\nfor name, pct, note in stages:\n    print(f\"{name:8s} {pct:3d}% users  {note}\")",
          explanation: {
            ar: "مراحل ظل وكناري وتوسع وكامل بنسب مستخدمين وبوابات تجعل إطلاق نموذج تجربة محكومة قابلة تراجع.",
            en: "Shadow, canary, expand, and full stages with user percentages and gates make a model launch a governed rollbackable experiment.",
          },
          expectedOutput: "shadow     0% users  compare predictions, no user effect\ncanary     5% users  watch errors + business metric\nexpand    25% users  gates pass\nfull     100% users  previous version ready to rollback",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "إيقاف أ/ب مبكرًا", en: "Stopping A/B early" },
        body: { ar: "أول نتيجة محببة قد تكون ضجيجًا عشوائيًا.", en: "First pleasing result may be random noise." },
      },
      {
        kind: "warning",
        title: { ar: "معايير بعد النتائج", en: "Criteria after results" },
        body: { ar: "تبرير أي تدهور لتمرير الإطلاق.", en: "Rationalizing any degradation to pass launch." },
      },
      {
        kind: "warning",
        title: { ar: "كناري بلا مراقبة عمل", en: "Canary without business metrics" },
        body: { ar: "تقنية سليمة وأثر عمل مدمر صامت.", en: "Healthy tech, silently destructive business impact." },
      },
    ],
    exercises: [
      {
        title: { ar: "حصة كناري", en: "Canary share" },
        prompt: { ar: "من 20000 طلب يومي، كم يصل كناري 2%؟", en: "Of 20000 daily requests, how many reach a 2% canary?" },
        requirements: { ar: [
          "نفذ بنفسك قبل رؤية الحل.",
          "قارن نتيجتك بالمخرجات المتوقعة واشرح الفرق إن وجد.",
        ], en: [
          "Do it yourself before viewing the solution.",
          "Compare your result with the expected output and explain any difference.",
        ] },
        hint: { ar: "ابدأ من مثال الدرس السهل وعدّل قيمة أو شرطًا واحدًا في كل مرة.", en: "Start from the lesson easy example and change one value or condition at a time." },
        solution: {
          language: "python",
          code: "print(int(20000 * 0.02))  # 400",
          explanation: { ar: "أربعمئة طلب أثر محدود قابل للمراقبة.", en: "Four hundred requests: limited monitorable impact." },
        },
      },
      {
        title: { ar: "قرار عودة", en: "Rollback decision" },
        prompt: { ar: "اكتب شرط عودة عند تجاوز أخطاء 1% أو زمن 300ms.", en: "Write a rollback condition for errors over 1% or latency 300ms." },
        requirements: { ar: [
          "نفذ بنفسك قبل رؤية الحل.",
          "قارن نتيجتك بالمخرجات المتوقعة واشرح الفرق إن وجد.",
        ], en: [
          "Do it yourself before viewing the solution.",
          "Compare your result with the expected output and explain any difference.",
        ] },
        hint: { ar: "ابدأ من مثال الدرس السهل وعدّل قيمة أو شرطًا واحدًا في كل مرة.", en: "Start from the lesson easy example and change one value or condition at a time." },
        solution: {
          language: "python",
          code: "rollback = error_rate > 0.01 or p95_ms > 300",
          explanation: { ar: "عتبات معلنة سلفًا تجعل العودة قرارًا آليًا.", en: "Pre-declared thresholds make rollback automatic." },
        },
      },
    ],
    takeawaysAr: [
      "تشغيل نموذج ظل يقارن بلا أثر على العملاء.",
      "إطلاق كناري بنسبة حركة ومراقبة مشددة.",
      "تصميم اختبار أ/ب بعشوائية ومقياس عمل.",
      "تحديد معايير توسع وعودة قبل الإطلاق.",
    ],
    takeawaysEn: [
      "Run a shadow model comparing with no customer effect.",
      "Launch a canary to a traffic share with tight monitoring.",
      "Design an A/B test with randomization and a business metric.",
      "Set expansion and rollback criteria before launch.",
    ],
    glossary: [
      { term: "Shadow Deployment", termAr: "نشر الظل", definition: { ar: "تشغيل نموذج جديد على نسخة طلبات دون استخدام تنبؤاته.", en: "Running a new model on copied requests without using predictions." } },
      { term: "Canary", termAr: "الكناري", definition: { ar: "إطلاق لنسبة صغيرة حقيقية بمراقبة مشددة.", en: "Release to a small real share with tight monitoring." } },
      { term: "A/B Test", termAr: "اختبار أ/ب", definition: { ar: "تقسيم عشوائي لقياس أثر العمل بين نسختين.", en: "Random split measuring business impact between versions." } },
      { term: "Champion/Challenger", termAr: "البطل والمتحدي", definition: { ar: "النموذج الحالي ومنافسه المرشح للترقية.", en: "Current model and its promotion challenger." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Deployment strategies: shadow, canary, and A/B testing\ntraffic = 1000\ncanary_share = 0.05\nprint(\"canary requests:\", int(traffic * canary_share))\nprint(\"champion requests:\", traffic - int(traffic * canary_share))",
    quiz: [
      {
        questionAr: "تريد مقارنة نموذج جديد ببيانات حية دون أي أثر على العملاء. الاستراتيجية؟",
        questionEn: "Compare a new model on live data with zero customer effect. Strategy?",
        optionsAr: ["نشر ظل", "كناري 50%", "إطلاق كامل", "حذف البطل"],
        optionsEn: ["Shadow deployment", "50% canary", "Full launch", "Delete champion"],
        answer: 0,
        explanationAr: "الظل يسجل التنبؤات ولا يستخدمها.",
        explanationEn: "Shadow logs predictions without using them.",
      },
      {
        questionAr: "كناري 5% تجاوزت أخطاؤه عتبة معلنة. الإجراء؟",
        questionEn: "5% canary exceeded its declared error threshold. Action?",
        optionsAr: ["توسع أسرع", "عودة فورية للبطل", "انتظار أسبوع", "إخفاء الأخطاء"],
        optionsEn: ["Expand faster", "Immediate rollback to champion", "Wait a week", "Hide errors"],
        answer: 1,
        explanationAr: "المعايير المكتوبة سلفًا تحكم لا الأمل.",
        explanationEn: "Pre-written criteria rule, not hope.",
      },
      {
        questionAr: "اختبار أ/ب أظهر تفوقًا بعد يوم واحد وعينة صغيرة. الحكم؟",
        questionEn: "A/B test shows superiority after one day and small sample. Verdict?",
        optionsAr: ["إطلاق كامل فورًا", "حذف البطل", "غير كافٍ؛ أكمل العينة والمدة المخططة", "نتيجة نهائية"],
        optionsEn: ["Full launch now", "Delete champion", "Insufficient; complete planned sample and duration", "Final result"],
        answer: 2,
        explanationAr: "الإيقاف المبكر يطارد الضجيج العشوائي.",
        explanationEn: "Early stopping chases random noise.",
      },
      {
        questionAr: "مقياس نجاح أ/ب لنموذج مغادرة يجب أن يكون؟",
        questionEn: "A/B success metric for a churn model should be?",
        optionsAr: ["دقة مختبر فقط", "حجم الصورة", "سرعة البناء", "احتفاظ فعلي أو أثر عمل مقاس"],
        optionsEn: ["Lab accuracy only", "Image size", "Build speed", "Actual retention or measured business impact"],
        answer: 3,
        explanationAr: "أ/ب يثبت أثر العمل لا مقاييس المختبر.",
        explanationEn: "A/B proves business impact, not lab metrics.",
      },
    ],
  },
];
