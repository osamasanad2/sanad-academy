import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive process visuals added by the cybersecurity-foundations +
 * web-security review against the cybersecurity roadmap. Every simulation
 * is defensive: it shows where a control stops an attack or how a defender
 * works a process, never how to carry an attack out. Any hands-on practice
 * belongs in the learner's own isolated, authorized lab.
 */

type NodeSpec = {
  id: string;
  labelAr: string;
  labelEn: string;
  roleAr: string;
  roleEn: string;
  detailAr: string;
  detailEn: string;
  examples: string[];
};

function flow(
  titleAr: string,
  titleEn: string,
  introAr: string,
  introEn: string,
  nodes: NodeSpec[],
  steps: {
    ar: string;
    en: string;
    bodyAr: string;
    bodyEn: string;
    payload?: string;
  }[],
): LessonInteractive {
  return {
    title: { ar: titleAr, en: titleEn },
    intro: { ar: introAr, en: introEn },
    layout: "flow",
    nodes: nodes.map((node, index) => ({
      id: node.id,
      label: { ar: node.labelAr, en: node.labelEn },
      role: { ar: node.roleAr, en: node.roleEn },
      detail: { ar: node.detailAr, en: node.detailEn },
      examples: node.examples,
      hue: 210 - index * 28,
    })),
    steps: steps.map((step, index) => ({
      title: { ar: step.ar, en: step.en },
      body: { ar: step.bodyAr, en: step.bodyEn },
      nodeIndex: index,
      payload: step.payload,
    })),
  };
}

const malwareRansomware = flow(
  "رحلة هجوم فدية وأين يوقفه الدفاع (Ransomware Journey)",
  "A ransomware attack's journey and where defence stops it",
  "تتبع هجوم فدية من رسالة تصيد إلى التشفير، ولاحظ أن كل مرحلة لها ضابط يوقفها قبل أن تكبر: التحقق، ومنع التنفيذ، والعزل، والنسخ الاحتياطي المختبر.",
  "Follow a ransomware attack from a phishing message to encryption, and notice every stage has a control that stops it before it grows: verification, execution blocking, isolation, and tested backups.",
  [
    {
      id: "entry",
      labelAr: "الدخول (Entry)",
      labelEn: "Entry",
      roleAr: "رسالة أو رابط خادع",
      roleEn: "A deceptive message or link",
      detailAr:
        "أغلب الفدية تبدأ بإنسان يضغط: مرفق تصيد أو تنزيل مزيف. التحقق بقناة ثانية وفلترة البريد وSPF/DKIM/DMARC يقللون الوصول أصلًا.",
      detailEn:
        "Most ransomware starts with a human click: a phishing attachment or fake download. Second-channel verification, mail filtering, and SPF/DKIM/DMARC reduce arrivals in the first place.",
      examples: ["phishing", "DMARC", "attachment"],
    },
    {
      id: "execution",
      labelAr: "التنفيذ (Execution)",
      labelEn: "Execution",
      roleAr: "برنامج خبيث يعمل",
      roleEn: "Malware runs",
      detailAr:
        "هنا يتدخل مضاد الفيروسات وEDR: سلوك مريب كتشغيل ماكرو يفتح اتصالًا خارجيًا يُحظر ويُنبّه. أقل امتياز يعني أن البرنامج الخبيث يرث صلاحيات محدودة.",
      detailEn:
        "Here antivirus and EDR step in: suspicious behaviour such as a macro opening an outbound connection is blocked and alerted. Least privilege means the malware inherits limited rights.",
      examples: ["EDR", "least privilege", "macro block"],
    },
    {
      id: "spread",
      labelAr: "الانتشار والتشفير (Spread & Encrypt)",
      labelEn: "Spread & Encrypt",
      roleAr: "ملفات تُقفل وشبكة تُستكشف",
      roleEn: "Files locked, network explored",
      detailAr:
        "التجزئة الشبكية تحصر الضرر في قسم واحد، وكشف EDR المبكر يعزل الجهاز عن الشبكة قبل أن يصل إلى الخوادم والنسخ الاحتياطية.",
      detailEn:
        "Network segmentation confines damage to one segment, and early EDR detection isolates the device before it reaches servers and backups.",
      examples: ["segmentation", "isolate host", "VLAN"],
    },
    {
      id: "recover",
      labelAr: "الاستعادة (Recovery)",
      labelEn: "Recovery",
      roleAr: "نسخ مختبرة لا فدية",
      roleEn: "Tested backups, no ransom",
      detailAr:
        "نسخ 3-2-1 مع نسخة معزولة أو غير قابلة للتعديل واستعادة مختبرة دوريًا تعني أنك تستعيد ولا تدفع. الدفع لا يضمن فك التشفير ويموّل الهجوم التالي.",
      detailEn:
        "3-2-1 backups with an isolated or immutable copy and regularly tested restores mean you recover instead of paying. Paying guarantees no decryption and funds the next attack.",
      examples: ["3-2-1", "immutable backup", "restore test"],
    },
  ],
  [
    {
      ar: "تصل الرسالة الخادعة",
      en: "The deceptive message arrives",
      bodyAr:
        "فلترة البريد وDMARC يوقفان كثيرًا منها؛ وما يصل يواجه إنسانًا مدربًا يتحقق بقناة ثانية قبل الضغط.",
      bodyEn:
        "Mail filtering and DMARC stop much of it; what arrives meets a trained human who verifies on a second channel before clicking.",
      payload: "phishing mail",
    },
    {
      ar: "يحاول التنفيذ",
      en: "It tries to execute",
      bodyAr:
        "EDR يرى السلوك المريب ويحظر العملية وينبه، وأقل امتياز يحد ما تستطيع لمسه.",
      bodyEn:
        "EDR sees the suspicious behaviour, blocks the process, and alerts; least privilege limits what it can touch.",
      payload: "blocked process",
    },
    {
      ar: "يحاول الانتشار",
      en: "It tries to spread",
      bodyAr:
        "التجزئة وعزل الجهاز المصاب يمنعان الوصول إلى بقية الشبكة والخوادم.",
      bodyEn:
        "Segmentation and isolating the infected device prevent reaching the rest of the network and servers.",
      payload: "isolated host",
    },
    {
      ar: "تستعيد من النسخ",
      en: "You restore from backups",
      bodyAr:
        "استعادة مختبرة من نسخة معزولة تعيد العمل دون دفع، ثم مراجعة ما سمح بالدخول أصلًا.",
      bodyEn:
        "A tested restore from an isolated copy brings work back without paying, then you review what let it in.",
      payload: "restore",
    },
  ],
);

