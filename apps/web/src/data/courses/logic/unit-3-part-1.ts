import type { CourseLesson } from "@/data/course-types";

export const logicUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "boolean-algebra-circuits",
    titleAr: "الجبر البولياني والدوائر المنطقية (Boolean Algebra & Circuits)",
    titleEn: "Boolean Algebra and Logic Circuits",
    summaryAr:
      "منطق يصبح عتادًا: جبر بولياني وتبسيط خرائط كارنو وبوابات شاملة ودوائر توافقية. جسر بين برهان رمزي وشريحة حقيقية تقرر مليارات المرات.",
    summaryEn:
      "Logic becomes hardware: Boolean algebra, Karnaugh-map simplification, universal gates, and combinational circuits. A bridge between symbolic proof and a real chip deciding billions of times.",
    duration: "95 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["قوانين تكافؤ ودي مورغان وجداول حقيقة من الوحدة الأولى."],
    prerequisitesEn: [
      "Equivalence laws, De Morgan, and truth tables from unit one.",
    ],
    objectivesAr: [
      "تطبيق جبر بولياني لتبسيط تعبيرات دوائر.",
      "استخدام خرائط كارنو حتى أربعة متغيرات.",
      "بناء بوابات من NAND وNOR شاملتين.",
      "تصميم دائرة توافقية من جدول حقيقة مواصفة.",
      "قياس كلفة بوابات قبل وبعد تبسيط.",
    ],
    objectivesEn: [
      "Apply Boolean algebra simplifying circuit expressions.",
      "Use Karnaugh maps up to four variables.",
      "Build gates from universal NAND and NOR.",
      "Design a combinational circuit from a truth-table specification.",
      "Measure gate cost before and after simplification.",
    ],
    explanationAr: [
      "جبر بولياني (Boolean Algebra) قوانين تكافؤ منطق قضايا في ثوب جبري: عناصر 0 و1 وعمليات AND وOR وNOT وقوانين تبادل وتجميع وتوزيع وامتصاص وتكملة. كل تبسيط صيغة تبسيط دائرة بوابات أقل وسرعة وطاقة أفضل.",
      "خريطة كارنو (Karnaugh Map) جدول حقيقة مرتب بتجاور غراي بحيث خلايا متجاورة تختلف بمتغير واحد، فتجميع مستطيلات قوى اثنين يحذف متغيرات متغيرة داخل مجموعة. تبسيط بصري حتى أربعة أو خمسة متغيرات، وأدوات آلية لما فوقها.",
      "NAND وNOR بوابتان شاملتان تبنيان كل منطق، فشرائح من خلايا قياسية قليلة. دائرة توافقية مخرجاتها من مدخلات حالية فقط: جامع ومضاعف ومقارن أمثلة، وذاكرة تحتاج عناصر تتابعية خارج جبر توافقي صرف.",
    ],
    explanationEn: [
      "Boolean algebra is propositional equivalence laws in algebraic dress: elements 0 and 1, operations AND, OR, NOT, and laws of commutativity, associativity, distribution, absorption, complement. Every formula simplification is a circuit simplification: fewer gates, better speed and energy.",
      "A Karnaugh map is a truth table ordered by Gray adjacency so neighboring cells differ in one variable; grouping power-of-two rectangles deletes variables changing inside the group. Visual simplification up to four or five variables; automated tools beyond.",
      "NAND and NOR are universal gates building all logic, so chips use few standard cells. A combinational circuit's outputs depend only on current inputs: adder, multiplexer, comparator examples; memory needs sequential elements beyond pure combinational algebra.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) دائرة أصلية بعطفين وفصل. (2) صيغة مبسطة بإخراج عامل مشترك توزيعيًا. (3) جرّب كل تركيبات مدخلات ثلاثة. (4) تأكد تطابق مخرجات أصلية ومبسطة. (5) بوابات أقل بنفس وظيفة تمامًا.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Original circuit with two conjunctions and a disjunction. (2) Simplified form factoring a common term distributively. (3) Try all three-input combinations. (4) Verify original and simplified outputs match. (5) Fewer gates, exactly the same function.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def circuit(a, b, c):\n    return (a and b) or (a and c)\ndef simplified(a, b, c):\n    return a and (b or c)\nfor a in [0, 1]:\n    for b in [0, 1]:\n        for c in [0, 1]:\n            assert circuit(a, b, c) == simplified(a, b, c)\nprint('equivalent; gates 3 -> 2 by factoring')",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "equivalent; gates 3 -> 2 by factoring",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "كارنو تجميع بصري",
          en: "Karnaugh visual grouping",
        },
        paragraphs: {
          ar: [
            "خريطة متغيرين أربع خلايا، وثلاثة ثمانٍ، وأربعة ست عشرة بترتيب غراي يجعل حواف متقابلة متجاورة أيضًا. مجموعة أربع خلايا تحذف متغيرين، وثمانٍ تحذف ثلاثة. أكبر مجموعات أولًا وتغطية كل واحدات بأقل مجموعات هدف تبسيط.",
            "خلايا لا يهم (Don't Care) مدخلات مستحيلة أو مخرج غير مكترث توسع مجموعات فتبسط أكثر، قرار مواصفة يجب توثيقه.",
          ],
          en: [
            "Two-variable map has four cells, three has eight, four has sixteen in Gray order making opposite edges adjacent too. A group of four deletes two variables; eight deletes three. Largest groups first, covering all ones with fewest groups, is the simplification goal.",
            "Don't-care cells—impossible inputs or indifferent outputs—enlarge groups simplifying further, a specification decision to document.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "ones = [(0,1), (1,1)]\nprint('group of 2 in B column simplifies to: B')\nprint('ones at A,B =', ones)",
          explanation: {
            ar: "مجموعة خليتين متجاورتين تحذف متغيرًا متغيرًا داخلها.",
            en: "A group of two adjacent cells deletes the variable changing inside it.",
          },
          expectedOutput:
            "group of 2 in B column simplifies to: B\nones at A,B = [(0, 1), (1, 1)]",
        },
      },
      {
        title: {
          ar: "بوابات شاملة وخلايا قياسية",
          en: "Universal gates and standard cells",
        },
        paragraphs: {
          ar: [
            "NOT من NAND بمدخلين مربوطين، وAND من NAND ثم NOT، وOR بدي مورغان NANDات بمداخل منفية. تصنيع خلية واحدة متقنة أرخص وأسرع تحققًا من أنواع كثيرة، ومكتبات خلايا قياسية أساس تصميم شرائح حديث.",
            "مستوى ترانزستور، NAND أبسط وأسرع من AND غالبًا في CMOS، فمنطق سالب ومراحل عاكسة جزء تصميم حقيقي لا تجريد فقط.",
          ],
          en: [
            "NOT from NAND with tied inputs, AND from NAND then NOT, OR by De Morgan NANDs with negated inputs. Manufacturing one perfected cell is cheaper and faster to verify than many types; standard-cell libraries ground modern chip design.",
            "At transistor level, NAND is usually simpler and faster than AND in CMOS, so negative logic and inverting stages are real design, not mere abstraction.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def nand(a, b): return 1 - (a & b)\ndef NOT(a): return nand(a, a)\ndef OR(a, b): return nand(NOT(a), NOT(b))\nprint([OR(a, b) for a in [0,1] for b in [0,1]])",
          explanation: {
            ar: "بناء OR من NAND وحدها والتحقق بجدول كامل.",
            en: "Building OR from NAND alone, verified by full table.",
          },
          expectedOutput: "[0, 1, 1, 1]",
        },
        table: {
          title: {
            ar: "قرار: أي تبسيط دائرة؟",
            en: "Decision: which circuit simplification?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Case", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حتى أربعة متغيرات",
                "خريطة كارنو",
                "تجميع بصري سريع موثوق",
              ],
              cellsEn: [
                "Up to four variables",
                "Karnaugh map",
                "Fast reliable visual grouping",
              ],
            },
            {
              cellsAr: [
                "صيغة جبرية واضحة عامل مشترك",
                "جبر بولياني",
                "إخراج عامل وامتصاص مباشر",
              ],
              cellsEn: [
                "Clear algebraic common factor",
                "Boolean algebra",
                "Direct factoring and absorption",
              ],
            },
            {
              cellsAr: [
                "ملايين بوابات وقيود توقيت",
                "توليف منطقي آلي",
                "بحث مقيد بسرعة وطاقة ومساحة",
              ],
              cellsEn: [
                "Millions of gates, timing constraints",
                "Automated logic synthesis",
                "Search constrained by speed, energy, area",
              ],
            },
            {
              cellsAr: [
                "مدخلات مستحيلة موثقة",
                "خلايا لا يهم",
                "مجموعات أكبر وتبسيط أعمق",
              ],
              cellsEn: [
                "Documented impossible inputs",
                "Don't-care cells",
                "Larger groups, deeper simplification",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من مواصفة لدائرة مقاسة",
          en: "From specification to measured circuit",
        },
        paragraphs: {
          ar: [
            "مواصفة جدول حقيقة تصبح DNF ثم تبسيط كارنو أو جبر ثم بوابات ثم اختبار كل مدخلات. كلفة تقاس بعدد بوابات وعمق مسار حرج وطاقة تبديل. تصميم بلا قياس واختبار شامل رأي لا هندسة.",
            "أدوات توليف منطقي (Logic Synthesis) تفعل تبسيطًا وتخطيط خلايا لملايين بوابات بقيود توقيت وطاقة، ومبادئ كارنو الصغيرة روحها.",
          ],
          en: [
            "A truth-table specification becomes DNF, then Karnaugh or algebra simplification, then gates, then exhaustive input testing. Cost measured by gate count, critical-path depth, and switching energy. Design without measurement and exhaustive testing is opinion, not engineering.",
            "Logic synthesis tools simplify and map cells for millions of gates under timing and energy constraints; small Karnaugh principles are their spirit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def majority(a, b, c):\n    return int((a and b) or (a and c) or (b and c))\nprint([majority(a,b,c) for a in [0,1] for b in [0,1] for c in [0,1]])",
          explanation: {
            ar: "دائرة أغلبية ثلاثة مدخلات مختبرة كل تركيباتها.",
            en: "Three-input majority circuit tested on all combinations.",
          },
          expectedOutput: "[0, 0, 0, 1, 0, 1, 1, 1]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تبسيط يغير كلفة لا وظيفة",
            en: "Note: simplification changes cost, not function",
          },
          body: {
            ar: "تكافؤ منطقي كامل شرط قبول أي دائرة مبسطة مهما قلت بواباتها.",
            en: "Full logical equivalence is the acceptance condition for any simplified circuit however few its gates.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع كارنو غير قوة اثنين",
          en: "Pitfall: Karnaugh group not power of two",
        },
        body: {
          ar: "مجموعات 1 و2 و4 و8 فقط تحذف متغيرات بسلامة.",
          en: "Only groups of 1, 2, 4, 8 delete variables safely.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان تجاور حواف",
          en: "Pitfall: forgetting edge adjacency",
        },
        body: {
          ar: "حواف متقابلة متجاورة بترتيب غراي وتوسع مجموعات.",
          en: "Opposite edges are adjacent in Gray order and enlarge groups.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبسيط بلا اختبار شامل",
          en: "Pitfall: simplification without exhaustive testing",
        },
        body: {
          ar: "مدخل واحد مختلف يبطل تكافؤ دائرة كاملة.",
          en: "One differing input destroys whole-circuit equivalence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بسّط واختبر",
          en: "Exercise 1: simplify and test",
        },
        prompt: {
          ar: "بسّط (A∧B)∨(A∧¬B) جبريًا واختبر كل مدخلات قبل وبعد.",
          en: "Simplify (A∧B)∨(A∧¬B) algebraically and test all inputs before and after.",
        },
        requirements: {
          ar: ["قانون مسمى لكل خطوة.", "تطابق مخرجات شامل."],
          en: ["Named law per step.", "Exhaustive output match."],
        },
        solution: {
          language: "python",
          code: "for a in [0,1]:\n    for b in [0,1]:\n        assert ((a and b) or (a and not b)) == bool(a)\nprint('simplifies to A by factoring and complement')",
          explanation: {
            ar: "إخراج A وتكملة B ونفيه يعطيان A وحدها.",
            en: "Factoring A and complementing B with its negation gives A alone.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دائرة من مواصفة",
          en: "Exercise 2: circuit from specification",
        },
        prompt: {
          ar: "صمّم دائرة إنذار: تطلق إن باب مفتوح ومسلح، أو نافذة مكسورة، وبسّط واختبر كل حالات.",
          en: "Design an alarm circuit: triggers if door open and armed, or window broken; simplify and test all cases.",
        },
        requirements: {
          ar: ["متغيرات معرّفة وجدول حالات.", "اختبار شامل ثماني حالات."],
          en: [
            "Defined variables and case table.",
            "Exhaustive eight-case test.",
          ],
        },
        solution: {
          language: "python",
          code: "for door in [0,1]:\n    for armed in [0,1]:\n        for window in [0,1]:\n            print(door, armed, window, int(bool((door and armed) or window)))",
          explanation: {
            ar: "مواصفة منطقية تصبح دائرة مختبرة كل مدخلاتها.",
            en: "Logical specification becoming a circuit tested on all inputs.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جبر بولياني قوانين تكافؤ في ثوب دوائر.",
      "كارنو تجميع قوى اثنين يحذف متغيرات.",
      "NAND وNOR شاملتان لخلايا شرائح قياسية.",
      "تبسيط مقاس ومختبر شاملًا أو لا يقبل.",
    ],
    takeawaysEn: [
      "Boolean algebra is equivalence laws in circuit dress.",
      "Karnaugh power-of-two grouping deletes variables.",
      "NAND and NOR are universal for standard chip cells.",
      "Simplification measured and exhaustively tested, or rejected.",
    ],
    glossary: [
      {
        term: "Boolean Algebra",
        termAr: "جبر بولياني",
        definition: {
          ar: "جبر قيمتين وعمليات منطقية وقوانين تكافؤ.",
          en: "Algebra of two values, logic operations, equivalence laws.",
        },
      },
      {
        term: "Karnaugh Map",
        termAr: "خريطة كارنو",
        definition: {
          ar: "جدول حقيقة غراي لتبسيط بصري بتجميع.",
          en: "Gray-ordered truth table for visual grouping simplification.",
        },
      },
      {
        term: "Universal Gate",
        termAr: "بوابة شاملة",
        definition: {
          ar: "بوابة تبني كل بوابات كNAND وNOR.",
          en: "Gate building all gates, like NAND and NOR.",
        },
      },
      {
        term: "Combinational Circuit",
        termAr: "دائرة توافقية",
        definition: {
          ar: "مخرجات من مدخلات حالية فقط بلا ذاكرة.",
          en: "Outputs from current inputs only, no memory.",
        },
      },
      {
        term: "Logic Synthesis",
        termAr: "توليف منطقي",
        definition: {
          ar: "تبسيط آلي وتخطيط خلايا بقيود توقيت وطاقة.",
          en: "Automated simplification and cell mapping under timing and energy constraints.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def circuit(a, b, c):\n    return (a and b) or (a and c)\ndef simplified(a, b, c):\n    return a and (b or c)\nfor a in [0, 1]:\n    for b in [0, 1]:\n        for c in [0, 1]:\n            assert circuit(a, b, c) == simplified(a, b, c)\nprint('equivalent; gates 3 -> 2 by factoring')",
    quiz: [
      {
        questionAr: "مجموعة كارنو أربع خلايا تحذف؟",
        questionEn: "Karnaugh group of four cells deletes?",
        optionsAr: [
          "متغيرين يتغيران داخل مجموعة",
          "أربعة متغيرات",
          "لا متغير",
          "كل متغيرات دائمًا",
        ],
        optionsEn: [
          "Two variables changing inside the group",
          "Four variables",
          "No variable",
          "All variables always",
        ],
        answer: 0,
        explanationAr: "حجم مجموعة قوة اثنين يحدد حذفًا.",
        explanationEn: "Power-of-two group size determines deletion.",
      },
      {
        questionAr: "NAND شاملة تعني؟",
        questionEn: "NAND universal means?",
        optionsAr: [
          "أسرع بوابة دائمًا بلا سياق",
          "تبني كل بوابات منطقية وحدها",
          "تخزن بيانات",
          "تلغي كهرباء",
        ],
        optionsEn: [
          "Always fastest gate without context",
          "It builds all logic gates alone",
          "Stores data",
          "Eliminates electricity",
        ],
        answer: 1,
        explanationAr: "NOT وAND وOR منها بتركيبات.",
        explanationEn: "NOT, AND, OR from it by composition.",
      },
      {
        questionAr: "(A∧B)∨(A∧¬B) تبسيطها؟",
        questionEn: "(A∧B)∨(A∧¬B) simplifies to?",
        optionsAr: ["B", "A∧B", "A", "تحصيل"],
        optionsEn: ["B", "A∧B", "A", "Tautology"],
        answer: 2,
        explanationAr: "إخراج A وتكملة B يعطيان A.",
        explanationEn: "Factoring A and complementing B give A.",
      },
      {
        questionAr: "دائرة توافقية مخرجاتها تعتمد؟",
        questionEn: "Combinational circuit outputs depend on?",
        optionsAr: [
          "تاريخ كامل دائمًا",
          "ساعة فقط",
          "قرص",
          "مدخلات حالية فقط بلا ذاكرة حالة",
        ],
        optionsEn: [
          "Full history always",
          "Clock only",
          "Disk",
          "Current inputs only, no state memory",
        ],
        answer: 3,
        explanationAr: "ذاكرة تحتاج عناصر تتابعية منفصلة.",
        explanationEn: "Memory needs separate sequential elements.",
      },
    ],
  },
  {
    slug: "first-order-logic-models",
    titleAr: "المنطق الأولي والنماذج والدلالة (First-Order Logic & Models)",
    titleEn: "First-Order Logic, Models, and Semantics",
    summaryAr:
      "لغة منطق كاملة: حدود ومحمولات ودوال ومكممات، ونماذج تفسر رموزًا في عوالم. صدق في نموذج وصلاحية في كل نموذج واستلزام دلالي.",
    summaryEn:
      "A complete logic language: terms, predicates, functions, and quantifiers, with models interpreting symbols in worlds. Truth in a model, validity in all models, and semantic entailment.",
    duration: "100 دقيقة",
    source: "https://forallx.openlogicproject.org/",
    prerequisitesAr: ["محمولات ومكممات وبراهين صورية من الوحدة الثانية."],
    prerequisitesEn: [
      "Predicates, quantifiers, and formal proof from unit two.",
    ],
    objectivesAr: [
      "بناء صيغ منطق أولي بحدود ودوال ومحمولات.",
      "تفسير صيغة في نموذج مجال وتفسير رموز.",
      "التمييز بين صدق نموذج وصلاحية كل نماذج.",
      "شرح استلزام دلالي ونموذج مضاد.",
      "نمذجة مجال صغير وفحص صيغ آليًا.",
    ],
    objectivesEn: [
      "Build first-order formulas with terms, functions, predicates.",
      "Interpret a formula in a model: domain and symbol interpretation.",
      "Distinguish truth in a model from validity in all models.",
      "Explain semantic entailment and countermodels.",
      "Model a small domain and check formulas automatically.",
    ],
    explanationAr: [
      "منطق أولي (First-Order Logic) لغة: حدود (Terms) أسماء ومتغيرات ودوال كأب(x)، صيغ ذرية محمولات على حدود كيحب(x,y) ومساواة، روابط ومكممات تبني صيغًا مركبة. تكميم على أفراد مجال فقط لا على مجموعات ومحمولات، ومن هنا أولي مقابل منطق أعلى.",
      "نموذج (Model) عالم تفسير: مجال أفراد، وكل ثابت فرد، ودالة عملية، ومحمول علاقة. صيغة تصدق أو تكذب في نموذج بحساب تفسيرها. صالحة (Valid) إن صدقت في كل نموذج، وقابلة إرضاء إن صدقت في نموذج واحد على الأقل، واستلزام دلالي Γ⊨φ إن كل نموذج مقدمات نموذج نتيجة.",
      "نموذج مضاد عالم تصدق فيه مقدمات وتكذب نتيجة يهدم لزومًا دلاليًا كأمثلة مضادة قضوية معممة. نمذجة مجالات صغيرة وفحص آلي مهارة مواصفات وتحقق.",
    ],
    explanationEn: [
      "First-order logic is a language: terms are names, variables, and functions like father(x); atomic formulas are predicates on terms like loves(x,y) and equality; connectives and quantifiers build compound formulas. Quantification is over domain individuals only, not sets or predicates—hence first-order versus higher-order logic.",
      "A model is an interpretation world: a domain of individuals, each constant an individual, function an operation, predicate a relation. A formula is true or false in a model by computing its interpretation. Valid if true in every model, satisfiable if true in at least one, and semantic entailment Γ⊨φ if every premises model is a conclusion model.",
      "A countermodel is a world where premises hold and conclusion fails, destroying semantic entailment like generalized propositional counterexamples. Modeling small domains and automatic checking is a specification and verification skill.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) مجال نموذج من ثلاثة أفراد. (2) تفسير محمول طالب مجموعة أفراد. (3) تفسير محمول ناجح مجموعة أفراد. (4) كلي شرطي يفحص كل فرد مجال. (5) وجودي عطفي يبحث شاهدًا واحدًا.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A model domain of three individuals. (2) Student predicate interpreted as a set of individuals. (3) Passes predicate interpreted as a set of individuals. (4) Conditional universal checks every domain individual. (5) Conjunctive existential seeks one witness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "domain = ['Sara', 'Omar', 'Lina']\nstudents = {'Sara', 'Lina'}\npasses = {'Sara', 'Omar', 'Lina'}\nprint('every student passes:', all((x not in students) or (x in passes) for x in domain))\nprint('some student passes:', any(x in students and x in passes for x in domain))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "every student passes: True\nsome student passes: True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "لغة: حدود وصيغ",
          en: "Language: terms and formulas",
        },
        paragraphs: {
          ar: [
            "حد يسمي فردًا: ثابت سارة، متغير x، دالة أب(x) حد مركب. صيغة تدعي: يحب(سارة، أب(سارة)) قضية، ∀x∃y يحب(x,y) كل فرد يحب أحدًا. خلط حد بصيغة خطأ نحو أساسي تصيده قواعد بناء دقيقة.",
            "مساواة محمول خاص يعني فردًا واحدًا بهوية، ونفيها اختلاف. عدّ وفرادة «يوجد واحد بالضبط» تبنى بوجود وكلية ومساواة.",
          ],
          en: [
            "A term names an individual: constant Sara, variable x, function father(x) a compound term. A formula claims: loves(Sara, father(Sara)) is a proposition; ∀x∃y loves(x,y) everyone loves someone. Confusing term with formula is a basic syntax error caught by precise formation rules.",
            'Equality is a special predicate meaning one individual identity; its negation is difference. Counting and uniqueness, "exactly one exists", build from existence, universality, and equality.',
          ],
        },
        code: {
          language: "python",
          snippet:
            "father = {'Sara': 'Omar', 'Omar': 'Karim'}\nloves = {('Sara', 'Omar'), ('Omar', 'Karim')}\nprint(('Sara', father['Sara']) in loves)",
          explanation: {
            ar: "حد دالة داخل محمول يقيّم في نموذج صغير.",
            en: "Function term inside a predicate evaluated in a small model.",
          },
          expectedOutput: "True",
        },
      },
      {
        title: {
          ar: "صدق نموذج وصلاحية كل نماذج",
          en: "Truth in a model, validity in all models",
        },
        paragraphs: {
          ar: [
            "«كل طالب ناجح» صادقة في نموذج فصل مجتهد وكاذبة في آخر، فعارضة دلاليًا. ∀x (P(x)→P(x)) صالحة في كل نموذج مهما تفسير. قابلية إرضاء وجود عالم واحد، وصلاحية كل عوالم، وفرق يمنع تعميم نموذج واحد لزومًا عامًا.",
            "استلزام دلالي Γ⊨φ يعني لا نموذج مضادًا؛ برهان صوري Γ⊢φ اشتقاق بقواعد. سلامة واكتمال يربطانهما في منطق أولي.",
          ],
          en: [
            '"Every student passes" is true in a diligent-class model, false in another—semantically contingent. ∀x (P(x)→P(x)) is valid in every model whatever the interpretation. Satisfiability is one world; validity is all worlds; the difference prevents generalizing one model to universal entailment.',
            "Semantic entailment Γ⊨φ means no countermodel; formal proof Γ⊢φ is rule derivation. Soundness and completeness link them in first-order logic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "models = [{'students': {'Sara'}, 'passes': {'Sara'}}, {'students': {'Sara'}, 'passes': set()}]\nfor i, m in enumerate(models, 1):\n    print(i, all(x in m['passes'] for x in m['students']))",
          explanation: {
            ar: "صيغة واحدة بحكمين مختلفين في نموذجين.",
            en: "One formula with different verdicts in two models.",
          },
          expectedOutput: "1 True\n2 False",
        },
        table: {
          title: {
            ar: "قرار: أي حكم دلالي؟",
            en: "Decision: which semantic verdict?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "دليل"],
            en: ["Case", "Verdict", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["صادقة في نموذج معطى", "صدق نموذج", "تفسير وحساب صيغة"],
              cellsEn: [
                "True in a given model",
                "Truth in model",
                "Interpretation and formula computation",
              ],
            },
            {
              cellsAr: [
                "صادقة في كل نموذج",
                "صلاحية",
                "برهان أو حجة دلالية عامة",
              ],
              cellsEn: [
                "True in every model",
                "Validity",
                "Proof or general semantic argument",
              ],
            },
            {
              cellsAr: [
                "صادقة في نموذج واحد على الأقل",
                "قابلية إرضاء",
                "نموذج شاهد ملموس",
              ],
              cellsEn: [
                "True in at least one model",
                "Satisfiability",
                "Concrete witness model",
              ],
            },
            {
              cellsAr: [
                "مقدمات صادقة ونتيجة كاذبة في عالم",
                "نموذج مضاد",
                "هدم لزوم دلالي",
              ],
              cellsEn: [
                "Premises true, conclusion false in a world",
                "Countermodel",
                "Destroys semantic entailment",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نموذج مضاد وفحص آلي صغير",
          en: "Countermodels and small automatic checking",
        },
        paragraphs: {
          ar: [
            "ادعاء لزوم يهدمه نموذج مضاد واحد يبنى بعناية: أفراد وعلاقات تصدق مقدمات وتكذب نتيجة. بحث نماذج صغيرة آليًا يكشف مواصفات متناقضة أو لزومًا فاسدًا قبل برهان طويل.",
            "مجال صغير قد يخفي ظواهر مجال كبير، ففحص نماذج صغيرة كشف أخطاء لا برهان عموم وحده.",
          ],
          en: [
            "An entailment claim is destroyed by one carefully built countermodel: individuals and relations making premises true and conclusion false. Automatic small-model search exposes contradictory specifications or invalid entailment before a long proof.",
            "A small domain may hide large-domain phenomena, so small-model checking is error discovery, not generality proof alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "domain = ['a', 'b']\nP, Q = {'a'}, {'a', 'b'}\nprint('some P:', bool(P), 'all Q:', Q == set(domain), 'all P:', P == set(domain))",
          explanation: {
            ar: "نموذج صغير يفرق وجوديًا وكليًا بوضوح.",
            en: "A small model clearly distinguishing existential and universal.",
          },
          expectedOutput: "some P: True all Q: True all P: False",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نموذج ليس مثالًا عشوائيًا",
            en: "Note: a model is not a random example",
          },
          body: {
            ar: "عالم تفسير كامل بمجال ورموز مفسرة يحسم صدق صيغ بدقة.",
            en: "A complete interpretation world with domain and interpreted symbols deciding formula truth precisely.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط حد وصيغة",
          en: "Pitfall: confusing term and formula",
        },
        body: {
          ar: "حد يسمي فردًا وصيغة تدعي صدقًا أو كذبًا.",
          en: "A term names an individual; a formula claims truth or falsehood.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعميم نموذج واحد صلاحية",
          en: "Pitfall: generalizing one model to validity",
        },
        body: {
          ar: "صدق عالم واحد لا يعني صدق كل عوالم.",
          en: "Truth in one world does not mean truth in all worlds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكميم على مجموعات في أولي",
          en: "Pitfall: quantifying over sets in first-order",
        },
        body: {
          ar: "منطق أولي يكمم أفراد مجال فقط لا محمولات.",
          en: "First-order quantifies domain individuals only, not predicates.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ابنِ نموذجًا وقيّم",
          en: "Exercise 1: build a model and evaluate",
        },
        prompt: {
          ar: "ابنِ نموذج عائلة بأفراد ودالة أب ومحمول يحب وقيّم صيغتين كليًا ووجوديًا.",
          en: "Build a family model with individuals, father function, and loves predicate; evaluate universal and existential formulas.",
        },
        requirements: {
          ar: ["مجال وتفسير كامل لكل رمز.", "حكم معلل لكل صيغة."],
          en: [
            "Domain and complete interpretation per symbol.",
            "Justified verdict per formula.",
          ],
        },
        solution: {
          language: "python",
          code: "domain = ['Sara', 'Omar']\nfather = {'Sara': 'Omar', 'Omar': 'Omar'}\nloves = {('Sara', 'Omar')}\nprint('exists x loves father:', any((x, father[x]) in loves for x in domain))\nprint('all x loves father:', all((x, father[x]) in loves for x in domain))",
          explanation: {
            ar: "نموذج صغير يحسم صيغتين مختلفتي مكمم.",
            en: "Small model deciding two differently quantified formulas.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نموذج مضاد",
          en: "Exercise 2: countermodel",
        },
        prompt: {
          ar: "ابنِ نموذجًا مضادًا لادعاء: من ∃x P(x) يلزم ∀x P(x).",
          en: "Build a countermodel to the claim: from ∃x P(x) follows ∀x P(x).",
        },
        requirements: {
          ar: ["فردان على الأقل ومحمول جزئي.", "مقدمة صادقة ونتيجة كاذبة."],
          en: [
            "At least two individuals, partial predicate.",
            "True premise, false conclusion.",
          ],
        },
        solution: {
          language: "python",
          code: "domain = ['a', 'b']\nP = {'a'}\nprint('exists P:', bool(P), 'all P:', P == set(domain))",
          explanation: {
            ar: "شاهد واحد وفرد مخالف يهدم لزومًا مدعى.",
            en: "One witness and one non-member destroy claimed entailment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منطق أولي حدود ومحمولات ومكممات أفراد.",
      "نموذج عالم تفسير يحسم صدق صيغ.",
      "صلاحية كل نماذج وإرضاء نموذج واحد.",
      "نموذج مضاد يهدم لزومًا دلاليًا.",
    ],
    takeawaysEn: [
      "First-order logic: terms, predicates, individual quantifiers.",
      "A model is an interpretation world deciding formula truth.",
      "Validity is all models; satisfiability is one model.",
      "A countermodel destroys semantic entailment.",
    ],
    glossary: [
      {
        term: "First-Order Logic",
        termAr: "منطق أولي",
        definition: {
          ar: "تكميم على أفراد مجال بمحمولات ودوال.",
          en: "Quantification over domain individuals with predicates and functions.",
        },
      },
      {
        term: "Model",
        termAr: "نموذج",
        definition: {
          ar: "مجال وتفسير رموز يحسم صدق صيغ.",
          en: "Domain and symbol interpretation deciding formula truth.",
        },
      },
      {
        term: "Validity",
        termAr: "صلاحية",
        definition: {
          ar: "صدق صيغة في كل نموذج ممكن.",
          en: "Formula truth in every possible model.",
        },
      },
      {
        term: "Semantic Entailment",
        termAr: "استلزام دلالي",
        definition: {
          ar: "كل نموذج مقدمات نموذج نتيجة.",
          en: "Every premises model is a conclusion model.",
        },
      },
      {
        term: "Countermodel",
        termAr: "نموذج مضاد",
        definition: {
          ar: "عالم مقدمات صادقة ونتيجة كاذبة.",
          en: "World with true premises and false conclusion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "domain = ['Sara', 'Omar', 'Lina']\nstudents = {'Sara', 'Lina'}\npasses = {'Sara', 'Omar', 'Lina'}\nprint('every student passes:', all((x not in students) or (x in passes) for x in domain))\nprint('some student passes:', any(x in students and x in passes for x in domain))",
    quiz: [
      {
        questionAr: "حد في منطق أولي هو؟",
        questionEn: "A term in first-order logic is?",
        optionsAr: [
          "دعوى صادقة أو كاذبة",
          "تعبير يسمي فردًا كثابت أو دالة",
          "مكمم فقط",
          "نموذج كامل",
        ],
        optionsEn: [
          "True-or-false claim",
          "Expression naming an individual, like constant or function",
          "Quantifier only",
          "Complete model",
        ],
        answer: 1,
        explanationAr: "صيغة تدعي وحد يسمي.",
        explanationEn: "Formula claims; term names.",
      },
      {
        questionAr: "صيغة صالحة تعني؟",
        questionEn: "A valid formula means?",
        optionsAr: [
          "صادقة في نموذج واحد",
          "كاذبة في كل نموذج",
          "صادقة في كل نموذج",
          "بلا مجال",
        ],
        optionsEn: [
          "True in one model",
          "False in every model",
          "True in every model",
          "No domain",
        ],
        answer: 2,
        explanationAr: "صلاحية عموم دلالي كامل.",
        explanationEn: "Validity is complete semantic generality.",
      },
      {
        questionAr: "نموذج مضاد يهدم؟",
        questionEn: "A countermodel destroys?",
        optionsAr: [
          "كل منطق",
          "مجالًا واحدًا فقط بلا أثر",
          "تعريف محمول",
          "لزومًا دلاليًا مدعى",
        ],
        optionsEn: [
          "All logic",
          "One domain with no effect",
          "Predicate definition",
          "A claimed semantic entailment",
        ],
        answer: 3,
        explanationAr: "مقدمات صادقة ونتيجة كاذبة في عالم واحد.",
        explanationEn: "True premises and false conclusion in one world.",
      },
      {
        questionAr: "تكميم أولي يكون على؟",
        questionEn: "First-order quantification is over?",
        optionsAr: [
          "أفراد مجال فقط",
          "مجموعات ومحمولات",
          "نماذج كاملة",
          "براهين فقط",
        ],
        optionsEn: [
          "Domain individuals only",
          "Sets and predicates",
          "Complete models",
          "Proofs only",
        ],
        answer: 0,
        explanationAr: "تكميم مجموعات منطق أعلى رتبة.",
        explanationEn: "Set quantification is higher-order logic.",
      },
    ],
  },
  {
    slug: "decidability-godel",
    titleAr: "قابلية الحسم وحدود المنطق وغودل (Decidability & Gödel)",
    titleEn: "Decidability, Limits of Logic, and Gödel",
    summaryAr:
      "ما الذي يمكن خوارزمية حسمه وما يستحيل؟ مشكلة توقف وعدم اكتمال غودل واتساق أنظمة. حدود عميقة لا تعني عبثًا بل خريطة قدرة دقيقة.",
    summaryEn:
      "What can an algorithm decide and what is impossible? The halting problem, Gödel incompleteness, and system consistency. Deep limits are not futility but a precise capability map.",
    duration: "100 دقيقة",
    source: "https://forallx.openlogicproject.org/",
    prerequisitesAr: ["منطق أولي ونماذج وبراهين صورية من الدروس السابقة."],
    prerequisitesEn: [
      "First-order logic, models, and formal proof from previous lessons.",
    ],
    objectivesAr: [
      "تعريف قابلية حسم مسألة بخوارزمية منتهية.",
      "شرح مشكلة توقف وبرهان قطرنة مبسطًا.",
      "بيان نظريتي عدم اكتمال غودل بلا مبالغة.",
      "التمييز بين غير قابل حسم وصعب حسابيًا.",
      "استنتاج حدود تحقق برامج ومواصفات واقعية.",
    ],
    objectivesEn: [
      "Define decidability by a terminating algorithm.",
      "Explain the halting problem and simplified diagonal proof.",
      "State Gödel's incompleteness theorems without exaggeration.",
      "Distinguish undecidable from computationally hard.",
      "Infer realistic program-verification and specification limits.",
    ],
    explanationAr: [
      "مسألة قابلة حسم (Decidable) إن خوارزمية تنتهي دائمًا بإجابة صحيحة نعم أو لا لكل مدخل. منطق قضايا قابل حسم بجدول أو SAT، ومنطق أولي كامل غير قابل حسم عمومًا رغم اكتمال برهانه: برهان موجود إن لزم لكن بحثه قد لا ينتهي إن لم يلزم.",
      "مشكلة توقف (Halting Problem): لا برنامج عام يقرر هل أي برنامج على أي مدخل يتوقف أم يدور للأبد. برهان قطرنة يبني برنامجًا يعاكس حكم المقرر المفترض على نفسه فيتناقض. حدود تحقق: لا فاحص عام كامل لصحة كل برامج، بل أدوات مقيدة ومواصفات جزئية وبراهين بشرية آلية.",
      "غودل: أي نظام صوري متسق قوي بما يكفي لحساب أعداد طبيعية أساسي فيه قضية صادقة غير قابلة برهان داخله، ولا يبرهن اتساق نفسه داخليًا إن كان متسقًا. لا يعني كل شيء نسبيًا أو رياضيات منهارة؛ يعني أنظمة غنية لا تستنفد صدقها بقواعدها وحدها.",
    ],
    explanationEn: [
      "A problem is decidable if an algorithm always terminates with correct yes or no for every input. Propositional logic is decidable by table or SAT; full first-order logic is undecidable in general despite proof completeness: a proof exists if entailed, but searching may never end if not.",
      "The halting problem: no general program decides whether any program on any input halts or loops forever. Diagonal proof builds a program contradicting the assumed decider's verdict on itself. Verification limit: no complete general checker for all program correctness, only restricted tools, partial specifications, and human-machine proofs.",
      "Gödel: any consistent formal system strong enough for basic natural-number arithmetic contains a true statement unprovable inside it, and cannot prove its own consistency internally if consistent. It does not mean everything is relative or mathematics collapsed; rich systems do not exhaust their truth by their rules alone.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) محاكاة محدودة بخطوات قصوى تنتهي دائمًا. (2) سؤال مقيد بحد قابل حسم بمحاكاة مباشرة. (3) سؤال توقف عام بلا حد غير قابل حسم خوارزميًا.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Bounded simulation with maximum steps always terminates. (2) A bounded question is decidable by direct simulation. (3) General unbounded halting is algorithmically undecidable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def halts_simple(steps, limit=1000):\n    return steps <= limit\nprint('bounded simulation decides bounded question:', halts_simple(500), halts_simple(5000))\nprint('general halting for any program: undecidable')",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "bounded simulation decides bounded question: True False\ngeneral halting for any program: undecidable",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "قابل حسم وصعب وغير قابل",
          en: "Decidable, hard, and undecidable",
        },
        paragraphs: {
          ar: [
            "SAT قابل حسم لكنه NP-كامل صعب أسوأ حالة؛ توقف غير قابل حسم أصلًا مهما زمن وذاكرة. خلط صعب بمستحيل يفسد قرارات هندسية: صعب يعالج بتقريب وتقييد وبحث ذكي، وغير قابل يعالج بتضييق مسألة أو مواصفة جزئية.",
            "أجزاء منطق أولي مقيدة قابلة حسم وتستخدم في تحقق وقواعد بيانات؛ اختيار جزء معبر بما يكفي وقابل حسم فن تصميم أنظمة.",
          ],
          en: [
            "SAT is decidable but NP-complete hard in worst case; halting is undecidable at all however much time and memory. Confusing hard with impossible corrupts engineering decisions: hard is treated by approximation, restriction, and smart search; undecidable by narrowing the problem or partial specification.",
            "Restricted first-order fragments are decidable and used in verification and databases; choosing a fragment expressive enough yet decidable is systems-design art.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "problems = {'propositional SAT': 'decidable, NP-complete', 'halting': 'undecidable', 'sorting': 'decidable, polynomial'}\nfor name, kind in problems.items():\n    print(name, '-', kind)",
          explanation: {
            ar: "تصنيف مسائل بين صعب قابل حسم ومستحيل حسم.",
            en: "Classifying problems between hard-decidable and undecidable.",
          },
          expectedOutput:
            "propositional SAT - decidable, NP-complete\nhalting - undecidable\nsorting - decidable, polynomial",
        },
      },
      {
        title: {
          ar: "قطرنة توقف مبسطة",
          en: "Simplified halting diagonalization",
        },
        paragraphs: {
          ar: [
            "افترض مقرر توقف H(برنامج، مدخل) يجيب دائمًا. ابنِ D يأخذ برنامجًا ويسأل H عنه على نفسه: إن قال يتوقف دار D للأبد، وإن قال يدور توقف D. شغّل D على نفسه فيعاكس حكم H حتمًا، تناقض يهدم افتراض وجود H.",
            "بنية قطرنة ذاتية مرجع تظهر في كانتور وغودل وحدود حساب، فكرة عميقة واحدة بأثواب متعددة.",
          ],
          en: [
            "Assume a halting decider H(program, input) always answers. Build D taking a program and asking H about it on itself: if H says halts, D loops forever; if H says loops, D halts. Run D on itself and it necessarily contradicts H's verdict—a contradiction destroying H's assumed existence.",
            "Self-referential diagonal structure appears in Cantor, Gödel, and computation limits—one deep idea in many garments.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def diagonal(decider_says_halts):\n    return not decider_says_halts\nfor verdict in [True, False]:\n    print('decider says halts', verdict, 'diagonal halts', diagonal(verdict), 'contradiction')",
          explanation: {
            ar: "برنامج قطري يعاكس حكم مقرر مفترض على نفسه.",
            en: "Diagonal program contradicting an assumed decider on itself.",
          },
          expectedOutput:
            "decider says halts True diagonal halts False contradiction\ndecider says halts False diagonal halts True contradiction",
        },
        table: {
          title: {
            ar: "قرار: كيف تتعامل مع حد؟",
            en: "Decision: how to handle a limit?",
          },
          headers: {
            ar: ["الحد", "الاستجابة الهندسية", "مثال"],
            en: ["Limit", "Engineering response", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "مسألة صعبة NP",
                "بحث ذكي وتقريب وتقييد",
                "SAT بفاحص حديث ومواصفة مقيدة",
              ],
              cellsEn: [
                "NP-hard problem",
                "Smart search, approximation, restriction",
                "SAT with modern solver and restricted spec",
              ],
            },
            {
              cellsAr: [
                "غير قابل حسم عام",
                "تضييق مسألة ومواصفة جزئية",
                "فحص توقف بحد خطوات أو أنواع مقيدة",
              ],
              cellsEn: [
                "General undecidable",
                "Narrow problem, partial specification",
                "Bounded halting check or restricted types",
              ],
            },
            {
              cellsAr: [
                "عدم اكتمال نظام غني",
                "أدوات متعددة ومراجعة خارجية",
                "تحقق مقيد وبرهان بشري آلي",
              ],
              cellsEn: [
                "Rich-system incompleteness",
                "Multiple tools and external review",
                "Restricted verification and human-machine proof",
              ],
            },
            {
              cellsAr: [
                "جزء منطق معبر زائد",
                "اختيار جزء قابل حسم",
                "مواصفة قواعد بيانات مقيدة",
              ],
              cellsEn: [
                "Over-expressive logic fragment",
                "Choose decidable fragment",
                "Restricted database specification",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "غودل بلا مبالغة",
          en: "Gödel without exaggeration",
        },
        paragraphs: {
          ar: [
            "نظرية أولى: نظام متسق قوي حسابيًا فيه قضية غودل تقول ضمنيًا «لست قابلة برهان هنا» صادقة إن اتسق نظام وغير قابلة برهان داخله. ثانية: نظام لا يبرهن اتساقه بصيغته الداخلية إن كان متسقًا، فثقة اتساق من خارج أو نظام أقوى.",
            "لا تعني نظرية أن برامج لا تتحقق أو رياضيات رأي؛ تعني حدود استنفاد صوري لأنظمة غنية. هندسة تستجيب بمواصفات مقيدة وأدوات متعددة ومراجعة بشرية.",
          ],
          en: [
            'First theorem: a consistent arithmetically strong system contains a Gödel sentence implicitly saying "I am not provable here", true if the system is consistent and unprovable inside it. Second: the system cannot prove its own consistency in its internal form if consistent; consistency trust comes from outside or a stronger system.',
            "The theorem does not mean programs cannot be verified or mathematics is opinion; it marks formal-exhaustion limits of rich systems. Engineering responds with restricted specifications, multiple tools, and human review.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print('consistent + strong arithmetic -> true but unprovable sentence exists')\nprint('does not imply: mathematics is arbitrary')",
          explanation: {
            ar: "بيان دقيق لعدم اكتمال بلا استنتاجات مبالغ فيها.",
            en: "Precise incompleteness statement without exaggerated conclusions.",
          },
          expectedOutput:
            "consistent + strong arithmetic -> true but unprovable sentence exists\ndoes not imply: mathematics is arbitrary",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: غير قابل حسم لا يعني بلا حلول جزئية",
            en: "Note: undecidable does not mean no partial solutions",
          },
          body: {
            ar: "أدوات مقيدة تحسم حالات واقعية كثيرة رغم استحالة مقرر عام كامل.",
            en: "Restricted tools decide many real cases despite impossibility of a complete general decider.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط صعب بمستحيل",
          en: "Pitfall: confusing hard with impossible",
        },
        body: {
          ar: "SAT صعب قابل حسم وتوقف غير قابل حسم أصلًا.",
          en: "SAT is hard-decidable; halting is undecidable at all.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: غودل يهدم رياضيات",
          en: "Pitfall: Gödel destroys mathematics",
        },
        body: {
          ar: "حد استنفاد صوري لأنظمة غنية لا نسبية صدق عامة.",
          en: "Formal-exhaustion limit of rich systems, not general truth relativism.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فاحص عام كامل لبرامج",
          en: "Pitfall: complete general program checker",
        },
        body: {
          ar: "توقف يمنع مقرر صحة عامًا لكل برنامج ومواصفة.",
          en: "Halting forbids a general correctness decider for every program and specification.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صنّف مسائل",
          en: "Exercise 1: classify problems",
        },
        prompt: {
          ar: "صنّف: فرز قائمة، SAT، توقف عام، فحص نوع برنامج بسيط، مع تعليل حسم وصعوبة.",
          en: "Classify: list sorting, SAT, general halting, simple program type checking, justifying decidability and hardness.",
        },
        requirements: {
          ar: ["حكم لكل مسألة بتعليل.", "تمييز صعب من مستحيل."],
          en: [
            "Verdict per problem with justification.",
            "Distinguish hard from impossible.",
          ],
        },
        solution: {
          language: "python",
          code: "items = [('sorting', 'decidable easy'), ('SAT', 'decidable hard'), ('halting', 'undecidable'), ('simple type check', 'decidable')]\nfor name, kind in items:\n    print(name, kind)",
          explanation: {
            ar: "تصنيف يفرق صعوبة عملية من استحالة خوارزمية.",
            en: "Classification separating practical hardness from algorithmic impossibility.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قطرنة بشرحك",
          en: "Exercise 2: diagonalization in your words",
        },
        prompt: {
          ar: "اشرح برهان توقف ببرنامج قطري يعاكس مقررًا مفترضًا على نفسه في خمس خطوات مرقمة.",
          en: "Explain halting proof by a diagonal program contradicting an assumed decider on itself in five numbered steps.",
        },
        requirements: {
          ar: [
            "افتراض مقرر وبناء قطري وتشغيل ذاتي.",
            "تناقض صريح في خطوة أخيرة.",
          ],
          en: [
            "Assume decider, build diagonal, self-run.",
            "Explicit contradiction in final step.",
          ],
        },
        solution: {
          language: "python",
          code: "steps = ['assume decider H', 'build D opposing H on itself', 'run D on D', 'H verdict is contradicted either way', 'therefore H cannot exist']\nfor i, s in enumerate(steps, 1):\n    print(i, s)",
          explanation: {
            ar: "قطرنة ذاتية مرجع تهدم مقرر توقف عامًا.",
            en: "Self-referential diagonalization destroying a general halting decider.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قابل حسم خوارزمية منتهية صحيحة لكل مدخل.",
      "توقف غير قابل حسم بقطرنة ذاتية مرجع.",
      "غودل حد استنفاد أنظمة غنية متسقة.",
      "صعب يعالج بحثًا ومستحيل يعالج تضييقًا.",
    ],
    takeawaysEn: [
      "Decidable means a terminating correct algorithm for every input.",
      "Halting is undecidable by self-referential diagonalization.",
      "Gödel limits formal exhaustion of rich consistent systems.",
      "Hard is treated by search; impossible by narrowing.",
    ],
    glossary: [
      {
        term: "Decidable",
        termAr: "قابل حسم",
        definition: {
          ar: "خوارزمية منتهية صحيحة لكل مدخل مسألة.",
          en: "Terminating correct algorithm for every problem input.",
        },
      },
      {
        term: "Halting Problem",
        termAr: "مشكلة توقف",
        definition: {
          ar: "قرار توقف أي برنامج على أي مدخل، غير قابل حسم.",
          en: "Deciding any program halting on any input, undecidable.",
        },
      },
      {
        term: "Diagonalization",
        termAr: "قطرنة",
        definition: {
          ar: "بناء ذاتي مرجع يعاكس افتراض اكتمال أو مقرر.",
          en: "Self-referential construction contradicting completeness or decider assumption.",
        },
      },
      {
        term: "Incompleteness",
        termAr: "عدم اكتمال",
        definition: {
          ar: "قضية صادقة غير قابلة برهان داخل نظام غني متسق.",
          en: "True statement unprovable inside a rich consistent system.",
        },
      },
      {
        term: "Consistency",
        termAr: "اتساق",
        definition: {
          ar: "غياب اشتقاق قضية ونفيها معًا في نظام.",
          en: "No derivation of both a statement and its negation in a system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def halts_simple(steps, limit=1000):\n    return steps <= limit\nprint('bounded simulation decides bounded question:', halts_simple(500), halts_simple(5000))\nprint('general halting for any program: undecidable')",
    quiz: [
      {
        questionAr: "SAT تصنيفها؟",
        questionEn: "SAT classification?",
        optionsAr: [
          "غير قابلة حسم",
          "سهلة دائمًا خطية",
          "قابلة حسم صعبة NP-كاملة",
          "بلا خوارزمية منتهية",
        ],
        optionsEn: [
          "Undecidable",
          "Always easy linear",
          "Decidable, NP-complete hard",
          "No terminating algorithm",
        ],
        answer: 2,
        explanationAr: "تعداد منتهٍ يحسمها وبحث ذكي يسرع واقعيًا.",
        explanationEn:
          "Finite enumeration decides it; smart search speeds real cases.",
      },
      {
        questionAr: "مشكلة توقف نتيجتها؟",
        questionEn: "Halting problem result?",
        optionsAr: [
          "مقرر بطيء فقط",
          "تحل بذاكرة أكبر دائمًا",
          "خاصة بلغة واحدة",
          "لا مقرر عام منتهٍ صحيح لكل برنامج ومدخل",
        ],
        optionsEn: [
          "Only a slow decider",
          "Always solved by more memory",
          "Specific to one language",
          "No general terminating correct decider for every program and input",
        ],
        answer: 3,
        explanationAr: "قطرنة تهدم أي مقرر مفترض.",
        explanationEn: "Diagonalization destroys any assumed decider.",
      },
      {
        questionAr: "غودل أولى تعني؟",
        questionEn: "Gödel's first theorem means?",
        optionsAr: [
          "نظام غني متسق فيه صادقة غير قابلة برهان داخله",
          "رياضيات متناقضة حتمًا",
          "كل قضية قابلة برهان",
          "لا صدق رياضي",
        ],
        optionsEn: [
          "Rich consistent system contains a true statement unprovable inside it",
          "Mathematics necessarily contradictory",
          "Every statement provable",
          "No mathematical truth",
        ],
        answer: 0,
        explanationAr: "حد استنفاد صوري لا انهيار صدق.",
        explanationEn: "Formal-exhaustion limit, not truth collapse.",
      },
      {
        questionAr: "استجابة هندسية لغير قابل حسم؟",
        questionEn: "Engineering response to undecidability?",
        optionsAr: [
          "انتظار حاسوب أسرع فقط",
          "تضييق مسألة ومواصفة جزئية وأدوات مقيدة",
          "تجاهل مواصفات",
          "ادعاء فاحص كامل",
        ],
        optionsEn: [
          "Only wait for faster computer",
          "Narrow problem, partial specification, restricted tools",
          "Ignore specifications",
          "Claim a complete checker",
        ],
        answer: 1,
        explanationAr: "حالات واقعية كثيرة تحسم بتقييد ذكي.",
        explanationEn: "Many real cases are decided by smart restriction.",
      },
    ],
  },
];
