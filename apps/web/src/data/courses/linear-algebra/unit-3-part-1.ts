import type { CourseLesson } from "@/data/course-types";

export const linearAlgebraUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "eigenvalues-eigenvectors",
    titleAr:
      "القيم الذاتية (Eigenvalues) والمتجهات الذاتية (Eigenvectors): اتجاهات لا تدور",
    titleEn: "Eigenvalues and eigenvectors: directions that do not rotate",
    summaryAr:
      "المتجه الذاتي (Eigenvector) اتجاه يبقيه التحويل على خطه ممدّدًا بقيمة ذاتية (Eigenvalue) λ. تتعلّم المعادلة Av = λv، وكثير حدود الخصائص (Characteristic Polynomial)، والفضاءات الذاتية (Eigenspaces)، وتطبيقات الاستقرار والاهتزاز وترتيب الصفحات.",
    summaryEn:
      "An eigenvector is a direction a transformation keeps on its line, scaled by eigenvalue λ. You learn Av = λv, the characteristic polynomial, eigenspaces, and stability, vibration, and page-ranking applications.",
    duration: "95 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: ["الدروس السابقة: التحويلات والمحددات وتغيير الأساس."],
    prerequisitesEn: [
      "Previous lessons: transformations, determinants, and basis change.",
    ],
    objectivesAr: [
      "تعريف زوج ذاتي Av = λv بشرط v غير صفري وتفسيره هندسيًا.",
      "حساب قيم ذاتية لمصفوفة 2×2 بكثير حدود الخصائص det(A − λI) = 0.",
      "إيجاد متجهات ذاتية بحل (A − λI)v = 0 فضاءً ذاتيًا.",
      "ربط λ الصفرية بالانفراد وحاصل القيم بالمحدد ومجموعها بالأثر.",
      "تفسير كبر λ استقرارًا ونموًا في أنظمة ديناميكية وترتيب صفحات.",
    ],
    objectivesEn: [
      "Define an eigenpair Av = λv with nonzero v and interpret geometrically.",
      "Compute 2×2 eigenvalues by characteristic polynomial det(A − λI) = 0.",
      "Find eigenvectors solving (A − λI)v = 0 as an eigenspace.",
      "Link zero eigenvalue to singularity, product to determinant, sum to trace.",
      "Interpret large λ as stability and growth in dynamical systems and page ranking.",
    ],
    explanationAr: [
      "متجه ذاتي (Eigenvector) v غير صفري لمصفوفة A يحقق Av = λv: التحويل يبقيه على خطه ولا يديره، فقط يمدّده أو يقلّصه أو يعكسه بمعامل القيمة الذاتية (Eigenvalue) λ. اتجاهات ذاتية هي محاور التحويل الطبيعية؛ تدوير صرف في المستوى لا متجه ذاتي حقيقي له لأنه يدير كل اتجاه.",
      "إعادة كتابة المعادلة (A − λI)v = 0 تعني أن A − λI مفردة، فمحددها صفر: كثير حدود الخصائص (Characteristic Polynomial) det(A − λI) = 0 جذوره القيم الذاتية. لكل λ نحل نظامًا متجانسًا فنجد فضاءً ذاتيًا (Eigenspace) كل متجهاته غير الصفرية ذاتية بنفس λ.",
      "ثوابت تتحقق بها: حاصل ضرب القيم الذاتية يساوي المحدد، ومجموعها يساوي الأثر (Trace)، وقيمة صفرية تعني مصفوفة مفردة وفضاء عدم غير تافه. قيم ذاتية قد تكون مركّبة (Complex) لأزواج مترافقة حتى لمصفوفة حقيقية، وهي تدوير وتمديد معًا في قراءة أعمق.",
      "في الأنظمة الديناميكية x_{k+1} = Ax_k، أكبر قيمة ذاتية مطلقًا تحكم النمو والاستقرار: أقل من 1 اضمحلال، وأكبر من 1 انفجار. ترتيب صفحات الويب (PageRank) متجه ذاتي لمصفوفة روابط، واهتزاز مبنى وجسر أنماطه متجهات ذاتية وتردداته من قيمها.",
    ],
    explanationEn: [
      "An eigenvector v, nonzero, of matrix A satisfies Av = λv: the transformation keeps it on its line without rotating, only scaling or flipping by eigenvalue λ. Eigendirections are the transformation's natural axes; pure plane rotation has no real eigenvector because it rotates every direction.",
      "Rewriting as (A − λI)v = 0 means A − λI is singular, determinant zero: characteristic polynomial det(A − λI) = 0 whose roots are eigenvalues. For each λ we solve a homogeneous system finding an eigenspace whose nonzero vectors are all eigenvectors for that λ.",
      "Checkable invariants: product of eigenvalues equals determinant, sum equals trace, and a zero eigenvalue means singular matrix with nontrivial null space. Eigenvalues may be complex conjugate pairs even for real matrices, encoding rotation with scaling in a deeper reading.",
      "In dynamical systems x_{k+1} = Ax_k, the largest absolute eigenvalue governs growth and stability: below 1 decay, above 1 explosion. Web PageRank is an eigenvector of a link matrix; building and bridge vibration modes are eigenvectors with frequencies from eigenvalues.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: مصفوفة قطرية قيمها الذاتية على قطرها ومتجهاتها المحاور.",
            "(1) السطر الأول يستورد NumPy. (2) السطر الثاني مصفوفة قطرية تمدّد x بمعامل 2 وy بمعامل 3. (3) السطر الثالث متجه المحور الأفقي v = (1, 0). (4) السطر الرابع يطبع Av ويساوي (2, 0) أي 2v: اتجاه ثابت وقيمة ذاتية 2. (5) السطر الخامس يطبع القيمتين الذاتيتين 2 و3 على القطر. جرّب متجهًا مائلًا وستراه يدور نحو محور التمديد الأكبر.",
          ],
          en: [
            "A small example that runs immediately: a diagonal matrix whose eigenvalues sit on its diagonal, eigenvectors the axes.",
            "(1) Line one imports NumPy. (2) Line two is a diagonal matrix scaling x by 2 and y by 3. (3) Line three is horizontal axis vector v = (1, 0). (4) Line four prints Av equaling (2, 0), that is 2v: fixed direction, eigenvalue 2. (5) Line five prints eigenvalues 2 and 3 on the diagonal. Try a tilted vector and watch it rotate toward the larger-scaling axis.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.diag([2, 3]).astype(float)  # تمديد محاور\nv = np.array([1, 0], dtype=float)\nprint(A @ v)  # يساوي 2v\nprint(np.linalg.eigvals(A))",
          explanation: {
            ar: "قيم ذاتية قطرية ومتجه محور ثابت الاتجاه.",
            en: "Diagonal eigenvalues and fixed-direction axis vector.",
          },
          expectedOutput: "[2. 0.]\n[2. 3.]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الاتجاه أولًا",
            en: "Tip: direction first",
          },
          body: {
            ar: "اسأل أي اتجاهات لا تدور تحت التحويل؛ القيم الذاتية معاملات تمديدها بعدها.",
            en: "Ask which directions do not rotate under the transformation; eigenvalues are their scaling factors next.",
          },
        },
      },
      {
        title: {
          ar: "حساب زوج ذاتي لمصفوفة غير قطرية",
          en: "Computing an eigenpair for a non-diagonal matrix",
        },
        paragraphs: {
          ar: [
            "للمصفوفة [[2, 1], [1, 2]] كثير الخصائص (2 − λ)² − 1 = 0 فالقيمتان 3 و1. عند λ = 3 نحل [[−1, 1], [1, −1]]v = 0 فيكون الاتجاه (1, 1)، وعند λ = 1 الاتجاه (1, −1) عمودي عليه لأن المصفوفة متناظرة. مجموع القيم 4 أثرها وحاصل ضربهما 3 محددها تحققًا.",
            "عدديًا لا تحسب كثير الخصائص لمصفوفات كبيرة؛ خوارزميات QR التكرارية أثبت وأسرع. كثير الخصائص أداة نظرية وأحجام صغيرة، ككرامر في الحل تمامًا.",
          ],
          en: [
            "For [[2, 1], [1, 2]] characteristic polynomial (2 − λ)² − 1 = 0 gives eigenvalues 3 and 1. At λ = 3 solving [[−1, 1], [1, −1]]v = 0 gives direction (1, 1); at λ = 1 direction (1, −1), perpendicular since the matrix is symmetric. Sum 4 is trace, product 3 determinant, as checks.",
            "Numerically never compute characteristic polynomials for large matrices; iterative QR algorithms are stabler and faster. The characteristic polynomial is a theory and small-size tool, exactly like Cramer for solving.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[2, 1], [1, 2]], dtype=float)\nvals, vecs = np.linalg.eig(A)\nprint(vals)\nprint(np.round(vecs, 3))",
          explanation: {
            ar: "قيم ومتجهات ذاتية لمصفوفة متناظرة.",
            en: "Eigenvalues and eigenvectors of a symmetric matrix.",
          },
          expectedOutput: "[3. 1.]\n[[ 0.707 -0.707]\n [ 0.707  0.707]]",
        },
        table: {
          title: {
            ar: "قرار: ماذا تعني قيمة ذاتية؟",
            en: "Decision: what does an eigenvalue mean?",
          },
          headers: {
            ar: ["λ", "الأثر على الاتجاه", "في نظام ديناميكي"],
            en: ["λ", "Effect on direction", "In dynamical system"],
          },
          rows: [
            {
              cellsAr: ["λ = 3", "تمديد ثلاث مرات", "نمو سريع"],
              cellsEn: ["λ = 3", "Triple scaling", "Fast growth"],
            },
            {
              cellsAr: ["λ = 0.5", "تقليص للنصف", "اضمحلال مستقر"],
              cellsEn: ["λ = 0.5", "Halving", "Stable decay"],
            },
            {
              cellsAr: ["λ = 0", "انهيار لصفر", "اتجاه يختفي فورًا"],
              cellsEn: [
                "λ = 0",
                "Collapse to zero",
                "Direction vanishes immediately",
              ],
            },
            {
              cellsAr: ["λ = −1", "عكس بلا تمديد", "تذبذب ثابت"],
              cellsEn: [
                "λ = −1",
                "Flip without scaling",
                "Persistent oscillation",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: متجه ذاتي بلا طول محدد",
            en: "Note: eigenvector length is free",
          },
          body: {
            ar: "أي مضاعف غير صفري لمتجه ذاتي متجه ذاتي بنفس λ؛ الاتجاه هو الجوهر لا الطول.",
            en: "Any nonzero multiple of an eigenvector is an eigenvector with same λ; direction is the essence, not length.",
          },
        },
      },
      {
        title: {
          ar: "استقرار ونمو وترتيب صفحات",
          en: "Stability, growth, and page ranking",
        },
        paragraphs: {
          ar: [
            "نظام x_{k+1} = Ax_k يطبّق التحويل مرارًا؛ مركّبة كل اتجاه ذاتي تتضاعف بـλ كل خطوة، فالأكبر مطلقًا يهيمن أخيرًا. مصفوفة قيمها 0.9 و0.5 نظامها يضمحل، وقيمة 1.1 تعني نموًا أسيًا يجب كبحه في تصميم تحكم أو نموذج سكان.",
            "ترتيب الصفحات (PageRank) يبحث عن متجه أهمية ثابت تحت انتشار روابط الويب: متجه ذاتي بقيمة 1 لمصفوفة انتقال احتمالية. فكرة الاتجاه الثابت نفسها من هندسة بسيطة إلى ترتيب مليارات الصفحات.",
          ],
          en: [
            "System x_{k+1} = Ax_k applies the transformation repeatedly; each eigendirection component multiplies by λ each step, so largest absolute dominates eventually. Eigenvalues 0.9 and 0.5 decay; 1.1 means exponential growth to restrain in control design or population models.",
            "PageRank seeks an importance vector fixed under web-link diffusion: an eigenvector with eigenvalue 1 of a probability transition matrix. The same fixed-direction idea from simple geometry to ranking billions of pages.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.diag([0.9, 0.5])\nx = np.array([10, 10], dtype=float)\nfor _ in range(5):\n    x = A @ x\nprint(np.round(x, 3))",
          explanation: {
            ar: "اضمحلال نظام ديناميكي قيمتاه أقل من واحد.",
            en: "Decay of a dynamical system with eigenvalues below one.",
          },
          expectedOutput: "[5.905 0.312]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قيم مركّبة ليست خطأ",
            en: "Warning: complex eigenvalues are not an error",
          },
          body: {
            ar: "مصفوفة حقيقية قد قيمها مركّبة مترافقة تعني تدويرًا وتمديدًا؛ لا تتجاهلها.",
            en: "A real matrix may have complex conjugate eigenvalues meaning rotation with scaling; do not discard them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متجه صفري ذاتي",
          en: "Mistake: zero vector as eigenvector",
        },
        body: {
          ar: "الصفر يحقق المعادلة لأي λ فاستُبعد تعريفًا؛ الاتجاه يحتاج متجهًا غير صفري.",
          en: "Zero satisfies the equation for any λ, excluded by definition; direction needs a nonzero vector.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل مصفوفة لها قيم حقيقية",
          en: "Mistake: every matrix has real eigenvalues",
        },
        body: {
          ar: "تدوير المستوى قيمه مركّبة؛ الحقيقية مضمونة للمتناظرة خاصة.",
          en: "Plane rotation has complex eigenvalues; real ones are guaranteed especially for symmetric matrices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كثير خصائص لمصفوفة ضخمة عدديًا",
          en: "Mistake: characteristic polynomial for huge matrices numerically",
        },
        body: {
          ar: "غير مستقر عدديًا؛ خوارزميات QR التكرارية أداة الإنتاج.",
          en: "Numerically unstable; iterative QR algorithms are the production tool.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قيم مصفوفة مثلثية",
          en: "Exercise: triangular matrix eigenvalues",
        },
        prompt: {
          ar: "ما قيمتا [[4, 7], [0, 2]] الذاتيتان دون حساب طويل؟ تحقق بالأثر والمحدد.",
          en: "What are eigenvalues of [[4, 7], [0, 2]] without long computation? Verify by trace and determinant.",
        },
        requirements: {
          ar: ["قيم من القطر.", "تحقق مجموع وحاصل."],
          en: ["Values from diagonal.", "Sum and product checks."],
        },
        hint: {
          ar: "مثلثية قيمها عناصر قطرها.",
          en: "Triangular eigenvalues are diagonal entries.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[4, 7], [0, 2]], dtype=float)\nprint(np.linalg.eigvals(A), np.trace(A), np.linalg.det(A))",
          explanation: {
            ar: "القيمتان 4 و2 مجموعهما 6 الأثر وحاصل ضربهما 8 المحدد.",
            en: "Eigenvalues 4 and 2, sum 6 trace, product 8 determinant.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: متجه ذاتي لاتجاه مائل",
          en: "Exercise: eigenvector for a tilted direction",
        },
        prompt: {
          ar: "تحقق أن (1, 1) متجه ذاتي لـ[[2, 1], [1, 2]] واذكر قيمته.",
          en: "Verify (1, 1) is an eigenvector of [[2, 1], [1, 2]] and state its eigenvalue.",
        },
        requirements: {
          ar: ["حساب Av.", "مقارنة بـλv."],
          en: ["Compute Av.", "Compare with λv."],
        },
        hint: {
          ar: "Av = (3, 3) أي 3v.",
          en: "Av = (3, 3), that is 3v.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[2, 1], [1, 2]], dtype=float)\nv = np.array([1, 1], dtype=float)\nprint(A @ v)",
          explanation: {
            ar: "الناتج 3v فالقيمة الذاتية 3.",
            en: "Result 3v, so eigenvalue is 3.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتجه الذاتي اتجاه لا يدور: Av = λv وv غير صفري.",
      "القيم الذاتية جذور det(A − λI) = 0 نظريًا وللأحجام الصغيرة.",
      "مجموع القيم الأثر وحاصل ضربها المحدد وصفرها انفراد.",
      "فضاء ذاتي لكل λ حلول (A − λI)v = 0.",
      "أكبر λ مطلقًا يحكم نمو الأنظمة الديناميكية واستقرارها.",
    ],
    takeawaysEn: [
      "Eigenvector is a non-rotating direction: Av = λv, v nonzero.",
      "Eigenvalues are roots of det(A − λI) = 0 theoretically and for small sizes.",
      "Eigenvalue sum is trace, product determinant, zero means singularity.",
      "Eigenspace for each λ solves (A − λI)v = 0.",
      "Largest absolute λ governs dynamical growth and stability.",
    ],
    glossary: [
      {
        term: "Eigenvalue",
        termAr: "القيمة الذاتية",
        definition: {
          ar: "معامل تمديد اتجاه ذاتي λ.",
          en: "Scaling factor λ of an eigendirection.",
        },
      },
      {
        term: "Eigenvector",
        termAr: "المتجه الذاتي",
        definition: {
          ar: "اتجاه غير صفري يحقق Av = λv.",
          en: "Nonzero direction satisfying Av = λv.",
        },
      },
      {
        term: "Characteristic polynomial",
        termAr: "كثير حدود الخصائص",
        definition: {
          ar: "det(A − λI) جذوره القيم الذاتية.",
          en: "det(A − λI), whose roots are eigenvalues.",
        },
      },
      {
        term: "Eigenspace",
        termAr: "الفضاء الذاتي",
        definition: {
          ar: "كل متجهات قيمة ذاتية واحدة مع الصفر.",
          en: "All eigenvectors of one eigenvalue plus zero.",
        },
      },
      {
        term: "PageRank",
        termAr: "ترتيب الصفحات",
        definition: {
          ar: "أهمية صفحات كمتجه ذاتي لمصفوفة روابط.",
          en: "Page importance as link-matrix eigenvector.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[2, 1], [1, 2]], dtype=float)\nprint(np.linalg.eigvals(A))",
    quiz: [
      {
        questionAr: "Av = 5v مع v غير صفري. القيمة الذاتية؟",
        questionEn: "Av = 5v with nonzero v. Eigenvalue?",
        optionsAr: ["5", "v", "0", "لا توجد"],
        optionsEn: ["5", "v", "0", "None"],
        answer: 0,
        explanationAr: "معامل تمديد الاتجاه الثابت هو λ = 5.",
        explanationEn: "Fixed-direction scaling factor is λ = 5.",
      },
      {
        questionAr: "قيمتا مصفوفة 3 و−2. محددها وأثرها؟",
        questionEn: "Eigenvalues 3 and −2. Determinant and trace?",
        optionsAr: [
          "محدد 1 وأثر −6",
          "محدد −6 وأثر 1",
          "محدد 5 وأثر 1",
          "محدد −6 وأثر 5",
        ],
        optionsEn: [
          "Det 1, trace −6",
          "Det −6, trace 1",
          "Det 5, trace 1",
          "Det −6, trace 5",
        ],
        answer: 1,
        explanationAr: "الحاصل −6 محدد والمجموع 1 أثر.",
        explanationEn: "Product −6 determinant, sum 1 trace.",
      },
      {
        questionAr: "قيمة ذاتية صفرية تعني؟",
        questionEn: "A zero eigenvalue means?",
        optionsAr: [
          "مصفوفة وحدة",
          "مصفوفة مفردة بلا معكوس",
          "تدويرًا",
          "قيمًا مركّبة",
        ],
        optionsEn: [
          "Identity matrix",
          "Singular matrix, no inverse",
          "Rotation",
          "Complex values",
        ],
        answer: 2,
        explanationAr: "اتجاه ينهار لصفر فالمحدد صفر ولا معكوس.",
        explanationEn:
          "A direction collapses to zero, determinant zero, no inverse.",
      },
      {
        questionAr: "نظام ديناميكي أكبر قيمه مطلقًا 0.8. مصيره؟",
        questionEn:
          "Dynamical system largest absolute eigenvalue 0.8. Its fate?",
        optionsAr: ["نمو أسي", "ثبات تام", "اضمحلال نحو الصفر", "انفجار فوري"],
        optionsEn: [
          "Exponential growth",
          "Exact constancy",
          "Decay toward zero",
          "Immediate explosion",
        ],
        answer: 3,
        explanationAr: "كل خطوة تقليص بمعامل أقل من واحد فيضمحل.",
        explanationEn: "Each step shrinks by factor below one, decaying.",
      },
    ],
  },
  {
    slug: "diagonalization-powers",
    titleAr: "القطرنة (Diagonalization) وقوى المصفوفات: حساب A^k بلا ضرب متكرر",
    titleEn:
      "Diagonalization and matrix powers: computing A^k without repeated multiplication",
    summaryAr:
      "القطرنة (Diagonalization) كتابة A = PDP⁻¹ بأساس متجهات ذاتية فتصبح القوى A^k = PD^kP⁻¹ سهلة. تتعلّم شرط القابلية للقطرنة، وتطبيقات سلاسل ماركوف (Markov Chains) والمعادلات التفاضلية، وحدود المصفوفات المعيبة (Defective).",
    summaryEn:
      "Diagonalization writes A = PDP⁻¹ in an eigenvector basis, making powers A^k = PD^kP⁻¹ easy. You learn diagonalizability conditions, Markov chain and differential-equation applications, and defective-matrix limits.",
    duration: "90 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: ["الدرس السابق: القيم والمتجهات الذاتية وتغيير الأساس."],
    prerequisitesEn: [
      "Previous lesson: eigenvalues, eigenvectors, and basis change.",
    ],
    objectivesAr: [
      "بناء قطرنة A = PDP⁻¹ من متجهات ذاتية أعمدة P وقيم قطر D.",
      "حساب قوى A^k بصيغة PD^kP⁻¹ وتفسير هيمنة أكبر قيمة.",
      "فحص قابلية قطرنة: متجهات ذاتية مستقلة بعدد البعد.",
      "تحليل سلسلة ماركوف (Markov Chain) وحالتها المستقرة (Steady State).",
      "تمييز مصفوفة معيبة (Defective) ناقصة المتجهات الذاتية وبدائلها.",
    ],
    objectivesEn: [
      "Build diagonalization A = PDP⁻¹ from eigenvector columns P and eigenvalue diagonal D.",
      "Compute powers A^k by PD^kP⁻¹ and interpret largest-eigenvalue dominance.",
      "Check diagonalizability: independent eigenvectors equal to dimension.",
      "Analyze a Markov chain and its steady state.",
      "Recognize a defective matrix lacking eigenvectors and its alternatives.",
    ],
    explanationAr: [
      "إن امتلكت A متجهات ذاتية مستقلة بعدد بعدها، فهي قابلة للقطرنة (Diagonalizable): A = PDP⁻¹ حيث أعمدة P المتجهات الذاتية وقطر D قيمها. هي صيغة التشابه بأساس ذاتي، وفيه التحويل تمديدات محاور مستقلة لا اقتران بينها.",
      "قوى المصفوفة تصبح سهلة: A^k = PD^kP⁻¹ لأن P⁻¹P تلغي في المنتصف، وD^k رفع كل قطر لقوة k. نظام ديناميكي بعد k خطوة يُقرأ مركّبات ذاتية كل منها λ^k، فالأكبر مطلقًا يهيمن والباقي يذبل نسبيًا، وهو تفسير تقارب سلاسل ماركوف وانتشار الحرارة.",
      "سلسلة ماركوف (Markov Chain) مصفوفة انتقال أعمدتها احتمالات مجموعها واحد، وقيمتها الذاتية الكبرى 1 ومتجهها الحالة المستقرة (Steady State) توزيع لا يتغير بالانتقال. بقية القيم أقل من واحد مطلقًا في سلاسل منتظمة فتضمحل آثار البداية ويستقر التوزيع.",
      "مصفوفة معيبة (Defective Matrix) كـ[[1, 1], [0, 1]] قيمتها 1 مكررة لكن متجهها الذاتي اتجاه واحد فقط فلا قطرنة. بدائلها صورة جوردان (Jordan Form) نظريًا وخوارزميات عددية مستقرة عمليًا؛ نقص المتجهات ليس فشل حساب بل بنية تحويل قصّية.",
    ],
    explanationEn: [
      "If A has independent eigenvectors equal to its dimension, it is diagonalizable: A = PDP⁻¹ with P's columns eigenvectors and D's diagonal eigenvalues. It is similarity in an eigenbasis, where transformation is independent axis scalings with no coupling.",
      "Matrix powers become easy: A^k = PD^kP⁻¹ since P⁻¹P cancels in the middle, and D^k raises each diagonal to k. A dynamical system after k steps reads as eigencomponents each λ^k; largest absolute dominates, others fade relatively, explaining Markov convergence and heat diffusion.",
      "A Markov chain transition matrix has probability columns summing to one; its largest eigenvalue is 1 with steady-state eigenvector, a distribution unchanged by transition. Other eigenvalues are below one in absolute value for regular chains, so initial effects decay and distribution settles.",
      "A defective matrix like [[1, 1], [0, 1]] has repeated eigenvalue 1 but only one eigendirection, so no diagonalization. Alternatives are Jordan form theoretically and stable numerical algorithms practically; missing eigenvectors are shear structure, not computation failure.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: قوة مصفوفة قطرية برفع قطرها فقط.",
            "(1) السطر الأول يستورد NumPy. (2) السطر الثاني مصفوفة قطرية قيمها 2 و3. (3) السطر الثالث قوتها الخامسة برفع كل قطر لأس 5: 32 و243، بلا ضرب مصفوفات متكرر. (4) السطر الرابع يطبع القوة القطرية. القطرنة تنقل سهولة هذه العملية لأي مصفوفة قابلة لها.",
          ],
          en: [
            "A small example that runs immediately: power of a diagonal matrix by raising only its diagonal.",
            "(1) Line one imports NumPy. (2) Line two is a diagonal matrix with values 2 and 3. (3) Line three is its fifth power raising each diagonal to 5: 32 and 243, no repeated matrix multiplication. (4) Line four prints the diagonal power. Diagonalization transfers this ease to any diagonalizable matrix.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nD = np.diag([2, 3]).astype(float)  # قيم ذاتية على القطر\nD5 = np.diag([2**5, 3**5]).astype(float)\nprint(D5)",
          explanation: {
            ar: "قوة مصفوفة قطرية برفع عناصر قطرها.",
            en: "Diagonal matrix power by raising diagonal entries.",
          },
          expectedOutput: "[[ 32.   0.]\n [  0. 243.]]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فك الاقتران أولًا",
            en: "Tip: decouple first",
          },
          body: {
            ar: "أساس ذاتي يفك اقتران الاتجاهات؛ بعدها كل اتجاه مسألة عددية مستقلة.",
            en: "An eigenbasis decouples directions; afterward each direction is an independent scalar problem.",
          },
        },
      },
      {
        title: {
          ar: "قطرنة مصفوفة متناظرة وقوتها",
          en: "Diagonalizing a symmetric matrix and its power",
        },
        paragraphs: {
          ar: [
            "للمصفوفة [[2, 1], [1, 2]] قيمتان 3 و1 ومتجهان متعامدان (1, 1) و(1, −1)، فقطرنتها بأساسهما تجعل قوتها العاشرة حساب قطرين 3^10 و1 ثم عودة بالأساس. ضرب مباشر عشر مرات ممكن هنا لكنه كارثي لأبعاد وخطوات أكبر، والقطرنة تكشف الهيمنة أيضًا.",
            "قيم ذاتية متمايزة تضمن متجهات مستقلة وقطرنة، لكن التكرار لا يمنعها إن كفت المتجهات كالمتناظرة. الشرط الحقيقي عدد المتجهات المستقلة لا تمايز القيم وحده.",
          ],
          en: [
            "Matrix [[2, 1], [1, 2]] has eigenvalues 3 and 1, orthogonal eigenvectors (1, 1) and (1, −1); diagonalizing in their basis makes its tenth power two diagonal powers 3^10 and 1, then return by basis. Direct multiplication ten times works here but is disastrous for larger dimensions and steps; diagonalization also reveals dominance.",
            "Distinct eigenvalues guarantee independent eigenvectors and diagonalization, but repetition does not prevent it if eigenvectors suffice, as with symmetric matrices. The true condition is independent eigenvector count, not distinctness alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[2, 1], [1, 2]], dtype=float)\nvals, P = np.linalg.eig(A)\nD10 = np.diag(vals**10)\nA10 = P @ D10 @ np.linalg.inv(P)\nprint(np.round(A10, 1))\nprint(np.round(np.linalg.matrix_power(A, 10), 1))",
          explanation: {
            ar: "قوة عاشرة بالقطرنة ومقارنتها بالضرب المباشر.",
            en: "Tenth power by diagonalization compared with direct multiplication.",
          },
          expectedOutput:
            "[[29525. 29524.]\n [29524. 29525.]]\n[[29525. 29524.]\n [29524. 29525.]]",
        },
        table: {
          title: {
            ar: "قرار: قابلة للقطرنة؟",
            en: "Decision: diagonalizable?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Case", "Verdict", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "قيم ذاتية متمايزة كلها",
                "نعم",
                "متجهات مستقلة مضمونة",
              ],
              cellsEn: [
                "All eigenvalues distinct",
                "Yes",
                "Independent eigenvectors guaranteed",
              ],
            },
            {
              cellsAr: ["متناظرة حقيقية", "نعم دائمًا", "متجهات متعامدة كافية"],
              cellsEn: [
                "Real symmetric",
                "Always yes",
                "Enough orthogonal eigenvectors",
              ],
            },
            {
              cellsAr: ["[[1,1],[0,1]] قص", "لا: معيبة", "اتجاه ذاتي واحد فقط"],
              cellsEn: [
                "[[1,1],[0,1]] shear",
                "No: defective",
                "Only one eigendirection",
              ],
            },
            {
              cellsAr: ["قطرية أصلًا", "نعم تافهًا", "هي D نفسها"],
              cellsEn: ["Already diagonal", "Trivially yes", "It is D itself"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: P ليست وحيدة",
            en: "Note: P is not unique",
          },
          body: {
            ar: "ترتيب الأعمدة وتطويل المتجهات يغيّران P وD معًا دون تغيير A.",
            en: "Column order and eigenvector scaling change P and D together without changing A.",
          },
        },
      },
      {
        title: {
          ar: "سلسلة ماركوف وحالة مستقرة",
          en: "Markov chain and steady state",
        },
        paragraphs: {
          ar: [
            "طقس ينتقل بين مشمس وممطر بمصفوفة أعمدتها احتمالات؛ تطبيقها مرارًا على توزيع ابتدائي يقترب من توزيع مستقر لا يتغير، وهو متجه ذاتي بقيمة 1. سرعة الاقتراب تحكمها ثاني أكبر قيمة ذاتية مطلقًا: أقرب لواحد يعني ذاكرة أطول واقترابًا أبطأ.",
            "نماذج انتشار وتصنيف وانتظار تستخدم الفكرة نفسها: حالة مستقرة من متجه ذاتي، وزمن خلط من فجوة قيم ذاتية. القطرنة هنا تفسير لا مجرد حساب.",
          ],
          en: [
            "Weather transitions between sunny and rainy by a probability-column matrix; repeatedly applying it to an initial distribution approaches a steady distribution unchanged by transition, an eigenvector with eigenvalue 1. Convergence speed is governed by second-largest absolute eigenvalue: closer to one means longer memory, slower approach.",
            "Diffusion, classification, and queueing models use the same idea: steady state from an eigenvector, mixing time from eigenvalue gap. Diagonalization here is interpretation, not mere computation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nM = np.array([[0.9, 0.5], [0.1, 0.5]])\nx = np.array([1, 0], dtype=float)\nfor _ in range(30):\n    x = M @ x\nprint(np.round(x, 3))\nprint(np.round(M @ x, 3))",
          explanation: {
            ar: "تقارب سلسلة ماركوف لحالة مستقرة لا تتغير.",
            en: "Markov chain converging to an unchanged steady state.",
          },
          expectedOutput: "[0.833 0.167]\n[0.833 0.167]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قطرنة عددية لأعمدة شبه مرتبطة",
            en: "Warning: numerical diagonalization with near-dependent columns",
          },
          body: {
            ar: "P شبه مفردة تضخّم الأخطاء؛ خوارزميات شور وQR أثبت في الإنتاج.",
            en: "Near-singular P amplifies errors; Schur and QR algorithms are stabler in production.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل مصفوفة قابلة للقطرنة",
          en: "Mistake: every matrix is diagonalizable",
        },
        body: {
          ar: "المعيبة ناقصة المتجهات الذاتية كالقص [[1,1],[0,1]].",
          en: "Defective matrices lack eigenvectors, like shear [[1,1],[0,1]].",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: A^k رفع كل عنصر لقوة k",
          en: "Mistake: A^k raising each entry to k",
        },
        body: {
          ar: "القوة ضرب مصفوفات متكرر، ورفع العناصر عملية مختلفة تمامًا.",
          en: "Power is repeated matrix multiplication; entry-wise raising is entirely different.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب P وD غير متناسق",
          en: "Mistake: inconsistent P and D ordering",
        },
        body: {
          ar: "عمود P رقم i يقابل قطر D رقم i؛ خلط الترتيب يفسد القطرنة.",
          en: "P column i pairs with D diagonal i; mixing order corrupts diagonalization.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قوة بقطرنة قطرية",
          en: "Exercise: power by diagonal form",
        },
        prompt: {
          ar: "احسب قوة diag(2, −1) الأس 10 وفسّر إشارة العنصر الثاني.",
          en: "Compute diag(2, −1) to the power 10 and interpret second entry sign.",
        },
        requirements: {
          ar: ["رفع قطرين لأس 10.", "تفسير (−1)^10."],
          en: ["Raise both diagonals to 10.", "Interpret (−1)^10."],
        },
        hint: {
          ar: "2^10 = 1024 و(−1)^10 = 1.",
          en: "2^10 = 1024 and (−1)^10 = 1.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nD = np.diag([2, -1]).astype(float)\nprint(np.linalg.matrix_power(D, 10))",
          explanation: {
            ar: "قطرية (1024, 1): نمو اتجاه وتذبذب آخر عاد موجبًا بأس زوجي.",
            en: "Diagonal (1024, 1): one direction grows, oscillating other returns positive at even power.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حالة مستقرة ماركوف",
          en: "Exercise: Markov steady state",
        },
        prompt: {
          ar: "تحقق أن (5/6, 1/6) حالة مستقرة لمصفوفة [[0.9, 0.5], [0.1, 0.5]].",
          en: "Verify (5/6, 1/6) is steady state of [[0.9, 0.5], [0.1, 0.5]].",
        },
        requirements: {
          ar: ["ضرب المصفوفة في التوزيع.", "مساواة الناتج للأصل."],
          en: ["Multiply matrix by distribution.", "Equality with original."],
        },
        hint: {
          ar: "0.9×5/6 + 0.5×1/6 = 5/6.",
          en: "0.9×5/6 + 0.5×1/6 = 5/6.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nM = np.array([[0.9, 0.5], [0.1, 0.5]])\nx = np.array([5/6, 1/6])\nprint(M @ x)",
          explanation: {
            ar: "الناتج يساوي التوزيع نفسه فهو متجه ذاتي بقيمة 1.",
            en: "Result equals distribution itself: eigenvector with eigenvalue 1.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القطرنة A = PDP⁻¹ بأساس متجهات ذاتية وقطر قيم ذاتية.",
      "A^k = PD^kP⁻¹ لأن عوامل الأساس تلغي في المنتصف.",
      "شرط القطرنة متجهات ذاتية مستقلة بعدد البعد.",
      "حالة ماركوف المستقرة متجه ذاتي بقيمة 1 وسرعة خلطها فجوة قيم.",
      "مصفوفة معيبة ناقصة المتجهات لا قطرنة لها.",
    ],
    takeawaysEn: [
      "Diagonalization A = PDP⁻¹ with eigenvector basis and eigenvalue diagonal.",
      "A^k = PD^kP⁻¹ because basis factors cancel in the middle.",
      "Diagonalizability requires independent eigenvectors equal to dimension.",
      "Markov steady state is eigenvalue-1 eigenvector; mixing speed is eigenvalue gap.",
      "Defective matrices lacking eigenvectors cannot diagonalize.",
    ],
    glossary: [
      {
        term: "Diagonalization",
        termAr: "القطرنة",
        definition: {
          ar: "كتابة A = PDP⁻¹ بأساس ذاتي.",
          en: "Writing A = PDP⁻¹ in an eigenbasis.",
        },
      },
      {
        term: "Diagonalizable",
        termAr: "قابلة للقطرنة",
        definition: {
          ar: "لها متجهات ذاتية مستقلة كافية.",
          en: "Has enough independent eigenvectors.",
        },
      },
      {
        term: "Markov chain",
        termAr: "سلسلة ماركوف",
        definition: {
          ar: "انتقالات احتمالية بين حالات.",
          en: "Probabilistic transitions between states.",
        },
      },
      {
        term: "Steady state",
        termAr: "الحالة المستقرة",
        definition: {
          ar: "توزيع لا يغيّره الانتقال.",
          en: "Distribution unchanged by transition.",
        },
      },
      {
        term: "Defective matrix",
        termAr: "مصفوفة معيبة",
        definition: {
          ar: "ناقصة المتجهات الذاتية فلا قطرنة.",
          en: "Lacking eigenvectors, so no diagonalization.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[2, 1], [1, 2]], dtype=float)\nprint(np.linalg.matrix_power(A, 5))",
    quiz: [
      {
        questionAr: "في A = PDP⁻¹ أعمدة P هي؟",
        questionEn: "In A = PDP⁻¹, P columns are?",
        optionsAr: ["صفوف A", "متجهات ذاتية لـA", "قيم ذاتية", "أعمدة الوحدة"],
        optionsEn: [
          "Rows of A",
          "Eigenvectors of A",
          "Eigenvalues",
          "Identity columns",
        ],
        answer: 0,
        explanationAr: "P مصفوفة تغيير أساس لأساس ذاتي أعمدته المتجهات.",
        explanationEn:
          "P changes basis to eigenbasis whose columns are eigenvectors.",
      },
      {
        questionAr: "A^k بصيغة القطرنة تساوي؟",
        questionEn: "A^k by diagonalization equals?",
        optionsAr: [
          "P^k D P⁻¹",
          "D^k فقط دائمًا",
          "PD^kP⁻¹",
          "رفع عناصر A لأس k",
        ],
        optionsEn: [
          "P^k D P⁻¹",
          "D^k only always",
          "PD^kP⁻¹",
          "Entries of A raised to k",
        ],
        answer: 1,
        explanationAr: "عوامل P⁻¹P تلغي داخليًا ويبقى قطر مرفوع بين الأساسين.",
        explanationEn:
          "Inner P⁻¹P cancels, leaving raised diagonal between bases.",
      },
      {
        questionAr: "مصفوفة [[1, 1], [0, 1]] غير قابلة للقطرنة لأن؟",
        questionEn: "Matrix [[1, 1], [0, 1]] is not diagonalizable because?",
        optionsAr: [
          "محددها صفر",
          "قيمتها مركّبة",
          "ليست مربعة",
          "اتجاه ذاتي واحد فقط فهي معيبة",
        ],
        optionsEn: [
          "Determinant zero",
          "Complex eigenvalue",
          "Not square",
          "Only one eigendirection: defective",
        ],
        answer: 2,
        explanationAr: "قيمة مكررة 1 بمتجهات مستقلة أقل من البعد.",
        explanationEn:
          "Repeated eigenvalue 1 with fewer independent eigenvectors than dimension.",
      },
      {
        questionAr: "حالة ماركوف المستقرة رياضيًا؟",
        questionEn: "Markov steady state mathematically is?",
        optionsAr: ["متجه ذاتي بقيمة 1", "فضاء عدم", "محدد صفر", "أساس متعامد"],
        optionsEn: [
          "Eigenvector with eigenvalue 1",
          "Null space",
          "Zero determinant",
          "Orthonormal basis",
        ],
        answer: 3,
        explanationAr: "توزيع لا يغيّره الانتقال: Mx = x.",
        explanationEn: "Distribution unchanged by transition: Mx = x.",
      },
    ],
  },
  {
    slug: "symmetric-matrices-spectral",
    titleAr:
      "المصفوفات المتناظرة (Symmetric Matrices) والتحليل الطيفي (Spectral): أجمل حالة ذاتية",
    titleEn:
      "Symmetric matrices and spectral decomposition: the nicest eigen case",
    summaryAr:
      "المصفوفة المتناظرة (Symmetric Matrix) Aᵀ = A قيمها الذاتية حقيقية ومتجهاتها متعامدة، فتحليلها الطيفي (Spectral Decomposition) A = QΛQᵀ بأساس متعامد معياري. تتعلّم الصيغ التربيعية (Quadratic Forms) والموجبية (Positive Definite) وتطبيقات التغاير والطاقة.",
    summaryEn:
      "A symmetric matrix Aᵀ = A has real eigenvalues and orthogonal eigenvectors; its spectral decomposition A = QΛQᵀ uses an orthonormal basis. You learn quadratic forms, positive definiteness, and covariance and energy applications.",
    duration: "90 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: [
      "الدروس السابقة: القيم الذاتية والقطرنة والتعامد المعياري.",
    ],
    prerequisitesEn: [
      "Previous lessons: eigenvalues, diagonalization, and orthonormality.",
    ],
    objectivesAr: [
      "إثبات/استخدام أن متناظرة حقيقية قيمها حقيقية ومتجهاتها لقيم مختلفة متعامدة.",
      "بناء تحليل طيفي (Spectral Decomposition) A = QΛQᵀ والتحقق منه.",
      "تفسير A مجموع إسقاطات ذاتية مرجّحة بقيمها λ q qᵀ.",
      "تصنيف صيغة تربيعية (Quadratic Form) موجبة التعريف (Positive Definite) من القيم.",
      "ربط مصفوفة تغاير (Covariance) متناظرة موجبة شبه تعريف ببيانات.",
    ],
    objectivesEn: [
      "Use that real symmetric matrices have real eigenvalues and orthogonal eigenvectors for distinct values.",
      "Build spectral decomposition A = QΛQᵀ and verify it.",
      "Interpret A as weighted sum of eigen-projections λ q qᵀ.",
      "Classify a quadratic form as positive definite from eigenvalues.",
      "Link symmetric positive-semidefinite covariance matrices to data.",
    ],
    explanationAr: [
      "المصفوفة المتناظرة (Symmetric Matrix) تحقق Aᵀ = A، وهي أجمل حالة في الجبر الخطي: قيمها الذاتية حقيقية كلها، ومتجهات قيم مختلفة متعامدة، ويمكن اختيار أساس ذاتي متعامد معياري كامل. لا معيبة متناظرة ولا قيم مركّبة؛ النظرية الطيفية (Spectral Theorem) تضمن قطرنة متعامدة دائمًا.",
      "التحليل الطيفي (Spectral Decomposition) A = QΛQᵀ حيث Q متعامدة الأعمدة وΛ قطر القيم. قراءة ثانية: A مجموع إسقاطات على اتجاهات ذاتية مرجّحة بقيمها، A = Σ λ_i q_i q_iᵀ؛ كل حد يمدّد اتجاهه بمقدار λ ويصفر عموديه. حذف حدود صغيرة λ ضغط تقريبي بوعي.",
      "الصيغة التربيعية (Quadratic Form) xᵀAx عدد يقيس طاقة أو انحناء؛ موجبة التعريف (Positive Definite) إذا كانت موجبة لكل x غير صفري، ويكافئ قيمًا ذاتية موجبة كلها. موجبة شبه تعريف (Positive Semidefinite) بقيم غير سالبة، وهي حال مصفوفات التغاير (Covariance) دائمًا لأن تباين أي تركيب لا يسالب.",
      "مصفوفات تغاير ومسافات وتشابه وطاقة فيزيائية متناظرة بطبيعتها، وتحليلها الطيفي يكشف اتجاهات تباين رئيسية وطاقة دنيا واستقرار توازن. في التحسين (Optimization)، متناظرة هسيان (Hessian) موجبة التعريف تعني قاعًا محليًا صارمًا.",
    ],
    explanationEn: [
      "A symmetric matrix satisfies Aᵀ = A and is linear algebra's nicest case: all eigenvalues real, eigenvectors for distinct values orthogonal, and a complete orthonormal eigenbasis exists. No defective symmetric matrix, no complex eigenvalues; the spectral theorem guarantees orthogonal diagonalization always.",
      "Spectral decomposition A = QΛQᵀ with Q orthonormal-columned and Λ eigenvalue diagonal. Second reading: A is a sum of eigen-direction projections weighted by eigenvalues, A = Σ λ_i q_i q_iᵀ; each term scales its direction by λ and zeros perpendicular. Dropping small-λ terms is conscious approximate compression.",
      "Quadratic form xᵀAx is a number measuring energy or curvature; positive definite if positive for every nonzero x, equivalent to all eigenvalues positive. Positive semidefinite has nonnegative eigenvalues, always true of covariance matrices since any combination's variance cannot be negative.",
      "Covariance, distance, similarity, and physical energy matrices are naturally symmetric; spectral analysis reveals principal variance directions, minimum energy, and equilibrium stability. In optimization, a positive-definite Hessian means a strict local minimum.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: مصفوفة متناظرة قيمها ومتجهاتها المتعامدة.",
            "(1) السطر الأول يستورد NumPy. (2) السطر الثاني مصفوفة متناظرة لأن عنصريها خارج القطر متساويان 1 و1. (3) السطر الثالث eigh متخصص بالمتناظرة يعيد قيمًا حقيقية ومتجهات متعامدة معيارية Q. (4) السطر الرابع يطبع القيمتين 1 و3 حقيقيتين كما تعد النظرية الطيفية. (5) السطر الخامس يفحص QᵀQ فيطبع الوحدة تأكيدًا للتعامد المعياري.",
          ],
          en: [
            "A small example that runs immediately: a symmetric matrix, its eigenvalues and orthogonal eigenvectors.",
            "(1) Line one imports NumPy. (2) Line two is symmetric since off-diagonal entries are both 1. (3) Line three: eigh, specialized for symmetric matrices, returns real eigenvalues and orthonormal eigenvectors Q. (4) Line four prints eigenvalues 1 and 3, real as spectral theorem promises. (5) Line five checks QᵀQ printing identity, confirming orthonormality.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[2, 1], [1, 2]], dtype=float)  # متناظرة: A^T = A\nvals, Q = np.linalg.eigh(A)\nprint(vals)\nprint(np.round(Q.T @ Q, 6))",
          explanation: {
            ar: "تحليل طيفي لمتناظرة بـeigh وفحص تعامد.",
            en: "Spectral analysis of a symmetric matrix by eigh with orthogonality check.",
          },
          expectedOutput: "[1. 3.]\n[[1. 0.]\n [0. 1.]]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: استخدم eigh للمتناظرة",
            en: "Tip: use eigh for symmetric matrices",
          },
          body: {
            ar: "دالة متخصصة أسرع وأثبت وتضمن قيمًا حقيقية ومتجهات متعامدة.",
            en: "A specialized function is faster, stabler, and guarantees real values and orthogonal vectors.",
          },
        },
      },
      {
        title: {
          ar: "موجبية التعريف والصيغة التربيعية",
          en: "Positive definiteness and quadratic forms",
        },
        paragraphs: {
          ar: [
            "للمصفوفة [[2, 1], [1, 2]] قيمتان 3 و1 موجبتان فهي موجبة التعريف (Positive Definite)، وصيغتها xᵀAx = 2x² + 2xy + 2y² موجبة لكل (x, y) غير صفري، وسطحها وعاء يفتح لأعلى قاعه الأصل. قيمة سالبة تعني اتجاه انحناء لأسفل ونقطة سرج (Saddle Point) في التحسين.",
            "فحص الموجبية عمليًا بمحاولات تحليل تشولسكي (Cholesky) أو قيم ذاتية؛ في نماذج غاوسية وتغاير، موجبة شبه تعريف شرط صحة رياضي لا تفضيل عددي.",
          ],
          en: [
            "Matrix [[2, 1], [1, 2]] has eigenvalues 3 and 1, both positive, so positive definite; its form xᵀAx = 2x² + 2xy + 2y² is positive for every nonzero (x, y), surface a bowl opening upward with bottom at origin. A negative eigenvalue means downward curvature direction and a saddle point in optimization.",
            "Positive definiteness is checked practically by Cholesky attempts or eigenvalues; in Gaussian and covariance models, positive semidefiniteness is a mathematical validity condition, not numerical preference.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[2, 1], [1, 2]], dtype=float)\nfor x in [np.array([1, 0.]), np.array([1, -1.]), np.array([3, 4.])]:\n    print(x @ A @ x)",
          explanation: {
            ar: "صيغة تربيعية موجبة لمتجهات مختلفة.",
            en: "Positive quadratic form for several vectors.",
          },
          expectedOutput: "2.0\n2.0\n74.0",
        },
        table: {
          title: {
            ar: "قرار: تصنيف متناظرة من قيمها",
            en: "Decision: classifying symmetric matrix by eigenvalues",
          },
          headers: {
            ar: ["القيم الذاتية", "التصنيف", "سطح الصيغة"],
            en: ["Eigenvalues", "Class", "Form surface"],
          },
          rows: [
            {
              cellsAr: ["كلها موجبة", "موجبة التعريف", "وعاء لأعلى"],
              cellsEn: ["All positive", "Positive definite", "Upward bowl"],
            },
            {
              cellsAr: [
                "غير سالبة وبعضها صفر",
                "موجبة شبه تعريف",
                "وعاء بقاع مسطح",
              ],
              cellsEn: [
                "Nonnegative, some zero",
                "Positive semidefinite",
                "Bowl with flat bottom",
              ],
            },
            {
              cellsAr: ["موجبة وسالبة", "غير محددة الإشارة", "سرج"],
              cellsEn: ["Positive and negative", "Indefinite", "Saddle"],
            },
            {
              cellsAr: ["كلها سالبة", "سالبة التعريف", "قبة لأسفل"],
              cellsEn: ["All negative", "Negative definite", "Downward dome"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تغاير دائمًا شبه موجب",
            en: "Note: covariance is always semidefinite",
          },
          body: {
            ar: "مصفوفة تغاير قيمها غير سالبة لأن تباين أي تركيب خطي لا يسالب أبدًا.",
            en: "Covariance eigenvalues are nonnegative because any linear combination's variance never goes negative.",
          },
        },
      },
      {
        title: {
          ar: "طيفي التغاير: اتجاهات تباين رئيسية",
          en: "Covariance spectrum: principal variance directions",
        },
        paragraphs: {
          ar: [
            "مصفوفة تغاير بيانات متناظرة، ومتجهها الذاتي الأكبر قيمة اتجاه أكبر تباين (اتجاه رئيسي)، وقيمته مقدار التباين عليه. هذا هو قلب تحليل المكونات الرئيسية (PCA) القادم مع SVD: تدوير محاور لاتجاهات تباين مستقلة مرتبة بالأهمية.",
            "قيم صغيرة قريبة من صفر اتجاهات شبه ثابتة في البيانات، حذفها ضغط وإزالة ضوضاء. الطيف كاملًا بصمة بنية البيانات لا مجرد أرقام.",
          ],
          en: [
            "A data covariance matrix is symmetric; its largest-eigenvalue eigenvector is the greatest-variance direction (principal direction), eigenvalue the variance amount along it. This is the heart of principal component analysis coming with SVD: rotating axes to independent variance directions ordered by importance.",
            "Small near-zero eigenvalues are near-constant data directions; dropping them compresses and denoises. The full spectrum fingerprints data structure, not mere numbers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nC = np.array([[5, 2], [2, 2]], dtype=float)\nvals, Q = np.linalg.eigh(C)\nprint(vals)\nprint(np.round(Q, 3))",
          explanation: {
            ar: "طيف مصفوفة تغاير واتجاهاتها الرئيسية.",
            en: "Spectrum of a covariance matrix and its principal directions.",
          },
          expectedOutput: "[1. 6.]\n[[ 0.447 -0.894]\n [-0.894 -0.447]]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تناظر تقريبي عدديًا",
            en: "Warning: approximate numerical symmetry",
          },
          body: {
            ar: "مصفوفة يفترض تناظرها قد تختلف بفروق تقريب؛ وسّطها مع منقولتها قبل eigh عند الحاجة.",
            en: "A supposedly symmetric matrix may differ by rounding; average it with its transpose before eigh when needed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيم مركّبة لمتناظرة حقيقية",
          en: "Mistake: complex eigenvalues for real symmetric matrix",
        },
        body: {
          ar: "النظرية الطيفية تضمن حقيقية كلها؛ المركّب يعني مصفوفة غير متناظرة أو خطأ.",
          en: "Spectral theorem guarantees all real; complex means non-symmetric matrix or error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متجهات متناظرة غير متعامدة لقيم مختلفة",
          en: "Mistake: non-orthogonal symmetric eigenvectors for distinct values",
        },
        body: {
          ar: "لقيم مختلفة التعامد مضمون؛ عدمه خطأ حساب أو ترتيب.",
          en: "For distinct values orthogonality is guaranteed; its absence is computation or ordering error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موجبة العناصر تعني موجبة التعريف",
          en: "Mistake: positive entries mean positive definite",
        },
        body: {
          ar: "الموجبية خاصية قيم ذاتية وصيغة تربيعية لا إشارات عناصر.",
          en: "Definiteness is eigenvalue and quadratic-form property, not entry signs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصنيف من القيم",
          en: "Exercise: classification from eigenvalues",
        },
        prompt: {
          ar: "متناظرة قيمها 4 و0 و−1. صنّفها واذكر سطح صيغتها التربيعية.",
          en: "Symmetric matrix eigenvalues 4, 0, −1. Classify it and state its quadratic-form surface.",
        },
        requirements: {
          ar: ["تصنيف إشارة.", "وصف سطح."],
          en: ["Sign classification.", "Surface description."],
        },
        hint: {
          ar: "موجبة وصفر وسالبة معًا.",
          en: "Positive, zero, and negative together.",
        },
        solution: {
          language: "python",
          code: "vals = [4, 0, -1]\nprint(min(vals), max(vals))",
          explanation: {
            ar: "غير محددة الإشارة بسطح سرج واتجاه مسطح صفري.",
            en: "Indefinite with saddle surface and a flat zero direction.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحليل طيفي وتحقق",
          en: "Exercise: spectral decomposition verification",
        },
        prompt: {
          ar: "حلّل [[2, 1], [1, 2]] طيفيًا وتحقق أن QΛQᵀ يعيدها.",
          en: "Spectrally decompose [[2, 1], [1, 2]] and verify QΛQᵀ returns it.",
        },
        requirements: {
          ar: ["قيم ومتجهات بـeigh.", "إعادة بناء ومقارنة."],
          en: ["Values and vectors by eigh.", "Reconstruct and compare."],
        },
        hint: {
          ar: "Λ قطرية القيمتين 1 و3 بترتيب eigh.",
          en: "Λ diagonal with 1 and 3 in eigh order.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[2, 1], [1, 2]], dtype=float)\nvals, Q = np.linalg.eigh(A)\nprint(np.round(Q @ np.diag(vals) @ Q.T, 6))",
          explanation: {
            ar: "إعادة البناء تساوي المصفوفة الأصلية.",
            en: "Reconstruction equals the original matrix.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متناظرة حقيقية قيمها حقيقية ومتجهاتها لقيم مختلفة متعامدة.",
      "تحليل طيفي A = QΛQᵀ بأساس متعامد معياري كامل دائمًا.",
      "A مجموع إسقاطات اتجاهات ذاتية مرجّحة بقيمها.",
      "موجبة التعريف تكافئ قيمًا ذاتية موجبة كلها وسطح وعاء.",
      "تغاير متناظر موجب شبه تعريف وطيفه اتجاهات تباين رئيسية.",
    ],
    takeawaysEn: [
      "Real symmetric matrices have real eigenvalues and orthogonal eigenvectors for distinct values.",
      "Spectral decomposition A = QΛQᵀ with complete orthonormal basis always.",
      "A is a sum of eigen-direction projections weighted by eigenvalues.",
      "Positive definite equals all-positive eigenvalues and a bowl surface.",
      "Covariance is symmetric positive semidefinite; its spectrum gives principal variance directions.",
    ],
    glossary: [
      {
        term: "Symmetric matrix",
        termAr: "مصفوفة متناظرة",
        definition: {
          ar: "تحقق Aᵀ = A.",
          en: "Satisfies Aᵀ = A.",
        },
      },
      {
        term: "Spectral decomposition",
        termAr: "التحليل الطيفي",
        definition: {
          ar: "A = QΛQᵀ بأساس ذاتي متعامد معياري.",
          en: "A = QΛQᵀ with orthonormal eigenbasis.",
        },
      },
      {
        term: "Quadratic form",
        termAr: "صيغة تربيعية",
        definition: {
          ar: "عدد xᵀAx يقيس طاقة أو انحناء.",
          en: "Number xᵀAx measuring energy or curvature.",
        },
      },
      {
        term: "Positive definite",
        termAr: "موجبة التعريف",
        definition: {
          ar: "صيغة موجبة لكل متجه غير صفري.",
          en: "Form positive for every nonzero vector.",
        },
      },
      {
        term: "Covariance matrix",
        termAr: "مصفوفة التغاير",
        definition: {
          ar: "تباينات وتغايرات خصائص بيانات متناظرة.",
          en: "Symmetric variances and covariances of data features.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[2, 1], [1, 2]], dtype=float)\nvals, Q = np.linalg.eigh(A)\nprint(vals)\nprint(np.round(Q @ np.diag(vals) @ Q.T, 6))",
    quiz: [
      {
        questionAr: "قيم مصفوفة متناظرة حقيقية دائمًا؟",
        questionEn: "Eigenvalues of a real symmetric matrix are always?",
        optionsAr: ["مركّبة", "حقيقية", "موجبة", "صفرية"],
        optionsEn: ["Complex", "Real", "Positive", "Zero"],
        answer: 0,
        explanationAr: "النظرية الطيفية تضمن حقيقيتها، لا إشارتها.",
        explanationEn: "Spectral theorem guarantees realness, not sign.",
      },
      {
        questionAr: "تحليل طيفي A = QΛQᵀ حيث Q؟",
        questionEn: "Spectral decomposition A = QΛQᵀ where Q is?",
        optionsAr: [
          "مثلثية",
          "أعمدتها متجهات ذاتية متعامدة معيارية",
          "قطرية",
          "مفردة",
        ],
        optionsEn: [
          "Triangular",
          "Columns orthonormal eigenvectors",
          "Diagonal",
          "Singular",
        ],
        answer: 1,
        explanationAr: "Q أساس ذاتي متعامد معياري وΛ قطر القيم.",
        explanationEn: "Q is orthonormal eigenbasis, Λ eigenvalue diagonal.",
      },
      {
        questionAr: "متناظرة قيمها 5 و2 و0. تصنيفها؟",
        questionEn: "Symmetric eigenvalues 5, 2, 0. Classification?",
        optionsAr: [
          "موجبة التعريف",
          "سالبة التعريف",
          "موجبة شبه تعريف (Semidefinite)",
          "غير محددة",
        ],
        optionsEn: [
          "Positive definite",
          "Negative definite",
          "Positive semidefinite",
          "Indefinite",
        ],
        answer: 2,
        explanationAr: "غير سالبة وبعضها صفر فشبه تعريف لا تعريف صارم.",
        explanationEn:
          "Nonnegative with a zero: semidefinite, not strict definite.",
      },
      {
        questionAr: "مصفوفة تغاير قيمها الذاتية؟",
        questionEn: "Covariance matrix eigenvalues are?",
        optionsAr: ["سالبة دائمًا", "مركّبة", "واحد دائمًا", "غير سالبة دائمًا"],
        optionsEn: [
          "Always negative",
          "Complex",
          "Always one",
          "Always nonnegative",
        ],
        answer: 3,
        explanationAr: "تباين أي تركيب لا يسالب فالطيف غير سالب.",
        explanationEn:
          "Any combination's variance is nonnegative, so spectrum is nonnegative.",
      },
    ],
  },
  {
    slug: "least-squares-regression",
    titleAr:
      "المربعات الصغرى (Least Squares) والانحدار الخطي (Linear Regression): أفضل خط عبر ضوضاء",
    titleEn: "Least squares and linear regression: the best line through noise",
    summaryAr:
      "المربعات الصغرى (Least Squares) حل تقريبي أمثل لأنظمة بلا حل دقيق، والانحدار الخطي (Linear Regression) تطبيقها الأشهر. تتعلّم مصفوفة التصميم (Design Matrix)، والبواقي (Residuals)، ومعامل التحديد R²، والتنظيم (Regularization) ضد فرط التخصيص.",
    summaryEn:
      "Least squares is the optimal approximate solution for systems with no exact solution; linear regression is its most famous application. You learn design matrix, residuals, R², and regularization against overfitting.",
    duration: "95 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: ["الدروس السابقة: الإسقاط والمعادلات الطبيعية وQR."],
    prerequisitesEn: [
      "Previous lessons: projection, normal equations, and QR.",
    ],
    objectivesAr: [
      "صياغة انحدار خطي نظامًا Ax ≈ b بمصفوفة تصميم (Design Matrix).",
      "حل مربعات صغرى (Least Squares) بمعادلات طبيعية وQR ومقارنة ثباتهما.",
      "تحليل بواقٍ (Residuals) ومعامل تحديد R² وجودة ملاءمة.",
      "تشخيص تعدد خطي (Multicollinearity) وفرط تخصيص (Overfitting).",
      "استخدام تنظيم ريدج (Ridge Regularization) لتثبيت أوزان متذبذبة.",
    ],
    objectivesEn: [
      "Formulate linear regression as Ax ≈ b with a design matrix.",
      "Solve least squares by normal equations and QR, comparing stability.",
      "Analyze residuals, R², and goodness of fit.",
      "Diagnose multicollinearity and overfitting.",
      "Use ridge regularization to stabilize oscillating weights.",
    ],
    explanationAr: [
      "بيانات واقعية نادرًا تحقق نموذجًا تمامًا؛ نظام Ax = b بمعادلات أكثر من مجاهيل (Overdetermined) غالبًا بلا حل دقيق. المربعات الصغرى (Least Squares) تختار x̂ تصغّر مجموع مربعات البواقي (Residuals) ‏||b − Ax̂||²، وهي إسقاط b على فضاء أعمدة A كما تعلّمت، بمعادلات طبيعية AᵀAx̂ = Aᵀb أو QR أثبت عدديًا.",
      "الانحدار الخطي (Linear Regression) مصفوفة تصميمه (Design Matrix) صف لكل عيّنة وعمود لكل خاصية مع عمود آحاد للحد الثابت (Intercept)، وأوزانه x̂ معاملات النموذج. خط مستقيم بمتغير واحد أبسط صورة، وخصائص كثيرة تعميمها المباشر؛ النموذج خطي في الأوزان ولو كانت الخصائص دوال غير خطية في المدخلات.",
      "جودة الملاءمة تُقرأ بالبواقي ومعامل التحديد R² نسبة تباين مفسر بالنموذج، لكن R² مرتفعًا مع خصائص كثيرة قد يكون فرط تخصيص (Overfitting) يحفظ ضوضاء التدريب ويفشل على بيانات جديدة. تقسيم تدريب واختبار (Train-Test Split) وتحقق متقاطع (Cross-Validation) حارسا الصدق.",
      "تعدد خطي (Multicollinearity) أعمدة شبه مرتبطة يجعل أوزانًا متذبذبة ضخمة متعاكسة، وتنظيم ريدج (Ridge Regularization) يضيف عقوبة λ||x||² تصغّر الأوزان وتثبّتها مقابل انحياز صغير. اختيار λ بتحقق متقاطع لا بذوق، وهو توازن انحياز وتباين (Bias-Variance Tradeoff).",
    ],
    explanationEn: [
      "Real data rarely satisfies a model exactly; an overdetermined system Ax = b with more equations than unknowns usually has no exact solution. Least squares chooses x̂ minimizing squared residuals ||b − Ax̂||², projecting b onto A's column space as learned, via normal equations AᵀAx̂ = Aᵀb or stabler QR.",
      "Linear regression's design matrix has a row per sample, column per feature, plus a ones column for intercept; weights x̂ are model coefficients. A one-variable straight line is simplest form; many features generalize directly. The model is linear in weights even if features are nonlinear functions of inputs.",
      "Fit quality reads through residuals and R², proportion of variance explained, but high R² with many features may be overfitting memorizing training noise and failing new data. Train-test split and cross-validation guard honesty.",
      "Multicollinearity, near-dependent columns, makes huge oscillating opposite weights; ridge regularization adds penalty λ||x||² shrinking and stabilizing weights for small bias. Choosing λ by cross-validation, not taste, is the bias-variance tradeoff.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: أفضل خط عبر ثلاث نقاط متناثرة بمربعات صغرى.",
            "(1) السطر الأول يستورد NumPy. (2) السطر الثاني تعليق يعرض النقاط الثلاث المتناثرة. (3) السطر الثالث مصفوفة التصميم: عمود آحاد للثابت وعمود قيم x. (4) السطر الرابع متجه قيم y الهدف. (5) السطر الخامس lstsq يحل مربعات صغرى داخليًا بـSVD مستقر ويعيد المعاملات. (6) السطر السادس يطبع ثابتًا وميلًا تقريبيين: خط y ≈ 1.167 + 0.5x أقرب خط للبيانات بمربعات البواقي.",
          ],
          en: [
            "A small example that runs immediately: best line through three scattered points by least squares.",
            "(1) Line one imports NumPy. (2) Line two comments the three scattered points. (3) Line three is the design matrix: ones column for intercept, x-values column. (4) Line four is target y-values vector. (5) Line five: lstsq solves least squares internally by stable SVD, returning coefficients. (6) Line six prints approximate intercept and slope: line y ≈ 1.167 + 0.5x, closest by squared residuals.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\n# نقاط (x, y): (0,1) و(1,2) و(2,2)\nA = np.array([[1, 0], [1, 1], [1, 2]], dtype=float)  # عمود ثابت وعمود x\nb = np.array([1, 2, 2], dtype=float)\ncoef, *_ = np.linalg.lstsq(A, b, rcond=None)\nprint(np.round(coef, 3))",
          explanation: {
            ar: "انحدار خطي بسيط بمربعات صغرى مستقرة.",
            en: "Simple linear regression by stable least squares.",
          },
          expectedOutput: "[1.167 0.5  ]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم البواقي",
            en: "Tip: plot the residuals",
          },
          body: {
            ar: "بواقٍ بنمط منحنى تعني نموذجًا ناقص الشكل، وبواقٍ عشوائية تعني ملاءمة صحية.",
            en: "Residuals with curved pattern mean wrong model shape; random residuals mean healthy fit.",
          },
        },
      },
      {
        title: {
          ar: "بواقٍ ومعامل تحديد R²",
          en: "Residuals and R²",
        },
        paragraphs: {
          ar: [
            "بواقي النموذج فروق القيم الفعلية والمتنبأ بها، ومجموع مربعاتها كمية التصغير نفسها. معامل التحديد R² يقارنها بتباين b حول متوسطه: R² = 1 − SS_res/SS_tot؛ قريب من واحد تفسير شبه كامل، وصفر لا أفضل من متوسط، وسالب أسوأ منه على بيانات اختبار.",
            "R² على تدريب وحده مضلل مع خصائص كثيرة؛ قارنه باختبار محجوب وعدد خصائص. نموذج أبسط بأداء اختبار مشابه أفضل تعميمًا وتفسيرًا وصيانة.",
          ],
          en: [
            "Model residuals are actual minus predicted values; their squared sum is the minimized quantity. R² compares it with b's variance around its mean: R² = 1 − SS_res/SS_tot; near one near-perfect explanation, zero no better than mean, negative worse on test data.",
            "Training R² alone misleads with many features; compare held-out test and feature count. A simpler model with similar test performance generalizes, explains, and maintains better.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[1, 0], [1, 1], [1, 2]], dtype=float)\nb = np.array([1, 2, 2], dtype=float)\ncoef, *_ = np.linalg.lstsq(A, b, rcond=None)\nresid = b - A @ coef\nss_res = float(resid @ resid)\nss_tot = float(((b - b.mean()) ** 2).sum())\nprint(np.round(resid, 3), round(1 - ss_res / ss_tot, 3))",
          explanation: {
            ar: "بواقي انحدار ومعامل تحديد R².",
            en: "Regression residuals and R².",
          },
          expectedOutput: "[-0.167  0.333 -0.167] 0.75",
        },
        table: {
          title: {
            ar: "قرار: تشخيص نموذج انحدار",
            en: "Decision: diagnosing a regression model",
          },
          headers: {
            ar: ["العلامة", "التشخيص", "العلاج"],
            en: ["Sign", "Diagnosis", "Remedy"],
          },
          rows: [
            {
              cellsAr: ["بواقٍ بنمط منحنى", "شكل نموذج ناقص", "خصائص غير خطية"],
              cellsEn: [
                "Curved residual pattern",
                "Wrong model shape",
                "Nonlinear features",
              ],
            },
            {
              cellsAr: [
                "R² تدريب عالٍ واختبار منخفض",
                "فرط تخصيص",
                "تنظيم وخصائص أقل",
              ],
              cellsEn: [
                "High train R², low test",
                "Overfitting",
                "Regularize, fewer features",
              ],
            },
            {
              cellsAr: ["أوزان ضخمة متعاكسة", "تعدد خطي", "ريدج أو حذف أعمدة"],
              cellsEn: [
                "Huge opposite weights",
                "Multicollinearity",
                "Ridge or drop columns",
              ],
            },
            {
              cellsAr: ["بواقٍ عشوائية صغيرة", "ملاءمة صحية", "تحقق ووثّق"],
              cellsEn: [
                "Small random residuals",
                "Healthy fit",
                "Validate and document",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ارتباط لا سببية",
            en: "Note: correlation is not causation",
          },
          body: {
            ar: "انحدار ممتاز تنبؤيًا لا يثبت أن خاصية تسبب الهدف؛ السببية تصميم تجربة لا ملاءمة.",
            en: "Excellent predictive regression does not prove a feature causes the target; causality is experiment design, not fit.",
          },
        },
      },
      {
        title: {
          ar: "تنظيم ريدج ضد التذبذب",
          en: "Ridge regularization against oscillation",
        },
        paragraphs: {
          ar: [
            "ريدج يصغّر ||b − Ax||² + λ||x||²: ملاءمة زائد عقوبة حجم أوزان. λ صغير يقترب من مربعات صغرى عادية، وكبير يقلّص الأوزان نحو صفر ونموذج أبسط. حلّه (AᵀA + λI)x = Aᵀb وإضافة λI تصلح انفراد AᵀA عدديًا أيضًا.",
            "اختيار λ بتحقق متقاطع على بيانات محجوبة، وتطبيع خصائص قبل التنظيم حتى لا تعاقب وحدات قياس كبيرة ظلمًا. التنظيم قرار تعميم لا حيلة حسابية فقط.",
          ],
          en: [
            "Ridge minimizes ||b − Ax||² + λ||x||²: fit plus weight-size penalty. Small λ approaches ordinary least squares; large shrinks weights toward zero and a simpler model. Its solution (AᵀA + λI)x = Aᵀb, and adding λI also repairs AᵀA singularity numerically.",
            "Choose λ by cross-validation on held-out data, and standardize features before regularizing so large measurement units are not unfairly penalized. Regularization is a generalization decision, not merely a computational trick.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[1, 1], [1, 1.01], [1, 0.99]], dtype=float)\nb = np.array([2, 2.1, 1.9])\nlam = 0.1\nx_ridge = np.linalg.solve(A.T @ A + lam * np.eye(2), A.T @ b)\nprint(np.round(x_ridge, 3))",
          explanation: {
            ar: "حل ريدج منظم لأعمدة شبه مرتبطة.",
            en: "Ridge-regularized solution for near-dependent columns.",
          },
          expectedOutput: "[0.975 0.993]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تسرب بيانات الاختبار",
            en: "Warning: test-data leakage",
          },
          body: {
            ar: "ضبط λ أو خصائص على اختبار نهائي يلوث تقييمه؛ احجبه حتى القرار الأخير.",
            en: "Tuning λ or features on the final test contaminates its evaluation; hold it out until the last decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حل دقيق لنظام فائض المعادلات",
          en: "Mistake: exact solution for overdetermined system",
        },
        body: {
          ar: "غالبًا لا حل دقيقًا؛ المربعات الصغرى أفضل تقريب بإسقاط.",
          en: "Usually no exact solution; least squares is best projection approximation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: R² تدريب حكم نهائي",
          en: "Mistake: training R² as final verdict",
        },
        body: {
          ar: "فرط التخصيص يرفعه ويفشل خارجيًا؛ احكم باختبار محجوب.",
          en: "Overfitting raises it and fails externally; judge by held-out test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيم دون تطبيع خصائص",
          en: "Mistake: regularizing without standardizing features",
        },
        body: {
          ar: "وحدات كبيرة تعاقب ظلمًا؛ وحّد مقاييس الخصائص أولًا.",
          en: "Large units get unfairly penalized; standardize feature scales first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انحدار يدوي بميل فقط",
          en: "Exercise: slope-only regression by hand",
        },
        prompt: {
          ar: "لنقاط (1, 2) و(2, 3) و(3, 5) خط عبر الأصل y = mx: احسب ميل مربعات صغرى.",
          en: "Points (1, 2), (2, 3), (3, 5), line through origin y = mx: compute least-squares slope.",
        },
        requirements: {
          ar: ["صيغة m = (x·y)/(x·x).", "قيمة عددية."],
          en: ["Formula m = (x·y)/(x·x).", "Numeric value."],
        },
        hint: {
          ar: "x·y = 2 + 6 + 15 وx·x = 1 + 4 + 9.",
          en: "x·y = 2 + 6 + 15, x·x = 1 + 4 + 9.",
        },
        solution: {
          language: "python",
          code: "x = [1, 2, 3]\ny = [2, 3, 5]\nprint(sum(a*b for a, b in zip(x, y)) / sum(a*a for a in x))",
          explanation: {
            ar: "الميل 23/14 ≈ 1.643 أفضل خط عبر الأصل.",
            en: "Slope 23/14 ≈ 1.643, best line through origin.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بواقٍ وحكم ملاءمة",
          en: "Exercise: residuals and fit judgment",
        },
        prompt: {
          ar: "نموذج تنبؤاته (1, 2, 3) وفعلية (1.1, 1.9, 3.2): احسب بواقيه ومجموع مربعاتها.",
          en: "Model predictions (1, 2, 3), actuals (1.1, 1.9, 3.2): compute residuals and squared sum.",
        },
        requirements: {
          ar: ["بواقٍ ثلاثة.", "مجموع مربعات."],
          en: ["Three residuals.", "Squared sum."],
        },
        hint: {
          ar: "الفروق 0.1 و−0.1 و0.2.",
          en: "Differences 0.1, −0.1, 0.2.",
        },
        solution: {
          language: "python",
          code: "pred = [1, 2, 3]\nactual = [1.1, 1.9, 3.2]\nresid = [a - p for a, p in zip(actual, pred)]\nprint(resid, sum(r*r for r in resid))",
          explanation: {
            ar: "بواقٍ صغيرة ومجموع مربعات 0.06 ملاءمة جيدة ظاهريًا.",
            en: "Small residuals, squared sum 0.06, apparently good fit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مربعات صغرى تصغّر مجموع مربعات البواقي إسقاطًا على فضاء أعمدة.",
      "انحدار خطي مصفوفة تصميم عيّنات في خصائص مع عمود ثابت.",
      "بواقٍ وR² اختبار جودة، واختبار محجوب حارس فرط التخصيص.",
      "تعدد خطي يذبذب الأوزان وريدج يثبّتها بعقوبة حجم.",
      "QR وSVD أثبت عدديًا من معادلات طبيعية للإنتاج.",
    ],
    takeawaysEn: [
      "Least squares minimizes squared residuals by column-space projection.",
      "Linear regression design matrix is samples by features plus intercept column.",
      "Residuals and R² test quality; held-out test guards overfitting.",
      "Multicollinearity oscillates weights; ridge stabilizes by size penalty.",
      "QR and SVD are numerically stabler than normal equations for production.",
    ],
    glossary: [
      {
        term: "Least squares",
        termAr: "المربعات الصغرى",
        definition: {
          ar: "تصغير مجموع مربعات بواقي تقريب.",
          en: "Minimizing squared approximation residuals.",
        },
      },
      {
        term: "Design matrix",
        termAr: "مصفوفة التصميم",
        definition: {
          ar: "عيّنات في خصائص مع عمود ثابت.",
          en: "Samples by features with intercept column.",
        },
      },
      {
        term: "Residual",
        termAr: "الباقي",
        definition: {
          ar: "فرق قيمة فعلية ومتنبأ بها.",
          en: "Difference of actual and predicted values.",
        },
      },
      {
        term: "Overfitting",
        termAr: "فرط التخصيص",
        definition: {
          ar: "حفظ ضوضاء تدريب وفشل على جديد.",
          en: "Memorizing training noise, failing new data.",
        },
      },
      {
        term: "Ridge regularization",
        termAr: "تنظيم ريدج",
        definition: {
          ar: "عقوبة λ||x||² تثبّت الأوزان.",
          en: "Penalty λ||x||² stabilizing weights.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[1, 0], [1, 1], [1, 2]], dtype=float)\nb = np.array([1, 2, 2], dtype=float)\nprint(np.linalg.lstsq(A, b, rcond=None)[0])",
    quiz: [
      {
        questionAr: "مربعات صغرى تصغّر؟",
        questionEn: "Least squares minimizes?",
        optionsAr: [
          "مجموع البواقي",
          "مجموع مربعات البواقي ||b − Ax||²",
          "عدد الخصائص",
          "أكبر باقٍ فقط",
        ],
        optionsEn: [
          "Sum of residuals",
          "Squared residuals ||b − Ax||²",
          "Feature count",
          "Largest residual only",
        ],
        answer: 0,
        explanationAr: "إسقاط على فضاء أعمدة يصغّر مسافة مربعة كلية.",
        explanationEn:
          "Column-space projection minimizes total squared distance.",
      },
      {
        questionAr: "عمود آحاد في مصفوفة تصميم يمثل؟",
        questionEn: "Ones column in design matrix represents?",
        optionsAr: ["خاصية صفرية", "الحد الثابت (Intercept)", "هدفًا", "ضوضاء"],
        optionsEn: ["Zero feature", "Intercept", "Target", "Noise"],
        answer: 1,
        explanationAr: "وزنه ثابت النموذج عند صفر الخصائص.",
        explanationEn: "Its weight is model constant at zero features.",
      },
      {
        questionAr: "R² تدريب 0.99 واختبار 0.40 يعني غالبًا؟",
        questionEn: "Train R² 0.99, test 0.40 usually means?",
        optionsAr: [
          "نموذج ممتاز",
          "فرط تخصيص (Overfitting)",
          "بيانات قليلة الخصائص",
          "حساب خاطئ حتمًا",
        ],
        optionsEn: [
          "Excellent model",
          "Overfitting",
          "Too few features",
          "Necessarily wrong computation",
        ],
        answer: 2,
        explanationAr: "حفظ تدريب وفشل تعميم علامة فرط تخصيص كلاسيكية.",
        explanationEn:
          "Memorizing training, failing generalization: classic overfitting sign.",
      },
      {
        questionAr: "تنظيم ريدج يضيف للهدف؟",
        questionEn: "Ridge regularization adds to objective?",
        optionsAr: [
          "λ||x||² عقوبة حجم أوزان",
          "خصائص جديدة",
          "بواقٍ أكبر",
          "ثابتًا فقط",
        ],
        optionsEn: [
          "λ||x||² weight-size penalty",
          "New features",
          "Larger residuals",
          "Intercept only",
        ],
        answer: 3,
        explanationAr: "عقوبة تقلّص أوزانًا متذبذبة مقابل انحياز صغير.",
        explanationEn: "Penalty shrinks oscillating weights for small bias.",
      },
    ],
  },
];
