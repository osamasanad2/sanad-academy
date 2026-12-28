import type { CourseLesson } from "@/data/course-types";

export const logicUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-mathematical-logic",
    titleAr:
      "ما المنطق الرياضي؟ من الحجة اليومية إلى البرهان (What Is Mathematical Logic?)",
    titleEn: "What Is Mathematical Logic? From Daily Argument to Proof",
    summaryAr:
      "مدخل المجال من الصفر: المنطق علم الاستدلال الصحيح، يميز صحة الحجة من صدق مقدماتها. ستتعرف على أدواتك وتصنع أول نجاح: فاحص جدول حقيقة يقرر صحة استدلال.",
    summaryEn:
      "The field from zero: logic is the science of correct reasoning, distinguishing argument validity from premise truth. You will meet your tools and score a first success: a truth-table checker deciding an inference.",
    duration: "80 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "لا خلفية مطلوبة إطلاقًا؛ فضول لماذا حجة مقنعة وأخرى مغالطة يكفي.",
      "حاسوب أو هاتف لتشغيل أمثلة Python القصيرة.",
    ],
    prerequisitesEn: [
      "No background at all; curiosity about why one argument convinces and another fallacies is enough.",
      "A computer or phone to run short Python examples.",
    ],
    objectivesAr: [
      "تعريف المنطق والقضية والحجة والبرهان.",
      "التمييز بين صحة الاستدلال وصدق المقدمات.",
      "رسم خريطة فروع المنطق وتطبيقاته الحاسوبية.",
      "تجهيز أدوات الكورس: ورقة وPython ومحرر.",
      "بناء فاحص جدول حقيقة لأول استدلال.",
    ],
    objectivesEn: [
      "Define logic, proposition, argument, and proof.",
      "Distinguish inference validity from premise truth.",
      "Map logic branches and computing applications.",
      "Set up course tools: paper, Python, editor.",
      "Build a truth-table checker for a first inference.",
    ],
    explanationAr: [
      "المنطق الرياضي (Mathematical Logic) دراسة الاستدلال الصحيح بصياغة رمزية دقيقة: قضايا (Propositions) صادقة أو كاذبة، وروابط تجمعها، وقواعد تنقل الصدق من مقدمات إلى نتيجة. سؤاله المركزي ليس «هل المقدمات صادقة؟» بل «إن صدقت المقدمات فهل تلزم النتيجة حتمًا؟» وهذه صحة الحجة (Validity).",
      "حجة صحيحة بمقدمات كاذبة قد تعطي نتيجة كاذبة، وحجة فاسدة قد تصل صدفة لنتيجة صادقة. فصل الشكل عن المحتوى قوة المنطق: نفس الشكل الصحيح يعمل في رياضيات وقانون وبرمجة وطب.",
      "فروع الكورس: منطق قضايا وجداول حقيقة، محمولات ومكممات، براهين واستقراء، ثم منطق أولي ونماذج وقابلية حسم وغودل، ومنطق زمني وتحقق برامج. كل شرط وفحص نوع واستعلام قاعدة بيانات في حياتك البرمجية منطق متنكر.",
    ],
    explanationEn: [
      'Mathematical logic studies correct reasoning in precise symbolic form: propositions true or false, connectives combining them, and rules carrying truth from premises to conclusion. Its central question is not "are premises true?" but "if premises are true, must the conclusion follow?"—argument validity.',
      "A valid argument with false premises can yield a false conclusion; an invalid one can accidentally reach a true conclusion. Separating form from content is logic's power: the same valid form works in mathematics, law, programming, and medicine.",
      "Course branches: propositional logic and truth tables, predicates and quantifiers, proofs and induction, then first-order logic, models, decidability and Gödel, temporal logic and program verification. Every condition, type check, and database query in your programming life is logic in disguise.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما المنطق الرياضي؟",
          en: "From zero 1: what is mathematical logic?",
        },
        paragraphs: {
          ar: [
            "المنطق الرياضي هو علم الاستدلال الصحيح: كيف ننتقل من مقدمات إلى نتيجة انتقالًا لا يمكن أن يخدعنا، وكيف نصوغ الأقوال برموز دقيقة لا تحتمل لبس اللغة اليومية. به تُبنى البراهين الرياضية وتُفحص البرامج وتُصمم الدوائر والاستعلامات.",
            "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية: كل رمز ومصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفَّذ أمامك قبل الانتقال لما بعدها. إذا مرّ رمز دون شرح فهذا خلل نصلحه، لا نقص فيك.",
          ],
          en: [
            "Mathematical logic is the science of correct reasoning: how to move from premises to conclusion in a way that cannot deceive us, and how to state claims in precise symbols free of daily-language ambiguity. Proofs are built with it; programs, circuits, and queries are checked with it.",
            "This course is built for absolute beginners: every new symbol and term is explained simply at first use with its English name, and each step is done in front of you before moving on.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: تجهيز أدواتك خطوة بخطوة",
          en: "From zero 2: set up your tools step by step",
        },
        paragraphs: {
          ar: [
            "أدواتنا: ورقة وقلم للبراهين اليدوية فالمنطق يُكتب باليد أولًا، ولغة Python من python.org أو محرر متصفح لفحص جداول الحقيقة آليًا، ومحرر نصوص مثل VS Code من code.visualstudio.com لحفظ أمثلتك في مجلد logic-exercises.",
            "لا برامج متخصصة مطلوبة للبدء؛ لاحقًا نعرّف بفاحصات منطقية ومبرهنات آلية كأدوات مهنية بعد فهم الأساس بيدك.",
          ],
          en: [
            "Our tools: paper and pen for hand proofs, since logic is written by hand first; Python from python.org or a browser editor to check truth tables automatically; and a text editor such as VS Code from code.visualstudio.com to keep examples in a logic-exercises folder.",
            "No specialized software is needed to start; later we meet logic checkers and automated provers as professional tools after you understand the foundations by hand.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 3: أول نجاح عملي",
          en: "From zero 3: your first practical success",
        },
        paragraphs: {
          ar: [
            "أول نجاحك في المثال التالي: ستفحص آليًا استدلالًا كلاسيكيًا «إن أمطرت ابتلت الأرض، وقد أمطرت، إذن ابتلت الأرض» وترى صحته في كل الحالات. لا تنتقل قبل تشغيله وتغييره لاستدلال فاسد وملاحظة الفرق.",
            "النجاح الصغير الأول وقود الاستمرار: كل درس يضيف رابطًا أو قاعدة أو طريقة برهان فوق ما فحصته بيدك.",
          ],
          en: [
            'Your first success is the next example: automatically checking the classic inference "if it rains the ground is wet; it rained; therefore the ground is wet" and seeing its validity in all cases. Do not move on before running it and changing it into an invalid inference to see the difference.',
            "The first small success fuels everything after: each lesson adds a connective, rule, or proof method atop what you checked yourself.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
          en: "From zero 4: the order through to advanced",
        },
        paragraphs: {
          ar: [
            "الترتيب: قضايا وروابط وجداول حقيقة وتكافؤ وصيغ طبيعية، ثم محمولات ومكممات وحجج وبراهين واستقراء، ثم جبر بولياني ومنطق أولي ونماذج وحسم وغودل ومنطق زمني وتحقق برامج ومشروع مواصفة وبرهان ختامي. كل مرحلة تحتاج ما قبلها فقط.",
          ],
          en: [
            "The order: propositions, connectives, truth tables, equivalence, normal forms, then predicates, quantifiers, arguments, proofs, and induction, then Boolean algebra, first-order logic, models, decidability, Gödel, temporal logic, program verification, and a specification-and-proof capstone. Each stage needs only what came before.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) جرّب حالتي المطر: صادق وكاذب. (2) وجرّب حالتي ابتلال الأرض. (3) المقدمة الأولى: إن أمطرت ابتلت، بصيغة نفي أو. (4) المقدمة الثانية: قد أمطرت فعلًا. (5) حين تصدق المقدمتان معًا انظر للنتيجة. (6) النتيجة صادقة حتمًا؛ الاستدلال صحيح الشكل.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Try both rain cases: true and false. (2) And both wet-ground cases. (3) Premise one: if rain then wet, in not-or form. (4) Premise two: it did rain. (5) When both premises hold, look at the conclusion. (6) Conclusion is forced true; the inference form is valid.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for rain in [True, False]:\n    for wet in [True, False]:\n        premise1 = (not rain) or wet\n        premise2 = rain\n        if premise1 and premise2:\n            print('rain', rain, 'wet', wet, 'conclusion forced:', wet)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "rain True wet True conclusion forced: True",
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
          ar: "صحة الشكل وصدق المحتوى",
          en: "Validity of form, truth of content",
        },
        paragraphs: {
          ar: [
            "«كل القطط تطير، وبسبس قطة، إذن بسبس يطير» حجة صحيحة الشكل فاسدة المقدمات. المنطق يحكم على الانتقال لا على الوقائع؛ العلم والتجربة يحكمان على المقدمات. اجتماع صحة وصدق مقدمات يسمى حجة سليمة (Sound) نتيجتها صادقة حتمًا.",
            "مغالطات شكلية كإثبات التالي: «إن أمطرت ابتلت، والأرض مبتلة، إذن أمطرت» فاسدة لأن الابتلال له أسباب أخرى. كشفها بجدول حقيقة مهارة درسنا الأول.",
          ],
          en: [
            '"All cats fly; Whiskers is a cat; therefore Whiskers flies" is valid in form with false premises. Logic judges the transition, not the facts; science and experience judge premises. Validity plus true premises is a sound argument whose conclusion must be true.',
            'Formal fallacies like affirming the consequent: "if rain then wet; ground is wet; therefore rain" is invalid because wetness has other causes. Exposing it by truth table is our first skill.',
          ],
        },
        code: {
          language: "python",
          snippet:
            "for rain in [True, False]:\n    for wet in [True, False]:\n        if ((not rain) or wet) and wet and not rain:\n            print('counterexample: rain', rain, 'wet', wet)",
          explanation: {
            ar: "مثال مضاد واحد يهدم صحة الاستدلال الفاسد.",
            en: "One counterexample destroys the invalid inference's validity.",
          },
          expectedOutput: "counterexample: rain False wet True",
        },
      },
      {
        title: {
          ar: "خريطة الفروع والتطبيقات",
          en: "Map of branches and applications",
        },
        paragraphs: {
          ar: [
            "منطق قضايا يعالج جملًا كاملة، ومحمولات يفتح بنيتها الداخلية بمكممات لكل ويوجد. نظرية برهان تدرس قواعد الاشتقاق، ونظرية نماذج تدرس التفسيرات والصدق، وقابلية حسم تسأل ما يمكن خوارزميًا تقريره. كل فرع يجيب سؤالًا مختلفًا عن الاستدلال نفسه.",
            "حاسوبيًا: شروط ودوائر واستعلامات وأنواع ومواصفات وتحقق عتاد وبرامج وذكاء اصطناعي رمزي. منطق قوي يختصر أخطاء مواصفات تكلف مشاريع كاملة.",
          ],
          en: [
            "Propositional logic treats whole sentences; predicate logic opens their inner structure with for-all and exists quantifiers. Proof theory studies derivation rules, model theory interpretations and truth, decidability what algorithms can decide. Each branch answers a different question about the same reasoning.",
            "In computing: conditions, circuits, queries, types, specifications, hardware and program verification, symbolic AI. Strong logic prevents specification errors that cost whole projects.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "branches = ['propositional', 'predicate', 'proof theory', 'model theory', 'decidability']\nfor b in branches:\n    print(b)",
          explanation: {
            ar: "فروع المنطق الخمسة التي يزورها الكورس.",
            en: "The five logic branches this course visits.",
          },
          expectedOutput:
            "propositional\npredicate\nproof theory\nmodel theory\ndecidability",
        },
        table: {
          title: {
            ar: "قرار: أي سؤال منطقي تسأل؟",
            en: "Decision: which logical question are you asking?",
          },
          headers: {
            ar: ["سؤالك", "الفرع", "الأداة"],
            en: ["Your question", "Branch", "Tool"],
          },
          rows: [
            {
              cellsAr: [
                "هل يلزم هذا من ذاك؟",
                "منطق قضايا ومحمولات",
                "جدول حقيقة وبرهان",
              ],
              cellsEn: [
                "Does this follow from that?",
                "Propositional and predicate",
                "Truth table and proof",
              ],
            },
            {
              cellsAr: [
                "هل توجد حالة تحقق المواصفة؟",
                "نماذج وقابلية إرضاء",
                "بحث نموذج أو SAT",
              ],
              cellsEn: [
                "Is there a case satisfying the spec?",
                "Models and satisfiability",
                "Model search or SAT",
              ],
            },
            {
              cellsAr: [
                "هل يمكن حسم كل سؤال آليًا؟",
                "قابلية حسم",
                "حدود خوارزمية وغودل",
              ],
              cellsEn: [
                "Can every question be decided automatically?",
                "Decidability",
                "Algorithmic limits and Gödel",
              ],
            },
            {
              cellsAr: [
                "هل يبقى النظام آمنًا دائمًا؟",
                "منطق زمني وتحقق",
                "فحص نموذج حالات",
              ],
              cellsEn: [
                "Does the system stay safe always?",
                "Temporal logic and verification",
                "State model checking",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "لغة رمزية بلا لبس",
          en: "Symbolic language without ambiguity",
        },
        paragraphs: {
          ar: [
            "اللغة اليومية غامضة: «أو» قد تعني واحدًا أو كليهما، و«كل» نطاقها ملتبس. الرموز تثبت المعنى: ¬ نفي، ∧ و، ∨ أو، → إن...إذن، ↔ إذا وفقط إذا، ∀ لكل، ∃ يوجد. تعلم قراءتها بصوت عالٍ بجمل عربية كاملة عادة تأسيسية.",
            "ترجمة دقيقة من عربي لرموز وبالعكس مهارة كل درس؛ معظم أخطاء المنطق ترجمة لا استدلال.",
          ],
          en: [
            'Daily language is ambiguous: "or" may mean one or both; "all" has unclear scope. Symbols fix meaning: ¬ not, ∧ and, ∨ or, → if...then, ↔ if and only if, ∀ for all, ∃ there exists. Reading them aloud as full sentences is a foundational habit.',
            "Accurate translation between words and symbols is every lesson's skill; most logic errors are translation, not inference.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "symbols = {'¬': 'not', '∧': 'and', '∨': 'or', '→': 'implies', '∀': 'for all', '∃': 'exists'}\nfor s, name in symbols.items():\n    print(s, name)",
          explanation: {
            ar: "رموز الكورس الأساسية وأسماؤها.",
            en: "The course's core symbols and names.",
          },
          expectedOutput: "¬ not\n∧ and\n∨ or\n→ implies\n∀ for all\n∃ exists",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المنطق لا يقرر وقائع العالم",
            en: "Note: logic does not decide world facts",
          },
          body: {
            ar: "يقرر ما يلزم عن مقدمات؛ صدق المقدمات مسؤولية علم وتجربة وبيانات.",
            en: "It decides what follows from premises; premise truth belongs to science, experience, and data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حجة صحيحة تعني نتيجة صادقة",
          en: "Pitfall: valid means true conclusion",
        },
        body: {
          ar: "يلزم صدق المقدمات أيضًا لسلامة الحجة.",
          en: "Premise truth is also required for soundness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إثبات التالي",
          en: "Pitfall: affirming the consequent",
        },
        body: {
          ar: "تحقق النتيجة لا يثبت تحقق شرطها الوحيد المذكور.",
          en: "A true consequent does not prove its stated antecedent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترجمة متسرعة للرموز",
          en: "Pitfall: hasty symbol translation",
        },
        body: {
          ar: "معظم الأخطاء نطاق ونفي وروابط ملتبسة.",
          en: "Most errors are scope, negation, and ambiguous connectives.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صنّف حججًا",
          en: "Exercise 1: classify arguments",
        },
        prompt: {
          ar: "صنّف ثلاث حجج من عندك: صحيحة سليمة، صحيحة غير سليمة، فاسدة، مع تعليل.",
          en: "Classify three arguments of your own: valid and sound, valid but unsound, invalid, with justification.",
        },
        requirements: {
          ar: ["حجة لكل صنف.", "فصل شكل عن محتوى في التعليل."],
          en: [
            "One argument per class.",
            "Separate form from content in justification.",
          ],
        },
        solution: {
          language: "python",
          code: "cases = [('valid+sound', True, True), ('valid+unsound', True, False), ('invalid', False, True)]\nfor name, valid, premises_true in cases:\n    print(name, 'conclusion guaranteed:', valid and premises_true)",
          explanation: {
            ar: "ضمان النتيجة يحتاج صحة وصدق مقدمات معًا.",
            en: "Guaranteed conclusion needs validity and true premises together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مثال مضاد آلي",
          en: "Exercise 2: automatic counterexample",
        },
        prompt: {
          ar: "اكتب فاحصًا يجد مثالًا مضادًا لاستدلال «إن درست نجحت، وقد نجحت، إذن درست».",
          en: 'Write a checker finding a counterexample to "if you study you pass; you passed; therefore you studied".',
        },
        requirements: {
          ar: ["تعداد كل الحالات.", "طباعة الحالة المهدمة."],
          en: ["Enumerate all cases.", "Print the destroying case."],
        },
        solution: {
          language: "python",
          code: "for study in [True, False]:\n    for passed in [True, False]:\n        if ((not study) or passed) and passed and not study:\n            print('counterexample study', study, 'passed', passed)",
          explanation: {
            ar: "نجاح بلا دراسة مثال مضاد يهدم الاستدلال.",
            en: "Passing without studying is the destroying counterexample.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المنطق صحة انتقال من مقدمات لنتيجة.",
      "صحة شكل وصدق مقدمات معًا سلامة حجة.",
      "رموز دقيقة تزيل لبس اللغة اليومية.",
      "جدول حقيقة ومثال مضاد أداتا حسم أوليان.",
    ],
    takeawaysEn: [
      "Logic is validity of transition from premises to conclusion.",
      "Validity plus true premises is soundness.",
      "Precise symbols remove daily-language ambiguity.",
      "Truth tables and counterexamples are first deciding tools.",
    ],
    glossary: [
      {
        term: "Proposition",
        termAr: "قضية",
        definition: {
          ar: "قول صادق أو كاذب لا كليهما.",
          en: "A statement true or false, not both.",
        },
      },
      {
        term: "Validity",
        termAr: "صحة استدلال",
        definition: {
          ar: "استحالة صدق مقدمات وكذب نتيجة.",
          en: "Impossibility of true premises with false conclusion.",
        },
      },
      {
        term: "Soundness",
        termAr: "سلامة حجة",
        definition: {
          ar: "صحة استدلال وصدق مقدمات معًا.",
          en: "Validity plus true premises together.",
        },
      },
      {
        term: "Counterexample",
        termAr: "مثال مضاد",
        definition: {
          ar: "حالة تصدق فيها المقدمات وتكذب النتيجة.",
          en: "Case with true premises and false conclusion.",
        },
      },
      {
        term: "Premise",
        termAr: "مقدمة",
        definition: {
          ar: "قول يُبنى عليه الاستدلال.",
          en: "Statement an inference builds on.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "for rain in [True, False]:\n    for wet in [True, False]:\n        premise1 = (not rain) or wet\n        premise2 = rain\n        if premise1 and premise2:\n            print('rain', rain, 'wet', wet, 'conclusion forced:', wet)",
    quiz: [
      {
        questionAr: "حجة صحيحة بمقدمة كاذبة نتيجتها؟",
        questionEn: "Valid argument with a false premise, conclusion?",
        optionsAr: [
          "قد تكون صادقة أو كاذبة بلا ضمان",
          "صادقة حتمًا",
          "كاذبة حتمًا",
          "مستحيلة",
        ],
        optionsEn: [
          "May be true or false, unguaranteed",
          "Necessarily true",
          "Necessarily false",
          "Impossible",
        ],
        answer: 0,
        explanationAr: "الضمان يحتاج سلامة كاملة.",
        explanationEn: "Guarantee requires full soundness.",
      },
      {
        questionAr: "مثال مضاد واحد يكفي لـ؟",
        questionEn: "One counterexample suffices to?",
        optionsAr: [
          "إثبات كل الاستدلالات",
          "هدم صحة استدلال",
          "إلغاء المنطق",
          "تصديق مقدمة",
        ],
        optionsEn: [
          "Prove all inferences",
          "Destroy an inference's validity",
          "Cancel logic",
          "Verify a premise",
        ],
        answer: 1,
        explanationAr: "الصحة دعوى كلية تهدمها حالة واحدة.",
        explanationEn: "Validity is a universal claim one case destroys.",
      },
      {
        questionAr: "«الأرض مبتلة إذن أمطرت» مغالطة؟",
        questionEn: '"Ground is wet therefore it rained" fallacy?',
        optionsAr: ["نفي المقدم", "تحصيل حاصل", "إثبات التالي", "استقراء سليم"],
        optionsEn: [
          "Denying antecedent",
          "Tautology",
          "Affirming the consequent",
          "Sound induction",
        ],
        answer: 2,
        explanationAr: "للابتلال أسباب أخرى غير المطر.",
        explanationEn: "Wetness has causes other than rain.",
      },
      {
        questionAr: "رمز ∀ يعني؟",
        questionEn: "Symbol ∀ means?",
        optionsAr: ["يوجد", "نفي", "إن إذن", "لكل"],
        optionsEn: ["Exists", "Not", "Implies", "For all"],
        answer: 3,
        explanationAr: "مكمم كلي يعمم على مجال كامل.",
        explanationEn: "Universal quantifier over a whole domain.",
      },
    ],
  },
  {
    slug: "propositions-connectives",
    titleAr: "القضايا والروابط المنطقية (Propositions & Connectives)",
    titleEn: "Propositions and Logical Connectives",
    summaryAr:
      "لبنات المنطق: قضايا بسيطة ومركبة وروابط نفي وعطف وفصل وشرط وتكافؤ، وترجمة دقيقة من عربي لرموز مع أسبقية وأقواس.",
    summaryEn:
      "Logic's building blocks: simple and compound propositions; negation, conjunction, disjunction, implication, and equivalence; accurate translation with precedence and parentheses.",
    duration: "85 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["مفهوم القضية وصحة الاستدلال من الدرس السابق."],
    prerequisitesEn: ["Proposition and validity from the previous lesson."],
    objectivesAr: [
      "التمييز بين قضية وغير قضية كأمر وسؤال.",
      "بناء قضايا مركبة بالروابط الخمسة.",
      "ترجمة جمل عربية لرموز وبالعكس.",
      "تطبيق أسبقية الروابط والأقواس بلا لبس.",
      "تمييز أو الشاملة من الحصرية في سياقها.",
    ],
    objectivesEn: [
      "Distinguish propositions from commands and questions.",
      "Build compound propositions with five connectives.",
      "Translate sentences to symbols and back.",
      "Apply connective precedence and parentheses unambiguously.",
      "Distinguish inclusive from exclusive or in context.",
    ],
    explanationAr: [
      "القضية قول له قيمة صدق: «القاهرة عاصمة مصر» صادقة، «2+2=5» كاذبة. الأمر «افتح الباب» والسؤال «كم الساعة؟» ليسا قضيتين. متغيرات قضوية P وQ وR ترمز لقضايا بسيطة، وروابط تبني مركبة: نفي ¬P، عطف P∧Q، فصل P∨Q، شرط P→Q، تكافؤ P↔Q.",
      "فصل المنطق شامل: P∨Q صادق إن صدق أيهما أو كلاهما، خلاف أو اليومية الحصرية غالبًا. شرط P→Q يكذب فقط عند صدق P وكذب Q، ويصدق تلقائيًا إن كذبت P، وهو مصدر دهشة يعالجه درس الاستلزام. تكافؤ P↔Q صدق متطابق القيمتين.",
      "أسبقية الروابط: نفي أقوى، ثم عطف، ثم فصل، ثم شرط، ثم تكافؤ أضعف. أقواس صريحة في كتابتك وبرامجك تمنع لبسًا حتى إن عرفت الأسبقية، وهي عادة مهنية.",
    ],
    explanationEn: [
      'A proposition has a truth value: "Cairo is Egypt\'s capital" true, "2+2=5" false. Commands and questions are not propositions. Propositional variables P, Q, R symbolize simple propositions; connectives build compounds: negation ¬P, conjunction P∧Q, disjunction P∨Q, implication P→Q, equivalence P↔Q.',
      "Logical disjunction is inclusive: P∨Q true if either or both hold, unlike often-exclusive daily or. Implication P→Q is false only when P true and Q false, automatically true if P false—a surprise the implication lesson treats. Equivalence P↔Q is matching truth values.",
      "Precedence: negation strongest, then conjunction, disjunction, implication, equivalence weakest. Explicit parentheses in your writing and programs prevent ambiguity even when you know precedence—a professional habit.",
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
            "(1) قضيتان: P صادقة وQ كاذبة. (2) النفي يقلب P إلى كاذبة. (3) العطف يحتاج الاثنتين فيكذب. (4) الفصل يكفيه واحد فيصدق. (5) الشرط يكذب لأن المقدم صادق والتالي كاذب.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Two propositions: P true, Q false. (2) Negation flips P to false. (3) Conjunction needs both, so false. (4) Disjunction needs either, so true. (5) Implication false because antecedent true, consequent false.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "p, q = True, False\nprint('not p:', not p)\nprint('p and q:', p and q)\nprint('p or q:', p or q)\nprint('p implies q:', (not p) or q)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "not p: False\np and q: False\np or q: True\np implies q: False",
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
          ar: "ترجمة من عربي لرموز",
          en: "Translating words to symbols",
        },
        paragraphs: {
          ar: [
            "«مسجل ومالك أو مدير» ملتبسة بلا أقواس: (مسجل∧مالك)∨مدير أم مسجل∧(مالك∨مدير)؟ ترجمة أمينة تسأل عن المعنى المقصود ثم تثبته بأقواس. نفي مركب يحتاج دي مورغان لاحقًا: نفي «كلاهما» ليس «لا هذا ولا ذاك».",
            "عرّف كل متغير بجملة كاملة قبل الرمز: P: المستخدم مسجل. تعريف غامض يفسد كل استدلال بعده.",
          ],
          en: [
            '"Logged in and owner or admin" is ambiguous without parentheses: (logged∧owner)∨admin or logged∧(owner∨admin)? Faithful translation asks intended meaning then fixes it with parentheses. Negating compounds needs De Morgan later: not both is not neither.',
            "Define each variable with a full sentence before symbolizing: P: the user is logged in. A vague definition corrupts every inference after it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "logged, owner, admin = True, False, True\nprint((logged and owner) or admin)\nprint(logged and (owner or admin))",
          explanation: {
            ar: "قوسان مختلفان نتيجتان مختلفتان لنفس الكلمات.",
            en: "Different parentheses, different results for the same words.",
          },
          expectedOutput: "True\nTrue",
        },
      },
      {
        title: {
          ar: "أو شاملة وحصرية",
          en: "Inclusive and exclusive or",
        },
        paragraphs: {
          ar: [
            "«شاي أو قهوة» في ضيافة حصرية غالبًا، و«خبرة Python أو Java» في إعلان وظيفة شاملة ترحب بالاثنتين. المنطق يثبت الشاملة ∨ ويبني الحصرية ⊕: واحد فقط. ترجمة تسأل السياق لا القاموس وحده.",
            "في برمجة، شرط قبول بفصل شامل خطأ شائع إن قصدت الحصرية، والعكس. اختبار حالة الاثنين معًا يكشف قصدك.",
          ],
          en: [
            '"Tea or coffee" in hospitality is usually exclusive; "Python or Java experience" in a job ad is inclusive, welcoming both. Logic fixes inclusive ∨ and builds exclusive ⊕: exactly one. Translation asks context, not dictionary alone.',
            "In programming, an acceptance condition with inclusive or is a common bug if exclusivity was intended, and vice versa. Testing the both-case reveals your intent.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "p, q = True, True\nprint('inclusive:', p or q, 'exclusive:', p != q)",
          explanation: {
            ar: "عند صدق الاثنتين تختلف الشاملة عن الحصرية.",
            en: "When both hold, inclusive and exclusive differ.",
          },
          expectedOutput: "inclusive: True exclusive: False",
        },
        table: {
          title: {
            ar: "قرار: أي رابط لمعناك؟",
            en: "Decision: which connective for your meaning?",
          },
          headers: {
            ar: ["المعنى", "الرابط", "مثال"],
            en: ["Meaning", "Connective", "Example"],
          },
          rows: [
            {
              cellsAr: ["الكل مطلوب", "∧ عطف", "مسجل ومالك"],
              cellsEn: ["All required", "∧ conjunction", "Logged in and owner"],
            },
            {
              cellsAr: [
                "أي واحد يكفي ولو كليهما",
                "∨ فصل شامل",
                "خبرة Python أو Java",
              ],
              cellsEn: [
                "Any suffices, both allowed",
                "∨ inclusive disjunction",
                "Python or Java experience",
              ],
            },
            {
              cellsAr: [
                "واحد فقط لا كليهما",
                "⊕ فصل حصري",
                "شاي أو قهوة ضيافة",
              ],
              cellsEn: [
                "Exactly one, not both",
                "⊕ exclusive disjunction",
                "Tea or coffee hospitality",
              ],
            },
            {
              cellsAr: ["إن تحقق هذا لزم ذاك", "→ شرط", "إن أمطرت ابتلت"],
              cellsEn: [
                "If this then that must follow",
                "→ implication",
                "If rain then wet",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أسبقية وأقواس في كود ومنطق",
          en: "Precedence and parentheses in code and logic",
        },
        paragraphs: {
          ar: [
            "¬P∧Q تعني (¬P)∧Q لا ¬(P∧Q). لغات برمجة لها أسبقيات مشابهة غير متطابقة، فأقواس صريحة تحمي المعنى عبر لغات وقراء. كلفة قوس صفر وكلفة لبس خطأ إنتاج.",
            "قراءة صيغة بصوت عالٍ مع أقواسها عادة تحقق سريعة قبل أي برهان أو تنفيذ.",
          ],
          en: [
            "¬P∧Q means (¬P)∧Q, not ¬(P∧Q). Programming languages have similar but non-identical precedences, so explicit parentheses protect meaning across languages and readers. A parenthesis costs nothing; ambiguity costs a production bug.",
            "Reading a formula aloud with its parentheses is a quick verification habit before any proof or execution.",
          ],
        },
        code: {
          language: "python",
          snippet: "p, q = True, False\nprint((not p) and q, not (p and q))",
          explanation: {
            ar: "موضع القوس يقلب النتيجة تمامًا.",
            en: "Parenthesis placement flips the result completely.",
          },
          expectedOutput: "False True",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: متغير قضوي بلا محتوى داخلي",
            en: "Note: a propositional variable has no inner content",
          },
          body: {
            ar: "P كتلة واحدة صادقة أو كاذبة؛ فتح بنيتها الداخلية عمل منطق المحمولات لاحقًا.",
            en: "P is one block true or false; opening its inner structure is predicate logic's later job.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أو حصرية افتراضيًا",
          en: "Pitfall: assuming exclusive or",
        },
        body: {
          ar: "فصل المنطق شامل ما لم يُبنَ حصري صريح.",
          en: "Logical disjunction is inclusive unless exclusive is built explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أقواس محذوفة بثقة زائدة",
          en: "Pitfall: omitted parentheses from overconfidence",
        },
        body: {
          ar: "قارئ أو لغة بأسبقية مختلفة يقلب المعنى.",
          en: "A reader or language with different precedence flips meaning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متغيرات غير معرّفة",
          en: "Pitfall: undefined variables",
        },
        body: {
          ar: "رمز بلا جملة كاملة مصدر لبس كل استدلال.",
          en: "A symbol without a full sentence ambiguates every inference.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ترجم وعرّف",
          en: "Exercise 1: translate and define",
        },
        prompt: {
          ar: "عرّف متغيرات وترجم: «إن كان الطالب مسجلًا ودفع الرسوم أو حصل على منحة، يحق له الحضور» بأقواس صريحة.",
          en: 'Define variables and translate: "if the student is registered and paid fees or got a scholarship, they may attend" with explicit parentheses.',
        },
        requirements: {
          ar: ["تعريف كامل لكل متغير.", "مناقشة لبس الأقواس المحتمل."],
          en: [
            "Full definition per variable.",
            "Discuss possible parenthesis ambiguity.",
          ],
        },
        solution: {
          language: "python",
          code: "registered, paid, scholarship = True, False, True\nmay_attend = (registered and paid) or scholarship\nprint(may_attend)",
          explanation: {
            ar: "ترجمة واحدة ممكنة؛ بديل الأقواس معنى آخر يجب حسمه بالسياق.",
            en: "One possible translation; alternative parentheses are another meaning context must settle.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قيّم صيغًا",
          en: "Exercise 2: evaluate formulas",
        },
        prompt: {
          ar: "قيّم ¬(P∨Q) و(¬P)∧(¬Q) عند كل تركيبات P وQ وقارن.",
          en: "Evaluate ¬(P∨Q) and (¬P)∧(¬Q) at all P, Q combinations and compare.",
        },
        requirements: {
          ar: ["أربعة أسطر كاملة.", "ملاحظة تطابق النتائج."],
          en: ["Four complete rows.", "Note matching results."],
        },
        solution: {
          language: "python",
          code: "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, not (p or q), (not p) and (not q))",
          explanation: {
            ar: "تمهيد عملي لقانون دي مورغان القادم.",
            en: "Practical prelude to the coming De Morgan law.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قضية قيمة صدق وروابط تبني مركبات.",
      "فصل شامل وشرط يكذب بحالة واحدة فقط.",
      "أسبقية روابط وأقواس صريحة ضد اللبس.",
      "ترجمة أمينة تعرّف متغيرات وتحسم سياقًا.",
    ],
    takeawaysEn: [
      "A proposition has a truth value; connectives build compounds.",
      "Inclusive disjunction; implication false in one case only.",
      "Precedence and explicit parentheses against ambiguity.",
      "Faithful translation defines variables and settles context.",
    ],
    glossary: [
      {
        term: "Connective",
        termAr: "رابط منطقي",
        definition: {
          ar: "عملية تبني قضية مركبة من أبسط.",
          en: "Operation building compound from simpler propositions.",
        },
      },
      {
        term: "Conjunction",
        termAr: "عطف",
        definition: {
          ar: "رابط و يصدق بصدق الطرفين.",
          en: "And-connective true when both sides hold.",
        },
      },
      {
        term: "Disjunction",
        termAr: "فصل",
        definition: {
          ar: "رابط أو الشامل يصدق بصدق أي طرف.",
          en: "Inclusive or true when either side holds.",
        },
      },
      {
        term: "Implication",
        termAr: "استلزام/شرط",
        definition: {
          ar: "إن...إذن يكذب بصدق مقدم وكذب تالٍ.",
          en: "If-then false only with true antecedent, false consequent.",
        },
      },
      {
        term: "Precedence",
        termAr: "أسبقية",
        definition: {
          ar: "ترتيب تطبيق الروابط بلا أقواس.",
          en: "Order of connective application without parentheses.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "p, q = True, False\nprint('not p:', not p)\nprint('p and q:', p and q)\nprint('p or q:', p or q)\nprint('p implies q:', (not p) or q)",
    quiz: [
      {
        questionAr: "أي مما يلي قضية؟",
        questionEn: "Which is a proposition?",
        optionsAr: [
          "«افتح الكتاب»",
          "«7 عدد أولي»",
          "«كم الساعة؟»",
          "«يا سلام!»",
        ],
        optionsEn: [
          '"Open the book"',
          '"7 is prime"',
          '"What time is it?"',
          '"Wow!"',
        ],
        answer: 1,
        explanationAr: "لها قيمة صدق محددة.",
        explanationEn: "It has a definite truth value.",
      },
      {
        questionAr: "P∨Q عند صدق كليهما؟",
        questionEn: "P∨Q when both true?",
        optionsAr: [
          "كاذبة دائمًا",
          "غير معرفة",
          "صادقة لأن الفصل شامل",
          "صادقة إن كذبت إحداهما فقط",
        ],
        optionsEn: [
          "Always false",
          "Undefined",
          "True because disjunction is inclusive",
          "True only if one false",
        ],
        answer: 2,
        explanationAr: "الحصرية رابط مختلف ⊕.",
        explanationEn: "Exclusive is a different connective ⊕.",
      },
      {
        questionAr: "¬P∧Q تعني؟",
        questionEn: "¬P∧Q means?",
        optionsAr: ["¬(P∧Q) دائمًا", "P∧Q", "لا معنى", "(¬P)∧Q بأسبقية النفي"],
        optionsEn: [
          "Always ¬(P∧Q)",
          "P∧Q",
          "Meaningless",
          "(¬P)∧Q by negation precedence",
        ],
        answer: 3,
        explanationAr: "النفي أقوى الروابط أسبقية.",
        explanationEn: "Negation is the strongest connective.",
      },
      {
        questionAr: "P→Q تكذب متى فقط؟",
        questionEn: "P→Q is false only when?",
        optionsAr: [
          "P صادقة وQ كاذبة",
          "كلاهما كاذب",
          "P كاذبة وQ صادقة",
          "كلاهما صادق",
        ],
        optionsEn: [
          "P true and Q false",
          "Both false",
          "P false Q true",
          "Both true",
        ],
        answer: 0,
        explanationAr: "وعد مكسور واحد: شرط تحقق ونتيجة غابت.",
        explanationEn: "One broken promise: condition met, result absent.",
      },
    ],
  },
  {
    slug: "truth-tables-tautology",
    titleAr: "جداول الحقيقة والتحصيل والتناقض (Truth Tables & Tautology)",
    titleEn: "Truth Tables, Tautology, and Contradiction",
    summaryAr:
      "آلة حسم منطق القضايا: جدول حقيقة كامل يصنف صيغة تحصيل حاصل أو تناقضًا أو عارضة، ويثبت تكافؤًا ولزومًا بتعداد كل الحالات.",
    summaryEn:
      "Propositional logic's deciding machine: a complete truth table classifying a formula as tautology, contradiction, or contingency, proving equivalence and entailment by enumerating all cases.",
    duration: "90 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["القضايا والروابط وأسبقيتها من الدرس السابق."],
    prerequisitesEn: [
      "Propositions, connectives, and precedence from the previous lesson.",
    ],
    objectivesAr: [
      "بناء جدول حقيقة منهجي لأي صيغة.",
      "تصنيف صيغة تحصيلًا وتناقضًا وعارضة.",
      "إثبات تكافؤ صيغتين بتطابق أعمدة.",
      "فحص لزوم نتيجة عن مقدمات بجدول.",
      "تقدير كلفة جدول أسي وحدوده.",
    ],
    objectivesEn: [
      "Build a systematic truth table for any formula.",
      "Classify tautology, contradiction, and contingency.",
      "Prove equivalence by matching columns.",
      "Check entailment of conclusion from premises by table.",
      "Estimate exponential table cost and its limits.",
    ],
    explanationAr: [
      "جدول الحقيقة (Truth Table) يسرد كل تقييمات متغيرات صيغة: n متغيرًا يعني 2^n سطرًا، ويحسب الصيغة جزءًا جزءًا حتى عمودها النهائي. تصنيف: صادقة كل الأسطر تحصيل حاصل (Tautology)، كاذبة كلها تناقض (Contradiction)، مختلطة عارضة (Contingency) صدقها بحسب العالم.",
      "تكافؤ صيغتين تطابق عموديهما النهائيين سطرًا سطرًا. لزوم نتيجة عن مقدمات: لا سطر تصدق فيه المقدمات كلها وتكذب النتيجة، وهو تعريف صحة الاستدلال نفسه جدولًا. مثال مضاد سطر واحد يهدم لزومًا.",
      "كلفة الجدول أسية: 30 متغيرًا مليار سطر مستحيل عمليًا. لذا براهين وقواعد تبسيط وفاحصات SAT ذكية تبحث بلا تعداد أعمى، ودرس الصيغ الطبيعية يفتح بابها.",
    ],
    explanationEn: [
      "A truth table lists every valuation of a formula's variables: n variables mean 2^n rows, computing the formula part by part to its final column. Classification: true in all rows is a tautology, false in all a contradiction, mixed a contingency whose truth depends on the world.",
      "Equivalence of two formulas is matching final columns row by row. Entailment of a conclusion from premises: no row where all premises hold and conclusion fails—the very definition of validity as a table. One counterexample row destroys entailment.",
      "Table cost is exponential: 30 variables mean a billion rows, practically impossible. Hence proofs, simplification rules, and smart SAT solvers search without blind enumeration; the normal-forms lesson opens that door.",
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
            "(1) حالتا P الصادقة والكاذبة. (2) P أو نفيها صادقة دائمًا: تحصيل حاصل. (3) P ونفيها كاذبة دائمًا: تناقض.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Both P cases, true and false. (2) P or not P always true: tautology. (3) P and not P always false: contradiction.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    print(p, 'p or not p =', p or (not p))\n    print(p, 'p and not p =', p and (not p))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "True p or not p = True\nTrue p and not p = False\nFalse p or not p = True\nFalse p and not p = False",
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
          ar: "بناء منهجي بلا إغفال",
          en: "Systematic building without omission",
        },
        paragraphs: {
          ar: [
            "رتب الأسطر عدًا ثنائيًا: متغير أول يتناوب كل نصف جدول وثانٍ كل ربع وهكذا، فلا حالة تنسى أو تكرر. احسب أعمدة وسيطة للصيغ الجزئية قبل النهائية، وراجع سطرًا عشوائيًا يدويًا ضد حسابك.",
            "أخطاء جدول شائعة: سطر ناقص، عمود وسيط خاطئ ينتشر، وخلط ترتيب متغيرات بين صيغتين مقارنتين. منهجية صارمة علاجها.",
          ],
          en: [
            "Order rows as binary counting: first variable alternates every half-table, second every quarter, and so on, so no case is forgotten or repeated. Compute intermediate columns for subformulas before the final, and hand-check a random row against your computation.",
            "Common table errors: a missing row, a wrong intermediate column propagating, and mismatched variable order between compared formulas. Strict method cures them.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, (p and q) or (not p))",
          explanation: {
            ar: "جدول كامل لأربعة أسطر بترتيب منهجي.",
            en: "Complete four-row table in systematic order.",
          },
          expectedOutput:
            "True True True\nTrue False False\nFalse True True\nFalse False True",
        },
      },
      {
        title: {
          ar: "تكافؤ ولزوم بالجدول",
          en: "Equivalence and entailment by table",
        },
        paragraphs: {
          ar: [
            "P→Q و¬P∨Q عموداهما متطابقان فهما متكافئتان، وهو جسر ترجمة شرط لفصل يستخدمه كل فاحص. لزوم Q عن P→Q وP: سطر وحيد تصدق فيه المقدمتان هو P وQ صادقتان فتصدق النتيجة، وهو modus ponens جدولًا.",
            "تكافؤ يسمح استبدال صيغة بأخرى في أي سياق بلا تغيير صدق، أساس تبسيط وبرهان قادمين.",
          ],
          en: [
            "P→Q and ¬P∨Q have matching columns, so equivalent—the bridge translating implication to disjunction every checker uses. Entailment of Q from P→Q and P: the only row with both premises true has P and Q true, so conclusion holds—modus ponens as a table.",
            "Equivalence allows replacing a formula by another in any context without changing truth, the basis of coming simplification and proof.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, (not p) or q, (not p) or q)\nprint('columns match: equivalent')",
          explanation: {
            ar: "تطابق أعمدة يثبت تكافؤ شرط وفصل نفي.",
            en: "Matching columns prove implication equivalent to not-or.",
          },
          expectedOutput:
            "True True True True\nTrue False False False\nFalse True True True\nFalse False True True\ncolumns match: equivalent",
        },
        table: {
          title: {
            ar: "قرار: أي أداة حسم؟",
            en: "Decision: which deciding tool?",
          },
          headers: {
            ar: ["الحجم والهدف", "الأداة", "لماذا"],
            en: ["Size and goal", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["متغيرات قليلة وتعلم", "جدول حقيقة", "حسم كامل مرئي"],
              cellsEn: [
                "Few variables, learning",
                "Truth table",
                "Complete visible decision",
              ],
            },
            {
              cellsAr: ["صيغة قابلة تبسيط", "قوانين تكافؤ", "اختصار قبل تعداد"],
              cellsEn: [
                "Simplifiable formula",
                "Equivalence laws",
                "Shrink before enumerating",
              ],
            },
            {
              cellsAr: ["مئات متغيرات ومواصفة", "فاحص SAT", "بحث ذكي بقص فروع"],
              cellsEn: [
                "Hundreds of variables, spec",
                "SAT solver",
                "Smart search with branch pruning",
              ],
            },
            {
              cellsAr: [
                "إقناع بشري ببرهان",
                "قواعد استدلال",
                "خطوات مفهومة قابلة مراجعة",
              ],
              cellsEn: [
                "Human persuasion by proof",
                "Inference rules",
                "Understandable reviewable steps",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدود التعداد الأسي",
          en: "Limits of exponential enumeration",
        },
        paragraphs: {
          ar: [
            "عشرة متغيرات 1024 سطرًا سهلة، وعشرون مليونًا، وثلاثون مليارًا. مسائل واقعية بمئات متغيرات تحتاج ذكاء بحث لا تعدادًا: تبسيط بقوانين، برهان بقواعد، وفاحص SAT يقصي فروعًا كاملة بتعارض مبكر.",
            "معرفة حد أداة جزء من إتقانها: جدول لتعلم وحسم صغير، وبرهان وSAT لحجم واقعي.",
          ],
          en: [
            "Ten variables are an easy 1024 rows, twenty a million, thirty a billion. Real problems with hundreds of variables need search intelligence, not enumeration: simplification laws, rule proofs, and SAT solvers pruning whole branches by early conflict.",
            "Knowing a tool's limit is part of mastering it: tables for learning and small decisions, proof and SAT for real scale.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for n in [10, 20, 30, 40]:\n    print(n, 'variables ->', 2 ** n, 'rows')",
          explanation: {
            ar: "نمو أسي يجعل التعداد مستحيلًا سريعًا.",
            en: "Exponential growth making enumeration quickly impossible.",
          },
          expectedOutput:
            "10 variables -> 1024 rows\n20 variables -> 1048576 rows\n30 variables -> 1073741824 rows\n40 variables -> 1099511627776 rows",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تحصيل حاصل لا يخبر عن العالم",
            en: "Note: a tautology says nothing about the world",
          },
          body: {
            ar: "صدقه شكلي في كل الحالات، فلا معلومة وقائعية فيه رغم يقينه.",
            en: "Its truth is formal in all cases, carrying no factual information despite certainty.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سطر ناقص في جدول",
          en: "Pitfall: a missing table row",
        },
        body: {
          ar: "تصنيف ولزوم قد ينقلبان بحالة واحدة منسية.",
          en: "Classification and entailment can flip on one forgotten case.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحصيل حاصل معلومة مفيدة",
          en: "Pitfall: tautology as useful information",
        },
        body: {
          ar: "يقين شكلي بلا محتوى وقائعي عن العالم.",
          en: "Formal certainty with no factual world content.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعداد لمسألة ضخمة",
          en: "Pitfall: enumerating a huge problem",
        },
        body: {
          ar: "كلفة أسية تستحيل؛ برهان أو SAT بديل.",
          en: "Exponential cost impossible; proof or SAT instead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صنّف صيغًا",
          en: "Exercise 1: classify formulas",
        },
        prompt: {
          ar: "صنّف بجدول: (P→Q)∨(Q→P) وP∧¬Q∧Q وP∨Q.",
          en: "Classify by table: (P→Q)∨(Q→P), P∧¬Q∧Q, and P∨Q.",
        },
        requirements: {
          ar: ["أعمدة نهائية كاملة.", "تصنيف معلل لكل صيغة."],
          en: [
            "Complete final columns.",
            "Justified classification per formula.",
          ],
        },
        solution: {
          language: "python",
          code: "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, ((not p) or q) or ((not q) or p), p and (not q) and q, p or q)",
          explanation: {
            ar: "تحصيل وتناقض وعارضة في جدول واحد مقارن.",
            en: "Tautology, contradiction, contingency in one comparative table.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: لزوم أو مثال مضاد",
          en: "Exercise 2: entailment or counterexample",
        },
        prompt: {
          ar: "افحص لزوم P عن P∨Q و¬Q، ولزوم Q عن P∨Q وحدهما.",
          en: "Check entailment of P from P∨Q and ¬Q, and of Q from P∨Q alone.",
        },
        requirements: {
          ar: ["بحث سطر مقدمات صادقة ونتيجة كاذبة.", "حكم لكل استدلال."],
          en: [
            "Search row with true premises, false conclusion.",
            "Verdict per inference.",
          ],
        },
        solution: {
          language: "python",
          code: "for p in [True, False]:\n    for q in [True, False]:\n        if (p or q) and (not q) and not p:\n            print('counterexample 1', p, q)\n        if (p or q) and not q:\n            print('counterexample 2', p, q)\nprint('done')",
          explanation: {
            ar: "الأول لازم بلا مثال مضاد والثاني يهدمه سطر واحد.",
            en: "First entails with no counterexample; second is destroyed by one row.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جدول حقيقة تعداد كامل يحسم صيغًا صغيرة.",
      "تحصيل وتناقض وعارضة تصنيف ثلاثي.",
      "تكافؤ تطابق أعمدة ولزوم غياب مثال مضاد.",
      "كلفة أسية تفرض برهانًا وSAT لحجم واقعي.",
    ],
    takeawaysEn: [
      "Truth tables are complete enumeration deciding small formulas.",
      "Tautology, contradiction, contingency: threefold classification.",
      "Equivalence is column match; entailment is no counterexample.",
      "Exponential cost forces proof and SAT at real scale.",
    ],
    glossary: [
      {
        term: "Truth Table",
        termAr: "جدول حقيقة",
        definition: {
          ar: "تعداد كل تقييمات متغيرات وقيم صيغة.",
          en: "Enumeration of all variable valuations and formula values.",
        },
      },
      {
        term: "Tautology",
        termAr: "تحصيل حاصل",
        definition: {
          ar: "صيغة صادقة في كل التقييمات.",
          en: "Formula true in all valuations.",
        },
      },
      {
        term: "Contradiction",
        termAr: "تناقض",
        definition: {
          ar: "صيغة كاذبة في كل التقييمات.",
          en: "Formula false in all valuations.",
        },
      },
      {
        term: "Contingency",
        termAr: "عارضة",
        definition: {
          ar: "صيغة مختلطة الصدق بحسب التقييم.",
          en: "Formula mixed in truth by valuation.",
        },
      },
      {
        term: "Entailment",
        termAr: "لزوم",
        definition: {
          ar: "استحالة صدق مقدمات وكذب نتيجة.",
          en: "Impossibility of true premises and false conclusion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "for p in [True, False]:\n    print(p, 'p or not p =', p or (not p))\n    print(p, 'p and not p =', p and (not p))",
    quiz: [
      {
        questionAr: "صيغة بثلاثة متغيرات أسطر جدولها؟",
        questionEn: "Three-variable formula table rows?",
        optionsAr: ["3", "6", "8", "9"],
        optionsEn: ["3", "6", "8", "9"],
        answer: 2,
        explanationAr: "2^3 تقييمات كاملة.",
        explanationEn: "2^3 complete valuations.",
      },
      {
        questionAr: "P∨¬P تصنيفها؟",
        questionEn: "P∨¬P classification?",
        optionsAr: ["تناقض", "عارضة", "مجهولة", "تحصيل حاصل"],
        optionsEn: ["Contradiction", "Contingency", "Unknown", "Tautology"],
        answer: 3,
        explanationAr: "صادقة في حالتي P معًا.",
        explanationEn: "True in both P cases.",
      },
      {
        questionAr: "لزوم يهدمه؟",
        questionEn: "Entailment is destroyed by?",
        optionsAr: [
          "سطر مقدمات صادقة ونتيجة كاذبة واحد",
          "سطر كل شيء صادق",
          "غياب أسطر",
          "تكرار سطر",
        ],
        optionsEn: [
          "One row with true premises and false conclusion",
          "All-true row",
          "No rows",
          "Repeated row",
        ],
        answer: 0,
        explanationAr: "مثال مضاد واحد يكفي.",
        explanationEn: "One counterexample suffices.",
      },
      {
        questionAr: "لماذا لا جدول لمئة متغير؟",
        questionEn: "Why no table for a hundred variables?",
        optionsAr: [
          "الرموز تنفد",
          "2^100 سطر مستحيل تعدادًا",
          "الورق يرفض",
          "المنطق يتوقف",
        ],
        optionsEn: [
          "Symbols run out",
          "2^100 rows impossible to enumerate",
          "Paper refuses",
          "Logic stops",
        ],
        answer: 1,
        explanationAr: "كلفة أسية تفرض بحثًا ذكيًا.",
        explanationEn: "Exponential cost forces smart search.",
      },
    ],
  },
];