const identityMfa = flow(
  "رحلة تسجيل دخول آمن (Secure Sign-In Journey)",
  "A secure sign-in journey",
  "من كلمة المرور إلى مفتاح المرور إلى الجلسة إلى الاسترداد: كل خطوة تسد ثغرة تركتها التي قبلها، وأضعف حلقة غالبًا هي الاسترداد لا الدخول.",
  "From password to passkey to session to recovery: each step closes a hole the previous one left, and the weakest link is usually recovery, not sign-in.",
  [
    {
      id: "password",
      labelAr: "كلمة المرور (Password)",
      labelEn: "Password",
      roleAr: "سر يعرفه الإنسان",
      roleEn: "A secret a human knows",
      detailAr:
        "كلمة فريدة طويلة في مدير كلمات مرور، تُحفظ على الخادم مجزأة بخوارزمية قوية مثل Argon2 لا بنص صريح أبدًا.",
      detailEn:
        "A unique long password in a password manager, stored on the server hashed with a strong algorithm such as Argon2, never in plain text.",
      examples: ["password manager", "Argon2", "unique per site"],
    },
    {
      id: "second-factor",
      labelAr: "العامل الثاني (Second Factor)",
      labelEn: "Second Factor",
      roleAr: "شيء تملكه",
      roleEn: "Something you have",
      detailAr:
        "مفتاح مرور (Passkey) مرتبط بالنطاق يهزم التصيد لأنه لا يعمل على موقع مزيف، ويتفوق على رمز SMS القابل للاعتراض وتبديل الشريحة.",
      detailEn:
        "A domain-bound passkey defeats phishing because it will not work on a fake site, and beats SMS codes that can be intercepted or SIM-swapped.",
      examples: ["passkey", "WebAuthn", "authenticator app"],
    },
    {
      id: "session",
      labelAr: "الجلسة (Session)",
      labelEn: "Session",
      roleAr: "إثبات مؤقت بعد الدخول",
      roleEn: "Temporary proof after sign-in",
      detailAr:
        "كوكي جلسة HttpOnly وSecure وSameSite مع انتهاء معقول وإلغاء عند تغيير كلمة المرور أو تسجيل الخروج من كل الأجهزة.",
      detailEn:
        "A session cookie with HttpOnly, Secure, and SameSite, a sensible expiry, and revocation on password change or sign-out everywhere.",
      examples: ["HttpOnly", "SameSite=Lax", "session expiry"],
    },
    {
      id: "recovery",
      labelAr: "الاسترداد (Recovery)",
      labelEn: "Recovery",
      roleAr: "باب خلفي يجب أن يكون مقفلًا",
      roleEn: "A back door that must stay locked",
      detailAr:
        "رموز استرداد محفوظة بأمان وتحقق صارم قبل إعادة التعيين؛ مهاجم لا يحتاج كسر دخولك إن كان الاسترداد سهلًا.",
      detailEn:
        "Safely stored recovery codes and strict verification before reset; an attacker need not break your sign-in if recovery is easy.",
      examples: ["recovery codes", "identity proofing", "alerts"],
    },
  ],
  [
    {
      ar: "تدخل كلمة فريدة",
      en: "You enter a unique password",
      bodyAr:
        "مدير الكلمات يملؤها على النطاق الصحيح فقط ويرفض الملء على موقع مزيف مشابه.",
      bodyEn:
        "The manager fills it only on the correct domain and refuses to fill on a lookalike fake site.",
      payload: "password",
    },
    {
      ar: "تؤكد بمفتاح مرور",
      en: "You confirm with a passkey",
      bodyAr:
        "المفتاح يوقع تحديًا مرتبطًا بالنطاق الحقيقي؛ لا شيء يُسرق ويُعاد استخدامه.",
      bodyEn:
        "The key signs a challenge bound to the real domain; nothing is stolen and replayed.",
      payload: "passkey",
    },
    {
      ar: "تبدأ جلسة محمية",
      en: "A protected session starts",
      bodyAr:
        "كوكي لا تقرؤه السكربتات ولا يسافر إلا مشفرًا، وينتهي ويُلغى عند الحاجة.",
      bodyEn:
        "A cookie scripts cannot read, travelling only encrypted, expiring and revocable when needed.",
      payload: "session cookie",
    },
    {
      ar: "الاسترداد بنفس القوة",
      en: "Recovery is equally strong",
      bodyAr:
        "إعادة التعيين تطلب إثباتًا حقيقيًا وتنبهك فورًا، فلا تصبح الطريق الأقصر للمهاجم.",
      bodyEn:
        "Reset demands real proof and alerts you immediately, so it never becomes the attacker's shortcut.",
      payload: "recovery",
    },
  ],
);

