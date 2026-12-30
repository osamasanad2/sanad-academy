import type { CourseLesson } from "@/data/course-types";

/** Unit 1: foundations — agent, bandits, MDP, value, Bellman. */
export const reinforcementLearningUnit1Lessons: CourseLesson[] = [
  {
    slug: "rl-from-zero-agent-environment-loop",
    titleAr:
      "التعلم المعزز من الصفر (Reinforcement Learning): الوكيل والبيئة والمكافأة",
    titleEn: "Reinforcement Learning from Zero: Agent, Environment, Reward",
    summaryAr:
      "من الصفر المطلق: وكيل (Agent) يتصرف في بيئة (Environment)، يرى حالة (State)، يختار فعلًا (Action)، ويتلقى مكافأة (Reward). تبني بيدك عالم شبكة صغيرًا (Gridworld) بلغة Python وتشغّل حلقة التفاعل خطوة خطوة حتى تصل إلى الهدف.",
    summaryEn:
      "From absolute zero: an agent acts in an environment, sees a state, chooses an action, and receives a reward. You build a tiny gridworld in Python and run the interaction loop step by step until it reaches the goal.",
    duration: "70 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "لا خلفية سابقة: كل مصطلح يُشرح عربيًا وإنجليزيًا عند أول ظهوره.",
      "محرر نصوص وطرفية لتشغيل Python؛ سنثبّته معًا في القسم الأول.",
    ],
    prerequisitesEn: [
      "No prior background: every term is explained in Arabic and English at first use.",
      "A text editor and terminal for Python; we set it up together in section one.",
    ],
    objectivesAr: [
      "شرح حلقة الوكيل والبيئة (Agent–Environment Loop) بمثال يومي.",
      "تمييز الحالة والفعل والمكافأة والحلقة (Episode) في أي مشكلة.",
      "بناء عالم شبكة 3×3 وتشغيل خطواته وقراءة مخرجاته حرفيًا.",
      "تفسير لماذا المكافأة إشارة تعليم لا إجابة جاهزة.",
      "تعديل مكافأة أو جدار وملاحظة كيف يتغير سلوك المسار.",
    ],
    objectivesEn: [
      "Explain the agent–environment loop with an everyday example.",
      "Identify state, action, reward, and episode in any problem.",
      "Build a 3x3 gridworld, run its steps, and read the literal output.",
      "Explain why reward is a teaching signal, not a ready-made answer.",
      "Change a reward or wall and observe how the path changes.",
    ],
    explanationAr: [
      "تخيّل طفلًا يتعلم ركوب الدراجة: لا أحد يملي عليه زاوية المقود الصحيحة في كل لحظة؛ يجرّب، يميل، يسقط أو يتقدم، ومن نتيجة كل محاولة يتعلم. هذا هو التعلم المعزز (Reinforcement Learning، واختصاره RL): تعلّم بالتجربة والخطأ موجَّهًا بإشارة نجاح أو فشل تسمى المكافأة (Reward). المتعلم يسمى الوكيل (Agent)، وكل ما يتفاعل معه يسمى البيئة (Environment): الدراجة والطريق والجاذبية معًا.",
      "في كل خطوة زمنية يرى الوكيل حالة (State) تلخّص ما يحتاجه للقرار: موضعه على الشبكة مثلًا. يختار فعلًا (Action) من أفعال متاحة: أعلى، أسفل، يمين، يسار. تستجيب البيئة بحالة جديدة ومكافأة رقمية: +10 عند بلوغ الهدف، و−1 لكل خطوة عادية حتى يفضّل الطريق الأقصر. تسلسل كامل من البداية حتى النهاية يسمى حلقة (Episode). هدف الوكيل ليس مكافأة خطوة واحدة بل مجموع مكافآت الحلقة كلها.",
      "لماذا هذا مهم؟ لأن مشكلات كثيرة لا نملك فيها الإجابة الصحيحة لكل موقف، لكننا نستطيع تقييم النتيجة: روبوت يمسك قطعة، لاعب شطرنج، نظام توصية، أو نموذج لغوي يُضبط بتفضيلات البشر. في هذا الكورس نبني كل شيء من الصفر بلغة Python وبمكتبتها القياسية فقط، في عالم شبكة صغير تراه عينك، ثم نكبر تدريجيًا حتى الخوارزميات الحديثة مثل DQN وPPO. لا رياضيات ثقيلة في البداية: أرقام صغيرة وحساب يدوي أولًا، والصيغة العامة بعد أن ترى المثال.",
    ],
    explanationEn: [
      "Imagine a child learning to ride a bicycle: nobody dictates the correct handlebar angle at every instant; they try, lean, fall or move forward, and learn from each attempt's outcome. That is reinforcement learning (RL): learning by trial and error, guided by a success-or-failure signal called the reward. The learner is the agent, and everything it interacts with is the environment: bicycle, road, and gravity together.",
      "At each time step the agent sees a state summarizing what it needs to decide: its grid position, say. It picks an action from those available: up, down, right, left. The environment responds with a new state and a numeric reward: +10 for reaching the goal, −1 per ordinary step so shorter paths are preferred. A full run from start to finish is an episode. The agent's goal is not one step's reward but the sum over the whole episode.",
      "Why does this matter? Many problems have no known correct answer for every situation, yet we can score the outcome: a robot grasping a part, a chess player, a recommender, or a language model tuned by human preferences. In this course we build everything from zero in Python with only its standard library, in a tiny gridworld you can see, then grow step by step to modern algorithms such as DQN and PPO. No heavy mathematics first: small numbers and hand calculation, then the general formula after the example.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أول نجاح عملي — وكيل يمشي على شبكة",
          en: "From zero: first success — an agent walking a grid",
        },
        paragraphs: {
          ar: [
            "تجهيز الأدوات: ثبّت Python من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. لا مكتبات خارجية في هذا الكورس كله تقريبًا: المكتبة القياسية تكفي.",
            "الآن المثال سطرًا سطرًا: (1) الموضع زوج (صف، عمود) يبدأ (0,0). (2) الهدف (2,2). (3) قاموس أفعال يحوّل الاسم إلى إزاحة. (4) خطة أفعال جاهزة مؤقتًا — لاحقًا سيختار الوكيل بنفسه. (5) كل خطوة: حدّث الموضع، واحسب المكافأة: +10 عند الهدف و−1 غير ذلك، واطبع. غيّر ترتيب الخطة وشغّل مجددًا ولاحظ تغيّر المجموع.",
          ],
          en: [
            "Tooling: install Python from python.org and VS Code, open a terminal, run python3 --version; a version number means you are ready. Almost no external libraries in this whole course: the standard library suffices.",
            "Now the example line by line: (1) position is a (row, column) pair starting at (0,0). (2) goal is (2,2). (3) an action dictionary maps names to offsets. (4) a ready-made action plan for now — later the agent chooses itself. (5) each step: update position, compute reward (+10 at goal, −1 otherwise), print. Reorder the plan, rerun, and watch the total change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# وكيل يمشي على شبكة 3x3 من (0,0) إلى الهدف (2,2)\npos = (0, 0)                 # الحالة: الموضع الحالي (صف، عمود)\ngoal = (2, 2)                # موضع الهدف\nmoves = {"down": (1, 0), "right": (0, 1), "up": (-1, 0), "left": (0, -1)}\nplan = ["down", "right", "down", "right"]   # خطة مؤقتة جاهزة\ntotal = 0\nfor step, action in enumerate(plan, 1):\n    dr, dc = moves[action]\n    pos = (pos[0] + dr, pos[1] + dc)        # الحالة الجديدة\n    reward = 10 if pos == goal else -1      # المكافأة من البيئة\n    total += reward\n    print(f"step {step}: {action:5s} -> {pos} reward={reward:+d} total={total:+d}")\nprint("reached goal:", pos == goal)',
          explanation: {
            ar: "المجموع +7 لأن ثلاث خطوات عادية كلفت −3 وخطوة الهدف أعطت +10. لاحظ أن الوكيل لم يتعلم بعد؛ نفّذ خطة فقط. التعلم يبدأ حين يختار الأفعال بنفسه ويحسّن اختياره من المكافآت.",
            en: "The total is +7 because three ordinary steps cost −3 and the goal step gave +10. Notice the agent has not learned yet; it only executed a plan. Learning starts when it chooses actions itself and improves from rewards.",
          },
          expectedOutput:
            "step 1: down  -> (1, 0) reward=-1 total=-1\nstep 2: right -> (1, 1) reward=-1 total=-2\nstep 3: down  -> (2, 1) reward=-1 total=-3\nstep 4: right -> (2, 2) reward=+10 total=+7\nreached goal: True",
        },
      },
      {
        title: {
          ar: "تشريح أي مشكلة تعلم معزز: خمسة أسئلة",
          en: "Anatomy of any RL problem: five questions",
        },
        paragraphs: {
          ar: [
            "قبل أي خوارزمية، أجب عن خمسة أسئلة: من الوكيل؟ ما الحالة التي يراها؟ ما الأفعال المتاحة؟ ما المكافأة ومتى تأتي؟ متى تنتهي الحلقة؟ روبوت مستودع: الوكيل الروبوت، الحالة موضعه وحمولته، الأفعال حركاته، المكافأة + عند تسليم طلب و− عند اصطدام، والحلقة وردية عمل واحدة.",
            "أخطر قرار تصميمي هو المكافأة: الوكيل سيعظّم ما كتبتَه لا ما قصدتَه. لو كافأتَ روبوت تنظيف على كمية الغبار المجموعة فقد ينثر الغبار ليجمعه مجددًا. هذه الظاهرة تسمى اختراق المكافأة (Reward Hacking) ونعود إليها في نهاية الكورس؛ منذ الآن اكتب المكافأة كأن خصمًا ذكيًا سيستغل كل ثغرة فيها.",
          ],
          en: [
            "Before any algorithm, answer five questions: who is the agent? What state does it see? Which actions are available? What is the reward and when does it arrive? When does the episode end? Warehouse robot: the robot is the agent, state is position and load, actions are moves, reward is + for delivering an order and − for collisions, and an episode is one work shift.",
            "The most dangerous design decision is the reward: the agent maximizes what you wrote, not what you meant. Reward a cleaning robot for dust collected and it may scatter dust to collect it again. This is reward hacking, revisited at the course's end; from now on, write rewards as if a clever adversary will exploit every loophole.",
          ],
        },
        table: {
          title: {
            ar: "قرار: هل مشكلتك تعلم معزز أصلًا؟",
            en: "Decision: is your problem RL at all?",
          },
          headers: {
            ar: ["السؤال", "إن كانت الإجابة نعم", "مثال"],
            en: ["Question", "If yes", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "هل قرار اليوم يؤثر في مواقف الغد؟",
                "مرشحة بقوة للتعلم المعزز",
                "شطرنج، روبوت، تسعير متسلسل",
              ],
              cellsEn: [
                "Do today's decisions affect tomorrow's situations?",
                "Strong RL candidate",
                "Chess, robot, sequential pricing",
              ],
            },
            {
              cellsAr: [
                "هل عندك إجابة صحيحة جاهزة لكل مثال؟",
                "تعلم خاضع للإشراف أبسط",
                "تصنيف صور موسومة",
              ],
              cellsEn: [
                "Do you have a ready correct answer per example?",
                "Supervised learning is simpler",
                "Classifying labeled images",
              ],
            },
            {
              cellsAr: [
                "هل تستطيع تقييم النتيجة برقم؟",
                "المكافأة ممكنة التصميم",
                "زمن توصيل، ربح، فوز",
              ],
              cellsEn: [
                "Can you score the outcome with a number?",
                "A reward can be designed",
                "Delivery time, profit, win",
              ],
            },
            {
              cellsAr: [
                "هل التجربة الخاطئة خطرة أو مكلفة جدًا؟",
                "محاكاة أولًا أو تعلم حذر",
                "قيادة حقيقية، طب",
              ],
              cellsEn: [
                "Is a wrong trial dangerous or very costly?",
                "Simulate first, or learn cautiously",
                "Real driving, medicine",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حلقة كاملة بسياسة عشوائية: خط الأساس",
          en: "A full episode with a random policy: the baseline",
        },
        paragraphs: {
          ar: [
            "السياسة (Policy) هي قاعدة اختيار الفعل. أبسط سياسة: العشوائية. نشغّلها على الشبكة نفسها ببذرة ثابتة (Seed) حتى تكون النتيجة قابلة للتكرار، ونقيس عدد الخطوات والمجموع. هذا خط الأساس (Baseline) الذي يجب أن تتفوق عليه أي خوارزمية لاحقة؛ بلا خط أساس لا تعرف إن كان «التعلم» تحسينًا أم ضجيجًا.",
            "لاحظ قاعدة الجدران: الحركة التي تخرج عن الشبكة تُبقي الوكيل مكانه لكنها تكلفه −1. البيئة هي من يفرض القواعد؛ الوكيل يكتشفها بالمكافآت لا بقراءة الكود.",
          ],
          en: [
            "A policy is the rule for choosing actions. The simplest: random. We run it on the same grid with a fixed seed so results are reproducible, and measure steps and total. This is the baseline every later algorithm must beat; without a baseline you cannot tell learning from noise.",
            "Notice the wall rule: a move leaving the grid keeps the agent in place but still costs −1. The environment enforces the rules; the agent discovers them through rewards, not by reading code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سياسة عشوائية على الشبكة نفسها: خط الأساس الذي سنتفوق عليه\nimport random\nrandom.seed(7)                      # بذرة ثابتة = نتيجة قابلة للتكرار\npos, goal, total = (0, 0), (2, 2), 0\nmoves = [(1, 0), (0, 1), (-1, 0), (0, -1)]\nfor step in range(1, 51):\n    dr, dc = random.choice(moves)   # فعل عشوائي\n    nxt = (min(2, max(0, pos[0] + dr)), min(2, max(0, pos[1] + dc)))\n    reward = 10 if nxt == goal else -1\n    pos, total = nxt, total + reward\n    if pos == goal:\n        print(f"reached goal in {step} steps, total={total:+d}")\n        break\nelse:\n    print(f"not reached in 50 steps, total={total:+d}")',
          explanation: {
            ar: "العشوائية وصلت لكن بثمن خطوات كثيرة ومجموع سالب غالبًا. قارن +7 للخطة الجيدة بهذا الرقم: الفجوة بينهما هي ما ستغلقه خوارزميات الكورس.",
            en: "Randomness arrived but paid many steps and usually a negative total. Compare the good plan's +7 with this number: the gap between them is what this course's algorithms will close.",
          },
          expectedOutput: "reached goal in 26 steps, total=-15",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ثبّت البذرة دائمًا",
            en: "Tip: always fix the seed",
          },
          body: {
            ar: "كل تجربة في هذا الكورس تبدأ بـ random.seed(...) برقم ثابت؛ بدونه تتغير النتائج كل تشغيل ولا تستطيع مقارنة خوارزميتين بعدل.",
            en: "Every experiment here starts with random.seed(...) fixed; without it results change each run and algorithms cannot be compared fairly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مكافأة كل خطوة إيجابية",
          en: "Mistake: making every step reward positive",
        },
        body: {
          ar: "إن كانت كل خطوة +1 فلن يسرع الوكيل أبدًا؛ قد يدور للأبد جامعًا. عقوبة خطوة صغيرة −1 تجعل الوقت مكلفًا والطريق الأقصر أفضل.",
          en: "If every step pays +1 the agent never hurries; it may loop forever collecting. A small −1 step cost makes time expensive and shorter paths better.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة ناقصة لا تكفي للقرار",
          en: "Mistake: a state too poor to decide from",
        },
        body: {
          ar: "لو رأى الوكيل عموده فقط دون صفه لاستحال عليه التخطيط. الحالة يجب أن تحمل كل ما يؤثر في المستقبل، وإلا فالمشكلة أصعب مما تبدو.",
          en: "If the agent saw only its column, planning would be impossible. State must carry everything affecting the future, or the problem is harder than it looks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحكم على التعلم من حلقة واحدة",
          en: "Mistake: judging learning from one episode",
        },
        body: {
          ar: "حلقة محظوظة لا تعني سياسة جيدة. قِس متوسط حلقات كثيرة وبذور متعددة قبل أي استنتاج.",
          en: "One lucky episode does not mean a good policy. Measure averages over many episodes and seeds before concluding anything.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شبكة أكبر وجدار",
          en: "Exercise: bigger grid with a wall",
        },
        prompt: {
          ar: "عدّل المثال الأول إلى شبكة 4×4، الهدف (3,3)، وخطة من ست خطوات تصل إليه، واطبع المجموع.",
          en: "Modify the first example to a 4x4 grid, goal (3,3), and a six-step plan reaching it; print the total.",
        },
        requirements: {
          ar: [
            "خطة صحيحة تصل الهدف في 6 خطوات بالضبط.",
            "طباعة كل خطوة والمجموع النهائي.",
          ],
          en: [
            "A valid plan reaching the goal in exactly 6 steps.",
            "Print each step and the final total.",
          ],
        },
        hint: {
          ar: "تحتاج ثلاث حركات أسفل وثلاث يمين بأي ترتيب.",
          en: "You need three downs and three rights in any order.",
        },
        solution: {
          language: "python",
          code: '# شبكة 4x4: ثلاث أسفل وثلاث يمين\npos, goal, total = (0, 0), (3, 3), 0\nmoves = {"down": (1, 0), "right": (0, 1)}\nfor action in ["down", "down", "right", "down", "right", "right"]:\n    dr, dc = moves[action]\n    pos = (pos[0] + dr, pos[1] + dc)\n    reward = 10 if pos == goal else -1\n    total += reward\n    print(action, "->", pos, f"reward={reward:+d}")\nprint("total =", total)',
          explanation: {
            ar: "خمس خطوات عادية −5 وخطوة هدف +10 فيكون المجموع +5؛ كلما كبرت الشبكة ازدادت كلفة التجول.",
            en: "Five ordinary steps −5 plus goal +10 gives +5; the bigger the grid, the costlier wandering becomes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمّم مكافأة",
          en: "Exercise: design a reward",
        },
        prompt: {
          ar: "صمّم مكافأة لوكيل توصيل طعام: اكتب في كود قيمًا للتسليم في الوقت، والتأخير، وحادث، واشرح ثغرة اختراق مكافأة واحدة محتملة وكيف تسدها.",
          en: "Design a reward for a food-delivery agent: code values for on-time delivery, lateness, and an accident; explain one reward-hacking loophole and how you close it.",
        },
        requirements: {
          ar: ["ثلاث قيم رقمية مبررة.", "ثغرة واحدة وسدّها."],
          en: ["Three justified numeric values.", "One loophole and its fix."],
        },
        hint: {
          ar: "ماذا لو كافأتَ عدد الطلبات فقط دون رضا العميل؟",
          en: "What if you reward order count only, ignoring customer satisfaction?",
        },
        solution: {
          language: "python",
          code: '# مكافأة توصيل: سرعة دون تهور\nreward = {"on_time": 10, "late_per_minute": -1, "accident": -100, "step": -0.1}\n# ثغرة: مكافأة السرعة وحدها تشجع القيادة الخطرة؛\n# السد: عقوبة حادث ضخمة وخصم على شكاوى العملاء\nscore = reward["on_time"] + 3 * reward["late_per_minute"]\nprint("delivery 3 minutes late scores:", score)',
          explanation: {
            ar: "عقوبة الحادث −100 تجعل أي اختصار خطر خاسرًا حسابيًا مهما وفّر من دقائق.",
            en: "The −100 accident penalty makes any dangerous shortcut a losing trade no matter the minutes saved.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوكيل يتعلم بالتجربة: حالة، فعل، مكافأة، حالة جديدة.",
      "المكافأة إشارة تقييم للنتيجة لا إجابة جاهزة لكل موقف.",
      "السياسة قاعدة اختيار الفعل، والعشوائية خط أساس للمقارنة.",
      "تصميم المكافأة أخطر قرار: الوكيل يعظّم المكتوب لا المقصود.",
      "بذرة ثابتة وحلقات كثيرة شرط أي قياس عادل.",
    ],
    takeawaysEn: [
      "The agent learns by trial: state, action, reward, new state.",
      "Reward scores outcomes; it is not a ready answer per situation.",
      "A policy chooses actions; randomness is the comparison baseline.",
      "Reward design is the riskiest decision: agents maximize the written, not the meant.",
      "Fixed seeds and many episodes are required for fair measurement.",
    ],
    glossary: [
      {
        term: "الوكيل (Agent)",
        definition: {
          ar: "المتعلم الذي يختار الأفعال.",
          en: "The learner that chooses actions.",
        },
      },
      {
        term: "البيئة (Environment)",
        definition: {
          ar: "كل ما يتفاعل معه الوكيل ويرد بحالة ومكافأة.",
          en: "Everything the agent interacts with, replying with state and reward.",
        },
      },
      {
        term: "الحالة (State)",
        definition: {
          ar: "ملخص الموقف اللازم لاتخاذ القرار.",
          en: "Summary of the situation needed to decide.",
        },
      },
      {
        term: "المكافأة (Reward)",
        definition: {
          ar: "رقم تقييم نتيجة الخطوة: موجب مرغوب وسالب مكروه.",
          en: "A number scoring a step's outcome: positive wanted, negative avoided.",
        },
      },
      {
        term: "الحلقة (Episode)",
        definition: {
          ar: "تشغيل كامل من البداية حتى شرط النهاية.",
          en: "A complete run from start to a termination condition.",
        },
      },
      {
        term: "السياسة (Policy)",
        definition: {
          ar: "قاعدة اختيار الفعل في كل حالة.",
          en: "The rule for choosing an action in each state.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# حلقة الوكيل والبيئة في خمسة أسطر\npos, goal = (0, 0), (1, 1)\nfor action in [(1, 0), (0, 1)]:\n    pos = (pos[0] + action[0], pos[1] + action[1])\n    print(pos, "reward", 10 if pos == goal else -1)',
    quiz: [
      {
        questionAr:
          "وكيل تنظيف كوفئ على كمية الغبار المجموعة فبدأ ينثر الغبار. ما الظاهرة؟",
        questionEn:
          "A cleaning agent rewarded for dust collected starts scattering dust. What is this?",
        optionsAr: [
          "حالة نهائية",
          "اختراق المكافأة (Reward Hacking)",
          "تعلم خاضع للإشراف — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "سياسة عشوائية",
        ],
        optionsEn: [
          "Terminal state",
          "Reward hacking",
          "Supervised learning",
          "Random policy",
        ],
        answer: 1,
        explanationAr: "الوكيل عظّم الرقم المكتوب لا القصد الحقيقي.",
        explanationEn:
          "The agent maximized the written number, not the real intent.",
      },
      {
        questionAr:
          "في شبكتنا: مكافأة الهدف +10 وكل خطوة −1. مسار من 6 خطوات مجموعه؟",
        questionEn:
          "In our grid: goal +10, each step −1. A 6-step path totals?",
        optionsAr: ["+5", "−5", "+10", "+4"],
        optionsEn: ["+5", "−5", "+10", "+4"],
        answer: 0,
        explanationAr: "خمس خطوات عادية −5 زائد +10 يساوي +5.",
        explanationEn: "Five ordinary steps −5 plus +10 equals +5.",
      },
      {
        questionAr: "ما الذي يجعل مشكلة ما مرشحة للتعلم المعزز؟",
        questionEn: "What makes a problem an RL candidate?",
        optionsAr: [
          "صور موسومة كثيرة — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "قرارات متسلسلة تؤثر في المستقبل ونتيجة قابلة للتقييم",
          "نصوص طويلة",
          "جدول بيانات نظيف",
        ],
        optionsEn: [
          "Many labeled images — in the simple usual cases we typically start the explanation with",
          "Sequential decisions affecting the future with a scorable outcome",
          "Long texts",
          "A clean spreadsheet",
        ],
        answer: 1,
        explanationAr:
          "التسلسل والتأثير المستقبلي والتقييم الرقمي هي العلامات.",
        explanationEn:
          "Sequence, future impact, and numeric scoring are the signs.",
      },
      {
        questionAr: "لماذا نثبّت البذرة العشوائية قبل التجارب؟",
        questionEn: "Why fix the random seed before experiments?",
        optionsAr: [
          "لإخفاء الأخطاء",
          "لتسريع الكود",
          "لزيادة المكافأة — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
          "لجعل النتائج قابلة للتكرار والمقارنة العادلة",
        ],
        optionsEn: [
          "To hide bugs",
          "To speed up code",
          "To raise reward — by the common first impression among many beginners in the field",
          "To make results reproducible and comparisons fair",
        ],
        answer: 3,
        explanationAr: "بذرة ثابتة تعني نفس العشوائية لكل خوارزمية نقارنها.",
        explanationEn:
          "A fixed seed gives every compared algorithm the same randomness.",
      },
    ],
  },
  {
    slug: "rl-vs-supervised-unsupervised-learning",
    titleAr:
      "التعلم المعزز مقابل الخاضع للإشراف وغير الخاضع (RL vs Supervised vs Unsupervised)",
    titleEn: "RL vs Supervised vs Unsupervised Learning",
    summaryAr:
      "ثلاثة أنماط تعلم آلي بثلاثة أنواع إشارات: إجابة صحيحة جاهزة، أو بنية خفية بلا إجابات، أو مكافأة متأخرة على سلسلة قرارات. تتعلم اختيار النمط الصحيح لمشكلتك ولماذا التعلم المعزز أصعب إحصائيًا وحسابيًا.",
    summaryEn:
      "Three machine-learning paradigms with three signal types: a ready correct answer, hidden structure without answers, or delayed reward over a decision sequence. Learn to pick the right paradigm and why RL is statistically and computationally harder.",
    duration: "65 دقيقة",
    source: "https://spinningup.openai.com/en/latest/spinningup/rl_intro.html",
    prerequisitesAr: [
      "الدرس السابق: وكيل وبيئة ومكافأة وحلقة.",
      "فكرة عامة أن النماذج تتعلم من بيانات؛ لا أكثر.",
    ],
    prerequisitesEn: [
      "Previous lesson: agent, environment, reward, episode.",
      "A general idea that models learn from data; no more.",
    ],
    objectivesAr: [
      "تمييز إشارة التعليم في الأنماط الثلاثة بدقة.",
      "شرح تأخر المكافأة ومشكلة إسناد الفضل (Credit Assignment).",
      "تفسير لماذا بيانات الوكيل غير مستقلة ومتغيرة بتغير سياسته.",
      "اختيار النمط المناسب لسيناريوهات واقعية مع تعليل.",
      "بناء مثال عددي يقارن إشارة فورية بإشارة متأخرة.",
    ],
    objectivesEn: [
      "Distinguish the teaching signal in the three paradigms precisely.",
      "Explain delayed reward and the credit assignment problem.",
      "Explain why agent data is dependent and shifts as its policy changes.",
      "Choose the right paradigm for realistic scenarios with reasoning.",
      "Build a numeric example contrasting immediate and delayed signals.",
    ],
    explanationAr: [
      "التعلم الخاضع للإشراف (Supervised Learning) يتعلم من أمثلة موسومة: صورة قطة مع كلمة «قطة»، وكل مثال يحمل إجابته الصحيحة فورًا. التعلم غير الخاضع للإشراف (Unsupervised Learning) يبحث عن بنية خفية بلا إجابات: تجميع عملاء متشابهين في شرائح. أما التعلم المعزز فلا إجابات ولا بنية جاهزة؛ مكافأة واحدة قد تأتي بعد سلسلة طويلة من القرارات، وعلى الوكيل أن يكتشف أي قراراته صنعت الفرق.",
      "هذه هي مشكلة إسناد الفضل (Credit Assignment): فاز لاعب الشطرنج بعد أربعين نقلة؛ أي نقلة كانت الحاسمة؟ في التعلم الخاضع للإشراف كل مثال يُصحَّح فورًا، أما هنا فالإشارة متأخرة (Delayed Reward) ومخففة بالضجيج. أضف أن بيانات الوكيل ليست مستقلة ولا ثابتة التوزيع: سياسته تتغير أثناء التعلم فتتغير المواقف التي يزورها، وهو ما يكسر افتراضات إحصائية مريحة تعتمد عليها الأنماط الأخرى.",
      "القاعدة العملية: إن امتلكت إجابات صحيحة فاستخدم الإشراف؛ أبسط وأرخص وأكثر استقرارًا. الجأ للتعلم المعزز حين تكون القرارات متسلسلة وتؤثر في المستقبل ولا توجد إجابة جاهزة لكن توجد نتيجة قابلة للتقييم. وكثير من الأنظمة الحقيقية هجينة: نموذج لغوي يُدرَّب أولًا بالإشراف على نصوص، ثم يُضبط بالتعلم المعزز من تفضيلات البشر (RLHF) كما سنرى قرب نهاية الكورس.",
    ],
    explanationEn: [
      "Supervised learning learns from labeled examples: a cat photo with the word 'cat', each example carrying its correct answer immediately. Unsupervised learning seeks hidden structure without answers: grouping similar customers into segments. RL has neither answers nor ready structure; one reward may arrive after a long decision chain, and the agent must discover which decisions made the difference.",
      "This is the credit assignment problem: the chess player won after forty moves; which move was decisive? In supervised learning every example is corrected instantly; here the signal is delayed and diluted by noise. Add that agent data is neither independent nor stationary: its policy changes while learning, so the situations it visits change too, breaking comfortable statistical assumptions the other paradigms rely on.",
      "The practical rule: if you have correct answers, use supervision; it is simpler, cheaper, more stable. Reach for RL when decisions are sequential, affect the future, lack ready answers, but have a scorable outcome. Many real systems are hybrids: a language model is first supervised on text, then tuned by RL from human preferences (RLHF), as we will see near the course's end.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: إشارة فورية مقابل إشارة متأخرة بالأرقام",
          en: "From zero: immediate vs delayed signal in numbers",
        },
        paragraphs: {
          ar: [
            "مثال سهل أولًا: مصنّف بريد مزعج يتلقى تصحيحًا لكل رسالة فورًا: صح أو خطأ. وكيل لعبة يتلقى +1 فقط عند الفوز بعد عشر خطوات. نحاكي الاثنين ونعدّ إشارات التعليم المفيدة في كل. لاحظ فقر إشارة الوكيل: عشر قرارات وإشارة واحدة.",
            "غيّر طول اللعبة إلى مئة خطوة وشغّل مجددًا: إشارة واحدة لمئة قرار. هذا الفقر هو سبب حاجة التعلم المعزز لتجارب كثيرة وخوارزميات ذكية توزع الفضل على الخطوات السابقة.",
          ],
          en: [
            "Easy example first: a spam classifier gets a correction per message instantly: right or wrong. A game agent gets +1 only on winning after ten steps. We simulate both and count useful teaching signals in each. Notice the agent's poverty: ten decisions, one signal.",
            "Change the game length to a hundred steps and rerun: one signal for a hundred decisions. This poverty is why RL needs many trials and clever algorithms that distribute credit over earlier steps.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إشارة تعليم فورية (إشراف) مقابل متأخرة (تعلم معزز)\nlabels = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1]     # إجابات صحيحة جاهزة\npreds  = [1, 0, 0, 1, 0, 1, 1, 0, 1, 0]     # توقعات المصنف\ncorrect = sum(p == y for p, y in zip(preds, labels))\nprint(f"supervised: {len(labels)} examples, {correct} correct, signal per example")\nepisode_rewards = [0]*9 + [1]               # مكافأة وحيدة عند الفوز\nprint(f"rl: {len(episode_rewards)} decisions, signals={sum(r != 0 for r in episode_rewards)}")',
          explanation: {
            ar: "الإشراف أعطى عشرة تصحيحات فورية؛ التعلم المعزز أعطى إشارة واحدة لعشر قرارات، وعلى الخوارزمية تخمين نصيب كل قرار منها.",
            en: "Supervision gave ten instant corrections; RL gave one signal for ten decisions, and the algorithm must guess each decision's share.",
          },
          expectedOutput:
            "supervised: 10 examples, 7 correct, signal per example\nrl: 10 decisions, signals=1",
        },
      },
      {
        title: {
          ar: "جدول القرار: أي نمط لمشكلتك؟",
          en: "Decision table: which paradigm for your problem?",
        },
        paragraphs: {
          ar: [
            "اسأل بترتيب: هل عندي إجابات صحيحة؟ هل القرارات متسلسلة وتؤثر في المستقبل؟ هل أستطيع تقييم النتيجة برقم؟ هل التجربة آمنة أو محاكاة متاحة؟ إجاباتك ترسم النمط. تذكّر أن التعلم المعزز الأغلى بياناتًا وحسابًا؛ لا تستخدمه لمشكلة يحلها مصنّف بسيط.",
            "مثال هجين واقعي: نظام توصية يتعلم بالإشراف توقع النقرات من سجل سابق، ثم بالتعلم المعزز يوازن إرضاء اليوم وبناء ذوق المستخدم غدًا. النمطان يتكاملان لا يتنافسان.",
          ],
          en: [
            "Ask in order: do I have correct answers? Are decisions sequential with future impact? Can I score outcomes numerically? Is trial safe or simulation available? Your answers draw the paradigm. Remember RL is the most data- and compute-hungry; do not use it where a simple classifier suffices.",
            "A real hybrid: a recommender learns click prediction by supervision from history, then uses RL to balance pleasing today against shaping user taste tomorrow. The paradigms complement, not compete.",
          ],
        },
        table: {
          title: {
            ar: "قرار: اختيار نمط التعلم",
            en: "Decision: choosing the learning paradigm",
          },
          headers: {
            ar: ["المشكلة", "النمط", "لماذا"],
            en: ["Problem", "Paradigm", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كشف احتيال بسجل موسوم",
                "خاضع للإشراف",
                "إجابة صحيحة لكل عملية سابقة",
              ],
              cellsEn: [
                "Fraud detection with labeled history",
                "Supervised",
                "A correct answer per past transaction",
              ],
            },
            {
              cellsAr: [
                "تقسيم عملاء لشرائح",
                "غير خاضع للإشراف",
                "بنية خفية بلا إجابات",
              ],
              cellsEn: [
                "Segmenting customers",
                "Unsupervised",
                "Hidden structure, no answers",
              ],
            },
            {
              cellsAr: [
                "روبوت يتعلم الإمساك",
                "تعلم معزز",
                "قرارات متسلسلة ومكافأة نجاح",
              ],
              cellsEn: [
                "Robot learning to grasp",
                "Reinforcement learning",
                "Sequential decisions, success reward",
              ],
            },
            {
              cellsAr: [
                "ضبط نموذج لغوي بتفضيلات بشر",
                "هجين: إشراف ثم RLHF",
                "نصوص موسومة ثم تفضيلات",
              ],
              cellsEn: [
                "Tuning a language model by human preference",
                "Hybrid: supervised then RLHF",
                "Labeled text, then preferences",
              ],
            },
            {
              cellsAr: [
                "تسعير يتغير مع مخزون الغد",
                "تعلم معزز",
                "قرار اليوم يغيّر حالة الغد",
              ],
              cellsEn: [
                "Pricing that shifts with tomorrow's stock",
                "Reinforcement learning",
                "Today's decision changes tomorrow's state",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "لماذا بيانات الوكيل مختلفة: التوزيع يتحرك",
          en: "Why agent data differs: the distribution moves",
        },
        paragraphs: {
          ar: [
            "حين تتحسن سياسة الوكيل تتغير الحالات التي يزورها: وكيل شبكة ماهر لا يزور الزوايا الميتة أصلًا، فلا يتعلم عنها شيئًا، وإن وجد نفسه فيها يومًا تخبط. هذا انحراف التوزيع (Distribution Shift) مدمج في طبيعة التعلم المعزز، ويعالج بالاستكشاف المستمر الذي ندرسه في الدرسين التاليين.",
            "المحاكاة التالية تُظهر وكيلين: واحد يزور حالات متنوعة وآخر محبوس في ركن. عدّ الحالات المميزة التي رآها كل منهما هو مقياس بسيط لثراء بياناته.",
          ],
          en: [
            "As the agent's policy improves, the states it visits change: a skilled grid agent never visits dead corners, learns nothing about them, and flounders if it ever lands there. This distribution shift is built into RL and is treated by continual exploration, studied in the next two lessons.",
            "The simulation shows two agents: one visiting diverse states, one trapped in a corner. Counting distinct states each has seen is a simple measure of data richness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# وكيل يستكشف مقابل وكيل محبوس: ثراء البيانات\nimport random\nrandom.seed(3)\ndef visit(explore, steps=200):\n    pos, seen = (0, 0), set()\n    for _ in range(steps):\n        seen.add(pos)\n        moves = [(1,0),(0,1),(-1,0),(0,-1)] if explore else [(0,1),(0,-1)]\n        dr, dc = random.choice(moves)\n        pos = (min(2,max(0,pos[0]+dr)), min(2,max(0,pos[1]+dc)))\n    return len(seen)\nprint("explorer distinct states:", visit(True), "of 9")\nprint("cornered distinct states:", visit(False), "of 9")',
          explanation: {
            ar: "المستكشف رأى الشبكة كلها تقريبًا؛ المحبوس رأى صفًا واحدًا. بيانات الوكيل من صنع سياسته، فالاستكشاف قرار تعليمي لا رفاهية.",
            en: "The explorer saw nearly the whole grid; the cornered agent one row. Agent data is made by its policy, so exploration is a teaching decision, not a luxury.",
          },
          expectedOutput:
            "explorer distinct states: 9 of 9\ncornered distinct states: 3 of 9",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعلم معزز حيث يكفي إشراف",
            en: "Warning: no RL where supervision suffices",
          },
          body: {
            ar: "كل مشكلة لها إجابات جاهزة يحلها الإشراف أسرع وأثبت. التعلم المعزز أداة القرارات المتسلسلة بلا إجابات، لا شارة حداثة.",
            en: "Any problem with ready answers is solved faster and more stably by supervision. RL is the tool for sequential decisions without answers, not a badge of modernity.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسمية أي تفاعل تعلمًا معززًا",
          en: "Mistake: calling any interaction RL",
        },
        body: {
          ar: "نظام يتنبأ ثم يعرض النتيجة ليس وكيلًا إن لم تؤثر قراراته في حالات مستقبلية يتعلم منها. التسلسل والتأثير شرطان.",
          en: "A system that predicts and displays is not an agent unless its decisions affect future states it learns from. Sequence and impact are required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل كلفة التجربة",
          en: "Mistake: ignoring trial cost",
        },
        body: {
          ar: "الوكيل يتعلم بأخطائه؛ في الطب والقيادة الخطأ الحقيقي غير مقبول، فالمحاكاة والقيود الأمنية جزء من التصميم لا إضافة لاحقة.",
          en: "Agents learn from mistakes; in medicine and driving real mistakes are unacceptable, so simulation and safety constraints are design, not afterthoughts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة وكيل بمصنّف على مقياس واحد",
          en: "Mistake: comparing agent and classifier on one metric",
        },
        body: {
          ar: "المصنّف يُقاس بدقة توقع؛ الوكيل بمجموع مكافأة عبر الزمن. خلط المقياسين يخفي أن أحدهما يحل مشكلة مختلفة.",
          en: "A classifier is measured by prediction accuracy; an agent by cumulative reward over time. Mixing metrics hides that they solve different problems.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف خمس مشكلات",
          en: "Exercise: classify five problems",
        },
        prompt: {
          ar: "صنّف: ترجمة آلية بسجل مترجم، اكتشاف شرائح قراء، لاعب لعبة لوحية، كشف أعطال بلا سجل موسوم لكن بقراءات حساسات، ضبط حرارة مبنى عبر اليوم.",
          en: "Classify: machine translation with translated records, discovering reader segments, a board-game player, fault detection with sensor readings but no labels, building temperature control through the day.",
        },
        requirements: {
          ar: ["نمط لكل مشكلة مع تعليل بسطر.", "تحديد أيها هجين محتمل."],
          en: [
            "A paradigm per problem with one-line reasoning.",
            "Flag any likely hybrid.",
          ],
        },
        hint: {
          ar: "اسأل عن الإجابات الجاهزة والتسلسل والتقييم الرقمي.",
          en: "Ask about ready answers, sequence, and numeric scoring.",
        },
        solution: {
          language: "python",
          code: '# تصنيف المشكلات الخمس\nanswers = {\n "translation": "supervised - ready correct translations",\n "reader segments": "unsupervised - hidden structure",\n "board game": "rl - sequential decisions, win reward",\n "fault sensors": "unsupervised - anomaly structure, no labels",\n "building temperature": "rl - decisions affect future state",\n}\nfor problem, paradigm in answers.items():\n    print(f"{problem:22s} {paradigm}")',
          explanation: {
            ar: "ضبط الحرارة تعلم معزز لأن قرار التدفئة الآن يغيّر حرارة الساعة التالية وكلفتها.",
            en: "Temperature control is RL because heating now changes next hour's temperature and cost.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إسناد فضل يدوي",
          en: "Exercise: manual credit assignment",
        },
        prompt: {
          ar: "حلقة من 5 خطوات مكافآتها [0,0,0,0,10]. وزّع الفضل بالتساوي مرة، وبأوزان متزايدة للخطوات الأقرب للنهاية مرة، واطبع التوزيعين.",
          en: "An episode of 5 steps with rewards [0,0,0,0,10]. Distribute credit equally once, and with weights increasing toward the end once; print both.",
        },
        requirements: {
          ar: ["توزيعان مجموعهما 10.", "تعليل أيهما أعدل ومتى."],
          en: [
            "Two distributions summing to 10.",
            "Reason which is fairer and when.",
          ],
        },
        hint: {
          ar: "الأوزان 1,2,3,4,5 مجموعها 15.",
          en: "Weights 1,2,3,4,5 sum to 15.",
        },
        solution: {
          language: "python",
          code: '# توزيع فضل مكافأة نهائية على الخطوات\ntotal = 10\nequal = [total / 5] * 5\nweights = [1, 2, 3, 4, 5]\nweighted = [total * w / sum(weights) for w in weights]\nprint("equal   :", [round(x, 2) for x in equal])\nprint("weighted:", [round(x, 2) for x in weighted])',
          explanation: {
            ar: "التوزيع المرجح يفترض أن الخطوات القريبة من النتيجة أثرت أكثر، وهو افتراض خوارزميات كثيرة لاحقًا.",
            en: "Weighted distribution assumes steps near the outcome mattered more, an assumption many later algorithms make.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإشراف: إجابة فورية لكل مثال؛ غير الخاضع: بنية خفية.",
      "التعلم المعزز: مكافأة متأخرة على سلسلة قرارات.",
      "إسناد الفضل قلب صعوبة التعلم المعزز.",
      "بيانات الوكيل تتحرك مع سياسته فليست ثابتة التوزيع.",
      "إن وجدت إجابات جاهزة فالإشراف أبسط وأرخص.",
    ],
    takeawaysEn: [
      "Supervised: instant answer per example; unsupervised: hidden structure.",
      "RL: delayed reward over a decision sequence.",
      "Credit assignment is the core RL difficulty.",
      "Agent data moves with its policy; it is not stationary.",
      "With ready answers, supervision is simpler and cheaper.",
    ],
    glossary: [
      {
        term: "التعلم الخاضع للإشراف (Supervised Learning)",
        definition: {
          ar: "تعلم من أمثلة تحمل إجاباتها الصحيحة.",
          en: "Learning from examples carrying correct answers.",
        },
      },
      {
        term: "التعلم غير الخاضع للإشراف (Unsupervised Learning)",
        definition: {
          ar: "اكتشاف بنية خفية بلا إجابات.",
          en: "Discovering hidden structure without answers.",
        },
      },
      {
        term: "المكافأة المتأخرة (Delayed Reward)",
        definition: {
          ar: "إشارة تأتي بعد سلسلة قرارات لا فورًا.",
          en: "A signal arriving after a decision chain, not instantly.",
        },
      },
      {
        term: "إسناد الفضل (Credit Assignment)",
        definition: {
          ar: "تحديد أي القرارات السابقة صنعت النتيجة.",
          en: "Determining which past decisions produced the outcome.",
        },
      },
      {
        term: "انحراف التوزيع (Distribution Shift)",
        definition: {
          ar: "تغير طبيعة البيانات التي يراها النموذج عبر الزمن.",
          en: "Change in the nature of data the model sees over time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ثلاث إشارات تعليم في ثلاثة أسطر\nprint("supervised: label per example")\nprint("unsupervised: structure, no labels")\nprint("rl: reward after a decision sequence")',
    quiz: [
      {
        questionAr: "شركة عندها مليون عملية موسومة احتيال/سليم. النمط الأنسب؟",
        questionEn:
          "A company has a million transactions labeled fraud/legit. Best paradigm?",
        optionsAr: [
          "خاضع للإشراف",
          "تعلم معزز",
          "لا تعلم آلي",
          "غير خاضع للإشراف",
        ],
        optionsEn: ["Supervised", "RL", "No machine learning", "Unsupervised"],
        answer: 0,
        explanationAr: "إجابات جاهزة لكل مثال تعني إشرافًا مباشرة.",
        explanationEn: "Ready answers per example mean supervision directly.",
      },
      {
        questionAr: "فوز بعد 40 نقلة شطرنج ولا نعرف النقلة الحاسمة. المشكلة؟",
        questionEn:
          "A win after 40 chess moves, decisive move unknown. The problem?",
        optionsAr: [
          "انحراف توزيع",
          "بذرة عشوائية",
          "حالة نهائية",
          "إسناد الفضل",
        ],
        optionsEn: [
          "Distribution shift",
          "Random seed",
          "Terminal state",
          "Credit assignment",
        ],
        answer: 3,
        explanationAr:
          "توزيع فضل نتيجة متأخرة على قرارات كثيرة هو إسناد الفضل.",
        explanationEn:
          "Distributing a delayed outcome over many decisions is credit assignment.",
      },
      {
        questionAr: "لماذا بيانات الوكيل غير ثابتة التوزيع؟",
        questionEn: "Why is agent data non-stationary?",
        optionsAr: [
          "لأن المكافأة رقمية — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "لأن الحلقات قصيرة",
          "لأن الحاسوب بطيء",
          "لأن سياسته تتغير فتتغير الحالات التي يزورها",
        ],
        optionsEn: [
          "Reward is numeric — in the simple usual cases we typically start the explanation with",
          "Episodes are short",
          "The computer is slow",
          "Its policy changes, so visited states change",
        ],
        answer: 3,
        explanationAr: "السياسة تصنع البيانات؛ تغيّرها يغيّر البيانات.",
        explanationEn:
          "The policy makes the data; changing it changes the data.",
      },
      {
        questionAr: "ضبط نموذج لغوي بتفضيلات البشر بعد تدريبه على نصوص يسمى؟",
        questionEn:
          "Tuning a language model by human preferences after text training is?",
        optionsAr: ["RLHF", "تصنيف صور", "تجميع", "انحدار خطي"],
        optionsEn: [
          "RLHF",
          "Image classification",
          "Clustering",
          "Linear regression",
        ],
        answer: 0,
        explanationAr: "التعلم المعزز من تفضيلات البشر هو RLHF.",
        explanationEn: "RL from human feedback is RLHF.",
      },
    ],
  },
  {
    slug: "multi-armed-bandits-explore-exploit",
    titleAr:
      "قطاع الطرق متعدد الأذرع (Multi-Armed Bandits): الاستكشاف مقابل الاستغلال",
    titleEn: "Multi-Armed Bandits: Exploration vs Exploitation",
    summaryAr:
      "أبسط مشكلة تعلم معزز: آلات قمار بأذرع مجهولة العائد، تختار ذراعًا كل مرة وتكسب. توازن بين استغلال (Exploitation) أفضل ما تعرفه واستكشاف (Exploration) ما قد يكون أفضل، وتقيس الندم (Regret) عدديًا.",
    summaryEn:
      "The simplest RL problem: slot machines with unknown payouts; pull one arm each round and earn. Balance exploiting the best known arm against exploring what might be better, and measure regret numerically.",
    duration: "70 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "الدرسان السابقان: حلقة الوكيل وإشارة المكافأة.",
      "متوسط حسابي بسيط؛ الاحتمال نشرحه بلطف داخل الدرس.",
    ],
    prerequisitesEn: [
      "Previous lessons: agent loop and reward signal.",
      "Simple arithmetic mean; probability is explained gently inside.",
    ],
    objectivesAr: [
      "تعريف مشكلة قطاع الطرق متعدد الأذرع (Bandit) ومتى تظهر واقعيًا.",
      "شرح التوتر بين الاستكشاف والاستغلال بمثال مطعم أو إعلان.",
      "حساب الندم (Regret) ومقارنة استراتيجيات به.",
      "تنفيذ وكيل جشع (Greedy) ورؤية فشله حين يخدعه الحظ المبكر.",
      "ربط الباندت باختبار A/B والتوصية والتسعير.",
    ],
    objectivesEn: [
      "Define the multi-armed bandit problem and where it appears in reality.",
      "Explain the exploration–exploitation tension with a restaurant or ads example.",
      "Compute regret and compare strategies with it.",
      "Implement a greedy agent and watch it fail when early luck deceives it.",
      "Connect bandits to A/B testing, recommendation, and pricing.",
    ],
    explanationAr: [
      "تخيّل صف آلات قمار (Slot Machines)، لكل آلة ذراع تسحبه فتكسب مبلغًا عشوائيًا متوسطه مجهول ومختلف بين الآلات. عندك ألف سحبة: هل تستغل (Exploit) الآلة التي بدت الأفضل حتى الآن، أم تستكشف (Explore) آلة لم تجربها كفاية فقد تكون الأفضل حقًا؟ هذه مشكلة قطاع الطرق متعدد الأذرع (Multi-Armed Bandit)، أبسط صورة للتعلم المعزز: لا حالات ولا تسلسل، قرار واحد متكرر ومكافأة فورية.",
      "الاحتمال بلطف: كل ذراع توزيع (Distribution) نتائج؛ نسحب فتخرج قيمة من التوزيع، ومتوسط التوزيع هو قيمته الحقيقية المجهولة. تقديرنا من السحبات متوسط العينة (Sample Average) يقترب من الحقيقة كلما كثرت السحبات، لكنه في البداية صاخب: ذراع رديء قد يكسب بالحظ أول مرة فيخدع وكيلًا جشعًا لا يستكشف أبدًا فيحبس نفسه عند ذراع متوسط.",
      "المقياس العادل هو الندم (Regret): الفرق بين ما كسبته وما كان سيكسبه من يعرف أفضل ذراع منذ البداية. خوارزمية جيدة تجعل الندم ينمو ببطء متزايد البطء. الباندت يظهر واقعيًا في اختيار إعلان يعرض، وعنوان خبر، وسعر تجريبي، وجرعة دواء في تجربة سريرية تكيفية: كلها قرارات متكررة بعائد مجهول يجب تعلمه أثناء الكسب نفسه.",
    ],
    explanationEn: [
      "Imagine a row of slot machines, each arm paying a random amount whose mean is unknown and differs across machines. You have a thousand pulls: exploit the arm that looks best so far, or explore an under-tried arm that might truly be best? This is the multi-armed bandit problem, RL's simplest form: no states, no sequence, one repeated decision with immediate reward.",
      "Probability gently: each arm is a distribution of outcomes; a pull draws a value, and the distribution's mean is its unknown true value. Our sample average approaches truth as pulls accumulate, but early on it is noisy: a poor arm may win by luck first and deceive a greedy agent that never explores, trapping it on a mediocre arm.",
      "The fair metric is regret: the gap between what you earned and what someone knowing the best arm from the start would have earned. A good algorithm makes regret grow ever more slowly. Bandits appear in choosing which ad to show, which headline, which trial price, which drug dose in an adaptive clinical trial: repeated decisions with unknown payoff that must be learned while earning.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: ثلاث آلات قمار بيدك",
          en: "From zero: three slot machines by hand",
        },
        paragraphs: {
          ar: [
            "مثال سهل: ثلاث أذرع باحتمالات كسب حقيقية مخفية عن الوكيل: 0.2 و0.5 و0.8. الوكيل الجشع يجرب كل ذراع مرة ثم يلتصق بأفضل متوسط رآه. شغّل ولاحظ: إن خانه الحظ مبكرًا التصق بذراع رديء بقية الألف سحبة.",
            "غيّر البذرة إلى أرقام أخرى وشغّل مجددًا عدة مرات: أحيانًا يصيب الجشع وأحيانًا يُحبس. استراتيجية تنجح بالحظ ليست استراتيجية.",
          ],
          en: [
            "Easy example: three arms with true win probabilities hidden from the agent: 0.2, 0.5, 0.8. The greedy agent tries each once then sticks to the best average seen. Run it: if early luck betrays it, it clings to a poor arm for the remaining thousand pulls.",
            "Change the seed and rerun several times: sometimes greedy hits, sometimes it is trapped. A strategy that works by luck is not a strategy.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# وكيل جشع: يجرب كل ذراع مرة ثم لا يستكشف أبدًا\nimport random\nrandom.seed(11)\ntrue_p = [0.2, 0.5, 0.8]           # الحقيقة المخفية عن الوكيل\ncounts, wins = [0]*3, [0]*3\ndef pull(arm):\n    return 1 if random.random() < true_p[arm] else 0\nfor arm in range(3):                # تجربة أولى لكل ذراع\n    counts[arm] += 1; wins[arm] += pull(arm)\nfor _ in range(997):                # ثم استغلال فقط\n    estimates = [wins[i]/counts[i] for i in range(3)]\n    arm = estimates.index(max(estimates))\n    counts[arm] += 1; wins[arm] += pull(arm)\nprint("pulls per arm:", counts)\nprint("total wins:", sum(wins), "of 1000")',
          explanation: {
            ar: "انظر توزيع السحبات: إن ذهبت كلها لذراع غير الأفضل فقد حُبس الجشع. غياب الاستكشاف يجعل الخطأ المبكر دائمًا.",
            en: "Look at the pull distribution: if all went to a non-best arm, greedy got trapped. No exploration makes an early mistake permanent.",
          },
          expectedOutput: "pulls per arm: [998, 1, 1]\ntotal wins: 196 of 1000",
        },
      },
      {
        title: {
          ar: "الندم: مقياس عادل للمقارنة",
          en: "Regret: a fair comparison metric",
        },
        paragraphs: {
          ar: [
            "الندم المتوقع لكل سحبة = قيمة أفضل ذراع الحقيقية ناقص قيمة الذراع المسحوب. سحب الأفضل ندمه صفر؛ سحب ذراع 0.5 بدل 0.8 ندمه 0.3. مجموع الندم عبر الزمن يلخص كلفة التعلم: الاستكشاف يكلف ندمًا اليوم ليوفر ندمًا أكبر غدًا.",
            "في الواقع لا نعرف القيم الحقيقية فنقارن بالمحاكاة أو بتجارب مضبوطة. لكن مفهوم الندم يوجه التصميم: استكشف مبكرًا حين الأفق طويل، واستغل حين أوشك الوقت على الانتهاء.",
          ],
          en: [
            "Expected regret per pull equals the best arm's true value minus the pulled arm's value. Pulling the best costs zero; pulling 0.5 instead of 0.8 costs 0.3. Cumulative regret summarizes learning cost: exploration pays regret today to save larger regret tomorrow.",
            "In reality true values are unknown, so we compare via simulation or controlled trials. But regret guides design: explore early when the horizon is long, exploit when time is nearly up.",
          ],
        },
        table: {
          title: {
            ar: "قرار: استكشف أم استغل؟",
            en: "Decision: explore or exploit?",
          },
          headers: {
            ar: ["الموقف", "القرار", "لماذا"],
            en: ["Situation", "Decision", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بداية التجربة وأفق طويل",
                "استكشف بسخاء",
                "المعلومة ستُستخدم مرات كثيرة",
              ],
              cellsEn: [
                "Early, long horizon",
                "Explore generously",
                "Information will be reused many times",
              ],
            },
            {
              cellsAr: [
                "آخر عشر سحبات",
                "استغل الأفضل",
                "لا وقت لجني ثمرة معلومة جديدة",
              ],
              cellsEn: [
                "Last ten pulls",
                "Exploit the best",
                "No time to harvest new information",
              ],
            },
            {
              cellsAr: [
                "ذراعان متقاربان جدًا",
                "استغل أيهما",
                "كلفة التمييز تفوق فرق العائد",
              ],
              cellsEn: [
                "Two arms nearly equal",
                "Exploit either",
                "Distinguishing costs more than the gap",
              ],
            },
            {
              cellsAr: [
                "ذراع لم يُجرب قط",
                "جرّبه مرة على الأقل",
                "المجهول الكامل قد يخفي الأفضل",
              ],
              cellsEn: [
                "An arm never tried",
                "Try it at least once",
                "Total ignorance may hide the best",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "متوسط العينة يتعلم: تحديث تدريجي",
          en: "The sample average learns: incremental update",
        },
        paragraphs: {
          ar: [
            "لا حاجة لحفظ كل النتائج: المتوسط الجديد = القديم + (المكافأة − القديم) ÷ عدد السحبات. هذه صيغة تحديث تدريجي (Incremental Update) ستقابلها في كل الكورس بصور مختلفة: تقدير يتحرك نحو ملاحظة جديدة بخطوة تتناقص مع الخبرة.",
            "جرّبها على ذراع واحد ولاحظ استقرار التقدير حول 0.5 الحقيقية كلما كثرت السحبات، وتذبذبه العنيف في البداية.",
          ],
          en: [
            "No need to store every outcome: new average = old + (reward − old) / pull count. This incremental update formula recurs throughout the course in varied forms: an estimate moving toward a new observation by a step shrinking with experience.",
            "Try it on one arm and watch the estimate settle near the true 0.5 as pulls accumulate, after violent early swings.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحديث تدريجي لمتوسط ذراع واحد دون حفظ التاريخ\nimport random\nrandom.seed(5)\nestimate, n = 0.0, 0\nfor pull_no in range(1, 501):\n    reward = 1 if random.random() < 0.5 else 0   # الحقيقة 0.5\n    n += 1\n    estimate += (reward - estimate) / n          # خطوة تتناقص مع الخبرة\n    if pull_no in (1, 5, 50, 500):\n        print(f"after {pull_no:3d} pulls estimate={estimate:.3f}")\nprint("true value = 0.500")',
          explanation: {
            ar: "بعد خمس سحبات التقدير بعيد غالبًا؛ بعد خمسمئة يكاد يطابق الحقيقة. الثقة تُشترى بالسحبات، وهذا ثمن الاستكشاف.",
            en: "After five pulls the estimate is usually far off; after five hundred it nearly matches truth. Confidence is bought with pulls: that is exploration's price.",
          },
          expectedOutput:
            "after   1 pulls estimate=0.000\nafter   5 pulls estimate=0.000\nafter  50 pulls estimate=0.460\nafter 500 pulls estimate=0.514\ntrue value = 0.500",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الباندت قبل الشبكة",
            en: "Tip: bandit before grid",
          },
          body: {
            ar: "كل توتر استكشاف/استغلال في الكورس كله موجود هنا بصورته الأنقى بلا حالات. أتقنه هنا يسهل عليك كل ما بعده.",
            en: "The whole course's exploration–exploitation tension exists here in its purest stateless form. Master it here and everything after gets easier.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الجشع الخالص منذ البداية",
          en: "Mistake: pure greed from the start",
        },
        body: {
          ar: "أول نتائج صاخبة؛ الالتصاق بأفضلها قد يحبس الوكيل عند ذراع رديء للأبد كما رأيت في المحاكاة.",
          en: "Early results are noisy; clinging to their best can trap the agent on a poor arm forever, as the simulation showed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استكشاف لا ينتهي",
          en: "Mistake: endless exploration",
        },
        body: {
          ar: "من يستكشف دائمًا يدفع ندمًا دائمًا ولا يجني. الاستكشاف وسيلة للاستغلال الأفضل لا غاية.",
          en: "Whoever explores forever pays regret forever and never harvests. Exploration serves better exploitation, not itself.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة استراتيجيات ببذرة واحدة",
          en: "Mistake: comparing strategies on one seed",
        },
        body: {
          ar: "بذرة محظوظة تجعل الجشع يبدو عبقريًا. قارن متوسط ندم عبر بذور كثيرة.",
          en: "A lucky seed makes greed look brilliant. Compare average regret across many seeds.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب الندم",
          en: "Exercise: compute regret",
        },
        prompt: {
          ar: "أذرع حقيقية [0.2, 0.5, 0.8] وسحبات [100, 300, 600]. احسب الندم المتوقع الكلي ومتوسطه لكل سحبة.",
          en: "True arms [0.2, 0.5, 0.8], pulls [100, 300, 600]. Compute total expected regret and per-pull average.",
        },
        requirements: {
          ar: ["ندم كلي ومتوسط لكل سحبة.", "تعليق: أين ضاع معظم الندم؟"],
          en: [
            "Total regret and per-pull average.",
            "Comment: where was most regret lost?",
          ],
        },
        hint: {
          ar: "ندم الذراع = (0.8 − قيمته) × سحباته.",
          en: "Arm regret = (0.8 − its value) × its pulls.",
        },
        solution: {
          language: "python",
          code: '# ندم متوقع من توزيع سحبات\ntrue_p = [0.2, 0.5, 0.8]\npulls = [100, 300, 600]\nbest = max(true_p)\nregret = sum((best - p) * n for p, n in zip(true_p, pulls))\nprint("total expected regret:", regret)\nprint("per pull:", regret / sum(pulls))',
          explanation: {
            ar: "معظم الندم من ثلاثمئة سحبة على ذراع 0.5: الاستكشاف الطويل على ذراع متوسط أغلى من تجربة قصيرة على رديء.",
            en: "Most regret comes from 300 pulls on the 0.5 arm: long exploration of a mediocre arm costs more than a brief trial of a poor one.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جشع عبر بذور كثيرة",
          en: "Exercise: greedy across many seeds",
        },
        prompt: {
          ar: "شغّل الوكيل الجشع على 20 بذرة وعدّ كم مرة انتهى محبوسًا عند ذراع غير الأفضل.",
          en: "Run the greedy agent on 20 seeds and count how often it ends trapped on a non-best arm.",
        },
        requirements: {
          ar: ["عدّ مرات الحبس من 20.", "استنتاج بسطر عن موثوقية الجشع."],
          en: [
            "Count traps out of 20.",
            "One-line conclusion about greedy reliability.",
          ],
        },
        hint: {
          ar: "المحبوس هو من ذهبت أغلب سحباته لذراع غير 2.",
          en: "Trapped means most pulls went to an arm other than 2.",
        },
        solution: {
          language: "python",
          code: '# موثوقية الجشع عبر بذور متعددة\nimport random\ntrue_p = [0.2, 0.5, 0.8]\ntrapped = 0\nfor seed in range(20):\n    random.seed(seed)\n    counts, wins = [0]*3, [0]*3\n    for arm in range(3):\n        counts[arm] += 1\n        wins[arm] += random.random() < true_p[arm]\n    for _ in range(497):\n        est = [wins[i]/counts[i] for i in range(3)]\n        arm = est.index(max(est))\n        counts[arm] += 1\n        wins[arm] += random.random() < true_p[arm]\n    if counts.index(max(counts)) != 2:\n        trapped += 1\nprint(f"greedy trapped in {trapped} of 20 seeds")',
          explanation: {
            ar: "نسبة حبس معتبرة تعني أن الجشع مقامرة لا خوارزمية؛ الدرس التالي يصلحه.",
            en: "A substantial trap rate means greed is a gamble, not an algorithm; the next lesson fixes it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الباندت أبسط تعلم معزز: قرار متكرر بلا حالات ومكافأة فورية.",
      "الاستكشاف يشتري معلومة والاستغلال يجني ثمرتها.",
      "الندم يقيس كلفة التعلم مقارنة بمن يعرف الأفضل.",
      "الجشع الخالص قد يُحبس بخطأ مبكر صاخب.",
      "متوسط العينة يقترب من الحقيقة مع كثرة السحبات.",
    ],
    takeawaysEn: [
      "The bandit is simplest RL: repeated decision, no states, immediate reward.",
      "Exploration buys information; exploitation harvests it.",
      "Regret measures learning cost versus knowing the best.",
      "Pure greed can be trapped by a noisy early mistake.",
      "Sample averages approach truth as pulls accumulate.",
    ],
    glossary: [
      {
        term: "قطاع الطرق متعدد الأذرع (Multi-Armed Bandit)",
        definition: {
          ar: "مشكلة اختيار متكرر بين خيارات مجهولة العائد.",
          en: "Repeated choice among options of unknown payoff.",
        },
      },
      {
        term: "الاستكشاف (Exploration)",
        definition: {
          ar: "تجربة خيار لجمع معلومة عنه.",
          en: "Trying an option to gather information about it.",
        },
      },
      {
        term: "الاستغلال (Exploitation)",
        definition: {
          ar: "اختيار أفضل خيار معروف حاليًا.",
          en: "Choosing the best currently known option.",
        },
      },
      {
        term: "الندم (Regret)",
        definition: {
          ar: "فرق ما كسبته عما كان سيكسبه عارف الأفضل.",
          en: "Gap between your earnings and knowing-the-best earnings.",
        },
      },
      {
        term: "متوسط العينة (Sample Average)",
        definition: {
          ar: "تقدير قيمة ذراع من متوسط نتائجه المشاهدة.",
          en: "Estimating an arm's value from its observed mean.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ثلاث أذرع وتقديراتها بعد تجارب قليلة\nestimates = [0.0, 1.0, 0.0]   # نتائج أول سحبة لكل ذراع\nprint("greedy would pick arm", estimates.index(max(estimates)))',
    quiz: [
      {
        questionAr:
          "ذراعان: أ جُرّب 100 مرة بمتوسط 0.6، ب جُرّب مرة وكسب. القرار الحكيم غالبًا؟",
        questionEn:
          "Arm A tried 100 times averaging 0.6; B tried once and won. Usually wise?",
        optionsAr: [
          "اختر عشوائيًا دائمًا",
          "جرّب ب أكثر؛ معلومته ناقصة وقد يكون أفضل",
          "التصق بأ للأبد",
          "احذف ب",
        ],
        optionsEn: [
          "Always choose randomly",
          "Try B more; its information is thin and it may be better",
          "Stick to A forever",
          "Delete B",
        ],
        answer: 1,
        explanationAr: "متوسط ب من عينة واحدة صاخب؛ الاستكشاف هنا رخيص ومفيد.",
        explanationEn:
          "B's mean from one sample is noisy; exploring here is cheap and useful.",
      },
      {
        questionAr: "الندم يقيس ماذا؟",
        questionEn: "Regret measures what?",
        optionsAr: [
          "الفرق عن كسب من يعرف أفضل ذراع منذ البداية",
          "عدد السحبات",
          "سرعة الكود",
          "عدد الأذرع",
        ],
        optionsEn: [
          "Gap versus earnings of one who knew the best arm from the start",
          "Number of pulls",
          "Code speed",
          "Number of arms",
        ],
        answer: 0,
        explanationAr: "الندم كلفة التعلم مقارنة بالمعرفة الكاملة.",
        explanationEn: "Regret is learning cost versus full knowledge.",
      },
      {
        questionAr: "في آخر سحبة من ألف، الأولوية؟",
        questionEn: "On the last of a thousand pulls, priority?",
        optionsAr: [
          "توزيع عشوائي",
          "استكشاف ذراع جديد — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "إيقاف اللعب",
          "استغلال أفضل ذراع معروف",
        ],
        optionsEn: [
          "Random spread",
          "Explore a new arm — in the simple usual cases we typically start the explanation with",
          "Stop playing",
          "Exploit the best known arm",
        ],
        answer: 3,
        explanationAr: "معلومة جديدة بلا مستقبل لا قيمة لها.",
        explanationEn: "New information with no future has no value.",
      },
      {
        questionAr: "أي تطبيق باندت واقعي؟",
        questionEn: "Which is a real bandit application?",
        optionsAr: [
          "تجميع صور",
          "اختيار عنوان خبر يعظّم النقرات بالتجربة",
          "ترجمة نص موسوم — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
          "ضغط ملفات",
        ],
        optionsEn: [
          "Grouping images",
          "Choosing a headline maximizing clicks by trial",
          "Translating labeled text — by the common first impression among many beginners in the field",
          "Compressing files",
        ],
        answer: 1,
        explanationAr: "قرار متكرر بعائد مجهول يُتعلم أثناء الكسب.",
        explanationEn:
          "A repeated decision with unknown payoff learned while earning.",
      },
    ],
  },
  {
    slug: "epsilon-greedy-ucb-exploration",
    titleAr:
      "الاستكشاف العملي (Exploration): إبسيلون-الجشع وحد الثقة الأعلى UCB",
    titleEn: "Practical Exploration: Epsilon-Greedy and UCB",
    summaryAr:
      "خوارزميتان تصلحان حبس الجشع: إبسيلون-الجشع (ε-Greedy) يستكشف عشوائيًا باحتمال صغير، وحد الثقة الأعلى (UCB) يستكشف بتفاؤل محسوب نحو عدم اليقين. تنفذهما وتقارن ندمهما عبر بذور كثيرة.",
    summaryEn:
      "Two algorithms fixing greedy's trap: epsilon-greedy explores randomly with small probability, and UCB explores with calculated optimism toward uncertainty. Implement both and compare their regret across many seeds.",
    duration: "75 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "درس الباندت: الاستكشاف والاستغلال والندم.",
      "احتمال بسيط: ε=0.1 يعني مرة من كل عشر تقريبًا.",
    ],
    prerequisitesEn: [
      "Bandit lesson: exploration, exploitation, regret.",
      "Simple probability: ε=0.1 means about once in ten.",
    ],
    objectivesAr: [
      "تنفيذ ε-الجشع وضبط ε وجدولة تناقصه.",
      "اشتقاق حد الثقة الأعلى UCB من فكرة التفاؤل أمام عدم اليقين.",
      "مقارنة ندم الخوارزميتين عبر بذور كثيرة بعدل.",
      "اختيار خوارزمية استكشاف حسب طبيعة المشكلة.",
      "تفسير لماذا UCB لا يحتاج ضبط احتمال عشوائي.",
    ],
    objectivesEn: [
      "Implement epsilon-greedy, tune ε, and schedule its decay.",
      "Derive UCB from optimism in the face of uncertainty.",
      "Compare both algorithms' regret fairly across many seeds.",
      "Choose an exploration algorithm by problem nature.",
      "Explain why UCB needs no random-probability tuning.",
    ],
    explanationAr: [
      "إبسيلون-الجشع (Epsilon-Greedy): باحتمال ε صغير اختر ذراعًا عشوائيًا، وباحتمال 1−ε اختر الأفضل تقديرًا. ε=0.1 يعني استكشافًا في عُشر القرارات تقريبًا. بساطته قوته وضعفه: يستكشف عشوائيًا حتى الأذرع المعروفة الرداءة، ويستمر بالاستكشاف بنفس المعدل حتى النهاية ما لم نجدول تناقص ε مع الزمن.",
      "حد الثقة الأعلى (Upper Confidence Bound، واختصاره UCB) أذكى: لكل ذراع احسب تقديره زائد مكافأة عدم يقين تتناسب مع جذر (ln مجموع السحبات ÷ سحبات الذراع). الذراع قليل التجربة مكافأته كبيرة فيبدو واعدًا؛ وكلما جُرّب تقلصت المكافأة. المبدأ اسمه التفاؤل أمام عدم اليقين (Optimism in the Face of Uncertainty): افترض المجهول جيدًا حتى يثبت العكس بتجربته.",
      "النتيجة النظرية والعملية: UCB يركز استكشافه حيث المعلومة أنفع، وندمه ينمو لوغاريتميًا ببطء. لكن ε-الجشع أبسط تنفيذًا ويعمل في فضاءات أفعال ضخمة حيث حساب حد لكل فعل مكلف. في التعلم المعزز العميق لاحقًا سترى ε-الجشع نفسه يختار أفعال وكيل الشبكة، فهذه ليست خوارزمية لعبة بل أداة عمر كامل.",
    ],
    explanationEn: [
      "Epsilon-greedy: with small probability ε pick a random arm; with probability 1−ε pick the best estimate. ε=0.1 means exploring about a tenth of decisions. Its simplicity is strength and weakness: it explores randomly even known-bad arms, and keeps exploring at the same rate to the end unless we schedule ε to decay over time.",
      "Upper Confidence Bound (UCB) is smarter: for each arm compute its estimate plus an uncertainty bonus proportional to sqrt(ln total pulls / arm pulls). A rarely tried arm gets a large bonus and looks promising; as it is tried the bonus shrinks. The principle is optimism in the face of uncertainty: assume the unknown is good until trial proves otherwise.",
      "The theoretical and practical result: UCB focuses exploration where information is most valuable, and its regret grows slowly, logarithmically. But epsilon-greedy is simpler and works in huge action spaces where a bound per action is costly. In deep RL later you will see epsilon-greedy itself choosing a grid agent's actions: not a toy algorithm but a lifelong tool.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: ε-الجشع يفك الحبس",
          en: "From zero: epsilon-greedy breaks the trap",
        },
        paragraphs: {
          ar: [
            "نفس أذرع الدرس السابق وبذرة كانت تحبس الجشع. أضف ε=0.1 ولاحظ توزيع السحبات والمكسب. الاستكشاف العشوائي يزور الذراع الأفضل أحيانًا فيصحح التقدير وينقل الاستغلال إليه.",
            "جرّب ε=0.01 ثم ε=0.5: الأول قد يتأخر اكتشافه، والثاني يهدر نصف سحباته عشوائيًا. ضبط ε موازنة بين سرعة التعلم وكلفة الاستكشاف.",
          ],
          en: [
            "Same arms as before, a seed that trapped greed. Add ε=0.1 and watch pull distribution and earnings. Random exploration visits the best arm sometimes, corrects its estimate, and moves exploitation there.",
            "Try ε=0.01 then ε=0.5: the first may discover late, the second wastes half its pulls randomly. Tuning ε balances learning speed against exploration cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إبسيلون-الجشع: استكشاف عشوائي باحتمال صغير\nimport random\nrandom.seed(11)\ntrue_p = [0.2, 0.5, 0.8]\ncounts, wins = [0]*3, [0]*3\nEPS = 0.1\nfor _ in range(1000):\n    if random.random() < EPS or 0 in counts:\n        arm = random.randrange(3)              # استكشاف\n    else:\n        est = [wins[i]/counts[i] for i in range(3)]\n        arm = est.index(max(est))              # استغلال\n    counts[arm] += 1\n    wins[arm] += 1 if random.random() < true_p[arm] else 0\nprint("pulls per arm:", counts)\nprint("total wins:", sum(wins), "of 1000")',
          explanation: {
            ar: "أغلب السحبات ذهبت للأفضل مع زيارات استكشافية للأخرى. قارن المكسب بنتيجة الجشع في الدرس السابق على البذرة نفسها.",
            en: "Most pulls went to the best with exploratory visits elsewhere. Compare earnings with greedy's result last lesson on the same seed.",
          },
          expectedOutput:
            "pulls per arm: [58, 53, 889]\ntotal wins: 758 of 1000",
        },
      },
      {
        title: {
          ar: "UCB: تفاؤل محسوب لا عشوائية عمياء",
          en: "UCB: calculated optimism, not blind randomness",
        },
        paragraphs: {
          ar: [
            "صيغة UCB لكل ذراع: التقدير + c × جذر(ln t ÷ n) حيث t مجموع السحبات وn سحبات الذراع وc ثابت يوازن. ذراع لم يُجرب مكافأته لا نهائية فيُجرب أولًا حتمًا. لاحظ أن الاستكشاف موجه: ذراع رديء مؤكد لا يُزار، وذراع واعد قليل البيانات يُزار حتى يتضح أمره.",
            "جدول القرار يقارن الخوارزميتين ومتى تختار كلًا. في مشكلات الأفعال الضخمة أو الحالات المتغيرة يفوز ε-الجشع ببساطته؛ في باندت ثابت صغير يفوز UCB بندمه الأقل.",
          ],
          en: [
            "UCB per arm: estimate + c × sqrt(ln t / n), where t is total pulls, n the arm's pulls, c a balancing constant. An untried arm's bonus is infinite, so it is tried first necessarily. Exploration is directed: a certainly-bad arm is not visited; a promising data-poor arm is visited until clarified.",
            "The decision table compares both and when to choose each. In huge action spaces or changing states epsilon-greedy wins by simplicity; in a small stationary bandit UCB wins on regret.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ε-الجشع أم UCB؟",
            en: "Decision: epsilon-greedy or UCB?",
          },
          headers: {
            ar: ["المعيار", "ε-الجشع", "UCB"],
            en: ["Criterion", "Epsilon-greedy", "UCB"],
          },
          rows: [
            {
              cellsAr: ["بساطة التنفيذ", "سطر واحد تقريبًا", "صيغة حد لكل ذراع"],
              cellsEn: [
                "Implementation simplicity",
                "Nearly one line",
                "A bound formula per arm",
              ],
            },
            {
              cellsAr: [
                "توجيه الاستكشاف",
                "عشوائي أعمى",
                "نحو عدم اليقين الواعد",
              ],
              cellsEn: [
                "Exploration direction",
                "Blindly random",
                "Toward promising uncertainty",
              ],
            },
            {
              cellsAr: [
                "ضبط معامل",
                "ε يحتاج ضبطًا وجدولة",
                "c أقل حساسية غالبًا",
              ],
              cellsEn: [
                "Parameter tuning",
                "ε needs tuning and scheduling",
                "c usually less sensitive",
              ],
            },
            {
              cellsAr: ["أفعال ضخمة/حالات", "ممتاز", "مكلف أو غير مباشر"],
              cellsEn: [
                "Huge actions/states",
                "Excellent",
                "Costly or indirect",
              ],
            },
            {
              cellsAr: ["باندت ثابت صغير", "جيد", "الأفضل ندمًا غالبًا"],
              cellsEn: [
                "Small stationary bandit",
                "Good",
                "Usually best regret",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مقارنة عادلة: ندم عبر ثلاثين بذرة",
          en: "Fair comparison: regret across thirty seeds",
        },
        paragraphs: {
          ar: [
            "نشغّل الخوارزميتين والجشع على ثلاثين بذرة ونقارن متوسط الندم المتوقع. هذه منهجية كل الكورس: بذور كثيرة، مقياس واحد معلن، وظروف متطابقة. أي ادعاء تفوق بلا هذه الثلاثة رأي لا نتيجة.",
            "لاحظ ترتيب الندم وحجمه: الفرق بين خوارزمية وأخرى ليس تجميليًا بل مكسب حقيقي متراكم عبر آلاف القرارات في تطبيق واقعي.",
          ],
          en: [
            "We run both algorithms and greedy on thirty seeds and compare mean expected regret. This is the whole course's methodology: many seeds, one declared metric, identical conditions. Any superiority claim without these three is opinion, not result.",
            "Notice regret ordering and size: the gap between algorithms is not cosmetic but real accumulated earnings over thousands of decisions in a real application.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مقارنة ندم: جشع مقابل إبسيلون-الجشع مقابل UCB\nimport random, math\ntrue_p = [0.2, 0.5, 0.8]\ndef run(strategy, seed, steps=1000):\n    random.seed(seed)\n    counts, wins, regret = [0]*3, [0]*3, 0.0\n    for t in range(1, steps + 1):\n        if 0 in counts:\n            arm = counts.index(0)\n        elif strategy == "greedy":\n            est = [wins[i]/counts[i] for i in range(3)]\n            arm = est.index(max(est))\n        elif strategy == "eps":\n            arm = random.randrange(3) if random.random() < 0.1 else \\\n                max(range(3), key=lambda i: wins[i]/counts[i])\n        else:  # ucb\n            arm = max(range(3), key=lambda i:\n                wins[i]/counts[i] + math.sqrt(2 * math.log(t) / counts[i]))\n        counts[arm] += 1\n        wins[arm] += 1 if random.random() < true_p[arm] else 0\n        regret += max(true_p) - true_p[arm]\n    return regret\nfor name in ["greedy", "eps", "ucb"]:\n    avg = sum(run(name, s) for s in range(30)) / 30\n    print(f"{name:7s} mean regret over 30 seeds = {avg:.1f}")',
          explanation: {
            ar: "UCB أقل ندمًا، وε-الجشع في المنتصف، والجشع أسوأ بفارق واضح. هذه أرقام محاكاة ببذور ثابتة؛ أعد التشغيل تحصل عليها حرفيًا.",
            en: "UCB has least regret, epsilon-greedy in the middle, greedy clearly worst. These are fixed-seed simulation numbers; rerun and you get them literally.",
          },
          expectedOutput:
            "greedy  mean regret over 30 seeds = 111.3\neps     mean regret over 30 seeds = 33.4\nucb     mean regret over 30 seeds = 41.2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جدوِل تناقص ε",
            en: "Tip: schedule ε decay",
          },
          body: {
            ar: "ابدأ ε كبيرًا للاستكشاف وقلّله تدريجيًا نحو الصفر؛ وكيل ناضج يستغل ما تعلمه. سترى الجدولة نفسها في DQN.",
            en: "Start ε large for exploration and decay it toward zero; a mature agent exploits what it learned. You will see the same schedule in DQN.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ε ثابت كبير للأبد",
          en: "Mistake: large fixed ε forever",
        },
        body: {
          ar: "استكشاف 30% دائمًا يعني هدر 30% من القرارات حتى بعد معرفة الأفضل. جدوِل التناقص أو صغّر ε.",
          en: "Exploring 30% forever wastes 30% of decisions even after knowing the best. Schedule decay or shrink ε.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان تجربة كل ذراع مرة في UCB",
          en: "Mistake: forgetting to try each arm once in UCB",
        },
        body: {
          ar: "القسمة على صفر سحبات تكسر الصيغة؛ الأذرع غير المجربة تُجرَّب أولًا بحكم مكافأة لا نهائية.",
          en: "Division by zero pulls breaks the formula; untried arms go first by infinite bonus.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعلان فائز من تشغيل واحد",
          en: "Mistake: declaring a winner from one run",
        },
        body: {
          ar: "الضجيج قد يقلب الترتيب في بذرة واحدة. ثلاثون بذرة حد أدنى معقول لمقارنة باندت.",
          en: "Noise can flip rankings in one seed. Thirty seeds is a reasonable minimum for bandit comparison.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدولة تناقص ε",
          en: "Exercise: ε decay schedule",
        },
        prompt: {
          ar: "نفّذ ε يبدأ 0.5 ويتناقص خطيًا إلى 0.01 عبر 1000 خطوة، وقارن مكسبه بـε ثابت 0.1 على البذرة نفسها.",
          en: "Implement ε starting 0.5 decaying linearly to 0.01 over 1000 steps; compare earnings with fixed ε=0.1 on the same seed.",
        },
        requirements: {
          ar: ["جدولة خطية صحيحة.", "مقارنة مكسب برقمين."],
          en: [
            "Correct linear schedule.",
            "Earnings comparison in two numbers.",
          ],
        },
        hint: {
          ar: "ε(t) = 0.5 + (0.01−0.5) × t/1000.",
          en: "ε(t) = 0.5 + (0.01−0.5) × t/1000.",
        },
        solution: {
          language: "python",
          code: '# إبسيلون متناقص مقابل ثابت\nimport random\ntrue_p = [0.2, 0.5, 0.8]\ndef run(decay, seed=11):\n    random.seed(seed)\n    counts, wins = [0]*3, [0]*3\n    for t in range(1000):\n        eps = 0.5 + (0.01 - 0.5) * t / 1000 if decay else 0.1\n        if random.random() < eps or 0 in counts:\n            arm = random.randrange(3)\n        else:\n            arm = max(range(3), key=lambda i: wins[i]/counts[i])\n        counts[arm] += 1\n        wins[arm] += 1 if random.random() < true_p[arm] else 0\n    return sum(wins)\nprint("decaying eps wins:", run(True))\nprint("fixed eps wins:   ", run(False))',
          explanation: {
            ar: "التناقص يستكشف مبكرًا بسخاء ثم يجني؛ غالبًا يتفوق أو يقارب الثابت مع هدر أقل في النهاية.",
            en: "Decay explores generously early then harvests; it usually beats or matches fixed with less late waste.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب حدود UCB يدويًا",
          en: "Exercise: compute UCB bounds by hand",
        },
        prompt: {
          ar: "أذرع تقديراتها [0.3, 0.6, 0.55] وسحباتها [50, 50, 5] ومجموع السحبات 105 وc=1 بصيغة جذر(2 ln t / n). احسب الحدود واختر الذراع.",
          en: "Arms with estimates [0.3, 0.6, 0.55], pulls [50, 50, 5], total 105, c=1 with sqrt(2 ln t / n). Compute bounds and pick the arm.",
        },
        requirements: {
          ar: ["ثلاثة حدود مطبوعة.", "تعليل الاختيار رغم تقدير أقل."],
          en: [
            "Three printed bounds.",
            "Justify the pick despite a lower estimate.",
          ],
        },
        hint: {
          ar: "الذراع قليل السحبات مكافأته أكبر.",
          en: "The rarely pulled arm gets the bigger bonus.",
        },
        solution: {
          language: "python",
          code: '# حدود UCB لثلاثة أذرع\nimport math\nestimates = [0.3, 0.6, 0.55]\ncounts = [50, 50, 5]\nt = sum(counts)\nbounds = [e + math.sqrt(2 * math.log(t) / n) for e, n in zip(estimates, counts)]\nfor i, b in enumerate(bounds):\n    print(f"arm {i}: estimate={estimates[i]:.2f} ucb={b:.3f}")\nprint("UCB picks arm", bounds.index(max(bounds)))',
          explanation: {
            ar: "الذراع الثالث تقديره أقل قليلًا لكن عدم يقينه أكبر بكثير، فيستحق التجربة لتوضيح أمره.",
            en: "Arm 2's estimate is slightly lower but its uncertainty is far larger, so it deserves a trial to clarify.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ε-الجشع: استكشاف عشوائي باحتمال صغير يفك حبس الجشع.",
      "UCB: تفاؤل محسوب نحو عدم اليقين يوجه الاستكشاف.",
      "جدولة تناقص ε تجمع تعلمًا مبكرًا وجنيًا متأخرًا.",
      "المقارنة العادلة: بذور كثيرة ومقياس معلن وظروف متطابقة.",
      "ε-الجشع سيعود في DQN لاختيار أفعال الشبكة.",
    ],
    takeawaysEn: [
      "Epsilon-greedy: small-probability random exploration breaks greedy's trap.",
      "UCB: calculated optimism toward uncertainty directs exploration.",
      "Decaying ε combines early learning with late harvesting.",
      "Fair comparison: many seeds, declared metric, identical conditions.",
      "Epsilon-greedy returns in DQN to choose grid actions.",
    ],
    glossary: [
      {
        term: "إبسيلون-الجشع (Epsilon-Greedy)",
        definition: {
          ar: "استكشاف عشوائي باحتمال ε واستغلال غير ذلك.",
          en: "Random exploration with probability ε, exploitation otherwise.",
        },
      },
      {
        term: "حد الثقة الأعلى (UCB)",
        definition: {
          ar: "تقدير زائد مكافأة عدم يقين تتناقص مع التجربة.",
          en: "Estimate plus an uncertainty bonus shrinking with trials.",
        },
      },
      {
        term: "التفاؤل أمام عدم اليقين (Optimism in the Face of Uncertainty)",
        definition: {
          ar: "افتراض المجهول واعدًا حتى تثبت التجربة عكسه.",
          en: "Assuming the unknown is promising until trial proves otherwise.",
        },
      },
      {
        term: "جدولة التناقص (Decay Schedule)",
        definition: {
          ar: "تقليل معامل الاستكشاف تدريجيًا مع الزمن.",
          en: "Gradually reducing the exploration parameter over time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# حد UCB لذراعين: قليل البيانات يبدو واعدًا\nimport math\nfor est, n in [(0.6, 50), (0.55, 5)]:\n    print(est, n, "ucb=", round(est + math.sqrt(2 * math.log(105) / n), 3))',
    quiz: [
      {
        questionAr: "ε=0.1 يعني تقريبًا؟",
        questionEn: "ε=0.1 means approximately?",
        optionsAr: [
          "خصم 10%",
          "عشر أذرع",
          "استكشاف في عُشر القرارات",
          "مكافأة 0.1 كل خطوة — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
        ],
        optionsEn: [
          "10% discount",
          "Ten arms",
          "Exploration in a tenth of decisions",
          "Reward 0.1 per step — in the simplified picture usually shown in a first teaching example",
        ],
        answer: 2,
        explanationAr: "باحتمال ε نختار عشوائيًا بدل الأفضل تقديرًا.",
        explanationEn:
          "With probability ε we choose randomly instead of the best estimate.",
      },
      {
        questionAr: "لماذا يزور UCB ذراعًا تقديره أقل؟",
        questionEn: "Why does UCB visit a lower-estimate arm?",
        optionsAr: [
          "مكافأة عدم يقينه كبيرة لقلة تجربته",
          "لتوازن الألوان — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "خطأ برمجي",
          "لأنه الأحدث",
        ],
        optionsEn: [
          "Its uncertainty bonus is large from few trials",
          "Color balance — as it may seem from a quick first look without careful checking",
          "A coding bug",
          "It is newest",
        ],
        answer: 0,
        explanationAr: "التفاؤل أمام عدم اليقين: المجهول قد يكون الأفضل.",
        explanationEn: "Optimism under uncertainty: the unknown may be best.",
      },
      {
        questionAr: "متى يفضَّل ε-الجشع على UCB؟",
        questionEn: "When is epsilon-greedy preferred over UCB?",
        optionsAr: [
          "أبدًا",
          "فضاء أفعال ضخم أو حالات متغيرة",
          "حين نريد ندمًا أقل دائمًا — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "باندت صغير ثابت",
        ],
        optionsEn: [
          "Never",
          "Huge action space or changing states",
          "When always wanting less regret — in the simple usual cases we typically start the explanation with",
          "Small stationary bandit",
        ],
        answer: 1,
        explanationAr: "بساطته تتفوق حيث حساب حد لكل فعل مكلف.",
        explanationEn:
          "Its simplicity wins where a bound per action is costly.",
      },
      {
        questionAr: "مقارنة خوارزميتين بعدل تتطلب؟",
        questionEn: "Fair algorithm comparison requires?",
        optionsAr: [
          "تشغيل أسرع",
          "بذرة واحدة محظوظة — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
          "رأي خبير",
          "بذور كثيرة ومقياس معلن وظروف متطابقة",
        ],
        optionsEn: [
          "Faster runtime",
          "One lucky seed — by the common first impression among many beginners in the field",
          "Expert opinion",
          "Many seeds, declared metric, identical conditions",
        ],
        answer: 3,
        explanationAr: "الضجيج يقلب نتائج التشغيل الواحد.",
        explanationEn: "Noise flips single-run results.",
      },
    ],
  },
  {
    slug: "mdp-states-actions-rewards-transitions",
    titleAr: "عملية قرار ماركوف (MDP): حالات وأفعال ومكافآت وانتقالات",
    titleEn:
      "Markov Decision Process (MDP): States, Actions, Rewards, Transitions",
    summaryAr:
      "الإطار الرياضي الرسمي للتعلم المعزز: عملية قرار ماركوف (Markov Decision Process) بخمسة مكونات وخاصية ماركوف أن الحاضر يكفي للتنبؤ بالمستقبل. تبني MDP شبكة كاملًا بقاموس انتقالات وتتحقق من احتمالاته.",
    summaryEn:
      "RL's formal mathematical frame: the Markov Decision Process with five components and the Markov property that the present suffices to predict the future. Build a complete grid MDP as a transition dictionary and verify its probabilities.",
    duration: "75 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "الدروس السابقة: وكيل وحالة وفعل ومكافأة وباندت.",
      "احتمالات بسيطة: مجموع احتمالات النتائج يساوي واحدًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: agent, state, action, reward, bandit.",
      "Simple probability: outcome probabilities sum to one.",
    ],
    objectivesAr: [
      "تسمية مكونات MDP الخمسة في أي مشكلة.",
      "شرح خاصية ماركوف (Markov Property) ومتى تنكسر.",
      "بناء انتقالات احتمالية (Stochastic Transitions) والتحقق أن مجموعها واحد.",
      "تمييز بيئة حتمية (Deterministic) من عشوائية (Stochastic).",
      "نمذجة مشكلة واقعية كـMDP كامل.",
    ],
    objectivesEn: [
      "Name the five MDP components in any problem.",
      "Explain the Markov property and when it breaks.",
      "Build stochastic transitions and verify they sum to one.",
      "Distinguish deterministic from stochastic environments.",
      "Model a realistic problem as a complete MDP.",
    ],
    explanationAr: [
      "الباندت كان بلا حالات؛ الواقع له حالات تتغير بأفعالنا. عملية قرار ماركوف (Markov Decision Process، واختصارها MDP) هي الإطار الرسمي: مجموعة حالات S، ومجموعة أفعال A، واحتمالات انتقال P(s'|s,a) أي احتمال الوصول لحالة s' عند تنفيذ a في s، ومكافآت R، ومعامل خصم γ ندرسه الدرس التالي. كل خوارزمية في الكورس تفترض هذا الإطار أو تقرّبه.",
      "خاصية ماركوف (Markov Property): المستقبل يعتمد على الحاضر فقط لا على التاريخ كله، بشرط أن تحمل الحالة كل المعلومة ذات الصلة. موضع الوكيل على الشبكة يكفي لأن الخطوة التالية تعتمد عليه وحده. لكن موضع كرة متدحرجة وحده لا يكفي؛ تحتاج سرعتها أيضًا، وإلا انكسرت الخاصية وصارت المشكلة ملاحظة جزئية (Partially Observable) أصعب بكثير. تصميم حالة ماركوفية فنّ هندسي أساسي.",
      "الانتقالات قد تكون حتمية (Deterministic): يمين يعني يمين دائمًا، أو عشوائية (Stochastic): يمين ينجح 80% وينزلق لأعلى أو أسفل 10% لكل. العشوائية واقعية في روبوتات وأسواق وألعاب، وتفرض على الوكيل خططًا تتحمل المفاجآت لا مسارات هشة. مجموع احتمالات كل الانتقالات من حالة وفعل يجب أن يساوي واحدًا تمامًا؛ هذا فحص سلامة أول لأي نموذج.",
    ],
    explanationEn: [
      "The bandit had no states; reality has states changed by our actions. The Markov Decision Process (MDP) is the formal frame: state set S, action set A, transition probabilities P(s'|s,a) — the chance of reaching s' doing a in s — rewards R, and discount factor γ, studied next lesson. Every algorithm in this course assumes this frame or approximates it.",
      "The Markov property: the future depends only on the present, not the whole history, provided the state carries all relevant information. Grid position suffices because the next step depends on it alone. But a rolling ball's position alone does not; you need its velocity too, or the property breaks and the problem becomes partially observable, far harder. Designing a Markov state is a core engineering art.",
      "Transitions may be deterministic — right always means right — or stochastic: right succeeds 80%, slips up or down 10% each. Stochasticity is realistic in robots, markets, and games, forcing plans that tolerate surprises rather than brittle paths. Probabilities of all transitions from a state-action must sum to exactly one; that is any model's first sanity check.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: MDP شبكة كقاموس انتقالات",
          en: "From zero: a grid MDP as a transition dictionary",
        },
        paragraphs: {
          ar: [
            "مثال سهل: شبكة 2×2، أفعال أربعة، انتقال حتمي مع جدران. نمثل الانتقال دالة تأخذ حالة وفعلًا وتعيد حالة تالية ومكافأة. هذا هو «نموذج» البيئة (Model) الذي ستستخدمه البرمجة الديناميكية لاحقًا للتخطيط دون تجربة حقيقية.",
            "غيّر الهدف إلى (0,1) وشغّل: لاحظ أن تغيير مكوّن واحد في MDP يغيّر المشكلة كلها وسياستها المثلى.",
          ],
          en: [
            "Easy example: 2x2 grid, four actions, deterministic transitions with walls. We represent transition as a function taking state and action, returning next state and reward. This is the environment model dynamic programming will later use to plan without real trials.",
            "Move the goal to (0,1) and rerun: changing one MDP component changes the whole problem and its optimal policy.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نموذج MDP كامل لشبكة 2x2: انتقال حتمي ومكافآت\nGOAL = (1, 1)\nMOVES = {"up": (-1, 0), "down": (1, 0), "left": (0, -1), "right": (0, 1)}\ndef transition(state, action):\n    dr, dc = MOVES[action]\n    nxt = (min(1, max(0, state[0] + dr)), min(1, max(0, state[1] + dc)))\n    reward = 10 if nxt == GOAL else -1\n    return nxt, reward\nstate = (0, 0)\nfor action in ["right", "down"]:\n    state, reward = transition(state, action)\n    print(f"{action:5s} -> state={state} reward={reward:+d}")\nprint("terminal:", state == GOAL)',
          explanation: {
            ar: "الدالة transition هي قلب النموذج: من يعرفها يعرف قواعد العالم ويستطيع التخطيط داخليًا. كثير من الواقع لا يعطينا هذه الدالة، فنتعلم بدونها لاحقًا.",
            en: "The transition function is the model's heart: knowing it means knowing the world's rules and planning internally. Much of reality withholds it, so later we learn without it.",
          },
          expectedOutput:
            "right -> state=(0, 1) reward=-1\ndown  -> state=(1, 1) reward=+10\nterminal: True",
        },
      },
      {
        title: {
          ar: "انتقالات عشوائية: انزلاق واقعي",
          en: "Stochastic transitions: realistic slipping",
        },
        paragraphs: {
          ar: [
            "أضف انزلاقًا: الفعل المقصود ينجح 80% وينحرف عموديًا 10% لكل جهة. نمثل الانتقال قائمة (احتمال، حالة تالية، مكافأة) ونتحقق أن مجموع الاحتمالات واحد لكل حالة وفعل. هذا الفحص البسيط يصيد أخطاء نمذجة قاتلة مبكرًا.",
            "الوكيل في عالم منزلق يحتاج هامش أمان: مسار ملاصق لحفرة قد ينجح حتميًا ويفشل عشوائيًا. السياسة المثلى تتغير بتغير العشوائية، وسنحسبها بدقة في درس البرمجة الديناميكية.",
          ],
          en: [
            "Add slipping: the intended action succeeds 80%, deflects perpendicular 10% each side. Represent transitions as (probability, next state, reward) lists and verify probabilities sum to one per state-action. This simple check catches fatal modeling errors early.",
            "An agent in a slippery world needs safety margins: a path hugging a pit may succeed deterministically and fail stochastically. The optimal policy changes with stochasticity; we compute it exactly in the dynamic programming lesson.",
          ],
        },
        table: {
          title: {
            ar: "قرار: هل حالتك ماركوفية؟",
            en: "Decision: is your state Markov?",
          },
          headers: {
            ar: ["الحالة المقترحة", "ماركوفية؟", "الإصلاح"],
            en: ["Proposed state", "Markov?", "Fix"],
          },
          rows: [
            {
              cellsAr: ["موضع وكيل شبكة", "نعم", "لا حاجة"],
              cellsEn: ["Grid agent position", "Yes", "None needed"],
            },
            {
              cellsAr: ["موضع كرة متدحرجة", "لا", "أضف السرعة والاتجاه"],
              cellsEn: [
                "Rolling ball position",
                "No",
                "Add velocity and direction",
              ],
            },
            {
              cellsAr: ["صورة لعبة واحدة سريعة", "غالبًا لا", "اجمع آخر 4 صور"],
              cellsEn: [
                "Single fast game frame",
                "Usually no",
                "Stack last 4 frames",
              ],
            },
            {
              cellsAr: [
                "رصيد حساب فقط لقرار استثمار",
                "لا",
                "أضف الأسعار والزمن والمخاطر",
              ],
              cellsEn: [
                "Account balance only for investing",
                "No",
                "Add prices, time, risk",
              ],
            },
            {
              cellsAr: [
                "موضع وحمولة ووقت روبوت مستودع",
                "نعم غالبًا",
                "تحقق من ازدحام الآخرين",
              ],
              cellsEn: [
                "Warehouse robot position, load, time",
                "Usually yes",
                "Check others' congestion",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "محاكاة الانزلاق والتحقق من الاحتمالات",
          en: "Simulating slip and verifying probabilities",
        },
        paragraphs: {
          ar: [
            "نشغّل فعل «يمين» ألف مرة من حالة واحدة ونعدّ النتائج: النسب المشاهدة يجب أن تقترب من 80/10/10. هذا تحقق تجريبي من النموذج قبل بناء أي خوارزمية عليه؛ نموذج خاطئ الاحتمالات يعلّم سياسة لعالم غير موجود.",
            "لاحظ الفرق بين احتمال النموذج وتكرار المحاكاة: يقتربان مع كثرة المحاولات ولا يتطابقان تمامًا، وهو قانون الأعداد الكبيرة الذي تعتمد عليه كل تقديرات الكورس.",
          ],
          en: [
            "Run action 'right' a thousand times from one state and count outcomes: observed ratios should approach 80/10/10. This empirically verifies the model before building algorithms on it; a wrong-probability model teaches a policy for a nonexistent world.",
            "Notice model probability versus simulation frequency: they approach with many trials without matching exactly — the law of large numbers underlying every estimate in this course.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# انتقال منزلق: يمين ينجح 80% وينحرف 10% لكل جهة\nimport random\nrandom.seed(4)\ndef slippery_right(state):\n    r = random.random()\n    if r < 0.8:   nxt = (state[0], min(2, state[1] + 1))       # يمين\n    elif r < 0.9: nxt = (max(0, state[0] - 1), state[1])       # انزلاق لأعلى\n    else:         nxt = (min(2, state[0] + 1), state[1])       # انزلاق لأسفل\n    return nxt\nfrom collections import Counter\ncounts = Counter(slippery_right((1, 1)) for _ in range(1000))\nfor state in sorted(counts):\n    print(state, f"{counts[state]/1000:.1%}")\nprint("probabilities sum check:", 0.8 + 0.1 + 0.1)',
          explanation: {
            ar: "النسب قريبة من 80/10/10 دون تطابق تام. لو رأيت 50% يمينًا لعرفت أن النموذج أو الكود خاطئ قبل إضاعة وقت في خوارزمية.",
            en: "Ratios near 80/10/10 without exact match. Seeing 50% right would tell you model or code is wrong before wasting time on an algorithm.",
          },
          expectedOutput:
            "(0, 1) 12.0%\n(1, 2) 76.9%\n(2, 1) 11.1%\nprobabilities sum check: 1.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حالة غير ماركوفية تخفي المشكلة",
            en: "Warning: a non-Markov state hides the problem",
          },
          body: {
            ar: "إن احتاج القرار تاريخًا غير موجود في الحالة فالخوارزمية ستتعلم ضجيجًا. أصلح الحالة أولًا: أضف سرعة أو ذاكرة أو ملخص تاريخ.",
            en: "If decisions need history absent from the state, the algorithm learns noise. Fix the state first: add velocity, memory, or a history summary.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتمالات لا مجموعها واحد",
          en: "Mistake: probabilities not summing to one",
        },
        body: {
          ar: "نموذج بمجموع 0.9 أو 1.2 يكسر كل حساب قيمة لاحق. افحص المجموع آليًا لكل حالة وفعل.",
          en: "A model summing to 0.9 or 1.2 breaks every later value computation. Check sums automatically per state-action.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان الحالات النهائية",
          en: "Mistake: forgetting terminal states",
        },
        body: {
          ar: "حالة الهدف أو السقوط تنهي الحلقة؛ إن لم تعلّمها نهائية سيواصل الوكيل جمع مكافآت وهمية بعد انتهاء العالم.",
          en: "Goal or fall states end the episode; unmarked, the agent keeps collecting phantom rewards after the world ended.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مكافأة لا تعكس الهدف الحقيقي",
          en: "Mistake: reward not reflecting the real goal",
        },
        body: {
          ar: "MDP صحيح البنية بمكافأة خاطئة يعلّم سلوكًا خاطئًا بكفاءة عالية. راجع المكافأة مع صاحب المشكلة لا مع الكود فقط.",
          en: "A well-formed MDP with wrong reward teaches wrong behavior efficiently. Review reward with the problem owner, not only the code.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نمذج مصعدًا كـMDP",
          en: "Exercise: model an elevator as an MDP",
        },
        prompt: {
          ar: "اكتب في كود مكونات MDP لمصعد مبنى من 5 طوابق: حالات وأفعال ومكافآت وحالة نهائية، واطبعها.",
          en: "Code the MDP components of a 5-floor building elevator: states, actions, rewards, terminal condition; print them.",
        },
        requirements: {
          ar: ["مكونات خمسة صريحة.", "تعليل ماركوفية الحالة."],
          en: [
            "Five explicit components.",
            "Justify the state's Markov property.",
          ],
        },
        hint: {
          ar: "الحالة: طابق المصعد وطلبات الانتظار واتجاهه.",
          en: "State: elevator floor, waiting requests, direction.",
        },
        solution: {
          language: "python",
          code: '# MDP مصعد: حالة تحمل كل ما يلزم للقرار\nmdp = {\n "states": "(floor, waiting_requests, direction)",\n "actions": ["up", "down", "open_door", "wait"],\n "reward": "-1 per waiting passenger-minute, -5 per empty trip",\n "terminal": "end of work day",\n "markov": "requests+direction summarize all relevant history",\n}\nfor key, value in mdp.items():\n    print(f"{key:9s}: {value}")',
          explanation: {
            ar: "طلبات الانتظار والاتجاه يجعلان الحاضر كافيًا؛ بدونهما يحتاج المصعد ذاكرة تاريخ كاملة.",
            en: "Waiting requests and direction make the present sufficient; without them the elevator needs full history memory.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص مجموع الاحتمالات",
          en: "Exercise: probability-sum check",
        },
        prompt: {
          ar: "اكتب دالة تتحقق أن احتمالات انتقالات كل حالة وفعل في قاموس معطى مجموعها واحد ضمن هامش صغير، واختبرها بنموذج فيه خطأ مقصود.",
          en: "Write a function verifying transition probabilities per state-action sum to one within tolerance; test on a model with a deliberate error.",
        },
        requirements: {
          ar: ["فحص آلي لكل حالة وفعل.", "اكتشاف الخطأ المقصود وطباعته."],
          en: [
            "Automatic check per state-action.",
            "Detect and print the deliberate error.",
          ],
        },
        hint: {
          ar: "قارن abs(total-1) < 1e-9.",
          en: "Compare abs(total-1) < 1e-9.",
        },
        solution: {
          language: "python",
          code: '# فحص سلامة احتمالات نموذج انتقالات\nmodel = {\n ((0,0), "right"): [(0.8, (0,1)), (0.1, (0,0)), (0.1, (1,0))],\n ((0,1), "down"):  [(0.7, (1,1)), (0.2, (0,1))],   # خطأ مقصود: المجموع 0.9\n}\nfor (state, action), outcomes in model.items():\n    total = sum(p for p, _ in outcomes)\n    status = "OK" if abs(total - 1) < 1e-9 else "ERROR"\n    print(state, action, "sum =", round(total, 3), status)',
          explanation: {
            ar: "الفحص صيد الخطأ فورًا؛ بدونه كانت حسابات القيمة ستنحرف بصمت.",
            en: "The check caught the error instantly; without it value computations would silently drift.",
          },
        },
      },
    ],
    takeawaysAr: [
      "MDP خمسة مكونات: حالات وأفعال وانتقالات ومكافآت وخصم.",
      "خاصية ماركوف: الحاضر الكافي يغني عن التاريخ.",
      "الانتقالات العشوائية تفرض خططًا تتحمل المفاجآت.",
      "مجموع احتمالات كل انتقال واحد دائمًا؛ افحصه آليًا.",
      "تصميم حالة ماركوفية فن هندسي يسبق الخوارزمية.",
    ],
    takeawaysEn: [
      "An MDP has five components: states, actions, transitions, rewards, discount.",
      "Markov property: a sufficient present replaces history.",
      "Stochastic transitions force surprise-tolerant plans.",
      "Transition probabilities always sum to one; check automatically.",
      "Designing a Markov state is engineering art before algorithms.",
    ],
    glossary: [
      {
        term: "عملية قرار ماركوف (MDP)",
        definition: {
          ar: "إطار رسمي: حالات وأفعال وانتقالات ومكافآت وخصم.",
          en: "Formal frame: states, actions, transitions, rewards, discount.",
        },
      },
      {
        term: "خاصية ماركوف (Markov Property)",
        definition: {
          ar: "المستقبل يعتمد على الحاضر الكافي فقط.",
          en: "The future depends only on a sufficient present.",
        },
      },
      {
        term: "احتمال الانتقال (Transition Probability)",
        definition: {
          ar: "احتمال الوصول لحالة تالية بفعل معين.",
          en: "Probability of reaching a next state via an action.",
        },
      },
      {
        term: "حتمي (Deterministic)",
        definition: {
          ar: "نفس الفعل يعطي نفس النتيجة دائمًا.",
          en: "Same action always gives same outcome.",
        },
      },
      {
        term: "عشوائي (Stochastic)",
        definition: {
          ar: "نفس الفعل قد يعطي نتائج مختلفة باحتمالات.",
          en: "Same action may give different outcomes with probabilities.",
        },
      },
      {
        term: "الحالة النهائية (Terminal State)",
        definition: {
          ar: "حالة تنهي الحلقة عند بلوغها.",
          en: "A state ending the episode when reached.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مكونات MDP في خمسة أسطر\nprint("S: grid positions   A: up/down/left/right")\nprint("P: slip 80/10/10    R: +10 goal, -1 step")\nprint("gamma: next lesson")',
    quiz: [
      {
        questionAr: "كرة متدحرجة حالتها موضعها فقط. المشكلة؟",
        questionEn: "A rolling ball whose state is position only. The problem?",
        optionsAr: [
          "مكافأة كبيرة — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "أفعال كثيرة",
          "خصم مرتفع",
          "حالة غير ماركوفية: تنقصها السرعة",
        ],
        optionsEn: [
          "Large reward — in the simplified picture usually shown in a first teaching example",
          "Too many actions",
          "High discount",
          "Non-Markov state: velocity missing",
        ],
        answer: 3,
        explanationAr: "الموضع وحده لا يتنبأ بالمستقبل؛ السرعة لازمة.",
        explanationEn:
          "Position alone cannot predict the future; velocity is needed.",
      },
      {
        questionAr: "احتمالات انتقال من حالة وفعل مجموعها 0.9. الحكم؟",
        questionEn:
          "Transition probabilities from a state-action sum to 0.9. Verdict?",
        optionsAr: [
          "طبيعي",
          "يعني حالة نهائية",
          "خطأ نمذجة يجب إصلاحه",
          "يعني انزلاقًا",
        ],
        optionsEn: [
          "Normal",
          "Means terminal state",
          "Modeling error to fix",
          "Means slipping",
        ],
        answer: 2,
        explanationAr: "المجموع يجب أن يساوي واحدًا تمامًا.",
        explanationEn: "The sum must equal exactly one.",
      },
      {
        questionAr: "فعل يمين ينجح 80% وينزلق 20%. البيئة؟",
        questionEn: "Right succeeds 80% and slips 20%. The environment is?",
        optionsAr: ["بلا حالات", "حتمية", "نهائية", "عشوائية (Stochastic)"],
        optionsEn: ["Stateless", "Deterministic", "Terminal", "Stochastic"],
        answer: 3,
        explanationAr: "نتائج متعددة باحتمالات تعني عشوائية.",
        explanationEn: "Multiple outcomes with probabilities mean stochastic.",
      },
      {
        questionAr: "أي مكون ليس من MDP؟",
        questionEn: "Which is not an MDP component?",
        optionsAr: ["المكافآت", "الحالات", "لون واجهة المستخدم", "الأفعال"],
        optionsEn: ["Rewards", "States", "User-interface color", "Actions"],
        answer: 2,
        explanationAr: "المكونات: حالات وأفعال وانتقالات ومكافآت وخصم.",
        explanationEn:
          "Components: states, actions, transitions, rewards, discount.",
      },
    ],
  },
  {
    slug: "return-discount-value-functions",
    titleAr: "العائد والخصم ودوال القيمة (Return, Discount, Value Functions)",
    titleEn: "Return, Discount, and Value Functions",
    summaryAr:
      "الوكيل يعظّم العائد (Return) مجموع المكافآت المستقبلية مخصومًا بمعامل γ. دالة قيمة الحالة V ودالة قيمة الفعل Q تلخصان جودة المواقف والقرارات، وهي قلب كل خوارزميات الكورس اللاحقة.",
    summaryEn:
      "The agent maximizes return, the discounted sum of future rewards with factor γ. State value V and action value Q summarize quality of situations and decisions — the heart of every later algorithm.",
    duration: "75 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "درس MDP: حالات وأفعال وانتقالات ومكافآت.",
      "متسلسلة هندسية بسيطة نشرحها بالمثال.",
    ],
    prerequisitesEn: [
      "MDP lesson: states, actions, transitions, rewards.",
      "Simple geometric series, explained by example.",
    ],
    objectivesAr: [
      "حساب العائد (Return) مخصومًا وغير مخصوم يدويًا وبكود.",
      "تفسير معامل الخصم γ وأثره في أفق الوكيل.",
      "تعريف V(s) وQ(s,a) والعلاقة بينهما.",
      "تقدير قيمة حالة من حلقات مشاهدة بالمتوسط.",
      "اختيار γ مناسب لمشكلة معينة مع تعليل.",
    ],
    objectivesEn: [
      "Compute discounted and undiscounted return by hand and code.",
      "Interpret discount γ and its effect on agent horizon.",
      "Define V(s) and Q(s,a) and their relationship.",
      "Estimate a state value from observed episodes by averaging.",
      "Choose a suitable γ for a problem with reasoning.",
    ],
    explanationAr: [
      "هدف الوكيل ليس مكافأة الخطوة التالية بل العائد (Return): مجموع مكافآت المستقبل كلها. لكن مكافأة بعد سنة ليست كمكافأة اليوم؛ معامل الخصم (Discount Factor) γ بين صفر وواحد يزن المستقبل: عائد اليوم = r1 + γ r2 + γ² r3 + ... عند γ=0 وكيل قصير النظر لا يرى إلا الخطوة التالية؛ وعند γ قريب من واحد وكيل صبور يخطط بعيدًا. الخصم أيضًا يجعل المجموع اللانهائي محدودًا رياضيًا.",
      "دالة قيمة الحالة V(s) هي العائد المتوقع بدءًا من حالة s واتباع سياسة معينة. دالة قيمة الفعل Q(s,a) هي العائد المتوقع بعد تنفيذ فعل a في s ثم اتباع السياسة. العلاقة: V(s) متوسط Q على أفعال السياسة، وأفضل فعل في s هو صاحب أكبر Q. من يعرف Q الدقيقة لكل حالة وفعل يعرف السياسة المثلى فورًا: اختر الأكبر دائمًا. لهذا تدور خوارزميات الكورس حول تقدير Q.",
      "القيم تعتمد على السياسة: قيمة حالة تحت سياسة عشوائية غير قيمتها تحت سياسة ماهرة. وحين نتكلم عن القيمة المثلى V* وQ* فنعني تحت أفضل سياسة ممكنة. التقدير العملي يبدأ بسيطًا: شغّل حلقات كثيرة، وسجّل عائد كل زيارة لحالة، وخذ المتوسط؛ هذا بذرة مونت كارلو في الوحدة الثانية.",
    ],
    explanationEn: [
      "The agent's goal is not next step's reward but the return: the sum of all future rewards. But a reward in a year is not one today; discount factor γ between zero and one weights the future: return = r1 + γ r2 + γ² r3 + ... At γ=0 a myopic agent sees only the next step; near one, a patient agent plans far. Discounting also makes infinite sums mathematically bounded.",
      "State value V(s) is expected return starting from state s following a given policy. Action value Q(s,a) is expected return after taking action a in s then following the policy. Relationship: V(s) averages Q over the policy's actions, and the best action in s has the largest Q. Whoever knows exact Q for every state-action knows the optimal policy instantly: always pick the largest. Hence this course's algorithms revolve around estimating Q.",
      "Values depend on policy: a state's value under a random policy differs from under a skilled one. Optimal values V* and Q* mean under the best possible policy. Practical estimation starts simply: run many episodes, record return at each state visit, average; that seeds Monte Carlo in unit two.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: عائد مخصوم بالأرقام",
          en: "From zero: discounted return in numbers",
        },
        paragraphs: {
          ar: [
            "مثال سهل: مكافآت [0, 0, 10] وγ=0.9. العائد = 0 + 0.9×0 + 0.81×10 = 8.1. الهدف البعيد يساوي أقل من الهدف القريب، فيفضّل الوكيل الطرق الأقصر تلقائيًا دون أن نأمره بالسرعة صراحة.",
            "غيّر γ إلى 0.5 ثم 0.99 وشغّل: لاحظ كيف ينهار تقدير الهدف البعيد عند خصم شديد وكيف يقترب من 10 عند صبر كامل.",
          ],
          en: [
            "Easy example: rewards [0, 0, 10], γ=0.9. Return = 0 + 0.9×0 + 0.81×10 = 8.1. A distant goal is worth less than a near one, so the agent prefers shorter paths automatically without explicit speed orders.",
            "Change γ to 0.5 then 0.99 and rerun: watch distant-goal value collapse under heavy discount and approach 10 under full patience.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# العائد المخصوم: مكافأة بعيدة تساوي أقل من قريبة\ndef discounted_return(rewards, gamma):\n    total, weight = 0.0, 1.0\n    for r in rewards:\n        total += weight * r\n        weight *= gamma          # كل خطوة أبعد وزنها أقل\n    return total\nrewards = [0, 0, 10]\nfor gamma in [0.5, 0.9, 0.99, 1.0]:\n    print(f"gamma={gamma:.2f} return={discounted_return(rewards, gamma):.3f}")',
          explanation: {
            ar: "عند γ=1 العائد 10 كاملًا؛ عند 0.5 ينكمش إلى 2.5. اختيار γ قرار تصميمي يحدد صبر الوكيل وأفقه الفعّال.",
            en: "At γ=1 return is full 10; at 0.5 it shrinks to 2.5. Choosing γ is a design decision setting agent patience and effective horizon.",
          },
          expectedOutput:
            "gamma=0.50 return=2.500\ngamma=0.90 return=8.100\ngamma=0.99 return=9.801\ngamma=1.00 return=10.000",
        },
      },
      {
        title: {
          ar: "V وQ: قيمة موقف وقيمة قرار",
          en: "V and Q: value of a situation and of a decision",
        },
        paragraphs: {
          ar: [
            "تخيل خريطة قيم على الشبكة: كل خلية رقم يخبر كم العائد المتوقع منها. الوكيل يمشي صعودًا نحو الأرقام الأكبر. Q أدق: لكل خلية وأربعة أفعال أرقام؛ قد تكون خلية جيدة لكن فعلًا معينًا منها كارثي. السياسة المثلى من Q تافهة الحساب: أكبر رقم في كل حالة.",
            "الجدول يرشد اختيار γ: مهام قصيرة الحلقة تحتمل γ أصغر، ومهام طويلة الأفق تحتاج γ قريبًا من واحد وإلا عمي الوكيل عن عواقب بعيدة مهمة.",
          ],
          en: [
            "Imagine a value map on the grid: each cell a number saying expected return from there. The agent walks uphill toward larger numbers. Q is finer: per cell and four actions numbers; a cell may be good yet one action from it disastrous. The optimal policy from Q is trivial to compute: the largest number per state.",
            "The table guides γ choice: short-episode tasks tolerate smaller γ; long-horizon tasks need γ near one or the agent goes blind to important distant consequences.",
          ],
        },
        table: {
          title: {
            ar: "قرار: اختيار معامل الخصم γ",
            en: "Decision: choosing discount γ",
          },
          headers: {
            ar: ["المهمة", "γ مقترح", "لماذا"],
            en: ["Task", "Suggested γ", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "لعبة حلقتها 20 خطوة",
                "0.95–0.99",
                "أفق فعال يقارب طول الحلقة",
              ],
              cellsEn: [
                "Game with 20-step episodes",
                "0.95–0.99",
                "Effective horizon near episode length",
              ],
            },
            {
              cellsAr: ["روبوت مستودع يومي", "0.99–0.999", "عواقب بعيدة مهمة"],
              cellsEn: [
                "Daily warehouse robot",
                "0.99–0.999",
                "Distant consequences matter",
              ],
            },
            {
              cellsAr: ["باندت بلا حالات", "0 (لا مستقبل)", "كل سحبة مستقلة"],
              cellsEn: [
                "Stateless bandit",
                "0 (no future)",
                "Each pull independent",
              ],
            },
            {
              cellsAr: [
                "استثمار سنوات",
                "0.999+ أو بلا خصم مع أفق محدود",
                "الصبر جوهر المشكلة",
              ],
              cellsEn: [
                "Multi-year investing",
                "0.999+ or finite horizon undiscounted",
                "Patience is the problem's core",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تقدير قيمة بالمتوسط: أول قياس عملي",
          en: "Estimating value by averaging: first practical measurement",
        },
        paragraphs: {
          ar: [
            "نشغّل سياسة عشوائية على شبكة 3×3 مئتي حلقة ونسجل عائد البداية كل مرة؛ متوسطه تقدير V لخلية البداية تحت العشوائية. ثم سياسة بسيطة تتجه للهدف ونقارن: قيمة أعلى تعني سياسة أفضل برقم واحد قابل للمقارنة.",
            "هذا التقدير صاخب لكنه غير متحيز تقريبًا ويتحسن مع الحلقات. كل خوارزمية لاحقة طريقة أذكى لحساب القيم نفسها ببيانات أقل أو دون نموذج.",
          ],
          en: [
            "Run a random policy on a 3x3 grid for two hundred episodes, record start return each time; its average estimates V of the start cell under randomness. Then a simple goal-heading policy and compare: higher value means better policy in one comparable number.",
            "This estimate is noisy but roughly unbiased and improves with episodes. Every later algorithm is a smarter way to compute the same values with less data or no model.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقدير V(البداية) بمتوسط عوائد حلقات كثيرة\nimport random\ndef episode_return(policy, seed):\n    random.seed(seed)\n    pos, goal, total, weight = (0, 0), (2, 2), 0.0, 1.0\n    for _ in range(100):\n        if policy == "random":\n            dr, dc = random.choice([(1,0),(0,1),(-1,0),(0,-1)])\n        else:  # سياسة بسيطة: أسفل ثم يمين نحو الهدف\n            dr, dc = (1, 0) if pos[0] < 2 else (0, 1)\n        pos = (min(2,max(0,pos[0]+dr)), min(2,max(0,pos[1]+dc)))\n        reward = 10 if pos == goal else -1\n        total += weight * reward\n        weight *= 0.95\n        if pos == goal:\n            break\n    return total\nfor policy in ["random", "greedy-path"]:\n    avg = sum(episode_return(policy, s) for s in range(200)) / 200\n    print(f"{policy:12s} estimated V(start) = {avg:.2f}")',
          explanation: {
            ar: "قيمة السياسة الموجهة أعلى بكثير من العشوائية؛ رقم واحد يلخص جودة سياسة كاملة. هكذا سنقارن كل وكيل نبنيه لاحقًا.",
            en: "The directed policy's value far exceeds random's; one number summarizes a whole policy's quality. This is how we compare every agent built later.",
          },
          expectedOutput:
            "random       estimated V(start) = -8.99\ngreedy-path  estimated V(start) = 5.72",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأفق الفعال ≈ 1/(1−γ)",
            en: "Tip: effective horizon ≈ 1/(1−γ)",
          },
          body: {
            ar: "γ=0.9 يعني نظرًا لعشر خطوات تقريبًا، وγ=0.99 لمئة. اختر γ بحيث يغطي الأفق ما يهم فعلًا في مهمتك.",
            en: "γ=0.9 means looking about ten steps ahead, γ=0.99 a hundred. Choose γ so the horizon covers what truly matters in your task.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: γ=1 في مهمة لا نهائية",
          en: "Mistake: γ=1 in an infinite task",
        },
        body: {
          ar: "بلا خصم وبلا نهاية قد يصير العائد لا نهائيًا وتنهار المقارنات. إما خصم أو أفق محدود معلن.",
          en: "Undiscounted with no end, return may become infinite and comparisons collapse. Use discount or a declared finite horizon.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط قيمة سياسة بالقيمة المثلى",
          en: "Mistake: confusing a policy's value with optimal value",
        },
        body: {
          ar: "V تحت سياسة عشوائية ليست V*؛ اذكر دائمًا تحت أي سياسة حُسبت القيمة.",
          en: "V under a random policy is not V*; always state under which policy a value was computed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خصم شديد لمهمة بعيدة العواقب",
          en: "Mistake: heavy discount for far-consequence tasks",
        },
        body: {
          ar: "γ=0.5 يجعل مكافأة بعد عشر خطوات شبه معدومة؛ وكيل استثمار بهذا الخصم أعمى عن المستقبل.",
          en: "γ=0.5 makes a reward ten steps away nearly worthless; an investing agent with it is blind to the future.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب عوائد يدويًا",
          en: "Exercise: compute returns by hand",
        },
        prompt: {
          ar: "مكافآت [-1, -1, -1, 10] احسب عائدها عند γ=1 و0.9 و0.8 بكود وتحقق يدويًا من واحد.",
          en: "Rewards [-1, -1, -1, 10]: compute return at γ=1, 0.9, 0.8 in code and hand-verify one.",
        },
        requirements: {
          ar: ["ثلاثة عوائد مطبوعة.", "تحقق يدوي مكتوب لواحد."],
          en: ["Three printed returns.", "Written hand-check for one."],
        },
        hint: {
          ar: "عند γ=0.9: ‏-1 -0.9 -0.81 +7.29.",
          en: "At γ=0.9: -1 -0.9 -0.81 +7.29.",
        },
        solution: {
          language: "python",
          code: '# عوائد سلسلة مكافآت عند خصومات مختلفة\nrewards = [-1, -1, -1, 10]\nfor gamma in [1.0, 0.9, 0.8]:\n    total = sum((gamma ** i) * r for i, r in enumerate(rewards))\n    print(f"gamma={gamma}: return={total:.3f}")\n# تحقق يدوي عند 0.9: -1 - 0.9 - 0.81 + 0.729*10 = 4.58',
          explanation: {
            ar: "الخصم يقلص قيمة الهدف البعيد وكلفة الخطوات القريبة معًا، لكن أثره على البعيد أكبر.",
            en: "Discount shrinks both distant goal and near step costs, but its effect on the distant is larger.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: من Q إلى سياسة",
          en: "Exercise: from Q to policy",
        },
        prompt: {
          ar: "جدول Q لحالتين وأربعة أفعال معطى في الحل؛ استخرج السياسة الجشعة وقيمة V لكل حالة تحتها.",
          en: "A Q table for two states and four actions is given in the solution; extract the greedy policy and V per state under it.",
        },
        requirements: {
          ar: ["أفضل فعل لكل حالة.", "V تساوي أكبر Q تحت سياسة جشعة."],
          en: [
            "Best action per state.",
            "V equals max Q under a greedy policy.",
          ],
        },
        hint: {
          ar: "السياسة الجشعة تختار أكبر Q دائمًا.",
          en: "Greedy policy always picks the largest Q.",
        },
        solution: {
          language: "python",
          code: '# استخراج سياسة جشعة من جدول Q\nQ = {(0,0): {"up": -2.0, "down": 3.5, "left": -2.0, "right": 2.0},\n     (1,0): {"up": 1.0, "down": 6.0, "left": -1.0, "right": 5.0}}\nfor state, actions in Q.items():\n    best = max(actions, key=actions.get)\n    print(state, "best action:", best, "V =", actions[best])',
          explanation: {
            ar: "من يملك Q الدقيقة يملك السياسة المثلى بلا بحث إضافي؛ لهذا تقدير Q قلب الكورس.",
            en: "Whoever owns exact Q owns the optimal policy with no extra search; hence estimating Q is the course's heart.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العائد مجموع مستقبلي مخصوم؛ الوكيل يعظّمه لا مكافأة خطوة.",
      "γ يحدد صبر الوكيل وأفقه الفعال ≈ 1/(1−γ).",
      "V قيمة حالة وQ قيمة فعل تحت سياسة معينة.",
      "أكبر Q في كل حالة يعطي السياسة المثلى مباشرة.",
      "متوسط عوائد حلقات كثيرة تقدير أولي صادق للقيمة.",
    ],
    takeawaysEn: [
      "Return is a discounted future sum; the agent maximizes it, not one step.",
      "γ sets agent patience and effective horizon ≈ 1/(1−γ).",
      "V is state value, Q action value, under a given policy.",
      "Largest Q per state gives the optimal policy directly.",
      "Averaging many episode returns is an honest first value estimate.",
    ],
    glossary: [
      {
        term: "العائد (Return)",
        definition: {
          ar: "مجموع المكافآت المستقبلية مخصومًا.",
          en: "Discounted sum of future rewards.",
        },
      },
      {
        term: "معامل الخصم (Discount Factor γ)",
        definition: {
          ar: "وزن تناقص قيمة المكافآت البعيدة.",
          en: "Weight decaying distant rewards' value.",
        },
      },
      {
        term: "دالة قيمة الحالة V(s)",
        definition: {
          ar: "العائد المتوقع بدءًا من حالة تحت سياسة.",
          en: "Expected return starting from a state under a policy.",
        },
      },
      {
        term: "دالة قيمة الفعل Q(s,a)",
        definition: {
          ar: "العائد المتوقع بعد فعل معين ثم اتباع السياسة.",
          en: "Expected return after a specific action then the policy.",
        },
      },
      {
        term: "القيمة المثلى (Optimal Value)",
        definition: {
          ar: "القيمة تحت أفضل سياسة ممكنة.",
          en: "Value under the best possible policy.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# عائد مخصوم في سطرين\nrewards, gamma = [-1, -1, 10], 0.9\nprint(sum((gamma ** i) * r for i, r in enumerate(rewards)))",
    quiz: [
      {
        questionAr: "مكافآت [0,10] وγ=0.9. العائد؟",
        questionEn: "Rewards [0,10], γ=0.9. Return?",
        optionsAr: ["10", "0.9", "19", "9"],
        optionsEn: ["10", "0.9", "19", "9"],
        answer: 3,
        explanationAr: "‏0 + 0.9×10 = 9.",
        explanationEn: "0 + 0.9×10 = 9.",
      },
      {
        questionAr: "γ=0 يعني وكيلًا؟",
        questionEn: "γ=0 means an agent that is?",
        optionsAr: [
          "بلا مكافأة",
          "قصير النظر يرى الخطوة التالية فقط",
          "عشوائيًا",
          "صبورًا جدًا — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
        ],
        optionsEn: [
          "Rewardless",
          "Myopic, seeing only the next step",
          "Random",
          "Very patient — as it may seem from a quick first look without careful checking",
        ],
        answer: 1,
        explanationAr: "كل ما بعد الخطوة الأولى وزنه صفر.",
        explanationEn: "Everything after the first step has zero weight.",
      },
      {
        questionAr: "Q(s,a) تعني؟",
        questionEn: "Q(s,a) means?",
        optionsAr: [
          "مكافأة فورية فقط — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "العائد المتوقع بعد فعل a في s ثم اتباع السياسة",
          "عدد الحالات",
          "احتمال الانتقال",
        ],
        optionsEn: [
          "Immediate reward only — in the simple usual cases we typically start the explanation with",
          "Expected return after action a in s then following the policy",
          "Number of states",
          "Transition probability",
        ],
        answer: 1,
        explanationAr: "Q قيمة قرار كامل العواقب لا مكافأة لحظية.",
        explanationEn:
          "Q values a decision's full consequences, not instant reward.",
      },
      {
        questionAr: "أفق فعال تقريبي عند γ=0.99؟",
        questionEn: "Approximate effective horizon at γ=0.99?",
        optionsAr: ["لا نهائي عمليًا بلا حد", "عشر خطوات", "مئة خطوة", "خطوة"],
        optionsEn: [
          "Practically unbounded",
          "Ten steps",
          "A hundred steps",
          "One step",
        ],
        answer: 2,
        explanationAr: "‏1/(1−0.99)=100 خطوة تقريبًا.",
        explanationEn: "1/(1−0.99) = about 100 steps.",
      },
    ],
  },
  {
    slug: "bellman-equations-optimality",
    titleAr: "معادلات بلمان (Bellman Equations): القيمة تُعرَّف بنفسها",
    titleEn: "Bellman Equations: Value Defined in Terms of Itself",
    summaryAr:
      "معادلة بلمان تربط قيمة اليوم بمكافأة اليوم وقيمة الغد المخصومة، ومعادلة الأمثلية تختار أفضل فعل. هي الأساس النظري الذي تقوم عليه البرمجة الديناميكية وQ-learning وDQN جميعًا.",
    summaryEn:
      "The Bellman equation links today's value to today's reward plus discounted tomorrow's value, and the optimality equation picks the best action. It is the theoretical foundation under dynamic programming, Q-learning, and DQN alike.",
    duration: "80 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "الدرس السابق: عائد وخصم وV وQ.",
      "متوسط مرجح باحتمالات.",
    ],
    prerequisitesEn: [
      "Previous lesson: return, discount, V, Q.",
      "Probability-weighted average.",
    ],
    objectivesAr: [
      "كتابة معادلة بلمان لتقييم سياسة وشرح كل رمز.",
      "كتابة معادلة بلمان للأمثلية وعلاقتها بالسياسة المثلى.",
      "تنفيذ تحديث بلمان (Bellman Backup) على سلسلة حالات صغيرة.",
      "تفسير لماذا المعادلة نظام معادلات مترابطة لا صيغة مباشرة.",
      "مشروع وحدة 1: نمذجة مشكلة كاملة كـMDP وحساب عوائدها.",
    ],
    objectivesEn: [
      "Write the Bellman equation for policy evaluation and explain each symbol.",
      "Write the Bellman optimality equation and its link to optimal policy.",
      "Implement a Bellman backup on a small state chain.",
      "Explain why it is a coupled equation system, not a direct formula.",
      "Unit 1 project: model a full problem as an MDP and compute its returns.",
    ],
    explanationAr: [
      "فكرة بلمان عبقرية ببساطتها: قيمة حالة اليوم = مكافأة اليوم المتوقعة + γ × قيمة حالة الغد المتوقعة. بصيغة: V(s) = Σ_a π(a|s) Σ_s' P(s'|s,a) [R + γ V(s')]. القيمة معرّفة بدلالة قيم حالات أخرى، فنظام معادلات مترابطة عددها بعدد الحالات. حلّها يعني معرفة قيمة كل موقف تحت سياسة معينة دون محاكاة حلقات لا نهائية.",
      "معادلة الأمثلية تستبدل متوسط أفعال السياسة بأفضل فعل: V*(s) = max_a Σ_s' P(s'|s,a)[R + γ V*(s')]، وبالمثل Q*(s,a) = Σ_s' P [R + γ max_a' Q*(s',a')]. من يحل هذه المعادلات يملك السياسة المثلى. كل خوارزمية لاحقة طريقة لحلها أو تقريب حلها: البرمجة الديناميكية تحلها بتكرار منهجي حين النموذج معروف، وQ-learning يقربها من عينات تجربة حين النموذج مجهول، وDQN يقربها بشبكة عصبية حين الحالات ضخمة.",
      "تحديث بلمان (Bellman Backup) هو عملية حساب قيمة حالة من قيم جيرانها الحالية مرة واحدة. تكرار التحديثات ينشر معلومة المكافأة من الهدف إلى الحالات الأبعد فالأبعد، كتموّج ينتشر في ماء. في مثال اليوم سلسلة خمس حالات وهدف في النهاية؛ راقب القيم ترتفع وتستقر نحو الحل الدقيق.",
    ],
    explanationEn: [
      "Bellman's idea is brilliant in simplicity: today's state value equals today's expected reward plus γ times tomorrow's expected state value. In formula: V(s) = Σ_a π(a|s) Σ_s' P(s'|s,a) [R + γ V(s')]. Value is defined via other states' values, a coupled equation system as large as the state count. Solving it means knowing every situation's value under a policy without simulating endless episodes.",
      "The optimality equation replaces the policy's action average with the best action: V*(s) = max_a Σ_s' P(s'|s,a)[R + γ V*(s')], and likewise Q*(s,a) = Σ_s' P [R + γ max_a' Q*(s',a')]. Whoever solves these owns the optimal policy. Every later algorithm solves or approximates them: dynamic programming iterates systematically when the model is known, Q-learning approximates from experience samples when it is not, DQN approximates with a neural network when states are huge.",
      "A Bellman backup computes one state's value from its neighbors' current values once. Repeating backups propagates reward information from the goal to ever farther states, like a ripple spreading in water. In today's example a five-state chain with a goal at the end; watch values rise and settle toward the exact solution.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تحديث بلمان على سلسلة خمس حالات",
          en: "From zero: Bellman backup on a five-state chain",
        },
        paragraphs: {
          ar: [
            "مثال سهل: حالات 0..4، الهدف 4 نهائي مكافأته عند الدخول +10، كل خطوة −1، γ=0.9، سياسة تتجه يمينًا دائمًا. نبدأ قيمًا صفرًا ونطبق تحديث بلمان مرارًا. لاحظ انتشار القيمة من جوار الهدف إلى البداية عبر التكرارات.",
            "احسب يدويًا قيمة الحالة 3: خطوة للهدف تعطي +10 فـV(3)=10. والحالة 2: ‏−1 + 0.9×10 = 8. قارن بالمخرجات بعد الاستقرار.",
          ],
          en: [
            "Easy example: states 0..4, goal 4 terminal paying +10 on entry, each step −1, γ=0.9, policy always right. Start values at zero and apply Bellman backups repeatedly. Watch value propagate from near the goal to the start across iterations.",
            "Hand-compute state 3: one step to goal gives +10, so V(3)=10. State 2: −1 + 0.9×10 = 8. Compare with output after settling.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحديثات بلمان تنشر قيمة الهدف عبر سلسلة حالات\nV = [0.0] * 5            # قيم الحالات 0..4، والهدف 4 نهائي\ngamma = 0.9\nfor sweep in range(1, 8):\n    new_V = V[:]\n    for s in range(4):   # سياسة: يمين دائمًا\n        reward = 10 if s + 1 == 4 else -1\n        new_V[s] = reward + gamma * V[s + 1]   # معادلة بلمان\n    V = new_V\n    print(f"sweep {sweep}: V = {[round(v, 2) for v in V]}")',
          explanation: {
            ar: "القيم تستقر عند [5.03, 6.7, 8, 10, 0] تقريبًا: كل حالة أبعد عن الهدف أقل قيمة بخصم وكلفة خطوة. هذا انتشار معلومة المكافأة عكسيًا عبر الزمن.",
            en: "Values settle near [5.03, 6.7, 8, 10, 0]: each state farther from goal is worth less by discount and step cost. This is reward information propagating backward through time.",
          },
          expectedOutput:
            "sweep 1: V = [-1.0, -1.0, -1.0, 10.0, 0.0]\nsweep 2: V = [-1.9, -1.9, 8.0, 10.0, 0.0]\nsweep 3: V = [-2.71, 6.2, 8.0, 10.0, 0.0]\nsweep 4: V = [4.58, 6.2, 8.0, 10.0, 0.0]\nsweep 5: V = [4.58, 6.2, 8.0, 10.0, 0.0]\nsweep 6: V = [4.58, 6.2, 8.0, 10.0, 0.0]\nsweep 7: V = [4.58, 6.2, 8.0, 10.0, 0.0]",
        },
      },
      {
        title: {
          ar: "تقييم سياسة أم أمثلية؟ معادلتان وهدفان",
          en: "Policy evaluation or optimality? Two equations, two goals",
        },
        paragraphs: {
          ar: [
            "معادلة التقييم تجيب: كم تساوي هذه السياسة؟ ومعادلة الأمثلية تجيب: ما أفضل سياسة ممكنة؟ الفرق رمز واحد: متوسط على أفعال السياسة مقابل max على الأفعال. لكن الفرق العملي هائل: الأولى تقيّم، والثانية تحسّن حتى الأمثل.",
            "مشروع الوحدة الأولى يبدأ هنا: اختر مشكلة من حياتك أو عملك ونمذجها MDP كاملًا: حالات وأفعال وانتقالات ومكافآت وخصم وحالة نهائية، واحسب عائد مسارين متنافسين وقارن. هذا المشروع بوابة الوحدة: لا تنتقل للخوارزميات قبل نمذجة سليمة.",
          ],
          en: [
            "The evaluation equation answers: how good is this policy? The optimality equation: what is the best possible policy? The difference is one symbol: average over policy actions versus max over actions. Practically it is huge: one evaluates, the other improves to optimal.",
            "Unit 1's project starts here: pick a problem from your life or work and model it as a complete MDP — states, actions, transitions, rewards, discount, terminal state — compute two competing paths' returns and compare. This project is the unit gate: no algorithms before sound modeling.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي معادلة بلمان تحتاج؟",
            en: "Decision: which Bellman equation do you need?",
          },
          headers: {
            ar: ["سؤالك", "المعادلة", "الخوارزمية لاحقًا"],
            en: ["Your question", "Equation", "Later algorithm"],
          },
          rows: [
            {
              cellsAr: [
                "كم تساوي سياستي الحالية؟",
                "تقييم سياسة (متوسط)",
                "برمجة ديناميكية / TD",
              ],
              cellsEn: [
                "How good is my current policy?",
                "Policy evaluation (average)",
                "Dynamic programming / TD",
              ],
            },
            {
              cellsAr: [
                "ما أفضل سياسة ممكنة؟",
                "أمثلية (max)",
                "تكرار قيمة / Q-learning",
              ],
              cellsEn: [
                "What is the best possible policy?",
                "Optimality (max)",
                "Value iteration / Q-learning",
              ],
            },
            {
              cellsAr: [
                "النموذج معروف والحالات قليلة",
                "أمثلية بحل تكراري",
                "تكرار القيمة",
              ],
              cellsEn: [
                "Model known, few states",
                "Optimality, iterative solve",
                "Value iteration",
              ],
            },
            {
              cellsAr: [
                "النموذج مجهول والتجربة متاحة",
                "أمثلية بعينات",
                "Q-learning / SARSA",
              ],
              cellsEn: [
                "Model unknown, experience available",
                "Optimality from samples",
                "Q-learning / SARSA",
              ],
            },
            {
              cellsAr: ["حالات ضخمة كصور", "أمثلية بتقريب دالي", "DQN"],
              cellsEn: [
                "Huge states like images",
                "Optimality with function approximation",
                "DQN",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مشروع وحدة 1: نمذجة وحساب عائدين متنافسين",
          en: "Unit 1 project: model and compute two competing returns",
        },
        paragraphs: {
          ar: [
            "نموذج صغير الحجم لمشروعك: وكيل توصيل يختار طريقًا قصيرًا مزدحمًا مكافآته متأخرة ومخاطرة، أو طويلًا آمنًا. نحسب عائد المسارين مخصومًا ونقرر بالأرقام لا بالانطباع. مشروعك الحقيقي أوسع: خمس حالات على الأقل، انتقال عشوائي واحد على الأقل، وفحص احتمالات آلي كما تعلمت.",
            "معايير إتمام المشروع: نموذج مكتوب صراحة، فحص مجموع احتمالات ناجح، عائدان محسوبان ومقارنة مبررة، وثغرة اختراق مكافأة واحدة مسدودة. احفظه؛ ستعيد حله بخوارزميات الوحدة الثانية وتقارن.",
          ],
          en: [
            "A miniature of your project: a delivery agent chooses a short congested route with delayed risky reward, or a long safe one. We compute both paths' discounted returns and decide by numbers, not impression. Your real project is wider: at least five states, at least one stochastic transition, and an automatic probability check as learned.",
            "Project completion criteria: explicitly written model, passing probability-sum check, two computed returns with justified comparison, and one closed reward-hacking loophole. Keep it; you will re-solve it with unit 2 algorithms and compare.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مشروع وحدة 1 صغير الحجم: طريقان متنافسان بعائد مخصوم\ndef ret(rewards, gamma=0.9):\n    return sum((gamma ** i) * r for i, r in enumerate(rewards))\nshort_risky = [-1, -1, 12]          # قصير: مكافأة كبيرة قريبة\nlong_safe   = [-1, -1, -1, -1, 14]  # طويل آمن: مكافأة أكبر أبعد\nprint("short risky return:", round(ret(short_risky), 2))\nprint("long safe return:  ", round(ret(long_safe), 2))\nprint("better:", "short" if ret(short_risky) > ret(long_safe) else "long")',
          explanation: {
            ar: "الخصم قد يقلب التفضيل: مكافأة أكبر أبعد قد تخسر أمام أصغر أقرب. قرارك يجب أن يذكر γ المستخدم لأن تغييره قد يغير الفائز.",
            en: "Discount can flip preference: a larger farther reward may lose to a smaller nearer one. Your decision must state γ used, since changing it may change the winner.",
          },
          expectedOutput:
            "short risky return: 7.82\nlong safe return:   5.75\nbetter: short",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بلمان هو الكورس كله في سطر",
            en: "Tip: Bellman is the whole course in one line",
          },
          body: {
            ar: "كل خوارزمية قادمة طريقة لحل معادلة بلمان أو تقريبها. حين تضيع في خوارزمية اسأل: أين تحديث بلمان فيها؟",
            en: "Every coming algorithm solves or approximates the Bellman equation. When lost in an algorithm ask: where is its Bellman backup?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان γ في التحديث",
          en: "Mistake: forgetting γ in the backup",
        },
        body: {
          ar: "بدون خصم تتضخم القيم في الحلقات الطويلة وتفقد معنى الأفق. كل تحديث بلمان يحمل γ صراحة.",
          en: "Without discount values inflate in long episodes and horizon meaning is lost. Every Bellman backup carries γ explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحديث قيمة حالة نهائية",
          en: "Mistake: updating a terminal state's value",
        },
        body: {
          ar: "الحالة النهائية قيمتها صفر بالتعريف؛ تحديثها يخترع مستقبلًا بعد انتهاء الحلقة.",
          en: "Terminal value is zero by definition; updating it invents a future after the episode ended.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين متوسط التقييم وmax الأمثلية",
          en: "Mistake: mixing evaluation average with optimality max",
        },
        body: {
          ar: "متوسط يقيم سياسة موجودة؛ max يبحث عن الأفضل. خلطهما يعطي أرقامًا لا تجيب أي سؤال.",
          en: "Average evaluates an existing policy; max searches for the best. Mixing them yields numbers answering neither question.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سلسلة أطول وخصم مختلف",
          en: "Exercise: longer chain, different discount",
        },
        prompt: {
          ar: "سلسلة 7 حالات هدفها الأخير +20 وخطوة −1 وγ=0.95. طبّق تحديثات بلمان حتى الاستقرار واطبع القيم.",
          en: "A 7-state chain, final goal +20, step −1, γ=0.95. Apply Bellman backups to settling and print values.",
        },
        requirements: {
          ar: ["قيم مستقرة مطبوعة.", "تحقق يدوي لقيمة جار الهدف."],
          en: [
            "Printed settled values.",
            "Hand-check the goal neighbor's value.",
          ],
        },
        hint: {
          ar: "جار الهدف قيمته 20 مباشرة.",
          en: "The goal neighbor's value is 20 directly.",
        },
        solution: {
          language: "python",
          code: '# تحديثات بلمان على سلسلة سبع حالات\nV = [0.0] * 7\ngamma = 0.95\nfor _ in range(30):\n    V = [(20 if s + 1 == 6 else -1) + gamma * V[s + 1] if s < 6 else 0.0\n         for s in range(7)]\nprint("V =", [round(v, 2) for v in V])',
          explanation: {
            ar: "القيم تتناقص كلما ابتعدنا عن الهدف بفعل الخصم وكلفة الخطوات، وتستقر بعد تكرارات كافية.",
            en: "Values decrease with distance from goal via discount and step costs, settling after enough iterations.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مشروع الوحدة — نموذجك الخاص",
          en: "Exercise: unit project — your own model",
        },
        prompt: {
          ar: "نمذج مشكلتك المختارة في كود: حالات وأفعال وانتقالات باحتمالات ومكافآت وγ، مع فحص مجموع احتمالات وعائد مسارين.",
          en: "Model your chosen problem in code: states, actions, probabilistic transitions, rewards, γ, with probability-sum check and two path returns.",
        },
        requirements: {
          ar: [
            "خمس حالات على الأقل وانتقال عشوائي واحد.",
            "فحص احتمالات وعائدان مقارنان.",
          ],
          en: [
            "At least five states and one stochastic transition.",
            "Probability check and two compared returns.",
          ],
        },
        hint: {
          ar: "ابدأ من قالب الحل وبدّل الأسماء والأرقام لمشكلتك.",
          en: "Start from the solution template and swap names and numbers for your problem.",
        },
        solution: {
          language: "python",
          code: '# قالب مشروع وحدة 1: نموذج صريح وفحص وعائدان\nmodel = {("home", "bus"): [(0.8, "office"), (0.2, "home")],\n         ("home", "walk"): [(1.0, "office")]}\nfor key, outcomes in model.items():\n    total = sum(p for p, _ in outcomes)\n    print(key, "prob sum:", total, "OK" if abs(total - 1) < 1e-9 else "ERROR")\ndef ret(rs, g=0.9):\n    return round(sum((g ** i) * r for i, r in enumerate(rs)), 2)\nprint("bus path return:", ret([-2, 10]))\nprint("walk path return:", ret([-1, -1, -1, 10]))',
          explanation: {
            ar: "قالب يجمع مكونات الوحدة: نموذج واحتمالات مفحوصة وعائد مخصوم يقارن قرارين.",
            en: "A template gathering the unit: model, checked probabilities, discounted return comparing two decisions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بلمان: قيمة اليوم = مكافأة اليوم + γ × قيمة الغد.",
      "معادلة التقييم بمتوسط، والأمثلية بـmax على الأفعال.",
      "تحديث بلمان ينشر معلومة المكافأة عكسيًا عبر الحالات.",
      "كل خوارزمية لاحقة حل أو تقريب لمعادلات بلمان.",
      "مشروع الوحدة: نمذجة سليمة قبل أي خوارزمية.",
    ],
    takeawaysEn: [
      "Bellman: today's value = today's reward + γ × tomorrow's value.",
      "Evaluation uses average; optimality uses max over actions.",
      "Bellman backups propagate reward information backward across states.",
      "Every later algorithm solves or approximates Bellman equations.",
      "Unit project: sound modeling before any algorithm.",
    ],
    glossary: [
      {
        term: "معادلة بلمان (Bellman Equation)",
        definition: {
          ar: "علاقة قيمة حالة بمكافأة وقيم حالات تالية.",
          en: "Relating a state's value to reward and successor values.",
        },
      },
      {
        term: "تحديث بلمان (Bellman Backup)",
        definition: {
          ar: "حساب قيمة حالة من قيم جيرانها مرة واحدة.",
          en: "Computing a state's value from neighbors once.",
        },
      },
      {
        term: "معادلة الأمثلية (Optimality Equation)",
        definition: {
          ar: "بلمان بـmax على الأفعال لأفضل سياسة.",
          en: "Bellman with max over actions for the best policy.",
        },
      },
      {
        term: "النموذج (Model)",
        definition: {
          ar: "معرفة الانتقالات والمكافآت صراحة.",
          en: "Explicit knowledge of transitions and rewards.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تحديث بلمان واحد\nV_next, reward, gamma = 10.0, -1, 0.9\nprint("V =", reward + gamma * V_next)',
    quiz: [
      {
        questionAr: "V(s) بمعادلة بلمان تساوي؟",
        questionEn: "V(s) by Bellman equals?",
        optionsAr: [
          "أكبر مكافأة في العالم — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "مكافأة متوقعة + γ × قيمة الحالة التالية المتوقعة",
          "عدد الحالات",
          "مكافأة فورية فقط",
        ],
        optionsEn: [
          "Largest reward in the world — in the simplified picture usually shown in a first teaching example",
          "Expected reward + γ × expected next-state value",
          "Number of states",
          "Immediate reward only",
        ],
        answer: 1,
        explanationAr: "قلب بلمان: اليوم زائد الغد مخصومًا.",
        explanationEn: "Bellman's heart: today plus discounted tomorrow.",
      },
      {
        questionAr: "الفرق بين معادلتي التقييم والأمثلية؟",
        questionEn: "Difference between evaluation and optimality equations?",
        optionsAr: [
          "عدد الحالات — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "الخصم",
          "متوسط أفعال السياسة مقابل max الأفعال",
          "لغة البرمجة",
        ],
        optionsEn: [
          "State count — as it may seem from a quick first look without careful checking",
          "Discount",
          "Policy-action average versus max over actions",
          "Programming language",
        ],
        answer: 2,
        explanationAr: "رمز واحد يفرق تقييم سياسة عن بحث عن الأفضل.",
        explanationEn:
          "One symbol separates evaluating a policy from seeking the best.",
      },
      {
        questionAr: "قيمة حالة نهائية؟",
        questionEn: "Terminal state value?",
        optionsAr: [
          "صفر بالتعريف",
          "γ",
          "10",
          "لا نهائية — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
        ],
        optionsEn: [
          "Zero by definition",
          "γ",
          "10",
          "Infinite — in the simple usual cases we typically start the explanation with",
        ],
        answer: 0,
        explanationAr: "لا مستقبل بعد النهاية فلا قيمة.",
        explanationEn: "No future after termination, so no value.",
      },
      {
        questionAr: "جار هدف مكافأته +10 وγ=0.9 وسياسة تدخله فورًا. قيمته؟",
        questionEn:
          "Goal neighbor paying +10, γ=0.9, policy enters immediately. Its value?",
        optionsAr: ["0.9", "10", "1", "9"],
        optionsEn: ["0.9", "10", "1", "9"],
        answer: 1,
        explanationAr: "المكافأة فورية في الخطوة الأولى فلا خصم عليها.",
        explanationEn: "Reward is immediate on the first step, undiscounted.",
      },
    ],
  },
];
