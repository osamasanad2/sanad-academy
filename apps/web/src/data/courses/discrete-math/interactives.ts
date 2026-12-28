import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every discrete mathematics lesson, keyed by course/lesson slug. */
export const discreteMathInteractives: Record<string, LessonInteractive> = {
  "discrete-math/propositions-truth-tables": {
    title: {
      ar: "محاكاة: رحلة قضية إلى جدولها (Proposition to Table)",
      en: "Simulation: proposition to truth table",
    },
    intro: {
      ar: "تتبّع قضيتين من التسمية إلى الروابط إلى حكم الجدول، وانقر كل عقدة.",
      en: "Follow two propositions from naming to connectives to the table verdict, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "props",
        label: {
          ar: "القضيتان p وq (Propositions)",
          en: "Propositions p and q",
        },
        role: {
          ar: "جملتان بقيمتين",
          en: "Two sentences, two values",
        },
        detail: {
          ar: "p: ناجح، q: دافع؛ لكل منهما قيمة واحدة صادقة أو كاذبة.",
          en: "p: passed, q: paid; each has exactly one value, true or false.",
        },
        examples: ["p = True", "q = False"],
        hue: 210,
      },
      {
        id: "connectives",
        label: {
          ar: "الروابط (Connectives)",
          en: "Connectives",
        },
        role: {
          ar: "نفي وعطف وفصل",
          en: "Negation, conjunction, disjunction",
        },
        detail: {
          ar: "¬ تقلب، ∧ تطلب الطرفين، ∨ تكتفي بواحد.",
          en: "¬ flips, ∧ needs both, ∨ needs one.",
        },
        examples: ["¬p", "p ∧ q", "p ∨ q"],
        hue: 180,
      },
      {
        id: "table",
        label: {
          ar: "جدول الحقيقة (Truth Table)",
          en: "Truth Table",
        },
        role: {
          ar: "أربعة صفوف شاملة",
          en: "Four exhaustive rows",
        },
        detail: {
          ar: "كل توليفة صف، بترتيب ثابت لا يُسقط حالة.",
          en: "Every combination is a row, in a fixed order dropping no case.",
        },
        examples: ["4 rows", "2^n"],
        hue: 150,
      },
      {
        id: "verdict",
        label: {
          ar: "الحكم (Verdict)",
          en: "Verdict",
        },
        role: {
          ar: "تحصيل أو تناقض أو ممكنة",
          en: "Tautology, contradiction, or contingency",
        },
        detail: {
          ar: "عمود النتيجة كله صدق أو كله كذب أو مختلط يحدّد نوع الصيغة.",
          en: "The result column all-true, all-false, or mixed decides the formula type.",
        },
        examples: ["tautology", "contradiction"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التسمية",
          en: "1 · Name",
        },
        body: {
          ar: "نسمّي القضايا البسيطة p وq.",
          en: "Name the simple propositions p and q.",
        },
        nodeIndex: 0,
        payload: "p, q",
      },
      {
        title: {
          ar: "2 · التركيب",
          en: "2 · Combine",
        },
        body: {
          ar: "نركّب الصيغة بالروابط والأقواس.",
          en: "Combine the formula with connectives and parentheses.",
        },
        nodeIndex: 1,
        payload: "p ∧ ¬q",
      },
      {
        title: {
          ar: "3 · العدّ",
          en: "3 · Enumerate",
        },
        body: {
          ar: "نسرد الصفوف الأربعة ونحسب كل عمود.",
          en: "List the four rows and compute each column.",
        },
        nodeIndex: 2,
        payload: "4 rows",
      },
      {
        title: {
          ar: "4 · الحكم",
          en: "4 · Verdict",
        },
        body: {
          ar: "نقرأ عمود النتيجة ونصنّف الصيغة.",
          en: "Read the result column and classify the formula.",
        },
        nodeIndex: 3,
        payload: "contingency ✓",
      },
    ],
  },
  "discrete-math/implication-logical-equivalence": {
    title: {
      ar: "محاكاة: وعد يُختبر (Testing a Promise)",
      en: "Simulation: testing a promise",
    },
    intro: {
      ar: "تتبّع استلزامًا من المقدمة إلى كسر الوعد إلى النقيض المكافئ.",
      en: "Follow an implication from premise to broken promise to the equivalent contrapositive.",
    },
    layout: "flow",
    nodes: [
      {
        id: "premise",
        label: {
          ar: "المقدمة p (Premise)",
          en: "Premise p",
        },
        role: {
          ar: "شرط الوعد",
          en: "The promise condition",
        },
        detail: {
          ar: "إن كذبت p لم يُختبر الوعد وكان الاستلزام صادقًا خاليًا.",
          en: "If p is false the promise is untested and the implication vacuously true.",
        },
        examples: ["p → q"],
        hue: 210,
      },
      {
        id: "conclusion",
        label: {
          ar: "التالية q (Conclusion)",
          en: "Conclusion q",
        },
        role: {
          ar: "ما وُعد به",
          en: "What was promised",
        },
        detail: {
          ar: "صدق p مع كذب q هو كسر الوعد الوحيد.",
          en: "p true with q false is the only broken promise.",
        },
        examples: ["q"],
        hue: 180,
      },
      {
        id: "contra",
        label: {
          ar: "النقيض (Contrapositive)",
          en: "Contrapositive",
        },
        role: {
          ar: "¬q → ¬p",
          en: "¬q → ¬p",
        },
        detail: {
          ar: "يعكس وينفي، ويطابق الأصل في كل صف.",
          en: "Swaps and negates, matching the original in every row.",
        },
        examples: ["¬q → ¬p"],
        hue: 150,
      },
      {
        id: "demorgan",
        label: {
          ar: "دي مورغان (De Morgan)",
          en: "De Morgan",
        },
        role: {
          ar: "نفي يقلب الرابط",
          en: "Negation flips the connective",
        },
        detail: {
          ar: "¬(p ∧ q) ≡ ¬p ∨ ¬q لتبسيط شروط الرفض.",
          en: "¬(p ∧ q) ≡ ¬p ∨ ¬q simplifies rejection conditions.",
        },
        examples: ["¬(p∧q)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المقدمة",
          en: "1 · Premise",
        },
        body: {
          ar: "نسأل: هل تحققت p؟",
          en: "Ask: did p happen?",
        },
        nodeIndex: 0,
        payload: "p?",
      },
      {
        title: {
          ar: "2 · الوعد",
          en: "2 · Promise",
        },
        body: {
          ar: "إن تحققت p وجب تحقق q.",
          en: "If p happened, q must follow.",
        },
        nodeIndex: 1,
        payload: "q!",
      },
      {
        title: {
          ar: "3 · النقيض",
          en: "3 · Contrapositive",
        },
        body: {
          ar: "غياب q يثبت غياب p.",
          en: "Absence of q proves absence of p.",
        },
        nodeIndex: 2,
        payload: "¬q → ¬p",
      },
      {
        title: {
          ar: "4 · التبسيط",
          en: "4 · Simplify",
        },
        body: {
          ar: "نوزّع النفي ونقلب الرابط.",
          en: "Distribute negation and flip the connective.",
        },
        nodeIndex: 3,
        payload: "¬p ∨ ¬q ✓",
      },
    ],
  },
  "discrete-math/predicates-quantifiers": {
    title: {
      ar: "محاكاة: لعبة المكمّمات (Quantifier Game)",
      en: "Simulation: the quantifier game",
    },
    intro: {
      ar: "تتبّع عبارة مكمّمة من المجال إلى الشاهد أو المثال المضاد.",
      en: "Follow a quantified statement from domain to witness or counterexample.",
    },
    layout: "flow",
    nodes: [
      {
        id: "domain",
        label: {
          ar: "المجال (Domain)",
          en: "Domain",
        },
        role: {
          ar: "عناصر الكلام",
          en: "Elements under discussion",
        },
        detail: {
          ar: "تحديد المجال يقرر صدق العبارة قبل أي حساب.",
          en: "Fixing the domain decides truth before any computation.",
        },
        examples: ["students", "ℕ"],
        hue: 210,
      },
      {
        id: "forall",
        label: {
          ar: "الكلي ∀ (Universal)",
          en: "Universal ∀",
        },
        role: {
          ar: "لكل عنصر",
          en: "For every element",
        },
        detail: {
          ar: "يُدحض بمثال مضاد واحد ويُثبت ببرهان عام.",
          en: "Refuted by one counterexample, proved by a general argument.",
        },
        examples: ["all(...)"],
        hue: 180,
      },
      {
        id: "exists",
        label: {
          ar: "الوجودي ∃ (Existential)",
          en: "Existential ∃",
        },
        role: {
          ar: "يوجد عنصر",
          en: "Some element exists",
        },
        detail: {
          ar: "يُثبت بشاهد واحد صريح.",
          en: "Proved by one explicit witness.",
        },
        examples: ["any(...)"],
        hue: 150,
      },
      {
        id: "negation",
        label: {
          ar: "النفي (Negation)",
          en: "Negation",
        },
        role: {
          ar: "قلب المكمّم",
          en: "Flip the quantifier",
        },
        detail: {
          ar: "¬∀ تصبح ∃ مع نفي المسند، والعكس.",
          en: "¬∀ becomes ∃ with negated predicate, and vice versa.",
        },
        examples: ["¬∀x P ≡ ∃x ¬P"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المجال",
          en: "1 · Domain",
        },
        body: {
          ar: "نحدّد مجموعة العناصر أولًا.",
          en: "Fix the element set first.",
        },
        nodeIndex: 0,
        payload: "domain",
      },
      {
        title: {
          ar: "2 · الكلي",
          en: "2 · Universal",
        },
        body: {
          ar: "نفحص ادعاء الكل ونبحث عن مضاد.",
          en: "Check the all-claim, hunting a counterexample.",
        },
        nodeIndex: 1,
        payload: "∀",
      },
      {
        title: {
          ar: "3 · الوجودي",
          en: "3 · Existential",
        },
        body: {
          ar: "نقدّم شاهدًا واحدًا يكفي.",
          en: "Present one sufficient witness.",
        },
        nodeIndex: 2,
        payload: "∃ witness",
      },
      {
        title: {
          ar: "4 · النفي",
          en: "4 · Negate",
        },
        body: {
          ar: "نقلب المكمّم وننفي المسند.",
          en: "Flip quantifier and negate predicate.",
        },
        nodeIndex: 3,
        payload: "¬∀ → ∃¬ ✓",
      },
    ],
  },
  "discrete-math/sets-operations-venn": {
    title: {
      ar: "محاكاة: مناطق فن (Venn Regions)",
      en: "Simulation: Venn regions",
    },
    intro: {
      ar: "تتبّع عنصرًا عبر الاتحاد والتقاطع والفرق والمتممة.",
      en: "Follow an element through union, intersection, difference, and complement.",
    },
    layout: "flow",
    nodes: [
      {
        id: "a",
        label: {
          ar: "المجموعة A (Set A)",
          en: "Set A",
        },
        role: {
          ar: "منطقة أولى",
          en: "First region",
        },
        detail: {
          ar: "عناصر A وحدها في A−B، والمشتركة في التقاطع.",
          en: "A-only elements form A−B; shared ones form the intersection.",
        },
        examples: ["A − B"],
        hue: 210,
      },
      {
        id: "inter",
        label: {
          ar: "التقاطع (Intersection)",
          en: "Intersection",
        },
        role: {
          ar: "في كليهما",
          en: "In both",
        },
        detail: {
          ar: "يُعدّ مرتين في |A|+|B| فيُطرح مرة.",
          en: "Counted twice in |A|+|B|, subtracted once.",
        },
        examples: ["A ∩ B"],
        hue: 180,
      },
      {
        id: "b",
        label: {
          ar: "المجموعة B (Set B)",
          en: "Set B",
        },
        role: {
          ar: "منطقة ثانية",
          en: "Second region",
        },
        detail: {
          ar: "عناصر B وحدها في B−A.",
          en: "B-only elements form B−A.",
        },
        examples: ["B − A"],
        hue: 150,
      },
      {
        id: "comp",
        label: {
          ar: "المتممة (Complement)",
          en: "Complement",
        },
        role: {
          ar: "خارج الاتحاد",
          en: "Outside the union",
        },
        detail: {
          ar: "عناصر الشاملة U التي في لا مجموعة.",
          en: "Universal-set elements in neither set.",
        },
        examples: ["U − (A∪B)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الانتماء",
          en: "1 · Membership",
        },
        body: {
          ar: "نسأل عن كل عنصر: في A؟ في B؟",
          en: "Ask of each element: in A? in B?",
        },
        nodeIndex: 0,
        payload: "∈ A?",
      },
      {
        title: {
          ar: "2 · التقاطع",
          en: "2 · Intersection",
        },
        body: {
          ar: "المشترك في المنطقة الوسطى.",
          en: "Shared elements sit in the middle region.",
        },
        nodeIndex: 1,
        payload: "A∩B",
      },
      {
        title: {
          ar: "3 · الاتحاد",
          en: "3 · Union",
        },
        body: {
          ar: "نجمع المناطق الثلاث دون تكرار.",
          en: "Combine the three regions without repetition.",
        },
        nodeIndex: 2,
        payload: "A∪B",
      },
      {
        title: {
          ar: "4 · المتممة",
          en: "4 · Complement",
        },
        body: {
          ar: "الباقي من الشاملة خارج الكل.",
          en: "The rest of U lies outside everything.",
        },
        nodeIndex: 3,
        payload: "neither ✓",
      },
    ],
  },
  "discrete-math/functions-injective-surjective": {
    title: {
      ar: "محاكاة: رحلة مدخل عبر دالة (Input Through a Function)",
      en: "Simulation: input through a function",
    },
    intro: {
      ar: "تتبّع مدخلًا من المجال إلى المخرج إلى التركيب والمعكوس.",
      en: "Follow an input from domain to output to composition and inverse.",
    },
    layout: "flow",
    nodes: [
      {
        id: "domain",
        label: {
          ar: "المجال (Domain)",
          en: "Domain",
        },
        role: {
          ar: "المدخلات المعلنة",
          en: "Declared inputs",
        },
        detail: {
          ar: "كل عنصر هنا له مخرج واحد بالضبط.",
          en: "Every element here has exactly one output.",
        },
        examples: ["A"],
        hue: 210,
      },
      {
        id: "rule",
        label: {
          ar: "القاعدة (Rule)",
          en: "Rule",
        },
        role: {
          ar: "قانون الربط",
          en: "Mapping law",
        },
        detail: {
          ar: "قاعدة حتمية: المدخل نفسه يعطي المخرج نفسه دائمًا.",
          en: "Deterministic rule: same input, same output, always.",
        },
        examples: ["f(x)=2x+1"],
        hue: 180,
      },
      {
        id: "range",
        label: {
          ar: "المدى (Range)",
          en: "Range",
        },
        role: {
          ar: "المخرجات الفعلية",
          en: "Actual outputs",
        },
        detail: {
          ar: "جزء من المجال المقابل قد لا يغطيه كله.",
          en: "Part of the codomain, possibly not covering it.",
        },
        examples: ["f(A)"],
        hue: 150,
      },
      {
        id: "inverse",
        label: {
          ar: "المعكوس (Inverse)",
          en: "Inverse",
        },
        role: {
          ar: "عودة وحيدة عند التقابل",
          en: "Unique return under bijection",
        },
        detail: {
          ar: "يوجد دالةً فقط إذا كانت f متقابلة.",
          en: "Exists as a function only if f is bijective.",
        },
        examples: ["f⁻¹"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مدخل",
          en: "1 · Input",
        },
        body: {
          ar: "نختار عنصرًا من المجال.",
          en: "Choose a domain element.",
        },
        nodeIndex: 0,
        payload: "x=3",
      },
      {
        title: {
          ar: "2 · تطبيق",
          en: "2 · Apply",
        },
        body: {
          ar: "القاعدة تحسب المخرج الوحيد.",
          en: "The rule computes the unique output.",
        },
        nodeIndex: 1,
        payload: "2·3+1",
      },
      {
        title: {
          ar: "3 · مخرج",
          en: "3 · Output",
        },
        body: {
          ar: "النتيجة في المدى داخل المقابل.",
          en: "The result lies in the range inside the codomain.",
        },
        nodeIndex: 2,
        payload: "7",
      },
      {
        title: {
          ar: "4 · عودة",
          en: "4 · Return",
        },
        body: {
          ar: "المعكوس يعيد 7 إلى 3 عند التقابل.",
          en: "The inverse returns 7 to 3 under bijection.",
        },
        nodeIndex: 3,
        payload: "f⁻¹(7)=3 ✓",
      },
    ],
  },
  "discrete-math/relations-equivalence-partial-order": {
    title: {
      ar: "محاكاة: من زوج إلى فئة (Pair to Class)",
      en: "Simulation: pair to class",
    },
    intro: {
      ar: "تتبّع علاقة من أزواجها إلى خصائصها إلى فئاتها أو ترتيبها.",
      en: "Follow a relation from pairs to properties to classes or order.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pairs",
        label: {
          ar: "الأزواج (Pairs)",
          en: "Pairs",
        },
        role: {
          ar: "تعريف العلاقة",
          en: "Relation definition",
        },
        detail: {
          ar: "مجموعة أزواج مرتبة من الجداء الديكارتي.",
          en: "A set of ordered pairs from the Cartesian product.",
        },
        examples: ["(a,b)"],
        hue: 210,
      },
      {
        id: "props",
        label: {
          ar: "الخصائص (Properties)",
          en: "Properties",
        },
        role: {
          ar: "انعكاس وتماثل وتعدٍّ",
          en: "Reflexive, symmetric, transitive",
        },
        detail: {
          ar: "ثلاثة أسئلة تصنّف العلاقة كلها.",
          en: "Three questions classify the whole relation.",
        },
        examples: ["∀a: aRa"],
        hue: 180,
      },
      {
        id: "classes",
        label: {
          ar: "الفئات (Classes)",
          en: "Classes",
        },
        role: {
          ar: "تقسيم بلا تداخل",
          en: "Disjoint partition",
        },
        detail: {
          ar: "عند التكافؤ كل عنصر في فئة واحدة.",
          en: "Under equivalence each element sits in one class.",
        },
        examples: ["[a]"],
        hue: 150,
      },
      {
        id: "closure",
        label: {
          ar: "الإغلاق (Closure)",
          en: "Closure",
        },
        role: {
          ar: "وصولية عبر مسارات",
          en: "Reachability via paths",
        },
        detail: {
          ar: "أصغر علاقة متعدية تحتوي الأصلية.",
          en: "Smallest transitive relation containing the original.",
        },
        examples: ["a→*c"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أزواج",
          en: "1 · Pairs",
        },
        body: {
          ar: "نسرد أزواج العلاقة أو نرسم أسهمها.",
          en: "List the pairs or draw the arrows.",
        },
        nodeIndex: 0,
        payload: "R",
      },
      {
        title: {
          ar: "2 · فحص",
          en: "2 · Test",
        },
        body: {
          ar: "نختبر الانعكاس والتماثل والتعدي.",
          en: "Test reflexivity, symmetry, transitivity.",
        },
        nodeIndex: 1,
        payload: "properties?",
      },
      {
        title: {
          ar: "3 · تصنيف",
          en: "3 · Classify",
        },
        body: {
          ar: "تكافؤ بفئات أو ترتيب جزئي بهاسه.",
          en: "Equivalence with classes or partial order with Hasse.",
        },
        nodeIndex: 2,
        payload: "partition",
      },
      {
        title: {
          ar: "4 · إغلاق",
          en: "4 · Close",
        },
        body: {
          ar: "نضيف أزواج المسارات حتى الثبات.",
          en: "Add path pairs until stable.",
        },
        nodeIndex: 3,
        payload: "closure ✓",
      },
    ],
  },
  "discrete-math/proof-techniques": {
    title: {
      ar: "محاكاة: مسار برهان (Proof Path)",
      en: "Simulation: proof path",
    },
    intro: {
      ar: "تتبّع برهانًا من المعطيات إلى اختيار التقنية إلى الخاتمة.",
      en: "Follow a proof from givens to technique choice to conclusion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "givens",
        label: {
          ar: "المعطيات (Givens)",
          en: "Givens",
        },
        role: {
          ar: "ما نفترضه",
          en: "What we assume",
        },
        detail: {
          ar: "المقدمة والتعريفات المعلنة قبل أي خطوة.",
          en: "Premise and definitions declared before any step.",
        },
        examples: ["assume p"],
        hue: 210,
      },
      {
        id: "technique",
        label: {
          ar: "التقنية (Technique)",
          en: "Technique",
        },
        role: {
          ar: "مباشر أو نقيض أو تناقض",
          en: "Direct, contrapositive, or contradiction",
        },
        detail: {
          ar: "اختيار الطريق بحسب شكل العبارة.",
          en: "Choose the road by the statement's shape.",
        },
        examples: ["direct"],
        hue: 180,
      },
      {
        id: "steps",
        label: {
          ar: "الخطوات (Steps)",
          en: "Steps",
        },
        role: {
          ar: "كل خطوة معللة",
          en: "Each step justified",
        },
        detail: {
          ar: "لا قفزات: كل انتقال له سبب مذكور.",
          en: "No jumps: every move has a stated reason.",
        },
        examples: ["2a+2b=2(a+b)"],
        hue: 150,
      },
      {
        id: "goal",
        label: {
          ar: "الهدف (Goal)",
          en: "Goal",
        },
        role: {
          ar: "النتيجة المطلوبة",
          en: "Required conclusion",
        },
        detail: {
          ar: "الخاتمة تربط آخر خطوة بالمطلوب حرفيًا.",
          en: "The close links the last step to the exact goal.",
        },
        examples: ["∴ q"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · معطيات",
          en: "1 · Givens",
        },
        body: {
          ar: "نكتب المقدمة والتعريفات.",
          en: "Write premise and definitions.",
        },
        nodeIndex: 0,
        payload: "p, definitions",
      },
      {
        title: {
          ar: "2 · تقنية",
          en: "2 · Technique",
        },
        body: {
          ar: "نختار مباشرًا أو نقيضًا أو تناقضًا.",
          en: "Choose direct, contrapositive, or contradiction.",
        },
        nodeIndex: 1,
        payload: "technique?",
      },
      {
        title: {
          ar: "3 · خطوات",
          en: "3 · Steps",
        },
        body: {
          ar: "نتقدم بخطوات معللة واحدة واحدة.",
          en: "Advance in justified steps, one by one.",
        },
        nodeIndex: 2,
        payload: "step → step",
      },
      {
        title: {
          ar: "4 · خاتمة",
          en: "4 · Conclusion",
        },
        body: {
          ar: "نصل إلى q ونعلن انتهاء البرهان.",
          en: "Reach q and declare the proof complete.",
        },
        nodeIndex: 3,
        payload: "∴ q ✓",
      },
    ],
  },
  "discrete-math/mathematical-induction": {
    title: {
      ar: "محاكاة: دومينو الاستقراء (Induction Dominoes)",
      en: "Simulation: induction dominoes",
    },
    intro: {
      ar: "تتبّع برهانًا من القاعدة إلى الفرض إلى الخطوة إلى الكل.",
      en: "Follow a proof from base to hypothesis to step to all cases.",
    },
    layout: "flow",
    nodes: [
      {
        id: "base",
        label: {
          ar: "القاعدة (Base Case)",
          en: "Base Case",
        },
        role: {
          ar: "أول قطعة تسقط",
          en: "First domino falls",
        },
        detail: {
          ar: "P(1) تتحقق مباشرة بالحساب أو التعريف.",
          en: "P(1) checked directly by computation or definition.",
        },
        examples: ["P(1)"],
        hue: 210,
      },
      {
        id: "hyp",
        label: {
          ar: "الفرض (Hypothesis)",
          en: "Hypothesis",
        },
        role: {
          ar: "افتراض P(k)",
          en: "Assume P(k)",
        },
        detail: {
          ar: "افتراض مؤقت داخل الخطوة فقط.",
          en: "A temporary assumption inside the step only.",
        },
        examples: ["assume P(k)"],
        hue: 180,
      },
      {
        id: "step",
        label: {
          ar: "الخطوة (Step)",
          en: "Step",
        },
        role: {
          ar: "P(k) تستلزم P(k+1)",
          en: "P(k) implies P(k+1)",
        },
        detail: {
          ar: "قلب البرهان: انتقال معلل من k إلى تاليه.",
          en: "The heart: a justified move from k to its successor.",
        },
        examples: ["P(k)→P(k+1)"],
        hue: 150,
      },
      {
        id: "all",
        label: {
          ar: "الكل (All Cases)",
          en: "All Cases",
        },
        role: {
          ar: "كل الطبيعية",
          en: "All naturals",
        },
        detail: {
          ar: "سلسلة لا تنقطع من القاعدة إلى ما لا نهاية.",
          en: "An unbroken chain from the base to infinity.",
        },
        examples: ["∀n P(n)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قاعدة",
          en: "1 · Base",
        },
        body: {
          ar: "نثبت أول حالة مباشرة.",
          en: "Prove the first case directly.",
        },
        nodeIndex: 0,
        payload: "P(1) ✓",
      },
      {
        title: {
          ar: "2 · فرض",
          en: "2 · Assume",
        },
        body: {
          ar: "نفترض P(k) لعدد اختياري k.",
          en: "Assume P(k) for an arbitrary k.",
        },
        nodeIndex: 1,
        payload: "P(k)",
      },
      {
        title: {
          ar: "3 · خطوة",
          en: "3 · Step",
        },
        body: {
          ar: "نشتق P(k+1) مستخدمين الفرض.",
          en: "Derive P(k+1) using the hypothesis.",
        },
        nodeIndex: 2,
        payload: "P(k+1)",
      },
      {
        title: {
          ar: "4 · كل",
          en: "4 · All",
        },
        body: {
          ar: "تسقط القطع كلها تباعًا.",
          en: "All dominoes fall in turn.",
        },
        nodeIndex: 3,
        payload: "∀n ✓",
      },
    ],
  },
  "discrete-math/recursion-sequences-recurrences": {
    title: {
      ar: "محاكاة: بناء تكراري (Recursive Building)",
      en: "Simulation: recursive building",
    },
    intro: {
      ar: "تتبّع تعريفًا تكراريًا من القاعدة إلى النمو إلى الصيغة المغلقة.",
      en: "Follow a recursive definition from base to growth to closed form.",
    },
    layout: "flow",
    nodes: [
      {
        id: "base",
        label: {
          ar: "القاعدة (Base)",
          en: "Base",
        },
        role: {
          ar: "كائنات ابتدائية",
          en: "Initial objects",
        },
        detail: {
          ar: "نقطة توقف الرجوع وبداية البناء.",
          en: "Where regress stops and building starts.",
        },
        examples: ["F(0)=0", "F(1)=1"],
        hue: 210,
      },
      {
        id: "step",
        label: {
          ar: "الخطوة (Step)",
          en: "Step",
        },
        role: {
          ar: "بناء من الأصغر",
          en: "Build from smaller",
        },
        detail: {
          ar: "حد جديد من حدود سابقة أصغر.",
          en: "A new term from smaller previous terms.",
        },
        examples: ["F(n)=F(n−1)+F(n−2)"],
        hue: 180,
      },
      {
        id: "terms",
        label: {
          ar: "الحدود (Terms)",
          en: "Terms",
        },
        role: {
          ar: "متتالية تتولد",
          en: "Generated sequence",
        },
        detail: {
          ar: "حساب متسلسل يكشف النمط والنمو.",
          en: "Sequential computation reveals pattern and growth.",
        },
        examples: ["0,1,1,2,3,5"],
        hue: 150,
      },
      {
        id: "closed",
        label: {
          ar: "الصيغة المغلقة (Closed Form)",
          en: "Closed Form",
        },
        role: {
          ar: "حساب مباشر",
          en: "Direct computation",
        },
        detail: {
          ar: "تعبير بلا رجوع يتحقق بالاستقراء.",
          en: "Expression without recursion, verified by induction.",
        },
        examples: ["2ⁿ−1"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قاعدة",
          en: "1 · Base",
        },
        body: {
          ar: "نثبّت القيم الابتدائية.",
          en: "Fix the initial values.",
        },
        nodeIndex: 0,
        payload: "F(0), F(1)",
      },
      {
        title: {
          ar: "2 · خطوة",
          en: "2 · Step",
        },
        body: {
          ar: "نبني حدًّا من سابقيه.",
          en: "Build a term from predecessors.",
        },
        nodeIndex: 1,
        payload: "F(n)",
      },
      {
        title: {
          ar: "3 · حدود",
          en: "3 · Terms",
        },
        body: {
          ar: "نولّد متتالية ونلاحظ النمو.",
          en: "Generate terms and notice growth.",
        },
        nodeIndex: 2,
        payload: "0,1,1,2,3,5,8",
      },
      {
        title: {
          ar: "4 · إغلاق",
          en: "4 · Close",
        },
        body: {
          ar: "نخمّن صيغة مغلقة ونتحقق.",
          en: "Guess a closed form and verify.",
        },
        nodeIndex: 3,
        payload: "closed ✓",
      },
    ],
  },
  "discrete-math/counting-principles-pigeonhole": {
    title: {
      ar: "محاكاة: مراحل العدّ (Counting Stages)",
      en: "Simulation: counting stages",
    },
    intro: {
      ar: "تتبّع مسألة عدّ من البنية إلى المبدأ إلى الناتج إلى ضمان التصادم.",
      en: "Follow a counting problem from structure to principle to result to collision guarantee.",
    },
    layout: "flow",
    nodes: [
      {
        id: "structure",
        label: {
          ar: "البنية (Structure)",
          en: "Structure",
        },
        role: {
          ar: "أو أم ثم؟",
          en: "Or or then?",
        },
        detail: {
          ar: "تحديد البدائل والمراحل قبل أي حساب.",
          en: "Identify alternatives and stages before computing.",
        },
        examples: ["or / then"],
        hue: 210,
      },
      {
        id: "principle",
        label: {
          ar: "المبدأ (Principle)",
          en: "Principle",
        },
        role: {
          ar: "جمع أو ضرب",
          en: "Sum or product",
        },
        detail: {
          ar: "متنافية تُجمع ومتسلسلة تُضرب.",
          en: "Exclusive adds, sequential multiplies.",
        },
        examples: ["m+n", "m×n"],
        hue: 180,
      },
      {
        id: "overlap",
        label: {
          ar: "التداخل (Overlap)",
          en: "Overlap",
        },
        role: {
          ar: "تصحيح مكرر",
          en: "Correct repetition",
        },
        detail: {
          ar: "الشمول والاستبعاد بإشارات متناوبة.",
          en: "Inclusion-exclusion with alternating signs.",
        },
        examples: ["|A∪B|"],
        hue: 150,
      },
      {
        id: "pigeon",
        label: {
          ar: "برج الحمام (Pigeonhole)",
          en: "Pigeonhole",
        },
        role: {
          ar: "تصادم مضمون",
          en: "Guaranteed collision",
        },
        detail: {
          ar: "فائض العناصر على الصناديق يفرض مشاركة.",
          en: "Excess items over boxes forces sharing.",
        },
        examples: ["n+1 in n"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بنية",
          en: "1 · Structure",
        },
        body: {
          ar: "نسأل: بدائل أم مراحل؟",
          en: "Ask: alternatives or stages?",
        },
        nodeIndex: 0,
        payload: "or/then?",
      },
      {
        title: {
          ar: "2 · مبدأ",
          en: "2 · Principle",
        },
        body: {
          ar: "نجمع أو نضرب بحسب البنية.",
          en: "Add or multiply by structure.",
        },
        nodeIndex: 1,
        payload: "m×n",
      },
      {
        title: {
          ar: "3 · تداخل",
          en: "3 · Overlap",
        },
        body: {
          ar: "نصحح العدّ المكرر عند التداخل.",
          en: "Correct repeated counting under overlap.",
        },
        nodeIndex: 2,
        payload: "−|A∩B|",
      },
      {
        title: {
          ar: "4 · ضمان",
          en: "4 · Guarantee",
        },
        body: {
          ar: "نفحص فائضًا يفرض تصادمًا.",
          en: "Check excess forcing a collision.",
        },
        nodeIndex: 3,
        payload: "collision ✓",
      },
    ],
  },
  "discrete-math/permutations-combinations-binomial": {
    title: {
      ar: "محاكاة: ترتيب أم اختيار؟ (Order or Selection?)",
      en: "Simulation: order or selection?",
    },
    intro: {
      ar: "تتبّع مسألة من سؤال التبادل إلى الصيغة إلى معامل ذات الحدين.",
      en: "Follow a problem from the swap question to formula to binomial coefficient.",
    },
    layout: "flow",
    nodes: [
      {
        id: "swap",
        label: {
          ar: "سؤال التبادل (Swap Question)",
          en: "Swap Question",
        },
        role: {
          ar: "هل الترتيب يهم؟",
          en: "Does order matter?",
        },
        detail: {
          ar: "تبادل عنصرين: نتيجة جديدة أم نفسها؟",
          en: "Swapping two elements: new outcome or same?",
        },
        examples: ["order?"],
        hue: 210,
      },
      {
        id: "perm",
        label: {
          ar: "التبديل (Permutation)",
          en: "Permutation",
        },
        role: {
          ar: "P(n,r)",
          en: "P(n,r)",
        },
        detail: {
          ar: "ترتيب مرتب بمبدأ الضرب المتناقص.",
          en: "Ordered arrangement by decreasing product rule.",
        },
        examples: ["n!/(n−r)!"],
        hue: 180,
      },
      {
        id: "comb",
        label: {
          ar: "التوفيق (Combination)",
          en: "Combination",
        },
        role: {
          ar: "C(n,r)",
          en: "C(n,r)",
        },
        detail: {
          ar: "اختيار غير مرتب: اقسم على r!.",
          en: "Unordered selection: divide by r!.",
        },
        examples: ["n!/(r!(n−r)!)"],
        hue: 150,
      },
      {
        id: "binom",
        label: {
          ar: "ذات الحدين (Binomial)",
          en: "Binomial",
        },
        role: {
          ar: "معاملات باسكال",
          en: "Pascal coefficients",
        },
        detail: {
          ar: "C(n,r) معاملات (x+y)ⁿ ومجموعها 2ⁿ.",
          en: "C(n,r) are (x+y)ⁿ coefficients summing to 2ⁿ.",
        },
        examples: ["(x+y)ⁿ"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال",
          en: "1 · Ask",
        },
        body: {
          ar: "هل يهم الترتيب؟",
          en: "Does order matter?",
        },
        nodeIndex: 0,
        payload: "swap?",
      },
      {
        title: {
          ar: "2 · ترتيب",
          en: "2 · Arrange",
        },
        body: {
          ar: "إن همّ فتبديل P(n,r).",
          en: "If yes, permutation P(n,r).",
        },
        nodeIndex: 1,
        payload: "P(n,r)",
      },
      {
        title: {
          ar: "3 · اختيار",
          en: "3 · Select",
        },
        body: {
          ar: "إن لم يهم فتوفيق C(n,r).",
          en: "If no, combination C(n,r).",
        },
        nodeIndex: 2,
        payload: "C(n,r)",
      },
      {
        title: {
          ar: "4 · توسيع",
          en: "4 · Expand",
        },
        body: {
          ar: "المعاملات توسّع (x+y)ⁿ.",
          en: "Coefficients expand (x+y)ⁿ.",
        },
        nodeIndex: 3,
        payload: "ΣC(n,r)=2ⁿ ✓",
      },
    ],
  },
  "discrete-math/discrete-probability-expected-value": {
    title: {
      ar: "محاكاة: من عدّ إلى توقّع (Counting to Expectation)",
      en: "Simulation: counting to expectation",
    },
    intro: {
      ar: "تتبّع تجربة من فضاء العينة إلى الاحتمال إلى التحديث ببايز إلى القيمة المتوقعة.",
      en: "Follow an experiment from sample space to probability to Bayes update to expected value.",
    },
    layout: "flow",
    nodes: [
      {
        id: "space",
        label: {
          ar: "فضاء العينة (Sample Space)",
          en: "Sample Space",
        },
        role: {
          ar: "كل النتائج",
          en: "All outcomes",
        },
        detail: {
          ar: "نتائج متساوية الإمكان تُعدّ حالاتها.",
          en: "Equally likely outcomes whose cases are counted.",
        },
        examples: ["36 pairs"],
        hue: 210,
      },
      {
        id: "event",
        label: {
          ar: "الحدث (Event)",
          en: "Event",
        },
        role: {
          ar: "حالات مؤيدة",
          en: "Favorable cases",
        },
        detail: {
          ar: "مجموعة جزئية نسبتها هي الاحتمال.",
          en: "A subset whose ratio is the probability.",
        },
        examples: ["P(A)=|A|/|S|"],
        hue: 180,
      },
      {
        id: "bayes",
        label: {
          ar: "بايز (Bayes)",
          en: "Bayes",
        },
        role: {
          ar: "تحديث بالدليل",
          en: "Update with evidence",
        },
        detail: {
          ar: "سابق وانتشار ودليل يعطون احتمالًا بعديًا.",
          en: "Prior, base rate, and evidence give a posterior.",
        },
        examples: ["P(A|B)"],
        hue: 150,
      },
      {
        id: "ev",
        label: {
          ar: "القيمة المتوقعة (Expected Value)",
          en: "Expected Value",
        },
        role: {
          ar: "متوسط مرجح",
          en: "Weighted average",
        },
        detail: {
          ar: "قيمة في احتمالها مجموعًا لقرار طويل الأمد.",
          en: "Value times probability summed for long-run decisions.",
        },
        examples: ["E[X]=Σx·p"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فضاء",
          en: "1 · Space",
        },
        body: {
          ar: "نعدّ كل النتائج الممكنة.",
          en: "Count all possible outcomes.",
        },
        nodeIndex: 0,
        payload: "|S|",
      },
      {
        title: {
          ar: "2 · حدث",
          en: "2 · Event",
        },
        body: {
          ar: "نعدّ المؤيدة ونقسم.",
          en: "Count favorable and divide.",
        },
        nodeIndex: 1,
        payload: "P(A)",
      },
      {
        title: {
          ar: "3 · تحديث",
          en: "3 · Update",
        },
        body: {
          ar: "دليل جديد يحدّث الاحتمال ببايز.",
          en: "New evidence updates probability by Bayes.",
        },
        nodeIndex: 2,
        payload: "P(A|B)",
      },
      {
        title: {
          ar: "4 · توقّع",
          en: "4 · Expect",
        },
        body: {
          ar: "نرجّح القيم باحتمالاتها لقرار.",
          en: "Weight values by probabilities for a decision.",
        },
        nodeIndex: 3,
        payload: "E[X] ✓",
      },
    ],
  },
  "discrete-math/divisibility-gcd-euclid": {
    title: {
      ar: "محاكاة: سلّم إقليدس (Euclid's Ladder)",
      en: "Simulation: Euclid's ladder",
    },
    intro: {
      ar: "تتبّع زوجًا يتناقص بالبواقي إلى القاسم ثم إلى معاملات بيزو.",
      en: "Follow a pair shrinking by remainders to the gcd then Bezout coefficients.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pair",
        label: {
          ar: "الزوج (Pair)",
          en: "Pair",
        },
        role: {
          ar: "عددان موجبان",
          en: "Two positive numbers",
        },
        detail: {
          ar: "نبدأ بالأكبر والأصغر وقاسمهما هدفنا.",
          en: "Start with larger and smaller; their gcd is the goal.",
        },
        examples: ["(48,18)"],
        hue: 210,
      },
      {
        id: "remainder",
        label: {
          ar: "الباقي (Remainder)",
          en: "Remainder",
        },
        role: {
          ar: "قسمة وباقٍ وحيد",
          en: "Division, unique remainder",
        },
        detail: {
          ar: "a=bq+r مع باقٍ أصغر من القاسم.",
          en: "a=bq+r with remainder below divisor.",
        },
        examples: ["48=18·2+12"],
        hue: 180,
      },
      {
        id: "gcd",
        label: {
          ar: "القاسم (GCD)",
          en: "GCD",
        },
        role: {
          ar: "آخر باقٍ غير صفري",
          en: "Last nonzero remainder",
        },
        detail: {
          ar: "عند باقٍ صفري يكون القاسم الحالي هو الأكبر المشترك.",
          en: "At zero remainder the current divisor is the gcd.",
        },
        examples: ["gcd=6"],
        hue: 150,
      },
      {
        id: "bezout",
        label: {
          ar: "بيزو (Bezout)",
          en: "Bezout",
        },
        role: {
          ar: "معاملات عكسية",
          en: "Back-substituted coefficients",
        },
        detail: {
          ar: "تتبع الخطوات عكسيًا يعطي ax+by=gcd.",
          en: "Reversing steps gives ax+by=gcd.",
        },
        examples: ["−48+3·18=6"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · زوج",
          en: "1 · Pair",
        },
        body: {
          ar: "نرتّب العددين أكبر فأصغر.",
          en: "Order the numbers larger then smaller.",
        },
        nodeIndex: 0,
        payload: "(48,18)",
      },
      {
        title: {
          ar: "2 · باقٍ",
          en: "2 · Remainder",
        },
        body: {
          ar: "نستبدل الزوج بالأصغر والباقي.",
          en: "Replace pair with smaller and remainder.",
        },
        nodeIndex: 1,
        payload: "(18,12)",
      },
      {
        title: {
          ar: "3 · قاسم",
          en: "3 · GCD",
        },
        body: {
          ar: "باقٍ صفري يعلن القاسم الأكبر.",
          en: "Zero remainder announces the gcd.",
        },
        nodeIndex: 2,
        payload: "gcd=6",
      },
      {
        title: {
          ar: "4 · بيزو",
          en: "4 · Bezout",
        },
        body: {
          ar: "نعكس الخطوات للمعاملات.",
          en: "Reverse steps for coefficients.",
        },
        nodeIndex: 3,
        payload: "ax+by=6 ✓",
      },
    ],
  },
  "discrete-math/modular-arithmetic-primes": {
    title: {
      ar: "محاكاة: ساعة البواقي (Remainder Clock)",
      en: "Simulation: remainder clock",
    },
    intro: {
      ar: "تتبّع عددًا يختزل لباقيه ثم يعكس ثم يُرفع لأسّ بفيرما.",
      en: "Follow a number reducing to its remainder, inverting, then exponentiating by Fermat.",
    },
    layout: "flow",
    nodes: [
      {
        id: "reduce",
        label: {
          ar: "الاختزال (Reduction)",
          en: "Reduction",
        },
        role: {
          ar: "باقٍ في النطاق",
          en: "Remainder in range",
        },
        detail: {
          ar: "كل عدد يكافئ باقيه بين 0 وm−1.",
          en: "Every number equals its remainder between 0 and m−1.",
        },
        examples: ["14≡2 (mod 12)"],
        hue: 210,
      },
      {
        id: "ops",
        label: {
          ar: "العمليات (Operations)",
          en: "Operations",
        },
        role: {
          ar: "جمع وضرب مختزل",
          en: "Reduced add and multiply",
        },
        detail: {
          ar: "اختزل العوامل والناتج فتبقى الأعداد صغيرة.",
          en: "Reduce factors and result so numbers stay small.",
        },
        examples: ["(a·b) mod m"],
        hue: 180,
      },
      {
        id: "inverse",
        label: {
          ar: "المعكوس (Inverse)",
          en: "Inverse",
        },
        role: {
          ar: "ax≡1 عند gcd=1",
          en: "ax≡1 when gcd=1",
        },
        detail: {
          ar: "بيزو يستخرجه، وغيابه عند قاسم مشترك.",
          en: "Bezout extracts it; absent under common divisor.",
        },
        examples: ["3⁻¹≡5 (mod 7)"],
        hue: 150,
      },
      {
        id: "fermat",
        label: {
          ar: "فيرما (Fermat)",
          en: "Fermat",
        },
        role: {
          ar: "أسّ يختزل بترديد أولي",
          en: "Exponent reduces mod prime",
        },
        detail: {
          ar: "aᵖ⁻¹≡1 تختزل الأسس العملاقة.",
          en: "aᵖ⁻¹≡1 reduces giant exponents.",
        },
        examples: ["3¹⁰⁰ mod 7"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اختزال",
          en: "1 · Reduce",
        },
        body: {
          ar: "نردّ العدد إلى باقيه.",
          en: "Reduce the number to its remainder.",
        },
        nodeIndex: 0,
        payload: "a mod m",
      },
      {
        title: {
          ar: "2 · حساب",
          en: "2 · Compute",
        },
        body: {
          ar: "نجمع ونضرب مع اختزال وسيط.",
          en: "Add and multiply with intermediate reduction.",
        },
        nodeIndex: 1,
        payload: "(a·b) mod m",
      },
      {
        title: {
          ar: "3 · عكس",
          en: "3 · Invert",
        },
        body: {
          ar: "نفحص gcd ثم نستخرج المعكوس.",
          en: "Check gcd then extract the inverse.",
        },
        nodeIndex: 2,
        payload: "a⁻¹",
      },
      {
        title: {
          ar: "4 · أسّ",
          en: "4 · Exponentiate",
        },
        body: {
          ar: "فيرما تختزل الأس الكبير.",
          en: "Fermat reduces the large exponent.",
        },
        nodeIndex: 3,
        payload: "aᵉ mod p ✓",
      },
    ],
  },
  "discrete-math/graph-theory-basics": {
    title: {
      ar: "محاكاة: شبكة تتشكل (Network Forming)",
      en: "Simulation: network forming",
    },
    intro: {
      ar: "تتبّع رسمًا من رؤوسه إلى درجاته إلى مسار فيه إلى تمثيله.",
      en: "Follow a graph from vertices to degrees to a path to its representation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vertices",
        label: {
          ar: "الرؤوس (Vertices)",
          en: "Vertices",
        },
        role: {
          ar: "عناصر الشبكة",
          en: "Network elements",
        },
        detail: {
          ar: "أشخاص أو مدن أو مهام بحسب النمذجة.",
          en: "People, cities, or tasks by modeling.",
        },
        examples: ["V"],
        hue: 210,
      },
      {
        id: "edges",
        label: {
          ar: "الحواف (Edges)",
          en: "Edges",
        },
        role: {
          ar: "علاقات بينها",
          en: "Relations between them",
        },
        detail: {
          ar: "موجهة بأسهم أو غير موجهة بلا اتجاه.",
          en: "Directed arrows or undirected links.",
        },
        examples: ["E"],
        hue: 180,
      },
      {
        id: "degrees",
        label: {
          ar: "الدرجات (Degrees)",
          en: "Degrees",
        },
        role: {
          ar: "حواف كل رأس",
          en: "Edges per vertex",
        },
        detail: {
          ar: "مجموعها ضعف الحواف بالمصافحة.",
          en: "Their sum is twice edges by handshaking.",
        },
        examples: ["Σdeg=2|E|"],
        hue: 150,
      },
      {
        id: "repr",
        label: {
          ar: "التمثيل (Representation)",
          en: "Representation",
        },
        role: {
          ar: "قائمة أو مصفوفة",
          en: "List or matrix",
        },
        detail: {
          ar: "الكثافة تحكم اختيار بنية البيانات.",
          en: "Density governs the data-structure choice.",
        },
        examples: ["adj list"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رؤوس",
          en: "1 · Vertices",
        },
        body: {
          ar: "نحدّد عناصر الشبكة.",
          en: "Identify network elements.",
        },
        nodeIndex: 0,
        payload: "V",
      },
      {
        title: {
          ar: "2 · حواف",
          en: "2 · Edges",
        },
        body: {
          ar: "نصل العلاقات ونقرر الاتجاه.",
          en: "Connect relations and decide direction.",
        },
        nodeIndex: 1,
        payload: "E",
      },
      {
        title: {
          ar: "3 · درجات",
          en: "3 · Degrees",
        },
        body: {
          ar: "نعدّ حواف كل رأس ونتحقق بالمصافحة.",
          en: "Count each degree and verify by handshaking.",
        },
        nodeIndex: 2,
        payload: "Σdeg=2|E|",
      },
      {
        title: {
          ar: "4 · تمثيل",
          en: "4 · Represent",
        },
        body: {
          ar: "نختار قائمة أو مصفوفة بالكثافة.",
          en: "Choose list or matrix by density.",
        },
        nodeIndex: 3,
        payload: "representation ✓",
      },
    ],
  },
  "discrete-math/graph-traversal-connectivity-bipartite": {
    title: {
      ar: "محاكاة: موجة الاجتياز (Traversal Wave)",
      en: "Simulation: traversal wave",
    },
    intro: {
      ar: "تتبّع BFS من بداية إلى طبقات إلى مكونات إلى تلوين.",
      en: "Follow BFS from a start to layers to components to coloring.",
    },
    layout: "flow",
    nodes: [
      {
        id: "start",
        label: {
          ar: "البداية (Start)",
          en: "Start",
        },
        role: {
          ar: "رأس الانطلاق",
          en: "Launch vertex",
        },
        detail: {
          ar: "مسافته صفر ويُعلَّم مُزارًا عند الإدخال.",
          en: "Distance zero, marked visited on enqueue.",
        },
        examples: ["dist=0"],
        hue: 210,
      },
      {
        id: "queue",
        label: {
          ar: "الطابور (Queue)",
          en: "Queue",
        },
        role: {
          ar: "أول داخل أول خارج",
          en: "First in, first out",
        },
        detail: {
          ar: "يفرض ترتيب الطبقات بمسافة متزايدة.",
          en: "Enforces layer order of increasing distance.",
        },
        examples: ["FIFO"],
        hue: 180,
      },
      {
        id: "layers",
        label: {
          ar: "الطبقات (Layers)",
          en: "Layers",
        },
        role: {
          ar: "مسافات أقصر",
          en: "Shortest distances",
        },
        detail: {
          ar: "أول وصول لكل رأس عبر أقصر مسار حواف.",
          en: "First arrival at each vertex via fewest edges.",
        },
        examples: ["dist+1"],
        hue: 150,
      },
      {
        id: "components",
        label: {
          ar: "المكونات (Components)",
          en: "Components",
        },
        role: {
          ar: "جزر منفصلة",
          en: "Separate islands",
        },
        detail: {
          ar: "رؤوس غير مُزارة تعني مكونًا جديدًا.",
          en: "Unvisited vertices mean a new component.",
        },
        examples: ["restart"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بداية",
          en: "1 · Start",
        },
        body: {
          ar: "نبدأ برأس ومسافة صفر.",
          en: "Start at a vertex, distance zero.",
        },
        nodeIndex: 0,
        payload: "dist=0",
      },
      {
        title: {
          ar: "2 · طابور",
          en: "2 · Queue",
        },
        body: {
          ar: "الجيران يدخلون الطابور مُعلَّمين.",
          en: "Neighbors enter the queue marked.",
        },
        nodeIndex: 1,
        payload: "enqueue",
      },
      {
        title: {
          ar: "3 · طبقات",
          en: "3 · Layers",
        },
        body: {
          ar: "المسافة تزيد طبقة بعد طبقة.",
          en: "Distance grows layer by layer.",
        },
        nodeIndex: 2,
        payload: "dist+1",
      },
      {
        title: {
          ar: "4 · مكونات",
          en: "4 · Components",
        },
        body: {
          ar: "غير المُزار يبدأ مكونًا جديدًا.",
          en: "Unvisited starts a new component.",
        },
        nodeIndex: 3,
        payload: "components ✓",
      },
    ],
  },
  "discrete-math/trees-spanning-mst": {
    title: {
      ar: "محاكاة: شبكة بأقل كلفة (Cheapest Network)",
      en: "Simulation: cheapest network",
    },
    intro: {
      ar: "تتبّع بناء شجرة ممتدة دنيا من فرز الحواف إلى رفض الدورات إلى الربط الكامل.",
      en: "Follow MST building from sorting edges to rejecting cycles to full connection.",
    },
    layout: "flow",
    nodes: [
      {
        id: "edges",
        label: {
          ar: "الحواف الموزونة (Weighted Edges)",
          en: "Weighted Edges",
        },
        role: {
          ar: "كلف ربط",
          en: "Connection costs",
        },
        detail: {
          ar: "كل حافة بكلفة بناء أو مسافة.",
          en: "Each edge with building cost or distance.",
        },
        examples: ["w(u,v)"],
        hue: 210,
      },
      {
        id: "sort",
        label: {
          ar: "الفرز (Sort)",
          en: "Sort",
        },
        role: {
          ar: "أرخص أولًا",
          en: "Cheapest first",
        },
        detail: {
          ar: "كروسكال يعالج الحواف صعودًا بالوزن.",
          en: "Kruskal processes edges by increasing weight.",
        },
        examples: ["sorted edges"],
        hue: 180,
      },
      {
        id: "unionfind",
        label: {
          ar: "اتحاد-بحث (Union-Find)",
          en: "Union-Find",
        },
        role: {
          ar: "مكونات متتبعة",
          en: "Tracked components",
        },
        detail: {
          ar: "حافة داخل مكون واحد دورة مرفوضة.",
          en: "Edge inside one component is a rejected cycle.",
        },
        examples: ["find(u)≠find(v)"],
        hue: 150,
      },
      {
        id: "mst",
        label: {
          ar: "الشجرة الدنيا (MST)",
          en: "MST",
        },
        role: {
          ar: "ربط كامل بأقل مجموع",
          en: "Full connection, least total",
        },
        detail: {
          ar: "n−1 حافة تصل الكل بأقل كلفة شبكة.",
          en: "n−1 edges connecting all at least network cost.",
        },
        examples: ["n−1 edges"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حواف",
          en: "1 · Edges",
        },
        body: {
          ar: "نسرد الحواف بأوزانها.",
          en: "List edges with weights.",
        },
        nodeIndex: 0,
        payload: "weighted",
      },
      {
        title: {
          ar: "2 · فرز",
          en: "2 · Sort",
        },
        body: {
          ar: "نرتب صعودًا بالكلفة.",
          en: "Sort ascending by cost.",
        },
        nodeIndex: 1,
        payload: "cheapest first",
      },
      {
        title: {
          ar: "3 · فحص",
          en: "3 · Check",
        },
        body: {
          ar: "اتحاد-بحث يرفض صانعات الدورات.",
          en: "Union-find rejects cycle makers.",
        },
        nodeIndex: 2,
        payload: "no cycle",
      },
      {
        title: {
          ar: "4 · ربط",
          en: "4 · Connect",
        },
        body: {
          ar: "عند n−1 حافة اكتملت الشجرة الدنيا.",
          en: "At n−1 edges the MST is complete.",
        },
        nodeIndex: 3,
        payload: "MST ✓",
      },
    ],
  },
  "discrete-math/weighted-graphs-dijkstra": {
    title: {
      ar: "محاكاة: حسم الأقرب (Finalizing the Nearest)",
      en: "Simulation: finalizing the nearest",
    },
    intro: {
      ar: "تتبّع دايكسترا من مسافات مؤقتة إلى حسم وإرخاء حتى كل الرؤوس.",
      en: "Follow Dijkstra from tentative distances to finalization and relaxation across all vertices.",
    },
    layout: "flow",
    nodes: [
      {
        id: "tentative",
        label: {
          ar: "المسافات المؤقتة (Tentative)",
          en: "Tentative",
        },
        role: {
          ar: "وعود قابلة للتحسين",
          en: "Improvable promises",
        },
        detail: {
          ar: "أفضل معروف حتى الآن لكل رأس غير محسوم.",
          en: "Best known so far for each unsettled vertex.",
        },
        examples: ["dist[v]"],
        hue: 210,
      },
      {
        id: "heap",
        label: {
          ar: "كومة الأولوية (Priority Queue)",
          en: "Priority Queue",
        },
        role: {
          ar: "الأقرب يخرج أولًا",
          en: "Nearest exits first",
        },
        detail: {
          ar: "تختار الرأس ذا الوعد الأرخص التالي.",
          en: "Selects the vertex with cheapest next promise.",
        },
        examples: ["min dist"],
        hue: 180,
      },
      {
        id: "finalize",
        label: {
          ar: "الحسم (Finalize)",
          en: "Finalize",
        },
        role: {
          ar: "مسافة نهائية",
          en: "Final distance",
        },
        detail: {
          ar: "غير سالب الأوزان يعني لا تحسين لاحقًا.",
          en: "Nonnegative weights mean no later improvement.",
        },
        examples: ["settled"],
        hue: 150,
      },
      {
        id: "relax",
        label: {
          ar: "الإرخاء (Relax)",
          en: "Relax",
        },
        role: {
          ar: "تحسين الجيران",
          en: "Improve neighbors",
        },
        detail: {
          ar: "طريق عبر المحسوم قد يرخص جارًا.",
          en: "Routing through the settled vertex may cheapen a neighbor.",
        },
        examples: ["dist[w] update"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مؤقت",
          en: "1 · Tentative",
        },
        body: {
          ar: "مصدر صفر وغيره لا نهائية.",
          en: "Source zero, others infinity.",
        },
        nodeIndex: 0,
        payload: "dist",
      },
      {
        title: {
          ar: "2 · اختيار",
          en: "2 · Select",
        },
        body: {
          ar: "الكومة تخرج الأقرب غير المحسوم.",
          en: "Heap extracts nearest unsettled.",
        },
        nodeIndex: 1,
        payload: "min",
      },
      {
        title: {
          ar: "3 · حسم",
          en: "3 · Finalize",
        },
        body: {
          ar: "مسافته نهائية بأوزان غير سالبة.",
          en: "Its distance is final under nonnegative weights.",
        },
        nodeIndex: 2,
        payload: "settled",
      },
      {
        title: {
          ar: "4 · إرخاء",
          en: "4 · Relax",
        },
        body: {
          ar: "نحسّن جيرانه ونكرر حتى الكل.",
          en: "Improve neighbors and repeat until all settled.",
        },
        nodeIndex: 3,
        payload: "shortest ✓",
      },
    ],
  },
  "discrete-math/boolean-algebra-circuits": {
    title: {
      ar: "محاكاة: إشارة عبر بوابات (Signal Through Gates)",
      en: "Simulation: signal through gates",
    },
    intro: {
      ar: "تتبّع إشارة من مدخلات إلى بوابات إلى مخرج مبسط.",
      en: "Follow a signal from inputs through gates to a simplified output.",
    },
    layout: "flow",
    nodes: [
      {
        id: "inputs",
        label: {
          ar: "المدخلات (Inputs)",
          en: "Inputs",
        },
        role: {
          ar: "قيم 0 و1",
          en: "Values 0 and 1",
        },
        detail: {
          ar: "متغيرات بوليانية لكل توليفة صف جدول.",
          en: "Boolean variables; each combination is a table row.",
        },
        examples: ["x", "y"],
        hue: 210,
      },
      {
        id: "gates",
        label: {
          ar: "البوابات (Gates)",
          en: "Gates",
        },
        role: {
          ar: "AND وOR وNOT",
          en: "AND, OR, NOT",
        },
        detail: {
          ar: "عمليات فيزيائية تحسب التعبير.",
          en: "Physical operations computing the expression.",
        },
        examples: ["x·y", "x+y"],
        hue: 180,
      },
      {
        id: "simplify",
        label: {
          ar: "التبسيط (Simplify)",
          en: "Simplify",
        },
        role: {
          ar: "قوانين وكارنو",
          en: "Laws and Karnaugh",
        },
        detail: {
          ar: "بوابات أقل بتكافؤ محفوظ في كل صف.",
          en: "Fewer gates with equivalence preserved every row.",
        },
        examples: ["x+xy=x"],
        hue: 150,
      },
      {
        id: "output",
        label: {
          ar: "المخرج (Output)",
          en: "Output",
        },
        role: {
          ar: "دالة محققة",
          en: "Realized function",
        },
        detail: {
          ar: "جدول المخرج يطابق الدالة المطلوبة.",
          en: "Output table matches the required function.",
        },
        examples: ["f(x,y)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مدخلات",
          en: "1 · Inputs",
        },
        body: {
          ar: "نثبّت توليفة قيم ثنائية.",
          en: "Fix a binary value combination.",
        },
        nodeIndex: 0,
        payload: "x,y",
      },
      {
        title: {
          ar: "2 · بوابات",
          en: "2 · Gates",
        },
        body: {
          ar: "الإشارة تعبر البوابات بترتيب التعبير.",
          en: "Signal crosses gates in expression order.",
        },
        nodeIndex: 1,
        payload: "AND/OR",
      },
      {
        title: {
          ar: "3 · تبسيط",
          en: "3 · Simplify",
        },
        body: {
          ar: "قوانين تختصر الدائرة بلا تغيير وظيفة.",
          en: "Laws shorten the circuit without changing function.",
        },
        nodeIndex: 2,
        payload: "fewer gates",
      },
      {
        title: {
          ar: "4 · مخرج",
          en: "4 · Output",
        },
        body: {
          ar: "نتحقق من كل صفوف الجدول.",
          en: "Verify every table row.",
        },
        nodeIndex: 3,
        payload: "f ✓",
      },
    ],
  },
  "discrete-math/finite-automata-regular-expressions": {
    title: {
      ar: "محاكاة: سلسلة عبر حالات (String Through States)",
      en: "Simulation: string through states",
    },
    intro: {
      ar: "تتبّع سلسلة رمزًا رمزًا عبر حالات حتى قبول أو رفض.",
      en: "Follow a string symbol by symbol through states to accept or reject.",
    },
    layout: "flow",
    nodes: [
      {
        id: "start",
        label: {
          ar: "البداية (Start)",
          en: "Start",
        },
        role: {
          ar: "حالة أولى",
          en: "Initial state",
        },
        detail: {
          ar: "ذاكرة فارغة قبل قراءة أي رمز.",
          en: "Empty memory before reading any symbol.",
        },
        examples: ["q0"],
        hue: 210,
      },
      {
        id: "transition",
        label: {
          ar: "الانتقال (Transition)",
          en: "Transition",
        },
        role: {
          ar: "رمز يحرّك حالة",
          en: "Symbol moves state",
        },
        detail: {
          ar: "كل رمز ينقل بحسب جدول الانتقالات.",
          en: "Each symbol moves by the transition table.",
        },
        examples: ["δ(q,a)"],
        hue: 180,
      },
      {
        id: "memory",
        label: {
          ar: "الذاكرة (Memory)",
          en: "Memory",
        },
        role: {
          ar: "حالة حالية فقط",
          en: "Current state only",
        },
        detail: {
          ar: "تاريخ مضغوط لا سلسلة محفوظة كاملة.",
          en: "Compressed history, not the full stored string.",
        },
        examples: ["state"],
        hue: 150,
      },
      {
        id: "accept",
        label: {
          ar: "القبول (Accept)",
          en: "Accept",
        },
        role: {
          ar: "نهاية في قبول",
          en: "End in acceptance",
        },
        detail: {
          ar: "انتهاء السلسلة في حالة قبول يعني قبولًا.",
          en: "String ending in an accept state means acceptance.",
        },
        examples: ["accept ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بداية",
          en: "1 · Start",
        },
        body: {
          ar: "نبدأ من حالة البداية.",
          en: "Begin at the start state.",
        },
        nodeIndex: 0,
        payload: "q0",
      },
      {
        title: {
          ar: "2 · قراءة",
          en: "2 · Read",
        },
        body: {
          ar: "كل رمز انتقال واحد في DFA.",
          en: "Each symbol is one DFA transition.",
        },
        nodeIndex: 1,
        payload: "symbol",
      },
      {
        title: {
          ar: "3 · ذاكرة",
          en: "3 · Memory",
        },
        body: {
          ar: "الحالة تلخص التاريخ ذا الصلة.",
          en: "State summarizes relevant history.",
        },
        nodeIndex: 2,
        payload: "state",
      },
      {
        title: {
          ar: "4 · حكم",
          en: "4 · Verdict",
        },
        body: {
          ar: "نهاية السلسلة قبول أو رفض.",
          en: "String end decides accept or reject.",
        },
        nodeIndex: 3,
        payload: "accept/reject ✓",
      },
    ],
  },
  "discrete-math/discrete-math-capstone": {
    title: {
      ar: "محاكاة: نظام الحرم المتكامل (Integrated Campus System)",
      en: "Simulation: integrated campus system",
    },
    intro: {
      ar: "تتبّع المشروع من المواصفات إلى العدّ والبرهان إلى الرسوم إلى أوتومات التسجيل.",
      en: "Follow the project from specifications to counting and proof to graphs to registration automaton.",
    },
    layout: "flow",
    nodes: [
      {
        id: "spec",
        label: {
          ar: "المواصفات (Specifications)",
          en: "Specifications",
        },
        role: {
          ar: "قواعد بمكمّمات",
          en: "Quantified rules",
        },
        detail: {
          ar: "مسندات ومجالات ونفي للاختبار قبل شيفرة.",
          en: "Predicates, domains, negated tests before code.",
        },
        examples: ["∀ student"],
        hue: 210,
      },
      {
        id: "count",
        label: {
          ar: "العدّ والاحتمال (Counting)",
          en: "Counting",
        },
        role: {
          ar: "توليفات وتوقع",
          en: "Combinations and expectation",
        },
        detail: {
          ar: "توافيق وفضاء عينة وقيمة متوقعة بافتراضات معلنة.",
          en: "Combinations, sample space, expected value with declared assumptions.",
        },
        examples: ["C(n,r)"],
        hue: 180,
      },
      {
        id: "graphs",
        label: {
          ar: "الرسوم (Graphs)",
          en: "Graphs",
        },
        role: {
          ar: "تبعيات وشبكة وتنقل",
          en: "Dependencies, network, travel",
        },
        detail: {
          ar: "فرز طوبولوجي وMST ودايكسترا بشروطها.",
          en: "Topological sort, MST, Dijkstra under their conditions.",
        },
        examples: ["MST", "Dijkstra"],
        hue: 150,
      },
      {
        id: "automaton",
        label: {
          ar: "أوتومات التسجيل (Automaton)",
          en: "Automaton",
        },
        role: {
          ar: "حالات وانتقالات مشروطة",
          en: "Guarded state transitions",
        },
        detail: {
          ar: "مسودة فمقدم فمؤكد أو ملغي بقواعد منطقية.",
          en: "Draft, submitted, confirmed or cancelled by logical rules.",
        },
        examples: ["draft→confirmed"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مواصفات",
          en: "1 · Specify",
        },
        body: {
          ar: "قواعد دقيقة بمكمّمات ومجالات.",
          en: "Precise quantified rules with domains.",
        },
        nodeIndex: 0,
        payload: "spec",
      },
      {
        title: {
          ar: "2 · عدّ وبرهان",
          en: "2 · Count and prove",
        },
        body: {
          ar: "توليفات واحتمال وخاصية مثبتة.",
          en: "Combinations, probability, proved property.",
        },
        nodeIndex: 1,
        payload: "C(n,r), proof",
      },
      {
        title: {
          ar: "3 · رسوم",
          en: "3 · Graphs",
        },
        body: {
          ar: "تبعيات وكابلات وتنقل بخوارزميات مشروطة.",
          en: "Dependencies, cables, travel by conditioned algorithms.",
        },
        nodeIndex: 2,
        payload: "MST + Dijkstra",
      },
      {
        title: {
          ar: "4 · حالات وتقييم",
          en: "4 · States and rubric",
        },
        body: {
          ar: "أوتومات تسجيل وتوثيق بروبرك 100.",
          en: "Registration automaton and 100-point rubric documentation.",
        },
        nodeIndex: 3,
        payload: "100 ✓",
      },
    ],
  },
};