const networkSecurity = flow(
  "طبقات أمن شبكة صغيرة (Small Network Defence Layers)",
  "Defence layers of a small network",
  "راوتر محدث، وتجزئة تعزل أجهزة إنترنت الأشياء والضيوف، وجدار ناري وVPN للوصول البعيد، وDNS آمن: طبقات رخيصة توقف أغلب الهجمات الشائعة.",
  "An updated router, segmentation isolating IoT and guests, a firewall and VPN for remote access, and safe DNS: inexpensive layers that stop most common attacks.",
  [
    {
      id: "router",
      labelAr: "الراوتر (Router)",
      labelEn: "Router",
      roleAr: "الباب الأول",
      roleEn: "The first door",
      detailAr:
        "تحديثات تلقائية، وكلمة إدارة فريدة، وتعطيل الإدارة من الإنترنت وUPnP غير الضروري، وWPA3 أو WPA2 قوي للواي فاي.",
      detailEn:
        "Automatic updates, a unique admin password, remote administration and unneeded UPnP disabled, and WPA3 or strong WPA2 for Wi-Fi.",
      examples: ["WPA3", "firmware updates", "no remote admin"],
    },
    {
      id: "segmentation",
      labelAr: "التجزئة (Segmentation)",
      labelEn: "Segmentation",
      roleAr: "أقسام معزولة",
      roleEn: "Isolated segments",
      detailAr:
        "شبكة ضيوف لأجهزة IoT والزوار لا تصل إلى حاسوبك وخادم ملفاتك؛ اختراق مصباح ذكي لا يعني اختراق مكتبك.",
      detailEn:
        "A guest network for IoT devices and visitors that cannot reach your computer and file server; a hacked smart bulb does not mean a hacked office.",
      examples: ["guest Wi-Fi", "VLAN", "IoT isolation"],
    },
    {
      id: "firewall-vpn",
      labelAr: "الجدار وVPN (Firewall & VPN)",
      labelEn: "Firewall & VPN",
      roleAr: "وصول بعيد مقيد",
      roleEn: "Restricted remote access",
      detailAr:
        "لا RDP ولا لوحات إدارة مكشوفة للإنترنت؛ الوصول البعيد عبر VPN بمصادقة قوية أو بوابة مقيدة، والجدار يسمح باللازم فقط.",
      detailEn:
        "No RDP or admin panels exposed to the internet; remote access via VPN with strong authentication or a restricted gateway, and the firewall allows only what is needed.",
      examples: ["VPN", "default deny", "no exposed RDP"],
    },
    {
      id: "dns",
      labelAr: "DNS آمن (Safe DNS)",
      labelEn: "Safe DNS",
      roleAr: "فلترة أسماء خبيثة",
      roleEn: "Filtering malicious names",
      detailAr:
        "محلل DNS يفلتر نطاقات التصيد والبرمجيات الخبيثة المعروفة ويشفر الاستعلامات، طبقة صامتة تحمي كل الأجهزة دفعة واحدة.",
      detailEn:
        "A DNS resolver filtering known phishing and malware domains with encrypted queries, a silent layer protecting every device at once.",
      examples: ["DNS filtering", "DoH", "blocklists"],
    },
  ],
  [
    {
      ar: "يصل الهجوم إلى الباب",
      en: "An attack reaches the door",
      bodyAr: "راوتر محدث بلا إدارة مكشوفة لا يقدم للمهاجم خدمة سهلة يستغلها.",
      bodyEn:
        "An updated router with no exposed administration offers an attacker no easy service to exploit.",
      payload: "internet",
    },
    {
      ar: "يُحصر في قسمه",
      en: "It is confined to its segment",
      bodyAr:
        "جهاز IoT مخترق يبقى في شبكة الضيوف بعيدًا عن ملفاتك وأجهزتك الرئيسية.",
      bodyEn:
        "A compromised IoT device stays on the guest network, away from your files and main devices.",
      payload: "IoT device",
    },
    {
      ar: "الوصول البعيد عبر بوابة",
      en: "Remote access via a gateway",
      bodyAr:
        "أنت تدخل بـVPN ومصادقة قوية؛ المهاجم يرى جدارًا صامتًا لا منافذ مكشوفة.",
      bodyEn:
        "You enter by VPN with strong authentication; an attacker sees a silent wall, no exposed ports.",
      payload: "VPN tunnel",
    },
    {
      ar: "الأسماء الخبيثة تُفلتر",
      en: "Malicious names are filtered",
      bodyAr:
        "استعلام نطاق تصيد معروف يُحجب قبل أن يصل أي جهاز إلى الموقع الخادع.",
      bodyEn:
        "A lookup for a known phishing domain is blocked before any device reaches the deceptive site.",
      payload: "DNS query",
    },
  ],
);

