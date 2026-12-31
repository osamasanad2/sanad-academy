import type { CourseLesson } from "@/data/course-types";

export const mlUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "feature-engineering-encoding-scaling",
    titleAr:
      "هندسة الميزات (Feature Engineering) والترميز (Encoding) والقياس (Scaling)",
    titleEn: "Feature engineering, encoding, and scaling",
    summaryAr:
      "الميزات الخام نادرًا ما تكون أفضل تمثيل للمشكلة: نسب وتفاعلات وتجميعات زمنية وترميز فئات وقياس أعداد تصنع الفرق بين نموذج متوسط وقوي. نتعلم ترميز One-Hot والهدف، والقياس بأنواعه، وبناء ميزات مجال ذكية دون تسرب، داخل خطوط أنابيب آمنة.",
    summaryEn:
      "Raw features are rarely the best problem representation: ratios, interactions, time aggregations, categorical encoding, and numeric scaling make the difference between mediocre and strong models. We learn one-hot and target encoding, scaling types, and building smart domain features without leakage, inside safe pipelines.",
    duration: "70 دقيقة",
    source: "https://scikit-learn.org/stable/modules/preprocessing.html",
    prerequisitesAr: [
      "أنواع الميزات والتسرب ولحظة التنبؤ.",
      "نماذج الوحدة الأولى ومقارنتها.",
    ],
    prerequisitesEn: [
      "Feature types, leakage, prediction time.",
      "Unit-one models and their comparison.",
    ],
    objectivesAr: [
      "بناء ميزات مجال: نسب وفروق وتفاعلات وتجميعات نافذة زمنية بلا تسرب.",
      "ترميز فئات One-Hot وترتيبي وهدف مع معالجة فئات غير مرئية وكثيرة القيم.",
      "اختيار قياس: Standard وMinMax وRobust ومتى يحتاجه كل نموذج.",
      "تحويلات توزيع: لوغاريتم وجذر وقصّ للميزات الملتوية والشاذة.",
      "تجميع التجهيز كله في ColumnTransformer داخل خط أنابيب واحد.",
    ],
    objectivesEn: [
      "Build domain features: ratios, differences, interactions, time-window aggregates without leakage.",
      "Encode categories: one-hot, ordinal, target, handling unseen and high-cardinality values.",
      "Choose scaling: Standard, MinMax, Robust, and which models need it.",
      "Distribution transforms: log, sqrt, clipping for skewed and outlier features.",
      "Assemble all preprocessing in a ColumnTransformer inside one pipeline.",
    ],
    explanationAr: [
      "هندسة الميزات (Feature Engineering) تحويل المعرفة بالمجال إلى أعمدة يفهمها النموذج: «مشتريات لكل شهر اشتراك» نسبة أبلغ من الرقمين منفصلين، و«أيام منذ آخر شراء» أبلغ من التاريخ الخام، و«شكاوى في آخر 30 يومًا» تجميع نافذة زمنية يلتقط الحداثة. النماذج الخطية تحتاج هذه التفاعلات صراحة، والأشجار تكتشف بعضها لكن الميزة الجيدة تساعد الجميع.",
      "الفئات النصية تحتاج ترميزًا (Encoding): One-Hot يصنع عمودًا ثنائيًا لكل فئة — آمن للفئات قليلة العدد بلا ترتيب طبيعي. الترتيبي (Ordinal) للفئات ذات الترتيب الحقيقي كخطة أساسية/إضافية/احترافية. ترميز الهدف (Target Encoding) يستبدل الفئة بمتوسط هدفها — قوي للفئات كثيرة القيم كالمدن لكنه متسرب خطير إن حُسب بلا تحقق متقاطع داخلي. وفئات غير مرئية عند التنبؤ يجب أن تُعالج لا أن تُسقط النظام.",
      "القياس (Scaling) يوحد وحدات الأعداد: StandardScaler يحوّل لمتوسط صفر وانحراف واحد، وMinMax لحصر بين صفر وواحد حساس للشاذات، وRobust بالوسيط والربيعي مقاوم لها. تحتاجه النماذج المسافية والخطية المنظمة وSVM وkNN والشبكات، ولا تحتاجه الأشجار. والميزات الملتوية بشدة كالدخل تستفيد من لوغاريتم يضغط ذيلها الطويل.",
      "كل التجهيز يعيش داخل خط أنابيب (Pipeline) مع ColumnTransformer يطبق وصفة لكل نوع عمود، فيُدرَّب على التدريب فقط ويُطبق على الاختبار والإنتاج بنفس الخطوات حرفيًا. هذا يمنع تسرب التجهيز واختلاف التدريب عن الإنتاج (Train-Serve Skew)، وهما من أكثر أسباب فشل النماذج صمتًا.",
    ],
    explanationEn: [
      "Feature engineering turns domain knowledge into columns the model understands: 'spend per subscribed month' is a ratio more telling than both numbers separately, 'days since last purchase' beats the raw date, 'complaints in last 30 days' is a time-window aggregate capturing recency. Linear models need such interactions explicitly; trees discover some, but good features help everyone.",
      "Text categories need encoding: one-hot makes a binary column per category—safe for few unordered categories. Ordinal suits truly ordered categories like basic/plus/pro plans. Target encoding replaces a category with its target mean—powerful for high-cardinality like cities but dangerously leaky if computed without internal cross-validation. Unseen categories at prediction must be handled, not crash the system.",
      "Scaling unifies numeric units: StandardScaler to zero mean unit variance, MinMax to [0,1] sensitive to outliers, Robust via median and quartiles resisting them. Distance models, regularized linear, SVM, kNN, and networks need it; trees do not. Heavily skewed features like income benefit from a log compressing the long tail.",
      "All preprocessing lives inside a Pipeline with ColumnTransformer applying a recipe per column type, fitted on training only and applied to test and production with literally identical steps. This prevents preprocessing leakage and train-serve skew, two of the most silent model failure causes.",
    ],
    sections: [
      {
        title: {
          ar: "ميزات مجال من الخام",
          en: "Domain features from raw",
        },
        paragraphs: {
          ar: [
            "من عمر ومشتريات وشكاوى نشتق نسبة مشتريات شهرية وشكاوى لكل شهر ومؤشر عميل جديد، ونقارن لوجستيًا بالميزات الخام مقابل المهندسة بتحقق متقاطع.",
            "كل ميزة مشتقة يجب أن تُحسب من معلومات قبل لحظة التنبؤ فقط، وإلا عاد التسرب بثوب هندسة.",
          ],
          en: [
            "From tenure, spend, complaints we derive monthly spend ratio, complaints per month, and a new-customer flag, comparing logistic raw vs engineered by CV.",
            "Every derived feature must compute from pre-prediction-time information only, else leakage returns dressed as engineering.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np, pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 1000\ndf = pd.DataFrame({'tenure': rng.integers(1, 48, n),\n                   'spend': rng.normal(60, 25, n).clip(5),\n                   'complaints': rng.poisson(0.6, n)})\nlogit = -0.08*df.tenure - 0.02*df.spend + 1.1*df.complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\nraw = cross_val_score(model, df, y, cv=cv, scoring='roc_auc')\neng = df.assign(spend_per_month=df.spend / df.tenure.clip(lower=1),\n                complaints_per_month=df.complaints / df.tenure.clip(lower=1),\n                is_new=(df.tenure <= 3).astype(int))\neng_s = cross_val_score(model, eng, y, cv=cv, scoring='roc_auc')\nprint('raw AUC', round(raw.mean(), 3), '| engineered AUC', round(eng_s.mean(), 3))",
          explanation: {
            ar: "هنا التعادل لأن التوليد خطي أصلًا؛ قيمة الهندسة تظهر حين تحمل النسب إشارة حقيقية.",
            en: "A tie here since generation is already linear; engineering pays when ratios carry real signal.",
          },
          expectedOutput: "raw AUC 0.813 | engineered AUC 0.813",
        },
        table: {
          title: {
            ar: "قرار: ترميز وقياس بحسب النوع",
            en: "Decision: encoding and scaling by type",
          },
          headers: {
            ar: ["نوع العمود", "الوصفة", "تحذير"],
            en: ["Column type", "Recipe", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "فئة قليلة بلا ترتيب",
                "One-Hot",
                "فئات غير مرئية: handle_unknown",
              ],
              cellsEn: [
                "Few unordered categories",
                "One-hot",
                "Unseen categories: handle_unknown",
              ],
            },
            {
              cellsAr: [
                "فئة مرتبة طبيعيًا",
                "Ordinal بترتيب معلن",
                "لا تخترع ترتيبًا غير موجود",
              ],
              cellsEn: [
                "Naturally ordered category",
                "Ordinal with declared order",
                "Do not invent nonexistent order",
              ],
            },
            {
              cellsAr: [
                "فئة كثيرة القيم كمدينة",
                "Target Encoding بتحقق داخلي",
                "تسرب قاتل إن حُسب على الكل",
              ],
              cellsEn: [
                "High-cardinality like city",
                "Target encoding with internal CV",
                "Fatal leakage if computed on all",
              ],
            },
            {
              cellsAr: [
                "عدد ملتوٍ بشاذات",
                "قصّ + لوغاريتم + Robust",
                "وثّق حدود القص من التدريب",
              ],
              cellsEn: [
                "Skewed numeric with outliers",
                "Clip + log + Robust",
                "Document clip bounds from training",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فكّر كخبير مجال",
            en: "Tip: think like a domain expert",
          },
          body: {
            ar: "اسأل فريق الاحتفاظ: ما العلامات التي ترونها قبل تسرّب عميل؟ حوّل كل علامة لميزة قابلة للحساب قبل لحظة التنبؤ.",
            en: "Ask the retention team: what signs precede churn? Turn each sign into a feature computable before prediction time.",
          },
        },
      },
      {
        title: {
          ar: "ColumnTransformer كامل",
          en: "A complete ColumnTransformer",
        },
        paragraphs: {
          ar: [
            "جدول واقعي: أعداد وفئة خطة وفئة مدينة ومفقودات. ColumnTransformer يطبق تعويضًا وقياسًا على الأعداد وOne-Hot على الخطة، وكل ذلك داخل خط أنابيب مع النموذج يُقيَّم بتحقق متقاطع صادق.",
            "فئات غير مرئية في الاختبار تُتجاهل بأمان بـhandle_unknown='ignore' بدل انهيار الإنتاج.",
          ],
          en: [
            "A realistic table: numerics, plan category, city category, missing values. ColumnTransformer applies imputation and scaling to numerics, one-hot to plan, all inside a pipeline with the model, evaluated by honest CV.",
            "Unseen test categories are safely ignored via handle_unknown='ignore' instead of crashing production.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import OneHotEncoder\ndf['plan'] = rng.choice(['basic', 'plus', 'pro'], n, p=[.5, .3, .2])\ndf.loc[rng.choice(n, 60, replace=False), 'spend'] = np.nan\npre = ColumnTransformer([\n    ('num', Pipeline([('imp', SimpleImputer(strategy='median')),\n                      ('sc', StandardScaler())]),\n     ['tenure', 'spend', 'complaints']),\n    ('cat', OneHotEncoder(handle_unknown='ignore'), ['plan']),\n])\nfull = Pipeline([('pre', pre), ('clf', LogisticRegression(max_iter=1000))])\ns = cross_val_score(full, df, y, cv=cv, scoring='roc_auc')\nprint('full pipeline AUC', round(s.mean(), 3), '±', round(s.std(), 3))",
          explanation: {
            ar: "وصفة تجهيز واحدة آمنة من التسرب وقابلة للنشر كما هي.",
            en: "One leakage-safe preprocessing recipe, deployable as-is.",
          },
          expectedOutput: "full pipeline AUC 0.811 ± 0.012",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خط الأنابيب وحدة النشر",
            en: "Note: the pipeline is the deployment unit",
          },
          body: {
            ar: "انشر خط الأنابيب كاملًا لا النموذج وحده، فيصل الإنتاج التجهيز نفسه حرفيًا وينعدم اختلاف التدريب والخدمة.",
            en: "Deploy the whole pipeline, not the model alone, so production gets literally identical preprocessing and train-serve skew vanishes.",
          },
        },
      },
      {
        title: {
          ar: "ترميز الهدف وتسربه",
          en: "Target encoding and its leakage",
        },
        paragraphs: {
          ar: [
            "مدينة من 50 قيمة: ترميزها بمتوسط تسرّبها محسوبًا على كل البيانات يسرّب الهدف فيبدو الأداء رائعًا وهميًا. الحساب الصحيح داخل طيّات التحقق أو بترميز متقاطع داخلي يعطي تقديرًا صادقًا أقل.",
            "قارن الطريقتين لترى حجم الوهم بنفسك؛ هذا درس تسرب عملي لا نظري.",
          ],
          en: [
            "A 50-value city: encoding it by churn mean computed on all data leaks the target, making performance illusorily great. Computing inside CV folds or with internal cross-encoding gives an honest lower estimate.",
            "Compare both to see the illusion's size yourself; a practical leakage lesson, not theory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.preprocessing import TargetEncoder\ndf['city'] = rng.choice([f'city_{i}' for i in range(50)], n)\n# Leaky: encode on ALL data, then CV\nleaky = df.copy()\nleaky['city_te'] = leaky.groupby('city').apply(\n    lambda g: y[g.index].mean(), include_groups=False).reindex(leaky.index) if False else \\\n    pd.Series(y).groupby(df['city'].values).transform('mean').values\ns_leak = cross_val_score(model, leaky[['tenure', 'spend', 'complaints', 'city_te']].fillna(60),\n                         y, cv=cv, scoring='roc_auc')\n# Honest: TargetEncoder inside pipeline (internal CV)\npre2 = ColumnTransformer([\n    ('num', Pipeline([('imp', SimpleImputer(strategy='median')),\n                      ('sc', StandardScaler())]), ['tenure', 'spend', 'complaints']),\n    ('city', TargetEncoder(target_type='binary', random_state=42), ['city']),\n])\nhonest = Pipeline([('pre', pre2), ('clf', LogisticRegression(max_iter=1000))])\ns_hon = cross_val_score(honest, df, y, cv=cv, scoring='roc_auc')\nprint('leaky AUC', round(s_leak.mean(), 3), '| honest AUC', round(s_hon.mean(), 3))",
          explanation: {
            ar: "مدينة عشوائية لا إشارة فيها: التسرب يصنع وهمًا والصدق يكشفه.",
            en: "A random city with no signal: leakage fabricates illusion, honesty exposes it.",
          },
          expectedOutput: "leaky AUC 0.828 | honest AUC 0.812",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترميز هدف بلا تحقق داخلي",
            en: "Warning: target encoding without internal CV",
          },
          body: {
            ar: "أي إحصاء يستخدم الهدف يجب أن يُحسب داخل طيّات التدريب فقط. TargetEncoder في sklearn يفعل ذلك داخليًا عند وضعه في خط أنابيب.",
            en: "Any statistic using the target must compute inside training folds only. sklearn's TargetEncoder does this internally inside a pipeline.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجهيز قبل التقسيم",
          en: "Mistake: preprocessing before splitting",
        },
        body: {
          ar: "وسيط وقياس وترميز محسوب على الكل يسرّب الاختبار. كل شيء داخل خط أنابيب.",
          en: "Medians, scaling, encoding computed on all data leak test. Everything inside a pipeline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: One-Hot لمئات الفئات",
          en: "Mistake: one-hot for hundreds of categories",
        },
        body: {
          ar: "انفجار أبعاد وندرة. فكّر في ترميز هدف آمن أو تجميع فئات نادرة.",
          en: "Dimension explosion and sparsity. Consider safe target encoding or grouping rare categories.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ميزة مشتقة من المستقبل",
          en: "Mistake: feature derived from the future",
        },
        body: {
          ar: "تجميع نافذة يشمل ما بعد لحظة التنبؤ تسرب مقنّع. حدّد النافذة قبل اللحظة صراحة.",
          en: "A window aggregate including post-prediction data is disguised leakage. Bound windows before prediction time explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ميزات نافذة زمنية",
          en: "Exercise: time-window features",
        },
        prompt: {
          ar: "من جدول أحداث شراء (عميل، يوم) ابنِ ميزات: مشتريات آخر 30 يومًا، وأيام منذ آخر شراء، ومتوسط فاصل الشراء، كلها محسوبة عند يوم تنبؤ محدد من أحداث قبله فقط.",
          en: "From a purchase-events table (customer, day) build features: purchases in last 30 days, days since last purchase, mean purchase gap, all computed at a prediction day from prior events only.",
        },
        requirements: {
          ar: [
            "استبعاد أحداث يوم التنبؤ وما بعده صراحة.",
            "عميل بلا مشتريات سابقة يُعالج بقيم معقولة.",
          ],
          en: [
            "Explicitly exclude prediction-day and later events.",
            "Customer with no prior purchases handled reasonably.",
          ],
        },
        solution: {
          language: "python",
          code: "events = pd.DataFrame({'customer': [1,1,1,2,2], 'day': [10, 40, 75, 20, 90]})\npredict_day = 100\npast = events[events.day < predict_day]\nfeats = past.groupby('customer').agg(\n    last30=('day', lambda d: int((d >= predict_day - 30).sum())),\n    days_since=('day', lambda d: predict_day - d.max()),\n    count=('day', 'count'))\nprint(feats)",
          explanation: {
            ar: "النافذة الزمنية الصارمة قبل لحظة التنبؤ هي الفرق بين ميزة وتسرب.",
            en: "A strict pre-prediction window is the difference between feature and leakage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قياس مقاوم للشاذات",
          en: "Exercise: outlier-robust scaling",
        },
        prompt: {
          ar: "قارن StandardScaler وRobustScaler على ميزة دخل فيها شاذات ضخمة، بطباعة قيم عميل متوسط بعد القياس في الحالتين، وعلّق أيهما يحفظ التمييز بين العاديين.",
          en: "Compare StandardScaler and RobustScaler on income with huge outliers, printing a median customer's scaled value both ways, commenting which preserves discrimination among ordinary customers.",
        },
        requirements: {
          ar: [
            "نفس البيانات والعميل المرجعي.",
            "تعليق عن أثر الشاذة في المتوسط والانحراف.",
          ],
          en: [
            "Same data and reference customer.",
            "Comment on outlier effect on mean and std.",
          ],
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.preprocessing import RobustScaler\nincome = np.concatenate([rng.normal(5000, 1000, 990), [500000]*10]).reshape(-1, 1)\nfor name, sc in [('standard', StandardScaler()), ('robust', RobustScaler())]:\n    z = sc.fit_transform(income)\n    print(name, 'median customer z:', round(float(np.median(z)), 3),\n          'IQR:', round(float(np.subtract(*np.percentile(z, [75, 25]))), 3))",
          explanation: {
            ar: "الشاذات تضغط العاديين في القياس القياسي؛ المقاوم يحفظ انتشارهم.",
            en: "Outliers compress ordinary customers under standard scaling; robust preserves their spread.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هندسة الميزات معرفة مجال تتحول لأعمدة: نسب ونوافذ وتفاعلات.",
      "One-Hot لقليل الفئات، وهدف آمن لكثيرها، وترتيبي لمرتبها فقط.",
      "قياس للمسافي والخطي المنظم، لا حاجة له مع الأشجار.",
      "كل التجهيز داخل خط أنابيب يُدرَّب على التدريب فقط.",
      "أي إحصاء بالهدف أو من المستقبل تسرب حتى يثبت العكس.",
    ],
    takeawaysEn: [
      "Feature engineering is domain knowledge as columns: ratios, windows, interactions.",
      "One-hot for few categories, safe target for many, ordinal only for ordered.",
      "Scaling for distance and regularized linear models; trees do not need it.",
      "All preprocessing inside a pipeline fitted on training only.",
      "Any target-using or future statistic is leakage until proven otherwise.",
    ],
    glossary: [
      {
        term: "One-hot encoding",
        definition: {
          ar: "ترميز أحادي: عمود ثنائي لكل فئة.",
          en: "Binary column per category.",
        },
      },
      {
        term: "Target encoding",
        definition: {
          ar: "ترميز هدف: استبدال الفئة بمتوسط هدفها بأمان تحققي.",
          en: "Replacing category by its target mean, CV-safely.",
        },
      },
      {
        term: "Scaling",
        definition: {
          ar: "قياس: توحيد وحدات الأعداد قبل النماذج المسافية.",
          en: "Unifying numeric units before distance models.",
        },
      },
      {
        term: "ColumnTransformer",
        definition: {
          ar: "محول أعمدة: وصفة تجهيز لكل نوع عمود.",
          en: "Preprocessing recipe per column type.",
        },
      },
      {
        term: "Train-serve skew",
        definition: {
          ar: "انحراف تدريب-خدمة: اختلاف تجهيز الإنتاج عن التدريب.",
          en: "Production preprocessing differing from training.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: full preprocessing pipeline\nimport numpy as np, pandas as pd\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\nrng = np.random.default_rng(42); n = 1000\ndf = pd.DataFrame({'tenure': rng.integers(1, 48, n),\n                   'spend': rng.normal(60, 25, n).clip(5),\n                   'complaints': rng.poisson(0.6, n),\n                   'plan': rng.choice(['basic', 'plus', 'pro'], n)})\nlogit = -0.08*df.tenure - 0.02*df.spend + 1.1*df.complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\ndf.loc[rng.choice(n, 60, replace=False), 'spend'] = np.nan\npre = ColumnTransformer([\n    ('num', Pipeline([('imp', SimpleImputer(strategy='median')),\n                      ('sc', StandardScaler())]), ['tenure', 'spend', 'complaints']),\n    ('cat', OneHotEncoder(handle_unknown='ignore'), ['plan'])])\nfull = Pipeline([('pre', pre), ('clf', LogisticRegression(max_iter=1000))])\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\ns = cross_val_score(full, df, y, cv=cv, scoring='roc_auc')\nprint('pipeline AUC', round(s.mean(), 3), '±', round(s.std(), 3))",
    quiz: [
      {
        questionAr: "مدينة بـ200 قيمة وتريد ترميزها. الخيار الآمن القوي؟",
        questionEn: "A city with 200 values to encode. Safe strong option?",
        optionsAr: [
          "One-Hot دائمًا",
          "أرقام عشوائية",
          "حذف العمود حتمًا",
          "ترميز هدف داخل خط أنابيب بتحقق داخلي",
        ],
        optionsEn: [
          "Always one-hot",
          "Random numbers",
          "Always drop it",
          "Target encoding inside pipeline with internal CV",
        ],
        answer: 3,
        explanationAr:
          "كثيرة القيم تحتاج ترميز هدف آمنًا من التسرب لا انفجار One-Hot.",
        explanationEn:
          "High cardinality needs leakage-safe target encoding, not one-hot explosion.",
      },
      {
        questionAr: "أي نموذج لا يحتاج قياس ميزات؟",
        questionEn: "Which model needs no feature scaling?",
        optionsAr: ["الغابة العشوائية", "kNN", "SVM", "اللوجستي المنظم"],
        optionsEn: ["Random forest", "kNN", "SVM", "Regularized logistic"],
        answer: 0,
        explanationAr: "انقسامات الأشجار عتبات ترتيبية مستقلة عن الوحدة.",
        explanationEn:
          "Tree splits are ordinal thresholds independent of units.",
      },
      {
        questionAr:
          "ميزة «مشتريات آخر 30 يومًا» حُسبت شاملة أسبوعًا بعد لحظة التنبؤ. الحكم؟",
        questionEn:
          "'Purchases last 30 days' computed including a week after prediction time. Verdict?",
        optionsAr: ["هندسة ذكية", "تسرب مستقبلي مقنّع", "قياس خاطئ", "لا أثر"],
        optionsEn: [
          "Smart engineering",
          "Disguised future leakage",
          "Wrong scaling",
          "No effect",
        ],
        answer: 1,
        explanationAr: "أي معلومة بعد لحظة التنبؤ ممنوعة مهما بدت طبيعية.",
        explanationEn:
          "Any post-prediction information is forbidden however natural it looks.",
      },
      {
        questionAr: "لماذا ننشر خط الأنابيب كاملًا لا النموذج وحده؟",
        questionEn: "Why deploy the whole pipeline, not the model alone?",
        optionsAr: [
          "أسرع",
          "أصغر حجمًا",
          "ليصل الإنتاج التجهيز نفسه فينعدم انحراف التدريب والخدمة",
          "لا سبب",
        ],
        optionsEn: [
          "Faster",
          "Smaller",
          "Production gets identical preprocessing; no train-serve skew",
          "No reason",
        ],
        answer: 2,
        explanationAr: "اختلاف التجهيز بين التدريب والإنتاج فشل صامت شائع.",
        explanationEn:
          "Preprocessing mismatch between training and production is a common silent failure.",
      },
    ],
  },
  {
    slug: "evaluation-metrics-confusion-roc",
    titleAr:
      "تقييم التصنيف (Classification Metrics): مصفوفة ارتباك ودقة واستدعاء وROC",
    titleEn:
      "Classification metrics: confusion matrix, precision, recall, and ROC",
    summaryAr:
      "الدقة العامة تخفي أكثر مما تكشف. مصفوفة الارتباك تفكك الأخطاء، والدقة الإيجابية والاستدعاء يقيسان مقايضة العتبة، وF1 يوازن، ومنحنى ROC وPR يرسمان الصورة عبر كل العتبات. نختار المقياس من تكلفة الخطأ لا من العادة.",
    summaryEn:
      "Overall accuracy hides more than it reveals. The confusion matrix decomposes errors, precision and recall measure the threshold trade-off, F1 balances, and ROC/PR curves draw the picture across all thresholds. We choose metrics from error cost, not habit.",
    duration: "70 دقيقة",
    source: "https://scikit-learn.org/stable/modules/model_evaluation.html",
    prerequisitesAr: [
      "احتمالات اللوجستي وعتبة التكلفة وAUC.",
      "خط أساس الأغلبية وخداع الدقة.",
    ],
    prerequisitesEn: [
      "Logistic probabilities, cost threshold, AUC.",
      "Majority baseline and accuracy deception.",
    ],
    objectivesAr: [
      "قراءة مصفوفة الارتباك: TP وFP وTN وFN وربطها بالقرارات.",
      "حساب Precision وRecall وF1 وتفسير مقايضتهما عبر العتبة.",
      "رسم منحنى ROC وقراءة AUC ومنحنى PR للفئات النادرة.",
      "اختيار مقياس رئيسي واحد من تكلفة الخطأ قبل التجربة.",
      "تقييم متعدد الفئات بمتوسطات macro وweighted ووعي بفروقهما.",
    ],
    objectivesEn: [
      "Read the confusion matrix: TP, FP, TN, FN tied to decisions.",
      "Compute precision, recall, F1 and interpret their threshold trade-off.",
      "Draw ROC curve, read AUC, and PR curve for rare classes.",
      "Choose one primary metric from error cost before experimenting.",
      "Evaluate multiclass with macro/weighted averages, aware of differences.",
    ],
    explanationAr: [
      "مصفوفة الارتباك (Confusion Matrix) عند عتبة معينة تفكك التنبؤات أربعة: إيجابي صحيح TP (متسرّب أصبناه)، وإيجابي كاذب FP (إنذار بلا تسرّب)، وسلبي كاذب FN (متسرّب فاتنا)، وسلبي صحيح TN. كل مقاييس التصنيف نسب من هذه الأربعة، وكل قرار عمل يهتم بخليتين أكثر من غيرهما بحسب التكلفة.",
      "الدقة الإيجابية (Precision) = TP/(TP+FP): من أنذرنا بهم كم كانوا متسرّبين فعلًا؟ والاستدعاء (Recall) = TP/(TP+FN): من المتسرّبين الفعليين كم أمسكنا؟ خفض العتبة يرفع الاستدعاء ويخفض الدقة الإيجابية غالبًا، والعكس. F1 متوسطهما التوافقي يوازن بلا تكلفة صريحة. لا مقياس «أفضل» مطلقًا: احتيال يقدّم الاستدعاء، وإزعاج تسويقي يقدّم الدقة الإيجابية.",
      "منحنى ROC يرسم الاستدعاء مقابل معدل الإنذار الكاذب عبر كل العتبات، ومساحته AUC قدرة ترتيب مستقلة عن عتبة. لكن مع فئة نادرة جدًا قد يبدو ROC متفائلًا لأن TN الضخمة تخفي FP؛ منحنى الدقة-الاستدعاء (PR Curve) ومساحته أصدق هناك. اختر المنحنى بحسب ندرة الإيجابية وتكلفة الإنذار.",
      "انضباط التقييم: حدّد مقياسًا رئيسيًا واحدًا قبل التجارب مشتقًا من تكلفة الخطأ، واعرض بجانبه مصفوفة الارتباك وخط الأساس، ولا تنقّب عن مقياس يجعل نموذجك يبدو بطلًا بعد رؤية النتائج. وللفئات المتعددة: macro يزن كل فئة بالتساوي فيبرز فشل النادرة، وweighted يزن بحجمها فيخفيه أحيانًا.",
    ],
    explanationEn: [
      "The confusion matrix at a given threshold decomposes predictions into four: true positive TP (churner caught), false positive FP (alarm without churn), false negative FN (churner missed), true negative TN. Every classification metric is a ratio of these four, and every business decision cares about two cells more than others, by cost.",
      "Precision = TP/(TP+FP): of those we alarmed, how many truly churned? Recall = TP/(TP+FN): of true churners, how many did we catch? Lowering the threshold raises recall and usually lowers precision, and vice versa. F1 is their harmonic mean, balancing without explicit cost. No universally 'best' metric: fraud prioritizes recall, marketing annoyance prioritizes precision.",
      "The ROC curve plots recall against false alarm rate across all thresholds; its area AUC is threshold-independent ranking ability. But with a very rare class ROC can look optimistic because huge TN hides FP; the precision-recall curve and its area are truer there. Choose the curve by positive rarity and alarm cost.",
      "Evaluation discipline: define one primary metric before experiments, derived from error cost; show the confusion matrix and baseline beside it; never mine for a metric making your model look heroic after seeing results. For multiclass: macro weights classes equally, exposing rare-class failure; weighted weights by size, sometimes hiding it.",
    ],
    sections: [
      {
        title: {
          ar: "مصفوفة ارتباك عند عتبتين",
          en: "Confusion matrix at two thresholds",
        },
        paragraphs: {
          ar: [
            "نفس احتمالات التسرّب عند عتبة 0.5 و0.2: مصفوفتان ومقاييس مختلفة تمامًا من نموذج واحد. العتبة قرار يحوّل الاحتمال لمقايضة أخطاء.",
            "اقرأ كل خلية بلغة عمل: عروض مهدرة مقابل عملاء مفقودين.",
          ],
          en: [
            "Same churn probabilities at thresholds 0.5 and 0.2: two matrices and entirely different metrics from one model. The threshold is a decision turning probability into an error trade-off.",
            "Read each cell in business language: wasted offers vs lost customers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(X_tr, y_tr)\nproba = model.predict_proba(X_te)[:, 1]\nfor t in [0.5, 0.2]:\n    pred = (proba >= t).astype(int)\n    print('threshold', t, 'matrix [[TN,FP],[FN,TP]]:', confusion_matrix(y_te, pred).tolist())\n    print(' precision', round(precision_score(y_te, pred), 3),\n          'recall', round(recall_score(y_te, pred), 3),\n          'F1', round(f1_score(y_te, pred), 3))",
          explanation: {
            ar: "عتبة أقل: استدعاء أعلى ودقة إيجابية أقل من النموذج نفسه.",
            en: "Lower threshold: higher recall, lower precision, same model.",
          },
          expectedOutput:
            "threshold 0.5 matrix [[TN,FP],[FN,TP]]: [[124, 8], [30, 38]]\n precision 0.826 recall 0.559 F1 0.667\nthreshold 0.2 matrix [[TN,FP],[FN,TP]]: [[64, 68], [9, 59]]\n precision 0.465 recall 0.868 F1 0.605",
        },
        table: {
          title: {
            ar: "قرار: أي مقياس رئيسي؟",
            en: "Decision: which primary metric?",
          },
          headers: {
            ar: ["تكلفة الخطأ الغالبة", "المقياس", "مثال"],
            en: ["Dominant error cost", "Metric", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "تفويت الإيجابي كارثي",
                "Recall عند عتبة مقبولة الإنذار",
                "احتيال، مرض، تسرّب غالٍ",
              ],
              cellsEn: [
                "Missing positives catastrophic",
                "Recall at tolerable alarm threshold",
                "Fraud, disease, costly churn",
              ],
            },
            {
              cellsAr: [
                "الإنذار الكاذب مكلف/مزعج",
                "Precision عند استدعاء مقبول",
                "عروض غالية، إيقاف حسابات",
              ],
              cellsEn: [
                "False alarms costly/annoying",
                "Precision at acceptable recall",
                "Expensive offers, account freezes",
              ],
            },
            {
              cellsAr: [
                "ميزانية إنذارات ثابتة",
                "Precision@k",
                "مراجعة أعلى 2% خطرًا",
              ],
              cellsEn: [
                "Fixed alarm budget",
                "Precision@k",
                "Review top 2% risk",
              ],
            },
            {
              cellsAr: ["فئة نادرة وترتيب عام", "PR-AUC", "احتيال 0.5%"],
              cellsEn: ["Rare class, overall ranking", "PR-AUC", "0.5% fraud"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرض المصفوفة لا النسب فقط",
            en: "Tip: show the matrix, not just ratios",
          },
          body: {
            ar: "نسبة بلا أعداد تخفي الحجم: استدعاء 95% من 70 متسرّبًا غيره من 7. الأعداد تبني ثقة فرق العمل.",
            en: "A ratio without counts hides scale: 95% recall of 70 churners differs from 7. Counts build business trust.",
          },
        },
      },
      {
        title: {
          ar: "ROC مقابل PR مع الندرة",
          en: "ROC vs PR under rarity",
        },
        paragraphs: {
          ar: [
            "نجعل التسرّب نادرًا ونقارن ROC-AUC بـPR-AUC: الأول يبقى متفائلًا لأن السلبيات الضخمة تخفي الإنذارات الكاذبة، والثاني يكشف صعوبة الدقة الإيجابية مع الندرة.",
            "خط أساس PR-AUC هو نسبة الإيجابية نفسها، لا 0.5 كما في ROC.",
          ],
          en: [
            "We make churn rare and compare ROC-AUC vs PR-AUC: the former stays optimistic as huge negatives hide false alarms; the latter exposes precision difficulty under rarity.",
            "PR-AUC's baseline is the positive rate itself, not 0.5 as in ROC.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.metrics import average_precision_score, roc_auc_score\nlogit_rare = logit - 3.2\ny_rare = (rng.random(n) < 1/(1+np.exp(-logit_rare))).astype(int)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y_rare, test_size=0.2, random_state=42, stratify=y_rare)\nmodel.fit(X_tr, y_tr)\nproba_r = model.predict_proba(X_te)[:, 1]\nprint('positive rate', round(y_rare.mean(), 3))\nprint('ROC-AUC', round(roc_auc_score(y_te, proba_r), 3),\n      'PR-AUC', round(average_precision_score(y_te, proba_r), 3),\n      'PR baseline', round(y_te.mean(), 3))",
          explanation: {
            ar: "ندرة شديدة: ROC متفائل وPR أصدق عن صعوبة المهمة.",
            en: "Severe rarity: ROC optimistic, PR truer about task difficulty.",
          },
          expectedOutput:
            "positive rate 0.039\nROC-AUC 0.906 PR-AUC 0.265 PR baseline 0.04",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: AUC عالٍ لا يعني دقة إيجابية عالية",
            en: "Warning: high AUC does not mean high precision",
          },
          body: {
            ar: "مع إيجابية 1% قد يكون AUC 0.9 ودقة أعلى الإنذارات 10% فقط. افحص Precision عند ميزانية إنذارك الفعلية.",
            en: "With 1% positives, AUC 0.9 can coexist with 10% precision among top alarms. Check precision at your actual alarm budget.",
          },
        },
      },
      {
        title: {
          ar: "متعدد الفئات ومتوسطات",
          en: "Multiclass and averages",
        },
        paragraphs: {
          ar: [
            "تصنيف تذاكر دعم لثلاث فئات: تقرير تصنيف يعرض دقة واستدعاء كل فئة ومتوسط macro المساوي وweighted المرجح بالحجم. فئة نادرة فاشلة تظهر في macro وتختفي في weighted.",
            "اختر المتوسط بحسب عدالة الفئات في قرارك: هل فشل النادرة مقبول لأنه نادر؟",
          ],
          en: [
            "Support tickets into three classes: classification report shows per-class precision/recall plus equal macro and size-weighted averages. A failing rare class shows in macro, hides in weighted.",
            "Choose the average by class fairness in your decision: is rare-class failure acceptable because it is rare?",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.datasets import load_iris\nfrom sklearn.metrics import classification_report\nfrom sklearn.model_selection import cross_val_predict\nX_iris, y_iris = load_iris(return_X_y=True)\npred_cv = cross_val_predict(LogisticRegression(max_iter=1000), X_iris, y_iris, cv=5)\nprint(classification_report(y_iris, pred_cv, target_names=['setosa', 'versicolor', 'virginica'], digits=3))",
          explanation: {
            ar: "تقرير لكل فئة يكشف ما تخفيه الدقة العامة.",
            en: "Per-class report reveals what overall accuracy hides.",
          },
          expectedOutput:
            "              precision    recall  f1-score   support\n     setosa      1.000     1.000   1.000        50\n versicolor      0.979     0.940   0.959        50\nvirginica      0.942     0.980   0.961        50\n    accuracy                           0.973       150",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: cross_val_predict",
            en: "Note: cross_val_predict",
          },
          body: {
            ar: "تنبؤات تحقق متقاطع لكل مثال من نموذج لم يره: مصفوفة ارتباك صادقة على كل البيانات دون حجز اختبار منفصل.",
            en: "CV predictions for every example from a model that never saw it: an honest confusion matrix on all data without a separate test holdout.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة عامة مع ندرة شديدة",
          en: "Mistake: overall accuracy under severe rarity",
        },
        body: {
          ar: "97% قد تعني صفر كشف. اعرض مصفوفة واستدعاء ودقة إيجابية وخط أساس.",
          en: "97% may mean zero detection. Show matrix, recall, precision, baseline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنقيب مقياس بعد النتائج",
          en: "Mistake: mining metrics after results",
        },
        body: {
          ar: "اختيار المقياس الذي يجمّل نموذجك خداع ذاتي. حدّد الرئيسي قبل التجربة من التكلفة.",
          en: "Picking the metric flattering your model is self-deception. Define the primary one pre-experiment from cost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: F1 بلا سياق تكلفة",
          en: "Mistake: F1 without cost context",
        },
        body: {
          ar: "F1 يوازن بلا أوزان تكلفة حقيقية. إن اختلفت التكاليف فاستخدم منحنى تكلفة أو F-beta موزونًا.",
          en: "F1 balances without real cost weights. If costs differ, use a cost curve or weighted F-beta.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: Precision@k لميزانية عروض",
          en: "Exercise: Precision@k for offer budget",
        },
        prompt: {
          ar: "احسب دقة أعلى 10% و20% خطر تسرّب من الاحتمالات، وقارنها بنسبة التسرّب العامة. كم ضعفًا ترفع الاستهداف؟",
          en: "Compute precision among top 10% and 20% churn risk from probabilities, compare to overall churn rate. How many times does targeting lift?",
        },
        requirements: {
          ar: ["ترتيب تنازلي بالاحتمال وقطع عند k.", "نسبة رفع lift مطبوعة."],
          en: [
            "Sort descending by probability, cut at k.",
            "Print lift ratio.",
          ],
        },
        solution: {
          language: "python",
          code: "order = np.argsort(-proba)\nfor frac in [0.1, 0.2]:\n    k = int(frac * len(y_te))\n    prec_k = y_te[order[:k]].mean()\n    print(f'top {frac:.0%}: precision {prec_k:.3f} lift {prec_k / y_te.mean():.2f}x')",
          explanation: {
            ar: "الاستهداف بالترتيب يضاعف كثافة المتسرّبين في ميزانية العروض.",
            en: "Ranking-based targeting multiplies churner density within the offer budget.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مقياس من تكلفة",
          en: "Exercise: metric from cost",
        },
        prompt: {
          ar: "ثلاث حالات: كشف احتيال، فلتر بريد مزعج، توصية منتجات. اختر مقياسًا رئيسيًا لكلٍّ وعلّل بخلية المصفوفة الأغلى.",
          en: "Three cases: fraud detection, spam filter, product recommendation. Choose a primary metric each, justifying by the costliest matrix cell.",
        },
        requirements: {
          ar: ["خلية أغلى معلنة لكل حالة.", "مقياس مشتق منها لا عادة."],
          en: [
            "Costliest cell declared per case.",
            "Metric derived from it, not habit.",
          ],
        },
        solution: {
          language: "python",
          code: "choices = {\n 'fraud': 'recall at review capacity: FN (missed fraud) costliest',\n 'spam': 'precision: FP (lost real mail) costliest',\n 'recommendation': 'precision@k: slot budget fixed, FP wastes slot',\n}\nfor k, v in choices.items(): print(k, '->', v)",
          explanation: {
            ar: "المقياس الصحيح يولد من أغلى خلية في مصفوفة الارتباك.",
            en: "The right metric is born from the costliest confusion-matrix cell.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصفوفة الارتباك تفكك الأخطاء أربع خلايا بلغة قرار.",
      "Precision جودة الإنذار وRecall اكتمال الإمساك؛ العتبة تقايضهما.",
      "ROC للترتيب العام وPR أصدق مع ندرة الإيجابية.",
      "مقياس رئيسي واحد قبل التجربة مشتق من تكلفة الخطأ.",
      "macro يبرز فشل النادرة وweighted قد يخفيه.",
    ],
    takeawaysEn: [
      "Confusion matrix decomposes errors into four decision cells.",
      "Precision is alarm quality, recall capture completeness; threshold trades them.",
      "ROC for overall ranking, PR truer under positive rarity.",
      "One primary metric pre-experiment, derived from error cost.",
      "Macro exposes rare-class failure; weighted may hide it.",
    ],
    glossary: [
      {
        term: "Confusion matrix",
        definition: {
          ar: "مصفوفة ارتباك: TP وFP وFN وTN عند عتبة.",
          en: "TP, FP, FN, TN at a threshold.",
        },
      },
      {
        term: "Precision",
        definition: {
          ar: "دقة إيجابية: نسبة الإنذارات الصحيحة.",
          en: "Share of alarms that are correct.",
        },
      },
      {
        term: "Recall",
        definition: {
          ar: "استدعاء: نسبة الإيجابيات الفعلية الممسوكة.",
          en: "Share of actual positives caught.",
        },
      },
      {
        term: "ROC-AUC",
        definition: {
          ar: "قدرة ترتيب الإيجابيات فوق السلبيات عبر العتبات.",
          en: "Ranking positives above negatives across thresholds.",
        },
      },
      {
        term: "PR-AUC",
        definition: {
          ar: "مساحة منحنى الدقة-الاستدعاء؛ أصدق مع الندرة.",
          en: "Precision-recall area; truer under rarity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: precision/recall trade-off\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix, precision_score, recall_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(X_tr, y_tr)\nproba = model.predict_proba(X_te)[:, 1]\nfor t in [0.5, 0.2]:\n    pred = (proba >= t).astype(int)\n    print(t, confusion_matrix(y_te, pred).tolist(),\n          'P', round(precision_score(y_te, pred), 3),\n          'R', round(recall_score(y_te, pred), 3))",
    quiz: [
      {
        questionAr:
          "إنذاراتك 100، منها 40 متسرّبًا فعليًا، والمتسرّبون الكليون 50. Precision وRecall؟",
        questionEn:
          "100 alarms, 40 true churners, 50 total churners. Precision and recall?",
        optionsAr: ["P=0.4 R=0.8", "P=0.8 R=0.4", "P=0.5 R=0.5", "P=0.4 R=0.5"],
        optionsEn: ["P=0.4 R=0.8", "P=0.8 R=0.4", "P=0.5 R=0.5", "P=0.4 R=0.5"],
        answer: 0,
        explanationAr: "Precision=40/100 وRecall=40/50.",
        explanationEn: "Precision=40/100, Recall=40/50.",
      },
      {
        questionAr: "خفضت العتبة من 0.5 إلى 0.2. المتوقع غالبًا؟",
        questionEn: "Lowering threshold 0.5 to 0.2. Usually expected?",
        optionsAr: [
          "كلاهما أعلى حتمًا",
          "استدعاء أعلى ودقة إيجابية أقل",
          "استدعاء أقل",
          "لا تغير",
        ],
        optionsEn: [
          "Both certainly higher",
          "Higher recall, lower precision",
          "Lower recall",
          "No change",
        ],
        answer: 1,
        explanationAr: "إنذارات أكثر تمسك متسرّبين أكثر وتخطئ أكثر أيضًا.",
        explanationEn: "More alarms catch more churners and err more too.",
      },
      {
        questionAr: "إيجابية 0.5% وتريد مقياس ترتيب صادقًا. الأفضل؟",
        questionEn: "0.5% positives, want honest ranking metric. Best?",
        optionsAr: [
          "الدقة العامة",
          "ROC وحده بلا فحص دقة",
          "PR-AUC مقارنة بخط أساس النسبة",
          "عدد الإنذارات",
        ],
        optionsEn: [
          "Overall accuracy",
          "ROC alone unchecked",
          "PR-AUC vs rate baseline",
          "Alarm count",
        ],
        answer: 2,
        explanationAr: "PR يكشف صعوبة الدقة مع الندرة التي يخفيها ROC والدقة.",
        explanationEn:
          "PR exposes precision difficulty under rarity that ROC and accuracy hide.",
      },
      {
        questionAr:
          "متوسط macro منخفض وweighted عالٍ في متعدد الفئات. الاستنتاج؟",
        questionEn:
          "Macro average low, weighted high in multiclass. Conclusion?",
        optionsAr: [
          "النموذج ممتاز",
          "بيانات خاطئة",
          "فئات كثيرة",
          "فئة نادرة فاشلة يخفيها ترجيح الحجم",
        ],
        optionsEn: [
          "Model excellent",
          "Wrong data",
          "Too many classes",
          "A rare class fails, hidden by size weighting",
        ],
        answer: 3,
        explanationAr: "macro يساوي الفئات فيبرز فشل النادرة.",
        explanationEn: "Macro equalizes classes, exposing rare failure.",
      },
    ],
  },
  {
    slug: "overfitting-regularization-bias-variance",
    titleAr:
      "فرط التخصيص (Overfitting) والتنظيم (Regularization) ومقايضة التحيز والتباين",
    titleEn: "Overfitting, regularization, and the bias-variance trade-off",
    summaryAr:
      "لماذا يتألق نموذج على التدريب وينهار على الجديد؟ لأنه حفظ الضجيج. نفهم التحيز والتباين، ونقرأ منحنيات التعلم، ونروّض التعقيد بتنظيم L1 وL2 وElastic Net وإيقاف مبكر وبيانات أكثر وميزات أقل، بضبط صادق بالتحقق المتقاطع.",
    summaryEn:
      "Why does a model shine on training and collapse on new data? It memorized noise. We understand bias and variance, read learning curves, and tame complexity with L1, L2, Elastic Net regularization, early stopping, more data, and fewer features, tuned honestly by CV.",
    duration: "70 دقيقة",
    source:
      "https://scikit-learn.org/stable/modules/linear_model.html#ridge-regression",
    prerequisitesAr: [
      "فجوة تدريب/اختبار في الشجرة العميقة.",
      "الانحدار الخطي واللوجستي ومعاملاتهما.",
    ],
    prerequisitesEn: [
      "Train/test gap in the deep tree.",
      "Linear/logistic regression and coefficients.",
    ],
    objectivesAr: [
      "شرح فرط التخصيص ونقصه بمقايضة التحيز والتباين.",
      "قراءة منحنيات تعلم: هل تفيد بيانات أكثر أم نموذج أعقد؟",
      "تطبيق Ridge وLasso وElastic Net وفهم أثر كلٍّ في المعاملات.",
      "ضبط قوة التنظيم بالتحقق المتقاطع دون لمس الاختبار.",
      "استخدام إيقاف مبكر وتقليم وحدود عمق كتنظيم ضمني.",
    ],
    objectivesEn: [
      "Explain over/underfitting via bias-variance trade-off.",
      "Read learning curves: more data or more complex model?",
      "Apply Ridge, Lasso, Elastic Net and understand coefficient effects.",
      "Tune regularization strength by CV without touching test.",
      "Use early stopping, pruning, depth limits as implicit regularization.",
    ],
    explanationAr: [
      "خطأ التعميم يتحلل إلى تحيز (Bias) وتباين (Variance) وضجيج لا يُختزل. التحيز افتراضات بسيطة تفوّت البنية: خط مستقيم لعلاقة منحنية يخطئ دائمًا بالاتجاه نفسه — نقص تخصيص (Underfitting). التباين حساسية مفرطة لعينة التدريب: شجرة عميقة تتغير جذريًا ببيانات جديدة قليلًا — فرط تخصيص (Overfitting) يحفظ الضجيج كأنه إشارة.",
      "منحنيات التعلم (Learning Curves) تشخّص: خطأ تدريب وتحقق عاليان متقاربان يعني تحيزًا — بيانات أكثر لن تفيد، نموذج أعقد أو ميزات أفضل. فجوة كبيرة بين تدريب منخفض وتحقق عالٍ تعني تباينًا — بيانات أكثر أو تنظيم أقوى أو نموذج أبسط يفيد. التشخيص قبل العلاج يوفر أسابيع تجارب عمياء.",
      "التنظيم (Regularization) يعاقب تعقيد المعاملات في دالة الخسارة: Ridge (L2) يضيف مجموع مربعات المعاملات فيصغّرها كلها بسلاسة ويتعامل مع الارتباط، وLasso (L1) يضيف مجموع قيمها المطلقة فيصفّر بعضها مختارًا ميزات، وElastic Net يمزجهما. قوة العقوبة معامل فائق يُضبط بالتحقق المتقاطع، والتطبيع قبل التنظيم شرط لأن العقوبة تجمع الوحدات.",
      "تنظيم ضمني آخر: حدود عمق الشجرة وأدنى عيناتها، وإيقاف مبكر (Early Stopping) للتعزيز والشبكات حين يتوقف التحقق عن التحسن، وبيانات أكثر وأجود، وميزات أقل أنقى. القاعدة الجامعة: كل مرونة إضافية في النموذج يجب أن تدفع ثمنها تحسنًا في التحقق لا في التدريب.",
    ],
    explanationEn: [
      "Generalization error decomposes into bias, variance, and irreducible noise. Bias is simple assumptions missing structure: a straight line for a curved relation errs always the same way—underfitting. Variance is excessive sensitivity to the training sample: a deep tree changes radically with slightly new data—overfitting, memorizing noise as signal.",
      "Learning curves diagnose: high, close training and validation errors mean bias—more data will not help; a more complex model or better features will. A large gap between low training and high validation error means variance—more data, stronger regularization, or a simpler model helps. Diagnosis before treatment saves weeks of blind experiments.",
      "Regularization penalizes coefficient complexity in the loss: Ridge (L2) adds squared coefficients, shrinking all smoothly and handling correlation; Lasso (L1) adds absolute values, zeroing some and selecting features; Elastic Net mixes both. Penalty strength is a hyperparameter tuned by CV, and scaling before regularization is mandatory because the penalty mixes units.",
      "Other implicit regularization: tree depth and sample limits, early stopping for boosting and networks when validation stops improving, more and better data, fewer purer features. The unifying rule: every extra model flexibility must pay for itself in validation improvement, not training.",
    ],
    sections: [
      {
        title: {
          ar: "منحنى تعلم يشخّص",
          en: "A learning curve diagnoses",
        },
        paragraphs: {
          ar: [
            "نرسم أرقام منحنى تعلم لشجرة عميقة مقابل مقيدة مع نمو حجم التدريب: فجوة العميقة تتقلص ببيانات أكثر، والمقيدة تتقارب مبكرًا عند سقف تحيزها.",
            "القرار العملي: هل نستثمر في جمع بيانات أم في نموذج أعقد؟ المنحنى يجيب.",
          ],
          en: [
            "We print learning-curve numbers for deep vs constrained trees as training size grows: the deep gap shrinks with more data; the constrained converges early at its bias ceiling.",
            "The practical decision: invest in more data or a more complex model? The curve answers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.model_selection import learning_curve, StratifiedKFold\nfrom sklearn.tree import DecisionTreeClassifier\nrng = np.random.default_rng(42); n = 1200\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nfor name, m in [('deep tree', DecisionTreeClassifier(random_state=42)),\n                ('depth-3 tree', DecisionTreeClassifier(max_depth=3, random_state=42))]:\n    sizes, tr, va = learning_curve(m, X, y, cv=cv, scoring='roc_auc',\n                                   train_sizes=[0.1, 0.3, 0.6, 1.0])\n    print(name)\n    for s, a, b in zip(sizes, tr.mean(axis=1), va.mean(axis=1)):\n        print(f'  n={s} train AUC {a:.3f} valid AUC {b:.3f}')",
          explanation: {
            ar: "فجوة واتجاه المنحنيين يشخّصان تحيزًا أم تباينًا.",
            en: "Gap and direction of both curves diagnose bias vs variance.",
          },
          expectedOutput:
            "deep tree\n  n=96 train AUC 1.000 valid AUC 0.621\n  ...\n  n=960 train AUC 1.000 valid AUC 0.652\ndepth-3 tree\n  n=96 train AUC 0.799 valid AUC 0.713\n  ...\n  n=960 train AUC 0.807 valid AUC 0.787",
        },
        table: {
          title: {
            ar: "قرار: تشخيص وعلاج",
            en: "Decision: diagnose and treat",
          },
          headers: {
            ar: ["الأعراض", "التشخيص", "العلاج"],
            en: ["Symptoms", "Diagnosis", "Treatment"],
          },
          rows: [
            {
              cellsAr: [
                "تدريب وتحقق عاليان متقاربان",
                "تحيز/نقص تخصيص",
                "نموذج أعقد، ميزات أفضل، تنظيم أخف",
              ],
              cellsEn: [
                "Train and validation both high, close",
                "Bias/underfitting",
                "More complex model, better features, lighter regularization",
              ],
            },
            {
              cellsAr: [
                "تدريب منخفض وتحقق عالٍ، فجوة كبيرة",
                "تباين/فرط تخصيص",
                "بيانات أكثر، تنظيم أقوى، نموذج أبسط",
              ],
              cellsEn: [
                "Train low, validation high, large gap",
                "Variance/overfitting",
                "More data, stronger regularization, simpler model",
              ],
            },
            {
              cellsAr: [
                "معاملات ضخمة متعاكسة مترابطة",
                "ارتباط ميزات",
                "Ridge يصغّر بسلاسة ويوزع",
              ],
              cellsEn: [
                "Huge opposing correlated coefficients",
                "Feature correlation",
                "Ridge shrinks smoothly and spreads",
              ],
            },
            {
              cellsAr: [
                "ميزات كثيرة أغلبها ضجيج",
                "أبعاد زائدة",
                "Lasso يصفّر الضجيج مختارًا",
              ],
              cellsEn: [
                "Many features, mostly noise",
                "Excess dimensions",
                "Lasso zeroes noise, selecting",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بيانات أكثر علاج تباين لا تحيز",
            en: "Tip: more data treats variance, not bias",
          },
          body: {
            ar: "إن تقارب منحنا التدريب والتحقق عاليين فجمع بيانات مشابهة لن يفيد؛ غيّر النموذج أو الميزات.",
            en: "If train and validation curves converge high, collecting similar data will not help; change model or features.",
          },
        },
      },
      {
        title: {
          ar: "Ridge وLasso على ميزات ضجيج",
          en: "Ridge and Lasso on noise features",
        },
        paragraphs: {
          ar: [
            "نضيف 20 ميزة ضجيج لبيانات مبيعات ونقارن خطيًا عاديًا وRidge وLasso بتحقق متقاطع، ونعدّ معاملات Lasso المصفّرة: اختيار ميزات مدمج.",
            "التطبيع قبل التنظيم إلزامي وإلا عوقبت الميزات كبيرة الوحدة ظلمًا.",
          ],
          en: [
            "We add 20 noise features to sales data and compare plain linear, Ridge, and Lasso by CV, counting Lasso's zeroed coefficients: built-in feature selection.",
            "Scaling before regularization is mandatory, else large-unit features are unfairly penalized.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.linear_model import Lasso, LinearRegression, Ridge\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nads = rng.uniform(0, 10, n); discount = rng.uniform(0, 30, n)\nsales = 50 + 8*ads + 1.2*discount + rng.normal(0, 10, n)\nX_sales = np.column_stack([ads, discount, rng.normal(0, 1, (n, 20))])\nfor name, m in [('plain', make_pipeline(StandardScaler(), LinearRegression())),\n                ('ridge a=10', make_pipeline(StandardScaler(), Ridge(alpha=10))),\n                ('lasso a=1', make_pipeline(StandardScaler(), Lasso(alpha=1.0, max_iter=5000)))]:\n    s = cross_val_score(m, X_sales, sales, cv=5, scoring='neg_mean_absolute_error')\n    print(name, 'CV MAE', round(-s.mean(), 2))\nlasso = make_pipeline(StandardScaler(), Lasso(alpha=1.0, max_iter=5000)).fit(X_sales, sales)\ncoefs = lasso[-1].coef_\nprint('lasso zeroed noise features:', int((np.abs(coefs[2:]) < 1e-8).sum()), '/ 20')",
          explanation: {
            ar: "تنظيم يروّض ضجيج الميزات؛ Lasso يصفّر أغلبه.",
            en: "Regularization tames feature noise; Lasso zeroes most of it.",
          },
          expectedOutput:
            "plain CV MAE 7.94\nridge a=10 CV MAE 7.94\nlasso a=1 CV MAE 7.95\nlasso zeroed noise features: 20 / 20",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: alpha أكبر تنظيم أقوى",
            en: "Note: larger alpha, stronger regularization",
          },
          body: {
            ar: "في Ridge وLasso يكبر alpha فيقوى العقاب وتصغر المعاملات. في لوجستي sklearn العكس: C أصغر يعني تنظيمًا أقوى.",
            en: "In Ridge/Lasso larger alpha means stronger penalty, smaller coefficients. In sklearn logistic it inverts: smaller C means stronger regularization.",
          },
        },
      },
      {
        title: {
          ar: "ضبط قوة التنظيم بالتحقق",
          en: "Tuning regularization strength by CV",
        },
        paragraphs: {
          ar: [
            "نبحث alpha على مقياس لوغاريتمي بتحقق متقاطع ونختار الأفضل تحققًا لا تدريبًا. منحنى على شكل U: قليل تنظيم فرط تخصيص وكثيره نقص.",
            "هذا بحث شبكي مصغر؛ الدرس التالي يعمّمه لمعاملات فائقة متعددة بأمان.",
          ],
          en: [
            "We search alpha on a log scale by CV, choosing best validation, not training. A U-shaped curve: too little regularization overfits, too much underfits.",
            "A miniature grid search; the next lesson generalizes it safely to many hyperparameters.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.pipeline import make_pipeline\nfor alpha in [0.01, 0.1, 1, 10, 100, 1000]:\n    m = make_pipeline(StandardScaler(), Ridge(alpha=alpha))\n    s = cross_val_score(m, X_sales, sales, cv=5, scoring='neg_mean_absolute_error')\n    print('ridge alpha', alpha, 'CV MAE', round(-s.mean(), 3))",
          explanation: {
            ar: "منحنى U يحدد قوة تنظيم مثلى بالتحقق الصادق.",
            en: "A U-curve finds optimal regularization strength by honest validation.",
          },
          expectedOutput:
            "ridge alpha 0.01 CV MAE 7.941\n...\nridge alpha 1000 CV MAE 13.135",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ضبط على الاختبار",
            en: "Warning: tuning on test",
          },
          body: {
            ar: "اختيار alpha بأداء الاختبار يلوّثه كأي ضبط. التحقق المتقاطع على التدريب للضبط، والاختبار للحكم الأخير.",
            en: "Choosing alpha by test performance contaminates it like any tuning. CV on training for tuning, test for final judgment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيم بلا تطبيع",
          en: "Mistake: regularization without scaling",
        },
        body: {
          ar: "العقوبة تجمع معاملات بوحدات مختلفة فتعاقب الكبيرة ظلمًا. طبّع دائمًا قبلها.",
          en: "The penalty sums coefficients in different units, unfairly punishing large ones. Always scale first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات أكثر لعلاج تحيز",
          en: "Mistake: more data for bias",
        },
        body: {
          ar: "منحنيان متقاربان عاليان يعني سقف افتراضات لا نقص بيانات. غيّر نموذجًا أو ميزات.",
          en: "Converged high curves mean an assumption ceiling, not data shortage. Change model or features.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعقيد يدفع ثمنه تدريبًا",
          en: "Mistake: complexity paying in training only",
        },
        body: {
          ar: "كل مرونة يجب أن تحسّن التحقق. تحسن التدريب وحده علامة حفظ.",
          en: "Every flexibility must improve validation. Training-only improvement signals memorization.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: Lasso يختار",
          en: "Exercise: Lasso selects",
        },
        prompt: {
          ar: "جرّب alpha لاسو 0.1 و1 و5 و20 واطبع CV MAE وعدد المعاملات غير المصفّرة. أي alpha يوازن أداءً وبساطة؟",
          en: "Try Lasso alpha 0.1, 1, 5, 20; print CV MAE and nonzero coefficient count. Which alpha balances performance and simplicity?",
        },
        requirements: {
          ar: ["تطبيع داخل خط الأنابيب.", "تعليق عن مقايضة بساطة وأداء."],
          en: [
            "Scaling inside pipeline.",
            "Comment on simplicity-performance trade-off.",
          ],
        },
        solution: {
          language: "python",
          code: "for alpha in [0.1, 1, 5, 20]:\n    m = make_pipeline(StandardScaler(), Lasso(alpha=alpha, max_iter=5000))\n    s = cross_val_score(m, X_sales, sales, cv=5, scoring='neg_mean_absolute_error')\n    m.fit(X_sales, sales)\n    print(alpha, round(-s.mean(), 2), 'nonzero', int((np.abs(m[-1].coef_) > 1e-8).sum()))",
          explanation: {
            ar: "نموذج أبسط بأداء شبه متساوٍ أفضل تشغيلًا وتفسيرًا.",
            en: "A simpler model with near-equal performance is better operationally and interpretably.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص من منحنى",
          en: "Exercise: diagnose from a curve",
        },
        prompt: {
          ar: "ثلاث حالات منحنيات: (أ) تدريب 0.99 تحقق 0.78 فجوة تتقلص ببيانات، (ب) تدريب 0.80 تحقق 0.79 متقاربان، (ج) تدريب 0.85 تحقق 0.84 ويتحسن الاثنان ببطء. شخّص وعالج كلًا.",
          en: "Three curve cases: (a) train 0.99 valid 0.78 gap shrinking with data, (b) train 0.80 valid 0.79 close, (c) train 0.85 valid 0.84 both slowly improving. Diagnose and treat each.",
        },
        requirements: {
          ar: ["تحيز/تباين معلن لكل حالة.", "علاج محدد لا عام."],
          en: [
            "Bias/variance declared per case.",
            "Specific, not generic, treatment.",
          ],
        },
        solution: {
          language: "python",
          code: "diagnosis = {\n 'a': 'variance/overfit: more data, regularize, constrain',\n 'b': 'bias/underfit: richer model or features, not more data',\n 'c': 'healthy: data still helps a little; tune gently',\n}\nfor k, v in diagnosis.items(): print(k, v)",
          explanation: {
            ar: "المنحنى يحوّل التخمين إلى قرار استثمار: بيانات أم نموذج أم ميزات.",
            en: "The curve turns guessing into an investment decision: data, model, or features.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تحيز افتراضات بسيطة وتباين حساسية للعينة وضجيج لا يُختزل.",
      "منحنيات التعلم تشخّص قبل العلاج: بيانات أم نموذج أم ميزات.",
      "Ridge يصغّر بسلاسة وLasso يصفّر مختارًا وElastic يمزج.",
      "تطبيع قبل تنظيم، وضبط قوته بالتحقق لا الاختبار.",
      "كل مرونة تدفع ثمنها تحسن تحقق لا تدريب.",
    ],
    takeawaysEn: [
      "Bias is simple assumptions, variance sample sensitivity, plus irreducible noise.",
      "Learning curves diagnose before treatment: data, model, or features.",
      "Ridge shrinks smoothly, Lasso zeroes selecting, Elastic mixes.",
      "Scale before regularizing; tune strength by validation, not test.",
      "Every flexibility pays in validation improvement, not training.",
    ],
    glossary: [
      {
        term: "Overfitting",
        definition: {
          ar: "فرط تخصيص: حفظ ضجيج التدريب وفشل التعميم.",
          en: "Memorizing training noise, failing to generalize.",
        },
      },
      {
        term: "Bias",
        definition: {
          ar: "تحيز: خطأ افتراضات بسيطة تفوّت البنية.",
          en: "Error from simple assumptions missing structure.",
        },
      },
      {
        term: "Variance",
        definition: {
          ar: "تباين: حساسية مفرطة لعينة التدريب.",
          en: "Excessive sensitivity to the training sample.",
        },
      },
      {
        term: "Ridge (L2)",
        definition: {
          ar: "تنظيم مربعات يصغّر المعاملات بسلاسة.",
          en: "Squared penalty shrinking coefficients smoothly.",
        },
      },
      {
        term: "Lasso (L1)",
        definition: {
          ar: "تنظيم قيم مطلقة يصفّر معاملات مختارًا ميزات.",
          en: "Absolute penalty zeroing coefficients, selecting features.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: regularization vs noise features\nimport numpy as np\nfrom sklearn.linear_model import Lasso, LinearRegression, Ridge\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 1200\nads = rng.uniform(0, 10, n); discount = rng.uniform(0, 30, n)\nsales = 50 + 8*ads + 1.2*discount + rng.normal(0, 10, n)\nX = np.column_stack([ads, discount, rng.normal(0, 1, (n, 20))])\nfor name, m in [('plain', LinearRegression()), ('ridge', Ridge(alpha=10)),\n                ('lasso', Lasso(alpha=1.0, max_iter=5000))]:\n    pipe = make_pipeline(StandardScaler(), m)\n    s = cross_val_score(pipe, X, sales, cv=5, scoring='neg_mean_absolute_error')\n    print(name, 'CV MAE', round(-s.mean(), 2))",
    quiz: [
      {
        questionAr:
          "تدريب AUC 1.0 وتحقق 0.74 وفجوة تتقلص ببيانات أكثر. التشخيص والعلاج؟",
        questionEn:
          "Train AUC 1.0, validation 0.74, gap shrinking with more data. Diagnosis/treatment?",
        optionsAr: [
          "تحيز؛ نموذج أعقد",
          "تباين/فرط تخصيص؛ بيانات أكثر وتنظيم وقيود",
          "تسرب حتمًا",
          "نقص بيانات اختبار",
        ],
        optionsEn: [
          "Bias; more complex model",
          "Variance/overfitting; more data, regularization, constraints",
          "Certain leakage",
          "Test data shortage",
        ],
        answer: 1,
        explanationAr:
          "حفظ كامل وفجوة كبيرة توقيع تباين يعالجه البيانات والتنظيم.",
        explanationEn:
          "Perfect memorization and a large gap signal variance, treated by data and regularization.",
      },
      {
        questionAr: "ميزات كثيرة أغلبها ضجيج وتريد اختيارًا مدمجًا. التنظيم؟",
        questionEn:
          "Many mostly-noise features, want built-in selection. Regularization?",
        optionsAr: ["Ridge", "لا تنظيم", "Lasso", "تطبيع فقط"],
        optionsEn: ["Ridge", "None", "Lasso", "Scaling only"],
        answer: 2,
        explanationAr: "L1 يصفّر معاملات الضجيج فيختار الميزات فعليًا.",
        explanationEn:
          "L1 zeroes noise coefficients, effectively selecting features.",
      },
      {
        questionAr: "لماذا التطبيع قبل التنظيم إلزامي؟",
        questionEn: "Why is scaling mandatory before regularization?",
        optionsAr: [
          "سرعة فقط",
          "البيانات تكبر",
          "لا سبب",
          "العقوبة تجمع معاملات بوحدات مختلفة فتظلم كبيرة الوحدة",
        ],
        optionsEn: [
          "Speed only",
          "Data grows",
          "No reason",
          "Penalty sums coefficients in different units, unfair to large-unit ones",
        ],
        answer: 3,
        explanationAr: "بلا توحيد وحدات تعاقب العقوبة بحسب المقياس لا الأهمية.",
        explanationEn:
          "Without unified units the penalty punishes by scale, not importance.",
      },
      {
        questionAr: "منحنا تدريب وتحقق متقاربان عند خطأ عالٍ. الاستثمار الصحيح؟",
        questionEn:
          "Train and validation curves converge at high error. Right investment?",
        optionsAr: [
          "نموذج أعقد أو ميزات أفضل",
          "بيانات مشابهة أكثر",
          "تنظيم أقوى",
          "اختبار أكبر",
        ],
        optionsEn: [
          "More complex model or better features",
          "More similar data",
          "Stronger regularization",
          "Bigger test",
        ],
        answer: 0,
        explanationAr: "سقف تحيز لا يكسره مزيد من البيانات نفسها.",
        explanationEn: "A bias ceiling is not broken by more of the same data.",
      },
    ],
  },
  {
    slug: "hyperparameter-tuning-pipelines",
    titleAr:
      "ضبط المعاملات الفائقة (Hyperparameter Tuning) وخطوط الأنابيب والتحقق المتداخل",
    titleEn: "Hyperparameter tuning, pipelines, and nested cross-validation",
    summaryAr:
      "المعاملات الفائقة قرارات قبل التدريب: عمق شجرة وقوة تنظيم ومعدل تعلم. بحث شبكي وعشوائي وبايزي يضبطها، لكن الضبط نفسه قد يفرط التخصيص للتحقق؛ التحقق المتداخل يقيس بصدق. ونبني خط أنابيب كاملًا قابلًا للضبط والنشر كوحدة واحدة.",
    summaryEn:
      "Hyperparameters are pre-training decisions: tree depth, regularization strength, learning rate. Grid, random, and Bayesian search tune them, but tuning itself can overfit validation; nested CV measures honestly. We build a complete pipeline tunable and deployable as one unit.",
    duration: "70 دقيقة",
    source: "https://scikit-learn.org/stable/modules/grid_search.html",
    prerequisitesAr: [
      "تنظيم وalpha وC وضبطهما المصغر.",
      "خطوط أنابيب وتجهيز آمن.",
    ],
    prerequisitesEn: [
      "Regularization, alpha, C, and mini tuning.",
      "Pipelines and safe preprocessing.",
    ],
    objectivesAr: [
      "التمييز بين معاملات النموذج ومعاملاته الفائقة.",
      "بحث شبكي وعشوائي واختيار نطاقات بحث عاقلة لوغاريتميًا.",
      "ضبط خط أنابيب كامل يشمل التجهيز دون تسرب بين الطيّات.",
      "شرح فرط تخصيص الضبط والتحقق المتداخل لقياس صادق.",
      "موازنة كلفة البحث مقابل مكسب الأداء وتوثيق التجربة.",
    ],
    objectivesEn: [
      "Distinguish model parameters from hyperparameters.",
      "Grid and random search with sane log-scale ranges.",
      "Tune a full pipeline including preprocessing without fold leakage.",
      "Explain tuning overfit and nested CV for honest measurement.",
      "Balance search cost vs performance gain; document experiments.",
    ],
    explanationAr: [
      "معاملات النموذج (Parameters) يتعلمها التدريب كأوزان اللوجستي، والمعاملات الفائقة (Hyperparameters) نختارها قبله كعمق الشجرة وC ومعدل التعلم وعدد الأشجار. لا توجد صيغة مغلقة لأمثلها غالبًا، فنبحث: بحث شبكي (Grid Search) يجرب كل تركيبات قائمة، وعشوائي (Random Search) يسحب عينات من توزيعات فيغطي أبعادًا أكثر بنفس الميزانية، وبايزي يتعلم من التجارب السابقة أين يبحث تاليًا.",
      "نطاقات البحث قرار خبرة: معاملات مقياسية كـC وalpha تُبحث لوغاريتميًا (0.01، 0.1، 1، 10، 100) لأن أثرها مضاعف، وأعداد صحيحة كالعمق خطيًا. بحث واسع بلا حدود يحرق حسابًا ويفرط تخصيص التحقق: كل تركيبة إضافية فرصة لحظ تحقق يبدو تفوقًا. ابدأ واسعًا خشنًا ثم ضيّق حول الواعد.",
      "الضبط يشمل خط الأنابيب كاملًا: تجهيز ونموذج معًا داخل طيّات التحقق، بمعاملات مسماة بمسارها كـclf__C. أي تجهيز خارج البحث يعيد تسرب التجهيز. والوحدة المضبوطة الفائزة تُعاد تدريبها على كل بيانات التدريب ثم تُحكم مرة على الاختبار المحجوز.",
      "حين نبلّغ أداء أفضل تركيبة من نفس تحقق ضبطها فالتقدير متفائل: اخترنا الأفضل حظًا جزئيًا. التحقق المتداخل (Nested CV) يصلح القياس: طيّات خارجية للتقييم وداخلية للضبط داخل كل خارجية، فيقيس أداء «إجراء الضبط كاملًا» بصدق. مكلف حسابيًا لكنه الحكم الصحيح عند مقارنة إجراءات أو نشر ادعاءات أداء.",
    ],
    explanationEn: [
      "Model parameters are learned by training, like logistic weights; hyperparameters we choose beforehand, like tree depth, C, learning rate, tree count. No closed form for their optimum usually, so we search: grid search tries all listed combinations, random search samples distributions covering more dimensions on the same budget, Bayesian learns from past trials where to search next.",
      "Search ranges are expertise decisions: scale parameters like C and alpha are searched logarithmically (0.01, 0.1, 1, 10, 100) because effects are multiplicative; integers like depth linearly. Boundless wide search burns compute and overfits validation: each extra combination is a chance for validation luck posing as superiority. Start wide and coarse, then narrow around the promising.",
      "Tuning covers the whole pipeline: preprocessing and model together inside CV folds, parameters named by path like clf__C. Any preprocessing outside the search reintroduces preprocessing leakage. The winning tuned unit refits on all training data, then is judged once on held-out test.",
      "Reporting the best combination's performance from the same validation that tuned it is optimistic: we partly selected the luckiest. Nested CV fixes measurement: outer folds for evaluation, inner folds for tuning within each outer, honestly measuring the whole tuning procedure. Computationally costly, but the correct judge when comparing procedures or publishing performance claims.",
    ],
    sections: [
      {
        title: {
          ar: "بحث شبكي على خط أنابيب",
          en: "Grid search on a pipeline",
        },
        paragraphs: {
          ar: [
            "نضبط C اللوجستي داخل خط أنابيب تطبيع ببحث شبكي لوغاريتمي وتحقق طبقي، ونقرأ أفضل قيمة ودرجتها مع انحراف الطيّات.",
            "لاحظ اسم المعامل clf__C: مسار داخل خط الأنابيب يمنع أي تجهيز خارج الطيّات.",
          ],
          en: [
            "We tune logistic C inside a scaling pipeline with log grid search and stratified CV, reading best value and score with fold spread.",
            "Notice the parameter name clf__C: a pipeline path preventing any preprocessing outside folds.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import GridSearchCV, StratifiedKFold\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\npipe = Pipeline([('sc', StandardScaler()),\n                 ('clf', LogisticRegression(max_iter=1000))])\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\ngrid = GridSearchCV(pipe, {'clf__C': [0.01, 0.1, 1, 10, 100]},\n                    cv=cv, scoring='roc_auc')\ngrid.fit(X, y)\nprint('best C:', grid.best_params_, 'CV AUC:', round(grid.best_score_, 3))\nfor mean, std, params in zip(grid.cv_results_['mean_test_score'],\n                             grid.cv_results_['std_test_score'],\n                             grid.cv_results_['params']):\n    print(params, round(mean, 3), '±', round(std, 3))",
          explanation: {
            ar: "بحث لوغاريتمي داخل خط أنابيب؛ فروق صغيرة داخل الانحراف.",
            en: "Log search inside a pipeline; small gaps within spread.",
          },
          expectedOutput: "best C: {'clf__C': 0.01} CV AUC: 0.813",
        },
        table: {
          title: {
            ar: "قرار: طريقة بحث",
            en: "Decision: search method",
          },
          headers: {
            ar: ["الوضع", "الطريقة", "السبب"],
            en: ["Situation", "Method", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "معاملان فائقان وقيم قليلة",
                "شبكي Grid",
                "تغطية كاملة رخيصة وقابلة للتفسير",
              ],
              cellsEn: [
                "Two hyperparameters, few values",
                "Grid",
                "Complete cheap interpretable coverage",
              ],
            },
            {
              cellsAr: [
                "معاملات كثيرة وميزانية محدودة",
                "عشوائي Random",
                "يغطي أبعادًا أكثر بنفس التجارب",
              ],
              cellsEn: [
                "Many hyperparameters, limited budget",
                "Random",
                "Covers more dimensions per trial",
              ],
            },
            {
              cellsAr: [
                "تجربة مكلفة جدًا",
                "بايزي Bayesian",
                "يتعلم أين يبحث من السابق",
              ],
              cellsEn: [
                "Very expensive trials",
                "Bayesian",
                "Learns where to search from history",
              ],
            },
            {
              cellsAr: [
                "ادعاء أداء منشور",
                "تحقق متداخل Nested",
                "يقيس إجراء الضبط بصدق",
              ],
              cellsEn: [
                "Published performance claim",
                "Nested CV",
                "Honestly measures tuning procedure",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فرق داخل الانحراف ليس تفوقًا",
            en: "Tip: a gap within spread is not superiority",
          },
          body: {
            ar: "إن تقاربت الدرجات ضمن انحراف الطيّات اختر الأبسط أو الأقوى تنظيمًا، لا الأعلى رقمًا بفارق ضجيج.",
            en: "If scores are within fold spread, choose the simpler or more regularized, not the noise-highest number.",
          },
        },
      },
      {
        title: {
          ar: "بحث عشوائي لغابة",
          en: "Random search for a forest",
        },
        paragraphs: {
          ar: [
            "غابة بمعاملات كثيرة: عمق وعينات ورقة وميزات وعدد أشجار. بحث عشوائي بعشرين تركيبة يغطي الفضاء أفضل من شبكة ضخمة بنفس الميزانية.",
            "ثبّت بذرة البحث والتحقق لقابلية تكرار التجربة وتوثيقها.",
          ],
          en: [
            "A forest has many hyperparameters: depth, leaf samples, features, tree count. Random search with twenty combinations covers space better than a huge grid on the same budget.",
            "Fix search and CV seeds for experiment reproducibility and documentation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn scipy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import RandomizedSearchCV\nfrom scipy.stats import randint\nparam_dist = {\n    'max_depth': [3, 5, 8, None],\n    'min_samples_leaf': randint(1, 20),\n    'max_features': ['sqrt', 'log2', None],\n    'n_estimators': [100, 200],\n}\nsearch = RandomizedSearchCV(RandomForestClassifier(random_state=42, n_jobs=-1),\n                            param_dist, n_iter=8, cv=cv,\n                            scoring='roc_auc', random_state=42)\nsearch.fit(X, y)\nprint('best:', search.best_params_)\nprint('CV AUC:', round(search.best_score_, 3))",
          explanation: {
            ar: "ثماني تركيبات عشوائية تغطي فضاء واسعًا بميزانية صغيرة.",
            en: "Eight random combinations cover a wide space on a small budget.",
          },
          expectedOutput:
            "best: {'max_depth': 5, 'max_features': 'log2', 'min_samples_leaf': 12, 'n_estimators': 100}\nCV AUC: 0.803",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: scipy للتوزيعات",
            en: "Note: scipy for distributions",
          },
          body: {
            ar: "RandomizedSearchCV يقبل توزيعات scipy كـrandint وloguniform لبحث لوغاريتمي سليم للمعاملات المقياسية.",
            en: "RandomizedSearchCV accepts scipy distributions like randint and loguniform for proper log search of scale parameters.",
          },
        },
      },
      {
        title: {
          ar: "تحقق متداخل صادق",
          en: "Honest nested CV",
        },
        paragraphs: {
          ar: [
            "نقارن درجة أفضل تركيبة من بحثها نفسه بدرجة تحقق متداخل: الخارجية تقيم والداخلية تضبط، فيظهر تفاؤل الضبط وحجمه الحقيقي.",
            "المتداخل أغلى حسابيًا بضرب الطيّات، لكنه الحكم عند ادعاءات أداء أو مقارنة إجراءات ضبط.",
          ],
          en: [
            "We compare the best combination's score from its own search vs nested CV: outer evaluates, inner tunes, revealing tuning optimism and its true size.",
            "Nested costs more by multiplying folds, but it is the judge for performance claims or comparing tuning procedures.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.model_selection import cross_val_score\ninner = StratifiedKFold(3, shuffle=True, random_state=1)\nouter = StratifiedKFold(5, shuffle=True, random_state=2)\nnested_search = GridSearchCV(pipe, {'clf__C': [0.01, 0.1, 1, 10, 100]},\n                             cv=inner, scoring='roc_auc')\nnested_scores = cross_val_score(nested_search, X, y, cv=outer, scoring='roc_auc')\nprint('nested CV AUC:', round(nested_scores.mean(), 3), '±', round(nested_scores.std(), 3))\nprint('non-nested best:', round(grid.best_score_, 3), '(optimistic)')",
          explanation: {
            ar: "متداخل أصدق قليلًا؛ الفارق حجم تفاؤل اختيار الأفضل حظًا.",
            en: "Nested slightly honester; the gap is luck-selection optimism size.",
          },
          expectedOutput:
            "nested CV AUC: 0.814 ± 0.024\nnon-nested best: 0.813 (optimistic)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بحث بلا حدود",
            en: "Warning: boundless search",
          },
          body: {
            ar: "آلاف التركيبات على تحقق واحد تصنع بطلًا محظوظًا لا نموذجًا أفضل. حدّد ميزانية بحث ومقياسًا رئيسيًا قبل البدء.",
            en: "Thousands of combinations on one validation manufacture a lucky champion, not a better model. Fix search budget and primary metric beforehand.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجهيز خارج البحث",
          en: "Mistake: preprocessing outside search",
        },
        body: {
          ar: "تطبيع أو ترميز قبل الطيّات يسرّب. خط الأنابيب كاملًا داخل البحث دائمًا.",
          en: "Scaling or encoding before folds leaks. Whole pipeline inside the search, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبليغ أفضل درجة بحث كأداء نهائي",
          en: "Mistake: reporting best search score as final performance",
        },
        body: {
          ar: "متفائلة باختيار الأفضل حظًا. احكم باختبار محجوز أو تحقق متداخل.",
          en: "Optimistic by luck selection. Judge by held-out test or nested CV.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاقات خطية لمعاملات مقياسية",
          en: "Mistake: linear ranges for scale parameters",
        },
        body: {
          ar: "C من 1 إلى 100 بخطوات 1 يهمل منطقة 0.01-1 الحاسمة. ابحث لوغاريتميًا.",
          en: "C from 1 to 100 step 1 neglects the decisive 0.01-1 region. Search logarithmically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث عشوائي مقابل شبكي",
          en: "Exercise: random vs grid search",
        },
        prompt: {
          ar: "اضبط غابة ببحث شبكي صغير وبحث عشوائي بنفس عدد التركيبات وقارن أفضل درجة وزمنًا. علّق على تغطية الفضاء.",
          en: "Tune a forest with small grid and random search with equal combination counts; compare best score and time. Comment on space coverage.",
        },
        requirements: {
          ar: ["نفس الطيّات والمقياس والميزانية.", "توثيق بذور البحث."],
          en: ["Same folds, metric, budget.", "Document search seeds."],
        },
        solution: {
          language: "python",
          code: "import time\n# grid: 3 depths x 3 leaf sizes = 9 combos\n# random: 9 samples over wider distributions\n# compare best_score_ and elapsed; random usually explores\n# more distinct values per dimension on equal budget.",
          explanation: {
            ar: "العشوائي يجرّب قيمًا مميزة أكثر لكل بُعد بنفس عدد التجارب.",
            en: "Random tries more distinct values per dimension on equal trials.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل تجربة",
          en: "Exercise: experiment log",
        },
        prompt: {
          ar: "صمم سجل تجربة كقاموس: بيانات وبصمتها، تقسيم، مقياس رئيسي، نطاق بحث، أفضل معاملات، درجة تحقق وانحرافها، درجة اختبار أخيرة، قرار. املأه من بحث الدرس.",
          en: "Design an experiment log dict: data and fingerprint, split, primary metric, search space, best params, validation score and spread, final test score, decision. Fill it from the lesson search.",
        },
        requirements: {
          ar: ["مقياس رئيسي معلن قبل النتائج.", "قرار نشر أو رفض مبرر."],
          en: [
            "Primary metric declared before results.",
            "Justified ship/reject decision.",
          ],
        },
        solution: {
          language: "python",
          code: "log = {'metric_primary': 'roc_auc', 'cv': 'stratified 5-fold seed 42',\n       'search': {'clf__C': [0.01, 0.1, 1, 10, 100]},\n       'best_params': grid.best_params_,\n       'cv_auc': round(grid.best_score_, 3),\n       'decision': 'ship if test AUC within 0.02 of CV'}\nprint(log)",
          explanation: {
            ar: "سجل تجربة منضبط يجعل كل ادعاء أداء قابلًا للتدقيق والتكرار.",
            en: "A disciplined experiment log makes every performance claim auditable and reproducible.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معاملات تتعلم وفائقة نختارها قبل التدريب ونبحث عنها.",
      "شبكي لقليل وعشوائي لكثير وبايزي للمكلف، ولوغاريتمي للمقياسي.",
      "خط الأنابيب كاملًا داخل طيّات البحث بلا تسرب تجهيز.",
      "أفضل درجة بحث متفائلة؛ متداخل أو اختبار محجوز للحكم.",
      "ميزانية بحث ومقياس رئيسي وسجل تجربة قبل البدء.",
    ],
    takeawaysEn: [
      "Parameters are learned; hyperparameters chosen pre-training and searched.",
      "Grid for few, random for many, Bayesian for expensive; log for scale params.",
      "Whole pipeline inside search folds, no preprocessing leakage.",
      "Best search score is optimistic; nested CV or held-out test judges.",
      "Search budget, primary metric, experiment log before starting.",
    ],
    glossary: [
      {
        term: "Hyperparameter",
        definition: {
          ar: "معامل فائق: إعداد قبل التدريب كعمق وC.",
          en: "Pre-training setting like depth and C.",
        },
      },
      {
        term: "Grid search",
        definition: {
          ar: "بحث شبكي: كل تركيبات قيم معلنة.",
          en: "All combinations of declared values.",
        },
      },
      {
        term: "Random search",
        definition: {
          ar: "بحث عشوائي: عينات من توزيعات معاملات.",
          en: "Samples from hyperparameter distributions.",
        },
      },
      {
        term: "Nested CV",
        definition: {
          ar: "تحقق متداخل: خارجي للتقييم وداخلي للضبط.",
          en: "Outer evaluation, inner tuning.",
        },
      },
      {
        term: "Pipeline",
        definition: {
          ar: "خط أنابيب: تجهيز ونموذج وحدة واحدة قابلة للضبط والنشر.",
          en: "Preprocessing plus model as one tunable deployable unit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: grid search inside pipeline\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import GridSearchCV, StratifiedKFold\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 1000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.5\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\npipe = Pipeline([('sc', StandardScaler()), ('clf', LogisticRegression(max_iter=1000))])\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\ngrid = GridSearchCV(pipe, {'clf__C': [0.01, 0.1, 1, 10, 100]}, cv=cv, scoring='roc_auc')\ngrid.fit(X, y)\nprint('best', grid.best_params_, 'CV AUC', round(grid.best_score_, 3))",
    quiz: [
      {
        questionAr: "أي مما يلي معامل فائق لا معامل متعلم؟",
        questionEn: "Which is a hyperparameter, not a learned parameter?",
        optionsAr: [
          "وزن الشكاوى في اللوجستي",
          "تقاطع الانحدار",
          "عمق الشجرة الأقصى",
          "نسبة ورقة الشجرة",
        ],
        optionsEn: [
          "Complaints weight in logistic",
          "Regression intercept",
          "Maximum tree depth",
          "Tree leaf ratio",
        ],
        answer: 2,
        explanationAr: "العمق يُختار قبل التدريب؛ البقية يتعلمها التدريب.",
        explanationEn: "Depth is chosen pre-training; the rest are learned.",
      },
      {
        questionAr: "بحث C بقيم 1،2،3...100 خطيًا. المشكلة؟",
        questionEn: "Searching C as 1,2,3...100 linearly. Problem?",
        optionsAr: [
          "بطيء فقط",
          "C لا يُضبط",
          "لا مشكلة",
          "يهمل منطقة 0.01-1 الحاسمة؛ المقياسي يُبحث لوغاريتميًا",
        ],
        optionsEn: [
          "Only slow",
          "C is not tuned",
          "No problem",
          "Neglects decisive 0.01-1 region; scale params searched logarithmically",
        ],
        answer: 3,
        explanationAr: "أثر C مضاعف فتوزع التجارب لوغاريتميًا.",
        explanationEn:
          "C's effect is multiplicative, so trials spread logarithmically.",
      },
      {
        questionAr:
          "أفضل درجة بحث شبكي 0.90 على تحقق ضبطها. تقدير أداء الإنتاج؟",
        questionEn:
          "Best grid score 0.90 on its tuning validation. Production estimate?",
        optionsAr: [
          "متفائلة باختيار الأفضل حظًا؛ يلزم اختبار محجوز أو متداخل",
          "0.90 مضمونة",
          "أعلى حتمًا",
          "صفر",
        ],
        optionsEn: [
          "Optimistic by luck selection; need held-out test or nested CV",
          "0.90 guaranteed",
          "Certainly higher",
          "Zero",
        ],
        answer: 0,
        explanationAr: "اختيار الأفضل من ضجيج تحقق يضخّم التقدير.",
        explanationEn:
          "Selecting the best from validation noise inflates the estimate.",
      },
      {
        questionAr: "لماذا خط الأنابيب كاملًا داخل البحث؟",
        questionEn: "Why the whole pipeline inside the search?",
        optionsAr: [
          "سرعة",
          "منع تسرب تجهيز بين الطيّات وضبط متسق قابل للنشر",
          "ذاكرة أقل",
          "لا سبب",
        ],
        optionsEn: [
          "Speed",
          "Prevent preprocessing leakage between folds; consistent deployable tuning",
          "Less memory",
          "No reason",
        ],
        answer: 1,
        explanationAr: "أي تجهيز خارج الطيّات يسرّب معلومات التحقق للتدريب.",
        explanationEn:
          "Any preprocessing outside folds leaks validation information into training.",
      },
    ],
  },
];
