import type { CourseLesson } from "@/data/course-types";

export const aiUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "automated-reasoning-sat",
    titleAr:
      "الاستدلال الآلي (Automated Reasoning) وSAT: إثبات نظريات وحل قيود بمحلات (Solvers) حديثة",
    titleEn:
      "Automated reasoning and SAT: theorem proving and constraint solving with modern solvers",
    summaryAr:
      "هل توجد تعيينات تصدّق كل القيود؟ SAT قلب جدولة وتحقق عتاد وبرمجيات. DPLL بحث ذكي بنشر وحدة، ومحلات حديثة تحل ملايين متغيرات، وSMT يضيف حسابًا ونظريات فوق SAT.",
    summaryEn:
      "Is there an assignment satisfying all constraints? SAT is the heart of scheduling, hardware and software verification. DPLL is smart search with unit propagation; modern solvers handle millions of variables; SMT adds arithmetic and theories atop SAT.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "درسا منطق قضايا وحلّ بالتناقض.",
      "Python: مجموعات وتكرار.",
    ],
    prerequisitesEn: [
      "Propositional logic and resolution lessons.",
      "Python: sets and recursion.",
    ],
    objectivesAr: [
      "صياغة مسألة قيود SAT بعبارات CNF.",
      "تنفيذ DPLL بنشر وحدة واختيار متغير وتراجع.",
      "شرح لماذا SAT صعب نظريًا وسريع عمليًا بمحلات حديثة.",
      "وصف SMT وإضافة حساب ونظريات فوق SAT.",
      "تطبيق SAT على جدولة أو تلوين رسم مصغر.",
    ],
    objectivesEn: [
      "Formulate a constraint problem as SAT CNF clauses.",
      "Implement DPLL with unit propagation, variable choice, backtracking.",
      "Explain why SAT is theoretically hard yet practically fast with modern solvers.",
      "Describe SMT adding arithmetic and theories atop SAT.",
      "Apply SAT to miniature scheduling or graph coloring.",
    ],
    explanationAr: [
      "لماذا SAT؟ لأن أسئلة كثيرة تختزل إليه: جدولة بلا تعارض، تلوين خريطة، تحقق دارة، إثبات برنامج. SAT يسأل: هل يوجد تعيين صدق يصدّق كل عبارات CNF؟ مسألة NP-كاملة نظريًا، لكن محلات حديثة تحل ملايين متغيرات عمليًا بذكاء بحث وتعلم.",
      "DPLL بحث تراجعي ذكي: نشر وحدة (Unit Propagation) عبارة بحرف وحيد تفرض قيمته وتبسط غيرها، وحرف نقي يثبت، ثم تخمين متغير وتراجع عند تناقض. نشر الوحدة وحده يحل أغلب العمل في مسائل مقيدة جيدًا.",
      "محلات CDCL الحديثة تتعلم عبارات من تعارضات فلا تكرر فشلًا، وتعيد تشغيل وتختار متغيرات بنشاط. هذا التعلم من الفشل هو سر قفزتها من آلاف لملايين متغيرات في تحقق عتاد وبرمجيات.",
      "SMT يعمم SAT بنظريات: حساب أعداد، مصفوفات، بتات، فيجيب هل x>5 وx<3 معًا مستحيل، ويتحقق برامج بقيود حسابية. Z3 أشهر محلاته. الاستدلال الآلي هكذا بنية تحتية صامتة لصناعة برمجيات موثوقة.",
    ],
    explanationEn: [
      "Why SAT? Because many questions reduce to it: conflict-free scheduling, map coloring, circuit verification, program proof. SAT asks: is there a truth assignment satisfying all CNF clauses? NP-complete theoretically, yet modern solvers handle millions of variables practically with smart search and learning.",
      "DPLL is smart backtracking search: unit propagation—a single-literal clause forces its value and simplifies others—pure literals fixed, then guess a variable and backtrack on contradiction. Unit propagation alone does most work in well-constrained problems.",
      "Modern CDCL solvers learn clauses from conflicts so they never repeat failure, restart, and choose variables by activity. This learning from failure is the secret of their leap from thousands to millions of variables in hardware and software verification.",
      "SMT generalizes SAT with theories: arithmetic, arrays, bit-vectors, answering whether x>5 and x<3 together are impossible and verifying programs with arithmetic constraints. Z3 is its most famous solver. Automated reasoning is thus silent infrastructure for trustworthy software industry.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — DPLL مصغر يحل قيودًا",
          en: "Start here: easy example first—miniature DPLL solving constraints",
        },
        paragraphs: {
          ar: [
            "عبارات CNF صغيرة: A، و¬A∨B، و¬B∨C. نشر الوحدة وحده يفرض الكل صادقًا بلا تخمين. أضف ¬C ولاحظ عدم القابلية.",
            "متغيرات حروف موجبة وسالبة في عبارات انفصالية.",
          ],
          en: [
            "Small CNF clauses: A, ¬A∨B, ¬B∨C. Unit propagation alone forces all true with no guessing. Add ¬C and watch unsatisfiability.",
            "Variables as positive/negative literals in disjunctive clauses.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'clauses = [["A"], ["¬A", "B"], ["¬B", "C"]]\nassign = {}\nchanged = True\nwhile changed:\n    changed = False\n    for clause in clauses:\n        unknown = [l for l in clause if l.strip("¬") not in assign]\n        satisfied = any(assign.get(l.strip("¬")) == (not l.startswith("¬")) for l in clause)\n        if not satisfied and len(unknown) == 1:\n            lit = unknown[0]\n            assign[lit.strip("¬")] = not lit.startswith("¬")\n            changed = True\nprint("assignment:", assign)',
          explanation: {
            ar: "(1) عبارات CNF. (2) تعيين فارغ. (3) علم تغير. (4-11) مرارًا: عبارة غير مشبعة بحرف مجهول وحيد تفرض قيمته نشر وحدة. (12) طباعة تعيين الكل صادقًا.",
            en: "(1) CNF clauses. (2) Empty assignment. (3) Change flag. (4-11) Repeatedly: unsatisfied clause with one unknown literal forces its value—unit propagation. (12) Print all-true assignment.",
          },
          expectedOutput: "assignment: {'A': True, 'B': True, 'C': True}",
        },
      },
      {
        title: {
          ar: "تلوين رسم بـSAT: قيود تصبح عبارات",
          en: "Graph coloring with SAT: constraints become clauses",
        },
        paragraphs: {
          ar: [
            "مثلث بثلاثة ألوان: كل عقدة لون واحد على الأقل، وجاران لا يتشاركان لونًا. فحص شامل مصغر يجد تعيينًا مشبعًا.",
            "محل SAT حقيقي يفعل هذا لملايين قيود بلا فحص شامل.",
          ],
          en: [
            "Triangle with three colors: each node at least one color, neighbors share none. Miniature exhaustive check finds a satisfying assignment.",
            "A real SAT solver does this for millions of constraints without exhaustive check.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'nodes = ["A", "B", "C"]\ncolors = ["R", "G", "B"]\nedges = [("A","B"), ("B","C"), ("A","C")]\n# brute force miniature: assign each node a color\nimport itertools\nfor combo in itertools.product(colors, repeat=3):\n    assign = dict(zip(nodes, combo))\n    if all(assign[u] != assign[v] for u, v in edges):\n        print("coloring:", assign); break',
          explanation: {
            ar: "(1-3) عقد وألوان ووصلات مثلث. (4) تعليق فحص شامل مصغر. (5) أدوات تركيب. (6-9) كل تعيينات ألوان وفحص جيران مختلفين وطباعة أول صالح.",
            en: "(1-3) Nodes, colors, triangle edges. (4) Miniature brute-force comment. (5) Combinatorics tools. (6-9) All color assignments, check neighbors differ, print first valid.",
          },
          expectedOutput: "coloring: {'A': 'R', 'B': 'G', 'C': 'B'}",
        },
        table: {
          title: {
            ar: "جدول قرار: SAT أم SMT أم بحث خاص؟",
            en: "Decision table: SAT, SMT, or custom search?",
          },
          headers: {
            ar: ["القيود", "الأداة", "لماذا"],
            en: ["Constraints", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["منطقية بولية فقط", "SAT", "محلات ناضجة سريعة"],
              cellsEn: ["Boolean logic only", "SAT", "Mature fast solvers"],
            },
            {
              cellsAr: ["حساب ومصفوفات وبتات", "SMT كـZ3", "نظريات فوق SAT"],
              cellsEn: [
                "Arithmetic, arrays, bit-vectors",
                "SMT like Z3",
                "Theories atop SAT",
              ],
            },
            {
              cellsAr: [
                "تحسين هدف عددي",
                "برمجة قيود/تحسين",
                "SAT إشباع لا تحسين أصلي",
              ],
              cellsEn: [
                "Numeric objective optimization",
                "Constraint programming / optimization",
                "SAT is satisfaction, not native optimization",
              ],
            },
            {
              cellsAr: ["مسألة صغيرة تعليمية", "DPLL يدوي", "فهم آلية البحث"],
              cellsEn: [
                "Small educational problem",
                "Hand DPLL",
                "Understand search mechanism",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: NP-كاملة لا تعني مستحيلة عمليًا",
            en: "Note: NP-complete does not mean practically impossible",
          },
          body: {
            ar: "أسوأ حالة أسّية، لكن بنية مسائل واقعية وتعلم تعارضات يجعلان محلات حديثة تحل ملايين متغيرات. النظرية تحذر والهندسة تنجز.",
            en: "Worst case is exponential, but real problem structure and conflict learning let modern solvers handle millions of variables. Theory warns; engineering delivers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترميز قيود ناقص يثبت نموذجًا خاطئًا",
          en: "Mistake: incomplete constraint encoding proving a wrong model",
        },
        body: {
          ar: "محل يصدّق ما كتبت لا ما قصدت؛ راجع ترميزًا بنماذج مضادة.",
          en: "Solver satisfies what you wrote, not what you meant; review encoding with counterexamples.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SAT لتحسين بلا صياغة إشباع متكرر",
          en: "Mistake: SAT for optimization without repeated-satisfaction formulation",
        },
        body: {
          ar: "SAT يجيب يوجد أم لا؛ تحسين يحتاج حدودًا متكررة أو أداة أخرى.",
          en: "SAT answers exists-or-not; optimization needs iterated bounds or another tool.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص شامل لمتغيرات كثيرة",
          en: "Mistake: exhaustive check for many variables",
        },
        body: {
          ar: "2^n ينهار؛ DPLL ومحلات CDCL لازمة.",
          en: "2^n collapses; DPLL and CDCL solvers required.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدولة مناوبتين",
          en: "Exercise: two-shift scheduling",
        },
        prompt: {
          ar: "عاملان ومناوبة واحدة لكل يوم بلا تكرار: صغ SAT وافحص إشباعه.",
          en: "Two workers, one shift per day, no repeats: formulate SAT and check satisfiability.",
        },
        requirements: {
          ar: ["متغيرات عامل-يوم وعبارات منع."],
          en: ["Worker-day variables and forbidding clauses."],
        },
        hint: {
          ar: "كل يوم عامل واحد على الأقل ولا عامل يومين متتاليين إن أردت.",
          en: "Each day at least one worker; no worker two consecutive days if desired.",
        },
        solution: {
          language: "python",
          code: 'import itertools\nvars=["A1","B1","A2","B2"]\nclauses=[["A1","B1"],["A2","B2"],["¬A1","¬A2"],["¬B1","¬B2"]]\ndef sat(assign):\n    return all(any(assign[l.strip(\'¬\')]==(not l.startswith(\'¬\')) for l in c) for c in clauses)\nfor bits in itertools.product([False,True],repeat=4):\n    a=dict(zip(vars,bits))\n    if sat(a): print(a); break',
          explanation: {
            ar: "تعيين مشبع يجدول بلا تعارض.",
            en: "Satisfying assignment schedules without conflict.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نشر وحدة يدوي",
          en: "Exercise: manual unit propagation",
        },
        prompt: {
          ar: "عبارات ¬A وA∨B و¬B∨C: اشتق قيمًا بنشر وحدة واشرح كل فرض.",
          en: "Clauses ¬A, A∨B, ¬B∨C: derive values by unit propagation explaining each forcing.",
        },
        requirements: {
          ar: ["تسلسل فروض مبرر."],
          en: ["Justified forcing sequence."],
        },
        hint: {
          ar: "عبارة وحيدة تفرض أولًا.",
          en: "Unit clause forces first.",
        },
        solution: {
          language: "python",
          code: 'print("not A forces A=False")\nprint("A or B with A=False forces B=True")\nprint("not B or C with B=True forces C=True")',
          explanation: {
            ar: "سلسلة فروض بلا تخمين.",
            en: "Forcing chain with no guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SAT إشباع عبارات CNF وقلب قيود وتحقق.",
      "DPLL نشر وحدة وتخمين وتراجع ذكي.",
      "CDCL يتعلم من تعارض فيحل ملايين متغيرات.",
      "SMT يضيف حسابًا ونظريات فوق SAT.",
      "ترميز ناقص يثبت ما كتبت لا ما قصدت.",
    ],
    takeawaysEn: [
      "SAT is CNF satisfaction, heart of constraints and verification.",
      "DPLL: unit propagation, guessing, smart backtracking.",
      "CDCL learns from conflicts, solving millions of variables.",
      "SMT adds arithmetic and theories atop SAT.",
      "Incomplete encoding proves what you wrote, not what you meant.",
    ],
    glossary: [
      {
        term: "SAT",
        definition: {
          ar: "إشباع بوليان عبارات CNF.",
          en: "Boolean CNF satisfiability.",
        },
      },
      {
        term: "Unit propagation",
        definition: {
          ar: "نشر وحدة فرض حرف وحيد.",
          en: "Forcing a single literal.",
        },
      },
      {
        term: "CDCL",
        definition: {
          ar: "بحث بتعلم عبارات من تعارضات.",
          en: "Conflict-driven clause learning.",
        },
      },
      {
        term: "SMT",
        definition: {
          ar: "إشباع نظريات فوق SAT.",
          en: "Satisfiability modulo theories.",
        },
      },
      {
        term: "Backtracking",
        definition: {
          ar: "تراجع عند تناقض لتخمين آخر.",
          en: "Retreating on contradiction to another guess.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'clauses = [["A"], ["¬A", "B"], ["¬B", "C"]]\nassign = {}\nchanged = True\nwhile changed:\n    changed = False\n    for clause in clauses:\n        unknown = [l for l in clause if l.strip("¬") not in assign]\n        satisfied = any(assign.get(l.strip("¬")) == (not l.startswith("¬")) for l in clause)\n        if not satisfied and len(unknown) == 1:\n            lit = unknown[0]\n            assign[lit.strip("¬")] = not lit.startswith("¬")\n            changed = True\nprint("assignment:", assign)',
    quiz: [
      {
        questionAr: "جدولة بقيود منطقية فقط وآلاف متغيرات. الأداة؟",
        questionEn:
          "Scheduling with purely logical constraints, thousands of variables. Tool?",
        optionsAr: [
          "فحص شامل 2^n",
          "تسلق تلال فقط",
          "محل SAT حديث CDCL",
          "Minimax",
        ],
        optionsEn: [
          "Exhaustive 2^n check",
          "Hill climbing only",
          "Modern CDCL SAT solver",
          "Minimax",
        ],
        answer: 2,
        explanationAr: "قيود بولية مجال SAT الأصلي.",
        explanationEn: "Boolean constraints are SAT's native domain.",
      },
      {
        questionAr: "قيود x>5 وx+y<3 حسابية. الأداة؟",
        questionEn: "Constraints x>5 and x+y<3 arithmetic. Tool?",
        optionsAr: [
          "SAT بولي صرف بلا ترميز",
          "BFS",
          "شبكة دلالية",
          "SMT كـZ3 بنظرية حساب",
        ],
        optionsEn: [
          "Pure Boolean SAT without encoding",
          "BFS",
          "Semantic network",
          "SMT like Z3 with arithmetic theory",
        ],
        answer: 3,
        explanationAr: "حساب يحتاج نظرية فوق SAT.",
        explanationEn: "Arithmetic needs a theory atop SAT.",
      },
      {
        questionAr: "عبارة وحيدة ¬A في CNF. أثر نشر وحدة؟",
        questionEn: "Unit clause ¬A in CNF. Unit propagation effect?",
        optionsAr: [
          "تفرض A كاذبة وتبسط كل العبارات",
          "تخمين حر",
          "تجاهل العبارة",
          "تناقض حتمي",
        ],
        optionsEn: [
          "Forces A false and simplifies all clauses",
          "Free guess",
          "Ignore clause",
          "Certain contradiction",
        ],
        answer: 0,
        explanationAr: "وحيدة الحرف لا خيار فيها.",
        explanationEn: "Single literal leaves no choice.",
      },
      {
        questionAr: "محل أعاد نموذجًا يخالف قصدك لكن يصدّق عباراتك. التشخيص؟",
        questionEn:
          "Solver returned a model violating your intent but satisfying your clauses. Diagnosis?",
        optionsAr: [
          "محل معطوب حتمًا",
          "ترميز قيود ناقص: صدّق ما كتبت لا ما قصدت",
          "SAT غير كامل",
          "نموذج مستحيل",
        ],
        optionsEn: [
          "Certainly broken solver",
          "Incomplete encoding: satisfied what you wrote, not what you meant",
          "SAT incomplete",
          "Impossible model",
        ],
        answer: 1,
        explanationAr: "الترميز مسؤولية المصمم.",
        explanationEn: "Encoding is the designer's responsibility.",
      },
    ],
  },
  {
    slug: "classical-ai-to-machine-learning",
    titleAr:
      "من الذكاء الكلاسيكي إلى تعلم الآلة (Classical AI to Machine Learning): حدود المعرفة اليدوية وجسر البيانات",
    titleEn:
      "From classical AI to machine learning: limits of hand-written knowledge and the data bridge",
    summaryAr:
      "بحث ومنطق وقواعد قوية حيث معرفة صريحة، وتنهار حيث نمط بصري أو لغوي لا يُكتب يدويًا. تعلم الآلة يستخرج قواعد من بيانات، والأنظمة الحديثة هجينة: تعلم يدرك وبحث يخطط ومنطق يتحقق.",
    summaryEn:
      "Search, logic, and rules are strong where knowledge is explicit, collapsing where visual or linguistic patterns cannot be hand-written. Machine learning extracts rules from data; modern systems are hybrid: learning perceives, search plans, logic verifies.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "كل دروس الكورس: بحث ومنطق ومعرفة وتخطيط.",
      "Python: قوائم وحساب متوسط.",
    ],
    prerequisitesEn: [
      "All course lessons: search, logic, knowledge, planning.",
      "Python: lists and averaging.",
    ],
    objectivesAr: [
      "مقارنة ذكاء كلاسيكي وتعلم آلة بمصدر معرفة وضمانات.",
      "تشخيص مسائل تناسب قواعد وأخرى تناسب تعلمًا.",
      "شرح تعلم مشرف ببيانات موسومة وخطأ تعميم بمدخل.",
      "تصميم نظام هجين إدراك تعلم وتخطيط بحث وتحقق منطق.",
      "رسم خريطة كورسات تالية بعد هذا الأساس.",
    ],
    objectivesEn: [
      "Compare classical AI and ML by knowledge source and guarantees.",
      "Diagnose problems suiting rules vs learning.",
      "Explain supervised learning with labeled data and generalization error introductorily.",
      "Design a hybrid system: learning perception, search planning, logic verification.",
      "Map next courses after this foundation.",
    ],
    explanationAr: [
      "لماذا جسر؟ لأن كل ما درسته يفترض معرفة يكتبها إنسان: هيورستك وقواعد وشروط أفعال. قوي وقابل شرح وضمان، لكنه ينهار أمام وجه في صورة أو معنى جملة: لا أحد يكتب قواعد بصر كاملة يدويًا، وهذا عنق زجاجة معرفة أسقط أنظمة خبيرة.",
      "تعلم الآلة (Machine Learning) يعكس الاتجاه: بيانات موسومة أمثلة مدخل ومخرج صحيح، وخوارزمية تضبط معلمات نموذج لتقليل خطأ، فيعمم لأمثلة جديدة لم يرها. معرفة مستخرجة لا مكتوبة، بثمن ضمان أضعف وحاجة بيانات وتحقق إحصائي.",
      "المفاضلة ليست حربًا: قواعد حيث معرفة صريحة وامتثال وشرح، وتعلم حيث نمط معقد وبيانات وفيرة، وهجين حيث الاثنان. سيارة ذاتية: تعلم عميق يدرك مشاة، وبحث يخطط مسارًا، وقواعد سلامة تتحقق ولا تُتجاوز.",
      "خريطتك التالية في أكاديمية سند: رياضيات جبر خطي واحتمالات، تحليل بيانات، ثم تعلم آلة وتعلم عميق ونماذج لغوية ووكلاء. أساسك الكلاسيكي الآن يجعل كل ذلك مفهومًا لا سحريًا: هيورستك وتقييم وبحث داخل كل نظام حديث.",
    ],
    explanationEn: [
      "Why a bridge? Because everything you studied assumes human-written knowledge: heuristics, rules, action preconditions. Strong, explainable, guaranteed—but collapses before a face in an image or sentence meaning: nobody hand-writes complete vision rules; that knowledge bottleneck felled expert systems.",
      "Machine learning reverses direction: labeled data of input and correct output examples, an algorithm adjusting model parameters to reduce error, generalizing to unseen examples. Extracted knowledge, not written, at the price of weaker guarantees and need for data and statistical validation.",
      "The trade-off is not a war: rules where explicit knowledge, compliance, explanation; learning where complex patterns and abundant data; hybrid where both. Self-driving car: deep learning perceives pedestrians, search plans a route, safety rules verify and are never overridden.",
      "Your next map at Sanad Academy: linear algebra and probability mathematics, data analysis, then machine learning, deep learning, language models, and agents. Your classical foundation now makes all of it intelligible, not magical: heuristics, evaluation, and search inside every modern system.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قاعدة يدوية مقابل تعلم من أمثلة",
          en: "Start here: easy example first—hand rule vs learning from examples",
        },
        paragraphs: {
          ar: [
            "تصنيف بريد سبام: قاعدة يدوية كلمة مجاني، مقابل عتبة متعلمة من أمثلة موسومة بمتوسط كلمات مشبوهة. قارن هشاشة القاعدة أمام مرسل يغير كلماته.",
            "هذا مصغر فكرة تعلم مشرف كاملة.",
          ],
          en: [
            "Spam classification: hand rule 'free' word, versus threshold learned from labeled examples by average suspicious words. Compare rule brittleness when senders change words.",
            "This miniaturizes the whole supervised learning idea.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# labeled examples: (suspicious_word_count, is_spam)\ndata = [(5, True), (4, True), (6, True), (0, False), (1, False), (0, False)]\nspam_avg = sum(c for c, s in data if s) / 3\nham_avg = sum(c for c, s in data if not s) / 3\nthreshold = (spam_avg + ham_avg) / 2\nprint("learned threshold:", round(threshold, 2))\nprint("new mail count 3 is spam:", 3 > threshold)',
          explanation: {
            ar: "(1) تعليق أمثلة موسومة. (2) بيانات عدد كلمات مشبوهة وتصنيف. (3-4) متوسط سبام ومتوسط سليم. (5) عتبة متعلمة منتصف المتوسطين. (6) طباعة عتبة 2.67. (7) بريد جديد بعدد 3 يتجاوز العتبة فيصنف سبام.",
            en: "(1) Labeled examples comment. (2) Data: suspicious count and label. (3-4) Spam and ham averages. (5) Learned threshold midway. (6) Print threshold 2.67. (7) New mail count 3 exceeds threshold, classified spam.",
          },
          expectedOutput:
            "learned threshold: 2.67\nnew mail count 3 is spam: True",
        },
      },
      {
        title: {
          ar: "نظام هجين: إدراك يتعلم وتخطيط يبحث وقاعدة تتحقق",
          en: "Hybrid system: learning perceives, search plans, rule verifies",
        },
        paragraphs: {
          ar: [
            "روبوت توصيل: نموذج رؤية يتعرف عائقًا، A* يخطط حوله، قاعدة سلامة تمنع سرعة قرب بشر. كل طبقة بعائلة ذكاء مختلفة.",
            "فشل طبقة لا يجب أن يسقط سلامة الكل.",
          ],
          en: [
            "Delivery robot: vision model recognizes an obstacle, A* plans around it, safety rule caps speed near humans. Each layer a different AI family.",
            "One layer's failure must not collapse overall safety.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def robot_step(vision_obstacle, human_near, planned_speed):\n    # learning perceives, search plans, rule verifies\n    speed = planned_speed\n    if vision_obstacle:\n        speed = min(speed, 0.5)  # replan around obstacle\n    if human_near:\n        speed = min(speed, 0.3)  # safety rule, never overridden\n    return speed\n\nprint(robot_step(True, True, 2.0))\nprint(robot_step(False, False, 2.0))",
          explanation: {
            ar: "(1) خطوة روبوت بإدراك وقرب بشر وسرعة مخططة. (2) تعليق طبقات هجينة. (3) سرعة تبدأ مخططة. (4-5) عائق مرئي يخفض لإعادة تخطيط. (6-7) قرب بشر يفرض حد سلامة لا يتجاوز. (8) إعادة سرعة آمنة. (10-11) حالة خطر 0.3 وحالة حرة 2.0.",
            en: "(1) Robot step with perception, human proximity, planned speed. (2) Hybrid layers comment. (3) Speed starts planned. (4-5) Seen obstacle slows for replanning. (6-7) Human proximity imposes never-overridden safety cap. (8) Return safe speed. (10-11) Danger case 0.3, free case 2.0.",
          },
          expectedOutput: "0.3\n2.0",
        },
        table: {
          title: {
            ar: "جدول قرار: قواعد أم تعلم أم هجين؟",
            en: "Decision table: rules, learning, or hybrid?",
          },
          headers: {
            ar: ["المشكلة", "الاختيار", "المبرر"],
            en: ["Problem", "Choice", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "امتثال ضريبي صريح",
                "قواعد",
                "معرفة قانونية مكتوبة ومدققة",
              ],
              cellsEn: [
                "Explicit tax compliance",
                "Rules",
                "Written audited legal knowledge",
              ],
            },
            {
              cellsAr: [
                "تعرف وجوه في صور",
                "تعلم عميق",
                "نمط بصري لا يكتب يدويًا",
              ],
              cellsEn: [
                "Face recognition in images",
                "Deep learning",
                "Visual pattern not hand-writable",
              ],
            },
            {
              cellsAr: [
                "قيادة ذاتية آمنة",
                "هجين",
                "إدراك تعلم وتخطيط بحث وسلامة قواعد",
              ],
              cellsEn: [
                "Safe self-driving",
                "Hybrid",
                "Learning perception, search planning, rule safety",
              ],
            },
            {
              cellsAr: ["مسار أقصر خريطة", "بحث A*", "هدف وتكلفة صريحان"],
              cellsEn: [
                "Shortest map route",
                "A* search",
                "Explicit goal and cost",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تعلم بلا بيانات جيدة تخمين مكلف",
            en: "Note: learning without good data is expensive guessing",
          },
          body: {
            ar: "نموذج يتعلم تحيز بياناته وأخطاء توسيمها. جودة بيانات وتمثيل وتحقق مستقل شروط لا رفاهيات قبل أي تعلم آلة.",
            en: "A model learns its data's bias and labeling errors. Data quality, representation, and independent validation are requirements, not luxuries, before any ML.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد يدوية لنمط بصري معقد",
          en: "Mistake: hand rules for complex visual pattern",
        },
        body: {
          ar: "عنق زجاجة معرفة لا ينتهي؛ تعلم من أمثلة أنسب.",
          en: "Endless knowledge bottleneck; learning from examples fits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعلم لامتثال قانوني صريح بلا قواعد",
          en: "Mistake: learning for explicit legal compliance without rules",
        },
        body: {
          ar: "نموذج قد يخالف نصًا صريحًا بلا شرح مدقق.",
          en: "Model may violate explicit text without auditable explanation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم نموذج على بيانات تدريبه",
          en: "Mistake: evaluating a model on its training data",
        },
        body: {
          ar: "حفظ لا تعميم؛ اختبار مستقل إلزامي.",
          en: "Memorization not generalization; independent test mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف بمعيار مصدر معرفة",
          en: "Exercise: classify by knowledge source",
        },
        prompt: {
          ar: "صنّف: مسار خريطة، تعرف صوت، ضرائب، تشخيص بقواعد موثقة — كلاسيكي أم تعلم أم هجين.",
          en: "Classify: map route, voice recognition, taxes, documented-rule diagnosis—classical, learning, or hybrid.",
        },
        requirements: {
          ar: ["تبرير مصدر معرفة وضمان."],
          en: ["Justify by knowledge source and guarantee."],
        },
        hint: {
          ar: "من يكتب المعرفة: إنسان أم بيانات؟",
          en: "Who writes knowledge: human or data?",
        },
        solution: {
          language: "python",
          code: 'answers={\n "map route":"classical search A*",\n "voice recognition":"deep learning",\n "taxes":"explicit rules",\n "documented diagnosis":"expert rules, maybe hybrid",\n}\nfor k,v in answers.items(): print(k,"->",v)',
          explanation: {
            ar: "تصنيف بمصدر معرفة لا بحداثة أداة.",
            en: "Classification by knowledge source, not tool novelty.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عتبة متعلمة وتعميم",
          en: "Exercise: learned threshold and generalization",
        },
        prompt: {
          ar: "قسّم بيانات سبام تدريبًا واختبارًا وقيّم عتبة متعلمة على اختبار لم تره.",
          en: "Split spam data train/test and evaluate learned threshold on unseen test.",
        },
        requirements: {
          ar: ["لا تقييم على تدريب."],
          en: ["No evaluation on training."],
        },
        hint: {
          ar: "اختبار مستقل يكشف تعميمًا حقيقيًا.",
          en: "Independent test reveals true generalization.",
        },
        solution: {
          language: "python",
          code: 'train=[(5,True),(4,True),(0,False),(1,False)]\ntest=[(6,True),(0,False),(3,False)]\nthr=(sum(c for c,s in train if s)/2+sum(c for c,s in train if not s)/2)/2\nacc=sum((c>thr)==s for c,s in test)/len(test)\nprint("threshold",thr,"test accuracy",round(acc,2))',
          explanation: {
            ar: "دقة اختبار مستقل مقياس تعميم صادق.",
            en: "Independent test accuracy is honest generalization measure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كلاسيكي معرفة مكتوبة وضمان وشرح قوي.",
      "تعلم معرفة مستخرجة من بيانات لنمط معقد.",
      "عنق زجاجة معرفة حد القواعد اليدوية.",
      "هجين حديث إدراك تعلم وتخطيط بحث وسلامة قواعد.",
      "أساس كلاسيكي يجعل تعلمًا لاحقًا مفهومًا لا سحريًا.",
    ],
    takeawaysEn: [
      "Classical: written knowledge, strong guarantee and explanation.",
      "Learning: extracted knowledge from data for complex patterns.",
      "Knowledge bottleneck limits hand-written rules.",
      "Modern hybrid: learning perception, search planning, rule safety.",
      "Classical foundation makes later learning intelligible, not magical.",
    ],
    glossary: [
      {
        term: "Machine learning",
        definition: {
          ar: "تعلم آلة استخراج نمط من بيانات.",
          en: "Extracting patterns from data.",
        },
      },
      {
        term: "Supervised learning",
        definition: {
          ar: "تعلم مشرف بأمثلة موسومة.",
          en: "Learning from labeled examples.",
        },
      },
      {
        term: "Generalization",
        definition: {
          ar: "تعميم لأمثلة جديدة لم تر.",
          en: "Performance on unseen examples.",
        },
      },
      {
        term: "Knowledge bottleneck",
        definition: {
          ar: "عنق زجاجة استخراج معرفة خبير.",
          en: "Expert knowledge extraction bottleneck.",
        },
      },
      {
        term: "Hybrid AI",
        definition: {
          ar: "ذكاء هجين تعلم وبحث وقواعد.",
          en: "Learning, search, and rules combined.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# labeled examples: (suspicious_word_count, is_spam)\ndata = [(5, True), (4, True), (6, True), (0, False), (1, False), (0, False)]\nspam_avg = sum(c for c, s in data if s) / 3\nham_avg = sum(c for c, s in data if not s) / 3\nthreshold = (spam_avg + ham_avg) / 2\nprint("learned threshold:", round(threshold, 2))\nprint("new mail count 3 is spam:", 3 > threshold)',
    quiz: [
      {
        questionAr: "تعرف أورام في صور طبية بآلاف أمثلة موسومة. العائلة؟",
        questionEn:
          "Tumor recognition in medical images with thousands of labeled examples. Family?",
        optionsAr: [
          "قواعد بصر يدوية كاملة",
          "BFS",
          "Minimax",
          "تعلم عميق من بيانات مع تحقق سريري",
        ],
        optionsEn: [
          "Complete hand vision rules",
          "BFS",
          "Minimax",
          "Deep learning from data with clinical validation",
        ],
        answer: 3,
        explanationAr: "نمط بصري معقد وبيانات موسومة مجال تعلم.",
        explanationEn:
          "Complex visual pattern plus labeled data is learning's domain.",
      },
      {
        questionAr: "حساب ضريبة بنص قانوني صريح قابل تدقيق. العائلة؟",
        questionEn: "Tax calculation by explicit auditable legal text. Family?",
        optionsAr: [
          "قواعد صريحة",
          "تعلم صندوق أسود وحده",
          "بحث محلي",
          "شبكة دلالية غامضة",
        ],
        optionsEn: [
          "Explicit rules",
          "Black-box learning alone",
          "Local search",
          "Vague semantic network",
        ],
        answer: 0,
        explanationAr: "معرفة مكتوبة وامتثال يفرضان قواعد.",
        explanationEn: "Written knowledge and compliance demand rules.",
      },
      {
        questionAr: "نموذج دقة 99% على تدريبه و60% على اختبار مستقل. التشخيص؟",
        questionEn:
          "Model 99% on training, 60% on independent test. Diagnosis?",
        optionsAr: [
          "نموذج ممتاز",
          "حفظ زائد وضعف تعميم",
          "اختبار خاطئ حتمًا",
          "بيانات كثيرة",
        ],
        optionsEn: [
          "Excellent model",
          "Overfitting and weak generalization",
          "Test certainly wrong",
          "Too much data",
        ],
        answer: 1,
        explanationAr: "فجوة تدريب اختبار علامة حفظ.",
        explanationEn: "Train-test gap signals memorization.",
      },
      {
        questionAr: "سيارة ذاتية آمنة معمارية مثلى؟",
        questionEn: "Optimal safe self-driving architecture?",
        optionsAr: [
          "قواعد بصر فقط",
          "تعلم بلا حدود سلامة",
          "هجين إدراك تعلم وتخطيط بحث وقواعد سلامة",
          "بحث بلا إدراك",
        ],
        optionsEn: [
          "Vision rules only",
          "Learning without safety bounds",
          "Hybrid learning perception, search planning, safety rules",
          "Search without perception",
        ],
        answer: 2,
        explanationAr: "كل عائلة في موضع قوتها.",
        explanationEn: "Each family where it is strong.",
      },
    ],
  },
  {
    slug: "capstone-intelligent-agent-project",
    titleAr:
      "المشروع الختامي (Capstone): وكيل ذكي متكامل بحثًا ومنطقًا وتخطيطًا بسلّم تقييم (Rubric) 100 نقطة",
    titleEn:
      "Capstone: an integrated intelligent agent with search, logic, and planning, graded by a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس: وكيل توصيل في مدينة شبكية يخطط مسارًا بـA*، ويستدل بقواعد سلامة، ويلعب ضد خصم أو يجدول ببحث محلي، مع تقرير واختبارات وسلّم تقييم 100 نقطة وشهادة إتمام.",
    summaryEn:
      "A capstone integrating the course: a delivery agent in a grid city planning routes with A*, reasoning with safety rules, and playing an opponent or scheduling with local search, with report, tests, a 100-point rubric, and completion certificate.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "كل دروس الكورس ووحداته الثلاث وبواباتها.",
      "Python: مشروع متعدد ملفات واختبارات.",
    ],
    prerequisitesEn: [
      "All course lessons, three units, and their gates.",
      "Python: multi-file project and tests.",
    ],
    objectivesAr: [
      "تصميم وكيل PEAS كامل ببيئة ومقياس أداء مركب.",
      "تنفيذ تخطيط مسار A* بهيورستك مقبول مبرر.",
      "إضافة استدلال قواعد سلامة يشرح قراراته.",
      "دمج بحث خصومي أو محلي لمكون تنافسي أو جدولة.",
      "توثيق واختبار وتقييم ذاتي بسلّم 100 نقطة.",
    ],
    objectivesEn: [
      "Design a complete PEAS agent with composite performance measure.",
      "Implement A* route planning with justified admissible heuristic.",
      "Add safety-rule reasoning explaining its decisions.",
      "Integrate adversarial or local search for a competitive/scheduling component.",
      "Document, test, and self-grade with a 100-point rubric.",
    ],
    explanationAr: [
      "لماذا مشروع متكامل؟ لأن ذكاء حقيقي لا خوارزمية معزولة: وكيل يدرك ويخطط ويستدل ويتصرف بسلامة ويشرح. مشروعك وكيل توصيل مدينة شبكية بجدران وطرود وبشر، يجمع بحثًا ومنطقًا وتخطيطًا من وحدات الكورس الثلاث.",
      "المتطلبات: PEAS موثق بمقياس أداء مركب سلامة ووقت وتكلفة، مسار A* بهيورستك مانهاتن مقبول مع مقارنة عقد موسعة ضد UCS، قواعد سلامة إذا-فإن بسلسلة أمامية تمنع سرعة قرب بشر وتشرح كل منع، ومكون إما Minimax ضد منافس توصيل أو بحث محلي لجدولة طرود.",
      "سلّم تقييم 100 نقطة: صياغة PEAS وبيئة 15، بحث A* صحيح ومقارن 25، استدلال قواعد وشرح 20، مكون خصومي أو محلي 15، اختبارات وحالات حدية 15، تقرير وتوثيق 10. بوابة نجاح 60% كمعيار المنصة وإتقان 85% فأعلى.",
      "نصيحة بناء: ابدأ بنواة مسار تعمل واختبرها، ثم قواعد سلامة، ثم مكون إضافي، ثم تقرير. مشروع صغير كامل مختبر خير من عملاق نصف عامل. فيديو مقدمة الكورس مطلوب قبل دروسه في خطة إنتاج الفيديو، ومشروعك يصلح عرضًا ختاميًا له.",
    ],
    explanationEn: [
      "Why an integrated project? Because real intelligence is not an isolated algorithm: an agent perceives, plans, reasons, acts safely, and explains. Your project is a grid-city delivery agent with walls, parcels, and humans, combining search, logic, and planning from the course's three units.",
      "Requirements: documented PEAS with composite safety/time/cost performance, A* route with admissible Manhattan heuristic and expanded-node comparison vs UCS, if-then safety rules by forward chaining capping speed near humans and explaining every cap, and either minimax against a rival courier or local search for parcel scheduling.",
      "100-point rubric: PEAS formulation and environment 15, correct compared A* search 25, rule reasoning and explanation 20, adversarial/local component 15, tests and edge cases 15, report and documentation 10. Pass gate 60% as platform standard, mastery 85%+.",
      "Build advice: start with a working route core and test it, then safety rules, then extra component, then report. A small complete tested project beats a half-working giant. The course intro video is required before its lessons in the video production plan, and your project makes a fitting finale showcase.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نواة وكيل توصيل تعمل",
          en: "Start here: easy example first—a working delivery-agent core",
        },
        paragraphs: {
          ar: [
            "نواة مصغرة: مسار A* قصير وقاعدة سلامة تخفض سرعة قرب بشر وشرح قرار. وسّعها لمشروعك الكامل خطوة خطوة.",
            "شغّل وغيّر قرب البشر ولاحظ شرحًا مختلفًا.",
          ],
          en: [
            "Miniature core: short A* route and a safety rule capping speed near humans with decision explanation. Expand it into your full project step by step.",
            "Run it, change human proximity, and watch a different explanation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def agent_step(human_near, planned_speed=2.0):\n    facts = {"human_near"} if human_near else set()\n    speed = planned_speed\n    reasons = []\n    if "human_near" in facts:\n        speed = min(speed, 0.3)\n        reasons.append("safety rule: human near -> cap 0.3")\n    return speed, reasons\n\nprint(agent_step(True))\nprint(agent_step(False))',
          explanation: {
            ar: "(1) خطوة وكيل بقرب بشر وسرعة مخططة. (2) حقيقة إدراك كمجموعة. (3-4) سرعة وأسباب شرح. (5-7) قاعدة سلامة تخفض وتسجل سببًا. (8) إعادة سرعة وشرح. (10-11) قرب بشر يخفض ل0.3 مع شرح وغيابه سرعة كاملة.",
            en: "(1) Agent step with human proximity and planned speed. (2) Perception fact as a set. (3-4) Speed and explanation reasons. (5-7) Safety rule caps and records reason. (8) Return speed and explanation. (10-11) Human near caps to 0.3 with explanation; absence full speed.",
          },
          expectedOutput:
            "(0.3, ['safety rule: human near -> cap 0.3'])\n(2.0, [])",
        },
      },
      {
        title: {
          ar: "سلّم التقييم وخطة بناء على مراحل",
          en: "Rubric and staged build plan",
        },
        paragraphs: {
          ar: [
            "ابنِ على مراحل مختبرة: صياغة، مسار، قواعد، مكون إضافي، تقرير. كل مرحلة اختبار قبول قبل التالية، كوحدات الكورس وبواباتها.",
            "قيّم نفسك بصدق بالسلّم قبل التسليم ووثّق أدلة كل بند.",
          ],
          en: [
            "Build in tested stages: formulation, route, rules, extra component, report. Each stage has an acceptance test before the next, like course units and gates.",
            "Grade yourself honestly with the rubric before submission and document evidence per item.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rubric = {\n    "PEAS and environment": 15,\n    "A* search compared": 25,\n    "safety rules and explanation": 20,\n    "adversarial or local component": 15,\n    "tests and edge cases": 15,\n    "report and documentation": 10,\n}\nprint("total:", sum(rubric.values()))\nfor item, points in rubric.items():\n    print(points, item)',
          explanation: {
            ar: "(1-8) سلّم ستة بنود بمجموع 100. (9) طباعة المجموع تحققًا. (10-11) طباعة كل بند ونقاطه دليل تقييم ذاتي.",
            en: "(1-8) Six-item rubric totaling 100. (9) Print total as verification. (10-11) Print each item and points as self-grading evidence.",
          },
          expectedOutput:
            "total: 100\n15 PEAS and environment\n25 A* search compared\n20 safety rules and explanation\n15 adversarial or local component\n15 tests and edge cases\n10 report and documentation",
        },
        table: {
          title: {
            ar: "جدول قرار: مكون إضافي خصومي أم محلي؟",
            en: "Decision table: adversarial or local extra component?",
          },
          headers: {
            ar: ["اهتمامك", "المكون", "دليل نجاح"],
            en: ["Your interest", "Component", "Success evidence"],
          },
          rows: [
            {
              cellsAr: [
                "ألعاب ومنافسة",
                "Minimax ضد منافس توصيل",
                "لا خسارة ضد خصم عقلاني مصغر",
              ],
              cellsEn: [
                "Games and competition",
                "Minimax vs rival courier",
                "No loss vs miniature rational opponent",
              ],
            },
            {
              cellsAr: [
                "تحسين وجدولة",
                "بحث محلي لترتيب طرود",
                "تكلفة أقل من ترتيب ابتدائي موثقة",
              ],
              cellsEn: [
                "Optimization and scheduling",
                "Local search parcel ordering",
                "Documented cost below initial ordering",
              ],
            },
            {
              cellsAr: [
                "سلامة وامتثال",
                "قواعد موسعة وشرح أعمق",
                "كل منع مبرر بقاعدة وحقيقة",
              ],
              cellsEn: [
                "Safety and compliance",
                "Expanded rules, deeper explanation",
                "Every cap justified by rule and fact",
              ],
            },
            {
              cellsAr: [
                "أداء بحث",
                "هيورستك أقوى ومقارنات",
                "عقد موسعة أقل بأمثلية محفوظة",
              ],
              cellsEn: [
                "Search performance",
                "Stronger heuristic and comparisons",
                "Fewer expansions, optimality kept",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نواة كاملة صغيرة قبل توسع",
            en: "Tip: small complete core before expansion",
          },
          body: {
            ar: "مسار يعمل وقاعدة سلامة واختبار واحد من أول يوم يضمن مشروعًا قابل تسليم دائمًا. التوسع بعدها تحسين لا إنقاذ.",
            en: "A working route, one safety rule, and one test from day one guarantee an always-submittable project. Expansion after is improvement, not rescue.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع عملاق بلا نواة عاملة",
          en: "Mistake: giant project with no working core",
        },
        body: {
          ar: "نصف كل شيء لا يساوي شيئًا كاملًا قابل تقييم.",
          en: "Half of everything equals nothing complete to grade.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هيورستك غير مقبول بلا إعلان",
          en: "Mistake: inadmissible heuristic undeclared",
        },
        body: {
          ar: "أمثلية مدعاة بلا ضمان تنهار عند فحص مقارنة.",
          en: "Claimed optimality without guarantee collapses under comparison check.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا اختبارات حالات حدية",
          en: "Mistake: no edge-case tests",
        },
        body: {
          ar: "هدف محاصر وبشر في كل مكان وحالات فارغة تكشف كسرًا صامتًا.",
          en: "Enclosed goal, humans everywhere, empty cases reveal silent breakage.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مشروع مرحلية",
          en: "Exercise: staged project plan",
        },
        prompt: {
          ar: "اكتب خطة خمس مراحل باختبار قبول لكل مرحلة وموعد نسبي.",
          en: "Write a five-stage plan with an acceptance test per stage and relative timing.",
        },
        requirements: {
          ar: ["نواة عاملة أولًا."],
          en: ["Working core first."],
        },
        hint: {
          ar: "مرحلة بلا اختبار قبول أمنية لا خطة.",
          en: "A stage without acceptance test is a wish, not a plan.",
        },
        solution: {
          language: "python",
          code: 'stages=["PEAS doc","A* route + UCS compare","safety rules + explain","extra component","tests + report"]\nfor i,s in enumerate(stages,1): print(i,s,"acceptance test required")',
          explanation: {
            ar: "مراحل متسلسلة كل ببوابة قبول.",
            en: "Sequential stages each with an acceptance gate.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم ذاتي موثق",
          en: "Exercise: documented self-grading",
        },
        prompt: {
          ar: "قيّم مشروعًا افتراضيًا بالسلّم واذكر دليل كل بند ودرجته.",
          en: "Grade a hypothetical project with the rubric, stating evidence and score per item.",
        },
        requirements: {
          ar: ["مجموع محسوب لا مقدر."],
          en: ["Computed total, not guessed."],
        },
        hint: {
          ar: "دليل بلا درجة ودرجة بلا دليل ناقصان.",
          en: "Evidence without score and score without evidence are incomplete.",
        },
        solution: {
          language: "python",
          code: 'scores={"PEAS":13,"A*":22,"rules":18,"extra":12,"tests":11,"report":8}\nprint("total",sum(scores.values()),"mastery",sum(scores.values())>=85)',
          explanation: {
            ar: "مجموع 84 قريب إتقان يحتاج بندًا أقوى.",
            en: "Total 84 near mastery needs a stronger item.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع متكامل بحث ومنطق وتخطيط وسلامة وشرح.",
      "PEAS بمقياس مركب صياغة قبل كود.",
      "A* مقبول مقارن وقواعد سلامة مفسرة.",
      "سلّم 100 بوابة 60 وإتقان 85 فأعلى.",
      "نواة كاملة مختبرة قبل أي توسع.",
    ],
    takeawaysEn: [
      "Integrated project: search, logic, planning, safety, explanation.",
      "PEAS with composite measure: formulation before code.",
      "Admissible compared A* and explained safety rules.",
      "100-point rubric, 60 pass gate, 85+ mastery.",
      "Complete tested core before any expansion.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي متكامل يجمع الكورس.",
          en: "Integrated course-combining project.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم بنود ونقاط معلنة.",
          en: "Declared items and points.",
        },
      },
      {
        term: "Acceptance test",
        definition: {
          ar: "اختبار قبول مرحلة قبل تالية.",
          en: "Stage gate before next.",
        },
      },
      {
        term: "Edge case",
        definition: {
          ar: "حالة حدية تكشف كسرًا صامتًا.",
          en: "Reveals silent breakage.",
        },
      },
      {
        term: "Mastery",
        definition: {
          ar: "إتقان 85% فأعلى مع مشروع مكتمل.",
          en: "85%+ with completed project.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'def agent_step(human_near, planned_speed=2.0):\n    facts = {"human_near"} if human_near else set()\n    speed = planned_speed\n    reasons = []\n    if "human_near" in facts:\n        speed = min(speed, 0.3)\n        reasons.append("safety rule: human near -> cap 0.3")\n    return speed, reasons\n\nprint(agent_step(True))\nprint(agent_step(False))',
    quiz: [
      {
        questionAr: "مشروع مسار ممتاز بلا قواعد سلامة ولا شرح. تقييمه بالسلّم؟",
        questionEn:
          "Project with excellent route but no safety rules or explanation. Rubric verdict?",
        optionsAr: [
          "يفقد بند قواعد وشرح 20 نقطة كاملة تقريبًا",
          "كامل لأن المسار الأهم",
          "ينجح بإتقان حتمًا",
          "سلّم لا يطبق",
        ],
        optionsEn: [
          "Loses nearly all 20 rule-and-explanation points",
          "Complete because route matters most",
          "Certainly mastery",
          "Rubric does not apply",
        ],
        answer: 0,
        explanationAr: "تكامل المشروع مقصود بالسلّم.",
        explanationEn: "Integration is the rubric's intent.",
      },
      {
        questionAr: "هيورستك يبالغ ومسار أسرع غير أمثل قُدم كأمثل. الخلل؟",
        questionEn:
          "Overestimating heuristic, faster suboptimal route presented as optimal. Flaw?",
        optionsAr: [
          "سرعة خطأ دائمًا",
          "ادعاء أمثلية بلا قبول هيورستك ضمانه",
          "مانهاتن ممنوع",
          "مقارنة UCS زائدة",
        ],
        optionsEn: [
          "Speed always wrong",
          "Optimality claim without admissible-heuristic guarantee",
          "Manhattan banned",
          "UCS comparison unnecessary",
        ],
        answer: 1,
        explanationAr: "أمثلية مشروطة بقبول h.",
        explanationEn: "Optimality conditioned on admissible h.",
      },
      {
        questionAr: "هدف محاصر بجدران لا مسار له. سلوك وكيل صحيح؟",
        questionEn: "Goal enclosed by walls, no route. Correct agent behavior?",
        optionsAr: [
          "دوران للأبد",
          "اختراق جدار",
          "إعلان استحالة موثقة بلا حلقة لا نهائية",
          "تجاهل هدف",
        ],
        optionsEn: [
          "Loop forever",
          "Pass through wall",
          "Documented impossibility declaration, no infinite loop",
          "Ignore goal",
        ],
        answer: 2,
        explanationAr: "حالة حدية يجب معالجتها صراحة.",
        explanationEn: "Edge case must be handled explicitly.",
      },
      {
        questionAr: "درجة 84 بالسلّم. مستواها؟",
        questionEn: "Score 84 on the rubric. Its level?",
        optionsAr: [
          "راسب",
          "إتقان كامل",
          "بوابة لم تجتز",
          "ناجح فوق بوابة 60 وقريب إتقان 85 يحتاج تحسين بند",
        ],
        optionsEn: [
          "Failing",
          "Full mastery",
          "Gate not passed",
          "Passing above 60 gate, near 85 mastery needing one item improved",
        ],
        answer: 3,
        explanationAr: "60 نجاح و85 إتقان معيارا المنصة.",
        explanationEn: "60 pass and 85 mastery are platform standards.",
      },
    ],
  },
];