const vulnerabilityManagement = flow(
  "دورة إدارة الثغرات (Vulnerability Management Cycle)",
  "The vulnerability management cycle",
  "جرد، ثم مسح أصولك المصرح، ثم أولوية بالمخاطر لا بالرقم فقط، ثم تصحيح وإعادة مسح للتحقق: دورة لا تنتهي لأن ثغرات جديدة تُنشر كل يوم.",
  "Inventory, then scan your authorized assets, then prioritize by risk not score alone, then patch and rescan to verify: a cycle that never ends because new flaws publish daily.",
  [
    {
      id: "inventory",
      labelAr: "الجرد (Inventory)",
      labelEn: "Inventory",
      roleAr: "اعرف ما تملك",
      roleEn: "Know what you own",
      detailAr:
        "لا تستطيع حماية أصل لا تعرفه: خوادم ومواقع وأجهزة وخدمات سحابية في قائمة حية بمالك لكل أصل.",
      detailEn:
        "You cannot protect an asset you do not know: servers, sites, devices, and cloud services in a living list with an owner per asset.",
      examples: ["asset list", "owner", "shadow IT"],
    },
    {
      id: "scan",
      labelAr: "المسح (Scan)",
      labelEn: "Scan",
      roleAr: "ابحث في أصولك فقط",
      roleEn: "Search your assets only",
      detailAr:
        "ماسح ثغرات أو Nmap على أصولك المصرح يقارن الإصدارات بثغرات معروفة CVE؛ كل نتيجة فرضية تحتاج تحققًا لا حكمًا نهائيًا.",
      detailEn:
        "A vulnerability scanner or Nmap on your authorized assets compares versions against known CVEs; every finding is a hypothesis to verify, not a final verdict.",
      examples: ["CVE", "Nmap -sV", "authorized scope"],
    },
    {
      id: "prioritize",
      labelAr: "الأولوية (Prioritize)",
      labelEn: "Prioritize",
      roleAr: "مخاطر لا أرقام فقط",
      roleEn: "Risk, not scores alone",
      detailAr:
        "درجة CVSS بداية، لكن ثغرة مستغلة فعليًا على خادم مكشوف للإنترنت تسبق ثغرة أشد على جهاز معزول. التعرض والاستغلال والبيانات تحسم الترتيب.",
      detailEn:
        "A CVSS score is a start, but an actively exploited flaw on an internet-facing server outranks a severer one on an isolated device. Exposure, exploitation, and data decide the order.",
      examples: ["CVSS", "exploited in wild", "internet-facing"],
    },
    {
      id: "patch-verify",
      labelAr: "تصحيح وتتحقق (Patch & Verify)",
      labelEn: "Patch & Verify",
      roleAr: "إغلاق مثبت بإعادة مسح",
      roleEn: "Closure proven by rescanning",
      detailAr:
        "صحح أو خفف بضابط تعويضي ضمن مهلة، ثم أعد المسح: الإغلاق دليل لا إعلان. ما تأخر يُوثق بمخاطرة مقبولة وموعد.",
      detailEn:
        "Patch or mitigate with a compensating control within a deadline, then rescan: closure is evidence, not an announcement. Delays are documented as accepted risk with a date.",
      examples: ["patch SLA", "rescan", "compensating control"],
    },
  ],
  [
    {
      ar: "تجرد أصولك",
      en: "You inventory your assets",
      bodyAr:
        "قائمة حية بكل خادم وموقع وجهاز ومالكه؛ الأصل المنسي هو الثغرة الأولى.",
      bodyEn:
        "A living list of every server, site, and device with its owner; the forgotten asset is the first flaw.",
      payload: "asset list",
    },
    {
      ar: "تمسح بنطاق مصرح",
      en: "You scan within an authorized scope",
      bodyAr: "الماسح يقارن إصداراتك بثغرات CVE معروفة على أصولك أنت فقط.",
      bodyEn:
        "The scanner compares your versions against known CVEs on your own assets only.",
      payload: "scan results",
    },
    {
      ar: "ترتب بالمخاطر الحقيقية",
      en: "You rank by real risk",
      bodyAr: "المستغل فعليًا والمكشوف للإنترنت أولًا، مهما قال الرقم وحده.",
      bodyEn:
        "Actively exploited and internet-facing first, whatever the score alone says.",
      payload: "priority queue",
    },
    {
      ar: "تصحح وتعيد المسح",
      en: "You patch and rescan",
      bodyAr: "إعادة المسح تثبت الإغلاق؛ والدورة تبدأ من جديد مع ثغرات الغد.",
      bodyEn:
        "The rescan proves closure; and the cycle restarts with tomorrow's flaws.",
      payload: "verified fix",
    },
  ],
);

const incidentResponse = flow(
  "دورة الاستجابة للحادث (Incident Response Cycle)",
  "The incident response cycle",
  "كشف، ثم احتواء، ثم استئصال واستعادة، ثم دروس مستفادة: الترتيب مهم لأن الاستعادة قبل الاستئصال تعيد المهاجم معك.",
  "Detect, then contain, then eradicate and recover, then lessons learned: order matters because recovering before eradication brings the attacker back with you.",
  [
    {
      id: "detect",
      labelAr: "الكشف (Detect)",
      labelEn: "Detect",
      roleAr: "تنبيه أو بلاغ",
      roleEn: "An alert or a report",
      detailAr:
        "تنبيه EDR أو سجل غريب أو بلاغ مستخدم؛ أول خطوة تأكيد أن الحدث حقيقي وتوثيق الوقت والأدلة دون عبث بها.",
      detailEn:
        "An EDR alert, a strange log, or a user report; first confirm the event is real and document times and evidence without tampering.",
      examples: ["EDR alert", "timeline", "preserve evidence"],
    },
    {
      id: "contain",
      labelAr: "الاحتواء (Contain)",
      labelEn: "Contain",
      roleAr: "أوقف النزيف",
      roleEn: "Stop the bleeding",
      detailAr:
        "عزل الجهاز المصاب عن الشبكة وتعطيل الحسابات المخترقة وإلغاء الجلسات، دون إطفاء يدمر أدلة الذاكرة إن أمكن.",
      detailEn:
        "Isolate the infected device from the network, disable compromised accounts, and revoke sessions, without powering off and destroying memory evidence where possible.",
      examples: ["isolate host", "disable account", "revoke sessions"],
    },
    {
      id: "eradicate-recover",
      labelAr: "استئصال واستعادة (Eradicate & Recover)",
      labelEn: "Eradicate & Recover",
      roleAr: "نظف ثم أعد البناء",
      roleEn: "Clean, then rebuild",
      detailAr:
        "إزالة سبب الدخول وتغيير الأسرار وإعادة بناء من نسخ نظيفة معروفة، ثم مراقبة مشددة أثناء عودة الخدمة تدريجيًا.",
      detailEn:
        "Remove the entry cause, rotate secrets, rebuild from known-clean backups, then watch closely as service returns gradually.",
      examples: ["rotate secrets", "clean rebuild", "heightened monitoring"],
    },
    {
      id: "lessons",
      labelAr: "دروس مستفادة (Lessons Learned)",
      labelEn: "Lessons Learned",
      roleAr: "لا يتكرر الحادث نفسه",
      roleEn: "The same incident never repeats",
      detailAr:
        "مراجعة بلا لوم: ما سمح بالدخول؟ وما تأخر كشفه؟ تتحول الإجابات إلى ضوابط ومهام بمواعيد ومالكين.",
      detailEn:
        "A blameless review: what allowed entry? What was detected late? Answers become controls and tasks with dates and owners.",
      examples: ["post-incident review", "action items", "playbook update"],
    },
  ],
  [
    {
      ar: "يصل تنبيه",
      en: "An alert arrives",
      bodyAr: "تؤكد الحادث وتوثق الخط الزمني وتحفظ الأدلة قبل أي تغيير.",
      bodyEn:
        "You confirm the incident, document the timeline, and preserve evidence before changing anything.",
      payload: "alert",
    },
    {
      ar: "تحتوي الانتشار",
      en: "You contain the spread",
      bodyAr: "عزل الجهاز وتعطيل الحساب المخترق يوقفان الضرر دون تدمير الأدلة.",
      bodyEn:
        "Isolating the device and disabling the compromised account stop damage without destroying evidence.",
      payload: "containment",
    },
    {
      ar: "تستأصل وتستعيد",
      en: "You eradicate and recover",
      bodyAr: "سبب الدخول يُغلق والأسرار تُبدل والبناء يعود من نسخ نظيفة.",
      bodyEn:
        "The entry cause is closed, secrets rotated, and systems rebuilt from clean backups.",
      payload: "recovery",
    },
    {
      ar: "تتعلم وتحصن",
      en: "You learn and harden",
      bodyAr: "الدروس تصبح ضوابط جديدة؛ الحادث نفسه لا يجب أن ينجح مرتين.",
      bodyEn:
        "Lessons become new controls; the same incident should never succeed twice.",
      payload: "lessons",
    },
  ],
);

