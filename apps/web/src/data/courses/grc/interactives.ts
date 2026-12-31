import type { LessonInteractive } from "@/data/lesson-interactives";

/** GRC interactives: risk flow, lifecycle, control mapping, ISMS, audit, capstone. */
export const grcLessonInteractives: Record<string, LessonInteractive> = {
  "grc/grc-what-and-why-roles": {
    title: {
      ar: "محاكاة: من سؤال «هل نحن آمنون؟» إلى قرار موثق",
      en: "Simulation: from 'Are we secure?' to a documented decision",
    },
    intro: {
      ar: "تابع سؤال مالكة متجر نور عبر الحوكمة والمخاطر والامتثال: خطر محدد، ودرجة، ومعالجة، وقرار قبول أو تمويل موثق.",
      en: "Follow Noor Store owner's question through governance, risk, and compliance: a specific risk, a score, a treatment, and a documented fund-or-accept decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "سؤال المالكة (Owner Question)",
          en: "Owner question",
        },
        role: {
          ar: "هل نحن آمنون؟",
          en: "Are we secure?",
        },
        detail: {
          ar: "سؤال عام لا يُجاب بنعم أو لا؛ نحوّله لمخاطر محددة وأدلة وقرار.",
          en: "A vague question never answered yes or no; we turn it into specific risks, evidence, and a decision.",
        },
        examples: ["secure?", "evidence?", "who decides?"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "خطر محدد (Specific Risk)",
          en: "Specific risk",
        },
        role: {
          ar: "حسابات إدارة بلا MFA",
          en: "Admin accounts without MFA",
        },
        detail: {
          ar: "بسبب غياب MFA قد يُستولى على حساب فتتسرب بيانات عملاء متجر نور.",
          en: "Because MFA is absent, an account may be taken over and Noor Store customer data leaked.",
        },
        examples: ["R-01", "cause-event-impact"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "درجة الخطر (Risk Score)",
          en: "Risk score",
        },
        role: {
          ar: "احتمالية 4 × أثر 5 = 20",
          en: "Likelihood 4 x impact 5 = 20",
        },
        detail: {
          ar: "درجة عالية حمراء تستحق معالجة عاجلة أو قبولًا بأعلى مستوى فقط.",
          en: "A high red score deserving urgent treatment or highest-level acceptance only.",
        },
        examples: ["20/25", "HIGH"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "معالجة ودليل (Treatment)",
          en: "Treatment and evidence",
        },
        role: {
          ar: "MFA وتدريب وتقرير حسابات",
          en: "MFA, training, account report",
        },
        detail: {
          ar: "تفعيل MFA يخفض الاحتمالية إلى 2 فالمتبقي 10، بدليل تقرير حسابات.",
          en: "Enabling MFA drops likelihood to 2, residual 10, evidenced by an account report.",
        },
        examples: ["residual 10", "MFA report"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قرار موثق (Documented Decision)",
          en: "Documented decision",
        },
        role: {
          ar: "تمويل أو قبول موقّع",
          en: "Fund or signed acceptance",
        },
        detail: {
          ar: "المالكة تموّل المعالجة أو تقبل متبقيًا كتابة بموعد مراجعة؛ لا قبول صامت.",
          en: "The owner funds treatment or accepts residual in writing with a review date; no silent acceptance.",
        },
        examples: ["fund", "accept", "review date"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال المالكة (Owner Question)",
          en: "1 · Owner question",
        },
        body: {
          ar: "سؤال عام لا يُجاب بنعم أو لا؛ نحوّله لمخاطر محددة وأدلة وقرار.",
          en: "A vague question never answered yes or no; we turn it into specific risks, evidence, and a decision.",
        },
        nodeIndex: 0,
        payload: "secure from what?",
      },
      {
        title: {
          ar: "2 · خطر محدد (Specific Risk)",
          en: "2 · Specific risk",
        },
        body: {
          ar: "بسبب غياب MFA قد يُستولى على حساب فتتسرب بيانات عملاء متجر نور.",
          en: "Because MFA is absent, an account may be taken over and Noor Store customer data leaked.",
        },
        nodeIndex: 1,
        payload: "R-01 identified",
      },
      {
        title: {
          ar: "3 · درجة الخطر (Risk Score)",
          en: "3 · Risk score",
        },
        body: {
          ar: "درجة عالية حمراء تستحق معالجة عاجلة أو قبولًا بأعلى مستوى فقط.",
          en: "A high red score deserving urgent treatment or highest-level acceptance only.",
        },
        nodeIndex: 2,
        payload: "score=20 HIGH",
      },
      {
        title: {
          ar: "4 · معالجة ودليل (Treatment)",
          en: "4 · Treatment and evidence",
        },
        body: {
          ar: "تفعيل MFA يخفض الاحتمالية إلى 2 فالمتبقي 10، بدليل تقرير حسابات.",
          en: "Enabling MFA drops likelihood to 2, residual 10, evidenced by an account report.",
        },
        nodeIndex: 3,
        payload: "residual=10",
      },
      {
        title: {
          ar: "5 · قرار موثق (Documented Decision)",
          en: "5 · Documented decision",
        },
        body: {
          ar: "المالكة تموّل المعالجة أو تقبل متبقيًا كتابة بموعد مراجعة؛ لا قبول صامت.",
          en: "The owner funds treatment or accepts residual in writing with a review date; no silent acceptance.",
        },
        nodeIndex: 4,
        payload: "decision signed",
      },
    ],
  },
  "grc/risk-management-lifecycle": {
    title: {
      ar: "محاكاة: دورة تقييم مخاطر متجر نور كاملة",
      en: "Simulation: Noor Store's full risk-assessment flow",
    },
    intro: {
      ar: "من سياق وشهية مخاطر إلى تعرف وتقييم ومعالجة ومراقبة شهرية؛ دورة لا تنتهي.",
      en: "From context and risk appetite to identification, assessment, treatment, and monthly monitoring; a cycle that never ends.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "سياق وشهية (Context)",
          en: "Context and appetite",
        },
        role: {
          ar: "لا توقف بيع أكثر من يوم",
          en: "No sales stop over a day",
        },
        detail: {
          ar: "أهداف وشهية مخاطر ونطاق تجعل كلمة «مهم» مرتبطة بعمل حقيقي.",
          en: "Goals, appetite, and scope tie the word 'important' to real business.",
        },
        examples: ["goals", "appetite", "scope"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تعرف (Identify)",
          en: "Identify",
        },
        role: {
          ar: "ورشة: ما يوقف البيع؟",
          en: "Workshop: what stops sales?",
        },
        detail: {
          ar: "ثلاثة أسئلة تنتج مخاطر سبب وحدث وأثر بمالكين مسمين.",
          en: "Three questions produce cause-event-impact risks with named owners.",
        },
        examples: ["workshop", "owners"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "تقييم (Assess)",
          en: "Assess",
        },
        role: {
          ar: "درجات وALE بافتراضات",
          en: "Scores and ALE with assumptions",
        },
        detail: {
          ar: "نوعي بتعريفات للأولوية وكمي بمال لقرارات شراء كبيرة.",
          en: "Qualitative with definitions for priority; quantitative money for large purchase decisions.",
        },
        examples: ["heat map", "ALE"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "معالجة (Treat)",
          en: "Treat",
        },
        role: {
          ar: "تخفيف أو نقل أو تجنب أو قبول",
          en: "Mitigate, transfer, avoid, accept",
        },
        detail: {
          ar: "كل أحمر بخطة ومالك وموعد ومؤشر إغلاق بدليل.",
          en: "Every red with plan, owner, date, and closure-evidence indicator.",
        },
        examples: ["plan", "owner", "date"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "مراقبة (Monitor)",
          en: "Monitor",
        },
        role: {
          ar: "تقرير شهري ومراجعة ربع سنوية",
          en: "Monthly report, quarterly review",
        },
        detail: {
          ar: "مخاطر وضوابط تتغير؛ تقرير صفحة وقرارات مطلوبة يعيدان الدورة.",
          en: "Risks and controls change; a one-page report and needed decisions restart the cycle.",
        },
        examples: ["monthly", "decisions"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سياق وشهية (Context)",
          en: "1 · Context and appetite",
        },
        body: {
          ar: "أهداف وشهية مخاطر ونطاق تجعل كلمة «مهم» مرتبطة بعمل حقيقي.",
          en: "Goals, appetite, and scope tie the word 'important' to real business.",
        },
        nodeIndex: 0,
        payload: "context set",
      },
      {
        title: {
          ar: "2 · تعرف (Identify)",
          en: "2 · Identify",
        },
        body: {
          ar: "ثلاثة أسئلة تنتج مخاطر سبب وحدث وأثر بمالكين مسمين.",
          en: "Three questions produce cause-event-impact risks with named owners.",
        },
        nodeIndex: 1,
        payload: "10 risks listed",
      },
      {
        title: {
          ar: "3 · تقييم (Assess)",
          en: "3 · Assess",
        },
        body: {
          ar: "نوعي بتعريفات للأولوية وكمي بمال لقرارات شراء كبيرة.",
          en: "Qualitative with definitions for priority; quantitative money for large purchase decisions.",
        },
        nodeIndex: 2,
        payload: "scored + ranked",
      },
      {
        title: {
          ar: "4 · معالجة (Treat)",
          en: "4 · Treat",
        },
        body: {
          ar: "كل أحمر بخطة ومالك وموعد ومؤشر إغلاق بدليل.",
          en: "Every red with plan, owner, date, and closure-evidence indicator.",
        },
        nodeIndex: 3,
        payload: "treatments planned",
      },
      {
        title: {
          ar: "5 · مراقبة (Monitor)",
          en: "5 · Monitor",
        },
        body: {
          ar: "مخاطر وضوابط تتغير؛ تقرير صفحة وقرارات مطلوبة يعيدان الدورة.",
          en: "Risks and controls change; a one-page report and needed decisions restart the cycle.",
        },
        nodeIndex: 4,
        payload: "cycle repeats",
      },
    ],
  },
  "grc/control-types-frameworks-mapping": {
    title: {
      ar: "محاكاة: ضابط واحد يخدم خمسة أطر",
      en: "Simulation: one control serving five frameworks",
    },
    intro: {
      ar: "تابع ضابط MFA لحسابات الإدارة وهو يُربط بـCIS وCSF وISO وSOC 2 وPCI بدليل واحد وتغطية صادقة.",
      en: "Follow the admin-MFA control mapped to CIS, CSF, ISO, SOC 2, and PCI with one evidence set and honest coverage.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "ضابطنا الداخلي (Our Control)",
          en: "Our internal control",
        },
        role: {
          ar: "CTRL-01 MFA للإدارة",
          en: "CTRL-01 MFA for admins",
        },
        detail: {
          ar: "ضابط وقائي تقني يخفض خطر R-01 وله مالك ودليل تقرير حسابات.",
          en: "A preventive technical control reducing risk R-01, with owner and account-report evidence.",
        },
        examples: ["CTRL-01", "R-01"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "ربط CIS وCSF (CIS + CSF)",
          en: "CIS and CSF mapping",
        },
        role: {
          ar: "حسابات وحماية هوية",
          en: "Accounts and identity protection",
        },
        detail: {
          ar: "مراجع تقريبية في CIS ووظيفة حماية CSF بلا ادعاء تطابق حرفي.",
          en: "Approximate CIS references and CSF Protect function, no literal-identity claim.",
        },
        examples: ["CIS 5/6", "PR.AA"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "ربط ISO وSOC 2 (ISO + SOC 2)",
          en: "ISO and SOC 2 mapping",
        },
        role: {
          ar: "مصادقة ووصول منطقي",
          en: "Authentication and logical access",
        },
        detail: {
          ar: "سطر SoA بسبب خطر R-01 ومعيار أمن SOC 2 بدليل التشغيل نفسه.",
          en: "An SoA row reasoned by R-01 and SOC 2 security criterion, same operating evidence.",
        },
        examples: ["SoA", "CC6.1"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "ربط PCI (PCI)",
          en: "PCI mapping",
        },
        role: {
          ar: "وصول لبيئة دفع",
          en: "Payment-environment access",
        },
        detail: {
          ar: "روح متطلبات وصول PCI دون مساس أرقام بطاقات عندنا ببوابة خارجية.",
          en: "Spirit of PCI access requirements, while we never touch card numbers via external gateway.",
        },
        examples: ["PCI spirit", "gateway"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "دليل واحد (One Evidence)",
          en: "One evidence set",
        },
        role: {
          ar: "تقرير MFA يخدم الكل",
          en: "MFA report serves all",
        },
        detail: {
          ar: "تنفيذ مرة ودليل مرة وتغطية كاملة أو جزئية موثقة لكل إطار.",
          en: "Implement once, evidence once, documented full or partial coverage per framework.",
        },
        examples: ["one evidence", "honest coverage"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ضابطنا الداخلي (Our Control)",
          en: "1 · Our internal control",
        },
        body: {
          ar: "ضابط وقائي تقني يخفض خطر R-01 وله مالك ودليل تقرير حسابات.",
          en: "A preventive technical control reducing risk R-01, with owner and account-report evidence.",
        },
        nodeIndex: 0,
        payload: "CTRL-01 defined",
      },
      {
        title: {
          ar: "2 · ربط CIS وCSF (CIS + CSF)",
          en: "2 · CIS and CSF mapping",
        },
        body: {
          ar: "مراجع تقريبية في CIS ووظيفة حماية CSF بلا ادعاء تطابق حرفي.",
          en: "Approximate CIS references and CSF Protect function, no literal-identity claim.",
        },
        nodeIndex: 1,
        payload: "mapped CIS+CSF",
      },
      {
        title: {
          ar: "3 · ربط ISO وSOC 2 (ISO + SOC 2)",
          en: "3 · ISO and SOC 2 mapping",
        },
        body: {
          ar: "سطر SoA بسبب خطر R-01 ومعيار أمن SOC 2 بدليل التشغيل نفسه.",
          en: "An SoA row reasoned by R-01 and SOC 2 security criterion, same operating evidence.",
        },
        nodeIndex: 2,
        payload: "mapped ISO+SOC2",
      },
      {
        title: {
          ar: "4 · ربط PCI (PCI)",
          en: "4 · PCI mapping",
        },
        body: {
          ar: "روح متطلبات وصول PCI دون مساس أرقام بطاقات عندنا ببوابة خارجية.",
          en: "Spirit of PCI access requirements, while we never touch card numbers via external gateway.",
        },
        nodeIndex: 3,
        payload: "mapped PCI",
      },
      {
        title: {
          ar: "5 · دليل واحد (One Evidence)",
          en: "5 · One evidence set",
        },
        body: {
          ar: "تنفيذ مرة ودليل مرة وتغطية كاملة أو جزئية موثقة لكل إطار.",
          en: "Implement once, evidence once, documented full or partial coverage per framework.",
        },
        nodeIndex: 4,
        payload: "prove once",
      },
    ],
  },
  "grc/iso-27001-isms-annex-a": {
    title: {
      ar: "محاكاة: دورة ISMS من نطاق إلى مراجعة إدارة",
      en: "Simulation: ISMS cycle from scope to management review",
    },
    intro: {
      ar: "نطاق صادق وسياسة ومخاطر وSoA وتدقيق داخلي ومراجعة إدارة بقرارات تحسين؛ منظومة لا شهادة حائط.",
      en: "Honest scope, policy, risk, SoA, internal audit, and management review with improvement decisions; a system, not a wall certificate.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "نطاق وسياسة (Scope)",
          en: "Scope and policy",
        },
        role: {
          ar: "موقع وبيانات وموردون وبشر",
          en: "Site, data, suppliers, people",
        },
        detail: {
          ar: "نطاق قابل إدارة باعتماد مالكة وهدف أمن قابل قياس.",
          en: "Manageable scope with owner approval and a measurable security objective.",
        },
        examples: ["scope", "policy"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "مخاطر وSoA (Risk + SoA)",
          en: "Risk and SoA",
        },
        role: {
          ar: "اختيار ضوابط بأسباب",
          en: "Controls chosen with reasons",
        },
        detail: {
          ar: "كل ضابط ملحق A مختار أو مستبعد بسبب خطر أو نشاط فعلي.",
          en: "Each Annex A control selected or excluded for a risk or actual-activity reason.",
        },
        examples: ["SoA", "reasons"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "تشغيل وأدلة (Operate)",
          en: "Operate and evidence",
        },
        role: {
          ar: "ضوابط تعمل وتنتج أثرًا",
          en: "Controls operate, leave traces",
        },
        detail: {
          ar: "تذاكر وسجلات وتقارير طبيعية عبر فترة لا ليلة تدقيق.",
          en: "Tickets, logs, and natural reports across a period, not audit eve.",
        },
        examples: ["tickets", "logs"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تدقيق داخلي (Internal Audit)",
          en: "Internal audit",
        },
        role: {
          ar: "عينات وملاحظات وسبب جذري",
          en: "Samples, findings, root cause",
        },
        detail: {
          ar: "فحص مستقل نسبيًا بمعايير وأدلة وتصنيف خطورة وخطة تصحيح.",
          en: "Relatively independent check by criteria and evidence, severity and corrective plan.",
        },
        examples: ["samples", "findings"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "مراجعة إدارة (Mgmt Review)",
          en: "Management review",
        },
        role: {
          ar: "قرارات موارد وتحسين",
          en: "Resource and improvement decisions",
        },
        detail: {
          ar: "مالكة تقرر تمويلًا وقبول مخاطر وتحسينات بمواعيد ثم دورة جديدة.",
          en: "Owner decides funding, risk acceptance, improvements with dates; then a new cycle.",
        },
        examples: ["decisions", "improve"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نطاق وسياسة (Scope)",
          en: "1 · Scope and policy",
        },
        body: {
          ar: "نطاق قابل إدارة باعتماد مالكة وهدف أمن قابل قياس.",
          en: "Manageable scope with owner approval and a measurable security objective.",
        },
        nodeIndex: 0,
        payload: "scope approved",
      },
      {
        title: {
          ar: "2 · مخاطر وSoA (Risk + SoA)",
          en: "2 · Risk and SoA",
        },
        body: {
          ar: "كل ضابط ملحق A مختار أو مستبعد بسبب خطر أو نشاط فعلي.",
          en: "Each Annex A control selected or excluded for a risk or actual-activity reason.",
        },
        nodeIndex: 1,
        payload: "SoA written",
      },
      {
        title: {
          ar: "3 · تشغيل وأدلة (Operate)",
          en: "3 · Operate and evidence",
        },
        body: {
          ar: "تذاكر وسجلات وتقارير طبيعية عبر فترة لا ليلة تدقيق.",
          en: "Tickets, logs, and natural reports across a period, not audit eve.",
        },
        nodeIndex: 2,
        payload: "evidence flowing",
      },
      {
        title: {
          ar: "4 · تدقيق داخلي (Internal Audit)",
          en: "4 · Internal audit",
        },
        body: {
          ar: "فحص مستقل نسبيًا بمعايير وأدلة وتصنيف خطورة وخطة تصحيح.",
          en: "Relatively independent check by criteria and evidence, severity and corrective plan.",
        },
        nodeIndex: 3,
        payload: "findings rated",
      },
      {
        title: {
          ar: "5 · مراجعة إدارة (Mgmt Review)",
          en: "5 · Management review",
        },
        body: {
          ar: "مالكة تقرر تمويلًا وقبول مخاطر وتحسينات بمواعيد ثم دورة جديدة.",
          en: "Owner decides funding, risk acceptance, improvements with dates; then a new cycle.",
        },
        nodeIndex: 4,
        payload: "cycle improves",
      },
    ],
  },
  "grc/audit-evidence-lifecycle": {
    title: {
      ar: "محاكاة: دورة حياة تدقيق من تخطيط لإغلاق ملاحظة",
      en: "Simulation: audit lifecycle from planning to finding closure",
    },
    intro: {
      ar: "تخطيط بنطاق ومعايير وعينات فترة وأدلة طبيعية وملاحظة بسبب جذري وإغلاق بدليل لا بوعد.",
      en: "Planning with scope and criteria, period samples, natural evidence, a root-cause finding, and closure by proof, not promise.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تخطيط (Plan)",
          en: "Plan",
        },
        role: {
          ar: "نطاق ومعايير وفترة وعينات",
          en: "Scope, criteria, period, samples",
        },
        detail: {
          ar: "طلبات أدلة قبل أسبوعين ومدقق مستقل عن منفذي ضوابط.",
          en: "Evidence requests two weeks ahead; auditor independent of control implementers.",
        },
        examples: ["scope", "samples"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "جمع أدلة (Evidence)",
          en: "Collect evidence",
        },
        role: {
          ar: "تذاكر وسجلات وإعادة تنفيذ",
          en: "Tickets, logs, re-performance",
        },
        detail: {
          ar: "عينات عبر ربع سنة لا لقطة يوم واحد ولا تصنيع بأثر رجعي.",
          en: "Samples across a quarter, not a one-day snapshot or backdated manufacturing.",
        },
        examples: ["tickets", "logs", "restore test"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "ملاحظة (Finding)",
          en: "Finding",
        },
        role: {
          ar: "معيار وواقع وأثر وسبب",
          en: "Criteria, condition, effect, cause",
        },
        detail: {
          ar: "حسابا مغادرين فعالان بعد أسبوع؛ سبب جذري غياب تذكرة مغادرة.",
          en: "Two leaver accounts active after a week; root cause: no leaver ticket.",
        },
        examples: ["high severity", "root cause"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تصحيح (Correct)",
          en: "Correct",
        },
        role: {
          ar: "مالك وموعد وخطة منظومية",
          en: "Owner, date, systemic plan",
        },
        detail: {
          ar: "إلغاء فوري وتذكرة إلزامية ومراجعة شهرية حسابات مقابل موظفين.",
          en: "Immediate revocation, mandatory ticket, monthly account-vs-staff review.",
        },
        examples: ["owner", "due date"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "إغلاق بدليل (Close)",
          en: "Close with proof",
        },
        role: {
          ar: "عينة شهر تالٍ نظيفة",
          en: "Clean next-month sample",
        },
        detail: {
          ar: "لا إغلاق ببريد «تم»؛ دليل تنفيذ وعينة لاحقة نظيفة فقط.",
          en: "No closure on a 'done' email; execution evidence and a clean later sample only.",
        },
        examples: ["proof", "clean sample"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تخطيط (Plan)",
          en: "1 · Plan",
        },
        body: {
          ar: "طلبات أدلة قبل أسبوعين ومدقق مستقل عن منفذي ضوابط.",
          en: "Evidence requests two weeks ahead; auditor independent of control implementers.",
        },
        nodeIndex: 0,
        payload: "plan ready",
      },
      {
        title: {
          ar: "2 · جمع أدلة (Evidence)",
          en: "2 · Collect evidence",
        },
        body: {
          ar: "عينات عبر ربع سنة لا لقطة يوم واحد ولا تصنيع بأثر رجعي.",
          en: "Samples across a quarter, not a one-day snapshot or backdated manufacturing.",
        },
        nodeIndex: 1,
        payload: "evidence sampled",
      },
      {
        title: {
          ar: "3 · ملاحظة (Finding)",
          en: "3 · Finding",
        },
        body: {
          ar: "حسابا مغادرين فعالان بعد أسبوع؛ سبب جذري غياب تذكرة مغادرة.",
          en: "Two leaver accounts active after a week; root cause: no leaver ticket.",
        },
        nodeIndex: 2,
        payload: "finding rated",
      },
      {
        title: {
          ar: "4 · تصحيح (Correct)",
          en: "4 · Correct",
        },
        body: {
          ar: "إلغاء فوري وتذكرة إلزامية ومراجعة شهرية حسابات مقابل موظفين.",
          en: "Immediate revocation, mandatory ticket, monthly account-vs-staff review.",
        },
        nodeIndex: 3,
        payload: "plan executing",
      },
      {
        title: {
          ar: "5 · إغلاق بدليل (Close)",
          en: "5 · Close with proof",
        },
        body: {
          ar: "لا إغلاق ببريد «تم»؛ دليل تنفيذ وعينة لاحقة نظيفة فقط.",
          en: "No closure on a 'done' email; execution evidence and a clean later sample only.",
        },
        nodeIndex: 4,
        payload: "closed with proof",
      },
    ],
  },
  "grc/capstone-mini-isms": {
    title: {
      ar: "محاكاة: حزمة ISMS مدمجة مترابطة من نطاق لقرار",
      en: "Simulation: connected mini-ISMS pack from scope to decision",
    },
    intro: {
      ar: "أصول ومخاطر وضوابط وSoA وأدلة ومؤشرات تتصل ببعضها وتنتهي بقرار إدارة وخطة تسعين يومًا.",
      en: "Assets, risks, controls, SoA, evidence, and metrics connect to each other and end in a management decision and ninety-day plan.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "أصول ونطاق (Assets)",
          en: "Assets and scope",
        },
        role: {
          ar: "ماذا عندنا ومن يملكه؟",
          en: "What do we have, who owns it?",
        },
        detail: {
          ar: "جرد حي وتصنيف بيانات ونطاق ISMS صادق قابل إدارة.",
          en: "Living inventory, data classification, honest manageable ISMS scope.",
        },
        examples: ["inventory", "scope"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "مخاطر مقيّمة (Risks)",
          en: "Assessed risks",
        },
        role: {
          ar: "درجات ومعالجات ومالكون",
          en: "Scores, treatments, owners",
        },
        detail: {
          ar: "سجل سبب وحدث وأثر بدرجات معللة وخطط إغلاق بدليل.",
          en: "Cause-event-impact register with reasoned scores and closure-evidence plans.",
        },
        examples: ["register", "residual"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "ضوابط وSoA (Controls)",
          en: "Controls and SoA",
        },
        role: {
          ar: "ربط أطر وتغطية صادقة",
          en: "Framework map, honest coverage",
        },
        detail: {
          ar: "ضابط واحد بدليل واحد عبر أطر، وجزئيات موثقة بخطة سد.",
          en: "One control, one evidence across frameworks; documented partials with closure plans.",
        },
        examples: ["mapping", "SoA"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "أدلة ومؤشرات (Evidence)",
          en: "Evidence and metrics",
        },
        role: {
          ar: "تشغيل فترة وعتبات تنبيه",
          en: "Period operation, alert thresholds",
        },
        detail: {
          ar: "تدقيق بعينات ولوحة KRI بعتبات وإجراءات واتجاهات شهرية.",
          en: "Sampled audit and KRI dashboard with thresholds, actions, monthly trends.",
        },
        examples: ["audit", "KRI"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قرار وتسعون يومًا (Decision)",
          en: "Decision and 90 days",
        },
        role: {
          ar: "تمويل أو قبول وخطة موجات",
          en: "Fund or accept; wave plan",
        },
        detail: {
          ar: "تقرير إدارة بقرارات وكلفة وحدود صادقة وخطة تسعين يومًا حية.",
          en: "Management report with decisions, cost, honest limits, living ninety-day plan.",
        },
        examples: ["decision", "90 days"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أصول ونطاق (Assets)",
          en: "1 · Assets and scope",
        },
        body: {
          ar: "جرد حي وتصنيف بيانات ونطاق ISMS صادق قابل إدارة.",
          en: "Living inventory, data classification, honest manageable ISMS scope.",
        },
        nodeIndex: 0,
        payload: "assets known",
      },
      {
        title: {
          ar: "2 · مخاطر مقيّمة (Risks)",
          en: "2 · Assessed risks",
        },
        body: {
          ar: "سجل سبب وحدث وأثر بدرجات معللة وخطط إغلاق بدليل.",
          en: "Cause-event-impact register with reasoned scores and closure-evidence plans.",
        },
        nodeIndex: 1,
        payload: "risks treated",
      },
      {
        title: {
          ar: "3 · ضوابط وSoA (Controls)",
          en: "3 · Controls and SoA",
        },
        body: {
          ar: "ضابط واحد بدليل واحد عبر أطر، وجزئيات موثقة بخطة سد.",
          en: "One control, one evidence across frameworks; documented partials with closure plans.",
        },
        nodeIndex: 2,
        payload: "controls mapped",
      },
      {
        title: {
          ar: "4 · أدلة ومؤشرات (Evidence)",
          en: "4 · Evidence and metrics",
        },
        body: {
          ar: "تدقيق بعينات ولوحة KRI بعتبات وإجراءات واتجاهات شهرية.",
          en: "Sampled audit and KRI dashboard with thresholds, actions, monthly trends.",
        },
        nodeIndex: 3,
        payload: "proof operating",
      },
      {
        title: {
          ar: "5 · قرار وتسعون يومًا (Decision)",
          en: "5 · Decision and 90 days",
        },
        body: {
          ar: "تقرير إدارة بقرارات وكلفة وحدود صادقة وخطة تسعين يومًا حية.",
          en: "Management report with decisions, cost, honest limits, living ninety-day plan.",
        },
        nodeIndex: 4,
        payload: "pack decided",
      },
    ],
  },
};
