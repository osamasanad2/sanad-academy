import type { CourseLesson } from "@/data/course-types";

export const discreteUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "boolean-algebra-circuits",
    titleAr:
      "الجبر البولياني (Boolean Algebra) والدوائر المنطقية (Logic Circuits): بوابات (Gates) وتبسيط (Simplification)",
    titleEn: "Boolean algebra and logic circuits: gates and simplification",
    summaryAr:
      "الجبر البولياني (Boolean Algebra) حساب قيمتين 0 و1 بعمليات AND وOR وNOT، وهو رياضيات الدوائر الرقمية (Digital Circuits) وشروط البرامج معًا. تتعلّم البوابات (Logic Gates) والصيغ الطبيعية (Normal Forms) والتبسيط بقوانين الجبر وخريطة كارنو (Karnaugh Map) وبوابات NAND وNOR الشاملة.",
    summaryEn:
      "Boolean algebra computes with values 0 and 1 under AND, OR, and NOT; it is the mathematics of digital circuits and program conditions together. You learn logic gates, normal forms, simplification by algebraic laws and Karnaugh maps, and universal NAND and NOR gates.",
    duration: "85 دقيقة",
    source: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: [
      "الدرس السابق: الرسوم الموزونة ودايكسترا.",
      "منطق القضايا ودي مورغان من الوحدة الأولى.",
    ],
    prerequisitesEn: [
      "Previous lesson: weighted graphs and Dijkstra.",
      "Propositional logic and De Morgan from unit one.",
    ],
    objectivesAr: [
      "ترجمة دالة بوليانية بين جدول حقيقة وصيغة وبوابات.",
      "تطبيق قوانين الجبر البولياني لتبسيط تعبير مع الحفاظ على التكافؤ.",
      "بناء صيغة طبيعية فصلية (DNF) من صفوف الصدق.",
      "تبسيط دالة بمتغيرات قليلة بخريطة كارنو (Karnaugh Map).",
      "إثبات شمولية NAND وNOR ببناء العمليات الأساسية منهما.",
    ],
    objectivesEn: [
      "Translate a Boolean function between truth table, formula, and gates.",
      "Apply Boolean algebra laws to simplify an expression preserving equivalence.",
      "Build a disjunctive normal form (DNF) from true rows.",
      "Simplify a few-variable function with a Karnaugh map.",
      "Prove NAND and NOR universality by building basic operations from them.",
    ],
    explanationAr: [
      "الجبر البولياني (Boolean Algebra) قيمه 0 و1 وعملياته العطف AND والفصل OR والنفي NOT، وهي روابط المنطق نفسها بثوب حسابي. قوانينه: التبديل والتجميع والتوزيع، والهوية x+0=x وx·1=x، والمتممة x+x̄=1 وx·x̄=0، والامتصاص x+xy=x، ودي مورغان. كل قانون تكافؤ منطقي قابل للفحص بجدول حقيقة.",
      "البوابة المنطقية (Logic Gate) تنفيذ فيزيائي لعملية: AND وOR وNOT وNAND وNOR وXOR. دائرة تركيبية (Combinational Circuit) مخرجها دالة في مدخلاتها الحالية فقط، كجامع ثنائي يضيف بتين بحمل. كل دالة بوليانية لها دائرة، والسؤال الهندسي أقل بوابات وأسرع مسار.",
      "الصيغة الطبيعية الفصلية (Disjunctive Normal Form) فصلُ حدود كلٌّ منها عطف متغيرات أو نفيها، تُبنى من صفوف صدق جدول الحقيقة: كل صف صادق حدٌّ يصفه. تضمن وجود تمثيل لأي دالة، لكنها قد تكون ضخمة؛ التبسيط بالجبر أو خريطة كارنو (Karnaugh Map) يجمع الصفوف المتجاورة في حدود أقصر لمتغيرات قليلة بصريًا.",
      "بوابة NAND وحدها شاملة (Universal): NOT من ربط مدخليها، وAND بنفي NAND، وOR بدي مورغان من نفي المدخلات ثم NAND. NOR شاملة بالمثل. شمولية بوابة واحدة تبسّط التصنيع: شرائح كاملة من نوع بوابة مكرر. في البرامج، تبسيط شرط معقد بالقوانين نفسها يقلل فروعًا وأخطاء، بشرط إثبات التكافؤ.",
    ],
    explanationEn: [
      "Boolean algebra has values 0 and 1 with operations AND, OR, NOT, the same connectives as logic in arithmetic dress. Laws: commutativity, associativity, distributivity, identity x+0=x and x·1=x, complement x+x̄=1 and x·x̄=0, absorption x+xy=x, and De Morgan. Every law is a logical equivalence checkable by truth table.",
      "A logic gate is a physical operation implementation: AND, OR, NOT, NAND, NOR, XOR. A combinational circuit output depends only on current inputs, like a binary adder adding two bits with carry. Every Boolean function has a circuit; the engineering question is fewest gates and fastest path.",
      "Disjunctive normal form is a disjunction of terms, each a conjunction of variables or negations, built from true rows of the truth table: each true row is a describing term. It guarantees a representation for any function but may be huge; simplification by algebra or Karnaugh map groups adjacent rows into shorter terms visually for few variables.",
      "NAND alone is universal: NOT by tying its inputs, AND by negating NAND, OR by De Morgan from negated inputs then NAND. NOR is likewise universal. One-gate universality simplifies manufacturing: whole chips from one repeated gate type. In programs, simplifying a complex condition by the same laws reduces branches and bugs, provided equivalence is proved.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "بوابة AND واحدة: مخرجها 1 فقط إذا كان المدخلان 1.",
            "(1) كل توليفات مدخلين ثنائيين. (2) المخرج عطف المدخلين بعملية &. (3) الطباعة تعرض جدول الحقيقة كاملًا. غيّر العملية إلى | ولاحظ بوابة OR.",
          ],
          en: [
            "One AND gate: output 1 only if both inputs are 1.",
            "(1) All combinations of two binary inputs. (2) Output is conjunction of inputs via &. (3) Printing shows the full truth table. Change the operation to | and notice the OR gate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for x in [0, 1]:\n    for y in [0, 1]:\n        print(x, y, x & y)",
          explanation: {
            ar: "جدول حقيقة بوابة AND.",
            en: "Truth table of an AND gate.",
          },
          expectedOutput: "0 0 0\n0 1 0\n1 0 0\n1 1 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جدول قبل تبسيط",
            en: "Tip: table before simplification",
          },
          body: {
            ar: "اكتب جدول الحقيقة أولًا؛ التبسيط يجب أن يحفظ كل صف.",
            en: "Write the truth table first; simplification must preserve every row.",
          },
        },
      },
      {
        title: {
          ar: "تبسيط بالجبر والامتصاص",
          en: "Simplification by algebra and absorption",
        },
        paragraphs: {
          ar: [
            "التعبير x + x̄y يبسَّط إلى x + y: بتوزيع أو بجدول حقيقة، فإذا صدق x صدق الكل، وإذا كذب بقي y حاكمًا. بوابات أقل ومسار أقصر بلا تغيير وظيفة.",
            "الامتصاص x + xy = x لأن xy لا يضيف صدقًا فوق x. البحث عن أنماط امتصاص ودي مورغان أول خطوات تبسيط شرط برمجي أو دائرة.",
          ],
          en: [
            "Expression x + x̄y simplifies to x + y: by distribution or truth table, if x is true all is true, and if x false, y governs. Fewer gates and shorter path, same function.",
            "Absorption x + xy = x because xy adds no truth beyond x. Hunting absorption and De Morgan patterns is the first step in simplifying a program condition or circuit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for x in [0, 1]:\n    for y in [0, 1]:\n        print(x, y, x | ((1 - x) & y), x | y)",
          explanation: {
            ar: "عمودا التعبير الأصلي والمبسط متطابقان.",
            en: "Original and simplified expression columns match.",
          },
          expectedOutput: "0 0 0 0\n0 1 1 1\n1 0 1 1\n1 1 1 1",
        },
        table: {
          title: {
            ar: "قرار: أي تمثيل للدالة؟",
            en: "Decision: which function representation?",
          },
          headers: {
            ar: ["الحاجة", "التمثيل", "السبب"],
            en: ["Need", "Representation", "Reason"],
          },
          rows: [
            {
              cellsAr: ["فحص كل الحالات", "جدول حقيقة", "صف لكل توليفة"],
              cellsEn: [
                "Check all cases",
                "Truth table",
                "Row per combination",
              ],
            },
            {
              cellsAr: [
                "بناء مضمون لأي دالة",
                "صيغة طبيعية فصلية",
                "حد لكل صف صادق",
              ],
              cellsEn: ["Guaranteed construction", "DNF", "Term per true row"],
            },
            {
              cellsAr: [
                "أقل بوابات لمتغيرات قليلة",
                "كارنو وتبسيط",
                "تجميع متجاورات",
              ],
              cellsEn: [
                "Fewest gates, few variables",
                "Karnaugh and simplification",
                "Group adjacencies",
              ],
            },
            {
              cellsAr: ["تصنيع موحد", "NAND فقط", "بوابة شاملة واحدة"],
              cellsEn: [
                "Uniform manufacturing",
                "NAND only",
                "One universal gate",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كارنو تجميع بصري",
            en: "Note: Karnaugh is visual grouping",
          },
          body: {
            ar: "خلايا متجاورة في الخريطة تختلف بمتغير واحد فتندمج حدًّا أقصر.",
            en: "Adjacent map cells differ in one variable and merge into a shorter term.",
          },
        },
      },
      {
        title: {
          ar: "شمولية NAND وجامع ثنائي",
          en: "NAND universality and a binary adder",
        },
        paragraphs: {
          ar: [
            "من NAND: النفي ربط مدخلين، والعطف نفي NAND، والفصل NAND لنفيي المدخلين بدي مورغان. ثلاث عمليات أساسية من بوابة واحدة تثبت الشمولية.",
            "جامع نصفي (Half Adder) لبتين: المجموع XOR والحمل AND. جامع كامل يضيف حملًا داخلًا. هكذا تُبنى وحدة حساب المعالج من بوابات بسيطة مكدسة.",
          ],
          en: [
            "From NAND: NOT ties inputs, AND negates NAND, OR is NAND of negated inputs by De Morgan. Three basic operations from one gate prove universality.",
            "A half adder for two bits: sum is XOR, carry is AND. A full adder adds a carry-in. Thus a processor arithmetic unit builds from stacked simple gates.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def nand(x, y):\n    return 1 - (x & y)\nprint(nand(1, 1), nand(1, 0))\nfor x in [0, 1]:\n    for y in [0, 1]:\n        print(x, y, x ^ y, x & y)",
          explanation: {
            ar: "بوابة NAND وجامع نصفي بمجموع وحمل.",
            en: "NAND gate and half adder with sum and carry.",
          },
          expectedOutput: "0 1\n0 0 0 0\n0 1 1 0\n1 0 1 0\n1 1 0 1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تبسيط بلا تكافؤ",
            en: "Warning: simplification without equivalence",
          },
          body: {
            ar: "كل تبسيط ادعاء تكافؤ؛ افحصه بجدول أو قانون مسمّى قبل اعتماده.",
            en: "Every simplification claims equivalence; check by table or named law before trusting it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توزيع بولياني كحساب عادي",
          en: "Mistake: Boolean distribution as ordinary arithmetic",
        },
        body: {
          ar: "قوانين تشبه الحساب وتختلف: x+x=x لا 2x.",
          en: "Laws resemble arithmetic and differ: x+x=x, not 2x.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DNF ضخمة بلا تبسيط",
          en: "Mistake: huge DNF without simplification",
        },
        body: {
          ar: "وجود تمثيل لا يعني كفاءته؛ بسّط بالجبر أو كارنو.",
          en: "Existence of representation is not efficiency; simplify by algebra or Karnaugh.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نفي بلا قلب رابط",
          en: "Mistake: negation without flipping connective",
        },
        body: {
          ar: "دي مورغان يقلب AND وOR عند توزيع النفي.",
          en: "De Morgan flips AND and OR when distributing negation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بسّط وتحقق",
          en: "Exercise: simplify and verify",
        },
        prompt: {
          ar: "بسّط x·y + x·ȳ جبريًا وتحقق بجدول حقيقة كامل.",
          en: "Simplify x·y + x·ȳ algebraically and verify with a full truth table.",
        },
        requirements: {
          ar: ["قانون مسمّى لكل خطوة.", "جدول يطابق الأصلي والمبسط."],
          en: [
            "Named law per step.",
            "Table matching original and simplified.",
          ],
        },
        hint: {
          ar: "إخراج x عاملًا: x(y+ȳ)=x.",
          en: "Factor x: x(y+ȳ)=x.",
        },
        solution: {
          language: "python",
          code: "for x in [0,1]:\n    for y in [0,1]:\n        print(x, y, (x & y) | (x & (1-y)), x)",
          explanation: {
            ar: "التعبير يساوي x في كل الصفوف.",
            en: "Expression equals x in every row.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: OR من NAND فقط",
          en: "Exercise: OR from NAND only",
        },
        prompt: {
          ar: "ابنِ OR باستخدام NAND وحدها وافحص جدولها.",
          en: "Build OR using only NAND and check its table.",
        },
        requirements: {
          ar: ["نفي مدخلات بـNAND مربوطة.", "جدول يطابق OR."],
          en: ["Negate inputs with tied NAND.", "Table matching OR."],
        },
        hint: {
          ar: "x+y = NAND(¬x, ¬y) بدي مورغان.",
          en: "x+y = NAND(¬x, ¬y) by De Morgan.",
        },
        solution: {
          language: "python",
          code: "def nand(a,b): return 1-(a&b)\nfor x in [0,1]:\n    for y in [0,1]:\n        print(x,y,nand(nand(x,x),nand(y,y)),x|y)",
          explanation: {
            ar: "بناء NAND يطابق OR في كل صف.",
            en: "NAND construction matches OR in every row.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البولياني منطق القضايا بثوب حساب 0 و1.",
      "كل دالة لها DNF من صفوف صدقها.",
      "التبسيط بالجبر وكارنو يقلل البوابات مع حفظ التكافؤ.",
      "NAND وNOR شاملتان وحدهما.",
      "الجامع الثنائي XOR للمجموع وAND للحمل.",
    ],
    takeawaysEn: [
      "Boolean algebra is propositional logic as 0-1 arithmetic.",
      "Every function has a DNF from its true rows.",
      "Algebra and Karnaugh simplification cut gates preserving equivalence.",
      "NAND and NOR are each universal alone.",
      "Binary adder: XOR for sum, AND for carry.",
    ],
    glossary: [
      {
        term: "Boolean algebra",
        termAr: "الجبر البولياني",
        definition: {
          ar: "حساب قيمتين بعمليات AND وOR وNOT.",
          en: "Two-value arithmetic with AND, OR, NOT.",
        },
      },
      {
        term: "Logic gate",
        termAr: "البوابة المنطقية",
        definition: {
          ar: "تنفيذ فيزيائي لعملية بوليانية.",
          en: "Physical implementation of a Boolean operation.",
        },
      },
      {
        term: "Disjunctive normal form",
        termAr: "الصيغة الطبيعية الفصلية",
        definition: {
          ar: "فصل حدود عطفية من صفوف الصدق.",
          en: "Disjunction of conjunction terms from true rows.",
        },
      },
      {
        term: "Karnaugh map",
        termAr: "خريطة كارنو",
        definition: {
          ar: "تجميع بصري لخلايا متجاورة للتبسيط.",
          en: "Visual grouping of adjacent cells for simplification.",
        },
      },
      {
        term: "Universal gate",
        termAr: "البوابة الشاملة",
        definition: {
          ar: "بوابة وحدها تبني كل العمليات.",
          en: "One gate building all operations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print([(x, y, x | y) for x in [0,1] for y in [0,1]])",
    quiz: [
      {
        questionAr: "تبسيط x + xy بقانون الامتصاص؟",
        questionEn: "Simplify x + xy by absorption?",
        optionsAr: ["y", "xy", "x", "1"],
        optionsEn: ["y", "xy", "x", "1"],
        answer: 2,
        explanationAr: "xy لا يضيف صدقًا فوق x.",
        explanationEn: "xy adds no truth beyond x.",
      },
      {
        questionAr: "مخرج NAND عند مدخلين 1 و1؟",
        questionEn: "NAND output for inputs 1 and 1?",
        optionsAr: ["1", "لا يتحدد", "2", "0"],
        optionsEn: ["1", "Undetermined", "2", "0"],
        answer: 3,
        explanationAr: "NAND نفي AND، وAND هنا 1.",
        explanationEn: "NAND negates AND, and AND here is 1.",
      },
      {
        questionAr: "جامع نصفي لبتين 1 و1: المجموع والحمل؟",
        questionEn: "Half adder for bits 1 and 1: sum and carry?",
        optionsAr: [
          "مجموع 0 وحمل 1",
          "مجموع 1 وحمل 0",
          "مجموع 0 وحمل 0",
          "مجموع 2 وحمل 0",
        ],
        optionsEn: [
          "Sum 0, carry 1",
          "Sum 1, carry 0",
          "Sum 0, carry 0",
          "Sum 2, carry 0",
        ],
        answer: 0,
        explanationAr: "XOR يعطي 0 وAND يعطي حمل 1.",
        explanationEn: "XOR gives 0 and AND gives carry 1.",
      },
      {
        questionAr: "DNF دالة تُبنى من؟",
        questionEn: "A function's DNF is built from?",
        optionsAr: [
          "صفوف كذبها فقط",
          "صفوف صدق جدول حقيقتها",
          "بوابات NAND حصرًا",
          "خريطة كارنو فقط",
        ],
        optionsEn: [
          "Only its false rows",
          "True rows of its truth table",
          "NAND gates exclusively",
          "Karnaugh map only",
        ],
        answer: 1,
        explanationAr: "كل صف صادق حد عطفي يصفه.",
        explanationEn: "Each true row is a describing conjunction term.",
      },
    ],
  },
  {
    slug: "finite-automata-regular-expressions",
    titleAr:
      "الأوتوماتا المنتهية (Finite Automata) والتعبيرات المنتظمة (Regular Expressions): حالات (States) وانتقالات (Transitions)",
    titleEn: "Finite automata and regular expressions: states and transitions",
    summaryAr:
      "الأوتومات المنتهي (Finite Automaton) آلة حالات (States) وانتقالات (Transitions) تقرأ رموزًا وتقبل أو ترفض سلاسل، نموذج المحللات اللفظية (Lexers) وبروتوكولات الحالات وواجهات المستخدم. تتعلّم الحتمي DFA وغير الحتمي NFA وتكافؤهما والتعبيرات المنتظمة (Regular Expressions) وحدود الذاكرة المنتهية.",
    summaryEn:
      "A finite automaton is a machine of states and transitions reading symbols and accepting or rejecting strings, the model of lexers, state protocols, and user interfaces. You learn deterministic DFA, nondeterministic NFA, their equivalence, regular expressions, and finite-memory limits.",
    duration: "90 دقيقة",
    source: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدرس السابق: الجبر البولياني والدوائر.",
      "سلاسل ورموز وأبجدية بصورة أولية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Boolean algebra and circuits.",
      "Strings, symbols, and alphabets in first form.",
    ],
    objectivesAr: [
      "تعريف DFA بحالات وأبجدية وانتقالات وبداية وقبول.",
      "محاكاة DFA على سلسلة وتتبع حالاتها.",
      "التمييز بين DFA وNFA وانتقالات إبسيلون وفكرة التكافؤ.",
      "كتابة تعبير منتظم (Regular Expression) لنمط سلاسل وقراءته كأوتومات.",
      "شرح لماذا لغات متوازنة الأقواس تتجاوز ذاكرة منتهية.",
    ],
    objectivesEn: [
      "Define a DFA by states, alphabet, transitions, start, and accept states.",
      "Simulate a DFA on a string and trace its states.",
      "Distinguish DFA from NFA, epsilon transitions, and equivalence idea.",
      "Write a regular expression for a string pattern and read it as an automaton.",
      "Explain why balanced-parentheses languages exceed finite memory.",
    ],
    explanationAr: [
      "الأوتومات الحتمي المنتهي (Deterministic Finite Automaton) خمسة مكونات: حالات (States) منتهية، أبجدية (Alphabet) رموز، دالة انتقال (Transition Function) تعطي لكل حالة ورمز حالة تالية وحيدة، حالة بداية (Start State)، وحالات قبول (Accept States). يقرأ السلسلة رمزًا رمزًا، ويقبل إن انتهى في قبول. ذاكرته هي حالته الحالية فقط، لا تاريخ كامل.",
      "مثال: سلاسل ثنائية تنتهي بـ01 تحتاج ثلاث حالات ذاكرة: لم نرَ صفرًا أخيرًا، رأينا 0، رأينا 01 قبولًا. تصميم الأوتومات فن ضغط التاريخ ذي الصلة في حالات قليلة. محلل لفظي (Lexer) في مترجم أوتومات يتعرف أعدادًا ومعرفات وكلمات مفتاحية بهذه الآلية.",
      "غير الحتمي (Nondeterministic Finite Automaton) يسمح بانتقالات متعددة أو معدومة لرمز وانتقالات إبسيلون (Epsilon Transitions) بلا قراءة، ويقبل إن وجد مسار قبول واحد. المفاجأة: كل NFA له DFA مكافئ ببناء المجموعات الجزئية (Subset Construction)، حالاته مجموعات حالات NFA، فالحتمية لا تضيف قوة تعبير بل بساطة تنفيذ.",
      "التعبير المنتظم (Regular Expression) وصف نمط بعمليات اتحاد وتسلسل ونجمة كليني (Kleene Star) تكرارًا صفرًا فأكثر، ويكافئ الأوتوماتا المنتهية تمامًا: كل تعبير له أوتومات وكل أوتومات له تعبير. حدود الذاكرة المنتهية: لغة أقواس متوازنة أو aⁿbⁿ تحتاج عدًّا غير محدود فلا أوتومات منتهيًا لها، وتحتاج مكدسًا كما في محللات اللغات.",
    ],
    explanationEn: [
      "A deterministic finite automaton has five components: finite states, an alphabet of symbols, a transition function giving exactly one next state per state and symbol, a start state, and accept states. It reads a string symbol by symbol and accepts if it ends in acceptance. Its memory is only its current state, not full history.",
      "Example: binary strings ending in 01 need three memory states: no trailing zero seen, saw 0, saw 01 accepting. Automaton design is compressing relevant history into few states. A lexer in a compiler is an automaton recognizing numbers, identifiers, and keywords by this mechanism.",
      "A nondeterministic finite automaton allows multiple or missing transitions per symbol and epsilon transitions consuming nothing; it accepts if one accepting path exists. Surprise: every NFA has an equivalent DFA by subset construction, whose states are sets of NFA states, so determinism adds implementation simplicity, not expressive power.",
      "A regular expression describes a pattern with union, concatenation, and Kleene star repetition zero or more, exactly equivalent to finite automata: every expression has an automaton and vice versa. Finite-memory limit: balanced parentheses or aⁿbⁿ needs unbounded counting, so no finite automaton exists; it needs a stack as in language parsers.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "أوتومات يقبل سلاسل ثنائية تنتهي بـ01، نجرّبه على سلسلة قصيرة.",
            "(1) جدول انتقالات: من كل حالة ورمز إلى حالة تالية. (2) نبدأ من start ونقرأ رموز 101. (3) الحلقة تنقل الحالة كل رمز. (4) الطباعة تعرض الحالة النهائية وقبولها. جرّب 100 ولاحظ الرفض.",
          ],
          en: [
            "An automaton accepting binary strings ending in 01, tried on a short string.",
            "(1) Transition table: from each state and symbol to a next state. (2) Start at start and read symbols 101. (3) The loop moves state per symbol. (4) Printing shows final state and acceptance. Try 100 and notice rejection.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "trans = {('start','0'):'saw0', ('start','1'):'start',\n         ('saw0','0'):'saw0', ('saw0','1'):'accept',\n         ('accept','0'):'saw0', ('accept','1'):'start'}\nstate = 'start'\nfor ch in '101':\n    state = trans[(state, ch)]\nprint(state, state == 'accept')",
          explanation: {
            ar: "محاكاة DFA على السلسلة 101 تنتهي بقبول.",
            en: "DFA simulation on string 101 ends accepting.",
          },
          expectedOutput: "accept True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الحالة ذاكرة مضغوطة",
            en: "Tip: state is compressed memory",
          },
          body: {
            ar: "اسأل: ما أقل تاريخ أحتاج تذكره؟ جوابه حالات الأوتومات.",
            en: "Ask: what least history must I remember? Its answer is the states.",
          },
        },
      },
      {
        title: {
          ar: "NFA وبناء المجموعات الجزئية",
          en: "NFA and subset construction",
        },
        paragraphs: {
          ar: [
            "NFA يخمّن موضع النمط ويتفرع مسارات متوازية ذهنيًا؛ قبول أي مسار يكفي. تصميمه أسهل غالبًا لأنه يعبّر عن النمط مباشرة دون تتبع كل الاحتمالات يدويًا.",
            "بناء المجموعات الجزئية يجعل حالة DFA مجموعة حالات NFA الممكنة معًا، فعددها الأقصى 2 أس حالات NFA. تكافؤ قوة مع ثمن حالات محتمل، مقايضة نظرية وعملية.",
          ],
          en: [
            "An NFA guesses pattern position and branches paths mentally in parallel; any accepting path suffices. Designing it is often easier because it expresses the pattern directly without manually tracking all possibilities.",
            "Subset construction makes a DFA state a set of simultaneously possible NFA states, at most 2 to the power of NFA states. Equal power with a potential state cost, a theoretical and practical tradeoff.",
          ],
        },
        code: {
          language: "python",
          snippet: "print(2 ** 3, 2 ** 10)",
          explanation: {
            ar: "أقصى حالات DFA من NFA بثلاث وعشر حالات.",
            en: "Maximum DFA states from NFAs with three and ten states.",
          },
          expectedOutput: "8 1024",
        },
        table: {
          title: {
            ar: "قرار: أي وصف للنمط؟",
            en: "Decision: which pattern description?",
          },
          headers: {
            ar: ["الحاجة", "الوصف", "السبب"],
            en: ["Need", "Description", "Reason"],
          },
          rows: [
            {
              cellsAr: ["تنفيذ محاكاة مباشر", "DFA", "انتقال وحيد لكل رمز"],
              cellsEn: [
                "Direct simulation",
                "DFA",
                "One transition per symbol",
              ],
            },
            {
              cellsAr: ["تصميم نمط سريع", "NFA", "تخمين وتفرع مسارات"],
              cellsEn: [
                "Quick pattern design",
                "NFA",
                "Guessing and branching paths",
              ],
            },
            {
              cellsAr: ["بحث نصي مختصر", "تعبير منتظم", "اتحاد وتسلسل ونجمة"],
              cellsEn: [
                "Concise text search",
                "Regular expression",
                "Union, concatenation, star",
              ],
            },
            {
              cellsAr: [
                "أقواس متوازنة متداخلة",
                "لا أوتومات منتهيًا",
                "عدّ غير محدود يحتاج مكدسًا",
              ],
              cellsEn: [
                "Nested balanced parentheses",
                "No finite automaton",
                "Unbounded counting needs a stack",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إبسيلون بلا قراءة",
            en: "Note: epsilon consumes nothing",
          },
          body: {
            ar: "انتقال إبسيلون يغيّر الحالة دون استهلاك رمز، لبناء تعبيرات مركبة.",
            en: "An epsilon transition changes state consuming no symbol, for composing expressions.",
          },
        },
      },
      {
        title: {
          ar: "تعبيرات منتظمة وحدود الذاكرة",
          en: "Regular expressions and memory limits",
        },
        paragraphs: {
          ar: [
            "نمط سلاسل تنتهي بـ01 تعبيره (0|1)*01: أي رموز ثم 01 ختامًا. نجمة كليني تكرار صفر فأكثر، والاتحاد بدائل، والتسلسل تتابع. مكتبة re في بايثون تنفذ أوسع من المنتظم النظري فانتبه لميزات إضافية.",
            "لغة aⁿbⁿ بأعداد متساوية: أوتومات منتهٍ بعدد حالات ثابت يخلط بين n كبيرين مختلفين حتمًا ببرج الحمام، فيقبل ما يجب رفضه أو العكس. حدّ رياضي لا قصور تنفيذ.",
          ],
          en: [
            "Pattern of strings ending in 01 is (0|1)*01: any symbols then final 01. Kleene star is zero-or-more repetition, union alternatives, concatenation sequence. Python re implements more than theoretical regular expressions, so watch extra features.",
            "Language aⁿbⁿ with equal counts: a finite automaton with fixed states must confuse two large distinct n values by pigeonhole, accepting what it should reject or vice versa. A mathematical limit, not implementation shortfall.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import re\nprint(bool(re.fullmatch(r'(0|1)*01', '101')))\nprint(bool(re.fullmatch(r'(0|1)*01', '100')))",
          explanation: {
            ar: "تعبير منتظم يقبل 101 ويرفض 100.",
            en: "Regular expression accepts 101 and rejects 100.",
          },
          expectedOutput: "True\nFalse",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: منتظم لا يعني كل نمط",
            en: "Warning: regular does not mean every pattern",
          },
          body: {
            ar: "توازن أقواس وعدّ متساوٍ خارج المنتظم؛ لا تفرض تعبيرًا منتظمًا عليهما.",
            en: "Balanced parentheses and equal counting lie outside regular; do not force a regex on them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة قبول تعني قبولًا مبكرًا",
          en: "Mistake: accept state means early acceptance",
        },
        body: {
          ar: "القبول عند انتهاء السلسلة فقط، لا عند مرور حالة قبول وسطها.",
          en: "Acceptance is at string end only, not passing through accept midway.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: NFA أقوى من DFA",
          en: "Mistake: NFA stronger than DFA",
        },
        body: {
          ar: "متكافئان تعبيرًا ببناء المجموعات الجزئية.",
          en: "Equivalent in expression by subset construction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعبير منتظم لأقواس متوازنة",
          en: "Mistake: regex for balanced parentheses",
        },
        body: {
          ar: "العدّ غير المحدود يحتاج مكدسًا لا حالات منتهية.",
          en: "Unbounded counting needs a stack, not finite states.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمّم DFA",
          en: "Exercise: design a DFA",
        },
        prompt: {
          ar: "صمّم DFA يقبل سلاسل ثنائية فيها عدد زوجي من الواحدات، وجرّبه على 1011 و101.",
          en: "Design a DFA accepting binary strings with an even number of ones; test on 1011 and 101.",
        },
        requirements: {
          ar: ["حالتا زوجي وفردي مع انتقالات كاملة.", "محاكاة سلسلتين مع حكم."],
          en: [
            "Even and odd states with complete transitions.",
            "Simulate two strings with verdicts.",
          ],
        },
        hint: {
          ar: "0 يبقي الحالة و1 يقلبها، والبداية زوجية قبول.",
          en: "0 keeps state, 1 flips it; start even is accepting.",
        },
        solution: {
          language: "python",
          code: "def accepts(s):\n    odd = False\n    for ch in s:\n        if ch == '1': odd = not odd\n    return not odd\nprint(accepts('1011'), accepts('101'))",
          explanation: {
            ar: "ثلاثة واحدات فردية ترفض واثنان يقبلان بحسب العدّ الفعلي للسلسلتين.",
            en: "Odd one-count rejects and even accepts by actual counts of the two strings.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تعبير منتظم",
          en: "Exercise: regular expression",
        },
        prompt: {
          ar: "اكتب تعبيرًا منتظمًا لسلاسل تبدأ بـa وتنتهي بـb على أبجدية a وb، واختبر ثلاث سلاسل.",
          en: "Write a regular expression for strings starting with a and ending with b over alphabet a, b; test three strings.",
        },
        requirements: {
          ar: ["نمط باتحاد ونجمة صريحين.", "اختبار قبول ورفض."],
          en: [
            "Pattern with explicit union and star.",
            "Accept and reject tests.",
          ],
        },
        hint: {
          ar: "a(a|b)*b مع انتباه لسلسلة ab.",
          en: "a(a|b)*b, watching string ab.",
        },
        solution: {
          language: "python",
          code: "import re\nfor s in ['ab', 'aab', 'ba']:\n    print(s, bool(re.fullmatch(r'a(a|b)*b', s)))",
          explanation: {
            ar: "الأوليان تقبلان والثالثة ترفض.",
            en: "First two accept, third rejects.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DFA حالات وانتقال وحيد وقبول عند النهاية.",
      "الحالة ذاكرة مضغوطة للتاريخ ذي الصلة.",
      "NFA وDFA والتعبيرات المنتظمة متكافئة تعبيرًا.",
      "بناء المجموعات الجزئية قد يضخّم الحالات أسيًّا.",
      "العدّ غير المحدود يتجاوز الذاكرة المنتهية.",
    ],
    takeawaysEn: [
      "DFA: states, unique transitions, acceptance at end.",
      "State is compressed memory of relevant history.",
      "NFA, DFA, and regular expressions are expressively equivalent.",
      "Subset construction may blow up states exponentially.",
      "Unbounded counting exceeds finite memory.",
    ],
    glossary: [
      {
        term: "Finite automaton",
        termAr: "الأوتومات المنتهي",
        definition: {
          ar: "آلة حالات وانتقالات تقبل سلاسل أو ترفضها.",
          en: "State-transition machine accepting or rejecting strings.",
        },
      },
      {
        term: "DFA",
        termAr: "الأوتومات الحتمي",
        definition: {
          ar: "انتقال وحيد لكل حالة ورمز.",
          en: "One transition per state and symbol.",
        },
      },
      {
        term: "NFA",
        termAr: "الأوتومات غير الحتمي",
        definition: {
          ar: "انتقالات متعددة وإبسيلون وقبول بمسار واحد.",
          en: "Multiple and epsilon transitions; one accepting path suffices.",
        },
      },
      {
        term: "Regular expression",
        termAr: "التعبير المنتظم",
        definition: {
          ar: "نمط باتحاد وتسلسل ونجمة كليني.",
          en: "Pattern with union, concatenation, Kleene star.",
        },
      },
      {
        term: "Accept state",
        termAr: "حالة القبول",
        definition: {
          ar: "انتهاء السلسلة فيها يعني قبولًا.",
          en: "Ending the string there means acceptance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import re\nprint(bool(re.fullmatch(r'a+b*', 'aab')))",
    quiz: [
      {
        questionAr:
          "DFA في حالة قبول وسط السلسلة ثم غادرها وانتهت في غير قبول. الحكم؟",
        questionEn:
          "DFA in accept state mid-string, then leaves and ends non-accepting. Verdict?",
        optionsAr: [
          "قبول، مرّ بقبول",
          "قبول جزئي",
          "لا يتحدد",
          "رفض، القبول عند النهاية فقط",
        ],
        optionsEn: [
          "Accept; it passed acceptance",
          "Partial accept",
          "Undetermined",
          "Reject; acceptance only at the end",
        ],
        answer: 3,
        explanationAr: "حالة ما بعد آخر رمز وحدها تحكم.",
        explanationEn: "Only the state after the last symbol decides.",
      },
      {
        questionAr: "علاقة NFA بـDFA تعبيرًا؟",
        questionEn: "NFA versus DFA in expressive power?",
        optionsAr: [
          "متكافئان ببناء المجموعات الجزئية",
          "NFA أقوى دائمًا",
          "DFA أقوى دائمًا",
          "لا علاقة بينهما",
        ],
        optionsEn: [
          "Equivalent by subset construction",
          "NFA always stronger",
          "DFA always stronger",
          "Unrelated",
        ],
        answer: 0,
        explanationAr: "حالات DFA مجموعات حالات NFA الممكنة.",
        explanationEn: "DFA states are sets of possible NFA states.",
      },
      {
        questionAr: "أي لغة لا أوتومات منتهيًا لها؟",
        questionEn: "Which language has no finite automaton?",
        optionsAr: [
          "سلاسل تنتهي بـ01",
          "aⁿbⁿ بأعداد متساوية",
          "عدد زوجي من الواحدات",
          "تبدأ بـa",
        ],
        optionsEn: [
          "Strings ending in 01",
          "aⁿbⁿ with equal counts",
          "Even number of ones",
          "Starting with a",
        ],
        answer: 1,
        explanationAr: "عدّ غير محدود لا تضغطه حالات منتهية.",
        explanationEn:
          "Unbounded counting cannot be compressed into finite states.",
      },
      {
        questionAr: "تعبير (ab)* يقبل أي سلسلة؟",
        questionEn: "Expression (ab)* accepts which string?",
        optionsAr: ["aab", "aba", "abab", "ba"],
        optionsEn: ["aab", "aba", "abab", "ba"],
        answer: 2,
        explanationAr: "تكرار كتلة ab صفرًا فأكثر.",
        explanationEn: "Repetition of block ab zero or more times.",
      },
    ],
  },
  {
    slug: "discrete-math-capstone",
    titleAr:
      "المشروع الختامي (Capstone): نظام جدولة وشبكة حرم جامعي بالمنطق والعدّ والرسوم",
    titleEn:
      "Capstone: a campus scheduling and network system with logic, counting, and graphs",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: تصميم نظام جدولة مقررات وشبكة حرم جامعي بمواصفات منطقية ومكمّمات، وعدّ توليفات واحتمالات، وبراهين صحة، ورسوم تبعيات وشبكة بأقصر مسارات وشجرة ممتدة دنيا، وأوتومات حالات تسجيل. تقييم بروبرك (Rubric) من 100 نقطة وبوابة وحدة 60% وشهادة إتمام.",
    summaryEn:
      "A capstone integrating the whole course: design a course scheduling and campus network system with logical specifications and quantifiers, counting and probability, correctness proofs, dependency and network graphs with shortest paths and a minimum spanning tree, and a registration-state automaton. Assessed by a 100-point rubric with a 60% unit gate and a completion certificate.",
    duration: "180 دقيقة",
    source: "https://discrete.openmathbooks.org/dmoi3.html",
    prerequisitesAr: [
      "كل دروس الكورس: منطق ومجموعات وبراهين وعدّ واحتمالات ورسوم وأوتوماتا.",
      "بوابات الوحدات الثلاث باجتياز 60% على الأقل.",
    ],
    prerequisitesEn: [
      "All course lessons: logic, sets, proofs, counting, probability, graphs, automata.",
      "All three unit gates passed at 60% or above.",
    ],
    objectivesAr: [
      "كتابة مواصفات نظام بقضايا ومكمّمات وعلاقات بلا التباس.",
      "عدّ توليفات جدولة واحتمال تعارض بقواعد العدّ والاحتمالات.",
      "برهان خاصية نظام بالاستقراء أو النقيض أو التناقض.",
      "نمذجة تبعيات وشبكة برسوم وفرز طوبولوجي وMST ودايكسترا.",
      "بناء أوتومات حالات تسجيل وتوثيق المشروع بروبرك 100.",
    ],
    objectivesEn: [
      "Write system specifications with propositions, quantifiers, and relations unambiguously.",
      "Count scheduling combinations and conflict probability by counting and probability rules.",
      "Prove a system property by induction, contrapositive, or contradiction.",
      "Model dependencies and network with graphs, topological sort, MST, and Dijkstra.",
      "Build a registration-state automaton and document the project against a 100-point rubric.",
    ],
    explanationAr: [
      "المشروع: حرم جامعي فيه مقررات بمتطلبات سابقة، وقاعات بسعات، وطلاب يسجلون، ومبانٍ تصلها كابلات بكلف، وطرق بأزمنة تنقل. مطلوب نظام يتحقق من قواعد التسجيل، ويجدول بلا تعارض، ويربط المباني بأقل كلفة، ويحسب أسرع تنقل، ويتتبع حالة تسجيل كل طالب. كل جزء مسألة من درس في الكورس بثوب نظام واحد.",
      "المواصفات أولًا: عرّف مسندات مثل مسجل(طالب، مقرر) ومتطلب(مقرر، مقرر)، واكتب قواعد بمكمّمات: لكل طالب ومقررين متعارضي الوقت لا يسجل كليهما، ويوجد مقعد متاح قبل تأكيد التسجيل. انفِ كل قاعدة لصياغة اختبارها، وحدّد مجالات الكلام صراحة. مواصفة غامضة تنتج نظامًا غامضًا مهما جادت شيفرته.",
      "العدّ والاحتمال: احسب توليفات اختيار مقررات اختيارية بتوافيق، واحتمال تعارض عشوائي بفضاء عينة متساوي الإمكان معلن الافتراض، وقيمة متوقعة لزمن انتظار. البرهان: خاصية واحدة على الأقل مثبتة بعناية، كأن فرز التبعيات الطوبولوجي يحترم كل متطلب، أو ثابت حلقة خوارزمية جدولة بالاستقراء.",
      "الرسوم والأوتوماتا: تبعيات المقررات رسم موجه يُفرز طوبولوجيًا ويُكشف دوراته، وشبكة الكابلات شجرة ممتدة دنيا بكروسكال أو بريم، والتنقل أقصر مسار بدايكسترا بأوزان غير سالبة معلنة، وحالة التسجيل أوتومات حالات: مسودة، مقدم، مؤكد، ملغي، بانتقالات مشروطة بقواعد منطقية. وثّق كل قرار بتعليله الرياضي لا بنتيجته فقط.",
    ],
    explanationEn: [
      "The project: a campus with courses having prerequisites, rooms with capacities, students registering, buildings joined by cables with costs, and roads with travel times. Required: a system validating registration rules, scheduling without conflict, connecting buildings at least cost, computing fastest travel, and tracking each student's registration state. Each part is a course lesson problem in one system's clothing.",
      "Specifications first: define predicates such as enrolled(student, course) and prerequisite(course, course), and write quantified rules: for every student and two time-conflicting courses, not both enrolled; an available seat exists before registration confirms. Negate each rule to formulate its test, and state domains explicitly. A vague specification produces a vague system however good its code.",
      "Counting and probability: compute elective-choice combinations, random conflict probability with a declared equally likely sample space, and expected waiting time. Proof: at least one property proved carefully, such as topological dependency order respecting every prerequisite, or a scheduling loop invariant by induction.",
      "Graphs and automata: course dependencies are a directed graph topologically sorted with cycle detection; the cable network is a minimum spanning tree by Kruskal or Prim; travel is Dijkstra shortest path with declared nonnegative weights; registration state is an automaton: draft, submitted, confirmed, cancelled, with transitions guarded by logical rules. Document each decision with its mathematical justification, not only its result.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نواة صغيرة تعمل: التحقق أن طالبًا لا يسجل مقررين متعارضين.",
            "(1) قاموس أوقات المقررات. (2) قائمة تسجيل طالب. (3) فحص أن أوقات المسجلة كلها مختلفة بعدّها بمجموعة. (4) الطباعة تعرض سلامة التسجيل. هذا فحص قاعدة واحدة من مواصفات المشروع كاملة.",
          ],
          en: [
            "A small working core: checking a student does not enroll in two conflicting courses.",
            "(1) Course time dictionary. (2) A student's enrollment list. (3) Check enrolled times are all distinct by counting with a set. (4) Printing shows registration validity. This checks one rule of the full project specification.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "times = {'math': 9, 'physics': 11, 'cs': 9}\nenrolled = ['math', 'physics']\nslots = [times[c] for c in enrolled]\nprint(len(slots) == len(set(slots)))",
          explanation: {
            ar: "لا تعارض وقت في تسجيل الطالب.",
            en: "No time conflict in the student's enrollment.",
          },
          expectedOutput: "True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مواصفات قبل شيفرة",
            en: "Tip: specifications before code",
          },
          body: {
            ar: "اكتب القواعد بمكمّمات واختبر نفيها قبل بناء أي جزء من النظام.",
            en: "Write rules with quantifiers and test their negations before building any part.",
          },
        },
      },
      {
        title: {
          ar: "خطة التنفيذ والتحقق",
          en: "Implementation and verification plan",
        },
        paragraphs: {
          ar: [
            "نفّذ على مراحل قابلة للفحص: مواصفات واختبارات قواعد، ثم عدّ واحتمال، ثم رسوم تبعيات وشبكة وتنقل، ثم أوتومات حالات، ثم توثيق وبرهان. كل مرحلة مخرج قابل للتشغيل وفحص مستقل، لا بناء كلي ثم اكتشاف أخطاء متراكمة.",
            "بيانات اختبار صغيرة محسوبة يدويًا مرجعك: شبكة من خمسة مبانٍ تعرف شجرتها الدنيا، وتبعيات تعرف فرزها، وقواعد تعرف حالات قبولها ورفضها. قارن مخرجات النظام باليدوي قبل توسيع البيانات.",
          ],
          en: [
            "Implement in checkable stages: specifications and rule tests, then counting and probability, then dependency, network, and travel graphs, then the state automaton, then documentation and proof. Each stage has a runnable output and independent check, not a whole build followed by accumulated error discovery.",
            "Small hand-computed test data is your reference: a five-building network whose MST you know, dependencies whose sort you know, rules whose accept and reject cases you know. Compare system output with hand results before scaling data.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nprint(math.comb(8, 3))",
          explanation: {
            ar: "توليفات اختيار ثلاثة مقررات اختيارية من ثمانية.",
            en: "Combinations choosing three electives from eight.",
          },
          expectedOutput: "56",
        },
        table: {
          title: {
            ar: "روبرك التقييم من 100 نقطة",
            en: "Assessment rubric out of 100 points",
          },
          headers: {
            ar: ["المعيار", "النقاط", "ما يُفحص"],
            en: ["Criterion", "Points", "What is checked"],
          },
          rows: [
            {
              cellsAr: [
                "مواصفات منطقية ومكمّمات وعلاقات",
                "20",
                "قواعد دقيقة بمجالات ونفي للاختبار",
              ],
              cellsEn: [
                "Logical specifications, quantifiers, relations",
                "20",
                "Precise rules with domains and negated tests",
              ],
            },
            {
              cellsAr: [
                "عدّ واحتمال وقيمة متوقعة",
                "15",
                "توافيق وفضاء عينة وافتراضات معلنة",
              ],
              cellsEn: [
                "Counting, probability, expected value",
                "15",
                "Combinations, sample space, declared assumptions",
              ],
            },
            {
              cellsAr: [
                "برهان صحة معلل الخطوات",
                "15",
                "تقنية مناسبة بلا قفزات",
              ],
              cellsEn: [
                "Correctness proof with justified steps",
                "15",
                "Suitable technique, no jumps",
              ],
            },
            {
              cellsAr: [
                "رسوم: تبعيات وMST ودايكسترا",
                "25",
                "فرز وكشف دورة وأقل كلفة وأقصر مسار",
              ],
              cellsEn: [
                "Graphs: dependencies, MST, Dijkstra",
                "25",
                "Sort, cycle detection, least cost, shortest path",
              ],
            },
            {
              cellsAr: [
                "أوتومات حالات وتوثيق واختبارات",
                "25",
                "انتقالات مشروطة وبيانات مرجعية يدوية",
              ],
              cellsEn: [
                "State automaton, documentation, tests",
                "25",
                "Guarded transitions and hand reference data",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: افتراضات معلنة",
            en: "Note: declared assumptions",
          },
          body: {
            ar: "صرّح بتساوي إمكان الاحتمال وعدم سالبية الأوزان ومجالات المكمّمات في التوثيق.",
            en: "Declare equal-likelihood, nonnegative weights, and quantifier domains in documentation.",
          },
        },
      },
      {
        title: {
          ar: "عرض النتائج والدفاع عن القرارات",
          en: "Presenting results and defending decisions",
        },
        paragraphs: {
          ar: [
            "اعرض كل نتيجة مع سؤالها الرياضي: أي قاعدة فُحصت، أي توليفات عُدّت، أي خاصية بُرهنت، أي رسم بُني وبأي خوارزمية وشرطها. نتيجة بلا تعليل نصف عمل في مشروع رياضيات متقطعة.",
            "اذكر حدود نظامك صراحة: جدولة مثلى كاملة قد تكون صعبة حسابيًا، واحتمال بافتراض تساوي إمكان، وأوزان غير سالبة شرط دايكسترا. صدق الحدود جزء من الاحتراف لا اعتراف ضعف.",
          ],
          en: [
            "Present each result with its mathematical question: which rule checked, which combinations counted, which property proved, which graph built by which algorithm under which condition. A result without justification is half work in a discrete mathematics project.",
            "State system limits explicitly: fully optimal scheduling may be computationally hard, probability assumes equal likelihood, nonnegative weights condition Dijkstra. Honest limits are part of professionalism, not weakness confession.",
          ],
        },
        code: {
          language: "python",
          snippet: "rubric = [20, 15, 15, 25, 25]\nprint(sum(rubric))",
          explanation: {
            ar: "مجموع روبرك التقييم مئة نقطة.",
            en: "Rubric total is one hundred points.",
          },
          expectedOutput: "100",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نتيجة بلا تعليل",
            en: "Warning: result without justification",
          },
          body: {
            ar: "رقم صحيح بلا منهج معلن لا يثبت فهمًا ولا يصمد لتغيير بيانات.",
            en: "A correct number without declared method proves no understanding and survives no data change.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شيفرة قبل مواصفات",
          en: "Mistake: code before specifications",
        },
        body: {
          ar: "قواعد غير مصاغة بمكمّمات تنتج فحوصًا ناقصة صامتة.",
          en: "Rules not formulated with quantifiers produce silently incomplete checks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خوارزمية بلا شرطها",
          en: "Mistake: algorithm without its condition",
        },
        body: {
          ar: "دايكسترا بسالب أو فرز مع دورة نتائج بلا معنى.",
          en: "Dijkstra with negatives or sorting with a cycle gives meaningless results.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات كبيرة بلا مرجع يدوي",
          en: "Mistake: large data without hand reference",
        },
        body: {
          ar: "بلا حالة صغيرة محسوبة يدويًا لا تعرف إن كان النظام صحيحًا.",
          en: "Without a small hand-computed case you cannot know the system is correct.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مواصفة واختبارها",
          en: "Exercise: specification and its test",
        },
        prompt: {
          ar: "اكتب قاعدة «لا طالب يسجل مقررًا قبل متطلبه» بمكمّمات ومسندات، ثم اكتب نفيها حالة اختبار رفض.",
          en: "Write the rule 'no student enrolls in a course before its prerequisite' with quantifiers and predicates, then its negation as a rejection test case.",
        },
        requirements: {
          ar: ["مسندات ومجالات معلنة.", "نفي بمكمّم وجودي صريح."],
          en: [
            "Declared predicates and domains.",
            "Negation with explicit existential quantifier.",
          ],
        },
        hint: {
          ar: "النفي: يوجد طالب ومقرر ومتطلب مسجل دون متطلب منجز.",
          en: "Negation: some student, course, and prerequisite enrolled without prerequisite completed.",
        },
        solution: {
          language: "python",
          code: "enrolled = {('sara', 'algorithms')}\ncompleted = {('sara', 'programming')}\nprereq = {'algorithms': 'programming'}\nprint(all((s, prereq[c]) in completed for s, c in enrolled))",
          explanation: {
            ar: "فحص متطلب سارة منجز قبل التسجيل.",
            en: "Sara's prerequisite completed before enrollment check.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شبكة وتنقل معًا",
          en: "Exercise: network and travel together",
        },
        prompt: {
          ar: "لمبانٍ أربعة بحواف كلف معلنة، احسب شجرة كابلات دنيا وأقصر تنقل بين طرفين، وعلّل اختلاف السؤالين.",
          en: "For four buildings with declared edge costs, compute a minimum cable tree and shortest travel between two endpoints; justify the questions' difference.",
        },
        requirements: {
          ar: ["MST بمجموع معلن.", "أقصر مسار بدايكسترا أو تتبع يدوي."],
          en: [
            "MST with declared total.",
            "Shortest path by Dijkstra or hand trace.",
          ],
        },
        hint: {
          ar: "مجموع شبكة أدنى غير مسافة زوج دنيا.",
          en: "Least network total differs from a pair's least distance.",
        },
        solution: {
          language: "python",
          code: "edges = [(2,'a','b'),(3,'b','c'),(4,'a','c'),(1,'c','d')]\nprint('mst total', 1+2+3, 'a-d shortest', 2+3+1)",
          explanation: {
            ar: "مجموع الشجرة 6 وأقصر تنقل من a إلى d يساوي 6 هنا مصادفة حسابية معلنة.",
            en: "Tree total 6 and shortest a-to-d travel 6 here by declared arithmetic.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المواصفات بمكمّمات قبل الشيفرة دائمًا.",
      "كل جزء مشروع مسألة درس: عدّ وبرهان ورسم وأوتومات.",
      "شروط الخوارزميات جزء من صحة النتائج.",
      "بيانات مرجعية يدوية صغيرة أساس التحقق.",
      "روبرك 100 وبوابة 60% وحدود معلنة بصدق.",
    ],
    takeawaysEn: [
      "Quantified specifications always before code.",
      "Each project part is a lesson problem: counting, proof, graph, automaton.",
      "Algorithm conditions are part of result correctness.",
      "Small hand reference data grounds verification.",
      "100-point rubric, 60% gate, honestly declared limits.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع جامع يطبق مهارات الكورس كلها.",
          en: "Integrating project applying all course skills.",
        },
      },
      {
        term: "Specification",
        termAr: "المواصفات",
        definition: {
          ar: "قواعد دقيقة بمكمّمات ومجالات معلنة.",
          en: "Precise rules with quantifiers and declared domains.",
        },
      },
      {
        term: "Rubric",
        termAr: "الروبرك",
        definition: {
          ar: "معايير تقييم موزعة النقاط على مئة.",
          en: "Assessment criteria distributing one hundred points.",
        },
      },
      {
        term: "Topological sort",
        termAr: "الفرز الطوبولوجي",
        definition: {
          ar: "ترتيب تبعيات بعد متطلباتها بلا دورات.",
          en: "Ordering dependencies after prerequisites, acyclically.",
        },
      },
      {
        term: "State automaton",
        termAr: "أوتومات الحالات",
        definition: {
          ar: "حالات وانتقالات مشروطة بقواعد.",
          en: "States with rule-guarded transitions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(sum([20, 15, 15, 25, 25]))",
    quiz: [
      {
        questionAr: "قاعدة جدولة مصاغة بمكمّمات ونفيها اختبار رفض. فائدة النفي؟",
        questionEn:
          "Scheduling rule in quantifiers, its negation a rejection test. Benefit?",
        optionsAr: [
          "يحدد حالة مخالفة صريحة يجب رفضها",
          "يلغي القاعدة",
          "يضاعف التوليفات",
          "يغني عن البيانات",
        ],
        optionsEn: [
          "Defines an explicit violation case that must be rejected",
          "Cancels the rule",
          "Doubles combinations",
          "Replaces data",
        ],
        answer: 0,
        explanationAr: "نفي الكلي وجودي يصف المخالفة بدقة.",
        explanationEn:
          "Negating universal gives existential describing violation precisely.",
      },
      {
        questionAr: "ربط مبانٍ بأقل مجموع كابلات مسألة؟",
        questionEn:
          "Connecting buildings at least total cable is which problem?",
        optionsAr: [
          "أقصر مسار زوجي",
          "شجرة ممتدة دنيا",
          "مسار أويلر",
          "تلوين ثنائي",
        ],
        optionsEn: [
          "Pairwise shortest path",
          "Minimum spanning tree",
          "Eulerian path",
          "Bipartite coloring",
        ],
        answer: 1,
        explanationAr: "مجموع شبكة أدنى مع وصول للكل هو MST.",
        explanationEn: "Least network total reaching all is MST.",
      },
      {
        questionAr: "أسرع تنقل بأزمنة غير سالبة بين مبنيين؟",
        questionEn:
          "Fastest travel with nonnegative times between two buildings?",
        optionsAr: [
          "كروسكال للشجرة الدنيا",
          "بحث بالعرض بعدد الحواف",
          "دايكسترا لأقصر مسار",
          "برج الحمام",
        ],
        optionsEn: [
          "Kruskal MST",
          "BFS by edge count",
          "Dijkstra shortest path",
          "Pigeonhole",
        ],
        answer: 2,
        explanationAr: "أوزان غير سالبة ومسار زوجي يعني دايكسترا.",
        explanationEn: "Nonnegative weights and a pair path mean Dijkstra.",
      },
      {
        questionAr: "مجموع نقاط روبرك المشروع الختامي؟",
        questionEn: "Total capstone rubric points?",
        optionsAr: ["60 نقطة", "80 نقطة", "120 نقطة", "100 نقطة"],
        optionsEn: ["60 points", "80 points", "120 points", "100 points"],
        answer: 3,
        explanationAr: "20+15+15+25+25=100، وبوابة الوحدة 60%.",
        explanationEn: "20+15+15+25+25=100; unit gate is 60%.",
      },
    ],
  },
];