const owaspMap = flow(
  "خريطة OWASP Top 10 في رحلة طلب واحد (OWASP Top 10 in One Request)",
  "The OWASP Top 10 in one request's journey",
  "طلب واحد يمر ببوابات: تحكم وصول، ثم تحقق وحقن، ثم مصادقة وجلسة، ثم طلبات صادرة وتسجيل. كل بوابة عائلة من القائمة وضابطها الأول.",
  "One request passes gates: access control, then validation and injection, then authentication and session, then outbound requests and logging. Each gate is a family from the list and its first control.",
  [
    {
      id: "access",
      labelAr: "A01 تحكم الوصول (Access Control)",
      labelEn: "A01 Access Control",
      roleAr: "هل يحق لك هذا الكائن؟",
      roleEn: "May you touch this object?",
      detailAr:
        "الخادم يتحقق من صلاحية المستخدم على هذا الكائن وهذه العملية في كل طلب، لا يكتفي بإخفاء الزر في الواجهة.",
      detailEn:
        "The server checks the user's right to this object and this operation on every request; hiding the button in the UI is never enough.",
      examples: ["IDOR", "object-level authz", "403"],
    },
    {
      id: "injection",
      labelAr: "A03 الحقن (Injection)",
      labelEn: "A03 Injection",
      roleAr: "بيانات لا أوامر",
      roleEn: "Data, not commands",
      detailAr:
        "استعلامات مُعامَلة وترميز مخرجات بحسب السياق يفصلان بيانات المستخدم عن كود SQL وHTML فصلًا بنيويًا.",
      detailEn:
        "Parameterized queries and contextual output encoding structurally separate user data from SQL and HTML code.",
      examples: ["parameterized query", "output encoding", "XSS"],
    },
    {
      id: "auth",
      labelAr: "A07 المصادقة (Authentication)",
      labelEn: "A07 Authentication",
      roleAr: "من أنت فعلًا؟",
      roleEn: "Who are you, really?",
      detailAr:
        "حد معدل وMFA وتجزئة قوية وجلسات آمنة تنتهي وتُلغى؛ فشلها يفتح الباب لحشو كلمات مسربة وسرقة جلسات.",
      detailEn:
        "Rate limiting, MFA, strong hashing, and secure sessions that expire and revoke; failure opens the door to credential stuffing and session theft.",
      examples: ["MFA", "rate limit", "session expiry"],
    },
    {
      id: "ssrf-logging",
      labelAr: "A10 وA09 الصادر والتسجيل (SSRF & Logging)",
      labelEn: "A10 & A09 SSRF & Logging",
      roleAr: "وجهات مسموحة وأثر مرئي",
      roleEn: "Allowed destinations, visible trail",
      detailAr:
        "طلبات الخادم الصادرة بقائمة سماح وجهات تمنع SSRF، وسجل تدقيق وتنبيهات يجعلان كل تجاوز مرئيًا قبل أن يكبر.",
      detailEn:
        "Outbound server requests with a destination allowlist prevent SSRF, and audit logging with alerts makes every bypass visible before it grows.",
      examples: ["allowlist", "audit log", "alerts"],
    },
  ],
  [
    {
      ar: "يصل الطلب بمعرف كائن",
      en: "The request arrives with an object id",
      bodyAr: "بوابة تحكم الوصول تسأل: هل هذا الكائن لهذا المستخدم أصلًا؟",
      bodyEn:
        "The access-control gate asks: does this object belong to this user at all?",
      payload: "GET /invoice/101",
    },
    {
      ar: "تمر المدخلات ببوابة الحقن",
      en: "Inputs pass the injection gate",
      bodyAr: "البيانات تدخل الاستعلام مُعامَلة وتخرج للصفحة مرمزة بحسب سياقها.",
      bodyEn:
        "Data enters the query parameterized and leaves to the page encoded for its context.",
      payload: "parameterized",
    },
    {
      ar: "تُفحص الهوية والجلسة",
      en: "Identity and session are checked",
      bodyAr: "جلسة صالحة لم تنته ولم تُلغ، ودخول محمي بحد معدل وMFA.",
      bodyEn:
        "A valid session, unexpired and unrevoked, behind rate-limited MFA sign-in.",
      payload: "session",
    },
    {
      ar: "الصادر مقيد وكل شيء مسجل",
      en: "Outbound is restricted, all is logged",
      bodyAr: "لا وجهات داخلية مفاجئة، وسجل تدقيق يوثق من فعل ماذا ومتى.",
      bodyEn:
        "No surprise internal destinations, and an audit log records who did what and when.",
      payload: "audit log",
    },
  ],
);

