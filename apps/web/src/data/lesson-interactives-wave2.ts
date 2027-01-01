import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * محاكيات إضافية لدروس عملية في الكورسات التأسيسية التي كانت
 * تغطيتها جزئية (python/sql/git/react/vue/nextjs/nodejs/cpp/rust/
 * cybersecurity). الدرس الأول في كل منها كان مغطى أصلًا، وكذلك
 * operating-systems وmachine-learning بالكامل، فهذه إضافات
 * للفجوات المؤكدة فقط لا تكرار لما هو موجود.
 */

type NodeInput = {
  id: string;
  label: [string, string];
  role: [string, string];
  detail: [string, string];
  examples: string[];
  hue: number;
  lane?: number;
  rows?: string[];
};

type StepInput = {
  title: [string, string];
  body: [string, string];
  nodeIndex: number;
  payload?: string;
};

function ix(input: {
  title: [string, string];
  intro: [string, string];
  layout: LessonInteractive["layout"];
  nodes: NodeInput[];
  steps: StepInput[];
}): LessonInteractive {
  return {
    title: { ar: input.title[0], en: input.title[1] },
    intro: { ar: input.intro[0], en: input.intro[1] },
    layout: input.layout,
    nodes: input.nodes.map((node) => ({
      id: node.id,
      label: { ar: node.label[0], en: node.label[1] },
      role: { ar: node.role[0], en: node.role[1] },
      detail: { ar: node.detail[0], en: node.detail[1] },
      examples: node.examples,
      hue: node.hue,
      lane: node.lane,
      rows: node.rows,
    })),
    steps: input.steps.map((step) => ({
      title: { ar: step.title[0], en: step.title[1] },
      body: { ar: step.body[0], en: step.body[1] },
      nodeIndex: step.nodeIndex,
      payload: step.payload,
    })),
  };
}

