import type { CourseLesson } from "@/data/course-types";

export const mlUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "clustering-kmeans-dbscan",
    titleAr: "التجميع (Clustering): K-Means وDBSCAN وتقسيم العملاء لشرائح",
    titleEn: "Clustering: K-Means, DBSCAN, and customer segmentation",
    summaryAr:
      "بلا وسوم، نكتشف شرائح عملاء طبيعية: K-Means يقسم حول مراكز، وDBSCAN يتبع الكثافة ويعزل الضجيج. نختار عدد العناقيد بمرفق وسيلويت، ونفسّر الشرائح بلغة عمل، ونحذر من عناقيد وهمية يصنعها الخوارزم قسرًا.",
    summaryEn:
      "Without labels, we discover natural customer segments: K-Means partitions around centers, DBSCAN follows density and isolates noise. We choose cluster count by elbow and silhouette, interpret segments in business language, and beware illusory clusters an algorithm forces.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/modules/clustering.html",
    prerequisitesAr: [
      "التعلم غير الموجه من الدرس الأول.",
      "تطبيع ومسافة من درس kNN.",
    ],
    prerequisitesEn: [
      "Unsupervised learning from lesson one.",
      "Scaling and distance from kNN lesson.",
    ],
    objectivesAr: [
      "شرح K-Means: مراكز وإسناد وتحديث حتى التقارب وحساسية التهيئة.",
      "اختيار k بمرفق القصور وسيلويت ومعنى الشرائح عمليًا.",
      "شرح DBSCAN: كثافة ونقاط قلب وضجيج ومعاملا eps وmin_samples.",
      "تفسير العناقيد بملامح مراكزها وتسميتها بلغة عمل قابلة للفعل.",
      "التحقق من استقرار الشرائح عبر بذور وعينات قبل اعتمادها.",
    ],
    objectivesEn: [
      "Explain K-Means: centers, assignment, update to convergence, initialization sensitivity.",
      "Choose k by inertia elbow, silhouette, and practical segment meaning.",
      "Explain DBSCAN: density, core points, noise, eps and min_samples.",
      "Interpret clusters by center profiles, naming them in actionable business language.",
      "Verify segment stability across seeds and samples before adopting.",
    ],
    explanationAr: [
      "التجميع (Clustering) تعلم غير موجَّه يكتشف مجموعات متشابهة داخليًا مختلفة خارجيًا. K-Means يختار k مركزًا (Centroid)، يسند كل عميل لأقرب مركز، يعيد حساب المراكز متوسطات لمجموعاتها، ويكرر حتى يستقر. يقلّل القصور (Inertia): مجموع مربعات المسافات للمراكز. حساس للتهيئة فنشغّل بدايات متعددة (n_init) ونأخذ الأفضل، وللقياس فالتطبيع شرط، وللشاذات فتسحب المراكز.",
      "اختيار k لا صيغة سحرية له: منحنى المرفق (Elbow) يرسم القصور مقابل k ونبحث انكسارًا يتناقص بعده التحسن، ودرجة السيلويت (Silhouette) تقيس قرب كل نقطة لعنقودها مقابل أقرب عنقود آخر بين -1 و1. لكن الحكم الأخير عملي: شرائح قابلة للتفسير والفعل تسويقيًا أفضل من k أمثل رياضيًا بشرائح لا معنى لها.",
      "DBSCAN يفكر بالكثافة لا المراكز: نقطة قلب (Core Point) حولها min_samples جيران ضمن نصف قطر eps، والعناقيد سلاسل نقاط كثيفة متصلة بأي شكل، والنقاط المعزولة ضجيج (Noise) بوسم -1. يلتقط أشكالًا غير كروية ويعزل الشاذات، لكنه حساس لـeps واختلاف الكثافات بين العناقيد، ولا يتنبأ بنقاط جديدة مباشرة كـK-Means.",
      "العنقود بلا تفسير عديم القيمة: اعرض ملامح مراكزه بوحدات حقيقية، سمِّ الشرائح بأسماء عمل (»كبار منفقين مخلصون«، »جدد مترددون«)، واربط كل شريحة بفعل مختلف وإلا فلماذا قسمنا؟ وتحقق من الاستقرار: بذور وعينات مختلفة يجب أن تعطي شرائح متشابهة، وإلا فالبنية وهمية.",
    ],
    explanationEn: [
      "Clustering is unsupervised learning discovering internally similar, externally different groups. K-Means picks k centroids, assigns each customer to the nearest, recomputes centers as group means, iterates to stability. It minimizes inertia: summed squared distances to centers. Sensitive to initialization, so multiple starts (n_init) taking the best; to scaling, so scaling is mandatory; and to outliers, which drag centers.",
      "Choosing k has no magic formula: the elbow curve plots inertia vs k seeking a bend after which gains diminish; silhouette score measures each point's closeness to its cluster vs the nearest other, between -1 and 1. But final judgment is practical: interpretable, actionable segments beat a mathematically optimal k with meaningless segments.",
      "DBSCAN thinks in density, not centers: a core point has min_samples neighbors within radius eps; clusters are chains of connected dense points of any shape; isolated points are noise labeled -1. It captures non-spherical shapes and isolates outliers, but is sensitive to eps and varying cluster densities, and does not directly predict new points like K-Means.",
      "A cluster without interpretation is worthless: show center profiles in real units, name segments in business language ('loyal big spenders', 'hesitant newcomers'), tie each segment to a different action—else why segment? Verify stability: different seeds and samples should yield similar segments, else the structure is illusory.",
    ],
    sections: [
      {
        title: {
          ar: "شرائح عملاء بـK-Means",
          en: "Customer segments with K-Means",
        },
        paragraphs: {
          ar: [
            "نولّد ثلاث شرائح حقيقية خفية (مخلصون كبار، جدد مترددون، صيادو خصومات) ونستعيدها بـK-Means مطبَّع، ونعرض مراكزها بوحدات حقيقية للتسمية والتفسير.",
            "قارن الشرائح المستعادة بالحقيقة المولّدة: التجميع الجيد يعيد اكتشاف البنية.",
          ],
          en: [
            "We generate three hidden true segments (loyal big spenders, hesitant newcomers, discount hunters) and recover them with scaled K-Means, showing centers in real units for naming and interpretation.",
            "Compare recovered segments to generating truth: good clustering rediscovers structure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np, pandas as pd\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(5)\nsegments = {\n 'loyal_big':   (36, 140, 0.2, 200),\n 'new_hesitant':(4, 35, 0.8, 200),\n 'discount_hunters': (18, 70, 2.5, 200),\n}\nrows, truth = [], []\nfor name, (ten, spend, comp, cnt) in segments.items():\n    rows.append(np.column_stack([\n        rng.normal(ten, 5, cnt).clip(1), rng.normal(spend, 20, cnt).clip(5),\n        rng.poisson(comp, cnt)]))\n    truth += [name] * cnt\nX = np.vstack(rows); truth = np.array(truth)\nscaler = StandardScaler().fit(X)\nkm = KMeans(3, n_init=10, random_state=42).fit(scaler.transform(X))\ncenters = scaler.inverse_transform(km.cluster_centers_)\nprint('centers [tenure, spend, complaints]:')\nprint(np.round(centers, 1))\nfor c in range(3):\n    mask = km.labels_ == c\n    print('cluster', c, 'size', int(mask.sum()),\n          'majority truth', pd.Series(truth[mask]).mode()[0],\n          'purity', round((truth[mask] == pd.Series(truth[mask]).mode()[0]).mean(), 2))",
          explanation: {
            ar: "مراكز بوحدات حقيقية تسمّي الشرائح ونقاء عالٍ يؤكد الاستعادة.",
            en: "Centers in real units name segments; high purity confirms recovery.",
          },
          expectedOutput:
            "centers [tenure, spend, complaints]:\n[[17.4  70.4   3.2]\n [35.2 137.2   0.2]\n [ 7.2  42.5   0.7]]",
        },
        table: {
          title: {
            ar: "قرار: K-Means أم DBSCAN؟",
            en: "Decision: K-Means or DBSCAN?",
          },
          headers: {
            ar: ["الوضع", "الخوارزمية", "السبب"],
            en: ["Situation", "Algorithm", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "شرائح تسويقية بعدد معروف تقريبًا",
                "K-Means",
                "كل عميل في شريحة، مراكز مفسَّرة",
              ],
              cellsEn: [
                "Marketing segments, roughly known count",
                "K-Means",
                "Every customer segmented, interpretable centers",
              ],
            },
            {
              cellsAr: [
                "أشكال غريبة وشاذات تُعزل",
                "DBSCAN",
                "كثافة بأي شكل وضجيج صريح",
              ],
              cellsEn: [
                "Odd shapes, outliers to isolate",
                "DBSCAN",
                "Any-shape density, explicit noise",
              ],
            },
            {
              cellsAr: [
                "تنبؤ شريحة عميل جديد",
                "K-Means",
                "إسناد لأقرب مركز مباشرة",
              ],
              cellsEn: [
                "Predict new customer's segment",
                "K-Means",
                "Direct nearest-center assignment",
              ],
            },
            {
              cellsAr: [
                "كثافات عناقيد متفاوتة جدًا",
                "حذر مع DBSCAN",
                "eps واحد لا يناسب الكل؛ جرّب HDBSCAN",
              ],
              cellsEn: [
                "Widely varying cluster densities",
                "Caution with DBSCAN",
                "One eps fits none; try HDBSCAN",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الشرائح بأسماء عمل",
            en: "Tip: name segments in business language",
          },
          body: {
            ar: "«عنقود 2» لا يحرك قرارًا؛ «صيادو خصومات كثيري الشكاوى» يوحي بعرض وخدمة مختلفين فورًا.",
            en: "'Cluster 2' moves no decision; 'discount hunters with many complaints' immediately suggests different offer and service.",
          },
        },
      },
      {
        title: {
          ar: "اختيار k: مرفق وسيلويت",
          en: "Choosing k: elbow and silhouette",
        },
        paragraphs: {
          ar: [
            "نحسب قصورًا وسيلويت لقيم k من 2 إلى 7: المرفق ينكسر عند 3 والسيلويت يبلغ ذروته عندها، مؤكدًا البنية الحقيقية.",
            "حين يختلف المقياسان قدّم قابلية التفسير والفعل على الرقم.",
          ],
          en: [
            "We compute inertia and silhouette for k 2 to 7: elbow bends at 3 and silhouette peaks there, confirming true structure.",
            "When metrics disagree, prefer interpretability and actionability over the number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.metrics import silhouette_score\nXs = scaler.transform(X)\nfor k in range(2, 8):\n    m = KMeans(k, n_init=10, random_state=42).fit(Xs)\n    print('k', k, 'inertia', round(m.inertia_), \n          'silhouette', round(silhouette_score(Xs, m.labels_), 3))",
          explanation: {
            ar: "مرفق وسيلويت يتفقان على k=3 الحقيقية.",
            en: "Elbow and silhouette agree on true k=3.",
          },
          expectedOutput:
            "k 2 inertia 787 silhouette 0.535\nk 3 inertia 416 silhouette 0.539\n...\nk 7 inertia 217 silhouette 0.317",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سيلويت مرتفع ليس هدفًا وحده",
            en: "Note: high silhouette is not the sole goal",
          },
          body: {
            ar: "شرائح منفصلة رياضيًا لكن بلا فعل تسويقي مختلف لا قيمة لها. المقياس يرشد والقرار للعمل.",
            en: "Mathematically separated segments with no different marketing action are worthless. Metrics guide; business decides.",
          },
        },
      },
      {
        title: {
          ar: "DBSCAN والضجيج",
          en: "DBSCAN and noise",
        },
        paragraphs: {
          ar: [
            "نضيف عملاء شاذين معزولين ونشغّل DBSCAN: يعزلهم ضجيجًا بوسم -1 بينما K-Means يجبرهم على شرائح تشوه مراكزها.",
            "اضبط eps بمسافات الجار الأقرب وجرّب قيمًا؛ حساسيته درس بحد ذاته.",
          ],
          en: [
            "We add isolated outlier customers and run DBSCAN: it isolates them as noise labeled -1 while K-Means forces them into segments distorting centers.",
            "Tune eps via nearest-neighbor distances and try values; its sensitivity is itself a lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.cluster import DBSCAN\nX_out = np.vstack([X, [[2, 400, 9], [47, 5, 8], [24, 380, 0]]])\nXs_out = StandardScaler().fit_transform(X_out)\ndb = DBSCAN(eps=0.55, min_samples=8).fit(Xs_out)\nlabels = db.labels_\nprint('clusters found:', len(set(labels)) - (1 if -1 in labels else 0),\n      'noise points:', int((labels == -1).sum()))\nprint('outlier labels:', labels[-3:].tolist())",
          explanation: {
            ar: "الشاذات ضجيج صريح، لكن eps صغير يفتت شرائح حقيقية أيضًا: حساسية DBSCAN درس عملي.",
            en: "Outliers are explicit noise, but small eps also fragments real segments: DBSCAN sensitivity in practice.",
          },
          expectedOutput:
            "clusters found: 6 noise points: 29\noutlier labels: [-1, -1, -1]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: eps بلا فحص مسافات",
            en: "Warning: eps without distance inspection",
          },
          body: {
            ar: "eps صغير يفتت كل شيء ضجيجًا وكبير يدمج الكل عنقودًا واحدًا. افحص توزيع مسافات الجار k قبل اختياره.",
            en: "Small eps shatters everything to noise; large merges all into one. Inspect k-neighbor distance distribution before choosing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع بلا تطبيع",
          en: "Mistake: clustering without scaling",
        },
        body: {
          ar: "المسافة تبتلعها الميزة الأكبر وحدة فتصبح الشرائح شرائح تلك الميزة فقط.",
          en: "Distance is swallowed by the largest-unit feature; segments become that feature alone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عناقيد قسرية بلا بنية",
          en: "Mistake: forced clusters without structure",
        },
        body: {
          ar: "K-Means يقسم حتى الضجيج العشوائي شرائح تبدو مقنعة. تحقق بسيلويت واستقرار ومقارنة بعشوائي.",
          en: "K-Means partitions even random noise into convincing segments. Verify with silhouette, stability, random comparison.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شرائح بلا فعل مختلف",
          en: "Mistake: segments without different actions",
        },
        body: {
          ar: "إن عاملت كل الشرائح بنفس العرض فالتقسيم زخرفة. اربط كل شريحة بقرار مختلف أو ادمجها.",
          en: "If all segments get the same offer, segmentation is decoration. Tie each to a different decision or merge.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استقرار الشرائح",
          en: "Exercise: segment stability",
        },
        prompt: {
          ar: "شغّل K-Means بثلاث بذور مختلفة وقارن أحجام العناقيد ومراكزها. ثم على عينة 70% عشوائية. هل الشرائح ثابتة؟",
          en: "Run K-Means with three seeds, compare cluster sizes and centers. Then on a random 70% sample. Are segments stable?",
        },
        requirements: {
          ar: [
            "مراكز بوحدات حقيقية للمقارنة.",
            "تعليق عن ثقة الاعتماد تسويقيًا.",
          ],
          en: [
            "Centers in real units for comparison.",
            "Comment on marketing adoption confidence.",
          ],
        },
        solution: {
          language: "python",
          code: "for seed in [0, 1, 2]:\n    m = KMeans(3, n_init=10, random_state=seed).fit(Xs)\n    print(seed, sorted(np.bincount(m.labels_).tolist()))\nidx = rng.choice(len(X), int(0.7 * len(X)), replace=False)\nm = KMeans(3, n_init=10, random_state=42).fit(Xs[idx])\nprint('70% sample sizes:', sorted(np.bincount(m.labels_).tolist()))",
          explanation: {
            ar: "شرائح مستقرة عبر بذور وعينات جديرة باعتماد تسويقي؛ المتقلبة وهم.",
            en: "Segments stable across seeds and samples deserve marketing adoption; unstable ones are illusion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: من شريحة إلى فعل",
          en: "Exercise: from segment to action",
        },
        prompt: {
          ar: "لكل شريحة من الدرس اكتب: اسمًا، وملمحًا رقميًا، وفعل احتفاظ مختلفًا، ومقياس نجاح الفعل. في قاموس Python.",
          en: "For each lesson segment write: name, numeric profile, a different retention action, and the action's success metric. As a Python dict.",
        },
        requirements: {
          ar: ["فعل مختلف فعلًا لكل شريحة.", "مقياس نجاح قابل للقياس بنافذة."],
          en: [
            "Genuinely different action per segment.",
            "Measurable success metric with window.",
          ],
        },
        solution: {
          language: "python",
          code: "actions = {\n 'loyal_big': ('VIP early access', 'retention 90d'),\n 'new_hesitant': ('onboarding help + first-order guide', 'second purchase 30d'),\n 'discount_hunters': ('targeted coupons, complaint recovery', 'repeat purchase 60d'),\n}\nfor k, v in actions.items(): print(k, '->', v)",
          explanation: {
            ar: "التقسيم يكتمل بفعل ومقياس لكل شريحة، لا بمراكز ملونة.",
            en: "Segmentation completes with an action and metric per segment, not colored centers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "K-Means مراكز وإسناد وتحديث؛ تطبيع وبدايات متعددة شرط.",
      "اختيار k بمرفق وسيلويت وقابلية تفسير وفعل معًا.",
      "DBSCAN كثافة بأي شكل وضجيج صريح وحساسية eps.",
      "فسّر المراكز بوحدات حقيقية وسمِّ الشرائح بلغة عمل.",
      "تحقق من الاستقرار قبل اعتماد شرائح تسويقيًا.",
    ],
    takeawaysEn: [
      "K-Means centers, assignment, update; scaling and multi-start mandatory.",
      "Choose k by elbow, silhouette, interpretability, and actionability together.",
      "DBSCAN any-shape density, explicit noise, eps sensitivity.",
      "Interpret centers in real units; name segments in business language.",
      "Verify stability before marketing adoption of segments.",
    ],
    glossary: [
      {
        term: "Centroid",
        definition: {
          ar: "مركز عنقود: متوسط نقاطه.",
          en: "Cluster center: mean of its points.",
        },
      },
      {
        term: "Inertia",
        definition: {
          ar: "قصور: مجموع مربعات المسافات للمراكز.",
          en: "Summed squared distances to centers.",
        },
      },
      {
        term: "Silhouette",
        definition: {
          ar: "سيلويت: قرب النقطة لعنقودها مقابل أقرب آخر.",
          en: "Point closeness to own vs nearest cluster.",
        },
      },
      {
        term: "DBSCAN",
        definition: {
          ar: "تجميع كثافة يعزل الضجيج بوسم -1.",
          en: "Density clustering isolating noise as -1.",
        },
      },
      {
        term: "Segmentation",
        definition: {
          ar: "تقسيم شرائح قابلة للفعل التسويقي المختلف.",
          en: "Segments enabling different marketing actions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: K-Means customer segments\nimport numpy as np\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(5)\nrows = []\nfor ten, spend, comp in [(36, 140, 0.2), (4, 35, 0.8), (18, 70, 2.5)]:\n    rows.append(np.column_stack([rng.normal(ten, 5, 200).clip(1),\n                                 rng.normal(spend, 20, 200).clip(5),\n                                 rng.poisson(comp, 200)]))\nX = np.vstack(rows)\nscaler = StandardScaler().fit(X)\nkm = KMeans(3, n_init=10, random_state=42).fit(scaler.transform(X))\nprint('centers:\\n', np.round(scaler.inverse_transform(km.cluster_centers_), 1))\nprint('silhouette', round(silhouette_score(scaler.transform(X), km.labels_), 3))",
    quiz: [
      {
        questionAr: "لماذا التطبيع شرط في K-Means؟",
        questionEn: "Why is scaling mandatory in K-Means?",
        optionsAr: [
          "سرعة",
          "ألوان أفضل",
          "لا شرط",
          "المسافة للمراكز تبتلعها الميزة الأكبر وحدة",
        ],
        optionsEn: [
          "Speed",
          "Better colors",
          "No requirement",
          "Distance to centers is swallowed by largest-unit feature",
        ],
        answer: 3,
        explanationAr: "بلا توحيد وحدات تصبح الشرائح شرائح الميزة الأكبر فقط.",
        explanationEn:
          "Without unified units segments become the largest feature alone.",
      },
      {
        questionAr: "وسم -1 في DBSCAN يعني؟",
        questionEn: "Label -1 in DBSCAN means?",
        optionsAr: [
          "نقطة ضجيج معزولة لا تنتمي لعنقود كثيف",
          "عنقود أول",
          "خطأ",
          "أهم عميل",
        ],
        optionsEn: [
          "Isolated noise point in no dense cluster",
          "First cluster",
          "Error",
          "Top customer",
        ],
        answer: 0,
        explanationAr: "DBSCAN يعزل الشاذات صراحة بدل إجبارها على عنقود.",
        explanationEn:
          "DBSCAN explicitly isolates outliers instead of forcing them into a cluster.",
      },
      {
        questionAr: "سيلويت قريب من الصفر لعنقود ما يعني؟",
        questionEn: "Silhouette near zero for a cluster means?",
        optionsAr: [
          "انفصال ممتاز",
          "نقاط على حدود عنقود آخر تقريبًا",
          "عنقود فارغ",
          "k مثالي",
        ],
        optionsEn: [
          "Excellent separation",
          "Points near another cluster's boundary",
          "Empty cluster",
          "Optimal k",
        ],
        answer: 1,
        explanationAr: "صفر يعني تساوي القرب للعنقودين تقريبًا: حدود ضبابية.",
        explanationEn:
          "Zero means roughly equal closeness to both clusters: fuzzy boundaries.",
      },
      {
        questionAr: "شرائح مستقرة رياضيًا لكن نفس العرض التسويقي للكل. الحكم؟",
        questionEn:
          "Mathematically stable segments but same marketing offer for all. Verdict?",
        optionsAr: [
          "نجاح كامل",
          "زد k",
          "تقسيم زخرفي؛ اربط كل شريحة بفعل مختلف أو ادمج",
          "احذف البيانات",
        ],
        optionsEn: [
          "Complete success",
          "Raise k",
          "Decorative segmentation; tie each to different action or merge",
          "Delete data",
        ],
        answer: 2,
        explanationAr: "قيمة الشرائح في قرارات مختلفة لا في مراكز جميلة.",
        explanationEn:
          "Segment value lies in different decisions, not pretty centers.",
      },
    ],
  },
  {
    slug: "dimensionality-reduction-pca",
    titleAr:
      "خفض الأبعاد (Dimensionality Reduction) وتحليل المكونات الرئيسية (PCA)",
    titleEn: "Dimensionality reduction and principal component analysis",
    summaryAr:
      "ميزات كثيرة مترابطة تخفي بنية أبسط: PCA يضغطها لمكونات رئيسية مرتبة بالتباين المفسر، للتصور والسرعة ومقاومة الضجيج. نتعلم التباين المفسر واختيار المكونات وإعادة البناء، وحدود التفسير، ومتى يكون الخفض خسارة إشارة.",
    summaryEn:
      "Many correlated features hide simpler structure: PCA compresses them into principal components ordered by explained variance, for visualization, speed, and noise resistance. We learn explained variance, component selection, reconstruction, interpretation limits, and when reduction loses signal.",
    duration: "60 دقيقة",
    source: "https://scikit-learn.org/stable/modules/decomposition.html#pca",
    prerequisitesAr: [
      "تجميع وشرائح وتطبيع ومسافات.",
      "تباين وارتباط بحدس عام.",
    ],
    prerequisitesEn: [
      "Clustering, segments, scaling, distances.",
      "Intuition for variance and correlation.",
    ],
    objectivesAr: [
      "شرح PCA: مكونات متعامدة مرتبة بالتباين المفسر.",
      "اختيار عدد مكونات بمنحنى تباين متراكم وهدف الاستخدام.",
      "استخدام PCA للتصور ثنائي الأبعاد دون خداع تفسيري.",
      "قياس خطأ إعادة البناء وأثر الخفض في نموذج لاحق.",
      "التمييز بين PCA واختيار ميزات وt-SNE للتصور فقط.",
    ],
    objectivesEn: [
      "Explain PCA: orthogonal components ordered by explained variance.",
      "Choose component count by cumulative variance curve and use goal.",
      "Use PCA for 2D visualization without interpretive deception.",
      "Measure reconstruction error and reduction effect on downstream model.",
      "Distinguish PCA, feature selection, and t-SNE for visualization only.",
    ],
    explanationAr: [
      "تحليل المكونات الرئيسية (PCA) يدور فضاء الميزات لمحاور جديدة متعامدة: المكون الأول اتجاه أكبر تباين في البيانات، والثاني أكبر تباين متبقٍّ متعامد معه، وهكذا. كل مكون تركيبة خطية من الميزات الأصلية بأوزان (Loadings) تخبر مساهمة كل ميزة. الاحتفاظ بأول مكونات قليلة يضغط البيانات مع خسارة أقل تباين ممكن خطيًا.",
      "نسبة التباين المفسر (Explained Variance Ratio) لكل مكون وتراكمها يرشدان اختيار العدد: مكونان للتصور، أو عدد يبلغ 90-95% تباينًا للضغط قبل نموذج، بحسب الهدف لا قاعدة مقدسة. التطبيع قبل PCA شرط لأن التباين يتأثر بالوحدات: ميزة بالمئات تهيمن على المكون الأول بلا معنى.",
      "استخدامات: تصور شرائح وعملاء في بعدين، تسريع نماذج مسافية، تخفيف ارتباط ميزات، وتنقية ضجيج بإسقاط مكونات أخيرة صغيرة. لكن المكونات تركيبات مجردة تفسيرها أصعب من ميزات أصلية، وخفضًا عدوانيًا قد يرمي إشارة نادرة حاسمة — تباين صغير لا يعني أهمية صغيرة للهدف، فـPCA غير موجَّه لا يرى الهدف أصلًا.",
      "بدائل ومكملات: اختيار ميزات (Feature Selection) يبقي أعمدة أصلية مفسَّرة، وt-SNE وUMAP يرسمان بنية محلية للتصور فقط بلا معنى للمسافات العالمية ولا تحويل موثوق لنقاط جديدة غالبًا. وكل خفض داخل خط أنابيب يُدرَّب على التدريب فقط كأي تجهيز.",
    ],
    explanationEn: [
      "Principal Component Analysis rotates feature space to new orthogonal axes: the first component is the direction of maximum data variance, the second the maximum remaining variance orthogonal to it, and so on. Each component is a linear combination of original features with loadings showing each feature's contribution. Keeping the first few components compresses data with minimal linear variance loss.",
      "Explained variance ratio per component and its cumulative sum guide count choice: two components for visualization, or enough for 90-95% variance for compression before a model, by goal not sacred rule. Scaling before PCA is mandatory because variance depends on units: a feature in hundreds would dominate the first component meaninglessly.",
      "Uses: visualizing segments and customers in 2D, speeding distance models, easing feature correlation, denoising by dropping tiny last components. But components are abstract combinations harder to interpret than original features, and aggressive reduction may discard rare decisive signal—small variance does not mean small target importance, since PCA is unsupervised and never sees the target.",
      "Alternatives and complements: feature selection keeps interpretable original columns; t-SNE and UMAP draw local structure for visualization only, with meaningless global distances and usually no reliable new-point transform. All reduction lives inside a pipeline fitted on training only, like any preprocessing.",
    ],
    sections: [
      {
        title: {
          ar: "PCA على شرائح العملاء",
          en: "PCA on customer segments",
        },
        paragraphs: {
          ar: [
            "نضغط ميزات الشرائح الثلاث لمكونين ونقيس التباين المفسر، ونفحص أوزان المكون الأول لمعرفة ما يمثله: غالبًا محور حجم/قيمة العميل.",
            "مكونان يفسران أغلب التباين يعني رسمًا ثنائيًا أمينًا نسبيًا للشرائح.",
          ],
          en: [
            "We compress the three segment features to two components, measure explained variance, and inspect first-component loadings for what it represents: usually a customer size/value axis.",
            "Two components explaining most variance means a relatively faithful 2D segment plot.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(5)\nrows = []\nfor ten, spend, comp in [(36, 140, 0.2), (4, 35, 0.8), (18, 70, 2.5)]:\n    rows.append(np.column_stack([rng.normal(ten, 5, 200).clip(1),\n                                 rng.normal(spend, 20, 200).clip(5),\n                                 rng.poisson(comp, 200)]))\nX = np.vstack(rows)\nXs = StandardScaler().fit_transform(X)\npca = PCA(2).fit(Xs)\nprint('explained variance ratio:', np.round(pca.explained_variance_ratio_, 3),\n      'cumulative:', round(pca.explained_variance_ratio_.sum(), 3))\nprint('PC1 loadings [tenure, spend, complaints]:', np.round(pca.components_[0], 2))\nprint('PC2 loadings:', np.round(pca.components_[1], 2))",
          explanation: {
            ar: "مكونان يلخصان الشرائح وأوزان تفسّر محوريهما.",
            en: "Two components summarize segments; loadings interpret their axes.",
          },
          expectedOutput:
            "explained variance ratio: [0.652 0.303] cumulative: 0.955\nPC1 loadings [tenure, spend, complaints]: [0.67 0.68 -0.3 ]",
        },
        table: {
          title: {
            ar: "قرار: خفض أبعاد لماذا؟",
            en: "Decision: reduce dimensions why?",
          },
          headers: {
            ar: ["الهدف", "الأداة", "تحذير"],
            en: ["Goal", "Tool", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "رؤية شرائح في رسم",
                "PCA بمكونين",
                "مسافات الرسم تقريبية لا حقيقة كاملة",
              ],
              cellsEn: [
                "See segments in a plot",
                "PCA with 2 components",
                "Plot distances approximate, not full truth",
              ],
            },
            {
              cellsAr: [
                "تسريع نموذج مسافي",
                "PCA بتباين 90-95%",
                "قارن أداء النموذج قبل وبعد بتحقق",
              ],
              cellsEn: [
                "Speed a distance model",
                "PCA at 90-95% variance",
                "Compare model performance before/after by CV",
              ],
            },
            {
              cellsAr: [
                "تفسير لفرق عمل",
                "اختيار ميزات أصلية",
                "مكونات مجردة صعبة الشرح",
              ],
              cellsEn: [
                "Business interpretation",
                "Original feature selection",
                "Abstract components hard to explain",
              ],
            },
            {
              cellsAr: [
                "بنية محلية معقدة بصريًا",
                "t-SNE/UMAP تصور فقط",
                "لا مسافات عالمية ولا تنبؤ نقاط جديدة",
              ],
              cellsEn: [
                "Complex local structure visually",
                "t-SNE/UMAP visualization only",
                "No global distances, no new-point prediction",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ الأوزان قبل تسمية المكون",
            en: "Tip: read loadings before naming a component",
          },
          body: {
            ar: "مكون بأوزان عمر ومشتريات موجبة وشكاوى سالبة محور «قيمة ورضا»؛ التسمية من الأوزان لا من الخيال.",
            en: "A component with positive tenure/spend and negative complaints loadings is a 'value and satisfaction' axis; name from loadings, not imagination.",
          },
        },
      },
      {
        title: {
          ar: "اختيار مكونات وإعادة بناء",
          en: "Choosing components and reconstruction",
        },
        paragraphs: {
          ar: [
            "بيانات أوسع بعشر ميزات مترابطة: منحنى تباين متراكم يحدد عدد مكونات لبلوغ 90%، وخطأ إعادة البناء يقيس ما فقدناه بالضغط.",
            "قارن دائمًا أداء نموذج لاحق قبل الخفض وبعده بتحقق متقاطع؛ تباين محفوظ لا يضمن إشارة هدف محفوظة.",
          ],
          en: [
            "Wider data with ten correlated features: cumulative variance curve finds components for 90%; reconstruction error measures compression loss.",
            "Always compare downstream model performance before/after reduction by CV; preserved variance does not guarantee preserved target signal.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(5)\nlatent = rng.normal(0, 1, (800, 3))\nloadings = rng.normal(0, 1, (3, 10))\nX_wide = latent @ loadings + rng.normal(0, 0.4, (800, 10))\nXs_wide = StandardScaler().fit_transform(X_wide)\npca_full = PCA().fit(Xs_wide)\ncum = np.cumsum(pca_full.explained_variance_ratio_)\nprint('cumulative variance:', np.round(cum, 2))\nk90 = int(np.argmax(cum >= 0.90) + 1)\nprint('components for 90%:', k90)\npca_k = PCA(k90).fit(Xs_wide)\nrecon = pca_k.inverse_transform(pca_k.transform(Xs_wide))\nprint('reconstruction MSE:', round(float(np.mean((Xs_wide - recon) ** 2)), 3))",
          explanation: {
            ar: "بنية كامنة ثلاثية تُستعاد بمكونات قليلة وخطأ إعادة بناء صغير.",
            en: "Three-dimensional latent structure recovered with few components, small reconstruction error.",
          },
          expectedOutput:
            "cumulative variance: [0.55 0.8  0.92 0.95 ...]\ncomponents for 90%: 3\nreconstruction MSE: 0.079",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: PCA لا يرى الهدف",
            en: "Note: PCA never sees the target",
          },
          body: {
            ar: "مكون صغير التباين قد يحمل إشارة الهدف الحاسمة. خفض قبل نموذج موجَّه يُتحقق منه بأداء النموذج لا بالتباين وحده.",
            en: "A small-variance component may carry decisive target signal. Reduction before a supervised model is validated by model performance, not variance alone.",
          },
        },
      },
      {
        title: {
          ar: "PCA قبل نموذج: مكسب أم خسارة؟",
          en: "PCA before a model: gain or loss?",
        },
        paragraphs: {
          ar: [
            "نقارن kNN على ميزات واسعة ضجيجية مقابل PCA مضغوطة بتحقق متقاطع داخل خطوط أنابيب: الخفض قد ينقّي ضجيجًا ويسرّع، أو يرمي إشارة.",
            "الحكم تجريبي بتحقق صادق، لا افتراض أن الضغط مفيد دائمًا.",
          ],
          en: [
            "We compare kNN on wide noisy features vs PCA-compressed by CV inside pipelines: reduction may denoise and speed, or discard signal.",
            "Judgment is empirical with honest CV, not assuming compression always helps.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import Pipeline\ny = (latent[:, 0] + latent[:, 1] > 0).astype(int)\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nplain = Pipeline([('sc', StandardScaler()), ('knn', KNeighborsClassifier(15))])\nwith_pca = Pipeline([('sc', StandardScaler()), ('pca', PCA(4)),\n                     ('knn', KNeighborsClassifier(15))])\nfor name, m in [('kNN wide', plain), ('kNN + PCA4', with_pca)]:\n    s = cross_val_score(m, X_wide, y, cv=cv, scoring='roc_auc')\n    print(name, round(s.mean(), 3), '±', round(s.std(), 3))",
          explanation: {
            ar: "تعادل تقريبًا هنا لأن الإشارة قوية أصلًا؛ الضغط لم يضر ويسرّع.",
            en: "Near tie here since signal is already strong; compression did not hurt and speeds up.",
          },
          expectedOutput: "kNN wide 0.986 ± 0.006\nkNN + PCA4 0.987 ± 0.005",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: PCA خارج خط الأنابيب",
            en: "Warning: PCA outside the pipeline",
          },
          body: {
            ar: "حساب مكونات على كل البيانات قبل التقسيم يسرّب بنية الاختبار للتدريب. PCA تجهيز كغيره: داخل الطيّات فقط.",
            en: "Computing components on all data before splitting leaks test structure into training. PCA is preprocessing like any other: inside folds only.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: PCA بلا تطبيع",
          en: "Mistake: PCA without scaling",
        },
        body: {
          ar: "ميزة كبيرة الوحدة تهيمن على التباين والمكون الأول بلا معنى. طبّع أولًا دائمًا.",
          en: "Large-unit features dominate variance and the first component meaninglessly. Always scale first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير مسافات t-SNE عالميًا",
          en: "Mistake: interpreting t-SNE distances globally",
        },
        body: {
          ar: "t-SNE يحفظ جوارًا محليًا ويشوه البعيد. عناقيد بعيدة في الرسم ليست بالضرورة بعيدة حقيقة.",
          en: "t-SNE preserves local neighborhoods, distorts far structure. Distant plot clusters are not necessarily truly distant.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خفض عدواني يرمي إشارة نادرة",
          en: "Mistake: aggressive reduction discarding rare signal",
        },
        body: {
          ar: "تباين صغير قد يعني حدثًا نادرًا حاسمًا. تحقق بأداء نموذج لاحق لا تباين فقط.",
          en: "Small variance may mean a rare decisive event. Validate by downstream performance, not variance alone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منحنى تباين واختيار",
          en: "Exercise: variance curve and choice",
        },
        prompt: {
          ar: "اطبع التباين المتراكم لكل مكون في البيانات الواسعة وحدد عددًا لهدف تصور وعددًا لضغط قبل نموذج، مبررًا الفرق.",
          en: "Print cumulative variance per component in wide data; choose a count for visualization and one for pre-model compression, justifying the difference.",
        },
        requirements: {
          ar: [
            "هدفان مختلفان بعددان مبررين.",
            "ذكر أن التصور يضحي بتباين لقابلية رؤية.",
          ],
          en: [
            "Two goals with justified counts.",
            "Note visualization sacrifices variance for visibility.",
          ],
        },
        solution: {
          language: "python",
          code: "for i, c in enumerate(cum, 1):\n    print(i, round(float(c), 3))\n# visualization: 2 components (human eyes)\n# compression: k90 components (90% variance) then CV-check model",
          explanation: {
            ar: "عدد المكونات قرار هدف لا رقم سحري واحد.",
            en: "Component count is a goal decision, not one magic number.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: PCA مقابل اختيار ميزات",
          en: "Exercise: PCA vs feature selection",
        },
        prompt: {
          ar: "قارن kNN بعد PCA4 مقابل اختيار أفضل 4 ميزات أصلية بأهمية تبديل أو ارتباط، بتحقق متقاطع. ناقش أداءً وتفسيرًا.",
          en: "Compare kNN after PCA4 vs selecting best 4 original features by permutation importance or correlation, by CV. Discuss performance and interpretability.",
        },
        requirements: {
          ar: ["طيّات واحدة للمقارنة.", "تعليق تفسيري لفرق العمل."],
          en: [
            "Identical folds for comparison.",
            "Interpretability comment for business team.",
          ],
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\n# SelectKBest inside pipeline to avoid leakage:\nfrom sklearn.feature_selection import SelectKBest, f_classif\nsel = Pipeline([('sc', StandardScaler()),\n                ('sel', SelectKBest(f_classif, k=4)),\n                ('knn', KNeighborsClassifier(15))])\ns = cross_val_score(sel, X_wide, y, cv=cv, scoring='roc_auc')\nprint('kNN + SelectKBest4', round(s.mean(), 3))\n# Original features explain; PCA components compress better.",
          explanation: {
            ar: "اختيار الميزات يبقي أسماء مفهومة؛ PCA يضغط ارتباطًا أقوى.",
            en: "Feature selection keeps understandable names; PCA compresses correlation stronger.",
          },
        },
      },
    ],
    takeawaysAr: [
      "PCA محاور متعامدة مرتبة بالتباين المفسر وأوزان مفسَّرة.",
      "تطبيع قبل PCA شرط، وعدد المكونات بحسب الهدف.",
      "تصور وضغط وتنقية ضجيج، بثمن تفسيرية مجردة.",
      "PCA لا يرى الهدف؛ تحقق بأداء نموذج لاحق.",
      "t-SNE تصور محلي فقط، وكل خفض داخل خط أنابيب.",
    ],
    takeawaysEn: [
      "PCA orthogonal axes ordered by explained variance, interpretable loadings.",
      "Scaling before PCA mandatory; component count by goal.",
      "Visualization, compression, denoising, at abstract interpretability cost.",
      "PCA never sees the target; validate by downstream performance.",
      "t-SNE local visualization only; all reduction inside a pipeline.",
    ],
    glossary: [
      {
        term: "PCA",
        definition: {
          ar: "تحليل مكونات رئيسية: محاور أكبر تباين متعامدة.",
          en: "Principal components: orthogonal max-variance axes.",
        },
      },
      {
        term: "Explained variance",
        definition: {
          ar: "تباين مفسر: نسبة تباين البيانات في مكون.",
          en: "Share of data variance in a component.",
        },
      },
      {
        term: "Loadings",
        definition: {
          ar: "أوزان مكون: مساهمة كل ميزة أصلية فيه.",
          en: "Each original feature's contribution to a component.",
        },
      },
      {
        term: "Reconstruction error",
        definition: {
          ar: "خطأ إعادة بناء: ما فقد بالضغط عند الاسترجاع.",
          en: "What compression lost upon reconstruction.",
        },
      },
      {
        term: "t-SNE",
        definition: {
          ar: "خفض تصوري يحفظ جوارًا محليًا ويشوه البعيد.",
          en: "Visualization reduction preserving local neighborhoods, distorting far.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: PCA explained variance\nimport numpy as np\nfrom sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(5)\nrows = []\nfor ten, spend, comp in [(36, 140, 0.2), (4, 35, 0.8), (18, 70, 2.5)]:\n    rows.append(np.column_stack([rng.normal(ten, 5, 200).clip(1),\n                                 rng.normal(spend, 20, 200).clip(5),\n                                 rng.poisson(comp, 200)]))\nX = np.vstack(rows)\nXs = StandardScaler().fit_transform(X)\npca = PCA(2).fit(Xs)\nprint('explained:', np.round(pca.explained_variance_ratio_, 3),\n      'cumulative:', round(pca.explained_variance_ratio_.sum(), 3))\nprint('PC1 loadings:', np.round(pca.components_[0], 2))",
    quiz: [
      {
        questionAr: "لماذا التطبيع قبل PCA؟",
        questionEn: "Why scale before PCA?",
        optionsAr: [
          "التباين يتأثر بالوحدات فتهيمن كبيرة الوحدة على المكونات",
          "سرعة",
          "ألوان",
          "لا لزوم",
        ],
        optionsEn: [
          "Variance depends on units; large-unit features dominate components",
          "Speed",
          "Colors",
          "Unnecessary",
        ],
        answer: 0,
        explanationAr: "PCA يطارد أكبر تباين؛ بلا توحيد وحدات يطارد أكبر وحدة.",
        explanationEn:
          "PCA chases maximum variance; without unified units it chases the largest unit.",
      },
      {
        questionAr: "مكونان يفسران 92% تباينًا. الاستنتاج الصحيح؟",
        questionEn: "Two components explain 92% variance. Correct conclusion?",
        optionsAr: [
          "فقدنا 8% إشارة هدف حتمًا",
          "رسم ثنائي أمين نسبيًا؛ إشارة الهدف تُفحص بنموذج لاحق",
          "النموذج كامل",
          "لا فقد أبدًا",
        ],
        optionsEn: [
          "Lost 8% target signal certainly",
          "Relatively faithful 2D plot; target signal checked downstream",
          "Model complete",
          "No loss ever",
        ],
        answer: 1,
        explanationAr:
          "تباين محفوظ لا يساوي إشارة هدف محفوظة لأن PCA لا يرى الهدف.",
        explanationEn:
          "Preserved variance is not preserved target signal; PCA never sees the target.",
      },
      {
        questionAr: "عنقودان بعيدان في رسم t-SNE. ماذا تستنتج؟",
        questionEn: "Two clusters far apart in a t-SNE plot. Conclusion?",
        optionsAr: [
          "بعيدان حقيقة بمقدار الرسم",
          "أحدهما ضجيج",
          "لا استنتاج مسافة عالمية؛ t-SNE يحفظ جوارًا محليًا فقط",
          "k خاطئ",
        ],
        optionsEn: [
          "Truly distant by plot amount",
          "One is noise",
          "No global distance conclusion; t-SNE preserves local neighborhoods only",
          "k is wrong",
        ],
        answer: 2,
        explanationAr: "مسافات t-SNE البعيدة مشوهة بتصميم الخوارزمية.",
        explanationEn: "t-SNE far distances are distorted by algorithm design.",
      },
      {
        questionAr: "خفض أبعاد قبل نموذج موجَّه يُتحقق منه كيف؟",
        questionEn: "Reduction before a supervised model is validated how?",
        optionsAr: [
          "تباين مفسر فقط",
          "رسم جميل",
          "عدد مكونات قليل",
          "أداء نموذج لاحق بتحقق متقاطع داخل خط أنابيب",
        ],
        optionsEn: [
          "Explained variance only",
          "Pretty plot",
          "Few components",
          "Downstream performance by CV inside a pipeline",
        ],
        answer: 3,
        explanationAr: "الحكم أداء المهمة الحقيقية بلا تسرب تجهيز.",
        explanationEn:
          "Judge by real task performance without preprocessing leakage.",
      },
    ],
  },
  {
    slug: "gradient-boosting-xgboost",
    titleAr: "التعزيز المتدرج (Gradient Boosting) وXGBoost وLightGBM",
    titleEn: "Gradient boosting, XGBoost, and LightGBM",
    summaryAr:
      "أقوى عائلات البيانات الجدولية غالبًا: أشجار صغيرة متسلسلة كلٌّ تصحح أخطاء سابقاتها بمعدل تعلم حذر. نفهم التعزيز مقابل الغابة، ونضبط معدل التعلم والعمق والإيقاف المبكر، ونقارن HistGradientBoosting وXGBoost وLightGBM بصدق تحققي.",
    summaryEn:
      "Often the strongest tabular family: small sequential trees each correcting predecessors' errors at a cautious learning rate. We understand boosting vs forests, tune learning rate, depth, and early stopping, and compare HistGradientBoosting, XGBoost, and LightGBM with honest validation.",
    duration: "70 دقيقة",
    source:
      "https://scikit-learn.org/stable/modules/ensemble.html#gradient-boosting",
    prerequisitesAr: [
      "أشجار وغابات وأهمية ميزات.",
      "فرط تخصيص وتنظيم وضبط معاملات.",
    ],
    prerequisitesEn: [
      "Trees, forests, feature importance.",
      "Overfitting, regularization, tuning.",
    ],
    objectivesAr: [
      "شرح التعزيز: أشجار متسلسلة تتعلم البواقي بمعدل تعلم.",
      "التمييز بين تجميع الغابة المتوازي وتعزيز متسلسل مصحح.",
      "ضبط معدل تعلم وعمق وعدد أشجار بإيقاف مبكر على تحقق.",
      "مقارنة HistGradientBoosting وXGBoost وLightGBM بوعي فروق عملية.",
      "تفسير تعزيز بأهمية تبديل وحذر معايرة واحتمالات.",
    ],
    objectivesEn: [
      "Explain boosting: sequential trees learning residuals at a learning rate.",
      "Distinguish parallel forest aggregation from sequential corrective boosting.",
      "Tune learning rate, depth, tree count with validation early stopping.",
      "Compare HistGradientBoosting, XGBoost, LightGBM aware of practical differences.",
      "Interpret boosting with permutation importance and calibration caution.",
    ],
    explanationAr: [
      "التعزيز المتدرج (Gradient Boosting) يبني أشجارًا صغيرة متسلسلة: شجرة أولى تتنبأ، ثم شجرة تالية تتعلم بواقي أخطائها، وتالية تصحح المتبقي، وكل تصحيح يُضرب بمعدل تعلم (Learning Rate) صغير كـ0.05 فيتقدم النموذج بخطوات حذرة كثيرة. هو نزول تدرج في فضاء الدوال: كل شجرة خطوة ضد تدرج الخسارة.",
      "مقابل الغابة العشوائية: الغابة أشجار عميقة متوازية مستقلة تُجمَّع لتخفيض تباين، والتعزيز أشجار ضحلة متسلسلة مترابطة تُجمَّع لتخفيض تحيز ثم تباين بتنظيم حذر. التعزيز غالبًا أقوى على جداول متوسطة لكنه أشد حساسية للمعاملات الفائقة والضجيج والشاذات، وفرط تخصيصه يأتي من أشجار كثيرة أو معدل تعلم كبير أو عمق زائد.",
      "الضبط الحكيم: معدل تعلم صغير مع أشجار كثيرة وإيقاف مبكر (Early Stopping) على تحقق يوقف حين يتوقف التحسن، وعمق 3-6، وحد أدنى عينات ورقة، وعينات فرعية صفوف وأعمدة لتنوع وتنظيم. مكتبات: HistGradientBoosting في sklearn سريع بمدرجات ومفقودات أصلية، وXGBoost وLightGBM معايير صناعية بسرعة وتنظيم غني — ثبّتها بـpip عند الحاجة وقارن بتحقق لا بسمعة.",
      "تفسير التعزيز بأهمية تبديل على تحقق أصدق من مدمجة، واحتمالاته قد تحتاج معايرة لقرارات مالية. ولا تنسَ خطوط الأساس: تعزيز معقد لا يهزم لوجستيًا أو غابة بفارق يتجاوز ضجيج الطيّات لا يستحق تعقيده التشغيلي.",
    ],
    explanationEn: [
      "Gradient boosting builds small sequential trees: a first tree predicts, the next learns its residual errors, the next corrects what remains, each correction multiplied by a small learning rate like 0.05 so the model advances in many cautious steps. It is gradient descent in function space: each tree a step against the loss gradient.",
      "Versus random forest: forest trees are deep, parallel, independent, aggregated to reduce variance; boosting trees are shallow, sequential, dependent, aggregated to reduce bias then variance with careful regularization. Boosting is often stronger on medium tables but more sensitive to hyperparameters, noise, and outliers; its overfitting comes from too many trees, large learning rate, or excess depth.",
      "Wise tuning: small learning rate with many trees and early stopping on validation halting when improvement stops, depth 3-6, minimum leaf samples, row and column subsampling for diversity and regularization. Libraries: sklearn HistGradientBoosting is fast with histograms and native missing handling; XGBoost and LightGBM are industry standards with speed and rich regularization—install via pip when needed and compare by validation, not reputation.",
      "Interpret boosting with permutation importance on validation, truer than built-in; its probabilities may need calibration for financial decisions. And never forget baselines: complex boosting not beating logistic or forest beyond fold noise does not deserve its operational complexity.",
    ],
    sections: [
      {
        title: {
          ar: "تعزيز بإيقاف مبكر",
          en: "Boosting with early stopping",
        },
        paragraphs: {
          ar: [
            "HistGradientBoosting بمعدل تعلم صغير وإيقاف مبكر على تحقق داخلي، مقارنة بغابة ولوجستي على طيّات واحدة. لاحظ عدد الأشجار الفعلي الذي توقف عنده.",
            "بياناتنا مولّدة لوجستيًا فتقارب النماذج متوقع؛ على جداول واقعية بتفاعلات يتقدم التعزيز غالبًا.",
          ],
          en: [
            "HistGradientBoosting with small learning rate and early stopping on internal validation, compared to forest and logistic on identical folds. Notice the actual tree count it stopped at.",
            "Our data is logistically generated so model closeness is expected; on real interaction-rich tables boosting usually pulls ahead.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 2000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\n# add interaction: complaints hurt more for new customers\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 2.0*complaints*(tenure < 6) + 1.0\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nmodels = {\n 'logistic': make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),\n 'forest': RandomForestClassifier(200, random_state=42, n_jobs=-1),\n 'histGB': HistGradientBoostingClassifier(learning_rate=0.05, max_iter=500,\n                                           early_stopping=True, random_state=42),\n}\nfor name, m in models.items():\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print(name, round(s.mean(), 3), '±', round(s.std(), 3))\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\nhgb = HistGradientBoostingClassifier(learning_rate=0.05, max_iter=500,\n                                     early_stopping=True, random_state=42).fit(X_tr, y_tr)\nprint('trees actually used:', hgb.n_iter_)\nfrom sklearn.metrics import roc_auc_score\nprint('test AUC:', round(roc_auc_score(y_te, hgb.predict_proba(X_te)[:, 1]), 3))",
          explanation: {
            ar: "رغم التفاعل يبقى اللوجستي قويًا هنا؛ التعزيز لا يفوز تلقائيًا ويحتاج ضبطًا وبيانات أغنى.",
            en: "Despite the interaction logistic stays strong here; boosting does not win automatically and needs tuning and richer data.",
          },
          expectedOutput:
            "logistic 0.835 ± 0.035\nforest 0.784 ± 0.026\nhistGB 0.816 ± 0.028\ntrees actually used: 58",
        },
        table: {
          title: {
            ar: "قرار: غابة أم تعزيز؟",
            en: "Decision: forest or boosting?",
          },
          headers: {
            ar: ["الوضع", "الاختيار", "السبب"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بداية سريعة بضبط قليل",
                "غابة عشوائية",
                "متسامحة مع معاملات افتراضية",
              ],
              cellsEn: [
                "Quick start, little tuning",
                "Random forest",
                "Forgiving of default hyperparameters",
              ],
            },
            {
              cellsAr: [
                "أقصى أداء جدولي وضبط متاح",
                "تعزيز متدرج",
                "تصحيح متسلسل يخفض تحيزًا",
              ],
              cellsEn: [
                "Maximum tabular performance, tuning available",
                "Gradient boosting",
                "Sequential correction reduces bias",
              ],
            },
            {
              cellsAr: [
                "ضجيج وشاذات كثيرة",
                "غابة أو تعزيز منظم بحذر",
                "التعزيز يلاحق أخطاء ضجيجية",
              ],
              cellsEn: [
                "Much noise and outliers",
                "Forest or carefully regularized boosting",
                "Boosting chases noisy errors",
              ],
            },
            {
              cellsAr: [
                "مفقودات كثيرة بلا تجهيز",
                "HistGB/XGBoost/LightGBM",
                "معالجة مفقودات أصلية",
              ],
              cellsEn: [
                "Many missing values, no preprocessing",
                "HistGB/XGBoost/LightGBM",
                "Native missing handling",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: معدل صغير وإيقاف مبكر",
            en: "Tip: small learning rate, early stopping",
          },
          body: {
            ar: "learning_rate 0.03-0.1 مع max_iter كبير وإيقاف مبكر وصفة بداية آمنة؛ دع التحقق يختار عدد الأشجار.",
            en: "learning_rate 0.03-0.1 with large max_iter and early stopping is a safe starting recipe; let validation choose tree count.",
          },
        },
      },
      {
        title: {
          ar: "معدل تعلم وعمق",
          en: "Learning rate and depth",
        },
        paragraphs: {
          ar: [
            "نقارن تركيبات معدل تعلم وعمق بتحقق متقاطع: معدل كبير سريع لكن متقلب، وعمق زائد يفرط تخصيص تفاعلات ضجيجية.",
            "اضبط على مقياسك الرئيسي وطيّات ثابتة، وفضّل الأبسط عند تعادل داخل الضجيج.",
          ],
          en: [
            "We compare learning-rate and depth combinations by CV: large rate is fast but unstable; excess depth overfits noisy interactions.",
            "Tune on your primary metric with fixed folds; prefer simpler on within-noise ties.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.ensemble import HistGradientBoostingClassifier\nfor lr in [0.03, 0.1]:\n    for depth in [2, 4]:\n        m = HistGradientBoostingClassifier(learning_rate=lr, max_depth=depth,\n                                           max_iter=500, early_stopping=True,\n                                           random_state=42)\n        s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n        print('lr', lr, 'depth', depth, round(s.mean(), 3), '±', round(s.std(), 3))",
          explanation: {
            ar: "شبكة صغيرة تكشف منطقة آمنة: معدل صغير وعمق متوسط.",
            en: "A small grid reveals the safe zone: small rate, medium depth.",
          },
          expectedOutput:
            "lr 0.03 depth 2 0.83 ± 0.033\nlr 0.03 depth 4 0.826 ± 0.031\nlr 0.1 depth 2 0.829 ± 0.032\nlr 0.1 depth 4 0.824 ± 0.03",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: XGBoost وLightGBM",
            en: "Note: XGBoost and LightGBM",
          },
          body: {
            ar: "ثبّتهما بـpip install xgboost lightgbm عند الحاجة؛ واجهتاهما sklearn متوافقة فتدخلان خطوط الأنابيب والبحث نفسهما. قارن بتحقق لا بسمعة.",
            en: "Install via pip install xgboost lightgbm when needed; sklearn-compatible APIs slot into the same pipelines and search. Compare by validation, not reputation.",
          },
        },
      },
      {
        title: {
          ar: "أهمية تبديل ومعايرة",
          en: "Permutation importance and calibration",
        },
        paragraphs: {
          ar: [
            "أهمية تبديل التعزيز على الاختبار ترتب الميزات بصدق، وشرائح معايرة تفحص صدق احتمالاته قبل قرارات عروض مالية.",
            "تفاعل الشكاوى مع حداثة العميل يجب أن يظهر أهمية عالية للشكاوى والعمر معًا.",
          ],
          en: [
            "Boosting permutation importance on test ranks features honestly; calibration buckets check probability honesty before financial offer decisions.",
            "The complaints-by-newness interaction should show high importance for complaints and tenure together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.inspection import permutation_importance\nperm = permutation_importance(hgb, X_te, y_te, n_repeats=10,\n                              random_state=42, scoring='roc_auc')\nprint('permutation importance [tenure, spend, complaints]:',\n      np.round(perm.importances_mean, 3))\nproba = hgb.predict_proba(X_te)[:, 1]\nbuckets = np.quantile(proba, [0, .25, .5, .75, 1.0])\nfor i in range(4):\n    mask = (proba >= buckets[i]) & (proba <= buckets[i+1] if i == 3 else proba < buckets[i+1])\n    print(f'bucket {i+1}: predicted {proba[mask].mean():.2f} actual {y_te[mask].mean():.2f}')",
          explanation: {
            ar: "أهمية صادقة ومعايرة معقولة لقرارات عروض.",
            en: "Honest importance and reasonable calibration for offer decisions.",
          },
          expectedOutput:
            "permutation importance [tenure, spend, complaints]: [0.192 0.03 0.058]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعزيز يلاحق الضجيج",
            en: "Warning: boosting chases noise",
          },
          body: {
            ar: "وسوم خاطئة وشاذات تجذب أشجار تصحيح متتالية فتفرط تخصيصها. نظّف الوسوم ونظّم وأوقف مبكرًا.",
            en: "Wrong labels and outliers attract successive correction trees that overfit them. Clean labels, regularize, stop early.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معدل تعلم كبير بلا إيقاف مبكر",
          en: "Mistake: large learning rate without early stopping",
        },
        body: {
          ar: "خطوات ضخمة تتجاوز الأمثل وتفرط تخصيص بسرعة. صغّر المعدل ودع التحقق يوقف.",
          en: "Huge steps overshoot the optimum and overfit fast. Shrink the rate; let validation stop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعزيز بلا خط أساس مقارن",
          en: "Mistake: boosting without baseline comparison",
        },
        body: {
          ar: "تعقيد لا يهزم لوجستيًا وغابة بفارق ضجيج لا يستحق تشغيله. قارن بطيّات واحدة.",
          en: "Complexity not beating logistic and forest beyond noise does not deserve operation. Compare on identical folds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أهمية مدمجة حكمًا سببيًا",
          en: "Mistake: built-in importance as causal verdict",
        },
        body: {
          ar: "متحيزة وتنبؤية فقط. أكّد بتبديل على تحقق، والسببية بدليل آخر.",
          en: "Biased and predictive only. Confirm by validation permutation; causation needs other evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منحنى إيقاف مبكر",
          en: "Exercise: early stopping curve",
        },
        prompt: {
          ar: "درّب تعزيزًا بلا إيقاف مبكر بعدد أشجار متزايد (50، 100، 200، 500، 1000) وقارن AUC تحقق متقاطع. أين يبدأ فرط التخصيص؟",
          en: "Train boosting without early stopping at growing tree counts (50, 100, 200, 500, 1000); compare CV AUC. Where does overfitting begin?",
        },
        requirements: {
          ar: ["معدل تعلم ثابت معلن.", "تعليق عن ذروة ثم تدهور."],
          en: [
            "Declared fixed learning rate.",
            "Comment on peak then degradation.",
          ],
        },
        solution: {
          language: "python",
          code: "for trees in [50, 100, 200, 500, 1000]:\n    m = HistGradientBoostingClassifier(learning_rate=0.05, max_iter=trees,\n                                       early_stopping=False, random_state=42)\n    s = cross_val_score(m, X, y, cv=cv, scoring='roc_auc')\n    print(trees, round(s.mean(), 3))",
          explanation: {
            ar: "أشجار بعد الذروة تحفظ ضجيجًا فيتدهور التحقق رغم تحسن التدريب.",
            en: "Trees past the peak memorize noise; validation degrades despite training gains.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مقارنة مكتبات عادلة",
          en: "Exercise: fair library comparison",
        },
        prompt: {
          ar: "إن توفر XGBoost أو LightGBM قارنه بـHistGB بنفس الطيّات والمقياس وميزانية ضبط مشابهة، ووثّق زمنًا ودرجة وانحرافًا. إن لم يتوفر اكتب خطة المقارنة وأمر التثبيت.",
          en: "If XGBoost or LightGBM is available, compare to HistGB on same folds, metric, similar tuning budget; document time, score, spread. If unavailable, write the comparison plan and install command.",
        },
        requirements: {
          ar: [
            "لا مقارنة بسمعة أو إعدادات غير متكافئة.",
            "توثيق إصدارات وبذور.",
          ],
          en: [
            "No reputation or unequal-settings comparison.",
            "Document versions and seeds.",
          ],
        },
        solution: {
          language: "python",
          code: "try:\n    from xgboost import XGBClassifier\n    m = XGBClassifier(n_estimators=500, learning_rate=0.05, max_depth=4,\n                      early_stopping_rounds=30, eval_metric='auc')\n    print('xgboost available: run same-CV comparison')\nexcept ImportError:\n    print('install: pip install xgboost lightgbm')\n    print('plan: same folds, metric, tuning budget, log time/score/std')",
          explanation: {
            ar: "مقارنة عادلة بميزانية ضبط متكافئة، لا سباق سمعة مكتبات.",
            en: "Fair comparison with equal tuning budget, not a library reputation race.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعزيز أشجار ضحلة متسلسلة تصحح بواقي بمعدل تعلم حذر.",
      "غابة متوازية تخفض تباينًا وتعزيز متسلسل يخفض تحيزًا بتنظيم.",
      "معدل صغير وإيقاف مبكر وعمق متوسط وصفة بداية آمنة.",
      "HistGB وXGBoost وLightGBM تقارن بتحقق لا بسمعة.",
      "أهمية تبديل ومعايرة وخطوط أساس قبل اعتماد تعقيد.",
    ],
    takeawaysEn: [
      "Boosting: shallow sequential trees correcting residuals at a cautious rate.",
      "Forest parallel reduces variance; boosting sequential reduces bias with regularization.",
      "Small rate, early stopping, medium depth: safe starting recipe.",
      "HistGB, XGBoost, LightGBM compared by validation, not reputation.",
      "Permutation importance, calibration, baselines before adopting complexity.",
    ],
    glossary: [
      {
        term: "Gradient boosting",
        definition: {
          ar: "تعزيز متدرج: أشجار متسلسلة تصحح أخطاء سابقة.",
          en: "Sequential trees correcting prior errors.",
        },
      },
      {
        term: "Learning rate",
        definition: {
          ar: "معدل تعلم: حجم خطوة كل تصحيح شجرة.",
          en: "Step size of each tree correction.",
        },
      },
      {
        term: "Early stopping",
        definition: {
          ar: "إيقاف مبكر: وقف عند توقف تحسن التحقق.",
          en: "Halting when validation stops improving.",
        },
      },
      {
        term: "Residual",
        definition: {
          ar: "باقٍ: خطأ متبقٍّ تتعلمه الشجرة التالية.",
          en: "Remaining error the next tree learns.",
        },
      },
      {
        term: "XGBoost / LightGBM",
        definition: {
          ar: "مكتبتا تعزيز صناعيتان سريعتان بتنظيم غني.",
          en: "Fast industrial boosting libraries with rich regularization.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: gradient boosting with early stopping\nimport numpy as np\nfrom sklearn.ensemble import HistGradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(42); n = 2000\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 2.0*complaints*(tenure < 6) + 1.0\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\nmodel = HistGradientBoostingClassifier(learning_rate=0.05, max_iter=500,\n                                       early_stopping=True, random_state=42)\nmodel.fit(X_tr, y_tr)\nprint('trees used:', model.n_iter_,\n      'test AUC:', round(roc_auc_score(y_te, model.predict_proba(X_te)[:, 1]), 3))",
    quiz: [
      {
        questionAr: "كيف يختلف التعزيز عن الغابة جوهريًا؟",
        questionEn: "How does boosting differ fundamentally from a forest?",
        optionsAr: [
          "ألوان أشجار",
          "متسلسل مصحح للبواقي مقابل متوازٍ مستقل مجمَّع",
          "بيانات أكثر",
          "لا فرق",
        ],
        optionsEn: [
          "Tree colors",
          "Sequential residual-correcting vs parallel independent aggregation",
          "More data",
          "No difference",
        ],
        answer: 1,
        explanationAr:
          "التسلسل والتصحيح جوهر التعزيز؛ التوازي والاستقلال جوهر الغابة.",
        explanationEn:
          "Sequence and correction define boosting; parallelism and independence define forests.",
      },
      {
        questionAr: "معدل تعلم أصغر يعني غالبًا؟",
        questionEn: "Smaller learning rate usually means?",
        optionsAr: [
          "أشجار أقل",
          "فرط تخصيص أسرع",
          "خطوات أحذر تحتاج أشجارًا أكثر وإيقافًا مبكرًا يختار العدد",
          "لا أثر",
        ],
        optionsEn: [
          "Fewer trees",
          "Faster overfitting",
          "Cautious steps needing more trees; early stopping picks count",
          "No effect",
        ],
        answer: 2,
        explanationAr: "معدل صغير يعمّم أفضل غالبًا بثمن أشجار وحساب أكثر.",
        explanationEn:
          "Small rates usually generalize better at the cost of more trees and compute.",
      },
      {
        questionAr: "تعزيز AUC 0.871±0.010 وغابة 0.868±0.009. القرار؟",
        questionEn: "Boosting AUC 0.871±0.010, forest 0.868±0.009. Decision?",
        optionsAr: [
          "تعزيز حتمًا",
          "احذف النموذجين",
          "زد أشجارًا بلا تحقق",
          "فرق داخل الضجيج؛ اختر الأبسط تشغيلًا أو اضبط أكثر بصدق",
        ],
        optionsEn: [
          "Boosting certainly",
          "Delete both",
          "Add trees without validation",
          "Gap within noise; choose operationally simpler or tune more honestly",
        ],
        answer: 3,
        explanationAr: "فارق أصغر من انحراف الطيّات لا يبرر تعقيدًا إضافيًا وحده.",
        explanationEn:
          "A gap smaller than fold spread alone does not justify extra complexity.",
      },
      {
        questionAr: "لماذا يفرط التعزيز تخصيص وسوم خاطئة؟",
        questionEn: "Why does boosting overfit wrong labels?",
        optionsAr: [
          "أشجار تصحيح متتالية تلاحق أخطاء الضجيج حتى تحفظها",
          "معدل التعلم صفر",
          "البيانات نظيفة",
          "العمق صغير",
        ],
        optionsEn: [
          "Successive correction trees chase noise errors until memorizing them",
          "Learning rate zero",
          "Data is clean",
          "Depth is small",
        ],
        answer: 0,
        explanationAr:
          "كل شجرة تصحح ما بقي، بما فيه ضجيج الوسوم، إن لم يُنظَّم ويُوقف مبكرًا.",
        explanationEn:
          "Each tree corrects what remains, including label noise, without regularization and early stopping.",
      },
    ],
  },
];