const sqlInjection = flow(
  "من مدخل المستخدم إلى قاعدة البيانات بأمان (Input to Database, Safely)",
  "From user input to the database, safely",
  "الفرق بين كارثة وأمان هو فصل البيانات عن الكود: استعلام مُعامَل، وحساب قاعدة بيانات بأقل امتياز، وأخطاء صامتة لا تسرب بنية الجداول.",
  "The difference between disaster and safety is separating data from code: a parameterized query, a least-privilege database account, and quiet errors that leak no table structure.",
  [
    {
      id: "input",
      labelAr: "مدخل المستخدم (User Input)",
      labelEn: "User Input",
      roleAr: "قيمة لا تثق بها",
      roleEn: "A value you do not trust",
      detailAr:
        "حقل بحث أو بارامتر رابط؛ أي قيمة قادمة من المتصفح قد صممها مهاجم، فتعامل معها كبيانات فقط أبدًا كجزء من أمر.",
      detailEn:
        "A search field or URL parameter; any value from the browser may be attacker-designed, so treat it as data only, never as part of a command.",
      examples: ["search box", "query parameter", "form field"],
    },
    {
      id: "parameterized",
      labelAr: "استعلام مُعامَل (Parameterized Query)",
      labelEn: "Parameterized Query",
      roleAr: "قالب ثابت وقيم منفصلة",
      roleEn: "Fixed template, separate values",
      detailAr:
        "ترسل قالب الاستعلام بعلامات مكانية والقيم منفصلة؛ قاعدة البيانات لا تفسر القيمة كأمر مهما احتوت من علامات اقتباس.",
      detailEn:
        "You send the query template with placeholders and values separately; the database never interprets a value as a command, whatever quotes it contains.",
      examples: ["WHERE id = ?", "prepared statement", "ORM binding"],
    },
    {
      id: "least-privilege",
      labelAr: "أقل امتياز (Least Privilege)",
      labelEn: "Least Privilege",
      roleAr: "حساب تطبيق محدود",
      roleEn: "A limited app account",
      detailAr:
        "حساب التطبيق يقرأ ويكتب جداوله فقط، بلا صلاحية حذف جداول أو قراءة جداول أخرى؛ حتى لو حدث خطأ يبقى الضرر محصورًا.",
      detailEn:
        "The app account reads and writes only its tables, with no right to drop tables or read others; even if a bug occurs, damage stays contained.",
      examples: ["GRANT SELECT, INSERT", "no DROP", "per-app account"],
    },
    {
      id: "quiet-errors",
      labelAr: "أخطاء صامتة (Quiet Errors)",
      labelEn: "Quiet Errors",
      roleAr: "تفاصيل في السجل لا للمستخدم",
      roleEn: "Detail in logs, not to users",
      detailAr:
        "رسالة عامة للمستخدم وتفاصيل كاملة في سجل الخادم؛ أخطاء SQL المفصلة خريطة مجانية لبنية قاعدتك.",
      detailEn:
        "A generic message to the user and full detail in the server log; verbose SQL errors are a free map of your database structure.",
      examples: ["generic 500", "server-side log", "no stack trace"],
    },
  ],
  [
    {
      ar: "تصل قيمة مشبوهة الشكل",
      en: "A suspicious-shaped value arrives",
      bodyAr: "مهما احتوت القيمة من رموز، مكانها خانة بيانات لا خانة أوامر.",
      bodyEn:
        "Whatever symbols the value contains, its place is a data slot, not a command slot.",
      payload: "input value",
    },
    {
      ar: "تدخل مُعامَلة",
      en: "It enters parameterized",
      bodyAr: "القالب ثابت والقيمة منفصلة؛ لا تفسير لها كجزء من الاستعلام.",
      bodyEn:
        "The template is fixed and the value separate; it is never interpreted as part of the query.",
      payload: "WHERE id = ?",
    },
    {
      ar: "الحساب محدود الصلاحية",
      en: "The account is limited",
      bodyAr: "حتى خطأ برمجي لا يستطيع حذف جداول أو قراءة ما لا يخص التطبيق.",
      bodyEn:
        "Even a coding bug cannot drop tables or read what is not the app's.",
      payload: "limited GRANT",
    },
    {
      ar: "الخطأ لا يسرب",
      en: "Errors do not leak",
      bodyAr: "المستخدم يرى رسالة عامة، وأنت ترى التفاصيل في سجلك الآمن.",
      bodyEn:
        "The user sees a generic message; you see the detail in your safe log.",
      payload: "generic error",
    },
  ],
);

