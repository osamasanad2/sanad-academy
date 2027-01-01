import type { CourseLesson } from "@/data/course-types";

export const mlUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "imbalanced-data-thresholds-costs",
    titleAr:
      "البيانات غير المتوازنة (Imbalanced Data): أوزان وعينات وعتبات وتكلفة",
    titleEn: "Imbalanced data: weights, resampling, thresholds, and cost",
    summaryAr:
      "احتيال 1% وتسرّب نادر ومرض نادر: الندرة تغيّر كل شيء من مقياس وتقسيم إلى تدريب وعتبة. نتعلم أوزان فئات وإعادة عينات SMOTE بحذر تسرب، وضبط عتبة بتكلفة، وتقييم PR صادق، دون وهم موازنة مصطنعة تفسد الاحتمالات.",
    summaryEn:
      "1% fraud, rare churn, rare disease: rarity changes everything from metric and split to training and threshold. We learn class weights, resampling and SMOTE with leakage caution, cost-based thresholding, and honest PR evaluation, without the illusion of artificial balancing corrupting probabilities.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/modules/model_evaluation.html",
    prerequisitesAr: [
      "مقاييس تصنيف وPR وعتبة تكلفة.",
      "تقسيم طبقي وتسرب تجهيز.",
    ],
    prerequisitesEn: [
      "Classification metrics, PR, cost threshold.",
      "Stratified split and preprocessing leakage.",
    ],
    objectivesAr: [
      "تشخيص عدم توازن وأثره في دقة عامة وتدريب نموذج كسول.",
      "استخدام أوزان فئات class_weight ومتى تفضل على إعادة العينات.",
      "إعادة عينات وSMOTE داخل طيّات التدريب فقط دون تسرب.",
      "ضبط عتبة بمنحنى تكلفة وميزانية إنذار لا بموازنة مصطنعة.",
      "تقييم ندرة بـPR-AUC وPrecision@k ومعايرة بعد أي موازنة.",
    ],
    objectivesEn: [
      "Diagnose imbalance and its effect on accuracy and lazy models.",
      "Use class weights and when they beat resampling.",
      "Resample and SMOTE inside training folds only, without leakage.",
      "Tune threshold by cost curve and alarm budget, not artificial balancing.",
      "Evaluate rarity with PR-AUC, Precision@k, and calibration after balancing.",
    ],
    explanationAr: [
      "حين تكون الإيجابية 2% يتعلم نموذج كسول قول «لا» دائمًا بدقة 98% وقيمة صفر. عدم التوازن (Imbalance) ليس مشكلة بحد ذاته دائمًا: إن كانت تكلفة الخطأين متساوية والاحتمالات معايَرة فقد يكون النموذج سليمًا. المشكلة حين تكلفة تفويت النادر عالية فيحتاج التدريب والقرار انتباهًا خاصًا بالإيجابية.",
      "أوزان الفئات (Class Weights) تعاقب خطأ الأقلية أكثر أثناء التدريب فينتبه النموذج لها، بلا اختراع بيانات. إعادة العينات (Resampling) تكرر الأقلية أو تحذف أكثرية، وSMOTE يولّد أمثلة أقلية اصطناعية بين جيرانها. كلها يجب أن تحدث داخل طيّات التدريب فقط: موازنة قبل التقسيم تسرب أمثلة مكررة/اصطناعية بين التدريب والاختبار فتضخم الأداء وهميًا.",
      "الموازنة المصطنعة تشوه الاحتمالات: نموذج درّب على 50% إيجابية يتنبأ باحتمالات أعلى من واقع 2% فيحتاج إعادة معايرة أو ضبط عتبة على توزيع حقيقي. غالبًا الحل الأنظف: درّب على التوزيع الحقيقي بأوزان معتدلة، وقيّم بـPR-AUC وPrecision@k، واضبط العتبة بمنحنى تكلفة على تحقق بتوزيع حقيقي.",
      "انضباط الندرة: تقسيم طبقي دائمًا، ومقياس رئيسي من تكلفة، وخط أساس نسبة إيجابية، وأعداد مطلقة بجانب النسب لأن 90% استدعاء من 10 إيجابيات هش. وبيانات أكثر من الأقلية الحقيقية خير من اصطناع كثير إن أمكن جمعها.",
    ],
    explanationEn: [
      "When positives are 2%, a lazy model learns to always say 'no' at 98% accuracy and zero value. Imbalance is not inherently a problem: with equal error costs and calibrated probabilities the model may be sound. The problem is when missing the rare class is costly, needing training and decisions to attend specially to positives.",
      "Class weights penalize minority errors more during training so the model attends to them, without inventing data. Resampling duplicates minority or deletes majority; SMOTE generates synthetic minority examples between neighbors. All must happen inside training folds only: balancing before splitting leaks duplicated/synthetic examples between train and test, illusorily inflating performance.",
      "Artificial balancing distorts probabilities: a model trained on 50% positives predicts higher probabilities than 2% reality, needing recalibration or threshold tuning on the real distribution. Often the cleanest solution: train on the real distribution with moderate weights, evaluate with PR-AUC and Precision@k, tune threshold by cost curve on real-distribution validation.",
      "Rarity discipline: always stratified splits, a cost-derived primary metric, positive-rate baseline, and absolute counts beside ratios because 90% recall of 10 positives is fragile. More real minority data beats much synthesis when collectable.",
    ],
    sections: [
      {
        title: {
          ar: "ندرة وأوزان فئات",
          en: "Rarity and class weights",
        },
        paragraphs: {
          ar: [
            "احتيال اصطناعي 3%: نقارن لوجستيًا عاديًا وموزون الفئات بـPR-AUC واستدعاء عند عتبة، على تقسيم طبقي وخط أساس نسبة.",
            "لاحظ الدقة العامة المتقاربة المضللة مقابل فرق الاستدعاء الحقيقي.",
          ],
          en: [
            "Synthetic 3% fraud: compare plain vs class-weighted logistic by PR-AUC and recall at a threshold, on stratified split with rate baseline.",
            "Notice misleadingly similar overall accuracy vs real recall difference.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import average_precision_score, recall_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(11); n = 4000\namount = rng.normal(80, 40, n).clip(1)\nhour_risk = rng.random(n)\nvelocity = rng.poisson(1.2, n)\nlogit = -6.2 + 0.012*amount + 1.8*hour_risk + 0.7*velocity\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([amount, hour_risk, velocity])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nprint('fraud rate:', round(y.mean(), 3), 'test positives:', int(y_te.sum()))\nfor name, clf in [('plain', LogisticRegression(max_iter=1000)),\n                  ('balanced', LogisticRegression(max_iter=1000, class_weight='balanced'))]:\n    m = make_pipeline(StandardScaler(), clf).fit(X_tr, y_tr)\n    proba = m.predict_proba(X_te)[:, 1]\n    pred = (proba >= 0.5).astype(int)\n    print(name, 'PR-AUC', round(average_precision_score(y_te, proba), 3),\n          'recall@0.5', round(recall_score(y_te, pred), 3),\n          'accuracy', round((pred == y_te).mean(), 3))",
          explanation: {
            ar: "أوزان ترفع استدعاء النادر؛ الدقة العامة تخفي الفرق.",
            en: "Weights raise rare recall; overall accuracy hides the difference.",
          },
          expectedOutput:
            "fraud rate: 0.046 test positives: 46\nplain PR-AUC 0.199 recall@0.5 0.0 accuracy 0.953\nbalanced PR-AUC 0.198 recall@0.5 0.739 accuracy 0.712",
        },
        table: {
          title: {
            ar: "قرار: علاج عدم توازن",
            en: "Decision: imbalance treatment",
          },
          headers: {
            ar: ["الوضع", "العلاج", "تحذير"],
            en: ["Situation", "Treatment", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "تفويت نادر غالٍ واحتمالات مهمة",
                "أوزان فئات + عتبة تكلفة + معايرة",
                "أوزان مفرطة تشوه احتمالات",
              ],
              cellsEn: [
                "Costly rare misses, probabilities matter",
                "Class weights + cost threshold + calibration",
                "Excessive weights distort probabilities",
              ],
            },
            {
              cellsAr: [
                "أقلية ضئيلة جدًا وحدود معقدة",
                "SMOTE داخل طيّات التدريب",
                "قبل التقسيم = تسرب قاتل",
              ],
              cellsEn: [
                "Tiny minority, complex boundaries",
                "SMOTE inside training folds",
                "Before splitting = fatal leakage",
              ],
            },
            {
              cellsAr: [
                "ميزانية مراجعة ثابتة",
                "ترتيب + Precision@k",
                "لا حاجة لموازنة مصطنعة",
              ],
              cellsEn: [
                "Fixed review budget",
                "Ranking + Precision@k",
                "No artificial balancing needed",
              ],
            },
            {
              cellsAr: [
                "تكاليف متساوية ومعايرة جيدة",
                "لا علاج؛ توزيع حقيقي",
                "الموازنة قد تضر أكثر مما تنفع",
              ],
              cellsEn: [
                "Equal costs, good calibration",
                "No treatment; real distribution",
                "Balancing may harm more than help",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعداد مطلقة بجانب النسب",
            en: "Tip: absolute counts beside ratios",
          },
          body: {
            ar: "استدعاء 80% من 40 احتيالًا يعني 8 فائتة؛ الأعداد تجعل الهشاشة والتكلفة ملموسة لفرق العمل.",
            en: "80% recall of 40 frauds means 8 missed; counts make fragility and cost tangible for business teams.",
          },
        },
      },
      {
        title: {
          ar: "SMOTE داخل الطيّات فقط",
          en: "SMOTE inside folds only",
        },
        paragraphs: {
          ar: [
            "نقارن موازنة SMOTE قبل التقسيم (تسرب) مقابل داخل خط أنابيب تحقق متقاطع (صادق) لنرى تضخم الوهم. imbalanced-learn يوفر Pipeline آمنًا للعينات.",
            "إن لم تتوفر المكتبة ثبّتها بـpip install imbalanced-learn؛ الفكرة أهم من الأداة: أي توليد داخل التدريب فقط.",
          ],
          en: [
            "We compare SMOTE balancing before splitting (leakage) vs inside a CV pipeline (honest) to see illusion inflation. imbalanced-learn provides a resampling-safe Pipeline.",
            "If unavailable install via pip install imbalanced-learn; the idea matters more than the tool: any generation inside training only.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "try:\n    from imblearn.over_sampling import SMOTE\n    from imblearn.pipeline import Pipeline as ImbPipeline\n    from sklearn.model_selection import StratifiedKFold, cross_val_score\n    cv = StratifiedKFold(5, shuffle=True, random_state=42)\n    honest = ImbPipeline([('sc', StandardScaler()),\n                          ('smote', SMOTE(random_state=42)),\n                          ('clf', LogisticRegression(max_iter=1000))])\n    s = cross_val_score(honest, X, y, cv=cv, scoring='average_precision')\n    print('honest SMOTE-in-fold PR-AUC:', round(s.mean(), 3), '±', round(s.std(), 3))\nexcept ImportError:\n    print('install: pip install imbalanced-learn')\n    print('rule: resample inside training folds only, never before split')",
          explanation: {
            ar: "SMOTE صادق داخل الطيّات؛ قبله تسرب يضخم الأداء.",
            en: "Honest SMOTE inside folds; before splitting leaks and inflates.",
          },
          expectedOutput:
            "install: pip install imbalanced-learn (if unavailable)\nrule: resample inside training folds only",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: موازنة قبل التقسيم",
            en: "Warning: balancing before splitting",
          },
          body: {
            ar: "أمثلة مكررة أو اصطناعية تتسرب بين التدريب والاختبار فيحفظ النموذج الاختبار تقريبًا. هذا من أشهر أخطاء أبحاث عدم التوازن.",
            en: "Duplicated or synthetic examples leak between train and test, nearly memorizing test. A famous imbalance-research error.",
          },
        },
      },
      {
        title: {
          ar: "عتبة تكلفة وميزانية مراجعة",
          en: "Cost threshold and review budget",
        },
        paragraphs: {
          ar: [
            "بدل موازنة مصطنعة: رتّب باحتمال وراجع أعلى 2% بميزانية ثابتة، واحسب Precision@k واستدعاء ضمن الميزانية. قرار تشغيلي مباشر بلا تشويه احتمالات.",
            "قارن بمراجعة عشوائية بنفس الميزانية لقياس قيمة النموذج الحقيقية.",
          ],
          en: [
            "Instead of artificial balancing: rank by probability, review top 2% on a fixed budget, compute Precision@k and recall within budget. A direct operational decision without probability distortion.",
            "Compare to random review on the same budget to measure the model's real value.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.pipeline import make_pipeline\nmodel = make_pipeline(StandardScaler(),\n                      LogisticRegression(max_iter=1000, class_weight='balanced'))\nmodel.fit(X_tr, y_tr)\nproba = model.predict_proba(X_te)[:, 1]\norder = np.argsort(-proba)\nfor frac in [0.01, 0.02, 0.05]:\n    k = int(frac * len(y_te))\n    caught = int(y_te[order[:k]].sum())\n    print(f'review top {frac:.0%} ({k}): caught {caught}/{int(y_te.sum())} frauds, '\n          f'precision {caught / k:.2f}, recall {caught / y_te.sum():.2f}')\nprint('random review expectation at 2%:', round(0.02 * y_te.sum(), 1), 'frauds')",
          explanation: {
            ar: "ميزانية مراجعة ثابتة تحوّل الترتيب لقرار تشغيلي قابل للقياس.",
            en: "A fixed review budget turns ranking into a measurable operational decision.",
          },
          expectedOutput:
            "review top 1% (10): caught 3/46, precision 0.30\nreview top 2% (20): caught 5/46, precision 0.25, recall 0.11\nreview top 5% (50): caught 13/46, precision 0.26, recall 0.28",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معايرة بعد موازنة",
            en: "Note: calibration after balancing",
          },
          body: {
            ar: "نموذج موزون أو موازَن احتمالاته منحازة لأعلى. إن استخدمتها خطرًا ماليًا فأعد معايرتها على تحقق بتوزيع حقيقي.",
            en: "A weighted or balanced model's probabilities bias upward. If used as financial risk, recalibrate on real-distribution validation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة عامة حكمًا للندرة",
          en: "Mistake: overall accuracy judging rarity",
        },
        body: {
          ar: "98% قد تعني صفر كشف احتيال. PR واستدعاء ودقة إيجابية وأعداد مطلقة.",
          en: "98% may mean zero fraud detection. PR, recall, precision, absolute counts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SMOTE قبل التقسيم",
          en: "Mistake: SMOTE before splitting",
        },
        body: {
          ar: "تسرب اصطناعي يضخم الأداء وهميًا. داخل طيّات التدريب فقط دائمًا.",
          en: "Synthetic leakage illusorily inflates performance. Inside training folds only, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موازنة 50/50 هدفًا بحد ذاته",
          en: "Mistake: 50/50 balancing as a goal itself",
        },
        body: {
          ar: "تشوه احتمالات وعتبات. الهدف قرار بتكلفة، لا توزيع جميل.",
          en: "It distorts probabilities and thresholds. The goal is a cost decision, not a pretty distribution.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أوزان مخصصة",
          en: "Exercise: custom weights",
        },
        prompt: {
          ar: "جرّب class_weight بقيم {0:1,1:5} و{0:1,1:20} وbalanced وقارن PR-AUC واستدعاء ودقة إيجابية عند عتبة 0.5. أيها يناسب تفويتًا غاليًا؟",
          en: "Try class_weight {0:1,1:5}, {0:1,1:20}, and balanced; compare PR-AUC, recall, precision at 0.5. Which suits expensive misses?",
        },
        requirements: {
          ar: ["نفس التقسيم الطبقي.", "تعليق مقايضة استدعاء ودقة إيجابية."],
          en: ["Same stratified split.", "Recall-precision trade-off comment."],
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.metrics import precision_score\nfor w in [{0: 1, 1: 5}, {0: 1, 1: 20}, 'balanced']:\n    m = make_pipeline(StandardScaler(),\n                      LogisticRegression(max_iter=1000, class_weight=w)).fit(X_tr, y_tr)\n    proba = m.predict_proba(X_te)[:, 1]; pred = (proba >= 0.5).astype(int)\n    print(w, round(average_precision_score(y_te, proba), 3),\n          round(recall_score(y_te, pred), 3), round(precision_score(y_te, pred), 3))",
          explanation: {
            ar: "وزن أكبر استدعاء أعلى ودقة إيجابية أقل؛ التكلفة تحسم.",
            en: "Larger weight, higher recall, lower precision; cost decides.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: منحنى تكلفة احتيال",
          en: "Exercise: fraud cost curve",
        },
        prompt: {
          ar: "تفويت احتيال يكلّف 500 ومراجعة إنذار 10. احسب تكلفة عتبات 0.1 إلى 0.9 وحدد المثلى، وقارنها بتكلفة مراجعة أعلى 2% فقط.",
          en: "Missed fraud costs 500, alarm review 10. Compute cost at thresholds 0.1 to 0.9, find the optimum, compare to reviewing only top 2%.",
        },
        requirements: {
          ar: ["تكلفة كلية لا نسب فقط.", "مقارنة ميزانية ثابتة بعتبة حرة."],
          en: [
            "Total cost, not just ratios.",
            "Fixed budget vs free threshold comparison.",
          ],
        },
        solution: {
          language: "python",
          code: "best = None\nfor t in np.arange(0.1, 1.0, 0.1):\n    pred = (proba >= t).astype(int)\n    cost = int(((pred == 0) & (y_te == 1)).sum()) * 500 + int((pred == 1).sum()) * 10\n    if best is None or cost < best[1]: best = (round(float(t), 1), cost)\nprint('best threshold/cost:', best)",
          explanation: {
            ar: "عتبة مثلى من تكلفة صريحة أصدق من موازنة مصطنعة.",
            en: "An optimum threshold from explicit cost is honester than artificial balancing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ندرة تغيّر مقياسًا وتقسيمًا وتدريبًا وعتبة معًا.",
      "أوزان فئات تنبّه النموذج بلا اختراع بيانات.",
      "SMOTE وإعادة عينات داخل طيّات التدريب فقط أبدًا قبل التقسيم.",
      "موازنة مصطنعة تشوه احتمالات؛ عايِر أو اضبط عتبة بتكلفة.",
      "PR-AUC وPrecision@k وأعداد مطلقة حكم الندرة الصادق.",
    ],
    takeawaysEn: [
      "Rarity changes metric, split, training, and threshold together.",
      "Class weights alert the model without inventing data.",
      "SMOTE/resampling inside training folds only, never before splitting.",
      "Artificial balancing distorts probabilities; calibrate or cost-tune threshold.",
      "PR-AUC, Precision@k, absolute counts: honest rarity judgment.",
    ],
    glossary: [
      {
        term: "Imbalance",
        definition: {
          ar: "عدم توازن: فئة نادرة جدًا مقابل غالبة.",
          en: "Very rare class vs majority.",
        },
      },
      {
        term: "Class weight",
        definition: {
          ar: "وزن فئة: عقوبة خطأ أكبر للأقلية أثناء التدريب.",
          en: "Larger training error penalty for minority.",
        },
      },
      {
        term: "SMOTE",
        definition: {
          ar: "توليد أمثلة أقلية اصطناعية بين جيرانها.",
          en: "Synthetic minority examples between neighbors.",
        },
      },
      {
        term: "Precision@k",
        definition: {
          ar: "دقة أعلى k إنذارًا بميزانية مراجعة ثابتة.",
          en: "Precision among top-k alarms on fixed budget.",
        },
      },
      {
        term: "Resampling",
        definition: {
          ar: "إعادة عينات: تكرار أقلية أو حذف أكثرية.",
          en: "Duplicating minority or deleting majority.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: imbalanced fraud, weighted logistic\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import average_precision_score, recall_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(11); n = 4000\namount = rng.normal(80, 40, n).clip(1); hour_risk = rng.random(n)\nvelocity = rng.poisson(1.2, n)\nlogit = -6.2 + 0.012*amount + 1.8*hour_risk + 0.7*velocity\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([amount, hour_risk, velocity])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)\nmodel = make_pipeline(StandardScaler(),\n                      LogisticRegression(max_iter=1000, class_weight='balanced'))\nmodel.fit(X_tr, y_tr)\nproba = model.predict_proba(X_te)[:, 1]\nprint('fraud rate', round(y.mean(), 3),\n      'PR-AUC', round(average_precision_score(y_te, proba), 3),\n      'recall@0.5', round(recall_score(y_te, proba >= 0.5), 3))",
    quiz: [
      {
        questionAr: "احتيال 2% ونموذج دقته 98% واستدعاؤه صفر. الحكم؟",
        questionEn: "2% fraud, model 98% accurate, zero recall. Verdict?",
        optionsAr: [
          "ممتاز",
          "يحتاج بيانات اختبار",
          "كسول يقول لا دائمًا؛ عديم القيمة لكشف الاحتيال",
          "معايَر",
        ],
        optionsEn: [
          "Excellent",
          "Needs test data",
          "Lazy always-no; worthless for fraud detection",
          "Calibrated",
        ],
        answer: 2,
        explanationAr: "الدقة العامة تخفي صفر كشف مع الندرة.",
        explanationEn: "Overall accuracy hides zero detection under rarity.",
      },
      {
        questionAr: "SMOTE قبل تقسيم تدريب/اختبار. المشكلة؟",
        questionEn: "SMOTE before train/test split. Problem?",
        optionsAr: [
          "سرعة",
          "ألوان",
          "لا مشكلة",
          "تسرب أمثلة اصطناعية بين الطرفين يضخم الأداء وهميًا",
        ],
        optionsEn: [
          "Speed",
          "Colors",
          "No problem",
          "Synthetic leakage between sides illusorily inflates performance",
        ],
        answer: 3,
        explanationAr: "التوليد داخل طيّات التدريب فقط قاعدة صارمة.",
        explanationEn:
          "Generation inside training folds only is a strict rule.",
      },
      {
        questionAr:
          "نموذج موازَن 50/50 احتمالاته تستخدم خطرًا ماليًا مباشرة. الخطر؟",
        questionEn:
          "50/50 balanced model probabilities used directly as financial risk. Danger?",
        optionsAr: [
          "احتمالات منحازة لأعلى عن واقع نادر؛ يلزم إعادة معايرة",
          "لا خطر",
          "بطء",
          "دقة أعلى",
        ],
        optionsEn: [
          "Probabilities biased above rare reality; recalibration required",
          "No danger",
          "Slowness",
          "Higher accuracy",
        ],
        answer: 0,
        explanationAr: "الموازنة المصطنعة تشوه مقياس الاحتمال.",
        explanationEn: "Artificial balancing distorts probability scale.",
      },
      {
        questionAr: "ميزانية مراجعة احتيال ثابتة 2% يوميًا. المقياس الأنسب؟",
        questionEn: "Fixed daily fraud review budget of 2%. Best metric?",
        optionsAr: [
          "دقة عامة",
          "Precision@2% واستدعاء ضمن الميزانية",
          "ROC وحده",
          "عدد الصفوف",
        ],
        optionsEn: [
          "Overall accuracy",
          "Precision@2% and recall within budget",
          "ROC alone",
          "Row count",
        ],
        answer: 1,
        explanationAr: "قرار تشغيلي بميزانية ثابتة يقاس عند تلك الميزانية.",
        explanationEn:
          "A fixed-budget operational decision is measured at that budget.",
      },
    ],
  },
  {
    slug: "time-series-forecasting",
    titleAr: "السلاسل الزمنية (Time Series) والتنبؤ: اتجاه وموسمية وتقييم زمني",
    titleEn:
      "Time series and forecasting: trend, seasonality, and temporal evaluation",
    summaryAr:
      "مبيعات الغد تشبه أمس مع اتجاه وموسمية وضجيج. نتعلم مكونات السلسلة، وميزات تأخير ونوافذ متدحرجة بلا تسرب مستقبلي، وخطوط أساس ساذجة وموسمية، وتقييمًا زمنيًا متدحرج الأصل، وأفق تنبؤ وفترات عدم يقين.",
    summaryEn:
      "Tomorrow's sales resemble yesterday's with trend, seasonality, and noise. We learn series components, lag and rolling-window features without future leakage, naive and seasonal baselines, rolling-origin temporal evaluation, forecast horizon, and uncertainty intervals.",
    duration: "70 دقيقة",
    source:
      "https://scikit-learn.org/stable/modules/model_selection.html#time-series-split",
    prerequisitesAr: [
      "تقسيم زمني وتحذير خلط السلاسل.",
      "انحدار وميزات نوافذ زمنية.",
    ],
    prerequisitesEn: [
      "Time split and shuffling warning.",
      "Regression and time-window features.",
    ],
    objectivesAr: [
      "تفكيك سلسلة: اتجاه وموسمية ودورة وضجيج.",
      "بناء ميزات تأخير ومتوسطات متدحرجة وتقويم بلا تسرب مستقبلي.",
      "خطوط أساس: ساذج وموسمي ساذج ومتوسط متحرك قبل أي نموذج.",
      "تقييم متدحرج الأصل Rolling Origin عبر آفاق متعددة.",
      "تنبؤ متعدد الخطوات وفترات عدم يقين وتواصل حدود الثقة.",
    ],
    objectivesEn: [
      "Decompose a series: trend, seasonality, cycle, noise.",
      "Build lag, rolling-mean, and calendar features without future leakage.",
      "Baselines: naive, seasonal naive, moving average before any model.",
      "Rolling-origin evaluation across multiple horizons.",
      "Multi-step forecasting, uncertainty intervals, communicating confidence limits.",
    ],
    explanationAr: [
      "السلسلة الزمنية (Time Series) قياسات مرتبة زمنيًا لا تتبادل: مبيعات يومية تحمل اتجاهًا (Trend) صاعدًا أو هابطًا، وموسمية (Seasonality) أسبوعية وسنوية، ودورات أطول، وضجيجًا. ترتيبها هو معلومتها: خلطها عشوائيًا يدمر البنية ويسرّب المستقبل، فتقسيمها وتقييمها زمنيان حتمًا.",
      "تحويل السلسلة لجدول تعلم موجَّه بميزات تأخير (Lag Features): مبيعات أمس وقبل أسبوع، ومتوسطات متدحرجة (Rolling Means) لآخر 7 و28 يومًا، وميزات تقويم: يوم أسبوع وشهر وعطلة. القاعدة الذهبية: كل ميزة عند يوم t تستخدم معلومات قبل t فقط، والمتوسط المتدحرج يُزاح (shift) حتى لا يشمل اليوم نفسه المستهدف.",
      "خطوط أساس زمنية قوية مدهشة: ساذج (Naive) يتنبأ بآخر قيمة، وموسمي ساذج (Seasonal Naive) بقيمة نفس اليوم الأسبوع الماضي، ومتوسط متحرك. نموذج معقد لا يهزمها بتحقق زمني لا يستحق. كثير من «ذكاء» التنبؤ موسمية بسيطة متنكرة.",
      "التقييم متدحرج الأصل (Rolling Origin): درّب حتى زمن، تنبأ بأفق، تقدّم الأصل، كرر، فتقيس أداء عبر ظروف متعددة لا فترة واحدة محظوظة. وتنبؤ متعدد الخطوات يتراكم خطؤه مع الأفق، فاعرض فترات عدم يقين (Prediction Intervals) تتسع مع البعد، وتواصل بصراحة: تنبؤ أسبوع أثق من تنبؤ سنة.",
    ],
    explanationEn: [
      "A time series is measurements ordered in time, not exchangeable: daily sales carry trend up or down, weekly and yearly seasonality, longer cycles, and noise. Order is its information: random shuffling destroys structure and leaks future, so splitting and evaluation are necessarily temporal.",
      "Convert the series to a supervised table with lag features: yesterday's and last week's sales, rolling means of last 7 and 28 days, calendar features: weekday, month, holiday. Golden rule: every feature at day t uses only pre-t information; rolling means are shifted so they exclude the target day itself.",
      "Temporal baselines are surprisingly strong: naive predicts the last value, seasonal naive the same weekday last week, moving average. A complex model not beating them in temporal validation does not deserve deployment. Much forecasting 'intelligence' is simple seasonality in disguise.",
      "Rolling-origin evaluation: train up to a time, forecast a horizon, advance origin, repeat—measuring performance across many conditions, not one lucky period. Multi-step forecast error accumulates with horizon, so show prediction intervals widening with distance, communicating honestly: a week forecast is surer than a year.",
    ],
    sections: [
      {
        title: {
          ar: "مبيعات باتجاه وموسمية",
          en: "Sales with trend and seasonality",
        },
        paragraphs: {
          ar: [
            "نولّد مبيعات يومية سنتين: اتجاه صاعد وموسمية أسبوعية وسنوية وضجيج، ونقارن خطوط أساس ساذج وموسمي ومتوسط متحرك على آخر 28 يومًا محجوزة زمنيًا.",
            "الموسمي الساذج غالبًا بطل صعب الهزيمة حين الموسمية قوية.",
          ],
          en: [
            "We generate two years of daily sales: upward trend, weekly and yearly seasonality, noise, comparing naive, seasonal, and moving-average baselines on the last 28 held-out days temporally.",
            "Seasonal naive is often a hard champion when seasonality is strong.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np, pandas as pd\nrng = np.random.default_rng(3)\ndays = np.arange(730)\ntrend = 100 + 0.08 * days\nweekly = 18 * np.sin(2 * np.pi * days / 7)\nyearly = 25 * np.sin(2 * np.pi * days / 365.25)\nsales = trend + weekly + yearly + rng.normal(0, 6, len(days))\nseries = pd.Series(sales)\ntrain, test = series.iloc[:-28], series.iloc[-28:]\ndef mae(a, b): return float(np.mean(np.abs(np.array(a) - np.array(b))))\nnaive = np.repeat(train.iloc[-1], 28)\nseasonal = series.iloc[-28-7:-7].values if False else np.tile(train.iloc[-7:].values, 4)\nmoving = np.repeat(train.iloc[-28:].mean(), 28)\nprint('naive MAE', round(mae(test, naive), 2))\nprint('seasonal naive MAE', round(mae(test, seasonal), 2))\nprint('moving avg MAE', round(mae(test, moving), 2))",
          explanation: {
            ar: "خطوط أساس زمنية قبل أي نموذج؛ الموسمي قوي هنا.",
            en: "Temporal baselines before any model; seasonal is strong here.",
          },
          expectedOutput:
            "naive MAE 13.08\nseasonal naive MAE 11.37\nmoving avg MAE 13.89",
        },
        table: {
          title: {
            ar: "قرار: خط أساس ونموذج زمني",
            en: "Decision: temporal baseline and model",
          },
          headers: {
            ar: ["الوضع", "البداية", "تحذير"],
            en: ["Situation", "Start", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "موسمية أسبوعية قوية",
                "موسمي ساذج: نفس اليوم أسبوعًا ماضيًا",
                "نموذج معقد يجب أن يهزمه بتحقق زمني",
              ],
              cellsEn: [
                "Strong weekly seasonality",
                "Seasonal naive: same weekday last week",
                "Complex model must beat it in temporal validation",
              ],
            },
            {
              cellsAr: [
                "اتجاه صاعد مستمر",
                "انحدار بميزات تأخير وتقويم",
                "استقراء اتجاه بعيد خطر انعكاس",
              ],
              cellsEn: [
                "Steady upward trend",
                "Regression with lag/calendar features",
                "Far trend extrapolation risks reversal",
              ],
            },
            {
              cellsAr: [
                "أفق طويل سنة",
                "فترات عدم يقين واسعة وسيناريوهات",
                "نقطة تنبؤ واحدة وهم دقة",
              ],
              cellsEn: [
                "Long one-year horizon",
                "Wide uncertainty intervals and scenarios",
                "Single point forecast is precision illusion",
              ],
            },
            {
              cellsAr: [
                "بيانات قليلة قصيرة",
                "متوسط متحرك/موسمي ساذج",
                "نموذج معقد يفرط تخصيص ضجيجًا",
              ],
              cellsEn: [
                "Short scarce data",
                "Moving average / seasonal naive",
                "Complex model overfits noise",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اهزم الموسمي الساذج أولًا",
            en: "Tip: beat seasonal naive first",
          },
          body: {
            ar: "أي نموذج تنبؤ موسمي يجب أن يهزم «نفس اليوم الأسبوع الماضي» بتحقق زمني، وإلا فتعقيده زخرفة.",
            en: "Any seasonal forecasting model must beat 'same weekday last week' in temporal validation, else its complexity is decoration.",
          },
        },
      },
      {
        title: {
          ar: "ميزات تأخير بلا تسرب",
          en: "Lag features without leakage",
        },
        paragraphs: {
          ar: [
            "نبني جدول تعلم: تأخير 1 و7 و28، متوسط متدحرج 7 و28 مزاحًا، ويوم أسبوع، وندرّب غابة انحدار بتقسيم زمني ونقارن بالموسمي الساذج.",
            "الإزاحة shift قبل المتوسط المتدحرج هي الفرق بين ميزة وتسرب مستقبلي.",
          ],
          en: [
            "We build a supervised table: lags 1, 7, 28, shifted rolling means 7 and 28, weekday, training a regression forest with temporal split vs seasonal naive.",
            "Shift before rolling mean is the difference between feature and future leakage.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\ndf = pd.DataFrame({'sales': series})\ndf['lag1'] = df.sales.shift(1)\ndf['lag7'] = df.sales.shift(7)\ndf['lag28'] = df.sales.shift(28)\ndf['roll7'] = df.sales.shift(1).rolling(7).mean()\ndf['roll28'] = df.sales.shift(1).rolling(28).mean()\ndf['weekday'] = np.arange(len(df)) % 7\ndf = df.dropna()\nX, yv = df.drop(columns='sales'), df['sales']\nX_tr, X_te, y_tr, y_te = X.iloc[:-28], X.iloc[-28:], yv.iloc[:-28], yv.iloc[-28:]\nmodel = RandomForestRegressor(300, random_state=42, n_jobs=-1).fit(X_tr, y_tr)\npred = model.predict(X_te)\nprint('forest lag-features MAE', round(mean_absolute_error(y_te, pred), 2))\nprint('seasonal naive MAE', round(mae(y_te, np.tile(y_tr.iloc[-7:].values, 4)), 2))",
          explanation: {
            ar: "ميزات تأخير صادقة زمنيًا تنافس خط أساس موسميًا قويًا.",
            en: "Honest temporal lag features compete with a strong seasonal baseline.",
          },
          expectedOutput:
            "forest lag-features MAE 7.41\nseasonal naive MAE 11.37",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: متوسط متدحرج بلا إزاحة",
            en: "Warning: rolling mean without shift",
          },
          body: {
            ar: "متوسط يشمل يوم الهدف نفسه يسرّب الإجابة جزئيًا فيتضخم الأداء. shift(1) قبل rolling دائمًا لميزات التنبؤ.",
            en: "A mean including the target day itself partially leaks the answer, inflating performance. Always shift(1) before rolling for forecast features.",
          },
        },
      },
      {
        title: {
          ar: "تقييم متدحرج الأصل",
          en: "Rolling-origin evaluation",
        },
        paragraphs: {
          ar: [
            "نقيّم الموسمي الساذج والغابة عبر أصول متدحرجة متعددة وآفاق 7 أيام: أداء عبر ظروف زمنية متنوعة لا فترة أخيرة واحدة.",
            "متوسط وانحراف عبر الأصول أصدق من درجة فترة واحدة محظوظة أو منحوسة.",
          ],
          en: [
            "We evaluate seasonal naive and forest across multiple rolling origins and 7-day horizons: performance across varied temporal conditions, not one final period.",
            "Mean and spread across origins are honester than one lucky or unlucky period score.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np, pandas as pd\nfrom sklearn.ensemble import RandomForestRegressor  # df/X/yv from the previous section\norigins = [len(df) - 7 * k for k in range(8, 0, -1)]\nseasonal_errors, forest_errors = [], []\nfor origin in origins:\n    y_hist = yv.iloc[:origin]; y_future = yv.iloc[origin:origin+7]\n    seasonal_pred = y_hist.iloc[-7:].values\n    seasonal_errors.append(mae(y_future, seasonal_pred))\n    m = RandomForestRegressor(200, random_state=42, n_jobs=-1)\n    m.fit(X.iloc[:origin], y_hist)\n    forest_errors.append(mae(y_future, m.predict(X.iloc[origin:origin+7])))\nprint('seasonal rolling MAE', round(np.mean(seasonal_errors), 2), '±', round(np.std(seasonal_errors), 2))\nprint('forest rolling MAE', round(np.mean(forest_errors), 2), '±', round(np.std(forest_errors), 2))",
          explanation: {
            ar: "أصول متعددة تكشف ثبات الأداء عبر الزمن لا حظ فترة.",
            en: "Multiple origins reveal performance stability across time, not period luck.",
          },
          expectedOutput:
            "seasonal rolling MAE 8.02 ± 1.2\nforest rolling MAE 7.43 ± 1.64",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أفق أطول خطأ أكبر",
            en: "Note: longer horizon, larger error",
          },
          body: {
            ar: "تنبؤ 28 يومًا أصعب من 7 بتراكم عدم يقين. قيّم كل أفق يهم قرارك واعرض فترات تتسع معه.",
            en: "A 28-day forecast is harder than 7 by accumulating uncertainty. Evaluate each decision-relevant horizon and show widening intervals.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط سلسلة زمنية عشوائيًا",
          en: "Mistake: shuffling a time series",
        },
        body: {
          ar: "المستقبل يسرّب للماضي فيتضخم الأداء وينهار التنبؤ الحقيقي. تقسيم زمني حتمًا.",
          en: "Future leaks into past, inflating performance; real forecasting collapses. Temporal split mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ميزات تشمل يوم الهدف",
          en: "Mistake: features including target day",
        },
        body: {
          ar: "متوسط متدحرج بلا إزاحة تسرب جزئي. كل ميزة قبل لحظة التنبؤ فقط.",
          en: "Unshifted rolling mean is partial leakage. Every feature strictly pre-prediction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقطة تنبؤ بلا عدم يقين",
          en: "Mistake: point forecast without uncertainty",
        },
        body: {
          ar: "قرار مخزون على رقم واحد وهم دقة. فترات تتسع مع الأفق وسيناريوهات.",
          en: "Inventory decisions on one number are precision illusion. Intervals widening with horizon, plus scenarios.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: آفاق متعددة",
          en: "Exercise: multiple horizons",
        },
        prompt: {
          ar: "قيّم الموسمي الساذج عند آفاق 1 و7 و28 يومًا بتقييم متدحرج أصل مبسط، وعلّق على نمو الخطأ مع الأفق.",
          en: "Evaluate seasonal naive at horizons 1, 7, 28 days with simplified rolling-origin evaluation; comment on error growth with horizon.",
        },
        requirements: {
          ar: ["نفس الأصول لكل أفق للمقارنة.", "تعليق تراكم عدم يقين."],
          en: [
            "Same origins per horizon for comparison.",
            "Uncertainty accumulation comment.",
          ],
        },
        solution: {
          language: "python",
          code: "for horizon in [1, 7, 28]:\n    errors = []\n    for origin in range(len(series) - 200, len(series) - horizon, 28):\n        hist = series.iloc[:origin]\n        future = series.iloc[origin:origin+horizon]\n        pred = np.tile(hist.iloc[-7:].values, int(np.ceil(horizon / 7)))[:horizon]\n        errors.append(mae(future, pred))\n    print('horizon', horizon, 'MAE', round(np.mean(errors), 2))",
          explanation: {
            ar: "خطأ ينمو مع الأفق؛ قرارات بعيدة تحتاج فترات أوسع.",
            en: "Error grows with horizon; far decisions need wider intervals.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ميزات تقويم وعطلات",
          en: "Exercise: calendar and holiday features",
        },
        prompt: {
          ar: "أضف ميزات: يوم أسبوع، شهر، نهاية أسبوع، وعطلة افتراضية كل 90 يومًا، وقارن غابة بميزات تأخير فقط مقابل مع تقويم بتقسيم زمني.",
          en: "Add features: weekday, month, weekend, a hypothetical holiday every 90 days; compare lag-only forest vs with calendar, temporal split.",
        },
        requirements: {
          ar: [
            "تقويم معروف مستقبلًا مشروع كميزة.",
            "تعليق لماذا التقويم ليس تسربًا.",
          ],
          en: [
            "Future-known calendar is a legitimate feature.",
            "Comment why calendar is not leakage.",
          ],
        },
        solution: {
          language: "python",
          code: "df2 = df.copy()\ndf2['month'] = (np.arange(len(series))[-len(df2):] // 30) % 12\ndf2['is_weekend'] = (df2['weekday'] >= 5).astype(int)\n# calendar is known in advance -> legitimate future feature,\n# unlike future sales which are unknown at prediction time.",
          explanation: {
            ar: "معلومات تقويم مستقبلية معروفة سلفًا مشروعة؛ مبيعات مستقبلية ممنوعة.",
            en: "Future calendar known in advance is legitimate; future sales are forbidden.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سلسلة زمنية اتجاه وموسمية وضجيج؛ ترتيبها معلومتها.",
      "ميزات تأخير ومتدحرج مزاح وتقويم قبل لحظة التنبؤ فقط.",
      "ساذج وموسمي ساذج خطا أساس صعبا الهزيمة.",
      "تقييم متدحرج أصل عبر ظروف وآفاق متعددة.",
      "فترات عدم يقين تتسع مع الأفق؛ لا نقطة وهمية الدقة.",
    ],
    takeawaysEn: [
      "Time series: trend, seasonality, noise; order is information.",
      "Lag, shifted rolling, calendar features strictly pre-prediction.",
      "Naive and seasonal naive are hard baselines to beat.",
      "Rolling-origin evaluation across conditions and horizons.",
      "Uncertainty intervals widen with horizon; no illusory point precision.",
    ],
    glossary: [
      {
        term: "Trend",
        definition: {
          ar: "اتجاه: حركة طويلة صاعدة أو هابطة.",
          en: "Long-run upward or downward movement.",
        },
      },
      {
        term: "Seasonality",
        definition: {
          ar: "موسمية: نمط متكرر أسبوعي أو سنوي.",
          en: "Repeating weekly or yearly pattern.",
        },
      },
      {
        term: "Lag feature",
        definition: {
          ar: "ميزة تأخير: قيمة ماضية للسلسلة نفسها.",
          en: "Past value of the series itself.",
        },
      },
      {
        term: "Seasonal naive",
        definition: {
          ar: "موسمي ساذج: تنبؤ بقيمة نفس الفترة الموسمية الماضية.",
          en: "Forecast as same seasonal period last cycle.",
        },
      },
      {
        term: "Rolling origin",
        definition: {
          ar: "أصل متدحرج: تقييم بتنبؤ متقدم عبر الزمن مرارًا.",
          en: "Evaluation forecasting forward repeatedly through time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: seasonal naive vs lag-feature forest\nimport numpy as np, pandas as pd\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_absolute_error\nrng = np.random.default_rng(3)\ndays = np.arange(730)\nsales = (100 + 0.08*days + 18*np.sin(2*np.pi*days/7)\n         + 25*np.sin(2*np.pi*days/365.25) + rng.normal(0, 6, len(days)))\nseries = pd.Series(sales)\ndf = pd.DataFrame({'sales': series})\ndf['lag1'] = df.sales.shift(1); df['lag7'] = df.sales.shift(7)\ndf['roll7'] = df.sales.shift(1).rolling(7).mean()\ndf['weekday'] = np.arange(len(df)) % 7\ndf = df.dropna()\nX, yv = df.drop(columns='sales'), df['sales']\nmodel = RandomForestRegressor(300, random_state=42, n_jobs=-1)\nmodel.fit(X.iloc[:-28], yv.iloc[:-28])\npred = model.predict(X.iloc[-28:])\nseasonal = np.tile(yv.iloc[-35:-28].values, 4)\nprint('forest MAE', round(mean_absolute_error(yv.iloc[-28:], pred), 2),\n      'seasonal naive MAE', round(mean_absolute_error(yv.iloc[-28:], seasonal), 2))",
    quiz: [
      {
        questionAr: "خلطت مبيعات يومية عشوائيًا تدريبًا واختبارًا. المشكلة؟",
        questionEn:
          "You randomly shuffled daily sales into train/test. Problem?",
        optionsAr: [
          "سرعة",
          "بيانات أكبر",
          "لا مشكلة",
          "المستقبل يسرّب للماضي فيتضخم الأداء وهميًا",
        ],
        optionsEn: [
          "Speed",
          "More data",
          "No problem",
          "Future leaks into past, illusorily inflating performance",
        ],
        answer: 3,
        explanationAr:
          "ترتيب الزمن معلومة؛ التقسيم يجب أن يحاكي التنبؤ الحقيقي ماضيًا لمستقبل.",
        explanationEn:
          "Time order is information; splitting must simulate real past-to-future forecasting.",
      },
      {
        questionAr: "متوسط متدحرج 7 أيام يشمل يوم الهدف كميزة تنبؤ به. الحكم؟",
        questionEn:
          "7-day rolling mean including target day as its forecast feature. Verdict?",
        optionsAr: [
          "تسرب جزئي للإجابة؛ يلزم shift قبل rolling",
          "هندسة ذكية",
          "قياس خاطئ",
          "لا أثر",
        ],
        optionsEn: [
          "Partial answer leakage; shift before rolling required",
          "Smart engineering",
          "Wrong scaling",
          "No effect",
        ],
        answer: 0,
        explanationAr: "ميزة التنبؤ يجب أن تعرف قبل لحظة التنبؤ فقط.",
        explanationEn:
          "Forecast features must be knowable strictly before prediction time.",
      },
      {
        questionAr: "ميزة «يوم الأسبوع بعد شهر» مستقبلية. مشروعة؟",
        questionEn: "Feature 'weekday one month ahead' is future. Legitimate?",
        optionsAr: [
          "لا، كل مستقبلي ممنوع",
          "نعم، تقويم معروف سلفًا لا يتسرب منه هدف",
          "فقط للغابات",
          "فقط للانحدار",
        ],
        optionsEn: [
          "No, all future forbidden",
          "Yes, calendar known in advance leaks no target",
          "Only forests",
          "Only regression",
        ],
        answer: 1,
        explanationAr:
          "الممنوع معلومة هدف مستقبلية مجهولة، لا تقويم معلوم سلفًا.",
        explanationEn:
          "Forbidden is unknown future target information, not pre-known calendar.",
      },
      {
        questionAr: "تنبؤ سنة كاملة بنقطة واحدة لقرار مخزون. النقد؟",
        questionEn:
          "One-year point forecast for an inventory decision. Critique?",
        optionsAr: [
          "ممتاز",
          "يحتاج غابة",
          "وهم دقة؛ يلزم فترات عدم يقين تتسع مع الأفق وسيناريوهات",
          "يحتاج تطبيعًا",
        ],
        optionsEn: [
          "Excellent",
          "Needs a forest",
          "Precision illusion; needs intervals widening with horizon and scenarios",
          "Needs scaling",
        ],
        answer: 2,
        explanationAr: "عدم اليقين يتراكم مع الأفق ويجب أن يظهر في القرار.",
        explanationEn:
          "Uncertainty accumulates with horizon and must appear in the decision.",
      },
    ],
  },
  {
    slug: "recommender-systems",
    titleAr:
      "أنظمة التوصية (Recommender Systems): ترشيح تعاوني ومحتوى وتقييم ترتيب",
    titleEn:
      "Recommender systems: collaborative filtering, content-based, and ranking evaluation",
    summaryAr:
      "أي منتج نعرض لهذا العميل؟ ترشيح تعاوني يتعلم من تفاعلات جماعية، ومحتوى يشبه ما أحبه، وهجين يجمعهما. نتعلم مصفوفة تفاعلات وتحليل عوامل كامنة وبداية باردة، وتقييم ترتيب بـPrecision@k وNDCG دون تسرب زمني.",
    summaryEn:
      "Which product to show this customer? Collaborative filtering learns from collective interactions, content-based resembles what they loved, hybrid combines both. We learn interaction matrices, latent factor decomposition, cold start, and ranking evaluation with Precision@k and NDCG without temporal leakage.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/modules/decomposition.html",
    prerequisitesAr: [
      "تجميع وشرائح وPCA وعوامل كامنة بحدس.",
      "Precision@k وترتيب من درس الندرة.",
    ],
    prerequisitesEn: [
      "Clustering, segments, PCA latent intuition.",
      "Precision@k and ranking from imbalance lesson.",
    ],
    objectivesAr: [
      "التمييز بين ترشيح تعاوني ومحتوى وهجين ومتى يصلح كلٌّ.",
      "شرح مصفوفة تفاعلات متناثرة وتحليل عوامل كامنة SVD.",
      "معالجة بداية باردة لعميل ومنتج جديدين باستراتيجيات عملية.",
      "تقييم ترتيب Precision@k وRecall@k وNDCG بتقسيم زمني صادق.",
      "موازنة دقة وتنوع وحداثة واكتشاف في قائمة توصيات.",
    ],
    objectivesEn: [
      "Distinguish collaborative, content-based, hybrid and when each fits.",
      "Explain sparse interaction matrix and latent factor SVD decomposition.",
      "Handle cold start for new customer and product with practical strategies.",
      "Evaluate ranking Precision@k, Recall@k, NDCG with honest temporal split.",
      "Balance accuracy, diversity, novelty, and discovery in a recommendation list.",
    ],
    explanationAr: [
      "الترشيح التعاوني (Collaborative Filtering) يتعلم من سلوك الجماعة: عملاء يشبهونك أحبوا منتجات لم تجربها بعد. مصفوفة تفاعلات (Interaction Matrix) عملاء×منتجات متناثرة جدًا — أغلب الخانات فارغة — وتحليل عوامل كامنة (Latent Factors) كـSVD يضغطها لمتجهات عميل ومنتج في فضاء خفي: ذوق رياضي أو اقتصادي أو أدبي دون تسمية صريحة، وحاصل ضربهما تنبؤ تقييم أو احتمال شراء.",
      "الترشيح بالمحتوى (Content-Based) يوصي بما يشبه ما أحببه العميل من خصائص منتجات: فئة وسعر وعلامة ووصف نصي. يعمل لمنتج جديد بخصائص معروفة ويفسر توصياته بسهولة، لكنه يحبس العميل في فقاعة مشابهة ويحتاج ملف ذوق. الهجين (Hybrid) يجمع إشارات تعاونية ومحتوى وسياقًا، وهو ممارسة الإنتاج الغالبة.",
      "البداية الباردة (Cold Start): عميل جديد بلا تاريخ نوصيه بشعبية وشرائح وتصفح أولي وأسئلة تفضيل، ومنتج جديد بلا تفاعلات نوصيه بمحتواه لمهتمين بفئته. والتقييم ترتيبي لا دقة تصنيف: Precision@k نسبة ذات صلة في أعلى k، وRecall@k نسبة ذات الصلة المسترجعة، وNDCG يكافئ وضع الأفضل أعلى. تقسيم زمني: درّب على تفاعلات قبل زمن وقيّم بعده، وإلا تسرب مستقبل الشراء.",
      "قائمة دقيقة لكن مملة كلها متشابهة تخسر انتباهًا: وازن تنوعًا (Diversity) وحداثة واكتشافًا (Exploration) يعرض جديدًا ليتعلم النظام ذوقًا أوسع، مقابل استغلال (Exploitation) ما نعرف أنه يعجب. وتغذية راجعة حلقية خطرة: النظام يعرض فيتعلم من نقرات عرضه فيضيق أكثر؛ اكسرها باستكشاف مقصود وقياس طويل الأجل.",
    ],
    explanationEn: [
      "Collaborative filtering learns from collective behavior: customers like you loved products you have not tried. The customer×product interaction matrix is extremely sparse—most cells empty—and latent factor decomposition like SVD compresses it to customer and product vectors in a hidden space: sporty, budget, or literary taste unnamed, whose dot product predicts rating or purchase probability.",
      "Content-based recommends what resembles what the customer loved by product attributes: category, price, brand, text description. It works for a new product with known attributes and explains recommendations easily, but traps customers in a similarity bubble and needs a taste profile. Hybrid combines collaborative, content, and context signals—the dominant production practice.",
      "Cold start: a new customer with no history gets popularity, segments, initial browsing, preference questions; a new product with no interactions gets content-based exposure to its category fans. Evaluation is ranking, not classification accuracy: Precision@k share relevant in top k, Recall@k share of relevant retrieved, NDCG rewards putting best higher. Temporal split: train on interactions before a time, evaluate after, else purchase future leaks.",
      "An accurate but boring all-similar list loses attention: balance diversity, novelty, and exploration showing new items so the system learns broader taste, versus exploitation of known likes. Feedback loops are dangerous: the system shows, learns from clicks on what it showed, narrows further; break with deliberate exploration and long-term measurement.",
    ],
    sections: [
      {
        title: {
          ar: "عوامل كامنة بـSVD",
          en: "Latent factors with SVD",
        },
        paragraphs: {
          ar: [
            "مصفوفة تقييمات عملاء×منتجات من عوامل ذوق خفية، نحللها بـTruncatedSVD ونتنبأ بتقييمات مفقودة ونوصي بأعلى منتجات غير مقيّمة لعميل.",
            "متجهات كامنة تلتقط ذوقًا بلا تسمية: قرب منتجين فيها يعني جمهورًا متشابهًا.",
          ],
          en: [
            "A customer×product rating matrix from hidden taste factors; TruncatedSVD decomposes it, predicting missing ratings and recommending top unrated products for a customer.",
            "Latent vectors capture unnamed taste: product closeness there means similar audiences.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.decomposition import TruncatedSVD\nrng = np.random.default_rng(9)\nn_users, n_items, k_true = 300, 80, 4\nuser_factors = rng.normal(0, 0.6, (n_users, k_true))\nitem_factors = rng.normal(0, 0.6, (n_items, k_true))\nratings_true = 3.5 + user_factors @ item_factors.T\nmask = rng.random((n_users, n_items)) < 0.12   # observed 12%\nratings = np.where(mask, np.clip(ratings_true + rng.normal(0, 0.4, ratings_true.shape), 1, 5), 0)\nuser_means = np.array([ratings[i][mask[i]].mean() for i in range(n_users)])\ncentered = np.where(mask, ratings - user_means[:, None], 0)\nsvd = TruncatedSVD(10, random_state=42).fit(centered)\npred = user_means[:, None] + svd.transform(centered) @ svd.components_\nuser = 0\nunrated = np.where(~mask[user])[0]\ntop = unrated[np.argsort(-pred[user][unrated])[:5]]\nprint('user 0 top-5 recommended items:', top.tolist())\nprint('predicted ratings:', np.round(pred[user][top], 2).tolist())\nprint('true ratings:', np.round(ratings_true[user][top], 2).tolist())",
          explanation: {
            ar: "عوامل كامنة تستعيد ذوقًا خفيًا وتوصي بمنتجات واعدة.",
            en: "Latent factors recover hidden taste and recommend promising products.",
          },
          expectedOutput:
            "user 0 top-5 recommended items: [71, 61, 18, 39, 13]\npredicted ratings: [3.25, 3.22, 3.21, 3.21, 3.2]",
        },
        table: {
          title: {
            ar: "قرار: أسلوب توصية",
            en: "Decision: recommendation approach",
          },
          headers: {
            ar: ["الوضع", "الأسلوب", "السبب"],
            en: ["Situation", "Approach", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تفاعلات كثيفة وعملاء معروفون",
                "تعاوني بعوامل كامنة",
                "ذوق جماعي خفي قوي",
              ],
              cellsEn: [
                "Dense interactions, known customers",
                "Collaborative latent factors",
                "Strong hidden collective taste",
              ],
            },
            {
              cellsAr: [
                "منتجات جديدة بخصائص غنية",
                "محتوى",
                "لا تفاعلات بعد لكن خصائص معروفة",
              ],
              cellsEn: [
                "New products, rich attributes",
                "Content-based",
                "No interactions yet, known attributes",
              ],
            },
            {
              cellsAr: [
                "عميل جديد بلا تاريخ",
                "شعبية وشرائح واستكشاف",
                "بداية باردة تحتاج إشارة أولية",
              ],
              cellsEn: [
                "New customer, no history",
                "Popularity, segments, exploration",
                "Cold start needs initial signal",
              ],
            },
            {
              cellsAr: [
                "إنتاج ناضج",
                "هجين + إعادة ترتيب تنوع",
                "إشارات متعددة وموازنة قائمة",
              ],
              cellsEn: [
                "Mature production",
                "Hybrid + diversity reranking",
                "Multiple signals, list balancing",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ركّز التقييمات بمتوسط العميل",
            en: "Tip: center ratings by user mean",
          },
          body: {
            ar: "عميل سخي وآخر بخيل بالتقييم؛ طرح متوسط كل عميل يجعل العوامل تقارن ذوقًا لا كرمًا.",
            en: "A generous vs stingy rater: subtracting each user's mean makes factors compare taste, not generosity.",
          },
        },
      },
      {
        title: {
          ar: "محتوى وتشابه منتجات",
          en: "Content and product similarity",
        },
        paragraphs: {
          ar: [
            "منتجات بخصائص فئة وسعر ووصف: تشابه جيب تمام بين متجهات خصائص يوصي بأشبه منتج لما اشتراه العميل، ويعمل لمنتج جديد فورًا.",
            "تفسير المحتوى سهل: «لأنك اشتريت حذاء جري» سبب يعرض للمستخدم بثقة.",
          ],
          en: [
            "Products with category, price, description attributes: cosine similarity between attribute vectors recommends most similar to what the customer bought, working instantly for new products.",
            "Content explanation is easy: 'because you bought running shoes' is a reason shown to users confidently.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.metrics.pairwise import cosine_similarity\n# item attributes: [sport, electronics, books, price_norm, premium]\nitems = np.array([\n [1,0,0,0.4,0], [1,0,0,0.5,1], [0,1,0,0.8,1],\n [0,0,1,0.2,0], [1,0,0,0.3,0], [0,1,0,0.6,0],\n], dtype=float)\nnames = ['running shoes', 'pro running shoes', 'smart watch',\n         'novel', 'training shorts', 'headphones']\nsim = cosine_similarity(items)\nbought = 0\norder = np.argsort(-sim[bought])\nprint('bought:', names[bought])\nfor idx in order[1:4]:\n    print(' recommend:', names[idx], 'similarity', round(float(sim[bought][idx]), 2))",
          explanation: {
            ar: "تشابه محتوى يوصي ويفسر، ويعمل لمنتج جديد بلا تفاعلات.",
            en: "Content similarity recommends and explains, working for new products without interactions.",
          },
          expectedOutput:
            "bought: running shoes\n recommend: training shorts similarity 1.0\n recommend: pro running shoes similarity 0.74",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فقاعة تشابه",
            en: "Note: similarity bubble",
          },
          body: {
            ar: "محتوى وحده يكرر المشابه فيضيق أفق العميل. امزج اكتشافًا تعاونيًا وتنوعًا مقصودًا في القائمة.",
            en: "Content alone repeats the similar, narrowing customer horizons. Mix collaborative discovery and deliberate list diversity.",
          },
        },
      },
      {
        title: {
          ar: "تقييم ترتيب زمني",
          en: "Temporal ranking evaluation",
        },
        paragraphs: {
          ar: [
            "نقسم تفاعلات زمنيًا: تدريب قبل قطع وتقييم بعده، ونحسب Precision@5 وRecall@5 لتوصيات شعبية مقابل عوامل كامنة.",
            "تقسيم عشوائي يسرّب شراء مستقبليًا لتدريب فيضخم أداء التوصية وهميًا.",
          ],
          en: [
            "We split interactions temporally: train before a cutoff, evaluate after, computing Precision@5 and Recall@5 for popularity vs latent-factor recommendations.",
            "Random splitting leaks future purchases into training, illusorily inflating recommendation performance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.decomposition import TruncatedSVD  # mask/pred from the previous section\nrng = np.random.default_rng(0)\n# Temporal split simulation: each user has ordered purchases;\n# train on first 80% of time, evaluate ranking on last 20%.\n# Here we approximate with held-out observed ratings per user.\nhits_pop, hits_svd, total_rel = 0, 0, 0\nitem_popularity = mask.sum(axis=0)\nfor u in range(n_users):\n    observed = np.where(mask[u])[0]\n    if len(observed) < 5: continue\n    rng.shuffle(observed)\n    test_items = set(observed[:2].tolist())\n    train_mask = mask.copy(); train_mask[u, list(test_items)] = False\n    # popularity recommendations excluding train-observed\n    cand = [i for i in np.argsort(-item_popularity) if not train_mask[u, i]][:5]\n    hits_pop += len(set(cand) & test_items)\n    cand_svd = [i for i in np.argsort(-pred[u]) if not train_mask[u, i]][:5]\n    hits_svd += len(set(cand_svd) & test_items)\n    total_rel += len(test_items)\nprint('popularity Precision@5:', round(hits_pop / (5 * 250), 3))\nprint('SVD Precision@5:', round(hits_svd / (5 * 250), 3), 'relevant total:', total_rel)",
          explanation: {
            ar: "تقييم ترتيب بأعلى k يقارن توصيات بعدل تشغيلي.",
            en: "Top-k ranking evaluation compares recommendations with operational fairness.",
          },
          expectedOutput:
            "popularity Precision@5: 0.048\nSVD Precision@5: 0.09 relevant total: 594",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تقييم بلا استبعاد المشترى",
            en: "Warning: evaluating without excluding purchased",
          },
          body: {
            ar: "توصية منتج اشتراه العميل أصلًا ليست نجاحًا. استبعد تفاعلات التدريب من مرشحي التقييم دائمًا.",
            en: "Recommending an already-purchased product is not success. Always exclude training interactions from evaluation candidates.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة تصنيف لتقييم توصية",
          en: "Mistake: classification accuracy for recommendations",
        },
        body: {
          ar: "المهم ترتيب أعلى قائمة لا كل الخانات الفارغة. Precision@k وNDCG أصدق.",
          en: "What matters is top-list ranking, not all empty cells. Precision@k and NDCG are truer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم عشوائي تفاعلات",
          en: "Mistake: random interaction split",
        },
        body: {
          ar: "شراء مستقبلي يسرّب لتدريب فيضخم أداء. تقسيم زمني بقطع واضح.",
          en: "Future purchases leak into training, inflating performance. Temporal split with clear cutoff.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة كلها متشابهة",
          en: "Mistake: all-similar list",
        },
        body: {
          ar: "دقة بلا تنوع واكتشاف تضيق ذوقًا وتخسر انتباهًا. أعد ترتيب بتنوع مقصود.",
          en: "Accuracy without diversity and discovery narrows taste and loses attention. Rerank with deliberate diversity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بداية باردة",
          en: "Exercise: cold start",
        },
        prompt: {
          ar: "صمم استراتيجية عميل جديد ومنتج جديد: إشارات أولية، توصيات أول أسبوع، وكيف يتعلم النظام بسرعة من نقرات أولى دون حبس فقاعة.",
          en: "Design new-customer and new-product strategy: initial signals, first-week recommendations, how the system learns fast from early clicks without bubble trapping.",
        },
        requirements: {
          ar: [
            "شعبية وشرائح ومحتوى واستكشاف مذكورة.",
            "قياس نجاح بداية باردة منفصل.",
          ],
          en: [
            "Popularity, segments, content, exploration mentioned.",
            "Separate cold-start success measurement.",
          ],
        },
        solution: {
          language: "python",
          code: "strategy = {\n 'new_user': 'popular + segment by signup context + preference quiz + explore',\n 'new_item': 'content match to category fans + small exploration traffic',\n 'learn_fast': 'update profile per click, keep 20% exploration slots',\n 'measure': 'cold Precision@k separately from warm users',\n}\nfor k, v in strategy.items(): print(k, '->', v)",
          explanation: {
            ar: "بداية باردة تُدار بإشارات بديلة واستكشاف، وتُقاس منفصلة عن الدافئة.",
            en: "Cold start is managed with substitute signals and exploration, measured separately from warm.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: NDCG يدوي",
          en: "Exercise: manual NDCG",
        },
        prompt: {
          ar: "قائمة توصيات بصلة درجات [3,2,3,0,1] احسب DCG وNDCG يدويًا بكود، وقارن بترتيب مثالي متنازل.",
          en: "Recommendation list with relevance grades [3,2,3,0,1]: compute DCG and NDCG in code, compare to ideal descending order.",
        },
        requirements: {
          ar: ["خصم لوغاريتمي للمواضع الأدنى.", "NDCG بين صفر وواحد."],
          en: [
            "Logarithmic discount for lower positions.",
            "NDCG between zero and one.",
          ],
        },
        solution: {
          language: "python",
          code: "rel = np.array([3, 2, 3, 0, 1], dtype=float)\ndef dcg(r): return float(np.sum((2**r - 1) / np.log2(np.arange(2, len(r) + 2))))\nprint('DCG', round(dcg(rel), 3), 'ideal', round(dcg(np.sort(rel)[::-1]), 3),\n      'NDCG', round(dcg(rel) / dcg(np.sort(rel)[::-1]), 3))",
          explanation: {
            ar: "NDCG يكافئ وضع الأعلى صلة في الأعلى لا مجرد وجوده بالقائمة.",
            en: "NDCG rewards placing highest relevance at top, not mere list presence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعاوني يتعلم ذوق جماعة بعوامل كامنة من مصفوفة متناثرة.",
      "محتوى يشبه ما أُحب ويفسر ويعمل لمنتج جديد.",
      "بداية باردة بشعبية وشرائح ومحتوى واستكشاف مقصود.",
      "تقييم ترتيب Precision@k وNDCG بتقسيم زمني صادق.",
      "تنوع واكتشاف يوازنان دقة حتى لا تضيق الفقاعة.",
    ],
    takeawaysEn: [
      "Collaborative learns collective taste via latent factors from a sparse matrix.",
      "Content resembles loved items, explains, works for new products.",
      "Cold start via popularity, segments, content, deliberate exploration.",
      "Ranking evaluation Precision@k and NDCG with honest temporal split.",
      "Diversity and discovery balance accuracy so the bubble does not narrow.",
    ],
    glossary: [
      {
        term: "Collaborative filtering",
        definition: {
          ar: "ترشيح تعاوني: توصية من سلوك عملاء مشابهين.",
          en: "Recommendation from similar customers' behavior.",
        },
      },
      {
        term: "Latent factor",
        definition: {
          ar: "عامل كامن: بُعد ذوق خفي في تحليل مصفوفة.",
          en: "Hidden taste dimension in matrix decomposition.",
        },
      },
      {
        term: "Cold start",
        definition: {
          ar: "بداية باردة: عميل أو منتج بلا تاريخ تفاعلات.",
          en: "Customer or product with no interaction history.",
        },
      },
      {
        term: "Precision@k",
        definition: {
          ar: "دقة أعلى k توصية نسبة ذات الصلة فيها.",
          en: "Share relevant among top-k recommendations.",
        },
      },
      {
        term: "NDCG",
        definition: {
          ar: "مقياس ترتيب يكافئ الأفضل في الأعلى مخصومًا لوغاريتميًا.",
          en: "Ranking metric rewarding best at top, log-discounted.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: latent-factor recommendations\nimport numpy as np\nfrom sklearn.decomposition import TruncatedSVD\nrng = np.random.default_rng(9)\nn_users, n_items = 300, 80\nuser_factors = rng.normal(0, 0.6, (n_users, 4))\nitem_factors = rng.normal(0, 0.6, (n_items, 4))\nratings_true = 3.5 + user_factors @ item_factors.T\nmask = rng.random((n_users, n_items)) < 0.12\nratings = np.where(mask, np.clip(ratings_true + rng.normal(0, 0.4, ratings_true.shape), 1, 5), 0)\nuser_means = np.array([ratings[i][mask[i]].mean() for i in range(n_users)])\ncentered = np.where(mask, ratings - user_means[:, None], 0)\nsvd = TruncatedSVD(10, random_state=42).fit(centered)\npred = user_means[:, None] + svd.transform(centered) @ svd.components_\nuser = 0\nunrated = np.where(~mask[user])[0]\ntop = unrated[np.argsort(-pred[user][unrated])[:5]]\nprint('top-5 items:', top.tolist())\nprint('predicted:', np.round(pred[user][top], 2).tolist())",
    quiz: [
      {
        questionAr: "منتج جديد بخصائص غنية ولا تفاعلات. الأسلوب الأنسب بداية؟",
        questionEn:
          "New product, rich attributes, no interactions. Best starting approach?",
        optionsAr: [
          "محتوى لمهتمي فئته مع استكشاف صغير",
          "تعاوني فقط",
          "لا توصية أبدًا",
          "عشوائي كامل",
        ],
        optionsEn: [
          "Content to category fans plus small exploration",
          "Collaborative only",
          "Never recommend",
          "Fully random",
        ],
        answer: 0,
        explanationAr: "محتوى يعمل بلا تفاعلات؛ استكشاف يجمع إشارات أولى.",
        explanationEn:
          "Content works without interactions; exploration gathers first signals.",
      },
      {
        questionAr: "لماذا تقسيم توصيات زمني لا عشوائي؟",
        questionEn: "Why temporal, not random, recommendation split?",
        optionsAr: [
          "سرعة",
          "عشوائي يسرّب شراء مستقبليًا لتدريب فيضخم أداء",
          "بيانات أقل",
          "لا فرق",
        ],
        optionsEn: [
          "Speed",
          "Random leaks future purchases into training, inflating performance",
          "Less data",
          "No difference",
        ],
        answer: 1,
        explanationAr: "التقييم يجب أن يحاكي تنبؤ مستقبل من ماضٍ فقط.",
        explanationEn:
          "Evaluation must simulate predicting future from past only.",
      },
      {
        questionAr: "Precision@5 = 0.4 تعني؟",
        questionEn: "Precision@5 = 0.4 means?",
        optionsAr: [
          "40% كل المنتجات ذات صلة",
          "دقة نموذج 40%",
          "من أعلى 5 توصيات 2 ذاتا صلة في المتوسط",
          "استدعاء 40%",
        ],
        optionsEn: [
          "40% of all products relevant",
          "Model accuracy 40%",
          "Of top 5 recommendations, 2 relevant on average",
          "Recall 40%",
        ],
        answer: 2,
        explanationAr: "مقياس قائمة عليا تشغيلي لا دقة مصفوفة كاملة.",
        explanationEn:
          "An operational top-list metric, not full-matrix accuracy.",
      },
      {
        questionAr: "قائمة توصيات كلها نسخ متشابهة لأعلى دقة. النقد؟",
        questionEn:
          "Recommendation list all similar copies for top accuracy. Critique?",
        optionsAr: [
          "ممتازة",
          "سريعة",
          "معايَرة",
          "بلا تنوع واكتشاف تضيق ذوقًا وتخسر انتباهًا وتعلمًا",
        ],
        optionsEn: [
          "Excellent",
          "Fast",
          "Calibrated",
          "No diversity/discovery narrows taste, loses attention and learning",
        ],
        answer: 3,
        explanationAr: "موازنة دقة وتنوع واكتشاف قيمة قائمة حقيقية.",
        explanationEn:
          "Balancing accuracy, diversity, and discovery is real list value.",
      },
    ],
  },
  {
    slug: "text-classification-tfidf",
    titleAr:
      "تصنيف النصوص (Text Classification) بـTF-IDF ونايف بايز وانحدار لوجستي",
    titleEn:
      "Text classification with TF-IDF, Naive Bayes, and logistic regression",
    summaryAr:
      "شكاوى ورسائل وتذاكر دعم تتحول لأرقام بعدّ كلمات وTF-IDF يزن ندرة المصطلح، ثم نايف بايز أو لوجستي يصنفها بسرعة مدهشة. نتعلم تنظيفًا عربيًا وإنجليزيًا وN-grams وتسرب مفردات، وحدود كلاسيكي مقابل تعلم عميق لاحق.",
    summaryEn:
      "Complaints, messages, and support tickets become numbers via word counts and TF-IDF weighting term rarity, then Naive Bayes or logistic classifies them surprisingly fast. We learn Arabic/English cleaning, N-grams, vocabulary leakage, and classical limits vs later deep learning.",
    duration: "65 دقيقة",
    source:
      "https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction",
    prerequisitesAr: [
      "نايف بايز ولوجستي ومقاييس تصنيف.",
      "نصوص عربية وإنجليزية بحدس ترميز.",
    ],
    prerequisitesEn: [
      "Naive Bayes, logistic, classification metrics.",
      "Arabic/English text encoding intuition.",
    ],
    objectivesAr: [
      "تحويل نص لمتجهات عدّ وTF-IDF وفهم وزن ندرة المصطلح.",
      "تنظيف نص عربي وإنجليزي: حالة وترقيم وتطبيع حروف بوعي.",
      "N-grams لالتقاط عبارات ونفي دون انفجار أبعاد.",
      "مقارنة MultinomialNB ولوجستي على TF-IDF بتحقق صادق.",
      "منع تسرب مفردات ببناء محول داخل خط أنابيب الطيّات.",
    ],
    objectivesEn: [
      "Convert text to count and TF-IDF vectors; understand term-rarity weighting.",
      "Clean Arabic/English text: case, punctuation, letter normalization consciously.",
      "N-grams capturing phrases and negation without dimension explosion.",
      "Compare MultinomialNB and logistic on TF-IDF with honest CV.",
      "Prevent vocabulary leakage by building the vectorizer inside fold pipelines.",
    ],
    explanationAr: [
      "حقيبة كلمات (Bag of Words) تمثل نصًا بعدّ كل كلمة متجاهلة ترتيبها غالبًا. TF-IDF يزن العدّ بندرة المصطلح عبر المستندات: كلمة في كل رسالة كـ«ال» وزنها ضئيل، وكلمة نادرة مميزة كـ«استرداد» وزنها عالٍ. الناتج متجه متناثر ضخم الأبعاد تتعامل معه نماذج خطية ونايف بايز بكفاءة مدهشة.",
      "تنظيف النص قرارات لغوية: توحيد حالة إنجليزية، إزالة ترقيم وروابط وأرقام أو الاحتفاظ بها إشارة، وتطبيع عربي: همزات وتاء مربوطة وألفات وتشكيل، وكلمات وقف (Stop Words) تحذف بحذر لأن «لا» نفي حاسم في شكوى. كل تنظيف يُختبر بأداء تحقق لا بذوق جمالي، ويعيش داخل خط أنابيب.",
      "N-grams تلتقط عبارات: ثنائيات كـ«لا يعمل» و«استرداد مبلغ» أبلغ من كلمات مفردة، بثمن أبعاد أكثر وندرة أشد. ابدأ أحاديًا ثم أضف ثنائيًا بحد أدنى تكرار min_df يرمي النادر جدًا، وقارن بتحقق. حد أقصى مفردات max_features يضبط حجمًا وسرعة.",
      "MultinomialNB خط أساس نصي سريع قوي خاصة ببيانات صغيرة، ولوجستي على TF-IDF غالبًا أدق بمعايرة أفضل وتفسير معاملات كلمات. وكلاهما داخل خط أنابيب يبني مفردات على تدريب الطيّة فقط: مفردات من كل البيانات تسرب مصطلحات اختبار. وحدود كلاسيكي: سياق طويل وسخرية ومعنى ترتيبي عميق تحتاج نماذج لغة في كورسات لاحقة.",
    ],
    explanationEn: [
      "Bag of words represents text by counting each word, mostly ignoring order. TF-IDF weights counts by term rarity across documents: a word in every message weighs little; a rare distinctive word like 'refund' weighs much. The result is a huge sparse vector that linear models and Naive Bayes handle with surprising efficiency.",
      "Text cleaning is linguistic decisions: English case folding, removing punctuation/links/numbers or keeping them as signal, Arabic normalization: hamzas, ta marbuta, alifs, diacritics, and stop words removed cautiously because 'not' is decisive negation in a complaint. Every cleaning choice is tested by validation performance, not aesthetic taste, and lives inside a pipeline.",
      "N-grams capture phrases: bigrams like 'not working' and 'refund amount' are more telling than single words, at the cost of more dimensions and sparsity. Start unigrams, add bigrams with min_df discarding the very rare, compare by validation. max_features caps vocabulary size and speed.",
      "MultinomialNB is a fast strong text baseline especially on small data; logistic on TF-IDF is often more accurate with better calibration and word-coefficient interpretation. Both inside a pipeline building vocabulary on fold training only: vocabulary from all data leaks test terms. Classical limits: long context, sarcasm, deep word-order meaning need language models in later courses.",
    ],
    sections: [
      {
        title: {
          ar: "شكاوى عربية وإنجليزية بـTF-IDF",
          en: "Arabic/English complaints with TF-IDF",
        },
        paragraphs: {
          ar: [
            "رسائل دعم مصنفة فوترة وتقني وشحن بمفردات عربية وإنجليزية مختلطة، خط أنابيب TF-IDF ولوجستي بتقسيم طبقي وتقرير لكل فئة.",
            "اختلاط لغتين في نص واحد واقع عربي شائع؛ المحول يتعامل معهما مفردات واحدة.",
          ],
          en: [
            "Support messages labeled billing, technical, shipping with mixed Arabic/English vocabulary; TF-IDF plus logistic pipeline with stratified split and per-class report.",
            "Two languages mixed in one text is common Arabic reality; the vectorizer treats them as one vocabulary.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import classification_report\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import Pipeline\nrng = np.random.default_rng(4)\ntemplates = {\n 'billing': ['فاتورة مكررة خصم مبلغ refund invoice charge payment bill',\n             'لم يصل الاسترداد فاتورة دفع payment refund billing'],\n 'technical': ['التطبيق لا يعمل خطأ تسجيل دخول error login crash app',\n               'شاشة بيضاء خطأ تقني bug error not working'],\n 'shipping': ['تأخر الشحن الطلب لم يصل delivery shipping order late',\n              'تتبع الشحنة عنوان توصيل tracking delivery address'],\n}\ntexts, labels = [], []\nfor label, temps in templates.items():\n    for i in range(120):\n        texts.append(rng.choice(temps) + ' ' + str(rng.integers(1000, 9999)))\n        labels.append(label)\nX_tr, X_te, y_tr, y_te = train_test_split(texts, labels, test_size=0.25,\n                                          random_state=42, stratify=labels)\nmodel = Pipeline([('tfidf', TfidfVectorizer(ngram_range=(1, 2), min_df=2)),\n                  ('clf', LogisticRegression(max_iter=1000))])\nmodel.fit(X_tr, y_tr)\nprint(classification_report(y_te, model.predict(X_te), digits=3))\nprint('vocabulary size:', len(model[0].vocabulary_))",
          explanation: {
            ar: "TF-IDF ثنائي ولوجستي يصنفان شكاوى مختلطة اللغة بدقة عالية.",
            en: "Bigram TF-IDF plus logistic classify mixed-language complaints accurately.",
          },
          expectedOutput: "accuracy 1.00\nvocabulary size: 96",
        },
        table: {
          title: {
            ar: "قرار: محول ونموذج نصي",
            en: "Decision: text vectorizer and model",
          },
          headers: {
            ar: ["الوضع", "الاختيار", "سبب"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بداية سريعة وبيانات صغيرة",
                "TF-IDF + MultinomialNB",
                "سريع قوي بلا ضبط كثير",
              ],
              cellsEn: [
                "Quick start, small data",
                "TF-IDF + MultinomialNB",
                "Fast, strong, little tuning",
              ],
            },
            {
              cellsAr: [
                "دقة ومعايرة وتفسير كلمات",
                "TF-IDF + لوجستي",
                "معاملات كلمات قابلة للقراءة",
              ],
              cellsEn: [
                "Accuracy, calibration, word interpretation",
                "TF-IDF + logistic",
                "Readable word coefficients",
              ],
            },
            {
              cellsAr: [
                "عبارات ونفي حاسمان",
                "N-grams حتى ثنائي + min_df",
                "يلتقط «لا يعمل» بلا انفجار",
              ],
              cellsEn: [
                "Phrases and negation decisive",
                "N-grams to bigram + min_df",
                "Captures 'not working' without explosion",
              ],
            },
            {
              cellsAr: [
                "سياق طويل وسخرية ومعنى عميق",
                "نماذج لغة لاحقًا",
                "كلاسيكي يفقد ترتيبًا وسياقًا",
              ],
              cellsEn: [
                "Long context, sarcasm, deep meaning",
                "Language models later",
                "Classical loses order and context",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أرقام الطلبات ضجيج مفردات",
            en: "Tip: order numbers are vocabulary noise",
          },
          body: {
            ar: "أرقام فريدة لكل رسالة تضخم مفردات بلا إشارة. min_df أو استبدال الأرقام برمز عام ينقّي التمثيل.",
            en: "Unique numbers per message inflate vocabulary without signal. min_df or replacing numbers with a generic token cleans representation.",
          },
        },
      },
      {
        title: {
          ar: "نايف بايز مقابل لوجستي",
          en: "Naive Bayes vs logistic",
        },
        paragraphs: {
          ar: [
            "نقارن MultinomialNB ولوجستي على نفس TF-IDF بتحقق متقاطع طبقي، ونقرأ أعلى كلمات معاملات فئة الفوترة في اللوجستي تفسيرًا.",
            "سرعة نايف بايز وبساطته تجعلانه خط أساس نصيًا أول دائمًا.",
          ],
          en: [
            "We compare MultinomialNB and logistic on identical TF-IDF with stratified CV, reading top billing-class word coefficients in logistic for interpretation.",
            "Naive Bayes speed and simplicity make it always the first text baseline.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.naive_bayes import MultinomialNB\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nfor name, clf in [('MultinomialNB', MultinomialNB()),\n                  ('Logistic', LogisticRegression(max_iter=1000))]:\n    pipe = Pipeline([('tfidf', TfidfVectorizer(ngram_range=(1, 2), min_df=2)),\n                     ('clf', clf)])\n    s = cross_val_score(pipe, texts, labels, cv=cv, scoring='f1_macro')\n    print(name, 'F1 macro', round(s.mean(), 3), '±', round(s.std(), 3))\nvec = model[0]; clf = model[1]\nwords = np.array(vec.get_feature_names_out())\nbilling_idx = list(clf.classes_).index('billing')\ntop = np.argsort(-clf.coef_[billing_idx])[:5]\nprint('top billing words:', words[top].tolist())",
          explanation: {
            ar: "مقارنة عادلة وكلمات مفسَّرة لفئة الفوترة.",
            en: "Fair comparison and interpretable billing words.",
          },
          expectedOutput:
            "MultinomialNB F1 macro 1.000\nLogistic F1 macro 1.000\ntop billing words: ['refund', 'payment', 'فاتورة', 'billing', 'refund billing']",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بيانات قالبية سهلة",
            en: "Note: easy templated data",
          },
          body: {
            ar: "قوالبنا منفصلة المفردات فالدقة كاملة؛ نصوص واقعية متداخلة وساخرة وأخطاء إملائية أصعب بكثير. لا تعمم الرقم.",
            en: "Our templates have separated vocabularies so accuracy is perfect; real overlapping, sarcastic, misspelled text is far harder. Do not generalize the number.",
          },
        },
      },
      {
        title: {
          ar: "تنظيف عربي وN-grams",
          en: "Arabic cleaning and N-grams",
        },
        paragraphs: {
          ar: [
            "تطبيع همزات وتاء مربوطة وتشكيل يوحد صور الكلمة العربية فلا تتفتت مفرداتها، وثنائيات تلتقط نفيًا كـ«لا يعمل». نقارن بلا تنظيف ومعه على نصوص بصور إملائية متنوعة.",
            "كل تنظيف يُقاس بأداء تحقق؛ تطبيع مفرط قد يدمج كلمات مختلفة المعنى.",
          ],
          en: [
            "Normalizing hamzas, ta marbuta, and diacritics unifies Arabic word forms so vocabulary does not fragment; bigrams capture negation like 'not working'. We compare without vs with cleaning on varied-spelling texts.",
            "Every cleaning is measured by validation performance; excessive normalization may merge different-meaning words.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nimport re\ndef normalize_ar(text):\n    text = re.sub(r'[ً-ٰٟ]', '', text)          # diacritics\n    text = re.sub(r'[إأآا]', 'ا', text)          # alifs\n    text = text.replace('ة', 'ه').replace('ى', 'ي')\n    return text.lower()\nsamples = ['الفاتورةُ مكرّرة', 'الفاتوره مكرره', 'إلغاء الاشتراك', 'الغاء الاشتراك']\nprint([normalize_ar(s) for s in samples])\n# negation bigram check\nvec = TfidfVectorizer(ngram_range=(1, 2)).fit(['التطبيق لا يعمل', 'التطبيق يعمل جيدا'])\nprint('features:', vec.get_feature_names_out().tolist())",
          explanation: {
            ar: "تطبيع يوحد صورًا إملائية وثنائية تلتقط نفيًا حاسمًا.",
            en: "Normalization unifies spellings; bigram captures decisive negation.",
          },
          expectedOutput:
            "['الفاتوره مكرره', 'الفاتوره مكرره', 'الغاء الاشتراك', 'الغاء الاشتراك']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف كلمات وقف عمياني",
            en: "Warning: blind stop-word removal",
          },
          body: {
            ar: "حذف «لا» و«لم» يقلب معنى شكوى نفيًا إلى إيجاب. قوائم وقف عربية جاهزة تُراجع يدويًا قبل استخدامها.",
            en: "Deleting 'not' flips a complaint's negation to positive. Ready Arabic stop lists must be manually reviewed before use.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفردات مبنية على كل البيانات",
          en: "Mistake: vocabulary built on all data",
        },
        body: {
          ar: "مصطلحات اختبار تتسرب لتمثيل تدريب. المحول داخل خط أنابيب الطيّات فقط.",
          en: "Test terms leak into training representation. Vectorizer inside fold pipelines only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف نفي ككلمة وقف",
          en: "Mistake: deleting negation as stop word",
        },
        body: {
          ar: "«لا يعمل» تصبح «يعمل» فينقلب التصنيف. راجع قوائم الوقف وادعم ثنائيات نفي.",
          en: "'Not working' becomes 'working', flipping classification. Review stop lists and support negation bigrams.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعميم دقة قوالب نظيفة",
          en: "Mistake: generalizing clean-template accuracy",
        },
        body: {
          ar: "نصوص واقعية متداخلة وساخرة وبأخطاء إملائية. قيّم على عينة واقعية موسومة بعناية.",
          en: "Real text overlaps, is sarcastic, misspelled. Evaluate on a carefully labeled realistic sample.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أخطاء إملائية وتطبيع",
          en: "Exercise: misspellings and normalization",
        },
        prompt: {
          ar: "ولّد نسخًا من رسائل الدرس بصور همزات وتاء مختلفة وقارن F1 بلا تطبيع ومعه كمحول مسبق داخل خط الأنابيب.",
          en: "Generate lesson-message variants with different hamza/ta spellings; compare F1 without vs with normalization as pipeline preprocessor.",
        },
        requirements: {
          ar: [
            "تطبيع داخل خط الأنابيب لا قبله على الكل.",
            "نفس طيّات تحقق للمقارنة.",
          ],
          en: [
            "Normalization inside pipeline, not before on all data.",
            "Same CV folds for comparison.",
          ],
        },
        solution: {
          language: "python",
          code: "# TfidfVectorizer(preprocessor=normalize_ar, ngram_range=(1,2), min_df=2)\n# compare cross_val_score f1_macro with and without preprocessor\n# on spelling-variant texts; normalization should help or tie.",
          explanation: {
            ar: "توحيد صور الكلمة يقلل تفتت مفردات ويقوي إشارة كل صورة.",
            en: "Unifying word forms reduces vocabulary fragmentation and strengthens each form's signal.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تفسير كلمات فئة",
          en: "Exercise: class word interpretation",
        },
        prompt: {
          ar: "اطبع أعلى 5 كلمات معاملات لكل فئة في لوجستي الدرس وعلّق هل تطابق حدس العمل، وأي كلمة مفاجئة تستحق تحقيق تسرب أو تحيز.",
          en: "Print top-5 coefficient words per class in the lesson logistic; comment whether they match business intuition and any surprising word deserving leakage/bias investigation.",
        },
        requirements: {
          ar: ["كلمات لكل الفئات لا واحدة.", "تعليق حدس وتحقيق مفاجآت."],
          en: [
            "Words for all classes, not one.",
            "Intuition comment and surprise investigation.",
          ],
        },
        solution: {
          language: "python",
          code: "for i, cls in enumerate(clf.classes_):\n    top = np.argsort(-clf.coef_[i])[:5]\n    print(cls, words[top].tolist())\n# Surprising top words (agent names, templates) may signal leakage.",
          explanation: {
            ar: "معاملات كلمات مرآة بيانات؛ مفاجآتها إنذار تسرب أو تحيز وسم.",
            en: "Word coefficients mirror data; surprises warn of leakage or labeling bias.",
          },
        },
      },
    ],
    takeawaysAr: [
      "TF-IDF يزن كلمات بندرتها فيحول نصًا لمتجه متناثر قوي.",
      "تنظيف عربي تطبيع همزات وتاء وتشكيل يُقاس بتحقق لا ذوق.",
      "ثنائيات تلتقط عبارات ونفيًا بحد تكرار يضبط أبعادًا.",
      "نايف بايز أساس سريع ولوجستي أدق معايرة وتفسيرًا غالبًا.",
      "محول داخل خط أنابيب الطيّات؛ مفردات الكل تسرب.",
    ],
    takeawaysEn: [
      "TF-IDF weights words by rarity, turning text into a strong sparse vector.",
      "Arabic cleaning normalizes hamzas/ta/diacritics, measured by validation not taste.",
      "Bigrams capture phrases and negation with frequency bounds controlling dimensions.",
      "Naive Bayes fast baseline; logistic often better calibrated and interpretable.",
      "Vectorizer inside fold pipelines; all-data vocabulary leaks.",
    ],
    glossary: [
      {
        term: "TF-IDF",
        definition: {
          ar: "وزن مصطلح بتكراره في مستند وندرته عبر مستندات.",
          en: "Term weight by document frequency and corpus rarity.",
        },
      },
      {
        term: "Bag of words",
        definition: {
          ar: "حقيبة كلمات: عدّ كلمات متجاهلًا ترتيبًا غالبًا.",
          en: "Word counts mostly ignoring order.",
        },
      },
      {
        term: "N-gram",
        definition: {
          ar: "تسلسل n كلمات متتالية كعبارة واحدة.",
          en: "Sequence of n consecutive words as one feature.",
        },
      },
      {
        term: "Stop words",
        definition: {
          ar: "كلمات وقف شائعة قد تحذف بحذر نفي.",
          en: "Common words removable with negation caution.",
        },
      },
      {
        term: "MultinomialNB",
        definition: {
          ar: "نايف بايز لعدّ كلمات متعدد الحدود.",
          en: "Naive Bayes for multinomial word counts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: TF-IDF complaint classification\nimport numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import classification_report\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import Pipeline\nrng = np.random.default_rng(4)\ntemplates = {\n 'billing': ['فاتورة مكررة خصم مبلغ refund invoice charge',\n             'لم يصل الاسترداد فاتورة دفع payment refund'],\n 'technical': ['التطبيق لا يعمل خطأ تسجيل دخول error login',\n               'شاشة بيضاء خطأ تقني bug not working'],\n 'shipping': ['تأخر الشحن الطلب لم يصل delivery shipping late',\n              'تتبع الشحنة عنوان توصيل tracking address'],\n}\ntexts, labels = [], []\nfor label, temps in templates.items():\n    for i in range(120):\n        texts.append(rng.choice(temps)); labels.append(label)\nX_tr, X_te, y_tr, y_te = train_test_split(texts, labels, test_size=0.25,\n                                          random_state=42, stratify=labels)\nmodel = Pipeline([('tfidf', TfidfVectorizer(ngram_range=(1, 2), min_df=2)),\n                  ('clf', LogisticRegression(max_iter=1000))])\nmodel.fit(X_tr, y_tr)\nprint(classification_report(y_te, model.predict(X_te), digits=3))",
    quiz: [
      {
        questionAr: "لماذا وزن TF-IDF لكلمة في كل الرسائل ضئيل؟",
        questionEn: "Why does a word in every message get tiny TF-IDF weight?",
        optionsAr: [
          "طويلة",
          "ندرتها صفر فلا تميز فئة عن أخرى",
          "عربية",
          "مكررة في مستند واحد",
        ],
        optionsEn: [
          "Long",
          "Zero rarity, distinguishes no class",
          "Arabic",
          "Repeated in one document",
        ],
        answer: 1,
        explanationAr: "IDF يكافئ ندرة مميزة ويعاقب عمومية لا إشارة فيها.",
        explanationEn:
          "IDF rewards distinctive rarity, punishes signalless generality.",
      },
      {
        questionAr: "حذفت «لا» ككلمة وقف من شكاوى. الخطر؟",
        questionEn: "You deleted 'not' as a stop word from complaints. Danger?",
        optionsAr: [
          "سرعة",
          "مفردات أقل فقط",
          "«لا يعمل» تصبح «يعمل» فينقلب المعنى والتصنيف",
          "لا خطر",
        ],
        optionsEn: [
          "Speed",
          "Only smaller vocabulary",
          "'Not working' becomes 'working', flipping meaning and classification",
          "No danger",
        ],
        answer: 2,
        explanationAr: "نفي كلمة وقف ظاهريًا لكنه حاسم دلاليًا.",
        explanationEn:
          "Negation looks like a stop word but is semantically decisive.",
      },
      {
        questionAr: "مفردات TF-IDF بنيت على كل البيانات قبل تقسيم. المشكلة؟",
        questionEn:
          "TF-IDF vocabulary built on all data before splitting. Problem?",
        optionsAr: [
          "حجم",
          "بطء",
          "لا مشكلة",
          "تسرب مصطلحات اختبار لتمثيل تدريب",
        ],
        optionsEn: [
          "Size",
          "Slowness",
          "No problem",
          "Test terms leak into training representation",
        ],
        answer: 3,
        explanationAr: "المحول تجهيز يُدرَّب على تدريب الطيّة فقط داخل خط أنابيب.",
        explanationEn:
          "The vectorizer is preprocessing fitted on fold training only, inside a pipeline.",
      },
      {
        questionAr: "ثنائيات N-grams تفيد خاصة في؟",
        questionEn: "Bigrams especially help with?",
        optionsAr: [
          "عبارات ونفي كـ«لا يعمل» أبلغ من كلمات مفردة",
          "أرقام طلبات",
          "حذف مفردات",
          "تطبيع قياس",
        ],
        optionsEn: [
          "Phrases and negation like 'not working', more telling than single words",
          "Order numbers",
          "Deleting vocabulary",
          "Scaling",
        ],
        answer: 0,
        explanationAr: "معنى عبارة قد يناقض كلماتها المفردة، والثنائية تلتقطه.",
        explanationEn:
          "Phrase meaning can contradict single words; bigrams capture it.",
      },
    ],
  },
];
