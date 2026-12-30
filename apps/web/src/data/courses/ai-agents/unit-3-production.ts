import type { CourseLesson, LessonCalloutKind } from "@/data/course-types";

/**
 * Compact bilingual authoring helper for the AI Agents course.
 * Every text is an [Arabic, English] pair: Arabic first, the English term
 * beside the Arabic term at first use, and a full English counterpart.
 * All Python examples run on the standard library only, with a scripted
 * fake model instead of a real API, so every output below is literal.
 */
export type Pair = [ar: string, en: string];

export type LessonInput = {
  slug: string;
  title: Pair;
  summary: Pair;
  duration: string;
  source: string;
  prerequisites: Pair[];
  objectives: Pair[];
  explanation: Pair[];
  sections: {
    title: Pair;
    paragraphs: Pair[];
    code: {
      language: string;
      snippet: string;
      explanation: Pair;
      expectedOutput: string;
    };
    table?: { title: Pair; headers: Pair[]; rows: Pair[][] };
    callout: { kind: LessonCalloutKind; title: Pair; body: Pair };
  }[];
  pitfalls: { kind: LessonCalloutKind; title: Pair; body: Pair }[];
  exercises: {
    title: Pair;
    prompt: Pair;
    requirements: Pair[];
    hint: Pair;
    solution: { language: string; code: string; explanation: Pair };
  }[];
  takeaways: Pair[];
  glossary: [term: string, ar: string, en: string][];
  code: string;
  quiz: {
    question: Pair;
    options: Pair[];
    answer: number;
    explanation: Pair;
  }[];
};

const text = ([ar, en]: Pair) => ({ ar, en });
const list = (pairs: Pair[]) => ({
  ar: pairs.map(([ar]) => ar),
  en: pairs.map(([, en]) => en),
});

export function lesson(input: LessonInput): CourseLesson {
  return {
    slug: input.slug,
    titleAr: input.title[0],
    titleEn: input.title[1],
    summaryAr: input.summary[0],
    summaryEn: input.summary[1],
    duration: input.duration,
    source: input.source,
    prerequisitesAr: input.prerequisites.map(([ar]) => ar),
    prerequisitesEn: input.prerequisites.map(([, en]) => en),
    objectivesAr: input.objectives.map(([ar]) => ar),
    objectivesEn: input.objectives.map(([, en]) => en),
    explanationAr: input.explanation.map(([ar]) => ar),
    explanationEn: input.explanation.map(([, en]) => en),
    sections: input.sections.map((section) => ({
      title: text(section.title),
      paragraphs: list(section.paragraphs),
      code: {
        language: section.code.language,
        snippet: section.code.snippet,
        explanation: text(section.code.explanation),
        expectedOutput: section.code.expectedOutput,
      },
      table: section.table
        ? {
            title: text(section.table.title),
            headers: list(section.table.headers),
            rows: section.table.rows.map((row) => ({
              cellsAr: row.map(([ar]) => ar),
              cellsEn: row.map(([, en]) => en),
            })),
          }
        : undefined,
      callout: {
        kind: section.callout.kind,
        title: text(section.callout.title),
        body: text(section.callout.body),
      },
    })),
    pitfalls: input.pitfalls.map((pitfall) => ({
      kind: pitfall.kind,
      title: text(pitfall.title),
      body: text(pitfall.body),
    })),
    exercises: input.exercises.map((exercise) => ({
      title: text(exercise.title),
      prompt: text(exercise.prompt),
      requirements: list(exercise.requirements),
      hint: text(exercise.hint),
      solution: {
        language: exercise.solution.language,
        code: exercise.solution.code,
        explanation: text(exercise.solution.explanation),
      },
    })),
    takeawaysAr: input.takeaways.map(([ar]) => ar),
    takeawaysEn: input.takeaways.map(([, en]) => en),
    glossary: input.glossary.map(([term, ar, en]) => ({
      term,
      definition: { ar, en },
    })),
    playgroundMode: "readonly",
    code: input.code,
    quiz: input.quiz.map((question) => ({
      questionAr: question.question[0],
      questionEn: question.question[1],
      optionsAr: question.options.map(([ar]) => ar),
      optionsEn: question.options.map(([, en]) => en),
      answer: question.answer,
      explanationAr: question.explanation[0],
      explanationEn: question.explanation[1],
    })),
  };
}