const xss = flow(
  "من تعليق مستخدم إلى صفحة آمنة (User Comment to Safe Page)",
  "From a user comment to a safe page",
  "XSS يحدث حين تُعرض بيانات مستخدم كأنها كود صفحة. الدفاع طبقات: ترميز بحسب السياق، وتعقيم للHTML الغني، وCSP كشبكة أخيرة.",
  "XSS happens when user data is rendered as if it were page code. Defence is layered: contextual encoding, sanitization for rich HTML, and CSP as the last net.",
  [
    {
      id: "comment",
      labelAr: "تعليق المستخدم (User Comment)",
      labelEn: "User Comment",
      roleAr: "نص قد يخفي وسومًا",
      roleEn: "Text that may hide tags",
      detailAr:
        "التعليق يُحفظ كما هو في قاعدة البيانات؛ الخطر ليس في الحفظ بل في لحظة العرض داخل صفحة يفتحها آخرون.",
      detailEn:
        "The comment is stored as-is in the database; the danger is not storage but the moment it renders in a page others open.",
      examples: ["comment field", "profile name", "search term"],
    },
    {
      id: "encoding",
      labelAr: "ترميز سياقي (Contextual Encoding)",
      labelEn: "Contextual Encoding",
      roleAr: "نص يبقى نصًا",
      roleEn: "Text stays text",
      detailAr:
        'إطار العمل يرمز < و> و" بحسب سياق الظهور (HTML أو خاصية أو JavaScript أو رابط) فتظهر الوسوم كنص مرئي لا كعناصر حية.',
      detailEn:
        "The framework encodes <, >, and quotes for the exact context (HTML, attribute, JavaScript, or URL) so tags appear as visible text, not live elements.",
      examples: ["textContent", "framework escaping", "&lt;script&gt;"],
    },
    {
      id: "sanitizer",
      labelAr: "تعقيم HTML الغني (Sanitization)",
      labelEn: "Rich HTML Sanitization",
      roleAr: "قائمة سماح وسوم",
      roleEn: "An allowlist of tags",
      detailAr:
        "حين تحتاج تنسيقًا غنيًا فعلًا، معقم معروف مثل DOMPurify يبقي وسومًا آمنة محددة ويحذف السكربتات ومعالجات الأحداث.",
      detailEn:
        "When you truly need rich formatting, a known sanitizer such as DOMPurify keeps specific safe tags and removes scripts and event handlers.",
      examples: ["DOMPurify", "allowlist tags", "no onerror"],
    },
    {
      id: "csp",
      labelAr: "CSP شبكة أخيرة (CSP Safety Net)",
      labelEn: "CSP Safety Net",
      roleAr: "سياسة مصادر السكربت",
      roleEn: "A script-source policy",
      detailAr:
        "ترويسة Content-Security-Policy تمنع تنفيذ سكربتات مضمنة أو من مصادر غريبة حتى لو تسرب وسم، وتبلغك عن المحاولات.",
      detailEn:
        "The Content-Security-Policy header blocks inline or foreign-source scripts even if a tag slips through, and reports the attempts to you.",
      examples: ["default-src 'self'", "script-src", "report-uri"],
    },
  ],
  [
    {
      ar: "يُكتب تعليق فيه وسوم",
      en: "A comment containing tags is written",
      bodyAr: "يُحفظ كنص عادي؛ لا تنفيذ عند الحفظ ولا عند العرض الصحيح.",
      bodyEn:
        "It is stored as plain text; no execution on save, and none on correct rendering.",
      payload: "comment",
    },
    {
      ar: "يُعرض مرمزًا بحسب السياق",
      en: "It renders encoded for its context",
      bodyAr: "الوسوم تظهر حروفًا مرئية في الصفحة لا عناصر تنفذ.",
      bodyEn:
        "The tags appear as visible characters on the page, not elements that run.",
      payload: "&lt;tag&gt;",
    },
    {
      ar: "الغني يُعقم بقائمة سماح",
      en: "Rich text is sanitized by allowlist",
      bodyAr: "تنسيق آمن يبقى، وسكربتات ومعالجات أحداث تُحذف.",
      bodyEn: "Safe formatting stays; scripts and event handlers are removed.",
      payload: "sanitized HTML",
    },
    {
      ar: "CSP يمسك ما تسرب",
      en: "CSP catches what slips through",
      bodyAr: "حتى لو مر وسم، سياسة المصادر تمنع تنفيذه وتبلغك.",
      bodyEn:
        "Even if a tag got through, the source policy blocks its execution and reports it.",
      payload: "CSP block",
    },
  ],
);

const idor = flow(
  "طلب فاتورة: مصادقة ثم تفويض كائن (Invoice Request: AuthN then Object AuthZ)",
  "An invoice request: authentication, then object authorization",
  "تسجيل الدخول يجيب «من أنت؟» ولا يجيب «هل هذه فاتورتك؟». كسر التحكم بالوصول وIDOR يعيشان في السؤال الثاني المنسي.",
  "Sign-in answers 'who are you?' and not 'is this your invoice?'. Broken access control and IDOR live in that forgotten second question.",
  [
    {
      id: "request",
      labelAr: "الطلب (Request)",
      labelEn: "Request",
      roleAr: "معرف كائن في الرابط",
      roleEn: "An object id in the URL",
      detailAr:
        "المتصفح يطلب /invoice/101؛ الرقم في الرابط إدعاء من العميل لا إثبات ملكية، وتغييره أسهل اختبار يجربه مهاجم.",
      detailEn:
        "The browser requests /invoice/101; the number in the URL is a client claim, not proof of ownership, and changing it is the easiest test an attacker tries.",
      examples: ["GET /invoice/101", "id in URL", "client claim"],
    },
    {
      id: "authn",
      labelAr: "المصادقة (Authentication)",
      labelEn: "Authentication",
      roleAr: "من أنت؟",
      roleEn: "Who are you?",
      detailAr:
        "الجلسة تثبت هوية المستخدم الحالي؛ ضرورية لكنها لا تقول شيئًا عن علاقته بهذه الفاتورة تحديدًا.",
      detailEn:
        "The session proves the current user's identity; necessary, but it says nothing about their relationship to this specific invoice.",
      examples: ["session cookie", "current user", "401 if absent"],
    },
    {
      id: "object-authz",
      labelAr: "تفويض الكائن (Object Authorization)",
      labelEn: "Object Authorization",
      roleAr: "هل الكائن لك؟",
      roleEn: "Is the object yours?",
      detailAr:
        "الاستعلام نفسه يقيد بالمالك: فاتورة بهذا الرقم ومالكها المستخدم الحالي؛ لا نتيجة تعني رفضًا لا تسريبًا.",
      detailEn:
        "The query itself is scoped to the owner: an invoice with this id whose owner is the current user; no result means refusal, not leakage.",
      examples: [
        "WHERE id=? AND owner=?",
        "403 / 404",
        "every object, every time",
      ],
    },
    {
      id: "log-test",
      labelAr: "تسجيل واختبار (Log & Test)",
      labelEn: "Log & Test",
      roleAr: "محاولات مرئية ومغطاة",
      roleEn: "Attempts visible and covered",
      detailAr:
        "رفض متكرر لمعرفات متسلسلة ينبهك لمحاولة استكشاف، واختبار آلي بحسابين يمنع رجوع الثغرة مع كل إصدار.",
      detailEn:
        "Repeated refusals for sequential ids alert you to probing, and an automated two-account test prevents the flaw returning with each release.",
      examples: ["audit log", "two-account test", "CI gate"],
    },
  ],
  [
    {
      ar: "يصل طلب برقم فاتورة",
      en: "A request arrives with an invoice number",
      bodyAr: "الرقم إدعاء عميل؛ الخادم لا يثق به ولا يعرض شيئًا بعد.",
      bodyEn:
        "The number is a client claim; the server trusts nothing and shows nothing yet.",
      payload: "GET /invoice/101",
    },
    {
      ar: "تُثبت الهوية",
      en: "Identity is proven",
      bodyAr: "الجلسة تقول من المستخدم؛ سؤال الملكية لم يُجب بعد.",
      bodyEn:
        "The session says who the user is; the ownership question is still unanswered.",
      payload: "current user",
    },
    {
      ar: "يُفحص تفويض الكائن",
      en: "Object authorization is checked",
      bodyAr: "الاستعلام مقيد بالمالك؛ فاتورة غيرك تعود برفض لا بمحتوى.",
      bodyEn:
        "The query is owner-scoped; another's invoice returns a refusal, not content.",
      payload: "owner check",
    },
    {
      ar: "تُسجل المحاولة وتُختبر",
      en: "The attempt is logged and tested",
      bodyAr: "تنبيه عند الاستكشاف المتكرر، واختبار حسابين في CI يحرس الإصلاح.",
      bodyEn:
        "An alert on repeated probing, and a two-account CI test guards the fix.",
      payload: "audit log",
    },
  ],
);

