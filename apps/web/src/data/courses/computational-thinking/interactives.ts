import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for every Computational Thinking lesson, keyed by course/lesson slug. */
export const computationalThinkingInteractives: Record<
  string,
  LessonInteractive
> = {
  "computational-thinking/what-is-computational-thinking": {
    title: {
      ar: "محاكاة: رحلة مشكلة عبر الركائز الأربع (Four Pillars Journey)",
      en: "Simulation: a problem's journey through the four pillars",
    },
    intro: {
      ar: "تتبّع مشكلة رحلة مدرسية من الغموض إلى خطة مرتبة، وانقر كل ركيزة.",
      en: "Follow a school-trip problem from vagueness to an ordered plan, clicking each pillar.",
    },
    layout: "flow",
    nodes: [
      {
        id: "problem",
        label: {
          ar: "المشكلة الغامضة (Vague Problem)",
          en: "Vague Problem",
        },
        role: {
          ar: "نقطة البداية",
          en: "Starting point",
        },
        detail: {
          ar: "«نريد رحلة ناجحة» جملة لا تُنفَّذ؛ تحتاج صياغة وتفكيكًا.",
          en: "We want a successful trip is not executable; it needs formulation and decomposition.",
        },
        examples: ["school trip", "vague goal"],
        hue: 210,
      },
      {
        id: "decompose",
        label: {
          ar: "التفكيك (Decomposition)",
          en: "Decomposition",
        },
        role: {
          ar: "أجزاء قابلة للإسناد",
          en: "Assignable parts",
        },
        detail: {
          ar: "نقل وطعام وإشراف وميزانية: كل جزء يُسند ويُتابع وحده.",
          en: "Transport, food, supervision, budget: each part assigned and tracked alone.",
        },
        examples: ["transport", "budget"],
        hue: 180,
      },
      {
        id: "pattern",
        label: {
          ar: "الأنماط والتجريد (Patterns & Abstraction)",
          en: "Patterns & Abstraction",
        },
        role: {
          ar: "استعارة وتبسيط",
          en: "Reuse and simplify",
        },
        detail: {
          ar: "خطة العام الماضي نمط، و40 طالبًا يصبحون حافلة و40 وجبة.",
          en: "Last year's plan is the pattern; 40 students become one bus and 40 meals.",
        },
        examples: ["reuse plan", "40 -> 1 bus"],
        hue: 150,
      },
      {
        id: "algorithm",
        label: {
          ar: "الخوارزمية (Algorithm)",
          en: "Algorithm",
        },
        role: {
          ar: "خطوات مرتبة تُفحص",
          en: "Ordered checkable steps",
        },
        detail: {
          ar: "احجز ثم ادفع ثم انطلق: ترتيب شرطي يمكن مراجعته قبل التنفيذ.",
          en: "Book, pay, depart: a conditional order reviewable before execution.",
        },
        examples: ["book -> pay -> depart"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مشكلة غامضة",
          en: "1 · Vague problem",
        },
        body: {
          ar: "هدف عام بلا أجزاء ولا ترتيب.",
          en: "A general goal with no parts or order.",
        },
        nodeIndex: 0,
        payload: "school trip?",
      },
      {
        title: {
          ar: "2 · التفكيك",
          en: "2 · Decompose",
        },
        body: {
          ar: "أربعة أجزاء واضحة قابلة للإسناد.",
          en: "Four clear assignable parts.",
        },
        nodeIndex: 1,
        payload: "4 parts",
      },
      {
        title: {
          ar: "3 · نمط وتجريد",
          en: "3 · Pattern & abstract",
        },
        body: {
          ar: "استعارة خطة سابقة وتبسيط الأعداد.",
          en: "Reuse a past plan and simplify counts.",
        },
        nodeIndex: 2,
        payload: "reuse + simplify",
      },
      {
        title: {
          ar: "4 · خطوات مرتبة",
          en: "4 · Ordered steps",
        },
        body: {
          ar: "خطة تُنفَّذ وتُفحص خطوة خطوة.",
          en: "A plan executed and checked step by step.",
        },
        nodeIndex: 3,
        payload: "plan ✓",
      },
    ],
  },
  "computational-thinking/framing-the-problem": {
    title: {
      ar: "محاكاة: من طلب غامض إلى مواصفة (Vague Request to Specification)",
      en: "Simulation: vague request to specification",
    },
    intro: {
      ar: "تتبّع طلب «أفضل طالب» وهو يتحول إلى مدخلات ومخرجات وقيود وحالات حدية.",
      en: "Follow a best student request becoming inputs, outputs, constraints, and edge cases.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vague",
        label: {
          ar: "طلب غامض (Vague Request)",
          en: "Vague Request",
        },
        role: {
          ar: "بداية خطرة",
          en: "Dangerous start",
        },
        detail: {
          ar: "«اختر الأفضل» بلا معيار: كل حل قابل للطعن.",
          en: "Choose the best with no criterion: every answer is contestable.",
        },
        examples: ["best?"],
        hue: 210,
      },
      {
        id: "inputs",
        label: {
          ar: "المدخلات (Inputs)",
          en: "Inputs",
        },
        role: {
          ar: "ما يصل فعلًا",
          en: "What actually arrives",
        },
        detail: {
          ar: "أسماء ومعدلات ونسب تحسن: بيانات محددة الشكل.",
          en: "Names, averages, improvement rates: data with a defined shape.",
        },
        examples: ["names", "scores"],
        hue: 180,
      },
      {
        id: "outputs",
        label: {
          ar: "المخرجات والقيود (Outputs & Constraints)",
          en: "Outputs & Constraints",
        },
        role: {
          ar: "معيار نجاح",
          en: "Success criterion",
        },
        detail: {
          ar: "فائز واحد بأعلى معدل، والتعادل يُحسم بالأقدمية، قبل موعد الحفل.",
          en: "One winner by highest average, ties by seniority, before the ceremony.",
        },
        examples: ["one winner", "deadline"],
        hue: 150,
      },
      {
        id: "edge",
        label: {
          ar: "الحالات الحدية (Edge Cases)",
          en: "Edge Cases",
        },
        role: {
          ar: "اختبار الصياغة",
          en: "Framing test",
        },
        detail: {
          ar: "لا مرشحين؟ معدل مفقود؟ إجابات مكتوبة قبل التنفيذ.",
          en: "No candidates? Missing average? Answers written before execution.",
        },
        examples: ["empty", "missing"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب غامض",
          en: "1 · Vague request",
        },
        body: {
          ar: "كلمة «الأفضل» تخفي قرارًا.",
          en: "The word best hides a decision.",
        },
        nodeIndex: 0,
        payload: "best student?",
      },
      {
        title: {
          ar: "2 · مدخلات محددة",
          en: "2 · Defined inputs",
        },
        body: {
          ar: "بيانات بشكل معروف ومصدر معروف.",
          en: "Data with known shape and source.",
        },
        nodeIndex: 1,
        payload: "names + scores",
      },
      {
        title: {
          ar: "3 · معيار وقيود",
          en: "3 · Criterion & constraints",
        },
        body: {
          ar: "نجاح قابل للقياس وحدود صريحة.",
          en: "Measurable success and explicit limits.",
        },
        nodeIndex: 2,
        payload: "criterion set",
      },
      {
        title: {
          ar: "4 · حالات حدية",
          en: "4 · Edge cases",
        },
        body: {
          ar: "الفراغ والتعادل محسومان مسبقًا.",
          en: "Emptiness and ties settled in advance.",
        },
        nodeIndex: 3,
        payload: "spec ✓",
      },
    ],
  },
  "computational-thinking/decomposition": {
    title: {
      ar: "محاكاة: تفكيك تطبيق مكتبة (Library App Decomposition)",
      en: "Simulation: decomposing a library app",
    },
    intro: {
      ar: "من هدف ضخم واحد إلى أجزاء بواجهات واعتماديات مرتبة.",
      en: "From one huge goal to parts with interfaces and ordered dependencies.",
    },
    layout: "flow",
    nodes: [
      {
        id: "goal",
        label: {
          ar: "الهدف الكلي (Whole Goal)",
          en: "Whole Goal",
        },
        role: {
          ar: "نقطة البداية",
          en: "Starting point",
        },
        detail: {
          ar: "«تطبيق مكتبة» هدف لا يُنفَّذ دفعة واحدة.",
          en: "A library app is a goal not executed at once.",
        },
        examples: ["library app"],
        hue: 210,
      },
      {
        id: "parts",
        label: {
          ar: "الأجزاء (Parts)",
          en: "Parts",
        },
        role: {
          ar: "تقسيم أول",
          en: "First split",
        },
        detail: {
          ar: "كتب وأعضاء وإعارة وبحث: كل جزء مسؤولية واحدة.",
          en: "Books, members, lending, search: one responsibility each.",
        },
        examples: ["books", "members"],
        hue: 180,
      },
      {
        id: "interfaces",
        label: {
          ar: "الواجهات (Interfaces)",
          en: "Interfaces",
        },
        role: {
          ar: "عقود بين الأجزاء",
          en: "Contracts between parts",
        },
        detail: {
          ar: "الإعارة تأخذ رقمين وتعطي تاريخًا أو رفضًا مسببًا.",
          en: "Lending takes two ids and returns a date or reasoned refusal.",
        },
        examples: ["id + id -> due date"],
        hue: 150,
      },
      {
        id: "order",
        label: {
          ar: "الاعتماديات والترتيب (Dependencies & Order)",
          en: "Dependencies & Order",
        },
        role: {
          ar: "خطة تنفيذ",
          en: "Execution plan",
        },
        detail: {
          ar: "كتب وأعضاء أولًا، ثم إعارة، والبحث بالتوازي.",
          en: "Books and members first, then lending, search in parallel.",
        },
        examples: ["books -> lending"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هدف ضخم",
          en: "1 · Huge goal",
        },
        body: {
          ar: "مشروع واحد مخيف بلا أجزاء.",
          en: "One frightening project without parts.",
        },
        nodeIndex: 0,
        payload: "library app",
      },
      {
        title: {
          ar: "2 · أربعة أجزاء",
          en: "2 · Four parts",
        },
        body: {
          ar: "مسؤولية واحدة لكل جزء.",
          en: "One responsibility per part.",
        },
        nodeIndex: 1,
        payload: "4 parts",
      },
      {
        title: {
          ar: "3 · واجهات واضحة",
          en: "3 · Clear interfaces",
        },
        body: {
          ar: "مدخلات ومخرجات متفق عليها.",
          en: "Agreed inputs and outputs.",
        },
        nodeIndex: 2,
        payload: "interfaces",
      },
      {
        title: {
          ar: "4 · ترتيب وتوازٍ",
          en: "4 · Order & parallel",
        },
        body: {
          ar: "اعتماديات مرسومة وخطة يومية.",
          en: "Drawn dependencies and a daily plan.",
        },
        nodeIndex: 3,
        payload: "plan ✓",
      },
    ],
  },
  "computational-thinking/pattern-recognition": {
    title: {
      ar: "محاكاة: من تكرار إلى قاعدة عامة (Repetition to General Rule)",
      en: "Simulation: repetition to general rule",
    },
    intro: {
      ar: "سجل مبيعات متكرر الأصناف يتحول إلى عدّاد عام مختبر الحدود.",
      en: "A sales log with repeated items becomes a general counter with tested limits.",
    },
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: {
          ar: "بيانات متكررة (Repeated Data)",
          en: "Repeated Data",
        },
        role: {
          ar: "ملاحظة أولى",
          en: "First notice",
        },
        detail: {
          ar: "خبز وحليب يتكرران في سجل طويل ممل القراءة.",
          en: "Bread and milk repeat in a long tedious log.",
        },
        examples: ["bread", "milk", "bread"],
        hue: 210,
      },
      {
        id: "notice",
        label: {
          ar: "ملاحظة النمط (Notice Pattern)",
          en: "Notice Pattern",
        },
        role: {
          ar: "تشابه منتظم",
          en: "Regular similarity",
        },
        detail: {
          ar: "التكرار نفسه هو المعلومة: أصناف قليلة تتكرر كثيرًا.",
          en: "Repetition itself is the information: few items recur often.",
        },
        examples: ["few items, many repeats"],
        hue: 180,
      },
      {
        id: "generalize",
        label: {
          ar: "التعميم (Generalize)",
          en: "Generalize",
        },
        role: {
          ar: "أداة عامة",
          en: "General tool",
        },
        detail: {
          ar: "عدّاد يعمل لأي قائمة: مبيعات أو أخطاء أو كلمات.",
          en: "A counter for any list: sales, errors, or words.",
        },
        examples: ["count_items()"],
        hue: 150,
      },
      {
        id: "test",
        label: {
          ar: "اختبار الحدود (Test Limits)",
          en: "Test Limits",
        },
        role: {
          ar: "حذر علمي",
          en: "Scientific caution",
        },
        detail: {
          ar: "بيانات جديدة وسبب مفسر وحدود معلنة قبل القرار.",
          en: "New data, explaining cause, declared limits before deciding.",
        },
        examples: ["new data", "limits"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تكرار ممل",
          en: "1 · Tedious repetition",
        },
        body: {
          ar: "قائمة طويلة بأصناف قليلة.",
          en: "A long list with few items.",
        },
        nodeIndex: 0,
        payload: "sales log",
      },
      {
        title: {
          ar: "2 · نمط ملاحظ",
          en: "2 · Pattern noticed",
        },
        body: {
          ar: "التكرار يختصر الفهم.",
          en: "Repetition compresses understanding.",
        },
        nodeIndex: 1,
        payload: "pattern!",
      },
      {
        title: {
          ar: "3 · عدّاد عام",
          en: "3 · General counter",
        },
        body: {
          ar: "حل حالة صار أداة.",
          en: "A case solution became a tool.",
        },
        nodeIndex: 2,
        payload: "counts",
      },
      {
        title: {
          ar: "4 · حدود مختبرة",
          en: "4 · Tested limits",
        },
        body: {
          ar: "لا قرار قبل اختبار النمط.",
          en: "No decision before testing the pattern.",
        },
        nodeIndex: 3,
        payload: "verified ✓",
      },
    ],
  },
  "computational-thinking/abstraction": {
    title: {
      ar: "محاكاة: طبقات تجريد زر الحفظ (Save Button Abstraction Layers)",
      en: "Simulation: save button abstraction layers",
    },
    intro: {
      ar: "من ضغطة مستخدم إلى قطاعات قرص: كل طبقة تخفي ما تحتها.",
      en: "From a user click to disk sectors: each layer hides the one below.",
    },
    layout: "flow",
    nodes: [
      {
        id: "user",
        label: {
          ar: "المستخدم (User)",
          en: "User",
        },
        role: {
          ar: "هدف فقط",
          en: "Goal only",
        },
        detail: {
          ar: "يضغط حفظ ويريد تأكيدًا؛ لا يعرف ملفات ولا أقراصًا.",
          en: "Presses save and wants confirmation; knows no files or disks.",
        },
        examples: ["click save"],
        hue: 210,
      },
      {
        id: "app",
        label: {
          ar: "التطبيق (Application)",
          en: "Application",
        },
        role: {
          ar: "واجهة صغيرة",
          en: "Small interface",
        },
        detail: {
          ar: "يستدعي دالة حفظ بعقد واضح وفشل معلن.",
          en: "Calls a save function with clear contract and declared failure.",
        },
        examples: ["save(text)"],
        hue: 180,
      },
      {
        id: "fs",
        label: {
          ar: "نظام الملفات (Filesystem)",
          en: "Filesystem",
        },
        role: {
          ar: "طبقة وسيطة",
          en: "Middle layer",
        },
        detail: {
          ar: "يحوّل الاسم إلى مواضع تخزين ويدير المساحة.",
          en: "Turns the name into storage locations and manages space.",
        },
        examples: ["file -> blocks"],
        hue: 150,
      },
      {
        id: "disk",
        label: {
          ar: "القرص (Disk)",
          en: "Disk",
        },
        role: {
          ar: "واقع فيزيائي",
          en: "Physical reality",
        },
        detail: {
          ar: "قطاعات تُكتب فعلًا؛ امتلاؤه يتسرب فشلًا معلنًا.",
          en: "Sectors actually written; fullness leaks as declared failure.",
        },
        examples: ["sectors"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ضغطة حفظ",
          en: "1 · Save click",
        },
        body: {
          ar: "هدف بسيط بلغة المستخدم.",
          en: "A simple goal in user language.",
        },
        nodeIndex: 0,
        payload: "save",
      },
      {
        title: {
          ar: "2 · عقد الواجهة",
          en: "2 · Interface contract",
        },
        body: {
          ar: "مدخل نص ووعد تأكيد أو خطأ.",
          en: "Text input, promise of confirmation or error.",
        },
        nodeIndex: 1,
        payload: "save(text)",
      },
      {
        title: {
          ar: "3 · ترجمة الطبقات",
          en: "3 · Layer translation",
        },
        body: {
          ar: "اسم ملف يصبح مواضع تخزين.",
          en: "A filename becomes storage locations.",
        },
        nodeIndex: 2,
        payload: "blocks",
      },
      {
        title: {
          ar: "4 · واقع أو فشل معلن",
          en: "4 · Reality or declared failure",
        },
        body: {
          ar: "كتابة فعلية أو خطأ واضح لا صامت.",
          en: "Actual writing or a clear, not silent, error.",
        },
        nodeIndex: 3,
        payload: "saved ✓",
      },
    ],
  },
  "computational-thinking/representing-problems": {
    title: {
      ar: "محاكاة: البيانات نفسها بتمثيلات مختلفة (Same Data, Different Representations)",
      en: "Simulation: same data, different representations",
    },
    intro: {
      ar: "أسماء طلاب قائمة ثم مجموعة ثم قاموس: لاحظ أي سؤال يصبح سهلًا في كل تمثيل.",
      en: "Student names as list, set, then dictionary: notice which question becomes easy in each.",
    },
    layout: "flow",
    nodes: [
      {
        id: "list",
        label: {
          ar: "قائمة (List)",
          en: "List",
        },
        role: {
          ar: "ترتيب محفوظ",
          en: "Order preserved",
        },
        detail: {
          ar: "طباعة بالترتيب سهلة، والبحث فحص متسلسل بطيء.",
          en: "Ordered printing easy; search is slow sequential scan.",
        },
        examples: ["[Sara, Ali, Mona]"],
        hue: 210,
      },
      {
        id: "set",
        label: {
          ar: "مجموعة (Set)",
          en: "Set",
        },
        role: {
          ar: "عضوية فورية",
          en: "Instant membership",
        },
        detail: {
          ar: "سؤال هل مسجل؟ جواب فوري، لكن الترتيب والتكرار ضائعان.",
          en: "Is enrolled? Instant answer, but order and duplicates lost.",
        },
        examples: ["{Sara, Ali}"],
        hue: 180,
      },
      {
        id: "dict",
        label: {
          ar: "قاموس (Dictionary)",
          en: "Dictionary",
        },
        role: {
          ar: "بحث بمفتاح",
          en: "Key lookup",
        },
        detail: {
          ar: "رقم إلى اسم مباشرة؛ ذاكرة أثقل مقابل سرعة.",
          en: "Id to name directly; heavier memory for speed.",
        },
        examples: ["101 -> Sara"],
        hue: 150,
      },
      {
        id: "graph",
        label: {
          ar: "رسم بياني (Graph)",
          en: "Graph",
        },
        role: {
          ar: "علاقات ومسارات",
          en: "Relations and paths",
        },
        detail: {
          ar: "صداقات وطرق ببنيتها الطبيعية عقدًا وحواف.",
          en: "Friendships and roads in natural node-edge structure.",
        },
        examples: ["Sara - Ali"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قائمة مرتبة",
          en: "1 · Ordered list",
        },
        body: {
          ar: "طباعة سهلة وبحث بطيء.",
          en: "Easy printing, slow search.",
        },
        nodeIndex: 0,
        payload: "list",
      },
      {
        title: {
          ar: "2 · مجموعة عضوية",
          en: "2 · Membership set",
        },
        body: {
          ar: "جواب فوري بلا ترتيب.",
          en: "Instant answer, no order.",
        },
        nodeIndex: 1,
        payload: "in set?",
      },
      {
        title: {
          ar: "3 · قاموس بحث",
          en: "3 · Lookup dictionary",
        },
        body: {
          ar: "مفتاح يعطي قيمة مباشرة.",
          en: "Key gives value directly.",
        },
        nodeIndex: 2,
        payload: "id -> name",
      },
      {
        title: {
          ar: "4 · رسم علاقات",
          en: "4 · Relation graph",
        },
        body: {
          ar: "مسارات وعلاقات طبيعية.",
          en: "Natural paths and relations.",
        },
        nodeIndex: 3,
        payload: "graph ✓",
      },
    ],
  },
  "computational-thinking/algorithms-and-pseudocode": {
    title: {
      ar: "محاكاة: من شبه شيفرة إلى تنفيذ متتبَّع (Pseudocode to Traced Execution)",
      en: "Simulation: pseudocode to traced execution",
    },
    intro: {
      ar: "خوارزمية قائمة شرف تُكتب بشبه شيفرة ثم تُترجم وتُتتبع بثلاث قيم.",
      en: "An honor-list algorithm written in pseudocode, translated, and traced with three values.",
    },
    layout: "flow",
    nodes: [
      {
        id: "spec",
        label: {
          ar: "المواصفة (Specification)",
          en: "Specification",
        },
        role: {
          ar: "مدخلات ومخرجات",
          en: "Inputs and outputs",
        },
        detail: {
          ar: "طلاب بمعدلات، ومخرجات قائمة شرف بشرط 90 فأكثر.",
          en: "Students with averages; output an honor list at 90 or more.",
        },
        examples: ["students -> honor"],
        hue: 210,
      },
      {
        id: "pseudo",
        label: {
          ar: "شبه الشيفرة (Pseudocode)",
          en: "Pseudocode",
        },
        role: {
          ar: "منطق بلغة بشرية",
          en: "Logic in human language",
        },
        detail: {
          ar: "لكل طالب: إن كان المعدل 90 فأكثر أضف الاسم.",
          en: "For each student: if average 90 or more, add the name.",
        },
        examples: ["for each... if..."],
        hue: 180,
      },
      {
        id: "code",
        label: {
          ar: "الترجمة (Translation)",
          en: "Translation",
        },
        role: {
          ar: "شيفرة حقيقية",
          en: "Real code",
        },
        detail: {
          ar: "المنطق نفسه بقواعد Python دون تغيير الفكرة.",
          en: "The same logic in Python rules without changing the idea.",
        },
        examples: ["if average >= 90"],
        hue: 150,
      },
      {
        id: "trace",
        label: {
          ar: "التتبع والفحص (Trace & Check)",
          en: "Trace & Check",
        },
        role: {
          ar: "قيم على الورقة",
          en: "Values on paper",
        },
        detail: {
          ar: "95 تُضاف و82 تُتخطى و90 الحدية تُضاف.",
          en: "95 added, 82 skipped, boundary 90 added.",
        },
        examples: ["95 ✓ 82 ✗ 90 ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مواصفة واضحة",
          en: "1 · Clear specification",
        },
        body: {
          ar: "شرط حدي محسوم بالكلمات.",
          en: "Boundary condition settled in words.",
        },
        nodeIndex: 0,
        payload: "90 or more",
      },
      {
        title: {
          ar: "2 · شبه شيفرة",
          en: "2 · Pseudocode",
        },
        body: {
          ar: "منطق بلا تفاصيل لغة.",
          en: "Logic without language details.",
        },
        nodeIndex: 1,
        payload: "for each student",
      },
      {
        title: {
          ar: "3 · ترجمة حرفية",
          en: "3 · Literal translation",
        },
        body: {
          ar: "فكرة واحدة بلغة برمجة.",
          en: "One idea in a programming language.",
        },
        nodeIndex: 2,
        payload: ">= 90",
      },
      {
        title: {
          ar: "4 · تتبع ثلاثي",
          en: "4 · Three-value trace",
        },
        body: {
          ar: "ناجح ورافض وحدي على الورقة.",
          en: "Passing, failing, boundary on paper.",
        },
        nodeIndex: 3,
        payload: "verified ✓",
      },
    ],
  },
  "computational-thinking/sequence-selection-iteration": {
    title: {
      ar: "محاكاة: مرور واحد بثلاث ذاكرات (One Pass, Three Memories)",
      en: "Simulation: one pass, three memories",
    },
    intro: {
      ar: "درجات تمر على حلقة فيها عدّاد ومجمّع وأفضل قيمة واختيار نجاح.",
      en: "Grades pass through a loop holding counter, accumulator, best value, and pass selection.",
    },
    layout: "flow",
    nodes: [
      {
        id: "grades",
        label: {
          ar: "الدرجات (Grades)",
          en: "Grades",
        },
        role: {
          ar: "مدخلات متسلسلة",
          en: "Sequential inputs",
        },
        detail: {
          ar: "خمس درجات تمر واحدة واحدة بترتيبها.",
          en: "Five grades pass one by one in order.",
        },
        examples: ["95, 40, 82..."],
        hue: 210,
      },
      {
        id: "select",
        label: {
          ar: "اختيار النجاح (Pass Selection)",
          en: "Pass Selection",
        },
        role: {
          ar: "قرار لكل درجة",
          en: "Decision per grade",
        },
        detail: {
          ar: "50 فأكثر تدخل العدّ والمجموع، وغيرها تُتخطى.",
          en: "50 or more enters count and sum; others are skipped.",
        },
        examples: [">= 50?"],
        hue: 180,
      },
      {
        id: "memory",
        label: {
          ar: "الذاكرات الثلاث (Three Memories)",
          en: "Three Memories",
        },
        role: {
          ar: "حالة متغيرة",
          en: "Changing state",
        },
        detail: {
          ar: "عدّاد ومجمّع وأفضل قيمة تتحدث كل تكرار.",
          en: "Counter, accumulator, and best value update each iteration.",
        },
        examples: ["count", "sum", "best"],
        hue: 150,
      },
      {
        id: "output",
        label: {
          ar: "النتيجة (Result)",
          en: "Result",
        },
        role: {
          ar: "بعد الحلقة",
          en: "After the loop",
        },
        detail: {
          ar: "طباعة واحدة نهائية بعد انتهاء المرور كله.",
          en: "One final print after the whole pass ends.",
        },
        examples: ["passed, sum, best"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · درجة تدخل",
          en: "1 · Grade enters",
        },
        body: {
          ar: "تسلسل يجلب عنصرًا جديدًا.",
          en: "Sequence brings a new item.",
        },
        nodeIndex: 0,
        payload: "grade 95",
      },
      {
        title: {
          ar: "2 · قرار نجاح",
          en: "2 · Pass decision",
        },
        body: {
          ar: "اختيار يفرّع مصير الدرجة.",
          en: "Selection branches the grade's fate.",
        },
        nodeIndex: 1,
        payload: ">= 50 ✓",
      },
      {
        title: {
          ar: "3 · ذاكرة تتحدث",
          en: "3 · Memory updates",
        },
        body: {
          ar: "عدّاد ومجمّع وأفضل قيمة.",
          en: "Counter, accumulator, best value.",
        },
        nodeIndex: 2,
        payload: "update",
      },
      {
        title: {
          ar: "4 · نتيجة واحدة",
          en: "4 · One result",
        },
        body: {
          ar: "طباعة بعد الحلقة لا داخلها.",
          en: "Print after the loop, not inside.",
        },
        nodeIndex: 3,
        payload: "result ✓",
      },
    ],
  },
  "computational-thinking/logic-conditions-edge-cases": {
    title: {
      ar: "محاكاة: قاعدة خصم بحدود مختبرة (Discount Rule with Tested Boundaries)",
      en: "Simulation: discount rule with tested boundaries",
    },
    intro: {
      ar: "طالب بمعدل حدي يمر على فروع مرتبة من الأخص إلى الأعم.",
      en: "A boundary-average student passes branches ordered specific-to-general.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: {
          ar: "المدخلات (Inputs)",
          en: "Inputs",
        },
        role: {
          ar: "طالب ومعدل",
          en: "Student and average",
        },
        detail: {
          ar: "طالب بمعدل 90 تمامًا: قيمة حدية مقصودة.",
          en: "A student averaging exactly 90: a deliberate boundary value.",
        },
        examples: ["student, 90"],
        hue: 210,
      },
      {
        id: "specific",
        label: {
          ar: "الفرع الأخص (Specific Branch)",
          en: "Specific Branch",
        },
        role: {
          ar: "متفوق أولًا",
          en: "Excellent first",
        },
        detail: {
          ar: "طالب و90 فأكثر: الشرطان معًا فيستحق 30%.",
          en: "Student and 90-or-more: both hold, earning 30%.",
        },
        examples: ["AND -> 30%"],
        hue: 180,
      },
      {
        id: "general",
        label: {
          ar: "الفرع العام (General Branch)",
          en: "General Branch",
        },
        role: {
          ar: "طالب عادي",
          en: "Ordinary student",
        },
        detail: {
          ar: "من لم يبلغ التفوق يأخذ 10% إن كان طالبًا.",
          en: "Whoever missed excellence gets 10% if a student.",
        },
        examples: ["student -> 10%"],
        hue: 150,
      },
      {
        id: "none",
        label: {
          ar: "لا خصم (No Discount)",
          en: "No Discount",
        },
        role: {
          ar: "الباقون",
          en: "Everyone else",
        },
        detail: {
          ar: "غير الطالب يخرج بصفر مهما علا معدله.",
          en: "A non-student exits with zero however high the average.",
        },
        examples: ["else -> 0"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قيمة حدية",
          en: "1 · Boundary value",
        },
        body: {
          ar: "معدل 90 تمامًا يدخل القاعدة.",
          en: "Exactly 90 enters the rule.",
        },
        nodeIndex: 0,
        payload: "average 90",
      },
      {
        title: {
          ar: "2 · أخص أولًا",
          en: "2 · Specific first",
        },
        body: {
          ar: "شرطان بـAND يتحققان معًا.",
          en: "Two AND conditions both hold.",
        },
        nodeIndex: 1,
        payload: "30% ✓",
      },
      {
        title: {
          ar: "3 · عام لاحقًا",
          en: "3 · General later",
        },
        body: {
          ar: "لا يُبلغ إلا من فشل في الأخص.",
          en: "Reached only by whoever failed the specific.",
        },
        nodeIndex: 2,
        payload: "10%",
      },
      {
        title: {
          ar: "4 · صفر معلن",
          en: "4 · Declared zero",
        },
        body: {
          ar: "حالة أخيرة محسومة لا منسية.",
          en: "A final settled case, not forgotten.",
        },
        nodeIndex: 3,
        payload: "0",
      },
    ],
  },
  "computational-thinking/searching-and-sorting-thinking": {
    title: {
      ar: "محاكاة: نطاق يتنصّف حتى الهدف (Range Halving to the Target)",
      en: "Simulation: range halving to the target",
    },
    intro: {
      ar: "بحث ثنائي عن 42 في ثمانية أعداد مرتبة: ثلاث مقارنات فقط.",
      en: "Binary search for 42 in eight sorted numbers: only three comparisons.",
    },
    layout: "flow",
    nodes: [
      {
        id: "range",
        label: {
          ar: "النطاق الكامل (Full Range)",
          en: "Full Range",
        },
        role: {
          ar: "ثمانية احتمالات",
          en: "Eight possibilities",
        },
        detail: {
          ar: "من 5 إلى 90 كلها مرشحة قبل أي مقارنة.",
          en: "From 5 to 90 all candidates before any comparison.",
        },
        examples: ["8 items"],
        hue: 210,
      },
      {
        id: "mid1",
        label: {
          ar: "منتصف أول (First Middle)",
          en: "First Middle",
        },
        role: {
          ar: "30 أصغر من الهدف",
          en: "30 smaller than target",
        },
        detail: {
          ar: "استبعاد النصف الأيسر كله بخطوة واحدة.",
          en: "Discard the whole left half in one step.",
        },
        examples: ["30 < 42"],
        hue: 180,
      },
      {
        id: "mid2",
        label: {
          ar: "منتصف ثانٍ (Second Middle)",
          en: "Second Middle",
        },
        role: {
          ar: "50 أكبر من الهدف",
          en: "50 larger than target",
        },
        detail: {
          ar: "استبعاد النصف الأيمن المتبقي.",
          en: "Discard the remaining right half.",
        },
        examples: ["50 > 42"],
        hue: 150,
      },
      {
        id: "found",
        label: {
          ar: "العثور (Found)",
          en: "Found",
        },
        role: {
          ar: "42 في ثلاث خطوات",
          en: "42 in three steps",
        },
        detail: {
          ar: "يقين بالعثور أو الغياب بلا فحص الكل.",
          en: "Certainty of finding or absence without checking all.",
        },
        examples: ["42 ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ثمانية احتمالات",
          en: "1 · Eight possibilities",
        },
        body: {
          ar: "نطاق كامل مرتب مؤكد.",
          en: "Full confirmed sorted range.",
        },
        nodeIndex: 0,
        payload: "8 items",
      },
      {
        title: {
          ar: "2 · استبعاد أيسر",
          en: "2 · Discard left",
        },
        body: {
          ar: "30 أصغر فالهدف يمينًا.",
          en: "30 smaller, target is right.",
        },
        nodeIndex: 1,
        payload: "half gone",
      },
      {
        title: {
          ar: "3 · استبعاد أيمن",
          en: "3 · Discard right",
        },
        body: {
          ar: "50 أكبر فالهدف يسارًا.",
          en: "50 larger, target is left.",
        },
        nodeIndex: 2,
        payload: "quarter left",
      },
      {
        title: {
          ar: "4 · عثور مؤكد",
          en: "4 · Certain find",
        },
        body: {
          ar: "ثلاث خطوات بدل ثماني.",
          en: "Three steps instead of eight.",
        },
        nodeIndex: 3,
        payload: "42 ✓",
      },
    ],
  },
  "computational-thinking/efficiency-and-big-o": {
    title: {
      ar: "محاكاة: نمو الخطوات مع تضاعف الحجم (Step Growth as Size Doubles)",
      en: "Simulation: step growth as size doubles",
    },
    intro: {
      ar: "أصناف نمو أربعة عند أحجام متزايدة: لاحظ انفجار التربيعي.",
      en: "Four growth classes at increasing sizes: watch the quadratic explode.",
    },
    layout: "flow",
    nodes: [
      {
        id: "const",
        label: {
          ar: "ثابت O(1) (Constant)",
          en: "1) (Constant",
        },
        role: {
          ar: "لا يتأثر بالحجم",
          en: "Unaffected by size",
        },
        detail: {
          ar: "بحث قاموس: خطوة عند عشرة ومليون سواء.",
          en: "Dictionary lookup: one step at ten and a million alike.",
        },
        examples: ["1 step"],
        hue: 210,
      },
      {
        id: "log",
        label: {
          ar: "لوغاريتمي O(log n) (Logarithmic)",
          en: "log n) (Logarithmic",
        },
        role: {
          ar: "نمو بطيء جدًا",
          en: "Very slow growth",
        },
        detail: {
          ar: "بحث ثنائي: عشرون خطوة لمليون عنصر.",
          en: "Binary search: twenty steps for a million items.",
        },
        examples: ["~20 steps"],
        hue: 180,
      },
      {
        id: "linear",
        label: {
          ar: "خطي O(n) (Linear)",
          en: "n) (Linear",
        },
        role: {
          ar: "يتناسب مع الحجم",
          en: "Proportional to size",
        },
        detail: {
          ar: "فحص قائمة: مليون خطوة لمليون عنصر.",
          en: "List scan: a million steps for a million items.",
        },
        examples: ["1,000,000"],
        hue: 150,
      },
      {
        id: "quad",
        label: {
          ar: "تربيعي O(n²) (Quadratic)",
          en: "n²) (Quadratic",
        },
        role: {
          ar: "انفجار مع الحجم",
          en: "Explodes with size",
        },
        detail: {
          ar: "حلقتان متداخلتان: تريليون خطوة لا تنتهي عمليًا.",
          en: "Nested loops: a trillion steps never practically ending.",
        },
        examples: ["10^12"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حجم صغير",
          en: "1 · Small size",
        },
        body: {
          ar: "كل الأصناف تبدو سريعة.",
          en: "All classes look fast.",
        },
        nodeIndex: 0,
        payload: "n=10",
      },
      {
        title: {
          ar: "2 · حجم متوسط",
          en: "2 · Medium size",
        },
        body: {
          ar: "التربيعي يبدأ بالابتعاد.",
          en: "Quadratic starts pulling away.",
        },
        nodeIndex: 1,
        payload: "n=1000",
      },
      {
        title: {
          ar: "3 · حجم إنتاجي",
          en: "3 · Production size",
        },
        body: {
          ar: "مليون عنصر يحسم القرار.",
          en: "A million items decide the choice.",
        },
        nodeIndex: 2,
        payload: "n=10^6",
      },
      {
        title: {
          ar: "4 · صنف يفوز",
          en: "4 · Class wins",
        },
        body: {
          ar: "تمثيل وخوارزمية بصنف نمو مناسب.",
          en: "Representation and algorithm with fitting growth class.",
        },
        nodeIndex: 3,
        payload: "chosen ✓",
      },
    ],
  },
  "computational-thinking/debugging-systematically": {
    title: {
      ar: "محاكاة: عزل عطل بتنصيف الاحتمالات (Isolating a Fault by Halving)",
      en: "Simulation: isolating a fault by halving possibilities",
    },
    intro: {
      ar: "تقرير ناقص: فحوص منتصف متكررة تعزل مرحلة التجميع.",
      en: "An incomplete report: repeated middle checks isolate the aggregation stage.",
    },
    layout: "flow",
    nodes: [
      {
        id: "symptom",
        label: {
          ar: "العرَض (Symptom)",
          en: "Symptom",
        },
        role: {
          ar: "تقرير ناقص",
          en: "Incomplete report",
        },
        detail: {
          ar: "مبيعات مفقودة في التقرير النهائي بلا سبب ظاهر.",
          en: "Missing sales in the final report with no visible cause.",
        },
        examples: ["incomplete report"],
        hue: 210,
      },
      {
        id: "reproduce",
        label: {
          ar: "إعادة الإنتاج (Reproduce)",
          en: "Reproduce",
        },
        role: {
          ar: "خطوات ثابتة",
          en: "Fixed steps",
        },
        detail: {
          ar: "بيانات يوم محدد تظهر النقص كل مرة.",
          en: "One defined day's data shows the gap every time.",
        },
        examples: ["fixed inputs"],
        hue: 180,
      },
      {
        id: "isolate",
        label: {
          ar: "العزل بالتنصيف (Isolate by Halving)",
          en: "Isolate by Halving",
        },
        role: {
          ar: "نصف بعد نصف",
          en: "Half after half",
        },
        detail: {
          ar: "خام كامل وتجميع ناقص: العطل في النصف الثاني.",
          en: "Raw complete, aggregation incomplete: fault in second half.",
        },
        examples: ["aggregation"],
        hue: 150,
      },
      {
        id: "fix",
        label: {
          ar: "إصلاح وحارس (Fix & Guard)",
          en: "Fix & Guard",
        },
        role: {
          ar: "سبب جذري واختبار",
          en: "Root cause and test",
        },
        detail: {
          ar: "فئة مفقودة في الجمع تُصلح ويحرسها اختبار.",
          en: "A category missing in summing is fixed and test-guarded.",
        },
        examples: ["root fixed ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عرَض ظاهر",
          en: "1 · Visible symptom",
        },
        body: {
          ar: "تقرير ناقص بلا تفسير.",
          en: "Incomplete report unexplained.",
        },
        nodeIndex: 0,
        payload: "missing sales",
      },
      {
        title: {
          ar: "2 · إنتاج موثوق",
          en: "2 · Reliable reproduction",
        },
        body: {
          ar: "مدخلات ثابتة تظهره دائمًا.",
          en: "Fixed inputs always show it.",
        },
        nodeIndex: 1,
        payload: "every time",
      },
      {
        title: {
          ar: "3 · تنصيف وعزل",
          en: "3 · Halve and isolate",
        },
        body: {
          ar: "مرحلة التجميع متهمة بدليل.",
          en: "Aggregation stage accused with evidence.",
        },
        nodeIndex: 2,
        payload: "isolated",
      },
      {
        title: {
          ar: "4 · جذري وحارس",
          en: "4 · Root and guard",
        },
        body: {
          ar: "إصلاح واختبار منع تكرار.",
          en: "Fix plus regression test.",
        },
        nodeIndex: 3,
        payload: "guarded ✓",
      },
    ],
  },
  "computational-thinking/problem-solving-strategies": {
    title: {
      ar: "محاكاة: خمس استراتيجيات على مشكلات مختلفة (Five Strategies, Different Problems)",
      en: "Simulation: five strategies on different problems",
    },
    intro: {
      ar: "كل استراتيجية تتألق في بنية مشكلة وتنكسر في أخرى.",
      en: "Each strategy shines in one problem structure and breaks in another.",
    },
    layout: "flow",
    nodes: [
      {
        id: "brute",
        label: {
          ar: "قوة غاشمة (Brute Force)",
          en: "Brute Force",
        },
        role: {
          ar: "فضاء صغير",
          en: "Small space",
        },
        detail: {
          ar: "أربعة أرقام: عشرة آلاف احتمال تُجرب كلها.",
          en: "Four digits: ten thousand possibilities all tried.",
        },
        examples: ["10,000 tries"],
        hue: 210,
      },
      {
        id: "greedy",
        label: {
          ar: "جشعة (Greedy)",
          en: "Greedy",
        },
        role: {
          ar: "أفضل محلي",
          en: "Local best",
        },
        detail: {
          ar: "عملات قياسية تنجح ومثال مضاد واحد يهدم العمومية.",
          en: "Standard coins succeed; one counterexample demolishes universality.",
        },
        examples: ["largest first"],
        hue: 180,
      },
      {
        id: "divide",
        label: {
          ar: "تقسيم وغزو (Divide & Conquer)",
          en: "Divide & Conquer",
        },
        role: {
          ar: "تنصيف ودمج",
          en: "Halve and merge",
        },
        detail: {
          ar: "نصفان صغيران ودمج رخيص يتفوقان على كل كبير.",
          en: "Two small halves and cheap merge beat one big whole.",
        },
        examples: ["halve -> merge"],
        hue: 150,
      },
      {
        id: "simulate",
        label: {
          ar: "محاكاة وعكسي (Simulate & Backwards)",
          en: "Simulate & Backwards",
        },
        role: {
          ar: "نموذج وهدف",
          en: "Model and goal",
        },
        detail: {
          ar: "تجربة آمنة على نموذج، أو بدء من الهدف لخطوة اليوم.",
          en: "Safe trial on a model, or start from goal to today's step.",
        },
        examples: ["model", "goal -> today"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فضاء صغير",
          en: "1 · Small space",
        },
        body: {
          ar: "شمول مضمون ورخيص.",
          en: "Guaranteed cheap exhaustiveness.",
        },
        nodeIndex: 0,
        payload: "try all",
      },
      {
        title: {
          ar: "2 · أفضل محلي",
          en: "2 · Local best",
        },
        body: {
          ar: "جشع يحتاج برهانًا أو اختبارًا.",
          en: "Greedy needs proof or testing.",
        },
        nodeIndex: 1,
        payload: "largest coin",
      },
      {
        title: {
          ar: "3 · تنصيف ودمج",
          en: "3 · Halve and merge",
        },
        body: {
          ar: "أجزاء صغيرة تتفوق على الكل.",
          en: "Small parts beat the whole.",
        },
        nodeIndex: 2,
        payload: "divide",
      },
      {
        title: {
          ar: "4 · نموذج أو هدف",
          en: "4 · Model or goal",
        },
        body: {
          ar: "محاكاة آمنة أو عمل عكسيًا.",
          en: "Safe simulation or working backwards.",
        },
        nodeIndex: 3,
        payload: "chosen ✓",
      },
    ],
  },
  "computational-thinking/constraints-tradeoffs-optimization": {
    title: {
      ar: "محاكاة: خطط على حدود باريتو (Plans on the Pareto Frontier)",
      en: "Simulation: plans on the Pareto frontier",
    },
    intro: {
      ar: "خطط توصيل بسعر وسرعة: استبعاد مهيمن عليه واختيار أولوية.",
      en: "Delivery plans by price and speed: exclude dominated, choose priority.",
    },
    layout: "flow",
    nodes: [
      {
        id: "options",
        label: {
          ar: "خيارات خام (Raw Options)",
          en: "Raw Options",
        },
        role: {
          ar: "قائمة متنافسة",
          en: "Competing list",
        },
        detail: {
          ar: "أربع خطط بسعر ومدة مختلفة تدخل المقارنة.",
          en: "Four plans with differing price and duration enter comparison.",
        },
        examples: ["4 plans"],
        hue: 210,
      },
      {
        id: "dominance",
        label: {
          ar: "فحص الهيمنة (Dominance Check)",
          en: "Dominance Check",
        },
        role: {
          ar: "تنظيف أول",
          en: "First cleaning",
        },
        detail: {
          ar: "غالية وبطيئة معًا تُستبعد فورًا بلا جدل.",
          en: "Expensive and slow together excluded immediately without debate.",
        },
        examples: ["bad plan out"],
        hue: 180,
      },
      {
        id: "frontier",
        label: {
          ar: "حدود باريتو (Pareto Frontier)",
          en: "Pareto Frontier",
        },
        role: {
          ar: "حلول جديرة",
          en: "Worthy solutions",
        },
        detail: {
          ar: "رخيصة بطيئة ومتوازنة وسريعة غالية تبقى.",
          en: "Cheap slow, balanced, and fast expensive remain.",
        },
        examples: ["3 frontier plans"],
        hue: 150,
      },
      {
        id: "choice",
        label: {
          ar: "اختيار أولوية (Priority Choice)",
          en: "Priority Choice",
        },
        role: {
          ar: "قرار موثق",
          en: "Documented decision",
        },
        detail: {
          ar: "مال أم وقت أم توازن: أولوية معلنة ومبرر مكتوب.",
          en: "Money, time, or balance: declared priority, written justification.",
        },
        examples: ["documented ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خيارات متنافسة",
          en: "1 · Competing options",
        },
        body: {
          ar: "سعر وسرعة لكل خطة.",
          en: "Price and speed per plan.",
        },
        nodeIndex: 0,
        payload: "4 plans",
      },
      {
        title: {
          ar: "2 · استبعاد مهيمن",
          en: "2 · Exclude dominated",
        },
        body: {
          ar: "أسوأ في المعيارين يخرج.",
          en: "Worse on both criteria exits.",
        },
        nodeIndex: 1,
        payload: "1 excluded",
      },
      {
        title: {
          ar: "3 · حدود نظيفة",
          en: "3 · Clean frontier",
        },
        body: {
          ar: "حلول جديرة فقط تبقى.",
          en: "Only worthy solutions remain.",
        },
        nodeIndex: 2,
        payload: "frontier",
      },
      {
        title: {
          ar: "4 · أولوية موثقة",
          en: "4 · Documented priority",
        },
        body: {
          ar: "كسب ودفع ومبرر مكتوب.",
          en: "Gain, payment, written justification.",
        },
        nodeIndex: 3,
        payload: "decided ✓",
      },
    ],
  },
  "computational-thinking/testing-verification-generalization": {
    title: {
      ar: "محاكاة: حالات اختبار تصطاد أعطالًا (Test Cases Catching Faults)",
      en: "Simulation: test cases catching faults",
    },
    intro: {
      ar: "دالة متوسط تمر على نموذجي وحدي وفارغ وضخم قبل الثقة.",
      en: "An average function passes typical, boundary, empty, and huge before trust.",
    },
    layout: "flow",
    nodes: [
      {
        id: "typical",
        label: {
          ar: "نموذجية (Typical)",
          en: "Typical",
        },
        role: {
          ar: "سلوك أساسي",
          en: "Basic behavior",
        },
        detail: {
          ar: "قائمة عادية تعطي متوسطًا صحيحًا متوقعًا.",
          en: "Ordinary list gives correct expected average.",
        },
        examples: ["[10,20,30] -> 20"],
        hue: 210,
      },
      {
        id: "boundary",
        label: {
          ar: "حدية (Boundary)",
          en: "Boundary",
        },
        role: {
          ar: "عند الحد تمامًا",
          en: "Exactly at boundary",
        },
        detail: {
          ar: "عنصر واحد وقيمة حد تكشفان تساويًا مستبعدًا.",
          en: "One item and boundary value reveal excluded equality.",
        },
        examples: ["[7] -> 7"],
        hue: 180,
      },
      {
        id: "empty",
        label: {
          ar: "فارغة ورافضة (Empty & Failing)",
          en: "Empty & Failing",
        },
        role: {
          ar: "انهيار محتمل",
          en: "Possible crash",
        },
        detail: {
          ar: "قائمة فارغة تعلن None بدل قسمة على صفر.",
          en: "Empty list declares None instead of dividing by zero.",
        },
        examples: ["[] -> None"],
        hue: 150,
      },
      {
        id: "proof",
        label: {
          ar: "تحقق وتعميم (Verify & Generalize)",
          en: "Verify & Generalize",
        },
        role: {
          ar: "يقين وحدود",
          en: "Certainty and limits",
        },
        detail: {
          ar: "ثابت حلقة يبرهن، وحدود صلاحية تُعلن.",
          en: "Loop invariant proves; validity limits declared.",
        },
        examples: ["proven ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حالة نموذجية",
          en: "1 · Typical case",
        },
        body: {
          ar: "سلوك أساسي صحيح.",
          en: "Basic behavior correct.",
        },
        nodeIndex: 0,
        payload: "20 ✓",
      },
      {
        title: {
          ar: "2 · حالة حدية",
          en: "2 · Boundary case",
        },
        body: {
          ar: "تساوٍ عند الحد مفحوص.",
          en: "Equality at boundary checked.",
        },
        nodeIndex: 1,
        payload: "7 ✓",
      },
      {
        title: {
          ar: "3 · فارغة آمنة",
          en: "3 · Safe empty",
        },
        body: {
          ar: "فشل معلن لا انهيار.",
          en: "Declared failure, no crash.",
        },
        nodeIndex: 2,
        payload: "None",
      },
      {
        title: {
          ar: "4 · برهان وحدود",
          en: "4 · Proof and limits",
        },
        body: {
          ar: "ثقة مبررة لا انطباع.",
          en: "Justified trust, not impression.",
        },
        nodeIndex: 3,
        payload: "trusted ✓",
      },
    ],
  },
  "computational-thinking/automation-and-ai-thinking": {
    title: {
      ar: "محاكاة: من مهمة متكررة إلى أتمتة متحقق منها (Repeated Task to Verified Automation)",
      en: "Simulation: repeated task to verified automation",
    },
    intro: {
      ar: "تقرير أسبوعي يُفهم ويُحسب ويُؤتمت ويُتحقق منه بمسؤولية بشرية.",
      en: "A weekly report understood, calculated, automated, and verified with human responsibility.",
    },
    layout: "flow",
    nodes: [
      {
        id: "manual",
        label: {
          ar: "مهمة يدوية متكررة (Repeated Manual Task)",
          en: "Repeated Manual Task",
        },
        role: {
          ar: "ساعة كل أسبوع",
          en: "An hour weekly",
        },
        detail: {
          ar: "خطوات مفهومة ثابتة وأخطاء يدوية متكررة.",
          en: "Understood fixed steps with recurring manual errors.",
        },
        examples: ["60 min/week"],
        hue: 210,
      },
      {
        id: "feasibility",
        label: {
          ar: "حساب جدوى (Feasibility)",
          en: "Feasibility",
        },
        role: {
          ar: "تعادل محسوب",
          en: "Calculated break-even",
        },
        detail: {
          ar: "بناء وصيانة مقابل تكرار يحددان أسبوع الربح.",
          en: "Build and maintenance versus repetition determine profit week.",
        },
        examples: ["break-even"],
        hue: 180,
      },
      {
        id: "draft",
        label: {
          ar: "مسودة أداة (Tool Draft)",
          en: "Tool Draft",
        },
        role: {
          ar: "سرعة بلا اعتماد",
          en: "Speed without adoption",
        },
        detail: {
          ar: "أداة تولّد نصًا برمجيًا أوليًا من طلب دقيق.",
          en: "Tool generates initial script from a precise request.",
        },
        examples: ["draft code"],
        hue: 150,
      },
      {
        id: "verify",
        label: {
          ar: "تحقق وقرار بشري (Verify & Human Decision)",
          en: "Verify & Human Decision",
        },
        role: {
          ar: "مسؤولية نهائية",
          en: "Final responsibility",
        },
        detail: {
          ar: "حالات حدية ومصدر مستقل ثم اعتماد موقّع بشريًا.",
          en: "Boundary cases and independent source, then human-signed adoption.",
        },
        examples: ["verified ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تكرار مؤلم",
          en: "1 · Painful repetition",
        },
        body: {
          ar: "ساعة يدوية كل أسبوع.",
          en: "A manual hour every week.",
        },
        nodeIndex: 0,
        payload: "weekly report",
      },
      {
        title: {
          ar: "2 · حساب جدوى",
          en: "2 · Feasibility calculation",
        },
        body: {
          ar: "تعادل بعد أسابيع محددة.",
          en: "Break-even after defined weeks.",
        },
        nodeIndex: 1,
        payload: "worth it",
      },
      {
        title: {
          ar: "3 · مسودة سريعة",
          en: "3 · Fast draft",
        },
        body: {
          ar: "أداة تسرّع البداية.",
          en: "Tool accelerates the start.",
        },
        nodeIndex: 2,
        payload: "draft",
      },
      {
        title: {
          ar: "4 · تحقق واعتماد",
          en: "4 · Verify and adopt",
        },
        body: {
          ar: "إنسان يختبر ويقرر ويتحمل.",
          en: "Human tests, decides, and bears responsibility.",
        },
        nodeIndex: 3,
        payload: "adopted ✓",
      },
    ],
  },
  "computational-thinking/real-world-case-study": {
    title: {
      ar: "محاكاة: طلب حجز يعبر نظام العيادة (Booking Request Through the Clinic System)",
      en: "Simulation: a booking request through the clinic system",
    },
    intro: {
      ar: "طلب موعد يُفحص تضاربه وأولويته ويُحاكى قبل اعتماد النظام.",
      en: "An appointment request checked for conflict and priority, simulated before system adoption.",
    },
    layout: "flow",
    nodes: [
      {
        id: "request",
        label: {
          ar: "طلب حجز (Booking Request)",
          en: "Booking Request",
        },
        role: {
          ar: "مدخلات مصاغة",
          en: "Framed inputs",
        },
        detail: {
          ar: "مريض مختلق وطبيب ووقت ومدة وأولوية معلنة.",
          en: "Invented patient, doctor, time, duration, declared priority.",
        },
        examples: ["doctor, 10-11"],
        hue: 210,
      },
      {
        id: "conflict",
        label: {
          ar: "فحص تضارب (Conflict Check)",
          en: "Conflict Check",
        },
        role: {
          ar: "تداخل فترات",
          en: "Interval overlap",
        },
        detail: {
          ar: "تجاور سليم يمر وتداخل حقيقي يُرفض بسبب.",
          en: "Valid adjacency passes; real overlap refused with reason.",
        },
        examples: ["start < end?"],
        hue: 180,
      },
      {
        id: "priority",
        label: {
          ar: "أولوية وعدالة (Priority & Fairness)",
          en: "Priority & Fairness",
        },
        role: {
          ar: "مقايضة موثقة",
          en: "Documented trade-off",
        },
        detail: {
          ar: "عاجل يتقدم قائمة انتظار بقرار فريق معلن.",
          en: "Urgent advances waitlist by declared team decision.",
        },
        examples: ["urgent first"],
        hue: 150,
      },
      {
        id: "measure",
        label: {
          ar: "محاكاة وقياس (Simulate & Measure)",
          en: "Simulate & Measure",
        },
        role: {
          ar: "قبل التعميم",
          en: "Before generalization",
        },
        detail: {
          ar: "أسبوع افتراضي وتجربة محدودة ومتوسط انتظار مقاس.",
          en: "Hypothetical week, limited pilot, measured average wait.",
        },
        examples: ["wait measured ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب مصاغ",
          en: "1 · Framed request",
        },
        body: {
          ar: "مدخلات وقيود واضحة.",
          en: "Clear inputs and constraints.",
        },
        nodeIndex: 0,
        payload: "10-11 request",
      },
      {
        title: {
          ar: "2 · فحص تضارب",
          en: "2 · Conflict check",
        },
        body: {
          ar: "تجاور سليم مقبول.",
          en: "Valid adjacency accepted.",
        },
        nodeIndex: 1,
        payload: "no overlap",
      },
      {
        title: {
          ar: "3 · أولوية عادلة",
          en: "3 · Fair priority",
        },
        body: {
          ar: "عاجل قبل عادي بمعيار معلن.",
          en: "Urgent before ordinary by declared criterion.",
        },
        nodeIndex: 2,
        payload: "priority",
      },
      {
        title: {
          ar: "4 · قياس وتعميم",
          en: "4 · Measure and generalize",
        },
        body: {
          ar: "تحسن مثبت بخط أساس.",
          en: "Improvement proven against baseline.",
        },
        nodeIndex: 3,
        payload: "launched ✓",
      },
    ],
  },
  "computational-thinking/capstone-problem-solving-project": {
    title: {
      ar: "محاكاة: رحلة مشروع ختامي كاملة (Complete Capstone Journey)",
      en: "Simulation: complete capstone journey",
    },
    intro: {
      ar: "من مشكلة صغيرة حقيقية إلى عرض مقيّم بروبرك 100 وبوابات 60%.",
      en: "From a small real problem to a presentation evaluated by 100-point rubric and 60% gates.",
    },
    layout: "flow",
    nodes: [
      {
        id: "choose",
        label: {
          ar: "اختيار مشكلة (Choose Problem)",
          en: "Choose Problem",
        },
        role: {
          ar: "صغيرة حقيقية",
          en: "Small and real",
        },
        detail: {
          ar: "مشكلة أسبوعية قابلة للإنجاز والقياس وخط أساس.",
          en: "A weekly problem feasible, measurable, with baseline.",
        },
        examples: ["small + real"],
        hue: 210,
      },
      {
        id: "design",
        label: {
          ar: "تصميم موثق (Documented Design)",
          en: "Documented Design",
        },
        role: {
          ar: "مواصفة وخوارزمية",
          en: "Specification and algorithm",
        },
        detail: {
          ar: "تفكيك وتمثيل وشبه شيفرة ومقايضات بأوزان معلنة.",
          en: "Decomposition, representation, pseudocode, weighted trade-offs.",
        },
        examples: ["spec + algorithm"],
        hue: 180,
      },
      {
        id: "build",
        label: {
          ar: "نموذج واختبار (Prototype & Test)",
          en: "Prototype & Test",
        },
        role: {
          ar: "حدود وفروع",
          en: "Boundaries and branches",
        },
        detail: {
          ar: "نموذج أولي أو محاكاة بنتائج مقاسة واختبارات حاسمة.",
          en: "Prototype or simulation with measured results and decisive tests.",
        },
        examples: ["measured"],
        hue: 150,
      },
      {
        id: "present",
        label: {
          ar: "عرض وروبرك (Present & Rubric)",
          en: "Present & Rubric",
        },
        role: {
          ar: "100 نقطة وشهادة",
          en: "100 points and certificate",
        },
        detail: {
          ar: "قصة قرارات وحدود وخطة تالية وبوابات 60% مجتازة.",
          en: "Decision story, limits, next plan, 60% gates passed.",
        },
        examples: ["100 rubric ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مشكلة صغيرة",
          en: "1 · Small problem",
        },
        body: {
          ar: "نطاق ينتهي ويُقاس.",
          en: "Scope that finishes and measures.",
        },
        nodeIndex: 0,
        payload: "baseline",
      },
      {
        title: {
          ar: "2 · تصميم كامل",
          en: "2 · Complete design",
        },
        body: {
          ar: "حزمة تفكير موثقة.",
          en: "Documented thinking package.",
        },
        nodeIndex: 1,
        payload: "spec",
      },
      {
        title: {
          ar: "3 · نموذج مقاس",
          en: "3 · Measured prototype",
        },
        body: {
          ar: "اختبار حدود ونتائج أرقام.",
          en: "Boundary testing and numeric results.",
        },
        nodeIndex: 2,
        payload: "prototype",
      },
      {
        title: {
          ar: "4 · عرض وشهادة",
          en: "4 · Present and certify",
        },
        body: {
          ar: "روبرك 100 وبوابات 60%.",
          en: "100 rubric and 60% gates.",
        },
        nodeIndex: 3,
        payload: "certificate ✓",
      },
    ],
  },
};
