import type { CourseLesson } from "@/data/course-types";

/** الأساسيات الرياضية — الوحدة 2 (المعادلات والدوال والرسوم)، الجزء 2. */
export const mathFoundationsUnit2LessonsPart2: CourseLesson[] = [
  {
    slug: "function-graphs-transformations",
    titleAr:
      "رسوم الدوال وتحويلاتها (Function Graphs and Transformations): إزاحة وتمديد وانعكاس",
    titleEn:
      "Function graphs and transformations: shifts, stretches, and reflections",
    summaryAr:
      "تقرأ رسم دالة: تقاطعات وقمم وقيعان وتزايد وتناقص، وتحوّل رسمًا أساسيًا بالإزاحة (Shift) والتمديد (Stretch) والانعكاس (Reflection)، وهي مهارة قراءة منحنيات البيانات والخسارة.",
    summaryEn:
      "Read a function's graph: intercepts, peaks, valleys, increase and decrease, and transform a parent graph by shifting, stretching, and reflecting — the skill of reading data and loss curves.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/math/algebra",
    prerequisitesAr: [
      "الدرس السابق: الدوال والمجال والمدى، وقبله الخطوط والميل.",
      "رسم نقاط على المستوى الإحداثي.",
    ],
    prerequisitesEn: [
      "Previous lesson: functions, domain, and range; before it, lines and slope.",
      "Plotting points on the coordinate plane.",
    ],
    objectivesAr: [
      "قراءة تقاطعَي المحورين والقيم العظمى والصغرى من رسم دالة.",
      "تحديد فترات التزايد والتناقص والثبات (Increasing, Decreasing, Constant).",
      "إزاحة رسم عموديًا وأفقيًا بفهم إشارة الإزاحة الأفقية المعاكسة.",
      "تمديد وضغط وانعكاس رسم حول المحورين.",
      "بناء رسم دالة مركبة التحويلات من دالة أساسية خطوة خطوة.",
    ],
    objectivesEn: [
      "Read axis intercepts and maximum/minimum values from a graph.",
      "Identify intervals of increase, decrease, and constancy.",
      "Shift a graph vertically and horizontally, understanding the horizontal sign reversal.",
      "Stretch, compress, and reflect a graph about the axes.",
      "Build a transformed graph from a parent function step by step.",
    ],
    explanationAr: [
      "رسم الدالة (Graph) مجموعة نقاط (x, f(x)) كلها صورة واحدة للقاعدة. نقرأ منه: المقطع الصادي عند x = 0، وجذور الدالة (Roots) حيث f(x) = 0 تقاطع محور x، والقيمة العظمى (Maximum) أعلى نقطة والصغرى (Minimum) أدناها، وفترات التزايد حيث يصعد الرسم يمينًا والتناقص حيث ينزل.",
      "الدالة الأساسية (Parent Function) أبسط صورة لعائلة: y = x خط، وy = x² قطع مكافئ قاعه الأصل، وy = |x| حرف V قمته الأصل، وy = √x منحنى يبدأ من الأصل. التحويلات (Transformations) تعدّل هذه الصور بلا إعادة رسم من الصفر.",
      "الإزاحة العمودية: f(x) + k تصعد k إن موجبة وتنزل إن سالبة. الإزاحة الأفقية معاكسة الإشارة ظاهريًا: f(x − h) تتحرك يمينًا h لأن المدخل يحتاج زيادة h ليصل للقيمة نفسها. y = (x − 3)² + 2 قطع قاعه (3, 2): يمينًا 3 وصعودًا 2.",
      "التمديد العمودي a·f(x): |a| أكبر من 1 يمدّد عموديًا، وأصغر من 1 يضغط، والسالب يعكس حول محور x. والانعكاس حول محور y هو f(−x). ترتيب التحويلات: داخل القوس أفقي، وخارجه عمودي، والانعكاس إشارة سالبة في موضعه.",
    ],
    explanationEn: [
      "A function's graph is the set of all points (x, f(x)), one picture of the rule. We read from it: the y-intercept at x = 0, roots where f(x) = 0 crossing the x-axis, maximum highest point and minimum lowest, and intervals of increase where the graph climbs rightward and decrease where it falls.",
      "A parent function is a family's simplest form: y = x a line, y = x² a parabola with vertex at origin, y = |x| a V with corner at origin, y = √x a curve starting at origin. Transformations modify these pictures without redrawing from scratch.",
      "Vertical shift: f(x) + k moves up k if positive, down if negative. Horizontal shift looks sign-reversed: f(x − h) moves right h because the input must grow by h to reach the same value. y = (x − 3)² + 2 is a parabola with vertex (3, 2): right 3, up 2.",
      "Vertical stretch a·f(x): |a| above 1 stretches vertically, below 1 compresses, and a negative reflects about the x-axis. Reflection about the y-axis is f(−x). Transformation order: inside parentheses acts horizontally, outside vertically, and reflection is a negative sign in its place.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نقارن قيم دالة أساسية ومزاحة لنرى الإزاحة عدديًا.",
            "(1) السطر الأول يعرّف الدالة الأساسية x². (2) السطر الثاني يعرّف مزاحة قاعها عند x=3 وارتفاعها 2. (3) السطر الثالث يطبع قيم المزاحة عند 1 و3 و5 فيعطي 6 و2 و6: القاع 2 عند 3 والتماثل حوله. غيّر 3 إلى −1 ولاحظ القاع ينتقل يسارًا.",
          ],
          en: [
            "Compare values of a parent and a shifted function to see the shift numerically.",
            "(1) Line one defines the parent x². (2) Line two defines a shifted version with vertex at x=3, height 2. (3) Line three prints shifted values at 1, 3, 5 giving 6, 2, 6: minimum 2 at x=3 with symmetry around it. Change 3 to −1 and the vertex moves left.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def parent(x):\n    return x * x\ndef shifted(x):\n    return (x - 3) ** 2 + 2\nprint([shifted(x) for x in [1, 3, 5]])\nprint(parent(0), shifted(3))",
          explanation: {
            ar: "إزاحة قطع مكافئ وقاعه.",
            en: "A shifted parabola and its vertex.",
          },
          expectedOutput: "[6, 2, 6]\n0 2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: القاع من الصيغة مباشرة",
            en: "Tip: read the vertex from the form",
          },
          body: {
            ar: "في (x − h)² + k القاع (h, k) فورًا؛ لا حاجة لجدول قيم.",
            en: "In (x − h)² + k the vertex is (h, k) immediately; no value table needed.",
          },
        },
      },
      {
        title: {
          ar: "تحويلات مركبة خطوة خطوة",
          en: "Combined transformations step by step",
        },
        paragraphs: {
          ar: [
            "مثال محلول: صف y = −2|x + 1| + 4. الأساس V. داخل القوس x + 1 إزاحة يسارًا 1، والمعامل −2 تمديد عمودي بضعف وانعكاس حول محور x فينقلب V إلى Λ، و+4 صعود 4. القمة عند (−1, 4) وهي قيمة عظمى. تحقق: عند x = −1 القيمة 4، وعند x = 0 القيمة 2.",
            "صف التحويلات بترتيب ثابت: أفقي، انعكاس وتمديد، عمودي. واذكر القمة أو القاع وكونها عظمى أو صغرى؛ الوصف الكامل يغني عن الرسم أحيانًا.",
          ],
          en: [
            "Worked example: describe y = −2|x + 1| + 4. Parent is a V. Inside, x + 1 shifts left 1; coefficient −2 stretches vertically by two and reflects about the x-axis, flipping V to Λ; +4 moves up 4. Vertex at (−1, 4), a maximum. Check: at x = −1 value 4; at x = 0 value 2.",
            "Describe transformations in a fixed order: horizontal, reflection and stretch, vertical. State the vertex and whether it is maximum or minimum; a complete description sometimes replaces the graph.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def g(x):\n    return -2 * abs(x + 1) + 4\nprint(g(-1), g(0), g(1))\nprint(max(g(x) for x in range(-5, 6)))",
          explanation: {
            ar: "قيم دالة قيمة مطلقة محوّلة وقمتها.",
            en: "Values of a transformed absolute-value function and its peak.",
          },
          expectedOutput: "4 2 0\n4",
        },
        table: {
          title: {
            ar: "قرار: ماذا يفعل التعديل؟",
            en: "Decision: what does the modification do?",
          },
          headers: {
            ar: ["التعديل", "الأثر", "مثال"],
            en: ["Modification", "Effect", "Example"],
          },
          rows: [
            {
              cellsAr: ["f(x) + k", "إزاحة عمودية k", "x² + 2 صعود 2"],
              cellsEn: ["f(x) + k", "Vertical shift k", "x² + 2 up 2"],
            },
            {
              cellsAr: ["f(x − h)", "إزاحة أفقية يمينًا h", "(x−3)² يمينًا 3"],
              cellsEn: [
                "f(x − h)",
                "Horizontal shift right h",
                "(x−3)² right 3",
              ],
            },
            {
              cellsAr: ["a·f(x)، |a|>1", "تمديد عمودي", "2x² أضيق"],
              cellsEn: ["a·f(x), |a|>1", "Vertical stretch", "2x² narrower"],
            },
            {
              cellsAr: ["−f(x)", "انعكاس حول محور x", "−x² ينفتح أسفل"],
              cellsEn: ["−f(x)", "Reflect about x-axis", "−x² opens downward"],
            },
            {
              cellsAr: ["f(−x)", "انعكاس حول محور y", "√(−x) يسارًا"],
              cellsEn: ["f(−x)", "Reflect about y-axis", "√(−x) to the left"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إشارة الإزاحة الأفقية معاكسة",
            en: "Warning: horizontal shift sign is reversed",
          },
          body: {
            ar: "(x − 3)² يمينًا لا يسارًا؛ اختبر بقاع الدالة: يصفر القوس عند x = 3.",
            en: "(x − 3)² moves right, not left; test with the vertex: the parenthesis zeros at x = 3.",
          },
        },
      },
      {
        title: {
          ar: "قراءة منحنى خسارة وتدريب",
          en: "Reading a loss and training curve",
        },
        paragraphs: {
          ar: [
            "منحنى خسارة نموذج ينزل بسرعة ثم يتباطأ ويستقر: تناقص حاد ثم تناقص لطيف ثم ثبات تقريبي. قراءة الفترات والقيعان مهارة تشخيص: قاع مبكر ثم صعود يعني إفراط تدريب (Overfitting). الرياضيات هنا لغة وصف دقيقة لما تراه العين.",
            "في رسوم البيانات اسأل دائمًا: أين القمم والقيعان؟ أين التزايد والتناقص؟ ما قيمة البداية؟ ثلاثة أسئلة تلخص أي منحنى.",
          ],
          en: [
            "A model loss curve falls fast, then slows and flattens: steep decrease, gentle decrease, near constancy. Reading intervals and valleys is a diagnostic skill: an early valley then a rise means overfitting. Mathematics here is a precise descriptive language for what the eye sees.",
            "On data graphs always ask: where are peaks and valleys? Where increase and decrease? What is the starting value? Three questions summarize any curve.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "loss = [2.3, 1.6, 1.1, 0.85, 0.72, 0.68, 0.67]\ndiffs = [round(loss[i+1] - loss[i], 2) for i in range(len(loss) - 1)]\nprint(diffs)  # سالبة متناقصة المقدار: تناقص يتباطأ",
          explanation: {
            ar: "فروق منحنى خسارة متناقصة.",
            en: "Differences of a decreasing loss curve.",
          },
          expectedOutput: "[-0.7, -0.5, -0.25, -0.13, -0.04, -0.01]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التماثل يختصر الرسم",
            en: "Note: symmetry halves the graphing",
          },
          body: {
            ar: "y = x² متماثلة حول محور y لأن (−x)² = x²؛ ارسم نصفًا واعكس.",
            en: "y = x² is symmetric about the y-axis since (−x)² = x²; graph half and reflect.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إزاحة أفقية بإشارة القوس",
          en: "Mistake: horizontal shift following the parenthesis sign",
        },
        body: {
          ar: "(x + 1) يسارًا و(x − 3) يمينًا؛ عكس ما يبدو.",
          en: "(x + 1) moves left and (x − 3) right; opposite of appearance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تمديد عمودي يوسّع أفقيًا",
          en: "Mistake: vertical stretch widening horizontally",
        },
        body: {
          ar: "2x² أضيق لا أوسع؛ القيم تكبر أسرع فيبدو الرسم أنحف.",
          en: "2x² is narrower, not wider; values grow faster so the graph looks slimmer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيمة عظمى هي أكبر x",
          en: "Mistake: maximum means largest x",
        },
        body: {
          ar: "العظمى أكبر قيمة y وموقعها x الذي تحدث عنده؛ اذكر الاثنين.",
          en: "Maximum is the largest y value and the x where it occurs; state both.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صف وحوّل",
          en: "Exercise: describe the transformation",
        },
        prompt: {
          ar: "صف تحويلات y = (x + 2)² − 5 من y = x² واذكر القاع ونوعه وتحقق عدديًا.",
          en: "Describe transformations of y = (x + 2)² − 5 from y = x², state the vertex and type, verify numerically.",
        },
        requirements: {
          ar: ["إزاحة أفقية وعمودية.", "قيمة عند القاع."],
          en: ["Horizontal and vertical shifts.", "Value at the vertex."],
        },
        hint: {
          ar: "القوس يصفر عند x = −2.",
          en: "The parenthesis zeros at x = −2.",
        },
        solution: {
          language: "python",
          code: "def g(x):\n    return (x + 2) ** 2 - 5\nprint(g(-2), g(0))",
          explanation: {
            ar: "يسارًا 2 ونزولًا 5، القاع (−2, −5) قيمة صغرى.",
            en: "Left 2, down 5; vertex (−2, −5), a minimum.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ابنِ من وصف",
          en: "Exercise: build from a description",
        },
        prompt: {
          ar: "اكتب معادلة V قمته (4, −1) وينفتح أسفل بتمديد عمودي 3، وتحقق عند القمة.",
          en: "Write the equation of a V with vertex (4, −1) opening downward with vertical stretch 3, verify at the vertex.",
        },
        requirements: {
          ar: ["صيغة a|x − h| + k.", "إشارة a سالبة للانفتاح أسفل."],
          en: ["Form a|x − h| + k.", "Negative a for opening downward."],
        },
        hint: {
          ar: "a = −3 وh = 4 وk = −1.",
          en: "a = −3, h = 4, k = −1.",
        },
        solution: {
          language: "python",
          code: "def g(x):\n    return -3 * abs(x - 4) - 1\nprint(g(4), g(5))",
          explanation: {
            ar: "المعادلة y = −3|x − 4| − 1 وقيمتها عند القمة −1.",
            en: "Equation y = −3|x − 4| − 1, value −1 at the vertex.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرسم يقرأ: مقاطع وجذور وقمم وقيعان وفترات تزايد وتناقص.",
      "f(x) + k عمودي، وf(x − h) أفقي يمينًا h بعكس الإشارة الظاهرة.",
      "a·f(x) تمديد عمودي والسالب انعكاس حول محور x.",
      "قاع (x − h)² + k هو (h, k) مباشرة.",
      "صف التحويلات بترتيب ثابت: أفقي، تمديد وانعكاس، عمودي.",
    ],
    takeawaysEn: [
      "A graph reads: intercepts, roots, peaks, valleys, increase and decrease intervals.",
      "f(x) + k is vertical; f(x − h) is horizontal right h, opposite the apparent sign.",
      "a·f(x) stretches vertically; a negative reflects about the x-axis.",
      "The vertex of (x − h)² + k is (h, k) directly.",
      "Describe transformations in fixed order: horizontal, stretch/reflection, vertical.",
    ],
    glossary: [
      {
        term: "Parent function",
        termAr: "دالة أساسية",
        definition: {
          ar: "أبسط صورة لعائلة دوال قبل التحويلات.",
          en: "The simplest form of a function family before transformations.",
        },
      },
      {
        term: "Transformation",
        termAr: "تحويل",
        definition: {
          ar: "تعديل رسم بإزاحة أو تمديد أو انعكاس.",
          en: "Modifying a graph by shift, stretch, or reflection.",
        },
      },
      {
        term: "Vertex",
        termAr: "قمة أو قاع",
        definition: {
          ar: "نقطة الانعطاف العليا أو الدنيا في قطع أو V.",
          en: "The turning highest or lowest point of a parabola or V.",
        },
      },
      {
        term: "Root",
        termAr: "جذر الدالة",
        definition: {
          ar: "قيمة x حيث f(x) = 0 تقاطع محور x.",
          en: "An x value where f(x) = 0, crossing the x-axis.",
        },
      },
      {
        term: "Reflection",
        termAr: "انعكاس",
        definition: {
          ar: "قلب الرسم حول محور.",
          en: "Flipping a graph about an axis.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def g(x):\n    return (x - 3) ** 2 + 2\nprint([(x, g(x)) for x in range(7)])",
    quiz: [
      {
        questionAr: "قاع y = (x − 5)² + 1؟",
        questionEn: "Vertex of y = (x − 5)² + 1?",
        optionsAr: ["(−5, 1)", "(5, −1)", "(1, 5)", "(5, 1)"],
        optionsEn: ["(−5, 1)", "(5, −1)", "(1, 5)", "(5, 1)"],
        answer: 3,
        explanationAr: "الصيغة (x − h)² + k قاعها (h, k).",
        explanationEn: "Form (x − h)² + k has vertex (h, k).",
      },
      {
        questionAr: "أثر −f(x) على الرسم؟",
        questionEn: "Effect of −f(x) on the graph?",
        optionsAr: [
          "انعكاس حول محور x",
          "إزاحة أسفل",
          "انعكاس حول محور y",
          "تمديد أفقي",
        ],
        optionsEn: [
          "Reflection about the x-axis",
          "Shift down",
          "Reflection about the y-axis",
          "Horizontal stretch",
        ],
        answer: 0,
        explanationAr: "قلب إشارة كل مخرج يعكس حول محور x.",
        explanationEn:
          "Flipping every output's sign reflects about the x-axis.",
      },
      {
        questionAr: "دالة تناقصت ثم تزايدت وقاعها عند x = 2. وصف صحيح؟",
        questionEn:
          "A function decreased then increased with valley at x = 2. Correct description?",
        optionsAr: [
          "قيمة عظمى عند x = 2",
          "قيمة صغرى عند x = 2",
          "جذر عند x = 2 حتمًا",
          "ثابتة حول 2",
        ],
        optionsEn: [
          "Maximum at x = 2",
          "Minimum at x = 2",
          "Necessarily a root at x = 2",
          "Constant around 2",
        ],
        answer: 1,
        explanationAr: "النزول ثم الصعود يعني قاعًا أي قيمة صغرى.",
        explanationEn: "Falling then rising means a valley, a minimum.",
      },
      {
        questionAr: "معادلة V قمته (−3, 2) وينفتح أعلى بلا تمديد؟",
        questionEn:
          "Equation of a V with vertex (−3, 2) opening upward, no stretch?",
        optionsAr: [
          "y = |x − 3| + 2",
          "y = |x + 3| − 2",
          "y = |x + 3| + 2",
          "y = −|x + 3| + 2",
        ],
        optionsEn: [
          "y = |x − 3| + 2",
          "y = |x + 3| − 2",
          "y = |x + 3| + 2",
          "y = −|x + 3| + 2",
        ],
        answer: 2,
        explanationAr: "h = −3 فيعطي x + 3 داخل القوس، وk = 2.",
        explanationEn: "h = −3 gives x + 3 inside; k = 2.",
      },
    ],
  },
  {
    slug: "quadratic-equations-parabolas",
    titleAr:
      "المعادلات التربيعية والقطع المكافئ (Quadratic Equations and Parabolas): تحليل وصيغة عامة وقاع",
    titleEn:
      "Quadratic equations and parabolas: factoring, the quadratic formula, and the vertex",
    summaryAr:
      "تحل معادلة تربيعية (Quadratic Equation) بالتحليل إلى عوامل (Factoring) والجذر التربيعي والصيغة العامة (Quadratic Formula)، وتربط الحلول بجذور القطع المكافئ وقاعه، وهي نموذج الحركة والتحسين الأول.",
    summaryEn:
      "Solve a quadratic equation by factoring, square roots, and the quadratic formula, and connect solutions to a parabola's roots and vertex — the first model of motion and optimization.",
    duration: "90 دقيقة",
    source: "https://www.khanacademy.org/math/algebra",
    prerequisitesAr: [
      "الدروس السابقة: الأسس والجذور والتحويلات والتحليل الأولي بالتوزيع.",
      "حل معادلات خطية والتحقق بالتعويض.",
    ],
    prerequisitesEn: [
      "Previous lessons: exponents, roots, transformations, and basic distribution.",
      "Solving linear equations and verifying by substitution.",
    ],
    objectivesAr: [
      "تمييز الصورة القياسية ax² + bx + c = 0 ومعاملاتها.",
      "الحل بالتحليل إلى عوامل (Factoring) وخاصية حاصل الضرب الصفري.",
      "الحل بالصيغة العامة (Quadratic Formula) والمميز (Discriminant) لعدد الحلول.",
      "إيجاد قاع القطع المكافئ ومحور تماثله وقيمته العظمى أو الصغرى.",
      "نمذجة مسألة مساحة أو قذيفة بمعادلة تربيعية وتفسير حلولها.",
    ],
    objectivesEn: [
      "Recognize standard form ax² + bx + c = 0 and its coefficients.",
      "Solve by factoring and the zero-product property.",
      "Solve by the quadratic formula and use the discriminant for the number of solutions.",
      "Find a parabola's vertex, axis of symmetry, and maximum or minimum value.",
      "Model an area or projectile problem with a quadratic and interpret its solutions.",
    ],
    explanationAr: [
      "المعادلة التربيعية (Quadratic Equation) أعلى أس فيها 2: ax² + bx + c = 0 حيث a ≠ 0. رسم y = ax² + bx + c قطع مكافئ (Parabola) ينفتح أعلى إن a موجبة وأسفل إن سالبة، وحلول المعادلة جذور الدالة حيث يقطع الرسم محور x: حلان أو واحد مكرر أو لا حل حقيقي.",
      "التحليل إلى عوامل (Factoring) عكس التوزيع: x² + 5x + 6 = (x + 2)(x + 3) لأن 2 و3 مجموعهما 5 وحاصل ضربهما 6. خاصية حاصل الضرب الصفري (Zero-Product Property): إذا حاصل ضرب عاملين صفر فأحدهما صفر، فالحلان x = −2 وx = −3. التحليل أسرع طريقة عندما تكون العوامل صحيحة واضحة.",
      "الصيغة العامة (Quadratic Formula) تحل أي تربيعية: x = (−b ± √(b² − 4ac))/(2a). ما تحت الجذر المميز (Discriminant) D = b² − 4ac يحدد الحلول: موجب حلان حقيقيان، وصفر حل مكرر، وسالب لا حل حقيقي والقطع لا يمس محور x. الصيغة مشتقة بإكمال المربع (Completing the Square) مرة واحدة للعموم.",
      "قاع القطع (Vertex) عند x = −b/(2a) وهو محور التماثل (Axis of Symmetry)، وقيمته بالتعويض. إن a موجبة فالقاع قيمة صغرى، وإن سالبة فقمة قيمة عظمى. مسائل التحسين الأولى: أكبر مساحة، وأعلى قذيفة، وأدنى كلفة، كلها قاع قطع مكافئ.",
    ],
    explanationEn: [
      "A quadratic equation has highest exponent 2: ax² + bx + c = 0 with a ≠ 0. The graph of y = ax² + bx + c is a parabola opening upward if a is positive, downward if negative; the equation's solutions are the function's roots where the graph crosses the x-axis: two, one repeated, or no real solution.",
      "Factoring reverses distribution: x² + 5x + 6 = (x + 2)(x + 3) because 2 and 3 sum to 5 and multiply to 6. The zero-product property: if a product is zero, one factor is zero, so solutions x = −2 and x = −3. Factoring is fastest when integer factors are visible.",
      "The quadratic formula solves any quadratic: x = (−b ± √(b² − 4ac))/(2a). Under the root, the discriminant D = b² − 4ac decides: positive, two real solutions; zero, one repeated; negative, no real solution and the parabola never touches the x-axis. The formula is derived by completing the square once, in general.",
      "The vertex sits at x = −b/(2a), the axis of symmetry, with its value by substitution. If a is positive the vertex is a minimum; if negative, a maximum. First optimization problems — largest area, highest projectile, lowest cost — are all parabola vertices.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحل x² + 5x + 6 = 0 بالتحليل ونتحقق بالتعويض.",
            "(1) السطر الأول يعرّف دالة التربيعية. (2) السطر الثاني يطبع قيمتها عند −2 و−3 فيعطي صفرًا وصفرًا: هما الحلان والجذران. (3) السطر الثالث يطبع قيمتها عند القاع −2.5 فيعطي −0.25 وهي القيمة الصغرى. جرّب قيمًا أخرى ولاحظ أنها أكبر من −0.25 دائمًا.",
          ],
          en: [
            "Solve x² + 5x + 6 = 0 by factoring and verify by substitution.",
            "(1) Line one defines the quadratic function. (2) Line two prints its values at −2 and −3, giving zero and zero: the solutions and roots. (3) Line three prints its value at the vertex −2.5, giving −0.25, the minimum. Try other values; they are always above −0.25.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def f(x):\n    return x * x + 5 * x + 6\nprint(f(-2), f(-3))   # جذران: القيمة صفر\nprint(f(-2.5))        # القاع: قيمة صغرى",
          explanation: {
            ar: "جذرا تربيعية وقاعها بالتعويض.",
            en: "A quadratic's roots and vertex by substitution.",
          },
          expectedOutput: "0 0\n-0.25",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابحث عن عاملين مجموعهما b وحاصل ضربهما c",
            en: "Tip: seek two numbers summing to b and multiplying to c",
          },
          body: {
            ar: "لـx² + bx + c جرّب قواسم c أزواجًا؛ إن لم تجد فالصيغة العامة تنتظرك.",
            en: "For x² + bx + c try divisor pairs of c; if none work, the quadratic formula awaits.",
          },
        },
      },
      {
        title: {
          ar: "الصيغة العامة والمميز",
          en: "The quadratic formula and discriminant",
        },
        paragraphs: {
          ar: [
            "مثال محلول: 2x² − 4x − 6 = 0. المعاملات a=2 وb=−4 وc=−6. المميز 16 + 48 = 64 وجذره 8. الحلان (4 ± 8)/4 أي 3 و−1. تحقق: 18 − 12 − 6 = 0 و2 + 4 − 6 = 0. ومثال بلا حل حقيقي: x² + x + 1 مميزه 1 − 4 = −3 سالب، وقطعه فوق المحور كله.",
            "رتّب المعادلة قياسيًا أولًا وحدّد a وb وc بإشاراتها قبل أي تعويض في الصيغة؛ أكثر أخطاء الصيغة إشارة b أو مقام 2a على حد واحد.",
          ],
          en: [
            "Worked example: 2x² − 4x − 6 = 0. Coefficients a=2, b=−4, c=−6. Discriminant 16 + 48 = 64, root 8. Solutions (4 ± 8)/4, i.e. 3 and −1. Check: 18 − 12 − 6 = 0 and 2 + 4 − 6 = 0. No-real-solution example: x² + x + 1 has discriminant 1 − 4 = −3, negative; its parabola lies entirely above the axis.",
            "Arrange standard form first and identify a, b, c with signs before substituting into the formula; most formula errors are b's sign or applying 2a to one term only.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\na, b, c = 2, -4, -6\nd = b * b - 4 * a * c\nprint(d)\nprint((-b + math.sqrt(d)) / (2 * a), (-b - math.sqrt(d)) / (2 * a))",
          explanation: {
            ar: "الصيغة العامة بمميز وحلين.",
            en: "The quadratic formula with discriminant and two solutions.",
          },
          expectedOutput: "64\n3.0 -1.0",
        },
        table: {
          title: {
            ar: "قرار: أي طريقة حل؟",
            en: "Decision: which solving method?",
          },
          headers: {
            ar: ["الملاحظة", "الطريقة", "مثال"],
            en: ["Observation", "Method", "Example"],
          },
          rows: [
            {
              cellsAr: ["عوامل صحيحة واضحة", "تحليل", "x²+5x+6"],
              cellsEn: ["Visible integer factors", "Factoring", "x²+5x+6"],
            },
            {
              cellsAr: ["صورة x² = k", "جذر تربيعي ±", "x² = 49 → x = ±7"],
              cellsEn: ["Form x² = k", "Square root ±", "x² = 49 → x = ±7"],
            },
            {
              cellsAr: ["لا عوامل واضحة", "الصيغة العامة", "2x²−4x−6"],
              cellsEn: ["No visible factors", "Quadratic formula", "2x²−4x−6"],
            },
            {
              cellsAr: [
                "سؤال عن أكبر/أصغر قيمة",
                "القاع −b/(2a)",
                "أعلى قذيفة",
              ],
              cellsEn: [
                "Largest/smallest value question",
                "Vertex −b/(2a)",
                "Highest projectile",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الصيغة على كل البسط",
            en: "Warning: the formula's denominator covers the whole numerator",
          },
          body: {
            ar: "(−b ± √D)/(2a) القسمة على مجموع البسط؛ كتابتها بلا أقواس تغير النتيجة.",
            en: "(−b ± √D)/(2a) divides the whole numerator; writing it without parentheses changes the result.",
          },
        },
      },
      {
        title: {
          ar: "قذيفة ومساحة: تحسين أول",
          en: "Projectile and area: first optimization",
        },
        paragraphs: {
          ar: [
            "ارتفاع قذيفة h(t) = −5t² + 20t + 1 متر بعد t ثانية. القمة عند t = −20/(2×−5) = 2 ثانية والارتفاع الأقصى 21 مترًا. وتصل الأرض عندما h = 0 بالصيغة العامة t ≈ 4.05 ثوانٍ (الحل السالب يُرفض سياقيًا). رفض حل رياضي لأسباب سياقية قرار نمذجة واعٍ.",
            "في تعلم الآلة دالة خسارة تربيعية قاعها أفضل معاملات؛ النزول التدرجي لاحقًا بحث عددي عن قاع كهذا في أبعاد كثيرة.",
          ],
          en: [
            "A projectile's height h(t) = −5t² + 20t + 1 meters after t seconds. Peak at t = −20/(2×−5) = 2 seconds, maximum height 21 meters. It lands when h = 0, by the formula t ≈ 4.05 seconds (the negative solution is rejected contextually). Rejecting a mathematical solution for context reasons is a conscious modeling decision.",
            "In machine learning a quadratic loss function's bottom holds the best parameters; gradient descent later searches numerically for such a bottom in many dimensions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def h(t):\n    return -5 * t * t + 20 * t + 1\nprint(h(2))  # الارتفاع الأقصى عند القمة\nimport math\nprint(round((20 + math.sqrt(420)) / 10, 2))  # زمن الوصول للأرض",
          explanation: {
            ar: "قمة قذيفة وزمن سقوطها.",
            en: "A projectile's peak and landing time.",
          },
          expectedOutput: "21\n4.05",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة الوحدة الثانية",
            en: "Note: second unit gate",
          },
          body: {
            ar: "اجتز بوابة الوحدة 60%؛ الدوال والرسوم والتربيعية أساس الأسس واللوغاريتمات والمتتاليات.",
            en: "Pass the unit gate at 60%; functions, graphs, and quadratics underpin exponents, logarithms, and sequences.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان ± في الجذر",
          en: "Mistake: forgetting ± with roots",
        },
        body: {
          ar: "x² = 49 حلاها 7 و−7؛ الجذر التربيعي لحل معادلة يعطي إشارتين.",
          en: "x² = 49 has solutions 7 and −7; solving by roots gives both signs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحليل قبل جعل الطرف صفرًا",
          en: "Mistake: factoring before making one side zero",
        },
        body: {
          ar: "خاصية الضرب الصفري تحتاج صفرًا؛ انقل كل الحدود لطرف واحد أولًا.",
          en: "The zero-product property needs zero; move all terms to one side first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مميز سالب يعني خطأ حسابيًا",
          en: "Mistake: negative discriminant means arithmetic error",
        },
        body: {
          ar: "قد يعني ببساطة لا حل حقيقي والقطع لا يمس المحور؛ تحقق ثم اقبل.",
          en: "It may simply mean no real solution and the parabola misses the axis; verify, then accept.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحليل وصيغة",
          en: "Exercise: factoring and formula",
        },
        prompt: {
          ar: "حل x² − 7x + 12 = 0 بالتحليل، وx² + 2x − 8 = 0 بالصيغة العامة، وتحقق.",
          en: "Solve x² − 7x + 12 = 0 by factoring and x² + 2x − 8 = 0 by the formula, and verify.",
        },
        requirements: {
          ar: ["عاملان مجموعهما −7 وحاصل ضربهما 12.", "مميز وحلان بالصيغة."],
          en: [
            "Two numbers summing to −7, multiplying to 12.",
            "Discriminant and two solutions by formula.",
          ],
        },
        hint: {
          ar: "−3 و−4 للأولى.",
          en: "−3 and −4 for the first.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(3 * 3 - 7 * 3 + 12, 4 * 4 - 7 * 4 + 12)\nd = 4 + 32\nprint((-2 + math.sqrt(d)) / 2, (-2 - math.sqrt(d)) / 2)",
          explanation: {
            ar: "الأولى حلاها 3 و4، والثانية 2 و−4.",
            en: "First solutions 3 and 4; second 2 and −4.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قاع وتحسين",
          en: "Exercise: vertex and optimization",
        },
        prompt: {
          ar: "ربح R(x) = −2x² + 40x − 50. ما كمية الإنتاج المثلى وأقصى ربح؟",
          en: "Profit R(x) = −2x² + 40x − 50. What production quantity is optimal and what is maximum profit?",
        },
        requirements: {
          ar: ["قمة عند −b/(2a).", "تعويض للحصول على القيمة العظمى."],
          en: ["Vertex at −b/(2a).", "Substitute for the maximum value."],
        },
        hint: {
          ar: "x = −40/(−4) = 10.",
          en: "x = −40/(−4) = 10.",
        },
        solution: {
          language: "python",
          code: "def r(x):\n    return -2 * x * x + 40 * x - 50\nprint(r(10))",
          explanation: {
            ar: "الإنتاج الأمثل 10 وحدات وأقصى ربح 150.",
            en: "Optimal production 10 units, maximum profit 150.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التربيعية ax² + bx + c = 0 رسمها قطع مكافئ وحلولها جذوره.",
      "التحليل مع خاصية الضرب الصفري أسرع الحلول عند وضوح العوامل.",
      "الصيغة العامة تحل الكل، والمميز يعدّ الحلول الحقيقية.",
      "القاع عند x = −b/(2a) وهو محور التماثل وقيمة قصوى.",
      "ارفض حلولًا رياضية لا يقبلها السياق بوعي وصرّح بذلك.",
    ],
    takeawaysEn: [
      "A quadratic ax² + bx + c = 0 graphs as a parabola; solutions are its roots.",
      "Factoring with the zero-product property is fastest when factors are visible.",
      "The quadratic formula solves all; the discriminant counts real solutions.",
      "The vertex at x = −b/(2a) is the symmetry axis and extreme value.",
      "Consciously reject mathematical solutions the context forbids, and say so.",
    ],
    glossary: [
      {
        term: "Quadratic equation",
        termAr: "معادلة تربيعية",
        definition: {
          ar: "معادلة أعلى أس فيها 2 بصورة ax² + bx + c = 0.",
          en: "An equation with highest exponent 2: ax² + bx + c = 0.",
        },
      },
      {
        term: "Parabola",
        termAr: "قطع مكافئ",
        definition: {
          ar: "رسم دالة تربيعية على شكل U أو Λ.",
          en: "Graph of a quadratic function, U or Λ shaped.",
        },
      },
      {
        term: "Factoring",
        termAr: "تحليل إلى عوامل",
        definition: {
          ar: "كتابة تعبير حاصل ضرب عوامل أبسط.",
          en: "Writing an expression as a product of simpler factors.",
        },
      },
      {
        term: "Discriminant",
        termAr: "مميز",
        definition: {
          ar: "b² − 4ac يحدد عدد الحلول الحقيقية.",
          en: "b² − 4ac, determining the number of real solutions.",
        },
      },
      {
        term: "Vertex",
        termAr: "قاع أو قمة القطع",
        definition: {
          ar: "نقطة القطع القصوى عند x = −b/(2a).",
          en: "The parabola's extreme point at x = −b/(2a).",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def f(x):\n    return x * x - 7 * x + 12\nprint([(x, f(x)) for x in range(8)])",
    quiz: [
      {
        questionAr: "حل x² − 9x + 20 = 0",
        questionEn: "Solve x² − 9x + 20 = 0",
        optionsAr: [
          "x = 4 أو x = 5",
          "x = −4 أو x = −5",
          "x = 2 أو x = 10",
          "لا حل حقيقي",
        ],
        optionsEn: [
          "x = 4 or x = 5",
          "x = −4 or x = −5",
          "x = 2 or x = 10",
          "No real solution",
        ],
        answer: 0,
        explanationAr: "عاملان مجموعهما −9 وحاصل ضربهما 20: −4 و−5.",
        explanationEn: "Factors summing to −9, multiplying to 20: −4 and −5.",
      },
      {
        questionAr: "مميز x² + 4x + 5؟ وعدد الحلول الحقيقية؟",
        questionEn: "Discriminant of x² + 4x + 5 and number of real solutions?",
        optionsAr: ["4، حلان", "−4، لا حل حقيقي", "0، حل مكرر", "36، حلان"],
        optionsEn: [
          "4, two solutions",
          "−4, no real solution",
          "0, repeated solution",
          "36, two solutions",
        ],
        answer: 1,
        explanationAr: "16 − 20 = −4 سالب.",
        explanationEn: "16 − 20 = −4, negative.",
      },
      {
        questionAr: "قاع y = x² − 6x + 5 وقيمته؟",
        questionEn: "Vertex of y = x² − 6x + 5 and its value?",
        optionsAr: [
          "(−3, −4)",
          "(3, 4) قيمة عظمى",
          "(3, −4) قيمة صغرى",
          "(6, 5)",
        ],
        optionsEn: [
          "(−3, −4)",
          "(3, 4), maximum",
          "(3, −4), minimum",
          "(6, 5)",
        ],
        answer: 2,
        explanationAr: "x = 6/2 = 3 والقيمة 9 − 18 + 5 = −4.",
        explanationEn: "x = 6/2 = 3; value 9 − 18 + 5 = −4.",
      },
      {
        questionAr: "مساحة مستطيل طوله x وعرضه 10 − x. أكبر مساحة عند؟",
        questionEn: "Rectangle length x, width 10 − x. Largest area at?",
        optionsAr: [
          "x = 10 ومساحة 0",
          "x = 2 ومساحة 16",
          "لا حد أقصى",
          "x = 5 ومساحة 25",
        ],
        optionsEn: [
          "x = 10, area 0",
          "x = 2, area 16",
          "No maximum",
          "x = 5, area 25",
        ],
        answer: 3,
        explanationAr: "المساحة −x² + 10x قمتها عند x = 5.",
        explanationEn: "Area −x² + 10x peaks at x = 5.",
      },
    ],
  },
  {
    slug: "polynomials-factoring-rational-expressions",
    titleAr:
      "كثيرات الحدود والتحليل والتعبيرات النسبية (Polynomials, Factoring and Rational Expressions): جبر يتسع",
    titleEn: "Polynomials, factoring, and rational expressions: algebra widens",
    summaryAr:
      "تتعامل مع كثير الحدود (Polynomial) درجته وعملياته، وتحلّل بفرق المربعين والمربع الكامل وإخراج العامل المشترك، وتبسّط تعبيرًا نسبيًا (Rational Expression) بقيود مجاله، تجهيزًا للدوال الأوسع.",
    summaryEn:
      "Work with polynomials, their degree and operations, factor by difference of squares, perfect square, and common factor, and simplify rational expressions with domain restrictions — preparing for wider functions.",
    duration: "85 دقيقة",
    source: "https://openstax.org/details/books/elementary-algebra-2e",
    prerequisitesAr: [
      "الدروس السابقة: التعبيرات والأسس والتربيعية والتحليل الأولي.",
      "التوزيع وجمع الحدود المتشابهة.",
    ],
    prerequisitesEn: [
      "Previous lessons: expressions, exponents, quadratics, and basic factoring.",
      "Distribution and combining like terms.",
    ],
    objectivesAr: [
      "تحديد درجة كثير الحدود (Degree) ومعامله الرئيسي وعدد حدوده.",
      "جمع وطرح وضرب كثيرات حدود وتبسيط الناتج.",
      "التحليل بإخراج عامل مشترك وفرق مربعين ومربع كامل.",
      "تبسيط تعبير نسبي (Rational Expression) مع ذكر قيم الاستبعاد.",
      "حل معادلة كسرية بسيطة بضرب المقامات والتحقق من المجال.",
    ],
    objectivesEn: [
      "Identify a polynomial's degree, leading coefficient, and number of terms.",
      "Add, subtract, and multiply polynomials and simplify.",
      "Factor by common factor, difference of squares, and perfect square.",
      "Simplify a rational expression stating excluded values.",
      "Solve a simple rational equation by clearing denominators and checking domain.",
    ],
    explanationAr: [
      "كثير الحدود (Polynomial) مجموع حدود كل منها معامل في قوة صحيحة غير سالبة للمتغير: 3x⁴ − 2x + 7 درجته (Degree) 4 وهي أعلى أس، ومعامله الرئيسي (Leading Coefficient) 3. حد واحد أحادي، وحدان ثنائي، وثلاثة ثلاثي. الأس السالب أو الكسري يخرج التعبير من كثيرات الحدود.",
      "الجمع والطرح بجمع المتشابه، والضرب بالتوزيع الكامل: (x + 2)(x² − 3x + 1) نضرب كل حد في الأول بكل حد في الثاني ثم نجمع المتشابه. مربع ثنائي نمط محفوظ بفهم: (a + b)² = a² + 2ab + b² لا a² + b²، و(a − b)(a + b) = a² − b² فرق مربعين.",
      "التحليل (Factoring) عكس الضرب وأدواته بالترتيب: عامل مشترك أكبر أولًا دائمًا، ثم فرق مربعين a² − b² = (a − b)(a + b)، ثم مربع كامل، ثم ثلاثي بعاملين. 2x² − 8 = 2(x² − 4) = 2(x − 2)(x + 2): خطوتان لا واحدة. التحليل الكامل لا يترك عاملًا قابلًا لمزيد.",
      "التعبير النسبي (Rational Expression) كسر بسطه ومقامه كثيرا حدود، وتبسيطه تحليل ثم اختصار عوامل مشتركة مع ذكر قيم الاستبعاد (Excluded Values) التي تصفّر المقام الأصلي. (x² − 9)/(x − 3) = x + 3 بشرط x ≠ 3؛ الاختصار لا يلغي القيد لأن الأصلي غير معرّف هناك.",
    ],
    explanationEn: [
      "A polynomial is a sum of terms each a coefficient times a non-negative integer power of the variable: 3x⁴ − 2x + 7 has degree 4, the highest exponent, and leading coefficient 3. One term is a monomial, two a binomial, three a trinomial. Negative or fractional exponents take an expression out of polynomials.",
      "Addition and subtraction combine like terms; multiplication distributes fully: in (x + 2)(x² − 3x + 1) multiply each term of the first by each of the second, then combine like terms. Binomial square is a pattern understood, not memorized: (a + b)² = a² + 2ab + b², not a² + b²; and (a − b)(a + b) = a² − b², difference of squares.",
      "Factoring reverses multiplication, tools in order: greatest common factor first always, then difference of squares a² − b² = (a − b)(a + b), then perfect square, then trinomial by two factors. 2x² − 8 = 2(x² − 4) = 2(x − 2)(x + 2): two steps, not one. Complete factoring leaves no factor further factorable.",
      "A rational expression is a fraction whose numerator and denominator are polynomials; simplifying factors then cancels common factors, stating excluded values that zero the original denominator. (x² − 9)/(x − 3) = x + 3 provided x ≠ 3; cancellation does not remove the restriction because the original is undefined there.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نضرب ثنائيين ونرى نمط مربع المجموع عدديًا.",
            "(1) السطر الأول يعرّف دالة تحسب (x+3)² مباشرة. (2) السطر الثاني يعرّف صورتها المفكوكة x² + 6x + 9. (3) السطر الثالث يطبع القيمتين عند x=4 فيعطي 49 و49: متساويتان كما يجب. جرّب الصورة الخاطئة x² + 9 وستعطي 25، فالحد الأوسط 6x ليس زخرفة.",
          ],
          en: [
            "Multiply two binomials and see the square-of-sum pattern numerically.",
            "(1) Line one defines a function computing (x+3)² directly. (2) Line two defines its expanded form x² + 6x + 9. (3) Line three prints both at x=4 giving 49 and 49: equal as required. Try the wrong form x² + 9 giving 25; the middle term 6x is not decoration.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def direct(x):\n    return (x + 3) ** 2\ndef expanded(x):\n    return x * x + 6 * x + 9\nprint(direct(4), expanded(4))",
          explanation: {
            ar: "مربع مجموع بصورتين متساويتين.",
            en: "Square of a sum in two equal forms.",
          },
          expectedOutput: "49 49",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عامل مشترك أولًا دائمًا",
            en: "Tip: common factor first, always",
          },
          body: {
            ar: "قبل أي تحليل ابحث عن عامل مشترك؛ يصغّر الأعداد ويكشف النمط التالي.",
            en: "Before any factoring, look for a common factor; it shrinks numbers and reveals the next pattern.",
          },
        },
      },
      {
        title: {
          ar: "تحليل وتبسيط خطوة خطوة",
          en: "Factoring and simplifying step by step",
        },
        paragraphs: {
          ar: [
            "مثال محلول: حلّل 3x² − 12x. العامل المشترك 3x فيبقى 3x(x − 4). وحلّل x² − 16 فرق مربعين: (x − 4)(x + 4). وبسّط (x² − 4)/(x + 2): البسط (x − 2)(x + 2) فيختصر (x + 2) ويبقى x − 2 بشرط x ≠ −2. تحقق عدديًا عند x = 5: الأصلي 21/7 = 3 والمبسّط 3.",
            "الاختصار لعوامل مضروبة لا لحدود مجموعة: (x + 2)/(x + 3) لا تختصر x لأنها حد لا عامل. حلّل أولًا ثم اختصر عوامل كاملة فقط.",
          ],
          en: [
            "Worked example: factor 3x² − 12x. Common factor 3x gives 3x(x − 4). Factor x² − 16 as difference of squares: (x − 4)(x + 4). Simplify (x² − 4)/(x + 2): numerator (x − 2)(x + 2), cancel (x + 2), leaving x − 2 provided x ≠ −2. Numeric check at x = 5: original 21/7 = 3, simplified 3.",
            "Cancellation is for multiplied factors, not added terms: (x + 2)/(x + 3) cannot cancel x because it is a term, not a factor. Factor first, then cancel whole factors only.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = 5\nprint((x * x - 4) / (x + 2), x - 2)  # تحقق التبسيط\nprint(3 * x * (x - 4), 3 * x * x - 12 * x)  # تحقق التحليل",
          explanation: {
            ar: "التحقق من تبسيط نسبي وتحليل عامل مشترك.",
            en: "Verifying a rational simplification and common-factor factoring.",
          },
          expectedOutput: "3.0 3\n15 15",
        },
        table: {
          title: {
            ar: "قرار: أي أداة تحليل؟",
            en: "Decision: which factoring tool?",
          },
          headers: {
            ar: ["الصورة", "الأداة", "مثال"],
            en: ["Form", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "عامل مشترك في كل حد",
                "إخراج عامل",
                "3x²−12x = 3x(x−4)",
              ],
              cellsEn: [
                "Common factor in every term",
                "Factor it out",
                "3x²−12x = 3x(x−4)",
              ],
            },
            {
              cellsAr: ["a² − b²", "فرق مربعين", "x²−16 = (x−4)(x+4)"],
              cellsEn: [
                "a² − b²",
                "Difference of squares",
                "x²−16 = (x−4)(x+4)",
              ],
            },
            {
              cellsAr: ["a² + 2ab + b²", "مربع كامل", "x²+6x+9 = (x+3)²"],
              cellsEn: ["a² + 2ab + b²", "Perfect square", "x²+6x+9 = (x+3)²"],
            },
            {
              cellsAr: [
                "ثلاثي عام",
                "عاملان مجموعهما وحاصل ضربهما",
                "x²+5x+6 = (x+2)(x+3)",
              ],
              cellsEn: [
                "General trinomial",
                "Two factors by sum and product",
                "x²+5x+6 = (x+2)(x+3)",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تختصر حدودًا مجموعة",
            en: "Warning: do not cancel added terms",
          },
          body: {
            ar: "(x + 2)/2 ليست x + 1؛ القسمة على 2 تشمل الحدين: x/2 + 1.",
            en: "(x + 2)/2 is not x + 1; division by 2 covers both terms: x/2 + 1.",
          },
        },
      },
      {
        title: {
          ar: "معادلة كسرية ومجالها",
          en: "A rational equation and its domain",
        },
        paragraphs: {
          ar: [
            "حل 6/(x − 1) = 3. المجال x ≠ 1. اضرب الطرفين في (x − 1): 6 = 3x − 3 فـx = 3، وهو مسموح مجالًا. لو خرج حل يساوي قيمة مستبعدة لرفضناه وقلنا لا حل، لأن الأصلية غير معرّفة عنده. فحص المجال جزء من الحل لا خطوة اختيارية.",
            "في النماذج كسور بمقامات متغيرة تعني معدلات ونسبًا؛ قيم الاستبعاد نقاط انفجار النموذج التي يجب معرفتها قبل استخدامه.",
          ],
          en: [
            "Solve 6/(x − 1) = 3. Domain x ≠ 1. Multiply both sides by (x − 1): 6 = 3x − 3, so x = 3, allowed by the domain. Had a solution equaled an excluded value we would reject it and say no solution, since the original is undefined there. Domain checking is part of solving, not optional.",
            "In models, fractions with variable denominators mean rates and ratios; excluded values are the model's blow-up points to know before using it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = 3\nprint(6 / (x - 1))  # تحقق: يساوي 3\nprint(x != 1)       # داخل المجال",
          explanation: {
            ar: "حل معادلة كسرية والتحقق والمجال.",
            en: "Solving a rational equation with check and domain.",
          },
          expectedOutput: "3.0\nTrue",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نهاية الوحدة الثانية",
            en: "Note: end of unit two",
          },
          body: {
            ar: "بوابة الوحدة 60% قبل الوحدة الثالثة: أسس ولوغاريتمات ومتتاليات ومنطق ومجموعات ومثلثات.",
            en: "Unit gate 60% before unit three: exponents, logarithms, sequences, logic, sets, and trigonometry.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: (a + b)² تساوي a² + b²",
          en: "Mistake: (a + b)² equals a² + b²",
        },
        body: {
          ar: "الحد الأوسط 2ab موجود دائمًا؛ اختبر عدديًا عند a=b=1.",
          en: "The middle term 2ab is always there; test numerically at a=b=1.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختصار حد لا عامل",
          en: "Mistake: cancelling a term, not a factor",
        },
        body: {
          ar: "حلّل أولًا واختصر عوامل كاملة مضروبة فقط.",
          en: "Factor first and cancel only whole multiplied factors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان قيم الاستبعاد بعد الاختصار",
          en: "Mistake: forgetting excluded values after cancelling",
        },
        body: {
          ar: "القيد من المقام الأصلي يبقى مكتوبًا مع النتيجة.",
          en: "The original denominator's restriction stays written with the result.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ضرب وتحليل",
          en: "Exercise: multiply and factor",
        },
        prompt: {
          ar: "اضرب (x − 2)(x + 5) ثم حلّل الناتج عائدًا، وتحقق عدديًا عند x = 3.",
          en: "Multiply (x − 2)(x + 5), factor the result back, and verify numerically at x = 3.",
        },
        requirements: {
          ar: [
            "توزيع كامل ثم جمع متشابه.",
            "عاملان مجموعهما 3 وحاصل ضربهما −10.",
          ],
          en: [
            "Full distribution, then combine like terms.",
            "Two numbers summing to 3, multiplying to −10.",
          ],
        },
        hint: {
          ar: "الناتج x² + 3x − 10.",
          en: "Result x² + 3x − 10.",
        },
        solution: {
          language: "python",
          code: "x = 3\nprint((x - 2) * (x + 5), x * x + 3 * x - 10)",
          explanation: {
            ar: "القيمتان 8 و8، والتحليل يعيد (x − 2)(x + 5).",
            en: "Both values 8; factoring returns (x − 2)(x + 5).",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تبسيط نسبي بقيود",
          en: "Exercise: rational simplification with restrictions",
        },
        prompt: {
          ar: "بسّط (x² − 25)/(x − 5) مع ذكر القيد، وحل المعادلة الناتجة = 12.",
          en: "Simplify (x² − 25)/(x − 5) stating the restriction, then solve the result = 12.",
        },
        requirements: {
          ar: ["فرق مربعين في البسط.", "قيد x ≠ 5 وفحص الحل."],
          en: [
            "Difference of squares in the numerator.",
            "Restriction x ≠ 5 and solution check.",
          ],
        },
        hint: {
          ar: "المبسّط x + 5.",
          en: "Simplified: x + 5.",
        },
        solution: {
          language: "python",
          code: "x = 7\nprint((x * x - 25) / (x - 5), x + 5)",
          explanation: {
            ar: "المبسّط x + 5 بشرط x ≠ 5، والحل x = 7 مسموح.",
            en: "Simplified x + 5 with x ≠ 5; solution x = 7 is allowed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "درجة كثير الحدود أعلى أس فيه ومعامله الرئيسي معامل ذلك الحد.",
      "(a + b)² = a² + 2ab + b² وفرق المربعين (a−b)(a+b) = a² − b².",
      "التحليل: عامل مشترك أولًا ثم أنماط ثم ثلاثي.",
      "الاختصار لعوامل مضروبة كاملة لا لحدود مجموعة.",
      "قيم الاستبعاد من المقام الأصلي تبقى مع النتيجة.",
    ],
    takeawaysEn: [
      "A polynomial's degree is its highest exponent; the leading coefficient belongs to that term.",
      "(a + b)² = a² + 2ab + b² and difference of squares (a−b)(a+b) = a² − b².",
      "Factoring: common factor first, then patterns, then trinomial.",
      "Cancel whole multiplied factors, never added terms.",
      "Excluded values from the original denominator stay with the result.",
    ],
    glossary: [
      {
        term: "Polynomial",
        termAr: "كثير حدود",
        definition: {
          ar: "مجموع حدود بقوى صحيحة غير سالبة للمتغير.",
          en: "A sum of terms with non-negative integer powers of the variable.",
        },
      },
      {
        term: "Degree",
        termAr: "درجة",
        definition: {
          ar: "أعلى أس في كثير الحدود.",
          en: "The highest exponent in a polynomial.",
        },
      },
      {
        term: "Difference of squares",
        termAr: "فرق مربعين",
        definition: {
          ar: "a² − b² = (a − b)(a + b).",
          en: "a² − b² = (a − b)(a + b).",
        },
      },
      {
        term: "Rational expression",
        termAr: "تعبير نسبي",
        definition: {
          ar: "كسر بسطه ومقامه كثيرا حدود.",
          en: "A fraction whose numerator and denominator are polynomials.",
        },
      },
      {
        term: "Excluded value",
        termAr: "قيمة مستبعدة",
        definition: {
          ar: "قيمة تصفّر المقام فتخرج من المجال.",
          en: "A value zeroing the denominator, excluded from the domain.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def p(x):\n    return 3 * x ** 4 - 2 * x + 7\nprint(p(1), p(0))",
    quiz: [
      {
        questionAr: "درجة 5x³ − 2x⁵ + 1 ومعاملها الرئيسي؟",
        questionEn: "Degree and leading coefficient of 5x³ − 2x⁵ + 1?",
        optionsAr: [
          "الدرجة 3 والمعامل 5",
          "الدرجة 5 والمعامل −2",
          "الدرجة 5 والمعامل 5",
          "الدرجة 8 والمعامل −2",
        ],
        optionsEn: [
          "Degree 3, coefficient 5",
          "Degree 5, coefficient −2",
          "Degree 5, coefficient 5",
          "Degree 8, coefficient −2",
        ],
        answer: 1,
        explanationAr: "أعلى أس 5 ومعامله −2 مهما كان موضعه.",
        explanationEn:
          "Highest exponent 5 with coefficient −2 wherever it sits.",
      },
      {
        questionAr: "حلّل 4x² − 36 تحليلًا كاملًا",
        questionEn: "Factor 4x² − 36 completely",
        optionsAr: [
          "(2x − 6)(2x + 6) فقط",
          "4(x² − 9) فقط",
          "4(x − 3)(x + 3)",
          "(4x − 6)(x + 6)",
        ],
        optionsEn: [
          "Only (2x − 6)(2x + 6)",
          "Only 4(x² − 9)",
          "4(x − 3)(x + 3)",
          "(4x − 6)(x + 6)",
        ],
        answer: 2,
        explanationAr: "عامل مشترك 4 ثم فرق مربعين.",
        explanationEn: "Common factor 4, then difference of squares.",
      },
      {
        questionAr: "بسّط (x² + 3x)/(x) مع القيد",
        questionEn: "Simplify (x² + 3x)/x with restriction",
        optionsAr: [
          "x + 3 بلا قيد",
          "x² + 3",
          "3 بشرط x ≠ 0",
          "x + 3 بشرط x ≠ 0",
        ],
        optionsEn: [
          "x + 3 with no restriction",
          "x² + 3",
          "3 with x ≠ 0",
          "x + 3 with x ≠ 0",
        ],
        answer: 3,
        explanationAr: "البسط x(x + 3) فيختصر x ويبقى قيد المقام الأصلي.",
        explanationEn:
          "Numerator x(x + 3); cancel x, original restriction remains.",
      },
      {
        questionAr: "حل 10/(x + 2) = 2",
        questionEn: "Solve 10/(x + 2) = 2",
        optionsAr: ["x = 3", "x = −2", "x = 8", "لا حل"],
        optionsEn: ["x = 3", "x = −2", "x = 8", "No solution"],
        answer: 0,
        explanationAr: "10 = 2x + 4 فـx = 3 وهو داخل المجال.",
        explanationEn: "10 = 2x + 4, x = 3, inside the domain.",
      },
    ],
  },
];
