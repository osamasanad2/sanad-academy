import type { CourseLesson } from "@/data/course-types";

export const linearAlgebraUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "svd-pca",
    titleAr:
      "تحليل القيم المفردة (SVD) والمكونات الرئيسية (PCA): تفكيك كل مصفوفة",
    titleEn: "Singular value decomposition and PCA: factoring every matrix",
    summaryAr:
      "تحليل القيم المفردة (Singular Value Decomposition) ‏A = UΣVᵀ يفكك أي مصفوفة مستطيلة لتدوير وتمديد وتدوير، وقيمه المفردة (Singular Values) تكشف رتبة وبنية. تتعلّم تقريب رتبة منخفضة (Low-Rank Approximation)، وتحليل مكونات رئيسية (PCA)، وضغط صور وتوصية.",
    summaryEn:
      "Singular value decomposition A = UΣVᵀ factors any rectangular matrix into rotation, scaling, rotation; singular values reveal rank and structure. You learn low-rank approximation, principal component analysis, image compression, and recommendation.",
    duration: "100 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: [
      "الدروس السابقة: الطيفي للمتناظرة والإسقاط والرتبة المنخفضة.",
    ],
    prerequisitesEn: [
      "Previous lessons: symmetric spectrum, projection, and low rank.",
    ],
    objectivesAr: [
      "شرح SVD ‏A = UΣVᵀ بأبعاد عوامله ومعاني U وΣ وV.",
      "ربط قيم مفردة (Singular Values) برتبة وطاقة مصفوفة وحساسية حل.",
      "بناء تقريب رتبة منخفضة (Low-Rank Approximation) أمثل بقطع قيم صغيرة.",
      "تنفيذ PCA بتوسيط بيانات وقيم مفردة ونسبة تباين مفسر.",
      "تطبيق SVD ضغطَ صورة وتوصية وشبه معكوس (Pseudoinverse).",
    ],
    objectivesEn: [
      "Explain SVD A = UΣVᵀ with factor dimensions and meanings of U, Σ, V.",
      "Link singular values to rank, matrix energy, and solution sensitivity.",
      "Build optimal low-rank approximation by truncating small singular values.",
      "Run PCA by centering data, singular values, and explained-variance ratio.",
      "Apply SVD to image compression, recommendation, and pseudoinverse.",
    ],
    explanationAr: [
      "تحليل القيم المفردة (Singular Value Decomposition) يفكك أي مصفوفة حقيقية m×n إلى A = UΣVᵀ: ‏Vᵀ تدوير فضاء مدخلات لاتجاهات رئيسية، وΣ تمديد قطري بقيم مفردة (Singular Values) غير سالبة مرتبة تنازليًا، وU تدوير لفضاء مخرجات. لا شرط مربعة أو متناظرة أو قابلية قطرنة؛ لهذا SVD أعم أدوات الجبر الخطي.",
      "عدد قيم مفردة غير صفرية هو الرتبة، وكبرها طاقة اتجاهات رئيسية، ونسبة أكبرها لأصغرها عدد تكييف (Condition Number) حساسية الحل. قطع قيم صغيرة يعطي تقريب رتبة منخفضة (Low-Rank Approximation) أمثل بمربعات صغرى بين كل مصفوفات تلك الرتبة، نظرية إيكارت-يونغ (Eckart-Young).",
      "تحليل مكونات رئيسية (Principal Component Analysis) تطبيق SVD على بيانات موسّطة (Centered): أعمدة V اتجاهات تباين رئيسية، ومربعات قيم مفردة متناسبة مع تباين مفسر. إسقاط بيانات على أول مكونين تصور ثنائي لبنية عالية أبعاد، وحذف ذيل صغير إزالة ضوضاء وضغط.",
      "صورة مصفوفة بكسلات تقريبها برتبة 20 يخزن عوامل أصغر بكثير بجودة بصرية عالية، وتوصية تقييمات تستغل عوامل كامنة من SVD، وشبه معكوس (Pseudoinverse) من مقلوبات قيم مفردة غير صفرية يحل مربعات صغرى بأمان. SVD محرك خفي وراء بحث وترجمة ورؤية حديثة.",
    ],
    explanationEn: [
      "Singular value decomposition factors any real m×n matrix as A = UΣVᵀ: Vᵀ rotates input space to principal directions, Σ scales diagonally by nonnegative singular values in descending order, U rotates to output space. No square, symmetric, or diagonalizable requirement; hence SVD is linear algebra's most general tool.",
      "Nonzero singular value count is rank; their sizes are principal-direction energy; largest-to-smallest ratio is condition number, solution sensitivity. Truncating small values gives optimal low-rank approximation in least squares among all matrices of that rank, Eckart-Young theorem.",
      "Principal component analysis applies SVD to centered data: V columns are principal variance directions; squared singular values are proportional to explained variance. Projecting data onto first two components visualizes high-dimensional structure; dropping small tail denoises and compresses.",
      "An image pixel matrix approximated at rank 20 stores far smaller factors with high visual quality; rating recommendation exploits latent SVD factors; pseudoinverse from reciprocals of nonzero singular values solves least squares safely. SVD is a hidden engine behind modern search, translation, and vision.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: قيم مفردة مصفوفة قطرية هي قيم مطلقة قطرها مرتبة.",
            "(1) السطر الأول يستورد NumPy. (2) السطر الثاني مصفوفة قطرية تمدّد x ثلاثًا وy واحدًا. (3) السطر الثالث svd يفككها إلى U وقيم مفردة s وVᵀ. (4) السطر الرابع يطبع القيمتين المفردتين 3 و1 مرتبتين تنازليًا. (5) السطر الخامس يعيد بناء A من عواملها تحققًا أن التفكيك دقيق. جرّب مصفوفة مستطيلة وسيعمل أيضًا.",
          ],
          en: [
            "A small example that runs immediately: singular values of a diagonal matrix are sorted absolute diagonal entries.",
            "(1) Line one imports NumPy. (2) Line two is diagonal matrix scaling x by three, y by one. (3) Line three: svd factors it into U, singular values s, and Vᵀ. (4) Line four prints singular values 3 and 1 in descending order. (5) Line five reconstructs A from factors verifying exact factorization. Try a rectangular matrix; it works too.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.diag([3, 1]).astype(float)  # تمديد محاور\nU, s, Vt = np.linalg.svd(A)\nprint(s)\nprint(np.round(U @ np.diag(s) @ Vt, 6))",
          explanation: {
            ar: "تفكيك SVD وإعادة بناء مصفوفة من عواملها.",
            en: "SVD factorization and reconstruction from factors.",
          },
          expectedOutput: "[3. 1.]\n[[3. 0.]\n [0. 1.]]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: طيف القيم المفردة بصمة",
            en: "Tip: singular spectrum is a fingerprint",
          },
          body: {
            ar: "انظر سرعة اضمحلال القيم المفردة؛ هبوط حاد يعني بنية منخفضة الرتبة قابلة للضغط.",
            en: "Watch singular values decay speed; sharp drop means compressible low-rank structure.",
          },
        },
      },
      {
        title: {
          ar: "تقريب رتبة منخفضة وضغط صورة",
          en: "Low-rank approximation and image compression",
        },
        paragraphs: {
          ar: [
            "مصفوفة صورة 1000×1000 مليون عدد؛ تقريب رتبة 20 يخزن U وV بأبعاد 1000×20 لكل منهما وقيمًا عشرين: نحو 40 ألف عدد، ضغط 25 مرة. جودة بصرية تبقى عالية لأن قيمًا مفردة ذيلية صغيرة تحمل تفاصيل دقيقة وضوضاء غالبًا.",
            "اختيار رتبة مقايضة حجم وجودة تُقاس بخطأ إعادة بناء ونسبة طاقة محفوظة مجموع مربعات قيم محفوظة على الكل. لا رتبة صحيحة مطلقة؛ غرض الاستخدام يحكم.",
          ],
          en: [
            "A 1000×1000 image matrix is a million numbers; rank-20 approximation stores U and V at 1000×20 each plus twenty values: about 40 thousand numbers, 25× compression. Visual quality stays high because small tail singular values mostly carry fine detail and noise.",
            "Rank choice trades size against quality, measured by reconstruction error and retained energy ratio of kept squared singular values to total. No absolute correct rank; purpose governs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nrng = np.random.default_rng(0)\nA = rng.normal(size=(6, 5))\nU, s, Vt = np.linalg.svd(A, full_matrices=False)\nr = 2\nA_r = U[:, :r] @ np.diag(s[:r]) @ Vt[:r]\nprint('singular:', np.round(s, 2))\nprint('error:', round(float(np.linalg.norm(A - A_r)), 3))",
          explanation: {
            ar: "تقريب رتبة 2 وخطأ إعادة بنائه.",
            en: "Rank-2 approximation and reconstruction error.",
          },
          expectedOutput: "singular: [3.   2.58 1.9  0.8  0.44]\nerror: 2.11",
        },
        table: {
          title: {
            ar: "قرار: كم رتبة نحتفظ؟",
            en: "Decision: how much rank to keep?",
          },
          headers: {
            ar: ["طيف قيم مفردة", "البنية", "قرار"],
            en: ["Singular spectrum", "Structure", "Decision"],
          },
          rows: [
            {
              cellsAr: [
                "هبوط حاد بعد قيم قليلة",
                "رتبة منخفضة فعلية",
                "اقطع عند الهبوط",
              ],
              cellsEn: [
                "Sharp drop after few values",
                "Effectively low rank",
                "Truncate at drop",
              ],
            },
            {
              cellsAr: [
                "اضمحلال بطيء منتظم",
                "بنية غنية التفاصيل",
                "رتبة أعلى أو لا ضغط",
              ],
              cellsEn: [
                "Slow regular decay",
                "Detail-rich structure",
                "Higher rank or no compression",
              ],
            },
            {
              cellsAr: [
                "قيم صفرية ذيلية",
                "رتبة دقيقة منخفضة",
                "اقطع الأصفار بلا فقد",
              ],
              cellsEn: [
                "Zero tail values",
                "Exact low rank",
                "Drop zeros losslessly",
              ],
            },
            {
              cellsAr: [
                "قيمة واحدة مهيمنة",
                "اتجاه رئيسي واحد",
                "رتبة 1 تقريب قوي",
              ],
              cellsEn: [
                "One dominant value",
                "Single principal direction",
                "Strong rank-1 approximation",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أمثلية إيكارت-يونغ",
            en: "Note: Eckart-Young optimality",
          },
          body: {
            ar: "قطع SVD أفضل تقريب رتبة معينة بمربعات صغرى؛ لا تقريب آخر بنفس الرتبة يتفوق.",
            en: "SVD truncation is best rank-r approximation in least squares; no other same-rank approximation beats it.",
          },
        },
      },
      {
        title: {
          ar: "PCA: تدوير بيانات لاتجاهات تباين",
          en: "PCA: rotating data to variance directions",
        },
        paragraphs: {
          ar: [
            "بيانات طول ووزن مترابطة سحابتها مائلة؛ توسيطها ثم SVD يعطي مكونًا رئيسيًا أول باتجاه انتشار أكبر ومكونًا ثانيًا عموديًا بتباين أقل. نسبة تباين مفسر من مربعات قيم مفردة تقرر كم مكونًا يكفي لتصور أو نموذج لاحق دون فقدان جوهري.",
            "PCA غير موجّه (Unsupervised) لا يعرف هدف تنبؤ؛ اتجاه أكبر تباين قد لا يكون اتجاه أفضل تصنيف. استخدمه استكشافًا وضغطًا لا بديلًا عن تحقق أداء مهمة حقيقية.",
          ],
          en: [
            "Correlated height-weight data forms a tilted cloud; centering then SVD gives first principal component along greatest spread, second perpendicular with less variance. Explained-variance ratio from squared singular values decides how many components suffice for visualization or downstream model without essential loss.",
            "PCA is unsupervised, knowing no prediction target; greatest-variance direction may not be best classification direction. Use it for exploration and compression, not substitute for real-task performance validation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nX = np.array([[2, 1], [3, 2], [4, 3], [5, 4]], dtype=float)\nXc = X - X.mean(axis=0)\nU, s, Vt = np.linalg.svd(Xc, full_matrices=False)\nvar_ratio = s**2 / np.sum(s**2)\nprint(np.round(var_ratio, 3))\nprint(np.round(Vt, 3))",
          explanation: {
            ar: "PCA بيانات مترابطة ونسبة تباين مكوناتها.",
            en: "PCA of correlated data and component variance ratios.",
          },
          expectedOutput: "[1. 0.]\n[[ 0.707  0.707]\n [-0.707  0.707]]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: توسيط وتقييس قبل PCA",
            en: "Warning: center and scale before PCA",
          },
          body: {
            ar: "بلا توسيط يهيمن المتوسط، وبلا تقييس تهيمن وحدات كبيرة على المكونات.",
            en: "Without centering mean dominates; without scaling large units dominate components.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيم مفردة سالبة",
          en: "Mistake: negative singular values",
        },
        body: {
          ar: "غير سالبة دائمًا مرتبة تنازليًا؛ الإشارة تذهب لعوامل U وV.",
          en: "Always nonnegative descending; sign goes into U and V factors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: PCA دون توسيط",
          en: "Mistake: PCA without centering",
        },
        body: {
          ar: "المكون الأول يطارد المتوسط لا التباين؛ وسّط البيانات أولًا.",
          en: "First component chases mean, not variance; center data first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رتبة تقريب بلا قياس خطأ",
          en: "Mistake: approximation rank without error measure",
        },
        body: {
          ar: "قارن خطأ إعادة بناء وطاقة محفوظة لغرض الاستخدام.",
          en: "Compare reconstruction error and retained energy for the purpose.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رتبة من قيم مفردة",
          en: "Exercise: rank from singular values",
        },
        prompt: {
          ar: "مصفوفة قيمها المفردة 5 و2 و0. ما رتبتها وعدد تكييفها الفعّال؟",
          en: "Matrix singular values 5, 2, 0. What are its rank and effective condition?",
        },
        requirements: {
          ar: ["رتبة بعدد غير الصفري.", "تكييف نسبة أكبر لأصغر غير صفري."],
          en: [
            "Rank by nonzero count.",
            "Condition as largest to smallest nonzero ratio.",
          ],
        },
        hint: {
          ar: "قيمتان غير صفريتين ونسبتهما 2.5.",
          en: "Two nonzero values, ratio 2.5.",
        },
        solution: {
          language: "python",
          code: "s = [5, 2, 0]\nprint(sum(1 for v in s if v > 0), 5 / 2)",
          explanation: {
            ar: "رتبة 2 وتكييف فعّال 2.5 على فضائها غير الصفري.",
            en: "Rank 2, effective condition 2.5 on its nonzero space.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طاقة محفوظة برتبة 1",
          en: "Exercise: rank-1 retained energy",
        },
        prompt: {
          ar: "قيم مفردة 4 و1: نسبة طاقة محفوظة بتقريب رتبة 1؟",
          en: "Singular values 4 and 1: retained energy ratio at rank 1?",
        },
        requirements: {
          ar: ["مربعات قيم.", "نسبة محفوظ لكلي."],
          en: ["Squared values.", "Kept-to-total ratio."],
        },
        hint: {
          ar: "16 على 17.",
          en: "16 over 17.",
        },
        solution: {
          language: "python",
          code: "print(round(16 / 17, 3))",
          explanation: {
            ar: "نحو 94.1% طاقة محفوظة برتبة واحدة.",
            en: "About 94.1% energy retained at rank one.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SVD ‏A = UΣVᵀ يفكك أي مصفوفة تدويرًا وتمديدًا وتدويرًا.",
      "قيم مفردة غير سالبة مرتبة وعدد غير صفريها الرتبة.",
      "قطع قيم صغيرة تقريب رتبة منخفضة أمثل بإيكارت-يونغ.",
      "PCA ‏SVD بيانات موسّطة واتجاهاته تباين رئيسي مرتب.",
      "ضغط وتوصية وشبه معكوس تطبيقات SVD مركزية.",
    ],
    takeawaysEn: [
      "SVD A = UΣVᵀ factors any matrix as rotation, scaling, rotation.",
      "Singular values are nonnegative descending; nonzero count is rank.",
      "Truncating small values is optimal low-rank approximation by Eckart-Young.",
      "PCA is SVD of centered data; directions are ordered principal variance.",
      "Compression, recommendation, pseudoinverse are central SVD applications.",
    ],
    glossary: [
      {
        term: "Singular value decomposition",
        termAr: "تحليل القيم المفردة",
        definition: {
          ar: "A = UΣVᵀ لأي مصفوفة حقيقية.",
          en: "A = UΣVᵀ for any real matrix.",
        },
      },
      {
        term: "Singular value",
        termAr: "قيمة مفردة",
        definition: {
          ar: "معامل تمديد اتجاه رئيسي غير سالب.",
          en: "Nonnegative principal-direction scaling factor.",
        },
      },
      {
        term: "Low-rank approximation",
        termAr: "تقريب رتبة منخفضة",
        definition: {
          ar: "قطع قيم مفردة صغيرة لضغط أمثل.",
          en: "Truncating small singular values for optimal compression.",
        },
      },
      {
        term: "Principal component",
        termAr: "مكون رئيسي",
        definition: {
          ar: "اتجاه أكبر تباين في بيانات موسّطة.",
          en: "Greatest-variance direction in centered data.",
        },
      },
      {
        term: "Pseudoinverse",
        termAr: "شبه المعكوس",
        definition: {
          ar: "حل مربعات صغرى بمقلوبات قيم مفردة.",
          en: "Least-squares solution via singular-value reciprocals.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[3, 0], [0, 1], [0, 0]], dtype=float)\nU, s, Vt = np.linalg.svd(A, full_matrices=False)\nprint(s)",
    quiz: [
      {
        questionAr: "SVD مصفوفة مستطيلة ممكن؟",
        questionEn: "SVD of a rectangular matrix possible?",
        optionsAr: [
          "لا، مربعة فقط",
          "نعم، أي مصفوفة حقيقية",
          "متناظرة فقط",
          "قابلة قطرنة فقط",
        ],
        optionsEn: [
          "No, square only",
          "Yes, any real matrix",
          "Symmetric only",
          "Diagonalizable only",
        ],
        answer: 0,
        explanationAr: "عمومية SVD أبرز قوته: مستطيلة ومفردة ومعيبة كلها.",
        explanationEn:
          "SVD generality is its strength: rectangular, singular, defective all included.",
      },
      {
        questionAr: "قيم مفردة 6 و3 و0. رتبة المصفوفة؟",
        questionEn: "Singular values 6, 3, 0. Matrix rank?",
        optionsAr: ["3", "1", "2", "0"],
        optionsEn: ["3", "1", "2", "0"],
        answer: 1,
        explanationAr: "عدد قيم غير صفرية يساوي الرتبة.",
        explanationEn: "Nonzero singular count equals rank.",
      },
      {
        questionAr: "تقريب رتبة منخفضة بقطع SVD أمثل بمعنى؟",
        questionEn:
          "SVD-truncation low-rank approximation is optimal in sense of?",
        optionsAr: [
          "أقل عناصر",
          "أقل خطأ مربعات صغرى بين رتبته",
          "أكبر محدد",
          "أسرع حساب دائمًا",
        ],
        optionsEn: [
          "Fewest entries",
          "Least squared error among its rank",
          "Largest determinant",
          "Always fastest computation",
        ],
        answer: 2,
        explanationAr: "نظرية إيكارت-يونغ تضمن أمثلية خطأ فروبينيوس.",
        explanationEn: "Eckart-Young guarantees Frobenius-error optimality.",
      },
      {
        questionAr: "قبل PCA يجب؟",
        questionEn: "Before PCA one must?",
        optionsAr: [
          "حذف كل الخصائص",
          "توسيط البيانات ومراعاة تقييسها",
          "جعلها مربعة",
          "قلب إشاراتها",
        ],
        optionsEn: [
          "Delete all features",
          "Center data and consider scaling",
          "Make it square",
          "Flip its signs",
        ],
        answer: 3,
        explanationAr: "توسيط حتى يطارد المكون تباينًا لا متوسطًا.",
        explanationEn: "Center so components chase variance, not mean.",
      },
    ],
  },
  {
    slug: "applications-graphics-ml",
    titleAr:
      "تطبيقات الجبر الخطي (Applications): رسوميات وتعلم آلة وشبكات وبيانات",
    titleEn:
      "Linear algebra applications: graphics, machine learning, networks, and data",
    summaryAr:
      "جولة تطبيقية تربط أدوات الكورس بعمل حقيقي: تحويلات رسوميات ثلاثية (3D Graphics)، وطبقات شبكات عصبية (Neural Networks)، وتمثيلات كلمات (Embeddings)، وترتيب صفحات وانتشار شبكات، ومعالجة إشارة وصورة، مع اختيار الأداة المناسبة لكل مسألة.",
    summaryEn:
      "An applications tour linking course tools to real work: 3D graphics transforms, neural-network layers, word embeddings, page ranking and network diffusion, signal and image processing, choosing the right tool per problem.",
    duration: "90 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: ["كل دروس الكورس السابقة: متجهات ومصفوفات وذاتي وSVD."],
    prerequisitesEn: [
      "All previous course lessons: vectors, matrices, eigen, and SVD.",
    ],
    objectivesAr: [
      "تركيب تحويلات رسوميات بإحداثيات متجانسة (Homogeneous Coordinates).",
      "قراءة طبقة شبكة عصبية تحويلًا خطيًا تليه لاخطية (Activation).",
      "استخدام تشابه جيب التمام وتمثيلات (Embeddings) في بحث دلالي.",
      "تفسير انتشار شبكة وترتيب صفحات بمتجه ذاتي وحالة مستقرة.",
      "اختيار أداة جبر خطي مناسبة: حذف أو QR أو ذاتي أو SVD لمسألة معطاة.",
    ],
    objectivesEn: [
      "Compose graphics transforms with homogeneous coordinates.",
      "Read a neural layer as linear transformation plus activation.",
      "Use cosine similarity and embeddings in semantic search.",
      "Interpret network diffusion and page ranking via eigenvector steady state.",
      "Choose the right linear-algebra tool: elimination, QR, eigen, or SVD for a given problem.",
    ],
    explanationAr: [
      "رسوميات ثلاثية الأبعاد (3D Graphics) كل نقطة متجه وكل حركة مصفوفة: تدوير وتمديد وإزاحة بإحداثيات متجانسة (Homogeneous Coordinates) ببعد رابع، وإسقاط منظوري (Perspective Projection) يقسم على العمق. تركيب مصفوفات نموذج وعرض وإسقاط (Model-View-Projection) يحول ملايين الرؤوس على GPU بضرب مصفوفات متوازٍ.",
      "طبقة شبكة عصبية (Neural Network Layer) تحويل خطي y = Wx + b تليه دالة تنشيط (Activation Function) غير خطية كـReLU؛ بلا تنشيط تنهار طبقات كثيرة لخطية واحدة بضرب مصفوفات. تدريبها اشتقاق عبر ضرب مصفوفات ضخم على GPU، وأبعاد W قرار سعة نموذج وكلفة حساب.",
      "تمثيلات كلمات وجمل (Embeddings) متجهات تعلمتها شبكات بحيث تشابه جيب التمام يقيس قرب معنى، وبحث دلالي (Semantic Search) أقرب متجهات لاستعلام في فضاء تمثيل. انتباه محولات (Transformer Attention) ضربات نقطية بين استعلامات ومفاتيح مقيسة ومرجّحة بقيم، جبر خطي في قلب نماذج لغة حديثة.",
      "شبكات اجتماعية وويب مصفوفات مجاورة (Adjacency Matrices) انتشارها قوى مصفوفة وترتيبها متجه ذاتي، وإشارات وصور إسقاطات على قواعد متعامدة وضغط SVD. اختيار أداة يبدأ بسؤال: حل نظام؟ حذف وLU وQR. اتجاهات مهيمنة؟ ذاتي. بنية وضغط؟ SVD. تقريب بيانات؟ مربعات صغرى.",
    ],
    explanationEn: [
      "In 3D graphics every point is a vector and movement a matrix: rotation, scaling, translation in homogeneous coordinates with a fourth dimension, perspective projection dividing by depth. Composing model-view-projection matrices transforms millions of vertices on GPUs by parallel matrix multiplication.",
      "A neural-network layer is linear transformation y = Wx + b followed by nonlinear activation like ReLU; without activation many layers collapse to one linear map by matrix multiplication. Training differentiates through massive GPU matrix products; W dimensions decide model capacity and compute cost.",
      "Word and sentence embeddings are vectors learned by networks so cosine similarity measures meaning closeness; semantic search finds nearest vectors to a query in embedding space. Transformer attention is dot products between queries and keys, scaled and weighting values: linear algebra at modern language models' heart.",
      "Social and web networks are adjacency matrices whose diffusion is matrix powers and ranking an eigenvector; signals and images are orthogonal-basis projections and SVD compression. Tool choice starts with question: solve a system? Elimination, LU, QR. Dominant directions? Eigen. Structure and compression? SVD. Approximate data? Least squares.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: طبقة عصبية مصغرة تحويل خطي ثم ReLU.",
            "(1) السطر الأول يستورد NumPy. (2) السطر الثاني متجه مدخلات بمركّبتين. (3) السطر الثالث مصفوفة أوزان W تحول بعدين إلى ثلاثة مخرجات. (4) السطر الرابع التحويل الخطي z = Wx قبل التنشيط. (5) السطر الخامس يطبع z وناتج ReLU بتصفير السالب. جرّب إزالة ReLU وطبقة ثانية وستنهار لخطية واحدة.",
          ],
          en: [
            "A small example that runs immediately: a miniature neural layer, linear transformation then ReLU.",
            "(1) Line one imports NumPy. (2) Line two is a two-component input vector. (3) Line three is weight matrix W mapping two dimensions to three outputs. (4) Line four is linear transformation z = Wx before activation. (5) Line five prints z and ReLU output zeroing negatives. Remove ReLU with a second layer and it collapses to one linear map.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nx = np.array([1, -2], dtype=float)  # مدخلات\nW = np.array([[2, 0], [1, 1], [0, 3]], dtype=float)  # أوزان طبقة\nz = W @ x\nprint(z, np.maximum(z, 0))",
          explanation: {
            ar: "طبقة عصبية: ضرب مصفوفة ثم تنشيط ReLU.",
            en: "Neural layer: matrix product then ReLU activation.",
          },
          expectedOutput: "[ 2. -1. -6.] [2. 0. 0.]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أبعاد أولًا في شبكات",
            en: "Tip: dimensions first in networks",
          },
          body: {
            ar: "تتبع شكل كل متجه ومصفوفة عبر طبقات؛ أكثر أخطاء شبكات أبعاد لا رياضيات.",
            en: "Track every vector and matrix shape through layers; most network errors are dimensions, not mathematics.",
          },
        },
      },
      {
        title: {
          ar: "بحث دلالي بتشابه تمثيلات",
          en: "Semantic search by embedding similarity",
        },
        paragraphs: {
          ar: [
            "استعلام ومستندات متجهات تمثيل، وترتيب بتشابه جيب التمام يقدّم الأقرب معنى ولو اختلفت كلمات حرفية. تطبيع متجهات مسبقًا يجعل التشابه ضربًا نقطيًا سريعًا، وفهارس تقريبية (Approximate Nearest Neighbors) تبحث ملايين متجهات دون مسح كامل.",
            "جودة بحث دلالي جودة تمثيلات وتقييم بمجموعة استعلامات محكّمة، لا صيغة تشابه وحدها. رياضيات صحيحة على تمثيلات رديئة نتائج رديئة بثقة زائفة.",
          ],
          en: [
            "Query and documents are embedding vectors; cosine-similarity ranking surfaces closest meaning even with different literal words. Pre-normalizing vectors makes similarity a fast dot product; approximate nearest-neighbor indexes search millions of vectors without full scan.",
            "Semantic search quality is embedding quality and judged-query evaluation, not similarity formula alone. Correct mathematics on poor embeddings gives poor results with false confidence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nquery = np.array([1, 0], dtype=float)\ndocs = np.array([[0.9, 0.1], [0, 1], [0.7, 0.7]])\nsims = docs @ query / np.linalg.norm(docs, axis=1)\nprint(np.round(sims, 3), int(np.argmax(sims)))",
          explanation: {
            ar: "ترتيب مستندات بتشابه جيب التمام مع استعلام.",
            en: "Ranking documents by cosine similarity to a query.",
          },
          expectedOutput: "[0.994 0.    0.707] 0",
        },
        table: {
          title: {
            ar: "قرار: أي أداة جبر خطي لهذه المسألة؟",
            en: "Decision: which linear-algebra tool for this problem?",
          },
          headers: {
            ar: ["المسألة", "الأداة", "السبب"],
            en: ["Problem", "Tool", "Reason"],
          },
          rows: [
            {
              cellsAr: ["حل Ax = b دقيق", "حذف وLU وQR", "ثبات وكفاءة"],
              cellsEn: [
                "Solve Ax = b exactly",
                "Elimination, LU, QR",
                "Stability and efficiency",
              ],
            },
            {
              cellsAr: [
                "اتجاهات مهيمنة واستقرار",
                "قيم ومتجهات ذاتية",
                "محاور طبيعية ونمو",
              ],
              cellsEn: [
                "Dominant directions, stability",
                "Eigenvalues/vectors",
                "Natural axes and growth",
              ],
            },
            {
              cellsAr: ["ضغط وبنية مستطيلة", "SVD", "تقريب أمثل أي شكل"],
              cellsEn: [
                "Compression, rectangular structure",
                "SVD",
                "Optimal approximation any shape",
              ],
            },
            {
              cellsAr: [
                "ملاءمة بيانات ضوضاء",
                "مربعات صغرى وريدج",
                "إسقاط وتنظيم",
              ],
              cellsEn: [
                "Fit noisy data",
                "Least squares and ridge",
                "Projection and regularization",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: GPU وقود ضرب مصفوفات",
            en: "Note: GPUs fuel matrix multiplication",
          },
          body: {
            ar: "انتظام ضرب مصفوفات يجعله مثاليًا لتوازي آلاف أنوية GPU في رسوميات وذكاء اصطناعي.",
            en: "Matrix multiplication regularity makes it ideal for thousands of parallel GPU cores in graphics and AI.",
          },
        },
      },
      {
        title: {
          ar: "إحداثيات متجانسة وإزاحة رسومية",
          en: "Homogeneous coordinates and graphics translation",
        },
        paragraphs: {
          ar: [
            "إضافة مركّبة رابعة 1 لنقطة ثلاثية تجعل إزاحة ضرب مصفوفة 4×4 موحدة مع تدوير وتمديد، فتتركب كل حركات مشهد بسلسلة ضرب واحدة. متجه اتجاه مركّبته الرابعة صفر فلا تؤثر فيه إزاحة، تمييز أنيق بين نقطة واتجاه داخل الحساب نفسه.",
            "إسقاط منظوري بعدها يقسم على مركّبة العمق فيصغر البعيد بصريًا. خط أنابيب رسومي كامل جبر خطي متسلسل بسرعة عتاد.",
          ],
          en: [
            "Adding a fourth component 1 to a 3D point makes translation a unified 4×4 matrix product with rotation and scaling, composing all scene motion in one multiplication chain. Direction vectors have fourth component zero so translation does not affect them: an elegant point-versus-direction distinction inside computation itself.",
            "Perspective projection then divides by depth component so distant objects appear smaller. A full graphics pipeline is chained linear algebra at hardware speed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nT = np.eye(4)\nT[:3, 3] = [10, 0, 0]  # إزاحة x بمقدار 10\npoint = np.array([1, 2, 3, 1], dtype=float)\ndirection = np.array([1, 0, 0, 0], dtype=float)\nprint(T @ point)\nprint(T @ direction)",
          explanation: {
            ar: "إزاحة متجانسة تؤثر في نقطة لا اتجاه.",
            en: "Homogeneous translation affecting a point, not a direction.",
          },
          expectedOutput: "[11.  2.  3.  1.]\n[1. 0. 0. 0.]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترتيب تحويلات مشهد",
            en: "Warning: scene transformation order",
          },
          body: {
            ar: "نموذج ثم عرض ثم إسقاط بترتيب قراءة معكوس؛ خلطه يشوّه مشهدًا كاملًا.",
            en: "Model then view then projection in reverse-reading order; mixing it distorts a whole scene.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقات خطية بلا تنشيط عمقًا حقيقيًا",
          en: "Mistake: linear layers without activation as real depth",
        },
        body: {
          ar: "تركيب خطي ينهار لخطي واحد؛ تنشيط غير خطي سر قدرة شبكات.",
          en: "Linear composition collapses to one linear map; nonlinear activation is networks' power secret.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشابه تمثيلات حقيقة معنى مطلقة",
          en: "Mistake: embedding similarity as absolute meaning truth",
        },
        body: {
          ar: "قرب تمثيل إحصائي يحتاج تقييمًا بشريًا وسياقًا، لا عبادة رقم.",
          en: "Statistical embedding closeness needs human evaluation and context, not number worship.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أداة واحدة لكل مسألة",
          en: "Mistake: one tool for every problem",
        },
        body: {
          ar: "حذف وذاتي وSVD ومربعات صغرى أسئلة مختلفة؛ اختر بسؤالك لا عادتك.",
          en: "Elimination, eigen, SVD, least squares answer different questions; choose by question, not habit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طبقة عصبية يدوية",
          en: "Exercise: hand neural layer",
        },
        prompt: {
          ar: "احسب طبقة W = [[1, 2]] وx = (3, −1) ثم ReLU، واذكر أبعاد كل شيء.",
          en: "Compute layer W = [[1, 2]], x = (3, −1), then ReLU, stating all dimensions.",
        },
        requirements: {
          ar: ["تحويل خطي أولًا.", "تنشيط ثانيًا."],
          en: ["Linear transformation first.", "Activation second."],
        },
        hint: {
          ar: "z = 3 − 2 = 1 موجب فيبقى.",
          en: "z = 3 − 2 = 1, positive so it stays.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nW = np.array([[1, 2]], dtype=float)\nx = np.array([3, -1], dtype=float)\nprint(np.maximum(W @ x, 0))",
          explanation: {
            ar: "مخرج واحد قيمته 1 بعد ReLU.",
            en: "One output of value 1 after ReLU.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار أداة",
          en: "Exercise: tool choice",
        },
        prompt: {
          ar: "اختر أداة وعلّل: (أ) ضغط صورة، (ب) استقرار نظام ديناميكي، (ج) ملاءمة أسعار ضوضاء.",
          en: "Choose a tool and justify: (a) image compression, (b) dynamical stability, (c) fitting noisy prices.",
        },
        requirements: {
          ar: ["أداة لكل مسألة.", "تعليل بسؤال المسألة."],
          en: ["Tool per problem.", "Justification by problem question."],
        },
        hint: {
          ar: "SVD وذاتي ومربعات صغرى بترتيب ما.",
          en: "SVD, eigen, and least squares in some order.",
        },
        solution: {
          language: "python",
          code: "choices = {'image': 'SVD', 'stability': 'eigenvalues', 'prices': 'least squares'}\nprint(choices)",
          explanation: {
            ar: "ضغط SVD واستقرار قيم ذاتية وملاءمة مربعات صغرى.",
            en: "Compression SVD, stability eigenvalues, fitting least squares.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رسوميات تحويلات مركّبة بإحداثيات متجانسة وضرب مصفوفات GPU.",
      "طبقة عصبية تحويل خطي وتنشيط غير خطي، وبلا تنشيط تنهار العمق.",
      "تمثيلات وتشابه جيب التمام بحث دلالي وانتباه محولات ضرب نقطي.",
      "شبكات وانتشار وترتيب صفحات قوى مصفوفة ومتجه ذاتي مستقر.",
      "اختيار أداة بسؤال مسألة: حل أو هيمنة أو بنية أو ملاءمة.",
    ],
    takeawaysEn: [
      "Graphics is composed transforms in homogeneous coordinates and GPU matrix products.",
      "Neural layer is linear transform plus nonlinear activation; without it depth collapses.",
      "Embeddings and cosine similarity power semantic search; transformer attention is dot products.",
      "Networks, diffusion, and page ranking are matrix powers and steady eigenvectors.",
      "Choose tool by problem question: solve, dominance, structure, or fit.",
    ],
    glossary: [
      {
        term: "Homogeneous coordinates",
        termAr: "إحداثيات متجانسة",
        definition: {
          ar: "بعد إضافي يجعل إزاحة ضرب مصفوفة.",
          en: "Extra dimension making translation matrix multiplication.",
        },
      },
      {
        term: "Activation function",
        termAr: "دالة تنشيط",
        definition: {
          ar: "لاخطية بعد تحويل خطي في شبكة عصبية.",
          en: "Nonlinearity after linear transformation in a neural network.",
        },
      },
      {
        term: "Embedding",
        termAr: "تمثيل متجهي",
        definition: {
          ar: "متجه معنى تعلمته شبكة لعنصر.",
          en: "Meaning vector learned by a network for an item.",
        },
      },
      {
        term: "Semantic search",
        termAr: "بحث دلالي",
        definition: {
          ar: "ترتيب بقرب معنى تمثيلات لا كلمات حرفية.",
          en: "Ranking by embedding meaning closeness, not literal words.",
        },
      },
      {
        term: "Adjacency matrix",
        termAr: "مصفوفة مجاورة",
        definition: {
          ar: "روابط شبكة بين عقد في مصفوفة.",
          en: "Network links between nodes as a matrix.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nW = np.array([[2, 0], [1, 1]], dtype=float)\nx = np.array([1, -1], dtype=float)\nprint(np.maximum(W @ x, 0))",
    quiz: [
      {
        questionAr: "طبقة عصبية بلا دالة تنشيط وطبقات كثيرة تنهار إلى؟",
        questionEn: "Many neural layers without activation collapse to?",
        optionsAr: ["شبكة أعمق", "تحويل خطي واحد", "SVD", "لا شيء"],
        optionsEn: [
          "Deeper network",
          "One linear transformation",
          "SVD",
          "Nothing",
        ],
        answer: 0,
        explanationAr: "تركيب تحويلات خطية خطي واحد بضرب مصفوفاتها.",
        explanationEn:
          "Composition of linear transformations is one linear map by matrix product.",
      },
      {
        questionAr: "بحث دلالي يرتب مستندات غالبًا بـ؟",
        questionEn: "Semantic search usually ranks documents by?",
        optionsAr: ["طول مستند", "تشابه جيب تمام تمثيلات", "محدد", "رتبة"],
        optionsEn: [
          "Document length",
          "Embedding cosine similarity",
          "Determinant",
          "Rank",
        ],
        answer: 1,
        explanationAr: "قرب اتجاه تمثيلات يقيس قرب معنى إحصائيًا.",
        explanationEn:
          "Embedding direction closeness measures statistical meaning closeness.",
      },
      {
        questionAr: "إحداثيات متجانسة نقطة مركّبتها الرابعة؟",
        questionEn: "Homogeneous point fourth component is?",
        optionsAr: ["صفر", "واحد", "عمق دائمًا", "لا توجد"],
        optionsEn: ["Zero", "One", "Always depth", "Does not exist"],
        answer: 2,
        explanationAr: "نقطة بواحد تتأثر بإزاحة واتجاه بصفر لا يتأثر.",
        explanationEn:
          "Point with one is translated; direction with zero is not.",
      },
      {
        questionAr: "ضغط صورة بمصفوفة بكسلات أداته الأمثل؟",
        questionEn: "Optimal tool compressing a pixel-matrix image?",
        optionsAr: [
          "حذف غاوس",
          "قيم ذاتية فقط",
          "SVD تقريب رتبة منخفضة",
          "كرامر",
        ],
        optionsEn: [
          "Gaussian elimination",
          "Eigenvalues only",
          "SVD low-rank approximation",
          "Cramer",
        ],
        answer: 3,
        explanationAr: "قطع قيم مفردة صغيرة تقريب أمثل برتبة مختارة.",
        explanationEn:
          "Truncating small singular values is optimal chosen-rank approximation.",
      },
    ],
  },
  {
    slug: "capstone-recommender-image-compression",
    titleAr: "المشروع الختامي (Capstone): محرك توصية وضغط صورة بالجبر الخطي",
    titleEn:
      "Capstone: a recommender and image-compression engine with linear algebra",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: نظام توصية (Recommender System) بعوامل كامنة SVD وتشابه جيب التمام، وضغط صورة (Image Compression) بتقريب رتبة منخفضة، وانحدار مربعات صغرى مقارن، بتقرير وتقييم وروبرك 100 نقطة وشهادة إتمام.",
    summaryEn:
      "A capstone combining the whole course: a recommender system with SVD latent factors and cosine similarity, image compression by low-rank approximation, and a comparative least-squares regression, with report, evaluation, 100-point rubric, and completion certificate.",
    duration: "240 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: [
      "كل دروس الكورس: متجهات ومصفوفات وإسقاط وذاتي وSVD ومربعات صغرى.",
    ],
    prerequisitesEn: [
      "All course lessons: vectors, matrices, projection, eigen, SVD, and least squares.",
    ],
    objectivesAr: [
      "بناء نظام توصية بعوامل كامنة (Latent Factors) من SVD مصفوفة تقييمات.",
      "ضغط صورة بتقريب رتبة منخفضة وقياس خطأ وحجم عند رتب متعددة.",
      "مقارنة نموذج انحدار مربعات صغرى وريدج بتحقق محجوب منظم.",
      "تقييم توصيات بمقاييس ترتيب وخطأ وتفسير حدود بيانات متناثرة.",
      "توثيق قرارات رياضية ونتائج بتقرير قابل إعادة إنتاج وروبرك ذاتي.",
    ],
    objectivesEn: [
      "Build a recommender with latent factors from rating-matrix SVD.",
      "Compress an image by low-rank approximation measuring error and size at several ranks.",
      "Compare least-squares and ridge regression with disciplined held-out validation.",
      "Evaluate recommendations by ranking and error metrics, interpreting sparse-data limits.",
      "Document mathematical decisions and results in a reproducible report with self-rubric.",
    ],
    explanationAr: [
      "المشروع نظامان متكاملان بقلب واحد هو تفكيك مصفوفات: مصفوفة تقييمات مستخدمين لعناصر متناثرة تُفكك SVD لعوامل كامنة (Latent Factors) تمثل أذواقًا وخصائص، وتشابه جيب التمام بين متجهات عناصر يرتب توصيات. وصورة رمادية مصفوفة بكسلات تُقرب برتب منخفضة وتقاس جودتها وحجمها عند كل رتبة.",
      "البيانات يجب أن تكون مشروعة المصدر: مجموعة تقييمات مفتوحة مرخصة أو مولّدة ذاتيًا موثقة التوليد، وصورة ملكك أو مفتوحة الترخيص. لا بيانات أفراد خاصة ولا كشط مخالف لشروط خدمة؛ أخلاقيات بيانات جزء من تقييم المشروع لا ملحق تجميلي.",
      "التقييم منضبط: تقسيم تقييمات تدريب واختبار قبل أي ضبط، ومقاييس خطأ RMSE وترتيب Precision@K، ومنحنى رتبة مقابل خطأ وحجم للصورة، ومقارنة انحدار عادي وريدج بتحقق متقاطع. أرقام بلا خط أساس (Baseline) كمتوسط عام أو رتبة كاملة لا معنى لها.",
      "التسليم مستودع أو مجلد منظم: كود قابل إعادة تشغيل ببذرة ثابتة، وتقرير يشرح قرارات رياضية لا لقطات فقط، وجداول نتائج، وروبرك ذاتي صادق. شهادة إتمام الكورس بعد اجتياز بوابات الوحدات 60% والمشروع بمعايير الروبرك.",
    ],
    explanationEn: [
      "The project is two integrated systems with one heart, matrix factorization: a sparse user-item rating matrix is SVD-factored into latent factors representing tastes and traits, and cosine similarity between item vectors ranks recommendations. A grayscale image pixel matrix is approximated at low ranks, quality and size measured at each rank.",
      "Data must be legitimately sourced: a licensed open rating set or self-generated data with documented generation, and an image you own or openly licensed. No private personal data or terms-violating scraping; data ethics is part of project evaluation, not a cosmetic appendix.",
      "Evaluation is disciplined: rating train-test split before any tuning, RMSE and Precision@K ranking metrics, rank-versus-error-and-size curve for the image, and ordinary versus ridge regression by cross-validation. Numbers without baselines like global mean or full rank are meaningless.",
      "Delivery is an organized repository or folder: rerunnable code with fixed seed, a report explaining mathematical decisions not only screenshots, result tables, and honest self-rubric. Course completion certificate follows passing unit gates at 60% and the project by rubric criteria.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: توصية بتشابه متجهي عنصرين في فضاء كامن مصغر.",
            "(1) السطر الأول يستورد NumPy. (2) السطر الثاني متجه عنصر أعجب المستخدم في فضاء كامن ثنائي البعد. (3) السطر الثالث متجه عنصر مرشح للتوصية. (4) السطر الرابع تشابه جيب التمام: ضرب نقطي مقسوم على المعيارين. (5) السطر الخامس يطبع تشابهًا قريبًا من واحد فيُقدَّم المرشح في الترتيب. جرّب مرشحًا عموديًا وسيقترب التشابه من صفر.",
          ],
          en: [
            "A small example that runs immediately: recommendation by similarity of two item vectors in a miniature latent space.",
            "(1) Line one imports NumPy. (2) Line two is a liked item vector in a two-dimensional latent space. (3) Line three is a candidate item vector for recommendation. (4) Line four is cosine similarity: dot product divided by both norms. (5) Line five prints similarity near one, so candidate ranks high. Try a perpendicular candidate and similarity nears zero.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nliked = np.array([1, 0.2], dtype=float)  # عنصر أعجب المستخدم\ncandidate = np.array([0.9, 0.3], dtype=float)  # عنصر مرشح\nsim = liked @ candidate / (np.linalg.norm(liked) * np.linalg.norm(candidate))\nprint(round(float(sim), 3))",
          explanation: {
            ar: "تشابه جيب التمام بين عنصرين في فضاء كامن.",
            en: "Cosine similarity between two items in latent space.",
          },
          expectedOutput: "0.992",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط أساس قبل نموذج",
            en: "Tip: baseline before model",
          },
          body: {
            ar: "ابدأ بمتوسط عام وشعبية عناصر؛ نموذج لا يهزم خط أساس بسيطًا لا يستحق تعقيده.",
            en: "Start with global mean and item popularity; a model not beating a simple baseline does not deserve its complexity.",
          },
        },
      },
      {
        title: {
          ar: "خطة تنفيذ وروبرك تقييم 100 نقطة",
          en: "Execution plan and 100-point evaluation rubric",
        },
        paragraphs: {
          ar: [
            "نفّذ بمراحل قابلة تحقق: استكشاف بيانات وتقسيم محجوب، خطوط أساس، SVD توصية وضبط رتبة بتحقق، ضغط صورة بمنحنى رتب، انحدار مقارن وريدج، ثم تقرير وروبرك ذاتي. كل مرحلة مخرج قابل فحص قبل الانتقال، كحذف غاوس خطوة خطوة لا قفزة لنتائج نهائية.",
            "الروبرك التالي معيار التقييم الكامل 100 نقطة؛ قيّم نفسك بصدق بدليل لكل بند، ودرجة دون 60 في بند جوهري تعني إعادة عمله لا تبريره. المشروع إثبات إتقان أدوات الكورس مجتمعة لا عرض شرائح.",
          ],
          en: [
            "Execute in verifiable stages: data exploration and held-out split, baselines, SVD recommendation with rank tuning by validation, image compression rank curve, comparative regression and ridge, then report and self-rubric. Each stage has a checkable output before moving on, like Gaussian elimination step by step, not a leap to final results.",
            "The following rubric is the complete 100-point evaluation standard; assess yourself honestly with evidence per item, and below 60 percent on a core item means redoing it, not justifying it. The project proves combined mastery of course tools, not a slide show.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "rubric = {'data': 15, 'recommender': 25, 'compression': 20, 'regression': 15, 'evaluation': 15, 'report': 10}\nprint(sum(rubric.values()))",
          explanation: {
            ar: "مجموع نقاط روبرك المشروع يساوي 100.",
            en: "Project rubric points sum to 100.",
          },
          expectedOutput: "100",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي: 100 نقطة",
            en: "Capstone rubric: 100 points",
          },
          headers: {
            ar: ["المعيار", "النقاط", "دليل الإتقان"],
            en: ["Criterion", "Points", "Mastery evidence"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات مشروعة واستكشاف وتقسيم محجوب",
                "15",
                "مصدر موثق وتقسيم قبل ضبط",
              ],
              cellsEn: [
                "Legitimate data, exploration, held-out split",
                "15",
                "Documented source, split before tuning",
              ],
            },
            {
              cellsAr: [
                "نظام توصية SVD وتشابه وترتيب",
                "25",
                "عوامل كامنة وتوصيات مفسرة",
              ],
              cellsEn: [
                "SVD recommender, similarity, ranking",
                "25",
                "Latent factors, explained recommendations",
              ],
            },
            {
              cellsAr: [
                "ضغط صورة رتبة منخفضة ومنحنى خطأ وحجم",
                "20",
                "رتب متعددة ومقايضة مقاسة",
              ],
              cellsEn: [
                "Low-rank image compression, error-size curve",
                "20",
                "Several ranks, measured tradeoff",
              ],
            },
            {
              cellsAr: [
                "انحدار مربعات صغرى وريدج مقارن",
                "15",
                "تحقق متقاطع وتطبيع خصائص",
              ],
              cellsEn: [
                "Comparative least squares and ridge",
                "15",
                "Cross-validation, standardized features",
              ],
            },
            {
              cellsAr: [
                "تقييم بخطوط أساس ومقاييس وحدود",
                "15",
                "RMSE وPrecision@K وbaseline",
              ],
              cellsEn: [
                "Evaluation with baselines, metrics, limits",
                "15",
                "RMSE, Precision@K, baseline",
              ],
            },
            {
              cellsAr: [
                "تقرير وكود قابل إعادة إنتاج وروبرك ذاتي",
                "10",
                "بذرة ثابتة وقرارات موثقة",
              ],
              cellsEn: [
                "Report, reproducible code, self-rubric",
                "10",
                "Fixed seed, documented decisions",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابات وشهادة",
            en: "Note: gates and certificate",
          },
          body: {
            ar: "اجتياز وحدات الكورس ببوابة 60% لكل وحدة والمشروع بالروبرك شرطا شهادة الإتمام.",
            en: "Passing course units at 60% gate each and the project by rubric are completion-certificate conditions.",
          },
        },
      },
      {
        title: {
          ar: "ضغط صورة ومنحنى مقايضة",
          en: "Image compression and tradeoff curve",
        },
        paragraphs: {
          ar: [
            "صورة رمادية صغيرة مولّدة بنمط رياضي أو صورة حقيقية مرخصة: فككها SVD واعرض تقريبات رتب 1 و5 و10 و20 مع خطأ إعادة بناء وحجم تخزين عوامل. منحنى خطأ متناقص وحجم متزايد يعلّم اختيار رتبة لغرض: أرشفة جودة عالية أو معاينة سريعة صغيرة.",
            "توصية وضغط وجهان لعملة رتبة منخفضة: بنية كامنة قليلة تفسر بيانات ضخمة ظاهريًا. من يرى الوحدة بينهما فهم قلب الجبر الخطي التطبيقي لا تقنيتين منفصلتين.",
          ],
          en: [
            "A small grayscale image generated by a mathematical pattern or a licensed real image: SVD-factor it and show rank 1, 5, 10, 20 approximations with reconstruction error and factor storage size. Decreasing-error, increasing-size curve teaches rank choice by purpose: high-quality archive or small fast preview.",
            "Recommendation and compression are two faces of low rank: few latent structures explain apparently huge data. Seeing their unity is understanding applied linear algebra's heart, not two separate techniques.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\n# صورة نمطية صغيرة: تدرج أفقي وعمودي\nimg = np.outer(np.linspace(0, 1, 8), np.linspace(1, 0, 8))\nU, s, Vt = np.linalg.svd(img, full_matrices=False)\nfor r in [1, 2, 4]:\n    approx = U[:, :r] @ np.diag(s[:r]) @ Vt[:r]\n    print(r, round(float(np.linalg.norm(img - approx)), 4))",
          explanation: {
            ar: "خطأ تقريب صورة نمطية عند رتب متعددة.",
            en: "Pattern-image approximation error at several ranks.",
          },
          expectedOutput: "1 0.0\n2 0.0\n4 0.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تسرب وتقييم متفائل",
            en: "Warning: leakage and optimistic evaluation",
          },
          body: {
            ar: "ضبط رتبة أو λ على اختبار نهائي يضخّم أداء معلنًا؛ افصل ضبطًا عن تقييم أخير.",
            en: "Tuning rank or λ on final test inflates reported performance; separate tuning from final evaluation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات بلا مصدر مشروع موثق",
          en: "Mistake: data without documented legitimate source",
        },
        body: {
          ar: "مصدر وترخيص جزء تقييم؛ بيانات خاصة أو مكشوطة مخالفة مرفوضة.",
          en: "Source and license are part of evaluation; private or violating scraped data is rejected.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نتائج بلا خط أساس",
          en: "Mistake: results without baseline",
        },
        body: {
          ar: "RMSE وحده لا يعني؛ قارن بمتوسط عام وشعبية ورتبة كاملة.",
          en: "RMSE alone means little; compare global mean, popularity, full rank.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط على اختبار نهائي",
          en: "Mistake: tuning on final test",
        },
        body: {
          ar: "تسرب يضخّم أداء؛ اضبط بتحقق وقيّم مرة أخيرة محجوبة.",
          en: "Leakage inflates performance; tune by validation, evaluate once held out.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط أساس توصية",
          en: "Exercise: recommender baseline",
        },
        prompt: {
          ar: "احسب RMSE تنبؤ بمتوسط عام 3.5 لتقييمات اختبار (5, 3, 4) خط أساسًا قبل SVD.",
          en: "Compute RMSE of global-mean 3.5 prediction for test ratings (5, 3, 4) as a pre-SVD baseline.",
        },
        requirements: {
          ar: ["بواقٍ ثلاثة.", "جذر متوسط مربعات."],
          en: ["Three residuals.", "Root mean square."],
        },
        hint: {
          ar: "مربعات 2.25 و0.25 و0.25 متوسطها 0.917.",
          en: "Squares 2.25, 0.25, 0.25 mean 0.917.",
        },
        solution: {
          language: "python",
          code: "import math\nactual = [5, 3, 4]\nrmse = math.sqrt(sum((a - 3.5) ** 2 for a in actual) / len(actual))\nprint(round(rmse, 3))",
          explanation: {
            ar: "RMSE خط أساس نحو 0.957 يجب أن يهزمه نموذج SVD.",
            en: "Baseline RMSE about 0.957 that the SVD model must beat.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حجم ضغط رتبة",
          en: "Exercise: compression rank size",
        },
        prompt: {
          ar: "صورة 1000×1000 تقريب رتبة 20: احسب أعداد تخزين عوامل ونسبة ضغط تقريبية.",
          en: "1000×1000 image, rank-20 approximation: compute factor storage numbers and approximate compression ratio.",
        },
        requirements: {
          ar: ["أعداد U وV وقيم.", "نسبة لمليون أصلي."],
          en: ["U, V, and value counts.", "Ratio to original million."],
        },
        hint: {
          ar: "20000 + 20000 + 20 مقابل 1000000.",
          en: "20000 + 20000 + 20 versus 1000000.",
        },
        solution: {
          language: "python",
          code: "stored = 1000*20 + 1000*20 + 20\nprint(stored, round(1000000 / stored, 1))",
          explanation: {
            ar: "40020 عددًا وضغط نحو 25 مرة.",
            en: "40020 numbers, about 25× compression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي توصية SVD وضغط صورة وانحدار مقارن بقلب تفكيك مصفوفات.",
      "بيانات مشروعة موثقة وتقسيم محجوب قبل ضبط شرطا تقييم صادق.",
      "خطوط أساس ومقاييس RMSE وPrecision@K ومنحنى رتبة أدلة نتائج.",
      "روبرك 100 نقطة: بيانات 15 وتوصية 25 وضغط 20 وانحدار 15 وتقييم 15 وتقرير 10.",
      "بوابات وحدات 60% ومشروع بالروبرك طريق شهادة إتمام الكورس.",
    ],
    takeawaysEn: [
      "Capstone is SVD recommendation, image compression, comparative regression with matrix-factorization heart.",
      "Legitimate documented data and held-out split before tuning are honest-evaluation conditions.",
      "Baselines, RMSE, Precision@K, and rank curve are result evidence.",
      "100-point rubric: data 15, recommender 25, compression 20, regression 15, evaluation 15, report 10.",
      "Unit gates at 60% and rubric project are the course completion-certificate path.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع جامع يثبت إتقان أدوات الكورس.",
          en: "Integrative project proving course-tool mastery.",
        },
      },
      {
        term: "Recommender system",
        termAr: "نظام توصية",
        definition: {
          ar: "ترتيب عناصر لمستخدم بعوامل كامنة وتشابه.",
          en: "Ranking items for a user by latent factors and similarity.",
        },
      },
      {
        term: "Latent factor",
        termAr: "عامل كامن",
        definition: {
          ar: "بعد خفي يفسر تقييمات أو بيانات.",
          en: "Hidden dimension explaining ratings or data.",
        },
      },
      {
        term: "Baseline",
        termAr: "خط أساس",
        definition: {
          ar: "نموذج بسيط مرجعي يجب هزيمته.",
          en: "Simple reference model that must be beaten.",
        },
      },
      {
        term: "Rubric",
        termAr: "روبرك تقييم",
        definition: {
          ar: "معايير ونقاط معلنة لحكم مشروع.",
          en: "Declared criteria and points judging a project.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nratings = np.array([[5, 3, 0], [4, 0, 2], [0, 4, 5]], dtype=float)\nU, s, Vt = np.linalg.svd(ratings, full_matrices=False)\nprint(np.round(s, 3))",
    quiz: [
      {
        questionAr: "روبرك المشروع مجموع نقاطه؟",
        questionEn: "Capstone rubric total points?",
        optionsAr: ["100 نقطة", "60 نقطة", "50 نقطة", "غير محدد"],
        optionsEn: ["100 points", "60 points", "50 points", "Unspecified"],
        answer: 0,
        explanationAr:
          "بيانات 15 وتوصية 25 وضغط 20 وانحدار 15 وتقييم 15 وتقرير 10 مجموعها 100.",
        explanationEn:
          "Data 15, recommender 25, compression 20, regression 15, evaluation 15, report 10 sum to 100.",
      },
      {
        questionAr: "ضبط رتبة SVD على اختبار نهائي يسمى؟",
        questionEn: "Tuning SVD rank on final test is called?",
        optionsAr: [
          "تحققًا سليمًا",
          "تسرب بيانات يضخّم تقييمًا",
          "خط أساس",
          "تنظيمًا",
        ],
        optionsEn: [
          "Sound validation",
          "Data leakage inflating evaluation",
          "Baseline",
          "Regularization",
        ],
        answer: 1,
        explanationAr: "اختبار يصبح جزء ضبط فلا يعود قياس تعميم صادقًا.",
        explanationEn:
          "Test becomes part of tuning, no longer honest generalization measure.",
      },
      {
        questionAr: "عوامل كامنة في توصية تمثل؟",
        questionEn: "Latent factors in recommendation represent?",
        optionsAr: [
          "أسماء مستخدمين",
          "أذواقًا وخصائص خفية تفسر تقييمات",
          "أخطاء قياس فقط",
          "رتبة كاملة",
        ],
        optionsEn: [
          "User names",
          "Hidden tastes and traits explaining ratings",
          "Measurement errors only",
          "Full rank",
        ],
        answer: 2,
        explanationAr: "أبعاد SVD منخفضة تلتقط بنية ذوق وخصائص عناصر.",
        explanationEn:
          "Low SVD dimensions capture taste structure and item traits.",
      },
      {
        questionAr: "بوابة اجتياز كل وحدة في الكورس؟",
        questionEn: "Pass gate for each course unit?",
        optionsAr: ["50%", "100%", "60%", "لا بوابات"],
        optionsEn: ["50%", "100%", "60%", "No gates"],
        answer: 3,
        explanationAr: "وحدات ثلاث ببوابة 60% لكل منها قبل شهادة إتمام.",
        explanationEn:
          "Three units with 60% gate each before completion certificate.",
      },
    ],
  },
];
