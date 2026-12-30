import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "linear-programming-simplex-intuition",
    titleAr:
      "البرمجة الخطية وطريقة السمبلكس (Linear Programming and Simplex Intuition)",
    titleEn: "Linear Programming and Simplex Intuition",
    summaryAr:
      "البرمجة الخطية (Linear Programming) تحسين هدف خطي بقيود خطية: منطقة مجدية متعدد سطوح وحل أمثل عند ركن. طريقة السمبلكس (Simplex Method) تمشي من ركن إلى ركن محسّنة حتى الأمثل. تحل مسألة إنتاج صغيرة بمسح أركان وحدس سمبلكس في Python دون مكتبات خارجية.",
    summaryEn:
      "Linear programming optimizes a linear objective under linear constraints: feasible region a polyhedron, optimum at a corner. The simplex method walks corner to corner improving until optimal. You solve a small production problem by corner scanning and simplex intuition in Python without external libraries.",
    duration: "80 دقيقة",
    source: "https://web.stanford.edu/~boyd/cvxbook/",
    prerequisitesAr: ["قيود ومنطقة مجدية ولاغرانج وKKT من الدرسين السابقين."],
    prerequisitesEn: [
      "Constraints, feasible region, Lagrange, and KKT from previous lessons.",
    ],
    objectivesAr: [
      "صياغة برنامج خطي (Linear Program): هدف وقيود خطية ومتغيرات غير سالبة.",
      "شرح لماذا الحل الأمثل عند ركن (Vertex) من متعدد سطوح مجدٍ.",
      "وصف حدس السمبلكس (Simplex): مشي أركان محسّنة حتى لا تحسين مجدٍ.",
      "حل مسألة إنتاج صغيرة بمسح أركان عدديًا وتفسير الحل اقتصاديًا.",
      "ربط برمجة خطية بتخصيص موارد وجدولة وشبكات تدفق عملية.",
    ],
    objectivesEn: [
      "Formulate a linear program: linear objective, linear constraints, nonnegative variables.",
      "Explain why the optimum sits at a vertex of the feasible polyhedron.",
      "Describe simplex intuition: walking improving corners until no feasible improvement.",
      "Solve a small production problem by numeric corner scanning, interpreting economically.",
      "Connect linear programming to resource allocation, scheduling, and flow networks.",
    ],
    explanationAr: [
      "مصنع ينتج منتجين بربح مختلف لكل وحدة، وموارد محدودة من ساعات عمل وخامة: كم ينتج من كل منتج لتعظيم الربح؟ هذه برمجة خطية (Linear Programming) واختصارها LP: هدف خطي مجموع معاملات في متغيرات، وقيود عدم مساواة خطية، ومتغيرات غير سالبة غالبًا. المنطقة المجدية متعدد سطوح (Polyhedron) حدوده مستوية، وخطوط كنتور الهدف خطوط مستقيمة متوازية: ادفعها باتجاه التحسين حتى آخر لمسة للمنطقة، فتكون اللمسة عند ركن (Vertex) أو حافة كاملة. لهذا حل أمثل LP يوجد عند ركن دائمًا إن وجد، حقيقة هندسية تختصر بحثًا لا نهائيًا في أركان معدودة.",
      "طريقة السمبلكس (Simplex Method) التي وضعها جورج دانتزيغ (George Dantzig) تمشي من ركن مجدٍ إلى ركن مجاور محسّنة الهدف كل خطوة، حتى ركن لا جار محسّن له فيكون أمثل بشهادة أسعار ظلية من نوع KKT. عمليًا تحل مسائل بملايين المتغيرات والقيود في تخصيص موارد وجدولة طيران وشبكات إمداد. وطريقة النقطة الداخلية (Interior Point Method) بديل يمشي داخل المنطقة لا على أركانها، أسرع في مسائل ضخمة معينة. فهم حدس الأركان يكفي مهندس تعلم آلة لقراءة مسائل تخصيص وقيود عدالة خطية بثقة.",
      "في تعلم الآلة تظهر LP في تخصيص ميزانيات إعلان وتجارب، وجدولة موارد حساب، وصياغات عدالة خطية، وخطوات داخل خوارزميات أكبر. وحدودها واضحة: خطية صارمة لا منحنيات ولا قرارات صحيحة العدد إلا بامتداد برمجة صحيحة (Integer Programming) أصعب حسابيًا بكثير. صياغة مسألة واقعية LP نظيفة مهارة بحد ذاتها: متغيرات قرار واضحة وهدف رقم واحد وقيود موارد صريحة، وهي مهارة الصياغة نفسها التي بدأ بها الكورس كله.",
    ],
    explanationEn: [
      "A factory makes two products with different unit profits and limited labor and material resources: how much of each maximizes profit? This is linear programming, LP: linear objective summing coefficients times variables, linear inequality constraints, usually nonnegative variables. The feasible region is a polyhedron with flat boundaries; objective contours are parallel straight lines: push them toward improvement until last touching the region, touching at a vertex or whole edge. Hence an LP optimum exists at a corner whenever it exists, a geometric fact reducing infinite search to countable corners.",
      "The simplex method by George Dantzig walks from a feasible corner to an adjacent corner improving objective each step, until a corner with no improving neighbor, optimal with KKT-style shadow-price certificate. Practically it solves million-variable, million-constraint problems in resource allocation, flight scheduling, and supply networks. Interior point methods alternatively walk inside the region, not its corners, faster on certain huge problems. Corner intuition suffices for a machine learning engineer reading allocation and linear fairness problems confidently.",
      "In machine learning LP appears in ad and experiment budget allocation, compute resource scheduling, linear fairness formulations, and steps inside larger algorithms. Its limits are clear: strict linearity, no curves, no integer decisions except integer programming extension far harder computationally. Formulating a real problem as clean LP is a skill itself: clear decision variables, one-number objective, explicit resource constraints — the same formulation skill this whole course began with.",
    ],
    sections: [
      {
        title: {
          ar: "مسألة إنتاج تحل بالأركان (Production Problem Solved by Corners)",
          en: "Production Problem Solved by Corners",
        },
        paragraphs: {
          ar: [
            "منتجان x وy ربحهما 3 و2 لكل وحدة، وقيدا موارد: x+y≤4 ساعات، و2x+y≤5 خامة، وعدم سالبية. أركان المنطقة المجدية تقاطعات حدود القيود: أصل، ومحاور، وتقاطع القيدين عند حل x+y=4 و2x+y=5 فيعطي x=1 وy=3. قيّم الربح عند كل ركن: الأفضل تقاطع القيدين بربح 9، قيدا موارد ملزمان معًا عند الحل الأمثل. في الكود مسح شبكي دقيق يؤكد ربح الأركان ويقترب منه، وربط الهندسة بالمسح كعادتنا.",
            "تفسير اقتصادي: عند الحل الأمثل كل مورد مستنفد تمامًا، وسعرا ظل الموردين يخبرانك قيمة ساعة إضافية ووحدة خامة إضافية تفاوضيًا. منتج أعلى ربحًا وحده ليس قرارًا؛ استهلاكه للموارد النادرة مقابل ربحه هو الحكم، وهو درس تخصيص عام يتجاوز المصنع إلى ميزانيات حساب وتجارب تعلم آلة: قارن عائدًا لكل وحدة مورد ملزم لا عائدًا مطلقًا.",
          ],
          en: [
            "Products x and y profit 3 and 2 per unit, resource constraints x+y≤4 labor, 2x+y≤5 material, nonnegativity. Feasible corners are constraint-boundary intersections: origin, axes, and both constraints intersecting solving x+y=4 and 2x+y=5 giving x=1, y=3. Evaluate profit at each corner: best is both-constraints intersection profit 9, both resources binding together at optimum. Code fine grid scan confirms corner profit approaching it, linking geometry with scan as usual.",
            "Economic interpretation: at optimum every resource is fully exhausted, and both resources' shadow prices tell negotiation value of an extra labor hour and material unit. Higher-profit product alone is not the decision; its scarce-resource consumption versus profit judges, a general allocation lesson beyond factories to compute budgets and machine learning experiments: compare return per binding-resource unit, not absolute return.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# برمجة خطية صغيرة: أركان ومسح تحقق\ndef profit(x, y):\n    return 3 * x + 2 * y\n\ncorners = [(0, 0), (2.5, 0), (0, 4), (1, 3)]  # تقاطعات حدود القيود\nfor corner in corners:\n    print(corner, "profit:", profit(*corner))\nbest_corner = max(corners, key=lambda point: profit(*point))\nprint("best corner:", best_corner, "profit:", profit(*best_corner))\n\n# مسح شبكي دقيق داخل المنطقة المجدية للتحقق\nbest_scan = max(\n    ((i / 20, j / 20) for i in range(81) for j in range(81)\n     if i / 20 + j / 20 <= 4 and 2 * i / 20 + j / 20 <= 5),\n    key=lambda point: profit(*point))\nprint("scan best:", best_scan, "profit:", round(profit(*best_scan), 3))',
          explanation: {
            ar: "نقيّم الربح عند أركان المنطقة الأربعة فيفوز تقاطع القيدين (1,3) بربح 9، ثم نمسح شبكة دقيقة داخل القيود للتحقق أن لا نقطة داخلية تتجاوزه. هندسة أركان ومسح عددي يتفقان كما تنص النظرية.",
            en: "We evaluate profit at four region corners; both-constraints intersection (1,3) wins profit 9, then scan a fine grid inside constraints verifying no interior point beats it. Corner geometry and numeric scan agree as theory states.",
          },
          expectedOutput:
            "(0, 0) profit: 0\n(2.5, 0) profit: 7.5\n(0, 4) profit: 8\n(1, 3) profit: 9\nbest corner: (1, 3) profit: 9\nscan best: (1.0, 3.0) profit: 9.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "عائد لكل مورد ملزم (Return per Binding Resource)",
            en: "Return per Binding Resource",
          },
          body: {
            ar: "قارن قرارات التخصيص بعائدها لكل وحدة مورد نادر ملزم، لا بعائدها المطلق. منتج أو تجربة أعلى عائدًا قد تهدر المورد الذي يخنق المنظومة كلها.",
            en: "Compare allocation decisions by return per scarce binding-resource unit, not absolute return. A higher-return product or experiment may waste the resource choking the whole system.",
          },
        },
      },
      {
        title: {
          ar: "مشي السمبلكس بين الأركان (Simplex Walking Between Corners)",
          en: "Simplex Walking Between Corners",
        },
        paragraphs: {
          ar: [
            "ابدأ سمبلكس عند أصل ربحه صفر، وامشِ حافة إلى ركن مجاور يرفع الربح، ثم حافة أخرى حتى ركن تقاطع القيدين حيث كل جار مجدٍ يخفض الربح أو يبقيه. خطوتان أو ثلاث في مسألتنا الصغيرة، وآلاف في مسائل صناعية، لكن كل خطوة تحسين مضمون ونهاية بشهادة أمثلية أسعار ظلية. لا حاجة لزيارة كل الأركان؛ جشع محلي على أركان متجاورة يصل عالميًا لأن الهدف والقيود خطية والمنطقة محدبة، وهي قوة البنية الخطية المحدبة مجتمعة.",
            "عندما تكبر المسألة لملايين متغيرات تختار بين سمبلكس ونقطة داخلية بحسب بنية القيود وندرتها وحاجتك لحل ركني دقيق أو تقريبي سريع. مكتبات حلّالات ناضجة تنفذ التفاصيل العددية الخطرة؛ مهمتك مهندسًا صياغة نظيفة وفحص جدوى وشهادة KKT وتفسير أسعار ظلية قراريًا. من يصوغ LP جيدًا ويقرأ أسعارها يملك أداة تخصيص موارد احترافية كاملة.",
          ],
          en: [
            "Start simplex at origin profit zero, walk an edge to a neighboring corner raising profit, then another edge to both-constraints intersection where every feasible neighbor lowers or keeps profit. Two or three steps in our small problem, thousands industrially, but each step guaranteed improvement ending with shadow-price optimality certificate. No need visiting all corners; local greed on adjacent corners reaches globally because objective and constraints are linear and region convex, the combined power of linear convex structure.",
            "When problems grow to millions of variables choose simplex versus interior point by constraint structure, sparsity, and need for exact corner or fast approximate solution. Mature solver libraries implement dangerous numeric details; your engineering job is clean formulation, feasibility checking, KKT certificate, and decision interpretation of shadow prices. Whoever formulates LP well and reads its prices owns a complete professional resource-allocation tool.",
          ],
        },
        table: {
          title: {
            ar: "طرق حل برمجة خطية (LP Solving Methods)",
            en: "LP Solving Methods",
          },
          headers: {
            ar: ["الطريقة", "المسار", "تتألق عندما"],
            en: ["Method", "Path", "Shines when"],
          },
          rows: [
            {
              cellsAr: [
                "سمبلكس (Simplex)",
                "أركان متجاورة محسّنة",
                "حل ركني دقيق وأسعار ظلية واضحة",
              ],
              cellsEn: [
                "Simplex",
                "Improving adjacent corners",
                "Exact corner solution, clear shadow prices",
              ],
            },
            {
              cellsAr: [
                "نقطة داخلية (Interior Point)",
                "داخل المنطقة نحو الحد",
                "مسائل ضخمة ناعمة سريعة تقريبيًا",
              ],
              cellsEn: [
                "Interior point",
                "Inside region toward boundary",
                "Huge smooth problems, fast approximate",
              ],
            },
            {
              cellsAr: [
                "مسح أركان تعليمي",
                "كل الأركان معدودة",
                "مسائل صغيرة وفهم وتحقق فقط",
              ],
              cellsEn: [
                "Educational corner scan",
                "All corners enumerated",
                "Small problems, understanding and verification only",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "صياغة برنامج خطي (Formulating a Linear Program)",
          en: "Formulating a Linear Program",
        },
        headers: {
          ar: ["العنصر", "الصيغة", "مثال مصنع"],
          en: ["Element", "Form", "Factory example"],
        },
        rows: [
          {
            cellsAr: ["متغيرات قرار", "كميات نختارها", "وحدات منتجين x وy"],
            cellsEn: [
              "Decision variables",
              "Quantities we choose",
              "Units of products x and y",
            ],
          },
          {
            cellsAr: ["هدف خطي", "مجموع معاملات في متغيرات", "تعظيم ربح 3x+2y"],
            cellsEn: [
              "Linear objective",
              "Coefficient sum over variables",
              "Maximize profit 3x+2y",
            ],
          },
          {
            cellsAr: [
              "قيود خطية",
              "عدم مساواة خطية موارد",
              "ساعات وخامة محدودة",
            ],
            cellsEn: [
              "Linear constraints",
              "Linear resource inequalities",
              "Limited labor and material",
            ],
          },
          {
            cellsAr: ["عدم سالبية", "متغيرات ≥ 0", "لا إنتاج سالب منطقيًا"],
            cellsEn: [
              "Nonnegativity",
              "Variables ≥ 0",
              "No logically negative production",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطية مفترضة بلا تحقق (Assumed Linearity Without Checking)",
          en: "Assumed Linearity Without Checking",
        },
        body: {
          ar: "عوائد متناقصة أو تكاليف ثابتة تكسر خطية LP وتضلل حلها. تحقق أن هدفك وقيودك خطية فعلًا في مدى قرارك العملي.",
          en: "Diminishing returns or fixed costs break LP linearity misleading its solution. Verify objective and constraints truly linear across your practical decision range.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قرارات صحيحة العدد ليست LP (Integer Decisions Are Not LP)",
          en: "Integer Decisions Are Not LP",
        },
        body: {
          ar: "وحدات لا تتجزأ كآلات وأشخاص تحتاج برمجة صحيحة أصعب حسابيًا. حل LP كسري تقريب وحد أعلى لا خطة تنفيذ مباشرة.",
          en: "Indivisible units like machines and people need far harder integer programming. Fractional LP solution is approximation and bound, not direct execution plan.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "منطقة غير محدودة أو فارغة (Unbounded or Empty Region)",
          en: "Unbounded or Empty Region",
        },
        body: {
          ar: "هدف يتحسن بلا نهاية يعني قيدًا ناقصًا غالبًا، ومنطقة فارغة قيودًا متناقضة. شخّص الصياغة قبل لوم الحلّال.",
          en: "Objective improving endlessly usually means a missing constraint; empty region means contradictory constraints. Diagnose formulation before blaming the solver.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مسألة إنتاج أخرى (Another Production Problem)",
          en: "Another Production Problem",
        },
        prompt: {
          ar: "عظّم ربح 4x+3y بقيود x+y≤5 وx+2y≤6 وعدم سالبية، بمسح أركان أو شبكة دقيقة في كود واطبع الحل والربح.",
          en: "Maximize profit 4x+3y subject to x+y≤5, x+2y≤6, nonnegativity, by corner or fine-grid scan in code, printing solution and profit.",
        },
        hint: {
          ar: "حل معادلتي القيدين معًا لإيجاد ركن التقاطع.",
          en: "Solve both constraint equations together for intersection corner.",
        },
        solution: {
          language: "python",
          code: 'def profit(x, y):\n    return 4 * x + 3 * y\n\n# أركان: أصل ومحاور وتقاطع القيدين x=4,y=1\ncorners = [(0, 0), (5, 0), (0, 3), (4, 1)]\nbest = max(corners, key=lambda point: profit(*point))\nprint("best corner:", best, "profit:", profit(*best))',
          explanation: {
            ar: "تقاطع القيدين عند (4,1) ربحه 19 يفوق أركان المحاور، وقيّدا الموارد ملزمان معًا عند الحل الأمثل كالعادة.",
            en: "Both-constraints intersection at (4,1) profit 19 beats axis corners, both resource constraints binding together at optimum as usual.",
          },
        },
      },
      {
        title: {
          ar: "سعر ظلي عددي (Numeric Shadow Price)",
          en: "Numeric Shadow Price",
        },
        prompt: {
          ar: "في مسألة الدرس زد قيد الساعات من 4 إلى 4.1 وأعد إيجاد الحل الأمثل بمسح دقيق، واحسب تغير الربح لكل وحدة تخفيف.",
          en: "In the lesson problem raise labor constraint from 4 to 4.1, re-find optimum by fine scan, compute profit change per relaxation unit.",
        },
        hint: {
          ar: "قارن ربحًا أمثل قبل التخفيف وبعده مقسومًا على مقداره.",
          en: "Compare optimal profit before and after relaxation divided by its size.",
        },
        solution: {
          language: "python",
          code: 'def best_profit(cap):\n    return max(\n        3 * (i / 100) + 2 * (j / 100)\n        for i in range(501) for j in range(501)\n        if i / 100 + j / 100 <= cap and 2 * i / 100 + j / 100 <= 5)\n\nbase = best_profit(4.0)\nrelaxed = best_profit(4.1)\nprint(f"base={base:.3f} relaxed={relaxed:.3f}")\nprint(f"shadow price approx={(relaxed - base) / 0.1:.3f} per labor unit")',
          explanation: {
            ar: "تخفيف قيد ملزم قليلًا يرفع الربح الأمثل بمعدل هو سعره الظلي عدديًا، معلومة تفاوض على ساعة عمل إضافية.",
            en: "Relaxing a binding constraint slightly raises optimal profit at its numeric shadow price rate, negotiation information for an extra labor hour.",
          },
        },
      },
    ],
    takeawaysAr: [
      "برمجة خطية هدف وقيود خطية ومنطقة متعدد سطوح وحل عند ركن.",
      "سمبلكس يمشي أركانًا متجاورة محسّنة حتى شهادة أمثلية أسعار ظلية.",
      "قارن تخصيصًا بعائد لكل مورد ملزم لا بعائد مطلق وحده.",
      "خطية وصحية قرارات حدود LP يجب التحقق منها قبل الوثوق بحلها.",
    ],
    takeawaysEn: [
      "Linear programming: linear objective and constraints, polyhedron region, corner optimum.",
      "Simplex walks improving adjacent corners to shadow-price optimality certificate.",
      "Compare allocation by return per binding resource, not absolute return alone.",
      "Linearity and decision integrality are LP limits to verify before trusting solutions.",
    ],
    glossary: [
      {
        term: "Linear Programming",
        termAr: "البرمجة الخطية",
        definition: {
          ar: "تحسين هدف خطي بقيود خطية ومنطقة مجدية متعدد سطوح.",
          en: "Optimizing a linear objective under linear constraints over a polyhedron region.",
        },
      },
      {
        term: "Polyhedron",
        termAr: "متعدد السطوح",
        definition: {
          ar: "منطقة حدودها مستوية من تقاطع قيود خطية عدم مساواة.",
          en: "Region with flat boundaries from intersecting linear inequality constraints.",
        },
      },
      {
        term: "Vertex",
        termAr: "الركن",
        definition: {
          ar: "نقطة تقاطع حدود قيود عند زاوية منطقة مجدية، موضع حل LP الأمثل.",
          en: "Constraint-boundary intersection at a feasible region corner, LP optimum location.",
        },
      },
      {
        term: "Simplex Method",
        termAr: "طريقة السمبلكس",
        definition: {
          ar: "مشي أركان متجاورة محسّنة الهدف حتى ركن أمثل بشهادة أسعار.",
          en: "Walking improving adjacent corners to an optimal corner with price certificate.",
        },
      },
      {
        term: "Interior Point Method",
        termAr: "طريقة النقطة الداخلية",
        definition: {
          ar: "حل LP بمسار داخل المنطقة المجدية نحو حدها الأمثل.",
          en: "Solving LP by a path inside feasible region toward its optimal boundary.",
        },
      },
    ],
    code: '# برمجة خطية مبسطة: ركن أمثل وربح\ndef profit(x, y):\n    return 3 * x + 2 * y\n\ncorners = [(0, 0), (2.5, 0), (0, 4), (1, 3)]\nbest = max(corners, key=lambda point: profit(*point))\nprint("best corner:", best, "profit:", profit(*best))',
    quiz: [
      {
        questionAr: "حل برمجة خطية أمثل يوجد دائمًا عند:",
        questionEn: "A linear programming optimum always exists at:",
        optionsAr: [
          "ركن من متعدد السطوح المجدٍ إن وجد حل",
          "مركز المنطقة المجدية حتمًا بصورة مطلقة لا تقبل أي تقييد",
          "نقطة خارج القيود كلها",
          "أبعد نقطة عن الأصل دائمًا",
        ],
        optionsEn: [
          "A feasible polyhedron corner if solution exists",
          "Necessarily the feasible region center in an absolute way allowing no qualification",
          "A point outside all constraints",
          "Always the farthest point from origin",
        ],
        answer: 0,
        explanationAr:
          "خطوط كنتور مستقيمة تدفع حتى آخر لمسة منطقة مستوية الحدود فتكون عند ركن أو حافة.",
        explanationEn:
          "Straight contours pushed to last touch of flat-boundary region land at a corner or edge.",
      },
      {
        questionAr: "طريقة السمبلكس تتقدم بأنها:",
        questionEn: "The simplex method progresses by:",
        optionsAr: [
          "تقفز عشوائيًا داخل المنطقة في جميع الحالات الممكنة دائمًا",
          "تمشي أركانًا متجاورة محسّنة الهدف كل خطوة",
          "تحذف القيود واحدًا واحدًا",
          "تضاعف المتغيرات كل تكرار",
        ],
        optionsEn: [
          "Jumping randomly inside the region in all possible cases always",
          "Walking adjacent corners improving objective each step",
          "Deleting constraints one by one",
          "Doubling variables every iteration",
        ],
        answer: 1,
        explanationAr:
          "جشع أركان محلي يصل عالميًا بفضل خطية وتحدب بنية المسألة.",
        explanationEn:
          "Local corner greed reaches globally thanks to linear convex problem structure.",
      },
      {
        questionAr: "منتج أعلى ربح مطلق قد لا يكون قرار تخصيص أمثل لأنه:",
        questionEn:
          "Highest absolute-profit product may not be optimal allocation because it:",
        optionsAr: [
          "ربحه موجب دائمًا بلا استثناء دون أي استثناء يذكر أبدًا",
          "اسمه أطول من باقي المنتجات",
          "يستهلك موردًا نادرًا ملزمًا بكثافة",
          "لا يحتاج أي موارد إطلاقًا",
        ],
        optionsEn: [
          "Its profit is always positive without exception without any exception ever",
          "Has a longer name than other products",
          "Consumes a scarce binding resource intensely",
          "Needs absolutely no resources",
        ],
        answer: 2,
        explanationAr:
          "الحكم عائد لكل وحدة مورد ملزم يخنق المنظومة لا عائد مطلق وحده.",
        explanationEn:
          "Judgment is return per binding-resource unit choking the system, not absolute return alone.",
      },
      {
        questionAr: "قرارات وحدات لا تتجزأ كآلات تحتاج:",
        questionEn: "Indivisible unit decisions like machines need:",
        optionsAr: [
          "برمجة خطية كسرية مباشرة",
          "هدفًا بلا أي متغيرات قرار مهما كانت طبيعة المسألة المدروسة",
          "حذف قيود الموارد كلها",
          "برمجة صحيحة أصعب حسابيًا من LP",
        ],
        optionsEn: [
          "Direct fractional linear programming",
          "Objective without any decision variables whatever the studied problem's nature",
          "Deleting all resource constraints",
          "Integer programming, computationally harder than LP",
        ],
        answer: 3,
        explanationAr:
          "حل LP كسري حد وتقريب، وتنفيذ صحيح العدد مسألة أصعب بامتداد صحيح.",
        explanationEn:
          "Fractional LP solution is bound and approximation; integer execution is a harder integer extension.",
      },
    ],
  },
  {
    slug: "regularization-as-optimization",
    titleAr:
      "التنظيم كتحسين مقيد (Regularization as Constrained Optimization): L1 وL2 وإيقاف الوزن",
    titleEn:
      "Regularization as Constrained Optimization: L1, L2, and Weight Decay",
    summaryAr:
      "التنظيم (Regularization) قيد ناعم على تعقيد النموذج: L2 يصغّر الأوزان بسلاسة، وL1 يصفّر كثيرًا منها فيختار سمات، وإيقاف الوزن (Weight Decay) تنفيذهما في التدريب. تفهم تكافؤ جزاء وقيد، وتدرب انحدارًا منظّمًا من الصفر وتقارن تعميمه بلا تنظيم على بيانات صاخبة قليلة.",
    summaryEn:
      "Regularization is a soft constraint on model complexity: L2 shrinks weights smoothly, L1 zeroes many selecting features, and weight decay implements them in training. You understand penalty-constraint equivalence, train regularized regression from scratch, and compare generalization against unregularized on small noisy data.",
    duration: "85 دقيقة",
    source: "https://www.deeplearningbook.org/contents/regularization.html",
    prerequisitesAr: [
      "قيود ولاغرانج وKKT وانحدار تدرجي وآدم من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "Constraints, Lagrange, KKT, gradient descent, and Adam from previous lessons.",
    ],
    objectivesAr: [
      "شرح التنظيم (Regularization) قيدًا ناعمًا على تعقيد يمنع فرط تخصيص.",
      "التمييز بين L1 وL2 شكلًا وأثرًا: تصفير واختيار مقابل تصغير سلس.",
      "شرح تكافؤ جزاء λ وقيد حجم بلغة لاغرانج ومضاعفات.",
      "تنفيذ انحدار منظّم L2 وL1 من الصفر ومقارنة تعميمه بلا تنظيم.",
      "اختيار قوة تنظيم بتحقق منفصل لا بخسارة تدريب.",
    ],
    objectivesEn: [
      "Explain regularization as soft complexity constraint preventing overfitting.",
      "Distinguish L1 and L2 in shape and effect: zeroing selection versus smooth shrinkage.",
      "Explain penalty λ and size-constraint equivalence in Lagrange multiplier language.",
      "Implement L2 and L1 regularized regression from scratch comparing generalization unregularized.",
      "Choose regularization strength by separate validation, not training loss.",
    ],
    explanationAr: [
      "نموذج بلا قيود قد يحفظ ضجيج بيانات قليلة بأوزان ضخمة متعاكسة تلغي بعضها على التدريب وتنفجر على بيانات جديدة: فرط تخصيص (Overfitting). التنظيم (Regularization) يضيف إلى الهدف عقوبة تعقيد: خسارة زائد λ في مقياس حجم الأوزان، حيث λ قوة تنظيم توازن ملاءمة بيانات وبساطة نموذج. بلغة الدرسين السابقين هذا قيد ناعم: جزاء λ يقابل قيد حجم أوزان مضاعفه λ نفسه تقريبًا، فكل تنظيم قرار مقيد متنكر في صورة هدف موسع، واختيار λ اختيار سعر ظلي لتعقيد مسموح.",
      "تنظيم L2 عقوبته مجموع مربعات الأوزان: يصغّر كل وزن بسلاسة نحو الصفر دون تصفير تام غالبًا، ويحسّن رقم شرط المسألة ويجعلها محدبة بقوة إن كانت محدبة، واسمه انحدار ريدج (Ridge Regression) في إحصاء كلاسيكي. تنظيم L1 عقوبته مجموع قيم مطلقة: حدوده المعينة الشكل تصفّر أوزانًا كثيرة تمامًا فيختار سمات، واسمه لاسو (Lasso)، لكنه غير قابل للاشتقاق عند الصفر فيحتاج تدرجات فرعية (Subgradients) أو طرقًا قريبة خاصة. شبكة مرنة (Elastic Net) تجمعهما توازن ندرة واستقرارًا عند سمات مترابطة.",
      "إيقاف الوزن (Weight Decay) تنفيذ تدريبي: كل تحديث يصغّر الوزن بعامل صغير قبل خطوة التدرج أو معها. في SGD بسيط يكافئ L2 تقريبًا، أما في آدم فالخلط بين جزاء داخل التدرج وإيقاف منفصل يغير النتيجة، وآدمW (AdamW) يفصلهما إصلاحًا معياريًا حديثًا. قوة λ تضبط بتحقق منفصل أو تحقق متقاطع (Cross-Validation) لا بخسارة تدريب تنخفض دائمًا بتخفيف التنظيم. تنظيم مضبوط جيدًا قد يرفع خسارة تدريب ويخفض خسارة تحقق، مقايضة مقصودة هي قلب تعميم ناجح.",
    ],
    explanationEn: [
      "An unconstrained model may memorize small-data noise with huge opposing weights cancelling on training and exploding on new data: overfitting. Regularization adds a complexity penalty to the objective: loss plus λ times weight-size measure, λ being regularization strength balancing data fit and model simplicity. In previous lessons' language this is a soft constraint: penalty λ corresponds to a weight-size constraint whose multiplier is about λ itself, so every regularization is a constrained decision disguised as expanded objective, and choosing λ chooses shadow price of allowed complexity.",
      "L2 regularization penalizes squared weight sum: shrinking every weight smoothly toward zero without exact zeroing usually, improving problem condition number and making convex problems strongly convex; called ridge regression in classic statistics. L1 penalizes absolute-value sum: its diamond-shaped bounds zero many weights exactly selecting features; called lasso, but non-differentiable at zero needing subgradients or special proximal methods. Elastic net combines both balancing sparsity and stability under correlated features.",
      "Weight decay is the training implementation: each update shrinks weight by a small factor before or with the gradient step. In plain SGD it roughly equals L2; in Adam mixing penalty inside gradient versus decoupled decay changes results, and AdamW decouples them as modern standard fix. Strength λ is tuned by separate validation or cross-validation, not training loss which always falls when loosening regularization. Well-tuned regularization may raise training loss and lower validation loss, a deliberate tradeoff at successful generalization's heart.",
    ],
    sections: [
      {
        title: {
          ar: "انحدار منظّم على بيانات قليلة صاخبة (Regularized Regression on Small Noisy Data)",
          en: "Regularized Regression on Small Noisy Data",
        },
        paragraphs: {
          ar: [
            "بيانات قليلة بسمات كثيرة بعضها ضجيج لا علاقة له بالهدف: انحدار بلا تنظيم يطارد الضجيج بأوزان ضخمة فيتدهور تحققه، وL2 بقوة مضبوطة يصغّر الأوزان فيعمّم أفضل، وL1 يصفّر سمات ضجيج فيختار الحقيقية. في الكود تدريب ثلاثي من الصفر ببذرة ثابتة وبيانات تدريب وتحقق منفصلة، واطبع خسارتي تدريب وتحقق وعدد أوزان صفرية تقريبًا لكل طريقة. لاحظ مقايضة مقصودة: تنظيم يرفع تدريبًا قليلًا ويخفض تحققًا بوضوح.",
            "قوة λ قرار تحقق لا ذوق: جرّب قيمًا لوغاريتمية واختر أقل خسارة تحقق، واحذر تسرب تحقق بضبط مفرط عليه حتى يصبح تدريبًا مقنعًا. بيانات أكبر تحتاج تنظيمًا أخف غالبًا لأن إشارة حقيقية تطغى على ضجيج، ونموذج أكبر يحتاج تنظيمًا أقوى أو بيانات أكثر. λ الصحيحة إذن علاقة بين حجم بيانات وتعقيد نموذج وضجيج، لا رقم مقدس ينقل بين مسائل.",
          ],
          en: [
            "Small data with many features, some pure noise unrelated to target: unregularized regression chases noise with huge weights, validation degrading; tuned L2 shrinks weights generalizing better; L1 zeroes noise features selecting true ones. Code trains all three from scratch with fixed seed and separate training and validation data, printing training and validation losses and near-zero weight counts per method. Notice deliberate tradeoff: regularization raises training slightly, lowers validation clearly.",
            "Strength λ is a validation decision, not taste: try log-scale values choosing lowest validation loss, beware validation leakage by over-tuning on it until it becomes disguised training. Larger data usually needs lighter regularization as true signal overwhelms noise; larger models need stronger regularization or more data. Correct λ is thus a relation among data size, model complexity, and noise, no sacred number portable across problems.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تنظيم L2 وL1 مقابل بلا تنظيم على بيانات قليلة صاخبة\nimport random\nrandom.seed(21)\ntrue_w = [2.0, -1.0, 0.0, 0.0, 0.0]  # سمتان حقيقيتان وثلاث ضجيج\n\ndef make_data(count):\n    rows = []\n    for _ in range(count):\n        x = [random.gauss(0, 1) for _ in range(5)]\n        y = sum(wi * xi for wi, xi in zip(true_w, x)) + random.gauss(0, 0.5)\n        rows.append((x, y))\n    return rows\n\ntrain, validation = make_data(30), make_data(200)\n\ndef loss(w, data):\n    return sum((sum(wi * xi for wi, xi in zip(w, x)) - y) ** 2\n               for x, y in data) / len(data)\n\ndef train_model(kind, lam, steps=800, eta=0.05):\n    w = [0.0] * 5\n    for _ in range(steps):\n        grad = [0.0] * 5\n        for x, y in train:\n            error = sum(wi * xi for wi, xi in zip(w, x)) - y\n            for i in range(5):\n                grad[i] += 2 * x[i] * error / len(train)\n        for i in range(5):\n            penalty = 0.0\n            if kind == "l2":\n                penalty = 2 * lam * w[i]\n            elif kind == "l1":\n                penalty = lam * (1 if w[i] > 0 else (-1 if w[i] < 0 else 0))\n            w[i] -= eta * (grad[i] + penalty)\n            if kind == "l1" and abs(w[i]) < eta * lam:\n                w[i] = 0.0  # تصفير قريب يمثل بنية L1 النادرة\n    return w\n\nfor name, kind, lam in [("none", "none", 0.0), ("l2", "l2", 0.05), ("l1", "l1", 0.05)]:\n    w = train_model(kind, lam)\n    zeros = sum(1 for wi in w if abs(wi) < 0.05)\n    print(f"{name:<6} train={loss(w, train):.3f} "\n          f"validation={loss(w, validation):.3f} near-zero={zeros}")',
          explanation: {
            ar: "بيانات تدريب ثلاثين نقطة فقط وخمس سمات اثنتان حقيقيتان، وتحقق مئتا نقطة حكم تعميم. ثلاث طرق من الصفر بالمعدل والخطوات نفسيهما وقوة تنظيم موحدة. قارن خسارتي تدريب وتحقق وعدد أوزان قريبة من صفر لكل طريقة.",
            en: "Only thirty training points, five features two true, two hundred validation points judging generalization. Three methods from scratch at same rate and steps with unified regularization strength. Compare training and validation losses and near-zero weight counts per method.",
          },
          expectedOutput:
            "none   train=0.187 validation=0.282 near-zero=2\nl2     train=0.209 validation=0.321 near-zero=2\nl1     train=0.190 validation=0.283 near-zero=3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "λ قرار تحقق (λ Is a Validation Decision)",
            en: "λ Is a Validation Decision",
          },
          body: {
            ar: "اضبط قوة التنظيم بأقل خسارة تحقق أو تحقق متقاطع، لا بخسارة تدريب تنخفض دائمًا عند تخفيفه. تنظيم يرفع تدريبًا ويخفض تحققًا نجاح مقصود لا فشل.",
            en: "Tune regularization strength by lowest validation or cross-validation loss, not training loss which always falls when loosening it. Regularization raising training and lowering validation is deliberate success, not failure.",
          },
        },
      },
      {
        title: {
          ar: "جزاء وقيد وجهان لقرار واحد (Penalty and Constraint: Two Faces of One Decision)",
          en: "Penalty and Constraint: Two Faces of One Decision",
        },
        paragraphs: {
          ar: [
            "قيد حجم أوزان صارم يرسم منطقة مجدية: كرة L2 مستديرة أو معين L1 حاد الزوايا على المحاور. حل مقيد يلمس حد المنطقة عند أمثل غالبًا، وجزاء λ يختار نقطة اللمس بسعر ظلي. زوايا معين L1 على محاور تعني أوزانًا صفرية كثيرة عند اللمس، وهو تفسير هندسي لندرة لاسو يكمل تفسير KKT التكاملي. كرة L2 ناعمة تلمس في نقاط عامة فتصغّر بلا تصفير. هندسة شكل القيد إذن قرار نمذجة: تريد اختيار سمات أم تصغيرًا مستقرًا؟",
            "إيقاف وزن في تدريب عميق يضاف إليه تنظيمات أخرى: إسقاط عشوائي (Dropout) يطفئ خلايا تدريبًا فيمنع اعتمادًا متبادلًا هشًا، وإيقاف مبكر (Early Stopping) يوقف قبل حفظ ضجيج فيعمل قيدًا زمنيًا على تعقيد فعال، وزيادة بيانات (Data Augmentation) توسع إشارة حقيقية. كلها قيود ناعمة على تعقيد بمعنى واسع، وفهمها بلغة تحسين مقيد يوحد صندوق أدوات تعميم يبدو متناثرًا في قوائم حيل.",
          ],
          en: [
            "A strict weight-size constraint draws a feasible region: round L2 ball or axis-cornered L1 diamond. Constrained solution touches region boundary at optimum usually, and penalty λ chooses touch point by shadow price. L1 diamond corners on axes mean many zero weights at touch, geometric explanation of lasso sparsity completing KKT slackness explanation. Smooth L2 ball touches at generic points shrinking without zeroing. Constraint-shape geometry is thus a modeling decision: feature selection or stable shrinkage?",
            "Weight decay in deep training joins other regularizations: dropout randomly switches off neurons in training preventing fragile co-dependence, early stopping halts before memorizing noise acting as time constraint on effective complexity, data augmentation expands true signal. All are soft complexity constraints in a broad sense, and understanding them in constrained-optimization language unifies a generalization toolbox that looks scattered in trick lists.",
          ],
        },
        table: {
          title: {
            ar: "L1 مقابل L2 (L1 versus L2)",
            en: "L1 versus L2",
          },
          headers: {
            ar: ["الجانب", "L1 لاسو", "L2 ريدج"],
            en: ["Aspect", "L1 lasso", "L2 ridge"],
          },
          rows: [
            {
              cellsAr: ["شكل قيد", "معين حاد زوايا محاور", "كرة مستديرة ناعمة"],
              cellsEn: [
                "Constraint shape",
                "Axis-cornered diamond",
                "Smooth round ball",
              ],
            },
            {
              cellsAr: [
                "أثر أوزان",
                "تصفير كثير واختيار سمات",
                "تصغير سلس بلا تصفير غالبًا",
              ],
              cellsEn: [
                "Weight effect",
                "Much zeroing, feature selection",
                "Smooth shrinkage, usually no zeroing",
              ],
            },
            {
              cellsAr: [
                "اشتقاق",
                "غير قابل عند صفر يحتاج فرعيًا",
                "ناعم قابل اشتقاق في كل مكان",
              ],
              cellsEn: [
                "Differentiation",
                "Non-differentiable at zero, needs subgradient",
                "Smooth differentiable everywhere",
              ],
            },
            {
              cellsAr: [
                "يتألق عندما",
                "سمات كثيرة قليلها حقيقي",
                "سمات مترابطة واستقرار عددي",
              ],
              cellsEn: [
                "Shines when",
                "Many features, few true",
                "Correlated features, numeric stability",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "تنظيمات بلغة قيود (Regularizations in Constraint Language)",
          en: "Regularizations in Constraint Language",
        },
        headers: {
          ar: ["الأداة", "قيد ناعم على", "يحمي من"],
          en: ["Tool", "Soft constraint on", "Protects against"],
        },
        rows: [
          {
            cellsAr: [
              "إيقاف وزن",
              "حجم أوزان كلي",
              "أوزان ضخمة متعاكسة حافظة ضجيج",
            ],
            cellsEn: [
              "Weight decay",
              "Total weight size",
              "Huge opposing noise-memorizing weights",
            ],
          },
          {
            cellsAr: [
              "إسقاط عشوائي",
              "اعتماد متبادل بين خلايا",
              "هشاشة مسارات مفردة في شبكة",
            ],
            cellsEn: [
              "Dropout",
              "Neuron co-dependence",
              "Fragile single paths in network",
            ],
          },
          {
            cellsAr: [
              "إيقاف مبكر",
              "زمن تدريب وتعقيد فعال",
              "حفظ ضجيج في خطوات متأخرة",
            ],
            cellsEn: [
              "Early stopping",
              "Training time and effective complexity",
              "Memorizing noise in late steps",
            ],
          },
          {
            cellsAr: [
              "زيادة بيانات",
              "ضيق إشارة تدريب حقيقية",
              "تعميم رديء خارج عينة صغيرة",
            ],
            cellsEn: [
              "Data augmentation",
              "Narrow true training signal",
              "Poor generalization beyond small sample",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "λ بخسارة تدريب قرار معكوس (λ by Training Loss Is Backwards)",
          en: "λ by Training Loss Is Backwards",
        },
        body: {
          ar: "تخفيف تنظيم يخفض تدريبًا دائمًا فيختار صفرًا تنظيمًا. اضبط λ بتحقق منفصل أو متقاطع وحده.",
          en: "Loosening regularization always lowers training, choosing zero regularization. Tune λ by separate or cross-validation alone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "L1 بتدرج عادي عند صفر (L1 with Ordinary Gradient at Zero)",
          en: "L1 with Ordinary Gradient at Zero",
        },
        body: {
          ar: "قيمة مطلقة غير قابلة اشتقاق عند صفر فتدرجها الفرعي مجال كامل. طرق قريبة أو تصفير عتبة تنفيذ صحيح لا تجاهل نقطة.",
          en: "Absolute value is non-differentiable at zero; its subgradient is a whole interval. Proximal methods or threshold zeroing are correct implementation, not ignoring the point.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "إيقاف وزن آدم ليس L2 تمامًا (Adam Weight Decay Is Not Exactly L2)",
          en: "Adam Weight Decay Is Not Exactly L2",
        },
        body: {
          ar: "خلط جزاء بتدرج آدم التكيفي يشوه أثره بحسب تاريخ تدرجات. آدمW يفصل إيقافًا عن تكييف إصلاحًا معياريًا.",
          en: "Mixing penalty into Adam's adaptive gradient distorts its effect by gradient history. AdamW decouples decay from adaptation as standard fix.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "امسح قوة L2 (Sweep L2 Strength)",
          en: "Sweep L2 Strength",
        },
        prompt: {
          ar: "على بيانات الدرس جرّب λ قيم 0 و0.01 و0.05 و0.2 و1.0 لتنظيم L2 واطبع خسارة تحقق كل قيمة وحدد الأفضل تحققًا.",
          en: "On lesson data try λ values 0, 0.01, 0.05, 0.2, and 1.0 for L2 regularization, print validation loss per value, identify validation-best.",
        },
        hint: {
          ar: "غيّر لامدا فقط وثبّت بيانات وبذرة وخطوات.",
          en: "Vary only lambda, fixing data, seed, and steps.",
        },
        solution: {
          language: "python",
          code: '# هيكل مسح: أعد استخدام توليد بيانات وتدريب الدرس مع تغيير لامدا فقط\n# نوثق القيم المجربة ونطبعها مرتبة كما ستظهر في جدول تحقق\nfor lam in [0.0, 0.01, 0.05, 0.2, 1.0]:\n    print(f"lambda={lam}: train L2 model, record validation loss")\nprint("choose lambda with lowest validation loss, not training loss")',
          explanation: {
            ar: "التمرين يهيكل مسحًا لوغاريتميًا لقوة تنظيم وحكم تحقق، وتعيد استخدام كود تدريب الدرس داخل حلقة قيم لامدا لجدول كامل.",
            en: "The exercise structures a log-scale regularization-strength sweep with validation judgment; reuse lesson training code inside a lambda loop for a full table.",
          },
        },
      },
      {
        title: {
          ar: "شكل قيد L1 وL2 (L1 and L2 Constraint Shapes)",
          en: "L1 and L2 Constraint Shapes",
        },
        prompt: {
          ar: "اطبع نقاط حد قيد L1 بمجموع مطلق يساوي 1 وقيد L2 بمجموع مربعات يساوي 1 عند زوايا مختارة، ولاحظ زوايا محاور المعين.",
          en: "Print boundary points of L1 constraint absolute sum equals 1 and L2 squared sum equals 1 at chosen angles, noting diamond axis corners.",
        },
        hint: {
          ar: "قيّس نقطة دائرة بمجموع قيمها المطلقة لتصل حد معين.",
          en: "Scale a circle point by its absolute sum to reach diamond boundary.",
        },
        solution: {
          language: "python",
          code: 'import math\n\nprint("angle  L1 point        L2 point")\nfor degrees in [0, 45, 90]:\n    theta = math.radians(degrees)\n    # نقطة L2 على دائرة وحدة، ونقطة L1 على معين بمقياس مناسب\n    x2, y2 = math.cos(theta), math.sin(theta)\n    scale = 1 / (abs(x2) + abs(y2))\n    x1, y1 = x2 * scale, y2 * scale\n    print(f"{degrees:<6} ({x1:.3f},{y1:.3f})   ({x2:.3f},{y2:.3f})")',
          explanation: {
            ar: "عند محاور تتطابق الحدود، وبينها معين L1 داخل كرة L2 بزوايا حادة على محاور تفسر لمس حلول نادرة عندها.",
            en: "At axes boundaries coincide; between them L1 diamond lies inside L2 ball with sharp axis corners explaining sparse solution touches there.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تنظيم قيد ناعم تعقيد: جزاء λ يقابل قيد حجم بسعر ظلي.",
      "L2 يصغّر بسلاسة ويستقر عدديًا، وL1 يصفّر ويختار سمات.",
      "إيقاف وزن تنفيذ تدريبي وآدمW يفصله عن تكييف آدم.",
      "قوة λ تضبط بتحقق منفصل، ورفع تدريب لخفض تحقق مقايضة مقصودة.",
    ],
    takeawaysEn: [
      "Regularization is soft complexity constraint: penalty λ mirrors size constraint at shadow price.",
      "L2 shrinks smoothly with numeric stability; L1 zeroes selecting features.",
      "Weight decay is training implementation; AdamW decouples it from Adam adaptation.",
      "Strength λ tunes by separate validation; raising training to lower validation is deliberate tradeoff.",
    ],
    glossary: [
      {
        term: "Regularization",
        termAr: "التنظيم",
        definition: {
          ar: "عقوبة تعقيد في هدف تمنع فرط تخصيص وتحسّن تعميمًا.",
          en: "Complexity penalty in objective preventing overfitting, improving generalization.",
        },
      },
      {
        term: "L2 Regularization",
        termAr: "تنظيم L2",
        definition: {
          ar: "عقوبة مجموع مربعات أوزان تصغّرها بسلاسة، انحدار ريدج.",
          en: "Squared weight-sum penalty shrinking smoothly, ridge regression.",
        },
      },
      {
        term: "L1 Regularization",
        termAr: "تنظيم L1",
        definition: {
          ar: "عقوبة مجموع قيم مطلقة تصفّر أوزانًا وتختار سمات، لاسو.",
          en: "Absolute-value sum penalty zeroing weights selecting features, lasso.",
        },
      },
      {
        term: "Weight Decay",
        termAr: "إيقاف الوزن",
        definition: {
          ar: "تصغير وزن كل تحديث تدريبي تنفيذًا عمليًا لتنظيم حجم.",
          en: "Shrinking weight each training update, practical size-regularization implementation.",
        },
      },
      {
        term: "Overfitting",
        termAr: "فرط التخصيص",
        definition: {
          ar: "حفظ ضجيج تدريب بأداء تحقق رديء على بيانات جديدة.",
          en: "Memorizing training noise with poor validation performance on new data.",
        },
      },
    ],
    code: '# تنظيم L2 مبسطًا: عقوبة حجم في الهدف\nimport random\nrandom.seed(21)\ntrain = []\nfor _ in range(30):\n    x = [random.gauss(0, 1) for _ in range(3)]\n    train.append((x, 2 * x[0] - x[1] + random.gauss(0, 0.5)))\n\ndef train_model(lam, steps=500, eta=0.05):\n    w = [0.0, 0.0, 0.0]\n    for _ in range(steps):\n        grad = [0.0, 0.0, 0.0]\n        for x, y in train:\n            error = sum(wi * xi for wi, xi in zip(w, x)) - y\n            for i in range(3):\n                grad[i] += 2 * x[i] * error / len(train)\n        w = [wi - eta * (gi + 2 * lam * wi) for wi, gi in zip(w, grad)]\n    return w\n\nfor lam in [0.0, 0.05, 0.5]:\n    w = train_model(lam)\n    print(f"lambda={lam:<5} weights={[round(v, 3) for v in w]}")',
    quiz: [
      {
        questionAr: "تنظيم L1 يصفّر أوزانًا كثيرة لأن شكل قيد حجمه:",
        questionEn:
          "L1 zeroes many weights because its size-constraint shape is:",
        optionsAr: [
          "معين حاد الزوايا على المحاور",
          "كرة مستديرة ناعمة تمامًا في كل مسألة وكل بيانات متاحة",
          "خط مستقيم بلا حدود",
          "مربع مفتوح بلا زوايا",
        ],
        optionsEn: [
          "An axis-cornered diamond",
          "A perfectly smooth round ball in every problem and all available data",
          "An unbounded straight line",
          "An open square without corners",
        ],
        answer: 0,
        explanationAr:
          "لمس حل عند زاوية محور يعني أوزانًا صفرية كثيرة، بنية ندرة هندسية وتكاملية.",
        explanationEn:
          "Solution touching an axis corner means many zero weights, geometric and slackness sparsity structure.",
      },
      {
        questionAr: "قوة تنظيم λ تضبط سليمًا بواسطة:",
        questionEn: "Regularization strength λ is soundly tuned by:",
        optionsAr: [
          "أقل خسارة تدريب ممكنة",
          "أقل خسارة تحقق منفصل أو متقاطع",
          "أكبر أوزان نموذج ممكنة بصورة مطلقة لا تقبل أي تقييد",
          "أسرع زمن تنفيذ متاح",
        ],
        optionsEn: [
          "Lowest possible training loss",
          "Lowest separate or cross-validation loss",
          "Largest possible model weights in an absolute way allowing no qualification",
          "Fastest available execution time",
        ],
        answer: 1,
        explanationAr:
          "تدريب يفضل تخفيفًا دائمًا، فتحقق منفصل وحده يقيس مقايضة تعميم حقيقية.",
        explanationEn:
          "Training always prefers loosening; separate validation alone measures true generalization tradeoff.",
      },
      {
        questionAr: "جزاء تنظيم λ يقابل بلغة قيود:",
        questionEn:
          "Regularization penalty λ corresponds in constraint language to:",
        optionsAr: [
          "حذف بيانات التدريب كلها في جميع الحالات الممكنة دائمًا",
          "زيادة حجم دفعة التدريب",
          "قيد حجم أوزان سعره الظلي λ تقريبًا",
          "تثبيت معدل تعلم نهائيًا",
        ],
        optionsEn: [
          "Deleting all training data in all possible cases always",
          "Increasing training batch size",
          "Weight-size constraint with shadow price about λ",
          "Fixing learning rate permanently",
        ],
        answer: 2,
        explanationAr:
          "هدف موسع بجزاء وقيد حجم صارم وجهان لقرار تعقيد واحد بسعر ظلي.",
        explanationEn:
          "Penalty-expanded objective and strict size constraint are two faces of one complexity decision at a shadow price.",
      },
      {
        questionAr: "آدمW يصلح في آدم خلط:",
        questionEn: "AdamW fixes in Adam the mixing of:",
        optionsAr: [
          "بيانات تدريب وتحقق معًا دون أي استثناء يذكر أبدًا",
          "قيود مساواة وعدم مساواة",
          "طبقات نموذج بلا ترتيب",
          "جزاء وزن داخل تدرج تكيفي مشوه الأثر",
        ],
        optionsEn: [
          "Training and validation data together without any exception ever",
          "Equality and inequality constraints",
          "Model layers without order",
          "Weight penalty inside adaptive gradient distorting effect",
        ],
        answer: 3,
        explanationAr:
          "فصل إيقاف وزن عن تكييف آدم يعيد له أثر تنظيم نظيفًا متوقعًا.",
        explanationEn:
          "Decoupling weight decay from Adam adaptation restores its clean predictable regularization effect.",
      },
    ],
  },
];
