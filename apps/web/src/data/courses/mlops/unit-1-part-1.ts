import type { CourseLesson } from "@/data/course-types";

export const mlopsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "mlops-what-is-model-deployment",
    titleAr: "ما النموذج؟ وما النشر؟ مدخل MLOps من الصفر (Model & Deployment)",
    titleEn: "What is a model, what is deployment? MLOps from zero",
    summaryAr: "تبدأ من الصفر تمامًا: النموذج (Model) قاعدة تعلّمها الحاسوب من أمثلة سابقة، والنشر (Deployment) جعله متاحًا لتطبيق حقيقي يطلب تنبؤات، وMLOps هو تنظيم دورة الحياة كلها من البيانات إلى المراقبة.",
    summaryEn: "Start from absolute zero: a model is a rule a computer learned from past examples, deployment makes it available to a real app requesting predictions, and MLOps organizes the whole lifecycle from data to monitoring.",
    duration: "80 دقيقة",
    source: "https://ml-ops.org/content/mlops-principles",
    prerequisitesAr: [
      "متطلب سابق: لا شيء؛ يبدأ الكورس من الصفر مع أساسيات Python بسيطة تشرح عند الحاجة.",
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة، بعد تعلم الآلة وقبل التوسع السحابي وDevOps.",
    ],
    prerequisitesEn: [
      "Prerequisite: none; the course starts from zero with simple Python explained as needed.",
      "Course placement: AI and machine learning domain, after machine learning, before cloud scaling and DevOps.",
    ],
    objectivesAr: [
      "شرح النموذج والتنبؤ والميزة والهدف بلغة بسيطة.",
      "التمييز بين التدريب والاستدلال والنشر.",
      "رسم دورة حياة MLOps من البيانات إلى المراقبة.",
      "تشغيل أول نموذج قاعدة بسيط وتغيير مدخلاته.",
      "معرفة لماذا يفشل نموذج جيد في المختبر عند الإنتاج.",
    ],
    objectivesEn: [
      "Explain model, prediction, feature, and target in plain words.",
      "Distinguish training, inference, and deployment.",
      "Draw the MLOps lifecycle from data to monitoring.",
      "Run a first simple rule model and change its inputs.",
      "Know why a good lab model can fail in production.",
    ],
    explanationAr: [
      "النموذج (Model) مثل موظف قرأ آلاف الفواتير القديمة فتعلّم نمطًا: العملاء الذين قلّت زياراتهم وإنفاقهم يغادرون غالبًا. الميزة (Feature) معلومة ندخلها مثل عدد الزيارات، والهدف (Target) الجواب الذي نريد توقعه مثل «سيغادر أم لا»، والتنبؤ (Prediction) جواب النموذج لعميل جديد لم يره من قبل.",
      "التدريب (Training) مرحلة التعلم من أمثلة لها أجوبة معروفة، والاستدلال (Inference) مرحلة استخدام ما تعلّمه على بيانات جديدة. النشر (Deployment) خطوة أبعد: وضع النموذج داخل خدمة تعمل دائمًا، يستطيع تطبيق المتجر سؤالها في أي لحظة والحصول على جواب سريع وآمن.",
      "MLOps اختصار عمليات تعلم الآلة (Machine Learning Operations): ممارسات تجعل النموذج منتجًا موثوقًا لا تجربة في دفتر. تشمل إصدار البيانات والكود، خطوط تدريب قابلة للإعادة، سجل نماذج، نشرًا آمنًا، ومراقبة تخبرك متى تدهور النموذج قبل أن يشتكي العملاء.",
      "أشهر فشل: نموذج دقيق في دفتر الملاحظات لكن لا أحد يستطيع إعادة تدريبه، أو بيانات الإنتاج تختلف عن بيانات التدريب، أو لا مراقبة فيتدهور بصمت. لذلك نبني في هذا الكورس نظامًا كاملًا حول نموذج توقع مغادرة عملاء متجر، خطوة خطوة من أول تنبؤ إلى الحوكمة.",
    ],
    explanationEn: [
      "A model is like an employee who read thousands of old invoices and learned a pattern: customers whose visits and spending dropped often leave. A feature is an input fact such as visit count, the target is the answer we want to predict such as will-leave-or-not, and a prediction is the model's answer for a new customer it never saw.",
      "Training is learning from examples with known answers; inference is using what was learned on new data. Deployment goes further: putting the model inside an always-on service the store app can ask at any moment for a fast, safe answer.",
      "MLOps means Machine Learning Operations: practices that make a model a reliable product, not a notebook experiment. It covers versioning data and code, repeatable training pipelines, a model registry, safe deployment, and monitoring that warns you before customers complain.",
      "The classic failure: an accurate notebook model nobody can retrain, production data unlike training data, or no monitoring so it decays silently. So this course builds a complete system around a store churn model, step by step from first prediction to governance.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) نعرّف دالة اسمها predict_churn تأخذ معلومتين: الزيارات والإنفاق، وهما الميزتان.",
          "(2) نبدأ درجة الخطر من صفر.",
          "(3-4) إذا قلّت الزيارات عن 3 نضيف نقطة خطر.",
          "(5-6) إذا قلّ الإنفاق عن 50 نضيف نقطة ثانية.",
          "(7) نقطتان تعنيان «معرّض للخطر» وإلا «سليم».",
          "(8-9) نجرّب عميلين ونطبع الجوابين. غيّر رقمًا واحدًا، مثل الزيارات إلى 5، ولاحظ متى ينقلب الجواب. هذا نموذج قاعدة كتبناه يدويًا؛ النموذج المتعلم سيستخرج القاعدة من البيانات بنفسه.",
        ], en: [
          "(1) Define predict_churn taking two facts: visits and spend, the features.",
          "(2) Start the risk score at zero.",
          "(3-4) Fewer than 3 visits adds a risk point.",
          "(5-6) Spend under 50 adds a second point.",
          "(7) Two points means at_risk, otherwise ok.",
          "(8-9) Try two customers and print both answers. Change one number, visits to 5, and watch when the answer flips. This is a hand-written rule model; a learned model extracts the rule from data itself.",
        ] },
        code: {
          language: "python",
          snippet: "def predict_churn(visits, spend):\n    score = 0\n    if visits < 3:\n        score += 1\n    if spend < 50:\n        score += 1\n    return \"at_risk\" if score == 2 else \"ok\"\n\nprint(predict_churn(1, 20))\nprint(predict_churn(9, 300))",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "at_risk\nok",
        },
      },
      {
        title: { ar: "دورة الحياة كاملة ولماذا كل مرحلة موجودة", en: "The full lifecycle and why each stage exists" },
        paragraphs: { ar: [
          "الدورة: بيانات → تدريب → تقييم → سجل نماذج → نشر → مراقبة → بيانات جديدة. كل سهم نقطة فشل محتملة، وMLOps يضع عند كل سهم فحصًا وإصدارًا وسجلًا. حذف مرحلة لا يلغي خطرها، بل يجعله صامتًا.",
          "قرار النشر يبدأ من سؤال العمل لا من الخوارزمية: من سيستخدم التنبؤ؟ متى؟ ماذا يحدث عند الخطأ؟ تنبؤ مغادرة خاطئ يكلف خصمًا غير لازم، وتنبؤ احتيال خاطئ قد يوقف حسابًا بريئًا؛ التكلفة تحدد العتبة والمراجعة البشرية.",
        ], en: [
          "The cycle: data → training → evaluation → registry → deployment → monitoring → new data. Every arrow is a possible failure point, and MLOps puts a check, a version, and a log at each arrow. Skipping a stage does not remove its risk, it silences it.",
          "A deployment decision starts from the business question, not the algorithm: who uses the prediction, when, and what happens on error? A wrong churn prediction costs an unneeded discount; a wrong fraud prediction may freeze an innocent account; cost sets the threshold and human review.",
        ] },
        code: {
          language: "python",
          snippet: "lifecycle = [\"data\", \"train\", \"evaluate\", \"register\", \"deploy\", \"monitor\"]\nfor i, stage in enumerate(lifecycle, 1):\n    print(i, stage)",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "1 data\n2 train\n3 evaluate\n4 register\n5 deploy\n6 monitor",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["دفتر تجربة فقط", "بحث واستكشاف", "لا مستخدمين ولا التزام"], cellsEn: ["Notebook only", "Research and exploration", "No users, no commitment"] },
            { cellsAr: ["خدمة منشورة بمراقبة", "تطبيق يطلب تنبؤات", "إصدار وسجل وتنبيهات"], cellsEn: ["Deployed monitored service", "App requests predictions", "Version, logs, alerts"] },
            { cellsAr: ["قاعدة يدوية بسيطة", "نمط واضح ومستقر", "شفافة وسهلة الاختبار"], cellsEn: ["Simple hand rule", "Clear stable pattern", "Transparent, easy to test"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: الدقة وحدها تكفي", en: "Warning: Accuracy alone is enough" },
          body: { ar: "نموذج دقيق بلا مراقبة يتدهور بصمت عندما تتغير البيانات.", en: "An accurate model without monitoring decays silently when data changes." },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "الدقة وحدها تكفي", en: "Accuracy alone is enough" },
        body: { ar: "نموذج دقيق بلا مراقبة يتدهور بصمت عندما تتغير البيانات.", en: "An accurate model without monitoring decays silently when data changes." },
      },
      {
        kind: "warning",
        title: { ar: "النشر نهاية المشروع", en: "Deployment ends the project" },
        body: { ar: "النشر بداية التشغيل: مراقبة وإعادة تدريب وحوادث.", en: "Deployment starts operations: monitoring, retraining, incidents." },
      },
      {
        kind: "warning",
        title: { ar: "خلط التدريب بالاستدلال", en: "Mixing training and inference" },
        body: { ar: "التدريب بطيء على بيانات تاريخية، والاستدلال سريع على طلب واحد؛ افصلهما.", en: "Training is slow on history, inference fast on one request; separate them." },
      },
    ],
    exercises: [
      {
        title: { ar: "غيّر العتبة", en: "Change the threshold" },
        prompt: { ar: "عدّل شرط الزيارات إلى أقل من 5 واختبر عميلًا بزيارات 4 وإنفاق 20.", en: "Change the visits rule to under 5 and test a customer with 4 visits and spend 20." },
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
          code: "print(predict_churn(4, 20))  # after visits < 5\n# at_risk",
          explanation: { ar: "بشرط <5 يحصل العميل على نقطتين فيصبح at_risk.", en: "With <5 the customer scores two points and becomes at_risk." },
        },
      },
      {
        title: { ar: "ارسم الدورة", en: "Draw the cycle" },
        prompt: { ar: "اكتب مراحل دورة نموذج متجرك وحدد عند كل مرحلة فحصًا واحدًا.", en: "Write your store model stages and one check at each stage." },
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
          code: "checks = {\"data\": \"schema\", \"train\": \"metrics\", \"deploy\": \"health\", \"monitor\": \"drift\"}\nprint(checks)",
          explanation: { ar: "كل مرحلة لها فحص مسمى قابل للأتمتة لاحقًا.", en: "Each stage has a named check automatable later." },
        },
      },
    ],
    takeawaysAr: [
      "شرح النموذج والتنبؤ والميزة والهدف بلغة بسيطة.",
      "التمييز بين التدريب والاستدلال والنشر.",
      "رسم دورة حياة MLOps من البيانات إلى المراقبة.",
      "تشغيل أول نموذج قاعدة بسيط وتغيير مدخلاته.",
    ],
    takeawaysEn: [
      "Explain model, prediction, feature, and target in plain words.",
      "Distinguish training, inference, and deployment.",
      "Draw the MLOps lifecycle from data to monitoring.",
      "Run a first simple rule model and change its inputs.",
    ],
    glossary: [
      { term: "Model", termAr: "النموذج", definition: { ar: "قاعدة تعلّمها الحاسوب من أمثلة سابقة للتنبؤ بحالات جديدة.", en: "A rule learned from past examples to predict new cases." } },
      { term: "Deployment", termAr: "النشر", definition: { ar: "جعل النموذج متاحًا لخدمة أو تطبيق حقيقي.", en: "Making the model available to a real service or app." } },
      { term: "Inference", termAr: "الاستدلال", definition: { ar: "استخدام نموذج مدرب على بيانات جديدة لإنتاج تنبؤ.", en: "Using a trained model on new data to produce a prediction." } },
      { term: "MLOps", termAr: "عمليات تعلم الآلة", definition: { ar: "تنظيم دورة حياة النموذج من البيانات إلى المراقبة والحوكمة.", en: "Organizing the model lifecycle from data to monitoring and governance." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: What is a model, what is deployment? MLOps from zero\ndef predict_churn(visits, spend):\n    score = 0\n    if visits < 3:\n        score += 1\n    if spend < 50:\n        score += 1\n    return \"at_risk\" if score == 2 else \"ok\"\n\nprint(predict_churn(1, 20))\nprint(predict_churn(9, 300))",
    quiz: [
      {
        questionAr: "تطبيق متجر يطلب تنبؤ مغادرة عند فتح صفحة العميل. ما اسم هذه اللحظة؟",
        questionEn: "A store app requests a churn prediction when a customer page opens. What is this moment called?",
        optionsAr: ["استدلال على نموذج منشور", "تدريب النموذج", "حذف البيانات", "إصدار الكود"],
        optionsEn: ["Inference on a deployed model", "Training the model", "Deleting data", "Versioning code"],
        answer: 0,
        explanationAr: "الطلب الفوري على بيانات جديدة استدلال، والنموذج منشور لأنه متاح للتطبيق.",
        explanationEn: "A live request on new data is inference, and the model is deployed because the app can reach it.",
      },
      {
        questionAr: "نموذج دقته 95% في الدفتر لكن لا إصدار لبياناته ولا مراقبة. ما الحكم المهني؟",
        questionEn: "A model is 95% accurate in a notebook but has no data version and no monitoring. Professional verdict?",
        optionsAr: ["جاهز فورًا", "غير جاهز للإنتاج بعد", "يحتاج لون واجهة فقط", "الدقة تلغي المراقبة"],
        optionsEn: ["Ready immediately", "Not production-ready yet", "Only needs UI color", "Accuracy replaces monitoring"],
        answer: 1,
        explanationAr: "الجاهزية تشمل إعادة الإنتاج والمراقبة لا الدقة وحدها.",
        explanationEn: "Readiness includes reproducibility and monitoring, not accuracy alone.",
      },
      {
        questionAr: "أي عنصر ميزة (Feature) في مثال المغادرة؟",
        questionEn: "Which item is a feature in the churn example?",
        optionsAr: ["جواب سيغادر أم لا", "اسم خادم النشر", "عدد زيارات العميل", "رقم إصدار النموذج"],
        optionsEn: ["The will-leave answer", "Deployment server name", "Customer visit count", "Model version number"],
        answer: 2,
        explanationAr: "الميزة معلومة مدخلة، والهدف هو الجواب المطلوب.",
        explanationEn: "A feature is an input fact; the target is the wanted answer.",
      },
      {
        questionAr: "بعد النشر ارتفعت أخطاء النموذج تدريجيًا. أي مرحلة يجب أن تكشف ذلك أولًا؟",
        questionEn: "After deployment model errors rose gradually. Which stage should reveal it first?",
        optionsAr: ["كتابة الدفتر", "اختيار اسم النموذج", "حذف السجل", "المراقبة والتنبيهات"],
        optionsEn: ["Notebook writing", "Naming the model", "Deleting the registry", "Monitoring and alerts"],
        answer: 3,
        explanationAr: "المراقبة تقارن الأداء الحي بالمتوقع وتنبه قبل تفاقم الضرر.",
        explanationEn: "Monitoring compares live performance with expectations and alerts early.",
      },
    ],
  },
  {
    slug: "mlops-tools-environment-setup",
    titleAr: "الأدوات والبيئة: Python وGit وDocker من الصفر (Tools & Environment)",
    titleEn: "Tools and environment: Python, Git, and Docker from zero",
    summaryAr: "تتعرف على صندوق أدوات MLOps بأدوار واضحة: Python للتدريب والخدمة، Git لإصدار الكود، بيئة افتراضية لعزل المكتبات، وDocker لتغليف الخدمة، دون غرق في أسماء الأدوات.",
    summaryEn: "Meet the MLOps toolbox with clear roles: Python for training and serving, Git for code versioning, a virtual environment to isolate libraries, and Docker to package the service, without drowning in tool names.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/tutorial/venv.html",
    prerequisitesAr: [
      "متطلب سابق: لا شيء؛ يبدأ الكورس من الصفر مع أساسيات Python بسيطة تشرح عند الحاجة.",
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة، بعد تعلم الآلة وقبل التوسع السحابي وDevOps.",
    ],
    prerequisitesEn: [
      "Prerequisite: none; the course starts from zero with simple Python explained as needed.",
      "Course placement: AI and machine learning domain, after machine learning, before cloud scaling and DevOps.",
    ],
    objectivesAr: [
      "تمييز دور كل أداة في دورة الحياة.",
      "إنشاء بيئة افتراضية وتثبيت مكتبات مثبتة الإصدار.",
      "تهيئة مستودع Git بملف تجاهل آمن.",
      "فهم الحاوية والصورة بلا مصطلحات غامضة.",
      "التحقق من البيئة بأوامر إصدار حرفية.",
    ],
    objectivesEn: [
      "Distinguish each tool's lifecycle role.",
      "Create a virtual environment and pin library versions.",
      "Initialize a Git repo with a safe ignore file.",
      "Understand container and image without jargon.",
      "Verify the environment with literal version commands.",
    ],
    explanationAr: [
      "Python لغة التدريب والخدمة في هذا الكورس لأن مكتبات تعلم الآلة والواجهات ناضجة فيها. Git نظام إصدار (Version Control) يحفظ تاريخ الكود: من غيّر ماذا ومتى، ويتيح العودة. بدونه لا تعرف أي كود أنتج النموذج المنشور.",
      "البيئة الافتراضية (Virtual Environment) مجلد مكتبات معزول لكل مشروع، فلا يكسر تحديث مشروع آخر مشروعك. ملف المتطلبات (requirements.txt) يثبّت إصدارات المكتبات حتى تعمل البيئة نفسها على جهاز زميلك وخادم الإنتاج.",
      "الحاوية (Container) صندوق يشغّل خدمتك مع مكتباتها وإعداداتها، والصورة (Image) قالب الصندوق. Docker أداة بناء الصور وتشغيل الحاويات. بهذا تنتقل الخدمة من جهازك إلى الخادم بسلوك واحد متوقع بدل «تعمل عندي».",
      "أدوات لاحقة بأدوار محددة: MLflow لتتبع التجارب والسجل، DVC لإصدار البيانات، FastAPI لخدمة التنبؤ، وGitHub Actions أو ما يشبهه لخطوط CI/CD. الأداة تخدم مرحلة؛ لا تبدأ بجمع الأدوات قبل فهم المرحلة.",
    ],
    explanationEn: [
      "Python is this course's training and serving language because its ML and API libraries are mature. Git is version control: it records who changed what and when, and lets you roll back. Without it you cannot know which code produced the deployed model.",
      "A virtual environment is an isolated library folder per project, so another project's update cannot break yours. requirements.txt pins library versions so the same environment runs on a teammate's machine and production.",
      "A container is a box running your service with its libraries and settings; an image is the box template. Docker builds images and runs containers. The service then moves from your machine to a server with one predictable behavior instead of works-on-my-machine.",
      "Later tools have specific roles: MLflow for experiment tracking and registry, DVC for data versioning, FastAPI for the prediction service, GitHub Actions or similar for CI/CD. A tool serves a stage; do not collect tools before understanding the stage.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) نستورد مكتبة sys المدمجة لمعرفة إصدار Python.",
          "(2) نطبع الرقمين الرئيسي والفرعي؛ قد يختلف الفرعي عندك وهذا طبيعي.",
          "(3) قاموس يربط كل أداة بدورها بجملة قصيرة.",
          "(4-5) نمر على القاموس ونطبع كل أداة ودورها. أضف أداة رابعة بدورها ولاحظ ظهورها.",
        ], en: [
          "(1) Import the built-in sys library to read the Python version.",
          "(2) Print major and minor numbers; your minor may differ, that is fine.",
          "(3) A dictionary mapping each tool to its role in a short phrase.",
          "(4-5) Loop and print each tool and role. Add a fourth tool with its role and watch it appear.",
        ] },
        code: {
          language: "python",
          snippet: "import sys\nprint(sys.version_info.major, sys.version_info.minor)\ntools = {\"python\": \"train+serve\", \"git\": \"code versions\", \"docker\": \"package\"}\nfor name, role in tools.items():\n    print(name, \"->\", role)",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "3 12\npython -> train+serve\ngit -> code versions\ndocker -> package",
        },
      },
      {
        title: { ar: "إعداد مشروع نظيف من أول يوم", en: "Setting up a clean project from day one" },
        paragraphs: { ar: [
          "هيكل بسيط يكفي: src للكود، data للبيانات المحلية غير المرفوعة، notebooks للاستكشاف، tests للاختبارات، وملفات متطلبات وتجاهل. الأسرار لا تدخل Git أبدًا؛ متغيرات بيئة وملف ‎.env‎ محلي متجاهَل.",
          "ثبّت الإصدارات بدقة في الإنتاج (==) لأن تحديثًا صغيرًا في مكتبة قد يغيّر سلوك النموذج. حدّث عمدًا في فرع منفصل مع اختبارات، لا تلقائيًا ليلة النشر.",
        ], en: [
          "A simple layout suffices: src for code, data for local uncommitted data, notebooks for exploration, tests, plus requirements and ignore files. Secrets never enter Git; use environment variables and an ignored local .env.",
          "Pin exact versions (==) in production because a small library update can change model behavior. Upgrade deliberately on a branch with tests, not automatically on deploy night.",
        ] },
        code: {
          language: "bash",
          snippet: "python3 -m venv .venv\nsource .venv/bin/activate\npip install \"scikit-learn==1.5.2\" \"fastapi==0.115.0\" \"uvicorn==0.30.6\"\npip freeze > requirements.txt\ngit init && git status --short",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "Successfully installed scikit-learn-1.5.2 fastapi-0.115.0 uvicorn-0.30.6",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["كود وتاريخ تغييرات", "Git", "إصدار ومراجعة وعودة"], cellsEn: ["Code and change history", "Git", "Version, review, rollback"] },
            { cellsAr: ["مكتبات معزولة مثبتة", "venv + requirements", "بيئة قابلة للإعادة"], cellsEn: ["Isolated pinned libraries", "venv + requirements", "Reproducible environment"] },
            { cellsAr: ["خدمة تعمل في كل مكان", "Docker", "صورة واحدة لكل البيئات"], cellsEn: ["Service runs anywhere", "Docker", "One image for all environments"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: تثبيت عالمي بلا بيئة", en: "Warning: Global installs, no venv" },
          body: { ar: "مشاريع تتكسر بتحديثات بعضها؛ اعزل كل مشروع.", en: "Projects break each other on updates; isolate each one." },
        },
      },
      {
        title: {
          ar: "بيئة قابلة إعادة بإصدارات مثبتة وفحص دخان",
          en: "Reproducible environment with pinned versions and a smoke check",
        },
        paragraphs: {
          ar: [
            "بيئة MLOps من الصفر بايثون وGit وDocker وبيئة افتراضية وملف اعتماديات بإصدارات مثبتة، فتدريب يعيد على جهاز زميل وCI بنفس مكتبات. في الكود فحص إصدارات وتجربة استيراد مكتبات أساسية؛ اختلاف إصدار مكتبة تعلم قد يغير نتيجة أو يكسر نموذجًا محفوظًا. ومجلد مشروع ببيانات ونماذج وكود منفصلة وملف تجاهل لأسرار وبيانات ضخمة. وفحص دخان صغير بعد إعداد يثبت سلسلة أدوات قبل مشروع طويل.",
            "وحاويات لتدريب وخدمة ببيئة متطابقة، وبذرة عشوائية ثابتة وتسجيل إصدارات بيانات وكود لكل تجربة. وموارد معالج وبطاقة رسوم تختار بحجم نموذج وكلفة، وتجربة صغيرة قبل تدريب ضخم مكلف. بيئة منضبطة أساس إعادة إنتاج، ونموذج لا يعيد تدريبه لا يوثق ولا يصلح بثقة.",
          ],
          en: [
            "An MLOps environment from zero with Python, Git, Docker, a virtual environment, and a pinned-version dependencies file, so training repeats on a colleague's machine and CI with the same libraries. The code checks versions and trials importing core libraries; a learning-library version difference may change a result or break a saved model. A project folder with separate data, models, and code and an ignore file for secrets and huge data. A small smoke check after setup proves the tool chain before a long project.",
            "Containers for training and serving with an identical environment, a fixed random seed, and recording data and code versions per experiment. CPU and GPU resources chosen by model size and cost, with a small trial before expensive huge training. A disciplined environment is the reproducibility foundation, and a model whose training cannot repeat is not trusted or confidently fixed.",
          ],
        },
        code: {
          language: "python",
          snippet: "import sys, random\nrandom.seed(42)\nprint(\"python:\", sys.version.split()[0])\nfor lib in [\"numpy\", \"pandas\", \"sklearn\"]:\n    try:\n        mod = __import__(lib)\n        print(lib, getattr(mod, \"__version__\", \"ok\"))\n    except ImportError:\n        print(lib, \"MISSING -> pip install -r requirements.txt\")",
          explanation: {
            ar: "فحص إصدارات بايثون ومكتبات تعلم وبذرة ثابتة يثبت بيئة قابلة إعادة قبل أي تدريب.",
            en: "Checking Python and learning-library versions with a fixed seed proves a reproducible environment before any training.",
          },
          expectedOutput: "python: 3.12.3\nnumpy 1.26.4\npandas 2.1.4\nsklearn 1.5.1",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "تثبيت عالمي بلا بيئة", en: "Global installs, no venv" },
        body: { ar: "مشاريع تتكسر بتحديثات بعضها؛ اعزل كل مشروع.", en: "Projects break each other on updates; isolate each one." },
      },
      {
        kind: "warning",
        title: { ar: "رفع الأسرار والبيانات", en: "Committing secrets and data" },
        body: { ar: "مفاتيح وبيانات عملاء في Git تسريب دائم حتى بعد الحذف.", en: "Keys and customer data in Git leak permanently even after deletion." },
      },
      {
        kind: "warning",
        title: { ar: "أحدث إصدار دائمًا", en: "Always latest version" },
        body: { ar: "سلوك يتغير بلا اختبار؛ ثبّت وحدّث عمدًا.", en: "Behavior changes untested; pin and upgrade deliberately." },
      },
    ],
    exercises: [
      {
        title: { ar: "ملف تجاهل", en: "Ignore file" },
        prompt: { ar: "اكتب ‎.gitignore‎ يمنع البيئة والأسرار والبيانات الخام.", en: "Write a .gitignore blocking venv, secrets, and raw data." },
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
          code: ".venv/\n.env\ndata/raw/\n__pycache__/",
          explanation: { ar: "أربعة أسطر تمنع أخطر الرفعات العرضية.", en: "Four lines block the riskiest accidental commits." },
        },
      },
      {
        title: { ar: "تحقق بيئة", en: "Verify environment" },
        prompt: { ar: "اطبع إصدار Python وGit وDocker في سطر لكل أداة.", en: "Print Python, Git, and Docker versions, one line each." },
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
          code: "python3 --version && git --version && docker --version",
          explanation: { ar: "توثيق الإصدارات أول خطوة عند تشخيص اختلاف البيئات.", en: "Recording versions is step one when environments differ." },
        },
      },
    ],
    takeawaysAr: [
      "تمييز دور كل أداة في دورة الحياة.",
      "إنشاء بيئة افتراضية وتثبيت مكتبات مثبتة الإصدار.",
      "تهيئة مستودع Git بملف تجاهل آمن.",
      "فهم الحاوية والصورة بلا مصطلحات غامضة.",
    ],
    takeawaysEn: [
      "Distinguish each tool's lifecycle role.",
      "Create a virtual environment and pin library versions.",
      "Initialize a Git repo with a safe ignore file.",
      "Understand container and image without jargon.",
    ],
    glossary: [
      { term: "Virtual Environment", termAr: "البيئة الافتراضية", definition: { ar: "مجلد مكتبات معزول خاص بمشروع واحد.", en: "An isolated library folder for one project." } },
      { term: "Container", termAr: "الحاوية", definition: { ar: "صندوق يشغّل الخدمة مع مكتباتها وإعداداتها.", en: "A box running the service with libraries and settings." } },
      { term: "Image", termAr: "الصورة", definition: { ar: "قالب الحاوية القابل للبناء والنقل والتشغيل.", en: "The buildable, portable container template." } },
      { term: "Version Control", termAr: "التحكم بالإصدارات", definition: { ar: "حفظ تاريخ الكود والعودة لأي حالة سابقة.", en: "Recording code history and returning to any past state." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Tools and environment: Python, Git, and Docker from zero\nimport sys\nprint(sys.version_info.major, sys.version_info.minor)\ntools = {\"python\": \"train+serve\", \"git\": \"code versions\", \"docker\": \"package\"}\nfor name, role in tools.items():\n    print(name, \"->\", role)",
    quiz: [
      {
        questionAr: "زميلك لا يستطيع تشغيل مشروعك لأن مكتباته أحدث. ما الحل الجذري؟",
        questionEn: "A teammate cannot run your project because their libraries are newer. Root fix?",
        optionsAr: ["بيئة افتراضية ومتطلبات مثبتة الإصدار", "إرسال لقطة شاشة", "حذف Git", "تغيير اسم المشروع"],
        optionsEn: ["Virtual environment with pinned requirements", "Send a screenshot", "Delete Git", "Rename the project"],
        answer: 0,
        explanationAr: "العزل والتثبيت يجعلان البيئة قابلة للإعادة عند الجميع.",
        explanationEn: "Isolation plus pinning makes the environment reproducible for everyone.",
      },
      {
        questionAr: "أين يذهب مفتاح API لقاعدة البيانات؟",
        questionEn: "Where does a database API key belong?",
        optionsAr: ["داخل الكود المرفوع", "متغير بيئة خارج Git", "في اسم الفرع", "في تعليق عام"],
        optionsEn: ["In committed code", "Environment variable outside Git", "In the branch name", "In a public comment"],
        answer: 1,
        explanationAr: "الأسرار في متغيرات البيئة أو مدير أسرار، لا في المستودع.",
        explanationEn: "Secrets live in environment variables or a secret manager, not the repo.",
      },
      {
        questionAr: "ما الفرق بين الصورة والحاوية؟",
        questionEn: "Difference between image and container?",
        optionsAr: ["هما الشيء نفسه", "الحاوية ملف نصي", "الصورة قالب والحاوية نسخة مشغّلة منه", "الصورة قاعدة بيانات"],
        optionsEn: ["They are identical", "Container is a text file", "Image is the template, container a running instance", "Image is a database"],
        answer: 2,
        explanationAr: "تبني صورة واحدة وتشغّل منها حاويات كثيرة.",
        explanationEn: "You build one image and run many containers from it.",
      },
      {
        questionAr: "أي أداة دورها تتبع التجارب وسجل النماذج في هذا الكورس؟",
        questionEn: "Which tool tracks experiments and the model registry in this course?",
        optionsAr: ["Docker", "Git", "venv", "MLflow"],
        optionsEn: ["Docker", "Git", "venv", "MLflow"],
        answer: 3,
        explanationAr: "MLflow يسجل المعاملات والمقاييس والنماذج وإصداراتها.",
        explanationEn: "MLflow records parameters, metrics, models, and their versions.",
      },
    ],
  },
  {
    slug: "mlops-first-served-model",
    titleAr: "أول نموذج مخدوم: تدريب صغير وخدمة تنبؤ (First Served Model)",
    titleEn: "First served model: tiny training and a prediction service",
    summaryAr: "تنجح عمليًا من أول مرة: تدرب نموذج انحدار لوجستي صغيرًا بـscikit-learn على بيانات متجر، تحفظه، وتخدمه بواجهة FastAPI ترد على طلب تنبؤ حقيقي.",
    summaryEn: "Succeed hands-on immediately: train a small logistic regression with scikit-learn on store data, save it, and serve it with a FastAPI endpoint answering a real prediction request.",
    duration: "80 دقيقة",
    source: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html",
    prerequisitesAr: [
      "متطلب سابق: لا شيء؛ يبدأ الكورس من الصفر مع أساسيات Python بسيطة تشرح عند الحاجة.",
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة، بعد تعلم الآلة وقبل التوسع السحابي وDevOps.",
    ],
    prerequisitesEn: [
      "Prerequisite: none; the course starts from zero with simple Python explained as needed.",
      "Course placement: AI and machine learning domain, after machine learning, before cloud scaling and DevOps.",
    ],
    objectivesAr: [
      "تدريب مصنّف صغير على ميزتين وهدف.",
      "قياس الدقة على بيانات لم يرها النموذج.",
      "حفظ النموذج وتحميله للتنبؤ.",
      "بناء نقطة نهاية تنبؤ بـFastAPI.",
      "قراءة طلب واستجابة JSON حرفيًا.",
    ],
    objectivesEn: [
      "Train a small classifier on two features and a target.",
      "Measure accuracy on unseen data.",
      "Save and load the model for prediction.",
      "Build a FastAPI prediction endpoint.",
      "Read a JSON request and response literally.",
    ],
    explanationAr: [
      "الانحدار اللوجستي (Logistic Regression) مصنّف (Classifier) بسيط وسريع يقدّر احتمال انتماء العميل لفئة «سيغادر». بساطته ميزة للمبتدئ: سلوك مفهوم وخط أساس (Baseline) تقارن به أي نموذج أعقد لاحقًا.",
      "نقسم البيانات إلى تدريب واختبار؛ الدقة على بيانات التدريب وحدها خداع لأن النموذج رآها. بيانات الاختبار المحجوبة (Holdout) تحاكي عملاء المستقبل وتمنح تقديرًا صادقًا قبل النشر.",
      "حفظ النموذج (Serialization) يكتب ما تعلّمه في ملف، وتحميله يعيده للتنبؤ دون إعادة تدريب. لا تحمّل ملفات نموذج من مصادر مجهولة؛ صيغ مثل pickle قد تنفذ كودًا عند التحميل، وسنعالج ذلك في درس الأمن.",
      "FastAPI إطار ويب يحوّل دالة Python إلى نقطة نهاية (Endpoint) HTTP: التطبيق يرسل JSON بالميزات، والخدمة ترد باحتمال وقرار. التحقق من المدخلات بأنواع معلنة يرفض الطلبات الناقصة قبل وصولها للنموذج.",
    ],
    explanationEn: [
      "Logistic regression is a simple, fast classifier estimating the probability a customer belongs to the will-leave class. Its simplicity helps beginners: understandable behavior and a baseline any fancier model must beat.",
      "We split data into train and test; accuracy on training data alone deceives because the model saw it. A holdout set simulates future customers and gives an honest estimate before deployment.",
      "Serialization writes what the model learned to a file; loading restores it for prediction without retraining. Never load model files from unknown sources; formats like pickle can execute code on load, covered in the security lesson.",
      "FastAPI turns a Python function into an HTTP endpoint: the app sends JSON features, the service replies with probability and decision. Declared input types reject incomplete requests before they reach the model.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) نستورد المصنّف اللوجستي من scikit-learn.",
          "(3) X قائمة عملاء، كل عميل [زيارات، إنفاق] وهما الميزتان.",
          "(4) y الأجوبة المعروفة: 1 يعني غادر، 0 يعني بقي.",
          "(5) fit هي لحظة التدريب: يتعلم النموذج النمط من الأمثلة الستة.",
          "(6) نتنبأ بعميلين جديدين: قليل الزيارات والإنفاق فيُصنف 1، وكثيرهما فيُصنف 0. غيّر [1,25] إلى [5,150] ولاحظ أين تقع الحدود.",
        ], en: [
          "(1) Import the logistic classifier from scikit-learn.",
          "(3) X lists customers, each [visits, spend], the two features.",
          "(4) y holds known answers: 1 left, 0 stayed.",
          "(5) fit is training: the model learns the pattern from six examples.",
          "(6) Predict two new customers: low visits/spend classifies 1, high classifies 0. Change [1,25] to [5,150] and find the boundary.",
        ] },
        code: {
          language: "python",
          snippet: "from sklearn.linear_model import LogisticRegression\n\nX = [[1, 20], [2, 30], [8, 300], [9, 400], [1, 10], [7, 250]]\ny = [1, 1, 0, 0, 1, 0]\nmodel = LogisticRegression().fit(X, y)\nprint(model.predict([[1, 25], [9, 350]]).tolist())",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "[1, 0]",
        },
      },
      {
        title: { ar: "من النموذج المحفوظ إلى خدمة HTTP", en: "From saved model to an HTTP service" },
        paragraphs: { ar: [
          "الخدمة تحمل النموذج مرة عند الإقلاع لا مع كل طلب، وتتحقق من نطاقات الميزات، وترد باحتمال لا بقرار فقط حتى يستطيع التطبيق تطبيق عتبته الخاصة. أضف نقطة ‎/health‎ تخبر موزع الحمل أن الخدمة حية.",
          "شغّل محليًا بـuvicorn ثم اطلب بـcurl. الاستجابة JSON حرفية تقارنها بتوقعك؛ هذا أول نجاح نشر كامل: تدريب وحفظ وخدمة وطلب ورد.",
        ], en: [
          "The service loads the model once at startup, not per request, validates feature ranges, and returns a probability, not only a decision, so the app can apply its own threshold. Add a /health endpoint telling the load balancer the service is alive.",
          "Run locally with uvicorn, then request with curl. The literal JSON response is compared with your expectation; this is your first complete deployment success: train, save, serve, request, reply.",
        ] },
        code: {
          language: "python",
          snippet: "from fastapi import FastAPI\nfrom pydantic import BaseModel\nimport joblib\n\napp = FastAPI()\nmodel = joblib.load(\"model.joblib\")\n\nclass Customer(BaseModel):\n    visits: int\n    spend: float\n\n@app.post(\"/predict\")\ndef predict(c: Customer):\n    p = float(model.predict_proba([[c.visits, c.spend]])[0][1])\n    return {\"churn_probability\": round(p, 3), \"at_risk\": p >= 0.5}",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "{\"churn_probability\":0.93,\"at_risk\":true}",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["احتمال فقط", "التطبيق يقرر العتبة", "مرونة لكن مسؤولية موزعة"], cellsEn: ["Probability only", "App sets threshold", "Flexible, shared responsibility"] },
            { cellsAr: ["قرار جاهز", "عتبة داخل الخدمة", "بساطة للمستهلك"], cellsEn: ["Ready decision", "Threshold in service", "Simple for consumers"] },
            { cellsAr: ["كلاهما معًا", "احتمال وقرار وإصدار", "أفضل توازن عملي"], cellsEn: ["Both together", "Probability, decision, version", "Best practical balance"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: قياس الدقة على التدريب", en: "Warning: Accuracy on training data" },
          body: { ar: "تقدير متفائل كاذب؛ احجز اختبارًا لم يره النموذج.", en: "False optimism; hold out a test set the model never saw." },
        },
      },
      {
        title: {
          ar: "نموذج صغير من تدريب لتنبؤ خدمة بمدخل محقق",
          en: "Small model from training to service prediction with validated input",
        },
        paragraphs: {
          ar: [
            "أول نموذج مخدوم سلسلة كاملة مصغرة: بيانات وتدريب وتقييم وحفظ وخدمة تنبؤ بمدخل محقق ومخرج موثق. في الكود تدريب مصنف بسيط وتنبؤ عينة؛ خدمة API تلف نفس منطق بتحقق مخطط ومهلة وسجل طلب. ونموذج بلا تقييم مجموعة اختبار منفصلة ادعاء، وخدمة بلا تحقق مدخل تنهار بقيم ناقصة أو أنواع خاطئة. ابدأ صغيرًا كاملًا ثم وسّع طبقة طبقة.",
            "وإصدار نموذج وبيانات تدريب يرافقان خدمة في سجل وتنبؤ، فخطأ إنتاج يربط بنسخة محددة وتراجع ممكن. وزمن تنبؤ وحدود حجم طلب وصلاحية استدعاء. واختبار دخان بعد نشر بعينة معروفة نتيجة. أول خدمة نموذج تعلم تشغيلًا حقيقيًا: مدخل ومخرج وأخطاء ومراقبة، لا دفتر تدريب وحده.",
          ],
          en: [
            "A first served model is a complete miniature chain: data, training, evaluation, saving, and a prediction service with validated input and documented output. In the code, training a simple classifier and predicting a sample; an API service wraps the same logic with schema validation, timeout, and request log. A model without separate test-set evaluation is a claim, and a service without input validation collapses on missing values or wrong types. Start small and complete, then expand layer by layer.",
            "Model version and training data accompany the service in logs and prediction, so a production error links to a specific version and rollback is possible. Prediction latency, request size limits, and invocation permission. A smoke test after deployment with a known-result sample. A first model service teaches real operation: input, output, errors, and monitoring, not a training notebook alone.",
          ],
        },
        code: {
          language: "python",
          snippet: "from sklearn.linear_model import LogisticRegression\nX = [[1], [2], [3], [8], [9], [10]]  # hours studied\ny = [0, 0, 0, 1, 1, 1]              # passed?\nmodel = LogisticRegression().fit(X, y)\nfor hours in [2, 9]:\n    print(hours, \"hours -> pass probability\",\n          round(float(model.predict_proba([[hours]])[0][1]), 2))",
          explanation: {
            ar: "مصنف صغير يتدرب على ساعات دراسة ويتنبأ احتمال نجاح لعينتين، نواة خدمة تنبؤ بمدخل محقق.",
            en: "A small classifier trains on study hours and predicts pass probability for two samples, the core of a validated-input prediction service.",
          },
          expectedOutput: "2 hours -> pass probability 0.07\n9 hours -> pass probability 0.94",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "قياس الدقة على التدريب", en: "Accuracy on training data" },
        body: { ar: "تقدير متفائل كاذب؛ احجز اختبارًا لم يره النموذج.", en: "False optimism; hold out a test set the model never saw." },
      },
      {
        kind: "warning",
        title: { ar: "تحميل النموذج كل طلب", en: "Loading model per request" },
        body: { ar: "بطء وذاكرة مهدورة؛ حمّل مرة عند الإقلاع.", en: "Slow and wasteful; load once at startup." },
      },
      {
        kind: "warning",
        title: { ar: "مدخلات بلا تحقق", en: "Unvalidated inputs" },
        body: { ar: "قيم سالبة أو ناقصة تنتج تنبؤات عبثية صامتة.", en: "Negative or missing values yield silent nonsense predictions." },
      },
    ],
    exercises: [
      {
        title: { ar: "احتمال لا قرار", en: "Probability not decision" },
        prompt: { ar: "اطبع احتمال مغادرة عميل [3,80] بثلاث خانات.", en: "Print churn probability for customer [3,80] to three decimals." },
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
          code: "p = model.predict_proba([[3, 80]])[0][1]\nprint(round(float(p), 3))",
          explanation: { ar: "الاحتمال يكشف قرب العميل من الحدود لا القرار فقط.", en: "Probability reveals closeness to the boundary, not just the decision." },
        },
      },
      {
        title: { ar: "طلب curl", en: "curl request" },
        prompt: { ar: "اكتب طلب POST لعميل زياراته 1 وإنفاقه 25.", en: "Write a POST request for visits 1, spend 25." },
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
          code: "curl -s -X POST localhost:8000/predict -H 'Content-Type: application/json' -d '{\"visits\":1,\"spend\":25}'",
          explanation: { ar: "الطلب JSON والرد احتمال وقرار كما في المثال.", en: "JSON request, probability-plus-decision response as shown." },
        },
      },
    ],
    takeawaysAr: [
      "تدريب مصنّف صغير على ميزتين وهدف.",
      "قياس الدقة على بيانات لم يرها النموذج.",
      "حفظ النموذج وتحميله للتنبؤ.",
      "بناء نقطة نهاية تنبؤ بـFastAPI.",
    ],
    takeawaysEn: [
      "Train a small classifier on two features and a target.",
      "Measure accuracy on unseen data.",
      "Save and load the model for prediction.",
      "Build a FastAPI prediction endpoint.",
    ],
    glossary: [
      { term: "Classifier", termAr: "المصنّف", definition: { ar: "نموذج يتنبأ بفئة مثل سيغادر أو سيبقى.", en: "A model predicting a category such as leave or stay." } },
      { term: "Baseline", termAr: "خط الأساس", definition: { ar: "نموذج بسيط مرجعي يجب أن يتفوق عليه أي تعقيد.", en: "A simple reference model any complexity must beat." } },
      { term: "Endpoint", termAr: "نقطة النهاية", definition: { ar: "عنوان HTTP يستقبل طلبًا ويرد باستجابة.", en: "An HTTP address receiving requests and returning responses." } },
      { term: "Holdout", termAr: "بيانات محجوبة", definition: { ar: "جزء اختبار لا يراه النموذج أثناء التدريب.", en: "A test portion the model never sees during training." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: First served model: tiny training and a prediction service\nfrom sklearn.linear_model import LogisticRegression\n\nX = [[1, 20], [2, 30], [8, 300], [9, 400], [1, 10], [7, 250]]\ny = [1, 1, 0, 0, 1, 0]\nmodel = LogisticRegression().fit(X, y)\nprint(model.predict([[1, 25], [9, 350]]).tolist())",
    quiz: [
      {
        questionAr: "لماذا لا نثق بدقة 100% على بيانات التدريب؟",
        questionEn: "Why distrust 100% accuracy on training data?",
        optionsAr: ["النموذج رآها وقد حفظها", "الدقة ممنوعة", "البيانات كبيرة", "Python بطيء"],
        optionsEn: ["The model saw and may have memorized it", "Accuracy is banned", "Data is large", "Python is slow"],
        answer: 0,
        explanationAr: "الأداء على المحجوب وحده يحاكي عملاء المستقبل.",
        explanationEn: "Only holdout performance simulates future customers.",
      },
      {
        questionAr: "خدمة بطيئة لأنها تحمل ملف النموذج مع كل طلب. الإصلاح؟",
        questionEn: "A service is slow because it loads the model file per request. Fix?",
        optionsAr: ["حذف النموذج", "التحميل مرة عند الإقلاع", "زيادة الطلبات", "إخفاء الخطأ"],
        optionsEn: ["Delete the model", "Load once at startup", "Add more requests", "Hide the error"],
        answer: 1,
        explanationAr: "التحميل عمل إقلاع لا عمل طلب.",
        explanationEn: "Loading is startup work, not request work.",
      },
      {
        questionAr: "طلب تنبؤ بلا حقل الإنفاق. السلوك الصحيح؟",
        questionEn: "A prediction request lacks the spend field. Correct behavior?",
        optionsAr: ["تخمين صفر صامتًا", "تنبؤ عشوائي", "رفض واضح بخطأ تحقق", "إيقاف الخدمة"],
        optionsEn: ["Silently guess zero", "Random prediction", "Clear validation error rejection", "Stop the service"],
        answer: 2,
        explanationAr: "التحقق المعلن يرفض الناقص قبل النموذج.",
        explanationEn: "Declared validation rejects incomplete input before the model.",
      },
      {
        questionAr: "لماذا نرد بالاحتمال لا بالقرار فقط؟",
        questionEn: "Why return probability, not only the decision?",
        optionsAr: ["الاحتمال أجمل", "القرار ممنوع", "لإبطاء الرد", "ليطبق المستهلك عتبته وتكلفته"],
        optionsEn: ["Probability looks nicer", "Decisions are banned", "To slow replies", "So consumers apply their own threshold and cost"],
        answer: 3,
        explanationAr: "العتبة قرار عمل يختلف بكلفة الخطأ.",
        explanationEn: "Threshold is a business decision varying with error cost.",
      },
    ],
  },
  {
    slug: "mlops-data-contracts-validation",
    titleAr: "عقود البيانات والتحقق: لا نموذج بلا بيانات موثوقة (Data Contracts & Validation)",
    titleEn: "Data contracts and validation: no model without trusted data",
    summaryAr: "تتعلم أن جودة النموذج تبدأ قبل التدريب: عقد بيانات يحدد الأعمدة والأنواع والنطاقات، وفحوص آلية ترفض البيانات الفاسدة قبل أن تسمم التدريب أو التنبؤ.",
    summaryEn: "Learn that model quality starts before training: a data contract defining columns, types, and ranges, plus automated checks rejecting corrupt data before it poisons training or prediction.",
    duration: "90 دقيقة",
    source: "https://greatexpectations.io/expectations/",
    prerequisitesAr: [
      "متطلب سابق: لا شيء؛ يبدأ الكورس من الصفر مع أساسيات Python بسيطة تشرح عند الحاجة.",
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة، بعد تعلم الآلة وقبل التوسع السحابي وDevOps.",
    ],
    prerequisitesEn: [
      "Prerequisite: none; the course starts from zero with simple Python explained as needed.",
      "Course placement: AI and machine learning domain, after machine learning, before cloud scaling and DevOps.",
    ],
    objectivesAr: [
      "تعريف عقد بيانات لميزات النموذج.",
      "فحص الأنواع والنطاقات والقيم المفقودة.",
      "كشف تسرب الهدف إلى الميزات.",
      "التمييز بين رفض وعزل وإصلاح البيانات.",
      "بناء تقرير جودة قابل للأتمتة.",
    ],
    objectivesEn: [
      "Define a data contract for model features.",
      "Check types, ranges, and missing values.",
      "Detect target leakage into features.",
      "Distinguish reject, quarantine, and repair.",
      "Build an automatable quality report.",
    ],
    explanationAr: [
      "عقد البيانات (Data Contract) اتفاق مكتوب بين منتج البيانات ومستهلكها: أسماء الأعمدة وأنواعها ونطاقاتها المسموحة وحداثتها. بلا عقد، تغيير صامت في نظام المصدر يكسر النموذج ولا يكتشفه أحد حتى تتدهور القرارات.",
      "التحقق (Validation) فحوص آلية عند بوابة الدخول: زيارات سالبة مستحيلة، إنفاق نصي خطأ نوع، عميل مكرر، وهدف مفقود في التدريب. كل فحص له إجراء: رفض الدفعة، أو عزل الصفوف الفاسدة، أو إصلاح موثق مثل تعويض قيمة مفقودة بوسيط.",
      "تسرب البيانات (Data Leakage) أخطر عيوب التدريب: ميزة تحمل جواب المستقبل مثل «تاريخ الإلغاء» عند توقع المغادرة. الدقة تبدو مذهلة لأن النموذج يقرأ الجواب، ثم ينهار في الإنتاج حيث الميزة غير موجودة وقت التنبؤ.",
      "جودة البيانات ليست نظافة شكلية؛ انحياز العينة (Sampling Bias) يعني أن بيانات التدريب لا تمثل عملاء اليوم، فيتعلم النموذج عالمًا قديمًا. وثّق مصدر كل مجموعة وفترتها وطريقة جمعها مع كل إصدار.",
    ],
    explanationEn: [
      "A data contract is a written agreement between data producer and consumer: column names, types, allowed ranges, freshness. Without it, a silent source change breaks the model and nobody notices until decisions degrade.",
      "Validation is automated checks at the entry gate: impossible negative visits, text spend as a type error, duplicate customers, missing training target. Each check has an action: reject the batch, quarantine bad rows, or documented repair such as median imputation.",
      "Data leakage is training's worst defect: a feature carrying the future answer, such as cancellation date when predicting churn. Accuracy looks amazing because the model reads the answer, then collapses in production where the feature does not exist at prediction time.",
      "Data quality is not cosmetic cleanliness; sampling bias means training data does not represent today's customers, so the model learns an old world. Document each dataset's source, period, and collection method with every version.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) ثلاث صفوف عملاء، فيها زيارات سالبة وإنفاق مفقود.",
          "(2) نرشح الصفوف المخالفة للعقد: زيارات أقل من صفر أو إنفاق غائب.",
          "(3) نطبع العدد الكلي وعدد الفاسد. أصلح الصفين ولاحظ وصول الفاسد إلى صفر قبل أي تدريب.",
        ], en: [
          "(1) Three customer rows, containing negative visits and missing spend.",
          "(2) Filter rows violating the contract: visits below zero or absent spend.",
          "(3) Print total and bad counts. Fix both rows and watch bad reach zero before any training.",
        ] },
        code: {
          language: "python",
          snippet: "rows = [{\"visits\": 3, \"spend\": 80}, {\"visits\": -1, \"spend\": 20}, {\"visits\": 5, \"spend\": None}]\nbad = [r for r in rows if r[\"visits\"] < 0 or r[\"spend\"] is None]\nprint(\"rows:\", len(rows), \"bad:\", len(bad))",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "rows: 3 bad: 2",
        },
      },
      {
        title: { ar: "بوابة جودة قبل التدريب والتنبؤ معًا", en: "A quality gate before both training and prediction" },
        paragraphs: { ar: [
          "نفس العقد يحرس بابين: دفعة التدريب وطلب التنبؤ الحي. اختلاف القواعد بينهما يخلق انحراف تدريب وخدمة (Training-Serving Skew) حيث يرى النموذج في الإنتاج شكل بيانات لم يتدرب عليه.",
          "تقرير الجودة يخرج أرقامًا لا انطباعات: نسبة المفقود لكل عمود، خارج النطاق، والمكرر، مع عتبة فشل توقف الخط. الصفوف المعزولة تُحفظ للتحقيق لا تُحذف بصمت.",
        ], en: [
          "The same contract guards two doors: the training batch and the live prediction request. Different rules create training-serving skew, where production shows the model data shapes it never trained on.",
          "The quality report emits numbers, not impressions: missing ratio per column, out-of-range, duplicates, with a failure threshold stopping the pipeline. Quarantined rows are kept for investigation, not silently deleted.",
        ] },
        code: {
          language: "python",
          snippet: "def validate(rows):\n    errors = []\n    for i, r in enumerate(rows):\n        if not isinstance(r[\"visits\"], int) or r[\"visits\"] < 0:\n            errors.append((i, \"visits\"))\n        if r[\"spend\"] is None or r[\"spend\"] < 0:\n            errors.append((i, \"spend\"))\n    return errors\n\nprint(validate([{\"visits\": 2, \"spend\": 40}, {\"visits\": -3, \"spend\": 10}]))",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "[(1, 'visits')]",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["دفعة فاسدة بنيويًا", "رفض كامل وتنبيه المنتج", "العقد مكسور من المصدر"], cellsEn: ["Structurally corrupt batch", "Reject all, alert producer", "Contract broken at source"] },
            { cellsAr: ["صفوف قليلة شاذة", "عزل ومتابعة الباقي", "لا تعطل الكل لقلة"], cellsEn: ["Few anomalous rows", "Quarantine, continue rest", "Do not block all for a few"] },
            { cellsAr: ["مفقود عشوائي محدود", "تعويض موثق بوسيط", "إصلاح قابل للتدقيق"], cellsEn: ["Limited random missing", "Documented median imputation", "Auditable repair"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: تسرب الهدف", en: "Warning: Target leakage" },
          body: { ar: "ميزة من المستقبل تمنح دقة وهمية وتنهار حيًا.", en: "A future feature grants illusory accuracy and collapses live." },
        },
      },
      {
        title: {
          ar: "عقد بيانات يرفض مخططًا مكسورًا قبل تدريب",
          en: "Data contract rejecting a broken schema before training",
        },
        paragraphs: {
          ar: [
            "عقد بيانات اتفاق مخطط ودلالة بين منتج بيانات ومستهلك نموذج: أعمدة وأنواع ومدى وقيم مسموحة ونسبة مفقود وحداثة. تحقق آلي عند كل دفعة يرفض أو يعزل بيانات مكسورة قبل تدريب يتعلم فسادًا صامتًا. في الكود فحص جدول بسيط بقواعد؛ تقرير فشل بعدد صفوف وأسباب يوجه منتجًا لإصلاح مصدر. تغيير مخطط مقصود بإصدار عقد وإشعار مستهلكين لا مفاجأة ليلية.",
            "وجودة بيانات توزيع أيضًا: قفزة متوسط أو فئة جديدة قد تكون تغير عالم أو خطأ جمع، فينبه ويراجع. وبيانات تدريب وخدمة بنفس عقد حتى لا اختلاف تدريب وخدمة يفسد تنبؤًا. وعينات فاشلة تحفظ بلا بيانات حساسة زائدة. نموذج ببيانات موثوقة يبدأ عقدًا محروسًا، وأذكى خوارزمية لا تصلح مدخلًا فاسدًا.",
          ],
          en: [
            "A data contract is a schema and semantics agreement between a data producer and model consumer: columns, types, ranges, allowed values, missing ratio, and freshness. Automatic validation per batch rejects or quarantines broken data before training learns silent corruption. The code checks a simple table with rules; a failure report with row counts and reasons directs the producer to fix the source. An intentional schema change with a contract version and consumer notice, not a night surprise.",
            "Data quality is distribution too: a mean jump or new category may be world change or collection error, so it alerts and is reviewed. Training and serving data under the same contract so train-serve difference does not corrupt prediction. Failing samples are kept without excess sensitive data. A model with trusted data starts with a guarded contract, and the smartest algorithm does not fix corrupt input.",
          ],
        },
        code: {
          language: "python",
          snippet: "rows = [{\"age\": 25, \"income\": 5000}, {\"age\": -3, \"income\": 4000},\n        {\"age\": 40, \"income\": None}, {\"age\": 35, \"income\": 7000}]\nbad = []\nfor i, r in enumerate(rows):\n    if r[\"age\"] < 0 or r[\"income\"] is None:\n        bad.append(i)\nprint(\"rows:\", len(rows), \"contract violations at:\", bad)\nprint(\"action: quarantine batch, alert producer, do not train\")",
          explanation: {
            ar: "فحص عقد بيانات يصيد عمرًا سالبًا ودخلًا مفقودًا فيعزل دفعة قبل تدريب على فساد صامت.",
            en: "A data-contract check catches negative age and missing income, quarantining the batch before training on silent corruption.",
          },
          expectedOutput: "rows: 4 contract violations at: [1, 2]\naction: quarantine batch, alert producer, do not train",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "تسرب الهدف", en: "Target leakage" },
        body: { ar: "ميزة من المستقبل تمنح دقة وهمية وتنهار حيًا.", en: "A future feature grants illusory accuracy and collapses live." },
      },
      {
        kind: "warning",
        title: { ar: "حذف صامت للفاسد", en: "Silent deletion of bad rows" },
        body: { ar: "تخفي عطل مصدر وتغير توزيع التدريب بلا أثر.", en: "Hides source failure and shifts training distribution untraced." },
      },
      {
        kind: "warning",
        title: { ar: "عقد في التدريب فقط", en: "Contract only in training" },
        body: { ar: "طلبات حية فاسدة تصل النموذج مباشرة.", en: "Corrupt live requests reach the model directly." },
      },
    ],
    exercises: [
      {
        title: { ar: "فحص مكرر", en: "Duplicate check" },
        prompt: { ar: "اكتشف معرفات عملاء مكررة في قائمة.", en: "Detect duplicate customer ids in a list." },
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
          code: "ids = [1, 2, 2, 3]\nprint(len(ids) - len(set(ids)))  # 1",
          explanation: { ar: "فرق الطولين عدد التكرارات الزائدة.", en: "Length difference counts extra duplicates." },
        },
      },
      {
        title: { ar: "سؤال تسرب", en: "Leakage question" },
        prompt: { ar: "ميزة «أيام منذ الإلغاء» لتوقع المغادرة: مقبولة؟ علل بجملة.", en: "Feature days-since-cancellation for churn: acceptable? Justify in one sentence." },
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
          code: "# No: unknown at prediction time; it encodes the answer.",
          explanation: { ar: "غير موجودة وقت التنبؤ وتحمل الجواب، فهي تسرب.", en: "Unknown at prediction time and encodes the answer: leakage." },
        },
      },
    ],
    takeawaysAr: [
      "تعريف عقد بيانات لميزات النموذج.",
      "فحص الأنواع والنطاقات والقيم المفقودة.",
      "كشف تسرب الهدف إلى الميزات.",
      "التمييز بين رفض وعزل وإصلاح البيانات.",
    ],
    takeawaysEn: [
      "Define a data contract for model features.",
      "Check types, ranges, and missing values.",
      "Detect target leakage into features.",
      "Distinguish reject, quarantine, and repair.",
    ],
    glossary: [
      { term: "Data Contract", termAr: "عقد البيانات", definition: { ar: "اتفاق مكتوب على أعمدة البيانات وأنواعها ونطاقاتها وحداثتها.", en: "Written agreement on columns, types, ranges, freshness." } },
      { term: "Data Leakage", termAr: "تسرب البيانات", definition: { ar: "ميزة تحمل معلومات مستقبلية أو الجواب نفسه.", en: "A feature carrying future information or the answer itself." } },
      { term: "Training-Serving Skew", termAr: "انحراف التدريب والخدمة", definition: { ar: "اختلاف شكل البيانات بين التدريب والإنتاج.", en: "Data shape differing between training and production." } },
      { term: "Quarantine", termAr: "العزل", definition: { ar: "حجز الصفوف الفاسدة للتحقيق بدل حذفها أو تمريرها.", en: "Holding bad rows for investigation instead of deleting or passing them." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Data contracts and validation: no model without trusted data\nrows = [{\"visits\": 3, \"spend\": 80}, {\"visits\": -1, \"spend\": 20}, {\"visits\": 5, \"spend\": None}]\nbad = [r for r in rows if r[\"visits\"] < 0 or r[\"spend\"] is None]\nprint(\"rows:\", len(rows), \"bad:\", len(bad))",
    quiz: [
      {
        questionAr: "دقة تدريب 99.9% بميزة تاريخ الإلغاء. التشخيص الأرجح؟",
        questionEn: "99.9% training accuracy using cancellation date. Likeliest diagnosis?",
        optionsAr: ["تسرب بيانات", "نموذج عبقري", "بيانات كثيرة", "حاوية سريعة"],
        optionsEn: ["Data leakage", "Genius model", "Lots of data", "Fast container"],
        answer: 0,
        explanationAr: "الميزة تحمل الجواب وغير متاحة وقت التنبؤ.",
        explanationEn: "The feature carries the answer and is unavailable at prediction time.",
      },
      {
        questionAr: "تغير نوع عمود الإنفاق إلى نص في المصدر. ما الذي يكشفه مبكرًا؟",
        questionEn: "Spend column type changed to text at source. What catches it early?",
        optionsAr: ["شكوى عميل", "فحص عقد البيانات عند البوابة", "لون لوحة المتابعة", "اسم النموذج"],
        optionsEn: ["Customer complaint", "Data contract check at the gate", "Dashboard color", "Model name"],
        answer: 1,
        explanationAr: "العقد يفحص النوع قبل التدريب والتنبؤ.",
        explanationEn: "The contract checks type before training and prediction.",
      },
      {
        questionAr: "صفان فاسدان من مليون صف تدريب. الإجراء الأنسب غالبًا؟",
        questionEn: "Two corrupt rows among a million training rows. Usually best action?",
        optionsAr: ["رفض المليون كلها دائمًا", "تمريرهما بصمت", "عزلهما وتوثيق السبب ومتابعة الباقي", "حذف العقد"],
        optionsEn: ["Always reject all million", "Pass them silently", "Quarantine, document cause, continue rest", "Delete the contract"],
        answer: 2,
        explanationAr: "العزل الموثق يوازن السلامة والاستمرارية.",
        explanationEn: "Documented quarantine balances safety and continuity.",
      },
      {
        questionAr: "لماذا يطبق العقد نفسه على طلب التنبؤ الحي؟",
        questionEn: "Why apply the same contract to live prediction requests?",
        optionsAr: ["زيادة حجم الكود", "إبطاء الرد عمدًا", "تغيير الهدف", "منع انحراف التدريب والخدمة"],
        optionsEn: ["Grow code size", "Slow replies deliberately", "Change the target", "Prevent training-serving skew"],
        answer: 3,
        explanationAr: "شكل بيانات واحد في البابين يحفظ صدق النموذج.",
        explanationEn: "One data shape at both doors keeps the model honest.",
      },
    ],
  },
];
