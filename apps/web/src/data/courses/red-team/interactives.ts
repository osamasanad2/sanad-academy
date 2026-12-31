import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Red Team lessons (authorized, lab-only framing). */
export const redTeamLessonInteractives: Record<string, LessonInteractive> = {
  "red-team/red-team-vs-pentest-purple-team": {
    title: {
      ar: "محاكاة: دورة حياة اشتباك مصرح (Engagement Lifecycle)",
      en: "Simulation: authorized engagement lifecycle",
    },
    intro: {
      ar: "تابع اشتباكًا من تصريح مكتوب إلى إعادة اختبار، ولاحظ أن التنفيذ لا يبدأ قبل قواعد اشتباك موقعة.",
      en: "Follow an engagement from written authorization to retest; execution never starts before signed rules of engagement.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تصريح (Authorization)",
          en: "Authorization",
        },
        role: {
          ar: "ورقة موقعة أولًا",
          en: "Signed paper first",
        },
        detail: {
          ar: "تصريح من صاحب صلاحية ونطاق وقواعد اشتباك وخطاب حماية قبل أي خطوة تنفيذية.",
          en: "Authorization from someone with authority, scope, rules of engagement, and protection letter before any execution step.",
        },
        examples: ["RoE signed", "scope"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تخطيط (Planning)",
          en: "Planning",
        },
        role: {
          ar: "خصم وهدف واقعيان",
          en: "Realistic adversary and objective",
        },
        detail: {
          ar: "نمذجة تهديد وملف خصم موثق وهدف قابل للقياس ببيانات وهمية آمنة.",
          en: "Threat modeling, documented adversary profile, measurable objective with safe dummy data.",
        },
        examples: ["ATT&CK plan"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "تنفيذ مضبوط (Execution)",
          en: "Controlled execution",
        },
        role: {
          ar: "داخل النطاق فقط",
          en: "Inside scope only",
        },
        detail: {
          ar: "خطوات موثقة بزمن داخل نطاق مصرح ومختبر آمن، بسلامة وحدود صارمة.",
          en: "Timestamped steps inside authorized scope and safe lab, with strict safety limits.",
        },
        examples: ["in scope"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تنسيق (Deconfliction)",
          en: "Deconfliction",
        },
        role: {
          ar: "تمييز اختبار من حادث",
          en: "Test vs real incident",
        },
        detail: {
          ar: "نقطة موثوقة تعرف الحقيقة فلا يخلط تنبيه اختبار بهجوم حقيقي.",
          en: "A trusted contact knows the truth so test alerts are never confused with a real attack.",
        },
        examples: ["trusted contact"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تقرير وإعادة (Report & Retest)",
          en: "Report and retest",
        },
        role: {
          ar: "قرار وإثبات إصلاح",
          en: "Decision and proven fix",
        },
        detail: {
          ar: "تقرير تنفيذي وتقني وخطة معالجة بمالك وموعد وإعادة اختبار تثبت الإغلاق.",
          en: "Executive and technical report, remediation plan with owner and date, retest proving closure.",
        },
        examples: ["retest ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تصريح (Authorization)",
          en: "1 · Authorization",
        },
        body: {
          ar: "تصريح من صاحب صلاحية ونطاق وقواعد اشتباك وخطاب حماية قبل أي خطوة تنفيذية.",
          en: "Authorization from someone with authority, scope, rules of engagement, and protection letter before any execution step.",
        },
        nodeIndex: 0,
        payload: "RoE signed",
      },
      {
        title: {
          ar: "2 · تخطيط (Planning)",
          en: "2 · Planning",
        },
        body: {
          ar: "نمذجة تهديد وملف خصم موثق وهدف قابل للقياس ببيانات وهمية آمنة.",
          en: "Threat modeling, documented adversary profile, measurable objective with safe dummy data.",
        },
        nodeIndex: 1,
        payload: "ATT&CK plan",
      },
      {
        title: {
          ar: "3 · تنفيذ مضبوط (Execution)",
          en: "3 · Controlled execution",
        },
        body: {
          ar: "خطوات موثقة بزمن داخل نطاق مصرح ومختبر آمن، بسلامة وحدود صارمة.",
          en: "Timestamped steps inside authorized scope and safe lab, with strict safety limits.",
        },
        nodeIndex: 2,
        payload: "in scope",
      },
      {
        title: {
          ar: "4 · تنسيق (Deconfliction)",
          en: "4 · Deconfliction",
        },
        body: {
          ar: "نقطة موثوقة تعرف الحقيقة فلا يخلط تنبيه اختبار بهجوم حقيقي.",
          en: "A trusted contact knows the truth so test alerts are never confused with a real attack.",
        },
        nodeIndex: 3,
        payload: "trusted contact",
      },
      {
        title: {
          ar: "5 · تقرير وإعادة (Report & Retest)",
          en: "5 · Report and retest",
        },
        body: {
          ar: "تقرير تنفيذي وتقني وخطة معالجة بمالك وموعد وإعادة اختبار تثبت الإغلاق.",
          en: "Executive and technical report, remediation plan with owner and date, retest proving closure.",
        },
        nodeIndex: 4,
        payload: "retest ✓",
      },
    ],
  },
  "red-team/kill-chain-vs-attack": {
    title: {
      ar: "محاكاة: سلسلة قتل مقابل ATT&CK (Kill Chain vs ATT&CK)",
      en: "Simulation: kill chain vs ATT&CK",
    },
    intro: {
      ar: "قارن سردًا مرحليًا خطيًا بتقنيات مرقمة مرنة لرحلة خصم واحدة.",
      en: "Compare a linear phase narrative with flexible numbered techniques for one adversary journey.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "دخول (Entry)",
          en: "Entry",
        },
        role: {
          ar: "تصيد T1566",
          en: "Phishing T1566",
        },
        detail: {
          ar: "سرديًا تسليم واستغلال؛ تقنيًا وصول أولي بتقنية مرقمة ومصدر بيانات بريد.",
          en: "Narratively delivery and exploitation; technically initial access with numbered technique and mail data source.",
        },
        examples: ["T1566"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تنفيذ (Execution)",
          en: "Execution",
        },
        role: {
          ar: "مفسر T1059",
          en: "Interpreter T1059",
        },
        detail: {
          ar: "خطوة داخل جهاز تظهر في سجلات عمليات طرفية وتنبيه سياقي.",
          en: "An on-machine step appearing in endpoint process logs with contextual alert.",
        },
        examples: ["T1059"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "استمرارية (Persistence)",
          en: "Persistence",
        },
        role: {
          ar: "تشغيل تلقائي T1547",
          en: "Autostart T1547",
        },
        detail: {
          ar: "بقاء بعد إعادة تشغيل يقارن بخط أساس جرد نظيف.",
          en: "Surviving reboot, compared against a clean inventory baseline.",
        },
        examples: ["T1547"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "حركة (Movement)",
          en: "Movement",
        },
        role: {
          ar: "خدمات عن بعد T1021",
          en: "Remote services T1021",
        },
        detail: {
          ar: "علاقة جهاز جديدة نحو منطقة حساسة تستحق تحقيقًا سياقيًا.",
          en: "A new machine relationship toward a sensitive zone deserving contextual investigation.",
        },
        examples: ["T1021"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "هدف (Objective)",
          en: "Objective",
        },
        role: {
          ar: "أثر عمل وهمي",
          en: "Dummy business impact",
        },
        detail: {
          ar: "بيانات وهمية تثبت أثرًا دون تعريض بيانات حقيقية، وتقاس سرعة اكتشاف واحتواء.",
          en: "Dummy data proves impact without exposing real data; detection and containment speed measured.",
        },
        examples: ["canary data"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دخول (Entry)",
          en: "1 · Entry",
        },
        body: {
          ar: "سرديًا تسليم واستغلال؛ تقنيًا وصول أولي بتقنية مرقمة ومصدر بيانات بريد.",
          en: "Narratively delivery and exploitation; technically initial access with numbered technique and mail data source.",
        },
        nodeIndex: 0,
        payload: "T1566",
      },
      {
        title: {
          ar: "2 · تنفيذ (Execution)",
          en: "2 · Execution",
        },
        body: {
          ar: "خطوة داخل جهاز تظهر في سجلات عمليات طرفية وتنبيه سياقي.",
          en: "An on-machine step appearing in endpoint process logs with contextual alert.",
        },
        nodeIndex: 1,
        payload: "T1059",
      },
      {
        title: {
          ar: "3 · استمرارية (Persistence)",
          en: "3 · Persistence",
        },
        body: {
          ar: "بقاء بعد إعادة تشغيل يقارن بخط أساس جرد نظيف.",
          en: "Surviving reboot, compared against a clean inventory baseline.",
        },
        nodeIndex: 2,
        payload: "T1547",
      },
      {
        title: {
          ar: "4 · حركة (Movement)",
          en: "4 · Movement",
        },
        body: {
          ar: "علاقة جهاز جديدة نحو منطقة حساسة تستحق تحقيقًا سياقيًا.",
          en: "A new machine relationship toward a sensitive zone deserving contextual investigation.",
        },
        nodeIndex: 3,
        payload: "T1021",
      },
      {
        title: {
          ar: "5 · هدف (Objective)",
          en: "5 · Objective",
        },
        body: {
          ar: "بيانات وهمية تثبت أثرًا دون تعريض بيانات حقيقية، وتقاس سرعة اكتشاف واحتواء.",
          en: "Dummy data proves impact without exposing real data; detection and containment speed measured.",
        },
        nodeIndex: 4,
        payload: "canary data",
      },
    ],
  },
  "red-team/building-isolated-lab": {
    title: {
      ar: "محاكاة: مختبر معزول آمن (Isolated Lab)",
      en: "Simulation: safe isolated lab",
    },
    intro: {
      ar: "ابنِ مختبرًا بثلاثة أجهزة على شبكة داخلية ولقطات نظيفة وبيانات وهمية.",
      en: "Build a three-machine lab on an internal network with clean snapshots and fictional data.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مضيف (Host)",
          en: "Host",
        },
        role: {
          ar: "حاسوبك الحقيقي",
          en: "Your real computer",
        },
        detail: {
          ar: "مشرف افتراضي يدير أجهزة افتراضية بموارد موثقة وقدرة مناسبة.",
          en: "A hypervisor manages virtual machines with documented resources and fitting capacity.",
        },
        examples: ["hypervisor"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "شبكة داخلية (Internal)",
          en: "Internal network",
        },
        role: {
          ar: "عزل كامل",
          en: "Full isolation",
        },
        detail: {
          ar: "لا جسر لشبكة منزل ولا إنترنت؛ ما في المختبر يبقى في المختبر.",
          en: "No bridge to home network or internet; what is in the lab stays in the lab.",
        },
        examples: ["internal only"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "أجهزة أدوار (Roles)",
          en: "Role machines",
        },
        role: {
          ar: "مدافع وخدمة ومحطة",
          en: "Defender, service, workstation",
        },
        detail: {
          ar: "أدوار وهمية منفصلة بسجلات وحسابات واضحة الأسماء.",
          en: "Separated fictional roles with logs and clearly named accounts.",
        },
        examples: ["3 VMs"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "لقطة نظيفة (Snapshot)",
          en: "Clean snapshot",
        },
        role: {
          ar: "عودة مضمونة",
          en: "Guaranteed restore",
        },
        detail: {
          ar: "لقطة بعد بناء وقبل كل تجربة تعيد حالة معروفة موثقة.",
          en: "A snapshot after building and before each experiment restores a documented known state.",
        },
        examples: ["snapshot"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تنظيف وإيقاف (Cleanup)",
          en: "Cleanup and power off",
        },
        role: {
          ar: "إغلاق آمن",
          en: "Safe close",
        },
        detail: {
          ar: "حذف تجريبي ومطابقة أساس وإيقاف مختبر عند انتهاء.",
          en: "Delete trial items, match baseline, power lab off when done.",
        },
        examples: ["powered off"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مضيف (Host)",
          en: "1 · Host",
        },
        body: {
          ar: "مشرف افتراضي يدير أجهزة افتراضية بموارد موثقة وقدرة مناسبة.",
          en: "A hypervisor manages virtual machines with documented resources and fitting capacity.",
        },
        nodeIndex: 0,
        payload: "hypervisor",
      },
      {
        title: {
          ar: "2 · شبكة داخلية (Internal)",
          en: "2 · Internal network",
        },
        body: {
          ar: "لا جسر لشبكة منزل ولا إنترنت؛ ما في المختبر يبقى في المختبر.",
          en: "No bridge to home network or internet; what is in the lab stays in the lab.",
        },
        nodeIndex: 1,
        payload: "internal only",
      },
      {
        title: {
          ar: "3 · أجهزة أدوار (Roles)",
          en: "3 · Role machines",
        },
        body: {
          ar: "أدوار وهمية منفصلة بسجلات وحسابات واضحة الأسماء.",
          en: "Separated fictional roles with logs and clearly named accounts.",
        },
        nodeIndex: 2,
        payload: "3 VMs",
      },
      {
        title: {
          ar: "4 · لقطة نظيفة (Snapshot)",
          en: "4 · Clean snapshot",
        },
        body: {
          ar: "لقطة بعد بناء وقبل كل تجربة تعيد حالة معروفة موثقة.",
          en: "A snapshot after building and before each experiment restores a documented known state.",
        },
        nodeIndex: 3,
        payload: "snapshot",
      },
      {
        title: {
          ar: "5 · تنظيف وإيقاف (Cleanup)",
          en: "5 · Cleanup and power off",
        },
        body: {
          ar: "حذف تجريبي ومطابقة أساس وإيقاف مختبر عند انتهاء.",
          en: "Delete trial items, match baseline, power lab off when done.",
        },
        nodeIndex: 4,
        payload: "powered off",
      },
    ],
  },
  "red-team/purple-team-exercise-design": {
    title: {
      ar: "محاكاة: حلقة فريق بنفسجي (Purple Team Loop)",
      en: "Simulation: purple team loop",
    },
    intro: {
      ar: "خطوة محاكاة آمنة، مراقبة أزرق، نقاش، إصلاح فوري، إعادة خطوة لترى التنبيه يولد.",
      en: "Safe emulation step, blue observation, discussion, immediate fix, rerun to watch the alert be born.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "خطوة معلنة (Step)",
          en: "Announced step",
        },
        role: {
          ar: "تقنية واحدة",
          en: "One technique",
        },
        detail: {
          ar: "تقديم هدف كشف خطوة واحدة من خطة موثقة بلا مفاجآت.",
          en: "Present one step's detection goal from a documented plan, no surprises.",
        },
        examples: ["one step"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "مراقبة أزرق (Observe)",
          en: "Blue observes",
        },
        role: {
          ar: "سجلات وتنبيهات",
          en: "Logs and alerts",
        },
        detail: {
          ar: "مدافعون يراقبون أدواتهم مباشرة: ظهر؟ نبه؟ كم استغرق؟",
          en: "Defenders watch tools live: appeared? alerted? how long?",
        },
        examples: ["live logs"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "نقاش فوري (Discuss)",
          en: "Immediate discussion",
        },
        role: {
          ar: "لماذا أو لماذا لا؟",
          en: "Why or why not?",
        },
        detail: {
          ar: "تشخيص مصدر أو قاعدة أو فرز بلا لوم أشخاص وأمان نفسي.",
          en: "Diagnose source, rule, or triage without blaming people, with psychological safety.",
        },
        examples: ["no blame"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "إصلاح (Fix)",
          en: "Fix",
        },
        role: {
          ar: "قاعدة أو مصدر",
          en: "Rule or source",
        },
        detail: {
          ar: "إصلاح فوري إن أمكن أو فجوة بمالك وموعد في سجل إصلاحات.",
          en: "Immediate fix if possible, or a gap with owner and date in the fix log.",
        },
        examples: ["fix log"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "إعادة (Rerun)",
          en: "Rerun",
        },
        role: {
          ar: "تنبيه يولد",
          en: "Alert is born",
        },
        detail: {
          ar: "إعادة خطوة نفسها تثبت كشفًا جديدًا وتحدث مصفوفة تغطية.",
          en: "Rerunning the same step proves new detection and updates the coverage matrix.",
        },
        examples: ["alert ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خطوة معلنة (Step)",
          en: "1 · Announced step",
        },
        body: {
          ar: "تقديم هدف كشف خطوة واحدة من خطة موثقة بلا مفاجآت.",
          en: "Present one step's detection goal from a documented plan, no surprises.",
        },
        nodeIndex: 0,
        payload: "one step",
      },
      {
        title: {
          ar: "2 · مراقبة أزرق (Observe)",
          en: "2 · Blue observes",
        },
        body: {
          ar: "مدافعون يراقبون أدواتهم مباشرة: ظهر؟ نبه؟ كم استغرق؟",
          en: "Defenders watch tools live: appeared? alerted? how long?",
        },
        nodeIndex: 1,
        payload: "live logs",
      },
      {
        title: {
          ar: "3 · نقاش فوري (Discuss)",
          en: "3 · Immediate discussion",
        },
        body: {
          ar: "تشخيص مصدر أو قاعدة أو فرز بلا لوم أشخاص وأمان نفسي.",
          en: "Diagnose source, rule, or triage without blaming people, with psychological safety.",
        },
        nodeIndex: 2,
        payload: "no blame",
      },
      {
        title: {
          ar: "4 · إصلاح (Fix)",
          en: "4 · Fix",
        },
        body: {
          ar: "إصلاح فوري إن أمكن أو فجوة بمالك وموعد في سجل إصلاحات.",
          en: "Immediate fix if possible, or a gap with owner and date in the fix log.",
        },
        nodeIndex: 3,
        payload: "fix log",
      },
      {
        title: {
          ar: "5 · إعادة (Rerun)",
          en: "5 · Rerun",
        },
        body: {
          ar: "إعادة خطوة نفسها تثبت كشفًا جديدًا وتحدث مصفوفة تغطية.",
          en: "Rerunning the same step proves new detection and updates the coverage matrix.",
        },
        nodeIndex: 4,
        payload: "alert ✓",
      },
    ],
  },
  "red-team/detection-validation-coverage": {
    title: {
      ar: "محاكاة: مصفوفة تغطية كشف (Coverage Matrix)",
      en: "Simulation: detection coverage matrix",
    },
    intro: {
      ar: "من تقنية مختبرة إلى حالة صادقة: مكشوفة أو فجوة قاعدة أو فجوة رؤية.",
      en: "From a tested technique to an honest state: detected, rule gap, or visibility gap.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تقنية ملف خصم (Technique)",
          en: "Profile technique",
        },
        role: {
          ar: "مقام معلن",
          en: "Declared denominator",
        },
        detail: {
          ar: "تقنيات ذات صلة بخصم واقعي لا كل المصفوفة بلا معنى.",
          en: "Techniques relevant to a realistic adversary, not the whole matrix meaninglessly.",
        },
        examples: ["profile set"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "مصدر بيانات (Source)",
          en: "Data source",
        },
        role: {
          ar: "مفعّل ويرسل؟",
          en: "Enabled and forwarding?",
        },
        detail: {
          ar: "بلا مصدر مفعّل محتفظ به متزامن كشف مستحيل أصلًا.",
          en: "Without an enabled, retained, synchronized source detection is impossible at all.",
        },
        examples: ["source?"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "اختبار آمن (Test)",
          en: "Safe test",
        },
        role: {
          ar: "محاكاة مختبر",
          en: "Lab emulation",
        },
        detail: {
          ar: "اختبار ذري أو خطوة بنفسجية موثقة بتاريخ وزمن.",
          en: "Atomic test or documented purple step with date and time.",
        },
        examples: ["dated test"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "حكم حالة (Verdict)",
          en: "State verdict",
        },
        role: {
          ar: "مكشوفة أو فجوة",
          en: "Detected or gap",
        },
        detail: {
          ar: "تشخيص ثلاثي: مكشوفة، فجوة قاعدة، فجوة رؤية، مع ضجيج.",
          en: "Three-way diagnosis: detected, rule gap, visibility gap, with noise.",
        },
        examples: ["60%"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "إصلاح وإعادة (Fix & Retest)",
          en: "Fix and retest",
        },
        role: {
          ar: "إغلاق مثبت",
          en: "Proven closure",
        },
        detail: {
          ar: "إصلاح بمالك وموعد وإعادة اختبار تحدث مصفوفة بتاريخ جديد.",
          en: "Fix with owner and date; retest updates matrix with a new date.",
        },
        examples: ["retest ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تقنية ملف خصم (Technique)",
          en: "1 · Profile technique",
        },
        body: {
          ar: "تقنيات ذات صلة بخصم واقعي لا كل المصفوفة بلا معنى.",
          en: "Techniques relevant to a realistic adversary, not the whole matrix meaninglessly.",
        },
        nodeIndex: 0,
        payload: "profile set",
      },
      {
        title: {
          ar: "2 · مصدر بيانات (Source)",
          en: "2 · Data source",
        },
        body: {
          ar: "بلا مصدر مفعّل محتفظ به متزامن كشف مستحيل أصلًا.",
          en: "Without an enabled, retained, synchronized source detection is impossible at all.",
        },
        nodeIndex: 1,
        payload: "source?",
      },
      {
        title: {
          ar: "3 · اختبار آمن (Test)",
          en: "3 · Safe test",
        },
        body: {
          ar: "اختبار ذري أو خطوة بنفسجية موثقة بتاريخ وزمن.",
          en: "Atomic test or documented purple step with date and time.",
        },
        nodeIndex: 2,
        payload: "dated test",
      },
      {
        title: {
          ar: "4 · حكم حالة (Verdict)",
          en: "4 · State verdict",
        },
        body: {
          ar: "تشخيص ثلاثي: مكشوفة، فجوة قاعدة، فجوة رؤية، مع ضجيج.",
          en: "Three-way diagnosis: detected, rule gap, visibility gap, with noise.",
        },
        nodeIndex: 3,
        payload: "60%",
      },
      {
        title: {
          ar: "5 · إصلاح وإعادة (Fix & Retest)",
          en: "5 · Fix and retest",
        },
        body: {
          ar: "إصلاح بمالك وموعد وإعادة اختبار تحدث مصفوفة بتاريخ جديد.",
          en: "Fix with owner and date; retest updates matrix with a new date.",
        },
        nodeIndex: 4,
        payload: "retest ✓",
      },
    ],
  },
  "red-team/reporting-executive-technical": {
    title: {
      ar: "محاكاة: من نتيجة إلى قرار (Finding to Decision)",
      en: "Simulation: finding to decision",
    },
    intro: {
      ar: "حوّل فجوة تقنية إلى أثر عمل وقرار إصلاح بمالك وموعد وإعادة اختبار.",
      en: "Turn a technical gap into business impact and a fix decision with owner, date, and retest.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "فجوة موثقة (Finding)",
          en: "Documented finding",
        },
        role: {
          ar: "دليل وزمن",
          en: "Evidence and time",
        },
        detail: {
          ar: "نتيجة بسجل ودليل وتقنية مرقمة وحدود نطاق صادقة.",
          en: "A finding with log, evidence, numbered technique, honest scope limits.",
        },
        examples: ["evidence"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "أثر عمل (Impact)",
          en: "Business impact",
        },
        role: {
          ar: "مال وبيانات وخدمة",
          en: "Money, data, service",
        },
        detail: {
          ar: "ترجمة تقنية لخطر يفهمه مدير ويقرر تمويله.",
          en: "Translating technique to risk a manager understands and funds.",
        },
        examples: ["impact"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "خطورة مبررة (Severity)",
          en: "Justified severity",
        },
        role: {
          ar: "أثر × قابلية",
          en: "Impact × likelihood",
        },
        detail: {
          ar: "درجة بمبرر مكتوب وسياق ضوابط لا انطباع أو تضخيم.",
          en: "A grade with written justification and control context, not impression or inflation.",
        },
        examples: ["severity 20"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "توصية ومالك (Owner)",
          en: "Recommendation and owner",
        },
        role: {
          ar: "موعد وكلفة",
          en: "Date and cost",
        },
        detail: {
          ar: "إصلاح طبقات بمالك وموعد وكلفة تقريبية وخطر متبقٍ معلن.",
          en: "Layered fix with owner, date, approximate cost, declared residual risk.",
        },
        examples: ["owner+date"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "إعادة إثبات (Retest)",
          en: "Retest proof",
        },
        role: {
          ar: "إغلاق مقاس",
          en: "Measured closure",
        },
        detail: {
          ar: "إعادة خطوة نفسها تثبت إغلاقًا وتحدث مصفوفة تغطية.",
          en: "Rerunning the same step proves closure and updates the coverage matrix.",
        },
        examples: ["closed ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فجوة موثقة (Finding)",
          en: "1 · Documented finding",
        },
        body: {
          ar: "نتيجة بسجل ودليل وتقنية مرقمة وحدود نطاق صادقة.",
          en: "A finding with log, evidence, numbered technique, honest scope limits.",
        },
        nodeIndex: 0,
        payload: "evidence",
      },
      {
        title: {
          ar: "2 · أثر عمل (Impact)",
          en: "2 · Business impact",
        },
        body: {
          ar: "ترجمة تقنية لخطر يفهمه مدير ويقرر تمويله.",
          en: "Translating technique to risk a manager understands and funds.",
        },
        nodeIndex: 1,
        payload: "impact",
      },
      {
        title: {
          ar: "3 · خطورة مبررة (Severity)",
          en: "3 · Justified severity",
        },
        body: {
          ar: "درجة بمبرر مكتوب وسياق ضوابط لا انطباع أو تضخيم.",
          en: "A grade with written justification and control context, not impression or inflation.",
        },
        nodeIndex: 2,
        payload: "severity 20",
      },
      {
        title: {
          ar: "4 · توصية ومالك (Owner)",
          en: "4 · Recommendation and owner",
        },
        body: {
          ar: "إصلاح طبقات بمالك وموعد وكلفة تقريبية وخطر متبقٍ معلن.",
          en: "Layered fix with owner, date, approximate cost, declared residual risk.",
        },
        nodeIndex: 3,
        payload: "owner+date",
      },
      {
        title: {
          ar: "5 · إعادة إثبات (Retest)",
          en: "5 · Retest proof",
        },
        body: {
          ar: "إعادة خطوة نفسها تثبت إغلاقًا وتحدث مصفوفة تغطية.",
          en: "Rerunning the same step proves closure and updates the coverage matrix.",
        },
        nodeIndex: 4,
        payload: "closed ✓",
      },
    ],
  },
  "red-team/atomic-red-team-caldera-lab": {
    title: {
      ar: "محاكاة: قياس كشف آمن (Safe Detection Measurement)",
      en: "Simulation: safe detection measurement",
    },
    intro: {
      ar: "اقرأ اختبارًا، لقطة نظيفة، شغل في مختبر معزول، راقب تنبيهًا، نظف ووثق.",
      en: "Read a test, clean snapshot, run in isolated lab, watch alert, clean and document.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "قراءة كاملة (Read)",
          en: "Read fully",
        },
        role: {
          ar: "أثر وتنظيف",
          en: "Effect and cleanup",
        },
        detail: {
          ar: "لا اختبار يشغل دون فهم أمره وأثره وطريقة تنظيفه.",
          en: "No test runs without understanding its command, effect, and cleanup.",
        },
        examples: ["read first"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "لقطة وأساس (Baseline)",
          en: "Snapshot and baseline",
        },
        role: {
          ar: "حالة نظيفة",
          en: "Clean state",
        },
        detail: {
          ar: "لقطة نظيفة وخط أساس سجلات قبل أي قياس.",
          en: "Clean snapshot and log baseline before any measurement.",
        },
        examples: ["snapshot"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "تشغيل مختبر (Lab run)",
          en: "Lab run",
        },
        role: {
          ar: "معزول فقط",
          en: "Isolated only",
        },
        detail: {
          ar: "جهاز وهمي تملكه على شبكة داخلية، بلا أي هدف خارجي.",
          en: "A fictional machine you own on an internal network, no external target.",
        },
        examples: ["lab only"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "رصد تنبيه (Observe)",
          en: "Observe alert",
        },
        role: {
          ar: "ظهور وزمن",
          en: "Appearance and time",
        },
        detail: {
          ar: "هل ظهر ونبه وكم استغرق وصوله لمحلل؟",
          en: "Did it appear and alert, and how long to reach an analyst?",
        },
        examples: ["alert?"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تنظيف وتوثيق (Cleanup)",
          en: "Cleanup and document",
        },
        role: {
          ar: "عودة أساس",
          en: "Baseline return",
        },
        detail: {
          ar: "تنظيف ومطابقة أساس وتوثيق نتيجة وفجوة وإصلاح مقترح.",
          en: "Cleanup, baseline match, document result, gap, proposed fix.",
        },
        examples: ["documented"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قراءة كاملة (Read)",
          en: "1 · Read fully",
        },
        body: {
          ar: "لا اختبار يشغل دون فهم أمره وأثره وطريقة تنظيفه.",
          en: "No test runs without understanding its command, effect, and cleanup.",
        },
        nodeIndex: 0,
        payload: "read first",
      },
      {
        title: {
          ar: "2 · لقطة وأساس (Baseline)",
          en: "2 · Snapshot and baseline",
        },
        body: {
          ar: "لقطة نظيفة وخط أساس سجلات قبل أي قياس.",
          en: "Clean snapshot and log baseline before any measurement.",
        },
        nodeIndex: 1,
        payload: "snapshot",
      },
      {
        title: {
          ar: "3 · تشغيل مختبر (Lab run)",
          en: "3 · Lab run",
        },
        body: {
          ar: "جهاز وهمي تملكه على شبكة داخلية، بلا أي هدف خارجي.",
          en: "A fictional machine you own on an internal network, no external target.",
        },
        nodeIndex: 2,
        payload: "lab only",
      },
      {
        title: {
          ar: "4 · رصد تنبيه (Observe)",
          en: "4 · Observe alert",
        },
        body: {
          ar: "هل ظهر ونبه وكم استغرق وصوله لمحلل؟",
          en: "Did it appear and alert, and how long to reach an analyst?",
        },
        nodeIndex: 3,
        payload: "alert?",
      },
      {
        title: {
          ar: "5 · تنظيف وتوثيق (Cleanup)",
          en: "5 · Cleanup and document",
        },
        body: {
          ar: "تنظيف ومطابقة أساس وتوثيق نتيجة وفجوة وإصلاح مقترح.",
          en: "Cleanup, baseline match, document result, gap, proposed fix.",
        },
        nodeIndex: 4,
        payload: "documented",
      },
    ],
  },
};
