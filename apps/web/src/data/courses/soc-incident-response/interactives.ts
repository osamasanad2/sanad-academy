import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every SOC & Incident Response lesson. */
export const socLessonInteractives: Record<string, LessonInteractive> = {
  "soc-incident-response/soc-mission-roles-alert-journey": {
    title: {
      ar: "محاكاة: رحلة تنبيه من السجل إلى القرار (Alert Journey Simulation)",
      en: "Simulation: an alert's journey from log to decision",
    },
    intro: {
      ar: "شغّل الرحلة وتابع تنبيه دخول ليلي مشبوه عبر خط أنابيب مركز عمليات الأمن: مصدر السجل، قاعدة الكشف، فرز المستوى الأول، تحقيق المستوى الثاني، ثم قرار الاحتواء والتوثيق.",
      en: "Play the journey and follow a suspicious night-login alert through the SOC pipeline: log source, detection rule, Tier 1 triage, Tier 2 investigation, then containment and documentation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مصدر السجل (Log Source)",
          en: "Log source",
        },
        role: {
          ar: "نظام الهوية يكتب الأحداث",
          en: "Identity system writes events",
        },
        detail: {
          ar: "كل محاولة دخول تصبح حدثًا مختومًا بالوقت والحساب والعنوان والجهاز؛ بلا هذا الأثر لا كشف ولا تحقيق.",
          en: "Every login attempt becomes a timestamped event with account, address, and device; without this trace there is no detection or investigation.",
        },
        examples: ["login_ok", "login_fail", "MFA"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "قاعدة الكشف (Detection Rule)",
          en: "Detection rule",
        },
        role: {
          ar: "نمط مشبوه يطلق تنبيهًا",
          en: "Suspicious pattern fires an alert",
        },
        detail: {
          ar: "فشل متكرر ثم نجاح من موقع غير معتاد في الثالثة فجرًا يطابق القاعدة فيولد تنبيهًا عالي الأولوية غنيًا بالسياق.",
          en: "Repeated failures then success from an unusual location at 3 a.m. matches the rule and raises a high-priority, context-rich alert.",
        },
        examples: ["fails>=5", "odd hour", "new country"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "فرز المستوى الأول (Tier 1 Triage)",
          en: "Tier 1 triage",
        },
        role: {
          ar: "تحقق سريع وسياق",
          en: "Fast check and context",
        },
        detail: {
          ar: "المحلل يراجع الإجازات والـVPN ويتصل بالمستخدم بقناة موثوقة؛ إنكار المستخدم يحوّل الشك إلى تصعيد فوري.",
          en: "The analyst checks leave and VPN and calls the user on a trusted channel; the user's denial turns suspicion into immediate escalation.",
        },
        examples: ["user denies", "no VPN", "SEV2"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تحقيق المستوى الثاني (Tier 2 Investigation)",
          en: "Tier 2 investigation",
        },
        role: {
          ar: "ربط أدلة وخط زمني",
          en: "Correlate evidence, build timeline",
        },
        detail: {
          ar: "يُبحث عن نشاط الحساب بعد الدخول وحسابات أخرى من المصدر نفسه، ويُبنى خط زمني يحدد نطاق الاختراق.",
          en: "Post-login account activity and other accounts from the same source are hunted, and a timeline defines the compromise scope.",
        },
        examples: ["timeline", "scope", "sessions"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قرار واحتواء (Decision & Containment)",
          en: "Decision & containment",
        },
        role: {
          ar: "إغلاق أو حادثة موثقة",
          en: "Documented close or incident",
        },
        detail: {
          ar: "تُلغى الجلسات وتُعاد كلمة المرور وتُعلن حادثة اختراق حساب، ويوثق كل قرار ودليله للمراجعة والتحسين.",
          en: "Sessions are revoked, the password reset, an account-compromise incident declared, and every decision and evidence documented for review and improvement.",
        },
        examples: ["revoke", "reset", "report"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مصدر السجل (Log Source)",
          en: "1 · Log source",
        },
        body: {
          ar: "كل محاولة دخول تصبح حدثًا مختومًا بالوقت والحساب والعنوان والجهاز؛ بلا هذا الأثر لا كشف ولا تحقيق.",
          en: "Every login attempt becomes a timestamped event with account, address, and device; without this trace there is no detection or investigation.",
        },
        nodeIndex: 0,
        payload: "login_ok",
      },
      {
        title: {
          ar: "2 · قاعدة الكشف (Detection Rule)",
          en: "2 · Detection rule",
        },
        body: {
          ar: "فشل متكرر ثم نجاح من موقع غير معتاد في الثالثة فجرًا يطابق القاعدة فيولد تنبيهًا عالي الأولوية غنيًا بالسياق.",
          en: "Repeated failures then success from an unusual location at 3 a.m. matches the rule and raises a high-priority, context-rich alert.",
        },
        nodeIndex: 1,
        payload: "fails>=5",
      },
      {
        title: {
          ar: "3 · فرز المستوى الأول (Tier 1 Triage)",
          en: "3 · Tier 1 triage",
        },
        body: {
          ar: "المحلل يراجع الإجازات والـVPN ويتصل بالمستخدم بقناة موثوقة؛ إنكار المستخدم يحوّل الشك إلى تصعيد فوري.",
          en: "The analyst checks leave and VPN and calls the user on a trusted channel; the user's denial turns suspicion into immediate escalation.",
        },
        nodeIndex: 2,
        payload: "user denies",
      },
      {
        title: {
          ar: "4 · تحقيق المستوى الثاني (Tier 2 Investigation)",
          en: "4 · Tier 2 investigation",
        },
        body: {
          ar: "يُبحث عن نشاط الحساب بعد الدخول وحسابات أخرى من المصدر نفسه، ويُبنى خط زمني يحدد نطاق الاختراق.",
          en: "Post-login account activity and other accounts from the same source are hunted, and a timeline defines the compromise scope.",
        },
        nodeIndex: 3,
        payload: "timeline",
      },
      {
        title: {
          ar: "5 · قرار واحتواء (Decision & Containment)",
          en: "5 · Decision & containment",
        },
        body: {
          ar: "تُلغى الجلسات وتُعاد كلمة المرور وتُعلن حادثة اختراق حساب، ويوثق كل قرار ودليله للمراجعة والتحسين.",
          en: "Sessions are revoked, the password reset, an account-compromise incident declared, and every decision and evidence documented for review and improvement.",
        },
        nodeIndex: 4,
        payload: "revoke",
      },
    ],
  },
  "soc-incident-response/threat-landscape-mitre-attack": {
    title: {
      ar: "محاكاة: هجوم يعبر تكتيكات ATT&CK (ATT&CK Journey Simulation)",
      en: "Simulation: an attack crossing ATT&CK tactics",
    },
    intro: {
      ar: "تابع هجومًا افتراضيًا يعبر خمسة تكتيكات، ولاحظ عند كل مرحلة أي سجل دفاعي يمكن أن يراه وأين كان الكسر المبكر ممكنًا.",
      en: "Follow a hypothetical attack across five tactics, noting at each stage which defensive log can see it and where an early break was possible.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الوصول الأولي (Initial Access)",
          en: "Initial Access",
        },
        role: {
          ar: "تصيد يصل للبريد",
          en: "Phishing reaches mail",
        },
        detail: {
          ar: "بوابة البريد وسجلات الهوية أول عينين؛ حظر الرسالة هنا يكسر السلسلة كلها قبل أن تبدأ.",
          en: "Mail gateway and identity logs are the first eyes; blocking the message here breaks the whole chain before it starts.",
        },
        examples: ["phishing", "mail gateway"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "التنفيذ والثبات (Execution & Persistence)",
          en: "Execution & Persistence",
        },
        role: {
          ar: "مرفق يعمل ومهمة تثبت",
          en: "Attachment runs, task persists",
        },
        detail: {
          ar: "سجلات الأجهزة ترى عملية غريبة ومهمة مجدولة جديدة؛ عزل الجهاز الآن يمنع ما بعده.",
          en: "Endpoint logs see a strange process and a new scheduled task; isolating the machine now prevents what follows.",
        },
        examples: ["process", "scheduled task"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "بيانات الاعتماد (Credential Access)",
          en: "Credential Access",
        },
        role: {
          ar: "حساب مدير يُسرق",
          en: "Admin account stolen",
        },
        detail: {
          ar: "سجلات الهوية ترى دخولًا شاذًا للحساب؛ تعطيل الجلسات وإعادة التعيين يقطعان الطريق.",
          en: "Identity logs see anomalous account use; revoking sessions and resetting cuts the path.",
        },
        examples: ["valid accounts", "MFA"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "الحركة الجانبية (Lateral Movement)",
          en: "Lateral Movement",
        },
        role: {
          ar: "دخول خادم الملفات",
          en: "Entering the file server",
        },
        detail: {
          ar: "سجلات المصادقة الداخلية ترى حسابًا واحدًا يدخل أجهزة كثيرة؛ التجزئة الشبكية تحد النطاق.",
          en: "Internal authentication logs see one account entering many machines; network segmentation limits scope.",
        },
        examples: ["auth logs", "segmentation"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "التسريب والأثر (Exfiltration & Impact)",
          en: "Exfiltration & Impact",
        },
        role: {
          ar: "رفع ملفات أو تشفير",
          en: "Upload or encryption",
        },
        detail: {
          ar: "سجلات البروكسي وحجم الحركة ترى الرفع الضخم؛ النسخ المعزولة تنقذ من أثر الفدية.",
          en: "Proxy and volume logs see the huge upload; isolated backups rescue from ransomware impact.",
        },
        examples: ["proxy", "backups"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الوصول الأولي (Initial Access)",
          en: "1 · Initial Access",
        },
        body: {
          ar: "بوابة البريد وسجلات الهوية أول عينين؛ حظر الرسالة هنا يكسر السلسلة كلها قبل أن تبدأ.",
          en: "Mail gateway and identity logs are the first eyes; blocking the message here breaks the whole chain before it starts.",
        },
        nodeIndex: 0,
        payload: "phishing",
      },
      {
        title: {
          ar: "2 · التنفيذ والثبات (Execution & Persistence)",
          en: "2 · Execution & Persistence",
        },
        body: {
          ar: "سجلات الأجهزة ترى عملية غريبة ومهمة مجدولة جديدة؛ عزل الجهاز الآن يمنع ما بعده.",
          en: "Endpoint logs see a strange process and a new scheduled task; isolating the machine now prevents what follows.",
        },
        nodeIndex: 1,
        payload: "process",
      },
      {
        title: {
          ar: "3 · بيانات الاعتماد (Credential Access)",
          en: "3 · Credential Access",
        },
        body: {
          ar: "سجلات الهوية ترى دخولًا شاذًا للحساب؛ تعطيل الجلسات وإعادة التعيين يقطعان الطريق.",
          en: "Identity logs see anomalous account use; revoking sessions and resetting cuts the path.",
        },
        nodeIndex: 2,
        payload: "valid accounts",
      },
      {
        title: {
          ar: "4 · الحركة الجانبية (Lateral Movement)",
          en: "4 · Lateral Movement",
        },
        body: {
          ar: "سجلات المصادقة الداخلية ترى حسابًا واحدًا يدخل أجهزة كثيرة؛ التجزئة الشبكية تحد النطاق.",
          en: "Internal authentication logs see one account entering many machines; network segmentation limits scope.",
        },
        nodeIndex: 3,
        payload: "auth logs",
      },
      {
        title: {
          ar: "5 · التسريب والأثر (Exfiltration & Impact)",
          en: "5 · Exfiltration & Impact",
        },
        body: {
          ar: "سجلات البروكسي وحجم الحركة ترى الرفع الضخم؛ النسخ المعزولة تنقذ من أثر الفدية.",
          en: "Proxy and volume logs see the huge upload; isolated backups rescue from ransomware impact.",
        },
        nodeIndex: 4,
        payload: "proxy",
      },
    ],
  },
  "soc-incident-response/log-sources-telemetry-visibility": {
    title: {
      ar: "محاكاة: عيون مركز العمليات (Telemetry Simulation)",
      en: "Simulation: the SOC's eyes",
    },
    intro: {
      ar: "شغّل المحاكاة لترى كيف يرى كل مصدر سجل جزءًا مختلفًا من قصة اختراق واحدة، وكيف يدمجها الوقت الموحد في خط زمني واحد.",
      en: "Play to see how each log source sees a different part of one intrusion story, and how unified time merges them into one timeline.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الهوية (Identity)",
          en: "Identity",
        },
        role: {
          ar: "من دخل ومتى",
          en: "Who entered and when",
        },
        detail: {
          ar: "دخول ليلي غريب لحساب محاسب بعد فشل متكرر؛ أول إشارة في القصة.",
          en: "Strange night login to an accountant account after repeated failures; the story's first signal.",
        },
        examples: ["login", "MFA", "03:12 UTC"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "الجهاز الطرفي (Endpoint)",
          en: "Endpoint",
        },
        role: {
          ar: "ما الذي عمل على الجهاز",
          en: "What ran on the machine",
        },
        detail: {
          ar: "عملية غريبة ومهمة مجدولة جديدة على جهاز المحاسب بعد الدخول بدقائق.",
          en: "A strange process and new scheduled task on the accountant's machine minutes after login.",
        },
        examples: ["process", "task"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "الشبكة (Network)",
          en: "Network",
        },
        role: {
          ar: "إلى أين اتصل",
          en: "Where it connected",
        },
        detail: {
          ar: "طلبات DNS لوجهة جديدة ورفع بيانات بحجم غير معتاد عبر البروكسي.",
          en: "DNS queries to a new destination and unusual upload volume via proxy.",
        },
        examples: ["DNS", "proxy"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "البريد (Mail)",
          en: "Mail",
        },
        role: {
          ar: "كيف بدأت القصة",
          en: "How the story began",
        },
        detail: {
          ar: "بوابة البريد ترى رسالة تصيد وصلت المحاسب قبل الدخول بساعات؛ أصل الحكاية.",
          en: "The mail gateway sees phishing reaching the accountant hours before login; the story's origin.",
        },
        examples: ["phishing", "gateway"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "الخط الزمني (Timeline)",
          en: "Timeline",
        },
        role: {
          ar: "دمج بالوقت الموحد",
          en: "Merge by unified time",
        },
        detail: {
          ar: "بفضل UTC وNTP تترتب الإشارات الأربع في قصة واحدة متماسكة قابلة للقرار.",
          en: "Thanks to UTC and NTP the four signals order into one coherent, decidable story.",
        },
        examples: ["UTC", "NTP", "timeline"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الهوية (Identity)",
          en: "1 · Identity",
        },
        body: {
          ar: "دخول ليلي غريب لحساب محاسب بعد فشل متكرر؛ أول إشارة في القصة.",
          en: "Strange night login to an accountant account after repeated failures; the story's first signal.",
        },
        nodeIndex: 0,
        payload: "login",
      },
      {
        title: {
          ar: "2 · الجهاز الطرفي (Endpoint)",
          en: "2 · Endpoint",
        },
        body: {
          ar: "عملية غريبة ومهمة مجدولة جديدة على جهاز المحاسب بعد الدخول بدقائق.",
          en: "A strange process and new scheduled task on the accountant's machine minutes after login.",
        },
        nodeIndex: 1,
        payload: "process",
      },
      {
        title: {
          ar: "3 · الشبكة (Network)",
          en: "3 · Network",
        },
        body: {
          ar: "طلبات DNS لوجهة جديدة ورفع بيانات بحجم غير معتاد عبر البروكسي.",
          en: "DNS queries to a new destination and unusual upload volume via proxy.",
        },
        nodeIndex: 2,
        payload: "DNS",
      },
      {
        title: {
          ar: "4 · البريد (Mail)",
          en: "4 · Mail",
        },
        body: {
          ar: "بوابة البريد ترى رسالة تصيد وصلت المحاسب قبل الدخول بساعات؛ أصل الحكاية.",
          en: "The mail gateway sees phishing reaching the accountant hours before login; the story's origin.",
        },
        nodeIndex: 3,
        payload: "phishing",
      },
      {
        title: {
          ar: "5 · الخط الزمني (Timeline)",
          en: "5 · Timeline",
        },
        body: {
          ar: "بفضل UTC وNTP تترتب الإشارات الأربع في قصة واحدة متماسكة قابلة للقرار.",
          en: "Thanks to UTC and NTP the four signals order into one coherent, decidable story.",
        },
        nodeIndex: 4,
        payload: "UTC",
      },
    ],
  },
  "soc-incident-response/siem-architecture-normalization": {
    title: {
      ar: "محاكاة: داخل منصة SIEM (SIEM Pipeline Simulation)",
      en: "Simulation: inside the SIEM",
    },
    intro: {
      ar: "تابع أحداثًا خامًا من منتجين مختلفين وهي تُجمع وتُطبع إلى مخطط موحد وتُربط بقاعدة كشف حتى تخرج تنبيهًا واحدًا غنيًا بالسياق.",
      en: "Follow raw events from two vendors as they are collected, normalized into a unified schema, and correlated by a detection rule into one context-rich alert.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الجمع (Collection)",
          en: "Collection",
        },
        role: {
          ar: "مجمّعات تستقبل بأمان",
          en: "Collectors receive securely",
        },
        detail: {
          ar: "أحداث هوية وجهاز وشبكة تصل بصيغ مختلفة تمامًا عبر قنوات مشفرة موثقة.",
          en: "Identity, endpoint, and network events arrive in completely different formats over authenticated encrypted channels.",
        },
        examples: ["agent", "syslog", "API"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "التحليل والتطبيع (Parsing & Normalization)",
          en: "Parsing & normalization",
        },
        role: {
          ar: "حقول موحدة واحدة",
          en: "One unified field set",
        },
        detail: {
          ar: "user_name وactor يصبحان «المستخدم»؛ قاعدة واحدة تعمل على الكل رغم اختلاف المنتجين.",
          en: "user_name and actor become 'user'; one rule works on all despite vendor differences.",
        },
        examples: ["CIM", "ECS", "schema"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "التخزين المفهرس (Indexed Storage)",
          en: "Indexed storage",
        },
        role: {
          ar: "بحث في ثوانٍ",
          en: "Search in seconds",
        },
        detail: {
          ar: "الأحداث تُفهرس بطبقات احتفاظ: ساخن للبحث الفوري وأرشيف أرخص للأشهر الطويلة.",
          en: "Events are indexed in retention tiers: hot for instant search, cheaper archive for long months.",
        },
        examples: ["hot", "archive"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "الربط (Correlation)",
          en: "Correlation",
        },
        role: {
          ar: "إشارات ضعيفة تصبح قصة",
          en: "Weak signals become a story",
        },
        detail: {
          ar: "فشل متكرر ثم نجاح ثم عملية غريبة للحساب نفسه خلال ساعة تطابق قاعدة الربط.",
          en: "Repeated failures, then success, then a strange process for one account within an hour match the correlation rule.",
        },
        examples: ["rule", "window", "threshold"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "التنبيه المُثرى (Enriched Alert)",
          en: "Enriched alert",
        },
        role: {
          ar: "سياق جاهز للفرز",
          en: "Context ready for triage",
        },
        detail: {
          ar: "التنبيه يخرج بهوية المستخدم وحساسية الأصل وتاريخه، فيُفرز في دقائق لا ساعات.",
          en: "The alert exits with user identity, asset sensitivity, and history, triaged in minutes not hours.",
        },
        examples: ["context", "severity", "SLA"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الجمع (Collection)",
          en: "1 · Collection",
        },
        body: {
          ar: "أحداث هوية وجهاز وشبكة تصل بصيغ مختلفة تمامًا عبر قنوات مشفرة موثقة.",
          en: "Identity, endpoint, and network events arrive in completely different formats over authenticated encrypted channels.",
        },
        nodeIndex: 0,
        payload: "agent",
      },
      {
        title: {
          ar: "2 · التحليل والتطبيع (Parsing & Normalization)",
          en: "2 · Parsing & normalization",
        },
        body: {
          ar: "user_name وactor يصبحان «المستخدم»؛ قاعدة واحدة تعمل على الكل رغم اختلاف المنتجين.",
          en: "user_name and actor become 'user'; one rule works on all despite vendor differences.",
        },
        nodeIndex: 1,
        payload: "CIM",
      },
      {
        title: {
          ar: "3 · التخزين المفهرس (Indexed Storage)",
          en: "3 · Indexed storage",
        },
        body: {
          ar: "الأحداث تُفهرس بطبقات احتفاظ: ساخن للبحث الفوري وأرشيف أرخص للأشهر الطويلة.",
          en: "Events are indexed in retention tiers: hot for instant search, cheaper archive for long months.",
        },
        nodeIndex: 2,
        payload: "hot",
      },
      {
        title: {
          ar: "4 · الربط (Correlation)",
          en: "4 · Correlation",
        },
        body: {
          ar: "فشل متكرر ثم نجاح ثم عملية غريبة للحساب نفسه خلال ساعة تطابق قاعدة الربط.",
          en: "Repeated failures, then success, then a strange process for one account within an hour match the correlation rule.",
        },
        nodeIndex: 3,
        payload: "rule",
      },
      {
        title: {
          ar: "5 · التنبيه المُثرى (Enriched Alert)",
          en: "5 · Enriched alert",
        },
        body: {
          ar: "التنبيه يخرج بهوية المستخدم وحساسية الأصل وتاريخه، فيُفرز في دقائق لا ساعات.",
          en: "The alert exits with user identity, asset sensitivity, and history, triaged in minutes not hours.",
        },
        nodeIndex: 4,
        payload: "context",
      },
    ],
  },
  "soc-incident-response/detection-engineering-rules-tuning": {
    title: {
      ar: "محاكاة: دورة حياة قاعدة كشف (Detection Rule Simulation)",
      en: "Simulation: a detection rule's lifecycle",
    },
    intro: {
      ar: "تابع قاعدة من فرضية سلوكية إلى اختبار صامت وضبط ونشر موثوق، ولاحظ كيف يقاس نجاحها بالدقة لا بعدد التنبيهات.",
      en: "Follow a rule from behavioral hypothesis to silent testing, tuning, and trusted deployment, noting success measured by precision, not alert count.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الفرضية (Hypothesis)",
          en: "Hypothesis",
        },
        role: {
          ar: "سلوك خطر متوقع",
          en: "Expected dangerous behavior",
        },
        detail: {
          ar: "حساب مخترق قد يصدّر بيانات كثيرة ليلًا؛ سجل تدقيق التطبيق يرى الحجم والوقت والفاعل.",
          en: "A compromised account may export much data at night; the app audit log sees volume, time, and actor.",
        },
        examples: ["ATT&CK", "collection"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "الكتابة والاختبار (Write & Test)",
          en: "Write & test",
        },
        role: {
          ar: "حقول مطبعة وعينات",
          en: "Normalized fields and samples",
        },
        detail: {
          ar: "القاعدة تُكتب بصيغة محمولة وتُختبر على عينات حميدة واصطناعية قبل أي إزعاج.",
          en: "The rule is written portably and tested on benign and synthetic samples before any disturbance.",
        },
        examples: ["Sigma", "Git", "review"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "النشر الصامت (Silent Mode)",
          en: "Silent mode",
        },
        role: {
          ar: "قياس بلا مناوبة",
          en: "Measure without the shift",
        },
        detail: {
          ar: "أسبوع صامت يكشف 140 تنبيهًا أغلبها وظيفة تقارير شرعية؛ الاستثناء الضيق يُبنى الآن.",
          en: "A silent week reveals 140 alerts, mostly a legitimate reporting job; the narrow exception is built now.",
        },
        examples: ["volume", "precision"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "الضبط (Tuning)",
          en: "Tuning",
        },
        role: {
          ar: "سياق وعتبة واستثناء منتهٍ",
          en: "Context, threshold, expiring exception",
        },
        detail: {
          ar: "إضافة شرط جهاز جديد ووقت ليلي ترفع الدقة من 4% إلى 35% دون قتل الإشارة.",
          en: "Adding new-device and night conditions raises precision from 4% to 35% without killing signal.",
        },
        examples: ["threshold", "context"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "النشر الموثوق (Trusted Deployment)",
          en: "Trusted deployment",
        },
        role: {
          ar: "تنبيه يثق به المحلل",
          en: "An alert analysts trust",
        },
        detail: {
          ar: "القاعدة تفعّل بشرح إجراء أول ومالك ومراجعة دورية؛ تنبيهها يُقرأ لا يُغلق عادة.",
          en: "The rule activates with first-action guidance, owner, and periodic review; its alert is read, not habitually closed.",
        },
        examples: ["owner", "SLA", "review"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الفرضية (Hypothesis)",
          en: "1 · Hypothesis",
        },
        body: {
          ar: "حساب مخترق قد يصدّر بيانات كثيرة ليلًا؛ سجل تدقيق التطبيق يرى الحجم والوقت والفاعل.",
          en: "A compromised account may export much data at night; the app audit log sees volume, time, and actor.",
        },
        nodeIndex: 0,
        payload: "ATT&CK",
      },
      {
        title: {
          ar: "2 · الكتابة والاختبار (Write & Test)",
          en: "2 · Write & test",
        },
        body: {
          ar: "القاعدة تُكتب بصيغة محمولة وتُختبر على عينات حميدة واصطناعية قبل أي إزعاج.",
          en: "The rule is written portably and tested on benign and synthetic samples before any disturbance.",
        },
        nodeIndex: 1,
        payload: "Sigma",
      },
      {
        title: {
          ar: "3 · النشر الصامت (Silent Mode)",
          en: "3 · Silent mode",
        },
        body: {
          ar: "أسبوع صامت يكشف 140 تنبيهًا أغلبها وظيفة تقارير شرعية؛ الاستثناء الضيق يُبنى الآن.",
          en: "A silent week reveals 140 alerts, mostly a legitimate reporting job; the narrow exception is built now.",
        },
        nodeIndex: 2,
        payload: "volume",
      },
      {
        title: {
          ar: "4 · الضبط (Tuning)",
          en: "4 · Tuning",
        },
        body: {
          ar: "إضافة شرط جهاز جديد ووقت ليلي ترفع الدقة من 4% إلى 35% دون قتل الإشارة.",
          en: "Adding new-device and night conditions raises precision from 4% to 35% without killing signal.",
        },
        nodeIndex: 3,
        payload: "threshold",
      },
      {
        title: {
          ar: "5 · النشر الموثوق (Trusted Deployment)",
          en: "5 · Trusted deployment",
        },
        body: {
          ar: "القاعدة تفعّل بشرح إجراء أول ومالك ومراجعة دورية؛ تنبيهها يُقرأ لا يُغلق عادة.",
          en: "The rule activates with first-action guidance, owner, and periodic review; its alert is read, not habitually closed.",
        },
        nodeIndex: 4,
        payload: "owner",
      },
    ],
  },
  "soc-incident-response/alert-triage-prioritization-sla": {
    title: {
      ar: "محاكاة: قائمة انتظار تحت الضغط (Triage Simulation)",
      en: "Simulation: a queue under pressure",
    },
    intro: {
      ar: "شغّل المحاكاة لترى خمسة تنبيهات تتنافس على عين محلل واحد، وكيف ترتبها معادلة الأولوية وSLA بدل زمن الوصول.",
      en: "Play to see five alerts competing for one analyst's eye, and how the priority equation and SLA rank them instead of arrival time.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "وصول متزامن (Simultaneous Arrival)",
          en: "Simultaneous arrival",
        },
        role: {
          ar: "خمسة تنبيهات دفعة واحدة",
          en: "Five alerts at once",
        },
        detail: {
          ar: "مسح خارجي، دخول مدير غريب، تصدير مدفوعات، حماية معطلة بجهاز اختبار، تصيد واسع؛ كلها تنادي الآن.",
          en: "External scan, odd admin login, payments export, protection off on a test box, wide phishing; all calling now.",
        },
        examples: ["queue", "pressure"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "حساب الأولوية (Priority Scoring)",
          en: "Priority scoring",
        },
        role: {
          ar: "خطورة × أصل × ثقة",
          en: "Severity × asset × confidence",
        },
        detail: {
          ar: "المعادلة ترفع دخول المدير المنكر وتصدير المدفوعات فوق ضجيج المسح وجهاز الاختبار.",
          en: "The equation lifts the denied admin login and payments export above scan noise and the test box.",
        },
        examples: ["score", "asset"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "ساعة SLA (SLA Clock)",
          en: "SLA clock",
        },
        role: {
          ar: "وعد زمني لكل أولوية",
          en: "Time promise per priority",
        },
        detail: {
          ar: "الحرج بدقائق، العالي بساعة، المنخفض بتجميع أسبوعي؛ لا أحد يسرق وقت الأخطر.",
          en: "Critical in minutes, high in an hour, low in weekly batch; nobody steals the most dangerous one's time.",
        },
        examples: ["15m", "1h", "weekly"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "فرز بأسئلة السياق (Context Triage)",
          en: "Context triage",
        },
        role: {
          ar: "خمسة أسئلة سريعة",
          en: "Five fast questions",
        },
        detail: {
          ar: "أصل وفاعل ونشاط مصاحب وإشارة ثانية وتغيير معتمد؛ أغلب التنبيهات تُحسم في دقائق.",
          en: "Asset, actor, related activity, second signal, approved change; most alerts settle in minutes.",
        },
        examples: ["context", "verify"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قرار موثق (Documented Decision)",
          en: "Documented decision",
        },
        role: {
          ar: "إغلاق أو تصعيد بدليل",
          en: "Close or escalate with evidence",
        },
        detail: {
          ar: "كل قرار بسبب وشرط إعادة فتح؛ القائمة تفرغ بالخطر لا بالعشوائية.",
          en: "Every decision with reason and reopen condition; the queue empties by risk, not randomness.",
        },
        examples: ["document", "escalate"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · وصول متزامن (Simultaneous Arrival)",
          en: "1 · Simultaneous arrival",
        },
        body: {
          ar: "مسح خارجي، دخول مدير غريب، تصدير مدفوعات، حماية معطلة بجهاز اختبار، تصيد واسع؛ كلها تنادي الآن.",
          en: "External scan, odd admin login, payments export, protection off on a test box, wide phishing; all calling now.",
        },
        nodeIndex: 0,
        payload: "queue",
      },
      {
        title: {
          ar: "2 · حساب الأولوية (Priority Scoring)",
          en: "2 · Priority scoring",
        },
        body: {
          ar: "المعادلة ترفع دخول المدير المنكر وتصدير المدفوعات فوق ضجيج المسح وجهاز الاختبار.",
          en: "The equation lifts the denied admin login and payments export above scan noise and the test box.",
        },
        nodeIndex: 1,
        payload: "score",
      },
      {
        title: {
          ar: "3 · ساعة SLA (SLA Clock)",
          en: "3 · SLA clock",
        },
        body: {
          ar: "الحرج بدقائق، العالي بساعة، المنخفض بتجميع أسبوعي؛ لا أحد يسرق وقت الأخطر.",
          en: "Critical in minutes, high in an hour, low in weekly batch; nobody steals the most dangerous one's time.",
        },
        nodeIndex: 2,
        payload: "15m",
      },
      {
        title: {
          ar: "4 · فرز بأسئلة السياق (Context Triage)",
          en: "4 · Context triage",
        },
        body: {
          ar: "أصل وفاعل ونشاط مصاحب وإشارة ثانية وتغيير معتمد؛ أغلب التنبيهات تُحسم في دقائق.",
          en: "Asset, actor, related activity, second signal, approved change; most alerts settle in minutes.",
        },
        nodeIndex: 3,
        payload: "context",
      },
      {
        title: {
          ar: "5 · قرار موثق (Documented Decision)",
          en: "5 · Documented decision",
        },
        body: {
          ar: "كل قرار بسبب وشرط إعادة فتح؛ القائمة تفرغ بالخطر لا بالعشوائية.",
          en: "Every decision with reason and reopen condition; the queue empties by risk, not randomness.",
        },
        nodeIndex: 4,
        payload: "document",
      },
    ],
  },
  "soc-incident-response/threat-intelligence-hunting-edr-soar": {
    title: {
      ar: "محاكاة: من استخبارات إلى صيد إلى قاعدة (Intel to Hunt Simulation)",
      en: "Simulation: intelligence to hunt to rule",
    },
    intro: {
      ar: "تابع مؤشرًا واردًا عن تقنية تستهدف قطاعك وهو يتحول إلى فرضية صيد وبحث رجعي واكتشاف صامت ثم قاعدة كشف دائمة.",
      en: "Follow an incoming indicator about a technique targeting your sector as it becomes a hunting hypothesis, retro search, silent discovery, then a permanent detection rule.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "استخبارات واردة (Incoming Intel)",
          en: "Incoming intel",
        },
        role: {
          ar: "تقنية تستهدف قطاعك",
          en: "Technique targeting your sector",
        },
        detail: {
          ar: "تقرير موثوق: مهاجمو قطاعك يثبتون بمهام مجدولة؛ صلة عالية وحداثة عالية تستحقان فعلًا.",
          en: "Trusted report: your sector's attackers persist via scheduled tasks; high relevance and freshness deserve action.",
        },
        examples: ["sector", "fresh", "confident"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "فرضية صيد (Hunting Hypothesis)",
          en: "Hunting hypothesis",
        },
        role: {
          ar: "سؤال قابل للدحض",
          en: "Falsifiable question",
        },
        detail: {
          ar: "«لا مهام أنشئت خارج نوافذ تغيير في 60 يومًا»؛ بحث واحد في سجلات الأجهزة يحسمها.",
          en: "'No tasks created outside change windows in 60 days'; one endpoint-log search settles it.",
        },
        examples: ["hypothesis", "60d"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "بحث رجعي (Retro Search)",
          en: "Retro search",
        },
        role: {
          ar: "سجلات الماضي تتكلم",
          en: "Past logs speak",
        },
        detail: {
          ar: "البحث يجد مهمتين على جهازين أنشأهما حساب خدمة في وقت غريب؛ صمت لم تنبه عليه قاعدة.",
          en: "Search finds two tasks on two machines created by a service account at an odd time; silence no rule alerted on.",
        },
        examples: ["found", "2 hosts"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تحقيق واحتواء (Investigate & Contain)",
          en: "Investigate & contain",
        },
        role: {
          ar: "نطاق وسبب جذري",
          en: "Scope and root cause",
        },
        detail: {
          ar: "يُحقق في حساب الخدمة ويُعزل الجهازان ويُبحث عن أثر أوسع قبل أي تنظيف متسرع.",
          en: "The service account is investigated, both machines isolated, wider impact hunted before hasty cleanup.",
        },
        examples: ["isolate", "scope"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قاعدة دائمة (Permanent Rule)",
          en: "Permanent rule",
        },
        role: {
          ar: "العين لا تنام مجددًا",
          en: "The eye never sleeps again",
        },
        detail: {
          ar: "النمط يصبح قاعدة كشف مضبوطة بشرح ومالك؛ الصيد الواحد صار حماية دائمة للكل.",
          en: "The pattern becomes a tuned detection rule with guidance and owner; one hunt became permanent protection for all.",
        },
        examples: ["rule", "owner", "review"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · استخبارات واردة (Incoming Intel)",
          en: "1 · Incoming intel",
        },
        body: {
          ar: "تقرير موثوق: مهاجمو قطاعك يثبتون بمهام مجدولة؛ صلة عالية وحداثة عالية تستحقان فعلًا.",
          en: "Trusted report: your sector's attackers persist via scheduled tasks; high relevance and freshness deserve action.",
        },
        nodeIndex: 0,
        payload: "sector",
      },
      {
        title: {
          ar: "2 · فرضية صيد (Hunting Hypothesis)",
          en: "2 · Hunting hypothesis",
        },
        body: {
          ar: "«لا مهام أنشئت خارج نوافذ تغيير في 60 يومًا»؛ بحث واحد في سجلات الأجهزة يحسمها.",
          en: "'No tasks created outside change windows in 60 days'; one endpoint-log search settles it.",
        },
        nodeIndex: 1,
        payload: "hypothesis",
      },
      {
        title: {
          ar: "3 · بحث رجعي (Retro Search)",
          en: "3 · Retro search",
        },
        body: {
          ar: "البحث يجد مهمتين على جهازين أنشأهما حساب خدمة في وقت غريب؛ صمت لم تنبه عليه قاعدة.",
          en: "Search finds two tasks on two machines created by a service account at an odd time; silence no rule alerted on.",
        },
        nodeIndex: 2,
        payload: "found",
      },
      {
        title: {
          ar: "4 · تحقيق واحتواء (Investigate & Contain)",
          en: "4 · Investigate & contain",
        },
        body: {
          ar: "يُحقق في حساب الخدمة ويُعزل الجهازان ويُبحث عن أثر أوسع قبل أي تنظيف متسرع.",
          en: "The service account is investigated, both machines isolated, wider impact hunted before hasty cleanup.",
        },
        nodeIndex: 3,
        payload: "isolate",
      },
      {
        title: {
          ar: "5 · قاعدة دائمة (Permanent Rule)",
          en: "5 · Permanent rule",
        },
        body: {
          ar: "النمط يصبح قاعدة كشف مضبوطة بشرح ومالك؛ الصيد الواحد صار حماية دائمة للكل.",
          en: "The pattern becomes a tuned detection rule with guidance and owner; one hunt became permanent protection for all.",
        },
        nodeIndex: 4,
        payload: "rule",
      },
    ],
  },
  "soc-incident-response/incident-response-lifecycle-nist": {
    title: {
      ar: "محاكاة: دورة حياة حادثة كاملة (Incident Lifecycle Simulation)",
      en: "Simulation: a full incident lifecycle",
    },
    intro: {
      ar: "تابع حادثة اختراق حساب عبر مراحل NIST من الاستعداد السابق لها إلى التعلم اللاحق، ولاحظ سؤال كل مرحلة ومخرجها.",
      en: "Follow an account-compromise incident through NIST phases from prior preparation to later learning, noting each phase's question and exit.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الاستعداد (Preparation)",
          en: "Preparation",
        },
        role: {
          ar: "قدرة قبل الحاجة",
          en: "Capability before need",
        },
        detail: {
          ar: "خطة وصلاحيات واتصالات ونسخ مختبرة جاهزة؛ الحادثة لن تبدأ باجتماع تعارف.",
          en: "Plan, authorities, contacts, and tested backups ready; the incident will not start with introductions.",
        },
        examples: ["plan", "authority", "backups"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "الكشف والتحليل (Detection & Analysis)",
          en: "Detection & analysis",
        },
        role: {
          ar: "تأكيد ونطاق",
          en: "Confirm and scope",
        },
        detail: {
          ar: "تنبيه دخول غريب يتأكد اختراق حساب، ويُحدد النطاق: حسابان وجهاز واحد وبيانات لم تُصدّر.",
          en: "Odd-login alert confirms account compromise; scope set: two accounts, one machine, no data exported.",
        },
        examples: ["confirm", "scope", "SEV2"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "الاحتواء (Containment)",
          en: "Containment",
        },
        role: {
          ar: "وقف النزيف",
          en: "Stop the bleeding",
        },
        detail: {
          ar: "تُلغى الجلسات ويعزل الجهاز ويُجمد التصدير؛ الضرر يتوقف قبل أي تنظيف.",
          en: "Sessions revoked, machine isolated, export frozen; harm stops before any cleanup.",
        },
        examples: ["revoke", "isolate"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "الاستئصال والتعافي (Eradication & Recovery)",
          en: "Eradication & recovery",
        },
        role: {
          ar: "سبب يزال وخدمة تعود",
          en: "Cause removed, service returns",
        },
        detail: {
          ar: "تُحذف مهمة الثبات وتُعاد كلمات المرور ويُستعاد الجهاز نظيفًا تحت مراقبة مشددة أسبوعًا.",
          en: "Persistence task deleted, passwords reset, machine restored clean under close watch for a week.",
        },
        examples: ["clean", "restore", "watch"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "التعلم (Post-Incident)",
          en: "Post-incident",
        },
        role: {
          ar: "تحسين بمالك وموعد",
          en: "Owned, dated improvement",
        },
        detail: {
          ar: "قاعدة كشف جديدة وصلاحية عزل أوسع وتدريب تصيد محدث؛ الحادثة صارت نظامًا أقوى.",
          en: "New detection rule, wider isolation authority, updated phishing training; the incident became a stronger system.",
        },
        examples: ["rule", "owner", "date"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الاستعداد (Preparation)",
          en: "1 · Preparation",
        },
        body: {
          ar: "خطة وصلاحيات واتصالات ونسخ مختبرة جاهزة؛ الحادثة لن تبدأ باجتماع تعارف.",
          en: "Plan, authorities, contacts, and tested backups ready; the incident will not start with introductions.",
        },
        nodeIndex: 0,
        payload: "plan",
      },
      {
        title: {
          ar: "2 · الكشف والتحليل (Detection & Analysis)",
          en: "2 · Detection & analysis",
        },
        body: {
          ar: "تنبيه دخول غريب يتأكد اختراق حساب، ويُحدد النطاق: حسابان وجهاز واحد وبيانات لم تُصدّر.",
          en: "Odd-login alert confirms account compromise; scope set: two accounts, one machine, no data exported.",
        },
        nodeIndex: 1,
        payload: "confirm",
      },
      {
        title: {
          ar: "3 · الاحتواء (Containment)",
          en: "3 · Containment",
        },
        body: {
          ar: "تُلغى الجلسات ويعزل الجهاز ويُجمد التصدير؛ الضرر يتوقف قبل أي تنظيف.",
          en: "Sessions revoked, machine isolated, export frozen; harm stops before any cleanup.",
        },
        nodeIndex: 2,
        payload: "revoke",
      },
      {
        title: {
          ar: "4 · الاستئصال والتعافي (Eradication & Recovery)",
          en: "4 · Eradication & recovery",
        },
        body: {
          ar: "تُحذف مهمة الثبات وتُعاد كلمات المرور ويُستعاد الجهاز نظيفًا تحت مراقبة مشددة أسبوعًا.",
          en: "Persistence task deleted, passwords reset, machine restored clean under close watch for a week.",
        },
        nodeIndex: 3,
        payload: "clean",
      },
      {
        title: {
          ar: "5 · التعلم (Post-Incident)",
          en: "5 · Post-incident",
        },
        body: {
          ar: "قاعدة كشف جديدة وصلاحية عزل أوسع وتدريب تصيد محدث؛ الحادثة صارت نظامًا أقوى.",
          en: "New detection rule, wider isolation authority, updated phishing training; the incident became a stronger system.",
        },
        nodeIndex: 4,
        payload: "rule",
      },
    ],
  },
  "soc-incident-response/investigation-workflow-timeline-hypothesis": {
    title: {
      ar: "محاكاة: تحقيق من بذرة إلى نطاق (Investigation Simulation)",
      en: "Simulation: investigation from seed to scope",
    },
    intro: {
      ar: "تابع تحقيقًا يبدأ بتنبيه واحد ويتسع بمحاور بحث وفرضيات وخط زمني حتى يستقر النطاق المعروف بفجواته المعلنة.",
      en: "Follow an investigation starting from one alert, widening by pivots, hypotheses, and timeline until known scope stabilizes with declared gaps.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "بذرة أولى (First Seed)",
          en: "First seed",
        },
        role: {
          ar: "تنبيه دخول غريب",
          en: "Odd-login alert",
        },
        detail: {
          ar: "حساب محاسب دخل ليلًا من موقع غريب؛ بذرة واحدة وسؤال كبير: ما القصة الكاملة؟",
          en: "An accountant account logged in at night from a strange location; one seed, one big question: what is the full story?",
        },
        examples: ["seed", "alert"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "فرضيات (Hypotheses)",
          en: "Hypotheses",
        },
        role: {
          ar: "تفسيرات قابلة للدحض",
          en: "Refutable explanations",
        },
        detail: {
          ar: "تصيد؟ بيانات مسروقة؟ سفر شرعي؟ كل فرضية ببحث مؤكد وداحض مكتوبين قبل البحث.",
          en: "Phishing? Stolen credentials? Legitimate travel? Each hypothesis with confirming and refuting searches written first.",
        },
        examples: ["hypothesis", "evidence"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "محاور بحث (Pivots)",
          en: "Pivots",
        },
        role: {
          ar: "من حساب إلى كل ما لمسه",
          en: "Account to all it touched",
        },
        detail: {
          ar: "الحساب يقود لجهاز، والجهاز لحساب خدمة، وحساب الخدمة لخادم ملفات؛ النطاق يتسع بمنهج.",
          en: "Account leads to machine, machine to service account, service account to file server; scope widens methodically.",
        },
        examples: ["pivot", "scope"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "خط زمني (Timeline)",
          en: "Timeline",
        },
        role: {
          ar: "قصة UTC بمصادر",
          en: "UTC story with sources",
        },
        detail: {
          ar: "بريد ثم دخول ثم ثبات ثم تصدير؛ فجوة سجلات يومين معلنة بلون مختلف لا مخفية.",
          en: "Mail, login, persistence, export; a two-day log gap declared in a different color, not hidden.",
        },
        examples: ["UTC", "gaps"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "نطاق مستقر (Stable Scope)",
          en: "Stable scope",
        },
        role: {
          ar: "لا بذور جديدة",
          en: "No new seeds",
        },
        detail: {
          ar: "جولة محاور كاملة بلا بذور جديدة؛ النطاق المعروف يعلن بحدود معرفته لقرار الاحتواء.",
          en: "A full pivot round with no new seeds; known scope declared with its knowledge limits for containment decisions.",
        },
        examples: ["stable", "decision"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بذرة أولى (First Seed)",
          en: "1 · First seed",
        },
        body: {
          ar: "حساب محاسب دخل ليلًا من موقع غريب؛ بذرة واحدة وسؤال كبير: ما القصة الكاملة؟",
          en: "An accountant account logged in at night from a strange location; one seed, one big question: what is the full story?",
        },
        nodeIndex: 0,
        payload: "seed",
      },
      {
        title: {
          ar: "2 · فرضيات (Hypotheses)",
          en: "2 · Hypotheses",
        },
        body: {
          ar: "تصيد؟ بيانات مسروقة؟ سفر شرعي؟ كل فرضية ببحث مؤكد وداحض مكتوبين قبل البحث.",
          en: "Phishing? Stolen credentials? Legitimate travel? Each hypothesis with confirming and refuting searches written first.",
        },
        nodeIndex: 1,
        payload: "hypothesis",
      },
      {
        title: {
          ar: "3 · محاور بحث (Pivots)",
          en: "3 · Pivots",
        },
        body: {
          ar: "الحساب يقود لجهاز، والجهاز لحساب خدمة، وحساب الخدمة لخادم ملفات؛ النطاق يتسع بمنهج.",
          en: "Account leads to machine, machine to service account, service account to file server; scope widens methodically.",
        },
        nodeIndex: 2,
        payload: "pivot",
      },
      {
        title: {
          ar: "4 · خط زمني (Timeline)",
          en: "4 · Timeline",
        },
        body: {
          ar: "بريد ثم دخول ثم ثبات ثم تصدير؛ فجوة سجلات يومين معلنة بلون مختلف لا مخفية.",
          en: "Mail, login, persistence, export; a two-day log gap declared in a different color, not hidden.",
        },
        nodeIndex: 3,
        payload: "UTC",
      },
      {
        title: {
          ar: "5 · نطاق مستقر (Stable Scope)",
          en: "5 · Stable scope",
        },
        body: {
          ar: "جولة محاور كاملة بلا بذور جديدة؛ النطاق المعروف يعلن بحدود معرفته لقرار الاحتواء.",
          en: "A full pivot round with no new seeds; known scope declared with its knowledge limits for containment decisions.",
        },
        nodeIndex: 4,
        payload: "stable",
      },
    ],
  },
  "soc-incident-response/identity-compromise-incidents": {
    title: {
      ar: "محاكاة: اختراق حساب من إشارة إلى تعافٍ (Identity Compromise Simulation)",
      en: "Simulation: account compromise from signal to recovery",
    },
    intro: {
      ar: "تابع حسابًا يُخترق بإرهاق MFA ويثبّت قاعدة بريد، وكيف يحتويه الفريق بقتل الجلسات وفحص أبواب الثبات وبحث النطاق.",
      en: "Follow an account compromised by MFA fatigue persisting via a mail rule, and how the team contains it by killing sessions, checking persistence doors, and searching scope.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "إرهاق MFA (MFA Fatigue)",
          en: "MFA fatigue",
        },
        role: {
          ar: "طلبات موافقة ليلية",
          en: "Night approval prompts",
        },
        detail: {
          ar: "ستة طلبات لم يطلبها المستخدم؛ كلمة المرور بيد مهاجم يجرب العامل الثاني حتى موافقة خاطئة.",
          en: "Six prompts the user never requested; the password is in attacker hands trying the second factor until a wrong approval.",
        },
        examples: ["MFA", "fatigue"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "دخول غريب (Odd Login)",
          en: "Odd login",
        },
        role: {
          ar: "جهاز وموقع جديدان",
          en: "New device and location",
        },
        detail: {
          ar: "جلسة جديدة من جهاز غريب؛ سجل الهوية يربطها بطلبات MFA في قصة واحدة.",
          en: "A new session from a strange device; identity logs link it to the MFA prompts in one story.",
        },
        examples: ["new device", "impossible travel"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "ثبات خفي (Hidden Persistence)",
          en: "Hidden persistence",
        },
        role: {
          ar: "قاعدة بريد تحويل",
          en: "Mail forwarding rule",
        },
        detail: {
          ar: "قاعدة تحوّل رسائل الفواتير للخارج وتخفيها؛ باب عودة صامت إن لم يُفحص.",
          en: "A rule forwards invoice mail out and hides it; a silent return door if unchecked.",
        },
        examples: ["inbox rule", "forward"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "احتواء هوية (Identity Containment)",
          en: "Identity containment",
        },
        role: {
          ar: "جلسات تقتل وأبواب تغلق",
          en: "Sessions killed, doors closed",
        },
        detail: {
          ar: "إلغاء جلسات، إعادة تعيين بتحقق مستقل، حذف القاعدة، فحص تفويض وتطبيقات وعوامل MFA.",
          en: "Sessions revoked, reset with independent proofing, rule deleted, delegation, apps, and MFA factors checked.",
        },
        examples: ["revoke", "reset", "verify"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "نطاق ومراقبة (Scope & Watch)",
          en: "Scope & watch",
        },
        role: {
          ar: "خدمات تبحث وحساب يراقب",
          en: "Services searched, account watched",
        },
        detail: {
          ar: "بحث بريد وملفات وسحابة منذ أول إشارة، ومراقبة مشددة أسبوعًا قبل إعلان التعافي.",
          en: "Mail, files, and cloud searched since first signal; close watch for a week before declaring recovery.",
        },
        examples: ["scope", "monitor"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إرهاق MFA (MFA Fatigue)",
          en: "1 · MFA fatigue",
        },
        body: {
          ar: "ستة طلبات لم يطلبها المستخدم؛ كلمة المرور بيد مهاجم يجرب العامل الثاني حتى موافقة خاطئة.",
          en: "Six prompts the user never requested; the password is in attacker hands trying the second factor until a wrong approval.",
        },
        nodeIndex: 0,
        payload: "MFA",
      },
      {
        title: {
          ar: "2 · دخول غريب (Odd Login)",
          en: "2 · Odd login",
        },
        body: {
          ar: "جلسة جديدة من جهاز غريب؛ سجل الهوية يربطها بطلبات MFA في قصة واحدة.",
          en: "A new session from a strange device; identity logs link it to the MFA prompts in one story.",
        },
        nodeIndex: 1,
        payload: "new device",
      },
      {
        title: {
          ar: "3 · ثبات خفي (Hidden Persistence)",
          en: "3 · Hidden persistence",
        },
        body: {
          ar: "قاعدة تحوّل رسائل الفواتير للخارج وتخفيها؛ باب عودة صامت إن لم يُفحص.",
          en: "A rule forwards invoice mail out and hides it; a silent return door if unchecked.",
        },
        nodeIndex: 2,
        payload: "inbox rule",
      },
      {
        title: {
          ar: "4 · احتواء هوية (Identity Containment)",
          en: "4 · Identity containment",
        },
        body: {
          ar: "إلغاء جلسات، إعادة تعيين بتحقق مستقل، حذف القاعدة، فحص تفويض وتطبيقات وعوامل MFA.",
          en: "Sessions revoked, reset with independent proofing, rule deleted, delegation, apps, and MFA factors checked.",
        },
        nodeIndex: 3,
        payload: "revoke",
      },
      {
        title: {
          ar: "5 · نطاق ومراقبة (Scope & Watch)",
          en: "5 · Scope & watch",
        },
        body: {
          ar: "بحث بريد وملفات وسحابة منذ أول إشارة، ومراقبة مشددة أسبوعًا قبل إعلان التعافي.",
          en: "Mail, files, and cloud searched since first signal; close watch for a week before declaring recovery.",
        },
        nodeIndex: 4,
        payload: "scope",
      },
    ],
  },
  "soc-incident-response/endpoint-malware-incidents": {
    title: {
      ar: "محاكاة: تنبيه برمجية خبيثة حتى عودة آمنة (Malware Incident Simulation)",
      en: "Simulation: malware alert to safe return",
    },
    intro: {
      ar: "تابع جهاز محاسب من تنبيه EDR إلى عزل حافظ للأدلة وبحث نطاق باتجاهين وإعادة بناء نظيفة وعودة مراقبة.",
      en: "Follow an accountant's machine from EDR alert to evidence-preserving isolation, two-direction scope search, clean rebuild, and monitored return.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تنبيه EDR (EDR Alert)",
          en: "EDR alert",
        },
        role: {
          ar: "عملية غريبة واتصالات خارجية",
          en: "Strange process, outbound connections",
        },
        detail: {
          ar: "لا تشفير ظاهر، لكن اتصالات لوجهة جديدة كل عشر دقائق؛ ضرر محتمل جارٍ يحتاج قرار عزل سريع.",
          en: "No visible encryption, but connections to a new destination every ten minutes; possible ongoing harm needs a fast isolation decision.",
        },
        examples: ["EDR", "alert"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "عزل حافظ للأدلة (Evidence-Preserving Isolation)",
          en: "Evidence-preserving isolation",
        },
        role: {
          ar: "شبكة تقطع وجهاز حي",
          en: "Network cut, machine alive",
        },
        detail: {
          ar: "عزل EDR يوقف التسريب والانتشار ويبقي الذاكرة والعمليات الحية للجمع الموثق.",
          en: "EDR isolation stops leakage and spread while keeping memory and live processes for documented collection.",
        },
        examples: ["isolate", "volatile"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "نطاق باتجاهين (Two-Way Scope)",
          en: "Two-way scope",
        },
        role: {
          ar: "حسابات وأجهزة ومؤشرات",
          en: "Accounts, machines, indicators",
        },
        detail: {
          ar: "حسابات دخلت الجهاز تُعاد كلماتها، ومؤشرات الإصابة تُبحث في كل الأجهزة رجعيًا.",
          en: "Accounts that entered get password resets; infection indicators are retro-hunted across all machines.",
        },
        examples: ["pivot", "retro hunt"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "إعادة بناء نظيفة (Clean Reimage)",
          en: "Clean reimage",
        },
        role: {
          ar: "صورة موثوقة من الصفر",
          en: "Trusted image from scratch",
        },
        detail: {
          ar: "عمق الثبات يجعل التنظيف غير موثوق؛ بناء نظيف وتحديثات وحماية فعالة تراها المنصة.",
          en: "Persistence depth makes cleaning untrustworthy; clean build, updates, and active protection visible to the platform.",
        },
        examples: ["reimage", "patch"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "عودة مراقبة (Monitored Return)",
          en: "Monitored return",
        },
        role: {
          ar: "معايير قبول و14 يومًا",
          en: "Acceptance criteria, 14 days",
        },
        detail: {
          ar: "الجهاز يعود بمراقبة مشددة وسبب دخول معالج؛ أي إشارة جديدة تعيد فتح الحادثة فورًا.",
          en: "Machine returns under close monitoring with entry cause fixed; any new signal reopens the incident immediately.",
        },
        examples: ["monitor", "criteria"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تنبيه EDR (EDR Alert)",
          en: "1 · EDR alert",
        },
        body: {
          ar: "لا تشفير ظاهر، لكن اتصالات لوجهة جديدة كل عشر دقائق؛ ضرر محتمل جارٍ يحتاج قرار عزل سريع.",
          en: "No visible encryption, but connections to a new destination every ten minutes; possible ongoing harm needs a fast isolation decision.",
        },
        nodeIndex: 0,
        payload: "EDR",
      },
      {
        title: {
          ar: "2 · عزل حافظ للأدلة (Evidence-Preserving Isolation)",
          en: "2 · Evidence-preserving isolation",
        },
        body: {
          ar: "عزل EDR يوقف التسريب والانتشار ويبقي الذاكرة والعمليات الحية للجمع الموثق.",
          en: "EDR isolation stops leakage and spread while keeping memory and live processes for documented collection.",
        },
        nodeIndex: 1,
        payload: "isolate",
      },
      {
        title: {
          ar: "3 · نطاق باتجاهين (Two-Way Scope)",
          en: "3 · Two-way scope",
        },
        body: {
          ar: "حسابات دخلت الجهاز تُعاد كلماتها، ومؤشرات الإصابة تُبحث في كل الأجهزة رجعيًا.",
          en: "Accounts that entered get password resets; infection indicators are retro-hunted across all machines.",
        },
        nodeIndex: 2,
        payload: "pivot",
      },
      {
        title: {
          ar: "4 · إعادة بناء نظيفة (Clean Reimage)",
          en: "4 · Clean reimage",
        },
        body: {
          ar: "عمق الثبات يجعل التنظيف غير موثوق؛ بناء نظيف وتحديثات وحماية فعالة تراها المنصة.",
          en: "Persistence depth makes cleaning untrustworthy; clean build, updates, and active protection visible to the platform.",
        },
        nodeIndex: 3,
        payload: "reimage",
      },
      {
        title: {
          ar: "5 · عودة مراقبة (Monitored Return)",
          en: "5 · Monitored return",
        },
        body: {
          ar: "الجهاز يعود بمراقبة مشددة وسبب دخول معالج؛ أي إشارة جديدة تعيد فتح الحادثة فورًا.",
          en: "Machine returns under close monitoring with entry cause fixed; any new signal reopens the incident immediately.",
        },
        nodeIndex: 4,
        payload: "monitor",
      },
    ],
  },
  "soc-incident-response/phishing-email-incidents": {
    title: {
      ar: "محاكاة: من بلاغ واحد إلى تطهير حملة (Phishing Campaign Simulation)",
      en: "Simulation: one report to campaign purge",
    },
    intro: {
      ar: "تابع بلاغ موظف واحد وهو يكشف حملة في 214 صندوقًا، وكيف يصنف الفريق الناقرين ومدخلي البيانات ويحتوي كل فئة بمقياسها.",
      en: "Follow one employee report revealing a campaign in 214 mailboxes, and how the team classifies clickers and credential submitters, containing each category at its scale.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "بلاغ موظف (Employee Report)",
          en: "Employee report",
        },
        role: {
          ar: "ضغطة زر إبلاغ",
          en: "One report-button click",
        },
        detail: {
          ar: "رسالة مشبوهة تصل الفريق بترويساتها الكاملة في دقائق، دون نقر ودون لوم.",
          en: "A suspicious message reaches the team with full headers in minutes, without clicking and without blame.",
        },
        examples: ["report", "headers"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تحليل ترويسات (Header Analysis)",
          en: "Header analysis",
        },
        role: {
          ar: "انتحال مؤكد بالمصادقة",
          en: "Impersonation confirmed by auth",
        },
        detail: {
          ar: "مرسل غريب ومصادقة فاشلة ووجهة رابط كاذبة؛ مؤشرات بحث آمنة تستخرج دون فتح شيء.",
          en: "Strange sender, failed authentication, lying link destination; safe search indicators extracted without opening anything.",
        },
        examples: ["SPF", "DMARC"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "بحث وتطهير (Search & Purge)",
          en: "Search & purge",
        },
        role: {
          ar: "214 صندوقًا دفعة واحدة",
          en: "214 mailboxes at once",
        },
        detail: {
          ar: "بوابة البريد تجد كل النسخ وتطهرها وتحظر المؤشرات بزمن انتهاء؛ الحملة تتوقف.",
          en: "The gateway finds and purges all copies and blocks indicators with expiry; the campaign stops.",
        },
        examples: ["purge", "block"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تصنيف واحتواء (Classify & Contain)",
          en: "Classify & contain",
        },
        role: {
          ar: "كل فئة بمقياسها",
          en: "Each category at its scale",
        },
        detail: {
          ar: "ناقرون يفحصون، مدخلا بيانات يحتويان هوية كاملة، مشغّل مرفق يعزل جهازه ويحقق.",
          en: "Clickers checked, two credential submitters fully identity-contained, attachment opener's machine isolated and investigated.",
        },
        examples: ["clickers", "submitters"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "شكر وتعلم (Thanks & Learning)",
          en: "Thanks & learning",
        },
        role: {
          ar: "ثقافة إبلاغ تتقوى",
          en: "Reporting culture strengthened",
        },
        detail: {
          ar: "المبلغ يشكر علنًا والفريق يراجع لماذا مرت الحملة من البوابة؛ البلاغ التالي سيكون أسرع.",
          en: "The reporter is publicly thanked and the team reviews why the campaign passed the gateway; the next report will be faster.",
        },
        examples: ["culture", "review"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بلاغ موظف (Employee Report)",
          en: "1 · Employee report",
        },
        body: {
          ar: "رسالة مشبوهة تصل الفريق بترويساتها الكاملة في دقائق، دون نقر ودون لوم.",
          en: "A suspicious message reaches the team with full headers in minutes, without clicking and without blame.",
        },
        nodeIndex: 0,
        payload: "report",
      },
      {
        title: {
          ar: "2 · تحليل ترويسات (Header Analysis)",
          en: "2 · Header analysis",
        },
        body: {
          ar: "مرسل غريب ومصادقة فاشلة ووجهة رابط كاذبة؛ مؤشرات بحث آمنة تستخرج دون فتح شيء.",
          en: "Strange sender, failed authentication, lying link destination; safe search indicators extracted without opening anything.",
        },
        nodeIndex: 1,
        payload: "SPF",
      },
      {
        title: {
          ar: "3 · بحث وتطهير (Search & Purge)",
          en: "3 · Search & purge",
        },
        body: {
          ar: "بوابة البريد تجد كل النسخ وتطهرها وتحظر المؤشرات بزمن انتهاء؛ الحملة تتوقف.",
          en: "The gateway finds and purges all copies and blocks indicators with expiry; the campaign stops.",
        },
        nodeIndex: 2,
        payload: "purge",
      },
      {
        title: {
          ar: "4 · تصنيف واحتواء (Classify & Contain)",
          en: "4 · Classify & contain",
        },
        body: {
          ar: "ناقرون يفحصون، مدخلا بيانات يحتويان هوية كاملة، مشغّل مرفق يعزل جهازه ويحقق.",
          en: "Clickers checked, two credential submitters fully identity-contained, attachment opener's machine isolated and investigated.",
        },
        nodeIndex: 3,
        payload: "clickers",
      },
      {
        title: {
          ar: "5 · شكر وتعلم (Thanks & Learning)",
          en: "5 · Thanks & learning",
        },
        body: {
          ar: "المبلغ يشكر علنًا والفريق يراجع لماذا مرت الحملة من البوابة؛ البلاغ التالي سيكون أسرع.",
          en: "The reporter is publicly thanked and the team reviews why the campaign passed the gateway; the next report will be faster.",
        },
        nodeIndex: 4,
        payload: "culture",
      },
    ],
  },
  "soc-incident-response/network-incidents-c2-exfiltration": {
    title: {
      ar: "محاكاة: إيقاع ليلي وتسريب يوقف (Network Incident Simulation)",
      en: "Simulation: night beaconing and stopped exfiltration",
    },
    intro: {
      ar: "تابع جهازًا يتصل بإيقاع منتظم لوجهة نادرة ثم يبدأ رفعًا ضخمًا، وكيف يقرأ الفريق البيانات الوصفية ويحتوي بأضيق إجراء.",
      en: "Follow a machine connecting in regular rhythm to a rare destination then starting a huge upload, and how the team reads metadata and contains with the narrowest action.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "إيقاع منتظم (Regular Beaconing)",
          en: "Regular beaconing",
        },
        role: {
          ar: "كل 5 دقائق لوجهة نادرة",
          en: "Every 5 minutes to a rare destination",
        },
        detail: {
          ar: "اتصالات صغيرة ثابتة الحجم ليلًا ونهارًا من جهاز محاسب؛ بصمة آلية لا سلوك بشري.",
          en: "Small fixed-size connections day and night from an accountant machine; a machine fingerprint, not human behavior.",
        },
        examples: ["beacon", "rare dest"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "بيانات وصفية (Metadata Story)",
          en: "Metadata story",
        },
        role: {
          ar: "DNS وبروكسي وحجم",
          en: "DNS, proxy, volume",
        },
        detail: {
          ar: "الوجهة جديدة غير مصنفة، ولا سبب عمل للجهاز؛ السياق يحول الإيقاع إلى اشتباه C2 قوي.",
          en: "Destination new and uncategorized, no business reason for the machine; context turns rhythm into strong C2 suspicion.",
        },
        examples: ["DNS", "proxy"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "بحث شامل (Fleet Search)",
          en: "Fleet search",
        },
        role: {
          ar: "من آخر كلم الوجهة؟",
          en: "Who else talked to it?",
        },
        detail: {
          ar: "جهاز ثانٍ يكلّم الوجهة نفسها بالإيقاع نفسه؛ حملة لا مصادفة، والنطاق يتسع بمنهج.",
          en: "A second machine talks to the same destination with the same rhythm; a campaign, not coincidence, scope widens methodically.",
        },
        examples: ["pivot", "campaign"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "رفع ضخم (Huge Upload)",
          en: "Huge upload",
        },
        role: {
          ar: "تسريب محتمل يبدأ",
          en: "Possible exfiltration begins",
        },
        detail: {
          ar: "أحد الجهازين يبدأ رفع غيغابايتات لوجهة جديدة؛ الزمن صار بيانات خارجة والاحتواء يسبق التحقيق الكامل.",
          en: "One machine starts uploading gigabytes to a new destination; time becomes data leaving and containment precedes full investigation.",
        },
        examples: ["exfiltration", "baseline"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "احتواء أضيق (Narrowest Containment)",
          en: "Narrowest containment",
        },
        role: {
          ar: "حظر وجهة وعزل جهازين",
          en: "Block destination, isolate two machines",
        },
        detail: {
          ar: "حظر الوجهتين بزمن انتهاء وعزل الجهازين يحفظ العمل والأدلة، ثم تحقيق نطاق وبيانات بهدوء.",
          en: "Blocking both destinations with expiry and isolating both machines preserves work and evidence, then calm scope and data investigation.",
        },
        examples: ["block", "isolate", "expiry"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إيقاع منتظم (Regular Beaconing)",
          en: "1 · Regular beaconing",
        },
        body: {
          ar: "اتصالات صغيرة ثابتة الحجم ليلًا ونهارًا من جهاز محاسب؛ بصمة آلية لا سلوك بشري.",
          en: "Small fixed-size connections day and night from an accountant machine; a machine fingerprint, not human behavior.",
        },
        nodeIndex: 0,
        payload: "beacon",
      },
      {
        title: {
          ar: "2 · بيانات وصفية (Metadata Story)",
          en: "2 · Metadata story",
        },
        body: {
          ar: "الوجهة جديدة غير مصنفة، ولا سبب عمل للجهاز؛ السياق يحول الإيقاع إلى اشتباه C2 قوي.",
          en: "Destination new and uncategorized, no business reason for the machine; context turns rhythm into strong C2 suspicion.",
        },
        nodeIndex: 1,
        payload: "DNS",
      },
      {
        title: {
          ar: "3 · بحث شامل (Fleet Search)",
          en: "3 · Fleet search",
        },
        body: {
          ar: "جهاز ثانٍ يكلّم الوجهة نفسها بالإيقاع نفسه؛ حملة لا مصادفة، والنطاق يتسع بمنهج.",
          en: "A second machine talks to the same destination with the same rhythm; a campaign, not coincidence, scope widens methodically.",
        },
        nodeIndex: 2,
        payload: "pivot",
      },
      {
        title: {
          ar: "4 · رفع ضخم (Huge Upload)",
          en: "4 · Huge upload",
        },
        body: {
          ar: "أحد الجهازين يبدأ رفع غيغابايتات لوجهة جديدة؛ الزمن صار بيانات خارجة والاحتواء يسبق التحقيق الكامل.",
          en: "One machine starts uploading gigabytes to a new destination; time becomes data leaving and containment precedes full investigation.",
        },
        nodeIndex: 3,
        payload: "exfiltration",
      },
      {
        title: {
          ar: "5 · احتواء أضيق (Narrowest Containment)",
          en: "5 · Narrowest containment",
        },
        body: {
          ar: "حظر الوجهتين بزمن انتهاء وعزل الجهازين يحفظ العمل والأدلة، ثم تحقيق نطاق وبيانات بهدوء.",
          en: "Blocking both destinations with expiry and isolating both machines preserves work and evidence, then calm scope and data investigation.",
        },
        nodeIndex: 4,
        payload: "block",
      },
    ],
  },
  "soc-incident-response/cloud-saas-incidents": {
    title: {
      ar: "محاكاة: مفتاح مسرب ينفجر صلاحيات (Cloud Key Leak Simulation)",
      en: "Simulation: a leaked key exploding permissions",
    },
    intro: {
      ar: "تابع مفتاحًا مسربًا في مستودع شيفرة وهو يبني حساب مدير وموارد مجهولة، وكيف يحتويه الفريق بتعطيل وبحث استخدام ولقطات أدلة.",
      en: "Follow a key leaked in a code repository building an admin account and unknown resources, and how the team contains it by disabling, use-searching, and evidence snapshots.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تسريب صامت (Silent Leak)",
          en: "Silent leak",
        },
        role: {
          ar: "مفتاح في مستودع عام",
          en: "Key in a public repository",
        },
        detail: {
          ar: "مفتاح خدمة واسع الصلاحية منشور منذ أشهر؛ نافذة خطر كاملة حتى يثبت سجل التدقيق عكسها.",
          en: "A wide-permission service key published for months; full danger window until the audit log proves otherwise.",
        },
        examples: ["leak", "key"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "استغلال سريع (Fast Exploitation)",
          en: "Fast exploitation",
        },
        role: {
          ar: "حساب مدير وشبكة مفتوحة",
          en: "Admin account, open network",
        },
        detail: {
          ar: "سجل التدقيق يظهر إنشاء حساب ومنحه مديرًا وفتح قاعدة شبكة للعالم من عنوان غريب.",
          en: "Audit log shows account creation, admin grant, and a network rule opened to the world from a strange address.",
        },
        examples: ["audit", "admin"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "تعطيل فوري (Immediate Disable)",
          en: "Immediate disable",
        },
        role: {
          ar: "مفتاح وجلسات تقتل",
          en: "Key and sessions killed",
        },
        detail: {
          ar: "المفتاح يعطل والحساب الجديد يجمد والجلسات تلغى؛ نزيف الصلاحيات يتوقف قبل أي تنظيف.",
          en: "Key disabled, new account frozen, sessions revoked; permission bleed stops before any cleanup.",
        },
        examples: ["disable", "revoke"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "بحث استخدام كامل (Full Use Search)",
          en: "Full use search",
        },
        role: {
          ar: "منذ الإنشاء لا الاكتشاف",
          en: "Since creation, not discovery",
        },
        detail: {
          ar: "كل إجراءات المفتاح والحساب عبر ستة أشهر تبحث: بيانات لمست، موارد بنيت، أبواب فتحت.",
          en: "All key and account actions across six months searched: data touched, resources built, doors opened.",
        },
        examples: ["retro", "scope"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "لقطات وقرار (Snapshots & Decision)",
          en: "Snapshots & decision",
        },
        role: {
          ar: "أدلة تحفظ ثم تنظيف",
          en: "Evidence preserved, then cleanup",
        },
        detail: {
          ar: "موارد مجهولة تلتقط وتوسم وتوثق، ثم تحذف بموافقة مالك؛ كلفة وأدلة يوازنان بوعي.",
          en: "Unknown resources snapshotted, tagged, documented, then deleted with owner approval; cost and evidence consciously balanced.",
        },
        examples: ["snapshot", "tag"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تسريب صامت (Silent Leak)",
          en: "1 · Silent leak",
        },
        body: {
          ar: "مفتاح خدمة واسع الصلاحية منشور منذ أشهر؛ نافذة خطر كاملة حتى يثبت سجل التدقيق عكسها.",
          en: "A wide-permission service key published for months; full danger window until the audit log proves otherwise.",
        },
        nodeIndex: 0,
        payload: "leak",
      },
      {
        title: {
          ar: "2 · استغلال سريع (Fast Exploitation)",
          en: "2 · Fast exploitation",
        },
        body: {
          ar: "سجل التدقيق يظهر إنشاء حساب ومنحه مديرًا وفتح قاعدة شبكة للعالم من عنوان غريب.",
          en: "Audit log shows account creation, admin grant, and a network rule opened to the world from a strange address.",
        },
        nodeIndex: 1,
        payload: "audit",
      },
      {
        title: {
          ar: "3 · تعطيل فوري (Immediate Disable)",
          en: "3 · Immediate disable",
        },
        body: {
          ar: "المفتاح يعطل والحساب الجديد يجمد والجلسات تلغى؛ نزيف الصلاحيات يتوقف قبل أي تنظيف.",
          en: "Key disabled, new account frozen, sessions revoked; permission bleed stops before any cleanup.",
        },
        nodeIndex: 2,
        payload: "disable",
      },
      {
        title: {
          ar: "4 · بحث استخدام كامل (Full Use Search)",
          en: "4 · Full use search",
        },
        body: {
          ar: "كل إجراءات المفتاح والحساب عبر ستة أشهر تبحث: بيانات لمست، موارد بنيت، أبواب فتحت.",
          en: "All key and account actions across six months searched: data touched, resources built, doors opened.",
        },
        nodeIndex: 3,
        payload: "retro",
      },
      {
        title: {
          ar: "5 · لقطات وقرار (Snapshots & Decision)",
          en: "5 · Snapshots & decision",
        },
        body: {
          ar: "موارد مجهولة تلتقط وتوسم وتوثق، ثم تحذف بموافقة مالك؛ كلفة وأدلة يوازنان بوعي.",
          en: "Unknown resources snapshotted, tagged, documented, then deleted with owner approval; cost and evidence consciously balanced.",
        },
        nodeIndex: 4,
        payload: "snapshot",
      },
    ],
  },
  "soc-incident-response/containment-eradication-recovery-decisions": {
    title: {
      ar: "محاكاة: مقايضات تحت النار (Trade-off Simulation)",
      en: "Simulation: trade-offs under fire",
    },
    intro: {
      ar: "تابع خادم طلبات وحيدًا مشتبهًا في ذروة مبيعات، وكيف يوازن الفريق بين شلل خدمة وانتشار ضرر وأدلة باحتواء متدرج وسجل قرارات.",
      en: "Follow a sole orders server suspected at sales peak, and how the team balances service paralysis, harm spread, and evidence with graduated containment and a decision log.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "اشتباه نشط (Active Suspicion)",
          en: "Active suspicion",
        },
        role: {
          ar: "اتصالات غريبة وحساب جديد",
          en: "Strange connections, new account",
        },
        detail: {
          ar: "خادم طلبات وحيد في ذروة مبيعات يظهر إشارات اختراق نشط؛ كل خيار له ثمن فوري.",
          en: "A sole orders server at sales peak shows active-compromise signals; every option has an immediate price.",
        },
        examples: ["peak", "suspect"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "بدائل معلنة (Declared Alternatives)",
          en: "Declared alternatives",
        },
        role: {
          ar: "إيقاف كامل أم عزل وبديل",
          en: "Full stop vs isolate-and-replace",
        },
        detail: {
          ar: "إيقاف كامل شلل مؤكد واحتواء مؤكد؛ عزل مع بديل نظيف انقطاع قصير وأدلة محفوظة ومراقبة مشددة.",
          en: "Full stop is certain outage and certain containment; isolation with clean replacement is brief interruption, preserved evidence, close monitoring.",
        },
        examples: ["alternatives", "trade-off"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "قرار بصلاحية (Authorized Decision)",
          en: "Authorized decision",
        },
        role: {
          ar: "قائد ومالك عمل معًا",
          en: "Commander and business owner together",
        },
        detail: {
          ar: "القرار يوثق بمعلومات متاحة ومجهولة ومقايضة واعية وشرط مراجعة فوري عند إشارة جديدة.",
          en: "Decision documented with known/unknown information, conscious trade-off, and immediate review condition on new signal.",
        },
        examples: ["decision log", "authority"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "احتواء متدرج (Graduated Containment)",
          en: "Graduated containment",
        },
        role: {
          ar: "قصير يوقف وطويل يبقي عملًا",
          en: "Short stops, long keeps work",
        },
        detail: {
          ar: "الأصلي يعزل للأدلة، والبديل النظيف يخدم العمل بمراقبة حساسة؛ لا شلل طويل ولا عودة متسرعة.",
          en: "Original isolated for evidence, clean replacement serves work under sensitive monitoring; no long paralysis, no hasty return.",
        },
        examples: ["short", "long"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "انتقال بمعايير (Criteria Transition)",
          en: "Criteria transition",
        },
        role: {
          ar: "نطاق مستقر ومراقبة جاهزة",
          en: "Stable scope, monitoring ready",
        },
        detail: {
          ar: "عند استقرار النطاق وإزالة السبب وجهوزية المراقبة تعلن العودة الكاملة بشرط إعادة فتح معلن.",
          en: "When scope stabilizes, cause is removed, and monitoring is ready, full return is declared with a stated reopen condition.",
        },
        examples: ["criteria", "reopen"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اشتباه نشط (Active Suspicion)",
          en: "1 · Active suspicion",
        },
        body: {
          ar: "خادم طلبات وحيد في ذروة مبيعات يظهر إشارات اختراق نشط؛ كل خيار له ثمن فوري.",
          en: "A sole orders server at sales peak shows active-compromise signals; every option has an immediate price.",
        },
        nodeIndex: 0,
        payload: "peak",
      },
      {
        title: {
          ar: "2 · بدائل معلنة (Declared Alternatives)",
          en: "2 · Declared alternatives",
        },
        body: {
          ar: "إيقاف كامل شلل مؤكد واحتواء مؤكد؛ عزل مع بديل نظيف انقطاع قصير وأدلة محفوظة ومراقبة مشددة.",
          en: "Full stop is certain outage and certain containment; isolation with clean replacement is brief interruption, preserved evidence, close monitoring.",
        },
        nodeIndex: 1,
        payload: "alternatives",
      },
      {
        title: {
          ar: "3 · قرار بصلاحية (Authorized Decision)",
          en: "3 · Authorized decision",
        },
        body: {
          ar: "القرار يوثق بمعلومات متاحة ومجهولة ومقايضة واعية وشرط مراجعة فوري عند إشارة جديدة.",
          en: "Decision documented with known/unknown information, conscious trade-off, and immediate review condition on new signal.",
        },
        nodeIndex: 2,
        payload: "decision log",
      },
      {
        title: {
          ar: "4 · احتواء متدرج (Graduated Containment)",
          en: "4 · Graduated containment",
        },
        body: {
          ar: "الأصلي يعزل للأدلة، والبديل النظيف يخدم العمل بمراقبة حساسة؛ لا شلل طويل ولا عودة متسرعة.",
          en: "Original isolated for evidence, clean replacement serves work under sensitive monitoring; no long paralysis, no hasty return.",
        },
        nodeIndex: 3,
        payload: "short",
      },
      {
        title: {
          ar: "5 · انتقال بمعايير (Criteria Transition)",
          en: "5 · Criteria transition",
        },
        body: {
          ar: "عند استقرار النطاق وإزالة السبب وجهوزية المراقبة تعلن العودة الكاملة بشرط إعادة فتح معلن.",
          en: "When scope stabilizes, cause is removed, and monitoring is ready, full return is declared with a stated reopen condition.",
        },
        nodeIndex: 4,
        payload: "criteria",
      },
    ],
  },
  "soc-incident-response/digital-forensics-chain-of-custody": {
    title: {
      ar: "محاكاة: دليل من مسرح إلى مخزن (Evidence Custody Simulation)",
      en: "Simulation: evidence from scene to vault",
    },
    intro: {
      ar: "تابع جهازًا مشتبهًا من لحظة عزله إلى نسخة جنائية ببصمة متحقق منها وسلسلة حيازة بلا فجوات حتى مخزن أدلة مدقق الوصول.",
      en: "Follow a suspect machine from isolation to hash-verified forensic copy and gapless custody chain into an access-audited evidence vault.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مسرح أول (First Scene)",
          en: "First scene",
        },
        role: {
          ar: "صورة وتوثيق قبل لمس",
          en: "Photo and document before touching",
        },
        detail: {
          ar: "حالة الجهاز واتصالاته وشاشته توثق بوقت UTC قبل أي إجراء؛ الحالة الأولى لا تعود أبدًا.",
          en: "Machine state, connections, and screen documented in UTC before any action; first state never returns.",
        },
        examples: ["photo", "UTC"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "جمع متطاير (Volatile Collection)",
          en: "Volatile collection",
        },
        role: {
          ar: "ذاكرة وعمليات حية أولًا",
          en: "Memory and live processes first",
        },
        detail: {
          ar: "اتصالات وعمليات وذاكرة تجمع بأدوات موثقة قبل أي إطفاء أو إعادة تشغيل يمحوها.",
          en: "Connections, processes, and memory collected with documented tools before any power-off or reboot erases them.",
        },
        examples: ["memory", "live"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "نسخة جنائية (Forensic Image)",
          en: "Forensic image",
        },
        role: {
          ar: "مطابقة بتًا ببت",
          en: "Bit-for-bit copy",
        },
        detail: {
          ar: "قرص الجهاز ينسخ جنائيًا وبصمة SHA-256 تقارن بين أصل ونسخة؛ التحليل على النسخة وحدها.",
          en: "Machine disk forensically imaged and SHA-256 compared between original and copy; analysis on copy only.",
        },
        examples: ["image", "SHA256"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "سلسلة حيازة (Chain of Custody)",
          en: "Chain of custody",
        },
        role: {
          ar: "كل يد بتوقيع ووقت",
          en: "Every hand signed and timed",
        },
        detail: {
          ar: "من جمع ومتى وبأي أداة وأين حفظ وكل انتقال لاحق؛ لا فجوة تشكك في الدليل كله.",
          en: "Who collected, when, with what tool, where stored, every later transfer; no gap doubting the whole evidence.",
        },
        examples: ["custody", "signed"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "مخزن مدقق (Audited Vault)",
          en: "Audited vault",
        },
        role: {
          ar: "حفظ ضيق الصلاحية",
          en: "Narrow-permission storage",
        },
        detail: {
          ar: "أصل مختوم ونسخ منفصلة ووصول مدقق؛ دليل يصمد أمام تدقيق أو نزاع بعد أشهر.",
          en: "Sealed original, separate copies, audited access; evidence withstands audit or dispute months later.",
        },
        examples: ["vault", "audit"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مسرح أول (First Scene)",
          en: "1 · First scene",
        },
        body: {
          ar: "حالة الجهاز واتصالاته وشاشته توثق بوقت UTC قبل أي إجراء؛ الحالة الأولى لا تعود أبدًا.",
          en: "Machine state, connections, and screen documented in UTC before any action; first state never returns.",
        },
        nodeIndex: 0,
        payload: "photo",
      },
      {
        title: {
          ar: "2 · جمع متطاير (Volatile Collection)",
          en: "2 · Volatile collection",
        },
        body: {
          ar: "اتصالات وعمليات وذاكرة تجمع بأدوات موثقة قبل أي إطفاء أو إعادة تشغيل يمحوها.",
          en: "Connections, processes, and memory collected with documented tools before any power-off or reboot erases them.",
        },
        nodeIndex: 1,
        payload: "memory",
      },
      {
        title: {
          ar: "3 · نسخة جنائية (Forensic Image)",
          en: "3 · Forensic image",
        },
        body: {
          ar: "قرص الجهاز ينسخ جنائيًا وبصمة SHA-256 تقارن بين أصل ونسخة؛ التحليل على النسخة وحدها.",
          en: "Machine disk forensically imaged and SHA-256 compared between original and copy; analysis on copy only.",
        },
        nodeIndex: 2,
        payload: "image",
      },
      {
        title: {
          ar: "4 · سلسلة حيازة (Chain of Custody)",
          en: "4 · Chain of custody",
        },
        body: {
          ar: "من جمع ومتى وبأي أداة وأين حفظ وكل انتقال لاحق؛ لا فجوة تشكك في الدليل كله.",
          en: "Who collected, when, with what tool, where stored, every later transfer; no gap doubting the whole evidence.",
        },
        nodeIndex: 3,
        payload: "custody",
      },
      {
        title: {
          ar: "5 · مخزن مدقق (Audited Vault)",
          en: "5 · Audited vault",
        },
        body: {
          ar: "أصل مختوم ونسخ منفصلة ووصول مدقق؛ دليل يصمد أمام تدقيق أو نزاع بعد أشهر.",
          en: "Sealed original, separate copies, audited access; evidence withstands audit or dispute months later.",
        },
        nodeIndex: 4,
        payload: "vault",
      },
    ],
  },
  "soc-incident-response/incident-communications-legal-ransomware-governance": {
    title: {
      ar: "محاكاة: تواصل حادثة تحت ضغط (Incident Communication Simulation)",
      en: "Simulation: incident communication under pressure",
    },
    intro: {
      ar: "تابع حادثة حسابات مخترقة من أول تحديث داخلي إلى إخطار تنظيمي بموعد قانوني وتحديث عملاء صادق بمجهولات معلنة.",
      en: "Follow a compromised-accounts incident from first internal update to legally-timed regulatory notification and honest customer update with declared unknowns.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "علم وتصنيف (Awareness & Classification)",
          en: "Awareness & classification",
        },
        role: {
          ar: "ساعة الالتزامات تبدأ",
          en: "Obligation clock starts",
        },
        detail: {
          ar: "لحظة العلم بالحادثة وخطورتها توثق بدقة؛ مواعيد إخطار قانونية وتعاقدية تبدأ غالبًا من هنا.",
          en: "Incident awareness moment and severity documented precisely; legal and contractual notification deadlines often start here.",
        },
        examples: ["awareness", "deadline"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "خطة جمهور (Audience Plan)",
          en: "Audience plan",
        },
        role: {
          ar: "رسالة وإيقاع لكل فئة",
          en: "Message and cadence per group",
        },
        detail: {
          ar: "تقنيون وإدارة وموظفون وعملاء وجهات تنظيمية؛ قناة رسمية واحدة ومتحدث معين لكل فئة.",
          en: "Technical, management, employees, customers, regulators; one official channel and designated spokesperson per group.",
        },
        examples: ["audience", "cadence"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "تحديث صادق (Honest Update)",
          en: "Honest update",
        },
        role: {
          ar: "حقائق ومجهولات وفعل",
          en: "Facts, unknowns, action",
        },
        detail: {
          ar: "ما نعرفه وما لا نعرفه وما نفعله ومتى التحديث التالي؛ لا تطمين مطلق قبل اكتمال النطاق.",
          en: "What we know, do not know, are doing, and next update time; no absolute reassurance before scope completes.",
        },
        examples: ["facts", "unknowns"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "إخطار بموعد (Timed Notification)",
          en: "Timed notification",
        },
        role: {
          ar: "قانوني لا مزاجي",
          en: "Legal, not mood-based",
        },
        detail: {
          ar: "جهة تنظيمية وعملاء تعاقديون يخطرون بمواعيدهم بمشورة قانونية ومحتوى معروف ومجهول معلن.",
          en: "Regulator and contractual customers notified by their deadlines with legal counsel, known content, declared unknowns.",
        },
        examples: ["regulator", "legal"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "اتساق وثقة (Consistency & Trust)",
          en: "Consistency & trust",
        },
        role: {
          ar: "رسالة واحدة عبر الزمن",
          en: "One message across time",
        },
        detail: {
          ar: "أسئلة معتمدة موثقة وتحديثات مجدولة ولو بلا جديد؛ فراغ لا تملؤه إشاعة.",
          en: "Documented approved Q&A and scheduled updates even without news; no vacuum for rumor to fill.",
        },
        examples: ["consistency", "trust"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · علم وتصنيف (Awareness & Classification)",
          en: "1 · Awareness & classification",
        },
        body: {
          ar: "لحظة العلم بالحادثة وخطورتها توثق بدقة؛ مواعيد إخطار قانونية وتعاقدية تبدأ غالبًا من هنا.",
          en: "Incident awareness moment and severity documented precisely; legal and contractual notification deadlines often start here.",
        },
        nodeIndex: 0,
        payload: "awareness",
      },
      {
        title: {
          ar: "2 · خطة جمهور (Audience Plan)",
          en: "2 · Audience plan",
        },
        body: {
          ar: "تقنيون وإدارة وموظفون وعملاء وجهات تنظيمية؛ قناة رسمية واحدة ومتحدث معين لكل فئة.",
          en: "Technical, management, employees, customers, regulators; one official channel and designated spokesperson per group.",
        },
        nodeIndex: 1,
        payload: "audience",
      },
      {
        title: {
          ar: "3 · تحديث صادق (Honest Update)",
          en: "3 · Honest update",
        },
        body: {
          ar: "ما نعرفه وما لا نعرفه وما نفعله ومتى التحديث التالي؛ لا تطمين مطلق قبل اكتمال النطاق.",
          en: "What we know, do not know, are doing, and next update time; no absolute reassurance before scope completes.",
        },
        nodeIndex: 2,
        payload: "facts",
      },
      {
        title: {
          ar: "4 · إخطار بموعد (Timed Notification)",
          en: "4 · Timed notification",
        },
        body: {
          ar: "جهة تنظيمية وعملاء تعاقديون يخطرون بمواعيدهم بمشورة قانونية ومحتوى معروف ومجهول معلن.",
          en: "Regulator and contractual customers notified by their deadlines with legal counsel, known content, declared unknowns.",
        },
        nodeIndex: 3,
        payload: "regulator",
      },
      {
        title: {
          ar: "5 · اتساق وثقة (Consistency & Trust)",
          en: "5 · Consistency & trust",
        },
        body: {
          ar: "أسئلة معتمدة موثقة وتحديثات مجدولة ولو بلا جديد؛ فراغ لا تملؤه إشاعة.",
          en: "Documented approved Q&A and scheduled updates even without news; no vacuum for rumor to fill.",
        },
        nodeIndex: 4,
        payload: "consistency",
      },
    ],
  },
  "soc-incident-response/playbooks-tabletop-exercises": {
    title: {
      ar: "محاكاة: تمرين محاكاة يكشف فجوة صلاحية (Tabletop Simulation)",
      en: "Simulation: a tabletop revealing an authority gap",
    },
    intro: {
      ar: "تابع تمرين فدية ليلي بحقنات متدرجة يكشف أن لا أحد يعرف من يخطر الجهة التنظيمية، وكيف تتحول الفجوة لتحسين مالك قبل حادثة حقيقية.",
      en: "Follow a night ransomware tabletop with graduated injects revealing nobody knows who notifies the regulator, and how the gap becomes an owned improvement before a real incident.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "هدف قياس (Measurement Objective)",
          en: "Measurement objective",
        },
        role: {
          ar: "قرار عزل وإخطار",
          en: "Isolation and notification decisions",
        },
        detail: {
          ar: "التمرين يقيس زمن قرار العزل ووضوح صلاحية الإخطار؛ هدفان فقط بدقة لا كل شيء بسطحية.",
          en: "Exercise measures isolation decision time and notification authority clarity; two objectives precisely, not everything shallowly.",
        },
        examples: ["objective", "measure"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "حقنة أولى (First Inject)",
          en: "First inject",
        },
        role: {
          ar: "تشفير خادم ملفات ليلًا",
          en: "File-server encryption at night",
        },
        detail: {
          ar: "مناوبة ليلية تقرر عزلًا بصلاحيتها المعلنة في 12 دقيقة؛ أول مقياس ينجح.",
          en: "Night shift decides isolation under declared authority in 12 minutes; first metric succeeds.",
        },
        examples: ["inject", "isolate"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "تصعيد نطاق (Scope Escalation)",
          en: "Scope escalation",
        },
        role: {
          ar: "ثلاثة خوادم ونسخ مجهولة",
          en: "Three servers, backups unknown",
        },
        detail: {
          ar: "حقنة توسع النطاق وتسأل عن نسخ مختبرة؛ فريق يكتشف أن آخر اختبار استعادة قبل سنة.",
          en: "Inject widens scope and asks about tested backups; team discovers last restore test was a year ago.",
        },
        examples: ["scope", "backups"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "فجوة صلاحية (Authority Gap)",
          en: "Authority gap",
        },
        role: {
          ar: "من يخطر الجهة التنظيمية؟",
          en: "Who notifies the regulator?",
        },
        detail: {
          ar: "موعد قانوني يقترب ولا مالك إخطار معلن؛ صمت محرج في تمرين رخيص بدل أزمة حقيقية غالية.",
          en: "Legal deadline approaches with no declared notification owner; embarrassing silence in a cheap exercise instead of an expensive real crisis.",
        },
        examples: ["gap", "legal"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تحسين مالك (Owned Improvement)",
          en: "Owned improvement",
        },
        role: {
          ar: "صلاحية ودليل محدثان",
          en: "Authority and playbook updated",
        },
        detail: {
          ar: "مالك إخطار يعين ودليل يحدث واختبار استعادة يجدول بمواعيد؛ الفجوة أغلقت قبل مهاجم حقيقي.",
          en: "Notification owner assigned, playbook updated, restore test scheduled with dates; gap closed before a real attacker.",
        },
        examples: ["owner", "date", "update"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هدف قياس (Measurement Objective)",
          en: "1 · Measurement objective",
        },
        body: {
          ar: "التمرين يقيس زمن قرار العزل ووضوح صلاحية الإخطار؛ هدفان فقط بدقة لا كل شيء بسطحية.",
          en: "Exercise measures isolation decision time and notification authority clarity; two objectives precisely, not everything shallowly.",
        },
        nodeIndex: 0,
        payload: "objective",
      },
      {
        title: {
          ar: "2 · حقنة أولى (First Inject)",
          en: "2 · First inject",
        },
        body: {
          ar: "مناوبة ليلية تقرر عزلًا بصلاحيتها المعلنة في 12 دقيقة؛ أول مقياس ينجح.",
          en: "Night shift decides isolation under declared authority in 12 minutes; first metric succeeds.",
        },
        nodeIndex: 1,
        payload: "inject",
      },
      {
        title: {
          ar: "3 · تصعيد نطاق (Scope Escalation)",
          en: "3 · Scope escalation",
        },
        body: {
          ar: "حقنة توسع النطاق وتسأل عن نسخ مختبرة؛ فريق يكتشف أن آخر اختبار استعادة قبل سنة.",
          en: "Inject widens scope and asks about tested backups; team discovers last restore test was a year ago.",
        },
        nodeIndex: 2,
        payload: "scope",
      },
      {
        title: {
          ar: "4 · فجوة صلاحية (Authority Gap)",
          en: "4 · Authority gap",
        },
        body: {
          ar: "موعد قانوني يقترب ولا مالك إخطار معلن؛ صمت محرج في تمرين رخيص بدل أزمة حقيقية غالية.",
          en: "Legal deadline approaches with no declared notification owner; embarrassing silence in a cheap exercise instead of an expensive real crisis.",
        },
        nodeIndex: 3,
        payload: "gap",
      },
      {
        title: {
          ar: "5 · تحسين مالك (Owned Improvement)",
          en: "5 · Owned improvement",
        },
        body: {
          ar: "مالك إخطار يعين ودليل يحدث واختبار استعادة يجدول بمواعيد؛ الفجوة أغلقت قبل مهاجم حقيقي.",
          en: "Notification owner assigned, playbook updated, restore test scheduled with dates; gap closed before a real attacker.",
        },
        nodeIndex: 4,
        payload: "owner",
      },
    ],
  },
  "soc-incident-response/soc-metrics-maturity-improvement": {
    title: {
      ar: "محاكاة: بطاقة مقاييس تكشف قصة (Metrics Simulation)",
      en: "Simulation: a scorecard revealing a story",
    },
    intro: {
      ar: "تابع شهرًا في مركز عمليات حيث يتحسن زمن الإغلاق ظاهريًا بينما تنهار دقة قاعدة جديدة ويتعب الفريق، وكيف تقرأ البطاقة المتوازنة القصة كاملة.",
      en: "Follow a SOC month where closing time apparently improves while a new rule's precision collapses and the team tires, and how the balanced scorecard reads the full story.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "احتفال مبكر (Early Celebration)",
          en: "Early celebration",
        },
        role: {
          ar: "إغلاقات قياسية",
          en: "Record closures",
        },
        detail: {
          ar: "عدد تنبيهات مغلقة يقفز بعد قاعدة جديدة؛ إدارة تحتفل برقم واحد لامع.",
          en: "Closed-alert count jumps after a new rule; management celebrates one shiny number.",
        },
        examples: ["closed", "record"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "جودة تنهار (Quality Collapses)",
          en: "Quality collapses",
        },
        role: {
          ar: "دقة قاعدة 2%",
          en: "Rule precision 2%",
        },
        detail: {
          ar: "بطاقة متوازنة تظهر دقة القاعدة الجديدة 2% وتوثيق إغلاق متراجعًا؛ سرعة كانت إغلاقًا أعمى.",
          en: "Balanced card shows new rule precision 2% and documented closes falling; speed was blind closing.",
        },
        examples: ["precision", "quality"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "فريق يتعب (Team Tires)",
          en: "Team tires",
        },
        role: {
          ar: "ساعات إضافية ودقة قرار",
          en: "Overtime and decision precision",
        },
        detail: {
          ar: "مناوبات مرهقة بصخب القاعدة ودقة فرز تنخفض؛ إرهاق يظهر في أرقام قبل استقالات.",
          en: "Shifts exhausted by rule noise, triage precision falling; burnout appears in numbers before resignations.",
        },
        examples: ["burnout", "overtime"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "ضبط وقياس (Tune & Measure)",
          en: "Tune & measure",
        },
        role: {
          ar: "سياق يرفع الدقة",
          en: "Context raises precision",
        },
        detail: {
          ar: "القاعدة تضبط بسياق أصل وجهاز فترتفع دقتها ويهدأ صخب المناوبة دون قتل إشارة حقيقية.",
          en: "Rule tuned with asset/device context, precision rises and shift noise calms without killing true signal.",
        },
        examples: ["tuning", "context"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "نضج يبنى (Maturity Built)",
          en: "Maturity built",
        },
        role: {
          ar: "قرارات بمقاييس صادقة",
          en: "Decisions by honest metrics",
        },
        detail: {
          ar: "بطاقة شهرية بزمن وجودة وتغطية وصحة توجه استثمارًا تاليًا لعنق زجاجة حقيقي لا رقم لامع.",
          en: "Monthly card of time, quality, coverage, health directs next investment to a real bottleneck, not a shiny number.",
        },
        examples: ["scorecard", "maturity"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · احتفال مبكر (Early Celebration)",
          en: "1 · Early celebration",
        },
        body: {
          ar: "عدد تنبيهات مغلقة يقفز بعد قاعدة جديدة؛ إدارة تحتفل برقم واحد لامع.",
          en: "Closed-alert count jumps after a new rule; management celebrates one shiny number.",
        },
        nodeIndex: 0,
        payload: "closed",
      },
      {
        title: {
          ar: "2 · جودة تنهار (Quality Collapses)",
          en: "2 · Quality collapses",
        },
        body: {
          ar: "بطاقة متوازنة تظهر دقة القاعدة الجديدة 2% وتوثيق إغلاق متراجعًا؛ سرعة كانت إغلاقًا أعمى.",
          en: "Balanced card shows new rule precision 2% and documented closes falling; speed was blind closing.",
        },
        nodeIndex: 1,
        payload: "precision",
      },
      {
        title: {
          ar: "3 · فريق يتعب (Team Tires)",
          en: "3 · Team tires",
        },
        body: {
          ar: "مناوبات مرهقة بصخب القاعدة ودقة فرز تنخفض؛ إرهاق يظهر في أرقام قبل استقالات.",
          en: "Shifts exhausted by rule noise, triage precision falling; burnout appears in numbers before resignations.",
        },
        nodeIndex: 2,
        payload: "burnout",
      },
      {
        title: {
          ar: "4 · ضبط وقياس (Tune & Measure)",
          en: "4 · Tune & measure",
        },
        body: {
          ar: "القاعدة تضبط بسياق أصل وجهاز فترتفع دقتها ويهدأ صخب المناوبة دون قتل إشارة حقيقية.",
          en: "Rule tuned with asset/device context, precision rises and shift noise calms without killing true signal.",
        },
        nodeIndex: 3,
        payload: "tuning",
      },
      {
        title: {
          ar: "5 · نضج يبنى (Maturity Built)",
          en: "5 · Maturity built",
        },
        body: {
          ar: "بطاقة شهرية بزمن وجودة وتغطية وصحة توجه استثمارًا تاليًا لعنق زجاجة حقيقي لا رقم لامع.",
          en: "Monthly card of time, quality, coverage, health directs next investment to a real bottleneck, not a shiny number.",
        },
        nodeIndex: 4,
        payload: "scorecard",
      },
    ],
  },
  "soc-incident-response/home-soc-lab-career-portfolio": {
    title: {
      ar: "محاكاة: مختبر منزلي يبني مهارة ومعرضًا (Home Lab Simulation)",
      en: "Simulation: home lab building skill and portfolio",
    },
    intro: {
      ar: "تابع مختبرًا معزولًا صغيرًا من أول قاعدة كشف إلى تحقيق أسبوعي موثق وقطعة معرض أعمال تفتح باب مقابلة مهنية.",
      en: "Follow a small isolated lab from first detection rule to weekly documented investigation and a portfolio piece opening a professional interview door.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "عزل آمن (Safe Isolation)",
          en: "Safe isolation",
        },
        role: {
          ar: "شبكة افتراضية منفصلة",
          en: "Separate virtual network",
        },
        detail: {
          ar: "مختبر بلا جسر لأجهزة حقيقية وأسرار فعلية؛ سلامة وقانونية قبل أي واقعية.",
          en: "Lab with no bridge to real machines or actual secrets; safety and legality before any realism.",
        },
        examples: ["isolated", "synthetic"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "أداة مفتوحة (Open Tool)",
          en: "Open tool",
        },
        role: {
          ar: "سجلات وقواعد وتنبيهات",
          en: "Logs, rules, alerts",
        },
        detail: {
          ar: "خادم Wazuh يجمع سجلات جهازين افتراضيين؛ تجربة قريبة من عمل حقيقي بكلفة صفر.",
          en: "Wazuh server collects two virtual machines' logs; experience close to real work at zero cost.",
        },
        examples: ["Wazuh", "logs"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "سيناريو دفاعي (Defensive Scenario)",
          en: "Defensive scenario",
        },
        role: {
          ar: "دخول فاشل تدريبي",
          en: "Practice failed logins",
        },
        detail: {
          ar: "نشاط مشروع على حساب مختبر يطلق تنبيهًا؛ كشف وتحقيق واحتواء كحادثة كاملة بلا أدوات هجومية.",
          en: "Legitimate activity on a lab account fires an alert; detection, investigation, containment as a full incident with no offensive tooling.",
        },
        examples: ["scenario", "alert"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تحقيق موثق (Documented Investigation)",
          en: "Documented investigation",
        },
        role: {
          ar: "فرضيات وخط زمني وقرار",
          en: "Hypotheses, timeline, decision",
        },
        detail: {
          ar: "تقرير بحقائق ومجهولات ومقايضة احتواء ودروس؛ مهارة تبنى بانتظام أسبوعي صغير.",
          en: "Report with facts, unknowns, containment trade-off, lessons; skill built by small weekly regularity.",
        },
        examples: ["report", "timeline"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "معرض ومقابلة (Portfolio & Interview)",
          en: "Portfolio & interview",
        },
        role: {
          ar: "قصة قرار منقحة",
          en: "Redacted decision story",
        },
        detail: {
          ar: "قطعة معرض منقحة تروى في مقابلة بصدق حدود وخطة تعلم؛ حكم مهني يثبت لا قائمة أدوات.",
          en: "Redacted portfolio piece told in interview with honest limits and learning plan; professional judgment proven, not a tool list.",
        },
        examples: ["portfolio", "career"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عزل آمن (Safe Isolation)",
          en: "1 · Safe isolation",
        },
        body: {
          ar: "مختبر بلا جسر لأجهزة حقيقية وأسرار فعلية؛ سلامة وقانونية قبل أي واقعية.",
          en: "Lab with no bridge to real machines or actual secrets; safety and legality before any realism.",
        },
        nodeIndex: 0,
        payload: "isolated",
      },
      {
        title: {
          ar: "2 · أداة مفتوحة (Open Tool)",
          en: "2 · Open tool",
        },
        body: {
          ar: "خادم Wazuh يجمع سجلات جهازين افتراضيين؛ تجربة قريبة من عمل حقيقي بكلفة صفر.",
          en: "Wazuh server collects two virtual machines' logs; experience close to real work at zero cost.",
        },
        nodeIndex: 1,
        payload: "Wazuh",
      },
      {
        title: {
          ar: "3 · سيناريو دفاعي (Defensive Scenario)",
          en: "3 · Defensive scenario",
        },
        body: {
          ar: "نشاط مشروع على حساب مختبر يطلق تنبيهًا؛ كشف وتحقيق واحتواء كحادثة كاملة بلا أدوات هجومية.",
          en: "Legitimate activity on a lab account fires an alert; detection, investigation, containment as a full incident with no offensive tooling.",
        },
        nodeIndex: 2,
        payload: "scenario",
      },
      {
        title: {
          ar: "4 · تحقيق موثق (Documented Investigation)",
          en: "4 · Documented investigation",
        },
        body: {
          ar: "تقرير بحقائق ومجهولات ومقايضة احتواء ودروس؛ مهارة تبنى بانتظام أسبوعي صغير.",
          en: "Report with facts, unknowns, containment trade-off, lessons; skill built by small weekly regularity.",
        },
        nodeIndex: 3,
        payload: "report",
      },
      {
        title: {
          ar: "5 · معرض ومقابلة (Portfolio & Interview)",
          en: "5 · Portfolio & interview",
        },
        body: {
          ar: "قطعة معرض منقحة تروى في مقابلة بصدق حدود وخطة تعلم؛ حكم مهني يثبت لا قائمة أدوات.",
          en: "Redacted portfolio piece told in interview with honest limits and learning plan; professional judgment proven, not a tool list.",
        },
        nodeIndex: 4,
        payload: "portfolio",
      },
    ],
  },
  "soc-incident-response/capstone-full-incident-simulation": {
    title: {
      ar: "محاكاة المشروع الختامي: حادثة متصاعدة كاملة (Capstone Simulation)",
      en: "Capstone simulation: a full escalating incident",
    },
    intro: {
      ar: "شغّل محاكاة المشروع الختامي من تنبيه هوية فجر الاثنين عبر تصيد وجهاز مصاب وتسريب محتمل إلى تواصل صادق وتعلم منظم بروبرك 100.",
      en: "Play the capstone simulation from Monday-dawn identity alert through phishing, infected machine, and possible exfiltration to honest communication and organized learning under a 100-point rubric.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تنبيه هوية (Identity Alert)",
          en: "Identity alert",
        },
        role: {
          ar: "دخول مستحيل السفر فجرًا",
          en: "Impossible-travel login at dawn",
        },
        detail: {
          ar: "حساب محاسب يدخل من موقع مستحيل بجهاز جديد؛ فرضيات تفتح وجلسات تقتل بلا انتظار صورة كاملة.",
          en: "Accountant account logs in from an impossible location on a new device; hypotheses open and sessions are killed without waiting for a complete picture.",
        },
        examples: ["identity", "triage"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "حملة تصيد (Phishing Campaign)",
          en: "Phishing campaign",
        },
        role: {
          ar: "بلاغ يكشف 214 صندوقًا",
          en: "Report reveals 214 mailboxes",
        },
        detail: {
          ar: "بلاغ موظف يوسع القصة: حملة كاملة ومدخلا بيانات؛ بحث وتطهير واحتواء فئات بمقياس كل فئة.",
          en: "Employee report widens the story: full campaign and two credential submitters; search, purge, and category containment at each scale.",
        },
        examples: ["phishing", "purge"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "جهاز مصاب وتسريب (Infected Machine & Exfiltration)",
          en: "Infected machine & exfiltration",
        },
        role: {
          ar: "EDR ورفع ضخم جارٍ",
          en: "EDR and ongoing huge upload",
        },
        detail: {
          ar: "جهاز المحاسب باتصالات غريبة ورفع بيانات يبدأ؛ أضيق احتواء يوقف الخروج وأدلة تحفظ بترتيب تطاير.",
          en: "Accountant machine with strange connections and data upload beginning; narrowest containment stops exit and evidence is preserved by volatility.",
        },
        examples: ["EDR", "exfiltration"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تواصل والتزامات (Communication & Obligations)",
          en: "Communication & obligations",
        },
        role: {
          ar: "عميل يسأل وموعد يقترب",
          en: "Customer asks, deadline approaches",
        },
        detail: {
          ar: "تحديث صادق بحقائق ومجهولات وإخطار بموعد قانوني بمشورة مختصة؛ لا تطمين مطلق قبل نطاق مستقر.",
          en: "Honest update with facts and unknowns and legally-timed notification with specialist counsel; no absolute reassurance before stable scope.",
        },
        examples: ["comms", "legal"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تعلم وروبرك (Learning & Rubric)",
          en: "Learning & rubric",
        },
        role: {
          ar: "تحسينات مالكة وتقييم صادق",
          en: "Owned improvements, honest assessment",
        },
        detail: {
          ar: "قاعدة مضبوطة بقياس وأدلة محدثة ومراجعة بلا لوم؛ تسليم يقيم بروبرك 100 وقبول ستين بلا صفر محور.",
          en: "Tuned measured rule, updated playbooks, blameless review; submission assessed by 100-point rubric, sixty to pass, no zero axis.",
        },
        examples: ["rubric 100", "improve"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تنبيه هوية (Identity Alert)",
          en: "1 · Identity alert",
        },
        body: {
          ar: "حساب محاسب يدخل من موقع مستحيل بجهاز جديد؛ فرضيات تفتح وجلسات تقتل بلا انتظار صورة كاملة.",
          en: "Accountant account logs in from an impossible location on a new device; hypotheses open and sessions are killed without waiting for a complete picture.",
        },
        nodeIndex: 0,
        payload: "identity",
      },
      {
        title: {
          ar: "2 · حملة تصيد (Phishing Campaign)",
          en: "2 · Phishing campaign",
        },
        body: {
          ar: "بلاغ موظف يوسع القصة: حملة كاملة ومدخلا بيانات؛ بحث وتطهير واحتواء فئات بمقياس كل فئة.",
          en: "Employee report widens the story: full campaign and two credential submitters; search, purge, and category containment at each scale.",
        },
        nodeIndex: 1,
        payload: "phishing",
      },
      {
        title: {
          ar: "3 · جهاز مصاب وتسريب (Infected Machine & Exfiltration)",
          en: "3 · Infected machine & exfiltration",
        },
        body: {
          ar: "جهاز المحاسب باتصالات غريبة ورفع بيانات يبدأ؛ أضيق احتواء يوقف الخروج وأدلة تحفظ بترتيب تطاير.",
          en: "Accountant machine with strange connections and data upload beginning; narrowest containment stops exit and evidence is preserved by volatility.",
        },
        nodeIndex: 2,
        payload: "EDR",
      },
      {
        title: {
          ar: "4 · تواصل والتزامات (Communication & Obligations)",
          en: "4 · Communication & obligations",
        },
        body: {
          ar: "تحديث صادق بحقائق ومجهولات وإخطار بموعد قانوني بمشورة مختصة؛ لا تطمين مطلق قبل نطاق مستقر.",
          en: "Honest update with facts and unknowns and legally-timed notification with specialist counsel; no absolute reassurance before stable scope.",
        },
        nodeIndex: 3,
        payload: "comms",
      },
      {
        title: {
          ar: "5 · تعلم وروبرك (Learning & Rubric)",
          en: "5 · Learning & rubric",
        },
        body: {
          ar: "قاعدة مضبوطة بقياس وأدلة محدثة ومراجعة بلا لوم؛ تسليم يقيم بروبرك 100 وقبول ستين بلا صفر محور.",
          en: "Tuned measured rule, updated playbooks, blameless review; submission assessed by 100-point rubric, sixty to pass, no zero axis.",
        },
        nodeIndex: 4,
        payload: "rubric 100",
      },
    ],
  },
};
