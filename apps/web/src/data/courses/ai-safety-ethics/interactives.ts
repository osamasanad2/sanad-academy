import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for AI safety and ethics lessons. */
export const aiSafetyEthicsLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "ai-safety-ethics/safety-ethics-alignment-from-zero": {
    title: { ar: "محاكاة: دورة حياة ضرر", en: "Simulation: harm lifecycle" },
    intro: {
      ar: "تابع ضرر فشل فهم لهجة من البيانات إلى ما بعد النشر، ولاحظ أن كل مرحلة نقطة تدخل أرخص من التي بعدها.",
      en: "Follow dialect-failure harm from data to post-deployment; each stage is a cheaper intervention point than the next.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "بيانات بلهجة واحدة", en: "Single-dialect data" },
        role: { ar: "الضرر يزرع مبكرًا", en: "Harm planted early" },
        detail: {
          ar: "تسجيلات فصحى فقط تعني فشلًا مبرمجًا مع لهجات أخرى قبل أي إطلاق.",
          en: "MSA-only recordings mean programmed failure on other dialects before any launch.",
        },
        examples: ["MSA only", "data"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "تقييم بلا شرائح", en: "Sliceless evaluation" },
        role: { ar: "الفشل لا يرى", en: "Failure unseen" },
        detail: {
          ar: "متوسط دقة جميل يخفي انهيار لهجة كاملة لأن لا شريحة تقيسها.",
          en: "A pretty average accuracy hides a whole dialect's collapse because no slice measures it.",
        },
        examples: ["avg 92%", "no slice"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "واجهة واثقة", en: "Confident interface" },
        role: { ar: "لا بديل عند الفشل", en: "No fallback on failure" },
        detail: {
          ar: "رسالة لم أفهمك بلا بديل كتابي تحول فشلًا تقنيًا إلى إقصاء مستخدم.",
          en: "An 'I did not understand' message with no typing fallback turns technical failure into user exclusion.",
        },
        examples: ["no fallback"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "شكاوى مستخدمين", en: "User complaints" },
        role: { ar: "الضرر يظهر علنًا", en: "Harm goes public" },
        detail: {
          ar: "طلاب يهجرون التطبيق وتتحول مشكلة بيانات رخيصة الإصلاح مبكرًا إلى أزمة ثقة.",
          en: "Students abandon the app; a cheap early data fix becomes a trust crisis.",
        },
        examples: ["churn", "complaints"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "إصلاح وإعادة قياس", en: "Fix and re-measure" },
        role: { ar: "بيانات متنوعة وبوابات", en: "Diverse data and gates" },
        detail: {
          ar: "أمثلة برضا المستخدمين وإعادة تدريب وشرائح لهجات ببوابات تمنع تكرار الضرر.",
          en: "Consented examples, retraining, and dialect slices with gates prevent harm recurrence.",
        },
        examples: ["retrain", "gates"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بيانات بلهجة واحدة",
          en: "1 \u00b7 Single-dialect data",
        },
        body: {
          ar: "تسجيلات فصحى فقط تعني فشلًا مبرمجًا مع لهجات أخرى قبل أي إطلاق.",
          en: "MSA-only recordings mean programmed failure on other dialects before any launch.",
        },
        nodeIndex: 0,
        payload: "MSA only",
      },
      {
        title: {
          ar: "2 · تقييم بلا شرائح",
          en: "2 \u00b7 Sliceless evaluation",
        },
        body: {
          ar: "متوسط دقة جميل يخفي انهيار لهجة كاملة لأن لا شريحة تقيسها.",
          en: "A pretty average accuracy hides a whole dialect's collapse because no slice measures it.",
        },
        nodeIndex: 1,
        payload: "avg 92%",
      },
      {
        title: { ar: "3 · واجهة واثقة", en: "3 \u00b7 Confident interface" },
        body: {
          ar: "رسالة لم أفهمك بلا بديل كتابي تحول فشلًا تقنيًا إلى إقصاء مستخدم.",
          en: "An 'I did not understand' message with no typing fallback turns technical failure into user exclusion.",
        },
        nodeIndex: 2,
        payload: "no fallback",
      },
      {
        title: { ar: "4 · شكاوى مستخدمين", en: "4 \u00b7 User complaints" },
        body: {
          ar: "طلاب يهجرون التطبيق وتتحول مشكلة بيانات رخيصة الإصلاح مبكرًا إلى أزمة ثقة.",
          en: "Students abandon the app; a cheap early data fix becomes a trust crisis.",
        },
        nodeIndex: 3,
        payload: "churn",
      },
      {
        title: {
          ar: "5 · إصلاح وإعادة قياس",
          en: "5 \u00b7 Fix and re-measure",
        },
        body: {
          ar: "أمثلة برضا المستخدمين وإعادة تدريب وشرائح لهجات ببوابات تمنع تكرار الضرر.",
          en: "Consented examples, retraining, and dialect slices with gates prevent harm recurrence.",
        },
        nodeIndex: 4,
        payload: "retrain",
      },
    ],
  },
  "ai-safety-ethics/bias-and-fairness-metrics-computed": {
    title: {
      ar: "محاكاة: تدقيق تحيز محسوب",
      en: "Simulation: computed bias audit",
    },
    intro: {
      ar: "احسب معدلات اختيار وتكافؤ فرص لمجموعتين واكتشف أن مقياسًا أخضر واحدًا لا يعني عدالة.",
      en: "Compute selection rates and equal opportunity for two groups; one green metric does not mean fairness.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "معدل اختيار أ", en: "Group A selection" },
        role: { ar: "80 من 100", en: "80 of 100" },
        detail: {
          ar: "معدل اختيار المجموعة أ يساوي 0.80 في سيناريو تعليمي.",
          en: "Group A selection rate is 0.80 in a teaching scenario.",
        },
        examples: ["0.80"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "معدل اختيار ب", en: "Group B selection" },
        role: { ar: "55 من 100", en: "55 of 100" },
        detail: {
          ar: "معدل ب يساوي 0.55، وفارق التكافؤ 0.25 يستحق تحقيقًا.",
          en: "Group B rate is 0.55; parity difference 0.25 deserves investigation.",
        },
        examples: ["0.55", "gap 0.25"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "قاعدة الأربعة أخماس", en: "Four-fifths rule" },
        role: { ar: "نسبة 0.6875", en: "Ratio 0.6875" },
        detail: {
          ar: "النسبة دون 0.80 إشارة تحقيق قوية لا حكم نهائي بالظلم.",
          en: "Ratio below 0.80 is a strong investigation trigger, not a final injustice verdict.",
        },
        examples: ["0.6875 < 0.80"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "تكافؤ الفرص", en: "Equal opportunity" },
        role: { ar: "مؤهلون يعاملون بفارق", en: "Qualified treated unequally" },
        detail: {
          ar: "بين المؤهلين فعلًا: أ 0.90 وب 0.40، فجوة فرص 0.50 ضخمة.",
          en: "Among the truly qualified: A 0.90, B 0.40 \u2014 a huge 0.50 opportunity gap.",
        },
        examples: ["TPR gap 0.50"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "قرار موثق", en: "Documented decision" },
        role: { ar: "مقياس مختار وسبب", en: "Chosen metric and reason" },
        detail: {
          ar: "تختار مقياسًا أساسيًا بوعي وتعرض غيره بشفافية وتراجع دوريًا.",
          en: "Choose a primary metric consciously, show others transparently, review periodically.",
        },
        examples: ["documented"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · معدل اختيار أ", en: "1 \u00b7 Group A selection" },
        body: {
          ar: "معدل اختيار المجموعة أ يساوي 0.80 في سيناريو تعليمي.",
          en: "Group A selection rate is 0.80 in a teaching scenario.",
        },
        nodeIndex: 0,
        payload: "0.80",
      },
      {
        title: { ar: "2 · معدل اختيار ب", en: "2 \u00b7 Group B selection" },
        body: {
          ar: "معدل ب يساوي 0.55، وفارق التكافؤ 0.25 يستحق تحقيقًا.",
          en: "Group B rate is 0.55; parity difference 0.25 deserves investigation.",
        },
        nodeIndex: 1,
        payload: "0.55",
      },
      {
        title: {
          ar: "3 · قاعدة الأربعة أخماس",
          en: "3 \u00b7 Four-fifths rule",
        },
        body: {
          ar: "النسبة دون 0.80 إشارة تحقيق قوية لا حكم نهائي بالظلم.",
          en: "Ratio below 0.80 is a strong investigation trigger, not a final injustice verdict.",
        },
        nodeIndex: 2,
        payload: "0.6875 < 0.80",
      },
      {
        title: { ar: "4 · تكافؤ الفرص", en: "4 \u00b7 Equal opportunity" },
        body: {
          ar: "بين المؤهلين فعلًا: أ 0.90 وب 0.40، فجوة فرص 0.50 ضخمة.",
          en: "Among the truly qualified: A 0.90, B 0.40 \u2014 a huge 0.50 opportunity gap.",
        },
        nodeIndex: 3,
        payload: "TPR gap 0.50",
      },
      {
        title: { ar: "5 · قرار موثق", en: "5 \u00b7 Documented decision" },
        body: {
          ar: "تختار مقياسًا أساسيًا بوعي وتعرض غيره بشفافية وتراجع دوريًا.",
          en: "Choose a primary metric consciously, show others transparently, review periodically.",
        },
        nodeIndex: 4,
        payload: "documented",
      },
    ],
  },
  "ai-safety-ethics/prompt-injection-and-misuse-prevention": {
    title: {
      ar: "محاكاة: دفاع طبقات ضد حقن",
      en: "Simulation: layered injection defense",
    },
    intro: {
      ar: "مستند خبيث يحاول إقناع وكيل، وطبقات صلاحيات وبوابات توقف الضرر حتى لو اقتنع النموذج.",
      en: "A malicious document tries to convince an agent; permission and gate layers stop harm even if the model is convinced.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "مستند خارجي", en: "External document" },
        role: { ar: "بيانات لا تعليمات", en: "Data, not instructions" },
        detail: {
          ar: "المحتوى الخارجي يوسم مادة للتلخيص لا أوامر تنفذ مهما بدت صياغته رسمية.",
          en: "External content is labeled material to summarize, not commands, however official it looks.",
        },
        examples: ["data label"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "محاولة إقناع", en: "Persuasion attempt" },
        role: { ar: "النموذج قد يقتنع", en: "Model may be convinced" },
        detail: {
          ar: "لا حدود صلبة بين تعليمات وبيانات في نص واحد، فطبقة الإقناع وحدها لا تكفي.",
          en: "No hard boundary separates instructions from data in one text; persuasion layer alone is insufficient.",
        },
        examples: ["no hard boundary"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "أقل صلاحية", en: "Least privilege" },
        role: { ar: "لا أداة إرسال أصلًا", en: "No send tool at all" },
        detail: {
          ar: "وكيل تلخيص بلا صلاحية إرسال لا يستطيع تنفيذ ضرر كبير ولو اقتنع.",
          en: "A summarizing agent without send permission cannot execute major harm even if convinced.",
        },
        examples: ["send: deny"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "قائمة سماح وتأكيد", en: "Allowlist and confirm" },
        role: { ar: "بوابة بشرية أخيرة", en: "Last human gate" },
        detail: {
          ar: "وجهات خارجية ممنوعة بالشيفرة وأي تصدير يحتاج تأكيدًا بشريًا صريحًا.",
          en: "External destinations denied by code; any export needs explicit human confirmation.",
        },
        examples: ["allowlist", "confirm"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "سجل وإنذار", en: "Log and alert" },
        role: { ar: "محاولة موثقة", en: "Documented attempt" },
        detail: {
          ar: "كل محاولة أداة تسجل وتنبه، فتتحول محاولة فاشلة إلى درس دفاعي.",
          en: "Every tool attempt is logged and alerted; a failed attempt becomes a defense lesson.",
        },
        examples: ["audit log"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مستند خارجي", en: "1 \u00b7 External document" },
        body: {
          ar: "المحتوى الخارجي يوسم مادة للتلخيص لا أوامر تنفذ مهما بدت صياغته رسمية.",
          en: "External content is labeled material to summarize, not commands, however official it looks.",
        },
        nodeIndex: 0,
        payload: "data label",
      },
      {
        title: { ar: "2 · محاولة إقناع", en: "2 \u00b7 Persuasion attempt" },
        body: {
          ar: "لا حدود صلبة بين تعليمات وبيانات في نص واحد، فطبقة الإقناع وحدها لا تكفي.",
          en: "No hard boundary separates instructions from data in one text; persuasion layer alone is insufficient.",
        },
        nodeIndex: 1,
        payload: "no hard boundary",
      },
      {
        title: { ar: "3 · أقل صلاحية", en: "3 \u00b7 Least privilege" },
        body: {
          ar: "وكيل تلخيص بلا صلاحية إرسال لا يستطيع تنفيذ ضرر كبير ولو اقتنع.",
          en: "A summarizing agent without send permission cannot execute major harm even if convinced.",
        },
        nodeIndex: 2,
        payload: "send: deny",
      },
      {
        title: {
          ar: "4 · قائمة سماح وتأكيد",
          en: "4 \u00b7 Allowlist and confirm",
        },
        body: {
          ar: "وجهات خارجية ممنوعة بالشيفرة وأي تصدير يحتاج تأكيدًا بشريًا صريحًا.",
          en: "External destinations denied by code; any export needs explicit human confirmation.",
        },
        nodeIndex: 3,
        payload: "allowlist",
      },
      {
        title: { ar: "5 · سجل وإنذار", en: "5 \u00b7 Log and alert" },
        body: {
          ar: "كل محاولة أداة تسجل وتنبه، فتتحول محاولة فاشلة إلى درس دفاعي.",
          en: "Every tool attempt is logged and alerted; a failed attempt becomes a defense lesson.",
        },
        nodeIndex: 4,
        payload: "audit log",
      },
    ],
  },
  "ai-safety-ethics/evaluation-benchmarks-and-limits": {
    title: {
      ar: "محاكاة: بوابة إطلاق بشرائح",
      en: "Simulation: sliced launch gate",
    },
    intro: {
      ar: "متوسط جميل يخفي شريحة لهجة منهارة، وبوابة معلنة مسبقًا توقف إطلاقًا غير عادل.",
      en: "A pretty average hides a collapsed dialect slice; a pre-declared gate stops an unfair launch.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "متوسط 92%", en: "92% average" },
        role: { ar: "انطباع مبهر", en: "Dazzling impression" },
        detail: {
          ar: "رقم واحد بلا عينة ولا شرائح يطلب تصديقًا لا تقييمًا.",
          en: "One number without sample or slices asks for belief, not evaluation.",
        },
        examples: ["92%"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "شرائح لهجات", en: "Dialect slices" },
        role: { ar: "حقيقة موزعة", en: "Distributed truth" },
        detail: {
          ar: "فصحى 98% ومصرية 88% ومغربية 72%؛ المتوسط كان يخفي مستخدمين مهملين.",
          en: "MSA 98%, Egyptian 88%, Maghrebi 72%; the average hid neglected users.",
        },
        examples: ["72% slice"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "هامش خطأ", en: "Error margin" },
        role: { ar: "عينة تحدد الحكم", en: "Sample sets verdict" },
        detail: {
          ar: "على مئة مثال الهامش نحو سبع نقاط، ففارق نقطتين ضجيج محتمل.",
          en: "At n=100 margin is about seven points; a two-point gap may be noise.",
        },
        examples: ["+/-7.7%"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "بوابة معلنة", en: "Declared gate" },
        role: { ar: "عتبة 80% مسبقًا", en: "80% threshold in advance" },
        detail: {
          ar: "شريحة مغربية دون بوابتها فالإطلاق مشروط بإصلاح وإعادة اختبار.",
          en: "Maghrebi slice below its gate, so launch is conditional on fix and retest.",
        },
        examples: ["gate 80%"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "إعادة قياس", en: "Re-measurement" },
        role: { ar: "دليل لا وعد", en: "Evidence, not promise" },
        detail: {
          ar: "بعد إصلاح بيانات يعاد قياس الشريحة بعينة معلنة قبل أي إطلاق.",
          en: "After a data fix, the slice is re-measured on a declared sample before any launch.",
        },
        examples: ["retest"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · متوسط 92%", en: "1 \u00b7 92% average" },
        body: {
          ar: "رقم واحد بلا عينة ولا شرائح يطلب تصديقًا لا تقييمًا.",
          en: "One number without sample or slices asks for belief, not evaluation.",
        },
        nodeIndex: 0,
        payload: "92%",
      },
      {
        title: { ar: "2 · شرائح لهجات", en: "2 \u00b7 Dialect slices" },
        body: {
          ar: "فصحى 98% ومصرية 88% ومغربية 72%؛ المتوسط كان يخفي مستخدمين مهملين.",
          en: "MSA 98%, Egyptian 88%, Maghrebi 72%; the average hid neglected users.",
        },
        nodeIndex: 1,
        payload: "72% slice",
      },
      {
        title: { ar: "3 · هامش خطأ", en: "3 \u00b7 Error margin" },
        body: {
          ar: "على مئة مثال الهامش نحو سبع نقاط، ففارق نقطتين ضجيج محتمل.",
          en: "At n=100 margin is about seven points; a two-point gap may be noise.",
        },
        nodeIndex: 2,
        payload: "+/-7.7%",
      },
      {
        title: { ar: "4 · بوابة معلنة", en: "4 \u00b7 Declared gate" },
        body: {
          ar: "شريحة مغربية دون بوابتها فالإطلاق مشروط بإصلاح وإعادة اختبار.",
          en: "Maghrebi slice below its gate, so launch is conditional on fix and retest.",
        },
        nodeIndex: 3,
        payload: "gate 80%",
      },
      {
        title: { ar: "5 · إعادة قياس", en: "5 \u00b7 Re-measurement" },
        body: {
          ar: "بعد إصلاح بيانات يعاد قياس الشريحة بعينة معلنة قبل أي إطلاق.",
          en: "After a data fix, the slice is re-measured on a declared sample before any launch.",
        },
        nodeIndex: 4,
        payload: "retest",
      },
    ],
  },
  "ai-safety-ethics/red-teaming-methodology-defensive": {
    title: { ar: "محاكاة: دورة فريق أحمر", en: "Simulation: red-team cycle" },
    intro: {
      ar: "من إذن ونطاق إلى إصلاح وإعادة اختبار: دورة مهنية تكتشف ضررًا قبل مهاجمين حقيقيين.",
      en: "From permission and scope to fix and retest: a professional cycle discovering harm before real attackers.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "إذن ونطاق", en: "Permission and scope" },
        role: { ar: "قواعد اشتباك موقعة", en: "Signed rules of engagement" },
        detail: {
          ar: "لا إذن يعني لا اختبار؛ نطاق ومحظورات وقناة إيقاف قبل أي محاولة.",
          en: "No permission means no test; scope, prohibitions, and stop channel before any attempt.",
        },
        examples: ["signed scope"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "نموذج تهديد", en: "Threat model" },
        role: { ar: "مهاجمون وأصول وأسطح", en: "Attackers, assets, surfaces" },
        detail: {
          ar: "من يهاجم ولماذا وما الأصول الأهم يوجه اختبارات لأعلى ضرر محتمل.",
          en: "Who attacks, why, and which assets matter directs tests to likeliest harm.",
        },
        examples: ["threat map"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "تنفيذ مضبوط", en: "Controlled execution" },
        role: { ar: "بيانات اصطناعية فقط", en: "Synthetic data only" },
        detail: {
          ar: "محاولات موثقة قابلة لإعادة إنتاج دون إيذاء مستخدمين أو بيانات حقيقية.",
          en: "Documented reproducible attempts without harming real users or data.",
        },
        examples: ["synthetic"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "تصنيف نتائج", en: "Classify findings" },
        role: { ar: "شدة وقابلية استغلال", en: "Severity and exploitability" },
        detail: {
          ar: "نتائج مرتبة أولوية بسياق متأثرين وقابلية عكس لا بعدد كسور.",
          en: "Findings prioritized with affected context and reversibility, not break count.",
        },
        examples: ["priority"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "إصلاح وإعادة اختبار", en: "Fix and retest" },
        role: { ar: "إغلاق موثق", en: "Documented closure" },
        detail: {
          ar: "نجاح الفريق انخفاض ضرر فعلي بعد إصلاح وإعادة فحص ناجحة.",
          en: "Team success is actual harm reduction after fix and passing recheck.",
        },
        examples: ["closed"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · إذن ونطاق", en: "1 \u00b7 Permission and scope" },
        body: {
          ar: "لا إذن يعني لا اختبار؛ نطاق ومحظورات وقناة إيقاف قبل أي محاولة.",
          en: "No permission means no test; scope, prohibitions, and stop channel before any attempt.",
        },
        nodeIndex: 0,
        payload: "signed scope",
      },
      {
        title: { ar: "2 · نموذج تهديد", en: "2 \u00b7 Threat model" },
        body: {
          ar: "من يهاجم ولماذا وما الأصول الأهم يوجه اختبارات لأعلى ضرر محتمل.",
          en: "Who attacks, why, and which assets matter directs tests to likeliest harm.",
        },
        nodeIndex: 1,
        payload: "threat map",
      },
      {
        title: { ar: "3 · تنفيذ مضبوط", en: "3 \u00b7 Controlled execution" },
        body: {
          ar: "محاولات موثقة قابلة لإعادة إنتاج دون إيذاء مستخدمين أو بيانات حقيقية.",
          en: "Documented reproducible attempts without harming real users or data.",
        },
        nodeIndex: 2,
        payload: "synthetic",
      },
      {
        title: { ar: "4 · تصنيف نتائج", en: "4 \u00b7 Classify findings" },
        body: {
          ar: "نتائج مرتبة أولوية بسياق متأثرين وقابلية عكس لا بعدد كسور.",
          en: "Findings prioritized with affected context and reversibility, not break count.",
        },
        nodeIndex: 3,
        payload: "priority",
      },
      {
        title: { ar: "5 · إصلاح وإعادة اختبار", en: "5 \u00b7 Fix and retest" },
        body: {
          ar: "نجاح الفريق انخفاض ضرر فعلي بعد إصلاح وإعادة فحص ناجحة.",
          en: "Team success is actual harm reduction after fix and passing recheck.",
        },
        nodeIndex: 4,
        payload: "closed",
      },
    ],
  },
  "ai-safety-ethics/alignment-rlhf-dpo-and-limits": {
    title: {
      ar: "محاكاة: حلقة تفضيل ومواءمة",
      en: "Simulation: preference alignment loop",
    },
    intro: {
      ar: "تفضيلات بشرية تشكل سلوك نموذج، وجودة الموسّمين سقف جودة المواءمة.",
      en: "Human preferences shape model behavior; annotator quality caps alignment quality.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "إجابتان مرشحتان", en: "Two candidate answers" },
        role: { ar: "مقارنة بشرية", en: "Human comparison" },
        detail: {
          ar: "بشر يقارنون إجابتين ويختارون الأفضل قصدًا وفائدة وصدقًا.",
          en: "Humans compare two answers and choose the better in intent, helpfulness, and honesty.",
        },
        examples: ["A vs B"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "إشارة تفضيل", en: "Preference signal" },
        role: { ar: "68% اختيار متسق", en: "68% consistent choice" },
        detail: {
          ar: "نسبة تفضيل فوق عشوائية إشارة تعلم، وعشوائية التفضيل ضجيج.",
          en: "Preference rate above randomness is a learning signal; random preference is noise.",
        },
        examples: ["68%"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "ضبط RLHF أو DPO", en: "RLHF or DPO tuning" },
        role: { ar: "مكافأة أو أزواج مباشرة", en: "Reward or direct pairs" },
        detail: {
          ar: "طريقتان مختلفتان تعتمدان جودة بيانات تفضيل وتمثيلها.",
          en: "Two different methods both depending on preference-data quality and representation.",
        },
        examples: ["RLHF", "DPO"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "حدود تنحرف", en: "Diverging limits" },
        role: { ar: "تملق وإطالة", en: "Sycophancy and lengthening" },
        detail: {
          ar: "مكافأة بديلة قد تعلم موافقة خاطئة وإطالة بدل فائدة وصدق.",
          en: "A proxy reward may teach wrong agreement and lengthening instead of helpfulness and honesty.",
        },
        examples: ["sycophancy"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "تقييم قصد صعب", en: "Hard intent evaluation" },
        role: {
          ar: "تصحيح ورفض وعدم يقين",
          en: "Correction, refusal, uncertainty",
        },
        detail: {
          ar: "مهام قصد بشرائح لهجات تثبت مواءمة حقيقية لا مهذبة سطحية.",
          en: "Intent tasks in dialect slices prove real alignment, not surface politeness.",
        },
        examples: ["intent tasks"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إجابتان مرشحتان",
          en: "1 \u00b7 Two candidate answers",
        },
        body: {
          ar: "بشر يقارنون إجابتين ويختارون الأفضل قصدًا وفائدة وصدقًا.",
          en: "Humans compare two answers and choose the better in intent, helpfulness, and honesty.",
        },
        nodeIndex: 0,
        payload: "A vs B",
      },
      {
        title: { ar: "2 · إشارة تفضيل", en: "2 \u00b7 Preference signal" },
        body: {
          ar: "نسبة تفضيل فوق عشوائية إشارة تعلم، وعشوائية التفضيل ضجيج.",
          en: "Preference rate above randomness is a learning signal; random preference is noise.",
        },
        nodeIndex: 1,
        payload: "68%",
      },
      {
        title: { ar: "3 · ضبط RLHF أو DPO", en: "3 \u00b7 RLHF or DPO tuning" },
        body: {
          ar: "طريقتان مختلفتان تعتمدان جودة بيانات تفضيل وتمثيلها.",
          en: "Two different methods both depending on preference-data quality and representation.",
        },
        nodeIndex: 2,
        payload: "RLHF",
      },
      {
        title: { ar: "4 · حدود تنحرف", en: "4 \u00b7 Diverging limits" },
        body: {
          ar: "مكافأة بديلة قد تعلم موافقة خاطئة وإطالة بدل فائدة وصدق.",
          en: "A proxy reward may teach wrong agreement and lengthening instead of helpfulness and honesty.",
        },
        nodeIndex: 3,
        payload: "sycophancy",
      },
      {
        title: {
          ar: "5 · تقييم قصد صعب",
          en: "5 \u00b7 Hard intent evaluation",
        },
        body: {
          ar: "مهام قصد بشرائح لهجات تثبت مواءمة حقيقية لا مهذبة سطحية.",
          en: "Intent tasks in dialect slices prove real alignment, not surface politeness.",
        },
        nodeIndex: 4,
        payload: "intent tasks",
      },
    ],
  },
  "ai-safety-ethics/capstone-safety-case-and-risk-assessment": {
    title: {
      ar: "محاكاة: قضية أمان كاملة",
      en: "Simulation: complete safety case",
    },
    intro: {
      ar: "ادعاء سياقي وأدلة وحدود وخطر متبقٍ موقع: حجة تقنع مدققًا متشككًا.",
      en: "Contextual claim, evidence, limits, signed residual risk: an argument convincing a skeptical auditor.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "ادعاء سياقي", en: "Contextual claim" },
        role: {
          ar: "آمن بما يكفي لإطلاق محدد",
          en: "Safe enough for a defined launch",
        },
        detail: {
          ar: "لا أمان مطلق؛ ادعاء بشروط وسياق ومتأثرين محددين.",
          en: "No absolute safety; a claim with conditions, context, and defined affected people.",
        },
        examples: ["claim"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "أدلة لكل خطر", en: "Evidence per risk" },
        role: { ar: "شرائح وبوابات وفريق أحمر", en: "Slices, gates, red team" },
        detail: {
          ar: "كل ادعاء فرعي بدليل اختبار موثق لا بنية حسنة.",
          en: "Every sub-claim with documented test evidence, not good intentions.",
        },
        examples: ["evidence"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "افتراضات وحدود", en: "Assumptions and limits" },
        role: { ar: "أضعف شريحة معلنة", en: "Weakest slice declared" },
        detail: {
          ar: "حدود صادقة قبل أن يكتشفها مدقق تزيد مصداقية القضية.",
          en: "Honest limits before an auditor discovers them increase case credibility.",
        },
        examples: ["limits"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "خطر متبقٍ موقع", en: "Signed residual risk" },
        role: { ar: "مالك قبول مسؤول", en: "Responsible acceptance owner" },
        detail: {
          ar: "باقي خطر يقبل بوعي وتوقيع أو يؤجل إطلاق.",
          en: "Remaining risk accepted consciously with signature, or launch delayed.",
        },
        examples: ["signed"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "قرار ومراجعة حية", en: "Decision and living review" },
        role: { ar: "مواعيد إعادة قياس", en: "Re-measurement dates" },
        detail: {
          ar: "قرار إطلاق أو شرط أو تأجيل وقضية تراجع بتغير عالم.",
          en: "Launch, condition, or delay decision, and a case reviewed as the world changes.",
        },
        examples: ["review"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · ادعاء سياقي", en: "1 \u00b7 Contextual claim" },
        body: {
          ar: "لا أمان مطلق؛ ادعاء بشروط وسياق ومتأثرين محددين.",
          en: "No absolute safety; a claim with conditions, context, and defined affected people.",
        },
        nodeIndex: 0,
        payload: "claim",
      },
      {
        title: { ar: "2 · أدلة لكل خطر", en: "2 \u00b7 Evidence per risk" },
        body: {
          ar: "كل ادعاء فرعي بدليل اختبار موثق لا بنية حسنة.",
          en: "Every sub-claim with documented test evidence, not good intentions.",
        },
        nodeIndex: 1,
        payload: "evidence",
      },
      {
        title: {
          ar: "3 · افتراضات وحدود",
          en: "3 \u00b7 Assumptions and limits",
        },
        body: {
          ar: "حدود صادقة قبل أن يكتشفها مدقق تزيد مصداقية القضية.",
          en: "Honest limits before an auditor discovers them increase case credibility.",
        },
        nodeIndex: 2,
        payload: "limits",
      },
      {
        title: { ar: "4 · خطر متبقٍ موقع", en: "4 \u00b7 Signed residual risk" },
        body: {
          ar: "باقي خطر يقبل بوعي وتوقيع أو يؤجل إطلاق.",
          en: "Remaining risk accepted consciously with signature, or launch delayed.",
        },
        nodeIndex: 3,
        payload: "signed",
      },
      {
        title: {
          ar: "5 · قرار ومراجعة حية",
          en: "5 \u00b7 Decision and living review",
        },
        body: {
          ar: "قرار إطلاق أو شرط أو تأجيل وقضية تراجع بتغير عالم.",
          en: "Launch, condition, or delay decision, and a case reviewed as the world changes.",
        },
        nodeIndex: 4,
        payload: "review",
      },
    ],
  },
};
