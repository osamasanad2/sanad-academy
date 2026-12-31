import type { CourseLesson } from "@/data/course-types";

export const discreteUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "propositions-truth-tables",
    titleAr:
      "القضايا (Propositions) وجداول الحقيقة (Truth Tables): من جملة عادية إلى قيمة منطقية دقيقة",
    titleEn:
      "Propositions and truth tables: from an ordinary sentence to an exact logical value",
    summaryAr:
      "مدخل الرياضيات المتقطعة (Discrete Mathematics) في مجال الرياضيات، ويمهّد للخوارزميات وهياكل البيانات والمنطق الرياضي. تتعلّم ما القضية (Proposition)، والروابط المنطقية (Logical Connectives)، وكيف تبني جدول حقيقة (Truth Table) يفحص كل الحالات بدل التخمين، كما يفحص المبرمج شروط برنامجه.",
    summaryEn:
      "Entry to Discrete Mathematics in the mathematics domain, preparing you for algorithms, data structures, and mathematical logic. You learn what a proposition is, the logical connectives, and how to build a truth table that checks every case instead of guessing, just as a programmer checks program conditions.",
    duration: "70 دقيقة",
    source: "https://discrete.openmathbooks.org/dmoi3.html",
    prerequisitesAr: [
      "متطلب سابق: جبر أساسي وقراءة شروط بسيطة مثل «إذا كان العدد زوجيًا».",
      "موضع الكورس: مجال الرياضيات، قبل المنطق الرياضي ومع الخوارزميات وهياكل البيانات.",
    ],
    prerequisitesEn: [
      "Prerequisite: basic algebra and reading simple conditions such as 'if the number is even'.",
      "Course placement: mathematics domain, before mathematical logic and alongside algorithms and data structures.",
    ],
    objectivesAr: [
      "تمييز القضية (Proposition) من السؤال والأمر والجملة المفتوحة.",
      "استخدام النفي (Negation) والعطف (Conjunction) والفصل (Disjunction) بدقة.",
      "بناء جدول حقيقة (Truth Table) كامل لصيغة من قضيتين أو ثلاث.",
      "ترجمة شرط برمجي إلى صيغة منطقية وفحص حالاته الحدّية.",
      "اكتشاف التناقض (Contradiction) والتحصيل الحاصل (Tautology) من الجدول.",
    ],
    objectivesEn: [
      "Distinguish a proposition from a question, command, and open sentence.",
      "Use negation, conjunction, and disjunction precisely.",
      "Build a complete truth table for a formula with two or three propositions.",
      "Translate a program condition into a logical formula and check edge cases.",
      "Detect a contradiction and a tautology from the table.",
    ],
    explanationAr: [
      "القضية (Proposition) جملة خبرية لها قيمة حقيقة واحدة: صادقة (True) أو كاذبة (False)، مثل «العدد 7 أولي» و«الماء يغلي عند 50 درجة». أما «كم الساعة؟» فسؤال، و«أغلق الباب» أمر، و«العدد س زوجي» جملة مفتوحة (Open Sentence) لا تُحسم حتى نعرف س. هذا التمييز هو بداية التفكير الدقيق: قبل أن نبرهن أو نبرمج، نحدّد ما الذي يمكن أن يكون صادقًا أو كاذبًا أصلًا.",
      "الروابط المنطقية (Logical Connectives) تبني قضايا مركّبة (Compound Propositions) من قضايا بسيطة: النفي (Negation) ¬p يقلب القيمة، والعطف (Conjunction) p ∧ q لا يصدق إلا بصدق الطرفين، والفصل (Disjunction) p ∨ q يصدق بصدق طرف واحد على الأقل. في البرمجة تقابلها not وand وor، ولهذا فإن كل شرط if في برامجك قضية مركّبة تُقيَّم لحظة التشغيل.",
      "جدول الحقيقة (Truth Table) يسرد كل توليفات القيم الممكنة: قضيتان لهما 4 صفوف، وثلاث قضايا 8 صفوف، وعمومًا n قضية لها 2 أس n صفًا. قوته أنه فحص شامل لا يترك حالة؛ وضعفه أن الصفوف تتضاعف بسرعة، وهو درس مبكر في النمو الأسي (Exponential Growth) ستراه في الخوارزميات. الصيغة الصادقة في كل الصفوف تحصيل حاصل (Tautology)، والكاذبة في كلها تناقض (Contradiction)، وما عداهما ممكنة (Contingency).",
      "في العمل الحقيقي تظهر القضايا في قواعد القبول والصلاحيات والتحقق من المدخلات: «يقبل الطلب إذا كان الدفع ناجحًا والمخزون متاحًا». كتابة القاعدة صيغةً منطقية ثم فحص جدولها يكشف الحالات المنسية قبل أن تصل إلى المستخدم، تمامًا كما تكشف اختبارات الوحدة (Unit Tests) الحالات الحدّية. ابدأ دائمًا بتسمية القضايا البسيطة بحروف، ثم ركّب، ثم افحص.",
    ],
    explanationEn: [
      "A proposition is a declarative sentence with exactly one truth value, true or false, such as '7 is prime' or 'water boils at 50 degrees'. 'What time is it?' is a question, 'close the door' is a command, and 'x is even' is an open sentence that cannot be settled until x is known. This distinction starts precise thinking: before proving or programming, decide what can even be true or false.",
      "Logical connectives build compound propositions from simple ones: negation ¬p flips the value, conjunction p ∧ q is true only when both sides are true, and disjunction p ∨ q is true when at least one side is true. In programming these are not, and, and or, so every if condition in your programs is a compound proposition evaluated at run time.",
      "A truth table lists every combination of values: two propositions give 4 rows, three give 8, and n propositions give 2 to the power n rows. Its strength is exhaustive checking; its weakness is that rows double fast, an early lesson in exponential growth you will meet in algorithms. A formula true in every row is a tautology, false in every row a contradiction, and anything else a contingency.",
      "In real work propositions appear in acceptance rules, permissions, and input validation: 'accept the order if payment succeeded and stock is available'. Writing the rule as a formula and checking its table exposes forgotten cases before users meet them, just as unit tests expose edge cases. Always name the simple propositions first, then combine, then check.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: قضيتان عن طالب، ونفحص شرط قبول بسيط. غيّر قيمة واحدة بعد التشغيل ولاحظ النتيجة.",
            "(1) السطر الأول يعرّف p: «الطالب ناجح» وقيمتها True أي صادقة. (2) السطر الثاني يعرّف q: «الطالب دفع الرسوم» وقيمتها False أي كاذبة. (3) السطر الثالث يركّب الشرط p and q: العطف (Conjunction) يحتاج صدق الطرفين معًا، وبما أن q كاذبة فالنتيجة False. (4) السطر الرابع يطبع النتيجة. جرّب جعل q تساوي True وستصبح النتيجة True.",
          ],
          en: [
            "A small example that runs immediately: two propositions about a student and a simple acceptance rule. Change one value after running and watch the result.",
            "(1) Line one defines p: 'the student passed', value True. (2) Line two defines q: 'the student paid the fees', value False. (3) Line three combines p and q: conjunction needs both sides true, and since q is false the result is False. (4) Line four prints the result. Try setting q to True and the result becomes True.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "p = True   # الطالب ناجح\nq = False  # الطالب دفع الرسوم\naccepted = p and q\nprint(accepted)",
          explanation: {
            ar: "عطف قضيتين: لا قبول إلا بصدقهما معًا.",
            en: "Conjunction of two propositions: acceptance only when both are true.",
          },
          expectedOutput: "False",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ القضايا قبل تركيبها",
            en: "Tip: name propositions before combining",
          },
          body: {
            ar: "اكتب معنى كل حرف في تعليق قصير؛ نصف أخطاء المنطق تأتي من نسيان ما يمثّله الحرف.",
            en: "Write each letter's meaning in a short comment; half of logic errors come from forgetting what a letter stands for.",
          },
        },
      },
      {
        title: {
          ar: "جدول الحقيقة كاملًا: لا حالة تُنسى",
          en: "The complete truth table: no case forgotten",
        },
        paragraphs: {
          ar: [
            "لقضيتين أربع توليفات فقط، نسردها كلها بترتيب ثابت: صادق/صادق، صادق/كاذب، كاذب/صادق، كاذب/كاذب. الترتيب الثابت عادة مهنية تمنع تكرار صف أو إسقاطه، وهي نفس فكرة تعداد حالات الاختبار.",
            "نحسب كل رابط في عموده: النفي يقلب، والعطف يطلب الطرفين، والفصل يكتفي بواحد. لاحظ أن الفصل المنطقي (Disjunction) شامل (Inclusive): يصدق حتى لو صدق الطرفان معًا، بخلاف «أو» في كلامنا اليومي التي تعني غالبًا واحدًا فقط.",
          ],
          en: [
            "Two propositions have only four combinations, listed in a fixed order: true/true, true/false, false/true, false/false. A fixed order is a professional habit preventing duplicated or dropped rows, the same idea as enumerating test cases.",
            "Each connective gets its own column: negation flips, conjunction needs both, disjunction needs one. Note that logical disjunction is inclusive: it is true even when both sides are true, unlike everyday 'or' which often means exactly one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, not p, p and q, p or q)",
          explanation: {
            ar: "حلقتان تعدّان الصفوف الأربعة وتحسبان الروابط الثلاثة.",
            en: "Two loops enumerate the four rows and compute the three connectives.",
          },
          expectedOutput:
            "True True False True True\nTrue False False False True\nFalse True True False True\nFalse False True False False",
        },
        table: {
          title: {
            ar: "قرار: أي رابط لهذه القاعدة؟",
            en: "Decision: which connective for this rule?",
          },
          headers: {
            ar: ["القاعدة بالكلام", "الصيغة", "متى تصدق؟"],
            en: ["Rule in words", "Formula", "When is it true?"],
          },
          rows: [
            {
              cellsAr: ["ناجح ودافع معًا", "p ∧ q", "بصدق الطرفين"],
              cellsEn: ["Passed and paid", "p ∧ q", "Both true"],
            },
            {
              cellsAr: ["ناجح أو دافع", "p ∨ q", "بصدق واحد على الأقل"],
              cellsEn: ["Passed or paid", "p ∨ q", "At least one true"],
            },
            {
              cellsAr: ["غير ناجح", "¬p", "بكذب p"],
              cellsEn: ["Not passed", "¬p", "p is false"],
            },
            {
              cellsAr: ["ناجح لكن غير دافع", "p ∧ ¬q", "p صادقة وq كاذبة"],
              cellsEn: ["Passed but not paid", "p ∧ ¬q", "p true, q false"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: «أو» الشاملة والمقصورة",
            en: "Note: inclusive and exclusive or",
          },
          body: {
            ar: "الفصل الشامل p ∨ q يصدق بصدق الطرفين، أما الفصل المقصور (Exclusive Or) XOR فيصدق بصدق طرف واحد فقط، ويظهر في التشفير وجمع البتات.",
            en: "Inclusive disjunction p ∨ q is true when both hold; exclusive or (XOR) is true when exactly one holds, appearing in cryptography and bit addition.",
          },
        },
      },
      {
        title: {
          ar: "من الجدول إلى الحكم: تحصيل حاصل وتناقض",
          en: "From table to verdict: tautology and contradiction",
        },
        paragraphs: {
          ar: [
            "الصيغة p ∨ ¬p صادقة دائمًا: إما أن تصدق p أو يصدق نفيها، فهي تحصيل حاصل (Tautology). والصيغة p ∧ ¬p كاذبة دائمًا فهي تناقض (Contradiction). في البرامج، شرط دائم الصدق أو دائم الكذب علامة على خطأ منطقي يستحق المراجعة.",
            "عدد الصفوف 2 أس n يعني أن فحص 30 قضية بالجدول يحتاج أكثر من مليار صف؛ لذلك نحتاج لاحقًا قوانين تبسيط وبراهين بدل العدّ الشامل. الجدول أداة فهم وفحص للصيغ الصغيرة، لا حل لكل حجم.",
          ],
          en: [
            "The formula p ∨ ¬p is always true: either p holds or its negation does, so it is a tautology. The formula p ∧ ¬p is always false, a contradiction. In programs, an always-true or always-false condition signals a logic bug worth reviewing.",
            "Row count 2 to the power n means checking 30 propositions by table needs over a billion rows; later we need simplification laws and proofs instead of exhaustive counting. The table is a tool for small formulas, not a solution at every scale.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    print(p, p or not p, p and not p)",
          explanation: {
            ar: "عمود دائم الصدق وعمود دائم الكذب.",
            en: "One column always true, one always false.",
          },
          expectedOutput: "True True False\nFalse True False",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نمو الصفوف الأسي",
            en: "Warning: exponential row growth",
          },
          body: {
            ar: "كل قضية جديدة تضاعف الجدول؛ عند أكثر من خمس قضايا فكّر في التبسيط قبل العدّ.",
            en: "Each new proposition doubles the table; beyond five, think simplification before enumeration.",
          },
        },
      },
      {
        "title": {
          "ar": "المراجع وإصدار المنهج: أين ترجع كمهندس محترف",
          "en": "References and curriculum version: where to look things up like a professional"
        },
        "paragraphs": {
          "ar": [
            "لكل درس في هذا الكورس مرجع أساسي رسمي مرتبط بموضوعه مباشرة، تجده في رابط «المصدر الرسمي» أسفل الدرس. تعلّم الرجوع إليه عادة مهنية: حين يختلف سلوك أداة عما تتوقع، فالتوثيق الرسمي هو الحكم الأول قبل أي منتدى. والجدول التالي يجمع مرجع الكورس الأساسي وقراءة إضافية للمتقدمين والإصدار الذي يستهدفه المنهج، حتى تعرف حدود ما تتعلمه ومتى تحتاج تحديثًا.",
            "الرياضيات لا تتقادم كالأدوات، لكن طرق العرض تتحسن؛ ارجع للكتاب عند أي برهان يبدو ناقصًا في الدرس."
          ],
          "en": [
            "Every lesson in this course has a primary official reference tied directly to its topic, in the 'official source' link at the lesson's end. Learning to consult it is a professional habit: when a tool behaves unexpectedly, official documentation is the first judge before any forum. The table below gathers the course's primary reference, further reading for advanced learners, and the version this curriculum targets, so you know the boundaries of what you are learning and when you need an update.",
            "Mathematics does not age like tools, but presentations improve; return to the book for any proof that seems incomplete in a lesson."
          ]
        },
        "table": {
          "title": {
            "ar": "مراجع الكورس وإصداره المستهدف",
            "en": "Course references and target version"
          },
          "headers": {
            "ar": [
              "البند",
              "التفاصيل"
            ],
            "en": [
              "Item",
              "Details"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "المرجع الأساسي الرسمي",
                "كتاب Discrete Mathematics: An Open Introduction وكورس MIT 6.042J"
              ],
              "cellsEn": [
                "Primary official reference",
                "Discrete Mathematics: An Open Introduction and MIT's 6.042J course"
              ]
            },
            {
              "cellsAr": [
                "قراءة إضافية للمتقدمين",
                "كورس MIT 6.006 للخوارزميات حيث تلتقي الرياضيات المنفصلة بالبرمجة"
              ],
              "cellsEn": [
                "Further reading",
                "MIT 6.006 Algorithms, where discrete mathematics meets programming"
              ]
            },
            {
              "cellsAr": [
                "الإصدار المستهدف",
                "لا إصدار برمجيًا هنا؛ المنهج يتبع ترتيب الكتاب المفتوح ومحاضرات MIT المذكورة"
              ],
              "cellsEn": [
                "Target version",
                "No software version here; the curriculum follows the open book's order and the cited MIT lectures"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ الجملة المفتوحة قضية",
          en: "Mistake: treating an open sentence as a proposition",
        },
        body: {
          ar: "«س أكبر من 5» لا قيمة لها حتى تُعطى س؛ حدّد المتغير أو كمّمه كما في درس المكمّمات.",
          en: "'x is greater than 5' has no value until x is given; fix the variable or quantify it as in the quantifiers lesson.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: «أو» بمعنى واحد فقط دائمًا",
          en: "Mistake: reading 'or' as exactly one",
        },
        body: {
          ar: "في المنطق والبرمجة or شاملة؛ إن أردت واحدًا فقط فاكتب XOR صراحة.",
          en: "In logic and programming or is inclusive; if you mean exactly one, write XOR explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إسقاط صف من الجدول",
          en: "Mistake: dropping a table row",
        },
        body: {
          ar: "صف منسي يعني حالة غير مفحوصة؛ رتّب الصفوف بعدّ ثنائي ثابت.",
          en: "A forgotten row is an unchecked case; order rows by fixed binary counting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدول من ثلاث قضايا",
          en: "Exercise: a three-proposition table",
        },
        prompt: {
          ar: "ابنِ جدول حقيقة للصيغة (p ∧ q) ∨ ¬r بثمانية صفوف، وحدّد الصفوف الصادقة.",
          en: "Build the truth table of (p ∧ q) ∨ ¬r with eight rows and mark the true rows.",
        },
        requirements: {
          ar: ["ترتيب ثابت للصفوف الثمانية.", "عمود وسيط لـp ∧ q قبل النتيجة."],
          en: [
            "Fixed order for the eight rows.",
            "An intermediate column for p ∧ q before the result.",
          ],
        },
        hint: {
          ar: "ثلاث حلقات متداخلة أو عدّ من 0 إلى 7 بالثنائي.",
          en: "Three nested loops, or count 0 to 7 in binary.",
        },
        solution: {
          language: "python",
          code: "for p in [True, False]:\n    for q in [True, False]:\n        for r in [True, False]:\n            print(p, q, r, (p and q) or not r)",
          explanation: {
            ar: "ثمانية صفوف، والنتيجة في العمود الأخير.",
            en: "Eight rows, result in the last column.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترجمة قاعدة قبول",
          en: "Exercise: translating an acceptance rule",
        },
        prompt: {
          ar: "قاعدة: «يُقبل المتقدم إذا كان معدّله مرتفعًا ولديه خبرة، أو لديه شهادة مهنية». سمِّ القضايا واكتب الصيغة وافحصها بجدول.",
          en: "Rule: 'an applicant is accepted if the GPA is high and there is experience, or there is a professional certificate'. Name propositions, write the formula, check by table.",
        },
        requirements: {
          ar: ["ثلاث قضايا مسمّاة بوضوح.", "أقواس توضح أولوية العطف على الفصل."],
          en: [
            "Three clearly named propositions.",
            "Parentheses showing conjunction binds before disjunction.",
          ],
        },
        hint: {
          ar: "g للمعدل، e للخبرة، c للشهادة: (g ∧ e) ∨ c.",
          en: "g for GPA, e for experience, c for certificate: (g ∧ e) ∨ c.",
        },
        solution: {
          language: "python",
          code: "for g in [True, False]:\n    for e in [True, False]:\n        for c in [True, False]:\n            print(g, e, c, (g and e) or c)",
          explanation: {
            ar: "الصيغة (g ∧ e) ∨ c مفحوصة في كل الحالات.",
            en: "The formula (g ∧ e) ∨ c checked in every case.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القضية (Proposition) جملة خبرية صادقة أو كاذبة فقط.",
      "النفي يقلب، والعطف يطلب الطرفين، والفصل يكتفي بواحد على الأقل.",
      "جدول الحقيقة لقضايا n له 2 أس n صفًا ويفحص كل الحالات.",
      "التحصيل الحاصل صادق دائمًا والتناقض كاذب دائمًا.",
      "كل شرط برمجي قضية مركّبة تستحق الفحص الحالاتي.",
    ],
    takeawaysEn: [
      "A proposition is a declarative sentence, true or false only.",
      "Negation flips, conjunction needs both, disjunction needs at least one.",
      "A truth table for n propositions has 2^n rows and checks every case.",
      "A tautology is always true and a contradiction always false.",
      "Every program condition is a compound proposition deserving case checking.",
    ],
    glossary: [
      {
        term: "Proposition",
        termAr: "قضية",
        definition: {
          ar: "جملة خبرية لها قيمة حقيقة واحدة.",
          en: "A declarative sentence with one truth value.",
        },
      },
      {
        term: "Truth table",
        termAr: "جدول الحقيقة",
        definition: {
          ar: "سرد كل توليفات القيم ونتائج الصيغة.",
          en: "Listing of all value combinations and formula results.",
        },
      },
      {
        term: "Negation",
        termAr: "النفي",
        definition: {
          ar: "قلب قيمة القضية ¬p.",
          en: "Flipping a proposition's value, ¬p.",
        },
      },
      {
        term: "Conjunction",
        termAr: "العطف",
        definition: {
          ar: "p ∧ q ولا يصدق إلا بصدق الطرفين.",
          en: "p ∧ q, true only when both sides are true.",
        },
      },
      {
        term: "Tautology",
        termAr: "تحصيل حاصل",
        definition: {
          ar: "صيغة صادقة في كل الصفوف.",
          en: "A formula true in every row.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "p = True\nq = False\nprint('p and q =', p and q)\nprint('p or q =', p or q)\nprint('not p =', not p)",
    quiz: [
      {
        questionAr: "أي جملة قضية (Proposition)؟",
        questionEn: "Which sentence is a proposition?",
        optionsAr: [
          "العدد 9 عدد أولي",
          "هل العدد 9 أولي؟",
          "احسب 9 زائد 1",
          "العدد س أولي",
        ],
        optionsEn: [
          "9 is a prime number",
          "Is 9 prime?",
          "Compute 9 plus 1",
          "x is prime",
        ],
        answer: 0,
        explanationAr:
          "جملة خبرية كاذبة، والكذب قيمة حقيقة مشروعة؛ الباقي سؤال وأمر وجملة مفتوحة.",
        explanationEn:
          "A false declarative sentence; falsity is a legitimate truth value. The rest are a question, a command, and an open sentence.",
      },
      {
        questionAr: "شرط دخول: «عضو وبالغ». عضو غير بالغ حاول الدخول. النتيجة؟",
        questionEn:
          "Entry rule: 'member and adult'. A non-adult member tries to enter. Result?",
        optionsAr: [
          "يُقبل لأن العضوية تكفي",
          "يُرفض لأن العطف يطلب الطرفين",
          "يُقبل لأن «و» تعني أو",
          "لا يمكن الحسم",
        ],
        optionsEn: [
          "Accepted, membership suffices",
          "Rejected, because conjunction needs both",
          "Accepted, 'and' means or",
          "Cannot be decided",
        ],
        answer: 1,
        explanationAr: "p صادقة وq كاذبة فالعطف كاذب.",
        explanationEn: "p true and q false makes the conjunction false.",
      },
      {
        questionAr: "كم صفًا في جدول حقيقة لخمس قضايا؟",
        questionEn: "How many rows in a truth table for five propositions?",
        optionsAr: ["10 صفوف", "25 صفًا", "32 صفًا", "5 صفوف"],
        optionsEn: ["10 rows", "25 rows", "32 rows", "5 rows"],
        answer: 2,
        explanationAr: "2 أس 5 يساوي 32.",
        explanationEn: "2 to the power 5 equals 32.",
      },
      {
        questionAr: "صيغة صادقة في كل صفوف جدولها تُسمى؟",
        questionEn: "A formula true in every row of its table is called?",
        optionsAr: [
          "تناقض (Contradiction)",
          "جملة مفتوحة",
          "قضية بسيطة",
          "تحصيل حاصل (Tautology)",
        ],
        optionsEn: [
          "A contradiction",
          "An open sentence",
          "A simple proposition",
          "A tautology",
        ],
        answer: 3,
        explanationAr: "الصدق الدائم تعريف التحصيل الحاصل.",
        explanationEn: "Always true is the definition of a tautology.",
      },
    ],
  },
  {
    slug: "implication-logical-equivalence",
    titleAr:
      "الاستلزام (Implication) والتكافؤ المنطقي (Logical Equivalence): «إذا… فإن…» بلا التباس",
    titleEn:
      "Implication and logical equivalence: 'if... then...' without ambiguity",
    summaryAr:
      "الاستلزام (Implication) p → q قلب البراهين والشروط البرمجية، وعكس القضية (Converse) ونقيضها (Contrapositive) مصدر أشهر الأخطاء. تتعلّم قوانين التكافؤ (Equivalence Laws) مثل دي مورغان (De Morgan) لتبسيط الشروط المعقدة بأمان.",
    summaryEn:
      "Implication p → q is the heart of proofs and program conditions, and the converse and contrapositive cause the most famous errors. You learn equivalence laws such as De Morgan's to simplify complex conditions safely.",
    duration: "75 دقيقة",
    source: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدرس السابق: القضايا وجداول الحقيقة.",
      "قراءة شرط if في أي لغة برمجة.",
    ],
    prerequisitesEn: [
      "Previous lesson: propositions and truth tables.",
      "Reading an if condition in any programming language.",
    ],
    objectivesAr: [
      "فهم متى يكذب الاستلزام (Implication) p → q تحديدًا.",
      "التمييز بين العكس (Converse) والمعكوس (Inverse) والنقيض (Contrapositive).",
      "إثبات تكافؤ صيغتين بجدول الحقيقة.",
      "تطبيق قانوني دي مورغان (De Morgan) على الشروط المنفية.",
      "تبسيط شرط برمجي معقد دون تغيير معناه.",
    ],
    objectivesEn: [
      "Understand exactly when implication p → q is false.",
      "Distinguish converse, inverse, and contrapositive.",
      "Prove two formulas equivalent by truth table.",
      "Apply De Morgan's laws to negated conditions.",
      "Simplify a complex program condition without changing meaning.",
    ],
    explanationAr: [
      "الاستلزام (Implication) p → q يعني «إذا صدقت p وجب أن تصدق q»، وهو كاذب في حالة واحدة فقط: p صادقة وq كاذبة، أي وعدٌ خُلف. إذا كذبت p فالاستلزام صادق مهما كانت q، لأن الوعد لم يُختبر؛ هذا «الصدق الخالي» (Vacuous Truth) يربك المبتدئين لكنه يجعل قواعد مثل «كل طالب ناجح يُكرَّم» صادقة في فصل لا ناجح فيه.",
      "من p → q نشتق ثلاث صيغ: العكس (Converse) q → p، والمعكوس (Inverse) ¬p → ¬q، والنقيض (Contrapositive) ¬q → ¬p. النقيض وحده يكافئ الأصل دائمًا، أما العكس والمعكوس فيكافئ أحدهما الآخر لا الأصل. الخلط بين الأصل وعكسه هو مغالطة تأكيد التالي (Affirming the Consequent): «إذا أمطرت ابتلّت الأرض، والأرض مبتلة، إذن أمطرت» خطأ فقد يكون رشًّا.",
      "التكافؤ المنطقي (Logical Equivalence) p ≡ q يعني تطابق عمودي الحقيقة في كل الصفوف، فيمكن استبدال إحداهما بالأخرى في أي سياق. قوانين دي مورغان (De Morgan's Laws) أهمها عمليًا: نفي العطف فصلُ النفيين ¬(p ∧ q) ≡ ¬p ∨ ¬q، ونفي الفصل عطفُ النفيين ¬(p ∨ q) ≡ ¬p ∧ ¬q. بها يتحول شرط رفض معقد إلى شرط قبول واضح.",
      "الاستلزام المزدوج (Biconditional) p ↔ q يعني «إذا وفقط إذا» (If and Only If) ويصدق بتساوي القيمتين، وهو لغة التعريفات الرياضية: «العدد زوجي إذا وفقط إذا قبل القسمة على 2». في الكود، تبسيط الشروط بالقوانين يقلل الأخطاء، لكن كل تبسيط يجب أن يكون تكافؤًا مثبتًا لا حدسًا.",
    ],
    explanationEn: [
      "Implication p → q means 'if p holds then q must hold', and it is false in exactly one case: p true and q false, a broken promise. If p is false the implication is true whatever q is, because the promise was never tested; this vacuous truth confuses beginners but makes 'every passing student is honored' true in a class with no passing student.",
      "From p → q we derive three forms: the converse q → p, the inverse ¬p → ¬q, and the contrapositive ¬q → ¬p. Only the contrapositive always matches the original; converse and inverse match each other, not the original. Confusing original with converse is affirming the consequent: 'if it rains the ground is wet; the ground is wet; so it rained' is wrong, it may be sprinklers.",
      "Logical equivalence p ≡ q means identical truth columns in every row, so either may replace the other anywhere. De Morgan's laws matter most in practice: negating a conjunction gives a disjunction of negations ¬(p ∧ q) ≡ ¬p ∨ ¬q, and negating a disjunction gives a conjunction of negations ¬(p ∨ q) ≡ ¬p ∧ ¬q. They turn a complex rejection condition into a clear acceptance one.",
      "The biconditional p ↔ q means 'if and only if' and is true when values match; it is the language of mathematical definitions: 'a number is even iff divisible by 2'. In code, simplifying conditions by these laws reduces bugs, but every simplification must be a proved equivalence, not a hunch.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "وعد بسيط: «إذا ذاكرتَ نجحتَ». نفحص الحالة الوحيدة التي يُخلف فيها الوعد.",
            "(1) p تعني «ذاكرت» وقيمتها True. (2) q تعني «نجحت» وقيمتها False. (3) الاستلزام في بايثون يُكتب (not p) or q لأن p → q يكافئ ¬p ∨ q. (4) النتيجة False لأن الوعد خُلف: ذاكرت ولم تنجح. غيّر p إلى False وستصبح النتيجة True لأن الوعد لم يُختبر.",
          ],
          en: [
            "A simple promise: 'if you study, you pass'. We check the one case where the promise is broken.",
            "(1) p means 'you studied', value True. (2) q means 'you passed', value False. (3) Implication in Python is (not p) or q because p → q equals ¬p ∨ q. (4) The result is False because the promise broke: you studied and did not pass. Set p to False and it becomes True, the promise untested.",
          ],
        },
        code: {
          language: "python",
          snippet: "p = True   # ذاكرت\nq = False  # نجحت\nprint((not p) or q)",
          explanation: {
            ar: "الاستلزام مكتوبًا بالنفي والفصل.",
            en: "Implication written with negation and disjunction.",
          },
          expectedOutput: "False",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابحث عن كسر الوعد",
            en: "Tip: hunt the broken promise",
          },
          body: {
            ar: "لتقييم p → q اسأل فقط: هل p صادقة وq كاذبة؟ إن لا، فالاستلزام صادق.",
            en: "To evaluate p → q ask only: is p true and q false? If not, the implication is true.",
          },
        },
      },
      {
        title: {
          ar: "الأصل وعكسه ونقيضه في جدول واحد",
          en: "Original, converse, and contrapositive in one table",
        },
        paragraphs: {
          ar: [
            "نحسب الأعمدة الثلاثة لكل الصفوف: عمود النقيض يطابق عمود الأصل تمامًا، وعمود العكس يختلف في صفين. التطابق الكامل هو معنى التكافؤ (Equivalence).",
            "لذلك برهان النقيض مشروع دائمًا: لإثبات p → q يكفي إثبات ¬q → ¬p، وهو أسهل أحيانًا. أما إثبات العكس فلا يثبت شيئًا عن الأصل.",
          ],
          en: [
            "Compute the three columns for all rows: the contrapositive column matches the original exactly, while the converse differs in two rows. Complete matching is what equivalence means.",
            "So proof by contrapositive is always valid: to prove p → q it suffices to prove ¬q → ¬p, sometimes easier. Proving the converse proves nothing about the original.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        orig = (not p) or q\n        contra = q or (not p)\n        converse = (not q) or p\n        print(p, q, orig, contra, converse)",
          explanation: {
            ar: "الأصل والنقيض متطابقان، والعكس مختلف.",
            en: "Original and contrapositive match; converse differs.",
          },
          expectedOutput:
            "True True True True True\nTrue False False False True\nFalse True True True False\nFalse False True True True",
        },
        table: {
          title: {
            ar: "قرار: أي صيغة مشتقة تستخدم؟",
            en: "Decision: which derived form to use?",
          },
          headers: {
            ar: ["الصيغة", "الشكل", "علاقتها بالأصل"],
            en: ["Form", "Shape", "Relation to original"],
          },
          rows: [
            {
              cellsAr: ["الأصل (Original)", "p → q", "—"],
              cellsEn: ["Original", "p → q", "—"],
            },
            {
              cellsAr: [
                "النقيض (Contrapositive)",
                "¬q → ¬p",
                "يكافئ الأصل دائمًا",
              ],
              cellsEn: ["Contrapositive", "¬q → ¬p", "Always equivalent"],
            },
            {
              cellsAr: ["العكس (Converse)", "q → p", "لا يكافئ الأصل عمومًا"],
              cellsEn: ["Converse", "q → p", "Not equivalent in general"],
            },
            {
              cellsAr: ["المعكوس (Inverse)", "¬p → ¬q", "يكافئ العكس لا الأصل"],
              cellsEn: ["Inverse", "¬p → ¬q", "Matches converse, not original"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النقيض ليس العكس",
            en: "Note: contrapositive is not converse",
          },
          body: {
            ar: "النقيض يعكس الترتيب وينفي الطرفين معًا؛ نسيان أحد الفعلين يغيّر المعنى.",
            en: "The contrapositive swaps order and negates both sides; forgetting either move changes meaning.",
          },
        },
      },
      {
        title: {
          ar: "دي مورغان: نفي الشروط المركبة بأمان",
          en: "De Morgan: negating compound conditions safely",
        },
        paragraphs: {
          ar: [
            "شرط الرفض «ليس (ناجحًا ودافعًا)» يكافئ «غير ناجح أو غير دافع». الخطأ الشائع كتابة «غير ناجح وغير دافع» فيُقبل من نقصه شرط واحد خطأً.",
            "القاعدة العملية: عند توزيع النفي على قوس، اقلب الرابط: العطف يصير فصلًا والفصل عطفًا. تحقق دائمًا بصف واحد على الأقل من الجدول قبل اعتماد التبسيط في كود حقيقي.",
          ],
          en: [
            "The rejection 'not (passed and paid)' equals 'not passed or not paid'. The common bug writes 'not passed and not paid', wrongly accepting someone missing one requirement.",
            "Practical rule: pushing negation through parentheses flips the connective: conjunction becomes disjunction and vice versa. Always verify with at least one table row before trusting a simplification in real code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, not (p and q), (not p) or (not q))",
          explanation: {
            ar: "عمودا دي مورغان متطابقان في كل صف.",
            en: "De Morgan's two columns match in every row.",
          },
          expectedOutput:
            "True True False False\nTrue False True True\nFalse True True True\nFalse False True True",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نفي «الكل» و«البعض»",
            en: "Warning: negating 'all' and 'some'",
          },
          body: {
            ar: "نفي «الكل ناجح» هو «يوجد غير ناجح» لا «الكل غير ناجح»؛ تفصيله في درس المكمّمات.",
            en: "Negating 'all passed' gives 'someone did not pass', not 'all failed'; details in the quantifiers lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تأكيد التالي",
          en: "Mistake: affirming the consequent",
        },
        body: {
          ar: "من p → q وصدق q لا يلزم صدق p؛ أسباب أخرى قد تنتج q.",
          en: "From p → q and q true, p need not hold; other causes may produce q.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نفي العطف بعطف",
          en: "Mistake: negating conjunction with conjunction",
        },
        body: {
          ar: "¬(p ∧ q) فصلُ نفيين لا عطفهما، بقانون دي مورغان.",
          en: "¬(p ∧ q) is a disjunction of negations, by De Morgan.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رفض الصدق الخالي",
          en: "Mistake: rejecting vacuous truth",
        },
        body: {
          ar: "إذا كذبت p فالاستلزام صادق؛ الوعد غير المختبر لم يُخلف.",
          en: "If p is false the implication is true; an untested promise is not broken.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب النقيض والعكس",
          en: "Exercise: write contrapositive and converse",
        },
        prompt: {
          ar: "للقضية «إذا كان العدد يقبل القسمة على 4 فهو زوجي» اكتب النقيض والعكس والمعكوس وحدّد الصادق منها دائمًا.",
          en: "For 'if a number is divisible by 4 then it is even', write contrapositive, converse, and inverse, and say which are always true.",
        },
        requirements: {
          ar: ["تعريف p وq أولًا.", "حكم على كل صيغة بمثال أو تعليل."],
          en: [
            "Define p and q first.",
            "Judge each form with an example or reasoning.",
          ],
        },
        hint: {
          ar: "النقيض: إذا لم يكن زوجيًا لم يقبل القسمة على 4.",
          en: "Contrapositive: if not even, then not divisible by 4.",
        },
        solution: {
          language: "python",
          code: "def imp(p, q):\n    return (not p) or q\nfor n in range(1, 21):\n    p, q = n % 4 == 0, n % 2 == 0\n    assert imp(p, q) == imp(not q, not p)\nprint('original = contrapositive for 1..20')",
          explanation: {
            ar: "فحص عددي يؤكد تطابق الأصل والنقيض.",
            en: "Numeric check confirming original equals contrapositive.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بسّط شرط رفض",
          en: "Exercise: simplify a rejection condition",
        },
        prompt: {
          ar: "بسّط not (age >= 18 or has_guardian) إلى شرط قبول موجب بقانون دي مورغان وافحصه.",
          en: "Simplify not (age >= 18 or has_guardian) into a positive acceptance condition with De Morgan and verify it.",
        },
        requirements: {
          ar: ["قلب الرابط عند توزيع النفي.", "فحص بأربع توليفات."],
          en: [
            "Flip the connective when distributing negation.",
            "Check all four combinations.",
          ],
        },
        hint: {
          ar: "نفي الفصل عطفُ النفيين.",
          en: "Negating a disjunction gives a conjunction of negations.",
        },
        solution: {
          language: "python",
          code: "for adult in [True, False]:\n    for guardian in [True, False]:\n        print(adult, guardian, not (adult or guardian), (not adult) and (not guardian))",
          explanation: {
            ar: "العمودان متطابقان: القبول لمن ليس بالغًا ولا وليّ له يُرفض.",
            en: "Columns match: rejection exactly when neither adult nor guardian.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستلزام يكذب فقط عند صدق المقدمة وكذب التالية.",
      "النقيض (Contrapositive) وحده يكافئ الأصل دائمًا.",
      "العكس والمعكوس لا يثبتان الأصل.",
      "دي مورغان: توزيع النفي يقلب الرابط.",
      "التكافؤ تطابق كامل في جدول الحقيقة.",
    ],
    takeawaysEn: [
      "Implication is false only with true premise and false conclusion.",
      "Only the contrapositive always matches the original.",
      "Converse and inverse do not prove the original.",
      "De Morgan: distributing negation flips the connective.",
      "Equivalence is complete truth-table matching.",
    ],
    glossary: [
      {
        term: "Implication",
        termAr: "الاستلزام",
        definition: {
          ar: "p → q ويكذب فقط عند صدق p وكذب q.",
          en: "p → q, false only when p true and q false.",
        },
      },
      {
        term: "Contrapositive",
        termAr: "النقيض",
        definition: {
          ar: "¬q → ¬p ويكافئ الأصل.",
          en: "¬q → ¬p, equivalent to the original.",
        },
      },
      {
        term: "Converse",
        termAr: "العكس",
        definition: {
          ar: "q → p ولا يكافئ الأصل عمومًا.",
          en: "q → p, not equivalent in general.",
        },
      },
      {
        term: "Logical equivalence",
        termAr: "التكافؤ المنطقي",
        definition: {
          ar: "تطابق قيم الحقيقة في كل الحالات.",
          en: "Identical truth values in all cases.",
        },
      },
      {
        term: "Biconditional",
        termAr: "الاستلزام المزدوج",
        definition: {
          ar: "p ↔ q أي إذا وفقط إذا.",
          en: "p ↔ q, that is, if and only if.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def imp(p, q):\n    return (not p) or q\nprint(imp(True, False))\nprint(imp(False, False))",
    quiz: [
      {
        questionAr:
          "قاعدة: «إذا نجحتَ حصلتَ على شهادة». لم تنجح وحصلت على شهادة تقدير أخرى. هل كُذبت القاعدة؟",
        questionEn:
          "Rule: 'if you pass, you get a certificate'. You did not pass but got another appreciation certificate. Is the rule false?",
        optionsAr: [
          "نعم، لأنك حصلت على شهادة دون نجاح",
          "لا، الاستلزام صادق لأن المقدمة كاذبة",
          "نعم، لأن العكس كاذب",
          "لا يمكن الحسم",
        ],
        optionsEn: [
          "Yes, you got a certificate without passing",
          "No, implication is true since premise is false",
          "Yes, because the converse is false",
          "Cannot decide",
        ],
        answer: 1,
        explanationAr: "يكذب الاستلزام فقط بصدق المقدمة وكذب التالية.",
        explanationEn:
          "Implication fails only with true premise and false conclusion.",
      },
      {
        questionAr: "نقيض «إذا أمطرت ابتلّت الأرض» هو؟",
        questionEn:
          "The contrapositive of 'if it rains, the ground is wet' is?",
        optionsAr: [
          "إذا ابتلّت الأرض أمطرت",
          "إذا لم تمطر لم تبتلّ الأرض",
          "إذا لم تبتلّ الأرض لم تمطر",
          "إذا أمطرت لم تبتلّ الأرض",
        ],
        optionsEn: [
          "If the ground is wet, it rained",
          "If it did not rain, the ground is not wet",
          "If the ground is not wet, it did not rain",
          "If it rains, the ground is not wet",
        ],
        answer: 2,
        explanationAr: "عكس الترتيب ونفي الطرفين معًا.",
        explanationEn: "Swap the order and negate both sides.",
      },
      {
        questionAr: "تبسيط not (p or q) الصحيح؟",
        questionEn: "Correct simplification of not (p or q)?",
        optionsAr: [
          "(not p) or (not q)",
          "p and q",
          "not p or q",
          "(not p) and (not q)",
        ],
        optionsEn: [
          "(not p) or (not q)",
          "p and q",
          "not p or q",
          "(not p) and (not q)",
        ],
        answer: 3,
        explanationAr: "دي مورغان: نفي الفصل عطف النفيين.",
        explanationEn:
          "De Morgan: negating disjunction gives conjunction of negations.",
      },
      {
        questionAr: "من «كل مربع مستطيل» و«هذا الشكل مستطيل» نستنتج؟",
        questionEn:
          "From 'every square is a rectangle' and 'this shape is a rectangle' we conclude?",
        optionsAr: [
          "لا شيء مؤكدًا عن كونه مربعًا",
          "إنه مربع حتمًا",
          "إنه ليس مربعًا",
          "إنه مثلث",
        ],
        optionsEn: [
          "Nothing certain about it being a square",
          "It is certainly a square",
          "It is not a square",
          "It is a triangle",
        ],
        answer: 0,
        explanationAr: "تأكيد التالي مغالطة؛ مستطيلات كثيرة ليست مربعات.",
        explanationEn:
          "Affirming the consequent is a fallacy; many rectangles are not squares.",
      },
    ],
  },
  {
    slug: "predicates-quantifiers",
    titleAr:
      "المسندات (Predicates) والمكمّمات (Quantifiers): «لكل» و«يوجد» بدقة رياضية",
    titleEn:
      "Predicates and quantifiers: 'for all' and 'there exists' with mathematical precision",
    summaryAr:
      "المسند (Predicate) جملة مفتوحة تصبح قضية عند تعيين المتغير، والمكمّم الكلي (Universal Quantifier) ∀ والمكمّم الوجودي (Existential Quantifier) ∃ يعبّران عن «الكل» و«البعض». أساس مواصفات البرامج والاستعلامات والبراهين.",
    summaryEn:
      "A predicate is an open sentence becoming a proposition when the variable is fixed, and the universal quantifier ∀ and existential quantifier ∃ express 'all' and 'some'. The basis of program specifications, queries, and proofs.",
    duration: "75 دقيقة",
    source: "https://discrete.openmathbooks.org/dmoi3.html",
    prerequisitesAr: [
      "الدرس السابق: الاستلزام والتكافؤ المنطقي.",
      "فكرة المجموعة والعنصر بصورة أولية.",
    ],
    prerequisitesEn: [
      "Previous lesson: implication and logical equivalence.",
      "A first idea of sets and elements.",
    ],
    objectivesAr: [
      "تحويل جملة مفتوحة إلى مسند (Predicate) بمجال (Domain) محدد.",
      "قراءة وكتابة عبارات ∀ و∃ وترجمتها من العربية وإليها.",
      "نفي العبارات المكمّمة بقوانين دي مورغان المعممة.",
      "التمييز بين ترتيب المكمّمات المتداخلة ومعناه.",
      "إثبات عبارة كلية أو دحضها بمثال مضاد (Counterexample).",
    ],
    objectivesEn: [
      "Turn an open sentence into a predicate with a stated domain.",
      "Read and write ∀ and ∃ statements and translate them.",
      "Negate quantified statements with generalized De Morgan laws.",
      "Distinguish nested quantifier order and its meaning.",
      "Prove a universal statement or refute it with a counterexample.",
    ],
    explanationAr: [
      "المسند (Predicate) دالة من عنصر إلى قيمة حقيقة: P(x) تعني «x عدد أولي»، فإذا عوّضنا x=7 حصلنا قضية صادقة، وx=8 قضية كاذبة. لا معنى للمسند دون مجال (Domain) أو كون خطاب (Universe of Discourse): «كل عدد زوجي» كاذبة في الأعداد الطبيعية وصادقة في مجموعة الأعداد الزوجية. تحديد المجال نصف الدقة.",
      "المكمّم الكلي (Universal Quantifier) ∀x P(x) يعني صدق P لكل عنصر في المجال، ويكفي مثال مضاد (Counterexample) واحد لدحضه. والمكمّم الوجودي (Existential Quantifier) ∃x P(x) يعني وجود عنصر واحد على الأقل، ويكفي شاهد (Witness) واحد لإثباته. في البرمجة تقابلهما all وany في بايثون، وفي قواعد البيانات EXISTS وفحوص «لكل صف».",
      "نفي المكمّمات يقلب نوعها: ¬∀x P(x) ≡ ∃x ¬P(x)، أي «ليس الكل» تعني «يوجد من لا»، و¬∃x P(x) ≡ ∀x ¬P(x)، أي «لا يوجد» تعني «الكل لا». هذا تعميم دي مورغان على مجال كامل، وأشهر خطأ نفي «الكل ناجح» بـ«الكل راسب».",
      "ترتيب المكمّمات المتداخلة يغيّر المعنى جذريًا: ∀x ∃y (y > x) تعني لكل عدد عددٌ أكبر منه، صادقة في الطبيعية؛ أما ∃y ∀x (y > x) فتعني وجود عدد واحد أكبر من كل الأعداد، كاذبة. اقرأ من اليسار إلى اليمين: من يختار أولًا، وهل يجوز أن يعتمد الثاني على الأول؟",
    ],
    explanationEn: [
      "A predicate is a function from an element to a truth value: P(x) means 'x is prime'; substituting x=7 gives a true proposition, x=8 a false one. A predicate is meaningless without a domain or universe of discourse: 'every number is even' is false over naturals, true over even numbers. Stating the domain is half of precision.",
      "The universal quantifier ∀x P(x) means P holds for every element of the domain, and one counterexample refutes it. The existential quantifier ∃x P(x) means at least one element works, and one witness proves it. In programming these are all and any in Python; in databases, EXISTS and 'for every row' checks.",
      "Negating quantifiers flips their type: ¬∀x P(x) ≡ ∃x ¬P(x), 'not all' means 'someone does not', and ¬∃x P(x) ≡ ∀x ¬P(x), 'none exists' means 'all do not'. This generalizes De Morgan over a whole domain; the famous error negates 'all passed' as 'all failed'.",
      "Nested quantifier order changes meaning radically: ∀x ∃y (y > x) says every number has a larger one, true over naturals; ∃y ∀x (y > x) says one number exceeds all numbers, false. Read left to right: who chooses first, and may the second depend on the first?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قائمة درجات صغيرة، ونسأل سؤالين: هل الكل ناجح؟ وهل يوجد متفوق؟",
            "(1) السطر الأول قائمة الدرجات. (2) all(...) تتحقق أن كل درجة 50 فأكثر، أي ∀. (3) any(...) تتحقق وجود درجة 90 فأكثر، أي ∃. (4) الطباعة تعرض النتيجتين: الكل ناجح True، ويوجد متفوق True لوجود 92. غيّر 45 مكان 55 ولاحظ انقلاب الأولى.",
          ],
          en: [
            "A small list of grades, and two questions: did everyone pass? Is there an excellent student?",
            "(1) Line one is the grade list. (2) all(...) checks every grade is at least 50, that is ∀. (3) any(...) checks some grade is at least 90, that is ∃. (4) Printing shows both: all passed True, and an excellent student exists True because of 92. Replace 55 with 45 and watch the first flip.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "grades = [70, 92, 55, 81]\nprint(all(g >= 50 for g in grades))\nprint(any(g >= 90 for g in grades))",
          explanation: {
            ar: "all تقابل ∀ وany تقابل ∃.",
            en: "all matches ∀ and any matches ∃.",
          },
          expectedOutput: "True\nTrue",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدّد المجال دائمًا",
            en: "Tip: always state the domain",
          },
          body: {
            ar: "اكتب «لكل طالب في الفصل» لا «لكل» وحدها؛ المجال جزء من المعنى.",
            en: "Write 'for every student in the class', not bare 'for all'; the domain is part of the meaning.",
          },
        },
      },
      {
        title: {
          ar: "النفي والمثال المضاد والشاهد",
          en: "Negation, counterexample, and witness",
        },
        paragraphs: {
          ar: [
            "لدحض «كل الأعداد الأولية فردية» يكفي مثال مضاد واحد: 2 أولي وزوجي. ولإثبات «يوجد عدد أولي زوجي» يكفي الشاهد نفسه 2. عبارة كلية واحدة قد تحتاج برهانًا عامًا، لكن دحضها رخيص بشاهد.",
            "نفي «كل الطلاب ناجحون» هو «يوجد طالب غير ناجح»، وفي الكود: not all(...) يكافئ any(not ...). كتابة النفي بهذه الصورة تجعل شرط التنبيه في البرامج واضحًا وقابلًا للاختبار.",
          ],
          en: [
            "To refute 'all primes are odd' one counterexample suffices: 2 is prime and even. To prove 'an even prime exists' the same witness 2 suffices. A universal claim may need a general proof, but refuting it is cheap with a witness.",
            "Negating 'all students passed' gives 'some student did not pass'; in code not all(...) equals any(not ...). Writing negation this way makes alert conditions in programs clear and testable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "grades = [70, 45, 92]\nprint(not all(g >= 50 for g in grades))\nprint(any(g < 50 for g in grades))",
          explanation: {
            ar: "صورتا النفي متطابقتان: ليس الكل يعني يوجد من لا.",
            en: "Both negation forms match: not-all means some-not.",
          },
          expectedOutput: "True\nTrue",
        },
        table: {
          title: {
            ar: "قرار: كيف تثبت أو تدحض؟",
            en: "Decision: how to prove or refute?",
          },
          headers: {
            ar: ["العبارة", "إثباتها", "دحضها"],
            en: ["Statement", "To prove", "To refute"],
          },
          rows: [
            {
              cellsAr: ["∀x P(x)", "برهان عام لكل عنصر", "مثال مضاد واحد"],
              cellsEn: [
                "∀x P(x)",
                "General proof for all",
                "One counterexample",
              ],
            },
            {
              cellsAr: ["∃x P(x)", "شاهد واحد صريح", "برهان أن لا عنصر يعمل"],
              cellsEn: [
                "∃x P(x)",
                "One explicit witness",
                "Proof no element works",
              ],
            },
            {
              cellsAr: ["¬∀x P(x)", "شاهد على ¬P", "برهان ∀x P(x)"],
              cellsEn: ["¬∀x P(x)", "Witness for ¬P", "Proof of ∀x P(x)"],
            },
            {
              cellsAr: [
                "∀x ∃y R(x,y)",
                "لكل x ابنِ y مناسبًا",
                "x واحد بلا y مناسب",
              ],
              cellsEn: [
                "∀x ∃y R(x,y)",
                "For each x build a y",
                "One x with no suitable y",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الفراغ يصدّق الكلي",
            en: "Note: empty domain makes ∀ true",
          },
          body: {
            ar: "∀ على مجال فارغ صادقة خاليًا، و∃ عليه كاذبة؛ all([]) في بايثون True وany([]) False.",
            en: "∀ over an empty domain is vacuously true and ∃ false; Python all([]) is True and any([]) is False.",
          },
        },
      },
      {
        title: {
          ar: "ترتيب المكمّمات: من يختار أولًا؟",
          en: "Quantifier order: who chooses first?",
        },
        paragraphs: {
          ar: [
            "«لكل طالب مرشدٌ يناسبه» ∀s ∃m تختلف عن «يوجد مرشد يناسب كل الطلاب» ∃m ∀s؛ الثانية أقوى بكثير وتتطلب شخصًا واحدًا للجميع. في المواصفات، هذا الفرق يغيّر تصميم النظام كله.",
            "عند قراءة عبارة متداخلة، تخيّل لعبة اختيار: الخصم يختار عند ∀ وأنت تختار عند ∃، واختيارك يجوز أن يعتمد على ما سبقه فقط. هذه الصورة الذهنية تحسم صدق عبارات كثيرة بسرعة.",
          ],
          en: [
            "'Every student has a suitable mentor' ∀s ∃m differs from 'one mentor suits every student' ∃m ∀s; the second is far stronger, demanding a single person for all. In specifications this difference redesigns the whole system.",
            "Reading a nested statement, imagine a choosing game: the opponent chooses at ∀ and you choose at ∃, and your choice may depend only on earlier choices. This mental picture settles many statements quickly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "students = ['sara', 'omar']\nmentors = {'sara': 'm1', 'omar': 'm2'}\nprint(all(s in mentors for s in students))\nprint(len(set(mentors.values())) == 1)",
          explanation: {
            ar: "لكل طالب مرشد، لكن لا مرشد واحد للجميع.",
            en: "Each student has a mentor, but no single mentor for all.",
          },
          expectedOutput: "True\nFalse",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تبديل المكمّمات",
            en: "Warning: swapping quantifiers",
          },
          body: {
            ar: "∀∃ لا تكافئ ∃∀ عمومًا؛ لا تبدّل الترتيب في مواصفة دون برهان.",
            en: "∀∃ does not equal ∃∀ in general; never swap order in a specification without proof.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نفي الكلي بكلي",
          en: "Mistake: negating universal with universal",
        },
        body: {
          ar: "«ليس الكل ناجحًا» تعني وجود راسب، لا رسوب الجميع.",
          en: "'Not all passed' means someone failed, not everyone failed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إهمال المجال",
          en: "Mistake: ignoring the domain",
        },
        body: {
          ar: "صدق العبارة يتوقف على المجال؛ اذكره صراحة دائمًا.",
          en: "Truth depends on the domain; always state it explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أمثلة كثيرة بدل برهان كلي",
          en: "Mistake: many examples instead of a universal proof",
        },
        body: {
          ar: "فحص ألف حالة لا يثبت ∀؛ مثال مضاد واحد يدحضها.",
          en: "Checking a thousand cases does not prove ∀; one counterexample refutes it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترجم وانفِ",
          en: "Exercise: translate and negate",
        },
        prompt: {
          ar: "ترجم «كل عدد صحيح موجب له جذر تربيعي حقيقي» إلى رموز، ثم اكتب نفيها بالعربية والرموز.",
          en: "Translate 'every positive integer has a real square root' into symbols, then write its negation in words and symbols.",
        },
        requirements: {
          ar: ["مجال ومكمّم ومسند واضحان.", "نفي يقلب المكمّم."],
          en: [
            "Clear domain, quantifier, predicate.",
            "Negation flips the quantifier.",
          ],
        },
        hint: {
          ar: "∀n∈ℤ⁺ ∃r∈ℝ: r²=n، ونفيها ∃n ∀r: r²≠n.",
          en: "∀n∈ℤ⁺ ∃r∈ℝ: r²=n; negation ∃n ∀r: r²≠n.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(all(math.isqrt(n) ** 2 <= n for n in range(1, 50)))\nprint(any(n < 0 for n in [3, -1, 7]))",
          explanation: {
            ar: "فحص عددي مساعد، والترجمة الرمزية هي المطلوب الأساسي.",
            en: "Numeric check as support; the symbolic translation is the core deliverable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مثال مضاد",
          en: "Exercise: counterexample",
        },
        prompt: {
          ar: "ادحض «كل عدد فردي أكبر من 1 أولي» بمثال مضاد، واكتب العبارة الصحيحة الأضعف.",
          en: "Refute 'every odd number greater than 1 is prime' with a counterexample, and write a correct weaker statement.",
        },
        requirements: {
          ar: ["شاهد عددي واحد مع تعليل.", "عبارة مصححة صادقة."],
          en: [
            "One numeric witness with justification.",
            "A corrected true statement.",
          ],
        },
        hint: {
          ar: "9 فردي ويساوي 3×3.",
          en: "9 is odd and equals 3×3.",
        },
        solution: {
          language: "python",
          code: "n = 9\nprint(n % 2 == 1, n == 3 * 3)",
          explanation: {
            ar: "9 فردي وغير أولي، فيسقط الادعاء الكلي.",
            en: "9 is odd and not prime, so the universal claim falls.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المسند (Predicate) يصبح قضية بتعيين المتغير والمجال.",
      "∀ تُدحض بمثال مضاد و∃ تُثبت بشاهد.",
      "نفي المكمّم يقلب نوعه وينفي المسند.",
      "ترتيب المكمّمات المتداخلة جزء من المعنى.",
      "all وany في البرمجة صورتا ∀ و∃.",
    ],
    takeawaysEn: [
      "A predicate becomes a proposition once variable and domain are fixed.",
      "∀ is refuted by a counterexample; ∃ is proved by a witness.",
      "Negating a quantifier flips its type and negates the predicate.",
      "Nested quantifier order is part of the meaning.",
      "all and any in programming are ∀ and ∃ in code.",
    ],
    glossary: [
      {
        term: "Predicate",
        termAr: "المسند",
        definition: {
          ar: "جملة مفتوحة P(x) تصبح قضية بالتعويض.",
          en: "Open sentence P(x) becoming a proposition on substitution.",
        },
      },
      {
        term: "Universal quantifier",
        termAr: "المكمّم الكلي",
        definition: {
          ar: "∀ وتعني لكل عنصر في المجال.",
          en: "∀, meaning for every element of the domain.",
        },
      },
      {
        term: "Existential quantifier",
        termAr: "المكمّم الوجودي",
        definition: {
          ar: "∃ وتعني يوجد عنصر على الأقل.",
          en: "∃, meaning at least one element exists.",
        },
      },
      {
        term: "Domain",
        termAr: "المجال",
        definition: {
          ar: "مجموعة العناصر التي يجري عليها الكلام.",
          en: "The set of elements under discussion.",
        },
      },
      {
        term: "Counterexample",
        termAr: "المثال المضاد",
        definition: {
          ar: "عنصر واحد يدحض عبارة كلية.",
          en: "One element refuting a universal statement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "nums = [2, 4, 6, 8]\nprint(all(n % 2 == 0 for n in nums))\nprint(any(n > 7 for n in nums))",
    quiz: [
      {
        questionAr: "نفي «كل الموظفين حضروا الاجتماع» هو؟",
        questionEn: "Negation of 'all employees attended the meeting'?",
        optionsAr: [
          "لا موظف حضر",
          "كل الموظفين غابوا",
          "يوجد موظف لم يحضر",
          "بعض الموظفين حضروا",
        ],
        optionsEn: [
          "No employee attended",
          "All employees were absent",
          "Some employee did not attend",
          "Some employees attended",
        ],
        answer: 2,
        explanationAr: "¬∀ تعني ∃ مع نفي المسند.",
        explanationEn: "¬∀ becomes ∃ with negated predicate.",
      },
      {
        questionAr: "لدحض ∀x P(x) يكفي؟",
        questionEn: "To refute ∀x P(x) it suffices to?",
        optionsAr: [
          "فحص عشرة عناصر صادقة",
          "إثبات ∃x P(x)",
          "تغيير المجال",
          "عرض عنصر واحد تكذب عنده P",
        ],
        optionsEn: [
          "Check ten true elements",
          "Prove ∃x P(x)",
          "Change the domain",
          "Exhibit one element where P fails",
        ],
        answer: 3,
        explanationAr: "مثال مضاد واحد يسقط الكلي.",
        explanationEn: "One counterexample kills the universal.",
      },
      {
        questionAr: "أي عبارة أقوى: ∀s ∃m يناسب s، أم ∃m ∀s يناسب s؟",
        questionEn:
          "Which is stronger: ∀s ∃m suitable for s, or ∃m ∀s suitable for s?",
        optionsAr: [
          "الثانية، مرشد واحد للجميع",
          "الأولى، مرشد لكل طالب",
          "متكافئتان دائمًا",
          "لا معنى لهما",
        ],
        optionsEn: [
          "The second, one mentor for all",
          "The first, a mentor per student",
          "Always equivalent",
          "Neither means anything",
        ],
        answer: 0,
        explanationAr: "∃ قبل ∀ تطلب شاهدًا واحدًا يعمل للكل.",
        explanationEn: "∃ before ∀ demands one witness working for all.",
      },
      {
        questionAr: "قيمة all([]) وany([]) في بايثون؟",
        questionEn: "Values of all([]) and any([]) in Python?",
        optionsAr: [
          "False ثم True",
          "True ثم False",
          "كلاهما True",
          "كلاهما False",
        ],
        optionsEn: [
          "False then True",
          "True then False",
          "Both True",
          "Both False",
        ],
        answer: 1,
        explanationAr: "الكلي على فراغ صادق خاليًا، والوجودي كاذب.",
        explanationEn:
          "Universal over empty is vacuously true; existential is false.",
      },
    ],
  },
  {
    slug: "sets-operations-venn",
    titleAr:
      "المجموعات (Sets) وعملياتها: اتحاد (Union) وتقاطع (Intersection) ومخطط فن (Venn Diagram)",
    titleEn:
      "Sets and their operations: union, intersection, and Venn diagrams",
    summaryAr:
      "المجموعة (Set) تجمّع عناصر متمايزة بلا ترتيب ولا تكرار، وعملياتها أساس قواعد البيانات والصلاحيات وتصفية البيانات. تتعلّم الاحتواء (Subset) والمجموعة الشاملة (Universal Set) والمتممة (Complement) ومجموعة القوى (Power Set) وقوانين دي مورغان للمجموعات.",
    summaryEn:
      "A set collects distinct elements with no order or repetition, and its operations underlie databases, permissions, and data filtering. You learn subsets, the universal set, complement, power set, and De Morgan's laws for sets.",
    duration: "75 دقيقة",
    source: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدرس السابق: المسندات والمكمّمات.",
      "عمليات حسابية أساسية على الأعداد.",
    ],
    prerequisitesEn: [
      "Previous lesson: predicates and quantifiers.",
      "Basic arithmetic on numbers.",
    ],
    objectivesAr: [
      "تعريف مجموعة بالسرد (Roster) وبصفة مميزة (Set-Builder).",
      "حساب الاتحاد والتقاطع والفرق والمتممة والفرق المتماثل.",
      "التمييز بين الانتماء ∈ والاحتواء ⊆.",
      "حساب عدد عناصر مجموعة القوى (Power Set).",
      "استخدام مخطط فن (Venn Diagram) ومبدأ الشمول والاستبعاد لعدّ الاتحاد.",
    ],
    objectivesEn: [
      "Define a set by roster and by set-builder notation.",
      "Compute union, intersection, difference, complement, and symmetric difference.",
      "Distinguish membership ∈ from subset ⊆.",
      "Compute the size of a power set.",
      "Use Venn diagrams and inclusion-exclusion to count a union.",
    ],
    explanationAr: [
      "المجموعة (Set) تجمّع عناصر (Elements) متمايزة: لا ترتيب يهم ولا تكرار يُحسب، فالمجموعتان {1,2,2,3} و{3,2,1} متساويتان. نكتبها بالسرد (Roster) {2,4,6} أو بصفة مميزة (Set-Builder Notation) {x | x زوجي و0<x<7}. الانتماء (Membership) a ∈ A يعني أن a عنصر، والاحتواء (Subset) A ⊆ B يعني كل عنصر في A موجود في B، والخلط بينهما خطأ كلاسيكي: 2 ∈ {1,2} لكن {2} ⊆ {1,2}.",
      "العمليات: الاتحاد (Union) A ∪ B عناصر في أيٍّ منهما، والتقاطع (Intersection) A ∩ B عناصر في كليهما، والفرق (Difference) A − B عناصر في A دون B، والمتممة (Complement) Ā عناصر المجموعة الشاملة (Universal Set) U خارج A، والفرق المتماثل (Symmetric Difference) A △ B عناصر في واحدة فقط. في بايثون تقابلها | و& و- و^ على النوع set، وفي SQL تقابلها UNION وINTERSECT وEXCEPT.",
      "مجموعة القوى (Power Set) P(A) هي مجموعة كل المجموعات الجزئية من A، وعددها 2 أس |A| لأن كل عنصر له خياران: داخل أو خارج. لمجموعة من 3 عناصر 8 جزئيات منها الفارغة ∅ والمجموعة نفسها. هذا العدّ بالخيارات الثنائية بذرة مبدأ الضرب في وحدة العدّ.",
      "مخطط فن (Venn Diagram) يرسم التداخل بصريًا ويقود لمبدأ الشمول والاستبعاد (Inclusion-Exclusion): |A ∪ B| = |A| + |B| − |A ∩ B|، لأن عناصر التقاطع عُدّت مرتين. وقوانا دي مورغان للمجموعات: متممة الاتحاد تقاطع المتممتين، ومتممة التقاطع اتحاد المتممتين، وهي صورة المنطق نفسها بثوب المجموعات.",
    ],
    explanationEn: [
      "A set collects distinct elements: order does not matter and repetition does not count, so {1,2,2,3} and {3,2,1} are equal. Write it by roster {2,4,6} or set-builder notation {x | x even and 0<x<7}. Membership a ∈ A means a is an element; subset A ⊆ B means every element of A lies in B. Confusing them is classic: 2 ∈ {1,2} but {2} ⊆ {1,2}.",
      "Operations: union A ∪ B elements in either, intersection A ∩ B elements in both, difference A − B elements in A not B, complement Ā elements of the universal set U outside A, and symmetric difference A △ B elements in exactly one. In Python these are |, &, -, ^ on set; in SQL, UNION, INTERSECT, EXCEPT.",
      "The power set P(A) is the set of all subsets of A, numbering 2 to the power |A| because each element has two choices: in or out. A 3-element set has 8 subsets including the empty set ∅ and itself. This binary-choice counting seeds the multiplication principle in the counting unit.",
      "A Venn diagram draws overlap visually and leads to inclusion-exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|, because intersection elements were counted twice. De Morgan for sets: complement of union is intersection of complements, and complement of intersection is union of complements, the same logic in set clothing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مجموعتا هوايات طلاب، ونسأل: من يحب أيًّا منهما؟ ومن يحب كليهما؟",
            "(1) A مجموعة محبي القراءة وB محبي الرياضة، والأسماء عناصر. (2) A | B هو الاتحاد: كل من في أي مجموعة. (3) A & B هو التقاطع: من في المجموعتين معًا. (4) الطباعة مرتبة أبجديًا للوضوح. أضف اسمًا مكررًا ولاحظ أنه لا يتكرر في النتيجة.",
          ],
          en: [
            "Two sets of student hobbies: who likes either? Who likes both?",
            "(1) A is readers, B is athletes; names are elements. (2) A | B is the union: anyone in either set. (3) A & B is the intersection: those in both. (4) Printing is sorted for clarity. Add a repeated name and notice it never duplicates.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "A = {'sara', 'omar', 'lina'}\nB = {'omar', 'karim'}\nprint(sorted(A | B))\nprint(sorted(A & B))",
          explanation: {
            ar: "اتحاد وتقاطع مجموعتين في بايثون.",
            en: "Union and intersection of two sets in Python.",
          },
          expectedOutput: "['karim', 'lina', 'omar', 'sara']\n['omar']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المجموعة لا تكرّر",
            en: "Tip: sets never duplicate",
          },
          body: {
            ar: "إزالة التكرار من قائمة بتحويلها إلى set حيلة يومية، لكن الترتيب يضيع.",
            en: "Deduplicating a list via set is a daily trick, but order is lost.",
          },
        },
      },
      {
        title: {
          ar: "الفرق والمتممة والفرق المتماثل",
          en: "Difference, complement, and symmetric difference",
        },
        paragraphs: {
          ar: [
            "الفرق A − B يجيب «في A وليس في B» كالطلاب المسجلين غير الدافعين. المتممة تحتاج مجموعة شاملة معلنة: متممة الناجحين داخل الفصل غير متممتهم داخل الجامعة.",
            "الفرق المتماثل A △ B يجمع من في واحدة فقط، وهو مفيد لمقارنة نسختين: ما تغيّر بين قائمتي صلاحيات الأمس واليوم؟",
          ],
          en: [
            "Difference A − B answers 'in A but not B', like enrolled students who have not paid. Complement needs a declared universal set: complement of passing students inside a class differs from inside a university.",
            "Symmetric difference A △ B collects those in exactly one, useful for comparing versions: what changed between yesterday's and today's permission lists?",
          ],
        },
        code: {
          language: "python",
          snippet:
            "U = {1, 2, 3, 4, 5}\nA = {1, 2, 3}\nB = {3, 4}\nprint(sorted(A - B), sorted(U - A), sorted(A ^ B))",
          explanation: {
            ar: "فرق ومتممة وفرق متماثل في سطر واحد.",
            en: "Difference, complement, and symmetric difference in one line.",
          },
          expectedOutput: "[1, 2] [4, 5] [1, 2, 4]",
        },
        table: {
          title: {
            ar: "قرار: أي عملية لهذا السؤال؟",
            en: "Decision: which operation for this question?",
          },
          headers: {
            ar: ["السؤال", "العملية", "مثال"],
            en: ["Question", "Operation", "Example"],
          },
          rows: [
            {
              cellsAr: ["في أيٍّ منهما؟", "A ∪ B", "كل العملاء من مصدرين"],
              cellsEn: [
                "In either?",
                "A ∪ B",
                "All customers from two sources",
              ],
            },
            {
              cellsAr: ["في كليهما؟", "A ∩ B", "مشتركون في خدمتين"],
              cellsEn: ["In both?", "A ∩ B", "Subscribers to two services"],
            },
            {
              cellsAr: ["في الأولى دون الثانية؟", "A − B", "مسجلون لم يدفعوا"],
              cellsEn: ["In first not second?", "A − B", "Enrolled, not paid"],
            },
            {
              cellsAr: ["في واحدة فقط؟", "A △ B", "ما تغيّر بين نسختين"],
              cellsEn: [
                "In exactly one?",
                "A △ B",
                "What changed between versions",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المتممة بلا شاملة لا معنى لها",
            en: "Note: complement needs a universal set",
          },
          body: {
            ar: "اسأل دائمًا: متممة داخل ماذا؟ الشاملة جزء من التعريف.",
            en: "Always ask: complement within what? The universal set is part of the definition.",
          },
        },
      },
      {
        title: {
          ar: "مجموعة القوى والشمول والاستبعاد",
          en: "Power set and inclusion-exclusion",
        },
        paragraphs: {
          ar: [
            "جزئيات {a,b,c} ثمانٍ: الفارغة، ثلاث مفردات، ثلاث ثنائيات، والكلية. كل عنصر قرار ثنائي مستقل، فالعدد 2³. لمجموعة 10 عناصر 1024 جزئية، نمو أسي آخر يجب احترامه في التصميم.",
            "لعدّ الاتحاد دون سرد: اجمع الحجمين واطرح التقاطع مرة. فصل فيه 20 يدرسون رياضيات و15 فيزياء و8 كليهما، فمن يدرس مادة على الأقل 27.",
          ],
          en: [
            "Subsets of {a,b,c} are eight: empty, three singletons, three pairs, and the whole. Each element is an independent binary choice, so 2³. Ten elements give 1024 subsets, another exponential growth to respect in design.",
            "To count a union without listing: add sizes and subtract the intersection once. A class with 20 studying mathematics, 15 physics, 8 both has 27 studying at least one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from itertools import combinations\nA = {'a', 'b', 'c'}\nsubs = [set(c) for r in range(4) for c in combinations(A, r)]\nprint(len(subs), 20 + 15 - 8)",
          explanation: {
            ar: "عدد الجزئيات وعدّ الاتحاد بالشمول والاستبعاد.",
            en: "Subset count and union size by inclusion-exclusion.",
          },
          expectedOutput: "8 27",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الاحتواء ليس انتماءً",
            en: "Warning: subset is not membership",
          },
          body: {
            ar: "{2} ⊆ {1,2} صحيحة و2 ⊆ {1,2} خاطئة النوع؛ قارن مجموعة بمجموعة وعنصرًا بمجموعة.",
            en: "{2} ⊆ {1,2} is right and 2 ⊆ {1,2} is a type error; compare set with set, element with set.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ التكرار في المجموعة",
          en: "Mistake: counting repetition in a set",
        },
        body: {
          ar: "{1,1,2} عنصران فقط؛ التكرار لا يضيف عنصرًا.",
          en: "{1,1,2} has two elements; repetition adds nothing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان طرح التقاطع",
          en: "Mistake: forgetting to subtract the intersection",
        },
        body: {
          ar: "|A|+|B| يعدّ المشترك مرتين؛ اطرح |A∩B| مرة.",
          en: "|A|+|B| counts shared elements twice; subtract |A∩B| once.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متممة بلا شاملة",
          en: "Mistake: complement without a universal set",
        },
        body: {
          ar: "المتممة نسبية للمجموعة الشاملة المعلنة دائمًا.",
          en: "Complement is always relative to a declared universal set.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عمليات على مجموعتين",
          en: "Exercise: operations on two sets",
        },
        prompt: {
          ar: "إذا A={1,2,3,4} وB={3,4,5} وU={1..7} احسب الاتحاد والتقاطع والفرقين والمتممتين وتحقق ببايثون.",
          en: "With A={1,2,3,4}, B={3,4,5}, U={1..7}, compute union, intersection, both differences, and both complements; verify in Python.",
        },
        requirements: {
          ar: ["حساب يدوي أولًا ثم تحقق.", "ذكر الشاملة صراحة."],
          en: [
            "Hand computation first, then verify.",
            "State the universal set explicitly.",
          ],
        },
        hint: {
          ar: "ارسم مخطط فن بثلاث مناطق.",
          en: "Draw a Venn diagram with three regions.",
        },
        solution: {
          language: "python",
          code: "A, B, U = {1,2,3,4}, {3,4,5}, set(range(1,8))\nprint(sorted(A|B), sorted(A&B), sorted(A-B), sorted(B-A))\nprint(sorted(U-A), sorted(U-B))",
          explanation: {
            ar: "كل العمليات في سطرين للتحقق من الحساب اليدوي.",
            en: "All operations in two lines verifying hand work.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ بالشمول والاستبعاد",
          en: "Exercise: counting by inclusion-exclusion",
        },
        prompt: {
          ar: "في نادٍ 40 عضوًا: 25 يلعبون كرة قدم و18 تنس و10 كليهما. كم لا يلعب أيًّا منهما؟",
          en: "A club has 40 members: 25 play football, 18 tennis, 10 both. How many play neither?",
        },
        requirements: {
          ar: ["حساب الاتحاد أولًا.", "طرحه من الكل."],
          en: ["Compute the union first.", "Subtract from the total."],
        },
        hint: {
          ar: "الاتحاد 25+18−10=33.",
          en: "Union is 25+18−10=33.",
        },
        solution: {
          language: "python",
          code: "union = 25 + 18 - 10\nprint(union, 40 - union)",
          explanation: {
            ar: "33 يلعبون مادة على الأقل و7 لا يلعبون أيًّا.",
            en: "33 play at least one and 7 play neither.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المجموعة بلا ترتيب ولا تكرار.",
      "الاتحاد «أي» والتقاطع «كليهما» والفرق «دون».",
      "الانتماء ∈ للعنصر والاحتواء ⊆ للمجموعة.",
      "|P(A)| = 2 أس |A|.",
      "|A∪B| = |A|+|B|−|A∩B|.",
    ],
    takeawaysEn: [
      "A set has no order and no repetition.",
      "Union is 'either', intersection 'both', difference 'without'.",
      "Membership ∈ is for elements, subset ⊆ for sets.",
      "|P(A)| = 2^|A|.",
      "|A∪B| = |A|+|B|−|A∩B|.",
    ],
    glossary: [
      {
        term: "Set",
        termAr: "المجموعة",
        definition: {
          ar: "تجمّع عناصر متمايزة بلا ترتيب.",
          en: "Collection of distinct elements, unordered.",
        },
      },
      {
        term: "Union",
        termAr: "الاتحاد",
        definition: {
          ar: "عناصر في أيٍّ من المجموعتين.",
          en: "Elements in either set.",
        },
      },
      {
        term: "Intersection",
        termAr: "التقاطع",
        definition: {
          ar: "عناصر في المجموعتين معًا.",
          en: "Elements in both sets.",
        },
      },
      {
        term: "Complement",
        termAr: "المتممة",
        definition: {
          ar: "عناصر الشاملة خارج المجموعة.",
          en: "Universal-set elements outside the set.",
        },
      },
      {
        term: "Power set",
        termAr: "مجموعة القوى",
        definition: {
          ar: "مجموعة كل المجموعات الجزئية.",
          en: "The set of all subsets.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "A = {1, 2, 3}\nB = {3, 4}\nprint(sorted(A | B), sorted(A & B), sorted(A - B))",
    quiz: [
      {
        questionAr: "عدد عناصر {5,5,6,7,6}؟",
        questionEn: "How many elements in {5,5,6,7,6}?",
        optionsAr: ["5 عناصر", "4 عناصر", "2 عنصران", "3 عناصر"],
        optionsEn: ["5 elements", "4 elements", "2 elements", "3 elements"],
        answer: 3,
        explanationAr: "التكرار لا يُحسب: 5 و6 و7.",
        explanationEn: "Repetition does not count: 5, 6, 7.",
      },
      {
        questionAr: "|A|=12 و|B|=9 و|A∩B|=4، فما |A∪B|؟",
        questionEn: "|A|=12, |B|=9, |A∩B|=4. What is |A∪B|?",
        optionsAr: ["17", "21", "25", "13"],
        optionsEn: ["17", "21", "25", "13"],
        answer: 0,
        explanationAr: "12+9−4=17 بالشمول والاستبعاد.",
        explanationEn: "12+9−4=17 by inclusion-exclusion.",
      },
      {
        questionAr: "أي عبارة صحيحة عن {1,{2,3}}؟",
        questionEn: "Which statement about {1,{2,3}} is correct?",
        optionsAr: [
          "2 عنصر فيها",
          "{2,3} عنصر فيها",
          "عدد عناصرها 3",
          "{1} ليست جزئية منها",
        ],
        optionsEn: [
          "2 is an element of it",
          "{2,3} is an element of it",
          "It has 3 elements",
          "{1} is not a subset of it",
        ],
        answer: 1,
        explanationAr: "عنصراها 1 والمجموعة {2,3}.",
        explanationEn: "Its elements are 1 and the set {2,3}.",
      },
      {
        questionAr: "عدد المجموعات الجزئية لمجموعة من 6 عناصر؟",
        questionEn: "Number of subsets of a 6-element set?",
        optionsAr: ["36", "12", "64", "720"],
        optionsEn: ["36", "12", "64", "720"],
        answer: 2,
        explanationAr: "2 أس 6 يساوي 64.",
        explanationEn: "2 to the power 6 equals 64.",
      },
    ],
  },
];
