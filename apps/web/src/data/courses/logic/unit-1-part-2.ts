import type { CourseLesson } from "@/data/course-types";

export const logicUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "implication-equivalence-contrapositive",
    titleAr: "الاستلزام والتكافؤ وعكس النقيض (Implication & Contrapositive)",
    titleEn: "Implication, Equivalence, and the Contrapositive",
    summaryAr:
      "أكثر روابط المنطق إساءة فهم: شرط يصدق بلا مقدم، وعكس نقيض مكافئ، وعكس ونفي مقدم مغالطتان. ستتقن ترجمة شروط ضرورية وكافية بلا خطأ.",
    summaryEn:
      "Logic's most misunderstood connective: implication true without antecedent, equivalent contrapositive, and converse and inverse fallacies. You will master necessary and sufficient condition translation without error.",
    duration: "90 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["جداول الحقيقة والروابط من الدرسين السابقين."],
    prerequisitesEn: ["Truth tables and connectives from previous lessons."],
    objectivesAr: [
      "شرح صدق شرط بمقدم كاذب بلا تناقض.",
      "إثبات تكافؤ شرط وعكس نقيضه بجدول.",
      "كشف مغالطتي عكس ونفي مقدم بمثال مضاد.",
      "ترجمة ضروري وكافٍ وفقط إذا بدقة.",
      "استخدام عكس نقيض في برهان وشرط كود.",
    ],
    objectivesEn: [
      "Explain implication truth with false antecedent coherently.",
      "Prove implication-contrapositive equivalence by table.",
      "Expose converse and inverse fallacies by counterexample.",
      "Translate necessary, sufficient, and only-if accurately.",
      "Use contrapositive in proof and code conditions.",
    ],
    explanationAr: [
      "شرط P→Q وعد: إن تحقق P لزم Q. يكذب فقط بوعد مكسور P صادقة وQ كاذبة. إن كذبت P فالوعد لم يُختبر فيصدق الشرط مهما Q، وهو صدق فارغ (Vacuous Truth) يزعج الحدس ويخدم الرياضيات والبرمجة: «كل عنصر في مجموعة فارغة يحقق خاصية» صادق.",
      "عكس النقيض (Contrapositive) ¬Q→¬P مكافئ تمامًا للأصل بجدول حقيقة: إن غابت النتيجة غاب الشرط. العكس Q→P ونفي المقدم ¬P→¬Q مكافئان لبعضهما لا للأصل، والخلط بهما مغالطتا إثبات تالٍ ونفي مقدم.",
      "ترجمة: «P كافٍ لـQ» يعني P→Q، و«P ضروري لـQ» يعني Q→P، و«P إذا وفقط إذا Q» تكافؤ اتجاهين. معظم أخطاء مواصفات ورياضيات قلب اتجاه ضروري وكافٍ.",
    ],
    explanationEn: [
      'Implication P→Q is a promise: if P holds, Q must. It is false only on a broken promise, P true and Q false. If P is false the promise was never tested, so implication holds whatever Q—vacuous truth, unsettling intuition and serving mathematics and programming: "every element of an empty set has a property" is true.',
      "The contrapositive ¬Q→¬P is fully equivalent to the original by truth table: if the result is absent, the condition was absent. Converse Q→P and inverse ¬P→¬Q are equivalent to each other, not the original; confusing them is affirming-the-consequent and denying-the-antecedent fallacies.",
      'Translation: "P sufficient for Q" means P→Q; "P necessary for Q" means Q→P; "P if and only if Q" is two-way equivalence. Most specification and mathematics errors flip necessary and sufficient direction.',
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
            "(1) كل تركيبات P وQ الأربع. (2) اطبع قيمتي مقدم وتالٍ كل سطر. (3) شرط أصلي بصيغة نفي أو. (4) عكس نقيض بصيغته المكافئة. (5) تطابق العمودين يثبت التكافؤ.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) All four P and Q combinations. (2) Print antecedent and consequent per row. (3) Original implication in not-or form. (4) Contrapositive in its equivalent form. (5) Matching columns prove equivalence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, 'P->Q', (not p) or q, 'contrapositive', q or (not p))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "True True P->Q True contrapositive True\nTrue False P->Q False contrapositive False\nFalse True P->Q True contrapositive True\nFalse False P->Q True contrapositive True",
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
          ar: "صدق فارغ بلا عبث",
          en: "Vacuous truth without absurdity",
        },
        paragraphs: {
          ar: [
            "«إن كنت ملكًا فأنا وزير» وعد لم يُختبر لغير ملك، فلا كذب فيه منطقيًا. في كود، شرط حلقة على مجموعة فارغة لا ينفذ جسمًا فلا يخالف مواصفة «كل عنصر معالج». صدق فارغ يجعل تعريفات رياضية نظيفة بلا حالات خاصة.",
            "حدس يومي يفترض صلة سببية بين مقدم وتالٍ، ومنطق مادي شرطي لا يشترط صلة: «إن 2+2=5 فالقاهرة في مصر» صادق شكليًا. صلة المعنى شأن علوم أخرى لا رابط شرط وحده.",
          ],
          en: [
            '"If you are a king, I am a minister" is an untested promise to a non-king, so no logical falsehood. In code, a loop condition over an empty set never runs its body, violating no "every element processed" specification. Vacuous truth makes mathematical definitions clean without special cases.',
            'Daily intuition assumes causal relevance between antecedent and consequent; material implication requires none: "if 2+2=5 then Cairo is in Egypt" is formally true. Meaning relevance belongs to other sciences, not the implication connective alone.',
          ],
        },
        code: {
          language: "python",
          snippet:
            "items = []\nprint('all processed:', all(x > 0 for x in items))\nprint('any positive:', any(x > 0 for x in items))",
          explanation: {
            ar: "كل على فارغة صادق وأي على فارغة كاذب باتساق منطقي.",
            en: "All over empty is true, any over empty false, logically consistently.",
          },
          expectedOutput: "all processed: True\nany positive: False",
        },
      },
      {
        title: {
          ar: "عكس ونفي مقدم مغالطتان",
          en: "Converse and inverse fallacies",
        },
        paragraphs: {
          ar: [
            "«إن نجحت احتفلت، وقد احتفلت، إذن نجحت» عكس فاسد: احتفال لأسباب أخرى. «إن نجحت احتفلت، ولم تنجح، إذن لم تحتفل» نفي مقدم فاسد بنفس السبب. مثال مضاد واحد لكل منهما بجدول أو قصة.",
            "في تشخيص طبي وبرمجي، تحقق عرض لا يثبت مرضًا وحيدًا، وغياب سبب لا ينفي نتيجة متعددة الأسباب. منطق شرط يحمي من استنتاجات واثقة خاطئة.",
          ],
          en: [
            '"If you pass you celebrate; you celebrated; therefore you passed" is invalid converse: celebration has other causes. "If you pass you celebrate; you did not pass; therefore you did not celebrate" is invalid inverse for the same reason. One counterexample each by table or story.',
            "In medical and program diagnosis, a present symptom does not prove a single disease, and an absent cause does not negate a multi-cause result. Implication logic protects against confident wrong conclusions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        if ((not p) or q) and q and not p:\n            print('converse counterexample', p, q)\n        if ((not p) or q) and (not p) and q:\n            print('inverse counterexample', p, q)",
          explanation: {
            ar: "مثال مضاد آلي لكل مغالطة شرطية.",
            en: "Automatic counterexample for each implication fallacy.",
          },
          expectedOutput:
            "converse counterexample False True\ninverse counterexample False True",
        },
        table: {
          title: {
            ar: "قرار: أي صيغة شرطية مكافئة؟",
            en: "Decision: which conditional form is equivalent?",
          },
          headers: {
            ar: ["الصيغة", "مكافئة للأصل؟", "مثال"],
            en: ["Form", "Equivalent to original?", "Example"],
          },
          rows: [
            {
              cellsAr: ["عكس نقيض ¬Q→¬P", "نعم تمامًا", "لا ابتلال إذن لا مطر"],
              cellsEn: [
                "Contrapositive ¬Q→¬P",
                "Yes, fully",
                "No wetness therefore no rain",
              ],
            },
            {
              cellsAr: ["عكس Q→P", "لا، مغالطة", "ابتلال إذن مطر"],
              cellsEn: [
                "Converse Q→P",
                "No, fallacy",
                "Wetness therefore rain",
              ],
            },
            {
              cellsAr: ["نفي مقدم ¬P→¬Q", "لا، مغالطة", "لا مطر إذن لا ابتلال"],
              cellsEn: [
                "Inverse ¬P→¬Q",
                "No, fallacy",
                "No rain therefore no wetness",
              ],
            },
            {
              cellsAr: [
                "تكافؤ P↔Q",
                "أقوى من الأصل",
                "مطر إذا وفقط إذا ابتلال",
              ],
              cellsEn: [
                "Equivalence P↔Q",
                "Stronger than original",
                "Rain if and only if wetness",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ضروري وكافٍ وفقط إذا",
          en: "Necessary, sufficient, and only if",
        },
        paragraphs: {
          ar: [
            "أكسجين ضروري لنار: نار→أكسجين، لا عكسه. شرارة بوقود وأكسجين كافية لنار باتجاه معاكس. «فقط إذا» ضرورة: «تحضر فقط إذا سجلت» حضور→تسجيل. «إذا» وحدها كفاية غالبًا. ترجمة اتجاه خاطئ تقلب مواصفة أمن ورياضيات.",
            "تكافؤ P↔Q ضرورة وكفاية معًا: كل منهما شرط الآخر. إثباته برهانا اتجاهين منفصلين عادة.",
          ],
          en: [
            'Oxygen is necessary for fire: fire→oxygen, not the reverse. A spark with fuel and oxygen is sufficient for fire in the opposite direction. "Only if" is necessity: "you attend only if registered" is attend→register. Plain "if" is usually sufficiency. Wrong-direction translation flips security specifications and mathematics.',
            "Equivalence P↔Q is necessity and sufficiency together: each conditions the other. Proving it is usually two separate direction proofs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "fire, oxygen = True, True\nprint('fire -> oxygen (necessary):', (not fire) or oxygen)\nprint('oxygen -> fire (not sufficient):', (not oxygen) or fire)",
          explanation: {
            ar: "اتجاه ضرورة صحيح واتجاه كفاية غير مضمون.",
            en: "Necessity direction holds; sufficiency direction unguaranteed.",
          },
          expectedOutput:
            "fire -> oxygen (necessary): True\noxygen -> fire (not sufficient): True",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شرط مادي لا سببية",
            en: "Note: material implication is not causation",
          },
          body: {
            ar: "P→Q علاقة قيم صدق لا دعوى سبب؛ سببية تحتاج علمًا وتجربة فوق منطق.",
            en: "P→Q is a truth-value relation, not a causal claim; causation needs science and experiment beyond logic.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عكس شرط بلا برهان",
          en: "Pitfall: reversing implication without proof",
        },
        body: {
          ar: "اتجاه معاكس دعوى جديدة تحتاج إثباتًا مستقلًا.",
          en: "Reverse direction is a new claim needing independent proof.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضروري يعني كافٍ",
          en: "Pitfall: necessary means sufficient",
        },
        body: {
          ar: "أكسجين ضروري لنار ولا يكفي وحده لإشعالها.",
          en: "Oxygen is necessary for fire, insufficient alone to ignite it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رفض صدق فارغ حدسيًا",
          en: "Pitfall: rejecting vacuous truth intuitively",
        },
        body: {
          ar: "وعد غير مختبر ليس وعدًا مكسورًا منطقيًا.",
          en: "An untested promise is not a logically broken promise.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أربع صيغ",
          en: "Exercise 1: four forms",
        },
        prompt: {
          ar: "اكتب أصلًا وعكسًا ونفي مقدم وعكس نقيض لقول «إن قسمت عددًا على صفر أخطأ البرنامج» وحدد المكافئ.",
          en: 'Write original, converse, inverse, and contrapositive of "if you divide by zero the program errors" and identify the equivalent.',
        },
        requirements: {
          ar: ["تعريف متغيرين كامل.", "تعليل مكافئ وحيد."],
          en: ["Full variable definitions.", "Justify the sole equivalent."],
        },
        solution: {
          language: "python",
          code: "forms = ['P->Q original', 'Q->P converse', 'notP->notQ inverse', 'notQ->notP contrapositive']\nfor f in forms:\n    print(f, 'equivalent' if 'contrapositive' in f else '')",
          explanation: {
            ar: "عكس النقيض وحده مكافئ الأصل دائمًا.",
            en: "Contrapositive alone always equivalents the original.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ترجم ضرورة وكفاية",
          en: "Exercise 2: translate necessity and sufficiency",
        },
        prompt: {
          ar: "ترجم رمزيًا: «التسجيل ضروري للحضور» و«الدفع مع التسجيل كافٍ للحضور» و«تحضر فقط إذا سجلت».",
          en: 'Symbolize: "registration is necessary for attendance", "payment with registration is sufficient for attendance", "you attend only if registered".',
        },
        requirements: {
          ar: ["اتجاه سهم معلل لكل جملة.", "ملاحظة تطابق أولى وثالثة."],
          en: [
            "Justified arrow direction per sentence.",
            "Note first and third match.",
          ],
        },
        solution: {
          language: "python",
          code: "print('necessary: attend -> register')\nprint('sufficient: (pay and register) -> attend')\nprint('only if: attend -> register')",
          explanation: {
            ar: "ضرورة وفقط إذا اتجاه واحد، وكفاية اتجاه معاكس.",
            en: "Necessity and only-if share one direction; sufficiency the reverse.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرط يكذب بوعد مكسور واحد فقط.",
      "عكس نقيض مكافئ وعكس ونفي مقدم مغالطتان.",
      "ضروري اتجاه وكافٍ اتجاه معاكس.",
      "صدق فارغ اتساق لا عبث.",
    ],
    takeawaysEn: [
      "Implication is false on one broken promise only.",
      "Contrapositive equivalent; converse and inverse fallacies.",
      "Necessary is one direction, sufficient the reverse.",
      "Vacuous truth is consistency, not absurdity.",
    ],
    glossary: [
      {
        term: "Contrapositive",
        termAr: "عكس النقيض",
        definition: {
          ar: "¬Q→¬P مكافئ P→Q تمامًا.",
          en: "¬Q→¬P fully equivalent to P→Q.",
        },
      },
      {
        term: "Converse",
        termAr: "عكس الشرط",
        definition: {
          ar: "Q→P غير مكافئ للأصل عمومًا.",
          en: "Q→P generally not equivalent to original.",
        },
      },
      {
        term: "Necessary Condition",
        termAr: "شرط ضروري",
        definition: {
          ar: "غيابه يمنع النتيجة: نتيجة→شرط.",
          en: "Its absence prevents result: result→condition.",
        },
      },
      {
        term: "Sufficient Condition",
        termAr: "شرط كافٍ",
        definition: {
          ar: "تحققه يضمن النتيجة: شرط→نتيجة.",
          en: "Its presence guarantees result: condition→result.",
        },
      },
      {
        term: "Vacuous Truth",
        termAr: "صدق فارغ",
        definition: {
          ar: "شرط صادق لكذب مقدمه بلا اختبار وعد.",
          en: "Implication true by false antecedent, promise untested.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, 'P->Q', (not p) or q, 'contrapositive', q or (not p))",
    quiz: [
      {
        questionAr: "مكافئ P→Q هو؟",
        questionEn: "Equivalent to P→Q is?",
        optionsAr: ["Q→P", "¬P→¬Q", "P∧Q", "¬Q→¬P"],
        optionsEn: ["Q→P", "¬P→¬Q", "P∧Q", "¬Q→¬P"],
        answer: 3,
        explanationAr: "عكس نقيض بجدول حقيقة متطابق.",
        explanationEn: "Contrapositive with matching truth table.",
      },
      {
        questionAr: "«تسجيل ضروري لحضور» رمزيًا؟",
        questionEn: '"Registration necessary for attendance" symbolically?',
        optionsAr: [
          "حضور → تسجيل",
          "تسجيل → حضور",
          "حضور ∧ تسجيل",
          "¬تسجيل → حضور",
        ],
        optionsEn: [
          "Attend → register",
          "Register → attend",
          "Attend ∧ register",
          "¬Register → attend",
        ],
        answer: 0,
        explanationAr: "غياب ضروري يمنع نتيجة.",
        explanationEn: "Absent necessary prevents result.",
      },
      {
        questionAr: "شرط بمقدم كاذب قيمته؟",
        questionEn: "Implication with false antecedent value?",
        optionsAr: ["كاذب دائمًا", "صادق صدقًا فارغًا", "غير معرف", "بحسب مزاج"],
        optionsEn: ["Always false", "True, vacuously", "Undefined", "By mood"],
        answer: 1,
        explanationAr: "وعد غير مختبر ليس مكسورًا.",
        explanationEn: "Untested promise is not broken.",
      },
      {
        questionAr: "«تحضر فقط إذا سجلت» تعني؟",
        questionEn: '"You attend only if registered" means?',
        optionsAr: [
          "تسجيل → حضور",
          "حضور ↔ تسجيل حتمًا",
          "حضور → تسجيل",
          "لا علاقة",
        ],
        optionsEn: [
          "Register → attend",
          "Attend ↔ register necessarily",
          "Attend → register",
          "No relation",
        ],
        answer: 2,
        explanationAr: "فقط إذا ضرورة لا كفاية.",
        explanationEn: "Only-if is necessity, not sufficiency.",
      },
    ],
  },
  {
    slug: "equivalence-laws-simplification",
    titleAr:
      "قوانين التكافؤ والتبسيط ودي مورغان (Equivalence Laws & Simplification)",
    titleEn: "Equivalence Laws, Simplification, and De Morgan",
    summaryAr:
      "جبر منطقي يختصر صيغًا معقدة بلا جدول: دي مورغان وتوزيع وامتصاص ونفي مزدوج واستلزام مادي. تبسيط شرط كود ودائرة ببرهان خطوة خطوة.",
    summaryEn:
      "Logical algebra shortening complex formulas without tables: De Morgan, distribution, absorption, double negation, and material implication. Simplify code conditions and circuits with step-by-step proof.",
    duration: "95 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["جداول حقيقة وتكافؤ واستلزام من الدروس السابقة."],
    prerequisitesEn: [
      "Truth tables, equivalence, and implication from previous lessons.",
    ],
    objectivesAr: [
      "تطبيق قوانين دي مورغان على نفي مركبات.",
      "تبسيط صيغ بتوزيع وامتصاص وحياد وسيطرة.",
      "تحويل شرط وتكافؤ لروابط أساسية.",
      "تبسيط شرط كود حقيقي ببرهان تكافؤ.",
      "التحقق من تبسيط بجدول أو تعداد آلي.",
    ],
    objectivesEn: [
      "Apply De Morgan to negated compounds.",
      "Simplify with distribution, absorption, identity, domination.",
      "Convert implication and equivalence to basic connectives.",
      "Simplify a real code condition with equivalence proof.",
      "Verify simplification by table or automatic enumeration.",
    ],
    explanationAr: [
      "قوانين تكافؤ تسمح استبدال جزء صيغة بمكافئه: نفي مزدوج ¬¬P≡P، حياد P∧⊤≡P وP∨⊥≡P، سيطرة P∨⊤≡⊤ وP∧⊥≡⊥، تبادل وتجميع، توزيع P∧(Q∨R)≡(P∧Q)∨(P∧R)، امتصاص P∨(P∧Q)≡P.",
      "دي مورغان: ¬(P∧Q)≡¬P∨¬Q و¬(P∨Q)≡¬P∧¬Q؛ نفي مركب يقلب كل جزء والرابط معًا. استلزام مادي P→Q≡¬P∨Q وتكافؤ P↔Q≡(P→Q)∧(Q→P) يردان كل صيغة لنفي وعطف وفصل.",
      "تبسيط شرط كود يقلل فروعًا وأخطاء ويكشف نية: ¬(مسجل∧مالك) تصبح غير مسجل أو غير مالك أوضح في حارس مبكر. كل خطوة تبسيط قانون مسمى قابل مراجعة، لا قفزة حدسية.",
    ],
    explanationEn: [
      "Equivalence laws allow replacing part of a formula by its equivalent: double negation ¬¬P≡P, identity P∧⊤≡P and P∨⊥≡P, domination P∨⊤≡⊤ and P∧⊥≡⊥, commutativity and associativity, distribution P∧(Q∨R)≡(P∧Q)∨(P∧R), absorption P∨(P∧Q)≡P.",
      "De Morgan: ¬(P∧Q)≡¬P∨¬Q and ¬(P∨Q)≡¬P∧¬Q; negating a compound flips each part and the connective together. Material implication P→Q≡¬P∨Q and equivalence P↔Q≡(P→Q)∧(Q→P) reduce every formula to negation, conjunction, disjunction.",
      "Simplifying a code condition reduces branches and bugs and reveals intent: ¬(logged∧owner) becomes not-logged or not-owner, clearer in an early guard. Each simplification step is a named reviewable law, not an intuitive leap.",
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
            "(1) كل تركيبات P وQ. (2) نفي عطف كامل يسارًا. (3) دي مورغان: نفي كل جزء وفصل بينهما. (4) تطابق العمودين برهان قانون.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) All P and Q combinations. (2) Negated conjunction on the left. (3) De Morgan: negate each part, disjoin them. (4) Matching columns prove the law.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, not (p and q), (not p) or (not q))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "True True False False\nTrue False True True\nFalse True True True\nFalse False True True",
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
          ar: "تبسيط خطوة خطوة بقوانين مسماة",
          en: "Step-by-step simplification with named laws",
        },
        paragraphs: {
          ar: [
            "بسّط ¬(P∨¬Q)∨P: دي مورغان يعطي (¬P∧Q)∨P، توزيع فصل على عطف يعطي (¬P∨P)∧(Q∨P)، تكملة ¬P∨P تحصيل ⊤، حياد يعطي Q∨P. أربع خطوات كل بقانون، نتيجة أبسط بكثير وبرهان قابل تدقيق.",
            "استراتيجية: ادفع نفيًا للداخل بدي مورغان، حوّل شرطًا لفصل، وزّع أو امتص، احذف تحصيلًا وتناقضًا بحياد وسيطرة.",
          ],
          en: [
            "Simplify ¬(P∨¬Q)∨P: De Morgan gives (¬P∧Q)∨P, distributing disjunction over conjunction gives (¬P∨P)∧(Q∨P), complement ¬P∨P is ⊤, identity gives Q∨P. Four steps each by a law, a far simpler result with auditable proof.",
            "Strategy: push negation inward by De Morgan, convert implication to disjunction, distribute or absorb, delete tautology and contradiction by identity and domination.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, (not (p or (not q))) or p, q or p)",
          explanation: {
            ar: "تحقق آلي من تبسيط أربع خطوات بتطابق أعمدة.",
            en: "Automatic verification of four-step simplification by column match.",
          },
          expectedOutput:
            "True True True True\nTrue False True True\nFalse True True True\nFalse False False False",
        },
      },
      {
        title: {
          ar: "تبسيط شروط كود حقيقية",
          en: "Simplifying real code conditions",
        },
        paragraphs: {
          ar: [
            "حارس صلاحية ¬(مسجل∧(مالك∨مدير)) بدي مورغان متكرر: غير مسجل أو (غير مالك وغير مدير). صيغة حارس مبكر واضحة ترفض بسرعة وتشرح سبب رفض. تبسيط يغير بنية لا معنى، واختبارات حالات حدية تحرسه.",
            "أدوات تحليل ثابت تكشف شروطًا دائمة صدق أو كذب بتبسيط رمزي، فتزيل كودًا ميتًا وفحوصًا عديمة جدوى.",
          ],
          en: [
            "Permission guard ¬(logged∧(owner∨admin)) by repeated De Morgan: not logged or (not owner and not admin). A clear early-guard form rejecting fast and explaining refusal. Simplification changes structure not meaning; boundary tests guard it.",
            "Static analysis tools detect always-true or always-false conditions by symbolic simplification, removing dead code and useless checks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for logged in [True, False]:\n    for owner in [True, False]:\n        for admin in [True, False]:\n            a = not (logged and (owner or admin))\n            b = (not logged) or ((not owner) and (not admin))\n            assert a == b\nprint('equivalent in all 8 cases')",
          explanation: {
            ar: "تكافؤ حارس صلاحية مبسط مثبت بتعداد كامل.",
            en: "Simplified permission guard equivalence proven by full enumeration.",
          },
          expectedOutput: "equivalent in all 8 cases",
        },
        table: {
          title: {
            ar: "قرار: أي قانون تبسيط؟",
            en: "Decision: which simplification law?",
          },
          headers: {
            ar: ["نمط صيغة", "القانون", "النتيجة"],
            en: ["Formula pattern", "Law", "Result"],
          },
          rows: [
            {
              cellsAr: ["نفي عطف أو فصل", "دي مورغان", "نفي أجزاء وقلب رابط"],
              cellsEn: [
                "Negated conjunction or disjunction",
                "De Morgan",
                "Negate parts, flip connective",
              ],
            },
            {
              cellsAr: ["P∨(P∧Q)", "امتصاص", "P وحدها"],
              cellsEn: ["P∨(P∧Q)", "Absorption", "P alone"],
            },
            {
              cellsAr: ["شرط P→Q", "استلزام مادي", "¬P∨Q"],
              cellsEn: ["Implication P→Q", "Material implication", "¬P∨Q"],
            },
            {
              cellsAr: ["نفي مزدوج ¬¬P", "إلغاء نفي", "P"],
              cellsEn: ["Double negation ¬¬P", "Negation elimination", "P"],
            },
          ],
        },
      },
      {
        title: {
          ar: "امتصاص وتوزيع وكلفة دائرة",
          en: "Absorption, distribution, and circuit cost",
        },
        paragraphs: {
          ar: [
            "امتصاص P∨(P∧Q)≡P يحذف فرعًا زائدًا كاملًا: إن صدقت P حسم الفصل، وإن كذبت كذب العطف. في دوائر، بوابات أقل سرعة وطاقة ومساحة؛ في كود، فروع أقل اختبارًا وخطأ.",
            "توزيع قد يطيل صيغة مؤقتًا ليكشف امتصاصًا أو تكملة لاحقة؛ تبسيط بحث موجه بهدف لا تطبيق أعمى لكل قانون.",
          ],
          en: [
            "Absorption P∨(P∧Q)≡P deletes a whole redundant branch: if P holds disjunction is settled; if P fails conjunction fails. In circuits, fewer gates mean speed, energy, area; in code, fewer branches to test and err.",
            "Distribution may temporarily lengthen a formula to reveal later absorption or complement; simplification is goal-directed search, not blind law application.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, p or (p and q), p)",
          explanation: {
            ar: "امتصاص مثبت بتطابق عمودين في كل الحالات.",
            en: "Absorption proven by matching columns in all cases.",
          },
          expectedOutput:
            "True True True True\nTrue False True True\nFalse True False False\nFalse False False False",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تبسيط بلا قانون مقامرة",
            en: "Note: simplification without a law is gambling",
          },
          body: {
            ar: "كل خطوة مسماة قابلة مراجعة؛ قفزة حدسية قد تقلب معنى بصمت.",
            en: "Each named step is reviewable; an intuitive leap may silently flip meaning.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نفي أجزاء بلا قلب رابط",
          en: "Pitfall: negating parts without flipping connective",
        },
        body: {
          ar: "دي مورغان يقلب عطفًا لفصل وفصلًا لعطف حتمًا.",
          en: "De Morgan necessarily flips conjunction to disjunction and back.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توزيع عطف على عطف كجمع",
          en: "Pitfall: distributing conjunction like addition blindly",
        },
        body: {
          ar: "قوانين منطق لها صورها الدقيقة لا قياس حسابي فضفاض.",
          en: "Logic laws have exact forms, not loose arithmetic analogy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبسيط بلا تحقق",
          en: "Pitfall: simplification without verification",
        },
        body: {
          ar: "جدول أو تعداد آلي يصيد خطوة خاطئة فورًا.",
          en: "Table or automatic enumeration catches a wrong step instantly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بسّط بقوانين",
          en: "Exercise 1: simplify by laws",
        },
        prompt: {
          ar: "بسّط ¬(¬P∧Q)∨Q خطوة خطوة بقوانين مسماة ثم تحقق آليًا.",
          en: "Simplify ¬(¬P∧Q)∨Q step by step with named laws, then verify automatically.",
        },
        requirements: {
          ar: ["قانون مسمى لكل خطوة.", "تعداد كامل للتحقق."],
          en: ["Named law per step.", "Full enumeration verification."],
        },
        solution: {
          language: "python",
          code: "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, (not ((not p) and q)) or q, p or (not q) or q)",
          explanation: {
            ar: "دي مورغان يعطي P∨¬Q∨Q ثم تكملة وحياد يعطيان تحصيلًا.",
            en: "De Morgan gives P∨¬Q∨Q, then complement and identity give a tautology.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حارس كود مبسط",
          en: "Exercise 2: simplified code guard",
        },
        prompt: {
          ar: "بسّط شرط رفض ¬(عمر≥18∧موافق) لصيغة حارس مبكر واختبر حدوده.",
          en: "Simplify rejection condition ¬(age≥18∧consent) to early-guard form and test boundaries.",
        },
        requirements: {
          ar: ["دي مورغان صريح.", "حالات عمر حدية وموافقة."],
          en: ["Explicit De Morgan.", "Boundary age and consent cases."],
        },
        solution: {
          language: "python",
          code: "for age in [17, 18, 30]:\n    for consent in [True, False]:\n        print(age, consent, not (age >= 18 and consent), age < 18 or not consent)",
          explanation: {
            ar: "رفض إن قاصر أو بلا موافقة، أوضح وأسرع فحصًا.",
            en: "Reject if minor or no consent—clearer and faster to check.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دي مورغان ينفي أجزاء ويقلب رابطًا معًا.",
      "امتصاص وتوزيع وحياد يختصرون صيغًا وداوئر.",
      "شرط يرد لفصل نفي باستلزام مادي.",
      "كل تبسيط خطوات مسماة ومتحقق منها.",
    ],
    takeawaysEn: [
      "De Morgan negates parts and flips connective together.",
      "Absorption, distribution, identity shorten formulas and circuits.",
      "Implication reduces to not-or by material implication.",
      "Every simplification is named steps, verified.",
    ],
    glossary: [
      {
        term: "De Morgan's Laws",
        termAr: "قوانين دي مورغان",
        definition: {
          ar: "نفي مركب بقلب أجزاء ورابط.",
          en: "Negating compounds by flipping parts and connective.",
        },
      },
      {
        term: "Absorption",
        termAr: "امتصاص",
        definition: {
          ar: "حذف فرع زائد كP∨(P∧Q)≡P.",
          en: "Deleting redundant branch as P∨(P∧Q)≡P.",
        },
      },
      {
        term: "Distribution",
        termAr: "توزيع",
        definition: {
          ar: "نشر رابط على آخر بصور قانونية دقيقة.",
          en: "Spreading one connective over another in exact legal forms.",
        },
      },
      {
        term: "Material Implication",
        termAr: "استلزام مادي",
        definition: {
          ar: "P→Q مكافئ ¬P∨Q.",
          en: "P→Q equivalent to ¬P∨Q.",
        },
      },
      {
        term: "Equivalence Law",
        termAr: "قانون تكافؤ",
        definition: {
          ar: "استبدال صيغة بمكافئها بلا تغيير صدق.",
          en: "Replacing a formula by its equivalent without truth change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, not (p and q), (not p) or (not q))",
    quiz: [
      {
        questionAr: "¬(P∨Q) مكافئ؟",
        questionEn: "¬(P∨Q) equivalent to?",
        optionsAr: ["¬P∧¬Q", "¬P∨¬Q", "P∧Q", "¬P→Q"],
        optionsEn: ["¬P∧¬Q", "¬P∨¬Q", "P∧Q", "¬P→Q"],
        answer: 0,
        explanationAr: "دي مورغان يقلب فصلًا لعطف.",
        explanationEn: "De Morgan flips disjunction to conjunction.",
      },
      {
        questionAr: "P∨(P∧Q) تبسيطها؟",
        questionEn: "P∨(P∧Q) simplifies to?",
        optionsAr: ["Q", "P", "P∧Q", "تحصيل دائمًا"],
        optionsEn: ["Q", "P", "P∧Q", "Always tautology"],
        answer: 1,
        explanationAr: "امتصاص يحذف فرعًا زائدًا.",
        explanationEn: "Absorption deletes redundant branch.",
      },
      {
        questionAr: "P→Q بصيغة فصل؟",
        questionEn: "P→Q in disjunction form?",
        optionsAr: ["P∨Q", "¬P∧Q", "¬P∨Q", "P∧¬Q"],
        optionsEn: ["P∨Q", "¬P∧Q", "¬P∨Q", "P∧¬Q"],
        answer: 2,
        explanationAr: "استلزام مادي بجدول متطابق.",
        explanationEn: "Material implication, matching table.",
      },
      {
        questionAr: "نفي «مسجل ومالك»؟",
        questionEn: 'Negation of "logged in and owner"?',
        optionsAr: [
          "غير مسجل وغير مالك",
          "مسجل أو مالك",
          "لا شيء",
          "غير مسجل أو غير مالك",
        ],
        optionsEn: [
          "Not logged in and not owner",
          "Logged in or owner",
          "Nothing",
          "Not logged in or not owner",
        ],
        answer: 3,
        explanationAr: "دي مورغان: نفي أجزاء وقلب عطف لفصل.",
        explanationEn:
          "De Morgan: negate parts, flip conjunction to disjunction.",
      },
    ],
  },
  {
    slug: "normal-forms-sat",
    titleAr: "الصيغ الطبيعية وقابلية الإرضاء SAT (Normal Forms & SAT)",
    titleEn: "Normal Forms and Satisfiability (SAT)",
    summaryAr:
      "توحيد شكل الصيغ DNF وCNF يفتح باب فاحصات SAT التي تحل مواصفات وجدولة وتحقق عتاد بمليارات الحالات بحثًا ذكيًا. مشروع الوحدة: فاحص SAT مصغر.",
    summaryEn:
      "Standardizing formulas as DNF and CNF opens SAT solvers solving specifications, scheduling, and hardware verification over billions of cases by smart search. Unit project: a miniature SAT solver.",
    duration: "100 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["قوانين تكافؤ وتبسيط وجداول حقيقة من الدروس السابقة."],
    prerequisitesEn: [
      "Equivalence laws, simplification, and truth tables from previous lessons.",
    ],
    objectivesAr: [
      "تحويل صيغة لصيغة فصلية طبيعية DNF.",
      "تحويل صيغة لصيغة عطفية طبيعية CNF.",
      "تعريف قابلية إرضاء وعلاقتها بتحصيل وتناقض.",
      "شرح بحث SAT بقص فروع وتعلم تعارض مبسطًا.",
      "نمذجة جدولة صغيرة كمسألة SAT.",
    ],
    objectivesEn: [
      "Convert a formula to disjunctive normal form DNF.",
      "Convert a formula to conjunctive normal form CNF.",
      "Define satisfiability and its relation to tautology and contradiction.",
      "Explain SAT search with pruning and conflict learning simply.",
      "Model small scheduling as a SAT problem.",
    ],
    explanationAr: [
      "صيغة فصلية طبيعية (DNF) فصل عطفات حرفيات: كل عطف يصف حالة إرضاء كاملة، وقراءة أسطر صدق جدول حقيقة تعطيها مباشرة. صيغة عطفية طبيعية (CNF) عطف فصول (Clauses): كل فصل قيد يجب إرضاؤه، وهي لغة فاحصات SAT القياسية.",
      "قابلية إرضاء (Satisfiability) وجود تقييم واحد يصدق الصيغة. تحصيل حاصل قابل إرضاء دائمًا، وتناقض غير قابل أبدًا، وعارضة قابلة بشروط. فحص لزوم نتيجة يرد لعدم إرضاء مقدمات ونفي نتيجة، فSAT آلة حسم عامة لمنطق قضايا.",
      "SAT نظريًا NP-كاملة: لا خوارزمية سريعة معروفة لكل الحالات، لكن فاحصات حديثة ببحث وانتشار وحدة وتعلم تعارض تحل ملايين متغيرات واقعية في تحقق عتاد وجدولة ومواصفات. بنية مسائل واقعية ألطف من أسوأ حالة نظرية.",
    ],
    explanationEn: [
      "Disjunctive normal form (DNF) is a disjunction of literal conjunctions: each conjunction describes a full satisfying case, read directly from truth-table true rows. Conjunctive normal form (CNF) is a conjunction of clauses: each clause a constraint to satisfy, the standard language of SAT solvers.",
      "Satisfiability is existence of one valuation making the formula true. A tautology is always satisfiable, a contradiction never, a contingency conditionally. Checking entailment reduces to unsatisfiability of premises plus negated conclusion, so SAT is a general decision machine for propositional logic.",
      "SAT is theoretically NP-complete: no known fast algorithm for all cases, yet modern solvers with search, unit propagation, and conflict learning solve millions of real variables in hardware verification, scheduling, and specifications. Real problem structure is kinder than worst-case theory.",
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
            "(1) قائمة حلول فارغة تبدأ. (2) جرّب كل تقييمات P وQ. (3) صيغة CNF بقيدين يجب إرضاؤهما معًا. (4) اجمع كل تقييم مرضٍ. (5) اطبع الحلول: قابلية إرضاء مثبتة بوجودها.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Empty solutions list to start. (2) Try all P and Q valuations. (3) CNF formula with two clauses both to satisfy. (4) Collect every satisfying valuation. (5) Print solutions: satisfiability proven by existence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "solutions = []\nfor p in [True, False]:\n    for q in [True, False]:\n        if (p or q) and (not p or q):\n            solutions.append((p, q))\nprint('satisfying assignments:', solutions)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "satisfying assignments: [(True, True), (False, True)]",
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
          ar: "DNF من أسطر صدق وCNF من قيود",
          en: "DNF from true rows, CNF from constraints",
        },
        paragraphs: {
          ar: [
            "كل سطر صدق عطف حرفيات بقيمه: P صادقة وQ كاذبة تعطي P∧¬Q، وفصل عطفات الأسطر صيغة مكافئة. CNF تقلب نظرًا: كل سطر كذب فصل يمنعه، أو توزيع فصل على عطف يحول صيغًا عامة لقيود.",
            "تحويل CNF بتوزيع ساذج قد ينفجر حجمًا أسيًا؛ تحويل تسيتين (Tseitin) يضيف متغيرات مساعدة فيحفظ قابلية إرضاء بحجم خطي، حيلة فاحصات أساسية.",
          ],
          en: [
            "Each true row is a literal conjunction of its values: P true Q false gives P∧¬Q; disjoining row conjunctions yields an equivalent formula. CNF flips view: each false row is a clause forbidding it, or distributing disjunction over conjunction converts general formulas to constraints.",
            "Naive CNF conversion by distribution can explode exponentially; Tseitin transformation adds auxiliary variables preserving satisfiability in linear size—a core solver trick.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "rows = [(True, False), (True, True)]\ndnf_terms = []\nfor p, q in rows:\n    dnf_terms.append(('P' if p else 'notP') + ' and ' + ('Q' if q else 'notQ'))\nprint(' or '.join('(' + t + ')' for t in dnf_terms))",
          explanation: {
            ar: "بناء DNF من أسطر صدق جدول حقيقة.",
            en: "Building DNF from truth-table true rows.",
          },
          expectedOutput: "(P and notQ) or (P and Q)",
        },
      },
      {
        title: {
          ar: "بحث SAT ذكي بلا تعداد أعمى",
          en: "Smart SAT search without blind enumeration",
        },
        paragraphs: {
          ar: [
            "فاحص SAT يختار متغيرًا ويفرض قيمة وينشر وحدة: فصل بقي حرفي واحد غير محسوم يجبر قيمته، وسلاسل إجبار قد تحسم كثيرًا أو تصطدم بتعارض فيتراجع ويتعلم قيدًا يمنع تكرار الفشل. بحث موجه ببنية قيود لا تعداد أعمى.",
            "نتيجة غير قابلة إرضاء برهان استحالة مواصفة أو لزوم نتيجة، وقابلة إرضاء نموذج ملموس يفحص وينفذ. كلتاهما معلومة هندسية ثمينة.",
          ],
          en: [
            "A SAT solver picks a variable, assigns a value, and unit-propagates: a clause with one undecided literal forces its value; forcing chains may settle much or hit conflict, backtracking and learning a clause preventing repeated failure. Constraint-guided search, not blind enumeration.",
            "An unsatisfiable result proves specification impossibility or entailment; a satisfiable one gives a concrete model to inspect and execute. Both are precious engineering information.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "clauses = [[('P', True), ('Q', True)], [('P', False), ('Q', True)]]\nassignment = {'P': True}\nprint('P=True forces Q=True by second clause unit propagation')\nprint('clauses:', clauses)",
          explanation: {
            ar: "انتشار وحدة يجبر قيمة متغير من قيد شبه محسوم.",
            en: "Unit propagation forcing a variable from a nearly settled clause.",
          },
          expectedOutput:
            "P=True forces Q=True by second clause unit propagation\nclauses: [[('P', True), ('Q', True)], [('P', False), ('Q', True)]]",
        },
        table: {
          title: {
            ar: "قرار: أي صيغة طبيعية؟",
            en: "Decision: which normal form?",
          },
          headers: {
            ar: ["الهدف", "الصيغة", "لماذا"],
            en: ["Goal", "Form", "Why"],
          },
          rows: [
            {
              cellsAr: ["عرض حالات إرضاء", "DNF", "كل عطف حالة حل كاملة"],
              cellsEn: [
                "Showing satisfying cases",
                "DNF",
                "Each conjunction a full solution case",
              ],
            },
            {
              cellsAr: ["فحص SAT وقيود", "CNF", "كل فصل قيد يجب إرضاؤه"],
              cellsEn: [
                "SAT checking and constraints",
                "CNF",
                "Each clause a constraint to satisfy",
              ],
            },
            {
              cellsAr: [
                "إثبات لزوم",
                "عدم إرضاء مقدمات ونفي نتيجة",
                "SAT يحسم بلا نموذج مضاد",
              ],
              cellsEn: [
                "Proving entailment",
                "Unsatisfiability of premises plus negated conclusion",
                "SAT decides with no counterexample model",
              ],
            },
            {
              cellsAr: [
                "تحويل حجم كبير",
                "تسيتين بمتغيرات مساعدة",
                "حجم خطي يحفظ إرضاء",
              ],
              cellsEn: [
                "Large conversion",
                "Tseitin auxiliary variables",
                "Linear size preserving satisfiability",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نمذجة جدولة ومواصفات كSAT",
          en: "Modeling scheduling and specifications as SAT",
        },
        paragraphs: {
          ar: [
            "جدولة مهام بموارد محدودة: متغير لكل مهمة ووقت، قيود عدم تداخل وسبق وموارد فصول CNF، وفاحص يجد جدولًا أو يثبت استحالة. تحقق عتاد: دائرة وخاصية أمان تنفى وتفحص قابلية إرضاء؛ نموذج مضاد مسار خطأ ملموس.",
            "نمذجة جيدة متغيرات واضحة وقيود كاملة وفحص نموذج راجع لمعنى واقعي. فاحص قوي بنمذجة ناقصة يعطي حلًا صحيحًا لمسألة خاطئة.",
          ],
          en: [
            "Scheduling tasks with limited resources: a variable per task and time, non-overlap, precedence, and resource constraints as CNF clauses; solver finds a schedule or proves impossibility. Hardware verification: circuit plus negated safety property checked for satisfiability; a model is a concrete error trace.",
            "Good modeling means clear variables, complete constraints, and checking the returned model against real meaning. A strong solver with incomplete modeling gives a correct solution to the wrong problem.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for a_morning in [True, False]:\n    for b_morning in [True, False]:\n        if a_morning != b_morning:\n            print('schedule A morning', a_morning, 'B morning', b_morning)",
          explanation: {
            ar: "مهمتان ووقت واحد مشترك: قيد اختلاف يجد جدولين.",
            en: "Two tasks one shared slot: inequality constraint finds two schedules.",
          },
          expectedOutput:
            "schedule A morning True B morning False\nschedule A morning False B morning True",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: NP-كاملة لا تعني مستحيلة عمليًا",
            en: "Note: NP-complete does not mean practically impossible",
          },
          body: {
            ar: "أسوأ حالة نظرية قاسية وبنية واقعية غالبًا قابلة حل بفاحصات حديثة.",
            en: "Worst-case theory is hard; real structure is often solvable by modern solvers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط DNF وCNF",
          en: "Pitfall: confusing DNF and CNF",
        },
        body: {
          ar: "DNF فصل عطفات وCNF عطف فصول، عكس بعضهما.",
          en: "DNF disjoins conjunctions; CNF conjoins clauses—opposites.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قابل إرضاء يعني تحصيلًا",
          en: "Pitfall: satisfiable means tautology",
        },
        body: {
          ar: "تقييم مرضٍ واحد يكفي إرضاء ولا يعمم كل الحالات.",
          en: "One satisfying valuation suffices, not all cases.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نمذجة ناقصة قيود",
          en: "Pitfall: modeling with missing constraints",
        },
        body: {
          ar: "حل فاحص صحيح لمسألة خاطئة لا قيمة له.",
          en: "A solver's correct solution to the wrong problem is worthless.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مشروع الوحدة فاحص SAT مصغر",
          en: "Exercise 1: unit project miniature SAT solver",
        },
        prompt: {
          ar: "ابنِ فاحص SAT تعداديًا لصيغ CNF بثلاثة متغيرات يعيد نموذجًا أو يثبت عدم إرضاء، واختبر صيغتين.",
          en: "Build an enumerative SAT solver for 3-variable CNF returning a model or proving unsatisfiability; test two formulas.",
        },
        requirements: {
          ar: ["فصول كقوائم حرفيات موقعة.", "نموذج أو حكم عدم إرضاء صريح."],
          en: [
            "Clauses as signed literal lists.",
            "Explicit model or unsatisfiable verdict.",
          ],
        },
        solution: {
          language: "python",
          code: "import itertools\ndef sat(clauses, variables):\n    for values in itertools.product([True, False], repeat=len(variables)):\n        a = dict(zip(variables, values))\n        if all(any(a[v] == sign for v, sign in clause) for clause in clauses):\n            return a\n    return None\nprint(sat([[('P', True), ('Q', True)], [('P', False)]], ['P', 'Q']))\nprint(sat([[('P', True)], [('P', False)]], ['P']))",
          explanation: {
            ar: "فاحص مصغر يعيد نموذجًا أو عدم إرضاء مثبتًا بتعداد.",
            en: "Miniature solver returning a model or enumeration-proven unsatisfiability.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نمذجة جدولة",
          en: "Exercise 2: scheduling model",
        },
        prompt: {
          ar: "نمذج ثلاث مهام ووقتين بلا مهمتين في وقت واحد وافحص قابلية إرضاء وفسّر النتيجة.",
          en: "Model three tasks and two slots with no two tasks per slot; check satisfiability and interpret.",
        },
        requirements: {
          ar: ["متغير وقت لكل مهمة.", "تفسير استحالة بحجة عدّ."],
          en: [
            "Time variable per task.",
            "Interpret impossibility by counting argument.",
          ],
        },
        solution: {
          language: "python",
          code: "import itertools\nsols = [s for s in itertools.product([0, 1], repeat=3) if len(set(s)) == 3]\nprint('solutions:', sols)\nprint('3 tasks, 2 slots, all distinct: impossible by pigeonhole')",
          explanation: {
            ar: "مبدأ حمامة يفسر عدم إرضاء بلا بحث طويل.",
            en: "Pigeonhole principle explains unsatisfiability without long search.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DNF حالات حل وCNF قيود فاحص SAT.",
      "إرضاء وجود تقييم واحد يصدق الصيغة.",
      "لزوم عدم إرضاء مقدمات ونفي نتيجة.",
      "فاحصات حديثة تحل واقعيًا رغم NP-كمال.",
    ],
    takeawaysEn: [
      "DNF is solution cases; CNF is SAT-solver constraints.",
      "Satisfiability is one valuation making the formula true.",
      "Entailment is unsatisfiability of premises plus negated conclusion.",
      "Modern solvers solve real cases despite NP-completeness.",
    ],
    glossary: [
      {
        term: "DNF",
        termAr: "صيغة فصلية طبيعية",
        definition: {
          ar: "فصل عطفات حرفيات تصف حالات إرضاء.",
          en: "Disjunction of literal conjunctions describing satisfying cases.",
        },
      },
      {
        term: "CNF",
        termAr: "صيغة عطفية طبيعية",
        definition: {
          ar: "عطف فصول قيود لفاحصات SAT.",
          en: "Conjunction of constraint clauses for SAT solvers.",
        },
      },
      {
        term: "Satisfiability",
        termAr: "قابلية إرضاء",
        definition: {
          ar: "وجود تقييم يصدق الصيغة.",
          en: "Existence of a valuation making formula true.",
        },
      },
      {
        term: "Clause",
        termAr: "فصل قيد",
        definition: {
          ar: "فصل حرفيات في CNF يجب إرضاؤه.",
          en: "Disjunction of literals in CNF to satisfy.",
        },
      },
      {
        term: "Unit Propagation",
        termAr: "انتشار وحدة",
        definition: {
          ar: "إجبار حرفي وحيد متبقٍ في فصل.",
          en: "Forcing the sole remaining literal in a clause.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "solutions = []\nfor p in [True, False]:\n    for q in [True, False]:\n        if (p or q) and (not p or q):\n            solutions.append((p, q))\nprint('satisfying assignments:', solutions)",
    quiz: [
      {
        questionAr: "CNF بنيتها؟",
        questionEn: "CNF structure?",
        optionsAr: ["فصل عطفات", "عطف فصول حرفيات", "نفي فقط", "شرط واحد"],
        optionsEn: [
          "Disjunction of conjunctions",
          "Conjunction of literal clauses",
          "Negation only",
          "One implication",
        ],
        answer: 1,
        explanationAr: "كل فصل قيد يجب إرضاؤه معًا.",
        explanationEn: "Each clause is a constraint to satisfy together.",
      },
      {
        questionAr: "صيغة قابلة إرضاء تعني؟",
        questionEn: "Satisfiable formula means?",
        optionsAr: [
          "صادقة كل التقييمات",
          "كاذبة كل التقييمات",
          "يوجد تقييم واحد على الأقل يصدقها",
          "بلا متغيرات",
        ],
        optionsEn: [
          "True in all valuations",
          "False in all valuations",
          "At least one valuation makes it true",
          "No variables",
        ],
        answer: 2,
        explanationAr: "وجود نموذج واحد يكفي.",
        explanationEn: "One model suffices.",
      },
      {
        questionAr: "إثبات لزوم بSAT يكون؟",
        questionEn: "Proving entailment by SAT is?",
        optionsAr: [
          "إرضاء نتيجة وحدها",
          "حذف مقدمات",
          "تعداد بلا قيود",
          "عدم إرضاء مقدمات ونفي نتيجة",
        ],
        optionsEn: [
          "Satisfying conclusion alone",
          "Deleting premises",
          "Unconstrained enumeration",
          "Unsatisfiability of premises plus negated conclusion",
        ],
        answer: 3,
        explanationAr: "لا نموذج مضاد يعني لزومًا.",
        explanationEn: "No counterexample model means entailment.",
      },
      {
        questionAr: "انتشار وحدة يفعل؟",
        questionEn: "Unit propagation does?",
        optionsAr: [
          "يجبر قيمة حرفي وحيد متبقٍ في فصل",
          "يحذف كل القيود",
          "يضاعف متغيرات",
          "يوقف فاحصًا",
        ],
        optionsEn: [
          "Forces the sole remaining literal in a clause",
          "Deletes all constraints",
          "Doubles variables",
          "Stops solver",
        ],
        answer: 0,
        explanationAr: "سلاسل إجبار تحسم وتصطدم بتعارض مبكرًا.",
        explanationEn: "Forcing chains settle and hit conflict early.",
      },
    ],
  },
];
