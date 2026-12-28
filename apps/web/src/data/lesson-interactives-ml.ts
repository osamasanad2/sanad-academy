import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive simulations for every Machine Learning lesson.
 * Key: `machine-learning/${lessonSlug}` — merged into the main
 * registry in lesson-interactives.ts.
 */
export const machineLearningInteractives: Record<string, LessonInteractive> = {
  "machine-learning/what-is-machine-learning": {
    title: {
      ar: "محاكاة: رحلة تنبؤ بالتسرّب (Churn Prediction Journey)",
      en: "Simulation: a churn prediction journey",
    },
    intro: {
      ar: "انقر كل مرحلة لترى عملها، ثم شغّل الرحلة لتتتبع عميلًا واحدًا من بياناته الخام حتى قرار عرض الاحتفاظ.",
      en: "Click each stage to see its job, then play the journey to trace one customer from raw data to the retention-offer decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: {
          ar: "البيانات التاريخية (Historical Data)",
          en: "Historical data",
        },
        role: {
          ar: "عملاء بقوا وتسرّبوا مع خصائصهم",
          en: "Customers who stayed/churned with traits",
        },
        detail: {
          ar: "أمثلة موسومة من الماضي: عمر الاشتراك والمشتريات والشكاوى، ولكل عميل نتيجة معروفة. جودة هذه البيانات تحدد سقف النموذج.",
          en: "Labeled past examples: tenure, spend, complaints, each with a known outcome. Their quality caps the model.",
        },
        examples: ["tenure", "spend", "complaints", "churned?"],
        hue: 265,
      },
      {
        id: "train",
        label: {
          ar: "التدريب (Training)",
          en: "Training",
        },
        role: {
          ar: "استخراج الأوزان من الأمثلة",
          en: "Extracting weights from examples",
        },
        detail: {
          ar: "يبحث النموذج عن أوزان للميزات تجعل تنبؤاته أقرب للإجابات التاريخية. هنا يتعلم أن الشكاوى ترفع الخطر والعمر يخفضه.",
          en: "The model searches feature weights making predictions closest to historical answers, learning complaints raise risk and tenure lowers it.",
        },
        examples: ["fit(X, y)", "weights"],
        hue: 215,
      },
      {
        id: "predict",
        label: {
          ar: "التنبؤ (Prediction)",
          en: "Prediction",
        },
        role: {
          ar: "احتمال تسرّب عميل جديد",
          en: "New customer's churn probability",
        },
        detail: {
          ar: "عميل لم يره النموذج يمر بالدالة المدرَّبة فيخرج احتمال بين 0 و1، لا قرارًا نهائيًا بعد.",
          en: "An unseen customer passes through the trained function, yielding a probability between 0 and 1, not yet a final decision.",
        },
        examples: ["predict_proba", "0.82"],
        hue: 175,
      },
      {
        id: "decide",
        label: {
          ar: "القرار (Decision)",
          en: "Decision",
        },
        role: {
          ar: "عتبة وتكلفة خطأ وعرض احتفاظ",
          en: "Threshold, error cost, retention offer",
        },
        detail: {
          ar: "نقارن الاحتمال بعتبة حددتها تكلفة الخطأ وميزانية العروض: فوقها نرسل العرض. القرار عملٌ يستخدم النموذج، لا النموذج نفسه.",
          en: "Compare probability to a threshold set by error costs and offer budget: above it, send the offer. The decision uses the model; it is not the model.",
        },
        examples: ["threshold 0.6", "offer"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عميل تاريخي",
          en: "1 · A historical customer",
        },
        body: {
          ar: "عميل اشترك 3 أشهر، شكاوى كثيرة، ثم تسرّب: مثال موسوم واحد من آلاف.",
          en: "Subscribed 3 months, many complaints, then churned: one labeled example of thousands.",
        },
        nodeIndex: 0,
        payload: "tenure=3, complaints=4 → churned",
      },
      {
        title: {
          ar: "2 · النموذج يتعلم",
          en: "2 · The model learns",
        },
        body: {
          ar: "الأوزان تتعدل حتى تقترب التنبؤات من النتائج التاريخية دون حفظها حرفيًا.",
          en: "Weights adjust until predictions approach historical outcomes without memorizing them.",
        },
        nodeIndex: 1,
        payload: "fit()",
      },
      {
        title: {
          ar: "3 · عميل جديد",
          en: "3 · A new customer",
        },
        body: {
          ar: "خصائص عميل اليوم تدخل الدالة المدرَّبة فيخرج احتمال تسرّب 0.82.",
          en: "Today's customer traits enter the trained function; churn probability 0.82 comes out.",
        },
        nodeIndex: 2,
        payload: "p = 0.82",
      },
      {
        title: {
          ar: "4 · قرار العمل",
          en: "4 · Business decision",
        },
        body: {
          ar: "0.82 فوق عتبة 0.6 فيُرسل عرض الاحتفاظ، وتُسجل النتيجة لاحقًا لمراقبة النموذج.",
          en: "0.82 exceeds the 0.6 threshold, so the offer is sent; the outcome is logged later for monitoring.",
        },
        nodeIndex: 3,
        payload: "offer sent ✓",
      },
    ],
  },
  "machine-learning/data-features-and-leakage": {
    title: {
      ar: "محاكاة: صيد التسرّب (Leakage Hunt)",
      en: "Simulation: the leakage hunt",
    },
    intro: {
      ar: "تتبع عمودًا متسربًا يتسلل إلى التدريب فيصنع دقة وهمية، ثم كيف يكشفه فحص الميزة المنفردة.",
      en: "Trace a leaked column sneaking into training creating illusory accuracy, then how the single-feature check exposes it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "table",
        label: {
          ar: "جدول البيانات (Data Table)",
          en: "Data table",
        },
        role: {
          ar: "ميزات مشروعة + عمود مشبوه",
          en: "Legitimate features + a suspicious column",
        },
        detail: {
          ar: "بين أعمدة مشروعة كعمر الاشتراك والشكاوى يختبئ عمود «أُلغي الاشتراك» المشتق من الهدف نفسه.",
          en: "Among legitimate columns like tenure and complaints hides 'subscription cancelled', derived from the target itself.",
        },
        examples: ["tenure", "complaints", "cancelled?"],
        hue: 265,
      },
      {
        id: "train",
        label: {
          ar: "التدريب (Training)",
          en: "Training",
        },
        role: {
          ar: "النموذج يعتمد على المتسرب",
          en: "Model leans on the leak",
        },
        detail: {
          ar: "يجد النموذج أن العمود المتسرب يطابق الإجابة فيعتمد عليه ويهمل الإشارات الحقيقية الضعيفة.",
          en: "The model finds the leaked column matches the answer, leans on it, and ignores weak real signals.",
        },
        examples: ["weight → cancelled"],
        hue: 215,
      },
      {
        id: "eval",
        label: {
          ar: "تقييم وهمي (Illusory Evaluation)",
          en: "Illusory evaluation",
        },
        role: {
          ar: "دقة اختبار 99%",
          en: "99% test accuracy",
        },
        detail: {
          ar: "حتى بيانات الاختبار تحمل العمود المتسرب، فيبدو الأداء مذهلًا وهو قياس لقراءة الإجابة لا للتنبؤ.",
          en: "Even test data carries the leaked column, so performance looks dazzling while measuring answer-reading, not prediction.",
        },
        examples: ["AUC 1.0"],
        hue: 175,
      },
      {
        id: "prod",
        label: {
          ar: "الإنتاج (Production)",
          en: "Production",
        },
        role: {
          ar: "العمود غير موجود لحظة القرار",
          en: "Column absent at decision time",
        },
        detail: {
          ar: "عند التنبؤ الحقيقي لا نعرف من ألغى بعد، فينهار الأداء. الحل: حذف المتسرب وإعادة تقييم صادق.",
          en: "At real prediction we do not yet know who cancelled, so performance collapses. Fix: drop the leak, re-evaluate honestly.",
        },
        examples: ["collapse → honest 79%"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عمود مشبوه يدخل",
          en: "1 · Suspicious column enters",
        },
        body: {
          ar: "«أُلغي الاشتراك» ينضم للميزات دون سؤال عن توقيته.",
          en: "'Subscription cancelled' joins features with no timing question.",
        },
        nodeIndex: 0,
        payload: "cancelled",
      },
      {
        title: {
          ar: "2 · اعتماد كامل",
          en: "2 · Total reliance",
        },
        body: {
          ar: "النموذج يزن المتسرب وحده تقريبًا.",
          en: "The model weights the leak almost alone.",
        },
        nodeIndex: 1,
        payload: "fit()",
      },
      {
        title: {
          ar: "3 · احتفال وهمي",
          en: "3 · Illusory celebration",
        },
        body: {
          ar: "AUC كامل على الاختبار يخدع الفريق.",
          en: "Perfect test AUC deceives the team.",
        },
        nodeIndex: 2,
        payload: "AUC 1.0",
      },
      {
        title: {
          ar: "4 · انهيار ثم إصلاح",
          en: "4 · Collapse then fix",
        },
        body: {
          ar: "الإنتاج يكشف الغياب؛ نحذف ونعيد التقييم الصادق.",
          en: "Production exposes the absence; drop it and re-evaluate honestly.",
        },
        nodeIndex: 3,
        payload: "honest score ✓",
      },
    ],
  },
  "machine-learning/train-test-validation": {
    title: {
      ar: "محاكاة: طيّات التحقق المتقاطع (Cross-Validation Folds)",
      en: "Simulation: cross-validation folds",
    },
    intro: {
      ar: "تتبع خمس طيّات تتناوب: كل مرة طيّة للاختبار وأربع للتدريب، فتتكون صورة أصدق من درجة واحدة.",
      en: "Trace five rotating folds: each time one fold tests and four train, forming a truer picture than one score.",
    },
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: {
          ar: "كل البيانات (All Data)",
          en: "All data",
        },
        role: {
          ar: "تقسيم طبقي إلى 5 طيّات",
          en: "Stratified into 5 folds",
        },
        detail: {
          ar: "تُقسم البيانات خمس طيّات متساوية تحفظ نسبة المتسربين في كلٍّ منها.",
          en: "Data splits into five equal folds preserving churner ratio in each.",
        },
        examples: ["fold 1..5", "stratify"],
        hue: 265,
      },
      {
        id: "fold",
        label: {
          ar: "طيّة اختبار (Test Fold)",
          en: "Test fold",
        },
        role: {
          ar: "طيّة محجوزة هذه الجولة",
          en: "Held out this round",
        },
        detail: {
          ar: "في كل جولة تُحجز طيّة مختلفة للتقييم وتدرَّب الأربع الباقية، فلا يرى النموذج طيّة اختباره.",
          en: "Each round a different fold is held out for evaluation while four train; the model never sees its test fold.",
        },
        examples: ["hold out 20%"],
        hue: 215,
      },
      {
        id: "scores",
        label: {
          ar: "خمس درجات (Five Scores)",
          en: "Five scores",
        },
        role: {
          ar: "متوسط وانحراف معياري",
          en: "Mean and standard deviation",
        },
        detail: {
          ar: "الدرجات الخمس تلخص بمتوسط تقديري وانحراف يقيس عدم اليقين وحساسية النموذج للعينة.",
          en: "Five scores summarize as an estimated mean and a spread measuring uncertainty and sample sensitivity.",
        },
        examples: ["0.796 ± 0.023"],
        hue: 175,
      },
      {
        id: "decide",
        label: {
          ar: "قرار الاختيار (Selection Decision)",
          en: "Selection decision",
        },
        role: {
          ar: "مقارنة عادلة بالأساس والمنافسين",
          en: "Fair comparison to baseline and rivals",
        },
        detail: {
          ar: "نقارن المتوسط والانحراف بخط الأساس ونماذج أخرى على الطيّات نفسها، ثم نحكم أخيرًا على الاختبار المحجوز.",
          en: "Compare mean and spread against baseline and rivals on the same folds, then judge finally on held-out test.",
        },
        examples: ["baseline 0.738"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خمس طيّات",
          en: "1 · Five folds",
        },
        body: {
          ar: "تقسيم طبقي يحفظ نسب الفئات في كل طيّة.",
          en: "Stratified split preserving class ratios per fold.",
        },
        nodeIndex: 0,
        payload: "5 folds",
      },
      {
        title: {
          ar: "2 · تناوب الحجز",
          en: "2 · Rotating holdout",
        },
        body: {
          ar: "كل جولة طيّة اختبار جديدة وأربع تدريب.",
          en: "Each round a new test fold, four training.",
        },
        nodeIndex: 1,
        payload: "round 1..5",
      },
      {
        title: {
          ar: "3 · خمس درجات",
          en: "3 · Five scores",
        },
        body: {
          ar: "متوسط وانحراف بدل رقم واحد محظوظ.",
          en: "Mean and spread instead of one lucky number.",
        },
        nodeIndex: 2,
        payload: "0.796 ± 0.023",
      },
      {
        title: {
          ar: "4 · اختيار عادل",
          en: "4 · Fair selection",
        },
        body: {
          ar: "المقارنة على الطيّات نفسها ضد خط الأساس.",
          en: "Comparison on identical folds against baseline.",
        },
        nodeIndex: 3,
        payload: "model wins ✓",
      },
    ],
  },
  "machine-learning/linear-regression": {
    title: {
      ar: "محاكاة: خط الانحدار والبواقي (Regression Line & Residuals)",
      en: "Simulation: regression line and residuals",
    },
    intro: {
      ar: "تتبع نقاط مبيعات وخطًا يحاول المرور بقلبها، وبواقي تقيس بُعد كل نقطة عنه.",
      en: "Trace sales points and a line trying to pass through their heart, with residuals measuring each point's distance.",
    },
    layout: "flow",
    nodes: [
      {
        id: "points",
        label: {
          ar: "نقاط البيانات (Data Points)",
          en: "Data points",
        },
        role: {
          ar: "إعلان مقابل مبيعات",
          en: "Ads vs sales",
        },
        detail: {
          ar: "كل نقطة أسبوع: إنفاق إعلاني ومبيعات محققة، مع ضجيج طبيعي حول العلاقة الحقيقية.",
          en: "Each point a week: ad spend and realized sales, with natural noise around the true relationship.",
        },
        examples: ["(ads, sales)"],
        hue: 265,
      },
      {
        id: "line",
        label: {
          ar: "الخط المدرَّب (Fitted Line)",
          en: "Fitted line",
        },
        role: {
          ar: "ميل وتقاطع بالمربعات الصغرى",
          en: "Slope and intercept by least squares",
        },
        detail: {
          ar: "يختار التدريب الميل والتقاطع اللذين يقلّلان مجموع مربعات البواقي، فيمر الخط بقلب السحابة.",
          en: "Training picks slope and intercept minimizing squared residuals, passing through the cloud's heart.",
        },
        examples: ["sales = 50 + 8·ads"],
        hue: 215,
      },
      {
        id: "resid",
        label: {
          ar: "البواقي (Residuals)",
          en: "Residuals",
        },
        role: {
          ar: "مسافات عمودية عن الخط",
          en: "Vertical distances from the line",
        },
        detail: {
          ar: "باقي كل نقطة فرق مبيعاتها الحقيقية عن تنبؤ الخط؛ نمطها يشخّص جودة الافتراض الخطي.",
          en: "Each residual is true sales minus line prediction; their pattern diagnoses the linear assumption.",
        },
        examples: ["+6", "-11", "+3"],
        hue: 175,
      },
      {
        id: "metrics",
        label: {
          ar: "المقاييس (Metrics)",
          en: "Metrics",
        },
        role: {
          ar: "MAE وRMSE وR²",
          en: "MAE, RMSE, and R²",
        },
        detail: {
          ar: "تلخص البواقي في أرقام قابلة للمقارنة بخط أساس المتوسط وبنماذج منافسة على بيانات محجوزة.",
          en: "Residuals summarize into numbers comparable to the mean baseline and rivals on held-out data.",
        },
        examples: ["MAE 7.9", "R² 0.9"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سحابة نقاط",
          en: "1 · Point cloud",
        },
        body: {
          ar: "أسابيع مبيعات متناثرة حول علاقة صاعدة.",
          en: "Sales weeks scattered around a rising relationship.",
        },
        nodeIndex: 0,
        payload: "400 weeks",
      },
      {
        title: {
          ar: "2 · خط يمر بالقلب",
          en: "2 · Line through the heart",
        },
        body: {
          ar: "المربعات الصغرى تختار أفضل ميل وتقاطع.",
          en: "Least squares picks the best slope and intercept.",
        },
        nodeIndex: 1,
        payload: "fit()",
      },
      {
        title: {
          ar: "3 · بواقٍ بلا نمط",
          en: "3 · Patternless residuals",
        },
        body: {
          ar: "مسافات عشوائية حول الصفر تعني افتراضًا سليمًا.",
          en: "Random distances around zero mean a sound assumption.",
        },
        nodeIndex: 2,
        payload: "residuals",
      },
      {
        title: {
          ar: "4 · حكم رقمي",
          en: "4 · Numeric verdict",
        },
        body: {
          ar: "MAE وR² ضد خط أساس المتوسط على الاختبار.",
          en: "MAE and R² vs mean baseline on test.",
        },
        nodeIndex: 3,
        payload: "R² 0.9 ✓",
      },
    ],
  },
  "machine-learning/logistic-regression-classification": {
    title: {
      ar: "محاكاة: من الاحتمال إلى القرار (Probability to Decision)",
      en: "Simulation: probability to decision",
    },
    intro: {
      ar: "تتبع عميلًا تتحول خصائصه إلى احتمال تسرّب عبر السيجمويد، ثم عتبة تكلفة تحوله إلى قرار عرض.",
      en: "Trace a customer whose traits become a churn probability via sigmoid, then a cost threshold turns it into an offer decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "features",
        label: {
          ar: "خصائص العميل (Customer Features)",
          en: "Customer features",
        },
        role: {
          ar: "عمر ومشتريات وشكاوى",
          en: "Tenure, spend, complaints",
        },
        detail: {
          ar: "خصائص لحظة التنبؤ تدخل المجموع الموزون بمعاملات تعلمها النموذج من التاريخ.",
          en: "Prediction-time traits enter the weighted sum with coefficients learned from history.",
        },
        examples: ["tenure 4", "complaints 3"],
        hue: 265,
      },
      {
        id: "sigmoid",
        label: {
          ar: "السيجمويد (Sigmoid)",
          en: "Sigmoid",
        },
        role: {
          ar: "ضغط المجموع إلى احتمال",
          en: "Squashes sum to probability",
        },
        detail: {
          ar: "المجموع الموزون الموجب الكبير يصبح احتمالًا قريبًا من 1، والسالب الكبير قريبًا من 0، والصفر يعطي 0.5.",
          en: "Large positive weighted sum becomes probability near 1, large negative near 0, zero gives 0.5.",
        },
        examples: ["z=1.4 → p=0.80"],
        hue: 215,
      },
      {
        id: "threshold",
        label: {
          ar: "عتبة التكلفة (Cost Threshold)",
          en: "Cost threshold",
        },
        role: {
          ar: "0.2 لأن التفويت غالٍ",
          en: "0.2 because misses are expensive",
        },
        detail: {
          ar: "نقارن الاحتمال بعتبة حددتها تكلفة التفويت مقابل العرض، لا بعادة 0.5.",
          en: "Compare probability to a threshold set by miss vs offer cost, not the 0.5 habit.",
        },
        examples: ["p 0.80 ≥ 0.2"],
        hue: 175,
      },
      {
        id: "decision",
        label: {
          ar: "قرار العرض (Offer Decision)",
          en: "Offer decision",
        },
        role: {
          ar: "إرسال وتسجيل النتيجة",
          en: "Send and log outcome",
        },
        detail: {
          ar: "يُرسل عرض الاحتفاظ وتُسجل النتيجة الفعلية لاحقًا لفحص المعايرة والمراقبة.",
          en: "Retention offer sent; actual outcome logged later for calibration checks and monitoring.",
        },
        examples: ["offer sent"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خصائص تدخل",
          en: "1 · Features enter",
        },
        body: {
          ar: "عميل قصير العمر كثير الشكاوى يدخل النموذج.",
          en: "Short-tenure, many-complaints customer enters the model.",
        },
        nodeIndex: 0,
        payload: "tenure=4, complaints=3",
      },
      {
        title: {
          ar: "2 · احتمال يخرج",
          en: "2 · Probability out",
        },
        body: {
          ar: "السيجمويد يحوّل المجموع الموزون إلى 0.80.",
          en: "Sigmoid turns the weighted sum into 0.80.",
        },
        nodeIndex: 1,
        payload: "p = 0.80",
      },
      {
        title: {
          ar: "3 · مقارنة بالعتبة",
          en: "3 · Threshold comparison",
        },
        body: {
          ar: "0.80 فوق عتبة التكلفة 0.2 بفارق كبير.",
          en: "0.80 far exceeds the 0.2 cost threshold.",
        },
        nodeIndex: 2,
        payload: "0.80 ≥ 0.2",
      },
      {
        title: {
          ar: "4 · قرار ومتابعة",
          en: "4 · Decision and follow-up",
        },
        body: {
          ar: "عرض يُرسل ونتيجة تُسجل للمعايرة.",
          en: "Offer sent, outcome logged for calibration.",
        },
        nodeIndex: 3,
        payload: "offer ✓",
      },
    ],
  },
  "machine-learning/decision-trees-random-forests": {
    title: {
      ar: "محاكاة: شجرة أسئلة وغابة تصويت (Question Tree & Voting Forest)",
      en: "Simulation: question tree and voting forest",
    },
    intro: {
      ar: "تتبع عميلًا ينزل شجرة أسئلة حتى ورقة قرار، ثم غابة أشجار متنوعة تصوّت على مصيره.",
      en: "Trace a customer descending a question tree to a decision leaf, then a diverse forest voting on their fate.",
    },
    layout: "flow",
    nodes: [
      {
        id: "root",
        label: {
          ar: "سؤال الجذر (Root Question)",
          en: "Root question",
        },
        role: {
          ar: "أفضل انقسام يقلّل الشوائب",
          en: "Best impurity-reducing split",
        },
        detail: {
          ar: "تبحث الشجرة عن سؤال يفصل المتسربين عن الباقين أنقى فصل: غالبًا الشكاوى أو عمر الاشتراك.",
          en: "The tree seeks a question separating churners from stayers most purely: usually complaints or tenure.",
        },
        examples: ["complaints ≥ 2?"],
        hue: 265,
      },
      {
        id: "branch",
        label: {
          ar: "فروع متسلسلة (Sequential Branches)",
          en: "Sequential branches",
        },
        role: {
          ar: "أسئلة أضيق فأضيق",
          en: "Narrower and narrower questions",
        },
        detail: {
          ar: "كل فرع يضيّق المجموعة بسؤال جديد حتى تصبح الورقة شبه نقية الفئة.",
          en: "Each branch narrows the group with a new question until the leaf is nearly class-pure.",
        },
        examples: ["tenure < 6?"],
        hue: 215,
      },
      {
        id: "leaf",
        label: {
          ar: "ورقة القرار (Decision Leaf)",
          en: "Decision leaf",
        },
        role: {
          ar: "نسبة فئة غالبة",
          en: "Majority class ratio",
        },
        detail: {
          ar: "الورقة تتنبأ بنسبة متسربين فيها: 80% تعني خطرًا عاليًا لا يقينًا.",
          en: "The leaf predicts its churner ratio: 80% means high risk, not certainty.",
        },
        examples: ["80% churn"],
        hue: 175,
      },
      {
        id: "forest",
        label: {
          ar: "تصويت الغابة (Forest Vote)",
          en: "Forest vote",
        },
        role: {
          ar: "متوسط مئات الأشجار المتنوعة",
          en: "Average of hundreds of diverse trees",
        },
        detail: {
          ar: "أشجار مدرَّبة على عينات وميزات مختلفة تصوّت، فيثبت التنبؤ ولا تهيمن شجرة متقلبة واحدة.",
          en: "Trees trained on different samples and features vote, stabilizing prediction beyond any single unstable tree.",
        },
        examples: ["300 trees → 0.74"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال أول",
          en: "1 · First question",
        },
        body: {
          ar: "شكاوى العميل 3 فتتجه يمينًا نحو خطر أعلى.",
          en: "Customer complaints 3, heading right toward higher risk.",
        },
        nodeIndex: 0,
        payload: "complaints=3",
      },
      {
        title: {
          ar: "2 · تضييق",
          en: "2 · Narrowing",
        },
        body: {
          ar: "عمر اشتراكه 4 أشهر فيضيق المسار أكثر.",
          en: "Tenure 4 months narrows the path further.",
        },
        nodeIndex: 1,
        payload: "tenure=4",
      },
      {
        title: {
          ar: "3 · ورقة",
          en: "3 · Leaf",
        },
        body: {
          ar: "ورقة 80% من أمثالها تسرّبوا تاريخيًا.",
          en: "A leaf where 80% of similar customers churned historically.",
        },
        nodeIndex: 2,
        payload: "80%",
      },
      {
        title: {
          ar: "4 · غابة تصوّت",
          en: "4 · Forest votes",
        },
        body: {
          ar: "متوسط 300 شجرة متنوعة يعطي 0.74 أثبت.",
          en: "Averaging 300 diverse trees gives a stabler 0.74.",
        },
        nodeIndex: 3,
        payload: "0.74 ✓",
      },
    ],
  },
  "machine-learning/knn-svm-naive-bayes": {
    title: {
      ar: "محاكاة: جيران وهامش وبايز (Neighbors, Margin & Bayes)",
      en: "Simulation: neighbors, margin, and Bayes",
    },
    intro: {
      ar: "عميل جديد واحد وثلاث فلسفات تصنيف: جيرانه يصوّتون، وهامش SVM يحده، وبايز يحسب أرجحيته.",
      en: "One new customer, three classification philosophies: neighbors vote, SVM margin bounds, Bayes computes odds.",
    },
    layout: "flow",
    nodes: [
      {
        id: "knn",
        label: {
          ar: "تصويت الجيران (Neighbor Vote)",
          en: "Neighbor vote",
        },
        role: {
          ar: "أقرب 15 عميلًا تاريخيًا",
          en: "15 closest historical customers",
        },
        detail: {
          ar: "بعد التطبيع نبحث عن أشبه العملاء: 11 من 15 تسرّبوا فيميل القرار للتسرّب.",
          en: "After scaling we find most similar customers: 11 of 15 churned, leaning churn.",
        },
        examples: ["11/15 churned"],
        hue: 265,
      },
      {
        id: "svm",
        label: {
          ar: "هامش SVM (SVM Margin)",
          en: "SVM margin",
        },
        role: {
          ar: "أي جهة من الحد الفاصل؟",
          en: "Which side of the boundary?",
        },
        detail: {
          ar: "العميل يقع جهة المتسربين من أوسع هامش فاصل، وبعده عن الحد يقيس الثقة النسبية.",
          en: "The customer falls on the churner side of the widest margin; distance to boundary measures relative confidence.",
        },
        examples: ["margin side: churn"],
        hue: 215,
      },
      {
        id: "bayes",
        label: {
          ar: "حساب بايز (Bayes Calculation)",
          en: "Bayes calculation",
        },
        role: {
          ar: "قبلي × احتمالات ميزات",
          en: "Prior × feature likelihoods",
        },
        detail: {
          ar: "نضرب نسبة التسرّب القبلية في احتمال كل خاصية بشرط التسرّب مقابل البقاء، بافتراض استقلال.",
          en: "Multiply prior churn rate by each trait's likelihood under churn vs stay, assuming independence.",
        },
        examples: ["prior 0.35 × likelihoods"],
        hue: 175,
      },
      {
        id: "agree",
        label: {
          ar: "اتفاق العائلات (Family Agreement)",
          en: "Family agreement",
        },
        role: {
          ar: "ثلاث طرق، إشارة واحدة قوية",
          en: "Three paths, one strong signal",
        },
        detail: {
          ar: "حين تتفق فلسفات مختلفة يزداد الاطمئنان؛ وحين تختلف نرجع للتحقق المتقاطع والتكلفة.",
          en: "When different philosophies agree, confidence rises; when they differ, return to CV and cost.",
        },
        examples: ["churn risk high"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · جيران يصوّتون",
          en: "1 · Neighbors vote",
        },
        body: {
          ar: "أشبه 15 عميلًا: 11 تسرّبوا.",
          en: "Most similar 15 customers: 11 churned.",
        },
        nodeIndex: 0,
        payload: "11/15",
      },
      {
        title: {
          ar: "2 · هامش يحسم",
          en: "2 · Margin decides",
        },
        body: {
          ar: "العميل جهة المتسربين من الحد الأوسع.",
          en: "Customer on the churner side of the widest boundary.",
        },
        nodeIndex: 1,
        payload: "churn side",
      },
      {
        title: {
          ar: "3 · بايز يحسب",
          en: "3 · Bayes computes",
        },
        body: {
          ar: "أرجحية لاحقة عالية رغم افتراض الاستقلال.",
          en: "High posterior odds despite independence assumption.",
        },
        nodeIndex: 2,
        payload: "odds ↑",
      },
      {
        title: {
          ar: "4 · إجماع",
          en: "4 · Consensus",
        },
        body: {
          ar: "ثلاث عائلات تتفق: خطر عالٍ يستحق عرضًا.",
          en: "Three families agree: high risk worth an offer.",
        },
        nodeIndex: 3,
        payload: "offer ✓",
      },
    ],
  },
  "machine-learning/feature-engineering-encoding-scaling": {
    title: {
      ar: "محاكاة: خط تجهيز آمن (Safe Preprocessing Pipeline)",
      en: "Simulation: safe preprocessing pipeline",
    },
    intro: {
      ar: "صف عميل خام يمر بوصفات تجهيز لكل نوع عمود داخل خط أنابيب واحد حتى يصل النموذج جاهزًا.",
      en: "A raw customer row passes per-column-type recipes inside one pipeline until it reaches the model ready.",
    },
    layout: "flow",
    nodes: [
      {
        id: "raw",
        label: {
          ar: "صف خام (Raw Row)",
          en: "Raw row",
        },
        role: {
          ar: "مفقود وفئات ووحدات مختلفة",
          en: "Missing, categories, mixed units",
        },
        detail: {
          ar: "عمر ومشتريات مفقودة وخطة نصية وشكاوى: صورة البيانات الحقيقية قبل أي تجهيز.",
          en: "Tenure, missing spend, text plan, complaints: real data before any preprocessing.",
        },
        examples: ["spend = NaN", "plan = pro"],
        hue: 265,
      },
      {
        id: "num",
        label: {
          ar: "وصفة الأعداد (Numeric Recipe)",
          en: "Numeric recipe",
        },
        role: {
          ar: "تعويض وسيط ثم قياس",
          en: "Median impute then scale",
        },
        detail: {
          ar: "المفقود يُعوَّض بوسيط التدريب فقط، ثم تُقاس الأعداد لوحدات موحدة لا تبتلع فيها الكبيرة الصغيرة.",
          en: "Missing imputed with training-only median, then numerics scaled to unified units where large does not swallow small.",
        },
        examples: ["median 58", "z-scores"],
        hue: 215,
      },
      {
        id: "cat",
        label: {
          ar: "وصفة الفئات (Categorical Recipe)",
          en: "Categorical recipe",
        },
        role: {
          ar: "One-Hot آمن من المجهول",
          en: "One-hot safe for unseen",
        },
        detail: {
          ar: "الخطة تتحول لأعمدة ثنائية، وفئة جديدة في الإنتاج تُتجاهل بأمان بدل انهيار النظام.",
          en: "Plan becomes binary columns; a new production category is safely ignored instead of crashing.",
        },
        examples: ["plan_pro = 1"],
        hue: 175,
      },
      {
        id: "model",
        label: {
          ar: "النموذج (Model)",
          en: "Model",
        },
        role: {
          ar: "متجه جاهز نظيف متسق",
          en: "Clean consistent ready vector",
        },
        detail: {
          ar: "يصل النموذج متجه بنفس شكل التدريب حرفيًا في التدريب والاختبار والإنتاج، بلا تسرب ولا انحراف.",
          en: "The model receives a vector identical in shape across training, test, and production, no leakage or skew.",
        },
        examples: ["predict_proba"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صف قذر",
          en: "1 · Dirty row",
        },
        body: {
          ar: "مشتريات مفقودة وخطة نصية تدخلان خط الأنابيب.",
          en: "Missing spend and text plan enter the pipeline.",
        },
        nodeIndex: 0,
        payload: "NaN, pro",
      },
      {
        title: {
          ar: "2 · أعداد تُصلح",
          en: "2 · Numerics fixed",
        },
        body: {
          ar: "تعويض بوسيط التدريب وقياس موحد.",
          en: "Training-median imputation and unified scaling.",
        },
        nodeIndex: 1,
        payload: "impute+scale",
      },
      {
        title: {
          ar: "3 · فئات تُرمّز",
          en: "3 · Categories encoded",
        },
        body: {
          ar: "One-Hot يحول الخطة لأعمدة ثنائية آمنة.",
          en: "One-hot turns plan into safe binary columns.",
        },
        nodeIndex: 2,
        payload: "plan_pro=1",
      },
      {
        title: {
          ar: "4 · تنبؤ متسق",
          en: "4 · Consistent prediction",
        },
        body: {
          ar: "متجه نظيف يصل النموذج كما في التدريب تمامًا.",
          en: "Clean vector reaches the model exactly as in training.",
        },
        nodeIndex: 3,
        payload: "p = 0.31 ✓",
      },
    ],
  },
  "machine-learning/evaluation-metrics-confusion-roc": {
    title: {
      ar: "محاكاة: عتبة تقايض الدقة والاستدعاء (Threshold Trade-off)",
      en: "Simulation: threshold trades precision and recall",
    },
    intro: {
      ar: "حرّك العتبة ذهنيًا عبر الرحلة: إنذارات تتسع فتمسك متسرّبين أكثر وتخطئ أكثر، والمصفوفة تحكي الثمن.",
      en: "Move the threshold through the journey: alarms widen, catching more churners and erring more; the matrix tells the price.",
    },
    layout: "flow",
    nodes: [
      {
        id: "proba",
        label: {
          ar: "احتمالات مرتبة (Ranked Probabilities)",
          en: "Ranked probabilities",
        },
        role: {
          ar: "عملاء من الأعلى خطرًا",
          en: "Customers by descending risk",
        },
        detail: {
          ar: "النموذج يرتب العملاء باحتمال التسرّب؛ العتبة تقطع هذا الترتيب عند نقطة قرار.",
          en: "The model ranks customers by churn probability; the threshold cuts this ranking at a decision point.",
        },
        examples: ["0.95 ... 0.05"],
        hue: 265,
      },
      {
        id: "high",
        label: {
          ar: "عتبة عالية 0.5 (High Threshold)",
          en: "High threshold 0.5",
        },
        role: {
          ar: "إنذارات قليلة دقيقة",
          en: "Few precise alarms",
        },
        detail: {
          ar: "عند 0.5 ننذر بالأوضح خطرًا: دقة إيجابية عالية لكن متسرّبين كثيرين يفوتون بصمت.",
          en: "At 0.5 we alarm the clearest risks: high precision, but many churners slip silently.",
        },
        examples: ["P 0.83 R 0.56"],
        hue: 215,
      },
      {
        id: "low",
        label: {
          ar: "عتبة منخفضة 0.2 (Low Threshold)",
          en: "Low threshold 0.2",
        },
        role: {
          ar: "إنذارات واسعة شاملة",
          en: "Wide inclusive alarms",
        },
        detail: {
          ar: "عند 0.2 نمسك أغلب المتسرّبين لكن عروضًا كثيرة تذهب لمن كانوا سيبقون أصلًا.",
          en: "At 0.2 we catch most churners but many offers go to those who would have stayed anyway.",
        },
        examples: ["P 0.47 R 0.87"],
        hue: 175,
      },
      {
        id: "cost",
        label: {
          ar: "قرار التكلفة (Cost Decision)",
          en: "Cost decision",
        },
        role: {
          ar: "أغلى خلية تحسم",
          en: "Costliest cell decides",
        },
        detail: {
          ar: "تكلفة التفويت مقابل العرض تحسم موضع العتبة، لا عادة 0.5 ولا جمال F1 وحده.",
          en: "Miss cost vs offer cost settles the threshold, not 0.5 habit or F1 beauty alone.",
        },
        examples: ["miss 400 vs offer 15"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ترتيب بالخطر",
          en: "1 · Ranked by risk",
        },
        body: {
          ar: "احتمالات مرتبة من الأعلى إلى الأدنى.",
          en: "Probabilities sorted highest to lowest.",
        },
        nodeIndex: 0,
        payload: "ranked",
      },
      {
        title: {
          ar: "2 · قطع عالٍ",
          en: "2 · High cut",
        },
        body: {
          ar: "عتبة 0.5: دقة عالية واستدعاء متواضع.",
          en: "Threshold 0.5: high precision, modest recall.",
        },
        nodeIndex: 1,
        payload: "P.83 R.56",
      },
      {
        title: {
          ar: "3 · قطع منخفض",
          en: "3 · Low cut",
        },
        body: {
          ar: "عتبة 0.2: استدعاء شبه كامل ودقة أقل.",
          en: "Threshold 0.2: near-complete recall, lower precision.",
        },
        nodeIndex: 2,
        payload: "P.47 R.87",
      },
      {
        title: {
          ar: "4 · تكلفة تحسم",
          en: "4 · Cost decides",
        },
        body: {
          ar: "تفويت غالٍ يبرر القطع المنخفض.",
          en: "Expensive misses justify the low cut.",
        },
        nodeIndex: 3,
        payload: "threshold 0.2 ✓",
      },
    ],
  },
  "machine-learning/overfitting-regularization-bias-variance": {
    title: {
      ar: "محاكاة: منحنى تعلم وتنظيم (Learning Curve & Regularization)",
      en: "Simulation: learning curve and regularization",
    },
    intro: {
      ar: "نموذج يحفظ ثم يُروَّض: فجوة تدريب وتحقق تنكمش بالبيانات والتنظيم حتى يستقر التعميم.",
      en: "A memorizing model tamed: train-validation gap shrinks with data and regularization until generalization stabilizes.",
    },
    layout: "flow",
    nodes: [
      {
        id: "memorize",
        label: {
          ar: "حفظ (Memorization)",
          en: "Memorization",
        },
        role: {
          ar: "تدريب كامل وتحقق ضعيف",
          en: "Perfect train, weak validation",
        },
        detail: {
          ar: "شجرة عميقة تحفظ كل عميل تدريبي بضجيجه، فتتألق تدريبًا وتتعثر على الجديد.",
          en: "A deep tree memorizes every training customer with noise, shining in training, stumbling on new data.",
        },
        examples: ["train 1.0", "valid 0.74"],
        hue: 265,
      },
      {
        id: "diagnose",
        label: {
          ar: "تشخيص المنحنى (Curve Diagnosis)",
          en: "Curve diagnosis",
        },
        role: {
          ar: "فجوة كبيرة = تباين",
          en: "Large gap = variance",
        },
        detail: {
          ar: "منحنى التعلم يبين فجوة تتقلص ببيانات أكثر: تباين يعالج لا تحيز يعمّق.",
          en: "The learning curve shows a gap shrinking with more data: variance to treat, not bias to deepen.",
        },
        examples: ["gap ↓ with n"],
        hue: 215,
      },
      {
        id: "regularize",
        label: {
          ar: "تنظيم وقيود (Regularize & Constrain)",
          en: "Regularize and constrain",
        },
        role: {
          ar: "عمق وL1/L2 وإيقاف مبكر",
          en: "Depth, L1/L2, early stopping",
        },
        detail: {
          ar: "نقيّد العمق ونعاقب المعاملات الضخمة فيتخلى النموذج عن حفظ الضجيج لصالح نمط عام.",
          en: "Constrain depth and penalize huge coefficients so the model drops noise memorization for general pattern.",
        },
        examples: ["alpha tuned by CV"],
        hue: 175,
      },
      {
        id: "generalize",
        label: {
          ar: "تعميم مستقر (Stable Generalization)",
          en: "Stable generalization",
        },
        role: {
          ar: "فجوة صغيرة وأداء صادق",
          en: "Small gap, honest performance",
        },
        detail: {
          ar: "تدريب وتحقق متقاربان عند أداء جيد: نموذج يعمّم بثقة على عملاء لم يرهم.",
          en: "Train and validation close at good performance: a model generalizing confidently to unseen customers.",
        },
        examples: ["valid 0.79 ✓"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حفظ ضجيج",
          en: "1 · Noise memorized",
        },
        body: {
          ar: "تدريب كامل يخفي تحققًا ضعيفًا.",
          en: "Perfect training hides weak validation.",
        },
        nodeIndex: 0,
        payload: "1.0 vs 0.74",
      },
      {
        title: {
          ar: "2 · منحنى يشخّص",
          en: "2 · Curve diagnoses",
        },
        body: {
          ar: "فجوة تتقلص بالبيانات: تباين.",
          en: "Gap shrinks with data: variance.",
        },
        nodeIndex: 1,
        payload: "variance",
      },
      {
        title: {
          ar: "3 · ترويض",
          en: "3 · Taming",
        },
        body: {
          ar: "قيود وتنظيم مضبوط بالتحقق.",
          en: "Constraints and CV-tuned regularization.",
        },
        nodeIndex: 2,
        payload: "regularize",
      },
      {
        title: {
          ar: "4 · تعميم",
          en: "4 · Generalization",
        },
        body: {
          ar: "فجوة صغيرة وأداء يثبت على الجديد.",
          en: "Small gap, performance holds on new data.",
        },
        nodeIndex: 3,
        payload: "0.79 ✓",
      },
    ],
  },
  "machine-learning/hyperparameter-tuning-pipelines": {
    title: {
      ar: "محاكاة: بحث معاملات بلا خداع (Honest Hyperparameter Search)",
      en: "Simulation: honest hyperparameter search",
    },
    intro: {
      ar: "تركيبات تتنافس على طيّات تحقق، وفائز يُعاد تدريبه ويُحكم عليه باختبار لم يشارك في الاختيار.",
      en: "Combinations compete on validation folds; the winner refits and is judged on a test that took no part in selection.",
    },
    layout: "flow",
    nodes: [
      {
        id: "space",
        label: {
          ar: "فضاء البحث (Search Space)",
          en: "Search space",
        },
        role: {
          ar: "نطاقات لوغاريتمية عاقلة",
          en: "Sane log-scale ranges",
        },
        detail: {
          ar: "نعلن نطاقات C لوغاريتميًا وعمقًا خطيًا وميزانية تركيبات قبل رؤية أي نتيجة.",
          en: "Declare C log ranges, depth linear, and a combination budget before seeing any result.",
        },
        examples: ["C: 0.01..100"],
        hue: 265,
      },
      {
        id: "folds",
        label: {
          ar: "منافسة الطيّات (Fold Competition)",
          en: "Fold competition",
        },
        role: {
          ar: "كل تركيبة تحقق متقاطع كامل",
          en: "Each combination full CV",
        },
        detail: {
          ar: "كل تركيبة تُدرَّب وتُقيَّم على طيّات التحقق نفسها داخل خط أنابيب كامل بلا تسرب تجهيز.",
          en: "Each combination trains and evaluates on identical validation folds inside a full pipeline, no preprocessing leakage.",
        },
        examples: ["5-fold AUC"],
        hue: 215,
      },
      {
        id: "winner",
        label: {
          ar: "فائز بفارق يتجاوز الضجيج (Winner Beyond Noise)",
          en: "Winner beyond noise",
        },
        role: {
          ar: "أبسط عند التعادل",
          en: "Simplest on ties",
        },
        detail: {
          ar: "نختار الأفضل بفارق يتجاوز انحراف الطيّات، وعند التعادل الأبسط أو الأقوى تنظيمًا.",
          en: "Pick the best beyond fold spread; on ties, the simplest or most regularized.",
        },
        examples: ["best C = 0.01"],
        hue: 175,
      },
      {
        id: "judge",
        label: {
          ar: "حكم الاختبار الأخير (Final Test Judgment)",
          en: "Final test judgment",
        },
        role: {
          ar: "مرة واحدة بلا ضبط بعده",
          en: "Once, no tuning after",
        },
        detail: {
          ar: "الفائز يُعاد تدريبه على كل التدريب ويُحكم باختبار محجوز مرة واحدة، فلا يتلوث الحكم بالاختيار.",
          en: "Winner refits on all training and is judged once on held-out test, uncontaminated by selection.",
        },
        examples: ["test AUC ✓"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فضاء معلن",
          en: "1 · Declared space",
        },
        body: {
          ar: "نطاقات وميزانية ومقياس قبل التجارب.",
          en: "Ranges, budget, metric before trials.",
        },
        nodeIndex: 0,
        payload: "grid declared",
      },
      {
        title: {
          ar: "2 · منافسة عادلة",
          en: "2 · Fair competition",
        },
        body: {
          ar: "طيّات واحدة وخط أنابيب كامل لكل تركيبة.",
          en: "Identical folds, full pipeline per combination.",
        },
        nodeIndex: 1,
        payload: "CV race",
      },
      {
        title: {
          ar: "3 · فائز حذر",
          en: "3 · Cautious winner",
        },
        body: {
          ar: "فارق يتجاوز الضجيج أو بساطة عند تعادل.",
          en: "Gap beyond noise, or simplicity on ties.",
        },
        nodeIndex: 2,
        payload: "C = 0.01",
      },
      {
        title: {
          ar: "4 · حكم أخير",
          en: "4 · Final judgment",
        },
        body: {
          ar: "اختبار محجوز مرة واحدة بلا ضبط بعده.",
          en: "Held-out test once, no tuning after.",
        },
        nodeIndex: 3,
        payload: "honest ✓",
      },
    ],
  },
  "machine-learning/clustering-kmeans-dbscan": {
    title: {
      ar: "محاكاة: شرائح تتبلور حول مراكز (Segments Crystallizing)",
      en: "Simulation: segments crystallizing around centers",
    },
    intro: {
      ar: "عملاء متناثرون تتجمع حولهم مراكز تتحرك حتى تستقر شرائح قابلة للتسمية والفعل.",
      en: "Scattered customers with centers moving among them until actionable, nameable segments stabilize.",
    },
    layout: "flow",
    nodes: [
      {
        id: "scatter",
        label: {
          ar: "عملاء متناثرون (Scattered Customers)",
          en: "Scattered customers",
        },
        role: {
          ar: "بلا وسوم ولا شرائح بعد",
          en: "No labels or segments yet",
        },
        detail: {
          ar: "نقاط عملاء في فضاء عمر ومشتريات وشكاوى، وبنية شرائح خفية تنتظر اكتشافًا.",
          en: "Customer points in tenure-spend-complaints space, hidden segment structure awaiting discovery.",
        },
        examples: ["600 customers"],
        hue: 265,
      },
      {
        id: "assign",
        label: {
          ar: "إسناد لأقرب مركز (Nearest-Center Assignment)",
          en: "Nearest-center assignment",
        },
        role: {
          ar: "كل عميل لأقرب مركز مؤقت",
          en: "Each customer to nearest tentative center",
        },
        detail: {
          ar: "مراكز أولية تجذب أقرب العملاء إليها فتتكون مجموعات مؤقتة حولها.",
          en: "Initial centers attract nearest customers, forming tentative groups around them.",
        },
        examples: ["assign"],
        hue: 215,
      },
      {
        id: "update",
        label: {
          ar: "تحديث المراكز (Center Update)",
          en: "Center update",
        },
        role: {
          ar: "مراكز تنتقل لمتوسطات مجموعاتها",
          en: "Centers move to group means",
        },
        detail: {
          ar: "تتحرك المراكز لقلب مجموعاتها ويعاد الإسناد حتى تستقر الشرائح ولا يتغير انتماء أحد.",
          en: "Centers move to group hearts and reassignment repeats until segments stabilize and membership stops changing.",
        },
        examples: ["iterate to converge"],
        hue: 175,
      },
      {
        id: "name",
        label: {
          ar: "تسمية وفعل (Name & Act)",
          en: "Name and act",
        },
        role: {
          ar: "شرائح بلغة عمل وأفعال مختلفة",
          en: "Business-named segments, different actions",
        },
        detail: {
          ar: "مراكز بوحدات حقيقية تسمّي: مخلصون كبار، جدد مترددون، صيادو خصومات، ولكلٍّ فعل احتفاظ مختلف.",
          en: "Real-unit centers name them: loyal big spenders, hesitant newcomers, discount hunters, each with a different retention action.",
        },
        examples: ["3 segments ✓"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تناثر بلا وسوم",
          en: "1 · Unlabeled scatter",
        },
        body: {
          ar: "عملاء بلا شرائح معلنة وبنية خفية.",
          en: "Customers with no declared segments, hidden structure.",
        },
        nodeIndex: 0,
        payload: "600 points",
      },
      {
        title: {
          ar: "2 · إسناد أول",
          en: "2 · First assignment",
        },
        body: {
          ar: "كل عميل لأقرب مركز مؤقت.",
          en: "Each customer to nearest tentative center.",
        },
        nodeIndex: 1,
        payload: "assign",
      },
      {
        title: {
          ar: "3 · مراكز تستقر",
          en: "3 · Centers settle",
        },
        body: {
          ar: "تكرار إسناد وتحديث حتى الثبات.",
          en: "Assign-update repeats until stable.",
        },
        nodeIndex: 2,
        payload: "converged",
      },
      {
        title: {
          ar: "4 · شرائح تُسمّى",
          en: "4 · Segments named",
        },
        body: {
          ar: "أسماء عمل وأفعال احتفاظ مختلفة لكل شريحة.",
          en: "Business names and different retention actions per segment.",
        },
        nodeIndex: 3,
        payload: "3 segments ✓",
      },
    ],
  },
  "machine-learning/dimensionality-reduction-pca": {
    title: {
      ar: "محاكاة: ضغط أبعاد بمكونات رئيسية (PCA Compression)",
      en: "Simulation: PCA dimension compression",
    },
    intro: {
      ar: "سحابة عملاء ثلاثية الأبعاد تُدار لمحاور تباين أعظم ثم تُسقط لبعدين يحتفظان بأغلب البنية.",
      en: "A 3D customer cloud rotates to maximum-variance axes, then projects to two dimensions keeping most structure.",
    },
    layout: "flow",
    nodes: [
      {
        id: "cloud",
        label: {
          ar: "سحابة أصلية (Original Cloud)",
          en: "Original cloud",
        },
        role: {
          ar: "عمر ومشتريات وشكاوى مترابطة",
          en: "Correlated tenure, spend, complaints",
        },
        detail: {
          ar: "ميزات مترابطة تعني بنية أبسط خفية: عملاء ذوو قيمة ورضا مقابل مترددين.",
          en: "Correlated features imply hidden simpler structure: valuable satisfied customers vs hesitant ones.",
        },
        examples: ["3 features"],
        hue: 265,
      },
      {
        id: "rotate",
        label: {
          ar: "تدوير لمحاور تباين (Rotate to Variance Axes)",
          en: "Rotate to variance axes",
        },
        role: {
          ar: "مكون أول أكبر انتشار",
          en: "First component widest spread",
        },
        detail: {
          ar: "يدور الفضاء حتى يصطف المكون الأول مع أكبر انتشار للسحابة والثاني مع أكبر متبقٍّ متعامد.",
          en: "Space rotates until PC1 aligns with the cloud's widest spread, PC2 with widest orthogonal remainder.",
        },
        examples: ["PC1 62% variance"],
        hue: 215,
      },
      {
        id: "project",
        label: {
          ar: "إسقاط لبعدين (Project to 2D)",
          en: "Project to 2D",
        },
        role: {
          ar: "احتفاظ 92% تباينًا",
          en: "Keeping 92% variance",
        },
        detail: {
          ar: "إسقاط النقاط على المكونين الأولين يرسم شرائح واضحة بخسارة تباين صغيرة موثقة.",
          en: "Projecting points onto the first two components draws clear segments with small documented variance loss.",
        },
        examples: ["92% kept"],
        hue: 175,
      },
      {
        id: "use",
        label: {
          ar: "استخدام واعٍ (Conscious Use)",
          en: "Conscious use",
        },
        role: {
          ar: "تصور أو ضغط قبل نموذج بتحقق",
          en: "Visualize or compress pre-model with CV",
        },
        detail: {
          ar: "الرسم يشرح الشرائح، والضغط قبل نموذج يُحكم بأداء النموذج بتحقق متقاطع لا بالتباين وحده.",
          en: "The plot explains segments; pre-model compression is judged by CV model performance, not variance alone.",
        },
        examples: ["plot + CV check"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سحابة مترابطة",
          en: "1 · Correlated cloud",
        },
        body: {
          ar: "ميزات تتحرك معًا فتخفي بنية أبسط.",
          en: "Features move together, hiding simpler structure.",
        },
        nodeIndex: 0,
        payload: "3D cloud",
      },
      {
        title: {
          ar: "2 · محاور أعظم تباين",
          en: "2 · Max-variance axes",
        },
        body: {
          ar: "تدوير يصطف مع انتشار السحابة الأكبر.",
          en: "Rotation aligns with the cloud's widest spread.",
        },
        nodeIndex: 1,
        payload: "PC1 62%",
      },
      {
        title: {
          ar: "3 · إسقاط أمين",
          en: "3 · Faithful projection",
        },
        body: {
          ar: "بعدان يحتفظان 92% من التباين.",
          en: "Two dimensions keep 92% of variance.",
        },
        nodeIndex: 2,
        payload: "92% kept",
      },
      {
        title: {
          ar: "4 · استخدام متحقق",
          en: "4 · Validated use",
        },
        body: {
          ar: "تصور للشرح وضغط يُحكم بأداء نموذج.",
          en: "Plot to explain; compression judged by model performance.",
        },
        nodeIndex: 3,
        payload: "CV ✓",
      },
    ],
  },
  "machine-learning/gradient-boosting-xgboost": {
    title: {
      ar: "محاكاة: أشجار تصحح أخطاء بعضها (Trees Correcting Each Other)",
      en: "Simulation: trees correcting each other",
    },
    intro: {
      ar: "شجرة أولى تخطئ، وتالية تتعلم بواقيها، وخطوات حذرة بمعدل تعلم حتى يوقف التحقق التقدم.",
      en: "A first tree errs, the next learns its residuals, cautious learning-rate steps until validation halts progress.",
    },
    layout: "flow",
    nodes: [
      {
        id: "first",
        label: {
          ar: "شجرة أولى (First Tree)",
          en: "First tree",
        },
        role: {
          ar: "تنبؤ خشن وبواقٍ كبيرة",
          en: "Rough prediction, large residuals",
        },
        detail: {
          ar: "شجرة ضحلة أولى تلتقط النمط العام وتترك أخطاء منهجية: جدد كثيري الشكاوى يُقلَّل خطرهم.",
          en: "A first shallow tree captures the general pattern, leaving systematic errors: new many-complaint customers underestimated.",
        },
        examples: ["rough risk"],
        hue: 265,
      },
      {
        id: "residual",
        label: {
          ar: "تعلم البواقي (Residual Learning)",
          en: "Residual learning",
        },
        role: {
          ar: "شجرة تالية تصحح الأخطاء",
          en: "Next tree corrects errors",
        },
        detail: {
          ar: "الشجرة التالية لا تتعلم الهدف من الصفر بل بواقي أخطاء سابقتها، مركزة على ما فاتها.",
          en: "The next tree learns not the target from scratch but predecessors' residual errors, focusing on what was missed.",
        },
        examples: ["fit residuals"],
        hue: 215,
      },
      {
        id: "rate",
        label: {
          ar: "معدل تعلم حذر (Cautious Learning Rate)",
          en: "Cautious learning rate",
        },
        role: {
          ar: "تصحيح جزئي كل خطوة",
          en: "Partial correction each step",
        },
        detail: {
          ar: "كل تصحيح يُضرب في 0.05 فتتقدم مئات الأشجار بخطوات صغيرة آمنة بدل قفزة واحدة مفرطة.",
          en: "Each correction multiplies by 0.05, so hundreds of trees advance in small safe steps instead of one excessive leap.",
        },
        examples: ["lr = 0.05"],
        hue: 175,
      },
      {
        id: "stop",
        label: {
          ar: "إيقاف مبكر (Early Stopping)",
          en: "Early stopping",
        },
        role: {
          ar: "تحقق يوقف عند الذروة",
          en: "Validation halts at the peak",
        },
        detail: {
          ar: "حين يتوقف تحسن التحقق تتوقف الأشجار قبل حفظ الضجيج، فيُحفظ أفضل نموذج لا آخره.",
          en: "When validation improvement stops, trees halt before memorizing noise, keeping the best model, not the last.",
        },
        examples: ["stop at 58 trees"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تنبؤ خشن",
          en: "1 · Rough prediction",
        },
        body: {
          ar: "شجرة أولى تلتقط العام وتخطئ منهجيًا.",
          en: "First tree captures the general, errs systematically.",
        },
        nodeIndex: 0,
        payload: "rough",
      },
      {
        title: {
          ar: "2 · تصحيح بواقٍ",
          en: "2 · Residual correction",
        },
        body: {
          ar: "شجرة تالية تتعلم أخطاء سابقتها.",
          en: "Next tree learns predecessors' errors.",
        },
        nodeIndex: 1,
        payload: "residuals",
      },
      {
        title: {
          ar: "3 · خطوات حذرة",
          en: "3 · Cautious steps",
        },
        body: {
          ar: "معدل 0.05 يجزّئ كل تصحيح.",
          en: "Rate 0.05 fractions each correction.",
        },
        nodeIndex: 2,
        payload: "lr 0.05",
      },
      {
        title: {
          ar: "4 · وقف عند ذروة",
          en: "4 · Stop at peak",
        },
        body: {
          ar: "تحقق يوقف قبل حفظ الضجيج.",
          en: "Validation stops before noise memorization.",
        },
        nodeIndex: 3,
        payload: "58 trees ✓",
      },
    ],
  },
  "machine-learning/imbalanced-data-thresholds-costs": {
    title: {
      ar: "محاكاة: صيد نادر بميزانية مراجعة (Rare Hunt on a Review Budget)",
      en: "Simulation: rare hunt on a review budget",
    },
    intro: {
      ar: "احتيال نادر يختبئ في بحر معاملات، ونموذج يرتب الخطر لمراجعة أعلى نسبة بميزانية ثابتة.",
      en: "Rare fraud hides in a sea of transactions; a model ranks risk to review the top slice on a fixed budget.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sea",
        label: {
          ar: "بحر معاملات (Transaction Sea)",
          en: "Transaction sea",
        },
        role: {
          ar: "96% سليمة و4% احتيال",
          en: "96% legit, 4% fraud",
        },
        detail: {
          ar: "نموذج كسول يقول سليم دائمًا يبدو دقيقًا 96% ولا يمسك احتيالًا واحدًا.",
          en: "A lazy always-legit model looks 96% accurate and catches zero fraud.",
        },
        examples: ["accuracy trap"],
        hue: 265,
      },
      {
        id: "rank",
        label: {
          ar: "ترتيب بالخطر (Risk Ranking)",
          en: "Risk ranking",
        },
        role: {
          ar: "احتمالات موزونة الفئات",
          en: "Class-weighted probabilities",
        },
        detail: {
          ar: "أوزان فئات تنبّه النموذج للأقلية فيرتب المعاملات من الأعلى خطرًا إلى الأدنى.",
          en: "Class weights alert the model to the minority, ranking transactions highest to lowest risk.",
        },
        examples: ["ranked list"],
        hue: 215,
      },
      {
        id: "budget",
        label: {
          ar: "ميزانية مراجعة (Review Budget)",
          en: "Review budget",
        },
        role: {
          ar: "أعلى 2% فقط تُراجع بشريًا",
          en: "Only top 2% human-reviewed",
        },
        detail: {
          ar: "فريق المراجعة يفحص أعلى 2% خطرًا؛ دقة هذه الشريحة واستدعاؤها مقياسا القرار الحقيقي.",
          en: "Review team checks top 2% risk; this slice's precision and recall are the real decision metrics.",
        },
        examples: ["Precision@2%"],
        hue: 175,
      },
      {
        id: "value",
        label: {
          ar: "قيمة مقاسة (Measured Value)",
          en: "Measured value",
        },
        role: {
          ar: "مقارنة بمراجعة عشوائية",
          en: "Vs random review",
        },
        detail: {
          ar: "إمساك أضعاف ما تمسكه مراجعة عشوائية بنفس الميزانية هو قيمة النموذج التشغيلية الصريحة.",
          en: "Catching multiples of random review on the same budget is the model's explicit operational value.",
        },
        examples: ["lift vs random ✓"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فخ الدقة",
          en: "1 · Accuracy trap",
        },
        body: {
          ar: "98% دقة وصفر كشف احتيال.",
          en: "98% accuracy, zero fraud caught.",
        },
        nodeIndex: 0,
        payload: "lazy model",
      },
      {
        title: {
          ar: "2 · ترتيب خطر",
          en: "2 · Risk ranking",
        },
        body: {
          ar: "أوزان فئات ترتب المعاملات بالخطر.",
          en: "Class weights rank transactions by risk.",
        },
        nodeIndex: 1,
        payload: "ranked",
      },
      {
        title: {
          ar: "3 · مراجعة مركزة",
          en: "3 · Focused review",
        },
        body: {
          ar: "أعلى 2% تتركز فيها أغلب الإمساكات.",
          en: "Top 2% concentrates most catches.",
        },
        nodeIndex: 2,
        payload: "Precision@2%",
      },
      {
        title: {
          ar: "4 · قيمة مثبتة",
          en: "4 · Proven value",
        },
        body: {
          ar: "أضعاف مراجعة عشوائية بنفس الميزانية.",
          en: "Multiples of random review, same budget.",
        },
        nodeIndex: 3,
        payload: "lift ✓",
      },
    ],
  },
  "machine-learning/time-series-forecasting": {
    title: {
      ar: "محاكاة: تنبؤ مبيعات بموسمية (Seasonal Sales Forecasting)",
      en: "Simulation: seasonal sales forecasting",
    },
    intro: {
      ar: "مبيعات تصعد باتجاه وتتموج أسبوعيًا، وخط أساس موسمي ونموذج تأخير يتنافسان على مستقبل محجوز.",
      en: "Sales rise with trend and wave weekly; seasonal baseline and lag model compete on held-out future.",
    },
    layout: "flow",
    nodes: [
      {
        id: "series",
        label: {
          ar: "سلسلة مبيعات (Sales Series)",
          en: "Sales series",
        },
        role: {
          ar: "اتجاه وموسمية وضجيج",
          en: "Trend, seasonality, noise",
        },
        detail: {
          ar: "مبيعات يومية سنتين: صعود بطيء وموجة أسبوعية وسنوية وضجيج يومي حولهما.",
          en: "Two years daily sales: slow rise, weekly and yearly waves, daily noise around them.",
        },
        examples: ["730 days"],
        hue: 265,
      },
      {
        id: "baseline",
        label: {
          ar: "موسمي ساذج (Seasonal Naive)",
          en: "Seasonal naive",
        },
        role: {
          ar: "نفس اليوم الأسبوع الماضي",
          en: "Same weekday last week",
        },
        detail: {
          ar: "خط أساس يكرر آخر أسبوع؛ قوي مدهش حين الموسمية منتظمة والاتجاه بطيء.",
          en: "Baseline repeating last week; surprisingly strong when seasonality is regular and trend slow.",
        },
        examples: ["repeat last week"],
        hue: 215,
      },
      {
        id: "lags",
        label: {
          ar: "ميزات تأخير (Lag Features)",
          en: "Lag features",
        },
        role: {
          ar: "أمس وأسبوع ومتوسطات مزاحة",
          en: "Yesterday, week, shifted means",
        },
        detail: {
          ar: "نموذج يرى مبيعات ماضية ومتوسطات مزاحة وتقويمًا، كلها قبل لحظة التنبؤ بلا تسرب.",
          en: "Model sees past sales, shifted means, calendar, all pre-prediction without leakage.",
        },
        examples: ["lag1 lag7 roll7"],
        hue: 175,
      },
      {
        id: "future",
        label: {
          ar: "مستقبل محجوز (Held-Out Future)",
          en: "Held-out future",
        },
        role: {
          ar: "28 يومًا لم تُرَ في التدريب",
          en: "28 days unseen in training",
        },
        detail: {
          ar: "الحكم على أيام مستقبلية فعلية بأخطاء وفترات عدم يقين تتسع مع أفق التنبؤ.",
          en: "Judgment on actual future days with errors and uncertainty intervals widening by horizon.",
        },
        examples: ["MAE + intervals"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · موجة واتجاه",
          en: "1 · Wave and trend",
        },
        body: {
          ar: "مبيعات تتموج أسبوعيًا وتصعد ببطء.",
          en: "Sales wave weekly and rise slowly.",
        },
        nodeIndex: 0,
        payload: "730 days",
      },
      {
        title: {
          ar: "2 · أساس موسمي",
          en: "2 · Seasonal baseline",
        },
        body: {
          ar: "تكرار آخر أسبوع خط أساس صعب.",
          en: "Repeating last week is a hard baseline.",
        },
        nodeIndex: 1,
        payload: "seasonal naive",
      },
      {
        title: {
          ar: "3 · نموذج تأخير",
          en: "3 · Lag model",
        },
        body: {
          ar: "ميزات ماضية صادقة زمنيًا تتنبأ.",
          en: "Honest temporal lag features forecast.",
        },
        nodeIndex: 2,
        payload: "lag features",
      },
      {
        title: {
          ar: "4 · حكم مستقبلي",
          en: "4 · Future judgment",
        },
        body: {
          ar: "28 يومًا محجوزة وفترات عدم يقين.",
          en: "28 held-out days and uncertainty intervals.",
        },
        nodeIndex: 3,
        payload: "MAE ✓",
      },
    ],
  },
  "machine-learning/recommender-systems": {
    title: {
      ar: "محاكاة: توصية بعوامل كامنة (Latent-Factor Recommendation)",
      en: "Simulation: latent-factor recommendation",
    },
    intro: {
      ar: "مصفوفة تفاعلات متناثرة تُضغط لعوامل ذوق خفية، فتُتنبأ منتجات لم يجربها عميل وتُرتّب قائمته.",
      en: "A sparse interaction matrix compresses to hidden taste factors, predicting untried products and ranking a customer's list.",
    },
    layout: "flow",
    nodes: [
      {
        id: "matrix",
        label: {
          ar: "مصفوفة متناثرة (Sparse Matrix)",
          en: "Sparse matrix",
        },
        role: {
          ar: "عملاء × منتجات أغلبها فارغ",
          en: "Customers × products, mostly empty",
        },
        detail: {
          ar: "كل عميل قيّم منتجات قليلة من كتالوج ضخم؛ الفراغ هو التحدي والمعلومة معًا.",
          en: "Each customer rated few products from a huge catalog; emptiness is both challenge and information.",
        },
        examples: ["12% observed"],
        hue: 265,
      },
      {
        id: "factors",
        label: {
          ar: "عوامل كامنة (Latent Factors)",
          en: "Latent factors",
        },
        role: {
          ar: "متجهات ذوق خفية للطرفين",
          en: "Hidden taste vectors both sides",
        },
        detail: {
          ar: "SVD يضغط المصفوفة لمتجهات عميل ومنتج في فضاء ذوق لا أسماء له لكنه يلتقط تشابه جمهور.",
          en: "SVD compresses the matrix to customer/product vectors in an unnamed taste space capturing audience similarity.",
        },
        examples: ["10 factors"],
        hue: 215,
      },
      {
        id: "predict",
        label: {
          ar: "تنبؤ خانات فارغة (Predict Empty Cells)",
          en: "Predict empty cells",
        },
        role: {
          ar: "حاصل ضرب متجهين",
          en: "Dot product of vectors",
        },
        detail: {
          ar: "ضرب متجه عميل في متجه منتج يتنبأ تقييمه لمنتج لم يجربه، فيرشح الأعلى تنبؤًا.",
          en: "Customer vector dot product vector predicts rating for an untried product, nominating highest predictions.",
        },
        examples: ["predicted 4.8"],
        hue: 175,
      },
      {
        id: "list",
        label: {
          ar: "قائمة متوازنة (Balanced List)",
          en: "Balanced list",
        },
        role: {
          ar: "دقة وتنوع واكتشاف",
          en: "Accuracy, diversity, discovery",
        },
        detail: {
          ar: "إعادة ترتيب تمزج أعلى تنبؤات بتنوع واكتشاف مقصود حتى لا تضيق فقاعة الذوق.",
          en: "Reranking mixes top predictions with diversity and deliberate discovery so the taste bubble does not narrow.",
        },
        examples: ["top-5 list ✓"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فراغ ضخم",
          en: "1 · Huge emptiness",
        },
        body: {
          ar: "أغلب خانات المصفوفة فارغة تنتظر تنبؤًا.",
          en: "Most matrix cells empty, awaiting prediction.",
        },
        nodeIndex: 0,
        payload: "12% filled",
      },
      {
        title: {
          ar: "2 · ذوق خفي",
          en: "2 · Hidden taste",
        },
        body: {
          ar: "عوامل كامنة تلتقط تشابه جمهور بلا تسمية.",
          en: "Latent factors capture audience similarity unnamed.",
        },
        nodeIndex: 1,
        payload: "SVD",
      },
      {
        title: {
          ar: "3 · تنبؤ مرشحين",
          en: "3 · Candidate prediction",
        },
        body: {
          ar: "خانات فارغة تُملأ تنبؤيًا وتُرتّب.",
          en: "Empty cells filled predictively and ranked.",
        },
        nodeIndex: 2,
        payload: "4.8 predicted",
      },
      {
        title: {
          ar: "4 · قائمة حية",
          en: "4 · Living list",
        },
        body: {
          ar: "دقة وتنوع واكتشاف في أعلى خمسة.",
          en: "Accuracy, diversity, discovery in top five.",
        },
        nodeIndex: 3,
        payload: "top-5 ✓",
      },
    ],
  },
  "machine-learning/text-classification-tfidf": {
    title: {
      ar: "محاكاة: شكوى تتحول لمتجه وتصنيف (Complaint to Vector to Class)",
      en: "Simulation: complaint to vector to class",
    },
    intro: {
      ar: "رسالة شكوى مختلطة اللغة تُنظّف وتُوزن كلماتها بندرتها ثم تُصنف فوترة أو تقنيًا أو شحنًا.",
      en: "A mixed-language complaint is cleaned, its words rarity-weighted, then classified billing, technical, or shipping.",
    },
    layout: "flow",
    nodes: [
      {
        id: "text",
        label: {
          ar: "رسالة خام (Raw Message)",
          en: "Raw message",
        },
        role: {
          ar: "عربي وإنجليزي وترقيم وأرقام",
          en: "Arabic, English, punctuation, numbers",
        },
        detail: {
          ar: "شكوى واقعية: «الفاتورة مكررة refund please» مع رقم طلب وترقيم وصور إملائية متنوعة.",
          en: "A realistic complaint: 'duplicate invoice refund please' with order number, punctuation, varied spellings.",
        },
        examples: ["فاتورة مكررة refund"],
        hue: 265,
      },
      {
        id: "clean",
        label: {
          ar: "تنظيف وتطبيع (Clean & Normalize)",
          en: "Clean and normalize",
        },
        role: {
          ar: "همزات وتاء وأرقام عامة",
          en: "Hamzas, ta, generic numbers",
        },
        detail: {
          ar: "تطبيع عربي يوحد صور كلمات، وأرقام فريدة تصبح رمزًا عامًا، ونفي يبقى محفوظًا لا يحذف.",
          en: "Arabic normalization unifies word forms, unique numbers become a generic token, negation is preserved, never deleted.",
        },
        examples: ["فاتوره مكرره"],
        hue: 215,
      },
      {
        id: "tfidf",
        label: {
          ar: "أوزان TF-IDF",
          en: "TF-IDF weights",
        },
        role: {
          ar: "نادر مميز عالٍ وعام ضئيل",
          en: "Rare distinctive high, common tiny",
        },
        detail: {
          ar: "«استرداد» وrefund أوزان عالية لندرتهما المميزة، وكلمات عامة أوزان ضئيلة لا تميز فئة.",
          en: "'Refund' terms weigh high for distinctive rarity; common words weigh tiny, distinguishing nothing.",
        },
        examples: ["refund ↑", "the ↓"],
        hue: 175,
      },
      {
        id: "class",
        label: {
          ar: "تصنيف وتوجيه (Classify & Route)",
          en: "Classify and route",
        },
        role: {
          ar: "فوترة لفريقها المختص",
          en: "Billing to its specialist team",
        },
        detail: {
          ar: "لوجستي يجمع أوزان كلمات بمعاملاته فيصنف فوترة ويوجهها، مع كلمات مفسَّرة تبرر القرار.",
          en: "Logistic combines word weights with coefficients, classifying billing and routing it, with interpretable words justifying the decision.",
        },
        examples: ["billing ✓"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رسالة مختلطة",
          en: "1 · Mixed message",
        },
        body: {
          ar: "عربي وإنجليزي وأرقام وترقيم في شكوى واحدة.",
          en: "Arabic, English, numbers, punctuation in one complaint.",
        },
        nodeIndex: 0,
        payload: "raw text",
      },
      {
        title: {
          ar: "2 · تطبيع واعٍ",
          en: "2 · Conscious normalization",
        },
        body: {
          ar: "صور كلمات تتوحد ونفي يبقى.",
          en: "Word forms unify, negation stays.",
        },
        nodeIndex: 1,
        payload: "normalized",
      },
      {
        title: {
          ar: "3 · وزن ندرة",
          en: "3 · Rarity weighting",
        },
        body: {
          ar: "كلمات مميزة تبرز وعامة تختفي وزنًا.",
          en: "Distinctive words stand out, common fade in weight.",
        },
        nodeIndex: 2,
        payload: "TF-IDF",
      },
      {
        title: {
          ar: "4 · توجيه مختص",
          en: "4 · Specialist routing",
        },
        body: {
          ar: "فوترة تصل فريقها بكلمات مبررة.",
          en: "Billing reaches its team with justifying words.",
        },
        nodeIndex: 3,
        payload: "billing ✓",
      },
    ],
  },
  "machine-learning/interpretability-fairness-privacy": {
    title: {
      ar: "محاكاة: قرار مفسَّر ومدقق عدالة (Explained, Fairness-Audited Decision)",
      en: "Simulation: explained, fairness-audited decision",
    },
    intro: {
      ar: "قرار تسرّب واحد يُشرح بمساهمات ميزات، ثم يُدقق أداء النموذج عبر مجموعات قبل اعتماده.",
      en: "One churn decision explained by feature contributions, then model performance audited across groups before adoption.",
    },
    layout: "flow",
    nodes: [
      {
        id: "decision",
        label: {
          ar: "قرار نموذج (Model Decision)",
          en: "Model decision",
        },
        role: {
          ar: "احتمال تسرّب عالٍ لعميل",
          en: "High churn probability for a customer",
        },
        detail: {
          ar: "نموذج يعطي عميلًا احتمال تسرّب عاليًا فيستحق عرض احتفاظ، لكن لماذا هو بالذات؟",
          en: "Model gives a customer high churn probability deserving a retention offer, but why them specifically?",
        },
        examples: ["p = 0.82"],
        hue: 265,
      },
      {
        id: "explain",
        label: {
          ar: "تفسير محلي (Local Explanation)",
          en: "Local explanation",
        },
        role: {
          ar: "مساهمات شكاوى وحداثة",
          en: "Complaints and newness contributions",
        },
        detail: {
          ar: "مساهمات ميزات تبين أن شكاوى كثيرة مع اشتراك حديث رفعتا الخطر، بينما مشتريات متوسطة خففته قليلًا.",
          en: "Feature contributions show many complaints with new subscription raised risk, while medium spend softened it slightly.",
        },
        examples: ["complaints +0.31"],
        hue: 215,
      },
      {
        id: "audit",
        label: {
          ar: "تدقيق عدالة (Fairness Audit)",
          en: "Fairness audit",
        },
        role: {
          ar: "أخطاء مفككة بمجموعات",
          en: "Errors disaggregated by groups",
        },
        detail: {
          ar: "قياس استدعاء وإنذار كاذب لكل مجموعة يكشف فجوة تحتاج علاجًا موثقًا قبل اعتماد واسع.",
          en: "Measuring recall and false alarm per group reveals a gap needing documented treatment before wide adoption.",
        },
        examples: ["group gap check"],
        hue: 175,
      },
      {
        id: "govern",
        label: {
          ar: "حوكمة واعتماد (Governance & Adoption)",
          en: "Governance and adoption",
        },
        role: {
          ar: "بطاقة نموذج ومراجعة بشرية",
          en: "Model card and human review",
        },
        detail: {
          ar: "بطاقة نموذج توثق هدفًا وحدودًا وأداء مجموعات، ومراجعة بشرية وحق اعتراض يكملان اعتمادًا مسؤولًا.",
          en: "Model card documents purpose, limits, group performance; human review and appeal right complete responsible adoption.",
        },
        examples: ["model card ✓"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قرار غامض",
          en: "1 · Opaque decision",
        },
        body: {
          ar: "احتمال عالٍ بلا سبب معلن بعد.",
          en: "High probability with no stated reason yet.",
        },
        nodeIndex: 0,
        payload: "p 0.82",
      },
      {
        title: {
          ar: "2 · أسباب محلية",
          en: "2 · Local reasons",
        },
        body: {
          ar: "شكاوى وحداثة تفسران أغلب الخطر.",
          en: "Complaints and newness explain most risk.",
        },
        nodeIndex: 1,
        payload: "+0.31",
      },
      {
        title: {
          ar: "3 · فجوة مجموعات",
          en: "3 · Group gap",
        },
        body: {
          ar: "تدقيق مفكك يكشف تفاوت أخطاء.",
          en: "Disaggregated audit reveals error disparity.",
        },
        nodeIndex: 2,
        payload: "audit",
      },
      {
        title: {
          ar: "4 · اعتماد موثق",
          en: "4 · Documented adoption",
        },
        body: {
          ar: "بطاقة ومراجعة وحق اعتراض قبل تعميم.",
          en: "Card, review, and appeal before rollout.",
        },
        nodeIndex: 3,
        payload: "governed ✓",
      },
    ],
  },
  "machine-learning/deployment-monitoring-drift": {
    title: {
      ar: "محاكاة: نموذج يعيش في إنتاج وينحرف (Model Living and Drifting in Production)",
      en: "Simulation: model living and drifting in production",
    },
    intro: {
      ar: "نموذج تسرّب يُنشر دفعات، يُراقب مدخلاته وتنبؤاته، ينحرف عالمه، فيُعاد تدريبه بتحقق وتراجع آمن.",
      en: "A churn model deploys in batches, monitors inputs and predictions, its world drifts, and it retrains with validation and safe rollback.",
    },
    layout: "flow",
    nodes: [
      {
        id: "deploy",
        label: {
          ar: "نشر دفعات (Batch Deployment)",
          en: "Batch deployment",
        },
        role: {
          ar: "خط أنابيب كامل بإصدار",
          en: "Full pipeline with version",
        },
        detail: {
          ar: "خط أنابيب بتجهيزه يُحفظ بإصدار وبيانات وصفية ويتنبأ ليلًا لعروض احتفاظ يومية.",
          en: "Pipeline with preprocessing saved versioned with metadata, predicting nightly for daily retention offers.",
        },
        examples: ["churn-v1.0"],
        hue: 265,
      },
      {
        id: "monitor",
        label: {
          ar: "مراقبة ثلاثية (Three-Layer Monitoring)",
          en: "Three-layer monitoring",
        },
        role: {
          ar: "مدخلات وتنبؤات وأداء متأخر",
          en: "Inputs, predictions, delayed performance",
        },
        detail: {
          ar: "توزيعات ميزات ومعدل إنذار وأداء وسوم ناضجة بعد 30 يومًا تحت عين تنبيهات بتصرف ومسؤول.",
          en: "Feature distributions, alarm rate, and matured-label performance after 30 days under alerts with action and owner.",
        },
        examples: ["PSI + alarm rate"],
        hue: 215,
      },
      {
        id: "drift",
        label: {
          ar: "انحراف يُكشف (Drift Detected)",
          en: "Drift detected",
        },
        role: {
          ar: "PSI يرتفع وأداء يتراجع",
          en: "PSI rises, performance declines",
        },
        detail: {
          ar: "عملاء جدد بخصائص مختلفة وسلوك متغير بعد منافس: انحراف بيانات ومفهوم معًا يهددان قرارات.",
          en: "New customers with different traits and changed behavior after a competitor: data and concept drift together threaten decisions.",
        },
        examples: ["PSI 0.84"],
        hue: 175,
      },
      {
        id: "retrain",
        label: {
          ar: "إعادة تدريب متحقق (Validated Retraining)",
          en: "Validated retraining",
        },
        role: {
          ar: "بطل/متحدٍّ وتراجع جاهز",
          en: "Champion/challenger, rollback ready",
        },
        detail: {
          ar: "متحدٍّ ببيانات حديثة يقارن ببطل على فترة لاحقة ظليًا، ولا يُرقّى إلا بتفوق يتجاوز ضجيجًا وفحص مجموعات.",
          en: "A challenger on recent data compares to champion on a later shadow period, promoted only beyond noise with group checks.",
        },
        examples: ["churn-v1.1 ✓"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نشر موثق",
          en: "1 · Documented deployment",
        },
        body: {
          ar: "خط أنابيب كامل بإصدار يتنبأ ليلًا.",
          en: "Full versioned pipeline predicts nightly.",
        },
        nodeIndex: 0,
        payload: "v1.0 live",
      },
      {
        title: {
          ar: "2 · عين مراقبة",
          en: "2 · Monitoring eye",
        },
        body: {
          ar: "مدخلات وتنبؤات وأداء متأخر تُتتبع.",
          en: "Inputs, predictions, delayed performance tracked.",
        },
        nodeIndex: 1,
        payload: "monitoring",
      },
      {
        title: {
          ar: "3 · عالم ينحرف",
          en: "3 · World drifts",
        },
        body: {
          ar: "PSI يرتفع وأداء ناضج يتراجع.",
          en: "PSI rises, matured performance declines.",
        },
        nodeIndex: 2,
        payload: "drift alert",
      },
      {
        title: {
          ar: "4 · ترقية متحقق",
          en: "4 · Validated promotion",
        },
        body: {
          ar: "متحدٍّ يهزم بطلًا ظليًا فيُرقّى بتراجع جاهز.",
          en: "Challenger beats champion in shadow, promoted with rollback ready.",
        },
        nodeIndex: 3,
        payload: "v1.1 ✓",
      },
    ],
  },
  "machine-learning/capstone-ml-project": {
    title: {
      ar: "محاكاة: مشروع ختامي من صياغة لمراقبة (Capstone Framing to Monitoring)",
      en: "Simulation: capstone from framing to monitoring",
    },
    intro: {
      ar: "رحلة مشروع كامل عبر محاور الروبرك: صياغة صادقة ونمذجة مضبوطة وتقييم عادل ونشر مراقب.",
      en: "A complete project journey across rubric axes: honest framing, tuned modeling, fair evaluation, monitored deployment.",
    },
    layout: "flow",
    nodes: [
      {
        id: "frame",
        label: {
          ar: "صياغة وبيانات (Framing & Data)",
          en: "Framing and data",
        },
        role: {
          ar: "قرار ولحظة تنبؤ ومنع تسرب",
          en: "Decision, prediction time, no leakage",
        },
        detail: {
          ar: "وثيقة صياغة وقاموس بيانات ولحظة تنبؤ صريحة تؤسس مشروعًا لا يبنى على وهم تسرب.",
          en: "Framing document, data dictionary, explicit prediction time found a project not built on leakage illusion.",
        },
        examples: ["20 pts"],
        hue: 265,
      },
      {
        id: "model",
        label: {
          ar: "نمذجة مضبوطة (Tuned Modeling)",
          en: "Tuned modeling",
        },
        role: {
          ar: "أساس ومرشحون وطيّات واحدة",
          en: "Baselines, candidates, identical folds",
        },
        detail: {
          ar: "خطوط أساس ونماذج مرشحة تتنافس بعدل وضبط بميزانية معلنة داخل خط أنابيب آمن.",
          en: "Baselines and candidate models compete fairly, tuning on a declared budget inside a safe pipeline.",
        },
        examples: ["20 pts"],
        hue: 215,
      },
      {
        id: "evaluate",
        label: {
          ar: "تقييم عادل (Fair Evaluation)",
          en: "Fair evaluation",
        },
        role: {
          ar: "مقياس رئيسي ومجموعات ومعايرة",
          en: "Primary metric, groups, calibration",
        },
        detail: {
          ar: "مقياس من تكلفة ومصفوفة ومجموعات وعدالة ومعايرة وتفسير يحكمون نموذجًا بصدق شامل.",
          en: "Cost-derived metric, matrix, groups, fairness, calibration, interpretation judge the model comprehensively honestly.",
        },
        examples: ["35 pts"],
        hue: 175,
      },
      {
        id: "deploy",
        label: {
          ar: "نشر ومراقبة (Deploy & Monitor)",
          en: "Deploy and monitor",
        },
        role: {
          ar: "إصدار وانحراف وتراجع وتقرير",
          en: "Version, drift, rollback, report",
        },
        detail: {
          ar: "خط أنابيب منشور بإصدار ومراقبة انحراف وخطة إعادة تدريب وتراجع وتقرير قرار بحدود معلنة يختم مشروعًا مهنيًا.",
          en: "Versioned deployed pipeline with drift monitoring, retraining and rollback plan, and a decision report with declared limits completes a professional project.",
        },
        examples: ["25 pts ✓"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أساس صادق",
          en: "1 · Honest foundation",
        },
        body: {
          ar: "صياغة وقاموس ولحظة تنبؤ بلا تسرب.",
          en: "Framing, dictionary, prediction time without leakage.",
        },
        nodeIndex: 0,
        payload: "20 pts",
      },
      {
        title: {
          ar: "2 · منافسة عادلة",
          en: "2 · Fair competition",
        },
        body: {
          ar: "أساس ومرشحون بطيّات واحدة وضبط معلن.",
          en: "Baselines and candidates on identical folds, declared tuning.",
        },
        nodeIndex: 1,
        payload: "20 pts",
      },
      {
        title: {
          ar: "3 · حكم شامل",
          en: "3 · Comprehensive judgment",
        },
        body: {
          ar: "مقياس ومجموعات وعدالة وتفسير ومعايرة.",
          en: "Metric, groups, fairness, interpretation, calibration.",
        },
        nodeIndex: 2,
        payload: "35 pts",
      },
      {
        title: {
          ar: "4 · تشغيل موثق",
          en: "4 · Documented operation",
        },
        body: {
          ar: "نشر ومراقبة وتراجع وتقرير قرار.",
          en: "Deployment, monitoring, rollback, decision report.",
        },
        nodeIndex: 3,
        payload: "100 ✓",
      },
    ],
  },
};