export const wave2Interactives: Record<string, LessonInteractive> = {
  "python/python-types-and-operators": ix({
    title: [
      "المتغير اسم يشير إلى كائن (Variables Point to Objects)",
      "Variables point to objects",
    ],
    intro: [
      "تتبّع ماذا يحدث في الذاكرة عند الإسناد والتعديل: الاسم في المكدس (Stack) يشير إلى كائن في الكومة (Heap).",
      "Trace assignment and mutation: a name on the stack points to an object on the heap.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "name",
        label: ["الاسم (Name)", "Name"],
        role: ["يعيش في نطاقه الحالي", "Lives in its current scope"],
        detail: [
          "المتغير في Python اسم مرتبط بكائن، لا صندوق يحمل القيمة نفسها. الإسناد يربط الاسم بكائن جديد ولا ينسخ شيئًا.",
          "A Python variable is a name bound to an object, not a box holding the value. Assignment rebinds the name; it copies nothing.",
        ],
        examples: ["x = 5", "items = [1, 2]"],
        hue: 210,
      },
      {
        id: "object",
        label: ["الكائن (Object)", "Object"],
        role: ["القيمة الفعلية في الذاكرة", "The actual value in memory"],
        detail: [
          "القائمة كائن قابل للتعديل (mutable) يعيش في الكومة، ويعرف نوعه وعدد الأسماء المشيرة إليه.",
          "A list is a mutable object living on the heap, knowing its type and how many names point to it.",
        ],
        examples: ["[1, 2]", "type(items)"],
        hue: 160,
      },
      {
        id: "alias",
        label: ["اسم ثانٍ (Alias)", "Alias"],
        role: ["اسمان لكائن واحد", "Two names, one object"],
        detail: [
          "b = a لا ينسخ القائمة؛ يجعل b يشير إلى الكائن نفسه، فأي تعديل عبر أحدهما يظهر عبر الآخر.",
          "b = a does not copy the list; b points to the same object, so mutating through one name shows through the other.",
        ],
        examples: ["b = a", "b.append(3)"],
        hue: 35,
      },
      {
        id: "copy",
        label: ["النسخ الحقيقي (Copy)", "Real copy"],
        role: ["كائن جديد مستقل", "A new independent object"],
        detail: [
          "a.copy() أو a[:] ينشئ قائمة جديدة بعناصر نفسها، فتعديل النسخة لا يلمس الأصل.",
          "a.copy() or a[:] creates a new list with the same items, so mutating the copy leaves the original alone.",
        ],
        examples: ["a.copy()", "a[:]"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · الإسناد الأول", "1 · First assignment"],
        body: [
          "a = [1, 2] ينشئ قائمة في الكومة ويربط الاسم a بها.",
          "a = [1, 2] creates a list on the heap and binds name a to it.",
        ],
        nodeIndex: 0,
        payload: "a = [1, 2]",
      },
      {
        title: ["2 · الاسم الثاني", "2 · Second name"],
        body: [
          "b = a يربط b بالكائن نفسه دون أي نسخ.",
          "b = a binds b to the same object with no copying.",
        ],
        nodeIndex: 2,
        payload: "b = a",
      },
      {
        title: ["3 · التعديل يظهر في الطرفين", "3 · Mutation shows both ways"],
        body: [
          "b.append(3) يعدّل الكائن الوحيد، فيرى a القيمة [1, 2, 3] أيضًا.",
          "b.append(3) mutates the single object, so a also sees [1, 2, 3].",
        ],
        nodeIndex: 1,
        payload: "append(3)",
      },
      {
        title: ["4 · النسخ عند الحاجة", "4 · Copy when needed"],
        body: [
          "c = a.copy() يعطي كائنًا مستقلًا آمنًا للتعديل.",
          "c = a.copy() gives an independent object safe to mutate.",
        ],
        nodeIndex: 3,
        payload: "a.copy()",
      },
    ],
  }),
  "python/python-functions-scope": ix({
    title: ["مكدس الاستدعاءات (Call Stack)", "The call stack, frame by frame"],
    intro: [
      "كل استدعاء دالة يدفع إطارًا (frame) فيه متغيراته المحلية، وعند العودة يُسحب الإطار وتُسلَّم النتيجة.",
      "Each call pushes a frame with its local variables; returning pops it and hands back the result.",
    ],
    layout: "stack",
    nodes: [
      {
        id: "main",
        label: ["المستوى الرئيسي (Module)", "Module level"],
        role: ["حيث يبدأ التنفيذ", "Where execution starts"],
        detail: [
          "الكود خارج الدوال يعمل في إطار الوحدة، ومتغيراته عامة (global) تراها الدوال قراءةً.",
          "Code outside functions runs in the module frame; its variables are global and readable inside functions.",
        ],
        examples: ["result = area(3, 4)"],
        hue: 210,
      },
      {
        id: "frame1",
        label: ["إطار area (Frame)", "area frame"],
        role: ["وسائط ومتغيرات محلية", "Arguments and locals"],
        detail: [
          "عند استدعاء area(3, 4) يولد إطار فيه width=3 وheight=4، مستقل عن أي استدعاء آخر.",
          "Calling area(3, 4) creates a frame with width=3 and height=4, independent of any other call.",
        ],
        examples: ["width = 3", "height = 4"],
        hue: 160,
      },
      {
        id: "nested",
        label: ["استدعاء متداخل (Nested Call)", "Nested call"],
        role: ["إطار فوق إطار", "A frame on a frame"],
        detail: [
          "إن استدعت area دالة أخرى، يُدفع إطارها فوق إطار area ويتوقف التنفيذ في area حتى تعود.",
          "If area calls another function, its frame pushes above area's and area pauses until it returns.",
        ],
        examples: ["helper(x)"],
        hue: 35,
      },
      {
        id: "return",
        label: ["العودة (Return)", "Return"],
        role: ["سحب الإطار وتسليم القيمة", "Pop the frame, deliver the value"],
        detail: [
          "return ينهي الدالة فورًا، يُسحب إطارها وتختفي متغيراتها المحلية، وتكمل الدالة المستدعية من حيث توقفت.",
          "return ends the function at once; its frame pops, locals vanish, and the caller resumes where it paused.",
        ],
        examples: ["return width * height"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · الاستدعاء", "1 · The call"],
        body: [
          "result = area(3, 4) يدفع إطار area فوق إطار الوحدة.",
          "result = area(3, 4) pushes area's frame above the module frame.",
        ],
        nodeIndex: 1,
        payload: "area(3, 4)",
      },
      {
        title: ["2 · التنفيذ المحلي", "2 · Local execution"],
        body: [
          "داخل الإطار تُحسب width * height بمتغيرات محلية لا يراها الخارج.",
          "Inside the frame, width * height uses locals invisible outside.",
        ],
        nodeIndex: 1,
        payload: "3 * 4",
      },
      {
        title: ["3 · العودة", "3 · Returning"],
        body: [
          "return 12 يسحب الإطار ويضع القيمة في result.",
          "return 12 pops the frame and stores the value in result.",
        ],
        nodeIndex: 3,
        payload: "12",
      },
      {
        title: ["4 · استئناف الرئيسي", "4 · Module resumes"],
        body: [
          "يكمل التنفيذ في السطر التالي للاستدعاء كأن شيئًا لم يتوقف.",
          "Execution continues on the next line as if nothing paused.",
        ],
        nodeIndex: 0,
        payload: "print(result)",
      },
    ],
  }),
  "python/python-dicts-sets": ix({
    title: [
      "القاموس يجد بمفتاحه فورًا (Hash Lookup)",
      "Dictionaries find by key instantly",
    ],
    intro: [
      "القاموس (dict) يحوّل المفتاح إلى رقم تجزئة (hash) يقفز به مباشرة إلى مكانه، فلا يبحث صفًا صفًا مهما كبر.",
      "A dict hashes the key to jump straight to its slot, never scanning row by row however large it grows.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "key",
        label: ["المفتاح (Key)", "Key"],
        role: ["ما تبحث به", "What you search with"],
        detail: [
          "المفتاح يجب أن يكون ثابتًا لا يتغير (نص أو عدد أو tuple)، لأن مكانه محسوب من قيمته.",
          "A key must be immutable (string, number, tuple) because its slot is computed from its value.",
        ],
        examples: ['"Sara"', "42"],
        hue: 210,
      },
      {
        id: "hash",
        label: ["التجزئة (Hash)", "Hash"],
        role: ["تحويل المفتاح إلى رقم", "Key becomes a number"],
        detail: [
          "دالة hash تحوّل المفتاح إلى عدد صحيح يحدد الخانة، بنفس النتيجة دائمًا للمفتاح نفسه.",
          "hash() turns the key into an integer naming its slot, always the same for the same key.",
        ],
        examples: ["hash('Sara')"],
        hue: 160,
      },
      {
        id: "slot",
        label: ["الخانة (Slot)", "Slot"],
        role: ["حيث تسكن القيمة", "Where the value lives"],
        detail: [
          "القيمة تُخزَّن في الخانة المحسوبة، والبحث يقفز إليها مباشرة: زمن ثابت تقريبًا O(1).",
          "The value sits in the computed slot and lookup jumps straight there: roughly constant time O(1).",
        ],
        examples: ["ages['Sara']"],
        hue: 35,
      },
      {
        id: "set",
        label: ["المجموعة (Set)", "Set"],
        role: ["مفاتيح بلا قيم", "Keys without values"],
        detail: [
          "set قاموس بلا قيم: عضوية فورية وإزالة تكرار تلقائية، بنفس آلية التجزئة.",
          "A set is keys without values: instant membership and automatic deduplication, same hashing.",
        ],
        examples: ["x in seen", "{1, 2, 2}"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · الإدخال", "1 · Insert"],
        body: [
          "ages['Sara'] = 20 يجزّئ 'Sara' ويضع 20 في خانته.",
          "ages['Sara'] = 20 hashes 'Sara' and stores 20 in its slot.",
        ],
        nodeIndex: 1,
        payload: "hash('Sara')",
      },
      {
        title: ["2 · البحث", "2 · Lookup"],
        body: [
          "ages['Sara'] يعيد حساب التجزئة ويقفز للخانة نفسها فورًا.",
          "ages['Sara'] recomputes the hash and jumps to the same slot instantly.",
        ],
        nodeIndex: 2,
        payload: "20",
      },
      {
        title: ["3 · مفتاح غائب", "3 · Missing key"],
        body: [
          "مفتاح غير موجود يرمي KeyError؛ .get يعيد قيمة افتراضية بهدوء.",
          "A missing key raises KeyError; .get returns a default quietly.",
        ],
        nodeIndex: 0,
        payload: "ages.get('Omar', 0)",
      },
      {
        title: ["4 · العضوية في set", "4 · Set membership"],
        body: [
          "'Sara' in seen فحص فوري مهما كبرت المجموعة.",
          "'Sara' in seen is instant however large the set grows.",
        ],
        nodeIndex: 3,
        payload: "in",
      },
    ],
  }),
  "sql/join-types-self-anti": ix({
    title: ["أنواع الربط بصريًا (JOIN Types)", "JOIN types, visually"],
    intro: [
      "جدولان: عملاء وطلبات. لاحظ من يبقى ومن يختفي ومن يظهر بـ NULL في كل نوع ربط.",
      "Two tables: customers and orders. Watch who stays, who vanishes, and who appears with NULL in each join type.",
    ],
    layout: "join",
    nodes: [
      {
        id: "customers",
        label: ["العملاء (Customers)", "Customers"],
        role: ["الجدول الأيسر", "Left table"],
        detail: [
          "أربعة عملاء، اثنان منهم بلا طلبات.",
          "Four customers, two with no orders.",
        ],
        examples: [],
        hue: 210,
        rows: ["id | name", "1 | Sara", "2 | Omar", "3 | Lina", "4 | Yusuf"],
      },
      {
        id: "orders",
        label: ["الطلبات (Orders)", "Orders"],
        role: ["الجدول الأيمن", "Right table"],
        detail: [
          "ثلاثة طلبات لعميلين فقط.",
          "Three orders for two customers only.",
        ],
        examples: [],
        hue: 160,
        rows: ["id | customer_id", "1 | 1", "2 | 2", "3 | 1"],
      },
      {
        id: "inner",
        label: ["INNER JOIN", "INNER JOIN"],
        role: ["التطابق فقط", "Matches only"],
        detail: [
          "يبقي الصفوف المتطابقة في الطرفين: Sara مرتين وOmar مرة، ويختفي Lina وYusuf.",
          "Keeps rows matching on both sides: Sara twice, Omar once; Lina and Yusuf vanish.",
        ],
        examples: [],
        hue: 35,
        rows: ["name | order", "Sara | 1", "Omar | 2", "Sara | 3"],
      },
      {
        id: "left",
        label: ["LEFT JOIN", "LEFT JOIN"],
        role: ["كل اليسار + التطابق", "All left + matches"],
        detail: [
          "يبقي كل العملاء؛ من لا طلب له يظهر مرة مع NULL في عمود الطلب.",
          "Keeps every customer; those without orders appear once with NULL.",
        ],
        examples: [],
        hue: 280,
        rows: [
          "name | order",
          "Sara | 1",
          "Sara | 3",
          "Omar | 2",
          "Lina | NULL",
          "Yusuf | NULL",
        ],
      },
    ],
    steps: [
      {
        title: ["1 · الجدولان", "1 · The two tables"],
        body: [
          "نبدأ بعملاء أربعة وطلبات ثلاثة، والرابط orders.customer_id = customers.id.",
          "Four customers, three orders, linked by orders.customer_id = customers.id.",
        ],
        nodeIndex: 0,
        payload: "customer_id",
      },
      {
        title: ["2 · INNER يصفّي", "2 · INNER filters"],
        body: [
          "التطابق فقط يبقى: 3 صفوف، ويختفي من لا طلب له.",
          "Only matches stay: 3 rows, orderless customers vanish.",
        ],
        nodeIndex: 2,
        payload: "INNER JOIN",
      },
      {
        title: ["3 · LEFT يُبقي الجميع", "3 · LEFT keeps everyone"],
        body: [
          "كل العملاء يظهرون؛ NULL تعني لا طلب، لا خطأ.",
          "Every customer appears; NULL means no order, not an error.",
        ],
        nodeIndex: 3,
        payload: "LEFT JOIN",
      },
      {
        title: ["4 · الربط الذاتي والعكسي", "4 · Self and anti joins"],
        body: [
          "الجدول نفسه يُربط بنفسه لعلاقة مدير/موظف، وLEFT JOIN مع IS NULL يجد من لا تطابق له.",
          "A table joins itself for manager/employee, and LEFT JOIN with IS NULL finds the unmatched.",
        ],
        nodeIndex: 3,
        payload: "WHERE o.id IS NULL",
      },
    ],
  }),
  "sql/indexes-query-performance": ix({
    title: [
      "الفهرس يقفز، والمسح يمشي (Index vs Scan)",
      "Index jumps, scan walks",
    ],
    intro: [
      "بلا فهرس يقرأ المحرك كل صف (full scan)؛ بالفهرس (index) يقفز بشجرة B-tree إلى الصفوف المطلوبة مباشرة.",
      "Without an index the engine reads every row (full scan); with an index it jumps via a B-tree straight to the rows.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "scan",
        label: ["المسح الكامل (Full Scan)", "Full scan"],
        role: ["قراءة كل صف", "Reads every row"],
        detail: [
          "بلا فهرس على عمود الشرط، يفحص المحرك الصفوف واحدًا واحدًا: مليون صف يعني مليون فحص.",
          "Without an index on the filtered column, the engine checks rows one by one: a million rows, a million checks.",
        ],
        examples: ["WHERE email = ?"],
        hue: 35,
      },
      {
        id: "btree",
        label: ["شجرة B-tree", "B-tree"],
        role: ["فهرس مرتب متفرع", "Sorted branching index"],
        detail: [
          "الفهرس بنية مرتبة: كل خطوة تستبعد معظم البيانات، فيصل لصف بين مليون في نحو 3 قفزات.",
          "The index is a sorted structure: each step discards most data, reaching one row in a million in about 3 jumps.",
        ],
        examples: ["CREATE INDEX"],
        hue: 210,
      },
      {
        id: "lookup",
        label: ["القفز للصف (Lookup)", "Lookup"],
        role: ["من الفهرس إلى الصف", "Index to row"],
        detail: [
          "الفهرس يعطي عنوان الصف، فيقرأ المحرك الصفوف المطلوبة فقط لا الجدول كله.",
          "The index yields the row address, so the engine reads only needed rows, not the whole table.",
        ],
        examples: ["EXPLAIN QUERY PLAN"],
        hue: 160,
      },
      {
        id: "cost",
        label: ["ثمن الفهرس (Cost)", "Index cost"],
        role: ["كتابة أبطأ ومساحة", "Slower writes, more space"],
        detail: [
          "كل INSERT وUPDATE يحدّث الفهارس أيضًا، فالفهرس على كل عمود يبطئ الكتابة؛ فهرس ما يُبحث به فعلًا.",
          "Every INSERT/UPDATE also maintains indexes, so indexing everything slows writes; index what you actually search.",
        ],
        examples: ["INSERT / UPDATE"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · استعلام بلا فهرس", "1 · Query without index"],
        body: [
          "WHERE email = '...' بلا فهرس يعني مسح الجدول كاملًا.",
          "WHERE email = '...' with no index means scanning the whole table.",
        ],
        nodeIndex: 0,
        payload: "SCAN",
      },
      {
        title: ["2 · إنشاء الفهرس", "2 · Creating the index"],
        body: [
          "CREATE INDEX يبني B-tree مرتبة على عمود البريد مرة واحدة.",
          "CREATE INDEX builds a sorted B-tree on the email column once.",
        ],
        nodeIndex: 1,
        payload: "CREATE INDEX",
      },
      {
        title: ["3 · الاستعلام نفسه الآن", "3 · Same query now"],
        body: [
          "المحرك يقفز في الشجرة إلى الصف المطلوب في قفزات قليلة.",
          "The engine jumps through the tree to the row in a few hops.",
        ],
        nodeIndex: 2,
        payload: "SEARCH",
      },
      {
        title: ["4 · التحقق بالخطة", "4 · Verify with the plan"],
        body: [
          "EXPLAIN QUERY PLAN يريك SCAN أم SEARCH قبل أن تخمّن.",
          "EXPLAIN QUERY PLAN shows SCAN or SEARCH instead of guessing.",
        ],
        nodeIndex: 2,
        payload: "EXPLAIN",
      },
    ],
  }),
  "git-github/git-rebase-history-rewriting": ix({
    title: ["إعادة الأساس تنقل الفرع (Rebase)", "Rebase moves the branch"],
    intro: [
      "Rebase يعيد تشغيل commits فرعك فوق أحدث main، فيصبح التاريخ خطًا واحدًا نظيفًا بدل عقدة دمج.",
      "Rebase replays your branch commits on top of the latest main, making one clean line instead of a merge knot.",
    ],
    layout: "branch",
    nodes: [
      {
        id: "a",
        label: ["A", "A"],
        role: ["بداية main", "main starts"],
        detail: [
          "أول commit مشترك بين الفرعين.",
          "First commit shared by both branches.",
        ],
        examples: ["git log"],
        hue: 210,
        lane: 0,
      },
      {
        id: "b",
        label: ["B", "B"],
        role: ["تقدم main", "main advances"],
        detail: [
          "زميل دفع commit إلى main أثناء عملك.",
          "A teammate pushed a commit to main while you worked.",
        ],
        examples: ["main"],
        hue: 160,
        lane: 0,
      },
      {
        id: "c",
        label: ["C", "C"],
        role: ["عملك على feature", "Your feature work"],
        detail: [
          "commit عملك مبني على A القديم، قبل B.",
          "Your commit built on old A, before B.",
        ],
        examples: ["feature"],
        hue: 35,
        lane: 1,
      },
      {
        id: "d",
        label: ["D'", "D'"],
        role: ["عملك بعد النقل", "Your work replayed"],
        detail: [
          "بعد rebase يصبح عملك commit جديدًا D' فوق B: المحتوى نفسه، الأب مختلف، فالهاش مختلف.",
          "After rebase your work becomes new commit D' on top of B: same content, different parent, different hash.",
        ],
        examples: ["git rebase main"],
        hue: 280,
        lane: 1,
      },
    ],
    steps: [
      {
        title: ["1 · الفرعان يفترقان", "1 · Branches diverge"],
        body: [
          "feature بدأ من A، ثم تقدم main إلى B.",
          "feature started at A, then main advanced to B.",
        ],
        nodeIndex: 1,
        payload: "main: A→B",
      },
      {
        title: ["2 · عملك على أساس قديم", "2 · Your work on an old base"],
        body: [
          "commit عملك C مبني على A ولا يعرف B.",
          "Your commit C builds on A and does not know B.",
        ],
        nodeIndex: 2,
        payload: "feature: C",
      },
      {
        title: ["3 · إعادة التشغيل", "3 · Replay"],
        body: [
          "git rebase main يعيد تطبيق تغييرات C فوق B فيولد D'.",
          "git rebase main replays C's changes onto B, creating D'.",
        ],
        nodeIndex: 3,
        payload: "rebase",
      },
      {
        title: ["4 · تاريخ خطي", "4 · Linear history"],
        body: [
          "النتيجة A ثم B ثم D' خط واحد؛ لا تعيد كتابة تاريخ دفعته وشاركه غيرك.",
          "Result A, B, D' in one line; never rewrite history others already pulled.",
        ],
        nodeIndex: 3,
        payload: "A→B→D'",
      },
    ],
  }),
  "git-github/git-remotes-github": ix({
    title: ["المحلي والبعيد (Local & Remote)", "Local and remote, in sync"],
    intro: [
      "مستودعك المحلي وGitHub نسختان مستقلتان؛ push يرفع وpull ينزّل، ولا شيء يتزامن تلقائيًا.",
      "Your local repo and GitHub are independent copies; push uploads, pull downloads, nothing syncs automatically.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "local",
        label: ["المحلي (Local)", "Local"],
        role: ["جهازك", "Your machine"],
        detail: [
          "commits تولد محليًا أولًا وتبقى عندك حتى تدفعها قصدًا.",
          "Commits are born locally and stay with you until you deliberately push.",
        ],
        examples: ["git commit"],
        hue: 210,
      },
      {
        id: "origin",
        label: ["origin", "origin"],
        role: ["اسم البعيد الافتراضي", "Default remote name"],
        detail: [
          "origin اسم مستعار لعنوان مستودع GitHub، وorigin/main آخر حالة معروفة له عندك.",
          "origin aliases the GitHub repo URL; origin/main is its last state you fetched.",
        ],
        examples: ["git remote -v"],
        hue: 160,
      },
      {
        id: "push",
        label: ["الدفع (Push)", "Push"],
        role: ["رفع commits", "Upload commits"],
        detail: [
          "push يرسل commits المحلية الجديدة إلى GitHub ويحرّك فرعه ليلحق بك.",
          "push sends new local commits to GitHub and moves its branch to catch up.",
        ],
        examples: ["git push"],
        hue: 35,
      },
      {
        id: "pull",
        label: ["السحب (Pull)", "Pull"],
        role: ["تنزيل ودمج", "Fetch and merge"],
        detail: [
          "pull يجلب commits غيرك ويدمجها في فرعك؛ اسحب قبل أن تدفع إن تقدم البعيد.",
          "pull fetches others' commits and merges them into your branch; pull before pushing if the remote advanced.",
        ],
        examples: ["git pull"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · commit محلي", "1 · Local commit"],
        body: [
          "عملت commit؛ GitHub لا يعرف عنه شيئًا بعد.",
          "You committed; GitHub knows nothing yet.",
        ],
        nodeIndex: 0,
        payload: "commit",
      },
      {
        title: ["2 · الدفع", "2 · Push"],
        body: [
          "git push يرفع الـ commit ويزامن origin/main معك.",
          "git push uploads the commit and syncs origin/main with you.",
        ],
        nodeIndex: 2,
        payload: "push",
      },
      {
        title: ["3 · زميل يدفع", "3 · Teammate pushes"],
        body: [
          "زميل دفع commit؛ نسختك المحلية صارت خلف البعيد دون أن تدري.",
          "A teammate pushed; your local copy is now behind without knowing.",
        ],
        nodeIndex: 1,
        payload: "origin/main ↑",
      },
      {
        title: ["4 · السحب ثم الدفع", "4 · Pull, then push"],
        body: [
          "git pull ينزّل عمله ويدمجه، وبعدها يقبل push عملك.",
          "git pull downloads and merges their work, then push accepts yours.",
        ],
        nodeIndex: 3,
        payload: "pull → push",
      },
    ],
  }),
  "react/react-components": ix({
    title: ["دورة التصيير (Render Cycle)", "The render cycle"],
    intro: [
      "React يستدعي مكوّنك ليحسب وصف الواجهة، ثم يطبّق الفرق على الصفحة الحقيقية: تصيير (render) ثم تثبيت (commit).",
      "React calls your component to compute a UI description, then applies the difference to the real page: render, then commit.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "trigger",
        label: ["المُحفّز (Trigger)", "Trigger"],
        role: ["حالة أو خصائص تغيرت", "State or props changed"],
        detail: [
          "setState أو props جديدة تطلب من React إعادة حساب هذا الجزء من الواجهة.",
          "setState or new props ask React to recompute this part of the UI.",
        ],
        examples: ["setCount(1)"],
        hue: 210,
      },
      {
        id: "render",
        label: ["التصيير (Render)", "Render"],
        role: ["استدعاء المكوّن", "Calling the component"],
        detail: [
          "React يستدعي دالتك فتحسب JSX جديدًا؛ هذه مرحلة حساب خالصة بلا لمس للصفحة.",
          "React calls your function to compute new JSX; pure calculation, page untouched.",
        ],
        examples: ["return <p>{count}</p>"],
        hue: 160,
      },
      {
        id: "diff",
        label: ["المقارنة (Diff)", "Diff"],
        role: ["الجديد مقابل القديم", "New versus old"],
        detail: [
          "React يقارن الوصف الجديد بالسابق ويحدد أصغر تغييرات لازمة فعلًا.",
          "React compares the new description with the previous and finds the smallest real changes.",
        ],
        examples: ["reconciliation"],
        hue: 35,
      },
      {
        id: "commit",
        label: ["التثبيت (Commit)", "Commit"],
        role: ["تطبيق الفرق على DOM", "Applying to the DOM"],
        detail: [
          "الفرق وحده يُطبَّق على عناصر الصفحة الحقيقية (DOM)، ثم تعمل التأثيرات (effects).",
          "Only the difference is applied to real page elements (DOM), then effects run.",
        ],
        examples: ["DOM update"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · ضغطة تغيّر الحالة", "1 · Click changes state"],
        body: [
          "setCount(1) يجدول إعادة تصيير للمكوّن.",
          "setCount(1) schedules a re-render of the component.",
        ],
        nodeIndex: 0,
        payload: "setState",
      },
      {
        title: ["2 · الدالة تعمل من جديد", "2 · Function runs again"],
        body: [
          "المكوّن يُستدعى كاملًا بقيمة count الجديدة فيحسب JSX جديدًا.",
          "The component runs fully with the new count, computing new JSX.",
        ],
        nodeIndex: 1,
        payload: "render",
      },
      {
        title: ["3 · الفرق صغير", "3 · The diff is small"],
        body: [
          "النص داخل p وحده تغيّر؛ بقية الشجرة كما هي.",
          "Only the text inside p changed; the rest of the tree is identical.",
        ],
        nodeIndex: 2,
        payload: "diff",
      },
      {
        title: ["4 · الصفحة تتحدث", "4 · Page updates"],
        body: [
          "React يحدّث ذلك النص في DOM ويرى المستخدم النتيجة.",
          "React updates that text in the DOM and the user sees the result.",
        ],
        nodeIndex: 3,
        payload: "commit",
      },
    ],
  }),
  "react/use-effect-deep-dive": ix({
    title: ["التأثير بعد التصيير (Effects)", "Effects run after render"],
    intro: [
      "useEffect يزامن مكوّنك مع عالم خارجي (شبكة، مؤقت، اشتراك) بعد أن تظهر الواجهة، وينظّف قبل إعادة التشغيل.",
      "useEffect syncs your component with an outside world (network, timer, subscription) after the UI shows, cleaning up before re-running.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "render",
        label: ["التصيير أولًا", "Render first"],
        role: ["الواجهة تظهر", "UI appears"],
        detail: [
          "المكوّن يُصيَّر ويُثبَّت في الصفحة قبل أي تأثير، فلا يعطّل التأثير الظهور.",
          "The component renders and commits before any effect, so effects never block appearance.",
        ],
        examples: ["return JSX"],
        hue: 210,
      },
      {
        id: "effect",
        label: ["التأثير (Effect)", "Effect"],
        role: ["مزامنة مع الخارج", "Sync with outside"],
        detail: [
          "بعد التثبيت يعمل التأثير: جلب بيانات، اشتراك، مؤقت — أشياء ليست حساب واجهة.",
          "After commit the effect runs: fetching, subscribing, timers — things that are not UI calculation.",
        ],
        examples: ["useEffect(fn, [id])"],
        hue: 160,
      },
      {
        id: "deps",
        label: ["التبعيات (Dependencies)", "Dependencies"],
        role: ["متى يعاد التشغيل", "When it re-runs"],
        detail: [
          "مصفوفة التبعيات تقول: أعد التشغيل فقط إن تغيرت إحدى هذه القيم منذ آخر تصيير.",
          "The dependency array says: re-run only if one of these values changed since last render.",
        ],
        examples: ["[id]"],
        hue: 35,
      },
      {
        id: "cleanup",
        label: ["التنظيف (Cleanup)", "Cleanup"],
        role: ["إلغاء السابق", "Undo the previous"],
        detail: [
          "الدالة المعادة من التأثير تنظّف الاشتراك أو المؤقت قبل التشغيل التالي وعند إزالة المكوّن.",
          "The function returned from the effect cleans the subscription or timer before the next run and on unmount.",
        ],
        examples: ["return () => clearInterval(t)"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · الظهور", "1 · Appearance"],
        body: [
          "الواجهة تظهر بحالة التحميل أولًا.",
          "UI appears with a loading state first.",
        ],
        nodeIndex: 0,
        payload: "render",
      },
      {
        title: ["2 · الجلب", "2 · Fetching"],
        body: [
          "التأثير يجلب البيانات ثم يحدّث الحالة فتُعاد الواجهة بها.",
          "The effect fetches data, sets state, and the UI re-renders with it.",
        ],
        nodeIndex: 1,
        payload: "fetch",
      },
      {
        title: ["3 · تغيّر المعرف", "3 · Id changes"],
        body: [
          "تغيّر id في التبعيات: تنظيف التأثير القديم ثم تشغيل جديد.",
          "id changed in deps: clean the old effect, then run a new one.",
        ],
        nodeIndex: 2,
        payload: "[id] changed",
      },
      {
        title: ["4 · الإزالة", "4 · Unmount"],
        body: [
          "عند إزالة المكوّن يعمل التنظيف الأخير فلا يبقى اشتراك شبحي.",
          "On unmount the final cleanup runs, leaving no ghost subscription.",
        ],
        nodeIndex: 3,
        payload: "cleanup",
      },
    ],
  }),
  "vue/vue-lifecycle-template-refs": ix({
    title: ["دورة حياة المكوّن (Lifecycle)", "Component lifecycle"],
    intro: [
      "مكوّن Vue يولد، يركّب في الصفحة، يتحدث مع تغير البيانات، ثم يُفكك — ولكل مرحلة خطاف (hook) خاص.",
      "A Vue component is created, mounts into the page, updates as data changes, then unmounts — each stage has its hook.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "setup",
        label: ["الإعداد (Setup)", "Setup"],
        role: ["حالة ومنطق", "State and logic"],
        detail: [
          "setup يعمل قبل وجود أي عنصر في الصفحة؛ هنا تعرّف ref وcomputed والدوال.",
          "setup runs before any page element exists; here you define refs, computed values, and functions.",
        ],
        examples: ["const count = ref(0)"],
        hue: 210,
      },
      {
        id: "mounted",
        label: ["التركيب (Mounted)", "Mounted"],
        role: ["العنصر في الصفحة", "Element in page"],
        detail: [
          "onMounted يعني أن القالب صار عناصر حقيقية؛ هنا تقيس الأبعاد أو تركز حقلًا بـ template ref.",
          "onMounted means the template is real elements; measure sizes or focus a field via template ref here.",
        ],
        examples: ["onMounted(() => input.focus())"],
        hue: 160,
      },
      {
        id: "updated",
        label: ["التحديث (Updated)", "Updated"],
        role: ["بيانات تغيرت", "Data changed"],
        detail: [
          "تغير بيانات تفاعلية يعيد تصيير الجزء المتأثر فقط، ثم يعمل onUpdated إن احتجته.",
          "Reactive data changes re-render only the affected part, then onUpdated runs if you need it.",
        ],
        examples: ["count.value++"],
        hue: 35,
      },
      {
        id: "unmounted",
        label: ["التفكيك (Unmounted)", "Unmounted"],
        role: ["إزالة وتنظيف", "Removal and cleanup"],
        detail: [
          "onUnmounted مكان إلغاء المؤقتات والمستمعين حتى لا تتسرب الذاكرة بعد اختفاء المكوّن.",
          "onUnmounted cancels timers and listeners so memory does not leak after the component disappears.",
        ],
        examples: ["onUnmounted(cleanup)"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · الإعداد", "1 · Setup"],
        body: [
          "الحالة تُعرَّف ولا عنصر في الصفحة بعد.",
          "State is defined; no page element yet.",
        ],
        nodeIndex: 0,
        payload: "setup()",
      },
      {
        title: ["2 · التركيب", "2 · Mount"],
        body: [
          "القالب يصبح عناصر حقيقية ويعمل onMounted.",
          "Template becomes real elements; onMounted runs.",
        ],
        nodeIndex: 1,
        payload: "mounted",
      },
      {
        title: ["3 · التحديث", "3 · Update"],
        body: [
          "تغيّر count يعيد تصيير موضعه في القالب فقط.",
          "Changing count re-renders only its spot in the template.",
        ],
        nodeIndex: 2,
        payload: "updated",
      },
      {
        title: ["4 · التفكيك", "4 · Unmount"],
        body: [
          "إخفاء المكوّن يفككه وينظّف مؤقتاته ومستمعيه.",
          "Hiding the component unmounts it and cleans timers and listeners.",
        ],
        nodeIndex: 3,
        payload: "unmounted",
      },
    ],
  }),
  "vue/vue-template-directives-vmodel": ix({
    title: ["الربط الثنائي (v-model)", "Two-way binding with v-model"],
    intro: [
      "v-model اختصار لاتجاهين معًا: يعرض القيمة في الحقل، ويحدّثها عند الكتابة — بيانات وواجهة متزامنتان دائمًا.",
      "v-model is two directions at once: it shows the value in the field and updates it on typing — data and UI always in sync.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: ["البيانات (Data)", "Data"],
        role: ["ref في المكوّن", "A ref in the component"],
        detail: [
          "القيمة الحقيقية تعيش في ref؛ الحقل مجرد مرآة لها.",
          "The real value lives in a ref; the field is only its mirror.",
        ],
        examples: ["const name = ref('')"],
        hue: 210,
      },
      {
        id: "down",
        label: ["الاتجاه النازل (Down)", "Down"],
        role: ["من البيانات للحقل", "Data to field"],
        detail: [
          "v-model يمرر قيمة ref إلى خاصية value في الحقل فتظهر للمستخدم.",
          "v-model passes the ref value into the field's value so the user sees it.",
        ],
        examples: [':value="name"'],
        hue: 160,
      },
      {
        id: "up",
        label: ["الاتجاه الصاعد (Up)", "Up"],
        role: ["من الحقل للبيانات", "Field to data"],
        detail: [
          "كل ضغطة مفتاح تطلق حدث input فيحدّث v-model الـ ref بالقيمة الجديدة.",
          "Each keystroke fires input and v-model updates the ref with the new value.",
        ],
        examples: ["@input"],
        hue: 35,
      },
      {
        id: "react",
        label: ["رد الفعل (Reaction)", "Reaction"],
        role: ["كل ما يعتمد عليها يتحدث", "Dependents update"],
        detail: [
          "أي computed أو قالب يستخدم name يتحدث فورًا لأن البيانات تغيرت من مصدر واحد.",
          "Any computed or template using name updates instantly because data changed at one source.",
        ],
        examples: ["{{ name }}"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · القيمة الابتدائية", "1 · Initial value"],
        body: [
          "ref فارغ فيظهر الحقل فارغًا.",
          "Empty ref, so the field shows empty.",
        ],
        nodeIndex: 0,
        payload: "ref('')",
      },
      {
        title: ["2 · المستخدم يكتب", "2 · User types"],
        body: [
          "كتابة حرف تطلق input فيتحدث ref فورًا.",
          "Typing a letter fires input; the ref updates instantly.",
        ],
        nodeIndex: 2,
        payload: "input event",
      },
      {
        title: ["3 · الواجهة تتبع", "3 · UI follows"],
        body: [
          "المعاينة الحية أسفل الحقل تعرض الاسم الجديد دون كود إضافي.",
          "The live preview under the field shows the new name with no extra code.",
        ],
        nodeIndex: 3,
        payload: "{{ name }}",
      },
      {
        title: ["4 · تغيير برمجي", "4 · Programmatic change"],
        body: [
          "تعيين name.value من الكود يحدّث الحقل نفسه بالاتجاه النازل.",
          "Setting name.value in code updates the field itself via the down direction.",
        ],
        nodeIndex: 1,
        payload: "name.value = 'Sara'",
      },
    ],
  }),
  "nextjs/nextjs-caching-layers-router-full-route": ix({
    title: ["طبقات التخزين المؤقت (Cache Layers)", "Cache layers"],
    intro: [
      "Next.js يخزّن على طبقات: ذاكرة المتصفح للتنقل، ونتيجة التصيير، وبيانات الجلب — فهم الطبقة يفسر لماذا ترى محتوى قديمًا.",
      "Next.js caches in layers: browser memory for navigation, rendered results, and fetched data — knowing the layer explains stale content.",
    ],
    layout: "stack",
    nodes: [
      {
        id: "router",
        label: ["ذاكرة التنقل (Router Cache)", "Router cache"],
        role: ["في متصفح المستخدم", "In the browser"],
        detail: [
          "أجزاء الصفحات المزارة تُحفظ في ذاكرة المتصفح فيبدو الرجوع إليها فوريًا.",
          "Visited page segments are kept in browser memory so returning feels instant.",
        ],
        examples: ["client"],
        hue: 210,
      },
      {
        id: "fullroute",
        label: ["المسار الكامل (Full Route Cache)", "Full route cache"],
        role: ["HTML جاهز على الخادم", "Ready HTML on server"],
        detail: [
          "الصفحات الثابتة تُصيَّر وقت البناء وتُقدَّم كما هي دون إعادة حساب.",
          "Static pages render at build time and are served as-is with no recomputation.",
        ],
        examples: ["static"],
        hue: 160,
      },
      {
        id: "data",
        label: ["بيانات الجلب (Data Cache)", "Data cache"],
        role: ["نتائج fetch", "fetch results"],
        detail: [
          "نتائج fetch قد تُخزَّن على الخادم وتُعاد استخدامها عبر الطلبات حتى تنتهي صلاحيتها.",
          "fetch results can be cached on the server and reused across requests until they expire.",
        ],
        examples: ["fetch cache"],
        hue: 35,
      },
      {
        id: "revalidate",
        label: ["إعادة التحقق (Revalidate)", "Revalidate"],
        role: ["تجديد مقصود", "Deliberate refresh"],
        detail: [
          "revalidatePath أو وسم (tag) يبطل الطبقة المعنية عند تغير البيانات فعلًا، لا بالتخمين.",
          "revalidatePath or a tag invalidates the relevant layer when data truly changes, not by guessing.",
        ],
        examples: ["revalidateTag"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · أول زيارة", "1 · First visit"],
        body: [
          "الخادم يصيّر الصفحة ويجلب بياناتها ويخزّن الطبقات.",
          "Server renders the page, fetches data, and fills the cache layers.",
        ],
        nodeIndex: 1,
        payload: "render",
      },
      {
        title: ["2 · تنقل ورجوع", "2 · Navigate and return"],
        body: [
          "الرجوع للصفحة يأتي من ذاكرة المتصفح فورًا دون طلب خادم.",
          "Returning to the page comes from browser memory instantly, no server request.",
        ],
        nodeIndex: 0,
        payload: "router cache",
      },
      {
        title: ["3 · بيانات تغيرت", "3 · Data changed"],
        body: [
          "قاعدة البيانات تغيرت لكن الطبقات ما زالت تعرض القديم حتى تُبطل.",
          "The database changed but layers still show old content until invalidated.",
        ],
        nodeIndex: 2,
        payload: "stale",
      },
      {
        title: ["4 · إبطال دقيق", "4 · Precise invalidation"],
        body: [
          "revalidateTag يبطل بيانات هذا الوسم فقط فيُعاد جلبها عند الطلب التالي.",
          "revalidateTag invalidates only that tag's data, refetched on next request.",
        ],
        nodeIndex: 3,
        payload: "revalidate",
      },
    ],
  }),
  "nextjs/nextjs-layouts-loading-error-boundaries": ix({
    title: ["حدود التحميل والخطأ (Boundaries)", "Loading and error boundaries"],
    intro: [
      "loading يعرض هيكلًا أثناء الانتظار، وerror يلتقط الفشل دون إسقاط الصفحة كلها، والتخطيط (layout) يبقى ثابتًا حولهما.",
      "loading shows a skeleton while waiting, error catches failure without dropping the whole page, and the layout stays fixed around both.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "layout",
        label: ["التخطيط (Layout)", "Layout"],
        role: ["إطار ثابت", "Fixed frame"],
        detail: [
          "التخطيط يحمل الشريط العلوي والقائمة ويبقى أثناء تنقل الصفحات داخله.",
          "The layout holds header and navigation and persists while pages change inside it.",
        ],
        examples: ["layout.tsx"],
        hue: 210,
      },
      {
        id: "loading",
        label: ["التحميل (Loading)", "Loading"],
        role: ["هيكل مؤقت", "Temporary skeleton"],
        detail: [
          "أثناء جلب بيانات الصفحة يعرض loading.tsx هيكلًا يشبه النتيجة فيشعر المستخدم بالتقدم.",
          "While page data loads, loading.tsx shows a skeleton resembling the result so progress is visible.",
        ],
        examples: ["loading.tsx"],
        hue: 160,
      },
      {
        id: "page",
        label: ["الصفحة (Page)", "Page"],
        role: ["المحتوى الحقيقي", "Real content"],
        detail: [
          "عند وصول البيانات تحل الصفحة محل الهيكل داخل التخطيط نفسه.",
          "When data arrives the page replaces the skeleton inside the same layout.",
        ],
        examples: ["page.tsx"],
        hue: 35,
      },
      {
        id: "error",
        label: ["الخطأ (Error)", "Error"],
        role: ["التقاط وإعادة محاولة", "Catch and retry"],
        detail: [
          "إن رمى الجلب خطأ يعرض error.tsx رسالة وزر إعادة محاولة، والتخطيط حوله سليم.",
          "If fetching throws, error.tsx shows a message and retry button, layout intact around it.",
        ],
        examples: ["error.tsx"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · التنقل يبدأ", "1 · Navigation starts"],
        body: [
          "التخطيط ثابت والهيكل يظهر مكان الصفحة فورًا.",
          "Layout stays; the skeleton appears in the page slot instantly.",
        ],
        nodeIndex: 1,
        payload: "loading",
      },
      {
        title: ["2 · البيانات تصل", "2 · Data arrives"],
        body: [
          "الصفحة الحقيقية تحل محل الهيكل دون وميض تخطيط.",
          "The real page replaces the skeleton with no layout flash.",
        ],
        nodeIndex: 2,
        payload: "page",
      },
      {
        title: ["3 · فشل في الجلب", "3 · Fetch fails"],
        body: [
          "خطأ الخادم يُلتقط في حدود الخطأ لا في الصفحة كلها.",
          "A server error is caught by the error boundary, not the whole page.",
        ],
        nodeIndex: 3,
        payload: "error",
      },
      {
        title: ["4 · إعادة المحاولة", "4 · Retry"],
        body: [
          "زر reset يعيد تصيير الجزء الفاشل فقط والتخطيط لم يتحرك.",
          "The reset button re-renders only the failed segment; layout never moved.",
        ],
        nodeIndex: 3,
        payload: "reset()",
      },
    ],
  }),
  "nodejs/nodejs-events-async-patterns": ix({
    title: ["طابورا الانتظار (Microtasks First)", "Microtasks before timers"],
    intro: [
      "بعد كل مهمة تفرغ حلقة الأحداث طابور مهام microtasks (microtasks) كاملًا قبل أي مؤقت (timer).",
      "After each task the event loop drains the entire microtask queue before any timer.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "sync",
        label: ["الكود المتزامن (Sync)", "Synchronous code"],
        role: ["يعمل أولًا كاملًا", "Runs first, fully"],
        detail: [
          "الأسطر العادية تعمل حتى النهاية قبل أي رد نداء مهما كان سريعًا.",
          "Plain lines run to completion before any callback, however fast.",
        ],
        examples: ["console.log"],
        hue: 210,
      },
      {
        id: "micro",
        label: ["مهام microtasks (Microtasks)", "Microtasks"],
        role: ["Promise وawait", "Promise and await"],
        detail: [
          "then وawait وqueueMicrotask تصطف هنا وتُفرَّغ كلها بعد المهمة الحالية.",
          "then, await, and queueMicrotask line up here and all drain after the current task.",
        ],
        examples: ["Promise.then"],
        hue: 160,
      },
      {
        id: "timer",
        label: ["المؤقتات (Timers)", "Timers"],
        role: ["setTimeout", "setTimeout"],
        detail: [
          "المؤقت ينتظر دوره في مرحلة لاحقة من الحلقة حتى لو كان تأخيره صفرًا.",
          "A timer waits for a later loop phase even with zero delay.",
        ],
        examples: ["setTimeout(fn, 0)"],
        hue: 35,
      },
      {
        id: "io",
        label: ["الإدخال والإخراج (I/O)", "I/O"],
        role: ["شبكة وملفات", "Network and files"],
        detail: [
          "اكتمال طلب شبكة أو قراءة ملف يسلّم رد النداء لمرحلة poll في الحلقة.",
          "Completed network or file work delivers its callback to the poll phase.",
        ],
        examples: ["fs.readFile"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · المتزامن أولًا", "1 · Sync first"],
        body: [
          "كل الأسطر العادية تعمل قبل أي شيء مؤجل.",
          "All plain lines run before anything deferred.",
        ],
        nodeIndex: 0,
        payload: "sync",
      },
      {
        title: ["2 · microtasks تُفرَّغ", "2 · Microtasks drain"],
        body: [
          "ردود Promise تعمل كلها الآن، بما فيها ما وُلد أثناء التفريغ.",
          "Promise callbacks all run now, including ones born during draining.",
        ],
        nodeIndex: 1,
        payload: "microtasks",
      },
      {
        title: ["3 · المؤقت بعدهما", "3 · Timer after both"],
        body: [
          "setTimeout بصفر يعمل بعد microtasks لا قبلها.",
          "setTimeout with zero runs after microtasks, not before.",
        ],
        nodeIndex: 2,
        payload: "timer",
      },
      {
        title: ["4 · الحلقة تتكرر", "4 · Loop repeats"],
        body: [
          "الحلقة تعود لمراحلها ما دام هناك عمل معلّق.",
          "The loop cycles through phases while work remains pending.",
        ],
        nodeIndex: 3,
        payload: "poll",
      },
    ],
  }),
  "nodejs/nodejs-streams-backpressure-pipeline": ix({
    title: ["التدفق والضغط العكسي (Streams)", "Streams and backpressure"],
    intro: [
      "التدفق (stream) يعالج البيانات قطعًا صغيرة بدل تحميلها كلها، والضغط العكسي (backpressure) يبطئ المنتج حين يتأخر المستهلك.",
      "A stream processes data in small chunks instead of loading it all, and backpressure slows the producer when the consumer lags.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "source",
        label: ["المصدر (Readable)", "Readable source"],
        role: ["ملف أو شبكة", "File or network"],
        detail: [
          "المصدر ينتج قطعًا (chunks) بحجم محدود بدل الملف كاملًا في الذاكرة.",
          "The source produces bounded chunks instead of the whole file in memory.",
        ],
        examples: ["createReadStream"],
        hue: 210,
      },
      {
        id: "transform",
        label: ["التحويل (Transform)", "Transform"],
        role: ["معالجة كل قطعة", "Process each chunk"],
        detail: [
          "كل قطعة تمر بتحويل: ضغط، تشفير، تحليل — دون انتظار الباقي.",
          "Each chunk passes a transform: compress, encrypt, parse — without waiting for the rest.",
        ],
        examples: ["gzip"],
        hue: 160,
      },
      {
        id: "sink",
        label: ["الوجهة (Writable)", "Writable sink"],
        role: ["كتابة القطع", "Writes chunks"],
        detail: [
          "الوجهة تكتب بسرعتها؛ إن امتلأ مخزنها المؤقت طلبت التوقف مؤقتًا.",
          "The sink writes at its speed; if its buffer fills it asks for a pause.",
        ],
        examples: ["createWriteStream"],
        hue: 35,
      },
      {
        id: "pressure",
        label: ["الضغط العكسي (Backpressure)", "Backpressure"],
        role: ["إشارة إبطاء", "Slow-down signal"],
        detail: [
          "pipeline يدير الإشارة تلقائيًا: يوقف المصدر حتى تفرغ الوجهة، فتبقى الذاكرة ثابتة.",
          "pipeline manages the signal automatically: pausing the source until the sink drains, keeping memory flat.",
        ],
        examples: ["pipeline()"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · أول قطعة", "1 · First chunk"],
        body: [
          "المصدر يقرأ قطعة صغيرة ويدفعها للتحويل فورًا.",
          "The source reads a small chunk and pushes it to the transform at once.",
        ],
        nodeIndex: 0,
        payload: "chunk",
      },
      {
        title: ["2 · معالجة متدفقة", "2 · Flowing processing"],
        body: [
          "القطع تُضغط وتُكتب تباعًا والملف كله لا يسكن الذاكرة أبدًا.",
          "Chunks compress and write in sequence; the whole file never sits in memory.",
        ],
        nodeIndex: 1,
        payload: "transform",
      },
      {
        title: ["3 · الوجهة تتأخر", "3 · Sink lags"],
        body: [
          "مخزن الوجهة يمتلئ فتصل إشارة إبطاء إلى المصدر.",
          "The sink buffer fills and a slow-down signal reaches the source.",
        ],
        nodeIndex: 3,
        payload: "pause",
      },
      {
        title: ["4 · استئناف وإنهاء", "4 · Resume and finish"],
        body: [
          "عند التفريغ يستأنف المصدر حتى آخر قطعة، والذاكرة بقيت ثابتة طوال الوقت.",
          "On drain the source resumes to the last chunk, memory flat throughout.",
        ],
        nodeIndex: 2,
        payload: "finish",
      },
    ],
  }),
  "cpp/cpp-types-variables-const": ix({
    title: ["المكدس والكومة (Stack vs Heap)", "Stack vs heap"],
    intro: [
      "المتغيرات المحلية تعيش في المكدس وتموت بنهاية نطاقها؛ ذاكرة الكومة تعيش حتى تحررها — والمؤشر الذكي يحررها عنك.",
      "Local variables live on the stack and die at scope end; heap memory lives until freed — a smart pointer frees it for you.",
    ],
    layout: "stack",
    nodes: [
      {
        id: "stack",
        label: ["المكدس (Stack)", "Stack"],
        role: ["محلي سريع تلقائي", "Local, fast, automatic"],
        detail: [
          "int x وstd::string s محليان: يُنشآن عند التعريف ويُدمَّران حتمًا عند خروج النطاق.",
          "Local int x and std::string s are created at definition and deterministically destroyed at scope exit.",
        ],
        examples: ["int x = 5;"],
        hue: 210,
      },
      {
        id: "heap",
        label: ["الكومة (Heap)", "Heap"],
        role: ["ديناميكي يدوي العمر", "Dynamic lifetime"],
        detail: [
          "new يخصص في الكومة كائنًا يعيش بعد النطاق، لكن تحريره مسؤوليتك إن استخدمت مؤشرًا خامًا.",
          "new allocates a heap object outliving the scope, but freeing it is your job with a raw pointer.",
        ],
        examples: ["new int(5)"],
        hue: 35,
      },
      {
        id: "pointer",
        label: ["المؤشر (Pointer)", "Pointer"],
        role: ["عنوان في المكدس", "An address on the stack"],
        detail: [
          "المؤشر نفسه متغير محلي يحمل عنوان كائن الكومة؛ موته لا يقتل الكائن وحده.",
          "The pointer itself is a local holding the heap object's address; its death alone does not kill the object.",
        ],
        examples: ["int* p"],
        hue: 160,
      },
      {
        id: "unique",
        label: ["المؤشر الذكي (unique_ptr)", "unique_ptr"],
        role: ["ملكية وتحرير تلقائي", "Ownership, auto-free"],
        detail: [
          "unique_ptr يملك كائن الكومة ويحرره في مدمّره عند خروج النطاق: أمان الكومة بانضباط المكدس.",
          "unique_ptr owns the heap object and frees it in its destructor at scope exit: heap flexibility, stack discipline.",
        ],
        examples: ["make_unique"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · تعريف محلي", "1 · Local definition"],
        body: [
          "int x يولد في المكدس بقيمة معلومة العمر.",
          "int x is born on the stack with a known lifetime.",
        ],
        nodeIndex: 0,
        payload: "int x",
      },
      {
        title: ["2 · تخصيص في الكومة", "2 · Heap allocation"],
        body: [
          "make_unique ينشئ الكائن في الكومة والمؤشر الذكي في المكدس.",
          "make_unique creates the object on the heap, the smart pointer on the stack.",
        ],
        nodeIndex: 1,
        payload: "make_unique",
      },
      {
        title: ["3 · الاستخدام", "3 · Use"],
        body: [
          "تصل للكائن عبر المؤشر كأنه محلي تمامًا.",
          "You reach the object through the pointer as if it were local.",
        ],
        nodeIndex: 2,
        payload: "*p",
      },
      {
        title: ["4 · خروج النطاق", "4 · Scope exit"],
        body: [
          "المدمّرات تعمل بترتيب عكسي: المؤشر الذكي يحرر الكومة، وx يختفي.",
          "Destructors run in reverse order: the smart pointer frees the heap, x vanishes.",
        ],
        nodeIndex: 3,
        payload: "~unique_ptr",
      },
    ],
  }),
  "cpp/cpp-classes-raii": ix({
    title: ["RAII: العمر مرتبط بالنطاق", "RAII: lifetime tied to scope"],
    intro: [
      "RAII يعني أن اقتناء المورد في المنشئ وتحريره في المدمّر، فيُحرَّر حتمًا عند أي خروج — حتى مع الاستثناءات.",
      "RAII acquires a resource in the constructor and releases it in the destructor, freed deterministically on any exit — even exceptions.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "ctor",
        label: ["المنشئ يقتني (Constructor)", "Constructor acquires"],
        role: ["فتح الملف أو القفل", "Open file or lock"],
        detail: [
          "إنشاء الكائن يفتح المورد فورًا؛ لا توجد حالة كائن بلا مورد صالح.",
          "Creating the object opens the resource at once; no state exists with an invalid resource.",
        ],
        examples: ["ifstream file(path);"],
        hue: 210,
      },
      {
        id: "use",
        label: ["الاستخدام الآمن (Use)", "Safe use"],
        role: ["المورد مضمون", "Resource guaranteed"],
        detail: [
          "طوال النطاق المورد مفتوح وصالح، ولا تحتاج تذكّر إغلاقه في كل مسار.",
          "Throughout the scope the resource is open and valid; no remembering to close on every path.",
        ],
        examples: ["file >> data;"],
        hue: 160,
      },
      {
        id: "exception",
        label: ["الاستثناء (Exception)", "Exception"],
        role: ["خروج مفاجئ", "Sudden exit"],
        detail: [
          "إن رُمي استثناء في المنتصف، تُدمَّر الكائنات المحلية أثناء فك المكدس (stack unwinding).",
          "If an exception throws midway, locals are destroyed during stack unwinding.",
        ],
        examples: ["throw ..."],
        hue: 35,
      },
      {
        id: "dtor",
        label: ["المدمّر يحرر (Destructor)", "Destructor releases"],
        role: ["إغلاق حتمي", "Deterministic close"],
        detail: [
          "المدمّر يغلق الملف أو يفك القفل في كل الحالات: خروج عادي أو استثناء أو return مبكر.",
          "The destructor closes the file or unlocks in all cases: normal exit, exception, or early return.",
        ],
        examples: ["~ifstream"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · الاقتناء", "1 · Acquire"],
        body: [
          "تعريف الكائن يفتح الملف في المنشئ.",
          "Defining the object opens the file in its constructor.",
        ],
        nodeIndex: 0,
        payload: "open",
      },
      {
        title: ["2 · العمل", "2 · Work"],
        body: [
          "تقرأ من الملف والمورد مضمون طوال النطاق.",
          "You read from the file, resource guaranteed for the scope.",
        ],
        nodeIndex: 1,
        payload: "read",
      },
      {
        title: ["3 · خطأ في المنتصف", "3 · Midway failure"],
        body: [
          "استثناء يطير، والمكدس يُفك كائنًا كائنًا.",
          "An exception flies; the stack unwinds object by object.",
        ],
        nodeIndex: 2,
        payload: "throw",
      },
      {
        title: ["4 · تحرير حتمي", "4 · Deterministic release"],
        body: [
          "المدمّر يغلق الملف رغم الاستثناء: لا تسرب موارد.",
          "The destructor closes the file despite the exception: no resource leak.",
        ],
        nodeIndex: 3,
        payload: "close",
      },
    ],
  }),
  "rust/rust-smart-pointers": ix({
    title: ["Box وRc وRefCell", "Box, Rc, and RefCell"],
    intro: [
      "Box يضع قيمة في الكومة بمالك واحد، وRc يشارك الملكية بعدّاد، وRefCell يسمح بالتعديل الداخلي بفحص وقت التشغيل.",
      "Box heap-allocates with one owner, Rc shares ownership by counting, and RefCell allows interior mutation checked at runtime.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "box",
        label: ["Box", "Box"],
        role: ["كومة بمالك واحد", "Heap, one owner"],
        detail: [
          "Box<T> ينقل القيمة للكومة ويبقي مؤشرًا بحجم ثابت في المكدس؛ ضروري للأنواع المتداخلة ذاتيًا.",
          "Box<T> moves the value to the heap keeping a fixed-size pointer on the stack; essential for recursive types.",
        ],
        examples: ["Box::new(5)"],
        hue: 210,
      },
      {
        id: "rc",
        label: ["Rc", "Rc"],
        role: ["ملكية مشتركة بعدّاد", "Shared ownership, counted"],
        detail: [
          "Rc يعدّ المالكين؛ الكائن يموت عند صفر. للخيط الواحد، وArc نظيره الآمن بين الخيوط.",
          "Rc counts owners; the value dies at zero. Single-threaded; Arc is its thread-safe twin.",
        ],
        examples: ["Rc::clone(&rc)"],
        hue: 160,
      },
      {
        id: "refcell",
        label: ["RefCell", "RefCell"],
        role: ["تعديل داخلي مفحوص", "Checked interior mutation"],
        detail: [
          "RefCell ينقل قواعد الاقتراض لوقت التشغيل: اقتراض متعارض يرمي panic بدل خطأ ترجمة.",
          "RefCell moves borrow rules to runtime: a conflicting borrow panics instead of failing compilation.",
        ],
        examples: ["borrow_mut()"],
        hue: 35,
      },
      {
        id: "combo",
        label: ["Rc + RefCell", "Rc + RefCell"],
        role: ["مشاركة وتعديل معًا", "Share and mutate together"],
        detail: [
          "الجمع بينهما يعطي مالكين كثيرين وقابلية تعديل، وهو نمط شائع في الرسوم والأشجار.",
          "Combined they give many owners plus mutability, a common pattern in graphs and trees.",
        ],
        examples: ["Rc<RefCell<T>>"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · قيمة في الكومة", "1 · Value on the heap"],
        body: [
          "Box::new ينقل القيمة للكومة والمالك واحد واضح.",
          "Box::new moves the value to the heap with one clear owner.",
        ],
        nodeIndex: 0,
        payload: "Box",
      },
      {
        title: ["2 · مالك ثانٍ", "2 · Second owner"],
        body: [
          "Rc::clone يزيد العدّاد ولا ينسخ البيانات.",
          "Rc::clone increments the count without copying data.",
        ],
        nodeIndex: 1,
        payload: "count = 2",
      },
      {
        title: ["3 · تعديل مشترك", "3 · Shared mutation"],
        body: [
          "RefCell يسمح بالتعديل عبر مالك مشترك بفحص لحظي.",
          "RefCell allows mutation through a shared owner with a runtime check.",
        ],
        nodeIndex: 2,
        payload: "borrow_mut",
      },
      {
        title: ["4 · آخر مالك يرحل", "4 · Last owner leaves"],
        body: [
          "العدّاد يصل صفرًا فيُحرَّر الكائن حتمًا دون جامع قمامة.",
          "Count reaches zero and the value frees deterministically, no garbage collector.",
        ],
        nodeIndex: 1,
        payload: "count = 0",
      },
    ],
  }),
  "rust/rust-lifetimes": ix({
    title: [
      "الأعمار تمنع المرجع الميت (Lifetimes)",
      "Lifetimes prevent dangling references",
    ],
    intro: [
      "المترجم يثبت أن كل مرجع (reference) لا يعيش أطول من البيانات التي يشير إليها؛ العمر ('a) اسم لهذه العلاقة.",
      "The compiler proves no reference outlives the data it points to; a lifetime ('a) names that relationship.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "owner",
        label: ["المالك (Owner)", "Owner"],
        role: ["البيانات نفسها", "The data itself"],
        detail: [
          "String مالكة تعيش في نطاقها؛ موتها بنهاية النطاق يحرر ذاكرتها.",
          "An owning String lives in its scope; dying at scope end frees its memory.",
        ],
        examples: ['let s = String::from("hi");'],
        hue: 210,
      },
      {
        id: "borrow",
        label: ["الاقتراض (Borrow)", "Borrow"],
        role: ["مرجع مؤقت", "Temporary reference"],
        detail: [
          "let r = &s يقترض قراءةً دون نقل ملكية، ما دام s حيًا.",
          "let r = &s borrows for reading without moving ownership, while s lives.",
        ],
        examples: ["let r = &s;"],
        hue: 160,
      },
      {
        id: "dangle",
        label: ["المرجع الميت (Dangling)", "Dangling reference"],
        role: ["خطر ممنوع", "Forbidden danger"],
        detail: [
          "مرجع يعيش بعد مالكه يشير لذاكرة محررة؛ Rust يرفضه وقت الترجمة لا وقت التشغيل.",
          "A reference outliving its owner points to freed memory; Rust rejects it at compile time, not runtime.",
        ],
        examples: ["error[E0597]"],
        hue: 35,
      },
      {
        id: "annotation",
        label: ["وسم العمر ('a)", "Lifetime annotation"],
        role: ["علاقة معلنة", "Declared relationship"],
        detail: [
          "حين تعيد دالة مرجعًا، يربط 'a عمر الناتج بعمر المدخل حتى يتحقق المترجم من كل استدعاء.",
          "When a function returns a reference, 'a ties output lifetime to input so the compiler checks every call.",
        ],
        examples: ["fn first<'a>(x: &'a str) -> &'a str"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: ["1 · مالك يولد", "1 · Owner born"],
        body: [
          "String تولد في نطاقها مالكة لذاكرتها.",
          "A String is born in its scope owning its memory.",
        ],
        nodeIndex: 0,
        payload: "String",
      },
      {
        title: ["2 · اقتراض آمن", "2 · Safe borrow"],
        body: [
          "مرجع يقرأ منها وهي حية: كل شيء سليم.",
          "A reference reads from it while it lives: all sound.",
        ],
        nodeIndex: 1,
        payload: "&s",
      },
      {
        title: ["3 · محاولة هروب", "3 · Escape attempt"],
        body: [
          "إعادة مرجع لمتغير محلي من دالة: المترجم يرفض فورًا.",
          "Returning a reference to a local from a function: compiler refuses at once.",
        ],
        nodeIndex: 2,
        payload: "E0597",
      },
      {
        title: ["4 · علاقة معلنة", "4 · Declared relationship"],
        body: [
          "وسم 'a يوضح أن الناتج يعيش بعمر المدخل فيقبل المترجم.",
          "The 'a annotation states the output lives as long as the input, and the compiler accepts.",
        ],
        nodeIndex: 3,
        payload: "'a",
      },
    ],
  }),
  "cybersecurity-foundations/threat-actors-attack-surface": ix({
    title: ["مسار هجوم ودفاعه (XSS & SQLi)", "Attack path and its defence"],
    intro: [
      "حقن SQL وXSS وجهان لفكرة واحدة: بيانات مستخدم تُعامل كأوامر. الدفاع أن تبقى البيانات بيانات دائمًا.",
      "SQL injection and XSS are one idea twice: user data treated as commands. The defence keeps data as data, always.",
    ],
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: ["مدخل المهاجم (Input)", "Attacker input"],
        role: ["نص يبدو بريئًا", "Innocent-looking text"],
        detail: [
          "المهاجم يكتب في حقل عادي نصًا يحمل بنية أمر: علامة اقتباس وشرط، أو وسم سكربت.",
          "The attacker types command-shaped text into an ordinary field: a quote and condition, or a script tag.",
        ],
        examples: ["' OR '1'='1", "<script>…"],
        hue: 35,
      },
      {
        id: "sqli",
        label: ["حقن SQL (SQL Injection)", "SQL injection"],
        role: ["الاستعلام ينكسر", "Query breaks open"],
        detail: [
          "إن دُمج المدخل نصيًا في الاستعلام صار جزءًا من منطق SQL فيعيد كل الصفوف أو يعدّلها.",
          "If input is glued into the query text it becomes SQL logic, returning or modifying every row.",
        ],
        examples: ["WHERE name = '' OR '1'='1'"],
        hue: 210,
      },
      {
        id: "xss",
        label: ["XSS", "XSS"],
        role: ["الصفحة تنفذ المدخل", "Page executes input"],
        detail: [
          "إن عُرض المدخل في الصفحة دون ترميز صار كودًا يعمل في متصفح الضحية بجلسته.",
          "If input renders into the page unencoded it becomes code running in the victim's browser with their session.",
        ],
        examples: ["innerHTML = input"],
        hue: 280,
      },
      {
        id: "defense",
        label: ["الدفاع (Defense)", "Defense"],
        role: ["بيانات تبقى بيانات", "Data stays data"],
        detail: [
          "استعلامات مهيأة (parameterized) تفصل الكود عن البيانات، وترميز المخرجات (output encoding) يعرض النص نصًا لا كودًا.",
          "Parameterized queries separate code from data, and output encoding renders text as text, not code.",
        ],
        examples: ["WHERE name = ?", "textContent"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: ["1 · المدخل الخبيث", "1 · Malicious input"],
        body: [
          "نص مصمم ليكسر حدود البيانات ويدخل منطقة الأوامر.",
          "Text crafted to break the data boundary into command territory.",
        ],
        nodeIndex: 0,
        payload: "' OR '1'='1",
      },
      {
        title: ["2 · قاعدة البيانات تُخدع", "2 · Database fooled"],
        body: [
          "الاستعلام المدمج نصيًا ينفذ شرط المهاجم فيسرب الصفوف.",
          "The glued query executes the attacker's condition and leaks rows.",
        ],
        nodeIndex: 1,
        payload: "SQLi",
      },
      {
        title: ["3 · المتصفح يُخدع", "3 · Browser fooled"],
        body: [
          "المدخل غير المرمّز يعمل سكربتًا في جلسة الضحية.",
          "Unencoded input runs as script in the victim's session.",
        ],
        nodeIndex: 2,
        payload: "XSS",
      },
      {
        title: ["4 · الدفاع الصحيح", "4 · Proper defence"],
        body: [
          "معاملات مهيأة وترميز مخرجات: المدخل نفسه يصبح نصًا عاجزًا.",
          "Parameterized queries and output encoding: the same input becomes inert text.",
        ],
        nodeIndex: 3,
        payload: "? + encoding",
      },
    ],
  }),
};
