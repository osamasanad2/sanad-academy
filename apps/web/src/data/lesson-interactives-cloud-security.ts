import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Cloud Security lesson simulations: one interactive per lesson,
 * keyed by `${courseSlug}/${lessonSlug}` like the main registry.
 */
export const cloudSecurityInteractives: Record<string, LessonInteractive> = {
  "cloud-security/cloud-shared-responsibility-landing-zone": {
    title: {
      ar: "محاكاة: رحلة طلب سحابي عبر طبقات المسؤولية (Cloud Request Simulation)",
      en: "Simulation: a cloud request across responsibility layers",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع طلب API واحدًا من هويتك حتى البيانات: كل محطة طبقة مسؤولية، وانقر أي محطة لترى من يحميها وما الذي يخطئ فيها عادة.",
      en: "Play the simulation and follow one API request from your identity to the data: each station is a responsibility layer; click any station to see who protects it and what usually goes wrong there.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الهوية (Identity)",
          en: "Identity",
        },
        role: {
          ar: "من يطلب؟",
          en: "Who is asking?",
        },
        detail: {
          ar: "كل طلب سحابي يبدأ بهوية: مستخدم أو دور أو مفتاح وصول. هذه طبقتك أنت: مصادقة متعددة العوامل وصلاحيات أقل امتياز واعتماديات قصيرة العمر.",
          en: "Every cloud request starts with an identity: user, role, or access key. This layer is yours: MFA, least-privilege permissions, short-lived credentials.",
        },
        examples: ["MFA", "SSO", "Access Keys"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "السياسات والحواجز (Policies & Guardrails)",
          en: "Policies & Guardrails",
        },
        role: {
          ar: "هل يُسمح؟",
          en: "Is it allowed?",
        },
        detail: {
          ar: "تقيّم السياسات الطلب: صلاحيات الهوية وحواجز المنظمة. حاجز وقائي جيد يرفض التخزين العام أو إيقاف السجلات حتى لو طلبها مسؤول.",
          en: "Policies evaluate the request: identity permissions and organization guardrails. A good preventive guardrail refuses public storage or disabling logs even if an admin asks.",
        },
        examples: ["SCP", "Azure Policy", "Org Policy"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الشبكة (Network)",
          en: "Network",
        },
        role: {
          ar: "من أين وإلى أين؟",
          en: "From where to where?",
        },
        detail: {
          ar: "طبقة الشبكة تضبط الوصول: شبكات افتراضية خاصة وجدران نارية ونقاط نهاية خاصة. خطؤها الشهير: منفذ إدارة مفتوح للإنترنت كله.",
          en: "The network layer controls reachability: virtual private networks, firewalls, private endpoints. Its famous mistake: a management port open to the whole internet.",
        },
        examples: ["VPC / VNet", "Security Groups", "Private Endpoints"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "المورد والبيانات (Resource & Data)",
          en: "Resource & Data",
        },
        role: {
          ar: "ما الذي يُلمس؟",
          en: "What is touched?",
        },
        detail: {
          ar: "يصل الطلب إلى المورد: تخزين أو قاعدة أو خادم. التشفير وتصنيف البيانات وسياسات الوصول هنا مسؤوليتك في كل النماذج.",
          en: "The request reaches the resource: storage, database, or server. Encryption, data classification, and access policies here are yours in every model.",
        },
        examples: ["Encryption", "KMS", "Classification"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "السجلات والتنبيه (Logging & Alerting)",
          en: "Logging & Alerting",
        },
        role: {
          ar: "من رأى ما حدث؟",
          en: "Who saw what happened?",
        },
        detail: {
          ar: "سجل التدقيق يوثّق من فعل ماذا ومتى، والتنبيهات تصرخ عند الحساس. سجلات في حساب أمني منفصل لا يمحوها من نفّذ الفعل.",
          en: "The audit log records who did what and when; alerts shout on sensitive actions. Logs in a separate security account cannot be erased by whoever acted.",
        },
        examples: ["CloudTrail", "Activity Log", "Audit Logs"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الهوية (Identity)",
          en: "1 · Identity",
        },
        body: {
          ar: "يُوقّع الطلب باعتماديات هويتك؛ إن سُرّب المفتاح صار المهاجم أنت في نظر السحابة.",
          en: "The request is signed with your credentials; if the key leaks, the attacker is you as far as the cloud knows.",
        },
        nodeIndex: 0,
        payload: "Signed API call →",
      },
      {
        title: {
          ar: "2 · السياسات والحواجز (Policies & Guardrails)",
          en: "2 · Policies & Guardrails",
        },
        body: {
          ar: "يُفحص الطلب ضد السياسات؛ ما يخالف حاجزًا يُرفض فورًا ويُسجّل.",
          en: "The request is checked against policies; anything violating a guardrail is refused instantly and logged.",
        },
        nodeIndex: 1,
        payload: "Policy check ✓",
      },
      {
        title: {
          ar: "3 · الشبكة (Network)",
          en: "3 · Network",
        },
        body: {
          ar: "يسافر الطلب عبر الشبكة الافتراضية؛ القواعد تقرر أي مصدر يصل إلى أي مورد.",
          en: "The request travels the virtual network; rules decide which source reaches which resource.",
        },
        nodeIndex: 2,
        payload: "Packet →",
      },
      {
        title: {
          ar: "4 · المورد والبيانات (Resource & Data)",
          en: "4 · Resource & Data",
        },
        body: {
          ar: "يُنفّذ الطلب على البيانات؛ تشفير سليم وصلاحية ضيقة يجعلان الضرر محدودًا حتى عند الخطأ.",
          en: "The request executes on the data; sound encryption and narrow permissions keep damage limited even on error.",
        },
        nodeIndex: 3,
        payload: "Data accessed",
      },
      {
        title: {
          ar: "5 · السجلات والتنبيه (Logging & Alerting)",
          en: "5 · Logging & Alerting",
        },
        body: {
          ar: "يُكتب الحدث في سجل مركزي؛ تغيير حساس يطلق تنبيهًا خلال دقائق لا بعد شكوى عميل.",
          en: "The event lands in a central log; a sensitive change fires an alert within minutes, not after a customer complaint.",
        },
        nodeIndex: 4,
        payload: "Logged + alert ✓",
      },
    ],
  },
  "cloud-security/cloud-iam-least-privilege": {
    title: {
      ar: "محاكاة: رحلة طلب عبر بوابات الهوية (IAM Request Simulation)",
      en: "Simulation: a request through the identity gates",
    },
    intro: {
      ar: "تتبّع طلب حذف حاوية تخزين عبر بوابات IAM: مصادقة، سياسات، شروط، رفض صريح، ثم سجل تدقيق. انقر كل بوابة لترى قرارها.",
      en: "Follow a delete-bucket request through IAM gates: authentication, policies, conditions, explicit deny, then audit log. Click each gate to see its decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "المصادقة (Authentication)",
          en: "Authentication",
        },
        role: {
          ar: "إثبات من أنت",
          en: "Proving who you are",
        },
        detail: {
          ar: "تبدأ الجلسة بدخول موحد ومصادقة متعددة العوامل، فتصدر اعتماديات مؤقتة تنتهي خلال ساعات لا مفاتيح دائمة.",
          en: "The session starts with SSO and MFA, issuing temporary credentials that expire in hours, not permanent keys.",
        },
        examples: ["SSO", "MFA", "Passkeys"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "سياسة الهوية (Identity Policy)",
          en: "Identity Policy",
        },
        role: {
          ar: "ما المسموح لدورك؟",
          en: "What may your role do?",
        },
        detail: {
          ar: "تفحص المنصة سياسة الدور: هل فعل الحذف مسموح أصلًا وعلى أي موارد؟ دور قراءة فقط يُرفض هنا فورًا.",
          en: "The platform checks the role policy: is delete allowed at all, and on which resources? A read-only role is refused right here.",
        },
        examples: ["Allow", "Actions", "Resources"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الشروط (Conditions)",
          en: "Conditions",
        },
        role: {
          ar: "بأي قيود؟",
          en: "Under what constraints?",
        },
        detail: {
          ar: "الشروط تضيّق السماح: MFA حاضرة؟ الشبكة معروفة؟ المنطقة معتمدة؟ شرط واحد فاشل يحوّل السماح إلى رفض.",
          en: "Conditions narrow the allow: MFA present? Known network? Approved region? One failed condition turns allow into deny.",
        },
        examples: ["MFA present", "Source network", "Region"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الرفض الصريح والحواجز (Explicit Deny)",
          en: "Explicit Deny",
        },
        role: {
          ar: "ما الممنوع مطلقًا؟",
          en: "What is absolutely forbidden?",
        },
        detail: {
          ar: "حواجز المنظمة ترفض أفعالًا خطرة مهما كانت الصلاحيات: حذف حاويات إنتاج أو إيقاف السجلات. الرفض الصريح يتغلب على أي سماح.",
          en: "Organization guardrails refuse dangerous actions regardless of permissions: deleting production buckets or disabling logs. Explicit deny beats any allow.",
        },
        examples: ["SCP", "Azure Policy", "Deny wins"],
        hue: 15,
      },
      {
        id: "stage-5",
        label: {
          ar: "سجل التدقيق (Audit Log)",
          en: "Audit Log",
        },
        role: {
          ar: "توثيق القرار",
          en: "Recording the decision",
        },
        detail: {
          ar: "كل قرار سماح أو رفض يُكتب في سجل تدقيق مركزي: من طلب، ماذا، متى، ومن أين. محاولات الرفض المتكررة إشارة إنذار مبكر.",
          en: "Every allow or deny decision lands in a central audit log: who asked, what, when, from where. Repeated denials are an early-warning signal.",
        },
        examples: ["CloudTrail", "Activity Log", "Alerts"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المصادقة (Authentication)",
          en: "1 · Authentication",
        },
        body: {
          ar: "تسجّل دخولك بـSSO وMFA وترتدي دور مهندس تشغيل بجلسة قصيرة.",
          en: "You sign in with SSO and MFA and assume an operations role for a short session.",
        },
        nodeIndex: 0,
        payload: "Session token →",
      },
      {
        title: {
          ar: "2 · سياسة الهوية (Identity Policy)",
          en: "2 · Identity Policy",
        },
        body: {
          ar: "يُقارن فعل الحذف بسياسة الدور؛ السماح الضيق يمرر الطلب للبوابة التالية.",
          en: "The delete action is matched against the role policy; a narrow allow passes the request onward.",
        },
        nodeIndex: 1,
        payload: "Allow? →",
      },
      {
        title: {
          ar: "3 · الشروط (Conditions)",
          en: "3 · Conditions",
        },
        body: {
          ar: "تُقيّم الشروط؛ جلسة بلا MFA تُرفض رغم سماح السياسة الأساسي.",
          en: "Conditions evaluate; a session without MFA is refused despite the base policy allow.",
        },
        nodeIndex: 2,
        payload: "Conditions ✓",
      },
      {
        title: {
          ar: "4 · الرفض الصريح والحواجز (Explicit Deny)",
          en: "4 · Explicit Deny",
        },
        body: {
          ar: "حاجز المنظمة يرفض حذف حاوية الإنتاج؛ الطلب يتوقف هنا ويُسجّل.",
          en: "The organization guardrail refuses deleting the production bucket; the request stops here and is logged.",
        },
        nodeIndex: 3,
        payload: "DENIED ✗",
      },
      {
        title: {
          ar: "5 · سجل التدقيق (Audit Log)",
          en: "5 · Audit Log",
        },
        body: {
          ar: "يُوثّق الرفض في السجل؛ تنبيه يصل فريق الأمن عن محاولة حذف إنتاج.",
          en: "The denial is recorded; an alert reaches the security team about the production-delete attempt.",
        },
        nodeIndex: 4,
        payload: "Logged + alert ✓",
      },
    ],
  },
  "cloud-security/cloud-organizations-guardrails": {
    title: {
      ar: "محاكاة: محاولة خطرة تصطدم بحواجز المنظمة (Guardrail Simulation)",
      en: "Simulation: a dangerous attempt hits organization guardrails",
    },
    intro: {
      ar: "مهندس في حساب تطوير يحاول إيقاف السجلات وجعل تخزين عامًا ونشر خادم في منطقة غريبة. تتبّع كل محاولة عبر طبقات الحواجز.",
      en: "An engineer in a dev account tries to disable logs, make storage public, and launch a server in a strange region. Follow each attempt through the guardrail layers.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "حساب التطوير (Dev Account)",
          en: "Dev Account",
        },
        role: {
          ar: "بيئة معزولة",
          en: "Isolated environment",
        },
        detail: {
          ar: "حساب التطوير معزول بنيويًا عن الإنتاج: لا شبكة مشتركة ولا بيانات عملاء ولا صلاحيات تعبر الحسابات إلا بسياسة صريحة.",
          en: "The dev account is structurally isolated from production: no shared network, no customer data, no permissions crossing accounts without explicit policy.",
        },
        examples: ["Isolation", "No prod data"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "حاجز السجلات (Log Guardrail)",
          en: "Log Guardrail",
        },
        role: {
          ar: "رفض إيقاف التدقيق",
          en: "Refusing to stop auditing",
        },
        detail: {
          ar: "سياسة منظمة ترفض إيقاف أو حذف سجل التدقيق على كل الحسابات، حتى لمسؤوليها. الأدلة لا تُطفأ من الداخل.",
          en: "An organization policy refuses disabling or deleting audit logs in every account, even for its admins. Evidence cannot be switched off from inside.",
        },
        examples: ["SCP Deny", "Immutable logs"],
        hue: 15,
      },
      {
        id: "stage-3",
        label: {
          ar: "حاجز التخزين العام (Public Storage Guardrail)",
          en: "Public Storage Guardrail",
        },
        role: {
          ar: "رفض العمومية",
          en: "Refusing public access",
        },
        detail: {
          ar: "حاجز يمنع سياسات التخزين العامة، وفحص وضعية كاشف ينبّه عن أي محاولة. الاستثناء الوحيد موقع عام موثق ومؤقت.",
          en: "A guardrail blocks public storage policies, and detective posture scanning alerts on any attempt. The only exception is a documented, temporary public site.",
        },
        examples: ["Block Public Access", "Posture scan"],
        hue: 35,
      },
      {
        id: "stage-4",
        label: {
          ar: "حاجز المناطق (Region Guardrail)",
          en: "Region Guardrail",
        },
        role: {
          ar: "مناطق معتمدة فقط",
          en: "Approved regions only",
        },
        detail: {
          ar: "إنشاء موارد خارج مناطق معتمدة مرفوض: يمنع تسرب البيانات جغرافيًا ويخنق تعدين العملات في مناطق لا تراقبها.",
          en: "Creating resources outside approved regions is refused: it prevents geographic data leakage and starves crypto-mining in regions you do not watch.",
        },
        examples: ["Region deny", "Data residency"],
        hue: 195,
      },
      {
        id: "stage-5",
        label: {
          ar: "حساب السجلات المركزي (Central Log Account)",
          en: "Central Log Account",
        },
        role: {
          ar: "أدلة سليمة وتنبيه",
          en: "Intact evidence and alerting",
        },
        detail: {
          ar: "كل المحاولات موثقة في حساب سجلات لا يصله فريق التطوير. النمط المتكرر يطلق تحقيقًا: خطأ بريء أم هوية مسرّبة؟",
          en: "Every attempt is recorded in a log account the dev team cannot reach. A repeated pattern triggers investigation: innocent mistake or leaked identity?",
        },
        examples: ["Log archive", "SIEM", "Alerts"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حساب التطوير (Dev Account)",
          en: "1 · Dev Account",
        },
        body: {
          ar: "تبدأ المحاولات داخل حساب التطوير؛ حتى لو نجحت محليًا فالإنتاج بعيد بنيويًا.",
          en: "Attempts begin inside the dev account; even local success leaves production structurally distant.",
        },
        nodeIndex: 0,
        payload: "Attempt →",
      },
      {
        title: {
          ar: "2 · حاجز السجلات (Log Guardrail)",
          en: "2 · Log Guardrail",
        },
        body: {
          ar: "محاولة إيقاف السجل تُرفض فورًا وتُوثّق في حساب السجلات المركزي.",
          en: "The stop-logging attempt is refused instantly and recorded in the central log account.",
        },
        nodeIndex: 1,
        payload: "DENIED ✗",
      },
      {
        title: {
          ar: "3 · حاجز التخزين العام (Public Storage Guardrail)",
          en: "3 · Public Storage Guardrail",
        },
        body: {
          ar: "محاولة جعل الحاوية عامة تُرفض، ويصل تنبيه لفريق الأمن خلال دقائق.",
          en: "Making the bucket public is refused, and an alert reaches the security team within minutes.",
        },
        nodeIndex: 2,
        payload: "DENIED + alert",
      },
      {
        title: {
          ar: "4 · حاجز المناطق (Region Guardrail)",
          en: "4 · Region Guardrail",
        },
        body: {
          ar: "خادم في منطقة غير معتمدة يُرفض إنشاؤه قبل أن يولد أصلًا.",
          en: "A server in an unapproved region is refused creation before it is even born.",
        },
        nodeIndex: 3,
        payload: "DENIED ✗",
      },
      {
        title: {
          ar: "5 · حساب السجلات المركزي (Central Log Account)",
          en: "5 · Central Log Account",
        },
        body: {
          ar: "تصل الأدلة سليمة لفريق الأمن مع سياق كامل للتحقيق والتعليم.",
          en: "Evidence reaches the security team intact with full context for investigation and coaching.",
        },
        nodeIndex: 4,
        payload: "Evidence ✓",
      },
    ],
  },
  "cloud-security/cloud-network-security": {
    title: {
      ar: "محاكاة: رحلة طلب عبر طبقات الشبكة (Network Journey Simulation)",
      en: "Simulation: a request through network tiers",
    },
    intro: {
      ar: "تتبّع طلب شراء من متصفح عميل حتى قاعدة البيانات والعودة: كل محطة طبقة شبكية بقواعد قبول صارمة، وانقرها لترى ما ترفضه.",
      en: "Follow a purchase request from a customer browser to the database and back: each station is a network tier with strict accept rules; click to see what it refuses.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الحافة وWAF (Edge & WAF)",
          en: "Edge & WAF",
        },
        role: {
          ar: "تصفية قبل الدخول",
          en: "Filtering before entry",
        },
        detail: {
          ar: "شبكة توصيل المحتوى وجدار تطبيقات الويب يفحصان الطلب: حقن وبوتات ومعدل مفرط تُرفض هنا، وTLS يبدأ مشفرًا من المتصفح.",
          en: "CDN and WAF inspect the request: injection, bots, and excess rate are refused here, and TLS starts encrypted from the browser.",
        },
        examples: ["CDN", "WAF", "Rate limit"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "موازن الحمل (Load Balancer)",
          en: "Load Balancer",
        },
        role: {
          ar: "الباب العام الوحيد",
          en: "The only public door",
        },
        detail: {
          ar: "موازن الحمل في الشبكة الفرعية العامة هو المكوّن الوحيد بعنوان عام، يقبل 443 فقط ويوزع على خوادم تطبيق خاصة لا عنوان عام لها.",
          en: "The load balancer in the public subnet is the only component with a public address, accepting 443 only and distributing to private app servers with no public address.",
        },
        examples: ["443 only", "Health checks"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "خادم التطبيق (App Server)",
          en: "App Server",
        },
        role: {
          ar: "منطق العمل في شبكة خاصة",
          en: "Business logic in a private subnet",
        },
        detail: {
          ar: "خادم التطبيق يقبل من موازن الحمل فقط، وخروجه بقائمة سماح: بوابة دفع وتحديثات ونقاط نهاية خاصة. لا منفذ إدارة مفتوح؛ الإدارة بالهوية.",
          en: "The app server accepts only from the load balancer; its egress is allowlisted: payment gateway, updates, private endpoints. No open management port; administration is by identity.",
        },
        examples: ["Private subnet", "Egress allowlist"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "قاعدة البيانات (Database)",
          en: "Database",
        },
        role: {
          ar: "عمق خاص بلا إنترنت",
          en: "Deep private, no internet",
        },
        detail: {
          ar: "قاعدة البيانات في شبكة خاصة عميقة تقبل منفذها من مجموعة أمان التطبيق فقط، بلا مسار إنترنت وارد أو صادر. محاولات المسح الخارجية لا تراها أصلًا.",
          en: "The database sits in a deep private subnet accepting its port only from the app security group, with no inbound or outbound internet path. External scanning never sees it at all.",
        },
        examples: ["5432 from app SG", "No public route"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "العودة والتوثيق (Return & Logging)",
          en: "Return & Logging",
        },
        role: {
          ar: "رد وسجلات تدفق",
          en: "Response and flow logs",
        },
        detail: {
          ar: "يعود الرد عبر الطبقات نفسها مشفرًا، وسجلات تدفق الشبكة توثق من اتصل بمن ومتى لكشف الشذوذ والحركة الجانبية.",
          en: "The response returns through the same tiers encrypted, while network flow logs record who connected to whom and when, exposing anomalies and lateral movement.",
        },
        examples: ["Flow logs", "TLS end-to-end"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحافة وWAF (Edge & WAF)",
          en: "1 · Edge & WAF",
        },
        body: {
          ar: "يصل طلب الشراء مشفرًا؛ WAF يمرر السليم ويصد أنماط الهجوم المعروفة.",
          en: "The purchase request arrives encrypted; the WAF passes the clean and blocks known attack patterns.",
        },
        nodeIndex: 0,
        payload: "HTTPS request →",
      },
      {
        title: {
          ar: "2 · موازن الحمل (Load Balancer)",
          en: "2 · Load Balancer",
        },
        body: {
          ar: "يُسلّم الطلب لخادم تطبيق سليم داخل الشبكة الخاصة.",
          en: "The request is handed to a healthy app server inside the private network.",
        },
        nodeIndex: 1,
        payload: "Forward →",
      },
      {
        title: {
          ar: "3 · خادم التطبيق (App Server)",
          en: "3 · App Server",
        },
        body: {
          ar: "ينفّذ منطق الشراء ويطلب بيانات المنتج من قاعدة البيانات.",
          en: "It runs the purchase logic and requests product data from the database.",
        },
        nodeIndex: 2,
        payload: "Query →",
      },
      {
        title: {
          ar: "4 · قاعدة البيانات (Database)",
          en: "4 · Database",
        },
        body: {
          ar: "ترد قاعدة البيانات بالبيانات المطلوبة لخادم التطبيق وحده.",
          en: "The database replies with the requested data to the app server alone.",
        },
        nodeIndex: 3,
        payload: "Rows ←",
      },
      {
        title: {
          ar: "5 · العودة والتوثيق (Return & Logging)",
          en: "5 · Return & Logging",
        },
        body: {
          ar: "يصل تأكيد الشراء للمتصفح، وتبقى سجلات التدفق شاهدة على الرحلة كلها.",
          en: "The purchase confirmation reaches the browser, and flow logs witness the whole journey.",
        },
        nodeIndex: 4,
        payload: "200 OK ✓",
      },
    ],
  },
  "cloud-security/cloud-data-protection-encryption": {
    title: {
      ar: "محاكاة: رحلة ملف سري مشفرًا (Encrypted File Simulation)",
      en: "Simulation: a confidential file's encrypted journey",
    },
    intro: {
      ar: "تتبّع فاتورة عميل من رفعها حتى تنزيلها برابط مؤقت: تصنيف وتشفير مغلف وتخزين خاص وسجل. انقر كل محطة لترى ضابطها.",
      en: "Follow a customer invoice from upload to presigned download: classification, envelope encryption, private storage, and logging. Click each station for its control.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "التصنيف (Classification)",
          en: "Classification",
        },
        role: {
          ar: "سرية: ضوابط مشددة",
          en: "Confidential: strict controls",
        },
        detail: {
          ar: "تُوسم الفاتورة سرية بمالكها، فتفرض القواعد: مفتاح KMS مخصص، أدوار مسماة، تنبيه قراءة جماعية، واحتفاظ محدد.",
          en: "The invoice is tagged confidential with an owner, so rules impose: dedicated KMS key, named roles, bulk-read alerts, defined retention.",
        },
        examples: ["Confidential", "Owner tag"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "مفتاح البيانات (Data Key)",
          en: "Data Key",
        },
        role: {
          ar: "تشفير محلي سريع",
          en: "Fast local encryption",
        },
        detail: {
          ar: "يطلب التطبيق مفتاح بيانات من KMS، يشفّر الملف محليًا، ويخزن مفتاح البيانات مشفرًا بالمفتاح الرئيسي بجانب الملف.",
          en: "The app requests a data key from KMS, encrypts the file locally, and stores the data key encrypted by the master key beside the file.",
        },
        examples: ["Envelope", "AES"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "التخزين الخاص (Private Storage)",
          en: "Private Storage",
        },
        role: {
          ar: "عمومية محظورة بنيويًا",
          en: "Public blocked structurally",
        },
        detail: {
          ar: "يُحفظ الملف المشفر في حاوية خاصة: حظر عمومية على مستوى الحساب، سياسة تسمي الأدوار، وتشفير نقل إلزامي.",
          en: "The encrypted file rests in a private bucket: account-level public block, a policy naming roles, and mandatory transport encryption.",
        },
        examples: ["Block Public Access", "TLS only"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "رابط موقع مؤقت (Presigned URL)",
          en: "Presigned URL",
        },
        role: {
          ar: "مشاركة ضيقة بدقائق",
          en: "Narrow sharing in minutes",
        },
        detail: {
          ar: "عند طلب العميل فاتورته يتحقق التطبيق من ملكيته ثم يولّد رابط قراءة لكائن واحد ينتهي بعشر دقائق ويُسجّل توليده.",
          en: "When the customer requests their invoice, the app verifies ownership, then generates a read link for one object expiring in ten minutes, logging its generation.",
        },
        examples: ["GET one object", "10 min expiry"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "فك وسجل (Decrypt & Log)",
          en: "Decrypt & Log",
        },
        role: {
          ar: "KMS يتحقق ويوثق",
          en: "KMS verifies and records",
        },
        detail: {
          ar: "فك التشفير يمر بـKMS: تحقق من هوية الطالب وسياسة المفتاح، وتسجيل العملية. قراءات جماعية شاذة تنبّه فريق الأمن.",
          en: "Decryption passes through KMS: caller identity and key policy verified, operation logged. Anomalous bulk reads alert the security team.",
        },
        examples: ["KMS audit", "Bulk alerts"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التصنيف (Classification)",
          en: "1 · Classification",
        },
        body: {
          ar: "يدخل الملف مصنفًا؛ مستوى الخطورة يقرر كل ضابط لاحق.",
          en: "The file enters classified; its danger level decides every later control.",
        },
        nodeIndex: 0,
        payload: "Invoice →",
      },
      {
        title: {
          ar: "2 · مفتاح البيانات (Data Key)",
          en: "2 · Data Key",
        },
        body: {
          ar: "يتحول الملف إلى بايتات مشفرة؛ المفتاح النصي يُمحى من الذاكرة.",
          en: "The file becomes encrypted bytes; the plaintext key is wiped from memory.",
        },
        nodeIndex: 1,
        payload: "Ciphertext →",
      },
      {
        title: {
          ar: "3 · التخزين الخاص (Private Storage)",
          en: "3 · Private Storage",
        },
        body: {
          ar: "يستقر الملف مشفرًا خاصًا؛ مسح الإنترنت لا يراه أصلًا.",
          en: "The file rests encrypted and private; internet scanning never sees it.",
        },
        nodeIndex: 2,
        payload: "Stored 🔒",
      },
      {
        title: {
          ar: "4 · رابط موقع مؤقت (Presigned URL)",
          en: "4 · Presigned URL",
        },
        body: {
          ar: "يُسلّم رابط مؤقت ضيق؛ تسريبه ضرره ملف واحد لدقائق.",
          en: "A narrow temporary link is issued; leaking it harms one file for minutes.",
        },
        nodeIndex: 3,
        payload: "Link →",
      },
      {
        title: {
          ar: "5 · فك وسجل (Decrypt & Log)",
          en: "5 · Decrypt & Log",
        },
        body: {
          ar: "تصل الفاتورة لصاحبها، ويبقى سجل كامل بمن فك ماذا ومتى.",
          en: "The invoice reaches its owner, with a complete log of who decrypted what and when.",
        },
        nodeIndex: 4,
        payload: "Delivered ✓",
      },
    ],
  },
  "cloud-security/cloud-secrets-workload-identity": {
    title: {
      ar: "محاكاة: نشر بلا مفاتيح عبر OIDC (OIDC Deploy Simulation)",
      en: "Simulation: keyless deployment via OIDC",
    },
    intro: {
      ar: "تتبّع عملية نشر من التزام كود حتى إنتاج دون أي مفتاح مخزن: رمز هوية قصير وشروط ثقة ودور ضيق وسجل تدقيق.",
      en: "Follow a deployment from code commit to production with no stored key: short identity token, trust conditions, narrow role, and audit log.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "التزام الكود (Code Commit)",
          en: "Code Commit",
        },
        role: {
          ar: "فرع main محمي",
          en: "Protected main branch",
        },
        detail: {
          ar: "يُدمج الكود في فرع محمي بعد مراجعة وفحوص ومسح أسرار وحظر دفع يرفض أي مفتاح متسلل.",
          en: "Code merges into a protected branch after review, checks, secret scanning, and push protection refusing any slipped key.",
        },
        examples: ["Branch protection", "Secret scan"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "رمز OIDC (OIDC Token)",
          en: "OIDC Token",
        },
        role: {
          ar: "هوية تشغيل قصيرة",
          en: "Short run identity",
        },
        detail: {
          ar: "يصدر مزوّد خط النشر رمز هوية موقّعًا يصف المستودع والفرع والبيئة ورقم التشغيل، صالحًا دقائق.",
          en: "The pipeline provider issues a signed identity token describing repo, branch, environment, and run number, valid for minutes.",
        },
        examples: ["Signed JWT", "Minutes-lived"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "شروط الثقة (Trust Conditions)",
          en: "Trust Conditions",
        },
        role: {
          ar: "مستودع وفرع وبيئة",
          en: "Repo, branch, environment",
        },
        detail: {
          ar: "تتحقق السحابة من التوقيع والشروط: مستودع مسمى وفرع main وبيئة إنتاج فقط. فرع تجريبي يُرفض هنا.",
          en: "The cloud verifies signature and conditions: named repo, main branch, production environment only. An experimental branch is refused here.",
        },
        examples: ["Repo condition", "Branch condition"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "دور نشر ضيق (Narrow Deploy Role)",
          en: "Narrow Deploy Role",
        },
        role: {
          ar: "خدمة واحدة حساب واحد",
          en: "One service, one account",
        },
        detail: {
          ar: "تصدر اعتماديات دقائق بدور ينشر خدمة واحدة في حساب واحد، لا إدارة منظمة ولا قراءة بيانات عملاء.",
          en: "Minutes-lived credentials issue with a role deploying one service in one account—not org management, not reading customer data.",
        },
        examples: ["Least privilege", "Auto-expire"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "سجل التدقيق (Audit Log)",
          en: "Audit Log",
        },
        role: {
          ar: "من نشر ماذا ومتى",
          en: "Who deployed what, when",
        },
        detail: {
          ar: "يوثق سجل التدقيق التشغيل والمستودع والالتزام والدور. لا مفتاح بقي ليعمل غدًا من أي مكان.",
          en: "The audit log records run, repo, commit, and role. No key remains to work tomorrow from anywhere.",
        },
        examples: ["Commit identity", "No stored key"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التزام الكود (Code Commit)",
          en: "1 · Code Commit",
        },
        body: {
          ar: "ينطلق خط النشر من التزام موثق بلا أي سر في المستودع.",
          en: "The pipeline starts from a documented commit with no secret in the repo.",
        },
        nodeIndex: 0,
        payload: "Commit →",
      },
      {
        title: {
          ar: "2 · رمز OIDC (OIDC Token)",
          en: "2 · OIDC Token",
        },
        body: {
          ar: "يقدم خط النشر رمز هويته للسحابة طالبًا دور النشر.",
          en: "The pipeline presents its identity token to the cloud requesting the deploy role.",
        },
        nodeIndex: 1,
        payload: "Token →",
      },
      {
        title: {
          ar: "3 · شروط الثقة (Trust Conditions)",
          en: "3 · Trust Conditions",
        },
        body: {
          ar: "تُطابق الشروط؛ أي انحراف يرفض إصدار الاعتماديات.",
          en: "Conditions match; any deviation refuses credential issuance.",
        },
        nodeIndex: 2,
        payload: "Verified ✓",
      },
      {
        title: {
          ar: "4 · دور نشر ضيق (Narrow Deploy Role)",
          en: "4 · Narrow Deploy Role",
        },
        body: {
          ar: "ينشر خط النشر الخدمة باعتماديات تنتهي بانتهاء التشغيل.",
          en: "The pipeline deploys the service with credentials expiring at run end.",
        },
        nodeIndex: 3,
        payload: "Deploy →",
      },
      {
        title: {
          ar: "5 · سجل التدقيق (Audit Log)",
          en: "5 · Audit Log",
        },
        body: {
          ar: "يكتمل النشر موثقًا، وتموت الاعتماديات مع نهاية التشغيل.",
          en: "Deployment completes documented, and credentials die with the run.",
        },
        nodeIndex: 4,
        payload: "Deployed ✓",
      },
    ],
  },
  "cloud-security/cloud-logging-audit-inventory": {
    title: {
      ar: "محاكاة: فعل حساس من الطلب حتى التنبيه (Sensitive Action Simulation)",
      en: "Simulation: a sensitive action from request to alert",
    },
    intro: {
      ar: "مسؤول يمنح صلاحيات شاملة لمستخدم جديد ليلًا. تتبّع الفعل عبر سجل التدقيق والتجميع المركزي وقاعدة التنبيه حتى وصوله فريق الأمن.",
      en: "An admin grants sweeping permissions to a new user at night. Follow the action through audit log, central aggregation, and alert rule until it reaches the security team.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "طلب الإدارة (Management Request)",
          en: "Management Request",
        },
        role: {
          ar: "منح صلاحيات شاملة",
          en: "Granting sweeping permissions",
        },
        detail: {
          ar: "طلب API يمنح سياسة مسؤول لمستخدم جديد. الهوية والشبكة والزمن والهدف كلها جزء من الحدث منذ لحظته الأولى.",
          en: "An API request grants an admin policy to a new user. Identity, network, time, and target are all part of the event from its first moment.",
        },
        examples: ["Attach policy", "Admin grant"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "سجل تدقيق التحكم (Control Audit Log)",
          en: "Control Audit Log",
        },
        role: {
          ar: "توثيق لا يُمحى محليًا",
          en: "Documentation not erasable locally",
        },
        detail: {
          ar: "يكتب سجل التدقيق الحدث: الفاعل والفعل والهدف والمصدر والنتيجة، ويرسله لحساب السجلات المركزي خلال دقائق.",
          en: "The audit log writes the event—actor, action, target, source, result—and ships it to the central log account within minutes.",
        },
        examples: ["CloudTrail", "Activity Log"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "التجميع المركزي (Central Aggregation)",
          en: "Central Aggregation",
        },
        role: {
          ar: "أدلة مقفلة الاحتفاظ",
          en: "Retention-locked evidence",
        },
        detail: {
          ar: "يستقر الحدث في أرشيف مقفل الاحتفاظ بصلاحيات قراءة للأمن والمدققين فقط، قابلًا للبحث والربط بأحداث أخرى.",
          en: "The event rests in a retention-locked archive readable only by security and auditors, searchable and correlatable with other events.",
        },
        examples: ["Retention lock", "Searchable"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "قاعدة التنبيه (Alert Rule)",
          en: "Alert Rule",
        },
        role: {
          ar: "فعل حساس = صراخ فوري",
          en: "Sensitive action = instant shout",
        },
        detail: {
          ar: "قاعدة تنبيه تطابق منح صلاحيات مسؤول خارج ساعات العمل فتطلق تنبيهًا بسياق كامل: من منح لمن ومن أين.",
          en: "An alert rule matches an after-hours admin grant and fires with full context: who granted to whom, from where.",
        },
        examples: ["Admin grant", "After hours"],
        hue: 15,
      },
      {
        id: "stage-5",
        label: {
          ar: "استجابة فريق الأمن (Security Response)",
          en: "Security Response",
        },
        role: {
          ar: "تحقق واحتواء",
          en: "Verify and contain",
        },
        detail: {
          ar: "يتحقق فريق الأمن من شرعية المنح مع مالكه؛ إن كان مريبًا يُلغى فورًا وتُفحص هوية الفاعل وسجلها الكامل.",
          en: "The security team verifies legitimacy with the owner; if suspicious, the grant is revoked instantly and the actor's identity and full history examined.",
        },
        examples: ["Verify owner", "Revoke if rogue"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب الإدارة (Management Request)",
          en: "1 · Management Request",
        },
        body: {
          ar: "يُنفّذ الطلب؛ المنح يسري فورًا لكنه موثق بالكامل.",
          en: "The request executes; the grant is effective immediately but fully documented.",
        },
        nodeIndex: 0,
        payload: "API call →",
      },
      {
        title: {
          ar: "2 · سجل تدقيق التحكم (Control Audit Log)",
          en: "2 · Control Audit Log",
        },
        body: {
          ar: "يُوثّق المنح ويسافر لحساب أمني لا يعدّله من نفّذه.",
          en: "The grant is documented and travels to a security account its executor cannot modify.",
        },
        nodeIndex: 1,
        payload: "Event →",
      },
      {
        title: {
          ar: "3 · التجميع المركزي (Central Aggregation)",
          en: "3 · Central Aggregation",
        },
        body: {
          ar: "تصبح الأدلة محفوظة حتى لو حاول أحد محو أثره لاحقًا.",
          en: "Evidence is preserved even if someone later tries to erase their trace.",
        },
        nodeIndex: 2,
        payload: "Archived 🔒",
      },
      {
        title: {
          ar: "4 · قاعدة التنبيه (Alert Rule)",
          en: "4 · Alert Rule",
        },
        body: {
          ar: "يُطلق التنبيه خلال دقائق لا عند مراجعة شهرية.",
          en: "The alert fires within minutes, not at a monthly review.",
        },
        nodeIndex: 3,
        payload: "ALERT ⚠",
      },
      {
        title: {
          ar: "5 · استجابة فريق الأمن (Security Response)",
          en: "5 · Security Response",
        },
        body: {
          ar: "يُحسم الأمر بسياق كامل: منح مشروع موثق أو احتواء فوري.",
          en: "The matter resolves with full context: a documented legitimate grant or instant containment.",
        },
        nodeIndex: 4,
        payload: "Resolved ✓",
      },
    ],
  },
  "cloud-security/cloud-compute-hardening": {
    title: {
      ar: "محاكاة: ولادة خادم آمن واستبداله (Server Lifecycle Simulation)",
      en: "Simulation: secure server birth and replacement",
    },
    intro: {
      ar: "تتبّع خادم ويب من صورة ذهبية مفحوصة حتى استبداله بصورة أحدث: لا منافذ إدارة، IMDSv2، وتحديثات مقاسة.",
      en: "Follow a web server from scanned golden image to replacement with a newer image: no management ports, IMDSv2, measured patching.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "بناء الصورة (Image Build)",
          en: "Image Build",
        },
        role: {
          ar: "أساس محدّث محصّن",
          en: "Updated hardened base",
        },
        detail: {
          ar: "تُبنى الصورة من أساس رسمي محدّث مع تحصين موثق ووكيل سجلات وبلا أسرار أو منفذ إدارة مفتوح.",
          en: "The image builds from an updated official base with documented hardening, a log agent, and no secrets or open management port.",
        },
        examples: ["Hardened base", "No secrets"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "فحص واعتماد (Scan & Approve)",
          en: "Scan & Approve",
        },
        role: {
          ar: "لا حرج مستغل",
          en: "No exploitable critical",
        },
        detail: {
          ar: "فحص ثغرات يرفض الصورة إن حملت ثغرة حرجة مستغلة؛ المعتمدة فقط يسمح حاجز المنظمة بإطلاقها.",
          en: "Vulnerability scanning rejects the image if it carries an exploitable critical flaw; only approved versions may launch per org guardrail.",
        },
        examples: ["Vuln scan", "Approved only"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "إطلاق بهوية دور (Launch with Role)",
          en: "Launch with Role",
        },
        role: {
          ar: "اعتماديات مؤقتة محمية",
          en: "Protected temporary credentials",
        },
        detail: {
          ar: "ينطلق الخادم في شبكة خاصة بدور ضيق وIMDSv2 يفرض رمز جلسة، فلا تسرق SSRF اعتمادياته بطلب بسيط.",
          en: "The server launches in a private subnet with a narrow role and IMDSv2 requiring a session token, so SSRF cannot steal credentials with a simple request.",
        },
        examples: ["Private subnet", "IMDSv2"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "مراقبة وتحديث مقاس (Monitor & Patch)",
          en: "Monitor & Patch",
        },
        role: {
          ar: "مهل خطورة وامتثال",
          en: "Severity windows, compliance",
        },
        detail: {
          ar: "فحص ثغرات مستمر يقيس تأخر التحديثات بمهل خطورة؛ تحديثات صغيرة آلية وإعادة تشغيل مجدولة.",
          en: "Continuous vulnerability scanning measures patch lateness against severity windows; small updates automate with scheduled reboots.",
        },
        examples: ["Compliance report", "Auto-patch"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "استبدال بصورة أحدث (Replace with Newer)",
          en: "Replace with Newer",
        },
        role: {
          ar: "تدوير لا ترقيع أبدي",
          en: "Roll, not eternal patching",
        },
        detail: {
          ar: "عند ترقية رئيسية أو انحراف، ينطلق خادم جديد من صورة أحدث وتتحول الحركة ويُحذف القديم. لا خادم ثلج يتراكم.",
          en: "On major upgrade or drift, a fresh server launches from a newer image, traffic shifts, and the old is deleted. No snowflake accumulates.",
        },
        examples: ["Immutable", "Rollback ready"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بناء الصورة (Image Build)",
          en: "1 · Image Build",
        },
        body: {
          ar: "تولد صورة مرقمة الإصدار جاهزة للفحص لا للإنتاج مباشرة.",
          en: "A versioned image is born ready for scanning, not directly for production.",
        },
        nodeIndex: 0,
        payload: "Image v42 →",
      },
      {
        title: {
          ar: "2 · فحص واعتماد (Scan & Approve)",
          en: "2 · Scan & Approve",
        },
        body: {
          ar: "تجتاز الصورة الفحص وتُعتمد للإطلاق في الإنتاج.",
          en: "The image passes scanning and is approved for production launch.",
        },
        nodeIndex: 1,
        payload: "Approved ✓",
      },
      {
        title: {
          ar: "3 · إطلاق بهوية دور (Launch with Role)",
          en: "3 · Launch with Role",
        },
        body: {
          ar: "يعمل الخادم بهوية مؤقتة محمية وبلا منفذ إدارة وارد.",
          en: "The server runs with protected temporary identity and no inbound management port.",
        },
        nodeIndex: 2,
        payload: "Running →",
      },
      {
        title: {
          ar: "4 · مراقبة وتحديث مقاس (Monitor & Patch)",
          en: "4 · Monitor & Patch",
        },
        body: {
          ar: "يبقى الخادم ضمن مهل الإصلاح أو يظهر متأخرًا بمالك مسؤول.",
          en: "The server stays within repair windows or appears late with a responsible owner.",
        },
        nodeIndex: 3,
        payload: "Compliant ✓",
      },
      {
        title: {
          ar: "5 · استبدال بصورة أحدث (Replace with Newer)",
          en: "5 · Replace with Newer",
        },
        body: {
          ar: "يُستبدل الخادم نظيفًا؛ الحالة معروفة والتراجع ممكن.",
          en: "The server is cleanly replaced; state is known and rollback possible.",
        },
        nodeIndex: 4,
        payload: "Replaced ✓",
      },
    ],
  },
  "cloud-security/cloud-containers-kubernetes-security": {
    title: {
      ar: "محاكاة: حاوية من البناء حتى التشغيل الآمن (Container Lifecycle Simulation)",
      en: "Simulation: a container from build to secure runtime",
    },
    intro: {
      ar: "تتبّع حاوية API من بناء صورة صغيرة موقعة حتى تشغيل معزول مراقب في العنقود، وانقر كل محطة لضابطها.",
      en: "Follow an API container from small signed image build to isolated monitored cluster runtime; click each station for its control.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "بناء الصورة (Image Build)",
          en: "Image Build",
        },
        role: {
          ar: "صغيرة غير جذر",
          en: "Small, non-root",
        },
        detail: {
          ar: "بناء متعدد المراحل ينتج صورة صغيرة بمستخدم غير جذر وبلا أدوات بناء أو أسرار، مثبتة ببصمة لا وسم متحرك.",
          en: "A multi-stage build produces a small image with non-root user, no build tools or secrets, pinned by digest not a moving tag.",
        },
        examples: ["Multi-stage", "USER 10001"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "فحص وتوقيع (Scan & Sign)",
          en: "Scan & Sign",
        },
        role: {
          ar: "لا حرج ومصدر موثوق",
          en: "No critical, trusted origin",
        },
        detail: {
          ar: "فحص ثغرات يرفض الحرج المستغل، وتوقيع يثبت أن الصورة من خط بنائك المعتمد بسلسلة موثقة.",
          en: "Vulnerability scanning refuses exploitable critical flaws, and signing proves the image came from your approved pipeline with a documented chain.",
        },
        examples: ["Vuln scan", "Sigstore"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "قبول العنقود (Admission)",
          en: "Admission",
        },
        role: {
          ar: "معيار مقيد يفحص",
          en: "Restricted standard checks",
        },
        detail: {
          ar: "سياسة قبول تتحقق من التوقيع ومعيار الحاويات المقيد: لا مميز لا جذر لا شبكة مضيف، وإلا رفض النشر.",
          en: "Admission policy verifies signature and Restricted pod standard: no privileged, no root, no host networking, or the deploy is refused.",
        },
        examples: ["Admission policy", "Restricted"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "تشغيل معزول (Isolated Runtime)",
          en: "Isolated Runtime",
        },
        role: {
          ar: "شبكة وهوية ضيقتان",
          en: "Narrow network and identity",
        },
        detail: {
          ar: "تعمل الحاوية بملفات قراءة فقط وحساب خدمة ضيق وسياسة شبكة تسمح لقاعدة بياناتها فقط على منفذها.",
          en: "The container runs read-only with a narrow service account and a network policy allowing only its database on its port.",
        },
        examples: ["NetworkPolicy", "Narrow RBAC"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "مراقبة سلوك (Behavior Monitoring)",
          en: "Behavior Monitoring",
        },
        role: {
          ar: "عيون وقت التشغيل",
          en: "Runtime eyes",
        },
        detail: {
          ar: "مراقبة وقت تشغيل ترصد صدفة أو تنزيل أدوات أو اتصالًا غريبًا وتنبّه بسياق النشر والصورة.",
          en: "Runtime monitoring watches for shells, tool downloads, or strange connections and alerts with deploy and image context.",
        },
        examples: ["Runtime security", "Alerts"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بناء الصورة (Image Build)",
          en: "1 · Image Build",
        },
        body: {
          ar: "تولد صورة ضيقة جاهزة للفحص والتوقيع.",
          en: "A narrow image is born ready for scanning and signing.",
        },
        nodeIndex: 0,
        payload: "Image →",
      },
      {
        title: {
          ar: "2 · فحص وتوقيع (Scan & Sign)",
          en: "2 · Scan & Sign",
        },
        body: {
          ar: "تُوقّع الصورة النظيفة وتصبح قابلة للقبول في الإنتاج.",
          en: "The clean image is signed and becomes admissible to production.",
        },
        nodeIndex: 1,
        payload: "Signed ✓",
      },
      {
        title: {
          ar: "3 · قبول العنقود (Admission)",
          en: "3 · Admission",
        },
        body: {
          ar: "يجتاز النشر بوابة القبول أو يتوقف قبل الولادة.",
          en: "The deployment passes the admission gate or stops before birth.",
        },
        nodeIndex: 2,
        payload: "Admitted ✓",
      },
      {
        title: {
          ar: "4 · تشغيل معزول (Isolated Runtime)",
          en: "4 · Isolated Runtime",
        },
        body: {
          ar: "تخدم الحاوية عملها معزولة عن بقية العنقود والخارج.",
          en: "The container serves its work isolated from the rest of the cluster and outside.",
        },
        nodeIndex: 3,
        payload: "Serving →",
      },
      {
        title: {
          ar: "5 · مراقبة سلوك (Behavior Monitoring)",
          en: "5 · Behavior Monitoring",
        },
        body: {
          ar: "يبقى التشغيل مراقبًا؛ شذوذ واحد يطلق تحقيقًا موثقًا.",
          en: "Runtime stays watched; one anomaly triggers a documented investigation.",
        },
        nodeIndex: 4,
        payload: "Watched ✓",
      },
    ],
  },
  "cloud-security/cloud-serverless-managed-security": {
    title: {
      ar: "محاكاة: طلب عبر سلسلة خادمية (Serverless Chain Simulation)",
      en: "Simulation: a request through a serverless chain",
    },
    intro: {
      ar: "تتبّع طلب شراء من بوابة API إلى دالة وطابور وقاعدة وبريد تأكيد: كل محطة بهوية ضيقة وتحقق وتتبع واحد.",
      en: "Follow a purchase request from API gateway to function, queue, database, and confirmation mail: each station with narrow identity, validation, and one trace.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "بوابة API (API Gateway)",
          en: "API Gateway",
        },
        role: {
          ar: "مصادقة وحدود معدل",
          en: "Auth and rate limits",
        },
        detail: {
          ar: "تتحقق البوابة من هوية العميل ومخطط الطلب وحد المعدل، وWAF أمامها يصد البوتات والحقن قبل أي تنفيذ مكلف.",
          en: "The gateway verifies client identity, request schema, and rate limit, with a WAF before it blocking bots and injection before any expensive execution.",
        },
        examples: ["OAuth", "Rate limit", "WAF"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "دالة الطلبات (Orders Function)",
          en: "Orders Function",
        },
        role: {
          ar: "دور ضيق وتحقق حدث",
          en: "Narrow role, event validation",
        },
        detail: {
          ar: "تتحقق الدالة من مخطط الحدث وتفويض العميل على طلبه، ودورها يقرأ طابورها ويكتب جدولها فقط.",
          en: "The function validates event schema and the customer's authorization over their order; its role reads its queue and writes its table only.",
        },
        examples: ["Role per function", "Schema check"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الطابور (Queue)",
          en: "Queue",
        },
        role: {
          ar: "حدث موثق المصدر",
          en: "Source-verified event",
        },
        detail: {
          ar: "رسالة الطابور تحمل معرف تتبع وهوية منشأ؛ المستهلك يتحقق من مخططها ولا يثق بحقولها عمياء.",
          en: "The queue message carries a trace ID and origin identity; the consumer validates its schema and does not blindly trust its fields.",
        },
        examples: ["Trace ID", "Origin identity"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "قاعدة البيانات (Database)",
          en: "Database",
        },
        role: {
          ar: "كتابة بموارد مسماة",
          en: "Named-resource write",
        },
        detail: {
          ar: "تكتب الدالة الطلب في جدولها المسمى فقط؛ لا صلاحية حذف جماعي ولا قراءة جداول عملاء آخرين.",
          en: "The function writes the order to its named table only; no bulk-delete rights, no reading other customers' tables.",
        },
        examples: ["PutItem only", "Named table"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "بريد وتتبع (Mail & Trace)",
          en: "Mail & Trace",
        },
        role: {
          ar: "تأكيد وسجل مترابط",
          en: "Confirmation, correlated log",
        },
        detail: {
          ar: "يرسل بريد التأكيد بهوية خدمة بريد ضيقة، ويكتمل التتبع بمعرف واحد عبر السلسلة كلها للتحقيق عند الحاجة.",
          en: "Confirmation mail sends via a narrow mail-service identity, and tracing completes with one ID across the whole chain for investigation if needed.",
        },
        examples: ["SES identity", "One trace ID"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بوابة API (API Gateway)",
          en: "1 · API Gateway",
        },
        body: {
          ar: "يمر طلب شراء موثق ضمن حده؛ المشوه والمغرق يُرفضان عند الحافة.",
          en: "A verified purchase request passes within its limit; malformed and flooding are refused at the edge.",
        },
        nodeIndex: 0,
        payload: "Request →",
      },
      {
        title: {
          ar: "2 · دالة الطلبات (Orders Function)",
          en: "2 · Orders Function",
        },
        body: {
          ar: "تعالج الدالة الطلب بهوية أضيق ما يمكن وبلا أسرار مكشوفة.",
          en: "The function processes the order with the narrowest identity and no exposed secrets.",
        },
        nodeIndex: 1,
        payload: "Process →",
      },
      {
        title: {
          ar: "3 · الطابور (Queue)",
          en: "3 · Queue",
        },
        body: {
          ar: "ينتقل الحدث موثقًا مترابط التتبع للمرحلة التالية.",
          en: "The event moves documented and trace-correlated to the next stage.",
        },
        nodeIndex: 2,
        payload: "Event →",
      },
      {
        title: {
          ar: "4 · قاعدة البيانات (Database)",
          en: "4 · Database",
        },
        body: {
          ar: "يُحفظ الطلب بصلاحية كتابة ضيقة موثقة في السجل.",
          en: "The order is stored with narrow write rights documented in the log.",
        },
        nodeIndex: 3,
        payload: "Saved ✓",
      },
      {
        title: {
          ar: "5 · بريد وتتبع (Mail & Trace)",
          en: "5 · Mail & Trace",
        },
        body: {
          ar: "يصل التأكيد للعميل وتبقى سلسلة كاملة قابلة لإعادة البناء.",
          en: "Confirmation reaches the customer with a fully reconstructable chain remaining.",
        },
        nodeIndex: 4,
        payload: "Done ✓",
      },
    ],
  },
  "cloud-security/cloud-iac-policy-as-code": {
    title: {
      ar: "محاكاة: تغيير بنية من كود حتى واقع (IaC Change Simulation)",
      en: "Simulation: an infrastructure change from code to reality",
    },
    intro: {
      ar: "تتبّع إضافة حاوية تخزين من طلب دمج وفحص وسياسات وخطة حتى تطبيق موثق وفحص انحراف لاحق.",
      en: "Follow adding a storage bucket from merge request, scanning, policies, and plan to documented apply and later drift check.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "طلب دمج (Merge Request)",
          en: "Merge Request",
        },
        role: {
          ar: "فرق كود وخطة مقروءة",
          en: "Code diff and readable plan",
        },
        detail: {
          ar: "يضيف مهندس حاوية بوحدة معتمدة؛ خطة التغيير تعرض ما ينشأ بلا حذف مفاجئ، ومراجع مالك يقرأ الفرق.",
          en: "An engineer adds a bucket via an approved module; the change plan shows what creates with no surprise deletions, and an owner reviewer reads the diff.",
        },
        examples: ["Plan review", "Approved module"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "فحص IaC (IaC Scan)",
          en: "IaC Scan",
        },
        role: {
          ar: "لا عمومية لا منافذ مفتوحة",
          en: "No public, no open ports",
        },
        detail: {
          ar: "ماسح يفحص الكود عن تخزين عام وتشفير غائب وصلاحيات واسعة؛ فشل واحد يوقف خط النشر برسالة إصلاح.",
          en: "A scanner checks code for public storage, missing encryption, and broad permissions; one failure stops the pipeline with a fix message.",
        },
        examples: ["Checkov", "Fail build"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "سياسات ككود (Policy as Code)",
          en: "Policy as Code",
        },
        role: {
          ar: "وسوم ومناطق معتمدة",
          en: "Tags and approved regions",
        },
        detail: {
          ar: "سياسات منظمة تتحقق من وسم مالك وبيئة ومنطقة معتمدة وتشفير إلزامي؛ رفضها يشرح الإصلاح المطلوب.",
          en: "Organization policies verify owner and environment tags, approved region, and mandatory encryption; refusals explain the required fix.",
        },
        examples: ["OPA", "Mandatory tags"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "تطبيق بهوية نشر (Apply via Deploy Identity)",
          en: "Apply via Deploy Identity",
        },
        role: {
          ar: "OIDC ودور ضيق وحالة مقفلة",
          en: "OIDC, narrow role, locked state",
        },
        detail: {
          ar: "يطبق خط النشر باتحاد OIDC ودور ضيق، وحالة IaC مشفرة مقفلة في حساب منفصل تمنع تطبيقين متزامنين.",
          en: "The pipeline applies via OIDC federation and a narrow role, with encrypted locked IaC state in a separate account preventing concurrent applies.",
        },
        examples: ["OIDC deploy", "State lock"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "فحص انحراف (Drift Check)",
          en: "Drift Check",
        },
        role: {
          ar: "واقع يطابق كودًا",
          en: "Reality matches code",
        },
        detail: {
          ar: "فحص دوري يقارن الواقع بالكود؛ تعديل يدوي مجهول ينبّه ويحقق، وطارئ مشروع يوثق في الكود.",
          en: "Periodic checks compare reality to code; unknown manual changes alert and get investigated, legitimate emergencies get documented into code.",
        },
        examples: ["Drift detection", "Alerts"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب دمج (Merge Request)",
          en: "1 · Merge Request",
        },
        body: {
          ar: "يُعرض التغيير قرارًا موثقًا قبل أن يلمس السحابة.",
          en: "The change is presented as a documented decision before touching the cloud.",
        },
        nodeIndex: 0,
        payload: "PR →",
      },
      {
        title: {
          ar: "2 · فحص IaC (IaC Scan)",
          en: "2 · IaC Scan",
        },
        body: {
          ar: "يجتاز الكود الفحص أو يتوقف قبل ولادة أي مورد.",
          en: "Code passes scanning or stops before any resource is born.",
        },
        nodeIndex: 1,
        payload: "Scanned ✓",
      },
      {
        title: {
          ar: "3 · سياسات ككود (Policy as Code)",
          en: "3 · Policy as Code",
        },
        body: {
          ar: "تُفرض قواعد المنظمة آليًا بلا اعتماد على ذاكرة مهندس.",
          en: "Organization rules enforce automatically without relying on engineer memory.",
        },
        nodeIndex: 2,
        payload: "Policy ✓",
      },
      {
        title: {
          ar: "4 · تطبيق بهوية نشر (Apply via Deploy Identity)",
          en: "4 · Apply via Deploy Identity",
        },
        body: {
          ar: "تولد الحاوية خاصة مشفرة موسومة كما أعلن الكود تمامًا.",
          en: "The bucket is born private, encrypted, and tagged exactly as code declared.",
        },
        nodeIndex: 3,
        payload: "Applied ✓",
      },
      {
        title: {
          ar: "5 · فحص انحراف (Drift Check)",
          en: "5 · Drift Check",
        },
        body: {
          ar: "يبقى الكود مرآة صادقة للواقع لا وثيقة تاريخية.",
          en: "Code remains an honest mirror of reality, not a historical document.",
        },
        nodeIndex: 4,
        payload: "In sync ✓",
      },
    ],
  },
  "cloud-security/cloud-devsecops-supply-chain": {
    title: {
      ar: "محاكاة: إصدار عبر سلسلة ثقة (Supply Chain Simulation)",
      en: "Simulation: a release through the trust chain",
    },
    intro: {
      ar: "تتبّع إصدار خدمة من التزام كود وفحوص وSBOM وتوقيع حتى قبول إنتاج يتحقق من كل شيء.",
      en: "Follow a service release from code commit through checks, SBOM, and signing to production admission verifying everything.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "التزام وفحص سريع (Commit & Fast Checks)",
          en: "Commit & Fast Checks",
        },
        role: {
          ar: "أسرار وSAST",
          en: "Secrets and SAST",
        },
        detail: {
          ar: "مسح أسرار وتحليل ثابت عند الالتزام يرفضان سرًا مكشوفًا أو نمط حقن قبل أن يصبحا بناءً.",
          en: "Secret scanning and static analysis at commit refuse an exposed secret or injection pattern before they become a build.",
        },
        examples: ["Secret scan", "SAST"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "بناء وفحص مكونات (Build & Component Scan)",
          en: "Build & Component Scan",
        },
        role: {
          ar: "SCA وصورة وبنية",
          en: "SCA, image, IaC",
        },
        detail: {
          ar: "يبنى المخرج بتبعيات مثبتة، ويفحص SCA والصورة والبنية؛ حرج مستغل يوقف خط النشر.",
          en: "Output builds with pinned dependencies; SCA, image, and IaC scanning run; exploitable critical stops the pipeline.",
        },
        examples: ["SCA", "Image scan"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "SBOM وتوقيع (SBOM & Signing)",
          en: "SBOM & Signing",
        },
        role: {
          ar: "جرد ومصدر موثقان",
          en: "Documented inventory and origin",
        },
        detail: {
          ar: "يولّد SBOM بمكونات الإصدار وبصماتها، ويوقّع المخرج ومصدر بنائه بهوية خط النشر.",
          en: "An SBOM generates with release components and hashes, and output plus build provenance are signed with pipeline identity.",
        },
        examples: ["SBOM", "Provenance"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "قبول إنتاج (Production Admission)",
          en: "Production Admission",
        },
        role: {
          ar: "تحقق قبل تشغيل",
          en: "Verify before running",
        },
        detail: {
          ar: "يتحقق القبول من توقيع ومصدر وفحص صورة؛ مخرج غريب أو معبث به يرفض ولو دفعته يد داخلية.",
          en: "Admission verifies signature, provenance, and image scanning; a foreign or tampered output is refused even if pushed by an internal hand.",
        },
        examples: ["Verify signature", "SLSA"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "مراقبة ما بعد النشر (Post-Deploy Watch)",
          en: "Post-Deploy Watch",
        },
        role: {
          ar: "SBOM يقابل تنبيهات",
          en: "SBOM meets alerts",
        },
        detail: {
          ar: "تنبيهات ثغرات مكتبات تطابق SBOM إصدارات حية، ومراقبة وقت تشغيل ترصد سلوكًا شاذًا.",
          en: "Library-flaw alerts match live releases' SBOMs, and runtime monitoring watches anomalous behavior.",
        },
        examples: ["SBOM matching", "Runtime"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التزام وفحص سريع (Commit & Fast Checks)",
          en: "1 · Commit & Fast Checks",
        },
        body: {
          ar: "يدخل الكود نظيفًا من أسرار وأنماط ثغرات واضحة.",
          en: "Code enters clean of secrets and clear flaw patterns.",
        },
        nodeIndex: 0,
        payload: "Commit →",
      },
      {
        title: {
          ar: "2 · بناء وفحص مكونات (Build & Component Scan)",
          en: "2 · Build & Component Scan",
        },
        body: {
          ar: "يخرج بناء مفحوص المكونات أو يتوقف قبل التوقيع.",
          en: "A component-scanned build emerges or stops before signing.",
        },
        nodeIndex: 1,
        payload: "Built →",
      },
      {
        title: {
          ar: "3 · SBOM وتوقيع (SBOM & Signing)",
          en: "3 · SBOM & Signing",
        },
        body: {
          ar: "يصبح الإصدار معروف المكونات والمصدر قابلًا للتحقق.",
          en: "The release becomes known in components and origin, verifiable.",
        },
        nodeIndex: 2,
        payload: "Signed ✓",
      },
      {
        title: {
          ar: "4 · قبول إنتاج (Production Admission)",
          en: "4 · Production Admission",
        },
        body: {
          ar: "يدخل الإنتاج موثوقًا موثقًا أو لا يدخل أصلًا.",
          en: "Production entry is trusted and documented, or does not happen at all.",
        },
        nodeIndex: 3,
        payload: "Admitted ✓",
      },
      {
        title: {
          ar: "5 · مراقبة ما بعد النشر (Post-Deploy Watch)",
          en: "5 · Post-Deploy Watch",
        },
        body: {
          ar: "يبقى الإصدار مراقبًا؛ ثغرة جديدة تعرف متأثريها بدقائق.",
          en: "The release stays watched; a new flaw knows its affected services in minutes.",
        },
        nodeIndex: 4,
        payload: "Watched ✓",
      },
    ],
  },
  "cloud-security/cloud-database-storage-resilience": {
    title: {
      ar: "محاكاة: فدية تصطدم بنسخ مقفلة (Ransomware vs Locked Backups Simulation)",
      en: "Simulation: ransomware meets locked backups",
    },
    intro: {
      ar: "مهاجم يخترق إنتاجًا ويحاول حذف النسخ ثم تشفير القاعدة. تتبّع لماذا تفشل خطته أمام عزل وقفل واستعادة زمنية.",
      en: "An attacker compromises production and tries deleting backups then encrypting the database. Follow why the plan fails against isolation, locking, and point-in-time recovery.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "اختراق إنتاج (Production Compromise)",
          en: "Production Compromise",
        },
        role: {
          ar: "هوية تطبيق مسروقة",
          en: "Stolen app identity",
        },
        detail: {
          ar: "يحصل مهاجم على هوية تطبيق ضيقة: يقرأ جداولها فقط، لا إدارة منظمة ولا هوية نسخ احتياطي.",
          en: "An attacker obtains a narrow app identity: reads only its tables, no org management, no backup identity.",
        },
        examples: ["Narrow role", "Private DB"],
        hue: 15,
      },
      {
        id: "stage-2",
        label: {
          ar: "محاولة حذف نسخ (Backup Deletion Attempt)",
          en: "Backup Deletion Attempt",
        },
        role: {
          ar: "حساب منفصل وقفل",
          en: "Separate account and lock",
        },
        detail: {
          ar: "النسخ في حساب منفصل بقفل احتفاظ؛ هوية إنتاج لا تحذفها، ومحاولة الحذف تنبّه فريق الأمن فورًا.",
          en: "Backups sit in a separate account with retention lock; production identity cannot delete them, and the attempt alerts the security team instantly.",
        },
        examples: ["Immutable backup", "Alert"],
        hue: 35,
      },
      {
        id: "stage-3",
        label: {
          ar: "تشفير قاعدة (Database Encryption)",
          en: "Database Encryption",
        },
        role: {
          ar: "فدية بلا ورقة ضغط",
          en: "Ransomware without leverage",
        },
        detail: {
          ar: "يشفر المهاجم ما يصله ويطلب مالًا، لكن نسخًا مقفلة نظيفة واستعادة زمنية قبل الحادث موجودة ومجربة.",
          en: "The attacker encrypts what they reach and demands money, but clean locked backups and pre-incident point-in-time recovery exist and are drilled.",
        },
        examples: ["Ransom note", "Clean backups"],
        hue: 15,
      },
      {
        id: "stage-4",
        label: {
          ar: "عزل واستعادة (Isolate & Restore)",
          en: "Isolate & Restore",
        },
        role: {
          ar: "بيئة نظيفة زمنيًا",
          en: "Clean environment, point in time",
        },
        detail: {
          ar: "يعزل فريق الأمن الهوية المخترقة ويستعيد القاعدة لدقيقة قبل التشفير في بيئة نظيفة، بقياس RPO وRTO مجربين.",
          en: "The security team isolates the compromised identity and restores the database to a minute before encryption in a clean environment, with drilled RPO/RTO.",
        },
        examples: ["PITR", "Clean env"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "تحقيق وتحصين (Investigate & Harden)",
          en: "Investigate & Harden",
        },
        role: {
          ar: "سجلات ودرس يتحول ضابطًا",
          en: "Logs and lesson into control",
        },
        detail: {
          ar: "سجلات مركزية تعيد بناء الدخول، وتتحول الثغرة لقاعدة فحص وحاجز يمنع تكرارها في كل حساب.",
          en: "Central logs rebuild the entry, and the flaw becomes a scan rule and guardrail preventing recurrence in every account.",
        },
        examples: ["Audit logs", "New guardrail"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اختراق إنتاج (Production Compromise)",
          en: "1 · Production Compromise",
        },
        body: {
          ar: "يبدأ الهجوم محصورًا بصلاحيات ضيقة لا مفتاح حساب كامل.",
          en: "The attack starts confined to narrow rights, not a whole-account key.",
        },
        nodeIndex: 0,
        payload: "Intrusion →",
      },
      {
        title: {
          ar: "2 · محاولة حذف نسخ (Backup Deletion Attempt)",
          en: "2 · Backup Deletion Attempt",
        },
        body: {
          ar: "تفشل محاولة محو طريق العودة وتتحول إنذارًا مبكرًا.",
          en: "Erasing the return path fails and becomes an early alarm.",
        },
        nodeIndex: 1,
        payload: "DENIED + alert",
      },
      {
        title: {
          ar: "3 · تشفير قاعدة (Database Encryption)",
          en: "3 · Database Encryption",
        },
        body: {
          ar: "تصبح الفدية إزعاج تشغيل لا ابتزاز بقاء.",
          en: "Ransomware becomes an operational nuisance, not survival extortion.",
        },
        nodeIndex: 2,
        payload: "Encrypted ✗",
      },
      {
        title: {
          ar: "4 · عزل واستعادة (Isolate & Restore)",
          en: "4 · Isolate & Restore",
        },
        body: {
          ar: "تعود الخدمة ببيانات شبه كاملة ضمن أهداف معلنة.",
          en: "Service returns with near-complete data within declared objectives.",
        },
        nodeIndex: 3,
        payload: "Restored ✓",
      },
      {
        title: {
          ar: "5 · تحقيق وتحصين (Investigate & Harden)",
          en: "5 · Investigate & Harden",
        },
        body: {
          ar: "ينتهي الحادث بخدمة عائدة ونظام أصلب مما كان.",
          en: "The incident ends with service returned and a system harder than before.",
        },
        nodeIndex: 4,
        payload: "Hardened ✓",
      },
    ],
  },
  "cloud-security/cloud-resilience-cost-security": {
    title: {
      ar: "محاكاة: سقوط منطقة وتعدين متزامنان (Zone Failure & Mining Simulation)",
      en: "Simulation: simultaneous zone failure and mining",
    },
    intro: {
      ar: "منطقة توافر تسقط ليلًا وهوية مسرّبة تحاول تعدينًا في منطقة غريبة. تتبّع كيف تحفظ مرونة وحدود كلفة خدمة وفاتورة معًا.",
      en: "An availability zone falls at night while a leaked identity attempts mining in a strange region. Follow how resilience and cost limits save service and bill together.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "سقوط منطقة (Zone Failure)",
          en: "Zone Failure",
        },
        role: {
          ar: "مركز بيانات يختفي",
          en: "A data center vanishes",
        },
        detail: {
          ar: "تسقط منطقة توافر كاملة بخوادمها؛ موازن حمل يفحص صحة ويعيد توجيه حركة لمناطق سليمة تلقائيًا.",
          en: "A whole availability zone falls with its servers; the load balancer health-checks and reroutes traffic to healthy zones automatically.",
        },
        examples: ["Health checks", "Multi-AZ"],
        hue: 15,
      },
      {
        id: "stage-2",
        label: {
          ar: "ترقية قاعدة (Database Promotion)",
          en: "Database Promotion",
        },
        role: {
          ar: "احتياطية تصبح رئيسية",
          en: "Standby becomes primary",
        },
        detail: {
          ar: "ترقّى قاعدة احتياطية في منطقة سليمة رئيسية بتمرين سابق، ويعيد التطبيق اتصاله خلال دقائق مقاسة.",
          en: "A standby database in a healthy zone promotes to primary via prior drill, and the app reconnects within measured minutes.",
        },
        examples: ["Standby replica", "Drilled"],
        hue: 160,
      },
      {
        id: "stage-3",
        label: {
          ar: "محاولة تعدين (Mining Attempt)",
          en: "Mining Attempt",
        },
        role: {
          ar: "هوية مسرّبة ومنطقة غريبة",
          en: "Leaked identity, strange region",
        },
        detail: {
          ar: "هوية مسرّبة تحاول إطلاق خوادم GPU كثيرة في منطقة غير معتمدة؛ حاجز مناطق وحصص يرفضان معظمها فورًا.",
          en: "A leaked identity tries launching many GPU servers in an unapproved region; region guardrail and quotas refuse most instantly.",
        },
        examples: ["Region guardrail", "Quotas"],
        hue: 35,
      },
      {
        id: "stage-4",
        label: {
          ar: "تنبيه شذوذ كلفة (Cost Anomaly Alert)",
          en: "Cost Anomaly Alert",
        },
        role: {
          ar: "إشارات متقاطعة",
          en: "Crossed signals",
        },
        detail: {
          ar: "كلفة ليلية شاذة وموارد جديدة وهوية ليلية تتقاطع فتنبّه فريق الأمن وتلغى الهوية المشبوهة.",
          en: "Anomalous night cost, new resources, and a night identity cross, alerting the security team and revoking the suspicious identity.",
        },
        examples: ["Anomaly alert", "Revoke identity"],
        hue: 195,
      },
      {
        id: "stage-5",
        label: {
          ar: "عودة ودرس (Recovery & Lesson)",
          en: "Recovery & Lesson",
        },
        role: {
          ar: "منطقة تعود وضوابط تشدد",
          en: "Zone returns, controls tighten",
        },
        detail: {
          ar: "تعود المنطقة الساقطة تدريجيًا، ويراجع الفريق أرقام توافر وكلفة ويشدّد حصصًا وتنبيهات بدرس موثق.",
          en: "The fallen zone returns gradually, and the team reviews availability and cost numbers, tightening quotas and alerts with a documented lesson.",
        },
        examples: ["Post-incident review", "Tighter quotas"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سقوط منطقة (Zone Failure)",
          en: "1 · Zone Failure",
        },
        body: {
          ar: "تختفي منطقة وتبقى الخدمة تعمل من مناطق أخرى.",
          en: "A zone vanishes and service keeps running from other zones.",
        },
        nodeIndex: 0,
        payload: "Zone down ⚠",
      },
      {
        title: {
          ar: "2 · ترقية قاعدة (Database Promotion)",
          en: "2 · Database Promotion",
        },
        body: {
          ar: "تعود كتابة وقراءة بفقد بيانات ضمن هدف معلن.",
          en: "Reads and writes return with data loss within the declared objective.",
        },
        nodeIndex: 1,
        payload: "Promoted ✓",
      },
      {
        title: {
          ar: "3 · محاولة تعدين (Mining Attempt)",
          en: "3 · Mining Attempt",
        },
        body: {
          ar: "تصطدم محاولة التعدين بحواجز قبل أن تولد فاتورة.",
          en: "The mining attempt hits guardrails before a bill is born.",
        },
        nodeIndex: 2,
        payload: "DENIED ✗",
      },
      {
        title: {
          ar: "4 · تنبيه شذوذ كلفة (Cost Anomaly Alert)",
          en: "4 · Cost Anomaly Alert",
        },
        body: {
          ar: "يُحتوى التسريب بدقائق بكلفة محدودة موثقة.",
          en: "The leak is contained in minutes with limited documented cost.",
        },
        nodeIndex: 3,
        payload: "Contained ✓",
      },
      {
        title: {
          ar: "5 · عودة ودرس (Recovery & Lesson)",
          en: "5 · Recovery & Lesson",
        },
        body: {
          ar: "تنتهي الليلة بخدمة صامدة وفاتورة محصورة ونظام أصلب.",
          en: "The night ends with resilient service, contained bill, and a harder system.",
        },
        nodeIndex: 4,
        payload: "Recovered ✓",
      },
    ],
  },
  "cloud-security/cloud-cspm-cnapp-posture": {
    title: {
      ar: "محاكاة: مسار هجوم يُكسر بحلقة واحدة (Attack Path Simulation)",
      en: "Simulation: an attack path broken by one link",
    },
    intro: {
      ar: "خادم مكشوف بهوية واسعة يصل بيانات سرية عبر شبكة فضفاضة. تتبّع كيف يكشف CNAPP السلسلة ويكسرها تضييق هوية فوري.",
      en: "An exposed server with a broad identity reaches confidential data through a loose network. Follow how CNAPP reveals the chain and instant identity narrowing breaks it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "خادم مكشوف (Exposed Server)",
          en: "Exposed Server",
        },
        role: {
          ar: "دخول إنترنت وثغرة",
          en: "Internet entry and flaw",
        },
        detail: {
          ar: "خادم ويب مكشوف بثغرة معروفة متأخرة التحديث؛ وحده نتيجة عالية لا كارثة كاملة بعد.",
          en: "An exposed web server with a known late-patched flaw; alone a high finding, not yet a complete disaster.",
        },
        examples: ["Internet exposed", "Known flaw"],
        hue: 15,
      },
      {
        id: "stage-2",
        label: {
          ar: "هوية واسعة (Broad Identity)",
          en: "Broad Identity",
        },
        role: {
          ar: "دور يقرأ كل شيء",
          en: "Role reads everything",
        },
        detail: {
          ar: "هوية دور الخادم تقرأ تخزينًا سريًا وقواعد لا تخص خدمته، موروثة من قالب قديم واسع.",
          en: "The server's role identity reads confidential storage and databases not belonging to its service, inherited from an old broad template.",
        },
        examples: ["Overprivileged role", "Inherited template"],
        hue: 35,
      },
      {
        id: "stage-3",
        label: {
          ar: "شبكة فضفاضة (Loose Network)",
          en: "Loose Network",
        },
        role: {
          ar: "وصول قاعدة بيانات",
          en: "Database reach",
        },
        detail: {
          ar: "سياسات شبكة تسمح خادم ويب بوصول قاعدة بيانات عملاء مباشرة، بلا طبقة تطبيق وسيطة ضيقة.",
          en: "Network policies let the web server reach the customer database directly, with no narrow intermediate app tier.",
        },
        examples: ["Flat network", "DB reachable"],
        hue: 15,
      },
      {
        id: "stage-4",
        label: {
          ar: "كشف CNAPP (CNAPP Detection)",
          en: "CNAPP Detection",
        },
        role: {
          ar: "سلسلة مرسومة مرتبة",
          en: "Chain drawn and prioritized",
        },
        detail: {
          ar: "يربط CNAPP النتائج الثلاث بمسار هجوم واحد عالي أولوية، لا ثلاث نتائج متفرقة في قائمة طويلة.",
          en: "CNAPP links the three findings into one high-priority attack path, not three scattered findings in a long list.",
        },
        examples: ["Attack path", "Priority 1"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "كسر الحلقة (Break the Link)",
          en: "Break the Link",
        },
        role: {
          ar: "تضييق هوية فوري",
          en: "Instant identity narrowing",
        },
        detail: {
          ar: "يضيّق دور الخادم لموارده فقط اليوم، ويجدول تحديث ثغرة وعزل شبكة؛ مسار الهجوم ينكسر قبل إصلاح كامل.",
          en: "The server role narrows to only its resources today, flaw patching and network isolation schedule; the attack path breaks before full repair.",
        },
        examples: ["Narrow role", "Path broken"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خادم مكشوف (Exposed Server)",
          en: "1 · Exposed Server",
        },
        body: {
          ar: "يبدأ مسار هجوم محتمل من باب إنترنت مفتوح.",
          en: "A possible attack path starts from an open internet door.",
        },
        nodeIndex: 0,
        payload: "Entry →",
      },
      {
        title: {
          ar: "2 · هوية واسعة (Broad Identity)",
          en: "2 · Broad Identity",
        },
        body: {
          ar: "ثغرة خادم تتحول بصلاحية واسعة لمفتاح بيانات.",
          en: "A server flaw becomes, via broad permission, a data key.",
        },
        nodeIndex: 1,
        payload: "Escalate →",
      },
      {
        title: {
          ar: "3 · شبكة فضفاضة (Loose Network)",
          en: "3 · Loose Network",
        },
        body: {
          ar: "تكتمل سلسلة من إنترنت لبيانات سرية بثلاث حلقات.",
          en: "A chain from internet to confidential data completes in three links.",
        },
        nodeIndex: 2,
        payload: "Reach data →",
      },
      {
        title: {
          ar: "4 · كشف CNAPP (CNAPP Detection)",
          en: "4 · CNAPP Detection",
        },
        body: {
          ar: "تصبح السلسلة مرئية بمالك ومهلة إصلاح فورية.",
          en: "The chain becomes visible with an owner and instant repair window.",
        },
        nodeIndex: 3,
        payload: "Path revealed ⚠",
      },
      {
        title: {
          ar: "5 · كسر الحلقة (Break the Link)",
          en: "5 · Break the Link",
        },
        body: {
          ar: "تنقطع السلسلة بأرخص حلقة وتتحول بقية نتائج لمهل عادية.",
          en: "The chain snaps at its cheapest link and remaining findings become normal-window work.",
        },
        nodeIndex: 4,
        payload: "Broken ✓",
      },
    ],
  },
  "cloud-security/cloud-detection-engineering": {
    title: {
      ar: "محاكاة: إشارات متفرقة تصبح حادثًا (Signal Correlation Simulation)",
      en: "Simulation: scattered signals become an incident",
    },
    intro: {
      ar: "هوية تدخل من بلد غريب وتنشئ مفتاحًا وتقرأ بيانات سرية جماعيًا. تتبّع ربط الإشارات حتى احتواء فوري.",
      en: "An identity signs in from a strange country, creates a key, and bulk-reads confidential data. Follow signal correlation to instant containment.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "دخول غريب (Foreign Login)",
          en: "Foreign Login",
        },
        role: {
          ar: "إشارة أولى ضعيفة",
          en: "First weak signal",
        },
        detail: {
          ar: "تسجيل دخول ناجح من بلد لم تعمل منه الهوية قط، خارج ساعات عملها. وحده قد يكون سفرًا مشروعًا.",
          en: "A successful sign-in from a country the identity never worked from, outside its hours. Alone it may be legitimate travel.",
        },
        examples: ["Impossible travel", "MFA passed"],
        hue: 195,
      },
      {
        id: "stage-2",
        label: {
          ar: "مفتاح جديد (New Key)",
          en: "New Key",
        },
        role: {
          ar: "باب دائم يُفتح",
          en: "A permanent door opens",
        },
        detail: {
          ar: "تنشئ الهوية مفتاح وصول طويلًا بعد دقائق، خارج أي نافذة تغيير معتمدة. الشبهة تتضاعف.",
          en: "The identity creates a long-lived access key minutes later, outside any approved change window. Suspicion multiplies.",
        },
        examples: ["CreateAccessKey", "No change window"],
        hue: 35,
      },
      {
        id: "stage-3",
        label: {
          ar: "قراءة جماعية (Bulk Read)",
          en: "Bulk Read",
        },
        role: {
          ar: "بيانات سرية تُلمس",
          en: "Confidential data touched",
        },
        detail: {
          ar: "قراءة جماعية لتخزين سري فوق عتبة مالك بيانات، وخروج شبكي غريب يبدأ. قصة اختراق تكتمل حلقاتها.",
          en: "Bulk reading of confidential storage above the data-owner threshold begins, with strange network egress. A breach story's chain completes.",
        },
        examples: ["Bulk read", "Strange egress"],
        hue: 15,
      },
      {
        id: "stage-4",
        label: {
          ar: "تنبيه مرتبط (Correlated Alert)",
          en: "Correlated Alert",
        },
        role: {
          ar: "إيقاظ بسياق كامل",
          en: "Wake with full context",
        },
        detail: {
          ar: "تنبيه واحد بسياق كامل وخطوات تحقيق أولى يصل مناوبة أمن، لا ثلاث تنبيهات متفرقة ضائعة.",
          en: "One alert with full context and first investigation steps reaches security on-call, not three scattered lost alerts.",
        },
        examples: ["One incident", "First steps"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "احتواء هوية (Identity Containment)",
          en: "Identity Containment",
        },
        role: {
          ar: "تعطيل ومفتاح وإلغاء جلسات",
          en: "Disable, key, revoke sessions",
        },
        detail: {
          ar: "تعطل هوية ومفتاح جديد وتلغى جلسات، وتحفظ سجلات تحقيق، ويراجع ما لُمست بياناته بمالكها.",
          en: "The identity and new key are disabled, sessions revoked, investigation logs preserved, and touched data reviewed with its owner.",
        },
        examples: ["Disable identity", "Preserve logs"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دخول غريب (Foreign Login)",
          en: "1 · Foreign Login",
        },
        body: {
          ar: "تُسجل إشارة وتراقب بسياق هوية لا إيقاظ فوري بعد.",
          en: "A signal is logged and watched with identity context, no instant wake yet.",
        },
        nodeIndex: 0,
        payload: "Signal 1 →",
      },
      {
        title: {
          ar: "2 · مفتاح جديد (New Key)",
          en: "2 · New Key",
        },
        body: {
          ar: "ترتبط إشارة ثانية بالهوية والزمن نفسهما في SIEM.",
          en: "A second signal correlates by same identity and time in the SIEM.",
        },
        nodeIndex: 1,
        payload: "Signal 2 →",
      },
      {
        title: {
          ar: "3 · قراءة جماعية (Bulk Read)",
          en: "3 · Bulk Read",
        },
        body: {
          ar: "تتقاطع ثلاث إشارات فتتصاعد خطورة لحادث مؤكد.",
          en: "Three signals cross and severity escalates to a confirmed incident.",
        },
        nodeIndex: 2,
        payload: "Signal 3 ⚠",
      },
      {
        title: {
          ar: "4 · تنبيه مرتبط (Correlated Alert)",
          en: "4 · Correlated Alert",
        },
        body: {
          ar: "يستيقظ إنسان على قصة واضحة لا ضجيج غامض.",
          en: "A human wakes to a clear story, not vague noise.",
        },
        nodeIndex: 3,
        payload: "ALERT ⚠",
      },
      {
        title: {
          ar: "5 · احتواء هوية (Identity Containment)",
          en: "5 · Identity Containment",
        },
        body: {
          ar: "ينحصر ضرر قبل تسريب كامل بفضل كشف مرتبط سريع.",
          en: "Damage is contained before complete leakage thanks to fast correlated detection.",
        },
        nodeIndex: 4,
        payload: "Contained ✓",
      },
    ],
  },
  "cloud-security/cloud-incident-response": {
    title: {
      ar: "محاكاة: اختراق هوية من كشف لاستعادة (Identity Incident Simulation)",
      en: "Simulation: identity compromise from detection to recovery",
    },
    intro: {
      ar: "هوية مسؤول مخترقة تنشئ مفتاحًا وتقرأ بيانات سرية. تتبّع احتواء وحفظ أدلة وتحقيق نطاق واستعادة نظيفة ودروس ضابطة.",
      en: "A compromised admin identity creates a key and reads confidential data. Follow containment, evidence preservation, scope investigation, clean recovery, and controlling lessons.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "كشف مرتبط (Correlated Detection)",
          en: "Correlated Detection",
        },
        role: {
          ar: "قصة حادث تكتمل",
          en: "Incident story completes",
        },
        detail: {
          ar: "دخول غريب ومفتاح جديد وقراءة جماعية ترتبط بتنبيه واحد بسياق وخطوات أولى لمناوبة أمن.",
          en: "Strange login, new key, and bulk read correlate into one alert with context and first steps for security on-call.",
        },
        examples: ["SIEM correlation", "On-call"],
        hue: 15,
      },
      {
        id: "stage-2",
        label: {
          ar: "احتواء هوية (Identity Containment)",
          en: "Identity Containment",
        },
        role: {
          ar: "تعطيل وإلغاء جلسات",
          en: "Disable and revoke sessions",
        },
        detail: {
          ar: "تعطل هوية ومفاتيحها وجلساتها وتجمد تغييرات حساسة، مع افتراض مهاجم حاضر حتى تثبت سجلات خروجه.",
          en: "The identity, its keys and sessions are disabled and sensitive changes frozen, assuming the attacker present until logs prove departure.",
        },
        examples: ["Disable identity", "Freeze changes"],
        hue: 35,
      },
      {
        id: "stage-3",
        label: {
          ar: "حفظ أدلة ونطاق (Evidence & Scope)",
          en: "Evidence & Scope",
        },
        role: {
          ar: "سجلات ولقطات وخط زمني",
          en: "Logs, snapshots, timeline",
        },
        detail: {
          ar: "تحفظ سجلات مركزية ولقطات موارد مشبوهة، ويعاد بناء خط زمني دخول وتصعيد وبيانات لُمست وخروج.",
          en: "Central logs and suspicious-resource snapshots are preserved, and an entry/escalation/touched-data/egress timeline is rebuilt.",
        },
        examples: ["Audit timeline", "Snapshots"],
        hue: 265,
      },
      {
        id: "stage-4",
        label: {
          ar: "استئصال واستعادة (Eradicate & Recover)",
          en: "Eradicate & Recover",
        },
        role: {
          ar: "سبب جذري وموارد نظيفة",
          en: "Root cause and clean resources",
        },
        detail: {
          ar: "يدوّر ما لُمس من أسرار، تستبدل موارد مخترقة بصور نظيفة، ويصلح سبب جذري بحاجز وقاعدة كشف.",
          en: "Touched secrets rotate, compromised resources are replaced with clean images, and root cause is fixed with a guardrail and detection rule.",
        },
        examples: ["Rotate secrets", "Clean replace"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "تواصل ودروس (Communicate & Lessons)",
          en: "Communicate & Lessons",
        },
        role: {
          ar: "صدق وضابطة مقاسة",
          en: "Honesty and measured controls",
        },
        detail: {
          ar: "تواصل بوقائع معروفة ومجهولة وموعد تحديث، ودروس بمالكين ومواعيد تتحول ضوابط تراجع شهريًا.",
          en: "Communication with known and unknown facts and an update time; lessons with owners and dates become monthly-reviewed controls.",
        },
        examples: ["Honest comms", "Lessons tracked"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كشف مرتبط (Correlated Detection)",
          en: "1 · Correlated Detection",
        },
        body: {
          ar: "يُعلن حادث بأدوار واضحة لا تنبيهات متفرقة.",
          en: "An incident is declared with clear roles, not scattered alerts.",
        },
        nodeIndex: 0,
        payload: "Incident ⚠",
      },
      {
        title: {
          ar: "2 · احتواء هوية (Identity Containment)",
          en: "2 · Identity Containment",
        },
        body: {
          ar: "يتوقف انتشار الحادث عند باب الهوية أولًا.",
          en: "Incident spread stops at the identity door first.",
        },
        nodeIndex: 1,
        payload: "Contained →",
      },
      {
        title: {
          ar: "3 · حفظ أدلة ونطاق (Evidence & Scope)",
          en: "3 · Evidence & Scope",
        },
        body: {
          ar: "يصبح نطاق الحادث وقائع موثقة لا تخمينًا.",
          en: "Incident scope becomes documented facts, not guessing.",
        },
        nodeIndex: 2,
        payload: "Scoped ✓",
      },
      {
        title: {
          ar: "4 · استئصال واستعادة (Eradicate & Recover)",
          en: "4 · Eradicate & Recover",
        },
        body: {
          ar: "تعود خدمة نظيفة بمراقبة مشددة لعودة مهاجم.",
          en: "Service returns clean with heightened monitoring for attacker return.",
        },
        nodeIndex: 3,
        payload: "Recovered ✓",
      },
      {
        title: {
          ar: "5 · تواصل ودروس (Communicate & Lessons)",
          en: "5 · Communicate & Lessons",
        },
        body: {
          ar: "ينتهي الحادث بثقة محفوظة ونظام أصلب من قبله.",
          en: "The incident ends with trust preserved and a system harder than before.",
        },
        nodeIndex: 4,
        payload: "Closed ✓",
      },
    ],
  },
  "cloud-security/cloud-compliance-governance": {
    title: {
      ar: "محاكاة: تدقيق بأدلة حية (Live-Evidence Audit Simulation)",
      en: "Simulation: an audit with live evidence",
    },
    intro: {
      ar: "مدقق يطلب إثبات ضوابط هوية وسجلات وتشفير وإقامة بيانات. تتبّع أدلة مستمرة تجيب بدقائق لا أسابيع جمع ملفات.",
      en: "An auditor requests proof of identity, logging, encryption, and data-residency controls. Follow continuous evidence answering in minutes, not weeks of file gathering.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "طلب مدقق (Auditor Request)",
          en: "Auditor Request",
        },
        role: {
          ar: "إثبات عبر زمن",
          en: "Proof over time",
        },
        detail: {
          ar: "يطلب مدقق أدلة أن MFA وسجلات وتشفيرًا وإقامة بيانات عملت عبر ربع كامل لا يوم تدقيق.",
          en: "An auditor requests evidence that MFA, logging, encryption, and residency worked across a full quarter, not audit day.",
        },
        examples: ["Quarter evidence", "Control map"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "وضعية وسجلات (Posture & Logs)",
          en: "Posture & Logs",
        },
        role: {
          ar: "أدلة آلية مختومة زمنيًا",
          en: "Timestamped automated evidence",
        },
        detail: {
          ar: "تصدّر وضعية CSPM وسجلات تدقيق ومراجعات وصول أدلة مختومة زمنيًا بمالك كل ضابط.",
          en: "CSPM posture, audit logs, and access reviews export timestamped evidence with each control's owner.",
        },
        examples: ["CSPM export", "Audit logs"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "خريطة أطر (Framework Map)",
          en: "Framework Map",
        },
        role: {
          ar: "ضابط يخدم أطرًا عدة",
          en: "One control, several frameworks",
        },
        detail: {
          ar: "تربط خريطة ضوابط كل دليل بمتطلبات CIS وNIST وISO وSOC 2، فلا يعاد جمع أو بناء شيء.",
          en: "A control map links each evidence item to CIS, NIST, ISO, and SOC 2 requirements, so nothing is regathered or rebuilt.",
        },
        examples: ["Control mapping", "No duplication"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "استثناءات موثقة (Documented Exceptions)",
          en: "Documented Exceptions",
        },
        role: {
          ar: "قرار ومالك وانتهاء",
          en: "Decision, owner, expiry",
        },
        detail: {
          ar: "استثناءان قائمان بسجل بقرار وتعويض وانتهاء قريب ومراجعة مجدولة، لا تجاوزات صامتة مكتشفة.",
          en: "Two live exceptions sit in a register with decision, compensation, near expiry, and scheduled review—not discovered silent bypasses.",
        },
        examples: ["Risk register", "Expiry"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "نتيجة وتحسين (Result & Improvement)",
          en: "Result & Improvement",
        },
        role: {
          ar: "فجوات بمالكين ومواعيد",
          en: "Gaps with owners and dates",
        },
        detail: {
          ar: "ينتهي تدقيق بفجوات قليلة واضحة بمالكين ومواعيد وقياس إغلاق، وضوابط أثبتت عملها عبر زمن.",
          en: "The audit ends with few clear gaps carrying owners, dates, and closure measurement, and controls proven working over time.",
        },
        examples: ["Closure metrics", "Continuous"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب مدقق (Auditor Request)",
          en: "1 · Auditor Request",
        },
        body: {
          ar: "يبدأ تدقيق بأسئلة ضوابط وحدود مسؤولية واضحة.",
          en: "An audit begins with control questions and clear responsibility boundaries.",
        },
        nodeIndex: 0,
        payload: "Request →",
      },
      {
        title: {
          ar: "2 · وضعية وسجلات (Posture & Logs)",
          en: "2 · Posture & Logs",
        },
        body: {
          ar: "تتجمع أدلة حية بدقائق من أنظمة تعمل أصلًا.",
          en: "Live evidence gathers in minutes from systems already working.",
        },
        nodeIndex: 1,
        payload: "Evidence →",
      },
      {
        title: {
          ar: "3 · خريطة أطر (Framework Map)",
          en: "3 · Framework Map",
        },
        body: {
          ar: "يرى مدقق ضابطًا واحدًا يغطي متطلبات متقاربة.",
          en: "The auditor sees one control covering converging requirements.",
        },
        nodeIndex: 2,
        payload: "Mapped ✓",
      },
      {
        title: {
          ar: "4 · استثناءات موثقة (Documented Exceptions)",
          en: "4 · Documented Exceptions",
        },
        body: {
          ar: "تتحول استثناءات من مفاجآت تدقيق لقرارات إدارة موثقة.",
          en: "Exceptions turn from audit surprises into documented management decisions.",
        },
        nodeIndex: 3,
        payload: "Reviewed ✓",
      },
      {
        title: {
          ar: "5 · نتيجة وتحسين (Result & Improvement)",
          en: "5 · Result & Improvement",
        },
        body: {
          ar: "يصبح امتثال نتيجة أمن حقيقي لا مشروع ملفات موسمي.",
          en: "Compliance becomes a result of real security, not a seasonal file project.",
        },
        nodeIndex: 4,
        payload: "Audited ✓",
      },
    ],
  },
  "cloud-security/cloud-zero-trust-multicloud-saas": {
    title: {
      ar: "محاكاة: طلب وصول عبر بوابة ثقة معدومة (Zero Trust Access Simulation)",
      en: "Simulation: an access request through a zero-trust gateway",
    },
    intro: {
      ar: "موظفة تصل تطبيق بيانات سرية من جهاز شركة صباحًا، ومهاجم بهويتها من جهاز غريب ليلًا. قارن قراري بوابة بسياق كامل.",
      en: "An employee accesses a confidential app from a company device in the morning; an attacker with her identity tries from a strange device at night. Compare both gateway decisions with full context.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "هوية قوية (Strong Identity)",
          en: "Strong Identity",
        },
        role: {
          ar: "SSO وMFA مقاومة تصيد",
          en: "SSO and phishing-resistant MFA",
        },
        detail: {
          ar: "تثبت موظفة هويتها بدخول موحد ومفتاح مرور؛ هوية وحدها لا تكفي قرارًا بل بداية تحقق سياقي.",
          en: "The employee proves identity via SSO and passkey; identity alone is not a decision, only the start of contextual verification.",
        },
        examples: ["SSO", "Passkey"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "جهاز مدار سليم (Managed Healthy Device)",
          en: "Managed Healthy Device",
        },
        role: {
          ar: "شهادة جهاز وتحديثات",
          en: "Device certificate and updates",
        },
        detail: {
          ar: "جهاز شركة بشهادة وتحديثات وحماية نقطة نهاية سليمة يرفع ثقة سياق؛ جهاز غريب يخفضها جذريًا.",
          en: "A company device with certificate, updates, and healthy endpoint protection raises context trust; a strange device drops it radically.",
        },
        examples: ["Device cert", "EDR healthy"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "سياق طبيعي (Normal Context)",
          en: "Normal Context",
        },
        role: {
          ar: "موقع وزمن وسلوك معتاد",
          en: "Usual location, time, behavior",
        },
        detail: {
          ar: "موقع وزمن وسلوك معتادون لموظفة وهدفها تطبيق عملها اليومي؛ قرار سماح ضيق بلا احتكاك زائد.",
          en: "Usual location, time, and behavior for the employee, target her daily work app; a narrow allow decision without excess friction.",
        },
        examples: ["Context score", "Least privilege"],
        hue: 120,
      },
      {
        id: "stage-4",
        label: {
          ar: "محاولة مهاجم ليلية (Night Attacker Attempt)",
          en: "Night Attacker Attempt",
        },
        role: {
          ar: "هوية مسروقة جهاز غريب",
          en: "Stolen identity, strange device",
        },
        detail: {
          ar: "مهاجم بهوية مسروقة من جهاز شخصي غريب ليلًا لهدف سري؛ سياق شاذ يرفض أو يصعّد تحققًا وينبّه.",
          en: "An attacker with a stolen identity from a strange personal device at night targets confidential data; anomalous context refuses or steps up and alerts.",
        },
        examples: ["Anomaly", "Step-up / deny"],
        hue: 15,
      },
      {
        id: "stage-5",
        label: {
          ar: "جلسة مراقبة (Monitored Session)",
          en: "Monitored Session",
        },
        role: {
          ar: "سلوك أثناء وصول",
          en: "In-session behavior",
        },
        detail: {
          ar: "جلسة مشروعة تراقب سلوكًا؛ قراءة جماعية شاذة تقطع جلسة وتنبّه، فثقة لا تمنح مرة وتدوم بلا نظر.",
          en: "The legitimate session is behavior-monitored; anomalous bulk reading cuts the session and alerts—trust is not granted once and left unwatched.",
        },
        examples: ["Session log", "Behavior watch"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هوية قوية (Strong Identity)",
          en: "1 · Strong Identity",
        },
        body: {
          ar: "تمر هوية قوية لبوابة فحص جهاز وسياق وهدف.",
          en: "Strong identity passes to device, context, and target checks.",
        },
        nodeIndex: 0,
        payload: "Identity ✓",
      },
      {
        title: {
          ar: "2 · جهاز مدار سليم (Managed Healthy Device)",
          en: "2 · Managed Healthy Device",
        },
        body: {
          ar: "يتحقق جهاز مدار قبل أي وصول لتطبيق حساس.",
          en: "A managed device is verified before any sensitive-app access.",
        },
        nodeIndex: 1,
        payload: "Device ✓",
      },
      {
        title: {
          ar: "3 · سياق طبيعي (Normal Context)",
          en: "3 · Normal Context",
        },
        body: {
          ar: "يسمح بجلسة تطبيق واحد قصيرة مسجلة بأقل امتياز.",
          en: "A short logged single-application session is allowed at least privilege.",
        },
        nodeIndex: 2,
        payload: "ALLOW ✓",
      },
      {
        title: {
          ar: "4 · محاولة مهاجم ليلية (Night Attacker Attempt)",
          en: "4 · Night Attacker Attempt",
        },
        body: {
          ar: "ترفض بوابة محاولة رغم هوية صحيحة شكليًا.",
          en: "The gateway refuses the attempt despite formally correct identity.",
        },
        nodeIndex: 3,
        payload: "DENIED ✗",
      },
      {
        title: {
          ar: "5 · جلسة مراقبة (Monitored Session)",
          en: "5 · Monitored Session",
        },
        body: {
          ar: "ينتهي وصول آمن مسجلًا قابلًا لتحقيق ومراجعة.",
          en: "Safe access ends logged and available for investigation and review.",
        },
        nodeIndex: 4,
        payload: "Done ✓",
      },
    ],
  },
  "cloud-security/cloud-secure-architecture-review": {
    title: {
      ar: "محاكاة: مراجعة معمارية تكشف مسارًا خفيًا (Architecture Review Simulation)",
      en: "Simulation: architecture review exposing a hidden path",
    },
    intro: {
      ar: "مراجعة متجر سحابي تكشف مسار نسخ احتياطي وشركاء لم يرسم، ومسار هجوم لبيانات سرية يغلق قبل بناء.",
      en: "A cloud store review exposes undrawn backup and partner paths, and an attack path to confidential data closes before building.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "رسم أولي (Initial Diagram)",
          en: "Initial Diagram",
        },
        role: {
          ar: "حافة وتطبيق وقاعدة",
          en: "Edge, app, database",
        },
        detail: {
          ar: "رسم فريق يعرض حافة وتطبيقًا وقاعدة فقط، بلا إدارة ونسخ وشركاء وسجلات؛ مراجعة تسأل عن غائب.",
          en: "The team diagram shows only edge, app, and database—no management, backups, partners, or logs; review asks about the absent.",
        },
        examples: ["Missing paths", "Trust boundaries"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "مسارات خفية (Hidden Paths)",
          en: "Hidden Paths",
        },
        role: {
          ar: "نسخ وشركاء وإدارة",
          en: "Backups, partners, management",
        },
        detail: {
          ar: "تظهر نسخ لمنطقة غريبة ووصول شريك واسع وإدارة VPN قديمة؛ حدود ثقة جديدة بمخاطر حقيقية.",
          en: "Backups to a foreign region, broad partner access, and old VPN management appear; new trust boundaries with real risks.",
        },
        examples: ["Backup path", "Partner access"],
        hue: 35,
      },
      {
        id: "stage-3",
        label: {
          ar: "نمذجة تهديدات (Threat Modeling)",
          en: "Threat Modeling",
        },
        role: {
          ar: "مسار هجوم مرتب أولًا",
          en: "Attack path ranked first",
        },
        detail: {
          ar: "هوية تطبيق واسعة وشبكة فضفاضة ونسخ غير مقفلة ترتب مخاطر عليا بتعرض وحساسية بيانات.",
          en: "Broad app identity, loose network, and unlocked backups rank as top risks by exposure and data sensitivity.",
        },
        examples: ["STRIDE", "Cloud scenarios"],
        hue: 15,
      },
      {
        id: "stage-4",
        label: {
          ar: "ضوابط تصميم (Design Controls)",
          en: "Design Controls",
        },
        role: {
          ar: "هوية ضيقة ونسخ مقفلة وZTNA",
          en: "Narrow identity, locked backups, ZTNA",
        },
        detail: {
          ar: "تضيّق هوية، تقفل نسخ بحساب منفصل ومناطق معتمدة، يستبدل VPN بوصول تطبيق، ويضيّق شريك لهدف وحيد.",
          en: "Identity narrows, backups lock in a separate account and approved regions, VPN is replaced by per-app access, and the partner narrows to a single target.",
        },
        examples: ["Guardrails", "Locked backups"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "قرار ومراجعة لاحقة (Decision & Follow-Up)",
          en: "Decision & Follow-Up",
        },
        role: {
          ar: "مقايضة موثقة واختبار مصرح",
          en: "Documented trade-off, authorized test",
        },
        detail: {
          ar: "توثق مقايضات بمالكين ومواعيد، ويجدول اختبار اختراق مصرح بعد بناء ومراجعة بعد إطلاق.",
          en: "Trade-offs document with owners and dates; authorized penetration testing schedules after building and review after launch.",
        },
        examples: ["Decision record", "Pen test scope"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رسم أولي (Initial Diagram)",
          en: "1 · Initial Diagram",
        },
        body: {
          ar: "يبدأ رسم صادق بأسئلة عن مسارات مخفية.",
          en: "An honest diagram begins with questions about hidden paths.",
        },
        nodeIndex: 0,
        payload: "Diagram →",
      },
      {
        title: {
          ar: "2 · مسارات خفية (Hidden Paths)",
          en: "2 · Hidden Paths",
        },
        body: {
          ar: "يتسع رسم لواقع كامل قابل مراجعة حقيقية.",
          en: "The diagram expands to complete reality open to real review.",
        },
        nodeIndex: 1,
        payload: "Revealed ⚠",
      },
      {
        title: {
          ar: "3 · نمذجة تهديدات (Threat Modeling)",
          en: "3 · Threat Modeling",
        },
        body: {
          ar: "تتحول ملاحظات رسم لقائمة مخاطر بمالكين قبل بناء.",
          en: "Diagram observations become an owned risk list before building.",
        },
        nodeIndex: 2,
        payload: "Risks ranked",
      },
      {
        title: {
          ar: "4 · ضوابط تصميم (Design Controls)",
          en: "4 · Design Controls",
        },
        body: {
          ar: "يغلق مسار هجوم في تصميم قبل كود وبنية.",
          en: "The attack path closes in design before code and infrastructure.",
        },
        nodeIndex: 3,
        payload: "Controls ✓",
      },
      {
        title: {
          ar: "5 · قرار ومراجعة لاحقة (Decision & Follow-Up)",
          en: "5 · Decision & Follow-Up",
        },
        body: {
          ar: "ينتهي تصميم قابل دفاع بأدلة لا بانطباع اجتماع.",
          en: "Design ends defensible with evidence, not meeting impression.",
        },
        nodeIndex: 4,
        payload: "Approved ✓",
      },
    ],
  },
  "cloud-security/cloud-security-capstone-landing-zone": {
    title: {
      ar: "محاكاة: مشروع ختامي من تصميم لتدقيق (Capstone Journey Simulation)",
      en: "Simulation: capstone from design to audit",
    },
    intro: {
      ar: "تتبّع مشروع منطقة هبوط آمنة من رسم وحدود ثقة وبناء ضوابط وتمارين إثبات حتى تدقيق روبرك وإغلاق آمن.",
      en: "Follow a secure landing-zone project from diagram and trust boundaries through control building and proof drills to rubric audit and safe teardown.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "تصميم ورسم (Design & Diagram)",
          en: "Design & Diagram",
        },
        role: {
          ar: "حسابات وحدود ثقة",
          en: "Accounts and trust boundaries",
        },
        detail: {
          ar: "عبء متجر وهمي البيانات في حسابات أمن وإنتاج وتطوير ومختبر، بحدود ثقة ومسارات موثقة وكلفة مضبوطة.",
          en: "A fake-data store workload in security, production, development, and sandbox accounts, with documented trust boundaries, paths, and controlled cost.",
        },
        examples: ["Landing zone", "Cost cap"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "بناء ضوابط (Build Controls)",
          en: "Build Controls",
        },
        role: {
          ar: "هوية وشبكة وبيانات وأسرار",
          en: "Identity, network, data, secrets",
        },
        detail: {
          ar: "هوية ضيقة وشبكة خاصة وتشفير ونسخ مقفلة وخزنة وOIDC وبنية ككود مفحوصة وسجلات مركزية.",
          en: "Narrow identity, private network, encryption, locked backups, vault and OIDC, scanned IaC, and central logs.",
        },
        examples: ["Guardrails", "Scanned IaC"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "تمارين إثبات (Proof Drills)",
          en: "Proof Drills",
        },
        role: {
          ar: "حظر وكشف واستعادة مقاسة",
          en: "Measured block, detection, recovery",
        },
        detail: {
          ar: "عمومية ترفض، مفتاح وهمي يكشف ويلغى بدقائق، قراءة جماعية تنبّه، نسخ مقفلة تستعاد بأرقام RPO وRTO.",
          en: "Public access is refused, a fake key is detected and revoked in minutes, bulk read alerts, and locked backups restore with RPO/RTO numbers.",
        },
        examples: ["Detection drill", "Restore drill"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "تدقيق روبرك (Rubric Audit)",
          en: "Rubric Audit",
        },
        role: {
          ar: "مسارات هجوم وفجوات موثقة",
          en: "Attack paths, documented gaps",
        },
        detail: {
          ar: "تدقيق ذاتي بمسارات هجوم ووضعية وامتثال يقيّم روبرك 100 بأدلة، وفجوات بمخاطر متبقية ومالكين.",
          en: "Self-audit via attack paths, posture, and compliance scores the 100-point rubric with evidence, gaps carrying residual risks and owners.",
        },
        examples: ["100-point rubric", "Residual risk"],
        hue: 195,
      },
      {
        id: "stage-5",
        label: {
          ar: "إغلاق آمن (Safe Teardown)",
          en: "Safe Teardown",
        },
        role: {
          ar: "حذف وتدوير وتوثيق كلفة",
          en: "Delete, rotate, document cost",
        },
        detail: {
          ar: "تحذف موارد تعليمية وتدوّر أسرار مشروع وتوثق كلفة ودروس لعبء حقيقي تالٍ، بلا سطح هجوم منسي.",
          en: "Learning resources are deleted, project secrets rotated, and cost and lessons documented for the next real workload, with no forgotten attack surface.",
        },
        examples: ["Teardown", "Lessons"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تصميم ورسم (Design & Diagram)",
          en: "1 · Design & Diagram",
        },
        body: {
          ar: "يبدأ مشروع بخريطة صادقة وروبرك أدلة معلن.",
          en: "The project starts with an honest map and declared evidence rubric.",
        },
        nodeIndex: 0,
        payload: "Design →",
      },
      {
        title: {
          ar: "2 · بناء ضوابط (Build Controls)",
          en: "2 · Build Controls",
        },
        body: {
          ar: "تولد ضوابط مترابطة لا جزر أدوات متفرقة.",
          en: "Interlocking controls are born, not scattered tool islands.",
        },
        nodeIndex: 1,
        payload: "Built →",
      },
      {
        title: {
          ar: "3 · تمارين إثبات (Proof Drills)",
          en: "3 · Proof Drills",
        },
        body: {
          ar: "تتحول ضوابط من ادعاءات لأدلة تشغيل مقاسة.",
          en: "Controls turn from claims into measured operating evidence.",
        },
        nodeIndex: 2,
        payload: "Proven ✓",
      },
      {
        title: {
          ar: "4 · تدقيق روبرك (Rubric Audit)",
          en: "4 · Rubric Audit",
        },
        body: {
          ar: "يقدّم مشروع بقصة مخاطر وضوابط وفجوات صادقة.",
          en: "The project presents a story of risks, controls, and honest gaps.",
        },
        nodeIndex: 3,
        payload: "Audited ✓",
      },
      {
        title: {
          ar: "5 · إغلاق آمن (Safe Teardown)",
          en: "5 · Safe Teardown",
        },
        body: {
          ar: "ينتهي مشروع بشهادة مهارة ونظام نظيف لا موارد يتيمة.",
          en: "The project ends with a skill certificate and a clean system, no orphan resources.",
        },
        nodeIndex: 4,
        payload: "Complete ✓",
      },
    ],
  },
  "cloud-security/cloud-iam-confused-deputy-permission-boundaries": {
    title: {
      ar: "محاكاة: خداع النائب وكسره بالمعرّف الخارجي والحد (Confused Deputy Simulation)",
      en: "Simulation: tricking the deputy, broken by External ID and boundary",
    },
    intro: {
      ar: "شركة تحليلات نائبة تخدم عملاء كثيرين. تتبّع خداعًا بمعرّف حساب ضحية، ثم كسره بمعرّف خارجي فريد، وسقف حد صلاحيات يقطع سياسة واسعة.",
      en: "An analytics deputy serves many customers. Follow a trick using a victim account ID, its breaking by a unique External ID, and a boundary ceiling cutting a broad policy.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "المهاجم العميل (Attacker Customer)",
          en: "Attacker Customer",
        },
        role: { ar: "يدّعي ملكية حساب ضحية", en: "Attacker Customer" },
        detail: {
          ar: "يعرف معرّف حساب الضحية فقط، وهو ليس سرًا؛ يخبر النائب أن الحساب حسابه.",
          en: "Knows only the victim account ID, which is not a secret; tells the deputy the account is theirs.",
        },
        examples: ["Account ID", "Claim"],
        hue: 0,
      },
      {
        id: "stage-2",
        label: {
          ar: "النائب المرتبك (Confused Deputy)",
          en: "Confused Deputy",
        },
        role: { ar: "يستخدم صلاحيته الشرعية", en: "Confused Deputy" },
        detail: {
          ar: "الشركة تفترض دور الضحية بحسن نية لغياب ربط الطالب بالمالك، فتتسرب البيانات.",
          en: "The company assumes the victim role in good faith because requester-to-owner binding is missing, and data leaks.",
        },
        examples: ["AssumeRole", "Trust"],
        hue: 40,
      },
      {
        id: "stage-3",
        label: { ar: "المعرّف الخارجي (External ID)", en: "External ID" },
        role: { ar: "سر فريد لكل عميل", en: "External ID" },
        detail: {
          ar: "سياسة الثقة تشترط سرًا يولّده النائب لكل عميل؛ تخمين المهاجم يفشل بـ AccessDenied.",
          en: "The trust policy requires a secret the deputy generates per customer; the attacker guess fails with AccessDenied.",
        },
        examples: ["sts:ExternalId", "AccessDenied"],
        hue: 90,
      },
      {
        id: "stage-4",
        label: {
          ar: "شروط المصدر (Source Conditions)",
          en: "Source Conditions",
        },
        role: { ar: "ربط خدمة بحسابك", en: "Source Conditions" },
        detail: {
          ar: "aws:SourceAccount وaws:SourceArn يمنعان توجيه خدمة سحابية من حساب مهاجم نحو مواردك.",
          en: "aws:SourceAccount and aws:SourceArn stop a cloud service being steered from an attacker account toward your resources.",
        },
        examples: ["SourceArn", "SourceAccount"],
        hue: 150,
      },
      {
        id: "stage-5",
        label: {
          ar: "حد الصلاحيات (Permission Boundary)",
          en: "Permission Boundary",
        },
        role: { ar: "سقف يتقاطع مع السياسة", en: "Permission Boundary" },
        detail: {
          ar: "سياسة واسعة تُقطع بالحد؛ محاكاة حرفية تثبت allowed للقراءة وimplicitDeny لحذف الحاوية.",
          en: "A broad policy is cut by the boundary; literal simulation proves allowed for reads and implicitDeny for bucket deletion.",
        },
        examples: ["Boundary", "simulate"],
        hue: 210,
      },
    ],
    steps: [
      {
        title: { ar: "1 · ادعاء كاذب (False Claim)", en: "False Claim" },
        body: {
          ar: "مهاجم يدّعي حساب ضحية عند النائب.",
          en: "Attacker claims a victim account at the deputy.",
        },
        nodeIndex: 0,
        payload: "Claimed",
      },
      {
        title: {
          ar: "2 · ارتباك النائب (Deputy Confused)",
          en: "Deputy Confused",
        },
        body: {
          ar: "صلاحية شرعية تُستخدم لغير صاحبها.",
          en: "Legitimate permission used for the wrong owner.",
        },
        nodeIndex: 1,
        payload: "Tricked",
      },
      {
        title: { ar: "3 · كسر الخداع (Trick Broken)", en: "Trick Broken" },
        body: {
          ar: "معرّف خارجي خاطئ يعني رفضًا صريحًا.",
          en: "Wrong external ID means explicit refusal.",
        },
        nodeIndex: 2,
        payload: "Denied ✓",
      },
      {
        title: { ar: "4 · ربط المصدر (Source Binding)", en: "Source Binding" },
        body: {
          ar: "خدمات لا تُوجَّه من حسابات غريبة.",
          en: "Services cannot be steered from foreign accounts.",
        },
        nodeIndex: 3,
        payload: "Bound ✓",
      },
      {
        title: {
          ar: "5 · سقف الحد (Boundary Ceiling)",
          en: "Boundary Ceiling",
        },
        body: {
          ar: "تقاطع سياسة وحد يثبت بالمحاكاة.",
          en: "Policy-boundary intersection proven by simulation.",
        },
        nodeIndex: 4,
        payload: "Capped ✓",
      },
    ],
  },
  "cloud-security/cloud-storage-object-lock-mfa-delete": {
    title: {
      ar: "محاكاة: فدية تحاول محو نسخ مقفلة (Locked Backup Simulation)",
      en: "Simulation: ransomware tries to erase locked backups",
    },
    intro: {
      ar: "مهاجم بمفاتيح مسربة يحذف النسخ أولًا ثم يشفر الإنتاج. تتبّع رفض قفل الكائنات، وفرق الحوكمة والامتثال، وحارس MFA Delete.",
      en: "An attacker with leaked keys deletes backups first, then encrypts production. Follow Object Lock refusal, governance vs compliance, and the MFA Delete guard.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: { ar: "مفاتيح مسربة (Leaked Keys)", en: "Leaked Keys" },
        role: { ar: "بداية الهجوم", en: "Leaked Keys" },
        detail: {
          ar: "مهاجم يملك مفاتيح تطبيق بصلاحية حذف إصدارات، فيستهدف النسخ الاحتياطية أولًا.",
          en: "Attacker holds app keys with version-delete permission and targets backups first.",
        },
        examples: ["Access Keys", "Ransomware"],
        hue: 0,
      },
      {
        id: "stage-2",
        label: { ar: "قفل حوكمة (Governance Lock)", en: "Governance Lock" },
        role: { ar: "رفض حذف عادي", en: "Governance Lock" },
        detail: {
          ar: "حذف النسخة المقفلة يُرفض؛ التجاوز يحتاج صلاحية خاصة لا يملكها دور التطبيق.",
          en: "Deleting the locked version is refused; bypass needs a special permission the app role does not hold.",
        },
        examples: ["Governance", "Bypass"],
        hue: 40,
      },
      {
        id: "stage-3",
        label: { ar: "قفل امتثال (Compliance Lock)", en: "Compliance Lock" },
        role: { ar: "لا يتجاوزه أحد", en: "Compliance Lock" },
        detail: {
          ar: "حتى جذر الحساب لا يحذف قبل انتهاء المدة؛ حماية مطلقة بكلفة قرار موثق.",
          en: "Not even account root can delete before the period ends; absolute protection at documented-decision cost.",
        },
        examples: ["Compliance", "Retention"],
        hue: 90,
      },
      {
        id: "stage-4",
        label: { ar: "حجز قانوني (Legal Hold)", en: "Legal Hold" },
        role: { ar: "قفل بلا تاريخ", en: "Legal Hold" },
        detail: {
          ar: "يُفعَّل عند تحقيق ويبقى حتى إزالته بصلاحية مخصصة، فوق مدد الاحتفاظ.",
          en: "Enabled during an investigation and stays until removed with dedicated permission, above retention periods.",
        },
        examples: ["Legal Hold", "Investigation"],
        hue: 150,
      },
      {
        id: "stage-5",
        label: {
          ar: "MFA Delete والاستعادة (MFA Delete & Restore)",
          en: "MFA Delete & Restore",
        },
        role: { ar: "حارس ثانٍ واستعادة مثبتة", en: "MFA Delete & Restore" },
        detail: {
          ar: "رمز MFA لحذف إصدار بجذر الحساب، واستعادة نسخة مقفلة محددة تثبت نجاة التاريخ.",
          en: "An MFA code for version deletion managed by root, and restoring a specific locked version proves history survived.",
        },
        examples: ["MFA Delete", "Restore"],
        hue: 210,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · استهداف النسخ (Backups Targeted)",
          en: "Backups Targeted",
        },
        body: {
          ar: "فدية تمحو النسخ قبل التشفير.",
          en: "Ransomware erases backups before encrypting.",
        },
        nodeIndex: 0,
        payload: "Attack",
      },
      {
        title: { ar: "2 · رفض القفل (Lock Refusal)", en: "Lock Refusal" },
        body: {
          ar: "حذف نسخة مقفلة يقابل AccessDenied.",
          en: "Locked-version deletion meets AccessDenied.",
        },
        nodeIndex: 1,
        payload: "Refused ✓",
      },
      {
        title: {
          ar: "3 · امتثال مطلق (Absolute Compliance)",
          en: "Absolute Compliance",
        },
        body: {
          ar: "لا تجاوز قبل انتهاء المدة ولو للجذر.",
          en: "No bypass before expiry, even for root.",
        },
        nodeIndex: 2,
        payload: "Locked ✓",
      },
      {
        title: {
          ar: "4 · حجز تحقيق (Investigation Hold)",
          en: "Investigation Hold",
        },
        body: {
          ar: "حجز قانوني يحفظ نسخة بلا تاريخ.",
          en: "Legal hold preserves a version datelessly.",
        },
        nodeIndex: 3,
        payload: "Held ✓",
      },
      {
        title: {
          ar: "5 · استعادة ناجية (Surviving Restore)",
          en: "Surviving Restore",
        },
        body: {
          ar: "نسخة مقفلة محددة تُستعاد بمحتوى مطابق.",
          en: "Specific locked version restored with matching content.",
        },
        nodeIndex: 4,
        payload: "Restored ✓",
      },
    ],
  },
  "cloud-security/cloud-azure-gcp-cli-security-labs": {
    title: {
      ar: "محاكاة: فحص حرفي عبر Azure وGCP (Azure & GCP CLI Simulation)",
      en: "Simulation: literal inspection across Azure and GCP",
    },
    intro: {
      ar: "مفاهيم واحدة بأسماء مختلفة. تتبّع تأكيد سياق، فحص تعيينات أدوار Azure، حظر تخزين عام، وقراءة سياسة IAM في GCP وحذف المختبرين.",
      en: "One set of concepts, different names. Follow context confirmation, Azure role-assignment inspection, public-storage blocking, GCP IAM policy reading, and deleting both labs.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: { ar: "تأكيد السياق (Context Check)", en: "Context Check" },
        role: { ar: "اشتراك ومشروع وهوية", en: "Context Check" },
        detail: {
          ar: "az account show وgcloud config يمنعان العمل في إنتاج ظنًا أنه مختبر.",
          en: "az account show and gcloud config prevent working in production thinking it is a lab.",
        },
        examples: ["az account", "gcloud config"],
        hue: 0,
      },
      {
        id: "stage-2",
        label: {
          ar: "تعيينات Azure (Azure Assignments)",
          en: "Azure Assignments",
        },
        role: { ar: "من وبأي دور وعلى أي نطاق", en: "Azure Assignments" },
        detail: {
          ar: "قائمة حرفية تكشف Owner أو Contributor واسع النطاق منسيًا.",
          en: "A literal list exposes forgotten broad-scope Owner or Contributor assignments.",
        },
        examples: ["RBAC", "Scope"],
        hue: 40,
      },
      {
        id: "stage-3",
        label: {
          ar: "حظر عام صريح (Explicit Public Block)",
          en: "Explicit Public Block",
        },
        role: { ar: "تخزين بلا وصول عام", en: "Explicit Public Block" },
        detail: {
          ar: "allowBlobPublicAccess=false وPublic Access Prevention إعدادان صريحان يُفحصان حرفيًا.",
          en: "allowBlobPublicAccess=false and Public Access Prevention are explicit settings verified literally.",
        },
        examples: ["Storage", "Public Access"],
        hue: 90,
      },
      {
        id: "stage-4",
        label: { ar: "سياسة GCP (GCP IAM Policy)", en: "GCP IAM Policy" },
        role: { ar: "روابط دور وأعضاء", en: "GCP IAM Policy" },
        detail: {
          ar: "allUsers أو allAuthenticatedUsers على مشروع علامة خطر فورية تُزال وتُتحقق.",
          en: "allUsers or allAuthenticatedUsers on a project is an instant danger sign, removed and verified.",
        },
        examples: ["IAM Binding", "allUsers"],
        hue: 150,
      },
      {
        id: "stage-5",
        label: { ar: "حذف وتحقق (Delete & Verify)", en: "Delete & Verify" },
        role: { ar: "مجموعة موارد ومشروع", en: "Delete & Verify" },
        detail: {
          ar: "حذف كامل وقوائم فارغة ومراجعة كلفة يغلقان المختبرين بلا بقايا.",
          en: "Full deletion, empty lists, and cost review close both labs with no leftovers.",
        },
        examples: ["Teardown", "Budget"],
        hue: 210,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سياق مؤكد (Context Confirmed)",
          en: "Context Confirmed",
        },
        body: {
          ar: "هوية واشتراك ومشروع معروفون حرفيًا.",
          en: "Identity, subscription, and project known literally.",
        },
        nodeIndex: 0,
        payload: "Known",
      },
      {
        title: { ar: "2 · أدوار مكشوفة (Roles Exposed)", en: "Roles Exposed" },
        body: {
          ar: "واسع على واسع يظهر في قائمة حرفية.",
          en: "Broad-on-broad appears in a literal list.",
        },
        nodeIndex: 1,
        payload: "Inspected",
      },
      {
        title: { ar: "3 · عام محظور (Public Blocked)", en: "Public Blocked" },
        body: {
          ar: "إعداد صريح وفحص مستقل يثبتانه.",
          en: "Explicit setting and independent check prove it.",
        },
        nodeIndex: 2,
        payload: "Blocked ✓",
      },
      {
        title: {
          ar: "4 · منح خطير يُزال (Dangerous Grant Removed)",
          en: "Dangerous Grant Removed",
        },
        body: {
          ar: "allUsers يختفي من السياسة ويُتحقق.",
          en: "allUsers disappears from policy and is verified.",
        },
        nodeIndex: 3,
        payload: "Removed ✓",
      },
      {
        title: { ar: "5 · مختبر مغلق (Lab Closed)", en: "Lab Closed" },
        body: {
          ar: "حذف وقوائم فارغة وكلفة مراجعة.",
          en: "Deletion, empty lists, reviewed cost.",
        },
        nodeIndex: 4,
        payload: "Clean ✓",
      },
    ],
  },
  "cloud-security/cloud-forensics-kubectl-investigation": {
    title: {
      ar: "محاكاة: من حفظ مسرح حادث لاستعادة نظيفة (Forensics Simulation)",
      en: "Simulation: from scene preservation to clean recovery",
    },
    intro: {
      ar: "حاوية مشبوهة وهوية غريبة في السجلات. تتبّع حفظًا قبل إصلاح، خطًا زمنيًا من سجلات تدقيق، لقطة مبصومة، وتحقيق kubectl من الخارج.",
      en: "A suspicious pod and a strange identity in logs. Follow preservation before fixing, an audit-log timeline, a hashed snapshot, and outside-first kubectl investigation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: { ar: "حفظ المسرح (Preserve Scene)", en: "Preserve Scene" },
        role: { ar: "قبل أي إصلاح", en: "Preserve Scene" },
        detail: {
          ar: "توثيق وعزل شبكي بلا إطفاء؛ إعادة تشغيل تمحو ذاكرة واتصالات دليلية.",
          en: "Document and network-isolate without power-off; reboot erases evidentiary memory and connections.",
        },
        examples: ["Preserve", "Isolate"],
        hue: 0,
      },
      {
        id: "stage-2",
        label: { ar: "خط زمني (Timeline)", en: "Timeline" },
        role: { ar: "سجلات تدقيق محفوظة", en: "Timeline" },
        detail: {
          ar: "استعلام ضيق بهوية ونافذة يبني قصة أفعال حساسة من حقائق مسجلة.",
          en: "A narrow identity-and-window query builds a sensitive-action story from recorded facts.",
        },
        examples: ["CloudTrail", "LookupEvents"],
        hue: 40,
      },
      {
        id: "stage-3",
        label: { ar: "لقطة وبصمة (Snapshot & Hash)", en: "Snapshot & Hash" },
        role: { ar: "دليل يصمد أمام سؤال", en: "Snapshot & Hash" },
        detail: {
          ar: "لقطة قرص لحساب تحقيق، وبصمة SHA-256، وسلسلة حيازة بلا فجوات.",
          en: "Disk snapshot to an investigation account, SHA-256 hash, and a gapless chain of custody.",
        },
        examples: ["Snapshot", "SHA-256"],
        hue: 90,
      },
      {
        id: "stage-4",
        label: {
          ar: "تحقيق kubectl (kubectl Investigation)",
          en: "kubectl Investigation",
        },
        role: { ar: "قراءة من الخارج أولًا", en: "kubectl Investigation" },
        detail: {
          ar: "صلاحياتي، حاويات شاذة ومفرطة، أحداث وسجلات محفوظة دون exec في المشبوهة.",
          en: "My permissions, anomalous and privileged pods, events and logs preserved without exec into the suspicious pod.",
        },
        examples: ["kubectl", "can-i"],
        hue: 150,
      },
      {
        id: "stage-5",
        label: {
          ar: "تقرير وحذف (Report & Teardown)",
          en: "Report & Teardown",
        },
        role: { ar: "حقائق منفصلة عن استنتاجات", en: "Report & Teardown" },
        detail: {
          ar: "تقرير بثقة وفجوات صريحة، وحذف موارد تحقيق بعد أرشفة وتحقق كلفة.",
          en: "A report with confidence and explicit gaps, and investigation resources deleted after archiving and cost verification.",
        },
        examples: ["Report", "Teardown"],
        hue: 210,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مسرح محفوظ (Scene Preserved)",
          en: "Scene Preserved",
        },
        body: {
          ar: "عزل وحفظ قبل إصلاح أو إعادة تشغيل.",
          en: "Isolation and preservation before fix or reboot.",
        },
        nodeIndex: 0,
        payload: "Preserved",
      },
      {
        title: { ar: "2 · قصة السجلات (Log Story)", en: "Log Story" },
        body: {
          ar: "خط زمني هوية مشبوهة من حقائق.",
          en: "Suspicious-identity timeline from facts.",
        },
        nodeIndex: 1,
        payload: "Timeline",
      },
      {
        title: {
          ar: "3 · دليل مبصوم (Hashed Evidence)",
          en: "Hashed Evidence",
        },
        body: {
          ar: "لقطة وبصمة وسلسلة حيازة كاملة.",
          en: "Snapshot, hash, and complete chain of custody.",
        },
        nodeIndex: 2,
        payload: "Proven ✓",
      },
      {
        title: { ar: "4 · عنقود مقروء (Cluster Read)", en: "Cluster Read" },
        body: {
          ar: "شذوذ مكتشف من الخارج دون تنبيه مهاجم.",
          en: "Anomaly detected from outside without alerting the attacker.",
        },
        nodeIndex: 3,
        payload: "Investigated",
      },
      {
        title: { ar: "5 · إغلاق نظيف (Clean Closure)", en: "Clean Closure" },
        body: {
          ar: "تقرير صادق وموارد محذوفة وكلفة مراجعة.",
          en: "Honest report, deleted resources, reviewed cost.",
        },
        nodeIndex: 4,
        payload: "Closed ✓",
      },
    ],
  },
};
