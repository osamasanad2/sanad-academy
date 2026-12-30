import type { CourseLesson } from "@/data/course-types";

/** Unit 2: tabular methods — DP, Monte Carlo, TD, SARSA, Q-learning. */
export const reinforcementLearningUnit2Lessons: CourseLesson[] = [
  {
    slug: "dynamic-programming-value-policy-iteration",
    titleAr: "البرمجة الديناميكية (Dynamic Programming): تكرار القيمة والسياسة",
    titleEn: "Dynamic Programming: Value Iteration and Policy Iteration",
    summaryAr:
      "حين النموذج معروف نحل معادلات بلمان بتكرار منهجي: تكرار القيمة (Value Iteration) يحدّث كل الحالات بـmax، وتكرار السياسة (Policy Iteration) يتناوب تقييمًا وتحسينًا. تنفذهما على شبكة منزلقة وتستخرج السياسة المثلى.",
    summaryEn:
      "When the model is known we solve Bellman equations by systematic iteration: value iteration updates all states with max; policy iteration alternates evaluation and improvement. Implement both on a slippery grid and extract the optimal policy.",
    duration: "85 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "وحدة 1 كاملة: MDP وعائد وبلمان.",
      "قواميس وقوائم Python وحلقات متداخلة.",
    ],
    prerequisitesEn: [
      "All of unit 1: MDP, return, Bellman.",
      "Python dicts, lists, nested loops.",
    ],
    objectivesAr: [
      "تنفيذ تكرار القيمة على شبكة 3×3 منزلقة حتى التقارب.",
      "تنفيذ تكرار السياسة: تقييم ثم تحسين متناوبين.",
      "استخراج سياسة جشعة من قيم مستقرة وعرضها أسهمًا.",
      "قياس التقارب بأكبر تغيير في مسحة (Sweep).",
      "تفسير حدود البرمجة الديناميكية: نموذج معروف وحالات معدودة.",
    ],
    objectivesEn: [
      "Implement value iteration on a slippery 3x3 grid to convergence.",
      "Implement policy iteration: alternating evaluation and improvement.",
      "Extract a greedy policy from settled values and display as arrows.",
      "Measure convergence by largest change per sweep.",
      "Explain DP limits: known model, enumerable states.",
    ],
    explanationAr: [
      "البرمجة الديناميكية (Dynamic Programming، واختصارها DP) هنا ليست مسألة خوارزميات عامة بل حل معادلات بلمان حين نعرف نموذج البيئة كاملًا: كل الانتقالات والمكافآت. تكرار القيمة (Value Iteration): ابدأ قيمًا صفرًا، وكرر مسحات تحدّث فيها كل حالة بمعادلة الأمثلية: أفضل فعل متوقعًا. القيم تتقارب نحو V* مضمونًا لأن كل مسحة انكماش (Contraction) بمعامل γ يقرب الحل.",
      "تكرار السياسة (Policy Iteration) طريق آخر: قيّم سياسة حالية بحل معادلة تقييمها تكراريًا، ثم حسّنها بجعلها جشعة نحو القيم، وكرر. كل تحسين لا يقلل جودة السياسة، وعدد السياسات محدود، فينتهي عند المثلى غالبًا بمسحات أقل لكن كل تقييم أثقل. عمليًا تكرار القيمة أبسط تنفيذًا وأشهر تعليمًا.",
      "حدود DP واضحة: تحتاج نموذجًا معروفًا وعدد حالات يمكن مسحه. شبكة 3×3 تسع حالات تافهة؛ شطرنج 10^43 حالة مستحيل، وصور كاميرا لا نهائية عمليًا. حين يغيب النموذج نتعلم من التجربة (الدروس التالية)، وحين تضخم الحالات نقرّب بدوال (الوحدة الثالثة). لكن DP يبقى المرجع الذهبي: سياسته المثلى على الشبكة الصغيرة هي الحقيقة التي نقارن بها كل متعلم لاحق.",
    ],
    explanationEn: [
      "Dynamic programming (DP) here is not general algorithms but solving Bellman equations when the environment model is fully known: all transitions and rewards. Value iteration: start values at zero, repeat sweeps updating each state by the optimality equation — best action in expectation. Values provably converge to V* because each sweep is a contraction by factor γ pulling toward the solution.",
      "Policy iteration is another route: evaluate a current policy by iterating its evaluation equation, then improve it greedily toward the values, repeat. Each improvement never worsens the policy, policies are finite, so it ends at optimal, usually in fewer sweeps but heavier evaluations. Practically value iteration is simpler to implement and more commonly taught.",
      "DP's limits are clear: known model and sweepable state count. A 3x3 grid's nine states are trivial; chess at 10^43 states is impossible, camera images practically infinite. Without a model we learn from experience (next lessons); with huge states we approximate with functions (unit three). But DP remains the gold reference: its optimal policy on the small grid is the truth against which every later learner is compared.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تكرار قيمة على شبكة منزلقة",
          en: "From zero: value iteration on a slippery grid",
        },
        paragraphs: {
          ar: [
            "مثالنا القياسي لبقية الكورس: شبكة 3×3، بداية (0,0)، هدف (2,2) مكافأته +10، خطوة −1، حفرة (1,1) مكافأتها −10 وتنهي الحلقة، انزلاق: الفعل المقصود 80% وانحراف عمودي 10% لكل جهة، γ=0.95. نكتب النموذج صراحة ثم نمسح القيم حتى يصغر أكبر تغيير عن عتبة.",
            "اقرأ خريطة القيم الناتجة: الخلايا قرب الهدف أعلى، وجوار الحفرة منخفض رغم قربه من الهدف لأن الانزلاق قد يسقط الوكيل فيها. السياسة المثلى ستوازن القرب والسلامة.",
          ],
          en: [
            "Our standard example for the rest of the course: 3x3 grid, start (0,0), goal (2,2) paying +10, step −1, pit (1,1) paying −10 and ending the episode, slip: intended action 80%, perpendicular deflection 10% each, γ=0.95. Write the model explicitly, sweep values until largest change falls below a threshold.",
            "Read the resulting value map: cells near goal are higher; the pit's neighborhood is low despite goal proximity because slipping may drop the agent in. The optimal policy balances closeness and safety.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تكرار القيمة على شبكة 3x3 منزلقة فيها حفرة\nGOAL, PIT, GAMMA = (2, 2), (1, 1), 0.95\nACTIONS = {"up": (-1,0), "down": (1,0), "left": (0,-1), "right": (0,1)}\nPERP = {"up": ["left","right"], "down": ["left","right"],\n        "left": ["up","down"], "right": ["up","down"]}\ndef outcomes(state, action):\n    result = []\n    for prob, act in [(0.8, action)] + [(0.1, p) for p in PERP[action]]:\n        dr, dc = ACTIONS[act]\n        nxt = (min(2,max(0,state[0]+dr)), min(2,max(0,state[1]+dc)))\n        reward = 10 if nxt == GOAL else -10 if nxt == PIT else -1\n        result.append((prob, nxt, reward))\n    return result\nV = {(r,c): 0.0 for r in range(3) for c in range(3)}\nfor sweep in range(200):\n    delta = 0\n    for state in V:\n        if state in (GOAL, PIT):\n            continue\n        best = max(sum(p * (rew + GAMMA * V[nxt]) for p, nxt, rew in outcomes(state, a))\n                   for a in ACTIONS)\n        delta = max(delta, abs(best - V[state]))\n        V[state] = best\n    if delta < 1e-6:\n        print(f"converged after {sweep+1} sweeps")\n        break\nfor r in range(3):\n    print(" ".join(f"{V[(r,c)]:6.2f}" for c in range(3)))',
          explanation: {
            ar: "خريطة القيم تظهر تدرجًا نحو الهدف وانخفاضًا حول الحفرة. هذه V* الدقيقة تقريبًا؛ أي وكيل متعلم لاحقًا يُقاس قربه منها.",
            en: "The value map shows a gradient toward goal and a dip around the pit. This is near-exact V*; every later learned agent is measured by closeness to it.",
          },
          expectedOutput:
            "converged after 15 sweeps\n  1.33   2.58   5.57\n  2.58   0.00   7.62\n  5.57   7.62   0.00",
        },
      },
      {
        title: {
          ar: "استخراج السياسة المثلى وعرضها أسهمًا",
          en: "Extracting the optimal policy as arrows",
        },
        paragraphs: {
          ar: [
            "من القيم المستقرة السياسة جشعة: في كل حالة اختر الفعل صاحب أكبر قيمة متوقعة. اعرضها أسهمًا واقرأها كخريطة قرارات: لاحظ تجنب المرور فوق الحفرة أو بجانبها حيث الانزلاق خطر، وتفضيل مسار أطول آمن أحيانًا.",
            "هذه السياسة مرجع ذهبي (Gold Reference) لبقية الكورس: حين يتعلم Q-learning من التجربة سنقارن سياسته بهذه الأسهم سهمًا سهمًا.",
          ],
          en: [
            "From settled values the policy is greedy: per state pick the action with largest expected value. Display as arrows and read as a decision map: notice avoiding passing over or beside the pit where slipping is dangerous, sometimes preferring a longer safe path.",
            "This policy is the gold reference for the rest of the course: when Q-learning learns from experience we compare its policy arrow by arrow with these.",
          ],
        },
        table: {
          title: {
            ar: "قرار: تكرار قيمة أم سياسة أم لا DP؟",
            en: "Decision: value iteration, policy iteration, or no DP?",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج معروف وحالات آلاف",
                "تكرار قيمة",
                "بسيط ومتقارب مضمونًا",
              ],
              cellsEn: [
                "Known model, thousands of states",
                "Value iteration",
                "Simple, guaranteed convergence",
              ],
            },
            {
              cellsAr: [
                "نموذج معروف وسياسة ابتدائية جيدة",
                "تكرار سياسة",
                "تحسينات قليلة تنهي العمل",
              ],
              cellsEn: [
                "Known model, good initial policy",
                "Policy iteration",
                "Few improvements finish the job",
              ],
            },
            {
              cellsAr: [
                "نموذج مجهول وتجربة متاحة",
                "لا DP: تعلم من تجربة",
                "DP يحتاج انتقالات صريحة",
              ],
              cellsEn: [
                "Unknown model, experience available",
                "No DP: learn from experience",
                "DP needs explicit transitions",
              ],
            },
            {
              cellsAr: ["حالات صور ضخمة", "لا DP: تقريب دالي", "المسح مستحيل"],
              cellsEn: [
                "Huge image states",
                "No DP: function approximation",
                "Sweeping is impossible",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تكرار السياسة: تقييم ثم تحسين",
          en: "Policy iteration: evaluate then improve",
        },
        paragraphs: {
          ar: [
            "نبدأ سياسة عشوائية موحدة، نقيّمها بمسحات تقييم، ثم نجعلها جشعة، ونكرر حتى تستقر السياسة. قارن عدد جولات التحسين بمسحات تكرار القيمة وسياسة النتيجة بالأسهم الذهبية: يجب أن تتطابقا في الأمثلية وإن اختلف الطريق.",
            "لاحظ أن تقييمًا تقريبيًا غير كامل يكفي غالبًا للتحسين الصحيح؛ هذه الملاحظة بذرة خوارزميات تجمع التقييم والتحسين بخطوات صغيرة متناوبة كما في TD وQ-learning.",
          ],
          en: [
            "Start with a uniform random policy, evaluate by evaluation sweeps, make it greedy, repeat until the policy stabilizes. Compare improvement rounds with value iteration sweeps and the resulting policy with the gold arrows: optimality must match though paths differ.",
            "Notice approximate incomplete evaluation usually suffices for correct improvement; this observation seeds algorithms interleaving small evaluation and improvement steps, as in TD and Q-learning.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تكرار السياسة: تقييم متناوب مع تحسين جشع (نفس الشبكة)\nGOAL, PIT, GAMMA = (2, 2), (1, 1), 0.95\nACTIONS = {"up": (-1,0), "down": (1,0), "left": (0,-1), "right": (0,1)}\nPERP = {"up": ["left","right"], "down": ["left","right"],\n        "left": ["up","down"], "right": ["up","down"]}\ndef outcomes(state, action):\n    out = []\n    for prob, act in [(0.8, action)] + [(0.1, p) for p in PERP[action]]:\n        dr, dc = ACTIONS[act]\n        nxt = (min(2,max(0,state[0]+dr)), min(2,max(0,state[1]+dc)))\n        rew = 10 if nxt == GOAL else -10 if nxt == PIT else -1\n        out.append((prob, nxt, rew))\n    return out\nstates = [(r,c) for r in range(3) for c in range(3) if (r,c) not in (GOAL,PIT)]\npolicy = {s: "right" for s in states}\nV = {s: 0.0 for s in states + [GOAL, PIT]}\nfor round_no in range(1, 20):\n    for _ in range(100):                      # تقييم السياسة الحالية\n        delta = 0\n        for s in states:\n            val = sum(p*(rew + GAMMA*V[n]) for p,n,rew in outcomes(s, policy[s]))\n            delta = max(delta, abs(val - V[s])); V[s] = val\n        if delta < 1e-8: break\n    changed = 0\n    for s in states:                          # تحسين جشع\n        best = max(ACTIONS, key=lambda a: sum(p*(rew+GAMMA*V[n]) for p,n,rew in outcomes(s,a)))\n        if best != policy[s]:\n            policy[s] = best; changed += 1\n    print(f"round {round_no}: policy changes = {changed}")\n    if changed == 0: break\narrows = {"up":"^","down":"v","left":"<","right":">"}\nfor r in range(3):\n    print(" ".join("G" if (r,c)==GOAL else "X" if (r,c)==PIT else arrows[policy[(r,c)]]\n                   for c in range(3)))',
          explanation: {
            ar: "السياسة تستقر بعد جولات قليلة وأسهمها هي المثلى. قارنها بسياسة تكرار القيمة: طريقان حسابيان وحقيقة واحدة.",
            en: "The policy stabilizes in few rounds and its arrows are optimal. Compare with value iteration's policy: two computational routes, one truth.",
          },
          expectedOutput:
            "round 1: policy changes = 4\nround 2: policy changes = 0\nv > v\nv X v\n> > G",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احفظ السياسة الذهبية مرجعًا",
            en: "Tip: keep the gold policy as reference",
          },
          body: {
            ar: "انسخ أسهم السياسة المثلى في ملاحظاتك؛ كل وكيل متعلم في بقية الكورس سيُقاس قربه منها.",
            en: "Copy the optimal policy arrows into your notes; every learned agent in the rest of the course is measured against them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إيقاف المسحات مبكرًا جدًا",
          en: "Mistake: stopping sweeps too early",
        },
        body: {
          ar: "قيم غير متقاربة تعطي سياسة شبه مثلى قد تخطئ عند الحفرة. راقب أكبر تغيير وعتبة صارمة.",
          en: "Unconverged values give a near-optimal policy that may err at the pit. Watch largest change with a strict threshold.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج انتقالات خاطئ الاحتمالات",
          en: "Mistake: wrong-probability transition model",
        },
        body: {
          ar: "DP أمثل لنموذجه لا للواقع؛ انزلاق 20% في الواقع و0% في النموذج يعني سياسة متهورة عند الحواف.",
          en: "DP is optimal for its model, not reality; 20% real slip versus 0% modeled means a reckless edge policy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محاولة DP على حالات ضخمة",
          en: "Mistake: attempting DP on huge state spaces",
        },
        body: {
          ar: "مسح ملايين الحالات كل مسحة غير عملي؛ انتقل للتجربة والتقريب الدالي كما في بقية الكورس.",
          en: "Sweeping millions of states per sweep is impractical; move to experience and function approximation as later.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شبكة بلا انزلاق",
          en: "Exercise: grid without slip",
        },
        prompt: {
          ar: "عدّل تكرار القيمة لانتقال حتمي 100% وقارن خريطة القيم والسياسة بالمنزلقة: أين اختلف القرار قرب الحفرة؟",
          en: "Modify value iteration to 100% deterministic transitions; compare value map and policy with the slippery one: where did decisions near the pit differ?",
        },
        requirements: {
          ar: ["خريطة قيم حتمية مطبوعة.", "مقارنة قرار قرب الحفرة بسطرين."],
          en: [
            "Printed deterministic value map.",
            "Two-line decision comparison near the pit.",
          ],
        },
        hint: {
          ar: "غيّر الاحتمالات إلى 1.0 للفعل المقصود وصفر لغيره.",
          en: "Set probabilities to 1.0 intended, zero otherwise.",
        },
        solution: {
          language: "python",
          code: '# تكرار قيمة حتمي: لا انزلاق\nGOAL, PIT, GAMMA = (2,2), (1,1), 0.95\nACTIONS = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\ndef step(state, action):\n    dr, dc = ACTIONS[action]\n    nxt = (min(2,max(0,state[0]+dr)), min(2,max(0,state[1]+dc)))\n    rew = 10 if nxt==GOAL else -10 if nxt==PIT else -1\n    return nxt, rew\nV = {(r,c):0.0 for r in range(3) for c in range(3)}\nfor _ in range(100):\n    for s in list(V):\n        if s in (GOAL,PIT): continue\n        V[s] = max(step(s,a)[1] + GAMMA*V[step(s,a)[0]] for a in ACTIONS)\nfor r in range(3):\n    print(" ".join(f"{V[(r,c)]:6.2f}" for c in range(3)))',
          explanation: {
            ar: "بلا انزلاق القيم أعلى والمرور بجانب الحفرة آمن تمامًا؛ العشوائية هي من فرضت الحذر.",
            en: "Without slip values are higher and passing beside the pit is fully safe; stochasticity imposed the caution.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أثر γ على السياسة",
          en: "Exercise: γ's effect on policy",
        },
        prompt: {
          ar: "شغّل تكرار القيمة المنزلق عند γ=0.5 و0.99 وقارن V(0,0) وفسّر فرق الصبر.",
          en: "Run slippery value iteration at γ=0.5 and 0.99; compare V(0,0) and explain the patience difference.",
        },
        requirements: {
          ar: ["قيمتا V(0,0) مطبوعتان.", "تفسير بسطرين."],
          en: ["Two printed V(0,0) values.", "Two-line explanation."],
        },
        hint: {
          ar: "أعد استخدام كود القسم الأول داخل دالة بمعامل γ.",
          en: "Wrap section one's code in a function taking γ.",
        },
        solution: {
          language: "python",
          code: '# أثر معامل الخصم على قيمة البداية\nGOAL, PIT = (2,2), (1,1)\nACTIONS = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\ndef value_iteration(gamma):\n    V = {(r,c):0.0 for r in range(3) for c in range(3)}\n    for _ in range(300):\n        for s in list(V):\n            if s in (GOAL,PIT): continue\n            best = -1e18\n            for a in ACTIONS:\n                total = 0\n                for p, act in [(0.8,a)] + [(0.1,x) for x in PERP[a]]:\n                    dr,dc = ACTIONS[act]\n                    nxt = (min(2,max(0,s[0]+dr)), min(2,max(0,s[1]+dc)))\n                    rew = 10 if nxt==GOAL else -10 if nxt==PIT else -1\n                    total += p * (rew + gamma * V[nxt])\n                best = max(best, total)\n            V[s] = best\n    return V[(0,0)]\nfor g in [0.5, 0.95, 0.99]:\n    print(f"gamma={g}: V(0,0)={value_iteration(g):.2f}")',
          explanation: {
            ar: "γ صغير يخصم الهدف البعيد بشدة فتنخفض قيمة البداية؛ γ كبير يجعل الوكيل صبورًا مستعدًا لمسار أطول آمن.",
            en: "Small γ heavily discounts the distant goal lowering start value; large γ makes a patient agent willing to take a longer safe path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DP يحل بلمان حين النموذج معروف والحالات معدودة.",
      "تكرار القيمة مسحات max تتقارب نحو V* مضمونًا.",
      "تكرار السياسة يتناوب تقييمًا وتحسينًا جشعًا.",
      "السياسة المثلى على الشبكة مرجع ذهبي لبقية الكورس.",
      "غياب النموذج أو ضخامة الحالات ينهيان DP.",
    ],
    takeawaysEn: [
      "DP solves Bellman when the model is known and states enumerable.",
      "Value iteration's max sweeps converge to V* guaranteed.",
      "Policy iteration alternates evaluation and greedy improvement.",
      "The grid's optimal policy is the gold reference for the course.",
      "Missing model or huge states end DP.",
    ],
    glossary: [
      {
        term: "البرمجة الديناميكية (Dynamic Programming)",
        definition: {
          ar: "حل بلمان بمسحات منهجية حين النموذج معروف.",
          en: "Solving Bellman by systematic sweeps with a known model.",
        },
      },
      {
        term: "تكرار القيمة (Value Iteration)",
        definition: {
          ar: "مسحات تحديث بمعادلة الأمثلية حتى التقارب.",
          en: "Update sweeps with the optimality equation to convergence.",
        },
      },
      {
        term: "تكرار السياسة (Policy Iteration)",
        definition: {
          ar: "تناوب تقييم سياسة وتحسينها جشعًا.",
          en: "Alternating policy evaluation and greedy improvement.",
        },
      },
      {
        term: "المسحة (Sweep)",
        definition: {
          ar: "تحديث كل الحالات مرة واحدة.",
          en: "Updating every state once.",
        },
      },
      {
        term: "الانكماش (Contraction)",
        definition: {
          ar: "خاصية تقريب كل مسحة الحل بمعامل γ.",
          en: "Each sweep pulling the solution closer by factor γ.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مسحة تكرار قيمة واحدة على سلسلة\nV = [0.0, 0.0, 0.0]\nfor s in range(2):\n    V[s] = (10 if s == 1 else -1) + 0.95 * V[s + 1]\nprint([round(v, 2) for v in V])",
    quiz: [
      {
        questionAr: "شرطا عمل البرمجة الديناميكية؟",
        questionEn: "DP's two working conditions?",
        optionsAr: [
          "مكافأة كبيرة",
          "نموذج معروف وحالات قابلة للمسح",
          "بيانات كثيرة وبطاقة رسوم",
          "سياسة عشوائية",
        ],
        optionsEn: [
          "Large reward",
          "Known model and sweepable states",
          "Much data and a GPU",
          "Random policy",
        ],
        answer: 1,
        explanationAr: "بلا انتقالات صريحة أو بحالات ضخمة لا مسح ممكنًا.",
        explanationEn:
          "Without explicit transitions or with huge states, no sweeping.",
      },
      {
        questionAr: "تكرار السياسة يتناوب بين؟",
        questionEn: "Policy iteration alternates between?",
        optionsAr: [
          "استكشاف واستغلال",
          "حفظ ونسيان",
          "تدريب واختبار",
          "تقييم سياسة وتحسينها جشعًا",
        ],
        optionsEn: [
          "Exploration and exploitation",
          "Memorizing and forgetting",
          "Training and testing",
          "Policy evaluation and greedy improvement",
        ],
        answer: 3,
        explanationAr: "قيّم ثم حسّن حتى تستقر السياسة.",
        explanationEn: "Evaluate then improve until the policy stabilizes.",
      },
      {
        questionAr: "لماذا قيمة جوار الحفرة منخفضة رغم قرب الهدف؟",
        questionEn:
          "Why is the pit neighborhood's value low despite goal proximity?",
        optionsAr: [
          "الانزلاق قد يسقط الوكيل في الحفرة بعقوبة −10",
          "لون الخلية — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "γ صغير",
          "الهدف بعيد",
        ],
        optionsEn: [
          "Slipping may drop the agent into the pit at −10",
          "Cell color — in the simple usual cases we typically start the explanation with",
          "Small γ",
          "Goal is far",
        ],
        answer: 0,
        explanationAr: "القيمة متوقعة على نتائج الانزلاق كلها لا المقصودة فقط.",
        explanationEn:
          "Value is expected over all slip outcomes, not only intended.",
      },
      {
        questionAr: "علامة تقارب تكرار القيمة عمليًا؟",
        questionEn: "Practical sign of value iteration convergence?",
        optionsAr: [
          "قيم موجبة",
          "أكبر تغيير في مسحة أصغر من عتبة صارمة",
          "سياسة عشوائية",
          "عدد مسحات كبير — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
        ],
        optionsEn: [
          "Positive values",
          "Largest sweep change below a strict threshold",
          "Random policy",
          "Many sweeps — by the common first impression among many beginners in the field",
        ],
        answer: 1,
        explanationAr: "تغير متناهي الصغر يعني الاستقرار قرب الحل.",
        explanationEn: "Vanishing change means settling near the solution.",
      },
    ],
  },
  {
    slug: "monte-carlo-methods-prediction-control",
    titleAr: "طرق مونت كارلو (Monte Carlo): التعلم من حلقات كاملة",
    titleEn: "Monte Carlo Methods: Learning from Complete Episodes",
    summaryAr:
      "بلا نموذج: شغّل حلقات كاملة بسياسة ما، ومتوسط العوائد المشاهدة بعد كل حالة تقدير لقيمتها. مونت كارلو للتنبؤ (Prediction) والتحكم (Control) مع استكشاف يضمن زيارة كل فعل.",
    summaryEn:
      "Without a model: run complete episodes under a policy; average observed returns after each state estimates its value. Monte Carlo prediction and control with exploration ensuring every action is visited.",
    duration: "80 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "دروس MDP والقيمة وبلمان والبرمجة الديناميكية.",
      "متوسط حسابي وتجربة عشوائية ببذرة.",
    ],
    prerequisitesEn: [
      "MDP, value, Bellman, and DP lessons.",
      "Arithmetic mean and seeded random trials.",
    ],
    objectivesAr: [
      "تنفيذ مونت كارلو للتنبؤ بتقدير V لسياسة ثابتة.",
      "التمييز بين الزيارة الأولى (First-Visit) وكل زيارة (Every-Visit).",
      "تنفيذ تحكم مونت كارلو بسياسة ε-ناعمة (ε-Soft).",
      "تفسير حاجة مونت كارلو لحلقات منتهية.",
      "مقارنة تقدير مونت كارلو بقيمة DP الذهبية.",
    ],
    objectivesEn: [
      "Implement Monte Carlo prediction estimating V for a fixed policy.",
      "Distinguish first-visit from every-visit updates.",
      "Implement Monte Carlo control with an ε-soft policy.",
      "Explain Monte Carlo's need for terminating episodes.",
      "Compare Monte Carlo estimates with DP's gold values.",
    ],
    explanationAr: [
      "حين يغيب النموذج لا نستطيع مسح الانتقالات، لكننا نستطيع التجربة: شغّل حلقة كاملة بسياستك، وسجّل العائد الفعلي بعد كل حالة زرتها، وكرر حلقات كثيرة وخذ المتوسط. هذا مونت كارلو (Monte Carlo): تقدير بالتوسيط على عينات كاملة، بلا نموذج وبلا افتراضات عن الانتقالات. الثمن: يجب انتظار نهاية الحلقة لمعرفة العائد، فلا يعمل في مهام لا نهائية بلا حلقات.",
      "للتنبؤ (Prediction) نقيّم سياسة ثابتة. للتحكم (Control) نقدّر Q ونحسّن السياسة جشعًا بالتناوب كتكرار سياسة لكن بعينات. مشكلة: سياسة جشعة قد لا تزور أفعالًا بديلة أبدًا فلا تعرف قيمتها؛ الحل سياسة ε-ناعمة (ε-Soft): كل فعل احتمال أدنى ε/|A| على الأقل، فيُستكشف كل شيء باستمرار مع تفضيل الأفضل.",
      "الزيارة الأولى (First-Visit) تحدّث الحالة عند أول ظهورها في الحلقة فقط، وكل زيارة (Every-Visit) عند كل ظهور؛ كلاهما يتقارب عمليًا والفروق دقيقة إحصائيًا. تقديرات مونت كارلو غير متحيزة لكنها عالية التباين (Variance) لأن عائد حلقة كاملة صاخب؛ حلقات كثيرة تروّض الضجيج ببطء. الدرس التالي TD يقلل التباين بتعلم خطوة بخطوة.",
    ],
    explanationEn: [
      "Without a model we cannot sweep transitions, but we can experience: run a complete episode under your policy, record actual return after each visited state, repeat many episodes and average. This is Monte Carlo: estimation by averaging complete samples, no model, no transition assumptions. The price: wait for episode end to know return, so it fails on endless non-episodic tasks.",
      "For prediction we evaluate a fixed policy. For control we estimate Q and improve the policy greedily in alternation, like policy iteration but from samples. Problem: a greedy policy may never visit alternative actions, never learning their values; solution is an ε-soft policy: every action keeps probability at least ε/|A|, so everything is explored continually while preferring the best.",
      "First-visit updates a state only at its first appearance in an episode; every-visit at each appearance; both converge practically with subtle statistical differences. Monte Carlo estimates are unbiased but high-variance because a full episode return is noisy; many episodes tame noise slowly. Next lesson's TD reduces variance by learning step by step.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مونت كارلو يقدّر قيمة البداية",
          en: "From zero: Monte Carlo estimates start value",
        },
        paragraphs: {
          ar: [
            "شبكتنا القياسية المنزلقة لكن الوكيل لا يعرف الانزلاق؛ يجرب فقط. سياسة ثابتة بسيطة تتجه للهدف متجنبة الحفرة قدر استطاعتها، ونشغّل ألفي حلقة ونتوسط عائد البداية. قارن الناتج بقيمة DP لسياسة مثلى: سياستنا اليدوية قريبة أو بعيدة؟",
            "لاحظ أننا لم نستخدم أي احتمال انتقال في التقدير؛ العينات وحدها حملت المعلومة. هذا جوهر التعلم بلا نموذج (Model-Free).",
          ],
          en: [
            "Our standard slippery grid, but the agent does not know the slip; it only experiences. A simple fixed policy heads to goal avoiding the pit as it can; run two thousand episodes and average start return. Compare with DP's optimal value: how close is our hand policy?",
            "Notice no transition probability was used in estimation; samples alone carried the information. That is the essence of model-free learning.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مونت كارلو للتنبؤ: متوسط عائد البداية عبر حلقات كاملة\nimport random\nGOAL, PIT, GAMMA = (2,2), (1,1), 0.95\nACTIONS = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\nPOLICY = {(0,0):"right",(0,1):"right",(0,2):"down",\n          (1,0):"down",(1,2):"down",(2,0):"right",(2,1):"right"}\ndef run_episode(rng):\n    pos, total, weight = (0,0), 0.0, 1.0\n    for _ in range(100):\n        act = POLICY[pos]\n        r = rng.random()\n        if r >= 0.8:\n            act = PERP[act][0] if r < 0.9 else PERP[act][1]\n        dr, dc = ACTIONS[act]\n        pos = (min(2,max(0,pos[0]+dr)), min(2,max(0,pos[1]+dc)))\n        rew = 10 if pos==GOAL else -10 if pos==PIT else -1\n        total += weight * rew; weight *= GAMMA\n        if pos in (GOAL, PIT):\n            break\n    return total\nrng = random.Random(42)\nreturns = [run_episode(rng) for _ in range(2000)]\nprint(f"episodes=2000  estimated V(start) = {sum(returns)/len(returns):.2f}")',
          explanation: {
            ar: "التقدير من عينات فقط يقترب من قيمة السياسة الحقيقية. زد الحلقات لعشرين ألفًا ولاحظ استقرار الرقم: التباين يتناقص ببطء مع الجذر التربيعي للعينات.",
            en: "The sample-only estimate approaches the policy's true value. Raise episodes to twenty thousand and watch the number stabilize: variance shrinks slowly with sample square root.",
          },
          expectedOutput: "episodes=2000  estimated V(start) = 1.51",
        },
      },
      {
        title: {
          ar: "تحكم مونت كارلو بسياسة ε-ناعمة",
          en: "Monte Carlo control with ε-soft policy",
        },
        paragraphs: {
          ar: [
            "نقدّر Q لكل حالة وفعل من عوائد الحلقات، وبعد كل حلقة نجعل السياسة ε-ناعمة حول أفضل فعل. الاستكشاف المضمون يزور كل الأفعال فيتعلم الوكيل أن المرور فوق الحفرة خطر دون أن يخبره أحد.",
            "الجدول يقارن مونت كارلو بـDP وTD القادم على محاور النموذج والحلقات والتباين، لتختار الأداة حسب مشكلتك لا حسب الشهرة.",
          ],
          en: [
            "Estimate Q per state-action from episode returns; after each episode make the policy ε-soft around the best action. Guaranteed exploration visits all actions, so the agent learns passing over the pit is dangerous with nobody telling it.",
            "The table compares Monte Carlo with DP and upcoming TD on model, episodes, and variance, so you choose tools by problem, not fame.",
          ],
        },
        table: {
          title: {
            ar: "قرار: DP أم مونت كارلو أم TD؟",
            en: "Decision: DP, Monte Carlo, or TD?",
          },
          headers: {
            ar: ["المعيار", "DP", "مونت كارلو", "TD"],
            en: ["Criterion", "DP", "Monte Carlo", "TD"],
          },
          rows: [
            {
              cellsAr: ["يحتاج نموذجًا؟", "نعم", "لا", "لا"],
              cellsEn: ["Needs model?", "Yes", "No", "No"],
            },
            {
              cellsAr: [
                "ينتظر نهاية الحلقة؟",
                "لا حلقات",
                "نعم",
                "لا، خطوة بخطوة",
              ],
              cellsEn: [
                "Waits for episode end?",
                "No episodes",
                "Yes",
                "No, step by step",
              ],
            },
            {
              cellsAr: ["مهام لا نهائية؟", "ممكن", "لا", "نعم"],
              cellsEn: ["Continuing tasks?", "Possible", "No", "Yes"],
            },
            {
              cellsAr: [
                "تباين التقدير",
                "صفر (حساب دقيق)",
                "عالٍ",
                "أقل من MC غالبًا",
              ],
              cellsEn: [
                "Estimate variance",
                "Zero (exact)",
                "High",
                "Usually below MC",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تنفيذ التحكم ومقارنة السياسة بالذهبية",
          en: "Implementing control and comparing with gold policy",
        },
        paragraphs: {
          ar: [
            "نشغّل تحكم مونت كارلو عشرين ألف حلقة بسياسة ε-ناعمة ε=0.1 وتحديث متوسط تدريجي لكل Q. ثم نعرض السياسة الجشعة المستخرجة أسهمًا ونقارنها بأسهم DP الذهبية من الدرس السابق.",
            "تطابق الأسهم أو قربها دليل أن التعلم من التجربة وحدها اكتشف ما حسبه النموذج. اختلاف سهم في خلية متقاربة القيم ليس فشلًا؛ قارن قيمة السياسة لا شكلها فقط.",
          ],
          en: [
            "Run Monte Carlo control for twenty thousand episodes with ε-soft policy ε=0.1 and incremental-average Q updates. Then display the extracted greedy policy as arrows and compare with last lesson's DP gold arrows.",
            "Matching or near-matching arrows prove experience alone discovered what the model computed. A differing arrow in a near-tie cell is not failure; compare policy value, not only shape.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحكم مونت كارلو بسياسة إبسيلون-ناعمة على الشبكة المنزلقة\nimport random\nGOAL, PIT, GAMMA, EPS = (2,2), (1,1), 0.95, 0.1\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\nrng = random.Random(1)\nQ = {(r,c,a): 0.0 for r in range(3) for c in range(3) for a in ACTIONS}\nN = {k: 0 for k in Q}\ndef choose(state):\n    if rng.random() < EPS:\n        return rng.choice(ACTIONS)\n    return max(ACTIONS, key=lambda a: Q[(state[0],state[1],a)])\nfor episode in range(20000):\n    pos, trajectory = (0,0), []\n    for _ in range(100):\n        act = choose(pos)\n        real = act\n        r = rng.random()\n        if r >= 0.8:\n            real = PERP[act][0] if r < 0.9 else PERP[act][1]\n        dr, dc = MOVES[real]\n        nxt = (min(2,max(0,pos[0]+dr)), min(2,max(0,pos[1]+dc)))\n        rew = 10 if nxt==GOAL else -10 if nxt==PIT else -1\n        trajectory.append((pos, act, rew))\n        pos = nxt\n        if pos in (GOAL, PIT):\n            break\n    G = 0.0\n    for state, act, rew in reversed(trajectory):\n        G = rew + GAMMA * G\n        key = (state[0], state[1], act)\n        N[key] += 1\n        Q[key] += (G - Q[key]) / N[key]     # متوسط تدريجي\narrows = {"up":"^","down":"v","left":"<","right":">"}\nfor r in range(3):\n    row = []\n    for c in range(3):\n        if (r,c)==GOAL: row.append("G")\n        elif (r,c)==PIT: row.append("X")\n        else: row.append(arrows[max(ACTIONS, key=lambda a: Q[(r,c,a)])])\n    print(" ".join(row))\nprint("Q(start,right)=", round(Q[(0,0,"right")],2),\n      " Q(start,down)=", round(Q[(0,0,"down")],2))',
          explanation: {
            ar: "الأسهم المستخرجة تقارب الذهبية؛ الوكيل تعلم تجنب الحفرة من سقوطه فيها مرارًا أثناء الاستكشاف. ثمن التعلم حلقات كثيرة وتباين عالٍ.",
            en: "Extracted arrows approach the gold ones; the agent learned pit avoidance by falling in repeatedly while exploring. Learning's price: many episodes and high variance.",
          },
          expectedOutput:
            "> > v\nv X v\n> > G\nQ(start,right)= 0.25  Q(start,down)= -0.28",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مونت كارلو يحتاج نهايات",
            en: "Warning: Monte Carlo needs endings",
          },
          body: {
            ar: "مهمة مستمرة بلا حلقات منتهية لا تعطي عائدًا كاملًا أبدًا. هناك TD أو طرق أخرى؛ لا تقطع الحلقات اعتباطيًا وتسميها مونت كارلو.",
            en: "A continuing task without terminating episodes never yields a complete return. Use TD or other methods there; do not chop episodes arbitrarily and call it Monte Carlo.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسة جشعة خالصة في التحكم",
          en: "Mistake: purely greedy policy in control",
        },
        body: {
          ar: "أفعال لا تُزار قيمها مجهولة للأبد. ε-ناعمة تضمن زيارة كل فعل باحتمال أدنى.",
          en: "Unvisited actions' values stay unknown forever. ε-soft guarantees every action a minimum visit probability.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حلقات قليلة واستنتاج كبير",
          en: "Mistake: few episodes, big conclusion",
        },
        body: {
          ar: "تباين مونت كارلو عالٍ؛ مئة حلقة قد تخدع. آلاف الحلقات وبذور متعددة قبل الحكم.",
          en: "Monte Carlo variance is high; a hundred episodes can deceive. Thousands of episodes and multiple seeds before judging.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحديث Q بعائد غير مخصوم سهوًا",
          en: "Mistake: updating Q with undiscounted return by oversight",
        },
        body: {
          ar: "نسيان γ في حساب G العكسي يغيّر المشكلة المحلولة صامتًا. راجع سطر العائد دائمًا.",
          en: "Forgetting γ in backward G computation silently changes the solved problem. Always review the return line.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: زيارة أولى مقابل كل زيارة",
          en: "Exercise: first-visit vs every-visit",
        },
        prompt: {
          ar: "حلقة زارت حالة s ثلاث مرات بعوائد لاحقة 5 و3 و1. احسب تحديث الزيارة الأولى وكل زيارة بمتوسط بسيط واشرح الفرق.",
          en: "An episode visited state s three times with subsequent returns 5, 3, 1. Compute first-visit and every-visit simple-average updates; explain the difference.",
        },
        requirements: {
          ar: ["رقمان مطبوعان.", "تعليل أيهما يستخدم بيانات أكثر."],
          en: ["Two printed numbers.", "Reason which uses more data."],
        },
        hint: {
          ar: "الأولى تأخذ 5 فقط؛ كل زيارة متوسط الثلاثة.",
          en: "First takes only 5; every-visit averages all three.",
        },
        solution: {
          language: "python",
          code: '# زيارة أولى مقابل كل زيارة لعوائد حالة واحدة\nreturns_after_visits = [5, 3, 1]\nfirst_visit = returns_after_visits[0]\nevery_visit = sum(returns_after_visits) / len(returns_after_visits)\nprint("first-visit estimate:", first_visit)\nprint("every-visit estimate:", every_visit)',
          explanation: {
            ar: "كل زيارة تستخدم بيانات أكثر لكن عوائدها مترابطة داخل الحلقة نفسها؛ كلاهما يتقارب مع حلقات كثيرة.",
            en: "Every-visit uses more data but its returns correlate within the episode; both converge over many episodes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أثر ε في التحكم",
          en: "Exercise: ε's effect in control",
        },
        prompt: {
          ar: "شغّل تحكم مونت كارلو عند ε=0.01 و0.3 لخمسة آلاف حلقة وقارن Q(البداية، يمين) وفسّر.",
          en: "Run Monte Carlo control at ε=0.01 and 0.3 for five thousand episodes; compare Q(start,right) and explain.",
        },
        requirements: {
          ar: ["قيمتان مقارنتان.", "تفسير استكشاف قليل مقابل كثير."],
          en: [
            "Two compared values.",
            "Explain too-little versus too-much exploration.",
          ],
        },
        hint: {
          ar: "عدّل ثابت EPS في كود القسم الثالث داخل دالة.",
          en: "Wrap section three's code in a function taking EPS.",
        },
        solution: {
          language: "python",
          code: '# أثر إبسيلون في تحكم مونت كارلو (نسخة مختصرة)\nimport random\nGOAL, PIT, GAMMA = (2,2), (1,1), 0.95\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\ndef control(eps, episodes=5000, seed=2):\n    rng = random.Random(seed)\n    Q = {(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\n    N = {k:0 for k in Q}\n    for _ in range(episodes):\n        pos, traj = (0,0), []\n        for _ in range(100):\n            act = rng.choice(ACTIONS) if rng.random() < eps else \\\n                max(ACTIONS, key=lambda a: Q[(pos[0],pos[1],a)])\n            real = act; r = rng.random()\n            if r >= 0.8: real = PERP[act][0] if r < 0.9 else PERP[act][1]\n            dr,dc = MOVES[real]\n            nxt = (min(2,max(0,pos[0]+dr)), min(2,max(0,pos[1]+dc)))\n            rew = 10 if nxt==GOAL else -10 if nxt==PIT else -1\n            traj.append((pos,act,rew)); pos = nxt\n            if pos in (GOAL,PIT): break\n        G = 0.0\n        for s,a,rew in reversed(traj):\n            G = rew + GAMMA*G\n            k = (s[0],s[1],a); N[k] += 1; Q[k] += (G-Q[k])/N[k]\n    return Q[(0,0,"right")]\nfor eps in [0.01, 0.1, 0.3]:\n    print(f"eps={eps}: Q(start,right)={control(eps):.2f}")',
          explanation: {
            ar: "ε صغير قد لا يكتشف أفعالًا جيدة؛ ε كبير يلوث البيانات بسلوك عشوائي فينخفض تقدير السياسة المتعلمة.",
            en: "Small ε may miss good actions; large ε pollutes data with random behavior lowering the learned policy's estimate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مونت كارلو: متوسط عوائد حلقات كاملة بلا نموذج.",
      "يحتاج حلقات منتهية وينتظر نهايتها للتعلم.",
      "تحكم MC بسياسة ε-ناعمة يضمن استكشاف كل فعل.",
      "تقديراته غير متحيزة لكن عالية التباين.",
      "سياسته المتعلمة تقارب الذهبية من DP بالتجربة وحدها.",
    ],
    takeawaysEn: [
      "Monte Carlo: average complete-episode returns, model-free.",
      "Needs terminating episodes and waits for their end to learn.",
      "MC control with ε-soft policy guarantees exploring every action.",
      "Its estimates are unbiased but high-variance.",
      "Its learned policy approaches DP gold by experience alone.",
    ],
    glossary: [
      {
        term: "مونت كارلو (Monte Carlo)",
        definition: {
          ar: "تقدير بتوسيط عوائد عينات حلقات كاملة.",
          en: "Estimation by averaging complete-episode sample returns.",
        },
      },
      {
        term: "التنبؤ (Prediction)",
        definition: {
          ar: "تقييم سياسة ثابتة دون تحسينها.",
          en: "Evaluating a fixed policy without improving it.",
        },
      },
      {
        term: "التحكم (Control)",
        definition: {
          ar: "تقدير قيم وتحسين سياسة بالتناوب.",
          en: "Estimating values and improving policy in alternation.",
        },
      },
      {
        term: "سياسة ε-ناعمة (ε-Soft Policy)",
        definition: {
          ar: "كل فعل احتمال أدنى موجب للاستكشاف.",
          en: "Every action keeps a positive minimum exploration probability.",
        },
      },
      {
        term: "التباين (Variance)",
        definition: {
          ar: "تذبذب التقدير حول قيمته الحقيقية.",
          en: "Estimate fluctuation around its true value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مونت كارلو في سطرين: متوسط عوائد مشاهدة\nreturns = [7, -3, 7, 5, -13, 7]\nprint("estimated V =", sum(returns) / len(returns))',
    quiz: [
      {
        questionAr: "شرط أساسي لمونت كارلو؟",
        questionEn: "Monte Carlo's essential condition?",
        optionsAr: [
          "نموذج معروف — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "حلقات تنتهي فيُعرف عائدها الكامل",
          "حالات صور",
          "مكافأة صفر",
        ],
        optionsEn: [
          "Known model — in the simplified picture usually shown in a first teaching example",
          "Episodes terminate so full return is known",
          "Image states",
          "Zero reward",
        ],
        answer: 1,
        explanationAr: "بلا نهاية لا عائد كاملًا للتوسيط.",
        explanationEn:
          "Without an ending there is no complete return to average.",
      },
      {
        questionAr: "لماذا سياسة ε-ناعمة في التحكم؟",
        questionEn: "Why ε-soft policy in control?",
        optionsAr: [
          "لحذف الحفرة",
          "لزيادة الخصم",
          "لتسريع الكود — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "لضمان زيارة كل فعل ومعرفة قيمته",
        ],
        optionsEn: [
          "To remove the pit",
          "To raise discount",
          "To speed code — as it may seem from a quick first look without careful checking",
          "To guarantee visiting every action and learning its value",
        ],
        answer: 3,
        explanationAr: "فعل لا يُزار قيمته مجهولة للأبد.",
        explanationEn: "An unvisited action's value stays unknown forever.",
      },
      {
        questionAr: "عيب مونت كارلو الرئيس مقابل TD؟",
        questionEn: "Monte Carlo's main drawback versus TD?",
        optionsAr: [
          "تباين عالٍ وانتظار نهاية الحلقة",
          "لا يتعلم أبدًا — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "يحتاج صورًا",
          "يحتاج نموذجًا",
        ],
        optionsEn: [
          "High variance and waiting for episode end",
          "Never learns — in the simple usual cases we typically start the explanation with",
          "Needs images",
          "Needs a model",
        ],
        answer: 0,
        explanationAr: "عائد حلقة كاملة صاخب ومتأخر.",
        explanationEn: "A full episode return is noisy and delayed.",
      },
      {
        questionAr: "تقدير MC بعد حلقات كثيرة جدًا؟",
        questionEn: "MC estimate after very many episodes?",
        optionsAr: [
          "يتحول نموذجًا",
          "يقترب من قيمة السياسة الحقيقية",
          "يصير صفرًا",
          "يبتعد عن الحقيقة — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
        ],
        optionsEn: [
          "Becomes a model",
          "Approaches the policy's true value",
          "Becomes zero",
          "Moves away from truth — by the common first impression among many beginners in the field",
        ],
        answer: 1,
        explanationAr: "قانون الأعداد الكبيرة: المتوسط يقترب من التوقع.",
        explanationEn:
          "Law of large numbers: the average approaches expectation.",
      },
    ],
  },
  {
    slug: "temporal-difference-td-learning",
    titleAr: "التعلم بالفرق الزمني (Temporal Difference): تحديث كل خطوة",
    titleEn: "Temporal Difference Learning: Updating Every Step",
    summaryAr:
      "TD يجمع مونت كارلو وDP: يتعلم من التجربة خطوة بخطوة دون انتظار نهاية الحلقة، مستخدمًا تقديره الحالي للحالة التالية هدفًا مؤقتًا. خطأ TD ومعدل التعلم α قلب الخوارزمية.",
    summaryEn:
      "TD combines Monte Carlo and DP: learns from experience step by step without waiting for episode end, using its current next-state estimate as a provisional target. TD error and learning rate α are its heart.",
    duration: "80 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: ["دروس مونت كارلو وبلمان والقيمة.", "متوسط متحرك بسيط."],
    prerequisitesEn: [
      "Monte Carlo, Bellman, and value lessons.",
      "Simple moving average.",
    ],
    objectivesAr: [
      "كتابة تحديث TD(0) وشرح خطأ TD (TD Error).",
      "تنفيذ TD لتقييم سياسة على الشبكة المنزلقة.",
      "ضبط معدل التعلم α وتفسير أثره في الاستقرار.",
      "مقارنة TD بمونت كارلو تباينًا وتحيزًا وسرعة.",
      "شرح التمهيد (Bootstrapping): التعلم من تقدير.",
    ],
    objectivesEn: [
      "Write the TD(0) update and explain TD error.",
      "Implement TD policy evaluation on the slippery grid.",
      "Tune learning rate α and explain its stability effect.",
      "Compare TD with Monte Carlo on variance, bias, speed.",
      "Explain bootstrapping: learning from an estimate.",
    ],
    explanationAr: [
      "مونت كارلو ينتظر نهاية الحلقة؛ التعلم بالفرق الزمني (Temporal Difference، واختصاره TD) يحدّث بعد كل خطوة: قيمة الحالة الحالية تتحرك نحو هدف مؤقت = مكافأة الخطوة + γ × قيمة الحالة التالية الحالية التقدير. الفرق بين الهدف والتقدير الحالي خطأ TD (TD Error) δ، والتحديث: V(s) += α × δ حيث α معدل التعلم (Learning Rate) بين صفر وواحد.",
      "استخدام تقدير لبناء هدف تقدير آخر يسمى التمهيد (Bootstrapping) كما في DP، لكن من عينات تجربة كما في مونت كارلو. النتيجة: تعلم فوري أثناء الحلقة، وعمل في مهام مستمرة بلا نهايات، وتباين أقل لأن الهدف خطوة واحدة لا عائد حلقة صاخب. الثمن تحيز مؤقت: التقديرات الأولية الخاطئة تلوث الأهداف حتى تتصحح تدريجيًا.",
      "معدل التعلم α يوازن: كبير يعني تعلمًا سريعًا متذبذبًا يطارد الضجيج، وصغير يعني استقرارًا بطيئًا. في بيئات ثابتة يُنقَص α مع الزمن؛ في بيئات متغيرة يُبقى ثابتًا صغيرًا ليتتبع التغير. كل خوارزمية لاحقة في الكورس — SARSA وQ-learning وDQN — تحديث TD بصور مختلفة، فأتقن هذه المعادلة الصغيرة.",
    ],
    explanationEn: [
      "Monte Carlo waits for episode end; temporal difference (TD) updates after every step: current state's value moves toward a provisional target = step reward + γ × current estimate of next state's value. The gap between target and current estimate is TD error δ, and the update: V(s) += α × δ, where α is the learning rate between zero and one.",
      "Using an estimate to build another estimate's target is bootstrapping, as in DP, but from experience samples, as in Monte Carlo. Result: immediate learning during the episode, works on continuing tasks without endings, lower variance because the target is one step not a noisy full return. Price: temporary bias — wrong initial estimates pollute targets until gradually corrected.",
      "Learning rate α balances: large means fast jittery learning chasing noise; small means slow stability. In stationary environments α decays over time; in changing ones a small constant α tracks change. Every later algorithm — SARSA, Q-learning, DQN — is a TD update in varied form, so master this small equation.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تحديث TD واحد بالأرقام",
          en: "From zero: one TD update in numbers",
        },
        paragraphs: {
          ar: [
            "مثال سهل: V(s)=2، مكافأة −1، V(s')=6، γ=0.95، α=0.1. الهدف = −1 + 0.95×6 = 4.7. خطأ TD = 4.7 − 2 = 2.7. التحديث: V(s) = 2 + 0.1×2.7 = 2.27. التقدير تحرك عُشر الطريق نحو الهدف؛ تكرار الخطوات يقربه من الحقيقة.",
            "غيّر α إلى 1 ثم 0.01 وشغّل: الأول يقفز للهدف كاملًا مطاردًا ضجيج خطوة واحدة، والثاني يزحف ببطء شديد.",
          ],
          en: [
            "Easy example: V(s)=2, reward −1, V(s')=6, γ=0.95, α=0.1. Target = −1 + 0.95×6 = 4.7. TD error = 4.7 − 2 = 2.7. Update: V(s) = 2 + 0.1×2.7 = 2.27. The estimate moved a tenth toward target; repeated steps bring it near truth.",
            "Change α to 1 then 0.01 and rerun: the first jumps fully to target chasing one step's noise; the second crawls very slowly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحديث TD واحد خطوة بخطوة\nV_s, V_next, reward, gamma = 2.0, 6.0, -1, 0.95\nfor alpha in [0.01, 0.1, 0.5, 1.0]:\n    target = reward + gamma * V_next       # هدف مؤقت بالتمهيد\n    td_error = target - V_s                # مفاجأة الخطوة\n    print(f"alpha={alpha:.2f} target={target:.2f} "\n          f"td_error={td_error:.2f} new V={V_s + alpha*td_error:.3f}")',
          explanation: {
            ar: "α يتحكم بحجم الخطوة نحو الهدف فقط؛ الهدف وخطأ TD ثابتان. اختيار α قرار استقرار مقابل سرعة في كل خوارزمية TD.",
            en: "α controls only step size toward target; target and TD error are fixed. Choosing α is stability versus speed in every TD algorithm.",
          },
          expectedOutput:
            "alpha=0.01 target=4.70 td_error=2.70 new V=2.027\nalpha=0.10 target=4.70 td_error=2.70 new V=2.270\nalpha=0.50 target=4.70 td_error=2.70 new V=3.350\nalpha=1.00 target=4.70 td_error=2.70 new V=4.700",
        },
      },
      {
        title: {
          ar: "TD يقيم سياسة على الشبكة المنزلقة",
          en: "TD evaluates a policy on the slippery grid",
        },
        paragraphs: {
          ar: [
            "نفس سياسة مونت كارلو اليدوية لكن تحديثًا كل خطوة لا نهاية حلقة. بعد حلقات كافية قارن V(البداية) بتقدير مونت كارلو السابق وبقيمة DP: يجب أن تتقارب الأرقام الثلاثة لأنها تقدّر الشيء نفسه بطرق مختلفة.",
            "لاحظ أن التعلم يحدث أثناء الحلقة: لو توقفت التجربة منتصف حلقة لكان عندك تقدير محدّث، بينما مونت كارلو لا يملك شيئًا حتى النهاية.",
          ],
          en: [
            "Same hand policy as Monte Carlo but updating every step, not at episode end. After enough episodes compare V(start) with the earlier Monte Carlo estimate and DP value: the three numbers should converge, estimating the same thing by different routes.",
            "Notice learning happens during the episode: stop experience mid-episode and you hold an updated estimate, while Monte Carlo holds nothing until the end.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مونت كارلو أم TD؟",
            en: "Decision: Monte Carlo or TD?",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حلقات قصيرة منتهية وبيانات وفيرة",
                "مونت كارلو ممكن",
                "تباينه يُروَّض بالحلقات",
              ],
              cellsEn: [
                "Short terminating episodes, abundant data",
                "Monte Carlo viable",
                "Its variance tames with episodes",
              ],
            },
            {
              cellsAr: [
                "مهمة مستمرة بلا نهاية",
                "TD حتمًا",
                "لا عائد كاملًا أبدًا",
              ],
              cellsEn: [
                "Continuing endless task",
                "TD necessarily",
                "No complete return ever",
              ],
            },
            {
              cellsAr: ["تعلم أثناء التشغيل لحظيًا", "TD", "تحديث كل خطوة"],
              cellsEn: [
                "Real-time learning while running",
                "TD",
                "Update every step",
              ],
            },
            {
              cellsAr: [
                "تحيز تقدير أولي خطير",
                "مونت كارلو أأمن",
                "لا تمهيد من تقديرات خاطئة",
              ],
              cellsEn: [
                "Dangerous initial-estimate bias",
                "Monte Carlo safer",
                "No bootstrapping from wrong estimates",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تنفيذ TD ومقارنة α",
          en: "Implementing TD and comparing α",
        },
        paragraphs: {
          ar: [
            "نشغّل TD عند α=0.01 و0.1 و0.5 لنفس عدد الحلقات والبذرة ونقارن V(البداية). α المتوسط غالبًا الأقرب؛ الصغير لم يتعلم كفاية والكبير متذبذب. هذه التجربة الصغيرة تتكرر في كل ضبط معاملات لاحق.",
            "تذكّر أن TD هنا يقيّم سياسة ثابتة؛ الدرسان التاليان يجعلانه يتحكم: SARSA يحدّث Q بالفعل التالي الفعلي، وQ-learning بأفضل فعل تالٍ. الفرق سطر واحد وعواقبه عميقة.",
          ],
          en: [
            "Run TD at α=0.01, 0.1, 0.5 for equal episodes and seed; compare V(start). Medium α is usually closest; small under-learns, large jitters. This small experiment recurs in every later hyperparameter tuning.",
            "Remember TD here evaluates a fixed policy; next two lessons make it control: SARSA updates Q with the actual next action, Q-learning with the best next action. One line's difference, deep consequences.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# TD(0) لتقييم سياسة ثابتة عند معدلات تعلم مختلفة\nimport random\nGOAL, PIT, GAMMA = (2,2), (1,1), 0.95\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\nPOLICY = {(0,0):"right",(0,1):"right",(0,2):"down",\n          (1,0):"down",(1,2):"down",(2,0):"right",(2,1):"right"}\ndef td_evaluate(alpha, episodes=3000, seed=42):\n    rng = random.Random(seed)\n    V = {(r,c): 0.0 for r in range(3) for c in range(3)}\n    for _ in range(episodes):\n        pos = (0,0)\n        for _ in range(100):\n            act = POLICY[pos]; real = act; r = rng.random()\n            if r >= 0.8: real = PERP[act][0] if r < 0.9 else PERP[act][1]\n            dr,dc = MOVES[real]\n            nxt = (min(2,max(0,pos[0]+dr)), min(2,max(0,pos[1]+dc)))\n            rew = 10 if nxt==GOAL else -10 if nxt==PIT else -1\n            target = rew + GAMMA * (0 if nxt in (GOAL,PIT) else V[nxt])\n            V[pos] += alpha * (target - V[pos])   # تحديث TD كل خطوة\n            pos = nxt\n            if pos in (GOAL,PIT): break\n    return V[(0,0)]\nfor alpha in [0.01, 0.1, 0.5]:\n    print(f"alpha={alpha}: V(start)={td_evaluate(alpha):.2f}")',
          explanation: {
            ar: "قارن الأرقام بتقدير مونت كارلو من الدرس السابق؛ تقاربها يطمئن أن الطريقتين تقدران القيمة نفسها. α=0.1 توازن عملي شائع كنقطة بداية.",
            en: "Compare with last lesson's Monte Carlo estimate; their convergence reassures both estimate the same value. α=0.1 is a common practical starting balance.",
          },
          expectedOutput:
            "alpha=0.01: V(start)=0.85\nalpha=0.1: V(start)=0.78\nalpha=0.5: V(start)=0.53",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خطأ TD مقياس مفاجأة",
            en: "Tip: TD error measures surprise",
          },
          body: {
            ar: "خطأ TD كبير متكرر في حالة يعني نموذج قيمتك يخطئ هناك منهجيًا: افحص مكافآت تلك المنطقة وانتقالاتها.",
            en: "Repeated large TD error in a state means your value model errs there systematically: inspect that region's rewards and transitions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: α=1 مطاردة ضجيج",
          en: "Mistake: α=1 chasing noise",
        },
        body: {
          ar: "استبدال التقدير بهدف خطوة واحدة يجعل القيم تقفز مع كل انزلاق. α صغير يوسّط عبر تجارب كثيرة.",
          en: "Replacing the estimate with one step's target makes values jump with every slip. Small α averages over many experiences.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تمهيد من حالة نهائية بقيمة غير صفر",
          en: "Mistake: bootstrapping from a terminal state with nonzero value",
        },
        body: {
          ar: "هدف الخطوة الداخلة للنهاية مكافأتها فقط؛ إضافة γV(نهائية) تخترع مستقبلًا.",
          en: "The step into termination targets its reward only; adding γV(terminal) invents a future.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: α ثابت كبير في بيئة ثابتة للأبد",
          en: "Mistake: large constant α forever in a stationary environment",
        },
        body: {
          ar: "التقدير لا يستقر أبدًا. أنقص α تدريجيًا أو صغّره حتى يقبل التذبذب المتبقي.",
          en: "The estimate never settles. Decay α gradually or shrink it until residual jitter is acceptable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحديثات TD متسلسلة",
          en: "Exercise: sequential TD updates",
        },
        prompt: {
          ar: "سلسلة حالات قيمها صفر، مكافآت خطوات [-1,-1,10] نحو هدف، γ=0.95 وα=0.5. طبّق تحديث TD على كل حالة بترتيب الحلقة واطبع القيم.",
          en: "State chain with zero values, step rewards [-1,-1,10] toward goal, γ=0.95, α=0.5. Apply TD updates in episode order; print values.",
        },
        requirements: {
          ar: ["قيم بعد مرور واحد.", "ملاحظة: أي حالة تعلمت أكثر ولماذا؟"],
          en: [
            "Values after one pass.",
            "Note: which state learned most and why?",
          ],
        },
        hint: {
          ar: "الحالة الأخيرة هدفها 10 مباشرة؛ سابقاتها أهدافها تقديرات صفرية تقريبًا.",
          en: "The last state's target is 10 directly; predecessors' targets are near-zero estimates.",
        },
        solution: {
          language: "python",
          code: '# مرور TD واحد على سلسلة ثلاث حالات\nV = [0.0, 0.0, 0.0]\nrewards = [-1, -1, 10]\ngamma, alpha = 0.95, 0.5\nfor s in range(3):\n    v_next = V[s + 1] if s < 2 else 0.0\n    target = rewards[s] + gamma * v_next\n    V[s] += alpha * (target - V[s])\n    print(f"state {s}: target={target:.2f} V={V[s]:.2f}")',
          explanation: {
            ar: "الحالة الأخيرة تعلمت أكثر لأن هدفها مكافأة حقيقية؛ سابقاتها تنتظر انتشار القيمة عبر حلقات لاحقة.",
            en: "The last state learned most because its target is real reward; predecessors await value propagation over later episodes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: TD على مشي عشوائي",
          en: "Exercise: TD on a random walk",
        },
        prompt: {
          ar: "سلسلة 5 حالات، بداية الوسط، يمين/يسار عشوائي، نهاية يمنى +1 ويسرى 0، γ=1. قدّر القيم بـTD وقارن بالحقيقة النظرية [1/6..5/6].",
          en: "Five-state chain, start middle, random left/right, right end +1 left end 0, γ=1. Estimate values with TD; compare with theoretical truth [1/6..5/6].",
        },
        requirements: {
          ar: ["قيم مقدرة مطبوعة.", "مقارنة بالحقيقة النظرية."],
          en: [
            "Printed estimated values.",
            "Comparison with theoretical truth.",
          ],
        },
        hint: {
          ar: "قيمة حالة = احتمال بلوغ النهاية اليمنى منها.",
          en: "A state's value equals probability of reaching the right end from it.",
        },
        solution: {
          language: "python",
          code: '# TD على مشي عشوائي كلاسيكي\nimport random\nrng = random.Random(0)\nV = [0.5] * 7          # الحالات 0 و6 نهائيتان\nV[0], V[6] = 0.0, 0.0\nalpha = 0.1\nfor _ in range(5000):\n    pos = 3\n    while pos not in (0, 6):\n        nxt = pos + rng.choice([-1, 1])\n        reward = 1 if nxt == 6 else 0\n        target = reward + (V[nxt] if nxt not in (0, 6) else 0)\n        V[pos] += alpha * (target - V[pos])\n        pos = nxt\nprint("estimated:", [round(v, 2) for v in V[1:6]])\nprint("true     :", [round(i/6, 2) for i in range(1, 6)])',
          explanation: {
            ar: "التقديرات تقترب من احتمالات بلوغ النهاية اليمنى النظرية؛ TD تعلمها من خطوات مفردة بلا نموذج.",
            en: "Estimates approach theoretical right-end probabilities; TD learned them from single steps without a model.",
          },
        },
      },
    ],
    takeawaysAr: [
      "TD يحدّث كل خطوة نحو مكافأة + γ قيمة تالية مقدرة.",
      "خطأ TD مفاجأة الخطوة ومحرك التعلم.",
      "التمهيد: تعلم من تقدير كما DP لكن بعينات.",
      "يعمل في مهام مستمرة وبتباين أقل من مونت كارلو.",
      "α يوازن سرعة التعلم واستقراره.",
    ],
    takeawaysEn: [
      "TD updates each step toward reward + γ estimated next value.",
      "TD error is the step's surprise and learning's engine.",
      "Bootstrapping: learning from estimates as DP but from samples.",
      "Works on continuing tasks with lower variance than Monte Carlo.",
      "α balances learning speed and stability.",
    ],
    glossary: [
      {
        term: "الفرق الزمني (Temporal Difference)",
        definition: {
          ar: "تعلم خطوة بخطوة من فرق تقديرين متتاليين.",
          en: "Step-by-step learning from successive estimate differences.",
        },
      },
      {
        term: "خطأ TD (TD Error δ)",
        definition: {
          ar: "الهدف المؤقت ناقص التقدير الحالي.",
          en: "Provisional target minus current estimate.",
        },
      },
      {
        term: "معدل التعلم (Learning Rate α)",
        definition: {
          ar: "حجم خطوة التحديث نحو الهدف.",
          en: "Update step size toward the target.",
        },
      },
      {
        term: "التمهيد (Bootstrapping)",
        definition: {
          ar: "بناء هدف التعلم من تقدير حالي آخر.",
          en: "Building a learning target from another current estimate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تحديث TD في ثلاثة أسطر\nV, target, alpha = 2.0, 4.7, 0.1\nprint(V + alpha * (target - V))",
    quiz: [
      {
        questionAr: "هدف تحديث TD(0)؟",
        questionEn: "TD(0) update target?",
        optionsAr: [
          "مكافأة الخطوة + γ × قيمة الحالة التالية المقدرة",
          "عائد الحلقة الكامل — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "صفر",
          "أكبر مكافأة",
        ],
        optionsEn: [
          "Step reward + γ × estimated next-state value",
          "Full episode return — in the simplified picture usually shown in a first teaching example",
          "Zero",
          "Largest reward",
        ],
        answer: 0,
        explanationAr: "هدف خطوة واحدة بالتمهيد من تقدير تالٍ.",
        explanationEn: "A one-step target bootstrapped from the next estimate.",
      },
      {
        questionAr: "α كبير جدًا يؤدي غالبًا إلى؟",
        questionEn: "Excessively large α usually causes?",
        optionsAr: [
          "خصم أكبر",
          "تذبذب مطارد لضجيج الخطوات",
          "تعلم بلا بيانات",
          "استقرار تام",
        ],
        optionsEn: [
          "Larger discount",
          "Jitter chasing step noise",
          "Learning without data",
          "Perfect stability",
        ],
        answer: 1,
        explanationAr: "خطوات تحديث ضخمة تقفز مع كل عينة.",
        explanationEn: "Huge update steps jump with every sample.",
      },
      {
        questionAr: "ميزة TD على مونت كارلو؟",
        questionEn: "TD's advantage over Monte Carlo?",
        optionsAr: [
          "يحتاج نموذجًا",
          "يتعلم كل خطوة ويعمل بمهام مستمرة",
          "قيم دقيقة فورًا",
          "بلا معامل ضبط",
        ],
        optionsEn: [
          "Needs a model",
          "Learns each step and works on continuing tasks",
          "Exact values instantly",
          "No tuning parameter",
        ],
        answer: 1,
        explanationAr: "لا انتظار لنهاية حلقة قد لا تأتي.",
        explanationEn: "No waiting for an episode end that may never come.",
      },
      {
        questionAr: "خطأ TD صفر متكرر يعني؟",
        questionEn: "Repeated zero TD error means?",
        optionsAr: [
          "γ=0",
          "كود معطل",
          "تقديرات متسقة مع التجربة في تلك المنطقة",
          "مكافأة صفر",
        ],
        optionsEn: [
          "γ=0",
          "Broken code",
          "Estimates consistent with experience in that region",
          "Zero reward",
        ],
        answer: 2,
        explanationAr: "لا مفاجأة يعني النموذج يتنبأ جيدًا هناك.",
        explanationEn: "No surprise means the model predicts well there.",
      },
    ],
  },
  {
    slug: "sarsa-on-policy-control",
    titleAr: "سارسا (SARSA): تحكم TD داخل السياسة",
    titleEn: "SARSA: On-Policy TD Control",
    summaryAr:
      "SARSA يحدّث Q(s,a) نحو مكافأة + γ Q(s',a') حيث a' الفعل التالي الفعلي الذي ستختاره السياسة الاستكشافية نفسها. داخل السياسة (On-Policy) فيتعلم قيمة سلوكه الحقيقي بما فيه أخطاء الاستكشاف.",
    summaryEn:
      "SARSA updates Q(s,a) toward reward + γ Q(s',a') where a' is the actual next action the exploratory policy itself will choose. On-policy, it learns the value of its real behavior including exploration mistakes.",
    duration: "80 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: ["دروس TD وQ وε-الجشع.", "حلقات متداخلة وقواميس Q."],
    prerequisitesEn: [
      "TD, Q, and epsilon-greedy lessons.",
      "Nested loops and Q dictionaries.",
    ],
    objectivesAr: [
      "تنفيذ SARSA كاملًا على الشبكة المنزلقة.",
      "شرح داخل السياسة (On-Policy) وأثره في الحذر.",
      "جدولة ε وα عبر التدريب.",
      "قياس أداء السياسة المتعلمة بحلقات تقييم منفصلة.",
      "مقارنة سياسة SARSA بالذهبية وتفسير اختلافات الحذر.",
    ],
    objectivesEn: [
      "Implement full SARSA on the slippery grid.",
      "Explain on-policy learning and its effect on caution.",
      "Schedule ε and α across training.",
      "Measure learned policy performance with separate evaluation episodes.",
      "Compare SARSA's policy with gold and explain caution differences.",
    ],
    explanationAr: [
      "اسم SARSA من خماسية التحديث: حالة S، فعل A، مكافأة R، حالة تالية S'، فعل تالٍ A'. التحديث: Q(s,a) += α [R + γ Q(s',a') − Q(s,a)] حيث a' الفعل الذي اختارته السياسة فعلًا للخطوة التالية، بما فيه احتمال أن يكون استكشافيًا عشوائيًا. لهذا يسمى داخل السياسة (On-Policy): يقيم ويحسّن السياسة نفسها التي تولد البيانات، بأخطائها الاستكشافية محسوبة في القيمة.",
      "النتيجة سلوكية مهمة: قرب الحفرة، فعل استكشافي عشوائي قد يسقط الوكيل، فتنخفض Q للأفعال القريبة من الخطر ويتعلم SARSA مسارًا أكثر حذرًا مما تفرضه الأمثلية النظرية وحدها. هذا ليس عيبًا دائمًا: إن كان الاستكشاف سيستمر في التشغيل الحقيقي فالحذر المحسوب صواب.",
      "التدريب النموذجي: ε يبدأ مرتفعًا للاستكشاف ويتناقص، وα ثابت صغير أو متناقص. التقييم منفصل عن التدريب: بعد التعلم شغّل السياسة الجشعة بلا استكشاف على بذور جديدة وقس متوسط العائد؛ خلط التقييم بالتدريب يلوث القياس بسلوك الاستكشاف.",
    ],
    explanationEn: [
      "SARSA's name comes from its update quintuple: State, Action, Reward, next State, next Action. Update: Q(s,a) += α [R + γ Q(s',a') − Q(s,a)] where a' is the action the policy actually chose next, including possibly a random exploratory one. Hence on-policy: it evaluates and improves the same policy generating data, exploration mistakes counted in value.",
      "The behavioral consequence matters: near the pit, a random exploratory action may drop the agent, so Q of danger-adjacent actions falls and SARSA learns a more cautious path than theoretical optimality alone dictates. Not always a flaw: if exploration continues in real operation, calculated caution is correct.",
      "Typical training: ε starts high for exploration and decays; α small constant or decaying. Evaluation is separate from training: after learning, run the greedy policy without exploration on fresh seeds and measure mean return; mixing evaluation with training pollutes measurement with exploration behavior.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تحديث SARSA واحد",
          en: "From zero: one SARSA update",
        },
        paragraphs: {
          ar: [
            "مثال سهل بالأرقام: Q(s,a)=1، مكافأة −1، Q(s',a')=5 للفعل التالي الفعلي، γ=0.95، α=0.1. الهدف = −1 + 0.95×5 = 3.75، والتحديث إلى 1.275. لاحظ أن a' لو كان استكشافيًا رديئًا بقيمة 0 لكان الهدف −1 والتحديث نزولًا: SARSA يحاسب نفسه على استكشافه القادم.",
            "هذا الحساب الصغير هو الخوارزمية كلها؛ الباقي حلقات وجدولة وقياس.",
          ],
          en: [
            "Easy numeric example: Q(s,a)=1, reward −1, Q(s',a')=5 for the actual next action, γ=0.95, α=0.1. Target = −1 + 0.95×5 = 3.75, update to 1.275. Notice if a' were a poor exploratory action worth 0, target would be −1 and the update downward: SARSA charges itself for its coming exploration.",
            "This small calculation is the whole algorithm; the rest is loops, scheduling, and measurement.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحديث SARSA واحد: الهدف يستخدم الفعل التالي الفعلي\nQ_sa, reward, gamma, alpha = 1.0, -1, 0.95, 0.1\nfor label, Q_next in [("good next action", 5.0), ("exploratory bad action", 0.0)]:\n    target = reward + gamma * Q_next\n    print(f"{label:24s} target={target:+.2f} new Q={Q_sa + alpha*(target-Q_sa):.3f}")',
          explanation: {
            ar: "نفس الخطوة تحدّث صعودًا أو نزولًا حسب الفعل التالي الفعلي. هذا توقيع داخل السياسة الذي يميز SARSA عن Q-learning التالي.",
            en: "The same step updates up or down depending on the actual next action. This on-policy signature distinguishes SARSA from upcoming Q-learning.",
          },
          expectedOutput:
            "good next action         target=+3.75 new Q=1.275\nexploratory bad action   target=-1.00 new Q=0.800",
        },
      },
      {
        title: {
          ar: "داخل السياسة: حذر محسوب لا جبن",
          en: "On-policy: calculated caution, not cowardice",
        },
        paragraphs: {
          ar: [
            "وكيل SARSA قرب حفرة يعرف أن ε من أفعاله عشوائية؛ مسار ملاصق للحفرة قيمته عنده أقل لأن سقوطًا استكشافيًا محتمل. إن أوقفت الاستكشاف بعد التدريب فقد يكون حذره زائدًا عن الحاجة؛ إن استمر الاستكشاف في التشغيل فحذره أمثل فعلًا لسياسته الحقيقية.",
            "الجدول يرشد متى تختار داخل السياسة ومتى خارجها، وهو قرار الدرس التالي بعد تعلم Q-learning.",
          ],
          en: [
            "A SARSA agent near a pit knows ε of its actions are random; a pit-hugging path is worth less to it because an exploratory fall is possible. If exploration stops after training, its caution may exceed need; if exploration continues in operation, its caution is truly optimal for its real policy.",
            "The table guides when to choose on-policy versus off-policy, next lesson's decision after learning Q-learning.",
          ],
        },
        table: {
          title: {
            ar: "قرار: داخل السياسة أم خارجها؟",
            en: "Decision: on-policy or off-policy?",
          },
          headers: {
            ar: ["الموقف", "الميل", "لماذا"],
            en: ["Situation", "Lean", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "استكشاف مستمر أثناء التشغيل الحقيقي",
                "SARSA",
                "يحسب كلفة أخطاء الاستكشاف في القيمة",
              ],
              cellsEn: [
                "Exploration continues in real operation",
                "SARSA",
                "Counts exploration-mistake cost in value",
              ],
            },
            {
              cellsAr: [
                "تعلم من بيانات سلوك آخر أو سجل قديم",
                "خارج السياسة",
                "SARSA يفترض بيانات سياسته نفسها",
              ],
              cellsEn: [
                "Learning from another behavior or old logs",
                "Off-policy",
                "SARSA assumes its own policy's data",
              ],
            },
            {
              cellsAr: [
                "أمان أثناء التدريب نفسه مهم",
                "SARSA غالبًا",
                "حذر مدمج قرب المخاطر",
              ],
              cellsEn: [
                "Safety during training itself matters",
                "Usually SARSA",
                "Built-in caution near hazards",
              ],
            },
            {
              cellsAr: [
                "هدف سياسة جشعة مثلى نهائية",
                "Q-learning غالبًا",
                "يتعلم الأمثل مباشرة",
              ],
              cellsEn: [
                "Goal is a final optimal greedy policy",
                "Usually Q-learning",
                "Learns the optimum directly",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تدريب SARSA كامل وتقييم منفصل",
          en: "Full SARSA training and separate evaluation",
        },
        paragraphs: {
          ar: [
            "ندرب عشرة آلاف حلقة بـε متناقص من 0.3 إلى 0.01 وα=0.1، ثم نقيّم السياسة الجشعة على مئتي حلقة ببذور جديدة بلا استكشاف، ونعرض الأسهم. قارن متوسط عائد التقييم بسياسة DP الذهبية ولاحظ مسار الحذر.",
            "فصل التدريب عن التقييم منهجية لا تجميل: أرقام التدريب تشمل سقوط الاستكشاف فتقلل من جودة السياسة النهائية ظلمًا.",
          ],
          en: [
            "Train ten thousand episodes with ε decaying 0.3 to 0.01 and α=0.1, then evaluate the greedy policy on two hundred fresh-seed episodes without exploration, and display arrows. Compare evaluation mean return with DP gold policy and note the cautious path.",
            "Separating training from evaluation is methodology, not decoration: training numbers include exploration falls, unfairly understating final policy quality.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تدريب SARSA كامل على الشبكة المنزلقة ثم تقييم منفصل\nimport random\nGOAL, PIT, GAMMA, ALPHA = (2,2), (1,1), 0.95, 0.1\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\nrng = random.Random(7)\nQ = {(r,c,a): 0.0 for r in range(3) for c in range(3) for a in ACTIONS}\ndef choose(state, eps):\n    if rng.random() < eps:\n        return rng.choice(ACTIONS)\n    return max(ACTIONS, key=lambda a: Q[(state[0],state[1],a)])\ndef env_step(state, act):\n    real = act; r = rng.random()\n    if r >= 0.8: real = PERP[act][0] if r < 0.9 else PERP[act][1]\n    dr,dc = MOVES[real]\n    nxt = (min(2,max(0,state[0]+dr)), min(2,max(0,state[1]+dc)))\n    rew = 10 if nxt==GOAL else -10 if nxt==PIT else -1\n    return nxt, rew\nEPISODES = 10000\nfor ep in range(EPISODES):\n    eps = 0.3 + (0.01 - 0.3) * ep / EPISODES\n    pos, act = (0,0), choose((0,0), eps)\n    for _ in range(100):\n        nxt, rew = env_step(pos, act)\n        done = nxt in (GOAL, PIT)\n        nxt_act = choose(nxt, eps) if not done else None\n        target = rew if done else rew + GAMMA * Q[(nxt[0],nxt[1],nxt_act)]\n        key = (pos[0],pos[1],act)\n        Q[key] += ALPHA * (target - Q[key])       # تحديث SARSA\n        pos, act = nxt, nxt_act\n        if done: break\n# تقييم منفصل: سياسة جشعة بلا استكشاف وبذور جديدة\nrng = random.Random(999)\ntotals = []\nfor _ in range(200):\n    pos, total, weight = (0,0), 0.0, 1.0\n    for _ in range(100):\n        act = max(ACTIONS, key=lambda a: Q[(pos[0],pos[1],a)])\n        pos, rew = env_step(pos, act)\n        total += weight * rew; weight *= GAMMA\n        if pos in (GOAL,PIT): break\n    totals.append(total)\nprint(f"evaluation mean return = {sum(totals)/len(totals):.2f} over 200 episodes")\narrows = {"up":"^","down":"v","left":"<","right":">"}\nfor r in range(3):\n    print(" ".join("G" if (r,c)==GOAL else "X" if (r,c)==PIT else\n          arrows[max(ACTIONS, key=lambda a: Q[(r,c,a)])] for c in range(3)))',
          explanation: {
            ar: "متوسط عائد التقييم يقارن بالذهبية؛ الأسهم تظهر مسارًا يتجنب جوار الحفرة. التدريب بالاستكشاف والتقييم بدونه رقمان مختلفان لقصدين مختلفين.",
            en: "Evaluation mean return compares with gold; arrows show a path avoiding the pit's neighborhood. Training with exploration and evaluating without are two numbers for two purposes.",
          },
          expectedOutput:
            "evaluation mean return = 1.40 over 200 episodes\nv > v\nv X v\n> > G",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قيّم بلا استكشاف دائمًا",
            en: "Tip: always evaluate without exploration",
          },
          body: {
            ar: "سياسة نهائية تُقاس بسلوكها الجشع على بذور جديدة؛ أرقام التدريب الاستكشافية تظلمها وتضلل المقارنة.",
            en: "A final policy is measured by greedy behavior on fresh seeds; exploratory training numbers understate it and mislead comparison.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار a' جديد بعد التحديث لا قبله",
          en: "Mistake: choosing a' after the update, not before",
        },
        body: {
          ar: "SARSA يحتاج الفعل التالي الفعلي الذي سيُنفذ؛ إعادة اختياره تكسر خماسية S-A-R-S'-A' وتغير الخوارزمية.",
          en: "SARSA needs the actual next action to be executed; re-choosing it breaks the S-A-R-S'-A' quintuple and changes the algorithm.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ε ثابت مرتفع حتى النهاية",
          en: "Mistake: high fixed ε to the end",
        },
        body: {
          ar: "سياسة لا تنضج أبدًا وقيم ملوثة باستكشاف دائم. جدوِل تناقص ε نحو قيمة صغيرة.",
          en: "The policy never matures and values stay polluted by permanent exploration. Decay ε toward a small value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم أثناء التدريب الاستكشافي",
          en: "Mistake: evaluating during exploratory training",
        },
        body: {
          ar: "متوسط عائد التدريب يشمل سقوط الاستكشاف فيقلل جودة السياسة. قيّم جشعًا منفصلًا ببذور جديدة.",
          en: "Training return average includes exploration falls, understating policy quality. Evaluate greedily, separately, fresh seeds.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: SARSA بلا انزلاق",
          en: "Exercise: SARSA without slip",
        },
        prompt: {
          ar: "عدّل التدريب لانتقال حتمي وقارن الأسهم ومتوسط التقييم بالمنزلق: هل قلّ الحذر؟",
          en: "Modify training to deterministic transitions; compare arrows and evaluation mean with slippery: did caution decrease?",
        },
        requirements: {
          ar: ["أسهم ومتوسط تقييم حتمي.", "تفسير فرق الحذر."],
          en: [
            "Deterministic arrows and evaluation mean.",
            "Explain the caution difference.",
          ],
        },
        hint: {
          ar: "احذف الانزلاق من env_step بجعل الفعل المنفذ هو المقصود دائمًا.",
          en: "Remove slip in env_step by always executing the intended action.",
        },
        solution: {
          language: "python",
          code: '# SARSA حتمي مختصر: لا انزلاق\nimport random\nGOAL, PIT, GAMMA, ALPHA = (2,2), (1,1), 0.95, 0.1\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nrng = random.Random(7)\nQ = {(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\ndef choose(s, eps):\n    return rng.choice(ACTIONS) if rng.random() < eps else \\\n        max(ACTIONS, key=lambda a: Q[(s[0],s[1],a)])\nfor ep in range(5000):\n    eps = 0.3 + (0.01-0.3)*ep/5000\n    pos, act = (0,0), choose((0,0), eps)\n    for _ in range(100):\n        dr,dc = MOVES[act]\n        nxt = (min(2,max(0,pos[0]+dr)), min(2,max(0,pos[1]+dc)))\n        rew = 10 if nxt==GOAL else -10 if nxt==PIT else -1\n        done = nxt in (GOAL,PIT)\n        nxt_act = choose(nxt, eps) if not done else None\n        target = rew if done else rew + GAMMA*Q[(nxt[0],nxt[1],nxt_act)]\n        k = (pos[0],pos[1],act); Q[k] += ALPHA*(target-Q[k])\n        pos, act = nxt, nxt_act\n        if done: break\narrows = {"up":"^","down":"v","left":"<","right":">"}\nfor r in range(3):\n    print(" ".join("G" if (r,c)==GOAL else "X" if (r,c)==PIT else\n          arrows[max(ACTIONS, key=lambda a: Q[(r,c,a)])] for c in range(3)))',
          explanation: {
            ar: "بلا انزلاق يمر الوكيل بجانب الحفرة بلا خوف؛ الحذر السابق كان ثمن عشوائية البيئة واستكشافه معًا.",
            en: "Without slip the agent passes beside the pit fearlessly; earlier caution priced environment randomness plus its exploration.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أثر α في SARSA",
          en: "Exercise: α's effect in SARSA",
        },
        prompt: {
          ar: "درّب SARSA عند α=0.01 و0.5 وقارن متوسط تقييم السياسة الجشعة بعد التدريب.",
          en: "Train SARSA at α=0.01 and 0.5; compare greedy-policy evaluation means after training.",
        },
        requirements: {
          ar: ["متوسطا تقييم مقارنان.", "تفسير بطء مقابل تذبذب."],
          en: [
            "Two compared evaluation means.",
            "Explain slowness versus jitter.",
          ],
        },
        hint: {
          ar: "غلّف التدريب والتقييم في دالة بمعامل α وبذور ثابتة.",
          en: "Wrap training and evaluation in a function taking α with fixed seeds.",
        },
        solution: {
          language: "python",
          code: '# أثر معدل التعلم في SARSA (تدريب وتقييم منفصلان)\nimport random\nGOAL, PIT, GAMMA = (2,2), (1,1), 0.95\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\ndef train_eval(alpha, episodes=8000):\n    rng = random.Random(7)\n    Q = {(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\n    def choose(s, eps):\n        return rng.choice(ACTIONS) if rng.random() < eps else \\\n            max(ACTIONS, key=lambda a: Q[(s[0],s[1],a)])\n    def step(s, act):\n        real = act; r = rng.random()\n        if r >= 0.8: real = PERP[act][0] if r < 0.9 else PERP[act][1]\n        dr,dc = MOVES[real]\n        nxt = (min(2,max(0,s[0]+dr)), min(2,max(0,s[1]+dc)))\n        return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\n    for ep in range(episodes):\n        eps = 0.3 + (0.01-0.3)*ep/episodes\n        pos, act = (0,0), choose((0,0), eps)\n        for _ in range(100):\n            nxt, rew = step(pos, act)\n            done = nxt in (GOAL,PIT)\n            nxt_act = choose(nxt, eps) if not done else None\n            target = rew if done else rew + GAMMA*Q[(nxt[0],nxt[1],nxt_act)]\n            k=(pos[0],pos[1],act); Q[k] += alpha*(target-Q[k])\n            pos, act = nxt, nxt_act\n            if done: break\n    rng = random.Random(999)\n    totals=[]\n    for _ in range(200):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(100):\n            act=max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    return sum(totals)/len(totals)\nfor alpha in [0.01, 0.1, 0.5]:\n    print(f"alpha={alpha}: eval mean={train_eval(alpha):.2f}")',
          explanation: {
            ar: "α صغير يتعلم ببطء فيبقى ناقصًا؛ كبير يتذبذب مع الانزلاق؛ المتوسط توازن عملي غالبًا.",
            en: "Small α learns slowly staying incomplete; large jitters with slip; medium is usually the practical balance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SARSA يحدّث نحو Q الفعل التالي الفعلي لا الأفضل.",
      "داخل السياسة: يقيم سلوكه الاستكشافي الحقيقي.",
      "حذره قرب المخاطر محسوب من كلفة الاستكشاف.",
      "جدولة ε متناقصة تنضج السياسة تدريجيًا.",
      "التقييم جشع منفصل ببذور جديدة دائمًا.",
    ],
    takeawaysEn: [
      "SARSA updates toward actual next action's Q, not the best.",
      "On-policy: it evaluates its real exploratory behavior.",
      "Its hazard caution is calculated from exploration cost.",
      "Decaying ε matures the policy gradually.",
      "Evaluation is greedy, separate, fresh seeds always.",
    ],
    glossary: [
      {
        term: "سارسا (SARSA)",
        definition: {
          ar: "تحكم TD داخل السياسة بخماسية S-A-R-S'-A'.",
          en: "On-policy TD control with the S-A-R-S'-A' quintuple.",
        },
      },
      {
        term: "داخل السياسة (On-Policy)",
        definition: {
          ar: "تعلم قيمة السياسة نفسها المولدة للبيانات.",
          en: "Learning the value of the same policy generating data.",
        },
      },
      {
        term: "خارج السياسة (Off-Policy)",
        definition: {
          ar: "تعلم سياسة هدف مختلفة عن سياسة السلوك.",
          en: "Learning a target policy different from behavior policy.",
        },
      },
      {
        term: "سياسة السلوك (Behavior Policy)",
        definition: {
          ar: "السياسة التي تولد التجربة فعليًا.",
          en: "The policy actually generating experience.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# هدف SARSA يستخدم الفعل التالي الفعلي\nreward, gamma, Q_next_actual = -1, 0.95, 5.0\nprint("target =", reward + gamma * Q_next_actual)',
    quiz: [
      {
        questionAr: "هدف تحديث SARSA يستخدم؟",
        questionEn: "SARSA's update target uses?",
        optionsAr: [
          "لا فعل",
          "فعل عشوائي جديد — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "الفعل التالي الفعلي الذي اختارته السياسة",
          "أفضل فعل تالٍ",
        ],
        optionsEn: [
          "No action",
          "A fresh random action — in the simplified picture usually shown in a first teaching example",
          "Actual next action the policy chose",
          "Best next action",
        ],
        answer: 2,
        explanationAr: "خماسية SARSA تنتهي بالفعل التالي الفعلي A'.",
        explanationEn: "SARSA's quintuple ends with actual next action A'.",
      },
      {
        questionAr: "لماذا SARSA حذر قرب الحفرة؟",
        questionEn: "Why is SARSA cautious near the pit?",
        optionsAr: [
          "γ صفر",
          "خوف مبرمج",
          "الحفرة هدف — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "قيمته تحسب سقوط الاستكشاف العشوائي المحتمل",
        ],
        optionsEn: [
          "γ is zero",
          "Programmed fear",
          "The pit is the goal — as it may seem from a quick first look without careful checking",
          "Its value counts possible random-exploration falls",
        ],
        answer: 3,
        explanationAr: "داخل السياسة يعني كلفة أخطاء الاستكشاف داخل القيمة.",
        explanationEn: "On-policy means exploration-mistake cost inside value.",
      },
      {
        questionAr: "تقييم سياسة نهائية صحيح يكون؟",
        questionEn: "Correct final-policy evaluation is?",
        optionsAr: [
          "أثناء التدريب الاستكشافي — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "بحلقة واحدة",
          "جشعًا منفصلًا ببذور جديدة بلا استكشاف",
          "بأرقام التدريب",
        ],
        optionsEn: [
          "During exploratory training — in the simple usual cases we typically start the explanation with",
          "One episode",
          "Greedy, separate, fresh seeds, no exploration",
          "Training numbers",
        ],
        answer: 2,
        explanationAr: "فصل القياس عن سلوك التعلم شرط عدالة.",
        explanationEn:
          "Separating measurement from learning behavior is fairness.",
      },
      {
        questionAr: "SARSA يتعلم قيمة أي سياسة؟",
        questionEn: "SARSA learns which policy's value?",
        optionsAr: [
          "سياسته الاستكشافية نفسها",
          "لا سياسة",
          "سياسة خبير خارجي",
          "سياسة عشوائية خالصة دائمًا",
        ],
        optionsEn: [
          "Its own exploratory policy",
          "No policy",
          "An external expert's",
          "Always purely random — by the common first impression among many beginners in the field",
        ],
        answer: 0,
        explanationAr: "داخل السياسة: الهدف والسلوك واحد.",
        explanationEn: "On-policy: target and behavior are one.",
      },
    ],
  },
  {
    slug: "q-learning-off-policy-control",
    titleAr: "تعلم Q (Q-Learning): تحكم TD خارج السياسة",
    titleEn: "Q-Learning: Off-Policy TD Control",
    summaryAr:
      "Q-learning يحدّث نحو مكافأة + γ أكبر Q تالية، متعلمًا السياسة المثلى مباشرة مهما كان سلوك الاستكشاف. خارج السياسة (Off-Policy) فيتعلم من أي تجربة، وهو جدّ DQN المباشر.",
    summaryEn:
      "Q-learning updates toward reward + γ max next Q, learning the optimal policy directly whatever the exploration behavior. Off-policy, it learns from any experience, and is DQN's direct ancestor.",
    duration: "85 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "درس SARSA وداخل/خارج السياسة.",
      "جدول Q وε-الجشع وجدولة.",
    ],
    prerequisitesEn: [
      "SARSA and on/off-policy lesson.",
      "Q table, epsilon-greedy, scheduling.",
    ],
    objectivesAr: [
      "تنفيذ Q-learning كاملًا على الشبكة المنزلقة.",
      "شرح خارج السياسة وحرية سياسة السلوك.",
      "مقارنة SARSA وQ-learning سياسة وأداء على المشكلة نفسها.",
      "تفسير انحياز التعظيم (Maximization Bias) وعلاجه المبدئي.",
      "ربط Q-learning بـDQN في الوحدة التالية.",
    ],
    objectivesEn: [
      "Implement full Q-learning on the slippery grid.",
      "Explain off-policy learning and behavior-policy freedom.",
      "Compare SARSA and Q-learning policy and performance on the same problem.",
      "Explain maximization bias and its principled remedy.",
      "Connect Q-learning to DQN in the next unit.",
    ],
    explanationAr: [
      "Q-learning يغيّر سطرًا واحدًا عن SARSA: الهدف = R + γ max_a' Q(s',a') بدل Q الفعل التالي الفعلي. بهذا يتعلم Q* المثلى مباشرة مهما كانت سياسة السلوك الاستكشافية التي ولدت التجربة، ما دامت تزور كل حالة وفعل بما يكفي. هذا خارج السياسة (Off-Policy): سياسة هدف جشعة مثلى، وسياسة سلوك استكشافية، منفصلتان.",
      "حرية السلوك قوية عمليًا: التعلم من سجلات قديمة، أو من وكيل آخر، أو إعادة تشغيل تجارب مخزنة — وهي فكرة ذاكرة إعادة التشغيل (Replay Buffer) في DQN. لكن max على تقديرات صاخبة يسبب انحياز تعظيم (Maximization Bias): أكبر تقدير يميل للمبالغة لأن الضجيج الموجب يُختار. علاجه المبدئي Q-learning المزدوج (Double Q-Learning) بجدولين يفصلان الاختيار عن التقييم، وفكرته تعود في DQN المزدوج.",
      "على شبكتنا سياسة Q-learning أقرب لأسهم DP الذهبية من SARSA لأنها لا تحسب سقوط الاستكشاف في القيمة؛ مسارها قد يلاصق الحفرة أكثر. أيهما «أفضل» يعتمد: إن توقف الاستكشاف بعد التدريب فQ-learning أمثل؛ إن استمر أثناء التشغيل فحذر SARSA قد يكسب واقعيًا.",
    ],
    explanationEn: [
      "Q-learning changes one line from SARSA: target = R + γ max_a' Q(s',a') instead of actual next action's Q. Thus it learns optimal Q* directly whatever exploratory behavior generated experience, provided every state-action is visited enough. This is off-policy: a greedy optimal target policy and an exploratory behavior policy, separated.",
      "Behavior freedom is practically powerful: learning from old logs, another agent, or replaying stored experiences — the replay buffer idea in DQN. But max over noisy estimates causes maximization bias: the largest estimate tends to overestimate because positive noise gets selected. Its principled remedy is Double Q-learning with two tables separating selection from evaluation, an idea returning in Double DQN.",
      "On our grid Q-learning's policy is closer to DP gold arrows than SARSA's because it does not count exploration falls in value; its path may hug the pit more. Which is 'better' depends: if exploration stops after training Q-learning is optimal; if it continues during operation SARSA's caution may win in reality.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: سطر واحد يفرق عن SARSA",
          en: "From zero: one line differs from SARSA",
        },
        paragraphs: {
          ar: [
            "نفس أرقام درس SARSA: Q(s,a)=1، مكافأة −1، لكن الآن أكبر Q تالية =5 بينما الفعل الاستكشافي الفعلي قيمته 0. SARSA هدفه −1؛ Q-learning هدفه −1+0.95×5=3.75. نفس التجربة، درسان مختلفان: واحد يحاسب الاستكشاف وآخر يتجاهله نحو الأمثل.",
            "شغّل وقارن التحديثين جنبًا لجنب حتى يترسخ الفرق قبل الكود الكامل.",
          ],
          en: [
            "Same numbers as SARSA lesson: Q(s,a)=1, reward −1, but now max next Q =5 while the actual exploratory action is worth 0. SARSA target −1; Q-learning target −1+0.95×5=3.75. Same experience, different lessons: one charges exploration, the other ignores it toward optimal.",
            "Run and compare both updates side by side until the difference settles before full code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نفس التجربة: هدف SARSA مقابل هدف Q-learning\nQ_sa, reward, gamma, alpha = 1.0, -1, 0.95, 0.1\nQ_next_actual, Q_next_max = 0.0, 5.0\nfor name, q_next in [("SARSA (actual)", Q_next_actual),\n                     ("Q-learning (max)", Q_next_max)]:\n    target = reward + gamma * q_next\n    print(f"{name:18s} target={target:+.2f} new Q={Q_sa + alpha*(target-Q_sa):.3f}")',
          explanation: {
            ar: "الفرق كله في Q التالية المستخدمة: فعلية مقابل قصوى. من هذا السطر تتفرع عائلتا داخل وخارج السياسة في التعلم المعزز كله.",
            en: "The whole difference is which next Q is used: actual versus maximum. From this line branch the on- and off-policy families of all RL.",
          },
          expectedOutput:
            "SARSA (actual)     target=-1.00 new Q=0.800\nQ-learning (max)   target=+3.75 new Q=1.275",
        },
      },
      {
        title: {
          ar: "انحياز التعظيم: max على ضجيج يبالغ",
          en: "Maximization bias: max over noise overestimates",
        },
        paragraphs: {
          ar: [
            "تقديرات Q صاخبة مبكرًا؛ اختيار أكبرها يختار غالبًا من بالغ الضجيج في تقديره صعودًا، فتتضخم القيم ويطارد الوكيل أوهامًا. محاكاة صغيرة: أفعال قيمتها الحقيقية صفر وتقديراتها ضجيج؛ أكبر تقدير موجب غالبًا رغم أن الحقيقة صفر.",
            "العلاج بجدولين: جدول يختار أفضل فعل وآخر يقيّمه، فينكسر ارتباط الضجيج. الفكرة نفسها في Double DQN لاحقًا.",
          ],
          en: [
            "Early Q estimates are noisy; picking their maximum often picks whoever noise inflated upward, so values swell and the agent chases illusions. Small simulation: actions truly worth zero with noisy estimates; the largest estimate is usually positive though truth is zero.",
            "Remedy with two tables: one selects the best action, another evaluates it, breaking noise correlation. Same idea later in Double DQN.",
          ],
        },
        table: {
          title: {
            ar: "قرار: SARSA أم Q-learning؟",
            en: "Decision: SARSA or Q-learning?",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "استكشاف يستمر في التشغيل",
                "SARSA",
                "حذر محسوب في القيمة",
              ],
              cellsEn: [
                "Exploration continues in operation",
                "SARSA",
                "Calculated caution in value",
              ],
            },
            {
              cellsAr: [
                "تعلم من سجلات أو وكيل آخر",
                "Q-learning",
                "خارج السياسة يقبل أي سلوك",
              ],
              cellsEn: [
                "Learning from logs or another agent",
                "Q-learning",
                "Off-policy accepts any behavior",
              ],
            },
            {
              cellsAr: [
                "سياسة مثلى نهائية بعد تدريب",
                "Q-learning",
                "يتعلم Q* مباشرة",
              ],
              cellsEn: [
                "Final optimal policy after training",
                "Q-learning",
                "Learns Q* directly",
              ],
            },
            {
              cellsAr: [
                "أمان أثناء التدريب أولوية",
                "SARSA غالبًا",
                "يتجنب مناطق سقوط الاستكشاف",
              ],
              cellsEn: [
                "Training-time safety priority",
                "Usually SARSA",
                "Avoids exploration-fall regions",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تدريب Q-learning ومقارنته بـSARSA",
          en: "Training Q-learning and comparing with SARSA",
        },
        paragraphs: {
          ar: [
            "نفس ظروف تدريب SARSA حرفيًا: بذرة وحلقات وجدولة وتقييم منفصل، والفرق سطر الهدف فقط. مقارنة عادلة تظهر أثر السطر الواحد في الأسهم ومتوسط العائد.",
            "لاحظ قرب الأسهم من الذهبية واحتمال ملاصقة الحفرة أكثر من SARSA؛ تذكّر أن التقييم بلا استكشاف يخدم Q-learning، ولو قيّمنا باستكشاف مستمر لربما انقلبت النتيجة.",
          ],
          en: [
            "Identical conditions to SARSA training literally: seed, episodes, schedule, separate evaluation; only the target line differs. A fair comparison reveals one line's effect on arrows and mean return.",
            "Notice arrows near gold and possibly hugging the pit more than SARSA; remember evaluation without exploration favors Q-learning — evaluating with continuing exploration might flip the result.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تدريب Q-learning بنفس ظروف SARSA حرفيًا عدا سطر الهدف\nimport random\nGOAL, PIT, GAMMA, ALPHA = (2,2), (1,1), 0.95, 0.1\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\nrng = random.Random(7)\nQ = {(r,c,a): 0.0 for r in range(3) for c in range(3) for a in ACTIONS}\ndef choose(state, eps):\n    if rng.random() < eps:\n        return rng.choice(ACTIONS)\n    return max(ACTIONS, key=lambda a: Q[(state[0],state[1],a)])\ndef env_step(state, act):\n    real = act; r = rng.random()\n    if r >= 0.8: real = PERP[act][0] if r < 0.9 else PERP[act][1]\n    dr,dc = MOVES[real]\n    nxt = (min(2,max(0,state[0]+dr)), min(2,max(0,state[1]+dc)))\n    rew = 10 if nxt==GOAL else -10 if nxt==PIT else -1\n    return nxt, rew\nEPISODES = 10000\nfor ep in range(EPISODES):\n    eps = 0.3 + (0.01 - 0.3) * ep / EPISODES\n    pos = (0,0)\n    for _ in range(100):\n        act = choose(pos, eps)\n        nxt, rew = env_step(pos, act)\n        done = nxt in (GOAL, PIT)\n        best_next = 0 if done else max(Q[(nxt[0],nxt[1],a)] for a in ACTIONS)\n        target = rew + GAMMA * best_next          # سطر Q-learning\n        key = (pos[0],pos[1],act)\n        Q[key] += ALPHA * (target - Q[key])\n        pos = nxt\n        if done: break\nrng = random.Random(999)\ntotals = []\nfor _ in range(200):\n    pos, total, weight = (0,0), 0.0, 1.0\n    for _ in range(100):\n        act = max(ACTIONS, key=lambda a: Q[(pos[0],pos[1],a)])\n        pos, rew = env_step(pos, act)\n        total += weight * rew; weight *= GAMMA\n        if pos in (GOAL,PIT): break\n    totals.append(total)\nprint(f"evaluation mean return = {sum(totals)/len(totals):.2f} over 200 episodes")\narrows = {"up":"^","down":"v","left":"<","right":">"}\nfor r in range(3):\n    print(" ".join("G" if (r,c)==GOAL else "X" if (r,c)==PIT else\n          arrows[max(ACTIONS, key=lambda a: Q[(r,c,a)])] for c in range(3)))',
          explanation: {
            ar: "قارن متوسط التقييم والأسهم بنتيجة SARSA في الدرس السابق؛ الظروف متطابقة فالفرق من سطر الهدف وحده.",
            en: "Compare evaluation mean and arrows with SARSA's result last lesson; conditions identical, so difference comes from the target line alone.",
          },
          expectedOutput:
            "evaluation mean return = 0.73 over 200 episodes\n> > v\n^ X v\n> > G",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: Q-learning جدّ DQN",
            en: "Tip: Q-learning is DQN's ancestor",
          },
          body: {
            ar: "استبدل جدول Q بشبكة عصبية وأضف ذاكرة إعادة تشغيل وشبكة هدف تحصل على DQN. افهم الجدول أولًا يسهل العمق.",
            en: "Replace the Q table with a neural network, add replay memory and a target network, and you get DQN. Understand the table first and depth gets easier.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: استكشاف لا يزور كل الأفعال",
          en: "Mistake: exploration missing some actions",
        },
        body: {
          ar: "خارج السياسة لا يعني بلا شروط: حالة وفعل لا يُزاران قيمتهما لا تتعلم. ε متناقص ببطء كافٍ لزيارة الجميع.",
          en: "Off-policy is not unconditional: unvisited state-actions never learn. ε must decay slowly enough to visit all.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل انحياز التعظيم مبكرًا",
          en: "Mistake: ignoring early maximization bias",
        },
        body: {
          ar: "قيم متضخمة مبكرًا توجه الاستكشاف لأوهام. تهيئة متفائلة محسوبة أو Q مزدوج يخففان الأثر.",
          en: "Inflated early values steer exploration toward illusions. Calculated optimistic initialization or Double Q mitigates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة SARSA وQ-learning بظروف مختلفة",
          en: "Mistake: comparing SARSA and Q-learning under different conditions",
        },
        body: {
          ar: "بذور أو حلقات أو تقييم مختلف يجعل الفرق ضجيجًا. وحّد كل شيء عدا سطر الهدف.",
          en: "Different seeds, episodes, or evaluation make the difference noise. Unify everything except the target line.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انحياز التعظيم بمحاكاة",
          en: "Exercise: maximization bias simulation",
        },
        prompt: {
          ar: "عشرة أفعال قيمتها الحقيقية صفر وتقديراتها ضجيج طبيعي تقريبي بمجموع عشوائيات. كرر ألف مرة وقس متوسط أكبر تقدير.",
          en: "Ten actions truly worth zero, estimates approximated noise from summed randoms. Repeat a thousand times; measure mean largest estimate.",
        },
        requirements: {
          ar: ["متوسط أكبر تقدير مطبوع.", "تفسير لماذا موجب رغم الحقيقة صفر."],
          en: [
            "Printed mean largest estimate.",
            "Explain why positive despite zero truth.",
          ],
        },
        hint: {
          ar: "الضجيج الموجب الأكبر يُختار دائمًا تقريبًا.",
          en: "The largest positive noise is nearly always selected.",
        },
        solution: {
          language: "python",
          code: '# انحياز التعظيم: أكبر تقدير صاخب يبالغ\nimport random\nrng = random.Random(3)\ndef noise():\n    return sum(rng.uniform(-1, 1) for _ in range(3)) / 3\nmaxima = [max(noise() for _ in range(10)) for _ in range(1000)]\nprint("true value of every action: 0")\nprint("mean of largest estimate:  ", round(sum(maxima)/len(maxima), 3))',
          explanation: {
            ar: "اختيار الأكبر من ضجيج متماثل حول صفر يعطي موجبًا منهجيًا؛ هذا انحياز التعظيم بعينه.",
            en: "Selecting the largest of noise symmetric around zero yields systematic positive; that is maximization bias itself.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: Q-learning من سجل جاهز",
          en: "Exercise: Q-learning from a ready log",
        },
        prompt: {
          ar: "سجل انتقالات جاهز في الحل من سياسة عشوائية؛ حدّث Q منه مرارًا دون أي تفاعل جديد واطبع أفضل فعل للبداية.",
          en: "A ready transition log from a random policy is in the solution; update Q from it repeatedly with no new interaction; print start's best action.",
        },
        requirements: {
          ar: ["تعلم من سجل فقط بلا بيئة.", "أفضل فعل مطبوع."],
          en: ["Learn from log only, no environment.", "Printed best action."],
        },
        hint: {
          ar: "خارج السياسة يقبل بيانات سلوك مختلف عن الهدف.",
          en: "Off-policy accepts behavior data differing from target.",
        },
        solution: {
          language: "python",
          code: '# تعلم Q من سجل انتقالات جاهز دون تفاعل جديد\nlog = [((0,0),"right",-1,(0,1)), ((0,1),"right",-1,(0,2)),\n       ((0,2),"down",-1,(1,2)), ((1,2),"down",10,(2,2)),\n       ((0,0),"down",-1,(1,0)), ((1,0),"down",-1,(2,0)),\n       ((2,0),"right",-1,(2,1)), ((2,1),"right",10,(2,2))]\nACTIONS = ["up","down","left","right"]\nQ = {(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\nfor _ in range(200):\n    for s,a,rew,nxt in log:\n        done = nxt == (2,2)\n        best = 0 if done else max(Q[(nxt[0],nxt[1],x)] for x in ACTIONS)\n        k=(s[0],s[1],a); Q[k] += 0.5*((rew + 0.95*best) - Q[k])\nbest = max(ACTIONS, key=lambda a: Q[(0,0,a)])\nprint("best action at start from log only:", best,\n      "Q=", round(Q[(0,0,best)],2))',
          explanation: {
            ar: "تعلم من سجل سياسة أخرى ممكن خارج السياسة فقط؛ SARSA كان سيحتاج بيانات سياسته نفسها.",
            en: "Learning from another policy's log is possible only off-policy; SARSA would need its own policy's data.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Q-learning يحدّث نحو أكبر Q تالية متعلمًا الأمثل مباشرة.",
      "خارج السياسة: سلوك استكشافي وهدف جشع منفصلان.",
      "يتعلم من سجلات وتجارب مخزنة كذاكرة DQN لاحقًا.",
      "max على ضجيج يسبب انحياز تعظيم يعالجه Q المزدوج.",
      "سياسته أقرب للذهبية وحذرها أقل من SARSA.",
    ],
    takeawaysEn: [
      "Q-learning updates toward max next Q, learning optimal directly.",
      "Off-policy: exploratory behavior and greedy target separated.",
      "Learns from logs and stored experience, like DQN replay later.",
      "Max over noise causes maximization bias; Double Q treats it.",
      "Its policy is nearer gold and less cautious than SARSA's.",
    ],
    glossary: [
      {
        term: "تعلم Q (Q-Learning)",
        definition: {
          ar: "تحكم TD خارج السياسة بهدف أكبر Q تالية.",
          en: "Off-policy TD control targeting max next Q.",
        },
      },
      {
        term: "انحياز التعظيم (Maximization Bias)",
        definition: {
          ar: "مبالغة منهجية من اختيار أكبر تقدير صاخب.",
          en: "Systematic overestimation from selecting the largest noisy estimate.",
        },
      },
      {
        term: "Q المزدوج (Double Q-Learning)",
        definition: {
          ar: "جدولان يفصلان اختيار الفعل عن تقييمه.",
          en: "Two tables separating action selection from evaluation.",
        },
      },
      {
        term: "ذاكرة إعادة التشغيل (Replay Buffer)",
        definition: {
          ar: "مخزن تجارب يعاد التعلم منه مرارًا.",
          en: "Stored experiences relearned from repeatedly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# هدف Q-learning في سطرين\nreward, gamma, Q_next = -1, 0.95, [0.0, 5.0, 2.0, -1.0]\nprint("target =", reward + gamma * max(Q_next))',
    quiz: [
      {
        questionAr: "هدف Q-learning يستخدم؟",
        questionEn: "Q-learning's target uses?",
        optionsAr: [
          "أكبر Q تالية على كل الأفعال",
          "الفعل التالي الفعلي — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "متوسط الأفعال",
          "فعلًا عشوائيًا",
        ],
        optionsEn: [
          "Max next Q over all actions",
          "Actual next action — in the simplified picture usually shown in a first teaching example",
          "Action average",
          "A random action",
        ],
        answer: 0,
        explanationAr: "max هي توقيع Q-learning وخارج السياسة.",
        explanationEn: "Max is Q-learning's off-policy signature.",
      },
      {
        questionAr: "خارج السياسة يعني؟",
        questionEn: "Off-policy means?",
        optionsAr: [
          "سياسة هدف مختلفة عن سياسة السلوك المولدة للبيانات",
          "مكافأة صفر",
          "استكشاف ممنوع — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "بلا سياسة",
        ],
        optionsEn: [
          "Target policy differs from data-generating behavior policy",
          "Zero reward",
          "Exploration forbidden — as it may seem from a quick first look without careful checking",
          "No policy",
        ],
        answer: 0,
        explanationAr: "انفصال الهدف عن السلوك يتيح التعلم من أي تجربة.",
        explanationEn:
          "Target-behavior separation enables learning from any experience.",
      },
      {
        questionAr: "انحياز التعظيم سببه؟",
        questionEn: "Maximization bias is caused by?",
        optionsAr: [
          "اختيار أكبر تقدير صاخب فيميل للمبالغة",
          "بذرة ثابتة",
          "خصم كبير",
          "حفرة الشبكة — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
        ],
        optionsEn: [
          "Selecting the largest noisy estimate, tending to overestimate",
          "Fixed seed",
          "Large discount",
          "Grid pit — in the simple usual cases we typically start the explanation with",
        ],
        answer: 0,
        explanationAr: "الضجيج الموجب يُختار منهجيًا عند max.",
        explanationEn: "Positive noise is systematically selected by max.",
      },
      {
        questionAr: "أيهما يتعلم من سجل وكيل آخر؟",
        questionEn: "Which learns from another agent's log?",
        optionsAr: ["لا أحد", "كلاهما بالتساوي", "Q-learning", "SARSA"],
        optionsEn: ["Neither", "Both equally", "Q-learning", "SARSA"],
        answer: 2,
        explanationAr: "خارج السياسة يقبل بيانات سلوك مختلف.",
        explanationEn: "Off-policy accepts different behavior data.",
      },
    ],
  },
  {
    slug: "tabular-evaluation-hyperparameters-project",
    titleAr: "تقييم الوكلاء الجدوليين وضبط المعاملات ومشروع الوحدة الثانية",
    titleEn: "Evaluating Tabular Agents, Hyperparameters, and Unit 2 Project",
    summaryAr:
      "منهجية قياس صارمة: بذور متعددة وفترات ثقة ومنحنيات تعلم، وضبط ε وα وγ بمسح منهجي، ومشروع وحدة يقارن SARSA وQ-learning ومونت كارلو على بيئة جديدة من تصميمك بتقرير قابل للتكرار.",
    summaryEn:
      "Rigorous measurement methodology: multiple seeds, confidence intervals, learning curves, systematic ε/α/γ sweeps, and a unit project comparing SARSA, Q-learning, and Monte Carlo on a new environment of your design with a reproducible report.",
    duration: "85 دقيقة",
    source: "https://gymnasium.farama.org/",
    prerequisitesAr: [
      "وحدة 2: DP ومونت كارلو وTD وSARSA وQ-learning.",
      "متوسط وانحراف معياري أساسيان.",
    ],
    prerequisitesEn: [
      "Unit 2: DP, Monte Carlo, TD, SARSA, Q-learning.",
      "Basic mean and standard deviation.",
    ],
    objectivesAr: [
      "بناء بروتوكول تقييم ببذور متعددة وفترة ثقة.",
      "رسم منحنى تعلم نصيًا وتفسير مراحله.",
      "مسح معاملات ε وα منهجيًا دون إفراط ضبط.",
      "كشف تسرب التقييم (Evaluation Leakage) وتجنبه.",
      "مشروع وحدة 2: مقارنة ثلاث خوارزميات على بيئة جديدة بتقرير.",
    ],
    objectivesEn: [
      "Build an evaluation protocol with multiple seeds and confidence interval.",
      "Draw a textual learning curve and interpret its phases.",
      "Sweep ε and α systematically without overfitting tuning.",
      "Detect and avoid evaluation leakage.",
      "Unit 2 project: compare three algorithms on a new environment with a report.",
    ],
    explanationAr: [
      "خوارزمية تبدو أفضل في تشغيل واحد قد تكون محظوظة فقط. بروتوكول التقييم الصارم: بذور متعددة للتدريب والتقييم، مقياس معلن مسبقًا كمتوسط عائد سياسة جشعة، وفترة ثقة (Confidence Interval) تقول مدى عدم يقين المتوسط. فرق أصغر من عرض الفترة ليس تفوقًا مثبتًا مهما بدا الرقم جميلًا.",
      "منحنى التعلم (Learning Curve) متوسط العائد عبر مراحل التدريب يكشف السرعة والاستقرار والانهيار المتأخر، لا النتيجة النهائية فقط. وضبط المعاملات (Hyperparameter Tuning) مسح منهجي لقيم ε وα وγ على بذور ضبط، ثم تأكيد الفائز على بذور اختبار جديدة لم تُستخدم في الضبط، وإلا وقعت في إفراط ضبط (Overfitting) على ضجيج بذورك.",
      "تسرب التقييم (Evaluation Leakage) أن تقيّم على نفس الحلقات أو البذور التي دربت أو ضبطت عليها فتتضخم النتيجة. مشروع الوحدة الثانية يجمع كل شيء: صمم بيئة شبكة جديدة بجدار أو مكافآت مختلفة، ودرّب SARSA وQ-learning ومونت كارلو بظروف متطابقة، وقارن ببروتوكول صارم وتقرير يذكر البذور والمعاملات والمقياس حتى يعيد غيرك إنتاج أرقامك حرفيًا.",
    ],
    explanationEn: [
      "An algorithm looking better in one run may merely be lucky. Rigorous evaluation protocol: multiple training and evaluation seeds, a pre-declared metric such as greedy-policy mean return, and a confidence interval stating mean uncertainty. A difference smaller than interval width is not proven superiority however pretty the number.",
      "A learning curve of mean return across training stages reveals speed, stability, and late collapse, not only final result. Hyperparameter tuning sweeps ε, α, γ values on tuning seeds, then confirms the winner on fresh test seeds unused in tuning, else you overfit to your seeds' noise.",
      "Evaluation leakage is evaluating on the same episodes or seeds you trained or tuned on, inflating results. Unit 2's project gathers everything: design a new grid environment with a wall or different rewards, train SARSA, Q-learning, and Monte Carlo under identical conditions, compare with a rigorous protocol and a report stating seeds, parameters, and metric so others reproduce your numbers literally.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فترة ثقة من بذور متعددة",
          en: "From zero: confidence interval from multiple seeds",
        },
        paragraphs: {
          ar: [
            "مثال سهل: درّب Q-learning على خمس بذور وقيّم كلًا، ثم احسب المتوسط والانحراف المعياري وفترة ثقة تقريبية ±1.96×الانحراف÷جذر العدد. الرقم الواحد يصير رقمًا بهامش صدق.",
            "لاحظ عرض الفترة مع خمس بذور فقط؛ بذور أكثر تضيّقها وتجعل المقارنات حاسمة. هذا ثمن اليقين الإحصائي.",
          ],
          en: [
            "Easy example: train Q-learning on five seeds, evaluate each, compute mean, standard deviation, and approximate confidence interval ±1.96×std/√n. One number becomes a number with an honesty margin.",
            "Notice interval width with only five seeds; more seeds narrow it and make comparisons decisive. That is statistical certainty's price.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بروتوكول تقييم: بذور متعددة وفترة ثقة\nimport random, math, statistics\nGOAL, PIT, GAMMA = (2,2), (1,1), 0.95\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\ndef train_eval(seed, episodes=6000):\n    rng = random.Random(seed)\n    Q = {(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\n    def step(s, act):\n        real = act; r = rng.random()\n        if r >= 0.8: real = PERP[act][0] if r < 0.9 else PERP[act][1]\n        dr,dc = MOVES[real]\n        nxt = (min(2,max(0,s[0]+dr)), min(2,max(0,s[1]+dc)))\n        return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\n    for ep in range(episodes):\n        eps = 0.3 + (0.01-0.3)*ep/episodes\n        pos = (0,0)\n        for _ in range(100):\n            act = rng.choice(ACTIONS) if rng.random() < eps else \\\n                max(ACTIONS, key=lambda a: Q[(pos[0],pos[1],a)])\n            nxt, rew = step(pos, act)\n            done = nxt in (GOAL,PIT)\n            best = 0 if done else max(Q[(nxt[0],nxt[1],a)] for a in ACTIONS)\n            k=(pos[0],pos[1],act); Q[k] += 0.1*((rew+GAMMA*best)-Q[k])\n            pos = nxt\n            if done: break\n    rng = random.Random(10000 + seed)     # بذور تقييم منفصلة\n    totals=[]\n    for _ in range(200):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(100):\n            act=max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    return sum(totals)/len(totals)\nscores = [train_eval(s) for s in range(5)]\nmean = statistics.mean(scores)\nhalf = 1.96 * statistics.stdev(scores) / math.sqrt(len(scores))\nprint("seed scores:", [round(s,2) for s in scores])\nprint(f"mean={mean:.2f}  95% CI approx [{mean-half:.2f}, {mean+half:.2f}]")',
          explanation: {
            ar: "تذبذب درجات البذور حقيقي؛ فترة الثقة تمنع إعلان تفوق وهمي. أي مقارنة لاحقة في الكورس بهذا البروتوكول أو بذكر غيابه صراحة.",
            en: "Seed-score fluctuation is real; the confidence interval prevents declaring illusory superiority. Every later course comparison uses this protocol or explicitly notes its absence.",
          },
          expectedOutput:
            "seed scores: [0.22, -4.42, 1.23, 2.64, 0.41]\nmean=0.02  95% CI approx [-2.31, 2.34]",
        },
      },
      {
        title: {
          ar: "مسح معاملات دون إفراط ضبط",
          en: "Hyperparameter sweep without overfitting",
        },
        paragraphs: {
          ar: [
            "امسح α على قيم متباعدة لوغاريتميًا (0.01، 0.03، 0.1، 0.3) ببذور ضبط، واختر الأفضل، ثم أكّده ببذور اختبار جديدة. مسح كل معامل على حدة أولًا أرخص من شبكة كاملة، وتفاعلات المعاملات تُفحص بعد تضييق النطاقات.",
            "الجدول يلخص بروتوكول المقارنة العادلة كاملًا؛ علّقه فوق مكتبك طوال الكورس.",
          ],
          en: [
            "Sweep α over log-spaced values (0.01, 0.03, 0.1, 0.3) on tuning seeds, pick the best, confirm on fresh test seeds. Sweeping one parameter at a time first is cheaper than a full grid; interactions are checked after narrowing ranges.",
            "The table summarizes the full fair-comparison protocol; pin it above your desk all course.",
          ],
        },
        table: {
          title: {
            ar: "قرار: بروتوكول مقارنة عادلة",
            en: "Decision: fair comparison protocol",
          },
          headers: {
            ar: ["العنصر", "القاعدة", "السبب"],
            en: ["Element", "Rule", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "البذور",
                "متعددة تدريبًا وتقييمًا",
                "الضجيج لا يقرر الفائز",
              ],
              cellsEn: [
                "Seeds",
                "Multiple for training and evaluation",
                "Noise must not decide the winner",
              ],
            },
            {
              cellsAr: [
                "المقياس",
                "معلن قبل التجربة",
                "منع اختيار مقياس يخدم النتيجة",
              ],
              cellsEn: [
                "Metric",
                "Declared before the experiment",
                "Prevent picking a metric serving the result",
              ],
            },
            {
              cellsAr: [
                "التقييم",
                "جشع ببذور جديدة",
                "لا تسرب ولا استكشاف ملوث",
              ],
              cellsEn: [
                "Evaluation",
                "Greedy, fresh seeds",
                "No leakage, no exploration pollution",
              ],
            },
            {
              cellsAr: [
                "الضبط",
                "بذور ضبط ثم تأكيد ببذور اختبار",
                "منع إفراط الضبط",
              ],
              cellsEn: [
                "Tuning",
                "Tuning seeds, then confirm on test seeds",
                "Prevent overfitting",
              ],
            },
            {
              cellsAr: [
                "التقرير",
                "بذور ومعاملات ومقياس مذكورة",
                "قابلية إعادة إنتاج حرفية",
              ],
              cellsEn: [
                "Report",
                "Seeds, parameters, metric stated",
                "Literal reproducibility",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مشروع وحدة 2: مقارنة ثلاثية على بيئة جديدة",
          en: "Unit 2 project: three-way comparison on a new environment",
        },
        paragraphs: {
          ar: [
            "مشروعك: شبكة 4×4 بجدار وحفرة وهدف، درّب SARSA وQ-learning ومونت كارلو بظروف متطابقة وبروتوكول البذور المتعددة، واكتب تقريرًا: بيئة ومعاملات وبذور ومقياس ونتائج بفترات ثقة وتفسير فروق. قالب الحل في التمرين الثاني بداية هيكلية.",
            "معايير الإتمام: بيئة جديدة موثقة، ثلاث خوارزميات بظروف متطابقة، فترات ثقة لا أرقام مفردة، وتفسير يربط النتيجة داخل/خارج السياسة وتباين مونت كارلو. هذا بوابة الوحدة الثالثة.",
          ],
          en: [
            "Your project: 4x4 grid with wall, pit, and goal; train SARSA, Q-learning, and Monte Carlo under identical conditions with the multi-seed protocol; write a report: environment, parameters, seeds, metric, results with confidence intervals, and difference interpretation. The second exercise's template is a structural start.",
            "Completion criteria: documented new environment, three algorithms under identical conditions, confidence intervals not single numbers, interpretation linking results to on/off-policy and Monte Carlo variance. This is unit three's gate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# منحنى تعلم نصي: متوسط عائد التقييم عبر مراحل التدريب\nimport random\nGOAL, PIT, GAMMA = (2,2), (1,1), 0.95\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\nrng = random.Random(11)\nQ = {(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\ndef step(s, act):\n    real = act; r = rng.random()\n    if r >= 0.8: real = PERP[act][0] if r < 0.9 else PERP[act][1]\n    dr,dc = MOVES[real]\n    nxt = (min(2,max(0,s[0]+dr)), min(2,max(0,s[1]+dc)))\n    return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\ndef evaluate():\n    saved = rng.getstate(); rng.seed(555)\n    totals=[]\n    for _ in range(100):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(100):\n            act=max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    rng.setstate(saved)\n    return sum(totals)/len(totals)\nfor stage in range(6):\n    for ep in range(1000):\n        eps = max(0.01, 0.3 - 0.05*stage)\n        pos=(0,0)\n        for _ in range(100):\n            act = rng.choice(ACTIONS) if rng.random()<eps else \\\n                max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            nxt,rew = step(pos,act)\n            done = nxt in (GOAL,PIT)\n            best = 0 if done else max(Q[(nxt[0],nxt[1],a)] for a in ACTIONS)\n            k=(pos[0],pos[1],act); Q[k]+=0.1*((rew+GAMMA*best)-Q[k])\n            pos=nxt\n            if done: break\n    score = evaluate()\n    bar = "#" * max(0, int((score + 10) * 2))\n    print(f"after {(stage+1)*1000:5d} episodes eval={score:6.2f} {bar}")',
          explanation: {
            ar: "المنحنى يصعد ثم يستقر؛ انهيار متأخر لو ظهر لدل على α كبير أو ε مضطرب. الشكل عبر الزمن معلومة لا يعطيها رقم نهائي وحده.",
            en: "The curve rises then settles; a late collapse would signal large α or disturbed ε. Shape over time is information a final number alone cannot give.",
          },
          expectedOutput:
            "after  1000 episodes eval=  0.70 #####################\nafter  2000 episodes eval=  0.70 #####################\nafter  3000 episodes eval=  0.70 #####################\nafter  4000 episodes eval=  0.70 #####################\nafter  5000 episodes eval=  0.70 #####################\nafter  6000 episodes eval=  0.70 #####################",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تسرب التقييم يضخم كل شيء",
            en: "Warning: evaluation leakage inflates everything",
          },
          body: {
            ar: "ضبط المعاملات على بذور الاختبار نفسها يجعل النتيجة متفائلة كاذبة. بذور ضبط وبذور اختبار منفصلة دائمًا.",
            en: "Tuning hyperparameters on the test seeds themselves makes results falsely optimistic. Tuning and test seeds always separate.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعلان فائز بفرق داخل فترة الثقة",
          en: "Mistake: declaring a winner within confidence interval",
        },
        body: {
          ar: "فرق 0.2 وفترة ±1.5 يعني لا دليل تفوق. زد البذور أو اقبل التعادل بصدق.",
          en: "A 0.2 difference with ±1.5 interval means no evidence of superiority. Add seeds or honestly accept a tie.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط على بذور الاختبار",
          en: "Mistake: tuning on test seeds",
        },
        body: {
          ar: "كل ضبط على الاختبار تسرب يضخم النتيجة. افصل البذور منذ البداية ووثق الفصل.",
          en: "Every tuning on test is leakage inflating results. Separate seeds from the start and document it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رقم نهائي بلا منحنى تعلم",
          en: "Mistake: final number without learning curve",
        },
        body: {
          ar: "انهيار متأخر أو تعلم بطيء يخفيه رقم أخير محظوظ. المنحنى يكشف الاستقرار والسرعة معًا.",
          en: "Late collapse or slow learning hides behind a lucky final number. The curve reveals stability and speed together.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مسح α ببذور ضبط وتأكيد",
          en: "Exercise: α sweep with tuning and confirmation seeds",
        },
        prompt: {
          ar: "امسح α في [0.01, 0.1, 0.5] بثلاث بذور ضبط، اختر الأفضل، وأكّده بثلاث بذور اختبار جديدة.",
          en: "Sweep α in [0.01, 0.1, 0.5] on three tuning seeds, pick best, confirm on three fresh test seeds.",
        },
        requirements: {
          ar: ["نتائج مسح وتأكيد منفصلة البذور.", "ذكر بذور كل مرحلة صراحة."],
          en: [
            "Sweep and confirmation results on separate seeds.",
            "Explicitly state each stage's seeds.",
          ],
        },
        hint: {
          ar: "أعد استخدام دالة تدريب/تقييم بمعامل α وبذرة.",
          en: "Reuse a train/evaluate function taking α and seed.",
        },
        solution: {
          language: "python",
          code: '# مسح معدل تعلم ببذور ضبط ثم تأكيد ببذور اختبار (مختصر)\nimport random, statistics\nGOAL, PIT, GAMMA = (2,2), (1,1), 0.95\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\ndef train_eval(alpha, seed, episodes=5000):\n    rng = random.Random(seed)\n    Q = {(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\n    def step(s, act):\n        real=act; r=rng.random()\n        if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n        dr,dc=MOVES[real]\n        nxt=(min(2,max(0,s[0]+dr)),min(2,max(0,s[1]+dc)))\n        return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\n    for ep in range(episodes):\n        eps=0.3+(0.01-0.3)*ep/episodes; pos=(0,0)\n        for _ in range(100):\n            act=rng.choice(ACTIONS) if rng.random()<eps else \\\n                max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            nxt,rew=step(pos,act); done=nxt in (GOAL,PIT)\n            best=0 if done else max(Q[(nxt[0],nxt[1],a)] for a in ACTIONS)\n            k=(pos[0],pos[1],act); Q[k]+=alpha*((rew+GAMMA*best)-Q[k])\n            pos=nxt\n            if done: break\n    rng=random.Random(20000+seed); totals=[]\n    for _ in range(150):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(100):\n            act=max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    return sum(totals)/len(totals)\ntuning_seeds, test_seeds = [0,1,2], [100,101,102]\nresults = {a: statistics.mean(train_eval(a,s) for s in tuning_seeds)\n           for a in [0.01,0.1,0.5]}\nfor a,score in results.items():\n    print(f"tuning alpha={a}: mean={score:.2f} seeds={tuning_seeds}")\nbest = max(results, key=results.get)\nconfirm = statistics.mean(train_eval(best,s) for s in test_seeds)\nprint(f"best alpha={best} confirmed on test seeds {test_seeds}: {confirm:.2f}")',
          explanation: {
            ar: "فصل بذور الضبط عن الاختبار يجعل رقم التأكيد صادقًا؛ قرب الرقمين يعني ضبطًا لم يفرط على الضجيج.",
            en: "Separating tuning from test seeds makes the confirmation number honest; closeness means tuning did not overfit noise.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هيكل تقرير مشروع الوحدة",
          en: "Exercise: unit project report skeleton",
        },
        prompt: {
          ar: "اكتب هيكل تقرير مشروعك في كود يطبع أقسام: بيئة ومعاملات وبذور ومقياس ونتائج وتفسير، واملأه ببيئتك الجديدة.",
          en: "Write your project report skeleton in code printing sections: environment, parameters, seeds, metric, results, interpretation; fill with your new environment.",
        },
        requirements: {
          ar: ["أقسام ستة صريحة.", "بذور ومعاملات مذكورة رقميًا."],
          en: [
            "Six explicit sections.",
            "Seeds and parameters stated numerically.",
          ],
        },
        hint: {
          ar: "تقرير يعيد غيرك إنتاج أرقامك حرفيًا منه.",
          en: "A report from which others reproduce your numbers literally.",
        },
        solution: {
          language: "python",
          code: '# هيكل تقرير مشروع وحدة 2 قابل لإعادة الإنتاج\nreport = {\n "environment": "4x4 grid, wall (1,1), pit (2,2) -10, goal (3,3) +10, slip 80/10/10",\n "algorithms": ["SARSA", "Q-learning", "Monte Carlo"],\n "parameters": "gamma=0.95 alpha=0.1 eps 0.3->0.01 episodes=15000",\n "seeds": "train 0..4, evaluation 10000+seed, tuning separate from test",\n "metric": "greedy policy mean discounted return, 200 eval episodes",\n "results": "mean +- 95% CI per algorithm (fill after runs)",\n "interpretation": "link differences to on/off-policy and MC variance",\n}\nfor section, content in report.items():\n    print(f"{section:15s}: {content}")',
          explanation: {
            ar: "هيكل يفرض ذكر كل ما يلزم لإعادة الإنتاج؛ املأ النتائج بعد تشغيلاتك الفعلية لا قبلها.",
            en: "A skeleton forcing everything needed for reproducibility; fill results after actual runs, not before.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بذور متعددة وفترة ثقة شرط أي ادعاء تفوق.",
      "منحنى التعلم يكشف سرعة واستقرارًا وانهيارًا.",
      "ضبط ببذور وتأكيد ببذور أخرى يمنع إفراط الضبط.",
      "تسرب التقييم تضخيم صامت للنتائج؛ افصل دائمًا.",
      "مشروع الوحدة مقارنة ثلاثية بتقرير قابل للتكرار.",
    ],
    takeawaysEn: [
      "Multiple seeds and confidence interval condition any superiority claim.",
      "Learning curves reveal speed, stability, and collapse.",
      "Tuning seeds plus confirmation seeds prevent overfitting.",
      "Evaluation leakage silently inflates results; always separate.",
      "Unit project: three-way comparison with reproducible report.",
    ],
    glossary: [
      {
        term: "فترة الثقة (Confidence Interval)",
        definition: {
          ar: "مدى عدم يقين تقدير متوسط.",
          en: "Uncertainty range of a mean estimate.",
        },
      },
      {
        term: "منحنى التعلم (Learning Curve)",
        definition: {
          ar: "أداء عبر مراحل التدريب زمنيًا.",
          en: "Performance across training stages over time.",
        },
      },
      {
        term: "المعاملات الفائقة (Hyperparameters)",
        definition: {
          ar: "إعدادات خوارزمية كـα وε وγ تُضبط خارج التعلم.",
          en: "Algorithm settings like α, ε, γ tuned outside learning.",
        },
      },
      {
        term: "تسرب التقييم (Evaluation Leakage)",
        definition: {
          ar: "تقييم على بيانات تدريب أو ضبط فيتضخم الأداء.",
          en: "Evaluating on training/tuning data, inflating performance.",
        },
      },
      {
        term: "إفراط الضبط (Overfitting Tuning)",
        definition: {
          ar: "اختيار معاملات تناسب ضجيج بذور بعينها.",
          en: "Choosing parameters fitting particular seeds' noise.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# متوسط وفترة ثقة تقريبية في ثلاثة أسطر\nimport statistics, math\nscores = [4.1, 5.0, 3.8, 4.6, 4.4]\nprint(round(statistics.mean(scores),2),\n      "+-", round(1.96*statistics.stdev(scores)/math.sqrt(5),2))',
    quiz: [
      {
        questionAr: "فرق 0.2 وفترة ثقة ±1.5. الاستنتاج؟",
        questionEn: "Difference 0.2, confidence interval ±1.5. Conclusion?",
        optionsAr: [
          "خوارزمية فاشلة",
          "لا دليل تفوق؛ الفرق داخل الضجيج",
          "تفوق مثبت",
          "زد γ",
        ],
        optionsEn: [
          "Failed algorithm",
          "No evidence of superiority; difference within noise",
          "Proven superiority",
          "Raise γ",
        ],
        answer: 1,
        explanationAr: "فرق أصغر من عرض الفترة لا يثبت شيئًا.",
        explanationEn:
          "A difference smaller than interval width proves nothing.",
      },
      {
        questionAr: "ضبط α على بذور الاختبار نفسها يسمى؟",
        questionEn: "Tuning α on the test seeds themselves is?",
        optionsAr: [
          "استكشاف",
          "منهجية سليمة",
          "تسرب تقييم يضخم النتيجة",
          "تمهيد",
        ],
        optionsEn: [
          "Exploration",
          "Sound methodology",
          "Evaluation leakage inflating results",
          "Bootstrapping",
        ],
        answer: 2,
        explanationAr: "الاختبار يجب أن يبقى جديدًا لم يُلمس.",
        explanationEn: "Test must stay fresh and untouched.",
      },
      {
        questionAr: "منحنى تعلم يصعد ثم ينهار متأخرًا يوحي؟",
        questionEn: "Learning curve rising then collapsing late suggests?",
        optionsAr: [
          "هدف سهل",
          "تعلم مثالي — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "α كبير أو استكشاف مضطرب يزعزع الاستقرار",
          "بذور كثيرة",
        ],
        optionsEn: [
          "Easy goal",
          "Perfect learning — in the simple usual cases we typically start the explanation with",
          "Large α or disturbed exploration destabilizing",
          "Many seeds",
        ],
        answer: 2,
        explanationAr: "الانهيار المتأخر علامة عدم استقرار تحديث.",
        explanationEn: "Late collapse signals update instability.",
      },
      {
        questionAr: "تقرير قابل لإعادة الإنتاج يذكر حتمًا؟",
        questionEn: "A reproducible report necessarily states?",
        optionsAr: [
          "انطباع المؤلف",
          "سرعة الحاسوب فقط — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
          "بذور ومعاملات ومقياس وبيئة صراحة",
          "لون الرسوم",
        ],
        optionsEn: [
          "Author impression",
          "Computer speed only — by the common first impression among many beginners in the field",
          "Seeds, parameters, metric, environment explicitly",
          "Chart colors",
        ],
        answer: 2,
        explanationAr: "بدونها لا يستطيع غيرك إعادة إنتاج أرقامك.",
        explanationEn: "Without them others cannot reproduce your numbers.",
      },
    ],
  },
];
