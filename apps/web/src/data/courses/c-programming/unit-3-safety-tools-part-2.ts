import type { CourseLesson } from "@/data/course-types";

export const cUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "c-linked-list",
    titleAr: "القائمة المترابطة: عقد ومؤشرات وملكية",
    titleEn: "The linked list: nodes, pointers, and ownership",
    summaryAr:
      "أول هيكل بيانات ديناميكي كامل: عقدة تحمل قيمة ومؤشر تالٍ، إدخال في المقدمة، مرور وطباعة، حذف بقيمة بمؤشر لمؤشر، وتحرير كامل بلا تسرب، ومقارنة صادقة بالمصفوفة في الوصول والإدخال.",
    summaryEn:
      "The first complete dynamic data structure: a node holding a value and next pointer, front insertion, traversal and printing, deletion by value with pointer-to-pointer, complete freeing without leaks, and an honest comparison with arrays in access and insertion.",
    duration: "95 دقيقة",
    source: "https://en.cppreference.com/w/c/language/struct",
    prerequisitesAr: ["الهياكل والذاكرة الديناميكية ومؤشر لمؤشر."],
    prerequisitesEn: ["Structs, dynamic memory, and pointer to pointer."],
    objectivesAr: [
      "تعريف عقدة ذاتية الإشارة وبناء قائمة بإدخال مقدمة.",
      "المرور على قائمة بمؤشر متحرك حتى NULL.",
      "حذف عقدة بقيمة بمؤشر لمؤشر يعالج الرأس كأي موضع.",
      "تحرير كل عقدة مرة واحدة بحفظ التالي قبل free.",
      "مقارنة قائمة بمصفوفة: وصول عشوائي مقابل إدخال وحذف.",
    ],
    objectivesEn: [
      "Define a self-referential node and build a list by front insertion.",
      "Traverse a list with a moving pointer until NULL.",
      "Delete a node by value with pointer-to-pointer treating the head like any position.",
      "Free every node exactly once, saving next before free.",
      "Compare list versus array: random access versus insertion and deletion.",
    ],
    explanationAr: [
      "العقدة (Node) هيكل فيه قيمة ومؤشر لعقدة تالية من النوع نفسه؛ هذا الإشارة الذاتية تصنع سلسلة تنمو عقدة عقدة على الكومة بلا حجم معلن مسبقًا. رأس القائمة مؤشر لأول عقدة، والقائمة الفارغة رأسها NULL، وآخر عقدة تاليها NULL. الإدخال في المقدمة ثلاث خطوات: خصص، املأ واربط بالتالي الحالي، أعد العقدة رأسًا جديدًا؛ كلفته ثابتة مهما طالت القائمة.",
      "المرور نمط ثابت: مؤشر حالي يبدأ بالرأس ويتقدم cur = cur->next حتى NULL. الحذف بقيمة أنظف بمؤشر لمؤشر link يشير لموضع المؤشر الذي يقود للعقدة الحالية؛ عند المطابقة نعيد توجيه *link لتالي المحذوفة ونحررها، فيعالج حذف الرأس كأي موضع بلا حالة خاصة. التحرير الكامل يحفظ next قبل free لأن قراءة عقدة محررة استخدام معلّق.",
      "مقارنة صادقة: المصفوفة وصولها العشوائي فوري وذاكرتها متجاورة صديقة للذاكرة المؤقتة، لكن إدخالها الوسطي يزيح عناصر. القائمة إدخالها وحذفها عند موضع معروف ثابت، لكن وصولها للعنصر رقم ألف يمر بألف عقدة وذاكرتها متناثرة. اختر بالعملية الغالبة لا بالعادة؛ كثير من القوائم في شيفرة حقيقية كان يجب أن تكون مصفوفات نامية.",
    ],
    explanationEn: [
      "A node is a struct with a value and a pointer to a next node of the same type; this self-reference makes a chain growing node by node on the heap with no predeclared size. The list head points at the first node, an empty list's head is NULL, and the last node's next is NULL. Front insertion is three steps: allocate, fill and link to the current head, return the node as the new head; its cost is constant however long the list.",
      "Traversal is a fixed pattern: a current pointer starts at the head and advances cur = cur->next until NULL. Deletion by value is cleanest with a pointer-to-pointer link pointing at the pointer slot leading to the current node; on a match we redirect *link to the deleted node's next and free it, handling head deletion like any position with no special case. Complete freeing saves next before free because reading a freed node is dangling use.",
      "An honest comparison: an array has instant random access and contiguous cache-friendly memory, but middle insertion shifts elements. A list inserts and deletes at a known position in constant time, but reaching element one thousand passes a thousand nodes and its memory is scattered. Choose by the dominant operation, not habit; many lists in real code should have been growing arrays.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: بناء وطباعة وتحرير",
          en: "Start here: build, print, and free",
        },
        paragraphs: {
          ar: [
            "ثلاث عقد بإدخال مقدمة فتظهر معكوسة ترتيب الإدخال، وطباعة بسلسلة أسهم، وتحرير كامل. شغّلها تحت المعقّمات لتثبت نظافتها.",
          ],
          en: [
            "Three nodes by front insertion appearing in reverse insertion order, printed as an arrow chain, and fully freed. Run it under sanitizers to prove it clean.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int value;\n    struct Node *next;\n} Node;\n\nstatic Node *push_front(Node *head, int value) {\n    Node *node = malloc(sizeof(*node));\n    if (node == NULL) return head;\n    node->value = value;\n    node->next = head;\n    return node;\n}\n\nstatic void print_list(const Node *head) {\n    for (const Node *cur = head; cur != NULL; cur = cur->next) {\n        printf("%d -> ", cur->value);\n    }\n    printf("NULL\\n");\n}\n\nstatic void free_list(Node *head) {\n    while (head != NULL) {\n        Node *next = head->next;\n        free(head);\n        head = next;\n    }\n}\n\nint main(void) {\n    Node *head = NULL;\n    head = push_front(head, 30);\n    head = push_front(head, 20);\n    head = push_front(head, 10);\n    print_list(head);\n    free_list(head);\n    return 0;\n}\n',
          expectedOutput: "10 -> 20 -> 30 -> NULL",
          explanation: {
            ar: "(1) `typedef struct Node { int value; struct Node *next; } Node;` عقدة تشير لنوعها. (2) push_front تخصص وتملى وتربط بالتالي وترجع رأسًا جديدًا؛ فشل malloc يبقي القائمة كما هي. (3) إدخال 30 ثم 20 ثم 10 يعطي ترتيب 10،20،30. (4) free_list تحفظ next قبل كل free.",
            en: "(1) `typedef struct Node { int value; struct Node *next; } Node;` a node pointing at its own type. (2) push_front allocates, fills, links to next, returns the new head; malloc failure leaves the list unchanged. (3) Inserting 30 then 20 then 10 yields order 10,20,30. (4) free_list saves next before each free.",
          },
        },
      },
      {
        title: {
          ar: "حذف بقيمة بمؤشر لمؤشر",
          en: "Delete by value with pointer-to-pointer",
        },
        paragraphs: {
          ar: [
            "تقنية link الأنيقة: مؤشر لموضع المؤشر القائد، فلا حالة خاصة لحذف الرأس. احذف 20 واطبع الباقي وحرر الكل.",
          ],
          en: [
            "The elegant link technique: a pointer to the leading pointer slot, so head deletion needs no special case. Delete 20, print the rest, free all.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n\ntypedef struct Node {\n    int value;\n    struct Node *next;\n} Node;\n\nstatic bool remove_value(Node **head, int value) {\n    Node **link = head;\n    while (*link != NULL) {\n        if ((*link)->value == value) {\n            Node *dead = *link;\n            *link = dead->next;\n            free(dead);\n            return true;\n        }\n        link = &(*link)->next;\n    }\n    return false;\n}\n\nint main(void) {\n    Node *head = NULL;\n    for (int i = 3; i >= 1; i--) {\n        Node *node = malloc(sizeof(*node));\n        if (node == NULL) return 1;\n        node->value = i * 10;\n        node->next = head;\n        head = node;\n    }\n    printf("Removed 20? %s\\n", remove_value(&head, 20) ? "yes" : "no");\n    for (Node *cur = head; cur != NULL; cur = cur->next) {\n        printf("%d ", cur->value);\n    }\n    printf("\\n");\n    while (head != NULL) {\n        Node *next = head->next;\n        free(head);\n        head = next;\n    }\n    return 0;\n}\n',
          expectedOutput: "Removed 20? yes\n10 30 ",
          explanation: {
            ar: "(1) `Node **link = head;` link يشير لموضع مؤشر الرأس أولًا. (2) `(*link)->value` قيمة العقدة الحالية. (3) عند المطابقة: احفظ المحذوفة، أعد توجيه *link لتاليها، حررها. (4) التقدم `link = &(*link)->next;` ينقل موضع القيادة للتالي. حذف الرأس يعمل بنفس الشيفرة تمامًا.",
            en: "(1) `Node **link = head;` link points at the head pointer slot first. (2) `(*link)->value` is the current node's value. (3) On match: save the doomed node, redirect *link to its next, free it. (4) Advancing `link = &(*link)->next;` moves the leading slot onward. Head deletion works with exactly the same code.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فقدان الرأس عند الإدخال",
          en: "Losing the head on insertion",
        },
        body: {
          ar: "إدخال مقدمة بلا إعادة رأس جديد يضيّع القائمة كلها تسربًا. حدّث head بنتيجة كل إدخال.",
          en: "Front insertion without returning the new head loses the whole list as a leak. Update head with every insertion's result.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قراءة next بعد free",
          en: "Reading next after free",
        },
        body: {
          ar: "احفظ التالي في متغير قبل تحرير العقدة؛ بعدها ذاكرتها ليست لك.",
          en: "Save next in a variable before freeing the node; after that its memory is not yours.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "قائمة ليست دائمًا الجواب",
          en: "A list is not always the answer",
        },
        body: {
          ar: "وصول عشوائي غالب يعني مصفوفة نامية أسرع وأبسط. القائمة لإدخال وحذف متكرر عند مواضع معروفة.",
          en: "Dominant random access means a growing array is faster and simpler. Lists are for frequent insertion/deletion at known positions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "طول القائمة",
          en: "List length",
        },
        prompt: {
          ar: "اكتب دالة length تعد عقد قائمة الدرس واطبع طولها.",
          en: "Write a length function counting the lesson list's nodes and print its length.",
        },
        requirements: {
          ar: ["مرور وعدّاد", "معامل const"],
          en: ["Traversal and counter", "const parameter"],
        },
        hint: {
          ar: "كل عقدة غير NULL تزيد العدّاد.",
          en: "Each non-NULL node increments the counter.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int value; struct Node *next; } Node;\n\nstatic size_t length(const Node *head) {\n    size_t count = 0;\n    for (const Node *cur = head; cur != NULL; cur = cur->next) count++;\n    return count;\n}\n\nint main(void) {\n    Node *head = NULL;\n    for (int i = 0; i < 4; i++) {\n        Node *node = malloc(sizeof(*node));\n        if (node == NULL) return 1;\n        node->value = i;\n        node->next = head;\n        head = node;\n    }\n    printf("Length: %zu\\n", length(head));\n    while (head != NULL) { Node *next = head->next; free(head); head = next; }\n    return 0;\n}\n',
          explanation: {
            ar: "أربع عقد فالطول 4، والتحرير كامل بعد العد.",
            en: "Four nodes so length 4, with complete freeing after counting.",
          },
        },
      },
      {
        title: {
          ar: "بحث في قائمة",
          en: "Search a list",
        },
        prompt: {
          ar: "ابحث عن قيمة 20 في قائمة 10،20،30 واطبع وجدت أم لا.",
          en: "Search for value 20 in list 10,20,30 and print found or not.",
        },
        requirements: {
          ar: ["مرور بمقارنة", "خروج مبكر عند الوجود"],
          en: ["Traversal with comparison", "Early exit when found"],
        },
        hint: {
          ar: "أعد true عند أول مطابقة.",
          en: "Return true at the first match.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n\ntypedef struct Node { int value; struct Node *next; } Node;\n\nstatic bool contains(const Node *head, int value) {\n    for (const Node *cur = head; cur != NULL; cur = cur->next) {\n        if (cur->value == value) return true;\n    }\n    return false;\n}\n\nint main(void) {\n    Node *head = NULL;\n    for (int i = 3; i >= 1; i--) {\n        Node *node = malloc(sizeof(*node));\n        if (node == NULL) return 1;\n        node->value = i * 10;\n        node->next = head;\n        head = node;\n    }\n    printf("Contains 20? %s\\n", contains(head, 20) ? "yes" : "no");\n    while (head != NULL) { Node *next = head->next; free(head); head = next; }\n    return 0;\n}\n',
          explanation: {
            ar: "البحث الخطي يجد 20 في العقدة الثانية.",
            en: "Linear search finds 20 at the second node.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عقدة قيمة وتالٍ، ورأس NULL قائمة فارغة، وآخر تالٍ NULL.",
      "إدخال مقدمة ثابت الكلفة ويعيد رأسًا جديدًا.",
      "حذف بمؤشر لمؤشر بلا حالة رأس خاصة.",
      "احفظ next قبل free، واختر قائمة أو مصفوفة بالعملية الغالبة.",
    ],
    takeawaysEn: [
      "A node is value plus next; NULL head is an empty list; last next is NULL.",
      "Front insertion is constant cost and returns a new head.",
      "Delete with pointer-to-pointer, no head special case.",
      "Save next before free; choose list or array by dominant operation.",
    ],
    glossary: [
      {
        term: "Node",
        termAr: "العقدة",
        definition: {
          ar: "وحدة قائمة تحمل قيمة ومؤشرًا للتالية.",
          en: "A list unit holding a value and a pointer to the next.",
        },
      },
      {
        term: "Head",
        termAr: "الرأس",
        definition: {
          ar: "مؤشر أول عقدة، وNULL لقائمة فارغة.",
          en: "Pointer to the first node; NULL for an empty list.",
        },
      },
      {
        term: "Self-referential struct",
        termAr: "هيكل ذاتي الإشارة",
        definition: {
          ar: "هيكل فيه مؤشر لنوعه نفسه.",
          en: "A struct containing a pointer to its own type.",
        },
      },
      {
        term: "Random access",
        termAr: "الوصول العشوائي",
        definition: {
          ar: "الوصول لأي عنصر بفهرسه فورًا كما في مصفوفة.",
          en: "Reaching any element by index immediately, as in an array.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int value;\n    struct Node *next;\n} Node;\n\nstatic Node *push_front(Node *head, int value) {\n    Node *node = malloc(sizeof(*node));\n    if (node == NULL) return head;\n    node->value = value;\n    node->next = head;\n    return node;\n}\n\nstatic void print_list(const Node *head) {\n    for (const Node *cur = head; cur != NULL; cur = cur->next) {\n        printf("%d -> ", cur->value);\n    }\n    printf("NULL\\n");\n}\n\nstatic void free_list(Node *head) {\n    while (head != NULL) {\n        Node *next = head->next;\n        free(head);\n        head = next;\n    }\n}\n\nint main(void) {\n    Node *head = NULL;\n    head = push_front(head, 30);\n    head = push_front(head, 20);\n    head = push_front(head, 10);\n    print_list(head);\n    free_list(head);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "قائمة فارغة رأسها؟",
        questionEn: "An empty list's head is?",
        optionsAr: ["NULL", "عقدة صفرية", "عنوان غير مهيأ", "آخر عقدة"],
        optionsEn: [
          "NULL",
          "A zero node",
          "An uninitialized address",
          "The last node",
        ],
        answer: 0,
        explanationAr: "NULL تعني لا عقد بعد.",
        explanationEn: "NULL means no nodes yet.",
      },
      {
        questionAr: "إدخال مقدمة 10 ثم 20 يعطي ترتيب؟",
        questionEn: "Front-inserting 10 then 20 gives order?",
        optionsAr: ["10 ثم 20", "20 ثم 10", "عشوائي", "خطأ"],
        optionsEn: ["10 then 20", "20 then 10", "Random", "Error"],
        answer: 1,
        explanationAr: "كل إدخال مقدمة يصبح رأسًا جديدًا.",
        explanationEn: "Each front insertion becomes the new head.",
      },
      {
        questionAr: "قبل free عقدة يجب؟",
        questionEn: "Before freeing a node you must?",
        optionsAr: [
          "طباعة قيمتها",
          "تصفير قيمتها",
          "حفظ مؤشر تاليها",
          "حذف الرأس",
        ],
        optionsEn: [
          "Print its value",
          "Zero its value",
          "Save its next pointer",
          "Delete the head",
        ],
        answer: 2,
        explanationAr: "بعد التحرير لا قراءة صالحة من العقدة.",
        explanationEn: "After freeing, no valid reading from the node.",
      },
      {
        questionAr: "وصول غالب للعنصر رقم ألف؛ الأفضل؟",
        questionEn: "Frequent access to element one thousand; best is?",
        optionsAr: [
          "قائمة مترابطة",
          "اتحاد",
          "ماكرو",
          "مصفوفة نامية لوصول عشوائي فوري",
        ],
        optionsEn: [
          "A linked list",
          "A union",
          "A macro",
          "A growing array for instant random access",
        ],
        answer: 3,
        explanationAr: "القائمة تمر بكل العقد السابقة.",
        explanationEn: "A list passes every preceding node.",
      },
    ],
  },
  {
    slug: "c-stack-queue-hash-table",
    titleAr: "المكدّس والطابور وجدول التجزئة",
    titleEn: "Stack, queue, and hash table",
    summaryAr:
      "هياكل فوق المصفوفة والقائمة: مكدّس LIFO بدفع وسحب آمنين، طابور FIFO بمخزن دائري، وجدول تجزئة بدالة تجزئة وسلاسل تصادم وبحث بمفتاح، مع ملكية وتحرير كاملين.",
    summaryEn:
      "Structures over arrays and lists: a LIFO stack with safe push and pop, a FIFO queue with a circular buffer, and a hash table with a hash function, collision chains, and key lookup, with complete ownership and freeing.",
    duration: "95 دقيقة",
    source: "https://en.cppreference.com/w/c/language/struct",
    prerequisitesAr: ["القائمة المترابطة والمصفوفات والسلاسل."],
    prerequisitesEn: ["Linked list, arrays, and strings."],
    objectivesAr: [
      "تنفيذ مكدّس بمصفوفة وقمة وفحص امتلاء وفراغ.",
      "شرح طابور FIFO ومخزن دائري بمؤشري رأس وذيل وعدد.",
      "حساب تجزئة مفتاح نصي وتوزيعه على دلاء.",
      "معالجة تصادم التجزئة بسلاسل عقد في كل دلو.",
      "بحث قيمة بمفتاح وتحرير جدول كامل بمفاتيحه وعقده.",
    ],
    objectivesEn: [
      "Implement a stack with an array, top, and full/empty checks.",
      "Explain a FIFO queue and circular buffer with head, tail, and count.",
      "Hash a string key and distribute it across buckets.",
      "Handle hash collisions with node chains in each bucket.",
      "Look up a value by key and free a whole table with its keys and nodes.",
    ],
    explanationAr: [
      "المكدّس (Stack) آخر داخل أول خارج LIFO: push يدفع فوق القمة وpop يسحب منها، كأطباق متراكبة. تنفيذ مصفوفة وقمة top تعد العناصر؛ ادفع بفحص امتلاء واسحب بفحص فراغ وارجع نجاحًا منطقيًا بدل انهيار. المكدّس قلب استدعاءات الدوال وتقييم تعبيرات والتراجع في محررات.",
      "الطابور (Queue) أول داخل أول خارج FIFO كصف انتظار: enqueue عند الذيل وdequeue من الرأس. مخزن دائري بمصفوفة ومؤشرين يلتفان modulo السعة وعدّاد عناصر يميز الامتلاء من الفراغ، فيعيد استخدام الخانات المحررة بلا إزاحة. طوابير قلب جدولة مهام ومعالجة رسائل وبحث بالعرض.",
      "جدول التجزئة (Hash Table) يربط مفتاحًا بقيمة: دالة تجزئة تحوّل المفتاح لرقم دلو، وكل دلو سلسلة عقد تصادمات تشاركت الدلو. بحث متوسط ثابت الكلفة إن توزعت المفاتيح جيدًا وامتلاء الجدول معتدل؛ عند ازدحام نكبّر ونعيد التجزئة. ملكية المفاتيح المنسوخة والعقد مسؤوليتك تحريرًا كاملًا، كما في المثال.",
    ],
    explanationEn: [
      "A stack is last-in-first-out LIFO: push adds on top and pop removes from the top, like stacked plates. An array implementation with a top count; push with a full check and pop with an empty check, returning boolean success instead of crashing. Stacks are the heart of function calls, expression evaluation, and editor undo.",
      "A queue is first-in-first-out FIFO like a waiting line: enqueue at the tail and dequeue from the head. A circular buffer with an array and two indices wrapping modulo capacity plus an element count distinguishing full from empty reuses freed slots without shifting. Queues are the heart of task scheduling, message processing, and breadth-first search.",
      "A hash table maps a key to a value: a hash function turns the key into a bucket number, and each bucket is a chain of collision nodes sharing it. Average lookup is constant cost if keys distribute well and table load is moderate; when crowded, grow and rehash. Ownership of copied keys and nodes is your responsibility to free completely, as in the example.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مكدّس دفع وسحب آمن",
          en: "Start here: a safe push/pop stack",
        },
        paragraphs: {
          ar: [
            "دفع 10 و20 و30 ثم سحب حتى الفراغ؛ الترتيب معكوس الإدخال، والسحب من فارغ يرجع فشلًا نظيفًا لا انهيارًا.",
          ],
          en: [
            "Push 10, 20, 30 then pop until empty; order reverses insertion, and popping empty returns clean failure, not a crash.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdbool.h>\n\ntypedef struct {\n    int items[8];\n    size_t top;\n} Stack;\n\nstatic bool push(Stack *stack, int value) {\n    if (stack->top >= 8) return false;\n    stack->items[stack->top++] = value;\n    return true;\n}\n\nstatic bool pop(Stack *stack, int *out) {\n    if (stack->top == 0) return false;\n    *out = stack->items[--stack->top];\n    return true;\n}\n\nint main(void) {\n    Stack stack = {{0}, 0};\n    push(&stack, 10);\n    push(&stack, 20);\n    push(&stack, 30);\n    int value = 0;\n    while (pop(&stack, &value)) {\n        printf("Popped: %d\\n", value);\n    }\n    printf("Empty now, pop again? %s\\n", pop(&stack, &value) ? "yes" : "no");\n    return 0;\n}\n',
          expectedOutput:
            "Popped: 30\nPopped: 20\nPopped: 10\nEmpty now, pop again? no",
          explanation: {
            ar: "(1) هيكل Stack مصفوفة 8 وقمة top تعد العناصر وموضع الدفع التالي. (2) push يفحص الامتلاء ثم يكتب ويزيد القمة. (3) pop يفحص الفراغ ثم ينقص القمة ويكتب القيمة في out. (4) حلقة السحب تنتهي عند فشل pop على فارغ.",
            en: "(1) Stack struct: array of 8 and top counting elements and next push position. (2) push checks full, writes, increments top. (3) pop checks empty, decrements top, writes the value to out. (4) The pop loop ends when pop fails on empty.",
          },
        },
      },
      {
        title: {
          ar: "جدول تجزئة بمفاتيح نصية",
          en: "A hash table with string keys",
        },
        paragraphs: {
          ar: [
            "ثلاثة أسماء ودرجات توزع على 16 دلوًا بتجزئة djb2، وبحث عن Omar بسلسلة دلوه، وتحرير كامل للمفاتيح والعقد.",
          ],
          en: [
            "Three names and scores distributed over 16 buckets by djb2 hashing, lookup of Omar through its bucket chain, and complete freeing of keys and nodes.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n#define TABLE_SIZE 16\n\ntypedef struct Entry {\n    char *key;\n    int value;\n    struct Entry *next;\n} Entry;\n\nstatic unsigned int hash_key(const char *key) {\n    unsigned int hash = 5381u;\n    for (size_t i = 0; key[i] != \'\\0\'; i++) {\n        hash = hash * 33u + (unsigned char)key[i];\n    }\n    return hash % TABLE_SIZE;\n}\n\nint main(void) {\n    Entry *table[TABLE_SIZE] = {NULL};\n    const char *names[] = {"Sara", "Omar", "Lina"};\n    int scores[] = {90, 85, 95};\n    for (int i = 0; i < 3; i++) {\n        Entry *entry = malloc(sizeof(*entry));\n        if (entry == NULL) return 1;\n        size_t size = strlen(names[i]) + 1;\n        entry->key = malloc(size);\n        if (entry->key == NULL) return 1;\n        memcpy(entry->key, names[i], size);\n        entry->value = scores[i];\n        unsigned int bucket = hash_key(names[i]);\n        entry->next = table[bucket];\n        table[bucket] = entry;\n    }\n    const char *lookup = "Omar";\n    for (Entry *cur = table[hash_key(lookup)]; cur != NULL; cur = cur->next) {\n        if (strcmp(cur->key, lookup) == 0) {\n            printf("%s scored %d\\n", lookup, cur->value);\n        }\n    }\n    for (int i = 0; i < TABLE_SIZE; i++) {\n        Entry *cur = table[i];\n        while (cur != NULL) {\n            Entry *next = cur->next;\n            free(cur->key);\n            free(cur);\n            cur = next;\n        }\n    }\n    return 0;\n}\n',
          expectedOutput: "Omar scored 85",
          explanation: {
            ar: "(1) hash_key تبدأ 5381 وتضرب 33 وتضيف كل حرف ثم modulo عدد الدلاء. (2) كل إدخال ينسخ مفتاحه ملكية خاصة ويُدخل مقدمة سلسلة دلوه. (3) البحث يجزّئ المفتاح فيزور سلسلة دلو واحد فقط ويقارن بـ strcmp. (4) التحرير يمر بكل الدلاء ويحرر المفتاح ثم العقدة.",
            en: "(1) hash_key starts at 5381, multiplies by 33, adds each character, then modulo bucket count. (2) Each entry copies its key as owned memory and front-inserts into its bucket chain. (3) Lookup hashes the key, visits only one bucket chain, compares with strcmp. (4) Freeing walks all buckets, freeing key then node.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "سحب من مكدّس فارغ",
          en: "Popping an empty stack",
        },
        body: {
          ar: "بلا فحص فراغ تقرأ قبل المصفوفة. كل عملية هيكل ترجع نجاحًا أو فشلًا صريحًا.",
          en: "Without an empty check you read before the array. Every structure operation returns explicit success or failure.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تصادم التجزئة طبيعي",
          en: "Hash collisions are normal",
        },
        body: {
          ar: "مفتاحان في دلو واحد متوقع؛ السلاسل تعالجه والبحث يقارن المفتاح كاملًا لا الدلو فقط.",
          en: "Two keys in one bucket is expected; chains handle it and lookup compares the full key, not just the bucket.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "عدّاد يميز امتلاء الدائري من فراغه",
          en: "A count distinguishes circular full from empty",
        },
        body: {
          ar: "تساوي الرأس والذيل وحده غامض؛ عدّاد عناصر يحسم الحالة.",
          en: "Head equaling tail alone is ambiguous; an element count decides the state.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "طابور دائري صغير",
          en: "A small circular queue",
        },
        prompt: {
          ar: "نفذ طابور سعة 4 بمؤشرين وعدد، أدخل 1 و2 و3 وأخرج مرتين وأدخل 4 و5 واطبع الباقي بترتيب الخروج.",
          en: "Implement a capacity-4 queue with two indices and a count; enqueue 1,2,3, dequeue twice, enqueue 4,5, and print the rest in exit order.",
        },
        requirements: {
          ar: ["التفاف modulo السعة", "عدد يميز الامتلاء"],
          en: ["Modulo capacity wrap", "Count distinguishes full"],
        },
        hint: {
          ar: "الذيل = (الرأس + العدد) % السعة عند الإدخال.",
          en: "Tail = (head + count) % capacity on enqueue.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdbool.h>\n\ntypedef struct { int items[4]; size_t head; size_t count; } Queue;\n\nstatic bool enqueue(Queue *q, int value) {\n    if (q->count >= 4) return false;\n    q->items[(q->head + q->count) % 4] = value;\n    q->count++;\n    return true;\n}\n\nstatic bool dequeue(Queue *q, int *out) {\n    if (q->count == 0) return false;\n    *out = q->items[q->head];\n    q->head = (q->head + 1) % 4;\n    q->count--;\n    return true;\n}\n\nint main(void) {\n    Queue q = {{0}, 0, 0};\n    enqueue(&q, 1); enqueue(&q, 2); enqueue(&q, 3);\n    int value = 0;\n    dequeue(&q, &value); printf("Out: %d\\n", value);\n    dequeue(&q, &value); printf("Out: %d\\n", value);\n    enqueue(&q, 4); enqueue(&q, 5);\n    while (dequeue(&q, &value)) printf("Out: %d\\n", value);\n    return 0;\n}\n',
          explanation: {
            ar: "الخروج بترتيب الدخول: 1،2 ثم الباقي 3،4،5 مع التفاف الخانات.",
            en: "Exit in entry order: 1,2 then remaining 3,4,5 with slot wraparound.",
          },
        },
      },
      {
        title: {
          ar: "عكس نص بمكدّس",
          en: "Reverse text with a stack",
        },
        prompt: {
          ar: "ادفع حروف Coder في مكدّس حروف واسحبها لطباعة العكس.",
          en: "Push the letters of Coder onto a character stack and pop them to print the reverse.",
        },
        requirements: {
          ar: ["مكدّس حروف", "سحب حتى الفراغ"],
          en: ["Character stack", "Pop until empty"],
        },
        hint: {
          ar: "LIFO يعكس الترتيب طبيعيًا.",
          en: "LIFO naturally reverses order.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char stack[16];\n    size_t top = 0;\n    const char *word = "Coder";\n    for (size_t i = 0; i < strlen(word); i++) stack[top++] = word[i];\n    while (top > 0) printf("%c", stack[--top]);\n    printf("\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "آخر حرف دخل d... العكس redoC.",
            en: "Last letter in comes out first: redoC.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مكدّس LIFO وطابور FIFO وعمليات بفحص نجاح صريح.",
      "مخزن دائري يلتف modulo السعة وعدّاد يحسم الامتلاء.",
      "تجزئة توزع مفاتيح على دلاء وسلاسل تعالج التصادم.",
      "ملكية مفاتيح وعقد جدول التجزئة تحرير كامل دائمًا.",
    ],
    takeawaysEn: [
      "Stack LIFO, queue FIFO, operations with explicit success checks.",
      "Circular buffer wraps modulo capacity; a count decides fullness.",
      "Hashing distributes keys over buckets; chains handle collisions.",
      "Hash table key and node ownership always frees completely.",
    ],
    glossary: [
      {
        term: "Stack",
        termAr: "المكدّس",
        definition: {
          ar: "هيكل آخر داخل أول خارج بدفع وسحب من القمة.",
          en: "Last-in-first-out structure pushing and popping at the top.",
        },
      },
      {
        term: "Queue",
        termAr: "الطابور",
        definition: {
          ar: "هيكل أول داخل أول خارج بإدخال ذيل وإخراج رأس.",
          en: "First-in-first-out structure enqueueing at tail, dequeueing at head.",
        },
      },
      {
        term: "Hash function",
        termAr: "دالة التجزئة",
        definition: {
          ar: "تحوّل مفتاحًا لرقم دلو في جدول تجزئة.",
          en: "Turns a key into a bucket number in a hash table.",
        },
      },
      {
        term: "Collision",
        termAr: "التصادم",
        definition: {
          ar: "وقوع مفتاحين مختلفين في دلو التجزئة نفسه.",
          en: "Two different keys landing in the same hash bucket.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdbool.h>\n\ntypedef struct {\n    int items[8];\n    size_t top;\n} Stack;\n\nstatic bool push(Stack *stack, int value) {\n    if (stack->top >= 8) return false;\n    stack->items[stack->top++] = value;\n    return true;\n}\n\nstatic bool pop(Stack *stack, int *out) {\n    if (stack->top == 0) return false;\n    *out = stack->items[--stack->top];\n    return true;\n}\n\nint main(void) {\n    Stack stack = {{0}, 0};\n    push(&stack, 10);\n    push(&stack, 20);\n    push(&stack, 30);\n    int value = 0;\n    while (pop(&stack, &value)) {\n        printf("Popped: %d\\n", value);\n    }\n    printf("Empty now, pop again? %s\\n", pop(&stack, &value) ? "yes" : "no");\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "دفع 1 ثم 2 ثم 3 وسحب واحد يعطي؟",
        questionEn: "Push 1, 2, 3 and pop once gives?",
        optionsAr: ["3", "1", "2", "0"],
        optionsEn: ["3", "1", "2", "0"],
        answer: 0,
        explanationAr: "LIFO آخر داخل أول خارج.",
        explanationEn: "LIFO last in, first out.",
      },
      {
        questionAr: "طابور أدخل 1،2،3 وإخراج واحد يعطي؟",
        questionEn: "Queue enqueue 1,2,3 and dequeue once gives?",
        optionsAr: ["3", "1", "2", "خطأ"],
        optionsEn: ["3", "1", "2", "Error"],
        answer: 1,
        explanationAr: "FIFO أول داخل أول خارج.",
        explanationEn: "FIFO first in, first out.",
      },
      {
        questionAr: "تصادم تجزئة يعالج بـ؟",
        questionEn: "A hash collision is handled by?",
        optionsAr: [
          "حذف المفتاح القديم دائمًا",
          "إيقاف البرنامج",
          "سلسلة عقد في الدلو ومقارنة مفتاح كامل",
          "تجاهل الإدخال",
        ],
        optionsEn: [
          "Always deleting the old key",
          "Stopping the program",
          "A node chain in the bucket and full key comparison",
          "Ignoring the entry",
        ],
        answer: 2,
        explanationAr: "الدلو قائمة صغيرة عند التصادم.",
        explanationEn: "A bucket is a small list under collision.",
      },
      {
        questionAr: "سحب مكدّس فارغ احترافيًا؟",
        questionEn: "Popping an empty stack professionally?",
        optionsAr: [
          "يقرأ قيمة عشوائية",
          "ينهار دائمًا مقبولًا",
          "يعيد آخر قيمة",
          "يرجع فشلًا صريحًا بلا وصول ذاكرة خطر",
        ],
        optionsEn: [
          "Reads a random value",
          "Always crashes acceptably",
          "Repeats the last value",
          "Returns explicit failure with no dangerous memory access",
        ],
        answer: 3,
        explanationAr: "فحص فراغ قبل السحب.",
        explanationEn: "Empty check before popping.",
      },
    ],
  },
  {
    slug: "c-recursion-sorting-searching",
    titleAr: "الاستدعاء الذاتي والفرز والبحث في C",
    titleEn: "Recursion, sorting, and searching in C",
    summaryAr:
      "دالة تستدعي نفسها بحالة أساس وتقدم، بحث خطي وثنائي بحدود آمنة من الفيض، فرز فقاعي تعليمي وqsort إنتاجي، وكلفة كل خوارزمية بترميز Big-O بلغة عملية.",
    summaryEn:
      "A function calling itself with a base case and progress, linear and binary search with overflow-safe bounds, educational bubble sort and production qsort, and each algorithm's cost in practical Big-O language.",
    duration: "90 دقيقة",
    source: "https://en.cppreference.com/w/c/algorithm/qsort",
    prerequisitesAr: ["الدوال والمصفوفات ومؤشرات الدوال وqsort."],
    prerequisitesEn: ["Functions, arrays, function pointers, and qsort."],
    objectivesAr: [
      "كتابة استدعاء ذاتي بحالة أساس وتقدم نحوها وفهم مكدّس الاستدعاء.",
      "تنفيذ بحث ثنائي بحدود نصف مفتوحة ووسط آمن من الفيض.",
      "تنفيذ فرز فقاعي وشرح كلفته التربيعية وخروج مبكر.",
      "اختيار qsort للإنتاج وفرز يدوي للتعلم أو أحجام صغيرة.",
      "تقدير كلفة بحث وفرز بترميز Big-O واختيار بالأدلة.",
    ],
    objectivesEn: [
      "Write recursion with a base case and progress toward it, understanding the call stack.",
      "Implement binary search with half-open bounds and overflow-safe midpoint.",
      "Implement bubble sort and explain its quadratic cost and early exit.",
      "Choose qsort for production and hand sorting for learning or tiny sizes.",
      "Estimate search and sort cost in Big-O and choose by evidence.",
    ],
    explanationAr: [
      "الاستدعاء الذاتي (Recursion) دالة تستدعي نفسها على مسألة أصغر حتى حالة أساس (Base Case) ترجع مباشرة. factorial(n) = n × factorial(n-1) وfactorial(0 أو 1) = 1. كل استدعاء إطار على مكدّس الاستدعاء بمتغيراته؛ عمق مفرط يفيض المكدّس وينهار، فالاستدعاء العميق جدًا يحوّل لحلقة أو يزيد حد المكدّس بوعي. غياب حالة أساس أو تقدم نحوها استدعاء لا نهائي.",
      "البحث الخطي يمر بكل عنصر كلفته O(n). البحث الثنائي على مصفوفة مرتبة ينصّف المجال كل خطوة كلفته O(log n): مليون عنصر في نحو 20 مقارنة. حدود نصف مفتوحة [low, high) ووسط `low + (high - low) / 2` يتجنب فيض جمع الحدين. شرطه فرز مسبق؛ بحث ثنائي على غير مرتب نتائج عبثية صامتة.",
      "الفرز الفقاعي يبدّل متجاورين حتى يستقر الأكبر آخر كل مرور؛ كلفته O(n²) تعليمي لصغير فقط، وخروج مبكر عند مرور بلا تبديل يجعله سريعًا على شبه مرتب. الإنتاج qsort مكتبة بكلفة متوسطة O(n log n) ومقارن آمن كما تعلمت. Big-O لغة نمو: ضاعف n فيتضاعف الخطي ويتضاعف التربيعي أربع مرات ويزيد اللوغاريتمي خطوة واحدة.",
    ],
    explanationEn: [
      "Recursion is a function calling itself on a smaller problem until a base case returns directly. factorial(n) = n × factorial(n-1) and factorial(0 or 1) = 1. Each call is a stack frame with its variables; excessive depth overflows the stack and crashes, so very deep recursion converts to a loop or consciously raises the stack limit. No base case or no progress toward it means infinite recursion.",
      "Linear search passes every element at O(n) cost. Binary search on a sorted array halves the range each step at O(log n): a million elements in about 20 comparisons. Half-open bounds [low, high) and midpoint `low + (high - low) / 2` avoid bound-sum overflow. Its precondition is prior sorting; binary search on unsorted data gives silently absurd results.",
      "Bubble sort swaps neighbors until the largest settles at each pass's end; its O(n²) cost is educational for small sizes only, and early exit on a swap-free pass makes it fast on nearly sorted data. Production is library qsort at average O(n log n) with a safe comparator as you learned. Big-O is growth language: double n and linear doubles, quadratic quadruples, logarithmic adds one step.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مضروب ذاتي وبحث ثنائي",
          en: "Start here: recursive factorial and binary search",
        },
        paragraphs: {
          ar: [
            "حالة أساس وتقدم في factorial، وبحث ثنائي يجد 16 ويرفض 7 بحدود نصف مفتوحة آمنة.",
          ],
          en: [
            "Base case and progress in factorial, and binary search finding 16 and rejecting 7 with safe half-open bounds.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nstatic long factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nstatic int binary_search(const int *values, size_t count, int key) {\n    size_t low = 0;\n    size_t high = count;\n    while (low < high) {\n        size_t mid = low + (high - low) / 2;\n        if (values[mid] == key) return (int)mid;\n        if (values[mid] < key) {\n            low = mid + 1;\n        } else {\n            high = mid;\n        }\n    }\n    return -1;\n}\n\nint main(void) {\n    printf("5! = %ld\\n", factorial(5));\n    int sorted[] = {2, 5, 8, 12, 16, 23, 38};\n    printf("Index of 16: %d\\n", binary_search(sorted, 7, 16));\n    printf("Index of 7: %d\\n", binary_search(sorted, 7, 7));\n    return 0;\n}\n',
          expectedOutput: "5! = 120\nIndex of 16: 4\nIndex of 7: -1",
          explanation: {
            ar: "(1) `if (n <= 1) return 1;` حالة الأساس توقف النزول. (2) `n * factorial(n - 1)` تقدم نحو الأساس كل استدعاء. (3) بحث ثنائي: low وhigh حدود نصف مفتوحة، والوسط بلا فيض جمع. (4) مقارنة الوسط تنصّف المجال يسارًا أو يمينًا حتى الوجود أو فراغ المجال فيرجع -1.",
            en: "(1) `if (n <= 1) return 1;` the base case stops descent. (2) `n * factorial(n - 1)` progresses toward the base each call. (3) Binary search: low and high half-open bounds, midpoint without sum overflow. (4) Comparing the middle halves the range left or right until found or the range empties returning -1.",
          },
        },
      },
      {
        title: {
          ar: "فرز فقاعي بخروج مبكر",
          en: "Bubble sort with early exit",
        },
        paragraphs: {
          ar: [
            "مرورات تبديل متجاور وخروج عند مرور نظيف. تعليمي وواضح، وللإنتاج qsort كما في درس مؤشرات الدوال.",
          ],
          en: [
            "Neighbor-swap passes with exit on a clean pass. Educational and clear; for production, qsort as in the function pointers lesson.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdbool.h>\n\nstatic void bubble_sort(int *values, size_t count) {\n    for (size_t pass = 0; pass + 1 < count; pass++) {\n        bool swapped = false;\n        for (size_t i = 0; i + 1 < count - pass; i++) {\n            if (values[i] > values[i + 1]) {\n                int temp = values[i];\n                values[i] = values[i + 1];\n                values[i + 1] = temp;\n                swapped = true;\n            }\n        }\n        if (!swapped) break;\n    }\n}\n\nint main(void) {\n    int values[] = {5, 2, 9, 1, 7};\n    bubble_sort(values, 5);\n    for (int i = 0; i < 5; i++) printf("%d ", values[i]);\n    printf("\\n");\n    return 0;\n}\n',
          expectedOutput: "1 2 5 7 9 ",
          explanation: {
            ar: "(1) كل مرور يدفع أكبر باقٍ لنهايته بتبديلات متجاورة. (2) حد داخلي count - pass لأن ذيل المرورات السابقة مستقر. (3) swapped false تعني مرتبًا فيخرج مبكرًا. (4) الناتج مرتب تصاعديًا.",
            en: "(1) Each pass pushes the largest remaining to its end by neighbor swaps. (2) Inner bound count - pass because previous passes' tail is settled. (3) swapped false means sorted, exiting early. (4) Output sorted ascending.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استدعاء بلا حالة أساس",
          en: "Recursion without a base case",
        },
        body: {
          ar: "ينزل حتى فيض مكدّس وانهيار. حالة أساس وتقدم نحوها شرطان لا يقبلان تفاوضًا.",
          en: "It descends to stack overflow and crash. Base case and progress toward it are non-negotiable.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "بحث ثنائي على غير مرتب",
          en: "Binary search on unsorted data",
        },
        body: {
          ar: "نتائج عبثية بلا خطأ ظاهر. الفرز شرط مسبق موثق ومتحقق.",
          en: "Absurd results with no visible error. Sorting is a documented, verified precondition.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "وسط آمن من الفيض",
          en: "Overflow-safe midpoint",
        },
        body: {
          ar: "(low + high) / 2 قد يفيض مع حدود ضخمة؛ low + (high - low) / 2 آمن دائمًا.",
          en: "(low + high) / 2 can overflow with huge bounds; low + (high - low) / 2 is always safe.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "فيبوناتشي تكراري آمن",
          en: "Safe iterative Fibonacci",
        },
        prompt: {
          ar: "احسب فيبوناتشي 10 بحلقة لا استدعاء ذاتي أسي واطبعه.",
          en: "Compute Fibonacci 10 with a loop, not exponential recursion, and print it.",
        },
        requirements: {
          ar: ["متغيران سابقان", "حلقة حتى 10"],
          en: ["Two previous variables", "Loop to 10"],
        },
        hint: {
          ar: "كل خطوة مجموع السابقين ثم إزاحة.",
          en: "Each step sums the previous two then shifts.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    long a = 0, b = 1;\n    for (int i = 0; i < 10; i++) {\n        long next = a + b;\n        a = b;\n        b = next;\n    }\n    printf("fib(10) = %ld\\n", a);\n    return 0;\n}\n',
          explanation: {
            ar: "فيبوناتشي 10 يساوي 55 بحلقة خطية سريعة.",
            en: "Fibonacci 10 equals 55 with a fast linear loop.",
          },
        },
      },
      {
        title: {
          ar: "بحث خطي بفهرس",
          en: "Linear search with index",
        },
        prompt: {
          ar: "ابحث خطيًا عن 7 في مصفوفة غير مرتبة واطبع فهرسه أو -1.",
          en: "Linearly search for 7 in an unsorted array and print its index or -1.",
        },
        requirements: {
          ar: ["مرور كامل", "خروج عند الوجود"],
          en: ["Full traversal", "Exit when found"],
        },
        hint: {
          ar: "أعد الفهرس عند أول مطابقة.",
          en: "Return the index at the first match.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int values[] = {5, 2, 9, 7, 1};\n    int found = -1;\n    for (int i = 0; i < 5; i++) {\n        if (values[i] == 7) { found = i; break; }\n    }\n    printf("Index: %d\\n", found);\n    return 0;\n}\n',
          explanation: {
            ar: "7 عند الفهرس 3 فيبحث خطيًا بلا شرط فرز.",
            en: "7 is at index 3, found linearly with no sorting precondition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استدعاء ذاتي حالة أساس وتقدم وعمق يحترم المكدّس.",
      "بحث ثنائي مرتب فقط ووسط آمن وكلفة لوغاريتمية.",
      "فقاعي تعليمي تربيعي وqsort إنتاجي.",
      "Big-O نمو: خطي وتربيعي ولوغاريتمي قرارات مختلفة.",
    ],
    takeawaysEn: [
      "Recursion needs a base case, progress, and stack-respecting depth.",
      "Binary search needs sorted data, safe midpoint, logarithmic cost.",
      "Bubble sort is educational quadratic; qsort is production.",
      "Big-O growth: linear, quadratic, and logarithmic are different decisions.",
    ],
    glossary: [
      {
        term: "Recursion",
        termAr: "الاستدعاء الذاتي",
        definition: {
          ar: "دالة تستدعي نفسها على مسألة أصغر حتى حالة أساس.",
          en: "A function calling itself on a smaller problem until a base case.",
        },
      },
      {
        term: "Base case",
        termAr: "حالة الأساس",
        definition: {
          ar: "شرط توقف الاستدعاء الذاتي وإرجاع مباشر.",
          en: "The recursion stopping condition returning directly.",
        },
      },
      {
        term: "Binary search",
        termAr: "البحث الثنائي",
        definition: {
          ar: "تنصيف مجال مرتب كل مقارنة حتى الوجود أو الفراغ.",
          en: "Halving a sorted range each comparison until found or empty.",
        },
      },
      {
        term: "Big-O",
        termAr: "ترميز النمو",
        definition: {
          ar: "وصف نمو كلفة خوارزمية مع حجم المدخل.",
          en: "Describing algorithm cost growth with input size.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nstatic long factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nstatic int binary_search(const int *values, size_t count, int key) {\n    size_t low = 0;\n    size_t high = count;\n    while (low < high) {\n        size_t mid = low + (high - low) / 2;\n        if (values[mid] == key) return (int)mid;\n        if (values[mid] < key) {\n            low = mid + 1;\n        } else {\n            high = mid;\n        }\n    }\n    return -1;\n}\n\nint main(void) {\n    printf("5! = %ld\\n", factorial(5));\n    int sorted[] = {2, 5, 8, 12, 16, 23, 38};\n    printf("Index of 16: %d\\n", binary_search(sorted, 7, 16));\n    printf("Index of 7: %d\\n", binary_search(sorted, 7, 7));\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "استدعاء ذاتي بلا حالة أساس ينتهي بـ؟",
        questionEn: "Recursion without a base case ends with?",
        optionsAr: [
          "فيض مكدّس وانهيار",
          "رجوع صفر",
          "توقف تلقائي آمن",
          "تحول لحلقة",
        ],
        optionsEn: [
          "Stack overflow and crash",
          "Returning zero",
          "Safe automatic stop",
          "Turning into a loop",
        ],
        answer: 0,
        explanationAr: "كل استدعاء إطار مكدّس جديد بلا توقف.",
        explanationEn: "Each call is a new stack frame with no stop.",
      },
      {
        questionAr: "بحث ثنائي على مليون مرتب يحتاج نحو؟",
        questionEn: "Binary search on a sorted million needs about?",
        optionsAr: ["مليون مقارنة", "20 مقارنة", "500 ألف", "مقارنة واحدة"],
        optionsEn: [
          "A million comparisons",
          "20 comparisons",
          "500 thousand",
          "One comparison",
        ],
        answer: 1,
        explanationAr: "التنصيف لوغاريتمي: 2^20 نحو مليون.",
        explanationEn: "Halving is logarithmic: 2^20 is about a million.",
      },
      {
        questionAr: "وسط بحث ثنائي آمن هو؟",
        questionEn: "Safe binary search midpoint is?",
        optionsAr: [
          "(low + high) / 2 دائمًا آمن",
          "high / 2",
          "low + (high - low) / 2",
          "low * high / 2",
        ],
        optionsEn: [
          "(low + high) / 2 always safe",
          "high / 2",
          "low + (high - low) / 2",
          "low * high / 2",
        ],
        answer: 2,
        explanationAr: "جمع الحدين قد يفيض مع قيم ضخمة.",
        explanationEn: "Summing bounds can overflow with huge values.",
      },
      {
        questionAr: "فرز فقاعي على 100 ألف عنصر؟",
        questionEn: "Bubble sort on 100 thousand elements?",
        optionsAr: [
          "فوري",
          "لوغاريتمي",
          "أسرع من qsort دائمًا",
          "تربيعي بطيء؛ استخدم qsort",
        ],
        optionsEn: [
          "Instant",
          "Logarithmic",
          "Always faster than qsort",
          "Quadratic and slow; use qsort",
        ],
        answer: 3,
        explanationAr: "O(n²) تنفجر مع الحجم.",
        explanationEn: "O(n²) explodes with size.",
      },
    ],
  },
  {
    slug: "c-error-handling-errno-secure-c",
    titleAr: "معالجة الأخطاء وerrno وC آمنة",
    titleEn: "Error handling, errno, and secure C",
    summaryAr:
      "أخطاء متوقعة لا انهيارات: قيمة إرجاع وerrno وstrerror وperror، تنظيف موارد بمسار خروج واحد، وC آمنة: حدود صريحة ورفض إدخال طويل وتحقق قبل ثقة، وقائمة مراجعة أمنية عملية.",
    summaryEn:
      "Expected errors, not crashes: return values, errno, strerror, and perror; resource cleanup with a single exit path; and secure C: explicit bounds, rejecting long input, validating before trusting, and a practical security review checklist.",
    duration: "90 دقيقة",
    source: "https://en.cppreference.com/w/c/error/errno",
    prerequisitesAr: ["السلوك غير المعرّف والملفات والمكتبة القياسية."],
    prerequisitesEn: ["Undefined behavior, files, and the standard library."],
    objectivesAr: [
      "فحص قيم إرجاع كل دالة قابلة للفشل وقراءة errno فورًا بعدها.",
      "شرح خطأ بـ strerror وperror برسائل مفيدة للمستخدم والمطور.",
      "تنظيف موارد متعددة بمسار خروج واحد دون تسرب أو تحرير مزدوج.",
      "تطبيق C آمنة: حدود صريحة ورفض طويل وتحقق إدخال قبل استخدام.",
      "مراجعة شيفرة بقائمة أمان ذاكرة وإدخال وموارد.",
    ],
    objectivesEn: [
      "Check return values of every failable function and read errno immediately after.",
      "Explain errors with strerror and perror in messages useful to user and developer.",
      "Clean up multiple resources with a single exit path, no leaks or double free.",
      "Apply secure C: explicit bounds, reject long input, validate before use.",
      "Review code with a memory, input, and resource security checklist.",
    ],
    explanationAr: [
      "C بلا استثناءات؛ الأخطاء تُبلَّغ بقيم إرجاع: NULL من fopen وmalloc، سالب من دوال كثيرة، وعدد عناصر من fread. errno متغير عام تضعه دوال المكتبة عند فشلها لسبب محدد؛ صفّره قبل استدعاء تريد فحصه واقرأه فورًا بعده لأن أي استدعاء تالٍ قد يغيّره. strerror(errno) نص السبب وperror تطبع بادئتك معه.",
      "تنظيف الموارد عند فشل منتصف الطريق فخ تسرب وتحرير مزدوج. نمط مسار الخروج الواحد: متغير حالة، وgoto cleanup يقفز لتنظيف مرتب عكسي الاكتساب مع فحص NULL قبل كل تحرير وإغلاق. goto هنا أداة تنظيف محترفة محصورة، لا قفز عشوائي في منطق البرنامج.",
      "C آمنة عقلية حدود: كل مخزن بسعة معلنة تمر معه، كل نسخ بفحص طول قبل، كل إدخال خارجي طوله ونوعه ومداه متحقق قبل ثقة، ورفض صريح بدل اقتطاع صامت يغيّر المعنى. قائمة مراجعة: تهيئة، حدود، فيض، ملكية وتحرير واحد، فحص إرجاع، دوال محدودة، وأسرار لا تُطبع في سجلات.",
    ],
    explanationEn: [
      "C has no exceptions; errors are reported by return values: NULL from fopen and malloc, negative from many functions, element counts from fread. errno is a global variable library functions set on failure to a specific reason; zero it before a call you want to check and read it immediately after, because any next call may change it. strerror(errno) is the reason text and perror prints your prefix with it.",
      "Cleaning up resources on mid-way failure is a leak and double-free trap. The single-exit-path pattern: a status variable and goto cleanup jumping to cleanup in reverse acquisition order, checking NULL before each free and close. goto here is a contained professional cleanup tool, not random jumping in program logic.",
      "Secure C is a bounds mindset: every buffer with a declared capacity traveling with it, every copy length-checked before, every external input's length, type, and range validated before trust, and explicit rejection instead of silent truncation changing meaning. Review checklist: initialization, bounds, overflow, ownership and single free, return checks, bounded functions, and secrets never printed to logs.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: errno يشرح فشلين",
          en: "Start here: errno explaining two failures",
        },
        paragraphs: {
          ar: [
            "عدد أضخم من long وملف غائب: فشلان متوقعان يُعالجان برسائل واضحة بلا انهيار، وerrno يُقرأ فور كل فشل.",
          ],
          en: [
            "A number larger than long and a missing file: two expected failures handled with clear messages and no crash, errno read immediately after each failure.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <string.h>\n\nint main(void) {\n    const char *text = "99999999999999999999";\n    errno = 0;\n    char *end = NULL;\n    long value = strtol(text, &end, 10);\n    if (errno == ERANGE) {\n        printf("Out of range: %s\\n", strerror(errno));\n    } else {\n        printf("Value: %ld\\n", value);\n    }\n    FILE *file = fopen("no-such-file-xyz.txt", "r");\n    if (file == NULL) {\n        printf("fopen failed: %s\\n", strerror(errno));\n    } else {\n        fclose(file);\n    }\n    return 0;\n}\n',
          expectedOutput:
            "Out of range: Numerical result out of range\nfopen failed: No such file or directory",
          explanation: {
            ar: "(1) `errno = 0;` قبل strtol لأن نجاحها لا يصفّره. (2) فيض المدى يضع ERANGE وstrerror تشرحه نصيًا. (3) fopen ملف غائب ترجع NULL وerrno سببها ENOENT يشرح No such file. (4) البرنامج ينتهي بنظافة رغم الفشلين لأنهما متوقعان ومعالجان.",
            en: "(1) `errno = 0;` before strtol because success does not zero it. (2) Range overflow sets ERANGE and strerror explains it in text. (3) fopen of a missing file returns NULL with errno ENOENT explaining No such file. (4) The program ends cleanly despite two failures because they are expected and handled.",
          },
        },
      },
      {
        title: {
          ar: "نسخ آمن يرفض الطويل صراحة",
          en: "Safe copy rejecting long input explicitly",
        },
        paragraphs: {
          ar: [
            "دالة نسخ بسعة صريحة: تقبل ما يتسع وترفض ما لا يتسع دون اقتطاع صامت أو فيض، والمخزن يبقى سليمًا بعد الرفض.",
          ],
          en: [
            "A copy function with explicit capacity: accepts what fits and rejects what does not, with no silent truncation or overflow, and the buffer stays intact after rejection.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <string.h>\n#include <stdbool.h>\n\nstatic bool copy_name(char *destination, size_t capacity, const char *source) {\n    size_t length = strlen(source);\n    if (length + 1 > capacity) return false;\n    memcpy(destination, source, length + 1);\n    return true;\n}\n\nint main(void) {\n    char small[8];\n    printf("Copy Sara? %s\\n", copy_name(small, sizeof(small), "Sara") ? "yes" : "no");\n    printf("Stored: %s\\n", small);\n    printf("Copy Alexander? %s\\n",\n           copy_name(small, sizeof(small), "Alexander") ? "yes" : "no");\n    printf("Still: %s\\n", small);\n    return 0;\n}\n',
          expectedOutput:
            "Copy Sara? yes\nStored: Sara\nCopy Alexander? no\nStill: Sara",
          explanation: {
            ar: "(1) السعة تمر مع المخزن معاملًا صريحًا. (2) فحص length + 1 > capacity قبل أي نسخ يشمل الخاتمة. (3) الرفض يرجع false دون لمس الوجهة. (4) القبول ينسخ بالخاتمة memcpy دقيقة الحجم.",
            en: "(1) Capacity travels with the buffer as an explicit parameter. (2) Checking length + 1 > capacity before any copy includes the terminator. (3) Rejection returns false without touching the destination. (4) Acceptance copies with the terminator by exact-size memcpy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قراءة errno متأخرًا",
          en: "Reading errno late",
        },
        body: {
          ar: "استدعاء مكتبة تالٍ قد يغيّر errno. اقرأه أو احفظه فور الفشل مباشرة.",
          en: "A next library call may change errno. Read or save it immediately after failure.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "اقتطاع صامت يغيّر المعنى",
          en: "Silent truncation changes meaning",
        },
        body: {
          ar: "اسم مقتطع قد يصبح هوية أخرى. ارفض الطويل صراحة أو وثّق اقتطاعًا مقصودًا بوعي.",
          en: "A truncated name may become another identity. Reject long input explicitly or consciously document intended truncation.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "goto تنظيف محصور",
          en: "Contained cleanup goto",
        },
        body: {
          ar: "مسار خروج واحد بتنظيف عكسي الاكتساب نمط محترف؛ الخطر قفزات منطق عشوائية لا تنظيف منضبط.",
          en: "A single exit path with reverse-acquisition cleanup is a professional pattern; the danger is random logic jumps, not disciplined cleanup.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "فتح آمن برسالة",
          en: "Safe open with a message",
        },
        prompt: {
          ar: "حاول فتح ملف غائب واطبع perror ببادئة واضحة واخرج بحالة 1 دون انهيار.",
          en: "Try opening a missing file, print perror with a clear prefix, and exit with status 1 without crashing.",
        },
        requirements: {
          ar: ["فحص NULL", "perror ببادئة"],
          en: ["NULL check", "perror with prefix"],
        },
        hint: {
          ar: 'perror("open config") تطبع البادئة والسبب.',
          en: 'perror("open config") prints prefix and reason.',
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    FILE *file = fopen("missing-config.txt", "r");\n    if (file == NULL) {\n        perror("open config");\n        return 1;\n    }\n    fclose(file);\n    return 0;\n}\n',
          explanation: {
            ar: "الفشل متوقع ومعالج برسالة وحالة خروج واضحة.",
            en: "Failure is expected and handled with a message and clear exit status.",
          },
        },
      },
      {
        title: {
          ar: "تنظيف بمسار واحد",
          en: "Single-path cleanup",
        },
        prompt: {
          ar: "خصّص ذاكرة وافتح ملفًا مؤقتًا للكتابة ونظفهما بمسار cleanup واحد عند أي فشل.",
          en: "Allocate memory and open a temporary file for writing, cleaning both via one cleanup path on any failure.",
        },
        requirements: {
          ar: ["فحص كل اكتساب", "تنظيف عكسي بفحص NULL"],
          en: ["Check each acquisition", "Reverse cleanup with NULL checks"],
        },
        hint: {
          ar: "goto cleanup بعد تعيين حالة فشل.",
          en: "goto cleanup after setting a failure status.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int status = 1;\n    int *values = NULL;\n    FILE *file = NULL;\n    values = malloc(4 * sizeof(*values));\n    if (values == NULL) goto cleanup;\n    file = fopen("temp-output.txt", "w");\n    if (file == NULL) goto cleanup;\n    fprintf(file, "ok\\n");\n    status = 0;\ncleanup:\n    if (file != NULL) fclose(file);\n    free(values);\n    printf("Status: %d\\n", status);\n    return status;\n}\n',
          explanation: {
            ar: "تنظيف واحد يعالج كل مسارات الفشل والنجاح بلا تسرب أو مزدوج.",
            en: "One cleanup handles every failure and success path with no leak or double free.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أخطاء C قيم إرجاع وerrno يُقرأ فورًا ويُشرح بـ strerror.",
      "تنظيف موارد بمسار خروج واحد عكسي الاكتساب.",
      "حدود صريحة ورفض طويل وتحقق إدخال قبل ثقة.",
      "قائمة مراجعة أمان قبل كل تسليم.",
    ],
    takeawaysEn: [
      "C errors are return values; errno is read immediately and explained by strerror.",
      "Resource cleanup by a single reverse-acquisition exit path.",
      "Explicit bounds, reject long input, validate before trust.",
      "A security review checklist before every delivery.",
    ],
    glossary: [
      {
        term: "errno",
        termAr: "رقم الخطأ",
        definition: {
          ar: "متغير عام يضع سبب آخر فشل مكتبة.",
          en: "Global variable holding the last library failure reason.",
        },
      },
      {
        term: "perror",
        termAr: "طباعة الخطأ",
        definition: {
          ar: "تطبع بادئة وسبب errno نصيًا.",
          en: "Prints a prefix and the errno reason in text.",
        },
      },
      {
        term: "Cleanup path",
        termAr: "مسار التنظيف",
        definition: {
          ar: "خروج واحد يحرر الموارد بترتيب عكسي الاكتساب.",
          en: "A single exit freeing resources in reverse acquisition order.",
        },
      },
      {
        term: "Input validation",
        termAr: "تحقق الإدخال",
        definition: {
          ar: "فحص طول ونوع ومدى إدخال خارجي قبل استخدامه.",
          en: "Checking external input length, type, and range before use.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <string.h>\n\nint main(void) {\n    const char *text = "99999999999999999999";\n    errno = 0;\n    char *end = NULL;\n    long value = strtol(text, &end, 10);\n    if (errno == ERANGE) {\n        printf("Out of range: %s\\n", strerror(errno));\n    } else {\n        printf("Value: %ld\\n", value);\n    }\n    FILE *file = fopen("no-such-file-xyz.txt", "r");\n    if (file == NULL) {\n        printf("fopen failed: %s\\n", strerror(errno));\n    } else {\n        fclose(file);\n    }\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "متى تقرأ errno؟",
        questionEn: "When do you read errno?",
        optionsAr: [
          "فور فشل الاستدعاء قبل أي استدعاء تالٍ",
          "في نهاية البرنامج",
          "قبل الاستدعاء فقط",
          "أبدًا",
        ],
        optionsEn: [
          "Immediately after the failed call, before any next call",
          "At program end",
          "Only before the call",
          "Never",
        ],
        answer: 0,
        explanationAr: "استدعاء تالٍ قد يغيّره.",
        explanationEn: "A next call may change it.",
      },
      {
        questionAr: "strerror(errno) تعطي؟",
        questionEn: "strerror(errno) gives?",
        optionsAr: [
          "رقم الخطأ",
          "نص سبب الخطأ البشري",
          "إصلاحًا تلقائيًا",
          "اسم الدالة",
        ],
        optionsEn: [
          "The error number",
          "The human error reason text",
          "An automatic fix",
          "The function name",
        ],
        answer: 1,
        explanationAr: "رسائل واضحة للمستخدم والمطور.",
        explanationEn: "Clear messages for user and developer.",
      },
      {
        questionAr: "إدخال أطول من المخزن احترافيًا؟",
        questionEn: "Input longer than the buffer professionally?",
        optionsAr: [
          "اقتطاع صامت دائمًا",
          "فيض مقبول",
          "رفض صريح بفحص طول قبل نسخ",
          "تجاهل الفحص",
        ],
        optionsEn: [
          "Always silent truncation",
          "Acceptable overflow",
          "Explicit rejection with a length check before copying",
          "Ignore the check",
        ],
        answer: 2,
        explanationAr: "الاقتطاع الصامت يغيّر المعنى وقد يخفي هجومًا.",
        explanationEn:
          "Silent truncation changes meaning and may hide an attack.",
      },
      {
        questionAr: "goto cleanup نمط؟",
        questionEn: "goto cleanup is a pattern for?",
        optionsAr: [
          "قفز منطق عشوائي",
          "استبدال الدوال",
          "تسريع فقط",
          "تنظيف موارد بمسار خروج واحد منضبط",
        ],
        optionsEn: [
          "Random logic jumping",
          "Replacing functions",
          "Speed only",
          "Resource cleanup by one disciplined exit path",
        ],
        answer: 3,
        explanationAr: "محصور بالتنظيف عكسي الاكتساب.",
        explanationEn: "Contained to reverse-acquisition cleanup.",
      },
    ],
  },
];
