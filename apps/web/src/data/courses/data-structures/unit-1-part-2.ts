import type { CourseLesson } from "@/data/course-types";

export const dataStructuresUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "linked-lists-nodes",
    titleAr:
      "القوائم المرتبطة والعقد: سلسلة أسهم لا رفّ (Linked Lists and Nodes)",
    titleEn: "Linked lists and nodes: a chain of arrows, not a shelf",
    summaryAr:
      "القائمة المرتبطة (Linked List) عقد (Nodes) متفرقة في الذاكرة، كل عقدة تحمل قيمة وسهمًا للتالية. ستفهم الصنف (Class) والكائن (Object) وNone، وتبني أول سلسلة وتمشي عليها.",
    summaryEn:
      "A linked list is nodes scattered in memory, each holding a value and an arrow to the next. You will understand class, object, and None, build your first chain, and walk it.",
    duration: "90 دقيقة",
    source: "https://algs4.cs.princeton.edu/13stacks/",
    prerequisitesAr: [
      "الدرس السابق: المصفوفات الديناميكية: كيف تكبر قائمة Python؟ (Dynamic Arrays: How a Python List Grows).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Dynamic arrays: how a Python list grows.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف العقدة والسهم والرأس وNone.",
      "شرح الصنف كقالب والكائن كنسخة منه.",
      "بناء سلسلة من ثلاث عقد وربطها.",
      "المشي (Traversal) على السلسلة حتى None.",
      "مقارنة الوصول بالفهرس بين مصفوفة وقائمة مرتبطة.",
    ],
    objectivesEn: [
      "Define node, arrow, head, and None.",
      "Explain class as a mold and object as its instance.",
      "Build and link a chain of three nodes.",
      "Traverse the chain until None.",
      "Compare index access between array and linked list.",
    ],
    explanationAr: [
      "المصفوفة رفّ متجاور؛ القائمة المرتبطة (Linked List) كنز متفرق: كل عنصر في عقدة (Node) تحمل قيمته وسهمًا (Reference) لعقدة تالية أينما كانت في الذاكرة. لا خانات مرقمة ولا تجاور؛ الترتيب تصنعه الأسهم وحدها. أول عقدة نسميها الرأس (Head)، وآخر عقدة سهمها None وتعني «لا شيء بعدي».",
      "لبناء عقدة نحتاج قالبًا: الصنف (Class) قالب يصف شكل الكائنات، والكائن (Object) نسخة حقيقية من القالب. قالب «عقدة» يقول: كل عقدة لها value وnext. ودالة __init__ تعمل لحظة صنع الكائن لتجهيز قيمه، وself تعني «هذا الكائن نفسه». لا تخف من الرموز؛ سنقرأها سطرًا سطرًا.",
      "قوة السلسلة أن الإدراج والحذف عند موضع معلوم تغيير أسهم فقط، بلا إزاحة جيران. ضعفها الوصول: لا قفز للعنصر رقم 5000؛ تمشي من الرأس عقدة عقدة O(n). ولا ذاكرة مؤقتة صديقة لأن العقد متفرقة. هي مقايضة معكوسة للمصفوفة تمامًا.",
      "أين تعيش القوائم المرتبطة؟ داخل هياكل أخرى: سلاسل جدول التجزئة، وقوائم مجاورة الرسوم البيانية، وقوائم التراجع، وأنظمة الملفات قديمًا. فهمها مفتاح فهم الأسهم والمراجع في كل البرمجة، حتى لو استعملت قوائم Python الجاهزة يوميًا.",
    ],
    explanationEn: [
      "An array is an adjacent shelf; a linked list is scattered treasure: each element sits in a node holding its value and an arrow (reference) to the next node wherever it lives in memory. No numbered slots, no adjacency; arrows alone make the order. The first node is the head, and the last node's arrow is None, meaning “nothing after me”.",
      "To build a node we need a mold: a class describes the shape of objects, and an object is a real instance of the mold. The “node” mold says: every node has value and next. The __init__ function runs the moment an object is created to set its values, and self means “this very object”. Fear not the symbols; we read them line by line.",
      "The chain's strength: insertion and deletion at a known position change only arrows, shifting no neighbors. Its weakness is access: no jumping to element 5000; you walk from the head node by node, O(n). And no cache friendliness, since nodes are scattered. It is the array's exact opposite trade-off.",
      "Where do linked lists live? Inside other structures: hash table chains, graph adjacency lists, undo lists, and old file systems. Understanding them is the key to arrows and references across all programming, even if daily you use Python's ready lists.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عقدتان وسهم (Start here: two nodes and an arrow)",
          en: "Start here: an easy example first—two nodes and an arrow",
        },
        paragraphs: {
          ar: [
            "نصنع قالب عقدة، ثم عقدتين ونربط الأولى بالثانية ونقرأ قيمة الثانية عبر السهم.",
            "شرح سطرًا سطرًا: (1) class Node تعرّف قالبًا اسمه Node؛ النقطتان : تعنيان «يأتي تعريف مزاح بعدي». (2) def تعرّف دالة، و__init__ دالة التجهيز عند الصنع، وself الكائن نفسه، وvalue القيمة الممررة. (3) self.value = value تحفظ القيمة داخل الكائن. (4) self.next = None سهم فارغ افتراضيًا. (5) first عقدة قيمتها milk. (6) second عقدة bread. (7) سهم first يشير إلى second؛ الآن سلسلة من عقدتين. (8) first.next.value تعني: اتبع سهم first ثم اقرأ value، فتظهر bread.",
          ],
          en: [
            "We make a node mold, then two nodes, link the first to the second, and read the second's value through the arrow.",
            "Line by line: (1) class Node defines a mold named Node; the colon means “an indented definition follows”. (2) def defines a function; __init__ is the setup function at creation, self is the object itself, value the passed value. (3) self.value = value stores the value inside the object. (4) self.next = None is an empty arrow by default. (5) first is a node valued milk. (6) second is a bread node. (7) first's arrow points to second; now a two-node chain. (8) first.next.value means follow first's arrow then read value, showing bread.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nfirst = Node("milk")\nsecond = Node("bread")\nfirst.next = second\nprint(first.next.value)',
          explanation: {
            ar: "قالب عقدة وعقدتان مربوطتان بسهم.",
            en: "A node mold and two nodes linked by an arrow.",
          },
          expectedOutput: "bread",
        },
        table: {
          title: {
            ar: "قرار: مصفوفة أم قائمة مرتبطة؟ (Decision: array or linked list?)",
            en: "Decision: array or linked list?",
          },
          headers: {
            ar: ["الحاجة", "الأنسب", "لماذا"],
            en: ["Need", "Best fit", "Why"],
          },
          rows: [
            {
              cellsAr: ["قراءة بفهرس كثيرًا", "مصفوفة", "O(1) قفز مباشر"],
              cellsEn: ["Frequent index reads", "Array", "O(1) direct jump"],
            },
            {
              cellsAr: ["إدراج عند موضع معلوم", "مرتبطة", "تغيير أسهم فقط"],
              cellsEn: [
                "Insert at known position",
                "Linked list",
                "Arrow changes only",
              ],
            },
            {
              cellsAr: ["مرور متتالٍ سريع", "مصفوفة", "تجاور وذاكرة مؤقتة"],
              cellsEn: [
                "Fast sequential traversal",
                "Array",
                "Adjacency and cache",
              ],
            },
            {
              cellsAr: ["نمو بلا نسخ كلي", "مرتبطة", "عقدة جديدة وسهم"],
              cellsEn: [
                "Growth without full copy",
                "Linked list",
                "New node and arrow",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم الأسهم",
            en: "Tip: draw the arrows",
          },
          body: {
            ar: "كل عقدة صندوقان: قيمة وسهم. ارسمها قبل كتابة أي عملية؛ أخطاء الأسهم تُرى بالعين ولا تُخمن.",
            en: "Each node is two boxes: value and arrow. Draw them before coding any operation; arrow errors are seen, not guessed.",
          },
        },
      },
      {
        title: {
          ar: "المشي على السلسلة (Walking the chain)",
          en: "Walking the chain",
        },
        paragraphs: {
          ar: [
            "ثلاث عقد مربوطة، نمشي من الرأس متبعين الأسهم حتى None ونعرض كل قيمة.",
            "شرح سطرًا سطرًا: (1-4) قالب العقدة كما قبل. (5) head رأس السلسلة بقيمة a. (6) سهم الرأس لعقدة b جديدة. (7) سهم b لعقدة c؛ لاحظ head.next هي b نفسها. (8) current مؤشر مشي يبدأ عند الرأس. (9) while تكرر ما دام current ليس None؛ is not تعني «ليس هو». (10) نعرض قيمة العقدة الحالية. (11) نتقدم خطوة: current تصبح العقدة التالية. عند c سهمها None فتنتهي الحلقة بعد عرضها.",
          ],
          en: [
            "Three linked nodes; we walk from the head following arrows until None, showing each value.",
            "Line by line: (1-4) The node mold as before. (5) head is the chain head valued a. (6) Head's arrow to a new b node. (7) b's arrow to a c node; note head.next is b itself. (8) current is a walking pointer starting at head. (9) while repeats while current is not None; is not means “is not”. (10) Show the current node's value. (11) Step forward: current becomes the next node. At c, whose arrow is None, the loop ends after showing it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("a")\nhead.next = Node("b")\nhead.next.next = Node("c")\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next',
          explanation: {
            ar: "مشي كامل من الرأس حتى None.",
            en: "Full walk from head to None.",
          },
          expectedOutput: "a\nb\nc",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: فقدان الرأس فقدان السلسلة",
            en: "Warning: losing the head loses the chain",
          },
          body: {
            ar: "إن أعدت تعيين head دون حفظه، لا طريق لبقية العقد. الرأس عنوان السلسلة الوحيد؛ عامله كعنوان بيتك.",
            en: "If you reassign head without saving it, there is no path to the rest. The head is the chain's only address; treat it like your home address.",
          },
        },
      },
      {
        title: {
          ar: "البحث في سلسلة (Searching a chain)",
          en: "Searching a chain",
        },
        paragraphs: {
          ar: [
            "البحث مشي مع مقارنة: نعدّ الخطوات حتى نجد القيمة أو نصل None.",
            "شرح سطرًا سطرًا: (1-4) القالب. (5-7) سلسلة ثلاث قيم. (8) المطلوب. (9) مؤشر عند الرأس. (10) عدّاد خطوات. (11) كرّر ما دام المؤشر موجودًا. (12) زد العدّاد. (13) إن تساوت قيمة العقدة والمطلوب اعرض الخطوات. (14) break توقف. (15) وإلا تقدّم للعقدة التالية. البحث هنا O(n) في أسوأ حالة كالمصفوفة غير المرتبة، لكن بلا قفز أصلًا.",
          ],
          en: [
            "Search is walking with comparison: count steps until the value is found or None is reached.",
            "Line by line: (1-4) The mold. (5-7) A three-value chain. (8) The target. (9) Pointer at head. (10) Step counter. (11) Repeat while the pointer exists. (12) Increment the counter. (13) If the node's value equals the target, show steps. (14) break stops. (15) Otherwise advance to the next node. Search here is O(n) worst case like an unsorted array, but with no jumping at all.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("milk")\nhead.next = Node("bread")\nhead.next.next = Node("eggs")\ntarget = "eggs"\ncurrent = head\nsteps = 0\nwhile current is not None:\n    steps += 1\n    if current.value == target:\n        print("found in", steps)\n        break\n    current = current.next',
          explanation: {
            ar: "بحث خطي بمشي الأسهم.",
            en: "Linear search by walking arrows.",
          },
          expectedOutput: "found in 3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الذاكرة الإضافية",
            en: "Note: extra memory",
          },
          body: {
            ar: "كل عقدة تحمل سهمًا إضافيًا فوق قيمتها؛ مليون عقدة تعني مليون سهم ذاكرة. المقايضة ثمن مرونة الأسهم.",
            en: "Each node carries an extra arrow beyond its value; a million nodes mean a million arrows of memory. That is the price of arrow flexibility.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان تحديث سهم",
          en: "Mistake: forgetting to update an arrow",
        },
        body: {
          ar: "ربط عقدة جديدة دون وصل سهمها بالتالية يقطع بقية السلسلة. ارسم قبل وبعد كل عملية.",
          en: "Linking a new node without connecting its arrow to the next cuts off the rest. Draw before and after every operation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دورة لا نهائية",
          en: "Mistake: an infinite cycle",
        },
        body: {
          ar: "سهم يشير لعقدة سابقة يصنع حلقة لا تصل None أبدًا، والمشي لا ينتهي. تحقق من اتجاه الأسهم دائمًا للأمام.",
          en: "An arrow pointing to an earlier node makes a loop never reaching None; the walk never ends. Always verify arrows point forward.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين العقدة وقيمتها",
          en: "Mistake: confusing node with its value",
        },
        body: {
          ar: "current عقدة، وcurrent.value قيمتها. مقارنة عقدة بنص مباشرة لا تعطي ما تتوقع.",
          en: "current is a node; current.value is its value. Comparing a node directly to text does not do what you expect.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سلسلة أرقام ومجموعها",
          en: "Exercise: a number chain and its sum",
        },
        prompt: {
          ar: "ابنِ سلسلة 10 ثم 20 ثم 30 وامشِ عليها جامعًا القيم واعرض المجموع.",
          en: "Build a chain 10, 20, 30, walk it summing values, and show the total.",
        },
        requirements: {
          ar: ["عدّاد مجموع يبدأ صفرًا."],
          en: ["A sum counter starting at zero."],
        },
        hint: {
          ar: "اجمع current.value قبل التقدم.",
          en: "Add current.value before advancing.",
        },
        solution: {
          language: "python",
          code: "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node(10)\nhead.next = Node(20)\nhead.next.next = Node(30)\ntotal = 0\ncurrent = head\nwhile current is not None:\n    total += current.value\n    current = current.next\nprint(total)",
          explanation: {
            ar: "مشي وجمع على سلسلة.",
            en: "Walk and sum over a chain.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طول السلسلة",
          en: "Exercise: chain length",
        },
        prompt: {
          ar: "عدّ عقد سلسلة من أربع قيم بمشي وعدّاد دون len جاهزة.",
          en: "Count nodes in a four-value chain by walking with a counter, without ready len.",
        },
        requirements: {
          ar: ["زد العدّاد كل عقدة."],
          en: ["Increment per node."],
        },
        hint: {
          ar: "الطول عدد مرات دوران الحلقة.",
          en: "Length is how many times the loop runs.",
        },
        solution: {
          language: "python",
          code: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("a")\nhead.next = Node("b")\nhead.next.next = Node("c")\nhead.next.next.next = Node("d")\ncount = 0\ncurrent = head\nwhile current is not None:\n    count += 1\n    current = current.next\nprint(count)',
          explanation: {
            ar: "عدّ العقد بالمشي.",
            en: "Counting nodes by walking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العقدة قيمة وسهم، والرأس بداية السلسلة، وNone نهايتها.",
      "الصنف قالب والكائن نسخة، وself هو الكائن نفسه.",
      "الوصول في المرتبطة مشي O(n) بلا قفز.",
      "الإدراج عند موضع معلوم تغيير أسهم بلا إزاحة.",
      "فقدان الرأس أو دورة أسهم يدمران السلسلة.",
    ],
    takeawaysEn: [
      "A node is value plus arrow; head starts the chain, None ends it.",
      "A class is a mold, an object an instance, self the object itself.",
      "Linked access walks O(n) with no jumping.",
      "Insertion at a known position changes arrows, shifting nothing.",
      "Losing the head or an arrow cycle destroys the chain.",
    ],
    glossary: [
      {
        term: "Node",
        definition: {
          ar: "عقدة: قيمة وسهم للتالية.",
          en: "Value plus arrow to next.",
        },
      },
      {
        term: "Head",
        definition: {
          ar: "رأس: أول عقدة وعنوان السلسلة.",
          en: "First node and chain address.",
        },
      },
      {
        term: "Class",
        definition: {
          ar: "صنف: قالب شكل الكائنات.",
          en: "A mold for object shape.",
        },
      },
      {
        term: "Object",
        definition: {
          ar: "كائن: نسخة حقيقية من قالب.",
          en: "A real instance of a mold.",
        },
      },
      {
        term: "None",
        definition: {
          ar: "لا شيء: سهم فارغ ونهاية سلسلة.",
          en: "Nothing: empty arrow, chain end.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — linked list walk\nclass Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("milk")\nhead.next = Node("bread")\nhead.next.next = Node("eggs")\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next',
    quiz: [
      {
        questionAr: "ما الذي تحمله كل عقدة في قائمة مرتبطة مفردة؟",
        questionEn: "What does each node in a singly linked list hold?",
        optionsAr: ["قيمة وسهم للتالية", "قيمة وفهرس", "قيمتين", "سعة وحجم"],
        optionsEn: [
          "Value and arrow to next",
          "Value and index",
          "Two values",
          "Capacity and size",
        ],
        answer: 0,
        explanationAr: "قيمة وسهم واحد للأمام.",
        explanationEn: "A value and one forward arrow.",
      },
      {
        questionAr: "الوصول للعنصر رقم 5000 في قائمة مرتبطة؟",
        questionEn: "Accessing element 5000 in a linked list?",
        optionsAr: ["O(1) قفز", "مشي من الرأس O(n)", "O(log n)", "مستحيل"],
        optionsEn: [
          "O(1) jump",
          "Walk from head, O(n)",
          "O(log n)",
          "Impossible",
        ],
        answer: 1,
        explanationAr: "لا فهارس؛ الأسهم طريقك الوحيد.",
        explanationEn: "No indexes; arrows are your only path.",
      },
      {
        questionAr: "ماذا يعني سهم آخر عقدة = None؟",
        questionEn: "What does the last node's arrow = None mean?",
        optionsAr: ["خطأ", "سهم مخفي", "لا عقدة بعدها؛ نهاية السلسلة", "دورة"],
        optionsEn: [
          "An error",
          "A hidden arrow",
          "No node after it; chain end",
          "A cycle",
        ],
        answer: 2,
        explanationAr: "None علامة النهاية المتفق عليها.",
        explanationEn: "None is the agreed end marker.",
      },
      {
        questionAr: "في __init__ ما self؟",
        questionEn: "In __init__, what is self?",
        optionsAr: [
          "اسم الصنف",
          "القيمة الممررة",
          "دالة الطباعة",
          "الكائن نفسه الجاري تجهيزه",
        ],
        optionsEn: [
          "The class name",
          "The passed value",
          "The print function",
          "The very object being set up",
        ],
        answer: 3,
        explanationAr: "self إشارة الكائن لنفسه لحفظ قيمه.",
        explanationEn:
          "self is the object's reference to itself for storing its values.",
      },
    ],
  },
  {
    slug: "linked-list-operations",
    titleAr:
      "عمليات القائمة المرتبطة: إدراج وحذف وعكس (Linked List Operations: Insert, Delete, Reverse)",
    titleEn: "Linked list operations: insert, delete, and reverse",
    summaryAr:
      "نتقن تغيير الأسهم بأمان: إدراج في المقدمة والمنتصف، حذف بالقيمة، عكس السلسلة بثلاثة مؤشرات، والقائمة المزدوجة (Doubly) بسهمين. القاعدة الذهبية: احفظ التالي قبل قطع أي سهم.",
    summaryEn:
      "We master safe arrow surgery: insert at front and middle, delete by value, reverse with three pointers, and the doubly linked list with two arrows. Golden rule: save the next before cutting any arrow.",
    duration: "95 دقيقة",
    source: "https://algs4.cs.princeton.edu/13stacks/",
    prerequisitesAr: [
      "الدرس السابق: القوائم المرتبطة والعقد: سلسلة أسهم لا رفّ (Linked Lists and Nodes).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Linked lists and nodes: a chain of arrows, not a shelf.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "إدراج عقدة في المقدمة بتغيير سهمين.",
      "إدراج وحذف في المنتصف بمؤشر سابق.",
      "عكس سلسلة بثلاثة مؤشرات دون فقدان عقد.",
      "شرح القائمة المزدوجة والحارس (Sentinel).",
      "تقدير كلف كل عملية بدقة.",
    ],
    objectivesEn: [
      "Insert a node at the front by changing two arrows.",
      "Insert and delete in the middle with a previous pointer.",
      "Reverse a chain with three pointers losing no nodes.",
      "Explain doubly linked lists and sentinels.",
      "Estimate each operation's cost precisely.",
    ],
    explanationAr: [
      "الإدراج في مقدمة سلسلة أجمل عملياتها: عقدة جديدة سهمها للرأس القديم، ثم الرأس يصبح هي. خطوتان O(1) مهما طالت السلسلة، مقابل إزاحة مصفوفة كاملة. لهذا الهياكل التي تضيف في المقدمة دائمًا تحب القوائم المرتبطة.",
      "الإدراج في المنتصف يحتاج الوصول للموضع أولًا بالمشي O(n)، ثم تغيير سهمين O(1). والحذف بالقيمة يحتاج مؤشرًا للعقدة السابقة (Previous) لأن سهمها هو ما يتجاوز المحذوفة. في قائمة مفردة لا سهم للخلف، فنتتبع السابق أثناء المشي.",
      "عكس السلسلة (Reverse) تمرين أسهم كلاسيكي: ثلاثة مؤشرات — سابق وحالي وتالٍ. نحفظ التالي قبل قلب سهم الحالي للسابق، ثم نتقدم. نسيان حفظ التالي يقطع بقية السلسلة للأبد. هذا الدرس مصغر لمهارة جراحة المؤشرات في كل هياكل لاحقة.",
      "القائمة المزدوجة (Doubly Linked List) تضيف سهمًا للسابق في كل عقدة: مشي باتجاهين وحذف بلا تتبع سابق، مقابل ذاكرة وتعقيد تحديث سهمين. والعقدة الحارسة (Sentinel) عقدة وهمية ثابتة في المقدمة تلغي حالات خاصة كالسلسلة الفارغة. مكتبة Python الجاهزة deque مبنية على كتل مزدوجة الربط تقريبًا.",
    ],
    explanationEn: [
      "Front insertion is the chain's prettiest operation: a new node whose arrow points to the old head, then head becomes it. Two steps, O(1) however long the chain, versus shifting a whole array. Structures always adding at the front love linked lists.",
      "Middle insertion first walks to the position, O(n), then changes two arrows, O(1). Deleting by value needs a pointer to the previous node because its arrow bypasses the deleted one. A singly linked list has no backward arrow, so we track previous while walking.",
      "Reversing a chain is the classic arrow exercise: three pointers—previous, current, next. Save next before flipping current's arrow to previous, then advance. Forgetting to save next cuts off the rest forever. This lesson miniaturizes pointer surgery for all later structures.",
      "A doubly linked list adds a previous arrow per node: two-way walking and deletion without tracking previous, against memory and two-arrow update complexity. A sentinel is a fixed dummy node at the front eliminating special cases like the empty chain. Python's ready deque is built roughly on doubly linked blocks.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — إدراج في المقدمة (Start here: front insertion)",
          en: "Start here: an easy example first—front insertion",
        },
        paragraphs: {
          ar: [
            "سلسلة من عقدتين، ندرج عقدة جديدة قبل الرأس ونمشي لنرى الترتيب الجديد.",
            "شرح سطرًا سطرًا: (1-4) قالب العقدة. (5) رأس bread. (6) سهمه إلى eggs. (7) عقدة جديدة milk. (8) سهم الجديدة للرأس القديم bread؛ الآن milk قبل bread. (9) الرأس يصبح milk رسميًا. الترتيب مهم: لو عيّنت الرأس قبل وصل سهم الجديدة لفقدت bread وeggs. (10-13) مشي وعرض كما تعلمنا.",
          ],
          en: [
            "A two-node chain; we insert a new node before the head and walk to see the new order.",
            "Line by line: (1-4) The node mold. (5) Head bread. (6) Its arrow to eggs. (7) A new milk node. (8) The new node's arrow to old head bread; now milk precedes bread. (9) Head officially becomes milk. Order matters: assigning head before linking the new arrow would lose bread and eggs. (10-13) Walk and display as learned.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("bread")\nhead.next = Node("eggs")\nnew_node = Node("milk")\nnew_node.next = head\nhead = new_node\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next',
          explanation: {
            ar: "إدراج مقدمة بسهمين وترتيب آمن.",
            en: "Front insertion with two arrows in safe order.",
          },
          expectedOutput: "milk\nbread\neggs",
        },
        table: {
          title: {
            ar: "قرار: كلفة عمليات المرتبطة (Decision: linked operation costs)",
            en: "Decision: linked operation costs",
          },
          headers: {
            ar: ["العملية", "الكلفة", "شرطها"],
            en: ["Operation", "Cost", "Condition"],
          },
          rows: [
            {
              cellsAr: ["إدراج مقدمة", "O(1)", "رأس معلوم"],
              cellsEn: ["Front insert", "O(1)", "Head known"],
            },
            {
              cellsAr: ["إدراج منتصف", "O(n) مشي + O(1) أسهم", "وصول للموضع"],
              cellsEn: [
                "Middle insert",
                "O(n) walk + O(1) arrows",
                "Reach position",
              ],
            },
            {
              cellsAr: ["حذف بقيمة", "O(n)", "تتبع سابق"],
              cellsEn: ["Delete by value", "O(n)", "Track previous"],
            },
            {
              cellsAr: ["قراءة بفهرس", "O(n)", "مشي من الرأس"],
              cellsEn: ["Index read", "O(n)", "Walk from head"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احفظ قبل أن تقطع",
            en: "Tip: save before you cut",
          },
          body: {
            ar: "قبل تغيير أي سهم، اسأل: هل أحتاج هدفه القديم؟ إن نعم احفظه في متغير أولًا. هذه القاعدة تنقذ كل جراحات الأسهم.",
            en: "Before changing any arrow, ask: do I need its old target? If yes, save it in a variable first. This rule rescues all arrow surgery.",
          },
        },
      },
      {
        title: {
          ar: "حذف عقدة بالقيمة (Deleting a node by value)",
          en: "Deleting a node by value",
        },
        paragraphs: {
          ar: [
            "نحذف bread من المنتصف: سهم سابقتها milk يتجاوزها إلى eggs مباشرة.",
            "شرح سطرًا سطرًا: (1-4) القالب. (5-7) سلسلة milk-bread-eggs. (8) previous يبدأ عند الرأس milk لأن المحذوفة بعدها. (9) سهم milk يصبح سهم bread نفسه أي eggs؛ bread خرجت من السلسلة وستُنسى. (10-13) مشي وعرض: milk ثم eggs. في حذف عام نمشي باحثين عن سابق المحذوفة، ونتعامل مع حذف الرأس حالة خاصة بتقديم الرأس.",
          ],
          en: [
            "We delete bread from the middle: its predecessor milk's arrow bypasses it straight to eggs.",
            "Line by line: (1-4) The mold. (5-7) Chain milk-bread-eggs. (8) previous starts at head milk because the deleted node follows it. (9) milk's arrow becomes bread's own arrow, i.e. eggs; bread leaves the chain and will be forgotten. (10-13) Walk and display: milk then eggs. In general deletion we walk seeking the deleted node's predecessor, handling head deletion specially by advancing head.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("milk")\nhead.next = Node("bread")\nhead.next.next = Node("eggs")\nprevious = head\nprevious.next = previous.next.next\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next',
          explanation: {
            ar: "حذف بتجاوز سهم السابق للمحذوفة.",
            en: "Deletion by predecessor arrow bypass.",
          },
          expectedOutput: "milk\neggs",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: حذف الرأس حالة خاصة",
            en: "Warning: head deletion is special",
          },
          body: {
            ar: "لا سابق للرأس؛ الحذف يكون head = head.next. الحارس الوهمي يلغي هذه الحالة الخاصة في التصاميم الناضجة.",
            en: "The head has no predecessor; deletion is head = head.next. A sentinel dummy eliminates this special case in mature designs.",
          },
        },
      },
      {
        title: {
          ar: "عكس السلسلة بثلاثة مؤشرات (Reversing with three pointers)",
          en: "Reversing with three pointers",
        },
        paragraphs: {
          ar: [
            "نقلب اتجاه كل سهم: a-b-c تصبح c-b-a، بمؤشرات سابق وحالي وتالٍ محفوظ.",
            "شرح سطرًا سطرًا: (1-4) القالب. (5-7) سلسلة a-b-c. (8) previous يبدأ None لأنه لا سابق للأولى بعد العكس. (9) current عند الرأس. (10) كرّر ما دام current موجودًا. (11) next_node يحفظ التالي قبل قطع السهم — الخطوة المنقذة. (12) سهم current ينقلب إلى previous. (13) previous يتقدم إلى current. (14) current يتقدم إلى المحفوظ. (15) بعد الحلقة previous هو الرأس الجديد c. (16-19) مشي وعرض معكوسًا.",
          ],
          en: [
            "We flip every arrow's direction: a-b-c becomes c-b-a, with previous, current, and saved next pointers.",
            "Line by line: (1-4) The mold. (5-7) Chain a-b-c. (8) previous starts None since the first has no predecessor after reversal. (9) current at head. (10) Repeat while current exists. (11) next_node saves the next before cutting the arrow—the rescuing step. (12) current's arrow flips to previous. (13) previous advances to current. (14) current advances to the saved node. (15) After the loop previous is the new head c. (16-19) Walk and display reversed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("a")\nhead.next = Node("b")\nhead.next.next = Node("c")\nprevious = None\ncurrent = head\nwhile current is not None:\n    next_node = current.next\n    current.next = previous\n    previous = current\n    current = next_node\nhead = previous\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next',
          explanation: {
            ar: "عكس كامل بلا فقدان أي عقدة.",
            en: "Full reversal losing no nodes.",
          },
          expectedOutput: "c\nb\na",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المزدوجة والحارس",
            en: "Note: doubly and sentinel",
          },
          body: {
            ar: "سهم سابق إضافي يسهّل الحذف والمشي عكسيًا، وحارس وهمي يوحد الحالات. ادفع ذاكرة وتعقيدًا مقابل راحة عمليات.",
            en: "An extra previous arrow eases deletion and backward walking; a sentinel dummy unifies cases. Pay memory and complexity for operational comfort.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قطع سهم قبل حفظ هدفه",
          en: "Mistake: cutting an arrow before saving its target",
        },
        body: {
          ar: "تفقد بقية السلسلة فورًا. احفظ التالي في متغير قبل أي إعادة توجيه.",
          en: "You lose the rest of the chain instantly. Save next in a variable before any redirection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان تحديث الرأس",
          en: "Mistake: forgetting to update head",
        },
        body: {
          ar: "إدراج مقدمة دون head = new يجعل الجديدة يتيمة لا يصلها أحد.",
          en: "Front insertion without head = new orphans the new node; nobody reaches it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظنّ إدراج المنتصف O(1) كليًا",
          en: "Mistake: thinking middle insertion is wholly O(1)",
        },
        body: {
          ar: "تغيير الأسهم O(1) لكن الوصول للموضع مشي O(n). الكلفة الكلية مجموع الاثنين.",
          en: "Arrow changes are O(1) but reaching the position walks O(n). Total cost sums both.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إدراج في النهاية بمشي",
          en: "Exercise: append by walking",
        },
        prompt: {
          ar: "سلسلة a-b، امشِ حتى الأخيرة واربط c بعدها واعرض الكل.",
          en: "Chain a-b; walk to the last, link c after it, show all.",
        },
        requirements: {
          ar: ["توقف عند عقدة سهمها None."],
          en: ["Stop at the node whose arrow is None."],
        },
        hint: {
          ar: "شرط التوقف current.next is None.",
          en: "Stop condition: current.next is None.",
        },
        solution: {
          language: "python",
          code: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("a")\nhead.next = Node("b")\ncurrent = head\nwhile current.next is not None:\n    current = current.next\ncurrent.next = Node("c")\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next',
          explanation: {
            ar: "إلحاق بنهاية سلسلة بالمشي.",
            en: "Appending to a chain end by walking.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حذف الرأس",
          en: "Exercise: delete the head",
        },
        prompt: {
          ar: "سلسلة x-y-z احذف رأسها واعرض الباقي.",
          en: "Chain x-y-z; delete its head and show the rest.",
        },
        requirements: {
          ar: ["head = head.next."],
          en: ["head = head.next."],
        },
        hint: {
          ar: "الرأس الجديد كان الثاني.",
          en: "The new head was the second.",
        },
        solution: {
          language: "python",
          code: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("x")\nhead.next = Node("y")\nhead.next.next = Node("z")\nhead = head.next\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next',
          explanation: {
            ar: "تقديم الرأس يحذف الأول.",
            en: "Advancing head deletes the first.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إدراج المقدمة O(1) بسهمين وبترتيب آمن.",
      "الحذف تجاوز بسهم السابق، والرأس حالة خاصة.",
      "العكس ثلاثة مؤشرات وحفظ التالي قبل القلب.",
      "الوصول للمنتصف مشي O(n) ولو الأسهم O(1).",
      "المزدوجة والحارس راحة مقابل ذاكرة وتعقيد.",
    ],
    takeawaysEn: [
      "Front insertion is O(1) with two arrows in safe order.",
      "Deletion bypasses via predecessor arrow; head is special.",
      "Reversal: three pointers, save next before flipping.",
      "Reaching the middle walks O(n) even if arrows are O(1).",
      "Doubly and sentinel trade memory/complexity for comfort.",
    ],
    glossary: [
      {
        term: "Previous pointer",
        definition: {
          ar: "مؤشر سابق: عقدة قبل الحالية.",
          en: "The node before the current.",
        },
      },
      {
        term: "Reverse",
        definition: {
          ar: "عكس: قلب اتجاه كل الأسهم.",
          en: "Flipping every arrow's direction.",
        },
      },
      {
        term: "Doubly linked list",
        definition: {
          ar: "قائمة مزدوجة: سهم أمامي وخلفي.",
          en: "Forward and backward arrows.",
        },
      },
      {
        term: "Sentinel",
        definition: {
          ar: "حارس: عقدة وهمية تلغي حالات خاصة.",
          en: "Dummy node eliminating special cases.",
        },
      },
      {
        term: "Pointer surgery",
        definition: {
          ar: "جراحة مؤشرات: إعادة توجيه أسهم بأمان.",
          en: "Safely redirecting arrows.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — linked list insert and delete\nclass Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\nhead = Node("bread")\nhead.next = Node("eggs")\nnew_node = Node("milk")\nnew_node.next = head\nhead = new_node\nhead.next = head.next.next\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next',
    quiz: [
      {
        questionAr: "إدراج في مقدمة سلسلة مليون عقدة: الكلفة؟",
        questionEn: "Front insertion into a million-node chain: cost?",
        optionsAr: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
        optionsEn: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
        answer: 1,
        explanationAr: "سهم جديد ورأس جديد فقط.",
        explanationEn: "Just a new arrow and new head.",
      },
      {
        questionAr: "في العكس، لماذا نحفظ next_node أولًا؟",
        questionEn: "In reversal, why save next_node first?",
        optionsAr: [
          "للتجميل",
          "لتقليل الذاكرة",
          "لأن قلب السهم يقطع الطريق للبقية",
          "لترتيب القيم",
        ],
        optionsEn: [
          "For style",
          "To save memory",
          "Because flipping the arrow cuts the path to the rest",
          "To sort values",
        ],
        answer: 2,
        explanationAr: "بلا حفظ نفقد بقية السلسلة.",
        explanationEn: "Without saving, we lose the rest of the chain.",
      },
      {
        questionAr: "حذف قيمة من منتصف مفردة يحتاج؟",
        questionEn: "Deleting a value from a singly linked middle needs?",
        optionsAr: ["فهرسها", "سعة إضافية", "ترتيبًا", "مؤشر سابقتها"],
        optionsEn: [
          "Its index",
          "Extra capacity",
          "Sortedness",
          "A pointer to its predecessor",
        ],
        answer: 3,
        explanationAr: "سهم السابقة يتجاوز المحذوفة.",
        explanationEn: "The predecessor's arrow bypasses the deleted node.",
      },
      {
        questionAr: "فائدة العقدة الحارسة؟",
        questionEn: "The sentinel node's benefit?",
        optionsAr: [
          "إلغاء حالات خاصة كالفراغ وحذف الرأس",
          "تسريع البحث",
          "تقليل العقد",
          "ترتيب تلقائي",
        ],
        optionsEn: [
          "Eliminating special cases like empty and head deletion",
          "Faster search",
          "Fewer nodes",
          "Automatic sorting",
        ],
        answer: 0,
        explanationAr: "توحيد منطق العمليات.",
        explanationEn: "It unifies operation logic.",
      },
    ],
  },
  {
    slug: "stacks-lifo",
    titleAr: "المكدسات: آخر ما يدخل أول ما يخرج (Stacks: Last In, First Out)",
    titleEn: "Stacks: last in, first out",
    summaryAr:
      "المكدس (Stack) كومة أطباق: تضيف وتأخذ من القمة فقط — دفع (Push) وسحب (Pop) ونظر (Peek). ستستعمله في التراجع ومطابقة الأقواس وتتبع الاستدعاءات.",
    summaryEn:
      "A stack is a pile of plates: add and take only from the top—push, pop, and peek. You will use it for undo, bracket matching, and call tracing.",
    duration: "85 دقيقة",
    source: "https://algs4.cs.princeton.edu/13stacks/",
    prerequisitesAr: [
      "الدرس السابق: عمليات القائمة المرتبطة: إدراج وحذف وعكس (Linked List Operations: Insert, Delete, Reverse).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Linked list operations: insert, delete, and reverse.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف LIFO وعمليات push وpop وpeek.",
      "تنفيذ مكدس بقائمة Python وفحص فراغه.",
      "بناء تراجع (Undo) بسيط بمكدس.",
      "مطابقة أقواس بمكدس وتشخيص أخطائها.",
      "ربط المكدس باستدعاءات الدوال والتكرار لاحقًا.",
    ],
    objectivesEn: [
      "Define LIFO and push, pop, peek.",
      "Implement a stack with a Python list and check emptiness.",
      "Build simple undo with a stack.",
      "Match brackets with a stack and diagnose errors.",
      "Connect stacks to function calls and later recursion.",
    ],
    explanationAr: [
      "كومة أطباق: تضع طبقًا فوق الكومة وتأخذ من فوقها؛ آخر طبق وضعته أول ما تأخذه. هذا مبدأ LIFO: Last In, First Out — آخر داخل أول خارج. المكدس (Stack) هيكل يقيد الوصول بالقمة (Top) فقط، وهذا التقييد نفسه قوته: عملياته كلها O(1) وسلوكه متوقع.",
      "عملياته ثلاث: Push دفع عنصر على القمة، وPop سحب عنصر القمة وإرجاعه، وPeek النظر للقمة دون سحب. في Python قائمة عادية تكفي: append دفع، وpop() بلا فهرس تسحب الأخير، و[-1] نظر. النهاية هي القمة لأن الإضافة والحذف هناك O(1)، لا البداية المكلفة إزاحة.",
      "أشهر استعمالاته: زر التراجع يحفظ الإجراءات ويسحب آخرها، ومتصفح الويب زر الرجوع، ومطابقة الأقواس في المحررات: قوس يفتح يُدفع، وقوس يغلق يجب أن يطابق قمة المكدس. وأعمقها مكدس الاستدعاءات (Call Stack): كل دالة تنادي أخرى تُدفع إطارها وتُسحب عند عودتها — أساس فهم التكرار لاحقًا.",
      "المكدس نوع مجرد (Abstract Data Type): وعد بسلوك LIFO، وتحقيقه قائمة أو قائمة مرتبطة. اختيار التحقيق تفصيل؛ الوعد هو المهم. هذا الفصل بين الوعد والتحقيق فكرة سترافقنا: طابور وأولوية وخريطة كلها وعود بتحقيقات متعددة.",
    ],
    explanationEn: [
      "A pile of plates: you place a plate on top and take from the top; the last plate placed is the first taken. This is LIFO: Last In, First Out. A stack restricts access to the top only, and that restriction is its strength: all operations O(1) and behavior predictable.",
      "Its operations are three: push an element onto the top, pop the top element off returning it, and peek at the top without removing. In Python a plain list suffices: append pushes, pop() with no index removes the last, [-1] peeks. The end is the top because adding and removing there are O(1), unlike the shift-costly start.",
      "Its famous uses: Undo stores actions and pops the last; the browser Back button; bracket matching in editors: an opening bracket pushes, a closing one must match the stack top. Deepest is the call stack: each function calling another pushes its frame, popped on return—the basis for understanding recursion later.",
      "A stack is an abstract data type: a promise of LIFO behavior, implemented by a list or linked list. Implementation is detail; the promise matters. This promise-versus-implementation split accompanies us: queue, priority, and map are all promises with multiple implementations.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — كومة أطباق (Start here: a pile of plates)",
          en: "Start here: an easy example first—a pile of plates",
        },
        paragraphs: {
          ar: [
            "ندفع ثلاثة أطباق ثم نسحب واحدًا وننظر للقمة. لاحظ أن المسحوب آخر مدفوع.",
            "شرح سطرًا سطرًا: (1) stack قائمة فارغة. (2) append تدفع plate1. (3) append تدفع plate2 فوقها. (4) append تدفع plate3 قمة جديدة. (5) pop تسحب القمة plate3 وتعرضها. (6) stack[-1] تنظر للقمة الحالية plate2 دون سحب. جرّب pop ثانية وستخرج plate2.",
          ],
          en: [
            "We push three plates, pop one, and peek at the top. Note the popped is the last pushed.",
            "Line by line: (1) stack is an empty list. (2) append pushes plate1. (3) append pushes plate2 above it. (4) append pushes plate3, the new top. (5) pop removes top plate3 and shows it. (6) stack[-1] peeks at current top plate2 without removing. Try another pop and plate2 comes out.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stack = []\nstack.append("plate1")\nstack.append("plate2")\nstack.append("plate3")\nprint(stack.pop())\nprint(stack[-1])',
          explanation: {
            ar: "دفع وسحب ونظر على قمة مكدس.",
            en: "Push, pop, and peek on a stack top.",
          },
          expectedOutput: "plate3\nplate2",
        },
        table: {
          title: {
            ar: "قرار: أين قمة المكدس في قائمة؟ (Decision: where is the stack top in a list?)",
            en: "Decision: where is the stack top in a list?",
          },
          headers: {
            ar: ["الموضع", "كلفة دفع وسحب", "الحكم"],
            en: ["Position", "Push/pop cost", "Verdict"],
          },
          rows: [
            {
              cellsAr: ["نهاية القائمة", "O(1)", "القمة الصحيحة"],
              cellsEn: ["List end", "O(1)", "The right top"],
            },
            {
              cellsAr: ["بداية القائمة", "O(n) إزاحة", "قمة مكلفة"],
              cellsEn: ["List start", "O(n) shifting", "Costly top"],
            },
            {
              cellsAr: ["رأس مرتبطة", "O(1)", "تحقيق بديل سليم"],
              cellsEn: [
                "Linked head",
                "O(1)",
                "Valid alternative implementation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افحص الفراغ قبل السحب",
            en: "Tip: check emptiness before popping",
          },
          body: {
            ar: "pop على مكدس فارغ خطأ. اسأل if stack: قبل السحب، واجعل الفراغ حالة متوقعة لا مفاجأة.",
            en: "pop on an empty stack errors. Ask if stack: before popping; make emptiness expected, not a surprise.",
          },
        },
      },
      {
        title: {
          ar: "تراجع بسيط بمكدس (Simple undo with a stack)",
          en: "Simple undo with a stack",
        },
        paragraphs: {
          ar: [
            "كل إجراء يُدفع، والتراجع يسحب آخر إجراء ويلغيه. هكذا يعمل محرر نصوص مصغرًا.",
            "شرح سطرًا سطرًا: (1) history مكدس إجراءات فارغ. (2) دفع كتابة hello. (3) دفع كتابة world. (4) دفع حذف حرف. (5) pop تسحب آخر إجراء وهو الحذف وتعرضه كتراجع. (6) نعرض ما تبقى في التاريخ. تراجع ثانٍ سيسحب كتابة world؛ الترتيب عكسي دائمًا.",
          ],
          en: [
            "Each action pushes; undo pops the last action and reverses it. This is a text editor in miniature.",
            "Line by line: (1) history is an empty action stack. (2) Push typing hello. (3) Push typing world. (4) Push deleting a character. (5) pop removes the last action, the deletion, showing it as undone. (6) Show what remains in history. A second undo pops typing world; order is always reverse.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'history = []\nhistory.append("type hello")\nhistory.append("type world")\nhistory.append("delete char")\nprint("undo:", history.pop())\nprint("history:", history)',
          explanation: {
            ar: "تراجع يسحب آخر إجراء أولًا.",
            en: "Undo pops the last action first.",
          },
          expectedOutput:
            "undo: delete char\nhistory: ['type hello', 'type world']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: مكدس بلا حد ينمو",
            en: "Warning: an unbounded stack grows",
          },
          body: {
            ar: "تاريخ تراجع لا نهائي يأكل الذاكرة. التطبيقات الحقيقية تحدّ العمق أو تحفظ فروقًا لا نسخًا كاملة.",
            en: "Infinite undo history eats memory. Real apps cap depth or store differences, not full copies.",
          },
        },
      },
      {
        title: {
          ar: "مطابقة الأقواس (Bracket matching)",
          en: "Bracket matching",
        },
        paragraphs: {
          ar: [
            "نص فيه أقواس: كل فتح يُدفع، وكل إغلاق يجب أن يطابق القمة. في النهاية مكدس فارغ يعني توازنًا.",
            "شرح سطرًا سطرًا: (1) نص للفحص. (2) مكدس فارغ. (3) ok علم يبدأ True أي سليم حتى الآن. (4) for تمر على كل حرف في text. (5) if الحرف قوس فتح ادفعه؛ in تعني «موجود ضمن». (6) الدفع. (7) elif الحرف قوس إغلاق. (8) إن كان المكدس فارغًا أو قمته لا تطابق الإغلاق فالعلم False؛ قاموس صغير يربط الإغلاق بفتحه. (9) وإلا اسحب الفتح المطابق. (10) اعرض النتيجة: سليم ومكدس فارغ معًا.",
          ],
          en: [
            "Text with brackets: each opening pushes, each closing must match the top. An empty stack at the end means balance.",
            "Line by line: (1) Text to check. (2) Empty stack. (3) ok flag starts True, sound so far. (4) for visits each character in text. (5) if the character is an opening bracket, push it; in means “contained in”. (6) The push. (7) elif the character is a closing bracket. (8) If the stack is empty or its top mismatches the closing, flag False; a small dictionary maps closing to opening. (9) Else pop the matching opening. (10) Show result: sound and empty stack together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'text = "a(b[c]d)e"\nstack = []\nok = True\nfor ch in text:\n    if ch in "([":\n        stack.append(ch)\n    elif ch in ")]":\n        if not stack or stack[-1] != {")": "(", "]": "["}[ch]:\n            ok = False\n        else:\n            stack.pop()\nprint("balanced:", ok and not stack)',
          explanation: {
            ar: "مكدس يتحقق من توازن الأقواس.",
            en: "A stack verifies bracket balance.",
          },
          expectedOutput: "balanced: True",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مكدس الاستدعاءات",
            en: "Note: the call stack",
          },
          body: {
            ar: "كل استدعاء دالة إطار يُدفع وعودتها تسحبه. فيض المكدس (Stack Overflow) يعني استدعاءات بلا عودة كتكرار لا نهائي.",
            en: "Each function call pushes a frame; its return pops it. Stack overflow means calls without return, like infinite recursion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سحب من فارغ",
          en: "Mistake: popping an empty stack",
        },
        body: {
          ar: "افحص if stack قبل pop وpeek؛ الفراغ حالة طبيعية في مطابقة وتراجع.",
          en: "Check if stack before pop and peek; emptiness is normal in matching and undo.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قمة في بداية قائمة",
          en: "Mistake: top at list start",
        },
        body: {
          ar: "pop(0) وinsert(0) إزاحة O(n). القمة نهاية القائمة دائمًا.",
          en: "pop(0) and insert(0) shift O(n). The top is always the list end.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استعمال مكدس لترتيب وصول",
          en: "Mistake: using a stack for arrival order",
        },
        body: {
          ar: "من يحتاج الأقدم أولًا يحتاج طابورًا لا مكدسًا؛ LIFO يعكس الترتيب عمدًا.",
          en: "Whoever needs oldest first needs a queue, not a stack; LIFO deliberately reverses order.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عكس كلمة بمكدس",
          en: "Exercise: reverse a word with a stack",
        },
        prompt: {
          ar: "ادفع حروف Sanad ثم اسحبها كلها واجمعها في نص معكوس.",
          en: "Push the letters of Sanad, pop them all, and join into reversed text.",
        },
        requirements: {
          ar: ["اجمع المسحوب في قائمة ثم join."],
          en: ["Collect popped letters in a list, then join."],
        },
        hint: {
          ar: "السحب يعكس ترتيب الدفع.",
          en: "Popping reverses push order.",
        },
        solution: {
          language: "python",
          code: 'stack = []\nfor ch in "Sanad":\n    stack.append(ch)\nreversed_letters = []\nwhile stack:\n    reversed_letters.append(stack.pop())\nprint("".join(reversed_letters))',
          explanation: {
            ar: "عكس بمكدس LIFO.",
            en: "Reversal via LIFO stack.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: آلة حاسبة لاحقة بسيطة",
          en: "Exercise: simple postfix calculator",
        },
        prompt: {
          ar: "تعبير 3 4 + يعني ادفع 3 و4 ثم اجمع المسحوبين واعرض الناتج.",
          en: "Expression 3 4 + means push 3 and 4, then add the two popped and show the result.",
        },
        requirements: {
          ar: ["اسحب b ثم a واجمع."],
          en: ["Pop b then a and add."],
        },
        hint: {
          ar: "ترتيب السحب عكس الدفع؛ في الطرح يهم.",
          en: "Pop order reverses push; in subtraction it matters.",
        },
        solution: {
          language: "python",
          code: "stack = []\nstack.append(3)\nstack.append(4)\nb = stack.pop()\na = stack.pop()\nprint(a + b)",
          explanation: {
            ar: "حساب لاحق بمكدس.",
            en: "Postfix calculation with a stack.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المكدس LIFO: آخر داخل أول خارج، وصوله بالقمة فقط.",
      "push وpop وpeek كلها O(1) عند نهاية قائمة.",
      "التراجع ومطابقة الأقواس ومكدس الاستدعاءات تطبيقاته.",
      "افحص الفراغ قبل السحب دائمًا.",
      "المكدس وعد سلوك، وتحقيقه قائمة أو مرتبطة.",
    ],
    takeawaysEn: [
      "A stack is LIFO: last in first out, top access only.",
      "push, pop, peek are O(1) at a list end.",
      "Undo, bracket matching, and the call stack are its applications.",
      "Always check emptiness before popping.",
      "A stack is a behavior promise; implementation is list or linked.",
    ],
    glossary: [
      {
        term: "Stack",
        definition: {
          ar: "مكدس: هيكل LIFO بقمة واحدة.",
          en: "LIFO structure with one top.",
        },
      },
      {
        term: "Push / Pop / Peek",
        definition: {
          ar: "دفع وسحب ونظر للقمة.",
          en: "Add, remove, look at top.",
        },
      },
      {
        term: "LIFO",
        definition: {
          ar: "آخر داخل أول خارج.",
          en: "Last in, first out.",
        },
      },
      {
        term: "Call stack",
        definition: {
          ar: "مكدس استدعاءات: إطارات دوال منتظرة.",
          en: "Waiting function frames.",
        },
      },
      {
        term: "Abstract data type",
        definition: {
          ar: "نوع مجرد: وعد سلوك بلا تحقيق محدد.",
          en: "Behavior promise without fixed implementation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — stack undo demo\nhistory = []\nfor action in ["type hello", "type world", "delete char"]:\n    history.append(action)\nprint("undo:", history.pop())\nprint("top now:", history[-1])\nprint("remaining:", len(history))',
    quiz: [
      {
        questionAr: "دفعت a ثم b ثم c وسحبت مرتين: المسحوب؟",
        questionEn: "Pushed a, b, c and popped twice: what came out?",
        optionsAr: ["a ثم b", "b ثم c", "c ثم b", "a ثم c"],
        optionsEn: ["a then b", "b then c", "c then b", "a then c"],
        answer: 2,
        explanationAr: "آخر داخل أول خارج.",
        explanationEn: "Last in, first out.",
      },
      {
        questionAr: "لماذا قمة المكدس نهاية القائمة لا بدايتها؟",
        questionEn: "Why is the stack top the list end, not start?",
        optionsAr: [
          "عادة فقط",
          "النهاية أكبر",
          "Python يفرض",
          "إضافة وحذف النهاية O(1) والبداية إزاحة",
        ],
        optionsEn: [
          "Mere habit",
          "The end is bigger",
          "Python forces it",
          "End add/remove are O(1); start shifts",
        ],
        answer: 3,
        explanationAr: "كلفة العمليات تقرر الموضع.",
        explanationEn: "Operation cost decides the position.",
      },
      {
        questionAr: "في مطابقة أقواس، إغلاق ومكدس فارغ يعني؟",
        questionEn:
          "In bracket matching, a closing bracket with empty stack means?",
        optionsAr: [
          "إغلاق بلا فتح مقابل: خطأ",
          "توازن",
          "بداية جديدة",
          "تجاهل",
        ],
        optionsEn: [
          "Closing without matching opening: error",
          "Balance",
          "A fresh start",
          "Ignore it",
        ],
        answer: 0,
        explanationAr: "لا فتح ينتظر هذا الإغلاق.",
        explanationEn: "No opening awaits this closing.",
      },
      {
        questionAr: "زر الرجوع في المتصفح هيكله الطبيعي؟",
        questionEn: "The browser Back button's natural structure?",
        optionsAr: ["طابور", "مكدس", "شجرة", "رسم بياني"],
        optionsEn: ["Queue", "Stack", "Tree", "Graph"],
        answer: 1,
        explanationAr: "آخر صفحة زرتها أول ما تعود إليه.",
        explanationEn: "The last page visited is first returned to.",
      },
    ],
  },
];
