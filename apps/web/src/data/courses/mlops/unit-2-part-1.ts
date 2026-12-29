import type { CourseLesson } from "@/data/course-types";

export const mlopsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "mlops-model-registry-versioning",
    titleAr: "سجل النماذج وإصداراتها: ترقية الفائز بحوكمة (Model Registry)",
    titleEn: "Model registry and versioning: promoting the winner with governance",
    summaryAr: "من مئات التشغيلات إلى إصدار رسمي واحد: تسجل النموذج الفائز باسم وإصدار وحالة، وترقّيه من مرشح إلى إنتاج بموافقة وفحوص، مع عودة فورية للإصدار السابق.",
    summaryEn: "From hundreds of runs to one official version: register the winner with name, version, and state, promote it from candidate to production with approval and checks, with instant rollback.",
    duration: "90 دقيقة",
    source: "https://mlflow.org/docs/latest/model-registry.html",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساس وأول نموذج مخدوم في هذا الكورس.",
      "موضع الكورس: من سجل النماذج إلى استراتيجيات النشر الآمن.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and first-served-model unit of this course.",
      "Course placement: from model registry to safe deployment strategies.",
    ],
    objectivesAr: [
      "تسجيل نموذج من تشغيل متتبع.",
      "إدارة حالات مرشح وإنتاج وأرشيف.",
      "ربط الإصدار ببطاقة نموذج ومقاييسه.",
      "تنفيذ ترقية وعودة آمنتين.",
      "منع نشر ملف نموذج مجهول المصدر.",
    ],
    objectivesEn: [
      "Register a model from a tracked run.",
      "Manage candidate, production, and archive states.",
      "Link a version to its model card and metrics.",
      "Execute safe promotion and rollback.",
      "Prevent deploying unknown-origin model files.",
    ],
    explanationAr: [
      "سجل النماذج (Model Registry) كتالوج رسمي: كل نموذج له اسم مثل churn وكل ترقية إصدار مرقم لا يتغير محتواه أبدًا. الإصدار المنشور قابل للتتبع إلى تشغيله وبياناته وكوده، فلا ملفات باسم model_final2 في مجلدات شخصية.",
      "الحالات أو الألقاب (Aliases) تنظم الحياة: مرشح (Candidate) ينتظر الفحص، إنتاج (Production/Champion) يخدم العملاء، وأرشيف (Archived) للمتقاعد. الخدمة تحمل لقب الإنتاج لا رقمًا مدفونًا، فالترقية والعودة تبديل لقب لا إعادة نشر كود.",
      "الترقية بوابة لا زر: مقاييس اختبار تتجاوز عتبات معلنة، فحوص عدالة وأمن، بطاقة نموذج محدثة، وموافقة مراجع ثانٍ للنماذج عالية المخاطر. كل قرار مسجل بمن ومتى ولماذا.",
      "العودة (Rollback) خطة معدة قبل الحاجة: الإصدار السابق يبقى جاهزًا، وتبديل اللقب يعيده خلال دقائق عند تدهور المراقبة. نموذج بلا عودة مجربة مقامرة عند أول حادث.",
    ],
    explanationEn: [
      "The model registry is the official catalog: each model has a name like churn and each promotion a numbered immutable version. A deployed version traces to its run, data, and code—no model_final2 files in personal folders.",
      "States or aliases organize life: candidate awaiting checks, production/champion serving customers, archived for retired. The service loads the production alias, not a buried number, so promotion and rollback are alias switches, not code redeploys.",
      "Promotion is a gate, not a button: test metrics above declared thresholds, fairness and security checks, updated model card, second reviewer approval for high-risk models. Every decision logged with who, when, why.",
      "Rollback is planned before need: the previous version stays ready, and switching the alias restores it within minutes when monitoring degrades. A model without a tested rollback gambles at the first incident.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) سجل مصغر: نموذج churn بثلاثة إصدارات وحالاتها.",
          "(2) نطبع الحالة قبل الترقية: الثاني إنتاج والثالث مرشح.",
          "(3-4) نؤرشف الثاني ونرقّي الثالث إلى إنتاج.",
          "(5) نطبع بعد الترقية. اعكس الخطوتين ولاحظ أن العودة تبديل حالة فقط لا إعادة تدريب.",
        ], en: [
          "(1) Mini registry: churn model with three versions and states.",
          "(2) Print before promotion: version 2 production, 3 candidate.",
          "(3-4) Archive version 2 and promote 3 to production.",
          "(5) Print after promotion. Reverse the steps and see rollback is a state switch, not retraining.",
        ] },
        code: {
          language: "python",
          snippet: "registry = {\"churn\": {1: \"archived\", 2: \"production\", 3: \"candidate\"}}\nprint(registry[\"churn\"])\nregistry[\"churn\"][2] = \"archived\"\nregistry[\"churn\"][3] = \"production\"\nprint(registry[\"churn\"])",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "{1: 'archived', 2: 'production', 3: 'candidate'}\n{1: 'archived', 2: 'archived', 3: 'production'}",
        },
      },
      {
        title: { ar: "ترقية محكومة في MLflow وعودة مجربة", en: "Governed promotion in MLflow and tested rollback" },
        paragraphs: { ar: [
          "سجل النموذج من تشغيله الفائز، ثم عيّن لقب مرشح، وشغّل فحوص البوابة آليًا، وبعد الموافقة انقل لقب الإنتاج. الخدمة تعيد التحميل عند تغير اللقب أو عند إعادة تشغيل مجدولة موثقة.",
          "جرّب العودة في بيئة اختبار قبل أول ترقية حقيقية وقس زمنها؛ عودة لم تجرب ليست خطة بل أمنية. وثق زمن العودة المستهدف في دليل الحوادث.",
        ], en: [
          "Register the model from its winning run, set the candidate alias, run gate checks automatically, and after approval move the production alias. The service reloads on alias change or documented scheduled restart.",
          "Test rollback in a test environment before the first real promotion and time it; an untested rollback is a wish, not a plan. Document target rollback time in the incident guide.",
        ] },
        code: {
          language: "python",
          snippet: "from mlflow import MlflowClient\nclient = MlflowClient()\nclient.set_registered_model_alias(\"churn\", \"candidate\", \"3\")\n# gate checks pass + approval recorded\nclient.set_registered_model_alias(\"churn\", \"production\", \"3\")\nprint(client.get_model_version_by_alias(\"churn\", \"production\").version)",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "3",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["محاولة تجريبية", "تتبع فقط", "لا تخدم عملاء"], cellsEn: ["Experimental attempt", "Tracking only", "Serves no customers"] },
            { cellsAr: ["فائز ينتظر فحصًا", "مرشح في السجل", "بوابة ترقية كاملة"], cellsEn: ["Winner awaiting checks", "Candidate in registry", "Full promotion gate"] },
            { cellsAr: ["يخدم العملاء الآن", "لقب إنتاج", "مراقبة وعودة جاهزة"], cellsEn: ["Serving customers now", "Production alias", "Monitoring, ready rollback"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: تعديل إصدار منشور", en: "Warning: Mutating a deployed version" },
          body: { ar: "يكسر التتبع؛ كل تغيير إصدار جديد مرقم.", en: "Breaks traceability; every change is a new numbered version." },
        },
      },
      {
        title: {
          ar: "سجل نماذج بمراحل وترقية ببوابات وتراجع",
          en: "Model registry with stages, gated promotion, and rollback",
        },
        paragraphs: {
          ar: [
            "سجل نماذج مخزن إصدارات بحالات تجريبي ومرشح وإنتاج ومؤرشف، ببيانات تدريب ومقاييس وموافقات مرتبطة. ترقية فائز ببوابات تقييم واختبار وعدالة ومراجعة بشرية بحسب مخاطرة، لا نسخ ملف فوق إنتاج. في الكود إصدارات وحالة وتراجع؛ خدمة تحمل إصدار إنتاج معلنًا وتعيد سابقًا عند عطل. واسم نموذج وإصدار في كل تنبؤ وسجل يربط أثرًا بنسخة.",
            "وحوكمة سجل بصلاحيات ترقية منفصلة عن تدريب، وسجل تدقيق من رقّى ولماذا. وأرشفة إصدارات قديمة بسياسة احتفاظ لتدقيق وتراجع معقول. ونموذج مرشح بظل أو كناري قبل إنتاج كامل. سجل منضبط يجعل نشر نموذج عملية محكومة قابلة عكس، لا ملف غامض على خادم.",
          ],
          en: [
            "A model registry is a version store with experimental, candidate, production, and archived stages, with linked training data, metrics, and approvals. Promoting a winner by evaluation, testing, and fairness gates and human review by risk, not copying a file over production. In the code, versions, stage, and rollback; a service loads a declared production version and returns to the previous on fault. Model name and version in every prediction and log link effect to a version.",
            "Registry governance with promotion permissions separate from training, and an audit log of who promoted and why. Archiving old versions with a retention policy for audit and reasonable rollback. A candidate model in shadow or canary before full production. A disciplined registry makes model deployment a governed reversible process, not a mysterious file on a server.",
          ],
        },
        code: {
          language: "python",
          snippet: "registry = {\"v11\": \"archived\", \"v12\": \"production\", \"v13\": \"candidate\"}\nfor version, stage in registry.items():\n    print(version, stage)\nprint(\"rollback target if v13 fails canary:\", \"v12\")\nprint(\"every prediction logs model version\")",
          explanation: {
            ar: "سجل إصدارات بمراحل إنتاج ومرشح وأرشيف يجعل ترقية وتراجعًا قرارين محكومين موثقين.",
            en: "A version registry with production, candidate, and archive stages makes promotion and rollback governed documented decisions.",
          },
          expectedOutput: "v11 archived\nv12 production\nv13 candidate\nrollback target if v13 fails canary: v12\nevery prediction logs model version",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "تعديل إصدار منشور", en: "Mutating a deployed version" },
        body: { ar: "يكسر التتبع؛ كل تغيير إصدار جديد مرقم.", en: "Breaks traceability; every change is a new numbered version." },
      },
      {
        kind: "warning",
        title: { ar: "ترقية بلا بوابة", en: "Promotion without a gate" },
        body: { ar: "نموذج أسوأ أو متحيز يصل العملاء مباشرة.", en: "A worse or biased model reaches customers directly." },
      },
      {
        kind: "warning",
        title: { ar: "عودة غير مجربة", en: "Untested rollback" },
        body: { ar: "تكتشف كسرها أثناء الحادث لا قبله.", en: "You discover its breakage during the incident, not before." },
      },
    ],
    exercises: [
      {
        title: { ar: "تبديل لقب", en: "Alias switch" },
        prompt: { ar: "اكتب دالة تنقل لقب الإنتاج لإصدار معطى في قاموس سجل.", en: "Write a function moving the production alias to a given version in a registry dict." },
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
          code: "def promote(reg, version):\n    reg['production'] = version\n    return reg",
          explanation: { ar: "الخدمة تقرأ اللقب فلا يتغير كودها عند الترقية.", en: "Service reads the alias, so its code never changes on promotion." },
        },
      },
      {
        title: { ar: "بوابة ترقية", en: "Promotion gate" },
        prompt: { ar: "تحقق أن الاستدعاء فوق 0.75 قبل الترقية واطبع القرار.", en: "Check recall above 0.75 before promotion and print the decision." },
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
          code: "print('promote' if 0.78 > 0.75 else 'hold')  # promote",
          explanation: { ar: "عتبة معلنة تجعل القرار آليًا قابلًا للتدقيق.", en: "A declared threshold makes the decision automatable and auditable." },
        },
      },
    ],
    takeawaysAr: [
      "تسجيل نموذج من تشغيل متتبع.",
      "إدارة حالات مرشح وإنتاج وأرشيف.",
      "ربط الإصدار ببطاقة نموذج ومقاييسه.",
      "تنفيذ ترقية وعودة آمنتين.",
    ],
    takeawaysEn: [
      "Register a model from a tracked run.",
      "Manage candidate, production, and archive states.",
      "Link a version to its model card and metrics.",
      "Execute safe promotion and rollback.",
    ],
    glossary: [
      { term: "Model Registry", termAr: "سجل النماذج", definition: { ar: "كتالوج رسمي لإصدارات النماذج وحالاتها وترقياتها.", en: "Official catalog of model versions, states, promotions." } },
      { term: "Alias", termAr: "اللقب", definition: { ar: "اسم متحرك مثل إنتاج يشير لإصدار مرقم.", en: "Movable name like production pointing to a numbered version." } },
      { term: "Champion", termAr: "البطل", definition: { ar: "النموذج الحالي في الإنتاج الذي يتحداه المرشح.", en: "Current production model challenged by a candidate." } },
      { term: "Rollback", termAr: "العودة", definition: { ar: "إرجاع الخدمة لإصدار سابق آمن بسرعة.", en: "Returning the service quickly to a safe previous version." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Model registry and versioning: promoting the winner with governance\nregistry = {\"churn\": {1: \"archived\", 2: \"production\", 3: \"candidate\"}}\nprint(registry[\"churn\"])\nregistry[\"churn\"][2] = \"archived\"\nregistry[\"churn\"][3] = \"production\"\nprint(registry[\"churn\"])",
    quiz: [
      {
        questionAr: "خدمة تحمل لقب إنتاج لا رقم إصدار. فائدة ذلك عند حادث؟",
        questionEn: "Service loads the production alias, not a version number. Benefit during an incident?",
        optionsAr: ["عودة بتبديل اللقب دون نشر كود", "إخفاء الحادث", "حذف السجل", "تدريب أسرع"],
        optionsEn: ["Rollback by alias switch without code deploy", "Hide the incident", "Delete registry", "Faster training"],
        answer: 0,
        explanationAr: "تبديل اللقب يعيد الإصدار السابق خلال دقائق.",
        explanationEn: "Alias switch restores the previous version in minutes.",
      },
      {
        questionAr: "مرشح تفوق بمقياس الاختبار لكن بلا بطاقة نموذج ولا فحص عدالة. الترقية؟",
        questionEn: "Candidate wins test metric but lacks model card and fairness check. Promote?",
        optionsAr: ["نعم فورًا", "لا، البوابة ناقصة", "نعم سرًا", "بعد حذف المراقبة"],
        optionsEn: ["Yes immediately", "No, the gate is incomplete", "Yes secretly", "After deleting monitoring"],
        answer: 1,
        explanationAr: "البوابة مقاييس وفحوص ووثائق وموافقة معًا.",
        explanationEn: "The gate is metrics, checks, documents, and approval together.",
      },
      {
        questionAr: "مهندس عدّل ملف إصدار منشور في مكانه. الحكم؟",
        questionEn: "An engineer edited a deployed version file in place. Verdict?",
        optionsAr: ["مقبول إن صلح", "مقبول ليلًا", "ممنوع؛ إصدار جديد مرقم", "أسرع دائمًا"],
        optionsEn: ["Fine if it works", "Fine at night", "Forbidden; create a new numbered version", "Always faster"],
        answer: 2,
        explanationAr: "الإصدارات ثابتة المحتوى لحفظ التتبع والعودة.",
        explanationEn: "Versions are immutable to preserve traceability and rollback.",
      },
      {
        questionAr: "أين يعيش تاريخ كل المحاولات الفاشلة؟",
        questionEn: "Where does history of all failed attempts live?",
        optionsAr: ["سجل الإنتاج", "ذاكرة الفريق", "لا مكان", "تتبع التجارب لا السجل"],
        optionsEn: ["Production registry", "Team memory", "Nowhere", "Experiment tracking, not the registry"],
        answer: 3,
        explanationAr: "التتبع للتاريخ والسجل للفائز الرسمي.",
        explanationEn: "Tracking for history, registry for the official winner.",
      },
    ],
  },
  {
    slug: "mlops-packaging-containers",
    titleAr: "تغليف النموذج بالحاويات: صورة واحدة لكل البيئات (Packaging & Containers)",
    titleEn: "Packaging the model with containers: one image for every environment",
    summaryAr: "تضع خدمة التنبؤ ومكتباتها ونموذجها في صورة Docker واحدة مثبتة الإصدارات، تعمل على جهازك وخادم الإنتاج بالسلوك نفسه، بلا أسرار داخل الصورة.",
    summaryEn: "Put the prediction service, libraries, and model into one version-pinned Docker image running identically on your machine and production, with no secrets inside the image.",
    duration: "80 دقيقة",
    source: "https://docs.docker.com/get-started/docker-concepts/building-images/",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساس وأول نموذج مخدوم في هذا الكورس.",
      "موضع الكورس: من سجل النماذج إلى استراتيجيات النشر الآمن.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and first-served-model unit of this course.",
      "Course placement: from model registry to safe deployment strategies.",
    ],
    objectivesAr: [
      "كتابة Dockerfile لخدمة تنبؤ.",
      "تثبيت إصدارات الصورة الأساسية والمكتبات.",
      "فصل الأسرار والإعدادات عن الصورة.",
      "بناء الصورة وتشغيلها وفحص صحتها.",
      "تقليل حجم الصورة وسطح هجومها.",
    ],
    objectivesEn: [
      "Write a Dockerfile for a prediction service.",
      "Pin base image and library versions.",
      "Separate secrets and config from the image.",
      "Build, run, and health-check the image.",
      "Reduce image size and attack surface.",
    ],
    explanationAr: [
      "الصورة (Image) قالب مجمّد: نظام أساسي ومكتبات وكود خدمة وملف نموذج بإصدار معروف. الحاوية (Container) نسخة مشغّلة منها. صورة واحدة تنتقل من التطوير إلى الاختبار إلى الإنتاج فتختفي فئة كاملة من أعطال «يعمل عندي».",
      "ثبّت كل شيء: صورة أساسية برقم إصدار أو بصمة، ومكتبات بمتطلبات مثبتة، ونموذج برقم سجل لا «الأحدث». وسم الصورة (Tag) يحمل إصدار الخدمة وإصدار النموذج معًا حتى تعرف من الوسم وحده ماذا يخدم العملاء.",
      "الأسرار لا تدخل الصورة أبدًا لأن الصورة تنسخ وتوزع؛ تمرر وقت التشغيل بمتغيرات بيئة أو مدير أسرار. الإعدادات المختلفة بين البيئات كعنوان قاعدة البيانات تمرر أيضًا من الخارج، فتبقى الصورة واحدة.",
      "صورة صغيرة أسرع نشرًا وأقل ثغرات: قاعدة نحيفة (Slim)، مراحل بناء متعددة تترك أدوات البناء خلفها، ومستخدم غير جذري (Non-root) يشغّل الخدمة. فحص ثغرات الصورة جزء من خط النشر.",
    ],
    explanationEn: [
      "An image is a frozen template: base system, libraries, service code, and a known-version model file. A container is a running instance. One image moves development to test to production, eliminating a whole class of works-on-my-machine failures.",
      "Pin everything: base image by version or digest, libraries by pinned requirements, model by registry version not latest. The image tag carries service version and model version together so the tag alone says what serves customers.",
      "Secrets never enter the image because images are copied and distributed; pass them at runtime via environment variables or a secret manager. Environment-specific config like database address also comes from outside, keeping one image.",
      "A small image deploys faster with fewer vulnerabilities: slim base, multi-stage builds leaving build tools behind, and a non-root user running the service. Image vulnerability scanning belongs in the deployment pipeline.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) وسم صورة يحمل اسم الخدمة وإصدارها وإصدار النموذج.",
          "(2) نقسم عند النقطتين الرأسيتين إلى اسم ووسم.",
          "(3) نطبع الجزأين. غيّر رقم النموذج في الوسم ولاحظ أن هوية المنشور تتغير بوضوح لأي مراقب.",
        ], en: [
          "(1) An image tag carrying service name, its version, and model version.",
          "(2) Split at the colon into name and tag.",
          "(3) Print both parts. Change the model number and the deployed identity visibly changes for any observer.",
        ] },
        code: {
          language: "python",
          snippet: "tag = \"churn-api:1.4.0-model3\"\nparts = tag.split(\":\")\nprint(parts[0], parts[1])",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "churn-api 1.4.0-model3",
        },
      },
      {
        title: { ar: "Dockerfile إنتاجي لخدمة تنبؤ", en: "A production Dockerfile for a prediction service" },
        paragraphs: { ar: [
          "ابدأ بقاعدة Python نحيفة مثبتة، انسخ المتطلبات أولًا لاستغلال ذاكرة الطبقات، ثبّت بلا ذاكرة مؤقتة، ثم انسخ الكود والنموذج، وشغّل بمستخدم غير جذري وأمر إقلاع واحد واضح.",
          "ابنِ ووسم وادفع لسجل صور، ثم شغّل محليًا واطلب ‎/health‎ و‎/predict‎. نجاح الطلبين من الحاوية لا من بيئتك المحلية هو إثبات التغليف الصحيح.",
        ], en: [
          "Start from a pinned slim Python base, copy requirements first to exploit layer caching, install without cache, then copy code and model, and run as non-root with one clear start command.",
          "Build, tag, push to an image registry, then run locally and request /health and /predict. Both succeeding from the container, not your local environment, proves correct packaging.",
        ] },
        code: {
          language: "dockerfile",
          snippet: "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY src/ ./src/\nCOPY model.joblib .\nUSER nobody\nCMD [\"uvicorn\", \"src.main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "{\"status\":\"ok\"}",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["تجربة محلية سريعة", "تشغيل مباشر ببيئة افتراضية", "سرعة بلا تغليف"], cellsEn: ["Quick local trial", "Direct run in venv", "Speed, no packaging"] },
            { cellsAr: ["نشر متكرر موثوق", "صورة Docker مثبتة", "سلوك واحد كل البيئات"], cellsEn: ["Reliable repeated deploy", "Pinned Docker image", "One behavior everywhere"] },
            { cellsAr: ["نموذج ضخم GPU", "صورة متخصصة بتعريفات", "حجم وتكلفة أعلى"], cellsEn: ["Huge GPU model", "Specialized image with drivers", "Larger size and cost"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: وسم الأحدث في الإنتاج", en: "Warning: Latest tag in production" },
          body: { ar: "لا تعرف ماذا يخدم العملاء ولا تعود بدقة.", en: "You cannot know or roll back exactly what serves customers." },
        },
      },
      {
        title: {
          ar: "صورة نموذج واحدة ببيئة ومدخل خدمة ثابت",
          en: "One model image with environment and fixed serving entry",
        },
        paragraphs: {
          ar: [
            "تغليف نموذج بحاوية صورة واحدة ببيئة مكتبات مثبتة وكود خدمة ونموذج بإصدار، تعمل تطويرًا وتجريبًا وإنتاجًا بلا اختلاف جهاز. في الكود Dockerfile خدمة تنبؤ بمستخدم غير جذر وفحص صحة؛ حجم صورة يقل بقاعدة صغيرة واعتماديات لازمة فقط، فنموذج ضخم قد يفصل تحميلًا من تخزين بإصدار وبصمة. ووسم صورة برقم نموذج وكود يربط نشرًا بمصدره.",
            "واختبار صورة بطلب تنبؤ عينة ومدخل خاطئ وزمن بدء، وفحص ثغرات قبل دفع مستودع. وأسرار وبيانات اعتماد خارج صورة ببيئة ومدير أسرار. وحدود ذاكرة ومعالج بقياس تنبؤ ذروة. حاوية نموذج وحدة نشر قابلة تراجع وفحص، لا ملف نموذج ينسخ يدويًا لخادم ببيئة مجهولة.",
          ],
          en: [
            "Packaging a model in a container is one image with pinned library environment, serving code, and a versioned model, running in development, staging, and production without machine difference. The code shows a prediction-service Dockerfile with non-root user and health check; image size shrinks with a small base and only needed dependencies, and a huge model may separate loading from storage by version and hash. Tagging the image with model and code numbers links deployment to its source.",
            "Testing the image with a sample prediction request, wrong input, and startup time, and scanning vulnerabilities before registry push. Secrets and credentials outside the image via environment and secret manager. Memory and CPU limits by peak prediction measurement. A model container is a rollbackable inspectable deployment unit, not a model file manually copied to a server with unknown environment.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet: "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY service.py model-v12.pkl ./\nUSER nobody\nEXPOSE 8000\nHEALTHCHECK CMD python -c \"import urllib.request; urllib.request.urlopen('http://localhost:8000/health')\"\nCMD [\"python\", \"service.py\"]\n# docker build -t churn-model:v12 .",
          explanation: {
            ar: "صورة خدمة نموذج بمكتبات مثبتة ومستخدم غير جذر وفحص صحة ووسم إصدار تعمل بكل بيئة مطابقة.",
            en: "A model-service image with pinned libraries, non-root user, health check, and version tag runs identically in every environment.",
          },
          expectedOutput: "docker build -t churn-model:v12 .",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "وسم الأحدث في الإنتاج", en: "Latest tag in production" },
        body: { ar: "لا تعرف ماذا يخدم العملاء ولا تعود بدقة.", en: "You cannot know or roll back exactly what serves customers." },
      },
      {
        kind: "warning",
        title: { ar: "سر داخل الصورة", en: "Secret inside the image" },
        body: { ar: "كل من يحصل على الصورة يحصل على السر.", en: "Anyone obtaining the image obtains the secret." },
      },
      {
        kind: "warning",
        title: { ar: "تشغيل كجذر", en: "Running as root" },
        body: { ar: "اختراق الخدمة يعني سيطرة أوسع على الحاوية.", en: "Service compromise means wider container control." },
      },
    ],
    exercises: [
      {
        title: { ar: "وسم كامل", en: "Full tag" },
        prompt: { ar: "كوّن وسم صورة لخدمة إصدار 2.0 ونموذج 5.", en: "Form an image tag for service 2.0 and model 5." },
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
          code: "print('churn-api:2.0.0-model5')",
          explanation: { ar: "الوسم وحده يوثق الخدمة والنموذج معًا.", en: "The tag alone documents service and model together." },
        },
      },
      {
        title: { ar: "فحص صحة", en: "Health check" },
        prompt: { ar: "اكتب أمر طلب صحة حاوية تعمل على 8000.", en: "Write a health request for a container on 8000." },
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
          code: "curl -s localhost:8000/health",
          explanation: { ar: "رد الحالة السليمة شرط قبل استقبال حركة العملاء.", en: "Healthy status reply is required before customer traffic." },
        },
      },
    ],
    takeawaysAr: [
      "كتابة Dockerfile لخدمة تنبؤ.",
      "تثبيت إصدارات الصورة الأساسية والمكتبات.",
      "فصل الأسرار والإعدادات عن الصورة.",
      "بناء الصورة وتشغيلها وفحص صحتها.",
    ],
    takeawaysEn: [
      "Write a Dockerfile for a prediction service.",
      "Pin base image and library versions.",
      "Separate secrets and config from the image.",
      "Build, run, and health-check the image.",
    ],
    glossary: [
      { term: "Dockerfile", termAr: "ملف بناء الصورة", definition: { ar: "وصفة خطوات بناء صورة الحاوية.", en: "Recipe of steps building a container image." } },
      { term: "Tag", termAr: "الوسم", definition: { ar: "اسم إصدار الصورة الذي يحدد هويتها.", en: "Image version name identifying it." } },
      { term: "Registry", termAr: "سجل الصور", definition: { ar: "مخزن توزيع الصور المبنية بين البيئات.", en: "Store distributing built images across environments." } },
      { term: "Non-root User", termAr: "مستخدم غير جذري", definition: { ar: "حساب محدود الصلاحيات يشغّل الخدمة بأمان.", en: "Limited account running the service safely." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Packaging the model with containers: one image for every environment\ntag = \"churn-api:1.4.0-model3\"\nparts = tag.split(\":\")\nprint(parts[0], parts[1])",
    quiz: [
      {
        questionAr: "صورة إنتاج موسومة latest فقط وتدهور الأداء. المشكلة الأولى؟",
        questionEn: "Production image tagged only latest and performance degraded. First problem?",
        optionsAr: ["لا هوية دقيقة للمنشور ولا عودة مؤكدة", "الوسم قصير", "الصورة سريعة", "الحاوية صغيرة"],
        optionsEn: ["No exact deployed identity or certain rollback", "Tag is short", "Image is fast", "Container is small"],
        answer: 0,
        explanationAr: "الوسم يجب أن يحدد الخدمة والنموذج بدقة.",
        explanationEn: "The tag must identify service and model exactly.",
      },
      {
        questionAr: "أين يمرر مفتاح قاعدة بيانات الخدمة؟",
        questionEn: "Where is the service database key passed?",
        optionsAr: ["داخل Dockerfile", "وقت التشغيل من مدير أسرار", "في وسم الصورة", "في كود الخدمة"],
        optionsEn: ["Inside Dockerfile", "At runtime from a secret manager", "In image tag", "In service code"],
        answer: 1,
        explanationAr: "الأسرار خارج الصورة القابلة للنسخ والتوزيع.",
        explanationEn: "Secrets stay outside the copyable, distributable image.",
      },
      {
        questionAr: "لماذا ننسخ المتطلبات قبل الكود في البناء؟",
        questionEn: "Why copy requirements before code in the build?",
        optionsAr: ["إخفاء الكود", "زيادة الحجم", "استغلال ذاكرة الطبقات عند تغير الكود فقط", "تغيير النموذج"],
        optionsEn: ["Hide code", "Grow size", "Exploit layer cache when only code changes", "Change model"],
        answer: 2,
        explanationAr: "طبقة المكتبات تعاد استخدامها ما لم تتغير المتطلبات.",
        explanationEn: "Library layer is reused unless requirements change.",
      },
      {
        questionAr: "خدمة تعمل كجذر داخل الحاوية. الإصلاح؟",
        questionEn: "Service runs as root inside the container. Fix?",
        optionsAr: ["حاوية أكبر", "وسم أحدث", "حذف فحص الصحة", "مستخدم غير جذري في الصورة"],
        optionsEn: ["Bigger container", "Latest tag", "Remove health check", "Non-root user in the image"],
        answer: 3,
        explanationAr: "أقل صلاحية ممكنة تحد أثر الاختراق.",
        explanationEn: "Least privilege limits compromise impact.",
      },
    ],
  },
  {
    slug: "mlops-serving-patterns-apis",
    titleAr: "أنماط الخدمة: فوري ودفعي ومتدفق (Serving Patterns)",
    titleEn: "Serving patterns: online, batch, and streaming",
    summaryAr: "ليست كل التنبؤات فورية؛ تختار بين خدمة فورية بزمن استجابة صارم، وتنبؤ دفعي مجدول، ومعالجة متدفقة للأحداث، بحسب حاجة العمل وتكلفة الخطأ والزمن.",
    summaryEn: "Not every prediction is instant; choose between online serving with strict latency, scheduled batch prediction, and streaming event processing, by business need, error cost, and time.",
    duration: "90 دقيقة",
    source: "https://www.tensorflow.org/tfx/guide/serving",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساس وأول نموذج مخدوم في هذا الكورس.",
      "موضع الكورس: من سجل النماذج إلى استراتيجيات النشر الآمن.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and first-served-model unit of this course.",
      "Course placement: from model registry to safe deployment strategies.",
    ],
    objectivesAr: [
      "التمييز بين الخدمة الفورية والدفعية والمتدفقة.",
      "تصميم واجهة تنبؤ بعقود وأخطاء واضحة.",
      "قياس زمن الاستجابة عند المئويات لا المتوسط.",
      "معالجة الدفعات الكبيرة بجدولة وفحص مخرجات.",
      "اختيار النمط بسؤال العمل لا بالعادة.",
    ],
    objectivesEn: [
      "Distinguish online, batch, and streaming serving.",
      "Design a prediction API with clear contracts and errors.",
      "Measure latency at percentiles, not averages.",
      "Process large batches with scheduling and output checks.",
      "Choose the pattern by business question, not habit.",
    ],
    explanationAr: [
      "الخدمة الفورية (Online Serving) ترد على طلب واحد الآن، كتنبؤ مغادرة عند فتح صفحة العميل، بميزانية زمن استجابة (Latency Budget) بالملي ثانية. كل ميزة تجلب وقت الطلب تكلف زمنًا واعتمادية.",
      "التنبؤ الدفعي (Batch Prediction) يحسب لملايين العملاء ليلًا ويخزن النتائج لاستهلاك النهار، كحملة خصومات أسبوعية. أرخص وأبسط وأسهل فحصًا قبل الاستخدام، لكن نتائجه تتقادم بين الدفعات.",
      "المعالجة المتدفقة (Streaming) تتنبأ عند وقوع الحدث، ككشف احتيال لحظة الدفع، عبر طوابير أحداث. قوية وفورية لكنها أعقد تشغيلًا: ترتيب أحداث وتكرار وتأخر وصول.",
      "زمن الاستجابة يقاس عند المئوي 95 و99 لا المتوسط؛ متوسط جميل قد يخفي ذيلًا بطيئًا يعانيه واحد من كل عشرين عميلًا. مهلة زمنية (Timeout) وقاطع دائرة (Circuit Breaker) يحميان التطبيق من خدمة نموذج متعثرة.",
    ],
    explanationEn: [
      "Online serving answers one request now, like churn prediction when a customer page opens, within a millisecond latency budget. Every feature fetched at request time costs time and reliability.",
      "Batch prediction computes for millions nightly and stores results for daytime use, like a weekly discount campaign. Cheaper, simpler, easier to check before use, but results age between batches.",
      "Streaming predicts as events occur, like fraud detection at payment moment, via event queues. Powerful and immediate but operationally harder: ordering, duplication, late arrival.",
      "Latency is measured at p95 and p99, not the average; a pretty average can hide a slow tail hurting one in twenty customers. Timeouts and circuit breakers protect the app from a struggling model service.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) خمسة أزمنة استجابة بالملي ثانية، آخرها بطيء جدًا.",
          "(2) نحسب المتوسط فيبدو معتدلًا.",
          "(3) نطبع المتوسط والأقصى معًا. أضف قيمًا سريعة كثيرة ولاحظ أن المتوسط يتحسن بينما العميل البطيء ما زال يعاني؛ لذلك المئويات.",
        ], en: [
          "(1) Five latencies in milliseconds, the last very slow.",
          "(2) Compute the average; it looks moderate.",
          "(3) Print average and max together. Add many fast values and the average improves while the slow customer still suffers; hence percentiles.",
        ] },
        code: {
          language: "python",
          snippet: "latencies = [40, 55, 60, 70, 900]\navg = sum(latencies) / len(latencies)\nprint(\"avg\", avg, \"max\", max(latencies))",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "avg 225.0 max 900",
        },
      },
      {
        title: { ar: "عقد واجهة تنبؤ ناضج وحماية المستهلك", en: "A mature prediction API contract and consumer protection" },
        paragraphs: { ar: [
          "الاستجابة تحمل الاحتمال والقرار وإصدار النموذج ومعرف طلب للتتبع، والأخطاء رموز واضحة: تحقق 422، مهلة 504، خدمة غير جاهزة 503. المستهلك يعرف متى يعيد المحاولة ومتى يستخدم بديلًا احتياطيًا (Fallback) كقاعدة بسيطة.",
          "للدفعي: جدول تشغيلًا بعد اكتمال بيانات اليوم، وافحص عدد الصفوف وتوزيع الاحتمالات قبل نشر النتائج لجدول الاستهلاك، واحتفظ بدفعة الأمس للعودة.",
        ], en: [
          "The response carries probability, decision, model version, and a request id for tracing; errors are clear codes: validation 422, timeout 504, not-ready 503. Consumers know when to retry and when to use a fallback like a simple rule.",
          "For batch: schedule after the day's data completes, check row count and probability distribution before publishing results to the consumption table, and keep yesterday's batch for rollback.",
        ] },
        code: {
          language: "python",
          snippet: "import time\nstart = time.perf_counter()\n# model.predict(...) here\nelapsed_ms = (time.perf_counter() - start) * 1000\nprint(f\"latency_ms={elapsed_ms:.1f} model_version=3\")",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "latency_ms=12.4 model_version=3",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["قرار لحظي أثناء تفاعل", "خدمة فورية", "زمن صارم واعتمادية عالية"], cellsEn: ["Instant decision during interaction", "Online serving", "Strict latency, high reliability"] },
            { cellsAr: ["حملة أو تقرير دوري", "تنبؤ دفعي", "رخيص ويفحص قبل الاستخدام"], cellsEn: ["Campaign or periodic report", "Batch prediction", "Cheap, checked before use"] },
            { cellsAr: ["حدث يجب إيقافه الآن", "متدفق", "فوري لكن تشغيل معقد"], cellsEn: ["Event must stop now", "Streaming", "Immediate but complex operations"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: متوسط زمن فقط", en: "Warning: Average latency only" },
          body: { ar: "ذيل بطيء مخفي يعانيه عملاء حقيقيون.", en: "Hidden slow tail hurting real customers." },
        },
      },
      {
        title: {
          ar: "خدمة فورية ودفعية ومتدفقة بحسب زمن قرار",
          en: "Real-time, batch, and streaming serving by decision latency",
        },
        paragraphs: {
          ar: [
            "أنماط خدمة نموذج بزمن قرار: فوري API لتنبؤ طلب مستخدم بمهلة ميلي ثوانٍ، ودفعي لملايين سجلات مجدولة كتوصيات ليلية، ومتدفق لأحداث مستمرة ككشف احتيال. في الكود اختيار نمط بأسئلة زمن وحجم؛ نمط خاطئ يكلف: فوري لعمل دفعي هدر تعقيد، ودفعي لقرار فوري عديم جدوى. وعقد API بمدخل ومخرج وإصدار وأخطاء وحد معدل.",
            "وتخزين تنبؤات متكررة مؤقتًا بمفتاح مدخل وإصدار نموذج، وتجميع طلبات دفعة صغيرة لاستغلال بطاقة رسوم بزمن إضافي محسوب. واحتياطي عند فشل نموذج: قاعدة بسيطة أو إصدار سابق أو رد متدهور معلن لا انهيار منتج. خدمة نموذج منتج برمجي بموثوقية وزمن وكلفة، لا دالة تنبؤ وحيدة.",
          ],
          en: [
            "Model serving patterns by decision latency: real-time API for a user-request prediction with millisecond timeout, batch for millions of scheduled records like nightly recommendations, and streaming for continuous events like fraud detection. The code chooses a pattern by latency and volume questions; a wrong pattern costs: real-time for batch work is complexity waste, and batch for an instant decision is useless. An API contract with input, output, version, errors, and rate limit.",
            "Caching repeated predictions by input key and model version, and micro-batching requests to exploit a GPU with calculated extra latency. A fallback on model failure: a simple rule, previous version, or declared degraded response, not product collapse. Model serving is a software product with reliability, latency, and cost, not a lone prediction function.",
          ],
        },
        code: {
          language: "python",
          snippet: "def choose_serving(latency_ms, records_per_day, continuous):\n    if continuous:\n        return \"streaming\"\n    if latency_ms < 1000:\n        return \"real-time API\"\n    return \"batch\"\n\nprint(choose_serving(200, 50_000, False))\nprint(choose_serving(3_600_000, 5_000_000, False))\nprint(choose_serving(500, 1_000_000, True))",
          explanation: {
            ar: "اختيار نمط خدمة بزمن قرار وحجم واستمرارية يمنع تعقيد فوري لعمل دفعي أو دفعيًا لقرار لحظي.",
            en: "Choosing a serving pattern by decision latency, volume, and continuity prevents real-time complexity for batch work or batch for an instant decision.",
          },
          expectedOutput: "real-time API\nbatch\nstreaming",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "متوسط زمن فقط", en: "Average latency only" },
        body: { ar: "ذيل بطيء مخفي يعانيه عملاء حقيقيون.", en: "Hidden slow tail hurting real customers." },
      },
      {
        kind: "warning",
        title: { ar: "فوري لكل شيء", en: "Online for everything" },
        body: { ar: "تكلفة وتعقيد لحاجة دفعية بسيطة.", en: "Cost and complexity for a simple batch need." },
      },
      {
        kind: "warning",
        title: { ar: "بلا بديل احتياطي", en: "No fallback" },
        body: { ar: "تعثر النموذج يعطل التطبيق كله.", en: "Model trouble stalls the whole app." },
      },
    ],
    exercises: [
      {
        title: { ar: "مئوي تقريبي", en: "Rough percentile" },
        prompt: { ar: "رتب أزمنة واطبع القيمة عند موضع 95%.", en: "Sort latencies and print the value at the 95% position." },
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
          code: "lat = sorted([40,55,60,70,900])\nprint(lat[int(len(lat)*0.95)-1])",
          explanation: { ar: "المئوي يكشف الذيل الذي يخفيه المتوسط.", en: "Percentile reveals the tail the average hides." },
        },
      },
      {
        title: { ar: "اختر النمط", en: "Choose the pattern" },
        prompt: { ar: "خصومات أسبوعية لكل العملاء: أي نمط ولماذا بجملة؟", en: "Weekly discounts for all customers: which pattern and why in one sentence." },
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
          code: "# batch: scheduled, checked before use, no instant need",
          explanation: { ar: "الدفعي مجدول ويفحص قبل الاستخدام ولا حاجة لحظية.", en: "Batch is scheduled, checked before use, no instant need." },
        },
      },
    ],
    takeawaysAr: [
      "التمييز بين الخدمة الفورية والدفعية والمتدفقة.",
      "تصميم واجهة تنبؤ بعقود وأخطاء واضحة.",
      "قياس زمن الاستجابة عند المئويات لا المتوسط.",
      "معالجة الدفعات الكبيرة بجدولة وفحص مخرجات.",
    ],
    takeawaysEn: [
      "Distinguish online, batch, and streaming serving.",
      "Design a prediction API with clear contracts and errors.",
      "Measure latency at percentiles, not averages.",
      "Process large batches with scheduling and output checks.",
    ],
    glossary: [
      { term: "Latency", termAr: "زمن الاستجابة", definition: { ar: "الوقت بين إرسال الطلب ووصول الرد.", en: "Time between sending a request and receiving the reply." } },
      { term: "Batch Prediction", termAr: "التنبؤ الدفعي", definition: { ar: "حساب تنبؤات كثيرة مجدولًا دفعة واحدة.", en: "Computing many predictions scheduled in one batch." } },
      { term: "Streaming", termAr: "المعالجة المتدفقة", definition: { ar: "تنبؤ عند وقوع كل حدث عبر طابور أحداث.", en: "Predicting as each event occurs via an event queue." } },
      { term: "Fallback", termAr: "البديل الاحتياطي", definition: { ar: "سلوك آمن بديل عند تعثر خدمة النموذج.", en: "Safe alternative behavior when the model service struggles." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Serving patterns: online, batch, and streaming\nlatencies = [40, 55, 60, 70, 900]\navg = sum(latencies) / len(latencies)\nprint(\"avg\", avg, \"max\", max(latencies))",
    quiz: [
      {
        questionAr: "حملة خصومات كل اثنين لكل العملاء. النمط الأنسب؟",
        questionEn: "Discount campaign every Monday for all customers. Best pattern?",
        optionsAr: ["دفعي مجدول يفحص قبل الاستخدام", "فوري لكل عميل", "متدفق معقد", "بلا تنبؤ"],
        optionsEn: ["Scheduled batch checked before use", "Online per customer", "Complex streaming", "No prediction"],
        answer: 0,
        explanationAr: "لا حاجة لحظية؛ الدفعي أرخص وأسهل فحصًا.",
        explanationEn: "No instant need; batch is cheaper and easier to check.",
      },
      {
        questionAr: "متوسط زمن 80ms ومئوي 99 عند 4 ثوانٍ. الحكم؟",
        questionEn: "Average latency 80ms, p99 at 4 seconds. Verdict?",
        optionsAr: ["ممتاز تمامًا", "ذيل بطيء خطير رغم المتوسط", "المتوسط يكفي", "احذف القياس"],
        optionsEn: ["Perfectly excellent", "Dangerous slow tail despite average", "Average suffices", "Delete measurement"],
        answer: 1,
        explanationAr: "واحد من كل مئة يعاني ثواني؛ المئويات تحكم.",
        explanationEn: "One in a hundred suffers seconds; percentiles rule.",
      },
      {
        questionAr: "خدمة النموذج متعثرة والتطبيق ينتظر بلا نهاية. الحماية؟",
        questionEn: "Model service struggling and app waits forever. Protection?",
        optionsAr: ["انتظار أطول", "طلبات أكثر", "مهلة زمنية وبديل احتياطي", "إخفاء الخطأ"],
        optionsEn: ["Wait longer", "More requests", "Timeout and fallback", "Hide the error"],
        answer: 2,
        explanationAr: "المهلة والبديل يعزلان تعثر النموذج عن التطبيق.",
        explanationEn: "Timeout and fallback isolate model trouble from the app.",
      },
      {
        questionAr: "كشف احتيال لحظة الدفع قبل إتمامها. النمط؟",
        questionEn: "Fraud detection at payment moment before completion. Pattern?",
        optionsAr: ["دفعي ليلي", "تقرير شهري", "يدوي أسبوعي", "فوري أو متدفق بزمن صارم"],
        optionsEn: ["Nightly batch", "Monthly report", "Weekly manual", "Online or streaming with strict latency"],
        answer: 3,
        explanationAr: "القرار قبل إتمام الحدث يتطلب فورية حقيقية.",
        explanationEn: "Decision before event completion requires true immediacy.",
      },
    ],
  },
  {
    slug: "mlops-scaling-kubernetes-latency",
    titleAr: "التوسع والموثوقية: Kubernetes والتوسع التلقائي (Scaling & Reliability)",
    titleEn: "Scaling and reliability: Kubernetes and autoscaling",
    summaryAr: "عندما تكبر الحركة: نسخ متعددة من خدمة التنبؤ خلف موزع حمل، توسع تلقائي بحسب الحمل، وفحوص صحة وجاهزية تمنع وصول الطلبات لنسخة مريضة.",
    summaryEn: "When traffic grows: multiple prediction service replicas behind a load balancer, autoscaling by load, and health and readiness probes keeping requests away from a sick replica.",
    duration: "80 دقيقة",
    source: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساس وأول نموذج مخدوم في هذا الكورس.",
      "موضع الكورس: من سجل النماذج إلى استراتيجيات النشر الآمن.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and first-served-model unit of this course.",
      "Course placement: from model registry to safe deployment strategies.",
    ],
    objectivesAr: [
      "شرح النسخ وموزع الحمل بلا غموض.",
      "التمييز بين فحص الحياة والجاهزية.",
      "ضبط توسع تلقائي بحدود آمنة.",
      "تقدير سعة الخدمة من زمن الاستجابة والحركة.",
      "تجنب توسع يخنق قاعدة البيانات أو مخزن الميزات.",
    ],
    objectivesEn: [
      "Explain replicas and load balancing plainly.",
      "Distinguish liveness and readiness probes.",
      "Configure autoscaling with safe bounds.",
      "Estimate service capacity from latency and traffic.",
      "Avoid scaling that strangles the database or feature store.",
    ],
    explanationAr: [
      "النسخة (Replica) حاوية خدمة واحدة؛ نسخ كثيرة خلف موزع حمل (Load Balancer) تتقاسم الطلبات، فإذا ماتت نسخة أكملت الباقيات. الخدمة عديمة الحالة (Stateless) لأن النموذج محمل في الذاكرة ولا حالة عميل محلية، فيسهل نسخها.",
      "Kubernetes منسق حاويات يحافظ على العدد المطلوب من النسخ ويعيد تشغيل الميتة وينشر الإصدارات تدريجيًا. فحص الحياة (Liveness) يعيد تشغيل نسخة مجمدة، وفحص الجاهزية (Readiness) يبعد الحركة عن نسخة تحمل النموذج بعد أو فقدت اتصال ميزاتها.",
      "التوسع التلقائي (Autoscaling) يزيد النسخ عند ارتفاع المعالج أو زمن الاستجابة أو طول الطابور، بحد أدنى وأقصى آمنين. التوسع الأعمى قد يخنق مخزن الميزات وقاعدة البيانات المشتركة فينهار الجميع معًا.",
      "تقدير السعة حساب بسيط: طلبات بالثانية × زمن خدمة الطلب = نسخ مشغولة تقريبًا. اختبار حمل (Load Test) قبل الإطلاق يكشف الحد الحقيقي بدل اكتشافه يوم الحملة.",
    ],
    explanationEn: [
      "A replica is one service container; many replicas behind a load balancer share requests, so if one dies the rest continue. The service is stateless because the model sits in memory with no local customer state, making copying easy.",
      "Kubernetes is a container orchestrator keeping the desired replica count, restarting dead ones, and rolling out versions gradually. Liveness probes restart a frozen replica; readiness probes keep traffic from a replica still loading its model or disconnected from features.",
      "Autoscaling adds replicas when CPU, latency, or queue length rises, within safe min and max bounds. Blind scaling can strangle the shared feature store and database so everything collapses together.",
      "Capacity estimation is simple math: requests per second × per-request service time ≈ busy replicas. A load test before launch reveals the real limit instead of discovering it on campaign day.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) مئتا طلب في الثانية.",
          "(2) كل طلب يشغل نسخة 50 ملي ثانية.",
          "(3) نضرب ونقسم على ألف فنحصل على نسخ مشغولة تقريبًا.",
          "(4) عشر نسخ مشغولة؛ خطط فوقها بهامش أمان. ضاعف الطلبات ولاحظ تضاعف الحاجة خطيًا.",
        ], en: [
          "(1) Two hundred requests per second.",
          "(2) Each request occupies a replica for 50 milliseconds.",
          "(3) Multiply and divide by a thousand for approximate busy replicas.",
          "(4) Ten busy replicas; plan above with safety margin. Double requests and need doubles linearly.",
        ] },
        code: {
          language: "python",
          snippet: "rps = 200\nservice_ms = 50\nbusy = rps * service_ms / 1000\nprint(\"busy replicas ~\", busy)",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "busy replicas ~ 10.0",
        },
      },
      {
        title: { ar: "نشر Kubernetes بفحوص وحدود موارد", en: "Kubernetes deployment with probes and resource bounds" },
        paragraphs: { ar: [
          "عرف نسخًا وحدود معالج وذاكرة وفحصي حياة وجاهزية على ‎/health‎ و‎/ready‎، وتوسعًا تلقائيًا بين حدين. الجاهزية لا تنجح قبل تحميل النموذج والاتصال بالميزات، فلا طلبات لنسخة نصف جاهزة.",
          "راقب تشبع (Saturation) كل طبقة: نسخ الخدمة ومخزن الميزات وقاعدة البيانات. أسرع طبقة لا تنقذ أبطأ طبقة مشتركة.",
        ], en: [
          "Define replicas, CPU and memory bounds, liveness and readiness probes on /health and /ready, and autoscaling between limits. Readiness fails until the model loads and features connect, so no requests hit a half-ready replica.",
          "Watch saturation of every layer: service replicas, feature store, database. The fastest layer cannot save the slowest shared layer.",
        ] },
        code: {
          language: "yaml",
          snippet: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: churn-api\nspec:\n  replicas: 3\n  template:\n    spec:\n      containers:\n        - name: api\n          image: churn-api:1.4.0-model3\n          readinessProbe:\n            httpGet: {path: /ready, port: 8000}\n          resources:\n            requests: {cpu: \"250m\", memory: \"512Mi\"}\n            limits: {cpu: \"1\", memory: \"1Gi\"}",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "deployment.apps/churn-api created",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["حركة صغيرة ثابتة", "نسختان خلف موزع", "بساطة مع نجاة من موت نسخة"], cellsEn: ["Small steady traffic", "Two replicas behind balancer", "Simplicity, survive one death"] },
            { cellsAr: ["ذروات حملات", "توسع تلقائي بحدود", "سعة عند الحاجة فقط"], cellsEn: ["Campaign peaks", "Bounded autoscaling", "Capacity only when needed"] },
            { cellsAr: ["نموذج GPU ضخم", "تجميع دفعات وتسريع", "كلفة العتاد تحكم"], cellsEn: ["Huge GPU model", "Request batching and acceleration", "Hardware cost rules"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: جاهزية قبل تحميل النموذج", en: "Warning: Ready before model loads" },
          body: { ar: "طلبات تصل نسخة بلا نموذج فتفشل.", en: "Requests hit a model-less replica and fail." },
        },
      },
      {
        title: {
          ar: "توسع تنبؤ بزمن ذيل ونسخ وموارد مقاسة",
          en: "Prediction scaling by tail latency, replicas, and measured resources",
        },
        paragraphs: {
          ar: [
            "توسع خدمة نموذج Kubernetes بنسخ وتوسع أفقي بمقاييس طلبات وزمن ومعالج وبطاقة، وفحص صحة وجاهزية يحمل نموذجًا قبل قبول حركة. زمن ذيل p95 وp99 مقياس مستخدم، لا متوسط يخفي بطء قلة. في الكود حساب نسخ لازمة بمعدل طلبات وسعة نسخة مقاسة؛ هامش ذروة وفشل نسخة. وبدء بارد تحميل نموذج ضخم يعالج بجاهزية وحد أدنى نسخ لخدمات حساسة.",
            "وحدود موارد وطلبات مضبوطة بقياس تنبؤ، وتجميع طلبات لبطاقة رسوم، وتخزين مؤقت يقلل حملًا. وحماية خدمة بحد معدل ومهلة وقاطع اعتماديات ميزات. واختبار حمل بنمط إنتاج ومدخلات واقعية قبل ذروة. موثوقية تنبؤ هندسة خدمة كاملة: توسع وشفاء وزمن وكلفة تحت حمل حقيقي لا تجربة طلب واحد.",
          ],
          en: [
            "Scaling a model service on Kubernetes with replicas and horizontal scaling by request, latency, CPU, and GPU metrics, and health and readiness probes loading the model before accepting traffic. Tail latency p95 and p99 is the user measure, not an average hiding few users' slowness. The code calculates needed replicas by request rate and measured per-replica capacity; peak and replica-failure headroom. Cold-start loading of a huge model is handled by readiness and minimum replicas for sensitive services.",
            "Resource limits and requests tuned by prediction measurement, request batching for GPU, and caching reducing load. Protecting the service with rate limit, timeout, and feature-dependency breaker. Load testing with production pattern and realistic inputs before peak. Prediction reliability is full service engineering: scaling, healing, latency, and cost under real load, not a one-request trial.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\npeak_rps, per_replica_rps = 900, 200\nreplicas = math.ceil(peak_rps / per_replica_rps) + 1  # failure headroom\nprint(\"peak rps:\", peak_rps)\nprint(\"replicas needed:\", replicas)\nprint(\"capacity with one down:\", (replicas - 1) * per_replica_rps, \"rps\")",
          explanation: {
            ar: "حساب نسخ خدمة بمعدل ذروة وسعة نسخة مقاسة وهامش فشل يحفظ زمن ذيل عند سقوط نسخة.",
            en: "Calculating service replicas by peak rate, measured per-replica capacity, and failure headroom preserves tail latency when a replica falls.",
          },
          expectedOutput: "peak rps: 900\nreplicas needed: 6\ncapacity with one down: 1000 rps",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "جاهزية قبل تحميل النموذج", en: "Ready before model loads" },
        body: { ar: "طلبات تصل نسخة بلا نموذج فتفشل.", en: "Requests hit a model-less replica and fail." },
      },
      {
        kind: "warning",
        title: { ar: "توسع بلا حد أقصى", en: "Autoscaling without max" },
        body: { ar: "يخنق الطبقات المشتركة ويفجر التكلفة.", en: "Strangles shared layers and explodes cost." },
      },
      {
        kind: "warning",
        title: { ar: "بلا اختبار حمل", en: "No load test" },
        body: { ar: "الحد الحقيقي يكتشف يوم الذروة أمام العملاء.", en: "Real limit discovered on peak day before customers." },
      },
    ],
    exercises: [
      {
        title: { ar: "حساب سعة", en: "Capacity math" },
        prompt: { ar: "500 طلب/ثانية وزمن خدمة 40ms: كم نسخة مشغولة؟", en: "500 rps and 40ms service time: how many busy replicas?" },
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
          code: "print(500 * 40 / 1000)  # 20.0",
          explanation: { ar: "عشرون نسخة مشغولة قبل هامش الأمان.", en: "Twenty busy replicas before safety margin." },
        },
      },
      {
        title: { ar: "فحصان", en: "Two probes" },
        prompt: { ar: "اشرح بجملة فرق الحياة والجاهزية لنسخة تحمل النموذج.", en: "Explain in one sentence liveness versus readiness for a model-loading replica." },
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
          code: "# alive but not ready: no traffic until model loaded",
          explanation: { ar: "حية لكن غير جاهزة: لا حركة حتى يكتمل التحميل.", en: "Alive but not ready: no traffic until loading completes." },
        },
      },
    ],
    takeawaysAr: [
      "شرح النسخ وموزع الحمل بلا غموض.",
      "التمييز بين فحص الحياة والجاهزية.",
      "ضبط توسع تلقائي بحدود آمنة.",
      "تقدير سعة الخدمة من زمن الاستجابة والحركة.",
    ],
    takeawaysEn: [
      "Explain replicas and load balancing plainly.",
      "Distinguish liveness and readiness probes.",
      "Configure autoscaling with safe bounds.",
      "Estimate service capacity from latency and traffic.",
    ],
    glossary: [
      { term: "Replica", termAr: "النسخة", definition: { ar: "حاوية خدمة واحدة ضمن مجموعة متطابقة.", en: "One service container within an identical set." } },
      { term: "Load Balancer", termAr: "موزع الحمل", definition: { ar: "يوزع الطلبات على النسخ السليمة.", en: "Distributes requests across healthy replicas." } },
      { term: "Readiness Probe", termAr: "فحص الجاهزية", definition: { ar: "يقرر استقبال النسخة للحركة أو إبعادها.", en: "Decides whether a replica receives traffic." } },
      { term: "Autoscaling", termAr: "التوسع التلقائي", definition: { ar: "زيادة النسخ وإنقاصها بحسب الحمل ضمن حدود.", en: "Growing and shrinking replicas by load within bounds." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Scaling and reliability: Kubernetes and autoscaling\nrps = 200\nservice_ms = 50\nbusy = rps * service_ms / 1000\nprint(\"busy replicas ~\", busy)",
    quiz: [
      {
        questionAr: "نسخة بدأت لكن نموذجها لم يحمل بعد. فحص الجاهزية يجب أن؟",
        questionEn: "Replica started but model not loaded yet. Readiness probe should?",
        optionsAr: ["يفشل حتى يكتمل التحميل فلا حركة لها", "ينجح فورًا", "يحذف النموذج", "يوقف الكل"],
        optionsEn: ["Fail until loading completes, so no traffic", "Succeed immediately", "Delete model", "Stop everything"],
        answer: 0,
        explanationAr: "الجاهزية تحمي الطلبات من نسخة نصف جاهزة.",
        explanationEn: "Readiness protects requests from half-ready replicas.",
      },
      {
        questionAr: "توسع تلقائي بلا حد أقصى أثناء ذروة خنق مخزن الميزات. الدرس؟",
        questionEn: "Unbounded autoscaling during a peak strangled the feature store. Lesson?",
        optionsAr: ["توسع أكثر دائمًا", "حدود آمنة ومراقبة تشبع الطبقات المشتركة", "حذف مخزن الميزات", "إخفاء الذروة"],
        optionsEn: ["Always scale more", "Safe bounds and shared-layer saturation monitoring", "Delete feature store", "Hide the peak"],
        answer: 1,
        explanationAr: "أبطأ طبقة مشتركة تحدد سعة النظام كله.",
        explanationEn: "The slowest shared layer caps whole-system capacity.",
      },
      {
        questionAr: "300 طلب/ثانية وزمن خدمة 100ms. نسخ مشغولة تقريبًا؟",
        questionEn: "300 rps, 100ms service time. Approximate busy replicas?",
        optionsAr: ["3 نسخ", "300 نسخة", "30 نسخة", "نسخة واحدة"],
        optionsEn: ["3 replicas", "300 replicas", "30 replicas", "One replica"],
        answer: 2,
        explanationAr: "300×0.1 ثانية يساوي 30 نسخة مشغولة.",
        explanationEn: "300×0.1s equals 30 busy replicas.",
      },
      {
        questionAr: "لماذا يسهل نسخ خدمة التنبؤ؟",
        questionEn: "Why is the prediction service easy to replicate?",
        optionsAr: ["تحفظ جلسات محلية", "تكتب على قرص واحد", "تعتمد جهازًا واحدًا", "عديمة الحالة والنموذج في الذاكرة"],
        optionsEn: ["Stores local sessions", "Writes one disk", "Depends on one machine", "Stateless with model in memory"],
        answer: 3,
        explanationAr: "لا حالة محلية تعني أي نسخة ترد على أي طلب.",
        explanationEn: "No local state means any replica answers any request.",
      },
    ],
  },
];
