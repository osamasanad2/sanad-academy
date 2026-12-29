import type { CourseLesson } from "@/data/course-types";

export const linearAlgebraUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "change-of-basis-coordinates",
    titleAr: "تغيير الأساس (Change of Basis): نفس المتجه بإحداثيات جديدة",
    titleEn: "Change of basis: the same vector in new coordinates",
    summaryAr:
      "تغيير الأساس (Change of Basis) إعادة كتابة متجهات وتحويلات بلغة أساس آخر دون تغيير جوهرها. تتعلّم مصفوفة تغيير الأساس P، وصيغة التشابه (Similarity) P⁻¹AP، ولماذا تبسّط الأسس الجيدة التحويلات حتى القطرية.",
    summaryEn:
      "Change of basis rewrites vectors and transformations in another basis's language without changing their essence. You learn the change-of-basis matrix P, the similarity formula P⁻¹AP, and why good bases simplify transformations to diagonal.",
    duration: "90 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: ["الدروس السابقة: الأساس والإحداثيات والتحويلات الخطية."],
    prerequisitesEn: [
      "Previous lessons: basis, coordinates, and linear transformations.",
    ],
    objectivesAr: [
      "بناء مصفوفة تغيير أساس P أعمدتها متجهات الأساس الجديد قياسيًا.",
      "تحويل إحداثيات متجه بين أساسين بـP ومعكوسها باتجاه صحيح.",
      "شرح صيغة التشابه (Similarity Transformation) P⁻¹AP لتمثيل تحويل بأساس جديد.",
      "تمييز ما يثبت عند تغيير الأساس: المتجه والتحويل وقيمه الذاتية.",
      "اختيار أساس يبسّط مسألة: اتجاهات متماثلة أو محاور بيانات رئيسية.",
    ],
    objectivesEn: [
      "Build change-of-basis matrix P with new basis vectors as columns.",
      "Convert vector coordinates between bases with P and its inverse in correct direction.",
      "Explain similarity P⁻¹AP representing a transformation in a new basis.",
      "Identify invariants under basis change: vector, transformation, eigenvalues.",
      "Choose a simplifying basis: symmetry directions or principal data axes.",
    ],
    explanationAr: [
      "المتجه سهم في الفضاء لا يتغير، لكن إحداثياته (Coordinates) وصف له بلغة أساس مختار. أساس جديد B متجهاته أعمدة مصفوفة P بالقياس القياسي؛ عندها إحداثيات قياسية = P مضروبة في إحداثيات B، لأن P تركيب أعمدتها بأوزان الإحداثيات. العكس: إحداثيات B = P⁻¹ في الإحداثيات القياسية، أي حل نظام.",
      "تمثيل تحويل A بأساس جديد يعطي مصفوفة مشابهة (Similar Matrix) P⁻¹AP: نحوّل الإحداثيات إلى قياسية بـP، نطبّق A، ثم نعود بـP⁻¹. المصفوفتان تصفان التحويل نفسه بلغتين، فتتشاركان المحدد والأثر والقيم الذاتية (Eigenvalues)، وتختلف عناصرهما وشكل بساطتهما.",
      "الهدف من تغيير الأساس التبسيط: أساس من متجهات ذاتية يجعل المصفوفة قطرية (Diagonal) فيسهل رفعها لقوى وتطبيقها، وأساس مكونات رئيسية يجعل تغاير البيانات قطريًا. اختيار اللغة الصحيحة نصف الحل في الرياضيات التطبيقية.",
      "في الرسوميات، إحداثيات جسم محلية (Local Coordinates) تُحوَّل لعالمية (World Coordinates) بمصفوفة تغيير أساس وإزاحة، وكل كاميرا أساس جديد يرى المشهد منه. وفي البيانات، تدوير المحاور لمكونات رئيسية تغيير أساس يكشف البنية.",
    ],
    explanationEn: [
      "A vector is an arrow in space, unchanging, but its coordinates describe it in a chosen basis's language. New basis B has vectors as columns of P in standard terms; then standard coordinates = P times B-coordinates, since P combines its columns with coordinate weights. Conversely B-coordinates = P⁻¹ times standard coordinates, solving a system.",
      "Representing transformation A in a new basis gives a similar matrix P⁻¹AP: convert coordinates to standard by P, apply A, return by P⁻¹. Both matrices describe the same transformation in two languages, sharing determinant, trace, and eigenvalues, differing in entries and simplicity.",
      "The point of changing basis is simplification: an eigenvector basis makes the matrix diagonal, easing powers and application; a principal-component basis diagonalizes data covariance. Choosing the right language is half the solution in applied mathematics.",
      "In graphics, local object coordinates convert to world coordinates by a basis-change matrix plus translation, and each camera is a new basis viewing the scene. In data, rotating axes to principal components is a basis change revealing structure.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: متجه بإحداثيات أساس مائل نحوّله لقياسية.",
            "(1) السطر الأول تعليق يعرّف الأساس الجديد متجهيه v وw. (2) السطر الثاني مصفوفة P أعمدتها متجها الأساس الجديد بالإحداثيات القياسية. (3) السطر الثالث إحداثيات متجهنا بالأساس الجديد: 2 من v وواحد من w. (4) السطر الرابع يضرب P في الإحداثيات فيركّب 2v + w. (5) السطر الخامس يطبع (3, 1) الإحداثيات القياسية. المتجه نفسه، والوصف تغيّر فقط.",
          ],
          en: [
            "A small example that runs immediately: a vector in tilted-basis coordinates converted to standard.",
            "(1) Line one comments the new basis vectors v and w. (2) Line two is matrix P, columns the new basis vectors in standard coordinates. (3) Line three is our vector's new-basis coordinates: 2 of v, 1 of w. (4) Line four multiplies P by coordinates, combining 2v + w. (5) Line five prints (3, 1), standard coordinates. Same vector; only description changed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# أساس جديد: v=(1,1) و w=(1,-1) أعمدة P\nP = [[1, 1], [1, -1]]\ncoords_b = (2, 1)  # إحداثيات بالأساس الجديد\nstandard = (P[0][0]*coords_b[0] + P[0][1]*coords_b[1], P[1][0]*coords_b[0] + P[1][1]*coords_b[1])\nprint(standard)",
          explanation: {
            ar: "تحويل إحداثيات من أساس مائل إلى قياسية بـP.",
            en: "Converting coordinates from tilted basis to standard via P.",
          },
          expectedOutput: "(3, 1)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: P تذهب للقياسية",
            en: "Tip: P goes to standard",
          },
          body: {
            ar: "أعمدة P بالقياسية فهي تترجم من الجديد إلى القياسية؛ العودة بمعكوسها.",
            en: "P's columns are standard, so it translates new to standard; return by its inverse.",
          },
        },
      },
      {
        title: {
          ar: "الاتجاه العكسي: من قياسية إلى أساس جديد",
          en: "Reverse direction: standard to new basis",
        },
        paragraphs: {
          ar: [
            "لتحويل (3, 1) القياسية إلى إحداثيات الأساس المائل نحل P·c = (3, 1) فنحصل c = (2, 1)، وهو ضرب P⁻¹ في المتجه. الخلط بين P ومعكوسها أشهر خطأ هنا؛ علاجُه تذكّر أن P أعمدتها بالقياسية فمدخلها إحداثيات جديدة ومخرجها قياسية.",
            "فحص سريع: طبّق التحويل ثم عكسه ويجب أن تعود لنقطة البدء تمامًا. اختبار الذهاب والعودة (Round Trip) عادة مهنية في كل تحويلات الإحداثيات بالرسوميات والبيانات.",
          ],
          en: [
            "Converting standard (3, 1) to tilted-basis coordinates solves P·c = (3, 1) giving c = (2, 1), multiplying by P⁻¹. Confusing P with its inverse is the classic error; cure it by remembering P's columns are standard, so input is new coordinates, output standard.",
            "Quick check: apply the conversion then its reverse and you must return exactly to start. Round-trip testing is a professional habit in all graphics and data coordinate conversions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nP = np.array([[1, 1], [1, -1]], dtype=float)\nstandard = np.array([3, 1], dtype=float)\ncoords_b = np.linalg.solve(P, standard)\nprint(coords_b)\nprint(P @ coords_b)",
          explanation: {
            ar: "إحداثيات أساس جديد بحل نظام وفحص ذهاب وعودة.",
            en: "New-basis coordinates by solving, with round-trip check.",
          },
          expectedOutput: "[2. 1.]\n[3. 1.]",
        },
        table: {
          title: {
            ar: "قرار: أي اتجاه تحويل؟",
            en: "Decision: which conversion direction?",
          },
          headers: {
            ar: ["من", "إلى", "الأداة"],
            en: ["From", "To", "Tool"],
          },
          rows: [
            {
              cellsAr: ["إحداثيات أساس جديد", "قياسية", "اضرب في P"],
              cellsEn: ["New-basis coordinates", "Standard", "Multiply by P"],
            },
            {
              cellsAr: [
                "قياسية",
                "إحداثيات أساس جديد",
                "اضرب في P⁻¹ أو حل نظام",
              ],
              cellsEn: [
                "Standard",
                "New-basis coordinates",
                "Multiply by P⁻¹ or solve",
              ],
            },
            {
              cellsAr: [
                "مصفوفة تحويل قياسية",
                "تمثيلها بالأساس الجديد",
                "P⁻¹AP",
              ],
              cellsEn: [
                "Standard transformation matrix",
                "New-basis representation",
                "P⁻¹AP",
              ],
            },
            {
              cellsAr: ["تمثيل بأساس جديد", "قياسية", "P B P⁻¹"],
              cellsEn: ["New-basis representation", "Standard", "P B P⁻¹"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأساس القياسي حالة خاصة",
            en: "Note: standard basis is a special case",
          },
          body: {
            ar: "عند الأساس القياسي P هي الوحدة I فلا يتغير شيء، كما يجب.",
            en: "For the standard basis P is identity I and nothing changes, as it should.",
          },
        },
      },
      {
        title: {
          ar: "التشابه P⁻¹AP: تحويل واحد بلغتين",
          en: "Similarity P⁻¹AP: one transformation, two languages",
        },
        paragraphs: {
          ar: [
            "مصفوفة تمديد قطري بأساس مائل تبدو معقدة قياسيًا، لكن بأساس اتجاهي التمديد قطرية بسيطة. صيغة التشابه P⁻¹AP تنقل التمثيل بين اللغتين، وثوابتها (محدد وأثر وقيم ذاتية) بصمة التحويل الحقيقية لا أثر لغة الوصف.",
            "هذا هو وعد القطرنة (Diagonalization) القادم: إيجاد أساس متجهات ذاتية تصبح فيه المصفوفة قطرية. تغيير الأساس ليس تجميلًا بل استراتيجية حل كاملة.",
          ],
          en: [
            "A diagonal stretch in a tilted basis looks complex in standard terms, but in stretch-direction basis it is simply diagonal. Similarity P⁻¹AP moves representation between languages; its invariants (determinant, trace, eigenvalues) are the transformation's true fingerprint, not description artifacts.",
            "This is the coming diagonalization promise: find an eigenvector basis where the matrix becomes diagonal. Basis change is not cosmetics but a complete solution strategy.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nP = np.array([[1, 1], [1, -1]], dtype=float)\nD = np.diag([2, 1]).astype(float)\nA = P @ D @ np.linalg.inv(P)\nprint(A)\nprint(np.linalg.det(A), np.trace(A))",
          explanation: {
            ar: "مصفوفة قياسية من قطرية بأساس مائل وثوابتها.",
            en: "Standard matrix from a tilted-basis diagonal, with invariants.",
          },
          expectedOutput: "[[1.5 0.5]\n [0.5 1.5]]\n1.9999999999999998 3.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مشابهة لا تعني متساوية",
            en: "Warning: similar does not mean equal",
          },
          body: {
            ar: "P⁻¹AP وA مختلفتان عنصرًا بعنصر؛ تساويهما في الثوابت لا في الشكل.",
            en: "P⁻¹AP and A differ entry by entry; they agree in invariants, not form.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عكس P ومعكوسها",
          en: "Mistake: swapping P and its inverse",
        },
        body: {
          ar: "P تترجم للقياسية ومعكوسها يعود؛ اختبار ذهاب وعودة يكشف الخلط.",
          en: "P translates to standard, its inverse returns; round-trip testing exposes confusion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن المتجه تغيّر بتغير إحداثياته",
          en: "Mistake: thinking the vector changed with coordinates",
        },
        body: {
          ar: "السهم ثابت والوصف يتغير؛ كقياس طول بالسنتيمتر أو البوصة.",
          en: "The arrow is fixed, description changes; like measuring length in centimeters or inches.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أساس غير مستقل لتغيير الأساس",
          en: "Mistake: dependent basis for basis change",
        },
        body: {
          ar: "P يجب أن تكون قابلة للعكس، أي أعمدتها أساس مستقل ممتد.",
          en: "P must be invertible: its columns an independent spanning basis.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحويل إحداثيات ذهابًا وعودة",
          en: "Exercise: coordinate round trip",
        },
        prompt: {
          ar: "بأساس v = (2, 0) وw = (0, 3) حوّل إحداثيات (1, 2) لقياسية ثم عد بها.",
          en: "With basis v = (2, 0), w = (0, 3), convert coordinates (1, 2) to standard and back.",
        },
        requirements: {
          ar: ["مصفوفة P قطرية.", "عودة لنقطة البدء."],
          en: ["Diagonal P matrix.", "Return to start."],
        },
        hint: {
          ar: "P = diag(2, 3) فالقياسية (2, 6).",
          en: "P = diag(2, 3), so standard is (2, 6).",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nP = np.diag([2, 3]).astype(float)\nstandard = P @ np.array([1, 2.])\nprint(standard, np.linalg.solve(P, standard))",
          explanation: {
            ar: "قياسية (2, 6) وعودة إلى (1, 2).",
            en: "Standard (2, 6) and back to (1, 2).",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ثوابت التشابه",
          en: "Exercise: similarity invariants",
        },
        prompt: {
          ar: "تحقق عدديًا أن A = [[1.5, 0.5], [0.5, 1.5]] محددها وأثرها يساويان قطرية diag(2, 1).",
          en: "Verify numerically that A = [[1.5, 0.5], [0.5, 1.5]] has determinant and trace equal to diag(2, 1).",
        },
        requirements: {
          ar: ["محدد وأثر A.", "مقارنة بالقطرية."],
          en: ["Determinant and trace of A.", "Compare with diagonal."],
        },
        hint: {
          ar: "المحدد 2.25 − 0.25 والأثر 3.",
          en: "Determinant 2.25 − 0.25, trace 3.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[1.5, 0.5], [0.5, 1.5]])\nprint(np.linalg.det(A), np.trace(A))",
          explanation: {
            ar: "محدد 2 وأثر 3 كالقطرية diag(2, 1) تمامًا.",
            en: "Determinant 2, trace 3, exactly like diag(2, 1).",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتجه ثابت والإحداثيات وصف بلغة أساس مختار.",
      "P أعمدتها الأساس الجديد قياسيًا وتترجم منه للقياسية، ومعكوسها يعود.",
      "P⁻¹AP تمثيل التحويل نفسه بالأساس الجديد: مصفوفة مشابهة.",
      "المحدد والأثر والقيم الذاتية ثوابت لا تتغير بتغير الأساس.",
      "أساس جيد يبسّط حتى القطرية؛ اختيار اللغة نصف الحل.",
    ],
    takeawaysEn: [
      "Vector is fixed; coordinates describe it in a chosen basis.",
      "P has new basis columns in standard terms, translating to standard; its inverse returns.",
      "P⁻¹AP is the same transformation in the new basis: a similar matrix.",
      "Determinant, trace, and eigenvalues are basis-change invariants.",
      "A good basis simplifies to diagonal; choosing language is half the solution.",
    ],
    glossary: [
      {
        term: "Change of basis",
        termAr: "تغيير الأساس",
        definition: {
          ar: "إعادة كتابة إحداثيات بلغة أساس آخر.",
          en: "Rewriting coordinates in another basis's language.",
        },
      },
      {
        term: "Similar matrices",
        termAr: "مصفوفات مشابهة",
        definition: {
          ar: "تمثلان تحويلًا واحدًا بأساسين مختلفين.",
          en: "Representing one transformation in two bases.",
        },
      },
      {
        term: "Invariant",
        termAr: "ثابت",
        definition: {
          ar: "كمية لا تتغير بتغير الأساس كالمحدد.",
          en: "Quantity unchanged by basis change, like determinant.",
        },
      },
      {
        term: "Trace",
        termAr: "الأثر",
        definition: {
          ar: "مجموع عناصر القطر الرئيسي.",
          en: "Sum of main-diagonal entries.",
        },
      },
      {
        term: "Local coordinates",
        termAr: "إحداثيات محلية",
        definition: {
          ar: "وصف بالنسبة لإطار جسم لا للعالم.",
          en: "Description relative to an object's frame, not the world.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nP = np.array([[1, 1], [1, -1]], dtype=float)\nprint(P @ np.array([2, 1.]))",
    quiz: [
      {
        questionAr:
          "إحداثيات متجه بأساس جديد (2, 1) وP أعمدتها (1,1) و(1,−1). قياسيته؟",
        questionEn:
          "New-basis coordinates (2, 1), P columns (1,1), (1,−1). Standard coordinates?",
        optionsAr: ["(3, 1)", "(2, 1)", "(1, 3)", "(3, 3)"],
        optionsEn: ["(3, 1)", "(2, 1)", "(1, 3)", "(3, 3)"],
        answer: 0,
        explanationAr: "2(1,1) + 1(1,−1) = (3, 1).",
        explanationEn: "2(1,1) + 1(1,−1) = (3, 1).",
      },
      {
        questionAr: "لتحويل قياسية إلى إحداثيات أساس جديد نستخدم؟",
        questionEn: "Converting standard to new-basis coordinates uses?",
        optionsAr: ["P", "P⁻¹ أو حل نظام P·c = x", "منقولة P دائمًا", "محدد P"],
        optionsEn: [
          "P",
          "P⁻¹ or solving P·c = x",
          "Transpose of P always",
          "Determinant of P",
        ],
        answer: 1,
        explanationAr: "P تذهب للقياسية فعكسها يعود منها.",
        explanationEn: "P goes to standard, so its inverse returns from there.",
      },
      {
        questionAr: "أي كمية ثابتة عند تغيير الأساس؟",
        questionEn: "Which quantity is invariant under basis change?",
        optionsAr: [
          "عنصر a_11",
          "الإحداثيات",
          "المحدد (Determinant)",
          "شكل المصفوفة",
        ],
        optionsEn: ["Entry a_11", "Coordinates", "Determinant", "Matrix form"],
        answer: 2,
        explanationAr: "المحدد والأثر والقيم الذاتية بصمة التحويل لا الوصف.",
        explanationEn:
          "Determinant, trace, eigenvalues fingerprint the transformation, not description.",
      },
      {
        questionAr: "P⁻¹AP تعني؟",
        questionEn: "P⁻¹AP means?",
        optionsAr: [
          "مصفوفة جديدة لا علاقة لها بـA",
          "تمثيل A نفسه بالأساس الجديد",
          "معكوس A",
          "منقولة A",
        ],
        optionsEn: [
          "Unrelated new matrix",
          "Representation of A itself in the new basis",
          "Inverse of A",
          "Transpose of A",
        ],
        answer: 3,
        explanationAr: "تشابه: تحويل واحد بلغتين مختلفتين.",
        explanationEn: "Similarity: one transformation in two languages.",
      },
    ],
  },
  {
    slug: "orthogonality-projection",
    titleAr:
      "التعامد (Orthogonality) والإسقاط (Projection): أقرب نقطة وأفضل تقريب",
    titleEn:
      "Orthogonality and projection: closest point and best approximation",
    summaryAr:
      "الإسقاط (Projection) أقرب نقطة في فضاء جزئي إلى متجه خارجي، وخطؤه عمودي على الفضاء. تتعلّم إسقاط متجه على متجه وعلى فضاء أعمدة، ومصفوفة الإسقاط (Projection Matrix)، والمكمل العمودي (Orthogonal Complement)، كأساس للمربعات الصغرى.",
    summaryEn:
      "Projection is the closest point in a subspace to an outside vector; its error is perpendicular to the subspace. You learn projecting onto a vector and a column space, the projection matrix, and orthogonal complement, as least-squares foundation.",
    duration: "90 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: ["الدروس السابقة: الضرب النقطي والتعامد وفضاء الأعمدة."],
    prerequisitesEn: [
      "Previous lessons: dot product, orthogonality, and column space.",
    ],
    objectivesAr: [
      "حساب إسقاط متجه على متجه آخر بصيغة الضرب النقطي.",
      "إثبات أن خطأ الإسقاط عمودي على اتجاه الإسقاط وأنه الأقرب.",
      "بناء مصفوفة إسقاط (Projection Matrix) وفحص تناظرها وتربيعها الذاتي.",
      "إسقاط متجه على فضاء أعمدة وحل المعادلات الطبيعية (Normal Equations).",
      "تعريف المكمل العمودي (Orthogonal Complement) وعلاقته بالفضاءات الأربعة.",
    ],
    objectivesEn: [
      "Compute projection of a vector onto another by the dot-product formula.",
      "Show projection error is perpendicular to the direction and closest.",
      "Build a projection matrix and check symmetry and idempotence.",
      "Project onto a column space and solve the normal equations.",
      "Define orthogonal complement and its relation to the four subspaces.",
    ],
    explanationAr: [
      "إسقاط متجه b على اتجاه a هو أقرب نقطة على خط a إلى b، وصيغته p = ((a·b)/(a·a))·a: معامل قياسي هو مركّبة b على اتجاه a مقيسة بمتجه وحدة. الخطأ e = b − p عمودي على a لأن a·e = 0، وهذا التعامد هو علامة الأقربية: أي نقطة أخرى على الخط أبعد بفيثاغورس.",
      "على فضاء أعمدة A، الإسقاط p = Ax̂ أقرب نقطة في الفضاء إلى b، وخطؤه عمودي على كل أعمدة A: Aᵀ(b − Ax̂) = 0، وهي المعادلات الطبيعية (Normal Equations) AᵀAx̂ = Aᵀb. عندما لا حل دقيقًا لـAx = b، الإسقاط يعطي أفضل تقريب (Best Approximation) بمربعات صغرى.",
      "مصفوفة الإسقاط (Projection Matrix) P = A(AᵀA)⁻¹Aᵀ ترسل أي b إلى إسقاطه، وخصائصها مميزة: متناظرة Pᵀ = P، وتربيعها نفسها P² = P لأن إسقاط نقطة مسقطة لا يغيّرها. المكمل العمودي (Orthogonal Complement) لفضاء هو كل المتجهات العمودية عليه، وكل متجه يتحلل وحيدًا إلى مركّبة في الفضاء ومركّبة في مكمله.",
      "ظل جسم على أرض إسقاط، وأفضل خط مستقيم عبر نقاط متناثرة إسقاط، وضغط إشارة بإسقاطها على فضاء ترددات قليلة إسقاط. التعامد لغة «لا معلومة متبقية في هذا الاتجاه» في الإحصاء والهندسة معًا.",
    ],
    explanationEn: [
      "Projection of b onto direction a is the closest point on a's line to b, formula p = ((a·b)/(a·a))·a: scalar coefficient measuring b's component along a via unit direction. Error e = b − p is perpendicular to a since a·e = 0, and this orthogonality marks closeness: any other line point is farther by Pythagoras.",
      "Onto column space of A, projection p = Ax̂ is the closest space point to b, error perpendicular to every column: Aᵀ(b − Ax̂) = 0, the normal equations AᵀAx̂ = Aᵀb. When Ax = b has no exact solution, projection gives the best least-squares approximation.",
      "Projection matrix P = A(AᵀA)⁻¹Aᵀ sends any b to its projection, with signature properties: symmetric Pᵀ = P, and idempotent P² = P since projecting a projected point changes nothing. Orthogonal complement of a subspace is all vectors perpendicular to it; every vector decomposes uniquely into subspace and complement components.",
      "A body's shadow on ground is projection; best line through scattered points is projection; compressing a signal onto few frequencies is projection. Orthogonality is the language of 'no information left in this direction' in statistics and engineering alike.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: إسقاط متجه على المحور الأفقي الاتجاه وفحص تعامد الخطأ.",
            "(1) السطر الأول اتجاه الإسقاط a أفقيًا. (2) السطر الثاني المتجه b المراد إسقاطه. (3) السطر الثالث المعامل (a·b)/(a·a): البسط 6 والمقام 4 فيساوي 1.5. (4) السطر الرابع الإسقاط p مضاعف a بالمعامل فيساوي (3, 0). (5) السطر الخامس يطبع المعامل والإسقاط. الخطأ (0, 4) عمودي على a كما يجب. غيّر b عموديًا ولاحظ بقاء الإسقاط.",
          ],
          en: [
            "A small example that runs immediately: projecting a vector onto a horizontal direction and checking error orthogonality.",
            "(1) Line one is projection direction a, horizontal. (2) Line two is vector b to project. (3) Line three is coefficient (a·b)/(a·a): numerator 6, denominator 4, equals 1.5. (4) Line four is projection p, a scaled by coefficient, equaling (3, 0). (5) Line five prints coefficient and projection. Error (0, 4) is perpendicular to a as required. Change b vertically and projection stays.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "a = (2, 0)  # اتجاه الإسقاط\nb = (3, 4)  # متجه يُسقَط\ncoef = (a[0]*b[0] + a[1]*b[1]) / (a[0]*a[0] + a[1]*a[1])\np = (coef * a[0], coef * a[1])\nprint(coef, p)",
          explanation: {
            ar: "إسقاط متجه على اتجاه بصيغة الضرب النقطي.",
            en: "Projecting a vector onto a direction by dot-product formula.",
          },
          expectedOutput: "1.5 (3.0, 0.0)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الخطأ العمودي علامة الصواب",
            en: "Tip: perpendicular error signals correctness",
          },
          body: {
            ar: "بعد أي إسقاط افحص تعامد الخطأ؛ إن لم يتعامد فالحساب خطأ لا الهندسة.",
            en: "After any projection check error perpendicularity; if not perpendicular, computation is wrong, not geometry.",
          },
        },
      },
      {
        title: {
          ar: "إسقاط على فضاء أعمدة والمعادلات الطبيعية",
          en: "Projection onto a column space and normal equations",
        },
        paragraphs: {
          ar: [
            "نقاط (0, 1) و(1, 2) و(2, 2) لا يمر بها خط واحد عبر الأصل تمامًا؛ إسقاط متجه القيم b = (1, 2, 2) على فضاء عمود A = (0, 1, 2) يعطي أفضل ميل بمربعات صغرى. المعادلة الطبيعية AᵀAx̂ = Aᵀb هنا عددية واحدة: 5x̂ = 6 فالميل 1.2.",
            "شرط التعامد Aᵀe = 0 يعني الخطأ لا يحمل مركّبة في اتجاهات الأعمدة؛ لو حملها لأمكن تحسين التقريب بتحريك الإسقاط. هذه الجملة هي قلب المربعات الصغرى والانحدار كله.",
          ],
          en: [
            "Points (0, 1), (1, 2), (2, 2) fit no line through origin exactly; projecting values b = (1, 2, 2) onto column space of A = (0, 1, 2) gives best least-squares slope. Normal equation AᵀAx̂ = Aᵀb here is one scalar: 5x̂ = 6, slope 1.2.",
            "Orthogonality condition Aᵀe = 0 means error carries no component along column directions; if it did, moving the projection could improve approximation. This sentence is the heart of least squares and all regression.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[0], [1], [2]], dtype=float)\nb = np.array([1, 2, 2], dtype=float)\nxhat = np.linalg.solve(A.T @ A, A.T @ b)\np = A @ xhat\nprint(xhat, p.ravel(), b - p.ravel())",
          explanation: {
            ar: "أفضل ميل خط عبر الأصل بإسقاط ومعادلات طبيعية.",
            en: "Best slope through origin by projection and normal equations.",
          },
          expectedOutput: "[1.2] [0.  1.2 2.4] [ 1.   0.8 -0.4]",
        },
        table: {
          title: {
            ar: "قرار: إسقاط على ماذا؟",
            en: "Decision: project onto what?",
          },
          headers: {
            ar: ["الهدف", "الأداة", "شرط الخطأ"],
            en: ["Target", "Tool", "Error condition"],
          },
          rows: [
            {
              cellsAr: ["خط اتجاه a", "صيغة (a·b)/(a·a)·a", "e عمودي على a"],
              cellsEn: [
                "Direction line a",
                "Formula (a·b)/(a·a)·a",
                "e perpendicular to a",
              ],
            },
            {
              cellsAr: ["فضاء أعمدة A", "معادلات طبيعية AᵀAx̂=Aᵀb", "Aᵀe = 0"],
              cellsEn: [
                "Column space A",
                "Normal equations AᵀAx̂=Aᵀb",
                "Aᵀe = 0",
              ],
            },
            {
              cellsAr: [
                "فضاء بأساس متعامد معياري",
                "مجموع إسقاطات بسيطة",
                "e عمودي على كل أساس",
              ],
              cellsEn: [
                "Orthonormal basis space",
                "Sum of simple projections",
                "e perpendicular to each basis",
              ],
            },
            {
              cellsAr: ["نقطة داخل الفضاء أصلًا", "هي نفسها", "خطأ صفري"],
              cellsEn: ["Point already in space", "Itself", "Zero error"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إسقاط مرتين كمرة",
            en: "Note: projecting twice equals once",
          },
          body: {
            ar: "P² = P لأن الإسقاط داخل الفضاء أصلًا؛ فحص سريع لصحة مصفوفة إسقاط.",
            en: "P² = P because the projection already lies in the space; a quick projection-matrix check.",
          },
        },
      },
      {
        title: {
          ar: "المكمل العمودي وتحليل متجه",
          en: "Orthogonal complement and vector decomposition",
        },
        paragraphs: {
          ar: [
            "كل متجه b يتحلل وحيدًا إلى p في فضاء جزئي وe في مكمله العمودي (Orthogonal Complement): b = p + e. في المستوى، مكمل خط عبر الأصل هو الخط العمودي عليه، ومكمل المستوى كله {0}، ومكمل {0} المستوى كله. أبعاد الفضاء ومكمله تجمع لبعد الفضاء الكلي.",
            "الفضاءات الأربعة تتزاوج بالمكملات: مكمل فضاء الصفوف هو فضاء العدم، ومكمل فضاء الأعمدة هو العدم الأيسر. خريطة التعامد هذه تلخص حل الأنظمة والتقريب في صورة واحدة.",
          ],
          en: [
            "Every vector b decomposes uniquely into p in a subspace and e in its orthogonal complement: b = p + e. In the plane, complement of a line through origin is the perpendicular line; complement of whole plane is {0}; complement of {0} is whole plane. Subspace and complement dimensions sum to total dimension.",
            "Four subspaces pair by complements: row space complement is null space; column space complement is left null space. This orthogonality map summarizes solving and approximation in one picture.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nb = np.array([3, 4], dtype=float)\np = np.array([3, 0], dtype=float)\ne = b - p\nprint(p, e, p @ e)",
          explanation: {
            ar: "تحليل متجه لإسقاط وخطأ عمودي عليه.",
            en: "Decomposing a vector into projection and perpendicular error.",
          },
          expectedOutput: "[3. 0.] [0. 4.] 0.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معادلات طبيعية وحساسية عددية",
            en: "Warning: normal equations and numerical sensitivity",
          },
          body: {
            ar: "AᵀA قد تسوء تكييفها عدديًا؛ QR في الدرس التالي بديل أأمن حسابيًا.",
            en: "AᵀA can be numerically ill-conditioned; QR next lesson is a safer computational alternative.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إسقاط دون قسمة على a·a",
          en: "Mistake: projection without dividing by a·a",
        },
        body: {
          ar: "المعامل (a·b)/(a·a)؛ إسقاط الصيغة يصح فقط لمتجه وحدة.",
          en: "Coefficient is (a·b)/(a·a); omitting division works only for unit vectors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطأ غير عمودي مقبول",
          en: "Mistake: accepting non-perpendicular error",
        },
        body: {
          ar: "تعامد الخطأ تعريف الأقربية؛ غيابه يعني حسابًا خاطئًا.",
          en: "Error perpendicularity defines closeness; its absence means wrong computation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصفوفة إسقاط غير متناظرة",
          en: "Mistake: non-symmetric projection matrix",
        },
        body: {
          ar: "إسقاط عمودي مصفوفته متناظرة وتربيعها نفسها؛ غير ذلك إسقاط مائل آخر.",
          en: "Orthogonal projection matrix is symmetric and idempotent; otherwise it is an oblique projection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إسقاط على اتجاه مائل",
          en: "Exercise: projection onto a tilted direction",
        },
        prompt: {
          ar: "أسقط b = (4, 2) على a = (1, 1) وتحقق من تعامد الخطأ.",
          en: "Project b = (4, 2) onto a = (1, 1) and verify error orthogonality.",
        },
        requirements: {
          ar: ["معامل وإسقاط.", "فحص a·e = 0."],
          en: ["Coefficient and projection.", "Check a·e = 0."],
        },
        hint: {
          ar: "المعامل 6/2 = 3 فالإسقاط (3, 3).",
          en: "Coefficient 6/2 = 3, projection (3, 3).",
        },
        solution: {
          language: "python",
          code: "import numpy as np\na = np.array([1, 1], dtype=float)\nb = np.array([4, 2], dtype=float)\np = (a @ b) / (a @ a) * a\nprint(p, a @ (b - p))",
          explanation: {
            ar: "إسقاط (3, 3) وخطأ (1, −1) عمودي على a.",
            en: "Projection (3, 3), error (1, −1) perpendicular to a.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مصفوفة إسقاط وخصائصها",
          en: "Exercise: projection matrix properties",
        },
        prompt: {
          ar: "لمصفوفة إسقاط على محور x ‏P = [[1, 0], [0, 0]] تحقق من P² = P وتناظرها.",
          en: "For x-axis projection P = [[1, 0], [0, 0]], verify P² = P and symmetry.",
        },
        requirements: {
          ar: ["تربيع المصفوفة.", "مقارنة بالمنقولة."],
          en: ["Square the matrix.", "Compare with transpose."],
        },
        hint: {
          ar: "ضرب قطري بسيط.",
          en: "Simple diagonal multiplication.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nP = np.array([[1, 0], [0, 0]], dtype=float)\nprint(P @ P, P.T)",
          explanation: {
            ar: "التربيع يعيد P والمنقولة تساويها.",
            en: "Squaring returns P and transpose equals it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إسقاط b على a أقرب نقطة على خطه وصيغته ((a·b)/(a·a))a.",
      "خطأ الإسقاط عمودي على فضاء الإسقاط، وهو علامة الأقربية.",
      "المعادلات الطبيعية AᵀAx̂ = Aᵀb شرط تعامد الخطأ على الأعمدة.",
      "مصفوفة الإسقاط متناظرة وتربيعها نفسها P² = P.",
      "كل متجه يتحلل وحيدًا لمركّبة فضاء ومركّبة مكمل عمودي.",
    ],
    takeawaysEn: [
      "Projection of b onto a is closest line point, formula ((a·b)/(a·a))a.",
      "Projection error is perpendicular to the subspace, marking closeness.",
      "Normal equations AᵀAx̂ = Aᵀb state error orthogonality to columns.",
      "Projection matrix is symmetric and idempotent P² = P.",
      "Every vector decomposes uniquely into subspace and orthogonal-complement parts.",
    ],
    glossary: [
      {
        term: "Projection",
        termAr: "الإسقاط",
        definition: {
          ar: "أقرب نقطة في فضاء جزئي إلى متجه.",
          en: "Closest subspace point to a vector.",
        },
      },
      {
        term: "Orthogonal complement",
        termAr: "المكمل العمودي",
        definition: {
          ar: "كل المتجهات العمودية على فضاء جزئي.",
          en: "All vectors perpendicular to a subspace.",
        },
      },
      {
        term: "Normal equations",
        termAr: "المعادلات الطبيعية",
        definition: {
          ar: "AᵀAx̂ = Aᵀb شرط تعامد الخطأ.",
          en: "AᵀAx̂ = Aᵀb, error orthogonality condition.",
        },
      },
      {
        term: "Idempotent",
        termAr: "تربيع ذاتي",
        definition: {
          ar: "P² = P كما في مصفوفات الإسقاط.",
          en: "P² = P, as in projection matrices.",
        },
      },
      {
        term: "Best approximation",
        termAr: "أفضل تقريب",
        definition: {
          ar: "أقرب نقطة فضاء لهدف خارجي.",
          en: "Closest subspace point to an outside target.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\na = np.array([1, 1], dtype=float)\nb = np.array([4, 2], dtype=float)\nprint((a @ b) / (a @ a) * a)",
    quiz: [
      {
        questionAr: "إسقاط (5, 3) على المحور الأفقي اتجاه (1, 0)؟",
        questionEn: "Projection of (5, 3) onto horizontal direction (1, 0)?",
        optionsAr: ["(5, 0)", "(0, 3)", "(5, 3)", "(0, 0)"],
        optionsEn: ["(5, 0)", "(0, 3)", "(5, 3)", "(0, 0)"],
        answer: 0,
        explanationAr: "أقرب نقطة على محور x هي (5, 0) وخطؤها عمودي.",
        explanationEn: "Closest x-axis point is (5, 0), error perpendicular.",
      },
      {
        questionAr: "معامل إسقاط b على a يساوي؟",
        questionEn: "Coefficient projecting b onto a equals?",
        optionsAr: ["a·b فقط", "(a·b)/(a·a)", "|b|/|a|", "a·a"],
        optionsEn: ["a·b only", "(a·b)/(a·a)", "|b|/|a|", "a·a"],
        answer: 1,
        explanationAr: "قسمة على a·a تصحح طول اتجاه الإسقاط.",
        explanationEn: "Dividing by a·a corrects projection direction length.",
      },
      {
        questionAr: "المعادلات الطبيعية AᵀAx̂ = Aᵀb تعبّر عن؟",
        questionEn: "Normal equations AᵀAx̂ = Aᵀb express?",
        optionsAr: [
          "تساوي A وb",
          "تعامد الخطأ على أعمدة A",
          "انفراد A",
          "تناظر A",
        ],
        optionsEn: [
          "A equals b",
          "Error orthogonality to A's columns",
          "A singularity",
          "A symmetry",
        ],
        answer: 2,
        explanationAr: "Aᵀ(b − Ax̂) = 0 شرط أقربية الإسقاط.",
        explanationEn: "Aᵀ(b − Ax̂) = 0 is projection closeness condition.",
      },
      {
        questionAr: "أي خاصية لمصفوفة إسقاط عمودي P؟",
        questionEn: "Which property holds for orthogonal projection matrix P?",
        optionsAr: [
          "P² = 0",
          "محددها 1 دائمًا",
          "غير متناظرة",
          "P² = P ومتناظرة",
        ],
        optionsEn: [
          "P² = 0",
          "Determinant always 1",
          "Non-symmetric",
          "P² = P and symmetric",
        ],
        answer: 3,
        explanationAr: "إسقاط المسقط لا يغيّره، والتناظر بصمة التعامد.",
        explanationEn:
          "Projecting the projected changes nothing; symmetry fingerprints orthogonality.",
      },
    ],
  },
  {
    slug: "gram-schmidt-qr",
    titleAr:
      "غرام-شميدت (Gram-Schmidt) وتحليل QR: أساس متعامد معياري وحل مستقر",
    titleEn:
      "Gram-Schmidt and QR factorization: orthonormal basis and stable solving",
    summaryAr:
      "عملية غرام-شميدت (Gram-Schmidt Process) تحوّل أساسًا إلى أساس متعامد معياري (Orthonormal Basis) بطرح الإسقاطات والتطبيع، وتحليل QR يكتب A = QR. تتعلّم الخطوات، وخصائص Q، وحل الأنظمة والمربعات الصغرى بـQR بثبات عددي أفضل من المعادلات الطبيعية.",
    summaryEn:
      "Gram-Schmidt turns a basis into an orthonormal basis by subtracting projections and normalizing; QR factorization writes A = QR. You learn the steps, Q properties, and solving systems and least squares by QR with better numerical stability than normal equations.",
    duration: "95 دقيقة",
    source: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    prerequisitesAr: ["الدرس السابق: الإسقاط والتعامد والمكمل العمودي."],
    prerequisitesEn: [
      "Previous lesson: projection, orthogonality, orthogonal complement.",
    ],
    objectivesAr: [
      "تنفيذ غرام-شميدت (Gram-Schmidt) على متجهين وثلاثة بطرح إسقاطات وتطبيع.",
      "تعريف أساس متعامد معياري (Orthonormal Basis) وفحص QᵀQ = I.",
      "شرح تحليل QR ومعنى R المثلثية العلوية ومعاملات الإسقاط.",
      "حل مربعات صغرى بـQR دون تشكيل AᵀA.",
      "مقارنة ثبات QR العددي بالمعادلات الطبيعية واختيار الأداة.",
    ],
    objectivesEn: [
      "Run Gram-Schmidt on two and three vectors by subtracting projections and normalizing.",
      "Define orthonormal basis and verify QᵀQ = I.",
      "Explain QR factorization and upper-triangular R projection coefficients.",
      "Solve least squares by QR without forming AᵀA.",
      "Compare QR numerical stability with normal equations and choose the tool.",
    ],
    explanationAr: [
      "غرام-شميدت (Gram-Schmidt Process) يبني أساسًا متعامدًا معياريًا (Orthonormal Basis) خطوة خطوة: طبّع الأول، واطرح من الثاني إسقاطه على الأول ثم طبّع الباقي، واطرح من الثالث إسقاطيه على السابقين ثم طبّع. كل خطوة تزيل ما تكرر من اتجاهات سابقة وتبقي الجديد فقط، فيبقى الامتداد نفسه بأعمدة متعامدة طولها واحد.",
      "مصفوفة Q أعمدتها أساس متعامد معياري تحقق QᵀQ = I، فمعكوسها منقولتها إن كانت مربعة، وحفظها الأطوال والزوايا يجعلها مثالية عدديًا. إسقاط متجه على فضائها مجموع إسقاطات بسيطة على كل عمود دون حل نظام، لأن التعامد يفك الارتباط بين المعاملات.",
      "تحليل QR يكتب A = QR حيث Q متعامدة الأعمدة وR مثلثية علوية (Upper Triangular) معاملاتها إسقاطات أعمدة A على أعمدة Q وأطوال البواقي على قطرها. حل Ax = b يصبح Rx = Qᵀb تعويضًا خلفيًا، والمربعات الصغرى Rx̂ = Qᵀb دون تشكيل AᵀA سيئة التكييف.",
      "في الإنتاج، QR ركن مكتبات الجبر الخطي العددي لحل الأنظمة والمربعات الصغرى والقيم الذاتية، ونسخته المعدّلة (Modified Gram-Schmidt) وانعكاسات هاوسهولدر (Householder Reflections) أثبت عدديًا من الصيغة الكلاسيكية عند أعمدة شبه مرتبطة.",
    ],
    explanationEn: [
      "Gram-Schmidt builds an orthonormal basis step by step: normalize the first; subtract from the second its projection on the first, normalize the remainder; subtract from the third its projections on both previous, normalize. Each step removes what repeats previous directions, keeping only the new, preserving span with perpendicular unit columns.",
      "Matrix Q with orthonormal columns satisfies QᵀQ = I; if square its inverse is its transpose, and preserving lengths and angles makes it numerically ideal. Projecting onto its space is a sum of simple per-column projections without solving a system, since orthogonality decouples coefficients.",
      "QR factorization writes A = QR with Q orthonormal-columned and R upper triangular whose entries are projections of A's columns on Q's columns and remainder lengths on its diagonal. Solving Ax = b becomes Rx = Qᵀb back substitution; least squares Rx̂ = Qᵀb without forming ill-conditioned AᵀA.",
      "In production, QR is a cornerstone of numerical linear algebra libraries for systems, least squares, and eigenvalues; modified Gram-Schmidt and Householder reflections are numerically stabler than the classical form for near-dependent columns.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: تعامد متجهين بطرح إسقاط الثاني على الأول.",
            "(1) السطر الأول يستورد NumPy للحساب المتجهي. (2) السطران الثاني والثالث المتجهان a وb المراد تعامدهما. (3) السطر الرابع إسقاط b على a بصيغة الدرس السابق ويساوي (1, 1). (4) السطر الخامس الباقي العمودي orth بطرح الإسقاط من b فيساوي (1, −1). (5) السطر السادس يطبع الإسقاط والباقي وضربهما النقطي صفرًا تأكيدًا للتعامد. التطبيع بعدها يقسم كلًا على طوله.",
          ],
          en: [
            "A small example that runs immediately: orthogonalizing two vectors by subtracting the second's projection on the first.",
            "(1) Line one imports NumPy for vector computation. (2) Lines two and three are vectors a and b to orthogonalize. (3) Line four projects b onto a by last lesson's formula, equaling (1, 1). (4) Line five is perpendicular remainder orth, b minus projection, equaling (1, −1). (5) Line six prints projection, remainder, and zero dot product confirming orthogonality. Normalizing then divides each by its length.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\na = np.array([1, 1], dtype=float)  # متجه أول\nb = np.array([2, 0], dtype=float)  # متجه ثانٍ\nproj = (a @ b) / (a @ a) * a\north = b - proj\nprint(proj, orth, a @ orth)",
          explanation: {
            ar: "خطوة غرام-شميدت: طرح إسقاط لباقٍ عمودي.",
            en: "Gram-Schmidt step: subtract projection for perpendicular remainder.",
          },
          expectedOutput: "[1. 1.] [ 1. -1.] 0.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اطرح ما تكرر",
            en: "Tip: subtract what repeats",
          },
          body: {
            ar: "كل متجه جديد: احذف مركّباته على الاتجاهات السابقة، والباقي هو جديده الحقيقي.",
            en: "Each new vector: remove its components along previous directions; remainder is its true novelty.",
          },
        },
      },
      {
        title: {
          ar: "تحليل QR وحل مربعات صغرى مستقر",
          en: "QR factorization and stable least squares",
        },
        paragraphs: {
          ar: [
            "لأعمدة A نفسها، غرام-شميدت يعطي Q وR بحيث A = QR، وقطر R أطوال بواقي التعامد؛ صفر على القطر يعني عمودًا مرتبكًا بسابقيه. حل المربعات الصغرى Rx̂ = Qᵀb يتجنب AᵀA التي تربّع سوء التكييف (Condition Number) وتضخّم أخطاء التقريب.",
            "قاعدة عملية: معادلات طبيعية للاشتقاق والفهم وأحجام صغيرة حسنة التكييف، وQR للحساب الإنتاجي والبيانات الحقيقية. معرفة لماذا تختلف الأدوات أهم من حفظ أسمائها.",
          ],
          en: [
            "For A's own columns, Gram-Schmidt gives Q and R with A = QR; R's diagonal holds orthogonalization remainder lengths; a zero diagonal means a column dependent on predecessors. Least squares Rx̂ = Qᵀb avoids AᵀA, which squares the condition number and amplifies rounding errors.",
            "Practical rule: normal equations for derivation, understanding, and small well-conditioned sizes; QR for production computation and real data. Knowing why tools differ matters more than memorizing names.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[1, 1], [1, 0], [0, 1]], dtype=float)\nb = np.array([2, 1, 1], dtype=float)\nQ, R = np.linalg.qr(A)\nxhat = np.linalg.solve(R, Q.T @ b)\nprint(np.round(Q.T @ Q, 6))\nprint(xhat)",
          explanation: {
            ar: "تحليل QR وفحص تعامد Q وحل مربعات صغرى.",
            en: "QR factorization, Q orthogonality check, least-squares solve.",
          },
          expectedOutput: "[[1. 0.]\n [0. 1.]]\n[1. 1.]",
        },
        table: {
          title: {
            ar: "قرار: أي أداة حل؟",
            en: "Decision: which solving tool?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "السبب"],
            en: ["Case", "Tool", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "اشتقاق وفهم نظري",
                "معادلات طبيعية",
                "صيغة صريحة واضحة",
              ],
              cellsEn: [
                "Derivation and theory",
                "Normal equations",
                "Explicit clear formula",
              ],
            },
            {
              cellsAr: ["بيانات حقيقية إنتاجية", "QR", "ثبات عددي أفضل"],
              cellsEn: [
                "Real production data",
                "QR",
                "Better numerical stability",
              ],
            },
            {
              cellsAr: [
                "أنظمة متكررة بنفس A",
                "LU أو QR مخزّن",
                "تحليل مرة وحل مرارًا",
              ],
              cellsEn: [
                "Repeated systems, same A",
                "Stored LU or QR",
                "Factor once, solve repeatedly",
              ],
            },
            {
              cellsAr: [
                "أعمدة شبه مرتبطة",
                "QR بهاوسهولدر أو SVD",
                "كشف رتبة وحساسية",
              ],
              cellsEn: [
                "Near-dependent columns",
                "Householder QR or SVD",
                "Rank and sensitivity detection",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Q تحفظ الأطوال",
            en: "Note: Q preserves lengths",
          },
          body: {
            ar: "ضرب متجه في Q متعامدة الأعمدة لا يغيّر طوله؛ لهذا أخطاؤها العددية لا تتضخم.",
            en: "Multiplying by orthonormal-column Q preserves length; hence its numerical errors do not amplify.",
          },
        },
      },
      {
        title: {
          ar: "أساس متعامد معياري يبسّط الإسقاط",
          en: "Orthonormal basis simplifies projection",
        },
        paragraphs: {
          ar: [
            "بأساس متعامد معياري q1 وq2 إسقاط b هو (q1·b)q1 + (q2·b)q2 مباشرة، كل معامل ضرب نقطي واحد بلا نظام معادلات. لهذا تحويلات فورييه والمويجات (Wavelets) قواعد متعامدة: معاملات مستقلة تُحسب وتُضغط وتُصفّى منفصلة.",
            "ثمن التعامد حساب تحليل مرة واحدة، وربحه كل عملية لاحقة أبسط وأثبت. مقايضة تحليل مسبق مقابل بساطة متكررة نمط هندسي عام يتجاوز الجبر الخطي.",
          ],
          en: [
            "With orthonormal basis q1, q2, projection of b is (q1·b)q1 + (q2·b)q2 directly, each coefficient one dot product, no system. Hence Fourier and wavelet transforms are orthogonal bases: independent coefficients computed, compressed, and filtered separately.",
            "Orthogonalization costs one factorization; profit is every later operation simpler and stabler. Upfront factorization versus repeated simplicity is a general engineering trade-off beyond linear algebra.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nq1 = np.array([1, 1], dtype=float) / np.sqrt(2)\nq2 = np.array([1, -1], dtype=float) / np.sqrt(2)\nb = np.array([3, 1], dtype=float)\np = (q1 @ b) * q1 + (q2 @ b) * q2\nprint(p)",
          explanation: {
            ar: "إسقاط بأساس متعامد معياري مجموع إسقاطين بسيطين.",
            en: "Projection by orthonormal basis as sum of two simple projections.",
          },
          expectedOutput: "[3. 1.]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: غرام-شميدت كلاسيكي وحساسية",
            en: "Warning: classical Gram-Schmidt sensitivity",
          },
          body: {
            ar: "عند أعمدة شبه مرتبطة يفقد الكلاسيكي تعامده عدديًا؛ المعدّل وهاوسهولدر أثبت.",
            en: "With near-dependent columns classical Gram-Schmidt loses orthogonality numerically; modified and Householder are stabler.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطبيع قبل طرح الإسقاطات",
          en: "Mistake: normalizing before subtracting projections",
        },
        body: {
          ar: "الترتيب: اطرح إسقاطات السابقين أولًا ثم طبّع الباقي.",
          en: "Order: subtract previous projections first, then normalize remainder.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: QᵀQ = I لكل Q مستطيلة بمعنى معكوس كامل",
          en: "Mistake: QᵀQ = I as full inverse for rectangular Q",
        },
        body: {
          ar: "للمستطيلة QᵀQ = I لكن QQᵀ إسقاط لا وحدة كاملة.",
          en: "For rectangular Q, QᵀQ = I but QQᵀ is a projection, not full identity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معادلات طبيعية لبيانات سيئة التكييف",
          en: "Mistake: normal equations for ill-conditioned data",
        },
        body: {
          ar: "AᵀA تربّع سوء التكييف؛ QR أأمن إنتاجيًا.",
          en: "AᵀA squares ill-conditioning; QR is safer in production.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: غرام-شميدت لمتجهين",
          en: "Exercise: Gram-Schmidt on two vectors",
        },
        prompt: {
          ar: "عامد وطبّع a = (3, 0) وb = (1, 1) بغرام-شميدت وتحقق من QᵀQ = I.",
          en: "Orthogonalize and normalize a = (3, 0), b = (1, 1) by Gram-Schmidt and verify QᵀQ = I.",
        },
        requirements: {
          ar: ["باقٍ عمودي قبل التطبيع.", "فحص تعامد معياري."],
          en: [
            "Perpendicular remainder before normalizing.",
            "Orthonormality check.",
          ],
        },
        hint: {
          ar: "إسقاط b على a هو (1, 0) والباقي (0, 1).",
          en: "Projection of b on a is (1, 0), remainder (0, 1).",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[3, 1], [0, 1]], dtype=float)\nQ, R = np.linalg.qr(A)\nprint(np.round(Q.T @ Q, 6))\nprint(np.round(R, 6))",
          explanation: {
            ar: "Q متعامدة معيارية وR مثلثية علوية.",
            en: "Q orthonormal, R upper triangular.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مربعات صغرى بـQR",
          en: "Exercise: least squares by QR",
        },
        prompt: {
          ar: "حل مربعات صغرى A = [[1], [2]] وb = (1, 3) بـQR وقارن بالمعادلة الطبيعية.",
          en: "Solve least squares A = [[1], [2]], b = (1, 3) by QR and compare with normal equation.",
        },
        requirements: {
          ar: ["حل QR.", "تحقق طبيعي 5x = 7."],
          en: ["QR solution.", "Normal check 5x = 7."],
        },
        hint: {
          ar: "الميل الأمثل 7/5 = 1.4.",
          en: "Best slope 7/5 = 1.4.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[1], [2]], dtype=float)\nb = np.array([1, 3], dtype=float)\nQ, R = np.linalg.qr(A)\nprint(np.linalg.solve(R, Q.T @ b))",
          explanation: {
            ar: "الحل 1.4 مطابق للمعادلة الطبيعية.",
            en: "Solution 1.4 matching the normal equation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "غرام-شميدت يطرح الإسقاطات على السابقين ثم يطبّع الباقي.",
      "أساس متعامد معياري أعمدته Q تحقق QᵀQ = I وتحفظ الأطوال.",
      "تحليل QR يكتب A = QR وR مثلثية علوية بمعاملات إسقاط.",
      "مربعات صغرى بـQR تتجنب AᵀA وأثبت عدديًا.",
      "إسقاط بأساس متعامد معياري مجموع معاملات ضرب نقطي مستقلة.",
    ],
    takeawaysEn: [
      "Gram-Schmidt subtracts projections on predecessors, then normalizes remainder.",
      "Orthonormal basis columns Q satisfy QᵀQ = I and preserve lengths.",
      "QR factorization writes A = QR, R upper triangular with projection coefficients.",
      "Least squares by QR avoids AᵀA and is numerically stabler.",
      "Orthonormal projection is a sum of independent dot-product coefficients.",
    ],
    glossary: [
      {
        term: "Gram-Schmidt",
        termAr: "غرام-شميدت",
        definition: {
          ar: "تعامد متجهات بطرح إسقاطات وتطبيع.",
          en: "Orthogonalizing vectors by subtracting projections and normalizing.",
        },
      },
      {
        term: "Orthonormal",
        termAr: "متعامد معياري",
        definition: {
          ar: "متعامد وطول كل متجه واحد.",
          en: "Perpendicular with each vector unit length.",
        },
      },
      {
        term: "QR factorization",
        termAr: "تحليل QR",
        definition: {
          ar: "كتابة A = QR بمتعامدة ومثلثية علوية.",
          en: "Writing A = QR with orthogonal and upper-triangular factors.",
        },
      },
      {
        term: "Condition number",
        termAr: "عدد التكييف",
        definition: {
          ar: "مقياس حساسية الحل لأخطاء المدخلات.",
          en: "Measure of solution sensitivity to input errors.",
        },
      },
      {
        term: "Householder reflection",
        termAr: "انعكاس هاوسهولدر",
        definition: {
          ar: "انعكاس مستقر عدديًا لبناء QR.",
          en: "Numerically stable reflection for building QR.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[1, 1], [1, 0], [0, 1]], dtype=float)\nQ, R = np.linalg.qr(A)\nprint(np.round(A - Q @ R, 6))",
    quiz: [
      {
        questionAr: "خطوة غرام-شميدت الثانية لمتجه b بعد a؟",
        questionEn: "Second Gram-Schmidt step for b after a?",
        optionsAr: [
          "طبّع b كما هو",
          "اطرح إسقاط b على a ثم طبّع الباقي",
          "اجمع a وb",
          "اضرب a في b",
        ],
        optionsEn: [
          "Normalize b as is",
          "Subtract b's projection on a, normalize remainder",
          "Add a and b",
          "Multiply a by b",
        ],
        answer: 0,
        explanationAr: "إزالة مركّبة الاتجاه السابق تبقي الجديد العمودي.",
        explanationEn:
          "Removing previous-direction component leaves perpendicular novelty.",
      },
      {
        questionAr: "Q أعمدتها متعامدة معيارية. QᵀQ تساوي؟",
        questionEn: "Q has orthonormal columns. QᵀQ equals?",
        optionsAr: ["صفر", "Q نفسها", "مصفوفة الوحدة I", "منقولة Q"],
        optionsEn: ["Zero", "Q itself", "Identity matrix I", "Transpose of Q"],
        answer: 1,
        explanationAr: "ضرب عمود في نفسه 1 وفي غيره صفر بالتعامد المعياري.",
        explanationEn:
          "Column dotted with itself is 1, with others zero, by orthonormality.",
      },
      {
        questionAr: "R في تحليل QR شكلها؟",
        questionEn: "Shape of R in QR factorization?",
        optionsAr: [
          "قطرية دائمًا",
          "مثلثية سفلية",
          "متناظرة",
          "مثلثية علوية (Upper Triangular)",
        ],
        optionsEn: [
          "Always diagonal",
          "Lower triangular",
          "Symmetric",
          "Upper triangular",
        ],
        answer: 2,
        explanationAr: "كل عمود A تركيب أعمدة Q حتى موضعه فقط.",
        explanationEn:
          "Each A column combines Q columns only up to its position.",
      },
      {
        questionAr: "لماذا QR أفضل من معادلات طبيعية إنتاجيًا؟",
        questionEn: "Why is QR better than normal equations in production?",
        optionsAr: [
          "أسرع دائمًا بلا استثناء",
          "يتجنب AᵀA التي تربّع سوء التكييف",
          "لا يحتاج مصفوفات",
          "يعطي حلًا مختلفًا رياضيًا",
        ],
        optionsEn: [
          "Always faster without exception",
          "Avoids AᵀA squaring ill-conditioning",
          "Needs no matrices",
          "Gives mathematically different solution",
        ],
        answer: 3,
        explanationAr: "الحل الرياضي نفسه بثبات عددي أفضل.",
        explanationEn:
          "Same mathematical solution with better numerical stability.",
      },
    ],
  },
];
