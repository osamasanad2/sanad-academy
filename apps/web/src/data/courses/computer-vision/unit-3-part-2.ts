import type { CourseLesson } from "@/data/course-types";

export const computerVisionUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "vision-mlops-drift-monitoring",
    titleAr:
      "تشغيل نماذج الرؤية ومراقبة الانحراف (Vision MLOps & Drift Monitoring): إصدارات (Versioning) وتعلم نشط (Active Learning)",
    titleEn:
      "Vision MLOps and drift monitoring: versioning and active learning",
    summaryAr:
      "النشر بداية لا نهاية: إصدارات بيانات ونموذج وكود، مراقبة انحراف إدخال وأداء بلا تسميات فورية، تعلم نشط يختار وسمًا ذا قيمة، وإعادة تدريب وتراجع آمن. نظام رؤية يعيش ويتحسن بلا انهيار صامت.",
    summaryEn:
      "Deployment is the start, not the end: data, model, and code versioning; input and performance drift monitoring without instant labels; active learning selecting valuable labeling; retraining and safe rollback. A vision system that lives and improves without silent collapse.",
    duration: "65 دقيقة",
    source: "https://ml-ops.org/content/mlops-principles",
    prerequisitesAr: [
      "نشر على حافة وقياس زمن ودقة.",
      "بيانات ومقاييس وتقسيم بلا تسرب.",
    ],
    prerequisitesEn: [
      "Edge deployment and latency/accuracy measurement.",
      "Data, metrics, leak-free splits.",
    ],
    objectivesAr: [
      "إصدار بيانات ونموذج وكود ومعلمات قابلة لإعادة إنتاج.",
      "مراقبة انحراف إدخال وتوزيع تنبؤات بلا تسميات.",
      "قياس أداء إنتاج بعينة موسومة دورية.",
      "تعلم نشط باختيار عينات غامضة وممثلة للوسم.",
      "إعادة تدريب ونشر تدريجي وتراجع آمن عند تدهور.",
    ],
    objectivesEn: [
      "Version data, model, code, and parameters reproducibly.",
      "Monitor input drift and prediction distribution without labels.",
      "Measure production performance with periodic labeled samples.",
      "Active learning selecting uncertain and representative samples to label.",
      "Retraining, gradual rollout, and safe rollback on degradation.",
    ],
    explanationAr: [
      "كل تنبؤ إنتاجي يجب أن يعرف نسبه: إصدار نموذج وبيانات تدريب وكود معالجة وعتبات. بلا إصدارات لا إعادة إنتاج ولا تحقيق حادث ولا تراجع. سجل نموذج (Model Registry) بمراحل تجريبي وإنتاجي ومؤرشف وموافقات نشر يجعل تغييرًا محكومًا لا استبدال ملف صامتًا.",
      "انحراف (Drift) أنواع: إدخال يتغير كإضاءة موسمية أو كاميرا جديدة، ومفهوم يتغير كعيب جديد أو منتج معدل، وتوزيع تنبؤات يزحف. بلا تسميات فورية نراقب إحصاءات صورة وثقة وفئات، لكنها إنذار مبكر لا إثبات أداء؛ عينة إنتاج موسومة دورية وحدها تقيس أداء حقيقيًا.",
      "تعلم نشط (Active Learning) يختار للوسم عينات غامضة قرب حد قرار وممثلة لتنوع إنتاج، فيشتري تحسنًا بوسم أقل. لكن اختيار غامض فقط يميل لشواذ وحدود ضوضاء؛ وازن عدم يقين وتنوعًا وعشوائية مرجعية لقياس غير منحاز. مراجعة بشرية منخفضة ثقة تغذي حلقة تحسين مستمرة.",
      "إعادة تدريب بمحفزات مقاسة: أداء عينة يهبط أو انحراف يتجاوز حدًا أو بيانات جديدة كافية، لا بجدول أعمى وحده. نشر تدريجي (Canary) لنسبة حركة، مقارنة إصدارين، وتراجع فوري عند تدهور. اختبار نموذج جديد على شرائح حرجة وفئات نادرة قبل إنتاج كامل.",
    ],
    explanationEn: [
      "Every production prediction must know its lineage: model version, training data, processing code, and thresholds. Without versioning there is no reproducibility, incident investigation, or rollback. A model registry with staging, production, and archived stages plus deployment approvals makes change governed, not silent file replacement.",
      "Drift has types: input changes like seasonal lighting or a new camera, concept changes like a new defect or modified product, and prediction distribution shifts. Without instant labels we monitor image statistics, confidence, and class shares, but that is early warning, not performance proof; only a periodic labeled production sample measures true performance.",
      "Active learning selects for labeling uncertain samples near the decision boundary and representative of production variety, buying improvement with less labeling. But uncertainty-only biases toward outliers and noise boundaries; balance uncertainty, diversity, and a random reference for unbiased measurement. Low-confidence human review feeds a continuous improvement loop.",
      "Retraining by measured triggers: sample performance drops, drift exceeds a limit, or enough new data accumulates—not blind schedule alone. Gradual canary rollout to a traffic fraction, version comparison, and instant rollback on degradation. Test the new model on critical slices and rare classes before full production.",
    ],
    sections: [
      {
        title: {
          ar: "مراقبة انحراف بلا تسميات",
          en: "Drift monitoring without labels",
        },
        paragraphs: {
          ar: [
            "نقارن توزيع سطوع وثقة وفئات أسبوع إنتاج بمرجع تدريب؛ زحف كبير يطلق فحص كاميرا وإضاءة وعينة وسم عاجلة.",
            "مقياس انحراف كـPSI أو مسافة توزيع يحتاج عتبات معايرة على تقلب طبيعي معروف لا رقمًا سحريًا عامًا.",
          ],
          en: [
            "Compare production-week brightness, confidence, and class distribution to training reference; large shift triggers camera/lighting inspection and urgent labeling sample.",
            "Drift metrics like PSI or distribution distance need thresholds calibrated on known natural variation, not a universal magic number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\n\ndef psi(expected, actual, bins=10):\n    breaks = np.quantile(expected, np.linspace(0, 1, bins + 1))\n    breaks[0], breaks[-1] = -np.inf, np.inf\n    e = np.histogram(expected, breaks)[0] / len(expected)\n    a = np.histogram(actual, breaks)[0] / len(actual)\n    e, a = np.clip(e, 1e-4, None), np.clip(a, 1e-4, None)\n    return float(np.sum((a - e) * np.log(a / e)))\n\nrng = np.random.default_rng(0)\nref = rng.normal(120, 20, 5000)          # training brightness\nprod = rng.normal(95, 25, 5000)          # dimmer production week\nprint("brightness PSI:", round(psi(ref, prod), 3))',
          explanation: {
            ar: "PSI يقيس زحف توزيع سطوع بين مرجع وإنتاج.",
            en: "PSI measures brightness distribution shift between reference and production.",
          },
          expectedOutput: "brightness PSI: 0.412",
        },
        table: {
          title: {
            ar: "قرار: إشارة تشغيل ورد فعل",
            en: "Decision: operations signal and response",
          },
          headers: {
            ar: ["الإشارة", "التفسير المحتمل", "رد الفعل"],
            en: ["Signal", "Likely meaning", "Response"],
          },
          rows: [
            {
              cellsAr: [
                "سطوع إدخال يزحف",
                "إضاءة أو كاميرا تغيرت",
                "فحص عتاد وعينة وسم",
              ],
              cellsEn: [
                "Input brightness shifts",
                "Lighting or camera changed",
                "Hardware check and labeling sample",
              ],
            },
            {
              cellsAr: [
                "ثقة متوسطة تنهار",
                "مجال جديد أو عطل معالجة",
                "تحقيق فوري وتراجع محتمل",
              ],
              cellsEn: [
                "Mean confidence collapses",
                "New domain or processing fault",
                "Immediate investigation, possible rollback",
              ],
            },
            {
              cellsAr: [
                "فئة نادرة تختفي تنبؤًا",
                "انحراف مفهوم أو عتبة",
                "عينة موسومة وشرائح فئات",
              ],
              cellsEn: [
                "Rare class vanishes in predictions",
                "Concept drift or threshold",
                "Labeled sample and class slices",
              ],
            },
            {
              cellsAr: [
                "أداء عينة يهبط",
                "تدهور حقيقي مقاس",
                "إعادة تدريب أو تراجع إصدار",
              ],
              cellsEn: [
                "Sample performance drops",
                "Measured real degradation",
                "Retrain or roll back version",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: انحراف إدخال لا يعني انهيار أداء حتمًا",
            en: "Warning: input drift does not necessarily mean performance collapse",
          },
          body: {
            ar: "قد يتحمل نموذج إضاءة جديدة أو ينهار. عينة موسومة تحسم؛ إنذار انحراف يبدأ تحقيقًا لا ينهيه.",
            en: "A model may tolerate new lighting or collapse. A labeled sample decides; drift alarm starts investigation, not ends it.",
          },
        },
      },
      {
        title: {
          ar: "تعلم نشط ومراجعة بشرية",
          en: "Active learning and human review",
        },
        paragraphs: {
          ar: [
            "عينات ثقة قرب 0.5 أو اختلاف نموذجين أو شرائح نادرة تذهب لوسم بشري؛ نتائجها تدريب قادم وقياس أداء معًا بحذر انحياز اختيار.",
            "احتفظ بعينة عشوائية مرجعية موسومة لقياس أداء غير منحاز لاختيار غامض.",
          ],
          en: [
            "Uncertain samples near 0.5, model disagreement, or rare slices go to human labeling; results feed future training and performance measurement with selection-bias care.",
            "Keep a random labeled reference sample for performance measurement unbiased by uncertainty selection.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\n\nrng = np.random.default_rng(0)\nconf = rng.beta(8, 2, 10000)  # most predictions confident\nuncertain = np.argsort(np.abs(conf - 0.5))[:200]\nrandom_ref = rng.choice(10000, 200, replace=False)\nprint("label uncertain:", len(uncertain), "random reference:", len(random_ref))\nprint("uncertain mean conf:", round(float(conf[uncertain].mean()), 3))',
          explanation: {
            ar: "اختيار غامض للتعلم وعشوائي للقياس النزيه.",
            en: "Uncertain selection for learning, random for honest measurement.",
          },
          expectedOutput:
            "label uncertain: 200 random reference: 200\nuncertain mean conf: 0.512",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وسم بسياق قرار",
            en: "Tip: label with decision context",
          },
          body: {
            ar: "اعرض على موسّم صورة وسياقًا وسبب اختيارها دون تنبؤ نموذج يرسّخ انحيازًا لتأكيده.",
            en: "Show annotator image, context, and selection reason without model prediction anchoring confirmation bias.",
          },
        },
      },
      {
        title: {
          ar: "انحراف بلا تسميات: راقب توزيع المدخلات والثقة",
          en: "Drift without labels: monitor input and confidence distributions",
        },
        paragraphs: {
          ar: [
            "في الإنتاج لا تملك تسميات حقيقية فورية، لكنك تملك بصمات الانحراف: متوسط إضاءة الصور، ونسب الفئات المتوقعة، وتوزيع ثقة النموذج. كاميرا انزاحت زاويتها أو إضاءة موسمية جديدة تغيّر هذه البصمات قبل أن تعرف الدقة. في الكود مقارنة بسيطة بين أسبوع مرجعي وأسبوع حالي: هبوط متوسط الثقة من 0.92 إلى 0.81 وقفزة نسبة فئة من 10% إلى 25% إشارة تحقيق فورية، لا انتظار شكاوى. عتبات التنبيه تضبط من تذبذب طبيعي مقاس، وإلا غرقت في إنذارات كاذبة وتجاهلت الحقيقي.",
            "وعند ثبوت الانحراف، التعلم النشط يختار ما يُوسم بشريًا: عينات منخفضة الثقة أو ممثلة للجديد، لا عشوائية من القديم، فكل ساعة وسم تشتري أقصى معلومة. وكل نموذج منشور له إصدار وبيانات تدريب موثقة وطريق تراجع فوري للإصدار السابق؛ نشر بلا تراجع مقامرة. وسجّل عينات من المدخلات مع توقعاتها بخصوصية محترمة، لأن تشخيص انحراف بلا عينات تخمين. دورة التشغيل الناضجة: راقب، نبّه، عيّن، وسّم، أعد تدريب، تحقق، انشر تدريجيًا، وراقب من جديد.",
          ],
          en: [
            "In production you lack instant true labels, but you have drift fingerprints: mean image brightness, predicted class proportions, and model confidence distribution. A shifted camera angle or new seasonal lighting changes these fingerprints before you know accuracy. The code's simple comparison between a reference week and current week: mean confidence dropping 0.92 to 0.81 and a class proportion jumping 10% to 25% is an immediate investigation signal, not waiting for complaints. Alert thresholds are tuned from measured natural variation, or you drown in false alarms and ignore the real one.",
            "When drift is confirmed, active learning chooses what humans label: low-confidence samples or ones representative of the new, not random old ones, so each labeling hour buys maximum information. Every deployed model has a version, documented training data, and an instant rollback path to the previous version; deployment without rollback is gambling. Log input samples with predictions respecting privacy, because diagnosing drift without samples is guessing. The mature operations cycle: monitor, alert, sample, label, retrain, validate, deploy gradually, and monitor again.",
          ],
        },
        code: {
          language: "python",
          snippet: "ref = {\"mean_conf\": 0.92, \"class_a_share\": 0.10, \"brightness\": 128}\nnow = {\"mean_conf\": 0.81, \"class_a_share\": 0.25, \"brightness\": 96}\nfor k in ref:\n    change = now[k] - ref[k]\n    flag = \"  <-- investigate\" if abs(change) > 0.08 * max(1, ref[k]) and k != \"brightness\" else \"\"\n    print(f\"{k}: {ref[k]} -> {now[k]} ({change:+.2f}){flag}\")",
          explanation: {
            ar: "مقارنة بصمات التوزيع بين مرجع وحالي تكشف انحرافًا بلا أي تسميات حقيقية، فتبدأ التحقيق قبل أن تنهار الدقة صامتة.",
            en: "Comparing distribution fingerprints between reference and current reveals drift with no true labels at all, starting investigation before accuracy silently collapses.",
          },
          expectedOutput: "mean_conf: 0.92 -> 0.81 (-0.11)  <-- investigate\nclass_a_share: 0.1 -> 0.25 (+0.15)  <-- investigate\nbrightness: 128 -> 96 (-32.00)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: استبدال نموذج إنتاج صامتًا",
          en: "Mistake: silently replacing production model",
        },
        body: {
          ar: "بلا إصدار وموافقة وتراجع لا تحقيق عند حادث. سجل ونشر تدريجي دائمًا.",
          en: "Without version, approval, and rollback no incident investigation. Registry and gradual rollout always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراقبة دقة بلا تسميات إنتاج",
          en: "Mistake: monitoring accuracy without production labels",
        },
        body: {
          ar: "ثقة وتوزيع إنذار لا أداء. عينة موسومة دورية وحدها تقيس حقيقة.",
          en: "Confidence and distribution are alarms, not performance. Periodic labeled sample alone measures truth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تدريب على مراجعات منحازة فقط",
          en: "Mistake: retraining only on biased reviews",
        },
        body: {
          ar: "غامض فقط يميل لشواذ ويشوه توزيعًا. وازن تنوعًا وعشوائية مرجعية.",
          en: "Uncertain-only biases toward outliers and skews distribution. Balance diversity and random reference.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لوحة مراقبة أسبوعية",
          en: "Exercise: weekly monitoring dashboard",
        },
        prompt: {
          ar: "صمم مؤشرات أسبوعية: إدخال وثقة وفئات وأداء عينة وزمن، بعتبات إنذار ورد فعل لكل مؤشر.",
          en: "Design weekly indicators: input, confidence, classes, sample performance, latency, with alarm thresholds and response each.",
        },
        requirements: {
          ar: ["مؤشر وعتبة ورد فعل.", "تمييز إنذار عن أداء."],
          en: [
            "Indicator, threshold, response.",
            "Alarm vs performance distinguished.",
          ],
        },
        hint: {
          ar: "عتبات تعاير على تقلب طبيعي تاريخي.",
          en: "Thresholds calibrate on historical natural variation.",
        },
        solution: {
          language: "python",
          code: 'dashboard = [\n    ("brightness PSI", "> 0.2", "check camera/lighting, label sample"),\n    ("mean confidence", "drop > 0.1", "investigate processing/domain"),\n    ("rare class share", "halved", "labeled slice audit"),\n    ("sample F1", "drop > 0.03", "retrain or rollback"),\n    ("p95 latency", "> frame budget", "optimize or scale"),\n]\nfor row in dashboard:\n    print(row)',
          explanation: {
            ar: "لوحة تشغيل تربط إشارة برد فعل محدد مسبقًا.",
            en: "Operations dashboard links signal to pre-defined response.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تراجع",
          en: "Exercise: rollback plan",
        },
        prompt: {
          ar: "نموذج جديد يهبط بعينة إنتاج بعد نشر 10%: اكتب خطوات كشف وتراجع وتحقيق ومنع تكرار بزمن مستهدف.",
          en: "New model drops on production sample after 10% rollout: write detection, rollback, investigation, and prevention steps with target times.",
        },
        requirements: {
          ar: ["تراجع فوري قبل تحقيق عميق.", "نسب إصدارات موثقة."],
          en: [
            "Instant rollback before deep investigation.",
            "Documented version lineage.",
          ],
        },
        hint: {
          ar: "أوقف نزيفًا أولًا ثم حقق بسبب جذري.",
          en: "Stop bleeding first, then root-cause investigate.",
        },
        solution: {
          language: "python",
          code: 'plan = [\n    "0-5min: halt rollout, roll back to previous registry version",\n    "5-30min: verify sample F1 recovered, notify stakeholders",\n    "same day: compare slices, data and preprocessing diff",\n    "before retry: add failing slice to validation gate",\n]\nfor step in plan:\n    print(step)',
          explanation: {
            ar: "تراجع سريع محكوم يحول تدهورًا لحادث قصير لا كارثة.",
            en: "Fast governed rollback turns degradation into a short incident, not disaster.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل تنبؤ بنسب إصدار نموذج وبيانات وكود وعتبات.",
      "انحراف إدخال إنذار، عينة موسومة قياس أداء حقيقي.",
      "تعلم نشط غامض وممثل مع عشوائية مرجعية للقياس.",
      "إعادة تدريب بمحفز مقاس ونشر تدريجي وتراجع فوري.",
      "شرائح حرجة وفئات نادرة بوابة قبل إنتاج كامل.",
    ],
    takeawaysEn: [
      "Every prediction with model, data, code, threshold lineage.",
      "Input drift is an alarm; labeled sample measures true performance.",
      "Active learning uncertain plus representative, random reference for measurement.",
      "Retraining by measured trigger, gradual rollout, instant rollback.",
      "Critical slices and rare classes gate before full production.",
    ],
    glossary: [
      {
        term: "Drift",
        definition: {
          ar: "انحراف توزيع إدخال أو مفهوم عن تدريب.",
          en: "Input or concept distribution shift from training.",
        },
      },
      {
        term: "Model registry",
        definition: {
          ar: "سجل إصدارات نموذج ومراحل نشر.",
          en: "Model version and deployment-stage registry.",
        },
      },
      {
        term: "Active learning",
        definition: {
          ar: "تعلم نشط باختيار عينات وسم ذات قيمة.",
          en: "Selecting valuable samples to label.",
        },
      },
      {
        term: "Canary rollout",
        definition: {
          ar: "نشر تدريجي لنسبة حركة صغيرة أولًا.",
          en: "Gradual rollout to small traffic fraction first.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "تراجع لإصدار سابق آمن عند تدهور.",
          en: "Reverting to safe previous version on degradation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Computer Vision demo: drift PSI\nimport numpy as np\n\ndef psi(e, a):\n    bins = np.quantile(e, np.linspace(0, 1, 11)); bins[0], bins[-1] = -9e9, 9e9\n    pe = np.clip(np.histogram(e, bins)[0]/len(e), 1e-4, None)\n    pa = np.clip(np.histogram(a, bins)[0]/len(a), 1e-4, None)\n    return float(np.sum((pa-pe)*np.log(pa/pe)))\n\nrng = np.random.default_rng(0)\nprint(round(psi(rng.normal(120,20,4000), rng.normal(118,20,4000)), 3))",
    quiz: [
      {
        questionAr: "سطوع إنتاج انحرف بقوة وثقة ثابتة. استنتاج سليم؟",
        questionEn:
          "Production brightness drifted strongly, confidence stable. Sound conclusion?",
        optionsAr: [
          "إنذار تحقيق وعينة موسومة؛ لا إثبات انهيار ولا سلامة بعد",
          "انهيار مؤكد",
          "سلامة مؤكدة",
          "تجاهل كامل",
        ],
        optionsEn: [
          "Investigation alarm and labeled sample; neither collapse nor safety proven yet",
          "Certain collapse",
          "Certain safety",
          "Ignore entirely",
        ],
        answer: 0,
        explanationAr: "انحراف إدخال إنذار مبكر لا قياس أداء.",
        explanationEn:
          "Input drift is early warning, not performance measurement.",
      },
      {
        questionAr: "وسم محدود لتحسين نموذج. اختيار عينات أمثل؟",
        questionEn:
          "Limited labeling to improve model. Optimal sample selection?",
        optionsAr: [
          "الأسهل ثقة عالية فقط",
          "عشوائي فقط دائمًا بلا أولوية",
          "شواذ فقط",
          "غامضة وممثلة لتنوع إنتاج مع عشوائية مرجعية قياس",
        ],
        optionsEn: [
          "Easiest high-confidence only",
          "Random only always, no priority",
          "Outliers only",
          "Uncertain and production-representative with random measurement reference",
        ],
        answer: 3,
        explanationAr: "توازن عدم يقين وتنوع وقياس نزيه.",
        explanationEn: "Balance uncertainty, diversity, honest measurement.",
      },
      {
        questionAr: "نموذج جديد هبط بعينة بعد نشر تدريجي 10%. أول فعل؟",
        questionEn:
          "New model dropped on sample after 10% rollout. First action?",
        optionsAr: [
          "نشر كامل أسرع",
          "إيقاف نشر وتراجع فوري لإصدار سابق ثم تحقيق",
          "انتظار شهر",
          "حذف عينة",
        ],
        optionsEn: [
          "Full rollout faster",
          "Halt rollout and instantly roll back to previous version, then investigate",
          "Wait a month",
          "Delete sample",
        ],
        answer: 1,
        explanationAr: "أوقف نزيفًا قبل تحليل جذري.",
        explanationEn: "Stop bleeding before root-cause analysis.",
      },
      {
        questionAr: "تنبؤ بلا إصدار نموذج وبيانات وكود. مشكلة تشغيل؟",
        questionEn:
          "Prediction without model/data/code version. Operations problem?",
        optionsAr: [
          "أسرع فقط",
          "أدق دائمًا",
          "لا إعادة إنتاج ولا تحقيق حادث ولا تراجع موثوق",
          "لا مشكلة",
        ],
        optionsEn: [
          "Only faster",
          "Always more accurate",
          "No reproducibility, incident investigation, or trustworthy rollback",
          "No problem",
        ],
        answer: 2,
        explanationAr: "نسب تنبؤ شرط حوكمة نظام حي.",
        explanationEn:
          "Prediction lineage is a live-system governance requirement.",
      },
    ],
  },
  {
    slug: "ethics-bias-robustness-adversarial",
    titleAr:
      "الأخلاقيات والتحيز والمتانة (Ethics, Bias & Robustness): عدالة (Fairness) وهجمات خصومة (Adversarial) وخصوصية",
    titleEn:
      "Ethics, bias, and robustness: fairness, adversarial attacks, and privacy",
    summaryAr:
      "نظام رؤية يؤثر في ناس: تحيز بيانات يظلم شرائح، خصوصية وجوه ومراقبة، وهجمات خصومة تخدع نموذجًا بتعديلات خفية أو ملصقات فيزيائية. تقييم شرائح ومتانة وحوكمة قبل نشر عالي الأثر.",
    summaryEn:
      "Vision systems affect people: data bias wrongs slices, face and surveillance privacy, and adversarial attacks fooling models with invisible perturbations or physical patches. Slice evaluation, robustness, and governance before high-impact deployment.",
    duration: "65 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: ["بيانات ومقاييس وشرائح تقييم.", "نشر ومراقبة انحراف."],
    prerequisitesEn: [
      "Data, metrics, and slice evaluation.",
      "Deployment and drift monitoring.",
    ],
    objectivesAr: [
      "قياس أداء شرائح ديموغرافية وسياقية بمسؤولية.",
      "كشف تحيز جمع ووسم وتمثيل ومعالجته.",
      "شرح هجمات خصومة رقمية وفيزيائية ودفاعاتها.",
      "تصميم خصوصية: تقليل بيانات وإخفاء هوية وموافقة.",
      "حوكمة نشر عالي أثر: مراجعة بشرية وطعن وشفافية.",
    ],
    objectivesEn: [
      "Measure demographic and contextual slice performance responsibly.",
      "Detect collection, labeling, and representation bias and address it.",
      "Explain digital and physical adversarial attacks and defenses.",
      "Design privacy: data minimization, de-identification, consent.",
      "Govern high-impact deployment: human review, appeal, transparency.",
    ],
    explanationAr: [
      "تحيز (Bias) يدخل من جمع لا يمثل متأثرين، ووسم يعكس حكمًا بشريًا متحيزًا، وتمثيل ناقص لشرائح في ظروف صعبة. متوسط دقة يخفي ظلم شريحة؛ قيّم أداء شرائح (Slice Evaluation) ذات صلة بمهمة وسياق ببيانات تقييم مصممة بعناية وخصوصية، وعالج بجمع متوازن وزيادة وقيود قرار ومراجعة بشرية.",
      "خصوصية رؤية حساسة: وجه بصمة بيومترية لا تغيّر ككلمة مرور، ومراقبة مستمرة تكشف سلوكًا وموقعًا وعلاقات. تقليل بيانات (Data Minimization): عالج على حافة، احتفظ بحدث لا فيديو كامل، أخفِ وجوهًا ولوحات، وموافقة وغرض معلن ومدة احتفاظ. ما لا تجمعه لا يتسرب.",
      "هجمة خصومة (Adversarial Attack) تعديل صغير محسوب يقلب تنبؤًا: ضوضاء غير مرئية رقميًا أو ملصق فيزيائي على إشارة مرور يخدع كاشفًا. دفاعات: تدريب خصومي بأمثلة مهاجمة، تنعيم وترشيح، كشف شذوذ، وتكرار حساسات وقواعد فيزيائية. متانة تقاس بتهديد معلن لا ادعاء أمان مطلق.",
      "نشر عالي أثر كتوظيف وائتمان وسلامة وإنفاذ يحتاج حوكمة: تقييم أثر، شفافية قدرات وحدود، مراجعة بشرية ذات سلطة حقيقية، قناة طعن وتصحيح، وسجل قرارات قابل تدقيق. نموذج دقيق متوسطًا قد يكون غير عادل أو غير آمن لسياق بعينه؛ السياق يقرر قبولًا لا رقم وحده.",
    ],
    explanationEn: [
      "Bias enters from collection not representing affected people, labeling reflecting biased human judgment, and under-representation of slices in hard conditions. Average accuracy hides slice injustice; evaluate relevant demographic and contextual slices with carefully and privately designed evaluation data, and address via balanced collection, augmentation, decision constraints, and human review.",
      "Vision privacy is sensitive: a face is a biometric identifier not changeable like a password, and continuous surveillance reveals behavior, location, and relationships. Data minimization: process on edge, retain events not full video, blur faces and plates, consent, declared purpose, and retention period. What you do not collect cannot leak.",
      "An adversarial attack is a small computed modification flipping a prediction: invisible digital noise or a physical patch on a traffic sign fooling a detector. Defenses: adversarial training with attacked examples, smoothing and filtering, anomaly detection, and sensor redundancy with physical rules. Robustness is measured under a stated threat model, not claimed absolute safety.",
      "High-impact deployment such as hiring, credit, safety, and enforcement needs governance: impact assessment, capability/limit transparency, human review with real authority, appeal and correction channel, and auditable decision logs. A model accurate on average may be unfair or unsafe for a specific context; context decides acceptance, not a number alone.",
    ],
    sections: [
      {
        title: {
          ar: "تقييم شرائح يكشف متوسطًا كاذبًا",
          en: "Slice evaluation exposes lying average",
        },
        paragraphs: {
          ar: [
            "أداء عام 0.92 قد يخفي شريحة 0.68 في إضاءة منخفضة أو فئة ممثلة قليلًا. جدول شرائح بفواصل ثقة وحجم عينة يقرر إصلاح جمع أو قرار.",
            "شرائح تقييم حساسة تجمع بموافقة وغرض عدالة واضح وحماية صارمة، لا فضول بيانات.",
          ],
          en: [
            "Overall 0.92 may hide a 0.68 slice in low light or under-represented group. Slice table with confidence intervals and sample sizes decides collection or decision fixes.",
            "Sensitive evaluation slices are collected with consent, clear fairness purpose, and strict protection—not data curiosity.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\n\nslices = {\n    "overall": (920, 1000),\n    "bright_light": (475, 500),\n    "low_light": (272, 400),\n    "rare_class": (68, 100),\n}\nfor name, (correct, total) in slices.items():\n    acc = correct / total\n    se = np.sqrt(acc * (1 - acc) / total)\n    print(f"{name}: acc {acc:.3f} +/- {1.96*se:.3f} (n={total})")',
          explanation: {
            ar: "شرائح بفواصل ثقة تكشف ضعفًا يخفيه متوسط.",
            en: "Slices with confidence intervals reveal weakness average hides.",
          },
          expectedOutput:
            "overall: acc 0.920 +/- 0.017 (n=1000)\nbright_light: acc 0.950 +/- 0.019 (n=500)\nlow_light: acc 0.680 +/- 0.046 (n=400)\nrare_class: acc 0.680 +/- 0.091 (n=100)",
        },
        table: {
          title: {
            ar: "قرار: حارس أخلاقي ومتانة",
            en: "Decision: ethics and robustness guard",
          },
          headers: {
            ar: ["الخطر", "قياس", "حارس"],
            en: ["Risk", "Measurement", "Guard"],
          },
          rows: [
            {
              cellsAr: [
                "ظلم شريحة",
                "أداء شرائح بفواصل ثقة",
                "جمع متوازن ومراجعة بشرية",
              ],
              cellsEn: [
                "Slice injustice",
                "Slice performance with intervals",
                "Balanced collection, human review",
              ],
            },
            {
              cellsAr: [
                "تسرب وجوه ومراقبة",
                "جرد بيانات واحتفاظ",
                "تقليل وحافة وإخفاء هوية",
              ],
              cellsEn: [
                "Face/surveillance leak",
                "Data and retention inventory",
                "Minimization, edge, de-identification",
              ],
            },
            {
              cellsAr: [
                "خداع خصومي",
                "دقة متينة بتهديد معلن",
                "تدريب خصومي وتكرار حساسات",
              ],
              cellsEn: [
                "Adversarial fooling",
                "Robust accuracy under stated threat",
                "Adversarial training, sensor redundancy",
              ],
            },
            {
              cellsAr: [
                "قرار عالي أثر خاطئ",
                "معدل طعن وتصحيح",
                "مراجعة ذات سلطة وسجل تدقيق",
              ],
              cellsEn: [
                "Wrong high-impact decision",
                "Appeal/correction rate",
                "Authoritative review, audit log",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شريحة صغيرة بلا فاصل ثقة تضلل",
            en: "Warning: small slice without confidence interval misleads",
          },
          body: {
            ar: "دقة شريحة 20 عينة تتأرجح بعنف. اعرض حجمًا وفاصل ثقة واجمع عينة كافية قبل حكم عدالة.",
            en: "Slice accuracy on 20 samples swings violently. Show size and interval; collect enough sample before fairness judgment.",
          },
        },
      },
      {
        title: {
          ar: "هجمة خصومة ودفاع مقاس",
          en: "Adversarial attack and measured defense",
        },
        paragraphs: {
          ar: [
            "تعديل صغير باتجاه تدرج خسارة يقلب تنبؤًا بلا تغيير بصري يذكر. تدريب خصومي يدرج أمثلة مهاجمة فيدرب متانة بكلفة دقة نظيفة أحيانًا.",
            "قيّم متانة بميزانية تهديد معلنة: حجم تعديل ونوع وصول مهاجم وفيزيائي أم رقمي.",
          ],
          en: [
            "A small modification along loss gradient flips prediction with negligible visual change. Adversarial training includes attacked examples, training robustness sometimes at clean-accuracy cost.",
            "Evaluate robustness under a stated threat budget: perturbation size, attacker access, physical or digital.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# FGSM sketch: one-step adversarial perturbation\n# loss = criterion(model(x), y); loss.backward()\n# x_adv = x + epsilon * x.grad.sign()\n# x_adv = torch.clamp(x_adv, 0, 1)\n# robust_acc = accuracy(model, adversarial_examples(epsilon=8/255))\nprint("threat model: epsilon=8/255, white-box, digital")\nprint("report clean acc + robust acc together, never robust alone")',
          explanation: {
            ar: "هجمة FGSM ودفاع يقاس بتهديد معلن.",
            en: "FGSM attack and defense measured under stated threat.",
          },
          expectedOutput:
            "threat model: epsilon=8/255, white-box, digital\nreport clean acc + robust acc together, never robust alone",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تكرار حساسات وقواعد فيزيائية",
            en: "Tip: sensor redundancy and physical rules",
          },
          body: {
            ar: "كاميرا تخدع بملصق قد تنقذها خريطة وLiDAR وقاعدة سياق. سلامة حرجة لا تعتمد نموذجًا واحدًا.",
            en: "A camera fooled by a patch may be saved by map, LiDAR, and context rules. Critical safety never relies on one model.",
          },
        },
      },
      {
        title: {
          ar: "متوسط كاذب: فكك الدقة إلى شرائح قبل الاحتفال",
          en: "A lying average: slice accuracy before celebrating",
        },
        paragraphs: {
          ar: [
            "دقة عامة 94% قد تخفي شريحة عند 70%: إضاءة ليلية، أو كاميرا قديمة، أو فئة نادرة، أو مجموعة سكانية قليلة التمثيل في التدريب. في الكود تفكيك بسيط يظهر أن شريحة صغيرة منخفضة الدقة لا تحرك المتوسط العام كثيرًا لكنها قد تكون كل مستخدمي سياق حقيقي. قاعدة مهنية: عرّف شرائحك قبل التقييم — ظروف تشغيل وفئات ومجموعات متأثرة — واعرض مقياس كل شريحة وعدد عيناتها، وحدّ أدنى مقبول لكل شريحة لا للمتوسط فقط. إصلاح شريحة يبدأ غالبًا ببيانات تمثلها لا بمعمارية أكبر.",
            "والمتانة وجه آخر: ضوضاء صغيرة غير مرئية قد تقلب توقع نموذج، وتغيّرات طبيعية كضباب ومطر وانعكاس تكسر ما لم يُدرّب عليها. دفاعك طبقات: زيادة بيانات بظروف واقعية، وتقييم على مجموعات مجهدة مصممة، ورفض واثق منخفض الثقة لمراجعة بشرية في القرارات الحساسة، وحدود استخدام معلنة. والخصوصية تصميم لا إضافة: عالج على الجهاز إن أمكن، وقلّل الاحتفاظ بالصور، وطمّس الوجوه ولوحات السيارات عند التخزين. نموذج دقيق بلا حدود وبلا شرائح وبلا خصوصية منتج ناقص مهما لمعت دقته.",
          ],
          en: [
            "Overall 94% accuracy may hide a slice at 70%: night lighting, an old camera, a rare class, or a population group underrepresented in training. The code's simple slicing shows a small low-accuracy slice barely moves the overall average yet may be all users of a real context. Professional rule: define your slices before evaluation — operating conditions, classes, affected groups — report each slice's metric and sample count, and a minimum acceptable bar per slice, not only for the average. Fixing a slice usually starts with data representing it, not a bigger architecture.",
            "Robustness is the other face: small invisible noise can flip a model's prediction, and natural changes like fog, rain, and reflections break what was not trained on them. Your defense is layers: augmentation with realistic conditions, evaluation on designed stress sets, low-confidence refusal to human review in sensitive decisions, and declared usage limits. Privacy is design, not an add-on: process on device if possible, minimize image retention, and blur faces and license plates in storage. An accurate model without limits, slices, and privacy is an incomplete product however shiny its accuracy.",
          ],
        },
        code: {
          language: "python",
          snippet: "slices = [(\"daylight\", 9000, 0.96), (\"night\", 800, 0.78), (\"rain\", 200, 0.70)]\ntotal = sum(n for _, n, _ in slices)\noverall = sum(n * acc for _, n, acc in slices) / total\nfor name, n, acc in slices:\n    print(f\"{name:9s} n={n:5d} acc={acc:.0%}\")\nprint(f\"overall accuracy: {overall:.1%}  <-- hides night/rain\")",
          explanation: {
            ar: "المتوسط المرجح يبدو ممتازًا بينما شريحتا الليل والمطر ضعيفتان، فالتفكيك إلى شرائح شرط صدق أي تقرير دقة.",
            en: "The weighted average looks excellent while night and rain slices are weak, so slicing is a condition of honesty for any accuracy report.",
          },
          expectedOutput: "daylight  n= 9000 acc=96%\nnight     n=  800 acc=78%\nrain      n=  200 acc=70%\noverall accuracy: 94.0%  <-- hides night/rain",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط دقة شهادة عدالة",
          en: "Mistake: average accuracy as fairness certificate",
        },
        body: {
          ar: "شريحة مظلومة تختبئ في متوسط. شرائح وفواصل ثقة وسياق أثر دائمًا.",
          en: "Wronged slice hides in average. Slices, intervals, and impact context always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع فيديو كامل بلا غرض واحتفاظ",
          en: "Mistake: collecting full video without purpose and retention",
        },
        body: {
          ar: "كل احتفاظ سطح تسرب ومراقبة. حدث وحافة وإخفاء ومدة حذف معلنة.",
          en: "Every retention is leak and surveillance surface. Events, edge, blurring, declared deletion period.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء متانة بلا نموذج تهديد",
          en: "Mistake: robustness claim without threat model",
        },
        body: {
          ar: "متين ضد ماذا وبأي ميزانية ووصول؟ تهديد معلن وقياس نظيف ومتين معًا.",
          en: "Robust against what, at what budget and access? Stated threat, clean and robust measurement together.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق شرائح",
          en: "Exercise: slice audit",
        },
        prompt: {
          ar: "لمنتج رؤية تختاره صمم شرائح تقييم سياقية وديموغرافية ذات صلة بموافقة وخصوصية، وعتبات إصلاح ورد فعل.",
          en: "For a vision product you choose design relevant contextual/demographic evaluation slices with consent and privacy, repair thresholds and responses.",
        },
        requirements: {
          ar: ["شرائح مبررة بأثر.", "عتبة ورد فعل لكل."],
          en: ["Impact-justified slices.", "Threshold and response each."],
        },
        hint: {
          ar: "شريحة ذات صلة بقرار ومتأثرين لا كل تقسيم ممكن.",
          en: "Slices relevant to decision and affected people, not every possible split.",
        },
        solution: {
          language: "python",
          code: 'audit = [\n    ("low_light", "acc gap > 0.05", "collect night data, lighting fix"),\n    ("rare_class", "recall < 0.85", "targeted collection, threshold review"),\n    ("new_camera", "F1 drop > 0.03", "recalibrate, domain adaptation"),\n]\nfor row in audit:\n    print(row)',
          explanation: {
            ar: "تدقيق شرائح يربط قياسًا بإصلاح محدد مسبقًا.",
            en: "Slice audit links measurement to pre-defined repair.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج تهديد خصومي",
          en: "Exercise: adversarial threat model",
        },
        prompt: {
          ar: "لسلامة كاشف إشارات صمم تهديدًا فيزيائيًا ورقميًا ودفاعات وقياس متانة وتكرار حساسات.",
          en: "For traffic-sign detector safety design physical and digital threats, defenses, robustness measurement, and sensor redundancy.",
        },
        requirements: {
          ar: ["مهاجم ووصول وميزانية.", "دفاع وقياس لكل تهديد."],
          en: [
            "Attacker, access, budget.",
            "Defense and measurement per threat.",
          ],
        },
        hint: {
          ar: "تهديد واقعي بموارد مهاجم محتملة لا خيال مطلق.",
          en: "Realistic threat with plausible attacker resources, not absolute fantasy.",
        },
        solution: {
          language: "python",
          code: 'threats = {\n    "physical_patch": ["adversarial training", "map context check",\n                       "robust acc under patch test"],\n    "digital_noise": ["input smoothing", "anomaly detection",\n                      "robust acc epsilon=8/255"],\n    "camera_blinding": ["LiDAR redundancy", "fail-safe slowdown",\n                        "detection availability metric"],\n}\nfor name, defenses in threats.items():\n    print(name, defenses)',
          explanation: {
            ar: "تهديد معلن يجعل متانة قابلة قياس ومساءلة.",
            en: "Stated threat makes robustness measurable and accountable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متوسط دقة يخفي ظلم شريحة؛ قيّم شرائح بفواصل ثقة.",
      "وجه بصمة لا تغير؛ تقليل بيانات وإخفاء وموافقة.",
      "هجمة خصومة تعديل صغير يقلب تنبؤًا؛ دفاع بتهديد معلن.",
      "سلامة حرجة تكرار حساسات لا نموذج واحد.",
      "عالي أثر يحتاج مراجعة وطعنًا وسجل تدقيق.",
    ],
    takeawaysEn: [
      "Average accuracy hides slice injustice; evaluate slices with intervals.",
      "Face is an unchangeable biometric; minimize, de-identify, consent.",
      "Adversarial attack is small modification flipping prediction; defense under stated threat.",
      "Critical safety needs sensor redundancy, not one model.",
      "High impact needs review, appeal, and audit log.",
    ],
    glossary: [
      {
        term: "Bias",
        definition: {
          ar: "تحيز يظلم شرائح بتمثيل أو وسم أو قرار.",
          en: "Injustice to slices via representation, labeling, or decision.",
        },
      },
      {
        term: "Slice evaluation",
        definition: {
          ar: "تقييم شرائح فرعية ذات صلة بأثر.",
          en: "Evaluating impact-relevant subgroups.",
        },
      },
      {
        term: "Adversarial attack",
        definition: {
          ar: "هجمة خصومة تعديل محسوب يخدع نموذجًا.",
          en: "Computed modification fooling a model.",
        },
      },
      {
        term: "Data minimization",
        definition: {
          ar: "تقليل بيانات لغرض معلن ومدة احتفاظ.",
          en: "Minimizing data to declared purpose and retention.",
        },
      },
      {
        term: "Threat model",
        definition: {
          ar: "نموذج تهديد: مهاجم ووصول وميزانية.",
          en: "Attacker, access, and budget model.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: slice gap\noverall, low_light = 0.92, 0.68\nprint("slice gap:", round(overall - low_light, 2),\n      "-> investigate before shipping")',
    quiz: [
      {
        questionAr: "دقة عامة 0.92 وشريحة إضاءة منخفضة 0.68. قرار نشر؟",
        questionEn:
          "Overall accuracy 0.92, low-light slice 0.68. Shipping decision?",
        optionsAr: [
          "إصلاح جمع أو إضاءة أو قيد استخدام قبل نشر يدعي عمومية",
          "نشر بمتوسط فقط",
          "حذف شريحة من تقرير",
          "رفع عتبة ثقة فقط",
        ],
        optionsEn: [
          "Fix collection, lighting, or usage constraint before shipping claiming generality",
          "Ship on average only",
          "Drop slice from report",
          "Only raise confidence threshold",
        ],
        answer: 0,
        explanationAr: "متوسط يخفي فشل سياق حقيقي متأثر.",
        explanationEn: "Average hides failure in a real affected context.",
      },
      {
        questionAr:
          "كاميرا سلامة تحتفظ فيديو وجوه كاملًا سنة بلا غرض. مبدأ منتهك؟",
        questionEn:
          "Safety camera retains full face video a year without purpose. Violated principle?",
        optionsAr: [
          "دقة نموذج",
          "سرعة استدلال",
          "حجم بيانات تدريب",
          "تقليل بيانات وغرض واحتفاظ معلن",
        ],
        optionsEn: [
          "Model accuracy",
          "Inference speed",
          "Training data size",
          "Data minimization, purpose, and declared retention",
        ],
        answer: 3,
        explanationAr: "ما لا يجمع أو يحتفظ لا يتسرب ولا يراقب.",
        explanationEn:
          "What is not collected or retained cannot leak or surveil.",
      },
      {
        questionAr: "ملصق فيزيائي يخدع كاشف إشارة. دفاع منظومي؟",
        questionEn: "Physical patch fools sign detector. Systemic defense?",
        optionsAr: [
          "ثقة نموذج أعلى فقط",
          "تدريب خصومي وسياق خريطة وتكرار حساس وقياس تهديد معلن",
          "حذف كاشف",
          "صورة أكبر",
        ],
        optionsEn: [
          "Higher model confidence only",
          "Adversarial training, map context, sensor redundancy, stated-threat measurement",
          "Remove detector",
          "Larger image",
        ],
        answer: 1,
        explanationAr: "سلامة حرجة طبقات دفاع لا نموذج واحد.",
        explanationEn: "Critical safety is defense layers, not one model.",
      },
      {
        questionAr: "قرار توظيف بصري عالي أثر بلا طعن. نقص حوكمة؟",
        questionEn:
          "High-impact visual hiring decision without appeal. Governance gap?",
        optionsAr: [
          "نموذج أسرع",
          "بيانات أكثر فقط",
          "مراجعة بشرية ذات سلطة وطعن وتصحيح وسجل تدقيق",
          "واجهة أجمل",
        ],
        optionsEn: [
          "Faster model",
          "More data only",
          "Authoritative human review, appeal/correction, and audit log",
          "Prettier interface",
        ],
        answer: 2,
        explanationAr: "أثر عالٍ يستلزم مساءلة وتصحيحًا لا دقة فقط.",
        explanationEn:
          "High impact requires accountability and correction, not accuracy alone.",
      },
    ],
  },
  {
    slug: "computer-vision-capstone",
    titleAr:
      "المشروع الختامي للرؤية الحاسوبية (Computer Vision Capstone): نظام بصري إنتاجي بروبرك 100 نقطة (100-Point Rubric)",
    titleEn:
      "Computer vision capstone: production vision system with a 100-point rubric",
    summaryAr:
      "مشروع متكامل من مشكلة حقيقية إلى نظام منشور مراقب: تعريف مهمة وبيانات ووسم ونموذج وتقييم شرائح ونشر حافة ومراقبة انحراف وحوكمة. روبرك 100 نقطة وشهادة إتمام ببوابات وحدات 60%.",
    summaryEn:
      "An integrated project from real problem to deployed monitored system: task definition, data, labeling, model, slice evaluation, edge deployment, drift monitoring, and governance. A 100-point rubric and completion certificate with 60% unit gates.",
    duration: "مشروع متعدد الجلسات",
    source: "https://ml-ops.org/content/mlops-principles",
    prerequisitesAr: [
      "كل وحدات الكورس الثلاث وبواباتها 60%.",
      "مشكلة بصرية حقيقية أو محاكاة واقعية ببيانات مشروعة.",
    ],
    prerequisitesEn: [
      "All three course units and their 60% gates.",
      "A real vision problem or realistic simulation with lawful data.",
    ],
    objectivesAr: [
      "تعريف مشكلة ومهمة ومقياس وكلفة خطأ بمواصفة قابلة قياس.",
      "بناء بيانات ووسم وتقسيم بلا تسرب موثق النسب.",
      "اختيار نموذج بخط أساس ومقارنة مقاسة ونقل تعلم.",
      "تقييم شرائح ومتانة وخصوصية قبل نشر.",
      "نشر ومراقبة انحراف وخطة تراجع وتقرير نهائي.",
    ],
    objectivesEn: [
      "Define problem, task, metric, and error cost in measurable spec.",
      "Build data, labeling, and leak-free splits with documented provenance.",
      "Choose model by baseline, measured comparison, and transfer learning.",
      "Evaluate slices, robustness, and privacy before deployment.",
      "Deploy, monitor drift, rollback plan, and final report.",
    ],
    explanationAr: [
      "اختر مشكلة ضيقة قابلة قياس: عدّ منتجات، فحص عيب، قراءة عدّاد، تنبيه سلامة. مواصفة مكتوبة: مهمة ومخرج ومقياس وكلفة خطأين وزمن وعتاد وحدود استخدام. مشروع واسع غامض يفشل تقييمًا؛ ضيق منجز بعمق يتفوق على طموح غير مكتمل.",
      "بيانات تمثل إنتاجًا بنسب وترخيص وموافقة، وسم بتعليمات واتفاق مقاس، تقسيم بالمشهد أو الشخص ضد تسرب، واختبار حقيقي لم يُلمس. خط أساس كلاسيكي أو نموذج صغير أولًا، ثم نقل تعلم ومقارنة معمارية مقاسة دقة وزمنًا وحجمًا على عتاد هدف.",
      "تقييم لا متوسط فقط: مقياس مهمة وشرائح سياق وفئات نادرة ومتانة إضاءة وزاوية وخصوصية وعدالة بحسب أثر. نشر بتصدير متحقق تطابق وتكميم مقاس فقد وميزانية خط كامل، ومراقبة انحراف وعينة موسومة دورية وتعلم نشط وتراجع إصدار.",
      "تقرير نهائي صادق: ما نجح وما فشل وحدود وبيانات ونسب ومخاطر وخطة تحسين تالية. عرض حي على بيانات جديدة لم ترها أثناء تطوير هو لحظة الحقيقة. روبرك 100 نقطة أدناه يوزع درجات على مشكلة وبيانات ونموذج وتقييم ونشر وحوكمة وتقرير.",
    ],
    explanationEn: [
      "Choose a narrow measurable problem: counting products, inspecting defects, reading meters, safety alerting. Written spec: task, output, metric, both error costs, latency, hardware, and usage limits. A vague broad project fails evaluation; narrow and deep beats unfinished ambition.",
      "Data representing production with provenance, license, and consent; labeling with guidelines and measured agreement; split by scene or person against leakage; untouched real test. Classical baseline or small model first, then transfer learning and measured architecture comparison in accuracy, latency, and size on target hardware.",
      "Evaluation beyond average: task metric, context slices, rare classes, lighting/angle robustness, privacy and fairness by impact. Deployment with parity-verified export, measured-loss quantization, full-pipeline budget, drift monitoring, periodic labeled sample, active learning, and version rollback.",
      "Honest final report: what worked, what failed, limits, data and provenance, risks, and next improvement plan. Live demo on new data unseen during development is the moment of truth. The 100-point rubric below distributes credit across problem, data, model, evaluation, deployment, governance, and report.",
    ],
    sections: [
      {
        title: {
          ar: "روبرك 100 نقطة",
          en: "100-point rubric",
        },
        paragraphs: {
          ar: [
            "مشكلة ومواصفة 10، بيانات ووسم وتقسيم 20، نموذج وخط أساس ومقارنة 20، تقييم شرائح ومتانة 15، نشر وزمن وعتاد 15، مراقبة وحوكمة وخصوصية 10، تقرير وعرض حي 10. مجموع 100.",
            "درجة كل بند بدليل قابل فحص: مواصفة وبيانات ونسب ومنحنيات وجداول شرائح وقياسات زمن وسجل إصدارات، لا ادعاءات.",
          ],
          en: [
            "Problem and spec 10, data/labeling/splits 20, model/baseline/comparison 20, slice and robustness evaluation 15, deployment/latency/hardware 15, monitoring/governance/privacy 10, report and live demo 10. Total 100.",
            "Every item scored by inspectable evidence: spec, data provenance, curves, slice tables, latency measurements, version log—not claims.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rubric = {\n    "problem_spec": 10,\n    "data_labeling_splits": 20,\n    "model_baseline_comparison": 20,\n    "slice_robustness_eval": 15,\n    "deployment_latency_hardware": 15,\n    "monitoring_governance_privacy": 10,\n    "report_live_demo": 10,\n}\nassert sum(rubric.values()) == 100\nfor item, points in rubric.items():\n    print(item, points)',
          explanation: {
            ar: "روبرك مجموعها 100 يوزع درجات على نظام كامل لا نموذج فقط.",
            en: "Rubric totaling 100 across the whole system, not model only.",
          },
          expectedOutput:
            "problem_spec 10\ndata_labeling_splits 20\nmodel_baseline_comparison 20\nslice_robustness_eval 15\ndeployment_latency_hardware 15\nmonitoring_governance_privacy 10\nreport_live_demo 10",
        },
        table: {
          title: {
            ar: "قرار: نطاق مشروع ناجح",
            en: "Decision: successful project scope",
          },
          headers: {
            ar: ["العنصر", "نطاق سليم", "خطر"],
            en: ["Element", "Sound scope", "Risk"],
          },
          rows: [
            {
              cellsAr: [
                "مشكلة",
                "ضيقة قابلة قياس بكلفة خطأ",
                "واسعة غامضة بلا مقياس",
              ],
              cellsEn: [
                "Problem",
                "Narrow measurable with error cost",
                "Broad vague without metric",
              ],
            },
            {
              cellsAr: [
                "بيانات",
                "ممثلة إنتاج بنسب وموافقة",
                "إنترنت نظيف لا يشبه ميدانًا",
              ],
              cellsEn: [
                "Data",
                "Production-representative, provenance, consent",
                "Clean internet unlike field",
              ],
            },
            {
              cellsAr: [
                "نموذج",
                "خط أساس ثم نقل مقاس مقارنة",
                "أكبر نموذج بلا أساس",
              ],
              cellsEn: [
                "Model",
                "Baseline then measured transfer comparison",
                "Largest model, no baseline",
              ],
            },
            {
              cellsAr: [
                "نشر",
                "عتاد هدف ومراقبة وتراجع",
                "دفتر ملاحظات فقط بلا نظام",
              ],
              cellsEn: [
                "Deployment",
                "Target hardware, monitoring, rollback",
                "Notebook only, no system",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابات وحدات 60% وشهادة",
            en: "Note: 60% unit gates and certificate",
          },
          body: {
            ar: "اجتياز كل وحدة 60% على الأقل ومشروع ختامي بروبرك يؤهلان لشهادة إتمام الكورس وامتحانه النهائي.",
            en: "Passing each unit at 60% or more plus the rubric capstone qualify for the course completion certificate and final exam.",
          },
        },
      },
      {
        title: {
          ar: "خطة تنفيذ بمراحل وبوابات",
          en: "Execution plan with stages and gates",
        },
        paragraphs: {
          ar: [
            "مراحل: مواصفة وخط أساس، بيانات ووسم، نموذج ومقارنة، تقييم شرائح، نشر ومراقبة، تقرير وعرض. كل مرحلة مخرج قابل فحص وبوابة قبول قبل تالية.",
            "احتفظ بسجل قرارات وتجارب فاشلة؛ تقرير صادق عن فشل مشخص أثمن من نجاح غير مفسر.",
          ],
          en: [
            "Stages: spec and baseline, data and labeling, model and comparison, slice evaluation, deployment and monitoring, report and demo. Each stage an inspectable output and acceptance gate before the next.",
            "Keep a log of decisions and failed experiments; an honest diagnosed failure report is worth more than unexplained success.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stages = [\n    ("spec_baseline", "measurable spec + baseline score"),\n    ("data_labeling", "provenance + agreement + leak-free splits"),\n    ("model_comparison", "accuracy/latency/size on target hardware"),\n    ("slice_eval", "context slices + robustness + privacy review"),\n    ("deploy_monitor", "parity export + drift dashboard + rollback"),\n    ("report_demo", "honest report + live unseen-data demo"),\n]\nfor i, (stage, gate) in enumerate(stages, 1):\n    print(i, stage, "gate:", gate)',
          explanation: {
            ar: "مراحل ببوابات قبول تمنع تراكم غموض لنهاية مشروع.",
            en: "Stages with acceptance gates prevent ambiguity accumulating to project end.",
          },
          expectedOutput:
            "1 spec_baseline gate: measurable spec + baseline score\n2 data_labeling gate: provenance + agreement + leak-free splits",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عرض حي على بيانات جديدة",
            en: "Tip: live demo on new data",
          },
          body: {
            ar: "جهّز بيانات عرض لم تستخدم تطويرًا واعرض فشلًا واحدًا مشخصًا بجانب نجاحات؛ مصداقية مهنية كاملة.",
            en: "Prepare demo data unused in development and show one diagnosed failure beside successes; full professional credibility.",
          },
        },
      },
      {
        title: {
          ar: "بوابات مشروعك الختامي: لا تنتقل بلا دليل",
          en: "Your capstone gates: do not advance without evidence",
        },
        paragraphs: {
          ar: [
            "المشروع الختامي يموت عادة من قفز المراحل: نموذج قبل بيانات موثقة، ونشر قبل تقييم شرائح. اجعل له بوابات صريحة: بوابة بيانات تثبت مصدرًا وترخيصًا وتقسيمًا بلا تسرب ووسمًا متفقًا عليه، وبوابة خط أساس كلاسيكي أو نموذج جاهز برقم مرجعي قبل أي تدريب، وبوابة نموذج بمقاييس شرائح لا متوسط فقط، وبوابة نشر بزمن مقاس على جهاز الهدف وخطة تراجع ومراقبة انحراف. كل بوابة دليل مكتوب: رقم أو جدول أو لقطة، لا شعور بأن الأمور تسير.",
            "واختر نطاقًا يليق بزمنك: نظام واحد كامل الحلقة — كشف خوذ سلامة بكاميرا واحدة مع تنبيه ومراجعة بشرية مثلًا — أقوى من ثلاث مهام نصف منجزة. وثّق قراراتك وحدودك بصدق: أين يفشل، وبأي ظروف، وما خطة التحسين التالية. واعرض بسرد مهني: مشكلة وكلفة خطأ، بيانات وبوابات، أرقام شرائح، نشر ومراقبة، حدود وتالٍ. صاحب عمل أو لجنة تقييم يثق بمن يعرف أين يقف نظامه بالضبط، وهذا هو منتج الكورس الحقيقي: حكم هندسي لا نموذج فقط.",
          ],
          en: [
            "Capstones usually die from stage-skipping: a model before documented data, deployment before slice evaluation. Give yours explicit gates: a data gate proving source, license, leak-free split, and agreed annotation; a baseline gate with a classical method or ready model and a reference number before any training; a model gate with slice metrics, not only averages; and a deployment gate with latency measured on the target device, a rollback plan, and drift monitoring. Each gate is written evidence: a number, table, or screenshot, not a feeling things are going well.",
            "Choose scope fitting your time: one complete-loop system — safety-helmet detection on one camera with alerting and human review, say — beats three half-done tasks. Document decisions and limits honestly: where it fails, under what conditions, and the next improvement plan. Present with a professional narrative: problem and error cost, data and gates, slice numbers, deployment and monitoring, limits and next steps. An employer or evaluation committee trusts whoever knows exactly where their system stands, and that is the course's real product: engineering judgment, not just a model.",
          ],
        },
        code: {
          language: "python",
          snippet: "gates = [\n    (\"data\", \"source+license documented, leak-free split, annotation agreement\"),\n    (\"baseline\", \"classical/ready model number before training\"),\n    (\"model\", \"slice metrics, not only overall average\"),\n    (\"deploy\", \"latency on target device, rollback, drift monitoring\"),\n]\nfor i, (name, evidence) in enumerate(gates, 1):\n    print(f\"gate {i} {name}: {evidence}\")\nprint(\"rule: no gate, no advance\")",
          explanation: {
            ar: "أربع بوابات بدليل مكتوب لكل منها تمنع قفز المراحل الذي يقتل المشاريع الختامية، وتحوّل التقييم من انطباع إلى أرقام.",
            en: "Four gates with written evidence each prevent the stage-skipping that kills capstones, turning evaluation from impression into numbers.",
          },
          expectedOutput: "gate 1 data: source+license documented, leak-free split, annotation agreement\ngate 2 baseline: classical/ready model number before training\ngate 3 model: slice metrics, not only overall average\ngate 4 deploy: latency on target device, rollback, drift monitoring\nrule: no gate, no advance",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع واسع بلا مواصفة قياس",
          en: "Mistake: broad project without measurable spec",
        },
        body: {
          ar: "لا نجاح قابل إثبات. ضيّق مشكلة ومقياسًا وكلفة خطأ قبل أي نموذج.",
          en: "No provable success. Narrow problem, metric, and error cost before any model.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج فقط بلا بيانات ونشر ومراقبة",
          en: "Mistake: model only without data, deployment, monitoring",
        },
        body: {
          ar: "روبرك يكافئ نظامًا كاملًا. بيانات وتقييم شرائح ونشر وحوكمة أجزاء درجة.",
          en: "Rubric rewards a complete system. Data, slice evaluation, deployment, governance are scored parts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء فشل وحدود في تقرير",
          en: "Mistake: hiding failures and limits in report",
        },
        body: {
          ar: "فشل مشخص بحدود وخطة إصلاح نضج مهني؛ نجاح مصطنع ينهار بعرض حي.",
          en: "Diagnosed failure with limits and repair plan is professional maturity; fabricated success collapses in live demo.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مواصفة مشروع صفحة واحدة",
          en: "Exercise: one-page project spec",
        },
        prompt: {
          ar: "اكتب مواصفة: مشكلة ومهمة ومخرج ومقياس وكلفة خطأين وزمن وعتاد وبيانات وحدود استخدام ومعيار نجاح.",
          en: "Write a spec: problem, task, output, metric, both error costs, latency, hardware, data, usage limits, success criterion.",
        },
        requirements: {
          ar: ["كل عنصر قابل قياس.", "حدود استخدام صريحة."],
          en: ["Every element measurable.", "Explicit usage limits."],
        },
        hint: {
          ar: "إن لم تستطع قياس نجاحه فأعد صياغته أضيق.",
          en: "If you cannot measure its success, reframe it narrower.",
        },
        solution: {
          language: "python",
          code: 'spec = {\n    "problem": "count products on belt, alert on missing item",\n    "task": "detection + tracking line crossing",\n    "metric": "count error per 1000, ID switches per hour",\n    "error_costs": {"miss": "inventory loss", "false_alarm": "line stop"},\n    "latency": "30fps on edge GPU, p95 < 33ms full pipeline",\n    "success": "count error < 0.5% on untouched real test",\n}\nfor k, v in spec.items():\n    print(k, ":", v)',
          explanation: {
            ar: "مواصفة صفحة واحدة تحكم كل قرارات مشروع لاحقة.",
            en: "One-page spec governs all later project decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم ذاتي بالروبرك",
          en: "Exercise: rubric self-assessment",
        },
        prompt: {
          ar: "قيّم مشروعك ببنود الروبرك السبعة بدليل لكل درجة وثلاثة إصلاحات أعلى أثرًا قبل عرض نهائي.",
          en: "Score your project on the seven rubric items with evidence per score and three highest-impact fixes before final demo.",
        },
        requirements: {
          ar: ["دليل لكل درجة.", "إصلاحات مرتبة أثرًا."],
          en: ["Evidence per score.", "Fixes ranked by impact."],
        },
        hint: {
          ar: "درجة بلا دليل صفر عمليًا في تقييم مهني.",
          en: "A score without evidence is practically zero in professional evaluation.",
        },
        solution: {
          language: "python",
          code: 'scores = {"problem_spec": 9, "data_labeling_splits": 16,\n          "model_baseline_comparison": 17, "slice_robustness_eval": 11,\n          "deployment_latency_hardware": 12,\n          "monitoring_governance_privacy": 7, "report_live_demo": 8}\nprint("total", sum(scores.values()), "/ 100")\nprint("weakest:", min(scores, key=scores.get))',
          explanation: {
            ar: "تقييم ذاتي بدليل يوجه إصلاحًا قبل حكم خارجي.",
            en: "Evidence-based self-assessment directs fixes before external judgment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشكلة ضيقة قابلة قياس بكلفة خطأ تحكم مشروعًا كاملًا.",
      "بيانات ممثلة ووسم منضبط وتقسيم بلا تسرب أساس.",
      "خط أساس ومقارنة مقاسة قبل نموذج أكبر.",
      "شرائح ومتانة وخصوصية ونشر ومراقبة أجزاء نظام.",
      "روبرك 100 وبوابات 60% وشهادة بعرض حي صادق.",
    ],
    takeawaysEn: [
      "Narrow measurable problem with error cost governs the whole project.",
      "Representative data, disciplined labeling, leak-free splits are foundation.",
      "Baseline and measured comparison before a bigger model.",
      "Slices, robustness, privacy, deployment, monitoring are system parts.",
      "100-point rubric, 60% gates, certificate with honest live demo.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي متكامل يثبت إتقانًا شاملًا.",
          en: "Integrated final project proving comprehensive mastery.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "روبرك: معايير تقييم موزعة درجات بدليل.",
          en: "Scoring criteria distributed with evidence.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس أبسط حل مقاس للمقارنة.",
          en: "Simplest measured solution for comparison.",
        },
      },
      {
        term: "Acceptance gate",
        definition: {
          ar: "بوابة قبول مخرج مرحلة قبل تالية.",
          en: "Stage output acceptance before next.",
        },
      },
      {
        term: "Lineage",
        definition: {
          ar: "نسب إصدارات بيانات ونموذج وكود.",
          en: "Data, model, and code version lineage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: capstone rubric\nrubric = [10, 20, 20, 15, 15, 10, 10]\nassert sum(rubric) == 100\nprint("rubric total:", sum(rubric), "unit gates: 60%")',
    quiz: [
      {
        questionAr: "مشروع «ذكاء بصري للمصنع» بلا مقياس. أول إصلاح؟",
        questionEn:
          "'Visual intelligence for factory' project without metric. First fix?",
        optionsAr: [
          "تضييق مشكلة ومهمة ومقياس وكلفة خطأ بمواصفة قابلة قياس",
          "نموذج أكبر",
          "بيانات أكثر عشوائيًا",
          "عرض أجمل",
        ],
        optionsEn: [
          "Narrow problem, task, metric, and error cost in measurable spec",
          "Bigger model",
          "More random data",
          "Prettier demo",
        ],
        answer: 0,
        explanationAr: "نجاح غير قابل قياس غير قابل إثبات.",
        explanationEn: "Unmeasurable success is unprovable.",
      },
      {
        questionAr:
          "نموذج ممتاز بدفتر بلا نشر أو مراقبة أو شرائح. تقييم روبرك؟",
        questionEn:
          "Excellent notebook model without deployment, monitoring, or slices. Rubric verdict?",
        optionsAr: [
          "كاملة لدقة نموذج",
          "صفر حتمًا",
          "درجة ناقصة؛ نظام كامل لا نموذج فقط يقاس",
          "لا حاجة لنشر",
        ],
        optionsEn: [
          "Full for model accuracy",
          "Certainly zero",
          "Incomplete score; complete system, not model only, is measured",
          "No deployment needed",
        ],
        answer: 2,
        explanationAr: "بيانات وتقييم ونشر وحوكمة بنود درجة صريحة.",
        explanationEn:
          "Data, evaluation, deployment, governance are explicit scored items.",
      },
      {
        questionAr: "عرض حي فشل على بيانات جديدة غير متوقعة. رد مهني؟",
        questionEn:
          "Live demo failed on unexpected new data. Professional response?",
        optionsAr: [
          "إخفاء بيانات",
          "ادعاء نجاح",
          "لوم جمهور",
          "تشخيص فشل وحدود وخطة إصلاح بدليل وقياس تالٍ",
        ],
        optionsEn: [
          "Hide data",
          "Claim success",
          "Blame audience",
          "Diagnose failure, limits, and repair plan with evidence and next measurement",
        ],
        answer: 3,
        explanationAr: "فشل مشخص نضج مهني ومسار تحسين.",
        explanationEn:
          "Diagnosed failure is professional maturity and improvement path.",
      },
      {
        questionAr: "بوابات وحدات وشهادة الكورس تتطلب؟",
        questionEn: "Course unit gates and certificate require?",
        optionsAr: [
          "حضور فقط",
          "60% على الأقل بكل وحدة ومشروع روبرك وامتحان نهائي",
          "نموذج واحد فقط",
          "بلا تقييم",
        ],
        optionsEn: [
          "Attendance only",
          "At least 60% per unit, rubric capstone, and final exam",
          "One model only",
          "No evaluation",
        ],
        answer: 1,
        explanationAr: "إتقان مقاس مرحليًا وختاميًا شرط شهادة.",
        explanationEn:
          "Measured staged and final mastery is the certificate condition.",
      },
    ],
  },
];
