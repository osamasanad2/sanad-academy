import type { CourseLesson } from "@/data/course-types";

export const aiUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "depth-first-search-variants",
    titleAr:
      "البحث بالعمق أولًا (Depth-First Search): مكدس (Stack) وذاكرة خطية ومتغيرات: محدود العمق والتعمق التكراري",
    titleEn:
      "Depth-first search: a stack, linear memory, and variants—depth-limited and iterative deepening",
    summaryAr:
      "DFS يغوص في فرع حتى نهايته بمكدس LIFO وذاكرة O(bd) فقط، لكنه قد يضيع في فرع لانهائي ولا يضمن الأمثلية. تتعلم محدود العمق والتعمق التكراري الذي يجمع ذاكرة DFS وضمان BFS.",
    summaryEn:
      "DFS dives down one branch to its end with a LIFO stack and only O(bd) memory, but can get lost in an infinite branch and guarantees no optimality. You learn depth-limited search and iterative deepening combining DFS memory with BFS guarantees.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "الدرس السابق: BFS وضماناته وثمن ذاكرته.",
      "Python: قوائم كمكدس.",
    ],
    prerequisitesEn: [
      "Previous lesson: BFS guarantees and memory price.",
      "Python: lists as stacks.",
    ],
    objectivesAr: [
      "تنفيذ DFS تكراريًا وبمكدس صريح.",
      "مقارنة ضمانات DFS وBFS كمالًا وأمثلية وذاكرة.",
      "تطبيق بحث محدود العمق بحد مبرر.",
      "شرح التعمق التكراري ولماذا تكراره رخيص.",
      "اختيار DFS لمسائل الحلول العميقة والذاكرة الضيقة.",
    ],
    objectivesEn: [
      "Implement DFS recursively and with an explicit stack.",
      "Compare DFS and BFS guarantees: completeness, optimality, memory.",
      "Apply depth-limited search with a justified limit.",
      "Explain iterative deepening and why its repetition is cheap.",
      "Choose DFS for deep-solution, tight-memory problems.",
    ],
    explanationAr: [
      "لماذا نغوص؟ لأن ذاكرة BFS تنفجر، بينما الغوص يحتفظ بمسار واحد فقط. DFS بمكدس (Stack) آخر داخل أول خارج LIFO: اختر خلفًا واغص فيه حتى طريق مسدود ثم تراجع (Backtrack).",
      "الثمن: غير كامل في فضاء لانهائي أو حلقات بلا مجموعة مزارة، وغير أمثل أبدًا لأنه قد يجد حلًا عميقًا غاليًا أولًا. لكنه ممتاز حين الحلول عميقة وكثيرة والذاكرة ضيقة، كألغاز ومتاهات وجدولة بقيود.",
      "محدود العمق (Depth-Limited) يضع سقفًا l يمنع الضياع، لكن حدًا أصغر من عمق الحل يعني فشلًا. التعمق التكراري (Iterative Deepening) يجرب l=0,1,2,... فيجمع كمال BFS وأمثلية خطواته وذاكرة DFS الخطية.",
      "اعتراض شائع: ألا نهدر بتكرار الطبقات العليا؟ لا: أغلب العقد في الطبقة الأخيرة، فالتكرار يضيف نسبة صغيرة فقط مقابل ذاكرة خطية. لهذا هو الخيار الافتراضي في بحث غير موزون عميق.",
    ],
    explanationEn: [
      "Why dive? Because BFS memory explodes, while diving keeps only one path. DFS uses a LIFO stack: pick a successor, dive to a dead end, then backtrack.",
      "The price: incomplete in infinite spaces or cycles without a visited set, and never optimal since it may find a deep expensive solution first. But it excels when solutions are deep and many and memory is tight: puzzles, mazes, constraint scheduling.",
      "Depth-limited search sets a ceiling l preventing getting lost, but a limit below solution depth means failure. Iterative deepening tries l=0,1,2,..., combining BFS completeness and step-optimality with DFS linear memory.",
      "Common objection: is repeating upper layers wasteful? No: most nodes are in the last layer, so repetition adds only a small percentage for linear memory. Hence it is the default for deep unweighted search.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — DFS على نفس الرسم",
          en: "Start here: easy example first—DFS on the same graph",
        },
        paragraphs: {
          ar: [
            "نفس رسم درس BFS لكن ترتيب زيارة مختلف تمامًا: غوص قبل إخوة. قارن الترتيبين وتأمل ذاكرة كل منهما.",
            "عكس ترتيب الخلفاء عند الدفع يحافظ على ترتيب الزيارة الطبيعي.",
          ],
          en: [
            "Same graph as the BFS lesson but a completely different visit order: dive before siblings. Compare orders and each one's memory.",
            "Reversing successors when pushing preserves natural visit order.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'graph = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"],\n         "D": [], "E": ["F"], "F": []}\n\ndef dfs(start, goal):\n    stack = [start]; seen = set(); order = []\n    while stack:\n        n = stack.pop()\n        if n in seen: continue\n        seen.add(n); order.append(n)\n        if n == goal: break\n        stack.extend(reversed(graph[n]))\n    return order\n\nprint("DFS order:", dfs("A", "F"))',
          explanation: {
            ar: "(1-2) الرسم نفسه. (4) دالة البحث. (5) مكدس يبدأ بالبداية ومجموعة مزارة وترتيب. (6-7) إخراج الأحدث من المكدس. (8) تخطي المزار. (9) تعليم وتسجيل. (10) توقف عند الهدف. (11) دفع الخلفاء معكوسين ليخرج الأول أولًا. (14) طباعة الترتيب: غوص A-B-D ثم تراجع إلى E ثم F.",
            en: "(1-2) Same graph. (4) Search function. (5) Stack seeded with start, visited, order. (6-7) Pop newest from stack. (8) Skip visited. (9) Mark and record. (10) Stop at goal. (11) Push successors reversed so first pops first. (14) Print order: dive A-B-D, backtrack to E, then F.",
          },
          expectedOutput: "DFS order: ['A', 'B', 'D', 'E', 'F']",
        },
      },
      {
        title: {
          ar: "التعمق التكراري: ضمان BFS بذاكرة DFS",
          en: "Iterative deepening: BFS guarantees with DFS memory",
        },
        paragraphs: {
          ar: [
            "نعيد DFS محدود العمق بحدود متزايدة. أول حد يجد الحل هو عمقه الأدنى، فالحل أمثل خطوات كـBFS، والذاكرة مسار واحد فقط.",
            "في شجرة تفرع 10 وعمق 5 التكرار يضيف نحو 11% عقدًا فقط.",
          ],
          en: [
            "Repeat depth-limited DFS with increasing limits. The first limit finding a solution is its minimum depth, so the solution is step-optimal like BFS, with one-path memory.",
            "In a branching-10 depth-5 tree, repetition adds only about 11% nodes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'graph = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"],\n         "D": [], "E": ["F"], "F": []}\n\ndef dls(node, goal, limit, path):\n    if node == goal: return path\n    if limit == 0: return None\n    for nxt in graph[node]:\n        found = dls(nxt, goal, limit - 1, path + [nxt])\n        if found: return found\n    return None\n\nfor limit in range(6):\n    result = dls("A", "F", limit, ["A"])\n    print("limit", limit, "->", result)\n    if result: break',
          explanation: {
            ar: "(1-2) الرسم. (4) بحث محدود العمق تكراري. (5) هدف؟ أعد المسار. (6) نفد الحد؟ فشل. (7-9) جرّب كل خلف بحد أنقص. (10) لا حل في هذا الحد. (12-15) حدود متزايدة حتى أول نجاح عند حد 2 وهو عمق الحل الأمثل.",
            en: "(1-2) Graph. (4) Recursive depth-limited search. (5) Goal? Return path. (6) Limit exhausted? Fail. (7-9) Try each successor with limit-1. (10) No solution within limit. (12-15) Increasing limits until first success at limit 2, the optimal solution depth.",
          },
          expectedOutput:
            "limit 0 -> None\nlimit 1 -> None\nlimit 2 -> ['A', 'C', 'F']",
        },
        table: {
          title: {
            ar: "جدول قرار: BFS أم DFS أم تعمق تكراري؟",
            en: "Decision table: BFS, DFS, or iterative deepening?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["أقرب حل وذاكرة واسعة", "BFS", "أمثل خطوات مباشرة"],
              cellsEn: [
                "Nearest solution, ample memory",
                "BFS",
                "Step-optimal directly",
              ],
            },
            {
              cellsAr: [
                "حلول عميقة كثيرة وذاكرة ضيقة",
                "DFS",
                "يصل لحل سريعًا بذاكرة خطية",
              ],
              cellsEn: [
                "Many deep solutions, tight memory",
                "DFS",
                "Reaches a solution fast, linear memory",
              ],
            },
            {
              cellsAr: [
                "أمثل خطوات وذاكرة ضيقة وعمق مجهول",
                "تعمق تكراري",
                "ضمان BFS وذاكرة DFS",
              ],
              cellsEn: [
                "Step-optimal, tight memory, unknown depth",
                "Iterative deepening",
                "BFS guarantee, DFS memory",
              ],
            },
            {
              cellsAr: [
                "فضاء لانهائي بلا حد عمق",
                "لا DFS وحده",
                "قد يضيع في فرع لا ينتهي",
              ],
              cellsEn: [
                "Infinite space, no depth limit",
                "Not plain DFS",
                "May get lost in an endless branch",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ترتيب الخلفاء في DFS قرار تصميمي",
            en: "Tip: successor order in DFS is a design decision",
          },
          body: {
            ar: "DFS يغوص في أول خلف؛ ترتيب واعد أولًا قد يجد الحل فورًا، وترتيب سيئ يضيع ساعات. رتّب بحكم المجال.",
            en: "DFS dives into the first successor; promising order may find the solution instantly, bad order wastes hours. Order by domain judgment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: DFS بلا مجموعة مزارة في رسم بحلقات",
          en: "Mistake: DFS without visited set in a cyclic graph",
        },
        body: {
          ar: "حلقة واحدة تعني دورانًا لا نهائيًا.",
          en: "One cycle means infinite looping.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار أول حل DFS أمثل",
          en: "Mistake: treating first DFS solution as optimal",
        },
        body: {
          ar: "قد يكون أعمق وأغلى حل في الفضاء.",
          en: "It may be the deepest, costliest solution in the space.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حد عمق اعتباطي صغير",
          en: "Mistake: arbitrary small depth limit",
        },
        body: {
          ar: "حد دون عمق الحل فشل مضمون مهما صح الكود.",
          en: "A limit below solution depth guarantees failure however correct the code.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: DFS تكراري بمسار",
          en: "Exercise: recursive DFS with path",
        },
        prompt: {
          ar: "اكتب DFS تكراريًا يعيد مسار A إلى F مع تجنب الحلقات بمجموعة مسار.",
          en: "Write recursive DFS returning the A-to-F path avoiding cycles with a path set.",
        },
        requirements: {
          ar: ["تراجع عند الطرق المسدودة."],
          en: ["Backtrack at dead ends."],
        },
        hint: {
          ar: "المسار الحالي مجموعة منع الحلقات.",
          en: "Current path is the cycle-prevention set.",
        },
        solution: {
          language: "python",
          code: 'graph = {"A":["B","C"],"B":["D","E"],"C":["F"],"D":[],"E":["F"],"F":[]}\ndef dfs(node, goal, path):\n    if node == goal: return path\n    for nxt in graph[node]:\n        if nxt not in path:\n            found = dfs(nxt, goal, path + [nxt])\n            if found: return found\n    return None\nprint(dfs("A", "F", ["A"]))',
          explanation: {
            ar: "يغوص A-B-D-E-F ويعيد أول مسار يجده.",
            en: "Dives A-B-D-E-F and returns the first path found.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كلفة التكرار",
          en: "Exercise: cost of repetition",
        },
        prompt: {
          ar: "احسب عقد BFS مقابل تعمق تكراري لتفرع 10 وعمق 5 وقارن النسبة.",
          en: "Compute BFS nodes vs iterative deepening for branching 10, depth 5, and compare ratio.",
        },
        requirements: {
          ar: ["مجموع هندسي للطبقات."],
          en: ["Geometric sum of layers."],
        },
        hint: {
          ar: "أغلب العقد في الطبقة الأخيرة.",
          en: "Most nodes are in the last layer.",
        },
        solution: {
          language: "python",
          code: "b, d = 10, 5\nbfs_nodes = sum(b**i for i in range(d + 1))\nids_nodes = sum((d + 1 - i) * b**i for i in range(d + 1))\nprint(bfs_nodes, ids_nodes, round(ids_nodes / bfs_nodes, 3))",
          explanation: {
            ar: "التكرار يضيف نسبة صغيرة مقابل ذاكرة خطية.",
            en: "Repetition adds a small ratio for linear memory.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DFS مكدس وغوص وتراجع وذاكرة خطية.",
      "غير أمثل، وغير كامل في فضاء لانهائي بلا حد.",
      "محدود العمق يمنع الضياع إن صح الحد.",
      "التعمق التكراري ضمان BFS بذاكرة DFS وتكرار رخيص.",
      "ترتيب الخلفاء يصنع سرعة DFS أو ضياعه.",
    ],
    takeawaysEn: [
      "DFS is stack, dive, backtrack, linear memory.",
      "Not optimal; incomplete in infinite space without a limit.",
      "Depth limit prevents getting lost if chosen right.",
      "Iterative deepening: BFS guarantee, DFS memory, cheap repetition.",
      "Successor order makes DFS fast or lost.",
    ],
    glossary: [
      {
        term: "Stack",
        definition: {
          ar: "مكدس آخر داخل أول خارج.",
          en: "Last in, first out.",
        },
      },
      {
        term: "Backtracking",
        definition: {
          ar: "تراجع: عودة من طريق مسدود لتجربة بديل.",
          en: "Returning from a dead end to try an alternative.",
        },
      },
      {
        term: "Depth-limited search",
        definition: {
          ar: "بحث محدود العمق بسقف l.",
          en: "Search with ceiling l.",
        },
      },
      {
        term: "Iterative deepening",
        definition: {
          ar: "تعمق تكراري بحدود متزايدة.",
          en: "Increasing depth limits.",
        },
      },
      {
        term: "LIFO",
        definition: {
          ar: "آخر داخل أول خارج.",
          en: "Last in, first out.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'graph = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"],\n         "D": [], "E": ["F"], "F": []}\n\ndef dfs(start, goal):\n    stack = [start]; seen = set(); order = []\n    while stack:\n        n = stack.pop()\n        if n in seen: continue\n        seen.add(n); order.append(n)\n        if n == goal: break\n        stack.extend(reversed(graph[n]))\n    return order\n\nprint("DFS order:", dfs("A", "F"))',
    quiz: [
      {
        questionAr: "DFS لم ينتهِ في رسم فيه حلقة وبلا مجموعة مزارة. التشخيص؟",
        questionEn:
          "DFS never ends in a cyclic graph without a visited set. Diagnosis?",
        optionsAr: [
          "يدور في الحلقة للأبد؛ يحتاج مزارة أو حد عمق",
          "المكدس صغير",
          "الهدف غير موجود حتمًا",
          "الرسم موزون",
        ],
        optionsEn: [
          "It loops forever in the cycle; needs visited set or depth limit",
          "Stack too small",
          "Goal certainly absent",
          "Graph is weighted",
        ],
        answer: 0,
        explanationAr: "الحلقات بلا ذاكرة دوران لا نهائي.",
        explanationEn: "Cycles without memory mean infinite looping.",
      },
      {
        questionAr: "وجد DFS حلًا بعمق 20 بينما يوجد حل بعمق 3. الحكم؟",
        questionEn:
          "DFS found a depth-20 solution while a depth-3 exists. Verdict?",
        optionsAr: [
          "خطأ برمجي حتمًا",
          "طبيعي: DFS غير أمثل ويغوص أولًا",
          "الحل العميق أرخص دائمًا",
          "BFS كان سيجده أعمق",
        ],
        optionsEn: [
          "Certainly a bug",
          "Normal: DFS is not optimal and dives first",
          "Deep solution always cheaper",
          "BFS would find it deeper",
        ],
        answer: 1,
        explanationAr: "الأمثلية ليست من ضمانات DFS.",
        explanationEn: "Optimality is not among DFS guarantees.",
      },
      {
        questionAr: "ذاكرة ضيقة وعمق حل مجهول ونريد أمثل خطوات. الاختيار؟",
        questionEn:
          "Tight memory, unknown solution depth, want step-optimal. Choice?",
        optionsAr: [
          "BFS بجبهة كاملة",
          "DFS بلا حد",
          "تعمق تكراري",
          "بحث عشوائي",
        ],
        optionsEn: [
          "BFS with full frontier",
          "Unbounded DFS",
          "Iterative deepening",
          "Random search",
        ],
        answer: 2,
        explanationAr: "يجمع الضمان والذاكرة الخطية.",
        explanationEn: "Combines guarantee with linear memory.",
      },
      {
        questionAr: "اعتراض: التعمق التكراري يعيد العمل. الرد الكمي؟",
        questionEn:
          "Objection: iterative deepening repeats work. Quantitative reply?",
        optionsAr: [
          "التكرار مجاني تمامًا",
          "لا تكرار أصلًا",
          "الذاكرة أهم دائمًا بلا حساب",
          "أغلب العقد في الطبقة الأخيرة فالتكرار نسبة صغيرة",
        ],
        optionsEn: [
          "Repetition is fully free",
          "No repetition at all",
          "Memory always matters without calculation",
          "Most nodes are in the last layer, so repetition is a small ratio",
        ],
        answer: 3,
        explanationAr: "المجموع الهندسي يهيمن عليه الحد الأخير.",
        explanationEn: "The geometric sum is dominated by its last term.",
      },
    ],
  },
  {
    slug: "uniform-cost-search",
    titleAr:
      "بحث التكلفة الموحدة (Uniform-Cost Search): طابور أولوية (Priority Queue) وأرخص مسار موزون مضمون",
    titleEn:
      "Uniform-cost search: a priority queue and a guaranteed cheapest weighted path",
    summaryAr:
      "حين تختلف تكاليف الخطوات يفشل BFS. UCS يوسّع دائمًا أرخص عقدة في الجبهة بطابور أولوية، فيضمن أرخص مسار على خريطة رومانيا الشهيرة: 418 لا 450 التي يختارها الجشع.",
    summaryEn:
      "When step costs differ, BFS fails. UCS always expands the cheapest frontier node with a priority queue, guaranteeing the cheapest path on the famous Romania map: 418, not the 450 greedy chooses.",
    duration: "75 دقيقة",
    source: "https://docs.python.org/3/library/heapq.html",
    prerequisitesAr: [
      "الدرسان السابقان: BFS وDFS وضماناتهما.",
      "Python: قواميس.",
    ],
    prerequisitesEn: [
      "Previous lessons: BFS and DFS guarantees.",
      "Python: dictionaries.",
    ],
    objectivesAr: [
      "تنفيذ UCS بطابور أولوية heapq وتتبع أفضل تكلفة.",
      "شرح لماذا أول إخراج للهدف هو الأمثل.",
      "التمييز بين اختبار هدف عند الإدخال وعند الإخراج.",
      "حساب مسار رومانيا الأمثل ومقارنته بالجشع.",
      "تحديد شروط الأمثلية: تكاليف موجبة.",
    ],
    objectivesEn: [
      "Implement UCS with a heapq priority queue and best-cost tracking.",
      "Explain why first goal extraction is optimal.",
      "Distinguish goal test at insertion vs extraction.",
      "Compute the optimal Romania path and compare with greedy.",
      "State optimality conditions: positive costs.",
    ],
    explanationAr: [
      "لماذا أرخص جبهة أولًا؟ لأن أي مسار بديل للهدف سيمر بعقدة جبهة تكلفتها الحالية أعلى أو تساوي، وبإضافة تكاليف موجبة لن يصبح أرخص. هذه حجة الأمثلية كاملة: أول مرة يخرج الهدف من طابور الأولوية تكون تكلفته هي الأدنى الممكنة.",
      "UCS هو BFS معمّم: بدل ترتيب الجبهة بالعمق نرتبها بتكلفة المسار g(n). إن تساوت كل التكاليف عاد BFS حرفيًا. طابور الأولوية (Priority Queue) بهيكل heap يعطي الأرخص بسرعة لوغاريتمية.",
      "فخ تنفيذي: اختبار الهدف عند الإدخال لا الإخراج قد يعيد مسارًا غير أمثل، لأن مسارًا أرخص للهدف قد يكون ما زال في الجبهة. اختبر عند الإخراج دائمًا. وكذلك حدّث عقدة إن وجدت طريقًا أرخص إليها قبل إخراجها.",
      "الثمن: يستكشف كل العقد الأرخص من الحل الأمثل، فقد يكون بطيئًا بلا توجيه نحو الهدف. هذا العمى عن الاتجاه هو ما يعالجه A* بهيورستك في الدرس التالي.",
    ],
    explanationEn: [
      "Why cheapest frontier first? Because any alternative path to the goal passes through a frontier node whose current cost is higher or equal, and adding positive costs cannot make it cheaper. That is the whole optimality argument: the first time the goal leaves the priority queue, its cost is the minimum possible.",
      "UCS is generalized BFS: instead of ordering the frontier by depth, order by path cost g(n). If all costs are equal it becomes BFS literally. A priority queue via heap yields the cheapest in logarithmic time.",
      "Implementation trap: testing the goal at insertion instead of extraction can return a suboptimal path, because a cheaper path to the goal may still sit in the frontier. Always test at extraction. Likewise update a node if a cheaper route to it appears before extraction.",
      "The price: it explores every node cheaper than the optimal solution, so it can be slow with no guidance toward the goal. This direction blindness is what A* fixes with a heuristic next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أرخص طريق على خريطة",
          en: "Start here: easy example first—cheapest route on a map",
        },
        paragraphs: {
          ar: [
            "من Arad إلى Bucharest بطرق موزونة. شغّل وتأمل: المسار الأمثل 418 عبر Rimnicu وPitesti، لا عبر Fagaras الأقصر خطوات.",
            "غيّر تكلفة Pitesti-Bucharest إلى 300 ولاحظ تبدل المسار.",
          ],
          en: [
            "From Arad to Bucharest on weighted roads. Run it: optimal is 418 via Rimnicu and Pitesti, not via Fagaras with fewer steps.",
            "Change Pitesti-Bucharest cost to 300 and watch the path switch.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\n\nroads = {"Arad": [("Sibiu", 140), ("Timisoara", 118)],\n         "Sibiu": [("Fagaras", 99), ("Rimnicu", 80)], "Timisoara": [],\n         "Fagaras": [("Bucharest", 211)], "Rimnicu": [("Pitesti", 97)],\n         "Pitesti": [("Bucharest", 101)], "Bucharest": []}\n\ndef ucs(start, goal):\n    pq = [(0, start)]; best = {start: 0}; parent = {start: None}\n    while pq:\n        g, n = heapq.heappop(pq)\n        if g > best.get(n, 1e18): continue\n        if n == goal: break\n        for m, c in roads[n]:\n            ng = g + c\n            if ng < best.get(m, 1e18):\n                best[m] = ng; parent[m] = n; heapq.heappush(pq, (ng, m))\n    path = []; n = goal\n    while n: path.append(n); n = parent[n]\n    return best[goal], path[::-1]\n\nprint("UCS:", ucs("Arad", "Bucharest"))',
          explanation: {
            ar: "(1) استيراد heap لطابور الأولوية. (3-6) خريطة موزونة: كل طريق بمدينة وتكلفة. (8) دالة البحث. (9) طابور يبدأ بتكلفة صفر وأفضل تكلفة معروفة وروابط أب. (10-11) إخراج الأرخص دائمًا. (12) تخطي نسخة قديمة أغلى. (13) هدف عند الإخراج: توقف أمثل. (14-17) توسيع الجيران وتحديث من وُجد أرخص ودفعه. (18-19) استعادة المسار. (20) إعادة التكلفة والمسار. (22) طباعة 418.",
            en: "(1) Import heap for priority queue. (3-6) Weighted map: each road with city and cost. (8) Search function. (9) Queue starting at cost zero, best-known costs, parents. (10-11) Always extract cheapest. (12) Skip stale costlier copy. (13) Goal at extraction: optimal stop. (14-17) Expand neighbors, update cheaper finds, push them. (18-19) Reconstruct path. (20) Return cost and path. (22) Print 418.",
          },
          expectedOutput:
            "UCS: (418, ['Arad', 'Sibiu', 'Rimnicu', 'Pitesti', 'Bucharest'])",
        },
      },
      {
        title: {
          ar: "لماذا لا يكفي اختبار الهدف عند الإدخال؟",
          en: "Why goal test at insertion is not enough",
        },
        paragraphs: {
          ar: [
            "قد يدخل الهدف الجبهة بتكلفة 450 عبر Fagaras بينما مسار 418 ما زال يتقدم عبر Rimnicu. التوقف عند الإدخال يعيد 450 الخاطئة. عند الإخراج فقط نضمن أن لا أرخص قادم.",
            "قاعدة عامة في بحث الأولوية: القرار عند الإخراج، لا عند الاكتشاف.",
          ],
          en: [
            "The goal may enter the frontier at cost 450 via Fagaras while the 418 path still advances via Rimnicu. Stopping at insertion returns the wrong 450. Only at extraction do we guarantee nothing cheaper is coming.",
            "General priority-search rule: decide at extraction, not discovery.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: BFS أم UCS؟",
            en: "Decision table: BFS or UCS?",
          },
          headers: {
            ar: ["التكاليف", "الاختيار", "لماذا"],
            en: ["Costs", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["كلها متساوية", "BFS", "أبسط وأسرع بلا heap"],
              cellsEn: ["All equal", "BFS", "Simpler and faster, no heap"],
            },
            {
              cellsAr: ["مختلفة موجبة", "UCS", "أمثل تكلفة مضمون"],
              cellsEn: ["Differing positive", "UCS", "Guaranteed cost-optimal"],
            },
            {
              cellsAr: [
                "فيها صفر أو سالبة",
                "لا UCS مباشرة",
                "حجة الأمثلية تنهار",
              ],
              cellsEn: [
                "Zero or negative present",
                "Not plain UCS",
                "Optimality argument collapses",
              ],
            },
            {
              cellsAr: [
                "موزونة مع هيورستك جيد",
                "A* الدرس التالي",
                "توجيه يقلل الاستكشاف",
              ],
              cellsEn: [
                "Weighted with good heuristic",
                "A* next lesson",
                "Guidance cuts exploration",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تكاليف سالبة تكسر الضمان",
            en: "Warning: negative costs break the guarantee",
          },
          body: {
            ar: "حجة UCS تعتمد أن المسار لا يرخص بالمضي قدمًا. تكلفة سالبة تعني أرخص قادم دائمًا؛ تحتاج خوارزميات أخرى كـBellman-Ford.",
            en: "UCS's argument relies on paths never getting cheaper by extending. Negative cost means cheaper may always come; you need other algorithms like Bellman-Ford.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار هدف عند الإدخال",
          en: "Mistake: goal test at insertion",
        },
        body: {
          ar: "يعيد أول مكتشف لا الأرخص.",
          en: "Returns first discovered, not cheapest.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدم تحديث طريق أرخص لعقدة في الجبهة",
          en: "Mistake: not updating a cheaper route to a frontier node",
        },
        body: {
          ar: "تبقى تكلفة قديمة غالية تقود لمسار خاطئ.",
          en: "Stale expensive cost leads to a wrong path.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: UCS بلا هيورستك في خريطة عملاقة",
          en: "Mistake: UCS without heuristic on a giant map",
        },
        body: {
          ar: "يستكشف كل الأرخص من الحل في كل الاتجاهات.",
          en: "Explores everything cheaper than the solution in all directions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تتبع الجبهة",
          en: "Exercise: trace the frontier",
        },
        prompt: {
          ar: "اطبع ترتيب إخراج العقد وتكلفتها في مثال رومانيا وفسّر لماذا خرجت Timisoara قبل Sibiu.",
          en: "Print extraction order with costs in the Romania example and explain why Timisoara left before Sibiu.",
        },
        requirements: {
          ar: ["تعليق يفسر الترتيب بالتكلفة."],
          en: ["Comment explaining order by cost."],
        },
        hint: {
          ar: "118 أصغر من 140 رغم أنها طريق مسدود.",
          en: "118 is smaller than 140 though a dead end.",
        },
        solution: {
          language: "python",
          code: 'import heapq\nroads = {"Arad":[("Sibiu",140),("Timisoara",118)],"Sibiu":[("Fagaras",99),("Rimnicu",80)],"Timisoara":[],"Fagaras":[("Bucharest",211)],"Rimnicu":[("Pitesti",97)],"Pitesti":[("Bucharest",101)],"Bucharest":[]}\npq=[(0,"Arad")]; best={"Arad":0}\nwhile pq:\n    g,n=heapq.heappop(pq)\n    if g>best.get(n,1e18): continue\n    print("expand",n,g)\n    for m,c in roads[n]:\n        if g+c<best.get(m,1e18):\n            best[m]=g+c; heapq.heappush(pq,(g+c,m))',
          explanation: {
            ar: "الترتيب تصاعدي بالتكلفة دائمًا.",
            en: "Order is always ascending by cost.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شبكة موزونة صغيرة",
          en: "Exercise: small weighted grid",
        },
        prompt: {
          ar: "خلايا بتكلفة دخول مختلفة: أوجد أرخص مسار من (0,0) إلى (1,2) بـUCS.",
          en: "Cells with differing entry costs: find cheapest path from (0,0) to (1,2) with UCS.",
        },
        requirements: {
          ar: ["تكلفة الخلية الهدف تدخل الحساب."],
          en: ["Goal cell cost counts."],
        },
        hint: {
          ar: "الخلفاء جيران وتكلفتهم قيمة الخلية.",
          en: "Successors are neighbors costing cell value.",
        },
        solution: {
          language: "python",
          code: 'import heapq\ncost = [[1, 9, 1], [1, 1, 1]]\npq = [(0, (0,0))]; best = {(0,0): 0}\nwhile pq:\n    g,(r,c) = heapq.heappop(pq)\n    if (r,c) == (1,2): print("cheapest", g); break\n    for dr,dc in [(1,0),(-1,0),(0,1),(0,-1)]:\n        n=(r+dr,c+dc)\n        if 0<=n[0]<2 and 0<=n[1]<3 and g+cost[n[0]][n[1]]<best.get(n,1e18):\n            best[n]=g+cost[n[0]][n[1]]; heapq.heappush(pq,(best[n],n))',
          explanation: {
            ar: "الالتفاف عبر الصف السفلي أرخص من عبور 9.",
            en: "Detouring via bottom row beats crossing the 9.",
          },
        },
      },
    ],
    takeawaysAr: [
      "UCS يوسع أرخص جبهة g(n) دائمًا.",
      "أول إخراج للهدف أمثل بتكاليف موجبة.",
      "اختبار الهدف عند الإخراج لا الإدخال.",
      "BFS حالة خاصة بتكاليف متساوية.",
      "عمى الاتجاه ثمنه استكشاف واسع يعالجه A*.",
    ],
    takeawaysEn: [
      "UCS always expands cheapest frontier g(n).",
      "First goal extraction is optimal with positive costs.",
      "Goal test at extraction, not insertion.",
      "BFS is the equal-cost special case.",
      "Direction blindness costs wide exploration; A* fixes it.",
    ],
    glossary: [
      {
        term: "Priority queue",
        definition: {
          ar: "طابور أولوية يخرج الأصغر أولًا.",
          en: "Extracts smallest first.",
        },
      },
      {
        term: "g(n)",
        definition: {
          ar: "تكلفة المسار من البداية إلى n.",
          en: "Path cost from start to n.",
        },
      },
      {
        term: "Heap",
        definition: {
          ar: "هيكل بيانات لطابور أولوية سريع.",
          en: "Data structure for fast priority queue.",
        },
      },
      {
        term: "Weighted graph",
        definition: {
          ar: "رسم موزون بتكاليف على الوصلات.",
          en: "Graph with costs on edges.",
        },
      },
      {
        term: "Stale entry",
        definition: {
          ar: "نسخة قديمة أغلى في الطابور تُتخطى.",
          en: "Old costlier queue copy to skip.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import heapq\n\nroads = {"Arad": [("Sibiu", 140), ("Timisoara", 118)],\n         "Sibiu": [("Fagaras", 99), ("Rimnicu", 80)], "Timisoara": [],\n         "Fagaras": [("Bucharest", 211)], "Rimnicu": [("Pitesti", 97)],\n         "Pitesti": [("Bucharest", 101)], "Bucharest": []}\n\ndef ucs(start, goal):\n    pq = [(0, start)]; best = {start: 0}; parent = {start: None}\n    while pq:\n        g, n = heapq.heappop(pq)\n        if g > best.get(n, 1e18): continue\n        if n == goal: break\n        for m, c in roads[n]:\n            ng = g + c\n            if ng < best.get(m, 1e18):\n                best[m] = ng; parent[m] = n; heapq.heappush(pq, (ng, m))\n    path = []; n = goal\n    while n: path.append(n); n = parent[n]\n    return best[goal], path[::-1]\n\nprint("UCS:", ucs("Arad", "Bucharest"))',
    quiz: [
      {
        questionAr:
          "دخل الهدف الجبهة بتكلفة 450 فتوقف المبرمج فورًا، بينما مسار 418 قادم. الخلل؟",
        questionEn:
          "Goal entered frontier at 450 and programmer stopped, while 418 path was coming. Flaw?",
        optionsAr: [
          "heap بطيء",
          "اختبار هدف عند الإدخال لا الإخراج",
          "تكاليف سالبة",
          "رسم غير موجه",
        ],
        optionsEn: [
          "Slow heap",
          "Goal test at insertion, not extraction",
          "Negative costs",
          "Undirected graph",
        ],
        answer: 1,
        explanationAr: "الأمثلية تُضمن عند الإخراج فقط.",
        explanationEn: "Optimality is guaranteed only at extraction.",
      },
      {
        questionAr:
          "لماذا خرجت Timisoara بتكلفة 118 قبل Sibiu ‏140 رغم أنها مسدودة؟",
        questionEn:
          "Why did Timisoara at 118 leave before Sibiu at 140 though a dead end?",
        optionsAr: [
          "يعرف أنها مسدودة",
          "خطأ في الخريطة",
          "UCS أعمى عن الاتجاه: يرتب بالتكلفة الماضية فقط",
          "هيورستك يوجهه",
        ],
        optionsEn: [
          "It knows it is a dead end",
          "Map error",
          "UCS is direction-blind: orders by past cost only",
          "A heuristic guides it",
        ],
        answer: 2,
        explanationAr: "لا معرفة بالمستقبل في UCS.",
        explanationEn: "No future knowledge in UCS.",
      },
      {
        questionAr: "تكاليف فيها -5 على وصلة. أثرها على UCS؟",
        questionEn: "Costs include -5 on an edge. Effect on UCS?",
        optionsAr: [
          "يتحسن الضمان",
          "لا أثر",
          "يصبح BFS",
          "تنهار حجة الأمثلية؛ قد يرخص المسار بالمضي",
        ],
        optionsEn: [
          "Guarantee improves",
          "No effect",
          "Becomes BFS",
          "Optimality argument collapses; extending may get cheaper",
        ],
        answer: 3,
        explanationAr: "الموجبية شرط الضمان.",
        explanationEn: "Positivity is the guarantee's condition.",
      },
      {
        questionAr: "كل التكاليف تساوي 1. ماذا يصبح UCS؟",
        questionEn: "All costs equal 1. What does UCS become?",
        optionsAr: ["BFS حرفيًا بترتيب عمق", "DFS", "Minimax", "بحث محلي"],
        optionsEn: [
          "BFS literally, ordered by depth",
          "DFS",
          "Minimax",
          "Local search",
        ],
        answer: 0,
        explanationAr: "g(n) تصبح العمق نفسه.",
        explanationEn: "g(n) becomes depth itself.",
      },
    ],
  },
  {
    slug: "greedy-best-first-astar",
    titleAr:
      "البحث الجشع (Greedy Best-First) وA*: هيورستك (Heuristic) يوجه البحث نحو الهدف بدل العمى",
    titleEn:
      "Greedy best-first search and A*: a heuristic guiding search toward the goal instead of blindness",
    summaryAr:
      "UCS أعمى يستكشف كل الاتجاهات. الهيورستك h(n) تقدير للمسافة المتبقية يوجه البحث: الجشع يتبع h وحده فيسرع وقد يخطئ (450)، وA* يجمع f=g+h فيسرع ويبقى أمثل إن كان h مقبولًا. تنفذ الاثنين على خريطة وشبكة.",
    summaryEn:
      "UCS is blind, exploring all directions. A heuristic h(n) estimating remaining distance guides search: greedy follows h alone—fast but may err (450)—while A* combines f=g+h, staying optimal if h is admissible. You implement both on a map and grid.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "الدرس السابق: UCS وg(n) وطابور الأولوية.",
      "Python: heapq.",
    ],
    prerequisitesEn: [
      "Previous lesson: UCS, g(n), priority queue.",
      "Python: heapq.",
    ],
    objectivesAr: [
      "تعريف الهيورستك h(n) وبناء أمثلة: خط مستقيم ومانهاتن.",
      "تنفيذ البحث الجشع وتفسير خطئه 450 مقابل 418.",
      "تنفيذ A* بـf=g+h على شبكة بجدران.",
      "مقارنة UCS والجشع وA* عقدًا موسعة وأمثلية.",
      "اختيار هيورستك مناسب لطبيعة الحركة في المسألة.",
    ],
    objectivesEn: [
      "Define heuristic h(n) and build examples: straight-line and Manhattan.",
      "Implement greedy search and explain its 450 vs 418 error.",
      "Implement A* with f=g+h on a walled grid.",
      "Compare UCS, greedy, and A* on expanded nodes and optimality.",
      "Choose a heuristic matching the problem's movement model.",
    ],
    explanationAr: [
      "لماذا توجيه؟ UCS يوسع Timisoara المسدودة لأنها رخيصة ماضيًا، بلا أي حس بالمستقبل. الهيورستك (Heuristic) h(n) تقدير متفائل عادة لتكلفة الوصول من n إلى الهدف: مسافة خط مستقيم على خريطة، أو مانهاتن |dx|+|dy| على شبكة أربعية الاتجاهات.",
      "البحث الجشع (Greedy Best-First) يرتب الجبهة بـh وحده: اندفاع نحو الهدف. على رومانيا يختار Sibiu ثم Fagaras ثم Bucharest بتكلفة 450، بينما الأمثل 418. سريع لكنه غير أمثل وغير كامل بلا ذاكرة مزارة، لأنه يتجاهل ما دُفع فعلًا.",
      "A* يجمع الماضي والمستقبل: f(n)=g(n)+h(n) تقدير تكلفة أفضل مسار يمر بـn. يوسع أصغر f دائمًا. إن كان h مقبولًا (لا يبالغ أبدًا) فـA* أمثل وكامل، ويوسع عقدًا أقل من UCS عادة لأنه يتجنب الاتجاهات الواعدة كذبًا.",
      "جودة h تصنع السرعة: h=0 يعيد UCS، وh دقيق تمامًا يذهب للهدف مباشرة. فن تصميم h وقبوله واتساقه موضوع الدرس التالي كاملًا.",
    ],
    explanationEn: [
      "Why guidance? UCS expands dead-end Timisoara because it is cheap in the past, with no sense of future. A heuristic h(n) is a usually optimistic estimate of cost from n to goal: straight-line distance on a map, or Manhattan |dx|+|dy| on a four-direction grid.",
      "Greedy best-first orders the frontier by h alone: a rush toward the goal. On Romania it picks Sibiu, Fagaras, Bucharest at cost 450, while optimal is 418. Fast but neither optimal nor complete without visited memory, because it ignores what was actually paid.",
      "A* combines past and future: f(n)=g(n)+h(n) estimates the best path through n. It always expands smallest f. If h is admissible (never overestimates), A* is optimal and complete, expanding fewer nodes than UCS by avoiding falsely promising directions.",
      "h quality makes speed: h=0 returns UCS; perfectly accurate h goes straight to the goal. Designing h, admissibility, and consistency is the whole next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — الجشع يخطئ بسرعة",
          en: "Start here: easy example first—greedy errs fast",
        },
        paragraphs: {
          ar: [
            "نفس خريطة رومانيا مع هيورستك خط مستقيم إلى Bucharest. الجشع يندفع عبر Fagaras فيصل 450. قارن بـ418 الأمثل من درس UCS.",
            "السرعة بلا أمثلية صفقة قد تقبلها أحيانًا بوعي.",
          ],
          en: [
            "Same Romania map with straight-line heuristic to Bucharest. Greedy rushes via Fagaras arriving at 450. Compare with the 418 optimum from the UCS lesson.",
            "Speed without optimality is a deal you may sometimes accept knowingly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\n\nroads = {"Arad": [("Sibiu", 140), ("Timisoara", 118)],\n         "Sibiu": [("Fagaras", 99), ("Rimnicu", 80)], "Timisoara": [],\n         "Fagaras": [("Bucharest", 211)], "Rimnicu": [("Pitesti", 97)],\n         "Pitesti": [("Bucharest", 101)], "Bucharest": []}\nh = {"Arad": 366, "Sibiu": 253, "Timisoara": 329, "Fagaras": 176,\n     "Rimnicu": 193, "Pitesti": 100, "Bucharest": 0}\n\ndef greedy(start, goal):\n    pq = [(h[start], start)]; seen = {start}; order = []\n    while pq:\n        _, n = heapq.heappop(pq); order.append(n)\n        if n == goal: break\n        for m, c in roads[n]:\n            if m not in seen:\n                seen.add(m); heapq.heappush(pq, (h[m], m))\n    return order\n\nprint("Greedy order:", greedy("Arad", "Bucharest"))\nprint("Greedy cost:", 140 + 99 + 211, "vs optimal 418")',
          explanation: {
            ar: "(1) heap. (3-6) الخريطة. (7-8) هيورستك خط مستقيم لكل مدينة. (10) دالة الجشع. (11) طابور مرتب بـh وحده. (12-14) إخراج أصغر h وتسجيله وتوقف عند الهدف. (15-17) دفع الجيران الجدد بقيمة h. (18) إعادة ترتيب الزيارة. (20-21) طباعة الترتيب والتكلفة 450 مقابل الأمثل.",
            en: "(1) Heap. (3-6) Map. (7-8) Straight-line heuristic per city. (10) Greedy function. (11) Queue ordered by h alone. (12-14) Extract smallest h, record, stop at goal. (15-17) Push new neighbors by h. (18) Return visit order. (20-21) Print order and 450 cost vs optimal.",
          },
          expectedOutput:
            "Greedy order: ['Arad', 'Sibiu', 'Fagaras', 'Bucharest']\nGreedy cost: 450 vs optimal 418",
        },
      },
      {
        title: {
          ar: "A* على شبكة بجدران: f=g+h عمليًا",
          en: "A* on a walled grid: f=g+h in practice",
        },
        paragraphs: {
          ar: [
            "شبكة 5×5 بجدران وهيورستك مانهاتن. A* يجد مسارًا أمثل بتكلفة 8 موسعًا 17 عقدة، متجنبًا جيوبًا مسدودة كان UCS سيستكشفها كلها.",
            "غيّر جدارًا ولاحظ تغير المسار والعقد الموسعة.",
          ],
          en: [
            "A 5x5 walled grid with Manhattan heuristic. A* finds an optimal path of cost 8 expanding 17 nodes, avoiding dead pockets UCS would fully explore.",
            "Move a wall and watch path and expanded nodes change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\n\ngrid = ["S....", ".##.#", "....#", "##...", "....G"]\nR, C = len(grid), len(grid[0])\nstart, goal = (0, 0), (R - 1, C - 1)\nh = lambda p: abs(p[0] - goal[0]) + abs(p[1] - goal[1])\npq = [(h(start), 0, start)]; best = {start: 0}; parent = {start: None}\nexpanded = 0\nwhile pq:\n    f, g, p = heapq.heappop(pq)\n    if g > best.get(p, 1e18): continue\n    expanded += 1\n    if p == goal: break\n    for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:\n        q = (p[0] + dr, p[1] + dc)\n        if 0 <= q[0] < R and 0 <= q[1] < C and grid[q[0]][q[1]] != "#":\n            ng = g + 1\n            if ng < best.get(q, 1e18):\n                best[q] = ng; parent[q] = p\n                heapq.heappush(pq, (ng + h(q), ng, q))\npath = []; p = goal\nwhile p: path.append(p); p = parent[p]\nprint("A* cost:", best[goal], "expanded:", expanded)\nprint("A* path:", path[::-1])',
          explanation: {
            ar: "(1) heap. (3) شبكة بجدران #. (4-5) أبعاد وبداية وهدف. (6) هيورستك مانهاتن. (7) طابور مرتب بـf=g+h. (8-10) إخراج أصغر f وتخطي القديم. (11-12) عدّ الموسعة وتوقف عند الهدف. (13-18) جيران صالحون بتكلفة +1 يدخلون بـf جديد إن تحسنوا. (19-20) استعادة المسار. (21-22) طباعة تكلفة 8 و17 موسعة والمسار.",
            en: "(1) Heap. (3) Grid with # walls. (4-5) Dimensions, start, goal. (6) Manhattan heuristic. (7) Queue ordered by f=g+h. (8-10) Extract smallest f, skip stale. (11-12) Count expanded, stop at goal. (13-18) Valid neighbors at +1 enter with new f if improved. (19-20) Reconstruct path. (21-22) Print cost 8, 17 expanded, path.",
          },
          expectedOutput:
            "A* cost: 8 expanded: 17\nA* path: [(0, 0), (0, 1), (0, 2), (0, 3), (1, 3), (2, 3), (3, 3), (3, 4), (4, 4)]",
        },
        table: {
          title: {
            ar: "جدول قرار: UCS أم جشع أم A*؟",
            en: "Decision table: UCS, greedy, or A*?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "المفاضلة"],
            en: ["Need", "Choice", "Trade-off"],
          },
          rows: [
            {
              cellsAr: ["أمثل مضمون بلا هيورستك", "UCS", "بطيء أعمى لكن مضمون"],
              cellsEn: [
                "Guaranteed optimal, no heuristic",
                "UCS",
                "Slow and blind but guaranteed",
              ],
            },
            {
              cellsAr: [
                "سرعة قصوى وتسامح مع خطأ",
                "جشع",
                "قد يعيد 450 بدل 418",
              ],
              cellsEn: [
                "Max speed, error tolerated",
                "Greedy",
                "May return 450 instead of 418",
              ],
            },
            {
              cellsAr: [
                "أمثل وسرعة مع h مقبول",
                "A*",
                "الأفضل غالبًا إن وجد h جيد",
              ],
              cellsEn: [
                "Optimal and fast with admissible h",
                "A*",
                "Usually best if good h exists",
              ],
            },
            {
              cellsAr: ["ذاكرة ضيقة جدًا", "IDA* لاحقًا", "تعمق تكراري بعتبة f"],
              cellsEn: [
                "Very tight memory",
                "IDA* later",
                "Iterative deepening on f threshold",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: h يجب أن يناسب حركة المسألة",
            en: "Tip: h must match the problem's movement",
          },
          body: {
            ar: "مانهاتن لحركة أربعية، وقطري لحركة ثمانية، وخط مستقيم لطرق. هيورستك من عالم آخر قد يبالغ فيكسر الأمثلية.",
            en: "Manhattan for four-direction, diagonal for eight, straight-line for roads. A heuristic from another world may overestimate and break optimality.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جشع يقدَّم بوصفه أمثل",
          en: "Mistake: presenting greedy as optimal",
        },
        body: {
          ar: "450 مقابل 418 دليل دائم؛ الجشع سرعة لا ضمان.",
          en: "450 vs 418 is permanent proof; greedy is speed, not guarantee.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: h يبالغ في التقدير مع A*",
          en: "Mistake: overestimating h with A*",
        },
        body: {
          ar: "يكسر قبول الهيورستك فتضيع الأمثلية.",
          en: "Breaks admissibility, losing optimality.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان g في ترتيب A*",
          en: "Mistake: forgetting g in A* ordering",
        },
        body: {
          ar: "يصبح جشعًا متنكرًا بلا ضمان.",
          en: "Becomes disguised greedy with no guarantee.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قارن العقد الموسعة",
          en: "Exercise: compare expanded nodes",
        },
        prompt: {
          ar: "شغّل UCS وA* على شبكة المثال واطبع عقد كل منهما الموسعة وقارن.",
          en: "Run UCS and A* on the example grid, print each one's expanded nodes, and compare.",
        },
        requirements: {
          ar: ["نفس الشبكة والهدف للعدل."],
          en: ["Same grid and goal for fairness."],
        },
        hint: {
          ar: "UCS هو A* بـh=0.",
          en: "UCS is A* with h=0.",
        },
        solution: {
          language: "python",
          code: 'import heapq\ngrid=["S....",".##.#","....#","##...","....G"]\ndef search(use_h):\n    goal=(4,4); h=lambda p: abs(p[0]-4)+abs(p[1]-4) if use_h else 0\n    pq=[(h((0,0)),0,(0,0))]; best={(0,0):0}; exp=0\n    while pq:\n        f,g,p=heapq.heappop(pq)\n        if g>best.get(p,1e18): continue\n        exp+=1\n        if p==goal: return g,exp\n        for dr,dc in [(1,0),(-1,0),(0,1),(0,-1)]:\n            q=(p[0]+dr,p[1]+dc)\n            if 0<=q[0]<5 and 0<=q[1]<5 and grid[q[0]][q[1]]!="#" and g+1<best.get(q,1e18):\n                best[q]=g+1; heapq.heappush(pq,(g+1+h(q),g+1,q))\nprint("UCS",search(False),"A*",search(True))',
          explanation: {
            ar: "نفس التكلفة الأمثل بعقد موسعة أقل مع h.",
            en: "Same optimal cost with fewer expansions using h.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هيورستك قطري",
          en: "Exercise: diagonal heuristic",
        },
        prompt: {
          ar: "حركة ثمانية بتكلفة قطرية جذر 2: اكتب h مناسبًا وبرر عدم مبالغته.",
          en: "Eight-direction movement with diagonal cost sqrt(2): write a suitable h and justify no overestimate.",
        },
        requirements: {
          ar: ["h لا يتجاوز التكلفة الحقيقية أبدًا."],
          en: ["h never exceeds true cost."],
        },
        hint: {
          ar: "فكّر في أرخص طريق بلا جدران.",
          en: "Think of cheapest wall-free route.",
        },
        solution: {
          language: "python",
          code: "import math\ndef h(p, goal):\n    dx, dy = abs(p[0]-goal[0]), abs(p[1]-goal[1])\n    return max(dx, dy) + (math.sqrt(2)-1) * min(dx, dy)\nprint(round(h((0,0),(4,4)), 3))",
          explanation: {
            ar: "أرخص مسار بلا جدران حد أدنى لا يُتجاوز.",
            en: "Cheapest wall-free path is a lower bound never exceeded.",
          },
        },
      },
    ],
    takeawaysAr: [
      "h(n) تقدير متبقٍ يوجه البحث نحو الهدف.",
      "الجشع h وحده: سريع غير أمثل، 450 شاهدًا.",
      "A* بـf=g+h أمثل إن كان h مقبولًا.",
      "h=0 يعيد UCS ودقة h تصنع السرعة.",
      "طابِق h مع نموذج حركة المسألة.",
    ],
    takeawaysEn: [
      "h(n) estimates the remainder, guiding search to the goal.",
      "Greedy is h alone: fast, not optimal—450 is witness.",
      "A* with f=g+h is optimal if h is admissible.",
      "h=0 returns UCS; h accuracy makes speed.",
      "Match h to the problem's movement model.",
    ],
    glossary: [
      {
        term: "Heuristic",
        definition: {
          ar: "هيورستك: تقدير تكلفة متبقية للهدف.",
          en: "Estimate of remaining cost to goal.",
        },
      },
      {
        term: "Greedy best-first",
        definition: {
          ar: "بحث جشع يرتب بـh وحده.",
          en: "Orders frontier by h alone.",
        },
      },
      {
        term: "f(n)=g(n)+h(n)",
        definition: {
          ar: "تقدير أفضل مسار يمر بـn.",
          en: "Estimated best path through n.",
        },
      },
      {
        term: "Manhattan distance",
        definition: {
          ar: "مسافة مانهاتن |dx|+|dy|.",
          en: "|dx|+|dy| distance.",
        },
      },
      {
        term: "Admissible",
        definition: {
          ar: "مقبول: لا يبالغ أبدًا في التقدير.",
          en: "Never overestimates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import heapq\n\nroads = {"Arad": [("Sibiu", 140), ("Timisoara", 118)],\n         "Sibiu": [("Fagaras", 99), ("Rimnicu", 80)], "Timisoara": [],\n         "Fagaras": [("Bucharest", 211)], "Rimnicu": [("Pitesti", 97)],\n         "Pitesti": [("Bucharest", 101)], "Bucharest": []}\nh = {"Arad": 366, "Sibiu": 253, "Timisoara": 329, "Fagaras": 176,\n     "Rimnicu": 193, "Pitesti": 100, "Bucharest": 0}\n\ndef greedy(start, goal):\n    pq = [(h[start], start)]; seen = {start}; order = []\n    while pq:\n        _, n = heapq.heappop(pq); order.append(n)\n        if n == goal: break\n        for m, c in roads[n]:\n            if m not in seen:\n                seen.add(m); heapq.heappush(pq, (h[m], m))\n    return order\n\nprint("Greedy order:", greedy("Arad", "Bucharest"))\nprint("Greedy cost:", 140 + 99 + 211, "vs optimal 418")',
    quiz: [
      {
        questionAr: "جشع أعاد 450 والأمثل 418. السبب الجوهري؟",
        questionEn: "Greedy returned 450, optimal 418. Root cause?",
        optionsAr: [
          "هيورستك خاطئ حسابيًا",
          "heap معطوب",
          "يتجاهل g المدفوع ويندفع بـh وحده",
          "خريطة ناقصة",
        ],
        optionsEn: [
          "Heuristic miscalculated",
          "Broken heap",
          "It ignores paid g and rushes by h alone",
          "Incomplete map",
        ],
        answer: 2,
        explanationAr: "إهمال الماضي يكسر الأمثلية.",
        explanationEn: "Ignoring the past breaks optimality.",
      },
      {
        questionAr: "A* بـh=0 في كل مكان. ماذا يصبح؟",
        questionEn: "A* with h=0 everywhere becomes what?",
        optionsAr: ["جشعًا", "DFS", "BFS دائمًا", "UCS حرفيًا"],
        optionsEn: ["Greedy", "DFS", "Always BFS", "UCS literally"],
        answer: 3,
        explanationAr: "f تصبح g وحدها.",
        explanationEn: "f becomes g alone.",
      },
      {
        questionAr: "شبكة حركة قطرية واستخدمت مانهاتن هيورستكًا. الخطر؟",
        questionEn: "Diagonal-movement grid using Manhattan heuristic. Danger?",
        optionsAr: [
          "مانهاتن يبالغ فوق التكلفة القطرية الحقيقية فيكسر القبول",
          "يبطأ فقط",
          "لا خطر",
          "يصبح جشعًا",
        ],
        optionsEn: [
          "Manhattan overestimates true diagonal cost, breaking admissibility",
          "Only slows",
          "No danger",
          "Becomes greedy",
        ],
        answer: 0,
        explanationAr: "h أكبر من الحقيقة يضيع ضمان A*.",
        explanationEn: "h above truth loses A* guarantee.",
      },
      {
        questionAr: "h دقيق تمامًا لكل عقدة. سلوك A*؟",
        questionEn: "Perfectly accurate h for every node. A* behavior?",
        optionsAr: [
          "يستكشف كل شيء",
          "يذهب للهدف مباشرة تقريبًا بلا استكشاف زائد",
          "يفشل",
          "يصبح DFS",
        ],
        optionsEn: [
          "Explores everything",
          "Goes almost straight to goal with no excess exploration",
          "Fails",
          "Becomes DFS",
        ],
        answer: 1,
        explanationAr: "دقة h هي سرعة A*.",
        explanationEn: "h accuracy is A* speed.",
      },
    ],
  },
];
