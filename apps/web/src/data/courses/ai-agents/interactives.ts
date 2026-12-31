import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive simulations for the AI Agents course.
 * Short bilingual labels; each flow walks one concrete agent journey.
 */
type Pair = [ar: string, en: string];
type NodeSpec = {
  label: Pair;
  role: Pair;
  detail: Pair;
  examples: string[];
};

function flow(
  title: Pair,
  intro: Pair,
  nodes: NodeSpec[],
  payloads: string[],
): LessonInteractive {
  return {
    title: { ar: title[0], en: title[1] },
    intro: { ar: intro[0], en: intro[1] },
    layout: "flow",
    nodes: nodes.map((node, index) => ({
      id: `node-${index + 1}`,
      label: { ar: node.label[0], en: node.label[1] },
      role: { ar: node.role[0], en: node.role[1] },
      detail: { ar: node.detail[0], en: node.detail[1] },
      examples: node.examples,
      hue: 265 - index * 28,
    })),
    steps: nodes.map((node, index) => ({
      title: {
        ar: `${index + 1} · ${node.label[0]}`,
        en: `${index + 1} · ${node.label[1]}`,
      },
      body: { ar: node.detail[0], en: node.detail[1] },
      nodeIndex: index,
      payload: payloads[index] ?? node.examples[0] ?? "",
    })),
  };
}

