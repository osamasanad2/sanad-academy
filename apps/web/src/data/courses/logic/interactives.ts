import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for every logic lesson. */
export const logicInteractives: Record<string, LessonInteractive> = {
  "logic/what-is-mathematical-logic": {
    title: {
      ar: "محاكاة: من مقدمات إلى نتيجة لازمة",
      en: "Simulation: from premises to forced conclusion",
    },
    intro: {
      ar: "تتبع مقدمتين صادقتين تلزمان نتيجة في كل الحالات، ومثالًا مضادًا يهدم استدلالًا فاسدًا.",
      en: "Follow two true premises forcing a conclusion in all cases, and a counterexample destroying an invalid inference.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المقدمات",
          en: "Premises",
        },
        role: {
          ar: "نقطة الانطلاق",
          en: "Starting point",
        },
        detail: {
          ar: "أقوال نفترض صدقها لاختبار الانتقال.",
          en: "Statements assumed true to test the transition.",
        },
        examples: ["P → Q", "P"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "قاعدة الاستدلال",
          en: "Inference rule",
        },
        role: {
          ar: "انتقال مرخص",
          en: "Licensed transition",
        },
        detail: {
          ar: "شكل يضمن حفظ الصدق من مقدمات لنتيجة.",
          en: "Form guaranteeing truth preservation to conclusion.",
        },
        examples: ["modus ponens"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "النتيجة",
          en: "Conclusion",
        },
        role: {
          ar: "لازمة حتمًا",
          en: "Forced",
        },
        detail: {
          ar: "لا حالة تصدق فيها المقدمات وتكذب هي.",
          en: "No case with true premises and false conclusion.",
        },
        examples: ["Q"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "المثال المضاد",
          en: "Counterexample",
        },
        role: {
          ar: "هادم الصحة",
          en: "Validity destroyer",
        },
        detail: {
          ar: "حالة واحدة تكفي لنفي دعوى لزوم.",
          en: "One case suffices to refute a following claim.",
        },
        examples: ["counterexample"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "السلامة",
          en: "Soundness",
        },
        role: {
          ar: "صحة وصدق معًا",
          en: "Validity plus truth",
        },
        detail: {
          ar: "حجة سليمة نتيجتها صادقة بضمان كامل.",
          en: "Sound argument's conclusion is fully guaranteed true.",
        },
        examples: ["sound"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "المقدمات",
          en: "Premises",
        },
        body: {
          ar: "أقوال نفترض صدقها لاختبار الانتقال.",
          en: "Statements assumed true to test the transition.",
        },
        nodeIndex: 0,
        payload: "P → Q",
      },
      {
        title: {
          ar: "قاعدة الاستدلال",
          en: "Inference rule",
        },
        body: {
          ar: "شكل يضمن حفظ الصدق من مقدمات لنتيجة.",
          en: "Form guaranteeing truth preservation to conclusion.",
        },
        nodeIndex: 1,
        payload: "modus ponens",
      },
      {
        title: {
          ar: "النتيجة",
          en: "Conclusion",
        },
        body: {
          ar: "لا حالة تصدق فيها المقدمات وتكذب هي.",
          en: "No case with true premises and false conclusion.",
        },
        nodeIndex: 2,
        payload: "Q",
      },
      {
        title: {
          ar: "المثال المضاد",
          en: "Counterexample",
        },
        body: {
          ar: "حالة واحدة تكفي لنفي دعوى لزوم.",
          en: "One case suffices to refute a following claim.",
        },
        nodeIndex: 3,
        payload: "counterexample",
      },
      {
        title: {
          ar: "السلامة",
          en: "Soundness",
        },
        body: {
          ar: "حجة سليمة نتيجتها صادقة بضمان كامل.",
          en: "Sound argument's conclusion is fully guaranteed true.",
        },
        nodeIndex: 4,
        payload: "sound",
      },
    ],
  },
  "logic/propositions-connectives": {
    title: {
      ar: "محاكاة: روابط تبني قضية مركبة",
      en: "Simulation: connectives building a compound proposition",
    },
    intro: {
      ar: "تتبع قضيتين بسيطتين عبر نفي وعطف وفصل وشرط لتولد قيم مركبة.",
      en: "Follow two simple propositions through negation, conjunction, disjunction, and implication generating compound values.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "قضيتان P وQ",
          en: "Propositions P and Q",
        },
        role: {
          ar: "قيمتا صدق",
          en: "Truth values",
        },
        detail: {
          ar: "لبنات بسيطة معرّفة بجمل كاملة.",
          en: "Simple blocks defined by full sentences.",
        },
        examples: ["P", "Q"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "النفي ¬",
          en: "Negation ¬",
        },
        role: {
          ar: "قلب القيمة",
          en: "Flip value",
        },
        detail: {
          ar: "صادق يصبح كاذبًا والعكس.",
          en: "True becomes false and vice versa.",
        },
        examples: ["¬P"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "العطف ∧",
          en: "Conjunction ∧",
        },
        role: {
          ar: "الكل مطلوب",
          en: "All required",
        },
        detail: {
          ar: "يصدق فقط بصدق الطرفين معًا.",
          en: "True only when both sides hold.",
        },
        examples: ["P∧Q"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "الفصل ∨",
          en: "Disjunction ∨",
        },
        role: {
          ar: "أي يكفي",
          en: "Any suffices",
        },
        detail: {
          ar: "شامل يصدق بواحد أو كليهما.",
          en: "Inclusive, true with one or both.",
        },
        examples: ["P∨Q"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الشرط →",
          en: "Implication →",
        },
        role: {
          ar: "وعد مشروط",
          en: "Conditional promise",
        },
        detail: {
          ar: "يكذب فقط بوعد مكسور واحد.",
          en: "False only on one broken promise.",
        },
        examples: ["P→Q"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "قضيتان P وQ",
          en: "Propositions P and Q",
        },
        body: {
          ar: "لبنات بسيطة معرّفة بجمل كاملة.",
          en: "Simple blocks defined by full sentences.",
        },
        nodeIndex: 0,
        payload: "P",
      },
      {
        title: {
          ar: "النفي ¬",
          en: "Negation ¬",
        },
        body: {
          ar: "صادق يصبح كاذبًا والعكس.",
          en: "True becomes false and vice versa.",
        },
        nodeIndex: 1,
        payload: "¬P",
      },
      {
        title: {
          ar: "العطف ∧",
          en: "Conjunction ∧",
        },
        body: {
          ar: "يصدق فقط بصدق الطرفين معًا.",
          en: "True only when both sides hold.",
        },
        nodeIndex: 2,
        payload: "P∧Q",
      },
      {
        title: {
          ar: "الفصل ∨",
          en: "Disjunction ∨",
        },
        body: {
          ar: "شامل يصدق بواحد أو كليهما.",
          en: "Inclusive, true with one or both.",
        },
        nodeIndex: 3,
        payload: "P∨Q",
      },
      {
        title: {
          ar: "الشرط →",
          en: "Implication →",
        },
        body: {
          ar: "يكذب فقط بوعد مكسور واحد.",
          en: "False only on one broken promise.",
        },
        nodeIndex: 4,
        payload: "P→Q",
      },
    ],
  },
  "logic/truth-tables-tautology": {
    title: {
      ar: "محاكاة: جدول حقيقة يحسم صيغة",
      en: "Simulation: a truth table deciding a formula",
    },
    intro: {
      ar: "تتبع تقييمات متغيرين عبر صيغة مركبة حتى تصنيفها النهائي.",
      en: "Follow two variables' valuations through a compound formula to its final classification.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "التقييمات",
          en: "Valuations",
        },
        role: {
          ar: "كل التركيبات",
          en: "All combinations",
        },
        detail: {
          ar: "2^n سطرًا بترتيب ثنائي منهجي.",
          en: "2^n rows in systematic binary order.",
        },
        examples: ["2^n"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "أعمدة وسيطة",
          en: "Intermediate columns",
        },
        role: {
          ar: "صيغ جزئية",
          en: "Subformulas",
        },
        detail: {
          ar: "تحسب أجزاء الصيغة قبل نهائيتها.",
          en: "Formula parts computed before its final column.",
        },
        examples: ["steps"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "العمود النهائي",
          en: "Final column",
        },
        role: {
          ar: "قيم الصيغة",
          en: "Formula values",
        },
        detail: {
          ar: "نمط الصدق والكذب عبر الأسطر كلها.",
          en: "Truth pattern across all rows.",
        },
        examples: ["column"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "التصنيف",
          en: "Classification",
        },
        role: {
          ar: "ثلاثي حاسم",
          en: "Threefold verdict",
        },
        detail: {
          ar: "تحصيل أو تناقض أو عارضة بلا لبس.",
          en: "Tautology, contradiction, or contingency unambiguously.",
        },
        examples: ["classify"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "المثال المضاد",
          en: "Counterexample",
        },
        role: {
          ar: "سطر هادم",
          en: "Destroying row",
        },
        detail: {
          ar: "سطر واحد يهدم لزومًا أو تكافؤًا مدعى.",
          en: "One row destroys a claimed entailment or equivalence.",
        },
        examples: ["counterexample"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "التقييمات",
          en: "Valuations",
        },
        body: {
          ar: "2^n سطرًا بترتيب ثنائي منهجي.",
          en: "2^n rows in systematic binary order.",
        },
        nodeIndex: 0,
        payload: "2^n",
      },
      {
        title: {
          ar: "أعمدة وسيطة",
          en: "Intermediate columns",
        },
        body: {
          ar: "تحسب أجزاء الصيغة قبل نهائيتها.",
          en: "Formula parts computed before its final column.",
        },
        nodeIndex: 1,
        payload: "steps",
      },
      {
        title: {
          ar: "العمود النهائي",
          en: "Final column",
        },
        body: {
          ar: "نمط الصدق والكذب عبر الأسطر كلها.",
          en: "Truth pattern across all rows.",
        },
        nodeIndex: 2,
        payload: "column",
      },
      {
        title: {
          ar: "التصنيف",
          en: "Classification",
        },
        body: {
          ar: "تحصيل أو تناقض أو عارضة بلا لبس.",
          en: "Tautology, contradiction, or contingency unambiguously.",
        },
        nodeIndex: 3,
        payload: "classify",
      },
      {
        title: {
          ar: "المثال المضاد",
          en: "Counterexample",
        },
        body: {
          ar: "سطر واحد يهدم لزومًا أو تكافؤًا مدعى.",
          en: "One row destroys a claimed entailment or equivalence.",
        },
        nodeIndex: 4,
        payload: "counterexample",
      },
    ],
  },
  "logic/implication-equivalence-contrapositive": {
    title: {
      ar: "محاكاة: وعد شرطي وعكس نقيضه",
      en: "Simulation: a conditional promise and its contrapositive",
    },
    intro: {
      ar: "تتبع وعدًا يصدق ويكذب بحالاته، وعكس نقيض يطابقه، وعكسًا يخالفه بمثال مضاد.",
      en: "Follow a promise holding and breaking across cases, a contrapositive matching it, and a converse refuted by counterexample.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المقدم P",
          en: "Antecedent P",
        },
        role: {
          ar: "شرط الوعد",
          en: "Promise condition",
        },
        detail: {
          ar: "تحققه يختبر الوعد ويطالب بالنتيجة.",
          en: "Its holding tests the promise and demands the result.",
        },
        examples: ["P"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "التالي Q",
          en: "Consequent Q",
        },
        role: {
          ar: "نتيجة موعودة",
          en: "Promised result",
        },
        detail: {
          ar: "غيابها مع تحقق P وعد مكسور وحيد.",
          en: "Its absence with P true is the sole broken promise.",
        },
        examples: ["Q"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "عكس النقيض",
          en: "Contrapositive",
        },
        role: {
          ar: "مكافئ تمامًا",
          en: "Fully equivalent",
        },
        detail: {
          ar: "غياب Q يلزم غياب P بنفس جدول الحقيقة.",
          en: "Absent Q forces absent P, same truth table.",
        },
        examples: ["¬Q→¬P"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "العكس المغالط",
          en: "Fallacious converse",
        },
        role: {
          ar: "اتجاه معاكس",
          en: "Reverse direction",
        },
        detail: {
          ar: "تحقق Q لا يثبت P لأسباب بديلة.",
          en: "Q holding does not prove P, alternative causes exist.",
        },
        examples: ["Q→P"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "ضروري وكافٍ",
          en: "Necessary and sufficient",
        },
        role: {
          ar: "اتجاهان متقابلان",
          en: "Opposite directions",
        },
        detail: {
          ar: "ترجمة اتجاه صحيحة تحفظ مواصفة وبرهانًا.",
          en: "Correct direction translation preserves spec and proof.",
        },
        examples: ["only if"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "المقدم P",
          en: "Antecedent P",
        },
        body: {
          ar: "تحققه يختبر الوعد ويطالب بالنتيجة.",
          en: "Its holding tests the promise and demands the result.",
        },
        nodeIndex: 0,
        payload: "P",
      },
      {
        title: {
          ar: "التالي Q",
          en: "Consequent Q",
        },
        body: {
          ar: "غيابها مع تحقق P وعد مكسور وحيد.",
          en: "Its absence with P true is the sole broken promise.",
        },
        nodeIndex: 1,
        payload: "Q",
      },
      {
        title: {
          ar: "عكس النقيض",
          en: "Contrapositive",
        },
        body: {
          ar: "غياب Q يلزم غياب P بنفس جدول الحقيقة.",
          en: "Absent Q forces absent P, same truth table.",
        },
        nodeIndex: 2,
        payload: "¬Q→¬P",
      },
      {
        title: {
          ar: "العكس المغالط",
          en: "Fallacious converse",
        },
        body: {
          ar: "تحقق Q لا يثبت P لأسباب بديلة.",
          en: "Q holding does not prove P, alternative causes exist.",
        },
        nodeIndex: 3,
        payload: "Q→P",
      },
      {
        title: {
          ar: "ضروري وكافٍ",
          en: "Necessary and sufficient",
        },
        body: {
          ar: "ترجمة اتجاه صحيحة تحفظ مواصفة وبرهانًا.",
          en: "Correct direction translation preserves spec and proof.",
        },
        nodeIndex: 4,
        payload: "only if",
      },
    ],
  },
  "logic/equivalence-laws-simplification": {
    title: {
      ar: "محاكاة: تبسيط صيغة بقوانين مسماة",
      en: "Simulation: simplifying a formula by named laws",
    },
    intro: {
      ar: "تتبع صيغة معقدة تختصر بدي مورغان وتوزيع وتكملة حتى صورة بسيطة مكافئة.",
      en: "Follow a complex formula shrinking by De Morgan, distribution, and complement to a simple equivalent form.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الصيغة المعقدة",
          en: "Complex formula",
        },
        role: {
          ar: "نفي مركب",
          en: "Negated compound",
        },
        detail: {
          ar: "أقواس ونفي خارجي يخفيان بنية بسيطة.",
          en: "Parentheses and outer negation hide simple structure.",
        },
        examples: ["¬(P∨¬Q)∨P"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "دي مورغان",
          en: "De Morgan",
        },
        role: {
          ar: "دفع نفي للداخل",
          en: "Push negation inward",
        },
        detail: {
          ar: "نفي أجزاء وقلب رابط يكشف بنية.",
          en: "Negating parts and flipping connective reveals structure.",
        },
        examples: ["(¬P∧Q)∨P"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "توزيع",
          en: "Distribution",
        },
        role: {
          ar: "نشر فصل",
          en: "Spread disjunction",
        },
        detail: {
          ar: "يظهر تكملة ¬P∨P تحصيلًا صريحًا.",
          en: "Complement ¬P∨P appears as explicit tautology.",
        },
        examples: ["⊤∧(Q∨P)"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "حياد",
          en: "Identity",
        },
        role: {
          ar: "حذف تحصيل",
          en: "Delete tautology",
        },
        detail: {
          ar: "عطف مع ⊤ يبقي الطرف الآخر وحده.",
          en: "Conjunction with ⊤ keeps the other side alone.",
        },
        examples: ["Q∨P"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "تحقق جدول",
          en: "Table verification",
        },
        role: {
          ar: "تطابق أعمدة",
          en: "Column match",
        },
        detail: {
          ar: "تعداد كامل يبرهن تكافؤ بداية ونهاية.",
          en: "Full enumeration proves start-end equivalence.",
        },
        examples: ["equivalent"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "الصيغة المعقدة",
          en: "Complex formula",
        },
        body: {
          ar: "أقواس ونفي خارجي يخفيان بنية بسيطة.",
          en: "Parentheses and outer negation hide simple structure.",
        },
        nodeIndex: 0,
        payload: "¬(P∨¬Q)∨P",
      },
      {
        title: {
          ar: "دي مورغان",
          en: "De Morgan",
        },
        body: {
          ar: "نفي أجزاء وقلب رابط يكشف بنية.",
          en: "Negating parts and flipping connective reveals structure.",
        },
        nodeIndex: 1,
        payload: "(¬P∧Q)∨P",
      },
      {
        title: {
          ar: "توزيع",
          en: "Distribution",
        },
        body: {
          ar: "يظهر تكملة ¬P∨P تحصيلًا صريحًا.",
          en: "Complement ¬P∨P appears as explicit tautology.",
        },
        nodeIndex: 2,
        payload: "⊤∧(Q∨P)",
      },
      {
        title: {
          ar: "حياد",
          en: "Identity",
        },
        body: {
          ar: "عطف مع ⊤ يبقي الطرف الآخر وحده.",
          en: "Conjunction with ⊤ keeps the other side alone.",
        },
        nodeIndex: 3,
        payload: "Q∨P",
      },
      {
        title: {
          ar: "تحقق جدول",
          en: "Table verification",
        },
        body: {
          ar: "تعداد كامل يبرهن تكافؤ بداية ونهاية.",
          en: "Full enumeration proves start-end equivalence.",
        },
        nodeIndex: 4,
        payload: "equivalent",
      },
    ],
  },
  "logic/normal-forms-sat": {
    title: {
      ar: "محاكاة: فاحص SAT يبحث نموذجًا",
      en: "Simulation: a SAT solver searching for a model",
    },
    intro: {
      ar: "تتبع اختيار متغير وانتشار وحدة وتعارض وتراجع حتى نموذج مرضٍ أو إثبات استحالة.",
      en: "Follow variable choice, unit propagation, conflict, and backtracking to a satisfying model or impossibility proof.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "قيود CNF",
          en: "CNF constraints",
        },
        role: {
          ar: "فصول يجب إرضاؤها",
          en: "Clauses to satisfy",
        },
        detail: {
          ar: "كل فصل قيد على متغيرات موقعة.",
          en: "Each clause constrains signed variables.",
        },
        examples: ["CNF"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "اختيار متغير",
          en: "Variable choice",
        },
        role: {
          ar: "فرض قيمة",
          en: "Assign a value",
        },
        detail: {
          ar: "بحث يفرع على متغير واعد أولًا.",
          en: "Search branches on a promising variable first.",
        },
        examples: ["branch"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "انتشار وحدة",
          en: "Unit propagation",
        },
        role: {
          ar: "إجبار متسلسل",
          en: "Forcing chain",
        },
        detail: {
          ar: "فصول شبه محسومة تجبر قيمًا تباعًا.",
          en: "Nearly settled clauses force values in cascade.",
        },
        examples: ["propagate"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "تعارض وتعلم",
          en: "Conflict and learning",
        },
        role: {
          ar: "تراجع ذكي",
          en: "Smart backtrack",
        },
        detail: {
          ar: "قيد متعلم يمنع تكرار فشل مشابه.",
          en: "Learned clause prevents repeating similar failure.",
        },
        examples: ["learn"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "نموذج أو استحالة",
          en: "Model or impossibility",
        },
        role: {
          ar: "حكم حاسم",
          en: "Decisive verdict",
        },
        detail: {
          ar: "تقييم مرضٍ أو إثبات عدم إرضاء كامل.",
          en: "Satisfying valuation or full unsatisfiability proof.",
        },
        examples: ["SAT/UNSAT"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "قيود CNF",
          en: "CNF constraints",
        },
        body: {
          ar: "كل فصل قيد على متغيرات موقعة.",
          en: "Each clause constrains signed variables.",
        },
        nodeIndex: 0,
        payload: "CNF",
      },
      {
        title: {
          ar: "اختيار متغير",
          en: "Variable choice",
        },
        body: {
          ar: "بحث يفرع على متغير واعد أولًا.",
          en: "Search branches on a promising variable first.",
        },
        nodeIndex: 1,
        payload: "branch",
      },
      {
        title: {
          ar: "انتشار وحدة",
          en: "Unit propagation",
        },
        body: {
          ar: "فصول شبه محسومة تجبر قيمًا تباعًا.",
          en: "Nearly settled clauses force values in cascade.",
        },
        nodeIndex: 2,
        payload: "propagate",
      },
      {
        title: {
          ar: "تعارض وتعلم",
          en: "Conflict and learning",
        },
        body: {
          ar: "قيد متعلم يمنع تكرار فشل مشابه.",
          en: "Learned clause prevents repeating similar failure.",
        },
        nodeIndex: 3,
        payload: "learn",
      },
      {
        title: {
          ar: "نموذج أو استحالة",
          en: "Model or impossibility",
        },
        body: {
          ar: "تقييم مرضٍ أو إثبات عدم إرضاء كامل.",
          en: "Satisfying valuation or full unsatisfiability proof.",
        },
        nodeIndex: 4,
        payload: "SAT/UNSAT",
      },
    ],
  },
  "logic/predicates-quantifiers": {
    title: {
      ar: "محاكاة: مكممات تجوب مجالًا",
      en: "Simulation: quantifiers sweeping a domain",
    },
    intro: {
      ar: "تتبع كليًا يفحص كل عنصر ووجوديًا يتوقف عند شاهد واحد.",
      en: "Follow a universal checking every element and an existential stopping at one witness.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المجال",
          en: "Domain",
        },
        role: {
          ar: "قيم ممكنة",
          en: "Possible values",
        },
        detail: {
          ar: "مجموعة معلنة يجوبها المكمم.",
          en: "Declared set the quantifier sweeps.",
        },
        examples: ["domain"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "المحمول P(x)",
          en: "Predicate P(x)",
        },
        role: {
          ar: "خاصية بمتغير",
          en: "Property with variable",
        },
        detail: {
          ar: "يصدق أو يكذب لكل عنصر مجال.",
          en: "True or false for each domain element.",
        },
        examples: ["P(x)"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "الكلي ∀",
          en: "Universal ∀",
        },
        role: {
          ar: "كل عنصر",
          en: "Every element",
        },
        detail: {
          ar: "عنصر مضاد واحد يكذبه كاملًا.",
          en: "One counterexample element falsifies it wholly.",
        },
        examples: ["∀"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "الوجودي ∃",
          en: "Existential ∃",
        },
        role: {
          ar: "شاهد واحد يكفي",
          en: "One witness suffices",
        },
        detail: {
          ar: "عنصر محقق واحد يصدقه كاملًا.",
          en: "One satisfying element makes it fully true.",
        },
        examples: ["∃"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "ترجمة مقيدة",
          en: "Restricted translation",
        },
        role: {
          ar: "شرط كلي وعطف وجودي",
          en: "Universal implication, existential conjunction",
        },
        detail: {
          ar: "رابط صحيح يحفظ قصد جملة طبيعية.",
          en: "Correct connective preserves natural sentence intent.",
        },
        examples: ["→ / ∧"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "المجال",
          en: "Domain",
        },
        body: {
          ar: "مجموعة معلنة يجوبها المكمم.",
          en: "Declared set the quantifier sweeps.",
        },
        nodeIndex: 0,
        payload: "domain",
      },
      {
        title: {
          ar: "المحمول P(x)",
          en: "Predicate P(x)",
        },
        body: {
          ar: "يصدق أو يكذب لكل عنصر مجال.",
          en: "True or false for each domain element.",
        },
        nodeIndex: 1,
        payload: "P(x)",
      },
      {
        title: {
          ar: "الكلي ∀",
          en: "Universal ∀",
        },
        body: {
          ar: "عنصر مضاد واحد يكذبه كاملًا.",
          en: "One counterexample element falsifies it wholly.",
        },
        nodeIndex: 2,
        payload: "∀",
      },
      {
        title: {
          ar: "الوجودي ∃",
          en: "Existential ∃",
        },
        body: {
          ar: "عنصر محقق واحد يصدقه كاملًا.",
          en: "One satisfying element makes it fully true.",
        },
        nodeIndex: 3,
        payload: "∃",
      },
      {
        title: {
          ar: "ترجمة مقيدة",
          en: "Restricted translation",
        },
        body: {
          ar: "رابط صحيح يحفظ قصد جملة طبيعية.",
          en: "Correct connective preserves natural sentence intent.",
        },
        nodeIndex: 4,
        payload: "→ / ∧",
      },
    ],
  },
  "logic/quantifier-negation-nested": {
    title: {
      ar: "محاكاة: نفي يعبر مكممات متداخلة",
      en: "Simulation: negation crossing nested quantifiers",
    },
    intro: {
      ar: "تتبع نفيًا يدخل صيغة متداخلة فيقلب كل مكمم حتى يستقر على المحمول.",
      en: "Follow negation entering a nested formula flipping each quantifier until resting on the predicate.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "نفي خارجي",
          en: "Outer negation",
        },
        role: {
          ar: "¬∀x∃y",
          en: "¬∀x∃y",
        },
        detail: {
          ar: "يبدأ دفع نفي من خارج صيغة كاملة.",
          en: "Negation pushing begins outside the whole formula.",
        },
        examples: ["¬"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "قلب كلي",
          en: "Flip universal",
        },
        role: {
          ar: "∀ تصبح ∃",
          en: "∀ becomes ∃",
        },
        detail: {
          ar: "ليس الكل يعني شاهدًا مخالفًا.",
          en: "Not-all means a counterexample witness.",
        },
        examples: ["∃x"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "قلب وجودي",
          en: "Flip existential",
        },
        role: {
          ar: "∃ تصبح ∀",
          en: "∃ becomes ∀",
        },
        detail: {
          ar: "نفي وجود داخل يعني كل لا.",
          en: "Negated inner existence means all-not.",
        },
        examples: ["∀y"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "نفي محمول",
          en: "Predicate negation",
        },
        role: {
          ar: "استقرار أخير",
          en: "Final resting",
        },
        detail: {
          ar: "نفي على محمول فقط صيغة طبيعية.",
          en: "Negation on predicate only, normal form.",
        },
        examples: ["¬P"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "اعتماد شاهد",
          en: "Witness dependence",
        },
        role: {
          ar: "ترتيب معنى",
          en: "Order meaning",
        },
        detail: {
          ar: "ترتيب نهائي يحدد شاهدًا معتمدًا أو موحدًا.",
          en: "Final order decides dependent or uniform witness.",
        },
        examples: ["∀∃ / ∃∀"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "نفي خارجي",
          en: "Outer negation",
        },
        body: {
          ar: "يبدأ دفع نفي من خارج صيغة كاملة.",
          en: "Negation pushing begins outside the whole formula.",
        },
        nodeIndex: 0,
        payload: "¬",
      },
      {
        title: {
          ar: "قلب كلي",
          en: "Flip universal",
        },
        body: {
          ar: "ليس الكل يعني شاهدًا مخالفًا.",
          en: "Not-all means a counterexample witness.",
        },
        nodeIndex: 1,
        payload: "∃x",
      },
      {
        title: {
          ar: "قلب وجودي",
          en: "Flip existential",
        },
        body: {
          ar: "نفي وجود داخل يعني كل لا.",
          en: "Negated inner existence means all-not.",
        },
        nodeIndex: 2,
        payload: "∀y",
      },
      {
        title: {
          ar: "نفي محمول",
          en: "Predicate negation",
        },
        body: {
          ar: "نفي على محمول فقط صيغة طبيعية.",
          en: "Negation on predicate only, normal form.",
        },
        nodeIndex: 3,
        payload: "¬P",
      },
      {
        title: {
          ar: "اعتماد شاهد",
          en: "Witness dependence",
        },
        body: {
          ar: "ترتيب نهائي يحدد شاهدًا معتمدًا أو موحدًا.",
          en: "Final order decides dependent or uniform witness.",
        },
        nodeIndex: 4,
        payload: "∀∃ / ∃∀",
      },
    ],
  },
  "logic/arguments-inference-rules": {
    title: {
      ar: "محاكاة: سلسلة استدلال موثقة",
      en: "Simulation: a documented inference chain",
    },
    intro: {
      ar: "تتبع مقدمات تتحول بقواعد مسماة خطوة خطوة حتى نتيجة مضمونة.",
      en: "Follow premises transformed by named rules step by step to a guaranteed conclusion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المقدمات",
          en: "Premises",
        },
        role: {
          ar: "حقائق منطلق",
          en: "Starting facts",
        },
        detail: {
          ar: "شروط ووقائع نفترض صدقها للفحص.",
          en: "Conditions and facts assumed true for checking.",
        },
        examples: ["P→Q", "P"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "وضع مقدم",
          en: "Modus ponens",
        },
        role: {
          ar: "استنتاج تالٍ",
          en: "Conclude consequent",
        },
        detail: {
          ar: "تحقق مقدم يطلق نتيجة شرطه.",
          en: "Antecedent holding releases its implication's result.",
        },
        examples: ["Q"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "قياس افتراضي",
          en: "Hypothetical syllogism",
        },
        role: {
          ar: "تسلسل شروط",
          en: "Chain implications",
        },
        detail: {
          ar: "شرطان متصلان يختصران لشرط واحد.",
          en: "Two linked implications shorten to one.",
        },
        examples: ["P→R"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "رفع تالٍ",
          en: "Modus tollens",
        },
        role: {
          ar: "نفي نتيجة ينفي مقدمًا",
          en: "Negated result negates antecedent",
        },
        detail: {
          ar: "غياب نتيجة يهدم تحقق شرطها.",
          en: "Absent result destroys its condition's holding.",
        },
        examples: ["¬P"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "نتيجة مضمونة",
          en: "Guaranteed conclusion",
        },
        role: {
          ar: "سلسلة موثقة",
          en: "Documented chain",
        },
        detail: {
          ar: "كل خطوة قاعدة مسماة قابلة تدقيق.",
          en: "Every step a named auditable rule.",
        },
        examples: ["proof"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "المقدمات",
          en: "Premises",
        },
        body: {
          ar: "شروط ووقائع نفترض صدقها للفحص.",
          en: "Conditions and facts assumed true for checking.",
        },
        nodeIndex: 0,
        payload: "P→Q",
      },
      {
        title: {
          ar: "وضع مقدم",
          en: "Modus ponens",
        },
        body: {
          ar: "تحقق مقدم يطلق نتيجة شرطه.",
          en: "Antecedent holding releases its implication's result.",
        },
        nodeIndex: 1,
        payload: "Q",
      },
      {
        title: {
          ar: "قياس افتراضي",
          en: "Hypothetical syllogism",
        },
        body: {
          ar: "شرطان متصلان يختصران لشرط واحد.",
          en: "Two linked implications shorten to one.",
        },
        nodeIndex: 2,
        payload: "P→R",
      },
      {
        title: {
          ar: "رفع تالٍ",
          en: "Modus tollens",
        },
        body: {
          ar: "غياب نتيجة يهدم تحقق شرطها.",
          en: "Absent result destroys its condition's holding.",
        },
        nodeIndex: 3,
        payload: "¬P",
      },
      {
        title: {
          ar: "نتيجة مضمونة",
          en: "Guaranteed conclusion",
        },
        body: {
          ar: "كل خطوة قاعدة مسماة قابلة تدقيق.",
          en: "Every step a named auditable rule.",
        },
        nodeIndex: 4,
        payload: "proof",
      },
    ],
  },
  "logic/proof-methods": {
    title: {
      ar: "محاكاة: اختيار طريقة برهان ببنية دعوى",
      en: "Simulation: choosing proof method by claim structure",
    },
    intro: {
      ar: "تتبع دعوى تُفحص بنيتها فتختار مباشرًا أو عكس نقيض أو تناقضًا أو حالات.",
      en: "Follow a claim whose structure is examined, choosing direct, contrapositive, contradiction, or cases.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الدعوى وبنيتها",
          en: "Claim and structure",
        },
        role: {
          ar: "شرط ونفي وحالات",
          en: "Implication, negation, cases",
        },
        detail: {
          ar: "بنية دعوى إشارة طريقة أولى.",
          en: "Claim structure is the first method signal.",
        },
        examples: ["P→Q"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "مباشر",
          en: "Direct",
        },
        role: {
          ar: "فرض لتعريف لاشتقاق",
          en: "Hypothesis, definition, derivation",
        },
        detail: {
          ar: "فتح تعريفات يبني نتيجة خطوة خطوة.",
          en: "Unfolding definitions builds conclusion step by step.",
        },
        examples: ["direct"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "عكس نقيض",
          en: "Contrapositive",
        },
        role: {
          ar: "نفي أسهل بنية",
          en: "Easier negated structure",
        },
        detail: {
          ar: "مكافئ أصل ببرهان ألطف تناولًا.",
          en: "Equivalent to original with friendlier proof.",
        },
        examples: ["¬Q→¬P"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "تناقض",
          en: "Contradiction",
        },
        role: {
          ar: "افتراض نفي واستحالة",
          en: "Assume negation, impossibility",
        },
        detail: {
          ar: "استحالة مشتقة تثبت دعوى أصلية.",
          en: "Derived impossibility proves original claim.",
        },
        examples: ["contradiction"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "حالات شاملة",
          en: "Exhaustive cases",
        },
        role: {
          ar: "تقسيم بلا فجوة",
          en: "Gapless split",
        },
        detail: {
          ar: "كل حالة مبرهنة ومجال مغطى كاملًا.",
          en: "Each case proven, domain fully covered.",
        },
        examples: ["cases"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "الدعوى وبنيتها",
          en: "Claim and structure",
        },
        body: {
          ar: "بنية دعوى إشارة طريقة أولى.",
          en: "Claim structure is the first method signal.",
        },
        nodeIndex: 0,
        payload: "P→Q",
      },
      {
        title: {
          ar: "مباشر",
          en: "Direct",
        },
        body: {
          ar: "فتح تعريفات يبني نتيجة خطوة خطوة.",
          en: "Unfolding definitions builds conclusion step by step.",
        },
        nodeIndex: 1,
        payload: "direct",
      },
      {
        title: {
          ar: "عكس نقيض",
          en: "Contrapositive",
        },
        body: {
          ar: "مكافئ أصل ببرهان ألطف تناولًا.",
          en: "Equivalent to original with friendlier proof.",
        },
        nodeIndex: 2,
        payload: "¬Q→¬P",
      },
      {
        title: {
          ar: "تناقض",
          en: "Contradiction",
        },
        body: {
          ar: "استحالة مشتقة تثبت دعوى أصلية.",
          en: "Derived impossibility proves original claim.",
        },
        nodeIndex: 3,
        payload: "contradiction",
      },
      {
        title: {
          ar: "حالات شاملة",
          en: "Exhaustive cases",
        },
        body: {
          ar: "كل حالة مبرهنة ومجال مغطى كاملًا.",
          en: "Each case proven, domain fully covered.",
        },
        nodeIndex: 4,
        payload: "cases",
      },
    ],
  },
  "logic/mathematical-induction": {
    title: {
      ar: "محاكاة: دومينو استقراء يسقط كله",
      en: "Simulation: induction dominoes all falling",
    },
    intro: {
      ar: "تتبع قاعدة تسقط أول دومينو وانتقالًا يسقط كل تالٍ حتى دعوى عامة كاملة.",
      en: "Follow a base toppling the first domino and a step toppling each next to a complete general claim.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "القاعدة",
          en: "Base",
        },
        role: {
          ar: "أول دومينو",
          en: "First domino",
        },
        detail: {
          ar: "دعوى عند أصغر قيمة مبرهنة مباشرة.",
          en: "Claim at smallest value proven directly.",
        },
        examples: ["P(1)"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "فرض الاستقراء",
          en: "Induction hypothesis",
        },
        role: {
          ar: "افتراض مؤقت عند k",
          en: "Temporary assumption at k",
        },
        detail: {
          ar: "نفترض دعوى عند k لاشتقاق تاليها فقط.",
          en: "Assume claim at k only to derive its next.",
        },
        examples: ["P(k)"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "الانتقال",
          en: "Inductive step",
        },
        role: {
          ar: "كل ساقط يسقط تاليًا",
          en: "Each falling topples next",
        },
        detail: {
          ar: "اشتقاق P(k+1) من فرض وتعريفات.",
          en: "Deriving P(k+1) from hypothesis and definitions.",
        },
        examples: ["P(k+1)"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "الدعوى العامة",
          en: "General claim",
        },
        role: {
          ar: "كل دومينو ساقط",
          en: "All dominoes fallen",
        },
        detail: {
          ar: "كل طبيعي مغطى بلا فحص لا نهائي.",
          en: "Every natural covered without infinite checking.",
        },
        examples: ["∀n P(n)"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "ثابت حلقة",
          en: "Loop invariant",
        },
        role: {
          ar: "استقراء برمجي",
          en: "Program induction",
        },
        detail: {
          ar: "يصدق قبل حلقة ويحفظ ويختم بنتيجة.",
          en: "True before loop, preserved, concludes with result.",
        },
        examples: ["invariant"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "القاعدة",
          en: "Base",
        },
        body: {
          ar: "دعوى عند أصغر قيمة مبرهنة مباشرة.",
          en: "Claim at smallest value proven directly.",
        },
        nodeIndex: 0,
        payload: "P(1)",
      },
      {
        title: {
          ar: "فرض الاستقراء",
          en: "Induction hypothesis",
        },
        body: {
          ar: "نفترض دعوى عند k لاشتقاق تاليها فقط.",
          en: "Assume claim at k only to derive its next.",
        },
        nodeIndex: 1,
        payload: "P(k)",
      },
      {
        title: {
          ar: "الانتقال",
          en: "Inductive step",
        },
        body: {
          ar: "اشتقاق P(k+1) من فرض وتعريفات.",
          en: "Deriving P(k+1) from hypothesis and definitions.",
        },
        nodeIndex: 2,
        payload: "P(k+1)",
      },
      {
        title: {
          ar: "الدعوى العامة",
          en: "General claim",
        },
        body: {
          ar: "كل طبيعي مغطى بلا فحص لا نهائي.",
          en: "Every natural covered without infinite checking.",
        },
        nodeIndex: 3,
        payload: "∀n P(n)",
      },
      {
        title: {
          ar: "ثابت حلقة",
          en: "Loop invariant",
        },
        body: {
          ar: "يصدق قبل حلقة ويحفظ ويختم بنتيجة.",
          en: "True before loop, preserved, concludes with result.",
        },
        nodeIndex: 4,
        payload: "invariant",
      },
    ],
  },
  "logic/natural-deduction-formal-proof": {
    title: {
      ar: "محاكاة: مدقق براهين يدقق خطوات",
      en: "Simulation: a proof checker auditing steps",
    },
    intro: {
      ar: "تتبع برهانًا مرقمًا يمر بمدقق يقبل قواعد صحيحة ويرفض مغالطة مشابهة.",
      en: "Follow a numbered proof through a checker accepting valid rules and rejecting a resembling fallacy.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "مقدمات وافتراضات",
          en: "Premises and assumptions",
        },
        role: {
          ar: "نطاق معلن",
          en: "Declared scope",
        },
        detail: {
          ar: "كل افتراض مؤقت معروف حدود استخدامه.",
          en: "Each temporary assumption has known usage bounds.",
        },
        examples: ["assume"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "قواعد إدخال",
          en: "Introduction rules",
        },
        role: {
          ar: "بناء روابط",
          en: "Build connectives",
        },
        detail: {
          ar: "عطف وشرط يبنيان من مكوناتهما.",
          en: "Conjunction and implication built from components.",
        },
        examples: ["intro"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "قواعد إزالة",
          en: "Elimination rules",
        },
        role: {
          ar: "استخدام روابط",
          en: "Use connectives",
        },
        detail: {
          ar: "شرط يستخدم بوضع مقدم لنتيجة.",
          en: "Implication used by modus ponens to a result.",
        },
        examples: ["elim"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "تفريغ افتراض",
          en: "Assumption discharge",
        },
        role: {
          ar: "إغلاق نطاق",
          en: "Close scope",
        },
        detail: {
          ar: "افتراض مؤقت يتحول لشرط عام.",
          en: "Temporary assumption becomes general implication.",
        },
        examples: ["discharge"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "حكم مدقق",
          en: "Checker verdict",
        },
        role: {
          ar: "قبول أو رفض",
          en: "Accept or reject",
        },
        detail: {
          ar: "كل خطوة مدققة أو مغالطة مرفوضة فورًا.",
          en: "Each step audited or fallacy rejected instantly.",
        },
        examples: ["kernel"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "مقدمات وافتراضات",
          en: "Premises and assumptions",
        },
        body: {
          ar: "كل افتراض مؤقت معروف حدود استخدامه.",
          en: "Each temporary assumption has known usage bounds.",
        },
        nodeIndex: 0,
        payload: "assume",
      },
      {
        title: {
          ar: "قواعد إدخال",
          en: "Introduction rules",
        },
        body: {
          ar: "عطف وشرط يبنيان من مكوناتهما.",
          en: "Conjunction and implication built from components.",
        },
        nodeIndex: 1,
        payload: "intro",
      },
      {
        title: {
          ar: "قواعد إزالة",
          en: "Elimination rules",
        },
        body: {
          ar: "شرط يستخدم بوضع مقدم لنتيجة.",
          en: "Implication used by modus ponens to a result.",
        },
        nodeIndex: 2,
        payload: "elim",
      },
      {
        title: {
          ar: "تفريغ افتراض",
          en: "Assumption discharge",
        },
        body: {
          ar: "افتراض مؤقت يتحول لشرط عام.",
          en: "Temporary assumption becomes general implication.",
        },
        nodeIndex: 3,
        payload: "discharge",
      },
      {
        title: {
          ar: "حكم مدقق",
          en: "Checker verdict",
        },
        body: {
          ar: "كل خطوة مدققة أو مغالطة مرفوضة فورًا.",
          en: "Each step audited or fallacy rejected instantly.",
        },
        nodeIndex: 4,
        payload: "kernel",
      },
    ],
  },
  "logic/boolean-algebra-circuits": {
    title: {
      ar: "محاكاة: من جدول حقيقة لدائرة مبسطة",
      en: "Simulation: from truth table to simplified circuit",
    },
    intro: {
      ar: "تتبع مواصفة تصبح خريطة كارنو فتجميعًا فبوابات أقل مختبرة شاملًا.",
      en: "Follow a specification becoming a Karnaugh map, grouping, then fewer gates exhaustively tested.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "مواصفة جدول",
          en: "Table specification",
        },
        role: {
          ar: "مخرج لكل مدخل",
          en: "Output per input",
        },
        detail: {
          ar: "جدول حقيقة يعرّف وظيفة مطلوبة كاملة.",
          en: "Truth table defines the full required function.",
        },
        examples: ["spec"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "خريطة كارنو",
          en: "Karnaugh map",
        },
        role: {
          ar: "تجاور غراي",
          en: "Gray adjacency",
        },
        detail: {
          ar: "خلايا متجاورة تختلف بمتغير واحد فقط.",
          en: "Neighboring cells differ in one variable only.",
        },
        examples: ["K-map"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "تجميع قوى اثنين",
          en: "Power-of-two grouping",
        },
        role: {
          ar: "حذف متغيرات",
          en: "Delete variables",
        },
        detail: {
          ar: "مجموعات أكبر تعبيرات أبسط وبوابات أقل.",
          en: "Larger groups, simpler expressions, fewer gates.",
        },
        examples: ["group"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "بوابات شاملة",
          en: "Universal gates",
        },
        role: {
          ar: "خلايا قياسية",
          en: "Standard cells",
        },
        detail: {
          ar: "NAND وNOR تبنيان دائرة كاملة.",
          en: "NAND and NOR build the whole circuit.",
        },
        examples: ["NAND"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "اختبار شامل",
          en: "Exhaustive testing",
        },
        role: {
          ar: "كل مدخلات",
          en: "All inputs",
        },
        detail: {
          ar: "تطابق وظيفة أصلية ومبسطة بلا استثناء.",
          en: "Original and simplified functions match without exception.",
        },
        examples: ["verify"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "مواصفة جدول",
          en: "Table specification",
        },
        body: {
          ar: "جدول حقيقة يعرّف وظيفة مطلوبة كاملة.",
          en: "Truth table defines the full required function.",
        },
        nodeIndex: 0,
        payload: "spec",
      },
      {
        title: {
          ar: "خريطة كارنو",
          en: "Karnaugh map",
        },
        body: {
          ar: "خلايا متجاورة تختلف بمتغير واحد فقط.",
          en: "Neighboring cells differ in one variable only.",
        },
        nodeIndex: 1,
        payload: "K-map",
      },
      {
        title: {
          ar: "تجميع قوى اثنين",
          en: "Power-of-two grouping",
        },
        body: {
          ar: "مجموعات أكبر تعبيرات أبسط وبوابات أقل.",
          en: "Larger groups, simpler expressions, fewer gates.",
        },
        nodeIndex: 2,
        payload: "group",
      },
      {
        title: {
          ar: "بوابات شاملة",
          en: "Universal gates",
        },
        body: {
          ar: "NAND وNOR تبنيان دائرة كاملة.",
          en: "NAND and NOR build the whole circuit.",
        },
        nodeIndex: 3,
        payload: "NAND",
      },
      {
        title: {
          ar: "اختبار شامل",
          en: "Exhaustive testing",
        },
        body: {
          ar: "تطابق وظيفة أصلية ومبسطة بلا استثناء.",
          en: "Original and simplified functions match without exception.",
        },
        nodeIndex: 4,
        payload: "verify",
      },
    ],
  },
  "logic/first-order-logic-models": {
    title: {
      ar: "محاكاة: صيغة تُفسَّر في نموذج",
      en: "Simulation: a formula interpreted in a model",
    },
    intro: {
      ar: "تتبع رموز صيغة تتلقى تفسيرًا في عالم صغير حتى حكم صدق نهائي.",
      en: "Follow formula symbols receiving interpretation in a small world to a final truth verdict.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الصيغة",
          en: "Formula",
        },
        role: {
          ar: "رموز وروابط ومكممات",
          en: "Symbols, connectives, quantifiers",
        },
        detail: {
          ar: "بنية نحوية تنتظر تفسيرًا دلاليًا.",
          en: "Syntactic structure awaiting semantic interpretation.",
        },
        examples: ["∀x P(x)"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "المجال",
          en: "Domain",
        },
        role: {
          ar: "أفراد عالم",
          en: "World individuals",
        },
        detail: {
          ar: "مجموعة قيم متغيرات ممكنة كاملة.",
          en: "Complete set of possible variable values.",
        },
        examples: ["domain"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "تفسير رموز",
          en: "Symbol interpretation",
        },
        role: {
          ar: "ثوابت ودوال ومحمولات",
          en: "Constants, functions, predicates",
        },
        detail: {
          ar: "كل رمز يتلقى معنى ملموسًا في عالم.",
          en: "Each symbol receives concrete meaning in a world.",
        },
        examples: ["interpretation"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "حساب صدق",
          en: "Truth computation",
        },
        role: {
          ar: "من ذرات لمركبات",
          en: "Atoms to compounds",
        },
        detail: {
          ar: "قيم محمولات وروابط ومكممات تحسم صيغة.",
          en: "Predicate, connective, quantifier values decide formula.",
        },
        examples: ["evaluate"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "حكم دلالي",
          en: "Semantic verdict",
        },
        role: {
          ar: "نموذج أو صلاحية أو مضاد",
          en: "Model, validity, or countermodel",
        },
        detail: {
          ar: "صدق عالم أو كل عوالم أو هدم لزوم.",
          en: "Truth in a world, all worlds, or entailment destroyed.",
        },
        examples: ["⊨"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "الصيغة",
          en: "Formula",
        },
        body: {
          ar: "بنية نحوية تنتظر تفسيرًا دلاليًا.",
          en: "Syntactic structure awaiting semantic interpretation.",
        },
        nodeIndex: 0,
        payload: "∀x P(x)",
      },
      {
        title: {
          ar: "المجال",
          en: "Domain",
        },
        body: {
          ar: "مجموعة قيم متغيرات ممكنة كاملة.",
          en: "Complete set of possible variable values.",
        },
        nodeIndex: 1,
        payload: "domain",
      },
      {
        title: {
          ar: "تفسير رموز",
          en: "Symbol interpretation",
        },
        body: {
          ar: "كل رمز يتلقى معنى ملموسًا في عالم.",
          en: "Each symbol receives concrete meaning in a world.",
        },
        nodeIndex: 2,
        payload: "interpretation",
      },
      {
        title: {
          ar: "حساب صدق",
          en: "Truth computation",
        },
        body: {
          ar: "قيم محمولات وروابط ومكممات تحسم صيغة.",
          en: "Predicate, connective, quantifier values decide formula.",
        },
        nodeIndex: 3,
        payload: "evaluate",
      },
      {
        title: {
          ar: "حكم دلالي",
          en: "Semantic verdict",
        },
        body: {
          ar: "صدق عالم أو كل عوالم أو هدم لزوم.",
          en: "Truth in a world, all worlds, or entailment destroyed.",
        },
        nodeIndex: 4,
        payload: "⊨",
      },
    ],
  },
  "logic/decidability-godel": {
    title: {
      ar: "محاكاة: قطرنة تهدم مقرر توقف",
      en: "Simulation: diagonalization destroying a halting decider",
    },
    intro: {
      ar: "تتبع مقررًا مفترضًا وبرنامجًا قطريًا يعاكسه على نفسه حتى تناقض حتمي.",
      en: "Follow an assumed decider and a diagonal program opposing it on itself to inevitable contradiction.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "مقرر مفترض H",
          en: "Assumed decider H",
        },
        role: {
          ar: "يجيب دائمًا",
          en: "Always answers",
        },
        detail: {
          ar: "يدعي حسم توقف أي برنامج ومدخل.",
          en: "Claims to decide any program and input halting.",
        },
        examples: ["H"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "برنامج قطري D",
          en: "Diagonal program D",
        },
        role: {
          ar: "يعاكس حكم H",
          en: "Opposes H verdict",
        },
        detail: {
          ar: "يسأل H عن برنامج على نفسه ويعكس النتيجة.",
          en: "Asks H about a program on itself and reverses outcome.",
        },
        examples: ["D"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "تشغيل ذاتي",
          en: "Self-run",
        },
        role: {
          ar: "D على D",
          en: "D on D",
        },
        detail: {
          ar: "ذاتية مرجع تضع مقررًا أمام مرآته.",
          en: "Self-reference places decider before its mirror.",
        },
        examples: ["D(D)"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "تناقض حتمي",
          en: "Inevitable contradiction",
        },
        role: {
          ar: "حكم خاطئ أيًا كان",
          en: "Wrong verdict either way",
        },
        detail: {
          ar: "توقف يعني دورانًا ودوران يعني توقفًا.",
          en: "Halting means looping; looping means halting.",
        },
        examples: ["contradiction"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "حد قابلية حسم",
          en: "Decidability limit",
        },
        role: {
          ar: "لا مقرر عام",
          en: "No general decider",
        },
        detail: {
          ar: "تضييق مسألة ومواصفة جزئية استجابة هندسية.",
          en: "Narrowing problem and partial specification is the engineering response.",
        },
        examples: ["undecidable"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "مقرر مفترض H",
          en: "Assumed decider H",
        },
        body: {
          ar: "يدعي حسم توقف أي برنامج ومدخل.",
          en: "Claims to decide any program and input halting.",
        },
        nodeIndex: 0,
        payload: "H",
      },
      {
        title: {
          ar: "برنامج قطري D",
          en: "Diagonal program D",
        },
        body: {
          ar: "يسأل H عن برنامج على نفسه ويعكس النتيجة.",
          en: "Asks H about a program on itself and reverses outcome.",
        },
        nodeIndex: 1,
        payload: "D",
      },
      {
        title: {
          ar: "تشغيل ذاتي",
          en: "Self-run",
        },
        body: {
          ar: "ذاتية مرجع تضع مقررًا أمام مرآته.",
          en: "Self-reference places decider before its mirror.",
        },
        nodeIndex: 2,
        payload: "D(D)",
      },
      {
        title: {
          ar: "تناقض حتمي",
          en: "Inevitable contradiction",
        },
        body: {
          ar: "توقف يعني دورانًا ودوران يعني توقفًا.",
          en: "Halting means looping; looping means halting.",
        },
        nodeIndex: 3,
        payload: "contradiction",
      },
      {
        title: {
          ar: "حد قابلية حسم",
          en: "Decidability limit",
        },
        body: {
          ar: "تضييق مسألة ومواصفة جزئية استجابة هندسية.",
          en: "Narrowing problem and partial specification is the engineering response.",
        },
        nodeIndex: 4,
        payload: "undecidable",
      },
    ],
  },
  "logic/modal-temporal-logic": {
    title: {
      ar: "محاكاة: مسار حالات تحت مواصفة زمنية",
      en: "Simulation: a state path under a temporal specification",
    },
    intro: {
      ar: "تتبع نظامًا يطلب وينتظر ويمنح بينما أمان وحيوية يفحصان كل خطوة.",
      en: "Follow a system requesting, waiting, and granted while safety and liveness check every step.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "حالة طلب",
          en: "Request state",
        },
        role: {
          ar: "حيوية تبدأ",
          en: "Liveness begins",
        },
        detail: {
          ar: "طلب يولد التزام منح أخيرًا بعدالة جدولة.",
          en: "Request creates eventual-grant obligation under fair scheduling.",
        },
        examples: ["request"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "انتظار آمن",
          en: "Safe waiting",
        },
        role: {
          ar: "حتى منح",
          en: "Until grant",
        },
        detail: {
          ar: "انتظار يصمد بلا تصادم أو جمود نهائي.",
          en: "Waiting holds without collision or final deadlock.",
        },
        examples: ["U"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "أمان دائم",
          en: "Always safety",
        },
        role: {
          ar: "لا سيئ أبدًا",
          en: "Nothing bad ever",
        },
        detail: {
          ar: "قفل متبادل يحفظ في كل حالة مسار.",
          en: "Mutual exclusion holds in every path state.",
        },
        examples: ["G"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "منح أخيرًا",
          en: "Eventual grant",
        },
        role: {
          ar: "خير يحدث",
          en: "Good happens",
        },
        detail: {
          ar: "حيوية تتحقق بمنح فعلي لا وعد فقط.",
          en: "Liveness fulfilled by actual grant, not promise only.",
        },
        examples: ["F"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "فحص نموذج",
          en: "Model checking",
        },
        role: {
          ar: "حكم ومثال مضاد",
          en: "Verdict and counterexample",
        },
        detail: {
          ar: "مسارات كلها مفحوصة أو مضاد ملموس يعاد.",
          en: "All paths checked or concrete counterexample returned.",
        },
        examples: ["checker"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "حالة طلب",
          en: "Request state",
        },
        body: {
          ar: "طلب يولد التزام منح أخيرًا بعدالة جدولة.",
          en: "Request creates eventual-grant obligation under fair scheduling.",
        },
        nodeIndex: 0,
        payload: "request",
      },
      {
        title: {
          ar: "انتظار آمن",
          en: "Safe waiting",
        },
        body: {
          ar: "انتظار يصمد بلا تصادم أو جمود نهائي.",
          en: "Waiting holds without collision or final deadlock.",
        },
        nodeIndex: 1,
        payload: "U",
      },
      {
        title: {
          ar: "أمان دائم",
          en: "Always safety",
        },
        body: {
          ar: "قفل متبادل يحفظ في كل حالة مسار.",
          en: "Mutual exclusion holds in every path state.",
        },
        nodeIndex: 2,
        payload: "G",
      },
      {
        title: {
          ar: "منح أخيرًا",
          en: "Eventual grant",
        },
        body: {
          ar: "حيوية تتحقق بمنح فعلي لا وعد فقط.",
          en: "Liveness fulfilled by actual grant, not promise only.",
        },
        nodeIndex: 3,
        payload: "F",
      },
      {
        title: {
          ar: "فحص نموذج",
          en: "Model checking",
        },
        body: {
          ar: "مسارات كلها مفحوصة أو مضاد ملموس يعاد.",
          en: "All paths checked or concrete counterexample returned.",
        },
        nodeIndex: 4,
        payload: "checker",
      },
    ],
  },
  "logic/logic-programming-verification": {
    title: {
      ar: "محاكاة: عقد مواصفة يحرس دالة",
      en: "Simulation: a specification contract guarding a function",
    },
    intro: {
      ar: "تتبع استدعاء يفحص شرطًا قبليًا وينفذ بثابت ويخرج بشرط بعدي مضمون.",
      en: "Follow a call checking precondition, executing with invariant, and exiting with guaranteed postcondition.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "شرط قبلي",
          en: "Precondition",
        },
        role: {
          ar: "مسؤولية مستدعٍ",
          en: "Caller responsibility",
        },
        detail: {
          ar: "مدخلات صالحة معلنة قبل تنفيذ.",
          en: "Declared valid inputs before execution.",
        },
        examples: ["requires"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "تنفيذ بثابت",
          en: "Execution with invariant",
        },
        role: {
          ar: "حفظ كل دورة",
          en: "Preserved each iteration",
        },
        detail: {
          ar: "حلقة تحفظ خاصية وتقترب بإنهاء متناقص.",
          en: "Loop preserves property and approaches by decreasing termination.",
        },
        examples: ["invariant"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "شرط بعدي",
          en: "Postcondition",
        },
        role: {
          ar: "ضمان منفذ",
          en: "Implementer guarantee",
        },
        detail: {
          ar: "مخرجات بعلاقة دقيقة لمدخلات.",
          en: "Outputs in exact relation to inputs.",
        },
        examples: ["ensures"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "اختبار خصائص",
          en: "Property testing",
        },
        role: {
          ar: "صيد أمثلة مضادة",
          en: "Counterexample hunting",
        },
        detail: {
          ar: "مدخلات مولدة تفحص خاصية مكممة واسعة.",
          en: "Generated inputs check a broad quantified property.",
        },
        examples: ["properties"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "تحقق رسمي",
          en: "Formal verification",
        },
        role: {
          ar: "برهان مواصفة كاملة",
          en: "Full specification proof",
        },
        detail: {
          ar: "مستوى يقين أعلى لأنظمة حرجة العواقب.",
          en: "Higher certainty level for critical-consequence systems.",
        },
        examples: ["verified"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "شرط قبلي",
          en: "Precondition",
        },
        body: {
          ar: "مدخلات صالحة معلنة قبل تنفيذ.",
          en: "Declared valid inputs before execution.",
        },
        nodeIndex: 0,
        payload: "requires",
      },
      {
        title: {
          ar: "تنفيذ بثابت",
          en: "Execution with invariant",
        },
        body: {
          ar: "حلقة تحفظ خاصية وتقترب بإنهاء متناقص.",
          en: "Loop preserves property and approaches by decreasing termination.",
        },
        nodeIndex: 1,
        payload: "invariant",
      },
      {
        title: {
          ar: "شرط بعدي",
          en: "Postcondition",
        },
        body: {
          ar: "مخرجات بعلاقة دقيقة لمدخلات.",
          en: "Outputs in exact relation to inputs.",
        },
        nodeIndex: 2,
        payload: "ensures",
      },
      {
        title: {
          ar: "اختبار خصائص",
          en: "Property testing",
        },
        body: {
          ar: "مدخلات مولدة تفحص خاصية مكممة واسعة.",
          en: "Generated inputs check a broad quantified property.",
        },
        nodeIndex: 3,
        payload: "properties",
      },
      {
        title: {
          ar: "تحقق رسمي",
          en: "Formal verification",
        },
        body: {
          ar: "مستوى يقين أعلى لأنظمة حرجة العواقب.",
          en: "Higher certainty level for critical-consequence systems.",
        },
        nodeIndex: 4,
        payload: "verified",
      },
    ],
  },
  "logic/capstone-specification-proof-checker": {
    title: {
      ar: "محاكاة: مواصفة وبرهان وفاحص متكاملة",
      en: "Simulation: specification, proof, and checker integrated",
    },
    intro: {
      ar: "تتبع نظامًا صغيرًا من مواصفة ثلاث طبقات عبر برهان ثابت وفاحص آلي لشهادة إتمام.",
      en: "Follow a small system from three-layer specification through invariant proof and automatic checker to completion certificate.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "مواصفة ثلاث طبقات",
          en: "Three-layer specification",
        },
        role: {
          ar: "قضايا ومحمولات وزمني",
          en: "Propositional, predicate, temporal",
        },
        detail: {
          ar: "رموز ومجالات وافتراضات معلنة بلا لبس.",
          en: "Symbols, domains, assumptions declared without ambiguity.",
        },
        examples: ["spec"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "برهان أمان",
          en: "Safety proof",
        },
        role: {
          ar: "ثابت واستقراء",
          en: "Invariant and induction",
        },
        detail: {
          ar: "منح واحد على الأكثر يحفظ كل انتقال.",
          en: "At most one grant preserved by every transition.",
        },
        examples: ["invariant"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "فاحص آلي",
          en: "Automatic checker",
        },
        role: {
          ar: "SAT ونموذج وبرهان",
          en: "SAT, model, proof",
        },
        detail: {
          ar: "يقبل صحيحًا ويرفض مغالطات بأمثلة مضادة.",
          en: "Accepts valid, rejects fallacies with counterexamples.",
        },
        examples: ["checker"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "حدود معلنة",
          en: "Declared limits",
        },
        role: {
          ar: "حجم وعدالة ومواصفة",
          en: "Size, fairness, specification",
        },
        detail: {
          ar: "صدق حدود جزء احتراف منطقي كامل.",
          en: "Honest limits are part of complete logical professionalism.",
        },
        examples: ["limits"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "شهادة إتمام",
          en: "Completion certificate",
        },
        role: {
          ar: "روبرك وبوابات",
          en: "Rubric and gates",
        },
        detail: {
          ar: "مشروع 100 وبوابات وحدات 60% مجتازة.",
          en: "100-point project and 60% unit gates passed.",
        },
        examples: ["certificate"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "مواصفة ثلاث طبقات",
          en: "Three-layer specification",
        },
        body: {
          ar: "رموز ومجالات وافتراضات معلنة بلا لبس.",
          en: "Symbols, domains, assumptions declared without ambiguity.",
        },
        nodeIndex: 0,
        payload: "spec",
      },
      {
        title: {
          ar: "برهان أمان",
          en: "Safety proof",
        },
        body: {
          ar: "منح واحد على الأكثر يحفظ كل انتقال.",
          en: "At most one grant preserved by every transition.",
        },
        nodeIndex: 1,
        payload: "invariant",
      },
      {
        title: {
          ar: "فاحص آلي",
          en: "Automatic checker",
        },
        body: {
          ar: "يقبل صحيحًا ويرفض مغالطات بأمثلة مضادة.",
          en: "Accepts valid, rejects fallacies with counterexamples.",
        },
        nodeIndex: 2,
        payload: "checker",
      },
      {
        title: {
          ar: "حدود معلنة",
          en: "Declared limits",
        },
        body: {
          ar: "صدق حدود جزء احتراف منطقي كامل.",
          en: "Honest limits are part of complete logical professionalism.",
        },
        nodeIndex: 3,
        payload: "limits",
      },
      {
        title: {
          ar: "شهادة إتمام",
          en: "Completion certificate",
        },
        body: {
          ar: "مشروع 100 وبوابات وحدات 60% مجتازة.",
          en: "100-point project and 60% unit gates passed.",
        },
        nodeIndex: 4,
        payload: "certificate",
      },
    ],
  },
};
