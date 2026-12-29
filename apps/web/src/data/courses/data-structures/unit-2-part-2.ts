import type { CourseLesson } from "@/data/course-types";

export const dataStructuresUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "tree-traversals-recursion",
    titleAr:
      "مرور الأشجار والتكرار الذاتي: زيارة كل عقدة بترتيب (Tree Traversals and Recursion)",
    titleEn: "Tree traversals and recursion: visiting every node in order",
    summaryAr:
      "المرور (Traversal) زيارة كل عقدة مرة بترتيب محدد: قبل الأبناء أو بينهم أو بعدهم أو مستوى مستوى. والتكرار الذاتي (Recursion) دالة تنادي نفسها على أجزاء أصغر حتى حالة أساس (Base Case).",
    summaryEn:
      "Traversal visits every node once in a defined order: before children, between them, after them, or level by level. Recursion is a function calling itself on smaller parts until a base case.",
    duration: "95 دقيقة",
    source: "https://algs4.cs.princeton.edu/32bst/",
    prerequisitesAr: [
      "الدرس السابق: الأشجار: جذور وأبناء وأوراق، والشجرة الثنائية (Trees: Roots, Children, Leaves, Binary Trees).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Trees: roots, children, leaves, and binary trees.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف التكرار الذاتي وحالة الأساس والتقدم نحوها.",
      "تنفيذ مرور قبل وبين وبعد الأبناء.",
      "تنفيذ مرور مستوى بطابور.",
      "اختيار مرور بحسب المهمة: نسخ أو حذف أو ترتيب.",
      "تشخيص تكرار بلا أساس وفيض مكدس.",
    ],
    objectivesEn: [
      "Define recursion, base case, and progress toward it.",
      "Implement pre-order, in-order, post-order traversals.",
      "Implement level-order traversal with a queue.",
      "Choose traversal by task: copy, delete, or sort.",
      "Diagnose baseless recursion and stack overflow.",
    ],
    explanationAr: [
      "التكرار الذاتي (Recursion) دالة تنادي نفسها على مشكلة أصغر: عدّ تنازلي من 3 ينادي عدًّا من 2 حتى 0. شرطاه: حالة أساس (Base Case) توقف النداء، وتقدم نحوها كل مرة. بلا أساس نداءات لا تنتهي حتى فيض مكدس الاستدعاءات. الشجرة بطبيعتها تكرارية: كل ابن جذر شجرة فرعية أصغر.",
      "مرور العمق (Depth-First) ينزل فرعًا كاملًا قبل أخيه، وثلاثة ترتيبات بحسب موضع الجذر: قبل الأبناء (Pre-order) جذر ثم يسار ثم يمين، وبينهم (In-order) يسار ثم جذر ثم يمين، وبعدهم (Post-order) يسار ثم يمين ثم جذر. الفرق سطر واحد يتحرك، والنتيجة ترتيب مختلف تمامًا.",
      "مرور المستوى (Level-order / BFS) يزور مستوى كاملًا قبل التالي بطابور FIFO: ادفع الجذر، وكرر أخذ مقدمة ودفع ابنيها. هو بحث العرض الذي سنراه في الرسوم. كلفة كل مرور O(n) زيارة كل عقدة مرة، وذاكرة إضافية عمق الشجرة للتكرار أو عرض المستوى للطابور.",
      "اختيار المرور بالمهمة: نسخ شجرة أو عرض هرمية قبل الأبناء، وحذف مجلد بمحتواه بعد الأبناء، وترتيب قيم شجرة بحث بين الأبناء. السؤال دائمًا: هل أحتاج الجذر قبل أبنائه أم بعدهم؟",
    ],
    explanationEn: [
      "Recursion is a function calling itself on a smaller problem: counting down from 3 calls counting from 2 down to 0. Its two conditions: a base case stopping calls, and progress toward it each time. Without a base, calls never end until call-stack overflow. A tree is naturally recursive: each child roots a smaller subtree.",
      "Depth-first traversal descends a full branch before its sibling, with three orders by root position: pre-order root-left-right, in-order left-root-right, post-order left-right-root. The difference is one moving line; the result is a wholly different order.",
      "Level-order (BFS) visits a whole level before the next using a FIFO queue: enqueue root, repeatedly dequeue front and enqueue its children. It is the breadth search we will see in graphs. Every traversal costs O(n) visiting each node once, with extra memory of tree depth for recursion or level width for the queue.",
      "Choose traversal by task: copying a tree or showing hierarchy is pre-order, deleting a folder with contents is post-order, sorting search-tree values is in-order. The question is always: do I need the root before or after its children?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عدّ تنازلي تكراري (Start here: recursive countdown)",
          en: "Start here: an easy example first—recursive countdown",
        },
        paragraphs: {
          ar: [
            "دالة تنادي نفسها برقم أصغر حتى صفر. هذا أصغر تكرار ذاتي كامل بحالة أساس.",
            "شرح سطرًا سطرًا: (1) دالة countdown تأخذ n. (2) if n == 0 حالة الأساس: وصلنا النهاية. (3) return توقف وتعود بلا نداء جديد. (4) نعرض n الحالي. (5) ننادي الدالة نفسها بـn-1 أصغر؛ تقدم نحو الأساس. النداءات تتكدس في مكدس الاستدعاءات ثم تعود. جرّب حذف سطرَي الأساس ذهنيًا: نداءات سالبة لا تنتهي.",
          ],
          en: [
            "A function calling itself with a smaller number down to zero. The smallest complete recursion with a base case.",
            "Line by line: (1) Function countdown takes n. (2) if n == 0 is the base case: we reached the end. (3) return stops and goes back with no new call. (4) Show current n. (5) Call the same function with n-1, smaller; progress toward base. Calls stack on the call stack then return. Mentally delete the base lines: negative calls never end.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def countdown(n):\n    if n == 0:\n        return\n    print(n)\n    countdown(n - 1)\ncountdown(3)",
          explanation: {
            ar: "تكرار ذاتي بحالة أساس وتقدم.",
            en: "Recursion with base case and progress.",
          },
          expectedOutput: "3\n2\n1",
        },
        table: {
          title: {
            ar: "قرار: أي مرور لأي مهمة؟ (Decision: which traversal for which task?)",
            en: "Decision: which traversal for which task?",
          },
          headers: {
            ar: ["المهمة", "المرور", "لماذا"],
            en: ["Task", "Traversal", "Why"],
          },
          rows: [
            {
              cellsAr: ["نسخ هرمية", "قبل الأبناء", "جذر قبل فروعه"],
              cellsEn: ["Copy hierarchy", "Pre-order", "Root before branches"],
            },
            {
              cellsAr: [
                "قيم مرتبة من بحث",
                "بين الأبناء",
                "يسار أصغر جذر يمين أكبر",
              ],
              cellsEn: [
                "Sorted values from search tree",
                "In-order",
                "Left smaller, root, right larger",
              ],
            },
            {
              cellsAr: ["حذف مجلد بمحتواه", "بعد الأبناء", "أبناء قبل أبيهم"],
              cellsEn: [
                "Delete folder with contents",
                "Post-order",
                "Children before parent",
              ],
            },
            {
              cellsAr: ["أقرب عقدة للجذر", "مستوى بطابور", "مستوى قبل مستوى"],
              cellsEn: [
                "Nearest node to root",
                "Level with queue",
                "Level before level",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأساس أول سطر",
            en: "Tip: base case first line",
          },
          body: {
            ar: "اكتب حالة الأساس قبل منطق التكرار دائمًا؛ هي صمام الأمان الذي يمنع فيض المكدس.",
            en: "Write the base case before recursion logic always; it is the safety valve preventing stack overflow.",
          },
        },
      },
      {
        title: {
          ar: "مرور بين الأبناء على شجرة صغيرة (In-order traversal on a small tree)",
          en: "In-order traversal on a small tree",
        },
        paragraphs: {
          ar: [
            "شجرة 10 يسارها 5 ويمينها 15: مرور بين الأبناء يعرض مرتبًا 5 ثم 10 ثم 15.",
            "شرح سطرًا سطرًا: (1-5) قالب عقدة. (6) دالة مرور تأخذ عقدة. (7) حالة الأساس: عقدة فارغة None تعود فورًا. (8) نادِ المرور على اليسار كاملًا. (9) اعرض قيمة الجذر الحالي. (10) نادِ المرور على اليمين. (11-13) بناء الشجرة. (14) بدء المرور من الجذر. نقل سطر العرض قبل اليسار يجعله قبل الأبناء، وبعد اليمين يجعله بعدهم.",
          ],
          en: [
            "Tree 10 with left 5 and right 15: in-order shows sorted 5, 10, 15.",
            "Line by line: (1-5) Node mold. (6) Traversal function taking a node. (7) Base case: empty None node returns immediately. (8) Call traversal on the whole left. (9) Show current root value. (10) Call traversal on right. (11-13) Build the tree. (14) Start traversal at root. Moving the show line before left makes pre-order; after right makes post-order.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\ndef inorder(node):\n    if node is None:\n        return\n    inorder(node.left)\n    print(node.value)\n    inorder(node.right)\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\ninorder(root)",
          explanation: {
            ar: "مرور بين الأبناء يعرض مرتبًا.",
            en: "In-order traversal shows sorted.",
          },
          expectedOutput: "5\n10\n15",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: عمق تكرار الشجرة المنحرفة",
            en: "Warning: skewed-tree recursion depth",
          },
          body: {
            ar: "شجرة سلسلة مليون عقدة تكرارها عمقه مليون فيفيض المكدس. مرور تكراري آمن على متوازنة، وحذر على منحرفة.",
            en: "A million-node chain tree recurses a million deep, overflowing the stack. Recursive traversal is safe on balanced trees, risky on skewed.",
          },
        },
      },
      {
        title: {
          ar: "مرور مستوى بطابور (Level-order with a queue)",
          en: "Level-order with a queue",
        },
        paragraphs: {
          ar: [
            "نزور الجذر ثم ابنيه ثم أحفاده: طابور يحفظ ترتيب المستويات.",
            "شرح سطرًا سطرًا: (1) استيراد deque. (2-6) قالب عقدة. (7-10) شجرة جذر وابنين وحفيد أيسر. (11) طابور يبدأ بالجذر. (12) كرّر ما دام الطابور غير فارغ. (13) خذ مقدمة الطابور عقدة حالية. (14) اعرض قيمتها. (15) إن لها يسار ادفعه خلف الطابور. (16) إن لها يمين ادفعه. ترتيب الدفع يسار ثم يمين يحفظ ترتيب المستوى.",
          ],
          en: [
            "Visit root, then its children, then grandchildren: a queue preserves level order.",
            "Line by line: (1) Import deque. (2-6) Node mold. (7-10) Tree root, two children, left grandchild. (11) Queue starting with root. (12) Repeat while queue non-empty. (13) Take queue front as current node. (14) Show its value. (15) If it has left, enqueue it. (16) If right, enqueue it. Pushing left then right preserves level order.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from collections import deque\nclass Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\nroot.left.left = Node(3)\nqueue = deque([root])\nwhile queue:\n    node = queue.popleft()\n    print(node.value)\n    if node.left:\n        queue.append(node.left)\n    if node.right:\n        queue.append(node.right)",
          explanation: {
            ar: "مرور مستوى بطابور FIFO.",
            en: "Level-order via FIFO queue.",
          },
          expectedOutput: "10\n5\n15\n3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مكدس صريح بديل تكرار",
            en: "Note: explicit stack replaces recursion",
          },
          body: {
            ar: "مرور عمق بلا تكرار يستعمل مكدسًا صريحًا تدفع فيه اليمين قبل اليسار ليخرج اليسار أولًا. مكدس الاستدعاءات يصبح مرئيًا بيدك.",
            en: "Depth traversal without recursion uses an explicit stack pushing right before left so left exits first. The call stack becomes visible in your hand.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكرار بلا حالة أساس",
          en: "Mistake: recursion without base case",
        },
        body: {
          ar: "نداءات لا تنتهي وفيض مكدس. الأساس أول ما تكتب وتختبر.",
          en: "Calls never end; stack overflow. Base case is first written and tested.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لا تقدم نحو الأساس",
          en: "Mistake: no progress toward base",
        },
        body: {
          ar: "نداء بنفس القيمة دوران أبدي ولو وجد أساس. كل نداء أصغر مشكلة.",
          en: "Calling with the same value loops forever even with a base. Each call a smaller problem.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط ترتيبات المرور",
          en: "Mistake: mixing traversal orders",
        },
        body: {
          ar: "موضع سطر الجذر يحدد النوع. سمِّ الدالة باسم ترتيبها واختبر بشجرة معلومة.",
          en: "Root line position defines the type. Name the function by its order and test on a known tree.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مجموع تكراري",
          en: "Exercise: recursive sum",
        },
        prompt: {
          ar: "دالة مجموع أعداد 1 إلى n تكراريًا: أساس صفر، وإلا n + مجموع n-1. اعرض مجموع 4.",
          en: "Recursive sum 1 to n: base zero, else n + sum of n-1. Show sum of 4.",
        },
        requirements: {
          ar: ["return n + total(n - 1)."],
          en: ["return n + total(n - 1)."],
        },
        hint: {
          ar: "كل نداء ينتظر أصغر منه.",
          en: "Each call waits for a smaller one.",
        },
        solution: {
          language: "python",
          code: "def total(n):\n    if n == 0:\n        return 0\n    return n + total(n - 1)\nprint(total(4))",
          explanation: {
            ar: "جمع تكراري بحالة أساس.",
            en: "Recursive summation with base case.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مرور قبل الأبناء",
          en: "Exercise: pre-order traversal",
        },
        prompt: {
          ar: "شجرة 10 و5 و15 اعرضها قبل الأبناء: جذر ثم يسار ثم يمين.",
          en: "Tree 10, 5, 15 shown pre-order: root, left, right.",
        },
        requirements: {
          ar: ["سطر العرض قبل نداء اليسار."],
          en: ["Show line before left call."],
        },
        hint: {
          ar: "الترتيب المتوقع 10 5 15.",
          en: "Expected order 10 5 15.",
        },
        solution: {
          language: "python",
          code: "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\ndef preorder(node):\n    if node is None:\n        return\n    print(node.value)\n    preorder(node.left)\n    preorder(node.right)\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\npreorder(root)",
          explanation: {
            ar: "مرور جذر قبل أبنائه.",
            en: "Root before children traversal.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التكرار نداء ذاتي أصغر حتى حالة أساس توقفه.",
      "قبل وبين وبعد الأبناء فرقها موضع سطر الجذر.",
      "مرور المستوى طابور FIFO مستوى قبل مستوى.",
      "كل مرور O(n) وذاكرته عمق أو عرض مستوى.",
      "اختر المرور بسؤال الجذر قبل أبنائه أم بعدهم.",
    ],
    takeawaysEn: [
      "Recursion is self-call smaller until a base case stops it.",
      "Pre/in/post differ by root line position.",
      "Level-order is a FIFO queue, level before level.",
      "Every traversal is O(n); memory is depth or level width.",
      "Choose by asking root before or after children.",
    ],
    glossary: [
      {
        term: "Recursion",
        definition: {
          ar: "تكرار ذاتي: دالة تنادي نفسها أصغر.",
          en: "Function calling itself smaller.",
        },
      },
      {
        term: "Base case",
        definition: {
          ar: "حالة أساس: شرط إيقاف التكرار.",
          en: "Recursion stopping condition.",
        },
      },
      {
        term: "Traversal",
        definition: {
          ar: "مرور: زيارة كل عقدة مرة بترتيب.",
          en: "Visiting every node once in order.",
        },
      },
      {
        term: "Pre/In/Post-order",
        definition: {
          ar: "قبل وبين وبعد الأبناء بحسب موضع الجذر.",
          en: "Root position relative to children.",
        },
      },
      {
        term: "Level-order",
        definition: {
          ar: "مرور مستوى بطابور FIFO.",
          en: "Level traversal via FIFO queue.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — three traversals, one tree\nclass Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\ndef walk(node, order, out):\n    if node is None:\n        return\n    if order == "pre":\n        out.append(node.value)\n    walk(node.left, order, out)\n    if order == "in":\n        out.append(node.value)\n    walk(node.right, order, out)\n    if order == "post":\n        out.append(node.value)\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\nfor order in ["pre", "in", "post"]:\n    out = []\n    walk(root, order, out)\n    print(order, out)',
    quiz: [
      {
        questionAr: "شرطا تكرار سليم؟",
        questionEn: "Two conditions of sound recursion?",
        optionsAr: [
          "سرعة وذاكرة",
          "ترتيب وفرز",
          "مكدس وطابور",
          "حالة أساس وتقدم نحوها",
        ],
        optionsEn: [
          "Speed and memory",
          "Order and sorting",
          "Stack and queue",
          "Base case and progress toward it",
        ],
        answer: 3,
        explanationAr: "بلا أساس أو تقدم لا انتهاء.",
        explanationEn: "Without base or progress, no ending.",
      },
      {
        questionAr: "مرور يعرض قيم شجرة بحث مرتبة؟",
        questionEn: "Traversal showing search-tree values sorted?",
        optionsAr: ["بين الأبناء", "قبل الأبناء", "بعد الأبناء", "مستوى"],
        optionsEn: ["In-order", "Pre-order", "Post-order", "Level"],
        answer: 0,
        explanationAr: "يسار أصغر ثم جذر ثم يمين أكبر.",
        explanationEn: "Left smaller, root, right larger.",
      },
      {
        questionAr: "حذف مجلد بمحتواه: مرور؟",
        questionEn: "Deleting a folder with contents: traversal?",
        optionsAr: ["قبل الأبناء", "بعد الأبناء", "بين الأبناء", "أي مرور"],
        optionsEn: ["Pre-order", "Post-order", "In-order", "Any"],
        answer: 1,
        explanationAr: "الأبناء يحذفون قبل أبيهم.",
        explanationEn: "Children delete before their parent.",
      },
      {
        questionAr: "مرور المستوى يستعمل هيكل؟",
        questionEn: "Level-order uses which structure?",
        optionsAr: ["مكدس", "مجموعة", "طابور", "كومة"],
        optionsEn: ["Stack", "Set", "Queue", "Heap"],
        answer: 2,
        explanationAr: "FIFO يحفظ ترتيب المستويات.",
        explanationEn: "FIFO preserves level order.",
      },
    ],
  },
  {
    slug: "binary-search-trees",
    titleAr:
      "أشجار البحث الثنائية: قاعدة ترتيب تجعل البحث سريعًا (Binary Search Trees)",
    titleEn: "Binary search trees: an ordering rule that makes search fast",
    summaryAr:
      "شجرة البحث الثنائية (BST) تضيف قاعدة: يسار الجذر أصغر منه ويمينه أكبر، في كل شجرة فرعية. بحث وإدراج وحذف بنزول واحد O(ارتفاع)، ومرور بين الأبناء مرتب.",
    summaryEn:
      "A binary search tree adds a rule: left of a root is smaller, right is larger, in every subtree. Search, insert, and delete in one descent O(height), and in-order is sorted.",
    duration: "95 دقيقة",
    source: "https://algs4.cs.princeton.edu/32bst/",
    prerequisitesAr: [
      "الدرس السابق: مرور الأشجار والتكرار الذاتي: زيارة كل عقدة بترتيب (Tree Traversals and Recursion).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Tree traversals and recursion: visiting every node in order.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "صياغة قاعدة BST على كل شجرة فرعية.",
      "بحث قيمة بنزول يسار/يمين.",
      "إدراج قيمة في موضع ورقة صحيح.",
      "حذف بحالات: ورقة وابن واحد وابنان وخليفة.",
      "ربط الكلفة بالارتفاع وخطر الانحراف.",
    ],
    objectivesEn: [
      "State the BST rule on every subtree.",
      "Search a value by left/right descent.",
      "Insert a value at its correct leaf position.",
      "Delete by cases: leaf, one child, two children with successor.",
      "Connect cost to height and skew danger.",
    ],
    explanationAr: [
      "قاعدة شجرة البحث الثنائية (Binary Search Tree): لكل عقدة، كل قيم يسارها أصغر منها وكل قيم يمينها أكبر منها — لا ابناها المباشران فقط، بل شجرتاها الفرعيتان كاملتين. هذا الثابت (Invariant) يجعل كل مقارنة تستبعد فرعًا كاملًا: أصغر من الجذر؟ الجواب يسارًا حتمًا إن وجد.",
      "البحث نزول واحد: قارن بالجذر، يسارًا أو يمينًا، حتى تجد أو تصل None فالغياب مؤكد. الكلفة O(ارتفاع): متوازنة O(log n)، ومنحرفة سلسلة O(n). الإدراج بحث ينتهي عند فراغ يصبح ورقة جديدة؛ موضع الإدراج يقرره البحث نفسه.",
      "الحذف ثلاث حالات: ورقة تُزال، وابن واحد يحل محل أبيه، وابنان نستبدل القيمة بخليفتها (Successor) أصغر قيمة في اليمين ثم نحذف الخليفة من موضعها الأسهل. الخليفة تحفظ القاعدة لأنها الأقرب قيمة فوق المحذوفة.",
      "تكرارات القيم قرار تصميم: رفض أو عدّاد بالعقدة أو يمين دائمًا باتفاق. ومرور بين الأبناء يعرض مرتبًا دائمًا، وأصغر قيمة أقصى يسار وأكبرها أقصى يمين. BST تجمع بحث قاموس وترتيب مصفوفة مرتبة إن بقيت متوازنة — وذاك درس التالي.",
    ],
    explanationEn: [
      "The BST rule: for every node, all values in its left subtree are smaller and all in its right are larger—not just direct children, whole subtrees. This invariant makes each comparison discard a whole branch: smaller than root? The answer is certainly left, if present.",
      "Search is one descent: compare at root, go left or right, until found or None confirms absence. Cost O(height): balanced O(log n), skewed chain O(n). Insertion is a search ending at an empty spot becoming a new leaf; the search itself decides the position.",
      "Deletion has three cases: a leaf is removed; one child replaces its parent; with two children we replace the value by its successor—the smallest in the right subtree—then delete the successor from its easier spot. The successor preserves the rule as the closest value above the deleted.",
      "Duplicate values are a design decision: reject, counter per node, or always right by convention. In-order always shows sorted; smallest is farthest left, largest farthest right. A BST combines dict search with sorted-array order if it stays balanced—that is the next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بحث بنزول واحد (Start here: search by one descent)",
          en: "Start here: an easy example first—search by one descent",
        },
        paragraphs: {
          ar: [
            "شجرة بحث صغيرة نبحث فيها عن 15: أكبر من الجذر فيمينًا فنجدها بخطوتين.",
            "شرح سطرًا سطرًا: (1-5) قالب عقدة. (6-8) جذر 10 ويسار 5 ويمين 15. (9) المطلوب 15. (10) current عند الجذر. (11) كرّر ما دام موجودًا. (12) إن تساوى المطلوب اعرض وجد. (13) break توقف. (14) elif المطلوب أصغر من الحالية فانزل يسارًا. (15) النزول يسارًا. (16) else أكبر فانزل يمينًا. (17) النزول يمينًا. كل مقارنة تستبعد فرعًا كاملًا.",
          ],
          en: [
            "A small search tree; we seek 15: larger than root so right, found in two steps.",
            "Line by line: (1-5) Node mold. (6-8) Root 10, left 5, right 15. (9) Target 15. (10) current at root. (11) Repeat while present. (12) If equal to target, show found. (13) break stops. (14) elif target smaller than current, descend left. (15) The left descent. (16) else larger, descend right. (17) The right descent. Each comparison discards a whole branch.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\ntarget = 15\ncurrent = root\nwhile current is not None:\n    if current.value == target:\n        print("found", target)\n        break\n    elif target < current.value:\n        current = current.left\n    else:\n        current = current.right',
          explanation: {
            ar: "بحث BST بنزول يسار/يمين.",
            en: "BST search by left/right descent.",
          },
          expectedOutput: "found 15",
        },
        table: {
          title: {
            ar: "قرار: قاموس تجزئة أم BST؟ (Decision: hash dict or BST?)",
            en: "Decision: hash dict or BST?",
          },
          headers: {
            ar: ["الحاجة", "الأنسب", "لماذا"],
            en: ["Need", "Best fit", "Why"],
          },
          rows: [
            {
              cellsAr: ["بحث بمفتاح فقط", "قاموس", "O(1) متوسط"],
              cellsEn: ["Key lookup only", "Dict", "Average O(1)"],
            },
            {
              cellsAr: [
                "بحث وترتيب ونطاق",
                "BST متوازنة",
                "أصغر وأكبر وبين قيمتين",
              ],
              cellsEn: [
                "Lookup, order, range",
                "Balanced BST",
                "Smallest, largest, between",
              ],
            },
            {
              cellsAr: ["أقرب قيمة لهدف", "BST", "نزول مع تتبع أقرب"],
              cellsEn: [
                "Closest value to target",
                "BST",
                "Descent tracking closest",
              ],
            },
            {
              cellsAr: ["ذاكرة مدمجة بسيطة", "قاموس", "بلا أسهم عقد"],
              cellsEn: ["Simple compact memory", "Dict", "No node arrows"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الثابت بعد كل عملية",
            en: "Tip: test the invariant after each operation",
          },
          body: {
            ar: "مرور بين الأبناء يجب أن يكون مرتبًا دائمًا؛ إن اختل الترتيب كسرت عمليةٌ القاعدة. اختبار رخيص يكشف جراحة خاطئة.",
            en: "In-order must always be sorted; if order breaks, an operation broke the rule. A cheap test exposes bad surgery.",
          },
        },
      },
      {
        title: {
          ar: "إدراج تكراري في موضع ورقة (Recursive insertion at a leaf)",
          en: "Recursive insertion at a leaf",
        },
        paragraphs: {
          ar: [
            "ندرج 7 في شجرة 10 و5 و15: أصغر من 10 يسارًا، أكبر من 5 يمينًا، فراغ فتصبح ورقة.",
            "شرح سطرًا سطرًا: (1-5) القالب. (6) دالة إدراج تأخذ عقدة وقيمة وتعيد جذر الشجرة الفرعية. (7) أساس: موضع فارغ. (8) أعد عقدة جديدة هنا. (9) إن القيمة أصغر فأدرج يسارًا وحدّث سهم اليسار بنتيجة النداء. (10) وإلا إن أكبر فأدرج يمينًا وحدّث سهم اليمين. (11) أعد العقدة الحالية لمن نادى. (12-14) بناء شجرة. (15) إدراج 7 وتحديث الجذر. (16) عرض موضعها: يمين 5.",
          ],
          en: [
            "Insert 7 into tree 10, 5, 15: smaller than 10 left, larger than 5 right, empty so it becomes a leaf.",
            "Line by line: (1-5) The mold. (6) Insert function takes node and value, returns subtree root. (7) Base: empty spot. (8) Return a new node here. (9) If value smaller, insert left and update left arrow with call result. (10) Else if larger, insert right and update right arrow. (11) Return current node to caller. (12-14) Build tree. (15) Insert 7 updating root. (16) Show its place: right of 5.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\ndef insert(node, value):\n    if node is None:\n        return Node(value)\n    if value < node.value:\n        node.left = insert(node.left, value)\n    elif value > node.value:\n        node.right = insert(node.right, value)\n    return node\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\nroot = insert(root, 7)\nprint(root.left.right.value)",
          explanation: {
            ar: "إدراج تكراري ينتهي بورقة.",
            en: "Recursive insertion ending at a leaf.",
          },
          expectedOutput: "7",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: إدراج مرتب يصنع سلسلة",
            en: "Warning: sorted insertion makes a chain",
          },
          body: {
            ar: "إدراج 1 ثم 2 ثم 3 تصاعديًا يجعل كل جديد يمينًا: سلسلة ارتفاعها n وبحثها O(n). ترتيب الإدخال يقرر الشكل في BST ساذجة.",
            en: "Inserting 1, 2, 3 ascending sends each new right: a chain of height n, search O(n). Insertion order decides shape in a naive BST.",
          },
        },
      },
      {
        title: {
          ar: "حذف وخليفة وأصغر وأكبر (Deletion, successor, smallest and largest)",
          en: "Deletion, successor, smallest and largest",
        },
        paragraphs: {
          ar: [
            "أصغر قيمة أقصى يسار، وأكبرها أقصى يمين، وخليفة الجذر أصغر يمينه. نعرض الثلاثة على شجرة صغيرة.",
            "شرح سطرًا سطرًا: (1-5) القالب. (6-10) شجرة جذر 10 ويسار 5 ويمين 15 ويسار 15 هو 12. (11) current عند الجذر. (12) انزل يسارًا ما دام يسار موجود. (13) اعرض أصغر قيمة 5. (14) current عند يمين الجذر 15. (15) انزل يسارًا ما دام موجودًا حتى 12. (16) اعرض خليفة الجذر 12؛ حذف الجذر ذي الابنين يستبدل قيمته بها ثم يحذف عقدتها الأسهل.",
          ],
          en: [
            "Smallest is farthest left, largest farthest right, root's successor is smallest of its right. We show all three on a small tree.",
            "Line by line: (1-5) The mold. (6-10) Tree root 10, left 5, right 15, left of 15 is 12. (11) current at root. (12) Descend left while left exists. (13) Show smallest 5. (14) current at root's right 15. (15) Descend left while exists to 12. (16) Show root successor 12; deleting the two-child root replaces its value with it, then deletes its easier node.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\nroot.right.left = Node(12)\ncurrent = root\nwhile current.left is not None:\n    current = current.left\nprint("smallest:", current.value)\ncurrent = root.right\nwhile current.left is not None:\n    current = current.left\nprint("successor of root:", current.value)',
          explanation: {
            ar: "أصغر وخليفة بنزول يساري.",
            en: "Smallest and successor by left descent.",
          },
          expectedOutput: "smallest: 5\nsuccessor of root: 12",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نطاق بين قيمتين",
            en: "Note: range between two values",
          },
          body: {
            ar: "بحث نطاق في BST يتجنب فروعًا خارج الحدود كلها، فيعرض قيمًا بين حدين دون فحص الكل. قاموس التجزئة لا يستطيع هذا.",
            en: "Range search in a BST avoids whole out-of-bound branches, showing values between bounds without checking all. A hash dict cannot do this.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة على الابنين فقط",
          en: "Mistake: rule on direct children only",
        },
        body: {
          ar: "الثابت على الشجرتين الفرعيتين كاملتين؛ حفيد يساري أكبر من الجذر يكسر البحث ولو ابنه المباشر سليمًا.",
          en: "The invariant covers whole subtrees; a left grandchild larger than root breaks search even if the direct child is fine.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إدخال مرتب في BST ساذجة",
          en: "Mistake: sorted insertion into naive BST",
        },
        body: {
          ar: "يصنع سلسلة O(n). اخلط الإدخال أو استعمل متوازنة من الدرس التالي.",
          en: "Makes an O(n) chain. Shuffle insertion or use a balanced tree from the next lesson.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف ابنَين بإزالة مباشرة",
          en: "Mistake: deleting two-child node directly",
        },
        body: {
          ar: "يقطع فرعين. استبدل بالخليفة ثم احذف عقدتها الأسهل.",
          en: "It cuts two branches. Replace by successor, then delete its easier node.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابحث عن غائب",
          en: "Exercise: search for an absent value",
        },
        prompt: {
          ar: "شجرة 10 و5 و15 ابحث عن 7 واعرض not found عند None.",
          en: "Tree 10, 5, 15; search 7 and show not found at None.",
        },
        requirements: {
          ar: ["نزول يسار/يمين حتى فراغ."],
          en: ["Descend left/right until empty."],
        },
        hint: {
          ar: "7 أصغر من 10 وأكبر من 5.",
          en: "7 is smaller than 10, larger than 5.",
        },
        solution: {
          language: "python",
          code: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\ntarget = 7\ncurrent = root\nfound = False\nwhile current is not None:\n    if current.value == target:\n        found = True\n        break\n    elif target < current.value:\n        current = current.left\n    else:\n        current = current.right\nprint("found" if found else "not found")',
          explanation: {
            ar: "غياب مؤكد عند None.",
            en: "Absence confirmed at None.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أكبر قيمة",
          en: "Exercise: largest value",
        },
        prompt: {
          ar: "انزل يمينًا حتى النهاية واعرض أكبر قيمة في شجرة 10 و5 و15 و20.",
          en: "Descend right to the end and show the largest in tree 10, 5, 15, 20.",
        },
        requirements: {
          ar: ["أكبر أقصى يمين."],
          en: ["Largest is farthest right."],
        },
        hint: {
          ar: "شرط التوقف لا يمين.",
          en: "Stop when no right.",
        },
        solution: {
          language: "python",
          code: "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\nroot.right.right = Node(20)\ncurrent = root\nwhile current.right is not None:\n    current = current.right\nprint(current.value)",
          explanation: {
            ar: "أكبر قيمة بنزول يميني.",
            en: "Largest by right descent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قاعدة BST: يسار أصغر ويمين أكبر على كل فرع كامل.",
      "بحث وإدراج وحذف نزول واحد O(ارتفاع).",
      "حذف ابنَين بالخليفة أصغر اليمين.",
      "مرور بين الأبناء مرتب، وأصغر أقصى يسار وأكبر أقصى يمين.",
      "انحراف الشكل يجعلها سلسلة O(n)؛ التوازن ضرورة.",
    ],
    takeawaysEn: [
      "BST rule: left smaller, right larger over whole subtrees.",
      "Search, insert, delete: one descent O(height).",
      "Two-child deletion via successor, smallest of right.",
      "In-order sorted; smallest far left, largest far right.",
      "Skew makes it an O(n) chain; balance is essential.",
    ],
    glossary: [
      {
        term: "Binary search tree",
        definition: {
          ar: "شجرة بحث ثنائية بقاعدة ترتيب فرعية.",
          en: "Binary tree with subtree ordering rule.",
        },
      },
      {
        term: "Invariant",
        definition: {
          ar: "ثابت: قاعدة تصح دائمًا بعد كل عملية.",
          en: "Rule always true after every operation.",
        },
      },
      {
        term: "Successor",
        definition: {
          ar: "خليفة: أصغر قيمة أكبر من عقدة.",
          en: "Smallest value greater than a node.",
        },
      },
      {
        term: "Skewed tree",
        definition: {
          ar: "شجرة منحرفة: سلسلة بارتفاع n.",
          en: "Chain-shaped tree of height n.",
        },
      },
      {
        term: "Range query",
        definition: {
          ar: "استعلام نطاق: قيم بين حدين.",
          en: "Values between two bounds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — BST insert and inorder\nclass Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\ndef insert(node, value):\n    if node is None:\n        return Node(value)\n    if value < node.value:\n        node.left = insert(node.left, value)\n    elif value > node.value:\n        node.right = insert(node.right, value)\n    return node\ndef inorder(node, out):\n    if node is None:\n        return\n    inorder(node.left, out)\n    out.append(node.value)\n    inorder(node.right, out)\nroot = None\nfor value in [10, 5, 15, 3, 7]:\n    root = insert(root, value)\nout = []\ninorder(root, out)\nprint(out)",
    quiz: [
      {
        questionAr: "قيمة 7 في BST جذرها 10: أين تبحث؟",
        questionEn: "Value 7 in a BST rooted 10: where search?",
        optionsAr: ["يسارًا", "يمينًا", "المستوى كله", "لا بحث"],
        optionsEn: ["Left", "Right", "Whole level", "No search"],
        answer: 0,
        explanationAr: "أصغر من الجذر ففي يساره إن وجدت.",
        explanationEn: "Smaller than root, so in its left if present.",
      },
      {
        questionAr: "إدراج تصاعدي 1،2،3 في BST ساذجة يصنع؟",
        questionEn: "Ascending insertion 1,2,3 into naive BST makes?",
        optionsAr: ["متوازنة", "سلسلة يمينية ارتفاعها n", "كومة", "قاموسًا"],
        optionsEn: ["Balanced", "Right chain of height n", "Heap", "Dict"],
        answer: 1,
        explanationAr: "كل جديد أكبر فيذهب يمينًا دائمًا.",
        explanationEn: "Each new is larger, always goes right.",
      },
      {
        questionAr: "حذف عقدة بابنين يستبدل قيمتها بـ؟",
        questionEn: "Deleting a two-child node replaces its value with?",
        optionsAr: [
          "أكبر اليسار فقط دائمًا بلا بديل",
          "الجذر",
          "خليفتها أصغر اليمين",
          "ورقة عشوائية",
        ],
        optionsEn: [
          "Only largest of left, no alternative",
          "The root",
          "Its successor, smallest of right",
          "A random leaf",
        ],
        answer: 2,
        explanationAr: "الخليفة أقرب قيمة فوقها وتحفظ القاعدة.",
        explanationEn: "Successor is closest above and preserves the rule.",
      },
      {
        questionAr: "كلفة بحث BST متوازنة مليون عقدة؟",
        questionEn: "Search cost in a balanced million-node BST?",
        optionsAr: ["O(n)", "O(1)", "O(n²)", "O(log n) نحو 20 مقارنة"],
        optionsEn: ["O(n)", "O(1)", "O(n²)", "O(log n), about 20 comparisons"],
        answer: 3,
        explanationAr: "ارتفاع متوازنة لوغاريتمي.",
        explanationEn: "Balanced height is logarithmic.",
      },
    ],
  },
  {
    slug: "balanced-trees-btrees-tries",
    titleAr:
      "الأشجار المتوازنة وB-tree والتراي: ارتفاع صغير دائمًا (Balanced Trees, B-Trees, and Tries)",
    titleEn: "Balanced trees, B-trees, and tries: always small height",
    summaryAr:
      "التوازن (Balancing) يبقي ارتفاع الشجرة لوغاريتميًا بدورانات (Rotations) في AVL وأحمر-أسود، وB-tree توسع العقد لتناسب القرص، والتراي (Trie) شجرة حروف للبادئات والإكمال التلقائي.",
    summaryEn:
      "Balancing keeps tree height logarithmic via rotations in AVL and red-black trees; B-trees widen nodes to fit disks; a trie is a character tree for prefixes and autocomplete.",
    duration: "95 دقيقة",
    source: "https://algs4.cs.princeton.edu/33balanced/",
    prerequisitesAr: [
      "الدرس السابق: أشجار البحث الثنائية: قاعدة ترتيب تجعل البحث سريعًا (Binary Search Trees).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Binary search trees: an ordering rule that makes search fast.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "شرح الانحراف وضرورة التوازن.",
      "وصف دوران يسار ويمين يحفظ الترتيب.",
      "تمييز AVL صارمة وأحمر-أسود عملية.",
      "شرح B-tree عقدًا واسعة لصفحات القرص.",
      "بناء تراي مصغر وبحث بادئة.",
    ],
    objectivesEn: [
      "Explain skew and the need for balance.",
      "Describe left/right rotations preserving order.",
      "Distinguish strict AVL from practical red-black.",
      "Explain B-tree wide nodes for disk pages.",
      "Build a miniature trie and prefix-search it.",
    ],
    explanationAr: [
      "BST ساذجة تنحرف بإدخال مرتب فتصبح سلسلة. الشجرة المتوازنة (Balanced Tree) تفرض قيد ارتفاع: فرعا كل عقدة متقاربا الارتفاع، فالارتفاع الكلي O(log n) مضمونًا لا أملًا. الثمن إعادة هيكلة صغيرة عند إدراج وحذف يخلان بالقيد.",
      "الدوران (Rotation) إعادة ترتيب محلية لعقدتين وفرع أوسط تحفظ ترتيب بين الأبناء وتغير الارتفاع: دوران يمين يرفع الابن الأيسر جذرًا فرعيًا وينزل الأب يمينه. AVL تدور عند فرق ارتفاع يتجاوز 1: بحث أسرع وتحديث أثقل. أحمر-أسود تسمح بتوازن أرخى بألوان عقد: تحديث أخف وبحث قريب، وهي اختيار مكتبات كثيرة.",
      "B-tree شجرة بحث بعقد واسعة: عقدة تحمل مفاتيح كثيرة وأبناء أكثر، بحجم صفحة قرص (Disk Page). النزول يقرأ صفحة بكل مستوى، وارتفاعها 3 أو 4 لملايين المفاتيح. فهارس قواعد البيانات B-tree أو قريبتها B+tree لأن القرص يقرأ صفحات لا عقدًا مفردة.",
      "التراي (Trie) شجرة حروف: كل عقدة حرف، وطريق من الجذر يهجّي بادئة (Prefix). كلمات تشترك ببادئة تشترك بطريقها. بحث كلمة بطولها لا بعدد الكلمات، وإكمال تلقائي نزول لبادئة ثم جمع ما تحتها. ذاكرته ثمن سرعته، وضغطه بدمج سلاسل وحيدة الابن تراي مضغوط.",
    ],
    explanationEn: [
      "A naive BST skews under sorted insertion into a chain. A balanced tree imposes a height constraint: each node's branches have similar heights, so total height is guaranteed O(log n), not hoped. The price is small restructuring when insertion or deletion breaks the constraint.",
      "A rotation locally rearranges two nodes and a middle branch preserving in-order while changing height: right rotation lifts the left child to subtree root and lowers the parent to its right. AVL rotates when height difference exceeds 1: faster search, heavier update. Red-black allows looser balance via node colors: lighter update, near search, chosen by many libraries.",
      "A B-tree is a search tree with wide nodes: one node holds many keys and more children, sized to a disk page. Descent reads one page per level, height 3 or 4 for millions of keys. Database indexes are B-trees or their B+tree kin because disks read pages, not single nodes.",
      "A trie is a character tree: each node a character, a root path spells a prefix. Words sharing a prefix share its path. Word lookup costs its length, not word count; autocomplete descends to a prefix then collects below. Memory is its speed's price; compressing single-child chains gives a compressed trie.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — انحراف بعيّنة (Start here: skew by example)",
          en: "Start here: an easy example first—skew by example",
        },
        paragraphs: {
          ar: [
            "إدخال مرتب في BST ساذجة يصنع سلسلة يمينية؛ نعرض ارتفاعها مقابل متوازنة بنفس العدد.",
            "شرح سطرًا سطرًا: (1) قائمة قيم مرتبة تصاعديًا. (2) ارتفاع سلسلة يساوي عددها لأن كل عقدة ابن وحيد. (3) نعرضه. (4) متوازنة سبع عقد ارتفاعها 2 أسهمًا تقريبًا؛ نعرض المقارنة. الفرق بين بحث 7 خطوات و3، وعند مليون بين مليون و20.",
          ],
          en: [
            "Sorted insertion into a naive BST makes a right chain; we show its height versus a balanced tree of the same count.",
            "Line by line: (1) Ascending sorted values list. (2) Chain height equals its count since each node has one child. (3) Show it. (4) Balanced seven nodes height about 2 arrows; show comparison. Difference between 7-step and 3-step search, and at a million between a million and 20.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'values = [1, 2, 3, 4, 5, 6, 7]\nchain_height = len(values) - 1\nprint("chain height:", chain_height)\nprint("balanced height:", 2)',
          explanation: {
            ar: "انحراف مقابل توازن بنفس العدد.",
            en: "Skew versus balance at same count.",
          },
          expectedOutput: "chain height: 6\nbalanced height: 2",
        },
        table: {
          title: {
            ar: "قرار: أي شجرة متوازنة؟ (Decision: which balanced tree?)",
            en: "Decision: which balanced tree?",
          },
          headers: {
            ar: ["الشجرة", "قوتها", "موضعها"],
            en: ["Tree", "Strength", "Place"],
          },
          rows: [
            {
              cellsAr: ["AVL", "توازن صارم بحث أسرع", "قراءة كثيرة تحديث قليل"],
              cellsEn: [
                "AVL",
                "Strict balance, faster search",
                "Many reads, few updates",
              ],
            },
            {
              cellsAr: ["أحمر-أسود", "توازن أرخى تحديث أخف", "مكتبات عامة"],
              cellsEn: [
                "Red-black",
                "Looser balance, lighter update",
                "General libraries",
              ],
            },
            {
              cellsAr: ["B-tree", "عقد واسعة صفحات قرص", "فهارس قواعد بيانات"],
              cellsEn: ["B-tree", "Wide nodes, disk pages", "Database indexes"],
            },
            {
              cellsAr: ["تراي", "بادئات وإكمال", "قواميس وبحث فوري"],
              cellsEn: [
                "Trie",
                "Prefixes and completion",
                "Dictionaries, instant search",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لا تنفذ متوازنة بنفسك إنتاجيًا",
            en: "Tip: do not hand-roll balanced trees in production",
          },
          body: {
            ar: "افهم الدوران مفهومًا واستعمل مكتبة مختبرة إنتاجيًا؛ أخطاء حذف متوازنة دقيقة وكثيرة الحالات.",
            en: "Understand rotation conceptually; use a tested library in production. Balanced deletion errors are subtle and case-rich.",
          },
        },
      },
      {
        title: {
          ar: "دوران يمين يحفظ الترتيب (Right rotation preserves order)",
          en: "Right rotation preserves order",
        },
        paragraphs: {
          ar: [
            "سلسلة يسارية 3-2-1 دوران يمين عند 3 يرفع 2 جذرًا ويجعل 1 يساره و3 يمينه: متوازنة ومرتبة.",
            "شرح سطرًا سطرًا: (1-5) قالب عقدة. (6-8) سلسلة يسارية جذر 3 ويساره 2 ويسار 2 هو 1. (9) new_root هو الابن الأيسر 2 المرشح للرفع. (10) يمين 2 الفارغ سيأخذ 3 لاحقًا؛ نحفظ أبًا قديمًا في old_root. (11) يمين الجذر الجديد يصبح الجذر القديم 3. (12) يسار القديم يفرغ لأنه لم يعد له يسار بعد النزول. (13) الجذر يصبح 2. (14) نعرض الجذر وابنيه. مرور بين الأبناء ما زال 1،2،3.",
          ],
          en: [
            "Left chain 3-2-1; right rotation at 3 lifts 2 to root, 1 its left, 3 its right: balanced and ordered.",
            "Line by line: (1-5) Node mold. (6-8) Left chain root 3, left 2, left of 2 is 1. (9) new_root is left child 2 candidate for lifting. (10) 2's empty right will take 3; save old parent in old_root. (11) New root's right becomes old root 3. (12) Old root's left empties, having no left after descending. (13) Root becomes 2. (14) Show root and children. In-order remains 1,2,3.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nroot = Node(3)\nroot.left = Node(2)\nroot.left.left = Node(1)\nnew_root = root.left\nold_root = root\nnew_root.right = old_root\nold_root.left = None\nroot = new_root\nprint(root.value, root.left.value, root.right.value)",
          explanation: {
            ar: "دوران يمين يوازن ويحفظ الترتيب.",
            en: "Right rotation balances, preserving order.",
          },
          expectedOutput: "2 1 3",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: دوران بفرع أوسط",
            en: "Warning: rotation with a middle branch",
          },
          body: {
            ar: "إن كان للابن المرفوع فرع أوسط، ينتقل لأب نازل في الجهة المناسبة لا يُفقد. حفظ الفروع قبل إعادة الوصل قاعدة الأسهم نفسها.",
            en: "If the lifted child has a middle branch, it moves to the descending parent on the proper side, never lost. Saving branches before rewiring is the same arrow rule.",
          },
        },
      },
      {
        title: {
          ar: "تراي مصغر وبحث بادئة (Miniature trie and prefix search)",
          en: "Miniature trie and prefix search",
        },
        paragraphs: {
          ar: [
            "كلمات cat وcar وdog في قاموس متداخل حروف: طريق c-a مشترك، وبحث بادئة ca يصل لعقدتها.",
            "شرح سطرًا سطرًا: (1) trie قاموس متداخل: مفتاح حرف وقيمته قاموس تالٍ، و# علامة نهاية كلمة. (2) node تبدأ عند الجذر. (3) for تمر على حروف البادئة ca. (4) node تنزل لقاموس الحرف التالي. (5) نعرض مفاتيح عقدة البادئة مرتبة: t وr إكمالان ممكنان. إكمال تلقائي يجمع كلمات تحت هذه العقدة.",
          ],
          en: [
            "Words cat, car, dog in nested character dicts: path c-a shared, prefix search ca reaches its node.",
            "Line by line: (1) trie is nested dicts: character key, next dict value, # marks word end. (2) node starts at root. (3) for visits prefix ca characters. (4) node descends to the character's dict. (5) Show prefix node's keys sorted: t and r possible completions. Autocomplete collects words under this node.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'trie = {"c": {"a": {"t": {"#": True}, "r": {"#": True}}}, "d": {"o": {"g": {"#": True}}}}\nnode = trie\nfor ch in "ca":\n    node = node[ch]\nprint(sorted(node))',
          explanation: {
            ar: "نزول بادئة في تراي وإكمالاتها.",
            en: "Trie prefix descent and completions.",
          },
          expectedOutput: "['r', 't']",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: B-tree والقرص",
            en: "Note: B-tree and disk",
          },
          body: {
            ar: "عقدة B-tree بحجم صفحة قرص تعني قراءة واحدة لكل مستوى. ارتفاع 4 يصل لمئات ملايين المفاتيح بأربع قراءات.",
            en: "A B-tree node sized to a disk page means one read per level. Height 4 reaches hundreds of millions of keys in four reads.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: BST ساذجة لبيانات مرتبة",
          en: "Mistake: naive BST for sorted data",
        },
        body: {
          ar: "انحراف O(n) صامت. متوازنة أو خلط إدخال أو بناء من مرتب بمنتصف.",
          en: "Silent O(n) skew. Balanced tree, shuffled insertion, or build from sorted by midpoint.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دوران يفقد فرعًا أوسط",
          en: "Mistake: rotation losing middle branch",
        },
        body: {
          ar: "احفظ الفرع الأوسط ووصّله بالأب النازل قبل قطع الأسهم.",
          en: "Save the middle branch and attach it to the descending parent before cutting arrows.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تراي لبيانات بلا بادئات",
          en: "Mistake: trie for non-prefix data",
        },
        body: {
          ar: "ذاكرة حروف عقد بلا فائدة إن بحثك بالمفتاح الكامل فقط؛ قاموس أخف.",
          en: "Character-node memory wasted if lookup is whole-key only; a dict is lighter.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارتفاع متوازنة تقريبي",
          en: "Exercise: approximate balanced height",
        },
        prompt: {
          ar: "اعرض ارتفاعًا تقريبيًا لمتوازنة بأعداد 7 و15 و31: مستويات كاملة ناقص واحد.",
          en: "Show approximate balanced height for counts 7, 15, 31: full levels minus one.",
        },
        requirements: {
          ar: ["7 مستوياتها 3 وارتفاعها 2."],
          en: ["7 has 3 levels, height 2."],
        },
        hint: {
          ar: "كل مستوى يضاعف السعة.",
          en: "Each level doubles capacity.",
        },
        solution: {
          language: "python",
          code: 'for count, levels in [(7, 3), (15, 4), (31, 5)]:\n    print(count, "height", levels - 1)',
          explanation: {
            ar: "نمو ارتفاع لوغاريتمي.",
            en: "Logarithmic height growth.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بادئة موجودة؟",
          en: "Exercise: does a prefix exist?",
        },
        prompt: {
          ar: "تراي cat وcar: افحص بادئة ca موجودة وcz غائبة بنزول آمن.",
          en: "Trie cat and car: check prefix ca exists and cz absent by safe descent.",
        },
        requirements: {
          ar: ["استعمل get ببديل قاموس فارغ."],
          en: ["Use get with empty-dict fallback."],
        },
        hint: {
          ar: "غياب حرف يعني لا بادئة.",
          en: "A missing character means no prefix.",
        },
        solution: {
          language: "python",
          code: 'trie = {"c": {"a": {"t": {}, "r": {}}}}\ndef has_prefix(prefix):\n    node = trie\n    for ch in prefix:\n        node = node.get(ch)\n        if node is None:\n            return False\n    return True\nprint(has_prefix("ca"))\nprint(has_prefix("cz"))',
          explanation: {
            ar: "فحص بادئة بنزول حروف.",
            en: "Prefix check by character descent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التوازن قيد ارتفاع يضمن O(log n) لا أمل شكل.",
      "الدوران يعيد هيكلة محلية ويحفظ ترتيب بين الأبناء.",
      "AVL صارمة بحثًا وأحمر-أسود أخف تحديثًا.",
      "B-tree عقد واسعة بحجم صفحة لفهارس قرص.",
      "التراي حروف وبادئات وإكمال بطول الكلمة.",
    ],
    takeawaysEn: [
      "Balance is a height constraint guaranteeing O(log n).",
      "Rotation restructures locally, preserving in-order.",
      "AVL strict for search; red-black lighter to update.",
      "B-tree wide page-sized nodes for disk indexes.",
      "Trie: characters, prefixes, completion in word length.",
    ],
    glossary: [
      {
        term: "Balanced tree",
        definition: {
          ar: "شجرة متوازنة: ارتفاع لوغاريتمي مضمون.",
          en: "Guaranteed logarithmic height.",
        },
      },
      {
        term: "Rotation",
        definition: {
          ar: "دوران: إعادة هيكلة محلية تحفظ الترتيب.",
          en: "Local restructuring preserving order.",
        },
      },
      {
        term: "AVL / Red-black",
        definition: {
          ar: "متوازنتان صارمة وأرخى بمقايضات تحديث.",
          en: "Strict and looser balanced trees with update trade-offs.",
        },
      },
      {
        term: "B-tree",
        definition: {
          ar: "شجرة واسعة العقد لصفحات القرص.",
          en: "Wide-node tree for disk pages.",
        },
      },
      {
        term: "Trie",
        definition: {
          ar: "تراي: شجرة حروف للبادئات.",
          en: "Character tree for prefixes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — balanced vs chain heights\nfor count in [7, 15, 31, 1023]:\n    levels = count.bit_length()\n    print(count, "chain height", count - 1, "balanced height", levels - 1)',
    quiz: [
      {
        questionAr: "هدف التوازن الأساسي؟",
        questionEn: "The core goal of balancing?",
        optionsAr: [
          "تقليل العقد",
          "ضمان ارتفاع لوغاريتمي وبحث سريع",
          "ترتيب العرض",
          "حذف الأسهم",
        ],
        optionsEn: [
          "Fewer nodes",
          "Guaranteed logarithmic height and fast search",
          "Display order",
          "Removing arrows",
        ],
        answer: 1,
        explanationAr: "ارتفاع صغير مضمون رغم ترتيب الإدخال.",
        explanationEn: "Small guaranteed height despite insertion order.",
      },
      {
        questionAr: "دوران يحفظ حتمًا؟",
        questionEn: "A rotation necessarily preserves?",
        optionsAr: ["الشكل", "الارتفاع", "ترتيب بين الأبناء", "عدد الأوراق"],
        optionsEn: ["Shape", "Height", "In-order sequence", "Leaf count"],
        answer: 2,
        explanationAr: "يعيد الهيكلة دون كسر قاعدة البحث.",
        explanationEn: "It restructures without breaking the search rule.",
      },
      {
        questionAr: "فهارس قواعد بيانات على قرص تختار؟",
        questionEn: "Disk database indexes choose?",
        optionsAr: ["تراي", "مكدس", "قائمة مرتبطة", "B-tree واسعة العقد"],
        optionsEn: ["Trie", "Stack", "Linked list", "Wide-node B-tree"],
        answer: 3,
        explanationAr: "عقدة بحجم صفحة وقراءة لكل مستوى.",
        explanationEn: "Page-sized node, one read per level.",
      },
      {
        questionAr: "إكمال تلقائي ببادئة يختار؟",
        questionEn: "Prefix autocomplete chooses?",
        optionsAr: ["تراي", "كومة", "طابور", "قاموس فقط بلا نزول"],
        optionsEn: ["Trie", "Heap", "Queue", "Dict only, no descent"],
        answer: 0,
        explanationAr: "طريق حروف مشترك وإكمالات تحته.",
        explanationEn: "Shared character path, completions below.",
      },
    ],
  },
];
