import type { CourseLesson } from "@/data/course-types";

export const discreteUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "graph-theory-basics",
    titleAr:
      "نظرية الرسوم (Graph Theory): رؤوس (Vertices) وحواف (Edges) ودرجات (Degrees) وتمثيلات (Representations)",
    titleEn: "Graph theory: vertices, edges, degrees, and representations",
    summaryAr:
      "الرسم (Graph) رؤوس (Vertices) تصلها حواف (Edges)، نموذج الشبكات والخرائط والتبعيات والعلاقات. تتعلّم الدرجة (Degree) ومبرهنة المصافحة (Handshaking Lemma) والمسار (Path) والدورة (Cycle) والتمثيل بقائمة مجاورة (Adjacency List) ومصفوفة مجاورة (Adjacency Matrix) واختيار التمثيل بحسب الكثافة.",
    summaryEn:
      "A graph is vertices joined by edges, the model of networks, maps, dependencies, and relations. You learn degree, the handshaking lemma, paths, cycles, and representation by adjacency list and adjacency matrix, choosing by density.",
    duration: "80 دقيقة",
    source: "https://discrete.openmathbooks.org/dmoi3.html",
    prerequisitesAr: [
      "الدرس السابق: الحساب النمطي والأولية.",
      "العلاقات والرسم الموجه.",
    ],
    prerequisitesEn: [
      "Previous lesson: modular arithmetic and primes.",
      "Relations and directed graphs.",
    ],
    objectivesAr: [
      "تعريف رسم برؤوس وحواف وتمييز الموجه من غير الموجه.",
      "حساب درجات الرؤوس وتطبيق مبرهنة المصافحة.",
      "تمييز المسار والدورة والرسم البسيط والكامل.",
      "تمثيل رسم بقائمة مجاورة ومصفوفة ومقارنة ذاكرتهما.",
      "نمذجة شبكة أو تبعيات كرسم واختيار تمثيل مناسب.",
    ],
    objectivesEn: [
      "Define a graph by vertices and edges; distinguish directed from undirected.",
      "Compute vertex degrees and apply the handshaking lemma.",
      "Distinguish path, cycle, simple graph, and complete graph.",
      "Represent a graph by adjacency list and matrix and compare memory.",
      "Model a network or dependencies as a graph and choose a representation.",
    ],
    explanationAr: [
      "الرسم (Graph) زوج (V,E): رؤوس (Vertices) وحواف (Edges) أزواج من الرؤوس. غير الموجه (Undirected) حوافه بلا اتجاه كصداقة، والموجه (Directed) أسهمه باتجاه كتبعية مهمة أو متابعة. الرسم البسيط (Simple Graph) بلا حلقات ذاتية ولا حواف مكررة. شبكات الحاسوب والطرق والعلاقات الاجتماعية وتبعيات الحزم كلها رسوم بأسئلة مختلفة.",
      "درجة الرأس (Degree) عدد الحواف الماسة له. مبرهنة المصافحة (Handshaking Lemma): مجموع الدرجات يساوي ضعف عدد الحواف، لأن كل حافة تساهم في درجتي طرفيها. نتيجة فورية: عدد الرؤوس فردية الدرجة زوجي دائمًا. فحص سريع كهذا يكشف بيانات رسم مستحيلة قبل أي خوارزمية.",
      "المسار (Path) تتابع رؤوس تصلها حواف، والدورة (Cycle) مسار يعود لبدايته. الرسم الكامل (Complete Graph) ‏Kₙ كل رأسين فيه متصلان وحوافه n(n−1)/2 بتوافيق الدرس السابق. الرسم الثنائي (Bipartite) رؤوسه مجموعتان والحواف بينهما فقط، كطلاب ومقررات مسجلين فيها.",
      "التمثيلان الأساسيان: قائمة المجاورة (Adjacency List) لكل رأس قائمة جيرانه، ذاكرتها بمقدار الرؤوس والحواف وتناسب الرسوم الخفيفة (Sparse) واجتياز الجيران. ومصفوفة المجاورة (Adjacency Matrix) جدول n×n يجيب عن وجود حافة بزمن ثابت لكن ذاكرته تربيعية وتناسب الكثيفة (Dense). اختيار التمثيل قرار أداء أول في أي نظام رسوم.",
    ],
    explanationEn: [
      "A graph is a pair (V,E): vertices and edges as pairs of vertices. Undirected edges have no direction, like friendship; directed edges are arrows, like task dependency or following. A simple graph has no self-loops or repeated edges. Computer networks, roads, social relations, and package dependencies are all graphs with different questions.",
      "A vertex degree counts incident edges. Handshaking lemma: sum of degrees equals twice the edge count, since each edge contributes to both endpoints. Immediate corollary: the number of odd-degree vertices is always even. A quick check like this exposes impossible graph data before any algorithm.",
      "A path is a vertex sequence joined by edges; a cycle returns to its start. The complete graph Kₙ connects every pair, with n(n−1)/2 edges by earlier combinations. A bipartite graph splits vertices into two sets with edges only between them, like students and courses they take.",
      "Two core representations: adjacency list gives each vertex its neighbors, memory proportional to vertices plus edges, suiting sparse graphs and neighbor traversal. Adjacency matrix is an n×n table answering edge existence in constant time but quadratic memory, suiting dense graphs. Representation choice is the first performance decision in any graph system.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "شبكة أصدقاء صغيرة: من متصل بمن، وما درجة كل شخص؟",
            "(1) قاموس المجاورة: كل اسم وقائمة أصدقائه. (2) الدرجة طول قائمة الجيران. (3) الطباعة تعرض درجة سارة. لاحظ التماثل: سارة في قائمة عمر وعمر في قائمة سارة لأن الرسم غير موجه.",
          ],
          en: [
            "A small friendship network: who connects to whom, and each person's degree?",
            "(1) Adjacency dictionary: each name with its friend list. (2) Degree is the neighbor list length. (3) Printing shows Sara's degree. Notice symmetry: Sara is in Omar's list and Omar in Sara's, since the graph is undirected.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "graph = {'sara': ['omar', 'lina'], 'omar': ['sara'], 'lina': ['sara', 'karim'], 'karim': ['lina']}\nprint(len(graph['sara']))",
          explanation: {
            ar: "درجة رأس من قائمة مجاورته.",
            en: "A vertex degree from its adjacency list.",
          },
          expectedOutput: "2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن الاتجاه أولًا",
            en: "Tip: ask about direction first",
          },
          body: {
            ar: "قبل النمذجة: هل العلاقة متماثلة أم باتجاه؟ الجواب يحدد نوع الرسم.",
            en: "Before modeling: is the relation symmetric or directional? The answer fixes graph type.",
          },
        },
      },
      {
        title: {
          ar: "مبرهنة المصافحة فحصًا للبيانات",
          en: "Handshaking lemma as a data check",
        },
        paragraphs: {
          ar: [
            "مجموع درجات شبكة الأصدقاء 2+1+2+1=6، وعدد الحواف 3، والضعف يطابق. أي بيانات درجات مجموعها فردي مستحيلة لرسم غير موجه، كدرجات 3،3،3 مجموعها 9.",
            "الرؤوس فردية الدرجة هنا عمر وكريم: اثنان، عدد زوجي كما تتنبأ النتيجة. مسألة جسور كونيغسبرغ التاريخية قامت على عدّ الدرجات الفردية وحده.",
          ],
          en: [
            "Degree sum of the friendship network is 2+1+2+1=6, edge count 3, double matches. Any degree data with odd sum is impossible for an undirected graph, like degrees 3,3,3 summing to 9.",
            "Odd-degree vertices here are Omar and Karim: two, an even count as the corollary predicts. The historic Königsberg bridges problem rested on counting odd degrees alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "graph = {'sara': ['omar', 'lina'], 'omar': ['sara'], 'lina': ['sara', 'karim'], 'karim': ['lina']}\ndegrees = [len(v) for v in graph.values()]\nprint(sum(degrees), sum(d % 2 for d in degrees))",
          explanation: {
            ar: "مجموع الدرجات وعدد الفردية منها.",
            en: "Degree sum and count of odd degrees.",
          },
          expectedOutput: "6 2",
        },
        table: {
          title: {
            ar: "قرار: أي تمثيل للرسم؟",
            en: "Decision: which graph representation?",
          },
          headers: {
            ar: ["الحالة", "التمثيل", "السبب"],
            en: ["Case", "Representation", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "رسم خفيف واجتياز جيران",
                "قائمة مجاورة",
                "ذاكرة بمقدار الحواف",
              ],
              cellsEn: [
                "Sparse graph, neighbor traversal",
                "Adjacency list",
                "Memory proportional to edges",
              ],
            },
            {
              cellsAr: [
                "رسم كثيف وفحص حافة متكرر",
                "مصفوفة مجاورة",
                "جواب بزمن ثابت",
              ],
              cellsEn: [
                "Dense graph, frequent edge checks",
                "Adjacency matrix",
                "Constant-time answer",
              ],
            },
            {
              cellsAr: ["تبعيات باتجاه", "قائمة موجهة", "أسهم من مهمة لتابعها"],
              cellsEn: [
                "Directional dependencies",
                "Directed list",
                "Arrows from task to dependent",
              ],
            },
            {
              cellsAr: ["أوزان على الحواف", "قائمة بأزواج", "جيران مع أوزانهم"],
              cellsEn: [
                "Weighted edges",
                "List of pairs",
                "Neighbors with weights",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: درجة الموجه داخل وخارج",
            en: "Note: directed degree splits in and out",
          },
          body: {
            ar: "في الرسم الموجه درجة دخول ودرجة خروج منفصلتان، ومجموعا كلٍّ يساوي عدد الحواف.",
            en: "In a directed graph in-degree and out-degree are separate; each sums to the edge count.",
          },
        },
      },
      {
        title: {
          ar: "مسارات ودورات ورسوم خاصة",
          en: "Paths, cycles, and special graphs",
        },
        paragraphs: {
          ar: [
            "في شبكة الأصدقاء مسار سارة-لينا-كريم طوله حافتان، ولا دورة لأن الرسم شجرة في الحقيقة. إضافة حافة عمر-كريم تصنع دورة رباعية وتفتح طريقين بين أزواج.",
            "الرسم الكامل K₄ حوافه 6 بتوافيق C(4,2). كلما اقترب رسم حقيقي من الاكتمال ثقلت مصفوفته وفقدت القائمة ميزتها، فالكثافة هي الحاكمة.",
          ],
          en: [
            "In the friendship network, Sara-Lina-Karim is a path of two edges, and there is no cycle since the graph is actually a tree. Adding edge Omar-Karim creates a 4-cycle and two routes between pairs.",
            "Complete graph K₄ has 6 edges by C(4,2). As a real graph nears completeness its matrix grows heavy and the list loses advantage; density governs.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nprint(math.comb(4, 2), math.comb(10, 2))",
          explanation: {
            ar: "حواف رسمين كاملين بالتوافيق.",
            en: "Edges of two complete graphs by combinations.",
          },
          expectedOutput: "6 45",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حلقات وحواف مكررة",
            en: "Warning: loops and repeated edges",
          },
          body: {
            ar: "الرسم البسيط يمنعهما؛ إن وجدا في بياناتك فصرّح بنوع رسم أوسع.",
            en: "Simple graphs forbid them; if present in data, declare a broader graph type.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اتجاه منسي في التبعيات",
          en: "Mistake: forgotten direction in dependencies",
        },
        body: {
          ar: "تبعية بلا اتجاه قد ترتّب المهام عكسيًا؛ الأسهم معنى لا زخرفة.",
          en: "Undirected dependency may order tasks backwards; arrows are meaning, not decoration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصفوفة لرسم ضخم خفيف",
          en: "Mistake: matrix for a huge sparse graph",
        },
        body: {
          ar: "مليون رأس تعني تريليون خانة؛ القائمة بمقدار الحواف الفعلية.",
          en: "A million vertices means a trillion cells; the list scales with actual edges.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: درجات مستحيلة مقبولة",
          en: "Mistake: accepting impossible degrees",
        },
        body: {
          ar: "مجموع درجات فردي بيانات فاسدة لرسم غير موجه.",
          en: "Odd degree sum is corrupt data for an undirected graph.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: درجات وحواف",
          en: "Exercise: degrees and edges",
        },
        prompt: {
          ar: "رسم درجاته 4،3،3،2،2: كم حافة؟ وكم رأسًا فردي الدرجة؟ وهل البيانات ممكنة؟",
          en: "A graph has degrees 4,3,3,2,2: how many edges? How many odd-degree vertices? Is the data possible?",
        },
        requirements: {
          ar: ["استخدام مبرهنة المصافحة.", "فحص زوجية الفردية."],
          en: ["Use the handshaking lemma.", "Check odd-count parity."],
        },
        hint: {
          ar: "المجموع 14 فالحواف 7 والفردية رأسان.",
          en: "Sum 14, so 7 edges and two odd vertices.",
        },
        solution: {
          language: "python",
          code: "degrees = [4, 3, 3, 2, 2]\nprint(sum(degrees) // 2, sum(d % 2 for d in degrees))",
          explanation: {
            ar: "7 حواف ورأسان فرديان: بيانات ممكنة من حيث العدّ.",
            en: "7 edges and two odd vertices: counting-possible data.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تمثيلان لرسم واحد",
          en: "Exercise: two representations of one graph",
        },
        prompt: {
          ar: "مثّل رسم مثلث مع رأس رابع متصل بواحد من المثلث بقائمة ومصفوفة، وقارن الذاكرة تقريبيًا.",
          en: "Represent a triangle plus a fourth vertex attached to one triangle vertex by list and matrix; compare memory roughly.",
        },
        requirements: {
          ar: ["قائمة مجاورة كاملة.", "مصفوفة 4×4 متناظرة."],
          en: ["Complete adjacency list.", "Symmetric 4×4 matrix."],
        },
        hint: {
          ar: "الحواف 4 فالقائمة 8 مدخلات والمصفوفة 16 خانة.",
          en: "4 edges: list has 8 entries, matrix 16 cells.",
        },
        solution: {
          language: "python",
          code: "graph = {0: [1, 2, 3], 1: [0, 2], 2: [0, 1], 3: [0]}\nprint(sum(len(v) for v in graph.values()), 4 * 4)",
          explanation: {
            ar: "8 مدخلات قائمة مقابل 16 خانة مصفوفة.",
            en: "8 list entries versus 16 matrix cells.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرسم رؤوس وحواف، والاتجاه قرار نمذجة.",
      "مجموع الدرجات ضعف الحواف، والفردية زوجية العدد.",
      "المسار تتابع حواف والدورة عودة للبداية.",
      "القائمة للخفيف والمصفوفة للكثيف وفحص الحافة.",
      "Kₙ حوافه C(n,2).",
    ],
    takeawaysEn: [
      "A graph is vertices and edges; direction is a modeling decision.",
      "Degree sum is twice edges; odd-degree count is even.",
      "A path follows edges; a cycle returns to start.",
      "List for sparse, matrix for dense and edge checks.",
      "Kₙ has C(n,2) edges.",
    ],
    glossary: [
      {
        term: "Graph",
        termAr: "الرسم",
        definition: {
          ar: "رؤوس تصلها حواف.",
          en: "Vertices joined by edges.",
        },
      },
      {
        term: "Vertex degree",
        termAr: "درجة الرأس",
        definition: {
          ar: "عدد الحواف الماسة للرأس.",
          en: "Number of edges incident to a vertex.",
        },
      },
      {
        term: "Path",
        termAr: "المسار",
        definition: {
          ar: "تتابع رؤوس تصلها حواف.",
          en: "Vertex sequence joined by edges.",
        },
      },
      {
        term: "Cycle",
        termAr: "الدورة",
        definition: {
          ar: "مسار يعود إلى بدايته.",
          en: "A path returning to its start.",
        },
      },
      {
        term: "Adjacency list",
        termAr: "قائمة المجاورة",
        definition: {
          ar: "لكل رأس قائمة جيرانه.",
          en: "Each vertex with its neighbor list.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "graph = {'a': ['b', 'c'], 'b': ['a'], 'c': ['a']}\nprint({k: len(v) for k, v in graph.items()})",
    quiz: [
      {
        questionAr: "رسم فيه 9 حواف. مجموع درجاته؟",
        questionEn: "A graph has 9 edges. Degree sum?",
        optionsAr: ["9", "81", "18", "لا يتحدد"],
        optionsEn: ["9", "81", "18", "Undetermined"],
        answer: 2,
        explanationAr: "المصافحة: الضعف دائمًا.",
        explanationEn: "Handshaking: always double.",
      },
      {
        questionAr: "أي درجات مستحيلة لرسم غير موجه؟",
        questionEn: "Which degrees are impossible for an undirected graph?",
        optionsAr: ["2،2،2", "3،3،2،2", "1،1", "3،3،3"],
        optionsEn: ["2,2,2", "3,3,2,2", "1,1", "3,3,3"],
        answer: 3,
        explanationAr: "المجموع 9 فردي، وثلاثة رؤوس فردية عدد فردي.",
        explanationEn: "Sum 9 is odd, three odd vertices is an odd count.",
      },
      {
        questionAr: "حواف الرسم الكامل K₆؟",
        questionEn: "Edges of complete graph K₆?",
        optionsAr: ["15", "30", "36", "12"],
        optionsEn: ["15", "30", "36", "12"],
        answer: 0,
        explanationAr: "C(6,2)=15.",
        explanationEn: "C(6,2)=15.",
      },
      {
        questionAr: "رسم بمليون رأس وحواف قليلة. التمثيل الأنسب؟",
        questionEn:
          "Graph with a million vertices, few edges. Best representation?",
        optionsAr: [
          "مصفوفة مجاورة",
          "قائمة مجاورة",
          "جدول كامل الأزواج",
          "لا تمثيل ممكن",
        ],
        optionsEn: [
          "Adjacency matrix",
          "Adjacency list",
          "Full pair table",
          "No representation possible",
        ],
        answer: 1,
        explanationAr: "الذاكرة بمقدار الحواف لا مربع الرؤوس.",
        explanationEn: "Memory scales with edges, not squared vertices.",
      },
    ],
  },
  {
    slug: "graph-traversal-connectivity-bipartite",
    titleAr:
      "اجتياز الرسوم (Graph Traversal): بحث بالعرض (BFS) وبالعمق (DFS) واتصال (Connectivity) وتلوين ثنائي (Bipartite Coloring)",
    titleEn: "Graph traversal: BFS, DFS, connectivity, and bipartite coloring",
    summaryAr:
      "اجتياز الرسم (Graph Traversal) زيارة منهجية لرؤوسه: بحث بالعرض (Breadth-First Search) بطابور (Queue) يعطي أقصر مسارات غير موزونة، وبحث بالعمق (Depth-First Search) بمكدس (Stack) يكشف الدورات والمكونات. تتعلّم الاتصال (Connectivity) والمكونات (Components) والتلوين الثنائي (Bipartite Coloring) وجدولة المهام بالفرز الطوبولوجي (Topological Sort).",
    summaryEn:
      "Graph traversal visits vertices systematically: breadth-first search with a queue gives unweighted shortest paths, and depth-first search with a stack detects cycles and components. You learn connectivity, components, bipartite coloring, and task scheduling by topological sort.",
    duration: "90 دقيقة",
    source: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدرس السابق: أساسيات الرسوم والتمثيلات.",
      "طابور ومكدس بصورة أولية.",
    ],
    prerequisitesEn: [
      "Previous lesson: graph basics and representations.",
      "Queue and stack in first form.",
    ],
    objectivesAr: [
      "تنفيذ بحث بالعرض BFS وبحث بالعمق DFS مع مجموعة مُزارة.",
      "إيجاد أقصر مسار غير موزون بعدد الحواف بـBFS.",
      "حساب المكونات المتصلة (Connected Components) لرسm.",
      "اختبار الثنائية (Bipartiteness) بالتلوين بلونين.",
      "فرز طوبولوجي (Topological Sort) لتبعيات بلا دورات وكشف الدورة.",
    ],
    objectivesEn: [
      "Implement BFS and DFS with a visited set.",
      "Find unweighted shortest paths by edge count with BFS.",
      "Compute connected components of a graph.",
      "Test bipartiteness by two-coloring.",
      "Topologically sort acyclic dependencies and detect cycles.",
    ],
    explanationAr: [
      "بحث بالعرض (Breadth-First Search) يزور الرؤوس طبقة طبقة بمسافة متزايدة من البداية، مستخدمًا طابورًا (Queue) ومجموعة مُزارة (Visited Set) تمنع إعادة الزيارة. أول وصول لرأس يكون عبر أقصر مسار بعدد الحواف في رسم غير موزون، فهو خوارزمية أقصر طريق للخرائط المتساوية الكلفة ودرجات الانفصال في الشبكات الاجتماعية.",
      "بحث بالعمق (Depth-First Search) يغوص في مسار حتى نهايته ثم يتراجع، بمكدس (Stack) صريح أو استدعاء تكراري. يكشف الدورات عند لقاء رأس في المسار الحالي، ويحسب المكونات المتصلة (Connected Components) بإعادة الانطلاق من كل رأس غير مُزار، ويبني الفرز الطوبولوجي (Topological Sort) لتبعيات بلا دورات بترتيب الانتهاء العكسي.",
      "الاتصال (Connectivity) في غير الموجه: رأسا ن في مكون واحد إذا وصلهما مسار. عدد المكونات يخبر إن كانت الشبكة قطعة واحدة أو جزرًا منفصلة، وسؤال «هل الشبكة متصلة؟» أول فحص في أنظمة كثيرة. في الموجه يفرَّق بين اتصال ضعيف بتجاهل الأسهم وقوي بمسار موجه ذهابًا وإيابًا.",
      "الرسم ثنائي (Bipartite) إذا لُوّنت رؤوسه بلونين بحيث كل حافة بين لونين مختلفين، وهو يكافئ غياب الدورات الفردية الطول. BFS يلوّن طبقة بلون متناوب؛ لقاء حافة بين لون واحد يثبت دورة فردية وينفي الثنائية. تطبيقه جدولة وفحص تعارض ومطابقة طلاب بمقررات.",
    ],
    explanationEn: [
      "Breadth-first search visits vertices layer by layer at increasing distance from the start, using a queue and a visited set preventing revisits. First arrival at a vertex is via a shortest path by edge count in an unweighted graph, making it the shortest-route algorithm for equal-cost maps and degrees of separation in social networks.",
      "Depth-first search dives along a path to its end then backtracks, with an explicit stack or recursion. It detects cycles on meeting a vertex in the current path, computes connected components by restarting from each unvisited vertex, and builds topological sort for acyclic dependencies by reverse finishing order.",
      "Connectivity in undirected graphs: two vertices share a component if a path joins them. Component count tells whether a network is one piece or separate islands; 'is the network connected?' is a first check in many systems. Directed graphs distinguish weak connectivity ignoring arrows from strong connectivity with directed paths both ways.",
      "A graph is bipartite if vertices two-color so every edge joins different colors, equivalent to having no odd-length cycles. BFS colors layers alternately; an edge joining same colors proves an odd cycle and refutes bipartiteness. Applications include scheduling, conflict checking, and matching students to courses.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "بحث بالعرض من سارة في شبكة صغيرة: من يصل أولًا وبأي مسافة؟",
            "(1) قاموس المجاورة. (2) طابور يبدأ بسارة ومسافتها صفر، ومجموعة مسافات هي المُزارة. (3) الحلقة تخرج رأسًا وتضيف جيرانه غير المُزارين بمسافة أكبر بواحد. (4) الطباعة تعرض المسافات: لينا وعمر على بعد 1 وكريم على بعد 2.",
          ],
          en: [
            "Breadth-first search from Sara in a small network: who is reached first, at what distance?",
            "(1) Adjacency dictionary. (2) Queue starts with Sara at distance zero; the distance map is the visited set. (3) The loop pops a vertex and adds unvisited neighbors at distance plus one. (4) Printing shows distances: Lina and Omar at 1, Karim at 2.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from collections import deque\ngraph = {'sara': ['omar', 'lina'], 'omar': ['sara'], 'lina': ['sara', 'karim'], 'karim': ['lina']}\ndist = {'sara': 0}\nqueue = deque(['sara'])\nwhile queue:\n    v = queue.popleft()\n    for w in graph[v]:\n        if w not in dist:\n            dist[w] = dist[v] + 1\n            queue.append(w)\nprint(dist)",
          explanation: {
            ar: "مسافات BFS من سارة لكل الشبكة.",
            en: "BFS distances from Sara to the whole network.",
          },
          expectedOutput: "{'sara': 0, 'omar': 1, 'lina': 1, 'karim': 2}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: علّم عند الإدخال لا الإخراج",
            en: "Tip: mark visited on enqueue",
          },
          body: {
            ar: "تعليم الرأس مُزارًا عند دخول الطابور يمنع إدخاله مرتين من جارين.",
            en: "Marking a vertex visited when enqueued prevents double entry from two neighbors.",
          },
        },
      },
      {
        title: {
          ar: "DFS والمكونات والدورات",
          en: "DFS, components, and cycles",
        },
        paragraphs: {
          ar: [
            "DFS من رأس يستكشف مكونه كاملًا قبل التراجع. إعادة الانطلاق من كل غير مُزار تعدّ المكونات: شبكة فيها جزيرتان تعطي مكونين مهما كانت أحجامهما.",
            "دورة في غير موجه تظهر عند لقاء جار مُزار ليس الأب المباشر في شجرة البحث. وفي موجه، لقاء رأس رمادي في المسار الحالي دورة تبعية تستحيل معها الجدولة.",
          ],
          en: [
            "DFS from a vertex explores its whole component before backtracking. Restarting from each unvisited vertex counts components: a network with two islands gives two components whatever their sizes.",
            "An undirected cycle appears on meeting a visited neighbor that is not the direct parent in the search tree. In a directed graph, meeting a gray vertex on the current path is a dependency cycle making scheduling impossible.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "graph = {'a': ['b'], 'b': ['a'], 'c': ['d'], 'd': ['c'], 'e': []}\nseen, comps = set(), 0\nfor start in graph:\n    if start not in seen:\n        comps += 1\n        stack = [start]\n        while stack:\n            v = stack.pop()\n            if v not in seen:\n                seen.add(v); stack.extend(graph[v])\nprint(comps)",
          explanation: {
            ar: "ثلاثة مكونات: زوجان ورأس معزول.",
            en: "Three components: two pairs and an isolated vertex.",
          },
          expectedOutput: "3",
        },
        table: {
          title: {
            ar: "قرار: BFS أم DFS؟",
            en: "Decision: BFS or DFS?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "السبب"],
            en: ["Question", "Tool", "Reason"],
          },
          rows: [
            {
              cellsAr: ["أقصر مسار غير موزون", "BFS", "طبقات بمسافة متزايدة"],
              cellsEn: [
                "Unweighted shortest path",
                "BFS",
                "Layers of increasing distance",
              ],
            },
            {
              cellsAr: [
                "كشف دورة وفرز طوبولوجي",
                "DFS",
                "مسار حالي وترتيب انتهاء",
              ],
              cellsEn: [
                "Cycle detection, topological sort",
                "DFS",
                "Current path and finishing order",
              ],
            },
            {
              cellsAr: [
                "مكونات متصلة",
                "أيٌّ منهما",
                "إعادة انطلاق من غير المُزار",
              ],
              cellsEn: [
                "Connected components",
                "Either",
                "Restart from unvisited",
              ],
            },
            {
              cellsAr: ["تلوين ثنائي", "BFS", "ألوان متناوبة بالطبقات"],
              cellsEn: [
                "Bipartite coloring",
                "BFS",
                "Alternating layer colors",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: زمن الاجتياز خطي",
            en: "Note: traversal time is linear",
          },
          body: {
            ar: "BFS وDFS بزمن بمقدار الرؤوس والحواف مع قائمة مجاورة ومجموعة مُزارة.",
            en: "BFS and DFS run in time proportional to vertices plus edges with adjacency list and visited set.",
          },
        },
      },
      {
        title: {
          ar: "تلوين ثنائي وفرز طوبولوجي",
          en: "Bipartite coloring and topological sort",
        },
        paragraphs: {
          ar: [
            "مربع دورته رباعية زوجية فيتلون بلونين متناوبين، ومثلث دورته ثلاثية فردية يستحيل تلوينه: الرأس الثالث يجاور لونين معًا. BFS يكتشف الاستحالة عند أول حافة أحادية اللون.",
            "تبعيات مهام بلا دورة تُفرز طوبولوجيًا بحيث كل مهمة بعد متطلباتها: درس قبل تمرينه، وبناء قبل اختباره. وجود دورة يعني لا ترتيب ممكنًا، والكشف عنها نصف قيمة الخوارزمية.",
          ],
          en: [
            "A square's 4-cycle is even and two-colors alternately; a triangle's 3-cycle is odd and cannot: the third vertex neighbors both colors. BFS discovers impossibility at the first same-color edge.",
            "Acyclic task dependencies topologically sort so each task follows its prerequisites: lesson before exercise, build before test. A cycle means no order exists, and detecting it is half the algorithm's value.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from collections import deque\ndef bipartite(graph):\n    color = {}\n    for s in graph:\n        if s in color: continue\n        color[s] = 0; queue = deque([s])\n        while queue:\n            v = queue.popleft()\n            for w in graph[v]:\n                if w not in color:\n                    color[w] = 1 - color[v]; queue.append(w)\n                elif color[w] == color[v]:\n                    return False\n    return True\nprint(bipartite({'a':['b','d'],'b':['a','c'],'c':['b','d'],'d':['c','a']}))\nprint(bipartite({'a':['b','c'],'b':['a','c'],'c':['a','b']}))",
          explanation: {
            ar: "مربع ثنائي ومثلث غير ثنائي.",
            en: "Square is bipartite; triangle is not.",
          },
          expectedOutput: "True\nFalse",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: BFS لا يصلح للموزون",
            en: "Warning: BFS does not suit weighted graphs",
          },
          body: {
            ar: "أقصر عدد حواف ليس أقل كلفة عند اختلاف الأوزان؛ ذلك درس دايكسترا.",
            en: "Fewest edges is not least cost when weights differ; that is Dijkstra's lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان مجموعة المُزارة",
          en: "Mistake: forgetting the visited set",
        },
        body: {
          ar: "بلا تعليم يدور الاجتياز في الدورات إلى ما لا نهاية.",
          en: "Without marking, traversal loops forever in cycles.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: BFS لأقصر كلفة موزونة",
          en: "Mistake: BFS for weighted shortest cost",
        },
        body: {
          ar: "BFS يعدّ الحواف لا الأوزان؛ الكلفة تحتاج دايكسترا.",
          en: "BFS counts edges, not weights; cost needs Dijkstra.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرز طوبولوجي مع دورة",
          en: "Mistake: topological sort with a cycle",
        },
        body: {
          ar: "دورة التبعية تعني لا ترتيب؛ اكشفها وأبلغ عنها.",
          en: "A dependency cycle means no order; detect and report it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مسافات BFS",
          en: "Exercise: BFS distances",
        },
        prompt: {
          ar: "في رسم خطي a-b-c-d-e مع حافة إضافية b-d، احسب مسافات BFS من a وعلّل مسافة d.",
          en: "In path graph a-b-c-d-e with extra edge b-d, compute BFS distances from a and justify d's distance.",
        },
        requirements: {
          ar: ["مسافات كل رأس.", "تعليل اختصار الحافة الإضافية."],
          en: [
            "Distances for every vertex.",
            "Justify the extra edge shortcut.",
          ],
        },
        hint: {
          ar: "d على بعد 2 عبر b لا 3 عبر c.",
          en: "d is distance 2 via b, not 3 via c.",
        },
        solution: {
          language: "python",
          code: "from collections import deque\ngraph = {'a':['b'],'b':['a','c','d'],'c':['b','d'],'d':['c','e','b'],'e':['d']}\ndist = {'a': 0}; q = deque(['a'])\nwhile q:\n    v = q.popleft()\n    for w in graph[v]:\n        if w not in dist:\n            dist[w] = dist[v] + 1; q.append(w)\nprint(dist)",
          explanation: {
            ar: "مسافات طبقات من a مع اختصار b-d.",
            en: "Layer distances from a with the b-d shortcut.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مكونات وتلوين",
          en: "Exercise: components and coloring",
        },
        prompt: {
          ar: "رسم فيه مثلث منفصل ومربع منفصل: كم مكونًا؟ وهل الرسم كله ثنائي؟ علّل.",
          en: "A graph has a separate triangle and separate square: how many components? Is the whole graph bipartite? Justify.",
        },
        requirements: {
          ar: ["عدّ مكونات بإعادة انطلاق.", "حكم ثنائية على كل مكون."],
          en: [
            "Count components by restarting.",
            "Bipartiteness verdict per component.",
          ],
        },
        hint: {
          ar: "مكونان، والمثلث وحده ينفي الثنائية.",
          en: "Two components; the triangle alone refutes bipartiteness.",
        },
        solution: {
          language: "python",
          code: "print('components = 2, bipartite = False (triangle)')",
          explanation: {
            ar: "مكونان وغير ثنائي بسبب الدورة الفردية.",
            en: "Two components and non-bipartite due to the odd cycle.",
          },
        },
      },
    ],
    takeawaysAr: [
      "BFS بطابور يعطي أقصر مسارات غير موزونة.",
      "DFS بمكدس يكشف الدورات ويفرز طوبولوجيًا.",
      "المكونات بإعادة الانطلاق من غير المُزار.",
      "الثنائية تلوين بلونين وتكافئ غياب الدورات الفردية.",
      "مجموعة المُزارة شرط توقف كل اجتياز.",
    ],
    takeawaysEn: [
      "BFS with a queue gives unweighted shortest paths.",
      "DFS with a stack detects cycles and sorts topologically.",
      "Components by restarting from unvisited vertices.",
      "Bipartiteness is two-coloring, equal to no odd cycles.",
      "A visited set is every traversal's stopping condition.",
    ],
    glossary: [
      {
        term: "Breadth-first search",
        termAr: "بحث بالعرض",
        definition: {
          ar: "اجتياز طبقي بطابور ومسافات متزايدة.",
          en: "Layer traversal with a queue and increasing distances.",
        },
      },
      {
        term: "Depth-first search",
        termAr: "بحث بالعمق",
        definition: {
          ar: "غوص في مسار ثم تراجع بمكدس.",
          en: "Dive along a path then backtrack with a stack.",
        },
      },
      {
        term: "Connected component",
        termAr: "المكون المتصل",
        definition: {
          ar: "أكبر مجموعة يصلها مسارات ببعضها.",
          en: "Largest set mutually joined by paths.",
        },
      },
      {
        term: "Bipartite graph",
        termAr: "الرسم الثنائي",
        definition: {
          ar: "رؤوس بلونين وحواف بين اللونين فقط.",
          en: "Vertices two-colored, edges only between colors.",
        },
      },
      {
        term: "Topological sort",
        termAr: "الفرز الطوبولوجي",
        definition: {
          ar: "ترتيب تبعيات بلا دورات بعد متطلباتها.",
          en: "Ordering acyclic dependencies after prerequisites.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "from collections import deque\nprint(deque([1, 2, 3]))",
    quiz: [
      {
        questionAr: "أقصر مسار بعدد الحواف في رسم غير موزون بأي خوارزمية؟",
        questionEn:
          "Shortest path by edge count in an unweighted graph by which algorithm?",
        optionsAr: [
          "بحث بالعمق DFS",
          "فرز طوبولوجي",
          "تلوين ثنائي",
          "بحث بالعرض BFS",
        ],
        optionsEn: [
          "Depth-first search DFS",
          "Topological sort",
          "Bipartite coloring",
          "Breadth-first search BFS",
        ],
        answer: 3,
        explanationAr: "طبقات BFS مسافات متزايدة فأول وصول أقصر.",
        explanationEn:
          "BFS layers increase in distance, so first arrival is shortest.",
      },
      {
        questionAr: "رسم فيه دورة طولها 5. هل هو ثنائي؟",
        questionEn: "A graph has a cycle of length 5. Bipartite?",
        optionsAr: [
          "لا، الدورة الفردية تنفي الثنائية",
          "نعم دائمًا",
          "نعم إن كان متصلًا",
          "لا علاقة للدورات",
        ],
        optionsEn: [
          "No, an odd cycle refutes bipartiteness",
          "Yes always",
          "Yes if connected",
          "Cycles are irrelevant",
        ],
        answer: 0,
        explanationAr: "الثنائية تكافئ غياب الدورات الفردية.",
        explanationEn: "Bipartiteness equals absence of odd cycles.",
      },
      {
        questionAr: "تبعيات فيها دورة. الفرز الطوبولوجي؟",
        questionEn: "Dependencies contain a cycle. Topological sort?",
        optionsAr: [
          "ممكن بترتيب أبجدي",
          "مستحيل، لا ترتيب يحترم كل التبعيات",
          "ممكن بتجاهل حافة",
          "ممكن دائمًا بـBFS",
        ],
        optionsEn: [
          "Possible alphabetically",
          "Impossible, no order respects all dependencies",
          "Possible ignoring an edge",
          "Always possible by BFS",
        ],
        answer: 1,
        explanationAr: "كل مهمة في الدورة تنتظر أخرى في الدورة نفسها.",
        explanationEn:
          "Each task in the cycle waits on another in the same cycle.",
      },
      {
        questionAr: "بلا مجموعة مُزارة في رسم فيه دورة، الاجتياز؟",
        questionEn: "Without a visited set in a cyclic graph, traversal?",
        optionsAr: [
          "ينتهي أسرع",
          "يعطي أقصر مسار",
          "قد لا ينتهي بإعادة زيارة الرؤوس",
          "يلوّن بلونين",
        ],
        optionsEn: [
          "Ends faster",
          "Gives shortest path",
          "May never end, revisiting vertices",
          "Two-colors the graph",
        ],
        answer: 2,
        explanationAr: "الدورة تعيد الرؤوس إلى الطابور أو المكدس بلا توقف.",
        explanationEn:
          "The cycle returns vertices to queue or stack endlessly.",
      },
    ],
  },
  {
    slug: "trees-spanning-mst",
    titleAr:
      "الأشجار (Trees): خصائص (Properties) وشجرة ممتدة دنيا (Minimum Spanning Tree) بكروسكال (Kruskal) وبريم (Prim)",
    titleEn: "Trees: properties and minimum spanning trees by Kruskal and Prim",
    summaryAr:
      "الشجرة (Tree) رسم متصل بلا دورات، بنية الملفات والقرارات والتحليل النحوي. تتعلّم خصائصها المكافئة وعدّ حوافها والأشجار المتجذرة (Rooted Trees) واجتيازاتها، والشجرة الممتدة الدنيا (Minimum Spanning Tree) بخوارزميتي كروسكال (Kruskal) وبريم (Prim) لربط شبكة بأقل كلفة.",
    summaryEn:
      "A tree is a connected acyclic graph, the structure of files, decisions, and parsing. You learn its equivalent properties, edge count, rooted trees and their traversals, and minimum spanning trees by Kruskal's and Prim's algorithms for connecting a network at least cost.",
    duration: "90 دقيقة",
    source: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدرس السابق: اجتياز الرسوم والمكونات.",
      "مفهوم الدورة والاتصال.",
    ],
    prerequisitesEn: [
      "Previous lesson: graph traversal and components.",
      "Cycle and connectivity concepts.",
    ],
    objectivesAr: [
      "اختبار أن رسمًا شجرة بخصائص مكافئة متعددة.",
      "حساب حواف شجرة من رؤوسها واستخدام ورقة (Leaf) في البراهين.",
      "اجتياز شجرة متجذرة: قبلية وبينية وبعدية (Pre/In/Post-order).",
      "بناء شجرة ممتدة دنيا بكروسكال مع اتحاد-بحث (Union-Find).",
      "بناء شجرة ممتدة دنيا ببريم ومقارنة الخوارزميتين.",
    ],
    objectivesEn: [
      "Test whether a graph is a tree by several equivalent properties.",
      "Compute tree edges from vertices and use leaves in proofs.",
      "Traverse a rooted tree: preorder, inorder, postorder.",
      "Build a minimum spanning tree by Kruskal with union-find.",
      "Build a minimum spanning tree by Prim and compare the algorithms.",
    ],
    explanationAr: [
      "الشجرة (Tree) رسم متصل (Connected) بلا دورات (Acyclic). خصائص مكافئة كثيرة: متصل وحوافه n−1، أو بلا دورات وحوافه n−1، أو بين كل رأسين مسار وحيد بالضبط. إضافة حافة لشجرة تصنع دورة وحيدة، وحذف حافة تفصلها مكونين. شجرة من n رأسًا حوافها n−1 دائمًا، وهو عدّ يفحص البنية بسرعة.",
      "كل شجرة فيها رأسان على الأقل لها ورقة (Leaf) درجة واحد على الأقل بل ورقتان، وأطول مسار طرفاه ورقتان. نزع ورقة يبقي شجرة أصغر، وهو مفتاح براهين الاستقراء على الأشجار. الشجرة المتجذرة (Rooted Tree) لها جذر (Root) وأبناء (Children) ووالد (Parent) وعمق (Depth) وارتفاع (Height)، كشجرة ملفات أو تعبير حسابي.",
      "اجتيازات المتجذرة: القبلية (Preorder) جذر ثم أبناء، والبينية (Inorder) يسار ثم جذر ثم يمين في الثنائية، والبعدية (Postorder) أبناء ثم جذر. تعبير حسابي بشجرة: البينية تعيد الصيغة المألوفة، والبعدية تعطي ترتيب حساب بلا أقواس، والقبلية ترتيب نسخ البنية. كل اجتياز ترتيب زيارة له معنى تشغيلي.",
      "الشجرة الممتدة (Spanning Tree) لرسم متصل موزون شجرة تشمل كل الرؤوس بحواف من الرسم، والدنيا (Minimum Spanning Tree) أقلها مجموع أوزان: ربط مدن بكابلات أرخص ما يمكن مع وصول للكل. كروسكال (Kruskal) يضيف الحواف الأرخص صعودًا ما لم تصنع دورة، بفحص اتحاد-بحث (Union-Find). وبريم (Prim) ينمّي شجرة واحدة من بداية بأرخص حافة تخرج منها. كلاهما جشع (Greedy) وصحيح بخاصية القطع (Cut Property).",
    ],
    explanationEn: [
      "A tree is a connected acyclic graph. Many equivalent properties: connected with n−1 edges; acyclic with n−1 edges; exactly one path between every pair. Adding an edge to a tree creates exactly one cycle; removing an edge splits it in two. A tree on n vertices always has n−1 edges, a quick structural check.",
      "Every tree with at least two vertices has a leaf of degree one, indeed at least two leaves, endpoints of a longest path. Removing a leaf leaves a smaller tree, the key to induction proofs on trees. A rooted tree has a root, children, parent, depth, and height, like a file tree or arithmetic expression.",
      "Rooted traversals: preorder root then children; inorder left, root, right in binary trees; postorder children then root. An expression tree: inorder returns the familiar formula, postorder gives a parenthesis-free computation order, preorder a structure-copying order. Each traversal is a visit order with operational meaning.",
      "A spanning tree of a connected weighted graph includes all vertices using graph edges; the minimum spanning tree has least total weight: connecting cities with cheapest cables while reaching all. Kruskal adds cheapest edges upward unless they form a cycle, checked by union-find. Prim grows one tree from a start by the cheapest edge leaving it. Both are greedy and correct by the cut property.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "شجرة ملفات صغيرة: جذر ومجلدان وملف، نعدّ الرؤوس والحواف.",
            "(1) قاموس مجاورة موجه من الوالد للأبناء. (2) عدد الرؤوس مفاتيح القاموس. (3) الحواف مجموع قوائم الأبناء. (4) الطباعة تؤكد الحواف تساوي الرؤوس ناقص واحد. أضف ملفًا ولاحظ بقاء العلاقة.",
          ],
          en: [
            "A small file tree: root, two folders, and a file; count vertices and edges.",
            "(1) Adjacency dictionary directed parent to children. (2) Vertex count is dictionary keys. (3) Edges sum the children lists. (4) Printing confirms edges equal vertices minus one. Add a file and watch the relation hold.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "tree = {'root': ['docs', 'pics'], 'docs': ['a.txt'], 'pics': [], 'a.txt': []}\nvertices = len(tree)\nedges = sum(len(v) for v in tree.values())\nprint(vertices, edges)",
          explanation: {
            ar: "أربعة رؤوس وثلاث حواف كما تفرض الشجرة.",
            en: "Four vertices and three edges as a tree requires.",
          },
          expectedOutput: "4 3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عدّ الحواف فحص أول",
            en: "Tip: count edges first",
          },
          body: {
            ar: "متصل وحوافه n−1 يعني شجرة؛ فحصان سريعان يحسمان غالبًا.",
            en: "Connected with n−1 edges means tree; two quick checks usually decide.",
          },
        },
      },
      {
        title: {
          ar: "اجتيازات الشجرة المتجذرة",
          en: "Rooted tree traversals",
        },
        paragraphs: {
          ar: [
            "شجرة تعبير (3+4)×5: جذرها الضرب وأبناؤه الجمع و5. البينية تعطي 3+4×5 بأقواس لازمة، والبعدية 3 4 + 5 × ترتيب حساب مباشر، والقبلية × + 3 4 5 ترتيب بناء من الجذر.",
            "حذف مجلد بملفاته اجتياز بعدي: احذف الأبناء قبل الوالد. ونسخ شجرة اجتياز قبلي: أنشئ الوالد قبل أبنائه. اختيار الاجتياز قرار تشغيلي لا ذوق.",
          ],
          en: [
            "Expression tree for (3+4)×5: root multiplication, children addition and 5. Inorder gives 3+4×5 needing parentheses; postorder 3 4 + 5 × is direct computation order; preorder × + 3 4 5 builds from the root.",
            "Deleting a folder with files is postorder: delete children before parent. Copying a tree is preorder: create parent before children. Traversal choice is an operational decision, not taste.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def postorder(node, tree):\n    result = []\n    for child in tree.get(node, []):\n        result += postorder(child, tree)\n    return result + [node]\ntree = {'root': ['docs', 'pics'], 'docs': ['a.txt'], 'pics': [], 'a.txt': []}\nprint(postorder('root', tree))",
          explanation: {
            ar: "اجتياز بعدي: الأبناء قبل الوالد.",
            en: "Postorder traversal: children before parent.",
          },
          expectedOutput: "['a.txt', 'docs', 'pics', 'root']",
        },
        table: {
          title: {
            ar: "قرار: كروسكال أم بريم؟",
            en: "Decision: Kruskal or Prim?",
          },
          headers: {
            ar: ["الحالة", "الخوارزمية", "السبب"],
            en: ["Case", "Algorithm", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "حواف مرتبة أو خفيفة",
                "كروسكال",
                "فرز حواف واتحاد-بحث",
              ],
              cellsEn: [
                "Edges sorted or sparse",
                "Kruskal",
                "Sort edges plus union-find",
              ],
            },
            {
              cellsAr: [
                "رسم كثيف من بداية",
                "بريم",
                "نمو شجرة واحدة بأرخص خروج",
              ],
              cellsEn: [
                "Dense graph from a start",
                "Prim",
                "Grow one tree by cheapest exit",
              ],
            },
            {
              cellsAr: [
                "غابة مكونات منفصلة",
                "كروسكال",
                "يبني غابة دنيا طبيعيًا",
              ],
              cellsEn: [
                "Disconnected forest",
                "Kruskal",
                "Naturally builds minimum forest",
              ],
            },
            {
              cellsAr: [
                "أقصر مسارات من مصدر",
                "لا هذا ولا ذاك",
                "دايكسترا لا شجرة ممتدة",
              ],
              cellsEn: [
                "Shortest paths from source",
                "Neither",
                "Dijkstra, not spanning tree",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ارتفاع وعمق",
            en: "Note: height and depth",
          },
          body: {
            ar: "عمق رأس مسافته من الجذر، وارتفاع الشجرة أكبر عمق؛ يؤثران في زمن البحث.",
            en: "Vertex depth is distance from root; tree height is maximum depth; both affect search time.",
          },
        },
      },
      {
        title: {
          ar: "شجرة ممتدة دنيا بكروسكال",
          en: "Minimum spanning tree by Kruskal",
        },
        paragraphs: {
          ar: [
            "حواف بكلفة: نرتبها صعودًا ونضيف ما لا يصنع دورة حتى n−1 حافة. اتحاد-بحث يتتبع مكون كل رأس: حافة داخل مكون واحد تصنع دورة فتُرفض.",
            "الناتج يربط الكل بأقل مجموع، لكنه لا يضمن أقصر مسار بين زوج معين. خلط الشجرة الممتدة الدنيا بشجرة أقصر المسارات خطأ تصميمي شائع.",
          ],
          en: [
            "Weighted edges: sort ascending and add those forming no cycle until n−1 edges. Union-find tracks each vertex's component: an edge inside one component forms a cycle and is rejected.",
            "The result connects all at least total, but guarantees no shortest path between a specific pair. Confusing minimum spanning tree with shortest-path tree is a common design error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "edges = [(1,'a','b'), (2,'b','c'), (3,'a','c'), (4,'c','d'), (5,'b','d')]\nparent = {v: v for v in 'abcd'}\ndef find(x):\n    while parent[x] != x:\n        parent[x] = parent[parent[x]]; x = parent[x]\n    return x\ntotal, chosen = 0, []\nfor w, u, v in sorted(edges):\n    if find(u) != find(v):\n        parent[find(u)] = find(v); total += w; chosen.append((u, v, w))\nprint(chosen, total)",
          explanation: {
            ar: "كروسكال يختار ثلاث حواف بمجموع 7.",
            en: "Kruskal chooses three edges totaling 7.",
          },
          expectedOutput: "[('a', 'b', 1), ('b', 'c', 2), ('c', 'd', 4)] 7",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: دنيا المجموع لا كل مسار",
            en: "Warning: minimum total, not every path",
          },
          body: {
            ar: "الشجرة الممتدة الدنيا تقلل مجموع الشبكة لا مسافة زوج بعينه.",
            en: "An MST minimizes network total, not a specific pair's distance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متصل وحده لا يعني شجرة",
          en: "Mistake: connected alone does not mean tree",
        },
        body: {
          ar: "دورة واحدة تخرج الرسم من الشجرية ولو كان متصلًا.",
          en: "One cycle removes tree-ness however connected.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: MST لأقصر مسار",
          en: "Mistake: MST for shortest path",
        },
        body: {
          ar: "أقل مجموع شبكة غير أقصر طريق بين نقطتين.",
          en: "Least network total is not shortest route between two points.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كروسكال بلا فحص دورة",
          en: "Mistake: Kruskal without cycle check",
        },
        body: {
          ar: "أرخص الحواف قد تصنع دورة وتترك رأسًا معزولًا.",
          en: "Cheapest edges may cycle and leave a vertex isolated.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هل هي شجرة؟",
          en: "Exercise: is it a tree?",
        },
        prompt: {
          ar: "رسم متصل من 8 رؤوس و8 حواف: هل هو شجرة؟ ورسم بلا دورات من 8 رؤوس و7 حواف؟ علّل.",
          en: "Connected graph, 8 vertices, 8 edges: tree? Acyclic graph, 8 vertices, 7 edges? Justify.",
        },
        requirements: {
          ar: ["استخدام خاصية n−1.", "حكم معلل لكل حالة."],
          en: ["Use the n−1 property.", "Justified verdict per case."],
        },
        hint: {
          ar: "الأول فيه دورة حتمًا، والثاني شجرة.",
          en: "First must contain a cycle; second is a tree.",
        },
        solution: {
          language: "python",
          code: "print(8 - 1, 8 == 8 - 1, 7 == 8 - 1)",
          explanation: {
            ar: "حواف الشجرة 7، فالأول لا والثاني نعم.",
            en: "Tree edges are 7, so first no, second yes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: MST يدويًا",
          en: "Exercise: MST by hand",
        },
        prompt: {
          ar: "حواف: a-b ب2، b-c ب3، a-c ب4، c-d ب1، b-d ب5. ابنِ الشجرة الدنيا بكروسكال واذكر مجموعها.",
          en: "Edges: a-b 2, b-c 3, a-c 4, c-d 1, b-d 5. Build the MST by Kruskal and give its total.",
        },
        requirements: {
          ar: ["ترتيب حواف صعودًا.", "رفض ما يصنع دورة مع تعليل."],
          en: [
            "Sort edges ascending.",
            "Reject cycle-forming edges with justification.",
          ],
        },
        hint: {
          ar: "اختر c-d ثم a-b ثم b-c بمجموع 6.",
          en: "Choose c-d, then a-b, then b-c, total 6.",
        },
        solution: {
          language: "python",
          code: "print(1 + 2 + 3)",
          explanation: {
            ar: "المجموع الأدنى 6 بثلاث حواف.",
            en: "Minimum total 6 with three edges.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشجرة متصلة بلا دورات وحوافها n−1.",
      "بين كل رأسين في شجرة مسار وحيد.",
      "الاجتيازات القبلية والبينية والبعدية أدوار تشغيلية.",
      "كروسكال أرخص حافة بلا دورة، وبريم أرخص خروج من شجرة نامية.",
      "MST أقل مجموع شبكة لا أقصر مسار زوجي.",
    ],
    takeawaysEn: [
      "A tree is connected, acyclic, with n−1 edges.",
      "Exactly one path joins every pair in a tree.",
      "Preorder, inorder, postorder have operational roles.",
      "Kruskal: cheapest acyclic edge; Prim: cheapest exit from a growing tree.",
      "MST is least network total, not pairwise shortest path.",
    ],
    glossary: [
      {
        term: "Tree",
        termAr: "الشجرة",
        definition: {
          ar: "رسم متصل بلا دورات.",
          en: "Connected acyclic graph.",
        },
      },
      {
        term: "Leaf",
        termAr: "الورقة",
        definition: {
          ar: "رأس درجته واحد في شجرة.",
          en: "Degree-one vertex in a tree.",
        },
      },
      {
        term: "Rooted tree",
        termAr: "الشجرة المتجذرة",
        definition: {
          ar: "شجرة بجذر ووالد وأبناء وعمق.",
          en: "Tree with root, parent, children, depth.",
        },
      },
      {
        term: "Spanning tree",
        termAr: "الشجرة الممتدة",
        definition: {
          ar: "شجرة تشمل كل الرؤوس بحواف الرسم.",
          en: "Tree including all vertices using graph edges.",
        },
      },
      {
        term: "Minimum spanning tree",
        termAr: "الشجرة الممتدة الدنيا",
        definition: {
          ar: "ممتدة بأقل مجموع أوزان.",
          en: "Spanning tree of least total weight.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(10 - 1)",
    quiz: [
      {
        questionAr: "شجرة من 15 رأسًا حوافها؟",
        questionEn: "Edges in a tree on 15 vertices?",
        optionsAr: ["14 حافة", "15 حافة", "16 حافة", "لا تتحدد"],
        optionsEn: ["14 edges", "15 edges", "16 edges", "Undetermined"],
        answer: 0,
        explanationAr: "n−1 دائمًا في الشجرة.",
        explanationEn: "Always n−1 in a tree.",
      },
      {
        questionAr: "إضافة حافة بين رأسين في شجرة تصنع؟",
        questionEn: "Adding an edge between two tree vertices creates?",
        optionsAr: [
          "مكونًا جديدًا",
          "دورة وحيدة بالضبط",
          "ورقة جديدة حتمًا",
          "لا تغيير بنيويًا",
        ],
        optionsEn: [
          "A new component",
          "Exactly one cycle",
          "Necessarily a new leaf",
          "No structural change",
        ],
        answer: 1,
        explanationAr: "المسار الوحيد القائم مع الحافة الجديدة دورة.",
        explanationEn: "Existing unique path plus new edge is a cycle.",
      },
      {
        questionAr: "حذف مجلد بملفاته بأي اجتياز؟",
        questionEn: "Deleting a folder with its files by which traversal?",
        optionsAr: [
          "قبلي: الوالد أولًا",
          "بيني دائمًا",
          "بعدي: الأبناء قبل الوالد",
          "عشوائي",
        ],
        optionsEn: [
          "Preorder: parent first",
          "Inorder always",
          "Postorder: children before parent",
          "Random",
        ],
        answer: 2,
        explanationAr: "لا يُحذف والد قبل إفراغ أبنائه.",
        explanationEn: "A parent cannot be deleted before emptying children.",
      },
      {
        questionAr: "كروسكال يرفض حافة رخيصة متى؟",
        questionEn: "Kruskal rejects a cheap edge when?",
        optionsAr: [
          "وزنها أكبر من المتوسط",
          "تمس ورقة",
          "هي أرخص حافة",
          "تصنع دورة داخل مكون واحد",
        ],
        optionsEn: [
          "Its weight exceeds the average",
          "It touches a leaf",
          "It is the cheapest edge",
          "It forms a cycle inside one component",
        ],
        answer: 3,
        explanationAr: "اتحاد-بحث يكشف المكون الواحد فالدورة.",
        explanationEn: "Union-find detects one component, hence a cycle.",
      },
    ],
  },
  {
    slug: "weighted-graphs-dijkstra",
    titleAr:
      "الرسوم الموزونة (Weighted Graphs) وأقصر مسار (Shortest Path) بدايكسترا (Dijkstra) ومسارات أويلر وهاميلتون",
    titleEn:
      "Weighted graphs and shortest paths by Dijkstra, Euler and Hamiltonian paths",
    summaryAr:
      "عند اختلاف كلف الحواف يصبح أقصر مسار (Shortest Path) مسألة أوزان لا عدد حواف، وخوارزمية دايكسترا (Dijkstra's Algorithm) تحله لأوزان غير سالبة بكومة أولوية (Priority Queue). تتعلّم شرطها وحدودها، ومسار أويلر (Eulerian Path) لاجتياز الحواف ومسار هاميلتون (Hamiltonian Path) لزيارة الرؤوس وفرق صعوبتهما.",
    summaryEn:
      "When edge costs differ, shortest path becomes a weight problem, not edge count, and Dijkstra's algorithm solves it for nonnegative weights with a priority queue. You learn its condition and limits, Eulerian paths traversing edges, Hamiltonian paths visiting vertices, and their difficulty gap.",
    duration: "90 دقيقة",
    source: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدرس السابق: الأشجار والشجرة الممتدة الدنيا.",
      "بحث بالعرض ومسافات غير موزونة.",
    ],
    prerequisitesEn: [
      "Previous lesson: trees and minimum spanning trees.",
      "BFS and unweighted distances.",
    ],
    objectivesAr: [
      "نمذجة مسألة طريق كرسم موزون غير سالب الأوزان.",
      "تنفيذ دايكسترا بكومة أولوية وتتبع مسافات مؤقتة ونهائية.",
      "شرح لماذا تنكسر دايكسترا مع وزن سالب ومتى تستخدم بدائل.",
      "اختبار وجود مسار أويلر بدرجات الرؤوس الفردية.",
      "تمييز مسار هاميلتون وصعوبته عن أويلر السهل.",
    ],
    objectivesEn: [
      "Model a route problem as a nonnegative weighted graph.",
      "Implement Dijkstra with a priority queue, tracking tentative and final distances.",
      "Explain why Dijkstra breaks with negative weights and when alternatives apply.",
      "Test Eulerian path existence by odd-degree vertices.",
      "Distinguish Hamiltonian path difficulty from easy Euler.",
    ],
    explanationAr: [
      "الرسم الموزون (Weighted Graph) لكل حافة فيه وزن (Weight): مسافة أو زمن أو كلفة. أقصر مسار (Shortest Path) أقل مجموع أوزان، وقد يمر بحواف أكثر من مسار مباشر غالٍ. BFS يعدّ الحواف فيعجز هنا؛ نحتاج خوارزمية تحترم الأوزان وتختار دائمًا الوعد الأرخص التالي.",
      "دايكسترا (Dijkstra's Algorithm) من مصدر واحد: مسافات مؤقتة تبدأ صفرًا للمصدر ولا نهائية لغيره، وكومة أولوية (Priority Queue) تخرج الرأس الأقرب غير المحسوم فتحسم مسافته، ثم ترخي (Relax) حوافه: إن حسّن الطريق عبره مسافة جار حدّثها. صحتها تعتمد على أوزان غير سالبة: أول حسم لأقرب رأس لا يمكن تحسينه لاحقًا لأن أي بديل يمر برأس أبعد أو مساوٍ ثم وزن غير سالب.",
      "وزن سالب واحد قد يكسر الحسم المبكر: طريق يبدو أبعد ثم يختصر بسالب. عندها خوارزمية بلمان-فورد (Bellman-Ford) ترخي كل الحواف مرارًا وتكشف دورات سالبة. اختيار الخوارزمية بشرط الأوزان قرار صحة لا سرعة فقط: دايكسترا أسرع بكومة، وبلمان-فورد أعم.",
      "مسار أويلر (Eulerian Path) يجتاز كل حافة مرة واحدة، ويوجد في متصل إذا كان عدد الرؤوس فردية الدرجة صفرًا أو اثنين، فحص درجات بسيط من مبرهنة المصافحة. مسار هاميلتون (Hamiltonian Path) يزور كل رأس مرة واحدة، ولا فحص بسيط له وهو NP-كامل بصيغته القرارية، وبائع متجول (Traveling Salesman) أقصر دورة هاميلتونية. تشابه الصياغة يخفي هوة صعوبة.",
    ],
    explanationEn: [
      "A weighted graph assigns each edge a weight: distance, time, or cost. A shortest path minimizes total weight and may use more edges than an expensive direct route. BFS counts edges and fails here; we need an algorithm respecting weights, always taking the cheapest next promise.",
      "Dijkstra's algorithm from one source: tentative distances start zero at source, infinity elsewhere; a priority queue extracts the nearest unsettled vertex and finalizes its distance, then relaxes its edges: if routing through it improves a neighbor, update. Correctness needs nonnegative weights: the first finalized nearest vertex cannot improve later, since any alternative passes through a vertex at least as far plus nonnegative weight.",
      "One negative weight can break early finalization: a route looking farther then shortcutting by a negative edge. Then Bellman-Ford relaxes all edges repeatedly and detects negative cycles. Algorithm choice by weight condition is a correctness decision, not only speed: Dijkstra is faster with a heap; Bellman-Ford is more general.",
      "An Eulerian path traverses each edge exactly once and exists in a connected graph iff odd-degree vertices number zero or two, a simple degree check from handshaking. A Hamiltonian path visits each vertex exactly once, has no simple check, and is NP-complete in decision form; the traveling salesman problem is the shortest Hamiltonian cycle. Similar wording hides a difficulty chasm.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "طريقان من البيت إلى السوق: مباشر غالٍ وغير مباشر رخيص على مرحلتين.",
            "(1) حواف موزونة بقاموس: مباشر بكلفة 10، وعبر الحديقة 3 ثم 4. (2) مجموع غير المباشر 7. (3) الطباعة تقارن وتختار الأقل. حواف أكثر لكن كلفة أقل، فعدد الحواف ليس الحكم.",
          ],
          en: [
            "Two routes home to market: expensive direct, cheap two-stage indirect.",
            "(1) Weighted edges in a dictionary: direct cost 10, via park 3 then 4. (2) Indirect total is 7. (3) Printing compares and chooses the least. More edges but lower cost; edge count is not the judge.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "direct = 10\nvia_park = 3 + 4\nprint(min(direct, via_park))",
          explanation: {
            ar: "المسار الأقصر كلفة لا الأقل حواف.",
            en: "Shortest by cost, not fewest edges.",
          },
          expectedOutput: "7",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افحص إشارة الأوزان أولًا",
            en: "Tip: check weight signs first",
          },
          body: {
            ar: "قبل دايكسترا اسأل: هل وزن سالب ممكن؟ نعم يعني بلمان-فورد.",
            en: "Before Dijkstra ask: can a weight be negative? Yes means Bellman-Ford.",
          },
        },
      },
      {
        title: {
          ar: "دايكسترا بكومة أولوية",
          en: "Dijkstra with a priority queue",
        },
        paragraphs: {
          ar: [
            "الكومة تخرج دائمًا الرأس ذا المسافة المؤقتة الأصغر. حسمه نهائي بالأوزان غير السالبة، وإرخاء حوافه قد يحسّن جيرانه. رؤوس تخرج من الكومة بمدخلات قديمة تُتجاهل بمقارنة المسافة المحسومة.",
            "زمنها بكومة ثنائية بمقدار الحواف في لوغاريتم الرؤوس تقريبًا. تتبع سابق كل رأس يعيد بناء المسار نفسه لا طوله فقط.",
          ],
          en: [
            "The heap always extracts the vertex with smallest tentative distance. Finalizing it is safe under nonnegative weights, and relaxing its edges may improve neighbors. Stale heap entries are ignored by comparing finalized distance.",
            "Running time with a binary heap is roughly edges times log vertices. Tracking each vertex's predecessor reconstructs the path itself, not only its length.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import heapq\ngraph = {'a': [('b', 2), ('c', 5)], 'b': [('c', 1), ('d', 4)], 'c': [('d', 1)], 'd': []}\ndist = {'a': 0}; heap = [(0, 'a')]\nwhile heap:\n    d, v = heapq.heappop(heap)\n    if d != dist.get(v): continue\n    for w, weight in graph[v]:\n        nd = d + weight\n        if nd < dist.get(w, float('inf')):\n            dist[w] = nd; heapq.heappush(heap, (nd, w))\nprint(dist)",
          explanation: {
            ar: "مسافات دايكسترا من a لكل الرؤوس.",
            en: "Dijkstra distances from a to all vertices.",
          },
          expectedOutput: "{'a': 0, 'b': 2, 'c': 3, 'd': 4}",
        },
        table: {
          title: {
            ar: "قرار: أي خوارزمية مسار؟",
            en: "Decision: which path algorithm?",
          },
          headers: {
            ar: ["الحالة", "الخوارزمية", "الشرط"],
            en: ["Case", "Algorithm", "Condition"],
          },
          rows: [
            {
              cellsAr: ["غير موزون", "BFS", "كلفة كل حافة واحدة"],
              cellsEn: ["Unweighted", "BFS", "Every edge cost one"],
            },
            {
              cellsAr: ["أوزان غير سالبة", "دايكسترا", "كومة أولوية وحسم آمن"],
              cellsEn: [
                "Nonnegative weights",
                "Dijkstra",
                "Priority queue, safe finalization",
              ],
            },
            {
              cellsAr: [
                "أوزان سالبة بلا دورة سالبة",
                "بلمان-فورد",
                "إرخاء شامل متكرر",
              ],
              cellsEn: [
                "Negative weights, no negative cycle",
                "Bellman-Ford",
                "Repeated full relaxation",
              ],
            },
            {
              cellsAr: [
                "ربط كل الشبكة بأقل مجموع",
                "شجرة ممتدة دنيا",
                "لا مسار زوجي محدد",
              ],
              cellsEn: [
                "Connect whole network least total",
                "MST",
                "No specific pair path",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إرخاء الحافة",
            en: "Note: edge relaxation",
          },
          body: {
            ar: "الإرخاء سؤال واحد: هل الطريق عبر هذا الرأس أرخص مما نعرف؟",
            en: "Relaxation is one question: is routing through this vertex cheaper than known?",
          },
        },
      },
      {
        title: {
          ar: "أويلر سهل وهاميلتون صعب",
          en: "Euler easy, Hamiltonian hard",
        },
        paragraphs: {
          ar: [
            "رسم درجاته كلها زوجية ومتصل له دورة أويلر تجتاز كل حافة وتعود للبداية، كجولة صيانة طرق بلا تكرار. رأسان فرديان يعني مسار أويلر بينهما حصرًا.",
            "زيارة كل مدينة مرة والعودة بأقصر جولة مسألة بائع متجول NP-صعبة: لا خوارزمية سريعة معروفة للكل، فنستخدم تقريبات وحدودًا. معرفة أن مسألة صعبة بذاتها توفر بحثًا عبثيًا عن حل سريع عام.",
          ],
          en: [
            "A connected graph with all even degrees has an Euler circuit traversing each edge and returning to start, like a road-maintenance tour without repetition. Two odd vertices mean an Euler path between exactly them.",
            "Visiting every city once and returning shortest is the NP-hard traveling salesman problem: no known fast algorithm for all cases, so approximations and bounds are used. Knowing a problem is inherently hard saves futile search for a general fast solution.",
          ],
        },
        code: {
          language: "python",
          snippet: "degrees = [2, 4, 2, 4]\nprint(sum(d % 2 for d in degrees))",
          explanation: {
            ar: "صفر رؤوس فردية يعني دورة أويلر عند الاتصال.",
            en: "Zero odd vertices means an Euler circuit when connected.",
          },
          expectedOutput: "0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أويلر حواف وهاميلتون رؤوس",
            en: "Warning: Euler is edges, Hamiltonian vertices",
          },
          body: {
            ar: "خلطهما يقلب المسألة من فحص درجات بسيط إلى NP-كاملة.",
            en: "Confusing them flips the problem from simple degree check to NP-complete.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دايكسترا مع سالب",
          en: "Mistake: Dijkstra with negative weights",
        },
        body: {
          ar: "الحسم المبكر قد يثبّت مسافة يحسّنها طريق سالب لاحق.",
          en: "Early finalization may fix a distance a later negative route improves.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: BFS لكلفة موزونة",
          en: "Mistake: BFS for weighted cost",
        },
        body: {
          ar: "أقل حواف لا يعني أقل مجموع أوزان.",
          en: "Fewest edges does not mean least weight sum.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: MST مكان أقصر مسار",
          en: "Mistake: MST instead of shortest path",
        },
        body: {
          ar: "مجموع شبكة أدنى لا يضمن مسافة زوج دنيا.",
          en: "Minimum network total does not guarantee a pair's minimum distance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تتبع دايكسترا",
          en: "Exercise: trace Dijkstra",
        },
        prompt: {
          ar: "من a: حواف a-b ب4، a-c ب1، c-b ب2، b-d ب1، c-d ب5. تتبع الحسم والإرخاء واذكر مسافة d ومسارها.",
          en: "From a: edges a-b 4, a-c 1, c-b 2, b-d 1, c-d 5. Trace finalization and relaxation; give d's distance and path.",
        },
        requirements: {
          ar: ["ترتيب حسم الرؤوس.", "مسار معاد بناؤه بالسوابق."],
          en: [
            "Vertex finalization order.",
            "Path reconstructed by predecessors.",
          ],
        },
        hint: {
          ar: "المسار a-c-b-d بمجموع 4.",
          en: "Path a-c-b-d totals 4.",
        },
        solution: {
          language: "python",
          code: "import heapq\ngraph = {'a':[('b',4),('c',1)],'b':[('d',1)],'c':[('b',2),('d',5)],'d':[]}\ndist={'a':0}; heap=[(0,'a')]\nwhile heap:\n    d,v=heapq.heappop(heap)\n    if d!=dist.get(v): continue\n    for w,wt in graph[v]:\n        if d+wt < dist.get(w, 10**9):\n            dist[w]=d+wt; heapq.heappush(heap,(dist[w],w))\nprint(dist)",
          explanation: {
            ar: "مسافة d تساوي 4 عبر c ثم b.",
            en: "Distance to d is 4 via c then b.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أويلر بالدرجات",
          en: "Exercise: Euler by degrees",
        },
        prompt: {
          ar: "رسم متصل درجاته 3،3،2،2،4: هل فيه مسار أويلر؟ دورة أويلر؟ من أين يبدأ وينتهي؟",
          en: "Connected graph degrees 3,3,2,2,4: Euler path? Euler circuit? Where does it start and end?",
        },
        requirements: {
          ar: ["عدّ الرؤوس الفردية.", "ربط البداية والنهاية بالفرديين."],
          en: ["Count odd vertices.", "Link start and end to the odd pair."],
        },
        hint: {
          ar: "فرديان اثنان: مسار بينهما ولا دورة.",
          en: "Two odds: a path between them, no circuit.",
        },
        solution: {
          language: "python",
          code: "degrees=[3,3,2,2,4]\nprint(sum(d%2 for d in degrees))",
          explanation: {
            ar: "رأسان فرديان يعني مسار أويلر بينهما.",
            en: "Two odd vertices mean an Euler path between them.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأقصر كلفة مجموع أوزان لا عدد حواف.",
      "دايكسترا تحسم الأقرب وترخي حوافه بأوزان غير سالبة.",
      "السالب يحتاج بلمان-فورد وكشف دورات سالبة.",
      "أويلر بفحص درجات فردية صفر أو اثنين.",
      "هاميلتون والبائع المتجول صعبان بطبيعتهما.",
    ],
    takeawaysEn: [
      "Shortest cost is weight sum, not edge count.",
      "Dijkstra finalizes nearest and relaxes edges under nonnegative weights.",
      "Negative weights need Bellman-Ford and negative-cycle detection.",
      "Euler by odd-degree count zero or two.",
      "Hamiltonian and traveling salesman are inherently hard.",
    ],
    glossary: [
      {
        term: "Weighted graph",
        termAr: "الرسم الموزون",
        definition: {
          ar: "حواف تحمل أوزان كلفة أو مسافة.",
          en: "Edges carrying cost or distance weights.",
        },
      },
      {
        term: "Shortest path",
        termAr: "أقصر مسار",
        definition: {
          ar: "مسار بأقل مجموع أوزان.",
          en: "Path of least total weight.",
        },
      },
      {
        term: "Relaxation",
        termAr: "الإرخاء",
        definition: {
          ar: "تحسين مسافة جار عبر رأس محسوم.",
          en: "Improving a neighbor distance through a finalized vertex.",
        },
      },
      {
        term: "Eulerian path",
        termAr: "مسار أويلر",
        definition: {
          ar: "يجتاز كل حافة مرة واحدة بالضبط.",
          en: "Traverses each edge exactly once.",
        },
      },
      {
        term: "Hamiltonian path",
        termAr: "مسار هاميلتون",
        definition: {
          ar: "يزور كل رأس مرة واحدة بالضبط.",
          en: "Visits each vertex exactly once.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import heapq\nprint(heapq.nsmallest(2, [5, 1, 4]))",
    quiz: [
      {
        questionAr: "شرط صحة دايكسترا الأساسي؟",
        questionEn: "Dijkstra's essential correctness condition?",
        optionsAr: [
          "رسم بلا دورات",
          "أوزان غير سالبة",
          "رسم ثنائي",
          "أوزان صحيحة فقط",
        ],
        optionsEn: [
          "Acyclic graph",
          "Nonnegative weights",
          "Bipartite graph",
          "Integer weights only",
        ],
        answer: 1,
        explanationAr: "الحسم المبكر آمن فقط بلا أوزان سالبة.",
        explanationEn:
          "Early finalization is safe only without negative weights.",
      },
      {
        questionAr: "مسار مباشر بكلفة 9 وبديل حافتين 4+4. الأقصر؟",
        questionEn: "Direct path cost 9, alternative two edges 4+4. Shortest?",
        optionsAr: [
          "المباشر لأنه حافة واحدة",
          "متساويان",
          "البديل بمجموع 8",
          "لا يتحدد",
        ],
        optionsEn: [
          "Direct, one edge",
          "Equal",
          "Alternative totaling 8",
          "Undetermined",
        ],
        answer: 2,
        explanationAr: "المجموع يحكم لا عدد الحواف.",
        explanationEn: "Total governs, not edge count.",
      },
      {
        questionAr: "رسم متصل فيه 4 رؤوس فردية الدرجة. مسار أويلر؟",
        questionEn: "Connected graph with 4 odd-degree vertices. Euler path?",
        optionsAr: [
          "يوجد دائمًا",
          "دورة أويلر توجد",
          "يوجد إن كان ثنائيًا",
          "لا يوجد",
        ],
        optionsEn: [
          "Always exists",
          "Euler circuit exists",
          "Exists if bipartite",
          "Does not exist",
        ],
        answer: 3,
        explanationAr: "يلزم صفر أو اثنان فقط من الفردية.",
        explanationEn: "Exactly zero or two odds are required.",
      },
      {
        questionAr: "أقصر جولة تزور كل مدينة مرة وتعود مسألة؟",
        questionEn: "Shortest tour visiting each city once and returning is?",
        optionsAr: [
          "البائع المتجول NP-صعبة",
          "أويلر سهلة بالدرجات",
          "BFS طبقي",
          "شجرة ممتدة دنيا",
        ],
        optionsEn: [
          "Traveling salesman, NP-hard",
          "Euler, easy by degrees",
          "Layered BFS",
          "Minimum spanning tree",
        ],
        answer: 0,
        explanationAr: "دورة هاميلتونية دنيا، لا فحص بسيط ولا حل سريع عام.",
        explanationEn:
          "Minimum Hamiltonian cycle; no simple check or general fast solution.",
      },
    ],
  },
];
