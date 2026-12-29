import type { CourseLesson } from "@/data/course-types";

export const aiUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "knowledge-bases-unification-inference",
    titleAr:
      "قواعد المعرفة (Knowledge Bases) والتوحيد (Unification) والاستدلال الأول: من قواعد عامة إلى نتائج محددة",
    titleEn:
      "Knowledge bases, unification, and first-order inference: from general rules to specific conclusions",
    summaryAr:
      "قاعدة معرفة حقائق وقواعد عامة، وتوحيد يطابق أنماطًا بتعويض متغيرات، واستدلال أمامي وخلفي أول يجيب أسئلة بمتغيرات: من أجداد سارة؟ تنفذ موحّدًا مصغرًا ومحرك قواعد عائلية.",
    summaryEn:
      "A knowledge base of facts and general rules, unification matching patterns by variable substitution, and first-order forward/backward inference answering variable questions: who are Sara's grandparents? You implement a miniature unifier and family rule engine.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "الدرس السابق: منطق أول ومكممات.",
      "Python: قواميس وقوائم.",
    ],
    prerequisitesEn: [
      "Previous lesson: first-order logic and quantifiers.",
      "Python: dictionaries and lists.",
    ],
    objectivesAr: [
      "تنظيم قاعدة معرفة حقائق وقواعد هورن عامة.",
      "تنفيذ توحيد أنماط بتعويض متغيرات وفحص حدوث.",
      "تطبيق Modus Ponens معمم بتوحيد مقدمات.",
      "إجابة استعلام بمتغير بسلسلة خلفية أولى.",
      "تشخيص حلقات استدلال لا نهائية ومنعها.",
    ],
    objectivesEn: [
      "Organize a KB of facts and general Horn rules.",
      "Implement pattern unification with substitution and occurs check.",
      "Apply generalized modus ponens by unifying premises.",
      "Answer a variable query by first-order backward chaining.",
      "Diagnose and prevent infinite inference loops.",
    ],
    explanationAr: [
      "لماذا قواعد معرفة؟ لأن ذكاء بلا معرفة مجرد بحث أعمى. قاعدة المعرفة (Knowledge Base) حقائق عن أفراد وقواعد عامة عن فئات، ومحرك استدلال يشتق إجابات لم تُكتب صراحة: جدّ لم يُذكر لكنه يستنتج من أبوين.",
      "التوحيد (Unification) مطابقة نمطين بتعويض متغيرات: Knows(John,x) مع Knows(John,Jane) يعطي {x/Jane}، ومع Knows(y,Bill) يعطي {x/Bill, y/John}. فحص الحدوث يمنع x = F(x) اللانهائي. التوحيد قلب Prolog وكل استدلال أول.",
      "Modus Ponens المعمم: قاعدة ∀x Human(x)⇒Mortal(x) وحقيقة Human(Socrates) يتوحدان بتعويض x/Socrates فيشتق Mortal(Socrates). سلسلة أمامية تطبقه على كل الحقائق، وخلفية تبدأ بهدف Mortal(?who) فتجد كل من يثبت.",
      "قواعد هورن (Horn Clauses) مقدمات اقترانية ونتيجة ذرية واحدة: صورة عملية تكفي أنظمة خبيرة وProlog، واستدلالها خطي تقريبًا بدل انفجار منطق أول كامل غير قابل للحسم عمومًا.",
    ],
    explanationEn: [
      "Why knowledge bases? Because intelligence without knowledge is blind search. A KB holds facts about individuals and general rules about classes, and an inference engine derives answers never written explicitly: a grandparent never mentioned but inferred from two parents.",
      "Unification matches two patterns by variable substitution: Knows(John,x) with Knows(John,Jane) gives {x/Jane}; with Knows(y,Bill) gives {x/Bill, y/John}. The occurs check prevents infinite x = F(x). Unification is the heart of Prolog and all first-order inference.",
      "Generalized modus ponens: rule ∀x Human(x)⇒Mortal(x) and fact Human(Socrates) unify with substitution x/Socrates deriving Mortal(Socrates). Forward chaining applies it to all facts; backward starts with goal Mortal(?who) finding everyone provable.",
      "Horn clauses—conjunctive premises, one atomic conclusion—are a practical form sufficient for expert systems and Prolog, with near-linear inference instead of full first-order logic's general undecidability.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — توحيد نمطين",
          en: "Start here: easy example first—unifying two patterns",
        },
        paragraphs: {
          ar: [
            "نمط Knows(John, x) وحقيقة Knows(John, Jane): التوحيد يجد x=Jane. غيّر الاسم الأول ولاحظ فشل التوحيد.",
            "متغير يبدأ بحرف صغير وثابت بكبير اصطلاحًا هنا.",
          ],
          en: [
            "Pattern Knows(John, x) and fact Knows(John, Jane): unification finds x=Jane. Change the first name and watch unification fail.",
            "Variables start lowercase, constants uppercase by convention here.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def unify(p, q, subst=None):\n    subst = {} if subst is None else subst\n    if subst is None:\n        return None\n    if p == q:\n        return subst\n    if isinstance(p, str) and p[0].islower():\n        subst[p] = q; return subst\n    if isinstance(q, str) and q[0].islower():\n        subst[q] = p; return subst\n    if isinstance(p, tuple) and isinstance(q, tuple) and len(p) == len(q):\n        for a, b in zip(p, q):\n            subst = unify(a, b, subst)\n            if subst is None:\n                return None\n        return subst\n    return None\n\nprint(unify(("Knows", "John", "x"), ("Knows", "John", "Jane")))\nprint(unify(("Knows", "John", "x"), ("Knows", "Mary", "Jane")))',
          explanation: {
            ar: "(1) دالة توحيد بتعويض متراكم. (2-3) تعويض فارغ أو فشل سابق. (4-5) متطابقان ينجحان كما هما. (6-9) متغير في أي طرف يرتبط بالآخر. (10-15) مركبان بنفس الطول يوحدان عنصرًا عنصرًا. (16) غير ذلك فشل. (18-19) نجاح x=Jane وفشل لاختلاف John وMary.",
            en: "(1) Unify function with accumulating substitution. (2-3) Empty substitution or prior failure. (4-5) Identical terms succeed as-is. (6-9) A variable on either side binds to the other. (10-15) Compounds of equal length unify elementwise. (16) Otherwise failure. (18-19) Success x=Jane; failure from John vs Mary.",
          },
          expectedOutput: "{'x': 'Jane'}\nNone",
        },
      },
      {
        title: {
          ar: "محرك قواعد عائلية يشتق الأجداد",
          en: "Family rule engine deriving grandparents",
        },
        paragraphs: {
          ar: [
            "حقائق والدين وقاعدة جد: جد(x,z) إن وجد y والد x ووالد y. سلسلة أمامية تشتق كل الأجداد بلا ذكر صريح.",
            "أضف جيلًا رابعًا ولاحظ اشتقاق أجداد أبعد بنفس القاعدة.",
          ],
          en: [
            "Parent facts and a grandparent rule: grandparent(x,z) if some y parents x and z parents y. Forward chaining derives all grandparents with no explicit mention.",
            "Add a fourth generation and watch further grandparents derive from the same rule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'parent = [("Sara", "Omar"), ("Omar", "Layla"), ("Layla", "Hassan")]\n# parent(child, father/mother); grandparent(child, grand)\ngrandparents = []\nfor child, mid in parent:\n    for mid2, grand in parent:\n        if mid == mid2:\n            grandparents.append((child, grand))\nprint("grandparents:", grandparents)',
          explanation: {
            ar: "(1) حقائق والدين أزواج طفل ووالد. (2) تعليق القاعدة. (3) قائمة نتائج. (4-7) لكل رابطتين متسلسلتين بطرف مشترك اشتق جدًا. (8) طباعة جدي سارة وعمر المشتقين.",
            en: "(1) Parent facts as child-parent pairs. (2) Rule comment. (3) Results list. (4-7) For any two chained links sharing a middle, derive a grandparent. (8) Print derived grandparents of Sara and Omar.",
          },
          expectedOutput:
            "grandparents: [('Sara', 'Layla'), ('Omar', 'Hassan')]",
        },
        table: {
          title: {
            ar: "جدول قرار: أمامي أم خلفي أول؟",
            en: "Decision table: first-order forward or backward?",
          },
          headers: {
            ar: ["الحالة", "الاتجاه", "لماذا"],
            en: ["Situation", "Direction", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حقائق جديدة وكل النتائج",
                "أمامي",
                "تشبع قاعدة المعرفة",
              ],
              cellsEn: [
                "New facts, all conclusions",
                "Forward",
                "Saturate the KB",
              ],
            },
            {
              cellsAr: ["استعلام بمتغير محدد", "خلفي", "توحيد موجه بالهدف"],
              cellsEn: [
                "Specific variable query",
                "Backward",
                "Goal-directed unification",
              ],
            },
            {
              cellsAr: [
                "قواعد متسلسلة عميقة",
                "خلفي مع ذاكرة",
                "يمنع إعادة إثبات وحلقات",
              ],
              cellsEn: [
                "Deep chained rules",
                "Backward with memoization",
                "Prevents re-proof and loops",
              ],
            },
            {
              cellsAr: [
                "قاعدة صغيرة ثابتة",
                "أمامي مرة واحدة",
                "اشتق كل شيء وخزّنه",
              ],
              cellsEn: [
                "Small static KB",
                "Forward once",
                "Derive everything and store",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حلقات قواعد لا نهائية",
            en: "Warning: infinite rule loops",
          },
          body: {
            ar: "قاعدة سلف متعدية بلا ذاكرة مزارة قد تدور للأبد في بيانات دائرية. تتبع أهداف قيد الإثبات وامنع تكرارها.",
            en: "A transitive ancestor rule without visited memory may loop forever on cyclic data. Track goals being proved and prevent repetition.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توحيد بلا فحص حدوث",
          en: "Mistake: unification without occurs check",
        },
        body: {
          ar: "x=F(x) تعويض لانهائي يفسد الاستدلال.",
          en: "x=F(x) is an infinite substitution corrupting inference.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متغيرات قواعد مشتركة بلا إعادة تسمية",
          en: "Mistake: shared rule variables without renaming",
        },
        body: {
          ar: "تطبيقان لقاعدة واحدة يتصادمان؛ سمِّ متغيرات كل تطبيق من جديد.",
          en: "Two applications of one rule collide; rename variables per application.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلسلة خلفية بلا كشف حلقات",
          en: "Mistake: backward chaining without loop detection",
        },
        body: {
          ar: "هدف يثبت نفسه عبر سلسلة دائرية لا ينتهي.",
          en: "A goal proving itself through a cycle never ends.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استعلام من فانٍ؟",
          en: "Exercise: query who is mortal?",
        },
        prompt: {
          ar: "قاعدة كل إنسان فانٍ وحقائق بشر: أجب Mortal(?who) بسلسلة خلفية.",
          en: "Rule every human mortal plus human facts: answer Mortal(?who) by backward chaining.",
        },
        requirements: {
          ar: ["كل الإجابات لا واحدة."],
          en: ["All answers, not one."],
        },
        hint: {
          ar: "وحّد الهدف مع نتيجة القاعدة ثم أثبت مقدمتها.",
          en: "Unify goal with rule conclusion, then prove its premise.",
        },
        solution: {
          language: "python",
          code: 'humans=["Socrates","Plato","Sara"]\n# Mortal(?who) <- Human(?who); facts give bindings\nanswers=[who for who in humans]\nprint("mortal:", answers)',
          explanation: {
            ar: "كل إنسان في الحقائق إجابة بتعويض مختلف.",
            en: "Every human fact is an answer with a different binding.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: توحيد فاشل مبرر",
          en: "Exercise: justified unification failure",
        },
        prompt: {
          ar: "وحّد Knows(John,x) مع Knows(John,Father(John)) وافحص الحدوث إن كان x داخل الطرف الآخر.",
          en: "Unify Knows(John,x) with Knows(John,Father(John)) and check occurs if x appears inside the other side.",
        },
        requirements: {
          ar: ["تعليق يشرح فحص الحدوث."],
          en: ["Comment explaining occurs check."],
        },
        hint: {
          ar: "متغير لا يساوي حدًا يحويه.",
          en: "A variable cannot equal a term containing it.",
        },
        solution: {
          language: "python",
          code: 'def occurs(var, term):\n    if var == term: return True\n    if isinstance(term, tuple):\n        return any(occurs(var, t) for t in term)\n    return False\nprint("x in Father(x):", occurs("x", ("Father", "x")))\nprint("x in Father(John):", occurs("x", ("Father", "John")))',
          explanation: {
            ar: "حدوث المتغير داخل حده يمنع التوحيد.",
            en: "Variable occurring inside its term blocks unification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قاعدة معرفة حقائق وقواعد تشتق غير المذكور.",
      "التوحيد مطابقة بتعويض وفحص حدوث.",
      "Modus Ponens معمم يوحد مقدمات القاعدة بالحقائق.",
      "هورن صورة عملية سريعة الاستدلال.",
      "حلقات وتصادم متغيرات أخطاء تنفيذ قاتلة.",
    ],
    takeawaysEn: [
      "A KB of facts and rules derives the unmentioned.",
      "Unification is matching by substitution with occurs check.",
      "Generalized modus ponens unifies rule premises with facts.",
      "Horn form is practical fast inference.",
      "Loops and variable collisions are fatal implementation errors.",
    ],
    glossary: [
      {
        term: "Knowledge base",
        definition: {
          ar: "قاعدة معرفة حقائق وقواعد.",
          en: "Facts and rules.",
        },
      },
      {
        term: "Unification",
        definition: {
          ar: "توحيد أنماط بتعويض متغيرات.",
          en: "Pattern matching by substitution.",
        },
      },
      {
        term: "Substitution",
        definition: {
          ar: "تعويض ربط متغيرات بحدود.",
          en: "Binding variables to terms.",
        },
      },
      {
        term: "Horn clause",
        definition: {
          ar: "عبارة هورن نتيجة ذرية واحدة.",
          en: "One atomic conclusion.",
        },
      },
      {
        term: "Occurs check",
        definition: {
          ar: "فحص حدوث يمنع تعويضًا لانهائيًا.",
          en: "Prevents infinite substitution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'def unify(p, q, subst=None):\n    subst = {} if subst is None else subst\n    if subst is None:\n        return None\n    if p == q:\n        return subst\n    if isinstance(p, str) and p[0].islower():\n        subst[p] = q; return subst\n    if isinstance(q, str) and q[0].islower():\n        subst[q] = p; return subst\n    if isinstance(p, tuple) and isinstance(q, tuple) and len(p) == len(q):\n        for a, b in zip(p, q):\n            subst = unify(a, b, subst)\n            if subst is None:\n                return None\n        return subst\n    return None\n\nprint(unify(("Knows", "John", "x"), ("Knows", "John", "Jane")))\nprint(unify(("Knows", "John", "x"), ("Knows", "Mary", "Jane")))',
    quiz: [
      {
        questionAr: "توحيد Knows(John,x) مع Knows(y,Bill) يعطي؟",
        questionEn: "Unifying Knows(John,x) with Knows(y,Bill) gives?",
        optionsAr: [
          "{x/John}",
          "فشل دائمًا",
          "{x/Bill, y/John}",
          "{y/Bill} فقط",
        ],
        optionsEn: [
          "{x/John}",
          "Always failure",
          "{x/Bill, y/John}",
          "{y/Bill} only",
        ],
        answer: 2,
        explanationAr: "كل متغير يرتبط بمقابله.",
        explanationEn: "Each variable binds to its counterpart.",
      },
      {
        questionAr: "استعلام Mortal(?who) في قاعدة ضخمة. الاتجاه؟",
        questionEn: "Query Mortal(?who) in a huge KB. Direction?",
        optionsAr: [
          "أمامي يشتق كل شيء",
          "جدول صدق",
          "بحث محلي",
          "خلفي موجه بالهدف مع توحيد",
        ],
        optionsEn: [
          "Forward deriving everything",
          "Truth table",
          "Local search",
          "Goal-directed backward with unification",
        ],
        answer: 3,
        explanationAr: "الهدف يحدد القواعد ذات الصلة.",
        explanationEn: "Goal selects relevant rules.",
      },
      {
        questionAr: "قاعدة سلف تدور بلا نهاية في بيانات دائرية. العلاج؟",
        questionEn: "Ancestor rule loops endlessly on cyclic data. Cure?",
        optionsAr: [
          "ذاكرة أهداف قيد الإثبات وكشف حلقات",
          "قواعد أكثر",
          "إلغاء التوحيد",
          "عمق بحث أكبر فقط",
        ],
        optionsEn: [
          "Memoize goals being proved and detect loops",
          "More rules",
          "Remove unification",
          "Greater search depth only",
        ],
        answer: 0,
        explanationAr: "تكرار هدف نفسه حلقة يجب كسرها.",
        explanationEn: "Repeated same goal is a cycle to break.",
      },
      {
        questionAr: "لماذا هورن عملي رغم محدوديته؟",
        questionEn: "Why is Horn practical despite limits?",
        optionsAr: [
          "يعبر عن كل منطق أول",
          "استدلال سريع يكفي قواعد وأنظمة خبيرة كثيرة",
          "بلا متغيرات",
          "يضمن تعلمًا",
        ],
        optionsEn: [
          "Expresses all first-order logic",
          "Fast inference sufficient for many rules and expert systems",
          "No variables",
          "Guarantees learning",
        ],
        answer: 1,
        explanationAr: "مفاضلة تعبير مقابل سرعة محسوبة.",
        explanationEn: "Calculated expressiveness-for-speed trade-off.",
      },
    ],
  },
  {
    slug: "semantic-networks-ontologies",
    titleAr:
      "الشبكات الدلالية (Semantic Networks) والأنطولوجيات (Ontologies): تمثيل معرفة بعلاقات ووراثة وتصنيف",
    titleEn:
      "Semantic networks and ontologies: representing knowledge with relations, inheritance, and classification",
    summaryAr:
      "عقد وروابط is-a وhas-a: عصفور طائر، طائر يطير، فيرث العصفور الطيران حتى استثناء بطريق. أنطولوجيات حديثة تصنف مجالات كاملة بعلاقات رسمية تقرأها الآلات وتستدل عليها.",
    summaryEn:
      "Nodes and is-a/has-a links: a sparrow is a bird, birds fly, so sparrow inherits flying until a penguin exception. Modern ontologies classify whole domains with formal relations machines read and reason over.",
    duration: "75 دقيقة",
    source: "https://www.w3.org/OWL/",
    prerequisitesAr: [
      "الدرس السابق: قواعد معرفة وتوحيد.",
      "Python: قواميس ورسوم.",
    ],
    prerequisitesEn: [
      "Previous lesson: KBs and unification.",
      "Python: dictionaries and graphs.",
    ],
    objectivesAr: [
      "بناء شبكة دلالية بروابط is-a وhas-a وخصائص.",
      "تنفيذ وراثة خصائص عبر سلسلة تصنيف مع استثناءات.",
      "التمييز بين فئة ومثال وعلاقة وخاصية.",
      "وصف أنطولوجيا حديثة ولغات RDF وOWL بمدخل.",
      "تقييم حدود الشبكات أمام منطق أول صارم.",
    ],
    objectivesEn: [
      "Build a semantic network with is-a, has-a, and properties.",
      "Implement property inheritance over a class chain with exceptions.",
      "Distinguish class, instance, relation, and property.",
      "Describe modern ontologies and RDF/OWL languages introductorily.",
      "Evaluate network limits versus strict first-order logic.",
    ],
    explanationAr: [
      "لماذا شبكات؟ لأن معرفة البشر ترابطية: عصفور يرتبط بطائر وجناح وطيران. شبكة دلالية (Semantic Network) عقد مفاهيم وروابط مسماة، أقدم تمثيلات الذكاء وأقربها لحدس الإنسان وخرائط المعرفة الحديثة.",
      "الوراثة (Inheritance) قوتها: خاصية على فئة تنساب لأمثالها وفئاتها الفرعية بلا تكرار. عصفور is-a طائر وطائر can-fly فيرث العصفور. الاستثناء بطريق is-a طائر لكنه لا يطير: خاصية أقرب في السلسلة تلغي الأبعد، منطق افتراضي (Default Reasoning) قابل للإلغاء.",
      "الأنطولوجيا (Ontology) شبكة رسمية صارمة: فئات وعلاقات وقيود بمعنى محدد تقرأه الآلة، كأنطولوجيات طبية تصنف أمراضًا وأدوية. RDF ثلاثيات فاعل-علاقة-مفعول، وOWL لغة أنطولوجيا ويب بمنطق وصفي قابل للاستدلال الآلي.",
      "حدود: شبكة بلا دلالة رسمية قد تعني روابطها أشياء مختلفة لقارئين. المنطق الأول صارم لكنه ثقيل؛ الأنطولوجيات الحديثة توازن بمنطق وصفي قابل للحسم غالبًا.",
    ],
    explanationEn: [
      "Why networks? Because human knowledge is associative: sparrow links to bird, wing, flying. A semantic network is concept nodes with labeled links, among AI's oldest representations and closest to human intuition and modern knowledge graphs.",
      "Inheritance is its power: a property on a class flows to instances and subclasses without repetition. Sparrow is-a bird, bird can-fly, so sparrow inherits. Exception penguin is-a bird but cannot fly: nearer property in the chain overrides farther—defeasible default reasoning.",
      "An ontology is a strict formal network: classes, relations, constraints with defined meaning machines read, like medical ontologies classifying diseases and drugs. RDF is subject-relation-object triples; OWL is a web ontology language with description logic for automated reasoning.",
      "Limits: a network without formal semantics may mean different things to two readers. First-order logic is strict but heavy; modern ontologies balance with usually decidable description logic.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — وراثة طيران واستثناء بطريق",
          en: "Start here: easy example first—flying inheritance and penguin exception",
        },
        paragraphs: {
          ar: [
            "عصفور وبطريق كلاهما طائر، والطائر يطير افتراضيًا، لكن البطريق استثناء صريح. ابحث صعودًا في سلسلة is-a حتى خاصية.",
            "أضف نعامة ولاحظ وراثتها الاستثناء أو الافتراض بحسب موضعها.",
          ],
          en: [
            "Sparrow and penguin are both birds; birds fly by default, but penguin is an explicit exception. Search up the is-a chain for a property.",
            "Add an ostrich and watch it inherit exception or default by position.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'is_a = {"Sparrow": "Bird", "Penguin": "Bird", "Bird": "Animal"}\nprops = {"Bird": {"can_fly": True}, "Penguin": {"can_fly": False}}\n\ndef lookup(node, prop):\n    while node:\n        if prop in props.get(node, {}):\n            return props[node][prop]\n        node = is_a.get(node)\n    return None\n\nprint("Sparrow flies:", lookup("Sparrow", "can_fly"))\nprint("Penguin flies:", lookup("Penguin", "can_fly"))',
          explanation: {
            ar: "(1) روابط is-a تصنيفية. (2) خصائص على فئة واستثناء. (4) دالة بحث خاصية. (5-8) صعود السلسلة: أول خاصية موجودة هي الأقرب فتلغي الأبعد. (9) لا خاصية يعني مجهول. (11-12) عصفور يرث الطيران وبطريق يستثنى.",
            en: "(1) is-a classification links. (2) Properties on class and exception. (4) Property lookup function. (5-8) Climb chain: first property found is nearest, overriding farther. (9) No property means unknown. (11-12) Sparrow inherits flying; penguin excepted.",
          },
          expectedOutput: "Sparrow flies: True\nPenguin flies: False",
        },
      },
      {
        title: {
          ar: "ثلاثيات RDF: معرفة تقرأها الآلة",
          en: "RDF triples: knowledge machines read",
        },
        paragraphs: {
          ar: [
            "كل حقيقة ثلاثية فاعل-علاقة-مفعول. استعلام بسيط: من يطير؟ ومن is-a طائر؟ خرائط معرفة محركات البحث مبنية هكذا بمليارات الثلاثيات.",
            "أضف ثلاثية جناح ولاحظ استعلام has-a.",
          ],
          en: [
            "Every fact is a subject-relation-object triple. Simple query: who flies? Who is-a bird? Search-engine knowledge graphs are built this way with billions of triples.",
            "Add a wing triple and watch a has-a query.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'triples = [\n    ("Sparrow", "is_a", "Bird"),\n    ("Penguin", "is_a", "Bird"),\n    ("Bird", "can", "Fly"),\n    ("Sparrow", "has_a", "Wing"),\n]\nbirds = [s for s, r, o in triples if r == "is_a" and o == "Bird"]\nprint("birds:", birds)\nprint("sparrow has:", [o for s, r, o in triples if s == "Sparrow" and r == "has_a"])',
          explanation: {
            ar: "(1-6) أربع ثلاثيات تصنيف وقدرة وامتلاك. (7) استعلام كل من is-a طائر. (8) طباعة الطيور. (9) استعلام ما يملكه العصفور وطباعته.",
            en: "(1-6) Four triples: classification, ability, possession. (7) Query all who is-a bird. (8) Print birds. (9) Query what sparrow has and print.",
          },
          expectedOutput:
            "birds: ['Sparrow', 'Penguin']\nsparrow has: ['Wing']",
        },
        table: {
          title: {
            ar: "جدول قرار: شبكة أم منطق أم أنطولوجيا؟",
            en: "Decision table: network, logic, or ontology?",
          },
          headers: {
            ar: ["الحاجة", "التمثيل", "المبرر"],
            en: ["Need", "Representation", "Justification"],
          },
          rows: [
            {
              cellsAr: ["تصنيف ووراثة سريعة", "شبكة دلالية", "حدسية وخفيفة"],
              cellsEn: [
                "Fast classification and inheritance",
                "Semantic network",
                "Intuitive and light",
              ],
            },
            {
              cellsAr: ["إثبات صارم مضمون", "منطق أول", "دلالة رسمية كاملة"],
              cellsEn: [
                "Strict guaranteed proof",
                "First-order logic",
                "Full formal semantics",
              ],
            },
            {
              cellsAr: [
                "مجال مشترك بين أنظمة",
                "أنطولوجيا OWL",
                "معنى متفق آليًا",
              ],
              cellsEn: [
                "Domain shared across systems",
                "OWL ontology",
                "Machine-agreed meaning",
              ],
            },
            {
              cellsAr: [
                "خرائط معرفة ضخمة",
                "ثلاثيات RDF",
                "استعلام رسومي واسع",
              ],
              cellsEn: [
                "Huge knowledge graphs",
                "RDF triples",
                "Broad graph querying",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وراثة افتراضية قابلة للإلغاء ليست منطقًا صارمًا",
            en: "Warning: defeasible default inheritance is not strict logic",
          },
          body: {
            ar: "طائر يطير قاعدة افتراضية تنكسر ببطريق، بينما منطق أول صارم يجعل الاستثناء تناقضًا إن صيغ كليًا. اعرف أي نظام تستعمل.",
            en: "Birds fly is a default broken by penguin, while strict first-order logic makes the exception a contradiction if stated universally. Know which system you use.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: روابط بلا دلالة محددة",
          en: "Mistake: links without defined semantics",
        },
        body: {
          ar: "رابط مرتبط غامض لا يستدل عليه آليًا بثقة.",
          en: "A vague 'related' link cannot be reasoned over reliably.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط فئة بمثال",
          en: "Mistake: confusing class with instance",
        },
        body: {
          ar: "طائر فئة وعصفوري مثال؛ خصائصهما مختلفة المستوى.",
          en: "Bird is a class, my sparrow an instance; different levels.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وراثة تتجاهل استثناء أقرب",
          en: "Mistake: inheritance ignoring nearer exception",
        },
        body: {
          ar: "بطريق يطير خطأ كلاسيكي ببحث لا يتوقف عند الأقرب.",
          en: "Flying penguin is the classic error of not stopping at nearest.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سلسلة تصنيف أعمق",
          en: "Exercise: deeper classification chain",
        },
        prompt: {
          ar: "أضف حيوان يتنفس وثديي يرضع وكلب: ورّث خاصيتين عبر سلسلة.",
          en: "Add animal breathes, mammal nurses, dog: inherit two properties through a chain.",
        },
        requirements: {
          ar: ["بحث صاعد عام."],
          en: ["General upward lookup."],
        },
        hint: {
          ar: "أقرب خاصية في السلسلة تفوز.",
          en: "Nearest property in chain wins.",
        },
        solution: {
          language: "python",
          code: 'is_a={"Dog":"Mammal","Mammal":"Animal"}\nprops={"Animal":{"breathes":True},"Mammal":{"nurses":True}}\ndef lookup(n,p):\n    while n:\n        if p in props.get(n,{}): return props[n][p]\n        n=is_a.get(n)\nprint(lookup("Dog","breathes"), lookup("Dog","nurses"))',
          explanation: {
            ar: "كلب يرث التنفس والإرضاع من مستويين.",
            en: "Dog inherits breathing and nursing from two levels.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استعلام ثلاثيات",
          en: "Exercise: triple query",
        },
        prompt: {
          ar: "من ثلاثيات المثال استعلم كل علاقات العصفور وكل من يملك جناحًا.",
          en: "From example triples query all sparrow relations and all wing owners.",
        },
        requirements: {
          ar: ["مرشحات علاقة صريحة."],
          en: ["Explicit relation filters."],
        },
        hint: {
          ar: "ثلاثية نمط استعلام بمتغيرات.",
          en: "Triple is a query pattern with variables.",
        },
        solution: {
          language: "python",
          code: 'triples=[("Sparrow","is_a","Bird"),("Sparrow","has_a","Wing"),("Eagle","has_a","Wing")]\nprint([(r,o) for s,r,o in triples if s=="Sparrow"])\nprint([s for s,r,o in triples if r=="has_a" and o=="Wing"])',
          explanation: {
            ar: "استعلام نمطي على ثلاثيات.",
            en: "Pattern query over triples.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شبكة عقد وروابط is-a وhas-a وخصائص موروثة.",
      "أقرب خاصية تلغي الأبعد: استثناء بطريق.",
      "أنطولوجيا شبكة رسمية بمعنى آلي متفق.",
      "RDF ثلاثيات وOWL منطق وصفي قابل استدلال.",
      "دلالة غامضة حد الشبكات أمام منطق صارم.",
    ],
    takeawaysEn: [
      "Network of nodes, is-a/has-a links, inherited properties.",
      "Nearest property overrides farther: penguin exception.",
      "Ontology is a formal network with agreed machine meaning.",
      "RDF triples; OWL description logic for reasoning.",
      "Vague semantics limit networks versus strict logic.",
    ],
    glossary: [
      {
        term: "Semantic network",
        definition: {
          ar: "شبكة دلالية عقد وروابط مسماة.",
          en: "Nodes with labeled links.",
        },
      },
      {
        term: "Inheritance",
        definition: {
          ar: "وراثة خصائص عبر تصنيف.",
          en: "Property flow through classification.",
        },
      },
      {
        term: "Ontology",
        definition: {
          ar: "أنطولوجيا تصنيف رسمي لمجال.",
          en: "Formal domain classification.",
        },
      },
      {
        term: "RDF triple",
        definition: {
          ar: "ثلاثية فاعل وعلاقة ومفعول.",
          en: "Subject, relation, object.",
        },
      },
      {
        term: "Default reasoning",
        definition: {
          ar: "استدلال افتراضي قابل للإلغاء باستثناء.",
          en: "Defeasible by exception.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'is_a = {"Sparrow": "Bird", "Penguin": "Bird", "Bird": "Animal"}\nprops = {"Bird": {"can_fly": True}, "Penguin": {"can_fly": False}}\n\ndef lookup(node, prop):\n    while node:\n        if prop in props.get(node, {}):\n            return props[node][prop]\n        node = is_a.get(node)\n    return None\n\nprint("Sparrow flies:", lookup("Sparrow", "can_fly"))\nprint("Penguin flies:", lookup("Penguin", "can_fly"))',
    quiz: [
      {
        questionAr:
          "بطريق is-a طائر وطائر يطير وبطريق لا يطير صراحة. بحث صحيح يعيد؟",
        questionEn:
          "Penguin is-a bird, birds fly, penguin explicitly cannot. Correct lookup returns?",
        optionsAr: [
          "يطير بالوراثة العامة",
          "مجهول",
          "تناقض حتمي",
          "لا يطير: الأقرب يلغي الأبعد",
        ],
        optionsEn: [
          "Flies by general inheritance",
          "Unknown",
          "Certain contradiction",
          "Cannot fly: nearest overrides farther",
        ],
        answer: 3,
        explanationAr: "استثناء أقرب في السلسلة يفوز.",
        explanationEn: "Nearer exception in chain wins.",
      },
      {
        questionAr: "أنظمة مستشفيات تتبادل تشخيصات بمعنى موحد. الأداة؟",
        questionEn:
          "Hospital systems exchanging diagnoses with unified meaning. Tool?",
        optionsAr: [
          "أنطولوجيا طبية رسمية مشتركة",
          "شبكة روابط غامضة",
          "قواعد بلا تعريف",
          "بحث محلي",
        ],
        optionsEn: [
          "Shared formal medical ontology",
          "Vague link network",
          "Undefined rules",
          "Local search",
        ],
        answer: 0,
        explanationAr: "المعنى المتفق آليًا وظيفة الأنطولوجيا.",
        explanationEn: "Machine-agreed meaning is ontology's job.",
      },
      {
        questionAr: "رابط «مرتبط بـ» بين كل المفاهيم. مشكلته استدلاليًا؟",
        questionEn:
          "A 'related to' link between all concepts. Inference problem?",
        optionsAr: [
          "روابط كثيرة فقط",
          "دلالة غامضة لا يعرف المحرك ما يستنتج",
          "لا مشكلة",
          "يمنع الوراثة",
        ],
        optionsEn: [
          "Merely many links",
          "Vague semantics; engine does not know what to infer",
          "No problem",
          "Blocks inheritance",
        ],
        answer: 1,
        explanationAr: "الاستدلال يحتاج علاقات محددة المعنى.",
        explanationEn: "Inference needs relations with defined meaning.",
      },
      {
        questionAr: "فرق فئة ومثال؟",
        questionEn: "Class vs instance difference?",
        optionsAr: [
          "لا فرق",
          "مثال أعم من فئة",
          "فئة نوع عام ومثال فرد محدد منها",
          "فئة فرد واحد دائمًا",
        ],
        optionsEn: [
          "No difference",
          "Instance more general",
          "Class is a general type; instance a specific individual",
          "Class always one individual",
        ],
        answer: 2,
        explanationAr: "مستويان مختلفان للتمثيل.",
        explanationEn: "Two different representation levels.",
      },
    ],
  },
  {
    slug: "rules-expert-systems",
    titleAr:
      "القواعد والأنظمة الخبيرة (Expert Systems): معرفة خبير في محرك استدلال يشرح قراره",
    titleEn:
      "Rules and expert systems: expert knowledge in an inference engine that explains its decision",
    summaryAr:
      "MYCIN وDENDRAL علّما الآلة خبرة بشرية بقواعد إذا-فإن ومحرك استدلال وواجهة شرح. تبني نظامًا خبيرًا طبيًا مصغرًا بسلاسل أمامية وخلفية وعوامل يقين، وتفهم لماذا انهارت ومتى تعود اليوم.",
    summaryEn:
      "MYCIN and DENDRAL taught machines human expertise with if-then rules, an inference engine, and explanation interface. You build a miniature medical expert system with forward/backward chaining and certainty factors, understanding why they collapsed and when they return today.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "درسا الاستدلال: سلاسل أمامية وخلفية.",
      "Python: قواعد ومجموعات.",
    ],
    prerequisitesEn: [
      "Inference lessons: forward and backward chaining.",
      "Python: rules and sets.",
    ],
    objectivesAr: [
      "بناء نظام خبير: قاعدة معرفة ومحرك استدلال وشرح.",
      "تنفيذ قواعد إذا-فإن بسلسلة أمامية طبية مصغرة.",
      "إضافة عوامل يقين ودمج أدلة متعددة بحذر.",
      "توليد شرح قرار بسلسلة قواعد مطبقة.",
      "تحليل انهيار الأنظمة الخبيرة وعودتها الهجينة.",
    ],
    objectivesEn: [
      "Build an expert system: KB, inference engine, explanation.",
      "Implement if-then rules with miniature medical forward chaining.",
      "Add certainty factors and combine multiple evidence carefully.",
      "Generate a decision explanation from applied rule chain.",
      "Analyze expert-system collapse and hybrid return.",
    ],
    explanationAr: [
      "لماذا أنظمة خبيرة؟ لأن خبرة نادرة كتشخيص طبي يمكن ترميزها قواعد إذا-فإن من خبير، فيعمل بها غير الخبير بثبات ويشرح النظام قراره. MYCIN شخّص عدوى دم في السبعينيات بدقة نافست أطباء، وDENDRAL حلل تراكيب كيميائية.",
      "المعمارية ثلاثية: قاعدة معرفة قواعد وحقائق، محرك استدلال سلسلة أمامية من أعراض أو خلفية من تشخيص مفترض، وواجهة تسأل وتشرح لماذا وكيف. فصل المعرفة عن المحرك يعني تحديث قواعد بلا إعادة برمجة.",
      "عدم اليقين واقعي: عوامل يقين (Certainty Factors) في MYCIN درجات ثقة تدمج أدلة متعددة، سلف بدائي لاحتمالات بايزية لاحقة. دمجها بلا أساس احتمالي صارم كان نقدًا علميًا وجيهًا.",
      "انهارت بعنق زجاجة اكتساب المعرفة: استخراج قواعد خبير بطيء ومكلف وهش أمام حالات خارج نطاق ضيق. عودتها اليوم هجينة: قواعد صريحة للامتثال والسلامة حول نماذج تعلم، حيث الشرح والتدقيق إلزاميان.",
    ],
    explanationEn: [
      "Why expert systems? Because rare expertise like medical diagnosis can be encoded as if-then rules from an expert, letting non-experts apply it consistently with explained decisions. MYCIN diagnosed blood infections in the 1970s rivaling physicians; DENDRAL analyzed chemical structures.",
      "Three-part architecture: knowledge base of rules and facts, inference engine forward from symptoms or backward from hypothesized diagnosis, and an interface asking and explaining why and how. Separating knowledge from engine means updating rules without reprogramming.",
      "Uncertainty is real: MYCIN certainty factors are confidence degrees combining multiple evidence, a primitive ancestor of later Bayesian probabilities. Combining them without strict probabilistic foundation was a valid scientific criticism.",
      "They collapsed at the knowledge-acquisition bottleneck: extracting expert rules is slow, costly, brittle outside a narrow domain. Today's return is hybrid: explicit rules for compliance and safety around learning models, where explanation and audit are mandatory.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نظام خبير طبي مصغر",
          en: "Start here: easy example first—miniature medical expert system",
        },
        paragraphs: {
          ar: [
            "أعراض حمى وسعال تشتق اشتباه إنفلونزا ثم توصية طبيب، مع تتبع قواعد مطبقة شرحًا. أضف ألم صدر ولاحظ قاعدة طوارئ.",
            "هذا تعليمي لا تشخيص حقيقي؛ أنظمة طبية واقعية تحتاج تحققًا سريريًا صارمًا.",
          ],
          en: [
            "Fever and cough symptoms derive suspected flu then doctor recommendation, tracing applied rules as explanation. Add chest pain and watch an emergency rule.",
            "This is educational, not real diagnosis; real medical systems need strict clinical validation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'facts = {"fever", "cough"}\nrules = [({"fever", "cough"}, "flu_suspected"),\n         ({"flu_suspected"}, "see_doctor"),\n         ({"chest_pain"}, "emergency")]\nchanged = True\nwhile changed:\n    changed = False\n    for cond, concl in rules:\n        if cond <= facts and concl not in facts:\n            facts.add(concl); changed = True\n            print("rule fired ->", concl)\nprint("Facts:", sorted(facts))',
          explanation: {
            ar: "(1) حقائق أعراض. (2-4) ثلاث قواعد إذا-فإن. (5) علم تغير. (6-10) سلسلة أمامية: قاعدة تحققت شروطها تطلق نتيجتها وتطبع شرحًا. (11) طباعة كل الحقائق المشتقة مرتبة.",
            en: "(1) Symptom facts. (2-4) Three if-then rules. (5) Change flag. (6-10) Forward chaining: a rule whose conditions hold fires its conclusion and prints explanation. (11) Print all derived facts sorted.",
          },
          expectedOutput:
            "rule fired -> flu_suspected\nrule fired -> see_doctor\nFacts: ['cough', 'fever', 'flu_suspected', 'see_doctor']",
        },
      },
      {
        title: {
          ar: "عوامل يقين: دمج أدلة بدرجات ثقة",
          en: "Certainty factors: combining evidence with confidence degrees",
        },
        paragraphs: {
          ar: [
            "دليلان يدعمان تشخيصًا بثقة 0.6 و0.5 يدمجان لثقة أعلى لا تتجاوز 1. صيغة MYCIN للدمج الموجب توضح الفكرة ونقدها الاحتمالي.",
            "قارن باحتمال بايزي صارم في كورسات لاحقة.",
          ],
          en: [
            "Two evidences supporting a diagnosis at 0.6 and 0.5 combine to higher confidence not exceeding 1. MYCIN's positive combination formula shows the idea and its probabilistic critique.",
            "Compare with strict Bayesian probability in later courses.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def combine(cf1, cf2):\n    return cf1 + cf2 * (1 - cf1)\n\nprint("combined:", combine(0.6, 0.5))\nprint("three evidences:", combine(combine(0.6, 0.5), 0.4))',
          explanation: {
            ar: "(1-2) صيغة دمج يقين موجب: الأول زائد الثاني في المتبقي. (4) دليلان 0.6 و0.5 يعطيان 0.8. (5) دليل ثالث يرفع إلى 0.88 دون تجاوز 1.",
            en: "(1-2) Positive certainty combination: first plus second times remainder. (4) Evidence 0.6 and 0.5 gives 0.8. (5) Third evidence raises to 0.88 without exceeding 1.",
          },
          expectedOutput: "combined: 0.8\nthree evidences: 0.88",
        },
        table: {
          title: {
            ar: "جدول قرار: قواعد أم تعلم أم هجين؟",
            en: "Decision table: rules, learning, or hybrid?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قواعد امتثال قانوني صريحة",
                "أنظمة قواعد",
                "تدقيق وشرح إلزامي",
              ],
              cellsEn: [
                "Explicit legal compliance rules",
                "Rule systems",
                "Audit and explanation mandatory",
              ],
            },
            {
              cellsAr: [
                "نمط من بيانات ضخمة",
                "تعلم آلة",
                "لا خبير يكتب القواعد",
              ],
              cellsEn: [
                "Pattern from big data",
                "Machine learning",
                "No expert can write rules",
              ],
            },
            {
              cellsAr: [
                "نموذج قوي بحدود سلامة",
                "هجين قواعد حول تعلم",
                "أداء مع حواجز صريحة",
              ],
              cellsEn: [
                "Strong model with safety bounds",
                "Hybrid rules around learning",
                "Performance with explicit guardrails",
              ],
            },
            {
              cellsAr: [
                "مجال ضيق مستقر وخبير متاح",
                "نظام خبير كلاسيكي",
                "معرفة قابلة ترميز وشرح",
              ],
              cellsEn: [
                "Narrow stable domain, expert available",
                "Classic expert system",
                "Encodable, explainable knowledge",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نظام خبير بلا تحقق ميداني خطر",
            en: "Warning: an expert system without field validation is dangerous",
          },
          body: {
            ar: "قواعد تبدو مقنعة قد تخطئ خارج نطاق اختبارها بصمت. تحقق بحالات حقيقية وحدود نطاق معلنة وتصعيد بشري عند عدم يقين.",
            en: "Convincing-looking rules may silently err outside their tested scope. Validate on real cases, declare scope limits, escalate to humans under uncertainty.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد متناقضة بلا أولوية",
          en: "Mistake: contradictory rules without priority",
        },
        body: {
          ar: "قاعدتان بنتيجتين متعاكستين تحتاجان حسم تعارض صريح.",
          en: "Two rules with opposite conclusions need explicit conflict resolution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق ضيق يقدم كعام",
          en: "Mistake: narrow scope presented as general",
        },
        body: {
          ar: "نظام عدوى دم لا يشخص كل طب؛ أعلن حدوده.",
          en: "A blood-infection system does not diagnose all medicine; declare limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: يقين مدمج كاحتمال صارم",
          en: "Mistake: combined certainty as strict probability",
        },
        body: {
          ar: "عوامل يقين ليست احتمالات معايرة؛ لا تقدمها كذلك.",
          en: "Certainty factors are not calibrated probabilities; do not present them so.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شرح قرار",
          en: "Exercise: decision explanation",
        },
        prompt: {
          ar: "عدّل النظام المصغر ليطبع سلسلة لماذا: كل نتيجة وقاعدتها وشروطها.",
          en: "Modify the miniature system to print a why chain: each conclusion, its rule, and conditions.",
        },
        requirements: {
          ar: ["شرح قابل قراءة بشرية."],
          en: ["Human-readable explanation."],
        },
        hint: {
          ar: "سجّل القاعدة عند إطلاقها.",
          en: "Record the rule when it fires.",
        },
        solution: {
          language: "python",
          code: 'facts={"fever","cough"}\nrules=[({"fever","cough"},"flu_suspected"),({"flu_suspected"},"see_doctor")]\nchanged=True\nwhile changed:\n    changed=False\n    for cond,concl in rules:\n        if cond<=facts and concl not in facts:\n            print(concl,"because",sorted(cond)); facts.add(concl); changed=True',
          explanation: {
            ar: "كل نتيجة مبررة بشروطها صراحة.",
            en: "Each conclusion justified explicitly by conditions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تعارض قواعد",
          en: "Exercise: rule conflict",
        },
        prompt: {
          ar: "قاعدتان متعاكستان حول قرض: صمم أولوية أو عامل يقين يحسم وبرر.",
          en: "Two opposing loan rules: design priority or certainty resolving them and justify.",
        },
        requirements: {
          ar: ["حسم صريح لا ترتيب عشوائي."],
          en: ["Explicit resolution, not random order."],
        },
        hint: {
          ar: "الأخص أو الأعلى يقينًا يفوز عادة.",
          en: "More specific or higher certainty usually wins.",
        },
        solution: {
          language: "python",
          code: 'rules=[("income_high","approve",0.7),("debt_high","reject",0.9)]\nwinner=max(rules,key=lambda r:r[2])\nprint("decision:",winner[1],"by certainty",winner[2])',
          explanation: {
            ar: "يقين أعلى يحسم تعارضًا موثقًا.",
            en: "Higher certainty resolves documented conflict.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظام خبير معرفة ومحرك استدلال وشرح قرار.",
      "قواعد إذا-فإن بسلسلة أمامية أو خلفية.",
      "عوامل يقين تدمج أدلة بلا صرامة احتمالية.",
      "انهار باكتساب معرفة وهشاشة نطاق ضيق.",
      "عودة هجينة قواعد سلامة حول نماذج تعلم.",
    ],
    takeawaysEn: [
      "Expert system: knowledge, inference engine, decision explanation.",
      "If-then rules with forward or backward chaining.",
      "Certainty factors combine evidence without probabilistic rigor.",
      "Collapsed on knowledge acquisition and narrow brittleness.",
      "Hybrid return: safety rules around learning models.",
    ],
    glossary: [
      {
        term: "Expert system",
        definition: {
          ar: "نظام خبير قواعد ومحرك وشرح.",
          en: "Rules, engine, explanation.",
        },
      },
      {
        term: "Inference engine",
        definition: {
          ar: "محرك استدلال يطبق القواعد.",
          en: "Applies the rules.",
        },
      },
      {
        term: "Certainty factor",
        definition: {
          ar: "عامل يقين درجة ثقة نتيجة.",
          en: "Confidence degree of conclusion.",
        },
      },
      {
        term: "Knowledge acquisition",
        definition: {
          ar: "اكتساب معرفة استخراج قواعد خبير.",
          en: "Extracting expert rules.",
        },
      },
      {
        term: "Explanation facility",
        definition: {
          ar: "مرفق شرح لماذا وكيف القرار.",
          en: "Why/how decision explanation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'facts = {"fever", "cough"}\nrules = [({"fever", "cough"}, "flu_suspected"),\n         ({"flu_suspected"}, "see_doctor"),\n         ({"chest_pain"}, "emergency")]\nchanged = True\nwhile changed:\n    changed = False\n    for cond, concl in rules:\n        if cond <= facts and concl not in facts:\n            facts.add(concl); changed = True\n            print("rule fired ->", concl)\nprint("Facts:", sorted(facts))',
    quiz: [
      {
        questionAr:
          "بنك يحتاج قرار قرض قابل تدقيق قانوني بقواعد صريحة. الأنسب؟",
        questionEn:
          "Bank needs legally auditable loan decision with explicit rules. Best fit?",
        optionsAr: [
          "نظام قواعد بشرح قرار",
          "نموذج صندوق أسود وحده",
          "بحث محلي",
          "Minimax",
        ],
        optionsEn: [
          "Rule system with decision explanation",
          "Black-box model alone",
          "Local search",
          "Minimax",
        ],
        answer: 0,
        explanationAr: "تدقيق وشرح يفرضان قواعد صريحة.",
        explanationEn: "Audit and explanation demand explicit rules.",
      },
      {
        questionAr: "لماذا انهارت الأنظمة الخبيرة تاريخيًا؟",
        questionEn: "Why did expert systems collapse historically?",
        optionsAr: [
          "لا حواسيب",
          "اكتساب معرفة بطيء وهشاشة خارج نطاق ضيق",
          "قواعد ممنوعة",
          "لا خبراء أبدًا",
        ],
        optionsEn: [
          "No computers",
          "Slow knowledge acquisition and brittleness outside narrow scope",
          "Rules banned",
          "No experts ever",
        ],
        answer: 1,
        explanationAr: "عنق زجاجة بشري وهشاشة نطاق.",
        explanationEn: "Human bottleneck and scope brittleness.",
      },
      {
        questionAr: "عامل يقين 0.8 يعني؟",
        questionEn: "Certainty factor 0.8 means?",
        optionsAr: [
          "احتمال 80% مضمون",
          "80 قاعدة",
          "ثقة عالية غير معايرة احتماليًا بالضرورة",
          "خطأ 20% حتمي",
        ],
        optionsEn: [
          "Guaranteed 80% probability",
          "80 rules",
          "High confidence, not necessarily calibrated probability",
          "Certain 20% error",
        ],
        answer: 2,
        explanationAr: "يقين MYCIN ليس احتمالًا صارمًا.",
        explanationEn: "MYCIN certainty is not strict probability.",
      },
      {
        questionAr: "نموذج تعلم قوي يحتاج حواجز سلامة صريحة. المعمارية؟",
        questionEn:
          "Strong learning model needs explicit safety guardrails. Architecture?",
        optionsAr: [
          "قواعد فقط دائمًا",
          "تعلم فقط بلا حدود",
          "إلغاء الشرح",
          "هجين قواعد حول نموذج تعلم",
        ],
        optionsEn: [
          "Rules only always",
          "Learning only unbounded",
          "Remove explanation",
          "Hybrid rules around learning model",
        ],
        answer: 3,
        explanationAr: "أداء تعلم مع حدود قابلة تدقيق.",
        explanationEn: "Learning performance with auditable bounds.",
      },
    ],
  },
  {
    slug: "planning-strips",
    titleAr:
      "التخطيط (Planning) وSTRIPS: أفعال بشروط مسبقة وآثار، وبحث عن سلسلة تحقق هدفًا في عالم متغير",
    titleEn:
      "Planning and STRIPS: actions with preconditions and effects, searching for a sequence achieving a goal in a changing world",
    summaryAr:
      "روبوت يكدس مكعبات أو يسلّم طرودًا: كل فعل شروط مسبقة وآثار إضافة وحذف، وخطة سلسلة أفعال تنقل حالة ابتدائية لهدف. بحث أمامي وخلفي وفضاء خطط، وعلاقة التخطيط ببحث ووكلاء حديثين.",
    summaryEn:
      "A robot stacks blocks or delivers parcels: each action has preconditions and add/delete effects, and a plan is an action sequence taking an initial state to a goal. Forward/backward search, plan space, and planning's relation to search and modern agents.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "دروس بحث وصياغة وقواعد معرفة.",
      "Python: مجموعات وطوابير.",
    ],
    prerequisitesEn: [
      "Search, formulation, and KB lessons.",
      "Python: sets and queues.",
    ],
    objectivesAr: [
      "تمثيل فعل STRIPS بشروط وإضافة وحذف.",
      "تنفيذ بحث أمامي عن خطة مكعبات بسيطة.",
      "شرح بحث خلفي من هدف وشروط مسبقة.",
      "تحليل انفجار فضاء حالات وتخطيط بترتيب جزئي بمدخل.",
      "ربط تخطيط كلاسيكي بوكلاء أدوات حديثين.",
    ],
    objectivesEn: [
      "Represent a STRIPS action with preconditions, add, delete.",
      "Implement forward search for a simple blocks plan.",
      "Explain backward search from goal and preconditions.",
      "Analyze state-space explosion and partial-order planning introductorily.",
      "Link classical planning to modern tool agents.",
    ],
    explanationAr: [
      "لماذا تخطيط لا بحث عادي؟ لأن أفعال العالم لها بنية: شروط وآثار معلنة تسمح باستدلال عن أهداف فرعية وترتيبها، بدل معاملة كل حالة صندوقًا أسود. STRIPS لغة كلاسيكية: حالة مجموعة قضايا صادقة، وفعل شروط مسبقة وقائمتا إضافة وحذف.",
      "مثال مكعبات: Pickup(A) شرطه On(A,Table) وClear(A) وHandEmpty، يضيف Holding(A) ويحذف شروطه. Stack(A,B) يضيف On(A,B). خطة سلسلة أفعال كل شروطها محققة تباعًا حتى هدف.",
      "بحث أمامي من حالة ابتدائية بأفعال قابلة تطبيق، وخلفي من هدف بأفعال تحققه رجوعًا لشروطها. فضاء الحالات ينفجر تركيبيًا، فتخطيط بترتيب جزئي يرتب أفعالًا لازمة فقط ويؤجل غير الحاسمة، وهيورستك استرخاء يحذف قوائم الحذف فيقدّر مسافة هدف.",
      "وكيل أدوات حديث يخطط ضمنيًا: يختار أداة بشروط وآثار متوقعة ويراجع خطة عند فشل. فهم STRIPS يجعل تخطيط النماذج اللغوية قابل نقد: شروط غير محققة وآثار متوهمة أخطاء كلاسيكية بثوب جديد.",
    ],
    explanationEn: [
      "Why planning not plain search? Because world actions have structure: declared preconditions and effects allow reasoning about subgoals and ordering, instead of treating each state as a black box. STRIPS is the classical language: state is a set of true propositions; action has preconditions and add/delete lists.",
      "Blocks example: Pickup(A) requires On(A,Table), Clear(A), HandEmpty; adds Holding(A), deletes its conditions. Stack(A,B) adds On(A,B). A plan is an action sequence whose preconditions hold successively until the goal.",
      "Forward search from initial state by applicable actions; backward from goal by actions achieving it back to preconditions. State space explodes combinatorially, so partial-order planning orders only necessary actions deferring inessential ones, and relaxation heuristics delete delete-lists estimating goal distance.",
      "A modern tool agent plans implicitly: chooses a tool with expected preconditions/effects and revises plan on failure. Understanding STRIPS makes language-model planning criticizable: unmet preconditions and hallucinated effects are classical errors in new clothing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خطة تكديس مكعبين",
          en: "Start here: easy example first—stacking two blocks plan",
        },
        paragraphs: {
          ar: [
            "هدف On(A,B) من مكعبين على طاولة. بحث BFS في فضاء حالات STRIPS يجد Pickup ثم Stack. أضف مكعبًا فوق A ولاحظ خطة أطول.",
            "حالة مجموعة قضايا صادقة وفعل يغيرها بإضافة وحذف.",
          ],
          en: [
            "Goal On(A,B) from two blocks on table. BFS over STRIPS state space finds Pickup then Stack. Add a block atop A and watch a longer plan.",
            "State is a set of true propositions; an action changes it by add/delete.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\n\nstart = frozenset({("on","A","table"),("on","B","table"),\n                   ("clear","A"),("clear","B"),("handempty",)})\ngoal = {("on","A","B")}\nactions = [\n    ("pickup A", {("on","A","table"),("clear","A"),("handempty",)},\n     {("holding","A")}, {("on","A","table"),("clear","A"),("handempty",)}),\n    ("stack A on B", {("holding","A"),("clear","B")},\n     {("on","A","B"),("clear","A"),("handempty",)}, {("holding","A"),("clear","B")}),\n]\nq = deque([(start, [])]); seen = {start}\nwhile q:\n    state, plan = q.popleft()\n    if goal <= state:\n        print("Plan:", plan); break\n    for name, pre, add, dele in actions:\n        if pre <= state:\n            nxt = frozenset((state - dele) | add)\n            if nxt not in seen:\n                seen.add(nxt); q.append((nxt, plan + [name]))',
          explanation: {
            ar: "(1) طابور BFS. (3-4) حالة ابتدائية قضايا صادقة. (5) هدف On(A,B). (6-11) فعلان بشروط وإضافة وحذف. (12) طابور بحالة وخطة ومجموعة مزارة. (13-15) إخراج وفحص هدف جزئي. (16-20) فعل قابل تطبيق إن تحققت شروطه ينتج حالة جديدة. (النتيجة) خطة فعلين مطبوعة.",
            en: "(1) BFS queue. (3-4) Initial state of true propositions. (5) Goal On(A,B). (6-11) Two actions with preconditions, add, delete. (12) Queue of state+plan, visited set. (13-15) Dequeue and test partial goal. (16-20) Applicable action whose preconditions hold yields new state. Result: two-action plan printed.",
          },
          expectedOutput: "Plan: ['pickup A', 'stack A on B']",
        },
      },
      {
        title: {
          ar: "استرخاء حذف: هيورستك تخطيط متفائل",
          en: "Delete relaxation: an optimistic planning heuristic",
        },
        paragraphs: {
          ar: [
            "تجاهل قوائم حذف يجعل كل فعل يضيف فقط فلا شيء يفسد، فيصبح الوصول للهدف أسهل وعدد أفعاله حدًا أدنى هيورستكيًا يوجه بحث خطة.",
            "نفس مبدأ استرخاء هيورستك A* في درس سابق بثوب تخطيط.",
          ],
          en: [
            "Ignoring delete lists makes every action only add, nothing undone, so reaching goal gets easier and its action count is a heuristic lower bound guiding plan search.",
            "Same relaxation principle as A* heuristics earlier, in planning clothing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# relaxed: actions only add facts, never delete\nfacts = {"on_A_table", "clear_A", "clear_B", "handempty"}\nrelaxed_actions = [\n    ("pickup A", {"on_A_table","clear_A","handempty"}, {"holding_A"}),\n    ("stack A on B", {"holding_A","clear_B"}, {"on_A_B"}),\n]\nsteps = 0\nwhile "on_A_B" not in facts:\n    for name, pre, add in relaxed_actions:\n        if pre <= facts and not add <= facts:\n            facts |= add; steps += 1; print("relaxed step:", name)\nprint("heuristic estimate:", steps)',
          explanation: {
            ar: "(1) تعليق استرخاء. (2) حقائق ابتدائية. (3-6) فعلان بلا حذف. (7) عداد خطوات. (8-11) طبقات أفعال قابلة تضيف حقائق حتى الهدف. (12) طباعة تقدير هيورستكي خطوتين.",
            en: "(1) Relaxation comment. (2) Initial facts. (3-6) Two actions without deletes. (7) Step counter. (8-11) Layers of applicable actions add facts until goal. (12) Print heuristic estimate of two steps.",
          },
          expectedOutput:
            "relaxed step: pickup A\nrelaxed step: stack A on B\nheuristic estimate: 2",
        },
        table: {
          title: {
            ar: "جدول قرار: بحث حالات أم تخطيط بنيوي؟",
            en: "Decision table: state search or structured planning?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Situation", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أفعال بشروط وآثار معلنة",
                "تخطيط STRIPS",
                "استدلال أهداف فرعية",
              ],
              cellsEn: [
                "Actions with declared preconditions/effects",
                "STRIPS planning",
                "Subgoal reasoning",
              ],
            },
            {
              cellsAr: ["فضاء صغير بلا بنية", "BFS/A* حالات", "بساطة وضمان"],
              cellsEn: [
                "Small unstructured space",
                "State BFS/A*",
                "Simplicity and guarantee",
              ],
            },
            {
              cellsAr: [
                "أهداف فرعية مستقلة كثيرة",
                "ترتيب جزئي",
                "لا ترتيب غير لازم",
              ],
              cellsEn: [
                "Many independent subgoals",
                "Partial-order",
                "No unnecessary ordering",
              ],
            },
            {
              cellsAr: [
                "عالم عشوائي ردود فعل",
                "تخطيط احتمالي/إعادة تخطيط",
                "خطة ثابتة تنكسر",
              ],
              cellsEn: [
                "Stochastic world, reactions",
                "Probabilistic planning / replanning",
                "Fixed plan breaks",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خطة صحيحة في نموذج خاطئ تفشل في العالم",
            en: "Warning: a correct plan in a wrong model fails in the world",
          },
          body: {
            ar: "شروط أو آثار ناقصة في STRIPS تعني خطة تثبت ورقيًا وتنهار تنفيذيًا. تحقق نموذج أفعالك من الواقع وراقب تنفيذًا وأعد تخطيطًا عند انحراف.",
            en: "Missing preconditions or effects in STRIPS mean a plan proving on paper and collapsing in execution. Validate your action model against reality, monitor execution, replan on deviation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فعل بلا قائمة حذف",
          en: "Mistake: action without delete list",
        },
        body: {
          ar: "يبقى Holding وOn معًا في حالة مستحيلة تفسد خطة.",
          en: "Holding and On coexist in an impossible state corrupting the plan.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب كلي لأفعال مستقلة",
          en: "Mistake: total ordering of independent actions",
        },
        body: {
          ar: "انفجار ترتيبات لا تهم؛ ترتيب جزئي أذكى.",
          en: "Explosion of irrelevant orderings; partial order is smarter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة بلا مراقبة تنفيذ",
          en: "Mistake: plan without execution monitoring",
        },
        body: {
          ar: "انحراف عالم واحد يبطل بقية خطة عمياء.",
          en: "One world deviation invalidates the rest of a blind plan.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة توصيل",
          en: "Exercise: delivery plan",
        },
        prompt: {
          ar: "أفعال التقط طردًا وانتقل وسلّم بشروط وآثار، وابحث عن خطة هدف مسلّم.",
          en: "Actions pick parcel, move, deliver with preconditions/effects; search for a delivered-goal plan.",
        },
        requirements: {
          ar: ["حالة قضايا وبحث BFS."],
          en: ["Proposition state and BFS search."],
        },
        hint: {
          ar: "عمّم مثال المكعبات.",
          en: "Generalize the blocks example.",
        },
        solution: {
          language: "python",
          code: 'from collections import deque\nstart=frozenset({"at_depot","parcel_at_depot","handempty"})\ngoal={"delivered"}\nactions=[("pickup",{"at_depot","parcel_at_depot","handempty"},{"holding"},{"parcel_at_depot","handempty"}),("move",{"holding"},{"at_customer"},{"at_depot"}),("deliver",{"holding","at_customer"},{"delivered","handempty"},{"holding"})]\nq=deque([(start,[])]); seen={start}\nwhile q:\n    s,p=q.popleft()\n    if goal<=s: print(p); break\n    for n,pre,add,dele in actions:\n        if pre<=s:\n            nxt=frozenset((s-dele)|add)\n            if nxt not in seen: seen.add(nxt); q.append((nxt,p+[n]))',
          explanation: {
            ar: "ثلاثة أفعال متسلسلة بشروط محققة.",
            en: "Three chained actions with satisfied preconditions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هدف فرعي متعارض",
          en: "Exercise: conflicting subgoals",
        },
        prompt: {
          ar: "هدف On(A,B) وOn(B,C) معًا: لماذا ترتيب بنائهما يهم في مكعبات؟",
          en: "Goals On(A,B) and On(B,C) together: why does construction order matter in blocks?",
        },
        requirements: {
          ar: ["شرح تعارض حذف Clear."],
          en: ["Explain Clear-delete conflict."],
        },
        hint: {
          ar: "تكديس A فوق B يمنع تحريك B.",
          en: "Stacking A on B prevents moving B.",
        },
        solution: {
          language: "python",
          code: 'print("Build On(B,C) first, then On(A,B):")\nprint("Stacking A on B deletes Clear(B), blocking pickup B")',
          explanation: {
            ar: "ترتيب أهداف فرعية يمنع إفساد محقق.",
            en: "Subgoal ordering prevents undoing achieved goals.",
          },
        },
      },
    ],
    takeawaysAr: [
      "STRIPS فعل شروط وإضافة وحذف وحالة قضايا.",
      "خطة سلسلة شروطها محققة تباعًا حتى هدف.",
      "بحث أمامي وخلفي وترتيب جزئي لأهداف مستقلة.",
      "استرخاء حذف هيورستك مسافة متفائل.",
      "نموذج خاطئ أو تنفيذ أعمى يبطل خطة صحيحة ورقيًا.",
    ],
    takeawaysEn: [
      "STRIPS action: preconditions, add, delete; state is propositions.",
      "Plan is a sequence with preconditions successively satisfied to goal.",
      "Forward/backward search; partial order for independent goals.",
      "Delete relaxation is an optimistic distance heuristic.",
      "Wrong model or blind execution invalidates a paper-correct plan.",
    ],
    glossary: [
      {
        term: "STRIPS",
        definition: {
          ar: "لغة تخطيط شروط وإضافة وحذف.",
          en: "Preconditions, add, delete language.",
        },
      },
      {
        term: "Precondition",
        definition: {
          ar: "شرط مسبق لازم قبل فعل.",
          en: "Required before an action.",
        },
      },
      {
        term: "Partial-order plan",
        definition: {
          ar: "خطة ترتيب جزئي بأفعال لازمة الترتيب فقط.",
          en: "Only necessary orderings.",
        },
      },
      {
        term: "Delete relaxation",
        definition: {
          ar: "استرخاء حذف تجاهل قوائم حذف.",
          en: "Ignoring delete lists.",
        },
      },
      {
        term: "Replanning",
        definition: {
          ar: "إعادة تخطيط عند انحراف تنفيذ.",
          en: "Replanning on execution deviation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'from collections import deque\n\nstart = frozenset({("on","A","table"),("on","B","table"),\n                   ("clear","A"),("clear","B"),("handempty",)})\ngoal = {("on","A","B")}\nactions = [\n    ("pickup A", {("on","A","table"),("clear","A"),("handempty",)},\n     {("holding","A")}, {("on","A","table"),("clear","A"),("handempty",)}),\n    ("stack A on B", {("holding","A"),("clear","B")},\n     {("on","A","B"),("clear","A"),("handempty",)}, {("holding","A"),("clear","B")}),\n]\nq = deque([(start, [])]); seen = {start}\nwhile q:\n    state, plan = q.popleft()\n    if goal <= state:\n        print("Plan:", plan); break\n    for name, pre, add, dele in actions:\n        if pre <= state:\n            nxt = frozenset((state - dele) | add)\n            if nxt not in seen:\n                seen.add(nxt); q.append((nxt, plan + [name]))',
    quiz: [
      {
        questionAr: "فعل Stack بلا حذف Holding. الخطر؟",
        questionEn: "Stack action without deleting Holding. Danger?",
        optionsAr: [
          "خطة أسرع دائمًا",
          "حالة مستحيلة يحمل ويكدس معًا تفسد خططًا لاحقة",
          "هدف أسهل بصدق",
          "لا خطر",
        ],
        optionsEn: [
          "Always faster plan",
          "Impossible holding-and-stacked state corrupting later plans",
          "Honestly easier goal",
          "No danger",
        ],
        answer: 1,
        explanationAr: "آثار ناقصة نموذج خاطئ.",
        explanationEn: "Incomplete effects are a wrong model.",
      },
      {
        questionAr: "أهداف فرعية مستقلة كثيرة وبحث ترتيبات كاملة ينفجر. الحل؟",
        questionEn:
          "Many independent subgoals; total-order search explodes. Solution?",
        optionsAr: [
          "BFS أكبر",
          "حذف أهداف",
          "تخطيط ترتيب جزئي يؤجل غير اللازم",
          "عشوائية",
        ],
        optionsEn: [
          "Bigger BFS",
          "Drop goals",
          "Partial-order planning deferring inessential order",
          "Randomness",
        ],
        answer: 2,
        explanationAr: "لا ترتب ما لا يحتاج ترتيبًا.",
        explanationEn: "Do not order what needs no ordering.",
      },
      {
        questionAr: "خطة ثبتت في نموذج وفشلت واقعيًا لشرط غير ممثل. التشخيص؟",
        questionEn:
          "Plan proved in model, failed in reality from unrepresented precondition. Diagnosis?",
        optionsAr: [
          "BFS خاطئ",
          "هدف مستحيل حتمًا",
          "هيورستك ضعيف فقط",
          "نموذج أفعال ناقص لا خوارزمية بحث",
        ],
        optionsEn: [
          "BFS wrong",
          "Goal certainly impossible",
          "Weak heuristic only",
          "Incomplete action model, not search algorithm",
        ],
        answer: 3,
        explanationAr: "صحة خطة نسبية لنموذجها.",
        explanationEn: "Plan correctness is relative to its model.",
      },
      {
        questionAr: "وكيل أدوات يختار أداة بلا فحص شروطها. خطأ كلاسيكي؟",
        questionEn:
          "Tool agent picks a tool without checking preconditions. Classical error?",
        optionsAr: [
          "فعل بشروط غير محققة كتخطيط STRIPS فاسد",
          "لا علاقة بالتخطيط",
          "سرعة محمودة",
          "توحيد ناقص فقط",
        ],
        optionsEn: [
          "Action with unmet preconditions, like broken STRIPS planning",
          "Unrelated to planning",
          "Praiseworthy speed",
          "Incomplete unification only",
        ],
        answer: 0,
        explanationAr: "شروط أداة هي شروط فعل تخطيطي.",
        explanationEn: "Tool preconditions are planning action preconditions.",
      },
    ],
  },
];
