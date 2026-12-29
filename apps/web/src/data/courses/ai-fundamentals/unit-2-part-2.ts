import type { CourseLesson } from "@/data/course-types";

export const aiUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "propositional-logic",
    titleAr:
      "منطق القضايا (Propositional Logic): تركيب ودلالة وجداول صدق (Truth Tables) ونماذج (Models)",
    titleEn: "Propositional logic: syntax, semantics, truth tables, and models",
    summaryAr:
      "من البحث إلى المعرفة: قضايا صدق أو كذب، وروابط نفي واقتران وانفصال واستلزام وتكافؤ. جدول الصدق يعرّف المعنى، والنموذج تعيين يجعل الجملة صادقة، والاستلزام المنطقي قلب كل استدلال قادم.",
    summaryEn:
      "From search to knowledge: propositions true or false, connectives negation, conjunction, disjunction, implication, equivalence. Truth tables define meaning, a model is an assignment making a sentence true, and logical entailment is the heart of all coming inference.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "درس الوكلاء: معرفة واستدلال كعائلة ثانية.",
      "Python: قيم منطقية وحلقات.",
    ],
    prerequisitesEn: [
      "Agents lesson: knowledge and reasoning as second family.",
      "Python: booleans and loops.",
    ],
    objectivesAr: [
      "بناء جمل قضايا بروابط خمسة وقراءة معناها.",
      "حساب جداول صدق لأي جملة مركبة.",
      "التمييز بين صدق في نموذج وصلاحية عامة وقابلية إشباع.",
      "تعريف الاستلزام المنطقي بكل النماذج.",
      "نمذجة عالم وومبوس مصغر بقضايا وقواعد.",
    ],
    objectivesEn: [
      "Build propositional sentences with five connectives and read their meaning.",
      "Compute truth tables for any compound sentence.",
      "Distinguish truth in a model, validity, and satisfiability.",
      "Define logical entailment over all models.",
      "Model a miniature Wumpus world with propositions and rules.",
    ],
    explanationAr: [
      "لماذا منطق؟ لأن البحث يفترض عالمًا معلومًا، لكن وكيلًا ذكيًا يستنتج ما لم يره: إن كان هناك تيار هواء فحفرة مجاورة. المنطق لغة تمثيل معرفة واستدلال مضمون الصحة، لا تخمين.",
      "القضية (Proposition) جملة صدق أو كذب: P تعني «حفرة في (1,2)». الروابط: نفي ¬، اقتران ∧ (و)، انفصال ∨ (أو)، استلزام ⇒ (إذا...فإن)، تكافؤ ⇔. التركيب يبني جملًا مركبة، والدلالة تعرّف صدقها بجدول صدق.",
      "النموذج (Model) تعيين صدق لكل رمز. جملة صالحة (Valid) صادقة في كل النماذج كـP∨¬P، وقابلة إشباع (Satisfiable) صادقة في نموذج واحد على الأقل، ومتناقضة في لا نموذج. الاستلزام KB ⊨ α يعني كل نموذج يجعل قاعدة المعرفة صادقة يجعل α صادقة حتمًا.",
      "فخ الاستلزام الشهير: P⇒Q صادقة تلقائيًا إن كذبت P، فهي وعد لا يختبر إلا عند تحقق شرطه. فهم هذا يمنع أخطاء قواعد كثيرة في الأنظمة الخبيرة القادمة.",
    ],
    explanationEn: [
      "Why logic? Because search assumes a known world, but an intelligent agent infers what it has not seen: if there is a breeze, a pit is adjacent. Logic is a language for representing knowledge and reasoning with guaranteed correctness, not guessing.",
      "A proposition is a true-or-false sentence: P means 'pit in (1,2)'. Connectives: negation ¬, conjunction ∧ (and), disjunction ∨ (or), implication ⇒ (if...then), equivalence ⇔. Syntax builds compound sentences; semantics defines their truth by truth table.",
      "A model assigns truth to every symbol. A sentence is valid if true in all models like P∨¬P, satisfiable if true in at least one, contradictory in none. Entailment KB ⊨ α means every model making the knowledge base true necessarily makes α true.",
      "The famous implication trap: P⇒Q is automatically true if P is false—a promise tested only when its condition holds. Understanding this prevents many rule errors in coming expert systems.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — جدول صدق الاستلزام",
          en: "Start here: easy example first—implication truth table",
        },
        paragraphs: {
          ar: [
            "اطبع جدول صدق P⇒Q كاملًا وتأمل السطرين المفاجئين حين تكذب P. غيّر الرابط إلى اقتران وقارن.",
            "هذا الجدول الصغير أساس كل استدلال منطقي قادم.",
          ],
          en: [
            "Print the full P⇒Q truth table and contemplate the two surprising rows when P is false. Change connective to conjunction and compare.",
            "This small table underlies all coming logical inference.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("P Q | P=>Q")\nfor P in [False, True]:\n    for Q in [False, True]:\n        print(P, Q, "|", (not P) or Q)',
          explanation: {
            ar: "(1) ترويسة الجدول. (2-3) كل تعيينات P وQ الأربعة. (4) الاستلزام يكافئ ¬P∨Q وطباعة كل سطر: كاذب فقط حين تصدق P وتكذب Q.",
            en: "(1) Table header. (2-3) All four assignments of P and Q. (4) Implication equals ¬P∨Q; print each row: false only when P true and Q false.",
          },
          expectedOutput:
            "P Q | P=>Q\nFalse False | True\nFalse True | True\nTrue False | False\nTrue True | True",
        },
      },
      {
        title: {
          ar: "فحص استلزام بجدول صدق شامل",
          en: "Checking entailment by exhaustive truth table",
        },
        paragraphs: {
          ar: [
            "قاعدة معرفة: مطر ⇒ مبتل، ومطر. هل تستلزم مبتل؟ افحص كل النماذج: كل نموذج يصدّق القاعدة يصدّق النتيجة.",
            "شامل لكنه أسّي بعدد الرموز؛ الدرس التالي أذكى.",
          ],
          en: [
            "Knowledge base: Rain ⇒ Wet, and Rain. Does it entail Wet? Check all models: every model satisfying the KB satisfies the conclusion.",
            "Exhaustive but exponential in symbols; next lesson is smarter.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def entails(kb, alpha, symbols):\n    for mask in range(2 ** len(symbols)):\n        model = {s: bool(mask >> i & 1) for i, s in enumerate(symbols)}\n        if kb(model) and not alpha(model):\n            return False\n    return True\n\nkb = lambda m: ((not m["Rain"]) or m["Wet"]) and m["Rain"]\nalpha = lambda m: m["Wet"]\nprint("KB entails Wet:", entails(kb, alpha, ["Rain", "Wet"]))',
          explanation: {
            ar: "(1) دالة فحص استلزام. (2) كل النماذج بعدد 2 أس الرموز. (3) بناء نموذج من بتات العدد. (4-5) نموذج يصدّق القاعدة ويكذّب النتيجة ينفي الاستلزام. (6) وإلا الاستلزام قائم. (8-9) قاعدة مطر ونتيجة مبتل. (10) طباعة أن الاستلزام صحيح.",
            en: "(1) Entailment check function. (2) All models, 2 to the symbols. (3) Build model from bits. (4-5) A model satisfying KB but not conclusion refutes entailment. (6) Otherwise entailment holds. (8-9) Rain KB and Wet conclusion. (10) Print entailment true.",
          },
          expectedOutput: "KB entails Wet: True",
        },
        table: {
          title: {
            ar: "جدول قرار: أي رابط يعبر عن قصدي؟",
            en: "Decision table: which connective expresses my intent?",
          },
          headers: {
            ar: ["القصد", "الرابط", "مثال"],
            en: ["Intent", "Connective", "Example"],
          },
          rows: [
            {
              cellsAr: ["شرط يكفي لنتيجة", "استلزام ⇒", "مطر ⇒ مبتل"],
              cellsEn: [
                "Condition sufficient for result",
                "Implication ⇒",
                "Rain ⇒ Wet",
              ],
            },
            {
              cellsAr: ["شرط لازم وكافٍ معًا", "تكافؤ ⇔", "تيار ⇔ حفرة مجاورة"],
              cellsEn: [
                "Necessary and sufficient",
                "Equivalence ⇔",
                "Breeze ⇔ adjacent pit",
              ],
            },
            {
              cellsAr: ["كلاهما معًا", "اقتران ∧", "آمن ∧ قريب"],
              cellsEn: ["Both together", "Conjunction ∧", "Safe ∧ near"],
            },
            {
              cellsAr: ["واحد على الأقل", "انفصال ∨", "حفرة ∨ وومبوس"],
              cellsEn: ["At least one", "Disjunction ∨", "Pit ∨ Wumpus"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الاستلزام ليس سببية ولا اتجاهين",
            en: "Warning: implication is neither causation nor bidirectional",
          },
          body: {
            ar: "مطر ⇒ مبتل لا تعني مبتل ⇒ مطر؛ رشاش يبلل أيضًا. عكس الاستلزام أشهر خطأ منطقي في قواعد الأنظمة.",
            en: "Rain ⇒ Wet does not mean Wet ⇒ Rain; a sprinkler also wets. Converse error is the most famous logic mistake in rule systems.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عكس الاستلزام",
          en: "Mistake: converse of implication",
        },
        body: {
          ar: "من مبتل استنتاج مطر مغالطة؛ أسباب أخرى ممكنة.",
          en: "From wet concluding rain is a fallacy; other causes exist.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نفي المقدم",
          en: "Mistake: denying the antecedent",
        },
        body: {
          ar: "لا مطر لا يعني لا بلل؛ الرشاش موجود.",
          en: "No rain does not mean no wet; sprinkler exists.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدول صدق لرموز كثيرة",
          en: "Mistake: truth table for many symbols",
        },
        body: {
          ar: "2^n نموذج ينفجر؛ استدلال ذكي لازم.",
          en: "2^n models explode; smart inference needed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صلاحية وقابلية إشباع",
          en: "Exercise: validity and satisfiability",
        },
        prompt: {
          ar: "صنّف P∨¬P وP∧¬P وP⇒Q بفحص كل النماذج برمجيًا.",
          en: "Classify P∨¬P, P∧¬P, and P⇒Q by checking all models programmatically.",
        },
        requirements: {
          ar: ["تعريف كل تصنيف بنتيجة الفحص."],
          en: ["Define each class by check result."],
        },
        hint: {
          ar: "كل النماذج، بعضها، لا شيء.",
          en: "All models, some, none.",
        },
        solution: {
          language: "python",
          code: 'def classify(f, symbols):\n    vals=[]\n    for mask in range(2**len(symbols)):\n        m={s: bool(mask>>i&1) for i,s in enumerate(symbols)}\n        vals.append(f(m))\n    return "valid" if all(vals) else "satisfiable" if any(vals) else "contradiction"\nprint(classify(lambda m: m["P"] or not m["P"], ["P"]))\nprint(classify(lambda m: m["P"] and not m["P"], ["P"]))\nprint(classify(lambda m: (not m["P"]) or m["Q"], ["P","Q"]))',
          explanation: {
            ar: "صالحة ومتناقضة وقابلة إشباع على الترتيب.",
            en: "Valid, contradiction, satisfiable respectively.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نمذجة وومبوس مصغر",
          en: "Exercise: miniature Wumpus modeling",
        },
        prompt: {
          ar: "تيار في (1,1) يعني حفرة في (1,2) أو (2,1)، ولا تيار في (2,1) يعني أمان جيرانها. استنتج أمان (1,2) أو خطره بجدول صدق.",
          en: "Breeze at (1,1) means pit at (1,2) or (2,1); no breeze at (2,1) means its neighbors safe. Infer (1,2) safety or danger by truth table.",
        },
        requirements: {
          ar: ["رموز P12 وP21 وB11 وB21."],
          en: ["Symbols P12, P21, B11, B21."],
        },
        hint: {
          ar: "ابنِ KB ثم افحص استلزام ¬P12.",
          en: "Build KB then check entailment of ¬P12.",
        },
        solution: {
          language: "python",
          code: 'symbols=["P12","P21","B11","B21"]\ndef kb(m):\n    return (m["B11"]==(m["P12"] or m["P21"])) and m["B11"] and (not m["B21"]) and (not m["P12"] or True)\n# B21 false and P12 neighbor of (2,1) would force breeze; encode directly:\ndef kb2(m):\n    return m["B11"] and (m["P12"] or m["P21"]) and (not m["B21"]) and ((not m["P12"]) if not m["B21"] else True)\nmodels=[{s: bool(mask>>i&1) for i,s in enumerate(symbols)} for mask in range(16)]\ngood=[m for m in models if kb2(m)]\nprint("models:", len(good), "P12 always false:", all(not m["P12"] for m in good))',
          explanation: {
            ar: "غياب التيار يجعل (1,2) آمنة في كل نموذج.",
            en: "No breeze makes (1,2) safe in every model.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قضية صدق أو كذب وروابط خمسة تبني المعرفة.",
      "النموذج تعيين والاستلزام صدق في كل نماذج القاعدة.",
      "صالحة دائمًا وقابلة إشباع أحيانًا ومتناقضة أبدًا.",
      "الاستلزام وعد لا يعكس ولا ينفي مقدمه.",
      "جدول الصدق شامل لكنه أسّي بالرموز.",
    ],
    takeawaysEn: [
      "Proposition is true/false; five connectives build knowledge.",
      "Model is an assignment; entailment is truth in all KB models.",
      "Valid always, satisfiable sometimes, contradiction never.",
      "Implication is a promise: no converse, no denying antecedent.",
      "Truth tables are exhaustive but exponential in symbols.",
    ],
    glossary: [
      {
        term: "Proposition",
        definition: {
          ar: "قضية صدق أو كذب.",
          en: "True-or-false sentence.",
        },
      },
      {
        term: "Model",
        definition: {
          ar: "نموذج: تعيين صدق لكل رمز.",
          en: "Truth assignment to every symbol.",
        },
      },
      {
        term: "Entailment",
        definition: {
          ar: "استلزام: صدق في كل نماذج القاعدة.",
          en: "Truth in all KB models.",
        },
      },
      {
        term: "Valid",
        definition: {
          ar: "صالحة صادقة في كل النماذج.",
          en: "True in all models.",
        },
      },
      {
        term: "Satisfiable",
        definition: {
          ar: "قابلة إشباع صادقة في نموذج على الأقل.",
          en: "True in at least one model.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'print("P Q | P=>Q")\nfor P in [False, True]:\n    for Q in [False, True]:\n        print(P, Q, "|", (not P) or Q)',
    quiz: [
      {
        questionAr: "الأرض مبتلة والقاعدة مطر⇒مبتل. استنتاج مطر؟",
        questionEn: "Ground is wet; rule Rain⇒Wet. Conclude rain?",
        optionsAr: [
          "صحيح حتمًا",
          "صحيح غالبًا منطقيًا",
          "استلزام كامل",
          "مغالطة عكس الاستلزام؛ أسباب أخرى تبلل",
        ],
        optionsEn: [
          "Certainly correct",
          "Logically usually correct",
          "Full entailment",
          "Converse fallacy; other causes wet",
        ],
        answer: 3,
        explanationAr: "النتيجة لا تثبت الشرط.",
        explanationEn: "Conclusion does not prove condition.",
      },
      {
        questionAr: "P⇒Q مع P كاذبة وQ كاذبة. قيمة الجملة؟",
        questionEn: "P⇒Q with P false, Q false. Sentence value?",
        optionsAr: ["صادقة: وعد لم يختبر", "كاذبة", "مجهولة", "متناقضة"],
        optionsEn: [
          "True: untested promise",
          "False",
          "Unknown",
          "Contradiction",
        ],
        answer: 0,
        explanationAr: "الاستلزام يكذب فقط بمقدم صادق وتالٍ كاذب.",
        explanationEn:
          "Implication false only with true antecedent, false consequent.",
      },
      {
        questionAr: "KB تستلزم α تعني؟",
        questionEn: "KB entails α means?",
        optionsAr: [
          "α صادقة في نموذج واحد",
          "كل نموذج يصدّق KB يصدّق α حتمًا",
          "KB صادقة دائمًا",
          "α أبسط من KB",
        ],
        optionsEn: [
          "α true in one model",
          "Every model satisfying KB necessarily satisfies α",
          "KB always true",
          "α simpler than KB",
        ],
        answer: 1,
        explanationAr: "الاستلزام شمول كل النماذج.",
        explanationEn: "Entailment is over all models.",
      },
      {
        questionAr: "30 رمزًا وفحص استلزام بجدول صدق. المشكلة؟",
        questionEn: "30 symbols, entailment by truth table. Problem?",
        optionsAr: [
          "لا مشكلة",
          "رموز قليلة",
          "مليار نموذج تقريبًا؛ انفجار أسّي",
          "جدول صغير",
        ],
        optionsEn: [
          "No problem",
          "Few symbols",
          "About a billion models; exponential explosion",
          "Small table",
        ],
        answer: 2,
        explanationAr: "2^30 لا يفحص عمليًا.",
        explanationEn: "2^30 is not practically checkable.",
      },
    ],
  },
  {
    slug: "propositional-inference-resolution",
    titleAr:
      "الاستدلال القضايا (Propositional Inference): حلّ (Resolution) وسلاسل أمامية وخلفية (Forward/Backward Chaining)",
    titleEn:
      "Propositional inference: resolution, forward chaining, and backward chaining",
    summaryAr:
      "بدل فحص مليار نموذج: قواعد استدلال سليمة تشتق النتائج خطوة خطوة. Modus Ponens وسلاسل أمامية من الحقائق وخلفية من الهدف، وحلّ بالتناقض كامل لأي استلزام قضايا.",
    summaryEn:
      "Instead of checking a billion models: sound inference rules derive conclusions step by step. Modus ponens, forward chaining from facts, backward chaining from the goal, and resolution by contradiction complete for any propositional entailment.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "الدرس السابق: قضايا واستلزام ونماذج.",
      "Python: مجموعات وقوائم.",
    ],
    prerequisitesEn: [
      "Previous lesson: propositions, entailment, models.",
      "Python: sets and lists.",
    ],
    objectivesAr: [
      "تطبيق Modus Ponens وModus Tollens بلا مغالطات.",
      "تنفيذ سلسلة أمامية من حقائق إلى كل النتائج.",
      "تنفيذ سلسلة خلفية من هدف إلى حقائق داعمة.",
      "تحويل جمل إلى صورة عادية اقترانية وحلّ بالتناقض.",
      "اختيار اتجاه استدلال بحسب حجم القاعدة والهدف.",
    ],
    objectivesEn: [
      "Apply modus ponens and modus tollens without fallacies.",
      "Implement forward chaining from facts to all conclusions.",
      "Implement backward chaining from goal to supporting facts.",
      "Convert sentences to conjunctive normal form and resolve by contradiction.",
      "Choose inference direction by KB size and goal.",
    ],
    explanationAr: [
      "لماذا قواعد اشتقاق؟ لأن فحص النماذج أسّي، بينما خطوة Modus Ponens واحدة: من P وP⇒Q اشتق Q، سليمة دائمًا ورخيصة. الاستدلال السليم (Sound) لا يشتق كاذبًا من صادق، والكامل (Complete) يشتق كل مستلزَم.",
      "السلسلة الأمامية (Forward Chaining) تبدأ بالحقائق وتطبق القواعد حتى تشبع: مثالية حين تريد كل النتائج أو تصل حقائق جديدة تباعًا كمراقبة حساسات. الخلفية (Backward Chaining) تبدأ بالهدف وتسأل ما يثبته رجوعًا للحقائق: مثالية لسؤال واحد في قاعدة ضخمة كتشخيص محدد.",
      "الحلّ (Resolution) قاعدة وحيدة كاملة: من (A∨B) و(¬B∨C) اشتق (A∨C). لإثبات KB⊨α أضف ¬α واشتقق تناقضًا فارغًا. يتطلب تحويلًا لصورة عادية اقترانية CNF: اقتران انفصالات حرفية.",
      "حدود: منطق القضايا لا يعبر عن «كل إنسان فانٍ» بلا رموز لكل فرد. هذا القصور يقودنا لمنطق أول بمتغيرات ومكممات في الدرس التالي.",
    ],
    explanationEn: [
      "Why derivation rules? Because model checking is exponential, while one modus ponens step—from P and P⇒Q derive Q—is always sound and cheap. Sound inference never derives false from true; complete inference derives everything entailed.",
      "Forward chaining starts from facts applying rules until saturation: ideal when you want all conclusions or facts stream in like sensor monitoring. Backward chaining starts from the goal asking what proves it back to facts: ideal for one question in a huge KB like a specific diagnosis.",
      "Resolution is a single complete rule: from (A∨B) and (¬B∨C) derive (A∨C). To prove KB⊨α, add ¬α and derive the empty contradiction. It requires conversion to conjunctive normal form CNF: conjunction of literal disjunctions.",
      "Limits: propositional logic cannot express 'every human is mortal' without a symbol per individual. This shortcoming leads to first-order logic with variables and quantifiers next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سلسلة أمامية من حقيقة واحدة",
          en: "Start here: easy example first—forward chaining from one fact",
        },
        paragraphs: {
          ar: [
            "مطر حقيقة، وقاعدتان متسلسلتان. السلسلة الأمامية تشتق مبتل ثم زلق تلقائيًا حتى التشبع. أضف حقيقة صقيع وقاعدة لها ولاحظ النمو.",
            "هذا قلب محركات القواعد والأنظمة الخبيرة.",
          ],
          en: [
            "Rain is a fact, with two chained rules. Forward chaining derives Wet then Slippery automatically until saturation. Add a Frost fact and rule and watch growth.",
            "This is the heart of rule engines and expert systems.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'kb = [("Rain", "Wet"), ("Wet", "Slippery")]\nknown = {"Rain"}\nchanged = True\nwhile changed:\n    changed = False\n    for a, b in kb:\n        if a in known and b not in known:\n            known.add(b); changed = True\nprint("Known:", sorted(known))',
          explanation: {
            ar: "(1) قاعدتا استلزام. (2) حقيقة ابتدائية مطر. (3) علم تغير للاستمرار. (4-8) مرارًا: قاعدة مقدمها معروف وتاليها جديد تضيفه وتعيد الدورة. (9) طباعة كل المشتق مرتبًا.",
            en: "(1) Two implication rules. (2) Initial fact Rain. (3) Change flag to continue. (4-8) Repeatedly: a rule whose antecedent is known and consequent new adds it and loops. (9) Print all derived sorted.",
          },
          expectedOutput: "Known: ['Rain', 'Slippery', 'Wet']",
        },
      },
      {
        title: {
          ar: "حلّ بالتناقض: إثبات كامل بقاعدة واحدة",
          en: "Resolution by contradiction: complete proof with one rule",
        },
        paragraphs: {
          ar: [
            "لإثبات Wet من Rain وRain⇒Wet: افترض ¬Wet وحوّل لعبارات CNF ثم حلّل حتى عبارة فارغة تناقض. برنامج مصغر يطبق خطوات الحل.",
            "اكتمال الحل يعني أي استلزام قضايا قابل للإثبات هكذا.",
          ],
          en: [
            "To prove Wet from Rain and Rain⇒Wet: assume ¬Wet, convert to CNF clauses, resolve to the empty contradiction clause. A miniature program applies resolution steps.",
            "Resolution completeness means any propositional entailment is provable this way.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# clauses as sets of literals; Rain, (not Rain or Wet), (not Wet)\nclauses = [{"Rain"}, {"¬Rain", "Wet"}, {"¬Wet"}]\n\ndef resolve(c1, c2):\n    for lit in c1:\n        comp = lit[1:] if lit.startswith("¬") else "¬" + lit\n        if comp in c2:\n            return (c1 - {lit}) | (c2 - {comp})\n    return None\n\nstep1 = resolve(clauses[0], clauses[1])\nstep2 = resolve(step1, clauses[2])\nprint("derived:", step1, "then:", step2, "= contradiction, Wet proven")',
          explanation: {
            ar: "(1) عبارات CNF بتعليق. (2) ثلاث عبارات منها نفي الهدف. (4) دالة حل. (5-8) حرف ومكمله في عبارتين يحذفان وتدمج البقية. (9) لا مكمل يعني لا حل. (11) حل Rain مع القاعدة يعطي Wet. (12) حلها مع ¬Wet يعطي فارغًا. (13) طباعة الإثبات بالتناقض.",
            en: "(1) CNF clauses comment. (2) Three clauses including negated goal. (4) Resolve function. (5-8) A literal and complement in two clauses cancel, merging rest. (9) No complement, no resolvent. (11) Resolving Rain with rule gives Wet. (12) Resolving with ¬Wet gives empty. (13) Print proof by contradiction.",
          },
          expectedOutput:
            "derived: {'Wet'} then: set() = contradiction, Wet proven",
        },
        table: {
          title: {
            ar: "جدول قرار: أمامية أم خلفية أم حلّ؟",
            en: "Decision table: forward, backward, or resolution?",
          },
          headers: {
            ar: ["الحالة", "الاتجاه", "لماذا"],
            en: ["Situation", "Direction", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حقائق تتدفق وكل النتائج تهم",
                "أمامية",
                "تشبع شامل تلقائي",
              ],
              cellsEn: [
                "Facts stream, all conclusions matter",
                "Forward",
                "Automatic full saturation",
              ],
            },
            {
              cellsAr: [
                "سؤال واحد وقاعدة ضخمة",
                "خلفية",
                "لا نشتق ما لا يتصل بالهدف",
              ],
              cellsEn: [
                "One question, huge KB",
                "Backward",
                "Derive only goal-relevant facts",
              ],
            },
            {
              cellsAr: ["إثبات عام أي جملة", "حلّ بالتناقض", "كامل لأي استلزام"],
              cellsEn: [
                "Prove any sentence generally",
                "Resolution by contradiction",
                "Complete for any entailment",
              ],
            },
            {
              cellsAr: [
                "قواعد هورن بسيطة وتشخيص",
                "خلفية كـProlog",
                "بحث موجه بالهدف",
              ],
              cellsEn: [
                "Simple Horn rules, diagnosis",
                "Backward like Prolog",
                "Goal-directed search",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سليم وكامل هدفان مختلفان",
            en: "Note: sound and complete are different goals",
          },
          body: {
            ar: "سليم لا يشتق كاذبًا، وكامل يشتق كل مستلزَم. نظام سليم ناقص يفوت نتائج، وكامل غير سليم يخترعها. الحلّ يحقق الاثنين لقضايا.",
            en: "Sound never derives false; complete derives all entailed. Sound-but-incomplete misses conclusions; complete-but-unsound invents them. Resolution achieves both for propositional logic.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلسلة أمامية لقاعدة عملاقة وسؤال واحد",
          en: "Mistake: forward chaining a giant KB for one question",
        },
        body: {
          ar: "تشتق ملايين نتائج لا تهم؛ خلفية موجهة أرخص.",
          en: "Derives millions of irrelevant conclusions; goal-directed backward is cheaper.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حلّ بلا تحويل CNF صحيح",
          en: "Mistake: resolution without correct CNF conversion",
        },
        body: {
          ar: "استلزام وتكافؤ يجب تفكيكهما أولًا وإلا فسد الإثبات.",
          en: "Implication and equivalence must be eliminated first or proof corrupts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار عدم الاشتقاق نفيًا دائمًا",
          en: "Mistake: treating non-derivation as negation always",
        },
        body: {
          ar: "عالم مفتوح: غير معروف لا يعني كاذبًا إلا باتفاق صريح.",
          en: "Open world: unknown does not mean false without explicit convention.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سلسلة خلفية لتشخيص",
          en: "Exercise: backward chaining for diagnosis",
        },
        prompt: {
          ar: "هدف see_doctor: ارجع بالقواعد إلى حقائق fever وcough واطبع سلسلة الإثبات.",
          en: "Goal see_doctor: walk rules back to fever and cough facts and print proof chain.",
        },
        requirements: {
          ar: ["بحث رجوعي متكرر."],
          en: ["Recursive backward search."],
        },
        hint: {
          ar: "اسأل: ما القاعدة التي تنتج الهدف؟",
          en: "Ask: which rule produces the goal?",
        },
        solution: {
          language: "python",
          code: 'rules = {"see_doctor": ["flu_suspected"], "flu_suspected": ["fever", "cough"]}\nfacts = {"fever", "cough"}\ndef prove(goal, depth=0):\n    print("  " * depth + "prove", goal)\n    if goal in facts: return True\n    return all(prove(sub, depth + 1) for sub in rules.get(goal, []))\nprint("proven:", prove("see_doctor"))',
          explanation: {
            ar: "رجوع من الهدف لحقائق داعمة فقط.",
            en: "Backward from goal to supporting facts only.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: Modus Tollens",
          en: "Exercise: modus tollens",
        },
        prompt: {
          ar: "من مطر⇒مبتل ولا مبتل اشتق لا مطر وبرر سلامته بجدول صدق.",
          en: "From Rain⇒Wet and not Wet derive not Rain and justify soundness by truth table.",
        },
        requirements: {
          ar: ["فحص كل النماذج."],
          en: ["Check all models."],
        },
        hint: {
          ar: "النموذج الوحيد المصدق للمقدمتين يكذّب مطر.",
          en: "The only model satisfying both premises falsifies Rain.",
        },
        solution: {
          language: "python",
          code: 'for rain in [False, True]:\n    for wet in [False, True]:\n        if ((not rain) or wet) and (not wet):\n            print("model", rain, wet, "rain must be False:", not rain)',
          explanation: {
            ar: "نفي التالي ينفي المقدم سليمًا.",
            en: "Negating consequent soundly negates antecedent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Modus Ponens خطوة سليمة رخيصة بدل فحص نماذج.",
      "أمامية من حقائق لتشبع وخلفية من هدف لحقائق.",
      "الحلّ قاعدة وحيدة كاملة بالتناقض بعد CNF.",
      "سليم لا يخترع وكامل لا يفوت.",
      "قضايا لا تعبر عن كل فرد؛ نحتاج منطقًا أول.",
    ],
    takeawaysEn: [
      "Modus ponens is a cheap sound step instead of model checking.",
      "Forward from facts to saturation; backward from goal to facts.",
      "Resolution is one complete rule by contradiction after CNF.",
      "Sound invents nothing; complete misses nothing.",
      "Propositional logic cannot express every individual; need first-order.",
    ],
    glossary: [
      {
        term: "Modus ponens",
        definition: {
          ar: "من P وP⇒Q اشتق Q.",
          en: "From P and P⇒Q derive Q.",
        },
      },
      {
        term: "Forward chaining",
        definition: {
          ar: "سلسلة أمامية من حقائق لنتائج.",
          en: "Facts to conclusions.",
        },
      },
      {
        term: "Backward chaining",
        definition: {
          ar: "سلسلة خلفية من هدف لحقائق.",
          en: "Goal to facts.",
        },
      },
      {
        term: "Resolution",
        definition: {
          ar: "حلّ: حذف حرف ومكمله ودمج البقية.",
          en: "Cancel literal/complement, merge rest.",
        },
      },
      {
        term: "CNF",
        definition: {
          ar: "صورة عادية اقترانية: اقتران انفصالات.",
          en: "Conjunction of disjunctions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'kb = [("Rain", "Wet"), ("Wet", "Slippery")]\nknown = {"Rain"}\nchanged = True\nwhile changed:\n    changed = False\n    for a, b in kb:\n        if a in known and b not in known:\n            known.add(b); changed = True\nprint("Known:", sorted(known))',
    quiz: [
      {
        questionAr: "مراقبة حساسات تتدفق وتريد كل تنبيه ممكن فورًا. الاتجاه؟",
        questionEn:
          "Streaming sensors; want every possible alert immediately. Direction?",
        optionsAr: [
          "سلسلة أمامية حتى تشبع",
          "خلفية لسؤال واحد",
          "جدول صدق شامل",
          "بحث محلي",
        ],
        optionsEn: [
          "Forward chaining to saturation",
          "Backward for one question",
          "Exhaustive truth table",
          "Local search",
        ],
        answer: 0,
        explanationAr: "حقائق جديدة وكل النتائج تهم.",
        explanationEn: "New facts, all conclusions matter.",
      },
      {
        questionAr:
          "قاعدة طبية ضخمة وسؤال: هل هذا المريض يحتاج طبيبًا؟ الاتجاه؟",
        questionEn:
          "Huge medical KB; question: does this patient need a doctor? Direction?",
        optionsAr: [
          "أمامية تشتق كل شيء",
          "سلسلة خلفية من الهدف",
          "حلّ بلا هدف",
          "BFS",
        ],
        optionsEn: [
          "Forward deriving everything",
          "Backward chaining from goal",
          "Resolution without goal",
          "BFS",
        ],
        answer: 1,
        explanationAr: "هدف واحد يوجه البحث.",
        explanationEn: "One goal directs search.",
      },
      {
        questionAr: "إثبات بالحلّ وصل لعبارة فارغة. المعنى؟",
        questionEn: "Resolution proof reached empty clause. Meaning?",
        optionsAr: [
          "فشل الإثبات",
          "قاعدة فارغة",
          "تناقض: نفي الهدف مستحيل فالهدف مستلزَم",
          "هدف كاذب",
        ],
        optionsEn: [
          "Proof failed",
          "Empty KB",
          "Contradiction: negated goal impossible, goal entailed",
          "Goal false",
        ],
        answer: 2,
        explanationAr: "الفارغة تناقض صريح.",
        explanationEn: "Empty clause is explicit contradiction.",
      },
      {
        questionAr: "نظام يشتق نتائج صحيحة لكن يفوت بعض المستلزَم. وصفه؟",
        questionEn:
          "System derives correct conclusions but misses some entailed. Description?",
        optionsAr: [
          "كامل غير سليم",
          "سليم وكامل",
          "غير سليم وغير كامل",
          "سليم غير كامل",
        ],
        optionsEn: [
          "Complete but unsound",
          "Sound and complete",
          "Neither",
          "Sound but incomplete",
        ],
        answer: 3,
        explanationAr: "لا اختراع لكن إغفال.",
        explanationEn: "No invention, but omission.",
      },
    ],
  },
  {
    slug: "first-order-logic",
    titleAr:
      "المنطق الأول (First-Order Logic): أشياء وعلاقات ومكممات (Quantifiers) تعبر عما تعجز عنه القضايا",
    titleEn:
      "First-order logic: objects, relations, and quantifiers expressing what propositions cannot",
    summaryAr:
      "كل إنسان فانٍ وسقراط إنسان إذن سقراط فانٍ: جملة واحدة بمتغير ومكمم بدل رموز لكل فرد. ثوابت ومتغيرات ودوال ومحمولات ومكمما الكل والوجود، وترجمة عربية دقيقة بلا أخطاء نطاق.",
    summaryEn:
      "Every human is mortal, Socrates is human, therefore Socrates is mortal: one sentence with a variable and quantifier instead of symbols per individual. Constants, variables, functions, predicates, universal and existential quantifiers, and precise translation without scope errors.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "الدرسان السابقان: قضايا واستدلالها وحدودها.",
      "Python: قواميس ومجموعات.",
    ],
    prerequisitesEn: [
      "Previous lessons: propositional logic, inference, limits.",
      "Python: dictionaries and sets.",
    ],
    objectivesAr: [
      "بناء جمل بثوابت ومتغيرات ومحمولات ودوال.",
      "استخدام مكممي الكل ∀ والوجود ∃ بنطاق صحيح.",
      "ترجمة جمل عربية إلى منطق أول وبالعكس.",
      "تقييم جملة مكممة على نموذج أشياء صغير برمجيًا.",
      "تجنب أخطاء نطاق ونفي مكممات شائعة.",
    ],
    objectivesEn: [
      "Build sentences with constants, variables, predicates, functions.",
      "Use universal ∀ and existential ∃ quantifiers with correct scope.",
      "Translate Arabic/English sentences to first-order logic and back.",
      "Evaluate a quantified sentence on a small object model in code.",
      "Avoid common quantifier scope and negation errors.",
    ],
    explanationAr: [
      "لماذا أول؟ لأن العالم أشياء وعلاقات لا قضايا معزولة: «كل طالب مجتهد ينجح» قاعدة واحدة تطبق على آلاف. منطق القضايا يحتاج رمزًا لكل طالب ولكل زوج علاقة، فينفجر التمثيل ويفقد التعميم.",
      "المفردات: ثابت (Constant) كـSocrates، متغير x، محمول (Predicate) كـHuman(x) علاقة صدق، دالة (Function) كـFather(x) تعيد شيئًا. الروابط القضايا نفسها تبقى، ويضاف مكممان: ∀x لكل x، و∃x يوجد x.",
      "أخطاء الترجمة القاتلة: «كل إنسان فانٍ» هي ∀x Human(x)⇒Mortal(x) باستلزام، لا اقتران يجعل كل شيء إنسانًا فانيًا. و«يوجد طالب مجتهد» ∃x Student(x)∧Diligent(x) باقتران، لا استلزام يصدق تافهًا بأي غير طالب.",
      "نفي المكممات يبدلها: ¬∀x P(x) يكافئ ∃x ¬P(x). ونطاق المكمم يحدد ما يربطه؛ أقواس صريحة تنقذ من غموض يفسد استدلالًا كاملًا في الدرس التالي.",
    ],
    explanationEn: [
      "Why first-order? Because the world is objects and relations, not isolated propositions: 'every diligent student succeeds' is one rule applying to thousands. Propositional logic needs a symbol per student and relation pair, exploding representation and losing generalization.",
      "Vocabulary: constant like Socrates, variable x, predicate like Human(x) a truth relation, function like Father(x) returning an object. Propositional connectives remain, plus two quantifiers: ∀x for all x, ∃x there exists x.",
      "Fatal translation errors: 'every human is mortal' is ∀x Human(x)⇒Mortal(x) with implication, not conjunction making everything a mortal human. 'Some student is diligent' is ∃x Student(x)∧Diligent(x) with conjunction, not implication trivially true via any non-student.",
      "Negating quantifiers flips them: ¬∀x P(x) equals ∃x ¬P(x). Quantifier scope defines what it binds; explicit parentheses save from ambiguity corrupting all inference next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — كل إنسان فانٍ برمجيًا",
          en: "Start here: easy example first—every human is mortal in code",
        },
        paragraphs: {
          ar: [
            "نموذج أشياء صغير: سقراط وأفلاطون بشر فانون وحجر لا. قيّم ∀x Human(x)⇒Mortal(x) على الكل. أضف إنسانًا خالدًا ولاحظ الكذب.",
            "هذا تقييم دلالي لمكمم على نموذج محدود.",
          ],
          en: [
            "Small object model: Socrates and Plato mortal humans, a stone not. Evaluate ∀x Human(x)⇒Mortal(x) over all. Add an immortal human and watch falsity.",
            "This is semantic evaluation of a quantifier over a finite model.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'human = {"Socrates", "Plato"}\nmortal = {"Socrates", "Plato"}\nobjects = ["Socrates", "Plato", "Stone"]\n\nresult = all((x not in human) or (x in mortal) for x in objects)\nprint("forall x Human(x) => Mortal(x):", result)\nprint("Socrates mortal:", "Socrates" in mortal)',
          explanation: {
            ar: "(1-2) محمولا إنسان وفانٍ كمجموعتين. (3) أشياء النموذج. (5) لكل شيء: ليس إنسانًا أو فانٍ، وهو الاستلزام. (6) طباعة صدق الكلية. (7) استنتاج سقراط فانٍ من عضويته.",
            en: "(1-2) Human and mortal predicates as sets. (3) Model objects. (5) For each object: not human or mortal—the implication. (6) Print universal truth. (7) Socrates mortal by membership.",
          },
          expectedOutput:
            "forall x Human(x) => Mortal(x): True\nSocrates mortal: True",
        },
      },
      {
        title: {
          ar: "ترجمة دقيقة: كل ويوجد بلا فخاخ",
          en: "Precise translation: all and some without traps",
        },
        paragraphs: {
          ar: [
            "أربع جمل عربية وترجماتها الصحيحة والخاطئة الشائعة. القاعدة الذهبية: كل مع استلزام، ويوجد مع اقتران غالبًا.",
            "راجع كل ترجمة بنموذج مضاد صغير قبل اعتمادها.",
          ],
          en: [
            "Four sentences with correct and common wrong translations. Golden rule: all with implication, some with conjunction usually.",
            "Check each translation with a small counterexample model before adopting.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sentences = [\n    ("Every human is mortal", "forall x Human(x) => Mortal(x)"),\n    ("Some student is diligent", "exists x Student(x) and Diligent(x)"),\n    ("No pit is safe", "forall x Pit(x) => not Safe(x)"),\n    ("Everyone loves someone", "forall x exists y Loves(x,y)"),\n]\nfor ar, fol in sentences:\n    print(ar, "->", fol)',
          explanation: {
            ar: "(1-6) أربع جمل وترجمات: كل باستلزام ويوجد باقتران ولا بنفي ومتداخلة المكممات. (7-8) طباعة كل جملة وترجمتها.",
            en: "(1-6) Four sentences and translations: all with implication, some with conjunction, none with negation, nested quantifiers. (7-8) Print each sentence and translation.",
          },
          expectedOutput:
            "Every human is mortal -> forall x Human(x) => Mortal(x)\nSome student is diligent -> exists x Student(x) and Diligent(x)\nNo pit is safe -> forall x Pit(x) => not Safe(x)\nEveryone loves someone -> forall x exists y Loves(x,y)",
        },
        table: {
          title: {
            ar: "جدول قرار: كل أم يوجد وأي رابط؟",
            en: "Decision table: all or some, which connective?",
          },
          headers: {
            ar: ["الجملة", "الصيغة", "الفخ"],
            en: ["Sentence", "Form", "Trap"],
          },
          rows: [
            {
              cellsAr: [
                "كل إنسان فانٍ",
                "∀x Human⇒Mortal",
                "اقتران يجعل كل شيء إنسانًا",
              ],
              cellsEn: [
                "Every human is mortal",
                "∀x Human⇒Mortal",
                "Conjunction makes everything human",
              ],
            },
            {
              cellsAr: [
                "يوجد طالب مجتهد",
                "∃x Student∧Diligent",
                "استلزام يصدق بغير طالب",
              ],
              cellsEn: [
                "Some student is diligent",
                "∃x Student∧Diligent",
                "Implication true via non-student",
              ],
            },
            {
              cellsAr: ["لا حفرة آمنة", "∀x Pit⇒¬Safe", "نفي مكمم خاطئ"],
              cellsEn: [
                "No pit is safe",
                "∀x Pit⇒¬Safe",
                "Wrong quantifier negation",
              ],
            },
            {
              cellsAr: [
                "كل شخص يحب شخصًا",
                "∀x∃y Loves(x,y)",
                "عكس ترتيب مكممات يغير المعنى",
              ],
              cellsEn: [
                "Everyone loves someone",
                "∀x∃y Loves(x,y)",
                "Swapping quantifiers changes meaning",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترتيب المكممات المتداخلة معنى مختلف",
            en: "Warning: nested quantifier order is different meaning",
          },
          body: {
            ar: "∀x∃y Loves(x,y) كل شخص يحب شخصًا قد يختلف، بينما ∃y∀x Loves(x,y) شخص واحد يحبه الجميع. تبديلهما خطأ دلالي كامل.",
            en: "∀x∃y Loves(x,y): everyone loves someone possibly different; ∃y∀x Loves(x,y): one person loved by all. Swapping is a complete semantic error.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل باقتران",
          en: "Mistake: all with conjunction",
        },
        body: {
          ar: "∀x Human∧Mortal تدعي كل شيء إنسان فانٍ.",
          en: "∀x Human∧Mortal claims everything is a mortal human.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: يوجد باستلزام",
          en: "Mistake: some with implication",
        },
        body: {
          ar: "∃x Student⇒Diligent تصدق بأي حجر غير طالب.",
          en: "∃x Student⇒Diligent is true via any non-student stone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نفي كل بلا تبديل مكمم",
          en: "Mistake: negating all without flipping quantifier",
        },
        body: {
          ar: "¬∀x P هي ∃x ¬P لا ∀x ¬P.",
          en: "¬∀x P is ∃x ¬P, not ∀x ¬P.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قيّم وجوديًا",
          en: "Exercise: evaluate existentially",
        },
        prompt: {
          ar: "قيّم ∃x Student(x)∧Diligent(x) على نموذج صغير وغيّره حتى يكذب.",
          en: "Evaluate ∃x Student(x)∧Diligent(x) on a small model; change it until false.",
        },
        requirements: {
          ar: ["طباعة الشاهد إن وجد."],
          en: ["Print the witness if any."],
        },
        hint: {
          ar: "الوجود يحتاج شاهدًا واحدًا.",
          en: "Existence needs one witness.",
        },
        solution: {
          language: "python",
          code: 'student={"Sara","Omar"}; diligent={"Sara"}\nwitness=[x for x in student if x in diligent]\nprint("exists:", bool(witness), witness)',
          explanation: {
            ar: "سارة شاهد يصدّق الجملة الوجودية.",
            en: "Sara is a witness satisfying the existential.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترجم وانفِ",
          en: "Exercise: translate and negate",
        },
        prompt: {
          ar: "ترجم «كل حفرة خطرة» ثم انفها بتبديل مكمم وفسّر بالعربية.",
          en: "Translate 'every pit is dangerous', negate by flipping quantifier, explain in words.",
        },
        requirements: {
          ar: ["صيغتان وتفسير."],
          en: ["Two forms and explanation."],
        },
        hint: {
          ar: "ليس كل يعني يوجد استثناء.",
          en: "Not all means an exception exists.",
        },
        solution: {
          language: "python",
          code: 'print("forall x Pit(x) => Dangerous(x)")\nprint("negation: exists x Pit(x) and not Dangerous(x)")',
          explanation: {
            ar: "النفي وجود حفرة غير خطرة.",
            en: "Negation is existence of a non-dangerous pit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أشياء وعلاقات ومكممات تعمم بلا انفجار رموز.",
      "كل مع استلزام ويوجد مع اقتران غالبًا.",
      "نفي المكمم يبدله وترتيب المتداخل معنى.",
      "محمول علاقة صدق ودالة تعيد شيئًا.",
      "ترجمة دقيقة أساس استدلال أول صحيح.",
    ],
    takeawaysEn: [
      "Objects, relations, quantifiers generalize without symbol explosion.",
      "All with implication; some with conjunction usually.",
      "Negation flips quantifier; nested order is meaning.",
      "Predicate is truth relation; function returns an object.",
      "Precise translation underlies correct first-order inference.",
    ],
    glossary: [
      {
        term: "Predicate",
        definition: {
          ar: "محمول علاقة صدق على أشياء.",
          en: "Truth relation over objects.",
        },
      },
      {
        term: "Quantifier",
        definition: {
          ar: "مكمم كل ∀ أو وجود ∃.",
          en: "Universal ∀ or existential ∃.",
        },
      },
      {
        term: "Constant",
        definition: {
          ar: "ثابت يشير لشيء محدد.",
          en: "Refers to a specific object.",
        },
      },
      {
        term: "Function symbol",
        definition: {
          ar: "رمز دالة يعيد شيئًا من أشياء.",
          en: "Returns an object from objects.",
        },
      },
      {
        term: "Scope",
        definition: {
          ar: "نطاق ما يربطه المكمم.",
          en: "What the quantifier binds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'human = {"Socrates", "Plato"}\nmortal = {"Socrates", "Plato"}\nobjects = ["Socrates", "Plato", "Stone"]\n\nresult = all((x not in human) or (x in mortal) for x in objects)\nprint("forall x Human(x) => Mortal(x):", result)\nprint("Socrates mortal:", "Socrates" in mortal)',
    quiz: [
      {
        questionAr: "ترجمة «كل طالب ناجح» الصحيحة؟",
        questionEn: "Correct translation of 'every student succeeds'?",
        optionsAr: [
          "∀x Student(x)∧Succeeds(x)",
          "∀x Student(x)⇒Succeeds(x)",
          "∃x Student(x)⇒Succeeds(x)",
          "∀x Succeeds(x)⇒Student(x)",
        ],
        optionsEn: [
          "∀x Student(x)∧Succeeds(x)",
          "∀x Student(x)⇒Succeeds(x)",
          "∃x Student(x)⇒Succeeds(x)",
          "∀x Succeeds(x)⇒Student(x)",
        ],
        answer: 1,
        explanationAr: "كل مع استلزام لا اقتران.",
        explanationEn: "All with implication, not conjunction.",
      },
      {
        questionAr:
          "∃x Student(x)⇒Diligent(x) في عالم فيه حجر. قيمتها ولماذا خطرة؟",
        questionEn:
          "∃x Student(x)⇒Diligent(x) in a world with a stone. Value and why dangerous?",
        optionsAr: [
          "كاذبة دائمًا",
          "صالحة منطقيًا مفيدة",
          "صادقة تافهًا بالحجر غير الطالب فلا تعبر عن قصد يوجد",
          "متناقضة",
        ],
        optionsEn: [
          "Always false",
          "Usefully valid",
          "Trivially true via non-student stone, not expressing intended some",
          "Contradiction",
        ],
        answer: 2,
        explanationAr: "يوجد يحتاج اقترانًا وشاهدًا حقيقيًا.",
        explanationEn: "Some needs conjunction and a real witness.",
      },
      {
        questionAr: "نفي «كل إنسان فانٍ»؟",
        questionEn: "Negation of 'every human is mortal'?",
        optionsAr: [
          "لا إنسان فانٍ",
          "كل إنسان غير فانٍ",
          "يوجد فانٍ غير إنسان",
          "يوجد إنسان غير فانٍ",
        ],
        optionsEn: [
          "No human is mortal",
          "Every human is non-mortal",
          "Some mortal is non-human",
          "There exists a non-mortal human",
        ],
        answer: 3,
        explanationAr: "نفي الكل وجود استثناء.",
        explanationEn: "Negating all is existence of exception.",
      },
      {
        questionAr: "∀x∃y Loves(x,y) مقابل ∃y∀x Loves(x,y). الفرق؟",
        questionEn: "∀x∃y Loves(x,y) vs ∃y∀x Loves(x,y). Difference?",
        optionsAr: [
          "الأولى محبوب قد يختلف لكل شخص والثانية محبوب واحد للجميع",
          "لا فرق",
          "الأولى أقوى دائمًا بلا معنى",
          "الثانية متناقضة",
        ],
        optionsEn: [
          "First: loved one may differ per person; second: one loved by all",
          "No difference",
          "First always stronger meaninglessly",
          "Second is contradiction",
        ],
        answer: 0,
        explanationAr: "ترتيب المكممات دلالة.",
        explanationEn: "Quantifier order is semantics.",
      },
    ],
  },
];