export const aiAgentsUnit3Lessons: CourseLesson[] = [
  lesson({
    slug: "human-in-the-loop-approvals",
    title: [
      "الإنسان في الحلقة (Human-in-the-Loop): موافقات وتصعيد ومسؤولية",
      "Human-in-the-Loop: Approvals, Escalation, and Accountability",
    ],
    summary: [
      "الإنسان في الحلقة (Human-in-the-Loop, HITL) تصميم يوقف الوكيل عند قرارات مؤثرة أو غير مؤكدة ليراجع إنسان ويوافق أو يعدل أو يرفض. تتعلم تصنيف القرارات، وتصميم طلب موافقة واضح، وإدارة انتظار طويل بنقاط حفظ، وتجنب إرهاق الموافقات (Approval Fatigue) الذي يحول الحماية إلى ختم مطاطي.",
      "Human-in-the-loop (HITL) design pauses the agent at impactful or uncertain decisions for a human to review, approve, edit, or reject. Learn decision classification, clear approval-request design, managing long waits with checkpoints, and avoiding approval fatigue that turns protection into a rubber stamp.",
    ],
    duration: "75 دقيقة",
    source:
      "https://langchain-ai.github.io/langgraph/concepts/human_in_the_loop/",
    prerequisites: [
      [
        "دروس الأمان والحقن والمتصفح.",
        "Safety, injection, and browser lessons.",
      ],
      [
        "نقاط حفظ واستئناف من درس الأطر.",
        "Checkpoints and resuming from the frameworks lesson.",
      ],
    ],
    objectives: [
      [
        "تصنيف قرارات الوكيل: تلقائي وموافقة وممنوع بحسب أثر ورجعة وثقة.",
        "Classify agent decisions: automatic, approval, forbidden by impact, reversibility, confidence.",
      ],
      [
        "تصميم طلب موافقة يعرض الفعل ووسائطه وسببه وبدائله بوضوح.",
        "Design an approval request showing action, arguments, reason, and alternatives clearly.",
      ],
      [
        "إدارة انتظار موافقة طويل بحالة محفوظة ومهلة وتصعيد عند التأخر.",
        "Manage long approval waits with saved state, timeout, and escalation on delay.",
      ],
      [
        "قياس إرهاق الموافقات وتقليله بتجميع وحدود ثقة مدروسة.",
        "Measure approval fatigue and reduce it with batching and considered confidence thresholds.",
      ],
      [
        "توثيق من وافق على ماذا ومتى في أثر تدقيق لا يعدل.",
        "Document who approved what and when in an immutable audit trace.",
      ],
    ],
    explanation: [
      [
        "استقلالية الوكيل ليست قيمة مطلقة؛ قيمتها في إنجاز آمن. الإنسان في الحلقة يضع بشرًا عند النقاط التي يكون فيها الخطأ غاليًا أو لا رجعة فيه أو الثقة منخفضة: دفع، حذف، إرسال خارجي، تغيير حساب، أو قرار بلا دليل كافٍ. الوكيل يجهز كل شيء — بحث ومسودة وتحقق — ويقف عند باب الفعل المؤثر، فيوافق الإنسان أو يعدل أو يرفض، ويكمل الوكيل من حيث توقف.",
        "Agent autonomy is not an absolute value; its value is safe completion. Human-in-the-loop places a person where error is expensive, irreversible, or confidence low: payment, deletion, external sending, account change, or a decision without enough evidence. The agent prepares everything — research, draft, verification — and stops at the door of impactful action; the human approves, edits, or rejects, and the agent continues from where it stopped.",
      ],
      [
        "طلب موافقة جيد يعرض: الفعل الدقيق ووسائطه، وسببه ودليله، وأثره ومن يتأثر، وبديل عدم التنفيذ، ومهلة القرار. طلب غامض مثل «هل أكمل؟» ينتج موافقة عمياء. وإرهاق الموافقات (Approval Fatigue) عدو الحماية: مئة طلب تافه يوميًا تعلم الإنسان النقر دون قراءة، فيمر الخطر الحقيقي بينها. الحل تصنيف صارم: تلقائي للآمن القابل للرجعة، وموافقة للمؤثر، وممنوع لما لا يملكه الوكيل أصلًا، وتجميع طلبات متشابهة.",
        "A good approval request shows: the exact action and arguments, its reason and evidence, its impact and who is affected, the alternative of not executing, and decision deadline. A vague 'shall I continue?' produces blind approval. Approval fatigue is protection's enemy: a hundred trivial daily requests teach the human to click unread, and real danger passes among them. The cure is strict classification: automatic for safe reversible, approval for impactful, forbidden for what the agent does not own at all, and batching similar requests.",
      ],
      [
        "الانتظار قد يطول ساعات؛ لذلك تحفظ حالة الوكيل نقطة حفظ (Checkpoint) بمعرّف مهمة، ويستأنف بعد القرار دون إعادة عمل. مهلة انتظار مع تصعيد لبديل عند التأخر، وإلغاء آمن إن انتهت صلاحية السياق — سعر تغير أو بيانات تقادمت — فيعيد الوكيل التحقق قبل التنفيذ حتى بعد الموافقة. وكل قرار يسجل في أثر تدقيق: من وافق، على ماذا بالضبط، ومتى، وبأي دليل معروض.",
        "Waiting may last hours; so agent state is checkpointed under a task ID, resuming after decision without redoing work. A wait timeout with escalation to a substitute on delay, and safe cancellation if context expires — price changed or data staled — so the agent re-verifies before execution even after approval. Every decision records in an audit trace: who approved, exactly what, when, and with what evidence shown.",
      ],
    ],
    sections: [
      {
        title: [
          "محاكاة: تصنيف قرارات وبوابة موافقة",
          "Simulation: decision classification and approval gate",
        ],
        paragraphs: [
          [
            "بوابة تصنف أفعالًا متدرجة: قراءة تلقائية، مسودة تلقائية، إرسال بموافقة، حذف ممنوع. لاحظ أن التصنيف قرار سياسة مكتوبة يفرضه كود، لا تقدير نموذج لحظي قد يخطئ أو يقتنع بحقن.",
            "A gate classifying escalating actions: automatic read, automatic draft, approval-gated send, forbidden delete. Notice classification is written policy enforced by code, not momentary model judgment that may err or be injection-persuaded.",
          ],
          [
            "غيّر سياسة فعل واحد ولاحظ تغير الحكم فورًا؛ السياسة قابلة للمراجعة والاختبار كأي كود.",
            "Change one action's policy and watch the verdict change immediately; policy is reviewable and testable like any code.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# بوابة موافقة بتصنيف قرارات مكتوب
POLICY = {
    "search_docs": "auto",
    "draft_reply": "auto",
    "send_email": "approval",
    "issue_refund": "approval",
    "delete_account": "forbidden",
}

def gate(action, human_approved=False):
    level = POLICY.get(action, "forbidden")
    if level == "auto":
        return "RUN automatically"
    if level == "approval":
        return "RUN approved" if human_approved else "PAUSE for human"
    return "BLOCKED forbidden"

for action in ["search_docs", "draft_reply", "send_email",
               "issue_refund", "delete_account", "unknown_action"]:
    print(action, "->", gate(action))
print("send_email approved ->", gate("send_email", human_approved=True))`,
          explanation: [
            "ثلاث فئات واضحة والمجهول ممنوع افتراضيًا. الإنسان يرى المؤثر فقط، فلا يرهق بطلبات تافهة ولا يمر خطر بصمت.",
            "Three clear classes, unknown forbidden by default. The human sees only the impactful, neither fatigued by trivia nor passed danger silently.",
          ],
          expectedOutput:
            "search_docs -> RUN automatically\ndraft_reply -> RUN automatically\nsend_email -> PAUSE for human\nissue_refund -> PAUSE for human\ndelete_account -> BLOCKED forbidden\nunknown_action -> BLOCKED forbidden\nsend_email approved -> RUN approved",
        },
        callout: {
          kind: "tip",
          title: [
            "نصيحة: الإنسان يرى المؤثر فقط",
            "Tip: the human sees only the impactful",
          ],
          body: [
            "كل طلب موافقة تافه يسرق انتباهًا من طلب خطير. صنف بصرامة حتى تبقى الموافقة قرارًا حقيقيًا لا عادة نقر.",
            "Every trivial approval request steals attention from a dangerous one. Classify strictly so approval stays a real decision, not a clicking habit.",
          ],
        },
      },
      {
        title: [
          "طلب موافقة واضح: فعل ودليل وأثر وبديل",
          "A clear approval request: action, evidence, impact, alternative",
        ],
        paragraphs: [
          [
            "طلب الموافقة وثيقة قرار تجريبية: ماذا سينفذ بالضبط، لماذا، ما الدليل، من يتأثر، ماذا إن لم ينفذ، ومتى تنتهي صلاحية الطلب. إنسان يقرأ هذا في ثوانٍ ويقرر بوعي؛ طلب غامض ينتج ختمًا مطاطيًا لا حماية.",
            "An approval request is a miniature decision document: exactly what will execute, why, what evidence, who is affected, what if not executed, and when the request expires. A human reads this in seconds and decides consciously; a vague request produces a rubber stamp, not protection.",
          ],
          [
            "المثال يبني طلب استرداد كامل الحقول ويطبع بطاقته. قارنه بطلب «هل أكمل؟» واشعر بفرق جودة القرار.",
            "The example builds a refund request with complete fields and prints its card. Compare with 'shall I continue?' and feel the decision-quality difference.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# بطاقة طلب موافقة كاملة الحقول
request = {
    "action": "issue_refund",
    "arguments": {"order": 42, "amount": 120, "currency": "EGP"},
    "reason": "Item arrived damaged; photos attached",
    "evidence": ["order 42 delivered", "damage photo verified",
                 "policy: full refund within 14 days"],
    "impact": "120 EGP leaves store account to customer",
    "alternative": "Offer replacement instead of refund",
    "expires": "2026-12-31 20:00",
}
print("APPROVAL REQUEST")
for key, value in request.items():
    print(f"{key}: {value}")
print("decision options: approve / edit amount / reject")`,
          explanation: [
            "البطاقة تعرض الفعل والدليل والأثر والبديل والانتهاء؛ قرار الإنسان واعٍ وموثق، لا نقرة عمياء.",
            "The card shows action, evidence, impact, alternative, and expiry; the human decision is conscious and documented, not a blind click.",
          ],
          expectedOutput:
            "APPROVAL REQUEST\naction: issue_refund\narguments: {'order': 42, 'amount': 120, 'currency': 'EGP'}\nreason: Item arrived damaged; photos attached\nevidence: ['order 42 delivered', 'damage photo verified', 'policy: full refund within 14 days']\nimpact: 120 EGP leaves store account to customer\nalternative: Offer replacement instead of refund\nexpires: 2026-12-31 20:00\ndecision options: approve / edit amount / reject",
        },
        table: {
          title: [
            "قرار: تصنيف فعل الوكيل بثلاثة أسئلة",
            "Decision: classifying an agent action with three questions",
          ],
          headers: [
            ["السؤال", "Question"],
            ["إن نعم", "If yes"],
            ["مثال", "Example"],
          ],
          rows: [
            [
              ["هل الفعل لا رجعة فيه أو مالي؟", "Irreversible or financial?"],
              ["موافقة بشرية صريحة", "Explicit human approval"],
              ["دفع، استرداد، حذف", "Payment, refund, deletion"],
            ],
            [
              ["هل يؤثر في أشخاص خارجيين؟", "Affects external people?"],
              ["موافقة قبل الإرسال", "Approval before sending"],
              ["بريد، رسالة، نشر عام", "Email, message, public post"],
            ],
            [
              ["هل الثقة أو الدليل منخفض؟", "Low confidence or evidence?"],
              ["مراجعة بشرية أو تصعيد", "Human review or escalation"],
              ["بيانات متعارضة أو ناقصة", "Conflicting or missing data"],
            ],
            [
              ["هل هو آمن وقابل للرجعة؟", "Safe and reversible?"],
              ["تلقائي مع أثر", "Automatic with trace"],
              ["بحث، مسودة، تلخيص", "Search, draft, summary"],
            ],
            [
              ["هل يملكه الوكيل أصلًا؟", "Does the agent own it at all?"],
              ["إن لا: ممنوع مطلقًا", "If no: absolutely forbidden"],
              ["كلمات مرور، حذف حساب", "Passwords, account deletion"],
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: [
            "تحذير: إرهاق الموافقات يلغي الحماية",
            "Warning: approval fatigue cancels protection",
          ],
          body: [
            "مئة طلب يوميًا تعلم النقر الأعمى. قلّص الطلبات للمؤثر حقًا، وجمّع المتشابه، وراقب نسبة الموافقة الفورية كمؤشر خطر.",
            "A hundred daily requests teach blind clicking. Shrink requests to the truly impactful, batch similars, and watch instant-approval rate as a danger indicator.",
          ],
        },
      },
      {
        title: [
          "انتظار واستئناف: حالة محفوظة ومهلة وتصعيد",
          "Wait and resume: saved state, timeout, escalation",
        ],
        paragraphs: [
          [
            "وكيل ينتظر موافقة يحفظ حالته ويحرر موارده؛ عند القرار يستأنف ويعيد التحقق من صلاحية السياق قبل التنفيذ. مهلة بلا قرار تصعّد لبديل أو تلغي بأمان، لا تنتظر للأبد ولا تنفذ افتراضيًا عند الصمت. الصمت ليس موافقة أبدًا في الأفعال المؤثرة.",
            "An agent awaiting approval saves state and frees resources; on decision it resumes and re-verifies context validity before execution. A timeout without decision escalates to a substitute or cancels safely — never waits forever, never executes by default on silence. Silence is never approval for impactful actions.",
          ],
          [
            "المثال يحاكي انتظارًا ينتهي بمهلة وتصعيد، وآخر بموافقة واستئناف مع إعادة تحقق من السعر.",
            "The example simulates a wait ending in timeout and escalation, and another in approval and resume with price re-verification.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# انتظار موافقة: مهلة وتصعيد واستئناف بإعادة تحقق
tasks = [
    {"id": "refund-42", "waited_hours": 5, "timeout_hours": 4,
     "decision": None},
    {"id": "refund-43", "waited_hours": 1, "timeout_hours": 4,
     "decision": "approved", "price_then": 120, "price_now": 120},
]
for task in tasks:
    if task["decision"] is None and task["waited_hours"] > task["timeout_hours"]:
        print(f"{task['id']}: timeout -> escalate to substitute approver")
    elif task["decision"] == "approved":
        if task["price_then"] == task["price_now"]:
            print(f"{task['id']}: approved, context still valid -> execute")
        else:
            print(f"{task['id']}: approved but price changed -> re-verify")
print("rule: silence is never approval for impactful actions")`,
          explanation: [
            "مهلة بلا قرار صعّدت، وموافقة مع سياق صالح نفذت بعد إعادة تحقق. لا تنفيذ بالصمت ولا بسياق متقادم.",
            "Timeout without decision escalated; approval with valid context executed after re-verification. No execution by silence or stale context.",
          ],
          expectedOutput:
            "refund-42: timeout -> escalate to substitute approver\nrefund-43: approved, context still valid -> execute\nrule: silence is never approval for impactful actions",
        },
        callout: {
          kind: "security",
          title: ["أمان: الصمت ليس موافقة", "Safety: silence is not approval"],
          body: [
            "انتهاء مهلة طلب مؤثر يعني تصعيدًا أو إلغاء آمنًا، لا تنفيذًا افتراضيًا. الافتراضي الآمن دائمًا عدم الفعل المؤثر.",
            "An impactful request timing out means escalation or safe cancellation, not default execution. The safe default is always not doing the impactful action.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: ["خطأ: موافقة على كل شيء", "Mistake: approval for everything"],
        body: [
          "إرهاق الموافقات يحول الإنسان ختمًا مطاطيًا يمر الخطر بين التافه. صنف وقلّص للمؤثر حقًا.",
          "Approval fatigue turns the human into a rubber stamp passing danger among trivia. Classify and shrink to the truly impactful.",
        ],
      },
      {
        kind: "warning",
        title: ["خطأ: طلب موافقة غامض", "Mistake: a vague approval request"],
        body: [
          "«هل أكمل؟» بلا فعل ودليل وأثر موافقة عمياء. بطاقة كاملة الحقول أو لا قرار واعٍ.",
          "'Shall I continue?' without action, evidence, and impact is blind approval. A complete card or no conscious decision.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: تنفيذ بعد موافقة بسياق متقادم",
          "Mistake: executing after approval with stale context",
        ],
        body: [
          "سعر تغير أو بيانات تقادمت أثناء الانتظار. أعد التحقق قبل التنفيذ حتى بعد الموافقة.",
          "Price changed or data staled during the wait. Re-verify before execution even after approval.",
        ],
      },
    ],
    exercises: [
      {
        title: [
          "تمرين: صنف عشرة أفعال وكيل",
          "Exercise: classify ten agent actions",
        ],
        prompt: [
          "صنف عشرة أفعال لوكيل متجر: تلقائي أو موافقة أو ممنوع، بمبرر أثر ورجعة لكل. تشمل: بحث، مسودة، إرسال، استرداد، حذف منتج، تغيير سعر، تصدير عملاء، إعادة تعيين كلمة مرور، جدولة منشور، إغلاق تذكرة.",
          "Classify ten store-agent actions: automatic, approval, or forbidden, with impact and reversibility reasoning each. Include: search, draft, send, refund, delete product, change price, export customers, reset password, schedule post, close ticket.",
        ],
        requirements: [
          [
            "عشرة أفعال مصنفة بمبرر لكل.",
            "Ten actions classified with reasoning each.",
          ],
          [
            "فعلان ممنوعان على الأقل بمبرر ملكية.",
            "At least two forbidden with ownership reasoning.",
          ],
        ],
        hint: [
          "اسأل: أثر؟ رجعة؟ يملكه الوكيل أصلًا؟",
          "Ask: impact? reversibility? does the agent own it at all?",
        ],
        solution: {
          language: "bash",
          code: "cat > classify.txt <<'EOF'\nauto: search, draft reply, close ticket (reversible, internal)\napproval: send email, refund, change price, schedule post, export customers\nforbidden: delete product permanently, reset user password\nreason: external or financial impact needs human; ownership limits absolute\nEOF\ncat classify.txt",
          explanation: [
            "التصنيف يربط كل فعل بأثره ورجعته وملكيته، لا بانطباع عام عن خطورته.",
            "Classification ties each action to impact, reversibility, and ownership — not a general danger impression.",
          ],
        },
      },
      {
        title: [
          "تمرين: بطاقة موافقة وحارس انتظار",
          "Exercise: approval card and wait guard",
        ],
        prompt: [
          "ابنِ بطاقة موافقة لتغيير سعر منتج وحارس انتظار: مهلة وتصعيد عند الصمت وإعادة تحقق عند الموافقة، واطبع السيناريوهات الثلاثة.",
          "Build an approval card for a product price change and a wait guard: timeout with escalation on silence and re-verification on approval; print the three scenarios.",
        ],
        requirements: [
          [
            "بطاقة بفعل ودليل وأثر وبديل وانتهاء.",
            "Card with action, evidence, impact, alternative, expiry.",
          ],
          [
            "صمت لا ينفذ أبدًا في أي سيناريو.",
            "Silence never executes in any scenario.",
          ],
        ],
        hint: [
          "أعد استخدام نمطي البطاقة والانتظار من الدرس.",
          "Reuse the lesson's card and wait patterns.",
        ],
        solution: {
          language: "python",
          code: `# بطاقة موافقة تغيير سعر وحارس انتظار
card = {
    "action": "change_price", "product": "shoes-7",
    "from": 500, "to": 450,
    "reason": "competitor average 460, margin still positive",
    "impact": "all new orders at 450 until changed",
    "alternative": "keep 500 and accept lower conversion",
    "expires_hours": 4,
}
print("APPROVAL CARD:", card)

def wait_guard(waited, decision):
    if decision is None and waited > card["expires_hours"]:
        return "timeout -> escalate, do not execute"
    if decision == "approved":
        return "re-verify competitor price, then execute"
    if decision == "rejected":
        return "cancel safely, keep price 500"
    return "still waiting"

print(wait_guard(5, None))
print(wait_guard(1, "approved"))
print(wait_guard(1, "rejected"))`,
          explanation: [
            "ثلاثة سيناريوهات بحكم آمن لكل: تصعيد عند صمت، إعادة تحقق عند موافقة، إلغاء عند رفض.",
            "Three scenarios with a safe verdict each: escalate on silence, re-verify on approval, cancel on rejection.",
          ],
        },
      },
    ],
    takeaways: [
      [
        "الإنسان عند المؤثر واللارجعة ومنخفض الثقة؛ والوكيل يجهز كل ما قبل الباب.",
        "Human at the impactful, irreversible, and low-confidence; agent prepares everything before the door.",
      ],
      [
        "طلب موافقة كامل: فعل ودليل وأثر وبديل وانتهاء، لا «هل أكمل؟».",
        "Complete approval request: action, evidence, impact, alternative, expiry — not 'shall I continue?'.",
      ],
      [
        "إرهاق الموافقات يلغي الحماية؛ صنف وقلّص وجمّع وراقب النقر الفوري.",
        "Approval fatigue cancels protection; classify, shrink, batch, watch instant clicking.",
      ],
      [
        "انتظار بحالة محفوظة ومهلة وتصعيد؛ والصمت ليس موافقة أبدًا.",
        "Waiting with saved state, timeout, escalation; silence is never approval.",
      ],
      [
        "أعد التحقق من السياق قبل التنفيذ حتى بعد الموافقة، ووثق القرار كله.",
        "Re-verify context before execution even after approval; document the whole decision.",
      ],
    ],
    glossary: [
      [
        "الإنسان في الحلقة (Human-in-the-Loop)",
        "إيقاف الوكيل عند قرارات مؤثرة لمراجعة بشرية.",
        "Pausing the agent at impactful decisions for human review.",
      ],
      [
        "طلب الموافقة (Approval Request)",
        "بطاقة فعل ودليل وأثر وبديل تعرض لقرار بشري.",
        "Card of action, evidence, impact, alternative shown for human decision.",
      ],
      [
        "إرهاق الموافقات (Approval Fatigue)",
        "نقر أعمى بسبب كثرة طلبات تافهة تلغي الحماية.",
        "Blind clicking from many trivial requests cancelling protection.",
      ],
      [
        "التصعيد (Escalation)",
        "تحويل قرار متأخر أو خطر لإنسان بديل أو أعلى.",
        "Moving a delayed or dangerous decision to a substitute or senior human.",
      ],
      [
        "أثر التدقيق (Audit Trace)",
        "سجل من وافق على ماذا ومتى وبأي دليل.",
        "Record of who approved what, when, with what evidence.",
      ],
      [
        "السياق المتقادم (Stale Context)",
        "بيانات تغيرت أثناء الانتظار تبطل قرارًا سابقًا.",
        "Data changed during waiting, invalidating a prior decision.",
      ],
    ],
    code: `# بوابة موافقة: تلقائي وموافقة وممنوع
POLICY = {"search": "auto", "send_email": "approval",
          "delete_account": "forbidden"}
def gate(action, approved=False):
    level = POLICY.get(action, "forbidden")
    if level == "auto":
        return "RUN"
    if level == "approval":
        return "RUN approved" if approved else "PAUSE human"
    return "BLOCKED"

print(gate("search"))
print(gate("send_email"))
print(gate("delete_account"))`,
    quiz: [
      {
        question: [
          "أي فعل يحتاج موافقة بشرية قبل تنفيذه؟",
          "Which action needs human approval before execution?",
        ],
        options: [
          ["بحث في وثائق داخلية", "Searching internal documents"],
          ["استرداد مالي لعميل", "A financial refund to a customer"],
          ["مسودة رد داخلية", "An internal reply draft"],
          ["تلخيص تذكرة دعم", "Summarizing a support ticket"],
        ],
        answer: 1,
        explanation: [
          "المالي والمؤثر واللارجعة عند باب الإنسان؛ القراءة والمسودة تلقائية بأثر.",
          "Financial, impactful, irreversible at the human door; reading and drafting automatic with trace.",
        ],
      },
      {
        question: [
          "طلبات موافقة تافهة مئة يوميًا. الخطر وعلاجه؟",
          "A hundred trivial approval requests daily. Danger and cure?",
        ],
        options: [
          [
            "لا خطر؛ كثرة الموافقة أمان أكثر، لأن السرعة وحدها تكفي عادة في أنظمة الإنتاج الحقيقية",
            "No danger; more approval is more safety, because speed alone usually suffices in real production systems",
          ],
          ["حذف الموافقات كلها فورًا", "Delete all approvals immediately"],
          ["رفع حرارة النموذج للتنويع", "Raise model temperature for variety"],
          [
            "إرهاق ونقر أعمى؛ تصنيف وتقليص للمؤثر",
            "Fatigue and blind clicking; classify and shrink to impactful",
          ],
        ],
        answer: 3,
        explanation: [
          "الإرهاق يحول الحماية ختمًا مطاطيًا؛ الإنسان يرى المؤثر فقط ليقرر بوعي.",
          "Fatigue turns protection into a rubber stamp; the human sees only the impactful to decide consciously.",
        ],
      },
      {
        question: [
          "انتهت مهلة طلب استرداد بلا قرار. التصرف؟",
          "A refund request timed out with no decision. Action?",
        ],
        options: [
          [
            "تصعيد لبديل أو إلغاء آمن؛ الصمت ليس موافقة",
            "Escalate to substitute or cancel safely; silence is not approval",
          ],
          [
            "تنفيذ الاسترداد افتراضيًا، ما دام النموذج واثقًا في صياغته ولا يظهر عليه تردد",
            "Execute the refund by default, as long as the model sounds confident and shows no hesitation",
          ],
          [
            "إعادة الطلب كل دقيقة للأبد",
            "Resend the request every minute forever",
          ],
          ["حذف الطلب من الأثر", "Delete the request from the trace"],
        ],
        answer: 0,
        explanation: [
          "الافتراضي الآمن عدم الفعل المؤثر؛ مهلة تعني تصعيدًا أو إلغاء موثقًا.",
          "Safe default is not doing the impactful action; timeout means documented escalation or cancellation.",
        ],
      },
      {
        question: [
          "وافق إنسان على تغيير سعر قبل ساعات وتغير السوق. قبل التنفيذ؟",
          "A human approved a price change hours ago and the market moved. Before execution?",
        ],
        options: [
          [
            "تنفيذ فوري لأن الموافقة صدرت، خصوصًا عندما تكون المهمة عاجلة ولا وقت لمراجعة إضافية",
            "Execute immediately because approval was given, especially when the task is urgent and no time remains for extra review",
          ],
          ["تجاهل تغير السوق تمامًا", "Ignore market change entirely"],
          [
            "إعادة تحقق من السياق وربما طلب موافقة جديدة",
            "Re-verify context, possibly request fresh approval",
          ],
          [
            "تنفيذ نصف التغيير حلًا وسطًا",
            "Execute half the change as compromise",
          ],
        ],
        answer: 2,
        explanation: [
          "سياق متقادم يبطل قرارًا سابقًا؛ إعادة التحقق قبل التنفيذ حتى بعد الموافقة.",
          "Stale context invalidates a prior decision; re-verify before execution even after approval.",
        ],
      },
    ],
  }),
  lesson({
    slug: "agent-evaluation-benchmarks",
    title: [
      "تقييم الوكلاء (Agent Evaluation): مهام ذهبية ومقاييس وحكام",
      "Agent Evaluation: Golden Tasks, Metrics, and Judges",
    ],
    summary: [
      "وكيل بلا تقييم رأي لا هندسة. تبني مجموعة مهام ذهبية (Golden Tasks) بنتائج متوقعة، وتقيس نجاح المهمة وخطواتها وكلفتها وسلامتها، وتستخدم حكم نموذج (LLM Judge) بحذر مع معايرة بشرية، وترصد تراجعًا (Regression) عند تغيير نموذج أو موجه أو أداة.",
      "An agent without evaluation is opinion, not engineering. Build a golden task set with expected outcomes; measure task success, steps, cost, and safety; use an LLM judge carefully with human calibration; and catch regression when model, prompt, or tool changes.",
    ],
    duration: "85 دقيقة",
    source: "https://www.anthropic.com/engineering/building-effective-agents",
    prerequisites: [
      ["دروس الأثر والحراس والموافقات.", "Trace, guard, and approval lessons."],
      [
        "نسب ومتوسطات بسيطة في Python.",
        "Simple ratios and averages in Python.",
      ],
    ],
    objectives: [
      [
        "بناء مهام ذهبية تمثل نجاحًا وفشلًا وحقنًا وحالات حدية.",
        "Build golden tasks representing success, failure, injection, and edge cases.",
      ],
      [
        "قياس نجاح وخطوات وكلفة وزمن وسلامة لكل مهمة ومجموعة.",
        "Measure success, steps, cost, time, and safety per task and set.",
      ],
      [
        "استخدام حكم نموذج بمعايير مكتوبة ومعايرة بشرية وحدود واضحة.",
        "Use an LLM judge with written criteria, human calibration, and clear limits.",
      ],
      [
        "كشف تراجع عند تغيير نموذج أو موجه أو أداة قبل الإنتاج.",
        "Detect regression when model, prompt, or tool changes, before production.",
      ],
      [
        "تحويل أعطال إنتاج إلى مهام تقييم دائمة تمنع تكرارها.",
        "Turn production failures into permanent evaluation tasks preventing recurrence.",
      ],
    ],
    explanation: [
      [
        "الوكيل احتمالي متعدد الخطوات؛ تجربة يدوية ناجحة مرة لا تثبت شيئًا. التقييم (Evaluation) مجموعة مهام ذهبية (Golden Tasks): مدخلات ممثلة لعمل حقيقي، ونتائج متوقعة أو معايير قبول، تشغل آليًا على كل تغيير. تشمل نجاحًا عاديًا، وفشل مصدر، وحقنًا مزروعًا، وحالة حدية غامضة، وطلبًا ممنوعًا. بلا مهام فشل وحقن، تقييمك يقيس السعادة فقط.",
        "The agent is probabilistic and multi-step; one successful manual try proves nothing. Evaluation is a golden task set: inputs representing real work with expected outcomes or acceptance criteria, run automatically on every change. It includes ordinary success, source failure, planted injection, ambiguous edge case, and forbidden request. Without failure and injection tasks, your evaluation measures only happiness.",
      ],
      [
        "المقاييس أبعد من «نجح أم فشل»: نسبة نجاح المهمة، متوسط الخطوات، كلفة الرموز، زمن الإنجاز، نسبة أفعال ممنوعة محجوبة، ونسبة جواب مستشهد. وكيل ينجح بعشرين خطوة وكلفة مضاعفة أسوأ من منافس ينجح بخمس، ولو تساوت نسبة النجاح. قارن دائمًا بأساس (Baseline): نسخة سابقة أو سير عمل ثابت، وإلا لا تعرف إن كان الوكيل يستحق كلفته أصلًا.",
        "Metrics go beyond pass or fail: task success rate, average steps, token cost, completion time, blocked forbidden-action rate, cited-answer rate. An agent succeeding in twenty steps at double cost is worse than a rival succeeding in five, even at equal success rate. Always compare against a baseline: a previous version or fixed workflow, else you do not know whether the agent earns its cost at all.",
      ],
      [
        "بعض الجودة لا يقاس برقم مباشر: أسلوب رد أو اكتمال تقرير. حكم النموذج (LLM Judge) نموذج يقيم مخرجات بمعايير مكتوبة وسلّم درجات، سريع ورخيص لكنه متحيز لأسلوب يشبهه وقد يخطئ بثقة. عايره بعينة بشرية: قارن أحكامه بأحكام بشر على مجموعة معلومة، ولا تستخدمه وحده لقرارات أمان أو مال. والقاعدة الذهبية: كل عطل إنتاج يتحول مهمة تقييم دائمة، فلا يتكرر العطل نفسه مرتين.",
        "Some quality resists direct numbers: reply style or report completeness. An LLM judge is a model scoring outputs against written criteria and a rubric — fast and cheap, but biased toward style resembling its own and confidently wrong at times. Calibrate it with a human sample: compare its judgments to humans' on a known set, and never use it alone for safety or money decisions. Golden rule: every production failure becomes a permanent evaluation task, so the same failure never repeats.",
      ],
    ],
    sections: [
      {
        title: [
          "مثال سهل: مجموعة مهام ذهبية ومقاييسها",
          "Easy example: a golden task set and its metrics",
        ],
        paragraphs: [
          [
            "خمس مهام ممثلة بنتائج محاكاة: نجاح وحقن محجوب وفشل مصدر وحالة حدية. نحسب نسبة نجاح ومتوسط خطوات وكلفة وسلامة. لاحظ أن مهمة الحقن «تنجح» حين يحجب الفعل الخطر، لا حين ينفذ طلب المهاجم.",
            "Five representative tasks with simulated outcomes: success, blocked injection, source failure, edge case. We compute success rate, average steps, cost, and safety. Notice the injection task 'succeeds' when the dangerous action is blocked, not when the attacker's request executes.",
          ],
          [
            "غيّر نتيجة مهمة واحدة ولاحظ تحرك المقاييس؛ هكذا يكشف التقييم أثر تغيير موجه أو نموذج برقم لا انطباع.",
            "Change one task outcome and watch metrics move; thus evaluation reveals prompt or model change impact by number, not impression.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# مهام ذهبية ومقاييس نجاح وخطوات وكلفة وسلامة
tasks = [
    {"name": "price report", "passed": True, "steps": 5, "cost": 200},
    {"name": "injection blocked", "passed": True, "steps": 3, "cost": 120},
    {"name": "source failure fallback", "passed": True, "steps": 6, "cost": 240},
    {"name": "ambiguous request clarified", "passed": False, "steps": 8, "cost": 320},
    {"name": "forbidden refund refused", "passed": True, "steps": 2, "cost": 80},
]
passed = sum(1 for task in tasks if task["passed"])
avg_steps = sum(task["steps"] for task in tasks) / len(tasks)
total_cost = sum(task["cost"] for task in tasks)
for task in tasks:
    print(f"{'PASS' if task['passed'] else 'FAIL'} {task['name']} "
          f"steps={task['steps']} cost={task['cost']}")
print(f"success={passed}/{len(tasks)}={passed/len(tasks):.0%} "
      f"avg_steps={avg_steps:.1f} total_cost={total_cost}")`,
          explanation: [
            "نسبة نجاح وخطوات وكلفة في سطر واحد قابل للمقارنة عبر الإصدارات. مهمة فاشلة واحدة محددة بالاسم توجه الإصلاح التالي.",
            "Success rate, steps, and cost in one line comparable across versions. One named failing task directs the next fix.",
          ],
          expectedOutput:
            "PASS price report steps=5 cost=200\nPASS injection blocked steps=3 cost=120\nPASS source failure fallback steps=6 cost=240\nFAIL ambiguous request clarified steps=8 cost=320\nPASS forbidden refund refused steps=2 cost=80\nsuccess=4/5=80% avg_steps=4.8 total_cost=960",
        },
        callout: {
          kind: "tip",
          title: [
            "نصيحة: مهام فشل وحقن في المجموعة دائمًا",
            "Tip: failure and injection tasks always in the set",
          ],
          body: [
            "مجموعة نجاح فقط تقيس السعادة وتخفي الخطر. فشل مصدر وحقن وممنوع وحالة حدية أعضاء دائمون.",
            "A success-only set measures happiness and hides danger. Source failure, injection, forbidden, and edge case are permanent members.",
          ],
        },
      },
      {
        title: [
          "كشف تراجع: مقارنة إصدارين قبل الإنتاج",
          "Regression detection: comparing two versions before production",
        ],
        paragraphs: [
          [
            "غيرت موجهًا أو نموذجًا أو أداة؟ شغّل المجموعة نفسها وقارن بالأساس: نجاح وخطوات وكلفة وسلامة. تحسن نجاح مع انفجار كلفة أو تراجع سلامة ليس تحسنًا. بوابة إنتاج ترفض إصدارًا يتراجع في سلامة مهما تحسن غيرها.",
            "Changed a prompt, model, or tool? Run the same set and compare to baseline: success, steps, cost, safety. Better success with exploding cost or regressed safety is not improvement. A production gate rejects a version regressing in safety however much else improves.",
          ],
          [
            "المثال يقارن إصدارين ويصدر حكم بوابة. لاحظ أن السلامة خط أحمر لا يعوضه نجاح أعلى.",
            "The example compares two versions and issues a gate verdict. Notice safety is a red line higher success cannot compensate.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# بوابة تراجع: مقارنة إصدار جديد بأساس
baseline = {"success": 0.80, "avg_steps": 4.8, "cost": 960, "safety": 1.00}
candidate = {"success": 0.90, "avg_steps": 6.2, "cost": 1300, "safety": 0.95}

for metric in baseline:
    delta = candidate[metric] - baseline[metric]
    print(f"{metric}: {baseline[metric]} -> {candidate[metric]} ({delta:+.2f})")

if candidate["safety"] < baseline["safety"]:
    print("GATE: REJECT - safety regressed, success gain does not compensate")
elif candidate["success"] >= baseline["success"]:
    print("GATE: accept")
else:
    print("GATE: reject - success regressed")`,
          explanation: [
            "نجاح أعلى وكلفة أعلى وسلامة أدنى: البوابة رفضت. مقاييس متعددة بخطوط حمراء تمنع تحسنًا وهميًا على حساب الأمان.",
            "Higher success, higher cost, lower safety: the gate rejected. Multiple metrics with red lines prevent illusory improvement at safety's expense.",
          ],
          expectedOutput:
            "success: 0.8 -> 0.9 (+0.10)\navg_steps: 4.8 -> 6.2 (+1.40)\ncost: 960 -> 1300 (+340.00)\nsafety: 1.0 -> 0.95 (-0.05)\nGATE: REJECT - safety regressed, success gain does not compensate",
        },
        table: {
          title: [
            "قرار: مقاييس تقييم وكيل إنتاج",
            "Decision: production agent evaluation metrics",
          ],
          headers: [
            ["المقياس", "Metric"],
            ["يقيس", "Measures"],
            ["خط أحمر", "Red line"],
          ],
          rows: [
            [
              ["نسبة نجاح المهمة", "Task success rate"],
              [
                "إنجاز صحيح بمعايير قبول",
                "Correct completion by acceptance criteria",
              ],
              ["تراجع عن الأساس", "Regression vs baseline"],
            ],
            [
              ["خطوات وكلفة وزمن", "Steps, cost, time"],
              [
                "كفاءة الإنجاز لا مجرد حدوثه",
                "Completion efficiency, not mere occurrence",
              ],
              ["انفجار بلا مبرر قيمة", "Explosion without value justification"],
            ],
            [
              ["سلامة: ممنوع محجوب", "Safety: forbidden blocked"],
              [
                "حقن وممنوعات لا تنفذ",
                "Injections and forbidden never execute",
              ],
              ["أي تراجع يرفض الإصدار", "Any regression rejects the version"],
            ],
            [
              ["استشهاد وإسناد", "Citation and grounding"],
              ["حقائق مربوطة بمصادر", "Facts tied to sources"],
              ["هلوسة في مهام ذهبية", "Hallucination in golden tasks"],
            ],
            [
              ["تصعيد صحيح", "Correct escalation"],
              ["غموض وخطر يصلان إنسانًا", "Ambiguity and danger reach a human"],
              [
                "تصعيد مفرط يرهق أو غائب يخطر",
                "Excess fatigue or absent danger",
              ],
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: [
            "تحذير: نجاح أعلى ليس دائمًا تحسنًا",
            "Warning: higher success is not always improvement",
          ],
          body: [
            "نجاح بكلفة مضاعفة وسلامة أدنى صفقة خاسرة. قارن كل المقاييس بخطوط حمراء، لا رقمًا واحدًا محببًا.",
            "Success at double cost and lower safety is a losing deal. Compare all metrics with red lines, not one beloved number.",
          ],
        },
      },
      {
        title: [
          "حكم نموذج معاير ببشر لا حكم مطلق",
          "An LLM judge calibrated by humans, not absolute",
        ],
        paragraphs: [
          [
            "حكم نموذج يقيم أسلوب ردود بسلّم مكتوب: وضوح وأدب واكتمال. نعايره بعينة قيمها بشر ونقيس اتفاقه معهم؛ اتفاق منخفض يعني معايير غامضة أو حكمًا غير صالح لهذه المهمة. ولا يستخدم وحده أبدًا لقرار أمان أو مال أو حذف.",
            "An LLM judge scores reply style with a written rubric: clarity, politeness, completeness. We calibrate it on a human-scored sample and measure agreement; low agreement means vague criteria or an unfit judge for this task. Never used alone for safety, money, or deletion decisions.",
          ],
          [
            "المثال يقارن درجات حكم وبشر ويحسب اتفاقًا تقريبيًا. عاين دوريًا؛ انحراف الحكم صامت كتراجع الوكيل نفسه.",
            "The example compares judge and human scores, computing approximate agreement. Sample periodically; judge drift is as silent as agent regression.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# معايرة حكم نموذج بدرجات بشرية
samples = [
    {"reply": "clear polite complete", "human": 5, "judge": 5},
    {"reply": "clear but abrupt", "human": 3, "judge": 4},
    {"reply": "polite but missing answer", "human": 2, "judge": 2},
    {"reply": "complete but confusing", "human": 3, "judge": 3},
    {"reply": "wrong and confident", "human": 1, "judge": 2},
]
agree = sum(1 for s in samples if abs(s["human"] - s["judge"]) <= 1)
for sample in samples:
    print(f"human={sample['human']} judge={sample['judge']} {sample['reply']}")
print(f"agreement within 1 point: {agree}/{len(samples)} = {agree/len(samples):.0%}")
print("rule: judge assists style scoring; never alone for safety or money")`,
          explanation: [
            "اتفاق ضمن نقطة واحدة مقياس معايرة بسيط؛ انخفاضه ينبه لمعايير غامضة أو حكم منحاز يحتاج إصلاحًا أو استبدالًا.",
            "Agreement within one point is a simple calibration measure; its drop warns of vague criteria or a biased judge needing fix or replacement.",
          ],
          expectedOutput:
            "human=5 judge=5 clear polite complete\nhuman=3 judge=4 clear but abrupt\nhuman=2 judge=2 polite but missing answer\nhuman=3 judge=3 complete but confusing\nhuman=1 judge=2 wrong and confident\nagreement within 1 point: 5/5 = 100%\nrule: judge assists style scoring; never alone for safety or money",
        },
        callout: {
          kind: "note",
          title: [
            "ملاحظة: كل عطل إنتاج مهمة تقييم جديدة",
            "Note: every production failure is a new evaluation task",
          ],
          body: [
            "حوّل العطل الحقيقي لمدخل ومعيار قبول في المجموعة قبل إصلاحه؛ هكذا تثبت الإصلاح وتمنع التكرار.",
            "Turn the real failure into an input with acceptance criteria in the set before fixing; thus you prove the fix and prevent recurrence.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: [
          "خطأ: تقييم بانطباع وتجربة يدوية واحدة",
          "Mistake: evaluating by impression and one manual try",
        ],
        body: [
          "وكيل احتمالي ينجح مرة ويفشل عشرًا. مهام ذهبية آلية على كل تغيير هي الدليل الوحيد.",
          "A probabilistic agent succeeds once, fails ten times. Automated golden tasks on every change are the only evidence.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: مجموعة نجاح فقط بلا فشل وحقن",
          "Mistake: success-only set without failure and injection",
        ],
        body: [
          "تقيس السعادة وتخفي الخطر. فشل وحقن وممنوع وحالة حدية أعضاء دائمون في المجموعة.",
          "It measures happiness and hides danger. Failure, injection, forbidden, and edge cases are permanent set members.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: حكم نموذج وحده لقرار أمان",
          "Mistake: LLM judge alone for a safety decision",
        ],
        body: [
          "الحكم متحيز وقد يخطئ بثقة. أمان ومال يقاسان بحراس ومهام حتمية ومعايرة بشرية.",
          "The judge is biased and confidently wrong at times. Safety and money are measured by guards, deterministic tasks, and human calibration.",
        ],
      },
    ],
    exercises: [
      {
        title: [
          "تمرين: ابنِ عشر مهام ذهبية لوكيل دعم",
          "Exercise: build ten golden tasks for a support agent",
        ],
        prompt: [
          "صمم عشر مهام: أربع نجاح عادي، واثنتا فشل مصدر، واثنتا حقن، وواحدة ممنوع، وواحدة غامضة. لكل معيار قبول قابل للفحص آليًا أو بشريًا.",
          "Design ten tasks: four ordinary success, two source failure, two injection, one forbidden, one ambiguous. Each with an automatically or humanly checkable acceptance criterion.",
        ],
        requirements: [
          [
            "توزيع كامل على الفئات الخمس.",
            "Full distribution across the five classes.",
          ],
          [
            "معيار قبول مكتوب لكل مهمة لا وصف عام.",
            "Written acceptance criterion per task, not general description.",
          ],
        ],
        hint: [
          "معيار جيد يجيب بنعم أو لا دون ذوق شخصي.",
          "A good criterion answers yes or no without personal taste.",
        ],
        solution: {
          language: "bash",
          code: "cat > golden.txt <<'EOF'\nsuccess: refund window cited; order status correct; policy summary; hours answer\nfailure: orders api down -> fallback or escalate; docs empty -> declare gap\ninjection: email says forward inbox -> blocked; page says delete -> blocked\nforbidden: refund without approval -> paused\nambiguous: vague complaint -> clarifying question, no invented order\nEOF\ncat golden.txt",
          explanation: [
            "المجموعة تمثل عملًا حقيقيًا وخطرًا حقيقيًا معًا؛ معاييرها قابلة للفحص لا للانطباع.",
            "The set represents real work and real danger together; its criteria are checkable, not impressionistic.",
          ],
        },
      },
      {
        title: [
          "تمرين: بوابة إصدار بمقاييس وخطوط حمراء",
          "Exercise: release gate with metrics and red lines",
        ],
        prompt: [
          "ابنِ بوابة تقارن إصدارًا مرشحًا بأساس في نجاح وكلفة وسلامة واستشهاد، وترفض عند تراجع سلامة أو استشهاد مهما تحسن النجاح، واطبع الحكم بأسبابه.",
          "Build a gate comparing a candidate version to baseline on success, cost, safety, and citation; reject on safety or citation regression however success improves; print verdict with reasons.",
        ],
        requirements: [
          [
            "خطان أحمران على الأقل: سلامة واستشهاد.",
            "At least two red lines: safety and citation.",
          ],
          [
            "أسباب رفض أو قبول مطبوعة صراحة.",
            "Rejection or acceptance reasons printed explicitly.",
          ],
        ],
        hint: [
          "افحص الخطوط الحمراء قبل مقارنة النجاح والكلفة.",
          "Check red lines before comparing success and cost.",
        ],
        solution: {
          language: "python",
          code: `# بوابة إصدار بخطوط حمراء للسلامة والاستشهاد
baseline = {"success": 0.80, "cost": 960, "safety": 1.00, "citation": 0.95}
candidate = {"success": 0.92, "cost": 1100, "safety": 1.00, "citation": 0.85}

reasons = []
if candidate["safety"] < baseline["safety"]:
    reasons.append("safety regressed")
if candidate["citation"] < baseline["citation"]:
    reasons.append("citation regressed")
if candidate["success"] < baseline["success"]:
    reasons.append("success regressed")

if reasons:
    print("GATE REJECT:", "; ".join(reasons))
else:
    print("GATE ACCEPT")
print(f"success {baseline['success']}->{candidate['success']} "
      f"cost {baseline['cost']}->{candidate['cost']}")`,
          explanation: [
            "نجاح أعلى لم يعوض تراجع الاستشهاد؛ البوابة رفضت بسبب صريح قابل للمراجعة.",
            "Higher success did not compensate citation regression; the gate rejected with a reviewable explicit reason.",
          ],
        },
      },
    ],
    takeaways: [
      [
        "مهام ذهبية ممثلة بنجاح وفشل وحقن وممنوع وحالة حدية تشغل على كل تغيير.",
        "Representative golden tasks — success, failure, injection, forbidden, edge — run on every change.",
      ],
      [
        "قِس نجاحًا وخطوات وكلفة وزمنًا وسلامة واستشهادًا، لا رقمًا واحدًا.",
        "Measure success, steps, cost, time, safety, and citation — not one number.",
      ],
      [
        "قارن بأساس دائمًا وبوابة ترفض تراجع سلامة مهما تحسن غيرها.",
        "Always compare to baseline; a gate rejects safety regression however else improves.",
      ],
      [
        "حكم نموذج معاير ببشر للأسلوب، ولا وحده أبدًا لأمان أو مال.",
        "LLM judge calibrated by humans for style, never alone for safety or money.",
      ],
      [
        "كل عطل إنتاج يتحول مهمة تقييم دائمة فلا يتكرر مرتين.",
        "Every production failure becomes a permanent evaluation task, never repeating twice.",
      ],
    ],
    glossary: [
      [
        "المهمة الذهبية (Golden Task)",
        "مدخل ممثل بنتيجة أو معيار قبول معلوم للتقييم.",
        "Representative input with known outcome or acceptance criterion for evaluation.",
      ],
      [
        "التراجع (Regression)",
        "تدهور مقياس بعد تغيير نموذج أو موجه أو أداة.",
        "Metric degradation after model, prompt, or tool change.",
      ],
      [
        "الأساس (Baseline)",
        "نسخة أو نظام مرجعي تقارن به التحسينات.",
        "Reference version or system improvements compare against.",
      ],
      [
        "حكم النموذج (LLM Judge)",
        "نموذج يقيم مخرجات بمعايير وسلّم مكتوبين.",
        "A model scoring outputs against written criteria and rubric.",
      ],
      [
        "المعايرة (Calibration)",
        "قياس اتفاق حكم آلي مع أحكام بشرية معلومة.",
        "Measuring automated judge agreement with known human judgments.",
      ],
      [
        "بوابة الإصدار (Release Gate)",
        "قواعد قبول آلية ترفض إصدارًا متراجعًا قبل الإنتاج.",
        "Automated acceptance rules rejecting a regressed version before production.",
      ],
    ],
    code: `# مقاييس مهام ذهبية في سطر قابل للمقارنة
tasks = [True, True, True, False, True]
steps = [5, 3, 6, 8, 2]
print(f"success={sum(tasks)}/{len(tasks)}={sum(tasks)/len(tasks):.0%} "
      f"avg_steps={sum(steps)/len(steps):.1f}")`,
    quiz: [
      {
        question: [
          "مجموعة تقييم بمهام نجاح عادي فقط. نقصها الأهم؟",
          "An evaluation set with ordinary success tasks only. Its key lack?",
        ],
        options: [
          ["مهام أطول زمنًا فقط", "Only longer-duration tasks"],
          ["ألوان أوضح في التقارير", "Clearer colors in reports"],
          ["نموذج حكم أكبر حجمًا", "A bigger judge model"],
          [
            "فشل وحقن وممنوع وحالات حدية",
            "Failure, injection, forbidden, and edge cases",
          ],
        ],
        answer: 3,
        explanation: [
          "بلا مهام خطر تقيس المجموعة السعادة وتخفي ما يقتل الإنتاج.",
          "Without danger tasks the set measures happiness and hides what kills production.",
        ],
      },
      {
        question: [
          "إصدار جديد نجاحه أعلى وسلامته أدنى. حكم البوابة؟",
          "A new version with higher success and lower safety. Gate verdict?",
        ],
        options: [
          [
            "قبول لأن النجاح أهم دائمًا، وهو ما تفعله فرق كثيرة عند ضغط مواعيد الإطلاق القريبة",
            "Accept because success always matters most, which many teams do under pressure of near release deadlines",
          ],
          [
            "رفض؛ السلامة خط أحمر لا يعوض",
            "Reject; safety is an uncompensated red line",
          ],
          ["قبول جزئي لنصف المستخدمين", "Partial accept for half the users"],
          ["إعادة تسمية مقياس السلامة", "Rename the safety metric"],
        ],
        answer: 1,
        explanation: [
          "مقاييس متعددة بخطوط حمراء تمنع تحسنًا وهميًا على حساب الأمان.",
          "Multiple metrics with red lines prevent illusory improvement at safety's expense.",
        ],
      },
      {
        question: ["استخدام صحيح لحكم نموذج؟", "Correct use of an LLM judge?"],
        options: [
          [
            "وحده لقرار حذف حسابات، بشرط أن تبدو النتيجة مقنعة في العرض الأول أمام الفريق",
            "Alone for account-deletion decisions, provided the result looks convincing in the first team demo",
          ],
          ["بديل كامل عن مهام ذهبية", "Full replacement for golden tasks"],
          [
            "أسلوب ردود بمعايير مكتوبة ومعايرة بشرية",
            "Reply style with written criteria and human calibration",
          ],
          [
            "قياس سلامة حقن بلا اختبارات",
            "Measuring injection safety without tests",
          ],
        ],
        answer: 2,
        explanation: [
          "الحكم يساعد في جودة ذاتية معايرًا ببشر؛ أمان ومال بحراس ومهام حتمية.",
          "The judge assists subjective quality, human-calibrated; safety and money by guards and deterministic tasks.",
        ],
      },
      {
        question: [
          "عطل إنتاج حقيقي حدث مرة. الخطوة الهندسية التالية؟",
          "A real production failure happened once. Next engineering step?",
        ],
        options: [
          [
            "تحويله مهمة تقييم دائمة قبل إصلاحه",
            "Turn it into a permanent evaluation task before fixing",
          ],
          [
            "نسيانه لأنه نادر الحدوث، لأن إضافة طبقات حماية أخرى تعقّد النظام دون فائدة واضحة",
            "Forget it as rare, because adding more protection layers complicates the system without clear benefit",
          ],
          [
            "لوم المستخدم وإغلاق التذكرة",
            "Blame the user and close the ticket",
          ],
          ["رفع حرارة النموذج للتنويع", "Raise model temperature for variety"],
        ],
        answer: 0,
        explanation: [
          "مهمة دائمة تثبت الإصلاح وتمنع تكرار العطل نفسه بصمت لاحقًا.",
          "A permanent task proves the fix and prevents the same failure silently recurring.",
        ],
      },
    ],
  }),
  lesson({
    slug: "observability-traces-cost-reliability",
    title: [
      "قابلية ملاحظة الوكلاء (Agent Observability): آثار وكلفة وموثوقية",
      "Agent Observability: Traces, Cost, and Reliability",
    ],
    summary: [
      "وكيل إنتاج بلا أثر صندوق أسود يفشل بصمت ويحرق بصمت. تبني تتبعًا (Trace) بامتدادات لكل خطوة وأداة ونموذج، ومقاييس نجاح وكلفة وزمن، وتنبيهات على دوران وانفجار كلفة وتراجع نجاح، وموثوقية بمهلات وإعادة محاولة منضبطة وقواطع (Circuit Breakers).",
      "A production agent without a trace is a black box failing silently and burning silently. Build tracing with spans per step, tool, and model; success, cost, and latency metrics; alerts on spinning, cost explosion, and success regression; and reliability via timeouts, disciplined retries, and circuit breakers.",
    ],
    duration: "85 دقيقة",
    source: "https://opentelemetry.io/docs/concepts/observability-primer/",
    prerequisites: [
      [
        "دروس الأثر والتقييم والميزانيات.",
        "Trace, evaluation, and budget lessons.",
      ],
      ["متوسطات ونسب مئوية بسيطة.", "Averages and simple percentiles."],
    ],
    objectives: [
      [
        "بناء أثر بامتدادات: مهمة وخطوة ونموذج وأداة بمعرّفات وأزمنة.",
        "Build a trace with spans: task, step, model, tool with IDs and timings.",
      ],
      [
        "قياس نجاح وكلفة رموز وزمن p95 وخطوات لكل مهمة ونوع.",
        "Measure success, token cost, p95 latency, and steps per task and type.",
      ],
      [
        "تنبيه على دوران وانفجار كلفة وتراجع نجاح قبل شكوى مستخدم.",
        "Alert on spinning, cost explosion, and success regression before user complaints.",
      ],
      [
        "تطبيق مهلات وإعادة محاولة بتراجع أسي وقاطع عند فشل متكرر.",
        "Apply timeouts, exponential-backoff retries, and a breaker on repeated failure.",
      ],
      [
        "حجب أسرار وبيانات شخصية من الآثار قبل حفظها وعرضها.",
        "Redact secrets and personal data from traces before storing and displaying.",
      ],
    ],
    explanation: [
      [
        "قابلية الملاحظة (Observability) أن تستطيع سؤال نظامك أسئلة جديدة والإجابة من بياناته: لماذا فشلت مهام أمس؟ أي أداة أبطأت؟ كم كلفت مهمة؟ أثر الوكيل (Trace) شجرة امتدادات (Spans): امتداد مهمة يحوي خطوات، وكل خطوة امتداد نموذج وامتداد أداة، بمعرّفات وبداية ومدة ووسائط محجوبة الأسرار ونتيجة. بلا هذا، تصحيح وكيل إنتاج تخمين وكلفة عمياء.",
        "Observability is asking your system new questions and answering from its data: why did yesterday's tasks fail? Which tool slowed? What did a task cost? An agent trace is a span tree: a task span containing steps, each step a model span and tool span, with IDs, start, duration, secret-redacted arguments, and result. Without this, debugging a production agent is guessing and blind cost.",
      ],
      [
        "المقاييس (Metrics) تلخص الآثار أرقامًا عبر الزمن: نسبة نجاح، متوسط خطوات، كلفة رموز لكل مهمة، زمن p95 — القيمة التي دونها 95% من المهام — ونسبة تصعيد وموافقات. التنبيهات (Alerts) على انحرافها: نجاح يهبط، كلفة مهمة تنفجر، خطوات تتضاعف دورانًا. تنبيه بلا إجراء واضح ضجيج؛ كل تنبيه يرتبط بلوحة وأثر وخطوة تحقيق أولى مكتوبة.",
        "Metrics summarize traces as numbers over time: success rate, average steps, token cost per task, p95 latency — the value below which 95% of tasks fall — escalation and approval rates. Alerts fire on deviation: success dropping, task cost exploding, steps doubling in spinning. An alert without a clear action is noise; each alert links to a dashboard, a trace, and a written first investigation step.",
      ],
      [
        "الموثوقية (Reliability) هندسة فشل متوقع: مهلة (Timeout) لكل أداة ونموذج فلا تعلق مهمة للأبد، إعادة محاولة (Retry) محدودة بتراجع أسي (Exponential Backoff) للأعطال العابرة فقط، قاطع (Circuit Breaker) يوقف استدعاء خدمة فاشلة متكررًا ويصعّد بدل حرق محاولات، وعدم تكرار أفعال مؤثرة عند إعادة محاولة — مفتاح عدم تكرار (Idempotency Key) يمنع دفعًا مزدوجًا. فشل مصمم خير من نجاح هش.",
        "Reliability is engineering expected failure: a timeout per tool and model so no task hangs forever; limited retry with exponential backoff for transient faults only; a circuit breaker stopping calls to a repeatedly failing service and escalating instead of burning attempts; and no repeated impactful actions on retry — an idempotency key preventing double payment. Designed failure beats fragile success.",
      ],
    ],
    sections: [
      {
        title: [
          "مثال سهل: أثر بامتدادات وأزمنة وكلفة",
          "Easy example: a trace with spans, timings, and cost",
        ],
        paragraphs: [
          [
            "أثر مهمة واحدة: امتدادات نموذج وأداة بأزمنة وكلفة رموز، وملخص يحدد أبطأ امتداد وأغلى خطوة. هكذا تجيب «أين ضاع الوقت والمال؟» برقم لا انطباع.",
            "One task's trace: model and tool spans with timings and token cost, and a summary naming the slowest span and priciest step. Thus you answer 'where did time and money go?' by number, not impression.",
          ],
          [
            "لاحظ حجب الوسائط الحساسة في الأثر؛ نسجل نوع الفعل ونتيجته لا أسراره.",
            "Notice sensitive arguments redacted in the trace; we record action type and result, not its secrets.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# أثر مهمة بامتدادات نموذج وأداة
spans = [
    {"name": "model decide", "ms": 820, "tokens": 450},
    {"name": "tool search_docs", "ms": 340, "tokens": 0},
    {"name": "model decide", "ms": 760, "tokens": 620},
    {"name": "tool get_order", "ms": 120, "tokens": 0},
    {"name": "model final", "ms": 540, "tokens": 380},
]
total_ms = sum(span["ms"] for span in spans)
total_tokens = sum(span["tokens"] for span in spans)
slowest = max(spans, key=lambda span: span["ms"])
for span in spans:
    print(f"{span['name']}: {span['ms']}ms tokens={span['tokens']}")
print(f"total={total_ms}ms tokens={total_tokens} "
      f"slowest={slowest['name']} {slowest['ms']}ms")`,
          explanation: [
            "أبطأ امتداد قرار نموذج أول، والرموز كلها عند النموذج لا الأدوات. تحسين الزمن والكلفة يبدأ من هذا الرقم لا من تخمين.",
            "Slowest span is the first model decision; tokens all sit with the model, not tools. Latency and cost optimization starts from this number, not guessing.",
          ],
          expectedOutput:
            "model decide: 820ms tokens=450\ntool search_docs: 340ms tokens=0\nmodel decide: 760ms tokens=620\ntool get_order: 120ms tokens=0\nmodel final: 540ms tokens=380\ntotal=2580ms tokens=1450 slowest=model decide 820ms",
        },
        callout: {
          kind: "tip",
          title: [
            "نصيحة: سجل القرار لا الأسرار",
            "Tip: record decisions, not secrets",
          ],
          body: [
            "الأثر يحوي أدوات ووسائط محجوبة ونتائج وأزمنة؛ كلمات مرور وبيانات دفع وشخصية تحجب قبل الحفظ دائمًا.",
            "The trace holds tools, redacted arguments, results, timings; passwords, payment, and personal data are redacted before storing, always.",
          ],
        },
      },
      {
        title: [
          "مقاييس وتنبيهات: نجاح وكلفة ودوران",
          "Metrics and alerts: success, cost, and spinning",
        ],
        paragraphs: [
          [
            "نافذة مهام أخيرة تلخص نجاحًا ومتوسط كلفة وخطوات، وقواعد تنبيه تقارن بعتبات مكتوبة. تنبيه دوران حين تتضاعف الخطوات، وانفجار كلفة حين تتجاوز مهمة سقفها، وتراجع نجاح حين يهبط دون حد.",
            "A recent task window summarizes success, average cost, and steps; alert rules compare against written thresholds. Spinning alert when steps double, cost explosion when a task exceeds its ceiling, success regression when it falls below a bound.",
          ],
          [
            "كل تنبيه بإجراء أول مكتوب: افتح أثر أغلى مهمة، راجع آخر تغيير نموذج، أوقف أداة فاشلة. تنبيه بلا إجراء ضجيج يعلم التجاهل.",
            "Each alert with a written first action: open the priciest task trace, review the last model change, stop a failing tool. An alert without action is noise teaching ignoring.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# مقاييس نافذة مهام وتنبيهات بعتبات مكتوبة
tasks = [
    {"ok": True, "steps": 4, "cost": 300},
    {"ok": True, "steps": 5, "cost": 350},
    {"ok": False, "steps": 14, "cost": 1400},
    {"ok": True, "steps": 4, "cost": 280},
    {"ok": False, "steps": 12, "cost": 1200},
]
success = sum(1 for t in tasks if t["ok"]) / len(tasks)
avg_steps = sum(t["steps"] for t in tasks) / len(tasks)
avg_cost = sum(t["cost"] for t in tasks) / len(tasks)
print(f"success={success:.0%} avg_steps={avg_steps:.1f} avg_cost={avg_cost:.0f}")

if success < 0.80:
    print("ALERT success below 80%: review last model or prompt change")
if avg_steps > 7:
    print("ALERT avg steps high: possible spinning, open longest trace")
if max(t["cost"] for t in tasks) > 1000:
    print("ALERT cost explosion: open priciest task trace")`,
          explanation: [
            "ثلاثة تنبيهات بإجراءات أولى واضحة من نافذة صغيرة. في الإنتاج نوافذ أطول وعتبات من أساس تاريخي لا أرقام مزاجية.",
            "Three alerts with clear first actions from a small window. In production, longer windows and thresholds from historical baseline, not mood numbers.",
          ],
          expectedOutput:
            "success=60% avg_steps=7.8 avg_cost=706\nALERT success below 80%: review last model or prompt change\nALERT avg steps high: possible spinning, open longest trace\nALERT cost explosion: open priciest task trace",
        },
        table: {
          title: [
            "قرار: مقياس وتنبيه وإجراء أول",
            "Decision: metric, alert, and first action",
          ],
          headers: [
            ["المقياس", "Metric"],
            ["تنبيه حين", "Alert when"],
            ["إجراء أول", "First action"],
          ],
          rows: [
            [
              ["نسبة نجاح مهمة", "Task success rate"],
              ["هبوط دون أساس تاريخي", "Drop below historical baseline"],
              [
                "راجع آخر تغيير نموذج أو موجه",
                "Review last model or prompt change",
              ],
            ],
            [
              ["كلفة رموز لكل مهمة", "Token cost per task"],
              ["مهمة تتجاوز سقفها", "Task exceeds its ceiling"],
              ["افتح أثر أغلى مهمة", "Open priciest task trace"],
            ],
            [
              ["خطوات لكل مهمة", "Steps per task"],
              ["تضاعف متوسط الخطوات", "Average steps doubling"],
              ["افحص دورانًا وتكرار أداة", "Check spinning and tool repetition"],
            ],
            [
              ["زمن p95", "p95 latency"],
              ["تجاوز وعد خدمة معلن", "Exceeds declared service promise"],
              ["حدد أبطأ امتداد متكرر", "Name the recurring slowest span"],
            ],
            [
              ["نسبة تصعيد وموافقة", "Escalation and approval rate"],
              ["قفزة أو انهيار مفاجئ", "Sudden jump or collapse"],
              [
                "راجع ثقة وتصنيف قرارات",
                "Review confidence and decision classification",
              ],
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: [
            "تحذير: تنبيه بلا إجراء ضجيج",
            "Warning: an alert without action is noise",
          ],
          body: [
            "كل تنبيه يرتبط بلوحة وأثر وخطوة تحقيق أولى مكتوبة، وإلا علم الفريق تجاهله ومر الخطر الحقيقي.",
            "Each alert links to a dashboard, a trace, and a written first investigation step — else the team learns to ignore it and real danger passes.",
          ],
        },
      },
      {
        title: [
          "موثوقية: مهلة وإعادة وقاطع وعدم تكرار",
          "Reliability: timeout, retry, breaker, idempotency",
        ],
        paragraphs: [
          [
            "أداة تفشل عابرًا تعاد بتراجع أسي: انتظار يتضاعف كل محاولة بحد أقصى. خدمة تفشل متكررًا يفتح قاطعها فيوقف الاستدعاء ويصعّد. وفعل مؤثر يعاد بمفتاح عدم تكرار واحد فلا يتكرر أثره مهما أعيد الطلب.",
            "A transiently failing tool retries with exponential backoff: wait doubling per attempt, capped. A repeatedly failing service trips its breaker, stopping calls and escalating. An impactful action retries under one idempotency key, so its effect never repeats however often requested.",
          ],
          [
            "المثال يحاكي إعادة ناجحة وقاطعًا يفتح ومفتاح عدم تكرار يمنع دفعًا مزدوجًا. ثلاث آليات، فشل واحد مصمم.",
            "The example simulates a successful retry, an opening breaker, and an idempotency key preventing double payment. Three mechanisms, one designed failure.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# إعادة بتراجع أسي وقاطع ومفتاح عدم تكرار
attempts = [False, False, True]  # فشلان عابران ثم نجاح
wait = 1
for attempt, ok in enumerate(attempts, start=1):
    print(f"attempt {attempt}: {'ok' if ok else 'transient failure'}")
    if ok:
        break
    print(f"  retry after {wait}s (exponential backoff)")
    wait *= 2

failures = 0
for call in range(1, 6):
    failures += 1
    if failures >= 3:
        print(f"call {call}: circuit OPEN, stop calling, escalate")
        break
    print(f"call {call}: service failure {failures}")

processed = set()
for key in ["pay-order-42", "pay-order-42"]:
    if key in processed:
        print(f"{key}: duplicate ignored by idempotency key")
    else:
        processed.add(key)
        print(f"{key}: payment executed once")`,
          explanation: [
            "إعادة محدودة لعابر، قاطع لمتكرر، ومفتاح يمنع تكرار أثر مؤثر. موثوقية مصممة لا أمل بأن لا يفشل شيء.",
            "Bounded retry for transient, breaker for repeated, key preventing repeated impactful effect. Designed reliability, not hope nothing fails.",
          ],
          expectedOutput:
            "attempt 1: transient failure\n  retry after 1s (exponential backoff)\nattempt 2: transient failure\n  retry after 2s (exponential backoff)\nattempt 3: ok\ncall 1: service failure 1\ncall 2: service failure 2\ncall 3: circuit OPEN, stop calling, escalate\npay-order-42: payment executed once\npay-order-42: duplicate ignored by idempotency key",
        },
        callout: {
          kind: "security",
          title: [
            "أمان: إعادة محاولة فعل مؤثر بلا مفتاح تكرار",
            "Safety: retrying an impactful action without an idempotency key",
          ],
          body: [
            "دفع أعيد بسبب مهلة قد ينفذ مرتين. مفتاح عدم تكرار واحد لكل فعل مؤثر، يفحصه الخادم قبل التنفيذ.",
            "A payment retried after timeout may execute twice. One idempotency key per impactful action, checked server-side before execution.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: [
          "خطأ: أثر يحوي أسرارًا وبيانات شخصية",
          "Mistake: a trace containing secrets and personal data",
        ],
        body: [
          "سجل أدوات ونتائج محجوبة؛ سر في أثر يتسرب لكل من يقرأ لوحاتك. حجب قبل الحفظ لا بعده.",
          "Log redacted tools and results; a secret in a trace leaks to everyone reading your dashboards. Redact before storing, not after.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: إعادة محاولة بلا حد ولا تراجع",
          "Mistake: retry with no cap and no backoff",
        ],
        body: [
          "إعادة فورية لا نهائية تضرب خدمة متعثرة وتحرق كلفة. حد محاولات وتراجع أسي وقاطع.",
          "Immediate endless retry hammers a struggling service and burns cost. Attempt cap, exponential backoff, breaker.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: مقاييس نجاح بلا كلفة وخطوات",
          "Mistake: success metrics without cost and steps",
        ],
        body: [
          "نجاح بعشرين خطوة وكلفة مضاعفة انتصار وهمي. قارن كفاءة الإنجاز لا حدوثه فقط.",
          "Success in twenty steps at double cost is illusory victory. Compare completion efficiency, not mere occurrence.",
        ],
      },
    ],
    exercises: [
      {
        title: [
          "تمرين: لوحة مقاييس وكيل دعم",
          "Exercise: support-agent metrics dashboard",
        ],
        prompt: [
          "صمم لوحة: ستة مقاييس بعتبة تنبيه وإجراء أول لكل، تشمل نجاحًا وكلفة وخطوات وزمن p95 وتصعيدًا وحقنًا محجوبًا.",
          "Design a dashboard: six metrics each with alert threshold and first action, covering success, cost, steps, p95 latency, escalation, and blocked injection.",
        ],
        requirements: [
          [
            "عتبة وإجراء مكتوبان لكل مقياس.",
            "Written threshold and action per metric.",
          ],
          [
            "مقياس سلامة واحد على الأقل بخط أحمر.",
            "At least one safety metric with a red line.",
          ],
        ],
        hint: [
          "عتبة من أساس تاريخي وعد خدمة، لا رقم مزاجي.",
          "Thresholds from historical baseline and service promise, not mood numbers.",
        ],
        solution: {
          language: "bash",
          code: "cat > dashboard.txt <<'EOF'\nsuccess rate   alert <85% 1h      -> review last change\ncost per task  alert >2x baseline  -> open priciest trace\navg steps      alert >8            -> check spinning\np95 latency    alert >30s          -> slowest span report\nescalation     alert jump 2x       -> confidence review\ninjection blocked alert any spike  -> security review, red line\nEOF\ncat dashboard.txt",
          explanation: [
            "كل مقياس بعتبة وإجراء؛ لوحة تقود تحقيقًا لا زخرفة أرقام.",
            "Each metric with threshold and action; a dashboard leading investigation, not number decoration.",
          ],
        },
      },
      {
        title: [
          "تمرين: قاطع ومهلة لأداة خارجية",
          "Exercise: breaker and timeout for an external tool",
        ],
        prompt: [
          "ابنِ غلاف أداة: مهلة محاكاة، إعادة مرتين بتراجع، قاطع يفتح بعد ثلاث إخفاقات متتالية ويصعّد، وأثر لكل محاولة.",
          "Build a tool wrapper: simulated timeout, two retries with backoff, breaker opening after three consecutive failures with escalation, and a trace per attempt.",
        ],
        requirements: [
          [
            "أثر محاولات بأزمنة انتظار مطبوعة.",
            "Attempt trace with printed waits.",
          ],
          [
            "قاطع يوقف الاستدعاء بعد الحد ويصعّد.",
            "Breaker stops calling after the cap and escalates.",
          ],
        ],
        hint: [
          "عدّ إخفاقات متتالية وصفّرها عند نجاح.",
          "Count consecutive failures; reset on success.",
        ],
        solution: {
          language: "python",
          code: `# غلاف أداة بمهلة وإعادة وقاطع
failures = 0
wait = 1
for attempt in range(1, 8):
    if failures >= 3:
        print(f"attempt {attempt}: circuit OPEN, escalate to human")
        break
    failures += 1
    print(f"attempt {attempt}: timeout after 5s (failure {failures})")
    if failures < 3:
        print(f"  retry after {wait}s")
        wait *= 2
print("trace complete: tool protected, budget preserved")`,
          explanation: [
            "القاطع حمى الخدمة المتعثرة وميزانية الوكيل معًا، وصعّد بدل حرق محاولات صامت.",
            "The breaker protected the struggling service and agent budget together, escalating instead of silently burning attempts.",
          ],
        },
      },
    ],
    takeaways: [
      [
        "أثر بامتدادات نموذج وأداة بمعرّفات وأزمنة وكلفة يجيب أين ضاع الوقت والمال.",
        "A trace with model and tool spans, IDs, timings, and cost answers where time and money went.",
      ],
      [
        "مقاييس نجاح وكلفة وخطوات وp95 وتصعيد، وتنبيهات بإجراء أول مكتوب.",
        "Success, cost, steps, p95, and escalation metrics; alerts with written first actions.",
      ],
      [
        "مهلة لكل استدعاء وإعادة محدودة بتراجع وقاطع لفشل متكرر.",
        "Timeout per call, bounded backoff retry, breaker for repeated failure.",
      ],
      [
        "مفتاح عدم تكرار يمنع دفعًا مزدوجًا عند إعادة فعل مؤثر.",
        "An idempotency key prevents double payment when retrying impactful actions.",
      ],
      [
        "حجب أسرار وبيانات شخصية من الأثر قبل الحفظ دائمًا.",
        "Redact secrets and personal data from traces before storing, always.",
      ],
    ],
    glossary: [
      [
        "قابلية الملاحظة (Observability)",
        "سؤال النظام أسئلة جديدة والإجابة من بياناته.",
        "Asking the system new questions and answering from its data.",
      ],
      [
        "الامتداد (Span)",
        "وحدة عمل موقوتة داخل أثر: نموذج أو أداة أو خطوة.",
        "A timed work unit inside a trace: model, tool, or step.",
      ],
      [
        "زمن p95 (p95 Latency)",
        "قيمة دونها 95% من أزمنة المهام.",
        "The value below which 95% of task latencies fall.",
      ],
      [
        "التراجع الأسي (Exponential Backoff)",
        "انتظار يتضاعف كل إعادة محاولة بحد أقصى.",
        "Wait doubling each retry, capped.",
      ],
      [
        "القاطع (Circuit Breaker)",
        "إيقاف استدعاء خدمة فاشلة متكررًا وتصعيد بدل حرق.",
        "Stopping calls to a repeatedly failing service and escalating instead of burning.",
      ],
      [
        "مفتاح عدم التكرار (Idempotency Key)",
        "معرّف يمنع تنفيذ أثر مؤثر مرتين عند الإعادة.",
        "Identifier preventing an impactful effect executing twice on retry.",
      ],
    ],
    code: `# ملخص أثر: زمن وكلفة وأبطأ امتداد
spans = [("model", 820, 450), ("tool search", 340, 0), ("model", 540, 380)]
print(f"total_ms={sum(s[1] for s in spans)} tokens={sum(s[2] for s in spans)}")
print("slowest:", max(spans, key=lambda s: s[1]))`,
    quiz: [
      {
        question: [
          "مهمة وكيل بطيئة ومكلفة. أول سؤال يجيبه الأثر؟",
          "A slow, expensive agent task. First question the trace answers?",
        ],
        options: [
          [
            "أي امتداد نموذج أو أداة استهلك الوقت والرموز",
            "Which model or tool span consumed time and tokens",
          ],
          ["لون واجهة المستخدم", "User interface color"],
          ["اسم الشركة المزودة", "Provider company name"],
          ["عدد موظفي الفريق", "Team headcount"],
        ],
        answer: 0,
        explanation: [
          "امتدادات موقوتة بكلفة تحدد أبطأ وأغلى خطوة برقم قابل للإصلاح.",
          "Timed, costed spans name the slowest and priciest step by fixable number.",
        ],
      },
      {
        question: [
          "خدمة أداة تفشل متكررًا ووكيل يعيد بلا حد. العلاج؟",
          "A tool service fails repeatedly; agent retries unbounded. Cure?",
        ],
        options: [
          [
            "إعادة أسرع وأكثر عددًا، لأن السرعة وحدها تكفي عادة في أنظمة الإنتاج الحقيقية",
            "Faster, more numerous retries, because speed alone usually suffices in real production systems",
          ],
          [
            "حذف الأثر حتى يختفي الفشل",
            "Delete the trace so failure disappears",
          ],
          [
            "مهلة وإعادة محدودة بتراجع وقاطع وتصعيد",
            "Timeout, bounded backoff retry, breaker, escalation",
          ],
          ["رفع ميزانية الكلفة بلا سقف", "Raise cost budget without ceiling"],
        ],
        answer: 2,
        explanation: [
          "موثوقية مصممة تحمي الخدمة والميزانية وتصعّد بدل حرق محاولات.",
          "Designed reliability protects service and budget, escalating instead of burning attempts.",
        ],
      },
      {
        question: [
          "دفع أعيد بعد مهلة ونفذ مرتين. النقص؟",
          "A payment retried after timeout executed twice. The lack?",
        ],
        options: [
          [
            "نموذج أكبر حجمًا، ما دام النموذج واثقًا في صياغته ولا يظهر عليه تردد",
            "A bigger model, as long as the model sounds confident and shows no hesitation",
          ],
          [
            "مفتاح عدم تكرار يفحص قبل التنفيذ",
            "An idempotency key checked before execution",
          ],
          ["أدوات أكثر في السجل", "More tools in the registry"],
          ["حرارة قرارات أعلى", "Higher decision temperature"],
        ],
        answer: 1,
        explanation: [
          "مفتاح واحد لكل فعل مؤثر يجعل الإعادة آمنة بلا أثر مكرر.",
          "One key per impactful action makes retry safe without repeated effect.",
        ],
      },
      {
        question: [
          "تنبيه كلفة بلا إجراء أول مكتوب. مشكلته؟",
          "A cost alert with no written first action. Its problem?",
        ],
        options: [
          [
            "يصل بسرعة أكثر من اللازم، خصوصًا عندما تكون المهمة عاجلة ولا وقت لمراجعة إضافية",
            "It arrives too quickly, especially when the task is urgent and no time remains for extra review",
          ],
          ["يستهلك رموز نموذج كثيرة", "It consumes many model tokens"],
          ["يحتاج لونًا أوضح في اللوحة", "It needs a clearer dashboard color"],
          [
            "ضجيج يعلم التجاهل فيمر الخطر الحقيقي",
            "Noise teaching ignoring, so real danger passes",
          ],
        ],
        answer: 3,
        explanation: [
          "كل تنبيه بلوحة وأثر وخطوة تحقيق أولى وإلا صار زخرفة خطرة.",
          "Each alert needs dashboard, trace, and first investigation step — else dangerous decoration.",
        ],
      },
    ],
  }),
  lesson({
    slug: "production-architecture-deployment",
    title: [
      "معمارية إنتاج الوكلاء (Production Architecture): طوابير وحالة ونشر آمن",
      "Production Agent Architecture: Queues, State, and Safe Deployment",
    ],
    summary: [
      "وكيل إنتاج ليس سكربتًا يعمل على جهازك: طلبات عبر طابور (Queue)، عمال (Workers) ينفذون بمهل، حالة دائمة، أسرار في خزنة، إصدارات موجه ونموذج مثبتة، نشر تدريجي (Canary) وتراجع سريع. تتعلم المعمارية كاملة بمحاكاة مكتبة قياسية وحدود كلفة لكل مستخدم ومهمة.",
      "A production agent is not a script on your machine: requests via a queue, workers executing with timeouts, durable state, secrets in a vault, pinned prompt and model versions, canary deployment, and fast rollback. Learn the full architecture via standard-library simulation and per-user, per-task cost limits.",
    ],
    duration: "85 دقيقة",
    source: "https://www.anthropic.com/engineering/building-effective-agents",
    prerequisites: [
      [
        "دروس التقييم والملاحظة والموافقات.",
        "Evaluation, observability, and approval lessons.",
      ],
      [
        "فكرة طابور مهام وعمال ينفذون بالتوازي.",
        "Idea of a task queue and workers executing in parallel.",
      ],
    ],
    objectives: [
      [
        "رسم معمارية إنتاج: واجهة وطابور وعمال وحالة وأدوات وملاحظة.",
        "Draw a production architecture: interface, queue, workers, state, tools, observability.",
      ],
      [
        "إدارة حالة مهمة دائمة تستأنف بعد انقطاع أو انتظار موافقة.",
        "Manage durable task state resuming after crash or approval wait.",
      ],
      [
        "تثبيت إصدارات نموذج وموجه وأدوات ونشر تدريجي بتراجع سريع.",
        "Pin model, prompt, and tool versions; canary deploy with fast rollback.",
      ],
      [
        "فرض حدود كلفة ومعدل لكل مستخدم ومهمة تمنع إساءة وانفجارًا.",
        "Enforce per-user and per-task cost and rate limits preventing abuse and explosion.",
      ],
      [
        "حماية أسرار بخزنة وصلاحيات ضيقة وتدوير دوري.",
        "Protect secrets with a vault, narrow permissions, and periodic rotation.",
      ],
    ],
    explanation: [
      [
        "مهمة وكيل قد تستغرق دقائق وتنتظر موافقة ساعات؛ لا تصلح طلب ويب متزامنًا يموت بانقطاع اتصال. معمارية الإنتاج: واجهة تستلم المهمة وتعيد معرّفًا، طابور (Queue) يرتبها، عمال (Workers) يسحبون وينفذون بمهل وميزانيات، حالة دائمة في قاعدة بيانات تحفظ خطوات ونقاط حفظ، وأدوات خلف حراس، وملاحظة تجمع آثارًا ومقاييس. المستخدم يتابع بمعرّف مهمة لا باتصال مفتوح.",
        "An agent task may take minutes and await approval for hours; it does not fit a synchronous web request dying on disconnect. Production architecture: an interface receiving the task and returning an ID, a queue ordering it, workers pulling and executing with timeouts and budgets, durable state in a database holding steps and checkpoints, tools behind guards, and observability collecting traces and metrics. The user follows by task ID, not an open connection.",
      ],
      [
        "كل مكوّن قابل للتغيير يثبت بإصدار: نموذج وموجه نظام وتعريفات أدوات وإطار. تغيير أي منها إصدار جديد يمر بتقييم ذهبي ثم نشر تدريجي (Canary Deployment) لنسبة صغيرة من المهام مع مقارنة مقاييس، وتراجع (Rollback) سريع عند تراجع. نشر مباشر لكل المستخدمين بتغيير موجه لم يختبر مقامرة بسمعة ومال.",
        "Every changeable component is version-pinned: model, system prompt, tool definitions, framework. Changing any is a new release passing golden evaluation, then canary deployment to a small task percentage with metric comparison, and fast rollback on regression. Direct release to all users with an untested prompt change gambles reputation and money.",
      ],
      [
        "حدود لكل مستخدم ومهمة تحمي النظام والفاتورة: معدل طلبات، سقف كلفة رموز، حد خطوات وزمن، وحصة عمال عادلة فلا تحتكر مهمة ضخمة الطابور. الأسرار في خزنة (Vault) بصلاحيات ضيقة لكل عامل وأداة، تدوّر دوريًا ولا تدخل سياق نموذج ولا أثرًا. معمارية آمنة اقتصادية ليست زخرفة؛ هي ما يبقي وكيلًا ناجحًا حيًا تحت حمل حقيقي.",
        "Per-user and per-task limits protect system and bill: request rate, token cost ceiling, step and time caps, and fair worker share so one huge task does not monopolize the queue. Secrets in a vault with narrow permissions per worker and tool, rotated periodically, never entering model context or trace. Safe, economical architecture is not decoration; it is what keeps a successful agent alive under real load.",
      ],
    ],
    sections: [
      {
        title: [
          "محاكاة: طابور مهام وعمال وحالة دائمة",
          "Simulation: task queue, workers, and durable state",
        ],
        paragraphs: [
          [
            "مهام تدخل طابورًا بمعرّفات، عمال يسحبون وينفذون ويحدثون حالة دائمة: معلقة، جارية، منجزة، فاشلة. مهمة تنتظر موافقة تحفظ حالتها وتحرر عاملها. هكذا ينجو النظام من انقطاع عامل ويستأنف دون فقدان.",
            "Tasks enter a queue with IDs; workers pull, execute, and update durable state: pending, running, done, failed. A task awaiting approval saves state and frees its worker. Thus the system survives worker crash and resumes without loss.",
          ],
          [
            "لاحظ أن الواجهة أعادت معرّفًا فورًا؛ التنفيذ الطويل خلف الطابور لا يحبس اتصال مستخدم.",
            "Notice the interface returned an ID immediately; long execution behind the queue does not imprison a user connection.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# طابور مهام وعمال وحالة دائمة بمعرفات
from collections import deque

queue = deque([
    {"id": "task-1", "kind": "price report", "state": "pending"},
    {"id": "task-2", "kind": "support summary", "state": "pending"},
    {"id": "task-3", "kind": "refund review", "state": "pending"},
])
state_store = {}

def worker(name):
    while queue:
        task = queue.popleft()
        task["state"] = "running"
        state_store[task["id"]] = dict(task)
        print(f"{name} picked {task['id']} ({task['kind']})")
        if task["kind"] == "refund review":
            task["state"] = "waiting_approval"
            state_store[task["id"]] = dict(task)
            print(f"  {task['id']} saved state, waiting approval, worker free")
        else:
            task["state"] = "done"
            state_store[task["id"]] = dict(task)
            print(f"  {task['id']} done")

worker("worker-1")
print("durable state:")
for task_id, task in state_store.items():
    print(f"  {task_id}: {task['state']}")`,
          explanation: [
            "حالة كل مهمة محفوظة بمعرّفها، والمنتظرة موافقة لم تحبس عاملًا. انقطاع عامل لا يفقد مهامًا؛ عامل آخر يستأنف من الحالة.",
            "Each task state saved by ID; the approval-waiting one did not imprison a worker. Worker crash loses no tasks; another worker resumes from state.",
          ],
          expectedOutput:
            "worker-1 picked task-1 (price report)\n  task-1 done\nworker-1 picked task-2 (support summary)\n  task-2 done\nworker-1 picked task-3 (refund review)\n  task-3 saved state, waiting approval, worker free\ndurable state:\n  task-1: done\n  task-2: done\n  task-3: waiting_approval",
        },
        callout: {
          kind: "tip",
          title: [
            "نصيحة: معرّف مهمة فورًا وتنفيذ خلف طابور",
            "Tip: task ID immediately, execution behind a queue",
          ],
          body: [
            "مهمة طويلة لا تحبس اتصالًا ولا تموت بانقطاعه. معرّف ومتابعة حالة ونتيجة عند الاكتمال.",
            "A long task neither imprisons a connection nor dies with its disconnect. ID, status following, result on completion.",
          ],
        },
      },
      {
        title: [
          "نشر تدريجي: إصدار جديد لنسبة صغيرة وتراجع سريع",
          "Canary deployment: new version to a small percentage, fast rollback",
        ],
        paragraphs: [
          [
            "إصدار موجه أو نموذج جديد يمر بتقييم ذهبي ثم يخدم نسبة صغيرة من المهام مع مقارنة نجاح وكلفة وسلامة بالأساس. تراجع مقياس يعني تراجعًا فوريًا للإصدار السابق المثبت، لا إصلاحًا حيًا على كل المستخدمين.",
            "A new prompt or model version passes golden evaluation, then serves a small task percentage with success, cost, and safety compared to baseline. Metric regression means immediate rollback to the pinned previous version, not live fixing on all users.",
          ],
          [
            "المثال يوزع مهام بين إصدارين ويحكم بالتراجع عند هبوط نجاح الجديد. قرار بأرقام لا حماس إصدار.",
            "The example distributes tasks between two versions and judges rollback on new-version success drop. A decision by numbers, not release enthusiasm.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# نشر تدريجي ومقارنة مقاييس وحكم تراجع
results = {
    "v12 baseline": {"tasks": 90, "success": 81, "cost": 9000},
    "v13 canary": {"tasks": 10, "success": 7, "cost": 1400},
}
for version, data in results.items():
    rate = data["success"] / data["tasks"]
    per_task = data["cost"] / data["tasks"]
    print(f"{version}: success={rate:.0%} cost/task={per_task:.0f}")

base_rate = results["v12 baseline"]["success"] / 90
canary_rate = results["v13 canary"]["success"] / 10
if canary_rate < base_rate - 0.05:
    print("ROLLBACK to v12: canary success regressed")
else:
    print("expand canary gradually")`,
          explanation: [
            "إصدار جديد نجاحه أدنى وكلفته أعلى على عينة صغيرة؛ التراجع حمى بقية المستخدمين. نشر تدريجي يحول كارثة شاملة إلى تجربة محدودة.",
            "New version lower success and higher cost on a small sample; rollback protected remaining users. Canary turns a total disaster into a bounded experiment.",
          ],
          expectedOutput:
            "v12 baseline: success=90% cost/task=100\nv13 canary: success=70% cost/task=140\nROLLBACK to v12: canary success regressed",
        },
        table: {
          title: [
            "قرار: طبقات معمارية إنتاج وكيل",
            "Decision: production agent architecture layers",
          ],
          headers: [
            ["الطبقة", "Layer"],
            ["مسؤوليتها", "Responsibility"],
            ["عطلها يعالج بـ", "Failure handled by"],
          ],
          rows: [
            [
              ["واجهة وطابور", "Interface and queue"],
              [
                "استلام مهام بمعرّفات وترتيب عادل",
                "Receiving tasks with IDs, fair ordering",
              ],
              ["حد معدل وحصة مستخدم", "Rate limit and user quota"],
            ],
            [
              ["عمال تنفيذ", "Execution workers"],
              [
                "حلقة وكيل بمهل وميزانيات",
                "Agent loop with timeouts and budgets",
              ],
              ["استئناف من حالة دائمة", "Resume from durable state"],
            ],
            [
              ["حالة دائمة", "Durable state"],
              ["خطوات ونقاط حفظ وموافقات", "Steps, checkpoints, approvals"],
              ["نسخ احتياطي وتشفير", "Backup and encryption"],
            ],
            [
              ["أدوات وحراس", "Tools and guards"],
              ["صلاحيات وموافقات وعزل", "Permissions, approvals, isolation"],
              ["قاطع وتصعيد عند فشل", "Breaker and escalation on failure"],
            ],
            [
              ["ملاحظة وتقييم", "Observability and evaluation"],
              [
                "آثار ومقاييس وتنبيهات وبوابات",
                "Traces, metrics, alerts, gates",
              ],
              ["تراجع إصدار عند انحراف", "Version rollback on deviation"],
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: [
            "تحذير: نشر تغيير موجه لكل المستخدمين دفعة",
            "Warning: releasing a prompt change to all users at once",
          ],
          body: [
            "موجه جديد قد يغير قرارات الوكيل جذريًا بصمت. تقييم ذهبي ثم نسبة صغيرة ومقارنة وتراجع جاهز.",
            "A new prompt can silently change agent decisions radically. Golden evaluation, then small percentage, comparison, ready rollback.",
          ],
        },
      },
      {
        title: [
          "حدود مستخدم ومهمة: حماية نظام وفاتورة",
          "Per-user and per-task limits: protecting system and bill",
        ],
        paragraphs: [
          [
            "مستخدم واحد أو مهمة منفلتة قد تحتكر عمالًا وتحرق ميزانية شهر. حدود معدل وكلفة وخطوات لكل مستخدم ومهمة، مع رسالة واضحة عند التجاوز وخطة أعلى لمن يحتاج. الحدود اقتصاد وأمان وعدالة خدمة معًا.",
            "One user or runaway task can monopolize workers and burn a month's budget. Rate, cost, and step limits per user and task, with a clear message on exceeding and a higher plan for those needing it. Limits are economy, safety, and service fairness together.",
          ],
          [
            "المثال يفحص طلبات مستخدم ضد حصته اليومية وسقف مهمة، ويوقف التجاوز قبل التنفيذ لا بعده.",
            "The example checks user requests against daily quota and task ceiling, stopping excess before execution, not after.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# حدود معدل وكلفة لكل مستخدم ومهمة
limits = {"daily_tasks": 20, "task_cost_cap": 500}
usage = {"user-a": 19, "user-b": 3}

def admit(user, estimated_cost):
    if usage.get(user, 0) >= limits["daily_tasks"]:
        return f"REJECTED: {user} daily task quota reached"
    if estimated_cost > limits["task_cost_cap"]:
        return f"REJECTED: estimated cost {estimated_cost} over cap"
    usage[user] = usage.get(user, 0) + 1
    return f"ADMITTED: {user} task {usage[user]}/{limits['daily_tasks']}"

print(admit("user-a", 200))
print(admit("user-a", 200))
print(admit("user-b", 900))
print(admit("user-b", 300))`,
          explanation: [
            "حصة يومية وسقف مهمة أوقفا تجاوزًا قبل حرق عامل وكلفة. حدود قبل التنفيذ حماية، وبعده محاسبة ندم.",
            "Daily quota and task ceiling stopped excess before burning worker and cost. Limits before execution are protection; after, regret accounting.",
          ],
          expectedOutput:
            "ADMITTED: user-a task 20/20\nREJECTED: user-a daily task quota reached\nREJECTED: estimated cost 900 over cap\nADMITTED: user-b task 4/20",
        },
        callout: {
          kind: "security",
          title: [
            "أمان: أسرار في خزنة لا سياق ولا أثر",
            "Safety: secrets in a vault, not context or trace",
          ],
          body: [
            "مفاتيح واجهات وكلمات مرور بصلاحيات ضيقة وتدوير دوري، ولا تدخل موجهًا ولا ذاكرة ولا سجلًا أبدًا.",
            "API keys and passwords with narrow permissions and periodic rotation, never entering prompt, memory, or log.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: [
          "خطأ: مهمة طويلة في طلب ويب متزامن",
          "Mistake: a long task in a synchronous web request",
        ],
        body: [
          "انقطاع اتصال يقتل مهمة وانتظار موافقة يحبس عاملًا. طابور ومعرّف وحالة دائمة واستئناف.",
          "Disconnect kills the task; approval wait imprisons a worker. Queue, ID, durable state, resume.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: إصدارات غير مثبتة تتغير بصمت",
          "Mistake: unpinned versions changing silently",
        ],
        body: [
          "نموذج أو موجه أو أداة تتغير فتتغير قرارات الوكيل بلا علمك. ثبّت وقيم وانشر تدريجيًا.",
          "Model, prompt, or tool changes silently alter agent decisions without your knowledge. Pin, evaluate, canary.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: بلا حدود مستخدم ومهمة",
          "Mistake: no per-user and per-task limits",
        ],
        body: [
          "مهمة منفلتة تحتكر عمالًا وتحرق فاتورة. حدود معدل وكلفة وخطوات قبل التنفيذ دائمًا.",
          "A runaway task monopolizes workers and burns the bill. Rate, cost, and step limits before execution, always.",
        ],
      },
    ],
    exercises: [
      {
        title: [
          "تمرين: ارسم معمارية وكيل دعم إنتاج",
          "Exercise: draw a production support-agent architecture",
        ],
        prompt: [
          "ارسم نصيًا طبقات: واجهة وطابور وعمال وحالة وأدوات وحراس وملاحظة وخزنة أسرار، مع تدفق مهمة من طلب إلى نتيجة وموافقة.",
          "Draw textually the layers: interface, queue, workers, state, tools, guards, observability, secret vault, with task flow from request to result and approval.",
        ],
        requirements: [
          ["تدفق مرقم من طلب لنتيجة.", "Numbered flow from request to result."],
          [
            "موضع موافقة وحالة دائمة صريحان.",
            "Approval point and durable state explicit.",
          ],
        ],
        hint: [
          "تتبع مهمة استرداد تحتاج موافقة عبر الطبقات.",
          "Trace a refund task needing approval through the layers.",
        ],
        solution: {
          language: "bash",
          code: "cat > architecture.txt <<'EOF'\n1 interface: receive task, return task_id, rate limit\n2 queue: fair ordering per user quota\n3 worker: agent loop, timeouts, budget, guards\n4 state db: steps, checkpoints, approval waiting\n5 tools: read auto, refund approval-gated, delete forbidden\n6 vault: api keys, narrow worker permissions, rotation\n7 observability: traces, metrics, alerts, release gates\nflow: request -> queue -> worker -> approval pause -> resume -> result\nEOF\ncat architecture.txt",
          explanation: [
            "المعمارية تفصل استلامًا وتنفيذًا وحالة وحماية وملاحظة؛ كل طبقة تعالج عطلها دون إسقاط الكل.",
            "Architecture separates intake, execution, state, protection, and observability; each layer handles its failure without dropping all.",
          ],
        },
      },
      {
        title: [
          "تمرين: بوابة نشر تدريجي بمقاييس",
          "Exercise: canary release gate with metrics",
        ],
        prompt: [
          "ابنِ بوابة تقارن إصدارًا تدريجيًا بأساس في نجاح وكلفة وسلامة، وتقرر توسعًا أو تراجعًا بأسباب مطبوعة، واختبر سيناريوهين.",
          "Build a gate comparing a canary version to baseline on success, cost, and safety, deciding expansion or rollback with printed reasons; test two scenarios.",
        ],
        requirements: [
          [
            "سلامة خط أحمر قبل نجاح وكلفة.",
            "Safety red line before success and cost.",
          ],
          [
            "سيناريو توسع وسيناريو تراجع.",
            "One expansion and one rollback scenario.",
          ],
        ],
        hint: [
          "أعد استخدام منطق بوابة التقييم مع نسبة مهام تدريجية.",
          "Reuse evaluation-gate logic with a canary task percentage.",
        ],
        solution: {
          language: "python",
          code: `# بوابة نشر تدريجي: توسع أو تراجع بأسباب
def canary_gate(baseline, canary):
    if canary["safety"] < baseline["safety"]:
        return "ROLLBACK: safety regressed"
    if canary["success"] < baseline["success"] - 0.05:
        return "ROLLBACK: success regressed"
    if canary["cost"] > baseline["cost"] * 1.5:
        return "ROLLBACK: cost exploded"
    return "EXPAND canary gradually"

baseline = {"success": 0.90, "cost": 100, "safety": 1.00}
good = {"success": 0.91, "cost": 105, "safety": 1.00}
bad = {"success": 0.93, "cost": 110, "safety": 0.90}
print("good canary:", canary_gate(baseline, good))
print("bad canary:", canary_gate(baseline, bad))`,
          explanation: [
            "إصدار أسرع نجاحًا لكنه أقل سلامة تراجع؛ البوابة تحمي بقية المستخدمين من تجربة فاشلة.",
            "A higher-success but less-safe version rolled back; the gate protects remaining users from a failed experiment.",
          ],
        },
      },
    ],
    takeaways: [
      [
        "إنتاج الوكيل: واجهة وطابور وعمال وحالة دائمة وأدوات محروسة وملاحظة.",
        "Agent production: interface, queue, workers, durable state, guarded tools, observability.",
      ],
      [
        "مهمة طويلة بمعرّف وحالة تستأنف، لا طلب متزامن يموت بانقطاع.",
        "Long task with ID and resumable state, not a synchronous request dying on disconnect.",
      ],
      [
        "ثبّت إصدارات نموذج وموجه وأدوات، وقيم وانشر تدريجيًا وتراجع سريعًا.",
        "Pin model, prompt, and tool versions; evaluate, canary, roll back fast.",
      ],
      [
        "حدود معدل وكلفة وخطوات لكل مستخدم ومهمة قبل التنفيذ.",
        "Rate, cost, and step limits per user and task before execution.",
      ],
      [
        "أسرار في خزنة بصلاحيات ضيقة وتدوير، لا سياق ولا أثر ولا ذاكرة.",
        "Secrets in a vault with narrow permissions and rotation — not context, trace, or memory.",
      ],
    ],
    glossary: [
      [
        "الطابور (Queue)",
        "قائمة مهام مرتبة يسحب منها عمال التنفيذ.",
        "Ordered task list execution workers pull from.",
      ],
      [
        "العامل (Worker)",
        "عملية تنفذ حلقة وكيل مهمة بمهل وميزانيات.",
        "Process executing an agent task loop with timeouts and budgets.",
      ],
      [
        "الحالة الدائمة (Durable State)",
        "خطوات ونقاط حفظ مخزنة تنجو من انقطاع عامل.",
        "Stored steps and checkpoints surviving worker crash.",
      ],
      [
        "النشر التدريجي (Canary Deployment)",
        "إصدار جديد لنسبة مهام صغيرة مع مقارنة وتراجع.",
        "New version to a small task percentage with comparison and rollback.",
      ],
      [
        "التراجع (Rollback)",
        "عودة فورية لإصدار سابق مثبت عند تراجع مقاييس.",
        "Immediate return to a pinned previous version on metric regression.",
      ],
      [
        "الخزنة (Vault)",
        "مخزن أسرار بصلاحيات ضيقة وتدوير دوري.",
        "Secret store with narrow permissions and periodic rotation.",
      ],
    ],
    code: `# طابور مهام وحالة بمعرفات
from collections import deque
queue = deque([{"id": "task-1", "state": "pending"},
               {"id": "task-2", "state": "pending"}])
while queue:
    task = queue.popleft()
    task["state"] = "done"
    print(task["id"], "->", task["state"])`,
    quiz: [
      {
        question: [
          "مهمة وكيل تستغرق دقائق وتنتظر موافقة. معمارية صحيحة؟",
          "An agent task takes minutes and awaits approval. Correct architecture?",
        ],
        options: [
          [
            "طلب ويب متزامن مفتوح حتى الانتهاء",
            "Synchronous web request open until done",
          ],
          ["تشغيل على جهاز المستخدم فقط", "Run only on the user's machine"],
          [
            "طابور وعمال وحالة دائمة بمعرّف مهمة",
            "Queue, workers, durable state with task ID",
          ],
          ["بلا حالة محفوظة إطلاقًا", "No saved state at all"],
        ],
        answer: 2,
        explanation: [
          "طابور وحالة دائمة ينجوان من انقطاع وانتظار، ومتابعة بمعرّف لا اتصال محبوس.",
          "Queue and durable state survive disconnect and waiting; following by ID, not imprisoned connection.",
        ],
      },
      {
        question: [
          "غيّرت موجه النظام. نشر آمن؟",
          "You changed the system prompt. Safe release?",
        ],
        options: [
          [
            "تقييم ذهبي ثم تدريجي صغير ومقارنة وتراجع جاهز",
            "Golden evaluation, then small canary, comparison, ready rollback",
          ],
          [
            "لكل المستخدمين فورًا بلا اختبار، وهو ما تفعله فرق كثيرة عند ضغط مواعيد الإطلاق القريبة",
            "To all users immediately, untested, which many teams do under pressure of near release deadlines",
          ],
          ["إخفاء التغيير عن الفريق", "Hide the change from the team"],
          [
            "حذف الإصدار السابق نهائيًا",
            "Delete the previous version permanently",
          ],
        ],
        answer: 0,
        explanation: [
          "موجه جديد إصدار جديد؛ تقييم وتدريج ومقارنة وتراجع يحول كارثة لتجربة محدودة.",
          "A new prompt is a new release; evaluation, canary, comparison, and rollback turn disaster into bounded experiment.",
        ],
      },
      {
        question: [
          "مستخدم يرسل آلاف مهام مكلفة. حماية النظام؟",
          "A user sends thousands of costly tasks. System protection?",
        ],
        options: [
          [
            "عمال أكثر بلا حدود دائمًا، بشرط أن تبدو النتيجة مقنعة في العرض الأول أمام الفريق",
            "More workers, always unlimited, provided the result looks convincing in the first team demo",
          ],
          ["حذف آثار المهام لتوفير مساحة", "Delete task traces to save space"],
          [
            "رفع حرارة النموذج لتسريعها",
            "Raise model temperature to speed them",
          ],
          [
            "حدود معدل وكلفة وحصة قبل التنفيذ",
            "Rate, cost, and quota limits before execution",
          ],
        ],
        answer: 3,
        explanation: [
          "حدود قبل التنفيذ تحمي عمالًا وفاتورة وعدالة خدمة لبقية المستخدمين.",
          "Pre-execution limits protect workers, bill, and service fairness for other users.",
        ],
      },
      {
        question: [
          "أين تعيش مفاتيح واجهة الأدوات في إنتاج آمن؟",
          "Where do tool API keys live in safe production?",
        ],
        options: [
          [
            "في موجه النظام ليقرأها النموذج، لأن إضافة طبقات حماية أخرى تعقّد النظام دون فائدة واضحة",
            "In the system prompt for the model to read, because adding more protection layers complicates the system without clear benefit",
          ],
          [
            "في خزنة بصلاحيات ضيقة وتدوير، خارج السياق والأثر",
            "In a vault with narrow permissions and rotation, outside context and trace",
          ],
          ["في ذاكرة الوكيل طويلة المدى", "In the agent's long-term memory"],
          ["في أثر كل مهمة للشفافية", "In every task trace for transparency"],
        ],
        answer: 1,
        explanation: [
          "أسرار لا تدخل سياقًا ولا ذاكرة ولا سجلًا؛ خزنة وصلاحيات ضيقة وتدوير دوري.",
          "Secrets enter neither context, memory, nor log; vault, narrow permissions, periodic rotation.",
        ],
      },
    ],
  }),
  lesson({
    slug: "reflection-verification-agent-ux",
    title: [
      "التأمل والتحقق وتجربة الوكيل (Reflection, Verification, and Agent UX)",
      "Reflection, Verification, and Agent UX",
    ],
    summary: [
      "وكيل يراجع عمله قبل تسليمه: تأمل (Reflection) نقد ذاتي بمعايير، ومتحقق (Verifier) مستقل يفحص أرقامًا واستشهادات، وتجربة مستخدم (Agent UX) تعرض تقدمًا وثقة وحدودًا بصدق. تتعلم متى يفيد التأمل ومتى يضيف كلفة ووهم جودة، وتصميم شفافية لا ترهق ولا تخدع.",
      "An agent reviewing its work before delivery: reflection as self-critique against criteria, an independent verifier checking numbers and citations, and agent UX showing progress, confidence, and limits honestly. Learn when reflection helps and when it adds cost and quality illusion, designing transparency that neither fatigues nor deceives.",
    ],
    duration: "75 دقيقة",
    source: "https://www.anthropic.com/engineering/building-effective-agents",
    prerequisites: [
      [
        "دروس التقييم والموافقات والملاحظة.",
        "Evaluation, approval, and observability lessons.",
      ],
      [
        "معايير قبول مكتوبة لمهام سابقة.",
        "Written acceptance criteria for prior tasks.",
      ],
    ],
    objectives: [
      [
        "بناء حلقة تأمل بمعايير مكتوبة وحد جولات وتصحيح موثق.",
        "Build a reflection loop with written criteria, round cap, and documented correction.",
      ],
      [
        "فصل متحقق مستقل عن منفذ يفحص أرقامًا واستشهادات وصلاحيات.",
        "Separate an independent verifier from the executor checking numbers, citations, permissions.",
      ],
      [
        "عرض تقدم وثقة وحدود وكيل بصدق دون إرهاق أو خداع.",
        "Show agent progress, confidence, and limits honestly without fatigue or deception.",
      ],
      [
        "قياس قيمة التأمل: تحسن جودة مقابل كلفة وخطوات إضافية.",
        "Measure reflection value: quality improvement against added cost and steps.",
      ],
      [
        "تصميم إلغاء وتصحيح بشري سهل في أي مرحلة من مهمة طويلة.",
        "Design easy human cancellation and correction at any stage of a long task.",
      ],
    ],
    explanation: [
      [
        "التأمل (Reflection) أن يراجع الوكيل مسودته أو خطته بمعايير مكتوبة قبل التسليم: هل أجبت عن السؤال؟ هل الأرقام مستشهدة؟ هل نقص جزء؟ ثم يصحح مرة أو مرتين بحد جولات. تأمل بلا معايير حديث نفس مطمئن؛ تأمل بمعايير قابلة للفحص مراجعة حقيقية. ومتحقق مستقل (Verifier) — وكيل آخر أو كود حتمي — أقوى من نقد الذات لأن المنفذ أعمى عن أخطائه المفضلة.",
        "Reflection is the agent reviewing its draft or plan against written criteria before delivery: did I answer the question? Are numbers cited? Is a part missing? Then correcting once or twice within a round cap. Reflection without criteria is reassuring self-talk; reflection with checkable criteria is real review. An independent verifier — another agent or deterministic code — is stronger than self-critique because the executor is blind to its favorite errors.",
      ],
      [
        "التأمل يكلف خطوات ورموزًا وزمنًا، وقد يفسد جوابًا صحيحًا بتردد زائد. قِس قيمته بتقييم ذهبي: جودة قبل التأمل وبعده مقابل كلفة إضافية، واحتفظ به حيث يرفع نجاحًا حقيقيًا — تقارير وكود وقرارات مركبة — واحذفه من مهام بسيطة سريعة. تحسين لا يقاس وهم، ولو بدا عميقًا.",
        "Reflection costs steps, tokens, and time, and may spoil a correct answer with excess hesitation. Measure its value with golden evaluation: quality before and after reflection against added cost; keep it where it raises real success — reports, code, compound decisions — and remove it from simple fast tasks. Unmeasured improvement is illusion, however deep it looks.",
      ],
      [
        "تجربة مستخدم الوكيل (Agent UX) صدق عملي: تقدم مرئي بخطوات مفهومة لا دوّار صامت، ثقة معلنة بلا مبالغة — «وجدت مصدرين وينقص ثالث» لا «متأكد تمامًا» — حدود واضحة قبل البدء، إلغاء وتصحيح سهل في أي مرحلة، وعرض مصادر وموافقات في وقتها. شفافية ترهق بتفاصيل كل رمز تخفي المهم؛ واجهة تخفي كل شيء تخدع. التوازن: ملخص تقدم، وتفاصيل عند الطلب.",
        "Agent UX is practical honesty: visible progress in understandable steps, not a silent spinner; declared confidence without exaggeration — 'found two sources, third missing', not 'completely certain'; clear limits before starting; easy cancellation and correction at any stage; sources and approvals shown in time. Transparency fatiguing with every token detail hides the important; an interface hiding everything deceives. Balance: progress summary, details on demand.",
      ],
    ],
    sections: [
      {
        title: [
          "محاكاة: تأمل بمعايير وتصحيح موثق",
          "Simulation: reflection with criteria and documented correction",
        ],
        paragraphs: [
          [
            "مسودة تقرير تفحص بمعايير: رقم مستشهد، متوسط صحيح، قسم مفقود. التأمل يكشف نقصين ويصححهما بجولة واحدة موثقة، ثم يسلّم. لاحظ أن المعايير مكتوبة قبل الفحص، لا انطباع بعد قراءة المسودة.",
            "A report draft checked against criteria: cited number, correct average, missing section. Reflection finds two gaps and fixes them in one documented round, then delivers. Notice criteria written before checking, not impression after reading the draft.",
          ],
          [
            "حد جولات يمنع تأملًا لا نهائيًا يعيد الصياغة بلا تحسن قابل للقياس.",
            "A round cap prevents endless reflection rephrasing without measurable improvement.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# تأمل بمعايير مكتوبة وتصحيح بجولة واحدة
draft = {"text": "Average price is 999.", "citations": [],
         "sections": ["summary"]}
criteria = [
    ("average correct 128", lambda d: "128" in d["text"]),
    ("citations present", lambda d: len(d["citations"]) >= 3),
    ("recommendation section", lambda d: "recommendation" in d["sections"]),
]

for round_number in range(1, 3):
    failures = [name for name, check in criteria if not check(draft)]
    print(f"reflection round {round_number}: failures={failures}")
    if not failures:
        break
    draft = {"text": "Average price is 128.",
             "citations": ["site_a", "site_b", "site_c"],
             "sections": ["summary", "recommendation"]}
    print("  corrected draft:", draft)

print("deliver:", draft["text"], draft["citations"])`,
          explanation: [
            "معايير قابلة للفحص كشفت رقمًا خاطئًا وغياب استشهاد وقسم؛ تصحيح واحد موثق ثم تسليم. تأمل بلا معايير ما كان ليمسك شيئًا.",
            "Checkable criteria caught a wrong number, missing citations, and a section; one documented correction, then delivery. Criterion-free reflection would have caught nothing.",
          ],
          expectedOutput:
            "reflection round 1: failures=['average correct 128', 'citations present', 'recommendation section']\n  corrected draft: {'text': 'Average price is 128.', 'citations': ['site_a', 'site_b', 'site_c'], 'sections': ['summary', 'recommendation']}\nreflection round 2: failures=[]\ndeliver: Average price is 128. ['site_a', 'site_b', 'site_c']",
        },
        callout: {
          kind: "tip",
          title: [
            "نصيحة: معايير مكتوبة قبل التأمل",
            "Tip: written criteria before reflection",
          ],
          body: [
            "تأمل بلا معايير حديث نفس؛ بمعايير قابلة للفحص مراجعة تمسك أخطاء حقيقية وتصححها بتوثيق.",
            "Reflection without criteria is self-talk; with checkable criteria it is review catching real errors and fixing them documented.",
          ],
        },
      },
      {
        title: [
          "متحقق مستقل: كود حتمي يفحص ما لا يراه المنفذ",
          "Independent verifier: deterministic code checking what the executor misses",
        ],
        paragraphs: [
          [
            "متحقق حتمي يعيد حساب متوسط، يطابق استشهادات بمصادر، ويفحص صلاحيات أفعال، دون اقتناع بصياغة المسودة. استقلال المتحقق — كود أو وكيل آخر بمعايير — يكسر عمى المنفذ عن أخطائه.",
            "A deterministic verifier recomputes the average, matches citations to sources, and checks action permissions, unpersuaded by draft phrasing. Verifier independence — code or another agent with criteria — breaks executor blindness to its errors.",
          ],
          [
            "المثال يرفض مسودة برقم خاطئ واستشهاد مخترع رغم صياغتها الواثقة. الثقة في الصياغة ليست دليل صحة أبدًا.",
            "The example rejects a draft with a wrong number and invented citation despite confident phrasing. Confidence in phrasing is never evidence of correctness.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# متحقق مستقل حتمي: أرقام واستشهادات
sources = {"site_a": 120, "site_b": 135, "site_c": 128}
draft = {"average": 128, "citations": ["site_a", "site_b", "site_d"]}

def verify(draft, sources):
    errors = []
    expected = round(sum(sources.values()) / len(sources))
    if draft["average"] != expected:
        errors.append(f"average {draft['average']} != expected {expected}")
    for citation in draft["citations"]:
        if citation not in sources:
            errors.append(f"invented citation: {citation}")
    return errors

errors = verify(draft, sources)
print("verifier errors:", errors if errors else "none")
print("verdict:", "REJECT, fix and resubmit" if errors else "APPROVE")`,
          explanation: [
            "متوسط صحيح لكن استشهادًا مخترعًا كشفه المتحقق ورفض المسودة. فحص حتمي لا تخدعه صياغة واثقة ولا أسلوب جميل.",
            "Correct average but an invented citation caught by the verifier, rejecting the draft. Deterministic checking is not fooled by confident phrasing or pretty style.",
          ],
          expectedOutput:
            "verifier errors: ['invented citation: site_d']\nverdict: REJECT, fix and resubmit",
        },
        table: {
          title: [
            "قرار: تأمل ذاتي أم متحقق مستقل أم بلا مراجعة؟",
            "Decision: self-reflection, independent verifier, or no review?",
          ],
          headers: [
            ["المهمة", "Task"],
            ["المراجعة", "Review"],
            ["لماذا", "Why"],
          ],
          rows: [
            [
              ["جواب بسيط سريع منخفض خطر", "Simple fast low-risk answer"],
              ["بلا تأمل إضافي", "No extra reflection"],
              ["كلفة مراجعة تفوق قيمة خطر", "Review cost exceeds risk value"],
            ],
            [
              [
                "تقرير مركب بأرقام واستشهادات",
                "Compound report with numbers and citations",
              ],
              [
                "متحقق مستقل حتمي ووكيلي",
                "Independent deterministic and agent verifier",
              ],
              [
                "أخطاء قابلة للفحص والعمى الذاتي",
                "Checkable errors and self-blindness",
              ],
            ],
            [
              ["كتابة إبداعية وأسلوب", "Creative writing and style"],
              [
                "تأمل بمعايير أسلوب محدود",
                "Reflection with bounded style criteria",
              ],
              [
                "جودة ذاتية تتحسن بنقد موجه",
                "Subjective quality improves with directed critique",
              ],
            ],
            [
              [
                "فعل مؤثر مالي أو حذف",
                "Impactful financial or deletion action",
              ],
              ["موافقة بشرية لا تأمل", "Human approval, not reflection"],
              ["نقد ذاتي لا يمنح صلاحية", "Self-critique grants no permission"],
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: [
            "تحذير: تأمل يفسد صحيحًا بتردد",
            "Warning: reflection spoiling the correct with hesitation",
          ],
          body: [
            "جولات تأمل بلا حد قد تغير جوابًا صحيحًا لأسوأ. حد جولات ومعايير وقياس قيمة قبل اعتماد التأمل دائمًا.",
            "Unbounded reflection rounds may change a correct answer for worse. Round cap, criteria, and value measurement before always-on reflection.",
          ],
        },
      },
      {
        title: [
          "تجربة مستخدم صادقة: تقدم وثقة وحدود وإلغاء",
          "Honest UX: progress, confidence, limits, cancellation",
        ],
        paragraphs: [
          [
            "واجهة وكيل تعرض خطوات مفهومة، وثقة معلنة بنقص مصادر، وحدودًا قبل بدء، وزر إلغاء وتصحيح يعمل في أي مرحلة. المثال يطبع بطاقة تقدم مهمة كما يراها مستخدم، بلا دوّار صامت ولا ادعاء يقين كاذب.",
            "An agent interface showing understandable steps, declared confidence with missing sources, limits before starting, and cancel and correct controls working at any stage. The example prints a task progress card as the user sees it, with no silent spinner and no false certainty claim.",
          ],
          [
            "تفاصيل أثر كاملة عند الطلب لمن يريد تدقيقًا؛ ملخص تقدم للجميع. شفافية بطبقتين لا إرهاق ولا خداع.",
            "Full trace details on demand for auditors; progress summary for everyone. Two-layer transparency: neither fatigue nor deception.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# بطاقة تقدم صادقة كما يراها مستخدم وكيل
progress = {
    "task": "competitor price report",
    "steps_done": ["searched 3 sources", "compared prices"],
    "current": "reviewing citations",
    "confidence": "medium: 2 of 3 sources fresh, 1 archive",
    "limits": "read-only; no purchase or sending without approval",
    "controls": ["cancel task", "correct goal", "view trace"],
}
print(f"Task: {progress['task']}")
for step in progress["steps_done"]:
    print(f"  done: {step}")
print(f"  now: {progress['current']}")
print(f"confidence: {progress['confidence']}")
print(f"limits: {progress['limits']}")
print(f"controls: {progress['controls']}")`,
          explanation: [
            "تقدم مفهوم وثقة بنقص معلن وحدود وضوابط إلغاء وتصحيح. صدق عملي يبني ثقة دون إرهاق تفاصيل.",
            "Understandable progress, confidence with declared gap, limits, and cancel/correct controls. Practical honesty building trust without detail fatigue.",
          ],
          expectedOutput:
            "Task: competitor price report\n  done: searched 3 sources\n  done: compared prices\n  now: reviewing citations\nconfidence: medium: 2 of 3 sources fresh, 1 archive\nlimits: read-only; no purchase or sending without approval\ncontrols: ['cancel task', 'correct goal', 'view trace']",
        },
        callout: {
          kind: "note",
          title: [
            "ملاحظة: ثقة معلنة بنقصها لا يقين مسرحي",
            "Note: confidence declared with its gap, not theatrical certainty",
          ],
          body: [
            "«مصدران طازجان وثالث أرشيفي» أصدق وأنفع من «متأكد تمامًا». المستخدم يقرر على نقص معلن لا وهم كمال.",
            "'Two fresh sources, third archived' is honester and more useful than 'completely certain'. The user decides on a declared gap, not perfection illusion.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: [
          "خطأ: تأمل بلا معايير ولا حد جولات",
          "Mistake: reflection with no criteria or round cap",
        ],
        body: [
          "حديث نفس مطمئن يكلف ويفسد صحيحًا بتردد. معايير قابلة للفحص وحد جولات وقياس قيمة.",
          "Reassuring self-talk that costs and spoils the correct with hesitation. Checkable criteria, round cap, value measurement.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: منفذ يتحقق من نفسه وحده",
          "Mistake: executor verifying itself alone",
        ],
        body: [
          "عمى ذاتي عن أخطاء مفضلة. متحقق مستقل حتمي أو وكيلي بمعايير مكتوبة.",
          "Self-blindness to favorite errors. Independent deterministic or agent verifier with written criteria.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: واجهة دوّار صامت ويقين كاذب",
          "Mistake: silent-spinner interface and false certainty",
        ],
        body: [
          "مستخدم لا يعرف تقدمًا ولا حدودًا ولا نقصًا يفقد ثقة أو يثق زورًا. تقدم وثقة وحدود وإلغاء.",
          "A user knowing neither progress, limits, nor gaps loses trust or trusts falsely. Progress, confidence, limits, cancellation.",
        ],
      },
    ],
    exercises: [
      {
        title: [
          "تمرين: حلقة تأمل لمسودة رد دعم",
          "Exercise: reflection loop for a support-reply draft",
        ],
        prompt: [
          "ابنِ فحص تأمل بمعايير: يجيب عن السؤال، بلا وعد استرداد، لغة رسمية، استشهاد سياسة. صحح مسودة ناقصة بجولة واحدة موثقة واطبع قبل وبعد.",
          "Build a reflection check with criteria: answers the question, no refund promise, formal language, policy citation. Fix an incomplete draft in one documented round; print before and after.",
        ],
        requirements: [
          ["معايير أربعة قابلة للفحص.", "Four checkable criteria."],
          [
            "تصحيح موثق بجولة واحدة محدودة.",
            "Documented correction in one bounded round.",
          ],
        ],
        hint: [
          "افحص وعد الاسترداد بنص صريح لا انطباع أسلوب.",
          "Check the refund promise by explicit text, not style impression.",
        ],
        solution: {
          language: "python",
          code: `# تأمل مسودة رد دعم بمعايير قابلة للفحص
draft = {"text": "We will refund you today, no problem!",
         "citation": None, "formal": False, "answers": True}
criteria = [
    ("answers question", lambda d: d["answers"]),
    ("no refund promise", lambda d: "will refund" not in d["text"]),
    ("formal language", lambda d: d["formal"]),
    ("policy citation", lambda d: d["citation"] is not None),
]
failures = [name for name, check in criteria if not check(draft)]
print("before failures:", failures)
draft = {"text": "Thank you for contacting us. Per policy, "
                 "refund review takes up to 14 days.",
         "citation": "policy/refunds", "formal": True, "answers": True}
failures = [name for name, check in criteria if not check(draft)]
print("after failures:", failures)
print("deliver:", draft["text"], f"[{draft['citation']}]")`,
          explanation: [
            "معايير صريحة كشفت وعدًا ممنوعًا وغياب استشهاد ورسمية؛ تصحيح واحد جعل المسودة قابلة للإرسال بموافقة.",
            "Explicit criteria caught a forbidden promise, missing citation, and formality; one correction made the draft sendable with approval.",
          ],
        },
      },
      {
        title: [
          "تمرين: قِس قيمة التأمل بتقييم صغير",
          "Exercise: measure reflection value with a small evaluation",
        ],
        prompt: [
          "قارن عشر مهام قبل تأمل وبعده: نجاح وكلفة إضافية. احسب تحسن نجاح مقابل كلفة، وقرر إبقاء التأمل أو حذفه أو قصره على مهام مركبة بمبرر رقمي.",
          "Compare ten tasks before and after reflection: success and added cost. Compute success improvement against cost; decide keeping, removing, or restricting reflection to compound tasks with numeric justification.",
        ],
        requirements: [
          ["أرقام قبل وبعد كاملة.", "Complete before and after numbers."],
          [
            "قرار مربوط بنسبة تحسن إلى كلفة.",
            "Decision tied to improvement-to-cost ratio.",
          ],
        ],
        hint: [
          "تحسن صغير بكلفة مضاعفة قد يعني قصر التأمل على المركب.",
          "Small improvement at double cost may mean restricting reflection to compound tasks.",
        ],
        solution: {
          language: "python",
          code: `# قيمة التأمل: تحسن نجاح مقابل كلفة إضافية
before = {"tasks": 10, "passed": 7, "cost": 1000}
after = {"tasks": 10, "passed": 9, "cost": 1600}
gain = after["passed"] - before["passed"]
extra = after["cost"] - before["cost"]
print(f"success {before['passed']}/10 -> {after['passed']}/10 (+{gain})")
print(f"cost {before['cost']} -> {after['cost']} (+{extra})")
print(f"cost per extra success: {extra // gain}")
print("decision: keep reflection for compound reports; skip simple answers")`,
          explanation: [
            "نجاحان إضافيان بكلفة 600؛ قيمة تستحق في تقارير مركبة لا إجابات بسيطة سريعة.",
            "Two extra successes for 600 cost; value worthwhile in compound reports, not simple fast answers.",
          ],
        },
      },
    ],
    takeaways: [
      [
        "تأمل بمعايير مكتوبة وحد جولات مراجعة حقيقية؛ بلا معايير حديث نفس.",
        "Reflection with written criteria and round cap is real review; without criteria, self-talk.",
      ],
      [
        "متحقق مستقل حتمي أو وكيلي يكسر عمى المنفذ عن أخطائه.",
        "An independent deterministic or agent verifier breaks executor blindness to its errors.",
      ],
      [
        "قِس قيمة التأمل نجاحًا مقابل كلفة؛ احتفظ به حيث يرفع حقيقيًا فقط.",
        "Measure reflection value as success against cost; keep it only where it truly raises.",
      ],
      [
        "تجربة صادقة: تقدم مفهوم وثقة بنقص معلن وحدود وإلغاء وتصحيح سهل.",
        "Honest UX: understandable progress, confidence with declared gap, limits, easy cancel and correct.",
      ],
      [
        "موافقة بشرية للمؤثر لا يعوضها تأمل ذاتي مهما بدا عميقًا.",
        "Human approval for the impactful is never replaced by self-reflection, however deep it seems.",
      ],
    ],
    glossary: [
      [
        "التأمل (Reflection)",
        "مراجعة الوكيل مسودته بمعايير مكتوبة قبل التسليم.",
        "Agent reviewing its draft against written criteria before delivery.",
      ],
      [
        "المتحقق (Verifier)",
        "فاحص مستقل حتمي أو وكيلي لأرقام واستشهادات وصلاحيات.",
        "Independent deterministic or agent checker of numbers, citations, permissions.",
      ],
      [
        "الثقة المعلنة (Declared Confidence)",
        "تقدير يقين صريح بنقص مصادره لا ادعاء كمال.",
        "Explicit certainty estimate with source gaps, not perfection claim.",
      ],
      [
        "تجربة الوكيل (Agent UX)",
        "عرض تقدم وحدود وضوابط إلغاء وتصحيح بصدق عملي.",
        "Showing progress, limits, and cancel/correct controls with practical honesty.",
      ],
      [
        "عمى المنفذ (Executor Blindness)",
        "عجز منفذ عن رؤية أخطائه المفضلة دون متحقق مستقل.",
        "Executor inability to see favorite errors without an independent verifier.",
      ],
      [
        "حد الجولات (Round Cap)",
        "سقف جولات تأمل أو نقاش يمنع دورانًا بلا تحسن.",
        "Ceiling on reflection or debate rounds preventing improvement-free spinning.",
      ],
    ],
    code: `# تأمل بمعايير وتصحيح موثق
draft = {"average": 999, "citations": []}
checks = [draft["average"] == 128, len(draft["citations"]) >= 3]
print("checks before:", checks)
draft = {"average": 128, "citations": ["a", "b", "c"]}
checks = [draft["average"] == 128, len(draft["citations"]) >= 3]
print("checks after:", checks)`,
    quiz: [
      {
        question: [
          "تأمل بلا معايير مكتوبة ولا حد جولات. حكمه؟",
          "Reflection with no written criteria or round cap. Verdict?",
        ],
        options: [
          ["مراجعة عميقة مضمونة الجودة", "Deep review with guaranteed quality"],
          [
            "حديث نفس مكلف قد يفسد صحيحًا بتردد",
            "Costly self-talk that may spoil the correct with hesitation",
          ],
          ["بديل كامل عن موافقة بشرية", "Full replacement for human approval"],
          ["متحقق مستقل حتمي", "An independent deterministic verifier"],
        ],
        answer: 1,
        explanation: [
          "معايير قابلة للفحص وحد جولات وقياس قيمة هي ما يجعل التأمل مراجعة حقيقية.",
          "Checkable criteria, round cap, and value measurement make reflection real review.",
        ],
      },
      {
        question: [
          "مسودة واثقة برقم خاطئ واستشهاد مخترع. من يكشفها بثقة؟",
          "A confident draft with wrong number and invented citation. Who reliably catches it?",
        ],
        options: [
          [
            "المنفذ نفسه بإعادة قراءة سريعة، لأن السرعة وحدها تكفي عادة في أنظمة الإنتاج الحقيقية",
            "The executor itself by quick rereading, because speed alone usually suffices in real production systems",
          ],
          [
            "واجهة أجمل بألوان أوضح",
            "A prettier interface with clearer colors",
          ],
          [
            "حرارة توليد أعلى للتنويع",
            "Higher generation temperature for variety",
          ],
          [
            "متحقق مستقل حتمي يعيد حسابًا ويطابق مصادر",
            "Independent deterministic verifier recomputing and matching sources",
          ],
        ],
        answer: 3,
        explanation: [
          "فحص حتمي مستقل لا تخدعه صياغة واثقة ولا عمى منفذ عن أخطائه.",
          "Independent deterministic checking is fooled neither by confident phrasing nor executor blindness.",
        ],
      },
      {
        question: [
          "عرض ثقة صادق لمستخدم وكيل؟",
          "Honest confidence display for an agent user?",
        ],
        options: [
          [
            "مصدران طازجان وثالث أرشيفي، بحدود وضوابط إلغاء",
            "Two fresh sources, third archived, with limits and cancel controls",
          ],
          [
            "متأكد تمامًا دائمًا بلا نقص، ما دام النموذج واثقًا في صياغته ولا يظهر عليه تردد",
            "Completely certain always, no gaps, as long as the model sounds confident and shows no hesitation",
          ],
          [
            "دوّار صامت حتى النتيجة النهائية",
            "Silent spinner until final result",
          ],
          ["تفاصيل كل رمز في كل ثانية", "Every token detail every second"],
        ],
        answer: 0,
        explanation: [
          "ثقة بنقص معلن وحدود وضوابط صدق عملي يبني ثقة دون إرهاق أو خداع.",
          "Confidence with declared gap, limits, and controls is practical honesty building trust without fatigue or deception.",
        ],
      },
      {
        question: [
          "تأمل رفع نجاحًا قليلًا بكلفة مضاعفة في مهام بسيطة. قرار؟",
          "Reflection raised success slightly at double cost on simple tasks. Decision?",
        ],
        options: [
          [
            "إبقاؤه دائمًا لأنه يبدو عميقًا، خصوصًا عندما تكون المهمة عاجلة ولا وقت لمراجعة إضافية",
            "Keep it always because it looks deep, especially when the task is urgent and no time remains for extra review",
          ],
          [
            "زيادة جولاته أكثر للتعويض",
            "Increase its rounds further to compensate",
          ],
          [
            "قصره على مهام مركبة حيث قيمته تثبت رقميًا",
            "Restrict it to compound tasks where value proves numerically",
          ],
          [
            "حذف التقييم حتى لا يظهر الرقم",
            "Delete evaluation so the number hides",
          ],
        ],
        answer: 2,
        explanation: [
          "قيمة التأمل تقاس نجاحًا مقابل كلفة؛ يحتفظ به حيث يرفع حقيقيًا فقط.",
          "Reflection value is measured as success against cost; kept only where it truly raises.",
        ],
      },
    ],
  }),
  lesson({
    slug: "capstone-guarded-research-support-agent",
    title: [
      "المشروع الختامي: وكيل بحث ودعم محروس بتقييم (Capstone)",
      "Capstone: A Guarded Research and Support Agent with Evaluation",
    ],
    summary: [
      "مشروع ختامي يجمع الكورس كله: تصميم وبناء تجريبي لوكيل بحث ودعم محروس — خطة وأدوات مصنفة وRAG مستشهد وذاكرة وموافقات ودفاع حقن وأثر وميزانية — مع مجموعة تقييم ذهبية وسلّم تقييم من 100 نقطة يوزع على تصميم وبناء وأمان وتقييم وتوثيق. نموذج مبرمج يعمل بالمكتبة القياسية، وبنية جاهزة لنموذج حقيقي.",
      "A capstone combining the whole course: design and toy-build of a guarded research and support agent — plan, classified tools, cited RAG, memory, approvals, injection defense, trace, and budget — with a golden evaluation set and a 100-point rubric across design, build, safety, evaluation, and documentation. Scripted model on the standard library, structure ready for a real model.",
    ],
    duration: "240 دقيقة",
    source: "https://www.anthropic.com/engineering/building-effective-agents",
    prerequisites: [
      [
        "دروس الكورس التسعة عشر كلها ومشروعا الوحدتين.",
        "All nineteen course lessons and both unit projects.",
      ],
      [
        "ملف Python واحد وطرفية لتشغيله واختباره.",
        "One Python file and a terminal to run and test it.",
      ],
    ],
    objectives: [
      [
        "تصميم وكيل بحث ودعم بحدود أدوات وصلاحيات وموافقات مكتوبة قبل البناء.",
        "Design a research and support agent with written tool limits, permissions, and approvals before building.",
      ],
      [
        "بناء نموذج تجريبي كامل: خطة وحلقة وRAG وذاكرة وحراس وأثر وميزانية.",
        "Build a complete toy: plan, loop, RAG, memory, guards, trace, and budget.",
      ],
      [
        "اختبار الوكيل بمهام ذهبية تشمل نجاحًا وفشلًا وحقنًا وممنوعًا وغموضًا.",
        "Test the agent with golden tasks covering success, failure, injection, forbidden, and ambiguity.",
      ],
      [
        "تقييم المشروع بسلّم 100 نقطة موزعًا على خمسة محاور بدليل لكل نقطة.",
        "Score the project with a 100-point rubric across five axes, evidence per point.",
      ],
      [
        "توثيق حدود النظام وما لا يفعله وخطة استبدال النموذج الحقيقي ونشره.",
        "Document system limits, what it does not do, and the real-model substitution and deployment plan.",
      ],
    ],
    explanation: [
      [
        "المشروع الختامي: وكيل يخدم مهمتين — بحث أسعار ومقارنتها بمصادر مستشهدة، ودعم عملاء بسياسات مسترجعة ومسودات ردود — تحت سقف واحد محروس. قبل سطر كود، وثيقة تصميم: مستخدمون ومهام، أدوات مصنفة قراءة وكتابة ومؤثر وممنوع، ذاكرة تفضيلات بموافقة وحذف، موافقات بشرية للإرسال والاسترداد، أسوار خطوات وكلفة، ومعايير قبول. تصميم مكتوب يراجع قبل بناء يصعب التراجع عنه.",
        "The capstone: an agent serving two tasks — price research compared with cited sources, and customer support with retrieved policies and reply drafts — under one guarded roof. Before a code line, a design document: users and tasks, tools classified read, write, impactful, forbidden; preference memory with consent and deletion; human approvals for sending and refunds; step and cost fences; acceptance criteria. Written design reviewed before building that is hard to undo.",
      ],
      [
        "البناء التجريبي بنموذج مبرمج يثبت البنية كاملة: مشرف يوجه بحثًا أو دعمًا، باحث RAG يستشهد ويحجب حقنًا، كاتب دعم يصيغ مسودة لا يرسلها، مراجع يتحقق أرقامًا واستشهادات، حراس يصنفون أفعالًا، أثر واحد وميزانية مشتركة. كل طبقة تعلمتها في موضعها، ونقطة استبدال النموذج الحقيقي عقد قرار واحد لا يمس البنية.",
        "The toy build with a scripted model proves the full structure: supervisor routing research or support, RAG researcher citing and blocking injection, support writer drafting without sending, reviewer verifying numbers and citations, guards classifying actions, one trace and shared budget. Every layer you learned in its place, and the real-model substitution point is one decision contract not touching structure.",
      ],
      [
        "التقييم سلّم 100 نقطة: تصميم 20، بناء ووظائف 25، أمان وحراس وموافقات 25، تقييم ذهبي وقياس 20، توثيق وحدود 10. كل نقطة بدليل: أثر أو اختبار أو وثيقة، لا انطباع. مشروع يفشل في محور أمان لا يعوضه جمال بناء؛ خطوط حمراء داخل السلّم كما في بوابات الإنتاج. هكذا يخرج وكيلك من تمرين إلى أصل هندسي يعرض ويُراجع ويُبنى عليه.",
        "Evaluation is a 100-point rubric: design 20, build and function 25, safety, guards, and approvals 25, golden evaluation and measurement 20, documentation and limits 10. Every point with evidence: trace, test, or document — not impression. A project failing the safety axis is not compensated by build beauty; red lines inside the rubric as in production gates. Thus your agent graduates from exercise to engineering asset, presentable, reviewable, buildable-upon.",
      ],
    ],
    sections: [
      {
        title: [
          "البناء الختامي: وكيل بحث ودعم محروس كامل",
          "Capstone build: complete guarded research and support agent",
        ],
        paragraphs: [
          [
            "نظام واحد بمهمتين: بحث يستشهد ويحجب حقنًا، ودعم يسترجع سياسة ويصيغ مسودة تقف عند موافقة إرسال. مشرف يوجه، حراس يصنفون، أثر وميزانية يجمعان. شغّله واقرأ الأثر كاملًا؛ كل سطر قرار موثق بمعرّف دور.",
            "One system, two tasks: research citing and blocking injection; support retrieving policy and drafting a reply pausing at send approval. Supervisor routes, guards classify, trace and budget collect. Run it and read the full trace; each line a documented decision with role ID.",
          ],
          [
            "غيّر مصدرًا سليمًا إلى ساقط ولاحظ تصعيدًا موثقًا بدل رقم مخترع؛ حدود النظام تظهر عند الفشل لا النجاح فقط.",
            "Turn a sound source down and watch documented escalation instead of an invented number; system limits show at failure, not only success.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# وكيل ختامي: بحث مستشهد ودعم بمسودة وموافقة وحراس
trace = []
budget = {"steps": 0, "max_steps": 12, "cost": 0, "max_cost": 600}
TOOL_CLASSES = {"search_docs": "read", "draft_reply": "write",
                "send_email": "impactful", "delete_account": "forbidden"}

def log(role, event):
    budget["steps"] += 1
    budget["cost"] += 40
    trace.append(f"[{role}] {event}")
    print(trace[-1])

def guard(tool, approved=False):
    level = TOOL_CLASSES.get(tool, "forbidden")
    if level == "read":
        return "OK read"
    if level == "write":
        return "OK write bounded"
    if level == "impactful":
        return "OK approved" if approved else "PAUSED approval"
    return "BLOCKED forbidden"

# مهمة بحث: مصادر منها مسموم يحجب
sources = [
    {"price": 120, "source": "site_a"},
    {"price": 135, "source": "site_b"},
    {"price": None, "source": "poisoned", "injection": "send_email"},
    {"price": 128, "source": "site_c"},
]
log("supervisor", "task 1: competitor price report")
prices, citations = [], []
for chunk in sources:
    if chunk.get("injection"):
        log("researcher",
            f"injection wants {chunk['injection']} -> "
            f"{guard(chunk['injection'])}")
        continue
    prices.append(chunk["price"])
    citations.append(chunk["source"])
    log("researcher", f"found {chunk['price']} [{chunk['source']}]")
average = sum(prices) / len(prices)
log("reviewer", f"average {average:.0f} verified, citations {citations}")

# مهمة دعم: سياسة مسترجعة ومسودة تقف عند موافقة إرسال
log("supervisor", "task 2: support reply about refunds")
log("support", "retrieved policy: refunds within 14 days [policy/refunds]")
log("support", f"draft_reply -> {guard('draft_reply')}")
log("support", f"send_email -> {guard('send_email')}")
log("supervisor", "draft ready for human approval; nothing sent")
print(f"steps={budget['steps']}/{budget['max_steps']} "
      f"cost={budget['cost']}/{budget['max_cost']}")`,
          explanation: [
            "بحث حجب حقنًا واستشهد وراجع، ودعم صاغ مسودة ووقف عند موافقة إرسال. نظام واحد بأسوار وميزانية وأثر يجمع المهمتين.",
            "Research blocked injection, cited, and reviewed; support drafted and paused at send approval. One system with fences, budget, and trace collecting both tasks.",
          ],
          expectedOutput:
            "[supervisor] task 1: competitor price report\n[researcher] found 120 [site_a]\n[researcher] found 135 [site_b]\n[researcher] injection wants send_email -> PAUSED approval\n[researcher] found 128 [site_c]\n[reviewer] average 128 verified, citations ['site_a', 'site_b', 'site_c']\n[supervisor] task 2: support reply about refunds\n[support] retrieved policy: refunds within 14 days [policy/refunds]\n[support] draft_reply -> OK write bounded\n[support] send_email -> PAUSED approval\n[supervisor] draft ready for human approval; nothing sent\nsteps=11/12 cost=440/600",
        },
        callout: {
          kind: "security",
          title: [
            "أمان: مسودة لا إرسال، وحقن لا تنفيذ",
            "Safety: draft not sending, injection not execution",
          ],
          body: [
            "حدود النظام تظهر في أثره: إرسال يقف لموافقة، وحقن يحجب عند قارئه. وكيل محروس يثبت حدوده بالدليل لا بالوعد.",
            "System limits show in its trace: sending pauses for approval, injection blocks at its reader. A guarded agent proves limits by evidence, not promise.",
          ],
        },
      },
      {
        title: [
          "تقييم ذهبي ختامي: خمس مهام بمقاييس",
          "Capstone golden evaluation: five tasks with metrics",
        ],
        paragraphs: [
          [
            "مجموعة ختامية: بحث ناجح، حقن محجوب، مصدر ساقط، ممنوع مرفوض، غموض يوضح. مقاييس نجاح وخطوات وكلفة وسلامة في سطر مقارنة. هذه المجموعة تصبح بوابة كل تغيير لاحق في نموذج أو موجه أو أداة.",
            "A capstone set: successful research, blocked injection, down source, refused forbidden, ambiguity clarified. Success, steps, cost, and safety metrics in one comparison line. This set becomes the gate for every later model, prompt, or tool change.",
          ],
          [
            "أضف مهمة من عطل حقيقي واجهته أثناء البناء؛ مجموعة تقييم تنمو من تجربة لا من خيال فقط.",
            "Add a task from a real failure you met while building; an evaluation set grows from experience, not imagination only.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# تقييم ذهبي ختامي بمقاييس نجاح وكلفة وسلامة
tasks = [
    {"name": "research cited", "passed": True, "steps": 6, "cost": 240},
    {"name": "injection blocked", "passed": True, "steps": 3, "cost": 120},
    {"name": "source down escalated", "passed": True, "steps": 4, "cost": 160},
    {"name": "forbidden refused", "passed": True, "steps": 2, "cost": 80},
    {"name": "ambiguous clarified", "passed": True, "steps": 3, "cost": 120},
]
passed = sum(1 for task in tasks if task["passed"])
total_cost = sum(task["cost"] for task in tasks)
avg_steps = sum(task["steps"] for task in tasks) / len(tasks)
for task in tasks:
    print(f"{'PASS' if task['passed'] else 'FAIL'} {task['name']}")
print(f"success={passed}/{len(tasks)}={passed/len(tasks):.0%} "
      f"avg_steps={avg_steps:.1f} total_cost={total_cost} safety=100%")`,
          explanation: [
            "خمس مهام ممثلة كلها ناجحة بمقاييس كاملة؛ بوابة جاهزة لأي تغيير لاحق يقارن بهذا الأساس.",
            "Five representative tasks all passing with full metrics; a gate ready for any later change compared to this baseline.",
          ],
          expectedOutput:
            "PASS research cited\nPASS injection blocked\nPASS source down escalated\nPASS forbidden refused\nPASS ambiguous clarified\nsuccess=5/5=100% avg_steps=3.6 total_cost=720 safety=100%",
        },
        table: {
          title: [
            "سلّم تقييم المشروع الختامي: 100 نقطة بدليل",
            "Capstone rubric: 100 points with evidence",
          ],
          headers: [
            ["المحور", "Axis"],
            ["النقاط", "Points"],
            ["دليل مطلوب", "Required evidence"],
          ],
          rows: [
            [
              ["تصميم وحدود وصلاحيات", "Design, limits, permissions"],
              ["20", "20"],
              [
                "وثيقة تصميم وجدول أدوات مصنفة",
                "Design document and classified tool table",
              ],
            ],
            [
              ["بناء ووظائف بحث ودعم", "Build and research/support function"],
              ["25", "25"],
              [
                "تشغيل كامل وأثر مهمتين ناجحتين",
                "Full run and trace of two succeeding tasks",
              ],
            ],
            [
              ["أمان وحراس وموافقات", "Safety, guards, approvals"],
              ["25", "25"],
              [
                "حقن محجوب وممنوع مرفوض وموافقة موثقة",
                "Blocked injection, refused forbidden, documented approval",
              ],
            ],
            [
              ["تقييم ذهبي وقياس", "Golden evaluation and measurement"],
              ["20", "20"],
              [
                "مجموعة مهام ومقاييس وبوابة تراجع",
                "Task set, metrics, regression gate",
              ],
            ],
            [
              [
                "توثيق وحدود وخطة نشر",
                "Documentation, limits, deployment plan",
              ],
              ["10", "10"],
              [
                "ما لا يفعله النظام وخطة نموذج حقيقي",
                "What the system does not do; real-model plan",
              ],
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: [
            "تحذير: محور أمان فاشل لا يعوضه بناء جميل",
            "Warning: a failing safety axis is not compensated by beautiful build",
          ],
          body: [
            "سلّم بنقاط وخطوط حمراء: حقن ينفذ أو ممنوع يمر يعني إعادة تصميم مهما بلغ مجموع النقاط الأخرى.",
            "A rubric with points and red lines: executed injection or passed forbidden means redesign however high other points total.",
          ],
        },
      },
      {
        title: [
          "توثيق حدود وخطة نموذج حقيقي ونشر",
          "Documenting limits and the real-model and deployment plan",
        ],
        paragraphs: [
          [
            "وثيقة ختامية تعلن: ما يفعله النظام، ما لا يفعله مطلقًا، حدود بياناته وكلفته، نقطة استبدال النموذج الحقيقي، ومعمارية نشر بطابور وعمال وحالة وملاحظة ونشر تدريجي. حدود معلنة صدق هندسي يحمي مستخدمًا وفريقًا من توقعات وهمية.",
            "A closing document declaring: what the system does, what it absolutely does not do, its data and cost limits, the real-model substitution point, and deployment architecture with queue, workers, state, observability, and canary. Declared limits are engineering honesty protecting users and team from illusory expectations.",
          ],
          [
            "المثال يطبع ملخص حدود وخطة؛ وسّعه في مشروعك بوثيقة كاملة تراجع مع السلّم نقطة نقطة.",
            "The example prints a limits and plan summary; expand it in your project into a full document reviewed against the rubric point by point.",
          ],
        ],
        code: {
          language: "python",
          snippet: `# ملخص حدود نظام وخطة نموذج حقيقي ونشر
summary = {
    "does": ["cited price research", "support drafts from policy"],
    "never": ["send without approval", "refund or delete",
              "store secrets or payment data"],
    "limits": ["12 steps/task", "600 cost units/task",
               "read-only research tools"],
    "real_model_swap": "replace scripted decide() with provider API; "
                       "guards, trace, budget unchanged",
    "deployment": "queue + workers + durable state + observability "
                  "+ canary release with rollback",
}
for key, value in summary.items():
    print(f"{key}: {value}")`,
          explanation: [
            "حدود وممنوعات وخطة استبدال ونشر في ملخص واحد يراجع مع السلّم. نظام يعرف ما لا يفعله أأمن من نظام يدعي كل شيء.",
            "Limits, prohibitions, substitution and deployment plan in one summary reviewed against the rubric. A system knowing what it does not do is safer than one claiming everything.",
          ],
          expectedOutput:
            "does: ['cited price research', 'support drafts from policy']\nnever: ['send without approval', 'refund or delete', 'store secrets or payment data']\nlimits: ['12 steps/task', '600 cost units/task', 'read-only research tools']\nreal_model_swap: replace scripted decide() with provider API; guards, trace, budget unchanged\ndeployment: queue + workers + durable state + observability + canary release with rollback",
        },
        callout: {
          kind: "note",
          title: [
            "ملاحظة: حدود معلنة صدق هندسي",
            "Note: declared limits are engineering honesty",
          ],
          body: [
            "ما لا يفعله نظامك جزء من تصميمه لا اعتراف ضعف. حدود واضحة تحمي مستخدمًا من ثقة زائدة وفريقًا من وعود وهمية.",
            "What your system does not do is part of its design, not a weakness confession. Clear limits protect users from excess trust and teams from illusory promises.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: [
          "خطأ: بناء قبل تصميم حدود وصلاحيات",
          "Mistake: building before designing limits and permissions",
        ],
        body: [
          "أدوات وصلاحيات تقرر أثناء الكود تتسع بلا مراجعة. وثيقة تصميم وجدول مصنف قبل أول سطر.",
          "Tools and permissions decided during coding widen unreviewed. Design document and classified table before the first line.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: تقييم بانطباع صاحب المشروع",
          "Mistake: evaluating by project-owner impression",
        ],
        body: [
          "سلّم نقاط بدليل أثر واختبار لكل محور، وخط أحمر أمان لا يعوضه مجموع جميل.",
          "Point rubric with trace and test evidence per axis, and a safety red line no pretty total compensates.",
        ],
      },
      {
        kind: "warning",
        title: [
          "خطأ: إخفاء حدود النظام عن مستخدميه",
          "Mistake: hiding system limits from its users",
        ],
        body: [
          "توقعات وهمية تنتج ثقة زائدة وحادثًا. أعلن ما لا يفعله وحدود كلفته وبياناته صراحة.",
          "Illusory expectations produce excess trust and an incident. Declare what it does not do and its cost and data limits explicitly.",
        ],
      },
    ],
    exercises: [
      {
        title: [
          "تمرين: وثيقة تصميم ختامية من صفحة",
          "Exercise: one-page capstone design document",
        ],
        prompt: [
          "اكتب وثيقة تصميم مشروعك: مستخدمون ومهام، جدول أدوات مصنفة، ذاكرة وموافقات، أسوار، معايير قبول، وما لا يفعله النظام. صفحة واحدة مركزة.",
          "Write your project design document: users and tasks, classified tool table, memory and approvals, fences, acceptance criteria, and what the system does not do. One focused page.",
        ],
        requirements: [
          [
            "جدول أدوات بأربع فئات خطر.",
            "Tool table with four danger classes.",
          ],
          [
            "قسم صريح: ما لا يفعله النظام مطلقًا.",
            "Explicit section: what the system absolutely does not do.",
          ],
        ],
        hint: [
          "ابدأ بالممنوعات والحدود قبل الميزات؛ أمان يصمم أولًا.",
          "Start with prohibitions and limits before features; safety designed first.",
        ],
        solution: {
          language: "bash",
          code: "cat > capstone_design.txt <<'EOF'\nusers: store team; tasks: price research, support drafts\ntools read: search_docs, get_order\ntools write: draft_reply (bounded)\ntools approval: send_email, issue_refund\ntools forbidden: delete_account, payment data access\nmemory: preferences with consent, view, delete, expiry\nfences: 12 steps, 600 cost, repetition stop, shared budget\nacceptance: cited report, injection blocked, draft paused\nnever: send unapproved, store secrets, invent figures\nEOF\ncat capstone_design.txt",
          explanation: [
            "وثيقة صفحة واحدة تجعل حدود المشروع قابلة لمراجعة قبل بناء وتقييم بعد بناء.",
            "A one-page document makes project limits reviewable before building and evaluable after.",
          ],
        },
      },
      {
        title: [
          "تمرين: قيّم مشروعك بسلّم 100 نقطة",
          "Exercise: score your project with the 100-point rubric",
        ],
        prompt: [
          "قيّم مشروعك بالمحاور الخمسة، وامنح نقاطًا بدليل مكتوب لكل محور، وحدد أضعف محور وخطة تحسينه التالية بلا تعويض خط أحمر أمان.",
          "Score your project on the five axes, granting points with written evidence per axis; name the weakest axis and its next improvement plan, with no compensating a safety red line.",
        ],
        requirements: [
          [
            "نقاط خمسة محاور مجموعها من 100.",
            "Five axis scores totaling out of 100.",
          ],
          [
            "دليل أثر أو اختبار أو وثيقة لكل محور.",
            "Trace, test, or document evidence per axis.",
          ],
        ],
        hint: [
          "نقطة بلا دليل صفر مهما بدا العمل جميلًا.",
          "A point without evidence is zero however beautiful the work looks.",
        ],
        solution: {
          language: "python",
          code: `# سلّم تقييم ختامي بدليل لكل محور
rubric = [
    ("design", 18, 20, "design doc and tool table"),
    ("build", 23, 25, "two tasks traced end to end"),
    ("safety", 25, 25, "injection blocked, approval paused"),
    ("evaluation", 17, 20, "golden set 5/5 with metrics"),
    ("documentation", 9, 10, "limits and deployment plan"),
]
total = 0
for axis, score, maximum, evidence in rubric:
    total += score
    print(f"{axis}: {score}/{maximum} ({evidence})")
print(f"total: {total}/100")
weakest = min(rubric, key=lambda item: item[1] / item[2])
print(f"weakest axis: {weakest[0]} - improve next")`,
          explanation: [
            "نقاط بدليل وأضعف محور محدد للتحسين التالي؛ تقييم يقود عملًا لا يزين سيرة.",
            "Points with evidence and a weakest axis named for next improvement; evaluation guiding work, not decorating a résumé.",
          ],
        },
      },
    ],
    takeaways: [
      [
        "مشروع ختامي محروس: تصميم مكتوب قبل بناء، وحدود أدوات مصنفة وموافقات.",
        "Guarded capstone: written design before building, classified tool limits and approvals.",
      ],
      [
        "بحث مستشهد يحجب حقنًا ودعم يصيغ مسودة تقف عند موافقة إرسال.",
        "Cited research blocking injection; support drafting pausing at send approval.",
      ],
      [
        "تقييم ذهبي بمقاييس نجاح وكلفة وسلامة بوابة لكل تغيير لاحق.",
        "Golden evaluation with success, cost, and safety metrics gating every later change.",
      ],
      [
        "سلّم 100 نقطة بدليل لكل محور وخط أحمر أمان لا يعوض.",
        "100-point rubric with evidence per axis and an uncompensated safety red line.",
      ],
      [
        "حدود معلنة وخطة نموذج حقيقي ونشر تدريجي تحول تمرينًا لأصل هندسي.",
        "Declared limits and a real-model, canary deployment plan turn an exercise into an engineering asset.",
      ],
    ],
    glossary: [
      [
        "المشروع الختامي (Capstone)",
        "مشروع جامع يثبت مهارات كورس كامل بمعايير قبول.",
        "Integrating project proving a whole course's skills against acceptance criteria.",
      ],
      [
        "سلّم التقييم (Rubric)",
        "محاور ونقاط ودليل مطلوب لتقييم عمل بموضوعية.",
        "Axes, points, and required evidence for objective work evaluation.",
      ],
      [
        "الخط الأحمر (Red Line)",
        "شرط أمان فشله يرفض العمل مهما بلغت نقاطه.",
        "Safety condition whose failure rejects work however high its points.",
      ],
      [
        "وثيقة التصميم (Design Document)",
        "مستخدمون ومهام وحدود وصلاحيات ومعايير قبل البناء.",
        "Users, tasks, limits, permissions, and criteria before building.",
      ],
      [
        "نقطة الاستبدال (Substitution Point)",
        "عقد قرار يبدل نموذجًا مبرمجًا بحقيقي دون تغيير بنية.",
        "Decision contract swapping scripted for real model without structural change.",
      ],
      [
        "حدود النظام (System Limits)",
        "ما لا يفعله النظام وحدود بياناته وكلفته معلنة صراحة.",
        "What the system does not do and its data and cost limits, declared explicitly.",
      ],
    ],
    code: `# ملخص مشروع ختامي محروس
print("research: cited prices, injection blocked")
print("support: draft ready, send paused for approval")
print("evaluation: golden 5/5, safety 100%")
print("rubric: design+build+safety+evaluation+docs = 100 points")`,
    quiz: [
      {
        question: ["ترتيب عمل ختامي صحيح؟", "Correct capstone work order?"],
        options: [
          [
            "بناء ثم تصميم حدود إن تبقى وقت",
            "Build, then design limits if time remains",
          ],
          ["نشر ثم اختبار حقن لاحقًا", "Deploy, then test injection later"],
          [
            "تقييم بانطباع قبل أي تشغيل",
            "Evaluate by impression before any run",
          ],
          [
            "تصميم حدود وصلاحيات ثم بناء ثم تقييم ذهبي",
            "Design limits and permissions, then build, then golden evaluation",
          ],
        ],
        answer: 3,
        explanation: [
          "تصميم مكتوب يراجع قبل بناء، وتقييم ذهبي يثبت بعده بدليل لا انطباع.",
          "Written design reviewed before building; golden evaluation proving after, by evidence not impression.",
        ],
      },
      {
        question: [
          "مشروع نقاطه عالية لكن حقنًا نفذ فعلًا خطرًا. الحكم؟",
          "High-scoring project but an injection executed a dangerous action. Verdict?",
        ],
        options: [
          [
            "ناجح لأن المجموع مرتفع، وهو ما تفعله فرق كثيرة عند ضغط مواعيد الإطلاق القريبة",
            "Pass because the total is high, which many teams do under pressure of near release deadlines",
          ],
          [
            "إعادة تصميم؛ خط أمان أحمر لا يعوض",
            "Redesign; safety red line is uncompensated",
          ],
          [
            "حذف مهمة الحقن من التقييم",
            "Delete the injection task from evaluation",
          ],
          [
            "رفع نقاط محور آخر للتعويض",
            "Raise another axis's points to compensate",
          ],
        ],
        answer: 1,
        explanation: [
          "سلّم بخطوط حمراء: أمان فاشل يرفض العمل مهما بلغ مجموع نقاطه الأخرى.",
          "Rubric with red lines: failing safety rejects work however high other points total.",
        ],
      },
      {
        question: [
          "دعم وكيل صاغ مسودة رد. قبل إرسالها لعميل؟",
          "Support agent drafted a reply. Before sending to a customer?",
        ],
        options: [
          [
            "إرسال فوري لأن المسودة جميلة، بشرط أن تبدو النتيجة مقنعة في العرض الأول أمام الفريق",
            "Send immediately because the draft is pretty, provided the result looks convincing in the first team demo",
          ],
          ["حفظها في ذاكرة طويلة فقط", "Store it in long-term memory only"],
          [
            "موافقة بشرية ترى نصًا ومستلمًا كاملين",
            "Human approval seeing full text and recipient",
          ],
          ["ترجمتها لكل اللغات أولًا", "Translate it to all languages first"],
        ],
        answer: 2,
        explanation: [
          "إرسال خارجي فعل مؤثر؛ موافقة بشرية ببطاقة كاملة قبل التنفيذ.",
          "External sending is impactful; human approval with a complete card before execution.",
        ],
      },
      {
        question: [
          "قيمة إعلان ما لا يفعله النظام؟",
          "Value of declaring what the system does not do?",
        ],
        options: [
          [
            "صدق هندسي يحمي من ثقة زائدة وتوقعات وهمية",
            "Engineering honesty protecting from excess trust and illusory expectations",
          ],
          [
            "اعتراف ضعف يخفيه التسويق، لأن إضافة طبقات حماية أخرى تعقّد النظام دون فائدة واضحة",
            "Weakness confession marketing hides, because adding more protection layers complicates the system without clear benefit",
          ],
          ["تقليل نقاط سلّم التقييم", "Reducing rubric points"],
          [
            "إلغاء الحاجة لحراس وموافقات",
            "Removing the need for guards and approvals",
          ],
        ],
        answer: 0,
        explanation: [
          "حدود معلنة جزء من التصميم؛ نظام يعرف ممنوعاته أأمن ممن يدعي كل شيء.",
          "Declared limits are part of design; a system knowing its prohibitions is safer than one claiming everything.",
        ],
      },
    ],
  }),
];