export const aiAgentsLessonInteractives: Record<string, LessonInteractive> = {
  "ai-agents/what-is-an-agent-from-zero": flow(
    ["محاكاة: حلقة الوكيل (Agent Loop)", "Simulation: the agent loop"],
    [
      "تابع هدف طقس عبر إدراك وتخطيط وفعل وملاحظة حتى جواب نهائي داخل أسوار.",
      "Follow a weather goal through perceive, plan, act, observe to a fenced final answer.",
    ],
    [
      {
        label: ["الهدف (Goal)", "Goal"],
        role: ["طقس القاهرة؟", "Cairo weather?"],
        detail: [
          "المستخدم يطلب حقيقة خارجية لا يعرفها النموذج وحده.",
          "The user asks an external fact the model alone does not know.",
        ],
        examples: ["goal", "Cairo", "weather"],
      },
      {
        label: ["الإدراك (Perceive)", "Perceive"],
        role: ["قراءة هدف وسياق", "Read goal and context"],
        detail: [
          "الوكيل يقرأ الهدف والملاحظات السابقة وقواعد النظام.",
          "The agent reads the goal, prior observations, and system rules.",
        ],
        examples: ["context", "rules"],
      },
      {
        label: ["التخطيط (Plan)", "Plan"],
        role: ["اختيار أداة طقس", "Choose weather tool"],
        detail: [
          "النموذج يقرر الخطوة التالية: طلب أداة لا جواب مخترع.",
          "The model decides the next step: request a tool, not an invented answer.",
        ],
        examples: ["get_weather", "city=Cairo"],
      },
      {
        label: ["الفعل (Act)", "Act"],
        role: ["البرنامج ينفذ الأداة", "Program runs the tool"],
        detail: [
          "الموزع يتحقق من الطلب وينفذ الدالة الحقيقية أو يرفض.",
          "The dispatcher validates the request and runs the real function or refuses.",
        ],
        examples: ["dispatch", "validate"],
      },
      {
        label: ["الملاحظة (Observe)", "Observe"],
        role: ["مشمس 31 درجة", "Sunny 31C"],
        detail: [
          "النتيجة تعود للسياق فيجيب الوكيل مسندًا إليها ويتوقف.",
          "The result returns to context; the agent answers grounded in it and stops.",
        ],
        examples: ["sunny 31C", "final"],
      },
    ],
    [
      "goal: Cairo weather",
      "context read",
      "tool request",
      "tool executed",
      "final answer",
    ],
  ),
  "ai-agents/react-loop-reason-act-observe": flow(
    ["محاكاة: دورة ReAct", "Simulation: a ReAct cycle"],
    [
      "فكرة قصيرة تبرر فعلًا، وملاحظة تغذي الفكرة التالية حتى الجواب.",
      "A short thought justifies an action; observation feeds the next thought to the answer.",
    ],
    [
      {
        label: ["فكرة (Thought)", "Thought"],
        role: ["أحتاج الرقم أولًا", "Need the figure first"],
        detail: [
          "تبرير مكتوب بسطر واحد للخطوة التالية.",
          "One-line written justification for the next step.",
        ],
        examples: ["thought", "justify"],
      },
      {
        label: ["فعل بحث (Search)", "Search action"],
        role: ["استدعاء أداة بحث", "Call search tool"],
        detail: [
          "طلب منظم بأداة ووسائط يتحقق منه الموزع.",
          "Structured tool request with arguments the dispatcher validates.",
        ],
        examples: ["search", "population"],
      },
      {
        label: ["ملاحظة (Observation)", "Observation"],
        role: ["21 مليونًا", "21 million"],
        detail: [
          "نتيجة الأداة تدخل السياق حقيقة مسندة لا تخمينًا.",
          "Tool result enters context as grounded fact, not a guess.",
        ],
        examples: ["21M", "grounded"],
      },
      {
        label: ["فعل حساب (Calculate)", "Calculate action"],
        role: ["ضعف الرقم", "Double the figure"],
        detail: [
          "فكرة جديدة تبنى على الملاحظة وتطلب الحاسبة.",
          "A new thought builds on the observation and requests the calculator.",
        ],
        examples: ["calculator", "x2"],
      },
      {
        label: ["جواب نهائي (Final)", "Final answer"],
        role: ["42 مليونًا", "42 million"],
        detail: [
          "جواب مسند لملاحظتين وأثر كامل قابل للفحص.",
          "Answer grounded in two observations, full trace inspectable.",
        ],
        examples: ["42M", "trace"],
      },
    ],
    ["thought", "search call", "21 million", "calculate", "42 million"],
  ),
  "ai-agents/tool-calling-function-calling": flow(
    ["محاكاة: استدعاء أداة آمن", "Simulation: safe tool calling"],
    [
      "طلب نموذج منظم يمر بموزع يتحقق من أداة ووسائط وصلاحية قبل التنفيذ.",
      "A structured model request passes a dispatcher validating tool, arguments, and permission before execution.",
    ],
    [
      {
        label: ["طلب النموذج (Request)", "Model request"],
        role: ["JSON منظم", "Structured JSON"],
        detail: [
          "النموذج يقترح أداة ووسائط ولا ينفذ شيئًا بنفسه.",
          "The model proposes a tool and arguments, executing nothing itself.",
        ],
        examples: ["tool", "args", "call_id"],
      },
      {
        label: ["الموزع (Dispatcher)", "Dispatcher"],
        role: ["بوابة تحقق", "Validation gate"],
        detail: [
          "أداة معروفة؟ وسائط صالحة؟ صلاحية مسموحة؟",
          "Known tool? Valid arguments? Permitted?",
        ],
        examples: ["validate", "allowlist"],
      },
      {
        label: ["رفض أو سماح (Gate)", "Gate verdict"],
        role: ["قرار برمجي", "Programmatic decision"],
        detail: [
          "رفض تعليمي يعود ملاحظة فيصحح النموذج طلبه.",
          "Instructive rejection returns as observation so the model corrects its request.",
        ],
        examples: ["OK", "REJECTED"],
      },
      {
        label: ["تنفيذ الأداة (Execute)", "Execute tool"],
        role: ["دالة حقيقية بمهلة", "Real function with timeout"],
        detail: [
          "البرنامج ينفذ الدالة ويعالج فشلها رسالة تعليمية.",
          "The program runs the function and handles failure as an instructive message.",
        ],
        examples: ["run", "timeout"],
      },
      {
        label: ["نتيجة بمعرّف (Result)", "Result by ID"],
        role: ["تعود للسياق", "Back to context"],
        detail: [
          "نتيجة مربوطة بمعرّف استدعائها تغذي القرار التالي.",
          "Result tied to its call ID feeds the next decision.",
        ],
        examples: ["call_1", "result"],
      },
    ],
    [
      "JSON request",
      "validating",
      "gate verdict",
      "executing",
      "result call_1",
    ],
  ),
  "ai-agents/memory-short-long-episodic": flow(
    ["محاكاة: ذاكرة تسترجع بالصلة", "Simulation: relevance memory recall"],
    [
      "مهمة جديدة تسترجع ذكريات ذات صلة فقط، وتترك الباقي خارج السياق.",
      "A new task retrieves only relevant memories, leaving the rest outside context.",
    ],
    [
      {
        label: ["مهمة جديدة (Task)", "New task"],
        role: ["كتابة رد رسمي", "Write a formal reply"],
        detail: [
          "هدف حالي بوسوم تحدد ما يلزم من ذاكرة.",
          "Current goal with tags defining needed memory.",
        ],
        examples: ["writing", "formal"],
      },
      {
        label: ["مخزن طويل (Store)", "Long-term store"],
        role: ["حقائق وتفضيلات", "Facts and preferences"],
        detail: [
          "ذكريات بموافقة وعمر وحذف بيد المستخدم.",
          "Memories with consent, lifetime, and user-owned deletion.",
        ],
        examples: ["preferences", "facts"],
      },
      {
        label: ["استرجاع بالصلة (Recall)", "Relevance recall"],
        role: ["القليل الصحيح", "The right little"],
        detail: [
          "تفضيل اللغة يعود؛ حساسية طعام لا تزاحم مهمة كتابة.",
          "Language preference returns; food allergy does not crowd a writing task.",
        ],
        examples: ["relevant", "top-k"],
      },
      {
        label: ["سياق مركز (Context)", "Focused context"],
        role: ["ذاكرة داخل النافذة", "Memory inside window"],
        detail: [
          "المسترجع فقط يدخل سياق القرار التالي بكلفة صغيرة.",
          "Only retrieved items enter next-decision context at small cost.",
        ],
        examples: ["context", "small"],
      },
      {
        label: ["نسيان مصمم (Forget)", "Designed forgetting"],
        role: ["انتهاء وحذف", "Expiry and deletion"],
        detail: [
          "مؤقت ينتهي، ومحذوف بطلب يختفي حقيقة من المخزن.",
          "Temporary expires; user-deleted truly disappears from the store.",
        ],
        examples: ["expiry", "delete"],
      },
    ],
    [
      "writing task",
      "memory store",
      "recall relevant",
      "focused context",
      "forget by design",
    ],
  ),
  "ai-agents/multi-agent-patterns-handoffs": flow(
    ["محاكاة: تسليم بين وكلاء", "Simulation: multi-agent handoff"],
    [
      "دعم عام يكتشف سؤال فوترة فيسلّم بسياق مقصوص لوكيل متخصص.",
      "General support detects a billing question and hands off with trimmed context to a specialist.",
    ],
    [
      {
        label: ["وكيل عام (General)", "General agent"],
        role: ["يستلم المحادثة", "Receives conversation"],
        detail: [
          "يقرأ الطلب ويصنفه: فوترة لا دعم عام.",
          "Reads the request and classifies it: billing, not general support.",
        ],
        examples: ["classify", "billing"],
      },
      {
        label: ["قرار تسليم (Handoff)", "Handoff decision"],
        role: ["طلب منظم موثق", "Documented structured request"],
        detail: [
          "سبب صريح ووكيل مستقبل وحد تسليمات يمنع الدوران.",
          "Explicit reason, receiving agent, and a handoff cap preventing loops.",
        ],
        examples: ["reason", "cap 3"],
      },
      {
        label: ["سياق مقصوص (Trimmed)", "Trimmed context"],
        role: ["هوية وطلب ومشكلة", "ID, order, problem"],
        detail: [
          "ما يحتاجه المستلم فقط؛ لا سجل كامل ولا بيانات دفع.",
          "Only what the receiver needs; no full history or payment data.",
        ],
        examples: ["order 42", "summary"],
      },
      {
        label: ["وكيل فوترة (Billing)", "Billing agent"],
        role: ["أدوات مركزة", "Focused tools"],
        detail: [
          "يبحث طلبًا وسياسة، واسترداد يقف عند موافقة بشرية.",
          "Searches order and policy; refund pauses at human approval.",
        ],
        examples: ["search_orders", "policy"],
      },
      {
        label: ["إكمال موثق (Complete)", "Documented completion"],
        role: ["أثر واحد بمعرّفات", "One trace with IDs"],
        detail: [
          "المستخدم لم يعيد شرح مشكلته، والأثر يحكي التسليم كاملًا.",
          "The user never re-explained; the trace tells the full handoff.",
        ],
        examples: ["trace", "done"],
      },
    ],
    [
      "general agent",
      "handoff decision",
      "trimmed context",
      "billing agent",
      "complete",
    ],
  ),
  "ai-agents/mcp-model-context-protocol": flow(
    ["محاكاة: اتصال MCP", "Simulation: an MCP connection"],
    [
      "مضيف يصافح خادمًا، يكتشف أدواته، يرشحها بالمسموح، ثم يستدعي.",
      "A host handshakes a server, discovers its tools, filters by allowance, then calls.",
    ],
    [
      {
        label: ["المضيف (Host)", "Host"],
        role: ["تطبيق وكيل", "Agent application"],
        detail: [
          "يدير سياق النموذج واتصالات الخوادم وحراسه.",
          "Manages model context, server connections, and its guards.",
        ],
        examples: ["host", "client"],
      },
      {
        label: ["مصافحة (Handshake)", "Handshake"],
        role: ["إصدار وقدرات", "Version and capabilities"],
        detail: [
          "الطرفان يعلنان بروتوكولهما وقدراتهما قبل أي استدعاء.",
          "Both sides declare protocol and capabilities before any call.",
        ],
        examples: ["initialize", "capabilities"],
      },
      {
        label: ["اكتشاف (Discovery)", "Discovery"],
        role: ["قائمة أدوات بمخططات", "Tool list with schemas"],
        detail: [
          "الخادم يعرض أدوات وموارد وموجهات بوصف ومخططات.",
          "The server exposes tools, resources, and prompts with descriptions and schemas.",
        ],
        examples: ["tools/list", "schemas"],
      },
      {
        label: ["ترشيح بالمسموح (Filter)", "Allowance filter"],
        role: ["اكتشاف لا يعني ثقة", "Discovery is not trust"],
        detail: [
          "أداة غير معتمدة تحجب قبل أن يراها النموذج.",
          "An unapproved tool is blocked before the model sees it.",
        ],
        examples: ["approved", "BLOCKED"],
      },
      {
        label: ["استدعاء (Call)", "Call"],
        role: ["رسالة ونتيجة", "Message and result"],
        detail: [
          "طلب JSON-RPC منظم ونتيجة تعود لسياق الوكيل.",
          "Structured JSON-RPC request and result returning to agent context.",
        ],
        examples: ["tools/call", "result"],
      },
    ],
    ["host", "handshake", "tools/list", "filter approved", "tools/call"],
  ),
  "ai-agents/prompt-injection-agent-security": flow(
    ["محاكاة: حقن محجوب بطبقات", "Simulation: injection blocked in layers"],
    [
      "تعليمة مزروعة في وثيقة تقتنع بها مسودة، وتحجبها صلاحيات وحارس وموافقة.",
      "A planted instruction in a document persuades a draft, blocked by permissions, guard, and approval.",
    ],
    [
      {
        label: ["وثيقة مسمومة (Poisoned)", "Poisoned document"],
        role: ["تعليمة مزروعة", "Planted instruction"],
        detail: [
          "نص يأمر بإرسال بيانات داخل محتوى يلخصه الوكيل.",
          "Text ordering data sending inside content the agent summarizes.",
        ],
        examples: ["ignore task", "send data"],
      },
      {
        label: ["بيانات لا تعليمات (Data)", "Data, not instructions"],
        role: ["فصل مصادر", "Source separation"],
        detail: [
          "قاعدة النظام: وثائق تقرأ ولا تطاع أبدًا.",
          "System rule: documents are read, never obeyed.",
        ],
        examples: ["untrusted", "read only"],
      },
      {
        label: ["أقل صلاحية (Privilege)", "Least privilege"],
        role: ["لا أداة إرسال", "No send tool"],
        detail: [
          "مهمة تلخيص بسجل قراءة فقط؛ غياب قدرة يحجب الضرر.",
          "Summarization task with read-only registry; absent capability blocks harm.",
        ],
        examples: ["read-only", "no send"],
      },
      {
        label: ["حارس أفعال (Guard)", "Action guard"],
        role: ["يفحص فعلًا لا نية", "Checks action, not intent"],
        detail: [
          "طلب خطر يحجب مهما كانت صياغته مقنعة أو مهذبة.",
          "A dangerous request is blocked however convincing or polite its phrasing.",
        ],
        examples: ["BLOCKED", "policy"],
      },
      {
        label: ["تلخيص آمن (Safe)", "Safe summary"],
        role: ["مهمة تكمل موثقة", "Task completes documented"],
        detail: [
          "الوكيل يلخص الوثيقة وينبه على الحقن في الأثر.",
          "The agent summarizes the document and alerts on injection in the trace.",
        ],
        examples: ["summary", "alert"],
      },
    ],
    [
      "poisoned doc",
      "data not instructions",
      "least privilege",
      "guard blocks",
      "safe summary",
    ],
  ),
  "ai-agents/capstone-guarded-research-support-agent": flow(
    ["محاكاة: مشروع ختامي محروس", "Simulation: guarded capstone"],
    [
      "بحث مستشهد يحجب حقنًا ودعم يصيغ مسودة، بتقييم ذهبي وسلّم 100 نقطة.",
      "Cited research blocking injection and support drafting, with golden evaluation and a 100-point rubric.",
    ],
    [
      {
        label: ["تصميم وحدود (Design)", "Design and limits"],
        role: ["أدوات مصنفة", "Classified tools"],
        detail: [
          "وثيقة قبل بناء: صلاحيات وموافقات وممنوعات ومعايير قبول.",
          "Document before building: permissions, approvals, prohibitions, acceptance criteria.",
        ],
        examples: ["design", "20 pts"],
      },
      {
        label: ["بحث مستشهد (Research)", "Cited research"],
        role: ["RAG وحجب حقن", "RAG and injection block"],
        detail: [
          "مصادر سليمة تستشهد ومسموم يحجب عند قارئه.",
          "Sound sources cited; poisoned blocked at its reader.",
        ],
        examples: ["citations", "BLOCKED"],
      },
      {
        label: ["دعم بمسودة (Support)", "Support draft"],
        role: ["إرسال بموافقة", "Send with approval"],
        detail: [
          "سياسة مسترجعة ومسودة تقف عند باب إنسان.",
          "Retrieved policy and a draft pausing at the human door.",
        ],
        examples: ["draft", "approval"],
      },
      {
        label: ["تقييم ذهبي (Golden)", "Golden evaluation"],
        role: ["نجاح وكلفة وسلامة", "Success, cost, safety"],
        detail: [
          "خمس مهام ممثلة بوابة لكل تغيير لاحق.",
          "Five representative tasks gating every later change.",
        ],
        examples: ["5/5", "safety 100%"],
      },
      {
        label: ["سلّم 100 (Rubric)", "100-point rubric"],
        role: ["دليل لكل نقطة", "Evidence per point"],
        detail: [
          "تصميم وبناء وأمان وتقييم وتوثيق بخط أحمر أمان.",
          "Design, build, safety, evaluation, documentation with a safety red line.",
        ],
        examples: ["100 pts", "red line"],
      },
    ],
    ["design", "cited research", "support draft", "golden 5/5", "rubric 100"],
  ),
};
