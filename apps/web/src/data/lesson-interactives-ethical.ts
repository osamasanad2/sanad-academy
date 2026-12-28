import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for the Ethical Security Labs course, one per lesson. */
export const ethicalSecurityLabsInteractives: Record<
  string,
  LessonInteractive
> = {
  "ethical-security-labs/ethics-authorization-scope": {
    title: {
      ar: "محاكاة بوابة التفويض (Authorization Gate Simulation)",
      en: "Authorization gate simulation",
    },
    intro: {
      ar: "مرّر أهدافًا مقترحة عبر بوابة التفويض: انقر كل عنصر لترى حكمه، ثم شغّل الرحلة لترى كيف يوقف النطاق المكتوب أي نشاط خارج الإذن قبل أن يبدأ.",
      en: "Pass proposed targets through the authorization gate: click each element for its verdict, then play the journey to see how written scope stops any out-of-permission activity before it starts.",
    },
    layout: "flow",
    nodes: [
      {
        id: "scope",
        label: {
          ar: "النطاق المكتوب (Written Scope)",
          en: "Written Scope",
        },
        role: {
          ar: "قواعد الاشتباك الحاكمة",
          en: "Governing rules of engagement",
        },
        detail: {
          ar: "وثيقة تحدد الأهداف المسموحة بالاسم والعنوان والمحظورات والوقت وخطة الإيقاف. كل نشاط يقاس عليها قبل تنفيذه.",
          en: "A document defining allowed targets by name and address, prohibitions, timing, and stop plan. Every activity is measured against it before execution.",
        },
        examples: ["Rules of Engagement", "In Scope", "Out of Scope"],
        hue: 265,
      },
      {
        id: "lab",
        label: {
          ar: "هدف المختبر (Lab Target)",
          en: "Lab Target",
        },
        role: {
          ar: "داخل النطاق",
          en: "In scope",
        },
        detail: {
          ar: "جهاز افتراضي أنشأته على شبكة معزولة ببيانات وهمية وحسابات اختبار. اختباره مشروع لأنك تملكه وتسيطر على عزله.",
          en: "A VM you created on an isolated network with synthetic data and test accounts. Testing it is legitimate because you own it and control its isolation.",
        },
        examples: ["lab-web-01", "192.168.56.10"],
        hue: 160,
      },
      {
        id: "neighbor",
        label: {
          ar: "نظام مجاور مكتشف (Discovered Neighbor)",
          en: "Discovered Neighbor",
        },
        role: {
          ar: "خارج النطاق",
          en: "Out of scope",
        },
        detail: {
          ar: "ظهر أثناء فحص مختبرك لكنه غير مدرج في قواعد الاشتباك. الاكتشاف لا يمنح حق اللمس؛ تسجله وتتحقق من عزلك.",
          en: "It appeared while scanning your lab but is not in the rules of engagement. Discovery grants no right to touch; record it and verify your isolation.",
        },
        examples: ["Unknown host", "Stop & verify"],
        hue: 20,
      },
      {
        id: "real",
        label: {
          ar: "موقع حقيقي بلا إذن (Real Site, No Permission)",
          en: "Real Site, No Permission",
        },
        role: {
          ar: "خارج النطاق مطلقًا",
          en: "Absolutely out of scope",
        },
        detail: {
          ar: "مهما بدت ثغرته واضحة، لا إذن مكتوب يعني لا استكشاف. الطريق الوحيد توقف وإفصاح مسؤول بقناة رسمية.",
          en: "However obvious its flaw, no written permission means no exploration. The only path is stopping and responsible disclosure via an official channel.",
        },
        examples: ["Responsible Disclosure"],
        hue: 0,
      },
      {
        id: "stop",
        label: {
          ar: "خطة الإيقاف (Stop Plan)",
          en: "Stop Plan",
        },
        role: {
          ar: "احتواء فوري عند التسرب",
          en: "Immediate leak containment",
        },
        detail: {
          ar: "فصل الشبكة الافتراضية وإيقاف الأهداف ونسخ السجلات ثم تحليل السبب. خطة مجربة قبل الحاجة تختصر الاحتواء لثوانٍ.",
          en: "Disconnect the virtual network, halt targets, copy logs, then analyze cause. A rehearsed plan cuts containment to seconds.",
        },
        examples: ["Disconnect", "Copy logs"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هدف مقترح يصل البوابة",
          en: "1 · A proposed target reaches the gate",
        },
        body: {
          ar: "قبل أي نشاط يعرض الهدف على قواعد الاشتباك المكتوبة لا على النية أو الفضول.",
          en: "Before any activity the target is checked against written rules of engagement, not intent or curiosity.",
        },
        nodeIndex: 0,
        payload: "target?",
      },
      {
        title: {
          ar: "2 · هدف مختبر مدرج يمر",
          en: "2 · A listed lab target passes",
        },
        body: {
          ar: "الجهاز الافتراضي المدرج بالاسم والعنوان داخل النطاق فيسمح بالنشاط الموثق.",
          en: "The VM listed by name and address is in scope, so documented activity proceeds.",
        },
        nodeIndex: 1,
        payload: "IN SCOPE ✓",
      },
      {
        title: {
          ar: "3 · مجاور مكتشف يُوقف",
          en: "3 · A discovered neighbor is stopped",
        },
        body: {
          ar: "غير المدرج خارج افتراضيًا؛ تتوقف وتتحقق من العزل دون لمسه.",
          en: "Unlisted means out by default; you stop and verify isolation without touching it.",
        },
        nodeIndex: 2,
        payload: "STOP",
      },
      {
        title: {
          ar: "4 · موقع حقيقي يقود للإفصاح",
          en: "4 · A real site leads to disclosure",
        },
        body: {
          ar: "بلا إذن لا استكشاف؛ حد أدنى موثق وإبلاغ رسمي ومهلة إصلاح معقولة.",
          en: "Without permission no exploration; documented minimum, official report, reasonable fix time.",
        },
        nodeIndex: 3,
        payload: "disclose",
      },
    ],
  },
  "ethical-security-labs/lab-architecture-isolation": {
    title: {
      ar: "محاكاة شبكة المختبر المعزولة (Isolated Lab Network Simulation)",
      en: "Isolated lab network simulation",
    },
    intro: {
      ar: "استكشف أدوار أجهزة المختبر على شبكة مضيف فقط بلا بوابة، وشغّل اختبار العزل: اختبارات سلبية يجب أن تفشل وإيجابي يجب أن ينجح.",
      en: "Explore lab machine roles on a host-only network with no gateway, and play the isolation test: negative tests that must fail and a positive that must succeed.",
    },
    layout: "topology",
    nodes: [
      {
        id: "attacker",
        label: {
          ar: "جهاز الاختبار (Testing Machine)",
          en: "Testing Machine",
        },
        role: {
          ar: "أدوات وسجلات",
          en: "Tools and logs",
        },
        detail: {
          ar: "بيئة مخصصة بأدواتك وملاحظاتك، تخرج للتحديث عبر NAT مؤقت فقط ثم تغلق. لا أسرار شخصية هنا.",
          en: "A dedicated environment with your tools and notes, going online only via temporary NAT for updates then closing. No personal secrets here.",
        },
        examples: ["192.168.56.5", "Tools"],
        hue: 265,
      },
      {
        id: "web",
        label: {
          ar: "هدف ويب ضعيف (Weak Web Target)",
          en: "Weak Web Target",
        },
        role: {
          ar: "مضيف فقط دائمًا",
          en: "Host-only always",
        },
        detail: {
          ar: "تطبيق ضعيف عمدًا على الشبكة المعزولة بلا بوابة إنترنت وبلا جسر لشبكة المنزل أبدًا.",
          en: "A deliberately weak app on the isolated network, never with an internet gateway or home-network bridge.",
        },
        examples: ["192.168.56.10", "Host-Only"],
        hue: 20,
      },
      {
        id: "db",
        label: {
          ar: "هدف قاعدة بيانات (Database Target)",
          en: "Database Target",
        },
        role: {
          ar: "بيانات وهمية فقط",
          en: "Synthetic data only",
        },
        detail: {
          ar: "قاعدة اختبار ببيانات مولدة وحسابات وهمية، تعاد من لقطة نظيفة بعد كل جلسة مدمرة.",
          en: "A test database with generated data and synthetic accounts, restored from a clean snapshot after destructive sessions.",
        },
        examples: ["192.168.56.11", "Snapshot"],
        hue: 200,
      },
      {
        id: "monitor",
        label: {
          ar: "جهاز المراقبة (Monitoring Machine)",
          en: "Monitoring Machine",
        },
        role: {
          ar: "سجلات وحركة",
          en: "Logs and traffic",
        },
        detail: {
          ar: "يجمع سجلات المختبر وحركة شبكته الداخلية لترى الدفاع بعين زرقاء دون أي خروج للإنترنت.",
          en: "Collects lab logs and internal traffic so you see defense with blue eyes, with no internet egress.",
        },
        examples: ["192.168.56.20", "Logs"],
        hue: 160,
      },
      {
        id: "host",
        label: {
          ar: "المضيف والأدلة (Host & Evidence)",
          en: "Host & Evidence",
        },
        role: {
          ar: "خارج الأهداف",
          en: "Outside targets",
        },
        detail: {
          ar: "مجلد أدلة على المضيف ينجو من إعادة بناء الأهداف، وقنوات مشاركة مضبوطة تفتح عند الحاجة فقط.",
          en: "An evidence folder on the host surviving target rebuilds, with controlled sharing channels opened only when needed.",
        },
        examples: ["Evidence/", "Snapshots"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اختبار سلبي: الإنترنت",
          en: "1 · Negative test: internet",
        },
        body: {
          ar: "من داخل الهدف محاولة وصول لعنوان عام يجب أن تفشل؛ نجاحها يعني عزلا مكسورا يوقف الجلسة.",
          en: "From inside the target, reaching a public address must fail; success means broken isolation stopping the session.",
        },
        nodeIndex: 1,
        payload: "blocked ✓",
      },
      {
        title: {
          ar: "2 · اختبار سلبي: شبكة المنزل",
          en: "2 · Negative test: home network",
        },
        body: {
          ar: "الوصول لموجه المنزل أو أجهزته يجب أن يفشل؛ الهدف الضعيف ليس جارا لعائلتك.",
          en: "Reaching the home router or its devices must fail; the weak target is no neighbor to your family.",
        },
        nodeIndex: 2,
        payload: "blocked ✓",
      },
      {
        title: {
          ar: "3 · اختبار إيجابي: رفيق المختبر",
          en: "3 · Positive test: lab peer",
        },
        body: {
          ar: "الوصول لجهاز الاختبار داخل الشبكة المعزولة يجب أن ينجح؛ العزل لا يعني شبكة ميتة.",
          en: "Reaching the testing machine inside the isolated network must succeed; isolation does not mean a dead network.",
        },
        nodeIndex: 0,
        payload: "reachable ✓",
      },
      {
        title: {
          ar: "4 · توثيق الحكم",
          en: "4 · Document the verdict",
        },
        body: {
          ar: "نتائج مؤرخة في سجل المختبر تعاد بعد كل تغيير شبكي أو تحديث افتراضية.",
          en: "Dated results in the lab log, repeated after every network change or hypervisor update.",
        },
        nodeIndex: 4,
        payload: "SOUND",
      },
    ],
  },
  "ethical-security-labs/vulnerable-targets-local": {
    title: {
      ar: "محاكاة دورة حياة هدف تدريبي (Training Target Lifecycle Simulation)",
      en: "Training target lifecycle simulation",
    },
    intro: {
      ar: "تتبع هدفًا ضعيفًا عمدًا من اختيار مصدره الرسمي وتشغيله محليًا معزولًا إلى إعادة بنائه نظيفًا وإغلاق جلسته موثقًا.",
      en: "Trace a deliberately weak target from choosing its official source and running it locally isolated to clean rebuild and documented session closing.",
    },
    layout: "flow",
    nodes: [
      {
        id: "source",
        label: {
          ar: "المصدر الرسمي (Official Source)",
          en: "Official Source",
        },
        role: {
          ar: "إصدار مسجل",
          en: "Recorded version",
        },
        detail: {
          ar: "صفحة المشروع الأصلية ووسم إصدار موثق في مخزون المختبر؛ مصدر مجهول قد يخترق جهازك أنت.",
          en: "The original project page and a version tag recorded in lab inventory; an unknown source may compromise your own machine.",
        },
        examples: ["Juice Shop", "WebGoat", "DVWA"],
        hue: 265,
      },
      {
        id: "bind",
        label: {
          ar: "ربط محلي فقط (Local Binding)",
          en: "Local Binding",
        },
        role: {
          ar: "127.0.0.1",
          en: "127.0.0.1",
        },
        detail: {
          ar: "الخدمة تستمع على العنوان المحلي أو شبكة المختبر فقط، لا كل الواجهات ولا شبكة المنزل أبدًا.",
          en: "The service listens on the local address or lab network only, never all interfaces or the home network.",
        },
        examples: ["127.0.0.1:3000"],
        hue: 20,
      },
      {
        id: "session",
        label: {
          ar: "جلسة موثقة (Documented Session)",
          en: "Documented Session",
        },
        role: {
          ar: "بيانات وهمية وحسابات اختبار",
          en: "Synthetic data and test accounts",
        },
        detail: {
          ar: "تمارين على حسابات وهمية بملاحظات دفاعية: ثغرة وشرط وأثر وإصلاح وتحقق.",
          en: "Exercises on synthetic accounts with defensive notes: flaw, precondition, impact, fix, verification.",
        },
        examples: ["Synthetic data"],
        hue: 160,
      },
      {
        id: "rebuild",
        label: {
          ar: "إعادة بناء نظيف (Clean Rebuild)",
          en: "Clean Rebuild",
        },
        role: {
          ar: "حالة معروفة كل جلسة",
          en: "Known state every session",
        },
        detail: {
          ar: "إيقاف الهدف وإعادة بنائه أو العودة للقطة، والتحقق أن لا خدمة ضعيفة تستمع بين الجلسات.",
          en: "Stop the target, rebuild or revert snapshot, and verify no weak service listens between sessions.",
        },
        examples: ["Compose down", "Snapshot"],
        hue: 200,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اختيار وتحقق مصدر",
          en: "1 · Choose and verify source",
        },
        body: {
          ar: "هدف رسمي المصدر بإصدار مسجل قبل أول تشغيل.",
          en: "An official-source target with recorded version before first run.",
        },
        nodeIndex: 0,
        payload: "official ✓",
      },
      {
        title: {
          ar: "2 · تشغيل محلي معزول",
          en: "2 · Run locally isolated",
        },
        body: {
          ar: "ربط محلي وشبكة داخلية بلا خروج وبلا امتيازات موسعة.",
          en: "Local binding, internal network with no egress, no expanded privileges.",
        },
        nodeIndex: 1,
        payload: "127.0.0.1",
      },
      {
        title: {
          ar: "3 · جلسة بملاحظة دفاعية",
          en: "3 · Session with defensive note",
        },
        body: {
          ar: "كل تحد ينتهي بإصلاح وتحقق مكتوبين فور النجاح.",
          en: "Every challenge ends with fix and verification written immediately on success.",
        },
        nodeIndex: 2,
        payload: "note ✓",
      },
      {
        title: {
          ar: "4 · إغلاق وإعادة بناء",
          en: "4 · Close and rebuild",
        },
        body: {
          ar: "إيقاف موثق وتحقق من لا مستمع ضعيف قبل الجلسة التالية.",
          en: "Documented stop and verification of no weak listener before the next session.",
        },
        nodeIndex: 3,
        payload: "closed ✓",
      },
    ],
  },
  "ethical-security-labs/testing-methodology-evidence": {
    title: {
      ar: "محاكاة مراحل منهجية الاختبار (Testing Methodology Simulation)",
      en: "Testing methodology simulation",
    },
    intro: {
      ar: "امشِ بجلستك عبر المراحل الخمس من النطاق إلى إعادة الاختبار، وانقر كل مرحلة لترى ما تفعله وما لا تفعله فيها.",
      en: "Walk your session through the five phases from scope to retest, clicking each phase to see what you do and do not do in it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "scope",
        label: {
          ar: "النطاق (Scope)",
          en: "Scope",
        },
        role: {
          ar: "إذن وحدود مكتوبة",
          en: "Written permission and limits",
        },
        detail: {
          ar: "مراجعة قواعد الاشتباك قبل البدء؛ لا نشاط قبل تأكد الإذن والحدود وخطة الإيقاف.",
          en: "Review rules of engagement before starting; no activity before confirming permission, limits, and stop plan.",
        },
        examples: ["PTES", "WSTG"],
        hue: 265,
      },
      {
        id: "recon",
        label: {
          ar: "الاستطلاع (Reconnaissance)",
          en: "Reconnaissance",
        },
        role: {
          ar: "خريطة قبل لمس",
          en: "Map before touching",
        },
        detail: {
          ar: "خدمات ووظائف وأدوار وحدود ثقة ترسم قبل تجربة أي ثغرة، بحسابات اختبار متعددة الأدوار.",
          en: "Services, functions, roles, and trust boundaries mapped before trying any flaw, with multi-role test accounts.",
        },
        examples: ["Map", "Roles"],
        hue: 200,
      },
      {
        id: "analysis",
        label: {
          ar: "التحليل (Analysis)",
          en: "Analysis",
        },
        role: {
          ar: "فرضيات مرتبة بالأثر",
          en: "Impact-ranked hypotheses",
        },
        detail: {
          ar: "نقاط قرار على الخريطة تولد فرضيات بشرط إثبات ونفي وحد توقف مكتوبين مسبقًا.",
          en: "Decision points on the map generate hypotheses with prove, refute, and stop conditions written in advance.",
        },
        examples: ["Hypotheses"],
        hue: 160,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق الآمن (Safe Verification)",
          en: "Safe Verification",
        },
        role: {
          ar: "أقل خطوة كافية",
          en: "Smallest sufficient step",
        },
        detail: {
          ar: "إثبات وجود الثغرة بأصغر خطوة ثم التوقف؛ لا استغلال موسع ولا بيانات أشخاص.",
          en: "Prove the flaw exists with the smallest step then stop; no broad exploitation, no people's data.",
        },
        examples: ["Minimal proof"],
        hue: 20,
      },
      {
        id: "report",
        label: {
          ar: "التوثيق وإعادة الاختبار (Report & Retest)",
          en: "Report & Retest",
        },
        role: {
          ar: "دليل قابل لإعادة الإنتاج",
          en: "Reproducible evidence",
        },
        detail: {
          ar: "خطوات وطلبات ولقطات نظيفة تغذي تقريرًا وإعادة اختبار بعد الإصلاح بنفس الخطوات.",
          en: "Steps, requests, and clean screenshots feeding a report and post-fix retest with identical steps.",
        },
        examples: ["Evidence", "Retest"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نطاق يراجع أولًا",
          en: "1 · Scope reviewed first",
        },
        body: {
          ar: "خمس دقائق مراجعة إذن تحمي جلسة كاملة من تجاوز حدود.",
          en: "Five minutes reviewing permission protects a whole session from boundary crossing.",
        },
        nodeIndex: 0,
        payload: "scope ✓",
      },
      {
        title: {
          ar: "2 · خريطة استطلاع",
          en: "2 · Reconnaissance map",
        },
        body: {
          ar: "تصفح كالمستخدم بأدوار مختلفة ورسم حدود ثقة قبل أي تجربة.",
          en: "Browse as users of different roles and draw trust boundaries before any experiment.",
        },
        nodeIndex: 1,
        payload: "map",
      },
      {
        title: {
          ar: "3 · فرضية تحسم بأقل إثبات",
          en: "3 · Hypothesis decided minimally",
        },
        body: {
          ar: "خطوة واحدة تثبت أو تنفي، وتوقف عند الإثبات موثقًا.",
          en: "One step proves or refutes, stopping at proof documented.",
        },
        nodeIndex: 3,
        payload: "proven",
      },
      {
        title: {
          ar: "4 · تقرير يعاد اختباره",
          en: "4 · Report that gets retested",
        },
        body: {
          ar: "نفس الخطوات بعد الإصلاح تثبت إغلاق الباب لا افتراضه.",
          en: "Identical steps after the fix prove the door closed, not assumed.",
        },
        nodeIndex: 4,
        payload: "retest ✓",
      },
    ],
  },
  "ethical-security-labs/tooling-workstation": {
    title: {
      ar: "محاكاة بوابة مصادر الأدوات (Tool Source Gate Simulation)",
      en: "Tool source gate simulation",
    },
    intro: {
      ar: "مرّر أدوات مقترحة عبر بوابة المصدر والتحقق، واستكشف تصنيف أدواتك الأساسية بوظائفها وحدود استخدامها داخل النطاق.",
      en: "Pass proposed tools through the source and verification gate, and explore classifying core tools by function and in-scope usage limits.",
    },
    layout: "flow",
    nodes: [
      {
        id: "official",
        label: {
          ar: "مصدر رسمي (Official Source)",
          en: "Official Source",
        },
        role: {
          ar: "مستودع توزيعة أو موقع مشروع",
          en: "Distribution repo or project site",
        },
        detail: {
          ar: "حزم موقعة أو بصمة منشورة تتحقق منها قبل التشغيل؛ أساس بيئة اختبار نظيفة.",
          en: "Signed packages or a published checksum you verify before running; the basis of a clean testing environment.",
        },
        examples: ["Checksum", "Signature"],
        hue: 160,
      },
      {
        id: "unknown",
        label: {
          ar: "حزمة مجهولة (Unknown Bundle)",
          en: "Unknown Bundle",
        },
        role: {
          ar: "مرفوضة مطلقًا",
          en: "Absolutely rejected",
        },
        detail: {
          ar: "أدوات مجمعة أو مفعلة من منتديات قد تخترق مشغلها؛ العزل لا يبرر برمجيات مجهولة صاحبها.",
          en: "Bundled or cracked tools from forums may compromise their operator; isolation does not justify unknown-owner software.",
        },
        examples: ["REJECT"],
        hue: 0,
      },
      {
        id: "inventory",
        label: {
          ar: "أدوات جرد (Inventory Tools)",
          en: "Inventory Tools",
        },
        role: {
          ar: "شبكة وخدمات",
          en: "Network and services",
        },
        detail: {
          ar: "Nmap لجرد خدمات مختبرك بضبط نطاق ومعدل معتدل ومخرجات محفوظة في الأدلة.",
          en: "Nmap to inventory lab services with scope settings, moderate rate, and output saved to evidence.",
        },
        examples: ["Nmap"],
        hue: 265,
      },
      {
        id: "web",
        label: {
          ar: "أدوات ويب وحركة (Web & Traffic Tools)",
          en: "Web & Traffic Tools",
        },
        role: {
          ar: "وكيل والتقاط",
          en: "Proxy and capture",
        },
        detail: {
          ar: "ZAP أو Burp لطلبات هدفك المحلي وWireshark لحركة واجهة مختبرك فقط.",
          en: "ZAP or Burp for your local target's requests and Wireshark for your lab interface traffic only.",
        },
        examples: ["ZAP", "Wireshark"],
        hue: 200,
      },
      {
        id: "log",
        label: {
          ar: "سجل أدوات (Tool Log)",
          en: "Tool Log",
        },
        role: {
          ar: "مصدر وإصدار وحد استخدام",
          en: "Source, version, usage limit",
        },
        detail: {
          ar: "توثيق يربط كل أداة بغرضها وحدودها وإصدارها قبل جلسات مهمة لقابلية إعادة إنتاج.",
          en: "Documentation tying each tool to purpose, limits, and version before important sessions for reproducibility.",
        },
        examples: ["Versions"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أداة تقترح",
          en: "1 · A tool is proposed",
        },
        body: {
          ar: "قبل التثبيت سؤال المصدر: رسمي موثق أم مجهول؟",
          en: "Before installing, the source question: documented official or unknown?",
        },
        nodeIndex: 0,
        payload: "source?",
      },
      {
        title: {
          ar: "2 · مجهولة ترفض",
          en: "2 · Unknown rejected",
        },
        body: {
          ar: "حزمة منتدى ترفض مهما بدت احترافية؛ قد تكون هي الخطر.",
          en: "A forum bundle is rejected however professional it looks; it may itself be the danger.",
        },
        nodeIndex: 1,
        payload: "REJECT",
      },
      {
        title: {
          ar: "3 · رسمية تتحقق وتسجل",
          en: "3 · Official verified and logged",
        },
        body: {
          ar: "بصمة أو توقيع ثم سجل أدوات بمصدر وإصدار وحد استخدام.",
          en: "Checksum or signature, then a tool log with source, version, and usage limit.",
        },
        nodeIndex: 4,
        payload: "logged ✓",
      },
      {
        title: {
          ar: "4 · استخدام داخل النطاق",
          en: "4 · Use inside scope",
        },
        body: {
          ar: "ضبط نطاق الأداة بهدفك المصرح قبل تشغيلها دائمًا.",
          en: "Set the tool's scope to your authorized target before running, always.",
        },
        nodeIndex: 2,
        payload: "lab only",
      },
    ],
  },
  "ethical-security-labs/traffic-observation-proxy": {
    title: {
      ar: "محاكاة رحلة طلب عبر الوكيل (Proxy Request Journey Simulation)",
      en: "Proxy request journey simulation",
    },
    intro: {
      ar: "تتبع طلبك من متصفح الاختبار عبر وكيل اعتراض مضبوط النطاق إلى هدفك المحلي وسجل خادمه، ولاحظ ما يكشفه النص الصريح وما يحميه TLS.",
      en: "Trace your request from test browser through a scope-configured intercepting proxy to your local target and its server log, noting what plaintext reveals and TLS protects.",
    },
    layout: "flow",
    nodes: [
      {
        id: "browser",
        label: {
          ar: "متصفح الاختبار (Test Browser)",
          en: "Test Browser",
        },
        role: {
          ar: "طلبك أنت فقط",
          en: "Your request only",
        },
        detail: {
          ar: "متصفح جهاز الاختبار يرسل طلبًا عاديًا نحو هدفك المحلي بحساب اختبار وهمي.",
          en: "The testing machine's browser sends an ordinary request to your local target with a synthetic test account.",
        },
        examples: ["GET /notes/12"],
        hue: 265,
      },
      {
        id: "proxy",
        label: {
          ar: "وكيل الاعتراض (Intercepting Proxy)",
          en: "Intercepting Proxy",
        },
        role: {
          ar: "قراءة وتعديل مضبوط النطاق",
          en: "Scope-configured reading and modification",
        },
        detail: {
          ar: "يقف بموافقتك بين متصفحك وهدفك، يقرأ الطلب ويتيح تعديل متغير واحد لاختبار حد ثقة.",
          en: "Stands with your consent between browser and target, reading the request and allowing one-variable modification to test a trust boundary.",
        },
        examples: ["ZAP", "Burp"],
        hue: 200,
      },
      {
        id: "capture",
        label: {
          ar: "التقاط الشبكة (Packet Capture)",
          en: "Packet Capture",
        },
        role: {
          ar: "ما سافر فعلًا",
          en: "What actually traveled",
        },
        detail: {
          ar: "على واجهة المختبر ترى عناوين وتوقيتًا وأحجامًا، ومحتوى كاملًا إن كان نصًا صريحًا ومشفرًا مع TLS.",
          en: "On the lab interface you see addresses, timing, sizes, full content if plaintext, encrypted with TLS.",
        },
        examples: ["Wireshark", "tcpdump"],
        hue: 160,
      },
      {
        id: "server",
        label: {
          ar: "خادم الهدف وسجله (Target Server & Log)",
          en: "Target Server & Log",
        },
        role: {
          ar: "ما وصل ومتى وبأي نتيجة",
          en: "What arrived, when, with what result",
        },
        detail: {
          ar: "الخادم يفحص هوية وصلاحية ويرد، وسجله شاهد ثالث يقارن بصورتي الوكيل والالتقاط.",
          en: "The server checks identity and permission and replies; its log is a third witness compared with proxy and capture views.",
        },
        examples: ["200 / 403", "Server log"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب يولد في المتصفح",
          en: "1 · Request born in browser",
        },
        body: {
          ar: "طلب عادي بحساب اختبار نحو هدف محلي داخل النطاق.",
          en: "An ordinary request with a test account to an in-scope local target.",
        },
        nodeIndex: 0,
        payload: "GET /notes/12",
      },
      {
        title: {
          ar: "2 · وكيل يقرأ ويعدل متغيرًا",
          en: "2 · Proxy reads, modifies one variable",
        },
        body: {
          ar: "تغيير معرف كائن واحد فرضية تفويض قابلة للحسم والمقارنة.",
          en: "Changing one object ID is a decidable, comparable authorization hypothesis.",
        },
        nodeIndex: 1,
        payload: "id 12→13",
      },
      {
        title: {
          ar: "3 · شبكة تريك النص أو التشفير",
          en: "3 · Network shows plaintext or encryption",
        },
        body: {
          ar: "HTTP يكشف كل شيء لمراقب الطريق وTLS يحمي المحتوى لا وجود الاتصال.",
          en: "HTTP reveals everything to a path observer; TLS protects content, not connection existence.",
        },
        nodeIndex: 2,
        payload: "TLS",
      },
      {
        title: {
          ar: "4 · خادم يرد وسجل يشهد",
          en: "4 · Server replies, log witnesses",
        },
        body: {
          ar: "رد رفض يعني تفويضًا يعمل ورد قبول بمحتوى غيرك ملاحظة موثقة تتوقف عندها.",
          en: "A rejection means working authorization; acceptance with another's content is a documented finding you stop at.",
        },
        nodeIndex: 3,
        payload: "403 ✓",
      },
    ],
  },
  "ethical-security-labs/network-discovery-inventory": {
    title: {
      ar: "محاكاة جرد شبكة المختبر (Lab Network Inventory Simulation)",
      en: "Lab network inventory simulation",
    },
    intro: {
      ar: "اكتشف أجهزة مختبرك وقارنها بالمخزون الموثق، ثم افحص خدمات هدف واحد وقرر لكل منفذ مفتوح: تبرير وتحصين أو إغلاق.",
      en: "Discover your lab hosts and compare with documented inventory, then scan one target's services and decide per open port: justify and harden, or close.",
    },
    layout: "topology",
    nodes: [
      {
        id: "discovery",
        label: {
          ar: "اكتشاف الأجهزة (Host Discovery)",
          en: "Host Discovery",
        },
        role: {
          ar: "نطاق مختبر فقط",
          en: "Lab range only",
        },
        detail: {
          ar: "مسح خفيف على شبكة المختبر الموثقة يقارن بالمخزون؛ غريب يظهر يوقف الجلسة للتحقق من العزل.",
          en: "Light scan of the documented lab network compared with inventory; a stranger appearing stops the session to verify isolation.",
        },
        examples: ["192.168.56.0/24"],
        hue: 265,
      },
      {
        id: "ports",
        label: {
          ar: "حالات المنافذ (Port States)",
          en: "Port States",
        },
        role: {
          ar: "مفتوح ومغلق ومصفى",
          en: "Open, closed, filtered",
        },
        detail: {
          ar: "مفتوح خدمة تستمع، مغلق جهاز حي بلا مستمع، مصفى جدار يمنع الحسم ويحتاج تحققًا داخليًا.",
          en: "Open is a listening service, closed a live host without listener, filtered a firewall preventing determination needing internal verification.",
        },
        examples: ["Open", "Closed", "Filtered"],
        hue: 200,
      },
      {
        id: "services",
        label: {
          ar: "بصمات الخدمات (Service Fingerprints)",
          en: "Service Fingerprints",
        },
        role: {
          ar: "نوع وإصدار",
          en: "Type and version",
        },
        detail: {
          ar: "بنرات ومحفزات آمنة تحدد خدمة وإصدارها وتربطها بمخاطر معروفة وترقيع مستحق.",
          en: "Banners and safe probes identify service and version, relating them to known risks and due patching.",
        },
        examples: ["-sV"],
        hue: 160,
      },
      {
        id: "surface",
        label: {
          ar: "سطح الهجوم (Attack Surface)",
          en: "Attack Surface",
        },
        role: {
          ar: "قرار لكل باب",
          en: "Decision per door",
        },
        detail: {
          ar: "كل مفتوح يبرر ويحصن أو يقيد بواجهة أو يغلق، وإعادة جرد تثبت التقليص أرقامًا.",
          en: "Every open port is justified and hardened, interface-restricted, or closed; re-inventory proves shrinking in numbers.",
        },
        examples: ["7 → 3 ports"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اكتشاف يقارن بالمخزون",
          en: "1 · Discovery compared with inventory",
        },
        body: {
          ar: "تطابق القائمتين عزل سليم واختلافهما سؤال فوري قبل أي فحص أعمق.",
          en: "Matching lists mean sound isolation; difference means an immediate question before deeper scanning.",
        },
        nodeIndex: 0,
        payload: "match ✓",
      },
      {
        title: {
          ar: "2 · فحص هدف واحد معتدل",
          en: "2 · Moderate scan of one target",
        },
        body: {
          ar: "نطاق مكتوب ومعدل معتدل ومخرجات محفوظة؛ الجرد لا يكسر ما يجرده.",
          en: "Written scope, moderate rate, saved output; inventory must not break what it inventories.",
        },
        nodeIndex: 1,
        payload: "-T3",
      },
      {
        title: {
          ar: "3 · قرار لكل منفذ مفتوح",
          en: "3 · Decision per open port",
        },
        body: {
          ar: "لماذا يوجد ومن يحتاجه وعلى أي واجهة يستمع؟",
          en: "Why does it exist, who needs it, on which interface does it listen?",
        },
        nodeIndex: 3,
        payload: "justify?",
      },
      {
        title: {
          ar: "4 · إعادة جرد تثبت التقليص",
          en: "4 · Re-inventory proves shrinking",
        },
        body: {
          ar: "نفس الأداة والإعدادات بعد الإغلاق؛ اختفاء المنفذ دليل إصلاح.",
          en: "Same tool and settings after closing; the port's disappearance proves the fix.",
        },
        nodeIndex: 3,
        payload: "7→3 ✓",
      },
    ],
  },
  "ethical-security-labs/web-lab-auth-access-control": {
    title: {
      ar: "محاكاة مصفوفة تفويض حسابين (Two-Account Authorization Matrix Simulation)",
      en: "Two-account authorization matrix simulation",
    },
    intro: {
      ar: "قارن ما يراه حسابا اختبار على الكائنات والوظائف نفسها: عرض وتعديل وحذف وإدارة، ولاحظ أين يظهر كسر التحكم بالوصول.",
      en: "Compare what two test accounts see on the same objects and functions: view, edit, delete, admin—and notice where broken access control appears.",
    },
    layout: "flow",
    nodes: [
      {
        id: "authn",
        label: {
          ar: "المصادقة (Authentication)",
          en: "Authentication",
        },
        role: {
          ar: "من أنت؟",
          en: "Who are you?",
        },
        detail: {
          ar: "دخول وجلسة وحد محاولات ورسائل خطأ موحدة لا تكشف وجود الحساب.",
          en: "Login, session, attempt limits, and uniform errors not revealing account existence.",
        },
        examples: ["Login", "Session"],
        hue: 265,
      },
      {
        id: "owner",
        label: {
          ar: "حساب المالك (Owner Account)",
          en: "Owner Account",
        },
        role: {
          ar: "ينشئ كائنًا خاصًا",
          en: "Creates a private object",
        },
        detail: {
          ar: "حساب اختبار أ ينشئ ملاحظة خاصة بمعرف معروف داخل هدفك المحلي.",
          en: "Test account A creates a private note with a known ID inside your local target.",
        },
        examples: ["user-a"],
        hue: 160,
      },
      {
        id: "other",
        label: {
          ar: "حساب آخر (Other Account)",
          en: "Other Account",
        },
        role: {
          ar: "يطلب كائن غيره",
          en: "Requests another's object",
        },
        detail: {
          ar: "حساب اختبار ب يغير المعرف عبر الوكيل؛ رد ناجح بمحتوى أ يعني IDOR مثبتًا تتوقف عنده.",
          en: "Test account B changes the ID via proxy; success with A's content means proven IDOR you stop at.",
        },
        examples: ["user-b", "IDOR"],
        hue: 20,
      },
      {
        id: "admin",
        label: {
          ar: "وظيفة إدارة (Admin Function)",
          en: "Admin Function",
        },
        role: {
          ar: "مسار مخفي من القائمة",
          en: "Route hidden from menu",
        },
        detail: {
          ar: "حساب عادي يطلب مسار إدارة مباشرة؛ تنفيذ ناجح كسر تفويض وظائف مهما أخفت الواجهة.",
          en: "An ordinary account requests an admin route directly; successful execution is broken function authorization however much UI hides.",
        },
        examples: ["/admin"],
        hue: 0,
      },
      {
        id: "fix",
        label: {
          ar: "الإصلاح وإعادة الاختبار (Fix & Retest)",
          en: "Fix & Retest",
        },
        role: {
          ar: "فحص ملكية خادمي",
          en: "Server-side ownership check",
        },
        detail: {
          ar: "تفويض لكل كائن ووظيفة على الخادم واختبارات حسابين آلية، وإعادة خطوات تثبت الرفض.",
          en: "Server-side authorization per object and function plus automated two-account tests, retest proving rejection.",
        },
        examples: ["403 / 404"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مالك ينشئ كائنًا",
          en: "1 · Owner creates an object",
        },
        body: {
          ar: "ملاحظة خاصة بحساب أ ومعرف موثق في ملاحظات الجلسة.",
          en: "A private note by account A with ID documented in session notes.",
        },
        nodeIndex: 1,
        payload: "note 12",
      },
      {
        title: {
          ar: "2 · آخر يغير المعرف",
          en: "2 · Other changes the ID",
        },
        body: {
          ar: "طلب واحد عبر الوكيل يحسم فرضية التفويض كلها.",
          en: "One proxy request decides the whole authorization hypothesis.",
        },
        nodeIndex: 2,
        payload: "id→12",
      },
      {
        title: {
          ar: "3 · وظيفة إدارة تطلب مباشرة",
          en: "3 · Admin function requested directly",
        },
        body: {
          ar: "إخفاء القائمة ليس حارسًا؛ الخادم وحده يقرر الصلاحية.",
          en: "Menu hiding is no guard; the server alone decides permission.",
        },
        nodeIndex: 3,
        payload: "/admin",
      },
      {
        title: {
          ar: "4 · إصلاح يعاد اختباره",
          en: "4 · Fix retested",
        },
        body: {
          ar: "نفس الخطوات بعد فحص الملكية ترد رفضًا موثقًا بجانب القبول القديم.",
          en: "Identical steps after ownership check return documented rejection beside old acceptance.",
        },
        nodeIndex: 4,
        payload: "404 ✓",
      },
    ],
  },
  "ethical-security-labs/input-validation-lab": {
    title: {
      ar: "محاكاة علامة آمنة عبر الحقول (Safe Marker Simulation)",
      en: "Safe marker simulation across fields",
    },
    intro: {
      ar: "ازرع علامة فريدة غير مؤذية في حقول هدفك المحلي وتتبع أين تظهر نصًا خاملًا وأين تفسر كودًا أو تغير استعلامًا.",
      en: "Plant a unique harmless marker in your local target's fields and trace where it appears as inert text and where it is interpreted as code or alters a query.",
    },
    layout: "flow",
    nodes: [
      {
        id: "marker",
        label: {
          ar: "العلامة الآمنة (Safe Marker)",
          en: "Safe Marker",
        },
        role: {
          ar: "قيمة فريدة غير مؤذية",
          en: "Unique harmless value",
        },
        detail: {
          ar: "نص مميز سهل البحث يثبت غياب الفصل دون لمس بيانات أحد أو خطوات استغلال موسعة.",
          en: "Distinctive searchable text proving missing separation without touching anyone's data or broad exploitation steps.",
        },
        examples: ["SANAD-MARKER"],
        hue: 265,
      },
      {
        id: "field",
        label: {
          ar: "حقل إدخال (Input Field)",
          en: "Input Field",
        },
        role: {
          ar: "حد ثقة يعبره مدخل",
          en: "Trust boundary input crosses",
        },
        detail: {
          ar: "كل حقل باب يعبر منه مدخل غير موثوق إلى استعلام أو صفحة أو أمر؛ سؤال الفصل يطرح هنا.",
          en: "Every field is a door untrusted input crosses into query, page, or command; the separation question is asked here.",
        },
        examples: ["Profile", "Search", "Comment"],
        hue: 200,
      },
      {
        id: "query",
        label: {
          ar: "استعلام قاعدة (Database Query)",
          en: "Database Query",
        },
        role: {
          ar: "معاملات مربوطة تفصل",
          en: "Bound parameters separate",
        },
        detail: {
          ar: "استعلام معامل يرسل القيم منفصلة عن البنية فتصبح العلامة قيمة خاملة لا أمرًا.",
          en: "A parameterized query sends values apart from structure, making the marker an inert value, not a command.",
        },
        examples: ["Bound parameter"],
        hue: 160,
      },
      {
        id: "page",
        label: {
          ar: "عرض في صفحة (Page Display)",
          en: "Page Display",
        },
        role: {
          ar: "ترميز سياقي يعطل",
          en: "Contextual encoding neutralizes",
        },
        detail: {
          ar: "ترميز مخرجات بحسب السياق يجعل العلامة نصًا حرفيًا يعرض ولا ينفذ، وCSP طبقة حاصرة.",
          en: "Contextual output encoding makes the marker literal text displayed not executed; CSP is a containing layer.",
        },
        examples: ["Encoding", "CSP"],
        hue: 45,
      },
      {
        id: "retest",
        label: {
          ar: "إعادة اختبار العلامة (Marker Retest)",
          en: "Marker Retest",
        },
        role: {
          ar: "نفس العلامة بعد الإصلاح",
          en: "Same marker after fix",
        },
        detail: {
          ar: "ظهورها نصًا خاملًا أو رفضها بعد الإصلاح دليل إغلاق موثق قبل وبعد.",
          en: "Its appearance as inert text or rejection after the fix is documented before-after closure evidence.",
        },
        examples: ["Inert ✓"],
        hue: 20,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · علامة تزرع في حقل",
          en: "1 · Marker planted in a field",
        },
        body: {
          ar: "حقل واحد كل مرة حتى يعزى كل ظهور لمصدره بوضوح.",
          en: "One field at a time so each appearance is clearly attributable.",
        },
        nodeIndex: 1,
        payload: "marker",
      },
      {
        title: {
          ar: "2 · استعلام يعاملها قيمة",
          en: "2 · Query treats it as value",
        },
        body: {
          ar: "معامل مربوط يجعلها خاملة مهما احتوت من رموز.",
          en: "A bound parameter makes it inert whatever symbols it contains.",
        },
        nodeIndex: 2,
        payload: "0 rows",
      },
      {
        title: {
          ar: "3 · صفحة تعرضها نصًا",
          en: "3 · Page displays it as text",
        },
        body: {
          ar: "ترميز سياقي يمنع تفسيرها عنصرًا منفذًا في متصفح زائر.",
          en: "Contextual encoding prevents interpretation as an executed element in a visitor's browser.",
        },
        nodeIndex: 3,
        payload: "&lt;marker&gt;",
      },
      {
        title: {
          ar: "4 · إعادة اختبار توثق الإغلاق",
          en: "4 · Retest documents closure",
        },
        body: {
          ar: "نفس العلامة ونفس الحقل بعد الإصلاح مقارنة قبل وبعد.",
          en: "Same marker, same field after fix, before-after comparison.",
        },
        nodeIndex: 4,
        payload: "inert ✓",
      },
    ],
  },
  "ethical-security-labs/password-auth-lab": {
    title: {
      ar: "محاكاة دفاع كلمات المرور (Password Defense Simulation)",
      en: "Password defense simulation",
    },
    intro: {
      ar: "تتبع كلمة اختبار وهمية من سياسة إنشاء وتجزئة بملح وبطء إلى حد محاولات وعامل ثانٍ ومفتاح مرور يقاوم التصيد.",
      en: "Trace a synthetic test password from creation policy and salted slow hashing to attempt limits, second factor, and a phishing-resistant passkey.",
    },
    layout: "flow",
    nodes: [
      {
        id: "policy",
        label: {
          ar: "سياسة الإنشاء (Creation Policy)",
          en: "Creation Policy",
        },
        role: {
          ar: "طول وقوائم مسربة",
          en: "Length and breached lists",
        },
        detail: {
          ar: "عبارة طويلة تفحص ضد كلمات مسربة معروفة، بلا تعقيد شكلي أو انتهاء دوري يدفع لأنماط.",
          en: "A long passphrase checked against known breached passwords, without formal complexity or periodic expiry pushing patterns.",
        },
        examples: ["Passphrase", "Breached list"],
        hue: 265,
      },
      {
        id: "hash",
        label: {
          ar: "تجزئة بملح وبطء (Salted Slow Hash)",
          en: "Salted Slow Hash",
        },
        role: {
          ar: "Argon2id أو bcrypt",
          en: "Argon2id or bcrypt",
        },
        detail: {
          ar: "ملح فريد لكل مستخدم وبطء متعمد يجعلان تخمينًا جماعيًا مكلفًا وبصمات متماثلة مختلفة.",
          en: "Unique salt per user and deliberate slowness making mass guessing costly and identical passwords fingerprint differently.",
        },
        examples: ["Argon2id", "Salt"],
        hue: 200,
      },
      {
        id: "limit",
        label: {
          ar: "حد محاولات وتنبيه (Attempt Limit & Alert)",
          en: "Attempt Limit & Alert",
        },
        role: {
          ar: "حصر وكشف مبكر",
          en: "Containment and early detection",
        },
        detail: {
          ar: "تأخير متصاعد وحد معدل وتنبيه دخول جديد يصطدم بهما حتى كلمة صحيحة مسربة.",
          en: "Escalating delay, rate limits, and new-login alerts that even a correct leaked password meets.",
        },
        examples: ["Rate limit"],
        hue: 160,
      },
      {
        id: "mfa",
        label: {
          ar: "عامل ثانٍ ومفتاح مرور (MFA & Passkey)",
          en: "MFA & Passkey",
        },
        role: {
          ar: "مقاومة تصيد بنيوية",
          en: "Structural phishing resistance",
        },
        detail: {
          ar: "مفتاح مرور موقع مرتبط بالنطاق لا يعمل على موقع مقلد، واستعادة بقوة الباب الأصلي.",
          en: "A domain-bound passkey signature useless on an imitation site, with recovery as strong as the original door.",
        },
        examples: ["Passkey", "WebAuthn"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كلمة وهمية تنشأ بسياسة",
          en: "1 · Synthetic password created by policy",
        },
        body: {
          ar: "قصيرة ومسربة ترفضان وعبارة طويلة تقبل على حساب اختبار.",
          en: "Short and breached rejected, long passphrase accepted on a test account.",
        },
        nodeIndex: 0,
        payload: "accepted ✓",
      },
      {
        title: {
          ar: "2 · بصمة بملح فريد",
          en: "2 · Fingerprint with unique salt",
        },
        body: {
          ar: "نفس الكلمة لحسابين بصمتان مختلفتان وبطء يحمي من التخمين الجماعي.",
          en: "Same password for two accounts, different fingerprints, slowness guarding against mass guessing.",
        },
        nodeIndex: 1,
        payload: "hash A≠B",
      },
      {
        title: {
          ar: "3 · محاولات كثيفة تحصر وتنبه",
          en: "3 · Dense attempts contained and alerted",
        },
        body: {
          ar: "حد معدل وتنبيه مالك يكشفان استهدافًا قبل نجاحه.",
          en: "Rate limits and owner alerts detect targeting before success.",
        },
        nodeIndex: 2,
        payload: "ALERT",
      },
      {
        title: {
          ar: "4 · مفتاح مرور يرفض المقلد",
          en: "4 · Passkey refuses the imitation",
        },
        body: {
          ar: "توقيع مرتبط بالنطاق الصحيح لا يخدع بموقع تصيد مشابه.",
          en: "Domain-bound signature is not fooled by a lookalike phishing site.",
        },
        nodeIndex: 3,
        payload: "domain ✓",
      },
    ],
  },
  "ethical-security-labs/logs-detection-blue-team": {
    title: {
      ar: "محاكاة خط زمني أزرق (Blue Timeline Simulation)",
      en: "Blue timeline simulation",
    },
    intro: {
      ar: "أعد بناء جلستك الاختبارية من سجلات الهدف بعين مراقب أزرق: ما ظهر، وما صمت، وأي قاعدة كشف تنبه بإجراء معلوم.",
      en: "Rebuild your test session from target logs with a blue watcher's eye: what appeared, what stayed silent, and which detection rule alerts with a known action.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sources",
        label: {
          ar: "مصادر السجل (Log Sources)",
          en: "Log Sources",
        },
        role: {
          ar: "مصادقة وتطبيق وشبكة ونظام",
          en: "Auth, app, network, system",
        },
        detail: {
          ar: "أحداث منظمة متزامنة الوقت ومحمية من عبث وبلا أسرار كاملة أبدًا.",
          en: "Structured time-synchronized tamper-protected events, never with full secrets.",
        },
        examples: ["Auth", "App", "Network"],
        hue: 265,
      },
      {
        id: "timeline",
        label: {
          ar: "الخط الزمني (Timeline)",
          en: "Timeline",
        },
        role: {
          ar: "جلستك كما رآها المراقب",
          en: "Your session as watcher saw it",
        },
        detail: {
          ar: "دخول وطلبات ورفض مرتبة زمنيًا تقارن بملاحظاتك كمختبر لكشف فجوات صمت.",
          en: "Login, requests, and rejections ordered in time, compared with your tester notes to reveal silent gaps.",
        },
        examples: ["10:02 login"],
        hue: 200,
      },
      {
        id: "gap",
        label: {
          ar: "فجوة صمت (Silent Gap)",
          en: "Silent Gap",
        },
        role: {
          ar: "فعل مهم بلا أثر",
          en: "Important action, no trace",
        },
        detail: {
          ar: "حدث بلا سجل عمى دفاعي يصلح بتسجيل أو حقل أو قاعدة قبل حادث حقيقي.",
          en: "An event without a log is defensive blindness fixed by logging, a field, or a rule before a real incident.",
        },
        examples: ["No object log"],
        hue: 20,
      },
      {
        id: "rule",
        label: {
          ar: "قاعدة كشف (Detection Rule)",
          en: "Detection Rule",
        },
        role: {
          ar: "حدث وعتبة وإجراء",
          en: "Event, threshold, action",
        },
        detail: {
          ar: "تنبيه ذو معنى يقود لفعل معلوم؛ ضجيج بلا إجراء يعلم تجاهل الكشف كله.",
          en: "A meaningful alert leading to known action; noise without action teaches ignoring all detection.",
        },
        examples: ["Threshold", "Action"],
        hue: 160,
      },
      {
        id: "tuning",
        label: {
          ar: "ضبط التنبيهات (Alert Tuning)",
          en: "Alert Tuning",
        },
        role: {
          ar: "قيمة بإجراء لا بعدد",
          en: "Value by action, not count",
        },
        detail: {
          ar: "قياس ما أدى لفعل ورفع عتبة أو حذف قاعدة ميتة بمراجعة دورية.",
          en: "Measuring what led to action, raising thresholds or deleting dead rules with periodic review.",
        },
        examples: ["Acted / Fired"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سجلات تجمع وتزامن",
          en: "1 · Logs collected and synchronized",
        },
        body: {
          ar: "ساعات موحدة ونسخ خارج الهدف تحفظ الدليل من عبث.",
          en: "Unified clocks and off-target copies preserve evidence from tampering.",
        },
        nodeIndex: 0,
        payload: "logs",
      },
      {
        title: {
          ar: "2 · خط زمني يعاد بناؤه",
          en: "2 · Timeline rebuilt",
        },
        body: {
          ar: "أفعالك كمختبر تظهر مرتبة كما رآها المراقب الأزرق.",
          en: "Your tester actions appear ordered as the blue watcher saw them.",
        },
        nodeIndex: 1,
        payload: "timeline",
      },
      {
        title: {
          ar: "3 · فجوة صمت تكشف",
          en: "3 · Silent gap revealed",
        },
        body: {
          ar: "فعل مهم بلا أثر ملاحظة دفاعية بإصلاح رؤية محدد.",
          en: "An important action without trace is a defensive finding with a specific visibility fix.",
        },
        nodeIndex: 2,
        payload: "gap!",
      },
      {
        title: {
          ar: "4 · قاعدة تنبه بإجراء",
          en: "4 · Rule alerts with action",
        },
        body: {
          ar: "عتبة معللة وإجراء مكتوب قبل التفعيل وضبط بقيمة الفعل.",
          en: "Justified threshold and written action before enabling, tuned by action value.",
        },
        nodeIndex: 3,
        payload: "ALERT → act",
      },
    ],
  },
  "ethical-security-labs/vulnerability-scanning-triage": {
    title: {
      ar: "محاكاة فرز ملاحظات فاحص (Scanner Triage Simulation)",
      en: "Scanner findings triage simulation",
    },
    intro: {
      ar: "مرر ملاحظات فاحص عبر تحقق يدوي ونقد سياق محلي لدرجة CVSS حتى خطة إصلاح يعاد فحصها لإثبات الإغلاق.",
      en: "Pass scanner findings through manual verification and local-context critique of CVSS scores to a fix plan rescanned to prove closure.",
    },
    layout: "flow",
    nodes: [
      {
        id: "scanner",
        label: {
          ar: "الفاحص (Scanner)",
          en: "Scanner",
        },
        role: {
          ar: "اتساع وانتظام مضبوط النطاق",
          en: "Scope-configured breadth and regularity",
        },
        detail: {
          ar: "يقارن بصمات وإعدادات بقاعدة ثغرات معروفة على هدف مختبرك بمعدل معتدل.",
          en: "Compares fingerprints and settings against a known-flaw database on your lab target at moderate rate.",
        },
        examples: ["Scope: lab only"],
        hue: 265,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق اليدوي (Manual Verification)",
          en: "Manual Verification",
        },
        role: {
          ar: "إيجابية كاذبة تحسم",
          en: "False positive decided",
        },
        detail: {
          ar: "إصدار فعلي من داخل الهدف أو سلوك ملاحظ يؤكد ملاحظة أو يوثقها كاذبة بتعليل.",
          en: "Actual version from inside the target or observed behavior confirms a finding or documents it false with reasoning.",
        },
        examples: ["False positive"],
        hue: 200,
      },
      {
        id: "cvss",
        label: {
          ar: "درجة وسياق (CVSS & Context)",
          en: "CVSS & Context",
        },
        role: {
          ar: "شدة عامة وأولوية محلية",
          en: "General severity, local priority",
        },
        detail: {
          ar: "تعرض وحساسية أصل وضوابط معوضة قد تقدمان متوسطة مكشوفة على حرجة معزولة.",
          en: "Exposure, asset sensitivity, and compensating controls may rank an exposed medium above an isolated critical.",
        },
        examples: ["CVSS", "Local priority"],
        hue: 160,
      },
      {
        id: "plan",
        label: {
          ar: "خطة إصلاح (Fix Plan)",
          en: "Fix Plan",
        },
        role: {
          ar: "مالك ومهلة وإعادة فحص",
          en: "Owner, deadline, rescan",
        },
        detail: {
          ar: "ملاحظة معتمدة بمالك وتاريخ وإجراء ودليل إغلاق بإعادة فحص متماثل الإعدادات.",
          en: "An accepted finding with owner, date, action, and closure evidence by identically configured rescan.",
        },
        examples: ["Owner", "Deadline"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فاحص ينتج تقريرًا خامًا",
          en: "1 · Scanner produces a raw report",
        },
        body: {
          ar: "اتساع سريع بملاحظات تحتاج تحققًا لا اعتمادًا أعمى.",
          en: "Fast breadth with findings needing verification, not blind acceptance.",
        },
        nodeIndex: 0,
        payload: "report",
      },
      {
        title: {
          ar: "2 · تحقق يدوي يحسم",
          en: "2 · Manual verification decides",
        },
        body: {
          ar: "ملاحظة تصمد تنتقل للفرز وأخرى توثق كاذبة بتعليلها.",
          en: "A standing finding moves to triage; another is documented false with reasoning.",
        },
        nodeIndex: 1,
        payload: "verified",
      },
      {
        title: {
          ar: "3 · سياق يرتب الأولوية",
          en: "3 · Context orders priority",
        },
        body: {
          ar: "درجة عامة بجانب تعرض وأصل وضوابط تعطي خطرًا محليًا حقيقيًا.",
          en: "General score beside exposure, asset, and controls gives real local risk.",
        },
        nodeIndex: 2,
        payload: "P1",
      },
      {
        title: {
          ar: "4 · إعادة فحص تثبت الإغلاق",
          en: "4 · Rescan proves closure",
        },
        body: {
          ar: "اختفاء الملاحظة بنفس الإعدادات دليل لا انطباع مطور.",
          en: "A finding's disappearance with identical settings is evidence, not developer impression.",
        },
        nodeIndex: 3,
        payload: "closed ✓",
      },
    ],
  },
  "ethical-security-labs/hardening-benchmarks": {
    title: {
      ar: "محاكاة تحصين هدف ضعيف (Weak Target Hardening Simulation)",
      en: "Weak target hardening simulation",
    },
    intro: {
      ar: "حصّن هدفك بمجموعات صغيرة من معيار مرجعي وأقل امتياز وترقيع مجدول، وقس قبل وبعد بأدوات متماثلة تثبت التحسن.",
      en: "Harden your target in small benchmark groups with least privilege and scheduled patching, measuring before-after with identical tools proving improvement.",
    },
    layout: "flow",
    nodes: [
      {
        id: "baseline",
        label: {
          ar: "خط الأساس (Baseline)",
          en: "Baseline",
        },
        role: {
          ar: "قياس قبل أي تغيير",
          en: "Measurement before any change",
        },
        detail: {
          ar: "منافذ وملاحظات وبنود معيار بمخرجات خام وإعدادات موثقة تعاد حرفيًا بعد.",
          en: "Ports, findings, and benchmark items with raw outputs and documented settings repeated literally after.",
        },
        examples: ["7 ports", "18 findings"],
        hue: 265,
      },
      {
        id: "groups",
        label: {
          ar: "مجموعات صغيرة (Small Groups)",
          en: "Small Groups",
        },
        role: {
          ar: "مصادقة ثم شبكة ثم سجلات",
          en: "Auth, then network, then logs",
        },
        detail: {
          ar: "بنود مترابطة تطبق وتختبر وظيفتها بعد كل مجموعة؛ كسر يعرف بنده المذنب.",
          en: "Related items applied and function-tested after each group; a break identifies its guilty item.",
        },
        examples: ["CIS Benchmark"],
        hue: 200,
      },
      {
        id: "privilege",
        label: {
          ar: "أقل امتياز (Least Privilege)",
          en: "Least Privilege",
        },
        role: {
          ar: "حسابات وخدمات وملفات",
          en: "Accounts, services, files",
        },
        detail: {
          ar: "خدمة بلا جذر وقاعدة بلا حذف جداول ومجلد رفع بلا تنفيذ يضيق أثر أي سقوط.",
          en: "Service without root, database without table-drop, upload folder without execution narrows any fall's impact.",
        },
        examples: ["Service account"],
        hue: 160,
      },
      {
        id: "patch",
        label: {
          ar: "ترقيع مجدول (Scheduled Patching)",
          en: "Scheduled Patching",
        },
        role: {
          ar: "لقطة واختبار وتراجع",
          en: "Snapshot, test, rollback",
        },
        detail: {
          ar: "نافذة تحديث بزمن ترقيع مقاس وأولوية لثغرات مستغلة فعليًا ومعرضة.",
          en: "An update window with measured patch latency and priority for actually exploited exposed flaws.",
        },
        examples: ["Patch latency"],
        hue: 45,
      },
      {
        id: "after",
        label: {
          ar: "قياس بعد (After Measurement)",
          en: "After Measurement",
        },
        role: {
          ar: "أرقام تثبت التحسن",
          en: "Numbers proving improvement",
        },
        detail: {
          ar: "نفس الأدوات والإعدادات بعد التحصين؛ فرق منافذ وملاحظات دليل قابل للعرض.",
          en: "Same tools and settings after hardening; port and finding differences are presentable evidence.",
        },
        examples: ["3 ports", "5 findings"],
        hue: 20,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خط أساس يقاس",
          en: "1 · Baseline measured",
        },
        body: {
          ar: "قبل أول تغيير أرقام ومخرجات خام تحفظ للمقارنة العادلة.",
          en: "Before the first change, numbers and raw outputs saved for fair comparison.",
        },
        nodeIndex: 0,
        payload: "7 ports",
      },
      {
        title: {
          ar: "2 · مجموعة تطبق وتختبر",
          en: "2 · Group applied and tested",
        },
        body: {
          ar: "مصادقة أو شبكة أو سجلات باختبار وظيفة فوري بعدها.",
          en: "Authentication, network, or logging with immediate function test after.",
        },
        nodeIndex: 1,
        payload: "function ✓",
      },
      {
        title: {
          ar: "3 · امتياز يقلص وترقيع يجدول",
          en: "3 · Privilege reduced, patching scheduled",
        },
        body: {
          ar: "أثر سقوط يضيق وزمن ترقيع يقاس كمؤشر نضج دفاعي.",
          en: "Fall impact narrows and patch latency is measured as defensive maturity.",
        },
        nodeIndex: 2,
        payload: "least privilege",
      },
      {
        title: {
          ar: "4 · قياس متماثل يثبت",
          en: "4 · Identical measurement proves",
        },
        body: {
          ar: "منافذ وملاحظات أقل بأرقام لا بانطباع أمان عام.",
          en: "Fewer ports and findings in numbers, not general safety impression.",
        },
        nodeIndex: 4,
        payload: "7→3 ✓",
      },
    ],
  },
  "ethical-security-labs/awareness-simulation-ethics": {
    title: {
      ar: "محاكاة بوابة توعية أخلاقية (Ethical Awareness Gate Simulation)",
      en: "Ethical awareness gate simulation",
    },
    intro: {
      ar: "مرر تصميم توعية عبر بوابة شروط أخلاقية: إذن مكتوب ولا جمع أسرار وقياس جماعي مجهول وصفحة تعليم فورية بلا إحراج.",
      en: "Pass an awareness design through an ethical conditions gate: written permission, no secret collection, anonymous aggregate measurement, and an immediate teaching page without embarrassment.",
    },
    layout: "flow",
    nodes: [
      {
        id: "permission",
        label: {
          ar: "إذن إداري مكتوب (Written Permission)",
          en: "Written Permission",
        },
        role: {
          ar: "هدف تعليمي معلن",
          en: "Announced educational goal",
        },
        detail: {
          ar: "برنامج معتمد بهدف تعليم لا عقاب؛ بلا إذن بدائل توعية بلا محاكاة.",
          en: "An approved program with an educational, not punitive, goal; without permission, no-simulation alternatives.",
        },
        examples: ["Approved program"],
        hue: 265,
      },
      {
        id: "design",
        label: {
          ar: "تصميم بلا أسرار (No-Secret Design)",
          en: "No-Secret Design",
        },
        role: {
          ar: "صفحة تعليم فورية",
          en: "Immediate teaching page",
        },
        detail: {
          ar: "عند النقر شرح هادئ بعلامات وتحقق وإبلاغ، ولا نموذج بيانات أو كلمة مرور أبدًا.",
          en: "Upon click, calm explanation of signs, verification, and reporting; never a data form or password.",
        },
        examples: ["Teaching page"],
        hue: 160,
      },
      {
        id: "dignity",
        label: {
          ar: "كرامة وخصوصية (Dignity & Privacy)",
          en: "Dignity & Privacy",
        },
        role: {
          ar: "لا إحراج ولا استغلال ظرف",
          en: "No embarrassment or circumstance exploitation",
        },
        detail: {
          ar: "لا أسماء منشورة ولا تهديد وظيفي ولا مناسبات مؤلمة؛ ثقة الموظفين رأس مال دفاعي.",
          en: "No published names, job threats, or painful occasions; employee trust is defensive capital.",
        },
        examples: ["No shame lists"],
        hue: 200,
      },
      {
        id: "measure",
        label: {
          ar: "قياس جماعي مجهول (Anonymous Aggregate)",
          en: "Anonymous Aggregate",
        },
        role: {
          ar: "إبلاغ سريع قبل نقر أقل",
          en: "Fast reporting before fewer clicks",
        },
        detail: {
          ar: "اتجاهات مجموعة بسرعة إبلاغ ونسبة نقر تحسن البرنامج بلا محاكمة أفراد.",
          en: "Group trends of reporting speed and click rate improving the program without individual trials.",
        },
        examples: ["Report rate"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تصميم يعرض على البوابة",
          en: "1 · Design presented to the gate",
        },
        body: {
          ar: "شروط مكتوبة قبل أي رسالة؛ إجابة خاطئة واحدة توقف المحاكاة.",
          en: "Written conditions before any message; one wrong answer stops the simulation.",
        },
        nodeIndex: 0,
        payload: "gate?",
      },
      {
        title: {
          ar: "2 · جمع سر يرفض مطلقًا",
          en: "2 · Secret collection absolutely rejected",
        },
        body: {
          ar: "نموذج كلمة مرور حقيقية لا يبرره هدف تعليمي أو إذن.",
          en: "A real-password form is justified by no educational goal or permission.",
        },
        nodeIndex: 1,
        payload: "REJECT",
      },
      {
        title: {
          ar: "3 · صفحة تعليم لحظة الوقوع",
          en: "3 · Teaching page at fall moment",
        },
        body: {
          ar: "أعلى لحظة تعلم تقابل بشرح هادئ لا بلوم أو عقاب.",
          en: "The peak teachable moment met with calm explanation, not blame or punishment.",
        },
        nodeIndex: 1,
        payload: "learn ✓",
      },
      {
        title: {
          ar: "4 · إبلاغ يقاس ويشكر",
          en: "4 · Reporting measured and thanked",
        },
        body: {
          ar: "سرعة إبلاغ صاعدة دفاع حي يحتوي هجومًا حقيقيًا في دقائق.",
          en: "Rising reporting speed is living defense containing a real attack in minutes.",
        },
        nodeIndex: 3,
        payload: "report ↑",
      },
    ],
  },
  "ethical-security-labs/cloud-lab-safety": {
    title: {
      ar: "محاكاة حواجز مختبر سحابي (Cloud Lab Guardrails Simulation)",
      en: "Cloud lab guardrails simulation",
    },
    intro: {
      ar: "استكشف مختبرًا سحابيًا في حسابك الخاص بحواجز تمنع التعريض العام وميزانية تنبه وموارد مؤقتة تنتهي وسجل تدقيق يشهد.",
      en: "Explore a cloud lab in your own account with guardrails blocking public exposure, budget alerts, expiring temporary resources, and a witnessing audit log.",
    },
    layout: "flow",
    nodes: [
      {
        id: "account",
        label: {
          ar: "حساب منفصل (Separate Account)",
          en: "Separate Account",
        },
        role: {
          ar: "بلا بيانات حقيقية ولا مفاتيح إنتاج",
          en: "No real data or production keys",
        },
        detail: {
          ar: "عزل كامل يجعل أسوأ خطأ محصورًا في مختبر يغلق ويحذف، وجذري بمصادقة متعددة لا يستخدم يوميًا.",
          en: "Full isolation containing the worst mistake in a closable deletable lab, root with MFA unused daily.",
        },
        examples: ["Lab account"],
        hue: 265,
      },
      {
        id: "guardrails",
        label: {
          ar: "حواجز حارسة (Guardrails)",
          en: "Guardrails",
        },
        role: {
          ar: "منع تعريض عام وتقييد مناطق",
          en: "Block public exposure, restrict regions",
        },
        detail: {
          ar: "سياسات تجعل الخطأ مستحيلًا أو مكشوفًا فورًا وتلزم وسوم مالك وانتهاء على كل مورد.",
          en: "Policies making error impossible or instantly visible, requiring owner and expiry tags on every resource.",
        },
        examples: ["No public storage"],
        hue: 20,
      },
      {
        id: "identity",
        label: {
          ar: "هويات مؤقتة (Temporary Identities)",
          en: "Temporary Identities",
        },
        role: {
          ar: "أقل امتياز ولا مفاتيح في كود",
          en: "Least privilege, no keys in code",
        },
        detail: {
          ar: "اعتماد قصير العمر لعمل محدد؛ مفتاح مسرب في مستودع يستغل في دقائق على فاتورتك.",
          en: "Short-lived credential for specific work; a key leaked in a repository is exploited within minutes on your bill.",
        },
        examples: ["Short-lived"],
        hue: 160,
      },
      {
        id: "budget",
        label: {
          ar: "ميزانية وإغلاق جلسة (Budget & Session Closing)",
          en: "Budget & Session Closing",
        },
        role: {
          ar: "تنبيهات وحذف مؤقت",
          en: "Alerts and temporary deletion",
        },
        detail: {
          ar: "قفزة إنفاق إشارة خطأ أو استغلال، وموارد لا تنطفئ بانطفاء جهازك فتحذف صراحة.",
          en: "A spending jump signals error or exploitation; resources do not power off with your machine, so delete explicitly.",
        },
        examples: ["Alerts 50/80/100"],
        hue: 45,
      },
      {
        id: "audit",
        label: {
          ar: "سجل تدقيق (Audit Log)",
          en: "Audit Log",
        },
        role: {
          ar: "شاهد من فعل ماذا ومتى",
          en: "Witness of who did what, when",
        },
        detail: {
          ar: "تنبيهات أفعال خطرة ومراجعة جلسة بعين زرقاء؛ فعل غريب يوقف ويؤمن الحساب.",
          en: "Dangerous-action alerts and blue-eye session review; a strange action stops and secures the account.",
        },
        examples: ["Audit trail"],
        hue: 200,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مورد ينشأ بحواجز",
          en: "1 · Resource created with guardrails",
        },
        body: {
          ar: "تخزين عام يرفض بالسياسة ووسم انتهاء يلزم قبل الإنشاء.",
          en: "Public storage rejected by policy and expiry tag required before creation.",
        },
        nodeIndex: 1,
        payload: "blocked ✓",
      },
      {
        title: {
          ar: "2 · هوية مؤقتة تعمل",
          en: "2 · Temporary identity works",
        },
        body: {
          ar: "أقل امتياز بعمر قصير ولا مفتاح طويل ينسى في كود.",
          en: "Least privilege with short life and no long key forgotten in code.",
        },
        nodeIndex: 2,
        payload: "short-lived",
      },
      {
        title: {
          ar: "3 · ميزانية تراقب وتنبه",
          en: "3 · Budget watches and alerts",
        },
        body: {
          ar: "نسب إنفاق متصاعدة تكشف خطأ إعداد أو استغلال مفتاح مبكرًا.",
          en: "Rising spend percentages reveal setup error or key exploitation early.",
        },
        nodeIndex: 3,
        payload: "alert",
      },
      {
        title: {
          ar: "4 · جلسة تغلق صراحة",
          en: "4 · Session closed explicitly",
        },
        body: {
          ar: "حذف مؤقت ومراجعة سجل وتأكيد لا مورد بلا وسم يعمل.",
          en: "Delete temporary, review log, confirm no untagged resource running.",
        },
        nodeIndex: 4,
        payload: "closed ✓",
      },
    ],
  },
  "ethical-security-labs/reporting-remediation": {
    title: {
      ar: "محاكاة رحلة ملاحظة إلى إغلاق (Finding-to-Closure Simulation)",
      en: "Finding-to-closure simulation",
    },
    intro: {
      ar: "تتبع ملاحظة من صياغة كاملة وملخص تنفيذي يطلب قرارًا إلى إصلاح بمالك ومهلة وإعادة اختبار تثبت الإغلاق.",
      en: "Trace a finding from complete formulation and a decision-requesting executive summary to a fix with owner and deadline and retest proving closure.",
    },
    layout: "flow",
    nodes: [
      {
        id: "finding",
        label: {
          ar: "ملاحظة كاملة (Complete Finding)",
          en: "Complete Finding",
        },
        role: {
          ar: "وحدة قرار",
          en: "Decision unit",
        },
        detail: {
          ar: "عنوان ودرجة معللة وأثر وخطوات ودليل نظيف وإصلاح ومالك ومهلة في وحدة واحدة.",
          en: "Title, justified severity, impact, steps, clean evidence, fix, owner, and deadline in one unit.",
        },
        examples: ["Severity", "Owner"],
        hue: 265,
      },
      {
        id: "summary",
        label: {
          ar: "ملخص تنفيذي (Executive Summary)",
          en: "Executive Summary",
        },
        role: {
          ar: "خطر وقرار وكلفة تأجيل",
          en: "Risk, decision, delay cost",
        },
        detail: {
          ar: "صفحة بلغة أعمال لإدارة تقرر وتمول، بلا رعب مبالغ وحدود اختبار صادقة.",
          en: "One business-language page for management to decide and fund, without exaggerated terror and with honest limits.",
        },
        examples: ["Decision needed"],
        hue: 200,
      },
      {
        id: "evidence",
        label: {
          ar: "أدلة نظيفة (Clean Evidence)",
          en: "Clean Evidence",
        },
        role: {
          ar: "حد أدنى مثبت بلا أسرار",
          en: "Proving minimum, no secrets",
        },
        detail: {
          ar: "لا كلمات ولا رموز كاملة ولا بيانات أشخاص؛ تقرير يسرب سرًا يخلق حادثًا جديدًا.",
          en: "No passwords, full tokens, or people's data; a report leaking a secret creates a new incident.",
        },
        examples: ["No secrets"],
        hue: 20,
      },
      {
        id: "fix",
        label: {
          ar: "إصلاح بمالك ومهلة (Fix with Owner & Deadline)",
          en: "Fix with Owner & Deadline",
        },
        role: {
          ar: "عمل متابَع لا أمنية",
          en: "Tracked work, not a wish",
        },
        detail: {
          ar: "إجراء محدد قابل للتنفيذ ومهلة متناسبة مع خطر محلي وتتبع عمر مفتوح.",
          en: "A specific implementable action, deadline proportional to local risk, and open-age tracking.",
        },
        examples: ["Deadline"],
        hue: 160,
      },
      {
        id: "retest",
        label: {
          ar: "إعادة اختبار أو قبول خطر (Retest or Risk Acceptance)",
          en: "Retest or Risk Acceptance",
        },
        role: {
          ar: "إغلاق موثق لا صمت",
          en: "Documented closure, not silence",
        },
        detail: {
          ar: "نفس الخطوات بعد الإصلاح أو قرار موقّع من مالك عمل بمهلة مراجعة.",
          en: "Identical steps after fix or a signed business-owner decision with review date.",
        },
        examples: ["Closed ✓"],
        hue: 45,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ملاحظة تصاغ كاملة",
          en: "1 · Finding formulated completely",
        },
        body: {
          ar: "مطور غائب يعيد إنتاجها ويعرف إصلاحها ومالكها ومهلتها.",
          en: "An absent developer reproduces it and knows fix, owner, and deadline.",
        },
        nodeIndex: 0,
        payload: "finding",
      },
      {
        title: {
          ar: "2 · ملخص يطلب قرارًا",
          en: "2 · Summary requests a decision",
        },
        body: {
          ar: "إدارة تفهم خطرًا وكلفة تأجيل فتقرر وتمول إصلاحًا.",
          en: "Management understands risk and delay cost, deciding and funding a fix.",
        },
        nodeIndex: 1,
        payload: "decision",
      },
      {
        title: {
          ar: "3 · إصلاح ينفذ بمهلة",
          en: "3 · Fix executed by deadline",
        },
        body: {
          ar: "مالك محدد وإجراء واضح وتتبع عمر حتى الإغلاق.",
          en: "A named owner, clear action, and age tracking until closure.",
        },
        nodeIndex: 3,
        payload: "fixing",
      },
      {
        title: {
          ar: "4 · إعادة اختبار تغلق",
          en: "4 · Retest closes",
        },
        body: {
          ar: "نفس الخطوات ترد رفضًا موثقًا بجانب قبول قديم.",
          en: "Identical steps return documented rejection beside old acceptance.",
        },
        nodeIndex: 4,
        payload: "closed ✓",
      },
    ],
  },
  "ethical-security-labs/bug-bounty-disclosure": {
    title: {
      ar: "محاكاة بوابة نطاق برنامج مكافآت (Bug Bounty Scope Gate Simulation)",
      en: "Bug bounty scope gate simulation",
    },
    intro: {
      ar: "مرر أهدافًا وأنشطة عبر بوابة نطاق برنامج معلن: مدرج مسموح يمر، وغير مدرج أو محظور أو بيانات أشخاص يوقف خارج الملاذ الآمن.",
      en: "Pass targets and activities through a published program scope gate: listed and allowed passes; unlisted, banned, or people's data stops outside safe harbor.",
    },
    layout: "flow",
    nodes: [
      {
        id: "scope",
        label: {
          ar: "نطاق معلن (Published Scope)",
          en: "Published Scope",
        },
        role: {
          ar: "عقد إذن دقيق",
          en: "Precise permission contract",
        },
        detail: {
          ar: "أهداف مدرجة بعناوينها وأنواع مسموحة ومحظورة وتقارير مرفوضة سلفًا تقرأ كاملة قبل نشاط.",
          en: "Listed targets by address, allowed and banned types, and pre-rejected reports read fully before activity.",
        },
        examples: ["In Scope"],
        hue: 265,
      },
      {
        id: "harbor",
        label: {
          ar: "ملاذ آمن (Safe Harbor)",
          en: "Safe Harbor",
        },
        role: {
          ar: "وعد مشروط بالالتزام الحرفي",
          en: "Promise conditioned on literal compliance",
        },
        detail: {
          ar: "نشاط واحد خارج القواعد قد يلغي الحماية كلها؛ النطاق قواعد اشتباك موقعة من الطرفين.",
          en: "One activity outside rules may cancel all protection; scope is rules of engagement signed by both sides.",
        },
        examples: ["Conditional"],
        hue: 160,
      },
      {
        id: "proof",
        label: {
          ar: "أقل إثبات (Minimal Proof)",
          en: "Minimal Proof",
        },
        role: {
          ar: "حساباك فقط لا بيانات أشخاص",
          en: "Your accounts only, no people's data",
        },
        detail: {
          ar: "تحقق يدوي بأصغر خطوة وتوقف عند إثبات الأثر بلا تعطيل خدمة.",
          en: "Manual verification with smallest step, stopping at impact proof without service disruption.",
        },
        examples: ["Test accounts"],
        hue: 200,
      },
      {
        id: "report",
        label: {
          ar: "تقرير واضح (Clear Report)",
          en: "Clear Report",
        },
        role: {
          ar: "فرز سريع وقيمة أعلى",
          en: "Fast triage, higher value",
        },
        detail: {
          ar: "عنوان وخطوات ودليل نظيف وأثر واقعي وإصلاح مقترح يحترم وقت الفارز.",
          en: "Title, steps, clean evidence, realistic impact, and proposed fix respecting triager time.",
        },
        examples: ["Reproducible"],
        hue: 45,
      },
      {
        id: "outcome",
        label: {
          ar: "تكرار ورفض (Duplicate & Rejection)",
          en: "Duplicate & Rejection",
        },
        role: {
          ar: "أدب ودرس وسمعة",
          en: "Politeness, lesson, reputation",
        },
        detail: {
          ar: "رد مهني بلا تهديد نشر؛ سمعة تدعوك لبرامج خاصة أثمن من نزاع مكافأة.",
          en: "Professional response without publication threats; reputation inviting you to private programs worth more than a dispute.",
        },
        examples: ["Reputation"],
        hue: 20,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هدف يعرض على النطاق",
          en: "1 · Target checked against scope",
        },
        body: {
          ar: "قائمة معلنة وحدها تحكم لا انتماء الشركة الظاهر.",
          en: "The published list alone governs, not apparent company belonging.",
        },
        nodeIndex: 0,
        payload: "listed?",
      },
      {
        title: {
          ar: "2 · غير مدرج يوقف",
          en: "2 · Unlisted stopped",
        },
        body: {
          ar: "خارج الإذن والملاذ مهما بدا ضعيفًا أو تابعًا.",
          en: "Outside permission and harbor however weak or affiliated it looks.",
        },
        nodeIndex: 1,
        payload: "OUT",
      },
      {
        title: {
          ar: "3 · إثبات بأقل خطوة",
          en: "3 · Proof with smallest step",
        },
        body: {
          ar: "حسابا اختبار وعلامة آمنة يكفيان عادة لإثبات أثر.",
          en: "Two test accounts and a safe marker usually suffice to prove impact.",
        },
        nodeIndex: 2,
        payload: "proven",
      },
      {
        title: {
          ar: "4 · تقرير يفرز بأدب",
          en: "4 · Report triaged politely",
        },
        body: {
          ar: "قبول أو تكرار أو رفض يقابل بمهنية ودرس مسجل.",
          en: "Acceptance, duplicate, or rejection met professionally with a recorded lesson.",
        },
        nodeIndex: 3,
        payload: "triaged",
      },
    ],
  },
  "ethical-security-labs/ethical-labs-capstone": {
    title: {
      ar: "محاكاة مشروع ختامي بروبرك 100 (Capstone 100-Point Rubric Simulation)",
      en: "Capstone 100-point rubric simulation",
    },
    intro: {
      ar: "امشِ بمشروعك الختامي من نطاق وجرد واختبارات إلى تحصين وقياس وتقرير وإعادة اختبار، وكل مرحلة بدليل يقابل نقاط روبركها.",
      en: "Walk your capstone from scope, inventory, and tests to hardening, measurement, report, and retest—each phase with evidence matching its rubric points.",
    },
    layout: "flow",
    nodes: [
      {
        id: "scope",
        label: {
          ar: "نطاق وأخلاقيات وعزل (Scope, Ethics, Isolation)",
          en: "Scope, Ethics, Isolation",
        },
        role: {
          ar: "15 نقطة بدليل",
          en: "15 points with evidence",
        },
        detail: {
          ar: "قواعد اشتباك واختبار عزل موثق يفتتحان مشروعًا داخل مختبرك المصرح فقط.",
          en: "Rules of engagement and documented isolation test opening a project inside your authorized lab only.",
        },
        examples: ["15 pts"],
        hue: 265,
      },
      {
        id: "recon",
        label: {
          ar: "جرد واستطلاع واختبارات (Inventory, Recon, Tests)",
          en: "Inventory, Recon, Tests",
        },
        role: {
          ar: "35 نقطة بدليل",
          en: "35 points with evidence",
        },
        detail: {
          ar: "خريطة سطح وفرضيات ومصفوفة حسابين وعلامات آمنة وفحص وفرز وتحقق يدوي.",
          en: "Surface map, hypotheses, two-account matrix, safe markers, scanning, triage, and manual verification.",
        },
        examples: ["35 pts"],
        hue: 200,
      },
      {
        id: "harden",
        label: {
          ar: "تحصين وقياس وسجلات (Hardening, Measurement, Logs)",
          en: "Hardening, Measurement, Logs",
        },
        role: {
          ar: "20 نقطة بدليل",
          en: "20 points with evidence",
        },
        detail: {
          ar: "مجموعات صغيرة وأقل امتياز وأرقام قبل وبعد متماثلة وخط زمني أزرق وقاعدة كشف.",
          en: "Small groups, least privilege, identical before-after numbers, blue timeline, and detection rule.",
        },
        examples: ["20 pts"],
        hue: 160,
      },
      {
        id: "report",
        label: {
          ar: "تقرير وإعادة اختبار (Report & Retest)",
          en: "Report & Retest",
        },
        role: {
          ar: "15 نقطة بدليل",
          en: "15 points with evidence",
        },
        detail: {
          ar: "ملخص تنفيذي وملاحظات كاملة وأدلة نظيفة وإعادة خطوات تثبت إغلاقًا أو قرارًا موقّعًا.",
          en: "Executive summary, complete findings, clean evidence, and repeated steps proving closure or signed decision.",
        },
        examples: ["15 pts"],
        hue: 45,
      },
      {
        id: "growth",
        label: {
          ar: "تقييم وخطة نمو (Assessment & Growth Plan)",
          en: "Assessment & Growth Plan",
        },
        role: {
          ar: "أضعف بندين خريطة طريق",
          en: "Two weakest items, a roadmap",
        },
        detail: {
          ar: "روبرك 100 بدليل لكل بند يحدد تعلمًا تاليًا في مراقبة أو تشفير أو سحابة أو ويب أعمق.",
          en: "A 100-point evidence rubric defining next learning in monitoring, cryptography, cloud, or deeper web.",
        },
        examples: ["100 pts"],
        hue: 20,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نطاق وعزل يفتتحان",
          en: "1 · Scope and isolation open",
        },
        body: {
          ar: "إذن مكتوب وعزل متحقق قبل أي اختبار مشروع.",
          en: "Written permission and verified isolation before any project testing.",
        },
        nodeIndex: 0,
        payload: "15 pts",
      },
      {
        title: {
          ar: "2 · خريطة واختبارات منهجية",
          en: "2 · Map and methodical tests",
        },
        body: {
          ar: "جرد وفرضيات وحسابان وعلامات وفحص بلا قفزات تنسى فئات.",
          en: "Inventory, hypotheses, two accounts, markers, and scanning without category-forgetting leaps.",
        },
        nodeIndex: 1,
        payload: "35 pts",
      },
      {
        title: {
          ar: "3 · تحصين يقاس ويراقب",
          en: "3 · Hardening measured and watched",
        },
        body: {
          ar: "أرقام متماثلة قبل وبعد وسجلات ترى جلستك بعين زرقاء.",
          en: "Identical before-after numbers and logs seeing your session with blue eyes.",
        },
        nodeIndex: 2,
        payload: "20 pts",
      },
      {
        title: {
          ar: "4 · تقرير يغلق وخطة تنمو",
          en: "4 · Report closes, plan grows",
        },
        body: {
          ar: "إعادة اختبار موثقة وتقييم صادق يرسم خطوة تعلم تالية.",
          en: "Documented retest and honest assessment drawing a next learning step.",
        },
        nodeIndex: 3,
        payload: "100 pts",
      },
    ],
  },
  "ethical-security-labs/kali-linux-install-lab": {
    title: {
      ar: "محاكاة بناء محطة Kali (Kali Workstation Build Simulation)",
      en: "Kali workstation build simulation",
    },
    intro: {
      ar: "تتبع بناء محطة Kali معزولة من تنزيل رسمي موثق البصمة إلى لقطة نظيفة جاهزة لكل جلسة.",
      en: "Follow building an isolated Kali workstation from official checksum-verified download to a clean snapshot ready for every session.",
    },
    layout: "flow",
    nodes: [
      {
        id: "source",
        label: { ar: "المصدر الرسمي (Official Source)", en: "Official Source" },
        role: { ar: "kali.org فقط", en: "kali.org only" },
        detail: {
          ar: "تنزيل الصورة من المصدر الرسمي وحده ورفض أي نسخة معدلة مجهولة.",
          en: "Downloading the image from the official source alone and rejecting any unknown modified copy.",
        },
        examples: ["kali.org", "VM image", "ISO"],
        hue: 265,
      },
      {
        id: "checksum",
        label: { ar: "بصمة SHA-256 (Checksum)", en: "SHA-256 Checksum" },
        role: { ar: "تحقق قبل التشغيل", en: "Verify before booting" },
        detail: {
          ar: "مقارنة البصمة المحسوبة بالمنشورة رسميًا؛ اختلافها توقف وحذف وإعادة تنزيل.",
          en: "Comparing the computed checksum with the officially published one; a mismatch means stop, delete, re-download.",
        },
        examples: ["sha256sum", "Get-FileHash"],
        hue: 230,
      },
      {
        id: "vm",
        label: { ar: "آلة افتراضية (Virtual Machine)", en: "Virtual Machine" },
        role: { ar: "موارد وعزل", en: "Resources and isolation" },
        detail: {
          ar: "معالجان وذاكرة كافية وقرص قابل للنمو داخل برنامج افتراضية لا نظام رئيسي.",
          en: "Two CPUs, sufficient RAM, and a growable disk inside a hypervisor, not a main OS.",
        },
        examples: ["VirtualBox", "VMware", "40GB+"],
        hue: 200,
      },
      {
        id: "network",
        label: { ar: "شبكة مضيف فقط (Host-Only)", en: "Host-Only Network" },
        role: { ar: "مختبر لا يخرج", en: "A lab that does not leave" },
        detail: {
          ar: "Kali وأهدافه الافتراضية فقط؛ NAT مؤقت للتحديث ثم تعطيل واختبار عزل.",
          en: "Kali and its virtual targets only; temporary NAT for updates, then disable and test isolation.",
        },
        examples: ["192.168.56.10", "No bridged"],
        hue: 160,
      },
      {
        id: "snapshot",
        label: { ar: "لقطة نظيفة (Clean Snapshot)", en: "Clean Snapshot" },
        role: { ar: "نقطة بدء كل جلسة", en: "Every session's start" },
        detail: {
          ar: "بعد تغيير كلمة المرور الافتراضية والتحديث الكامل، لقطة باسم وتاريخ ووصف إصدار.",
          en: "After changing the default password and full update, a snapshot with name, date, and version description.",
        },
        examples: ["clean-updated", "apt full-upgrade"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تنزيل رسمي", en: "1 · Official download" },
        body: {
          ar: "الصورة من kali.org فقط بلا وسطاء.",
          en: "The image from kali.org only, no middlemen.",
        },
        nodeIndex: 0,
        payload: "ISO",
      },
      {
        title: { ar: "2 · بصمة مطابقة", en: "2 · Checksum matches" },
        body: {
          ar: "SHA-256 المحسوبة تطابق المنشورة فتثبت سلسلة الثقة.",
          en: "Computed SHA-256 matches the published one, proving the trust chain.",
        },
        nodeIndex: 1,
        payload: "SHA-256 ✓",
      },
      {
        title: { ar: "3 · آلة معزولة", en: "3 · Isolated VM" },
        body: {
          ar: "موارد معقولة وشبكة مضيف فقط بلا جسر لشبكة حقيقية.",
          en: "Reasonable resources and host-only networking, no bridge to a real network.",
        },
        nodeIndex: 3,
        payload: "Host-Only",
      },
      {
        title: {
          ar: "4 · تحديث وكلمة جديدة",
          en: "4 · Update and new password",
        },
        body: {
          ar: "كلمة افتراضية تتغير وتحديث كامل قبل أي جلسة.",
          en: "Default password changed and full update before any session.",
        },
        nodeIndex: 2,
        payload: "apt ✓",
      },
      {
        title: { ar: "5 · لقطة نظيفة", en: "5 · Clean snapshot" },
        body: {
          ar: "نقطة عودة موثقة تبدأ منها كل جلسة وتنتهي إليها.",
          en: "A documented return point every session starts from and ends at.",
        },
        nodeIndex: 4,
        payload: "Snapshot",
      },
    ],
  },
  "ethical-security-labs/recon-osint-authorized-lab": {
    title: {
      ar: "محاكاة استطلاع مصرح (Authorized Recon Simulation)",
      en: "Authorized reconnaissance simulation",
    },
    intro: {
      ar: "ارسم خريطة سطح نطاقك من سجلات منشورة إلى فرضيات تحقق آمنة دون لمس غير المصرح.",
      en: "Map your domain's surface from published records to safe-verification hypotheses without touching the unauthorized.",
    },
    layout: "flow",
    nodes: [
      {
        id: "dns",
        label: { ar: "سجلات DNS (DNS Records)", en: "DNS Records" },
        role: { ar: "سطح منشور", en: "Published surface" },
        detail: {
          ar: "A وMX وTXT وNS تكشف خوادم وبريدًا وسياسات ورموزًا قديمة تستحق مراجعة.",
          en: "A, MX, TXT, and NS reveal servers, mail, policies, and stale tokens worth reviewing.",
        },
        examples: ["dig", "host", "whois"],
        hue: 265,
      },
      {
        id: "ct",
        label: {
          ar: "سجلات الشهادات (Certificate Transparency)",
          en: "Certificate Transparency",
        },
        role: { ar: "نطاقات فرعية منسية", en: "Forgotten subdomains" },
        detail: {
          ar: "أرشيف شهادات علني يكشف dev وstaging قد نسيت بخوادم قديمة.",
          en: "A public certificate archive revealing dev and staging possibly forgotten on old servers.",
        },
        examples: ["CT logs", "dev", "staging"],
        hue: 230,
      },
      {
        id: "passive",
        label: { ar: "استطلاع سلبي (Passive Recon)", en: "Passive Recon" },
        role: { ar: "قراءة المنشور", en: "Reading the published" },
        detail: {
          ar: "جمع ما نشر أصلًا دون حزم اختبار إلى الهدف وبلا بيانات أفراد.",
          en: "Gathering what is already published without test packets to the target and without individuals' data.",
        },
        examples: ["Public records", "No personal data"],
        hue: 200,
      },
      {
        id: "active",
        label: {
          ar: "استطلاع نشط مختبري (Lab Active Recon)",
          en: "Lab Active Recon",
        },
        role: { ar: "داخل النطاق فقط", en: "In scope only" },
        detail: {
          ar: "تصفح تطبيقك المحلي وترويساته بحسابات اختبار وتحويل ملاحظات لفرضيات.",
          en: "Browsing your local app and its headers with test accounts, turning observations into hypotheses.",
        },
        examples: ["curl -I", "Lab target"],
        hue: 160,
      },
      {
        id: "reduce",
        label: {
          ar: "تقليص السطح (Surface Reduction)",
          en: "Surface Reduction",
        },
        role: { ar: "قرار وإغلاق", en: "Decision and closure" },
        detail: {
          ar: "نطاق يغلق وسجل يحذف وخدمة تحدث بمسؤول وموعد موثقين.",
          en: "A subdomain closed, a record deleted, a service updated, with documented owner and date.",
        },
        examples: ["Close", "Update", "Delete"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · سجلات منشورة", en: "1 · Published records" },
        body: {
          ar: "dig على نطاقك يرسم سطحًا كما يراه الغريب.",
          en: "dig on your domain draws the surface as a stranger sees it.",
        },
        nodeIndex: 0,
        payload: "DNS",
      },
      {
        title: { ar: "2 · نطاق منسي", en: "2 · Forgotten subdomain" },
        body: {
          ar: "سجل شهادة يكشف dev قديمًا يستحق إغلاقًا أو تحديثًا.",
          en: "A certificate record reveals an old dev worth closing or updating.",
        },
        nodeIndex: 1,
        payload: "dev.?",
      },
      {
        title: { ar: "3 · فرضية مرتبة", en: "3 · Ranked hypothesis" },
        body: {
          ar: "ملاحظة بأثر وخطوة تحقق آمنة داخل المختبر.",
          en: "An observation with impact and a safe in-lab verification step.",
        },
        nodeIndex: 3,
        payload: "Hypothesis",
      },
      {
        title: { ar: "4 · حدود صلبة", en: "4 · Hard limits" },
        body: {
          ar: "لا بيانات أفراد ولا لمس خارج النطاق المكتوب.",
          en: "No individuals' data and no touching outside written scope.",
        },
        nodeIndex: 2,
        payload: "Scope",
      },
      {
        title: { ar: "5 · سطح أصغر", en: "5 · Smaller surface" },
        body: {
          ar: "قائمة تقليص بمسؤول وموعد هي ناتج الاستطلاع الحقيقي.",
          en: "A reduction list with owner and date is reconnaissance's real output.",
        },
        nodeIndex: 4,
        payload: "Reduced",
      },
    ],
  },
  "ethical-security-labs/nmap-practical-lab": {
    title: {
      ar: "محاكاة فحص Nmap دفاعي (Defensive Nmap Simulation)",
      en: "Defensive Nmap simulation",
    },
    intro: {
      ar: "من اكتشاف مضيفين مختبرك إلى إغلاق منفذ فائض وإعادة فحص تثبت اختفاءه.",
      en: "From discovering your lab hosts to closing a surplus port and rescanning to prove it is gone.",
    },
    layout: "flow",
    nodes: [
      {
        id: "discover",
        label: { ar: "اكتشاف مضيفين (Host Discovery)", en: "Host Discovery" },
        role: { ar: "-sn أولًا", en: "-sn first" },
        detail: {
          ar: "تعداد أحياء نطاق المختبر والتحقق أن لا غريب في شبكتك المعزولة.",
          en: "Listing lab-range live hosts and verifying no stranger is in your isolated network.",
        },
        examples: ["nmap -sn", "192.168.56.0/24"],
        hue: 265,
      },
      {
        id: "ports",
        label: { ar: "منافذ وحالات (Ports & States)", en: "Ports and States" },
        role: { ar: "مفتوح مغلق مصفى", en: "Open closed filtered" },
        detail: {
          ar: "كل حالة قرار دفاعي: مفتوح بصاحب وسبب أو إغلاق، ومصفى ترشيح موثق.",
          en: "Each state is a defensive decision: open with owner and purpose or close; filtered is documented filtering.",
        },
        examples: ["Open", "Closed", "Filtered"],
        hue: 230,
      },
      {
        id: "version",
        label: {
          ar: "خدمة وإصدار (Service Version)",
          en: "Service and Version",
        },
        role: { ar: "-sV -sC", en: "-sV -sC" },
        detail: {
          ar: "مخاطبة الخدمة لتسمية برنامجها وإصدارها وفحوص افتراضية آمنة.",
          en: "Talking to the service to name its program and version, with safe default checks.",
        },
        examples: ["-sV", "-sC", "-O guess"],
        hue: 200,
      },
      {
        id: "decide",
        label: {
          ar: "قرار لكل مفتوح (Decision per Open)",
          en: "Decision per Open Port",
        },
        role: { ar: "إبقاء محدث أو إغلاق", en: "Keep updated or close" },
        detail: {
          ar: "جدول قرارات يربط كل منفذ بصاحب وسبب وتحديث أو إيقاف خدمة فائضة.",
          en: "A decision table tying every port to owner, purpose, update, or stopping a surplus service.",
        },
        examples: ["Keep", "Close", "Harden"],
        hue: 160,
      },
      {
        id: "rescan",
        label: { ar: "إعادة فحص (Rescan)", en: "Rescan" },
        role: { ar: "دليل قبل وبعد", en: "Before/after evidence" },
        detail: {
          ar: "الفحص نفسه بعد الإصلاح ومقارنة محفوظة تثبت تقليص السطح.",
          en: "The same scan after the fix and a saved comparison proving surface reduction.",
        },
        examples: ["-oN", "-oX", "diff"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · أحياء المختبر", en: "1 · Lab live hosts" },
        body: {
          ar: "-sn يؤكد أن الظاهر أهدافك الافتراضية فقط.",
          en: "-sn confirms only your virtual targets appear.",
        },
        nodeIndex: 0,
        payload: "-sn",
      },
      {
        title: { ar: "2 · منافذ شائعة", en: "2 · Common ports" },
        body: {
          ar: "فحص هدف واحد وقراءة كل مفتوح بسؤال صاحبه وسببه.",
          en: "Scanning one target, reading every open port asking owner and purpose.",
        },
        nodeIndex: 1,
        payload: "Open?",
      },
      {
        title: { ar: "3 · إصدار فعلي", en: "3 · Actual version" },
        body: {
          ar: "-sV يسمي البرنامج وإصداره بدل تخمين رقم المنفذ.",
          en: "-sV names the program and version instead of port-number guessing.",
        },
        nodeIndex: 2,
        payload: "-sV",
      },
      {
        title: { ar: "4 · إغلاق فائض", en: "4 · Close surplus" },
        body: {
          ar: "خدمة صريحة قديمة توقف على هدفك الافتراضي.",
          en: "An old cleartext service is stopped on your virtual target.",
        },
        nodeIndex: 3,
        payload: "Close",
      },
      {
        title: { ar: "5 · إثبات اختفاء", en: "5 · Prove disappearance" },
        body: {
          ar: "إعادة فحص ومقارنة قبل وبعد موثقة.",
          en: "Rescan and documented before/after comparison.",
        },
        nodeIndex: 4,
        payload: "diff ✓",
      },
    ],
  },
  "ethical-security-labs/wireshark-practical-lab": {
    title: {
      ar: "محاكاة تحليل Wireshark (Wireshark Analysis Simulation)",
      en: "Wireshark analysis simulation",
    },
    intro: {
      ar: "التقط حركة مختبرك وصفِّها وتتبع محادثة صريحة مقابل مشفرة حتى قرار إصلاح.",
      en: "Capture your lab traffic, filter it, and follow a cleartext versus encrypted conversation to a remediation decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "iface",
        label: { ar: "واجهة المختبر (Lab Interface)", en: "Lab Interface" },
        role: { ar: "مضيف فقط فقط", en: "Host-only only" },
        detail: {
          ar: "التحقق من اسم الواجهة وعنوانها قبل الالتقاط حتى لا تلتقط شبكة حقيقية.",
          en: "Verifying interface name and address before capture so you never capture a real network.",
        },
        examples: ["eth1 lab", "No café capture"],
        hue: 265,
      },
      {
        id: "capture",
        label: { ar: "التقاط واسع (Wide Capture)", en: "Wide Capture" },
        role: { ar: "فلتر التقاط يحذف", en: "Capture filter deletes" },
        detail: {
          ar: "في مختبر صغير التقط كل شيء لأن فلتر الالتقاط يستبعد نهائيًا ما عداه.",
          en: "In a small lab capture everything because a capture filter permanently excludes the rest.",
        },
        examples: ["BPF", "PCAPNG"],
        hue: 230,
      },
      {
        id: "display",
        label: { ar: "فلتر عرض (Display Filter)", en: "Display Filter" },
        role: { ar: "إخفاء دون حذف", en: "Hide without deleting" },
        detail: {
          ar: "dns وhttp وtcp.port يصفّون المحفوظ بدقة دون فقدان حزمة.",
          en: "dns, http, and tcp.port filter the saved capture precisely without losing a packet.",
        },
        examples: ["dns", "http", "tcp.port"],
        hue: 200,
      },
      {
        id: "stream",
        label: { ar: "تتبع مجرى (Follow Stream)", en: "Follow Stream" },
        role: { ar: "محادثة كاملة", en: "Full conversation" },
        detail: {
          ar: "طلب واستجابة بترتيبهما: صريح مقروء ومشفر مصافحة وأحجام فقط.",
          en: "Request and response in order: cleartext readable, encrypted only handshake and sizes.",
        },
        examples: ["HTTP POST", "TLS"],
        hue: 160,
      },
      {
        id: "fix",
        label: { ar: "قرار إصلاح (Remediation)", en: "Remediation Decision" },
        role: { ar: "تشفير وإغلاق صريح", en: "Encrypt, close cleartext" },
        detail: {
          ar: "خدمة صريحة تستبدل بمشفرة ويعاد الالتقاط إثباتًا لغياب النمط.",
          en: "A cleartext service is replaced with an encrypted one and recapture proves the pattern absent.",
        },
        examples: ["HTTPS", "SSH", "Recapture"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · واجهة صحيحة", en: "1 · Right interface" },
        body: {
          ar: "عنوان مختبر مضيف فقط يؤكد قبل أول حزمة.",
          en: "Host-only lab address confirmed before the first packet.",
        },
        nodeIndex: 0,
        payload: "Lab NIC",
      },
      {
        title: { ar: "2 · حركة معروفة", en: "2 · Known traffic" },
        body: {
          ar: "طلب صفحة مختبر واستعلام DNS يظهران في الالتقاط.",
          en: "A lab page request and DNS query appear in the capture.",
        },
        nodeIndex: 1,
        payload: "PCAP",
      },
      {
        title: { ar: "3 · تصفية عرض", en: "3 · Display filtering" },
        body: {
          ar: "فلتر http يعزل طلبات صريحة من آلاف الحزم.",
          en: "The http filter isolates cleartext requests from thousands of packets.",
        },
        nodeIndex: 2,
        payload: "http",
      },
      {
        title: { ar: "4 · مجرى مكشوف", en: "4 · Exposed stream" },
        body: {
          ar: "حقل كلمة مرور اختبار مقروء في HTTP مقابل TLS محمي.",
          en: "A test password field readable in HTTP versus protected TLS.",
        },
        nodeIndex: 3,
        payload: "Cleartext!",
      },
      {
        title: { ar: "5 · إصلاح وإعادة", en: "5 · Fix and recapture" },
        body: {
          ar: "HTTPS يحل محل الصريح والتقاط جديد يثبت الغياب.",
          en: "HTTPS replaces cleartext and a fresh capture proves absence.",
        },
        nodeIndex: 4,
        payload: "TLS ✓",
      },
    ],
  },
  "ethical-security-labs/metasploit-authorized-lab": {
    title: {
      ar: "محاكاة Metasploit مصرحة (Authorized Metasploit Simulation)",
      en: "Authorized Metasploit simulation",
    },
    intro: {
      ar: "من جرد خدمة ضعيفة عمدًا إلى تحقق آمن وإصلاح وإعادة تحقق دون تجاوز إثبات الأثر.",
      en: "From inventorying a deliberately weak service to safe verification, remediation, and re-verification without exceeding impact proof.",
    },
    layout: "flow",
    nodes: [
      {
        id: "inventory",
        label: { ar: "جرد خدمة (Service Inventory)", en: "Service Inventory" },
        role: { ar: "Nmap أولًا", en: "Nmap first" },
        detail: {
          ar: "خدمة وإصدار موثقان من فحص مختبرك أساس اختيار أي وحدة.",
          en: "Documented service and version from your lab scan ground any module choice.",
        },
        examples: ["nmap -sV", "Version"],
        hue: 265,
      },
      {
        id: "module",
        label: { ar: "وحدة مقروءة (Read Module)", en: "Read Module" },
        role: { ar: "وصف ومراجع وخيارات", en: "Description, refs, options" },
        detail: {
          ar: "بحث وinfo وقراءة موثوقية ومراجع CVE قبل أي تشغيل.",
          en: "Search, info, and reading reliability and CVE references before any run.",
        },
        examples: ["search", "info", "show options"],
        hue: 230,
      },
      {
        id: "scope",
        label: {
          ar: "هدف مختبر حرفي (Literal Lab Target)",
          en: "Literal Lab Target",
        },
        role: { ar: "RHOSTS يتحقق", en: "RHOSTS verified" },
        detail: {
          ar: "عنوان آلة مختبرك الافتراضية بالضبط يقرأ قبل كل تشغيل.",
          en: "Your virtual lab machine's exact address is read before every run.",
        },
        examples: ["RHOSTS", "Snapshot"],
        hue: 200,
      },
      {
        id: "check",
        label: { ar: "تحقق آمن (Safe Check)", en: "Safe Check" },
        role: { ar: "أقل أثر مثبت", en: "Minimal proving impact" },
        detail: {
          ar: "check يحكم قابلية الإصابة غالبًا دون استغلال كامل أو جلسة.",
          en: "check usually judges vulnerability without full exploitation or a session.",
        },
        examples: ["check", "CVE"],
        hue: 160,
      },
      {
        id: "close",
        label: {
          ar: "إصلاح وإعادة تحقق (Fix & Re-verify)",
          en: "Fix and Re-verify",
        },
        role: { ar: "منتج المهارة", en: "The skill's product" },
        detail: {
          ar: "تحديث أو تعطيل ثم check بعدي وتقرير يربط السلسلة كاملة.",
          en: "Update or disable, then after-check and a report tying the full chain.",
        },
        examples: ["Patch", "Re-check", "Report"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خدمة ضعيفة موثقة",
          en: "1 · Documented weak service",
        },
        body: {
          ar: "جرد Nmap يسمي الخدمة وإصدارها على هدفك العمدي.",
          en: "Nmap inventory names the service and version on your deliberate target.",
        },
        nodeIndex: 0,
        payload: "-sV",
      },
      {
        title: { ar: "2 · وحدة مطابقة مقروءة", en: "2 · Matching module read" },
        body: {
          ar: "وصف وخيارات ومراجع تفهم قبل التشغيل.",
          en: "Description, options, and references understood before running.",
        },
        nodeIndex: 1,
        payload: "info",
      },
      {
        title: {
          ar: "3 · عنوان يتحقق حرفيًا",
          en: "3 · Address verified literally",
        },
        body: {
          ar: "RHOSTS هو عنوان مختبرك بالضبط ولقطة الهدف جاهزة.",
          en: "RHOSTS is exactly your lab address and the target snapshot is ready.",
        },
        nodeIndex: 2,
        payload: "RHOSTS ✓",
      },
      {
        title: { ar: "4 · check يثبت", en: "4 · Check proves" },
        body: {
          ar: "قابلية إصابة مؤكدة بأقل أثر دون جلسة متجولة.",
          en: "Vulnerability confirmed with minimal impact, no wandering session.",
        },
        nodeIndex: 3,
        payload: "check ✓",
      },
      {
        title: { ar: "5 · إغلاق مثبت", en: "5 · Proven closure" },
        body: {
          ar: "إصلاح ثم check سلبي وتقرير سلسلة كاملة.",
          en: "Fix, then negative check and a full-chain report.",
        },
        nodeIndex: 4,
        payload: "Closed",
      },
    ],
  },
  "ethical-security-labs/kali-web-password-tools-lab": {
    title: {
      ar: "محاكاة أدوات ويب وكلمات مرور (Web & Password Tools Simulation)",
      en: "Web and password tools simulation",
    },
    intro: {
      ar: "اكتشف بBurp وGobuster وNikto ودقق بJohn على أهدافك المحلية ثم أصلح وأعد الفحص.",
      en: "Discover with Burp, Gobuster, and Nikto, audit with John on your local targets, then fix and rescan.",
    },
    layout: "flow",
    nodes: [
      {
        id: "burp",
        label: { ar: "Burp Suite (Intercepting Proxy)", en: "Burp Suite" },
        role: { ar: "فرضية وتغيير واحد", en: "One hypothesis, one change" },
        detail: {
          ar: "اعتراض تطبيقك المحلي بنطاق مضبوط وإعادة طلب معدل مقارنة بالأصل.",
          en: "Intercepting your local app with set scope and replaying a modified request against the original.",
        },
        examples: ["Repeater", "Scope"],
        hue: 265,
      },
      {
        id: "gobuster",
        label: { ar: "Gobuster (Path Discovery)", en: "Gobuster" },
        role: { ar: "مسارات ورموز استجابة", en: "Paths and status codes" },
        detail: {
          ar: "قاموس أسماء يكشف مسارًا إداريًا أو ملف نسخ احتياطي على تطبيقك.",
          en: "A name dictionary revealing an admin path or backup file on your app.",
        },
        examples: ["200", "403", "404"],
        hue: 230,
      },
      {
        id: "nikto",
        label: { ar: "Nikto (Config Check)", en: "Nikto" },
        role: { ar: "فرضيات تتحقق يدويًا", en: "Hypotheses verified manually" },
        detail: {
          ar: "ترويسات ناقصة وملفات افتراضية تفرز بتحقق لا تصديق أعمى.",
          en: "Missing headers and default files triaged by verification, not blind belief.",
        },
        examples: ["CSP", "HSTS"],
        hue: 200,
      },
      {
        id: "john",
        label: { ar: "John وHashcat (Hash Audit)", en: "John and Hashcat" },
        role: { ar: "تجزئاتك المولدة فقط", en: "Your generated hashes only" },
        detail: {
          ar: "قياس زمن سقوط كلمة اختبار ضعيفة مقابل عبارة طويلة وتجزئة بطيئة.",
          en: "Timing a weak test password's fall versus a long passphrase and slow hashing.",
        },
        examples: ["John", "Hashcat", "Argon2id"],
        hue: 160,
      },
      {
        id: "fix",
        label: { ar: "إصلاح وإعادة فحص (Fix & Rescan)", en: "Fix and Rescan" },
        role: { ar: "إغلاق موثق", en: "Documented closure" },
        detail: {
          ar: "تفويض خادمي وحماية مسار وترويسات وسياسة كلمات وحد دخول ثم إعادة أدوات.",
          en: "Server authorization, path protection, headers, password policy, login limits, then rerun tools.",
        },
        examples: ["MFA", "Rate limit", "Rescan"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طلب معدل", en: "1 · Modified request" },
        body: {
          ar: "معرف كائن آخر في Repeater يختبر تفويض خادم تطبيقك.",
          en: "Another object ID in Repeater tests your app server's authorization.",
        },
        nodeIndex: 0,
        payload: "IDOR?",
      },
      {
        title: { ar: "2 · مسار مكشوف", en: "2 · Exposed path" },
        body: {
          ar: "Gobuster يجد ملف نسخ احتياطي برمز 200 على تطبيقك.",
          en: "Gobuster finds a backup file with 200 on your app.",
        },
        nodeIndex: 1,
        payload: "200!",
      },
      {
        title: { ar: "3 · ترويسات ناقصة", en: "3 · Missing headers" },
        body: {
          ar: "Nikto يقترح ويدك تتحقق ثم تضيف CSP وHSTS.",
          en: "Nikto suggests, your hand verifies, then CSP and HSTS are added.",
        },
        nodeIndex: 2,
        payload: "Headers",
      },
      {
        title: { ar: "4 · كلمة تسقط", en: "4 · Password falls" },
        body: {
          ar: "John يكسر تجزئتك المولدة الضعيفة بثوانٍ والعبارة تصمد.",
          en: "John cracks your weak generated hash in seconds; the passphrase stands.",
        },
        nodeIndex: 3,
        payload: "Seconds",
      },
      {
        title: { ar: "5 · دورة إغلاق", en: "5 · Closure cycle" },
        body: {
          ar: "إصلاحات موثقة وأدوات تعاد فتختفي الملاحظات.",
          en: "Documented fixes and tools rerun; findings disappear.",
        },
        nodeIndex: 4,
        payload: "Rescan ✓",
      },
    ],
  },
  "ethical-security-labs/social-engineering-foundations": {
    title: {
      ar: "محاكاة دفاع هندسة اجتماعية (Social Engineering Defense Simulation)",
      en: "Social engineering defense simulation",
    },
    intro: {
      ar: "رسالة ضغط وهمية تواجه تحقق قناة ثانية وموافقة ثانية وإبلاغًا سريعًا بلا خوف.",
      en: "A fictional pressure message meets second-channel verification, second approval, and fast fearless reporting.",
    },
    layout: "flow",
    nodes: [
      {
        id: "lure",
        label: { ar: "رسالة ضغط وهمية (Fictional Lure)", en: "Fictional Lure" },
        role: { ar: "إلحاح وسلطة وسرية", en: "Urgency, authority, secrecy" },
        detail: {
          ar: "طلب تحويل عاجل سري بلا أخطاء لغوية يستغل خوفًا وسلطة منتخلة.",
          en: "An urgent secret transfer request with no language errors exploiting fear and impersonated authority.",
        },
        examples: ["Phishing", "Vishing"],
        hue: 265,
      },
      {
        id: "name",
        label: {
          ar: "تسمية المبدأ (Name the Principle)",
          en: "Name the Principle",
        },
        role: { ar: "الضغط علامة خطر", en: "Pressure is the danger sign" },
        detail: {
          ar: "إدراك الإلحاح والسرية كمحرك مصمم يكسر سحر الرسالة.",
          en: "Recognizing urgency and secrecy as a designed engine breaks the message's spell.",
        },
        examples: ["Urgency", "Authority"],
        hue: 230,
      },
      {
        id: "verify",
        label: {
          ar: "تحقق قناة ثانية (Second Channel)",
          en: "Second-Channel Verification",
        },
        role: { ar: "رقم محفوظ وتطبيق رسمي", en: "Saved number, official app" },
        detail: {
          ar: "لا تحقق ببيانات الرسالة نفسها بل بقناة معروفة مسبقًا مستقلة.",
          en: "No verification via the message's own details, but a pre-known independent channel.",
        },
        examples: ["Saved number", "No codes"],
        hue: 200,
      },
      {
        id: "approve",
        label: { ar: "موافقة ثانية (Second Approval)", en: "Second Approval" },
        role: { ar: "بلا استثناء سلطة", en: "No authority exemption" },
        detail: {
          ar: "إجراء مال وبيانات يصمد أمام مدير مزعوم ويحمي الموظف من الضغط.",
          en: "A money and data procedure withstanding a claimed manager, protecting the employee from pressure.",
        },
        examples: ["Two approvers", "Procedure"],
        hue: 160,
      },
      {
        id: "report",
        label: { ar: "إبلاغ سريع (Fast Reporting)", en: "Fast Reporting" },
        role: { ar: "بلا خوف أو لوم", en: "Without fear or blame" },
        detail: {
          ar: "زر إبلاغ ومكافأة سرعة يمنحان المنظمة إنذارًا مبكرًا واحتواءً.",
          en: "A report button and speed reward giving the organization early warning and containment.",
        },
        examples: ["Report button", "Reward"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · ضغط مصمم", en: "1 · Designed pressure" },
        body: {
          ar: "إلحاح وسرية وسلطة في رسالة وهمية متقنة.",
          en: "Urgency, secrecy, and authority in a polished fictional message.",
        },
        nodeIndex: 0,
        payload: "Urgent!",
      },
      {
        title: {
          ar: "2 · تسمية تكسر السحر",
          en: "2 · Naming breaks the spell",
        },
        body: {
          ar: "المبدأ النفسي يسمى فيتوقف الاندفاع ويبدأ الإجراء.",
          en: "The psychological principle is named; impulse stops, procedure starts.",
        },
        nodeIndex: 1,
        payload: "Pause",
      },
      {
        title: { ar: "3 · قناة مستقلة", en: "3 · Independent channel" },
        body: {
          ar: "اتصال برقم محفوظ يكشف أن الطلب مزيف.",
          en: "Calling a saved number reveals the request is fake.",
        },
        nodeIndex: 2,
        payload: "Verify",
      },
      {
        title: { ar: "4 · إجراء يصمد", en: "4 · Procedure withstands" },
        body: {
          ar: "موافقة ثانية بلا استثناء توقف التحويل المزعوم.",
          en: "Second approval with no exemption stops the claimed transfer.",
        },
        nodeIndex: 3,
        payload: "Blocked",
      },
      {
        title: {
          ar: "5 · إبلاغ يحمي الجميع",
          en: "5 · Reporting protects all",
        },
        body: {
          ar: "بلاغ سريع ينبه المنظمة قبل وصول الرسالة لغيرك.",
          en: "Fast reporting alerts the organization before the message reaches others.",
        },
        nodeIndex: 4,
        payload: "Reported",
      },
    ],
  },
  "ethical-security-labs/social-engineering-simulation-tabletop": {
    title: {
      ar: "محاكاة تدريب أخلاقي وطاولة (Ethical Training & Tabletop Simulation)",
      en: "Ethical training and tabletop simulation",
    },
    intro: {
      ar: "من وثيقة حدود محاكاة إلى حقنات طاولة وقياس جماعي وتحسين إجراء موثق.",
      en: "From a simulation limits document to tabletop injects, aggregate measurement, and documented procedure improvement.",
    },
    layout: "flow",
    nodes: [
      {
        id: "limits",
        label: { ar: "حدود أخلاقية (Ethical Limits)", en: "Ethical Limits" },
        role: { ar: "إذن وكرامة وخصوصية", en: "Permission, dignity, privacy" },
        detail: {
          ar: "إذن مكتوب وهدف تعليمي ولا جمع أسرار ولا إحراج ولا قوائم عار.",
          en: "Written permission, educational goal, no secret collection, no embarrassment, no shame lists.",
        },
        examples: ["Permission", "No secrets"],
        hue: 265,
      },
      {
        id: "scenario",
        label: {
          ar: "سيناريو معتدل (Moderate Scenario)",
          en: "Moderate Scenario",
        },
        role: { ar: "علامات قابلة للكشف", en: "Detectable signs" },
        detail: {
          ar: "محاكاة ورقية وهمية بصفحة تدريب فورية لا نموذج كلمة مرور.",
          en: "A fictional paper simulation with an immediate training page, no password form.",
        },
        examples: ["Training page"],
        hue: 230,
      },
      {
        id: "tabletop",
        label: { ar: "تمرين طاولة (Tabletop)", en: "Tabletop Exercise" },
        role: { ar: "حقنات وقرار جماعي", en: "Injects and group decision" },
        detail: {
          ar: "فريق وهمي الأدوار يواجه تصعيدًا متدرجًا ويقرر بصوت عالٍ دون خداع أحد.",
          en: "A fictional-role team faces escalating injects and decides aloud without deceiving anyone.",
        },
        examples: ["Injects", "Roles"],
        hue: 200,
      },
      {
        id: "measure",
        label: {
          ar: "قياس جماعي (Aggregate Measure)",
          en: "Aggregate Measurement",
        },
        role: {
          ar: "إبلاغ وتحقق لا عار",
          en: "Reporting and verification, no shame",
        },
        detail: {
          ar: "نسبة إبلاغ وسرعته وتحقق قناة ثانية باتجاهات مجهولة الأفراد.",
          en: "Reporting rate and speed and second-channel verification as anonymous trends.",
        },
        examples: ["Report rate", "Verify rate"],
        hue: 160,
      },
      {
        id: "improve",
        label: {
          ar: "تحسين وإعادة قياس (Improve & Re-measure)",
          en: "Improve and Re-measure",
        },
        role: { ar: "مسؤول وموعد", en: "Owner and date" },
        detail: {
          ar: "ثغرة إجراء تصلح ويعاد تمرين مصغر لإثبات أثر التدريب.",
          en: "A procedure gap is fixed and a mini-exercise repeated to prove training impact.",
        },
        examples: ["Owner", "Date", "Repeat"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · حدود قبل سيناريو", en: "1 · Limits before scenario" },
        body: {
          ar: "إذن وكرامة وخصوصية توثق قبل أي تدريب.",
          en: "Permission, dignity, and privacy documented before any training.",
        },
        nodeIndex: 0,
        payload: "Ethics",
      },
      {
        title: { ar: "2 · تدريب لا فخ", en: "2 · Training, not a trap" },
        body: {
          ar: "صفحة تعليم فورية بلا جمع أسرار أو إحراج.",
          en: "Immediate teaching page with no secret collection or embarrassment.",
        },
        nodeIndex: 1,
        payload: "Learn",
      },
      {
        title: { ar: "3 · حقنات طاولة", en: "3 · Tabletop injects" },
        body: {
          ar: "ضغط سلطة ونقر متأخر يكشفان احتكاك إجراء وتنسيق.",
          en: "Authority pressure and a late click reveal procedure and coordination friction.",
        },
        nodeIndex: 2,
        payload: "Decide",
      },
      {
        title: { ar: "4 · مؤشرات سلوكية", en: "4 · Behavioral indicators" },
        body: {
          ar: "إبلاغ أسرع وتحقق أعلى اتجاه جماعي مجهول.",
          en: "Faster reporting and higher verification as an anonymous aggregate trend.",
        },
        nodeIndex: 3,
        payload: "Trend ↑",
      },
      {
        title: { ar: "5 · تحسين مثبت", en: "5 · Proven improvement" },
        body: {
          ar: "إصلاح بمسؤول وموعد وإعادة قياس تغلق الدورة.",
          en: "Fix with owner and date and re-measurement close the cycle.",
        },
        nodeIndex: 4,
        payload: "Improved",
      },
    ],
  },
};
