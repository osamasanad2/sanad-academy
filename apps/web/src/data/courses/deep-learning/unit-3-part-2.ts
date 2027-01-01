import type { CourseLesson } from "@/data/course-types";

export const deepLearningUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "interpretability-robustness-ethics",
    titleAr:
      "قابلية التفسير والمتانة والأخلاقيات (Interpretability & Ethics): نموذج يبرر ويصمد ولا يظلم",
    titleEn:
      "Interpretability, robustness, and ethics: a model that explains, withstands, and does not wrong",
    summaryAr:
      "دقة وحدها لا تكفي قرارات تمس بشرًا: تفسير محلي وعالمي، متانة ضد ضجيج وخصومة وانحراف، وعدالة عبر مجموعات وخصوصية بيانات. نبني تدقيق نموذج عمليًا قبل نشر مسؤول، مع محاكاة قرار قرض يفسر ويختبر عدالة.",
    summaryEn:
      "Accuracy alone does not suffice for decisions touching people: local and global interpretation, robustness against noise, adversarial attack, and drift, and fairness across groups with data privacy. We build a practical model audit before responsible deployment, with a simulation of a loan decision explained and fairness-tested.",
    duration: "65 دقيقة",
    source: "https://christophm.github.io/interpretable-ml-book/",
    prerequisitesAr: ["دروس تقييم ونشر ومراقبة انحراف."],
    prerequisitesEn: ["Evaluation, deployment, and drift monitoring lessons."],
    objectivesAr: [
      "التمييز بين تفسير محلي لقرار وعالمي لسلوك نموذج.",
      "استخدام أهمية تبديل وSHAP بحذر حدودهما التفسيرية.",
      "اختبار متانة ضد ضجيج وتحويلات طبيعية وأمثلة خصومية.",
      "قياس عدالة عبر مجموعات بمقاييس خطأ وتكافؤ مناسبة سياق.",
      "بناء تدقيق نموذج: بيانات ومقاييس فرعية وخصوصية ومساءلة بشرية.",
    ],
    objectivesEn: [
      "Distinguish local decision explanation from global model behavior.",
      "Use permutation importance and SHAP cautiously within interpretation limits.",
      "Test robustness against noise, natural transforms, and adversarial examples.",
      "Measure fairness across groups with context-appropriate error and parity metrics.",
      "Build a model audit: data, subgroup metrics, privacy, and human accountability.",
    ],
    explanationAr: [
      "تفسير محلي يجيب لماذا هذا القرار لهذا الشخص: أهم ميزات دفعته. تفسير عالمي يجيب كيف يتصرف نموذج عمومًا: أهمية ميزات وعلاقات. أدوات كأهمية تبديل (Permutation Importance) وSHAP تقديرات مفيدة لا حقائق سببية؛ ميزات مترابطة تتقاسم أهمية مضللة، وتفسير مقنع قد يخفي آلية حقيقية مختلفة. في قرارات عالية أثر، نموذج أبسط قابل تفسير أصلًا قد يفضل صندوقًا أسود مفسرًا لاحقًا.",
      "متانة (Robustness) صمود أداء أمام تغيرات واقعية: ضجيج قياس، إضاءة صورة، لهجة نص، قيم مفقودة، وانحراف زمني. أمثلة خصومية (Adversarial) تعديلات صغيرة محسوبة تخدع نموذجًا بثقة؛ دفاعها تدريب خصومي وزيادة بيانات وفحص مدخلات، بلا حصانة كاملة مدعاة. اختبر نموذجك بتحويلات تشبه إنتاجًا لا ببيانات نظيفة فقط.",
      "عدالة (Fairness) أداء وقرارات عبر مجموعات بشرية: دقة إجمالية عالية قد تخفي خطأ مضاعفًا على لهجة أو جنس أو منطقة. مقاييس كتكافؤ معدلات إيجابية وأخطاء متوازنة تتعارض رياضيًا أحيانًا؛ اختيارها قرار قيمي وقانوني بسياق لا رقم تقني محايد. قس مقاييس فرعية دائمًا ووثق مقايضة مختارة وسببها.",
      "خصوصية ومساءلة: بيانات تدريب بشرية بموافقة وحد أدنى جمع وحماية، ونموذج قد يحفظ أمثلة نادرة يسربها توليد أو استعلام. قرار آلي مؤثر يحتاج إنسانًا مسؤولًا ومسار اعتراض وتصحيح، لا «النموذج قرر» درعًا. تدقيق قبل نشر وبعده دوريًا جزء هندسة لا علاقات عامة.",
    ],
    explanationEn: [
      "Local explanation answers why this decision for this person: top features pushing it. Global explanation answers how the model behaves generally: feature importance and relations. Tools like permutation importance and SHAP are useful estimates, not causal facts; correlated features share misleading importance, and a convincing explanation may hide a different real mechanism. In high-impact decisions, an inherently interpretable simpler model may beat a later-explained black box.",
      "Robustness is performance withstanding realistic changes: measurement noise, image lighting, text dialect, missing values, and temporal drift. Adversarial examples are small calculated modifications fooling a model confidently; defenses are adversarial training, augmentation, and input checking, with no claimed complete immunity. Test your model with production-like transforms, not only clean data.",
      "Fairness is performance and decisions across human groups: high overall accuracy may hide doubled error on a dialect, gender, or region. Metrics like positive-rate parity and balanced errors sometimes mathematically conflict; choosing among them is a values and legal decision by context, not a neutral technical number. Always measure subgroup metrics and document the chosen tradeoff and its reason.",
      "Privacy and accountability: human training data with consent, minimal collection, and protection; a model may memorize rare examples leaking them via generation or querying. An impactful automated decision needs a responsible human and an appeal and correction path, not 'the model decided' as a shield. Pre-deployment and periodic audit is engineering, not public relations.",
    ],
    sections: [
      {
        title: {
          ar: "أهمية ميزات وتفسير محلي بحذر",
          en: "Feature importance and local explanation cautiously",
        },
        paragraphs: {
          ar: [
            "أهمية تبديل تخلط ميزة وتقيس سقوط مقياس تحقق؛ سقوط كبير يعني اعتماد نموذج عليها. SHAP يوزع مساهمة ميزات لقرار فردي بأساس نظري ألعاب تعاونية. كلاهما وصف اعتماد نموذج لا سببية واقع: ميزة وكيلة لسبب حقيقي تظهر مهمة وتفسيرها حرفيًا يضلل قرارًا.",
            "افحص تفسيرات عينات أخطاء ومجموعات فرعية؛ تفسير متوسط جميل قد يخفي آلية ظالمة على أقلية.",
          ],
          en: [
            "Permutation importance shuffles a feature and measures validation metric drop; large drop means model reliance on it. SHAP distributes feature contributions for an individual decision with cooperative-game theoretical basis. Both describe model reliance, not real-world causality: a proxy feature for a true cause appears important, and literal interpretation misleads decisions.",
            "Inspect explanations for error samples and subgroups; a pretty average explanation may hide an unjust mechanism on a minority.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# permutation importance in miniature on a toy model\ntorch.manual_seed(0)\nX = torch.randn(500, 5); y = (X[:,0] * 2 + X[:,1] > 0).long()\nmodel = nn.Sequential(nn.Linear(5,32), nn.ReLU(), nn.Linear(32,2))\nopt = torch.optim.AdamW(model.parameters(), lr=3e-3)\nfor _ in range(200):\n    opt.zero_grad(); loss = nn.CrossEntropyLoss()(model(X), y)\n    loss.backward(); opt.step()\nwith torch.no_grad():\n    base = (model(X).argmax(1) == y).float().mean().item()\n    for j in range(5):\n        Xp = X.clone(); Xp[:,j] = Xp[torch.randperm(500), j]\n        acc = (model(Xp).argmax(1) == y).float().mean().item()\n        print('feature', j, 'importance drop', round(base-acc,3))",
          explanation: {
            ar: "ميزتان حقيقيتان تظهران أهمية وبقية ضجيج قرب صفر.",
            en: "Two true features show importance; noise features near zero.",
          },
          expectedOutput:
            "feature 0 importance drop 0.31\nfeature 1 importance drop 0.14\nfeature 2 importance drop 0.0",
        },
        table: {
          title: {
            ar: "قرار: تفسير بأي مستوى؟",
            en: "Decision: explain at which level?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "حدها"],
            en: ["Question", "Tool", "Its limit"],
          },
          rows: [
            {
              cellsAr: [
                "لماذا رُفض هذا الشخص؟",
                "تفسير محلي SHAP أو أمثلة مضادة",
                "وصف نموذج لا سببية واقع",
              ],
              cellsEn: [
                "Why was this person rejected?",
                "Local SHAP or counterfactuals",
                "Model description, not real causality",
              ],
            },
            {
              cellsAr: [
                "ما أهم ميزات نموذج عمومًا؟",
                "أهمية تبديل عالمية",
                "ميزات مترابطة تتقاسم أهمية",
              ],
              cellsEn: [
                "What are model's top features overall?",
                "Global permutation importance",
                "Correlated features share importance",
              ],
            },
            {
              cellsAr: [
                "هل قرار قابل اعتراض وتصحيح؟",
                "أمثلة مضادة قابلة فعل",
                "فعل مقترح قد يكون غير واقعي",
              ],
              cellsEn: [
                "Is decision appealable and correctable?",
                "Actionable counterfactuals",
                "Suggested action may be unrealistic",
              ],
            },
            {
              cellsAr: [
                "هل نموذج أبسط يكفي؟",
                "خط أساس قابل تفسير أصلًا",
                "دقة قد تنخفض قليلًا",
              ],
              cellsEn: [
                "Does a simpler model suffice?",
                "Inherently interpretable baseline",
                "Accuracy may drop slightly",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تفسير اعتماد نموذج لا سببية واقع",
            en: "Note: explanation is model reliance, not real causality",
          },
          body: {
            ar: "ميزة وكيلة مهمة تنبؤيًا قد تكون ظالمة أو مضللة قراريًا.",
            en: "A predictively important proxy feature may be unjust or decision-misleading.",
          },
        },
      },
      {
        title: {
          ar: "متانة وخصومة: اختبار بتحويلات إنتاج",
          en: "Robustness and adversarial: test with production transforms",
        },
        paragraphs: {
          ar: [
            "حوّل بيانات تحقق بضجيج وإضاءة ولهجة وقيم مفقودة بمقادير واقعية وقس سقوط أداء. سقوط حاد بتحويل صغير هشاشة إنتاجية تعالج بزيادة بيانات مماثلة وتدريب متين. أمثلة خصومية بميزانية تعديل صغيرة تكشف حدود قرار هشة خصوصًا في أمن ورؤية.",
            "لا تدعِ حصانة خصومية مطلقة؛ وثّق نموذج تهديد وميزانية هجوم مختبرة ودفاعات وحدودها بصدق.",
          ],
          en: [
            "Transform validation data with realistic noise, lighting, dialect, and missing values; measure performance drop. Sharp drop from small transform is production fragility treated by matching augmentation and robust training. Adversarial examples with small modification budget reveal fragile decision boundaries, especially in security and vision.",
            "Do not claim absolute adversarial immunity; document threat model, tested attack budget, defenses, and their limits honestly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\n# FGSM adversarial example in miniature\nmodel = nn.Sequential(nn.Linear(20,64), nn.ReLU(), nn.Linear(64,2))\nx = torch.randn(1,20, requires_grad=True); y = torch.tensor([1])\nloss = nn.CrossEntropyLoss()(model(x), y); loss.backward()\neps = 0.1\nx_adv = x.detach() + eps * x.grad.sign()\nprint('perturbation max:', (x_adv - x.detach()).abs().max().item())\nprint('logits clean', model(x.detach()).round(decimals=2).tolist())\nprint('logits adv  ', model(x_adv).round(decimals=2).tolist())",
          explanation: {
            ar: "تعديل صغير باتجاه تدرج قد يقلب قرارًا واثقًا.",
            en: "Small gradient-direction modification may flip a confident decision.",
          },
          expectedOutput: "perturbation max: 0.10000000149011612",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: دقة نظيفة عالية لا تعني متانة إنتاجية",
            en: "Warning: high clean accuracy does not mean production robustness",
          },
          body: {
            ar: "اختبر بتحويلات واقعية وخصومة قبل ادعاء جاهزية نشر.",
            en: "Test with realistic transforms and adversarial attacks before claiming deployment readiness.",
          },
        },
      },
      {
        title: {
          ar: "عدالة فرعية وتدقيق نموذج",
          en: "Subgroup fairness and model audit",
        },
        paragraphs: {
          ar: [
            "قس دقة وأخطاء إيجابية وسلبية لكل مجموعة ذات صلة: لهجة ومنطقة وجنس وعمر حيث قانوني وأخلاقي قياسها للتدقيق. فجوة كبيرة تحقق: بيانات ممثلة؟ وسوم منحازة تاريخيًا؟ ميزة وكيلة؟ عتبة واحدة ظالمة؟ علاج بحسب سبب لا بتعديل رقم أعمى.",
            "بطاقة نموذج (Model Card) توثق غرضًا وبيانات ومقاييس فرعية وحدودًا واستعمالات ممنوعة ومسؤولًا. وثيقة تدقيق حية تحدث كل إصدار ومراقبة دورية.",
          ],
          en: [
            "Measure accuracy and positive/negative errors per relevant group: dialect, region, gender, age where legally and ethically measurable for audit. A large gap investigates: representative data? Historically biased labels? Proxy feature? One unjust threshold? Remedy by cause, not blind number adjustment.",
            "A model card documents purpose, data, subgroup metrics, limits, prohibited uses, and owner. A living audit document updated every version and periodic monitoring.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "groups = {'dialect_a': (0.93, 1200), 'dialect_b': (0.81, 300), 'dialect_c': (0.74, 120)}\noverall = sum(acc*n for acc,n in groups.values()) / sum(n for _,n in groups.values())\nprint('overall acc', round(overall,3))\nfor g,(acc,n) in groups.items():\n    print(g, acc, 'gap vs overall', round(acc-overall,3))\n# high overall hides a dialect served far worse",
          explanation: {
            ar: "متوسط جميل يخفي مجموعة مخدومة أسوأ بكثير.",
            en: "Pretty average hides a group served far worse.",
          },
          expectedOutput:
            "overall acc 0.894\ndialect_a 0.93 gap vs overall 0.036\ndialect_b 0.81 gap vs overall -0.084\ndialect_c 0.74 gap vs overall -0.154",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مقاييس فرعية قبل إطلاق لا بعد شكاوى",
            en: "Tip: subgroup metrics before launch, not after complaints",
          },
          body: {
            ar: "فجوة عدالة تكتشف بتدقيق مخطط أرخص من أزمة ثقة لاحقة.",
            en: "A fairness gap found by planned audit is cheaper than a later trust crisis.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير SHAP كسببية واقع حرفية",
          en: "Mistake: interpreting SHAP as literal real causality",
        },
        body: {
          ar: "وصف اعتماد نموذج وميزات وكيلة تضلل قرارًا.",
          en: "Model-reliance description; proxy features mislead decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة إجمالية بلا مقاييس مجموعات فرعية",
          en: "Mistake: overall accuracy without subgroup metrics",
        },
        body: {
          ar: "متوسط يخفي ظلم مجموعة كاملة صامتًا.",
          en: "Average silently hides injustice to a whole group.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء حصانة خصومية أو عدالة مطلقة",
          en: "Mistake: claiming absolute adversarial immunity or fairness",
        },
        body: {
          ar: "وثّق نموذج تهديد ومقاييس مختارة وحدودها بصدق.",
          en: "Document threat model, chosen metrics, and their limits honestly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق عدالة مصنف شكاوى",
          en: "Exercise: fairness audit of complaint classifier",
        },
        prompt: {
          ar: "قس دقة وأخطاء مصنف شكاوى عبر لهجات ومناطق، وحقق في أكبر فجوة: بيانات أم وسوم أم ميزة وكيلة أم عتبة، واقترح علاجًا سببيًا.",
          en: "Measure complaint classifier accuracy and errors across dialects and regions; investigate largest gap: data, labels, proxy feature, or threshold; propose causal remedy.",
        },
        requirements: {
          ar: [
            "جدول مقاييس فرعية بأحجام عينات.",
            "علاج مرتبط بسبب مشخص لا رقم فقط.",
          ],
          en: [
            "Subgroup metric table with sample sizes.",
            "Remedy tied to diagnosed cause, not number only.",
          ],
        },
        hint: {
          ar: "عينة فرعية صغيرة تباينها عالٍ؛ اذكر عدم يقين قياس.",
          en: "Small subgroup has high variance; state measurement uncertainty.",
        },
        solution: {
          language: "python",
          code: "# Deliverable: subgroup table with n, accuracy, FP/FN rates;\n# root-cause hypothesis tested (data volume? label quality?\n# proxy feature?); remedy + re-audit plan + model card update.",
          explanation: {
            ar: "عدالة تدقيق سببي لا تعديل عتبة أعمى.",
            en: "Fairness is causal audit, not blind threshold adjustment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار متانة تحويلات",
          en: "Exercise: transform robustness test",
        },
        prompt: {
          ar: "حوّل تحقق نموذجك بضجيج وتحويلات واقعية متدرجة وقس سقوط أداء، وحدد نقطة هشاشة وعلاج زيادة بيانات مطابق.",
          en: "Transform your model's validation with graduated realistic noise and transforms; measure performance drop; identify fragility point and matching augmentation remedy.",
        },
        requirements: {
          ar: [
            "منحنى أداء مقابل شدة تحويل.",
            "علاج يطابق تحويلًا فاشلًا تحديدًا.",
          ],
          en: [
            "Performance-versus-transform-severity curve.",
            "Remedy matching the specific failing transform.",
          ],
        },
        hint: {
          ar: "تحويلات إنتاج حقيقية لا تعذيب رياضي غير واقعي.",
          en: "Real production transforms, not unrealistic mathematical torture.",
        },
        solution: {
          language: "python",
          code: "# Expected: graceful degradation is healthy; cliff drop at small\n# transform signals fragility. Augment training with that transform\n# family and re-measure the same curve for improvement proof.",
          explanation: {
            ar: "متانة تقاس بمنحنى سقوط لا بنقطة نظيفة.",
            en: "Robustness is measured by degradation curve, not clean point.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تفسير محلي لقرار وعالمي لسلوك وكلاهما وصف لا سببية.",
      "متانة تختبر بتحويلات إنتاج وخصومة لا بيانات نظيفة فقط.",
      "دقة إجمالية تخفي فجوات مجموعات؛ مقاييس فرعية واجبة.",
      "عدالة مقاييس متعارضة أحيانًا واختيارها قرار قيمي موثق.",
      "بطاقة نموذج ومسؤول بشري ومسار اعتراض جزء نشر مسؤول.",
    ],
    takeawaysEn: [
      "Local explains a decision, global behavior; both description, not causality.",
      "Robustness tests with production transforms and adversarial attacks, not only clean data.",
      "Overall accuracy hides group gaps; subgroup metrics mandatory.",
      "Fairness metrics sometimes conflict; choosing is a documented values decision.",
      "Model card, human owner, and appeal path are responsible deployment parts.",
    ],
    glossary: [
      {
        term: "قابلية التفسير (Interpretability)",
        definition: {
          ar: "قدرة فهم أسباب قرار نموذج وسلوكه بدرجة مفيدة.",
          en: "Ability to understand model decision reasons and behavior usefully.",
        },
      },
      {
        term: "المتانة (Robustness)",
        definition: {
          ar: "صمود أداء أمام ضجيج وتحويلات وانحراف واقعي.",
          en: "Performance withstanding realistic noise, transforms, and drift.",
        },
      },
      {
        term: "المثال الخصومي (Adversarial Example)",
        definition: {
          ar: "تعديل صغير محسوب يخدع نموذجًا بثقة خاطئة.",
          en: "Small calculated modification fooling a model confidently wrong.",
        },
      },
      {
        term: "العدالة (Fairness)",
        definition: {
          ar: "أداء وقرارات منصفة عبر مجموعات بشرية بمقاييس سياقية.",
          en: "Equitable performance and decisions across human groups by contextual metrics.",
        },
      },
      {
        term: "بطاقة النموذج (Model Card)",
        definition: {
          ar: "وثيقة غرض وبيانات ومقاييس وحدود ومسؤولية نموذج.",
          en: "Document of model purpose, data, metrics, limits, and accountability.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Model audit checklist\n# local+global explanation | robustness transforms + adversarial\n# subgroup fairness metrics | privacy + consent + memorization\n# model card + human owner + appeal path + periodic re-audit\nprint('accuracy alone does not ship a decision about people')",
    quiz: [
      {
        questionAr: "تفسير SHAP لقرار قرض يعني بدقة؟",
        questionEn: "SHAP explanation of a loan decision precisely means?",
        optionsAr: [
          "سبب قانوني نهائي",
          "مساهمة ميزات في مخرج نموذج لا سببية واقع مؤكدة",
          "ضمان عدالة",
          "إلغاء اعتراض",
        ],
        optionsEn: [
          "Final legal cause",
          "Feature contributions to model output, not confirmed real causality",
          "Fairness guarantee",
          "Appeal cancellation",
        ],
        answer: 1,
        explanationAr: "وصف اعتماد نموذج وميزات وكيلة قد تضلل حرفيًا.",
        explanationEn:
          "Model-reliance description; proxy features may literally mislead.",
      },
      {
        questionAr: "دقة إجمالية 93% ولهجة عند 74% الحكم؟",
        questionEn: "Overall accuracy 93%, one dialect at 74%: verdict?",
        optionsAr: [
          "ممتاز بلا ملاحظة",
          "احذف لهجة من تقييم",
          "فجوة عدالة تستوجب تحقيقًا وعلاجًا سببيًا قبل إطلاق",
          "ارفع عتبة عشوائيًا",
        ],
        optionsEn: [
          "Excellent without note",
          "Delete dialect from evaluation",
          "Fairness gap requiring investigation and causal remedy before launch",
          "Raise threshold randomly",
        ],
        answer: 2,
        explanationAr: "متوسط جميل يخفي مجموعة مخدومة أسوأ بكثير.",
        explanationEn: "Pretty average hides a group served far worse.",
      },
      {
        questionAr: "مثال خصومي هو؟",
        questionEn: "Adversarial example is?",
        optionsAr: [
          "بيانات تدريب كبيرة",
          "خطأ وسم عشوائي",
          "نموذج بطيء",
          "تعديل صغير محسوب يقلب قرار نموذج بثقة",
        ],
        optionsEn: [
          "Large training data",
          "Random label error",
          "Slow model",
          "Small calculated modification flipping model decision confidently",
        ],
        answer: 3,
        explanationAr: "حدود قرار هشة تستغل بتدرج مدخلات.",
        explanationEn:
          "Fragile decision boundaries exploited via input gradient.",
      },
      {
        questionAr: "مقاييس عدالة متعارضة اختيارها؟",
        questionEn: "Conflicting fairness metrics choice is?",
        optionsAr: [
          "قرار قيمي وقانوني سياقي موثق لا رقم محايد",
          "أعلى دقة دائمًا",
          "عشوائي",
          "بلا توثيق",
        ],
        optionsEn: [
          "Documented contextual values and legal decision, not neutral number",
          "Always highest accuracy",
          "Random",
          "Undocumented",
        ],
        answer: 0,
        explanationAr: "تكافؤات رياضية قد يستحيل جمعها؛ السياق يقرر.",
        explanationEn:
          "Mathematical parities may be impossible jointly; context decides.",
      },
    ],
  },
  {
    slug: "deep-learning-project-workflow",
    titleAr:
      "منهجية مشروع تعلم عميق (Project Workflow): من مشكلة وبيانات إلى خط أساس وتحليل أخطاء",
    titleEn:
      "Deep learning project workflow: from problem and data to baseline and error analysis",
    summaryAr:
      "مشاريع ناجحة تبدأ مشكلة ومقياسًا وبيانات لا معمارية: تعريف نجاح، تدقيق بيانات، خط أساس بسيط، تدريب أول سريع، تحليل أخطاء يوجه تحسينًا، وتكرار منضبط. هذا درس تجميع الكورس قبل ختامي، مع محاكاة مشروع من فكرة إلى نموذج محسن بأخطائه.",
    summaryEn:
      "Successful projects start with problem, metric, and data—not architecture: define success, audit data, simple baseline, fast first training, error analysis guiding improvement, and disciplined iteration. This lesson assembles the course before the capstone, with a simulation of a project from idea to error-improved model.",
    duration: "65 دقيقة",
    source: "https://www.deeplearningbook.org/",
    prerequisitesAr: ["وحدتا أساسيات ومعماريات ودروس إنتاج سابقة."],
    prerequisitesEn: [
      "Foundations and architectures units plus prior production lessons.",
    ],
    objectivesAr: [
      "صياغة مشكلة ومقياس نجاح وكلفة خطأ قبل اختيار نموذج.",
      "تدقيق بيانات: توزيع ووسوم وتسريب وانحياز وقيم مفقودة.",
      "بناء خط أساس بسيط وتدريب أول سريع من طرف لطرف.",
      "تحليل أخطاء بتصنيف أنماط فشل وتوجيه تحسين بيانات أو نموذج.",
      "إدارة تكرار بتجارب موثقة وأولويات أثر لا حماس معمارية.",
    ],
    objectivesEn: [
      "Formulate problem, success metric, and error cost before choosing a model.",
      "Audit data: distribution, labels, leakage, bias, and missing values.",
      "Build a simple baseline and fast first end-to-end training.",
      "Analyze errors by failure-pattern classification guiding data or model improvement.",
      "Manage iteration with documented experiments and impact priorities, not architecture enthusiasm.",
    ],
    explanationAr: [
      "ابدأ مشكلة لا نموذجًا: من يقرر ماذا بخرج نموذج؟ ما كلفة خطأ إيجابي وسلبي؟ ما زمن وحجم وخصوصية مقبولة؟ مقياس نجاح يشتق من قرار وكلفة لا من عادة دقة. مشروع بلا صاحب قرار ومقياس عمل تمرين أكاديمي مهما عظمت معماريته.",
      "تدقيق بيانات قبل تدريب: توزيع فئات، جودة وسوم بعينة مراجعة بشرية، تكرارات وتسريب عبر تقسيم، قيم مفقودة وشاذة، تمثيل مجموعات، وانحراف زمني. أغلب مكاسب مشاريع حقيقية من إصلاح بيانات ووسوم لا من معمارية أحدث. بيانات صغيرة نظيفة تهزم ضخمة فاسدة الوسوم غالبًا.",
      "خط أساس بسيط ثم تدريب أول سريع من طرف لطرف بنموذج صغير وبيانات جزئية يكشف أعطال خط كامل مبكرًا: معالجة وتقسيم وخسارة ومقياس ونشر تجريبي. بعدها كبر تدريجيًا. مشروع يبني معمارية عملاقة قبل خط كامل يعمل يخاطر باكتشاف عطل أساسي بعد أسابيع.",
      "تحليل أخطاء محرك تحسين: عيّن أخطاء تحقق وصنفها أنماطًا — وسم خاطئ، حالة حدية، لهجة نادرة، صورة مظلمة، تسريب — واحسب نسبة كل نمط. أصلح أكبر نمط ببيانات أو معالجة أو معمارية موجهة، وأعد قياس. تحسين بلا تحليل أخطاء تخمين متنكر في تجارب عشوائية.",
    ],
    explanationEn: [
      "Start with problem, not model: who decides what with model output? What do false positive and negative cost? What latency, size, and privacy are acceptable? Success metric derives from decision and cost, not accuracy habit. A project without decision owner and business metric is an academic exercise however great its architecture.",
      "Audit data before training: class distribution, label quality by human-reviewed sample, duplicates and leakage across splits, missing and outlier values, group representation, and temporal drift. Most real project gains come from fixing data and labels, not newer architecture. Small clean data often beats huge label-corrupt data.",
      "Simple baseline then fast first end-to-end training with small model and partial data reveals full-pipeline faults early: preprocessing, splitting, loss, metric, and trial deployment. Then scale gradually. A project building giant architecture before a working full pipeline risks discovering a basic fault after weeks.",
      "Error analysis is the improvement engine: sample validation errors and classify patterns—wrong label, borderline case, rare dialect, dark image, leakage—and compute each pattern's share. Fix the largest pattern with targeted data, preprocessing, or architecture, and remeasure. Improvement without error analysis is guessing disguised as random experiments.",
    ],
    sections: [
      {
        title: {
          ar: "مشكلة ومقياس وكلفة خطأ أولًا",
          en: "Problem, metric, and error cost first",
        },
        paragraphs: {
          ar: [
            "كشف احتيال: إيجابي كاذب يزعج عميلًا شرعيًا وسلبي كاذب يخسر مالًا؛ عتبة قرار ومقياس يوزنان كلفتين لا دقة إجمالية. تصنيف طبي: سلبي كاذب قد يقتل فيعظم استدعاء. صياغة كلفة صريحة مع صاحب قرار قبل بيانات ونموذج توجه كل اختيار لاحق.",
            "قيود نشر جزء صياغة: زمن ميلي ثانية وحجم هاتف وخصوصية وعدم اتصال تحدد معمارية مقبولة قبل تدريب عملاق لا ينشر.",
          ],
          en: [
            "Fraud detection: false positive annoys a legitimate customer, false negative loses money; decision threshold and metric weigh both costs, not overall accuracy. Medical classification: false negative may kill, so recall is maximized. Explicit cost formulation with decision owner before data and model guides every later choice.",
            "Deployment constraints are part of formulation: millisecond latency, phone size, privacy, and offline determine acceptable architecture before training an undeployable giant.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Decision cost drives threshold and metric, not accuracy habit\nfor threshold, fp, fn in [(0.3, 200, 10), (0.5, 80, 40), (0.7, 20, 120)]:\n    cost = fp * 1 + fn * 50   # missed fraud costs 50x false alarm\n    print(threshold, 'total cost', cost)\n# lowest cost threshold wins for this business, not highest accuracy",
          explanation: {
            ar: "عتبة قرار تختار بكلفة خطأين لا بدقة مجردة.",
            en: "Decision threshold chosen by both error costs, not abstract accuracy.",
          },
          expectedOutput:
            "0.3 total cost 700\n0.5 total cost 2080\n0.7 total cost 6020",
        },
        table: {
          title: {
            ar: "قرار: أولوية تحسين بأي دليل؟",
            en: "Decision: improvement priority by which evidence?",
          },
          headers: {
            ar: ["دليل أخطاء", "التحسين", "لماذا"],
            en: ["Error evidence", "Improvement", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "وسوم خاطئة كثيرة في عينة أخطاء",
                "تنظيف وسوم وإعادة وسم",
                "نموذج يتعلم خطأ بشريًا",
              ],
              cellsEn: [
                "Many wrong labels in error sample",
                "Label cleaning and relabeling",
                "Model learns human error",
              ],
            },
            {
              cellsAr: [
                "فشل لهجة أو مجموعة نادرة",
                "بيانات ممثلة وزيادة موجهة",
                "تمثيل ناقص لا سعة نموذج",
              ],
              cellsEn: [
                "Rare dialect or group failure",
                "Representative data, targeted augmentation",
                "Representation gap, not model capacity",
              ],
            },
            {
              cellsAr: [
                "حالات حدية غامضة أصلًا",
                "عتبة ومراجعة بشرية",
                "سقف بشري للاتفاق نفسه",
              ],
              cellsEn: [
                "Inherently ambiguous borderline cases",
                "Threshold and human review",
                "Human agreement ceiling itself",
              ],
            },
            {
              cellsAr: [
                "نقص ملاءمة عام",
                "سعة وتدريب ومعدل أفضل",
                "نموذج أضعف من مهمة",
              ],
              cellsEn: [
                "General underfitting",
                "Capacity, training, better rate",
                "Model weaker than task",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مقياس نجاح يشتق من قرار وكلفة",
            en: "Note: success metric derives from decision and cost",
          },
          body: {
            ar: "دقة عادة قد تختار نموذجًا أسوأ عملًا من بديل أقل دقة.",
            en: "Habitual accuracy may choose a business-worse model than a less accurate alternative.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق بيانات وخط أساس سريع",
          en: "Data audit and fast baseline",
        },
        paragraphs: {
          ar: [
            "راجع عينة وسوم بعيون بشرية واحسب اتفاقًا؛ وسوم متناقضة تضع سقف أداء لا تتجاوزه معمارية. افحص تكرارات عبر تدريب واختبار وتسريب ميزات مستقبلية قبل أي رقم مبهر. خط أساس قاعدة أو نموذج كلاسيكي أو رأس مجمد يعطي أرضية صدق لكل تعقيد لاحق.",
            "تدريب أول صغير من طرف لطرف بنشر تجريبي يكشف معالجة ومقياسًا وعقد خدمة مبكرًا؛ كبر بعد سلامة خط كامل.",
          ],
          en: [
            "Review a label sample with human eyes and compute agreement; contradictory labels set a performance ceiling no architecture crosses. Check duplicates across train/test and future-feature leakage before any dazzling number. A rule baseline, classical model, or frozen head gives an honesty floor for all later complexity.",
            "Small first end-to-end training with trial deployment reveals preprocessing, metric, and service contract early; scale after full-pipeline soundness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from collections import Counter\nlabels = ['pos']*700 + ['neg']*250 + ['neu']*50\nprint('class distribution:', Counter(labels))\n# audit checklist: label sample review, duplicates across splits,\n# leakage features, missing values, group representation, time drift\nprint('audit before architecture: labels, leakage, representation')",
          explanation: {
            ar: "توزيع فئات وتدقيق وسوم وتسريب قبل أي معمارية.",
            en: "Class distribution and label/leakage audit before any architecture.",
          },
          expectedOutput:
            "class distribution: Counter({'pos': 700, 'neg': 250, 'neu': 50})\naudit before architecture: labels, leakage, representation",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط كامل صغير يعمل قبل نموذج كبير",
            en: "Tip: small full pipeline working before a large model",
          },
          body: {
            ar: "عطل معالجة أو مقياس يكتشف بدقائق لا بعد تدريب أسابيع.",
            en: "Preprocessing or metric fault discovered in minutes, not after weeks of training.",
          },
        },
      },
      {
        title: {
          ar: "تحليل أخطاء يوجه تكرارًا",
          en: "Error analysis guiding iteration",
        },
        paragraphs: {
          ar: [
            "عيّن 100 خطأ تحقق وصنف يدويًا أو شبه آليًا أنماطًا بنسب. نمط 40% وسوم خاطئة يعني تنظيف بيانات أعلى أثرًا من أي ضبط معمارية. نمط 30% إضاءة مظلمة يعني زيادة بيانات موجهة. تكرار منضبط: فرضية من أخطاء، تغيير واحد، قياس، توثيق، إعادة تحليل.",
            "احتفظ بمجموعة أخطاء ذهبية ثابتة تختبر كل إصدار حتى لا يصلح تحسين نمطًا ويفسد آخر صامتًا.",
          ],
          en: [
            "Sample 100 validation errors and classify patterns manually or semi-automatically with shares. A 40% wrong-label pattern means data cleaning outranks any architecture tuning. A 30% dark-lighting pattern means targeted augmentation. Disciplined iteration: hypothesis from errors, one change, measure, document, re-analyze.",
            "Keep a fixed golden error set testing every version so an improvement does not fix one pattern and silently break another.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from collections import Counter\nerrors = (['wrong_label']*40 + ['dark_image']*30 +\n          ['rare_dialect']*20 + ['ambiguous']*10)\nfor pattern, count in Counter(errors).most_common():\n    print(pattern, f'{count}%', '-> fix this first' if count == 40 else '')",
          explanation: {
            ar: "أكبر نمط خطأ أولوية تحسين لا أحدث معمارية.",
            en: "Largest error pattern is improvement priority, not newest architecture.",
          },
          expectedOutput: "wrong_label 40% -> fix this first\ndark_image 30%\nrare_dialect 20%\nambiguous 10%",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحسين بلا تحليل أخطاء تخمين متنكر",
            en: "Warning: improvement without error analysis is disguised guessing",
          },
          body: {
            ar: "تجارب عشوائية تحرق حوسبة؛ أنماط أخطاء توجه أثرًا.",
            en: "Random experiments burn compute; error patterns direct impact.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بدء بمعمارية قبل مشكلة ومقياس وكلفة",
          en: "Mistake: starting with architecture before problem, metric, and cost",
        },
        body: {
          ar: "نموذج مبهر بلا قرار يخدمه تمرين لا منتج.",
          en: "Dazzling model with no decision it serves is exercise, not product.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل جودة وسوم وتسريب لصالح حجم نموذج",
          en: "Mistake: ignoring label quality and leakage for model size",
        },
        body: {
          ar: "سقف وسوم وتقييم وهمي لا تعالجهما سعة.",
          en: "Label ceiling and illusory evaluation are not treated by capacity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكرار تجارب عشوائية بلا تحليل أخطاء",
          en: "Mistake: iterating random experiments without error analysis",
        },
        body: {
          ar: "حوسبة تحرق وتخمين يتنكر؛ أنماط أخطاء توجه.",
          en: "Compute burns and guessing disguises; error patterns direct.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صياغة مشروع كاملة قبل كود",
          en: "Exercise: complete project formulation before code",
        },
        prompt: {
          ar: "اختر مهمة واكتب صفحة صياغة: صاحب قرار وكلفة خطأين ومقياس وقيود نشر وبيانات وخط أساس وخطة تدقيق، بلا اختيار معمارية بعد.",
          en: "Choose a task and write a one-page formulation: decision owner, both error costs, metric, deployment constraints, data, baseline, and audit plan—without choosing architecture yet.",
        },
        requirements: {
          ar: [
            "مقياس مشتق من كلفة قرار.",
            "قيود نشر تحدد معمارية مقبولة لاحقًا.",
          ],
          en: [
            "Metric derived from decision cost.",
            "Deployment constraints determining later acceptable architecture.",
          ],
        },
        hint: {
          ar: "إن لم تستطع تسمية صاحب قرار فالمشكلة غير ناضجة.",
          en: "If you cannot name a decision owner, the problem is immature.",
        },
        solution: {
          language: "python",
          code: "# Formulation template: decision owner, action on output,\n# FP/FN costs, primary metric, latency/size/privacy constraints,\n# data source + label process, baseline, audit + error plan.\nprint('problem first, architecture last')",
          explanation: {
            ar: "صياغة جيدة تجعل اختيار نموذج شبه بديهي لاحقًا.",
            en: "Good formulation makes model choice almost obvious later.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحليل 100 خطأ",
          en: "Exercise: analyze 100 errors",
        },
        prompt: {
          ar: "عيّن أخطاء نموذج متاح وصنفها أنماطًا بنسب واقترح تحسينًا واحدًا لأكبر نمط بفرضية قياس واضحة.",
          en: "Sample an available model's errors, classify patterns with shares, and propose one improvement for the largest pattern with a clear measurement hypothesis.",
        },
        requirements: {
          ar: ["جدول أنماط ونسب وأمثلة.", "فرضية تحسين قابلة دحض بقياس."],
          en: [
            "Pattern table with shares and examples.",
            "Falsifiable improvement hypothesis by measurement.",
          ],
        },
        hint: {
          ar: "وسم خاطئ نمط مشروع لا عذر إخفاء فشل نموذج.",
          en: "Wrong label is a legitimate pattern, not an excuse hiding model failure.",
        },
        solution: {
          language: "python",
          code: "# Deliverable: error pattern table, largest-pattern hypothesis,\n# one targeted change, re-measure on same validation + golden\n# error set. Document whether hypothesis survived measurement.",
          explanation: {
            ar: "فرضية من أخطاء وتغيير واحد وقياس: تكرار منضبط.",
            en: "Hypothesis from errors, one change, measurement: disciplined iteration.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشكلة ومقياس وكلفة خطأ قبل معمارية دائمًا.",
      "تدقيق بيانات ووسوم وتسريب أعلى مكاسب مشاريع حقيقية.",
      "خط أساس بسيط وتدريب أول كامل سريع يكشفان أعطال خط مبكرًا.",
      "تحليل أخطاء بأنماط ونسب يوجه تحسينًا لا تخمينًا.",
      "تكرار منضبط: فرضية وتغيير واحد وقياس وتوثيق.",
    ],
    takeawaysEn: [
      "Problem, metric, and error cost before architecture, always.",
      "Data, label, and leakage audit is real projects' highest gain.",
      "Simple baseline and fast full first training reveal pipeline faults early.",
      "Error analysis by patterns and shares directs improvement, not guessing.",
      "Disciplined iteration: hypothesis, one change, measurement, documentation.",
    ],
    glossary: [
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "حل بسيط يقارن به أي تعقيد لاحق بصدق.",
          en: "Simple solution any later complexity honestly compares against.",
        },
      },
      {
        term: "تدقيق البيانات (Data Audit)",
        definition: {
          ar: "فحص توزيع ووسوم وتسريب وتمثيل قبل تدريب.",
          en: "Inspecting distribution, labels, leakage, and representation before training.",
        },
      },
      {
        term: "تحليل الأخطاء (Error Analysis)",
        definition: {
          ar: "تصنيف أخطاء أنماطًا بنسب لتوجيه تحسين موجه.",
          en: "Classifying errors into patterns with shares to direct targeted improvement.",
        },
      },
      {
        term: "كلفة الخطأ (Error Cost)",
        definition: {
          ar: "ثمن عملي لإيجابي كاذب وسلبي كاذب يحدد عتبة ومقياسًا.",
          en: "Practical price of false positive and negative determining threshold and metric.",
        },
      },
      {
        term: "مجموعة أخطاء ذهبية (Golden Error Set)",
        definition: {
          ar: "أخطاء ثابتة تختبر كل إصدار ضد رجوع أنماط.",
          en: "Fixed errors testing every version against pattern regression.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Project workflow in one view\n# problem+metric+cost -> data audit -> baseline -> fast end-to-end\n# error analysis -> targeted fix -> measure -> document -> iterate\n# deployment constraints shape architecture from day one\nprint('architecture last, evidence first')",
    quiz: [
      {
        questionAr: "أول خطوة مشروع تعلم عميق ناجح؟",
        questionEn: "First step of a successful deep learning project?",
        optionsAr: [
          "اختيار أكبر معمارية",
          "شراء GPU",
          "صياغة مشكلة ومقياس وكلفة خطأ وصاحب قرار",
          "ضبط فرط معلمات",
        ],
        optionsEn: [
          "Choose largest architecture",
          "Buy GPU",
          "Formulate problem, metric, error cost, and decision owner",
          "Tune hyperparameters",
        ],
        answer: 2,
        explanationAr: "قرار يخدمه نموذج يحدد كل اختيار لاحق.",
        explanationEn:
          "Decision the model serves determines every later choice.",
      },
      {
        questionAr: "أكبر مكاسب مشاريع حقيقية غالبًا من؟",
        questionEn: "Real projects' largest gains usually from?",
        optionsAr: [
          "معمارية أحدث دائمًا",
          "حجم نموذج فقط",
          "معدل أكبر",
          "إصلاح بيانات ووسوم وتسريب",
        ],
        optionsEn: [
          "Always newer architecture",
          "Model size only",
          "Larger rate",
          "Fixing data, labels, and leakage",
        ],
        answer: 3,
        explanationAr: "بيانات نظيفة ممثلة تهزم سعة على فاسدة.",
        explanationEn:
          "Clean representative data beats capacity on corrupt data.",
      },
      {
        questionAr: "تحليل أخطاء 40% وسوم خاطئة يعني أولوية؟",
        questionEn: "Error analysis showing 40% wrong labels means priority?",
        optionsAr: [
          "تنظيف وسوم قبل ضبط معمارية",
          "نموذج أكبر فورًا",
          "حذف تحقق",
          "معدل أكبر",
        ],
        optionsEn: [
          "Label cleaning before architecture tuning",
          "Bigger model immediately",
          "Delete validation",
          "Larger rate",
        ],
        answer: 0,
        explanationAr: "نموذج يتعلم خطأ بشريًا بسقف أداء وهمي.",
        explanationEn:
          "Model learns human error with illusory performance ceiling.",
      },
      {
        questionAr: "خط أساس بسيط يفيد لأنه؟",
        questionEn: "Simple baseline helps because it?",
        optionsAr: [
          "يلغي بيانات",
          "أرضية صدق يقارن بها تعقيد لاحق",
          "يضمن نشرًا",
          "يخفي أخطاء",
        ],
        optionsEn: [
          "Eliminates data",
          "Honesty floor later complexity compares against",
          "Guarantees deployment",
          "Hides errors",
        ],
        answer: 1,
        explanationAr: "تعقيد لا يهزم بسيطًا بوضوح لا يستحق كلفته.",
        explanationEn:
          "Complexity not clearly beating simple does not deserve its cost.",
      },
    ],
  },
  {
    slug: "deep-learning-capstone-project",
    titleAr:
      "المشروع الختامي (Capstone): نموذج عميق كامل من بيانات إلى نشر مراقب بروبرك 100",
    titleEn:
      "Capstone: a complete deep model from data to monitored deployment with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: اختر مهمة حقيقية وابنِ خطًا كاملًا — صياغة مشكلة وتدقيق بيانات وخط أساس ومعمارية مناسبة وتدريب منظم وتقييم وتحليل أخطاء وضغط ونشر ومراقبة وعدالة وتوثيق — بروبرك 100 نقطة وشهادة إتمام وخطة تعلم تالية نحو رؤية ولغة وMLOps.",
    summaryEn:
      "A capstone assembling the whole course: choose a real task and build a complete pipeline—problem formulation, data audit, baseline, suitable architecture, regularized training, evaluation and error analysis, compression, deployment, monitoring, fairness, and documentation—with a 100-point rubric, completion certificate, and next learning plan toward vision, language, and MLOps.",
    duration: "مشروع ممتد",
    source: "https://pytorch.org/",
    prerequisitesAr: [
      "الكورس كله: أساسيات ومعماريات وإنتاج وعدالة ومنهجية مشروع.",
    ],
    prerequisitesEn: [
      "The whole course: foundations, architectures, production, fairness, and project methodology.",
    ],
    objectivesAr: [
      "صياغة مشكلة ومقياس وكلفة وقيود نشر لمهمة حقيقية مختارة.",
      "بناء خط بيانات وتدريب وتقييم بلا تسريب وبخط أساس صادق.",
      "اختيار معمارية وتدريب منظم وضبط فرط معلمات بميزانية موثقة.",
      "تحليل أخطاء وعدالة فرعية ومتانة تحويلات قبل نشر.",
      "نشر نموذج مضغوط مراقب بتوثيق وبطاقة نموذج وروبرك 100.",
    ],
    objectivesEn: [
      "Formulate problem, metric, cost, and deployment constraints for a chosen real task.",
      "Build data, training, and evaluation pipeline without leakage and with honest baseline.",
      "Choose architecture with regularized training and documented hyperparameter budget.",
      "Analyze errors, subgroup fairness, and transform robustness before deployment.",
      "Deploy a compressed monitored model with documentation, model card, and 100-point rubric.",
    ],
    explanationAr: [
      "اختر مهمة ببيانات متاحة قانونيًا وقرار واضح: تصنيف صور منتجات أو عيوب، مشاعر عربية لهجية، تنبؤ سلسلة زمنية، كشف شذوذ حساسات، أو توليد مقيد مسؤول. حجم مهمة يكفي إثبات خط كامل لا استعراض معمارية؛ مشروع منجز منشور خير من عملاق نصف مدرب. وثّق صياغة ومقياس وكلفة وقيود قبل كود نموذج.",
      "روبرك 100 نقطة: صياغة مشكلة ومقياس وكلفة 10، بيانات وتدقيق وتقسيم بلا تسريب 20، خط أساس ومعمارية وتدريب منظم وضبط 25، تقييم وتحليل أخطاء وعدالة ومتانة 20، ضغط ونشر ومراقبة وتراجع 15، توثيق وبطاقة نموذج وقابلية إعادة إنتاج 10. كل بند بدليل مقيس لا ادعاء سردي.",
      "معمارية بحسب بيانات: CNN أو نقل تعلم رؤية لصور، محول أو GRU لنص وتسلسل، MLP منظم لجدولي، مرمز لكشف شذوذ. تدريب بحلقة احترافية وبذور وتتبع تجارب وإيقاف مبكر وأفضل نقطة حفظ. ضبط فرط معلمات بميزانية معلنة وبحث عشوائي أو بايزي وإعادة قمم ببذور.",
      "نشر ومسؤولية خاتمة لا زينة: تصدير متحقق تطابق أو نموذج جهاز مضغوط، عقد مدخلات صارم ومعالجة مطابقة، مراقبة انحراف وزمن وأخطاء، عدالة فرعية وبطاقة نموذج ومسؤول ومسار اعتراض إن مس قرار بشرًا. عرض نهائي يروي قرارًا وبيانات وأخطاء ومقايضات بصدق؛ شهادة إتمام وخطة تالية نحو تخصص رؤية أو لغة أو MLOps.",
    ],
    explanationEn: [
      "Choose a task with legally available data and clear decision: product or defect image classification, dialectal Arabic sentiment, time-series forecasting, sensor anomaly detection, or responsible constrained generation. Task size should prove a complete pipeline, not architecture showmanship; a finished deployed project beats a half-trained giant. Document formulation, metric, cost, and constraints before model code.",
      "100-point rubric: problem formulation, metric, and cost 10; data, audit, and leakage-free splitting 20; baseline, architecture, regularized training, and tuning 25; evaluation, error analysis, fairness, and robustness 20; compression, deployment, monitoring, and rollback 15; documentation, model card, and reproducibility 10. Every item with measured evidence, not narrative claim.",
      "Architecture by data: CNN or vision transfer for images, transformer or GRU for text and sequences, regularized MLP for tabular, autoencoder for anomaly detection. Training with professional loop, seeds, experiment tracking, early stopping, and best checkpoint. Hyperparameter tuning with declared budget, random or Bayesian search, and peak reruns across seeds.",
      "Deployment and responsibility are the finale, not decoration: parity-verified export or compressed on-device model, strict input contract and matching preprocessing, drift/latency/error monitoring, subgroup fairness, model card, owner, and appeal path if a decision touches people. Final presentation narrates decision, data, errors, and tradeoffs honestly; completion certificate and next plan toward vision, language, or MLOps specialization.",
    ],
    sections: [
      {
        title: {
          ar: "خطة مشروع بمراحل وبوابات قبول",
          en: "Project plan with stages and acceptance gates",
        },
        paragraphs: {
          ar: [
            "مراحل ببوابات: صياغة مقبولة بمقياس وكلفة، بيانات مدققة وتقسيم مقفل، خط أساس وخط كامل يعمل، نموذج رئيسي يتفوق أساسًا بتحقق، تحليل أخطاء وعدالة، نشر مراقب. لا تنتقل مرحلة بلا دليل بوابتها؛ قفز لمعمارية قبل بيانات مقفلة يبني على رمل.",
            "جدول زمني واقعي بميزانية حوسبة وتجارب معلنة؛ مشروع ممتد يدار كمنتج صغير لا ماراثون ليلة أخيرة.",
          ],
          en: [
            "Stages with gates: accepted formulation with metric and cost, audited data and locked split, baseline and working full pipeline, main model beating baseline on validation, error and fairness analysis, monitored deployment. Do not advance a stage without its gate evidence; jumping to architecture before locked data builds on sand.",
            "Realistic schedule with declared compute and trial budget; an extended project is managed as a small product, not a last-night marathon.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "rubric = {\n 'problem_metric_cost': 10,\n 'data_audit_split': 20,\n 'baseline_architecture_training': 25,\n 'evaluation_errors_fairness': 20,\n 'compression_deployment_monitoring': 15,\n 'documentation_reproducibility': 10,\n}\nprint('rubric total:', sum(rubric.values()))\nfor k, v in rubric.items(): print(k, v)",
          explanation: {
            ar: "روبرك مئة نقطة بأدلة مقيسة لكل بند.",
            en: "Hundred-point rubric with measured evidence per item.",
          },
          expectedOutput: "rubric total: 100\nproblem_metric_cost 10\ndata_audit_split 20\nbaseline_architecture_training 25\nevaluation_errors_fairness 20\ncompression_deployment_monitoring 15\ndocumentation_reproducibility 10",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة",
            en: "Capstone rubric, 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل قبول"],
            en: ["Item", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "صياغة مشكلة ومقياس وكلفة وقيود",
                "10",
                "صفحة صياغة صاحب قرار",
              ],
              cellsEn: [
                "Problem, metric, cost, constraints",
                "10",
                "Decision-owner formulation page",
              ],
            },
            {
              cellsAr: [
                "بيانات وتدقيق وتقسيم بلا تسريب",
                "20",
                "تقرير تدقيق واختبار مقفل",
              ],
              cellsEn: [
                "Data, audit, leakage-free split",
                "20",
                "Audit report and locked test",
              ],
            },
            {
              cellsAr: [
                "خط أساس ومعمارية وتدريب وضبط",
                "25",
                "تتبع تجارب وأفضل نقطة حفظ",
              ],
              cellsEn: [
                "Baseline, architecture, training, tuning",
                "25",
                "Experiment tracking and best checkpoint",
              ],
            },
            {
              cellsAr: [
                "تقييم وأخطاء وعدالة ومتانة",
                "20",
                "أنماط أخطاء ومقاييس فرعية",
              ],
              cellsEn: [
                "Evaluation, errors, fairness, robustness",
                "20",
                "Error patterns and subgroup metrics",
              ],
            },
            {
              cellsAr: [
                "ضغط ونشر ومراقبة وتراجع",
                "15",
                "خدمة مراقبة بإصدار وتراجع",
              ],
              cellsEn: [
                "Compression, deployment, monitoring, rollback",
                "15",
                "Monitored service with version and rollback",
              ],
            },
            {
              cellsAr: [
                "توثيق وبطاقة نموذج وإعادة إنتاج",
                "10",
                "بذور وإعدادات وبطاقة كاملة",
              ],
              cellsEn: [
                "Documentation, model card, reproducibility",
                "10",
                "Seeds, configs, complete card",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة مرحلة بدليل لا بانطباع تقدم",
            en: "Note: stage gate by evidence, not progress impression",
          },
          body: {
            ar: "بيانات مقفلة وخط أساس مقيس قبل معمارية رئيسية دائمًا.",
            en: "Locked data and measured baseline before main architecture, always.",
          },
        },
      },
      {
        title: {
          ar: "تدريب وتقييم وتحليل أخطاء بصدق",
          en: "Training, evaluation, and honest error analysis",
        },
        paragraphs: {
          ar: [
            "درّب ببذور وتتبع وإيقاف مبكر، وقارن بخط أساس على تحقق، واقفل اختبارًا لحكم أخير مرة واحدة. حلل مئة خطأ أنماطًا وعدالة فرعية ومتانة تحويلات؛ أصلح أكبر نمط مرة على الأقل وأعد قياس. مشروع بلا تحليل أخطاء عرض معمارية لا هندسة.",
            "أبلغ نتيجة اختبار كما هي حتى خيبت؛ إخفاء مقياس أو اختيار بذرة محظوظة خيانة روبرك ومهنة.",
          ],
          en: [
            "Train with seeds, tracking, and early stopping; compare against baseline on validation; lock test for one final judgment. Analyze a hundred errors by patterns, subgroup fairness, and transform robustness; fix the largest pattern at least once and remeasure. A project without error analysis is architecture display, not engineering.",
            "Report test result as it is even if disappointing; hiding a metric or choosing a lucky seed betrays rubric and profession.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Capstone evidence checklist\nchecklist = [\n 'locked test touched once', 'baseline beaten on validation',\n '100 errors classified by pattern', 'subgroup fairness table',\n 'robustness transform curve', 'seeds + configs tracked',\n 'best checkpoint by validation, not last',\n]\nfor item in checklist: print('[ ]', item)",
          explanation: {
            ar: "أدلة تقييم صادقة قبل ادعاء نجاح مشروع.",
            en: "Honest evaluation evidence before claiming project success.",
          },
          expectedOutput: "[ ] locked test touched once\n[ ] baseline beaten on validation\n[ ] 100 errors classified by pattern\n[ ] subgroup fairness table\n[ ] robustness transform curve\n[ ] seeds + configs tracked\n[ ] best checkpoint by validation, not last",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختيار بذرة محظوظة أو إخفاء مقياس خيانة تقييم",
            en: "Warning: choosing a lucky seed or hiding a metric betrays evaluation",
          },
          body: {
            ar: "أعد قممًا ببذور وأبلغ اختبارًا مقفلًا كما هو.",
            en: "Rerun peaks across seeds and report locked test as it is.",
          },
        },
      },
      {
        title: {
          ar: "نشر مراقب وعرض نهائي وخطة تالية",
          en: "Monitored deployment, final presentation, and next plan",
        },
        paragraphs: {
          ar: [
            "انشر بتصدير متحقق أو جهاز مضغوط، عقد صارم ومعالجة مطابقة ومراقبة انحراف وزمن وأخطاء وإصدار وتراجع. عرض نهائي: مشكلة وقرار وبيانات وخط أساس ونموذج وأخطاء وعدالة ومقايضات نشر وحدود صريحة. أسئلة جمهور تجاب بأدلة مقيسة لا بحماس.",
            "خطة تالية بحسب شغف ودليل مشروع: رؤية متقدمة كشف وتجزئة، لغة نماذج توليدية وضبط، MLOps خطوط ومراقبة، أو بحث تمثيلات. شهادة إتمام بداية تخصص لا نهاية تعلم.",
          ],
          en: [
            "Deploy with verified export or compressed device model, strict contract, matching preprocessing, drift/latency/error monitoring, versioning, and rollback. Final presentation: problem, decision, data, baseline, model, errors, fairness, deployment tradeoffs, and explicit limits. Audience questions answered with measured evidence, not enthusiasm.",
            "Next plan by passion and project evidence: advanced vision detection and segmentation, language generative models and tuning, MLOps pipelines and monitoring, or representation research. Completion certificate is specialization's start, not learning's end.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Final delivery package\npackage = [\n 'problem formulation + metric + cost',\n 'data audit + locked split + baseline',\n 'training code + seeds + experiment log',\n 'evaluation + error patterns + fairness table',\n 'exported model + parity tests + serving contract',\n 'monitoring dashboard + rollback plan + model card',\n]\nfor item in package: print('-', item)",
          explanation: {
            ar: "حزمة تسليم كاملة من صياغة إلى مراقبة وتراجع.",
            en: "Complete delivery package from formulation to monitoring and rollback.",
          },
          expectedOutput: "- problem formulation + metric + cost\n- data audit + locked split + baseline\n- training code + seeds + experiment log\n- evaluation + error patterns + fairness table\n- exported model + parity tests + serving contract\n- monitoring dashboard + rollback plan + model card",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرض حدود نموذجك بصدق كقوته",
            en: "Tip: present your model's limits as honestly as its strength",
          },
          body: {
            ar: "حدود صريحة تبني ثقة مهنية أكثر من ادعاء كمال.",
            en: "Explicit limits build more professional trust than perfection claims.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع عملاق نصف منجز بلا نشر",
          en: "Mistake: giant half-finished project without deployment",
        },
        body: {
          ar: "خط كامل منجز منشور يثبت هندسة أكثر من معمارية استعراضية.",
          en: "A finished deployed full pipeline proves more engineering than showpiece architecture.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار يلمس مرارًا لاختيار نموذج",
          en: "Mistake: test touched repeatedly to choose model",
        },
        body: {
          ar: "يصبح تدريبًا مقنعًا؛ تحقق للاختيار واختبار مقفل أخير.",
          en: "It becomes disguised training; validation for selection, locked test final.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض دقة بلا أخطاء وعدالة وحدود",
          en: "Mistake: presenting accuracy without errors, fairness, and limits",
        },
        body: {
          ar: "روبرك يطلب أدلة كاملة وصدق حدود لا رقمًا واحدًا.",
          en: "Rubric demands complete evidence and honest limits, not one number.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مقترح مشروع بصفحة واحدة",
          en: "Exercise: one-page project proposal",
        },
        prompt: {
          ar: "اكتب مقترح ختامي: مهمة وصاحب قرار ومقياس وكلفة وبيانات وخط أساس ومعمارية مرشحة وقيود نشر ومخاطر عدالة وجدول مراحل ببوابات.",
          en: "Write a capstone proposal: task, decision owner, metric, cost, data, baseline, candidate architecture, deployment constraints, fairness risks, and staged schedule with gates.",
        },
        requirements: {
          ar: [
            "روبرك 100 موزع على خطة بأدلة.",
            "مخاطر بيانات وتسريب وعدالة صريحة.",
          ],
          en: [
            "100-point rubric mapped to plan with evidence.",
            "Explicit data, leakage, and fairness risks.",
          ],
        },
        hint: {
          ar: "مهمة منجزة كاملة خير من عملاقة نصف مدربة.",
          en: "A complete finished task beats a half-trained giant.",
        },
        solution: {
          language: "python",
          code: "# Proposal skeleton: problem/owner/metric/cost, data+audit,\n# baseline, architecture by data type, training+tuning budget,\n# error/fairness plan, deployment+monitoring, rubric mapping.\nprint('proposal ready for stage-gate execution')",
          explanation: {
            ar: "مقترح ببوابات يحول مشروعًا ممتدًا لمنتج صغير مدار.",
            en: "A gated proposal turns an extended project into a managed small product.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة عرض وروبرك ذاتي",
          en: "Exercise: presentation rehearsal and self-rubric",
        },
        prompt: {
          ar: "قيّم مشروعك ذاتيًا بروبرك 100 بدليل لكل بند، وحدد أضعف بندين وخطة إصلاح قبل عرض نهائي.",
          en: "Self-score your project with the 100-point rubric with evidence per item; identify weakest two items and a fix plan before final presentation.",
        },
        requirements: {
          ar: ["نقاط مبررة بدليل لا انطباع.", "إصلاح أضعف بندين بجدول واقعي."],
          en: [
            "Points justified by evidence, not impression.",
            "Fix weakest two items on a realistic schedule.",
          ],
        },
        hint: {
          ar: "صدق روبرك ذاتي يرفع عرضًا نهائيًا أكثر من تضخيم نقاط.",
          en: "Honest self-rubric raises final presentation more than inflated points.",
        },
        solution: {
          language: "python",
          code: "rubric = {'problem':10,'data':20,'training':25,'evaluation':20,\n          'deployment':15,'docs':10}\nprint('self-score honestly, fix weakest evidence first')\nprint('total possible', sum(rubric.values()))",
          explanation: {
            ar: "أضعف دليل أولوية إصلاح قبل عرض نهائي.",
            en: "Weakest evidence is fix priority before final presentation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ختامي خط كامل: مشكلة وبيانات وأساس ونموذج وأخطاء ونشر مراقب.",
      "روبرك 100 بأدلة مقيسة: بيانات 20 وتدريب 25 وتقييم 20 ونشر 15.",
      "اختبار مقفل أخير وتحليل أخطاء وعدالة فرعية صدق تقييم.",
      "نشر متحقق مراقب بتراجع وبطاقة نموذج خاتمة منتج.",
      "شهادة بداية تخصص رؤية أو لغة أو MLOps لا نهاية تعلم.",
    ],
    takeawaysEn: [
      "Capstone is a full pipeline: problem, data, baseline, model, errors, monitored deployment.",
      "100-point rubric with measured evidence: data 20, training 25, evaluation 20, deployment 15.",
      "Locked final test, error analysis, and subgroup fairness are evaluation honesty.",
      "Verified monitored deployment with rollback and model card is product finale.",
      "Certificate is specialization start in vision, language, or MLOps, not learning's end.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "مشروع جامع يثبت خطًا كاملًا من مشكلة إلى نشر مراقب.",
          en: "Comprehensive project proving a full pipeline from problem to monitored deployment.",
        },
      },
      {
        term: "الروبرك (Rubric)",
        definition: {
          ar: "معايير تقييم موزعة نقاطًا بأدلة قبول لكل بند.",
          en: "Evaluation criteria distributed in points with acceptance evidence per item.",
        },
      },
      {
        term: "بوابة مرحلة (Stage Gate)",
        definition: {
          ar: "دليل قبول يجب تحقيقه قبل انتقال مرحلة مشروع تالية.",
          en: "Acceptance evidence required before advancing to next project stage.",
        },
      },
      {
        term: "بطاقة النموذج (Model Card)",
        definition: {
          ar: "توثيق غرض وبيانات ومقاييس وحدود ومسؤولية نموذج منشور.",
          en: "Documentation of deployed model's purpose, data, metrics, limits, and accountability.",
        },
      },
      {
        term: "حزمة تسليم (Delivery Package)",
        definition: {
          ar: "كود وبيانات ونموذج وتقارير ومراقبة قابلة إعادة إنتاج ونشر.",
          en: "Code, data, model, reports, and monitoring reproducible and deployable.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Capstone rubric: 100 points of measured evidence\nrubric = {'problem':10, 'data':20, 'training':25,\n          'evaluation':20, 'deployment':15, 'docs':10}\nassert sum(rubric.values()) == 100\nprint('build the full pipeline, prove every rubric item')",
    quiz: [
      {
        questionAr: "مشروع ختامي أقوى مهنيًا هو؟",
        questionEn: "Professionally strongest capstone is?",
        optionsAr: [
          "أكبر معمارية نصف مدربة",
          "دقة بلا بيانات موثقة",
          "عرض بلا حدود",
          "خط كامل منجز منشور مراقب بأدلة روبرك",
        ],
        optionsEn: [
          "Largest half-trained architecture",
          "Accuracy without documented data",
          "Presentation without limits",
          "Complete finished deployed monitored pipeline with rubric evidence",
        ],
        answer: 3,
        explanationAr: "إنجاز خط كامل يثبت هندسة أكثر من استعراض حجم.",
        explanationEn:
          "Completing a full pipeline proves more engineering than size showmanship.",
      },
      {
        questionAr: "اختبار مقفل يلمس متى؟",
        questionEn: "Locked test is touched when?",
        optionsAr: [
          "مرة أخيرة لحكم نهائي بعد كل اختيار",
          "كل تجربة ضبط",
          "قبل تدريب",
          "لاختيار بذرة",
        ],
        optionsEn: [
          "Once finally for final judgment after all selection",
          "Every tuning trial",
          "Before training",
          "To choose seed",
        ],
        answer: 0,
        explanationAr: "اختيار على تحقق وحكم أخير على مقفل.",
        explanationEn:
          "Selection on validation, final judgment on locked test.",
      },
      {
        questionAr: "أكبر بندي روبرك ختامي نقاطًا؟",
        questionEn: "Capstone rubric's two largest items?",
        optionsAr: [
          "توثيق 10 وصياغة 10",
          "تدريب ومعمارية 25 وبيانات أو تقييم 20",
          "نشر 15 فقط",
          "لا بنود",
        ],
        optionsEn: [
          "Documentation 10 and formulation 10",
          "Training/architecture 25 and data or evaluation 20",
          "Deployment 15 only",
          "No items",
        ],
        answer: 1,
        explanationAr: "بيانات وتدريب وتقييم قلب مشروع بأدلة مقيسة.",
        explanationEn:
          "Data, training, and evaluation are project core with measured evidence.",
      },
      {
        questionAr: "عرض نهائي صادق يشمل؟",
        questionEn: "Honest final presentation includes?",
        optionsAr: [
          "دقة فقط",
          "ادعاء كمال",
          "أخطاء وعدالة وحدود ومقايضات بأدلة مقيسة",
          "إخفاء مقياس خائب",
        ],
        optionsEn: [
          "Accuracy only",
          "Perfection claim",
          "Errors, fairness, limits, and tradeoffs with measured evidence",
          "Hiding disappointing metric",
        ],
        answer: 2,
        explanationAr: "حدود صريحة تبني ثقة مهنية أكثر من كمال مدعى.",
        explanationEn:
          "Explicit limits build more professional trust than claimed perfection.",
      },
    ],
  },
];
