import type { CourseLesson } from "@/data/course-types";

export const algorithmsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "graphs-representation",
    titleAr:
      "الرسوم البيانية: عقد وحواف وتمثيل بقائمة جوار (Graphs & representation)",
    titleEn: "Graphs: nodes, edges, and adjacency-list representation",
    summaryAr:
      "الرسم البياني (Graph) شبكة عقد (Nodes) تصلها حواف (Edges): مدن وطرق، أصدقاء وصداقات، صفحات وروابط. ستتعلم الموجه وغير الموجه والموزون، وتمثيل قائمة الجوار (Adjacency List) بقاموس Python، ودرجة العقدة والمسار والدورة.",
    summaryEn:
      "A graph is a network of nodes connected by edges: cities and roads, friends and friendships, pages and links. You will learn directed, undirected, and weighted graphs, adjacency-list representation with a Python dictionary, node degree, paths, and cycles.",
    duration: "95 دقيقة",
    source: "https://algs4.cs.princeton.edu/home/",
    prerequisitesAr: [
      "الوحدتان السابقتان: بحث وفرز وتجزئة وكومة.",
      "قاموس وقائمة ومجموعة في Python.",
    ],
    prerequisitesEn: [
      "Previous units: search, sorting, hashing, and heaps.",
      "Python dictionaries, lists, and sets.",
    ],
    objectivesAr: [
      "تعريف العقدة والحافة والرسم البياني بأمثلة يومية.",
      "التمييز بين موجه وغير موجه وموزون وغير موزون.",
      "بناء قائمة جوار بقاموس وقراءتها.",
      "حساب درجة عقدة وتمييز مسار ودورة وشجرة.",
      "اختيار تمثيل جوار مناسب لكثافة الرسم.",
    ],
    objectivesEn: [
      "Define node, edge, and graph with everyday examples.",
      "Distinguish directed, undirected, weighted, and unweighted.",
      "Build and read an adjacency list with a dictionary.",
      "Compute node degree and distinguish path, cycle, and tree.",
      "Choose an adjacency representation fitting graph density.",
    ],
    explanationAr: [
      "الرسم البياني (Graph) نموذج العلاقات: عقد (Nodes أو Vertices) هي الأشياء، وحواف (Edges) هي العلاقات بينها. مدن تصلها طرق، أشخاص تصلهم صداقات، صفحات ويب تصلها روابط، مهام تعتمد على مهام. كل مسألة فيها «أشياء وعلاقات» مرشحة لرسم بياني، وكل خوارزميات هذه الوحدة تعمل على هذا النموذج.",
      "أنواع مهمة: غير موجه (Undirected) الحافة باتجاهين كصداقة متبادلة، وموجه (Directed) بسهم كمتابعة حساب أو اعتماد مهمة. موزون (Weighted) لكل حافة كلفة كمسافة طريق أو زمن، وغير موزون كل حافة خطوة واحدة. تحديد النوع قبل الخوارزمية نصف الحل، لأن أدوات كل نوع تختلف.",
      "قائمة الجوار (Adjacency List) التمثيل العملي الأشهر: قاموس مفتاحه عقدة وقيمته قائمة جيرانها، ومع الوزن أزواج جار وكلفة. ذاكرتها بحجم العقد والحواف، وجيران أي عقدة فورًا. مصفوفة الجوار جدول كامل أسرع لسؤال «هل حافة بين هذين؟» لكن ذاكرتها مربع عدد العقد، فتناسب الرسوم الكثيفة الصغيرة فقط.",
      "مفردات سترافقك: درجة العقدة (Degree) عدد حوافها، مسار (Path) سلسلة حواف متصلة، دورة (Cycle) مسار يعود لبدايته، شجرة (Tree) رسم متصل بلا دورات، ومكون متصل (Connected Component) جزيرة عقد تصل بعضها. ترتيب الدروس التالي: اجتياز، أقصر طريق، شجرة امتداد دنيا.",
    ],
    explanationEn: [
      "A graph models relationships: nodes (or vertices) are the things, edges are the relationships between them. Cities joined by roads, people by friendships, web pages by links, tasks depending on tasks. Every problem with “things and relationships” is a graph candidate, and all this unit's algorithms work on this model.",
      "Important types: undirected, where an edge goes both ways like mutual friendship; directed, with an arrow like following an account or a task dependency. Weighted, where each edge has a cost like road distance or time; unweighted, where each edge is one step. Determining the type before the algorithm is half the solution, because each type's tools differ.",
      "The adjacency list is the most common practical representation: a dictionary whose key is a node and value is its neighbor list, with neighbor-cost pairs when weighted. Its memory is sized by nodes and edges, and any node's neighbors are instant. The adjacency matrix is a full table faster for “is there an edge between these two?” but its memory is nodes squared, suiting only small dense graphs.",
      "Vocabulary accompanying you: node degree is its edge count; a path is a connected edge sequence; a cycle is a path returning to its start; a tree is a connected graph with no cycles; a connected component is an island of mutually reachable nodes. Coming lessons: traversal, shortest path, minimum spanning tree.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خريطة مدن صغيرة (Start here: an easy example first)",
          en: "Start here: an easy example first — a small city map",
        },
        paragraphs: {
          ar: [
            "ثلاث مدن: القاهرة تصل بالإسكندرية والجيزة، والإسكندرية تصل بالجيزة أيضًا. قاموس الجوار يقول لكل مدينة جيرانها مباشرة. اسأل: من جيران القاهرة؟ كم درجة الجيزة؟ هل يوجد طريق من الإسكندرية للجيزة؟ كلها أسئلة قاموس فورية.",
            'شرح سطرًا سطرًا: (1) graph قاموس مفتاحه مدينة وقيمته قائمة جيرانها. (2) graph["Cairo"] قائمة جيران القاهرة. (3) len تعطي درجة المدينة أي عدد جيرانها. (4) in تسأل هل الجيزة جارة للإسكندرية مباشرة. لاحظ التماثل في غير الموجه: إن كانت الجيزة جارة القاهرة فالقاهرة جارة الجيزة في القائمتين.',
          ],
          en: [
            "Three cities: Cairo connects to Alexandria and Giza; Alexandria also connects to Giza. The adjacency dictionary tells each city's neighbors directly. Ask: who are Cairo's neighbors? What is Giza's degree? Is there a road from Alexandria to Giza? All instant dictionary questions.",
            "Line by line: (1) graph is a dictionary keyed by city with neighbor-list values. (2) graph[\"Cairo\"] is Cairo's neighbor list. (3) len gives the city's degree, its neighbor count. (4) in asks whether Giza is Alexandria's direct neighbor. Notice symmetry in undirected graphs: if Giza neighbors Cairo, Cairo neighbors Giza in both lists.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'graph = {\n    "Cairo": ["Alexandria", "Giza"],\n    "Alexandria": ["Cairo", "Giza"],\n    "Giza": ["Cairo", "Alexandria"],\n}\nprint("Cairo neighbors:", graph["Cairo"])\nprint("Giza degree:", len(graph["Giza"]))\nprint("Alexandria-Giza road:", "Giza" in graph["Alexandria"])',
          explanation: {
            ar: "قائمة جوار لخريطة مدن: جيران ودرجة وفحص حافة.",
            en: "Adjacency list for a city map: neighbors, degree, edge check.",
          },
          expectedOutput:
            "Cairo neighbors: ['Alexandria', 'Giza']\nGiza degree: 2\nAlexandria-Giza road: True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم قبل أن تكتب",
            en: "Tip: draw before you write",
          },
          body: {
            ar: "ارسم العقد دوائر والحواف خطوطًا على ورقة أولًا؛ نصف أخطاء الرسوم تختفي عندما ترى الشبكة بعينك.",
            en: "Draw nodes as circles and edges as lines on paper first; half of graph bugs vanish when you see the network with your eyes.",
          },
        },
      },
      {
        title: {
          ar: "موجه وموزون: أسهم وكلف (Directed and weighted: arrows and costs)",
          en: "Directed and weighted: arrows and costs",
        },
        paragraphs: {
          ar: [
            "اعتماد مهام موجه: «نشر الموقع» يعتمد على «اختبار» و«بناء»، والسهم من المهمة لما تعتمد عليه. وطرق موزونة: كل حافة بمسافة كيلومترات. قائمة الجوار تحمل الوزن زوجًا مع الجار، والاتجاه يعني أن الحافة تُسجل عند مصدرها فقط لا عند هدفها.",
            "لاحظ أن درجة الخروج والدخول تختلفان في الموجه: كم سهمًا يخرج من عقدة وكم يدخلها. ستحتاجها في الترتيب الطوبولوجي بالدرس التالي.",
          ],
          en: [
            "Task dependencies are directed: “deploy site” depends on “test” and “build”, with arrows from a task to what it depends on. Roads are weighted: each edge with a kilometer distance. The adjacency list carries weight as a pair with the neighbor, and direction means the edge is recorded at its source only, not its target.",
            "Notice out-degree and in-degree differ in directed graphs: how many arrows leave a node and how many enter it. You will need them in topological ordering next lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'dependencies = {\n    "deploy": ["test", "build"],\n    "test": ["build"],\n    "build": [],\n}\nroads = {\n    "Cairo": [("Alexandria", 220), ("Giza", 20)],\n    "Alexandria": [("Cairo", 220)],\n    "Giza": [("Cairo", 20)],\n}\nfor city, neighbors in roads.items():\n    for neighbor, km in neighbors:\n        print(city, "->", neighbor, km, "km")\nprint("deploy depends on:", dependencies["deploy"])',
          explanation: {
            ar: "رسم موجه للاعتماد وموزون للطرق بقوائم جوار.",
            en: "Directed dependency graph and weighted roads as adjacency lists.",
          },
          expectedOutput:
            "Cairo -> Alexandria 220 km\nCairo -> Giza 20 km\nAlexandria -> Cairo 220 km\nGiza -> Cairo 20 km\ndeploy depends on: ['test', 'build']",
        },
        table: {
          title: {
            ar: "قرار: أي تمثيل رسم أختار؟ (Decision: which graph representation?)",
            en: "Decision: which graph representation?",
          },
          headers: {
            ar: ["الحاجة", "التمثيل", "لماذا"],
            en: ["Need", "Representation", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "جيران عقدة واجتياز",
                "قائمة جوار",
                "ذاكرة بحجم الحواف وجيران فوريون",
              ],
              cellsEn: [
                "Node neighbors and traversal",
                "Adjacency list",
                "Memory sized by edges, instant neighbors",
              ],
            },
            {
              cellsAr: [
                "سؤال حافة بين عقدتين مرارًا",
                "مصفوفة جوار",
                "فحص O(1) بذاكرة مربعة",
              ],
              cellsEn: [
                "Repeated edge-between-two question",
                "Adjacency matrix",
                "O(1) check with squared memory",
              ],
            },
            {
              cellsAr: [
                "رسم ضخم متناثر الحواف",
                "قائمة جوار",
                "المصفوفة تهدر ذاكرة هائلة",
              ],
              cellsEn: [
                "Huge sparse graph",
                "Adjacency list",
                "Matrix wastes enormous memory",
              ],
            },
            {
              cellsAr: ["رسم صغير كثيف جدًا", "مصفوفة جوار", "بساطة وفحص فوري"],
              cellsEn: [
                "Small very dense graph",
                "Adjacency matrix",
                "Simplicity and instant check",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بناء رسم من قائمة حواف (Building a graph from an edge list)",
          en: "Building a graph from an edge list",
        },
        paragraphs: {
          ar: [
            "البيانات تأتي غالبًا قائمة حواف: أزواج عقد متصلة. نبني قائمة الجوار بإضافة كل حافة عند طرفيها لغير الموجه، مستخدمين setdefault التي تنشئ قائمة فارغة عند أول ظهور للعقدة. نمط بناء ستكرره في كل مسائل الرسوم.",
            "تحقق من التماثل بعد البناء: كل جار يذكرك في قائمته. خطأ نسيان الطرف الثاني يجعل رسمك موجهًا دون قصد ويكسر الاجتياز لاحقًا.",
          ],
          en: [
            "Data often arrives as an edge list: pairs of connected nodes. We build the adjacency list adding each edge at both ends for undirected graphs, using setdefault which creates an empty list at a node's first appearance. A building pattern you will repeat in all graph problems.",
            "Verify symmetry after building: every neighbor mentions you in its list. Forgetting the second end makes your graph directed unintentionally and breaks traversal later.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'edges = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E")]\ngraph = {}\nfor u, v in edges:\n    graph.setdefault(u, []).append(v)\n    graph.setdefault(v, []).append(u)\nfor node in sorted(graph):\n    print(node, "->", graph[node], "degree", len(graph[node]))',
          explanation: {
            ar: "بناء قائمة جوار من حواف بإضافة الطرفين.",
            en: "Building an adjacency list from edges adding both ends.",
          },
          expectedOutput:
            "A -> ['B', 'C'] degree 2\nB -> ['A', 'D'] degree 2\nC -> ['A', 'D'] degree 2\nD -> ['B', 'C', 'E'] degree 3\nE -> ['D'] degree 1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عقدة معزولة تختفي",
            en: "Warning: an isolated node disappears",
          },
          body: {
            ar: "عقدة بلا حواف لا تظهر في قائمة حواف، فلا تُبنى في القاموس. أضف كل العقد صراحة إن كانت المعزولة مهمة لمسألتك.",
            en: "A node with no edges never appears in an edge list, so it is not built into the dictionary. Add all nodes explicitly if isolated ones matter to your problem.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حافة غير موجهة عند طرف واحد",
          en: "Mistake: undirected edge recorded at one end",
        },
        body: {
          ar: "يصبح الرسم موجهًا خفية فيفشل اجتياز من الطرف الآخر. أضف الحافة عند الطرفين دائمًا لغير الموجه.",
          en: "The graph secretly becomes directed and traversal from the other end fails. Always add the edge at both ends for undirected.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصفوفة جوار لرسم ضخم متناثر",
          en: "Mistake: adjacency matrix for a huge sparse graph",
        },
        body: {
          ar: "مليون عقدة تعني تريليون خلية ذاكرة. قائمة الجوار ذاكرتها بحجم الحواف الفعلية.",
          en: "A million nodes means a trillion memory cells. Adjacency-list memory is sized by actual edges.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: خلط موجه بغير موجه",
          en: "Mistake: confusing directed with undirected",
        },
        body: {
          ar: "متابعة حساب ليست صداقة متبادلة، واعتماد مهمة له اتجاه. حدد النوع من معنى العلاقة قبل الكود.",
          en: "Following an account is not mutual friendship, and task dependency has direction. Determine the type from the relationship's meaning before code.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رسم صداقات ودرجات (Exercise: friendship graph and degrees)",
          en: "Exercise: friendship graph and degrees",
        },
        prompt: {
          ar: 'ابنِ رسم صداقات غير موجه من حواف [("Sara","Omar"), ("Sara","Layla"), ("Omar","Layla"), ("Layla","Noura")] واطبع درجة كل شخص والأكثر صداقات.',
          en: 'Build an undirected friendship graph from edges [("Sara","Omar"), ("Sara","Layla"), ("Omar","Layla"), ("Layla","Noura")], printing each person\'s degree and the most connected.',
        },
        requirements: {
          ar: ["أضف الحافة عند الطرفين.", "الأكثر درجة بـmax على الدرجات."],
          en: [
            "Add each edge at both ends.",
            "Most connected via max on degrees.",
          ],
        },
        hint: {
          ar: "الدرجة طول قائمة الجيران في قائمة الجوار.",
          en: "Degree is the neighbor-list length in the adjacency list.",
        },
        solution: {
          language: "python",
          code: 'edges = [("Sara", "Omar"), ("Sara", "Layla"), ("Omar", "Layla"), ("Layla", "Noura")]\ngraph = {}\nfor u, v in edges:\n    graph.setdefault(u, []).append(v)\n    graph.setdefault(v, []).append(u)\nfor person in sorted(graph):\n    print(person, "degree", len(graph[person]))\nmost = max(graph, key=lambda p: len(graph[p]))\nprint("most connected:", most)',
          explanation: {
            ar: "درجات من قوائم الجوار والأكثر صداقات Layla بثلاث.",
            en: "Degrees from neighbor lists; most connected is Layla with three.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رسم موجه ودرجات دخول (Exercise: directed graph and in-degrees)",
          en: "Exercise: directed graph and in-degrees",
        },
        prompt: {
          ar: "من رسم اعتماد موجه احسب درجة دخول كل مهمة: كم مهمة تعتمد عليها مباشرة، واطبعها.",
          en: "From a directed dependency graph compute each task's in-degree: how many tasks depend on it directly, and print them.",
        },
        requirements: {
          ar: ["عدّ ظهور كل عقدة هدفًا في الحواف.", "ابدأ كل العقد بصفر."],
          en: [
            "Count each node's appearances as an edge target.",
            "Start all nodes at zero.",
          ],
        },
        hint: {
          ar: "درجة الدخول عدّ الأسهم الواصلة، تبنى بمرور على الحواف.",
          en: "In-degree counts arriving arrows, built by one pass over edges.",
        },
        solution: {
          language: "python",
          code: 'dependencies = {\n    "deploy": ["test", "build"],\n    "test": ["build"],\n    "build": [],\n}\nin_degree = {task: 0 for task in dependencies}\nfor task, needs in dependencies.items():\n    for need in needs:\n        in_degree[need] = in_degree[need] + 1\nprint(in_degree)',
          explanation: {
            ar: "build تعتمد عليها مهمتان فدرجة دخولها 2.",
            en: "Two tasks depend on build, so its in-degree is 2.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرسم عقد وحواف: أشياء وعلاقات بينها.",
      "موجه بسهم، غير موجه باتجاهين، موزون بكلفة.",
      "قائمة الجوار قاموس جيران بذاكرة بحجم الحواف.",
      "درجة ومسار ودورة وشجرة ومكون مفرداتك الأساسية.",
      "ابنِ من الحواف عند الطرفين لغير الموجه وتحقق.",
    ],
    takeawaysEn: [
      "A graph is nodes and edges: things and relationships.",
      "Directed with arrows, undirected both ways, weighted with cost.",
      "Adjacency list is a neighbor dictionary with edge-sized memory.",
      "Degree, path, cycle, tree, component are your core vocabulary.",
      "Build from edges at both ends for undirected and verify.",
    ],
    glossary: [
      {
        term: "رسم بياني (Graph)",
        definition: {
          ar: "رسم بياني: عقد تصلها حواف تمثل علاقات.",
          en: "Nodes connected by edges representing relationships.",
        },
      },
      {
        term: "عقدة (Node)",
        definition: {
          ar: "عقدة: شيء في الرسم كمدينة أو شخص أو مهمة.",
          en: "A thing in the graph like a city, person, or task.",
        },
      },
      {
        term: "حافة (Edge)",
        definition: {
          ar: "حافة: علاقة أو وصلة بين عقدتين.",
          en: "A relationship or connection between two nodes.",
        },
      },
      {
        term: "قائمة جوار (Adjacency list)",
        definition: {
          ar: "قائمة جوار: قاموس كل عقدة وقائمة جيرانها.",
          en: "A dictionary of each node and its neighbor list.",
        },
      },
      {
        term: "درجة (Degree)",
        definition: {
          ar: "درجة: عدد حواف العقدة أو جيرانها.",
          en: "A node's edge or neighbor count.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: رسوم بيانية وتمثيلها\n# Sanad Academy — Algorithms: graphs and representation\nedges = [("Cairo", "Alexandria"), ("Cairo", "Giza"), ("Alexandria", "Giza")]\ngraph = {}\nfor u, v in edges:\n    graph.setdefault(u, []).append(v)\n    graph.setdefault(v, []).append(u)\nfor city in sorted(graph):\n    print(city, "->", graph[city])',
    quiz: [
      {
        questionAr: "صداقة متبادلة بين أشخاص: نوع الرسم؟",
        questionEn: "Mutual friendship between people: graph type?",
        optionsAr: [
          "غير موجه، الحافة باتجاهين",
          "موجه بسهم",
          "موزون دائمًا",
          "شجرة حتمًا",
        ],
        optionsEn: [
          "Undirected, edge both ways",
          "Directed with an arrow",
          "Always weighted",
          "Necessarily a tree",
        ],
        answer: 0,
        explanationAr: "الصداقة المتبادلة علاقة باتجاهين بلا سهم.",
        explanationEn:
          "Mutual friendship is a two-way relationship with no arrow.",
      },
      {
        questionAr: "رسم مليون عقدة وحواف قليلة لكل عقدة: التمثيل الأنسب؟",
        questionEn:
          "A million-node graph with few edges per node: best representation?",
        optionsAr: [
          "مصفوفة جوار مربعة",
          "قائمة جوار بذاكرة بحجم الحواف",
          "قائمة حواف فقط للاجتياز",
          "لا تمثيل يناسب",
        ],
        optionsEn: [
          "Squared adjacency matrix",
          "Adjacency list with edge-sized memory",
          "Edge list only for traversal",
          "No representation fits",
        ],
        answer: 1,
        explanationAr:
          "المصفوفة تريليون خلية؛ قائمة الجوار بحجم العلاقات الفعلية.",
        explanationEn:
          "The matrix is a trillion cells; the adjacency list is sized by actual relationships.",
      },
      {
        questionAr: "حافة غير موجهة سُجلت عند طرف واحد فقط. الأثر؟",
        questionEn: "An undirected edge recorded at one end only. The effect?",
        optionsAr: [
          "سرعة أكبر صحيحة",
          "درجة مضاعفة صحيحة",
          "رسم موجه خفية واجتياز ناقص من الطرف الآخر",
          "لا أثر",
        ],
        optionsEn: [
          "Correctly faster",
          "Correctly doubled degree",
          "Secretly directed graph and incomplete traversal from the other end",
          "No effect",
        ],
        answer: 2,
        explanationAr: "الجيران عند الطرف الثاني لا يرون الحافة فيفشل الوصول.",
        explanationEn:
          "Neighbors at the second end do not see the edge, so reachability fails.",
      },
      {
        questionAr: "عقدة درجتها صفر في رسم صداقات تعني؟",
        questionEn: "A node of degree zero in a friendship graph means?",
        optionsAr: [
          "أكثر الناس صداقات",
          "خطأ في الرسم حتمًا",
          "عقدة مكررة",
          "شخص معزول بلا صداقات في البيانات",
        ],
        optionsEn: [
          "The most connected person",
          "Necessarily a graph error",
          "A duplicated node",
          "An isolated person with no friendships in the data",
        ],
        answer: 3,
        explanationAr: "الدرجة عدد الحواف؛ صفر يعني عزلة في هذه البيانات.",
        explanationEn:
          "Degree counts edges; zero means isolation in this data.",
      },
    ],
  },
  {
    slug: "bfs-dfs-traversal",
    titleAr:
      "اجتياز الرسوم: بحث بالعرض وبحث بالعمق وترتيب طوبولوجي (BFS, DFS & topological sort)",
    titleEn:
      "Graph traversal: breadth-first, depth-first, and topological order",
    summaryAr:
      "اجتياز الرسم (Traversal) زيارة كل عقدة يمكن الوصول إليها منهجيًا: بحث بالعرض (BFS) طبقة طبقة بطابور ويعطي أقصر طريق بلا أوزان، وبحث بالعمق (DFS) غوصًا بمكدس أو ذاتيًا، وترتيب طوبولوجي لمهام معتمدة بلا دورات.",
    summaryEn:
      "Graph traversal visits every reachable node systematically: breadth-first search layer by layer with a queue giving unweighted shortest paths, depth-first search diving with a stack or recursion, and topological ordering for acyclic task dependencies.",
    duration: "110 دقيقة",
    source: "https://algs4.cs.princeton.edu/home/",
    prerequisitesAr: [
      "الدرس السابق: رسم وقائمة جوار وموجه وموزون.",
      "طابور ومكدس بفكرة الكومة والاستدعاء الذاتي.",
    ],
    prerequisitesEn: [
      "Previous lesson: graphs, adjacency lists, directed and weighted.",
      "Queue and stack ideas from heaps and recursion.",
    ],
    objectivesAr: [
      "تنفيذ بحث بالعرض بطابور ومجموعة مزورة.",
      "استخراج أقصر طريق بلا أوزان من بحث العرض.",
      "تنفيذ بحث بالعمق ذاتيًا وشرح ترتيب زيارته.",
      "كشف المكونات المتصلة باجتياز متكرر.",
      "ترتيب مهام طوبولوجيًا وكشف دورة اعتماد.",
    ],
    objectivesEn: [
      "Implement breadth-first search with a queue and visited set.",
      "Extract unweighted shortest paths from breadth-first search.",
      "Implement depth-first search recursively and explain its order.",
      "Find connected components by repeated traversal.",
      "Topologically order tasks and detect a dependency cycle.",
    ],
    explanationAr: [
      "الاجتياز (Traversal) زيارة منهجية لكل عقدة تصلها الحواف من بداية، مع مجموعة مزورة (Visited) تمنع إعادة زيارة عقدة ودوران لا نهائي في الدورات. بحث بالعرض (Breadth-First Search أو BFS) يستخدم طابورًا (Queue): أول داخل أول خارج، فيزور الجيران القريبين طبقة طبقة كتموج ماء من حجر.",
      "لأن BFS يوسع طبقة طبقة، أول مرة يصل فيها لعقدة تكون بأقل عدد حواف: أقصر طريق في رسم غير موزون (Unweighted Shortest Path). بتسجيل سابق كل عقدة نعيد بناء الطريق نفسه. كلفته O(V+E): كل عقدة وحافة تُلمس مرة بفضل مجموعة المزورة.",
      "بحث بالعمق (Depth-First Search أو DFS) يغوص في طريق واحد لأقصاه قبل التراجع، بمكدس صريح أو استدعاء ذاتي. يناسب كشف الدورات والمكونات وحل المتاهات وترتيب الاعتماد. ترتيب زيارته يختلف عن BFS لكن كلفته نفسها O(V+E)، والاختيار بحسب السؤال: قرب وطبقات أم غوص واستكشاف.",
      "الترتيب الطوبولوجي (Topological Sort) ترتيب مهام موجهة بلا دورات بحيث كل مهمة بعد ما تعتمد عليه: بناء قبل اختبار قبل نشر. خوارزمية كان (Kahn) تبدأ بمهام درجة دخولها صفر وتزيلها تباعًا؛ إن بقيت مهام ولم تصل صفرًا فهناك دورة اعتماد مستحيلة التنفيذ.",
    ],
    explanationEn: [
      "Traversal is systematic visiting of every node reachable from a start, with a visited set preventing revisits and endless cycling. Breadth-first search (BFS) uses a queue, first in first out, visiting near neighbors layer by layer like water ripples from a stone.",
      "Because BFS expands layer by layer, the first time it reaches a node is with the fewest edges: the shortest path in an unweighted graph. Recording each node's predecessor reconstructs the path itself. Its cost is O(V+E): each node and edge touched once thanks to the visited set.",
      "Depth-first search (DFS) dives down one path to its end before backtracking, with an explicit stack or recursion. It suits cycle detection, components, maze solving, and dependency ordering. Its visit order differs from BFS but cost is the same O(V+E); choice follows the question: nearness and layers, or diving and exploring.",
      "Topological sort orders directed acyclic tasks so each task comes after what it depends on: build before test before deploy. Kahn's algorithm starts with zero in-degree tasks and removes them successively; if tasks remain and none reaches zero, there is an impossible dependency cycle.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تموج بحث بالعرض (Start here: an easy example first)",
          en: "Start here: an easy example first — breadth-first ripples",
        },
        paragraphs: {
          ar: [
            "رسم صغير من A: جيرانها B وC، وB تصل D، وC تصل D وE. بحث بالعرض من A يزور A ثم طبقة B وC ثم طبقة D وE. الطابور يحفظ ترتيب الاكتشاف، ومجموعة المزورة تمنع زيارة D مرتين رغم وصولها من طريقين.",
            "شرح سطرًا سطرًا: (1) graph قائمة جوار. (2) queue طابور يبدأ بعقدة البداية، وvisited مجموعة فيها. (3) while ما دام الطابور غير فارغ. (4) popleft تستخرج أقدم عقدة من مقدمة الطابور. (5) اطبعها بترتيب الزيارة. (6) لكل جار غير مزور: علّمه مزورًا وأضفه لنهاية الطابور. deque من مكتبة collections طابور فعال من الطرفين.",
          ],
          en: [
            "Small graph from A: neighbors B and C; B reaches D; C reaches D and E. Breadth-first from A visits A, then layer B and C, then layer D and E. The queue preserves discovery order, and the visited set prevents visiting D twice despite two paths to it.",
            "Line by line: (1) graph is an adjacency list. (2) queue starts with the start node, visited contains it. (3) while the queue is non-empty. (4) popleft extracts the oldest node from the queue front. (5) Print it in visit order. (6) For each unvisited neighbor: mark visited and append to the queue end. deque from collections is an efficient double-ended queue.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\n\ngraph = {\n    "A": ["B", "C"],\n    "B": ["A", "D"],\n    "C": ["A", "D", "E"],\n    "D": ["B", "C"],\n    "E": ["C"],\n}\nqueue = deque(["A"])\nvisited = {"A"}\norder = []\nwhile queue:\n    node = queue.popleft()\n    order.append(node)\n    for neighbor in graph[node]:\n        if neighbor not in visited:\n            visited.add(neighbor)\n            queue.append(neighbor)\nprint("BFS order:", order)',
          explanation: {
            ar: "بحث بالعرض بطابور ومجموعة مزورة طبقة طبقة.",
            en: "Breadth-first search with queue and visited set, layer by layer.",
          },
          expectedOutput: "BFS order: ['A', 'B', 'C', 'D', 'E']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: علّم مزورًا عند الإدراج",
            en: "Warning: mark visited at insertion",
          },
          body: {
            ar: "تعليم العقدة عند إدخالها الطابور لا عند استخراجها يمنع إدخالها مرات من جيران مختلفين وتضخم العمل.",
            en: "Marking a node when enqueueing, not when extracting, prevents multiple insertions from different neighbors and work blowup.",
          },
        },
      },
      {
        title: {
          ar: "أقصر طريق بلا أوزان وسابق كل عقدة (Unweighted shortest path and predecessors)",
          en: "Unweighted shortest path and predecessors",
        },
        paragraphs: {
          ar: [
            "نسجل لكل عقدة مكتشفة سابقتها التي جئنا منها ومسافتها بالحواف. عند الوصول للهدف نمشي بالسابقين عكسيًا لبناء الطريق. أول وصول BFS هو الأقصر لأن الطبقات تتوسع بترتيب المسافة.",
            "لاحظ أن هذا يعمل بلا أوزان فقط؛ طرق بمسافات مختلفة تحتاج خوارزمية الدرس التالي، لأن طبقة حواف أقل قد تكون كيلومترات أكثر.",
          ],
          en: [
            "We record for each discovered node its predecessor we came from and its edge distance. On reaching the target we walk predecessors backward to build the path. BFS first arrival is shortest because layers expand in distance order.",
            "Notice this works unweighted only; roads with differing distances need next lesson's algorithm, because fewer edges may mean more kilometers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\n\ngraph = {\n    "A": ["B", "C"],\n    "B": ["A", "D"],\n    "C": ["A", "D", "E"],\n    "D": ["B", "C", "F"],\n    "E": ["C", "F"],\n    "F": ["D", "E"],\n}\ndef shortest_path(start, target):\n    queue = deque([start])\n    previous = {start: None}\n    while queue:\n        node = queue.popleft()\n        if node == target:\n            break\n        for neighbor in graph[node]:\n            if neighbor not in previous:\n                previous[neighbor] = node\n                queue.append(neighbor)\n    if target not in previous:\n        return None\n    path = []\n    node = target\n    while node is not None:\n        path.append(node)\n        node = previous[node]\n    return list(reversed(path))\n\nprint(shortest_path("A", "F"))\nprint(shortest_path("A", "E"))',
          explanation: {
            ar: "أقصر طريق بلا أوزان ببحث عرض وسابقين معكوسين.",
            en: "Unweighted shortest path by BFS and reversed predecessors.",
          },
          expectedOutput: "['A', 'B', 'D', 'F']\n['A', 'C', 'E']",
        },
        table: {
          title: {
            ar: "قرار: بحث عرض أم عمق؟ (Decision: BFS or DFS?)",
            en: "Decision: BFS or DFS?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "لماذا"],
            en: ["Question", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أقصر طريق بلا أوزان",
                "بحث بالعرض",
                "طبقات بترتيب المسافة",
              ],
              cellsEn: [
                "Unweighted shortest path",
                "Breadth-first",
                "Layers in distance order",
              ],
            },
            {
              cellsAr: [
                "كشف دورة أو مكونات",
                "بحث بالعمق",
                "غوص وتراجع يكشف البنية",
              ],
              cellsEn: [
                "Cycle or component detection",
                "Depth-first",
                "Diving and backtracking reveal structure",
              ],
            },
            {
              cellsAr: ["أقرب عقدة بصفة ما", "بحث بالعرض", "الأقرب يُكتشف أولًا"],
              cellsEn: [
                "Nearest node with a property",
                "Breadth-first",
                "Nearest is discovered first",
              ],
            },
            {
              cellsAr: [
                "ذاكرة ضيقة ورسم عميق",
                "بحث بالعمق بحذر",
                "طابور العرض قد يتضخم بالطبقة",
              ],
              cellsEn: [
                "Tight memory, deep graph",
                "Depth-first carefully",
                "BFS queue may swell with a layer",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بحث بالعمق وترتيب طوبولوجي للمهام (Depth-first and topological task order)",
          en: "Depth-first and topological task order",
        },
        paragraphs: {
          ar: [
            "بحث بالعمق ذاتيًا يغوص: من A إلى B إلى D ثم يتراجع لـC ثم E في مثالنا بحسب ترتيب الجيران. والترتيب الطوبولوجي بخوارزمية كان: مهام بلا اعتماد أولًا، إزالتها تخفض درجات دخول معتمديها، وهكذا حتى تنفد أو تظهر دورة.",
            "في كود المهام: build بلا اعتماد يخرج أولًا، فيصبح test جاهزًا، ثم deploy أخيرًا. إن أضفت اعتماد build على deploy ظهرت دورة وبقيت مهام بلا صفر، فنعلن الاستحالة.",
          ],
          en: [
            "Recursive depth-first dives: from A to B to D, then backtracks to C then E in our example by neighbor order. Topological ordering by Kahn's algorithm: tasks with no dependencies first; removing them lowers dependents' in-degrees, and so on until exhausted or a cycle appears.",
            "In the tasks code: build with no dependencies leaves first, test becomes ready, then deploy last. If you add build depending on deploy, a cycle appears and tasks remain with no zero, so we declare impossibility.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\n\ngraph = {\n    "A": ["B", "C"],\n    "B": ["A", "D"],\n    "C": ["A", "D", "E"],\n    "D": ["B", "C"],\n    "E": ["C"],\n}\nvisited = set()\norder = []\ndef dfs(node):\n    visited.add(node)\n    order.append(node)\n    for neighbor in graph[node]:\n        if neighbor not in visited:\n            dfs(neighbor)\ndfs("A")\nprint("DFS order:", order)\n\ndependencies = {"deploy": ["test"], "test": ["build"], "build": []}\nin_degree = {task: len(needs) for task, needs in dependencies.items()}\ndependents = {task: [] for task in dependencies}\nfor task, needs in dependencies.items():\n    for need in needs:\n        dependents[need].append(task)\nqueue = deque([t for t, d in in_degree.items() if d == 0])\nschedule = []\nwhile queue:\n    task = queue.popleft()\n    schedule.append(task)\n    for dependent in dependents[task]:\n        in_degree[dependent] = in_degree[dependent] - 1\n        if in_degree[dependent] == 0:\n            queue.append(dependent)\nprint("schedule:", schedule)',
          explanation: {
            ar: "بحث عمق ذاتي وترتيب مهام طوبولوجي بخوارزمية كان.",
            en: "Recursive depth-first and Kahn topological task ordering.",
          },
          expectedOutput:
            "DFS order: ['A', 'B', 'D', 'C', 'E']\nschedule: ['build', 'test', 'deploy']",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: دورة اعتماد تعني استحالة",
            en: "Note: a dependency cycle means impossibility",
          },
          body: {
            ar: "إن انتهى الترتيب الطوبولوجي ومهام باقية، فبينها دورة: كل مهمة تنتظر أخرى في الدورة. اكسر الدورة بإعادة تصميم الاعتماد.",
            en: "If topological ordering ends with tasks remaining, among them is a cycle: each waits for another in the cycle. Break it by redesigning dependencies.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اجتياز بلا مجموعة مزورة",
          en: "Mistake: traversal without a visited set",
        },
        body: {
          ar: "الدورات تعيد زيارة العقد للأبد. علّم كل عقدة عند اكتشافها أول مرة.",
          en: "Cycles revisit nodes forever. Mark each node at first discovery.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أقصر طريق BFS على رسم موزون",
          en: "Mistake: BFS shortest path on a weighted graph",
        },
        body: {
          ar: "حواف أقل لا تعني كلفة أقل مع الأوزان. الموزون يحتاج خوارزمية الدرس التالي.",
          en: "Fewer edges does not mean lower cost with weights. Weighted needs next lesson's algorithm.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ترتيب طوبولوجي مع دورة",
          en: "Mistake: topological order with a cycle",
        },
        body: {
          ar: "دورة اعتماد لا ترتيب صالح لها؛ اكشفها ببقاء مهام بلا درجة دخول صفر.",
          en: "A dependency cycle has no valid order; detect it by tasks remaining with no zero in-degree.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مكونات متصلة (Exercise: connected components)",
          en: "Exercise: connected components",
        },
        prompt: {
          ar: "رسم فيه جزيرتان: [A-B-C] و[D-E] وF معزولة. اكتب كودًا يجد كل المكونات المتصلة ببحث عرض متكرر من كل عقدة غير مزورة.",
          en: "A graph with two islands [A-B-C] and [D-E] plus isolated F. Write code finding all connected components by repeated BFS from each unvisited node.",
        },
        requirements: {
          ar: [
            "مجموعة مزورة عالمية لكل المكونات.",
            "كل اجتياز يعطي مكونًا واحدًا.",
          ],
          en: [
            "One global visited set across components.",
            "Each traversal yields one component.",
          ],
        },
        hint: {
          ar: "ابدأ اجتيازًا جديدًا كلما وجدت عقدة لم تُزر بعد.",
          en: "Start a new traversal whenever you find an unvisited node.",
        },
        solution: {
          language: "python",
          code: 'from collections import deque\n\ngraph = {\n    "A": ["B"], "B": ["A", "C"], "C": ["B"],\n    "D": ["E"], "E": ["D"], "F": [],\n}\nvisited = set()\ncomponents = []\nfor start in graph:\n    if start in visited:\n        continue\n    component = []\n    queue = deque([start])\n    visited.add(start)\n    while queue:\n        node = queue.popleft()\n        component.append(node)\n        for neighbor in graph[node]:\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append(neighbor)\n    components.append(component)\nprint(components)',
          explanation: {
            ar: "ثلاثة مكونات: جزيرتان وعقدة معزولة.",
            en: "Three components: two islands and an isolated node.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مسافة BFS لكل العقد (Exercise: BFS distances to all nodes)",
          en: "Exercise: BFS distances to all nodes",
        },
        prompt: {
          ar: "احسب مسافة الحواف من A لكل عقدة في رسم الدرس واطبع قاموس المسافات.",
          en: "Compute edge distance from A to every node in the lesson graph and print the distance dictionary.",
        },
        requirements: {
          ar: [
            "مسافة الجار تساوي مسافة الحالي زائد واحد.",
            "علّم عند الإدراج في الطابور.",
          ],
          en: [
            "Neighbor distance equals current distance plus one.",
            "Mark at enqueue time.",
          ],
        },
        hint: {
          ar: "طبقات BFS هي المسافات نفسها مرتبة تصاعديًا.",
          en: "BFS layers are exactly the distances in ascending order.",
        },
        solution: {
          language: "python",
          code: 'from collections import deque\n\ngraph = {\n    "A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D", "E"],\n    "D": ["B", "C"], "E": ["C"],\n}\ndistance = {"A": 0}\nqueue = deque(["A"])\nwhile queue:\n    node = queue.popleft()\n    for neighbor in graph[node]:\n        if neighbor not in distance:\n            distance[neighbor] = distance[node] + 1\n            queue.append(neighbor)\nprint(distance)',
          explanation: {
            ar: "مسافات حواف من A: صفر وواحد وواحد واثنان واثنان.",
            en: "Edge distances from A: zero, one, one, two, two.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مزورة تمنع الدوران، وطابور للعرض ومكدس للعمق.",
      "بحث العرض أقصر طريق بلا أوزان بطبقاته.",
      "بحث العمق يغوص ويتراجع لكشف البنية.",
      "الترتيب الطوبولوجي مهام بلا دورات بدرجات دخول.",
      "كلفة الاجتياز O(V+E) بلمس كل عقدة وحافة مرة.",
    ],
    takeawaysEn: [
      "Visited prevents cycling; queue for breadth, stack for depth.",
      "Breadth-first gives unweighted shortest paths by layers.",
      "Depth-first dives and backtracks to reveal structure.",
      "Topological order handles acyclic tasks by in-degrees.",
      "Traversal costs O(V+E), touching each node and edge once.",
    ],
    glossary: [
      {
        term: "اجتياز (Traversal)",
        definition: {
          ar: "اجتياز: زيارة منهجية لكل عقدة يمكن الوصول إليها.",
          en: "Systematic visiting of every reachable node.",
        },
      },
      {
        term: "بحث بالعرض (BFS)",
        definition: {
          ar: "بحث بالعرض: زيارة طبقة طبقة بطابور.",
          en: "Layer-by-layer visiting with a queue.",
        },
      },
      {
        term: "بحث بالعمق (DFS)",
        definition: {
          ar: "بحث بالعمق: غوص في طريق لأقصاه قبل التراجع.",
          en: "Diving down one path to its end before backtracking.",
        },
      },
      {
        term: "طابور (Queue)",
        definition: {
          ar: "طابور: أول داخل أول خارج كصف انتظار.",
          en: "First in, first out, like a waiting line.",
        },
      },
      {
        term: "ترتيب طوبولوجي (Topological sort)",
        definition: {
          ar: "ترتيب طوبولوجي: مهام بعد ما تعتمد عليه بلا دورات.",
          en: "Tasks after their dependencies, with no cycles.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: اجتياز الرسوم\n# Sanad Academy — Algorithms: graph traversal\nfrom collections import deque\n\ngraph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D", "E"], "D": ["B", "C"], "E": ["C"]}\nqueue = deque(["A"])\nvisited = {"A"}\norder = []\nwhile queue:\n    node = queue.popleft()\n    order.append(node)\n    for neighbor in graph[node]:\n        if neighbor not in visited:\n            visited.add(neighbor)\n            queue.append(neighbor)\nprint("BFS:", order)',
    quiz: [
      {
        questionAr: "أقصر طريق بعدد الحواف في رسم غير موزون: الأداة؟",
        questionEn:
          "Shortest path by edge count in an unweighted graph: the tool?",
        optionsAr: [
          "بحث بالعرض لأنه يوسع طبقة طبقة",
          "بحث بالعمق دائمًا",
          "فرز فقاعي",
          "تجزئة عضوية",
        ],
        optionsEn: [
          "Breadth-first because it expands layer by layer",
          "Always depth-first",
          "Bubble sort",
          "Membership hashing",
        ],
        answer: 0,
        explanationAr: "أول وصول بطبقات المسافة هو الأقل حواف حتمًا.",
        explanationEn:
          "First arrival by distance layers is necessarily fewest edges.",
      },
      {
        questionAr: "اجتياز بلا مجموعة مزورة في رسم فيه دورة. الأثر؟",
        questionEn:
          "Traversal without a visited set in a cyclic graph. The effect?",
        optionsAr: [
          "نتيجة أسرع صحيحة",
          "إعادة زيارة لا نهائية حول الدورة",
          "حذف الدورة تلقائيًا",
          "ترتيب طوبولوجي",
        ],
        optionsEn: [
          "Faster correct result",
          "Endless revisiting around the cycle",
          "Cycle auto-deleted",
          "Topological order",
        ],
        answer: 1,
        explanationAr: "المزورة هي ذاكرة الاجتياز التي تمنع الدوران.",
        explanationEn: "Visited is the traversal memory preventing cycling.",
      },
      {
        questionAr: "ترتيب طوبولوجي انتهى وبقيت مهام. الاستنتاج؟",
        questionEn:
          "Topological ordering ended with tasks remaining. Conclusion?",
        optionsAr: [
          "المهام الباقية اختيارية",
          "درجات الدخول خاطئة حتمًا",
          "دورة اعتماد بين الباقية لا ترتيب صالح لها",
          "الطابور صغير",
        ],
        optionsEn: [
          "Remaining tasks are optional",
          "In-degrees are necessarily wrong",
          "A dependency cycle among the remaining with no valid order",
          "The queue is small",
        ],
        answer: 2,
        explanationAr: "كل باقية تنتظر أخرى في دورة، فلا صفر يبدأ منه.",
        explanationEn:
          "Each remaining task waits for another in a cycle, so no zero to start from.",
      },
      {
        questionAr: "كلفة بحث عرض على رسم V عقدة وE حافة؟",
        questionEn: "Breadth-first cost on a graph of V nodes and E edges?",
        optionsAr: [
          "O(V×E) دائمًا",
          "O(V²) حتمًا",
          "O(log V) فقط",
          "O(V+E) كل عقدة وحافة مرة",
        ],
        optionsEn: [
          "Always O(V×E)",
          "Necessarily O(V²)",
          "Only O(log V)",
          "O(V+E), each node and edge once",
        ],
        answer: 3,
        explanationAr: "المزورة تضمن لمس كل عقدة وحافة مرة واحدة.",
        explanationEn: "Visited guarantees touching each node and edge once.",
      },
    ],
  },
  {
    slug: "dijkstra-shortest-path",
    titleAr:
      "أقصر طريق موزون: خوارزمية ديكسترا وكومة أولوية (Dijkstra's shortest path)",
    titleEn:
      "Weighted shortest path: Dijkstra's algorithm with a priority heap",
    summaryAr:
      "عندما لكل طريق مسافة مختلفة، حواف أقل لا تعني أقصر. خوارزمية ديكسترا (Dijkstra) تستخرج دائمًا أقرب عقدة غير محسومة من كومة أولوية وترخّي (Relax) جيرانها، فتجد أقصر الطرق من مصدر واحد في رسم بأوزان غير سالبة.",
    summaryEn:
      "When every road has a different distance, fewer edges does not mean shorter. Dijkstra's algorithm repeatedly extracts the nearest unsettled node from a priority heap and relaxes its neighbors, finding shortest paths from one source in a graph with non-negative weights.",
    duration: "110 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدروس السابقة: رسم موزون وبحث عرض وكومة أولوية.",
      "قاموس مسافات وزوج أولوية في heapq.",
    ],
    prerequisitesEn: [
      "Previous lessons: weighted graphs, BFS, and priority heaps.",
      "Distance dictionaries and priority tuples in heapq.",
    ],
    objectivesAr: [
      "شرح الاسترخاء بلغة تحسين أفضل مسافة معروفة.",
      "تنفيذ ديكسترا بكومة أولوية وسابقين.",
      "تتبّع استخراج أقرب عقدة وحسمها نهائيًا.",
      "ذكر شرط الأوزان غير السالبة وبديل السالبة.",
      "مقارنة ديكسترا ببحث العرض كلفة ونطاقًا.",
    ],
    objectivesEn: [
      "Explain relaxation as improving the best known distance.",
      "Implement Dijkstra with a priority heap and predecessors.",
      "Trace extracting and permanently settling the nearest node.",
      "State the non-negative weight condition and the negative alternative.",
      "Compare Dijkstra with BFS on cost and scope.",
    ],
    explanationAr: [
      "مسألة أقصر طريق (Shortest Path): من مدينة مصدر إلى كل مدينة أخرى بأقل مجموع مسافات. بحث العرض يفشل موزونًا لأن طريقًا بحافتين طويلتين قد يخسر أمام ثلاث قصيرة. ديكسترا (Dijkstra) يعمم فكرة الطبقات: بدل طبقة حواف، طبقة مسافة فعلية، ودائمًا احسم أقرب عقدة غير محسومة تاليًا.",
      "الاسترخاء (Relaxation) قلب الخوارزمية: لكل عقدة أفضل مسافة معروفة حتى الآن، تبدأ صفرًا للمصدر ولا نهاية لغيره. عند حسم عقدة، افحص جيرانها: إن كان الوصول عبرها أقصر من المعروف للجار، حدّث مسافته وسابقه وادفعه للكومة. كل تحسين يضيّق المعروف نحو الحقيقي.",
      "لماذا حسم الأقرب آمن؟ أي طريق بديل لعقدة مستخرجة بأصغر مسافة معروفة يجب أن يمر بعقدة غير محسومة مسافتها أكبر أو تساوي، وبأوزان غير سالبة لا يمكن أن يصبح أقصر. هذا الضمان ينهار مع وزن سالب، فتلك مسائل خوارزمية بيلمان-فورد (Bellman-Ford) الأبطأ والأعم.",
      "الكلفة بكومة أولوية O((V+E) log V) تقريبًا: كل عقدة تُحسم مرة وكل حافة تُرخّى مرة ودفعات كومة لوغاريتمية. تطبيقاتها خرائط وشبكات وتوجيه حزم وجدولة. ونسخة هدف واحد تتوقف عند حسم الهدف دون حساب كل العقد.",
    ],
    explanationEn: [
      "The shortest-path problem: from a source city to every other city with least total distance. BFS fails weighted because a two-long-edge route may lose to three short ones. Dijkstra generalizes the layer idea: instead of edge layers, actual distance layers, always settling the nearest unsettled node next.",
      "Relaxation is the algorithm's heart: each node has a best known distance, starting zero for the source and infinity for others. When settling a node, examine its neighbors: if reaching a neighbor through it is shorter than the neighbor's known distance, update its distance and predecessor and push it to the heap. Each improvement narrows the known toward the true.",
      "Why is settling the nearest safe? Any alternative route to a node extracted with smallest known distance must pass through an unsettled node whose distance is at least as large, and with non-negative weights cannot become shorter. This guarantee collapses with a negative weight; those problems belong to the slower, more general Bellman-Ford algorithm.",
      "Cost with a priority heap is about O((V+E) log V): each node settled once, each edge relaxed once, heap pushes logarithmic. Applications include maps, networks, packet routing, and scheduling. A single-target version stops when the target is settled without computing all nodes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أقرب مدينة تاليًا (Start here: an easy example first)",
          en: "Start here: an easy example first — nearest city next",
        },
        paragraphs: {
          ar: [
            "من A: إلى B مسافة 4 وإلى C مسافة 1، ومن C إلى B مسافة 2 وإلى D مسافة 5، ومن B إلى D مسافة 1. أقصر طريق لـD ليس A-B-D بمجموع 5 بل A-C-B-D بمجموع 4. ديكسترا يكتشف هذا بحسم الأقرب تاليًا: A ثم C ثم B ثم D.",
            "شرح سطرًا سطرًا: (1) graph قائمة جوار موزونة أزواج جار ومسافة. (2) distances أفضل مسافة معروفة، المصدر صفر وغيره لا نهاية float('inf'). (3) heap كومة أولوية تبدأ بزوج مسافة ومصدر. (4) نستخرج الأقرب؛ إن كان أبعد من المعروف فهو نسخة قديمة نتخطاها. (5) لكل جار: مسافة جديدة عبر الحالي. (6) إن كانت أقصر من المعروفة حدّث وادفع للكومة. (7) اطبع المسافات النهائية.",
          ],
          en: [
            "From A: to B distance 4 and to C distance 1; from C to B distance 2 and to D distance 5; from B to D distance 1. The shortest route to D is not A-B-D totaling 5 but A-C-B-D totaling 4. Dijkstra discovers this settling nearest next: A, then C, then B, then D.",
            "Line by line: (1) graph is a weighted adjacency list of neighbor-distance pairs. (2) distances holds best known distance, source zero, others infinity float('inf'). (3) heap is a priority heap starting with a distance-source pair. (4) Extract the nearest; if farther than known it is a stale copy we skip. (5) For each neighbor: new distance through the current. (6) If shorter than known, update and push to the heap. (7) Print final distances.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\n\ngraph = {\n    "A": [("B", 4), ("C", 1)],\n    "B": [("A", 4), ("C", 2), ("D", 1)],\n    "C": [("A", 1), ("B", 2), ("D", 5)],\n    "D": [("B", 1), ("C", 5)],\n}\ndistances = {node: float("inf") for node in graph}\ndistances["A"] = 0\nheap = [(0, "A")]\nwhile heap:\n    distance, node = heapq.heappop(heap)\n    if distance > distances[node]:\n        continue\n    for neighbor, weight in graph[node]:\n        new_distance = distance + weight\n        if new_distance < distances[neighbor]:\n            distances[neighbor] = new_distance\n            heapq.heappush(heap, (new_distance, neighbor))\nprint(distances)',
          explanation: {
            ar: "ديكسترا بكومة أولوية واسترخاء جيران وتخطي نسخ قديمة.",
            en: "Dijkstra with priority heap, neighbor relaxation, and stale skipping.",
          },
          expectedOutput: "{'A': 0, 'B': 3, 'C': 1, 'D': 4}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تخطَّ النسخ القديمة في الكومة",
            en: "Tip: skip stale heap copies",
          },
          body: {
            ar: "عقدة قد تدخل الكومة بمسافة ثم تتحسن وتدخل ثانية؛ عند استخراج نسخة أبعد من المعروفة تخطاها. نمط قياسي يبسّط التنفيذ.",
            en: "A node may enter the heap with a distance, improve, and enter again; when extracting a copy farther than known, skip it. A standard pattern simplifying implementation.",
          },
        },
      },
      {
        title: {
          ar: "بناء الطريق نفسه بالسابقين (Reconstructing the path with predecessors)",
          en: "Reconstructing the path with predecessors",
        },
        paragraphs: {
          ar: [
            "المسافات وحدها لا ترسم الطريق؛ نسجل سابق كل عقدة عند تحسين مسافتها، ثم نمشي من الهدف عكسيًا للمصدر ونعكس. نفس فكرة سابق بحث العرض لكن التحسين هنا بالمسافة الموزونة لا بطبقة الحواف.",
            "تتبّع مثالنا: سابق C هو A، وسابق B يتحسن من A إلى C عندما نكتشف 1+2 أصغر من 4، وسابق D هو B. الطريق معكوسًا D-B-C-A فيصبح A-C-B-D بمجموع 4.",
          ],
          en: [
            "Distances alone do not draw the route; we record each node's predecessor when improving its distance, then walk from target back to source and reverse. The same predecessor idea as BFS, but improvement here is by weighted distance, not edge layer.",
            "Trace our example: C's predecessor is A; B's predecessor improves from A to C when we discover 1+2 is less than 4; D's predecessor is B. The route reversed is D-B-C-A, becoming A-C-B-D totaling 4.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\n\ngraph = {\n    "A": [("B", 4), ("C", 1)],\n    "B": [("A", 4), ("C", 2), ("D", 1)],\n    "C": [("A", 1), ("B", 2), ("D", 5)],\n    "D": [("B", 1), ("C", 5)],\n}\ndef dijkstra_path(start, target):\n    distances = {node: float("inf") for node in graph}\n    previous = {start: None}\n    distances[start] = 0\n    heap = [(0, start)]\n    while heap:\n        distance, node = heapq.heappop(heap)\n        if distance > distances[node]:\n            continue\n        if node == target:\n            break\n        for neighbor, weight in graph[node]:\n            new_distance = distance + weight\n            if new_distance < distances[neighbor]:\n                distances[neighbor] = new_distance\n                previous[neighbor] = node\n                heapq.heappush(heap, (new_distance, neighbor))\n    if target not in previous:\n        return None, float("inf")\n    path = []\n    node = target\n    while node is not None:\n        path.append(node)\n        node = previous[node]\n    return list(reversed(path)), distances[target]\n\nprint(dijkstra_path("A", "D"))',
          explanation: {
            ar: "ديكسترا بهدف واحد وسابقين لبناء أقصر طريق.",
            en: "Single-target Dijkstra with predecessors building the shortest path.",
          },
          expectedOutput: "(['A', 'C', 'B', 'D'], 4)",
        },
        table: {
          title: {
            ar: "قرار: أي أقصر طريق أستخدم؟ (Decision: which shortest path?)",
            en: "Decision: which shortest path?",
          },
          headers: {
            ar: ["الرسم", "الأداة", "لماذا"],
            en: ["Graph", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "غير موزون أو وزن واحد",
                "بحث بالعرض",
                "طبقات حواف هي المسافة",
              ],
              cellsEn: [
                "Unweighted or unit weight",
                "Breadth-first",
                "Edge layers are the distance",
              ],
            },
            {
              cellsAr: [
                "أوزان غير سالبة",
                "ديكسترا بكومة",
                "حسم الأقرب آمن وسريع",
              ],
              cellsEn: [
                "Non-negative weights",
                "Dijkstra with heap",
                "Settling nearest is safe and fast",
              ],
            },
            {
              cellsAr: [
                "أوزان سالبة بلا دورة سالبة",
                "بيلمان-فورد",
                "ديكسترا يفقد ضمانه",
              ],
              cellsEn: [
                "Negative weights, no negative cycle",
                "Bellman-Ford",
                "Dijkstra loses its guarantee",
              ],
            },
            {
              cellsAr: [
                "كل الأزواج ورسم صغير",
                "فلويد-وارشال لاحقًا",
                "مصفوفة مسافات شاملة",
              ],
              cellsEn: [
                "All pairs, small graph",
                "Floyd-Warshall later",
                "A complete distance matrix",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عندما تكذب الحواف القليلة (When fewer edges lie)",
          en: "When fewer edges lie",
        },
        paragraphs: {
          ar: [
            "طريق مباشر A إلى D بمسافة 10 حافة واحدة، وبديل A-B-C-D بثلاث حواف مجموعها 3. بحث العرض يختار المباشر لحوافه الأقل ويخطئ موزونًا؛ ديكسترا يختار البديل الأقصر فعلًا. هذا الفرق وحده يبرر الخوارزمية كلها.",
            "قارن في الكود مسافة ديكسترا بمسافة الحواف من بحث العرض على الرسم نفسه، واشرح لماذا اختلف الجوابان باختلاف سؤال المسافة.",
          ],
          en: [
            "A direct A-to-D road of distance 10 is one edge; an alternative A-B-C-D of three edges totals 3. BFS chooses the direct for fewer edges and errs weighted; Dijkstra chooses the truly shorter alternative. This difference alone justifies the whole algorithm.",
            "Compare in code Dijkstra's distance with BFS edge distance on the same graph, explaining why answers differ by the distance question asked.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\nfrom collections import deque\n\ngraph = {\n    "A": [("D", 10), ("B", 1)],\n    "B": [("A", 1), ("C", 1)],\n    "C": [("B", 1), ("D", 1)],\n    "D": [("A", 10), ("C", 1)],\n}\n# BFS counts edges only\nqueue = deque([("A", 0)])\nseen = {"A"}\nwhile queue:\n    node, edges = queue.popleft()\n    if node == "D":\n        print("BFS edges to D:", edges)\n        break\n    for neighbor, _ in graph[node]:\n        if neighbor not in seen:\n            seen.add(neighbor)\n            queue.append((neighbor, edges + 1))\n\n# Dijkstra sums weights\ndistances = {node: float("inf") for node in graph}\ndistances["A"] = 0\nheap = [(0, "A")]\nwhile heap:\n    distance, node = heapq.heappop(heap)\n    if distance > distances[node]:\n        continue\n    for neighbor, weight in graph[node]:\n        if distance + weight < distances[neighbor]:\n            distances[neighbor] = distance + weight\n            heapq.heappush(heap, (distances[neighbor], neighbor))\nprint("Dijkstra distance to D:", distances["D"])',
          explanation: {
            ar: "مقارنة حواف بحث العرض بمسافة ديكسترا الموزونة.",
            en: "Comparing BFS edge count with Dijkstra weighted distance.",
          },
          expectedOutput: "BFS edges to D: 1\nDijkstra distance to D: 3",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وزن سالب يكسر الضمان",
            en: "Warning: negative weight breaks the guarantee",
          },
          body: {
            ar: "حافة سالبة قد تجعل طريقًا عبر عقدة أبعد ظاهريًا أقصر فعلًا بعد حسم عقدة. ديكسترا للأوزان غير السالبة فقط.",
            en: "A negative edge can make a route through an apparently farther node actually shorter after settling. Dijkstra is for non-negative weights only.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ديكسترا على أوزان سالبة",
          en: "Mistake: Dijkstra on negative weights",
        },
        body: {
          ar: "ضمان حسم الأقرب ينهار؛ استخدم بيلمان-فورد للأوزان السالبة بلا دورات سالبة.",
          en: "The settle-nearest guarantee collapses; use Bellman-Ford for negative weights without negative cycles.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحث عرض لأقصر طريق موزون",
          en: "Mistake: BFS for weighted shortest path",
        },
        body: {
          ar: "حواف أقل قد تعني مسافة أكبر. الموزون غير السالب لديكسترا.",
          en: "Fewer edges may mean greater distance. Non-negative weighted belongs to Dijkstra.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: نسيان تخطي نسخ الكومة القديمة",
          en: "Mistake: forgetting to skip stale heap copies",
        },
        body: {
          ar: "نسخة بمسافة أبعد من المعروفة إن عولجت أضاعت وقتًا وقد تفسد سابقين؛ تخطاها بمقارنة المسافة.",
          en: "A copy farther than known wastes time and may corrupt predecessors if processed; skip it by distance comparison.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أقصر طريق شبكة صغيرة (Exercise: small network shortest path)",
          en: "Exercise: small network shortest path",
        },
        prompt: {
          ar: "طبّق ديكسترا على شبكة: A-B(2)، A-C(5)، B-C(1)، B-D(4)، C-D(1)، واطبع مسافات كل العقد من A والطريق إلى D.",
          en: "Apply Dijkstra to a network: A-B(2), A-C(5), B-C(1), B-D(4), C-D(1), printing all distances from A and the path to D.",
        },
        requirements: {
          ar: ["رسم غير موجه بأزواج موزونة.", "سابقون لبناء طريق D."],
          en: [
            "Undirected graph with weighted pairs.",
            "Predecessors to build the D path.",
          ],
        },
        hint: {
          ar: "أقصر لـC عبر B بمجموع 3 لا مباشرة 5.",
          en: "Shortest to C is via B totaling 3, not direct 5.",
        },
        solution: {
          language: "python",
          code: 'import heapq\n\ngraph = {\n    "A": [("B", 2), ("C", 5)],\n    "B": [("A", 2), ("C", 1), ("D", 4)],\n    "C": [("A", 5), ("B", 1), ("D", 1)],\n    "D": [("B", 4), ("C", 1)],\n}\ndistances = {node: float("inf") for node in graph}\nprevious = {"A": None}\ndistances["A"] = 0\nheap = [(0, "A")]\nwhile heap:\n    distance, node = heapq.heappop(heap)\n    if distance > distances[node]:\n        continue\n    for neighbor, weight in graph[node]:\n        if distance + weight < distances[neighbor]:\n            distances[neighbor] = distance + weight\n            previous[neighbor] = node\n            heapq.heappush(heap, (distances[neighbor], neighbor))\nprint(distances)\npath = []\nnode = "D"\nwhile node is not None:\n    path.append(node)\n    node = previous[node]\nprint(list(reversed(path)))',
          explanation: {
            ar: "مسافات وطريق A-B-C-D بمجموع 4.",
            en: "Distances and path A-B-C-D totaling 4.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هدف غير قابل للوصول (Exercise: unreachable target)",
          en: "Exercise: unreachable target",
        },
        prompt: {
          ar: "عدّل دالة طريق ديكسترا لتتعامل مع هدف في جزيرة منفصلة وتعيد None ولا نهاية، واختبرها.",
          en: "Modify the Dijkstra path function to handle a target on a separate island, returning None and infinity, and test it.",
        },
        requirements: {
          ar: ["عقدة معزولة في الرسم.", "فحص وجود الهدف في السابقين."],
          en: [
            "An isolated node in the graph.",
            "Check target presence in predecessors.",
          ],
        },
        hint: {
          ar: "مسافة لا نهاية تعني لم يُكتشف الهدف أبدًا.",
          en: "Infinite distance means the target was never discovered.",
        },
        solution: {
          language: "python",
          code: 'import heapq\n\ngraph = {"A": [("B", 1)], "B": [("A", 1)], "Z": []}\ndistances = {node: float("inf") for node in graph}\ndistances["A"] = 0\nheap = [(0, "A")]\nwhile heap:\n    distance, node = heapq.heappop(heap)\n    if distance > distances[node]:\n        continue\n    for neighbor, weight in graph[node]:\n        if distance + weight < distances[neighbor]:\n            distances[neighbor] = distance + weight\n            heapq.heappush(heap, (distances[neighbor], neighbor))\nprint("distance to Z:", distances["Z"])\nprint("reachable:", distances["Z"] != float("inf"))',
          explanation: {
            ar: "لا نهاية تعلن عدم الوصول بوضوح لا انهيارًا.",
            en: "Infinity declares unreachability clearly, not a crash.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ديكسترا يحسم أقرب عقدة غير محسومة تاليًا دائمًا.",
      "الاسترخاء تحسين أفضل مسافة معروفة عبر جار.",
      "كومة أولوية وسابقون ومسافات لا نهاية ابتداءً.",
      "شرط صارم: أوزان غير سالبة فقط.",
      "حواف أقل لا تعني أقصر موزونًا أبدًا.",
    ],
    takeawaysEn: [
      "Dijkstra always settles the nearest unsettled node next.",
      "Relaxation improves the best known distance through a neighbor.",
      "Priority heap, predecessors, and infinity initial distances.",
      "Strict condition: non-negative weights only.",
      "Fewer edges never means shorter when weighted.",
    ],
    glossary: [
      {
        term: "ديكسترا (Dijkstra)",
        definition: {
          ar: "ديكسترا: أقصر طريق موزون بحسم الأقرب تاليًا.",
          en: "Weighted shortest path by settling nearest next.",
        },
      },
      {
        term: "استرخاء (Relaxation)",
        definition: {
          ar: "استرخاء: تحسين مسافة جار عبر عقدة محسومة.",
          en: "Improving a neighbor's distance through a settled node.",
        },
      },
      {
        term: "حسم (Settling)",
        definition: {
          ar: "حسم: تثبيت مسافة عقدة نهائيًا عند استخراجها الأقرب.",
          en: "Finalizing a node's distance when extracted as nearest.",
        },
      },
      {
        term: "وزن (Weight)",
        definition: {
          ar: "وزن: كلفة حافة كمسافة أو زمن أو سعر.",
          en: "An edge cost like distance, time, or price.",
        },
      },
      {
        term: "لا نهاية (Infinity)",
        definition: {
          ar: "لا نهاية: مسافة ابتدائية تعني غير مكتشفة بعد.",
          en: "Initial distance meaning not yet discovered.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: ديكسترا\n# Sanad Academy — Algorithms: Dijkstra\nimport heapq\n\ngraph = {"A": [("B", 4), ("C", 1)], "B": [("A", 4), ("C", 2), ("D", 1)], "C": [("A", 1), ("B", 2), ("D", 5)], "D": [("B", 1), ("C", 5)]}\ndistances = {node: float("inf") for node in graph}\ndistances["A"] = 0\nheap = [(0, "A")]\nwhile heap:\n    distance, node = heapq.heappop(heap)\n    if distance > distances[node]:\n        continue\n    for neighbor, weight in graph[node]:\n        if distance + weight < distances[neighbor]:\n            distances[neighbor] = distance + weight\n            heapq.heappush(heap, (distances[neighbor], neighbor))\nprint(distances)',
    quiz: [
      {
        questionAr: "لماذا حسم أقرب عقدة في ديكسترا آمن؟",
        questionEn: "Why is settling the nearest node in Dijkstra safe?",
        optionsAr: [
          "أي بديل يمر بغير محسومة أبعد وبأوزان غير سالبة لا يقصر",
          "الكومة مرتبة كاملة",
          "الحواف متساوية دائمًا",
          "المصدر أقرب للكل",
        ],
        optionsEn: [
          "Any alternative passes through a farther unsettled node and non-negative weights cannot shorten it",
          "The heap is fully sorted",
          "Edges are always equal",
          "The source is nearest to all",
        ],
        answer: 0,
        explanationAr: "ضمان الأقرب يعتمد على عدم سلبية الأوزان كليًا.",
        explanationEn:
          "The nearest guarantee depends entirely on non-negative weights.",
      },
      {
        questionAr: "طريق مباشر 10 وبديل ثلاث حواف مجموعها 3. اختيار ديكسترا؟",
        questionEn:
          "Direct road 10 and a three-edge alternative totaling 3. Dijkstra's choice?",
        optionsAr: [
          "المباشر لحوافه الأقل",
          "البديل بمجموع 3 رغم حوافه الأكثر",
          "لا طريق صالح",
          "متوسط الطريقين",
        ],
        optionsEn: [
          "Direct for fewer edges",
          "The alternative totaling 3 despite more edges",
          "No valid path",
          "Average of both routes",
        ],
        answer: 1,
        explanationAr: "ديكسترا يجمع الأوزان لا يعدّ الحواف.",
        explanationEn: "Dijkstra sums weights, not edge counts.",
      },
      {
        questionAr: "حافة بوزن سالب في الرسم. الأداة الصحيحة؟",
        questionEn: "A negative-weight edge in the graph. The correct tool?",
        optionsAr: [
          "ديكسترا كما هو",
          "بحث بالعرض",
          "بيلمان-فورد لا ديكسترا",
          "فرز سريع",
        ],
        optionsEn: [
          "Dijkstra as-is",
          "Breadth-first search",
          "Bellman-Ford, not Dijkstra",
          "Quicksort",
        ],
        answer: 2,
        explanationAr: "الوزن السالب يكسر ضمان حسم الأقرب في ديكسترا.",
        explanationEn:
          "Negative weight breaks Dijkstra's settle-nearest guarantee.",
      },
      {
        questionAr: "نسخة عقدة في الكومة بمسافة أبعد من المعروفة. التصرف؟",
        questionEn:
          "A node copy in the heap farther than the known distance. Action?",
        optionsAr: [
          "معالجتها كمسافة جديدة",
          "حذف العقدة نهائيًا",
          "إعادة بدء الخوارزمية",
          "تخطيها لأنها نسخة قديمة قبل التحسين",
        ],
        optionsEn: [
          "Process it as a new distance",
          "Delete the node permanently",
          "Restart the algorithm",
          "Skip it as a stale copy from before improvement",
        ],
        answer: 3,
        explanationAr: "التحسين دفع نسخة أقصر؛ القديمة الأبعد تُتخطى بالمقارنة.",
        explanationEn:
          "Improvement pushed a shorter copy; the old farther one is skipped by comparison.",
      },
    ],
  },
  {
    slug: "mst-union-find",
    titleAr:
      "شجرة امتداد دنيا واتحاد-بحث: اربط الكل بأرخص كلفة (MST & union-find)",
    titleEn:
      "Minimum spanning tree and union-find: connect all at cheapest cost",
    summaryAr:
      "شجرة الامتداد الدنيا (Minimum Spanning Tree) تصل كل العقد بأقل مجموع حواف دون دورات: كابلات لمدن أو شبكة بأرخص كلفة. ستتعلم كروسكال (Kruskal) بفرز الحواف وبنية اتحاد-بحث (Union-Find) تمنع الدورات، وعلاقتها ببريم وديكسترا.",
    summaryEn:
      "A minimum spanning tree connects all nodes with least total edge cost and no cycles: cables to cities or a network at cheapest cost. You will learn Kruskal by sorting edges with a union-find structure preventing cycles, and its relation to Prim and Dijkstra.",
    duration: "105 دقيقة",
    source: "https://algs4.cs.princeton.edu/home/",
    prerequisitesAr: [
      "الدروس السابقة: رسم موزون واجتياز وديكسترا وكومة.",
      "فرز بمفتاح ومجموعة وقاموس في Python.",
    ],
    prerequisitesEn: [
      "Previous lessons: weighted graphs, traversal, Dijkstra, heaps.",
      "Sorting by key, sets, and dictionaries in Python.",
    ],
    objectivesAr: [
      "تعريف شجرة امتداد دنيا وعدد حوافها.",
      "تنفيذ كروسكال بفرز الحواف تصاعديًا.",
      "بناء اتحاد-بحث بجذر وضغط مسار بلطف.",
      "منع دورة برفض حافة داخل مكون واحد.",
      "تمييز MST عن أقصر طريق بمثال مضاد.",
    ],
    objectivesEn: [
      "Define a minimum spanning tree and its edge count.",
      "Implement Kruskal by sorting edges ascending.",
      "Build union-find with root finding and gentle path compression.",
      "Prevent a cycle by rejecting an edge inside one component.",
      "Distinguish MST from shortest path with a counterexample.",
    ],
    explanationAr: [
      "تريد مد كابلات تصل كل المدن ببعضها بأرخص مجموع، ولا تحتاج دورات لأن الدورة كابل زائد يمكن حذفه ويبقى الكل متصلًا. شجرة الامتداد الدنيا (Minimum Spanning Tree أو MST) مجموعة حواف تصل كل العقد، بلا دورات، وبأقل مجموع أوزان ممكن. شجرة على V عقدة فيها V-1 حافة بالضبط.",
      "خوارزمية كروسكال (Kruskal) جشعة ببساطة مدهشة: رتّب الحواف من الأرخص، وخذ كل حافة إن وصلت مكونين مختلفين، وارفضها إن وصلت عقدتين متصلتين أصلًا لأنها تصنع دورة. توقف عند V-1 حافة. أرخص حافة آمنة دائمًا بفكرة القطع: أي شجرة امتداد يجب أن تعبر بين جانبيها بحافة ما، والأرخص عبر القطع لا يضر.",
      "اتحاد-بحث (Union-Find) بنية تتتبع المكونات: كل عقدة لها أب، وجذر المكون ممثله. بحث (Find) يصعد للجذر، واتحاد (Union) يدمج مكونين بربط جذر بجذر. ضغط المسار (Path Compression) يجعل كل عقدة تشير للجذر مباشرة بعد بحثها، فتصبح العمليات شبه ثابتة عمليًا.",
      "MST ليست أقصر طريق: شجرة أرخص اتصال كلي قد تجعل طريق مدينة بعيدة طويلًا، وأقصر طرق مصدر قد تكلف مجموعًا أكبر. بريم (Prim) بديل ينمو من عقدة بكومة أولوية كديكسترا لكن بمفتاح أرخص حافة للمكون لا مسافة من مصدر. السؤال يحدد الخوارزمية: اتصال الكل أرخص، أم وصول من مصدر أسرع؟",
    ],
    explanationEn: [
      "You want cables connecting all cities at cheapest total, and need no cycles because a cycle is a redundant cable removable while all stay connected. A minimum spanning tree (MST) is an edge set connecting all nodes, with no cycles, at least possible total weight. A tree on V nodes has exactly V-1 edges.",
      "Kruskal's algorithm is greedy with astonishing simplicity: sort edges cheapest first, take each edge if it connects two different components, reject it if it connects already-connected nodes because it would form a cycle. Stop at V-1 edges. The cheapest edge is always safe by the cut idea: any spanning tree must cross between its sides by some edge, and the cheapest across the cut never hurts.",
      "Union-find tracks components: each node has a parent, and a component's root represents it. Find climbs to the root; union merges two components by linking root to root. Path compression makes each node point directly to the root after its find, making operations practically near-constant.",
      "MST is not shortest path: a cheapest overall connection tree may make one city's route long, and source shortest paths may cost more in total. Prim is an alternative growing from a node with a priority heap like Dijkstra but keyed by cheapest edge to the component, not distance from a source. The question decides: cheapest connect-all, or fastest reach from a source?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أرخص كابلات (Start here: an easy example first)",
          en: "Start here: an easy example first — cheapest cables",
        },
        paragraphs: {
          ar: [
            "أربع مدن وحواف بكلف: A-B بكلفة 1، B-C بكلفة 2، A-C بكلفة 3، C-D بكلفة 4، B-D بكلفة 5. كروسكال يأخذ 1 ثم 2، يرفض 3 لأن A وC متصلتان عبر B وستصنع دورة، ثم يأخذ 4 فيكتمل الاتصال بثلاث حواف مجموعها 7.",
            "شرح سطرًا سطرًا: (1) edges حواف بكلفة وعقدتين. (2) sorted ترتبها بالكلفة تصاعديًا. (3) parent قاموس أب كل عقدة يبدأ بنفسها مكونًا وحيدًا. (4) find تصعد للأب حتى الجذر الذي أبوه نفسه. (5) لكل حافة مرتبة: إن اختلف جذرا طرفيها فهما مكونان مختلفان. (6) خذ الحافة وادمج المكونين بربط جذر بجذر. (7) اطبع الشجرة ومجموعها.",
          ],
          en: [
            "Four cities with edge costs: A-B cost 1, B-C cost 2, A-C cost 3, C-D cost 4, B-D cost 5. Kruskal takes 1 then 2, rejects 3 because A and C are already connected via B and it would form a cycle, then takes 4, completing connection with three edges totaling 7.",
            "Line by line: (1) edges are cost-node-node triples. (2) sorted orders them by cost ascending. (3) parent is each node's parent dictionary, starting as itself, a lone component. (4) find climbs parents to the root whose parent is itself. (5) For each sorted edge: if its ends' roots differ they are different components. (6) Take the edge and merge components by linking root to root. (7) Print the tree and its total.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'edges = [(1, "A", "B"), (2, "B", "C"), (3, "A", "C"), (4, "C", "D"), (5, "B", "D")]\nparent = {node: node for node in ["A", "B", "C", "D"]}\n\ndef find(node):\n    while parent[node] != node:\n        node = parent[node]\n    return node\n\ntree = []\ntotal = 0\nfor cost, u, v in sorted(edges):\n    root_u, root_v = find(u), find(v)\n    if root_u != root_v:\n        tree.append((cost, u, v))\n        total = total + cost\n        parent[root_v] = root_u\n        print("take", u, v, cost)\n    else:\n        print("reject cycle", u, v, cost)\nprint("tree:", tree, "total:", total)',
          explanation: {
            ar: "كروسكال يأخذ الأرخص ويرفض صانعة الدورة باتحاد-بحث.",
            en: "Kruskal taking cheapest and rejecting cycle-makers with union-find.",
          },
          expectedOutput:
            "take A B 1\ntake B C 2\nreject cycle A C 3\ntake C D 4\nreject cycle B D 5\ntree: [(1, 'A', 'B'), (2, 'B', 'C'), (4, 'C', 'D')] total: 7",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقف عند V-1 حافة",
            en: "Tip: stop at V-1 edges",
          },
          body: {
            ar: "شجرة على V عقدة تحتاج V-1 حافة بالضبط؛ عند بلوغها اكتمل الاتصال وتوقف دون فحص بقية الحواف الغالية.",
            en: "A tree on V nodes needs exactly V-1 edges; reaching that count completes connection, so stop without examining remaining expensive edges.",
          },
        },
      },
      {
        title: {
          ar: "اتحاد-بحث بضغط مسار واتحاد بالحجم (Union-find with path compression and union by size)",
          en: "Union-find with path compression and union by size",
        },
        paragraphs: {
          ar: [
            "بحث يصعد سلسلة آباء قد تطول؛ ضغط المسار يجعل كل عقدة على الطريق تشير للجذر مباشرة بعد أول بحث، فتصبح البحوث التالية خطوة واحدة. واتحاد بالحجم يربط المكون الأصغر تحت الأكبر فيبقى العمق ضحلًا. معًا عمليات شبه ثابتة عمليًا.",
            "هذه البنية وحدها تجيب أسئلة اتصال ديناميكية: هل هذان في شبكة واحدة بعد إضافات متتالية؟ تطبيقاتها شبكات اجتماعية وصور وخرائط وكل مسألة مكونات تتدمج.",
          ],
          en: [
            "Find climbs a parent chain that may grow long; path compression makes every node on the path point directly to the root after the first find, so later finds are one step. Union by size links the smaller component under the larger, keeping depth shallow. Together operations are practically near-constant.",
            "This structure alone answers dynamic connectivity questions: are these two in one network after successive additions? Its applications include social networks, images, maps, and every merging-components problem.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'parent = {}\nsize = {}\n\ndef make(node):\n    parent[node] = node\n    size[node] = 1\n\ndef find(node):\n    if parent[node] != node:\n        parent[node] = find(parent[node])\n    return parent[node]\n\ndef union(u, v):\n    root_u, root_v = find(u), find(v)\n    if root_u == root_v:\n        return False\n    if size[root_u] < size[root_v]:\n        root_u, root_v = root_v, root_u\n    parent[root_v] = root_u\n    size[root_u] = size[root_u] + size[root_v]\n    return True\n\nfor node in ["A", "B", "C", "D", "E"]:\n    make(node)\nunion("A", "B")\nunion("C", "D")\nprint("A-B connected:", find("A") == find("B"))\nprint("A-C connected:", find("A") == find("C"))\nunion("B", "C")\nprint("after union B-C, A-D connected:", find("A") == find("D"))\nprint("E alone:", find("E") == find("A"))',
          explanation: {
            ar: "اتحاد-بحث بضغط مسار واتحاد بالحجم لأسئلة اتصال.",
            en: "Union-find with path compression and union by size for connectivity.",
          },
          expectedOutput:
            "A-B connected: True\nA-C connected: False\nafter union B-C, A-D connected: True\nE alone: False",
        },
        table: {
          title: {
            ar: "قرار: MST أم أقصر طريق؟ (Decision: MST or shortest path?)",
            en: "Decision: MST or shortest path?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "النتيجة"],
            en: ["Question", "Tool", "Result"],
          },
          rows: [
            {
              cellsAr: [
                "اربط كل العقد بأرخص مجموع",
                "كروسكال أو بريم",
                "شجرة V-1 حافة بلا دورات",
              ],
              cellsEn: [
                "Connect all nodes cheapest total",
                "Kruskal or Prim",
                "Tree of V-1 edges, no cycles",
              ],
            },
            {
              cellsAr: [
                "أسرع وصول من مصدر لكل عقدة",
                "ديكسترا",
                "مسافات وطرق من مصدر",
              ],
              cellsEn: [
                "Fastest reach from a source to all",
                "Dijkstra",
                "Distances and routes from source",
              ],
            },
            {
              cellsAr: [
                "هل هذان متصلان بعد إضافات؟",
                "اتحاد-بحث",
                "جواب مكون فوري",
              ],
              cellsEn: [
                "Are these connected after additions?",
                "Union-find",
                "Instant component answer",
              ],
            },
            {
              cellsAr: [
                "أقصر حواف بلا أوزان",
                "بحث بالعرض",
                "طبقات مسافة حواف",
              ],
              cellsEn: [
                "Fewest edges unweighted",
                "Breadth-first",
                "Edge-distance layers",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "MST ليست أقصر طريق: مثال مضاد (MST is not shortest path: a counterexample)",
          en: "MST is not shortest path: a counterexample",
        },
        paragraphs: {
          ar: [
            "مثلث: A-B بكلفة 2، B-C بكلفة 2، A-C بكلفة 3. شجرة الامتداد الدنيا تأخذ 2 و2 مجموع 4 وطريق A إلى C فيها 4، بينما أقصر طريق مباشر A-C بكلفة 3 لا يدخل الشجرة. هدفان مختلفان: مجموع اتصال أرخص مقابل وصول فردي أسرع.",
            "الكود يحسب الشجرة بكروسكال وطريق ديكسترا المباشر ويقارنهما رقمًا، لتثبت الفرق بيدك لا بالحفظ.",
          ],
          en: [
            "Triangle: A-B cost 2, B-C cost 2, A-C cost 3. The MST takes 2 and 2 totaling 4, and its A-to-C route is 4, while the direct shortest A-C path costs 3 and does not enter the tree. Two different goals: cheapest total connection versus fastest individual reach.",
            "The code computes the tree by Kruskal and the direct Dijkstra route and compares them numerically, proving the difference by hand, not memorization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'edges = [(2, "A", "B"), (2, "B", "C"), (3, "A", "C")]\nparent = {node: node for node in ["A", "B", "C"]}\n\ndef find(node):\n    while parent[node] != node:\n        node = parent[node]\n    return node\n\ntree_total = 0\nfor cost, u, v in sorted(edges):\n    if find(u) != find(v):\n        parent[find(v)] = find(u)\n        tree_total = tree_total + cost\n        print("tree edge", u, v, cost)\nprint("MST total:", tree_total)\nprint("shortest A to C direct:", 3)\nprint("A to C inside tree:", 2 + 2)',
          explanation: {
            ar: "مثال مضاد يفرق مجموع الشجرة عن أقصر طريق فردي.",
            en: "A counterexample separating tree total from individual shortest path.",
          },
          expectedOutput:
            "tree edge A B 2\ntree edge B C 2\nMST total: 4\nshortest A to C direct: 3\nA to C inside tree: 4",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بريم أخو ديكسترا",
            en: "Note: Prim is Dijkstra's sibling",
          },
          body: {
            ar: "بريم ينمو بشجرة من عقدة مستخرجًا أرخص حافة تعبر للمكون من كومة، كديكسترا شكلًا لكن بمفتاح حافة لا مسافة مصدر.",
            en: "Prim grows a tree from a node extracting the cheapest edge crossing to the component from a heap, Dijkstra-shaped but keyed by edge, not source distance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أخذ حافة تصنع دورة",
          en: "Mistake: taking a cycle-forming edge",
        },
        body: {
          ar: "حافة داخل مكون واحد زائدة على الشجرة؛ ارفضها عندما يتساوى جذرا طرفيها.",
          en: "An edge inside one component is redundant for the tree; reject it when its ends' roots are equal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط MST بأقصر طريق",
          en: "Mistake: confusing MST with shortest path",
        },
        body: {
          ar: "أرخص اتصال كلي لا يضمن أسرع وصول فردي، والعكس. حدد السؤال أولًا.",
          en: "Cheapest total connection does not guarantee fastest individual reach, and vice versa. Determine the question first.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: نسيان عقد معزولة في الشجرة",
          en: "Mistake: forgetting isolated nodes in the tree",
        },
        body: {
          ar: "رسم غير متصل لا شجرة امتداد واحدة له بل غابة مكونات؛ تحقق من عدد الحواف V-1 واتصال الرسم.",
          en: "A disconnected graph has no single spanning tree but a forest of components; verify V-1 edges and graph connectivity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كروسكال شبكة مكاتب (Exercise: Kruskal office network)",
          en: "Exercise: Kruskal office network",
        },
        prompt: {
          ar: "مكاتب A وB وC وD وE بحواف: A-B(4)، A-C(2)، B-C(1)، B-D(5)، C-D(8)، C-E(10)، D-E(2). أوجد شجرة الامتداد الدنيا ومجموعها بكروسكال.",
          en: "Offices A, B, C, D, E with edges A-B(4), A-C(2), B-C(1), B-D(5), C-D(8), C-E(10), D-E(2). Find the MST and its total with Kruskal.",
        },
        requirements: {
          ar: [
            "رتّب الحواف وخذ الأرخص غير المصنع لدورة.",
            "أربع حواف لخمس عقد.",
          ],
          en: [
            "Sort edges and take cheapest non-cycle-makers.",
            "Four edges for five nodes.",
          ],
        },
        hint: {
          ar: "ابدأ B-C بكلفة 1 ثم A-C ثم D-E ثم B-D.",
          en: "Start B-C cost 1, then A-C, then D-E, then B-D.",
        },
        solution: {
          language: "python",
          code: 'edges = [(4, "A", "B"), (2, "A", "C"), (1, "B", "C"), (5, "B", "D"), (8, "C", "D"), (10, "C", "E"), (2, "D", "E")]\nparent = {node: node for node in ["A", "B", "C", "D", "E"]}\n\ndef find(node):\n    while parent[node] != node:\n        parent[node] = parent[parent[node]]\n        node = parent[node]\n    return node\n\ntree = []\ntotal = 0\nfor cost, u, v in sorted(edges):\n    if find(u) != find(v):\n        parent[find(v)] = find(u)\n        tree.append((u, v, cost))\n        total = total + cost\nprint(tree)\nprint("total:", total)',
          explanation: {
            ar: "شجرة مجموعها 10 بأربع حواف تصل المكاتب الخمسة.",
            en: "A tree totaling 10 with four edges connecting five offices.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اتصال ديناميكي (Exercise: dynamic connectivity)",
          en: "Exercise: dynamic connectivity",
        },
        prompt: {
          ar: "باستخدام اتحاد-بحث، أضف صداقات تباعًا واسأل بعد كل إضافة هل Sara وNoura في شبكة واحدة، حتى تتصلا.",
          en: "Using union-find, add friendships successively and ask after each whether Sara and Noura are in one network, until they connect.",
        },
        requirements: {
          ar: ["اتحاد عند كل صداقة جديدة.", "سؤال جذرين متساويين بعد كل خطوة."],
          en: [
            "Union at each new friendship.",
            "Equal-roots question after each step.",
          ],
        },
        hint: {
          ar: "الاتصال عبر وسطاء يظهر عندما تتدمج المكونات.",
          en: "Connection through intermediaries appears when components merge.",
        },
        solution: {
          language: "python",
          code: 'parent = {name: name for name in ["Sara", "Omar", "Layla", "Noura"]}\n\ndef find(node):\n    while parent[node] != node:\n        parent[node] = parent[parent[node]]\n        node = parent[node]\n    return node\n\ndef union(u, v):\n    parent[find(v)] = find(u)\n\nfor u, v in [("Sara", "Omar"), ("Layla", "Noura"), ("Omar", "Layla")]:\n    union(u, v)\n    print("added", u, v, "Sara-Noura connected:", find("Sara") == find("Noura"))',
          explanation: {
            ar: "تتصل Sara وNoura بعد دمج المكونين بالصداقة الثالثة.",
            en: "Sara and Noura connect after the third friendship merges components.",
          },
        },
      },
    ],
    takeawaysAr: [
      "MST تصل الكل بلا دورات وبأقل مجموع، V-1 حافة.",
      "كروسكال: أرخص حافة آمنة إن وصلت مكونين مختلفين.",
      "اتحاد-بحث يمنع الدورات ويجيب أسئلة اتصال فورًا.",
      "ضغط مسار واتحاد بالحجم يجعلان العمليات شبه ثابتة.",
      "MST اتصال كلي أرخص، لا أقصر طريق فردي.",
    ],
    takeawaysEn: [
      "MST connects all with no cycles at least total, V-1 edges.",
      "Kruskal: cheapest edge is safe if it joins different components.",
      "Union-find prevents cycles and answers connectivity instantly.",
      "Path compression and union by size make operations near-constant.",
      "MST is cheapest total connection, not individual shortest path.",
    ],
    glossary: [
      {
        term: "شجرة امتداد دنيا (MST)",
        definition: {
          ar: "شجرة امتداد دنيا: أرخص حواف تصل كل العقد بلا دورات.",
          en: "Cheapest edges connecting all nodes with no cycles.",
        },
      },
      {
        term: "كروسكال (Kruskal)",
        definition: {
          ar: "كروسكال: أخذ الحواف الأرخص رافضًا صانعات الدورات.",
          en: "Taking cheapest edges, rejecting cycle-makers.",
        },
      },
      {
        term: "اتحاد-بحث (Union-find)",
        definition: {
          ar: "اتحاد-بحث: بنية مكونات بدمج وسؤال اتصال.",
          en: "A component structure with merging and connectivity questions.",
        },
      },
      {
        term: "مكون (Component)",
        definition: {
          ar: "مكون: مجموعة عقد متصلة ببعضها.",
          en: "A set of mutually connected nodes.",
        },
      },
      {
        term: "ضغط مسار (Path compression)",
        definition: {
          ar: "ضغط مسار: جعل العقد تشير للجذر مباشرة بعد البحث.",
          en: "Making nodes point directly to the root after find.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: شجرة امتداد دنيا\n# Sanad Academy — Algorithms: minimum spanning tree\nedges = [(1, "A", "B"), (2, "B", "C"), (3, "A", "C"), (4, "C", "D"), (5, "B", "D")]\nparent = {node: node for node in ["A", "B", "C", "D"]}\n\ndef find(node):\n    while parent[node] != node:\n        parent[node] = parent[parent[node]]\n        node = parent[node]\n    return node\n\ntotal = 0\nfor cost, u, v in sorted(edges):\n    if find(u) != find(v):\n        parent[find(v)] = find(u)\n        total = total + cost\n        print("take", u, v, cost)\nprint("MST total:", total)',
    quiz: [
      {
        questionAr: "شجرة امتداد على 10 عقد: كم حافة؟",
        questionEn: "A spanning tree on 10 nodes: how many edges?",
        optionsAr: ["9 حواف", "10 حواف", "45 حافة", "5 حواف"],
        optionsEn: ["9 edges", "10 edges", "45 edges", "5 edges"],
        answer: 0,
        explanationAr: "شجرة على V عقدة فيها V-1 حافة بالضبط.",
        explanationEn: "A tree on V nodes has exactly V-1 edges.",
      },
      {
        questionAr: "كروسكال يفحص حافة طرفاها في مكون واحد. التصرف؟",
        questionEn:
          "Kruskal examines an edge whose ends are in one component. Action?",
        optionsAr: [
          "أخذها دائمًا",
          "رفضها لأنها تصنع دورة زائدة",
          "حذف عقدة",
          "إعادة فرز الحواف",
        ],
        optionsEn: [
          "Always take it",
          "Reject it because it forms a redundant cycle",
          "Delete a node",
          "Re-sort the edges",
        ],
        answer: 1,
        explanationAr: "المتصلتان أصلًا لا تحتاجان حافة إضافية في شجرة.",
        explanationEn: "Already-connected nodes need no extra edge in a tree.",
      },
      {
        questionAr: "أرخص اتصال كلي لمدن مقابل أسرع وصول من عاصمة. الأداتان؟",
        questionEn:
          "Cheapest total city connection versus fastest reach from a capital. The tools?",
        optionsAr: [
          "ديكسترا للاثنين",
          "MST للاثنين",
          "MST للأول وديكسترا للثاني",
          "بحث عرض للاثنين",
        ],
        optionsEn: [
          "Dijkstra for both",
          "MST for both",
          "MST for the first, Dijkstra for the second",
          "BFS for both",
        ],
        answer: 2,
        explanationAr: "هدفان مختلفان: مجموع اتصال أرخص ووصول مصدر أسرع.",
        explanationEn:
          "Two different goals: cheapest total connection and fastest source reach.",
      },
      {
        questionAr: "ضغط المسار في اتحاد-بحث يفيد في؟",
        questionEn: "Path compression in union-find benefits what?",
        optionsAr: [
          "فرز الحواف",
          "حذف المكونات",
          "زيادة الدورات",
          "جعل بحوث الجذر التالية شبه فورية",
        ],
        optionsEn: [
          "Sorting edges",
          "Deleting components",
          "Increasing cycles",
          "Making later root finds near-instant",
        ],
        answer: 3,
        explanationAr: "كل عقدة تشير للجذر مباشرة بعد أول بحث.",
        explanationEn:
          "Each node points directly to the root after its first find.",
      },
    ],
  },
];
