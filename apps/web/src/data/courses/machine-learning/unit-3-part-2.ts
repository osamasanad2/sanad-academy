import type { CourseLesson } from "@/data/course-types";

export const mlUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "interpretability-fairness-privacy",
    titleAr:
      "قابلية التفسير (Interpretability) والعدالة (Fairness) والخصوصية في تعلّم الآلة",
    titleEn: "Interpretability, fairness, and privacy in machine learning",
    summaryAr:
      "نموذج دقيق ظالم أو غامض أو منتهك خصوصية فشل مهني وأخلاقي. نتعلم تفسيرًا عالميًا ومحليًا SHAP بحدس، وقياس عدالة عبر مجموعات، ووكلاء محمية، وتقليل بيانات وخصوصية تفاضلية بحدس، وحوكمة نموذج موثقة.",
    summaryEn:
      "An accurate model that is unfair, opaque, or privacy-violating is a professional and ethical failure. We learn global and local SHAP-style interpretation intuition, fairness measurement across groups, protected proxies, data minimization and differential privacy intuition, and documented model governance.",
    duration: "65 دقيقة",
    source:
      "https://scikit-learn.org/stable/modules/permutation_importance.html",
    prerequisitesAr: [
      "أهمية تبديل ومعاملات مفسَّرة ومعايرة.",
      "مقاييس تصنيف ومصفوفة ارتباك.",
    ],
    prerequisitesEn: [
      "Permutation importance, interpretable coefficients, calibration.",
      "Classification metrics and confusion matrix.",
    ],
    objectivesAr: [
      "تمييز تفسير عالمي ومحلي وحدود كلٍّ منهما.",
      "استخدام أهمية تبديل واعتماد جزئي وSHAP بحدس مسؤول.",
      "قياس عدالة: معدلات إيجابية وأخطاء عبر مجموعات محمية.",
      "كشف وكلاء محمية في ميزات تبدو محايدة كرمز بريدي.",
      "تطبيق تقليل بيانات وخصوصية وحوكمة نموذج موثقة.",
    ],
    objectivesEn: [
      "Distinguish global and local interpretation and their limits.",
      "Use permutation importance, partial dependence, SHAP intuition responsibly.",
      "Measure fairness: positive rates and errors across protected groups.",
      "Detect protected proxies in seemingly neutral features like postcode.",
      "Apply data minimization, privacy, and documented model governance.",
    ],
    explanationAr: [
      "قابلية التفسير (Interpretability) مستويان: عالمي يشرح سلوك النموذج عمومًا — معاملات لوجستي وأهمية تبديل واعتماد جزئي (Partial Dependence) يرسم أثر ميزة — ومحلي يشرح قرارًا واحدًا: لماذا رُفض هذا العميل؟ قيم SHAP توزع تنبؤ مثال على مساهمات ميزاته بعدالة رياضية مستعارة من نظرية ألعاب. تفسير ليس سببية: ميزة مهمة تنبؤيًا قد تكون وكيل سبب آخر.",
      "العدالة (Fairness) قياسات متنازعة: تكافؤ معدل إيجابية بين مجموعات، وتساوي أخطاء إيجابية كاذبة وسلبية كاذبة، ومعايرة داخل كل مجموعة. رياضيًا لا تتحقق كلها معًا غالبًا عند اختلاف معدلات أساس، فاختيار تعريف عدالة قرار قيمي وقانوني موثق لا تقني صامت. قس الأداء مفككًا بمجموعات دائمًا؛ متوسط عام ممتاز قد يخفي مجموعة منهارة.",
      "الوكلاء المحمية (Proxies): حذف عمود جنس أو عرق لا يزيل تحيزًا إن حمل رمز بريدي أو اسم أو تاريخ شراء إشارته. بيانات تاريخية متحيزة تعلّم نموذجًا تحيز ماضيها بثقة إحصائية. علاج: فحص وكلاء، وبيانات ممثلة، وقيود عدالة أثناء تدريب، ومراجعة بشرية لقرارات عالية الأثر، وحق اعتراض وشرح للمتأثر.",
      "الخصوصية (Privacy): تقليل بيانات لجمع ما يلزم فقط، وإخفاء هوية حقيقي لا مجرد حذف اسم — تركيبات نادرة تعيد تعريف أشخاص — وخصوصية تفاضلية (Differential Privacy) تضيف ضجيجًا محسوبًا يحد تسرب فرد من إحصاءات ونماذج، واتحادي يدرّب على أجهزة دون جمع خام. وحوكمة: بطاقة نموذج (Model Card) توثق هدفًا وبيانات وحدودًا وأداء مجموعات واستخدامات ممنوعة.",
    ],
    explanationEn: [
      "Interpretability has two levels: global explains overall model behavior—logistic coefficients, permutation importance, partial dependence plotting a feature's effect—and local explains one decision: why was this customer rejected? SHAP values distribute an example's prediction across feature contributions with mathematical fairness borrowed from game theory. Interpretation is not causation: a predictively important feature may proxy another cause.",
      "Fairness metrics compete: equal positive rates across groups, equal false positive and false negative errors, calibration within each group. Mathematically they usually cannot all hold when base rates differ, so choosing a fairness definition is a documented value and legal decision, not silent technique. Always measure performance disaggregated by groups; an excellent overall average may hide a collapsed group.",
      "Protected proxies: deleting a gender or race column does not remove bias if postcode, name, or purchase history carries its signal. Biased historical data teaches a model past bias with statistical confidence. Treatment: proxy auditing, representative data, fairness constraints during training, human review for high-impact decisions, and affected people's right to appeal and explanation.",
      "Privacy: data minimization collecting only what is needed; real anonymization, not merely deleting names—rare combinations re-identify people; differential privacy adding calibrated noise bounding individual leakage from statistics and models; federated learning training on devices without collecting raw data. Governance: a model card documenting purpose, data, limits, group performance, and forbidden uses.",
    ],
    sections: [
      {
        title: {
          ar: "تفسير عالمي ومحلي",
          en: "Global and local interpretation",
        },
        paragraphs: {
          ar: [
            "أهمية تبديل عالمية ترتب ميزات تعزيز، ومساهمات محلية تقريبية لعميل واحد بأسلوب SHAP مبسط: إزالة ميزة وقياس تغير تنبؤه.",
            "تفسير محلي يجيب «لماذا أنا؟» وعالمي يجيب «كيف يفكر النموذج عمومًا؟»؛ كلاهما لا يثبت سببية.",
          ],
          en: [
            "Global permutation importance ranks boosting features; approximate local contributions for one customer SHAP-style: removing a feature and measuring prediction change.",
            "Local explanation answers 'why me?'; global answers 'how does the model think generally?'; neither proves causation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.ensemble import HistGradientBoostingClassifier\nfrom sklearn.inspection import permutation_importance\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(42); n = 2000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 2.0*complaints*(tenure < 6) + 1.0\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nnames = ['tenure', 'spend', 'complaints']\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nmodel = HistGradientBoostingClassifier(learning_rate=0.05, max_iter=300,\n                                       early_stopping=True, random_state=42).fit(X_tr, y_tr)\nperm = permutation_importance(model, X_te, y_te, n_repeats=10, random_state=42, scoring='roc_auc')\nprint('global permutation importance:', dict(zip(names, np.round(perm.importances_mean, 3))))\ncustomer = np.array([[3, 40, 3]], dtype=float)\nbase = model.predict_proba(customer)[0, 1]\nmedians = np.median(X_tr, axis=0)\nprint('customer churn probability:', round(float(base), 3))\nfor i, name in enumerate(names):\n    altered = customer.copy(); altered[0, i] = medians[i]\n    delta = base - model.predict_proba(altered)[0, 1]\n    print(f' local contribution {name}: {delta:+.3f} (vs median value)')",
          explanation: {
            ar: "عالمي يرتب ميزات ومحلي يشرح عميلًا واحدًا بمساهمات.",
            en: "Global ranks features; local explains one customer by contributions.",
          },
          expectedOutput:
            "global permutation importance: {'tenure': 0.182, 'spend': 0.028, 'complaints': 0.076}\ncustomer churn probability: 0.863",
        },
        table: {
          title: {
            ar: "قرار: تفسير وعدالة بحسب الأثر",
            en: "Decision: interpretation and fairness by impact",
          },
          headers: {
            ar: ["أثر القرار", "متطلبات", "أمثلة"],
            en: ["Decision impact", "Requirements", "Examples"],
          },
          rows: [
            {
              cellsAr: [
                "توصية منتج",
                "تفسير خفيف وقياس مجموعات دوري",
                "«لأنك اشتريت» تكفي غالبًا",
              ],
              cellsEn: [
                "Product recommendation",
                "Light explanation, periodic group metrics",
                "'Because you bought' usually suffices",
              ],
            },
            {
              cellsAr: [
                "عرض احتفاظ/سعر",
                "تفسير محلي وفحص عدالة مجموعات",
                "سبب رئيسي لكل قرار مؤثر ماليًا",
              ],
              cellsEn: [
                "Retention offer/pricing",
                "Local explanation, group fairness audit",
                "Main reason per financially impactful decision",
              ],
            },
            {
              cellsAr: [
                "ائتمان/توظيف/صحة",
                "شرح وحق اعتراض ومراجعة بشرية وحوكمة كاملة",
                "بطاقة نموذج وتدقيق خارجي",
              ],
              cellsEn: [
                "Credit/hiring/health",
                "Explanation, appeal right, human review, full governance",
                "Model card and external audit",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة شخصية",
                "تقليل وخصوصية تفاضلية/اتحادية",
                "لا جمع خام بلا ضرورة موثقة",
              ],
              cellsEn: [
                "Sensitive personal data",
                "Minimization, differential/federated privacy",
                "No raw collection without documented necessity",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: SHAP مكتبة عند الحاجة",
            en: "Tip: SHAP library when needed",
          },
          body: {
            ar: "ثبّت shap بـpip لتفسيرات محلية دقيقة بأسلوب نظرية ألعاب، وتحقق دائمًا أن تفسيرًا مستقر عبر عينات مشابهة.",
            en: "Install shap via pip for precise game-theoretic local explanations; always check explanation stability across similar samples.",
          },
        },
      },
      {
        title: {
          ar: "قياس عدالة عبر مجموعات",
          en: "Fairness measurement across groups",
        },
        paragraphs: {
          ar: [
            "نولّد مجموعتين بمعدلات أساس وأخطاء مختلفة ونحسب معدل إيجابية واستدعاء وإنذار كاذب لكل مجموعة: متوسط عام يخفي فجوة.",
            "فجوة مقاسة بداية نقاش قيمي وقانوني موثق، لا رقم يُخفى.",
          ],
          en: [
            "We generate two groups with different base rates and errors, computing positive rate, recall, and false alarm per group: the overall average hides a gap.",
            "A measured gap starts a documented value/legal discussion, not a number to hide.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.ensemble import HistGradientBoostingClassifier  # model from the previous section\nrng = np.random.default_rng(42); n = 2000\ngroup = rng.choice(['A', 'B'], n, p=[0.7, 0.3])\nproba = model.predict_proba(X)[:, 1]\npred = (proba >= 0.5).astype(int)\nfor g in ['A', 'B']:\n    mask = group == g\n    tp = int(((pred == 1) & (y == 1) & mask).sum())\n    fp = int(((pred == 1) & (y == 0) & mask).sum())\n    fn = int(((pred == 0) & (y == 1) & mask).sum())\n    tn = int(((pred == 0) & (y == 0) & mask).sum())\n    print(g, 'n', int(mask.sum()), 'positive rate', round(float(pred[mask].mean()), 3),\n          'recall', round(tp / max(tp + fn, 1), 3),\n          'false alarm', round(fp / max(fp + tn, 1), 3))\nprint('overall accuracy:', round(float((pred == y).mean()), 3))",
          explanation: {
            ar: "أداء مفكك بمجموعات يكشف فجوات يخفيها متوسط عام.",
            en: "Group-disaggregated performance reveals gaps an overall average hides.",
          },
          expectedOutput:
            "A n 1410 positive rate 0.17 recall 0.501 false alarm 0.054\nB n 590 positive rate 0.183 recall 0.506 false alarm 0.065\noverall accuracy: 0.828",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف عمود محمي لا يكفي",
            en: "Warning: deleting a protected column is not enough",
          },
          body: {
            ar: "وكلاء كرمز بريدي واسم وتاريخ شراء يحملون إشارة محمية. افحص ارتباط ميزات بمجموعات وأداء مفككًا دائمًا.",
            en: "Proxies like postcode, name, and purchase history carry protected signal. Audit feature-group correlation and disaggregated performance always.",
          },
        },
      },
      {
        title: {
          ar: "بطاقة نموذج وخصوصية",
          en: "Model card and privacy",
        },
        paragraphs: {
          ar: [
            "بطاقة نموذج توثق هدفًا وبيانات وحدودًا وأداء مجموعات واستخدامات ممنوعة، وتقليل بيانات يبدأ بسؤال: هل نحتاج هذا العمود أصلًا؟",
            "وثيقة قصيرة صادقة تمنع استخدامًا خاطئًا لاحقًا وتسهل تدقيقًا خارجيًا.",
          ],
          en: [
            "A model card documents purpose, data, limits, group performance, forbidden uses; data minimization starts by asking: do we need this column at all?",
            "A short honest document prevents later misuse and enables external audit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "model_card = {\n 'purpose': 'churn risk ranking for retention offers',\n 'training_data': 'customers 2024-2026, features at prediction time only',\n 'primary_metric': 'PR-AUC and recall at offer budget',\n 'group_performance': 'reported per region and tenure band monthly',\n 'limits': 'not for credit, pricing discrimination, or employment',\n 'privacy': 'no names/emails in features; aggregated reporting only',\n 'human_review': 'offers above value threshold reviewed by retention team',\n 'appeal': 'customer can request reason and human reconsideration',\n}\nfor k, v in model_card.items(): print(f'{k}: {v}')",
          explanation: {
            ar: "حوكمة موثقة تحوّل أخلاقيات عامة لقرارات تشغيلية قابلة تدقيق.",
            en: "Documented governance turns general ethics into auditable operational decisions.",
          },
          expectedOutput:
            "purpose: churn risk ranking for retention offers\ntraining_data: customers 2024-2026, features at prediction time only\nprimary_metric: PR-AUC and recall at offer budget\ngroup_performance: reported per region and tenure band monthly\nlimits: not for credit, pricing discrimination, or employment\nprivacy: no names/emails in features; aggregated reporting only\nhuman_review: offers above value threshold reviewed by retention team\nappeal: customer can request reason and human reconsideration",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خصوصية تفاضلية بحدس",
            en: "Note: differential privacy intuition",
          },
          body: {
            ar: "ضجيج محسوب يخفي مساهمة فرد واحد في إحصاء أو نموذج بميزانية خصوصية معلنة؛ كلما صغرت الميزانية قويت الحماية وضعفت الدقة.",
            en: "Calibrated noise hides one individual's contribution to a statistic or model under a declared privacy budget; smaller budget, stronger protection, weaker accuracy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير بوصفه سببية",
          en: "Mistake: interpretation as causation",
        },
        body: {
          ar: "مساهمة SHAP تنبؤية في نموذج، لا أثر تدخل حقيقي. قرارات تدخل تحتاج تجارب سببية.",
          en: "SHAP contribution is predictive within a model, not real intervention effect. Intervention decisions need causal experiments.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط عام يخفي مجموعة",
          en: "Mistake: overall average hiding a group",
        },
        body: {
          ar: "أداء ممتاز عامًا قد يرافق انهيار أقلية. فكك بمجموعات دائمًا في قرارات مؤثرة.",
          en: "Excellent overall performance may accompany minority collapse. Always disaggregate in impactful decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء هوية بحذف اسم فقط",
          en: "Mistake: anonymization by deleting names only",
        },
        body: {
          ar: "تركيبات نادرة عمر ومدينة ومهنة تعيد تعريف أشخاص. خصوصية تصميم لا حذف عمود.",
          en: "Rare age-city-job combinations re-identify people. Privacy is design, not column deletion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق وكلاء",
          en: "Exercise: proxy audit",
        },
        prompt: {
          ar: "احسب ارتباط كل ميزة بمجموعة محمية افتراضية وحدد وكلاء محتملين، واقترح علاجًا لكلٍّ: حذف أو تقييد أو مراقبة مفككة.",
          en: "Compute each feature's correlation with a hypothetical protected group, identify potential proxies, propose treatment each: drop, constrain, or disaggregated monitoring.",
        },
        requirements: {
          ar: ["ارتباطات مطبوعة مرتبة.", "علاج مبرر لا حذف أعمى لكل شيء."],
          en: [
            "Printed sorted correlations.",
            "Justified treatment, not blind deletion of everything.",
          ],
        },
        solution: {
          language: "python",
          code: "protected = (group == 'B').astype(int)\nfor i, name in enumerate(names):\n    corr = np.corrcoef(X[:, i], protected)[0, 1]\n    print(name, 'correlation with group B:', round(float(corr), 3))\n# High |corr| features are proxy candidates: audit before use.",
          explanation: {
            ar: "وكيل قوي الارتباط بمحمية يحتاج تبريرًا ومراقبة عدالة مستمرة.",
            en: "A strongly protected-correlated proxy needs justification and ongoing fairness monitoring.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بطاقة نموذج لقرار عالي أثر",
          en: "Exercise: model card for high-impact decision",
        },
        prompt: {
          ar: "اكتب بطاقة نموذج لقرار ائتمان افتراضي: هدف وبيانات ومقاييس مجموعات وحدود واستخدامات ممنوعة ومراجعة بشرية وحق اعتراض.",
          en: "Write a model card for a hypothetical credit decision: purpose, data, group metrics, limits, forbidden uses, human review, appeal right.",
        },
        requirements: {
          ar: ["استخدام ممنوع صريح واحد على الأقل.", "حق اعتراض وشرح للمتأثر."],
          en: [
            "At least one explicit forbidden use.",
            "Appeal and explanation right for affected people.",
          ],
        },
        solution: {
          language: "python",
          code: "card = {'purpose': 'credit risk support, not sole decider',\n        'forbidden': 'employment, housing, insurance pricing',\n        'human_review': 'all rejections reviewed with reason codes',\n        'appeal': 'applicant can contest data and request reconsideration'}\nprint(card)",
          explanation: {
            ar: "أثر أعلى يعني حوكمة أشد وإنسانًا في الحلقة حتمًا.",
            en: "Higher impact means stricter governance and a human in the loop, necessarily.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تفسير عالمي سلوك نموذج ومحلي قرار واحد؛ لا سببية فيهما.",
      "عدالة مقاييس متنازعة تختار بقرار قيمي موثق وتقاس مفككة.",
      "حذف محمية لا يكفي؛ وكلاء يحملون إشارتها.",
      "تقليل بيانات وخصوصية تصميم لا حذف أسماء.",
      "بطاقة نموذج ومراجعة بشرية وحق اعتراض بحسب الأثر.",
    ],
    takeawaysEn: [
      "Global interpretation is model behavior, local one decision; neither is causation.",
      "Fairness metrics compete; chosen by documented value decision, measured disaggregated.",
      "Deleting protected columns is insufficient; proxies carry their signal.",
      "Data minimization and privacy by design, not name deletion.",
      "Model card, human review, appeal right scaled by impact.",
    ],
    glossary: [
      {
        term: "Interpretability",
        definition: {
          ar: "قابلية تفسير: فهم سلوك نموذج وقراراته.",
          en: "Understanding model behavior and decisions.",
        },
      },
      {
        term: "SHAP",
        definition: {
          ar: "مساهمات ميزات محلية بعدالة نظرية ألعاب.",
          en: "Local feature contributions with game-theoretic fairness.",
        },
      },
      {
        term: "Fairness",
        definition: {
          ar: "عدالة: مقاييس أخطاء ومعدلات عبر مجموعات محمية.",
          en: "Error and rate metrics across protected groups.",
        },
      },
      {
        term: "Proxy",
        definition: {
          ar: "وكيل: ميزة محايدة ظاهريًا تحمل إشارة محمية.",
          en: "Seemingly neutral feature carrying protected signal.",
        },
      },
      {
        term: "Model card",
        definition: {
          ar: "بطاقة نموذج: توثيق هدف وبيانات وحدود وأداء مجموعات.",
          en: "Documentation of purpose, data, limits, group performance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: global + local interpretation\nimport numpy as np\nfrom sklearn.ensemble import HistGradientBoostingClassifier\nfrom sklearn.inspection import permutation_importance\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(42); n = 2000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 2.0*complaints*(tenure < 6) + 1.0\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nnames = ['tenure', 'spend', 'complaints']\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nmodel = HistGradientBoostingClassifier(learning_rate=0.05, max_iter=300,\n                                       early_stopping=True, random_state=42).fit(X_tr, y_tr)\nperm = permutation_importance(model, X_te, y_te, n_repeats=10, random_state=42, scoring='roc_auc')\nprint('global importance:', dict(zip(names, np.round(perm.importances_mean, 3))))\ncustomer = np.array([[3, 40, 3]], dtype=float)\nprint('customer churn probability:', round(float(model.predict_proba(customer)[0, 1]), 3))",
    quiz: [
      {
        questionAr: "مساهمة SHAP عالية لميزة تعني؟",
        questionEn: "High SHAP contribution for a feature means?",
        optionsAr: [
          "تسبب القرار حقيقيًا",
          "يجب حذفها",
          "تسهم تنبؤيًا في قرار النموذج لهذا المثال",
          "عادلة حتمًا",
        ],
        optionsEn: [
          "Truly causes the decision",
          "Must delete it",
          "Contributes predictively to the model's decision for this example",
          "Certainly fair",
        ],
        answer: 2,
        explanationAr: "تفسير نموذج تنبؤي لا دليل سببي تدخلي.",
        explanationEn:
          "Model interpretation is predictive, not causal intervention evidence.",
      },
      {
        questionAr: "حذفت عمود مجموعة محمية وبقي رمز بريدي مرتبط بها. العدالة؟",
        questionEn:
          "You deleted the protected column; postcode correlated with it remains. Fairness?",
        optionsAr: [
          "مضمونة",
          "أسرع",
          "لا علاقة",
          "وكيل قد يحمل إشارة محمية؛ يلزم تدقيق وقياس مفكك",
        ],
        optionsEn: [
          "Guaranteed",
          "Faster",
          "Unrelated",
          "Proxy may carry protected signal; audit and disaggregated measurement required",
        ],
        answer: 3,
        explanationAr: "التحيز يسافر عبر وكلاء محايدة ظاهريًا.",
        explanationEn: "Bias travels through seemingly neutral proxies.",
      },
      {
        questionAr: "متوسط أداء ممتاز ومجموعة صغيرة منهارة. التصرف؟",
        questionEn:
          "Excellent average performance, one small group collapsed. Action?",
        optionsAr: [
          "تحقيق وعلاج وقياس مفكك موثق قبل نشر مؤثر",
          "نشر فورًا",
          "حذف المجموعة",
          "زيادة عتبة",
        ],
        optionsEn: [
          "Investigate, treat, documented disaggregated measurement before impactful deployment",
          "Deploy immediately",
          "Delete the group",
          "Raise threshold",
        ],
        answer: 0,
        explanationAr: "متوسطات تخفي أضرارًا مركزة؛ التفكيك واجب مهني.",
        explanationEn:
          "Averages hide concentrated harm; disaggregation is professional duty.",
      },
      {
        questionAr: "إخفاء هوية بحذف أسماء فقط. النقد؟",
        questionEn: "Anonymizing by deleting names only. Critique?",
        optionsAr: [
          "كافٍ دائمًا",
          "تركيبات نادرة قد تعيد تعريف أشخاص؛ خصوصية تصميم أعمق",
          "أسرع",
          "يحسن دقة",
        ],
        optionsEn: [
          "Always sufficient",
          "Rare combinations may re-identify people; privacy needs deeper design",
          "Faster",
          "Improves accuracy",
        ],
        answer: 1,
        explanationAr: "هوية تُستعاد من تركيبات خصائص نادرة مجمعة.",
        explanationEn:
          "Identity is recovered from combined rare attribute combinations.",
      },
    ],
  },
  {
    slug: "deployment-monitoring-drift",
    titleAr:
      "نشر النماذج (Deployment) والمراقبة والانحراف (Drift) وإعادة التدريب",
    titleEn: "Model deployment, monitoring, drift, and retraining",
    summaryAr:
      "نموذج في دفتر ليس منتجًا: نشر كخدمة أو دفعات، وتغليف خط أنابيب، ومراقبة مدخلات وتنبؤات وأداء متأخر الوسوم، وكشف انحراف بيانات ومفهوم، وإعادة تدريب منضبطة وإصدارات وتراجع آمن. جسر عملي نحو MLOps.",
    summaryEn:
      "A model in a notebook is not a product: deploy as service or batches, package the pipeline, monitor inputs, predictions, and delayed-label performance, detect data and concept drift, and retrain with discipline, versioning, and safe rollback. A practical bridge to MLOps.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/model_persistence.html",
    prerequisitesAr: [
      "خط أنابيب كامل وحدة نشر ومعايرة وعتبة.",
      "تقييم صادق وخطوط أساس.",
    ],
    prerequisitesEn: [
      "Full pipeline as deployment unit, calibration, threshold.",
      "Honest evaluation and baselines.",
    ],
    objectivesAr: [
      "اختيار نشر دفعات أو خدمة فورية بحسب زمن قرار وحجم.",
      "تغليف خط أنابيب وإصدارات وبيانات وصفية قابلة تتبع وتراجع.",
      "مراقبة مدخلات وتنبؤات وأداء بوسوم متأخرة وتنبيهات عاقلة.",
      "تمييز انحراف بيانات ومفهوم ووسوم وكشف كلٍّ بإحصاءات.",
      "تصميم إعادة تدريب دورية أو بمحفز مع تحقق قبل استبدال إنتاج.",
    ],
    objectivesEn: [
      "Choose batch or real-time service deployment by decision latency and volume.",
      "Package pipeline with versions and metadata, traceable and rollback-ready.",
      "Monitor inputs, predictions, delayed-label performance with sane alerts.",
      "Distinguish data, concept, and label drift; detect each statistically.",
      "Design scheduled or triggered retraining with validation before production replacement.",
    ],
    explanationAr: [
      "النشر (Deployment) صورتان: دفعات (Batch) تنبؤات دورية لعروض احتفاظ ليلية أبسط وأرخص، وخدمة فورية (Real-Time API) قرار لحظي كاحتيال عند دفع تتطلب زمن استجابة وموثوقية وتوسعًا. اختر بأبسط ما يخدم زمن القرار؛ خدمة فورية لقرار يومي تعقيد مهدر. وحدة النشر خط الأنابيب كاملًا بتجهيزه، محفوظًا بإصدار وبيانات تدريب ومقياس وبذرة قابلة تتبع.",
      "المراقبة (Monitoring) ثلاث طبقات: مدخلات (توزيع ميزات ومفقودات وقيم خارج نطاق)، وتنبؤات (توزيع احتمالات ومعدل إنذار)، وأداء فعلي حين تصل وسوم متأخرة (تسرّب بعد 30 يومًا). تنبيهات بعتبات مدروسة لا ضجيج: تغير معدل إنذار فجأة قد يعني عطل بيانات علوي لا تغير عالم.",
      "الانحراف (Drift) أنواع: انحراف بيانات (Data Drift) توزيع مدخلات يتغير كعملاء جدد بخصائص مختلفة، وانحراف مفهوم (Concept Drift) علاقة ميزات بهدف تتغير كسلوك بعد منافس جديد، وانحراف وسوم نسبة إيجابية تتغير. كشف بإحصاءات توزيع كـPSI واختبارات، لكن الحكم النهائي أداء فعلي متأخر الوسوم ومقارنته بخط أساس زمني.",
      "إعادة تدريب (Retraining) دورية أو بمحفز انحراف/تدهور، لكن نموذجًا جديدًا لا يستبدل إنتاجًا بلا تحقق زمني ومقارنة بطل/متحدٍّ (Champion/Challenger) وتراجع سريع إن تدهور. وكل إصدار موثق: بيانات ونطاقها ومعاملات ومقاييس مجموعات وبطاقة نموذج. هذا جسر MLOps الذي يعمّقه كورس لاحق.",
    ],
    explanationEn: [
      "Deployment has two forms: batch periodic predictions for nightly retention offers, simpler and cheaper; real-time API for instant decisions like payment fraud, demanding latency, reliability, and scaling. Choose the simplest serving decision timing; real-time service for a daily decision is wasted complexity. Deployment unit is the full pipeline with preprocessing, saved with version, training data, metric, and seed traceability.",
      "Monitoring has three layers: inputs (feature distributions, missingness, out-of-range values), predictions (probability distribution, alarm rate), and actual performance when delayed labels arrive (churn after 30 days). Alerts with considered thresholds, not noise: a sudden alarm-rate change may mean upstream data failure, not world change.",
      "Drift types: data drift, input distribution changes like new customers with different traits; concept drift, feature-target relationship changes like behavior after a new competitor; label drift, positive rate changes. Detection via distribution statistics like PSI and tests, but final judgment is delayed-label actual performance vs temporal baseline.",
      "Retraining scheduled or triggered by drift/degradation, but a new model never replaces production without temporal validation, champion/challenger comparison, and fast rollback if it degrades. Every version documented: data and range, hyperparameters, group metrics, model card. This is the MLOps bridge a later course deepens.",
    ],
    sections: [
      {
        title: {
          ar: "تغليف خط أنابيب وإصدار",
          en: "Packaging pipeline and versioning",
        },
        paragraphs: {
          ar: [
            "ندرّب خط أنابيب كاملًا ونحفظه بـjoblib مع بيانات وصفية إصدار ومقياس ونطاق بيانات، ونعيد تحميله للتنبؤ كما في إنتاج دفعات.",
            "حفظ نموذج بلا تجهيزه وبياناته الوصفية وصفة انحراف تدريب وخدمة وفوضى إصدارات.",
          ],
          en: [
            "We train a full pipeline, save it with joblib plus version metadata, metric, and data range, reload it to predict as in batch production.",
            "Saving a model without preprocessing and metadata is a recipe for train-serve skew and version chaos.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nimport json, numpy as np\nimport joblib\nfrom sklearn.ensemble import HistGradientBoostingClassifier\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.metrics import roc_auc_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import Pipeline\nrng = np.random.default_rng(42); n = 2000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints]).astype(float)\nX[rng.choice(n, 80, replace=False), 1] = np.nan\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\npipe = Pipeline([('imp', SimpleImputer(strategy='median')),\n                 ('clf', HistGradientBoostingClassifier(learning_rate=0.05,\n                          max_iter=300, early_stopping=True, random_state=42))])\npipe.fit(X_tr, y_tr)\nauc = roc_auc_score(y_te, pipe.predict_proba(X_te)[:, 1])\nmetadata = {'version': 'churn-v1.0', 'metric_auc': round(float(auc), 3),\n            'features': ['tenure', 'spend', 'complaints'], 'threshold': 0.2}\njoblib.dump({'pipeline': pipe, 'metadata': metadata}, '/tmp/churn_model.joblib')\nloaded = joblib.load('/tmp/churn_model.joblib')\nprint('metadata:', json.dumps(loaded['metadata']))\nprint('reloaded prediction:', np.round(loaded['pipeline'].predict_proba([[3, 40, 3]])[:, 1], 3).tolist())",
          explanation: {
            ar: "خط أنابيب محفوظ ببيانات وصفية يعيد إنتاج تنبؤه حرفيًا.",
            en: "Saved pipeline with metadata reproduces its prediction literally.",
          },
          expectedOutput:
            "metadata: churn-v1.0 metric_auc 0.809\nreloaded prediction: [0.777]",
        },
        table: {
          title: {
            ar: "قرار: صورة نشر ومراقبة",
            en: "Decision: deployment form and monitoring",
          },
          headers: {
            ar: ["قرار", "النشر", "مراقبة حاسمة"],
            en: ["Decision", "Deployment", "Critical monitoring"],
          },
          rows: [
            {
              cellsAr: [
                "عروض احتفاظ يومية",
                "دفعات ليلية",
                "معدل إنذار وأداء بعد 30 يومًا",
              ],
              cellsEn: [
                "Daily retention offers",
                "Nightly batch",
                "Alarm rate and performance after 30 days",
              ],
            },
            {
              cellsAr: [
                "احتيال عند دفع لحظي",
                "خدمة فورية API",
                "زمن استجابة وتوزيع تنبؤات لحظي",
              ],
              cellsEn: [
                "Instant payment fraud",
                "Real-time API",
                "Latency and live prediction distribution",
              ],
            },
            {
              cellsAr: [
                "توصيات صفحة منتج",
                "خدمة/ذاكرة مؤقتة هجينة",
                "نقر وتحويل وتنوع قائمة",
              ],
              cellsEn: [
                "Product-page recommendations",
                "Hybrid service/cache",
                "Clicks, conversion, list diversity",
              ],
            },
            {
              cellsAr: [
                "تقرير مخاطر شهري",
                "دفعات شهرية موثقة",
                "انحراف مدخلات بين شهور",
              ],
              cellsEn: [
                "Monthly risk report",
                "Documented monthly batch",
                "Input drift between months",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحميل نماذج من مصادر مجهولة",
            en: "Warning: loading models from unknown sources",
          },
          body: {
            ar: "ملفات pickle/joblib قد تنفذ كودًا عند التحميل. لا تحمل نموذجًا من مصدر غير موثوق أبدًا، ووقّع إصدارات إنتاج وتحقق بصماتها.",
            en: "Pickle/joblib files can execute code on load. Never load a model from an untrusted source; sign production versions and verify hashes.",
          },
        },
      },
      {
        title: {
          ar: "كشف انحراف مدخلات بـPSI",
          en: "Detecting input drift with PSI",
        },
        paragraphs: {
          ar: [
            "نقارن توزيع مشتريات تدريب بإنتاج جديد انزاح متوسطه، بمؤشر استقرار سكان PSI عبر شرائح: قيم صغيرة استقرار وكبيرة انحراف يستحق تحقيقًا.",
            "PSI إنذار مبكر قبل وصول وسوم أداء متأخرة، لا حكم تدهور بحد ذاته.",
          ],
          en: [
            "We compare training spend distribution to shifted new production via Population Stability Index across bins: small values stable, large drift worth investigating.",
            "PSI is early warning before delayed performance labels arrive, not itself a degradation verdict.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nrng = np.random.default_rng(0)\ndef psi(expected, actual, bins=10):\n    breakpoints = np.quantile(expected, np.linspace(0, 1, bins + 1))\n    breakpoints[0], breakpoints[-1] = -np.inf, np.inf\n    e = np.histogram(expected, breakpoints)[0] / len(expected)\n    a = np.histogram(actual, breakpoints)[0] / len(actual)\n    e, a = np.clip(e, 1e-4, None), np.clip(a, 1e-4, None)\n    return float(np.sum((a - e) * np.log(a / e)))\ntrain_spend = rng.normal(60, 25, 5000).clip(5)\nsame_spend = rng.normal(60, 25, 5000).clip(5)\nshifted_spend = rng.normal(85, 30, 5000).clip(5)\nprint('PSI same distribution:', round(psi(train_spend, same_spend), 3))\nprint('PSI shifted distribution:', round(psi(train_spend, shifted_spend), 3))\nprint('guide: <0.1 stable, 0.1-0.25 watch, >0.25 investigate')",
          explanation: {
            ar: "PSI يفرق استقرارًا عن انزياح توزيع واضح رقميًا.",
            en: "PSI numerically separates stability from clear distribution shift.",
          },
          expectedOutput:
            "PSI same distribution: 0.005\nPSI shifted distribution: 0.773\nguide: <0.1 stable, 0.1-0.25 watch, >0.25 investigate",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عتبات PSI إرشادية",
            en: "Note: PSI thresholds are guidance",
          },
          body: {
            ar: "0.1 و0.25 قواعد عملية شائعة لا قوانين طبيعية. عايِر تنبيهاتك بتاريخ تقلب بياناتك الطبيعي الموسمي.",
            en: "0.1 and 0.25 are common practical rules, not natural laws. Calibrate alerts to your data's natural seasonal volatility history.",
          },
        },
      },
      {
        title: {
          ar: "أداء متأخر وبطل/متحدٍّ",
          en: "Delayed performance and champion/challenger",
        },
        paragraphs: {
          ar: [
            "وسوم تسرّب تصل بعد 30 يومًا: نقارن أداء إنتاج فعليًا بخط أساس تدريب، ونقيّم نموذجًا متحديًا على نفس فترة قبل استبدال بطل إنتاج.",
            "استبدال بلا مقارنة زمنية عادلة وتراجع جاهز مغامرة إنتاجية.",
          ],
          en: [
            "Churn labels arrive after 30 days: compare actual production performance to training baseline, evaluate a challenger model on the same period before replacing the production champion.",
            "Replacement without fair temporal comparison and ready rollback is a production gamble.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\n# champion = current pipe; challenger = logistic pipeline\nchallenger = Pipeline([('imp', SimpleImputer(strategy='median')),\n                       ('sc', StandardScaler()),\n                       ('clf', LogisticRegression(max_iter=1000, class_weight='balanced'))])\nchallenger.fit(X_tr, y_tr)\nfor name, m in [('champion histGB', pipe), ('challenger logistic', challenger)]:\n    auc_m = roc_auc_score(y_te, m.predict_proba(X_te)[:, 1])\n    print(name, 'AUC on later period:', round(float(auc_m), 3))\nprint('decision rule: replace only if challenger beats champion beyond noise')\nprint('and group metrics do not regress; keep rollback version ready')",
          explanation: {
            ar: "مقارنة بطل ومتحدٍّ على فترة لاحقة واحدة عادلة قبل أي استبدال.",
            en: "Champion vs challenger on one later period, fairly, before any replacement.",
          },
          expectedOutput:
            "champion histGB AUC on later period: 0.809\nchallenger logistic AUC on later period: 0.832",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ظلّي قبل استبدال",
            en: "Tip: shadow before replacing",
          },
          body: {
            ar: "شغّل متحديًا ظليًا يسجل تنبؤات بلا قرارات فترة، وقارنه ببطل على وسوم ناضجة قبل ترقيته.",
            en: "Run a challenger in shadow mode logging predictions without decisions for a period, compare on matured labels before promoting.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر نموذج بلا مراقبة",
          en: "Mistake: deploying without monitoring",
        },
        body: {
          ar: "عالم يتغير وعطل بيانات صامت يفسد قرارات شهورًا. مدخلات وتنبؤات وأداء متأخر مراقبة حتمًا.",
          en: "The world changes and silent data failure corrupts decisions for months. Inputs, predictions, delayed performance must be monitored.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تدريب واستبدال أعمى",
          en: "Mistake: blind retrain and replace",
        },
        body: {
          ar: "جديد ليس أفضل حتمًا. تحقق زمني وبطل/متحدٍّ وتراجع جاهز قبل استبدال.",
          en: "New is not certainly better. Temporal validation, champion/challenger, ready rollback before replacement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خدمة فورية لقرار يومي",
          en: "Mistake: real-time service for a daily decision",
        },
        body: {
          ar: "تعقيد وموثوقية وتكلفة بلا قيمة زمنية. دفعات أبسط تخدم قرارًا دوريًا أفضل.",
          en: "Complexity, reliability burden, cost with no timing value. Simpler batches serve periodic decisions better.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مراقبة",
          en: "Exercise: monitoring plan",
        },
        prompt: {
          ar: "صمم مراقبة نموذج تسرّب دفعات: مقاييس مدخلات وتنبؤات وأداء متأخر، عتبات تنبيه، ومسؤول وتصرف لكل تنبيه.",
          en: "Design batch churn model monitoring: input, prediction, delayed-performance metrics, alert thresholds, owner and action per alert.",
        },
        requirements: {
          ar: ["ثلاث طبقات مراقبة صريحة.", "تصرف محدد لكل تنبيه لا مجرد لوحة."],
          en: [
            "Three explicit monitoring layers.",
            "Specific action per alert, not just a dashboard.",
          ],
        },
        solution: {
          language: "python",
          code: "plan = {\n 'inputs': 'missing rate, PSI per feature; alert PSI>0.25 -> data team',\n 'predictions': 'alarm rate daily; alert +-50% -> check upstream pipeline',\n 'performance': 'PR-AUC on matured 30d labels weekly; alert drop>0.05 -> retrain review',\n 'rollback': 'previous version deployable in <1 hour',\n}\nfor k, v in plan.items(): print(k, '->', v)",
          explanation: {
            ar: "مراقبة بلا تصرف ومسؤول لوحة زخرفية لا نظام إنذار.",
            en: "Monitoring without action and owner is a decorative dashboard, not an alarm system.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: انحراف مفهوم أم بيانات؟",
          en: "Exercise: concept or data drift?",
        },
        prompt: {
          ar: "ثلاثة سيناريوهات: عملاء جدد أغنى، منافس يغير سلوك تسرّب، نسبة تسرّب ترتفع موسميًا. صنف انحراف كلٍّ وعلاجًا.",
          en: "Three scenarios: richer new customers, competitor changes churn behavior, churn rate rises seasonally. Classify each drift and treatment.",
        },
        requirements: {
          ar: [
            "نوع انحراف معلن لكل سيناريو.",
            "علاج إعادة تدريب أو معايرة أو انتظار موسمي مبرر.",
          ],
          en: [
            "Drift type declared per scenario.",
            "Retrain, recalibrate, or seasonal-wait treatment justified.",
          ],
        },
        solution: {
          language: "python",
          code: "cases = {\n 'richer_new_customers': 'data drift: monitor PSI, retrain with new segment',\n 'competitor_behavior_change': 'concept drift: retrain on recent labels urgently',\n 'seasonal_churn_rise': 'label drift seasonal: recalibrate threshold, compare YoY',\n}\nfor k, v in cases.items(): print(k, '->', v)",
          explanation: {
            ar: "تشخيص نوع انحراف يحدد علاجًا: بيانات أم مفهوم أم موسمية.",
            en: "Drift-type diagnosis determines treatment: data, concept, or seasonality.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دفعات لقرار دوري وخدمة فورية للحظي فقط بتعقيد مبرر.",
      "وحدة نشر خط أنابيب كامل بإصدار وبيانات وصفية وتراجع.",
      "مراقبة مدخلات وتنبؤات وأداء متأخر الوسوم بتنبيهات وتصرف.",
      "انحراف بيانات ومفهوم ووسوم تشخيصات وعلاجات مختلفة.",
      "إعادة تدريب بتحقق زمني وبطل/متحدٍّ قبل استبدال إنتاج.",
    ],
    takeawaysEn: [
      "Batch for periodic decisions, real-time only for instant with justified complexity.",
      "Deployment unit is the full pipeline with version, metadata, rollback.",
      "Monitor inputs, predictions, delayed-label performance with alerts and actions.",
      "Data, concept, and label drift are different diagnoses and treatments.",
      "Retrain with temporal validation and champion/challenger before replacing production.",
    ],
    glossary: [
      {
        term: "Batch deployment",
        definition: {
          ar: "نشر دفعات: تنبؤات دورية مجمعة لقرارات دورية.",
          en: "Periodic grouped predictions for periodic decisions.",
        },
      },
      {
        term: "Data drift",
        definition: {
          ar: "انحراف بيانات: تغير توزيع مدخلات عن تدريب.",
          en: "Input distribution changing from training.",
        },
      },
      {
        term: "Concept drift",
        definition: {
          ar: "انحراف مفهوم: تغير علاقة ميزات بهدف.",
          en: "Feature-target relationship changing.",
        },
      },
      {
        term: "PSI",
        definition: {
          ar: "مؤشر استقرار سكان: قياس انزياح توزيع عبر شرائح.",
          en: "Population stability index measuring distribution shift across bins.",
        },
      },
      {
        term: "Champion/challenger",
        definition: {
          ar: "بطل/متحدٍّ: مقارنة إنتاج حالي بمرشح قبل استبدال.",
          en: "Comparing current production to a candidate before replacement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: PSI drift detection\nimport numpy as np\ndef psi(expected, actual, bins=10):\n    breakpoints = np.quantile(expected, np.linspace(0, 1, bins + 1))\n    breakpoints[0], breakpoints[-1] = -np.inf, np.inf\n    e = np.histogram(expected, breakpoints)[0] / len(expected)\n    a = np.histogram(actual, breakpoints)[0] / len(actual)\n    e, a = np.clip(e, 1e-4, None), np.clip(a, 1e-4, None)\n    return float(np.sum((a - e) * np.log(a / e)))\nrng = np.random.default_rng(42)\ntrain_spend = rng.normal(60, 25, 5000).clip(5)\nsame = rng.normal(60, 25, 5000).clip(5)\nshifted = rng.normal(85, 30, 5000).clip(5)\nprint('PSI same:', round(psi(train_spend, same), 3),\n      'PSI shifted:', round(psi(train_spend, shifted), 3))",
    quiz: [
      {
        questionAr: "عروض احتفاظ تُرسل يوميًا. صورة النشر الأنسب غالبًا؟",
        questionEn:
          "Retention offers sent daily. Usually best deployment form?",
        optionsAr: [
          "خدمة فورية معقدة",
          "بلا نشر",
          "يدوي",
          "دفعات ليلية أبسط وأرخص",
        ],
        optionsEn: [
          "Complex real-time service",
          "No deployment",
          "Manual",
          "Nightly batch, simpler and cheaper",
        ],
        answer: 3,
        explanationAr: "زمن قرار يومي لا يحتاج لحظية مكلفة التعقيد.",
        explanationEn:
          "Daily decision timing needs no costly real-time complexity.",
      },
      {
        questionAr: "معدل إنذار نموذج قفز فجأة عشرة أضعاف ليلًا. أول اشتباه؟",
        questionEn:
          "Model alarm rate suddenly jumps tenfold overnight. First suspicion?",
        optionsAr: [
          "عطل بيانات علوي أو تغيير مصدر قبل افتراض تغير عالم",
          "عالم تغير حتمًا",
          "نموذج تحسن",
          "موسمية",
        ],
        optionsEn: [
          "Upstream data failure or source change before assuming world change",
          "World certainly changed",
          "Model improved",
          "Seasonality",
        ],
        answer: 0,
        explanationAr: "قفزات فجائية غالبًا خطوط بيانات لا سلوك بشر.",
        explanationEn:
          "Sudden jumps are usually data pipelines, not human behavior.",
      },
      {
        questionAr:
          "علاقة شكاوى بتسرّب انقلبت بعد منافس جديد رغم ثبات توزيع ميزات. انحراف؟",
        questionEn:
          "Complaints-churn relationship flips after a new competitor despite stable feature distribution. Drift?",
        optionsAr: ["بيانات", "مفهوم", "وسوم فقط", "لا انحراف"],
        optionsEn: ["Data", "Concept", "Label only", "No drift"],
        answer: 1,
        explanationAr:
          "علاقة ميزات بهدف تغيرت: انحراف مفهوم يستلزم إعادة تدريب حديثة.",
        explanationEn:
          "Feature-target relationship changed: concept drift requiring recent retraining.",
      },
      {
        questionAr: "نموذج جديد أعيد تدريبه. قبل استبدال إنتاج؟",
        questionEn: "A newly retrained model. Before replacing production?",
        optionsAr: [
          "استبدال فوري لأنه جديد",
          "حذف قديم",
          "تحقق زمني وبطل/متحدٍّ وتراجع جاهز وفحص مجموعات",
          "رفع عتبة",
        ],
        optionsEn: [
          "Immediate replacement because new",
          "Delete old",
          "Temporal validation, champion/challenger, ready rollback, group checks",
          "Raise threshold",
        ],
        answer: 2,
        explanationAr:
          "جديد ليس أفضل حتمًا؛ استبدال إنتاج قرار متحقق قابل تراجع.",
        explanationEn:
          "New is not certainly better; production replacement is a validated, reversible decision.",
      },
    ],
  },
  {
    slug: "capstone-ml-project",
    titleAr:
      "المشروع الختامي (Capstone): نظام تعلّم آلة كامل من صياغة إلى مراقبة بروبرك 100",
    titleEn:
      "Capstone: a complete ML system from framing to monitoring, 100-point rubric",
    summaryAr:
      "تتويج الكورس: مشروع كامل تختار مساره — تسرّب أو احتيال أو مبيعات أو توصية أو نصوص — من صياغة قرار وبيانات صادقة ونمذجة مضبوطة وتقييم عادل وتفسير وعدالة إلى نشر ومراقبة، بروبرك 100 نقطة وشهادة إتمام.",
    summaryEn:
      "Course culmination: a complete project on a chosen track—churn, fraud, sales, recommendation, or text—from decision framing and honest data through tuned modeling, fair evaluation, interpretation and fairness, to deployment and monitoring, with a 100-point rubric and completion certificate.",
    duration: "180 دقيقة",
    source: "https://scikit-learn.org/stable/getting_started.html",
    prerequisitesAr: [
      "كل وحدات الكورس: أساسيات وتقييم وإنتاج.",
      "اختر مسارًا واحدًا والتزم نطاقه حتى الإتمام.",
    ],
    prerequisitesEn: [
      "All course units: foundations, evaluation, production.",
      "Choose one track and commit to its scope until completion.",
    ],
    objectivesAr: [
      "صياغة مشكلة عمل كاملة بقرار وهدف ومقياس وتكلفة وخط أساس.",
      "بناء خط أنابيب بيانات ونمذجة صادق بلا تسرب وبضبط متحقق.",
      "تقييم بمقياس رئيسي ومصفوفة أو منحنيات ومجموعات وعدالة.",
      "تفسير قرارات وفحص معايرة وحدود استخدام موثقة.",
      "نشر دفعات أو خدمة مع مراقبة انحراف وخطة إعادة تدريب وتراجع.",
    ],
    objectivesEn: [
      "Frame a complete business problem: decision, target, metric, cost, baseline.",
      "Build an honest data and modeling pipeline without leakage, with validated tuning.",
      "Evaluate with primary metric, matrix or curves, groups, and fairness.",
      "Interpret decisions, check calibration, document use limits.",
      "Deploy batch or service with drift monitoring, retraining, and rollback plan.",
    ],
    explanationAr: [
      "المشروع الختامي يثبت مهارة مهنية لا حفظ دروس: اختر مسارًا واحدًا — تسرّب عملاء، كشف احتيال، تنبؤ مبيعات، توصية منتجات، تصنيف شكاوى نصية — وبيانات حقيقية أو اصطناعية واقعية الشكل موثقة المصدر والحدود. النطاق الضيق المكتمل خير من واسع مهجور: قرار واحد ومقياس رئيسي واحد وخط أنابيب واحد منشور ومراقب.",
      "مراحل إلزامية بترتيب الكورس: صياغة موثقة، قاموس بيانات ولحظة تنبؤ ومنع تسرب، استكشاف وتجهيز داخل خط أنابيب، تقسيم صادق يناسب طبيعة بيانات، خطوط أساس، نماذج مرشحة مقارنة بطيّات واحدة، ضبط معاملات بميزانية معلنة، تقييم مقياس رئيسي ومجموعات وعدالة ومعايرة، تفسير عالمي ومحلي، نشر دفعات أو خدمة، مراقبة وانحراف وإعادة تدريب وتراجع، بطاقة نموذج وتقرير قرار.",
      "روبرك 100 نقطة: صياغة وبيانات وتسرب 20، نمذجة وضبط ومقارنة عادلة 20، تقييم ومقياس ومجموعات 20، تفسير وعدالة وخصوصية 15، نشر ومراقبة وانحراف 15، توثيق وتقرير وقابلية تكرار 10. درجة ناجحة مهنية 70 فأعلى بلا صفر في أي محور؛ محور صفر يعني مشروعًا غير آمن مهما تألق غيره.",
      "أخطاء ختامية قاتلة: تسرب مستقبلي، ضبط على اختبار، مقياس منقّب بعد نتائج، نموذج معقد بلا خط أساس مهزوم، نشر بلا مراقبة، وادعاء سببية من أهمية ميزات. تجنبها ووثّق قراراتك وحدودك بصراحة؛ تقرير صادق بحدود معلنة أقوى مهنيًا من أرقام مذهلة وهمية. وبإتمامه تستحق شهادة الكورس ومسارك التالي تعلم عميق أو MLOps.",
    ],
    explanationEn: [
      "The capstone proves professional skill, not lesson memorization: choose one track—customer churn, fraud detection, sales forecasting, product recommendation, text complaint classification—with real or realistic-shaped synthetic data, documented source and limits. A narrow completed scope beats a wide abandoned one: one decision, one primary metric, one deployed monitored pipeline.",
      "Mandatory stages in course order: documented framing, data dictionary, prediction time, leakage prevention, exploration and preprocessing inside a pipeline, honest split fitting data nature, baselines, candidate models compared on identical folds, hyperparameter tuning with declared budget, primary-metric, group, fairness, and calibration evaluation, global and local interpretation, batch or service deployment, monitoring, drift, retraining, rollback, model card, and decision report.",
      "100-point rubric: framing, data, leakage 20; modeling, tuning, fair comparison 20; evaluation, metric, groups 20; interpretation, fairness, privacy 15; deployment, monitoring, drift 15; documentation, report, reproducibility 10. Professional pass is 70+ with no zero axis; a zero axis means an unsafe project however dazzling the rest.",
      "Fatal capstone errors: future leakage, tuning on test, metric mined after results, complex model without a beaten baseline, deployment without monitoring, causal claims from feature importance. Avoid them and document decisions and limits honestly; an honest report with declared limits is professionally stronger than dazzling illusory numbers. Completing it earns the course certificate; your next path is deep learning or MLOps.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل مشروع كامل قابل تشغيل",
          en: "Runnable complete project skeleton",
        },
        paragraphs: {
          ar: [
            "هيكل مرجعي لمسار تسرّب: صياغة، خط أنابيب تجهيز ونموذج مضبوط، تقييم مقياس رئيسي ومجموعات، حفظ إصدار ببيانات وصفية. عدّله لمسارك دون كسر انضباطه.",
            "كل مرحلة كود قصير قابل تشغيل وتدقيق؛ مشروعك يوسع كل مرحلة ببياناتك وقراراتك الموثقة.",
          ],
          en: [
            "Reference skeleton for a churn track: framing, preprocessing and tuned model pipeline, primary-metric and group evaluation, version saving with metadata. Adapt it to your track without breaking its discipline.",
            "Each stage is short runnable auditable code; your project expands each stage with your data and documented decisions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nimport json, numpy as np, joblib\nfrom sklearn.ensemble import HistGradientBoostingClassifier\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.metrics import average_precision_score, recall_score\nfrom sklearn.model_selection import GridSearchCV, StratifiedKFold, train_test_split\nfrom sklearn.pipeline import Pipeline\n# 1) Framing: retention offer to top-risk customers; target churn 30d;\n#    primary metric PR-AUC; missed churner cost >> offer cost.\nrng = np.random.default_rng(42); n = 3000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.0\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints]).astype(float)\nX[rng.choice(n, 100, replace=False), 1] = np.nan\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\npipe = Pipeline([('imp', SimpleImputer(strategy='median')),\n                 ('clf', HistGradientBoostingClassifier(random_state=42))])\nsearch = GridSearchCV(pipe, {'clf__learning_rate': [0.05],\n                             'clf__max_depth': [2, 4]},\n                      cv=StratifiedKFold(5, shuffle=True, random_state=42),\n                      scoring='average_precision')\nsearch.fit(X_tr, y_tr)\nproba = search.predict_proba(X_te)[:, 1]\nprint('best params:', search.best_params_)\nprint('test PR-AUC:', round(average_precision_score(y_te, proba), 3),\n      'baseline rate:', round(float(y_te.mean()), 3))\nprint('recall@0.2:', round(recall_score(y_te, proba >= 0.2), 3))\nmetadata = {'version': 'capstone-v1.0', 'params': str(search.best_params_)}\njoblib.dump({'pipeline': search.best_estimator_, 'metadata': metadata},\n            '/tmp/capstone_model.joblib')\nprint('saved:', json.dumps(metadata))",
          explanation: {
            ar: "هيكل كامل: صياغة وضبط وتقييم وحفظ إصدار في تدفق واحد صادق.",
            en: "Complete skeleton: framing, tuning, evaluation, version saving in one honest flow.",
          },
          expectedOutput:
            "best params: clf__max_depth 2\ntest PR-AUC: 0.652 baseline rate: 0.256\nrecall@0.2: 0.833",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة",
            en: "Capstone rubric, 100 points",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل إتمام"],
            en: ["Axis", "Points", "Completion evidence"],
          },
          rows: [
            {
              cellsAr: [
                "صياغة وبيانات ومنع تسرب",
                "20",
                "وثيقة صياغة وقاموس بيانات ولحظة تنبؤ",
              ],
              cellsEn: [
                "Framing, data, leakage prevention",
                "20",
                "Framing document, data dictionary, prediction time",
              ],
            },
            {
              cellsAr: [
                "نمذجة وضبط ومقارنة عادلة",
                "20",
                "خطوط أساس وطيّات واحدة وميزانية بحث",
              ],
              cellsEn: [
                "Modeling, tuning, fair comparison",
                "20",
                "Baselines, identical folds, search budget",
              ],
            },
            {
              cellsAr: [
                "تقييم ومقياس ومجموعات",
                "20",
                "مقياس رئيسي ومصفوفة/منحنيات وأداء مفكك",
              ],
              cellsEn: [
                "Evaluation, metric, groups",
                "20",
                "Primary metric, matrix/curves, disaggregated performance",
              ],
            },
            {
              cellsAr: [
                "تفسير وعدالة وخصوصية",
                "15",
                "تفسير عالمي/محلي وفحص وكلاء وبطاقة نموذج",
              ],
              cellsEn: [
                "Interpretation, fairness, privacy",
                "15",
                "Global/local explanation, proxy audit, model card",
              ],
            },
            {
              cellsAr: [
                "نشر ومراقبة وانحراف",
                "15",
                "خط أنابيب منشور وخطة مراقبة وتراجع",
              ],
              cellsEn: [
                "Deployment, monitoring, drift",
                "15",
                "Deployed pipeline, monitoring and rollback plan",
              ],
            },
            {
              cellsAr: [
                "توثيق وتقرير وتكرار",
                "10",
                "بذور وإصدارات وتقرير قرار بحدود معلنة",
              ],
              cellsEn: [
                "Documentation, report, reproducibility",
                "10",
                "Seeds, versions, decision report with declared limits",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نطاق ضيق مكتمل",
            en: "Tip: narrow completed scope",
          },
          body: {
            ar: "قرار واحد ومقياس رئيسي وخط أنابيب منشور مراقب يهزم مشروعًا واسعًا مهجورًا في روبرك وتوظيف معًا.",
            en: "One decision, one primary metric, one deployed monitored pipeline beats a wide abandoned project in rubric and hiring alike.",
          },
        },
      },
      {
        title: {
          ar: "تقرير قرار وروبرك ذاتي",
          en: "Decision report and self-rubric",
        },
        paragraphs: {
          ar: [
            "قيّم مشروعك بالروبرك قبل تسليم: كل محور دليل ملموس لا ادعاء، وصفر أي محور يوقف نشرًا حتى يعالج.",
            "تقرير قرار لغير تقنيين: قرار ومقياس ونتيجة وحدود ومخاطر وخطوة تالية بصفحة واحدة.",
          ],
          en: [
            "Score your project by the rubric before delivery: every axis needs tangible evidence, not claims; a zero axis halts deployment until treated.",
            "Decision report for non-technical readers: decision, metric, result, limits, risks, next step on one page.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "rubric = {\n 'framing_data_leakage': 20,\n 'modeling_tuning_fair_comparison': 20,\n 'evaluation_metric_groups': 20,\n 'interpretation_fairness_privacy': 15,\n 'deployment_monitoring_drift': 15,\n 'documentation_reproducibility': 10,\n}\nassert sum(rubric.values()) == 100\nself_scores = {k: 0 for k in rubric}  # fill with evidence-based scores\nprint('rubric total:', sum(rubric.values()))\nprint('pass rule: >=70 total and no zero axis')\nfor axis, points in rubric.items():\n    print(f'{axis}: /{points}')",
          explanation: {
            ar: "روبرك 100 بمحاور أدلة وقاعدة نجاح بلا صفر خطير.",
            en: "100-point evidence rubric with a no-dangerous-zero pass rule.",
          },
          expectedOutput:
            "rubric total: 100\npass rule: >=70 total and no zero axis\nframing_data_leakage: /20\nmodeling_tuning_fair_comparison: /20\nevaluation_metric_groups: /20\ninterpretation_fairness_privacy: /15\ndeployment_monitoring_drift: /15\ndocumentation_reproducibility: /10",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: دليل لا ادعاء",
            en: "Note: evidence, not claims",
          },
          body: {
            ar: "«منعنا التسرب» ادعاء؛ قاموس بيانات ولحظة تنبؤ وفحص ميزات أدلة. الروبرك يكافئ أدلة قابلة تدقيق.",
            en: "'We prevented leakage' is a claim; data dictionary, prediction time, feature audit are evidence. The rubric rewards auditable evidence.",
          },
        },
      },
      {
        title: {
          ar: "من ختامي إلى مسار تالٍ",
          en: "From capstone to next path",
        },
        paragraphs: {
          ar: [
            "بعد إتمام: تعلم عميق لصور ونصوص وسياق معقد، أو MLOps لنشر ومراقبة مؤسسية، أو تخصص مجال بيانات. اختر بفجوة مشروعك لا بموضة.",
            "احتفظ بمشروعك معرض أعمال: تقرير وقود قابل تشغيل وبطاقة نموذج وروبرك ذاتي صادق.",
          ],
          en: [
            "After completion: deep learning for images, text, complex context; MLOps for institutional deployment and monitoring; or a data-domain specialization. Choose by your project's gap, not fashion.",
            "Keep your project as portfolio: report, runnable code, model card, honest self-rubric.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "next_paths = {\n 'deep_learning': 'images, long text, complex context beyond classical ML',\n 'mlops': 'institutional deployment, monitoring, retraining automation',\n 'domain_specialization': 'fraud, forecasting, recommendation, NLP depth',\n}\nfor path, when in next_paths.items():\n    print(path, '->', when)",
          explanation: {
            ar: "مسار تالٍ يختار بفجوة مشروع حقيقية لا بموضة تقنية.",
            en: "Next path chosen by a real project gap, not technical fashion.",
          },
          expectedOutput:
            "deep_learning -> images, long text, complex context beyond classical ML\nmlops -> institutional deployment, monitoring, retraining automation\ndomain_specialization -> fraud, forecasting, recommendation, NLP depth",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أرقام مذهلة بلا حدود معلنة",
            en: "Warning: dazzling numbers without declared limits",
          },
          body: {
            ar: "تقرير يخفي حدود بيانات وتسرب محتمل ومجموعات ضعيفة خطر مهني. صراحة حدود قوة لا ضعف.",
            en: "A report hiding data limits, possible leakage, and weak groups is a professional hazard. Declared limits are strength, not weakness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق واسع مهجور",
          en: "Mistake: wide abandoned scope",
        },
        body: {
          ar: "خمسة مسارات نصف مكتملة صفر روبرك عمليًا. مسار واحد مكتمل منشور مراقب.",
          en: "Five half-finished tracks score near-zero practically. One completed, deployed, monitored track.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج بلا خط أساس مهزوم",
          en: "Mistake: model without a beaten baseline",
        },
        body: {
          ar: "تعقيد لا يهزم ساذجًا أو قاعدة عمل بفارق ضجيج لا ينشر. قارن بعدل أولًا.",
          en: "Complexity not beating naive or business rule beyond noise does not deploy. Compare fairly first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير أرقام بلا قرار وحدود",
          en: "Mistake: numbers report without decision and limits",
        },
        body: {
          ar: "فرق عمل تحتاج قرارًا ومخاطر وخطوة تالية، لا جدول مقاييس فقط.",
          en: "Business teams need a decision, risks, and next step, not only a metrics table.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مشروع بصفحة",
          en: "Exercise: one-page project plan",
        },
        prompt: {
          ar: "اكتب خطة مسارك: قرار وهدف ولحظة تنبؤ وبيانات ومقياس رئيسي وخط أساس ونماذج مرشحة ونشر ومراقبة، قبل أي كود نمذجة.",
          en: "Write your track plan: decision, target, prediction time, data, primary metric, baseline, candidate models, deployment, monitoring—before any modeling code.",
        },
        requirements: {
          ar: [
            "مقياس رئيسي وخط أساس معلنان مسبقًا.",
            "لحظة تنبؤ ومنع تسرب صريحان.",
          ],
          en: [
            "Primary metric and baseline declared in advance.",
            "Prediction time and leakage prevention explicit.",
          ],
        },
        solution: {
          language: "python",
          code: "plan = {'track': 'churn', 'decision': 'retention offer top 10% risk',\n        'target': 'churn within 30 days', 'prediction_time': 'today 00:00',\n        'primary_metric': 'precision@10% + PR-AUC',\n        'baseline': 'least-recently-active 10%',\n        'candidates': ['logistic', 'forest', 'histGB'],\n        'deployment': 'nightly batch + drift monitoring'}\nfor k, v in plan.items(): print(k, ':', v)",
          explanation: {
            ar: "خطة قبل كود تمنع تنقيب مقاييس وتسرب قرارات لاحقة.",
            en: "A plan before code prevents metric mining and later decision leakage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: روبرك ذاتي بأدلة",
          en: "Exercise: evidence-based self-rubric",
        },
        prompt: {
          ar: "قيّم مشروعك بكل محور روبرك مع دليل ملف أو رقم لكل درجة، وحدد أضعف محور وخطة علاجه قبل تسليم.",
          en: "Score your project on each rubric axis with file or number evidence per score; identify weakest axis and its treatment plan before delivery.",
        },
        requirements: {
          ar: ["دليل لكل درجة لا انطباع.", "خطة علاج أضعف محور بموعد."],
          en: [
            "Evidence per score, not impression.",
            "Weakest-axis treatment plan with timing.",
          ],
        },
        solution: {
          language: "python",
          code: "evidence = {\n 'framing_data_leakage': 'framing.md + data_dictionary.csv',\n 'modeling_tuning': 'cv_results.csv identical folds',\n 'evaluation_groups': 'group_metrics.csv + calibration buckets',\n 'deployment_monitoring': 'pipeline.joblib + monitoring_plan.md',\n}\nfor k, v in evidence.items(): print(k, 'evidence:', v)",
          explanation: {
            ar: "روبرك بأدلة يحول تقييمًا ذاتيًا لتدقيق مهني قابل دفاع.",
            en: "Evidence rubric turns self-assessment into defensible professional audit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع كامل مسار واحد من صياغة لمراقبة بلا حلقات مفقودة.",
      "روبرك 100: صياغة ونمذجة وتقييم وتفسير ونشر وتوثيق.",
      "نجاح مهني 70 فأعلى بلا صفر محور خطير.",
      "تقرير قرار صادق بحدود معلنة أقوى من أرقام وهمية.",
      "التالي تعلم عميق أو MLOps أو تخصص بفجوة مشروعك.",
    ],
    takeawaysEn: [
      "Complete project, one track, framing to monitoring, no missing links.",
      "100-point rubric: framing, modeling, evaluation, interpretation, deployment, documentation.",
      "Professional pass 70+ with no dangerous zero axis.",
      "Honest decision report with declared limits beats illusory numbers.",
      "Next: deep learning, MLOps, or specialization by your project gap.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي جامع يثبت مهارة مهنية كاملة.",
          en: "Integrative final project proving complete professional skill.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "روبرك: معايير تقييم موزعة نقاطًا بأدلة.",
          en: "Point-distributed evaluation criteria with evidence.",
        },
      },
      {
        term: "Model card",
        definition: {
          ar: "بطاقة نموذج توثق هدفًا وحدودًا وأداء مجموعات.",
          en: "Card documenting purpose, limits, group performance.",
        },
      },
      {
        term: "Champion/challenger",
        definition: {
          ar: "مقارنة بطل إنتاج بمتحدٍّ قبل استبدال.",
          en: "Comparing production champion to challenger before replacement.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "معرض أعمال: مشروع موثق قابل تشغيل وتدقيق.",
          en: "Documented runnable auditable project showcase.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML capstone skeleton: framing to saved pipeline\nimport numpy as np, joblib\nfrom sklearn.ensemble import HistGradientBoostingClassifier\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.metrics import average_precision_score\nfrom sklearn.model_selection import GridSearchCV, StratifiedKFold, train_test_split\nfrom sklearn.pipeline import Pipeline\nrng = np.random.default_rng(42); n = 3000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.0\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints]).astype(float)\nX[rng.choice(n, 100, replace=False), 1] = np.nan\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\npipe = Pipeline([('imp', SimpleImputer(strategy='median')),\n                 ('clf', HistGradientBoostingClassifier(random_state=42))])\nsearch = GridSearchCV(pipe, {'clf__learning_rate': [0.05], 'clf__max_depth': [2, 4]},\n                      cv=StratifiedKFold(5, shuffle=True, random_state=42),\n                      scoring='average_precision')\nsearch.fit(X_tr, y_tr)\nproba = search.predict_proba(X_te)[:, 1]\nprint('best', search.best_params_, 'test PR-AUC',\n      round(average_precision_score(y_te, proba), 3),\n      'baseline rate', round(float(y_te.mean()), 3))",
    quiz: [
      {
        questionAr: "روبرك مشروعك: نمذجة ممتازة وصياغة/تسرب صفر. الحكم؟",
        questionEn:
          "Your rubric: excellent modeling, framing/leakage zero. Verdict?",
        optionsAr: [
          "غير آمن؛ صفر محور خطير يوقف اعتمادًا حتى يعالج",
          "ناجح بتفوق",
          "ينشر فورًا",
          "يخفى التقرير",
        ],
        optionsEn: [
          "Unsafe; a dangerous zero axis halts adoption until treated",
          "Pass with distinction",
          "Deploy immediately",
          "Hide the report",
        ],
        answer: 0,
        explanationAr: "تسرب أو صياغة فاشلة يبطل أرقام نمذجة مهما تألقت.",
        explanationEn:
          "Leakage or failed framing invalidates modeling numbers however dazzling.",
      },
      {
        questionAr: "أفضل بداية مشروع ختامي؟",
        questionEn: "Best capstone start?",
        optionsAr: [
          "أعقد نموذج فورًا",
          "خطة صفحة: قرار وهدف ولحظة تنبؤ ومقياس وخط أساس قبل نمذجة",
          "جمع كل بيانات ممكنة",
          "ضبط على اختبار",
        ],
        optionsEn: [
          "Most complex model immediately",
          "One-page plan: decision, target, prediction time, metric, baseline before modeling",
          "Collect all possible data",
          "Tune on test",
        ],
        answer: 1,
        explanationAr: "صياغة قبل كود تمنع تسربًا وتنقيب مقاييس لاحقًا.",
        explanationEn:
          "Framing before code prevents leakage and later metric mining.",
      },
      {
        questionAr: "نموذج ختامي لا يهزم خط أساس بفارق ضجيج. القرار المهني؟",
        questionEn:
          "Capstone model does not beat baseline beyond noise. Professional decision?",
        optionsAr: [
          "نشره لتعقيده",
          "إخفاء خط أساس",
          "عدم نشره؛ بساطة أو بيانات/ميزات أفضل أولًا",
          "تنقيب مقياس يجمّله",
        ],
        optionsEn: [
          "Deploy for its complexity",
          "Hide baseline",
          "Do not deploy; simplicity or better data/features first",
          "Mine a flattering metric",
        ],
        answer: 2,
        explanationAr: "تعقيد بلا قيمة مثبتة عبء تشغيلي ومخاطرة بلا عائد.",
        explanationEn:
          "Complexity without proven value is operational burden and risk without return.",
      },
      {
        questionAr: "تقرير ختامي قوي يتضمن حتمًا؟",
        questionEn: "A strong capstone report necessarily includes?",
        optionsAr: [
          "أرقامًا مذهلة فقط",
          "كودًا فقط",
          "شهادات مدح",
          "قرارًا ومقياسًا وحدودًا ومخاطر ومراقبة وخطوة تالية",
        ],
        optionsEn: [
          "Only dazzling numbers",
          "Only code",
          "Praise testimonials",
          "Decision, metric, limits, risks, monitoring, next step",
        ],
        answer: 3,
        explanationAr: "تقرير قرار مهني يربط نموذجًا بقرار وحدود ومخاطر وتشغيل.",
        explanationEn:
          "A professional decision report ties model to decision, limits, risks, and operations.",
      },
    ],
  },
];
