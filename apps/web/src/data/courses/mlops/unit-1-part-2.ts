import type { CourseLesson } from "@/data/course-types";

export const mlopsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "mlops-data-versioning-features",
    titleAr: "إصدار البيانات والميزات: DVC ومخزن الميزات (Data Versioning & Feature Store)",
    titleEn: "Data and feature versioning: DVC and the feature store",
    summaryAr: "الكود وحده لا يكفي لإعادة إنتاج نموذج؛ تتعلم إصدار البيانات بـDVC، وبصمات المحتوى، ومخزن ميزات يوحد حساب الميزة بين التدريب والخدمة.",
    summaryEn: "Code alone cannot reproduce a model; learn data versioning with DVC, content hashes, and a feature store unifying feature computation between training and serving.",
    duration: "80 دقيقة",
    source: "https://dvc.org/doc/start/data-management/data-versioning",
    prerequisitesAr: [
      "متطلب سابق: لا شيء؛ يبدأ الكورس من الصفر مع أساسيات Python بسيطة تشرح عند الحاجة.",
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة، بعد تعلم الآلة وقبل التوسع السحابي وDevOps.",
    ],
    prerequisitesEn: [
      "Prerequisite: none; the course starts from zero with simple Python explained as needed.",
      "Course placement: AI and machine learning domain, after machine learning, before cloud scaling and DevOps.",
    ],
    objectivesAr: [
      "شرح لماذا لا ترفع البيانات الكبيرة إلى Git.",
      "إصدار مجموعة بيانات بـDVC وبصمة محتوى.",
      "ربط إصدار البيانات بإصدار الكود والنموذج.",
      "فهم مخزن الميزات دون الإنترنت وغير المتصل.",
      "منع انحراف حساب الميزة بين التدريب والخدمة.",
    ],
    objectivesEn: [
      "Explain why big data does not go into Git.",
      "Version a dataset with DVC and content hash.",
      "Link data version to code and model versions.",
      "Understand online and offline feature stores.",
      "Prevent feature computation skew between training and serving.",
    ],
    explanationAr: [
      "Git ممتاز للكود النصي وسيئ للملفات الثنائية الكبيرة؛ رفع بيانات بجيجابايتات يثقل كل نسخة. DVC يخزن البيانات في تخزين خارجي ويضع في Git ملف مؤشر صغيرًا فيه بصمة المحتوى (Hash)، فتتغير البصمة عند تغير أي بايت.",
      "إعادة الإنتاج (Reproducibility) معادلة: كود بإصدار + بيانات بإصدار + بيئة مثبتة + بذرة عشوائية (Seed) ثابتة = نموذج نفسه. نقص عنصر واحد يجعل «أعد التدريب» مغامرة لا إجراء.",
      "الميزة المحسوبة مثل «متوسط إنفاق 30 يومًا» يجب أن تحسب بالصيغة نفسها في التدريب والخدمة. مخزن الميزات (Feature Store) مكتبة تعريفات موحدة: مخزن غير متصل (Offline) للتدريب التاريخي ومتصل (Online) لقراءة سريعة وقت التنبؤ.",
      "السفر بالزمن (Point-in-Time Correctness) قاعدة دقيقة: عند تدريب مثال من مارس، استخدم فقط معلومات كانت معروفة في مارس، لا متوسطًا محسوبًا ببيانات أبريل، وإلا تسرب المستقبل إلى الماضي.",
    ],
    explanationEn: [
      "Git excels at text code and poorly handles large binaries; committing gigabytes burdens every clone. DVC stores data externally and puts a small pointer file with a content hash in Git, so the hash changes when any byte changes.",
      "Reproducibility is an equation: versioned code + versioned data + pinned environment + fixed random seed = the same model. Missing one element makes retrain an adventure, not a procedure.",
      "A computed feature like 30-day average spend must use the identical formula in training and serving. A feature store is a unified definition library: offline store for historical training, online store for fast reads at prediction time.",
      "Point-in-time correctness is a precise rule: training a March example may use only information known in March, not an average computed with April data, or the future leaks into the past.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) نستورد مكتبة البصمات المدمجة.",
          "(2) بيانات CSV صغيرة كبايتات؛ حرف b يعني بايتات لا نصًا.",
          "(3) نطبع أول 12 رمزًا من بصمة SHA-256.",
          "(4) نغير رقمًا واحدًا فتتغير البصمة كليًا. جرّب تغيير أي حرف ولاحظ أن البصمة لا تشبه الأصلية؛ هكذا يكشف DVC أي تعديل.",
        ], en: [
          "(1) Import the built-in hashing library.",
          "(2) Small CSV data as bytes; b means bytes, not text.",
          "(3) Print the first 12 characters of the SHA-256 hash.",
          "(4) Change one digit and the hash changes completely. Change any character and see no resemblance; this is how DVC detects any edit.",
        ] },
        code: {
          language: "python",
          snippet: "import hashlib\ndata = b\"visits,spend,churn\\n1,20,1\\n9,300,0\\n\"\nprint(hashlib.sha256(data).hexdigest()[:12])\nprint(hashlib.sha256(data.replace(b\"20\", b\"21\")).hexdigest()[:12])",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "95fc1f64c7ab\n068b0efb233a",
        },
      },
      {
        title: { ar: "من مؤشر DVC إلى مخزن ميزات موحد", en: "From DVC pointer to a unified feature store" },
        paragraphs: { ar: [
          "سير العمل: ‎dvc add data/train.csv‎ ينشئ مؤشرًا، و‎dvc push‎ يرفع البيانات للتخزين، وGit يحفظ المؤشر مع الكود. عند العودة لإصدار قديم، ‎dvc checkout‎ يستعيد البيانات المطابقة للبصمة.",
          "لا تبنِ مخزن ميزات ضخمًا قبل الحاجة؛ ابدأ بدالة حساب ميزة واحدة مشتركة يستوردها التدريب والخدمة، ثم انتقل لمخزن متخصص عندما تتعدد الفرق والميزات ومتطلبات الزمن الحقيقي.",
        ], en: [
          "Workflow: dvc add data/train.csv creates a pointer, dvc push uploads data to storage, Git keeps the pointer with code. Returning to an old version, dvc checkout restores data matching the hash.",
          "Do not build a huge feature store before need; start with one shared feature function imported by training and serving, then move to a specialized store when teams, features, and real-time needs multiply.",
        ] },
        code: {
          language: "bash",
          snippet: "dvc init\ndvc add data/train.csv\ngit add data/train.csv.dvc .gitignore\ngit commit -m \"data: churn train v3\"\ndvc push",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "100%|██████████| 1/1 [00:01, 1.20file/s]",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["بيانات صغيرة ثابتة", "Git مباشرة", "بساطة بلا أدوات"], cellsEn: ["Small static data", "Plain Git", "Simplicity, no tools"] },
            { cellsAr: ["بيانات كبيرة متغيرة", "DVC + تخزين خارجي", "بصمة وإصدار خفيف"], cellsEn: ["Large changing data", "DVC + external storage", "Hash and light versioning"] },
            { cellsAr: ["ميزات مشتركة فرق كثيرة", "مخزن ميزات", "تعريف واحد ومتصل/غير متصل"], cellsEn: ["Features shared by many teams", "Feature store", "One definition, online/offline"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: رفع البيانات إلى Git", en: "Warning: Committing data to Git" },
          body: { ar: "مستودع منتفخ ونسخ بطيئة وتسريب محتمل.", en: "Bloated repo, slow clones, possible leakage." },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "رفع البيانات إلى Git", en: "Committing data to Git" },
        body: { ar: "مستودع منتفخ ونسخ بطيئة وتسريب محتمل.", en: "Bloated repo, slow clones, possible leakage." },
      },
      {
        kind: "warning",
        title: { ar: "صيغتان للميزة نفسها", en: "Two formulas for one feature" },
        body: { ar: "انحراف صامت بين التدريب والخدمة.", en: "Silent skew between training and serving." },
      },
      {
        kind: "warning",
        title: { ar: "متوسط يشمل المستقبل", en: "Average including the future" },
        body: { ar: "تسرب زمني يضخم الدقة وهميًا.", en: "Temporal leakage inflating accuracy falsely." },
      },
    ],
    exercises: [
      {
        title: { ar: "بصمة ملف", en: "File hash" },
        prompt: { ar: "احسب بصمة نص بياناتك وقارنها بعد تغيير فاصلة.", en: "Hash your data text and compare after changing a comma." },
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
          code: "import hashlib\nprint(hashlib.sha256(b'a,b\\n1,2').hexdigest()[:8])",
          explanation: { ar: "أي تغيير ولو فاصلة يغير البصمة.", en: "Any change, even a comma, changes the hash." },
        },
      },
      {
        title: { ar: "دالة ميزة مشتركة", en: "Shared feature function" },
        prompt: { ar: "اكتب دالة متوسط إنفاق يستوردها التدريب والخدمة.", en: "Write an average-spend function imported by training and serving." },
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
          code: "def avg_spend(amounts):\n    return sum(amounts) / max(len(amounts), 1)",
          explanation: { ar: "تعريف واحد يمنع انحراف الصيغتين.", en: "One definition prevents formula skew." },
        },
      },
    ],
    takeawaysAr: [
      "شرح لماذا لا ترفع البيانات الكبيرة إلى Git.",
      "إصدار مجموعة بيانات بـDVC وبصمة محتوى.",
      "ربط إصدار البيانات بإصدار الكود والنموذج.",
      "فهم مخزن الميزات دون الإنترنت وغير المتصل.",
    ],
    takeawaysEn: [
      "Explain why big data does not go into Git.",
      "Version a dataset with DVC and content hash.",
      "Link data version to code and model versions.",
      "Understand online and offline feature stores.",
    ],
    glossary: [
      { term: "Hash", termAr: "البصمة", definition: { ar: "سلسلة قصيرة تتغير عند تغير أي بايت في المحتوى.", en: "Short string changing when any content byte changes." } },
      { term: "Feature Store", termAr: "مخزن الميزات", definition: { ar: "مكتبة تعريفات ميزات موحدة للتدريب والخدمة.", en: "Unified feature definition library for training and serving." } },
      { term: "Reproducibility", termAr: "إعادة الإنتاج", definition: { ar: "القدرة على إعادة بناء النموذج نفسه من إصدارات موثقة.", en: "Ability to rebuild the same model from documented versions." } },
      { term: "Point-in-Time Correctness", termAr: "صحة لحظة الزمن", definition: { ar: "استخدام معلومات كانت معروفة فقط وقت المثال التاريخي.", en: "Using only information known at the historical example's time." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Data and feature versioning: DVC and the feature store\nimport hashlib\ndata = b\"visits,spend,churn\\n1,20,1\\n9,300,0\\n\"\nprint(hashlib.sha256(data).hexdigest()[:12])\nprint(hashlib.sha256(data.replace(b\"20\", b\"21\")).hexdigest()[:12])",
    quiz: [
      {
        questionAr: "بيانات تدريب 8GB تتغير أسبوعيًا. أين تذهب؟",
        questionEn: "8GB training data changing weekly. Where does it go?",
        optionsAr: ["تخزين خارجي مع مؤشر DVC في Git", "داخل Git مباشرة", "في تعليق كود", "على سطح المكتب فقط"],
        optionsEn: ["External storage with a DVC pointer in Git", "Directly in Git", "In a code comment", "Only on a desktop"],
        answer: 0,
        explanationAr: "Git للمؤشر والبصمة، والتخزين للبيانات الثقيلة.",
        explanationEn: "Git holds pointer and hash; storage holds heavy data.",
      },
      {
        questionAr: "ميزة التدريب متوسط 30 يومًا والخدمة متوسط 7 أيام بالاسم نفسه. المشكلة؟",
        questionEn: "Training feature is 30-day average, serving 7-day, same name. Problem?",
        optionsAr: ["اسم طويل", "انحراف حساب ميزة", "لون مختلف", "حاوية كبيرة"],
        optionsEn: ["Long name", "Feature computation skew", "Different color", "Big container"],
        answer: 1,
        explanationAr: "صيغتان لاسم واحد تعنيان عالمين مختلفين للنموذج.",
        explanationEn: "Two formulas under one name mean two worlds for the model.",
      },
      {
        questionAr: "لإعادة إنتاج نموذج قديم بدقة تحتاج؟",
        questionEn: "To exactly reproduce an old model you need?",
        optionsAr: ["اسم النموذج فقط", "لقطة شاشة", "كود وبيانات وبيئة وبذرة بإصدارات موثقة", "ذاكرة المهندس"],
        optionsEn: ["Model name only", "A screenshot", "Documented code, data, environment, seed", "Engineer memory"],
        answer: 2,
        explanationAr: "معادلة إعادة الإنتاج رباعية العناصر.",
        explanationEn: "Reproducibility is a four-element equation.",
      },
      {
        questionAr: "مثال تدريب من مارس بميزة محسوبة ببيانات أبريل. الحكم؟",
        questionEn: "March training example with feature computed from April data. Verdict?",
        optionsAr: ["ذكاء إضافي", "مقبول دائمًا", "يوفر الوقت", "تسرب زمني مرفوض"],
        optionsEn: ["Extra cleverness", "Always acceptable", "Saves time", "Rejected temporal leakage"],
        answer: 3,
        explanationAr: "صحة لحظة الزمن تمنع معلومات المستقبل.",
        explanationEn: "Point-in-time correctness bans future information.",
      },
    ],
  },
  {
    slug: "mlops-training-pipelines",
    titleAr: "خطوط التدريب القابلة للإعادة (Training Pipelines)",
    titleEn: "Repeatable training pipelines",
    summaryAr: "تحول التدريب من دفتر يدوي إلى خط آلي بمراحل واضحة: جلب وتحقق وتقسيم وتدريب وتقييم وحفظ، يعمل بأمر واحد وينتج النتيجة نفسها كل مرة.",
    summaryEn: "Turn training from a manual notebook into an automated pipeline with clear stages: fetch, validate, split, train, evaluate, save, running with one command and producing the same result every time.",
    duration: "90 دقيقة",
    source: "https://www.kubeflow.org/docs/components/pipelines/",
    prerequisitesAr: [
      "متطلب سابق: لا شيء؛ يبدأ الكورس من الصفر مع أساسيات Python بسيطة تشرح عند الحاجة.",
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة، بعد تعلم الآلة وقبل التوسع السحابي وDevOps.",
    ],
    prerequisitesEn: [
      "Prerequisite: none; the course starts from zero with simple Python explained as needed.",
      "Course placement: AI and machine learning domain, after machine learning, before cloud scaling and DevOps.",
    ],
    objectivesAr: [
      "تفكيك التدريب إلى مراحل ذات مدخلات ومخرجات.",
      "تثبيت البذرة العشوائية والتقسيم الطبقي.",
      "منع تسرب المعالجة بين التدريب والاختبار.",
      "حفظ النموذج مع بياناته الوصفية.",
      "تشغيل الخط بأمر واحد من الطرفية.",
    ],
    objectivesEn: [
      "Decompose training into stages with inputs and outputs.",
      "Fix random seed and stratified split.",
      "Prevent preprocessing leakage between train and test.",
      "Save the model with its metadata.",
      "Run the pipeline with one terminal command.",
    ],
    explanationAr: [
      "خط التدريب (Training Pipeline) سلسلة مراحل آلية: جلب البيانات بإصدارها، التحقق من العقد، التقسيم، المعالجة، التدريب، التقييم، ثم الحفظ والتسجيل. كل مرحلة مدخلات ومخرجات معلنة، فإذا فشلت مرحلة عرفت أين ولماذا.",
      "البذرة العشوائية (Random Seed) رقم يثبت قرارات العشوائية كالتقسيم وخلط البيانات، فيتكرر التشغيل نفسه. التقسيم الطبقي (Stratified Split) يحفظ نسبة المغادرين نفسها في التدريب والاختبار حتى لا يخلو الاختبار من الفئة المهمة.",
      "أنبوب المعالجة (Preprocessing Pipeline) في scikit-learn يربط التعويض والقياس والترميز بالنموذج في كائن واحد، فيتعلم إحصاءات المعالجة من التدريب فقط ويطبقها على الاختبار والخدمة، مانعًا تسربًا خفيًا شائعًا.",
      "مخرج الخط ليس ملف نموذج فقط، بل حزمة: النموذج، مقاييسه، إصدار البيانات والكود، معاملات التدريب، وقائمة الميزات بترتيبها. بلا هذه البيانات الوصفية (Metadata) يصبح الملف لغزًا بعد شهر.",
    ],
    explanationEn: [
      "A training pipeline is automated stages: fetch versioned data, validate contract, split, preprocess, train, evaluate, save and register. Each stage has declared inputs and outputs, so failure location and cause are known.",
      "A random seed fixes random decisions like splitting and shuffling so runs repeat. A stratified split preserves the churner ratio in train and test so the test never lacks the important class.",
      "A scikit-learn preprocessing pipeline binds imputation, scaling, and encoding to the model in one object, learning preprocessing statistics from training only and applying them to test and serving, preventing a common hidden leakage.",
      "Pipeline output is not just a model file but a package: model, metrics, data and code versions, training parameters, and ordered feature list. Without this metadata the file becomes a riddle in a month.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) نستورد أداة التقسيم.",
          "(2-3) عشرة عملاء، نصفهم مغادرون.",
          "(4) نقسم 70% تدريبًا و30% اختبارًا، بذرة 42 ثابتة، وتقسيم طبقي يحفظ النسبة.",
          "(5) سبعة للتدريب وثلاثة للاختبار بينهم مغادران تقريبًا للنصف. شغّل مرتين ولاحظ ثبات النتيجة بفضل البذرة.",
        ], en: [
          "(1) Import the splitting tool.",
          "(2-3) Ten customers, half churners.",
          "(4) Split 70% train, 30% test, seed 42 fixed, stratified to preserve ratio.",
          "(5) Seven train, three test with two churners near half. Run twice and see identical results thanks to the seed.",
        ] },
        code: {
          language: "python",
          snippet: "from sklearn.model_selection import train_test_split\nX = [[i, i * 10] for i in range(10)]\ny = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)\nprint(len(Xtr), len(Xte), sum(yte))",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "7 3 2",
        },
      },
      {
        title: { ar: "خط كامل بأمر واحد وبيانات وصفية", en: "A full pipeline in one command with metadata" },
        paragraphs: { ar: [
          "اجعل الخط سكربتًا بوسائط: مسار البيانات وإصدارها ومسار المخرجات، لا أرقامًا مدفونة في الدفتر. سجل كل مرحلة بسطر زمني وعدد صفوف، وافشل مبكرًا عند كسر العقد قبل إهدار وقت التدريب.",
          "التقييم بمقاييس تناسب العمل: الدقة وحدها تخدع مع فئات غير متوازنة، فأضف الاستدعاء (Recall) للمغادرين والدقة الإيجابية (Precision) ومساحة ROC. اختيار المقياس قرار تكلفة خطأ لا ذوق.",
        ], en: [
          "Make the pipeline a script with arguments: data path and version, output path, not numbers buried in a notebook. Log each stage with timestamp and row count, and fail early on contract breach before wasting training time.",
          "Evaluate with business-fit metrics: accuracy alone deceives with imbalanced classes, so add recall for churners, precision, and ROC area. Metric choice is an error-cost decision, not taste.",
        ] },
        code: {
          language: "python",
          snippet: "from sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\npipe = Pipeline([\n    (\"impute\", SimpleImputer(strategy=\"median\")),\n    (\"scale\", StandardScaler()),\n    (\"model\", LogisticRegression(max_iter=1000)),\n])\nprint([name for name, _ in pipe.steps])",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "['impute', 'scale', 'model']",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["استكشاف سريع", "دفتر ملاحظات", "سرعة تجربة بلا التزام"], cellsEn: ["Quick exploration", "Notebook", "Fast trials, no commitment"] },
            { cellsAr: ["تدريب متكرر موثوق", "خط سكربتي بأمر واحد", "إعادة إنتاج وسجل"], cellsEn: ["Reliable repeated training", "One-command script pipeline", "Reproducibility and logs"] },
            { cellsAr: ["فرق وجدولة وتوسع", "منسق خطوط متخصص", "مراحل موزعة ومراقبة"], cellsEn: ["Teams, scheduling, scale", "Dedicated pipeline orchestrator", "Distributed stages, monitoring"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: معالجة قبل التقسيم", en: "Warning: Preprocessing before split" },
          body: { ar: "إحصاءات الاختبار تتسرب للتدريب وتضخم التقييم.", en: "Test statistics leak into training, inflating evaluation." },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "معالجة قبل التقسيم", en: "Preprocessing before split" },
        body: { ar: "إحصاءات الاختبار تتسرب للتدريب وتضخم التقييم.", en: "Test statistics leak into training, inflating evaluation." },
      },
      {
        kind: "warning",
        title: { ar: "بذرة غير ثابتة", en: "Unfixed seed" },
        body: { ar: "نتائج تتغير كل تشغيل ولا تعرف سبب التحسن.", en: "Results change each run; improvement cause unknown." },
      },
      {
        kind: "warning",
        title: { ar: "نموذج بلا بيانات وصفية", en: "Model without metadata" },
        body: { ar: "لا تعرف بياناته ولا ميزاته ولا مقاييسه لاحقًا.", en: "Its data, features, and metrics become unknown later." },
      },
    ],
    exercises: [
      {
        title: { ar: "ثبات البذرة", en: "Seed stability" },
        prompt: { ar: "شغل التقسيم مرتين ببذرة 7 وقارن فهارس الاختبار.", en: "Run the split twice with seed 7 and compare test indices." },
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
          code: "print(train_test_split(range(10), test_size=3, random_state=7)[1])",
          explanation: { ar: "البذرة نفسها تعطي التقسيم نفسه دائمًا.", en: "Same seed always gives the same split." },
        },
      },
      {
        title: { ar: "مقياس مناسب", en: "Right metric" },
        prompt: { ar: "مغادرون 2% فقط ونموذج يقول لا أحد يغادر بدقة 98%. علق.", en: "Churners are 2% and a model saying nobody leaves scores 98%. Comment." },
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
          code: "# accuracy misleading; check recall for churners",
          explanation: { ar: "الدقة خادعة؛ استدعاء المغادرين صفر رغم 98%.", en: "Accuracy deceives; churner recall is zero despite 98%." },
        },
      },
    ],
    takeawaysAr: [
      "تفكيك التدريب إلى مراحل ذات مدخلات ومخرجات.",
      "تثبيت البذرة العشوائية والتقسيم الطبقي.",
      "منع تسرب المعالجة بين التدريب والاختبار.",
      "حفظ النموذج مع بياناته الوصفية.",
    ],
    takeawaysEn: [
      "Decompose training into stages with inputs and outputs.",
      "Fix random seed and stratified split.",
      "Prevent preprocessing leakage between train and test.",
      "Save the model with its metadata.",
    ],
    glossary: [
      { term: "Pipeline", termAr: "خط المعالجة", definition: { ar: "سلسلة مراحل آلية بمدخلات ومخرجات معلنة.", en: "Automated stage chain with declared inputs and outputs." } },
      { term: "Random Seed", termAr: "البذرة العشوائية", definition: { ar: "رقم يثبت قرارات العشوائية لتكرار النتيجة.", en: "Number fixing random decisions to repeat results." } },
      { term: "Stratified Split", termAr: "التقسيم الطبقي", definition: { ar: "تقسيم يحفظ نسبة الفئات في كل جزء.", en: "Split preserving class ratios in each part." } },
      { term: "Metadata", termAr: "البيانات الوصفية", definition: { ar: "معلومات عن النموذج: بياناته ومقاييسه ومعاملاته.", en: "Information about the model: data, metrics, parameters." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Repeatable training pipelines\nfrom sklearn.model_selection import train_test_split\nX = [[i, i * 10] for i in range(10)]\ny = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)\nprint(len(Xtr), len(Xte), sum(yte))",
    quiz: [
      {
        questionAr: "قياس الميزات بمتوسط كل البيانات قبل التقسيم. المشكلة؟",
        questionEn: "Scaling features with the whole-data mean before splitting. Problem?",
        optionsAr: ["تسرب إحصاءات الاختبار للتدريب", "سرعة زائدة", "اسم قصير", "حاوية ممتلئة"],
        optionsEn: ["Test statistics leak into training", "Too fast", "Short name", "Full container"],
        answer: 0,
        explanationAr: "المعالجة تتعلم من التدريب فقط داخل الأنبوب.",
        explanationEn: "Preprocessing learns from training only, inside the pipeline.",
      },
      {
        questionAr: "نتائج التدريب تتغير كل تشغيل بلا تغيير كود. أول فحص؟",
        questionEn: "Training results change each run with no code change. First check?",
        optionsAr: ["لون الطرفية", "البذرة العشوائية وإصدار البيانات", "اسم الجهاز", "حجم الشاشة"],
        optionsEn: ["Terminal color", "Random seed and data version", "Device name", "Screen size"],
        answer: 1,
        explanationAr: "العشوائية غير المثبتة أو بيانات متغيرة تفسر التذبذب.",
        explanationEn: "Unfixed randomness or changing data explains variance.",
      },
      {
        questionAr: "فئة مغادرين 2% ودقة نموذج 98% باستدعاء صفر. الحكم؟",
        questionEn: "2% churners, 98% accuracy, zero recall. Verdict?",
        optionsAr: ["ممتاز للإنتاج", "يحتاج حاوية", "نموذج عديم الفائدة عمليًا", "دقة كافية"],
        optionsEn: ["Excellent for production", "Needs a container", "Practically useless model", "Accuracy suffices"],
        answer: 2,
        explanationAr: "لا يكشف أي مغادر؛ المقياس الخاطئ أخفى الفشل.",
        explanationEn: "It catches no churner; the wrong metric hid failure.",
      },
      {
        questionAr: "مخرج خط التدريب المهني يشمل؟",
        questionEn: "Professional pipeline output includes?",
        optionsAr: ["ملف النموذج فقط", "لقطة دفتر", "اسم المهندس", "النموذج ومقاييسه وإصداراته ومعاملاته"],
        optionsEn: ["Model file only", "Notebook screenshot", "Engineer name", "Model, metrics, versions, parameters"],
        answer: 3,
        explanationAr: "الحزمة الكاملة تجعل النموذج قابلًا للتدقيق والإعادة.",
        explanationEn: "The full package makes the model auditable and reproducible.",
      },
    ],
  },
  {
    slug: "mlops-experiment-tracking-mlflow",
    titleAr: "تتبع التجارب بـMLflow: من جرّب ماذا وبأي نتيجة؟ (Experiment Tracking)",
    titleEn: "Experiment tracking with MLflow: who tried what, with which result?",
    summaryAr: "تتعلم تسجيل كل تجربة بمعاملاتها ومقاييسها وملفاتها في MLflow، فتقارن النماذج بالأدلة لا بالذاكرة، وتعرف أي تشغيل أنتج النموذج المنشور.",
    summaryEn: "Learn to log every experiment with parameters, metrics, and artifacts in MLflow, comparing models by evidence not memory, and knowing which run produced the deployed model.",
    duration: "80 دقيقة",
    source: "https://mlflow.org/docs/latest/tracking.html",
    prerequisitesAr: [
      "متطلب سابق: لا شيء؛ يبدأ الكورس من الصفر مع أساسيات Python بسيطة تشرح عند الحاجة.",
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة، بعد تعلم الآلة وقبل التوسع السحابي وDevOps.",
    ],
    prerequisitesEn: [
      "Prerequisite: none; the course starts from zero with simple Python explained as needed.",
      "Course placement: AI and machine learning domain, after machine learning, before cloud scaling and DevOps.",
    ],
    objectivesAr: [
      "تسجيل معاملات ومقاييس وملفات تجربة.",
      "مقارنة تشغيلات واختيار الأفضل بمقياس معلن.",
      "ربط التشغيل بإصدار الكود والبيانات.",
      "فهم الفرق بين التجربة والتشغيل والسجل.",
      "تجنب اختيار النموذج بذاكرة الانطباعات.",
    ],
    objectivesEn: [
      "Log an experiment's parameters, metrics, and artifacts.",
      "Compare runs and pick the best by a declared metric.",
      "Link a run to code and data versions.",
      "Distinguish experiment, run, and registry.",
      "Avoid choosing models by impression memory.",
    ],
    explanationAr: [
      "التجربة (Experiment) مجموعة تشغيلات (Runs) لهدف واحد، وكل تشغيل محاولة بمعاملات محددة: نوع النموذج وقوة التنظيم وعدد الميزات. MLflow يسجل المعاملات والمقاييس والملفات الناتجة (Artifacts) ووقت التشغيل ومن شغّله.",
      "بدون تتبع، تتحول المقارنة إلى ذاكرة: «أظن أن النموذج الثاني كان أفضل». بالتتبع، جدول واحد يرتب التشغيلات بمقياس الاختبار المعلن مسبقًا، وكل رقم مرتبط ببياناته وكوده فلا مقارنة بين ظروف مختلفة خفية.",
      "سجل النماذج (Model Registry) خطوة لاحقة في الدرس التالي: التتبع يوثق كل المحاولات، والسجل يرقّي الفائز إلى إصدار رسمي بحالات مثل مرشح وإنتاج. الخلط بينهما يفقدك إما التاريخ أو الحوكمة.",
      "سجل أيضًا ما فشل ولماذا؛ التشغيلات الفاشلة خريطة الطرق المسدودة التي تمنع تكرارها. واحذف من التسجيل أي بيانات عملاء خام أو أسرار؛ المقاييس والمعاملات تكفي.",
    ],
    explanationEn: [
      "An experiment groups runs toward one goal; each run is an attempt with specific parameters: model type, regularization strength, feature count. MLflow logs parameters, metrics, artifacts, time, and who ran it.",
      "Without tracking, comparison becomes memory: I think the second model was better. With tracking, one table sorts runs by the pre-declared test metric, each number tied to its data and code, so no hidden condition differences.",
      "The model registry is next lesson: tracking documents every attempt, the registry promotes the winner to an official version with states like candidate and production. Confusing them loses either history or governance.",
      "Log failures and their reasons too; failed runs map dead ends and prevent repeats. Keep raw customer data and secrets out of logs; metrics and parameters suffice.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1-5) ثلاثة تشغيلات بأسماء ومقياس استدعاء لكل منها.",
          "(6) نختار الأعلى استدعاء لأن كشف المغادرين هدف العمل المعلن.",
          "(7) نطبع الفائز ومقياسه. غيّر مقياس الاختيار إلى الدقة ولاحظ أن الفائز قد يتغير؛ لذلك يعلن المقياس قبل التجارب.",
        ], en: [
          "(1-5) Three runs with names and a recall metric each.",
          "(6) Pick highest recall because catching churners is the declared business goal.",
          "(7) Print winner and metric. Switch selection to accuracy and the winner may change; hence declare the metric before experiments.",
        ] },
        code: {
          language: "python",
          snippet: "runs = [\n    {\"name\": \"logreg-c1\", \"recall\": 0.71},\n    {\"name\": \"logreg-c01\", \"recall\": 0.78},\n    {\"name\": \"forest\", \"recall\": 0.75},\n]\nbest = max(runs, key=lambda r: r[\"recall\"])\nprint(best[\"name\"], best[\"recall\"])",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "logreg-c01 0.78",
        },
      },
      {
        title: { ar: "تسجيل تشغيل كامل في MLflow", en: "Logging a complete run in MLflow" },
        paragraphs: { ar: [
          "داخل سياق تشغيل واحد: سجل المعاملات قبل التدريب، والمقاييس بعده، وملف النموذج وتقرير التقييم كملفات ناتجة، ووسوم إصدار البيانات والكود. تشغيل ناقص التسجيل لا يدخل المقارنة الرسمية.",
          "قارن على مجموعة اختبار ثابتة واحدة لكل التشغيلات؛ تغيير الاختبار بين المحاولات يجعل الأرقام غير قابلة للمقارنة ويغري باختيار الاختبار الأسهل.",
        ], en: [
          "Inside one run context: log parameters before training, metrics after, model file and evaluation report as artifacts, and data/code version tags. An incompletely logged run does not enter official comparison.",
          "Compare on one fixed test set for all runs; changing the test between attempts makes numbers incomparable and tempts picking the easiest test.",
        ] },
        code: {
          language: "python",
          snippet: "import mlflow\n\nmlflow.set_experiment(\"churn\")\nwith mlflow.start_run(run_name=\"logreg-c01\"):\n    mlflow.log_params({\"model\": \"logreg\", \"C\": 0.1, \"data_version\": \"v3\"})\n    mlflow.log_metrics({\"recall\": 0.78, \"precision\": 0.64})\n    mlflow.log_artifact(\"reports/eval.json\")\nprint(\"run logged\")",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "run logged",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["محاولات كثيرة", "تتبع MLflow", "مقارنة بالأدلة"], cellsEn: ["Many attempts", "MLflow tracking", "Evidence-based comparison"] },
            { cellsAr: ["فائز رسمي واحد", "سجل النماذج", "إصدار وحالات وترقية"], cellsEn: ["One official winner", "Model registry", "Version, states, promotion"] },
            { cellsAr: ["ملفات ناتجة كبيرة", "تخزين ملفات مرتبط", "نموذج وتقارير محفوظة"], cellsEn: ["Large artifacts", "Linked artifact storage", "Saved model and reports"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: اختيار بالمقياس بعد النتائج", en: "Warning: Choosing metric after results" },
          body: { ar: "تختار المقياس الذي يفوز فيه نموذجك المفضل؛ تحيز مؤكد.", en: "You pick the metric your favorite wins; confirmation bias." },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "اختيار بالمقياس بعد النتائج", en: "Choosing metric after results" },
        body: { ar: "تختار المقياس الذي يفوز فيه نموذجك المفضل؛ تحيز مؤكد.", en: "You pick the metric your favorite wins; confirmation bias." },
      },
      {
        kind: "warning",
        title: { ar: "اختبار مختلف كل مرة", en: "Different test each time" },
        body: { ar: "أرقام غير قابلة للمقارنة وفائز وهمي.", en: "Incomparable numbers and a false winner." },
      },
      {
        kind: "warning",
        title: { ar: "تسجيل بيانات خام", en: "Logging raw data" },
        body: { ar: "تسريب عملاء داخل أداة تتبع؛ سجل مقاييس فقط.", en: "Customer leakage into a tracking tool; log metrics only." },
      },
    ],
    exercises: [
      {
        title: { ar: "رتب التشغيلات", en: "Rank runs" },
        prompt: { ar: "رتب ثلاثة تشغيلات بالاستدعاء تنازليًا واطبع الأسماء.", en: "Sort three runs by recall descending and print names." },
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
          code: "print([r['name'] for r in sorted(runs, key=lambda r: -r['recall'])])",
          explanation: { ar: "الترتيب بالمقياس المعلن يجعل الاختيار قابلًا للدفاع.", en: "Sorting by the declared metric makes choice defensible." },
        },
      },
      {
        title: { ar: "وسوم إصدار", en: "Version tags" },
        prompt: { ar: "أضف وسمي إصدار بيانات وكود لتشغيل.", en: "Add data and code version tags to a run." },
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
          code: "mlflow.set_tags({'data_version': 'v3', 'git_commit': 'a51de93'})",
          explanation: { ar: "الوسوم تربط الرقم بظروف إنتاجه الدقيقة.", en: "Tags tie the number to its exact production conditions." },
        },
      },
    ],
    takeawaysAr: [
      "تسجيل معاملات ومقاييس وملفات تجربة.",
      "مقارنة تشغيلات واختيار الأفضل بمقياس معلن.",
      "ربط التشغيل بإصدار الكود والبيانات.",
      "فهم الفرق بين التجربة والتشغيل والسجل.",
    ],
    takeawaysEn: [
      "Log an experiment's parameters, metrics, and artifacts.",
      "Compare runs and pick the best by a declared metric.",
      "Link a run to code and data versions.",
      "Distinguish experiment, run, and registry.",
    ],
    glossary: [
      { term: "Experiment", termAr: "التجربة", definition: { ar: "مجموعة تشغيلات لهدف نمذجة واحد.", en: "Group of runs toward one modeling goal." } },
      { term: "Run", termAr: "التشغيل", definition: { ar: "محاولة واحدة بمعاملات ومقاييس مسجلة.", en: "One attempt with logged parameters and metrics." } },
      { term: "Artifact", termAr: "الملف الناتج", definition: { ar: "ملف محفوظ مع التشغيل كالنموذج أو التقرير.", en: "File saved with a run, such as model or report." } },
      { term: "Parameter", termAr: "المعامل", definition: { ar: "إعداد يختاره المهندس قبل التدريب مثل قوة التنظيم.", en: "Engineer-chosen pre-training setting like regularization strength." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Experiment tracking with MLflow: who tried what, with which result?\nruns = [\n    {\"name\": \"logreg-c1\", \"recall\": 0.71},\n    {\"name\": \"logreg-c01\", \"recall\": 0.78},\n    {\"name\": \"forest\", \"recall\": 0.75},\n]\nbest = max(runs, key=lambda r: r[\"recall\"])\nprint(best[\"name\"], best[\"recall\"])",
    quiz: [
      {
        questionAr: "نموذجان: الأول دقة أعلى والثاني استدعاء مغادرين أعلى، والهدف المعلن كشف المغادرين. الفائز؟",
        questionEn: "Model A higher accuracy, B higher churner recall; declared goal is catching churners. Winner?",
        optionsAr: ["الثاني بمقياس الهدف المعلن", "الأول دائمًا", "الأحدث اسمًا", "الأكبر ملفًا"],
        optionsEn: ["B, by the declared goal metric", "A always", "Newest name", "Largest file"],
        answer: 0,
        explanationAr: "المقياس يعلن قبل التجارب من تكلفة الخطأ.",
        explanationEn: "Metric is declared before experiments from error cost.",
      },
      {
        questionAr: "تشغيل بلا إصدار بيانات مسجل. يدخل مقارنة رسمية؟",
        questionEn: "A run with no logged data version. Enter official comparison?",
        optionsAr: ["نعم إن أعجبنا", "لا، تسجيله ناقص", "نعم بلا أسئلة", "بعد حذف الباقي"],
        optionsEn: ["Yes if we like it", "No, its logging is incomplete", "Yes, no questions", "After deleting others"],
        answer: 1,
        explanationAr: "رقم بلا ظروف إنتاج لا يقارن بعدل.",
        explanationEn: "A number without production conditions cannot compare fairly.",
      },
      {
        questionAr: "الفرق بين التتبع والسجل؟",
        questionEn: "Tracking versus registry difference?",
        optionsAr: ["لا فرق", "السجل للصور", "التتبع يوثق المحاولات والسجل يرقّي الفائز رسميًا", "التتبع للنشر فقط"],
        optionsEn: ["No difference", "Registry is for images", "Tracking documents attempts; registry promotes the winner officially", "Tracking only for deployment"],
        answer: 2,
        explanationAr: "تاريخ كامل ثم حوكمة إصدار للفائز.",
        explanationEn: "Full history, then version governance for the winner.",
      },
      {
        questionAr: "لماذا نسجل التشغيلات الفاشلة؟",
        questionEn: "Why log failed runs?",
        optionsAr: ["لملء القرص", "لإخفاء الناجحة", "بلا فائدة", "خريطة طرق مسدودة تمنع التكرار"],
        optionsEn: ["To fill disk", "To hide successes", "Useless", "A dead-end map preventing repeats"],
        answer: 3,
        explanationAr: "الفشل الموثق معرفة تمنع إعادة دفع ثمنه.",
        explanationEn: "Documented failure is knowledge preventing repaid cost.",
      },
    ],
  },
];
