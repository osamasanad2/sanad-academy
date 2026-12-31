import type { CourseLesson } from "@/data/course-types";

export const linearAlgebraUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "linear-systems-gaussian-elimination",
    titleAr:
      "الأنظمة الخطية (Linear Systems) وحذف غاوس (Gaussian Elimination): من معادلات إلى حل مضمون",
    titleEn:
      "Linear systems and Gaussian elimination: from equations to a guaranteed solution",
    summaryAr:
      "النظام الخطي (Linear System) Ax = b قلب الجبر الخطي التطبيقي. تتعلّم المصفوفة الموسّعة (Augmented Matrix)، وعمليات الصفوف الأولية (Elementary Row Operations)، وحذف غاوس (Gaussian Elimination) والتعويض الخلفي (Back Substitution)، وتصنيف الحلول: وحيد أو لا حل أو حلول لا نهائية.",
    summaryEn:
      "The linear system Ax = b is the heart of applied linear algebra. You learn the augmented matrix, elementary row operations, Gaussian elimination with back substitution, and classifying solutions: unique, none, or infinitely many.",
    duration: "95 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/row-reduction.html",
    prerequisitesAr: [
      "الدروس السابقة: ضرب المصفوفات وقراءة Ax تركيبًا خطيًا للأعمدة.",
    ],
    prerequisitesEn: [
      "Previous lessons: matrix multiplication and Ax as a column combination.",
    ],
    objectivesAr: [
      "ترجمة نظام معادلات إلى Ax = b ومصفوفة موسّعة (Augmented Matrix).",
      "تنفيذ عمليات الصفوف الأولية (Elementary Row Operations) دون تغيير الحلول.",
      "حل نظام بحذف غاوس (Gaussian Elimination) والتعويض الخلفي (Back Substitution).",
      "تصنيف الحلول من المحاور (Pivots): وحيد أو لا حل أو لا نهائي.",
      "قراءة النظام هندسيًا تقاطع خطوط ومستويات، وعموديًا تركيبًا خطيًا.",
    ],
    objectivesEn: [
      "Translate equations into Ax = b and an augmented matrix.",
      "Perform elementary row operations without changing solutions.",
      "Solve a system by Gaussian elimination and back substitution.",
      "Classify solutions from pivots: unique, none, or infinitely many.",
      "Read the system geometrically as intersecting lines/planes and column-wise as a combination.",
    ],
    explanationAr: [
      "نظام خطي (Linear System) مثل 2x + y = 5 وx − 3y = −1 يُكتب Ax = b حيث A معاملات وx مجاهيل وb ثوابت. صورتان للفهم: صفوف (Row Picture) خطان يتقاطعان في نقطة الحل، وأعمدة (Column Picture) سؤال: أي تركيب خطي (Linear Combination) من أعمدة A يعطي b؟ الصورة الثانية تربط الحل بالامتداد (Span) لاحقًا.",
      "المصفوفة الموسّعة (Augmented Matrix) تلصق b عمودًا أخيرًا بـA، وعمليات الصفوف الأولية (Elementary Row Operations) ثلاث: تبديل صفين، ضرب صف في عدد غير صفري، وإضافة مضاعف صف إلى آخر. كلها لا تغيّر مجموعة الحلول لأنها عمليات قابلة للعكس على المعادلات، كإعادة ترتيب شروط دون تغيير معناها.",
      "حذف غاوس (Gaussian Elimination) يستخدم المحور (Pivot) الأول لتصفير ما تحته، ثم المحور الثاني، حتى شكل مثلثي علوي (Upper Triangular) يُحل بالتعويض الخلفي (Back Substitution) من آخر معادلة. عدد العمليات يقارب n³/3 لنظام n×n، وهو سبب أن حل الأنظمة الكبيرة يحتاج خوارزميات ومصفوفات متناثرة لا حسابًا يدويًا.",
      "مصير الحل يظهر في المحاور: محور في كل عمود مجاهيل يعني حلًا وحيدًا (Unique Solution)، وصف «0 = 5» يعني لا حل (No Solution) لتناقض الشروط، وعمود بلا محور يعني متغيرًا حرًا (Free Variable) وحلولًا لا نهائية (Infinitely Many). تشخيص الحالة قبل الحساب مهارة مهنية في النمذجة والهندسة.",
    ],
    explanationEn: [
      "A linear system such as 2x + y = 5, x − 3y = −1 is written Ax = b with coefficients A, unknowns x, constants b. Two pictures: rows as two lines intersecting at the solution point; columns asking which linear combination of A's columns gives b. The second picture connects solving to span later.",
      "The augmented matrix appends b as a last column to A, and elementary row operations are three: swap rows, scale a row by a nonzero number, add a multiple of one row to another. None changes the solution set because each is a reversible operation on the equations, like reordering conditions without changing meaning.",
      "Gaussian elimination uses the first pivot to zero below it, then the second, reaching upper triangular form solved by back substitution from the last equation. Cost is about n³/3 for an n×n system, why large systems need algorithms and sparse matrices, not hand computation.",
      "The solution's fate shows in pivots: a pivot in every unknown column means a unique solution; a row '0 = 5' means no solution from contradictory conditions; a column without a pivot means a free variable and infinitely many solutions. Diagnosing the case before computing is a professional modeling skill.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: معادلتان بمجهولين نحلّهما بالحذف يدويًا في الكود. غيّر ثابتًا ولاحظ الحل.",
            "(1) السطر الأول تعليق يعرض المعادلتين؛ التعليقات في أمثلة الرياضيات جزء من الشرح لا زخرفة. (2) السطر الثاني تعليق يشرح خطوة الحذف: ضرب المعادلة الثانية في 2 وطرحها يلغي x ويبقي 7y = 7. (3) السطر الثالث فارغ للفصل البصري بين الشرح والحساب. (4) السطر الرابع يحسب y = 1 من المعادلة المختصرة. (5) السطر الخامس يعوّض y في المعادلة الأولى: x = (5 − 1)/2 = 2، وهو التعويض الخلفي (Back Substitution). (6) السطر السادس يطبع الحل (2.0, 1.0). تحقق: 2×2 + 1 = 5 و2 − 3 = −1.",
          ],
          en: [
            "A small example that runs immediately: two equations, two unknowns, solved by elimination in code. Change a constant and watch the solution.",
            "(1) Line one is a comment showing both equations; comments in math examples are part of the explanation. (2) Line two comments the elimination step: doubling the second equation and subtracting removes x, leaving 7y = 7. (3) Line three is blank, visually separating explanation from computation. (4) Line four computes y = 1 from the reduced equation. (5) Line five substitutes y into the first equation: x = (5 − 1)/2 = 2, the back substitution. (6) Line six prints the solution (2.0, 1.0). Check: 2×2 + 1 = 5 and 2 − 3 = −1.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# 2x + y = 5 و x - 3y = -1\n# نضرب الثانية في 2 ونطرح: 7y = 7\n\ny = 7 / 7\nx = (5 - y) / 2\nprint(x, y)",
          explanation: {
            ar: "حل نظام 2×2 بالحذف ثم التعويض الخلفي.",
            en: "Solving a 2×2 system by elimination then back substitution.",
          },
          expectedOutput: "2.0 1.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق بالتعويض دائمًا",
            en: "Tip: always verify by substitution",
          },
          body: {
            ar: "عوّض الحل في المعادلات الأصلية لا المختصرة؛ خطأ الحذف يختبئ في المختصرة ويظهر في الأصلية.",
            en: "Substitute into the original equations, not the reduced ones; elimination errors hide in the reduced form and show in the original.",
          },
        },
      },
      {
        title: {
          ar: "حذف غاوس على مصفوفة موسّعة 3×3",
          en: "Gaussian elimination on a 3×3 augmented matrix",
        },
        paragraphs: {
          ar: [
            "نظام ثلاث معادلات: x + y + z = 6، و2y + 5z = −4، و2x + 5y − z = 27. بالحذف المنظم نصل إلى مثلث علوي ثم تعويض خلفي يعطي (5, 3, −2). الكود التالي يستخدم NumPy لحل النظام، لكن اقرأه بوصفه تنفيذًا آليًا لخطوات الحذف التي تعرفها لا صندوقًا أسود.",
            "في الممارسة لا تحسب معكوسًا لحل نظام؛ الحذف أسرع وأدق عدديًا. اختيار محور كبير القيمة (Partial Pivoting) بتبديل الصفوف يحمي من أخطاء التقريب عند قسمة على عدد صغير، وهو تفصيل تنفّذه المكتبات عنك لكن فهمه يفسر تحذيراتها.",
          ],
          en: [
            "Three equations: x + y + z = 6, 2y + 5z = −4, 2x + 5y − z = 27. Organized elimination reaches an upper triangle, then back substitution gives (5, 3, −2). The code uses NumPy to solve, but read it as automating the elimination steps you know, not a black box.",
            "In practice never compute an inverse to solve a system; elimination is faster and numerically safer. Partial pivoting, swapping rows to use a large pivot, protects against rounding errors when dividing by tiny numbers; libraries do it for you, but understanding it explains their warnings.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[1, 1, 1], [0, 2, 5], [2, 5, -1]], dtype=float)\nb = np.array([6, -4, 27], dtype=float)\nx = np.linalg.solve(A, b)\nprint(x)\nprint(A @ x)",
          explanation: {
            ar: "حل نظام 3×3 والتحقق بضرب A في الحل.",
            en: "Solving a 3×3 system and verifying by multiplying A by the solution.",
          },
          expectedOutput: "[ 5.  3. -2.]\n[ 6. -4. 27.]",
        },
        table: {
          title: {
            ar: "قرار: ما حالة حل هذا النظام؟",
            en: "Decision: what is this system's solution case?",
          },
          headers: {
            ar: ["العلامة بعد الحذف", "الحالة", "المعنى الهندسي"],
            en: ["Sign after elimination", "Case", "Geometric meaning"],
          },
          rows: [
            {
              cellsAr: ["محور في كل عمود", "حل وحيد", "تقاطع في نقطة"],
              cellsEn: [
                "Pivot in every column",
                "Unique solution",
                "Intersect at a point",
              ],
            },
            {
              cellsAr: ["صف 0 = 5", "لا حل", "خطوط متوازية متناقضة"],
              cellsEn: [
                "Row 0 = 5",
                "No solution",
                "Parallel, contradictory lines",
              ],
            },
            {
              cellsAr: ["عمود بلا محور", "حلول لا نهائية", "خط كامل من الحلول"],
              cellsEn: [
                "Column without pivot",
                "Infinitely many",
                "A whole line of solutions",
              ],
            },
            {
              cellsAr: [
                "محور صفري يحتاج تبديلًا",
                "حل وحيد غالبًا",
                "أعد ترتيب الصفوف",
              ],
              cellsEn: [
                "Zero pivot needing swap",
                "Usually unique",
                "Reorder the rows",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النظام المتجانس",
            en: "Note: the homogeneous system",
          },
          body: {
            ar: "Ax = 0 دائمًا له الحل الصفري؛ السؤال هل له حلول أخرى، وهو باب فضاء العدم (Null Space) لاحقًا.",
            en: "Ax = 0 always has the zero solution; the question is whether others exist, the door to the null space later.",
          },
        },
      },
      {
        title: {
          ar: "عندما لا يوجد حل وحيد: تشخيص لا فشل",
          en: "When no unique solution exists: diagnosis, not failure",
        },
        paragraphs: {
          ar: [
            "معادلتان لخطين متوازيين x + y = 1 وx + y = 3 لا حل لهما، والحذف يكشف صف 0 = 2. أما x + y = 1 و2x + 2y = 2 فمعادلة واحدة مكررة وحلولها خط كامل بمتغير حر. في النمذجة، الحالة الأولى شروط متناقضة يجب مراجعتها، والثانية معلومات ناقصة تحتاج قيدًا إضافيًا.",
            "المكتبات ترفع خطأ عند مصفوفة مفردة (Singular Matrix)؛ لا تتجاهله بتغيير أرقام عشوائيًا، بل اسأل: أي شرط مكرر أو متناقض في نموذجي؟ التشخيص الرياضي يوفر ساعات تخمين.",
          ],
          en: [
            "Parallel lines x + y = 1 and x + y = 3 have no solution; elimination reveals row 0 = 2. But x + y = 1 with 2x + 2y = 2 is one repeated equation with a whole line of solutions and a free variable. In modeling, the first is contradictory conditions to review, the second missing information needing another constraint.",
            "Libraries raise an error for a singular matrix; do not silence it by random tweaks. Ask: which condition in my model is duplicated or contradictory? Mathematical diagnosis saves hours of guessing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[1, 1], [2, 2]], dtype=float)\nprint('rank:', np.linalg.matrix_rank(A))\nprint('det:', np.linalg.det(A))",
          explanation: {
            ar: "رتبة ومحدد مصفوفة مفردة بصف مكرر.",
            en: "Rank and determinant of a singular matrix with a repeated row.",
          },
          expectedOutput: "rank: 1\ndet: 0.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محور صغير جدًا خطر عددي",
            en: "Warning: a tiny pivot is a numerical hazard",
          },
          body: {
            ar: "القسمة على محور قريب من الصفر تضخّم أخطاء التقريب؛ التبديل الجزئي (Partial Pivoting) علاج المكتبات القياسي.",
            en: "Dividing by a near-zero pivot amplifies rounding errors; partial pivoting is the libraries' standard cure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عملية صف على A دون b",
          en: "Mistake: row operation on A without b",
        },
        body: {
          ar: "المصفوفة الموسّعة وحدة واحدة؛ كل عملية تشمل عمود الثوابت.",
          en: "The augmented matrix is one unit; every operation includes the constant column.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضرب صف في صفر",
          en: "Mistake: scaling a row by zero",
        },
        body: {
          ar: "يمحو المعادلة ومعلوماتها؛ المضاعف يجب أن يكون غير صفري.",
          en: "It erases the equation and its information; the multiplier must be nonzero.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعلان لا حل عند محور صفري",
          en: "Mistake: declaring no solution at a zero pivot",
        },
        body: {
          ar: "جرّب تبديل الصفوف أولًا؛ المحور الصفري قد يكون ترتيبًا لا تناقضًا.",
          en: "Try swapping rows first; a zero pivot may be ordering, not contradiction.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نظام 2×2 بالحذف",
          en: "Exercise: a 2×2 system by elimination",
        },
        prompt: {
          ar: "حل 3x + 2y = 12 وx − y = 1 بالحذف والتعويض الخلفي وتحقق.",
          en: "Solve 3x + 2y = 12 and x − y = 1 by elimination and back substitution, then verify.",
        },
        requirements: {
          ar: ["خطوة حذف مكتوبة.", "تحقق في المعادلتين."],
          en: ["Written elimination step.", "Verification in both equations."],
        },
        hint: {
          ar: "اضرب الثانية في 2 واجمع: 5x = 14.",
          en: "Double the second and add: 5x = 14.",
        },
        solution: {
          language: "python",
          code: "x = 14 / 5\ny = x - 1\nprint(x, y)\nprint(3 * x + 2 * y, x - y)",
          explanation: {
            ar: "x = 2.8 وy = 1.8 والتحقق يعيد 12 و1.",
            en: "x = 2.8, y = 1.8, verification returns 12 and 1.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تصنيف نظامين",
          en: "Exercise: classifying two systems",
        },
        prompt: {
          ar: "صنّف: (أ) x + y = 2 و2x + 2y = 4، (ب) x + y = 2 وx + y = 5، مع تعليل هندسي.",
          en: "Classify: (a) x + y = 2, 2x + 2y = 4; (b) x + y = 2, x + y = 5, with geometric reasoning.",
        },
        requirements: {
          ar: ["حالة كل نظام.", "وصف المتغير الحر في (أ)."],
          en: ["Each system's case.", "Describe the free variable in (a)."],
        },
        hint: {
          ar: "(أ) معادلة مكررة، (ب) خطان متوازيان.",
          en: "(a) repeated equation; (b) parallel lines.",
        },
        solution: {
          language: "python",
          code: "# (a) حلول لا نهائية: y = 2 - x لأي x\n# (b) لا حل: الحذف يعطي 0 = 3\nfor x in [0, 1, 2]:\n    print(x, 2 - x)",
          explanation: {
            ar: "ثلاثة حلول من خط حلول (أ)؛ و(ب) متناقض.",
            en: "Three solutions from (a)'s solution line; (b) is contradictory.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النظام Ax = b صورتان: تقاطع خطوط، وتركيب خطي لأعمدة A يعطي b.",
      "عمليات الصفوف الأولية لا تغيّر الحلول وتشمل عمود الثوابت.",
      "حذف غاوس يثلّث النظام والتعويض الخلفي يحلّه من الأسفل.",
      "المحاور تصنّف الحل: وحيد، لا حل، أو متغير حر وحلول لا نهائية.",
      "لا تحسب معكوسًا لحل نظام؛ الحذف أسرع وأدق.",
    ],
    takeawaysEn: [
      "Ax = b has two pictures: intersecting lines, and a column combination giving b.",
      "Elementary row operations preserve solutions and include the constant column.",
      "Gaussian elimination triangularizes; back substitution solves from the bottom.",
      "Pivots classify: unique, none, or free variable with infinitely many.",
      "Never invert to solve a system; elimination is faster and safer.",
    ],
    glossary: [
      {
        term: "Linear system",
        termAr: "نظام خطي",
        definition: {
          ar: "معادلات خطية بمجاهيل مشتركة Ax = b.",
          en: "Linear equations in shared unknowns, Ax = b.",
        },
      },
      {
        term: "Augmented matrix",
        termAr: "المصفوفة الموسّعة",
        definition: {
          ar: "A ملصقًا بها عمود الثوابت b.",
          en: "A with the constant column b appended.",
        },
      },
      {
        term: "Pivot",
        termAr: "المحور",
        definition: {
          ar: "أول عنصر غير صفري في صف بعد الحذف.",
          en: "First nonzero entry in a row after elimination.",
        },
      },
      {
        term: "Back substitution",
        termAr: "التعويض الخلفي",
        definition: {
          ar: "الحل من آخر معادلة صعودًا.",
          en: "Solving from the last equation upward.",
        },
      },
      {
        term: "Free variable",
        termAr: "متغير حر",
        definition: {
          ar: "مجهول بلا محور يأخذ أي قيمة.",
          en: "An unknown without a pivot, taking any value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[2, 1], [1, -3]], dtype=float)\nb = np.array([5, -1], dtype=float)\nprint(np.linalg.solve(A, b))",
    quiz: [
      {
        questionAr: "حل النظام x + y = 3 وx − y = 1؟",
        questionEn: "Solution of x + y = 3, x − y = 1?",
        optionsAr: ["x=2, y=1", "x=1, y=2", "x=3, y=0", "لا حل"],
        optionsEn: ["x=2, y=1", "x=1, y=2", "x=3, y=0", "No solution"],
        answer: 0,
        explanationAr: "بالجمع 2x = 4 فx = 2 وy = 1.",
        explanationEn: "Adding gives 2x = 4, so x = 2, y = 1.",
      },
      {
        questionAr: "أي عملية صفوف تغيّر مجموعة الحلول؟",
        questionEn: "Which row operation changes the solution set?",
        optionsAr: [
          "تبديل صفين",
          "ضرب صف في صفر",
          "إضافة مضاعف صف لآخر",
          "ضرب صف في 3",
        ],
        optionsEn: [
          "Swapping rows",
          "Scaling a row by zero",
          "Adding a row multiple to another",
          "Scaling a row by 3",
        ],
        answer: 1,
        explanationAr: "الضرب في صفر يمحو المعادلة ولا يمكن عكسه.",
        explanationEn: "Scaling by zero erases the equation irreversibly.",
      },
      {
        questionAr: "بعد الحذف ظهر صف 0 = 7. الاستنتاج؟",
        questionEn: "After elimination a row 0 = 7 appears. Conclusion?",
        optionsAr: ["حل وحيد", "متغير حر", "لا حل (No Solution)", "حل صفري"],
        optionsEn: [
          "Unique solution",
          "Free variable",
          "No solution",
          "Zero solution",
        ],
        answer: 2,
        explanationAr: "شرط متناقض: صفر يساوي سبعة مستحيل.",
        explanationEn:
          "A contradictory condition: zero equals seven is impossible.",
      },
      {
        questionAr: "قراءة الأعمدة لنظام Ax = b تسأل؟",
        questionEn: "The column picture of Ax = b asks?",
        optionsAr: [
          "أين تتقاطع الخطوط؟",
          "ما محدد A؟",
          "ما منقولة A؟",
          "أي تركيب خطي لأعمدة A يعطي b؟",
        ],
        optionsEn: [
          "Where do lines intersect?",
          "What is det A?",
          "What is A transpose?",
          "Which combination of A's columns gives b?",
        ],
        answer: 3,
        explanationAr: "مركّبات x أوزان أعمدة A وناتجها b.",
        explanationEn: "Components of x weight A's columns to produce b.",
      },
    ],
  },
  {
    slug: "inverse-matrices-lu",
    titleAr: "المعكوس (Inverse) وتحليل LU: عكس التحويل وحل أنظمة متكررة بكفاءة",
    titleEn:
      "Inverse and LU factorization: undoing a transformation and solving repeated systems efficiently",
    summaryAr:
      "معكوس المصفوفة (Matrix Inverse) A⁻¹ يعكس تحويلها بشرط A A⁻¹ = I. تتعلّم حسابه بغاوس-جوردان (Gauss-Jordan)، ومتى لا يوجد (مفردة Singular)، وتحليل LU الذي يخزّن الحذف لحل أنظمة كثيرة بنفس A وb متغيرة.",
    summaryEn:
      "The matrix inverse A⁻¹ undoes its transformation with A A⁻¹ = I. You learn Gauss-Jordan computation, when no inverse exists (singular), and LU factorization storing elimination to solve many systems with the same A and changing b.",
    duration: "90 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/matrix-inverses.html",
    prerequisitesAr: [
      "الدرس السابق: حذف غاوس وتصنيف الحلول والمصفوفة المفردة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Gaussian elimination, solution cases, singular matrices.",
    ],
    objectivesAr: [
      "تعريف المعكوس (Inverse) بشرط A A⁻¹ = A⁻¹A = I والتحقق منه.",
      "حساب معكوس 2×2 بصيغة المحدد ومعكوس أكبر بغاوس-جوردان (Gauss-Jordan).",
      "ربط وجود المعكوس بالمحاور الكاملة وعدم الانفراد (Non-singular).",
      "شرح تحليل LU واستخدامه لحل Ax = b لعدة قيم b دون إعادة حذف.",
      "تجنّب حساب المعكوس صراحة في الحل العددي واختيار الحذف أو LU.",
    ],
    objectivesEn: [
      "Define the inverse by A A⁻¹ = A⁻¹A = I and verify it.",
      "Compute a 2×2 inverse by the determinant formula and larger ones by Gauss-Jordan.",
      "Link invertibility to full pivots and non-singularity.",
      "Explain LU factorization and use it for several b values without re-eliminating.",
      "Avoid explicit inverses in numerical solving, choosing elimination or LU.",
    ],
    explanationAr: [
      "معكوس مصفوفة مربعة A هو A⁻¹ بحيث A A⁻¹ = I وA⁻¹A = I؛ تحويل يعكس أثر A تمامًا: إن دوّرت A بزاوية، فمعكوسها يدوّر عكسيًا. لمصفوفة 2×2 [[a, b], [c, d]] صيغة سريعة: 1/(ad − bc) مضروبًا في [[d, −b], [−c, a]]، والمقام ad − bc هو المحدد (Determinant) الذي يقرر الوجود.",
      "المعكوس يوجد فقط لمصفوفة مربعة غير مفردة (Non-singular): محاور كاملة، وحل وحيد لكل b، ومحدد غير صفري. غاوس-جوردان (Gauss-Jordan) يحسبه بتحويل [A | I] بعمليات الصفوف إلى [I | A⁻¹]، أي حل n نظامًا دفعة واحدة أعمدتها متجهات الوحدة. إن ظهر صف صفري في جهة A فلا معكوس.",
      "تحليل LU يكتب A = LU حيث L مثلثية سفلية (Lower Triangular) تخزّن مضاعفات الحذف وU مثلثية علوية (Upper Triangular) ناتج الحذف. حل Ax = b يصبح حلين مثلثيين سريعين: Ly = b ثم Ux = y. عند تغيّر b مع ثبات A (محاكاة بمدخلات متجددة) يوفر LU إعادة الحذف المكلفة كل مرة.",
      "قاعدة مهنية: لا تحسب A⁻¹ لحل Ax = b؛ الحذف وLU أسرع وأدق عدديًا، والمعكوس الصريح يكثّف مصفوفة متناثرة ويفقد بنيتها. المعكوس مفهوم نظري عظيم وأداة تحليل، لكنه نادرًا أداة الحساب الصحيحة في الإنتاج.",
    ],
    explanationEn: [
      "The inverse of a square matrix A is A⁻¹ with A A⁻¹ = I and A⁻¹A = I; a transformation exactly undoing A: if A rotates by an angle, its inverse rotates back. For 2×2 [[a, b], [c, d]] a quick formula: 1/(ad − bc) times [[d, −b], [−c, a]], where ad − bc is the determinant deciding existence.",
      "The inverse exists only for a square non-singular matrix: full pivots, unique solution for every b, nonzero determinant. Gauss-Jordan computes it by row-reducing [A | I] to [I | A⁻¹], solving n systems at once with unit-vector right sides. A zero row on the A side means no inverse.",
      "LU factorization writes A = LU with L lower triangular storing elimination multipliers and U upper triangular, the elimination result. Solving Ax = b becomes two fast triangular solves: Ly = b then Ux = y. When b changes with A fixed (simulation with fresh inputs), LU avoids repeating costly elimination.",
      "Professional rule: do not compute A⁻¹ to solve Ax = b; elimination and LU are faster and numerically safer, and an explicit inverse densifies a sparse matrix losing its structure. The inverse is a great theoretical concept and analysis tool, rarely the right production computation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: معكوس مصفوفة 2×2 بصيغتها السريعة والتحقق بضربه في الأصل.",
            "(1) السطر الأول يعرّف A مصفوفة 2×2. (2) السطر الثاني تعليق يحسب المحدد (Determinant) يدويًا: 2×1 − 1×1 = 1، غير صفري فالمعكوس موجود. (3) السطر الثالث يحسب المحدد في الكود بنفس الصيغة ad − bc. (4) السطر الرابع يبني المعكوس: نبدّل القطر الرئيسي، نعكس إشارة القطر الآخر، ونقسم الكل على المحدد. (5) السطر الخامس يطبع المحدد والمعكوس [[1, −1], [−1, 2]]. اضربه في A ذهنيًا وستحصل على الوحدة I.",
          ],
          en: [
            "A small example that runs immediately: inverse of a 2×2 by its quick formula, verified against the original.",
            "(1) Line one defines A, a 2×2 matrix. (2) Line two comments the determinant by hand: 2×1 − 1×1 = 1, nonzero so the inverse exists. (3) Line three computes the determinant in code by the same ad − bc formula. (4) Line four builds the inverse: swap the main diagonal, negate the other, divide all by the determinant. (5) Line five prints determinant and inverse [[1, −1], [−1, 2]]. Multiply by A mentally to get the identity I.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "A = [[2, 1], [1, 1]]  # مصفوفة مربعة\n# المحدد = 2*1 - 1*1 = 1\ndet = A[0][0]*A[1][1] - A[0][1]*A[1][0]\ninv = [[A[1][1]/det, -A[0][1]/det], [-A[1][0]/det, A[0][0]/det]]\nprint(det, inv)",
          explanation: {
            ar: "معكوس 2×2 بصيغة المحدد.",
            en: "2×2 inverse by the determinant formula.",
          },
          expectedOutput: "1 [[1.0, -1.0], [-1.0, 2.0]]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المحدد أولًا",
            en: "Tip: determinant first",
          },
          body: {
            ar: "قبل أي معكوس اسأل عن المحدد؛ صفر يعني توقف وتشخيص، لا قسمة على صفر.",
            en: "Before any inverse ask for the determinant; zero means stop and diagnose, not divide by zero.",
          },
        },
      },
      {
        title: {
          ar: "غاوس-جوردان: من [A | I] إلى [I | A⁻¹]",
          en: "Gauss-Jordan: from [A | I] to [I | A⁻¹]",
        },
        paragraphs: {
          ar: [
            "عمليات الصفوف التي تحوّل A إلى I تحوّل I المرافقة إلى A⁻¹، لأن كل عملية ضرب في مصفوفة أولية وحاصلها الكلي هو المعكوس. عمليًا تستخدم المكتبات خوارزميات أسرع، لكن الفكرة تشرح لماذا المعكوس موجود بالضبط عند اكتمال المحاور.",
            "معكوس حاصل الضرب يعكس الترتيب: (AB)⁻¹ = B⁻¹A⁻¹، كعكس خطوات ارتداء ملابس. ومنقولة المعكوس تساوي معكوس المنقولة: (A⁻¹)ᵀ = (Aᵀ)⁻¹. هاتان القاعدتان تختصران اشتقاقات كثيرة في الإحصاء وتعلم الآلة.",
          ],
          en: [
            "Row operations turning A into I turn the companion I into A⁻¹, because each operation multiplies by an elementary matrix and their total product is the inverse. Libraries use faster algorithms, but the idea explains why the inverse exists exactly when pivots are complete.",
            "The inverse of a product reverses order: (AB)⁻¹ = B⁻¹A⁻¹, like undoing dressing steps. Transpose of inverse equals inverse of transpose: (A⁻¹)ᵀ = (Aᵀ)⁻¹. These two rules shorten many derivations in statistics and machine learning.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.array([[2, 1], [1, 1]], dtype=float)\ninv = np.linalg.inv(A)\nprint(inv)\nprint(A @ inv)",
          explanation: {
            ar: "معكوس بـNumPy والتحقق أن الحاصل هو الوحدة.",
            en: "Inverse via NumPy, verifying the product is identity.",
          },
          expectedOutput: "[[ 1. -1.]\n [-1.  2.]]\n[[1. 0.]\n [0. 1.]]",
        },
        table: {
          title: {
            ar: "قرار: هل لهذه المصفوفة معكوس؟",
            en: "Decision: does this matrix have an inverse?",
          },
          headers: {
            ar: ["الحالة", "معكوس؟", "السبب"],
            en: ["Case", "Inverse?", "Reason"],
          },
          rows: [
            {
              cellsAr: ["مربعة ومحددها غير صفري", "نعم", "محاور كاملة"],
              cellsEn: ["Square, nonzero determinant", "Yes", "Full pivots"],
            },
            {
              cellsAr: ["صف مكرر أو مضاعف آخر", "لا", "مفردة (Singular)"],
              cellsEn: ["Repeated or multiple row", "No", "Singular"],
            },
            {
              cellsAr: ["مستطيلة 2×3", "لا بالمعنى الكلاسيكي", "ليست مربعة"],
              cellsEn: ["Rectangular 2×3", "Not classically", "Not square"],
            },
            {
              cellsAr: ["قطرية بعنصر صفري", "لا", "محددها صفر"],
              cellsEn: ["Diagonal with a zero", "No", "Determinant zero"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شبه المعكوس",
            en: "Note: the pseudoinverse",
          },
          body: {
            ar: "للمصفوفات المستطيلة يوجد شبه معكوس (Pseudoinverse) يعطي حل المربعات الصغرى، وسيظهر في درسه.",
            en: "Rectangular matrices have a pseudoinverse giving the least-squares solution, appearing in its lesson.",
          },
        },
      },
      {
        title: {
          ar: "تحليل LU: احذف مرة وحل مرارًا",
          en: "LU factorization: eliminate once, solve repeatedly",
        },
        paragraphs: {
          ar: [
            "عندما تثبت A وتتغير b (قياسات جديدة كل دقيقة لنفس نموذج فيزيائي)، إعادة الحذف هدر. LU يخزّن الحذف في L وU، وكل حل جديد تعويضان مثلثيان بكلفة n² بدل n³. مكتبات الحل الاحترافية تفعل هذا خلف واجهة factor ثم solve.",
            "مع تبديل الصفوف للاستقرار العددي يصبح التحليل PA = LU حيث P مصفوفة تبديل (Permutation Matrix). وجود P لا يغيّر الفكرة: تخزين الحذف وإعادة استخدامه بأمان.",
          ],
          en: [
            "When A is fixed and b changes (fresh measurements each minute for the same physical model), repeating elimination wastes work. LU stores elimination in L and U; each new solve is two triangular substitutions costing n² instead of n³. Professional solvers do this behind a factor-then-solve interface.",
            "With row swaps for numerical stability the factorization becomes PA = LU, P a permutation matrix. P does not change the idea: store elimination and reuse it safely.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nfrom scipy.linalg import lu_factor, lu_solve\nA = np.array([[2, 1], [1, 1]], dtype=float)\nlu, piv = lu_factor(A)\nfor b in [np.array([3, 2.]), np.array([1, 0.])]:\n    print(lu_solve((lu, piv), b))",
          explanation: {
            ar: "تحليل LU مرة وحل نظامين بثوابت مختلفة.",
            en: "Factor LU once, solve two systems with different constants.",
          },
          expectedOutput: "[1. 1.]\n[ 1. -1.]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معكوس صريح في الإنتاج",
            en: "Warning: explicit inverse in production",
          },
          body: {
            ar: "حساب A⁻¹ لحل نظام أبطأ وأقل دقة ويكثّف المتناثر؛ استخدم solve أو LU.",
            en: "Computing A⁻¹ to solve is slower, less accurate, and densifies sparse matrices; use solve or LU.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معكوس مصفوفة مستطيلة كلاسيكيًا",
          en: "Mistake: classical inverse of a rectangular matrix",
        },
        body: {
          ar: "المعكوس الكلاسيكي للمربعة فقط؛ للمستطيلة شبه معكوس بمعنى آخر.",
          en: "The classical inverse is for square matrices; rectangular ones have a pseudoinverse in another sense.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: (AB)⁻¹ = A⁻¹B⁻¹",
          en: "Mistake: (AB)⁻¹ = A⁻¹B⁻¹",
        },
        body: {
          ar: "الترتيب ينعكس: B⁻¹A⁻¹، ككل عكس لخطوات مركّبة.",
          en: "Order reverses: B⁻¹A⁻¹, like undoing composed steps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قسمة على محدد صفري",
          en: "Mistake: dividing by a zero determinant",
        },
        body: {
          ar: "المحدد الصفري يعني مصفوفة مفردة بلا معكوس؛ شخّص التكرار أو التناقض.",
          en: "Zero determinant means singular, no inverse; diagnose duplication or contradiction.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معكوس 2×2 وتحقق",
          en: "Exercise: 2×2 inverse and verification",
        },
        prompt: {
          ar: "احسب معكوس [[3, 1], [2, 1]] بصيغة المحدد وتحقق بضربه في الأصل.",
          en: "Compute the inverse of [[3, 1], [2, 1]] by the determinant formula and verify against the original.",
        },
        requirements: {
          ar: ["محدد أولًا.", "حاصل الضرب يساوي I."],
          en: ["Determinant first.", "Product equals I."],
        },
        hint: {
          ar: "المحدد 3×1 − 1×2 = 1.",
          en: "Determinant 3×1 − 1×2 = 1.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[3, 1], [2, 1]], dtype=float)\ninv = np.array([[1, -1], [-2, 3]], dtype=float)\nprint(A @ inv)",
          explanation: {
            ar: "الحاصل مصفوفة الوحدة، فالمعكوس صحيح.",
            en: "The product is the identity, so the inverse is correct.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حلان بنفس A",
          en: "Exercise: two solves with the same A",
        },
        prompt: {
          ar: "حل Ax = b لـA = [[2, 1], [1, 1]] مع b = (3, 2) ثم b = (1, 0) دون معكوس صريح.",
          en: "Solve Ax = b for A = [[2, 1], [1, 1]] with b = (3, 2) then b = (1, 0), without an explicit inverse.",
        },
        requirements: {
          ar: ["استخدام solve أو LU.", "تحقق بالتعويض."],
          en: ["Use solve or LU.", "Verify by substitution."],
        },
        hint: {
          ar: "الحل الأول (1, 1) لأن 2+1=3 و1+1=2.",
          en: "First solution (1, 1) since 2+1=3 and 1+1=2.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[2, 1], [1, 1]], dtype=float)\nfor b in [np.array([3, 2.]), np.array([1, 0.])]:\n    x = np.linalg.solve(A, b)\n    print(x, A @ x)",
          explanation: {
            ar: "حلّان متحقق منهما بضرب A فيهما.",
            en: "Two solutions verified by multiplying A by them.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعكوس A⁻¹ يعكس التحويل: A A⁻¹ = I، ويوجد للمربعة غير المفردة فقط.",
      "صيغة 2×2 تقسم على المحدد ad − bc؛ صفره يعني لا معكوس.",
      "غاوس-جوردان يحوّل [A | I] إلى [I | A⁻¹] بعمليات الصفوف.",
      "تحليل LU يخزّن الحذف لحل أنظمة متكررة بنفس A بكفاءة.",
      "في الحساب العددي: solve وLU لا معكوس صريح.",
    ],
    takeawaysEn: [
      "The inverse undoes the transformation: A A⁻¹ = I, existing only for square non-singular matrices.",
      "The 2×2 formula divides by determinant ad − bc; zero means no inverse.",
      "Gauss-Jordan row-reduces [A | I] to [I | A⁻¹].",
      "LU factorization stores elimination to solve repeated systems with the same A efficiently.",
      "Numerically: solve and LU, not an explicit inverse.",
    ],
    glossary: [
      {
        term: "Inverse",
        termAr: "المعكوس",
        definition: {
          ar: "مصفوفة A⁻¹ تحقق A A⁻¹ = I.",
          en: "Matrix A⁻¹ with A A⁻¹ = I.",
        },
      },
      {
        term: "Singular",
        termAr: "مفردة",
        definition: {
          ar: "مصفوفة مربعة بلا معكوس ومحددها صفر.",
          en: "Square matrix with no inverse, determinant zero.",
        },
      },
      {
        term: "Gauss-Jordan",
        termAr: "غاوس-جوردان",
        definition: {
          ar: "اختزال [A | I] إلى [I | A⁻¹].",
          en: "Reducing [A | I] to [I | A⁻¹].",
        },
      },
      {
        term: "LU factorization",
        termAr: "تحليل LU",
        definition: {
          ar: "كتابة A = LU بمثلثيتين سفلية وعلوية.",
          en: "Writing A = LU with lower and upper triangular factors.",
        },
      },
      {
        term: "Permutation matrix",
        termAr: "مصفوفة تبديل",
        definition: {
          ar: "تبدّل صفوف مصفوفة عند ضربها فيها.",
          en: "Swaps a matrix's rows when multiplying it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[2, 1], [1, 1]], dtype=float)\nprint(np.linalg.inv(A))\nprint(np.linalg.solve(A, np.array([3, 2.])))",
    quiz: [
      {
        questionAr: "معكوس [[2, 0], [0, 4]]؟",
        questionEn: "Inverse of [[2, 0], [0, 4]]?",
        optionsAr: [
          "[[0.5, 0], [0, 0.25]]",
          "[[2, 0], [0, 4]]",
          "[[-2, 0], [0, -4]]",
          "لا يوجد",
        ],
        optionsEn: [
          "[[0.5, 0], [0, 0.25]]",
          "[[2, 0], [0, 4]]",
          "[[-2, 0], [0, -4]]",
          "Does not exist",
        ],
        answer: 0,
        explanationAr: "قطرية معكوسها مقلوبات عناصر قطرها.",
        explanationEn:
          "A diagonal matrix inverts by reciprocals of its diagonal.",
      },
      {
        questionAr: "مصفوفة صفها الثاني ضعف الأول. معكوسها؟",
        questionEn:
          "A matrix whose second row is double the first. Its inverse?",
        optionsAr: [
          "يوجد دائمًا",
          "لا يوجد: مفردة (Singular)",
          "يساوي منقولتها",
          "يساوي الوحدة",
        ],
        optionsEn: [
          "Always exists",
          "Does not exist: singular",
          "Equals its transpose",
          "Equals identity",
        ],
        answer: 1,
        explanationAr: "صف مكرر الاتجاه يعني محددًا صفريًا ومحاور ناقصة.",
        explanationEn:
          "A repeated-direction row means zero determinant and missing pivots.",
      },
      {
        questionAr: "(AB)⁻¹ تساوي؟",
        questionEn: "(AB)⁻¹ equals?",
        optionsAr: ["A⁻¹B⁻¹", "AB", "B⁻¹A⁻¹", "BA"],
        optionsEn: ["A⁻¹B⁻¹", "AB", "B⁻¹A⁻¹", "BA"],
        answer: 2,
        explanationAr: "عكس التركيب يعكس الترتيب.",
        explanationEn: "Undoing composition reverses order.",
      },
      {
        questionAr: "نظام Ax = b يتكرر بثوابت b جديدة وA ثابتة. الأداة الأنسب؟",
        questionEn: "System Ax = b repeats with new b and fixed A. Best tool?",
        optionsAr: [
          "معكوس صريح كل مرة",
          "حذف من الصفر كل مرة",
          "محدد فقط",
          "تحليل LU مرة ثم حلول مثلثية",
        ],
        optionsEn: [
          "Explicit inverse each time",
          "Elimination from scratch each time",
          "Determinant only",
          "LU once, then triangular solves",
        ],
        answer: 3,
        explanationAr: "LU يخزّن الحذف ويعيد استخدامه بكلفة أقل.",
        explanationEn: "LU stores elimination and reuses it at lower cost.",
      },
    ],
  },
  {
    slug: "determinants",
    titleAr:
      "المحددات (Determinants): عامل تمديد المساحة والحجم وحارس الانفراد",
    titleEn:
      "Determinants: area and volume scaling factor, guardian of singularity",
    summaryAr:
      "المحدد (Determinant) عدد واحد لمصفوفة مربعة يقيس تمديد المساحة (Area) والحجم (Volume) وإشارة الاتجاه. تتعلّم حسابه بالتوسيع بالعوامل المرافقة (Cofactor Expansion) وبالمحاور، وخصائصه، وعلاقته بالمعكوس وقاعدة كرامر (Cramer's Rule) وحدودها العملية.",
    summaryEn:
      "The determinant is one number for a square matrix measuring area and volume scaling and orientation sign. You learn cofactor expansion and pivot computation, its properties, relation to the inverse, and Cramer's rule with its practical limits.",
    duration: "85 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/determinants-definitions-properties.html",
    prerequisitesAr: ["الدروس السابقة: المعكوس وحذف غاوس والمصفوفة المفردة."],
    prerequisitesEn: [
      "Previous lessons: inverse, Gaussian elimination, singular matrices.",
    ],
    objectivesAr: [
      "حساب محدد 2×2 و3×3 بالتوسيع بالعوامل المرافقة (Cofactor Expansion).",
      "تفسير المحدد عاملَ تمديد مساحة وحجم وإشارةَ اتجاه (Orientation).",
      "استخدام خصائص المحدد مع عمليات الصفوف والمنقولة والحاصل.",
      "ربط المحدد الصفري بالانفراد وغياب المعكوس وانهيار البعد.",
      "تقييم قاعدة كرامر (Cramer's Rule) نظريًا ورفضها حسابيًا للأنظمة الكبيرة.",
    ],
    objectivesEn: [
      "Compute 2×2 and 3×3 determinants by cofactor expansion.",
      "Interpret the determinant as area/volume scaling and orientation sign.",
      "Use determinant properties with row operations, transpose, and products.",
      "Link zero determinant to singularity, no inverse, and dimension collapse.",
      "Evaluate Cramer's rule theoretically and reject it computationally for large systems.",
    ],
    explanationAr: [
      "محدد مصفوفة 2×2 [[a, b], [c, d]] هو ad − bc. هندسيًا هو مساحة متوازي الأضلاع (Parallelogram) الذي يرسمه عموداها مع إشارة: موجب يحفظ الاتجاه (Orientation)، وسالب يعكسه كمرآة، وصفر يعني انهيار المساحة لخط لأن العمودين على استقامة واحدة. لمصفوفة 3×3 يقيس حجم متوازي السطوح (Parallelepiped).",
      "التوسيع بالعوامل المرافقة (Cofactor Expansion) يحسب محدد 3×3 من محددات 2×2 أصغر بإشارات متناوبة + − +، ويعمم لأي حجم لكن كلفته عاملية (Factorial) فلا يصلح حسابيًا بعد أحجام صغيرة. الطريقة العملية: حذف غاوس إلى مثلثية، فالمحدد حاصل ضرب المحاور (مع إشارة تبديلات الصفوف).",
      "خصائص تختصر الحساب: تبديل صفين يعكس الإشارة، وضرب صف في k يضرب المحدد في k، وإضافة مضاعف صف لآخر لا تغيّره، ومحدد المنقولة يساوي محدد الأصل، ومحدد الحاصل حاصل ضرب المحددين det(AB) = det A · det B. محدد مصفوفة مثلثية حاصل ضرب قطرها، ومنه محدد الوحدة 1.",
      "المحدد الصفري حارس الانفراد: لا معكوس، وانهيار بعد، وحلول غير وحيدة. قاعدة كرامر (Cramer's Rule) تحل Ax = b بنسب محددات، جميلة نظريًا ومفيدة لصيغ صغيرة ورمزية، لكنها كارثة حسابية للأنظمة الكبيرة مقارنة بالحذف. في تعلم الآلة يظهر المحدد في كثافات الاحتمال الغاوسية مقياسًا لانتشار البيانات.",
    ],
    explanationEn: [
      "The determinant of 2×2 [[a, b], [c, d]] is ad − bc. Geometrically it is the signed area of the parallelogram spanned by its columns: positive preserves orientation, negative flips it like a mirror, zero means area collapsed to a line because columns are collinear. For 3×3 it measures parallelepiped volume.",
      "Cofactor expansion computes a 3×3 determinant from smaller 2×2 determinants with alternating + − + signs, generalizing to any size but with factorial cost, impractical beyond small sizes. The practical method: Gaussian elimination to triangular form; the determinant is the product of pivots, with sign from row swaps.",
      "Properties shorten computation: swapping rows flips sign, scaling a row by k scales the determinant by k, adding a row multiple to another leaves it unchanged, transpose keeps it, and det(AB) = det A · det B. A triangular determinant is its diagonal product; hence identity has determinant 1.",
      "Zero determinant guards singularity: no inverse, dimension collapse, non-unique solutions. Cramer's rule solves Ax = b by determinant ratios, beautiful theoretically and useful for small symbolic formulas, but a computational disaster for large systems versus elimination. In machine learning the determinant appears in Gaussian densities measuring data spread.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: محدد مصفوفة 2×2 ومساحة متوازي أضلاع عموديها.",
            "(1) السطر الأول يعرّف A؛ عموداها (3, 2) و(1, 4) يرسمان متوازي أضلاع. (2) السطر الثاني يحسب المحدد ad − bc أي 3×4 − 1×2 = 10. (3) السطر الثالث يطبع 10: مساحة متوازي الأضلاع 10، والتحويل يمدّد أي مساحة عشر مرات. جرّب جعل العمود الثاني ضعف الأول وسيصبح المحدد صفرًا.",
          ],
          en: [
            "A small example that runs immediately: determinant of a 2×2 and its columns' parallelogram area.",
            "(1) Line one defines A; its columns (3, 2) and (1, 4) span a parallelogram. (2) Line two computes determinant ad − bc, that is 3×4 − 1×2 = 10. (3) Line three prints 10: parallelogram area 10, and the transformation scales any area tenfold. Make the second column double the first and the determinant becomes zero.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "A = [[3, 1], [2, 4]]  # عموداها (3,2) و(1,4)\ndet = A[0][0]*A[1][1] - A[0][1]*A[1][0]\nprint(det)",
          explanation: {
            ar: "محدد 2×2 بصيغة ad − bc.",
            en: "2×2 determinant by ad − bc.",
          },
          expectedOutput: "10",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المساحة قبل الصيغة",
            en: "Tip: area before formula",
          },
          body: {
            ar: "ارسم العمودين واسأل عن مساحة متوازي الأضلاع؛ الصيغة بعدها لا تُنسى.",
            en: "Draw the columns and ask for the parallelogram area; the formula then sticks.",
          },
        },
      },
      {
        title: {
          ar: "محدد 3×3 بالتوسيع وبالمحاور",
          en: "3×3 determinant by expansion and pivots",
        },
        paragraphs: {
          ar: [
            "توسيع محدد مصفوفة قطرية [[2, 0, 0], [0, 3, 0], [0, 0, 5]] يعطي 2×3×5 = 30 حجم صندوق أبعاده 2 و3 و5. لأي مصفوفة مثلثية المحدد حاصل ضرب القطر، ولهذا حذف غاوس إلى مثلثية هو طريقة الحساب العملية مع تتبع إشارة تبديلات الصفوف.",
            "اختر صفًا أو عمودًا كثير الأصفار للتوسيع اليدوي؛ كل صفر يلغي حدًا كاملًا. هذه الحيلة تجعل محددات كثيرة في الامتحانات والاشتقاقات سريعة دون آلة.",
          ],
          en: [
            "Expanding diagonal [[2, 0, 0], [0, 3, 0], [0, 0, 5]] gives 2×3×5 = 30, volume of a 2-by-3-by-5 box. Any triangular determinant is its diagonal product, so Gaussian elimination to triangular form is the practical computation, tracking row-swap signs.",
            "Choose a row or column rich in zeros for hand expansion; each zero kills a whole term. This trick makes many exam and derivation determinants fast without a machine.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import numpy as np\nA = np.diag([2, 3, 5]).astype(float)\nprint(np.linalg.det(A))\nB = np.array([[3, 1], [2, 4]], dtype=float)\nprint(np.linalg.det(B))",
          explanation: {
            ar: "محدد قطرية حاصل ضرب قطرها، ومحدد 2×2 للتحقق.",
            en: "Diagonal determinant as diagonal product, and a 2×2 check.",
          },
          expectedOutput: "29.99999999999999\n10.000000000000002",
        },
        table: {
          title: {
            ar: "قرار: ماذا يفعل هذا التحويل بالمساحة؟",
            en: "Decision: what does this transformation do to area?",
          },
          headers: {
            ar: ["المحدد", "الأثر", "المعكوس"],
            en: ["Determinant", "Effect", "Inverse"],
          },
          rows: [
            {
              cellsAr: ["det = 10", "تمديد مساحة ×10", "موجود"],
              cellsEn: ["det = 10", "Area scaled ×10", "Exists"],
            },
            {
              cellsAr: ["det = −1", "انعكاس مرآتي بلا تمديد", "موجود"],
              cellsEn: ["det = −1", "Mirror flip, no scaling", "Exists"],
            },
            {
              cellsAr: ["det = 1", "حفظ مساحة واتجاه", "موجود"],
              cellsEn: ["det = 1", "Area and orientation preserved", "Exists"],
            },
            {
              cellsAr: ["det = 0", "انهيار لخط أو نقطة", "لا يوجد"],
              cellsEn: [
                "det = 0",
                "Collapse to line or point",
                "Does not exist",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: محدد التدوير",
            en: "Note: rotation determinant",
          },
          body: {
            ar: "مصفوفة تدوير محددها 1 دائمًا: تدوير لا يمدّد مساحة ولا يعكس اتجاهًا.",
            en: "A rotation matrix always has determinant 1: rotation scales no area and flips no orientation.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة كرامر وحدودها",
          en: "Cramer's rule and its limits",
        },
        paragraphs: {
          ar: [
            "قاعدة كرامر (Cramer's Rule) تعطي كل مجهول نسبة محددين: x_i = det A_i ÷ det A حيث A_i باستبدال عمود i بـb. لنظام 2×2 سريعة وأنيقة، ولنظام 20×20 تحتاج محددات بكلفة فلكية بالتوسيع، بينما الحذف ينتهي بآلاف العمليات. جمال نظري لا يعني صلاحية حسابية.",
            "استخدم كرامر عندما تحتاج صيغة رمزية أو حساسية حل لمعامل، واستخدم الحذف وLU عندما تحتاج أرقامًا. التمييز بين أداة البرهان وأداة الحساب نضج رياضي ومهني.",
          ],
          en: [
            "Cramer's rule gives each unknown as a determinant ratio: x_i = det A_i / det A, replacing column i with b. For 2×2 it is fast and elegant; for 20×20 expansion needs astronomical work while elimination finishes in thousands of operations. Theoretical beauty does not imply computational fitness.",
            "Use Cramer when you need a symbolic formula or solution sensitivity to a parameter; use elimination and LU when you need numbers. Distinguishing proof tools from computation tools is mathematical and professional maturity.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# نظام 2x + y = 5 و x - 3y = -1 بكرامر\ndet = 2*(-3) - 1*1\nx = (5*(-3) - 1*(-1)) / det\ny = (2*(-1) - 5*1) / det\nprint(x, y)",
          explanation: {
            ar: "حل نظام 2×2 بقاعدة كرامر.",
            en: "Solving a 2×2 system by Cramer's rule.",
          },
          expectedOutput: "2.0 1.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محدد صغير ليس صفرًا دائمًا",
            en: "Warning: a small determinant is not always zero",
          },
          body: {
            ar: "محدد قريب من الصفر قد يعني سوء تكييف عددي (Ill-conditioned) لا انفرادًا تامًا؛ الحذر في تفسيره بمقياس المصفوفة.",
            en: "A near-zero determinant may mean ill-conditioning, not exact singularity; interpret it relative to matrix scale.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محدد مصفوفة مستطيلة",
          en: "Mistake: determinant of a rectangular matrix",
        },
        body: {
          ar: "المحدد للمربعة فقط؛ للمستطيلة رتبة وقيم مفردة لاحقًا.",
          en: "Determinants are for square matrices; rectangular ones get rank and singular values later.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان إشارة التبديل والتوسيع",
          en: "Mistake: forgetting swap and expansion signs",
        },
        body: {
          ar: "تبديل صفين يعكس الإشارة، وإشارات التوسيع تتناوب + − +.",
          en: "Row swaps flip sign; expansion signs alternate + − +.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كرامر لنظام كبير",
          en: "Mistake: Cramer for a large system",
        },
        body: {
          ar: "كلفة عاملية بالتوسيع؛ الحذف وLU أدوات الحساب الحقيقية.",
          en: "Factorial expansion cost; elimination and LU are the real computation tools.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: محدد وتفسير مساحة",
          en: "Exercise: determinant and area meaning",
        },
        prompt: {
          ar: "احسب محدد [[4, 2], [1, 3]] وفسّره مساحة واتجاهًا ومعكوسًا.",
          en: "Compute the determinant of [[4, 2], [1, 3]] and interpret area, orientation, and inverse.",
        },
        requirements: {
          ar: ["حساب ad − bc.", "تفسير الإشارة والقيمة."],
          en: ["Compute ad − bc.", "Interpret sign and value."],
        },
        hint: {
          ar: "12 − 2 = 10.",
          en: "12 − 2 = 10.",
        },
        solution: {
          language: "python",
          code: "A = [[4, 2], [1, 3]]\nprint(A[0][0]*A[1][1] - A[0][1]*A[1][0])",
          explanation: {
            ar: "10: تمديد مساحة عشر مرات وحفظ اتجاه ومعكوس موجود.",
            en: "10: area scaled tenfold, orientation preserved, inverse exists.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محدد صفري بلا حساب طويل",
          en: "Exercise: zero determinant without long computation",
        },
        prompt: {
          ar: "بيّن دون توسيع كامل أن محدد [[1, 2, 3], [2, 4, 6], [1, 1, 1]] صفر.",
          en: "Show without full expansion that det [[1, 2, 3], [2, 4, 6], [1, 1, 1]] is zero.",
        },
        requirements: {
          ar: ["ملاحظة علاقة الصفين الأول والثاني.", "ربطها بالانفراد."],
          en: [
            "Notice the relation between rows one and two.",
            "Link it to singularity.",
          ],
        },
        hint: {
          ar: "الصف الثاني ضعف الأول تمامًا.",
          en: "Row two is exactly double row one.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nA = np.array([[1, 2, 3], [2, 4, 6], [1, 1, 1]], dtype=float)\nprint(round(np.linalg.det(A), 6))",
          explanation: {
            ar: "صف مضاعف آخر يعني حجمًا منهارًا ومحددًا صفريًا.",
            en: "A row multiple of another means collapsed volume and zero determinant.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المحدد (Determinant) عامل تمديد مساحة وحجم مع إشارة اتجاه.",
      "محدد 2×2 هو ad − bc، والتوسيع بالعوامل المرافقة يعمم بكلفة عاملية.",
      "عمليًا: حذف إلى مثلثية ثم حاصل ضرب المحاور مع إشارة التبديلات.",
      "det(AB) = det A · det B والمنقولة لا تغيّر المحدد.",
      "محدد صفري يعني انفرادًا وانهيار بعد وغياب معكوس.",
    ],
    takeawaysEn: [
      "The determinant is area/volume scaling with orientation sign.",
      "2×2 determinant is ad − bc; cofactor expansion generalizes at factorial cost.",
      "Practically: eliminate to triangular, then pivot product with swap signs.",
      "det(AB) = det A · det B and transpose preserves the determinant.",
      "Zero determinant means singularity, dimension collapse, and no inverse.",
    ],
    glossary: [
      {
        term: "Determinant",
        termAr: "المحدد",
        definition: {
          ar: "عدد يقيس تمديد المساحة والحجم مع إشارة.",
          en: "Number measuring area/volume scaling with sign.",
        },
      },
      {
        term: "Cofactor expansion",
        termAr: "التوسيع بالعوامل المرافقة",
        definition: {
          ar: "حساب محدد من محددات أصغر بإشارات متناوبة.",
          en: "Computing a determinant from smaller ones with alternating signs.",
        },
      },
      {
        term: "Orientation",
        termAr: "الاتجاه",
        definition: {
          ar: "حفظ أو عكس ترتيب المحاور، تحكيه إشارة المحدد.",
          en: "Preserving or flipping axis order, told by determinant sign.",
        },
      },
      {
        term: "Cramer's rule",
        termAr: "قاعدة كرامر",
        definition: {
          ar: "حل نظام بنسب محددات، نظري أكثر منه حسابي.",
          en: "Solving by determinant ratios, more theoretical than computational.",
        },
      },
      {
        term: "Parallelogram area",
        termAr: "مساحة متوازي الأضلاع",
        definition: {
          ar: "قيمة مطلقة لمحدد عمودين في المستوى.",
          en: "Absolute determinant of two plane columns.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import numpy as np\nA = np.array([[3, 1], [2, 4]], dtype=float)\nprint('det =', np.linalg.det(A))\nprint('det A^T =', np.linalg.det(A.T))",
    quiz: [
      {
        questionAr: "محدد [[5, 2], [1, 3]]؟",
        questionEn: "Determinant of [[5, 2], [1, 3]]?",
        optionsAr: ["13", "17", "7", "−13"],
        optionsEn: ["13", "17", "7", "−13"],
        answer: 0,
        explanationAr: "15 − 2 = 13.",
        explanationEn: "15 − 2 = 13.",
      },
      {
        questionAr: "محدد مصفوفة سالب. معناه الهندسي؟",
        questionEn: "A determinant is negative. Geometric meaning?",
        optionsAr: [
          "لا معكوس",
          "مساحة سالبة مستحيلة",
          "عكس اتجاه (Orientation) كانعكاس مرآتي",
          "مصفوفة صفرية",
        ],
        optionsEn: [
          "No inverse",
          "Impossible negative area",
          "Orientation flipped, like a mirror",
          "Zero matrix",
        ],
        answer: 1,
        explanationAr: "القيمة المطلقة تمديد، والإشارة السالبة عكس اتجاه.",
        explanationEn:
          "Absolute value scales; negative sign flips orientation.",
      },
      {
        questionAr: "det A = 2 وdet B = 3. ما det(AB)؟",
        questionEn: "det A = 2, det B = 3. What is det(AB)?",
        optionsAr: ["5", "6", "1", "لا يمكن معرفته"],
        optionsEn: ["5", "6", "1", "Cannot know"],
        answer: 2,
        explanationAr: "محدد الحاصل حاصل ضرب المحددين.",
        explanationEn:
          "Determinant of a product is the product of determinants.",
      },
      {
        questionAr: "لماذا لا نستخدم كرامر لنظام 50×50؟",
        questionEn: "Why not use Cramer for a 50×50 system?",
        optionsAr: [
          "لأنه يعطي حلًا خاطئًا",
          "لأنه يحتاج محددًا صفريًا",
          "لأنه للمستطيلة فقط",
          "كلفة التوسيع عاملية فلكية مقابل الحذف",
        ],
        optionsEn: [
          "It gives wrong answers",
          "It needs zero determinant",
          "It is only for rectangular",
          "Factorial expansion cost versus elimination",
        ],
        answer: 3,
        explanationAr: "كرامر صحيح نظريًا لكنه غير عملي حسابيًا للأحجام الكبيرة.",
        explanationEn:
          "Cramer is theoretically correct but computationally impractical at scale.",
      },
    ],
  },
];
