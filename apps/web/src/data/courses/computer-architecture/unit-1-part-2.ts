import type { CourseLesson } from "@/data/course-types";

export const archUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "boolean-logic-gates",
    titleAr: "المنطق البولياني والبوابات المنطقية (Boolean Logic & Gates)",
    titleEn: "Boolean Logic and Logic Gates",
    summaryAr:
      "من البت إلى القرار: بوابات AND وOR وNOT وXOR وجداول الحقيقة وقوانين التبسيط. هذه البوابات هي حروف أبجدية كل دائرة، ومنها تُبنى الجامعات والسجلات والمعالج كله.",
    summaryEn:
      "From bit to decision: AND, OR, NOT, XOR gates, truth tables, and simplification laws. These gates are the alphabet of every circuit, building adders, registers, and the whole processor.",
    duration: "85 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: ["البتات من درس أنظمة الأعداد."],
    prerequisitesEn: ["Bits from the number-systems lesson."],
    objectivesAr: [
      "تعريف البوابات الأساسية وجداول حقيقتها.",
      "بناء جدول حقيقة لأي تعبير.",
      "تبسيط تعبيرات بقوانين دي مورغان والتوزيع.",
      "شرح كفاية NAND وNOR لبناء كل شيء.",
      "ترجمة شرط برمجي إلى بوابات.",
    ],
    objectivesEn: [
      "Define basic gates and their truth tables.",
      "Build a truth table for any expression.",
      "Simplify with De Morgan and distribution laws.",
      "Explain NAND/NOR universality.",
      "Translate a program condition into gates.",
    ],
    explanationAr: [
      "المنطق البولياني (Boolean Logic) حساب قيمتين: صحيح/1 وخطأ/0. بوابة AND تعطي 1 فقط إن كان المدخلان 1، وOR تعطي 1 إن كان أيهما 1، وNOT تقلب، وXOR تعطي 1 إن اختلف المدخلان. جدول الحقيقة (Truth Table) يسرد كل تركيبات المدخلات ومخرجاتها فيحسم معنى أي دائرة.",
      "قوانين التبسيط تختصر الدوائر: دي مورغان NOT(A AND B) = (NOT A) OR (NOT B)، والتوزيع والامتصاص A OR (A AND B) = A. دائرة أبسط تعني بوابات أقل وسرعة أعلى وطاقة أقل، لذا التبسيط عمل هندسي لا رياضي فقط.",
      "بوابة NAND وحدها كافية لبناء كل البوابات (Universal Gate)، ولهذا تُصنع الشرائح من خلايا قياسية قليلة الأنواع. كل شرط في برنامجك وكل جمع وكل قرار في المعالج يتحلل أخيرًا إلى هذه البوابات.",
    ],
    explanationEn: [
      "Boolean logic computes with two values: true/1 and false/0. AND gives 1 only if both inputs are 1, OR if either is 1, NOT flips, XOR gives 1 if inputs differ. A truth table lists every input combination and output, pinning down any circuit's meaning.",
      "Simplification laws shrink circuits: De Morgan NOT(A AND B) = (NOT A) OR (NOT B), distribution, and absorption A OR (A AND B) = A. A simpler circuit means fewer gates, more speed, less energy, so simplification is engineering, not just mathematics.",
      "NAND alone can build every gate (universal gate), which is why chips are made from few standard cell types. Every condition in your program, every addition, every processor decision ultimately decomposes into these gates.",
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
            "(1) مدخلان: a صحيح وb خطأ. (2) AND تحتاج الاثنين فتعطي 0. (3) OR يكفيها واحد فتعطي 1. (4) XOR تكافئ الاختلاف فتعطي 1. (5) NOT تقلب a إلى 0.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Two inputs: a true, b false. (2) AND needs both, giving 0. (3) OR needs either, giving 1. (4) XOR rewards difference, giving 1. (5) NOT flips a to 0.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'a, b = 1, 0\nprint("AND", a & b)\nprint("OR", a | b)\nprint("XOR", a ^ b)\nprint("NOT a", 1 - a)',
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "AND 0\nOR 1\nXOR 1\nNOT a 0",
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
          ar: "جداول الحقيقة تحسم المعنى",
          en: "Truth tables settle meaning",
        },
        paragraphs: {
          ar: [
            "لأي تعبير بمتغيرين أربع تركيبات، وبثلاثة ثمانٍ، وبـn متغيرًا 2^n. تعدادها كلها برهان كامل على تكافؤ تعبيرين أو نفيه. هذا هو أساس التحقق من الدوائر والبرامج على السواء.",
            "تعبير دائم الصدق يسمى تحصيل حاصل (Tautology) كـA OR NOT A، ودائم الكذب تناقضًا. اكتشافهما في شروط البرامج يكشف كودًا ميتًا أو فحصًا عديم الجدوى.",
          ],
          en: [
            "Two variables have four combinations, three have eight, n have 2^n. Enumerating them all is a complete proof of equivalence or its negation—the basis of verifying circuits and programs alike.",
            "An always-true expression is a tautology like A OR NOT A; always-false is a contradiction. Spotting them in program conditions reveals dead code or useless checks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'for a in [0, 1]:\n    for b in [0, 1]:\n        print(a, b, "->", a ^ b)',
          explanation: {
            ar: "جدول حقيقة XOR كاملًا في أربعة أسطر.",
            en: "The full XOR truth table in four lines.",
          },
          expectedOutput: "0 0 -> 0\n0 1 -> 1\n1 0 -> 1\n1 1 -> 0",
        },
      },
      {
        title: {
          ar: "دي مورغان والتبسيط العملي",
          en: "De Morgan and practical simplification",
        },
        paragraphs: {
          ar: [
            "نفي «مسجل ومالك» هو «غير مسجل أو غير مالك». أخطاء قلب الشروط في الكود من أكثر الأخطاء شيوعًا، ودي مورغان أداتها المضمونة: اقلب كل جزء وبدّل AND بـOR.",
            "خرائط كارنو (Karnaugh Maps) تبسّط بصريًا حتى أربعة متغيرات، والأدوات الآلية تفعلها لملايين البوابات. الهدف واحد: نفس جدول الحقيقة ببوابات أقل.",
          ],
          en: [
            'Negating "logged in AND owner" gives "not logged in OR not owner". Condition-flipping bugs are among the most common; De Morgan is the guaranteed tool: flip each part and swap AND with OR.',
            "Karnaugh maps simplify visually up to four variables; automated tools do it for millions of gates. The goal is one: same truth table, fewer gates.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for a in [0, 1]:\n    for b in [0, 1]:\n        print(not (a and b), (not a) or (not b))",
          explanation: {
            ar: "تحقق عددي كامل من قانون دي مورغان.",
            en: "Complete numeric verification of De Morgan's law.",
          },
          expectedOutput: "True True\nTrue True\nTrue True\nFalse False",
        },
        table: {
          title: {
            ar: "قرار: أي بوابة لشرطك؟",
            en: "Decision: which gate for your condition?",
          },
          headers: {
            ar: ["المعنى", "البوابة", "مثال"],
            en: ["Meaning", "Gate", "Example"],
          },
          rows: [
            {
              cellsAr: ["الكل مطلوب", "AND", "مسجل ومالك"],
              cellsEn: ["All required", "AND", "Logged in and owner"],
            },
            {
              cellsAr: ["أي واحد يكفي", "OR", "مدير أو مالك"],
              cellsEn: ["Any suffices", "OR", "Admin or owner"],
            },
            {
              cellsAr: [
                "واحد فقط لا الاثنان",
                "XOR",
                "نقدًا أو بطاقة لا كليهما",
              ],
              cellsEn: ["Exactly one", "XOR", "Cash or card, not both"],
            },
            {
              cellsAr: ["عكس الحالة", "NOT", "غير محظور"],
              cellsEn: ["Opposite state", "NOT", "Not banned"],
            },
          ],
        },
      },
      {
        title: {
          ar: "NAND تبني كل شيء",
          en: "NAND builds everything",
        },
        paragraphs: {
          ar: [
            "NOT من NAND بربط المدخلين، وAND من NAND ثم NOT، وOR بدي مورغان من NANDات. عالم الشرائح يبنى من خلايا NAND وNOR قياسية لأن تصنيع نوع واحد متقن أرخص وأسرع من أنواع كثيرة.",
            "هذا الدرس جسر بين المنطق الرياضي والعتاد: كورس المنطق يعمق البرهان، وهنا نرى البوابة ترانزستورات تقرر.",
          ],
          en: [
            "NOT from NAND by tying inputs, AND from NAND then NOT, OR via De Morgan from NANDs. Chips are built from standard NAND/NOR cells because manufacturing one perfected type is cheaper and faster than many types.",
            "This lesson bridges mathematical logic and hardware: the logic course deepens proof; here we see the gate as deciding transistors.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def nand(a, b): return 1 - (a & b)\ndef NOT(a): return nand(a, a)\ndef AND(a, b): return NOT(nand(a, b))\nprint([AND(a, b) for a in [0,1] for b in [0,1]])",
          explanation: {
            ar: "بناء NOT وAND من NAND وحدها والتحقق منهما.",
            en: "Building NOT and AND from NAND alone and verifying.",
          },
          expectedOutput: "[0, 0, 0, 1]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: & ليست and دائمًا",
            en: "Note: & is not always and",
          },
          body: {
            ar: "في Python الرمز & على البتات وand على القيم المنطقية مع قصر الدائرة؛ الخلط يغير المعنى والأداء.",
            en: "In Python & works on bits while and works on booleans with short-circuiting; confusing them changes meaning and performance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نفي AND بـAND منفية",
          en: "Pitfall: negating AND with negated AND",
        },
        body: {
          ar: "دي مورغان تقلب العملية أيضًا إلى OR.",
          en: "De Morgan also flips the operator to OR.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: XOR تعني OR عادية",
          en: "Pitfall: XOR means plain OR",
        },
        body: {
          ar: "XOR تعطي 0 عند صدق الاثنين معًا.",
          en: "XOR gives 0 when both are true.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبسيط يغير جدول الحقيقة",
          en: "Pitfall: simplification changing the truth table",
        },
        body: {
          ar: "تحقق دائمًا بتعداد كل التركيبات.",
          en: "Always verify by enumerating all combinations.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جدول حقيقة تعبير",
          en: "Exercise 1: expression truth table",
        },
        prompt: {
          ar: "اطبع جدول حقيقة (A AND B) OR (NOT C) لكل التركيبات.",
          en: "Print the truth table of (A AND B) OR (NOT C) for all combinations.",
        },
        requirements: {
          ar: ["ثمانية أسطر مرتبة.", "عمود أخير للنتيجة."],
          en: ["Eight ordered rows.", "Final column for the result."],
        },
        solution: {
          language: "python",
          code: "for a in [0,1]:\n    for b in [0,1]:\n        for c in [0,1]:\n            print(a, b, c, int(bool((a and b) or (not c))))",
          explanation: {
            ar: "حلقات متداخلة تعدّ كل التركيبات بلا إغفال.",
            en: "Nested loops enumerate every combination.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بسّط وبرهن",
          en: "Exercise 2: simplify and prove",
        },
        prompt: {
          ar: "برهن عدديًا أن A OR (A AND B) تكافئ A.",
          en: "Prove numerically that A OR (A AND B) equals A.",
        },
        requirements: {
          ar: ["كل تركيبات A وB.", "اطبع التكافؤ لكل سطر."],
          en: ["All A, B combinations.", "Print equivalence per row."],
        },
        solution: {
          language: "python",
          code: "for a in [0,1]:\n    for b in [0,1]:\n        print(a, b, bool(a or (a and b)) == bool(a))",
          explanation: {
            ar: "قانون الامتصاص مثبت بالتعداد الكامل.",
            en: "Absorption law proven by complete enumeration.",
          },
        },
      },
    ],
    takeawaysAr: [
      "AND وOR وNOT وXOR أبجدية كل دائرة.",
      "جدول الحقيقة يحسم معنى أي تعبير.",
      "دي مورغان أداة نفي الشروط المضمونة.",
      "NAND وحدها تبني كل البوابات.",
    ],
    takeawaysEn: [
      "AND, OR, NOT, XOR are every circuit's alphabet.",
      "Truth tables settle any expression's meaning.",
      "De Morgan is the guaranteed condition-negation tool.",
      "NAND alone builds all gates.",
    ],
    glossary: [
      {
        term: "Logic Gate",
        termAr: "بوابة منطقية",
        definition: {
          ar: "دائرة تنفذ عملية بوليانية على بتات.",
          en: "Circuit implementing a Boolean operation on bits.",
        },
      },
      {
        term: "Truth Table",
        termAr: "جدول حقيقة",
        definition: {
          ar: "سرد كل المدخلات ومخرجاتها.",
          en: "Listing of all inputs and outputs.",
        },
      },
      {
        term: "De Morgan's Laws",
        termAr: "قوانين دي مورغان",
        definition: {
          ar: "نفي AND/OR بقلب الأجزاء والعملية.",
          en: "Negating AND/OR by flipping parts and operator.",
        },
      },
      {
        term: "Tautology",
        termAr: "تحصيل حاصل",
        definition: {
          ar: "تعبير صادق في كل التركيبات.",
          en: "Expression true in all combinations.",
        },
      },
      {
        term: "Universal Gate",
        termAr: "بوابة شاملة",
        definition: {
          ar: "بوابة تبني كل البوابات كـNAND.",
          en: "A gate building all gates, like NAND.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'a, b = 1, 0\nprint("AND", a & b)\nprint("OR", a | b)\nprint("XOR", a ^ b)\nprint("NOT a", 1 - a)',
    quiz: [
      {
        questionAr: "نفي (مسجل AND مالك) هو؟",
        questionEn: "Negation of (logged in AND owner) is?",
        optionsAr: [
          "غير مسجل OR غير مالك",
          "غير مسجل AND غير مالك",
          "مسجل OR مالك",
          "غير مسجل فقط",
        ],
        optionsEn: [
          "Not logged in OR not owner",
          "Not logged in AND not owner",
          "Logged in OR owner",
          "Not logged in only",
        ],
        answer: 0,
        explanationAr: "دي مورغان: اقلب الأجزاء وبدّل العملية.",
        explanationEn: "De Morgan: flip parts and swap operator.",
      },
      {
        questionAr: "XOR تعطي 1 متى؟",
        questionEn: "XOR gives 1 when?",
        optionsAr: [
          "عند اتفاقهما",
          "عند اختلاف المدخلين",
          "دائمًا",
          "عند كونهما 1",
        ],
        optionsEn: ["Inputs agree", "Inputs differ", "Always", "Both are 1"],
        answer: 1,
        explanationAr: "XOR كاشف اختلاف.",
        explanationEn: "XOR is a difference detector.",
      },
      {
        questionAr: "لماذا تُبنى الشرائح من NAND غالبًا؟",
        questionEn: "Why are chips built mostly from NAND?",
        optionsAr: [
          "لأنها الوحيدة الممكنة فيزيائيًا",
          "لأنها بلا ترانزستورات",
          "لأنها شاملة وسريعة التصنيع",
          "لأنها تخزن البيانات",
        ],
        optionsEn: [
          "It is the only physically possible gate",
          "It has no transistors",
          "Because it is universal and fast to manufacture",
          "It stores data",
        ],
        answer: 2,
        explanationAr: "نوع واحد متقن يبني كل شيء أرخص.",
        explanationEn: "One perfected type building everything is cheaper.",
      },
      {
        questionAr: "تعبير بثلاثة متغيرات له كم سطر جدول حقيقة؟",
        questionEn:
          "A three-variable expression has how many truth-table rows?",
        optionsAr: ["3", "6", "9", "8"],
        optionsEn: ["3", "6", "9", "8"],
        answer: 3,
        explanationAr: "2^3=8 تركيبات.",
        explanationEn: "2^3=8 combinations.",
      },
    ],
  },
  {
    slug: "combinational-circuits-adder-alu",
    titleAr:
      "الدوائر التوافقية: الجامع ووحدة الحساب والمنطق (Combinational Circuits & ALU)",
    titleEn: "Combinational Circuits: Adder and ALU",
    summaryAr:
      "من البوابات إلى الحساب: نصف جامع وجامع كامل وسلسلة حمل ومضاعفات ومفككات، حتى وحدة حساب ومنطق ALU تختار العملية بإشارات تحكم. مشروع الوحدة: محاكاة ALU من 4 بتات.",
    summaryEn:
      "From gates to arithmetic: half adder, full adder, carry chain, multiplexers and decoders, up to an ALU selecting operations by control signals. Unit project: simulate a 4-bit ALU.",
    duration: "95 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: ["البوابات وجداول الحقيقة من الدرس السابق."],
    prerequisitesEn: ["Gates and truth tables from the previous lesson."],
    objectivesAr: [
      "بناء نصف جامع وجامع كامل من البوابات.",
      "سلسلة جامعات لجمع أعداد متعددة البتات.",
      "شرح تأخر الحمل وحل النظر المسبق.",
      "استخدام المضاعف والمفكك في الاختيار.",
      "تصميم ALU بإشارات تحكم وعلم صفر.",
    ],
    objectivesEn: [
      "Build half and full adders from gates.",
      "Chain adders for multi-bit addition.",
      "Explain carry delay and lookahead.",
      "Use multiplexers and decoders for selection.",
      "Design an ALU with control signals and zero flag.",
    ],
    explanationAr: [
      "الدائرة التوافقية (Combinational Circuit) مخرجاتها تعتمد على مدخلاتها الحالية فقط بلا ذاكرة. نصف الجامع (Half Adder) يجمع بتين: المجموع XOR والحمل AND. الجامع الكامل (Full Adder) يضيف حملًا داخلًا من الموضع الأقل، وسلسلة جامعات كاملة تجمع أعدادًا بأي عرض.",
      "مشكلة السلسلة أن الحمل يتموج (Ripple Carry) موضعًا موضعًا فيتأخر المجموع بقدر العرض. الحل النظر المسبق للحمل (Carry Lookahead) يحسب الحملات بالتوازي ببوابات أوسع، مقايضة مساحة وطاقة بسرعة — مقايضة المعمارية الأزلية.",
      "وحدة الحساب والمنطق (ALU) قلب المعالج الحسابي: تنفذ جمعًا وطرحًا وAND وOR ومقارنة، وإشارات تحكم (Control Signals) تختار العملية عبر مضاعفات (Multiplexers: مفاتيح اختيار). أعلام (Flags) كالصفر والسالب والحمل تخبر المعالج بنتيجة العملية لتقرر التفرع.",
    ],
    explanationEn: [
      "A combinational circuit's outputs depend only on current inputs, with no memory. A half adder adds two bits: sum is XOR, carry is AND. A full adder adds a carry-in from the lower position, and chaining full adders adds numbers of any width.",
      "The chain's problem: carry ripples position by position, delaying the sum by the width. Carry lookahead computes carries in parallel with wider gates, trading area and energy for speed—architecture's eternal trade-off.",
      "The arithmetic logic unit (ALU) is the processor's arithmetic heart: addition, subtraction, AND, OR, comparison, with control signals selecting the operation through multiplexers (selection switches). Flags such as zero, negative, and carry report the result so the processor can decide branches.",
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
            "(1) دالة نصف الجامع تعيد المجموع والحمل. (2) جرّب تركيبات المدخلين الأربع. (3) اطبع المدخلين والمخرجين لكل حالة.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Half-adder function returns sum and carry. (2) Try all four input combinations. (3) Print inputs and outputs per case.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def half_adder(a, b):\n    return a ^ b, a & b\nfor a in [0, 1]:\n    for b in [0, 1]:\n        print(a, b, half_adder(a, b))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "0 0 (0, 0)\n0 1 (1, 0)\n1 0 (1, 0)\n1 1 (0, 1)",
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
          ar: "الجامع الكامل والسلسلة",
          en: "Full adder and the chain",
        },
        paragraphs: {
          ar: [
            "الجامع الكامل: المجموع XOR ثلاثي، والحمل الخارج أغلبية المدخلات الثلاثة. ربط حمل كل موضع بدخل التالي يجمع 4 بتات ثم 64. الطرح يأتي مجانًا: اقلب العدد الثاني واجعل الحمل الداخل الأول 1، وهو المتمم الثنائي بعينه دائرةً.",
            "تأخر التموج في 64 بتًا قد يحدد زمن دورة المعالج كله، لذا الجامعات الحقيقية هرمية بنظر مسبق على مجموعات، وتُقاس بزمن وطاقة ومساحة معًا.",
          ],
          en: [
            "Full adder: sum is three-way XOR, carry-out is majority of the three inputs. Chaining carry-out to next carry-in adds 4 then 64 bits. Subtraction comes free: invert the second operand and set first carry-in to 1—two's complement as a circuit.",
            "Ripple delay across 64 bits could bound the whole processor cycle, so real adders are hierarchical with group lookahead, judged by delay, energy, and area together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def full_adder(a, b, cin):\n    s = a ^ b ^ cin\n    cout = (a & b) | (cin & (a ^ b))\n    return s, cout\ndef add4(x, y):\n    carry, out = 0, 0\n    for i in range(4):\n        s, carry = full_adder((x >> i) & 1, (y >> i) & 1, carry)\n        out |= s << i\n    return out, carry\nprint(add4(9, 6), add4(15, 1))",
          explanation: {
            ar: "سلسلة أربعة جامعات كاملة تجمع وتُظهر الحمل الخارج.",
            en: "Four chained full adders adding and showing carry-out.",
          },
          expectedOutput: "(15, 0) (0, 1)",
        },
      },
      {
        title: {
          ar: "المضاعف والمفكك: الاختيار والتوجيه",
          en: "Multiplexer and decoder: select and route",
        },
        paragraphs: {
          ar: [
            "المضاعف (Multiplexer, MUX) مفتاح يختار مدخلًا واحدًا من عدة بإشارات اختيار: 2 إلى 1 ببت اختيار، و4 إلى 1 ببتين. به تختار ALU نتيجتها، وبه يختار المعالج مصدر كل سجل. المفكك (Decoder) يعكس: من n بت اختيار يفعّل خطًا واحدًا من 2^n، وبه تُختار السجلات والذاكرة.",
            "المقارن والمزاح دوائر توافقية أخرى: المقارن يطرح وينظر للأعلام، والمزاح البرميلي (Barrel Shifter) يزيح أي مقدار في خطوة واحدة بمضاعفات متسلسلة.",
          ],
          en: [
            "A multiplexer (MUX) is a switch selecting one of several inputs by select signals: 2-to-1 with one bit, 4-to-1 with two. The ALU selects its result with it, and the processor selects each register's source. A decoder reverses: from n select bits it activates one of 2^n lines, choosing registers and memory.",
            "Comparator and shifter are other combinational circuits: the comparator subtracts and reads flags; the barrel shifter shifts any amount in one step with cascaded multiplexers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def mux(sel, a, b):\n    return b if sel else a\nprint(mux(0, 10, 20), mux(1, 10, 20))\ndef decoder(sel):\n    return [1 if i == sel else 0 for i in range(4)]\nprint(decoder(2))",
          explanation: {
            ar: "مضاعف يختار ومفكك يفعّل خطًا واحدًا من أربعة.",
            en: "A mux selecting and a decoder activating one of four lines.",
          },
          expectedOutput: "10 20\n[0, 0, 1, 0]",
        },
        table: {
          title: {
            ar: "قرار: أي دائرة توافقية؟",
            en: "Decision: which combinational circuit?",
          },
          headers: {
            ar: ["الحاجة", "الدائرة", "مثال"],
            en: ["Need", "Circuit", "Example"],
          },
          rows: [
            {
              cellsAr: ["جمع أعداد", "سلسلة جامعات كاملة", "حساب عنوان ذاكرة"],
              cellsEn: [
                "Add numbers",
                "Full-adder chain",
                "Memory address computation",
              ],
            },
            {
              cellsAr: ["اختيار مصدر", "مضاعف", "اختيار نتيجة ALU"],
              cellsEn: [
                "Select a source",
                "Multiplexer",
                "Selecting ALU result",
              ],
            },
            {
              cellsAr: ["تفعيل واحد من كثير", "مفكك", "اختيار سجل للكتابة"],
              cellsEn: [
                "Activate one of many",
                "Decoder",
                "Choosing a register to write",
              ],
            },
            {
              cellsAr: ["مقارنة عددين", "مقارن بالأعلام", "قرار تفرع شرطي"],
              cellsEn: [
                "Compare numbers",
                "Flag comparator",
                "Conditional branch decision",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ALU بإشارات تحكم وأعلام",
          en: "ALU with control signals and flags",
        },
        paragraphs: {
          ar: [
            "ALU نموذجية: مدخلان وبتات عملية تختار جمعًا أو طرحًا أو AND أو OR، ومخرج نتيجة وأعلام صفر وسالب وتجاوز. وحدة التحكم في المعالج تولّد بتات العملية من التعليمة، فتتحول التعليمة إلى إشارات كهربائية تفتح المسارات الصحيحة.",
            "مشروع الوحدة يبني هذه ALU من 4 بتات بمحاكاة كاملة واختبارات لكل عملية وعلم، وهو أول قطعة حقيقية من حاسوبك المصغر الختامي.",
          ],
          en: [
            "A typical ALU: two inputs, operation bits selecting add, subtract, AND, or OR, a result output, and zero, negative, overflow flags. The processor's control unit generates operation bits from the instruction, turning it into electrical signals opening the right paths.",
            "The unit project builds this 4-bit ALU in full simulation with tests per operation and flag—the first real piece of your capstone miniature computer.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def alu(op, a, b):\n    ops = {'add': a + b, 'sub': a - b, 'and': a & b, 'or': a | b}\n    r = ops[op] & 0xF\n    return r, {'zero': r == 0, 'negative': bool(r & 0x8)}\nprint(alu('add', 7, 5))\nprint(alu('sub', 5, 5))",
          explanation: {
            ar: "ALU من 4 بتات بأربع عمليات وعلمي صفر وسالب.",
            en: "A 4-bit ALU with four operations and zero/negative flags.",
          },
          expectedOutput:
            "(12, {'zero': False, 'negative': True})\n(0, {'zero': True, 'negative': False})",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بلا ذاكرة يعني بلا حالة",
            en: "Note: no memory means no state",
          },
          body: {
            ar: "الدائرة التوافقية تنسى فور تغير المدخلات؛ الذاكرة تأتي في الدرس التالي بالسجلات.",
            en: "A combinational circuit forgets when inputs change; memory arrives next lesson with registers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان الحمل الداخل",
          en: "Pitfall: forgetting carry-in",
        },
        body: {
          ar: "نصف الجامع لا يكفي إلا للموضع الأول.",
          en: "Half adder suffices only for the first position.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل تأخر التموج",
          en: "Pitfall: ignoring ripple delay",
        },
        body: {
          ar: "العرض الأكبر أبطأ بلا نظر مسبق للحمل.",
          en: "Wider is slower without carry lookahead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعلام بلا معنى محدد",
          en: "Pitfall: flags without defined meaning",
        },
        body: {
          ar: "كل علم له تعريف دقيق تعتمد عليه التفرعات.",
          en: "Each flag has an exact definition branches rely on.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جامع 8 بتات",
          en: "Exercise 1: 8-bit adder",
        },
        prompt: {
          ar: "عمّم add4 إلى 8 بتات واختبر تجاوزًا وحملًا.",
          en: "Generalize add4 to 8 bits and test overflow and carry.",
        },
        requirements: {
          ar: ["حلقة على 8 مواضع.", "حالة تتجاوز 255."],
          en: ["Loop over 8 positions.", "A case exceeding 255."],
        },
        solution: {
          language: "python",
          code: "def addn(x, y, n=8):\n    carry, out = 0, 0\n    for i in range(n):\n        a, b = (x >> i) & 1, (y >> i) & 1\n        out |= (a ^ b ^ carry) << i\n        carry = (a & b) | (carry & (a ^ b))\n    return out, carry\nprint(addn(200, 100), addn(40, 2))",
          explanation: {
            ar: "نفس السلسلة بعرض أكبر وحمل خارج ظاهر.",
            en: "Same chain, wider, with visible carry-out.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مشروع الوحدة ALU",
          en: "Exercise 2: unit project ALU",
        },
        prompt: {
          ar: "ابنِ ALU من 4 بتات بعمليات جمع وطرح وAND وOR وXOR وأعلام صفر وسالب وحمل، واختبر كل عملية.",
          en: "Build a 4-bit ALU with add, subtract, AND, OR, XOR and zero, negative, carry flags; test every operation.",
        },
        requirements: {
          ar: [
            "إشارة عملية نصية أو رقمية.",
            "اختبار واحد على الأقل لكل عملية وعلم.",
          ],
          en: [
            "Text or numeric operation signal.",
            "At least one test per operation and flag.",
          ],
        },
        solution: {
          language: "python",
          code: "def alu(op, a, b):\n    raw = {'add': a+b, 'sub': a-b, 'and': a&b, 'or': a|b, 'xor': a^b}[op]\n    r = raw & 0xF\n    return r, r == 0, bool(r & 8), raw > 15 or raw < 0\nfor op in ['add','sub','and','or','xor']:\n    print(op, alu(op, 9, 5))",
          explanation: {
            ar: "ALU كاملة مختبرة؛ احتفظ بها للمشروع الختامي.",
            en: "A complete tested ALU; keep it for the capstone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نصف الجامع XOR للمجموع وAND للحمل.",
      "الجامع الكامل يسلسل لجمع أي عرض.",
      "الطرح جمع للمتمم الثنائي دائرةً.",
      "ALU تختار العملية بإشارات تحكم وتبلغ بالأعلام.",
    ],
    takeawaysEn: [
      "Half adder: XOR sum, AND carry.",
      "Full adders chain to any width.",
      "Subtraction is two's-complement addition as a circuit.",
      "The ALU selects operations by control signals and reports flags.",
    ],
    glossary: [
      {
        term: "Combinational Circuit",
        termAr: "دائرة توافقية",
        definition: {
          ar: "مخرجاتها من مدخلاتها الحالية فقط.",
          en: "Outputs depend only on current inputs.",
        },
      },
      {
        term: "Full Adder",
        termAr: "جامع كامل",
        definition: {
          ar: "يجمع بتين وحملًا داخلًا.",
          en: "Adds two bits plus carry-in.",
        },
      },
      {
        term: "Multiplexer",
        termAr: "مضاعف/منتقٍ",
        definition: {
          ar: "مفتاح يختار مدخلًا بإشارات اختيار.",
          en: "Switch selecting an input by select signals.",
        },
      },
      {
        term: "ALU",
        termAr: "وحدة الحساب والمنطق",
        definition: {
          ar: "تنفذ العمليات الحسابية والمنطقية.",
          en: "Executes arithmetic and logic operations.",
        },
      },
      {
        term: "Flag",
        termAr: "علم",
        definition: {
          ar: "بت نتيجة كالصفر والسالب والحمل.",
          en: "Result bit such as zero, negative, carry.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def half_adder(a, b):\n    return a ^ b, a & b\nfor a in [0, 1]:\n    for b in [0, 1]:\n        print(a, b, half_adder(a, b))",
    quiz: [
      {
        questionAr: "مجموع نصف الجامع وحمله؟",
        questionEn: "Half adder sum and carry?",
        optionsAr: [
          "المجموع AND والحمل XOR",
          "المجموع XOR والحمل AND",
          "كلاهما OR",
          "المجموع NOT",
        ],
        optionsEn: [
          "Sum AND, carry XOR",
          "Sum XOR, carry AND",
          "Both OR",
          "Sum NOT",
        ],
        answer: 1,
        explanationAr: "1+1 يعطي مجموع 0 وحمل 1.",
        explanationEn: "1+1 gives sum 0 and carry 1.",
      },
      {
        questionAr: "لماذا يتأخر جمع 64 بتًا بالتموج؟",
        questionEn: "Why does 64-bit ripple addition delay?",
        optionsAr: [
          "لأن الذاكرة بطيئة",
          "لأن البوابات تنام",
          "لأن الحمل ينتقل موضعًا موضعًا",
          "لأن العدد سالب",
        ],
        optionsEn: [
          "Memory is slow",
          "Gates sleep",
          "Because carry propagates position by position",
          "The number is negative",
        ],
        answer: 2,
        explanationAr: "النظر المسبق للحمل يحلها بالتوازي.",
        explanationEn: "Carry lookahead solves it in parallel.",
      },
      {
        questionAr: "وظيفة المضاعف؟",
        questionEn: "A multiplexer's job?",
        optionsAr: [
          "تخزين بت",
          "جمع عددين",
          "توليد ساعة",
          "اختيار مدخل واحد من عدة",
        ],
        optionsEn: [
          "Storing a bit",
          "Adding numbers",
          "Generating a clock",
          "Selecting one input from several",
        ],
        answer: 3,
        explanationAr: "مفتاح اختيار بإشارات تحكم.",
        explanationEn: "A selection switch driven by control signals.",
      },
      {
        questionAr: "علم الصفر يفيد في؟",
        questionEn: "The zero flag serves?",
        optionsAr: [
          "قرار التفرع عند تساوي عددين",
          "تبريد المعالج",
          "حفظ البيانات",
          "زيادة التردد",
        ],
        optionsEn: [
          "Branch decision when numbers are equal",
          "Cooling the processor",
          "Storing data",
          "Raising clock rate",
        ],
        answer: 0,
        explanationAr: "طرح متساويين يعطي صفرًا فيرفع العلم.",
        explanationEn: "Subtracting equals gives zero, raising the flag.",
      },
    ],
  },
  {
    slug: "sequential-circuits-registers-clock",
    titleAr:
      "الدوائر التتابعية والسجلات والساعة (Sequential Circuits, Registers & Clock)",
    titleEn: "Sequential Circuits, Registers, and the Clock",
    summaryAr:
      "كيف تتذكر الدوائر؟ بالمزالج والقلابات والسجلات التي تلتقط القيم عند نبضة ساعة. ستفهم التوقيت وزمن الإعداد والانتشار وآلات الحالة، وتختم الوحدة بمشروع عدّاد وسجل إزاحة.",
    summaryEn:
      "How do circuits remember? With latches, flip-flops, and registers capturing values on a clock edge. You will understand timing, setup and propagation, and state machines, closing the unit with a counter and shift-register project.",
    duration: "95 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: ["الدوائر التوافقية وALU من الدرس السابق."],
    prerequisitesEn: [
      "Combinational circuits and the ALU from the previous lesson.",
    ],
    objectivesAr: [
      "شرح المزلاج والقلاب D وفرق الحساسية للمستوى والحافة.",
      "بناء سجل من قلابات وساعة مشتركة.",
      "حساب زمن الدورة من انتشار وإعداد وانحراف ساعة.",
      "تصميم آلة حالة منتهية بجدول انتقالات.",
      "محاكاة عدّاد وسجل إزاحة.",
    ],
    objectivesEn: [
      "Explain latch and D flip-flop, level vs edge sensitivity.",
      "Build a register from flip-flops and a shared clock.",
      "Compute cycle time from propagation, setup, and skew.",
      "Design a finite state machine with a transition table.",
      "Simulate a counter and a shift register.",
    ],
    explanationAr: [
      "المزلاج (Latch) ذاكرة بت واحد حساس للمستوى: ما دام التمكين فعالًا يتبع المدخل، وعند إطفائه يحتفظ. القلاب (Flip-Flop) حساس للحافة: يلتقط المدخل لحظة صعود الساعة فقط ثم يثبت. هذا الانضباط الزمني يجعل الأنظمة الكبيرة قابلة للتصميم والتحقق.",
      "السجل (Register) صف قلابات بساعة مشتركة يحفظ كلمة كاملة. بين السجلات دوائر توافقية تحسب، والساعة (Clock) نبضة دورية تقول: التقطوا النتائج الآن. زمن الدورة يجب أن يكفي لأطول مسار توافقي زائد زمن إعداد (Setup Time) قبل الحافة، وإلا التُقطت قيمة لم تستقر.",
      "آلة الحالة المنتهية (Finite State Machine) سجل حالة زائد منطق انتقال: الحالة الحالية والمدخلات يقرران الحالة التالية والمخرجات. بها تُبنى وحدات التحكم وبروتوكولات الاتصال ومحللات النصوص.",
    ],
    explanationEn: [
      "A latch is one-bit level-sensitive memory: while enable is active it follows input; when disabled it holds. A flip-flop is edge-sensitive: it captures input only at the clock's rising edge, then holds. This timing discipline makes large systems designable and verifiable.",
      "A register is a row of flip-flops with a shared clock holding a full word. Combinational circuits compute between registers, and the clock pulse says: capture results now. Cycle time must cover the longest combinational path plus setup time before the edge, else an unsettled value is captured.",
      "A finite state machine is a state register plus transition logic: current state and inputs decide next state and outputs. Control units, communication protocols, and text parsers are built this way.",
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
            "(1) سجل يبدأ صفرًا. (2) كل قيمة جديدة تصل قبل نبضة الساعة. (3) عند النبضة يلتقط السجل القيمة ويحتفظ بها. (4) اطبع حالة السجل بعد كل نبضة.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A register starting at zero. (2) Each new value arrives before the clock tick. (3) At the tick the register captures and holds it. (4) Print register state after each tick.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'register = 0\nfor value in [5, 9, 3]:\n    register = value\n    print("clock tick -> register =", register)',
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "clock tick -> register = 5\nclock tick -> register = 9\nclock tick -> register = 3",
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
          ar: "من المزلاج إلى القلاب",
          en: "From latch to flip-flop",
        },
        paragraphs: {
          ar: [
            "مزلاج SR ببوابتي NOR متقاطعتين يخزن بتًا بالتغذية الراجعة، لكن مدخلات ممنوعة وحساسية مستوى تجعله خطرًا في الأنظمة المتزامنة. قلاب D بمزلاجين متعاكسي الساعة (Master-Slave) يلتقط عند الحافة فقط فيزيل السباقات.",
            "إشارات إضافية: إعادة تعيين (Reset) تصفّر عند الإقلاع، وتمكين (Enable) يقرر الالتقاط أو الاحتفاظ، وهي أساس إيقاف الساعة لتوفير الطاقة.",
          ],
          en: [
            "An SR latch of cross-coupled NOR gates stores a bit by feedback, but forbidden inputs and level sensitivity make it hazardous in synchronous systems. A D flip-flop of two opposite-clock latches (master-slave) captures only at the edge, eliminating races.",
            "Extra signals: reset zeroes at startup, enable decides capture or hold—the basis of clock gating for energy saving.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class FlipFlop:\n    def __init__(self): self.q = 0\n    def tick(self, d): self.q = d\nff = FlipFlop()\nfor d in [1, 1, 0, 1]:\n    ff.tick(d)\n    print("D =", d, "Q =", ff.q)',
          explanation: {
            ar: "قلاب D يلتقط المدخل عند كل نبضة فقط.",
            en: "A D flip-flop capturing input only at each tick.",
          },
          expectedOutput: "D = 1 Q = 1\nD = 1 Q = 1\nD = 0 Q = 0\nD = 1 Q = 1",
        },
      },
      {
        title: {
          ar: "التوقيت: ما يحدد التردد",
          en: "Timing: what limits frequency",
        },
        paragraphs: {
          ar: [
            "زمن الدورة ≥ تأخر الانتشار من السجل عبر المنطق زائد زمن الإعداد زائد انحراف الساعة (Skew). أطول مسار يسمى المسار الحرج (Critical Path) وهو ما يخفضه المصممون بتقسيم العمل على دورات (خط أنابيب) أو منطق أسرع.",
            "رفع التردد فوق الحد يلتقط قيمًا غير مستقرة فينهار النظام عشوائيًا؛ لهذا كسر السرعة (Overclocking) يحتاج جهدًا وتبريدًا ويخاطر بالاستقرار.",
          ],
          en: [
            "Cycle time ≥ propagation delay from register through logic plus setup time plus clock skew. The longest path is the critical path, shortened by splitting work across cycles (pipelining) or faster logic.",
            "Raising frequency beyond the limit captures unsettled values and the system crashes randomly; hence overclocking needs voltage and cooling and risks stability.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'prop_ns, setup_ns, skew_ns = 0.42, 0.05, 0.03\ncycle = prop_ns + setup_ns + skew_ns\nprint("cycle ns:", cycle, "max GHz:", round(1 / cycle, 2))',
          explanation: {
            ar: "حساب أقصى تردد من ميزانية التوقيت.",
            en: "Computing maximum frequency from the timing budget.",
          },
          expectedOutput: "cycle ns: 0.5 max GHz: 2.0",
        },
        table: {
          title: {
            ar: "قرار: أي عنصر ذاكرة؟",
            en: "Decision: which memory element?",
          },
          headers: {
            ar: ["الحاجة", "العنصر", "لماذا"],
            en: ["Need", "Element", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حفظ كلمة معالج",
                "سجل قلابات D",
                "التقاط منضبط عند الحافة",
              ],
              cellsEn: [
                "Hold a processor word",
                "D flip-flop register",
                "Disciplined edge capture",
              ],
            },
            {
              cellsAr: ["عدّ نبضات", "عدّاد", "سجل زائد جامع واحد"],
              cellsEn: ["Count pulses", "Counter", "Register plus incrementer"],
            },
            {
              cellsAr: ["تحويل تسلسلي لمتوازٍ", "سجل إزاحة", "بت يدخل كل نبضة"],
              cellsEn: [
                "Serial to parallel",
                "Shift register",
                "One bit enters per tick",
              ],
            },
            {
              cellsAr: [
                "تحكم ببروتوكول",
                "آلة حالة منتهية",
                "حالات وانتقالات مشروطة",
              ],
              cellsEn: [
                "Protocol control",
                "Finite state machine",
                "States and conditional transitions",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "آلات الحالة والعدّادات",
          en: "State machines and counters",
        },
        paragraphs: {
          ar: [
            "عدّاد ثنائي سجل يضيف واحدًا كل نبضة مع منطق توافق. سجل الإزاحة ينقل البتات موضعًا كل نبضة فيحوّل التسلسلي إلى متوازٍ وبالعكس، وهو قلب الاتصالات التسلسلية. آلة حالة إشارة مرور أو بروتوكول شبكة بنفس المبدأ: حالات وانتقالات مشروطة.",
            "مشروع الوحدة: عدّاد 4 بتات مع تمكين وإعادة تعيين وسجل إزاحة، مختبران نبضة نبضة، قطعتان أخريان لحاسوبك المصغر.",
          ],
          en: [
            "A binary counter is a register adding one each tick with combinational logic. A shift register moves bits one position per tick, converting serial to parallel and back—the heart of serial communication. A traffic-light or network-protocol state machine follows the same principle: states and conditional transitions.",
            "Unit project: a 4-bit counter with enable and reset plus a shift register, tested tick by tick—two more pieces for your miniature computer.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "counter = 0\nfor tick in range(6):\n    print(tick, format(counter, '04b'))\n    counter = (counter + 1) & 0xF",
          explanation: {
            ar: "عدّاد 4 بتات يعدّ ويلتف بعد 15.",
            en: "A 4-bit counter counting and wrapping after 15.",
          },
          expectedOutput: "0 0000\n1 0001\n2 0010\n3 0011\n4 0100\n5 0101",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الساعة ليست سرعة وحدها",
            en: "Note: the clock is not speed alone",
          },
          body: {
            ar: "تردد أعلى بدورات أكثر لعمل أقل قد يكون أبطأ فعليًا؛ الأداء معادلة كاملة في وحدة المعالج.",
            en: "Higher frequency with more cycles for less work can be slower in effect; performance is a full equation in the processor unit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مزلاج حيث يلزم قلاب",
          en: "Pitfall: latch where a flip-flop is needed",
        },
        body: {
          ar: "حساسية المستوى تفتح باب السباقات في الأنظمة المتزامنة.",
          en: "Level sensitivity invites races in synchronous systems.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل زمن الإعداد",
          en: "Pitfall: ignoring setup time",
        },
        body: {
          ar: "قيمة تصل متأخرة تُلتقط مشوهة أو غير مستقرة.",
          en: "A late-arriving value is captured corrupted or metastable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالات بلا مخرج",
          en: "Pitfall: states with no exit",
        },
        body: {
          ar: "كل حالة في آلة الحالة تحتاج انتقالًا معرّفًا لكل مدخل.",
          en: "Every FSM state needs a defined transition for every input.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سجل إزاحة",
          en: "Exercise 1: shift register",
        },
        prompt: {
          ar: "حاكِ سجل إزاحة 4 بتات يدخل 1،0،1،1 تسلسليًا واطبع الحالة كل نبضة.",
          en: "Simulate a 4-bit shift register entering 1,0,1,1 serially, printing state each tick.",
        },
        requirements: {
          ar: ["إزاحة يسارًا وإدخال البت الجديد.", "قناع 4 بتات."],
          en: ["Shift left and insert the new bit.", "Mask to 4 bits."],
        },
        solution: {
          language: "python",
          code: "reg = 0\nfor bit in [1, 0, 1, 1]:\n    reg = ((reg << 1) | bit) & 0xF\n    print(bit, format(reg, '04b'))",
          explanation: {
            ar: "التسلسلي يصبح متوازيًا بعد أربع نبضات.",
            en: "Serial becomes parallel after four ticks.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مشروع الوحدة عدّاد بتحكم",
          en: "Exercise 2: unit project controlled counter",
        },
        prompt: {
          ar: "ابنِ عدّاد 4 بتات بتمكين وإعادة تعيين واختبر تسلسل تحكم كاملًا.",
          en: "Build a 4-bit counter with enable and reset and test a full control sequence.",
        },
        requirements: {
          ar: [
            "إعادة التعيين تغلب التمكين.",
            "اختبار احتفاظ عند إطفاء التمكين.",
          ],
          en: ["Reset overrides enable.", "Test holding when enable is off."],
        },
        solution: {
          language: "python",
          code: "def tick(count, enable, reset):\n    if reset: return 0\n    return (count + 1) & 0xF if enable else count\nc = 0\nfor en, rst in [(1,0),(1,0),(0,0),(1,0),(1,1),(1,0)]:\n    c = tick(c, en, rst)\n    print(en, rst, c)",
          explanation: {
            ar: "عدّاد منضبط بإشارات تحكم كما في العتاد الحقيقي.",
            en: "A counter disciplined by control signals as in real hardware.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المزلاج مستوى والقلاب حافة؛ الثاني أساس التزامن.",
      "السجل قلابات بساعة مشتركة بين منطق توافقي.",
      "المسار الحرج وزمن الإعداد يحددان التردد.",
      "آلات الحالة: سجل حالة ومنطق انتقالات.",
    ],
    takeawaysEn: [
      "Latch is level, flip-flop is edge; the latter grounds synchrony.",
      "A register is flip-flops on a shared clock between combinational logic.",
      "Critical path and setup time limit frequency.",
      "State machines: state register plus transition logic.",
    ],
    glossary: [
      {
        term: "Flip-Flop",
        termAr: "قلاب",
        definition: {
          ar: "ذاكرة بت تلتقط عند حافة الساعة.",
          en: "One-bit memory capturing at the clock edge.",
        },
      },
      {
        term: "Register",
        termAr: "سجلّ",
        definition: {
          ar: "صف قلابات يحفظ كلمة كاملة.",
          en: "Row of flip-flops holding a full word.",
        },
      },
      {
        term: "Clock",
        termAr: "ساعة",
        definition: {
          ar: "نبضة دورية تنسق الالتقاط في النظام.",
          en: "Periodic pulse coordinating capture system-wide.",
        },
      },
      {
        term: "Setup Time",
        termAr: "زمن الإعداد",
        definition: {
          ar: "ثبات المدخل المطلوب قبل الحافة.",
          en: "Required input stability before the edge.",
        },
      },
      {
        term: "Finite State Machine",
        termAr: "آلة حالة منتهية",
        definition: {
          ar: "حالات وانتقالات مشروطة بالمدخلات.",
          en: "States with input-conditioned transitions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'register = 0\nfor value in [5, 9, 3]:\n    register = value\n    print("clock tick -> register =", register)',
    quiz: [
      {
        questionAr: "فرق القلاب عن المزلاج؟",
        questionEn: "Flip-flop versus latch?",
        optionsAr: [
          "القلاب أكبر دائمًا",
          "المزلاج أسرع دائمًا",
          "القلاب يلتقط عند الحافة والمزلاج يتبع المستوى",
          "لا فرق",
        ],
        optionsEn: [
          "Flip-flop is always bigger",
          "Latch is always faster",
          "Flip-flop captures at the edge; latch follows the level",
          "No difference",
        ],
        answer: 2,
        explanationAr: "انضباط الحافة يمنع السباقات.",
        explanationEn: "Edge discipline prevents races.",
      },
      {
        questionAr: "زمن الدورة يجب أن يكفي؟",
        questionEn: "Cycle time must cover?",
        optionsAr: [
          "زمن الشاشة",
          "زمن القرص",
          "زمن الشبكة",
          "الانتشار زائد الإعداد زائد الانحراف",
        ],
        optionsEn: [
          "Screen time",
          "Disk time",
          "Network time",
          "Propagation plus setup plus skew",
        ],
        answer: 3,
        explanationAr: "وإلا التُقطت قيم غير مستقرة.",
        explanationEn: "Otherwise unsettled values are captured.",
      },
      {
        questionAr: "سجل الإزاحة يفيد في؟",
        questionEn: "A shift register serves?",
        optionsAr: [
          "تحويل التسلسلي إلى متوازٍ وبالعكس",
          "جمع الأعداد",
          "تبريد الشريحة",
          "تخزين الملفات",
        ],
        optionsEn: [
          "Converting serial to parallel and back",
          "Adding numbers",
          "Cooling the chip",
          "Storing files",
        ],
        answer: 0,
        explanationAr: "قلب الاتصالات التسلسلية.",
        explanationEn: "Heart of serial communication.",
      },
      {
        questionAr: "آلة الحالة تتكون من؟",
        questionEn: "A state machine consists of?",
        optionsAr: [
          "ذاكرة فقط",
          "سجل حالة ومنطق انتقالات",
          "ساعة فقط",
          "مضاعفات فقط",
        ],
        optionsEn: [
          "Memory only",
          "State register and transition logic",
          "Clock only",
          "Multiplexers only",
        ],
        answer: 1,
        explanationAr: "الحالة الحالية والمدخلات يقرران التالية.",
        explanationEn: "Current state and inputs decide the next.",
      },
    ],
  },
];
