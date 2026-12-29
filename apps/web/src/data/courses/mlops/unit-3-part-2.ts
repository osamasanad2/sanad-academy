import type { CourseLesson } from "@/data/course-types";

export const mlopsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "mlops-governance-model-cards-fairness",
    titleAr: "الحوكمة وبطاقات النماذج والعدالة (Governance, Model Cards & Fairness)",
    titleEn: "Governance, model cards, and fairness",
    summaryAr: "نموذج يؤثر على الناس يحتاج مساءلة: بطاقة نموذج توثق الغرض والحدود، فحوص عدالة بشرائح، سجل قرارات وتدقيق، وامتثال تنظيمي بحسب المخاطر.",
    summaryEn: "A model affecting people needs accountability: a model card documenting purpose and limits, fairness checks by slices, decision and audit logs, and risk-based regulatory compliance.",
    duration: "80 دقيقة",
    source: "https://arxiv.org/abs/1810.03993",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساس والنشر في هذا الكورس.",
      "موضع الكورس: مراقبة وحوكمة ومشروع ختامي إنتاجي.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and deployment units of this course.",
      "Course placement: monitoring, governance, and a production capstone.",
    ],
    objectivesAr: [
      "كتابة بطاقة نموذج كاملة وصادقة.",
      "قياس عدالة بشرائح وفئات محمية قانونًا.",
      "توثيق قرارات ترقية ورفض وتدقيقها.",
      "تصنيف مخاطر النموذج ومتطلبات امتثاله.",
      "تحديد مالك مسؤول ومسار طعن بشري.",
    ],
    objectivesEn: [
      "Write a complete honest model card.",
      "Measure fairness by slices and legally protected groups.",
      "Document and audit promotion and rejection decisions.",
      "Classify model risk and compliance requirements.",
      "Name an accountable owner and human appeal path.",
    ],
    explanationAr: [
      "بطاقة النموذج (Model Card) وثيقة مرافقة لكل إصدار: الغرض المقصود وغير المقصود، بيانات التدريب وفترتها، مقاييس إجمالية وبشرائح، حدود معروفة، واعتبارات أخلاقية. بطاقة صادقة تمنع استخدام نموذج خارج سياقه.",
      "العدالة (Fairness) قياس أداء وأخطاء بشرائح تشمل فئات محمية كالعمر والجنس والمنطقة بحسب القانون والسياق، لأن دقة إجمالية قد تخفي ضررًا مركزًا. لا توجد صيغة عدالة واحدة؛ اختيار المعيار قرار قانوني وأخلاقي موثق لا تقني فقط.",
      "الحوكمة (Governance) أدوار ومساءلة: مالك نموذج مسؤول، مراجع مستقل للترقيات عالية المخاطر، سجل تدقيق (Audit Log) لكل قرار ووصول بيانات، ومسار طعن بشري لمن تضرر من قرار آلي.",
      "الامتثال بحسب المخاطر: نموذج توصية منتجات غير نموذج ائتمان أو توظيف أو صحة. صنف المخاطر مبكرًا وطبق متطلبات القانون المعمول به في سوقك، واستشر مختصًا قانونيًا عند الشك؛ هذه الدروس تعليمية لا استشارة قانونية.",
    ],
    explanationEn: [
      "A model card accompanies every version: intended and unintended purpose, training data and period, overall and slice metrics, known limits, ethical considerations. An honest card prevents using a model outside its context.",
      "Fairness measures performance and errors by slices including protected groups like age, gender, region per law and context, because overall accuracy can hide concentrated harm. No single fairness formula exists; choosing the criterion is a documented legal and ethical decision, not only technical.",
      "Governance is roles and accountability: a responsible model owner, independent reviewer for high-risk promotions, an audit log of every decision and data access, and a human appeal path for people harmed by automated decisions.",
      "Compliance follows risk: a product-recommendation model differs from credit, hiring, or health. Classify risk early, apply your market's applicable law, and consult a legal specialist when unsure; these lessons are educational, not legal advice.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) دقة شريحتين: عملاء جدد 71% وقدامى 93%.",
          "(2) نحسب فجوة الأداء بين الشريحتين.",
          "(3) فجوة 22 نقطة تستحق تحقيقًا قبل ترقية رغم دقة إجمالية قد تبدو جيدة. أضف شريحة ثالثة ولاحظ تغير الفجوة.",
        ], en: [
          "(1) Two slice accuracies: new customers 71%, old 93%.",
          "(2) Compute the performance gap between slices.",
          "(3) A 22-point gap deserves investigation before promotion despite possibly good overall accuracy. Add a third slice and watch the gap change.",
        ] },
        code: {
          language: "python",
          snippet: "slices = {\"new\": 0.71, \"old\": 0.93}\ngap = max(slices.values()) - min(slices.values())\nprint(\"slice gap:\", round(gap, 2))",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "slice gap: 0.22",
        },
      },
      {
        title: { ar: "بطاقة نموذج من صفحة وسجل قرارات", en: "A one-page model card and decision log" },
        paragraphs: { ar: [
          "بطاقة عملية: اسم وإصدار ومالك، غرض وحدود، بيانات وفترة، مقاييس بشرائح، مخاطر وعدالة، مراقبة وعودة، وتاريخ مراجعة تالية. تحدث مع كل ترقية لا تكتب مرة وتنسى.",
          "سجل القرارات يربط كل ترقية أو رفض بأدلة البوابة والمراجع والتاريخ، فيستطيع مدقق بعد سنة إعادة بناء لماذا يخدم هذا النموذج الناس.",
        ], en: [
          "Practical card: name, version, owner, purpose and limits, data and period, slice metrics, risks and fairness, monitoring and rollback, next review date. Updated with every promotion, not written once and forgotten.",
          "The decision log ties each promotion or rejection to gate evidence, reviewer, and date, so an auditor a year later can reconstruct why this model serves people.",
        ] },
        code: {
          language: "python",
          snippet: "card = {\n    \"model\": \"churn\", \"version\": 3, \"owner\": \"ml-team\",\n    \"purpose\": \"retention offers\", \"not_for\": \"credit decisions\",\n    \"slice_gap\": 0.22, \"review_date\": \"2027-03-01\",\n}\nprint(card[\"model\"], card[\"version\"], card[\"not_for\"])",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "churn 3 credit decisions",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["مخاطر منخفضة", "بطاقة ومراقبة أساسية", "توصية منتجات"], cellsEn: ["Low risk", "Card and basic monitoring", "Product recommendation"] },
            { cellsAr: ["مخاطر متوسطة", "عدالة بشرائح ومراجع", "تسعير وعروض"], cellsEn: ["Medium risk", "Slice fairness and reviewer", "Pricing and offers"] },
            { cellsAr: ["مخاطر عالية", "امتثال كامل وطعن بشري", "ائتمان وتوظيف وصحة"], cellsEn: ["High risk", "Full compliance and human appeal", "Credit, hiring, health"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: بطاقة تسويقية", en: "Warning: Marketing model card" },
          body: { ar: "تخفي الحدود والفشل فتضلل المستخدمين والمدققين.", en: "Hides limits and failures, misleading users and auditors." },
        },
      },
      {
        title: {
          ar: "بطاقة نموذج بغرض وحدود وأداء شرائح وعدالة",
          en: "Model card with purpose, limits, slice performance, and fairness",
        },
        paragraphs: {
          ar: [
            "حوكمة نموذج بطاقة توثق غرضًا واستخدامًا مقصودًا ومحظورًا وبيانات تدريب ومقاييس شرائح وحدود ومالك ومراجعة. في الكود بطاقة مختصرة بأداء فئات؛ فرق أداء كبير يستدعي تحقيق بيانات وتمثيل وسمات وكيلة قبل إطلاق قرار مؤثر. وعدالة بقياس أخطاء وأثر فئات حساسة بسياق قانوني وأخلاقي، لا مساواة رقم واحد سحرية لكل سياق. ومراجعة بشرية لقرارات عالية أثر وطعن وتصحيح.",
            "وسجل قرارات ترقية وموافقات وتغييرات بيانات ونموذج قابل تدقيق. ومراقبة عدالة إنتاج لأن انحرافًا قد يضر فئة أولًا. وشفافية مستخدم عند قرار آلي مؤثر بحدود القانون وسياسة منتج. حوكمة ليست ورقًا بعد إطلاق؛ بوابات قبل وأثناء وبعد دورة نموذج تحمي ناسًا وثقة.",
          ],
          en: [
            "Model governance is a card documenting purpose, intended and prohibited use, training data, slice metrics, limits, owner, and review. The code shows a shortened card with group performance; a large performance gap calls investigating data, representation, and proxy features before launching an influential decision. Fairness by measuring sensitive-group errors and impact in legal and ethical context, not one magic equality number for every context. Human review for high-impact decisions with appeal and correction.",
            "A log of promotion decisions, approvals, and data and model changes auditable. Monitoring production fairness because drift may harm a group first. User transparency for an influential automated decision within law and product policy. Governance is not paperwork after launch; gates before, during, and after the model lifecycle protect people and trust.",
          ],
        },
        code: {
          language: "python",
          snippet: "card = {\"model\": \"churn v12\", \"purpose\": \"retention offers\",\n        \"not_for\": \"credit or employment decisions\",\n        \"f1_overall\": 0.89, \"f1_new_users\": 0.82,\n        \"owner\": \"ml-team\", \"review\": \"quarterly\"}\nfor k, v in card.items():\n    print(f\"{k}: {v}\")",
          explanation: {
            ar: "بطاقة نموذج بغرض واستخدام محظور وأداء شرائح ومالك ومراجعة تجعل حوكمة قابلة فحص لا شعارًا.",
            en: "A model card with purpose, prohibited use, slice performance, owner, and review makes governance inspectable, not a slogan.",
          },
          expectedOutput: "model: churn v12\npurpose: retention offers\nnot_for: credit or employment decisions\nf1_overall: 0.89\nf1_new_users: 0.82\nowner: ml-team\nreview: quarterly",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "بطاقة تسويقية", en: "Marketing model card" },
        body: { ar: "تخفي الحدود والفشل فتضلل المستخدمين والمدققين.", en: "Hides limits and failures, misleading users and auditors." },
      },
      {
        kind: "warning",
        title: { ar: "عدالة برقم واحد", en: "Fairness by one number" },
        body: { ar: "معيار مختار بلا سياق قانوني وأخلاقي موثق.", en: "Criterion chosen without documented legal and ethical context." },
      },
      {
        kind: "warning",
        title: { ar: "لا مالك مسؤول", en: "No accountable owner" },
        body: { ar: "حادث بلا صاحب قرار وطعن بلا عنوان.", en: "Incident without decision owner, appeal without address." },
      },
    ],
    exercises: [
      {
        title: { ar: "فجوة شرائح", en: "Slice gap" },
        prompt: { ar: "احسب فجوة دقة ثلاث شرائح واطبعها.", en: "Compute accuracy gap of three slices and print it." },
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
          code: "s=[0.71,0.93,0.88]\nprint(round(max(s)-min(s),2))  # 0.22",
          explanation: { ar: "فجوة كبيرة تستدعي تحقيق عدالة قبل الترقية.", en: "Large gap triggers fairness investigation before promotion." },
        },
      },
      {
        title: { ar: "غرض وحد", en: "Purpose and limit" },
        prompt: { ar: "اكتب سطر غرض وسطر استخدام ممنوع لبطاقة نموذج مغادرة.", en: "Write a purpose line and a forbidden-use line for a churn model card." },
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
          code: "# purpose: retention offers; not for: credit decisions",
          explanation: { ar: "حدود صريحة تمنع استخدامًا خارج السياق.", en: "Explicit limits prevent out-of-context use." },
        },
      },
    ],
    takeawaysAr: [
      "كتابة بطاقة نموذج كاملة وصادقة.",
      "قياس عدالة بشرائح وفئات محمية قانونًا.",
      "توثيق قرارات ترقية ورفض وتدقيقها.",
      "تصنيف مخاطر النموذج ومتطلبات امتثاله.",
    ],
    takeawaysEn: [
      "Write a complete honest model card.",
      "Measure fairness by slices and legally protected groups.",
      "Document and audit promotion and rejection decisions.",
      "Classify model risk and compliance requirements.",
    ],
    glossary: [
      { term: "Model Card", termAr: "بطاقة النموذج", definition: { ar: "وثيقة غرض وبيانات ومقاييس وحدود لكل إصدار نموذج.", en: "Document of purpose, data, metrics, limits per model version." } },
      { term: "Fairness", termAr: "العدالة", definition: { ar: "قياس أداء وضرر بشرائح وفئات محمية بمعيار موثق.", en: "Measuring performance and harm by slices and protected groups with documented criterion." } },
      { term: "Audit Log", termAr: "سجل التدقيق", definition: { ar: "سجل قرارات ووصول قابل لإعادة البناء والمساءلة.", en: "Reconstructable log of decisions and access for accountability." } },
      { term: "Governance", termAr: "الحوكمة", definition: { ar: "أدوار ومساءلة ومراجعة وطعن حول النموذج.", en: "Roles, accountability, review, and appeal around the model." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Governance, model cards, and fairness\nslices = {\"new\": 0.71, \"old\": 0.93}\ngap = max(slices.values()) - min(slices.values())\nprint(\"slice gap:\", round(gap, 2))",
    quiz: [
      {
        questionAr: "نموذج مغادرة استخدم لقرارات ائتمان رغم بطاقته تمنع ذلك. الخلل؟",
        questionEn: "Churn model used for credit decisions despite its card forbidding it. Flaw?",
        optionsAr: ["استخدام خارج الغرض الموثق", "دقة عالية", "بطاقة موجودة", "مراقبة حية"],
        optionsEn: ["Use outside documented purpose", "High accuracy", "Card exists", "Live monitoring"],
        answer: 0,
        explanationAr: "الغرض والحدود في البطاقة عقد استخدام لا زخرفة.",
        explanationEn: "Purpose and limits in the card are a use contract, not decoration.",
      },
      {
        questionAr: "دقة إجمالية 93% وفجوة شرائح 22 نقطة. قبل الترقية؟",
        questionEn: "Overall accuracy 93%, slice gap 22 points. Before promotion?",
        optionsAr: ["ترقية فورية", "تحقيق عدالة وفشل شريحة موثق", "حذف الشريحة الضعيفة", "إخفاء الفجوة"],
        optionsEn: ["Immediate promotion", "Fairness and slice-failure investigation", "Delete weak slice", "Hide gap"],
        answer: 1,
        explanationAr: "ضرر مركز قد تخفيه الإجمالية الجميلة.",
        explanationEn: "Concentrated harm can hide behind pretty aggregates.",
      },
      {
        questionAr: "من يراجع ترقية نموذج عالي المخاطر؟",
        questionEn: "Who reviews a high-risk model promotion?",
        optionsAr: ["من بناه وحده سرًا", "لا أحد", "مراجع مستقل ومالك مسؤول موثقان", "عميل عشوائي"],
        optionsEn: ["Its builder alone secretly", "Nobody", "Documented independent reviewer and accountable owner", "Random customer"],
        answer: 2,
        explanationAr: "استقلال المراجعة ومساءلة المالك أساس الحوكمة.",
        explanationEn: "Review independence and owner accountability ground governance.",
      },
      {
        questionAr: "عميل تضرر من قرار آلي. حق تشغيلي يجب توفره؟",
        questionEn: "Customer harmed by an automated decision. Operational right required?",
        optionsAr: ["تجاهل دائم", "حذف السجل", "قرار أسرع", "مسار طعن ومراجعة بشرية"],
        optionsEn: ["Permanent ignoring", "Delete log", "Faster decision", "Appeal path and human review"],
        answer: 3,
        explanationAr: "المساءلة تشمل طعنًا بشريًا قابلًا للوصول.",
        explanationEn: "Accountability includes accessible human appeal.",
      },
    ],
  },
  {
    slug: "mlops-cost-reliability-incidents",
    titleAr: "التكلفة والموثوقية والحوادث: تشغيل لا يفاجئك (Cost, Reliability & Incidents)",
    titleEn: "Cost, reliability, and incidents: operations that do not surprise you",
    summaryAr: "توازن جودة النموذج مع تكلفة الحساب وزمن الاستجابة، وتضع أهداف موثوقية وميزانية أخطاء ودليل حوادث مجربًا قبل أول أزمة حقيقية.",
    summaryEn: "Balance model quality with compute cost and latency, set reliability objectives, an error budget, and a tested incident runbook before the first real crisis.",
    duration: "90 دقيقة",
    source: "https://sre.google/sre-book/service-level-objectives/",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساس والنشر في هذا الكورس.",
      "موضع الكورس: مراقبة وحوكمة ومشروع ختامي إنتاجي.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and deployment units of this course.",
      "Course placement: monitoring, governance, and a production capstone.",
    ],
    objectivesAr: [
      "حساب تكلفة التنبؤ والتدريب بوحدة عمل.",
      "تعريف أهداف مستوى خدمة قابلة للقياس.",
      "استخدام ميزانية أخطاء لقرارات الإطلاق.",
      "كتابة دليل حادث بأدوار وخطوات وعودة.",
      "إجراء مراجعة ما بعد حادث بلا لوم.",
    ],
    objectivesEn: [
      "Compute prediction and training cost per business unit.",
      "Define measurable service-level objectives.",
      "Use an error budget for launch decisions.",
      "Write an incident runbook with roles, steps, rollback.",
      "Run a blameless post-incident review.",
    ],
    explanationAr: [
      "تكلفة النموذج ليست فاتورة سحابة فقط: حساب تدريب وخدمة وتخزين ومراقبة ووقت فريق، مقسومة على تنبؤات مفيدة أو عملاء محتفظ بهم. نموذج أعقد بدقة أعلى قليلًا وتكلفة عشرة أضعاف قد يكون قرارًا خاسرًا.",
      "هدف مستوى الخدمة (SLO) وعد قابل للقياس: 99.9% طلبات تنبؤ ناجحة بزمن أقل من 300ms شهريًا. ميزانية الأخطاء (Error Budget) هي الهامش المسموح للفشل؛ استنفادها يوقف الإطلاقات الجديدة لصالح الموثوقية.",
      "دليل الحادث (Runbook) خطوات مكتوبة مجربة: كشف وتأكيد أثر وعودة أو بديل احتياطي وتواصل وتصعيد، بأدوار مسماة. وقت الحادث ليس وقت اختراع إجراءات أو بحث عن كلمات مرور.",
      "مراجعة ما بعد الحادث (Postmortem) بلا لوم تبحث عن أسباب نظامية وإجراءات تصحيحية بمالك وتاريخ، لا عن مذنب. حادث بلا إجراءات متابعة سيتكرر بثقة.",
    ],
    explanationEn: [
      "Model cost is not only the cloud bill: training and serving compute, storage, monitoring, team time, divided by useful predictions or retained customers. A fancier model slightly more accurate at ten times the cost may be a losing decision.",
      "A service-level objective is a measurable promise: 99.9% successful prediction requests under 300ms monthly. The error budget is allowed failure margin; exhausting it pauses new launches for reliability work.",
      "An incident runbook is written tested steps: detect, confirm impact, rollback or fallback, communicate, escalate, with named roles. Incident time is not for inventing procedures or hunting passwords.",
      "A blameless postmortem seeks systemic causes and corrective actions with owner and date, not a culprit. An incident without follow-up actions will repeat confidently.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1) تكلفة تشغيل شهرية كلية 900 وحدة نقدية.",
          "(2) ثلاثمئة ألف تنبؤ في الشهر.",
          "(3) تكلفة كل ألف تنبؤ 3 وحدات. قارنها بقيمة عميل محتفظ به واحد لتعرف هل النموذج يستحق تعقيده.",
        ], en: [
          "(1) Total monthly operating cost 900 currency units.",
          "(2) Three hundred thousand predictions monthly.",
          "(3) Cost per thousand predictions is 3 units. Compare with one retained customer's value to judge whether complexity pays.",
        ] },
        code: {
          language: "python",
          snippet: "monthly_cost = 900\npredictions = 300000\nprint(\"cost per 1000 predictions:\", monthly_cost / predictions * 1000)",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "cost per 1000 predictions: 3.0",
        },
      },
      {
        title: { ar: "ميزانية أخطاء ودليل حادث من صفحة", en: "Error budget and a one-page incident runbook" },
        paragraphs: { ar: [
          "احسب ميزانية الأخطاء من الهدف: هدف 99.9% يعني 0.1% فشل مسموح شهريًا. لوحة تعرض استهلاك الميزانية؛ قرب النفاد تجمد الإطلاقات الخطرة تلقائيًا بقرار متفق سلفًا.",
          "دليل حادث النموذج: تنبيه، تأكيد أثر على لوحة الطبقات الأربع، قرار عودة أو بديل، تواصل داخلي وخارجي، ثم مراجعة بلا لوم خلال أيام. جرّب الدليل بتمرين محاكاة ربع سنوي.",
        ], en: [
          "Compute error budget from the objective: 99.9% target means 0.1% allowed monthly failure. A dashboard shows budget consumption; near exhaustion, risky launches freeze automatically by pre-agreed decision.",
          "Model incident runbook: alert, confirm impact on the four-layer dashboard, rollback-or-fallback decision, internal and external communication, then blameless review within days. Drill the runbook quarterly with simulation.",
        ] },
        code: {
          language: "python",
          snippet: "slo = 0.999\nmonthly_requests = 300000\nallowed_failures = monthly_requests * (1 - slo)\nprint(\"allowed failures:\", int(allowed_failures))",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "allowed failures: 300",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["دقة أعلى قليلًا وتكلفة ضخمة", "رفض أو تبسيط", "قيمة العمل تحكم"], cellsEn: ["Slightly higher accuracy, huge cost", "Reject or simplify", "Business value rules"] },
            { cellsAr: ["ميزانية أخطاء مستنفدة", "تجميد إطلاقات خطرة", "موثوقية قبل ميزات"], cellsEn: ["Error budget exhausted", "Freeze risky launches", "Reliability before features"] },
            { cellsAr: ["حادث مؤكد الأثر", "عودة أو بديل فورًا", "دليل مجرب بأدوار"], cellsEn: ["Confirmed-impact incident", "Immediate rollback or fallback", "Tested runbook with roles"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: دقة بلا تكلفة", en: "Warning: Accuracy without cost" },
          body: { ar: "نموذج خاسر اقتصاديًا رغم تفوقه التقني.", en: "Economically losing model despite technical superiority." },
        },
      },
      {
        title: {
          ar: "كلفة تنبؤ وتدريب وحوادث نموذج بخطة استجابة",
          en: "Prediction and training cost and model incidents with a response plan",
        },
        paragraphs: {
          ar: [
            "كلفة MLOps تدريب وخدمة وتخزين وبيانات ومراقبة، تقاس لكل تنبؤ ومستخدم وقرار ناجح. نموذج أضخم بدقة أعلى قليلًا قد يخسر زمنًا وكلفة بلا قيمة عمل. في الكود كلفة تنبؤات شهرية؛ تحسين بتخزين مؤقت وتجميع وحجم نموذج وموارد خاملة. وموثوقية خدمة بهدف زمن وتوافر واحتياطي وتراجع. وحادثة نموذج تنبؤات خاطئة واسعة تعامل حادثة منتج بوقف وتراجع وتواصل ومراجعة بلا لوم.",
            "وميزانية وتنبيه شذوذ إنفاق تدريب أو خدمة يصيد حلقة إعادة أو توسعًا هاربًا. وسجل حوادث نموذج بدروس وبوابات جديدة. وكلفة إعادة تدريب وتيرة توازن حداثة وقيمة. تشغيل نموذج ناضج اقتصاد وموثوقية واستجابة، لا دقة مختبر تنهار فاتورة أو حادثة إنتاج.",
          ],
          en: [
            "MLOps cost is training, serving, storage, data, and monitoring, measured per prediction, user, and successful decision. A huger model with slightly higher accuracy may lose latency and cost without business value. The code shows monthly prediction cost; optimization by caching, batching, model size, and idle resources. Service reliability with latency and availability objectives, fallback, and rollback. A model incident of widespread wrong predictions is treated as a product incident with stop, rollback, communication, and blameless review.",
            "A budget and spend-anomaly alert for training or serving catches a retraining loop or runaway scaling. A model incident log with lessons and new gates. Retraining-frequency cost balances freshness and value. Mature model operation is economics, reliability, and response, not laboratory accuracy collapsing in a bill or production incident.",
          ],
        },
        code: {
          language: "python",
          snippet: "predictions_month = 2_000_000\ncost_per_1000 = 0.40  # dollars, serving compute\nmonthly = predictions_month / 1000 * cost_per_1000\nprint(f\"predictions: {predictions_month:,}/month\")\nprint(f\"serving cost: ${monthly:,.0f}/month\")\nprint(\"cache repeats + batch to cut cost per decision\")",
          explanation: {
            ar: "كلفة خدمة مليوني تنبؤ شهريًا برقم واضح توجه تخزينًا مؤقتًا وتجميعًا وحجم نموذج بقيمة قرار.",
            en: "Monthly serving cost for two million predictions in a clear number directs caching, batching, and model size by decision value.",
          },
          expectedOutput: "predictions: 2,000,000/month\nserving cost: $800/month\ncache repeats + batch to cut cost per decision",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "دقة بلا تكلفة", en: "Accuracy without cost" },
        body: { ar: "نموذج خاسر اقتصاديًا رغم تفوقه التقني.", en: "Economically losing model despite technical superiority." },
      },
      {
        kind: "warning",
        title: { ar: "هدف موثوقية غير قابل للقياس", en: "Unmeasurable reliability goal" },
        body: { ar: "وعد جميل لا يحكم قرارًا عند الأزمة.", en: "Pretty promise governing no crisis decision." },
      },
      {
        kind: "warning",
        title: { ar: "مراجعة بحثًا عن مذنب", en: "Postmortem hunting a culprit" },
        body: { ar: "إخفاء أخطاء مستقبلية خوفًا من اللوم.", en: "Future errors hidden from blame fear." },
      },
    ],
    exercises: [
      {
        title: { ar: "تكلفة ألف تنبؤ", en: "Cost per thousand" },
        prompt: { ar: "تكلفة 1200 و400 ألف تنبؤ: احسب تكلفة الألف.", en: "Cost 1200 and 400k predictions: compute per-thousand cost." },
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
          code: "print(1200/400000*1000)  # 3.0",
          explanation: { ar: "وحدة تكلفة قابلة للمقارنة بقيمة العمل.", en: "Cost unit comparable with business value." },
        },
      },
      {
        title: { ar: "ميزانية أخطاء", en: "Error budget" },
        prompt: { ar: "هدف 99.5% ومليون طلب: كم فشل مسموح؟", en: "99.5% target, one million requests: allowed failures?" },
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
          code: "print(int(1000000*0.005))  # 5000",
          explanation: { ar: "خمسة آلاف فشل هامش إطلاق محسوب.", en: "Five thousand failures: calculated launch margin." },
        },
      },
    ],
    takeawaysAr: [
      "حساب تكلفة التنبؤ والتدريب بوحدة عمل.",
      "تعريف أهداف مستوى خدمة قابلة للقياس.",
      "استخدام ميزانية أخطاء لقرارات الإطلاق.",
      "كتابة دليل حادث بأدوار وخطوات وعودة.",
    ],
    takeawaysEn: [
      "Compute prediction and training cost per business unit.",
      "Define measurable service-level objectives.",
      "Use an error budget for launch decisions.",
      "Write an incident runbook with roles, steps, rollback.",
    ],
    glossary: [
      { term: "SLO", termAr: "هدف مستوى الخدمة", definition: { ar: "وعد موثوقية قابل للقياس بزمن ونجاح.", en: "Measurable reliability promise of latency and success." } },
      { term: "Error Budget", termAr: "ميزانية الأخطاء", definition: { ar: "هامش فشل مسموح قبل تجميد الإطلاقات الخطرة.", en: "Allowed failure margin before freezing risky launches." } },
      { term: "Runbook", termAr: "دليل الحادث", definition: { ar: "خطوات مجربة بأدوار للتعامل مع حادث.", en: "Tested steps with roles for handling an incident." } },
      { term: "Postmortem", termAr: "مراجعة ما بعد الحادث", definition: { ar: "تحليل بلا لوم لأسباب نظامية وإجراءات تصحيحية.", en: "Blameless analysis of systemic causes and corrective actions." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Cost, reliability, and incidents: operations that do not surprise you\nmonthly_cost = 900\npredictions = 300000\nprint(\"cost per 1000 predictions:\", monthly_cost / predictions * 1000)",
    quiz: [
      {
        questionAr: "نموذج أعقد: دقة +0.3% وتكلفة ×10 وقيمة عمل ثابتة. القرار الغالب؟",
        questionEn: "Fancier model: accuracy +0.3%, cost ×10, business value flat. Likely decision?",
        optionsAr: ["رفض أو تبسيط؛ القيمة لا تبرر التكلفة", "اعتماد فوري", "تكلفة أكبر أفضل", "حذف القياس"],
        optionsEn: ["Reject or simplify; value does not justify cost", "Immediate adoption", "Bigger cost is better", "Delete measurement"],
        answer: 0,
        explanationAr: "قيمة العمل لكل وحدة تكلفة تحكم التعقيد.",
        explanationEn: "Business value per cost unit governs complexity.",
      },
      {
        questionAr: "ميزانية أخطاء الشهر استنفدت والفريق يريد إطلاقًا خطرًا. القاعدة؟",
        questionEn: "Monthly error budget exhausted, team wants risky launch. Rule?",
        optionsAr: ["إطلاق أسرع", "تجميد الإطلاق لصالح الموثوقية", "تجاهل الميزانية", "حذف الهدف"],
        optionsEn: ["Launch faster", "Freeze launch for reliability work", "Ignore budget", "Delete objective"],
        answer: 1,
        explanationAr: "الميزانية قرار متفق سلفًا لا رأي لحظة ضغط.",
        explanationEn: "Budget is a pre-agreed decision, not pressure-moment opinion.",
      },
      {
        questionAr: "أول إجراء عند تنبيه حادث نموذج مؤكد الأثر؟",
        questionEn: "First action on confirmed-impact model incident alert?",
        optionsAr: ["بحث عن مذنب", "إعادة تدريب فورية", "تنفيذ دليل الحادث: عودة أو بديل وتواصل", "إخفاء التنبيه"],
        optionsEn: ["Hunt culprit", "Immediate retrain", "Execute runbook: rollback or fallback and communicate", "Hide alert"],
        answer: 2,
        explanationAr: "احتواء الأثر قبل تحليل السبب.",
        explanationEn: "Contain impact before analyzing cause.",
      },
      {
        questionAr: "مراجعة ما بعد حادث ناجحة تنتج؟",
        questionEn: "Successful postmortem produces?",
        optionsAr: ["مذنبًا معاقبًا", "تقريرًا منسيًا", "لومًا عامًا", "أسبابًا نظامية وإجراءات بمالك وتاريخ"],
        optionsEn: ["Punished culprit", "Forgotten report", "General blame", "Systemic causes and actions with owner and date"],
        answer: 3,
        explanationAr: "بلا لوم وإجراءات متابعة تمنع التكرار.",
        explanationEn: "Blameless with follow-up actions prevents recurrence.",
      },
    ],
  },
  {
    slug: "mlops-capstone-production-system",
    titleAr: "المشروع الختامي: نظام MLOps إنتاجي كامل بروبرك 100 (Capstone)",
    titleEn: "Capstone: a complete production MLOps system with a 100-point rubric",
    summaryAr: "تجمع كل ما تعلمته في نظام توقع مغادرة إنتاجي: بيانات موثقة وخط تدريب وسجل وخدمة حاوية ومراقبة وحوكمة، يقيم بروبرك 100 نقطة وشهادة إتمام.",
    summaryEn: "Combine everything into a production churn system: documented data, training pipeline, registry, containerized service, monitoring, and governance, assessed by a 100-point rubric and completion certificate.",
    duration: "240 دقيقة",
    source: "https://ml-ops.org/content/mlops-principles",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساس والنشر في هذا الكورس.",
      "موضع الكورس: مراقبة وحوكمة ومشروع ختامي إنتاجي.",
    ],
    prerequisitesEn: [
      "Prerequisite: the foundations and deployment units of this course.",
      "Course placement: monitoring, governance, and a production capstone.",
    ],
    objectivesAr: [
      "بناء نظام كامل من البيانات إلى المراقبة.",
      "إثبات إعادة إنتاج نموذج من إصدارات موثقة.",
      "نشر خدمة حاوية بفحوص وعودة مجربة.",
      "تقديم بطاقة نموذج ولوحة مراقبة ودليل حادث.",
      "تقييم ذاتي صادق بروبرك 100 نقطة.",
    ],
    objectivesEn: [
      "Build a complete system from data to monitoring.",
      "Prove model reproduction from documented versions.",
      "Deploy a containerized service with probes and tested rollback.",
      "Present model card, monitoring dashboard, and runbook.",
      "Honest self-assessment with a 100-point rubric.",
    ],
    explanationAr: [
      "المشروع: نظام توقع مغادرة عملاء متجر من الطرف إلى الطرف. بيانات بعقد وإصدار DVC، خط تدريب بأمر واحد وبذرة ثابتة، تتبع MLflow، سجل بترقية محكومة، خدمة FastAPI بحاوية مثبتة، ومراقبة طبقات أربع بتنبيهات قابلة للتصرف.",
      "الروبرك 100 نقطة: بيانات وعقد وإصدار 15، تدريب وتقييم شرائح 15، تتبع وسجل وترقية 15، خدمة وحاوية وتوسع 15، خط CI/CD/CT وبوابات 10، مراقبة وانحراف 10، أمن وخصوصية 10، حوكمة وبطاقة وعدالة 5، تكلفة وموثوقية ودليل حادث 5. كل نقطة بدليل قابل للفحص لا ادعاء.",
      "عرض ختامي من عشر دقائق: مشكلة عمل، معمارية، إعادة إنتاج حية، نشر كناري، محاكاة حادث وعودة، وأرقام تكلفة وأداء بشرائح. أسئلة المراجع تختبر فهم قراراتك لا حفظ أسماء أدوات.",
      "شهادة إتمام الكورس تصدر باجتياز بوابات الوحدات الثلاث 60% والمشروع الختامي بروبركه؛ شهادة تعلم من المنصة توثق مهارتك المبنية بمشروع حقيقي قابل للعرض في ملف أعمالك.",
    ],
    explanationEn: [
      "The project: an end-to-end store churn system. Contracted DVC-versioned data, one-command seeded training pipeline, MLflow tracking, governed registry promotion, pinned-container FastAPI service, and four-layer monitoring with actionable alerts.",
      "Rubric 100 points: data, contract, versioning 15; training and slice evaluation 15; tracking, registry, promotion 15; service, container, scaling 15; CI/CD/CT pipeline and gates 10; monitoring and drift 10; security and privacy 10; governance, card, fairness 5; cost, reliability, runbook 5. Every point needs inspectable evidence, not claims.",
      "Ten-minute final presentation: business problem, architecture, live reproduction, canary rollout, incident simulation with rollback, cost and slice performance numbers. Reviewer questions test your decision understanding, not tool-name memorization.",
      "Course completion certificate issues on passing the three unit gates at 60% and the capstone rubric; a platform learning certificate documenting skill built through a real portfolio-ready project.",
    ],
    sections: [
      {
        title: { ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)", en: "Start here: easy example first" },
        paragraphs: { ar: [
          "(1-3) قاموس روبرك بتسعة بنود وأوزانها.",
          "(4) مجموع الأوزان 100 نقطة بالضبط. غيّر وزنًا ولاحظ كسر المجموع؛ روبرك متوازن يغطي النظام كله لا النموذج وحده.",
        ], en: [
          "(1-3) Rubric dictionary with nine items and weights.",
          "(4) Weights sum to exactly 100 points. Change a weight and break the total; a balanced rubric covers the whole system, not only the model.",
        ] },
        code: {
          language: "python",
          snippet: "rubric = {\"data\": 15, \"training\": 15, \"registry\": 15, \"serving\": 15,\n          \"pipeline\": 10, \"monitoring\": 10, \"security\": 10,\n          \"governance\": 5, \"reliability\": 5}\nprint(\"total:\", sum(rubric.values()))",
          explanation: { ar: "مثال صغير يعمل فورًا ويشرح سطرًا سطرًا في الفقرات أعلاه؛ غيّر قيمة واحدة ولاحظ الفرق.", en: "A small example that runs immediately, explained line by line above; change one value and observe the difference." },
          expectedOutput: "total: 100",
        },
      },
      {
        title: { ar: "خطة تنفيذ بمراحل وأدلة قبول", en: "Execution plan with stages and acceptance evidence" },
        paragraphs: { ar: [
          "مراحل: أسبوع بيانات وعقد وخط تدريب، أسبوع تتبع وسجل وخدمة حاوية، أسبوع خط نشر ومراقبة وانحراف، وأيام أمن وحوكمة ودليل حادث وعرض. كل مرحلة تنتهي بدليل: تقرير أو لوحة أو سجل قرار.",
          "قبول نهائي بفحوص حية: إعادة إنتاج من إصدارات، طلب تنبؤ من حاوية، كناري وعودة محاكاة، تنبيه انحراف تجريبي، وبطاقة نموذج محدثة. ما لا يعرض حيا لا يمنح نقاطه كاملة.",
        ], en: [
          "Stages: a week of data, contract, training pipeline; a week of tracking, registry, container service; a week of deployment pipeline, monitoring, drift; days of security, governance, runbook, presentation. Each stage ends with evidence: report, dashboard, or decision log.",
          "Final acceptance by live checks: reproduction from versions, prediction request from container, canary and simulated rollback, experimental drift alert, updated model card. What is not shown live does not earn full points.",
        ] },
        code: {
          language: "python",
          snippet: "evidence = [\"data contract\", \"training report\", \"registry promotion\",\n            \"container health\", \"canary log\", \"drift alert\",\n            \"model card\", \"runbook drill\"]\nprint(len(evidence), \"evidence items ready\")",
          explanation: { ar: "تطبيق عملي متقدم بعد المثال السهل، يربط الفكرة بأدوات الإنتاج الحقيقية.", en: "An advanced practical application after the easy example, tying the idea to real production tools." },
          expectedOutput: "8 evidence items ready",
        },
        table: {
          title: { ar: "جدول إرشاد لاتخاذ القرار (Decision Guide)", en: "Decision guide" },
          headers: { ar: ["الحالة", "الاختيار", "لماذا"], en: ["Situation", "Choice", "Why"] },
          rows: [
            { cellsAr: ["بيانات وتدريب وسجل", "45 نقطة", "عقد وإصدار وتقييم شرائح وترقية"], cellsEn: ["Data, training, registry", "45 points", "Contract, version, slice evaluation, promotion"] },
            { cellsAr: ["خدمة وخط ومراقبة", "35 نقطة", "حاوية وبوابات وانحراف وتنبيهات"], cellsEn: ["Service, pipeline, monitoring", "35 points", "Container, gates, drift, alerts"] },
            { cellsAr: ["أمن وحوكمة وموثوقية", "20 نقطة", "خصوصية وبطاقة وعدالة ودليل حادث"], cellsEn: ["Security, governance, reliability", "20 points", "Privacy, card, fairness, runbook"] },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تنبيه: نموذج بلا نظام", en: "Warning: Model without a system" },
          body: { ar: "دقة عالية وروبرك منهار في التشغيل والحوكمة.", en: "High accuracy, rubric collapsing on operations and governance." },
        },
      },
      {
        title: {
          ar: "نظام MLOps كامل من بيانات لمراقبة وتراجع",
          en: "Complete MLOps system from data to monitoring and rollback",
        },
        paragraphs: {
          ar: [
            "مشروع ختامي نظام MLOps إنتاجي: عقد بيانات وإصدار، وخط تدريب وتتبع تجارب، وسجل نماذج ببوابات، وحاوية خدمة بكناري، ومراقبة طبقات وانحراف ونتائج، وإعادة تدريب بمحفز، وأمن وحوكمة وبطاقة نموذج، وكلفة وحوادث وتراجع مجرب. في الكود روبرك تقييم؛ أدلة سجلات ومقاييس وتدريب استعادة وتراجع لا لقطات واجهة. عرض بقرار عمل وأثر وحدود ومخاطر.",
            "وحد قبول بحد أدنى بيانات موثوقة وبوابة ترقية ومراقبة وتراجع، لا دقة نموذج وحدها. ووثّق تشغيلًا لمناوب جديد: نشر وتراجع وانحراف وحادثة وكلفة. محفظة MLOps كاملة تثبت هندسة دورة نموذج إنتاجية. بعد كورس، شغّل نموذجًا حقيقيًا صغيرًا وراقب نتائجه الواقعية شهرًا فتتعلم ما لا يعلمه دفتر.",
          ],
          en: [
            "A capstone production MLOps system: data contract and versioning, training pipeline and experiment tracking, model registry with gates, serving container with canary, layered monitoring with drift and outcomes, triggered retraining, security and governance with a model card, and cost, incidents, and tested rollback. The code shows an evaluation rubric; evidence is logs, metrics, and recovery and rollback drills, not interface screenshots. Present with business decision, effect, limits, and risks.",
            "An acceptance minimum of trusted data, promotion gate, monitoring, and rollback, not model accuracy alone. Document operations for a new on-call: deployment, rollback, drift, incident, and cost. A complete MLOps portfolio proves production model-lifecycle engineering. After the course, run a small real model and monitor its real outcomes for a month, learning what a notebook does not teach.",
          ],
        },
        code: {
          language: "python",
          snippet: "rubric = {\"data contract + versioning\": 20, \"training + tracking\": 20,\n          \"registry + gated deploy\": 20, \"monitoring + drift\": 20,\n          \"governance + cost + rollback\": 20}\nscores = {\"data contract + versioning\": 18, \"training + tracking\": 18,\n          \"registry + gated deploy\": 19, \"monitoring + drift\": 17,\n          \"governance + cost + rollback\": 18}\nprint(\"capstone score:\", sum(scores.values()), \"/\", sum(rubric.values()))",
          explanation: {
            ar: "روبرك نظام MLOps من بيانات لتدريب ونشر ومراقبة وحوكمة يجعل مشروعًا ختاميًا قابل تقييم إنتاجي شامل.",
            en: "An MLOps system rubric from data to training, deployment, monitoring, and governance makes the capstone comprehensively production-assessable.",
          },
          expectedOutput: "capstone score: 90 / 100",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "نموذج بلا نظام", en: "Model without a system" },
        body: { ar: "دقة عالية وروبرك منهار في التشغيل والحوكمة.", en: "High accuracy, rubric collapsing on operations and governance." },
      },
      {
        kind: "warning",
        title: { ar: "أدلة ادعائية", en: "Claimed evidence" },
        body: { ar: "نقاط بلا تقارير أو عروض حية قابلة للفحص.", en: "Points without inspectable reports or live demos." },
      },
      {
        kind: "warning",
        title: { ar: "عرض أدوات لا قرارات", en: "Tool show, not decisions" },
        body: { ar: "أسماء كثيرة وفهم قليل لماذا اخترت كلًا.", en: "Many names, little understanding of why each was chosen." },
      },
    ],
    exercises: [
      {
        title: { ar: "مجموع روبرك", en: "Rubric total" },
        prompt: { ar: "تحقق آليًا أن أوزان روبركك تجمع 100.", en: "Automatically verify your rubric weights sum to 100." },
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
          code: "assert sum(rubric.values()) == 100\nprint('rubric ok')",
          explanation: { ar: "روبرك متوازن يغطي النظام كله بمجموع دقيق.", en: "Balanced rubric covering the whole system with exact total." },
        },
      },
      {
        title: { ar: "دليل حادث", en: "Incident evidence" },
        prompt: { ar: "اكتب ثلاث خطوات محاكاة حادث وعودة لعرضك الختامي.", en: "Write three incident-simulation and rollback steps for your final presentation." },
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
          code: "# alert -> confirm impact -> rollback alias -> verify health",
          explanation: { ar: "محاكاة حية تثبت دليل حادث مجربًا لا مكتوبًا فقط.", en: "Live simulation proves a tested runbook, not merely written." },
        },
      },
    ],
    takeawaysAr: [
      "بناء نظام كامل من البيانات إلى المراقبة.",
      "إثبات إعادة إنتاج نموذج من إصدارات موثقة.",
      "نشر خدمة حاوية بفحوص وعودة مجربة.",
      "تقديم بطاقة نموذج ولوحة مراقبة ودليل حادث.",
    ],
    takeawaysEn: [
      "Build a complete system from data to monitoring.",
      "Prove model reproduction from documented versions.",
      "Deploy a containerized service with probes and tested rollback.",
      "Present model card, monitoring dashboard, and runbook.",
    ],
    glossary: [
      { term: "Capstone", termAr: "المشروع الختامي", definition: { ar: "مشروع جامع يثبت مهارات الكورس بنظام حقيقي.", en: "Integrative project proving course skills with a real system." } },
      { term: "Rubric", termAr: "الروبرك", definition: { ar: "سلّم تقييم ببنود وأوزان وأدلة قبول واضحة.", en: "Assessment scale with items, weights, clear acceptance evidence." } },
      { term: "Evidence", termAr: "الدليل", definition: { ar: "تقرير أو سجل أو عرض حي يثبت بند التقييم.", en: "Report, log, or live demo proving an assessment item." } },
      { term: "Certificate", termAr: "الشهادة", definition: { ar: "توثيق إتمام باجتياز بوابات الوحدات والمشروع.", en: "Completion documentation on passing unit gates and capstone." } },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MLOps demo: Capstone: a complete production MLOps system with a 100-point rubric\nrubric = {\"data\": 15, \"training\": 15, \"registry\": 15, \"serving\": 15,\n          \"pipeline\": 10, \"monitoring\": 10, \"security\": 10,\n          \"governance\": 5, \"reliability\": 5}\nprint(\"total:\", sum(rubric.values()))",
    quiz: [
      {
        questionAr: "مشروع دقته ممتازة بلا مراقبة ولا سجل ولا بطاقة. حكم الروبرك؟",
        questionEn: "Project with excellent accuracy but no monitoring, registry, or card. Rubric verdict?",
        optionsAr: ["نقاط منهار في التشغيل والحوكمة رغم الدقة", "درجة كاملة", "الدقة تكفي", "حذف الروبرك"],
        optionsEn: ["Collapsed operations and governance points despite accuracy", "Full marks", "Accuracy suffices", "Delete rubric"],
        answer: 0,
        explanationAr: "الروبرك يقيم نظامًا إنتاجيًا كاملًا لا نموذجًا وحده.",
        explanationEn: "Rubric assesses a complete production system, not a model alone.",
      },
      {
        questionAr: "أقوى دليل إعادة إنتاج في العرض الختامي؟",
        questionEn: "Strongest reproduction evidence in the final presentation?",
        optionsAr: ["لقطة شاشة قديمة", "إعادة بناء حية من إصدارات كود وبيانات وبيئة موثقة", "ادعاء شفهي", "اسم أداة"],
        optionsEn: ["Old screenshot", "Live rebuild from documented code, data, environment versions", "Verbal claim", "Tool name"],
        answer: 1,
        explanationAr: "العرض الحي من إصدارات يثبت المعادلة كاملة.",
        explanationEn: "Live rebuild from versions proves the full equation.",
      },
      {
        questionAr: "محاكاة حادث في العرض تثبت ماذا؟",
        questionEn: "Incident simulation in the presentation proves what?",
        optionsAr: ["حظًا جيدًا", "سرعة كتابة", "دليل حادث وعودة مجربين فعليًا", "حجم صورة"],
        optionsEn: ["Good luck", "Typing speed", "Actually tested runbook and rollback", "Image size"],
        answer: 2,
        explanationAr: "التجربة الحية تفصل الخطة عن الأمنية.",
        explanationEn: "Live drilling separates plan from wish.",
      },
      {
        questionAr: "شهادة إتمام الكورس تتطلب؟",
        questionEn: "Course completion certificate requires?",
        optionsAr: ["مشاهدة العناوين", "حفظ أسماء أدوات", "نموذج دفتر فقط", "بوابات وحدات 60% ومشروع ختامي بروبركه"],
        optionsEn: ["Watching titles", "Memorizing tool names", "Notebook model only", "60% unit gates and capstone rubric"],
        answer: 3,
        explanationAr: "بوابات ومشروع نظام حقيقي معًا يوثقان المهارة.",
        explanationEn: "Gates plus a real-system project together document skill.",
      },
    ],
  },
];
