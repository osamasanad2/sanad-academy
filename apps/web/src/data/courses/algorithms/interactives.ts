import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every Algorithms lesson, keyed by course/lesson slug. */
export const algorithmsLessonInteractives: Record<string, LessonInteractive> = {
  "algorithms/what-is-an-algorithm": {
    title: {
      ar: "محاكاة: رحلة خوارزمية الأكبر (Largest Algorithm Journey)",
      en: "Simulation: the largest-algorithm journey",
    },
    intro: {
      ar: "انقر كل عقدة لتتبّع الدرجات وهي تمر على ذاكرة «الأكبر حتى الآن».",
      en: "Click each node to follow grades passing through the “largest so far” memory.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: { ar: "المدخلات (Input)", en: "Input" },
        role: { ar: "قائمة الدرجات", en: "The grade list" },
        detail: {
          ar: "نبدأ بخمس درجات: 70 و85 و92 و64 و88. المدخلات واضحة ومحددة.",
          en: "We start with five grades: 70, 85, 92, 64, 88. The input is clear and definite.",
        },
        examples: ["[70, 85, 92, 64, 88]"],
        hue: 210,
      },
      {
        id: "memory",
        label: { ar: "الذاكرة (Memory)", en: "Memory" },
        role: { ar: "الأكبر حتى الآن", en: "Largest so far" },
        detail: {
          ar: "متغير واحد يحمل أكبر درجة رأيناها حتى اللحظة، يبدأ بأول درجة.",
          en: "One variable holds the largest grade seen so far, starting with the first grade.",
        },
        examples: ["largest = 70"],
        hue: 160,
      },
      {
        id: "compare",
        label: { ar: "المقارنة (Compare)", en: "Compare" },
        role: { ar: "هل الحالية أكبر؟", en: "Is the current larger?" },
        detail: {
          ar: "كل درجة تالية تُقارن بالذاكرة؛ إن كانت أكبر حدّثناها، وإلا تركناها.",
          en: "Each next grade is compared with memory; if larger we update, otherwise we leave it.",
        },
        examples: ["85 > 70 ?", "92 > 85 ?"],
        hue: 120,
      },
      {
        id: "output",
        label: { ar: "المخرجات (Output)", en: "Output" },
        role: { ar: "أكبر درجة", en: "The largest grade" },
        detail: {
          ar: "بعد آخر درجة تحمل الذاكرة الجواب النهائي: 92.",
          en: "After the last grade, memory holds the final answer: 92.",
        },
        examples: ["largest grade: 92"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "البداية", en: "The start" },
        body: {
          ar: "نضع أول درجة 70 في الذاكرة بوصفها الأكبر حتى الآن.",
          en: "We put the first grade, 70, in memory as the largest so far.",
        },
        nodeIndex: 0,
        payload: "70",
      },
      {
        title: { ar: "أول تحديث", en: "First update" },
        body: {
          ar: "الدرجة 85 أكبر من 70، فتصبح الذاكرة 85.",
          en: "Grade 85 beats 70, so memory becomes 85.",
        },
        nodeIndex: 1,
        payload: "85",
      },
      {
        title: { ar: "القمة", en: "The peak" },
        body: {
          ar: "الدرجة 92 أكبر من 85، فتصبح الذاكرة 92 ولا تتغير بعدها.",
          en: "Grade 92 beats 85, so memory becomes 92 and never changes after.",
        },
        nodeIndex: 2,
        payload: "92",
      },
      {
        title: { ar: "النتيجة", en: "The result" },
        body: {
          ar: "نطبع الذاكرة: أكبر درجة هي 92.",
          en: "We print memory: the largest grade is 92.",
        },
        nodeIndex: 3,
        payload: "92",
      },
    ],
  },
  "algorithms/pseudocode-and-tracing": {
    title: {
      ar: "محاكاة: من الكلمات إلى الكود (Words to Code)",
      en: "Simulation: from words to code",
    },
    intro: {
      ar: "انقر العقد لتتبّع تحويل الشيفرة الزائفة إلى كود وتتبّع قيمه.",
      en: "Click the nodes to follow pseudocode becoming code and its values being traced.",
    },
    layout: "flow",
    nodes: [
      {
        id: "words",
        label: { ar: "الشيفرة الزائفة (Pseudocode)", en: "Pseudocode" },
        role: { ar: "الفكرة بالكلمات", en: "The idea in words" },
        detail: {
          ar: "«ابدأ العدّاد صفرًا؛ لكل كلمة أطول من 3 زد واحدًا». لا قواعد لغة بعد.",
          en: "“Start the counter at zero; for each word longer than 3, add one”. No language rules yet.",
        },
        examples: ["count = 0", "for each word"],
        hue: 210,
      },
      {
        id: "code",
        label: { ar: "الكود (Code)", en: "Code" },
        role: { ar: "ترجمة سطر بسطر", en: "Line-by-line translation" },
        detail: {
          ar: "كل سطر كلامي يقابله سطر Python: for وif وcount = count + 1.",
          en: "Each spoken line matches a Python line: for, if, and count = count + 1.",
        },
        examples: ["for word in words:", "if len(word) > 3:"],
        hue: 160,
      },
      {
        id: "trace",
        label: { ar: "جدول التتبّع (Trace Table)", en: "Trace table" },
        role: { ar: "القيم على ورقة", en: "Values on paper" },
        detail: {
          ar: "نسجل count بعد كل كلمة: 0 ثم 1 ثم 1 ثم 2 قبل أي تشغيل.",
          en: "We record count after each word: 0, 1, 1, 2 before any run.",
        },
        examples: ["cat -> 0", "elephant -> 1"],
        hue: 120,
      },
      {
        id: "run",
        label: { ar: "التشغيل (Run)", en: "Run" },
        role: { ar: "مطابقة النتيجة", en: "Matching the result" },
        detail: {
          ar: "المخرجات 2 تطابق التتبّع اليدوي، فالفكرة سليمة.",
          en: "The output 2 matches the hand trace, so the idea is sound.",
        },
        examples: ["long words: 2"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "اكتب الفكرة", en: "Write the idea" },
        body: {
          ar: "ثلاث جمل: مدخلات وخطوات ومخرجات بالكلمات.",
          en: "Three sentences: input, steps, output in words.",
        },
        nodeIndex: 0,
        payload: "pseudocode",
      },
      {
        title: { ar: "ترجم", en: "Translate" },
        body: {
          ar: "حوّل كل سطر كلامي إلى سطر كود يقابله.",
          en: "Convert each spoken line into a matching code line.",
        },
        nodeIndex: 1,
        payload: "Python",
      },
      {
        title: { ar: "تتبّع", en: "Trace" },
        body: {
          ar: "قيم صغيرة وجدول يسجل كل متغير بعد كل خطوة.",
          en: "Small values and a table recording each variable after each step.",
        },
        nodeIndex: 2,
        payload: "count: 0,1,1,2",
      },
      {
        title: { ar: "تحقق", en: "Verify" },
        body: {
          ar: "قارن مخرجات التشغيل بتتبّعك اليدوي.",
          en: "Compare the run output with your hand trace.",
        },
        nodeIndex: 3,
        payload: "2 = 2",
      },
    ],
  },
  "algorithms/correctness-and-edge-cases": {
    title: {
      ar: "محاكاة: صيد الحالات الحدّية (Edge-Case Hunt)",
      en: "Simulation: the edge-case hunt",
    },
    intro: {
      ar: "انقر العقد لترى كيف تحمي الاختبارات والثابت خوارزميتك عند الحدود.",
      en: "Click the nodes to see how tests and the invariant protect your algorithm at the boundaries.",
    },
    layout: "flow",
    nodes: [
      {
        id: "normal",
        label: { ar: "المثال الطبيعي (Normal Case)", en: "Normal case" },
        role: { ar: "ينجح غالبًا", en: "Usually passes" },
        detail: {
          ar: "قائمة عادية تنجح حتى مع خوارزمية معطوبة، فلا تكتفِ بها.",
          en: "A normal list passes even with a broken algorithm, so do not settle for it.",
        },
        examples: ["[70, 85, 92] -> 92"],
        hue: 210,
      },
      {
        id: "edges",
        label: { ar: "الحالات الحدّية (Edge Cases)", en: "Edge cases" },
        role: { ar: "فارغ وواحد ومكرر", en: "Empty, single, duplicates" },
        detail: {
          ar: "[] و[7] و[5, 5, 5] و60 تمامًا: هنا تختبئ الأخطاء.",
          en: "[], [7], [5, 5, 5], and exactly 60: bugs hide here.",
        },
        examples: ["[]", "[7]", "60"],
        hue: 160,
      },
      {
        id: "tests",
        label: { ar: "الاختبارات (Tests)", en: "Tests" },
        role: { ar: "توقع مكتوب أولًا", en: "Written expectation first" },
        detail: {
          ar: "اكتب الجواب المتوقع قبل التشغيل وقارن؛ الفشل يكشف الخطأ.",
          en: "Write the expected answer before running and compare; failure reveals the bug.",
        },
        examples: ["expect None", "expect 7"],
        hue: 120,
      },
      {
        id: "invariant",
        label: { ar: "ثابت الحلقة (Invariant)", en: "Invariant" },
        role: { ar: "صحيح في كل دورة", en: "True every round" },
        detail: {
          ar: "«الأكبر حتى الآن» يبرهن الصحة لكل القوائم دفعة واحدة.",
          en: "“Largest so far” proves correctness for all lists at once.",
        },
        examples: ["largest so far"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "ابدأ بالطبيعي", en: "Start normal" },
        body: {
          ar: "مثال عادي يتحقق من الفكرة الأساسية.",
          en: "A normal example checks the basic idea.",
        },
        nodeIndex: 0,
        payload: "[70,85,92]",
      },
      {
        title: { ar: "اهجم على الحدود", en: "Attack the boundaries" },
        body: {
          ar: "فارغ وواحد ومكرر وقيمة الحد تمامًا.",
          en: "Empty, single, duplicates, and the exact boundary value.",
        },
        nodeIndex: 1,
        payload: "[] [7] 60",
      },
      {
        title: { ar: "قارن بالتوقع", en: "Compare with expectation" },
        body: {
          ar: "أي اختلاف مثال مضاد يصغّر حتى ترى الخطأ.",
          en: "Any mismatch is a counterexample to shrink until you see the bug.",
        },
        nodeIndex: 2,
        payload: "expect vs actual",
      },
      {
        title: { ar: "برهن بالثابت", en: "Prove with the invariant" },
        body: {
          ar: "جملة صحيحة كل دورة تعني صحة عند الانتهاء.",
          en: "A statement true every round means correctness at the end.",
        },
        nodeIndex: 3,
        payload: "largest so far",
      },
    ],
  },
  "algorithms/counting-steps-big-o": {
    title: {
      ar: "محاكاة: سباق النمو (Growth Race)",
      en: "Simulation: the growth race",
    },
    intro: {
      ar: "انقر العقد لترى كيف تتفرق أشكال النمو عندما تكبر البيانات.",
      en: "Click the nodes to see how growth shapes diverge as data grows.",
    },
    layout: "flow",
    nodes: [
      {
        id: "small",
        label: { ar: "بيانات صغيرة (Small Data)", en: "Small data" },
        role: { ar: "الكل سريع", en: "Everything is fast" },
        detail: {
          ar: "عند 5 عناصر تنتهي كل الخوارزميات بلمحة، فلا يظهر الفرق.",
          en: "At 5 items every algorithm finishes in a blink, so differences hide.",
        },
        examples: ["n = 5"],
        hue: 210,
      },
      {
        id: "double",
        label: { ar: "مضاعفة n (Double n)", en: "Double n" },
        role: { ar: "سؤال النمو", en: "The growth question" },
        detail: {
          ar: "ماذا يحدث للخطوات عند مضاعفة البيانات؟ هذا سؤال Big-O كله.",
          en: "What happens to steps when data doubles? That is the whole Big-O question.",
        },
        examples: ["n -> 2n"],
        hue: 160,
      },
      {
        id: "shapes",
        label: { ar: "الأشكال الخمسة (Five Shapes)", en: "Five shapes" },
        role: { ar: "من ثابت لتربيعي", en: "Constant to quadratic" },
        detail: {
          ar: "O(1) ثابت، O(log n) خطوة إضافية، O(n) تضاعف، O(n²) أربع مرات.",
          en: "O(1) constant, O(log n) one more step, O(n) doubles, O(n²) quadruples.",
        },
        examples: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        hue: 120,
      },
      {
        id: "million",
        label: { ar: "عند مليون (At a Million)", en: "At a million" },
        role: { ar: "الشكل يقرر", en: "Shape decides" },
        detail: {
          ar: "20 خطوة مقابل تريليون: اختيار الخوارزمية أهم من سرعة الجهاز.",
          en: "20 steps versus a trillion: algorithm choice beats machine speed.",
        },
        examples: ["20 vs 10^12"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "عدّ", en: "Count" },
        body: {
          ar: "عدّاد خطوات على مثال صغير يجعل الكلفة مرئية.",
          en: "A step counter on a small example makes cost visible.",
        },
        nodeIndex: 0,
        payload: "steps",
      },
      {
        title: { ar: "ضاعف", en: "Double" },
        body: {
          ar: "ضاعف n ولاحظ: تضاعف أم خطوة أم أربع مرات؟",
          en: "Double n and observe: double, plus one, or quadruple?",
        },
        nodeIndex: 1,
        payload: "n -> 2n",
      },
      {
        title: { ar: "سمِّ الشكل", en: "Name the shape" },
        body: {
          ar: "O(1) أو O(log n) أو O(n) أو O(n log n) أو O(n²).",
          en: "O(1), O(log n), O(n), O(n log n), or O(n²).",
        },
        nodeIndex: 2,
        payload: "O(n)",
      },
      {
        title: { ar: "قرر بالحجم", en: "Decide by size" },
        body: {
          ar: "اختر بحسب أكبر بيانات متوقعة لا أصغرها.",
          en: "Choose by the largest expected data, not the smallest.",
        },
        nodeIndex: 3,
        payload: "n = 10^6",
      },
    ],
  },
  "algorithms/linear-search": {
    title: {
      ar: "محاكاة: فحص واحدًا واحدًا (One by One)",
      en: "Simulation: one by one",
    },
    intro: {
      ar: "انقر العقد لتتبّع البحث الخطي وهو يفحص الأسماء حتى يجد الهدف.",
      en: "Click the nodes to follow linear search examining names until it finds the target.",
    },
    layout: "flow",
    nodes: [
      {
        id: "start",
        label: { ar: "البداية (Start)", en: "Start" },
        role: { ar: "أول عنصر", en: "First item" },
        detail: {
          ar: "نبدأ من الفهرس 0 ونفحص Sara: ليست الهدف.",
          en: "We start at index 0 and examine Sara: not the target.",
        },
        examples: ["i=0 Sara"],
        hue: 210,
      },
      {
        id: "scan",
        label: { ar: "الفحص (Scan)", en: "Scan" },
        role: { ar: "واحدًا واحدًا", en: "One by one" },
        detail: {
          ar: "Mohammed ثم Ali: كل فحص خطوة، والثابت أن الهدف ليس فيما فحصنا.",
          en: "Mohammed, then Ali: each examination is a step, and the invariant is the target is not among examined.",
        },
        examples: ["i=1", "i=2"],
        hue: 160,
      },
      {
        id: "found",
        label: { ar: "الوجود (Found)", en: "Found" },
        role: { ar: "تطابق عند 3", en: "Match at 3" },
        detail: {
          ar: "Noura عند الفهرس 3: نتوقف فورًا ونعيد 3.",
          en: "Noura at index 3: stop immediately and return 3.",
        },
        examples: ["return 3"],
        hue: 120,
      },
      {
        id: "absent",
        label: { ar: "الغياب (Absent)", en: "Absent" },
        role: { ar: "انتهت القائمة", en: "List ended" },
        detail: {
          ar: "إن انتهت القائمة دون تطابق نعيد ‎-1‎ اتفاقًا موثقًا.",
          en: "If the list ends without a match we return -1 by documented convention.",
        },
        examples: ["return -1"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "افحص", en: "Examine" },
        body: {
          ar: "قارن العنصر الحالي بالهدف.",
          en: "Compare the current item with the target.",
        },
        nodeIndex: 0,
        payload: "Sara?",
      },
      {
        title: { ar: "تقدّم", en: "Advance" },
        body: {
          ar: "لا تطابق: انتقل للعنصر التالي.",
          en: "No match: move to the next item.",
        },
        nodeIndex: 1,
        payload: "i+1",
      },
      {
        title: { ar: "تطابق", en: "Match" },
        body: {
          ar: "وجدنا Noura عند الفهرس 3 فتوقفنا.",
          en: "We found Noura at index 3 and stopped.",
        },
        nodeIndex: 2,
        payload: "return 3",
      },
      {
        title: { ar: "أو غياب", en: "Or absence" },
        body: {
          ar: "انتهاء القائمة دون تطابق يعني ‎-1‎.",
          en: "Ending without a match means -1.",
        },
        nodeIndex: 3,
        payload: "-1",
      },
    ],
  },
  "algorithms/binary-search": {
    title: {
      ar: "محاكاة: استبعاد النصف (Discard Half)",
      en: "Simulation: discard half",
    },
    intro: {
      ar: "انقر العقد لتتبّع النطاق وهو يتقلص نصفًا بعد نصف حتى الهدف.",
      en: "Click the nodes to follow the range shrinking half by half to the target.",
    },
    layout: "flow",
    nodes: [
      {
        id: "range",
        label: { ar: "النطاق الكامل (Full Range)", en: "Full range" },
        role: { ar: "lo=0 وhi=6", en: "lo=0 and hi=6" },
        detail: {
          ar: "سبعة أعداد مرتبة والهدف 50 داخل النطاق حتمًا إن وُجد.",
          en: "Seven sorted numbers; target 50 is inside the range if it exists.",
        },
        examples: ["[10..70]"],
        hue: 210,
      },
      {
        id: "mid1",
        label: { ar: "المنتصف 40 (Middle 40)", en: "Middle 40" },
        role: { ar: "أصغر من الهدف", en: "Smaller than target" },
        detail: {
          ar: "40 أصغر من 50، فالنصف الأيسر كله مستبعد ويصبح lo=4.",
          en: "40 is smaller than 50, so the whole left half is discarded and lo=4.",
        },
        examples: ["lo=4"],
        hue: 160,
      },
      {
        id: "mid2",
        label: { ar: "المنتصف 60 (Middle 60)", en: "Middle 60" },
        role: { ar: "أكبر من الهدف", en: "Larger than target" },
        detail: {
          ar: "60 أكبر من 50، فالنصف الأيمن مستبعد ويصبح hi=4.",
          en: "60 is larger than 50, so the right half is discarded and hi=4.",
        },
        examples: ["hi=4"],
        hue: 120,
      },
      {
        id: "found",
        label: { ar: "الهدف 50 (Target 50)", en: "Target 50" },
        role: { ar: "نطاق من عنصر", en: "One-item range" },
        detail: {
          ar: "يبقى عنصر واحد هو الهدف عند الفهرس 4.",
          en: "One item remains: the target at index 4.",
        },
        examples: ["return 4"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "افحص المنتصف", en: "Check the middle" },
        body: { ar: "40 أصغر من 50.", en: "40 is smaller than 50." },
        nodeIndex: 0,
        payload: "mid=40",
      },
      {
        title: { ar: "استبعد اليسار", en: "Discard left" },
        body: {
          ar: "كل الأيسر أصغر من 40 فلا هدف فيه.",
          en: "Everything left is smaller than 40, so no target there.",
        },
        nodeIndex: 1,
        payload: "lo=4",
      },
      {
        title: { ar: "افحص من جديد", en: "Check again" },
        body: {
          ar: "المنتصف 60 أكبر من 50.",
          en: "The middle 60 is larger than 50.",
        },
        nodeIndex: 2,
        payload: "mid=60",
      },
      {
        title: { ar: "استبعد اليمين ووجدنا", en: "Discard right, found" },
        body: {
          ar: "يبقى 50 وحده عند الفهرس 4.",
          en: "50 remains alone at index 4.",
        },
        nodeIndex: 3,
        payload: "return 4",
      },
    ],
  },
  "algorithms/simple-sorts": {
    title: {
      ar: "محاكاة: ثلاث طرق للترتيب (Three Ways to Sort)",
      en: "Simulation: three ways to sort",
    },
    intro: {
      ar: "انقر العقد لمقارنة الفقاعي والاختيار والإدراج على القائمة نفسها.",
      en: "Click the nodes to compare bubble, selection, and insertion on the same list.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: { ar: "القائمة (The List)", en: "The list" },
        role: { ar: "[5, 2, 4, 1] غير مرتبة", en: "[5, 2, 4, 1] unsorted" },
        detail: {
          ar: "نفس المدخلات لثلاث خوارزميات؛ النتيجة واحدة والطريق مختلف.",
          en: "Same input for three algorithms; one result, different paths.",
        },
        examples: ["[5, 2, 4, 1]"],
        hue: 210,
      },
      {
        id: "bubble",
        label: { ar: "الفقاعي (Bubble)", en: "Bubble" },
        role: { ar: "الأكبر يطفو", en: "Largest floats" },
        detail: {
          ar: "مبادلات جيران تطفو بـ5 إلى النهاية في أول مرور.",
          en: "Neighbor swaps float 5 to the end in the first pass.",
        },
        examples: ["[2, 4, 1, 5]"],
        hue: 160,
      },
      {
        id: "selection",
        label: { ar: "الاختيار (Selection)", en: "Selection" },
        role: { ar: "الأصغر أولًا", en: "Smallest first" },
        detail: {
          ar: "يجد 1 ويضعه أولًا، ثم 2، ثم الباقي مرتب.",
          en: "Finds 1 and places it first, then 2, then the rest is sorted.",
        },
        examples: ["[1, 2, 4, 5]"],
        hue: 120,
      },
      {
        id: "insertion",
        label: { ar: "الإدراج (Insertion)", en: "Insertion" },
        role: { ar: "كل عنصر في مكانه", en: "Each item in place" },
        detail: {
          ar: "يدرج 2 قبل 5، ثم 4 بينهما، ثم 1 في المقدمة.",
          en: "Inserts 2 before 5, then 4 between them, then 1 at the front.",
        },
        examples: ["[1, 2, 4, 5]"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "قارن الجيران", en: "Compare neighbors" },
        body: {
          ar: "الفقاعي يبادل كل جارين بترتيب خاطئ.",
          en: "Bubble swaps each out-of-order neighbor pair.",
        },
        nodeIndex: 0,
        payload: "[2,5,4,1]",
      },
      {
        title: { ar: "اختر الأصغر", en: "Select the smallest" },
        body: {
          ar: "الاختيار يضع 1 في مكانه النهائي أولًا.",
          en: "Selection places 1 in its final place first.",
        },
        nodeIndex: 1,
        payload: "[1,2,4,5]",
      },
      {
        title: { ar: "أدرج في المكان", en: "Insert in place" },
        body: {
          ar: "الإدراج يزيح الأكبر ويضع العنصر في فراغه.",
          en: "Insertion shifts larger items and places the item in its gap.",
        },
        nodeIndex: 2,
        payload: "key=1",
      },
      {
        title: { ar: "نتيجة واحدة", en: "One result" },
        body: {
          ar: "الثلاثة تنتهي بـ[1, 2, 4, 5] بكلف مختلفة.",
          en: "All three end at [1, 2, 4, 5] with different costs.",
        },
        nodeIndex: 3,
        payload: "O(n²)",
      },
    ],
  },
  "algorithms/recursion-from-zero": {
    title: {
      ar: "محاكاة: نزول المكدس وصعوده (Stack Down and Up)",
      en: "Simulation: the stack down and up",
    },
    intro: {
      ar: "انقر العقد لتتبّع نداءات sum_to(4) وهي تنزل للأساس وتعود بالأجوبة.",
      en: "Click the nodes to follow sum_to(4) calls descending to the base and returning with answers.",
    },
    layout: "tree",
    nodes: [
      {
        id: "call4",
        label: { ar: "نداء sum_to(4)", en: "Call sum_to(4)" },
        role: { ar: "ينتظر sum_to(3)", en: "Waits for sum_to(3)" },
        detail: {
          ar: "الإطار الأول: 4 زائد جواب الأصغر، فينتظر.",
          en: "First frame: 4 plus the smaller answer, so it waits.",
        },
        examples: ["4 + ?"],
        hue: 210,
      },
      {
        id: "call2",
        label: { ar: "نداءات أصغر (Smaller Calls)", en: "Smaller calls" },
        role: { ar: "3 ثم 2 ثم 1", en: "3, then 2, then 1" },
        detail: {
          ar: "كل نداء إطار جديد والمشكلة تصغر واحدًا كل مرة.",
          en: "Each call is a new frame and the problem shrinks by one each time.",
        },
        examples: ["3 + ?", "2 + ?", "1 + ?"],
        hue: 160,
      },
      {
        id: "base",
        label: { ar: "الأساس sum_to(0)", en: "Base sum_to(0)" },
        role: { ar: "جواب فوري 0", en: "Immediate answer 0" },
        detail: {
          ar: "أصغر مشكلة تُجاب دون نداء جديد، فيبدأ الصعود.",
          en: "The smallest problem answers with no new call, and ascent begins.",
        },
        examples: ["return 0"],
        hue: 120,
      },
      {
        id: "up",
        label: { ar: "الصعود بالأجوبة (Answers Return)", en: "Answers return" },
        role: { ar: "1 ثم 3 ثم 6 ثم 10", en: "1, then 3, then 6, then 10" },
        detail: {
          ar: "كل إطار يضيف رقمه لجواب الأصغر ويسلّم للأعلى.",
          en: "Each frame adds its number to the smaller answer and hands it up.",
        },
        examples: ["sum = 10"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "انزل", en: "Descend" },
        body: {
          ar: "نداءات متداخلة تصغر حتى الأساس.",
          en: "Nested calls shrink to the base.",
        },
        nodeIndex: 0,
        payload: "sum_to(4)",
      },
      {
        title: { ar: "الأساس يجيب", en: "Base answers" },
        body: {
          ar: "sum_to(0) تعيد 0 فورًا.",
          en: "sum_to(0) returns 0 immediately.",
        },
        nodeIndex: 1,
        payload: "return 0",
      },
      {
        title: { ar: "اصعد", en: "Ascend" },
        body: {
          ar: "الأجوبة تتجمع: 1 و3 و6 و10.",
          en: "Answers combine: 1, 3, 6, 10.",
        },
        nodeIndex: 2,
        payload: "+1 +2 +3 +4",
      },
      {
        title: { ar: "النتيجة", en: "Result" },
        body: {
          ar: "المجموع 10 وإطارات المكدس كلها رُفعت.",
          en: "The sum is 10 and all stack frames are lifted.",
        },
        nodeIndex: 3,
        payload: "10",
      },
    ],
  },
  "algorithms/divide-and-conquer-merge-sort": {
    title: {
      ar: "محاكاة: تقسيم ودمج (Split and Merge)",
      en: "Simulation: split and merge",
    },
    intro: {
      ar: "انقر العقد لتتبّع قائمة تنقسم لمفردات ثم تندمج مرتبة مستوى بعد مستوى.",
      en: "Click the nodes to follow a list splitting to singles then merging sorted level by level.",
    },
    layout: "tree",
    nodes: [
      {
        id: "split",
        label: { ar: "التقسيم (Split)", en: "Split" },
        role: { ar: "نصفين حتى المفردات", en: "Halves down to singles" },
        detail: {
          ar: "[5,2,4,1] تنقسم [5,2] و[4,1] ثم مفردات مرتبة بداهة.",
          en: "[5,2,4,1] splits into [5,2] and [4,1], then trivially sorted singles.",
        },
        examples: ["[5,2]", "[4,1]"],
        hue: 210,
      },
      {
        id: "merge1",
        label: { ar: "دمج صغير (Small Merge)", en: "Small merge" },
        role: { ar: "مؤشران وأصغر أولًا", en: "Two pointers, smaller first" },
        detail: {
          ar: "دمج [5] و[2] يعطي [2,5]، ودمج [4] و[1] يعطي [1,4].",
          en: "Merging [5] and [2] gives [2,5]; merging [4] and [1] gives [1,4].",
        },
        examples: ["[2,5]", "[1,4]"],
        hue: 160,
      },
      {
        id: "merge2",
        label: { ar: "دمج أخير (Final Merge)", en: "Final merge" },
        role: { ar: "خذ الأصغر من الأولين", en: "Take the smaller front" },
        detail: {
          ar: "من [2,5] و[1,4] نأخذ 1 ثم 2 ثم 4 ثم نلحق 5.",
          en: "From [2,5] and [1,4] take 1, then 2, then 4, then append 5.",
        },
        examples: ["[1,2,4,5]"],
        hue: 120,
      },
      {
        id: "cost",
        label: { ar: "الكلفة (Cost)", en: "Cost" },
        role: { ar: "n في log n مستوى", en: "n across log n levels" },
        detail: {
          ar: "كل مستوى يلمس كل عنصر مرة، والمستويات لوغاريتمية.",
          en: "Each level touches every item once; levels are logarithmic.",
        },
        examples: ["O(n log n)"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "قسّم", en: "Split" },
        body: {
          ar: "نصفان ذاتيان حتى عنصر مفرد.",
          en: "Recursive halves down to a single item.",
        },
        nodeIndex: 0,
        payload: "[5,2] [4,1]",
      },
      {
        title: { ar: "ادمج الصغير", en: "Merge small" },
        body: {
          ar: "مؤشران يأخذان الأصغر من الأولين.",
          en: "Two pointers take the smaller front.",
        },
        nodeIndex: 1,
        payload: "[2,5] [1,4]",
      },
      {
        title: { ar: "ادمج الكبير", en: "Merge big" },
        body: {
          ar: "نفس الخطوة على قوائم أكبر مرتبة.",
          en: "The same step on bigger sorted lists.",
        },
        nodeIndex: 2,
        payload: "[1,2,4,5]",
      },
      {
        title: { ar: "احسب", en: "Compute" },
        body: {
          ar: "مستويات log n في عمل n تساوي n log n.",
          en: "log n levels of n work equals n log n.",
        },
        nodeIndex: 3,
        payload: "O(n log n)",
      },
    ],
  },
  "algorithms/quicksort-and-choosing-sorts": {
    title: {
      ar: "محاكاة: محور يقسم العالم (A Pivot Splits the World)",
      en: "Simulation: a pivot splits the world",
    },
    intro: {
      ar: "انقر العقد لتتبّع تقسيمًا حول محور ثم فرز الجانبين ذاتيًا.",
      en: "Click the nodes to follow partitioning around a pivot, then sorting both sides recursively.",
    },
    layout: "tree",
    nodes: [
      {
        id: "pivot",
        label: { ar: "المحور 5 (Pivot 5)", en: "Pivot 5" },
        role: { ar: "أول عنصر مختار", en: "Chosen first item" },
        detail: {
          ar: "نختار 5 محورًا من [5,2,8,1,9,3] ونقسم الباقي حوله.",
          en: "We pick 5 as pivot from [5,2,8,1,9,3] and partition the rest around it.",
        },
        examples: ["pivot=5"],
        hue: 210,
      },
      {
        id: "partition",
        label: { ar: "التقسيم (Partition)", en: "Partition" },
        role: {
          ar: "أصغر يسارًا وأكبر يمينًا",
          en: "Smaller left, larger right",
        },
        detail: {
          ar: "اليسار [2,1,3] واليمين [8,9] والمحور في مكانه النهائي.",
          en: "Left [2,1,3], right [8,9], and the pivot in its final place.",
        },
        examples: ["[2,1,3] 5 [8,9]"],
        hue: 160,
      },
      {
        id: "recurse",
        label: { ar: "فرز الجانبين (Sort Sides)", en: "Sort sides" },
        role: { ar: "ذاتيًا بنفس الطريقة", en: "Recursively, same way" },
        detail: {
          ar: "كل جانب مشكلة أصغر: محور وتقسيم حتى المفردات.",
          en: "Each side is a smaller problem: pivot and partition down to singles.",
        },
        examples: ["[1,2,3]", "[8,9]"],
        hue: 120,
      },
      {
        id: "done",
        label: { ar: "مرتبة (Sorted)", en: "Sorted" },
        role: { ar: "بلا خطوة دمج", en: "No merge step" },
        detail: {
          ar: "الجمع يسارًا ومحورًا ويمينًا مرتب أصلًا بفضل التقسيم.",
          en: "Left plus pivot plus right is already sorted thanks to partitioning.",
        },
        examples: ["[1,2,3,5,8,9]"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "اختر محورًا", en: "Pick a pivot" },
        body: {
          ar: "5 من القائمة، ويفضل عشوائيًا عمليًا.",
          en: "5 from the list, preferably random in practice.",
        },
        nodeIndex: 0,
        payload: "pivot=5",
      },
      {
        title: { ar: "قسّم حوله", en: "Partition around it" },
        body: {
          ar: "أصغر يسارًا وأكبر أو يساوي يمينًا.",
          en: "Smaller left, larger or equal right.",
        },
        nodeIndex: 1,
        payload: "[2,1,3] 5 [8,9]",
      },
      {
        title: { ar: "افرِز الجانبين", en: "Sort both sides" },
        body: {
          ar: "ذاتيًا حتى عنصر مفرد أو فارغ.",
          en: "Recursively down to single or empty.",
        },
        nodeIndex: 2,
        payload: "[1,2,3] [8,9]",
      },
      {
        title: { ar: "اجمع بلا دمج", en: "Combine, no merge" },
        body: {
          ar: "المحور بين جانبين مرتبين حوله.",
          en: "The pivot sits between sides sorted around it.",
        },
        nodeIndex: 3,
        payload: "[1,2,3,5,8,9]",
      },
    ],
  },
  "algorithms/hashing-and-lookup": {
    title: {
      ar: "محاكاة: قفزة للخزانة (Jump to the Locker)",
      en: "Simulation: jump to the locker",
    },
    intro: {
      ar: "انقر العقد لتتبّع مفتاحًا يتحول لموضع جدول ويُجاب عنه فورًا.",
      en: "Click the nodes to follow a key becoming a table position answered instantly.",
    },
    layout: "flow",
    nodes: [
      {
        id: "key",
        label: { ar: "المفتاح (Key)", en: "Key" },
        role: { ar: "اسم أو رقم", en: "A name or number" },
        detail: {
          ar: "نسأل عن سعر book: المفتاح هو الاسم نفسه.",
          en: "We ask the price of book: the key is the name itself.",
        },
        examples: ['"book"'],
        hue: 210,
      },
      {
        id: "hash",
        label: { ar: "دالة التجزئة (Hash Function)", en: "Hash function" },
        role: { ar: "قاعدة ثابتة للموضع", en: "Fixed rule for position" },
        detail: {
          ar: "تحسب موضع الخزانة من المفتاح مباشرة دون فحص غيره.",
          en: "Computes the locker position from the key directly without examining others.",
        },
        examples: ["hash -> slot"],
        hue: 160,
      },
      {
        id: "slot",
        label: { ar: "الموضع (Slot)", en: "Slot" },
        role: { ar: "قيمة جاهزة", en: "Ready value" },
        detail: {
          ar: "في الموضع نجد 40 فورًا؛ تصادم نادر تعالجه المكتبة داخليًا.",
          en: "At the position we find 40 instantly; rare collisions are handled internally.",
        },
        examples: ["book: 40"],
        hue: 120,
      },
      {
        id: "answer",
        label: { ar: "الجواب (Answer)", en: "Answer" },
        role: { ar: "O(1) متوسط", en: "Average O(1)" },
        detail: {
          ar: "خطوات ثابتة مهما كبر الجدول، بلا ترتيب مضمون للقيم.",
          en: "Constant steps however large the table, with no guaranteed value order.",
        },
        examples: ["40"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "اسأل بالمفتاح", en: "Ask by key" },
        body: {
          ar: "book مفتاحنا في قاموس الأسعار.",
          en: "book is our key in the price dictionary.",
        },
        nodeIndex: 0,
        payload: '"book"',
      },
      {
        title: { ar: "احسب الموضع", en: "Compute position" },
        body: {
          ar: "دالة التجزئة تعطي رقم الخزانة مباشرة.",
          en: "The hash function gives the locker number directly.",
        },
        nodeIndex: 1,
        payload: "slot",
      },
      {
        title: { ar: "اقفز", en: "Jump" },
        body: {
          ar: "لا فحص لمنتجات أخرى أبدًا.",
          en: "No examining other products at all.",
        },
        nodeIndex: 2,
        payload: "O(1)",
      },
      {
        title: { ar: "خذ القيمة", en: "Take the value" },
        body: {
          ar: "40 جوابًا فوريًا بمتوسط ثابت.",
          en: "40 as an instant constant-average answer.",
        },
        nodeIndex: 3,
        payload: "40",
      },
    ],
  },
  "algorithms/two-pointers-sliding-window": {
    title: {
      ar: "محاكاة: مؤشران يقتربان (Pointers Closing In)",
      en: "Simulation: pointers closing in",
    },
    intro: {
      ar: "انقر العقد لتتبّع مؤشرين من الطرفين يستبعدان بضمان الترتيب حتى الزوج.",
      en: "Click the nodes to follow two pointers from the ends discarding with sortedness guarantee to the pair.",
    },
    layout: "flow",
    nodes: [
      {
        id: "ends",
        label: { ar: "الطرفان (The Ends)", en: "The ends" },
        role: { ar: "1 و10 مجموعهما 11", en: "1 and 10 sum 11" },
        detail: {
          ar: "أصغر من الهدف 12، فالأصغر 1 مستبعد نهائيًا.",
          en: "Below target 12, so the smallest 1 is permanently discarded.",
        },
        examples: ["1+10=11"],
        hue: 210,
      },
      {
        id: "left",
        label: { ar: "الأيسر يتقدم (Left Advances)", en: "Left advances" },
        role: { ar: "3 و10 مجموعهما 13", en: "3 and 10 sum 13" },
        detail: {
          ar: "أكبر من الهدف، فالأكبر 10 مستبعد نهائيًا.",
          en: "Above target, so the largest 10 is permanently discarded.",
        },
        examples: ["3+10=13"],
        hue: 160,
      },
      {
        id: "right",
        label: { ar: "الأيمن يتراجع (Right Retreats)", en: "Right retreats" },
        role: { ar: "3 و8 مجموعهما 11", en: "3 and 8 sum 11" },
        detail: {
          ar: "أصغر من الهدف، فـ3 مستبعد ويتقدم الأيسر.",
          en: "Below target, so 3 is discarded and the left advances.",
        },
        examples: ["3+8=11"],
        hue: 120,
      },
      {
        id: "pair",
        label: { ar: "الزوج (The Pair)", en: "The pair" },
        role: { ar: "4 و8 مجموعهما 12", en: "4 and 8 sum 12" },
        detail: {
          ar: "وجدنا الزوج بأربع خطوات بدل مقارنة كل الأزواج.",
          en: "Pair found in four steps instead of comparing all pairs.",
        },
        examples: ["4+8=12"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "اجمع الطرفين", en: "Sum the ends" },
        body: { ar: "1+10=11 أصغر من 12.", en: "1+10=11, below 12." },
        nodeIndex: 0,
        payload: "11",
      },
      {
        title: { ar: "استبعد الأصغر", en: "Discard the smallest" },
        body: {
          ar: "حتى أكبر شريك لم يكفِ مع 1.",
          en: "Even the largest partner was not enough with 1.",
        },
        nodeIndex: 1,
        payload: "left+1",
      },
      {
        title: { ar: "استبعد الأكبر", en: "Discard the largest" },
        body: {
          ar: "3+10=13 أكبر، فـ10 خارج الحل.",
          en: "3+10=13 is above, so 10 is out of the solution.",
        },
        nodeIndex: 2,
        payload: "right-1",
      },
      {
        title: { ar: "وجدنا", en: "Found" },
        body: {
          ar: "4+8=12 هو الزوج المطلوب.",
          en: "4+8=12 is the wanted pair.",
        },
        nodeIndex: 3,
        payload: "12",
      },
    ],
  },
  "algorithms/backtracking": {
    title: {
      ar: "محاكاة: شجرة قرارات المجموعات (Subset Decision Tree)",
      en: "Simulation: the subset decision tree",
    },
    intro: {
      ar: "انقر العقد لتتبّع قرارات داخل/خارج وهي تبني المجموعات وتتراجع.",
      en: "Click the nodes to follow in/out decisions building subsets and undoing.",
    },
    layout: "tree",
    nodes: [
      {
        id: "root",
        label: { ar: "البداية (Start)", en: "Start" },
        role: { ar: "حل جزئي فارغ", en: "Empty partial solution" },
        detail: {
          ar: "نقرر لكل عنصر: داخل المجموعة أم خارجها؟",
          en: "For each item we decide: inside the subset or outside?",
        },
        examples: ["current=[]"],
        hue: 210,
      },
      {
        id: "in",
        label: { ar: "اختر داخل (Choose In)", en: "Choose in" },
        role: { ar: "أضف a وتقدّم", en: "Add a and advance" },
        detail: {
          ar: "نضيف a وننزل لقرار العنصر التالي.",
          en: "We add a and descend to the next item's decision.",
        },
        examples: ["current=[a]"],
        hue: 160,
      },
      {
        id: "leaf",
        label: { ar: "ورقة حل (Solution Leaf)", en: "Solution leaf" },
        role: { ar: "قرارات مكتملة", en: "Decisions complete" },
        detail: {
          ar: "عند اكتمال القرارات نسجل مجموعة كاملة ونعود.",
          en: "When decisions complete we record a full subset and return.",
        },
        examples: ["[a, b]"],
        hue: 120,
      },
      {
        id: "undo",
        label: { ar: "تراجع (Undo)", en: "Undo" },
        role: { ar: "pop ثم جرّب خارج", en: "pop, then try out" },
        detail: {
          ar: "نزيل آخر اختيار ونجرب فرع الخارج بدلًا منه.",
          en: "We remove the last choice and try the out branch instead.",
        },
        examples: ["pop()"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "اختر", en: "Choose" },
        body: {
          ar: "أضف العنصر وتقدّم لقرار التالي.",
          en: "Add the item and advance to the next decision.",
        },
        nodeIndex: 0,
        payload: "append",
      },
      {
        title: { ar: "أكمل", en: "Complete" },
        body: {
          ar: "قرارات كاملة تعني مجموعة جاهزة للتسجيل.",
          en: "Complete decisions mean a subset ready to record.",
        },
        nodeIndex: 1,
        payload: "[a, b]",
      },
      {
        title: { ar: "تراجع", en: "Undo" },
        body: {
          ar: "pop يلغي الاختيار قبل الفرع الآخر.",
          en: "pop cancels the choice before the other branch.",
        },
        nodeIndex: 2,
        payload: "pop",
      },
      {
        title: { ar: "جرّب غيره", en: "Try the other" },
        body: {
          ar: "فرع الخارج يستكشف بقية الشجرة.",
          en: "The out branch explores the rest of the tree.",
        },
        nodeIndex: 3,
        payload: "skip",
      },
    ],
  },
  "algorithms/heaps-priority-queues": {
    title: {
      ar: "محاكاة: الأهم في الجذر (Most Important at the Root)",
      en: "Simulation: most important at the root",
    },
    intro: {
      ar: "انقر العقد لتتبّع مرضى يدخلون كومة أولوية ويخرجون بالأخطر أولًا.",
      en: "Click the nodes to follow patients entering a priority heap and leaving most severe first.",
    },
    layout: "tree",
    nodes: [
      {
        id: "insert",
        label: { ar: "الإدراج (Insert)", en: "Insert" },
        role: { ar: "كل مريض بأولويته", en: "Each patient with priority" },
        detail: {
          ar: "Sara أولوية 3 وOmar أولوية 1 وLayla أولوية 2 يدخلون بأي ترتيب.",
          en: "Sara priority 3, Omar 1, Layla 2 enter in any order.",
        },
        examples: ["push (3,Sara)", "push (1,Omar)"],
        hue: 210,
      },
      {
        id: "root",
        label: { ar: "الجذر (Root)", en: "Root" },
        role: { ar: "الأصغر أولوية دائمًا", en: "Smallest priority always" },
        detail: {
          ar: "Omar بأولوية 1 يصعد للجذر لأنه الأخطر.",
          en: "Omar at priority 1 rises to the root as most severe.",
        },
        examples: ["root=(1,Omar)"],
        hue: 160,
      },
      {
        id: "pop",
        label: { ar: "الاستخراج (Extract)", en: "Extract" },
        role: { ar: "الأخطر يخرج أولًا", en: "Most severe leaves first" },
        detail: {
          ar: "heappop تخرج Omar وتعيد ترتيب الكومة في log n.",
          en: "heappop extracts Omar and rearranges the heap in log n.",
        },
        examples: ["pop Omar"],
        hue: 120,
      },
      {
        id: "next",
        label: {
          ar: "التالي الأهم (Next Most Important)",
          en: "Next most important",
        },
        role: { ar: "Layla ثم Sara", en: "Layla, then Sara" },
        detail: {
          ar: "كل استخراج يعطي الأهم المتبقي دون فرز كامل.",
          en: "Each extraction gives the most important remaining without full sorting.",
        },
        examples: ["Layla", "Sara"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "أدخل بأولوية", en: "Insert with priority" },
        body: {
          ar: "الوصول لا يقرر الترتيب، الخطورة تقرر.",
          en: "Arrival does not decide order; severity does.",
        },
        nodeIndex: 0,
        payload: "push",
      },
      {
        title: { ar: "الأخطر للجذر", en: "Most severe to root" },
        body: {
          ar: "أصغر أولوية تصعد لقمة الكومة.",
          en: "Smallest priority rises to the heap top.",
        },
        nodeIndex: 1,
        payload: "root",
      },
      {
        title: { ar: "استخرج", en: "Extract" },
        body: {
          ar: "heappop تعطي الأخطر وتعيد الترتيب.",
          en: "heappop gives the most severe and rearranges.",
        },
        nodeIndex: 2,
        payload: "pop",
      },
      {
        title: { ar: "كرر", en: "Repeat" },
        body: {
          ar: "التالي الأهم دائمًا حتى الفراغ.",
          en: "Next most important always, until empty.",
        },
        nodeIndex: 3,
        payload: "O(log n)",
      },
    ],
  },
  "algorithms/graphs-representation": {
    title: {
      ar: "محاكاة: شبكة مدن (City Network)",
      en: "Simulation: a city network",
    },
    intro: {
      ar: "انقر العقد لاستكشاف مدن وطرقها في قائمة جوار حية.",
      en: "Click the nodes to explore cities and their roads in a live adjacency list.",
    },
    layout: "topology",
    nodes: [
      {
        id: "cairo",
        label: { ar: "القاهرة (Cairo)", en: "Cairo" },
        role: {
          ar: "جاران: إسكندرية وجيزة",
          en: "Neighbors: Alexandria, Giza",
        },
        detail: {
          ar: "درجة القاهرة 2 في هذا الرسم الصغير.",
          en: "Cairo's degree is 2 in this small graph.",
        },
        examples: ["Alexandria", "Giza"],
        hue: 210,
      },
      {
        id: "alex",
        label: { ar: "الإسكندرية (Alexandria)", en: "Alexandria" },
        role: { ar: "طريق ساحلي 220 كم", en: "Coastal road 220 km" },
        detail: {
          ar: "حافة موزونة بمسافة في نسخة الطرق.",
          en: "A weighted edge with distance in the roads version.",
        },
        examples: ["220 km"],
        hue: 160,
      },
      {
        id: "giza",
        label: { ar: "الجيزة (Giza)", en: "Giza" },
        role: { ar: "قريبة من القاهرة", en: "Near Cairo" },
        detail: {
          ar: "حافة قصيرة 20 كم ودرجة 2 أيضًا.",
          en: "A short 20 km edge and degree 2 as well.",
        },
        examples: ["20 km"],
        hue: 120,
      },
      {
        id: "list",
        label: { ar: "قائمة الجوار (Adjacency List)", en: "Adjacency list" },
        role: { ar: "قاموس جيران", en: "Neighbor dictionary" },
        detail: {
          ar: "كل عقدة مفتاح وقائمتها جيرانها بذاكرة بحجم الحواف.",
          en: "Each node is a key with its neighbor list, memory sized by edges.",
        },
        examples: ["dict of lists"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "ارسم العقد", en: "Draw nodes" },
        body: {
          ar: "مدن دوائر على ورقة أولًا.",
          en: "Cities as circles on paper first.",
        },
        nodeIndex: 0,
        payload: "Cairo",
      },
      {
        title: { ar: "صل الحواف", en: "Connect edges" },
        body: {
          ar: "طرق خطوط بين المدن المتصلة.",
          en: "Roads as lines between connected cities.",
        },
        nodeIndex: 1,
        payload: "Cairo-Giza",
      },
      {
        title: { ar: "اكتب الجوار", en: "Write adjacency" },
        body: {
          ar: "قاموس كل مدينة وجيرانها.",
          en: "A dictionary of each city and its neighbors.",
        },
        nodeIndex: 2,
        payload: "graph[city]",
      },
      {
        title: { ar: "اسأل", en: "Ask" },
        body: {
          ar: "جيران ودرجة وفحص حافة فورًا.",
          en: "Neighbors, degree, and edge check instantly.",
        },
        nodeIndex: 3,
        payload: "degree",
      },
    ],
  },
  "algorithms/bfs-dfs-traversal": {
    title: {
      ar: "محاكاة: تموج بحث بالعرض (BFS Ripples)",
      en: "Simulation: BFS ripples",
    },
    intro: {
      ar: "انقر العقد لتتبّع طبقات بحث العرض من A عبر جيرانها.",
      en: "Click the nodes to follow breadth-first layers from A through its neighbors.",
    },
    layout: "topology",
    nodes: [
      {
        id: "a",
        label: { ar: "البداية A (Start A)", en: "Start A" },
        role: { ar: "طبقة صفر", en: "Layer zero" },
        detail: {
          ar: "نبدأ من A ونعلّمها مزورة وندخلها الطابور.",
          en: "We start at A, mark it visited, and enqueue it.",
        },
        examples: ["queue=[A]"],
        hue: 210,
      },
      {
        id: "layer1",
        label: { ar: "طبقة أولى B وC", en: "Layer one B and C" },
        role: { ar: "جيران مباشرون", en: "Direct neighbors" },
        detail: {
          ar: "نستخرج A وندخل جيرانها B وC بترتيب الاكتشاف.",
          en: "Extract A and enqueue its neighbors B and C in discovery order.",
        },
        examples: ["queue=[B,C]"],
        hue: 160,
      },
      {
        id: "layer2",
        label: { ar: "طبقة ثانية D وE", en: "Layer two D and E" },
        role: { ar: "على بعد حافتين", en: "Two edges away" },
        detail: {
          ar: "D تُكتشف من B فلا تُدخل ثانية من C بفضل المزورة.",
          en: "D is discovered from B, so C does not enqueue it again thanks to visited.",
        },
        examples: ["queue=[D,E]"],
        hue: 120,
      },
      {
        id: "done",
        label: { ar: "اكتمل الاجتياز (Traversal Done)", en: "Traversal done" },
        role: { ar: "ترتيب A B C D E", en: "Order A B C D E" },
        detail: {
          ar: "كل عقدة زيرت مرة بأقصر مسافة حواف من البداية.",
          en: "Every node visited once at shortest edge distance from the start.",
        },
        examples: ["O(V+E)"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "ابدأ وعلّم", en: "Start and mark" },
        body: {
          ar: "A في الطابور ومجموعة المزورة.",
          en: "A in the queue and visited set.",
        },
        nodeIndex: 0,
        payload: "queue=[A]",
      },
      {
        title: { ar: "وسّع طبقة", en: "Expand a layer" },
        body: {
          ar: "جيران A يدخلون الطابور بالترتيب.",
          en: "A's neighbors enter the queue in order.",
        },
        nodeIndex: 1,
        payload: "[B,C]",
      },
      {
        title: { ar: "امنع التكرار", en: "Prevent repeats" },
        body: {
          ar: "D مزورة فلا تدخل من C ثانية.",
          en: "D is visited, so C does not enqueue it again.",
        },
        nodeIndex: 2,
        payload: "visited",
      },
      {
        title: { ar: "أقصر مسافات", en: "Shortest distances" },
        body: {
          ar: "الطبقات هي مسافات الحواف الأقصر.",
          en: "Layers are the shortest edge distances.",
        },
        nodeIndex: 3,
        payload: "O(V+E)",
      },
    ],
  },
  "algorithms/dijkstra-shortest-path": {
    title: {
      ar: "محاكاة: حسم الأقرب تاليًا (Settle Nearest Next)",
      en: "Simulation: settle nearest next",
    },
    intro: {
      ar: "انقر العقد لتتبّع ديكسترا يحسم مدنًا بترتيب مسافتها الحقيقية.",
      en: "Click the nodes to follow Dijkstra settling cities in true distance order.",
    },
    layout: "topology",
    nodes: [
      {
        id: "a",
        label: { ar: "المصدر A (Source A)", en: "Source A" },
        role: { ar: "مسافة صفر محسومة", en: "Distance zero, settled" },
        detail: {
          ar: "نبدأ من A ونرخّي جيرانها: B بمسافة 4 وC بمسافة 1.",
          en: "Start at A and relax neighbors: B at 4, C at 1.",
        },
        examples: ["B=4", "C=1"],
        hue: 210,
      },
      {
        id: "c",
        label: { ar: "حسم C (Settle C)", en: "Settle C" },
        role: { ar: "الأقرب بمسافة 1", en: "Nearest at distance 1" },
        detail: {
          ar: "C أقرب غير محسومة فتُحسم، وترخّي B لتحسينها إلى 3.",
          en: "C is nearest unsettled and settles, relaxing B to improve it to 3.",
        },
        examples: ["B: 4 -> 3"],
        hue: 160,
      },
      {
        id: "b",
        label: { ar: "حسم B (Settle B)", en: "Settle B" },
        role: { ar: "مسافة 3 عبر C", en: "Distance 3 via C" },
        detail: {
          ar: "B تُحسم بمسافة 3 وترخّي D إلى 4.",
          en: "B settles at distance 3 and relaxes D to 4.",
        },
        examples: ["D=4"],
        hue: 120,
      },
      {
        id: "d",
        label: { ar: "حسم D (Settle D)", en: "Settle D" },
        role: { ar: "أقصر طريق 4", en: "Shortest path 4" },
        detail: {
          ar: "D تُحسم أخيرًا بطريق A-C-B-D مجموع 4.",
          en: "D settles last via A-C-B-D totaling 4.",
        },
        examples: ["A-C-B-D = 4"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "رخِّ الجيران", en: "Relax neighbors" },
        body: {
          ar: "من A: B تساوي 4 وC تساوي 1.",
          en: "From A: B is 4, C is 1.",
        },
        nodeIndex: 0,
        payload: "heap",
      },
      {
        title: { ar: "احسم الأقرب", en: "Settle nearest" },
        body: {
          ar: "C بمسافة 1 تُحسم نهائيًا.",
          en: "C at distance 1 settles permanently.",
        },
        nodeIndex: 1,
        payload: "C=1",
      },
      {
        title: { ar: "حسّن B", en: "Improve B" },
        body: {
          ar: "عبر C تصبح B مسافة 3 بدل 4.",
          en: "Via C, B becomes distance 3 instead of 4.",
        },
        nodeIndex: 2,
        payload: "B=3",
      },
      {
        title: { ar: "أكمل الطريق", en: "Complete the path" },
        body: {
          ar: "D بمسافة 4 عبر B هي الأقصر.",
          en: "D at distance 4 via B is shortest.",
        },
        nodeIndex: 3,
        payload: "A-C-B-D",
      },
    ],
  },
  "algorithms/mst-union-find": {
    title: {
      ar: "محاكاة: أرخص كابلات بلا دورات (Cheapest Cables, No Cycles)",
      en: "Simulation: cheapest cables, no cycles",
    },
    intro: {
      ar: "انقر العقد لتتبّع كروسكال يأخذ الحواف الأرخص ويرفض صانعة الدورة.",
      en: "Click the nodes to follow Kruskal taking cheapest edges and rejecting the cycle-maker.",
    },
    layout: "topology",
    nodes: [
      {
        id: "sort",
        label: { ar: "فرز الحواف (Sort Edges)", en: "Sort edges" },
        role: { ar: "من الأرخص للأغلى", en: "Cheapest to most expensive" },
        detail: {
          ar: "الحواف مرتبة: 1 و2 و3 و4 و5 قبل أي اختيار.",
          en: "Edges sorted: 1, 2, 3, 4, 5 before any choice.",
        },
        examples: ["1,2,3,4,5"],
        hue: 210,
      },
      {
        id: "take",
        label: { ar: "خذ الأرخص (Take Cheapest)", en: "Take cheapest" },
        role: { ar: "A-B ثم B-C", en: "A-B then B-C" },
        detail: {
          ar: "حافتان تصلان ثلاث مدن بمكون واحد.",
          en: "Two edges connect three cities in one component.",
        },
        examples: ["A-B=1", "B-C=2"],
        hue: 160,
      },
      {
        id: "reject",
        label: { ar: "ارفض الدورة (Reject Cycle)", en: "Reject cycle" },
        role: { ar: "A-C تصنع دورة", en: "A-C forms a cycle" },
        detail: {
          ar: "A وC متصلتان عبر B، فحافتهما زائدة على الشجرة.",
          en: "A and C are connected via B, so their edge is redundant for the tree.",
        },
        examples: ["reject A-C=3"],
        hue: 120,
      },
      {
        id: "done",
        label: { ar: "اكتملت الشجرة (Tree Complete)", en: "Tree complete" },
        role: { ar: "C-D ومجموع 7", en: "C-D and total 7" },
        detail: {
          ar: "ثلاث حواف لأربع مدن بلا دورات وبأقل مجموع.",
          en: "Three edges for four cities, no cycles, least total.",
        },
        examples: ["total=7"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "رتّب", en: "Sort" },
        body: {
          ar: "الحواف من الأرخص للأغلى أولًا.",
          en: "Edges cheapest to most expensive first.",
        },
        nodeIndex: 0,
        payload: "sorted",
      },
      {
        title: { ar: "خذ الآمن", en: "Take the safe" },
        body: {
          ar: "حافة تصل مكونين مختلفين تُؤخذ.",
          en: "An edge joining different components is taken.",
        },
        nodeIndex: 1,
        payload: "A-B, B-C",
      },
      {
        title: { ar: "ارفض الدورة", en: "Reject the cycle" },
        body: {
          ar: "حافة داخل مكون واحد تُرفض.",
          en: "An edge inside one component is rejected.",
        },
        nodeIndex: 2,
        payload: "reject A-C",
      },
      {
        title: { ar: "اكتمل", en: "Complete" },
        body: {
          ar: "V-1 حافة تصل الكل بأرخص مجموع.",
          en: "V-1 edges connect all at cheapest total.",
        },
        nodeIndex: 3,
        payload: "total=7",
      },
    ],
  },
  "algorithms/dynamic-programming-foundations": {
    title: {
      ar: "محاكاة: شجرة تتذكر (A Tree That Remembers)",
      en: "Simulation: a tree that remembers",
    },
    intro: {
      ar: "انقر العقد لترى فيبوناتشي ينهار انفجاره بقاموس تذكّر.",
      en: "Click the nodes to see Fibonacci's explosion collapse with a memo dictionary.",
    },
    layout: "tree",
    nodes: [
      {
        id: "naive",
        label: { ar: "ساذج منفجر (Naive Explosion)", en: "Naive explosion" },
        role: { ar: "نداءات متكررة", en: "Repeated calls" },
        detail: {
          ar: "fib(5) ينادي fib(4) وfib(3)، وكلاهما ينادي fib(3) وfib(2) مرارًا.",
          en: "fib(5) calls fib(4) and fib(3), both calling fib(3) and fib(2) repeatedly.",
        },
        examples: ["O(2^n)"],
        hue: 210,
      },
      {
        id: "overlap",
        label: { ar: "تداخل فرعي (Overlap)", en: "Overlap" },
        role: { ar: "نفس المشكلة مرارًا", en: "Same problem repeatedly" },
        detail: {
          ar: "fib(3) تظهر في فروع كثيرة؛ هذا التداخل علامة الديناميكية.",
          en: "fib(3) appears in many branches; this overlap is the DP signal.",
        },
        examples: ["fib(3) x many"],
        hue: 160,
      },
      {
        id: "memo",
        label: { ar: "تذكّر (Memoize)", en: "Memoize" },
        role: { ar: "احسب مرة واحفظ", en: "Compute once, save" },
        detail: {
          ar: "قاموس يحفظ كل جواب؛ السؤال التالي عنه فوري.",
          en: "A dictionary saves each answer; asking again is instant.",
        },
        examples: ["memo[n]"],
        hue: 120,
      },
      {
        id: "linear",
        label: { ar: "خطي (Linear)", en: "Linear" },
        role: { ar: "حالة لكل n مرة", en: "One state per n" },
        detail: {
          ar: "n حالة كل منها مرة واحدة: O(n) بدل انفجار.",
          en: "n states each once: O(n) instead of explosion.",
        },
        examples: ["fib(50) instant"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "لاحظ التكرار", en: "Notice repetition" },
        body: {
          ar: "نفس المشكلة الفرعية في فروع كثيرة.",
          en: "The same subproblem in many branches.",
        },
        nodeIndex: 0,
        payload: "fib(3)",
      },
      {
        title: { ar: "احفظ الجواب", en: "Save the answer" },
        body: {
          ar: "قاموس تذكّر بعد أول حساب.",
          en: "A memo dictionary after first computation.",
        },
        nodeIndex: 1,
        payload: "memo",
      },
      {
        title: { ar: "اسأل قبل الحساب", en: "Ask before computing" },
        body: {
          ar: "موجود في القاموس؟ أعده فورًا.",
          en: "In the dictionary? Return it instantly.",
        },
        nodeIndex: 2,
        payload: "O(1) hit",
      },
      {
        title: { ar: "انهار الانفجار", en: "Explosion collapses" },
        body: {
          ar: "من أسي لخطي بحفظ النتائج.",
          en: "From exponential to linear by saving results.",
        },
        nodeIndex: 3,
        payload: "O(n)",
      },
    ],
  },
  "algorithms/dp-knapsack-lcs": {
    title: {
      ar: "محاكاة: أخذ أم ترك؟ (Take or Skip?)",
      en: "Simulation: take or skip?",
    },
    intro: {
      ar: "انقر العقد لتتبّع قرارات حقيبة صغيرة حتى أفضل قيمة.",
      en: "Click the nodes to follow small-knapsack decisions to the best value.",
    },
    layout: "tree",
    nodes: [
      {
        id: "items",
        label: {
          ar: "الأغراض والسعة (Items & Capacity)",
          en: "Items and capacity",
        },
        role: { ar: "سعة 5 وثلاثة أغراض", en: "Capacity 5, three items" },
        detail: {
          ar: "كتاب 2/3 وحاسوب 3/4 وقارورة 4/5 وزنًا وقيمة.",
          en: "Book 2/3, laptop 3/4, bottle 4/5 weight and value.",
        },
        examples: ["capacity=5"],
        hue: 210,
      },
      {
        id: "book",
        label: { ar: "قرار الكتاب (Book Decision)", en: "Book decision" },
        role: {
          ar: "أخذ أو ترك عند كل سعة",
          en: "Take or skip at each capacity",
        },
        detail: {
          ar: "الجدول يسجل أفضل قيمة بأول غرض لكل سعة ممكنة.",
          en: "The table records best value with the first item at each capacity.",
        },
        examples: ["dp[1][w]"],
        hue: 160,
      },
      {
        id: "laptop",
        label: { ar: "قرار الحاسوب (Laptop Decision)", en: "Laptop decision" },
        role: { ar: "مقارنة ترك وأخذ", en: "Compare skip and take" },
        detail: {
          ar: "عند سعة 5 أخذ الحاسوب مع الكتاب يعطي 7 أفضل من تركه.",
          en: "At capacity 5 taking laptop with book gives 7, better than skipping.",
        },
        examples: ["3+4=7"],
        hue: 120,
      },
      {
        id: "bottle",
        label: { ar: "قرار القارورة (Bottle Decision)", en: "Bottle decision" },
        role: { ar: "تركها أفضل", en: "Skipping it is better" },
        detail: {
          ar: "قارورة وحدها 5 أقل من 7، فتبقى خارج الحل الأمثل.",
          en: "Bottle alone is 5, less than 7, so it stays out of the optimum.",
        },
        examples: ["best=7"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "عرّف الحالة", en: "Define the state" },
        body: {
          ar: "أعلى قيمة بأول أغراض وسعة معينة.",
          en: "Highest value with first items and a capacity.",
        },
        nodeIndex: 0,
        payload: "dp[i][w]",
      },
      {
        title: { ar: "جرّب الترك", en: "Try skipping" },
        body: {
          ar: "قيمة الصف السابق عند السعة نفسها.",
          en: "Previous row value at the same capacity.",
        },
        nodeIndex: 1,
        payload: "dp[i-1][w]",
      },
      {
        title: { ar: "جرّب الأخذ", en: "Try taking" },
        body: {
          ar: "قيمة الغرض زائد أفضل سعة منقوصة.",
          en: "Item value plus best reduced capacity.",
        },
        nodeIndex: 2,
        payload: "value+dp[i-1][w-weight]",
      },
      {
        title: { ar: "خذ الأكبر", en: "Take the larger" },
        body: {
          ar: "آخر خلية أفضل قيمة، والتراجع يسمي الأغراض.",
          en: "Last cell is best value; backtracking names items.",
        },
        nodeIndex: 3,
        payload: "7",
      },
    ],
  },
  "algorithms/greedy-algorithms": {
    title: {
      ar: "محاكاة: أبكر انتهاء أولًا (Earliest Finish First)",
      en: "Simulation: earliest finish first",
    },
    intro: {
      ar: "انقر العقد لتتبّع جدولة أنشطة تختار الأبكر انتهاء وتترك وقتًا للباقي.",
      en: "Click the nodes to follow activity scheduling choosing earliest finish and leaving time for the rest.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sort",
        label: { ar: "فرز بالنهاية (Sort by Finish)", en: "Sort by finish" },
        role: { ar: "محاضرة تنتهي 11 أولًا", en: "Lecture ends 11 first" },
        detail: {
          ar: "الفرز بمفتاح النهاية هو قرار الجشع الجوهري.",
          en: "Sorting by finish key is the essential greedy decision.",
        },
        examples: ["lecture 9-11"],
        hue: 210,
      },
      {
        id: "choose1",
        label: { ar: "اختر المحاضرة (Choose Lecture)", en: "Choose lecture" },
        role: { ar: "لا تعارض مع فارغ", en: "No conflict with empty" },
        detail: {
          ar: "أبكر انتهاء يترك أكبر وقت ممكن للأنشطة التالية.",
          en: "Earliest finish leaves the most possible time for later activities.",
        },
        examples: ["chosen=[lecture]"],
        hue: 160,
      },
      {
        id: "skip",
        label: { ar: "تخطَّ الاجتماع (Skip Meeting)", en: "Skip meeting" },
        role: { ar: "يبدأ 10 قبل نهاية 11", en: "Starts 10 before finish 11" },
        detail: {
          ar: "اجتماع متعارض مع مختارة فيُرفض دون تراجع.",
          en: "A meeting conflicting with a chosen one is rejected without backtracking.",
        },
        examples: ["skip meeting"],
        hue: 120,
      },
      {
        id: "choose2",
        label: { ar: "اختر الورشة (Choose Workshop)", en: "Choose workshop" },
        role: { ar: "تبدأ 11 عند النهاية", en: "Starts 11 at the finish" },
        detail: {
          ar: "ورشة لا تتعارض فتُختار، والمجموع نشاطان أمثل.",
          en: "Workshop does not conflict and is chosen; total two activities, optimal.",
        },
        examples: ["chosen=2"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "رتّب بالنهاية", en: "Sort by finish" },
        body: {
          ar: "أبكر انتهاء في المقدمة دائمًا.",
          en: "Earliest finish always at the front.",
        },
        nodeIndex: 0,
        payload: "key=end",
      },
      {
        title: { ar: "اختر الآمن", en: "Choose the safe" },
        body: {
          ar: "محاضرة تنتهي 11 تترك وقتًا أقصى.",
          en: "Lecture ending 11 leaves maximum time.",
        },
        nodeIndex: 1,
        payload: "lecture",
      },
      {
        title: { ar: "ارفض المتعارض", en: "Reject conflicting" },
        body: {
          ar: "اجتماع يبدأ قبل نهاية مختارة.",
          en: "Meeting starts before a chosen finish.",
        },
        nodeIndex: 2,
        payload: "skip",
      },
      {
        title: { ar: "أكمل بلا تراجع", en: "Finish without backtracking" },
        body: {
          ar: "ورشة ثانية والمجموع أمثل بحجة تبادل.",
          en: "Workshop second; total optimal by exchange argument.",
        },
        nodeIndex: 3,
        payload: "2 activities",
      },
    ],
  },
  "algorithms/capstone-route-planner": {
    title: {
      ar: "محاكاة: مخطط رحلات متكامل (Integrated Route Planner)",
      en: "Simulation: an integrated route planner",
    },
    intro: {
      ar: "انقر العقد لترى وحدات المشروع تجيب أسئلة مختلفة بأدوات الكورس.",
      en: "Click the nodes to see project modules answering different questions with course tools.",
    },
    layout: "topology",
    nodes: [
      {
        id: "search",
        label: { ar: "بحث وفرز (Search & Sort)", en: "Search and sort" },
        role: {
          ar: "مدينة في مرتبة ثنائيًا",
          en: "City in sorted list, binary",
        },
        detail: {
          ar: "وجود مدينة وترتيب وجهات بأدوات الوحدة الأولى.",
          en: "City presence and destination ordering with unit-one tools.",
        },
        examples: ["O(log n)"],
        hue: 210,
      },
      {
        id: "route",
        label: { ar: "أقصر طريق (Shortest Route)", en: "Shortest route" },
        role: { ar: "ديكسترا موزون", en: "Weighted Dijkstra" },
        detail: {
          ar: "مسافات من القاهرة بكومة أولوية واسترخاء.",
          en: "Distances from Cairo with priority heap and relaxation.",
        },
        examples: ["Dijkstra"],
        hue: 160,
      },
      {
        id: "cables",
        label: {
          ar: "كابلات وأنشطة (Cables & Activities)",
          en: "Cables and activities",
        },
        role: { ar: "كروسكال وجشع مثبت", en: "Kruskal and proven greedy" },
        detail: {
          ar: "ربط كلي أرخص وجدولة يوم أبكر انتهاء سؤالان مختلفان.",
          en: "Cheapest total connection and earliest-finish day scheduling are different questions.",
        },
        examples: ["MST", "greedy"],
        hue: 120,
      },
      {
        id: "report",
        label: {
          ar: "حقيبة وتقرير (Knapsack & Report)",
          en: "Knapsack and report",
        },
        role: { ar: "ديناميكية وسلّم 100", en: "DP and 100-point rubric" },
        detail: {
          ar: "حقيبة بجدول واختبارات حدّية وتقرير كلفة يختم المشروع.",
          en: "Table knapsack, edge tests, and a cost report conclude the project.",
        },
        examples: ["DP", "rubric 100"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "نواة صغيرة", en: "Small core" },
        body: {
          ar: "ديكسترا وبحث ثنائي يعملان ومختبران أولًا.",
          en: "Dijkstra and binary search working and tested first.",
        },
        nodeIndex: 0,
        payload: "core",
      },
      {
        title: { ar: "وسّع بوحدات", en: "Expand by modules" },
        body: {
          ar: "كابلات وأنشطة وحقيبة كل بدالة مختبرة.",
          en: "Cables, activities, knapsack, each a tested function.",
        },
        nodeIndex: 1,
        payload: "modules",
      },
      {
        title: { ar: "اختبر الحدود", en: "Test the edges" },
        body: {
          ar: "غائب ومعزول وصفر وفارغ قبل الإعلان.",
          en: "Absent, isolated, zero, empty before declaring.",
        },
        nodeIndex: 2,
        payload: "edge tests",
      },
      {
        title: { ar: "قيّم بسلّم", en: "Assess by rubric" },
        body: {
          ar: "100 نقطة وأضعف بند وخطة إصلاحه.",
          en: "100 points, weakest item, and its repair plan.",
        },
        nodeIndex: 3,
        payload: "rubric",
      },
    ],
  },
};
