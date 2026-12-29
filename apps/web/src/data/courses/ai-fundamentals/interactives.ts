import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for every AI Fundamentals lesson, keyed by course/lesson slug. */
export const aiFundamentalsInteractives: Record<string, LessonInteractive> = {
  "ai-fundamentals/what-is-ai-history-types": {
    title: {
      ar: "محاكاة: دورة إدراك وقرار وفعل",
      en: "Simulation: perceive-decide-act cycle",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "perceive",
        label: {
          ar: "الإدراك (Perception)",
          en: "Perception",
        },
        role: {
          ar: "حساسات ترى البيئة",
          en: "Sensors see the environment",
        },
        detail: {
          ar: "وكيل المكنسة يدرك مكانه وقذارته قبل أي قرار.",
          en: "Vacuum agent perceives location and dirt before any decision.",
        },
        examples: ['("A", True)', "sensor"],
        hue: 210,
      },
      {
        id: "decide",
        label: {
          ar: "القرار (Decision)",
          en: "Decision",
        },
        role: {
          ar: "اختيار فعل نحو هدف",
          en: "Choose an action toward a goal",
        },
        detail: {
          ar: "قاعدة أو بحث أو تعلم يختار بين بدائل بحسب الهدف.",
          en: "Rules, search, or learning choose among alternatives by goal.",
        },
        examples: ["SUCK?", "RIGHT?"],
        hue: 180,
      },
      {
        id: "act",
        label: {
          ar: "الفعل (Action)",
          en: "Action",
        },
        role: {
          ar: "مشغلات تغير العالم",
          en: "Actuators change the world",
        },
        detail: {
          ar: "الشفط أو التحرك يغير حالة الغرفة فعلًا.",
          en: "Sucking or moving actually changes room state.",
        },
        examples: ["SUCK", "RIGHT"],
        hue: 150,
      },
      {
        id: "learn",
        label: {
          ar: "التعلم (Learning)",
          en: "Learning",
        },
        role: {
          ar: "تحسين من تجربة",
          en: "Improve from experience",
        },
        detail: {
          ar: "أنظمة حديثة تعدل قرارها من بيانات ونتائج سابقة.",
          en: "Modern systems adjust decisions from data and past outcomes.",
        },
        examples: ["data", "feedback"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الإدراك (Perception)",
          en: "1 · Perception",
        },
        body: {
          ar: "وكيل المكنسة يدرك مكانه وقذارته قبل أي قرار.",
          en: "Vacuum agent perceives location and dirt before any decision.",
        },
        nodeIndex: 0,
        payload: '("A", True)',
      },
      {
        title: {
          ar: "2 · القرار (Decision)",
          en: "2 · Decision",
        },
        body: {
          ar: "قاعدة أو بحث أو تعلم يختار بين بدائل بحسب الهدف.",
          en: "Rules, search, or learning choose among alternatives by goal.",
        },
        nodeIndex: 1,
        payload: "SUCK?",
      },
      {
        title: {
          ar: "3 · الفعل (Action)",
          en: "3 · Action",
        },
        body: {
          ar: "الشفط أو التحرك يغير حالة الغرفة فعلًا.",
          en: "Sucking or moving actually changes room state.",
        },
        nodeIndex: 2,
        payload: "SUCK",
      },
      {
        title: {
          ar: "4 · التعلم (Learning)",
          en: "4 · Learning",
        },
        body: {
          ar: "أنظمة حديثة تعدل قرارها من بيانات ونتائج سابقة.",
          en: "Modern systems adjust decisions from data and past outcomes.",
        },
        nodeIndex: 3,
        payload: "data",
      },
    ],
  },
  "ai-fundamentals/rational-agents-environments-peas": {
    title: {
      ar: "محاكاة: صياغة PEAS وتصنيف بيئة",
      en: "Simulation: PEAS formulation and environment classification",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "perf",
        label: {
          ar: "الأداء (Performance)",
          en: "Performance",
        },
        role: {
          ar: "مقياس نجاح مركب",
          en: "Composite success measure",
        },
        detail: {
          ar: "سلامة ووقت وبطارية معًا لا نظافة فقط.",
          en: "Safety, time, and battery together, not cleanliness only.",
        },
        examples: ["safety", "time"],
        hue: 210,
      },
      {
        id: "env",
        label: {
          ar: "البيئة (Environment)",
          en: "Environment",
        },
        role: {
          ar: "عالم الوكيل وأبعاده",
          en: "Agent world and dimensions",
        },
        detail: {
          ar: "جزئية وعشوائية ومتسلسلة تعني صعوبة أعلى.",
          en: "Partial, stochastic, sequential means harder.",
        },
        examples: ["roads", "traffic"],
        hue: 180,
      },
      {
        id: "actuators",
        label: {
          ar: "المشغلات (Actuators)",
          en: "Actuators",
        },
        role: {
          ar: "ما يفعله الوكيل",
          en: "What the agent does",
        },
        detail: {
          ar: "مقود وفرامل أو شفط وتحرك.",
          en: "Steering and brakes, or suck and move.",
        },
        examples: ["brake", "steer"],
        hue: 150,
      },
      {
        id: "sensors",
        label: {
          ar: "الحساسات (Sensors)",
          en: "Sensors",
        },
        role: {
          ar: "ما يدركه الوكيل",
          en: "What the agent perceives",
        },
        detail: {
          ar: "كاميرات ورادار أو حساس قذارة.",
          en: "Cameras and radar, or a dirt sensor.",
        },
        examples: ["camera", "lidar"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الأداء (Performance)",
          en: "1 · Performance",
        },
        body: {
          ar: "سلامة ووقت وبطارية معًا لا نظافة فقط.",
          en: "Safety, time, and battery together, not cleanliness only.",
        },
        nodeIndex: 0,
        payload: "safety",
      },
      {
        title: {
          ar: "2 · البيئة (Environment)",
          en: "2 · Environment",
        },
        body: {
          ar: "جزئية وعشوائية ومتسلسلة تعني صعوبة أعلى.",
          en: "Partial, stochastic, sequential means harder.",
        },
        nodeIndex: 1,
        payload: "roads",
      },
      {
        title: {
          ar: "3 · المشغلات (Actuators)",
          en: "3 · Actuators",
        },
        body: {
          ar: "مقود وفرامل أو شفط وتحرك.",
          en: "Steering and brakes, or suck and move.",
        },
        nodeIndex: 2,
        payload: "brake",
      },
      {
        title: {
          ar: "4 · الحساسات (Sensors)",
          en: "4 · Sensors",
        },
        body: {
          ar: "كاميرات ورادار أو حساس قذارة.",
          en: "Cameras and radar, or a dirt sensor.",
        },
        nodeIndex: 3,
        payload: "camera",
      },
    ],
  },
  "ai-fundamentals/problem-formulation-search": {
    title: {
      ar: "محاكاة: من مسألة إلى فضاء حالة",
      en: "Simulation: from problem to state space",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "initial",
        label: {
          ar: "حالة ابتدائية (Initial)",
          en: "Initial state",
        },
        role: {
          ar: "نقطة الانطلاق",
          en: "Starting point",
        },
        detail: {
          ar: "وصف مجرد لما يهم فقط من العالم.",
          en: "Abstract description of only what matters.",
        },
        examples: ["A", "start"],
        hue: 210,
      },
      {
        id: "actions",
        label: {
          ar: "أفعال وانتقال (Actions)",
          en: "Actions & transition",
        },
        role: {
          ar: "خلفاء كل حالة",
          en: "Successors of each state",
        },
        detail: {
          ar: "نموذج انتقال يولد حالات جديدة وتكاليف.",
          en: "Transition model generates new states and costs.",
        },
        examples: ["A->B", "A->C"],
        hue: 180,
      },
      {
        id: "goal",
        label: {
          ar: "اختبار هدف (Goal Test)",
          en: "Goal test",
        },
        role: {
          ar: "هل وصلنا؟",
          en: "Have we arrived?",
        },
        detail: {
          ar: "شرط عددي صريح لا انطباع غامض.",
          en: "Explicit numeric condition, not vague impression.",
        },
        examples: ["F?", "goal"],
        hue: 150,
      },
      {
        id: "cost",
        label: {
          ar: "تكلفة مسار (Path Cost)",
          en: "Path cost",
        },
        role: {
          ar: "معنى الأمثل",
          en: "Meaning of optimal",
        },
        detail: {
          ar: "مجموع خطوات يحدد أرخص حل.",
          en: "Step sum defining cheapest solution.",
        },
        examples: ["g(n)", "418"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حالة ابتدائية (Initial)",
          en: "1 · Initial state",
        },
        body: {
          ar: "وصف مجرد لما يهم فقط من العالم.",
          en: "Abstract description of only what matters.",
        },
        nodeIndex: 0,
        payload: "A",
      },
      {
        title: {
          ar: "2 · أفعال وانتقال (Actions)",
          en: "2 · Actions & transition",
        },
        body: {
          ar: "نموذج انتقال يولد حالات جديدة وتكاليف.",
          en: "Transition model generates new states and costs.",
        },
        nodeIndex: 1,
        payload: "A->B",
      },
      {
        title: {
          ar: "3 · اختبار هدف (Goal Test)",
          en: "3 · Goal test",
        },
        body: {
          ar: "شرط عددي صريح لا انطباع غامض.",
          en: "Explicit numeric condition, not vague impression.",
        },
        nodeIndex: 2,
        payload: "F?",
      },
      {
        title: {
          ar: "4 · تكلفة مسار (Path Cost)",
          en: "4 · Path cost",
        },
        body: {
          ar: "مجموع خطوات يحدد أرخص حل.",
          en: "Step sum defining cheapest solution.",
        },
        nodeIndex: 3,
        payload: "g(n)",
      },
    ],
  },
  "ai-fundamentals/breadth-first-search": {
    title: {
      ar: "محاكاة: موجة BFS طبقة بعد طبقة",
      en: "Simulation: BFS wave layer by layer",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "tree",
    nodes: [
      {
        id: "a",
        label: {
          ar: "البداية A",
          en: "Start A",
        },
        role: {
          ar: "عمق صفر",
          en: "Depth zero",
        },
        detail: {
          ar: "تفحص أولًا قبل كل شيء.",
          en: "Checked before everything.",
        },
        examples: ["depth 0"],
        hue: 210,
      },
      {
        id: "bc",
        label: {
          ar: "طبقة B وC",
          en: "Layer B and C",
        },
        role: {
          ar: "عمق واحد",
          en: "Depth one",
        },
        detail: {
          ar: "كل الأقرب قبل الأبعد.",
          en: "All nearer before farther.",
        },
        examples: ["depth 1"],
        hue: 180,
      },
      {
        id: "def",
        label: {
          ar: "طبقة D وE وF",
          en: "Layer D, E, F",
        },
        role: {
          ar: "عمق اثنان",
          en: "Depth two",
        },
        detail: {
          ar: "الهدف F يظهر في طبقته الأدنى.",
          en: "Goal F appears at its minimum layer.",
        },
        examples: ["depth 2", "F"],
        hue: 150,
      },
      {
        id: "path",
        label: {
          ar: "المسار A-C-F",
          en: "Path A-C-F",
        },
        role: {
          ar: "أقل خطوات مضمون",
          en: "Fewest steps guaranteed",
        },
        detail: {
          ar: "روابط أب تستعيد أقصر مسار خطوات.",
          en: "Parent links reconstruct fewest-steps path.",
        },
        examples: ["2 steps"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · البداية A",
          en: "1 · Start A",
        },
        body: {
          ar: "تفحص أولًا قبل كل شيء.",
          en: "Checked before everything.",
        },
        nodeIndex: 0,
        payload: "depth 0",
      },
      {
        title: {
          ar: "2 · طبقة B وC",
          en: "2 · Layer B and C",
        },
        body: {
          ar: "كل الأقرب قبل الأبعد.",
          en: "All nearer before farther.",
        },
        nodeIndex: 1,
        payload: "depth 1",
      },
      {
        title: {
          ar: "3 · طبقة D وE وF",
          en: "3 · Layer D, E, F",
        },
        body: {
          ar: "الهدف F يظهر في طبقته الأدنى.",
          en: "Goal F appears at its minimum layer.",
        },
        nodeIndex: 2,
        payload: "depth 2",
      },
      {
        title: {
          ar: "4 · المسار A-C-F",
          en: "4 · Path A-C-F",
        },
        body: {
          ar: "روابط أب تستعيد أقصر مسار خطوات.",
          en: "Parent links reconstruct fewest-steps path.",
        },
        nodeIndex: 3,
        payload: "2 steps",
      },
    ],
  },
  "ai-fundamentals/depth-first-search-variants": {
    title: {
      ar: "محاكاة: غوص DFS وتراجع",
      en: "Simulation: DFS dive and backtrack",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "tree",
    nodes: [
      {
        id: "dive",
        label: {
          ar: "غوص A-B-D",
          en: "Dive A-B-D",
        },
        role: {
          ar: "فرع واحد عميقًا",
          en: "One branch deeply",
        },
        detail: {
          ar: "مكدس يدفع نحو أحدث خلف دائمًا.",
          en: "Stack always pushes toward newest successor.",
        },
        examples: ["stack", "LIFO"],
        hue: 210,
      },
      {
        id: "dead",
        label: {
          ar: "طريق مسدود D",
          en: "Dead end D",
        },
        role: {
          ar: "لا خلفاء",
          en: "No successors",
        },
        detail: {
          ar: "تراجع لأقرب بديل غير مجرب.",
          en: "Backtrack to nearest untried alternative.",
        },
        examples: ["backtrack"],
        hue: 180,
      },
      {
        id: "e",
        label: {
          ar: "تجربة E",
          en: "Try E",
        },
        role: {
          ar: "فرع شقيق",
          en: "Sibling branch",
        },
        detail: {
          ar: "من E يصل إلى F بلا ذاكرة جبهة.",
          en: "From E reaches F with no frontier memory.",
        },
        examples: ["E->F"],
        hue: 150,
      },
      {
        id: "ids",
        label: {
          ar: "تعمق تكراري",
          en: "Iterative deepening",
        },
        role: {
          ar: "حدود متزايدة",
          en: "Increasing limits",
        },
        detail: {
          ar: "ضمان BFS بذاكرة DFS.",
          en: "BFS guarantee with DFS memory.",
        },
        examples: ["l=0,1,2"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · غوص A-B-D",
          en: "1 · Dive A-B-D",
        },
        body: {
          ar: "مكدس يدفع نحو أحدث خلف دائمًا.",
          en: "Stack always pushes toward newest successor.",
        },
        nodeIndex: 0,
        payload: "stack",
      },
      {
        title: {
          ar: "2 · طريق مسدود D",
          en: "2 · Dead end D",
        },
        body: {
          ar: "تراجع لأقرب بديل غير مجرب.",
          en: "Backtrack to nearest untried alternative.",
        },
        nodeIndex: 1,
        payload: "backtrack",
      },
      {
        title: {
          ar: "3 · تجربة E",
          en: "3 · Try E",
        },
        body: {
          ar: "من E يصل إلى F بلا ذاكرة جبهة.",
          en: "From E reaches F with no frontier memory.",
        },
        nodeIndex: 2,
        payload: "E->F",
      },
      {
        title: {
          ar: "4 · تعمق تكراري",
          en: "4 · Iterative deepening",
        },
        body: {
          ar: "ضمان BFS بذاكرة DFS.",
          en: "BFS guarantee with DFS memory.",
        },
        nodeIndex: 3,
        payload: "l=0,1,2",
      },
    ],
  },
  "ai-fundamentals/uniform-cost-search": {
    title: {
      ar: "محاكاة: جبهة UCS تتوسع بالأرخص",
      en: "Simulation: UCS frontier expands cheapest",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "arad",
        label: {
          ar: "Arad صفر",
          en: "Arad zero",
        },
        role: {
          ar: "بداية g=0",
          en: "Start g=0",
        },
        detail: {
          ar: "طابور أولوية يرتب بالتكلفة الماضية.",
          en: "Priority queue orders by past cost.",
        },
        examples: ["g=0"],
        hue: 210,
      },
      {
        id: "tim",
        label: {
          ar: "Timisoara ‏118",
          en: "Timisoara 118",
        },
        role: {
          ar: "أرخص جبهة رغم انسداد",
          en: "Cheapest frontier despite dead end",
        },
        detail: {
          ar: "عمى اتجاه: لا حس بالمستقبل.",
          en: "Direction blindness: no future sense.",
        },
        examples: ["118"],
        hue: 180,
      },
      {
        id: "sibiu",
        label: {
          ar: "Sibiu ‏140",
          en: "Sibiu 140",
        },
        role: {
          ar: "ثاني أرخص",
          en: "Second cheapest",
        },
        detail: {
          ar: "منه Fagaras وRimnicu بأسعار مختلفة.",
          en: "From it Fagaras and Rimnicu at differing prices.",
        },
        examples: ["140"],
        hue: 150,
      },
      {
        id: "goal",
        label: {
          ar: "Bucharest ‏418",
          en: "Bucharest 418",
        },
        role: {
          ar: "أول إخراج أمثل",
          en: "First extraction optimal",
        },
        detail: {
          ar: "عبر Rimnicu وPitesti لا Fagaras.",
          en: "Via Rimnicu and Pitesti, not Fagaras.",
        },
        examples: ["418", "optimal"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · Arad صفر",
          en: "1 · Arad zero",
        },
        body: {
          ar: "طابور أولوية يرتب بالتكلفة الماضية.",
          en: "Priority queue orders by past cost.",
        },
        nodeIndex: 0,
        payload: "g=0",
      },
      {
        title: {
          ar: "2 · Timisoara ‏118",
          en: "2 · Timisoara 118",
        },
        body: {
          ar: "عمى اتجاه: لا حس بالمستقبل.",
          en: "Direction blindness: no future sense.",
        },
        nodeIndex: 1,
        payload: "118",
      },
      {
        title: {
          ar: "3 · Sibiu ‏140",
          en: "3 · Sibiu 140",
        },
        body: {
          ar: "منه Fagaras وRimnicu بأسعار مختلفة.",
          en: "From it Fagaras and Rimnicu at differing prices.",
        },
        nodeIndex: 2,
        payload: "140",
      },
      {
        title: {
          ar: "4 · Bucharest ‏418",
          en: "4 · Bucharest 418",
        },
        body: {
          ar: "عبر Rimnicu وPitesti لا Fagaras.",
          en: "Via Rimnicu and Pitesti, not Fagaras.",
        },
        nodeIndex: 3,
        payload: "418",
      },
    ],
  },
  "ai-fundamentals/greedy-best-first-astar": {
    title: {
      ar: "محاكاة: هيورستك يوجه A* نحو الهدف",
      en: "Simulation: heuristic guides A* to goal",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "g",
        label: {
          ar: "g(n) ماضٍ مدفوع",
          en: "g(n) paid past",
        },
        role: {
          ar: "تكلفة من البداية",
          en: "Cost from start",
        },
        detail: {
          ar: "ما دفع فعلًا لا يمكن تجاهله كالجشع.",
          en: "What was paid cannot be ignored like greedy.",
        },
        examples: ["g"],
        hue: 210,
      },
      {
        id: "h",
        label: {
          ar: "h(n) مستقبل مقدر",
          en: "h(n) estimated future",
        },
        role: {
          ar: "هيورستك متبقٍ",
          en: "Remaining heuristic",
        },
        detail: {
          ar: "مانهاتن أو خط مستقيم متفائل.",
          en: "Optimistic Manhattan or straight-line.",
        },
        examples: ["h", "Manhattan"],
        hue: 180,
      },
      {
        id: "f",
        label: {
          ar: "f=g+h",
          en: "f=g+h",
        },
        role: {
          ar: "تقدير مسار كامل",
          en: "Full path estimate",
        },
        detail: {
          ar: "أصغر f يوسع أولًا دائمًا.",
          en: "Smallest f always expands first.",
        },
        examples: ["f"],
        hue: 150,
      },
      {
        id: "goal",
        label: {
          ar: "هدف أمثل 8",
          en: "Optimal goal 8",
        },
        role: {
          ar: "تكلفة مضمونة بقبول h",
          en: "Guaranteed cost if h admissible",
        },
        detail: {
          ar: "17 عقدة موسعة في شبكة الجدران.",
          en: "17 expanded nodes in walled grid.",
        },
        examples: ["cost 8"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · g(n) ماضٍ مدفوع",
          en: "1 · g(n) paid past",
        },
        body: {
          ar: "ما دفع فعلًا لا يمكن تجاهله كالجشع.",
          en: "What was paid cannot be ignored like greedy.",
        },
        nodeIndex: 0,
        payload: "g",
      },
      {
        title: {
          ar: "2 · h(n) مستقبل مقدر",
          en: "2 · h(n) estimated future",
        },
        body: {
          ar: "مانهاتن أو خط مستقيم متفائل.",
          en: "Optimistic Manhattan or straight-line.",
        },
        nodeIndex: 1,
        payload: "h",
      },
      {
        title: {
          ar: "3 · f=g+h",
          en: "3 · f=g+h",
        },
        body: {
          ar: "أصغر f يوسع أولًا دائمًا.",
          en: "Smallest f always expands first.",
        },
        nodeIndex: 2,
        payload: "f",
      },
      {
        title: {
          ar: "4 · هدف أمثل 8",
          en: "4 · Optimal goal 8",
        },
        body: {
          ar: "17 عقدة موسعة في شبكة الجدران.",
          en: "17 expanded nodes in walled grid.",
        },
        nodeIndex: 3,
        payload: "cost 8",
      },
    ],
  },
  "ai-fundamentals/heuristics-admissibility-consistency": {
    title: {
      ar: "محاكاة: استرخاء يصنع هيورستك مقبولًا",
      en: "Simulation: relaxation makes admissible heuristic",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "real",
        label: {
          ar: "مسألة حقيقية",
          en: "Real problem",
        },
        role: {
          ar: "جدران وقيود كاملة",
          en: "Walls and full constraints",
        },
        detail: {
          ar: "تكلفة حقيقية مجهولة قبل بحث.",
          en: "True cost unknown before search.",
        },
        examples: ["walls"],
        hue: 210,
      },
      {
        id: "relax",
        label: {
          ar: "استرخاء قيود",
          en: "Relax constraints",
        },
        role: {
          ar: "حذف جدران",
          en: "Drop walls",
        },
        detail: {
          ar: "مسألة أسهل حلها حد أدنى.",
          en: "Easier problem whose solution lower-bounds.",
        },
        examples: ["no walls"],
        hue: 180,
      },
      {
        id: "h",
        label: {
          ar: "هيورستك مانهاتن",
          en: "Manhattan heuristic",
        },
        role: {
          ar: "لا يبالغ أبدًا",
          en: "Never overestimates",
        },
        detail: {
          ar: "مقبول فيبقى A* أمثل.",
          en: "Admissible, so A* stays optimal.",
        },
        examples: ["h<=true"],
        hue: 150,
      },
      {
        id: "weighted",
        label: {
          ar: "وزن w سرعة",
          en: "Weight w speed",
        },
        role: {
          ar: "خطأ محدود محسوب",
          en: "Computed bounded error",
        },
        detail: {
          ar: "w=2 عقد أقل وحل ضمن ضعف أمثل.",
          en: "w=2 fewer nodes, solution within twice optimal.",
        },
        examples: ["w=2"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مسألة حقيقية",
          en: "1 · Real problem",
        },
        body: {
          ar: "تكلفة حقيقية مجهولة قبل بحث.",
          en: "True cost unknown before search.",
        },
        nodeIndex: 0,
        payload: "walls",
      },
      {
        title: {
          ar: "2 · استرخاء قيود",
          en: "2 · Relax constraints",
        },
        body: {
          ar: "مسألة أسهل حلها حد أدنى.",
          en: "Easier problem whose solution lower-bounds.",
        },
        nodeIndex: 1,
        payload: "no walls",
      },
      {
        title: {
          ar: "3 · هيورستك مانهاتن",
          en: "3 · Manhattan heuristic",
        },
        body: {
          ar: "مقبول فيبقى A* أمثل.",
          en: "Admissible, so A* stays optimal.",
        },
        nodeIndex: 2,
        payload: "h<=true",
      },
      {
        title: {
          ar: "4 · وزن w سرعة",
          en: "4 · Weight w speed",
        },
        body: {
          ar: "w=2 عقد أقل وحل ضمن ضعف أمثل.",
          en: "w=2 fewer nodes, solution within twice optimal.",
        },
        nodeIndex: 3,
        payload: "w=2",
      },
    ],
  },
  "ai-fundamentals/local-search-hill-climbing": {
    title: {
      ar: "محاكاة: تسلق تلال وقمة محلية",
      en: "Simulation: hill climbing and local peak",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "start",
        label: {
          ar: "بداية عشوائية",
          en: "Random start",
        },
        role: {
          ar: "نقطة انطلاق",
          en: "Starting point",
        },
        detail: {
          ar: "حالة واحدة حالية فقط في الذاكرة.",
          en: "Only one current state in memory.",
        },
        examples: ["x=0"],
        hue: 210,
      },
      {
        id: "climb",
        label: {
          ar: "صعود لأفضل جار",
          en: "Climb to best neighbor",
        },
        role: {
          ar: "تحسن محلي متكرر",
          en: "Repeated local improvement",
        },
        detail: {
          ar: "كل خطوة لأعلى جار متاح.",
          en: "Each step to the highest available neighbor.",
        },
        examples: ["step"],
        hue: 180,
      },
      {
        id: "local",
        label: {
          ar: "قمة محلية 10",
          en: "Local peak 10",
        },
        role: {
          ar: "لا جار أفضل",
          en: "No better neighbor",
        },
        detail: {
          ar: "عالمية 30 بعيدة غير مرئية محليًا.",
          en: "Global 30 far away, locally invisible.",
        },
        examples: ["local max"],
        hue: 150,
      },
      {
        id: "restart",
        label: {
          ar: "إعادة بدء تنقذ",
          en: "Restart rescues",
        },
        role: {
          ar: "بدايات متعددة",
          en: "Multiple starts",
        },
        detail: {
          ar: "أفضل نتيجة من قمم كثيرة.",
          en: "Best result over many peaks.",
        },
        examples: ["restarts", "30"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بداية عشوائية",
          en: "1 · Random start",
        },
        body: {
          ar: "حالة واحدة حالية فقط في الذاكرة.",
          en: "Only one current state in memory.",
        },
        nodeIndex: 0,
        payload: "x=0",
      },
      {
        title: {
          ar: "2 · صعود لأفضل جار",
          en: "2 · Climb to best neighbor",
        },
        body: {
          ar: "كل خطوة لأعلى جار متاح.",
          en: "Each step to the highest available neighbor.",
        },
        nodeIndex: 1,
        payload: "step",
      },
      {
        title: {
          ar: "3 · قمة محلية 10",
          en: "3 · Local peak 10",
        },
        body: {
          ar: "عالمية 30 بعيدة غير مرئية محليًا.",
          en: "Global 30 far away, locally invisible.",
        },
        nodeIndex: 2,
        payload: "local max",
      },
      {
        title: {
          ar: "4 · إعادة بدء تنقذ",
          en: "4 · Restart rescues",
        },
        body: {
          ar: "أفضل نتيجة من قمم كثيرة.",
          en: "Best result over many peaks.",
        },
        nodeIndex: 3,
        payload: "restarts",
      },
    ],
  },
  "ai-fundamentals/minimax-adversarial-search": {
    title: {
      ar: "محاكاة: شجرة لعبة MAX وMIN",
      en: "Simulation: MAX and MIN game tree",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "tree",
    nodes: [
      {
        id: "root",
        label: {
          ar: "جذر MAX يختار",
          en: "Root MAX chooses",
        },
        role: {
          ar: "أكبر الأصغرات",
          en: "Largest of smallests",
        },
        detail: {
          ar: "يختار فرعًا يضمن 4.",
          en: "Chooses branch guaranteeing 4.",
        },
        examples: ["MAX", "4"],
        hue: 210,
      },
      {
        id: "min1",
        label: {
          ar: "فرع MIN قيمته 2",
          en: "MIN branch value 2",
        },
        role: {
          ar: "خصم يفرض الأصغر",
          en: "Opponent forces smallest",
        },
        detail: {
          ar: "أوراق 3 و5 و2 يختار الخصم 2.",
          en: "Leaves 3,5,2 opponent picks 2.",
        },
        examples: ["MIN", "2"],
        hue: 180,
      },
      {
        id: "min2",
        label: {
          ar: "فرع MIN قيمته 1",
          en: "MIN branch value 1",
        },
        role: {
          ar: "ورقة 9 وهمية",
          en: "Illusory leaf 9",
        },
        detail: {
          ar: "خصم عقلاني لن يمنح 9 أبدًا.",
          en: "Rational opponent never grants 9.",
        },
        examples: ["MIN", "1"],
        hue: 150,
      },
      {
        id: "min3",
        label: {
          ar: "فرع MIN قيمته 4",
          en: "MIN branch value 4",
        },
        role: {
          ar: "أفضل ضمان",
          en: "Best guarantee",
        },
        detail: {
          ar: "أوراق 4 و6 و8 أصغرها 4.",
          en: "Leaves 4,6,8 smallest is 4.",
        },
        examples: ["MIN", "4"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · جذر MAX يختار",
          en: "1 · Root MAX chooses",
        },
        body: {
          ar: "يختار فرعًا يضمن 4.",
          en: "Chooses branch guaranteeing 4.",
        },
        nodeIndex: 0,
        payload: "MAX",
      },
      {
        title: {
          ar: "2 · فرع MIN قيمته 2",
          en: "2 · MIN branch value 2",
        },
        body: {
          ar: "أوراق 3 و5 و2 يختار الخصم 2.",
          en: "Leaves 3,5,2 opponent picks 2.",
        },
        nodeIndex: 1,
        payload: "MIN",
      },
      {
        title: {
          ar: "3 · فرع MIN قيمته 1",
          en: "3 · MIN branch value 1",
        },
        body: {
          ar: "خصم عقلاني لن يمنح 9 أبدًا.",
          en: "Rational opponent never grants 9.",
        },
        nodeIndex: 2,
        payload: "MIN",
      },
      {
        title: {
          ar: "4 · فرع MIN قيمته 4",
          en: "4 · MIN branch value 4",
        },
        body: {
          ar: "أوراق 4 و6 و8 أصغرها 4.",
          en: "Leaves 4,6,8 smallest is 4.",
        },
        nodeIndex: 3,
        payload: "MIN",
      },
    ],
  },
  "ai-fundamentals/alpha-beta-pruning-evaluation": {
    title: {
      ar: "محاكاة: ألفا وبيتا يقطعان فرعًا",
      en: "Simulation: alpha and beta cut a branch",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "tree",
    nodes: [
      {
        id: "alpha",
        label: {
          ar: "ألفا ضمان MAX",
          en: "Alpha MAX guarantee",
        },
        role: {
          ar: "أفضل مضمون حتى الآن",
          en: "Best guaranteed so far",
        },
        detail: {
          ar: "يرتفع كلما وجد MAX أفضل.",
          en: "Rises whenever MAX finds better.",
        },
        examples: ["alpha"],
        hue: 210,
      },
      {
        id: "beta",
        label: {
          ar: "بيتا ضمان MIN",
          en: "Beta MIN guarantee",
        },
        role: {
          ar: "أفضل خصم حتى الآن",
          en: "Opponent best so far",
        },
        detail: {
          ar: "ينخفض كلما وجد MIN أصغر.",
          en: "Falls whenever MIN finds smaller.",
        },
        examples: ["beta"],
        hue: 180,
      },
      {
        id: "cut",
        label: {
          ar: "تقاطع يعني قطع",
          en: "Crossing means cut",
        },
        role: {
          ar: "فرع لا يؤثر يقينًا",
          en: "Branch provably cannot matter",
        },
        detail: {
          ar: "نفس قيمة Minimax بعمل أقل.",
          en: "Same minimax value, less work.",
        },
        examples: ["prune"],
        hue: 150,
      },
      {
        id: "eval",
        label: {
          ar: "تقييم موقف",
          en: "Position evaluation",
        },
        role: {
          ar: "مادة وموقع وحركة",
          en: "Material, position, mobility",
        },
        detail: {
          ar: "تقدير غير نهائي عند حد عمق.",
          en: "Non-terminal estimate at depth limit.",
        },
        examples: ["eval"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ألفا ضمان MAX",
          en: "1 · Alpha MAX guarantee",
        },
        body: {
          ar: "يرتفع كلما وجد MAX أفضل.",
          en: "Rises whenever MAX finds better.",
        },
        nodeIndex: 0,
        payload: "alpha",
      },
      {
        title: {
          ar: "2 · بيتا ضمان MIN",
          en: "2 · Beta MIN guarantee",
        },
        body: {
          ar: "ينخفض كلما وجد MIN أصغر.",
          en: "Falls whenever MIN finds smaller.",
        },
        nodeIndex: 1,
        payload: "beta",
      },
      {
        title: {
          ar: "3 · تقاطع يعني قطع",
          en: "3 · Crossing means cut",
        },
        body: {
          ar: "نفس قيمة Minimax بعمل أقل.",
          en: "Same minimax value, less work.",
        },
        nodeIndex: 2,
        payload: "prune",
      },
      {
        title: {
          ar: "4 · تقييم موقف",
          en: "4 · Position evaluation",
        },
        body: {
          ar: "تقدير غير نهائي عند حد عمق.",
          en: "Non-terminal estimate at depth limit.",
        },
        nodeIndex: 3,
        payload: "eval",
      },
    ],
  },
  "ai-fundamentals/propositional-logic": {
    title: {
      ar: "محاكاة: نموذج يصدّق قاعدة معرفة",
      en: "Simulation: a model satisfying a KB",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "symbols",
        label: {
          ar: "رموز قضايا",
          en: "Proposition symbols",
        },
        role: {
          ar: "مطر ومبتل وحفرة",
          en: "Rain, wet, pit",
        },
        detail: {
          ar: "كل رمز صدق أو كذب في نموذج.",
          en: "Each symbol true or false in a model.",
        },
        examples: ["Rain", "Wet"],
        hue: 210,
      },
      {
        id: "connect",
        label: {
          ar: "روابط منطقية",
          en: "Logical connectives",
        },
        role: {
          ar: "استلزام واقتران ونفي",
          en: "Implication, conjunction, negation",
        },
        detail: {
          ar: "تبني جملًا مركبة بمعنى جدول صدق.",
          en: "Build compound sentences by truth table.",
        },
        examples: ["=>", "and"],
        hue: 180,
      },
      {
        id: "model",
        label: {
          ar: "نموذج تعيين",
          en: "Model assignment",
        },
        role: {
          ar: "قيم لكل رمز",
          en: "Values for every symbol",
        },
        detail: {
          ar: "نموذج يصدّق KB أو يكذّبها.",
          en: "A model satisfies or falsifies KB.",
        },
        examples: ["model"],
        hue: 150,
      },
      {
        id: "entail",
        label: {
          ar: "استلزام شامل",
          en: "Entailment over all",
        },
        role: {
          ar: "كل نماذج KB تصدّق نتيجة",
          en: "All KB models satisfy conclusion",
        },
        detail: {
          ar: "ضمان منطقي لا تخمين.",
          en: "Logical guarantee, not guessing.",
        },
        examples: ["KB |= a"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رموز قضايا",
          en: "1 · Proposition symbols",
        },
        body: {
          ar: "كل رمز صدق أو كذب في نموذج.",
          en: "Each symbol true or false in a model.",
        },
        nodeIndex: 0,
        payload: "Rain",
      },
      {
        title: {
          ar: "2 · روابط منطقية",
          en: "2 · Logical connectives",
        },
        body: {
          ar: "تبني جملًا مركبة بمعنى جدول صدق.",
          en: "Build compound sentences by truth table.",
        },
        nodeIndex: 1,
        payload: "=>",
      },
      {
        title: {
          ar: "3 · نموذج تعيين",
          en: "3 · Model assignment",
        },
        body: {
          ar: "نموذج يصدّق KB أو يكذّبها.",
          en: "A model satisfies or falsifies KB.",
        },
        nodeIndex: 2,
        payload: "model",
      },
      {
        title: {
          ar: "4 · استلزام شامل",
          en: "4 · Entailment over all",
        },
        body: {
          ar: "ضمان منطقي لا تخمين.",
          en: "Logical guarantee, not guessing.",
        },
        nodeIndex: 3,
        payload: "KB |= a",
      },
    ],
  },
  "ai-fundamentals/propositional-inference-resolution": {
    title: {
      ar: "محاكاة: سلسلة اشتقاق وحل تناقض",
      en: "Simulation: derivation chain and resolution contradiction",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "facts",
        label: {
          ar: "حقائق ابتدائية",
          en: "Initial facts",
        },
        role: {
          ar: "مطر معلوم",
          en: "Rain known",
        },
        detail: {
          ar: "نقطة انطلاق سلسلة أمامية.",
          en: "Forward chaining starting point.",
        },
        examples: ["Rain"],
        hue: 210,
      },
      {
        id: "rules",
        label: {
          ar: "قواعد استلزام",
          en: "Implication rules",
        },
        role: {
          ar: "مطر يعني مبتل",
          en: "Rain means wet",
        },
        detail: {
          ar: "Modus Ponens خطوة سليمة رخيصة.",
          en: "Modus ponens: cheap sound step.",
        },
        examples: ["Rain=>Wet"],
        hue: 180,
      },
      {
        id: "derive",
        label: {
          ar: "اشتقاق متسلسل",
          en: "Chained derivation",
        },
        role: {
          ar: "مبتل ثم زلق",
          en: "Wet then slippery",
        },
        detail: {
          ar: "تشبع حتى لا جديد.",
          en: "Saturation until nothing new.",
        },
        examples: ["Wet", "Slippery"],
        hue: 150,
      },
      {
        id: "resolve",
        label: {
          ar: "حل لتناقض فارغ",
          en: "Resolve to empty contradiction",
        },
        role: {
          ar: "إثبات كامل",
          en: "Complete proof",
        },
        detail: {
          ar: "نفي هدف ينهار لعبارة فارغة.",
          en: "Negated goal collapses to empty clause.",
        },
        examples: ["{}"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حقائق ابتدائية",
          en: "1 · Initial facts",
        },
        body: {
          ar: "نقطة انطلاق سلسلة أمامية.",
          en: "Forward chaining starting point.",
        },
        nodeIndex: 0,
        payload: "Rain",
      },
      {
        title: {
          ar: "2 · قواعد استلزام",
          en: "2 · Implication rules",
        },
        body: {
          ar: "Modus Ponens خطوة سليمة رخيصة.",
          en: "Modus ponens: cheap sound step.",
        },
        nodeIndex: 1,
        payload: "Rain=>Wet",
      },
      {
        title: {
          ar: "3 · اشتقاق متسلسل",
          en: "3 · Chained derivation",
        },
        body: {
          ar: "تشبع حتى لا جديد.",
          en: "Saturation until nothing new.",
        },
        nodeIndex: 2,
        payload: "Wet",
      },
      {
        title: {
          ar: "4 · حل لتناقض فارغ",
          en: "4 · Resolve to empty contradiction",
        },
        body: {
          ar: "نفي هدف ينهار لعبارة فارغة.",
          en: "Negated goal collapses to empty clause.",
        },
        nodeIndex: 3,
        payload: "{}",
      },
    ],
  },
  "ai-fundamentals/first-order-logic": {
    title: {
      ar: "محاكاة: مكمم يعمم على أشياء",
      en: "Simulation: quantifier generalizing over objects",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "objects",
        label: {
          ar: "أشياء نموذج",
          en: "Model objects",
        },
        role: {
          ar: "سقراط وأفلاطون وحجر",
          en: "Socrates, Plato, stone",
        },
        detail: {
          ar: "عالم أفراد لا قضايا معزولة.",
          en: "World of individuals, not isolated propositions.",
        },
        examples: ["Socrates"],
        hue: 210,
      },
      {
        id: "pred",
        label: {
          ar: "محمولات علاقات",
          en: "Predicate relations",
        },
        role: {
          ar: "إنسان وفانٍ ويحب",
          en: "Human, mortal, loves",
        },
        detail: {
          ar: "صدق على أشياء محددة.",
          en: "Truth over specific objects.",
        },
        examples: ["Human(x)"],
        hue: 180,
      },
      {
        id: "forall",
        label: {
          ar: "كل ∀ باستلزام",
          en: "All ∀ with implication",
        },
        role: {
          ar: "كل إنسان فانٍ",
          en: "Every human mortal",
        },
        detail: {
          ar: "قاعدة واحدة لآلاف أفراد.",
          en: "One rule for thousands of individuals.",
        },
        examples: ["forall"],
        hue: 150,
      },
      {
        id: "exists",
        label: {
          ar: "يوجد ∃ باقتران",
          en: "Some ∃ with conjunction",
        },
        role: {
          ar: "شاهد واحد يكفي",
          en: "One witness suffices",
        },
        detail: {
          ar: "طالب مجتهد موجود فعلًا.",
          en: "A diligent student actually exists.",
        },
        examples: ["exists"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أشياء نموذج",
          en: "1 · Model objects",
        },
        body: {
          ar: "عالم أفراد لا قضايا معزولة.",
          en: "World of individuals, not isolated propositions.",
        },
        nodeIndex: 0,
        payload: "Socrates",
      },
      {
        title: {
          ar: "2 · محمولات علاقات",
          en: "2 · Predicate relations",
        },
        body: {
          ar: "صدق على أشياء محددة.",
          en: "Truth over specific objects.",
        },
        nodeIndex: 1,
        payload: "Human(x)",
      },
      {
        title: {
          ar: "3 · كل ∀ باستلزام",
          en: "3 · All ∀ with implication",
        },
        body: {
          ar: "قاعدة واحدة لآلاف أفراد.",
          en: "One rule for thousands of individuals.",
        },
        nodeIndex: 2,
        payload: "forall",
      },
      {
        title: {
          ar: "4 · يوجد ∃ باقتران",
          en: "4 · Some ∃ with conjunction",
        },
        body: {
          ar: "طالب مجتهد موجود فعلًا.",
          en: "A diligent student actually exists.",
        },
        nodeIndex: 3,
        payload: "exists",
      },
    ],
  },
  "ai-fundamentals/knowledge-bases-unification-inference": {
    title: {
      ar: "محاكاة: توحيد يطابق قاعدة بحقيقة",
      en: "Simulation: unification matches rule to fact",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "rule",
        label: {
          ar: "قاعدة عامة",
          en: "General rule",
        },
        role: {
          ar: "كل إنسان فانٍ",
          en: "Every human mortal",
        },
        detail: {
          ar: "متغير x ينتظر ربطًا.",
          en: "Variable x awaits binding.",
        },
        examples: ["Human(x)"],
        hue: 210,
      },
      {
        id: "fact",
        label: {
          ar: "حقيقة محددة",
          en: "Specific fact",
        },
        role: {
          ar: "سقراط إنسان",
          en: "Socrates is human",
        },
        detail: {
          ar: "ثابت يطابق نمط مقدمة.",
          en: "Constant matching premise pattern.",
        },
        examples: ["Human(Socrates)"],
        hue: 180,
      },
      {
        id: "unify",
        label: {
          ar: "توحيد تعويض",
          en: "Unification substitution",
        },
        role: {
          ar: "x يساوي سقراط",
          en: "x equals Socrates",
        },
        detail: {
          ar: "فحص حدوث يمنع لانهائيًا.",
          en: "Occurs check prevents infinity.",
        },
        examples: ["x/Socrates"],
        hue: 150,
      },
      {
        id: "concl",
        label: {
          ar: "نتيجة مشتقة",
          en: "Derived conclusion",
        },
        role: {
          ar: "سقراط فانٍ",
          en: "Socrates is mortal",
        },
        detail: {
          ar: "معرفة جديدة لم تكتب صراحة.",
          en: "New knowledge never written explicitly.",
        },
        examples: ["Mortal(Socrates)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قاعدة عامة",
          en: "1 · General rule",
        },
        body: {
          ar: "متغير x ينتظر ربطًا.",
          en: "Variable x awaits binding.",
        },
        nodeIndex: 0,
        payload: "Human(x)",
      },
      {
        title: {
          ar: "2 · حقيقة محددة",
          en: "2 · Specific fact",
        },
        body: {
          ar: "ثابت يطابق نمط مقدمة.",
          en: "Constant matching premise pattern.",
        },
        nodeIndex: 1,
        payload: "Human(Socrates)",
      },
      {
        title: {
          ar: "3 · توحيد تعويض",
          en: "3 · Unification substitution",
        },
        body: {
          ar: "فحص حدوث يمنع لانهائيًا.",
          en: "Occurs check prevents infinity.",
        },
        nodeIndex: 2,
        payload: "x/Socrates",
      },
      {
        title: {
          ar: "4 · نتيجة مشتقة",
          en: "4 · Derived conclusion",
        },
        body: {
          ar: "معرفة جديدة لم تكتب صراحة.",
          en: "New knowledge never written explicitly.",
        },
        nodeIndex: 3,
        payload: "Mortal(Socrates)",
      },
    ],
  },
  "ai-fundamentals/semantic-networks-ontologies": {
    title: {
      ar: "محاكاة: وراثة عبر سلسلة تصنيف",
      en: "Simulation: inheritance through class chain",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "tree",
    nodes: [
      {
        id: "sparrow",
        label: {
          ar: "عصفور مثال",
          en: "Sparrow instance",
        },
        role: {
          ar: "is-a طائر",
          en: "is-a bird",
        },
        detail: {
          ar: "يرث طيران فئته افتراضيًا.",
          en: "Inherits class flying by default.",
        },
        examples: ["is_a"],
        hue: 210,
      },
      {
        id: "bird",
        label: {
          ar: "طائر فئة",
          en: "Bird class",
        },
        role: {
          ar: "يطير افتراضيًا",
          en: "Flies by default",
        },
        detail: {
          ar: "خاصية على فئة تنساب لأمثالها.",
          en: "Class property flows to instances.",
        },
        examples: ["can_fly"],
        hue: 180,
      },
      {
        id: "penguin",
        label: {
          ar: "بطريق استثناء",
          en: "Penguin exception",
        },
        role: {
          ar: "لا يطير صراحة",
          en: "Explicitly cannot fly",
        },
        detail: {
          ar: "أقرب خاصية تلغي الأبعد.",
          en: "Nearest property overrides farther.",
        },
        examples: ["exception"],
        hue: 150,
      },
      {
        id: "ontology",
        label: {
          ar: "أنطولوجيا رسمية",
          en: "Formal ontology",
        },
        role: {
          ar: "معنى آلي متفق",
          en: "Agreed machine meaning",
        },
        detail: {
          ar: "ثلاثيات RDF ومنطق OWL.",
          en: "RDF triples and OWL logic.",
        },
        examples: ["RDF", "OWL"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عصفور مثال",
          en: "1 · Sparrow instance",
        },
        body: {
          ar: "يرث طيران فئته افتراضيًا.",
          en: "Inherits class flying by default.",
        },
        nodeIndex: 0,
        payload: "is_a",
      },
      {
        title: {
          ar: "2 · طائر فئة",
          en: "2 · Bird class",
        },
        body: {
          ar: "خاصية على فئة تنساب لأمثالها.",
          en: "Class property flows to instances.",
        },
        nodeIndex: 1,
        payload: "can_fly",
      },
      {
        title: {
          ar: "3 · بطريق استثناء",
          en: "3 · Penguin exception",
        },
        body: {
          ar: "أقرب خاصية تلغي الأبعد.",
          en: "Nearest property overrides farther.",
        },
        nodeIndex: 2,
        payload: "exception",
      },
      {
        title: {
          ar: "4 · أنطولوجيا رسمية",
          en: "4 · Formal ontology",
        },
        body: {
          ar: "ثلاثيات RDF ومنطق OWL.",
          en: "RDF triples and OWL logic.",
        },
        nodeIndex: 3,
        payload: "RDF",
      },
    ],
  },
  "ai-fundamentals/rules-expert-systems": {
    title: {
      ar: "محاكاة: محرك قواعد يشرح قراره",
      en: "Simulation: rule engine explains decision",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "symptoms",
        label: {
          ar: "أعراض حقائق",
          en: "Symptom facts",
        },
        role: {
          ar: "حمى وسعال",
          en: "Fever and cough",
        },
        detail: {
          ar: "مدخلات سلسلة أمامية.",
          en: "Forward chaining inputs.",
        },
        examples: ["fever", "cough"],
        hue: 210,
      },
      {
        id: "rules",
        label: {
          ar: "قواعد خبير",
          en: "Expert rules",
        },
        role: {
          ar: "إذا أعراض فإن اشتباه",
          en: "If symptoms then suspicion",
        },
        detail: {
          ar: "معرفة خبير مرمزة إذا-فإن.",
          en: "Expert knowledge encoded if-then.",
        },
        examples: ["if-then"],
        hue: 180,
      },
      {
        id: "engine",
        label: {
          ar: "محرك استدلال",
          en: "Inference engine",
        },
        role: {
          ar: "يطلق قواعد متحققة",
          en: "Fires satisfied rules",
        },
        detail: {
          ar: "يفصل معرفة عن آلية تطبيق.",
          en: "Separates knowledge from application mechanism.",
        },
        examples: ["forward"],
        hue: 150,
      },
      {
        id: "explain",
        label: {
          ar: "شرح قرار",
          en: "Decision explanation",
        },
        role: {
          ar: "لماذا وكيف",
          en: "Why and how",
        },
        detail: {
          ar: "كل نتيجة مبررة بقاعدة وحقائق.",
          en: "Each conclusion justified by rule and facts.",
        },
        examples: ["why?"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أعراض حقائق",
          en: "1 · Symptom facts",
        },
        body: {
          ar: "مدخلات سلسلة أمامية.",
          en: "Forward chaining inputs.",
        },
        nodeIndex: 0,
        payload: "fever",
      },
      {
        title: {
          ar: "2 · قواعد خبير",
          en: "2 · Expert rules",
        },
        body: {
          ar: "معرفة خبير مرمزة إذا-فإن.",
          en: "Expert knowledge encoded if-then.",
        },
        nodeIndex: 1,
        payload: "if-then",
      },
      {
        title: {
          ar: "3 · محرك استدلال",
          en: "3 · Inference engine",
        },
        body: {
          ar: "يفصل معرفة عن آلية تطبيق.",
          en: "Separates knowledge from application mechanism.",
        },
        nodeIndex: 2,
        payload: "forward",
      },
      {
        title: {
          ar: "4 · شرح قرار",
          en: "4 · Decision explanation",
        },
        body: {
          ar: "كل نتيجة مبررة بقاعدة وحقائق.",
          en: "Each conclusion justified by rule and facts.",
        },
        nodeIndex: 3,
        payload: "why?",
      },
    ],
  },
  "ai-fundamentals/planning-strips": {
    title: {
      ar: "محاكاة: خطة STRIPS من حالة لهدف",
      en: "Simulation: STRIPS plan from state to goal",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "initial",
        label: {
          ar: "حالة ابتدائية",
          en: "Initial state",
        },
        role: {
          ar: "مكعبان على طاولة",
          en: "Two blocks on table",
        },
        detail: {
          ar: "قضايا صادقة مجموعة.",
          en: "Set of true propositions.",
        },
        examples: ["on A table"],
        hue: 210,
      },
      {
        id: "pickup",
        label: {
          ar: "فعل التقاط",
          en: "Pickup action",
        },
        role: {
          ar: "شروط وإضافة وحذف",
          en: "Preconditions, add, delete",
        },
        detail: {
          ar: "يمسك A ويحذف حريته وفراغ يد.",
          en: "Holds A, deletes clear and handempty.",
        },
        examples: ["pickup A"],
        hue: 180,
      },
      {
        id: "stack",
        label: {
          ar: "فعل تكديس",
          en: "Stack action",
        },
        role: {
          ar: "يضيف On(A,B)",
          en: "Adds On(A,B)",
        },
        detail: {
          ar: "هدف يتحقق بخطة فعلين.",
          en: "Goal achieved by two-action plan.",
        },
        examples: ["stack"],
        hue: 150,
      },
      {
        id: "monitor",
        label: {
          ar: "مراقبة تنفيذ",
          en: "Execution monitoring",
        },
        role: {
          ar: "انحراف يعني إعادة تخطيط",
          en: "Deviation means replan",
        },
        detail: {
          ar: "نموذج خاطئ يبطل خطة ورقية.",
          en: "Wrong model invalidates paper plan.",
        },
        examples: ["replan"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حالة ابتدائية",
          en: "1 · Initial state",
        },
        body: {
          ar: "قضايا صادقة مجموعة.",
          en: "Set of true propositions.",
        },
        nodeIndex: 0,
        payload: "on A table",
      },
      {
        title: {
          ar: "2 · فعل التقاط",
          en: "2 · Pickup action",
        },
        body: {
          ar: "يمسك A ويحذف حريته وفراغ يد.",
          en: "Holds A, deletes clear and handempty.",
        },
        nodeIndex: 1,
        payload: "pickup A",
      },
      {
        title: {
          ar: "3 · فعل تكديس",
          en: "3 · Stack action",
        },
        body: {
          ar: "هدف يتحقق بخطة فعلين.",
          en: "Goal achieved by two-action plan.",
        },
        nodeIndex: 2,
        payload: "stack",
      },
      {
        title: {
          ar: "4 · مراقبة تنفيذ",
          en: "4 · Execution monitoring",
        },
        body: {
          ar: "نموذج خاطئ يبطل خطة ورقية.",
          en: "Wrong model invalidates paper plan.",
        },
        nodeIndex: 3,
        payload: "replan",
      },
    ],
  },
  "ai-fundamentals/automated-reasoning-sat": {
    title: {
      ar: "محاكاة: نشر وحدة يحل قيودًا",
      en: "Simulation: unit propagation solves constraints",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "cnf",
        label: {
          ar: "عبارات CNF",
          en: "CNF clauses",
        },
        role: {
          ar: "قيود انفصالية",
          en: "Disjunctive constraints",
        },
        detail: {
          ar: "كل عبارة يجب إشباعها معًا.",
          en: "Every clause must be satisfied together.",
        },
        examples: ["CNF"],
        hue: 210,
      },
      {
        id: "unit",
        label: {
          ar: "عبارة وحيدة تفرض",
          en: "Unit clause forces",
        },
        role: {
          ar: "قيمة بلا خيار",
          en: "Value with no choice",
        },
        detail: {
          ar: "نشر وحدة يبسط كل العبارات.",
          en: "Unit propagation simplifies all clauses.",
        },
        examples: ["unit"],
        hue: 180,
      },
      {
        id: "guess",
        label: {
          ar: "تخمين وتراجع",
          en: "Guess and backtrack",
        },
        role: {
          ar: "متغير عند الحاجة فقط",
          en: "Variable only when needed",
        },
        detail: {
          ar: "تناقض يعني تراجعًا ذكيًا.",
          en: "Contradiction means smart backtrack.",
        },
        examples: ["DPLL"],
        hue: 150,
      },
      {
        id: "learn",
        label: {
          ar: "تعلم تعارض CDCL",
          en: "CDCL conflict learning",
        },
        role: {
          ar: "لا تكرار فشل",
          en: "Never repeat failure",
        },
        detail: {
          ar: "محلات ملايين متغيرات عمليًا.",
          en: "Solvers of millions of variables practically.",
        },
        examples: ["CDCL"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عبارات CNF",
          en: "1 · CNF clauses",
        },
        body: {
          ar: "كل عبارة يجب إشباعها معًا.",
          en: "Every clause must be satisfied together.",
        },
        nodeIndex: 0,
        payload: "CNF",
      },
      {
        title: {
          ar: "2 · عبارة وحيدة تفرض",
          en: "2 · Unit clause forces",
        },
        body: {
          ar: "نشر وحدة يبسط كل العبارات.",
          en: "Unit propagation simplifies all clauses.",
        },
        nodeIndex: 1,
        payload: "unit",
      },
      {
        title: {
          ar: "3 · تخمين وتراجع",
          en: "3 · Guess and backtrack",
        },
        body: {
          ar: "تناقض يعني تراجعًا ذكيًا.",
          en: "Contradiction means smart backtrack.",
        },
        nodeIndex: 2,
        payload: "DPLL",
      },
      {
        title: {
          ar: "4 · تعلم تعارض CDCL",
          en: "4 · CDCL conflict learning",
        },
        body: {
          ar: "محلات ملايين متغيرات عمليًا.",
          en: "Solvers of millions of variables practically.",
        },
        nodeIndex: 3,
        payload: "CDCL",
      },
    ],
  },
  "ai-fundamentals/classical-ai-to-machine-learning": {
    title: {
      ar: "محاكاة: نظام هجين حديث",
      en: "Simulation: modern hybrid system",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "perceive",
        label: {
          ar: "إدراك تعلم عميق",
          en: "Deep learning perception",
        },
        role: {
          ar: "يرى مشاة وعوائق",
          en: "Sees pedestrians and obstacles",
        },
        detail: {
          ar: "نمط بصري من بيانات موسومة.",
          en: "Visual pattern from labeled data.",
        },
        examples: ["vision"],
        hue: 210,
      },
      {
        id: "plan",
        label: {
          ar: "تخطيط بحث A*",
          en: "A* search planning",
        },
        role: {
          ar: "مسار أمثل حول عائق",
          en: "Optimal route around obstacle",
        },
        detail: {
          ar: "هيورستك مقبول وضمان تكلفة.",
          en: "Admissible heuristic, cost guarantee.",
        },
        examples: ["A*"],
        hue: 180,
      },
      {
        id: "verify",
        label: {
          ar: "تحقق قواعد سلامة",
          en: "Safety rule verification",
        },
        role: {
          ar: "حد سرعة لا يتجاوز",
          en: "Speed cap never overridden",
        },
        detail: {
          ar: "امتثال صريح قابل تدقيق.",
          en: "Explicit auditable compliance.",
        },
        examples: ["safety"],
        hue: 150,
      },
      {
        id: "act",
        label: {
          ar: "فعل آمن مشروح",
          en: "Safe explained action",
        },
        role: {
          ar: "قرار مبرر طبقيًا",
          en: "Layer-justified decision",
        },
        detail: {
          ar: "كل طبقة بعائلة ذكاء مناسبة.",
          en: "Each layer with fitting AI family.",
        },
        examples: ["hybrid"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إدراك تعلم عميق",
          en: "1 · Deep learning perception",
        },
        body: {
          ar: "نمط بصري من بيانات موسومة.",
          en: "Visual pattern from labeled data.",
        },
        nodeIndex: 0,
        payload: "vision",
      },
      {
        title: {
          ar: "2 · تخطيط بحث A*",
          en: "2 · A* search planning",
        },
        body: {
          ar: "هيورستك مقبول وضمان تكلفة.",
          en: "Admissible heuristic, cost guarantee.",
        },
        nodeIndex: 1,
        payload: "A*",
      },
      {
        title: {
          ar: "3 · تحقق قواعد سلامة",
          en: "3 · Safety rule verification",
        },
        body: {
          ar: "امتثال صريح قابل تدقيق.",
          en: "Explicit auditable compliance.",
        },
        nodeIndex: 2,
        payload: "safety",
      },
      {
        title: {
          ar: "4 · فعل آمن مشروح",
          en: "4 · Safe explained action",
        },
        body: {
          ar: "كل طبقة بعائلة ذكاء مناسبة.",
          en: "Each layer with fitting AI family.",
        },
        nodeIndex: 3,
        payload: "hybrid",
      },
    ],
  },
  "ai-fundamentals/capstone-intelligent-agent-project": {
    title: {
      ar: "محاكاة: مشروع وكيل متكامل",
      en: "Simulation: integrated agent project",
    },
    intro: {
      ar: "انقر أي عقدة لترى عملها، ثم شغّل الرحلة خطوة خطوة عبر محاكاة الدرس.",
      en: "Click any node to see its job, then play the journey step by step through the lesson simulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "peas",
        label: {
          ar: "صياغة PEAS",
          en: "PEAS formulation",
        },
        role: {
          ar: "أداء مركب وبيئة",
          en: "Composite performance and environment",
        },
        detail: {
          ar: "15 نقطة أساس مشروع.",
          en: "15 points project foundation.",
        },
        examples: ["PEAS", "15"],
        hue: 210,
      },
      {
        id: "astar",
        label: {
          ar: "مسار A* مقارن",
          en: "Compared A* route",
        },
        role: {
          ar: "هيورستك مقبول ضد UCS",
          en: "Admissible heuristic vs UCS",
        },
        detail: {
          ar: "25 نقطة بحث موثق.",
          en: "25 points documented search.",
        },
        examples: ["A*", "25"],
        hue: 180,
      },
      {
        id: "rules",
        label: {
          ar: "قواعد سلامة وشرح",
          en: "Safety rules and explanation",
        },
        role: {
          ar: "كل منع مبرر",
          en: "Every cap justified",
        },
        detail: {
          ar: "20 نقطة استدلال وشرح.",
          en: "20 points reasoning and explanation.",
        },
        examples: ["rules", "20"],
        hue: 150,
      },
      {
        id: "rubric",
        label: {
          ar: "سلّم 100 وإتقان",
          en: "100 rubric and mastery",
        },
        role: {
          ar: "بوابة 60 وإتقان 85",
          en: "60 gate, 85 mastery",
        },
        detail: {
          ar: "اختبارات وتقرير يكملان مشروعًا.",
          en: "Tests and report complete the project.",
        },
        examples: ["100", "85+"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صياغة PEAS",
          en: "1 · PEAS formulation",
        },
        body: {
          ar: "15 نقطة أساس مشروع.",
          en: "15 points project foundation.",
        },
        nodeIndex: 0,
        payload: "PEAS",
      },
      {
        title: {
          ar: "2 · مسار A* مقارن",
          en: "2 · Compared A* route",
        },
        body: {
          ar: "25 نقطة بحث موثق.",
          en: "25 points documented search.",
        },
        nodeIndex: 1,
        payload: "A*",
      },
      {
        title: {
          ar: "3 · قواعد سلامة وشرح",
          en: "3 · Safety rules and explanation",
        },
        body: {
          ar: "20 نقطة استدلال وشرح.",
          en: "20 points reasoning and explanation.",
        },
        nodeIndex: 2,
        payload: "rules",
      },
      {
        title: {
          ar: "4 · سلّم 100 وإتقان",
          en: "4 · 100 rubric and mastery",
        },
        body: {
          ar: "اختبارات وتقرير يكملان مشروعًا.",
          en: "Tests and report complete the project.",
        },
        nodeIndex: 3,
        payload: "100",
      },
    ],
  },
};