const ssrf = flow(
  "ميزة «اجلب رابطًا» دون SSRF (Fetch-a-URL Without SSRF)",
  "A fetch-a-URL feature without SSRF",
  "حين يجلب خادمك رابطًا يقدمه مستخدم، قد يطلب منه مهاجم عناوين داخلية لا يصلها بنفسه. الدفاع قائمة سماح وعزل ورفض للعناوين الخاصة.",
  "When your server fetches a URL a user supplies, an attacker may ask it for internal addresses they cannot reach themselves. Defence is an allowlist, isolation, and refusing private addresses.",
  [
    {
      id: "user-url",
      labelAr: "رابط المستخدم (User URL)",
      labelEn: "User URL",
      roleAr: "وجهة يقترحها العميل",
      roleEn: "A destination the client proposes",
      detailAr:
        "استيراد صورة من رابط أو معاينة رابط؛ الوجهة إدعاء عميل قد يشير إلى خدمة داخلية أو بيانات وصفية سحابية.",
      detailEn:
        "Importing an image from a link or previewing a URL; the destination is a client claim that may point at an internal service or cloud metadata.",
      examples: ["import from URL", "link preview", "webhook"],
    },
    {
      id: "allowlist",
      labelAr: "قائمة سماح (Allowlist)",
      labelEn: "Allowlist",
      roleAr: "نطاقات معروفة فقط",
      roleEn: "Known domains only",
      detailAr:
        "اسمح بنطاقات وبروتوكولات محددة (https فقط) وارفض العناوين الخاصة والمحلية بعد حل الاسم، مع حذر من إعادة التوجيه لوجهة أخرى.",
      detailEn:
        "Allow specific domains and schemes (https only) and refuse private and local addresses after resolving the name, watching for redirects to another destination.",
      examples: ["https only", "domain allowlist", "block 169.254.169.254"],
    },
    {
      id: "egress",
      labelAr: "عزل صادر (Egress Isolation)",
      labelEn: "Egress Isolation",
      roleAr: "خروج عبر بوابة مقيدة",
      roleEn: "Exit via a restricted gateway",
      detailAr:
        "خدمة الجلب تعمل معزولة بلا وصول لشبكتك الداخلية وتمر عبر وكيل صادر يفرض القائمة نفسها؛ خطأ في الكود لا يفتح الداخل.",
      detailEn:
        "The fetching service runs isolated with no access to your internal network, exiting via an egress proxy enforcing the same list; a code bug does not open the inside.",
      examples: ["egress proxy", "no internal routes", "timeout + size cap"],
    },
    {
      id: "response",
      labelAr: "استجابة آمنة (Safe Response)",
      labelEn: "Safe Response",
      roleAr: "محتوى يُتحقق منه",
      roleEn: "Verified content",
      detailAr:
        "تحقق من نوع المحتوى وحجمه قبل حفظه أو عرضه، ولا تعيد للمستخدم استجابة خام من وجهة داخلية أبدًا.",
      detailEn:
        "Verify content type and size before storing or showing it, and never return a raw response from an internal destination to the user.",
      examples: ["content-type check", "size limit", "no raw echo"],
    },
  ],
  [
    {
      ar: "يقترح المستخدم رابطًا",
      en: "The user proposes a URL",
      bodyAr: "الوجهة غير موثوقة حتى تثبت أنها من قائمتك المسموحة.",
      bodyEn:
        "The destination is untrusted until proven to be on your allowlist.",
      payload: "user URL",
    },
    {
      ar: "تفحصها قائمة السماح",
      en: "The allowlist checks it",
      bodyAr: "نطاق معروف وبروتوكول https وعنوان عام؛ غير ذلك رفض فوري.",
      bodyEn:
        "A known domain, https scheme, and public address; anything else is refused at once.",
      payload: "allowlist check",
    },
    {
      ar: "يخرج الطلب معزولًا",
      en: "The request exits isolated",
      bodyAr: "خدمة الجلب لا ترى شبكتك الداخلية أصلًا، فلا تصلها حتى لو أخطأت.",
      bodyEn:
        "The fetching service cannot see your internal network at all, so it cannot reach it even if it errs.",
      payload: "egress proxy",
    },
    {
      ar: "يعود محتوى متحقق منه",
      en: "Verified content returns",
      bodyAr: "نوع وحجم مفحوصان، ولا استجابات داخلية خام تصل للمستخدم.",
      bodyEn:
        "Type and size checked, and no raw internal responses reach the user.",
      payload: "safe content",
    },
  ],
);

export const cyberWebReviewInteractives: Record<string, LessonInteractive> = {
  "cybersecurity-foundations/malware-ransomware-defense": malwareRansomware,
  "cybersecurity-foundations/identity-passwords-mfa-passkeys": identityMfa,
  "cybersecurity-foundations/network-security-essentials": networkSecurity,
  "cybersecurity-foundations/vulnerability-management-patching":
    vulnerabilityManagement,
  "cybersecurity-foundations/incident-response-playbooks": incidentResponse,
  "web-security/owasp-top-10-map": owaspMap,
  "web-security/sql-injection-prevention": sqlInjection,
  "web-security/xss-prevention": xss,
  "web-security/authorization-broken-access-control-idor": idor,
  "web-security/ssrf-outbound-request-defense": ssrf,
};
