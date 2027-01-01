import type { CourseLesson } from "@/data/course-types";

export const linearAlgebraUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "vector-spaces-subspaces",
    titleAr:
      "الفضاءات المتجهية (Vector Spaces) والفضاءات الجزئية (Subspaces): أين تعيش المتجهات؟",
    titleEn: "Vector spaces and subspaces: where do vectors live?",
    summaryAr:
      "الفضاء المتجهي (Vector Space) مجموعة مغلقة تحت الجمع والضرب القياسي، والفضاء الجزئي (Subspace) جزء منها يرث البنية. تتعلّم شروط الإغلاق (Closure)، واختبار الفضاء الجزئي، وأمثلة من خطوط ومستويات عبر الأصل وفضاءات دوال وبيانات.",
    summaryEn:
      "A vector space is a set closed under addition and scalar multiplication; a subspace inherits the structure. You learn closure conditions, the subspace test, and examples from lines and planes through the origin to function and data spaces.",
    duration: "85 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/subspaces.html",
    prerequisitesAr: ["الوحدة الأولى: المتجهات والتركيب الخطي والأنظمة."],
    prerequisitesEn: ["Unit one: vectors, linear combinations, and systems."],
    objectivesAr: [
      "تعريف الفضاء المتجهي (Vector Space) بشروط الإغلاق والمتجه الصفري.",
      "اختبار فضاء جزئي (Subspace) بثلاثة فحوص: صفر وجمع وضرب قياسي.",
      "تمييز خط أو مستوى عبر الأصل فضاءً جزئيًا من خط مزاح ليس كذلك.",
      "قراءة فضاء العدم (Null Space) وفضاء الأعمدة (Column Space) فضاءين جزئيين.",
      "تمثيل دوال وإشارات كمتجهات في فضاءات أوسع من R^n.",
    ],
    objectivesEn: [
      "Define a vector space by closure and the zero vector.",
      "Test a subspace with three checks: zero, addition, scalar multiplication.",
      "Distinguish a line/plane through the origin as subspace from a shifted line that is not.",
      "Read null space and column space as subspaces.",
      "Represent functions and signals as vectors in spaces wider than R^n.",
    ],
    explanationAr: [
      "الفضاء المتجهي (Vector Space) مجموعة عناصر تسمى متجهات يمكن جمعها وضربها في أعداد قياسية دون الخروج منها، مع متجه صفري ومعكوس جمعي وقوانين مألوفة كالتجميع والتوزيع. R² مستوى كل أزواج الأعداد، وR³ فضاء الثلاثيات، وR^n تعميمهما. الفكرة تجريدية لكنها توحّد: أسهم، وصفوف بيانات، ودوال، وإشارات، كلها متجهات في فضاءاتها.",
      "الفضاء الجزئي (Subspace) جزء من فضاء متجهي هو نفسه فضاء متجهي بنفس العمليات. اختباره ثلاثي: يحتوي المتجه الصفري، ومغلق تحت الجمع (Closure under Addition)، ومغلق تحت الضرب القياسي (Closure under Scalar Multiplication). خط عبر الأصل في المستوى فضاء جزئي، أما خط مزاح لا يمر بالأصل فليس كذلك لأنه يفتقد الصفر وينكسر إغلاقه.",
      "فضاءان جزئيان يحكمان حل الأنظمة: فضاء الأعمدة (Column Space) كل تراكيب أعمدة A الخطية، أي كل b قابلة للحل، وفضاء العدم (Null Space) كل x تحقق Ax = 0، أي اتجاهات لا يراها التحويل. كلاهما فضاء جزئي بفحص الإغلاق نفسه، ودرسهما المفصل بعد درس الأساس.",
      "الدوال أيضًا متجهات: مجموع دالتين دالة، وضرب دالة في عدد دالة، والدالة الصفرية صفر هذا الفضاء. لهذا تعمل طرق الجبر الخطي في معالجة الإشارات وتقريب الدوال والتعلم العميق حيث التمثيلات (Embeddings) نقاط في فضاءات عالية الأبعاد تُقاس مسافاتها وتشابهاتها.",
    ],
    explanationEn: [
      "A vector space is a set of elements called vectors that can be added and scaled without leaving the set, with a zero vector, additive inverses, and familiar laws like associativity and distribution. R² is the plane of all number pairs, R³ triples, R^n their generalization. The abstraction unifies arrows, data rows, functions, and signals as vectors in their spaces.",
      "A subspace is a part of a vector space that is itself a vector space under the same operations. Its test is threefold: contains the zero vector, closed under addition, closed under scalar multiplication. A line through the origin is a subspace; a shifted line missing the origin is not, lacking zero and breaking closure.",
      "Two subspaces govern solving systems: the column space, all linear combinations of A's columns, that is all solvable b; and the null space, all x with Ax = 0, directions the transformation cannot see. Both are subspaces by the same closure test, detailed after the basis lesson.",
      "Functions are vectors too: sum of two functions is a function, scaling a function is a function, and the zero function is this space's zero. Hence linear algebra methods work in signal processing, function approximation, and deep learning, where embeddings are points in high-dimensional spaces whose distances and similarities are measured.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: خط عبر الأصل وفحص إغلاقه تحت الجمع والضرب القياسي.",
            "(1) السطر الأول تعليق يعرّف الخط y = 2x المار بالأصل (0, 0). (2) السطران الثاني والثالث نقطتان على الخط تحققان y = 2x. (3) السطر الرابع يجمعهما مركّبة بمركّبة فينتج (4, 8). (4) السطر الخامس يطبع المجموع وفحص بقائه على الخط: 8 = 2×4 صحيحة، فالخط مغلق تحت الجمع. جرّب خطًا مزاحًا y = 2x + 1 وستنكسر الخاصية.",
          ],
          en: [
            "A small example that runs immediately: a line through the origin and its closure under addition and scaling.",
            "(1) Line one comments the line y = 2x through the origin (0, 0). (2) Lines two and three are two points on the line satisfying y = 2x. (3) Line four adds them component-wise giving (4, 8). (4) Line five prints the sum and checks it stays on the line: 8 = 2×4 true, so the line is closed under addition. Try a shifted line y = 2x + 1 and the property breaks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# الخط y = 2x عبر الأصل\nv = (1, 2)  # نقطة على الخط\nw = (3, 6)  # نقطة أخرى عليه\ns = (v[0] + w[0], v[1] + w[1])\nprint(s, s[1] == 2 * s[0])",
          explanation: {
            ar: "فحص إغلاق خط عبر الأصل تحت الجمع.",
            en: "Checking closure of a line through the origin under addition.",
          },
          expectedOutput: "(4, 8) True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الصفر أول فحص",
            en: "Tip: zero is the first check",
          },
          body: {
            ar: "قبل أي حساب اسأل: هل المتجه الصفري داخل المجموعة؟ إن لا، فليست فضاءً جزئيًا وانتهى الاختبار.",
            en: "Before any computation ask: is the zero vector in the set? If not, it is not a subspace and the test ends.",
          },
        },
      },
      {
        title: {
          ar: "اختبار الفضاء الجزئي بثلاثة فحوص",
          en: "The subspace test in three checks",
        },
        paragraphs: {
          ar: [
            "مجموعة حلول Ax = 0 فضاء جزئي دائمًا: الصفر حل، ومجموع حلين حل لأن A(v + w) = Av + Aw = 0، ومضاعف حل حل. أما حلول Ax = b مع b غير صفري فليست فضاءً جزئيًا لأن الصفر ليس حلًا؛ هي فضاء مزاح (Affine Space) سنقابله في المربعات الصغرى.",
            "مجموعة المتجهات ذات مركّبات موجبة ليست فضاءً جزئيًا: ضربها في −1 يخرج منها. ومجموعة متجهات طولها 1 ليست كذلك: جمع وحدتين قد يعطي طولًا مختلفًا. الإغلاق شرط صارم لا تقريبي.",
          ],
          en: [
            "Solutions of Ax = 0 always form a subspace: zero solves, sum of solutions solves since A(v + w) = Av + Aw = 0, and multiples solve. Solutions of Ax = b with nonzero b are not a subspace because zero does not solve; they form an affine space met again in least squares.",
            "Vectors with positive components are not a subspace: scaling by −1 leaves the set. Unit-length vectors are not either: adding two unit vectors can change length. Closure is a strict condition, not approximate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص إغلاق حلول x + y = 0 تحت الجمع\nv = (1, -1)\nw = (2, -2)\ns = (v[0] + w[0], v[1] + w[1])\nprint(s, s[0] + s[1] == 0)",
          explanation: {
            ar: "مجموع حلين لمعادلة متجانسة يبقى حلًا.",
            en: "Sum of two homogeneous-equation solutions stays a solution.",
          },
          expectedOutput: "(3, -3) True",
        },
        table: {
          title: {
            ar: "قرار: فضاء جزئي أم لا؟",
            en: "Decision: subspace or not?",
          },
          headers: {
            ar: ["المجموعة", "فضاء جزئي؟", "السبب"],
            en: ["Set", "Subspace?", "Reason"],
          },
          rows: [
            {
              cellsAr: ["خط عبر الأصل", "نعم", "صفر وإغلاق كامل"],
              cellsEn: ["Line through origin", "Yes", "Zero and full closure"],
            },
            {
              cellsAr: ["خط مزاح y = 2x + 1", "لا", "لا يحتوي الصفر"],
              cellsEn: ["Shifted line y = 2x + 1", "No", "Misses zero"],
            },
            {
              cellsAr: ["حلول Ax = 0", "نعم", "فضاء العدم"],
              cellsEn: ["Solutions of Ax = 0", "Yes", "Null space"],
            },
            {
              cellsAr: ["متجهات طولها 1", "لا", "الجمع يكسر الطول"],
              cellsEn: ["Unit-length vectors", "No", "Addition breaks length"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الفضاء الصفري",
            en: "Note: the zero subspace",
          },
          body: {
            ar: "المجموعة {0} وحدها فضاء جزئي تافه (Trivial Subspace) بعده صفر، والفضاء كله فضاء جزئي لنفسه.",
            en: "The set {0} alone is the trivial subspace of dimension zero, and the whole space is a subspace of itself.",
          },
        },
      },
      {
        title: {
          ar: "فضاءات الدوال والإشارات",
          en: "Function and signal spaces",
        },
        paragraphs: {
          ar: [
            "إشارة صوتية عيّناتها متجه في R^n ضخم، ومجموع إشارتين خلط صوتي، وضربها في عدد رفع صوت. فضاء الدوال المستمرة مغلق تحت العمليتين، وتقريب دالة بتركيب خطي لدوال أساسية (كثيرات حدود، جيوب) هو روح تحليل فورييه (Fourier Analysis) والانحدار.",
            "حين تسمع «فضاء التمثيل» (Embedding Space) في نماذج اللغة، فهو فضاء متجهي تعلّمته الشبكة بحيث تقترب المعاني المتشابهة هندسيًا. البنية واحدة من سهم في مستوى إلى تمثيل كلمة في ألف بعد.",
          ],
          en: [
            "An audio signal's samples are a vector in huge R^n; adding signals mixes audio, scaling raises volume. Continuous functions are closed under both operations, and approximating a function by a linear combination of basis functions (polynomials, sines) is the soul of Fourier analysis and regression.",
            "When you hear 'embedding space' in language models, it is a vector space the network learned so similar meanings sit geometrically close. One structure, from an arrow in a plane to a word embedding in a thousand dimensions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# إشارتان قصيرتان: جمع وضرب قياسي\ns1 = [0, 1, 0, -1]\ns2 = [1, 1, 1, 1]\nmix = [a + 0.5 * b for a, b in zip(s1, s2)]\nprint(mix)",
          explanation: {
            ar: "خلط إشارتين بتركيب خطي.",
            en: "Mixing two signals by a linear combination.",
          },
          expectedOutput: "[0.5, 1.5, 0.5, -0.5]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ليست كل مجموعة متجهات فضاءً",
            en: "Warning: not every set of vectors is a space",
          },
          body: {
            ar: "وجود متجهات لا يكفي؛ الإغلاق تحت العمليتين والصفر شروط لا بد من فحصها.",
            en: "Having vectors is not enough; closure under both operations and zero must be checked.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خط مزاح فضاء جزئي",
          en: "Mistake: shifted line as subspace",
        },
        body: {
          ar: "لا يمر بالأصل فيفتقد الصفر؛ هو فضاء أفيني (Affine) لا جزئي.",
          en: "It misses the origin and zero; it is affine, not a subspace.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص الجمع ونسيان الضرب القياسي",
          en: "Mistake: checking addition, forgetting scaling",
        },
        body: {
          ar: "الإغلاقان معًا شرط؛ مجموعة موجبة المركّبات تنكسر عند −1.",
          en: "Both closures are required; positive-component sets break at −1.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حلول Ax = b فضاء جزئي",
          en: "Mistake: Ax = b solutions as subspace",
        },
        body: {
          ar: "مع b غير صفري الصفر ليس حلًا؛ الفضاء الجزئي هو حلول المتجانس فقط.",
          en: "With nonzero b zero does not solve; only homogeneous solutions form a subspace.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبار فضاء جزئي",
          en: "Exercise: subspace test",
        },
        prompt: {
          ar: "هل مجموعة {(x, y): x = y} فضاء جزئي من R²؟ طبّق الفحوص الثلاثة.",
          en: "Is {(x, y): x = y} a subspace of R²? Apply the three checks.",
        },
        requirements: {
          ar: ["فحص الصفر والجمع والضرب.", "مثال عددي لكل فحص."],
          en: [
            "Check zero, addition, scaling.",
            "A numeric example per check.",
          ],
        },
        hint: {
          ar: "خط عبر الأصل بزاوية 45°.",
          en: "A line through the origin at 45°.",
        },
        solution: {
          language: "python",
          code: "v, w = (2, 2), (3, 3)\ns = (v[0] + w[0], v[1] + w[1])\nprint(s, s[0] == s[1])",
          explanation: {
            ar: "المجموع (5, 5) على الخط نفسه، وبقية الفحوص مماثلة.",
            en: "Sum (5, 5) stays on the line; other checks are similar.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مجموعة ليست فضاءً جزئيًا",
          en: "Exercise: a non-subspace set",
        },
        prompt: {
          ar: "بيّن بمثال مضاد أن {(x, y): x ≥ 0} ليست فضاءً جزئيًا.",
          en: "Show by counterexample that {(x, y): x ≥ 0} is not a subspace.",
        },
        requirements: {
          ar: ["متجه داخل المجموعة.", "عملية تخرجه منها."],
          en: ["A vector in the set.", "An operation leaving the set."],
        },
        hint: {
          ar: "اضرب (1, 0) في −1.",
          en: "Scale (1, 0) by −1.",
        },
        solution: {
          language: "python",
          code: "v = (1, 0)\nprint(tuple(-1 * x for x in v))",
          explanation: {
            ar: "(−1, 0) خارج المجموعة فانكسر إغلاق الضرب القياسي.",
            en: "(−1, 0) is outside, breaking scalar closure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفضاء المتجهي (Vector Space) مغلق تحت الجمع والضرب القياسي وفيه صفر.",
      "الفضاء الجزئي (Subspace) يختبر بالصفر وإغلاقي الجمع والضرب.",
      "خط عبر الأصل فضاء جزئي، والمزاح عنه ليس كذلك.",
      "فضاءا الأعمدة والعدم فضاءان جزئيان يحكمان حل الأنظمة.",
      "دوال وإشارات وتمثيلات متجهات في فضاءاتها الخاصة.",
    ],
    takeawaysEn: [
      "A vector space is closed under addition and scaling and contains zero.",
      "A subspace is tested by zero and both closures.",
      "A line through the origin is a subspace; a shifted one is not.",
      "Column and null spaces are subspaces governing system solving.",
      "Functions, signals, and embeddings are vectors in their own spaces.",
    ],
    glossary: [
      {
        term: "Vector space",
        termAr: "فضاء متجهي",
        definition: {
          ar: "مجموعة مغلقة تحت الجمع والضرب القياسي.",
          en: "A set closed under addition and scalar multiplication.",
        },
      },
      {
        term: "Subspace",
        termAr: "فضاء جزئي",
        definition: {
          ar: "جزء من فضاء هو نفسه فضاء بنفس العمليات.",
          en: "Part of a space that is itself a space under the same operations.",
        },
      },
      {
        term: "Closure",
        termAr: "الإغلاق",
        definition: {
          ar: "بقاء ناتج العملية داخل المجموعة.",
          en: "Operation results staying inside the set.",
        },
      },
      {
        term: "Null space",
        termAr: "فضاء العدم",
        definition: {
          ar: "كل x تحقق Ax = 0.",
          en: "All x with Ax = 0.",
        },
      },
      {
        term: "Column space",
        termAr: "فضاء الأعمدة",
        definition: {
          ar: "كل تراكيب أعمدة A الخطية.",
          en: "All linear combinations of A's columns.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# خط y = 2x: جمع وضرب قياسي يبقيان عليه\nv = (1, 2)\nprint(tuple(3 * x for x in v))",
    quiz: [
      {
        questionAr: "أي مجموعة فضاء جزئي من R²؟",
        questionEn: "Which set is a subspace of R²?",
        optionsAr: [
          "{(x, y): y = 2x}",
          "{(x, y): y = 2x + 1}",
          "{(x, y): x ≥ 0}",
          "{(x, y): x² + y² = 1}",
        ],
        optionsEn: [
          "{(x, y): y = 2x}",
          "{(x, y): y = 2x + 1}",
          "{(x, y): x ≥ 0}",
          "{(x, y): x² + y² = 1}",
        ],
        answer: 0,
        explanationAr: "خط عبر الأصل مغلق تحت العمليتين وفيه الصفر.",
        explanationEn:
          "A line through the origin, closed under both operations, containing zero.",
      },
      {
        questionAr: "لماذا حلول Ax = b مع b ≠ 0 ليست فضاءً جزئيًا؟",
        questionEn: "Why are Ax = b solutions with b ≠ 0 not a subspace?",
        optionsAr: [
          "لأنها كثيرة",
          "لأن المتجه الصفري ليس حلًا",
          "لأن A مستطيلة",
          "لأن الجمع ممنوع",
        ],
        optionsEn: [
          "Too many",
          "Zero vector is not a solution",
          "A is rectangular",
          "Addition is forbidden",
        ],
        answer: 1,
        explanationAr: "الفضاء الجزئي يجب أن يحتوي الصفر، وA·0 = 0 ≠ b.",
        explanationEn: "A subspace must contain zero, and A·0 = 0 ≠ b.",
      },
      {
        questionAr: "مجموعة متجهات طولها 1 ليست فضاءً جزئيًا لأن؟",
        questionEn: "Unit-length vectors are not a subspace because?",
        optionsAr: [
          "لا تحتوي متجهات",
          "الضرب في 2 يخرج منها وينكسر الإغلاق",
          "طولها ثابت",
          "فيها الصفر",
        ],
        optionsEn: [
          "No vectors inside",
          "Scaling by 2 leaves it, breaking closure",
          "Length is fixed",
          "It contains zero",
        ],
        answer: 2,
        explanationAr: "إغلاق الضرب القياسي يفشل فورًا عند أي مضاعف غير ±1.",
        explanationEn: "Scalar closure fails at any multiple other than ±1.",
      },
      {
        questionAr: "فضاء العدم (Null Space) لمصفوفة A هو؟",
        questionEn: "The null space of A is?",
        optionsAr: [
          "كل b القابلة للحل",
          "أعمدة A",
          "صفوف A",
          "كل x تحقق Ax = 0",
        ],
        optionsEn: [
          "All solvable b",
          "A's columns",
          "A's rows",
          "All x with Ax = 0",
        ],
        answer: 3,
        explanationAr: "اتجاهات يحوّلها A إلى الصفر، وهي فضاء جزئي.",
        explanationEn: "Directions A sends to zero, forming a subspace.",
      },
    ],
  },
  {
    slug: "linear-independence-span-basis",
    titleAr:
      "الاستقلال الخطي (Linear Independence) والامتداد (Span) والأساس (Basis): أصغر وصف كامل",
    titleEn:
      "Linear independence, span, and basis: the smallest complete description",
    summaryAr:
      "الامتداد (Span) كل ما تصله تراكيب مجموعة متجهات، والاستقلال الخطي (Linear Independence) غياب التكرار بينها، والأساس (Basis) مجموعة مستقلة تمتد للفضاء كله فتحدد البعد (Dimension). تتعلّم اختبار الاستقلال بالحذف وبناء أساس وإحداثيات متجه بالنسبة إليه.",
    summaryEn:
      "Span is everything a set's combinations reach; linear independence is absence of redundancy; a basis is an independent set spanning the whole space, fixing dimension. You learn testing independence by elimination, building a basis, and coordinates relative to it.",
    duration: "90 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/linear-independence.html",
    prerequisitesAr: ["الدرس السابق: الفضاءات الجزئية والإغلاق."],
    prerequisitesEn: ["Previous lesson: subspaces and closure."],
    objectivesAr: [
      "تعريف امتداد (Span) مجموعة متجهات فضاءً جزئيًا مولّدًا بها.",
      "اختبار الاستقلال الخطي (Linear Independence) بحل تركيب صفري أو بالمحاور.",
      "بناء أساس (Basis) لفضاء جزئي وتحديد بعده (Dimension).",
      "كتابة متجه تركيبًا وحيدًا من أساس وقراءة إحداثياته (Coordinates).",
      "ربط الاستقلال بوحدانية الحل وغياب الأعمدة الزائدة في البيانات.",
    ],
    objectivesEn: [
      "Define span of a set as the subspace it generates.",
      "Test linear independence via the zero combination or pivots.",
      "Build a basis for a subspace and state its dimension.",
      "Write a vector uniquely from a basis and read its coordinates.",
      "Link independence to unique solutions and no redundant data columns.",
    ],
    explanationAr: [
      "امتداد مجموعة متجهات (Span) هو كل تراكيبها الخطية (Linear Combinations) بكل الأوزان الممكنة، وهو دائمًا فضاء جزئي. متجه واحد غير صفري يمتد لخط عبر الأصل، ومتجهان غير متوازيين يمتدان للمستوى كله، وثلاثة متجهات في المستوى امتدادها المستوى أيضًا لكن بينها تكرار حتمي.",
      "المتجهات مستقلة خطيًا (Linearly Independent) إذا كان تركيبها الصفري الوحيد هو الأوزان الصفرية كلها؛ أي لا واحد منها تركيب من الباقين. إن وُجد تركيب صفري بأوزان غير صفرية فهي مرتبطة (Dependent) وفيها تكرار. الاختبار عمليًا: ضعها أعمدة مصفوفة واحذف؛ محور في كل عمود يعني استقلالًا.",
      "الأساس (Basis) مجموعة مستقلة خطيًا تمتد للفضاء كله: لا تكرار ولا نقص. عدد متجهات أي أساس ثابت ويسمى البعد (Dimension): المستوى بعده 2، وR^n بعده n، وخط عبر الأصل بعده 1. كل متجه في الفضاء تركيب وحيد من الأساس، وأوزانه إحداثياته (Coordinates) بالنسبة لذلك الأساس.",
      "في البيانات، عمود خاصية هو تركيب من أعمدة أخرى (كالمجموع من أجزائه) تكرار يربك النماذج الخطية ويكسر وحدانية الأوزان، وهو التعدد الخطي (Multicollinearity). اختيار أساس جيد (كالمكونات الرئيسية لاحقًا) ضغط للمعلومات دون فقدان.",
    ],
    explanationEn: [
      "The span of a set of vectors is all their linear combinations with all possible weights, always a subspace. One nonzero vector spans a line through the origin; two non-parallel vectors span the whole plane; three plane vectors also span the plane but necessarily contain redundancy.",
      "Vectors are linearly independent if their only zero combination has all-zero weights; none is a combination of the others. A zero combination with nonzero weights means dependence and redundancy. Practically: place them as matrix columns and eliminate; a pivot in every column means independence.",
      "A basis is a linearly independent set spanning the whole space: no redundancy, no shortage. Every basis has the same count, the dimension: plane 2, R^n is n, a line through origin 1. Every vector is a unique combination of the basis; its weights are its coordinates relative to that basis.",
      "In data, a feature column that is a combination of others (a total from its parts) is redundancy confusing linear models and breaking weight uniqueness: multicollinearity. Choosing a good basis, like principal components later, compresses information without loss.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: متجهان يمتدان للمستوى وكتابة متجه ثالث تركيبًا منهما.",
            "(1) السطران الأولان متجها الأساس القياسي (Standard Basis) أفقي وعمودي. (2) السطر الثالث هدفنا المتجه (3, 5). (3) السطر الرابع يركّب 3 من v و5 من w مركّبة بمركّبة. (4) السطر الخامس يطبع الناتج ومساواته للهدف: إحداثيات (3, 5) بالنسبة لهذا الأساس. جرّب أساسًا مائلًا وستتغير الإحداثيات لا المتجه.",
          ],
          en: [
            "A small example that runs immediately: two vectors spanning the plane and writing a third as their combination.",
            "(1) The first two lines are the standard basis vectors, horizontal and vertical. (2) Line three is our target vector (3, 5). (3) Line four combines 3 of v and 5 of w component-wise. (4) Line five prints the result and its equality to target: coordinates (3, 5) in this basis. Try a tilted basis and coordinates change, not the vector.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "v = (1, 0)  # اتجاه أفقي\nw = (0, 1)  # اتجاه عمودي\ntarget = (3, 5)\ncombo = (3 * v[0] + 5 * w[0], 3 * v[1] + 5 * w[1])\nprint(combo, combo == target)",
          explanation: {
            ar: "كتابة متجه تركيبًا من أساس قياسي.",
            en: "Writing a vector as a standard-basis combination.",
          },
          expectedOutput: "(3, 5) True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لا تكرار ولا نقص",
            en: "Tip: no redundancy, no shortage",
          },
          body: {
            ar: "الأساس توازن دقيق: متجه زائد تكرار، ومتجه ناقص امتداد لا يكتمل.",
            en: "A basis is exact balance: an extra vector is redundancy, a missing one leaves span incomplete.",
          },
        },
      },
      {
        title: {
          ar: "اختبار الاستقلال بالمحاور",
          en: "Testing independence by pivots",
        },
        paragraphs: {
          ar: [
            "ثلاثة متجهات في المستوى (1, 0) و(0, 1) و(1, 1) مرتبطة لأن الثالث مجموع الأولين، وتركيبها الصفري (1, 0) + (0, 1) − (1, 1) = 0 بأوزان غير صفرية. بالحذف على أعمدتها يظهر عمود بلا محور علامةَ ارتباط ومتغير حر.",
            "قاعدة سريعة: متجهات أكثر من بعد الفضاء مرتبطة حتمًا، وأقل منه لا تمتد له كله. في R³ ثلاثة متجهات مستقلة أساس، وأربعة مرتبطة دائمًا مهما اخترتها.",
          ],
          en: [
            "Three plane vectors (1, 0), (0, 1), (1, 1) are dependent because the third is the sum of the first two; their zero combination (1, 0) + (0, 1) − (1, 1) = 0 has nonzero weights. Elimination on their columns shows a pivotless column, the mark of dependence and a free variable.",
            "Quick rule: more vectors than the space's dimension are necessarily dependent; fewer cannot span it fully. In R³ three independent vectors form a basis; any four are always dependent.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[1, 0, 1], [0, 1, 1]], dtype=float)\nprint('rank:', np.linalg.matrix_rank(A))\nprint('columns:', A.shape[1])",
          explanation: {
            ar: "رتبة أقل من عدد الأعمدة تعني ارتباطًا.",
            en: "Rank below column count means dependence.",
          },
          expectedOutput: "rank: 2\ncolumns: 3",
        },
        table: {
          title: {
            ar: "قرار: مستقلة أم مرتبطة؟",
            en: "Decision: independent or dependent?",
          },
          headers: {
            ar: ["المجموعة", "الحكم", "السبب"],
            en: ["Set", "Verdict", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "(1,0) و(0,1) في المستوى",
                "مستقلة وأساس",
                "لا تكرار ويمتدان للكل",
              ],
              cellsEn: [
                "(1,0), (0,1) in plane",
                "Independent, basis",
                "No redundancy, span all",
              ],
            },
            {
              cellsAr: ["(1,0) و(2,0)", "مرتبطة", "الثاني مضاعف الأول"],
              cellsEn: ["(1,0), (2,0)", "Dependent", "Second is a multiple"],
            },
            {
              cellsAr: [
                "ثلاثة متجهات في المستوى",
                "مرتبطة حتمًا",
                "أكثر من البعد 2",
              ],
              cellsEn: [
                "Three plane vectors",
                "Necessarily dependent",
                "More than dimension 2",
              ],
            },
            {
              cellsAr: ["متجه صفري وحده", "مرتبط", "تركيب صفري بوزن غير صفري"],
              cellsEn: [
                "Zero vector alone",
                "Dependent",
                "Zero combination with nonzero weight",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: وحدانية الإحداثيات",
            en: "Note: unique coordinates",
          },
          body: {
            ar: "الاستقلال هو ما يجعل إحداثيات المتجه بالنسبة لأساس وحيدة؛ بدونه تتعدد الكتابات.",
            en: "Independence makes coordinates relative to a basis unique; without it writings multiply.",
          },
        },
      },
      {
        title: {
          ar: "أساس غير قياسي وإحداثيات مائلة",
          en: "A non-standard basis and tilted coordinates",
        },
        paragraphs: {
          ar: [
            "أساس مائل v = (1, 1) وw = (1, −1) يمتد للمستوى ومستقل، وكتابة الهدف (3, 1) تركيبًا منهما تعطي أوزانًا (2, 1) لأن 2(1,1) + 1(1,−1) = (3, 1). المتجه نفسه لم يتغير، لكن إحداثياته تغيرت بتغير الأساس؛ هذا هو جوهر تغيير الأساس في درس لاحق.",
            "اختيار أساس يوافق بنية المسألة يبسّطها: اتجاهات متماثلة في فيزياء، أو مكونات رئيسية في بيانات. الأساس القياسي مريح للبدء ونادرًا الأفضل للفهم العميق.",
          ],
          en: [
            "Tilted basis v = (1, 1), w = (1, −1) spans the plane independently; writing target (3, 1) from them gives weights (2, 1) since 2(1,1) + 1(1,−1) = (3, 1). The vector is unchanged but coordinates changed with the basis; this is the essence of change of basis later.",
            "Choosing a basis matching the problem's structure simplifies it: symmetry directions in physics, principal components in data. The standard basis is convenient to start, rarely best for deep understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nB = np.array([[1, 1], [1, -1]], dtype=float)\ntarget = np.array([3, 1], dtype=float)\ncoords = np.linalg.solve(B, target)\nprint(coords)",
          explanation: {
            ar: "إحداثيات هدف بالنسبة لأساس مائل بحل نظام.",
            en: "Coordinates of a target in a tilted basis by solving a system.",
          },
          expectedOutput: "[2. 1.]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: امتداد لا يعني أساسًا",
            en: "Warning: spanning does not mean basis",
          },
          body: {
            ar: "مجموعة تمتد للفضاء لكنها مرتبطة ليست أساسًا؛ الاستقلال شرط ثانٍ لا يقل أهمية.",
            en: "A spanning but dependent set is not a basis; independence is an equally essential second condition.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل مجموعة ممتدة أساس",
          en: "Mistake: every spanning set is a basis",
        },
        body: {
          ar: "الأساس امتداد واستقلال معًا؛ الزائد تكرار يمنع الوحدانية.",
          en: "Basis is span plus independence; excess redundancy prevents uniqueness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متجهان مختلفان يعني استقلالًا",
          en: "Mistake: two different vectors means independence",
        },
        body: {
          ar: "(1, 0) و(2, 0) مختلفان لكنهما على خط واحد فمرتبطان.",
          en: "(1, 0) and (2, 0) differ but share a line, so they are dependent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البعد عدد المتجهات في أي مجموعة",
          en: "Mistake: dimension is any set's vector count",
        },
        body: {
          ar: "البعد عدد متجهات الأساس فقط، ثابت مهما اختلف الأساس.",
          en: "Dimension is the basis vector count only, fixed across all bases.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استقلال ثلاثة متجهات",
          en: "Exercise: independence of three vectors",
        },
        prompt: {
          ar: "هل (1, 0, 0) و(0, 1, 0) و(1, 1, 0) مستقلة في R³؟ علّل بتركيب صفري أو رتبة.",
          en: "Are (1, 0, 0), (0, 1, 0), (1, 1, 0) independent in R³? Justify by zero combination or rank.",
        },
        requirements: {
          ar: ["تركيب صفري صريح أو رتبة.", "ذكر الامتداد الفعلي."],
          en: ["Explicit zero combination or rank.", "State the actual span."],
        },
        hint: {
          ar: "الثالث مجموع الأولين، والامتداد مستوى z = 0.",
          en: "Third is sum of first two; span is plane z = 0.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[1, 0, 1], [0, 1, 1], [0, 0, 0]], dtype=float)\nprint(np.linalg.matrix_rank(A))",
          explanation: {
            ar: "الرتبة 2 أقل من 3 أعمدة فهي مرتبطة وتمتد لمستوى.",
            en: "Rank 2 below 3 columns: dependent, spanning a plane.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إحداثيات بأساس مائل",
          en: "Exercise: tilted-basis coordinates",
        },
        prompt: {
          ar: "اكتب (4, 2) تركيبًا من v = (1, 1) وw = (1, −1) واذكر إحداثياته.",
          en: "Write (4, 2) as a combination of v = (1, 1), w = (1, −1) and state its coordinates.",
        },
        requirements: {
          ar: ["حل نظام الوزنين.", "تحقق بالتركيب."],
          en: ["Solve for both weights.", "Verify by combining."],
        },
        hint: {
          ar: "اجمع المعادلتين: 2a = 6.",
          en: "Add the equations: 2a = 6.",
        },
        solution: {
          language: "python",
          code: "a = 3\nb = 1\nprint((a + b, a - b))",
          explanation: {
            ar: "إحداثيات (3, 1) لأن 3v + w = (4, 2).",
            en: "Coordinates (3, 1) since 3v + w = (4, 2).",
          },
        },
      },
    ],
    takeawaysAr: [
      "الامتداد (Span) كل تراكيب مجموعة، وهو فضاء جزئي دائمًا.",
      "الاستقلال الخطي غياب تركيب صفري بأوزان غير صفرية، أي لا تكرار.",
      "الأساس (Basis) مستقل وممتد معًا، وعدده هو البعد (Dimension).",
      "إحداثيات متجه بالنسبة لأساس وحيدة وتتغير بتغير الأساس.",
      "أعمدة بيانات مرتبطة تكرار يربك النماذج الخطية.",
    ],
    takeawaysEn: [
      "Span is all combinations of a set, always a subspace.",
      "Independence is no zero combination with nonzero weights: no redundancy.",
      "A basis is independent and spanning together; its count is the dimension.",
      "Coordinates relative to a basis are unique and change with the basis.",
      "Dependent data columns are redundancy confusing linear models.",
    ],
    glossary: [
      {
        term: "Span",
        termAr: "الامتداد",
        definition: {
          ar: "كل التراكيب الخطية لمجموعة متجهات.",
          en: "All linear combinations of a set of vectors.",
        },
      },
      {
        term: "Linear independence",
        termAr: "الاستقلال الخطي",
        definition: {
          ar: "لا تركيب صفري إلا بالأوزان الصفرية.",
          en: "No zero combination except all-zero weights.",
        },
      },
      {
        term: "Basis",
        termAr: "الأساس",
        definition: {
          ar: "مجموعة مستقلة تمتد للفضاء كله.",
          en: "Independent set spanning the whole space.",
        },
      },
      {
        term: "Dimension",
        termAr: "البعد",
        definition: {
          ar: "عدد متجهات أي أساس للفضاء.",
          en: "Number of vectors in any basis of the space.",
        },
      },
      {
        term: "Coordinates",
        termAr: "الإحداثيات",
        definition: {
          ar: "أوزان متجه في تركيبه من أساس.",
          en: "Weights of a vector in its basis combination.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nB = np.array([[1, 1], [1, -1]], dtype=float)\nprint(np.linalg.solve(B, np.array([3, 1.])))",
    quiz: [
      {
        questionAr: "امتداد متجه واحد غير صفري في المستوى هو؟",
        questionEn: "Span of one nonzero plane vector is?",
        optionsAr: ["خط عبر الأصل", "المستوى كله", "نقطة واحدة", "دائرة"],
        optionsEn: [
          "Line through origin",
          "Whole plane",
          "One point",
          "A circle",
        ],
        answer: 0,
        explanationAr: "مضاعفاته القياسية كلها على خطه عبر الأصل.",
        explanationEn:
          "All its scalar multiples lie on its line through the origin.",
      },
      {
        questionAr: "متجهات (1, 0) و(0, 1) و(2, 3) في المستوى؟",
        questionEn: "Vectors (1, 0), (0, 1), (2, 3) in the plane?",
        optionsAr: [
          "مستقلة",
          "أساس",
          "مرتبطة لأن الثالث تركيب الأولين",
          "لا تمتد لشيء",
        ],
        optionsEn: [
          "Independent",
          "A basis",
          "Dependent: third combines the first two",
          "Span nothing",
        ],
        answer: 1,
        explanationAr: "2(1,0) + 3(0,1) = (2,3) تكرار صريح.",
        explanationEn: "2(1,0) + 3(0,1) = (2,3), explicit redundancy.",
      },
      {
        questionAr:
          "بعد فضاء حلول معادلة واحدة غير صفرية في R³ (مستوى عبر الأصل)؟",
        questionEn:
          "Dimension of one nonzero equation's solutions in R³ (plane through origin)?",
        optionsAr: ["3", "1", "0", "2"],
        optionsEn: ["3", "1", "0", "2"],
        answer: 2,
        explanationAr: "مستوى عبر الأصل أساسه متجهان فبعده 2.",
        explanationEn:
          "A plane through origin has a two-vector basis, dimension 2.",
      },
      {
        questionAr: "إحداثيات متجه بالنسبة لأساس وحيدة بسبب؟",
        questionEn: "Coordinates in a basis are unique because of?",
        optionsAr: [
          "الامتداد وحده",
          "الاستقلال الخطي للأساس",
          "كبر الأعداد",
          "المنقولة",
        ],
        optionsEn: [
          "Span alone",
          "Basis linear independence",
          "Large numbers",
          "Transpose",
        ],
        answer: 3,
        explanationAr: "ارتباط الأساس كان سيعطي كتابات متعددة لنفس المتجه.",
        explanationEn:
          "A dependent basis would give multiple writings of one vector.",
      },
    ],
  },
  {
    slug: "rank-nullity-four-subspaces",
    titleAr:
      "الرتبة (Rank) والعدم (Nullity) والفضاءات الأربعة: خريطة كاملة لمصفوفة",
    titleEn:
      "Rank, nullity, and the four subspaces: a complete map of a matrix",
    summaryAr:
      "رتبة مصفوفة (Rank) بعد فضاء أعمدتها وعدد محاورها، وبعد فضاء عدمها (Nullity) يكملها بنظرية الرتبة والعدم (Rank-Nullity Theorem). تتعلّم الفضاءات الأربعة الأساسية (Four Fundamental Subspaces) وعلاقات تعامدها، وتشخيص حلول الأنظمة بها.",
    summaryEn:
      "A matrix's rank is its column-space dimension and pivot count; nullity completes it by the rank-nullity theorem. You learn the four fundamental subspaces, their orthogonality relations, and diagnosing system solutions with them.",
    duration: "95 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/rank-thm.html",
    prerequisitesAr: ["الدرسان السابقان: الفضاءات الجزئية والأساس والبعد."],
    prerequisitesEn: ["Previous lessons: subspaces, basis, and dimension."],
    objectivesAr: [
      "حساب رتبة (Rank) مصفوفة بعدد المحاور أو بأعمدة مستقلة.",
      "إيجاد أساس لفضاء العدم (Null Space) من المتغيرات الحرة.",
      "تطبيق نظرية الرتبة والعدم (Rank-Nullity): rank + nullity = n.",
      "تسمية الفضاءات الأربعة وعلاقتي التعامد بينها.",
      "تشخيص وجود حل Ax = b ووحدانيته من الرتبة والفضاءات.",
    ],
    objectivesEn: [
      "Compute rank by pivot count or independent columns.",
      "Find a null-space basis from free variables.",
      "Apply rank-nullity: rank + nullity = n.",
      "Name the four subspaces and their two orthogonality relations.",
      "Diagnose existence and uniqueness of Ax = b solutions from rank and subspaces.",
    ],
    explanationAr: [
      "رتبة مصفوفة (Rank) هي بعد فضاء أعمدتها (Column Space)، وتساوي عدد محاورها بعد الحذف وعدد أعمدتها المستقلة وعدد صفوفها المستقلة أيضًا؛ تساوي رتبة الصفوف والأعمدة نتيجة عميقة. رتبة كاملة (Full Rank) تعني أكبر ما يمكن: min(m, n)، ونقصها يعني تكرارًا أو انهيار بعد في التحويل.",
      "فضاء العدم (Null Space) حلول Ax = 0، وأساسه يُبنى من المتغيرات الحرة (Free Variables): كل متغير حر يساوي 1 والباقي صفر يعطي متجه أساس. بعده يسمى العدمية (Nullity). نظرية الرتبة والعدم (Rank-Nullity Theorem): rank + nullity = n عدد الأعمدة؛ كل عمود إما محور يضيف بعدًا للصورة أو حر يضيف اتجاهًا للعدم.",
      "الفضاءات الأربعة الأساسية (Four Fundamental Subspaces) لمصفوفة m×n: فضاء الأعمدة C(A) في R^m، وفضاء العدم N(A) في R^n، وفضاء الصفوف C(Aᵀ) في R^n، وفضاء عدم المنقولة N(Aᵀ) في R^m ويسمى الفضاء العدمي الأيسر (Left Null Space). التعامد يربطها: N(A) عمودي على فضاء الصفوف، وN(Aᵀ) عمودي على فضاء الأعمدة.",
      "تشخيص الحلول يصبح خريطة: Ax = b له حل إذا وفقط إذا كان b في فضاء الأعمدة، والحل وحيد إذا كان فضاء العدم صفريًا فقط، وإن وُجد حلان ففرقهما في فضاء العدم. في البيانات، رتبة منخفضة (Low Rank) تعني بنية كامنة بسيطة تستغلها التوصية وضغط البيانات.",
    ],
    explanationEn: [
      "A matrix's rank is its column space dimension, equal to its pivot count after elimination, its independent columns, and also its independent rows; row rank equals column rank is a deep result. Full rank means the maximum possible, min(m, n); deficiency means redundancy or dimension collapse in the transformation.",
      "The null space is solutions of Ax = 0; its basis comes from free variables: each free variable set to 1, others 0, gives a basis vector. Its dimension is nullity. Rank-nullity theorem: rank + nullity = n, the column count; each column is either a pivot adding image dimension or free adding a null direction.",
      "The four fundamental subspaces of an m×n matrix: column space C(A) in R^m, null space N(A) in R^n, row space C(Aᵀ) in R^n, and left null space N(Aᵀ) in R^m. Orthogonality links them: N(A) is perpendicular to the row space, and N(Aᵀ) perpendicular to the column space.",
      "Solution diagnosis becomes a map: Ax = b is solvable iff b lies in the column space; unique iff the null space is only zero; difference of two solutions lies in the null space. In data, low rank means simple latent structure exploited by recommendation and compression.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: مصفوفة صفها الثاني ضعف الأول، رتبتها وفضاء عدمها.",
            "(1) السطر الأول يستورد NumPy أداة الحساب العددي. (2) السطر الثاني يعرّف A وصفها الثاني ضعف الأول، فعموداها أيضًا على خط واحد. (3) السطر الثالث يطبع الرتبة 1: بعد فضاء الأعمدة خط واحد لا مستوى، فالمصفوفة ناقصة الرتبة (Rank Deficient). جرّب تغيير 4 إلى 5 وستصبح الرتبة 2.",
          ],
          en: [
            "A small example that runs immediately: a matrix whose second row doubles the first; its rank and null space.",
            "(1) Line one imports NumPy, the numerical computing tool. (2) Line two defines A with second row double the first; its columns also share one line. (3) Line three prints rank 1: column space is a line, not the plane, so the matrix is rank deficient. Change 4 to 5 and rank becomes 2.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[1, 2], [2, 4]], dtype=float)  # صف مكرر الاتجاه\nprint('rank:', np.linalg.matrix_rank(A))",
          explanation: {
            ar: "رتبة مصفوفة بصف مكرر الاتجاه.",
            en: "Rank of a matrix with a repeated-direction row.",
          },
          expectedOutput: "rank: 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الرتبة بعد الصورة",
            en: "Tip: rank is image dimension",
          },
          body: {
            ar: "اسأل: إلى كم بعد ينهار الفضاء تحت هذا التحويل؟ الجواب هو الرتبة.",
            en: "Ask: to how many dimensions does space collapse under this transformation? That is the rank.",
          },
        },
      },
      {
        title: {
          ar: "أساس فضاء العدم من متغير حر",
          en: "Null-space basis from a free variable",
        },
        paragraphs: {
          ar: [
            "لنظام x + 2y = 0 متغير حر y؛ بوضعه 1 نحصل x = −2 فمتجه الأساس (−2, 1)، وكل حلول العدم مضاعفاته. رتبة المصفوفة [[1, 2], [2, 4]] تساوي 1 وعدميتها 1 ومجموعهما 2 عدد الأعمدة كما تقول النظرية.",
            "هندسيًا التحويل ينهار المستوى إلى خط (فضاء الأعمدة) ويمحو اتجاهًا كاملًا (فضاء العدم) عموديًا على فضاء الصفوف. معرفة ما يُمحى لا تقل أهمية عن معرفة ما يبقى، خاصة في قياسات لا ترى بعض الاتجاهات.",
          ],
          en: [
            "For x + 2y = 0 the free variable is y; setting it to 1 gives x = −2, basis vector (−2, 1), and all null solutions are its multiples. Rank of [[1, 2], [2, 4]] is 1, nullity 1, summing to 2 columns as the theorem says.",
            "Geometrically the transformation collapses the plane to a line (column space) and erases a whole direction (null space) perpendicular to the row space. Knowing what is erased matters as much as what remains, especially in measurements blind to some directions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[1, 2], [2, 4]], dtype=float)\nv = np.array([-2, 1], dtype=float)\nprint(A @ v)",
          explanation: {
            ar: "التحقق أن متجه أساس العدم يحوَّل إلى الصفر.",
            en: "Verifying the null-space basis vector maps to zero.",
          },
          expectedOutput: "[0. 0.]",
        },
        table: {
          title: {
            ar: "قرار: تشخيص نظام من رتبته وعدمه",
            en: "Decision: diagnosing a system from rank and nullity",
          },
          headers: {
            ar: ["الحالة", "الحل", "السبب"],
            en: ["Case", "Solution", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "b في فضاء الأعمدة وعدم صفري",
                "وحيد",
                "وجود ووحدانية معًا",
              ],
              cellsEn: [
                "b in column space, zero nullity",
                "Unique",
                "Existence and uniqueness together",
              ],
            },
            {
              cellsAr: ["b خارج فضاء الأعمدة", "لا حل", "b غير قابل للوصول"],
              cellsEn: ["b outside column space", "None", "b unreachable"],
            },
            {
              cellsAr: [
                "b داخل وعدم غير صفري",
                "لا نهائي",
                "إضافة اتجاهات عدم",
              ],
              cellsEn: [
                "b inside, nonzero nullity",
                "Infinitely many",
                "Add null directions",
              ],
            },
            {
              cellsAr: ["رتبة كاملة مربعة", "وحيد لكل b", "معكوس موجود"],
              cellsEn: [
                "Full-rank square",
                "Unique for every b",
                "Inverse exists",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رتبة الصفوف تساوي الأعمدة",
            en: "Note: row rank equals column rank",
          },
          body: {
            ar: "عدد الصفوف المستقلة يساوي عدد الأعمدة المستقلة دائمًا، رغم اختلاف شكليهما.",
            en: "Independent rows always equal independent columns in count, despite different shapes.",
          },
        },
      },
      {
        title: {
          ar: "رتبة منخفضة في البيانات: بنية كامنة",
          en: "Low rank in data: latent structure",
        },
        paragraphs: {
          ar: [
            "مصفوفة تقييمات مستخدمين لأفلام ضخمة لكن رتبتها الفعلية منخفضة تقريبًا: أذواق قليلة كامنة (حركة، دراما، كوميديا) تفسر معظم التقييمات. استغلال الرتبة المنخفضة (Low-Rank Approximation) أساس أنظمة التوصية وضغط الصور وإزالة الضوضاء، وسنبنيه بأداة SVD لاحقًا.",
            "لكن الرتبة الدقيقة لبيانات واقعية صاخبة غالبًا كاملة؛ السؤال العملي عن رتبة تقريبية (Approximate Rank) تلتقط معظم التباين. التمييز بين رتبة رياضية دقيقة وبنية عملية تقريبية حكم نمذجة لا حساب أعمى.",
          ],
          en: [
            "A huge user-movie rating matrix has approximately low rank: few latent tastes (action, drama, comedy) explain most ratings. Low-rank approximation underlies recommendation, image compression, and denoising, built later with SVD.",
            "But exact rank of noisy real data is usually full; the practical question is approximate rank capturing most variance. Distinguishing exact mathematical rank from approximate practical structure is modeling judgment, not blind computation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\n# تقييمات تقريبية برتبة 1: ذوق مستخدم في جودة فيلم\ntaste = np.array([[5], [3], [1]], dtype=float)\nquality = np.array([[2, 1, 0.5]])\nR = taste @ quality\nprint(R)\nprint('rank:', np.linalg.matrix_rank(R))",
          explanation: {
            ar: "مصفوفة تقييمات برتبة 1 من عاملين كامنين.",
            en: "Rank-1 rating matrix from two latent factors.",
          },
          expectedOutput:
            "[[10.   5.   2.5]\n [ 6.   3.   1.5]\n [ 2.   1.   0.5]]\nrank: 1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رتبة عددية وحساسية",
            en: "Warning: numerical rank sensitivity",
          },
          body: {
            ar: "حساب الرتبة عدديًا يعتمد عتبة تقريب؛ قيم مفردة صغيرة جدًا تُعامل صفرًا بقرار واعٍ.",
            en: "Numerical rank depends on a tolerance threshold; tiny singular values are treated as zero by conscious decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الرتبة عدد الصفوف دائمًا",
          en: "Mistake: rank is always the row count",
        },
        body: {
          ar: "الرتبة بعد الصورة وقد تقل عن الصفوف والأعمدة معًا عند التكرار.",
          en: "Rank is image dimension and can fall below both rows and columns with redundancy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فضاء العدم في فضاء b",
          en: "Mistake: null space in b's space",
        },
        body: {
          ar: "فضاء العدم N(A) في فضاء المدخلات R^n، وفضاء الأعمدة في فضاء المخرجات R^m.",
          en: "Null space N(A) lives in input space R^n; column space in output space R^m.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان مجموع الرتبة والعدم",
          en: "Mistake: forgetting rank plus nullity",
        },
        body: {
          ar: "المجموع عدد الأعمدة n دائمًا؛ فحص سريع يكشف أخطاء الأسس.",
          en: "The sum is always column count n; a quick check exposing basis errors.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رتبة وعدمية",
          en: "Exercise: rank and nullity",
        },
        prompt: {
          ar: "مصفوفة 3×5 رتبتها 2. ما عدميتها وبعدا فضاءي أعمدتها وعدمها؟",
          en: "A 3×5 matrix has rank 2. What are its nullity and column/null space dimensions?",
        },
        requirements: {
          ar: ["تطبيق نظرية الرتبة والعدم.", "تحديد فضاء كل بعد."],
          en: ["Apply rank-nullity.", "State each dimension's space."],
        },
        hint: {
          ar: "2 + nullity = 5.",
          en: "2 + nullity = 5.",
        },
        solution: {
          language: "python",
          code: "rank, n = 2, 5\nprint('nullity:', n - rank)",
          explanation: {
            ar: "العدمية 3، وفضاء الأعمدة بعده 2 في R³ والعدم بعده 3 في R⁵.",
            en: "Nullity 3; column space dimension 2 in R³, null space 3 in R⁵.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أساس عدم",
          en: "Exercise: null-space basis",
        },
        prompt: {
          ar: "أوجد أساس فضاء عدم [[1, 0, 2], [0, 1, 3]] وتحقق بضرب A في متجهه.",
          en: "Find a null-space basis for [[1, 0, 2], [0, 1, 3]] and verify by multiplying A by its vector.",
        },
        requirements: {
          ar: ["متغير حر واحد.", "تحقق صفري."],
          en: ["One free variable.", "Zero verification."],
        },
        hint: {
          ar: "z حر: x = −2z وy = −3z.",
          en: "z free: x = −2z, y = −3z.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[1, 0, 2], [0, 1, 3]], dtype=float)\nv = np.array([-2, -3, 1], dtype=float)\nprint(A @ v)",
          explanation: {
            ar: "الأساس (−2, −3, 1) وحاصل الضرب صفر.",
            en: "Basis (−2, −3, 1), product zero.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرتبة (Rank) بعد فضاء الأعمدة وعدد المحاور والأعمدة المستقلة.",
      "نظرية الرتبة والعدم: rank + nullity = عدد الأعمدة n.",
      "أساس فضاء العدم يُبنى من المتغيرات الحرة واحدًا واحدًا.",
      "الفضاءات الأربعة تربطها علاقتا تعامد بين العدم والصفوف وبين العدم الأيسر والأعمدة.",
      "رتبة منخفضة في البيانات بنية كامنة تستغلها التوصية والضغط.",
    ],
    takeawaysEn: [
      "Rank is column-space dimension, pivot count, and independent columns.",
      "Rank-nullity: rank + nullity = column count n.",
      "Null-space basis is built from free variables one by one.",
      "The four subspaces link by orthogonality: null with rows, left null with columns.",
      "Low rank in data is latent structure exploited by recommendation and compression.",
    ],
    glossary: [
      {
        term: "Rank",
        termAr: "الرتبة",
        definition: {
          ar: "بعد فضاء الأعمدة وعدد المحاور.",
          en: "Column-space dimension and pivot count.",
        },
      },
      {
        term: "Nullity",
        termAr: "العدمية",
        definition: {
          ar: "بعد فضاء العدم.",
          en: "Dimension of the null space.",
        },
      },
      {
        term: "Row space",
        termAr: "فضاء الصفوف",
        definition: {
          ar: "امتداد صفوف المصفوفة C(Aᵀ).",
          en: "Span of the matrix rows, C(Aᵀ).",
        },
      },
      {
        term: "Left null space",
        termAr: "الفضاء العدمي الأيسر",
        definition: {
          ar: "حلول Aᵀy = 0 في فضاء المخرجات.",
          en: "Solutions of Aᵀy = 0 in output space.",
        },
      },
      {
        term: "Full rank",
        termAr: "رتبة كاملة",
        definition: {
          ar: "أكبر رتبة ممكنة min(m, n).",
          en: "Maximum possible rank, min(m, n).",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[1, 2], [2, 4]], dtype=float)\nprint('rank:', np.linalg.matrix_rank(A))\nprint('nullity:', 2 - np.linalg.matrix_rank(A))",
    quiz: [
      {
        questionAr: "مصفوفة 4×6 رتبتها 4. عدميتها؟",
        questionEn: "A 4×6 matrix has rank 4. Its nullity?",
        optionsAr: ["2", "4", "6", "0"],
        optionsEn: ["2", "4", "6", "0"],
        answer: 0,
        explanationAr: "rank + nullity = 6 فالعدمية 2.",
        explanationEn: "rank + nullity = 6, so nullity is 2.",
      },
      {
        questionAr: "فضاء العدم N(A) عمودي على؟",
        questionEn: "Null space N(A) is perpendicular to?",
        optionsAr: [
          "فضاء الأعمدة",
          "فضاء الصفوف C(Aᵀ)",
          "نفسه",
          "الفضاء العدمي الأيسر",
        ],
        optionsEn: [
          "Column space",
          "Row space C(Aᵀ)",
          "Itself",
          "Left null space",
        ],
        answer: 1,
        explanationAr: "علاقة التعامد الأولى من الفضاءات الأربعة.",
        explanationEn: "First orthogonality relation of the four subspaces.",
      },
      {
        questionAr: "Ax = b له حل إذا وفقط إذا؟",
        questionEn: "Ax = b has a solution iff?",
        optionsAr: [
          "b في فضاء العدم",
          "A مربعة",
          "b في فضاء الأعمدة C(A)",
          "الرتبة صفر",
        ],
        optionsEn: [
          "b in null space",
          "A is square",
          "b in column space C(A)",
          "Rank is zero",
        ],
        answer: 2,
        explanationAr: "b يجب أن يكون تركيبًا خطيًا لأعمدة A.",
        explanationEn: "b must be a linear combination of A's columns.",
      },
      {
        questionAr: "حلان مختلفان لنفس Ax = b فرقهما يقع في؟",
        questionEn: "Difference of two solutions of Ax = b lies in?",
        optionsAr: [
          "فضاء الأعمدة",
          "فضاء الصفوف",
          "خارج كل فضاء",
          "فضاء العدم N(A)",
        ],
        optionsEn: [
          "Column space",
          "Row space",
          "Outside every space",
          "Null space N(A)",
        ],
        answer: 3,
        explanationAr: "A(x1 − x2) = b − b = 0 فالفرق في العدم.",
        explanationEn:
          "A(x1 − x2) = b − b = 0, so the difference is in the null space.",
      },
    ],
  },
  {
    slug: "linear-transformations",
    titleAr:
      "التحويلات الخطية (Linear Transformations): مصفوفة تحرّك الفضاء كله",
    titleEn: "Linear transformations: a matrix moving the whole space",
    summaryAr:
      "التحويل الخطي (Linear Transformation) دالة تحفظ الجمع والضرب القياسي وتُمثَّل بمصفوفة أعمدتها صور متجهات الأساس. تتعلّم التدوير (Rotation) والانعكاس (Reflection) والقص (Shear) والإسقاط (Projection)، وتركيب التحويلات، ونواة التحويل وصورته.",
    summaryEn:
      "A linear transformation preserves addition and scaling and is represented by a matrix whose columns are basis-vector images. You learn rotation, reflection, shear, and projection, composing transformations, and kernel and image.",
    duration: "90 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/linear-transformations.html",
    prerequisitesAr: ["الدروس السابقة: ضرب المصفوفات والأساس والرتبة."],
    prerequisitesEn: [
      "Previous lessons: matrix multiplication, basis, and rank.",
    ],
    objectivesAr: [
      "تعريف التحويل الخطي (Linear Transformation) بحفظ الجمع والضرب القياسي.",
      "بناء مصفوفة تحويل من صور متجهات الأساس القياسي أعمدةً.",
      "تمييز التدوير والانعكاس والقص والتمديد والإسقاط بمصفوفاتها وأثرها.",
      "تركيب تحويلين بضرب مصفوفتيهما بترتيب صحيح.",
      "ربط نواة التحويل (Kernel) بفضاء العدم وصورته (Image) بفضاء الأعمدة.",
    ],
    objectivesEn: [
      "Define a linear transformation by preserving addition and scaling.",
      "Build a transformation matrix from standard basis images as columns.",
      "Recognize rotation, reflection, shear, scaling, and projection by matrix and effect.",
      "Compose two transformations by multiplying matrices in correct order.",
      "Link kernel to null space and image to column space.",
    ],
    explanationAr: [
      "التحويل الخطي (Linear Transformation) T دالة بين فضاءين تحفظ البنية: T(v + w) = T(v) + T(w) وT(kv) = kT(v). نتيجتان فوريتان: T(0) = 0 دائمًا فلا إزاحة (Translation) في تحويل خطي صرف، وخطوط الشبكة تبقى خطوطًا مستقيمة متوازية بعد التحويل. كل مصفوفة تعطي تحويلًا خطيًا T(x) = Ax، وكل تحويل خطي بين فضاءين منتهيي البعد له مصفوفة.",
      "مصفوفة التحويل تُبنى بعمود لكل متجه أساس: العمود الأول صورة (1, 0) والثاني صورة (0, 1). تدوير بزاوية θ مصفوفته [[cos θ, −sin θ], [sin θ, cos θ]]، وانعكاس حول المحور الأفقي [[1, 0], [0, −1]]، وقص أفقي (Shear) [[1, k], [0, 1]] يميل الشكل، وتمديد قطري يمدّد المحاور، وإسقاط على محور ينهار بعدًا.",
      "تركيب تحويلين (Composition) ضرب مصفوفتيهما: تطبيق B ثم A هو AB، والترتيب حاسم كما تعلّمت. نواة التحويل (Kernel) ما يحوَّل لصفر وهي فضاء العدم، وصورته (Image) كل المخرجات وهي فضاء الأعمدة. تحويل قابل للعكس (Invertible) نواته صفرية فقط وصورته الفضاء كله.",
      "الرسوميات الحاسوبية تحويلات مركّبة على ملايين النقاط، ومعالجة الصور تدوير وقص وإسقاط، وطبقات الشبكات العصبية تحويلات خطية تليها لاخطية. الإزاحة تُدخَل بإحداثيات متجانسة (Homogeneous Coordinates) ببعد إضافي يجعلها ضرب مصفوفة أيضًا.",
    ],
    explanationEn: [
      "A linear transformation T between spaces preserves structure: T(v + w) = T(v) + T(w) and T(kv) = kT(v). Two immediate consequences: T(0) = 0 always, so pure linear maps have no translation, and grid lines stay straight and parallel. Every matrix gives a linear transformation T(x) = Ax, and every linear map between finite-dimensional spaces has a matrix.",
      "The transformation matrix is built column by column from basis images: first column is the image of (1, 0), second of (0, 1). Rotation by θ is [[cos θ, −sin θ], [sin θ, cos θ]], reflection across the horizontal axis [[1, 0], [0, −1]], horizontal shear [[1, k], [0, 1]] slants the shape, diagonal scaling stretches axes, and projection onto an axis collapses a dimension.",
      "Composing two transformations multiplies matrices: B then A is AB, order crucial as learned. The kernel is what maps to zero, the null space; the image is all outputs, the column space. An invertible transformation has zero kernel only and image the whole space.",
      "Computer graphics is composed transformations on millions of points; image processing is rotation, shear, and projection; neural layers are linear transformations followed by nonlinearity. Translation enters via homogeneous coordinates, an extra dimension making it matrix multiplication too.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: تدوير متجه 90 درجة بمصفوفة تدوير.",
            "(1) السطر الأول تعليق يلخّص قاعدة تدوير 90 درجة: (x, y) تصبح (−y, x). (2) السطر الثاني مصفوفة التدوير؛ عمودها الأول (0, 1) صورة (1, 0) والثاني (−1, 0) صورة (0, 1). (3) السطر الثالث المتجه المراد تدويره (3, 1). (4) السطر الرابع يضرب المصفوفة في المتجه صفًا بصف. (5) السطر الخامس يطبع (−1, 3) مطابقًا للقاعدة. جرّب تدوير الناتج مرة أخرى وستحصل على (−3, −1) عكس الأصل.",
          ],
          en: [
            "A small example that runs immediately: rotating a vector 90 degrees by a rotation matrix.",
            "(1) Line one comments the 90-degree rotation rule: (x, y) becomes (−y, x). (2) Line two is the rotation matrix; first column (0, 1) is image of (1, 0), second (−1, 0) image of (0, 1). (3) Line three is the vector to rotate, (3, 1). (4) Line four multiplies matrix by vector row by row. (5) Line five prints (−1, 3), matching the rule. Rotate again for (−3, −1), opposite the original.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تدوير 90 درجة عكس عقارب الساعة: (x, y) تصبح (-y, x)\nR = [[0, -1], [1, 0]]  # أعمدته صور الأساس\nv = (3, 1)\nrotated = (R[0][0]*v[0] + R[0][1]*v[1], R[1][0]*v[0] + R[1][1]*v[1])\nprint(rotated)",
          explanation: {
            ar: "تدوير متجه 90 درجة بمصفوفة.",
            en: "Rotating a vector 90 degrees by matrix.",
          },
          expectedOutput: "(-1, 3)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأعمدة صور الأساس",
            en: "Tip: columns are basis images",
          },
          body: {
            ar: "لبناء مصفوفة أي تحويل اسأل فقط: أين يذهب (1, 0)؟ وأين يذهب (0, 1)؟",
            en: "To build any transformation matrix ask only: where does (1, 0) go? Where does (0, 1) go?",
          },
        },
      },
      {
        title: {
          ar: "قص وانعكاس وإسقاط: عائلة التحويلات",
          en: "Shear, reflection, projection: the transformation family",
        },
        paragraphs: {
          ar: [
            "قص أفقي بمعامل 1 يرسل (x, y) إلى (x + y, y): مربع يصبح متوازي أضلاع مائلًا بمساحة محفوظة لأن محدد مصفوفته 1. انعكاس حول خط y = x يبدّل الإحداثيات ومحدده −1. إسقاط على المحور الأفقي يرسل (x, y) إلى (x, 0) وينهار بعدًا فمحدده صفر ولا معكوس له.",
            "قراءة مصفوفة تحويل من أعمدتها مهارة بصرية: عمودان متعامدان متساويا الطول تدوير أو انعكاس، وعمود على خط الآخر انهيار، وقطرية تمديد محاور. درّب عينك على الأعمدة قبل الحساب.",
          ],
          en: [
            "Horizontal shear by 1 sends (x, y) to (x + y, y): a square becomes a slanted parallelogram with preserved area since its determinant is 1. Reflection across y = x swaps coordinates, determinant −1. Projection onto the horizontal axis sends (x, y) to (x, 0), collapsing a dimension, determinant zero, no inverse.",
            "Reading a transformation from its columns is a visual skill: orthogonal equal-length columns mean rotation or reflection; collinear columns mean collapse; diagonal means axis scaling. Train your eye on columns before computing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nshear = np.array([[1, 1], [0, 1]], dtype=float)\npoints = np.array([[0, 1, 1, 0], [0, 0, 1, 1]], dtype=float)\nprint(shear @ points)",
          explanation: {
            ar: "قص مربع وحدة فيصبح متوازي أضلاع.",
            en: "Shearing the unit square into a parallelogram.",
          },
          expectedOutput: "[[0. 1. 2. 1.]\n [0. 0. 1. 1.]]",
        },
        table: {
          title: {
            ar: "قرار: أي تحويل هذه المصفوفة؟",
            en: "Decision: which transformation is this matrix?",
          },
          headers: {
            ar: ["المصفوفة", "التحويل", "المحدد"],
            en: ["Matrix", "Transformation", "Determinant"],
          },
          rows: [
            {
              cellsAr: ["[[0,−1],[1,0]]", "تدوير 90°", "1"],
              cellsEn: ["[[0,−1],[1,0]]", "Rotation 90°", "1"],
            },
            {
              cellsAr: ["[[1,0],[0,−1]]", "انعكاس أفقي", "−1"],
              cellsEn: ["[[1,0],[0,−1]]", "Horizontal reflection", "−1"],
            },
            {
              cellsAr: ["[[1,1],[0,1]]", "قص أفقي", "1"],
              cellsEn: ["[[1,1],[0,1]]", "Horizontal shear", "1"],
            },
            {
              cellsAr: ["[[1,0],[0,0]]", "إسقاط على محور x", "0"],
              cellsEn: ["[[1,0],[0,0]]", "Projection onto x-axis", "0"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا إزاحة خطيًا",
            en: "Note: no linear translation",
          },
          body: {
            ar: "T(0) = 0 دائمًا؛ الإزاحة تحتاج إحداثيات متجانسة ببعد إضافي كما في الرسوميات.",
            en: "T(0) = 0 always; translation needs homogeneous coordinates with an extra dimension, as in graphics.",
          },
        },
      },
      {
        title: {
          ar: "تركيب تحويلين وترتيبهما",
          en: "Composing two transformations and their order",
        },
        paragraphs: {
          ar: [
            "تدوير ثم قص يختلف عن قص ثم تدوير، والمصفوفتان الحاصلتان مختلفتان كما يظهر حسابيًا. في خطوط الرسوميات ترتيب العمليات قرار تصميم: تدوير جسم حول مركزه ثم نقله لموقعه يختلف عن نقله ثم تدويره حول الأصل فيدور في مدار واسع.",
            "النواة والصورة تلخصان التحويل: إسقاط على محور نواته المحور العمودي وصورته المحور الأفقي، وتدوير نواته صفرية وصورته المستوى كله. اسأل عنهما قبل أي تحويل جديد.",
          ],
          en: [
            "Rotate then shear differs from shear then rotate; the product matrices differ computationally. In graphics pipelines operation order is a design decision: rotating an object about its center then moving it differs from moving then rotating about the origin, swinging it in a wide orbit.",
            "Kernel and image summarize a transformation: projection onto an axis has the perpendicular axis as kernel and the axis as image; rotation has zero kernel and whole plane as image. Ask about both for any new transformation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nR = np.array([[0, -1], [1, 0]], dtype=float)\nS = np.array([[1, 1], [0, 1]], dtype=float)\nprint(S @ R)\nprint(R @ S)",
          explanation: {
            ar: "قص بعد تدوير مقابل تدوير بعد قص: ناتجان مختلفان.",
            en: "Shear after rotation versus rotation after shear: different results.",
          },
          expectedOutput: "[[ 1. -1.]\n [ 1.  0.]]\n[[ 0. -1.]\n [ 1.  1.]]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اقرأ التركيب من اليمين",
            en: "Warning: read composition right to left",
          },
          body: {
            ar: "في AB يُطبَّق B أولًا؛ عكس القراءة أكثر أخطاء الرسوميات شيوعًا.",
            en: "In AB, B applies first; reversed reading is the most common graphics error.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إزاحة تحويل خطي",
          en: "Mistake: translation as linear transformation",
        },
        body: {
          ar: "الإزاحة تنقل الصفر فتنكسر الخطية؛ تحتاج إحداثيات متجانسة.",
          en: "Translation moves zero, breaking linearity; it needs homogeneous coordinates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء المصفوفة صفوفًا من صور الأساس",
          en: "Mistake: building matrix rows from basis images",
        },
        body: {
          ar: "صور الأساس أعمدة لا صفوف؛ تبديلها يعطي المنقولة وتحويلًا آخر.",
          en: "Basis images are columns, not rows; swapping gives the transpose, another transformation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تركيب بترتيب معكوس",
          en: "Mistake: composing in reversed order",
        },
        body: {
          ar: "AB يعني B أولًا ثم A؛ الترتيب معنى لا شكل.",
          en: "AB means B first then A; order is meaning, not form.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة انعكاس",
          en: "Exercise: reflection matrix",
        },
        prompt: {
          ar: "ابنِ مصفوفة انعكاس حول المحور العمودي وطبّقها على (3, 2).",
          en: "Build the reflection-across-vertical-axis matrix and apply it to (3, 2).",
        },
        requirements: {
          ar: ["صور متجهي الأساس أعمدة.", "ناتج التطبيق."],
          en: ["Basis images as columns.", "Application result."],
        },
        hint: {
          ar: "(1, 0) تذهب إلى (−1, 0) و(0, 1) تبقى.",
          en: "(1, 0) goes to (−1, 0); (0, 1) stays.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nF = np.array([[-1, 0], [0, 1]], dtype=float)\nprint(F @ np.array([3, 2.]))",
          explanation: {
            ar: "الناتج (−3, 2): إشارة x انعكست وy ثابتة.",
            en: "Result (−3, 2): x sign flipped, y fixed.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نواة إسقاط",
          en: "Exercise: projection kernel",
        },
        prompt: {
          ar: "لإسقاط على المحور الأفقي [[1, 0], [0, 0]] حدّد النواة والصورة وبعديهما.",
          en: "For projection onto the horizontal axis [[1, 0], [0, 0]], state kernel, image, and dimensions.",
        },
        requirements: {
          ar: ["نواة كمحور.", "صورة كمحور."],
          en: ["Kernel as an axis.", "Image as an axis."],
        },
        hint: {
          ar: "ما يحوَّل لصفر هو كل (0, y).",
          en: "What maps to zero is every (0, y).",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nP = np.array([[1, 0], [0, 0]], dtype=float)\nprint(P @ np.array([0, 5.]))\nprint(P @ np.array([3, 5.]))",
          explanation: {
            ar: "النواة محور y والصورة محور x، وبعد كل منهما 1.",
            en: "Kernel is the y-axis, image the x-axis, each dimension 1.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحويل الخطي يحفظ الجمع والضرب القياسي ويرسل الصفر لصفر.",
      "مصفوفة التحويل أعمدتها صور متجهات الأساس.",
      "تدوير وانعكاس وقص وتمديد وإسقاط عائلة تحويلات بمصفوفات مميزة.",
      "تركيب التحويلات ضرب مصفوفات يُقرأ من اليمين.",
      "النواة فضاء العدم والصورة فضاء الأعمدة.",
    ],
    takeawaysEn: [
      "A linear transformation preserves addition and scaling and sends zero to zero.",
      "Transformation matrix columns are basis-vector images.",
      "Rotation, reflection, shear, scaling, projection: a family with distinctive matrices.",
      "Composition is matrix multiplication read right to left.",
      "Kernel is null space; image is column space.",
    ],
    glossary: [
      {
        term: "Linear transformation",
        termAr: "تحويل خطي",
        definition: {
          ar: "دالة تحفظ الجمع والضرب القياسي.",
          en: "A function preserving addition and scaling.",
        },
      },
      {
        term: "Rotation",
        termAr: "تدوير",
        definition: {
          ar: "إدارة الفضاء حول الأصل بزاوية.",
          en: "Turning space about the origin by an angle.",
        },
      },
      {
        term: "Shear",
        termAr: "قص",
        definition: {
          ar: "إمالة شكل بمساحة محفوظة غالبًا.",
          en: "Slanting a shape, often preserving area.",
        },
      },
      {
        term: "Kernel",
        termAr: "النواة",
        definition: {
          ar: "ما يحوَّل إلى الصفر، فضاء العدم.",
          en: "What maps to zero, the null space.",
        },
      },
      {
        term: "Image",
        termAr: "الصورة",
        definition: {
          ar: "كل مخرجات التحويل، فضاء الأعمدة.",
          en: "All transformation outputs, the column space.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nR = np.array([[0, -1], [1, 0]], dtype=float)\nprint(R @ np.array([3, 1.]))",
    quiz: [
      {
        questionAr:
          "صورة (1, 0) تحت تحويل هي (2, 3) وصورة (0, 1) هي (−1, 4). مصفوفته؟",
        questionEn:
          "Image of (1, 0) is (2, 3), image of (0, 1) is (−1, 4). Its matrix?",
        optionsAr: [
          "[[2, −1], [3, 4]]",
          "[[2, 3], [−1, 4]]",
          "[[3, 4], [2, −1]]",
          "[[−1, 2], [4, 3]]",
        ],
        optionsEn: [
          "[[2, −1], [3, 4]]",
          "[[2, 3], [−1, 4]]",
          "[[3, 4], [2, −1]]",
          "[[−1, 2], [4, 3]]",
        ],
        answer: 0,
        explanationAr: "صور الأساس أعمدة: الأول (2, 3) والثاني (−1, 4).",
        explanationEn:
          "Basis images are columns: first (2, 3), second (−1, 4).",
      },
      {
        questionAr: "أي دالة ليست تحويلًا خطيًا؟",
        questionEn: "Which function is not a linear transformation?",
        optionsAr: [
          "T(x, y) = (2x, 3y)",
          "T(x, y) = (x + 1, y)",
          "T(x, y) = (y, x)",
          "T(x, y) = (0, 0)",
        ],
        optionsEn: [
          "T(x, y) = (2x, 3y)",
          "T(x, y) = (x + 1, y)",
          "T(x, y) = (y, x)",
          "T(x, y) = (0, 0)",
        ],
        answer: 1,
        explanationAr: "إزاحة تنقل الصفر إلى (1, 0) فتنكسر الخطية.",
        explanationEn: "Translation moves zero to (1, 0), breaking linearity.",
      },
      {
        questionAr: "محدد مصفوفة تدوير دائمًا؟",
        questionEn: "Determinant of a rotation matrix is always?",
        optionsAr: ["0", "−1", "1", "يعتمد على الزاوية"],
        optionsEn: ["0", "−1", "1", "Depends on angle"],
        answer: 2,
        explanationAr: "تدوير يحفظ المساحة والاتجاه فمحدده 1.",
        explanationEn:
          "Rotation preserves area and orientation, determinant 1.",
      },
      {
        questionAr: "في حاصل AB لتطبيق تحويلين، أيهما يُطبَّق أولًا؟",
        questionEn:
          "In product AB applying two transformations, which applies first?",
        optionsAr: ["A", "كلاهما معًا", "لا يهم", "B"],
        optionsEn: ["A", "Both together", "Does not matter", "B"],
        answer: 3,
        explanationAr: "التركيب يُقرأ من اليمين: B على المتجه ثم A.",
        explanationEn:
          "Composition reads right to left: B on the vector, then A.",
      },
    ],
  },
];
