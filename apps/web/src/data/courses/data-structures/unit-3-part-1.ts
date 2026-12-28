import type { CourseLesson } from "@/data/course-types";

export const dataStructuresUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "graphs-representations",
    titleAr:
      "الرسوم البيانية: عقد وحواف وشبكات حولك (Graphs: Vertices, Edges, and Networks Around You)",
    titleEn: "Graphs: vertices, edges, and networks around you",
    summaryAr:
      "الرسم البياني (Graph) عقد (Vertices) تصلها حواف (Edges)، موجهة أو غير موجهة، موزونة أو لا. ستتعلم قائمة المجاورة (Adjacency List) ومصفوفة المجاورة ومتى تختار كلًا.",
    summaryEn:
      "A graph is vertices connected by edges, directed or undirected, weighted or not. You will learn adjacency lists and adjacency matrices and when to choose each.",
    duration: "90 دقيقة",
    source: "https://algs4.cs.princeton.edu/41graph/",
    prerequisitesAr: [
      "الدرس السابق: الأشجار المتوازنة وB-tree والتراي: ارتفاع صغير دائمًا (Balanced Trees, B-Trees, and Tries).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Balanced trees, B-trees, and tries: always small height.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف عقدة وحافة ودرجة ومسار ودورة.",
      "تمييز موجه وغير موجه وموزون وغير موزون.",
      "بناء قائمة مجاورة بقاموس قوائم.",
      "بناء مصفوفة مجاورة وقراءة حافة.",
      "اختيار تمثيل بحسب كثافة الحواف والعمليات.",
    ],
    objectivesEn: [
      "Define vertex, edge, degree, path, cycle.",
      "Distinguish directed/undirected and weighted/unweighted.",
      "Build an adjacency list with a dict of lists.",
      "Build an adjacency matrix and read an edge.",
      "Choose representation by edge density and operations.",
    ],
    explanationAr: [
      "مدن وطرق، أصدقاء وعلاقات، صفحات وروابط: أشياء وروابط بينها. الرسم البياني (Graph) عقد (Vertices) تمثل الأشياء وحواف (Edges) تمثل الروابط. درجة (Degree) عقدة عدد حوافها، ومسار (Path) تتابع حواف، ودورة (Cycle) مسار يعود لبدايته. الشجرة رسم خاص بلا دورات ومتصل.",
      "حافة موجهة (Directed) باتجاه واحد كمتابعة حساب أو طريق باتجاه واحد، وغير موجهة (Undirected) باتجاهين كصداقة أو طريق مزدوج. وموزونة (Weighted) تحمل كلفة كمسافة أو زمن، وغير موزونة مجرد وجود رابط. أربعة قرارات تصف أي شبكة قبل أي خوارزمية.",
      "قائمة المجاورة (Adjacency List): لكل عقدة قائمة جيرانها، ذاكرة O(V+E) حيث V عدد العقد وE عدد الحواف، ومثالية لشبكات خفيفة الحواف (Sparse) كمعظم الواقع. مصفوفة المجاورة (Adjacency Matrix): جدول V×V خانته وجود حافة أو وزنها، فحص حافة O(1) لكن ذاكرة O(V²) تنفجر عند كبر V وتناسب شبكات كثيفة (Dense).",
      "في Python قاموس قوائم أو مجموعات أبسط قائمة مجاورة: مفتاح عقدة وقيمة جيرانها. حافة غير موجهة تُسجل في الطرفين، وموجهة في مصدرها فقط. نسيان الطرف الثاني أشهر خطأ تمثيل يجعل طريقًا ذا اتجاهين يبدو باتجاه واحد.",
    ],
    explanationEn: [
      "Cities and roads, friends and relations, pages and links: things and connections between them. A graph is vertices for things and edges for connections. A vertex's degree is its edge count, a path is an edge sequence, a cycle is a path returning to its start. A tree is a special acyclic connected graph.",
      "A directed edge goes one way, like following an account or a one-way road; undirected goes both ways, like friendship or a two-way road. Weighted edges carry a cost like distance or time; unweighted merely existence. Four decisions describe any network before any algorithm.",
      "An adjacency list gives each vertex its neighbor list, memory O(V+E) where V is vertex count and E edge count, ideal for sparse networks like most reality. An adjacency matrix is a V×V table whose cell holds edge existence or weight; edge check O(1) but memory O(V²) explodes as V grows, fitting dense networks.",
      "In Python a dict of lists or sets is the simplest adjacency list: vertex key, neighbors value. An undirected edge is recorded at both ends, directed only at its source. Forgetting the second end is the famous representation bug making a two-way road look one-way.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مدن وطرق (Start here: cities and roads)",
          en: "Start here: an easy example first—cities and roads",
        },
        paragraphs: {
          ar: [
            "ثلاث مدن وطريقان في قاموس مجاورة: كل مدينة وجيرانها المباشرون.",
            "شرح سطرًا سطرًا: (1) graph قاموس: Cairo مفتاح وقيمته قائمة جيرانها Alexandria وGiza. (2) Alexandria جارها Cairo فقط؛ لاحظ الطريق مسجل في الطرفين لأنه غير موجه. (3) Giza جارها Cairo. (4) نعرض جيران Cairo. (5) نعرض درجة Cairo بعدد جيرانها. جرّب إضافة طريق Alexandria-Giza في الطرفين.",
          ],
          en: [
            "Three cities and two roads in an adjacency dict: each city and its direct neighbors.",
            "Line by line: (1) graph is a dict: Cairo key, its value neighbor list Alexandria and Giza. (2) Alexandria's neighbor is Cairo only; note the road recorded at both ends because undirected. (3) Giza's neighbor is Cairo. (4) Show Cairo's neighbors. (5) Show Cairo's degree as neighbor count. Try adding an Alexandria-Giza road at both ends.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'graph = {"Cairo": ["Alexandria", "Giza"], "Alexandria": ["Cairo"], "Giza": ["Cairo"]}\nprint("Cairo neighbors:", graph["Cairo"])\nprint("Cairo degree:", len(graph["Cairo"]))',
          explanation: {
            ar: "قائمة مجاورة مدن ودرجة عقدة.",
            en: "City adjacency list and vertex degree.",
          },
          expectedOutput:
            "Cairo neighbors: ['Alexandria', 'Giza']\nCairo degree: 2",
        },
        table: {
          title: {
            ar: "قرار: قائمة مجاورة أم مصفوفة؟ (Decision: adjacency list or matrix?)",
            en: "Decision: adjacency list or matrix?",
          },
          headers: {
            ar: ["الحالة", "التمثيل", "لماذا"],
            en: ["Case", "Representation", "Why"],
          },
          rows: [
            {
              cellsAr: ["شبكة خفيفة كبيرة", "قائمة مجاورة", "ذاكرة O(V+E)"],
              cellsEn: [
                "Large sparse network",
                "Adjacency list",
                "O(V+E) memory",
              ],
            },
            {
              cellsAr: ["فحص حافة متكرر كثيف", "مصفوفة", "فحص O(1) خانة"],
              cellsEn: [
                "Frequent dense edge checks",
                "Matrix",
                "O(1) cell check",
              ],
            },
            {
              cellsAr: ["جيران عقدة دائمًا", "قائمة مجاورة", "قائمتها جاهزة"],
              cellsEn: [
                "Always a vertex's neighbors",
                "Adjacency list",
                "Its list is ready",
              ],
            },
            {
              cellsAr: ["V صغير وحواف كثيرة", "مصفوفة", "V² مقبولة"],
              cellsEn: ["Small V, many edges", "Matrix", "V² acceptable"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سجّل غير الموجه مرتين",
            en: "Tip: record undirected twice",
          },
          body: {
            ar: "حافة غير موجهة في قائمة طرفيها معًا، أو ابنِ دالة add_edge تفعلها حتى لا تنسى. الموجهة في مصدرها فقط عمدًا.",
            en: "An undirected edge goes in both ends' lists, or build an add_edge function doing it so you never forget. Directed goes in its source only, deliberately.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفة مجاورة وفحص حافة (Adjacency matrix and edge check)",
          en: "Adjacency matrix and edge check",
        },
        paragraphs: {
          ar: [
            "ثلاث عقد مرقمة 0 و1 و2 وجدول 1 يعني حافة و0 يعني لا حافة. فحص أي حافة قراءة خانة.",
            "شرح سطرًا سطرًا: (1) matrix قائمة قوائم: صف لكل عقدة. (2) نعرض خانة صف 0 عمود 1: حافة موجودة 1. (3) خانة صف 1 عمود 2: لا حافة 0. (4) نعرض المصفوفة كاملة. تناظر الجدول حول القطر علامة غير موجه؛ موجه قد لا يتناظر.",
          ],
          en: [
            "Three vertices numbered 0, 1, 2 and a table where 1 means edge, 0 no edge. Checking any edge reads a cell.",
            "Line by line: (1) matrix is a list of lists: a row per vertex. (2) Show row 0 column 1 cell: edge exists, 1. (3) Row 1 column 2 cell: no edge, 0. (4) Show the whole matrix. Table symmetry around the diagonal marks undirected; directed may not symmetrize.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'matrix = [[0, 1, 1], [1, 0, 0], [1, 0, 0]]\nprint("edge 0-1:", matrix[0][1])\nprint("edge 1-2:", matrix[1][2])\nprint(matrix)',
          explanation: {
            ar: "مصفوفة مجاورة وفحص خانة.",
            en: "Adjacency matrix and cell check.",
          },
          expectedOutput:
            "edge 0-1: 1\nedge 1-2: 0\n[[0, 1, 1], [1, 0, 0], [1, 0, 0]]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: ذاكرة V² تنفجر",
            en: "Warning: V² memory explodes",
          },
          body: {
            ar: "مليون عقدة مصفوفتها تريليون خانة مستحيلة. شبكات واقعية خفيفة وقائمة مجاورة هي الأصل.",
            en: "A million vertices make a trillion-cell matrix impossible. Real networks are sparse; adjacency lists are the default.",
          },
        },
      },
      {
        title: {
          ar: "حواف موزونة وموجهة (Weighted and directed edges)",
          en: "Weighted and directed edges",
        },
        paragraphs: {
          ar: [
            "طريق بمسافة ومتابعة باتجاه: قاموس جيران بقيم أوزان يمثل موزونًا، وتسجيل طرف واحد يمثل موجهًا.",
            "شرح سطرًا سطرًا: (1) routes قاموس عقدة لقاموس جار-مسافة. (2) نعرض مسافة Cairo إلى Giza ببحثين متتاليين. (3) follows موجه: Sara تتابع Omar فتسجل عندها فقط. (4) نعرض من تتابعهم Sara. (5) نعرض من يتابعهم Omar: قائمة فارغة، فالاتجاه واحد فعلًا.",
          ],
          en: [
            "A road with distance and a one-way follow: neighbor dict with weight values represents weighted; recording one end represents directed.",
            "Line by line: (1) routes maps a vertex to a neighbor-distance dict. (2) Show Cairo-to-Giza distance by two chained lookups. (3) follows is directed: Sara follows Omar, recorded only at her. (4) Show whom Sara follows. (5) Show whom Omar follows: empty list, so truly one-way.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'routes = {"Cairo": {"Giza": 20, "Alexandria": 220}, "Giza": {"Cairo": 20}}\nprint("Cairo to Giza km:", routes["Cairo"]["Giza"])\nfollows = {"Sara": ["Omar"], "Omar": []}\nprint("Sara follows:", follows["Sara"])\nprint("Omar follows:", follows["Omar"])',
          explanation: {
            ar: "وزن مسافة واتجاه متابعة.",
            en: "Distance weight and follow direction.",
          },
          expectedOutput:
            "Cairo to Giza km: 20\nSara follows: ['Omar']\nOmar follows: []",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: V وE لغة الكلفة",
            en: "Note: V and E are cost language",
          },
          body: {
            ar: "كلف رسوم تُكتب بـV عقد وE حواف: مرور O(V+E) يزور كل عقدة وحافة مرة. احفظ الرمزين لدرسين تاليين.",
            en: "Graph costs are written with V vertices and E edges: O(V+E) traversal visits each vertex and edge once. Keep both symbols for the next two lessons.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسجيل غير موجه بطرف واحد",
          en: "Mistake: recording undirected at one end",
        },
        body: {
          ar: "يبدو الطريق باتجاه واحد وتضيع عودة. سجّل الطرفين أو دالة إضافة موحدة.",
          en: "The road looks one-way and return is lost. Record both ends or use one add function.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصفوفة لشبكة ضخمة خفيفة",
          en: "Mistake: matrix for a huge sparse network",
        },
        body: {
          ar: "ذاكرة V² مقابل حواف قليلة. قائمة مجاورة O(V+E).",
          en: "V² memory for few edges. Adjacency list is O(V+E).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط درجة ومسار",
          en: "Mistake: confusing degree and path",
        },
        body: {
          ar: "الدرجة حواف عقدة واحدة، والمسار تتابع عبر عقد. مصطلحان مختلفان تمامًا.",
          en: "Degree is one vertex's edges; a path sequences across vertices. Wholly different terms.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أضف حافة بطرفيها",
          en: "Exercise: add an edge at both ends",
        },
        prompt: {
          ar: "رسم مدينتين بلا طريق، أضف طريقًا بينهما في الطرفين واعرض الرسم.",
          en: "Two-city graph with no road; add a road between them at both ends and show the graph.",
        },
        requirements: {
          ar: ["append في قائمة كل طرف."],
          en: ["append in each end's list."],
        },
        hint: {
          ar: "غير موجه يعني تسجيلين.",
          en: "Undirected means two recordings.",
        },
        solution: {
          language: "python",
          code: 'graph = {"Cairo": [], "Giza": []}\ngraph["Cairo"].append("Giza")\ngraph["Giza"].append("Cairo")\nprint(graph)',
          explanation: {
            ar: "حافة غير موجهة بطرفين.",
            en: "Undirected edge at both ends.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ الحواف",
          en: "Exercise: count the edges",
        },
        prompt: {
          ar: "قائمة مجاورة مثلث: مجموع أطوال القوائم مقسومًا على 2 هو عدد الحواف غير الموجهة.",
          en: "Triangle adjacency list: sum of list lengths divided by 2 is undirected edge count.",
        },
        requirements: {
          ar: ["كل حافة مسجلة مرتين."],
          en: ["Each edge recorded twice."],
        },
        hint: {
          ar: "اقسم على 2 بعد الجمع.",
          en: "Divide by 2 after summing.",
        },
        solution: {
          language: "python",
          code: 'graph = {"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"]}\ntotal = sum(len(neighbors) for neighbors in graph.values())\nprint(total // 2)',
          explanation: {
            ar: "عدّ حواف من درجات.",
            en: "Edge counting from degrees.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرسم عقد وحواف، والشجرة رسم متصل بلا دورات.",
      "موجه باتجاه، وموزون بكلفة، وقراران يصفان الشبكة.",
      "قائمة مجاورة O(V+E) للخفيف، ومصفوفة O(V²) للكثيف.",
      "غير موجه يسجل بطرفيه وموجه بمصدره.",
      "درجة عقدة حوافها، ومسار تتابع، ودورة عودة لبداية.",
    ],
    takeawaysEn: [
      "A graph is vertices and edges; a tree is connected and acyclic.",
      "Directed has direction, weighted has cost; two decisions describe a network.",
      "Adjacency list O(V+E) for sparse; matrix O(V²) for dense.",
      "Undirected records at both ends; directed at its source.",
      "Degree is a vertex's edges; path sequences; cycle returns to start.",
    ],
    glossary: [
      {
        term: "Graph",
        definition: {
          ar: "رسم بياني: عقد وحواف بينها.",
          en: "Vertices and edges between them.",
        },
      },
      {
        term: "Vertex / Edge",
        definition: {
          ar: "عقدة شيء وحافة رابط بين شيئين.",
          en: "Vertex a thing; edge a connection.",
        },
      },
      {
        term: "Directed / Weighted",
        definition: {
          ar: "موجه باتجاه وموزون بكلفة.",
          en: "Directed has direction; weighted has cost.",
        },
      },
      {
        term: "Adjacency list",
        definition: {
          ar: "قائمة مجاورة: جيران كل عقدة.",
          en: "Each vertex's neighbors.",
        },
      },
      {
        term: "Adjacency matrix",
        definition: {
          ar: "مصفوفة مجاورة: جدول وجود الحواف.",
          en: "Table of edge existence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — adjacency list demo\ngraph = {"Cairo": ["Alexandria", "Giza"], "Alexandria": ["Cairo"], "Giza": ["Cairo"]}\nfor city, neighbors in graph.items():\n    print(city, "->", neighbors)',
    quiz: [
      {
        questionAr: "صداقة متبادلة تمثل حافة؟",
        questionEn: "Mutual friendship is which edge?",
        optionsAr: ["موجهة", "موزونة حتمًا", "غير موجهة", "دورة"],
        optionsEn: [
          "Directed",
          "Necessarily weighted",
          "Undirected",
          "A cycle",
        ],
        answer: 2,
        explanationAr: "اتجاهان معًا.",
        explanationEn: "Both directions together.",
      },
      {
        questionAr: "شبكة مليون عقدة وحواف قليلة: تمثيل؟",
        questionEn: "Million-vertex sparse network: representation?",
        optionsAr: ["مصفوفة V²", "مكدس", "شجرة بحث", "قائمة مجاورة O(V+E)"],
        optionsEn: [
          "V² matrix",
          "Stack",
          "Search tree",
          "Adjacency list O(V+E)",
        ],
        answer: 3,
        explanationAr: "ذاكرة بحجم الحواف الفعلية.",
        explanationEn: "Memory sized to actual edges.",
      },
      {
        questionAr: "فحص حافة في مصفوفة مجاورة كلفته؟",
        questionEn: "Edge check in an adjacency matrix costs?",
        optionsAr: ["O(1) خانة", "O(V)", "O(E)", "O(log V)"],
        optionsEn: ["O(1) cell", "O(V)", "O(E)", "O(log V)"],
        answer: 0,
        explanationAr: "قراءة خانة صف وعمود مباشرة.",
        explanationEn: "Direct row-column cell read.",
      },
      {
        questionAr: "نسيت تسجيل طرف ثانٍ لحافة غير موجهة: الأثر؟",
        questionEn: "Forgot an undirected edge's second end: effect?",
        optionsAr: [
          "لا أثر",
          "طريق يبدو باتجاه واحد",
          "حواف تتضاعف",
          "عقد تختفي",
        ],
        optionsEn: [
          "No effect",
          "Road looks one-way",
          "Edges double",
          "Vertices vanish",
        ],
        answer: 1,
        explanationAr: "عودة الطريق تضيع من التمثيل.",
        explanationEn: "The road's return vanishes from representation.",
      },
    ],
  },
  {
    slug: "graph-traversal-bfs-dfs",
    titleAr:
      "مرور الرسوم: بحث العرض والعمق والمكونات (Graph Traversal: BFS, DFS, and Components)",
    titleEn: "Graph traversal: BFS, DFS, and components",
    summaryAr:
      "بحث العرض (BFS) بطابور يزور الأقرب أولًا ويجد أقصر طريق بلا أوزان، وبحث العمق (DFS) بمكدس أو تكرار يغوص فرعًا كاملًا. مجموعة مُزارة (Visited) تمنع الدوران الأبدي في الدورات.",
    summaryEn:
      "Breadth-first search with a queue visits nearest first and finds unweighted shortest paths; depth-first with a stack or recursion dives a full branch. A visited set prevents eternal cycling.",
    duration: "95 دقيقة",
    source: "https://algs4.cs.princeton.edu/41graph/",
    prerequisitesAr: [
      "الدرس السابق: الرسوم البيانية: عقد وحواف وشبكات حولك (Graphs: Vertices, Edges, and Networks Around You).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Graphs: vertices, edges, and networks around you.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تنفيذ BFS بطابور ومجموعة مُزارة.",
      "تنفيذ DFS بتكرار أو مكدس صريح.",
      "استخراج أقصر طريق بلا أوزان من BFS بأباء.",
      "عدّ مكونات متصلة بمرور متكرر.",
      "مقارنة كلفة O(V+E) وذاكرة كل بحث.",
    ],
    objectivesEn: [
      "Implement BFS with queue and visited set.",
      "Implement DFS recursively or with an explicit stack.",
      "Extract unweighted shortest path from BFS parents.",
      "Count connected components by repeated traversal.",
      "Compare O(V+E) cost and each search's memory.",
    ],
    explanationAr: [
      "رسم فيه دورات: مشي بلا ذاكرة يدور أبدًا. مجموعة المُزارة (Visited Set) تسجل عقدًا رأيناها فلا نعيد دفعها. كل مرور سليم يزور كل عقدة مرة ويفحص كل حافة مرة أو مرتين: O(V+E).",
      "بحث العرض (Breadth-First Search) طابور FIFO: ابدأ بعقدة، وزر جيرانها، ثم جيران جيرانها، مستوى بعد مستوى كتموج ماء. أول وصول لهدف هو أقصر طريق بعدد الحواف في رسم بلا أوزان، لأن الأقرب يُزار أولًا حتمًا. حفظ أب كل عقدة يعيد بناء الطريق.",
      "بحث العمق (Depth-First Search) مكدس أو تكرار: اغص فرعًا حتى نهايته ثم ارجع. يصلح لاكتشاف دورات وترتيب تبعيات واستكشاف متاهات وعدّ مكونات. لا يضمن أقصر طريق؛ يضمن استكشافًا كاملًا بذاكرة عمق.",
      "المكونات المتصلة (Connected Components) جزر الرسم: مرور من عقدة يغطي جزيرتها، وبدء مرور جديد من غير مُزارة يعدّ جزيرة أخرى. شبكة اجتماعية منفصلة المجموعات وخرائط جزر وتبعيات منفصلة كلها مكونات.",
    ],
    explanationEn: [
      "A graph has cycles: walking without memory loops forever. The visited set records seen vertices so we never enqueue them again. Every sound traversal visits each vertex once and examines each edge once or twice: O(V+E).",
      "Breadth-first search is a FIFO queue: start at a vertex, visit its neighbors, then neighbors of neighbors, level by level like water ripples. First arrival at a target is the shortest path by edge count in an unweighted graph, because nearest is visited first necessarily. Saving each vertex's parent rebuilds the path.",
      "Depth-first search is a stack or recursion: dive a branch to its end, then backtrack. It suits cycle detection, dependency ordering, maze exploration, and component counting. It guarantees no shortest path; it guarantees complete exploration with depth memory.",
      "Connected components are the graph's islands: traversal from a vertex covers its island; starting anew from an unvisited vertex counts another island. Disconnected social groups, island maps, and separate dependencies are all components.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — BFS من مدينة (Start here: BFS from a city)",
          en: "Start here: an easy example first—BFS from a city",
        },
        paragraphs: {
          ar: [
            "رسم مدن صغير وبحث عرض من Cairo: جيرانها أولًا ثم جيران جيرانها.",
            "شرح سطرًا سطرًا: (1) استيراد deque طابورًا. (2) رسم مجاورة أربع مدن. (3) طابور يبدأ بـCairo. (4) مجموعة مُزارة فيها Cairo حتى لا تعاد. (5) كرّر ما دام الطابور غير فارغ. (6) خذ مقدمة الطابور مدينة حالية. (7) اعرضها بترتيب الزيارة. (8) for تمر على جيرانها. (9) إن جار غير مُزار. (10) علّمه مُزارًا فورًا عند الدفع لا عند الأخذ حتى لا يدفع مرتين. (11) ادفعه خلف الطابور. ترتيب العرض مستويات قرب.",
          ],
          en: [
            "A small city graph and breadth search from Cairo: its neighbors first, then their neighbors.",
            "Line by line: (1) Import deque as queue. (2) Four-city adjacency graph. (3) Queue starting with Cairo. (4) Visited set containing Cairo so it never repeats. (5) Repeat while queue non-empty. (6) Take queue front as current city. (7) Show it in visit order. (8) for visits its neighbors. (9) If a neighbor is unvisited. (10) Mark visited immediately at enqueue, not dequeue, so it never enqueues twice. (11) Enqueue it at the back. Display order is closeness levels.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\ngraph = {"Cairo": ["Giza", "Alexandria"], "Giza": ["Cairo", "Fayoum"], "Alexandria": ["Cairo"], "Fayoum": ["Giza"]}\nqueue = deque(["Cairo"])\nvisited = {"Cairo"}\nwhile queue:\n    city = queue.popleft()\n    print(city)\n    for neighbor in graph[city]:\n        if neighbor not in visited:\n            visited.add(neighbor)\n            queue.append(neighbor)',
          explanation: {
            ar: "BFS يزور بمستويات القرب.",
            en: "BFS visits by closeness levels.",
          },
          expectedOutput: "Cairo\nGiza\nAlexandria\nFayoum",
        },
        table: {
          title: {
            ar: "قرار: عرض أم عمق؟ (Decision: breadth or depth?)",
            en: "Decision: breadth or depth?",
          },
          headers: {
            ar: ["الحاجة", "البحث", "لماذا"],
            en: ["Need", "Search", "Why"],
          },
          rows: [
            {
              cellsAr: ["أقصر طريق بلا أوزان", "BFS", "الأقرب يُزار أولًا"],
              cellsEn: [
                "Unweighted shortest path",
                "BFS",
                "Nearest visited first",
              ],
            },
            {
              cellsAr: ["اكتشاف دورة وتبعيات", "DFS", "غوص وعودة تكشف رجوعًا"],
              cellsEn: [
                "Cycle and dependency discovery",
                "DFS",
                "Dive and backtrack reveal returns",
              ],
            },
            {
              cellsAr: ["أقرب هدف مجهول العمق", "BFS", "مستوى قبل مستوى"],
              cellsEn: [
                "Nearest unknown-depth target",
                "BFS",
                "Level before level",
              ],
            },
            {
              cellsAr: ["ذاكرة عمق صغيرة", "DFS", "مكدس طريق واحد"],
              cellsEn: ["Small depth memory", "DFS", "One path stack"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: علّم مُزارًا عند الدفع",
            en: "Tip: mark visited at enqueue",
          },
          body: {
            ar: "تعليم عند الأخذ يسمح بدفع العقدة مرات من جيران مختلفين قبل أخذها. علّم لحظة اكتشافها أول مرة.",
            en: "Marking at dequeue lets a vertex enqueue many times from different neighbors before being taken. Mark at first discovery.",
          },
        },
      },
      {
        title: {
          ar: "DFS تكراري يغوص فرعًا (Recursive DFS dives a branch)",
          en: "Recursive DFS dives a branch",
        },
        paragraphs: {
          ar: [
            "نفس الرسم بحث عمق: من Cairo إلى Giza إلى Fayoum غوصًا قبل Alexandria.",
            "شرح سطرًا سطرًا: (1) رسم المجاورة. (2) مجموعة مُزارة فارغة. (3) دالة dfs تأخذ عقدة. (4) علّمها مُزارة. (5) اعرضها. (6) for تمر على جيرانها. (7) إن جار غير مُزار. (8) نادِ dfs عليه تكراريًا غوصًا فوريًا قبل بقية الجيران. (9) ابدأ من Cairo. مكدس الاستدعاءات يحفظ طريق العودة.",
          ],
          en: [
            "Same graph depth-first: from Cairo to Giza to Fayoum diving before Alexandria.",
            "Line by line: (1) Adjacency graph. (2) Empty visited set. (3) Function dfs takes a vertex. (4) Mark it visited. (5) Show it. (6) for visits its neighbors. (7) If a neighbor is unvisited. (8) Call dfs on it recursively, diving immediately before remaining neighbors. (9) Start from Cairo. The call stack preserves the return path.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'graph = {"Cairo": ["Giza", "Alexandria"], "Giza": ["Cairo", "Fayoum"], "Alexandria": ["Cairo"], "Fayoum": ["Giza"]}\nvisited = set()\ndef dfs(city):\n    visited.add(city)\n    print(city)\n    for neighbor in graph[city]:\n        if neighbor not in visited:\n            dfs(neighbor)\ndfs("Cairo")',
          explanation: {
            ar: "DFS يغوص فرعًا كاملًا قبل أخيه.",
            en: "DFS dives a full branch before its sibling.",
          },
          expectedOutput: "Cairo\nGiza\nFayoum\nAlexandria",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: DFS تكراري على رسم عميق",
            en: "Warning: recursive DFS on a deep graph",
          },
          body: {
            ar: "طريق سلسلة مليون عقدة تكراره يفيض المكدس. مكدس صريح أو حد عمق عند بيانات ضخمة.",
            en: "A million-vertex path recursion overflows the stack. Explicit stack or depth limit for huge data.",
          },
        },
      },
      {
        title: {
          ar: "مكونات متصلة وعدّ الجزر (Connected components and counting islands)",
          en: "Connected components and counting islands",
        },
        paragraphs: {
          ar: [
            "رسم جزيرتين: مرور من كل غير مُزارة يعدّ مكوّنًا جديدًا ويغطي جزيرته.",
            "شرح سطرًا سطرًا: (1) رسم جزيرتين A-B وC-D. (2) مجموعة مُزارة فارغة. (3) عدّاد مكونات صفر. (4) for تمر على كل عقدة بداية محتملة. (5) إن غير مُزارة فهي جزيرة جديدة. (6) زد العدّاد. (7) مكدس مرور يبدأ بها؛ قائمة تعمل مكدسًا بـpop من النهاية. (8) كرّر ما دام المكدس غير فارغ. (9) اسحب عقدة. (10) إن مُزارة تخطَّها بـcontinue تعني انتقل للدورة التالية. (11) علّمها مُزارة. (12) ادفع جيرانها للمكدس بـextend تعني أضف عناصر قائمة كلها. (13) اعرض عدد المكونات.",
          ],
          en: [
            "A two-island graph: traversal from each unvisited vertex counts a new component and covers its island.",
            "Line by line: (1) Two-island graph A-B and C-D. (2) Empty visited set. (3) Component counter zero. (4) for visits each vertex as potential start. (5) If unvisited, it is a new island. (6) Increment counter. (7) Traversal stack starting with it; a list works as stack via pop from end. (8) Repeat while stack non-empty. (9) Pop a vertex. (10) If visited skip it with continue, meaning next loop iteration. (11) Mark visited. (12) Push its neighbors via extend, meaning add all list items. (13) Show component count.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'graph = {"A": ["B"], "B": ["A"], "C": ["D"], "D": ["C"]}\nvisited = set()\ncomponents = 0\nfor start in graph:\n    if start not in visited:\n        components += 1\n        stack = [start]\n        while stack:\n            node = stack.pop()\n            if node in visited:\n                continue\n            visited.add(node)\n            stack.extend(graph[node])\nprint("components:", components)',
          explanation: {
            ar: "عدّ جزر بمرور متكرر.",
            en: "Counting islands by repeated traversal.",
          },
          expectedOutput: "components: 2",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أباء BFS يعيدون الطريق",
            en: "Note: BFS parents rebuild the path",
          },
          body: {
            ar: "احفظ من اكتشف كل عقدة، ثم امشِ من الهدف عكسيًا للأباء حتى البداية واعكس. أقصر طريق بلا أوزان كاملًا.",
            en: "Save who discovered each vertex, then walk from target backward through parents to start and reverse. Complete unweighted shortest path.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مرور بلا مجموعة مُزارة",
          en: "Mistake: traversal without visited set",
        },
        body: {
          ar: "دورات تدور أبدًا وعقد تتكرر. المُزارة شرط سلامة لا تحسين.",
          en: "Cycles loop forever and vertices repeat. Visited is a safety condition, not an optimization.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعليم مُزار عند الأخذ",
          en: "Mistake: marking visited at dequeue",
        },
        body: {
          ar: "دفع مكرر من جيران كثيرين ينفخ الطابور. علّم عند الاكتشاف والدفع.",
          en: "Repeated enqueue from many neighbors bloats the queue. Mark at discovery and enqueue.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أقصر طريق بـDFS",
          en: "Mistake: shortest path via DFS",
        },
        body: {
          ar: "أول طريق عمق قد يكون الأطول. أقصر بلا أوزان BFS حتمًا.",
          en: "First depth path may be longest. Unweighted shortest is BFS necessarily.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: BFS أقصر خطوات",
          en: "Exercise: BFS shortest steps",
        },
        prompt: {
          ar: "رسم A-B وB-C وA-C: BFS من A يعرض ترتيب زيارة يصل C بخطوة واحدة.",
          en: "Graph A-B, B-C, A-C: BFS from A shows visit order reaching C in one step.",
        },
        requirements: {
          ar: ["طابور ومُزارة."],
          en: ["Queue and visited."],
        },
        hint: {
          ar: "جيران A المباشرون B وC.",
          en: "A's direct neighbors are B and C.",
        },
        solution: {
          language: "python",
          code: 'from collections import deque\ngraph = {"A": ["B", "C"], "B": ["A", "C"], "C": ["B", "A"]}\nqueue = deque(["A"])\nvisited = {"A"}\nwhile queue:\n    node = queue.popleft()\n    print(node)\n    for neighbor in graph[node]:\n        if neighbor not in visited:\n            visited.add(neighbor)\n            queue.append(neighbor)',
          explanation: {
            ar: "BFS يصل الأقرب أولًا.",
            en: "BFS reaches nearest first.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هل متصلان؟",
          en: "Exercise: are they connected?",
        },
        prompt: {
          ar: "رسم جزيرتين: افحص وصول A إلى D بمرور واعرض False.",
          en: "Two-island graph: check A reaching D by traversal, show False.",
        },
        requirements: {
          ar: ["مكدس ومُزارة من A."],
          en: ["Stack and visited from A."],
        },
        hint: {
          ar: "D ليست في مُزارة A.",
          en: "D is not in A's visited.",
        },
        solution: {
          language: "python",
          code: 'graph = {"A": ["B"], "B": ["A"], "C": ["D"], "D": ["C"]}\nvisited = set()\nstack = ["A"]\nwhile stack:\n    node = stack.pop()\n    if node in visited:\n        continue\n    visited.add(node)\n    stack.extend(graph[node])\nprint("D" in visited)',
          explanation: {
            ar: "اتصال يفحص بمكوّن واحد.",
            en: "Connectivity checked within one component.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مُزارة تمنع دوران دورات وتكرار عقد.",
      "BFS طابور أقرب أولًا وأقصر بلا أوزان.",
      "DFS مكدس أو تكرار يغوص فرعًا كاملًا.",
      "كل مرور O(V+E) وذاكرته عرض مستوى أو عمق.",
      "مكونات جزر تعدّ ببدء مرور من غير مُزارة.",
    ],
    takeawaysEn: [
      "Visited prevents cycle looping and vertex repeats.",
      "BFS queue nearest first, unweighted shortest.",
      "DFS stack or recursion dives a full branch.",
      "Every traversal O(V+E); memory level width or depth.",
      "Components count by starting traversal from unvisited.",
    ],
    glossary: [
      {
        term: "BFS",
        definition: {
          ar: "بحث عرض بطابور مستوى بعد مستوى.",
          en: "Breadth search by queue, level by level.",
        },
      },
      {
        term: "DFS",
        definition: {
          ar: "بحث عمق بمكدس أو تكرار غوصًا.",
          en: "Depth search by stack or recursion, diving.",
        },
      },
      {
        term: "Visited set",
        definition: {
          ar: "مجموعة مُزارة: عقد اكتُشفت فلا تعاد.",
          en: "Discovered vertices never repeated.",
        },
      },
      {
        term: "Connected component",
        definition: {
          ar: "مكوّن متصل: جزيرة عقد مترابطة.",
          en: "Island of interconnected vertices.",
        },
      },
      {
        term: "Parent pointer",
        definition: {
          ar: "مؤشر أب: من اكتشف عقدة لإعادة طريق.",
          en: "Who discovered a vertex, to rebuild path.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — BFS levels demo\nfrom collections import deque\ngraph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C"]}\ndistance = {"A": 0}\nqueue = deque(["A"])\nwhile queue:\n    node = queue.popleft()\n    for neighbor in graph[node]:\n        if neighbor not in distance:\n            distance[neighbor] = distance[node] + 1\n            queue.append(neighbor)\nprint(distance)',
    quiz: [
      {
        questionAr: "أقصر طريق بعدد حواف بلا أوزان: بحث؟",
        questionEn: "Shortest path by edge count, unweighted: search?",
        optionsAr: ["DFS", "بحث ثنائي", "تجزئة", "BFS"],
        optionsEn: ["DFS", "Binary search", "Hashing", "BFS"],
        answer: 3,
        explanationAr: "الأقرب يزار أولًا في BFS.",
        explanationEn: "Nearest visited first in BFS.",
      },
      {
        questionAr: "مجموعة مُزارة وظيفتها؟",
        questionEn: "The visited set's job?",
        optionsAr: [
          "منع تكرار ودوران دورات",
          "ترتيب العقد",
          "حساب أوزان",
          "حذف حواف",
        ],
        optionsEn: [
          "Preventing repeats and cycle loops",
          "Sorting vertices",
          "Computing weights",
          "Deleting edges",
        ],
        answer: 0,
        explanationAr: "ذاكرة اكتشاف تحمي المرور.",
        explanationEn: "Discovery memory protects traversal.",
      },
      {
        questionAr: "كلفة مرور رسم كامل؟",
        questionEn: "Full graph traversal cost?",
        optionsAr: ["O(V²) دائمًا", "O(V+E)", "O(log V)", "O(1)"],
        optionsEn: ["Always O(V²)", "O(V+E)", "O(log V)", "O(1)"],
        answer: 1,
        explanationAr: "كل عقدة وحافة مرة تقريبًا.",
        explanationEn: "Each vertex and edge about once.",
      },
      {
        questionAr: "عدّ جزر رسم يكون بـ؟",
        questionEn: "Counting graph islands by?",
        optionsAr: [
          "مرور واحد دائمًا",
          "فرز عقد",
          "بدء مرور من كل غير مُزارة وعدّ البدايات",
          "حذف دورات",
        ],
        optionsEn: [
          "Always one traversal",
          "Sorting vertices",
          "Starting traversal from each unvisited and counting starts",
          "Deleting cycles",
        ],
        answer: 2,
        explanationAr: "كل بداية جديدة جزيرة جديدة.",
        explanationEn: "Each new start is a new island.",
      },
    ],
  },
  {
    slug: "weighted-graphs-dijkstra-dag",
    titleAr:
      "الرسوم الموزونة وأقصر طريق: Dijkstra والترتيب الطوبولوجي (Weighted Graphs, Dijkstra, and Topological Order)",
    titleEn: "Weighted graphs, Dijkstra, and topological order",
    summaryAr:
      "أوزان الحواف تغير أقصر طريق: Dijkstra يوسع الأقرب كلفة دائمًا بأوزان غير سالبة، والرسم الموجه بلا دورات (DAG) يرتب تبعيات بترتيب طوبولوجي، وUnion-Find يجمع مكونات.",
    summaryEn:
      "Edge weights change shortest paths: Dijkstra always expands the cheapest cost with non-negative weights; a directed acyclic graph orders dependencies topologically; union-find merges components.",
    duration: "100 دقيقة",
    source: "https://algs4.cs.princeton.edu/44sp/",
    prerequisitesAr: [
      "الدرس السابق: مرور الرسوم: بحث العرض والعمق والمكونات (Graph Traversal: BFS, DFS, and Components).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Graph traversal: BFS, DFS, and components.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "شرح لماذا BFS لا يكفي مع أوزان.",
      "تتبع Dijkstra بمسافات مؤقتة ومُزارة نهائية.",
      "معرفة شرط أوزان غير سالبة وبديل سالبة.",
      "ترتيب تبعيات DAG طوبولوجيًا وكشف دورة.",
      "استعمال Union-Find لاتصال ومكونات ديناميكية.",
    ],
    objectivesEn: [
      "Explain why BFS fails with weights.",
      "Trace Dijkstra with tentative distances and finalized visited.",
      "Know the non-negative condition and negative alternative.",
      "Topologically order DAG dependencies and detect cycles.",
      "Use union-find for connectivity and dynamic components.",
    ],
    explanationAr: [
      "طريقان لمدينة: حواف أقل لكن مسافة أطول، وحواف أكثر بمسافة أقصر. BFS يعدّ الحواف فيختار الخطأ. Dijkstra يفكر بالكلفة التراكمية: مسافة مؤقتة لكل عقدة تبدأ لانهاية إلا البداية صفرًا، ويختار دائمًا عقدة غير نهائية بأصغر مسافة مؤقتة فيثبّتها نهائية ويحدّث جيرانها إن وجد طريقًا أرخص عبرها — استرخاء (Relaxation).",
      "شرط Dijkstra أوزان غير سالبة (Non-negative): تثبيت الأصغر مؤقتًا يعتمد أن أي طريق بديل لاحق لن يرخص بوزن سالب. أوزان سالبة تحتاج Bellman-Ford أبطأ ويكشف دورات سالبة. خرائط ومسافات وزمن كلها غير سالبة فDijkstra ملكها، وتنفيذه السريع كومة أولوية في الدرس التالي.",
      "رسم موجه بلا دورات (DAG) يمثل تبعيات: درس قبل درس، مهمة قبل مهمة. ترتيب طوبولوجي (Topological Order) صف يحترم كل سهم: كل تبعية قبل تابعها. يُبنى بإخراج عقد بلا وارد تباعًا أو DFS معكوس الإنهاء. دورة في تبعيات تعني استحالة ترتيب: كل ينتظر آخر.",
      "Union-Find هيكل مكونات ديناميكية: كل عنصر في مجموعة، find تجد ممثل مجموعته، وunion تدمج مجموعتين. سؤال «هل متصلان؟» مقارنة ممثلين شبه O(1) بضغط طريق ودمج بالأصغر. يبني شجرة امتداد دنيا Kruskal ويكشف دورة عند إضافة حافة داخل مكوّن واحد.",
    ],
    explanationEn: [
      "Two roads to a city: fewer edges but longer distance, more edges but shorter. BFS counts edges and chooses wrong. Dijkstra thinks cumulative cost: tentative distance per vertex starting infinity except start zero; always pick the unfinalized vertex with smallest tentative distance, finalize it, and update neighbors if a cheaper path through it exists—relaxation.",
      "Dijkstra's condition is non-negative weights: finalizing the smallest tentative relies on no later alternative getting cheaper via a negative weight. Negative weights need slower Bellman-Ford, which detects negative cycles. Maps, distances, and time are all non-negative, so Dijkstra rules them; its fast implementation is a priority heap in the next lesson.",
      "A directed acyclic graph (DAG) represents dependencies: lesson before lesson, task before task. A topological order is a line respecting every arrow: each dependency before its dependent. Built by repeatedly emitting zero-indegree vertices or reverse DFS finish order. A dependency cycle means impossible ordering: each waits on another.",
      "Union-find is a dynamic components structure: each element in a set, find locates its set representative, union merges two sets. “Are they connected?” compares representatives in near O(1) with path compression and union by size. It builds Kruskal's minimum spanning tree and detects a cycle when adding an edge inside one component.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أرخص طريق بعيّنة (Start here: cheapest path by example)",
          en: "Start here: an easy example first—cheapest path by example",
        },
        paragraphs: {
          ar: [
            "من A إلى C مباشرة بكلفة 10، أو عبر B بكلفة 1+2. الأرخص عبر B رغم حافتين.",
            "شرح سطرًا سطرًا: (1) رسم موزون قاموس جار-كلفة. (2) مسافة مباشرة من A إلى C. (3) مسافة عبر B جمع كلفتين. (4) نعرض الأصغر بـmin تعني الأصغر بين قيم. BFS بعدّ الحواف كان سيختار المباشرة الخاطئة. Dijkstra يعمم هذه المقارنة لكل العقد بترتيب كلفة.",
          ],
          en: [
            "From A to C directly cost 10, or via B cost 1+2. Cheapest is via B despite two edges.",
            "Line by line: (1) Weighted graph neighbor-cost dict. (2) Direct A-to-C distance. (3) Via-B distance summing two costs. (4) Show smaller with min, meaning smallest among values. BFS counting edges would choose the wrong direct road. Dijkstra generalizes this comparison to all vertices in cost order.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'graph = {"A": {"B": 1, "C": 10}, "B": {"C": 2}, "C": {}}\ndirect = graph["A"]["C"]\nvia_b = graph["A"]["B"] + graph["B"]["C"]\nprint("cheapest:", min(direct, via_b))',
          explanation: {
            ar: "أرخص كلفة لا أقل حواف.",
            en: "Cheapest cost, not fewest edges.",
          },
          expectedOutput: "cheapest: 3",
        },
        table: {
          title: {
            ar: "قرار: أي خوارزمية طريق؟ (Decision: which path algorithm?)",
            en: "Decision: which path algorithm?",
          },
          headers: {
            ar: ["الحالة", "الخوارزمية", "شرطها"],
            en: ["Case", "Algorithm", "Condition"],
          },
          rows: [
            {
              cellsAr: ["بلا أوزان", "BFS", "كلفة حافة واحدة"],
              cellsEn: ["Unweighted", "BFS", "Unit edge cost"],
            },
            {
              cellsAr: ["أوزان غير سالبة", "Dijkstra", "كومة أولوية سريعة"],
              cellsEn: [
                "Non-negative weights",
                "Dijkstra",
                "Fast priority heap",
              ],
            },
            {
              cellsAr: ["أوزان سالبة", "Bellman-Ford", "كشف دورة سالبة"],
              cellsEn: [
                "Negative weights",
                "Bellman-Ford",
                "Negative cycle detection",
              ],
            },
            {
              cellsAr: ["تبعيات بلا دورات", "ترتيب طوبولوجي", "DAG مؤكد"],
              cellsEn: [
                "Acyclic dependencies",
                "Topological order",
                "Confirmed DAG",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تتبع جدول مسافات",
            en: "Tip: trace a distance table",
          },
          body: {
            ar: "ارسم جدول عقدة ومسافة مؤقتة ونهائية عند تتبع Dijkstra يدويًا؛ الخوارزمية جدول يتحدث لا سحر.",
            en: "Draw a vertex, tentative distance, finalized table when tracing Dijkstra by hand; the algorithm is an updating table, not magic.",
          },
        },
      },
      {
        title: {
          ar: "Dijkstra مصغر بلا كومة بعد (Miniature Dijkstra without a heap yet)",
          en: "Miniature Dijkstra without a heap yet",
        },
        paragraphs: {
          ar: [
            "نختار أصغر مسافة مؤقتة بفحص بسيط كل مرة؛ كومة الدرس التالي تسرّع الاختيار نفسه.",
            "شرح سطرًا سطرًا: (1) رسم موزون ثلاث عقد. (2) مسافات مؤقتة: A صفر والباقي لانهاية float('inf') تعني عددًا لا نهائيًا. (3) مجموعة نهائية فارغة. (4) كرّر حتى تثبت الكل. (5) اختر غير نهائية بأصغر مسافة بـmin مع مفتاح مسافة. (6) ثبّتها نهائية بإضافتها للمجموعة. (7) for تمر على جيرانها وكلفهم. (8) إن طريق عبرها أرخص حدّث مسافة الجار؛ هذا الاسترخاء. (9) اعرض المسافات النهائية. اختيار بفحص O(V²) وكومة تجعله أسرع.",
          ],
          en: [
            "We pick smallest tentative distance by simple scanning each time; next lesson's heap speeds this very choice.",
            "Line by line: (1) Three-vertex weighted graph. (2) Tentative distances: A zero, rest infinity; float('inf') means an infinite number. (3) Empty finalized set. (4) Repeat until all finalized. (5) Pick unfinalized smallest distance via min with distance key. (6) Finalize by adding to set. (7) for visits its neighbors and costs. (8) If path through it is cheaper, update neighbor distance; this is relaxation. (9) Show final distances. Scanning choice is O(V²); a heap makes it faster.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'graph = {"A": {"B": 1, "C": 10}, "B": {"C": 2}, "C": {}}\ndistance = {"A": 0, "B": float("inf"), "C": float("inf")}\ndone = set()\nwhile len(done) < len(graph):\n    node = min((n for n in graph if n not in done), key=lambda n: distance[n])\n    done.add(node)\n    for neighbor, cost in graph[node].items():\n        if distance[node] + cost < distance[neighbor]:\n            distance[neighbor] = distance[node] + cost\nprint(distance)',
          explanation: {
            ar: "Dijkstra باختيار أصغر مؤقتة واسترخاء.",
            en: "Dijkstra by smallest tentative choice and relaxation.",
          },
          expectedOutput: "{'A': 0, 'B': 1, 'C': 3}",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: وزن سالب يكسر Dijkstra",
            en: "Warning: negative weight breaks Dijkstra",
          },
          body: {
            ar: "تثبيت عقدة قد يسبق اكتشاف طريق سالب أرخص لاحقًا. أوزان سالبة تعني Bellman-Ford لا Dijkstra.",
            en: "Finalizing a vertex may precede discovering a cheaper negative path later. Negative weights mean Bellman-Ford, not Dijkstra.",
          },
        },
      },
      {
        title: {
          ar: "ترتيب طوبولوجي لتبعيات (Topological order for dependencies)",
          en: "Topological order for dependencies",
        },
        paragraphs: {
          ar: [
            "مهام: أساس قبل هياكل قبل رسوم. نخرج بلا وارد تباعًا فيظهر ترتيب يحترم الأسهم.",
            "شرح سطرًا سطرًا: (1) تبعيات قاموس مهمة لقائمة ما بعدها. (2) وارد كل مهمة يبدأ صفرًا بقاموس فهمي؛ {x: 0 for x in deps} تعني اصنع صفرًا لكل مهمة. (3) for تمر على قوائم التابعين. (4) for تمر على كل تابع. (5) زد وارد التابع واحدًا. (6) طابور بداية بلا وارد: basics. (7) قائمة ترتيب فارغة. (8) كرّر ما دام الطابور غير فارغ. (9) أخرج أوله مهمة جاهزة. (10) أضفها للترتيب. (11) for تمر على تابعيها. (12) أنقص وارد كل تابع. (13) إن صار صفرًا ادفعه جاهزًا. (14) اعرض الترتيب. إن نقص الترتيب عن الكل فدورة تبعيات.",
          ],
          en: [
            "Tasks: basics before structures before graphs. Emit zero-indegree repeatedly and an arrow-respecting order appears.",
            "Line by line: (1) Dependencies dict task to what follows it. (2) Each task indegree starts zero via dict comprehension; {x: 0 for x in deps} means make zero per task. (3) for visits dependent lists. (4) for visits each dependent. (5) Increment dependent indegree. (6) Start queue with zero-indegree: basics. (7) Empty order list. (8) Repeat while queue non-empty. (9) Emit its front as ready task. (10) Append to order. (11) for visits its dependents. (12) Decrement each dependent indegree. (13) If zero, enqueue ready. (14) Show order. If order is short of all, a dependency cycle exists.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\ndeps = {"basics": ["structures"], "structures": ["graphs"], "graphs": []}\nindegree = {task: 0 for task in deps}\nfor followers in deps.values():\n    for task in followers:\n        indegree[task] += 1\nqueue = deque([task for task in deps if indegree[task] == 0])\norder = []\nwhile queue:\n    task = queue.popleft()\n    order.append(task)\n    for follower in deps[task]:\n        indegree[follower] -= 1\n        if indegree[follower] == 0:\n            queue.append(follower)\nprint(order)',
          explanation: {
            ar: "ترتيب طوبولوجي بإخراج بلا وارد.",
            en: "Topological order by zero-indegree emission.",
          },
          expectedOutput: "['basics', 'structures', 'graphs']",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Union-Find اتصال ديناميكي",
            en: "Note: union-find dynamic connectivity",
          },
          body: {
            ar: "حواف تصل تباعًا وسؤال اتصال متكرر: Union-Find يدمج مكونات ويجيب بممثلين شبه فوريًا، بلا مرور رسم كل مرة.",
            en: "Edges arriving over time with repeated connectivity questions: union-find merges components and answers by representatives near-instantly, no graph traversal each time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: BFS على أوزان مختلفة",
          en: "Mistake: BFS on varied weights",
        },
        body: {
          ar: "أقل حواف لا يعني أرخص كلفة. أوزان غير سالبة Dijkstra.",
          en: "Fewest edges is not cheapest cost. Non-negative weights mean Dijkstra.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Dijkstra بوزن سالب",
          en: "Mistake: Dijkstra with negative weight",
        },
        body: {
          ar: "تثبيت مبكر خاطئ. Bellman-Ford وكشف دورة سالبة.",
          en: "Wrong early finalization. Bellman-Ford and negative-cycle detection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب طوبولوجي لدورة",
          en: "Mistake: topological order of a cycle",
        },
        body: {
          ar: "لا ترتيب يحترم دورة تبعيات؛ نقص الإخراج علامة كشفها.",
          en: "No order respects a dependency cycle; short output is its detection sign.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أرخص من طريقين",
          en: "Exercise: cheaper of two roads",
        },
        prompt: {
          ar: "مسافتا طريقين 15 و7+5 اعرض الأرخص واسم الطريق الأفضل بعيّنة بسيطة.",
          en: "Two road distances 15 and 7+5; show the cheaper and better road name simply.",
        },
        requirements: {
          ar: ["قارن بـmin أو if."],
          en: ["Compare with min or if."],
        },
        hint: {
          ar: "12 أصغر من 15.",
          en: "12 is smaller than 15.",
        },
        solution: {
          language: "python",
          code: "direct = 15\nvia = 7 + 5\nprint(min(direct, via))",
          explanation: {
            ar: "مقارنة كلفة طريقين.",
            en: "Comparing two road costs.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تبعية بسيطة",
          en: "Exercise: simple dependency",
        },
        prompt: {
          ar: "مهمتان a قبل b: اعرض ترتيبًا طوبولوجيًا يدويًا بقائمة وفحص موضعين.",
          en: "Two tasks a before b: show a topological order manually with list and position check.",
        },
        requirements: {
          ar: ["index يعطي موضع عنصر."],
          en: ["index gives an element's position."],
        },
        hint: {
          ar: "موضع a أصغر من موضع b.",
          en: "a's position is smaller than b's.",
        },
        solution: {
          language: "python",
          code: 'order = ["a", "b"]\nprint(order.index("a") < order.index("b"))',
          explanation: {
            ar: "فحص احترام تبعية.",
            en: "Checking dependency respect.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أوزان تغير الأقصر: كلفة تراكمية لا عدد حواف.",
      "Dijkstra يثبت أصغر مؤقتة ويرخي جيرانها، بلا سالب.",
      "سالب يعني Bellman-Ford وكشف دورة سالبة.",
      "DAG يرتب طوبولوجيًا، ودورة تبعيات استحالة ترتيب.",
      "Union-Find اتصال ديناميكي بممثلين شبه فوري.",
    ],
    takeawaysEn: [
      "Weights change shortest: cumulative cost, not edge count.",
      "Dijkstra finalizes smallest tentative and relaxes neighbors, no negatives.",
      "Negative means Bellman-Ford and negative-cycle detection.",
      "A DAG orders topologically; a dependency cycle makes ordering impossible.",
      "Union-find is dynamic connectivity by near-instant representatives.",
    ],
    glossary: [
      {
        term: "Dijkstra",
        definition: {
          ar: "خوارزمية أقصر طريق بأوزان غير سالبة.",
          en: "Shortest path with non-negative weights.",
        },
      },
      {
        term: "Relaxation",
        definition: {
          ar: "استرخاء: تحديث مسافة إن وجد أرخص.",
          en: "Updating distance if cheaper found.",
        },
      },
      {
        term: "DAG",
        definition: {
          ar: "رسم موجه بلا دورات للتبعيات.",
          en: "Directed acyclic graph for dependencies.",
        },
      },
      {
        term: "Topological order",
        definition: {
          ar: "ترتيب يحترم كل أسهم التبعيات.",
          en: "Order respecting all dependency arrows.",
        },
      },
      {
        term: "Union-Find",
        definition: {
          ar: "هيكل مكونات ديناميكية بممثلين.",
          en: "Dynamic components by representatives.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Dijkstra miniature\nimport heapq\ngraph = {"A": {"B": 1, "C": 10}, "B": {"C": 2, "D": 5}, "C": {"D": 1}, "D": {}}\ndistance = {node: float("inf") for node in graph}\ndistance["A"] = 0\nheap = [(0, "A")]\nwhile heap:\n    dist, node = heapq.heappop(heap)\n    if dist > distance[node]:\n        continue\n    for neighbor, cost in graph[node].items():\n        new_dist = dist + cost\n        if new_dist < distance[neighbor]:\n            distance[neighbor] = new_dist\n            heapq.heappush(heap, (new_dist, neighbor))\nprint(distance)',
    quiz: [
      {
        questionAr: "طريق حافة واحدة كلفة 10 وطريق حافتين كلفة 3: الأقصر كلفة؟",
        questionEn: "One-edge road cost 10, two-edge cost 3: cheapest?",
        optionsAr: ["حافتان بكلفة 3", "حافة واحدة", "متساويان", "BFS يقرر"],
        optionsEn: ["Two edges cost 3", "One edge", "Equal", "BFS decides"],
        answer: 0,
        explanationAr: "الكلفة التراكمية تحكم لا عدد الحواف.",
        explanationEn: "Cumulative cost rules, not edge count.",
      },
      {
        questionAr: "شرط Dijkstra الأساسي؟",
        questionEn: "Dijkstra's core condition?",
        optionsAr: ["رسم كامل", "أوزان غير سالبة", "بلا دورات", "عقد مرتبة"],
        optionsEn: [
          "Complete graph",
          "Non-negative weights",
          "Acyclic",
          "Sorted vertices",
        ],
        answer: 1,
        explanationAr: "تثبيت الأصغر يعتمد عدم السالب.",
        explanationEn: "Finalizing smallest relies on non-negative.",
      },
      {
        questionAr: "دورة في تبعيات مهام تعني؟",
        questionEn: "A cycle in task dependencies means?",
        optionsAr: [
          "ترتيب أسرع",
          "حذف مهمة تلقائيًا",
          "استحالة ترتيب يحترم الكل",
          "طابور أولوية",
        ],
        optionsEn: [
          "Faster order",
          "Automatic task deletion",
          "Impossible order respecting all",
          "Priority queue",
        ],
        answer: 2,
        explanationAr: "كل مهمة تنتظر أخرى في الدورة.",
        explanationEn: "Each task waits on another in the cycle.",
      },
      {
        questionAr: "سؤال اتصال متكرر مع حواف تصل تباعًا: هيكل؟",
        questionEn: "Repeated connectivity with arriving edges: structure?",
        optionsAr: ["مصفوفة", "مكدس", "تراي", "Union-Find"],
        optionsEn: ["Matrix", "Stack", "Trie", "Union-Find"],
        answer: 3,
        explanationAr: "دمج مكونات ومقارنة ممثلين.",
        explanationEn: "Merge components, compare representatives.",
      },
    ],
  },
  {
    slug: "heaps-priority-queues",
    titleAr:
      "الكومات وطوابير الأولوية: الأهم يخرج أولًا (Heaps and Priority Queues)",
    titleEn: "Heaps and priority queues: most important exits first",
    summaryAr:
      "الكومة (Heap) شجرة ثنائية كاملة في مصفوفة، أبها أصغر من ابنيها في كومة دنيا (Min-Heap)، فالقمة هي الأصغر دائمًا. دفع وسحب O(log n) بصعود ونزول، وهي قلب طابور الأولوية وDijkstra.",
    summaryEn:
      "A heap is a complete binary tree in an array, parent smaller than children in a min-heap, so the top is always smallest. Push and pop are O(log n) by bubbling up and down; it is the heart of priority queues and Dijkstra.",
    duration: "95 دقيقة",
    source: "https://docs.python.org/3/library/heapq.html",
    prerequisitesAr: [
      "الدرس السابق: الرسوم الموزونة وأقصر طريق: Dijkstra والترتيب الطوبولوجي (Weighted Graphs, Dijkstra, and Topological Order).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Weighted graphs, Dijkstra, and topological order.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف خاصية الكومة وشكلها الكامل.",
      "حساب فهارس أب وابنين في مصفوفة.",
      "دفع وسحب بصعود ونزول O(log n).",
      "استعمال heapq كطابور أولوية بمهام ومواعيد.",
      "تمييز كومة عن شجرة بحث مرتبة كليًا.",
    ],
    objectivesEn: [
      "Define heap property and complete shape.",
      "Compute parent and child indexes in an array.",
      "Push and pop by bubbling up/down O(log n).",
      "Use heapq as a priority queue with tasks and deadlines.",
      "Distinguish a heap from a fully sorted search tree.",
    ],
    explanationAr: [
      "طابور أولوية يخرج الأهم لا الأقدم: مريض أخطر قبل أقدم، ومهمة أقرب موعدًا قبل أبعد. الكومة (Heap) تحقيقه: شجرة ثنائية كاملة — مستويات ممتلئة من اليسار — وخاصية كومة دنيا (Min-Heap): كل أب أصغر من ابنيه أو يساويهما، فالجذر أصغر الكل دائمًا. لا ترتيب كامل بين الأشقاء والفروع؛ ترتيب جزئي يكفي للقمة.",
      "الشكل الكامل يعيش في مصفوفة بلا أسهم: عقدة فهرس i أبها (i-1)//2 وابناها 2i+1 و2i+2. لا ذاكرة أسهم ولا فجوات. دفع جديد في نهاية المصفوفة ثم صعود (Bubble Up) مبادلة مع أب أكبر حتى يستقر: O(log n) مستويات. وسحب القمة ينقل آخر عنصر للجذر ثم نزول (Bubble Down) مبادلة مع أصغر ابنين حتى يستقر.",
      "مكتبة heapq في Python كومة دنيا على قائمة: heappush دفع وheappop سحب أصغر وheapify تحويل قائمة لكومة O(n). لكومة عظمى (Max-Heap) ادفع قيمًا سالبة أو أزواج أولوية معكوسة بحذر. أزواج (أولوية، مهمة) ترتب بالأولوية ثم المهمة عند تعادل؛ أضف عدّاد كسر تعادل إن مهام غير قابلة للمقارنة.",
      "كومة ليست شجرة بحث: بحث قيمة عشوائية فيها O(n) لأن لا قاعدة يسار/يمين، ومرورها ليس مرتبًا إلا بسحب متتالٍ. قوتها قمة قصوى فقط بسرعة. من يحتاج بحثًا وترتيبًا ونطاقًا يحتاج BST متوازنة، ومن يحتاج أهم تالٍ يحتاج كومة.",
    ],
    explanationEn: [
      "A priority queue exits most important, not oldest: sicker patient before earlier, sooner-deadline task before later. A heap implements it: a complete binary tree—levels filled from left—and min-heap property: each parent smaller than or equal to its children, so the root is always smallest. No full order among siblings and branches; partial order suffices for the top.",
      "The complete shape lives in an array without arrows: node index i has parent (i-1)//2 and children 2i+1 and 2i+2. No arrow memory, no gaps. A new push goes at the array end then bubbles up swapping with a larger parent until settled: O(log n) levels. Popping the top moves the last element to root then bubbles down swapping with the smaller child until settled.",
      "Python's heapq is a min-heap on a list: heappush pushes, heappop removes smallest, heapify converts a list to a heap in O(n). For a max-heap push negative values or reversed priority pairs carefully. Pairs (priority, task) order by priority then task on ties; add a tie-breaker counter if tasks are incomparable.",
      "A heap is not a search tree: searching an arbitrary value is O(n) with no left/right rule, and its traversal is not sorted except by successive popping. Its strength is only the extreme top, fast. Whoever needs search, order, and range needs a balanced BST; whoever needs next-most-important needs a heap.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أصغر مهمة تخرج (Start here: smallest task exits)",
          en: "Start here: an easy example first—smallest task exits",
        },
        paragraphs: {
          ar: [
            "أولويات أرقام أصغرها أهم: ندفع ثلاثة ونسحب الأصغر ثم التالي.",
            "شرح سطرًا سطرًا: (1) import heapq يجلب مكتبة الكومة. (2) heap قائمة فارغة ستعمل كومة. (3) heappush تدفع 5. (4) تدفع 1 فيصعد للقمة. (5) تدفع 3. (6) heappop تسحب الأصغر 1. (7) تسحب التالي 3. لاحظ أن القائمة الداخلية ليست مرتبة كليًا بالضرورة؛ القمة فقط مضمونة الأصغر.",
          ],
          en: [
            "Priority numbers, smaller more important: push three and pop smallest, then next.",
            "Line by line: (1) import heapq brings the heap library. (2) heap is an empty list acting as heap. (3) heappush pushes 5. (4) Pushes 1, which bubbles to top. (5) Pushes 3. (6) heappop removes smallest 1. (7) Removes next 3. Note the internal list is not necessarily fully sorted; only the top is guaranteed smallest.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import heapq\nheap = []\nheapq.heappush(heap, 5)\nheapq.heappush(heap, 1)\nheapq.heappush(heap, 3)\nprint(heapq.heappop(heap))\nprint(heapq.heappop(heap))",
          explanation: {
            ar: "دفع وسحب أصغر أولًا بكومة دنيا.",
            en: "Push and pop smallest first via min-heap.",
          },
          expectedOutput: "1\n3",
        },
        table: {
          title: {
            ar: "قرار: كومة أم مرتبة أم BST؟ (Decision: heap, sorted list, or BST?)",
            en: "Decision: heap, sorted list, or BST?",
          },
          headers: {
            ar: ["الحاجة", "الهيكل", "لماذا"],
            en: ["Need", "Structure", "Why"],
          },
          rows: [
            {
              cellsAr: ["أهم تالٍ دائمًا", "كومة", "قمة O(1) ودفع سحب log"],
              cellsEn: [
                "Always next most important",
                "Heap",
                "O(1) top, log push/pop",
              ],
            },
            {
              cellsAr: ["بحث وترتيب ونطاق", "BST متوازنة", "قاعدة ترتيب كاملة"],
              cellsEn: [
                "Search, order, range",
                "Balanced BST",
                "Full ordering rule",
              ],
            },
            {
              cellsAr: ["قيم ثابتة مرتبة مرة", "مصفوفة مرتبة", "بحث ثنائي"],
              cellsEn: [
                "Static values sorted once",
                "Sorted array",
                "Binary search",
              ],
            },
            {
              cellsAr: [
                "أكبر K من تدفق",
                "كومة دنيا حجم K",
                "قمة هي عتبة دخول",
              ],
              cellsEn: [
                "Top K of a stream",
                "Size-K min-heap",
                "Top is entry threshold",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أولوية أصغر أهم باتفاق",
            en: "Tip: smaller priority means more important, by convention",
          },
          body: {
            ar: "heapq دنيا: 1 قبل 5. وثّق اتفاق أولويتك في الشيفرة حتى لا ينعكس المعنى على قارئ لاحق.",
            en: "heapq is a min-heap: 1 before 5. Document your priority convention in code so meaning never flips for a later reader.",
          },
        },
      },
      {
        title: {
          ar: "فهارس كومة في مصفوفة (Heap indexes in an array)",
          en: "Heap indexes in an array",
        },
        paragraphs: {
          ar: [
            "كومة [1, 3, 5, 7] شجرة كاملة: جذر 1 وابناه 3 و5 وابن 3 الأيسر 7. نحسب الفهارس بمعادلات.",
            "شرح سطرًا سطرًا: (1) heap قائمة كومة صالحة: كل أب أصغر من ابنيه. (2) i فهرس عقدة 3 وهو 1. (3) نعرض أبها بفهرس (i-1)//2 أي 0 وقيمته 1. (4) نعرض ابنها الأيسر بفهرس 2i+1 أي 3 وقيمته 7. (5) ابنها الأيمن بفهرس 4 خارج القائمة فلا ابن أيمن. شكل كامل بلا فجوات يجعل المعادلات تعمل.",
          ],
          en: [
            "Heap [1, 3, 5, 7] is a complete tree: root 1, children 3 and 5, left child of 3 is 7. We compute indexes by formulas.",
            "Line by line: (1) heap is a valid heap list: each parent smaller than children. (2) i is node 3's index, 1. (3) Show its parent at index (i-1)//2 = 0, value 1. (4) Show its left child at 2i+1 = 3, value 7. (5) Its right child index 4 is outside the list, so no right child. Complete gapless shape makes formulas work.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'heap = [1, 3, 5, 7]\ni = 1\nprint("parent:", heap[(i - 1) // 2])\nprint("left child:", heap[2 * i + 1])\nprint("right index:", 2 * i + 2)',
          explanation: {
            ar: "معادلات أب وابنين في مصفوفة كومة.",
            en: "Parent and child formulas in a heap array.",
          },
          expectedOutput: "parent: 1\nleft child: 7\nright index: 4",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: كومة ليست مرتبة كليًا",
            en: "Warning: a heap is not fully sorted",
          },
          body: {
            ar: "قائمة كومة [1, 7, 3] صالحة رغم 7 قبل 3 لأنهما فرعان مختلفان. لا تقرأها مرتبة ولا تبحث فيها ثنائيًا.",
            en: "Heap list [1, 7, 3] is valid despite 7 before 3, different branches. Do not read it sorted or binary-search it.",
          },
        },
      },
      {
        title: {
          ar: "طابور أولوية مهام بمواعيد (Priority queue of tasks by deadline)",
          en: "Priority queue of tasks by deadline",
        },
        paragraphs: {
          ar: [
            "مهام بأولوية واسم: أصغر أولوية تخرج أولًا، وعدّاد يكسر تعادلًا بأمان.",
            "شرح سطرًا سطرًا: (1) استيراد heapq. (2) طابور فارغ. (3) دفع زوج أولوية 2 ومهمة report. (4) دفع أولوية 1 ومهمة fix bug فتصعد قمة. (5) دفع أولوية 3 ومهمة email. (6) كرّر ما دام الطابور غير فارغ. (7) اسحب زوجًا وفككه لأولوية ومهمة؛ فك التغليف إسناد قيمتين دفعة. (8) اعرض المهمة بترتيب أولوية. تعادل أولوية يقارن الاسم ثانيًا؛ عدّاد إضافي يمنع مقارنة مهام معقدة.",
          ],
          en: [
            "Tasks with priority and name: smallest priority exits first, a counter safely breaks ties.",
            "Line by line: (1) Import heapq. (2) Empty queue. (3) Push pair priority 2, task report. (4) Push priority 1, task fix bug, bubbling to top. (5) Push priority 3, task email. (6) Repeat while queue non-empty. (7) Pop a pair and unpack into priority and task; unpacking assigns two values at once. (8) Show task in priority order. Priority ties compare name second; an extra counter prevents comparing complex tasks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\nqueue = []\nheapq.heappush(queue, (2, "report"))\nheapq.heappush(queue, (1, "fix bug"))\nheapq.heappush(queue, (3, "email"))\nwhile queue:\n    priority, task = heapq.heappop(queue)\n    print(priority, task)',
          explanation: {
            ar: "مهام تخرج بأصغر أولوية أولًا.",
            en: "Tasks exit smallest priority first.",
          },
          expectedOutput: "1 fix bug\n2 report\n3 email",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Dijkstra بكومة",
            en: "Note: Dijkstra with a heap",
          },
          body: {
            ar: "اختيار أصغر مسافة مؤقتة في Dijkstra هو سحب قمة كومة. كومة تحوّل اختيارًا بفحص O(V²) إلى O((V+E) log V).",
            en: "Choosing smallest tentative distance in Dijkstra is popping a heap top. A heap turns O(V²) scanning choice into O((V+E) log V).",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة كومة مرتبة",
          en: "Mistake: reading a heap as sorted",
        },
        body: {
          ar: "ترتيب جزئي أب-ابن فقط. مرتب كليًا بسحب متتالٍ أو فرز صريح.",
          en: "Partial parent-child order only. Fully sorted by successive popping or explicit sort.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحث قيمة في كومة",
          en: "Mistake: searching a value in a heap",
        },
        body: {
          ar: "لا قاعدة فروع؛ فحص كامل O(n). بحث متكرر يحتاج قاموسًا أو BST.",
          en: "No branch rule; full scan O(n). Repeated search needs a dict or BST.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعادل أولوية بمهام غير قابلة مقارنة",
          en: "Mistake: priority ties with incomparable tasks",
        },
        body: {
          ar: "Python يقارن العنصر الثاني عند تعادل فيفشل على كائنات معقدة. أضف عدّاد كسر تعادل.",
          en: "Python compares the second item on ties and fails on complex objects. Add a tie-breaker counter.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أصغر ثلاثة",
          en: "Exercise: smallest three",
        },
        prompt: {
          ar: "قائمة أرقام حولها لكومة بـheapify واسحب أصغر ثلاثة.",
          en: "Convert a number list to a heap with heapify and pop smallest three.",
        },
        requirements: {
          ar: ["heapify في مكانها."],
          en: ["heapify works in place."],
        },
        hint: {
          ar: "سحب متتالٍ مرتب تصاعديًا.",
          en: "Successive popping is ascending.",
        },
        solution: {
          language: "python",
          code: "import heapq\nnumbers = [9, 4, 7, 1, 8, 2]\nheapq.heapify(numbers)\nprint(heapq.heappop(numbers))\nprint(heapq.heappop(numbers))\nprint(heapq.heappop(numbers))",
          explanation: {
            ar: "أصغر ثلاثة بسحب كومة.",
            en: "Smallest three by heap popping.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كومة عظمى بسالب",
          en: "Exercise: max-heap by negation",
        },
        prompt: {
          ar: "ادفع قيمًا سالبة واسحب أكبر قيمة أصلية بعكس إشارتها.",
          en: "Push negated values and pop the largest original by flipping sign back.",
        },
        requirements: {
          ar: ["أكبر أصل أصغر سالب."],
          en: ["Largest original is smallest negated."],
        },
        hint: {
          ar: "-(-9) تساوي 9.",
          en: "-(-9) equals 9.",
        },
        solution: {
          language: "python",
          code: "import heapq\nheap = []\nfor value in [4, 9, 6]:\n    heapq.heappush(heap, -value)\nprint(-heapq.heappop(heap))",
          explanation: {
            ar: "كومة عظمى بحيلة السالب.",
            en: "Max-heap by negation trick.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كومة شجرة كاملة في مصفوفة، قمتها القصوى دائمًا.",
      "أب (i-1)//2 وابنان 2i+1 و2i+2 بلا أسهم.",
      "دفع صعود وسحب نزول O(log n)، وقمة O(1).",
      "heapq دنيا؛ عظمى بسالب أو أولوية معكوسة.",
      "كومة ترتيب جزئي لا بحث ولا فرز كامل.",
    ],
    takeawaysEn: [
      "A heap is a complete tree in an array; top always extreme.",
      "Parent (i-1)//2, children 2i+1 and 2i+2, no arrows.",
      "Push bubbles up, pop down, O(log n); top O(1).",
      "heapq is min; max via negation or reversed priority.",
      "A heap is partial order, not search or full sort.",
    ],
    glossary: [
      {
        term: "Heap",
        definition: {
          ar: "كومة: شجرة كاملة بخاصية أب قصوى.",
          en: "Complete tree with extreme-parent property.",
        },
      },
      {
        term: "Priority queue",
        definition: {
          ar: "طابور أولوية: أهم يخرج أولًا.",
          en: "Most important exits first.",
        },
      },
      {
        term: "Bubble up / down",
        definition: {
          ar: "صعود دفع ونزول سحب مبادلة حتى استقرار.",
          en: "Push up and pop down swapping until settled.",
        },
      },
      {
        term: "Complete tree",
        definition: {
          ar: "شجرة كاملة ممتلئة من اليسار بلا فجوات.",
          en: "Filled from left without gaps.",
        },
      },
      {
        term: "heapify",
        definition: {
          ar: "تحويل قائمة لكومة في مكانها O(n).",
          en: "Converting a list to a heap in place, O(n).",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — priority queue demo\nimport heapq\nqueue = []\nfor priority, task in [(2, "report"), (1, "fix bug"), (3, "email"), (1, "call client")]:\n    heapq.heappush(queue, (priority, task))\nwhile queue:\n    priority, task = heapq.heappop(queue)\n    print(priority, task)',
    quiz: [
      {
        questionAr: "قمة كومة دنيا مضمونة أنها؟",
        questionEn: "A min-heap top is guaranteed to be?",
        optionsAr: ["أكبر الكل", "أصغر الكل", "أقدم الكل", "أوسط الكل"],
        optionsEn: [
          "Largest of all",
          "Smallest of all",
          "Oldest of all",
          "Median of all",
        ],
        answer: 1,
        explanationAr: "خاصية أب أصغر من ابنيه تجعل الجذر الأصغر.",
        explanationEn: "Parent-smaller-than-children makes root smallest.",
      },
      {
        questionAr: "عقدة فهرس 3 في مصفوفة كومة: أبها؟",
        questionEn: "Node index 3 in a heap array: its parent index?",
        optionsAr: ["0", "2", "1", "6"],
        optionsEn: ["0", "2", "1", "6"],
        answer: 2,
        explanationAr: "(3-1)//2 يساوي 1.",
        explanationEn: "(3-1)//2 equals 1.",
      },
      {
        questionAr: "بحث قيمة عشوائية في كومة كلفته؟",
        questionEn: "Searching an arbitrary value in a heap costs?",
        optionsAr: ["O(1)", "O(log n)", "O(n log n)", "O(n)"],
        optionsEn: ["O(1)", "O(log n)", "O(n log n)", "O(n)"],
        answer: 3,
        explanationAr: "لا قاعدة فروع توجه البحث.",
        explanationEn: "No branch rule guides search.",
      },
      {
        questionAr: "دفع وسحب كومة كلفتهما؟",
        questionEn: "Heap push and pop cost?",
        optionsAr: ["O(log n) صعودًا ونزولًا", "O(1) كلاهما", "O(n)", "O(n²)"],
        optionsEn: ["O(log n) up and down", "Both O(1)", "O(n)", "O(n²)"],
        answer: 0,
        explanationAr: "مستويات شجرة كاملة لوغاريتمية.",
        explanationEn: "Complete-tree levels are logarithmic.",
      },
    ],
  },
];
