import type { CourseLesson } from "@/data/course-types";

export const mlopsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "mlops-monitoring-observability",
    titleAr: "مراقبة النماذج وقابلية الملاحظة: سجلات ومقاييس وتتبع (Monitoring & Observability)",
    titleEn: "Model monitoring and observability: logs, metrics, and tracing",
    summaryAr: "النموذج المنشور بلا مراقبة أعمى؛ تراقب صحة الخدمة وتوزيع المدخلات والتنبؤات والأداء الفعلي عند وصول الحقيقة، بتنبيهات قابلة للتصرف لا ضجيج.",
    summaryEn: "A deployed model without monitoring is blind; watch service health, input and prediction distributions, and actual performance when truth arrives, with actionable alerts not noise.",
    duration: "80 دقيقة",
    source: "https://sre.google/sre-book/monitoring-distributed-systems/",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساس والنشر في هذا الكورس.",
      "موضع الكورس: مراقبة وحوكمة ومشروع ختامي إنتاجي.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and deployment units of this course.",
      "Course placement: monitoring, governance, and a production capstone.",
    ],
    objectivesAr: [
      "مراقبة طبقات الخدمة والبيانات والنموذج والعمل.",
      "تسجيل تنبؤات بمعرف وإصدار دون تسريب خصوصية.",
      "تصميم تنبيهات بعتبات وإجراءات مكتوبة.",
      "قياس أداء فعلي عند وصول التسميات المتأخرة.",
      "بناء لوحة متابعة تجيب أسئلة الحوادث.",
    ],
    objectivesEn: [
      "Monitor service, data, model, and business layers.",
      "Log predictions with id and version without privacy leakage.",
      "Design alerts with thresholds and written actions.",
      "Measure actual performance when delayed labels arrive.",
      "Build a dashboard answering incident questions.",
    ],
    explanationAr: [
      "أربع طبقات مراقبة: خدمة (أخطاء وزمن وتشبع)، بيانات (مفقود ونطاقات وتوزيع ميزات)، نموذج (توزيع تنبؤات وأداء فعلي)، وعمل (احتفاظ وإيراد وشكاوى). عطل أي طبقة يبدو مختلفًا ويعالج مختلفًا.",
      "سجل كل تنبؤ بمعرف طلب وإصدار نموذج وميزات مجمعة أو مبصومة واحتمال وقرار ووقت، دون بيانات شخصية خام. بلا سجل تنبؤات لا تستطيع إعادة بناء حادث ولا حساب أداء فعلي لاحقًا.",
      "التسميات المتأخرة (Delayed Labels) حقيقة نماذج المغادرة: تعرف بعد شهر من غادر فعلًا. اربط سجل التنبؤ بالنتيجة عند وصولها لحساب أداء حقيقي، وبينما تنتظر راقب مؤشرات مبكرة كتوزيع المدخلات والتنبؤات.",
      "تنبيه بلا إجراء مكتوب ضجيج يدرب على التجاهل. كل تنبيه: ماذا حدث، أثره، أول خطوة تحقيق، ومالكه. عتبات مبنية على خط أساس طبيعي لا أرقام مستديرة مخترعة.",
    ],
    explanationEn: [
      "Four monitoring layers: service (errors, latency, saturation), data (missing, ranges, feature distribution), model (prediction distribution, actual performance), business (retention, revenue, complaints). Each layer's failure looks and heals differently.",
      "Log every prediction with request id, model version, aggregated or hashed features, probability, decision, and time, without raw personal data. Without prediction logs you cannot reconstruct an incident or compute later actual performance.",
      "Delayed labels are churn-model reality: you learn a month later who actually left. Join prediction logs to outcomes when they arrive for true performance; meanwhile watch early indicators like input and prediction distributions.",
      "An alert without a written action is noise training people to ignore. Every alert: what happened, impact, first investigation step, owner. Thresholds built on natural baselines, not invented round numbers.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) خمسة احتمالات مغادرة سجلتها الخدمة اليوم.",
          "(2) نعد من تجاوز عتبة الخطر 0.5.",
          "(3) نسبة المعرضين للخطر 40%. قارنها بخط أساس أسبوعي؛ قفزة مفاجئة إلى 80% إنذار بيانات أو نموذج قبل وصول الحقيقة.",
        ], en: [
          "(1) Five churn probabilities the service logged today.",
          "(2) Count those above the 0.5 risk threshold.",
          "(3) At-risk rate is 40%. Compare with a weekly baseline; a sudden jump to 80% warns of data or model trouble before truth arrives.",
        ] },
        code: {
          language: "python",
          snippet: "preds = [0.1, 0.2, 0.85, 0.9, 0.15]\nat_risk = sum(1 for p in preds if p >= 0.5)\nprint(\"at_risk rate:\", at_risk / len(preds))",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "at_risk rate: 0.4",
        },
      },
      {
        title: { ar: "سجل تنبؤ منظم ولوحة أسئلة حوادث", en: "Structured prediction log and incident-question dashboard" },
        paragraphs: { ar: [
          "سجل JSON منظم بكل تنبؤ يسهل الاستعلام والتجميع، مع احتفاظ محدد المدة وحذف مجدول احترامًا للخصوصية. التتبع الموزع (Tracing) يربط طلب العميل عبر الخدمات بمعرف واحد.",
          "لوحة المتابعة تجيب بترتيب الحادث: هل الخدمة حية؟ هل المدخلات طبيعية؟ هل التنبؤات انزاحت؟ هل الأداء الفعلي تدهور؟ هل العمل تأثر؟ خمسة أسئلة قبل أي تخمين.",
        ], en: [
          "Structured JSON per prediction eases querying and aggregation, with bounded retention and scheduled deletion respecting privacy. Distributed tracing links a customer request across services with one id.",
          "The dashboard answers in incident order: Is the service alive? Are inputs normal? Have predictions shifted? Has actual performance degraded? Is business affected? Five questions before any guessing.",
        ] },
        code: {
          language: "python",
          snippet: "import json, uuid\nlog = {\n    \"request_id\": str(uuid.uuid4())[:8],\n    \"model_version\": 3,\n    \"probability\": 0.87,\n    \"decision\": \"at_risk\",\n}\nprint(json.dumps(log))",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "{\"request_id\": \"9f3ac21b\", \"model_version\": 3, \"probability\": 0.87, \"decision\": \"at_risk\"}",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["أخطاء وزمن وتشبع", "مراقبة خدمة", "إعادة تشغيل وتوسع"], cellsEn: ["Errors, latency, saturation", "Service monitoring", "Restart and scale"] },
            { cellsAr: ["توزيع ميزات وتنبؤات", "مراقبة بيانات ونموذج", "تحقيق مصدر وانحراف"], cellsEn: ["Feature and prediction distribution", "Data and model monitoring", "Source and drift investigation"] },
            { cellsAr: ["احتفاظ وشكاوى", "مراقبة عمل", "قرار منتج وعودة"], cellsEn: ["Retention and complaints", "Business monitoring", "Product decision and rollback"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: تنبيهات بلا إجراءات", en: "Warning: Alerts without actions" },
          body: { ar: "ضجيج يدرب الفريق على التجاهل الكامل.", en: "Noise training the team to ignore everything." },
        },
      },
      {
        title: {
          ar: "مراقبة خدمة وبيانات وتنبؤ بثلاث طبقات",
          en: "Monitoring service, data, and prediction in three layers",
        },
        paragraphs: {
          ar: [
            "مراقبة نموذج ثلاث طبقات: خدمة بزمن وأخطاء وموارد، وبيانات مدخل بتوزيع ومفقود وحداثة، وتنبؤ بتوزيع وثقة ومقاييس عمل ونتائج حقيقية متأخرة. في الكود لوحة مصغرة بمؤشرات طبقات؛ تنبيه طبقة يوجه تشخيصًا: زمن خدمة بنية، ومفقود مدخل مصدر بيانات، وتوزيع تنبؤ انحراف عالم أو نموذج. وسجل تنبؤ بمدخل وإصدار ونتيجة لاحقة بخصوصية واحتفاظ.",
            "ولوحات بشرائح وزمن مقارنة خط أساس تدريب وإنتاج. وتنبيهات بعتبات ونوافذ تمنع ضجيج عينة صغيرة. ودليل تشغيل لكل تنبيه بإجراء ومالك. مراقبة نموذج بلا نتائج حقيقية لاحقة نصف رؤية؛ حلقة تغذية تربط تنبؤًا بواقع فيقاس تدهور فعلي لا انحراف مدخل فقط.",
          ],
          en: [
            "Model monitoring in three layers: service with latency, errors, and resources; input data with distribution, missing, and freshness; and prediction with distribution, confidence, business metrics, and delayed real outcomes. The code shows a miniature dashboard with layer indicators; a layer alert directs diagnosis: service latency is infrastructure, input missing is a data source, and prediction distribution is world or model drift. A prediction log with input, version, and later outcome with privacy and retention.",
            "Dashboards by slices and time comparing training and production baselines. Alerts with thresholds and windows preventing small-sample noise. A runbook per alert with action and owner. Model monitoring without later real outcomes is half vision; a feedback loop links prediction to reality so actual degradation is measured, not input drift only.",
          ],
        },
        code: {
          language: "python",
          snippet: "health = {\"service p95 latency ms\": (240, 300),\n          \"input missing %\": (1.2, 5.0),\n          \"positive prediction %\": (18, 25)}\nfor name, (value, limit) in health.items():\n    print(f\"{name:28s} {value} (limit {limit})\",\n          \"OK\" if value < limit else \"ALERT\")",
          explanation: {
            ar: "مؤشرات خدمة ومدخل وتنبؤ بحدود تلخص صحة نموذج بطبقات توجه تشخيصًا عند تجاوز.",
            en: "Service, input, and prediction indicators with limits summarize model health in layers directing diagnosis on breach.",
          },
          expectedOutput: "service p95 latency ms       240 (limit 300) OK\ninput missing %              1.2 (limit 5.0) OK\npositive prediction %        18 (limit 25) OK",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "تنبيهات بلا إجراءات", en: "Alerts without actions" },
        body: { ar: "ضجيج يدرب الفريق على التجاهل الكامل.", en: "Noise training the team to ignore everything." },
      },
      {
        kind: "warning",
        title: { ar: "بيانات شخصية في السجلات", en: "Personal data in logs" },
        body: { ar: "تسريب خصوصية داخل أدوات المراقبة.", en: "Privacy leakage inside monitoring tools." },
      },
      {
        kind: "warning",
        title: { ar: "انتظار الحقيقة فقط", en: "Waiting only for truth" },
        body: { ar: "شهر أعمى قبل اكتشاف التدهور.", en: "A blind month before discovering degradation." },
      },
    ],
    exercises: [
      {
        title: { ar: "نسبة خطر", en: "At-risk rate" },
        prompt: { ar: "احسب نسبة احتمالات فوق 0.5 في قائمة جديدة.", en: "Compute share of probabilities above 0.5 in a new list." },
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
          code: "p=[0.6,0.7,0.1,0.2]\nprint(sum(x>=0.5 for x in p)/len(p))  # 0.5",
          explanation: { ar: "مؤشر مبكر يقارن بخط الأساس اليومي.", en: "Early indicator compared with daily baseline." },
        },
      },
      {
        title: { ar: "سجل آمن", en: "Safe log" },
        prompt: { ar: "اكتب سجل تنبؤ بلا اسم عميل أو بريده.", en: "Write a prediction log without customer name or email." },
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
          code: "log={'id':'r1','model':3,'p':0.87}",
          explanation: { ar: "معرف وإصدار واحتمال تكفي للتحقيق بلا خصوصية.", en: "Id, version, probability suffice for investigation without privacy data." },
        },
      },
    ],
    takeawaysAr: [
      "مراقبة طبقات الخدمة والبيانات والنموذج والعمل.",
      "تسجيل تنبؤات بمعرف وإصدار دون تسريب خصوصية.",
      "تصميم تنبيهات بعتبات وإجراءات مكتوبة.",
      "قياس أداء فعلي عند وصول التسميات المتأخرة.",
    ],
    takeawaysEn: [
      "Monitor service, data, model, and business layers.",
      "Log predictions with id and version without privacy leakage.",
      "Design alerts with thresholds and written actions.",
      "Measure actual performance when delayed labels arrive.",
    ],
    glossary: [
      { term: "Observability", termAr: "قابلية الملاحظة", definition: { ar: "القدرة على فهم داخل النظام من سجلاته ومقاييسه وتتبعه.", en: "Ability to understand system internals from logs, metrics, traces." } },
      { term: "Delayed Labels", termAr: "التسميات المتأخرة", definition: { ar: "نتائج حقيقية تصل بعد التنبؤ بزمن.", en: "True outcomes arriving long after prediction." } },
      { term: "Baseline", termAr: "خط الأساس", definition: { ar: "سلوك طبيعي مرجعي تقارن به الانحرافات.", en: "Reference normal behavior deviations compare against." } },
      { term: "Tracing", termAr: "التتبع", definition: { ar: "ربط طلب واحد عبر الخدمات بمعرف موحد.", en: "Linking one request across services with one id." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Model monitoring and observability: logs, metrics, and tracing\npreds = [0.1, 0.2, 0.85, 0.9, 0.15]\nat_risk = sum(1 for p in preds if p >= 0.5)\nprint(\"at_risk rate:\", at_risk / len(preds))",
    quiz: [
      {
        questionAr: "نسبة تنبؤات الخطر قفزت من 20% إلى 75% بيوم واحد والخدمة سليمة. أول تحقيق؟",
        questionEn: "At-risk prediction rate jumped 20% to 75% in a day, service healthy. First investigation?",
        optionsAr: ["توزيع مدخلات ومصدر بيانات اليوم", "لون اللوحة", "حذف النموذج فورًا", "تجاهل حتى الشهر"],
        optionsEn: ["Today's input distribution and data source", "Dashboard color", "Delete model now", "Ignore for a month"],
        answer: 0,
        explanationAr: "قفزة توزيع تشير لبيانات أو مصدر تغير قبل الحقيقة المتأخرة.",
        explanationEn: "Distribution jump points to changed data or source before delayed truth.",
      },
      {
        questionAr: "تنبيه يتكرر ليلًا بلا إجراء مكتوب والفريق يتجاهله. الإصلاح؟",
        questionEn: "Nightly alert with no written action, team ignores it. Fix?",
        optionsAr: ["تنبيهات أكثر", "عتبة وإجراء ومالك أو حذف التنبيه", "صوت أعلى", "إخفاء اللوحة"],
        optionsEn: ["More alerts", "Threshold, action, owner—or delete the alert", "Louder sound", "Hide dashboard"],
        answer: 1,
        explanationAr: "تنبيه قابل للتصرف أو لا تنبيه.",
        explanationEn: "Actionable alert or no alert.",
      },
      {
        questionAr: "لماذا يسجل إصدار النموذج مع كل تنبؤ؟",
        questionEn: "Why log model version with every prediction?",
        optionsAr: ["زخرفة سجل", "إبطاء الخدمة", "ربط الأداء والحادث بالإصدار المسؤول", "حذف الخصوصية"],
        optionsEn: ["Log decoration", "Slow service", "Tie performance and incidents to the responsible version", "Delete privacy"],
        answer: 2,
        explanationAr: "بلا إصدار لا تعرف أي نموذج أنتج أي قرار.",
        explanationEn: "Without version you cannot know which model made which decision.",
      },
      {
        questionAr: "أداء فعلي لنموذج مغادرة يحسب متى؟",
        questionEn: "Actual churn model performance is computed when?",
        optionsAr: ["لحظة التنبؤ", "قبل التدريب", "عند بناء الصورة", "عند وصول نتائج المغادرة الحقيقية وربطها بالسجل"],
        optionsEn: ["At prediction moment", "Before training", "At image build", "When true churn outcomes arrive and join the log"],
        answer: 3,
        explanationAr: "التسميات المتأخرة تصل بعد زمن وتربط بالتنبؤات.",
        explanationEn: "Delayed labels arrive later and join predictions.",
      },
    ],
  },
  {
    slug: "mlops-drift-feedback-loops",
    titleAr: "الانحراف وحلقات التغذية الراجعة (Drift & Feedback Loops)",
    titleEn: "Drift and feedback loops",
    summaryAr: "العالم يتغير تحت النموذج: بيانات تنزاح وعلاقات تتبدل وتنبؤات النموذج نفسه تغير المستقبل؛ تكشف الانحراف بأنواعه وتكسر حلقات تغذية راجعة خطرة.",
    summaryEn: "The world changes under the model: data shifts, relationships change, and the model's own predictions alter the future; detect drift types and break dangerous feedback loops.",
    duration: "90 دقيقة",
    source: "https://www.evidentlyai.com/ml-in-production/data-drift",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساس والنشر في هذا الكورس.",
      "موضع الكورس: مراقبة وحوكمة ومشروع ختامي إنتاجي.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and deployment units of this course.",
      "Course placement: monitoring, governance, and a production capstone.",
    ],
    objectivesAr: [
      "التمييز بين انحراف بيانات ومفهوم وتسميات.",
      "قياس انزياح توزيع بمقارنة مرجعية وحالية.",
      "فهم حلقة تغذية راجعة من قرارات النموذج.",
      "اختيار رد: تحقيق أو إعادة تدريب أو عودة.",
      "تجنب إعادة تدريب أعمى على بيانات ملوثة بقراراتك.",
    ],
    objectivesEn: [
      "Distinguish data, concept, and label drift.",
      "Measure distribution shift comparing reference and current.",
      "Understand feedback loops from model decisions.",
      "Choose response: investigate, retrain, or rollback.",
      "Avoid blind retraining on data polluted by your decisions.",
    ],
    explanationAr: [
      "انحراف البيانات (Data Drift) تغير توزيع المدخلات: عملاء جدد أصغر سنًا أو حملة جلبت فئة مختلفة. انحراف المفهوم (Concept Drift) تغير العلاقة نفسها: الزيارات القليلة لم تعد تعني مغادرة بعد إطلاق تطبيق جوال. انحراف التسميات تغير نسبة المغادرين ذاتها.",
      "الكشف يقارن نافذة حالية بمرجعية تدريب: متوسطات ونسب ومقاييس انزياح كـPSI واختبارات إحصائية، بعتبات معايرة على تذبذب طبيعي. انحراف بلا أثر أداء قد يكون حميدًا؛ ربطه بالأداء والعمل قبل الذعر.",
      "حلقة التغذية الراجعة (Feedback Loop): نموذج يمنح خصومات للمعرضين فيبقون، فتتعلم إعادة التدريب أن المعرضين لا يغادرون، فيتوقف الخصم فيغادرون. قرارات النموذج لوثت بيانات مستقبله؛ سجل القرار والتدخل مع كل مثال.",
      "الرد متدرج: تحقيق مصدر أولًا (عطل بيانات يشبه الانحراف)، ثم تقييم أداء فعلي، ثم إعادة تدريب ببيانات حديثة نظيفة أو عودة. إعادة تدريب تلقائية على أي انحراف قد تتعلم العطل نفسه.",
    ],
    explanationEn: [
      "Data drift is input distribution change: younger new customers or a campaign bringing a different segment. Concept drift is the relationship itself changing: low visits no longer mean churn after a mobile app launch. Label drift is the churner ratio itself changing.",
      "Detection compares a current window with the training reference: means, ratios, shift measures like PSI and statistical tests, thresholds calibrated on natural variation. Drift without performance impact may be benign; tie it to performance and business before panic.",
      "Feedback loop: the model grants discounts to at-risk customers who stay, retraining learns at-risk customers never leave, discounts stop, they leave. Model decisions polluted its future data; log decision and intervention with every example.",
      "Response is graduated: investigate source first (data failure mimics drift), then evaluate actual performance, then retrain on clean recent data or roll back. Automatic retraining on any drift may learn the failure itself.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) متوسط إنفاق مرجعي وقت التدريب 120.",
          "(2) متوسط إنفاق اليوم 65 فقط.",
          "(3) نحسب الانزياح النسبي.",
          "(4) انزياح 46% ضخم يستحق تحقيق مصدر قبل أي إعادة تدريب. جرّب متوسطًا حاليًا 115 ولاحظ انزياحًا طبيعيًا صغيرًا.",
        ], en: [
          "(1) Reference spend average at training time is 120.",
          "(2) Today's spend average is only 65.",
          "(3) Compute relative shift.",
          "(4) A huge 46% shift deserves source investigation before any retraining. Try current average 115 and see small natural shift.",
        ] },
        code: {
          language: "python",
          snippet: "ref_avg = 120\ncur_avg = 65\nshift = abs(cur_avg - ref_avg) / ref_avg\nprint(f\"spend shift: {shift:.0%}\")",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "spend shift: 46%",
        },
      },
      {
        title: { ar: "قياس انزياح وربطه بالأداء قبل الرد", en: "Measuring shift and tying it to performance before responding" },
        paragraphs: { ar: [
          "احسب انزياح كل ميزة ونسبة تنبؤات الخطر أسبوعيًا، واعرضها بجانب أداء فعلي متأخر ومقاييس عمل. انحراف ميزة هامشية بلا أثر أداء يراقب؛ انحراف ميزة جوهرية مع تدهور أداء يستدعي خطة إعادة تدريب.",
          "وثق التدخلات: من حصل على خصم بقرار النموذج ومتى. بيانات إعادة التدريب بلا عمود تدخل تعلم النموذج أن الخطر لا يتحقق أبدًا.",
        ], en: [
          "Compute each feature's shift and at-risk prediction rate weekly, displayed beside delayed actual performance and business metrics. Marginal-feature drift without performance impact is watched; core-feature drift with degrading performance triggers a retraining plan.",
          "Document interventions: who got a model-decided discount and when. Retraining data without an intervention column teaches the model risk never materializes.",
        ] },
        code: {
          language: "python",
          snippet: "def psi_bucket(ref_share, cur_share):\n    import math\n    return (cur_share - ref_share) * math.log(cur_share / ref_share)\n\nprint(round(psi_bucket(0.2, 0.45), 3))",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "0.203",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["مدخلات انزاحت", "انحراف بيانات", "تحقيق مصدر وحملة"], cellsEn: ["Inputs shifted", "Data drift", "Investigate source and campaigns"] },
            { cellsAr: ["علاقة تغيرت", "انحراف مفهوم", "إعادة تدريب حديثة"], cellsEn: ["Relationship changed", "Concept drift", "Retrain on recent data"] },
            { cellsAr: ["قرارات لوثت البيانات", "حلقة تغذية راجعة", "سجل تدخل وتصميم تجربة"], cellsEn: ["Decisions polluted data", "Feedback loop", "Intervention logging, experiment design"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: إعادة تدريب على عطل", en: "Warning: Retraining on a failure" },
          body: { ar: "يتعلم النموذج بيانات فاسدة ويكرسها.", en: "Model learns corrupt data and entrenches it." },
        },
      },
      {
        title: {
          ar: "انحراف مدخل ومفهوم ونتائج تغذية راجعة بزمن",
          en: "Input drift, concept drift, and feedback outcomes over time",
        },
        paragraphs: {
          ar: [
            "انحراف مدخل تغير توزيع بيانات إنتاج عن تدريب كمستخدمين جدد أو موسم، وانحراف مفهوم تغير علاقة مدخل بنتيجة كسلوك شراء بعد أزمة. في الكود مقارنة متوسط ميزة تدريب وإنتاج بنسبة تغير؛ عتبة تنبيه بسياق حجم عينة وأثر أداء، لا كل تغير صغير إعادة تدريب. وحلقة تغذية راجعة تجمع نتائج حقيقية متأخرة وتربطها تنبؤات فتقيس أداء فعليًا بشرائح وزمن.",
            "وسبب انحراف يشخص قبل علاج: خطأ جمع بيانات يصلح مصدرًا لا إعادة تدريب على فساد، وتغير عالم حقيقي ببيانات حديثة موثوقة يعيد تدريبًا ببوابات. وحذر حلقة تغذية منحازة: نموذج يوصي فيؤثر بيانات مستقبلية تؤكد نفسه. انحراف مراقب بنتائج واقعية يبقي نموذجًا حيًا صادقًا مع عالم متغير.",
          ],
          en: [
            "Input drift is production data distribution changing from training like new users or a season, and concept drift is the input-outcome relationship changing like purchase behavior after a crisis. The code compares a feature mean in training and production by change ratio; an alert threshold with sample-size and performance-effect context, not every small change retraining. A feedback loop collects delayed real outcomes and links them to predictions, measuring actual performance by slices and time.",
            "Drift cause is diagnosed before treatment: a data-collection error fixes the source, not retraining on corruption, and real world change with trusted recent data retrains with gates. Beware a biased feedback loop: a model recommends, affecting future data confirming itself. Drift monitored with real outcomes keeps a model honestly alive with a changing world.",
          ],
        },
        code: {
          language: "python",
          snippet: "train_mean, prod_mean = 35.0, 44.0  # average user age\nchange = (prod_mean - train_mean) / train_mean\nprint(f\"feature mean train {train_mean} -> prod {prod_mean}\")\nprint(f\"relative change: {change:+.0%}\")\nprint(\"action:\", \"investigate drift\" if abs(change) > 0.15 else \"monitor\")",
          explanation: {
            ar: "تغير متوسط ميزة إنتاج 26% عن تدريب يتجاوز عتبة فيستدعي تحقيق انحراف قبل إعادة تدريب عمياء.",
            en: "A production feature mean changing 26% from training exceeds a threshold, calling drift investigation before blind retraining.",
          },
          expectedOutput: "feature mean train 35.0 -> prod 44.0\nrelative change: +26%\naction: investigate drift",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "إعادة تدريب على عطل", en: "Retraining on a failure" },
        body: { ar: "يتعلم النموذج بيانات فاسدة ويكرسها.", en: "Model learns corrupt data and entrenches it." },
      },
      {
        kind: "warning",
        title: { ar: "ذعر من كل انحراف", en: "Panic at any drift" },
        body: { ar: "انحراف حميد بلا أثر أداء لا يستدعي طارئًا.", en: "Benign drift without performance impact is no emergency." },
      },
      {
        kind: "warning",
        title: { ar: "تجاهل التدخلات", en: "Ignoring interventions" },
        body: { ar: "حلقة تغذية تعلم أن الخطر لا يتحقق.", en: "Feedback loop teaches risk never materializes." },
      },
    ],
    exercises: [
      {
        title: { ar: "انزياح نسبي", en: "Relative shift" },
        prompt: { ar: "متوسط زيارات مرجعي 8 وحالي 5: احسب الانزياح.", en: "Reference visits average 8, current 5: compute shift." },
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
          code: "print(abs(5-8)/8)  # 0.375",
          explanation: { ar: "انزياح 37.5% يستحق تحقيقًا وربطًا بالأداء.", en: "37.5% shift deserves investigation and performance tie-in." },
        },
      },
      {
        title: { ar: "صنف الانحراف", en: "Classify drift" },
        prompt: { ar: "تطبيق جوال جعل قلة زيارات الموقع لا تعني مغادرة. النوع؟", en: "Mobile app made low website visits not mean churn. Type?" },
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
          code: "# concept drift: relationship changed",
          explanation: { ar: "انحراف مفهوم لأن العلاقة نفسها تغيرت.", en: "Concept drift because the relationship itself changed." },
        },
      },
    ],
    takeawaysAr: [
      "التمييز بين انحراف بيانات ومفهوم وتسميات.",
      "قياس انزياح توزيع بمقارنة مرجعية وحالية.",
      "فهم حلقة تغذية راجعة من قرارات النموذج.",
      "اختيار رد: تحقيق أو إعادة تدريب أو عودة.",
    ],
    takeawaysEn: [
      "Distinguish data, concept, and label drift.",
      "Measure distribution shift comparing reference and current.",
      "Understand feedback loops from model decisions.",
      "Choose response: investigate, retrain, or rollback.",
    ],
    glossary: [
      { term: "Data Drift", termAr: "انحراف البيانات", definition: { ar: "تغير توزيع المدخلات عن زمن التدريب.", en: "Input distribution changing from training time." } },
      { term: "Concept Drift", termAr: "انحراف المفهوم", definition: { ar: "تغير العلاقة بين المدخلات والهدف.", en: "Relationship between inputs and target changing." } },
      { term: "Feedback Loop", termAr: "حلقة التغذية الراجعة", definition: { ar: "قرارات النموذج تغير بيانات مستقبله وتدريبه.", en: "Model decisions altering its future data and training." } },
      { term: "PSI", termAr: "مؤشر استقرار السكان", definition: { ar: "مقياس انزياح توزيع بين مرجعي وحالي.", en: "Distribution shift measure between reference and current." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Drift and feedback loops\nref_avg = 120\ncur_avg = 65\nshift = abs(cur_avg - ref_avg) / ref_avg\nprint(f\"spend shift: {shift:.0%}\")",
    quiz: [
      {
        questionAr: "حملة جلبت عملاء أصغر فانزاح توزيع العمر والأداء ثابت. الرد الأنسب؟",
        questionEn: "Campaign brought younger customers, age distribution shifted, performance stable. Best response?",
        optionsAr: ["مراقبة موثقة بلا طارئ", "عودة فورية", "حذف النموذج", "إيقاف الحملة"],
        optionsEn: ["Documented watching, no emergency", "Immediate rollback", "Delete model", "Stop campaign"],
        answer: 0,
        explanationAr: "انحراف بلا أثر أداء قد يكون حميدًا ويراقب.",
        explanationEn: "Drift without performance impact may be benign and is watched.",
      },
      {
        questionAr: "خصومات النموذج أبقت المعرضين فتعلمت إعادة التدريب أنهم لا يغادرون. الظاهرة؟",
        questionEn: "Model discounts kept at-risk customers, retraining learned they never leave. Phenomenon?",
        optionsAr: ["انحراف تسميات فقط", "حلقة تغذية راجعة", "عطل حاوية", "زمن استجابة"],
        optionsEn: ["Label drift only", "Feedback loop", "Container failure", "Latency"],
        answer: 1,
        explanationAr: "قرارات النموذج لوثت بيانات مستقبله.",
        explanationEn: "Model decisions polluted its future data.",
      },
      {
        questionAr: "انزياح مفاجئ ضخم بميزة واحدة بيوم واحد. أول خطوة؟",
        questionEn: "Sudden huge shift in one feature in one day. First step?",
        optionsAr: ["إعادة تدريب فورية", "ترقية نموذج", "تحقيق عطل مصدر بيانات", "حذف مراقبة"],
        optionsEn: ["Immediate retrain", "Promote model", "Investigate data source failure", "Delete monitoring"],
        answer: 2,
        explanationAr: "عطل المصدر يشبه الانحراف ويجب استبعاده أولًا.",
        explanationEn: "Source failure mimics drift and must be excluded first.",
      },
      {
        questionAr: "علاقة الزيارات بالمغادرة انعكست بعد إطلاق تطبيق. النوع؟",
        questionEn: "Visits-churn relationship reversed after app launch. Type?",
        optionsAr: ["انحراف بيانات فقط", "عطل شبكة", "وسم صورة", "انحراف مفهوم"],
        optionsEn: ["Data drift only", "Network failure", "Image tag", "Concept drift"],
        answer: 3,
        explanationAr: "العلاقة نفسها تغيرت لا التوزيع فقط.",
        explanationEn: "The relationship itself changed, not only distribution.",
      },
    ],
  },
  {
    slug: "mlops-retraining-scheduling",
    titleAr: "إعادة التدريب والجدولة: متى وكيف بأمان؟ (Retraining & Scheduling)",
    titleEn: "Retraining and scheduling: when and how, safely",
    summaryAr: "تقرر إعادة التدريب بمحفزات مبررة: جدولة دورية أو انحراف مؤثر أو بيانات جديدة كافية، وتمر كل إعادة ببوابات مقارنة بالبطل قبل أي ترقية.",
    summaryEn: "Decide retraining by justified triggers: periodic schedule, impactful drift, or enough new data, with every retrain passing champion-comparison gates before any promotion.",
    duration: "80 دقيقة",
    source: "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساس والنشر في هذا الكورس.",
      "موضع الكورس: مراقبة وحوكمة ومشروع ختامي إنتاجي.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and deployment units of this course.",
      "Course placement: monitoring, governance, and a production capstone.",
    ],
    objectivesAr: [
      "اختيار محفز إعادة تدريب مناسب للمخاطر.",
      "تحديد نافذة بيانات تدريب حديثة متوازنة.",
      "مقارنة المرشح بالبطل على اختبار حديث ثابت.",
      "جدولة آمنة بلا تداخل تشغيلات.",
      "توثيق قرار عدم الترقية أيضًا.",
    ],
    objectivesEn: [
      "Choose a retraining trigger fitting the risk.",
      "Set a balanced recent training data window.",
      "Compare candidate with champion on a fixed recent test.",
      "Schedule safely without overlapping runs.",
      "Document no-promotion decisions too.",
    ],
    explanationAr: [
      "محفزات إعادة التدريب: زمني دوري لنماذج سريعة التغير، أو انحراف مؤثر بالأداء، أو تراكم بيانات جديدة كافية، أو تغير منتج جوهري. محفز بلا مبرر يهدر حسابًا ويخاطر بترقيات ضجيج.",
      "نافذة البيانات قرار: حديثة جدًا صغيرة ومتقلبة، وقديمة واسعة تحمل عالمًا منتهيًا. نافذة منزلقة (Sliding Window) بوزن أعلى للأحدث توازن الاستقرار والحداثة، وتوثق مع كل تشغيل.",
      "المرشح الجديد يقارن بالبطل على مجموعة اختبار حديثة ثابتة لم يتدرب عليها أي منهما، بهامش تفوق معلن وفحوص شرائح وعدالة. تعادل أو تراجع يعني بقاء البطل وتوثيق القرار، لا ترقية لمجرد حداثة النموذج.",
      "الجدولة الآمنة: قفل يمنع تشغيلين متداخلين، مهلة زمنية، تنبيه فشل، وموارد حسابية بسقف تكلفة. خط إعادة تدريب صامت الفشل يعني نموذجًا يتقادم دون أن يعلم أحد.",
    ],
    explanationEn: [
      "Retraining triggers: periodic for fast-changing models, performance-impacting drift, enough accumulated new data, or major product change. An unjustified trigger wastes compute and risks noise promotions.",
      "Data window is a decision: too recent is small and volatile; too old carries a dead world. A sliding window weighting recent data balances stability and freshness, documented with each run.",
      "The new candidate compares with the champion on a fixed recent test set neither trained on, with declared superiority margin and slice and fairness checks. Tie or regression means champion stays and decision is documented, no promotion for mere newness.",
      "Safe scheduling: a lock preventing overlapping runs, timeout, failure alert, and compute cost ceiling. A silently failing retraining pipeline means a model aging with nobody knowing.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) استدعاء البطل الحالي 0.78.",
          "(2) استدعاء المرشح الجديد 0.795، أفضل ظاهريًا.",
          "(3) هامش تفوق مطلوب 0.02 لمنع ضجيج القياس.",
          "(4) المرشح لم يتجاوز الهامش فيبقى البطل. ارفع المرشح إلى 0.81 ولاحظ انقلاب القرار.",
        ], en: [
          "(1) Current champion recall is 0.78.",
          "(2) New candidate recall 0.795, apparently better.",
          "(3) Required superiority margin 0.02 against measurement noise.",
          "(4) Candidate misses the margin, champion stays. Raise candidate to 0.81 and watch the decision flip.",
        ] },
        code: {
          language: "python",
          snippet: "champion_recall = 0.78\ncandidate_recall = 0.795\nmargin = 0.02\nprint(\"promote\" if candidate_recall >= champion_recall + margin else \"keep champion\")",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "keep champion",
        },
      },
      {
        title: { ar: "جدولة محكومة وقرار موثق في الحالتين", en: "Governed scheduling and documented decision either way" },
        paragraphs: { ar: [
          "شغل إعادة التدريب بجدولة أسبوعية مثلًا مع قفل ومهلة وتنبيه، واخرج بتقرير مقارنة واحد: مقاييس بطل ومرشح وشرائح وقرار وسبب. التقرير يحفظ سواء رقّيت أم لا.",
          "راجع المحفز دوريًا: نموذج مستقر قد يحتاج إعادة ربع سنوية لا أسبوعية، ونموذج احتيال قد يحتاج يومية. التكرار يتبع سرعة تغير العالم والمخاطر لا العادة.",
        ], en: [
          "Run retraining on a weekly schedule, say, with lock, timeout, and alert, emitting one comparison report: champion and candidate metrics, slices, decision, reason. The report is kept whether you promoted or not.",
          "Review the trigger periodically: a stable model may need quarterly retraining, a fraud model daily. Frequency follows world-change speed and risk, not habit.",
        ] },
        code: {
          language: "python",
          snippet: "# cron: weekly retrain, Mondays 03:00, single instance\n0 3 * * 1 flock -n /tmp/retrain.lock python -m src.retrain --window-days 180",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "candidate recall=0.795 champion=0.780 decision=keep",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["عالم سريع التغير", "جدولة متقاربة", "احتيال وأسعار"], cellsEn: ["Fast-changing world", "Frequent schedule", "Fraud and pricing"] },
            { cellsAr: ["عالم مستقر", "جدولة متباعدة", "مخاطر ضجيج أقل"], cellsEn: ["Stable world", "Infrequent schedule", "Less noise risk"] },
            { cellsAr: ["انحراف مؤثر مفاجئ", "إعادة عند الطلب بتحقيق", "بعد استبعاد عطل مصدر"], cellsEn: ["Sudden impactful drift", "On-demand retrain with investigation", "After excluding source failure"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: ترقية لمجرد الحداثة", en: "Warning: Promotion for mere newness" },
          body: { ar: "نموذج أحدث أسوأ يخدم العملاء.", en: "A newer worse model serves customers." },
        },
      },
      {
        title: {
          ar: "إعادة تدريب بمحفز وبوابة وبيانات حديثة موثوقة",
          en: "Retraining by trigger, gate, and trusted recent data",
        },
        paragraphs: {
          ar: [
            "إعادة تدريب بمحفزات: جدول زمني، أو انحراف وأداء متدهور، أو بيانات جديدة كافية، أو تغير منتج. كل إعادة خط كامل بتحقق بيانات وتقييم مقارنة إنتاج حالي وشرائح وكناري، لا استبدال آلي أعمى. في الكود قرار إعادة بزمن وانحراف وأداء؛ بيانات حديثة بوزن ونافذة توازن حداثة وحجم، وحذر تسرب نتائج لم تنضج بعد. وكلفة تدريب وموارد تجدول خارج ذروة.",
            "وفشل إعادة تدريب يبقي إنتاجًا حاليًا ويصعد تنبيهًا قبل تقادم خطر. وسجل كل إعادة ببيانات ومقاييس وقرار ترقية أو رفض. وتيرة إعادة بحسب سرعة تغير عالم وكلفة ومخاطرة، لا تقويم موحد كل نماذج. إعادة تدريب منضبطة تجدد نموذجًا بأدلة، ومتسرعة قد تستبدل مستقرًا بأسوأ صامت.",
          ],
          en: [
            "Retraining by triggers: a time schedule, drift and degrading performance, sufficient new data, or product change. Each retraining is a full pipeline with data validation, evaluation comparing current production and slices, and canary, not blind automatic replacement. The code shows a retraining decision by time, drift, and performance; recent data with weight and window balancing freshness and volume, and caution with outcomes not yet matured leaking. Training cost and resources scheduled off-peak.",
            "Retraining failure keeps current production and escalates an alert before dangerous staleness. Logging each retraining with data, metrics, and promotion or rejection decision. Retraining frequency by world-change speed, cost, and risk, not a unified calendar for all models. Disciplined retraining renews a model with evidence, and hasty retraining may replace a stable one with a silently worse one.",
          ],
        },
        code: {
          language: "python",
          snippet: "days_since_train, drift, f1_drop = 21, 0.26, 0.04\ntrigger = days_since_train >= 30 or drift > 0.15 or f1_drop > 0.03\nprint(\"days\", days_since_train, \"drift\", drift, \"f1 drop\", f1_drop)\nprint(\"retrain:\", trigger, \"(then evaluate gate + canary, never auto-swap)\")",
          explanation: {
            ar: "محفزات زمن وانحراف وهبوط أداء تقرر إعادة تدريب، ثم بوابة تقييم وكناري قبل أي استبدال إنتاج.",
            en: "Time, drift, and performance-drop triggers decide retraining, then an evaluation gate and canary before any production replacement.",
          },
          expectedOutput: "days 21 drift 0.26 f1 drop 0.04\nretrain: True (then evaluate gate + canary, never auto-swap)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "ترقية لمجرد الحداثة", en: "Promotion for mere newness" },
        body: { ar: "نموذج أحدث أسوأ يخدم العملاء.", en: "A newer worse model serves customers." },
      },
      {
        kind: "warning",
        title: { ar: "تشغيلات متداخلة", en: "Overlapping runs" },
        body: { ar: "موارد متنازعة ومخرجات متصارعة.", en: "Contended resources and conflicting outputs." },
      },
      {
        kind: "warning",
        title: { ar: "فشل جدولة صامت", en: "Silent schedule failure" },
        body: { ar: "نموذج يتقادم ولا أحد يعلم.", en: "Model ages with nobody knowing." },
      },
    ],
    exercises: [
      {
        title: { ar: "قرار هامش", en: "Margin decision" },
        prompt: { ar: "بطل 0.80 ومرشح 0.83 وهامش 0.02: القرار؟", en: "Champion 0.80, candidate 0.83, margin 0.02: decision?" },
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
          code: "print('promote' if 0.83 >= 0.82 else 'keep')  # promote",
          explanation: { ar: "تجاوز الهامش فيرقّى بعد بقية الفحوص.", en: "Margin beaten, promote after remaining checks." },
        },
      },
      {
        title: { ar: "قفل تشغيل", en: "Run lock" },
        prompt: { ar: "اشرح بجملة فائدة قفل إعادة التدريب.", en: "Explain in one sentence the retraining lock benefit." },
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
          code: "# prevents overlapping runs corrupting outputs",
          explanation: { ar: "يمنع تداخل تشغيلين يفسد المخرجات والموارد.", en: "Prevents overlapping runs corrupting outputs and resources." },
        },
      },
    ],
    takeawaysAr: [
      "اختيار محفز إعادة تدريب مناسب للمخاطر.",
      "تحديد نافذة بيانات تدريب حديثة متوازنة.",
      "مقارنة المرشح بالبطل على اختبار حديث ثابت.",
      "جدولة آمنة بلا تداخل تشغيلات.",
    ],
    takeawaysEn: [
      "Choose a retraining trigger fitting the risk.",
      "Set a balanced recent training data window.",
      "Compare candidate with champion on a fixed recent test.",
      "Schedule safely without overlapping runs.",
    ],
    glossary: [
      { term: "Retraining Trigger", termAr: "محفز إعادة التدريب", definition: { ar: "شرط مبرر لبدء إعادة تدريب النموذج.", en: "Justified condition starting model retraining." } },
      { term: "Sliding Window", termAr: "النافذة المنزلقة", definition: { ar: "بيانات حديثة متحركة بوزن أعلى للأحدث.", en: "Moving recent data weighted toward newest." } },
      { term: "Champion Comparison", termAr: "مقارنة البطل", definition: { ar: "مواجهة المرشح بالحالي على اختبار ثابت بهامش.", en: "Candidate versus current on fixed test with margin." } },
      { term: "Schedule Lock", termAr: "قفل الجدولة", definition: { ar: "منع تشغيلين متداخلين للخط نفسه.", en: "Preventing overlapping runs of the same pipeline." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Retraining and scheduling: when and how, safely\nchampion_recall = 0.78\ncandidate_recall = 0.795\nmargin = 0.02\nprint(\"promote\" if candidate_recall >= champion_recall + margin else \"keep champion\")",
    quiz: [
      {
        questionAr: "مرشح أفضل من البطل بـ0.005 وهامش مطلوب 0.02. القرار؟",
        questionEn: "Candidate beats champion by 0.005, required margin 0.02. Decision?",
        optionsAr: ["بقاء البطل وتوثيق القرار", "ترقية فورية", "حذف البطل", "إخفاء المقارنة"],
        optionsEn: ["Champion stays, decision documented", "Immediate promotion", "Delete champion", "Hide comparison"],
        answer: 0,
        explanationAr: "فرق دون الهامش ضجيج قياس لا تحسن مثبت.",
        explanationEn: "Below-margin difference is measurement noise, not proven improvement.",
      },
      {
        questionAr: "خط إعادة تدريب فشل صامتًا ثلاثة أسابيع. الخلل التشغيلي؟",
        questionEn: "Retraining pipeline failed silently for three weeks. Operational flaw?",
        optionsAr: ["النموذج قديم فقط", "غياب تنبيه فشل ومراقبة جدولة", "الجدولة أسبوعية", "البيانات حديثة"],
        optionsEn: ["Model merely old", "Missing failure alert and schedule monitoring", "Weekly schedule", "Data is recent"],
        answer: 1,
        explanationAr: "فشل صامت يعني تقادمًا بلا علم أحد.",
        explanationEn: "Silent failure means aging with nobody knowing.",
      },
      {
        questionAr: "نافذة تدريب من خمس سنوات لنموذج سلوك سريع التغير. المشكلة؟",
        questionEn: "Five-year training window for fast-changing behavior model. Problem?",
        optionsAr: ["بيانات كثيرة دائمًا أفضل", "نافذة مثالية", "عالم منتهي يطغى على الحاضر", "لا مشكلة"],
        optionsEn: ["More data always better", "Perfect window", "Dead world outweighs present", "No problem"],
        answer: 2,
        explanationAr: "النافذة توازن حداثة واستقرار بحسب سرعة التغير.",
        explanationEn: "Window balances freshness and stability by change speed.",
      },
      {
        questionAr: "محفز إعادة تدريب أنسب لنموذج احتيال سريع التطور؟",
        questionEn: "Best retraining trigger for fast-evolving fraud model?",
        optionsAr: ["سنوي فقط", "عند الشكوى فقط", "أبدًا", "جدولة متقاربة مع بوابات صارمة"],
        optionsEn: ["Yearly only", "Only on complaint", "Never", "Frequent schedule with strict gates"],
        answer: 3,
        explanationAr: "سرعة تغير العالم والمخاطر تحدد التكرار.",
        explanationEn: "World-change speed and risk set frequency.",
      },
    ],
  },
  {
    slug: "mlops-security-privacy-supply-chain",
    titleAr: "أمن النماذج والخصوصية وسلسلة الإمداد (Security, Privacy & Supply Chain)",
    titleEn: "Model security, privacy, and supply chain",
    summaryAr: "تحمي النموذج وبياناته وخط إنتاجه: مدخلات عدائية وتسريب بيانات وتسميم تدريب وملفات نموذج خطرة وتبعيات مخترقة، بدفاعات عملية متدرجة.",
    summaryEn: "Protect the model, its data, and its production pipeline: adversarial inputs, data leakage, training poisoning, dangerous model files, and compromised dependencies, with graduated practical defenses.",
    duration: "90 دقيقة",
    source: "https://owasp.org/www-project-machine-learning-security-top-10/",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساس والنشر في هذا الكورس.",
      "موضع الكورس: مراقبة وحوكمة ومشروع ختامي إنتاجي.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and deployment units of this course.",
      "Course placement: monitoring, governance, and a production capstone.",
    ],
    objectivesAr: [
      "تمييز هجمات المدخلات والتسميم والاستخراج.",
      "حماية ملفات النموذج ورفض صيغ تنفيذية مجهولة.",
      "تقليل بيانات شخصية وتطبيق أقل صلاحية.",
      "فحص تبعيات وصور وتوقيع مخرجات الخط.",
      "تصميم حدود معدل ومصادقة لواجهة التنبؤ.",
    ],
    objectivesEn: [
      "Distinguish input, poisoning, and extraction attacks.",
      "Protect model files and reject unknown executable formats.",
      "Minimize personal data and apply least privilege.",
      "Scan dependencies and images and sign pipeline outputs.",
      "Design rate limits and authentication for the prediction API.",
    ],
    explanationAr: [
      "هجمات المدخلات العدائية (Adversarial Inputs) تلاعب صغير بالميزات يقلب التنبؤ، وهجمات الاستخراج (Extraction) استعلامات كثيفة تسرق سلوك النموذج، وتسميم التدريب (Poisoning) بيانات خبيثة تعلم النموذج بابًا خلفيًا. كل هجوم دفاعه مختلف.",
      "ملفات النموذج بصيغ تنفيذية كـpickle قد تنفذ كودًا عند التحميل؛ لا تحمل إلا من سجل موثوق موقّع، وفضل صيغًا آمنة كـONNX أو safetensors عند الإمكان. نموذج من بريد مجهول برنامج مشبوه لا ملف بيانات.",
      "الخصوصية بتقليل البيانات (Data Minimization): اجمع ما تحتاجه الميزة فقط، واخفِ المعرفات، وحدد احتفاظًا وحذفًا، وطبق أقل صلاحية (Least Privilege) على من يقرأ البيانات والنماذج. النموذج نفسه قد يحفظ بيانات تدريب حساسة ويتسرب عبر استعلامات ذكية.",
      "سلسلة إمداد البرمجيات (Supply Chain): تبعيات مثبتة ومفحوصة ثغرات، صور موقعة، وقائمة مكونات (SBOM). اختراق مكتبة واحدة قد يزرع بابًا خلفيًا في كل نموذج يبنيه الخط.",
    ],
    explanationEn: [
      "Adversarial inputs are small feature manipulations flipping predictions; extraction attacks use dense queries to steal model behavior; training poisoning plants malicious data teaching a backdoor. Each attack has a different defense.",
      "Executable-format model files like pickle can run code on load; load only from a trusted signed registry, prefer safe formats like ONNX or safetensors when possible. A model from unknown email is suspicious software, not a data file.",
      "Privacy through data minimization: collect only what features need, mask identifiers, bound retention and deletion, apply least privilege to data and model readers. The model itself may memorize sensitive training data leaking via clever queries.",
      "Software supply chain: pinned vulnerability-scanned dependencies, signed images, and a bill of materials (SBOM). One compromised library can plant a backdoor in every model the pipeline builds.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) دالة حد معدل: طلبات مسموحة حتى حد معين.",
          "(2) فوق الحد نرفض بلطف بدل خدمة استعلامات استخراج كثيفة.",
          "(3-4) أربعون طلبًا مقبول وخمسة آلاف مرفوض. حدود المعدل مع مصادقة تجعل سرقة سلوك النموذج أصعب وأبطأ وقابلة للكشف.",
        ], en: [
          "(1) Rate-limit function: requests allowed up to a bound.",
          "(2) Above the bound we politely refuse instead of serving dense extraction queries.",
          "(3-4) Forty requests pass, five thousand are refused. Rate limits with authentication make model-behavior theft harder, slower, detectable.",
        ] },
        code: {
          language: "python",
          snippet: "def check_request(n_requests, limit=100):\n    return \"ok\" if n_requests <= limit else \"rate_limited\"\n\nprint(check_request(40))\nprint(check_request(5000))",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "ok\nrate_limited",
        },
      },
      {
        title: { ar: "دفاعات متدرجة لواجهة وخط ونموذج", en: "Graduated defenses for API, pipeline, and model" },
        paragraphs: { ar: [
          "واجهة التنبؤ: مصادقة وحد معدل وتحقق نطاقات وسجل استعلامات شاذة. الخط: تبعيات مثبتة مفحوصة وتوقيع صور ونماذج وصلاحيات محدودة. البيانات: تقليل وتخفيه واحتفاظ محدد وتدقيق وصول.",
          "اختبر دفاعك بتمرين هجوم آمن داخلي: استعلامات استخراج محاكاة ومدخلات عدائية على نسخة اختبار، ووثق ما كشف وما أصلح.",
        ], en: [
          "Prediction API: authentication, rate limits, range validation, anomalous-query logging. Pipeline: pinned scanned dependencies, signed images and models, limited permissions. Data: minimization, masking, bounded retention, access auditing.",
          "Test defenses with a safe internal attack exercise: simulated extraction queries and adversarial inputs on a test copy, documenting what was revealed and fixed.",
        ] },
        code: {
          language: "python",
          snippet: "# verify model artifact signature before load\n# cosign verify-blob --key cosign.pub --signature model.sig model.onnx\n# load only from trusted registry, safe format preferred\nprint(\"signature verified, loading model.onnx\")",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "signature verified, loading model.onnx",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["استعلامات كثيفة شاذة", "حد معدل ومصادقة", "إبطاء استخراج وكشفه"], cellsEn: ["Dense anomalous queries", "Rate limit and authentication", "Slow and detect extraction"] },
            { cellsAr: ["ملف نموذج مجهول", "رفض أو صيغة آمنة موقعة", "منع تنفيذ كود خبيث"], cellsEn: ["Unknown model file", "Reject or signed safe format", "Prevent malicious code execution"] },
            { cellsAr: ["تبعية مخترقة", "تثبيت وفحص وتوقيع", "سلامة سلسلة الإمداد"], cellsEn: ["Compromised dependency", "Pin, scan, sign", "Supply-chain integrity"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: تحميل pickle مجهول", en: "Warning: Loading unknown pickle" },
          body: { ar: "تنفيذ كود مهاجم بصلاحيات الخدمة.", en: "Attacker code execution with service privileges." },
        },
      },
      {
        title: {
          ar: "نموذج وبيانات واعتماديات بسلسلة إمداد محروسة",
          en: "Model, data, and dependencies with a guarded supply chain",
        },
        paragraphs: {
          ar: [
            "أمن نموذج هجمات مدخل عدائي وسرقة نموذج باستعلامات كثيرة وتسميم بيانات تدريب وتسرب بيانات حساسة من تنبؤات وسجلات. خصوصية بتقليل بيانات وحذف معرّفات وصلاحيات واحتفاظ وموافقة غرض. في الكود فحص اعتماديات وحد معدل خدمة؛ سلسلة إمداد بصور ومكتبات موقعة ومفحوصة ومصدر آثار نموذج. وسر نموذج وبيانات تدريب بصلاحيات ضيقة وتدقيق وصول.",
            "واختبار إساءة استخدام بمدخلات متطرفة واستخراج معلومات، وحدود ثقة وتنبيه أنماط استعلام غريبة. وبيانات تدريب بمصدر وترخيص وموافقة، فبيانات مسروقة أو بلا حق خطر قانوني وأخلاقي. وحادثة نموذج بخطة إيقاف وتراجع وإشعار. أمن MLOps طبقات بيانات ونموذج وخدمة وسلسلة إمداد، لا جدار API وحده.",
          ],
          en: [
            "Model security covers adversarial input attacks, model theft by many queries, training-data poisoning, and sensitive-data leakage from predictions and logs. Privacy by data minimization, identifier removal, permissions, retention, and purpose consent. In the code, dependency scanning and service rate limiting; a supply chain with signed scanned images and libraries and model-artifact provenance. Model and training-data secrets with narrow permissions and access audit.",
            "Abuse testing with extreme inputs and information extraction, confidence limits, and alerting strange query patterns. Training data with source, license, and consent, because stolen or unentitled data is a legal and ethical danger. A model incident with stop, rollback, and notification plan. MLOps security is data, model, service, and supply-chain layers, not an API wall alone.",
          ],
        },
        code: {
          language: "bash",
          snippet: "# scan dependencies and image before promotion\npip-audit -r requirements.txt\ndocker scout cves churn-model:v12\n# service: rate limit + auth + input schema validation\n# registry: signed artifacts with provenance only",
          explanation: {
            ar: "فحص اعتماديات وصورة قبل ترقية وحد معدل ومصادقة خدمة يحرس سلسلة إمداد نموذج من ثغرة وإساءة.",
            en: "Scanning dependencies and image before promotion with service rate limit and authentication guards the model supply chain from vulnerability and abuse.",
          },
          expectedOutput: "dependency and image scans reported before promotion",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "تحميل pickle مجهول", en: "Loading unknown pickle" },
        body: { ar: "تنفيذ كود مهاجم بصلاحيات الخدمة.", en: "Attacker code execution with service privileges." },
      },
      {
        kind: "warning",
        title: { ar: "بيانات شخصية زائدة", en: "Excess personal data" },
        body: { ar: "سطح تسريب أكبر بلا قيمة نمذجة.", en: "Larger leakage surface with no modeling value." },
      },
      {
        kind: "warning",
        title: { ar: "واجهة تنبؤ مفتوحة", en: "Open prediction API" },
        body: { ar: "استخراج نموذج وإساءة استخدام مجانية.", en: "Model extraction and free abuse." },
      },
    ],
    exercises: [
      {
        title: { ar: "حد معدل", en: "Rate limit" },
        prompt: { ar: "ارفض عميلًا تجاوز 100 طلب بالدقيقة برسالة واضحة.", en: "Reject a client over 100 requests per minute with a clear message." },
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
          code: "print('rate_limited' if 150 > 100 else 'ok')",
          explanation: { ar: "حد واضح يحمي من الاستخراج والإغراق.", en: "Clear limit protects from extraction and flooding." },
        },
      },
      {
        title: { ar: "صيغة آمنة", en: "Safe format" },
        prompt: { ar: "اختر بين pickle مجهول وONNX موقّع من سجلك وعلل.", en: "Choose between unknown pickle and signed ONNX from your registry and justify." },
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
          code: "# signed ONNX: no code execution on load",
          explanation: { ar: "ONNX الموقّع لا ينفذ كودًا عند التحميل ومصدره موثوق.", en: "Signed ONNX executes no code on load and source is trusted." },
        },
      },
    ],
    takeawaysAr: [
      "تمييز هجمات المدخلات والتسميم والاستخراج.",
      "حماية ملفات النموذج ورفض صيغ تنفيذية مجهولة.",
      "تقليل بيانات شخصية وتطبيق أقل صلاحية.",
      "فحص تبعيات وصور وتوقيع مخرجات الخط.",
    ],
    takeawaysEn: [
      "Distinguish input, poisoning, and extraction attacks.",
      "Protect model files and reject unknown executable formats.",
      "Minimize personal data and apply least privilege.",
      "Scan dependencies and images and sign pipeline outputs.",
    ],
    glossary: [
      { term: "Adversarial Input", termAr: "المدخل العدائي", definition: { ar: "تلاعب مقصود بالميزات لقلب تنبؤ النموذج.", en: "Deliberate feature manipulation flipping prediction." } },
      { term: "Poisoning", termAr: "تسميم التدريب", definition: { ar: "بيانات خبيثة تعلم النموذج سلوكًا منحرفًا أو بابًا خلفيًا.", en: "Malicious data teaching deviant behavior or backdoor." } },
      { term: "Data Minimization", termAr: "تقليل البيانات", definition: { ar: "جمع أقل بيانات شخصية لازمة فقط.", en: "Collecting only the minimum necessary personal data." } },
      { term: "SBOM", termAr: "قائمة مكونات البرمجيات", definition: { ar: "جرد تبعيات وإصداراتها لفحص الثغرات.", en: "Inventory of dependencies and versions for vulnerability checks." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Model security, privacy, and supply chain\ndef check_request(n_requests, limit=100):\n    return \"ok\" if n_requests <= limit else \"rate_limited\"\n\nprint(check_request(40))\nprint(check_request(5000))",
    quiz: [
      {
        questionAr: "وصل ملف نموذج pickle من مصدر مجهول لتجربته على خادم الإنتاج. القرار؟",
        questionEn: "Unknown-source pickle model arrived to try on production server. Decision?",
        optionsAr: ["رفض؛ قد ينفذ كودًا عند التحميل", "تحميل فوري", "تحميل ليلًا", "تسميته آمنًا"],
        optionsEn: ["Reject; it may execute code on load", "Load immediately", "Load at night", "Rename it safe"],
        answer: 0,
        explanationAr: "صيغ تنفيذية مجهولة برمجيات مشبوهة لا بيانات.",
        explanationEn: "Unknown executable formats are suspicious software, not data.",
      },
      {
        questionAr: "عميل واحد يرسل ملايين استعلامات تنبؤ منهجية. الهجوم المحتمل؟",
        questionEn: "One client sends millions of systematic prediction queries. Likely attack?",
        optionsAr: ["انحراف مفهوم", "استخراج سلوك النموذج", "عطل حاوية", "تسميم تسميات"],
        optionsEn: ["Concept drift", "Model extraction", "Container failure", "Label poisoning"],
        answer: 1,
        explanationAr: "استعلام كثيف منهجي يسرق سلوك النموذج.",
        explanationEn: "Dense systematic querying steals model behavior.",
      },
      {
        questionAr: "ميزة تحتاج مدينة العميل فقط لكن البيانات تجمع عنوانه الكامل وهاتفه. المبدأ المنتهك؟",
        questionEn: "Feature needs only customer city but data collects full address and phone. Violated principle?",
        optionsAr: ["التوسع التلقائي", "الكناري", "تقليل البيانات", "البذرة الثابتة"],
        optionsEn: ["Autoscaling", "Canary", "Data minimization", "Fixed seed"],
        answer: 2,
        explanationAr: "اجمع أقل بيانات شخصية لازمة فقط.",
        explanationEn: "Collect only minimum necessary personal data.",
      },
      {
        questionAr: "مكتبة شائعة اخترقت في سلسلة الإمداد. دفاعك الاستباقي؟",
        questionEn: "Popular library compromised in supply chain. Proactive defense?",
        optionsAr: ["تحديث أعمى فوري", "حذف الاختبارات", "إخفاء التبعيات", "تثبيت وفحص ثغرات وتوقيع وقائمة مكونات"],
        optionsEn: ["Blind instant update", "Delete tests", "Hide dependencies", "Pinning, vulnerability scan, signing, SBOM"],
        answer: 3,
        explanationAr: "سلامة السلسلة تثبيت وفحص وتوقيع وجرد.",
        explanationEn: "Chain integrity is pinning, scanning, signing, inventory.",
      },
    ],
  },
];
