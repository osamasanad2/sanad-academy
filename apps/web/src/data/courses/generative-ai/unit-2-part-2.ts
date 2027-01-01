import type { CourseLesson } from "@/data/course-types";

export const generativeAiUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "agents-tools-planning-loops",
    titleAr:
      "الوكلاء والأدوات والتخطيط (Agents, Tools & Planning): حلقة تفكير وفعل وملاحظة بحدود أمان صارمة",
    titleEn:
      "Agents, tools, and planning: a think-act-observe loop under strict safety limits",
    summaryAr:
      "الوكيل (Agent) نموذج في حلقة: يخطط ويستدعي أدوات ويلاحظ نتائج ويقرر خطوة تالية حتى هدف أو حد خطوات. قوته في مهام متعددة خطوات غير محددة المسار سلفًا، وخطره في حلقات هاربة وكلفة وأفعال لا تراجع. نبني وكيلًا بأدوات ضيقة وذاكرة منظمة وشروط توقف وموافقة بشرية عند الأثر، ونميزه عن سير عمل حتمي أبسط وأسلم حيث المسار معروف.",
    summaryEn:
      "An agent is a model in a loop: planning, calling tools, observing results, deciding next steps until a goal or step limit. Its power is multi-step tasks with no predetermined path; its danger is runaway loops, cost, and irreversible actions. We build an agent with narrow tools, structured memory, stopping conditions, and human approval at impact, distinguishing it from simpler safer deterministic workflow where the path is known.",
    duration: "65 دقيقة",
    source: "https://arxiv.org/abs/2210.03629",
    prerequisitesAr: [
      "دروس أدوات منظمة واسترجاع وواجهات موثوقية.",
      "مهمة متعددة خطوات حقيقية تصلح مثال وكيل آمن.",
      "قاعدة: وكيل حيث المسار مجهول وسير حتمي حيث معروف.",
    ],
    prerequisitesEn: [
      "Structured tools, retrieval, and reliable APIs lessons.",
      "A real multi-step task fitting a safe agent example.",
      "Rule: agent where path is unknown, deterministic workflow where known.",
    ],
    objectivesAr: [
      "رسم حلقة وكيل: هدف وخطة وفعل وملاحظة وقرار وتوقف.",
      "تصميم أدوات ضيقة آمنة بصلاحيات وحدود وسائط وتدقيق.",
      "وضع شروط توقف وميزانية خطوات وكلفة ووقت لكل مهمة.",
      "إدخال موافقة بشرية قبل أفعال مؤثرة أو لا تراجع.",
      "اختيار وكيل مقابل سير عمل حتمي بحسب معرفة المسار والمخاطرة.",
    ],
    objectivesEn: [
      "Draw the agent loop: goal, plan, act, observe, decide, stop.",
      "Design narrow safe tools with permissions, argument limits, audit.",
      "Set stopping conditions and step, cost, time budgets per task.",
      "Insert human approval before impactful or irreversible actions.",
      "Choose agent vs deterministic workflow by path knowledge and risk.",
    ],
    explanationAr: [
      "الوكيل (Agent) ليس نموذجًا مختلفًا بل معمارية حلقة حول نموذج: هدف يعطى، فيقترح خطة وخطوة، يستدعي أداة، تلاحظ نتيجتها وتضاف للسياق، فيقرر خطوة تالية أو إتمامًا. نمط التفكير والفعل (ReAct) يتناوب استدلالًا وفعلًا وملاحظة. القوة أن المسار يتكيف مع ما يكتشفه أثناء العمل، كبحث يجمع مصادر ويقارن ويتحقق، بدل خطوات جامدة كتبها مبرمج سلفًا.",
      "خطر الوكيل مضاعف خطأ النموذج بعدد الخطوات: خطوة خاطئة تلوث سياقًا يبني عليها خطوات أخطر، وحلقة بلا توقف تحرق كلفة ووقتًا، وأداة مؤثرة بلا موافقة ترسل بريدًا أو تحذف أو تدفع. حدود صارمة إلزامية: أقصى خطوات وميزانية رموز ووقت، أدوات ضيقة بصلاحيات مالك، أفعال مؤثرة بموافقة بشرية، وكشف حلقات تكرار فعل نفسه، وزر إيقاف يوقف فعلًا.",
      "ذاكرة الوكيل ليست سحرًا: سياق محادثة قصير المدى، وملاحظات منظمة خارجية كحقائق وقرارات ومهام منجزة تحفظ في قاعدة بيانات وتسترجع عند الحاجة، وذاكرة طويلة باسترجاع دلالي لخبرات سابقة بحذر خصوصية وتلوث. ذاكرة بلا تنظيف تتراكم أخطاء وتسرب بيانات بين مستخدمين؛ افصل ذاكرة كل مستخدم وصلاحياتها واحذف عند الطلب.",
      "أغلب مهام الإنتاج مسارها معروف: استخرج ثم تحقق ثم احفظ ثم أرسل، وسير عمل حتمي (Workflow) بكود صريح ونموذج في خطوات محددة أرخص وأسلم وقابل لاختبار من وكيل حر. الوكيل يبرر تعقيده حيث المسار يكتشف أثناء العمل فعلًا وكلفة خطأ محتملة بمراجعة. اسأل دائمًا: هل أحتاج تكيفًا مجهول المسار أم أبهرني المصطلح؟",
    ],
    explanationEn: [
      "An agent is not a different model but a loop architecture around one: given a goal, it proposes a plan and step, calls a tool, observes the result added to context, decides next step or completion. The ReAct pattern alternates reasoning, action, observation. Power lies in the path adapting to discoveries during work, like research gathering sources, comparing, verifying, instead of rigid steps a programmer wrote in advance.",
      "Agent danger multiplies model error by step count: a wrong step pollutes context building riskier steps, a loop without stopping burns cost and time, an impactful tool without approval sends mail, deletes, or pays. Strict limits are mandatory: maximum steps, token and time budgets, narrow tools with owner permissions, impactful actions with human approval, repeated-action loop detection, and a stop button that truly stops.",
      "Agent memory is not magic: short-term conversation context, structured external notes of facts, decisions, completed tasks stored in a database and retrieved when needed, and long-term semantic retrieval of past experience with privacy and contamination caution. Memory without cleanup accumulates errors and leaks data between users; isolate each user's memory and permissions and delete on request.",
      "Most production tasks have known paths: extract, validate, save, send; a deterministic workflow with explicit code and a model at specific steps is cheaper, safer, and more testable than a free agent. An agent justifies complexity where the path is genuinely discovered during work and error cost is reviewable. Always ask: do I need unknown-path adaptation, or am I dazzled by the term?",
    ],
    sections: [
      {
        title: {
          ar: "حلقة بحث آمنة بأدوات قراءة فقط",
          en: "A safe research loop with read-only tools",
        },
        paragraphs: {
          ar: [
            "وكيل بحث سوق يجمع مصادر ويقارن أسعارًا بأدوات بحث وقراءة صفحات فقط، بلا شراء ولا إرسال، وبحد عشر خطوات وميزانية رموز وتقرير بمصادر مستشهدة. قراءة فقط تجعل خطأه قابلًا للمراجعة وكلفته محدودة، وهو نمط بداية وكلاء آمن قبل أي صلاحية فعل مؤثر.",
            "سجل كل خطوة: خطة وأداة ووسائط وملاحظة وقرار، فيستطيع مراجع إعادة بناء لماذا اختار مصدرًا أو استنتج رقمًا. وكيل بلا سجل خطوات صندوق أسود لا يصلح منتجًا مسؤولًا.",
          ],
          en: [
            "A market research agent gathers sources and compares prices with search and page-reading tools only, no buying or sending, capped at ten steps and a token budget, reporting with cited sources. Read-only makes its errors reviewable and cost bounded—the safe starting pattern before any impactful action permission.",
            "Log every step: plan, tool, arguments, observation, decision, so a reviewer can reconstruct why it chose a source or inferred a number. An agent without step logs is a black box unfit for a responsible product.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins below so this sketch runs on its own; production swaps in the real service.\nfrom types import SimpleNamespace\ngoal, history = \"summarize the report\", []\nREAD_ONLY_TOOLS = {\"search\", \"read\"}\ndef model_decide(goal, history):\n    return SimpleNamespace(type=\"finish\", tool=None)\ndef execute(action):\n    return \"observation\"\ndef report_partial_with_reason(reason):\n    print(\"partial:\", reason)\n# Agent loop with hard limits and read-only tools\nfor step in range(MAX_STEPS := 10):\n    action = model_decide(goal, history)\n    if action.type == \"finish\":\n        break\n    assert action.tool in READ_ONLY_TOOLS\n    observation = execute(action)      # code authorizes and logs\n    history.append((action, observation))\nelse:\n    report_partial_with_reason(\"step budget exhausted\")\nprint(\"finish\")",
          explanation: {
            ar: "حلقة بحد خطوات وأدوات قراءة وتقرير جزئي عند النفاد.",
            en: "Loop with step cap, read-only tools, partial report on exhaustion.",
          },
          expectedOutput: "finish",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ابدأ وكلاء بقراءة فقط",
            en: "Note: start agents read-only",
          },
          body: {
            ar: "صلاحية فعل مؤثر تمنح بعد إثبات موثوقية بحث وقرار على حالات مقاسة لا قبلها.",
            en: "Impactful action permission is granted after proving research and decision reliability on measured cases, not before.",
          },
        },
      },
      {
        title: {
          ar: "موافقة بشرية عند نقطة الأثر",
          en: "Human approval at the point of impact",
        },
        paragraphs: {
          ar: [
            "وكيل دعم يقترح ردًا وتعويضًا: الرد المسودة يرسل بعد مراجعة سريعة، والتعويض المالي يتوقف لموافقة موظف بملخص سبب ومبلغ ومستند. موافقة في كل خطوة صغيرة تخنق الوكيل، وغيابها عند الأثر يخاطر بالمال والسمعة؛ ضعها عند عتبة أثر محددة بمبلغ أو irreversibility.",
            "واجهة موافقة تعرض فعلًا مقترحًا ووسائطه ودليله وزر قبول ورفض وتعديل، وتسجل قرار الموافق وهويته. موافقة عمياء بزر واحد بلا سياق طقس لا رقابة.",
          ],
          en: [
            "A support agent proposes a reply and compensation: the draft reply sends after quick review, financial compensation stops for employee approval with reason, amount, and document summary. Approval at every small step strangles the agent; its absence at impact risks money and reputation; place it at a defined impact threshold by amount or irreversibility.",
            "An approval interface shows proposed action, arguments, evidence, and accept, reject, edit buttons, logging approver decision and identity. Blind one-button approval without context is ritual, not oversight.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins below so this sketch runs on its own; production swaps in the real service.\nfrom types import SimpleNamespace\ndef request_human_approval(action, evidence):\n    return \"approve above threshold\"\ndef run(action, authorized_for):\n    return \"executed\"\n# Approval gate by impact threshold\ndef execute_action(action, user):\n    if action.amount > 100 or action.irreversible:\n        return request_human_approval(action, evidence=action.evidence)\n    return run(action, authorized_for=user)\naction = SimpleNamespace(amount=150, irreversible=False, evidence=\"invoice-9\")\nprint(execute_action(action, user=\"sara\"))",
          explanation: {
            ar: "عتبة أثر تطلق موافقة بشرية موثقة قبل التنفيذ.",
            en: "Impact threshold triggers documented human approval before execution.",
          },
          expectedOutput: "approve above threshold",
        },
        table: {
          title: {
            ar: "قرار: وكيل حر أم سير عمل حتمي؟",
            en: "Decision: free agent or deterministic workflow?",
          },
          headers: {
            ar: ["طبيعة المهمة", "المعمارية", "سبب"],
            en: ["Task nature", "Architecture", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "مسار معروف خطوات ثابتة",
                "سير عمل حتمي",
                "أرخص وأسلم وقابل اختبار",
              ],
              cellsEn: [
                "Known fixed-step path",
                "Deterministic workflow",
                "Cheaper, safer, testable",
              ],
            },
            {
              cellsAr: [
                "بحث يكتشف مساره",
                "وكيل قراءة محدود",
                "تكيف مع مكتشفات",
              ],
              cellsEn: [
                "Research discovering its path",
                "Bounded read-only agent",
                "Adapts to discoveries",
              ],
            },
            {
              cellsAr: [
                "أفعال مالية أو حذف",
                "سير حتمي وموافقة بشرية",
                "أثر لا يحتمل حرية",
              ],
              cellsEn: [
                "Financial or deletion actions",
                "Deterministic plus human approval",
                "Impact cannot bear freedom",
              ],
            },
            {
              cellsAr: [
                "تصنيف واستخراج بسيط",
                "نداء نموذج واحد منظم",
                "لا حلقة لازمة أصلًا",
              ],
              cellsEn: [
                "Simple classification/extraction",
                "Single structured model call",
                "No loop needed at all",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: موافقة عند الأثر لا كل خطوة",
            en: "Tip: approval at impact, not every step",
          },
          body: {
            ar: "عتبة مبلغ أو لا تراجع توازن سرعة وكيل ورقابة حقيقية على ما يهم.",
            en: "Amount or irreversibility threshold balances agent speed with real oversight of what matters.",
          },
        },
      },
      {
        title: {
          ar: "كشف حلقة هاربة وإيقافها",
          en: "Detecting and stopping a runaway loop",
        },
        paragraphs: {
          ar: [
            "وكيل يعيد بحثًا نفسه بنتائج نفسها أو يتنقل بين أداتين بلا تقدم يحرق ميزانية بصمت. كشف تكرار فعل ووسائط متطابقة، وغياب تقدم نحو هدف بعد خطوات، وميزانية كلفة صلبة توقف وتقرير جزئي بما أنجز وسبب توقف. إيقاف كريم بتقرير جزئي أفضل من إكمال وهمي أو فاتورة مفاجئة.",
            "اختبر وكلاء بمهام مستحيلة وبيانات متناقضة وأدوات تفشل، وتأكد توقفًا آمنًا وتقريرًا صادقًا بدل اختراع إتمام لم يحدث.",
          ],
          en: [
            "An agent repeating the same search with same results or bouncing between two tools without progress burns budget silently. Detecting identical action and arguments, no goal progress after steps, and a hard cost budget stops with a partial report of what was done and why it stopped. Graceful stop with partial report beats illusory completion or a surprise bill.",
            "Test agents with impossible tasks, contradictory data, and failing tools, confirming safe stopping and honest reporting instead of inventing completion that never happened.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins below so this sketch runs on its own; production swaps in the real service.\nfrom types import SimpleNamespace\nagent_actions = [SimpleNamespace(tool=\"search\", args={\"q\": \"refund\"})] * 3\ndef stop_agent(reason, partial_report):\n    print(\"stop:\", reason)\n# Loop detection: identical repeated action stops the agent\nseen = {}\nfor action in agent_actions:\n    key = (action.tool, str(action.args))\n    seen[key] = seen.get(key, 0) + 1\n    if seen[key] >= 3:\n        stop_agent(\"repeated identical action\", partial_report=True)\n        break",
          explanation: {
            ar: "تكرار فعل متطابق إشارة حلقة توقف بتقرير جزئي.",
            en: "Identical repeated action signals a loop, stopping with partial report.",
          },
          expectedOutput: "stop: repeated identical action",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وكيل بلا ميزانية صلبة فاتورة مفتوحة",
            en: "Warning: an agent without a hard budget is an open bill",
          },
          body: {
            ar: "حد خطوات ورموز ووقت وكلفة يفرض بالكود خارج النموذج لا بوعد في مطالبة.",
            en: "Step, token, time, and cost limits are enforced by code outside the model, not by a prompt promise.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وكيل لمهمة مسارها معروف",
          en: "Mistake: agent for a known-path task",
        },
        body: {
          ar: "تعقيد وكلفة وخطر بلا مكسب تكيف؛ سير حتمي بنموذج في خطوات محددة.",
          en: "Complexity, cost, risk with no adaptation gain; deterministic workflow with model at set steps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حدود بوعد مطالبة لا كود",
          en: "Mistake: limits by prompt promise, not code",
        },
        body: {
          ar: "النموذج قد يتجاوز وعد خطوات؛ ميزانية صلبة تفرضها حلقة كودك خارجيًا.",
          en: "Model may exceed a step promise; hard budget enforced by your code loop externally.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أدوات مؤثرة بلا موافقة أثر",
          en: "Mistake: impactful tools without impact approval",
        },
        body: {
          ar: "خطأ واحد يرسل أو يحذف أو يدفع؛ عتبة أثر وموافقة بشرية موثقة.",
          en: "One error sends, deletes, or pays; impact threshold and documented human approval.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وكيل بحث قراءة فقط محدود",
          en: "Exercise: bounded read-only research agent",
        },
        prompt: {
          ar: "صمم وكيل مقارنة منتجات بأدوات بحث وقراءة وحد خطوات وميزانية وتقرير مصادر وسجل خطوات.",
          en: "Design a product-comparison agent with search and read tools, step limit, budget, sourced report, step log.",
        },
        requirements: {
          ar: ["أدوات قراءة فقط محددة", "حدود وتقرير جزئي عند نفاد"],
          en: [
            "Specified read-only tools",
            "Limits and partial report on exhaustion",
          ],
        },
        hint: {
          ar: "امنع أي أداة شراء أو إرسال في نسخة أولى عمدًا.",
          en: "Deliberately forbid any buying or sending tool in version one.",
        },
        solution: {
          language: "python",
          code: 'config = {"tools": ["search", "read_page"], "max_steps": 10,\n          "token_budget": 30000, "approval": "none-read-only"}\nprint(config)',
          explanation: {
            ar: "تكوين وكيل آمن يوثق أدوات وحدودًا قبل أي كود.",
            en: "Safe agent configuration documents tools and limits before any code.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حوّل مهمة وكيل إلى سير حتمي",
          en: "Exercise: convert an agent task to deterministic workflow",
        },
        prompt: {
          ar: "خذ مهمة مقترحة لوكيل وارسم خطواتها الثابتة بكود ونموذج في نقاط محددة وقارن خطرًا وكلفة.",
          en: "Take a proposed agent task, draw its fixed steps in code with model at set points, compare risk and cost.",
        },
        requirements: {
          ar: ["رسم سير حتمي كامل", "مقارنة خطر وكلفة مبررة"],
          en: [
            "Complete deterministic workflow drawing",
            "Justified risk and cost comparison",
          ],
        },
        hint: {
          ar: "اسأل أين المسار مجهول فعلًا وأين هو معروف متنكر.",
          en: "Ask where the path is truly unknown and where it is known in disguise.",
        },
        solution: {
          language: "python",
          code: 'workflow = ["extract_invoice", "validate_totals", "save_db", "notify_user"]\nprint(" -> ".join(workflow), "| model only in step 1")',
          explanation: {
            ar: "سير حتمي بنموذج في خطوة واحدة أسلم من وكيل حر.",
            en: "Deterministic workflow with model in one step is safer than a free agent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وكيل حلقة تخطيط وفعل وملاحظة حول نموذج لا نموذج جديد.",
      "حدود خطوات وميزانية وأدوات ضيقة تفرض بالكود خارج النموذج.",
      "موافقة بشرية عند عتبة أثر أو لا تراجع موثقة بدليل.",
      "ذاكرة منظمة مفصولة لكل مستخدم وقابلة حذف ومراجعة.",
      "مسار معروف يعني سيرًا حتميًا أبسط وأسلم من وكيل حر.",
    ],
    takeawaysEn: [
      "An agent is a plan-act-observe loop around a model, not a new model.",
      "Step limits, budgets, narrow tools are enforced by code outside the model.",
      "Human approval at impact or irreversibility threshold, documented with evidence.",
      "Structured memory isolated per user, deletable and reviewable.",
      "Known path means deterministic workflow, simpler and safer than a free agent.",
    ],
    glossary: [
      {
        term: "الوكيل (Agent)",
        definition: {
          ar: "نموذج في حلقة تخطيط وأدوات وملاحظة نحو هدف.",
          en: "Model in a planning, tools, observation loop toward a goal.",
        },
      },
      {
        term: "التفكير والفعل (ReAct)",
        definition: {
          ar: "تناوب استدلال وفعل أداة وملاحظة نتيجة.",
          en: "Alternating reasoning, tool action, and result observation.",
        },
      },
      {
        term: "سير العمل الحتمي (Deterministic Workflow)",
        definition: {
          ar: "خطوات كود ثابتة ونموذج في نقاط محددة فقط.",
          en: "Fixed code steps with a model only at set points.",
        },
      },
      {
        term: "الموافقة البشرية (Human-in-the-Loop)",
        definition: {
          ar: "إنسان يوافق قبل فعل مؤثر مقترح من نظام.",
          en: "Human approving before a system-proposed impactful action.",
        },
      },
      {
        term: "الحلقة الهاربة (Runaway Loop)",
        definition: {
          ar: "تكرار وكيل بلا تقدم يحرق كلفة ووقتًا.",
          en: "Agent repetition without progress burning cost and time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Agent with hard external limits\nresult = run_agent(goal, tools=READ_ONLY, max_steps=10,\n                   token_budget=30_000, approval_threshold=100)\nlog_steps(result.trace)",
    quiz: [
      {
        questionAr:
          "مهمة استخراج وتحقق وحفظ وإشعار بخطوات ثابتة. معمارية أنسب؟",
        questionEn:
          "Extract, validate, save, notify in fixed steps. Best architecture?",
        optionsAr: [
          "وكيل حر بأدوات كثيرة",
          "وكلاء متعددون",
          "سير عمل حتمي ونموذج في خطوة استخراج",
          "حلقة بلا حد",
        ],
        optionsEn: [
          "Free agent with many tools",
          "Multiple agents",
          "Deterministic workflow, model at extraction step",
          "Unbounded loop",
        ],
        answer: 2,
        explanationAr: "مسار معروف لا يحتاج تكيف وكيل ومخاطره.",
        explanationEn: "Known path needs no agent adaptation or its risks.",
      },
      {
        questionAr: "وكيل يعيد البحث نفسه ثلاث مرات ويحرق رموزًا. ضابط واجب؟",
        questionEn:
          "Agent repeats same search three times burning tokens. Required control?",
        optionsAr: [
          "مطالبة أطول",
          "حرارة أعلى",
          "أدوات أكثر",
          "كشف تكرار وميزانية صلبة بالكود وتقرير جزئي",
        ],
        optionsEn: [
          "Longer prompt",
          "Higher temperature",
          "More tools",
          "Repetition detection and hard code budget with partial report",
        ],
        answer: 3,
        explanationAr: "حدود خارجية بالكود توقف حلقة لا وعد مطالبة.",
        explanationEn: "External code limits stop loops, not prompt promises.",
      },
      {
        questionAr: "وكيل يقترح تعويضًا ماليًا كبيرًا لعميل. خطوة قبل تنفيذ؟",
        questionEn:
          "Agent proposes a large customer compensation. Step before execution?",
        optionsAr: [
          "موافقة بشرية بدليل ومبلغ وسبب موثقة",
          "تنفيذ فوري",
          "سؤال النموذج تأكيدًا",
          "إخفاء عن الفريق",
        ],
        optionsEn: [
          "Human approval with evidence, amount, documented reason",
          "Immediate execution",
          "Ask model to confirm",
          "Hide from team",
        ],
        answer: 0,
        explanationAr: "أثر مالي عند عتبة موافقة بشرية حقيقية لا طقسية.",
        explanationEn:
          "Financial impact at a real, not ritual, human approval threshold.",
      },
      {
        questionAr: "ذاكرة وكيل تخلط حقائق مستخدمين مختلفين. خلل وإصلاح؟",
        questionEn: "Agent memory mixes different users' facts. Flaw and fix?",
        optionsAr: [
          "ذاكرة أطول",
          "فصل ذاكرة وصلاحية كل مستخدم وحذف عند طلب",
          "تضمين أكبر",
          "حرارة صفر",
        ],
        optionsEn: [
          "Longer memory",
          "Isolate each user's memory and permission, delete on request",
          "Bigger embedding",
          "Temperature zero",
        ],
        answer: 1,
        explanationAr: "ذاكرة مشتركة تسرب خصوصية وتلوث قرارات.",
        explanationEn:
          "Shared memory leaks privacy and contaminates decisions.",
      },
    ],
  },
  {
    slug: "multi-agent-workflows-orchestration",
    titleAr:
      "الوكلاء المتعددون وتنسيق سير العمل (Multi-Agent Workflows): تخصص وتنسيق دون فوضى مكلفة",
    titleEn:
      "Multi-agent workflows and orchestration: specialization and coordination without costly chaos",
    summaryAr:
      "وكلاء متعددون متخصصون ككاتب ومراجع وباحث ينسقهم مشرف (Orchestrator) قد يرفعون جودة مهام معقدة، لكنهم يضاعفون كلفة وزمنًا ونقاط فشل وتنسيقًا. نفهم أنماط مشرف وعامل وخط أنابيب ومراجعة نقدية، وحالة مشتركة منظمة، ومتى يكفي وكيل واحد أو سير حتمي، بقياس مكسب حقيقي لا إبهار عدد وكلاء.",
    summaryEn:
      "Multiple specialized agents—writer, reviewer, researcher—coordinated by an orchestrator can raise complex-task quality, but multiply cost, latency, failure points, and coordination. We learn orchestrator-worker, pipeline, and critical-review patterns, structured shared state, and when one agent or deterministic workflow suffices, measuring real gain not agent-count dazzle.",
    duration: "55 دقيقة",
    source: "https://www.anthropic.com/engineering/building-effective-agents",
    prerequisitesAr: [
      "الدرس السابق: وكيل واحد وحدود وموافقة وسير حتمي.",
      "مهمة معقدة متعددة تخصصات كتقرير بحثي أو مراجعة كود.",
      "قاعدة: تعقيد إضافي يحتاج مكسبًا مقاسًا يبرره.",
    ],
    prerequisitesEn: [
      "Previous lesson: single agent, limits, approval, deterministic workflow.",
      "Complex multi-specialty task like research report or code review.",
      "Rule: added complexity needs measured gain justifying it.",
    ],
    objectivesAr: [
      "تمييز أنماط مشرف وعامل وخط أنابيب ومراجعة نقدية واختيارها.",
      "تصميم حالة مشتركة منظمة بين وكلاء بدل محادثة حرة فوضوية.",
      "تحديد أدوار وحدود أدوات وصلاحيات كل وكيل متخصص.",
      "قياس مكسب تعدد وكلاء مقابل وكيل واحد كلفة وجودة وزمنًا.",
      "منع حلقات مراجعة لا تنتهي بحد جولات ومعيار قبول واضح.",
    ],
    objectivesEn: [
      "Distinguish orchestrator-worker, pipeline, critical-review patterns and choose.",
      "Design structured shared state between agents instead of chaotic free chat.",
      "Define each specialized agent's role, tool limits, and permissions.",
      "Measure multi-agent gain versus single agent in cost, quality, latency.",
      "Prevent endless review loops with round limits and clear acceptance criteria.",
    ],
    explanationAr: [
      "نمط المشرف والعامل (Orchestrator-Worker): مشرف يفكك هدفًا لمهام فرعية ويوزعها على وكلاء متخصصين بأدوات ضيقة ثم يجمع نتائجهم ويتحقق. باحث يجمع مصادر، ومحلل يقارن، وكاتب يصيغ، ومراجع يدقق ادعاءات بمصادرها. التخصص يسمح مطالبات وأدوات وحدود مختلفة لكل دور، والتوازي يختصر زمنًا حين مهام مستقلة فعلًا.",
      "خط الأنابيب (Pipeline) تسلسل مراحل ثابت: استخراج ثم تصنيف ثم صياغة ثم مراجعة، كل مرحلة مخرج منظم مدخل تالية. هو سير حتمي بوكلاء أو نداءات متخصصة في مراحل، أسهل اختبارًا وتشخيصًا من مشرف حر يقرر توزيعًا كل مرة. المراجعة النقدية (Critic) وكيل يفحص مخرج آخر بمعايير قبول ويعيده بملاحظات محددة بحد جولات، فيرفع جودة حيث خطأ قابل كشف بمعيار واضح.",
      "الحالة المشتركة (Shared State) منظمة لا محادثة حرة: مهام وحالتها وحقائق ومصادر وقرارات ومسودات في مخطط واضح يقرأ كل وكيل ما يحتاجه ويكتب في حقوله المسموحة. محادثة وكلاء حرة طويلة تستهلك سياقًا وتخفي مسؤولية وتكرر عملًا وتنحرف. حالة منظمة تجعل تقدمًا وفشلًا وتدقيقًا مرئيين وقابلين لاستئناف بعد انقطاع.",
      "تعدد الوكلاء يضاعف نداءات وكلفة وزمنًا واحتمال خطأ تنسيق: مشرف يوزع خطأ، وعامل يكرر آخر، ومراجع يوافق مجاملة أو يرفض بلا نهاية. ابدأ بوكيل واحد أو خط أنابيب بسيط وقس جودة وكلفة، ولا تضف وكيلًا إلا مكسب مقاس على مجموعة تقييم يفوق كلفته. عدد الوكلاء ليس مؤشر تقدم؛ نتيجة مقاسة بكلفة معقولة هي التقدم.",
    ],
    explanationEn: [
      "Orchestrator-worker pattern: an orchestrator decomposes a goal into subtasks, distributes to specialized agents with narrow tools, then aggregates and verifies results. A researcher gathers sources, analyst compares, writer drafts, reviewer checks claims against sources. Specialization allows different prompts, tools, and limits per role; parallelism cuts time when tasks are truly independent.",
      "Pipeline is fixed stage sequence: extract, classify, draft, review, each stage's structured output feeding the next. It is deterministic workflow with specialized agents or calls at stages, easier to test and diagnose than a free orchestrator deciding distribution each time. A critic agent checks another's output against acceptance criteria, returning specific notes with a round limit, raising quality where error is detectable by clear criteria.",
      "Shared state is structured, not free chat: tasks and status, facts, sources, decisions, drafts in a clear schema each agent reads what it needs and writes only its allowed fields. Long free agent chat consumes context, hides responsibility, duplicates work, drifts. Structured state makes progress, failure, and audit visible and resumable after interruption.",
      "Multi-agent multiplies calls, cost, latency, and coordination error probability: orchestrator misdistributes, worker duplicates another, critic approves flatteringly or rejects endlessly. Start with one agent or simple pipeline, measure quality and cost, add an agent only for measured evaluation gain exceeding its cost. Agent count is not a progress metric; measured result at reasonable cost is.",
    ],
    sections: [
      {
        title: {
          ar: "تقرير بحثي بمشرف وعمال متخصصين",
          en: "Research report with orchestrator and specialized workers",
        },
        paragraphs: {
          ar: [
            "مشرف يفكك تقرير سوق لمهام مصادر وأسعار ومنافسين يوزعها متوازية على باحثين قراءة فقط، ثم محلل يقارن بجدول، وكاتب يصيغ، ومراجع يدقق كل رقم بمصدره. كل عامل أدواته وحدوده، والمشرف يجمع حالة منظمة لا محادثات مبعثرة، وموافقة بشرية قبل نشر خارجي.",
            "توازٍ ينفع مهام مستقلة، أما مهام تعتمد نتائج بعضها فتسلسلها أصدق من توازٍ يبني على افتراضات لم تثبت بعد.",
          ],
          en: [
            "An orchestrator decomposes a market report into source, price, and competitor tasks distributed in parallel to read-only researchers, then an analyst compares in a table, writer drafts, reviewer checks every number against its source. Each worker has its tools and limits; the orchestrator aggregates structured state, not scattered chats; human approval before external publication.",
            "Parallelism helps independent tasks; tasks depending on each other's results sequence more honestly than parallelism building on unproven assumptions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins below so this sketch runs on its own; production swaps in the real service.\nREAD_ONLY = {\"search\", \"read\"}\ndef run_parallel_workers(subtasks, tools):\n    return [[\"fact-a\"], [\"fact-b\"], [\"fact-c\"]]\ndef merge_facts(results):\n    return [fact for group in results for fact in group]\ndef writer_agent(state):\n    return \"draft from facts\"\n# Orchestrator distributes independent subtasks, aggregates state\nstate = {\"tasks\": [], \"facts\": [], \"sources\": [], \"draft\": None}\nsubtasks = [\"gather_sources\", \"compare_prices\", \"profile_competitors\"]\nresults = run_parallel_workers(subtasks, tools=READ_ONLY)\nstate[\"facts\"] = merge_facts(results)\nstate[\"draft\"] = writer_agent(state)\nprint(len(state[\"facts\"]), \"facts in structured state\")",
          explanation: {
            ar: "حالة منظمة تجمع عمل عمال متوازين بلا فوضى محادثة.",
            en: "Structured state aggregates parallel workers without chat chaos.",
          },
          expectedOutput: "3 facts in structured state",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: توازٍ لمهام مستقلة فقط",
            en: "Note: parallelism for independent tasks only",
          },
          body: {
            ar: "مهام مترابطة متوازية تبني على افتراضات وتضاعف إعادة عمل عند تغير نتيجة أساسية.",
            en: "Dependent parallel tasks build on assumptions and multiply rework when a core result changes.",
          },
        },
      },
      {
        title: {
          ar: "مراجع نقدي بمعايير قبول وحد جولات",
          en: "A critic with acceptance criteria and round limit",
        },
        paragraphs: {
          ar: [
            "مراجع يفحص مسودة بمعايير: كل رقم مصدره، لا ادعاء بلا دليل، طول ضمن حد، نبرة مناسبة، ويعيد ملاحظات محددة قابلة إصلاح. جولتان كحد أقصى ثم تصعيد بشري إن لم تقبل، حتى لا تدور كتابة ومراجعة في حلقة مجاملة أو عناد تحرق كلفة.",
            "مراجع بنفس نموذج الكاتب ومطالبته قد يشاركه عماه؛ معايير فحص مختلفة وأدوات تحقق مصدر وأحيانًا نموذج مختلف تجعل النقد حقيقيًا لا صدى.",
          ],
          en: [
            "A critic checks a draft by criteria: every number sourced, no unsupported claim, length within limit, suitable tone, returning specific fixable notes. Two rounds maximum then human escalation if unaccepted, so writing and review never loop in flattery or stubbornness burning cost.",
            "A critic with the writer's same model and prompt may share its blindness; different check criteria, source-verification tools, sometimes a different model make critique real, not echo.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins below so this sketch runs on its own; production swaps in the real service.\nfrom types import SimpleNamespace\ndraft = \"first draft\"\ndef critic(draft, criteria):\n    return SimpleNamespace(accepted=True, notes=[])\ndef revise(draft, notes): return draft\ndef escalate_to_human(draft, notes): print(\"escalated\")\n# Critic loop with acceptance criteria and hard round limit\nfor round_no in range(2):\n    verdict = critic(draft, criteria=[\"numbers_sourced\", \"no_unsupported_claims\"])\n    if verdict.accepted:\n        break\n    draft = revise(draft, verdict.notes)\nelse:\n    escalate_to_human(draft, verdict.notes)\nprint(\"accepted\" if verdict.accepted else \"escalated\")",
          explanation: {
            ar: "حد جولات وتصعيد بشري يمنعان حلقة مراجعة لا تنتهي.",
            en: "Round limit and human escalation prevent endless review loops.",
          },
          expectedOutput: "accepted",
        },
        table: {
          title: {
            ar: "قرار: نمط تنسيق بحسب طبيعة مهمة",
            en: "Decision: coordination pattern by task nature",
          },
          headers: {
            ar: ["طبيعة المهمة", "النمط", "سبب"],
            en: ["Task nature", "Pattern", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "مهام فرعية مستقلة",
                "مشرف وعمال متوازون",
                "زمن أقل وتخصص",
              ],
              cellsEn: [
                "Independent subtasks",
                "Orchestrator and parallel workers",
                "Less time, specialization",
              ],
            },
            {
              cellsAr: [
                "مراحل ثابتة متسلسلة",
                "خط أنابيب منظم",
                "اختبار وتشخيص أسهل",
              ],
              cellsEn: [
                "Fixed sequential stages",
                "Structured pipeline",
                "Easier testing and diagnosis",
              ],
            },
            {
              cellsAr: [
                "خطأ قابل كشف بمعيار",
                "كاتب ومراجع نقدي",
                "جودة بحد جولات",
              ],
              cellsEn: [
                "Error detectable by criteria",
                "Writer and critic",
                "Quality with round limit",
              ],
            },
            {
              cellsAr: [
                "مهمة بسيطة واضحة",
                "نداء واحد أو وكيل واحد",
                "كلفة وتعقيد أدنى",
              ],
              cellsEn: [
                "Simple clear task",
                "Single call or one agent",
                "Lowest cost and complexity",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: معايير قبول قبل مراجع",
            en: "Tip: acceptance criteria before a critic",
          },
          body: {
            ar: "مراجع بلا معايير ذوق متقلب؛ معايير قابلة فحص تجعل ملاحظاته إصلاحًا محددًا.",
            en: "A critic without criteria is shifting taste; checkable criteria make its notes specific fixes.",
          },
        },
      },
      {
        title: {
          ar: "وكيل واحد يكفي غالبًا: قس قبل التعدد",
          en: "One agent usually suffices: measure before multiplying",
        },
        paragraphs: {
          ar: [
            "مهمة تلخيص وتصنيف ورد قد ينجزها نداء واحد منظم أو وكيل واحد بأدوات قليلة بجودة كافية وكلفة عشرية. تعدد وكلاء لها استعراض مكلف. قارن على ذهبية: جودة وكلفة وزمن وفشل، واختر أبسط معمارية تجتاز معيار قبول منتجك بثقة.",
            "تعقيد يضاف لاحقًا بقياس أسهل من تعقيد مبكر يصان بلا مكسب مثبت ويخفي مواضع فشل متداخلة.",
          ],
          en: [
            "A summarize-classify-reply task may be done by one structured call or one agent with few tools at sufficient quality and tenth cost. Multi-agent for it is expensive showmanship. Compare on a golden set: quality, cost, latency, failure; choose the simplest architecture passing your product acceptance bar confidently.",
            "Complexity added later by measurement is easier than early complexity maintained without proven gain, hiding intertwined failure points.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Compare architectures on golden set before multiplying agents\noptions = {"single_call": (0.88, 0.01), "one_agent": (0.91, 0.05),\n           "multi_agent": (0.93, 0.22)}\nfor name, (quality, cost) in options.items():\n    print(f"{name:12s} quality={quality:.0%} cost=${cost}")',
          explanation: {
            ar: "مكسب جودة صغير بكلفة مضاعفة قرار منتج لا إبهار.",
            en: "Small quality gain at multiplied cost is a product decision, not dazzle.",
          },
          expectedOutput: "single_call  quality=88% cost=$0.01\none_agent    quality=91% cost=$0.05\nmulti_agent  quality=93% cost=$0.22",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وكلاء يتحادثون بحرية فوضى مكلفة",
            en: "Warning: freely chatting agents are costly chaos",
          },
          body: {
            ar: "حالة منظمة وأدوار وحدود وحد جولات، أو لا تعدد وكلاء في إنتاج مسؤول.",
            en: "Structured state, roles, limits, round caps—or no multi-agent in responsible production.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعدد وكلاء استعراضًا",
          en: "Mistake: multi-agent as showmanship",
        },
        body: {
          ar: "كلفة وزمن وفشل مضاعف بلا مكسب مقاس؛ أبسط معمارية تجتاز قبولًا.",
          en: "Multiplied cost, latency, failure without measured gain; simplest architecture passing acceptance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محادثة وكلاء حرة حالة مشتركة",
          en: "Mistake: free agent chat as shared state",
        },
        body: {
          ar: "سياق يضيع ومسؤولية تخفى وعمل يكرر؛ حالة منظمة بحقول وصلاحيات كتابة.",
          en: "Context lost, responsibility hidden, work duplicated; structured state with fields and write permissions.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مراجعة بلا حد جولات أو معايير",
          en: "Mistake: review without round limit or criteria",
        },
        body: {
          ar: "حلقة مجاملة أو عناد تحرق كلفة؛ معايير قبول وحد وتصعيد بشري.",
          en: "Flattery or stubbornness loop burns cost; acceptance criteria, cap, human escalation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم مشرفًا وعمالًا لتقرير",
          en: "Exercise: design orchestrator and workers for a report",
        },
        prompt: {
          ar: "فكك تقريرًا لمهام مستقلة ومتسلسلة وحدد أدوات كل عامل وحالة مشتركة وموافقة نشر.",
          en: "Decompose a report into independent and sequential tasks; define each worker's tools, shared state, publication approval.",
        },
        requirements: {
          ar: ["تفكيك مهام بأدوات وحدود", "حالة منظمة وموافقة أثر"],
          en: [
            "Task decomposition with tools and limits",
            "Structured state and impact approval",
          ],
        },
        hint: {
          ar: "علّم مهام متوازية مستقلة فعلًا ومتسلسلة معتمدة بصدق.",
          en: "Mark truly independent parallel tasks and honestly dependent sequential ones.",
        },
        solution: {
          language: "python",
          code: 'plan = {"parallel": ["sources", "prices"], "sequential": ["analyze", "write", "review"],\n        "approval": "human before publish"}\nprint(plan)',
          explanation: {
            ar: "تفكيك صادق استقلالًا واعتمادًا أساس تنسيق ناجح.",
            en: "Honest independence and dependency decomposition grounds successful coordination.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قارن وكيلًا واحدًا بمتعدد قياسًا",
          en: "Exercise: compare single vs multi-agent by measurement",
        },
        prompt: {
          ar: "شغّل مهمة على معماريتين بمجموعة حالات وقارن جودة وكلفة وزمنًا وفشلًا وقرر.",
          en: "Run a task on two architectures over a case set; compare quality, cost, latency, failure; decide.",
        },
        requirements: {
          ar: ["جدول مقارنة بأربعة مقاييس", "قرار أبسط معمارية مبرر"],
          en: [
            "Comparison table with four metrics",
            "Justified simplest-architecture decision",
          ],
        },
        hint: {
          ar: "ضمّن كلفة تنسيق وفشل وكلاء في حساب متعدد لا جودة فقط.",
          en: "Include coordination cost and agent failure in multi accounting, not quality only.",
        },
        solution: {
          language: "python",
          code: 'for name, q, c, t in [("single", .91, .05, 4), ("multi", .93, .22, 11)]:\n    print(name, f"quality={q:.0%} cost=${c} time={t}s")',
          explanation: {
            ar: "مقارنة كاملة تمنع شراء جودة صغيرة بكلفة كبيرة.",
            en: "Full comparison prevents buying small quality at large cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشرف وعمال تخصص وتوازٍ لمهام مستقلة فعلًا.",
      "خط أنابيب مراحل ثابتة أسهل اختبارًا من مشرف حر.",
      "مراجع نقدي بمعايير قبول وحد جولات وتصعيد بشري.",
      "حالة مشتركة منظمة لا محادثة وكلاء حرة فوضوية.",
      "أبسط معمارية تجتاز قبولًا بمكسب مقاس تتفوق على عدد وكلاء.",
    ],
    takeawaysEn: [
      "Orchestrator-workers give specialization and parallelism for truly independent tasks.",
      "Fixed-stage pipeline tests easier than a free orchestrator.",
      "Critic with acceptance criteria, round limit, human escalation.",
      "Structured shared state, never chaotic free agent chat.",
      "Simplest architecture passing acceptance with measured gain beats agent count.",
    ],
    glossary: [
      {
        term: "المشرف (Orchestrator)",
        definition: {
          ar: "منسق يفكك هدفًا ويوزع مهام ويجمع نتائج.",
          en: "Coordinator decomposing a goal, distributing tasks, aggregating results.",
        },
      },
      {
        term: "العامل المتخصص (Worker Agent)",
        definition: {
          ar: "وكيل بدور وأدوات ضيقة لمهمة فرعية محددة.",
          en: "Agent with narrow role and tools for a specific subtask.",
        },
      },
      {
        term: "خط الأنابيب (Pipeline)",
        definition: {
          ar: "مراحل ثابتة متسلسلة مخرج كل منها مدخل تالية.",
          en: "Fixed sequential stages, each output feeding the next.",
        },
      },
      {
        term: "المراجع النقدي (Critic)",
        definition: {
          ar: "وكيل يفحص مخرجًا بمعايير قبول ويعيد ملاحظات.",
          en: "Agent checking output against acceptance criteria, returning notes.",
        },
      },
      {
        term: "الحالة المشتركة (Shared State)",
        definition: {
          ar: "مخطط منظم لمهام وحقائق وقرارات بين وكلاء.",
          en: "Structured schema of tasks, facts, decisions among agents.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Multi-agent only with measured gain over simpler baseline\nresult = orchestrator.run(goal, workers=specialists, state=shared_state,\n                          max_rounds=2, budget=hard_budget)\nassert beats_baseline(result, golden_set)",
    quiz: [
      {
        questionAr: "مهام فرعية مستقلة بحثية بطيئة تسلسليًا. نمط مناسب؟",
        questionEn:
          "Independent research subtasks slow sequentially. Suitable pattern?",
        optionsAr: [
          "مشرف وعمال متوازون قراءة فقط بحالة منظمة",
          "مراجع وحيد",
          "محادثة حرة",
          "حلقة بلا حد",
        ],
        optionsEn: [
          "Orchestrator and parallel read-only workers with structured state",
          "Single critic",
          "Free chat",
          "Unbounded loop",
        ],
        answer: 0,
        explanationAr: "استقلال مهام يجعل توازيًا وتخصصًا مكسب زمن حقيقيًا.",
        explanationEn:
          "Task independence makes parallelism and specialization real time gain.",
      },
      {
        questionAr: "كاتب ومراجع يدوران عشر جولات بلا قبول. ضابط مفقود؟",
        questionEn:
          "Writer and critic loop ten rounds without acceptance. Missing control?",
        optionsAr: [
          "نموذج أكبر",
          "معايير قبول وحد جولات وتصعيد بشري",
          "حرارة أعلى",
          "وكلاء أكثر",
        ],
        optionsEn: [
          "Bigger model",
          "Acceptance criteria, round limit, human escalation",
          "Higher temperature",
          "More agents",
        ],
        answer: 1,
        explanationAr: "نقد بلا معيار وحد حلقة كلفة لا جودة.",
        explanationEn:
          "Critique without criteria and cap is a cost loop, not quality.",
      },
      {
        questionAr:
          "وكلاء يتبادلون محادثة طويلة ويكررون عملًا ويضيع سياق. إصلاح معماري؟",
        questionEn:
          "Agents exchange long chat, duplicate work, lose context. Architectural fix?",
        optionsAr: [
          "محادثة أطول",
          "وكلاء أكثر",
          "حالة مشتركة منظمة بحقول وصلاحيات كتابة ومهام واضحة",
          "بذرة ثابتة",
        ],
        optionsEn: [
          "Longer chat",
          "More agents",
          "Structured shared state with fields, write permissions, clear tasks",
          "Fixed seed",
        ],
        answer: 2,
        explanationAr: "حالة منظمة تجعل تقدمًا ومسؤولية مرئيين وقابلين تدقيق.",
        explanationEn:
          "Structured state makes progress and responsibility visible and auditable.",
      },
      {
        questionAr:
          "متعدد وكلاء جودة 93% بكلفة أربعة أضعاف وكيل واحد 91%. قرار مهني؟",
        questionEn:
          "Multi-agent 93% quality at four times cost of single agent 91%. Professional decision?",
        optionsAr: [
          "متعدد دائمًا لأنه أحدث",
          "احذف قياسًا",
          "أضف وكيلًا ثالثًا",
          "قارن أثر جودة بكلفة وزمن وفشل على قبول منتج واختر أبسط كافٍ",
        ],
        optionsEn: [
          "Multi always, it is newer",
          "Delete measurement",
          "Add a third agent",
          "Compare quality impact against cost, latency, failure on product acceptance; choose simplest sufficient",
        ],
        answer: 3,
        explanationAr: "مكسب صغير بكلفة كبيرة قد لا يبرر تعقيدًا ومخاطرة.",
        explanationEn:
          "Small gain at large cost may not justify complexity and risk.",
      },
    ],
  },
  {
    slug: "fine-tuning-lora-datasets",
    titleAr:
      "الضبط الدقيق وLoRA (Fine-Tuning & LoRA): تخصيص سلوك النموذج ببياناتك دون إعادة تدريب عملاق",
    titleEn:
      "Fine-tuning and LoRA: customizing model behavior with your data without retraining a giant",
    summaryAr:
      "الضبط الدقيق (Fine-Tuning) يعدّل أوزان نموذج ببيانات أمثلة خاصة فيتعلم أسلوبًا وصيغة ومهمة ضيقة بثبات، وLoRA يدرّب محولات صغيرة منخفضة الرتبة بدل كل الأوزان بكلفة وذاكرة أقل. قراره بعد مطالبة واسترجاع، ونجاحه ببيانات نظيفة وتقييم محتجَب وحذر نسيان كارثي وتسرب بيانات حساسة في أوزان.",
    summaryEn:
      "Fine-tuning adjusts model weights with specialized example data, learning style, format, and narrow tasks stably; LoRA trains small low-rank adapters instead of all weights at lower cost and memory. Its decision comes after prompting and retrieval; success needs clean data, held-out evaluation, and caution about catastrophic forgetting and sensitive data leaking into weights.",
    duration: "60 دقيقة",
    source: "https://arxiv.org/abs/2106.09685",
    prerequisitesAr: [
      "دروس مطالبات واسترجاع ومواءمة وضبط تعليمات.",
      "بيانات أمثلة مهمة ضيقة أو محاكاة نظيفة للتمرين.",
      "قاعدة: ضبط سلوك لا حقائق متغيرة تسترجع بوثائق.",
    ],
    prerequisitesEn: [
      "Prompting, retrieval, alignment, and SFT lessons.",
      "Narrow-task example data or clean simulation for exercises.",
      "Rule: tune behavior, not changing facts retrieved from documents.",
    ],
    objectivesAr: [
      "قرار ضبط دقيق مقابل مطالبة واسترجاع بحسب سلوك وحقائق.",
      "بناء مجموعة بيانات أمثلة نظيفة متنوعة مقسمة تدريبًا وتقييمًا محتجَبًا.",
      "شرح LoRA محولات منخفضة رتبة وكلفة وذاكرة أقل وتبديل مهام.",
      "قياس ضبط على محتجَب ومقارنة أساس مطالبة قبل اعتماد.",
      "حذر نسيان كارثي وتسرب حساس وانحياز بيانات في أوزان.",
    ],
    objectivesEn: [
      "Decide fine-tuning vs prompting and retrieval by behavior vs facts.",
      "Build clean varied example dataset split into training and held-out evaluation.",
      "Explain LoRA low-rank adapters, lower cost and memory, task switching.",
      "Measure tuning on held-out data and compare prompt baseline before adopting.",
      "Guard against catastrophic forgetting, sensitive leakage, data bias in weights.",
    ],
    explanationAr: [
      "الضبط الدقيق (Fine-Tuning) يكمل تدريب نموذج على أمثلة مدخل ومخرج مثالي لمهمتك فيتغير سلوكه بثبات: صيغة رد دعم بأسلوب شركتك، تصنيف تذاكر بفئاتك، استخراج بنمط ثابت. هو تعليم سلوك ومهارة ضيقة لا زرع حقائق متغيرة؛ سياسة تتحدث شهريًا تسترجع بوثائق، بينما نبرة وصيغة ثابتتان تضبطان. ابدأ مطالبة وأمثلة واسترجاعًا وقس، فإذا بقي فشل سلوكي ثابت رغمها صار ضبط مرشحًا مبررًا.",
      "بيانات الضبط وقود وسم معًا: أمثلة نظيفة متنوعة تمثل مدخلات إنتاج حقيقية بلهجاتها وحالاتها الحدودية، مخرجات مثالية متسقة راجعها خبراء، بلا بيانات حساسة أو مكررة أو متناقضة. قسم محتجَب (Held-Out) لا يرى التدريب أبدًا يقيس تعميمًا حقيقيًا، وتسرب أمثلة التقييم للتدريب يكذب الدرجات. مئات أمثلة متقنة قد تفوق آلافًا رديئة متناقضة تعلّم فوضى بثقة.",
      "LoRA (Low-Rank Adaptation) يجمد أوزان النموذج الأصلية ويدرّب مصفوفات محول صغيرة منخفضة الرتبة تضاف لطبقات مختارة، فيقل عدد معاملات مدربة وذاكرة وكلفة بحدة، ويصبح المحول ملفًا صغيرًا يبدل بين مهام فوق نموذج أساسي واحد. QLoRA يضغط نموذجًا أساسيًا مكممًا أثناء تدريب محول فيتيح ضبط نماذج كبيرة على عتاد متواضع نسبيًا.",
      "مخاطر ضبط: نسيان كارثي (Catastrophic Forgetting) يضعف قدرات عامة خارج مهمة، وانحياز بيانات يرسخ تمييزًا، وبيانات حساسة قد تحفظ وتسترجع بمطالبات استخراج، وضبط مفرط يحفظ أمثلة حرفيًا ويفشل تعميمًا. قيّم محتجَبًا وقدرات عامة وسلامة قبل وبعد، ووثق بيانات ونسخًا، واختبر استخراج حساس، واحتفظ نموذجًا أساسيًا للتراجع عند تراجع مقاس.",
    ],
    explanationEn: [
      "Fine-tuning continues training a model on input and ideal-output examples for your task, stably changing behavior: support reply format in company style, ticket classification in your categories, fixed-pattern extraction. It teaches behavior and narrow skill, not implanting changing facts; a monthly-updated policy is retrieved from documents, while fixed tone and format are tuned. Start with prompting, examples, retrieval and measure; if stable behavioral failure remains, tuning becomes a justified candidate.",
      "Tuning data is fuel and poison together: clean varied examples representing real production inputs in their dialects and edge cases, consistent ideal outputs expert-reviewed, no sensitive, duplicated, or contradictory data. A held-out split never seen in training measures true generalization; evaluation leakage into training falsifies scores. Hundreds of excellent examples can beat thousands of poor contradictory ones teaching confident chaos.",
      "LoRA freezes original model weights and trains small low-rank adapter matrices added to selected layers, sharply reducing trained parameters, memory, and cost; the adapter becomes a small file switchable between tasks atop one base model. QLoRA compresses a quantized base during adapter training, enabling large-model tuning on relatively modest hardware.",
      "Tuning risks: catastrophic forgetting weakening general abilities outside the task, data bias entrenching discrimination, sensitive data memorized and extractable by probing prompts, overfitting memorizing examples literally and failing generalization. Evaluate held-out, general ability, and safety before and after; document data and versions; test sensitive extraction; keep the base model for rollback on measured regression.",
    ],
    sections: [
      {
        title: {
          ar: "قرار ضبط: سلوك ثابت أم حقائق متغيرة؟",
          en: "Tuning decision: fixed behavior or changing facts?",
        },
        paragraphs: {
          ar: [
            "ردود دعم بصيغة ونبرة شركتك تفشل رغم مطالبة وأمثلة: مرشح ضبط سلوك. إجابات سياسة تتغير شهريًا تفشل: مرشح استرجاع وثائق لا ضبط يحفظ قديمًا. خلط الحاجتين ينتج نموذجًا مضبوطًا يهلوس حقائق بثقة أسلوب جميل، أخطر من فشل واضح.",
            "جدول قرار قبل أي تدريب: ما الفشل المقاس؟ هل جربت مطالبة واسترجاعًا؟ هل بيانات نظيفة كافية؟ هل تقييم محتجَب جاهز؟ غياب إجابة يعني تأجيل ضبط لا بدءه.",
          ],
          en: [
            "Support replies in company format and tone failing despite prompt and examples: behavior-tuning candidate. Monthly-changing policy answers failing: document-retrieval candidate, not tuning memorizing old facts. Mixing the two needs yields a tuned model hallucinating facts in beautiful style, more dangerous than clear failure.",
            "A decision table before any training: what measured failure? Tried prompt and retrieval? Enough clean data? Held-out evaluation ready? Missing answers mean postponing tuning, not starting it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Decision gate before fine-tuning\ngate = {"measured_behavior_failure": True, "prompt_tried": True,\n        "retrieval_tried": True, "clean_data_ready": True,\n        "heldout_ready": False}\nprint("tune" if all(gate.values()) else "not yet:", [k for k,v in gate.items() if not v])',
          explanation: {
            ar: "بوابة قرار تمنع ضبطًا استعراضيًا قبل أساسيات مقاسة.",
            en: "A decision gate prevents showy tuning before measured basics.",
          },
          expectedOutput: "not yet: ['heldout_ready']",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ضبط سلوك واسترجاع حقائق",
            en: "Note: tune behavior, retrieve facts",
          },
          body: {
            ar: "قاعدة ذهبية تحسم أغلب قرارات ضبط مقابل RAG في منتجات حقيقية.",
            en: "A golden rule deciding most tuning versus RAG decisions in real products.",
          },
        },
      },
      {
        title: {
          ar: "بيانات أمثلة نظيفة ومحتجَب صادق",
          en: "Clean example data and honest held-out set",
        },
        paragraphs: {
          ar: [
            "اجمع أمثلة من مهام حقيقية منقحة خصوصية، نوّع لهجات وحالات حدودية ورفضًا مهذبًا، وراجع مخرجات مثالية بخبراء مجال لا بنموذج وحده يولد ويراجع نفسه. ازل تكرارًا وتناقض تسميات، ووثق مصدر كل مثال وترخيصه وموافقة استخدام بيانات عملاء إن وجدت قانونيًا وأخلاقيًا.",
            "محتجَب يفصل قبل أي تنظيف يرى كل البيانات، ويقفل حتى تقييم نهائي، وإلا تسربت أنماطه لقرارات تنظيف وتدريب فكذبت درجاته. أمثلة تقييم جديدة دوريًا من إنتاج حديث تحرس انحراف توزيع.",
          ],
          en: [
            "Collect examples from real privacy-scrubbed tasks, vary dialects, edge cases, polite refusal; review ideal outputs by domain experts, not a model generating and reviewing itself. Remove duplication and label contradiction; document each example's source, license, and customer-data consent where legally and ethically required.",
            "Held-out splits before any cleaning seeing all data and locks until final evaluation, else its patterns leak into cleaning and training decisions falsifying scores. Periodically fresh evaluation examples from recent production guard distribution drift.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Split before cleaning decisions; lock held-out until final eval\nexamples = list(range(1000))\ntrain, heldout = examples[:850], examples[850:]\nprint(f"train={len(train)} heldout={len(heldout)} (locked)")',
          explanation: {
            ar: "تقسيم مبكر ومحتجَب مقفل صدق قياس تعميم.",
            en: "Early split and locked held-out make generalization measurement honest.",
          },
          expectedOutput: "train=850 heldout=150 (locked)",
        },
        table: {
          title: {
            ar: "قرار: مطالبة أم استرجاع أم ضبط؟",
            en: "Decision: prompt, retrieval, or tuning?",
          },
          headers: {
            ar: ["الفشل المقاس", "العلاج الأول", "سبب"],
            en: ["Measured failure", "First remedy", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "صيغة ونبرة لا تثبت",
                "ضبط دقيق سلوك",
                "تعليم أسلوب بأمثلة",
              ],
              cellsEn: [
                "Format and tone will not stabilize",
                "Behavior fine-tuning",
                "Teach style by examples",
              ],
            },
            {
              cellsAr: [
                "حقائق وثائق متغيرة",
                "استرجاع RAG",
                "تحديث بلا إعادة تدريب",
              ],
              cellsEn: [
                "Changing document facts",
                "RAG retrieval",
                "Update without retraining",
              ],
            },
            {
              cellsAr: [
                "تعليمات غامضة متنوعة",
                "مواصفة مطالبة وأمثلة",
                "إصلاح عقد قبل أوزان",
              ],
              cellsEn: [
                "Vague varied instructions",
                "Prompt specification and examples",
                "Fix contract before weights",
              ],
            },
            {
              cellsAr: [
                "مهمة ضيقة حجم ضخم",
                "ضبط نموذج أصغر",
                "كلفة استدلال أقل بثبات",
              ],
              cellsEn: [
                "Narrow high-volume task",
                "Tune a smaller model",
                "Lower stable inference cost",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مئات متقنة تفوق آلافًا رديئة",
            en: "Tip: hundreds excellent beat thousands poor",
          },
          body: {
            ar: "جودة أمثلة واتساقها وتنوعها أهم من حجم بيانات متناقضة تعلّم فوضى.",
            en: "Example quality, consistency, and diversity matter more than contradictory data volume teaching chaos.",
          },
        },
      },
      {
        title: {
          ar: "LoRA محول صغير فوق نموذج مجمد",
          en: "LoRA: a small adapter atop a frozen model",
        },
        paragraphs: {
          ar: [
            "محول LoRA برتبة صغيرة يدرّب جزءًا ضئيلًا من معاملات، فيخزن ملفًا صغيرًا لكل مهمة ويبدل فوق أساسي واحد: محول دعم عربي وآخر تصنيف تذاكر وآخر استخراج فواتير. تراجع عند فشل يعني حذف محول لا إعادة بناء نموذج، وتجريب نسخ محول رخيص نسبيًا يقارن بمحتجَب.",
            "رتبة محول وطبقات مستهدفة ومعدل تعلم مقابض ضبط تقاس محتجَبًا لا تكدس؛ رتبة أعلى سعة أكبر وخطر حفظ حرفي ونسيان أكبر. ابدأ صغيرًا وزد بمكسب مقاس فقط.",
          ],
          en: [
            "A small-rank LoRA adapter trains a tiny parameter fraction, storing a small file per task switchable atop one base: Arabic support adapter, ticket classification adapter, invoice extraction adapter. Rollback on failure means removing an adapter, not rebuilding a model; trying adapter versions is relatively cheap, compared on held-out data.",
            "Adapter rank, target layers, and learning rate are tuning knobs measured on held-out, not stacked; higher rank means more capacity and memorization and forgetting risk. Start small, increase only by measured gain.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# LoRA trains a small fraction of parameters (illustrative)\nbase_params = 7_000_000_000\nadapter_params = 8_000_000\nprint(f"adapter is {adapter_params/base_params:.2%} of base parameters")',
          explanation: {
            ar: "محول ضئيل نسبة معاملات يفسر كلفة وذاكرة أقل.",
            en: "A tiny adapter parameter fraction explains lower cost and memory.",
          },
          expectedOutput: "adapter is 0.11% of base parameters",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بيانات حساسة في ضبط قد تسترجع",
            en: "Warning: sensitive data in tuning may be extracted",
          },
          body: {
            ar: "لا تضبط بأسرار أو بيانات شخصية بلا ضرورة وموافقة واختبار استخراج؛ أوزان ذاكرة يصعب حذف فرد منها.",
            en: "Never tune on secrets or personal data without necessity, consent, and extraction testing; weights are memory hard to delete individuals from.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط حقائق متغيرة في أوزان",
          en: "Mistake: tuning changing facts into weights",
        },
        body: {
          ar: "سياسة قديمة تحفظ وتجاب بثقة؛ حقائق تسترجع وثائق محدثة باستشهاد.",
          en: "Old policy memorized and answered confidently; facts retrieve from updated documents with citation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم على أمثلة تدريب نفسها",
          en: "Mistake: evaluating on training examples themselves",
        },
        body: {
          ar: "حفظ حرفي يكذب تعميمًا؛ محتجَب مقفل لم يره تدريب أبدًا.",
          en: "Literal memorization falsifies generalization; locked held-out never seen in training.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بيانات حساسة بلا موافقة واختبار استخراج",
          en: "Mistake: sensitive data without consent and extraction testing",
        },
        body: {
          ar: "أوزان قد تسرب محفوظًا بمطالبات ذكية؛ تنقية وموافقة واختبار قبل نشر.",
          en: "Weights may leak memorized data to clever prompts; scrub, consent, test before release.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بوابة قرار ضبط لمهمة حقيقية",
          en: "Exercise: tuning decision gate for a real task",
        },
        prompt: {
          ar: "قيّم فشلًا مقاسًا ومحاولات مطالبة واسترجاع وبيانات نظيفة ومحتجَبًا وقرر ضبطًا أو تأجيلًا.",
          en: "Assess measured failure, prompt and retrieval attempts, clean data, held-out set; decide tune or postpone.",
        },
        requirements: {
          ar: ["جدول بوابة بخمسة شروط", "قرار مبرر بفشل مقاس"],
          en: [
            "Gate table with five conditions",
            "Decision justified by measured failure",
          ],
        },
        hint: {
          ar: "إن غاب محتجَب أو بيانات نظيفة فالقرار تأجيل بناءهما لا تدريب.",
          en: "If held-out or clean data is missing, decision is postponing to build them, not training.",
        },
        solution: {
          language: "python",
          code: 'gate = [True, True, True, False, False]\nprint("tune" if all(gate) else "postpone: build data and held-out first")',
          explanation: {
            ar: "بوابة صارمة توفر كلفة ضبط محكوم بفشل قياس.",
            en: "A strict gate saves cost of tuning doomed by measurement failure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة بيانات ضبط تصنيف تذاكر عربية",
          en: "Exercise: data plan for Arabic ticket classification tuning",
        },
        prompt: {
          ar: "صمم أمثلة بفئات ولهجات وحدود ومحتجَب ومراجعة خبراء وتنقية حساسية وقياس أساس مطالبة.",
          en: "Design examples with categories, dialects, edges, held-out, expert review, sensitivity scrubbing, prompt baseline measurement.",
        },
        requirements: {
          ar: ["خطة بيانات متنوعة متسقة", "أساس مطالبة يقارن به ضبط"],
          en: [
            "Varied consistent data plan",
            "Prompt baseline to compare tuning against",
          ],
        },
        hint: {
          ar: "ضمّن تذاكر ملتبسة ورفضًا خارج نطاق فئاتك عمدًا.",
          en: "Deliberately include ambiguous tickets and out-of-scope refusal.",
        },
        solution: {
          language: "python",
          code: 'plan = {"examples": 800, "heldout": 150, "dialects": ["مصري", "شامي", "فصحى"],\n        "baseline": "few-shot prompt", "metric": "accuracy + confusion"}\nprint(plan)',
          explanation: {
            ar: "خطة بيانات وأساس مقارنة قبل أي تدريب محول.",
            en: "Data plan and comparison baseline before any adapter training.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ضبط دقيق سلوك وصيغة ثابتة واسترجاع حقائق متغيرة.",
      "بيانات نظيفة متنوعة ومحتجَب مقفل صدق أي ضبط.",
      "LoRA محول صغير فوق مجمد بكلفة وذاكرة وتراجع أسهل.",
      "قياس محتجَب وأساس مطالبة قبل اعتماد أي محول.",
      "نسيان وانحياز وتسرب حساس مخاطر تختبر قبل نشر.",
    ],
    takeawaysEn: [
      "Fine-tune fixed behavior and format; retrieve changing facts.",
      "Clean varied data and locked held-out make tuning honest.",
      "LoRA is a small adapter atop frozen weights: lower cost, memory, easier rollback.",
      "Held-out measurement and prompt baseline before adopting any adapter.",
      "Forgetting, bias, sensitive leakage are risks tested before release.",
    ],
    glossary: [
      {
        term: "الضبط الدقيق (Fine-Tuning)",
        definition: {
          ar: "إكمال تدريب نموذج بأمثلة مهمة خاصة لتغيير سلوكه.",
          en: "Continuing model training on task examples to change behavior.",
        },
      },
      {
        term: "LoRA (Low-Rank Adaptation)",
        definition: {
          ar: "محولات صغيرة منخفضة رتبة فوق أوزان مجمدة.",
          en: "Small low-rank adapters atop frozen weights.",
        },
      },
      {
        term: "المجموعة المحتجبة (Held-Out Set)",
        definition: {
          ar: "أمثلة تقييم لا يراها تدريب لقياس تعميم صادق.",
          en: "Evaluation examples training never sees for honest generalization.",
        },
      },
      {
        term: "النسيان الكارثي (Catastrophic Forgetting)",
        definition: {
          ar: "ضعف قدرات عامة بعد ضبط ضيق مفرط.",
          en: "General abilities weakening after excessive narrow tuning.",
        },
      },
      {
        term: "الحفظ الحرفي (Overfitting)",
        definition: {
          ar: "حفظ أمثلة تدريب وفشل تعميم على جديد.",
          en: "Memorizing training examples and failing to generalize to new.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Tune only past the decision gate, compare on locked held-out\nadapter = train_lora(base_frozen, clean_examples, rank=8)\nassert evaluate(adapter, heldout) > evaluate(prompt_baseline, heldout)",
    quiz: [
      {
        questionAr: "سياسة استرداد تتغير شهريًا وإجابات خاطئة. علاج أول؟",
        questionEn:
          "Refund policy changes monthly and answers are wrong. First remedy?",
        optionsAr: [
          "ضبط حقائق في أوزان",
          "استرجاع وثيقة محدثة باستشهاد RAG",
          "محول أكبر",
          "حرارة أعلى",
        ],
        optionsEn: [
          "Tune facts into weights",
          "Retrieve updated document with RAG citation",
          "Bigger adapter",
          "Higher temperature",
        ],
        answer: 1,
        explanationAr: "حقائق متغيرة تعيش وثائق مفهرسة لا أوزانًا مجمدة.",
        explanationEn:
          "Changing facts live in indexed documents, not frozen weights.",
      },
      {
        questionAr:
          "درجات ضبط ممتازة على أمثلة تدريب وضعيفة على تذاكر جديدة. تشخيص؟",
        questionEn:
          "Excellent tuning scores on training examples, weak on new tickets. Diagnosis?",
        optionsAr: [
          "تعميم ممتاز",
          "LoRA صغير",
          "حفظ حرفي وتقييم ملوث؛ محتجَب مقفل يقيس صدقًا",
          "لهجة فقط",
        ],
        optionsEn: [
          "Excellent generalization",
          "Small LoRA",
          "Literal memorization and contaminated evaluation; locked held-out measures honestly",
          "Dialect only",
        ],
        answer: 2,
        explanationAr: "أمثلة مرئية لا تقيس تعميمًا على جديد.",
        explanationEn: "Seen examples cannot measure generalization to new.",
      },
      {
        questionAr: "لماذا LoRA أرخص ذاكرة وتراجعًا من ضبط كامل؟",
        questionEn:
          "Why is LoRA cheaper in memory and rollback than full tuning?",
        optionsAr: [
          "يدرب كل أوزان",
          "بيانات أقل دائمًا",
          "لا يحتاج تقييمًا",
          "محول صغير فوق مجمد يحذف أو يبدل بلا إعادة بناء أساسي",
        ],
        optionsEn: [
          "Trains all weights",
          "Always less data",
          "Needs no evaluation",
          "Small adapter atop frozen base, removable or switchable without rebuilding base",
        ],
        answer: 3,
        explanationAr: "معاملات مدربة ضئيلة وملف محول مستقل قابل تبديل وحذف.",
        explanationEn:
          "Tiny trained parameters and independent adapter file, switchable and removable.",
      },
      {
        questionAr: "بيانات ضبط تحمل أرقام عملاء حساسة بلا موافقة. حكم مهني؟",
        questionEn:
          "Tuning data carries sensitive customer numbers without consent. Professional verdict?",
        optionsAr: [
          "إيقاف وتنقية وموافقة واختبار استخراج أو إلغاء استخدامها",
          "ضبط فورًا",
          "إخفاء في مطالبة",
          "رفع رتبة محول",
        ],
        optionsEn: [
          "Stop, scrub, consent, extraction-test, or abandon its use",
          "Tune immediately",
          "Hide in prompt",
          "Raise adapter rank",
        ],
        answer: 0,
        explanationAr: "أوزان ذاكرة يصعب حذف فرد منها وقد تسرب بمطالبات.",
        explanationEn:
          "Weights are memory hard to delete individuals from and may leak via prompts.",
      },
    ],
  },
];
