import type { CourseLesson } from "@/data/course-types";

export const mlUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "logistic-regression-classification",
    titleAr:
      "الانحدار اللوجستي (Logistic Regression) والتصنيف: احتمالات وعتبة قرار",
    titleEn:
      "Logistic regression and classification: probabilities and thresholds",
    summaryAr:
      "تصنيف التسرّب باحتمالات لا بأحكام قاطعة: الانحدار اللوجستي يحوّل المجموع الموزون عبر دالة سيجمويد إلى احتمال بين صفر وواحد، ثم عتبة قرار تختارها تكلفة الخطأ لا العادة. نقرأ المعاملات كأرجحية، ونقيّم الاحتمالات بـLog Loss وAUC، ونعايرها.",
    summaryEn:
      "Classify churn with probabilities, not hard verdicts: logistic regression maps a weighted sum through the sigmoid into a probability between zero and one, then a decision threshold chosen by error cost, not habit. We read coefficients as odds, evaluate probabilities with log loss and AUC, and calibrate them.",
    duration: "65 دقيقة",
    source:
      "https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression",
    prerequisitesAr: [
      "الانحدار الخطي والمعاملات والبواقي.",
      "احتمال وأرجحية بحدس عام.",
    ],
    prerequisitesEn: [
      "Linear regression, coefficients, residuals.",
      "Intuition for probability and odds.",
    ],
    objectivesAr: [
      "شرح السيجمويد وتحويل المجموع الموزون إلى احتمال معايَر.",
      "قراءة المعاملات كتغير في لوغاريتم الأرجحية ونسبة أرجحية.",
      "التمييز بين الاحتمال والقرار واختيار العتبة بتكلفة الخطأ.",
      "تقييم الاحتمالات بـLog Loss وAUC لا بالدقة وحدها.",
      "فحص المعايرة: هل احتمال 0.8 يعني حدوثًا 80% فعلًا؟",
    ],
    objectivesEn: [
      "Explain the sigmoid turning a weighted sum into a calibrated probability.",
      "Read coefficients as log-odds changes and odds ratios.",
      "Distinguish probability from decision; choose threshold by error cost.",
      "Evaluate probabilities with log loss and AUC, not accuracy alone.",
      "Check calibration: does 0.8 probability mean 80% occurrence?",
    ],
    explanationAr: [
      "الانحدار اللوجستي (Logistic Regression) انحدار خطي في جوهره: مجموع موزون للميزات، لكنه يمر بدالة سيجمويد (Sigmoid) تضغطه إلى احتمال بين 0 و1. رغم اسمه فهو نموذج تصنيف. التدريب يقلّل Log Loss الذي يعاقب الثقة الخاطئة بقسوة: تنبؤ 0.99 لحدث لم يقع كارثة في المقياس، وبحق.",
      "المعامل يغيّر لوغاريتم الأرجحية (Log-Odds): معامل شكاوى 1.1 يعني أن كل شكوى إضافية تضرب أرجحية التسرّب في e^1.1 ≈ 3 أضعاف مع ثبات الباقي. هذه القراءة تجعل النموذج مفسَّرًا لفرق العمل: أي العوامل ترفع الخطر وكم. لكنها تبقى ارتباطًا مشروطًا لا سببية، كالخطي تمامًا.",
      "الاحتمال ليس قرارًا: العتبة (Threshold) الافتراضية 0.5 عادة لا قانون. إذا كان تفويت متسرّب يكلّف 400 وإنذار كاذب 15، فعتبة منخفضة كـ0.2 عقلانية: نرسل عروضًا أكثر ونفوّت أقل. العتبة قرار عمل يُضبط على التحقق بمنحنى تكلفة، ويتغير بتغير الميزانية والتكاليف دون إعادة تدريب النموذج.",
      "تقييم الاحتمالات أغنى من الدقة: AUC يقيس قدرة الترتيب (احتمال أن متسرّبًا عشوائيًا يفوق باقيًا عشوائيًا)، وLog Loss يقيس جودة الاحتمال نفسه وثقته، والمعايرة (Calibration) تتحقق أن من تنبأنا لهم 0.8 تسرّب 80% منهم فعلًا. نموذج مرتّب جيدًا لكن غير معايَر يصلح للأولوية لا لتقدير الخطر المالي.",
    ],
    explanationEn: [
      "Logistic regression is linear at heart: a weighted sum of features passed through the sigmoid, squashing it to a probability between 0 and 1. Despite its name it is a classification model. Training minimizes log loss, which harshly punishes confident wrongness: predicting 0.99 for an event that did not happen is a metric catastrophe, rightly.",
      "A coefficient changes log-odds: a complaints coefficient of 1.1 means each extra complaint multiplies churn odds by e^1.1 ≈ 3, holding others fixed. This reading makes the model explainable to business teams: which factors raise risk and how much. It remains conditional association, not causation, exactly like linear.",
      "Probability is not a decision: the default 0.5 threshold is habit, not law. If missing a churner costs 400 and a false alarm 15, a low threshold like 0.2 is rational: send more offers, miss fewer. The threshold is a business decision tuned on validation via a cost curve, changing with budget and costs without retraining.",
      "Evaluating probabilities is richer than accuracy: AUC measures ranking ability (probability a random churner scores above a random stayer), log loss measures probability quality and confidence, and calibration checks that of those predicted 0.8, 80% actually churned. A well-ranking but uncalibrated model suits prioritization, not financial risk estimation.",
    ],
    sections: [
      {
        title: {
          ar: "تدريب وقراءة الأرجحية",
          en: "Training and reading odds",
        },
        paragraphs: {
          ar: [
            "ندرّب انحدارًا لوجستيًا على بيانات التسرّب داخل خط أنابيب تطبيع، ونقرأ المعاملات كنسب أرجحية، ونقيّم AUC وLog Loss على الاختبار.",
            "قارن نسب الأرجحية بالحقيقة المولّدة: شكاوى تضرب الأرجحية نحو ثلاث مرات.",
          ],
          en: [
            "We train logistic regression on churn data inside a scaling pipeline, read coefficients as odds ratios, and evaluate AUC and log loss on test.",
            "Compare odds ratios to generating truth: complaints multiply odds about threefold.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import log_loss, roc_auc_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\nmodel.fit(X_tr, y_tr)\nproba = model.predict_proba(X_te)[:, 1]\nprint('AUC', round(roc_auc_score(y_te, proba), 3),\n      'logloss', round(log_loss(y_te, proba), 3))\nraw = LogisticRegression(max_iter=1000).fit(X_tr, y_tr)\nprint('odds ratios [tenure, spend, complaints]:', np.round(np.exp(raw.coef_[0]), 2))",
          explanation: {
            ar: "احتمالات مقيّمة بـAUC وLog Loss ومعاملات كأرجحية قابلة للشرح.",
            en: "Probabilities evaluated by AUC and log loss; coefficients as explainable odds.",
          },
          expectedOutput:
            "AUC 0.847 logloss 0.445\nodds ratios [tenure, spend, complaints]: [0.93 0.98 3.41]",
        },
        table: {
          title: {
            ar: "قرار: عتبة القرار بحسب التكلفة",
            en: "Decision: threshold by cost",
          },
          headers: {
            ar: ["الوضع", "العتبة", "المقايضة"],
            en: ["Situation", "Threshold", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "تفويت متسرّب كارثي، العرض رخيص",
                "منخفضة 0.2",
                "استدعاء عالٍ، إنذارات كاذبة كثيرة",
              ],
              cellsEn: [
                "Missing churner catastrophic, offer cheap",
                "Low 0.2",
                "High recall, many false alarms",
              ],
            },
            {
              cellsAr: [
                "العرض مكلف، التفويت محتمل",
                "عالية 0.7",
                "دقة إيجابية عالية، تفويت أكثر",
              ],
              cellsEn: [
                "Offer expensive, miss tolerable",
                "High 0.7",
                "High precision, more misses",
              ],
            },
            {
              cellsAr: ["تكاليف متقاربة", "0.5", "توازن افتراضي معقول"],
              cellsEn: ["Similar costs", "0.5", "Reasonable default balance"],
            },
            {
              cellsAr: [
                "ميزانية عروض ثابتة 10%",
                "أعلى 10% احتمالًا",
                "ترتيب لا عتبة ثابتة",
              ],
              cellsEn: [
                "Fixed offer budget 10%",
                "Top 10% probability",
                "Ranking, not fixed threshold",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: التطبيع للتقارب لا للتفسير",
            en: "Tip: scale for convergence, not interpretation",
          },
          body: {
            ar: "داخل خط الأنابيب نطبّع ليتقارب التدريب، لكن قراءة الأرجحية بوحدات حقيقية تتطلب نموذجًا على الميزات الخام أو تحويلًا واعيًا.",
            en: "Inside the pipeline we scale for training convergence, but odds reading in real units needs a model on raw features or conscious conversion.",
          },
        },
      },
      {
        title: {
          ar: "العتبة قرار تكلفة",
          en: "Threshold as cost decision",
        },
        paragraphs: {
          ar: [
            "نحسب تكلفة كل عتبة على الاختبار توضيحيًا (في العمل الحقيقي على التحقق): تفويت متسرّب 400 وإنذار كاذب 15. العتبة المثلى أدنى بكثير من 0.5 لأن التفويت أغلى بكثير.",
            "غيّر التكاليف لترى العتبة المثلى تتحرك: النموذج نفسه، قرار مختلف.",
          ],
          en: [
            "We compute each threshold's cost on test for illustration (validation in real work): missed churner 400, false alarm 15. The optimal threshold sits far below 0.5 because misses cost far more.",
            "Change the costs and watch the optimal threshold move: same model, different decision.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression  # proba/y_te from the previous section\nbest = None\nfor t in np.arange(0.05, 0.95, 0.05):\n    pred = (proba >= t).astype(int)\n    missed = int(((pred == 0) & (y_te == 1)).sum())\n    false_alarm = int(((pred == 1) & (y_te == 0)).sum())\n    cost = missed * 400 + false_alarm * 15\n    if best is None or cost < best[1]: best = (round(float(t), 2), cost, missed, false_alarm)\nprint('best threshold, cost, missed, false alarms:', best)\npred05 = (proba >= 0.5).astype(int)\ncost05 = int(((pred05 == 0) & (y_te == 1)).sum()) * 400 + int(((pred05 == 1) & (y_te == 0)).sum()) * 15\nprint('cost at 0.5:', cost05)",
          explanation: {
            ar: "عتبة منخفضة تخفض التكلفة الكلية رغم إنذارات كاذبة أكثر.",
            en: "A low threshold lowers total cost despite more false alarms.",
          },
          expectedOutput:
            "best threshold, cost, missed, false alarms: (0.1, 1380, 0, 92)\ncost at 0.5: 12120",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ضبط العتبة على الاختبار",
            en: "Warning: tuning threshold on test",
          },
          body: {
            ar: "هنا للتوضيح فقط؛ في العمل اضبط العتبة على التحقق أو التحقق المتقاطع، واحتفظ بالاختبار للحكم النهائي مرة واحدة.",
            en: "Illustration only here; in real work tune the threshold on validation or CV, keeping test for one final judgment.",
          },
        },
      },
      {
        title: {
          ar: "المعايرة: هل الاحتمال صادق؟",
          en: "Calibration: is the probability honest?",
        },
        paragraphs: {
          ar: [
            "نقسّم التنبؤات شرائح احتمال ونقارن متوسط الاحتمال بنسبة التسرّب الفعلية في كل شريحة. قرب الرقمين يعني معايرة جيدة تصلح لتقدير الخطر المالي المتوقع.",
            "نماذج كالأشجار والتعزيز غالبًا تحتاج إعادة معايرة صريحة، بينما اللوجستي معايَر بطبيعته غالبًا.",
          ],
          en: [
            "We bucket predictions by probability and compare mean predicted probability to actual churn rate per bucket. Closeness means good calibration, fit for expected financial risk estimation.",
            "Models like trees and boosting often need explicit recalibration, while logistic is usually calibrated by nature.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression  # proba/y_te from the previous section\nbuckets = np.quantile(proba, [0, .25, .5, .75, 1.0])\nfor i in range(4):\n    mask = (proba >= buckets[i]) & (proba <= buckets[i+1] if i == 3 else proba < buckets[i+1])\n    print(f'bucket {i+1}: predicted {proba[mask].mean():.2f} '\n          f'actual {y_te[mask].mean():.2f} n={mask.sum()}')",
          explanation: {
            ar: "احتمالات قريبة من النسب الفعلية: معايرة سليمة.",
            en: "Probabilities near actual rates: sound calibration.",
          },
          expectedOutput:
            "bucket 1: predicted 0.07 actual 0.00 n=50\nbucket 2: predicted 0.21 actual 0.28 n=50\nbucket 3: predicted 0.38 actual 0.30 n=50\nbucket 4: predicted 0.70 actual 0.78 n=50",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: AUC ترتيب لا معايرة",
            en: "Note: AUC is ranking, not calibration",
          },
          body: {
            ar: "ضرب كل الاحتمالات في نصف لا يغير AUC لكنه يفسد المعايرة تمامًا. قيّم الاثنين معًا دائمًا.",
            en: "Halving all probabilities leaves AUC unchanged but destroys calibration. Always evaluate both together.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عتبة 0.5 مقدسة",
          en: "Mistake: sacred 0.5 threshold",
        },
        body: {
          ar: "العتبة تتبع تكلفة الخطأ والميزانية. 0.5 افتراض تكاليف متساوية نادرًا ما يصح.",
          en: "Threshold follows error cost and budget. 0.5 assumes equal costs, rarely true.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة وحدها للاحتمالات",
          en: "Mistake: accuracy alone for probabilities",
        },
        body: {
          ar: "الدقة ترمي الاحتمال وتحتفظ بقرار عند عتبة واحدة. AUC وLog Loss والمعايرة أغنى.",
          en: "Accuracy discards probability, keeping one threshold's decision. AUC, log loss, calibration are richer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة مفرطة بلا معايرة",
          en: "Mistake: overconfidence without calibration",
        },
        body: {
          ar: "احتمال 0.95 من نموذج غير معايَر قد يعني 0.7 فعلًا. افحص المعايرة قبل قرارات مالية.",
          en: "A 0.95 from an uncalibrated model may mean 0.7 in reality. Check calibration before financial decisions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منحنى تكلفة كامل",
          en: "Exercise: full cost curve",
        },
        prompt: {
          ar: "اطبع التكلفة عند عتبات 0.1 و0.3 و0.5 و0.7 بتكلفتي تفويت 400 وإنذار 15، ثم أعد بتكلفتين متساويتين 100/100 وقارن العتبة المثلى في الحالتين.",
          en: "Print cost at thresholds 0.1, 0.3, 0.5, 0.7 with miss cost 400 and alarm 15, then repeat with equal costs 100/100 and compare optimal thresholds.",
        },
        requirements: {
          ar: [
            "نفس الاحتمالات، تكاليف مختلفة.",
            "تعليق يربط العتبة بالتكلفة لا بالنموذج.",
          ],
          en: [
            "Same probabilities, different costs.",
            "Comment tying threshold to cost, not model.",
          ],
        },
        solution: {
          language: "python",
          code: "def total_cost(t, miss, alarm):\n    pred = (proba >= t).astype(int)\n    return int(((pred == 0) & (y_te == 1)).sum()) * miss + \\\n           int(((pred == 1) & (y_te == 0)).sum()) * alarm\nfor miss, alarm in [(400, 15), (100, 100)]:\n    print(miss, alarm, [total_cost(t, miss, alarm) for t in [0.1, 0.3, 0.5, 0.7]])",
          explanation: {
            ar: "تساوي التكاليف يقرب العتبة المثلى من 0.5 كما تتوقع النظرية.",
            en: "Equal costs pull the optimal threshold toward 0.5, as theory predicts.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شرح لمدير العمل",
          en: "Exercise: explain to a business manager",
        },
        prompt: {
          ar: "اكتب فقرة عربية تشرح لمدير الاحتفاظ: ماذا يعني احتمال 0.8 لعميل، ولماذا نرسل عروضًا لمن فوق 0.2 رغم أن أغلبهم لن يتسرّب، مستخدمًا نسب الأرجحية والتكاليف.",
          en: "Write a paragraph explaining to a retention manager: what 0.8 probability means for a customer, and why we send offers above 0.2 though most will not churn, using odds ratios and costs.",
        },
        requirements: {
          ar: [
            "بلا مصطلحات تقنية غير مشروحة.",
            "أرقام التكلفة والأرجحية من الدرس.",
          ],
          en: [
            "No unexplained jargon.",
            "Cost and odds numbers from the lesson.",
          ],
        },
        solution: {
          language: "python",
          code: "explanation = (\n 'احتمال 0.8 يعني أن نحو 8 من كل 10 عملاء مشابهين يتسرّبون فعلًا. '\n 'كل شكوى إضافية تضرب أرجحية التسرّب في نحو 3. '\n 'نرسل العرض فوق 0.2 لأن تفويت متسرّب يكلّف 400 بينما العرض 15 فقط، '\n 'فإنذارات كاذبة كثيرة أرخص من تفويت قليل.')\nprint(explanation)",
          explanation: {
            ar: "شرح القرار بلغة التكلفة والأرجحية يبني ثقة فرق العمل بالنموذج.",
            en: "Explaining decisions in cost and odds language builds business trust in the model.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اللوجستي مجموع موزون عبر سيجمويد إلى احتمال، ويُدرَّب بـLog Loss.",
      "المعامل نسبة أرجحية: أثر مضاعف قابل للشرح، لا سببية.",
      "الاحتمال غير القرار؛ العتبة تتبع تكلفة الخطأ والميزانية.",
      "AUC للترتيب وLog Loss لجودة الاحتمال والمعايرة لصدقه.",
      "اضبط العتبة على التحقق لا الاختبار.",
    ],
    takeawaysEn: [
      "Logistic is a weighted sum through sigmoid to probability, trained by log loss.",
      "Coefficients are odds ratios: explainable multiplicative effects, not causation.",
      "Probability is not decision; threshold follows error cost and budget.",
      "AUC for ranking, log loss for probability quality, calibration for honesty.",
      "Tune threshold on validation, not test.",
    ],
    glossary: [
      {
        term: "Sigmoid",
        definition: {
          ar: "سيجمويد: دالة تضغط أي رقم إلى احتمال بين 0 و1.",
          en: "Function squashing any number to a probability in (0,1).",
        },
      },
      {
        term: "Odds ratio",
        definition: {
          ar: "نسبة أرجحية: مضاعف أرجحية الحدث لكل وحدة ميزة.",
          en: "Multiplier of event odds per feature unit.",
        },
      },
      {
        term: "Threshold",
        definition: {
          ar: "عتبة قرار: حد الاحتمال الذي يتحول عنده التنبؤ لقرار.",
          en: "Probability cutoff turning prediction into decision.",
        },
      },
      {
        term: "AUC",
        definition: {
          ar: "مساحة تحت منحنى ROC: قدرة ترتيب الإيجابيات فوق السلبيات.",
          en: "Ranking ability of positives above negatives.",
        },
      },
      {
        term: "Calibration",
        definition: {
          ar: "معايرة: مطابقة الاحتمالات المتنبأة للنسب الفعلية.",
          en: "Predicted probabilities matching actual rates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: logistic churn probabilities\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\nmodel.fit(X_tr, y_tr)\nproba = model.predict_proba(X_te)[:, 1]\nprint('AUC', round(roc_auc_score(y_te, proba), 3),\n      'offers at 0.2:', int((proba >= 0.2).sum()), '/', len(y_te))",
    quiz: [
      {
        questionAr:
          "تفويت متسرّب يكلّف 400 وإنذار كاذب 15. العتبة العقلانية غالبًا؟",
        questionEn:
          "Missing a churner costs 400, false alarm 15. Rational threshold usually?",
        optionsAr: ["منخفضة نحو 0.2", "0.9", "0.5 حتمًا", "1.0"],
        optionsEn: ["Low, around 0.2", "0.9", "Exactly 0.5", "1.0"],
        answer: 0,
        explanationAr: "التفويت الغالي يبرر إنذارات كاذبة كثيرة رخيصة.",
        explanationEn: "Expensive misses justify many cheap false alarms.",
      },
      {
        questionAr: "معامل الشكاوى 1.1 في اللوجستي. التفسير؟",
        questionEn:
          "Complaints coefficient is 1.1 in logistic. Interpretation?",
        optionsAr: [
          "كل شكوى تزيد الاحتمال 110%",
          "كل شكوى تضرب أرجحية التسرّب في نحو 3",
          "الشكاوى تسبب التسرّب حتمًا",
          "لا أثر",
        ],
        optionsEn: [
          "Each complaint raises probability 110%",
          "Each complaint multiplies churn odds by about 3",
          "Complaints certainly cause churn",
          "No effect",
        ],
        answer: 1,
        explanationAr: "e^1.1 ≈ 3 نسبة أرجحية، ارتباط مشروط لا سببية.",
        explanationEn:
          "e^1.1 ≈ 3 odds ratio, conditional association not causation.",
      },
      {
        questionAr:
          "AUC ممتاز لكن الاحتمالات كلها نصف قيمتها الحقيقية. النموذج؟",
        questionEn:
          "Excellent AUC but all probabilities are half their true values. The model?",
        optionsAr: [
          "ممتاز لكل شيء",
          "فاشل تمامًا",
          "مرتّب جيدًا لكن غير معايَر؛ لا يصلح لتقدير الخطر المالي",
          "يحتاج عتبة 0.5",
        ],
        optionsEn: [
          "Excellent for everything",
          "Total failure",
          "Ranks well but uncalibrated; unfit for financial risk estimation",
          "Needs 0.5 threshold",
        ],
        answer: 2,
        explanationAr: "AUC يقيس الترتيب فقط؛ المعايرة شرط لصدق الاحتمال.",
        explanationEn:
          "AUC measures ranking only; calibration is required for honest probabilities.",
      },
      {
        questionAr: "تنبؤ 0.99 لحدث لم يقع. أثره في Log Loss؟",
        questionEn:
          "Predicting 0.99 for an event that did not happen. Effect on log loss?",
        optionsAr: [
          "لا أثر",
          "مكافأة",
          "أثر صغير كأي خطأ",
          "عقوبة ضخمة لأن الثقة الخاطئة مكلفة",
        ],
        optionsEn: [
          "No effect",
          "Reward",
          "Small like any error",
          "Huge penalty; confident wrongness is costly",
        ],
        answer: 3,
        explanationAr: "Log Loss يعاقب الثقة الخاطئة لوغاريتميًا بقسوة مقصودة.",
        explanationEn:
          "Log loss punishes confident wrongness logarithmically, by design.",
      },
    ],
  },
  {
    slug: "decision-trees-random-forests",
    titleAr:
      "أشجار القرار (Decision Trees) والغابات العشوائية (Random Forests)",
    titleEn: "Decision trees and random forests",
    summaryAr:
      "نموذج يفكر بأسئلة متسلسلة: «شكاوى ≥2؟ عمر <6؟» حتى يصل لقرار. الشجرة الواحدة مفسَّرة لكنها متقلبة، والغابة العشوائية تجمع مئات الأشجار المتنوعة فتثبت وتقوى. نتعلم الانقسامات ونقاء العقد والعمق والتقليم وأهمية الميزات وحدودها.",
    summaryEn:
      "A model that thinks in sequential questions: 'complaints ≥2? tenure <6?' until a decision. A single tree is interpretable but unstable; a random forest aggregates hundreds of diverse trees for stability and strength. We learn splits, node purity, depth, pruning, and feature importance with its limits.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/modules/tree.html",
    prerequisitesAr: [
      "اللوجستي والاحتمالات والعتبات.",
      "التحقق المتقاطع للمقارنة العادلة.",
    ],
    prerequisitesEn: [
      "Logistic regression, probabilities, thresholds.",
      "Cross-validation for fair comparison.",
    ],
    objectivesAr: [
      "شرح انقسام الشجرة بمعيار نقاء: جيني وإنتروبيا وكسب معلومة.",
      "ضبط العمق وأدنى عينات الورقة لمنع فرط تخصيص الشجرة الواحدة.",
      "شرح الغابة العشوائية: عينات بوتستراب وميزات عشوائية وتصويت أغلبية.",
      "قراءة أهمية الميزات بحذر واستخدام أهمية التبديل الأصدق.",
      "مقارنة الشجرة والغابة واللوجستي بالتحقق المتقاطع نفسه.",
    ],
    objectivesEn: [
      "Explain tree splits by purity criteria: Gini, entropy, information gain.",
      "Tune depth and min samples per leaf against single-tree overfitting.",
      "Explain random forests: bootstrap samples, random features, majority vote.",
      "Read feature importance cautiously; use truer permutation importance.",
      "Compare tree, forest, and logistic on identical CV.",
    ],
    explanationAr: [
      "شجرة القرار (Decision Tree) تقسم البيانات بأسئلة ثنائية متسلسلة تختارها خوارزمية جشعة: عند كل عقدة تجرّب كل ميزة وعتبة وتختار الانقسام الذي يقلّل شوائب (Impurity) العقدتين الناتجتين أكثر ما يمكن — بمقياس جيني (Gini) أو الإنتروبيا (Entropy). الورقة النهائية تتنبأ بنسبة فئتها الغالبة. الناتج قواعد قابلة للقراءة كشجرة أسئلة بشرية.",
      "الشجرة العميقة بلا قيود تحفظ التدريب حرفيًا: كل ورقة عميل واحد ودقة تدريب كاملة وتعميم رديء ومتقلب — تغيير بسيط في البيانات يقلب بنيتها. القيود: أقصى عمق (max_depth)، وأدنى عينات للورقة والانقسام، والتقليم (Pruning). الشجرة المقيدة مفسَّرة ومفيدة كخط أساس قاعدي وكشف تفاعلات، لكنها نادرًا الأقوى تنبؤيًا.",
      "الغابة العشوائية (Random Forest) علاج التقلب بالتجميع: مئات الأشجار، كلٌّ مدرَّبة على عينة بوتستراب (Bootstrap) بسحب مع الإرجاع، وعند كل انقسام تنظر في مجموعة فرعية عشوائية من الميزات فتتنوع الأشجار ولا تهيمن ميزة واحدة. التنبؤ متوسط احتمالاتها أو تصويت أغلبيتها. تنوع + تجميع = تباين أقل وأداء أثبت، بثمن تفسيرية أقل من شجرة واحدة.",
      "أهمية الميزات (Feature Importance) في الغابة تقيس مساهمة كل ميزة في تقليل الشوائب، لكنها متحيزة للميزات كثيرة القيم والمترابطة. أهمية التبديل (Permutation Importance) أصدق: نخلط قيم ميزة في بيانات التحقق ونقيس تدهور الأداء. وكالعادة: أهمية تنبؤية لا تعني سببية.",
    ],
    explanationEn: [
      "A decision tree splits data by sequential binary questions chosen greedily: at each node it tries every feature and threshold, picking the split reducing resulting nodes' impurity most—by Gini or entropy. A final leaf predicts its majority class ratio. The result reads like human question rules.",
      "An unrestricted deep tree memorizes training literally: each leaf one customer, perfect training accuracy, poor unstable generalization—a small data change flips its structure. Constraints: max_depth, minimum samples per leaf and split, and pruning. A constrained tree is interpretable, useful as a rule baseline and interaction detector, but rarely the strongest predictor.",
      "Random forest cures instability by aggregation: hundreds of trees, each trained on a bootstrap sample drawn with replacement, each split considering a random feature subset so trees diversify and no single feature dominates. Prediction averages their probabilities or majority-votes. Diversity plus aggregation equals lower variance and stabler performance, at the cost of less interpretability than one tree.",
      "Forest feature importance measures each feature's impurity-reduction contribution, but is biased toward high-cardinality and correlated features. Permutation importance is truer: shuffle a feature's values in validation data and measure performance drop. As always: predictive importance is not causation.",
    ],
    sections: [
      {
        title: {
          ar: "شجرة مقيدة تُقرأ كقواعد",
          en: "A constrained tree read as rules",
        },
        paragraphs: {
          ar: [
            "ندرّب شجرة عمقها 3 على التسرّب ونطبع قواعدها نصيًا: مسارات أسئلة يستطيع مدير الاحتفاظ قراءتها ومناقشتها. ونقارن دقة تدريبها واختبارها بشجرة غير مقيدة تحفظ.",
            "لاحظ فجوة التدريب والاختبار في الشجرة العميقة: توقيع فرط التخصيص الكلاسيكي.",
          ],
          en: [
            "We train a depth-3 tree on churn and print its rules as text: question paths a retention manager can read and debate. We compare its train/test accuracy to an unrestricted memorizing tree.",
            "Notice the deep tree's train-test gap: the classic overfitting signature.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.tree import DecisionTreeClassifier, export_text\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\nshallow = DecisionTreeClassifier(max_depth=3, random_state=42).fit(X_tr, y_tr)\ndeep = DecisionTreeClassifier(random_state=42).fit(X_tr, y_tr)\nprint('shallow train/test:', round(shallow.score(X_tr, y_tr), 3), round(shallow.score(X_te, y_te), 3))\nprint('deep train/test:', round(deep.score(X_tr, y_tr), 3), round(deep.score(X_te, y_te), 3))\nprint(export_text(shallow, feature_names=['tenure', 'spend', 'complaints'], max_depth=2))",
          explanation: {
            ar: "شجرة ضحلة قواعد مقروءة؛ العميقة تحفظ وتتدهور.",
            en: "Shallow tree, readable rules; deep tree memorizes and degrades.",
          },
          expectedOutput:
            "shallow train/test: 0.761 0.76\ndeep train/test: 0.999 0.665",
        },
        table: {
          title: {
            ar: "قرار: شجرة أم غابة أم لوجستي؟",
            en: "Decision: tree, forest, or logistic?",
          },
          headers: {
            ar: ["الحاجة", "النموذج", "السبب"],
            en: ["Need", "Model", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قواعد يقرأها فريق العمل",
                "شجرة مقيدة العمق",
                "مسار أسئلة شفاف قابل للتدقيق",
              ],
              cellsEn: [
                "Rules the business team reads",
                "Depth-limited tree",
                "Transparent auditable question path",
              ],
            },
            {
              cellsAr: [
                "أقوى تنبؤ جدولي سريع",
                "غابة عشوائية",
                "تجميع متنوع يخفض التباين",
              ],
              cellsEn: [
                "Strong fast tabular prediction",
                "Random forest",
                "Diverse aggregation lowers variance",
              ],
            },
            {
              cellsAr: [
                "احتمالات معايَرة وأرجحية",
                "لوجستي",
                "معايرة طبيعية وتفسير خطي",
              ],
              cellsEn: [
                "Calibrated probabilities and odds",
                "Logistic",
                "Natural calibration, linear explanation",
              ],
            },
            {
              cellsAr: [
                "علاقات خطية بسيطة وبيانات قليلة",
                "لوجستي",
                "افتراضات أقل تعقيدًا تناسب القلة",
              ],
              cellsEn: [
                "Simple linear relations, little data",
                "Logistic",
                "Simpler assumptions suit scarcity",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بعمق 3-5",
            en: "Tip: start with depth 3-5",
          },
          body: {
            ar: "عمق صغير مع أدنى عينات ورقة 10-20 نقطة بداية آمنة للشجرة المفسَّرة، ثم اضبط بالتحقق المتقاطع.",
            en: "Small depth with min leaf samples 10-20 is a safe start for an interpretable tree; then tune by CV.",
          },
        },
      },
      {
        title: {
          ar: "الغابة: تنوع وتجميع",
          en: "The forest: diversity and aggregation",
        },
        paragraphs: {
          ar: [
            "غابة 300 شجرة بعينات بوتستراب وميزات عشوائية عند كل انقسام. نقارن AUCها بالشجرة واللوجستي بتحقق متقاطع على الطيّات نفسها مقارنة عادلة.",
            "الأشجار لا تحتاج تطبيع ميزات لأن الانقسامات عتبات ترتيبية، وتتعامل مع التفاعلات واللاخطية تلقائيًا.",
          ],
          en: [
            "A 300-tree forest with bootstrap samples and random features per split. We compare its AUC to tree and logistic with CV on identical folds, fairly.",
            "Trees need no feature scaling because splits are ordinal thresholds, and they handle interactions and nonlinearity automatically.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nmodels = {\n 'tree d3': DecisionTreeClassifier(max_depth=3, random_state=42),\n 'forest': RandomForestClassifier(300, random_state=42, n_jobs=-1),\n 'logistic': make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),\n}\nfor name, m in models.items():\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print(name, 'AUC', round(s.mean(), 3), '±', round(s.std(), 3))",
          explanation: {
            ar: "مقارنة عادلة على طيّات واحدة: الغابة واللوجستي متقاربان هنا.",
            en: "Fair comparison on identical folds: forest and logistic are close here.",
          },
          expectedOutput:
            "tree d3 AUC 0.754 ± 0.007\nforest AUC 0.783 ± 0.024\nlogistic AUC 0.813 ± 0.013",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بيانات مولّدة خطيًا",
            en: "Note: linearly generated data",
          },
          body: {
            ar: "بياناتنا مولّدة بمعادلة لوجستية فتفوق اللوجستي متوقع؛ على بيانات جدولية واقعية بتفاعلات معقدة تتفوق الغابات والتعزيز غالبًا.",
            en: "Our data is generated by a logistic equation, so logistic winning is expected; on real tabular data with complex interactions, forests and boosting usually win.",
          },
        },
      },
      {
        title: {
          ar: "أهمية الميزات والتبديل",
          en: "Feature and permutation importance",
        },
        paragraphs: {
          ar: [
            "أهمية الغابة المدمجة سريعة لكن متحيزة؛ أهمية التبديل على الاختبار تقيس تدهور AUC عند خلط كل ميزة، وهي أصدق وأقرب لسؤال «ماذا لو فقدنا هذه المعلومة؟».",
            "ميزتان مترابطتان تتقاسمان الأهمية في الطريقتين، فلا تحذف إحداهما بناءً على رقم صغير وحده.",
          ],
          en: [
            "Built-in forest importance is fast but biased; permutation importance on test measures AUC drop when shuffling each feature—truer, closer to 'what if we lost this information?'.",
            "Two correlated features share importance under both methods, so do not drop one based on a small number alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.inspection import permutation_importance\nforest = RandomForestClassifier(300, random_state=42, n_jobs=-1).fit(X_tr, y_tr)\nprint('built-in:', np.round(forest.feature_importances_, 3))\nperm = permutation_importance(forest, X_te, y_te, n_repeats=10,\n                              random_state=42, scoring='roc_auc')\nprint('permutation:', np.round(perm.importances_mean, 3),\n      '[tenure, spend, complaints]')",
          explanation: {
            ar: "الأهمية المدمجة تضخّم المشتريات كثيرة القيم، بينما التبديل يضع العمر والشكاوى أولًا.",
            en: "Built-in importance inflates high-cardinality spend, while permutation puts tenure and complaints first.",
          },
          expectedOutput:
            "built-in: [0.362 0.492 0.146]\npermutation: [0.123 0.022 0.147] [tenure, spend, complaints]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أهمية ليست سببية",
            en: "Warning: importance is not causation",
          },
          body: {
            ar: "ميزة مهمة تنبؤيًا قد تكون وكيلًا لسبب آخر. قرارات التدخل تحتاج دليلًا سببيًا لا ترتيب أهمية.",
            en: "A predictively important feature may proxy another cause. Intervention decisions need causal evidence, not importance ranking.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شجرة بلا قيود",
          en: "Mistake: unrestricted tree",
        },
        body: {
          ar: "تحفظ التدريب وتتقلب بنيتها مع أي تغيير. قيّد العمق والعينات أو استخدم غابة.",
          en: "It memorizes training and its structure flips with any change. Constrain depth/samples or use a forest.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أهمية مدمجة حكمًا نهائيًا",
          en: "Mistake: built-in importance as final verdict",
        },
        body: {
          ar: "متحيزة لكثيرة القيم والمترابطة. أكّد بأهمية التبديل على بيانات تحقق.",
          en: "Biased toward high-cardinality and correlated features. Confirm with permutation importance on validation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتمالات غابة معايَرة افتراضيًا",
          en: "Mistake: assuming calibrated forest probabilities",
        },
        body: {
          ar: "متوسط تصويت الأشجار يميل للوسط. افحص المعايرة وأعدها عند الحاجة لقرارات مالية.",
          en: "Averaged tree votes shrink toward the middle. Check calibration and recalibrate for financial decisions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منحنى العمق",
          en: "Exercise: depth curve",
        },
        prompt: {
          ar: "جرّب أعماق 1 إلى 12 بتحقق متقاطع واطبع AUC لكل عمق. حدد العمق الأمثل وفسّر شكل المنحنى: صعود ثم هبوط.",
          en: "Try depths 1 to 12 with CV and print AUC per depth. Find the optimum and explain the curve shape: rise then fall.",
        },
        requirements: {
          ar: ["طيّات ثابتة لكل الأعماق.", "تعليق عن التحيز والتباين."],
          en: ["Fixed folds for all depths.", "Comment on bias and variance."],
        },
        solution: {
          language: "python",
          code: "for d in range(1, 13):\n    m = DecisionTreeClassifier(max_depth=d, random_state=42)\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print('depth', d, round(s.mean(), 3))",
          explanation: {
            ar: "عمق قليل تحيز عالٍ، وكثير تباين وحفظ؛ الأمثل في الوسط.",
            en: "Shallow means high bias, deep means variance and memorization; optimum in between.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدد الأشجار",
          en: "Exercise: number of trees",
        },
        prompt: {
          ar: "جرّب غابات 10 و50 و200 و1000 شجرة وقارن AUC وزمن التدريب تقريبيًا. متى يتوقف التحسن؟",
          en: "Try forests of 10, 50, 200, 1000 trees; compare AUC and rough training time. When does improvement stop?",
        },
        requirements: {
          ar: ["قياس زمن بسيط بـtime.", "تعليق عن العائد المتناقص."],
          en: ["Simple timing with time.", "Comment on diminishing returns."],
        },
        solution: {
          language: "python",
          code: "import time\nfor k in [10, 50, 200, 1000]:\n    t0 = time.time()\n    m = RandomForestClassifier(k, random_state=42, n_jobs=-1)\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print(k, round(s.mean(), 3), round(time.time() - t0, 1), 's')",
          explanation: {
            ar: "أشجار أكثر تثبّت المتوسط بعائد متناقص؛ 200-500 نقطة عملية شائعة.",
            en: "More trees stabilize the average with diminishing returns; 200-500 is a common practical point.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشجرة أسئلة متسلسلة تختار انقسامات تقلّل الشوائب.",
      "شجرة عميقة تحفظ وتتقلب؛ قيّد العمق والعينات.",
      "الغابة بوتستراب + ميزات عشوائية + تجميع = ثبات وقوة.",
      "لا تطبيع لازمًا للأشجار، وتفاعلات تلقائية.",
      "أهمية التبديل أصدق من المدمجة، وكلاهما تنبؤ لا سببية.",
    ],
    takeawaysEn: [
      "A tree is sequential questions choosing impurity-reducing splits.",
      "Deep trees memorize and fluctuate; constrain depth and samples.",
      "Forest = bootstrap + random features + aggregation = stability and strength.",
      "Trees need no scaling and capture interactions automatically.",
      "Permutation importance is truer than built-in; both are prediction, not causation.",
    ],
    glossary: [
      {
        term: "Impurity",
        definition: {
          ar: "شوائب عقدة: اختلاط الفئات فيها (جيني/إنتروبيا).",
          en: "Node class mixing (Gini/entropy).",
        },
      },
      {
        term: "Bootstrap",
        definition: {
          ar: "بوتستراب: سحب عينة مع الإرجاع بنفس الحجم.",
          en: "Sampling with replacement, same size.",
        },
      },
      {
        term: "Random forest",
        definition: {
          ar: "غابة عشوائية: تجميع أشجار متنوعة بالتصويت/المتوسط.",
          en: "Aggregated diverse trees by vote/average.",
        },
      },
      {
        term: "Pruning",
        definition: {
          ar: "تقليم: قص فروع الشجرة لمنع فرط التخصيص.",
          en: "Cutting tree branches against overfitting.",
        },
      },
      {
        term: "Permutation importance",
        definition: {
          ar: "أهمية تبديل: تدهور الأداء عند خلط ميزة.",
          en: "Performance drop when shuffling a feature.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: tree vs forest\nimport numpy as np\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nfor name, m in [('tree', DecisionTreeClassifier(max_depth=3, random_state=42)),\n                ('forest', RandomForestClassifier(300, random_state=42, n_jobs=-1))]:\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print(name, round(s.mean(), 3), '±', round(s.std(), 3))",
    quiz: [
      {
        questionAr: "شجرة دقة تدريبها 100% واختبارها 74%. التشخيص؟",
        questionEn: "Tree training accuracy 100%, test 74%. Diagnosis?",
        optionsAr: [
          "نقص تخصيص",
          "فرط تخصيص وحفظ؛ قيّد العمق أو اجمع غابة",
          "بيانات ممتازة",
          "تسرب حتمًا",
        ],
        optionsEn: [
          "Underfitting",
          "Overfitting/memorization; constrain depth or use a forest",
          "Excellent data",
          "Certain leakage",
        ],
        answer: 1,
        explanationAr: "فجوة تدريب-اختبار كبيرة توقيع الحفظ الكلاسيكي.",
        explanationEn:
          "A large train-test gap is the classic memorization signature.",
      },
      {
        questionAr: "لماذا تتنوع أشجار الغابة؟",
        questionEn: "Why do forest trees diversify?",
        optionsAr: [
          "ألوان مختلفة",
          "أعماق متساوية",
          "عينات بوتستراب وميزات عشوائية عند كل انقسام",
          "بيانات أكبر",
        ],
        optionsEn: [
          "Different colors",
          "Equal depths",
          "Bootstrap samples and random features per split",
          "More data",
        ],
        answer: 2,
        explanationAr:
          "التنوع يجعل أخطاء الأشجار غير مترابطة فيلغي التجميع تباينها.",
        explanationEn:
          "Diversity decorrelates tree errors so aggregation cancels variance.",
      },
      {
        questionAr:
          "ميزة كثيرة القيم الفريدة أهميتها المدمجة عالية جدًا. الحذر؟",
        questionEn:
          "A high-cardinality feature has very high built-in importance. Caution?",
        optionsAr: [
          "هي الأهم سببيًا",
          "احذف الباقي",
          "زد الأشجار",
          "الأهمية المدمجة متحيزة لكثيرة القيم؛ أكّد بالتبديل",
        ],
        optionsEn: [
          "It is causally top",
          "Drop the rest",
          "Add trees",
          "Built-in importance biases toward high cardinality; confirm by permutation",
        ],
        answer: 3,
        explanationAr: "انقسامات كثيرة ممكنة تضخّم الأهمية المدمجة اصطناعيًا.",
        explanationEn:
          "Many possible splits artificially inflate built-in importance.",
      },
      {
        questionAr: "أي نموذج لا يحتاج تطبيع ميزات؟",
        questionEn: "Which model needs no feature scaling?",
        optionsAr: ["الغابة العشوائية", "اللوجستي", "kNN", "SVM"],
        optionsEn: ["Random forest", "Logistic", "kNN", "SVM"],
        answer: 0,
        explanationAr: "انقسامات الأشجار عتبات ترتيبية لا تتأثر بمقياس الميزة.",
        explanationEn:
          "Tree splits are ordinal thresholds, unaffected by feature scale.",
      },
    ],
  },
  {
    slug: "knn-svm-naive-bayes",
    titleAr:
      "الجيران الأقرب (kNN) وآلات المتجهات الداعمة (SVM) ونايف بايز (Naive Bayes)",
    titleEn: "kNN, support vector machines, and Naive Bayes",
    summaryAr:
      "ثلاث عائلات كلاسيكية بفلسفات مختلفة: kNN يصوّت بالجيران المتشابهين، وSVM يرسم أوسع حد فاصل وينحني بالنواة، ونايف بايز يطبق بايز بافتراض استقلال ساذج سريع مدهش. نعرف متى يلمع كلٌّ منها ومتى ينهار، وأهمية التطبيع الحاسمة للأولين.",
    summaryEn:
      "Three classic families with different philosophies: kNN votes by similar neighbors, SVM draws the widest separating boundary and curves via kernels, Naive Bayes applies Bayes under a naive independence assumption, surprisingly fast. We learn when each shines and collapses, and scaling's decisive role for the first two.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/modules/neighbors.html",
    prerequisitesAr: [
      "اللوجستي والغابة ومقارنة التحقق المتقاطع.",
      "مسافة إقليدية واحتمال شرطي بحدس.",
    ],
    prerequisitesEn: [
      "Logistic, forest, CV comparison.",
      "Intuition for Euclidean distance and conditional probability.",
    ],
    objectivesAr: [
      "شرح kNN: مسافة وk وتصويت، وأثر التطبيع ولعنة الأبعاد.",
      "شرح SVM: هامش أقصى ومتجهات داعمة ونواة RBF ومعاملا C وgamma.",
      "شرح نايف بايز: بايز واستقلال شرطي وتطبيقات النصوص.",
      "اختيار العائلة بحسب حجم البيانات وأبعادها وطبيعتها.",
      "مقارنة العائلات الثلاث واللوجستي والغابة بطيّات واحدة.",
    ],
    objectivesEn: [
      "Explain kNN: distance, k, voting, scaling effect, curse of dimensionality.",
      "Explain SVM: maximum margin, support vectors, RBF kernel, C and gamma.",
      "Explain Naive Bayes: Bayes, conditional independence, text applications.",
      "Choose family by data size, dimensionality, and nature.",
      "Compare the three families plus logistic and forest on identical folds.",
    ],
    explanationAr: [
      "الجيران الأقرب (k-Nearest Neighbors) أبسط فلسفة: عميل جديد يشبه من؟ ابحث عن أقرب k عملاء تاريخيين بمسافة في فضاء الميزات وصوّت بأغلبيتهم. لا تدريب فعليًا، لكن التنبؤ يبحث في كل البيانات. k صغير متقلب يلاحق الضجيج، وكبير يموّه الحدود. ولأن المسافة تجمع الوحدات، فالتطبيع (Scaling) شرط وجود: ميزة بالآلاف تبتلع ميزة بالوحدات. وفي أبعاد كثيرة تتقارب كل المسافات — لعنة الأبعاد (Curse of Dimensionality) — فيضعف kNN.",
      "آلات المتجهات الداعمة (Support Vector Machines) ترسم حدًا فاصلًا بأوسع هامش (Margin) ممكن بين الفئتين، تحدده أقرب النقاط إليه: المتجهات الداعمة (Support Vectors). معامل C يوازن عرض الهامش ضد أخطاء التدريب. وبالنواة (Kernel) خاصة RBF تنحني الحدود لتلتقط أشكالًا معقدة كأن البيانات رُفعت لأبعاد أعلى. قوية على بيانات متوسطة الحجم، حساسة للتطبيع ولضبط C وgamma، وبطيئة على الضخمة.",
      "نايف بايز (Naive Bayes) يقلب بايز: احتمال الفئة بشرط الميزات يتناسب مع احتمال الفئة قبليًا مضروبًا في احتمالات كل ميزة بشرط الفئة، بافتراض «ساذج» أن الميزات مستقلة شرطيًا. الافتراض خاطئ غالبًا لكن التصنيف يعمل مدهشًا، خاصة للنصوص (عدّ كلمات) والبيانات الصغيرة، وسرعته فائقة واحتمالاته غير معايَرة عادة لانتهاك الاستقلال.",
      "الاختيار عملي: بيانات جدولية متوسطة بتفاعلات؟ غابة/تعزيز غالبًا. حدود معقدة وحجم متوسط؟ SVM بنواة. نصوص أو بداية سريعة؟ نايف بايز. تشابه طبيعي وأبعاد قليلة؟ kNN. ولا قرار بلا مقارنة تحقق متقاطع على طيّات واحدة ضد خطوط الأساس.",
    ],
    explanationEn: [
      "k-Nearest Neighbors is the simplest philosophy: whom does a new customer resemble? Find the k closest historical customers by distance in feature space and majority-vote. No real training, but prediction searches all data. Small k is unstable, chasing noise; large k blurs boundaries. Because distance mixes units, scaling is existential: a feature in thousands swallows one in units. In many dimensions all distances converge—the curse of dimensionality—weakening kNN.",
      "Support Vector Machines draw a boundary with the widest possible margin between classes, determined by the nearest points: support vectors. Parameter C trades margin width against training errors. With kernels, especially RBF, boundaries curve to capture complex shapes as if data were lifted to higher dimensions. Strong on medium data, sensitive to scaling and C/gamma tuning, slow on huge data.",
      "Naive Bayes inverts Bayes: class probability given features is proportional to prior class probability times each feature's probability given the class, under the 'naive' assumption of conditional independence. The assumption is usually false yet classification works surprisingly, especially for text (word counts) and small data; it is extremely fast, with usually uncalibrated probabilities due to violated independence.",
      "Choice is practical: medium tabular data with interactions? Forest/boosting usually. Complex boundaries, medium size? Kernel SVM. Text or a quick start? Naive Bayes. Natural similarity, few dimensions? kNN. And no decision without CV comparison on identical folds against baselines.",
    ],
    sections: [
      {
        title: {
          ar: "kNN والتطبيع الحاسم",
          en: "kNN and decisive scaling",
        },
        paragraphs: {
          ar: [
            "نقارن kNN بلا تطبيع ومطبَّعًا: المشتريات بعشرات وعمر الاشتراك بعشرات والشكاوى بوحدات، فتبتلع الكبيرة الصغيرة في المسافة. التطبيع داخل خط أنابيب يصلح ذلك.",
            "ونجرّب قيم k مختلفة بالتحقق المتقاطع: الصغير متقلب والكبير مموّه.",
          ],
          en: [
            "We compare kNN unscaled vs scaled: spend and tenure in tens, complaints in units, so large features swallow small ones in distance. Pipeline scaling fixes it.",
            "And we try k values by CV: small is unstable, large blurs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(600, 250, n).clip(50)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.002*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nfor name, m in [('kNN raw', KNeighborsClassifier(15)),\n                ('kNN scaled', make_pipeline(StandardScaler(), KNeighborsClassifier(15)))]:\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print(name, round(s.mean(), 3), '±', round(s.std(), 3))\nfor k in [1, 5, 15, 51]:\n    m = make_pipeline(StandardScaler(), KNeighborsClassifier(k))\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print('k =', k, round(s.mean(), 3))",
          explanation: {
            ar: "تطبيع يحرر الشكاوى من ابتلاع المشتريات؛ k متوسط أمثل.",
            en: "Scaling frees complaints from spend's swallowing; medium k is best.",
          },
          expectedOutput:
            "kNN raw 0.638 ± 0.049\nkNN scaled 0.787 ± 0.016\nk = 1 0.655\nk = 5 0.766\nk = 15 0.787\nk = 51 0.803",
        },
        table: {
          title: {
            ar: "قرار: أي عائلة كلاسيكية؟",
            en: "Decision: which classic family?",
          },
          headers: {
            ar: ["الوضع", "النموذج", "السبب"],
            en: ["Situation", "Model", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نصوص وعدّ كلمات",
                "نايف بايز",
                "سريع ويتحمل أبعادًا ضخمة متناثرة",
              ],
              cellsEn: [
                "Text and word counts",
                "Naive Bayes",
                "Fast, handles huge sparse dimensions",
              ],
            },
            {
              cellsAr: [
                "حدود معقدة وحجم متوسط",
                "SVM بنواة RBF",
                "هامش أقصى وانحناء مرن",
              ],
              cellsEn: [
                "Complex boundaries, medium size",
                "RBF SVM",
                "Maximum margin, flexible curvature",
              ],
            },
            {
              cellsAr: [
                "أبعاد قليلة وتشابه طبيعي",
                "kNN مطبَّع",
                "الجيران يفسرون القرار بأمثلة",
              ],
              cellsEn: [
                "Few dimensions, natural similarity",
                "Scaled kNN",
                "Neighbors explain by example",
              ],
            },
            {
              cellsAr: [
                "بيانات ضخمة جدًا",
                "لوجستي/تعزيز لا SVM/kNN",
                "تنبؤ kNN وSVM يبطأ مع الحجم",
              ],
              cellsEn: [
                "Huge data",
                "Logistic/boosting, not SVM/kNN",
                "kNN/SVM prediction slows with size",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لعنة الأبعاد",
            en: "Warning: curse of dimensionality",
          },
          body: {
            ar: "مع مئات الميزات تتساوى المسافات تقريبًا ويفقد «الأقرب» معناه. kNN لأبعاد قليلة ذات معنى أو بعد خفض أبعاد.",
            en: "With hundreds of features distances nearly equalize and 'nearest' loses meaning. kNN suits few meaningful dimensions or post-reduction.",
          },
        },
      },
      {
        title: {
          ar: "SVM: هامش ونواة",
          en: "SVM: margin and kernel",
        },
        paragraphs: {
          ar: [
            "SVM خطي يرسم أوسع هامش، وبنواة RBF ينحني. نقارن الاثنين وC مختلفة بالتحقق المتقاطع، كلها مطبَّعة لأن الهامش مسافة.",
            "لاحظ حساسية الأداء لـC وgamma: ضبطهما ببحث شبكي في درس الضبط لاحقًا.",
          ],
          en: [
            "Linear SVM draws the widest margin; RBF kernel curves it. We compare both and different C by CV, all scaled because margin is distance.",
            "Notice sensitivity to C and gamma: grid-search tuning comes in the tuning lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.svm import SVC\nfor name, m in [\n    ('SVM linear', make_pipeline(StandardScaler(), SVC(kernel='linear', C=1.0))),\n    ('SVM rbf C=1', make_pipeline(StandardScaler(), SVC(kernel='rbf', C=1.0, gamma='scale'))),\n    ('SVM rbf C=10', make_pipeline(StandardScaler(), SVC(kernel='rbf', C=10.0, gamma='scale'))),\n]:\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print(name, round(s.mean(), 3), '±', round(s.std(), 3))",
          explanation: {
            ar: "البيانات مولّدة خطيًا تقريبًا فيفوز الخطي؛ RBF وC كبير يفرطان التخصيص هنا.",
            en: "Data is near-linearly generated so linear wins; RBF and large C overfit here.",
          },
          expectedOutput:
            "SVM linear 0.813 ± 0.012\nSVM rbf C=1 0.771 ± 0.016\nSVM rbf C=10 0.756 ± 0.034",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: احتمالات SVM",
            en: "Note: SVM probabilities",
          },
          body: {
            ar: "SVC لا يعطي احتمالات معايَرة بطبيعته؛ probability=True يضيف معايرة داخلية مكلفة. للقرارات الاحتمالية فضّل اللوجستي أو عايِر صراحة.",
            en: "SVC gives no naturally calibrated probabilities; probability=True adds costly internal calibration. For probabilistic decisions prefer logistic or calibrate explicitly.",
          },
        },
      },
      {
        title: {
          ar: "نايف بايز وسرعته",
          en: "Naive Bayes and its speed",
        },
        paragraphs: {
          ar: [
            "نايف بايز الغاوسي يفترض توزيعًا طبيعيًا لكل ميزة بشرط الفئة واستقلالًا بينها. سريع جدًا وخط أساس محترم، ويتألق أكثر مع عدّ الكلمات في درس النصوص.",
            "نقارنه بالبقية على الطيّات نفسها: غالبًا أضعف قليلًا هنا لأن الاستقلال منتهك، لكنه يبدأ في ثوانٍ.",
          ],
          en: [
            "Gaussian Naive Bayes assumes each feature is normally distributed given the class, independent of others. Very fast, a respectable baseline, shining more with word counts in the text lesson.",
            "We compare it to the rest on identical folds: usually slightly weaker here as independence is violated, but it starts in seconds.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.naive_bayes import GaussianNB\ns = cross_val_score(GaussianNB(), X, y, cv=cv, scoring='roc_auc')\nprint('GaussianNB AUC', round(s.mean(), 3), '±', round(s.std(), 3))\n# On this near-linear data: logistic/SVM-linear ~0.81, NB ~0.80,\n# kNN scaled ~0.79. Rankings follow data nature, not fashion.",
          explanation: {
            ar: "خط أساس سريع محترم رغم افتراض ساذج.",
            en: "A fast respectable baseline despite a naive assumption.",
          },
          expectedOutput: "GaussianNB AUC 0.803 ± 0.016",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نايف بايز أول تجربة نصية",
            en: "Tip: Naive Bayes first for text",
          },
          body: {
            ar: "لتصنيف نصوص بعدّ كلمات ابدأ بـMultinomialNB: دقائق إعداد وأداء يصعب هزيمته بسهولة على بيانات صغيرة.",
            en: "For word-count text classification start with MultinomialNB: minutes to set up, performance hard to beat on small data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: kNN أو SVM بلا تطبيع",
          en: "Mistake: kNN/SVM without scaling",
        },
        body: {
          ar: "المسافة والهامش يبتلعان الميزة الأكبر وحدة. التطبيع داخل خط الأنابيب دائمًا.",
          en: "Distance and margin swallow the largest-unit feature. Always scale inside the pipeline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: k=1 لأنه «يحفظ الحقيقة»",
          en: "Mistake: k=1 because it 'memorizes truth'",
        },
        body: {
          ar: "جار واحد يعني ضجيجًا كاملًا. اختر k بالتحقق المتقاطع.",
          en: "One neighbor means pure noise. Choose k by cross-validation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتمالات نايف بايز حرفيًا",
          en: "Mistake: literal Naive Bayes probabilities",
        },
        body: {
          ar: "انتهاك الاستقلال يجعلها متطرفة قرب 0 و1. استخدمها ترتيبًا لا خطرًا ماليًا.",
          en: "Independence violation makes them extreme near 0 and 1. Use for ranking, not financial risk.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أبعاد تقتل kNN",
          en: "Exercise: dimensions kill kNN",
        },
        prompt: {
          ar: "أضف 50 ميزة ضجيج عشوائية لا علاقة لها بالهدف وقارن kNN المطبَّع قبل الإضافة وبعدها. فسّر التدهور بلعنة الأبعاد.",
          en: "Add 50 random noise features unrelated to the target and compare scaled kNN before/after. Explain degradation via the curse of dimensionality.",
        },
        requirements: {
          ar: ["نفس الطيّات والمقياس.", "تعليق عن تساوي المسافات."],
          en: ["Same folds and metric.", "Comment on distance equalization."],
        },
        solution: {
          language: "python",
          code: "X_noisy = np.column_stack([X, rng.normal(0, 1, (n, 50))])\nfor name, data in [('3 features', X), ('53 features', X_noisy)]:\n    m = make_pipeline(StandardScaler(), KNeighborsClassifier(15))\n    s = cross_val_score(m, data, y, cv=cv, scoring='roc_auc')\n    print(name, round(s.mean(), 3))",
          explanation: {
            ar: "ضجيج الأبعاد يطغى على إشارة المسافة فينهار معنى القرب.",
            en: "Dimensional noise drowns distance signal; nearness loses meaning.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة اختيار",
          en: "Exercise: selection map",
        },
        prompt: {
          ar: "لكل حالة اختر نموذجًا وعلّل: (أ) 500 رسالة نصية لتصنيف شكاوى، (ب) مليون صف جدولي، (ج) 2000 صف حدود معقدة، (د) قرار يشرح بأمثلة مشابهة.",
          en: "For each case pick a model and justify: (a) 500 text messages classifying complaints, (b) a million tabular rows, (c) 2000 rows complex boundaries, (d) decisions explained by similar examples.",
        },
        requirements: {
          ar: ["تعليل بحجم وأبعاد وطبيعة كل حالة.", "ذكر التطبيع حيث يلزم."],
          en: [
            "Justify by size, dimensions, nature.",
            "Mention scaling where required.",
          ],
        },
        solution: {
          language: "python",
          code: "choices = {\n 'a_text_500': 'MultinomialNB: fast, sparse counts, small data',\n 'b_million_tabular': 'logistic/boosting: kNN/SVM prediction too slow',\n 'c_2000_complex': 'RBF SVM scaled: margin + curvature, medium size',\n 'd_explain_by_examples': 'scaled kNN: neighbors are the explanation',\n}\nfor k, v in choices.items(): print(k, '->', v)",
          explanation: {
            ar: "لا نموذج أفضل مطلقًا؛ السياق والحجم والأبعاد يقررون.",
            en: "No universally best model; context, size, and dimensions decide.",
          },
        },
      },
    ],
    takeawaysAr: [
      "kNN تصويت جيران؛ تطبيع شرط، وأبعاد كثيرة تقتله.",
      "SVM أوسع هامش ونواة تنحني؛ حساس لـC وgamma والتطبيع.",
      "نايف بايز استقلال ساذج سريع مدهش خاصة للنصوص.",
      "احتمالات SVM ونايف بايز غير معايَرة افتراضيًا.",
      "قارن دائمًا بطيّات واحدة ضد خطوط الأساس.",
    ],
    takeawaysEn: [
      "kNN votes by neighbors; scaling mandatory, many dimensions kill it.",
      "SVM widest margin, curving kernel; sensitive to C, gamma, scaling.",
      "Naive Bayes naive independence, surprisingly fast, especially text.",
      "SVM and Naive Bayes probabilities are uncalibrated by default.",
      "Always compare on identical folds against baselines.",
    ],
    glossary: [
      {
        term: "kNN",
        definition: {
          ar: "الجيران الأقرب: تصويت أقرب k أمثلة بالمسافة.",
          en: "Vote of k closest examples by distance.",
        },
      },
      {
        term: "Margin",
        definition: {
          ar: "هامش: عرض المنطقة الفاصلة بين الفئتين في SVM.",
          en: "Width of the separating zone in SVM.",
        },
      },
      {
        term: "Support vector",
        definition: {
          ar: "متجه داعم: نقطة قريبة من الحد تحدد الهامش.",
          en: "Point near the boundary defining the margin.",
        },
      },
      {
        term: "Kernel",
        definition: {
          ar: "نواة: انحناء الحد كأنه في أبعاد أعلى.",
          en: "Curving the boundary as if in higher dimensions.",
        },
      },
      {
        term: "Naive Bayes",
        definition: {
          ar: "نايف بايز: بايز بافتراض استقلال شرطي للميزات.",
          en: "Bayes under conditional feature independence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: kNN vs SVM vs Naive Bayes\nimport numpy as np\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.naive_bayes import GaussianNB\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(600, 250, n).clip(50)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.002*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nmodels = [('kNN', make_pipeline(StandardScaler(), KNeighborsClassifier(15))),\n          ('SVM', make_pipeline(StandardScaler(), SVC(kernel='rbf'))),\n          ('NB', GaussianNB())]\nfor name, m in models:\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print(name, round(s.mean(), 3), '±', round(s.std(), 3))",
    quiz: [
      {
        questionAr: "kNN بلا تطبيع وميزة بالمئات وأخرى بوحدات. المشكلة؟",
        questionEn:
          "kNN unscaled, one feature in hundreds, another in units. Problem?",
        optionsAr: [
          "لا مشكلة",
          "k يتغير",
          "الكبيرة تبتلع المسافة فتختفي الصغيرة",
          "البيانات تكبر",
        ],
        optionsEn: [
          "No problem",
          "k changes",
          "Large feature swallows distance; small vanishes",
          "Data grows",
        ],
        answer: 2,
        explanationAr: "المسافة تجمع الوحدات؛ التطبيع شرط وجود لـkNN.",
        explanationEn: "Distance mixes units; scaling is existential for kNN.",
      },
      {
        questionAr: "ماذا تحدد المتجهات الداعمة في SVM؟",
        questionEn: "What do support vectors determine in SVM?",
        optionsAr: [
          "عدد الميزات",
          "قيمة k",
          "احتمالات معايَرة",
          "موضع الحد الفاصل وعرض الهامش",
        ],
        optionsEn: [
          "Feature count",
          "k value",
          "Calibrated probabilities",
          "Boundary position and margin width",
        ],
        answer: 3,
        explanationAr: "أقرب النقاط للحد هي التي تثبّت الهامش الأقصى.",
        explanationEn: "Points nearest the boundary fix the maximum margin.",
      },
      {
        questionAr: "لماذا يعمل نايف بايز رغم افتراض استقلال خاطئ؟",
        questionEn: "Why does Naive Bayes work despite false independence?",
        optionsAr: [
          "الترتيب بين الفئات يبقى صحيحًا غالبًا رغم تشوه الاحتمالات",
          "الافتراض صحيح دائمًا",
          "البيانات صغيرة فقط",
          "لا يعمل أبدًا",
        ],
        optionsEn: [
          "Class ranking often stays right despite distorted probabilities",
          "Assumption always true",
          "Only small data",
          "It never works",
        ],
        answer: 0,
        explanationAr: "القرار يحتاج ترتيبًا صحيحًا لا احتمالات دقيقة.",
        explanationEn:
          "Decisions need correct ranking, not exact probabilities.",
      },
      {
        questionAr: "مليون صف و100 ميزة. أي نموذج تتجنب غالبًا؟",
        questionEn:
          "A million rows, 100 features. Which model usually to avoid?",
        optionsAr: [
          "اللوجستي",
          "kNN وSVM بنواة لبطء التنبؤ والتدريب",
          "الغابة",
          "نايف بايز",
        ],
        optionsEn: [
          "Logistic",
          "kNN and kernel SVM for slow prediction/training",
          "Forest",
          "Naive Bayes",
        ],
        answer: 1,
        explanationAr:
          "kNN يبحث في الكل عند كل تنبؤ وSVM النواة يتضخم مع الحجم.",
        explanationEn:
          "kNN searches everything per prediction; kernel SVM balloons with size.",
      },
    ],
  },
];
