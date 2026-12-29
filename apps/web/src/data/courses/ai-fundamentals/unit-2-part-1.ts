import type { CourseLesson } from "@/data/course-types";

export const aiUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "heuristics-admissibility-consistency",
    titleAr:
      "تصميم الهيورستك (Heuristic Design): قبول (Admissibility) واتساق (Consistency) وA* موزون وثنائي الاتجاه",
    titleEn:
      "Heuristic design: admissibility, consistency, weighted A*, and bidirectional search",
    summaryAr:
      "متى يبقى A* أمثل؟ هيورستك مقبول لا يبالغ، ومتسق لا يقفز. تصمم هيورستك من مسألة مسترخاة، وتقارن هيمنة هيورستكين، وتستخدم A* موزونًا لمفاضلة سرعة بخطأ محدود، وبحثًا ثنائي الاتجاه يلتقي في المنتصف.",
    summaryEn:
      "When does A* stay optimal? An admissible heuristic never overestimates; a consistent one never jumps. You design heuristics from relaxed problems, compare dominance, use weighted A* trading bounded error for speed, and bidirectional search meeting in the middle.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: ["الدرس السابق: جشع وA* وf=g+h.", "Python: heapq ودوال."],
    prerequisitesEn: [
      "Previous lesson: greedy, A*, f=g+h.",
      "Python: heapq and functions.",
    ],
    objectivesAr: [
      "تعريف القبول والاتساق والفرق بينهما بمثال عددي.",
      "اشتقاق هيورستك من مسألة مسترخاة بحذف قيود.",
      "مقارنة هيورستكين بالهيمنة واختيار الأقوى المقبول.",
      "تطبيق A* موزون وحساب حد خطئه.",
      "شرح البحث ثنائي الاتجاه وشرط توقفه الصحيح.",
    ],
    objectivesEn: [
      "Define admissibility and consistency and their difference numerically.",
      "Derive a heuristic from a relaxed problem by dropping constraints.",
      "Compare two heuristics by dominance and choose the stronger admissible one.",
      "Apply weighted A* and compute its error bound.",
      "Explain bidirectional search and its correct stopping condition.",
    ],
    explanationAr: [
      "لماذا شرط على h؟ لأن A* يثق بتقديره: إن بالغ h في عقدة على المسار الأمثل بدت غالية فاختار مسارًا أسوأ. المقبول (Admissible) h(n) لا يتجاوز التكلفة الحقيقية المتبقية أبدًا، فيبقى الأمثل جذابًا دائمًا ويثبت أن A* أمثل.",
      "المتسق (Consistent) أقوى: h(n) ≤ c(n,a,n') + h(n') لكل خطوة، أي لا يقفز التقدير أكثر من تكلفة الخطوة. كل متسق مقبول، والعكس غير صحيح. الاتساق يضمن أن أول إخراج لأي عقدة هو بأرخص g فلا إعادة فتح، وهو ما تعتمد عليه تنفيذات الرسم السريعة.",
      "من أين يأتي h جيد؟ من مسألة مسترخاة (Relaxed Problem): احذف قيودًا فتصبح المسألة أسهل وحلها الأمثل حدًا أدنى للحقيقية. حذف الجدران يعطي مانهاتن، وحذف الطرق يعطي خطًا مستقيمًا. كل استرخاء هيورستك مقبول تلقائيًا.",
      "A* الموزون f=g+w·h مع w>1 يسرّع بثمن خطأ محدود: الحل لا يتجاوز w ضعف الأمثل. والبحث ثنائي الاتجاه يبحث من البداية والهدف معًا فيقلل الأس من b^d إلى 2·b^(d/2)، بشرط توقف صحيح عند التقاء الجبهتين بأرخص مجموع.",
    ],
    explanationEn: [
      "Why a condition on h? Because A* trusts its estimate: if h overestimates a node on the optimal path, it looks expensive and a worse path wins. Admissible h(n) never exceeds true remaining cost, so the optimum always stays attractive and A* is provably optimal.",
      "Consistent is stronger: h(n) ≤ c(n,a,n') + h(n') for every step—the estimate never drops more than step cost. Every consistent heuristic is admissible, not conversely. Consistency guarantees first extraction of any node has cheapest g, so no reopening, which fast graph implementations rely on.",
      "Where does good h come from? A relaxed problem: drop constraints, the problem gets easier, and its optimal solution lower-bounds the real one. Dropping walls gives Manhattan; dropping roads gives straight-line. Every relaxation is automatically admissible.",
      "Weighted A* f=g+w·h with w>1 speeds up at bounded error: solution at most w times optimal. Bidirectional search searches from start and goal together, cutting exponent from b^d to 2·b^(d/2), given a correct stopping condition when frontiers meet with cheapest sum.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فحص قبول هيورستك",
          en: "Start here: easy example first—checking heuristic admissibility",
        },
        paragraphs: {
          ar: [
            "هيورستك مانهاتن على شبكة بلا جدران يساوي الحقيقة، ومع جدران يقل عنها. افحص عدديًا: h لا يتجاوز المسافة الحقيقية أبدًا.",
            "ضاعف h ولاحظ كسر القبول فورًا.",
          ],
          en: [
            "Manhattan heuristic on a wall-free grid equals truth; with walls it underestimates. Check numerically: h never exceeds true distance.",
            "Double h and watch admissibility break instantly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def h_manhattan(p, goal):\n    return abs(p[0] - goal[0]) + abs(p[1] - goal[1])\n\n# true shortest costs on the walled grid from last lesson\ntrue_cost = {(0,0): 8, (0,3): 5, (3,3): 2, (4,4): 0}\ngoal = (4, 4)\nfor p, real in true_cost.items():\n    est = h_manhattan(p, goal)\n    print(p, "h =", est, "true =", real, "admissible:", est <= real)',
          explanation: {
            ar: "(1-2) هيورستك مانهاتن. (4-5) تكاليف حقيقية معروفة من درس A* السابق. (6) الهدف. (7-9) لكل نقطة قارن التقدير بالحقيقة واطبع هل هو مقبول.",
            en: "(1-2) Manhattan heuristic. (4-5) Known true costs from the previous A* lesson. (6) Goal. (7-9) For each point compare estimate to truth and print admissibility.",
          },
          expectedOutput:
            "(0, 0) h = 8 true = 8 admissible: True\n(0, 3) h = 5 true = 5 admissible: True\n(3, 3) h = 2 true = 2 admissible: True\n(4, 4) h = 0 true = 0 admissible: True",
        },
      },
      {
        title: {
          ar: "A* موزون: سرعة بخطأ محدود محسوب",
          en: "Weighted A*: speed with a computed error bound",
        },
        paragraphs: {
          ar: [
            "ضرب h في w=2 يجعل البحث أجشع وأسرع عادة، والحل مضمون ضمن ضعف الأمثل. على شبكتنا يبقى الحل أمثل غالبًا لكن بعقد موسعة أقل.",
            "المفاضلة قرار هندسي: زمن حقيقي لروبوت قد يقبل 10% خطأ مقابل رد فوري.",
          ],
          en: [
            "Multiplying h by w=2 makes search greedier and usually faster, with solution guaranteed within twice optimal. On our grid it often stays optimal with fewer expansions.",
            "The trade-off is an engineering decision: a real-time robot may accept 10% error for instant response.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\n\ngrid = ["S....", ".##.#", "....#", "##...", "....G"]\ndef astar(w):\n    goal = (4, 4)\n    h = lambda p: abs(p[0]-4) + abs(p[1]-4)\n    pq = [(w*h((0,0)), 0, (0,0))]; best = {(0,0): 0}; exp = 0\n    while pq:\n        f, g, p = heapq.heappop(pq)\n        if g > best.get(p, 1e18): continue\n        exp += 1\n        if p == goal: return g, exp\n        for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:\n            q = (p[0]+dr, p[1]+dc)\n            if 0<=q[0]<5 and 0<=q[1]<5 and grid[q[0]][q[1]]!="#" and g+1<best.get(q,1e18):\n                best[q] = g+1; heapq.heappush(pq, (g+1+w*h(q), g+1, q))\n\nfor w in [1, 2, 5]:\n    print("w =", w, "cost, expanded:", astar(w))',
          explanation: {
            ar: "(1) heap. (3) الشبكة. (4) A* بوزن w. (5-7) هدف وهيورستك وطابور f=g+w·h. (8-11) إخراج وعدّ وتوقف عند الهدف. (12-15) جيران صالحون يدخلون بـf موزون. (17-18) أوزان 1 و2 و5: نفس التكلفة بعقد أقل بكثير.",
            en: "(1) Heap. (3) Grid. (4) A* with weight w. (5-7) Goal, heuristic, queue f=g+w·h. (8-11) Extract, count, stop at goal. (12-15) Valid neighbors enter with weighted f. (17-18) Weights 1, 2, 5: same cost, far fewer expansions.",
          },
          expectedOutput:
            "w = 1 cost, expanded: (8, 17)\nw = 2 cost, expanded: (8, 10)\nw = 5 cost, expanded: (8, 10)",
        },
        table: {
          title: {
            ar: "جدول قرار: أي هيورستك وأي وزن؟",
            en: "Decision table: which heuristic and weight?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "المبرر"],
            en: ["Situation", "Choice", "Justification"],
          },
          rows: [
            {
              cellsAr: ["أمثلية إلزامية", "h مقبول متسق w=1", "ضمان كامل"],
              cellsEn: [
                "Optimality mandatory",
                "Admissible consistent h, w=1",
                "Full guarantee",
              ],
            },
            {
              cellsAr: [
                "زمن حقيقي وخطأ مقبول",
                "w بين 1.5 و3",
                "سرعة بحد خطأ محسوب",
              ],
              cellsEn: [
                "Real-time, error tolerated",
                "w between 1.5 and 3",
                "Speed with computed error bound",
              ],
            },
            {
              cellsAr: [
                "هيورستكان مقبولان",
                "الأكبر قيمة (المهيمن)",
                "أقرب للحقيقة فيوسع أقل",
              ],
              cellsEn: [
                "Two admissible heuristics",
                "Larger-valued (dominant)",
                "Closer to truth, expands less",
              ],
            },
            {
              cellsAr: [
                "هدف معروف وعمق كبير",
                "ثنائي الاتجاه",
                "أسّ منقسم على اثنين",
              ],
              cellsEn: [
                "Known goal, large depth",
                "Bidirectional",
                "Exponent halved",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اتساق مكسور مع إغلاق عقد يعيد خطأ صامتًا",
            en: "Warning: broken consistency with closed nodes returns silent error",
          },
          body: {
            ar: "تنفيذ يغلق العقدة عند أول إخراج يفترض اتساق h. هيورستك مقبول غير متسق مع إغلاق قد يعيد مسارًا غير أمثل بلا أي رسالة خطأ.",
            en: "An implementation closing nodes at first extraction assumes consistent h. Admissible-but-inconsistent h with closing may return a suboptimal path with no error message.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: h مقبول في المتوسط فقط",
          en: "Mistake: h admissible only on average",
        },
        body: {
          ar: "مبالغة واحدة على المسار الأمثل تكفي لكسر الضمان.",
          en: "One overestimate on the optimal path breaks the guarantee.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وزن كبير بلا حد خطأ معلن",
          en: "Mistake: large weight with no declared error bound",
        },
        body: {
          ar: "سرعة اليوم تصبح مسارات سيئة غدًا بلا تفسير.",
          en: "Today's speed becomes tomorrow's bad paths unexplained.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقف ثنائي الاتجاه عند أول لمس",
          en: "Mistake: bidirectional stop at first touch",
        },
        body: {
          ar: "أول التقاء ليس بالضرورة أرخص مجموع؛ شرط التوقف أدق.",
          en: "First meeting is not necessarily cheapest sum; stopping condition is subtler.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هيمنة هيورستكين",
          en: "Exercise: heuristic dominance",
        },
        prompt: {
          ar: "قارن h=0 ومانهاتن وقطري على شبكة أربعية: أيها مقبول وأيها يهيمن؟",
          en: "Compare h=0, Manhattan, and diagonal on a four-direction grid: which are admissible, which dominates?",
        },
        requirements: {
          ar: ["تبرير باسترخاء لكل."],
          en: ["Justify each by relaxation."],
        },
        hint: {
          ar: "الأكبر المقبول يهيمن ويوسع أقل.",
          en: "Larger admissible dominates and expands less.",
        },
        solution: {
          language: "python",
          code: "import math\ndef h0(p,g): return 0\ndef hm(p,g): return abs(p[0]-g[0])+abs(p[1]-g[1])\ndef hd(p,g): return math.hypot(p[0]-g[0], p[1]-g[1])\np,g=(0,0),(4,4)\nprint(h0(p,g), hm(p,g), round(hd(p,g),2))\n# Manhattan dominates both on 4-direction grids and stays admissible",
          explanation: {
            ar: "مانهاتن أكبر مقبول فيهيمن على الصفر والخط المستقيم.",
            en: "Manhattan is the largest admissible, dominating zero and straight-line.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استرخاء لغز منزلق",
          en: "Exercise: relaxing the sliding puzzle",
        },
        prompt: {
          ar: "لغز 8-puzzle: اشتق هيورستكين باسترخاءين مختلفين وقارن قوتهما.",
          en: "8-puzzle: derive two heuristics from two relaxations and compare strength.",
        },
        requirements: {
          ar: ["واحد بعدّ البلاطات الخاطئة وآخر بمانهاتن."],
          en: ["One counting misplaced tiles, one Manhattan."],
        },
        hint: {
          ar: "حذف قيد الفراغ يعطي مانهاتن.",
          en: "Dropping the blank constraint gives Manhattan.",
        },
        solution: {
          language: "python",
          code: 'state = [1,2,3,4,0,6,7,5,8]\ngoal_pos = {v:(i//3,i%3) for i,v in enumerate([1,2,3,4,5,6,7,8,0])}\nmisplaced = sum(1 for i,v in enumerate(state) if v and v != [1,2,3,4,5,6,7,8,0][i])\nmanhattan = sum(abs(i//3-goal_pos[v][0])+abs(i%3-goal_pos[v][1]) for i,v in enumerate(state) if v)\nprint("misplaced", misplaced, "manhattan", manhattan)',
          explanation: {
            ar: "مانهاتن أكبر فيهيمن على عدّ الخاطئة.",
            en: "Manhattan is larger, dominating misplaced count.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المقبول لا يبالغ أبدًا فيبقى A* أمثل.",
      "المتسق أقوى ويمنع إعادة فتح العقد.",
      "الاسترخاء مصنع هيورستك مقبول تلقائيًا.",
      "المهيمن الأكبر المقبول يوسع عقدًا أقل.",
      "الوزن w سرعة بخطأ لا يتجاوز w ضعف الأمثل.",
    ],
    takeawaysEn: [
      "Admissible never overestimates, keeping A* optimal.",
      "Consistent is stronger and prevents node reopening.",
      "Relaxation is a factory of automatically admissible heuristics.",
      "The dominant larger admissible expands fewer nodes.",
      "Weight w is speed with error at most w times optimal.",
    ],
    glossary: [
      {
        term: "Admissible heuristic",
        definition: {
          ar: "هيورستك مقبول لا يتجاوز الحقيقة.",
          en: "Never exceeds true cost.",
        },
      },
      {
        term: "Consistent heuristic",
        definition: {
          ar: "متسق: h(n) ≤ c + h(n').",
          en: "h(n) ≤ c + h(n').",
        },
      },
      {
        term: "Relaxed problem",
        definition: {
          ar: "مسألة مسترخاة بحذف قيود.",
          en: "Problem with constraints dropped.",
        },
      },
      {
        term: "Dominance",
        definition: {
          ar: "هيمنة: هيورستك أكبر مقبول أقوى.",
          en: "Larger admissible is stronger.",
        },
      },
      {
        term: "Weighted A*",
        definition: {
          ar: "A* موزون f=g+w·h.",
          en: "f=g+w·h.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'def h_manhattan(p, goal):\n    return abs(p[0] - goal[0]) + abs(p[1] - goal[1])\n\n# true shortest costs on the walled grid from last lesson\ntrue_cost = {(0,0): 8, (0,3): 5, (3,3): 2, (4,4): 0}\ngoal = (4, 4)\nfor p, real in true_cost.items():\n    est = h_manhattan(p, goal)\n    print(p, "h =", est, "true =", real, "admissible:", est <= real)',
    quiz: [
      {
        questionAr: "h يبالغ مرة واحدة فقط على عقدة بالمسار الأمثل. أثره؟",
        questionEn:
          "h overestimates once only, on an optimal-path node. Effect?",
        optionsAr: [
          "لا أثر إن ندرت",
          "يتحسن البحث",
          "يصبح UCS",
          "قد يختار A* مسارًا أسوأ؛ الضمان سقط",
        ],
        optionsEn: [
          "No effect if rare",
          "Search improves",
          "Becomes UCS",
          "A* may choose a worse path; guarantee falls",
        ],
        answer: 3,
        explanationAr: "الضمان يحتاج عدم مبالغة أبدًا.",
        explanationEn: "Guarantee needs never overestimating.",
      },
      {
        questionAr:
          "هيورستكان مقبولان: مانهاتن 8 وخط مستقيم 5.6 لنفس العقدة. الأفضل؟",
        questionEn:
          "Two admissible heuristics: Manhattan 8, straight-line 5.6, same node. Best?",
        optionsAr: [
          "مانهاتن يهيمن: أقرب للحقيقة فيوسع أقل",
          "الخط المستقيم لأنه أصغر",
          "متساويان",
          "الأصغر دائمًا أسرع",
        ],
        optionsEn: [
          "Manhattan dominates: closer to truth, expands less",
          "Straight-line because smaller",
          "Equal",
          "Smaller always faster",
        ],
        answer: 0,
        explanationAr: "الأكبر المقبول أقوى معلومة.",
        explanationEn: "Larger admissible is stronger information.",
      },
      {
        questionAr: "روبوت زمن حقيقي يقبل خطأ 50% مقابل سرعة. إعداد A*؟",
        questionEn: "Real-time robot accepts 50% error for speed. A* setting?",
        optionsAr: ["w=0", "وزن w=1.5 بحد خطأ معلن", "جشع بلا حد", "BFS"],
        optionsEn: [
          "w=0",
          "Weight w=1.5 with declared error bound",
          "Unbounded greedy",
          "BFS",
        ],
        answer: 1,
        explanationAr: "الوزن يطابق حد الخطأ المقبول.",
        explanationEn: "Weight matches accepted error bound.",
      },
      {
        questionAr: "من أين يأتي هيورستك مقبول مضمونًا؟",
        questionEn: "Where does a guaranteed admissible heuristic come from?",
        optionsAr: [
          "تخمين خبير",
          "متوسط بيانات",
          "حل مسألة مسترخاة بحذف قيود",
          "ضرب مانهاتن في 2",
        ],
        optionsEn: [
          "Expert guess",
          "Data average",
          "Solving a relaxed problem with constraints dropped",
          "Manhattan times 2",
        ],
        answer: 2,
        explanationAr: "الاسترخاء حد أدنى بطبيعته.",
        explanationEn: "Relaxation is a lower bound by nature.",
      },
    ],
  },
  {
    slug: "local-search-hill-climbing",
    titleAr:
      "البحث المحلي (Local Search) وتسلق التلال (Hill Climbing): حين تهم الحالة النهائية لا الطريق",
    titleEn:
      "Local search and hill climbing: when the final state matters, not the path",
    summaryAr:
      "جدولة وترتيب وتصميم: لا مسار يهم بل حالة نهائية جيدة. تسلق التلال يتحرك لأفضل جار حتى قمة محلية، ويعلق في قمم محلية وهضاب. تعالجه بإعادة عشوائية وتلدين محاكى وخوارزميات جينية بذاكرة شبه صفرية.",
    summaryEn:
      "Scheduling, arrangement, design: no path matters, only a good final state. Hill climbing moves to the best neighbor until a local peak, getting stuck on local maxima and plateaus. You fix it with random restarts, simulated annealing, and genetic algorithms with near-zero memory.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "درس الصياغة: مسائل حالة هدف مقابل مسار.",
      "Python: دوال وعشوائية.",
    ],
    prerequisitesEn: [
      "Formulation lesson: goal-state vs path problems.",
      "Python: functions and randomness.",
    ],
    objectivesAr: [
      "تنفيذ تسلق تلال على دالة وتتبع صعوده.",
      "تشخيص قمة محلية وهضبة وحافة بسيناريوهات.",
      "تطبيق إعادة بدء عشوائية وتحسين النتيجة.",
      "شرح التلدين المحاكى وقبول الأسوأ باحتمال متناقص.",
      "وصف خوارزمية جينية: انتخاب وتزاوج وطفرة.",
    ],
    objectivesEn: [
      "Implement hill climbing on a function and trace its ascent.",
      "Diagnose local maximum, plateau, and ridge scenarios.",
      "Apply random restarts and improve the result.",
      "Explain simulated annealing and accepting worse with decaying probability.",
      "Describe a genetic algorithm: selection, crossover, mutation.",
    ],
    explanationAr: [
      "لماذا محلي؟ مسائل كثيرة لا يهم فيها الطريق: جدول مناوبات صالح، ترتيب مدن قصير، أوزان نموذج جيدة. البحث المحلي يحتفظ بحالة واحدة حالية ويحسّنها بجيرانها، بذاكرة شبه صفرية وسرعة عالية في فضاءات عملاقة.",
      "تسلق التلال (Hill Climbing) ينتقل دائمًا لأفضل جار محسن حتى لا تحسن: قمة محلية (Local Maximum) قد تكون بعيدة عن العالمية. هضبة (Plateau) جيران متساوون يضيّع الاتجاه، وحافة ضيقة تحتاج حركات مركبة.",
      "العلاجات: إعادة بدء عشوائية (Random Restart) من نقاط كثيرة والاحتفاظ بالأفضل، ومشي جانبي محدود على الهضاب، وتلدين محاكى (Simulated Annealing) يقبل خطوة أسوأ باحتمال e^(Δ/T) يتناقص مع حرارة T فيهرب مبكرًا ويستقر أخيرًا.",
      "الخوارزميات الجينية (Genetic Algorithms) مجتمع حلول يتطور: انتخاب الأصلح، وتزاوج (Crossover) يخلط أجزاء حلين، وطفرة (Mutation) عشوائية صغيرة. قوية في تحسين تركيبي واسع، بلا ضمان أمثلية لكن بنتائج عملية ممتازة غالبًا.",
    ],
    explanationEn: [
      "Why local? Many problems do not care about the path: a valid shift schedule, a short city tour, good model weights. Local search keeps one current state and improves it via neighbors, with near-zero memory and high speed in giant spaces.",
      "Hill climbing always moves to the best improving neighbor until no improvement: a local maximum possibly far from global. A plateau of equal neighbors loses direction, and a narrow ridge needs compound moves.",
      "Cures: random restarts from many points keeping the best, limited sideways moves on plateaus, and simulated annealing accepting a worse step with probability e^(Δ/T) decaying with temperature T—escaping early, settling late.",
      "Genetic algorithms evolve a population of solutions: selection of the fittest, crossover mixing parts of two solutions, and small random mutation. Strong for broad combinatorial optimization, no optimality guarantee but often excellent practical results.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تسلق قمة دالة",
          en: "Start here: easy example first—climbing a function peak",
        },
        paragraphs: {
          ar: [
            "دالة قمة عند x=7. من x=0 اصعد بخطوات 1 نحو الأفضل حتى القمة. غيّر البداية إلى 20 ولاحظ النزول نحو نفس القمة.",
            "هذه بذرة كل تحسين محلي من الجدولة إلى تدريب النماذج.",
          ],
          en: [
            "A function peaking at x=7. From x=0 climb in steps of 1 toward better until the peak. Change start to 20 and watch descent to the same peak.",
            "This seeds all local optimization from scheduling to model training.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def hill(f, x, step=1):\n    while f(x + step) > f(x) or f(x - step) > f(x):\n        x = x + step if f(x + step) >= f(x - step) else x - step\n    return x, f(x)\n\nprint("Hill:", hill(lambda x: -(x - 7) ** 2 + 49, 0))',
          explanation: {
            ar: "(1) دالة التسلق بنقطة بداية وخطوة. (2) ما دام جار أفضل موجودًا استمر. (3) تحرك نحو الجار الأفضل يمينًا أو يسارًا. (4) أعد القمة وقيمتها. (6) دالة قمتها 49 عند 7 والبداية صفر: النتيجة (7, 49).",
            en: "(1) Climbing function with start and step. (2) While a better neighbor exists, continue. (3) Move toward the better neighbor, right or left. (4) Return peak and value. (6) Function peaking 49 at 7, start zero: result (7, 49).",
          },
          expectedOutput: "Hill: (7, 49)",
        },
      },
      {
        title: {
          ar: "قمة محلية وإعادة بدء عشوائية تنقذ",
          en: "Local maximum and random restarts to the rescue",
        },
        paragraphs: {
          ar: [
            "دالة بقمتين: محلية صغيرة وعالمية كبيرة. بداية سيئة تعلق في الصغيرة. إعادة بدء من نقاط متعددة تجد العالمية غالبًا.",
            "عدد الإعادات مفاضلة زمن مقابل ثقة.",
          ],
          en: [
            "A function with two peaks: small local, large global. A bad start sticks in the small one. Restarts from many points usually find the global.",
            "Restart count trades time against confidence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import random\n\ndef f(x):\n    return max(-(x - 2) ** 2 + 10, -(x - 9) ** 2 + 30)\n\ndef hill(start):\n    x = start\n    while f(x + 1) > f(x) or f(x - 1) > f(x):\n        x = x + 1 if f(x + 1) >= f(x - 1) else x - 1\n    return x, f(x)\n\nprint("from 0:", hill(0))\nrandom.seed(1)\nbest = max((hill(random.randint(-5, 15)) for _ in range(10)), key=lambda t: t[1])\nprint("best of 10 restarts:", best)',
          explanation: {
            ar: "(1) عشوائية. (3-4) دالة بقمتين: 10 عند 2 و30 عند 9. (6-10) تسلق من بداية. (12) من صفر تعلق في المحلية (2,10). (13) بذرة ثابتة لقابلية إعادة. (14) عشر بدايات عشوائية والاحتفاظ بالأفضل. (15) العالمية (9,30) وُجدت.",
            en: "(1) Randomness. (3-4) Two-peak function: 10 at 2, 30 at 9. (6-10) Climb from a start. (12) From zero sticks at local (2,10). (13) Fixed seed for reproducibility. (14) Ten random starts, keep best. (15) Global (9,30) found.",
          },
          expectedOutput: "from 0: (2, 10)\nbest of 10 restarts: (9, 30)",
        },
        table: {
          title: {
            ar: "جدول قرار: أي بحث محلي؟",
            en: "Decision table: which local search?",
          },
          headers: {
            ar: ["المشهد", "الاختيار", "لماذا"],
            en: ["Landscape", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["قمة واحدة ناعمة", "تسلق تلال بسيط", "سريع وحتمي"],
              cellsEn: [
                "Single smooth peak",
                "Simple hill climbing",
                "Fast and deterministic",
              ],
            },
            {
              cellsAr: [
                "قمم محلية كثيرة",
                "إعادة بدء أو تلدين",
                "هروب من المحلي",
              ],
              cellsEn: [
                "Many local peaks",
                "Restarts or annealing",
                "Escape the local",
              ],
            },
            {
              cellsAr: [
                "حلول تركيبية قابلة للخلط",
                "خوارزمية جينية",
                "تزاوج يجمع أجزاء جيدة",
              ],
              cellsEn: [
                "Combinatorial solutions mixable",
                "Genetic algorithm",
                "Crossover combines good parts",
              ],
            },
            {
              cellsAr: [
                "ضمان أمثلية إلزامي",
                "لا بحث محلي: A*",
                "المحلي بلا ضمان",
              ],
              cellsEn: [
                "Optimality guarantee mandatory",
                "Not local: A*",
                "Local has no guarantee",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عرّف الجار بعناية فهو البحث كله",
            en: "Tip: define the neighbor carefully—it is the whole search",
          },
          body: {
            ar: "جيران واسعون جدًا بطيئون، وضيقون جدًا يعلقون. حركة تبديل مدينتين في مسار بائع متجول مثال كلاسيكي متوازن.",
            en: "Too-wide neighbors are slow; too-narrow get stuck. Swapping two cities in a traveling-salesman tour is a classic balanced move.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار قمة محلية حلًا أمثل",
          en: "Mistake: treating a local peak as optimal",
        },
        body: {
          ar: "بلا إعادات أو تلدين لا تعرف ما فاتك.",
          en: "Without restarts or annealing you do not know what you missed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطوة ثابتة كبيرة تتجاوز القمة",
          en: "Mistake: large fixed step overshooting the peak",
        },
        body: {
          ar: "تذبذب حول القمة بلا استقرار؛ صغّر الخطوة تدريجيًا.",
          en: "Oscillation around the peak; shrink step gradually.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحث محلي لمسألة مسار أمثل مضمون",
          en: "Mistake: local search for guaranteed optimal path",
        },
        body: {
          ar: "المحلي لا يضمن ولا يعيد مسارًا أصلًا.",
          en: "Local neither guarantees nor returns a path.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ملكات بلا هجوم",
          en: "Exercise: queens without attack",
        },
        prompt: {
          ar: "ضع 8 ملكات بتسلق محلي: حالة مواضع صفوف، وتكلفة أزواج مهاجمة، وحرك ملكة لتقليلها.",
          en: "Place 8 queens by local search: state is row positions, cost attacking pairs, move a queen to reduce it.",
        },
        requirements: {
          ar: ["إعادة بدء عند التعليق."],
          en: ["Restart when stuck."],
        },
        hint: {
          ar: "قلّل التكلفة نحو صفر.",
          en: "Reduce cost toward zero.",
        },
        solution: {
          language: "python",
          code: 'import random\nrandom.seed(3)\ndef conflicts(q):\n    return sum(1 for i in range(8) for j in range(i+1,8)\n               if q[i]==q[j] or abs(q[i]-q[j])==j-i)\nfor restart in range(100):\n    q=[random.randrange(8) for _ in range(8)]\n    for step in range(200):\n        if conflicts(q)==0: break\n        col=random.randrange(8)\n        best=min(range(8), key=lambda r: conflicts(q[:col]+[r]+q[col+1:]))\n        q[col]=best\n    if conflicts(q)==0:\n        print("solved", q); break',
          explanation: {
            ar: "تحسين محلي بإعادات يحل الملكات سريعًا.",
            en: "Local improvement with restarts solves queens fast.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تلدين مصغر",
          en: "Exercise: miniature annealing",
        },
        prompt: {
          ar: "نفّذ قبول خطوة أسوأ باحتمال e^(Δ/T) وجرّب حرارتين.",
          en: "Implement accepting a worse step with probability e^(Δ/T) and try two temperatures.",
        },
        requirements: {
          ar: ["Δ سالب للخطوة الأسوأ."],
          en: ["Δ negative for a worse step."],
        },
        hint: {
          ar: "حرارة عالية تقبل أكثر.",
          en: "High temperature accepts more.",
        },
        solution: {
          language: "python",
          code: 'import math, random\nrandom.seed(0)\ndef accept(delta, T):\n    return delta > 0 or random.random() < math.exp(delta / T)\nprint("hot accepts:", sum(accept(-2, 10) for _ in range(100)))\nprint("cold accepts:", sum(accept(-2, 0.5) for _ in range(100)))',
          explanation: {
            ar: "الحرارة العالية تهرب، والمنخفضة تستقر.",
            en: "Hot escapes, cold settles.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المحلي لحالة نهائية جيدة لا لمسار مضمون.",
      "تسلق التلال يعلق في قمة محلية وهضبة.",
      "إعادة البدء والتلدين هروب من المحلي.",
      "الجينية انتخاب وتزاوج وطفرة لمجتمع حلول.",
      "تعريف الجار هو تصميم البحث كله.",
    ],
    takeawaysEn: [
      "Local search is for a good final state, not a guaranteed path.",
      "Hill climbing sticks on local peaks and plateaus.",
      "Restarts and annealing escape the local.",
      "Genetic: selection, crossover, mutation over a population.",
      "Neighbor definition is the whole search design.",
    ],
    glossary: [
      {
        term: "Local maximum",
        definition: {
          ar: "قمة محلية أفضل من جيرانها فقط.",
          en: "Better than its neighbors only.",
        },
      },
      {
        term: "Plateau",
        definition: {
          ar: "هضبة جيران متساوي القيمة.",
          en: "Equal-valued neighbors.",
        },
      },
      {
        term: "Simulated annealing",
        definition: {
          ar: "تلدين محاكى يقبل أسوأ باحتمال متناقص.",
          en: "Accepts worse with decaying probability.",
        },
      },
      {
        term: "Random restart",
        definition: {
          ar: "إعادة بدء عشوائية من نقاط متعددة.",
          en: "Restarting from many random points.",
        },
      },
      {
        term: "Crossover",
        definition: {
          ar: "تزاوج يخلط أجزاء حلين.",
          en: "Mixing parts of two solutions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'def hill(f, x, step=1):\n    while f(x + step) > f(x) or f(x - step) > f(x):\n        x = x + step if f(x + step) >= f(x - step) else x - step\n    return x, f(x)\n\nprint("Hill:", hill(lambda x: -(x - 7) ** 2 + 49, 0))',
    quiz: [
      {
        questionAr:
          "جدولة مناوبات صالحة بأقل تعارضات ولا يهم ترتيب بنائها. العائلة؟",
        questionEn:
          "Valid shift schedule with fewest conflicts; construction order irrelevant. Family?",
        optionsAr: [
          "بحث محلي على حالة نهائية",
          "A* بمسار أمثل",
          "Minimax",
          "استدلال قضايا",
        ],
        optionsEn: [
          "Local search on a final state",
          "A* optimal path",
          "Minimax",
          "Propositional inference",
        ],
        answer: 0,
        explanationAr: "الحالة النهائية وحدها تهم.",
        explanationEn: "Only the final state matters.",
      },
      {
        questionAr: "تسلق علق عند قيمة 10 وعالمية 30 موجودة. التشخيص والعلاج؟",
        questionEn:
          "Climbing stuck at 10 while global 30 exists. Diagnosis and cure?",
        optionsAr: [
          "هضبة؛ خطوة أكبر فقط",
          "قمة محلية؛ إعادة بدء أو تلدين",
          "هدف خاطئ؛ BFS",
          "ذاكرة؛ DFS",
        ],
        optionsEn: [
          "Plateau; bigger step only",
          "Local maximum; restarts or annealing",
          "Wrong goal; BFS",
          "Memory; DFS",
        ],
        answer: 1,
        explanationAr: "الهروب من المحلي بإعادات أو قبول أسوأ.",
        explanationEn: "Escape local via restarts or accepting worse.",
      },
      {
        questionAr: "تلدين بحرارة ثابتة عالية جدًا للأبد. النتيجة؟",
        questionEn: "Annealing at permanently very high temperature. Result?",
        optionsAr: [
          "أمثل مضمون",
          "تسلق أسرع",
          "مشي عشوائي لا يستقر على حل جيد",
          "ذاكرة صفرية خطأ",
        ],
        optionsEn: [
          "Guaranteed optimal",
          "Faster climbing",
          "Random walk never settling on a good solution",
          "Zero-memory error",
        ],
        answer: 2,
        explanationAr: "التبريد التدريجي شرط الاستقرار.",
        explanationEn: "Gradual cooling is required to settle.",
      },
      {
        questionAr: "لماذا تزاوج في خوارزمية جينية؟",
        questionEn: "Why crossover in a genetic algorithm?",
        optionsAr: [
          "ضمان أمثلية",
          "تقليل ذاكرة",
          "إلغاء طفرة",
          "جمع أجزاء جيدة من حلين في نسل واحد",
        ],
        optionsEn: [
          "Guarantee optimality",
          "Reduce memory",
          "Eliminate mutation",
          "Combine good parts of two solutions in one offspring",
        ],
        answer: 3,
        explanationAr: "الخلط يستثمر بنية الحلول الجيدة.",
        explanationEn: "Mixing exploits good solution structure.",
      },
    ],
  },
  {
    slug: "minimax-adversarial-search",
    titleAr:
      "البحث الخصومي (Adversarial Search) وMinimax: قرار أمثل ضد خصم عقلاني في ألعاب صفرية المجموع",
    titleEn:
      "Adversarial search and minimax: optimal decisions against a rational opponent in zero-sum games",
    summaryAr:
      "حين يوجد خصم يريد هزيمتك يتغير البحث: شجرة لعبة تتناوب عقد MAX وMIN، وقيمة Minimax هي ما تضمنه ضد أفضل خصم. تنفذه على شجرة أرقام ثم لعبة إكس-أو كاملة لا تخسر أبدًا.",
    summaryEn:
      "When an opponent wants to beat you, search changes: a game tree alternating MAX and MIN nodes, and the minimax value is what you guarantee against the best opponent. You implement it on a number tree, then a complete tic-tac-toe that never loses.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "درس الوكلاء: بيئة متعددة تنافسية.",
      "Python: تكرار ذاتي وقوائم.",
    ],
    prerequisitesEn: [
      "Agents lesson: multi-agent competitive environment.",
      "Python: recursion and lists.",
    ],
    objectivesAr: [
      "بناء شجرة لعبة بعقد MAX وMIN وحالات نهائية ومنفعة.",
      "حساب قيم Minimax صعودًا من الأوراق إلى الجذر.",
      "تنفيذ Minimax تكراريًا واختيار حركة أمثل.",
      "بناء لاعب إكس-أو لا يخسر وتبرير ضمانه.",
      "تقدير تعقيد شجرة لعبة وحدود البحث الكامل.",
    ],
    objectivesEn: [
      "Build a game tree with MAX/MIN nodes, terminal states, utility.",
      "Compute minimax values upward from leaves to root.",
      "Implement recursive minimax and choose an optimal move.",
      "Build an unbeatable tic-tac-toe player and justify its guarantee.",
      "Estimate game-tree complexity and full-search limits.",
    ],
    explanationAr: [
      "لماذا خصومي؟ لأن البيئة تحتوي وكيلًا آخر هدفه عكس هدفك تمامًا في لعبة صفرية المجموع (Zero-Sum): ربحك خسارة خصمك. التخطيط لمسار ثابت ينهار لأن الخصم يرد على كل حركة بأفضل رد عنده.",
      "Minimax يفترض خصمًا عقلانيًا كاملًا: عقد MAX تختار أكبر قيمة، وعقد MIN تختار أصغرها، والأوراق النهائية منفعة معلومة. قيمة الجذر هي النتيجة المضمونة إن لعبت أمثل مهما فعل الخصم. إن كان الخصم أضعف ربحت أكثر، لا أقل.",
      "تعقيد البحث الكامل O(b^m) بتفرع b وعمق m: إكس-أو تفرع 9 وعمق 9 قابل، وشطرنج تفرع 35 وعمق 100 مستحيل كاملًا. لهذا نحتاج تقليم ألفا-بيتا وتقييمًا هيورستكيًا في الدرس التالي.",
      "افتراض خصم كامل قد يكون متحفظًا: ضد خصم يخطئ، حركة تستغل خطأه قد تربح أكثر من المضمونة. لكن المضمونة لا تخسر أبدًا، وهي الأساس الآمن الذي تُبنى عليه الاستغلالات.",
    ],
    explanationEn: [
      "Why adversarial? Because the environment contains another agent whose goal is exactly opposite yours in a zero-sum game: your gain is their loss. Planning a fixed path collapses because the opponent answers every move with their best reply.",
      "Minimax assumes a perfectly rational opponent: MAX nodes choose the largest value, MIN nodes the smallest, terminal leaves have known utility. The root value is the guaranteed outcome if you play optimally whatever the opponent does. A weaker opponent means you win more, never less.",
      "Full-search complexity O(b^m) with branching b and depth m: tic-tac-toe branching 9 depth 9 is feasible; chess branching 35 depth 100 is impossible fully. Hence alpha-beta pruning and heuristic evaluation next lesson.",
      "Assuming a perfect opponent can be conservative: against an erring opponent, an exploitative move may win more than the guaranteed one. But the guaranteed move never loses, the safe foundation exploitations build on.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — Minimax على شجرة أرقام",
          en: "Start here: easy example first—minimax on a number tree",
        },
        paragraphs: {
          ar: [
            "ثلاث حركات ممكنة، ولكل منها ردود خصم بمنافع نهائية. الخصم يختار الأصغر في كل فرع، وأنت تختار أكبر الأصغرات: 4.",
            "غيّر رقمًا في الفرع الثالث ولاحظ تبدل الاختيار.",
          ],
          en: [
            "Three possible moves, each with opponent replies of terminal utility. Opponent picks the smallest in each branch; you pick the largest of the smallests: 4.",
            "Change a number in the third branch and watch the choice switch.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def minimax(node, maximizing):\n    if isinstance(node, int):\n        return node\n    vals = [minimax(c, not maximizing) for c in node]\n    return max(vals) if maximizing else min(vals)\n\ngame = [[3, 5, 2], [9, 1, 7], [4, 6, 8]]\nprint("Minimax root (MAX chooses branch):", minimax(game, True),\n      "branch values:", [minimax(b, False) for b in game])',
          explanation: {
            ar: "(1) دالة Minimax بعقدة ودور. (2-3) ورقة نهائية تعيد منفعتها. (4) قيم كل الأبناء بدور معاكس تكراريًا. (5) MAX يأخذ الأكبر وMIN الأصغر. (7) شجرة: ثلاثة فروع ردود خصم. (8-9) طباعة قيمة الجذر 4 وقيم الفروع [2,1,4] فيختار الثالث.",
            en: "(1) Minimax function with node and turn. (2-3) Terminal leaf returns utility. (4) All children values with flipped turn recursively. (5) MAX takes largest, MIN smallest. (7) Tree: three branches of opponent replies. (8-9) Print root value 4 and branch values [2,1,4], choosing the third.",
          },
          expectedOutput:
            "Minimax root (MAX chooses branch): 4 branch values: [2, 1, 4]",
        },
      },
      {
        title: {
          ar: "إكس-أو كاملة: لاعب لا يخسر أبدًا",
          en: "Complete tic-tac-toe: a player that never loses",
        },
        paragraphs: {
          ar: [
            "بحث كامل لشجرة إكس-أو بمنفعة +1 فوز X و-1 فوز O وصفر تعادل. من لوحة فيها فوز فوري يختار الخلية 2 ويحسم.",
            "الضمان رياضي: بحث شامل ضد كل الردود.",
          ],
          en: [
            "Full tic-tac-toe tree search with utility +1 X win, -1 O win, 0 draw. From a board with immediate win it picks cell 2 and finishes.",
            "The guarantee is mathematical: exhaustive search against all replies.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def winner(b):\n    lines = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\n    for a, c, d in lines:\n        if b[a] != " " and b[a] == b[c] == b[d]:\n            return b[a]\n    return None\n\ndef mm(b, turn):\n    w = winner(b)\n    if w == "X": return 1\n    if w == "O": return -1\n    if " " not in b: return 0\n    scores = []\n    for i in range(9):\n        if b[i] == " ":\n            b[i] = turn\n            scores.append(mm(b, "O" if turn == "X" else "X"))\n            b[i] = " "\n    return max(scores) if turn == "X" else min(scores)\n\nboard = list("XX OO    ")\nbest = max(((mm(board[:i] + ["X"] + board[i+1:], "O"), i)\n            for i in range(9) if board[i] == " "))\nprint("TicTacToe best move index:", best[1], "score:", best[0])',
          explanation: {
            ar: "(1-6) فحص فائز على ثمانية خطوط. (8) Minimax بلوحة ودور. (9-12) نهائيات: فوز X ‏+1 وO ‏-1 وتعادل صفر. (13-18) تجربة كل خلية فارغة تكراريًا ثم التراجع عنها. (19) X يعظّم وO يصغّر. (21) لوحة بفوز فوري. (22-23) أفضل حركة وقيمتها. (24) طباعة الخلية 2 وقيمة 1.",
            en: "(1-6) Winner check over eight lines. (8) Minimax with board and turn. (9-12) Terminals: X win +1, O win -1, draw 0. (13-18) Try each empty cell recursively then undo. (19) X maximizes, O minimizes. (21) Board with immediate win. (22-23) Best move and value. (24) Print cell 2, value 1.",
          },
          expectedOutput: "TicTacToe best move index: 2 score: 1",
        },
        table: {
          title: {
            ar: "جدول قرار: بحث خصومي أم غيره؟",
            en: "Decision table: adversarial search or other?",
          },
          headers: {
            ar: ["البيئة", "الأداة", "لماذا"],
            en: ["Environment", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خصم عقلاني صفري المجموع",
                "Minimax",
                "ضمان ضد أفضل رد",
              ],
              cellsEn: [
                "Rational zero-sum opponent",
                "Minimax",
                "Guarantee vs best reply",
              ],
            },
            {
              cellsAr: [
                "شجرة عملاقة كالشطرنج",
                "ألفا-بيتا + تقييم",
                "تقليم وعمق محدود",
              ],
              cellsEn: [
                "Giant tree like chess",
                "Alpha-beta + evaluation",
                "Pruning, limited depth",
              ],
            },
            {
              cellsAr: [
                "خصم عشوائي أو طبيعة",
                "قيمة متوقعة واحتمالات",
                "لا عقلانية خصم تفترض",
              ],
              cellsEn: [
                "Random opponent or nature",
                "Expectation and probabilities",
                "No opponent rationality assumed",
              ],
            },
            {
              cellsAr: ["لا خصم ومسار أمثل", "A*", "هدف ثابت لا يرد"],
              cellsEn: [
                "No opponent, optimal path",
                "A*",
                "Fixed goal does not reply",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قيمة Minimax ضمان لا توقع",
            en: "Note: minimax value is a guarantee, not a prediction",
          },
          body: {
            ar: "القيمة 4 تعني أنك تضمن 4 على الأقل ضد أي خصم، لا أن النتيجة ستكون 4 حتمًا. ضد خصم ضعيف قد تحصد 8.",
            en: "Value 4 means you guarantee at least 4 against any opponent, not that the result will be exactly 4. Against a weak opponent you may collect 8.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار أكبر ورقة مباشرة",
          en: "Mistake: choosing the largest leaf directly",
        },
        body: {
          ar: "الخصم لن يمنحك إياها؛ اختر أكبر الأصغرات.",
          en: "Opponent will not grant it; choose largest of smallests.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض خصم غبي في تصميم آمن",
          en: "Mistake: assuming a stupid opponent in safe design",
        },
        body: {
          ar: "حركة رابحة ضد الغبي قد تخسر ضد العقلاني.",
          en: "A move winning vs stupid may lose vs rational.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحث كامل في شجرة شطرنج",
          en: "Mistake: full search of a chess tree",
        },
        body: {
          ar: "35^100 مستحيل؛ تقليم وتقييم إلزاميان.",
          en: "35^100 impossible; pruning and evaluation mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حركة مانعة للخسارة",
          en: "Exercise: loss-blocking move",
        },
        prompt: {
          ar: "لوحة O تهدد بالفوز: أوجد حركة X التي تمنع الخسارة بـMinimax.",
          en: "Board where O threatens to win: find X's move preventing loss with minimax.",
        },
        requirements: {
          ar: ["طباعة الحركة وقيمتها."],
          en: ["Print move and value."],
        },
        hint: {
          ar: "قيمة صفر تعني تعادلًا مضمونًا.",
          en: "Value zero means guaranteed draw.",
        },
        solution: {
          language: "python",
          code: 'def winner(b):\n    lines=[(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\n    for a,c,d in lines:\n        if b[a]!=" " and b[a]==b[c]==b[d]: return b[a]\ndef mm(b,turn):\n    w=winner(b)\n    if w=="X": return 1\n    if w=="O": return -1\n    if " " not in b: return 0\n    s=[]\n    for i in range(9):\n        if b[i]==" ":\n            b[i]=turn; s.append(mm(b,"O" if turn=="X" else "X")); b[i]=" "\n    return max(s) if turn=="X" else min(s)\nboard=list("OO X     ")\nbest=max(((mm(board[:i]+["X"]+board[i+1:],"O"),i) for i in range(9) if board[i]==" "))\nprint("block at", best[1], "value", best[0])',
          explanation: {
            ar: "سد الخلية 2 يمنع فوز O ويضمن التعادل على الأقل.",
            en: "Blocking cell 2 prevents O's win, guaranteeing at least a draw.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ عقد الشجرة",
          en: "Exercise: count tree nodes",
        },
        prompt: {
          ar: "قدّر عقد شجرة تفرع 9 عمق 9 مقابل تفرع 35 عمق 6 وقارن.",
          en: "Estimate nodes for branching 9 depth 9 vs branching 35 depth 6 and compare.",
        },
        requirements: {
          ar: ["استنتاج عن جدوى البحث الكامل."],
          en: ["Conclude on full-search feasibility."],
        },
        hint: {
          ar: "الأسّي يقرر الجدوى.",
          en: "Exponentials decide feasibility.",
        },
        solution: {
          language: "python",
          code: "print(9**9, 35**6)",
          explanation: {
            ar: "حتى عمق 6 شطرنجيًا أضخم من إكس-أو كاملة.",
            en: "Even depth-6 chess dwarfs complete tic-tac-toe.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صفرية المجموع تعني خصمًا يصغّر منفعتك عمدًا.",
      "MAX يعظّم وMIN يصغّر وقيمة الجذر ضمان.",
      "أكبر الأصغرات لا أكبر ورقة.",
      "بحث كامل ممكن في إكس-أو مستحيل في شطرنج.",
      "ضد خصم أضعف تربح أكثر لا أقل.",
    ],
    takeawaysEn: [
      "Zero-sum means an opponent deliberately minimizing your utility.",
      "MAX maximizes, MIN minimizes, root value is a guarantee.",
      "Largest of smallests, not largest leaf.",
      "Full search feasible in tic-tac-toe, impossible in chess.",
      "Against a weaker opponent you win more, never less.",
    ],
    glossary: [
      {
        term: "Zero-sum game",
        definition: {
          ar: "لعبة صفرية: ربحك خسارة خصمك.",
          en: "Your gain is opponent's loss.",
        },
      },
      {
        term: "Minimax value",
        definition: {
          ar: "قيمة مضمونة ضد أفضل خصم.",
          en: "Guaranteed value vs best opponent.",
        },
      },
      {
        term: "Terminal state",
        definition: {
          ar: "حالة نهائية بمنفعة معلومة.",
          en: "State with known utility.",
        },
      },
      {
        term: "Utility",
        definition: {
          ar: "منفعة نتيجة نهائية للاعب.",
          en: "Payoff of a terminal outcome.",
        },
      },
      {
        term: "Game tree",
        definition: {
          ar: "شجرة لعبة بكل الحركات والردود.",
          en: "All moves and replies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'def minimax(node, maximizing):\n    if isinstance(node, int):\n        return node\n    vals = [minimax(c, not maximizing) for c in node]\n    return max(vals) if maximizing else min(vals)\n\ngame = [[3, 5, 2], [9, 1, 7], [4, 6, 8]]\nprint("Minimax root (MAX chooses branch):", minimax(game, True),\n      "branch values:", [minimax(b, False) for b in game])',
    quiz: [
      {
        questionAr:
          "فروع بقيم بعد رد الخصم [2,1,4]. اختيار MAX وقيمته المضمونة؟",
        questionEn:
          "Branches valued after opponent reply [2,1,4]. MAX choice and guaranteed value?",
        optionsAr: [
          "الأول لأن فيه ورقة 5",
          "الفرع الثالث بقيمة 4",
          "الثاني لأن فيه 9",
          "أي فرع متساوٍ",
        ],
        optionsEn: [
          "First, it has leaf 5",
          "Third branch, value 4",
          "Second, it has 9",
          "Any, all equal",
        ],
        answer: 1,
        explanationAr: "أكبر الأصغرات هو الضمان.",
        explanationEn: "Largest of smallests is the guarantee.",
      },
      {
        questionAr:
          "لاعب Minimax خسر ضد خصم عقلاني في لعبة قيمتها صفر. الاستنتاج؟",
        questionEn:
          "A minimax player lost to a rational opponent in a value-zero game. Conclusion?",
        optionsAr: [
          "طبيعي تمامًا",
          "الخصم غش حتمًا",
          "خلل تنفيذ: قيمة صفر تعني تعادلًا مضمونًا على الأقل",
          "القيمة توقع لا ضمان",
        ],
        optionsEn: [
          "Completely normal",
          "Opponent certainly cheated",
          "Implementation bug: value zero guarantees at least a draw",
          "Value is prediction not guarantee",
        ],
        answer: 2,
        explanationAr: "الضمان رياضي إن صح التنفيذ.",
        explanationEn:
          "Guarantee is mathematical if implementation is correct.",
      },
      {
        questionAr: "لماذا لا بحث كامل في شطرنج؟",
        questionEn: "Why no full search in chess?",
        optionsAr: [
          "قواعد مجهولة",
          "لا منفعة نهائية",
          "خصم عشوائي",
          "تفرع 35 وعمق نحو 100 يعني شجرة مستحيلة",
        ],
        optionsEn: [
          "Unknown rules",
          "No terminal utility",
          "Random opponent",
          "Branching 35, depth about 100: impossible tree",
        ],
        answer: 3,
        explanationAr: "الأسّي يتجاوز أي حوسبة.",
        explanationEn: "Exponential exceeds any compute.",
      },
      {
        questionAr:
          "حركة تضمن تعادلًا وأخرى تربح إن أخطأ الخصم وتخسر إن أصاب. Minimax يختار؟",
        questionEn:
          "One move guarantees draw; another wins if opponent errs, loses if correct. Minimax picks?",
        optionsAr: [
          "المضمونة تعادلًا",
          "المغامرة دائمًا",
          "عشوائيًا",
          "الأكبر ورقة",
        ],
        optionsEn: [
          "The guaranteed draw",
          "The gamble always",
          "Randomly",
          "Largest leaf",
        ],
        answer: 0,
        explanationAr: "Minimax يعظّم الضمان ضد أفضل رد.",
        explanationEn: "Minimax maximizes guarantee vs best reply.",
      },
    ],
  },
  {
    slug: "alpha-beta-pruning-evaluation",
    titleAr:
      "تقليم ألفا-بيتا (Alpha-Beta Pruning) ودوال التقييم (Evaluation): شطرنج عملي بلا بحث كامل",
    titleEn:
      "Alpha-beta pruning and evaluation functions: practical chess without full search",
    summaryAr:
      "ألفا-بيتا يقطع فروعًا لا يمكن أن تغير القرار فيبحث أعمق بنفس الزمن، ودالة تقييم هيورستكية تقدّر موقفًا غير نهائي. ترتيب الحركات الجيد يجعل التقليم أقصى، وهكذا لعبت محركات الشطرنج عقودًا.",
    summaryEn:
      "Alpha-beta cuts branches that cannot change the decision, searching deeper in the same time, while a heuristic evaluation function estimates non-terminal positions. Good move ordering maximizes pruning—how chess engines played for decades.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "الدرس السابق: Minimax وشجرة لعبة.",
      "Python: تكرار ذاتي.",
    ],
    prerequisitesEn: [
      "Previous lesson: minimax and game trees.",
      "Python: recursion.",
    ],
    objectivesAr: [
      "تنفيذ ألفا-بيتا وعدّ العقد المقطوعة مقابل Minimax.",
      "شرح ألفا وبيتا كحدين يضيقان أثناء البحث.",
      "بناء دالة تقييم مادية وموقفية بسيطة.",
      "ربط ترتيب الحركات بكفاءة التقليم القصوى.",
      "تحديد حدود عمق وتقييم في محرك عملي.",
    ],
    objectivesEn: [
      "Implement alpha-beta and count pruned nodes vs minimax.",
      "Explain alpha and beta as bounds narrowing during search.",
      "Build a simple material and positional evaluation function.",
      "Link move ordering to maximal pruning efficiency.",
      "Set depth and evaluation limits in a practical engine.",
    ],
    explanationAr: [
      "لماذا تقليم؟ لأن فروعًا كاملة لا يمكن أن تؤثر في القرار: إن وجد MAX حركة تضمن 4، وفرع آخر أظهر أن الخصم يستطيع فرض 1، فلا حاجة لفحص بقية ردوده. ألفا أفضل ما ضمنه MAX، وبيتا أفضل ما ضمنه MIN، ومتى تقاطعا يُقطع الفرع.",
      "النتيجة نفس قيمة Minimax تمامًا بلا أي تقريب، لكن بعقد أقل بكثير. بترتيب حركات مثالي ينخفض التعقيد الفعال من b^m إلى نحو b^(m/2): ضعف العمق بنفس الزمن. ترتيب سيئ يقلل الفائدة، لذا ترتب المحركات الحركات الواعدة أولًا كالأسر والكش.",
      "حين لا نصل لنهاية اللعبة نحتاج دالة تقييم (Evaluation Function) تقدّر الموقف: مادة قطع، وحركة، وسلامة ملك، وبنية بيادق. التقييم هيورستك قد يخطئ، فالعمق الأكبر يصحح أخطاء التقييم الضحل.",
      "محرك عملي = ألفا-بيتا + ترتيب حركات + تقييم مدروس + جداول نقل (Transposition Tables) تتذكر مواقف مزارة. هكذا هزم Deep Blue كاسباروف 1997 قبل عصر التعلم العميق.",
    ],
    explanationEn: [
      "Why prune? Because whole branches cannot affect the decision: if MAX found a move guaranteeing 4, and another branch shows the opponent can force 1, no need to examine its remaining replies. Alpha is the best MAX has guaranteed, beta the best MIN has guaranteed; when they cross, cut the branch.",
      "The result is exactly the minimax value with no approximation, but far fewer nodes. With perfect move ordering, effective complexity drops from b^m to about b^(m/2): double the depth in the same time. Bad ordering reduces benefit, so engines order promising moves first like captures and checks.",
      "When we cannot reach game end we need an evaluation function estimating the position: piece material, mobility, king safety, pawn structure. Evaluation is a heuristic that can err; greater depth corrects shallow evaluation mistakes.",
      "A practical engine = alpha-beta + move ordering + careful evaluation + transposition tables remembering visited positions. That is how Deep Blue beat Kasparov in 1997, before the deep-learning era.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تقليم يقطع بلا تغيير نتيجة",
          en: "Start here: easy example first—pruning cuts without changing the result",
        },
        paragraphs: {
          ar: [
            "نفس شجرة الدرس السابق. ألفا-بيتا يعيد 4 نفسها لكن يفحص أوراقًا أقل. عدّ الأوراق المفحوصة في الطريقتين.",
            "رتّب الفروع من الأسوأ للأفضل ولاحظ قلة التقليم.",
          ],
          en: [
            "Same tree as last lesson. Alpha-beta returns the same 4 but examines fewer leaves. Count leaves examined both ways.",
            "Order branches worst-to-best and watch pruning shrink.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'game = [[3, 5, 2], [9, 1, 7], [4, 6, 8]]\nleaves = 0\n\ndef ab(node, maximizing, alpha, beta):\n    global leaves\n    if isinstance(node, int):\n        leaves += 1\n        return node\n    if maximizing:\n        value = -10**9\n        for c in node:\n            value = max(value, ab(c, False, alpha, beta))\n            alpha = max(alpha, value)\n            if alpha >= beta: break\n        return value\n    value = 10**9\n    for c in node:\n        value = min(value, ab(c, True, alpha, beta))\n        beta = min(beta, value)\n        if alpha >= beta: break\n    return value\n\nprint("alpha-beta value:", ab(game, True, -10**9, 10**9), "leaves:", leaves, "of 9")',
          explanation: {
            ar: "(1) الشجرة. (2) عداد أوراق. (4) دالة بألفا وبيتا. (6-8) ورقة تعد وتعيد قيمتها. (9-15) عقدة MAX تحدّث ألفا وتقطع إن تقاطع الحدان. (16-21) عقدة MIN تحدّث بيتا وتقطع بالمثل. (23) طباعة القيمة 4 و8 أوراق من 9: ورقة قُطعت بلا أثر.",
            en: "(1) Tree. (2) Leaf counter. (4) Function with alpha and beta. (6-8) Leaf counts and returns value. (9-15) MAX node updates alpha, cuts if bounds cross. (16-21) MIN node updates beta, cuts likewise. (23) Print value 4, 8 of 9 leaves: one pruned with no effect.",
          },
          expectedOutput: "alpha-beta value: 4 leaves: 8 of 9",
        },
      },
      {
        title: {
          ar: "دالة تقييم مادية لموقف شطرنجي مصغر",
          en: "Material evaluation for a miniature chess position",
        },
        paragraphs: {
          ar: [
            "تقييم بسيط: مجموع قيم قطع الأبيض ناقص الأسود. موجب لصالح الأبيض. محركات حقيقية تضيف موقعًا وحركة وسلامة ملك.",
            "غيّر قطعة ولاحظ تأرجح التقييم.",
          ],
          en: [
            "Simple evaluation: sum of White piece values minus Black. Positive favors White. Real engines add position, mobility, king safety.",
            "Change a piece and watch evaluation swing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'values = {"P": 1, "N": 3, "B": 3, "R": 5, "Q": 9, "K": 0}\n\ndef evaluate(board):\n    score = 0\n    for piece in board:\n        if piece.isupper():\n            score += values[piece]\n        elif piece.islower():\n            score -= values[piece.upper()]\n    return score\n\nprint("eval QQ vs q:", evaluate("QQq"))\nprint("eval balanced:", evaluate("QRPqrp"))',
          explanation: {
            ar: "(1) قيم قطع تقليدية. (3) دالة التقييم. (4) نتيجة تبدأ صفرًا. (5-9) أبيض كبير يضيف وأسود صغير يطرح. (10) إعادة النتيجة. (12-13) وزيرتان ضد وزير يساوي +9، وموقف متوازن صفر.",
            en: "(1) Traditional piece values. (3) Evaluation function. (4) Score starts zero. (5-9) Uppercase White adds, lowercase Black subtracts. (10) Return score. (12-13) Two queens vs one equals +9; balanced position zero.",
          },
          expectedOutput: "eval QQ vs q: 9\neval balanced: 0",
        },
        table: {
          title: {
            ar: "جدول قرار: عمق أم تقييم؟",
            en: "Decision table: depth or evaluation?",
          },
          headers: {
            ar: ["القيد", "الاستثمار", "المبرر"],
            en: ["Constraint", "Invest in", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "زمن ثابت وترتيب جيد",
                "عمق أكبر بألفا-بيتا",
                "تقليم يجعل العمق رخيصًا",
              ],
              cellsEn: [
                "Fixed time, good ordering",
                "Greater depth via alpha-beta",
                "Pruning makes depth cheap",
              ],
            },
            {
              cellsAr: [
                "تقييم ضحل يخطئ تكتيكيًا",
                "عمق يصحح",
                "يرى الردود القسرية",
              ],
              cellsEn: [
                "Shallow evaluation errs tactically",
                "Depth corrects",
                "Sees forced replies",
              ],
            },
            {
              cellsAr: [
                "موقف استراتيجي هادئ",
                "تقييم أغنى",
                "عمق بلا فهم لا يكفي",
              ],
              cellsEn: [
                "Quiet strategic position",
                "Richer evaluation",
                "Depth without understanding insufficient",
              ],
            },
            {
              cellsAr: [
                "مواقف تتكرر بترتيبات مختلفة",
                "جدول نقل",
                "ذاكرة تمنع إعادة بحث",
              ],
              cellsEn: [
                "Positions repeat via different orders",
                "Transposition table",
                "Memory prevents re-search",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رتّب الحركات الواعدة أولًا دائمًا",
            en: "Tip: always order promising moves first",
          },
          body: {
            ar: "أسر وكش وحركات تاريخية ناجحة أولًا تجعل ألفا-بيتا يقترب من حدّه النظري الأفضل. الترتيب العشوائي يهدر نصف قوة التقليم.",
            en: "Captures, checks, and historically successful moves first bring alpha-beta near its theoretical best. Random ordering wastes half the pruning power.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار التقليم تقريبًا يغير النتيجة",
          en: "Mistake: treating pruning as approximation changing the result",
        },
        body: {
          ar: "ألفا-بيتا يعيد قيمة Minimax حرفيًا؛ المقطوع لا يؤثر يقينًا.",
          en: "Alpha-beta returns the exact minimax value; pruned parts provably cannot matter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم مادي فقط يضحي بموقف",
          en: "Mistake: material-only evaluation sacrificing position",
        },
        body: {
          ar: "قد يربح بيدقًا ويخسر ملكًا محاصرًا لا يراه التقييم.",
          en: "May win a pawn and lose a trapped king evaluation cannot see.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمق ثابت يقطع وسط تبادل قسري",
          en: "Mistake: fixed depth cutting mid forced exchange",
        },
        body: {
          ar: "تقييم وسط أسر متسلسل مضلل؛ بحث سكون يمد حتى الهدوء.",
          en: "Evaluating mid capture-sequence misleads; quiescence search extends to quiet.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أثر ترتيب الحركات",
          en: "Exercise: effect of move ordering",
        },
        prompt: {
          ar: "شغّل ألفا-بيتا على شجرة مرتبة جيدًا وأخرى معكوسة وقارن الأوراق.",
          en: "Run alpha-beta on a well-ordered tree and a reversed one; compare leaves.",
        },
        requirements: {
          ar: ["نفس القيمة في الحالتين."],
          en: ["Same value both ways."],
        },
        hint: {
          ar: "الترتيب يغير العمل لا النتيجة.",
          en: "Ordering changes work, not result.",
        },
        solution: {
          language: "python",
          code: 'def ab(node, mx, a, b, cnt):\n    if isinstance(node, int):\n        cnt[0]+=1; return node\n    if mx:\n        v=-10**9\n        for c in node:\n            v=max(v,ab(c,False,a,b,cnt)); a=max(a,v)\n            if a>=b: break\n        return v\n    v=10**9\n    for c in node:\n        v=min(v,ab(c,True,a,b,cnt)); b=min(b,v)\n        if a>=b: break\n    return v\nfor tree in [[[4,6,8],[3,5,2],[9,1,7]], [[9,1,7],[3,5,2],[4,6,8]]]:\n    cnt=[0]; print(ab(tree,True,-10**9,10**9,cnt), "leaves", cnt[0])',
          explanation: {
            ar: "فرع جيد أولًا يرفع ألفا مبكرًا فيقطع أكثر.",
            en: "Good branch first raises alpha early, pruning more.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم بحركة",
          en: "Exercise: evaluation with mobility",
        },
        prompt: {
          ar: "أضف مكافأة حركة: 0.1 لكل حركة قانونية فوق المادة.",
          en: "Add mobility bonus: 0.1 per legal move above material.",
        },
        requirements: {
          ar: ["مقارنة موقفين متساويي المادة."],
          en: ["Compare two equal-material positions."],
        },
        hint: {
          ar: "الحركة قوة موقفية حقيقية.",
          en: "Mobility is real positional strength.",
        },
        solution: {
          language: "python",
          code: "def evaluate(material, my_moves, opp_moves):\n    return material + 0.1 * (my_moves - opp_moves)\nprint(evaluate(0, 30, 20), evaluate(0, 20, 30))",
          explanation: {
            ar: "مادة متساوية وحركة أعلى تعني أفضلية.",
            en: "Equal material, higher mobility means advantage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ألفا-بيتا يقطع ما لا يؤثر ويعيد قيمة Minimax حرفيًا.",
      "ترتيب مثالي يخفض التعقيد إلى نحو b^(m/2).",
      "دالة التقييم تقدّر موقفًا غير نهائي وقد تخطئ.",
      "العمق يصحح التقييم والترتيب يصنع التقليم.",
      "محرك عملي: تقليم وترتيب وتقييم وجدول نقل.",
    ],
    takeawaysEn: [
      "Alpha-beta cuts what cannot matter, returning exact minimax value.",
      "Perfect ordering cuts complexity to about b^(m/2).",
      "Evaluation estimates non-terminal positions and can err.",
      "Depth corrects evaluation; ordering makes pruning.",
      "Practical engine: pruning, ordering, evaluation, transposition table.",
    ],
    glossary: [
      {
        term: "Alpha",
        definition: {
          ar: "ألفا: أفضل ما ضمنه MAX حتى الآن.",
          en: "Best MAX has guaranteed so far.",
        },
      },
      {
        term: "Beta",
        definition: {
          ar: "بيتا: أفضل ما ضمنه MIN حتى الآن.",
          en: "Best MIN has guaranteed so far.",
        },
      },
      {
        term: "Pruning",
        definition: {
          ar: "تقليم: قطع فرع لا يؤثر في القرار.",
          en: "Cutting a branch that cannot affect decision.",
        },
      },
      {
        term: "Evaluation function",
        definition: {
          ar: "دالة تقييم تقدّر موقفًا غير نهائي.",
          en: "Estimates a non-terminal position.",
        },
      },
      {
        term: "Transposition table",
        definition: {
          ar: "جدول نقل يتذكر مواقف مزارة.",
          en: "Remembers visited positions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'game = [[3, 5, 2], [9, 1, 7], [4, 6, 8]]\nleaves = 0\n\ndef ab(node, maximizing, alpha, beta):\n    global leaves\n    if isinstance(node, int):\n        leaves += 1\n        return node\n    if maximizing:\n        value = -10**9\n        for c in node:\n            value = max(value, ab(c, False, alpha, beta))\n            alpha = max(alpha, value)\n            if alpha >= beta: break\n        return value\n    value = 10**9\n    for c in node:\n        value = min(value, ab(c, True, alpha, beta))\n        beta = min(beta, value)\n        if alpha >= beta: break\n    return value\n\nprint("alpha-beta value:", ab(game, True, -10**9, 10**9), "leaves:", leaves, "of 9")',
    quiz: [
      {
        questionAr:
          "ألفا-بيتا أعاد قيمة مختلفة عن Minimax على نفس الشجرة. الاستنتاج؟",
        questionEn:
          "Alpha-beta returned a different value than minimax on the same tree. Conclusion?",
        optionsAr: [
          "تقريب مقصود",
          "ترتيب حركات",
          "خلل تنفيذ؛ التقليم لا يغير القيمة أبدًا",
          "عمق مختلف",
        ],
        optionsEn: [
          "Intended approximation",
          "Move ordering",
          "Implementation bug; pruning never changes the value",
          "Different depth",
        ],
        answer: 2,
        explanationAr: "المقطوع لا يؤثر يقينًا في القرار.",
        explanationEn: "Pruned parts provably cannot affect the decision.",
      },
      {
        questionAr:
          "محرك بطيء رغم ألفا-بيتا وترتيب عشوائي للحركات. الإصلاح الأول؟",
        questionEn:
          "Engine slow despite alpha-beta with random move ordering. First fix?",
        optionsAr: [
          "إلغاء التقليم",
          "تقييم أبسط",
          "عمق أقل دائمًا",
          "ترتيب واعد أولًا: أسر وكش",
        ],
        optionsEn: [
          "Remove pruning",
          "Simpler evaluation",
          "Always less depth",
          "Promising-first ordering: captures and checks",
        ],
        answer: 3,
        explanationAr: "الترتيب يصنع كفاءة التقليم.",
        explanationEn: "Ordering makes pruning efficiency.",
      },
      {
        questionAr:
          "تقييم مادي اختار ربح بيدق وخسر بمات قسري بعد 3 حركات. العلاج؟",
        questionEn:
          "Material evaluation won a pawn, lost by forced mate in 3. Cure?",
        optionsAr: [
          "عمق أكبر يرى الردود القسرية",
          "قيم قطع أكبر",
          "إلغاء Minimax",
          "عشوائية",
        ],
        optionsEn: [
          "Greater depth seeing forced replies",
          "Larger piece values",
          "Remove minimax",
          "Randomness",
        ],
        answer: 0,
        explanationAr: "العمق يصحح عمى التقييم الضحل.",
        explanationEn: "Depth corrects shallow evaluation blindness.",
      },
      {
        questionAr: "متى يُقطع فرع في ألفا-بيتا؟",
        questionEn: "When is a branch pruned in alpha-beta?",
        optionsAr: [
          "عند أول ورقة صغيرة",
          "حين يتقاطع حدا ألفا وبيتا فلا يمكن أن يؤثر في القرار",
          "عشوائيًا لتوفير زمن",
          "عند عمق ثابت فقط",
        ],
        optionsEn: [
          "At first small leaf",
          "When alpha and beta bounds cross so it cannot affect the decision",
          "Randomly to save time",
          "Only at fixed depth",
        ],
        answer: 1,
        explanationAr: "التقاطع يعني استحالة التأثير.",
        explanationEn: "Crossing means impossibility of influence.",
      },
    ],
  },
];
