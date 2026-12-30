import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Reinforcement Learning lessons (agent loop, exploration, value iteration, Q-learning, DQN, PPO, RLHF, capstone). */
export const reinforcementLearningLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "reinforcement-learning/rl-from-zero-agent-environment-loop": {
    title: {
      ar: "محاكاة: حلقة الوكيل والبيئة (Agent–Environment Loop)",
      en: "Simulation: the agent–environment loop",
    },
    intro: {
      ar: "تابع وكيل شبكة خطوة خطوة: حالة، فعل، مكافأة، حالة جديدة، حتى الهدف. هذه الحلقة هي قلب التعلم المعزز كله.",
      en: "Follow a grid agent step by step: state, action, reward, new state, until the goal. This loop is the heart of all RL.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الحالة (State)",
          en: "State",
        },
        role: {
          ar: "موضع الوكيل (0,0)",
          en: "Agent position (0,0)",
        },
        detail: {
          ar: "الحالة تلخص ما يحتاجه الوكيل للقرار: موضعه الحالي على الشبكة. لا تاريخ ولا ذاكرة إضافية هنا.",
          en: "State summarizes what the agent needs to decide: its current grid position. No history or extra memory here.",
        },
        examples: ["(0,0)", "3x3 grid"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "الفعل (Action)",
          en: "Action",
        },
        role: {
          ar: "اختيار: أسفل",
          en: "Choice: down",
        },
        detail: {
          ar: "الوكيل يختار فعلًا من أفعال متاحة. لاحقًا ستختار السياسة المتعلمة؛ الآن خطة بسيطة للتوضيح.",
          en: "The agent picks an action from those available. Later a learned policy chooses; now a simple plan for clarity.",
        },
        examples: ["down", "right"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "المكافأة (Reward)",
          en: "Reward",
        },
        role: {
          ar: "−1 لكل خطوة عادية",
          en: "−1 per ordinary step",
        },
        detail: {
          ar: "البيئة ترد برقم: عقوبة خطوة صغيرة تجعل الطريق الأقصر أفضل، و+10 عند الهدف.",
          en: "The environment replies with a number: a small step penalty makes shorter paths better, +10 at the goal.",
        },
        examples: ["-1 step", "+10 goal"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "حالة جديدة (Next State)",
          en: "Next state",
        },
        role: {
          ar: "الموضع (1,0)",
          en: "Position (1,0)",
        },
        detail: {
          ar: "الحلقة تتكرر: حالة جديدة وفعل جديد ومكافأة جديدة. التعلم يعدّل اختيار الأفعال من هذه الإشارات.",
          en: "The loop repeats: new state, new action, new reward. Learning adjusts action choices from these signals.",
        },
        examples: ["(1,0)", "loop"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "الهدف (Goal)",
          en: "Goal",
        },
        role: {
          ar: "بلوغ (2,2) بمكافأة +10",
          en: "Reach (2,2) for +10",
        },
        detail: {
          ar: "انتهت الحلقة بمجموع +7. سياسة عشوائية كانت ستكلف خطوات كثيرة؛ الفجوة هي ما تغلقه الخوارزميات.",
          en: "Episode ends with total +7. A random policy would cost many steps; the gap is what algorithms close.",
        },
        examples: ["total +7", "episode end"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحالة (State)",
          en: "1 · State",
        },
        body: {
          ar: "الحالة تلخص ما يحتاجه الوكيل للقرار: موضعه الحالي على الشبكة. لا تاريخ ولا ذاكرة إضافية هنا.",
          en: "State summarizes what the agent needs to decide: its current grid position. No history or extra memory here.",
        },
        nodeIndex: 0,
        payload: "state (0,0)",
      },
      {
        title: {
          ar: "2 · الفعل (Action)",
          en: "2 · Action",
        },
        body: {
          ar: "الوكيل يختار فعلًا من أفعال متاحة. لاحقًا ستختار السياسة المتعلمة؛ الآن خطة بسيطة للتوضيح.",
          en: "The agent picks an action from those available. Later a learned policy chooses; now a simple plan for clarity.",
        },
        nodeIndex: 1,
        payload: "action down",
      },
      {
        title: {
          ar: "3 · المكافأة (Reward)",
          en: "3 · Reward",
        },
        body: {
          ar: "البيئة ترد برقم: عقوبة خطوة صغيرة تجعل الطريق الأقصر أفضل، و+10 عند الهدف.",
          en: "The environment replies with a number: a small step penalty makes shorter paths better, +10 at the goal.",
        },
        nodeIndex: 2,
        payload: "reward -1",
      },
      {
        title: {
          ar: "4 · حالة جديدة (Next State)",
          en: "4 · Next state",
        },
        body: {
          ar: "الحلقة تتكرر: حالة جديدة وفعل جديد ومكافأة جديدة. التعلم يعدّل اختيار الأفعال من هذه الإشارات.",
          en: "The loop repeats: new state, new action, new reward. Learning adjusts action choices from these signals.",
        },
        nodeIndex: 3,
        payload: "state (1,0)",
      },
      {
        title: {
          ar: "5 · الهدف (Goal)",
          en: "5 · Goal",
        },
        body: {
          ar: "انتهت الحلقة بمجموع +7. سياسة عشوائية كانت ستكلف خطوات كثيرة؛ الفجوة هي ما تغلقه الخوارزميات.",
          en: "Episode ends with total +7. A random policy would cost many steps; the gap is what algorithms close.",
        },
        nodeIndex: 4,
        payload: "goal +10 ✓",
      },
    ],
  },
  "reinforcement-learning/multi-armed-bandits-explore-exploit": {
    title: {
      ar: "محاكاة: استكشاف مقابل استغلال (Explore vs Exploit)",
      en: "Simulation: exploration vs exploitation",
    },
    intro: {
      ar: "ثلاث آلات قمار مجهولة العائد: متى تجرب ذراعًا جديدًا ومتى تلتصق بأفضل ما تعرفه؟ تابع الندم يتراكم أو يتوقف.",
      en: "Three slot machines of unknown payout: when try a new arm, when stick to the best known? Watch regret accumulate or stop.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "ذراع مجهول (Unknown Arm)",
          en: "Unknown arm",
        },
        role: {
          ar: "لم يُجرب قط",
          en: "Never tried",
        },
        detail: {
          ar: "المجهول الكامل قد يخفي أفضل ذراع؛ تجربته مرة على الأقل معلومة رخيصة.",
          en: "Total ignorance may hide the best arm; trying it once is cheap information.",
        },
        examples: ["0 pulls", "unknown"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تقدير صاخب (Noisy Estimate)",
          en: "Noisy estimate",
        },
        role: {
          ar: "متوسط عينات قليلة",
          en: "Mean of few samples",
        },
        detail: {
          ar: "ذراع رديء قد يكسب بالحظ مبكرًا فيخدع وكيلًا جشعًا لا يستكشف أبدًا.",
          en: "A poor arm may win by early luck, deceiving a greedy agent that never explores.",
        },
        examples: ["1 sample", "luck"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "استكشاف (Exploration)",
          en: "Exploration",
        },
        role: {
          ar: "تجربة لشراء معلومة",
          en: "Trying to buy information",
        },
        detail: {
          ar: "الاستكشاف يكلف ندمًا اليوم ليوفر ندمًا أكبر غدًا حين الأفق طويل.",
          en: "Exploration pays regret today to save larger regret tomorrow when the horizon is long.",
        },
        examples: ["ε-greedy", "UCB"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "استغلال (Exploitation)",
          en: "Exploitation",
        },
        role: {
          ar: "جني أفضل معروف",
          en: "Harvesting best known",
        },
        detail: {
          ar: "حين تقترب النهاية أو تتضح الأفضلية، الاستغلال يجني ثمرة المعلومة.",
          en: "Near the end or once superiority is clear, exploitation harvests information's fruit.",
        },
        examples: ["best arm", "harvest"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "ندم منخفض (Low Regret)",
          en: "Low regret",
        },
        role: {
          ar: "كلفة تعلم صغيرة",
          en: "Small learning cost",
        },
        detail: {
          ar: "خوارزمية جيدة تجعل الندم ينمو ببطء متزايد البطء عبر آلاف القرارات.",
          en: "A good algorithm makes regret grow ever more slowly across thousands of decisions.",
        },
        examples: ["regret", "log growth"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ذراع مجهول (Unknown Arm)",
          en: "1 · Unknown arm",
        },
        body: {
          ar: "المجهول الكامل قد يخفي أفضل ذراع؛ تجربته مرة على الأقل معلومة رخيصة.",
          en: "Total ignorance may hide the best arm; trying it once is cheap information.",
        },
        nodeIndex: 0,
        payload: "try arm",
      },
      {
        title: {
          ar: "2 · تقدير صاخب (Noisy Estimate)",
          en: "2 · Noisy estimate",
        },
        body: {
          ar: "ذراع رديء قد يكسب بالحظ مبكرًا فيخدع وكيلًا جشعًا لا يستكشف أبدًا.",
          en: "A poor arm may win by early luck, deceiving a greedy agent that never explores.",
        },
        nodeIndex: 1,
        payload: "estimate noisy",
      },
      {
        title: {
          ar: "3 · استكشاف (Exploration)",
          en: "3 · Exploration",
        },
        body: {
          ar: "الاستكشاف يكلف ندمًا اليوم ليوفر ندمًا أكبر غدًا حين الأفق طويل.",
          en: "Exploration pays regret today to save larger regret tomorrow when the horizon is long.",
        },
        nodeIndex: 2,
        payload: "explore",
      },
      {
        title: {
          ar: "4 · استغلال (Exploitation)",
          en: "4 · Exploitation",
        },
        body: {
          ar: "حين تقترب النهاية أو تتضح الأفضلية، الاستغلال يجني ثمرة المعلومة.",
          en: "Near the end or once superiority is clear, exploitation harvests information's fruit.",
        },
        nodeIndex: 3,
        payload: "exploit",
      },
      {
        title: {
          ar: "5 · ندم منخفض (Low Regret)",
          en: "5 · Low regret",
        },
        body: {
          ar: "خوارزمية جيدة تجعل الندم ينمو ببطء متزايد البطء عبر آلاف القرارات.",
          en: "A good algorithm makes regret grow ever more slowly across thousands of decisions.",
        },
        nodeIndex: 4,
        payload: "regret low ✓",
      },
    ],
  },
  "reinforcement-learning/dynamic-programming-value-policy-iteration": {
    title: {
      ar: "محاكاة: مسحة تكرار القيمة (Value Iteration Sweep)",
      en: "Simulation: a value iteration sweep",
    },
    intro: {
      ar: "قيمة الهدف تنتشر عكسيًا عبر الشبكة مسحة بعد مسحة حتى تستقر خريطة القيم وتظهر السياسة المثلى أسهمًا.",
      en: "Goal value propagates backward across the grid sweep by sweep until the value map settles and the optimal policy appears as arrows.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "قيم صفرية (Zero Values)",
          en: "Zero values",
        },
        role: {
          ar: "بداية بلا معرفة",
          en: "Starting with no knowledge",
        },
        detail: {
          ar: "كل الحالات تبدأ صفرًا؛ لا معلومة عن الهدف بعد في أي خلية.",
          en: "All states start at zero; no goal information in any cell yet.",
        },
        examples: ["V=0", "sweep 0"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "جوار الهدف (Goal Neighbors)",
          en: "Goal neighbors",
        },
        role: {
          ar: "أول قيم موجبة",
          en: "First positive values",
        },
        detail: {
          ar: "مسحة أولى: خلايا بجانب الهدف تعرف أن خطوة واحدة تعطي +10.",
          en: "First sweep: cells beside the goal learn one step pays +10.",
        },
        examples: ["V≈10", "sweep 1"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "انتشار عكسي (Backward Spread)",
          en: "Backward spread",
        },
        role: {
          ar: "قيمة تصل أبعد فأبعد",
          en: "Value reaches farther",
        },
        detail: {
          ar: "كل مسحة تنقل المعلومة خطوة أبعد مع خصم وكلفة خطوة وانزلاق وحفرة.",
          en: "Each sweep moves information one step farther with discount, step cost, slip, and pit.",
        },
        examples: ["γ=0.95", "pit dip"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "استقرار (Convergence)",
          en: "Convergence",
        },
        role: {
          ar: "أكبر تغيير دون عتبة",
          en: "Largest change below threshold",
        },
        detail: {
          ar: "حين يصغر أكبر تغيير في مسحة عن عتبة صارمة نعلن التقارب نحو V*.",
          en: "When a sweep's largest change falls below a strict threshold we declare convergence to V*.",
        },
        examples: ["delta<1e-6", "V*"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "سياسة مثلى (Optimal Policy)",
          en: "Optimal policy",
        },
        role: {
          ar: "أسهم جشعة من القيم",
          en: "Greedy arrows from values",
        },
        detail: {
          ar: "أفضل فعل في كل حالة يعطي خريطة قرارات تتجنب الحفرة وتتجه للهدف بأمان.",
          en: "Best action per state gives a decision map avoiding the pit and heading safely to goal.",
        },
        examples: ["arrows", "gold policy"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قيم صفرية (Zero Values)",
          en: "1 · Zero values",
        },
        body: {
          ar: "كل الحالات تبدأ صفرًا؛ لا معلومة عن الهدف بعد في أي خلية.",
          en: "All states start at zero; no goal information in any cell yet.",
        },
        nodeIndex: 0,
        payload: "V all zero",
      },
      {
        title: {
          ar: "2 · جوار الهدف (Goal Neighbors)",
          en: "2 · Goal neighbors",
        },
        body: {
          ar: "مسحة أولى: خلايا بجانب الهدف تعرف أن خطوة واحدة تعطي +10.",
          en: "First sweep: cells beside the goal learn one step pays +10.",
        },
        nodeIndex: 1,
        payload: "neighbors rise",
      },
      {
        title: {
          ar: "3 · انتشار عكسي (Backward Spread)",
          en: "3 · Backward spread",
        },
        body: {
          ar: "كل مسحة تنقل المعلومة خطوة أبعد مع خصم وكلفة خطوة وانزلاق وحفرة.",
          en: "Each sweep moves information one step farther with discount, step cost, slip, and pit.",
        },
        nodeIndex: 2,
        payload: "value spreads",
      },
      {
        title: {
          ar: "4 · استقرار (Convergence)",
          en: "4 · Convergence",
        },
        body: {
          ar: "حين يصغر أكبر تغيير في مسحة عن عتبة صارمة نعلن التقارب نحو V*.",
          en: "When a sweep's largest change falls below a strict threshold we declare convergence to V*.",
        },
        nodeIndex: 3,
        payload: "converged",
      },
      {
        title: {
          ar: "5 · سياسة مثلى (Optimal Policy)",
          en: "5 · Optimal policy",
        },
        body: {
          ar: "أفضل فعل في كل حالة يعطي خريطة قرارات تتجنب الحفرة وتتجه للهدف بأمان.",
          en: "Best action per state gives a decision map avoiding the pit and heading safely to goal.",
        },
        nodeIndex: 4,
        payload: "policy ✓",
      },
    ],
  },
  "reinforcement-learning/q-learning-off-policy-control": {
    title: {
      ar: "محاكاة: تحديث Q-learning خارج السياسة",
      en: "Simulation: off-policy Q-learning update",
    },
    intro: {
      ar: "تجربة استكشافية واحدة، وهدف يتعلم من أفضل فعل تالٍ لا الفعل المنفذ: هكذا يتعلم Q-learning الأمثل مباشرة.",
      en: "One exploratory experience, and a target learning from the best next action, not the executed one: how Q-learning learns optimal directly.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "فعل استكشافي (Exploratory Action)",
          en: "Exploratory action",
        },
        role: {
          ar: "ε-جشع يختار عشوائيًا",
          en: "ε-greedy picks randomly",
        },
        detail: {
          ar: "سياسة السلوك تستكشف؛ بياناتها قد تأتي من أي مصدر لأن التعلم خارج السياسة.",
          en: "Behavior policy explores; its data may come from any source because learning is off-policy.",
        },
        examples: ["ε=0.1", "behavior"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "انتقال ومكافأة (Transition)",
          en: "Transition",
        },
        role: {
          ar: "حالة تالية ومكافأة −1",
          en: "Next state, reward −1",
        },
        detail: {
          ar: "البيئة ترد بحالة تالية ومكافأة؛ الانتقال يُخزن أو يُستخدم فورًا.",
          en: "Environment replies with next state and reward; the transition is stored or used immediately.",
        },
        examples: ["s'", "r=-1"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "أفضل Q تالية (Max Next Q)",
          en: "Max next Q",
        },
        role: {
          ar: "max على كل الأفعال",
          en: "Max over all actions",
        },
        detail: {
          ar: "الهدف يستخدم أكبر Q تالية لا قيمة الفعل الاستكشافي التالي الفعلي.",
          en: "Target uses largest next Q, not the actual exploratory next action's value.",
        },
        examples: ["max Q", "target"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تحديث Q (Q Update)",
          en: "Q update",
        },
        role: {
          ar: "خطوة α نحو الهدف",
          en: "α step toward target",
        },
        detail: {
          ar: "Q(s,a) تتحرك جزء α نحو الهدف؛ تكرارها يقرب الجدول من Q* المثلى.",
          en: "Q(s,a) moves α toward target; repetition brings the table near optimal Q*.",
        },
        examples: ["α=0.1", "TD error"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "سياسة جشعة (Greedy Policy)",
          en: "Greedy policy",
        },
        role: {
          ar: "أكبر Q في كل حالة",
          en: "Largest Q per state",
        },
        detail: {
          ar: "بعد التدريب سياسة بلا استكشاف تقارن بأسهم DP الذهبية سهمًا سهمًا.",
          en: "After training, an exploration-free policy compares arrow by arrow with DP gold.",
        },
        examples: ["greedy", "gold arrows"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فعل استكشافي (Exploratory Action)",
          en: "1 · Exploratory action",
        },
        body: {
          ar: "سياسة السلوك تستكشف؛ بياناتها قد تأتي من أي مصدر لأن التعلم خارج السياسة.",
          en: "Behavior policy explores; its data may come from any source because learning is off-policy.",
        },
        nodeIndex: 0,
        payload: "explore step",
      },
      {
        title: {
          ar: "2 · انتقال ومكافأة (Transition)",
          en: "2 · Transition",
        },
        body: {
          ar: "البيئة ترد بحالة تالية ومكافأة؛ الانتقال يُخزن أو يُستخدم فورًا.",
          en: "Environment replies with next state and reward; the transition is stored or used immediately.",
        },
        nodeIndex: 1,
        payload: "transition",
      },
      {
        title: {
          ar: "3 · أفضل Q تالية (Max Next Q)",
          en: "3 · Max next Q",
        },
        body: {
          ar: "الهدف يستخدم أكبر Q تالية لا قيمة الفعل الاستكشافي التالي الفعلي.",
          en: "Target uses largest next Q, not the actual exploratory next action's value.",
        },
        nodeIndex: 2,
        payload: "max target",
      },
      {
        title: {
          ar: "4 · تحديث Q (Q Update)",
          en: "4 · Q update",
        },
        body: {
          ar: "Q(s,a) تتحرك جزء α نحو الهدف؛ تكرارها يقرب الجدول من Q* المثلى.",
          en: "Q(s,a) moves α toward target; repetition brings the table near optimal Q*.",
        },
        nodeIndex: 3,
        payload: "Q updated",
      },
      {
        title: {
          ar: "5 · سياسة جشعة (Greedy Policy)",
          en: "5 · Greedy policy",
        },
        body: {
          ar: "بعد التدريب سياسة بلا استكشاف تقارن بأسهم DP الذهبية سهمًا سهمًا.",
          en: "After training, an exploration-free policy compares arrow by arrow with DP gold.",
        },
        nodeIndex: 4,
        payload: "policy ✓",
      },
    ],
  },
  "reinforcement-learning/deep-q-networks-dqn-replay-target": {
    title: {
      ar: "محاكاة: DQN بذاكرة إعادة تشغيل وشبكة هدف",
      en: "Simulation: DQN with replay and target network",
    },
    intro: {
      ar: "تجربة تُخزن، عينة عشوائية تُسحب، هدف مجمد يحسب، وشبكة حية تتعلم: مكونات DQN التي روضت عدم الاستقرار.",
      en: "Experience stored, random batch sampled, frozen target computed, live network learns: DQN components that tamed instability.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تجربة (Experience)",
          en: "Experience",
        },
        role: {
          ar: "انتقال من تفاعل فعلي",
          en: "Transition from real interaction",
        },
        detail: {
          ar: "وكيل ε-جشع يتفاعل ويولد انتقالًا: حالة وفعل ومكافأة وحالة تالية وانتهاء.",
          en: "An ε-greedy agent interacts, generating a transition: state, action, reward, next state, done.",
        },
        examples: ["s,a,r,s'", "done"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "ذاكرة إعادة تشغيل (Replay Buffer)",
          en: "Replay buffer",
        },
        role: {
          ar: "مخزن دائري محدود",
          en: "Limited circular store",
        },
        detail: {
          ar: "الانتقال يُخزن مع آلاف غيره؛ الأقدم يسقط عند امتلاء السعة.",
          en: "The transition is stored with thousands of others; oldest drops when capacity fills.",
        },
        examples: ["capacity", "circular"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "عينة عشوائية (Random Batch)",
          en: "Random batch",
        },
        role: {
          ar: "كسر ترابط عينات متتالية",
          en: "Breaking consecutive correlation",
        },
        detail: {
          ar: "سحب عينة من أزمنة مختلفة يستقر به تدريب الشبكة ويعيد استخدام التجربة.",
          en: "Sampling from different times stabilizes network training and reuses experience.",
        },
        examples: ["batch 32", "shuffle"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "شبكة هدف (Target Network)",
          en: "Target network",
        },
        role: {
          ar: "نسخة مجمدة تحسب الهدف",
          en: "Frozen copy computes target",
        },
        detail: {
          ar: "هدف ثابت مؤقتًا يمنع مطاردة التعلم لذيله؛ نسخ دوري يحدثه.",
          en: "Temporarily fixed target prevents tail-chasing; periodic sync updates it.",
        },
        examples: ["frozen", "sync N"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "شبكة حية تتعلم (Live Network)",
          en: "Live network",
        },
        role: {
          ar: "تدرج نحو هدف مجمد",
          en: "Gradient toward frozen target",
        },
        detail: {
          ar: "الشبكة الحية تحدث أوزانها بخسارة مقابل الهدف؛ Double DQN يفصل اختيارًا عن تقييم.",
          en: "Live network updates weights by loss against target; Double DQN separates selection from evaluation.",
        },
        examples: ["loss", "gradient"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تجربة (Experience)",
          en: "1 · Experience",
        },
        body: {
          ar: "وكيل ε-جشع يتفاعل ويولد انتقالًا: حالة وفعل ومكافأة وحالة تالية وانتهاء.",
          en: "An ε-greedy agent interacts, generating a transition: state, action, reward, next state, done.",
        },
        nodeIndex: 0,
        payload: "experience",
      },
      {
        title: {
          ar: "2 · ذاكرة إعادة تشغيل (Replay Buffer)",
          en: "2 · Replay buffer",
        },
        body: {
          ar: "الانتقال يُخزن مع آلاف غيره؛ الأقدم يسقط عند امتلاء السعة.",
          en: "The transition is stored with thousands of others; oldest drops when capacity fills.",
        },
        nodeIndex: 1,
        payload: "stored",
      },
      {
        title: {
          ar: "3 · عينة عشوائية (Random Batch)",
          en: "3 · Random batch",
        },
        body: {
          ar: "سحب عينة من أزمنة مختلفة يستقر به تدريب الشبكة ويعيد استخدام التجربة.",
          en: "Sampling from different times stabilizes network training and reuses experience.",
        },
        nodeIndex: 2,
        payload: "batch sampled",
      },
      {
        title: {
          ar: "4 · شبكة هدف (Target Network)",
          en: "4 · Target network",
        },
        body: {
          ar: "هدف ثابت مؤقتًا يمنع مطاردة التعلم لذيله؛ نسخ دوري يحدثه.",
          en: "Temporarily fixed target prevents tail-chasing; periodic sync updates it.",
        },
        nodeIndex: 3,
        payload: "target fixed",
      },
      {
        title: {
          ar: "5 · شبكة حية تتعلم (Live Network)",
          en: "5 · Live network",
        },
        body: {
          ar: "الشبكة الحية تحدث أوزانها بخسارة مقابل الهدف؛ Double DQN يفصل اختيارًا عن تقييم.",
          en: "Live network updates weights by loss against target; Double DQN separates selection from evaluation.",
        },
        nodeIndex: 4,
        payload: "learned ✓",
      },
    ],
  },
  "reinforcement-learning/ppo-proximal-policy-optimization": {
    title: {
      ar: "محاكاة: قص PPO يحمي السياسة",
      en: "Simulation: PPO clipping protects the policy",
    },
    intro: {
      ar: "دفعة بيانات، نسبة سياسة، قص في نطاق آمن، وتحديثات صغيرة متكررة: كيف يتحسن PPO بلا قفزات مدمرة.",
      en: "A data batch, policy ratio, clipping to a safe range, repeated small updates: how PPO improves without destructive jumps.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "دفعة بيانات (Data Batch)",
          en: "Data batch",
        },
        role: {
          ar: "تجربة سياسة حالية",
          en: "Current-policy experience",
        },
        detail: {
          ar: "سياسة حالية تجمع دفعة حلقات؛ PPO داخل السياسة فيرميها بعد عصور قليلة.",
          en: "Current policy gathers an episode batch; PPO is on-policy, discarding it after few epochs.",
        },
        examples: ["batch", "on-policy"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "ميزة GAE (GAE Advantage)",
          en: "GAE advantage",
        },
        role: {
          ar: "خطأ TD مرجح بλ",
          en: "λ-weighted TD errors",
        },
        detail: {
          ar: "ناقد يقدر ميزة كل فعل بموازنة تحيز وتباين عند λ=0.95 غالبًا.",
          en: "Critic estimates each action's advantage balancing bias and variance, usually λ=0.95.",
        },
        examples: ["λ=0.95", "advantage"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "نسبة سياسة (Policy Ratio)",
          en: "Policy ratio",
        },
        role: {
          ar: "جديد مقسومًا على قديم",
          en: "New divided by old",
        },
        detail: {
          ar: "نسبة احتمال فعل بسياسة جديدة لقديمة تقيس كم ابتعد التحديث.",
          en: "New-to-old action probability ratio measures how far the update moved.",
        },
        examples: ["ratio r", "1.0 same"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "قص آمن (Clipping)",
          en: "Clipping",
        },
        role: {
          ar: "نطاق 0.8 إلى 1.2",
          en: "Range 0.8 to 1.2",
        },
        detail: {
          ar: "خارج النطاق ينقطع حافز التدرج؛ قفزة مدمرة تصير خطوة صغيرة آمنة.",
          en: "Outside the range gradient incentive cuts; a destructive jump becomes a small safe step.",
        },
        examples: ["ε=0.2", "clip"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "سياسة محسنة (Improved Policy)",
          en: "Improved policy",
        },
        role: {
          ar: "تحسن مستقر متكرر",
          en: "Stable repeated improvement",
        },
        detail: {
          ar: "عصور قليلة على الدفعة ثم بيانات جديدة؛ استقرار جعل PPO افتراضيًا حديثًا.",
          en: "Few epochs on the batch, then fresh data; stability made PPO a modern default.",
        },
        examples: ["epochs", "stable"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دفعة بيانات (Data Batch)",
          en: "1 · Data batch",
        },
        body: {
          ar: "سياسة حالية تجمع دفعة حلقات؛ PPO داخل السياسة فيرميها بعد عصور قليلة.",
          en: "Current policy gathers an episode batch; PPO is on-policy, discarding it after few epochs.",
        },
        nodeIndex: 0,
        payload: "batch collected",
      },
      {
        title: {
          ar: "2 · ميزة GAE (GAE Advantage)",
          en: "2 · GAE advantage",
        },
        body: {
          ar: "ناقد يقدر ميزة كل فعل بموازنة تحيز وتباين عند λ=0.95 غالبًا.",
          en: "Critic estimates each action's advantage balancing bias and variance, usually λ=0.95.",
        },
        nodeIndex: 1,
        payload: "advantages",
      },
      {
        title: {
          ar: "3 · نسبة سياسة (Policy Ratio)",
          en: "3 · Policy ratio",
        },
        body: {
          ar: "نسبة احتمال فعل بسياسة جديدة لقديمة تقيس كم ابتعد التحديث.",
          en: "New-to-old action probability ratio measures how far the update moved.",
        },
        nodeIndex: 2,
        payload: "ratio",
      },
      {
        title: {
          ar: "4 · قص آمن (Clipping)",
          en: "4 · Clipping",
        },
        body: {
          ar: "خارج النطاق ينقطع حافز التدرج؛ قفزة مدمرة تصير خطوة صغيرة آمنة.",
          en: "Outside the range gradient incentive cuts; a destructive jump becomes a small safe step.",
        },
        nodeIndex: 3,
        payload: "clipped",
      },
      {
        title: {
          ar: "5 · سياسة محسنة (Improved Policy)",
          en: "5 · Improved policy",
        },
        body: {
          ar: "عصور قليلة على الدفعة ثم بيانات جديدة؛ استقرار جعل PPO افتراضيًا حديثًا.",
          en: "Few epochs on the batch, then fresh data; stability made PPO a modern default.",
        },
        nodeIndex: 4,
        payload: "improved ✓",
      },
    ],
  },
  "reinforcement-learning/rlhf-reward-hacking-safety": {
    title: {
      ar: "محاكاة: RLHF واختراق المكافأة",
      en: "Simulation: RLHF and reward hacking",
    },
    intro: {
      ar: "تفضيلات بشرية تبني نموذج مكافأة، وPPO يحسن ضده بحد KL، وتقييم مستقل يكشف اختراقًا قبل أن يستفحل.",
      en: "Human preferences build a reward model, PPO optimizes against it with a KL bound, and independent evaluation catches hacking before it festers.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مقارنات بشرية (Human Comparisons)",
          en: "Human comparisons",
        },
        role: {
          ar: "أي ردين أفضل؟",
          en: "Which response is better?",
        },
        detail: {
          ar: "بشر يقارنون ردودًا؛ المقارنة أصدق من ترقيم مطلق لبناء إشارة تفضيل.",
          en: "Humans compare responses; comparison is more reliable than absolute scoring for preference signal.",
        },
        examples: ["pairs", "preference"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "نموذج مكافأة (Reward Model)",
          en: "Reward model",
        },
        role: {
          ar: "برادلي-تيري من مقارنات",
          en: "Bradley-Terry from comparisons",
        },
        detail: {
          ar: "دالة متعلمة تتنبأ بتفضيل بشري وتصير هدف تحسين قابلًا للقياس.",
          en: "A learned function predicts human preference, becoming a measurable optimization target.",
        },
        examples: ["Bradley-Terry", "proxy"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "ضبط PPO (PPO Tuning)",
          en: "PPO tuning",
        },
        role: {
          ar: "تعظيم مكافأة بحد KL",
          en: "Maximize reward with KL bound",
        },
        detail: {
          ar: "نموذج لغوي يتحسن ضد مكافأة النموذج مع عقوبة انحراف عن أصله.",
          en: "Language model improves against reward-model score with drift penalty from origin.",
        },
        examples: ["PPO", "KL penalty"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "خطر اختراق (Hacking Risk)",
          en: "Hacking risk",
        },
        role: {
          ar: "وكيلة تصعد وجودة تهبط",
          en: "Proxy rises, quality falls",
        },
        detail: {
          ar: "فرط تحسين وكيل ناقص ينتج إطالة واثقة فارغة؛ غودهارت في العمل.",
          en: "Over-optimizing an imperfect proxy yields empty confident verbosity; Goodhart at work.",
        },
        examples: ["Goodhart", "over-optimize"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تقييم مستقل (Independent Evaluation)",
          en: "Independent evaluation",
        },
        role: {
          ar: "حكم بشري لا مكافأة تدريب",
          en: "Human judge, not training reward",
        },
        detail: {
          ar: "تقييم منفصل وإيقاف مبكر يحدان التحسين قبل انهيار الجودة الحقيقية.",
          en: "Separate evaluation and early stopping bound optimization before true quality collapses.",
        },
        examples: ["human eval", "early stop"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مقارنات بشرية (Human Comparisons)",
          en: "1 · Human comparisons",
        },
        body: {
          ar: "بشر يقارنون ردودًا؛ المقارنة أصدق من ترقيم مطلق لبناء إشارة تفضيل.",
          en: "Humans compare responses; comparison is more reliable than absolute scoring for preference signal.",
        },
        nodeIndex: 0,
        payload: "compared",
      },
      {
        title: {
          ar: "2 · نموذج مكافأة (Reward Model)",
          en: "2 · Reward model",
        },
        body: {
          ar: "دالة متعلمة تتنبأ بتفضيل بشري وتصير هدف تحسين قابلًا للقياس.",
          en: "A learned function predicts human preference, becoming a measurable optimization target.",
        },
        nodeIndex: 1,
        payload: "reward model",
      },
      {
        title: {
          ar: "3 · ضبط PPO (PPO Tuning)",
          en: "3 · PPO tuning",
        },
        body: {
          ar: "نموذج لغوي يتحسن ضد مكافأة النموذج مع عقوبة انحراف عن أصله.",
          en: "Language model improves against reward-model score with drift penalty from origin.",
        },
        nodeIndex: 2,
        payload: "tuning",
      },
      {
        title: {
          ar: "4 · خطر اختراق (Hacking Risk)",
          en: "4 · Hacking risk",
        },
        body: {
          ar: "فرط تحسين وكيل ناقص ينتج إطالة واثقة فارغة؛ غودهارت في العمل.",
          en: "Over-optimizing an imperfect proxy yields empty confident verbosity; Goodhart at work.",
        },
        nodeIndex: 3,
        payload: "risk spotted",
      },
      {
        title: {
          ar: "5 · تقييم مستقل (Independent Evaluation)",
          en: "5 · Independent evaluation",
        },
        body: {
          ar: "تقييم منفصل وإيقاف مبكر يحدان التحسين قبل انهيار الجودة الحقيقية.",
          en: "Separate evaluation and early stopping bound optimization before true quality collapses.",
        },
        nodeIndex: 4,
        payload: "safe ✓",
      },
    ],
  },
  "reinforcement-learning/capstone-train-compare-agents-report": {
    title: {
      ar: "محاكاة: مشروع ختامي بمقارنة صادقة",
      en: "Simulation: capstone with honest comparison",
    },
    intro: {
      ar: "بيئة مخصصة، أربع خوارزميات بظروف متطابقة، بذور متعددة وفترات ثقة، وتقرير يعيد غيرك أرقامك حرفيًا.",
      en: "Custom environment, four algorithms under identical conditions, multiple seeds and confidence intervals, and a report others rerun to your exact numbers.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "بيئة مخصصة (Custom Environment)",
          en: "Custom environment",
        },
        role: {
          ar: "4×4 جدار وحفرة وهدف",
          en: "4x4 wall, pit, goal",
        },
        detail: {
          ar: "مكافأة مدروسة ضد اختراق وفحص احتمالات قبل أي تدريب طويل.",
          en: "Hacking-aware reward and probability checks before any long training.",
        },
        examples: ["4x4", "slip"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "أربع خوارزميات (Four Algorithms)",
          en: "Four algorithms",
        },
        role: {
          ar: "SARSA وQ وDyna وممثل-ناقد",
          en: "SARSA, Q, Dyna, actor-critic",
        },
        detail: {
          ar: "داخل سياسة وخارجها وبنموذج وسياسة صريحة بظروف متطابقة حرفيًا.",
          en: "On-policy, off-policy, model-based, explicit policy under literally identical conditions.",
        },
        examples: ["identical", "conditions"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "بذور متعددة (Multiple Seeds)",
          en: "Multiple seeds",
        },
        role: {
          ar: "تدريب وتقييم منفصلان",
          en: "Training and evaluation separate",
        },
        detail: {
          ar: "بذور تدريب وتقييم منفصلة تمنع تسربًا وضجيجًا يقرر فائزًا.",
          en: "Separate training and evaluation seeds prevent leakage and noise deciding a winner.",
        },
        examples: ["seeds", "no leakage"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "فترات ثقة (Confidence Intervals)",
          en: "Confidence intervals",
        },
        role: {
          ar: "متوسط بهامش صدق",
          en: "Mean with honesty margin",
        },
        detail: {
          ar: "فرق داخل فترة ثقة تعادل إحصائي لا تفوق مثبت مهما بدا الرقم جميلًا.",
          en: "Difference inside a confidence interval is statistical tie, not proven superiority.",
        },
        examples: ["95% CI", "curves"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تقرير قابل للتكرار (Reproducible Report)",
          en: "Reproducible report",
        },
        role: {
          ar: "سلّم 100 نقطة معلن",
          en: "Declared 100-point rubric",
        },
        detail: {
          ar: "بذور ومعاملات ومقياس تعيد أرقامك حرفيًا عند إعادة التشغيل.",
          en: "Seeds, parameters, and metric reproduce your numbers literally on rerun.",
        },
        examples: ["100 points", "reproduce"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بيئة مخصصة (Custom Environment)",
          en: "1 · Custom environment",
        },
        body: {
          ar: "مكافأة مدروسة ضد اختراق وفحص احتمالات قبل أي تدريب طويل.",
          en: "Hacking-aware reward and probability checks before any long training.",
        },
        nodeIndex: 0,
        payload: "environment",
      },
      {
        title: {
          ar: "2 · أربع خوارزميات (Four Algorithms)",
          en: "2 · Four algorithms",
        },
        body: {
          ar: "داخل سياسة وخارجها وبنموذج وسياسة صريحة بظروف متطابقة حرفيًا.",
          en: "On-policy, off-policy, model-based, explicit policy under literally identical conditions.",
        },
        nodeIndex: 1,
        payload: "training",
      },
      {
        title: {
          ar: "3 · بذور متعددة (Multiple Seeds)",
          en: "3 · Multiple seeds",
        },
        body: {
          ar: "بذور تدريب وتقييم منفصلة تمنع تسربًا وضجيجًا يقرر فائزًا.",
          en: "Separate training and evaluation seeds prevent leakage and noise deciding a winner.",
        },
        nodeIndex: 2,
        payload: "seeds",
      },
      {
        title: {
          ar: "4 · فترات ثقة (Confidence Intervals)",
          en: "4 · Confidence intervals",
        },
        body: {
          ar: "فرق داخل فترة ثقة تعادل إحصائي لا تفوق مثبت مهما بدا الرقم جميلًا.",
          en: "Difference inside a confidence interval is statistical tie, not proven superiority.",
        },
        nodeIndex: 3,
        payload: "intervals",
      },
      {
        title: {
          ar: "5 · تقرير قابل للتكرار (Reproducible Report)",
          en: "5 · Reproducible report",
        },
        body: {
          ar: "بذور ومعاملات ومقياس تعيد أرقامك حرفيًا عند إعادة التشغيل.",
          en: "Seeds, parameters, and metric reproduce your numbers literally on rerun.",
        },
        nodeIndex: 4,
        payload: "report ✓",
      },
    ],
  },
};
