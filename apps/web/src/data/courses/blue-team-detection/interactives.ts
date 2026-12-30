import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Blue Team and Detection Engineering lessons. */
export const blueTeamDetectionLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "blue-team-detection/blue-team-soc-roles-first-alert": {
    title: {
      ar: "محاكاة: من سجل إلى قرار (Log to Decision Simulation)",
      en: "Simulation: from log to decision",
    },
    intro: {
      ar: "تابع فشل دخول متكررًا ثم نجاحًا عبر السلسلة: سجل جهاز، تجميع SIEM، قاعدة كشف، تنبيه، فرز محلل، قرار تصعيد موثق.",
      en: "Follow repeated logon failure then success through the chain: device log, SIEM collection, detection rule, alert, analyst triage, documented escalation decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "سجل الجهاز (Device Log)", en: "Device log" },
        role: { ar: "أحداث 4625 ثم 4624", en: "Events 4625 then 4624" },
        detail: {
          ar: "جهاز سارة يسجل خمس محاولات فاشلة ثم نجاحًا من عنوان غريب فجرًا؛ السجل الخام شاهد أول مختوم بالوقت.",
          en: "Sara's device logs five failures then a success from a strange address at dawn; the raw log is the first timestamped witness.",
        },
        examples: ["4625 x5", "4624", "02:14"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "التجميع (SIEM)", en: "SIEM collection" },
        role: { ar: "توحيد وربط أحداث", en: "Normalize and correlate" },
        detail: {
          ar: "وكيل يرسل الأحداث إلى SIEM فيوحّد حقول مستخدم وعنوان ونتيجة ويجعلها قابلة بحث وقواعد.",
          en: "An agent ships events to the SIEM, unifying user, address, and result fields for search and rules.",
        },
        examples: ["user=sara", "src_ip", "normalized"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "قاعدة الكشف (Rule)", en: "Detection rule" },
        role: { ar: "فشل متكرر ثم نجاح", en: "Failure then success" },
        detail: {
          ar: "قاعدة تعدّ خمسة فشل ثم نجاحًا للحساب والعنوان نفسهما فتطابق نمط تخمين ناجح محتمل.",
          en: "A rule counts five failures then success for same account and address, matching possible successful guessing.",
        },
        examples: ["T1110", "threshold 5"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "التنبيه (Alert)", en: "Alert" },
        role: { ar: "خطورة عالية بسياق", en: "High severity with context" },
        detail: {
          ar: "تنبيه يصل محلل مستوى أول بعنوان وحساب ووقت وأدلة أحداث خام مرتبطة للتحقق.",
          en: "An alert reaches Tier 1 with address, account, time, and linked raw-event evidence to verify.",
        },
        examples: ["severity high", "evidence"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "الفرز والقرار (Triage)", en: "Triage and decision" },
        role: {
          ar: "تصعيد موثق للمستوى الثاني",
          en: "Documented Tier 2 escalation",
        },
        detail: {
          ar: "المحلل يسأل خمسة أسئلة فرز، لا يجد تفسيرًا بريئًا، فيصعّد بحزمة سياق وطلب قرار احتواء.",
          en: "The analyst asks five triage questions, finds no benign explanation, and escalates with context package and containment decision request.",
        },
        examples: ["Tier 2", "context pkg"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · سجل الجهاز (Device Log)", en: "1 · Device log" },
        body: {
          ar: "جهاز سارة يسجل خمس محاولات فاشلة ثم نجاحًا من عنوان غريب فجرًا؛ السجل الخام شاهد أول مختوم بالوقت.",
          en: "Sara's device logs five failures then a success from a strange address at dawn; the raw log is the first timestamped witness.",
        },
        nodeIndex: 0,
        payload: "4625 x5",
      },
      {
        title: { ar: "2 · التجميع (SIEM)", en: "2 · SIEM collection" },
        body: {
          ar: "وكيل يرسل الأحداث إلى SIEM فيوحّد حقول مستخدم وعنوان ونتيجة ويجعلها قابلة بحث وقواعد.",
          en: "An agent ships events to the SIEM, unifying user, address, and result fields for search and rules.",
        },
        nodeIndex: 1,
        payload: "user=sara",
      },
      {
        title: { ar: "3 · قاعدة الكشف (Rule)", en: "3 · Detection rule" },
        body: {
          ar: "قاعدة تعدّ خمسة فشل ثم نجاحًا للحساب والعنوان نفسهما فتطابق نمط تخمين ناجح محتمل.",
          en: "A rule counts five failures then success for same account and address, matching possible successful guessing.",
        },
        nodeIndex: 2,
        payload: "T1110",
      },
      {
        title: { ar: "4 · التنبيه (Alert)", en: "4 · Alert" },
        body: {
          ar: "تنبيه يصل محلل مستوى أول بعنوان وحساب ووقت وأدلة أحداث خام مرتبطة للتحقق.",
          en: "An alert reaches Tier 1 with address, account, time, and linked raw-event evidence to verify.",
        },
        nodeIndex: 3,
        payload: "severity high",
      },
      {
        title: {
          ar: "5 · الفرز والقرار (Triage)",
          en: "5 · Triage and decision",
        },
        body: {
          ar: "المحلل يسأل خمسة أسئلة فرز، لا يجد تفسيرًا بريئًا، فيصعّد بحزمة سياق وطلب قرار احتواء.",
          en: "The analyst asks five triage questions, finds no benign explanation, and escalates with context package and containment decision request.",
        },
        nodeIndex: 4,
        payload: "Tier 2",
      },
    ],
  },
  "blue-team-detection/mitre-attack-mapping-from-zero": {
    title: {
      ar: "محاكاة: تنبيه يصبح تقنية (Alert to Technique Simulation)",
      en: "Simulation: alert becomes a technique",
    },
    intro: {
      ar: "اربط ثلاثة تنبيهات بتكتيكات وتقنيات ATT&CK، ثم اسأل خريطة التغطية: ما قبلها وما بعدها وأين العمى؟",
      en: "Map three alerts to ATT&CK tactics and techniques, then ask the coverage map: what came before, after, and where is blindness?",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "تنبيه دخول (Logon Alert)", en: "Logon alert" },
        role: { ar: "فشل متكرر ثم نجاح", en: "Repeated failure then success" },
        detail: {
          ar: "نمط تخمين كلمات مرور يربط بتقنية T1110 ضمن تكتيك سرقة الاعتماد، ومصدره أحداث دخول.",
          en: "Password-guessing pattern maps to T1110 under Credential Access, sourced from logon events.",
        },
        examples: ["T1110", "4625/4624"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "تنفيذ (Execution)", en: "Execution" },
        role: { ar: "PowerShell مرمّز", en: "Encoded PowerShell" },
        detail: {
          ar: "سطر أوامر مرمّز يربط بتقنية فرعية T1059.001 ضمن التنفيذ، ومصدره Sysmon إنشاء عملية.",
          en: "Encoded command line maps to sub-technique T1059.001 under Execution, sourced from Sysmon process creation.",
        },
        examples: ["T1059.001", "Sysmon 1"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "ثبات (Persistence)", en: "Persistence" },
        role: { ar: "مفتاح تشغيل تلقائي", en: "Registry Run key" },
        detail: {
          ar: "مفتاح تشغيل جديد يربط بتقنية T1547.001 ضمن الثبات، وسؤال الخريطة ما دخول سبقه؟",
          en: "New Run key maps to T1547.001 under Persistence; map question: what access preceded it?",
        },
        examples: ["T1547.001", "registry"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "خريطة تغطية (Coverage)", en: "Coverage map" },
        role: { ar: "ثلاث درجات صادقة", en: "Three honest grades" },
        detail: {
          ar: "كل تقنية مختبَرة أو قاعدة غير مختبَرة أو عمياء؛ الدرجة الوسطى ثقة غير مثبتة تحتاج محاكاة آمنة.",
          en: "Each technique is tested, untested-rule, or blind; the middle grade is unproven confidence needing safe simulation.",
        },
        examples: ["tested", "untested", "blind"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "أولوية سد (Priority)", en: "Gap priority" },
        role: { ar: "شائع ومصدر موجود أولًا", en: "Common with source first" },
        detail: {
          ar: "تقنية شائعة مصدرها عندك وقاعدتها غائبة ثمرة قريبة تسبق تقنية نادرة بلا مصدر بيانات.",
          en: "A common technique with your source present and rule missing is low-hanging fruit before a rare technique with no source.",
        },
        examples: ["priority", "source ready"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تنبيه دخول (Logon Alert)", en: "1 · Logon alert" },
        body: {
          ar: "نمط تخمين كلمات مرور يربط بتقنية T1110 ضمن تكتيك سرقة الاعتماد، ومصدره أحداث دخول.",
          en: "Password-guessing pattern maps to T1110 under Credential Access, sourced from logon events.",
        },
        nodeIndex: 0,
        payload: "T1110",
      },
      {
        title: { ar: "2 · تنفيذ (Execution)", en: "2 · Execution" },
        body: {
          ar: "سطر أوامر مرمّز يربط بتقنية فرعية T1059.001 ضمن التنفيذ، ومصدره Sysmon إنشاء عملية.",
          en: "Encoded command line maps to sub-technique T1059.001 under Execution, sourced from Sysmon process creation.",
        },
        nodeIndex: 1,
        payload: "T1059.001",
      },
      {
        title: { ar: "3 · ثبات (Persistence)", en: "3 · Persistence" },
        body: {
          ar: "مفتاح تشغيل جديد يربط بتقنية T1547.001 ضمن الثبات، وسؤال الخريطة ما دخول سبقه؟",
          en: "New Run key maps to T1547.001 under Persistence; map question: what access preceded it?",
        },
        nodeIndex: 2,
        payload: "T1547.001",
      },
      {
        title: { ar: "4 · خريطة تغطية (Coverage)", en: "4 · Coverage map" },
        body: {
          ar: "كل تقنية مختبَرة أو قاعدة غير مختبَرة أو عمياء؛ الدرجة الوسطى ثقة غير مثبتة تحتاج محاكاة آمنة.",
          en: "Each technique is tested, untested-rule, or blind; the middle grade is unproven confidence needing safe simulation.",
        },
        nodeIndex: 3,
        payload: "tested",
      },
      {
        title: { ar: "5 · أولوية سد (Priority)", en: "5 · Gap priority" },
        body: {
          ar: "تقنية شائعة مصدرها عندك وقاعدتها غائبة ثمرة قريبة تسبق تقنية نادرة بلا مصدر بيانات.",
          en: "A common technique with your source present and rule missing is low-hanging fruit before a rare technique with no source.",
        },
        nodeIndex: 4,
        payload: "priority",
      },
    ],
  },
  "blue-team-detection/sigma-rules-from-zero": {
    title: {
      ar: "محاكاة: قاعدة Sigma تولد (Sigma Rule Birth Simulation)",
      en: "Simulation: a Sigma rule is born",
    },
    intro: {
      ar: "تابع قاعدة PowerShell مرمّز من فرضية ووثيقة إلى YAML محقق واختبار إيجابي وسلبي وتحويل منصة ونشر مضبوط.",
      en: "Follow an encoded-PowerShell rule from hypothesis and document to validated YAML, positive and negative tests, platform conversion, and controlled deployment.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "فرضية (Hypothesis)", en: "Hypothesis" },
        role: { ar: "سلوك ومصدر ومعيار", en: "Behaviour, source, criterion" },
        detail: {
          ar: "مهاجم يخفي أمر PowerShell بترميز؛ مصدره Sysmon إنشاء عملية ومعيار نجاحه تنبيه مختبر موقوت.",
          en: "An attacker hides a PowerShell command by encoding; source Sysmon process creation, success criterion a timed lab alert.",
        },
        examples: ["T1059.001", "Sysmon 1"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "وثيقة استخدام (Use Case)", en: "Use case" },
        role: { ar: "منطق بلغة بشرية", en: "Human-language logic" },
        detail: {
          ar: "صفحة تحفظ فرضية وحقولًا وفرزًا وإيجابيات كاذبة متوقعة ومالكًا قبل أي صيغة أداة.",
          en: "One page preserving hypothesis, fields, triage, expected false positives, and owner before any tool syntax.",
        },
        examples: ["owner", "false positives"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "قاعدة YAML (YAML Rule)", en: "YAML rule" },
        role: { ar: "اختيار وشرط ووسوم", en: "Selection, condition, tags" },
        detail: {
          ar: "اختيار صورة عملية وسطر أوامر بمعدِّلات، وشرط بسيط، ومستوى ووسوم ATT&CK وإيجابية كاذبة معلنة.",
          en: "Selection of process image and command line with modifiers, simple condition, level, ATT&CK tags, declared false positive.",
        },
        examples: ["endswith", "contains"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "تحقق واختبار (Validate)", en: "Validate and test" },
        role: {
          ar: "إيجابي ينبّه وسلبي لا",
          en: "Positive alerts, negative does not",
        },
        detail: {
          ar: "تحليل YAML وحقول إلزامية، وحدث مرمّز ينبّه وبريء بلا ترميز لا ينبّه، وضجيج تاريخي مقاس.",
          en: "YAML parsing and required fields; encoded event alerts, benign unencoded does not; historical noise measured.",
        },
        examples: ["YAML OK", "pos/neg"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "نشر مضبوط (Deploy)", en: "Controlled deploy" },
        role: { ar: "تحويل وإصدار وتراجع", en: "Convert, version, rollback" },
        detail: {
          ar: "تحويل لمنصة SIEM ونشر بإصدار وسجل تغييرات وزر تراجع مجرّب ومراجعة ضجيج أول أسبوعين.",
          en: "Conversion to the SIEM platform, versioned deployment with changelog, tested rollback, and first-two-weeks noise review.",
        },
        examples: ["v1.0.0", "rollback"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · فرضية (Hypothesis)", en: "1 · Hypothesis" },
        body: {
          ar: "مهاجم يخفي أمر PowerShell بترميز؛ مصدره Sysmon إنشاء عملية ومعيار نجاحه تنبيه مختبر موقوت.",
          en: "An attacker hides a PowerShell command by encoding; source Sysmon process creation, success criterion a timed lab alert.",
        },
        nodeIndex: 0,
        payload: "T1059.001",
      },
      {
        title: { ar: "2 · وثيقة استخدام (Use Case)", en: "2 · Use case" },
        body: {
          ar: "صفحة تحفظ فرضية وحقولًا وفرزًا وإيجابيات كاذبة متوقعة ومالكًا قبل أي صيغة أداة.",
          en: "One page preserving hypothesis, fields, triage, expected false positives, and owner before any tool syntax.",
        },
        nodeIndex: 1,
        payload: "owner",
      },
      {
        title: { ar: "3 · قاعدة YAML (YAML Rule)", en: "3 · YAML rule" },
        body: {
          ar: "اختيار صورة عملية وسطر أوامر بمعدِّلات، وشرط بسيط، ومستوى ووسوم ATT&CK وإيجابية كاذبة معلنة.",
          en: "Selection of process image and command line with modifiers, simple condition, level, ATT&CK tags, declared false positive.",
        },
        nodeIndex: 2,
        payload: "endswith",
      },
      {
        title: {
          ar: "4 · تحقق واختبار (Validate)",
          en: "4 · Validate and test",
        },
        body: {
          ar: "تحليل YAML وحقول إلزامية، وحدث مرمّز ينبّه وبريء بلا ترميز لا ينبّه، وضجيج تاريخي مقاس.",
          en: "YAML parsing and required fields; encoded event alerts, benign unencoded does not; historical noise measured.",
        },
        nodeIndex: 3,
        payload: "YAML OK",
      },
      {
        title: { ar: "5 · نشر مضبوط (Deploy)", en: "5 · Controlled deploy" },
        body: {
          ar: "تحويل لمنصة SIEM ونشر بإصدار وسجل تغييرات وزر تراجع مجرّب ومراجعة ضجيج أول أسبوعين.",
          en: "Conversion to the SIEM platform, versioned deployment with changelog, tested rollback, and first-two-weeks noise review.",
        },
        nodeIndex: 4,
        payload: "v1.0.0",
      },
    ],
  },
  "blue-team-detection/network-detection-zeek-suricata": {
    title: {
      ar: "محاكاة: محادثة شبكية تفضح نمطًا (Network Pattern Simulation)",
      en: "Simulation: a network conversation reveals a pattern",
    },
    intro: {
      ar: "تابع اتصالات جهاز صغيرة دورية لوجهة جديدة عبر Zeek وسجل اتصالات ونمط دورية وتحقق عملية وقرار تصعيد.",
      en: "Follow small periodic device connections to a new destination through Zeek, connection log, periodicity pattern, process verification, and escalation decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "حركة شبكة (Traffic)", en: "Network traffic" },
        role: { ar: "اتصالات صغيرة متكررة", en: "Small repeated connections" },
        detail: {
          ar: "محطة عمل تتصل بعنوان خارجي جديد كل ستين ثانية بالضبط بحجم صغير منتظم كدقات ساعة.",
          en: "A workstation connects to a new external address every exactly sixty seconds with small regular volume like clock ticks.",
        },
        examples: ["60s", "new dest"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "سجل Zeek (Zeek Log)", en: "Zeek log" },
        role: {
          ar: "conn.log يلخص محادثات",
          en: "conn.log summarizes conversations",
        },
        detail: {
          ar: "Zeek يدوّن طرفين ووقتًا وحجمًا ومدة في سجل منظم قابل بحث وربط بجهاز وحساب.",
          en: "Zeek writes endpoints, time, volume, and duration in a structured log searchable and joinable to device and account.",
        },
        examples: ["conn.log", "bytes"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "نمط دورية (Periodicity)", en: "Periodicity pattern" },
        role: { ar: "انحراف فواصل ضئيل", en: "Tiny interval deviation" },
        detail: {
          ar: "قياس فواصل الاتصالات يظهر انتظام آلة لا عشوائية بشر، فيدعم فرضية قيادة وتحكم محتملة.",
          en: "Measuring connection intervals shows machine regularity, not human randomness, supporting a possible C2 hypothesis.",
        },
        examples: ["stdev < 2s", "C2?"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "تحقق جهاز (Verify)", en: "Device verification" },
        role: { ar: "عملية وحساب وسياق", en: "Process, account, context" },
        detail: {
          ar: "Sysmon أو EDR يسمي عملية متصلة وحسابها؛ أداة تحديث معروفة بريئة، وبرنامج غريب تصعيد.",
          en: "Sysmon or EDR names the connecting process and account; known update tool is benign, strange program escalates.",
        },
        examples: ["Sysmon 3", "process"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "قرار (Decision)", en: "Decision" },
        role: {
          ar: "احتواء أو استثناء موثق",
          en: "Contain or documented exception",
        },
        detail: {
          ar: "وجهة جديدة وعملية غريبة تصعيد واحتواء، ونبض خدمة معروف استثناء ضيق بمالك وانتهاء.",
          en: "New destination plus strange process escalates and contains; known service heartbeat gets a narrow exception with owner and expiry.",
        },
        examples: ["Tier 2", "exception"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · حركة شبكة (Traffic)", en: "1 · Network traffic" },
        body: {
          ar: "محطة عمل تتصل بعنوان خارجي جديد كل ستين ثانية بالضبط بحجم صغير منتظم كدقات ساعة.",
          en: "A workstation connects to a new external address every exactly sixty seconds with small regular volume like clock ticks.",
        },
        nodeIndex: 0,
        payload: "60s",
      },
      {
        title: { ar: "2 · سجل Zeek (Zeek Log)", en: "2 · Zeek log" },
        body: {
          ar: "Zeek يدوّن طرفين ووقتًا وحجمًا ومدة في سجل منظم قابل بحث وربط بجهاز وحساب.",
          en: "Zeek writes endpoints, time, volume, and duration in a structured log searchable and joinable to device and account.",
        },
        nodeIndex: 1,
        payload: "conn.log",
      },
      {
        title: {
          ar: "3 · نمط دورية (Periodicity)",
          en: "3 · Periodicity pattern",
        },
        body: {
          ar: "قياس فواصل الاتصالات يظهر انتظام آلة لا عشوائية بشر، فيدعم فرضية قيادة وتحكم محتملة.",
          en: "Measuring connection intervals shows machine regularity, not human randomness, supporting a possible C2 hypothesis.",
        },
        nodeIndex: 2,
        payload: "stdev < 2s",
      },
      {
        title: { ar: "4 · تحقق جهاز (Verify)", en: "4 · Device verification" },
        body: {
          ar: "Sysmon أو EDR يسمي عملية متصلة وحسابها؛ أداة تحديث معروفة بريئة، وبرنامج غريب تصعيد.",
          en: "Sysmon or EDR names the connecting process and account; known update tool is benign, strange program escalates.",
        },
        nodeIndex: 3,
        payload: "Sysmon 3",
      },
      {
        title: { ar: "5 · قرار (Decision)", en: "5 · Decision" },
        body: {
          ar: "وجهة جديدة وعملية غريبة تصعيد واحتواء، ونبض خدمة معروف استثناء ضيق بمالك وانتهاء.",
          en: "New destination plus strange process escalates and contains; known service heartbeat gets a narrow exception with owner and expiry.",
        },
        nodeIndex: 4,
        payload: "Tier 2",
      },
    ],
  },
  "blue-team-detection/detection-as-code-git-ci-atomic": {
    title: {
      ar: "محاكاة: خط أنابيب كشف كشيفرة (Detection-as-Code Pipeline Simulation)",
      en: "Simulation: detection-as-code pipeline",
    },
    intro: {
      ar: "تابع تعديل قاعدة من فرع Git وطلب دمج وفحوص CI واختبار Atomic آمن في مختبر إلى نشر إصدار وتراجع جاهز.",
      en: "Follow a rule change from Git branch and pull request through CI checks and safe Atomic lab testing to versioned deployment with ready rollback.",
    },
    layout: "branch",
    nodes: [
      {
        id: "node-1",
        label: { ar: "فرع تعديل (Branch)", en: "Change branch" },
        role: { ar: "قاعدة ووثيقة واختبارات", en: "Rule, document, tests" },
        detail: {
          ar: "مهندس يعدل قاعدة في فرع مع وثيقة حالة استخدام وحدثين إيجابي وسلبي، لا في واجهة SIEM مباشرة.",
          en: "An engineer edits a rule on a branch with use-case document and positive/negative events, not directly in the SIEM interface.",
        },
        examples: ["git branch", "tests"],
        hue: 265,
        lane: 0,
      },
      {
        id: "node-2",
        label: { ar: "طلب دمج (Pull Request)", en: "Pull request" },
        role: { ar: "مراجعة زميل موثقة", en: "Documented peer review" },
        detail: {
          ar: "زميل يراجع منطقًا وحقولًا وإيجابيات كاذبة ويطلب تغييرًا بسبب مكتوب قبل أي دمج رئيسي.",
          en: "A peer reviews logic, fields, and false positives, requesting change with written reason before any main merge.",
        },
        examples: ["review", "reason"],
        hue: 215,
        lane: 0,
      },
      {
        id: "node-3",
        label: { ar: "فحوص CI (CI Checks)", en: "CI checks" },
        role: { ar: "صيغة وحقول واختباران", en: "Syntax, fields, two tests" },
        detail: {
          ar: "خط أنابيب يتحقق YAML ووسوم ويشغّل إيجابيًا ينبّه وسلبيًا لا ينبّه؛ فشل أحمر يمنع دمجًا.",
          en: "Pipeline validates YAML and tags, runs positive alerting and negative silent; red failure blocks merging.",
        },
        examples: ["YAML", "pos/neg"],
        hue: 190,
        lane: 0,
      },
      {
        id: "node-4",
        label: { ar: "اختبار Atomic (Atomic Test)", en: "Atomic test" },
        role: { ar: "مختبر معزول فقط", en: "Isolated lab only" },
        detail: {
          ar: "اختبار تقنية مقروء كاملًا بلقطة وحسابات مخترعة وتنظيف، ونتيجة تنبيه موقوتة بدليل مؤرخ.",
          en: "Fully read technique test with snapshot, invented accounts, cleanup, and timed alert result with dated evidence.",
        },
        examples: ["snapshot", "cleanup"],
        hue: 160,
        lane: 1,
      },
      {
        id: "node-5",
        label: { ar: "نشر إصدار (Release)", en: "Versioned release" },
        role: { ar: "سجل تغييرات وتراجع", en: "Changelog and rollback" },
        detail: {
          ar: "دمج ونشر برقم إصدار وسجل تغييرات وإصدار سابق جاهز تراجع فوري إن انفجر ضجيج أو عمى.",
          en: "Merge and deploy with version number, changelog, and previous version ready for instant rollback if noise or blindness explodes.",
        },
        examples: ["v1.1.0", "rollback"],
        hue: 130,
        lane: 1,
      },
    ],
    steps: [
      {
        title: { ar: "1 · فرع تعديل (Branch)", en: "1 · Change branch" },
        body: {
          ar: "مهندس يعدل قاعدة في فرع مع وثيقة حالة استخدام وحدثين إيجابي وسلبي، لا في واجهة SIEM مباشرة.",
          en: "An engineer edits a rule on a branch with use-case document and positive/negative events, not directly in the SIEM interface.",
        },
        nodeIndex: 0,
        payload: "git branch",
      },
      {
        title: { ar: "2 · طلب دمج (Pull Request)", en: "2 · Pull request" },
        body: {
          ar: "زميل يراجع منطقًا وحقولًا وإيجابيات كاذبة ويطلب تغييرًا بسبب مكتوب قبل أي دمج رئيسي.",
          en: "A peer reviews logic, fields, and false positives, requesting change with written reason before any main merge.",
        },
        nodeIndex: 1,
        payload: "review",
      },
      {
        title: { ar: "3 · فحوص CI (CI Checks)", en: "3 · CI checks" },
        body: {
          ar: "خط أنابيب يتحقق YAML ووسوم ويشغّل إيجابيًا ينبّه وسلبيًا لا ينبّه؛ فشل أحمر يمنع دمجًا.",
          en: "Pipeline validates YAML and tags, runs positive alerting and negative silent; red failure blocks merging.",
        },
        nodeIndex: 2,
        payload: "YAML",
      },
      {
        title: { ar: "4 · اختبار Atomic (Atomic Test)", en: "4 · Atomic test" },
        body: {
          ar: "اختبار تقنية مقروء كاملًا بلقطة وحسابات مخترعة وتنظيف، ونتيجة تنبيه موقوتة بدليل مؤرخ.",
          en: "Fully read technique test with snapshot, invented accounts, cleanup, and timed alert result with dated evidence.",
        },
        nodeIndex: 3,
        payload: "snapshot",
      },
      {
        title: { ar: "5 · نشر إصدار (Release)", en: "5 · Versioned release" },
        body: {
          ar: "دمج ونشر برقم إصدار وسجل تغييرات وإصدار سابق جاهز تراجع فوري إن انفجر ضجيج أو عمى.",
          en: "Merge and deploy with version number, changelog, and previous version ready for instant rollback if noise or blindness explodes.",
        },
        nodeIndex: 4,
        payload: "v1.1.0",
      },
    ],
  },
  "blue-team-detection/alert-triage-escalation-playbooks": {
    title: {
      ar: "محاكاة: تنبيه فجر وكتيب تشغيل (Dawn Alert Playbook Simulation)",
      en: "Simulation: dawn alert and playbook",
    },
    intro: {
      ar: "تنبيه عالٍ فجرًا ومحلل متعب وكتيب صفحة واحدة: خمسة أسئلة فرز ودرجتا خطورة ويقين وتصعيد بحزمة سياق.",
      en: "A high dawn alert, a tired analyst, and a one-page playbook: five triage questions, severity and certainty grades, escalation with context package.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "تنبيه عالٍ (High Alert)", en: "High alert" },
        role: { ar: "مدير نطاق أضيف فجرًا", en: "Domain admin added at dawn" },
        detail: {
          ar: "إضافة حساب لمجموعة مديري نطاق بلا نافذة تغيير تصل محلل مناوبة بسياق حدث وحقول منفذ.",
          en: "Account added to Domain Admins with no change window reaches the shift analyst with event context and executor fields.",
        },
        examples: ["4728", "03:12"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "كتيب تشغيل (Playbook)", en: "Playbook" },
        role: {
          ar: "خطوات مكتوبة بعقل بارد",
          en: "Steps written with cool mind",
        },
        detail: {
          ar: "صفحة واحدة بمعنى تنبيه وأسئلة تحقق وبحث جاهز ومعايير تصعيد رقمية وسلطة احتواء وتوثيق.",
          en: "One page with alert meaning, verification questions, ready searches, numeric escalation criteria, containment authority, documentation.",
        },
        examples: ["1 page", "criteria"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "خمسة أسئلة (Five Questions)", en: "Five questions" },
        role: {
          ar: "سلامة وفاعل ومحيط وأثر",
          en: "Soundness, actor, surroundings, impact",
        },
        detail: {
          ar: "بيانات سليمة، فاعل حساب عادي، لا تفسير بريء، محيط مريب، أثر صلاحية كاملة إن صح.",
          en: "Data sound, actor ordinary account, no benign explanation, suspicious surroundings, full-privilege impact if true.",
        },
        examples: ["sev 5", "cer 4"],
        hue: 190,
      },
      {
        id: "node-4",
        label: { ar: "تصعيد (Escalation)", en: "Escalation" },
        role: {
          ar: "حزمة سياق وطلب قرار",
          en: "Context package, decision request",
        },
        detail: {
          ar: "تصعيد فوري لمستوى ثانٍ وقيادة حادث بأدلة وأسئلة مجابة ومجهولات وطلب قرار احتواء محدد.",
          en: "Immediate escalation to Tier 2 and incident lead with evidence, answered questions, unknowns, and specific containment decision request.",
        },
        examples: ["Tier 2", "IR lead"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "توثيق وتسليم (Document)", en: "Document and hand over" },
        role: { ar: "قصة قرار وخيوط حية", en: "Decision story, live threads" },
        detail: {
          ar: "توثيق رأيت وتحققت وقررت وخطوة تالية بمالك ووقت، وتسليم مناوبة يحفظ سياقًا مفتوحًا.",
          en: "Document saw, verified, decided, next step with owner and time; shift handover preserves open context.",
        },
        examples: ["owner", "next step"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تنبيه عالٍ (High Alert)", en: "1 · High alert" },
        body: {
          ar: "إضافة حساب لمجموعة مديري نطاق بلا نافذة تغيير تصل محلل مناوبة بسياق حدث وحقول منفذ.",
          en: "Account added to Domain Admins with no change window reaches the shift analyst with event context and executor fields.",
        },
        nodeIndex: 0,
        payload: "4728",
      },
      {
        title: { ar: "2 · كتيب تشغيل (Playbook)", en: "2 · Playbook" },
        body: {
          ar: "صفحة واحدة بمعنى تنبيه وأسئلة تحقق وبحث جاهز ومعايير تصعيد رقمية وسلطة احتواء وتوثيق.",
          en: "One page with alert meaning, verification questions, ready searches, numeric escalation criteria, containment authority, documentation.",
        },
        nodeIndex: 1,
        payload: "1 page",
      },
      {
        title: {
          ar: "3 · خمسة أسئلة (Five Questions)",
          en: "3 · Five questions",
        },
        body: {
          ar: "بيانات سليمة، فاعل حساب عادي، لا تفسير بريء، محيط مريب، أثر صلاحية كاملة إن صح.",
          en: "Data sound, actor ordinary account, no benign explanation, suspicious surroundings, full-privilege impact if true.",
        },
        nodeIndex: 2,
        payload: "sev 5",
      },
      {
        title: { ar: "4 · تصعيد (Escalation)", en: "4 · Escalation" },
        body: {
          ar: "تصعيد فوري لمستوى ثانٍ وقيادة حادث بأدلة وأسئلة مجابة ومجهولات وطلب قرار احتواء محدد.",
          en: "Immediate escalation to Tier 2 and incident lead with evidence, answered questions, unknowns, and specific containment decision request.",
        },
        nodeIndex: 3,
        payload: "Tier 2",
      },
      {
        title: {
          ar: "5 · توثيق وتسليم (Document)",
          en: "5 · Document and hand over",
        },
        body: {
          ar: "توثيق رأيت وتحققت وقررت وخطوة تالية بمالك ووقت، وتسليم مناوبة يحفظ سياقًا مفتوحًا.",
          en: "Document saw, verified, decided, next step with owner and time; shift handover preserves open context.",
        },
        nodeIndex: 4,
        payload: "owner",
      },
    ],
  },
  "blue-team-detection/capstone-detection-pack-coverage-map": {
    title: {
      ar: "محاكاة: سيناريو تخرج متدرج (Capstone Scenario Simulation)",
      en: "Simulation: graduated capstone scenario",
    },
    intro: {
      ar: "قصة مهاجم ثماني خطوات في مختبر معزول: دخول وتنفيذ وثبات وصلاحية واتصال دوري وتسريب تجريبي، وجدول حكم لكل خطوة.",
      en: "An eight-step attacker story in an isolated lab: access, execution, persistence, privilege, periodic connection, sample exfiltration, with a verdict table per step.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "دخول (Access)", en: "Access" },
        role: { ar: "تخمين ثم نجاح تجريبي", en: "Guessing then test success" },
        detail: {
          ar: "محاولات فاشلة بحساب مخترع ثم نجاح، وقاعدة هوية تنبّه بزمن اكتشاف موقوت وموثق.",
          en: "Failed attempts with an invented account then success; identity rule alerts with timed documented detection.",
        },
        examples: ["T1110", "alert 4m"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تنفيذ وثبات (Execute/Persist)",
          en: "Execute and persist",
        },
        role: { ar: "PowerShell ومفتاح تشغيل", en: "PowerShell and Run key" },
        detail: {
          ar: "أمر مرمّز بريء ومفتاح تشغيل تجريبي؛ كشف تنفيذ ينجح وفجوة ثبات تظهر أولوية إصلاح مبكرة.",
          en: "Benign encoded command and test Run key; execution detection passes and a persistence gap appears as early fix priority.",
        },
        examples: ["T1059.001", "T1547.001"],
        hue: 215,
      },
      {
        id: "node-3",
        label: { ar: "صلاحية (Privilege)", en: "Privilege" },
        role: { ar: "حساب مدير تجريبي", en: "Test admin account" },
        detail: {
          ar: "إنشاء حساب مدير تجريبي خارج دوام ينبّه عاليًا بسياق منفذ وحقول كاملة وتصعيد موثق.",
          en: "Off-hours test admin creation alerts high with executor context, complete fields, and documented escalation.",
        },
        examples: ["T1136", "high"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "اتصال وتسريب (C2/Exfil)",
          en: "Connection and exfiltration",
        },
        role: {
          ar: "دورية وحجم لخادم مختبر",
          en: "Periodicity and volume to lab server",
        },
        detail: {
          ar: "اتصال دوري وحجم صادر تجريبي لخادم مختبر داخلي فقط، ونمطا شبكة يقيّمان بجدول حكم.",
          en: "Periodic connection and sample outbound volume to an internal lab server only; both network patterns judged in the table.",
        },
        examples: ["T1071", "T1048"],
        hue: 160,
      },
      {
        id: "node-5",
        label: { ar: "خريطة وروبرك (Map/Rubric)", en: "Map and rubric" },
        role: { ar: "تغطية مختبَرة وحدود", en: "Tested coverage and limits" },
        detail: {
          ar: "خريطة ثلاثية الدرجات وروبرك مئة نقطة بدليل لكل نقطة وفجوات بمالك وموعد إعادة اختبار.",
          en: "Three-grade map and 100-point rubric with evidence per point and gaps with owner and retest date.",
        },
        examples: ["15 techniques", "100 pts"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · دخول (Access)", en: "1 · Access" },
        body: {
          ar: "محاولات فاشلة بحساب مخترع ثم نجاح، وقاعدة هوية تنبّه بزمن اكتشاف موقوت وموثق.",
          en: "Failed attempts with an invented account then success; identity rule alerts with timed documented detection.",
        },
        nodeIndex: 0,
        payload: "T1110",
      },
      {
        title: {
          ar: "2 · تنفيذ وثبات (Execute/Persist)",
          en: "2 · Execute and persist",
        },
        body: {
          ar: "أمر مرمّز بريء ومفتاح تشغيل تجريبي؛ كشف تنفيذ ينجح وفجوة ثبات تظهر أولوية إصلاح مبكرة.",
          en: "Benign encoded command and test Run key; execution detection passes and a persistence gap appears as early fix priority.",
        },
        nodeIndex: 1,
        payload: "T1059.001",
      },
      {
        title: { ar: "3 · صلاحية (Privilege)", en: "3 · Privilege" },
        body: {
          ar: "إنشاء حساب مدير تجريبي خارج دوام ينبّه عاليًا بسياق منفذ وحقول كاملة وتصعيد موثق.",
          en: "Off-hours test admin creation alerts high with executor context, complete fields, and documented escalation.",
        },
        nodeIndex: 2,
        payload: "T1136",
      },
      {
        title: {
          ar: "4 · اتصال وتسريب (C2/Exfil)",
          en: "4 · Connection and exfiltration",
        },
        body: {
          ar: "اتصال دوري وحجم صادر تجريبي لخادم مختبر داخلي فقط، ونمطا شبكة يقيّمان بجدول حكم.",
          en: "Periodic connection and sample outbound volume to an internal lab server only; both network patterns judged in the table.",
        },
        nodeIndex: 3,
        payload: "T1071",
      },
      {
        title: {
          ar: "5 · خريطة وروبرك (Map/Rubric)",
          en: "5 · Map and rubric",
        },
        body: {
          ar: "خريطة ثلاثية الدرجات وروبرك مئة نقطة بدليل لكل نقطة وفجوات بمالك وموعد إعادة اختبار.",
          en: "Three-grade map and 100-point rubric with evidence per point and gaps with owner and retest date.",
        },
        nodeIndex: 4,
        payload: "15 techniques",
      },
    ],
  },
};
