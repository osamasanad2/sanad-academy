import type { CourseLesson } from "@/data/course-types";

export const iamUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "iam-zero-trust-identity-continuous-verification",
    titleAr:
      "هوية الثقة المعدومة والتحقق المستمر (Zero Trust Identity & Continuous Verification): لا تثق وتحقق دائمًا",
    titleEn:
      "Zero trust identity and continuous verification: never trust, always verify",
    summaryAr:
      "ثقة معدومة بتركيز هوية: لا شبكة داخلية موثوقة، تحقق صريح وأقل امتياز وافتراض اختراق، تقييم مستمر وإلغاء جلسات بإشارات خطر، ووصول شبكي بلا VPN تقليدي واسع.",
    summaryEn:
      "Zero trust with identity focus: no trusted internal network, explicit verification, least privilege, assume breach, continuous evaluation and session revocation on risk signals, and network access without broad traditional VPN.",
    duration: "85 دقيقة",
    source: "https://www.nist.gov/publications/zero-trust-architecture",
    prerequisitesAr: ["متطلب سابق: دروس وصول مشروط وجلسات وPAM"],
    prerequisitesEn: [
      "Prerequisite: conditional access, sessions, and PAM lessons",
    ],
    objectivesAr: [
      "شرح مبادئ ثقة معدومة الثلاثة بهوية مركزية",
      "تصميم تحقق صريح لكل طلب حساس",
      "تطبيق تقييم مستمر وإلغاء جلسة بإشارة خطر",
      "مقارنة VPN واسع ووصول تطبيق محدد",
      "خارطة انتقال تدريجية قابلة للقياس",
    ],
    objectivesEn: [
      "Explain the three zero trust principles with identity central",
      "design explicit verification for sensitive requests",
      "apply continuous evaluation and session revocation on risk signals",
      "compare broad VPN with per-application access",
      "build a measurable gradual migration roadmap",
    ],
    explanationAr: [
      "الثقة المعدومة (Zero Trust) ليست منتجًا بل نموذج: لا موقع شبكي يمنح ثقة، داخل الشركة كخارجها. مبادئ NIST العملية: تحقق صريحًا (Verify Explicitly) بكل إشارة متاحة، أقل امتياز (Least Privilege) بأضيق وصول ومدة، وافترض اختراقًا (Assume Breach) فصمم تقسيمًا وكشفًا يحدان أثره.",
      "الهوية محيط الأمان الجديد: مستخدم وجهاز وخدمة يصادقون بقوة ويخولون بسياق لكل تطبيق وطلب حساس، لا دخول شبكة مرة يفتح كل شيء. VPN تقليدي واسع يضع جهازًا داخل شبكة كاملة؛ وصول تطبيق محدد (ZTNA) يصل هوية موثقة بتطبيق واحد بسياسة.",
      "التحقق المستمر (Continuous Verification) لا ينتهي عند الدخول: إشارات خطر جديدة كجهاز فقد توافقه أو موقع قفز أو حساب عالي خطر تلغي جلسة أو تطلب تصعيدًا أثناء العمل. تقييم وصول مستمر (CAE) ينقل إشارات مزوّد لتطبيقات فتستجيب خلال دقائق لا عند انتهاء رمز بعد ساعات.",
      "انتقال تدريجي واقعي: جرد هويات وتطبيقات وبيانات حساسة، MFA مقاومة تصيد ووصول مشروط، إلغاء بروتوكولات قديمة، تقسيم تطبيقات حساسة بوصول محدد، تحقق مستمر، ثم توسيع. قياس بكل مرحلة: نسبة دخول بجهاز مدار، امتياز دائم، زمن إلغاء جلسة خطر.",
    ],
    explanationEn: [
      "Zero trust is not a product but a model: no network location grants trust; inside the company is like outside. Practical NIST principles: verify explicitly with every available signal, least privilege with narrowest access and duration, and assume breach, designing segmentation and detection that limit impact.",
      "Identity is the new security perimeter: user, device, and service authenticate strongly and authorize by context per application and sensitive request, not one network entry opening everything. A broad traditional VPN places a device inside a whole network; per-application access (ZTNA) connects a verified identity to one app under policy.",
      "Continuous verification does not end at sign-in: new risk signals such as a device losing compliance, location jumping, or a high-risk account revoke a session or demand step-up mid-work. Continuous access evaluation (CAE) carries provider signals to apps so they respond in minutes, not at token expiry hours later.",
      "Realistic gradual migration: inventory identities, apps, and sensitive data; phishing-resistant MFA and conditional access; retire legacy protocols; segment sensitive apps behind per-app access; continuous verification; then expand. Measure each phase: managed-device sign-in rate, permanent privilege, risk session revocation time.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — طلب واحد يتحقق ثلاث مرات",
          en: "Start here: easy scenario — one request verified three times",
        },
        paragraphs: {
          ar: [
            "(1) تدخل سارة من جهاز مدار بpasskey فيتحقق المزوّد صراحة من هوية وجهاز وموقع وخطر.",
            "(2) تفتح تطبيق رواتب بوصول محدد لهذا التطبيق فقط، لا شبكة شركة كاملة عبر VPN واسع.",
            "(3) أثناء عملها يفقد جهازها توافقه لأن حماية نقطة نهاية توقفت، فتصل إشارة للمزوّد والتطبيق.",
            "(4) يقيد التطبيق جلستها للقراءة ويطلب إصلاح جهاز وتصعيد مصادقة قبل اعتماد أي دفعة.",
            "(5) لو ارتفع خطر حسابها لاحقًا ألغيت جلساتها خلال دقائق وسجل سبب كل قرار، دون انتظار انتهاء رمز.",
          ],
          en: [
            "(1) Sara signs in from a managed device with a passkey; the provider explicitly verifies identity, device, location, and risk.",
            "(2) She opens payroll through per-application access to that app only, not the whole company network via broad VPN.",
            "(3) Mid-work her device loses compliance because endpoint protection stopped; a signal reaches provider and app.",
            "(4) The app restricts her session to read-only and demands device remediation plus step-up before approving any payment.",
            "(5) If her account risk later rises, sessions revoke within minutes with every decision reason logged, without waiting for token expiry.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "verify: user passkey + device compliant + location usual + risk low\naccess: payroll-app only (ZTNA), least privilege read+approve-stepup\nsignal: device noncompliant -> session restricted, step-up required\nsignal: account risk high -> sessions revoked in minutes (CAE)",
          explanation: {
            ar: "تحقق صريح ووصول تطبيق محدد وإشارات مستمرة تقيد وتلغي.",
            en: "Explicit verification, per-app access, continuous signals restricting and revoking.",
          },
          expectedOutput:
            "ALLOW app-only · RESTRICT on device signal · REVOKE on high risk",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "افتراض اختراق وتقسيم يحد الأثر",
          en: "Assume breach and segmentation limiting impact",
        },
        paragraphs: {
          ar: [
            "افتراض اختراق يعني سؤال ماذا لو سرقت جلسة أو حساب خدمة اليوم: أي بيانات تصل، وأي حركة جانبية ممكنة، وأي كشف يطلق؟ تقسيم تطبيقات وبيانات بسياسات هوية، صلاحيات ضيقة قصيرة، وسجلات قرار مركزية تجعل الاختراق حادثة محدودة لا مملكة مفتوحة.",
            "ثقة معدومة بلا هوية قوية وهم: سياسات سياق فوق كلمات ضعيفة وبلا MFA مقاومة تصيد تبني قلعة على رمل. الأساس هوية ومصادقة وحوكمة هذا الكورس، ثم شبكة وتطبيقات وبيانات حولها.",
          ],
          en: [
            "Assume breach asks: if a session or service account is stolen today, what data is reachable, what lateral movement is possible, what detection fires? Segmenting apps and data with identity policies, narrow short permissions, and central decision logs make a breach a bounded incident, not an open kingdom.",
            "Zero trust without strong identity is illusion: context policies over weak passwords without phishing-resistant MFA build a castle on sand. The foundation is this course's identity, authentication, and governance, then network, apps, and data around it.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: نموذج وصول شبكي",
            en: "Decision table: network access model",
          },
          headers: {
            ar: ["النموذج", "يمنح", "المخاطرة"],
            en: ["Model", "Grants", "Risk"],
          },
          rows: [
            {
              cellsAr: [
                "VPN واسع تقليدي",
                "شبكة داخلية كاملة بعد دخول",
                "جهاز مخترق يتحرك جانبيًا واسعًا",
              ],
              cellsEn: [
                "Broad traditional VPN",
                "Whole internal network after entry",
                "Compromised device moves laterally widely",
              ],
            },
            {
              cellsAr: [
                "وصول تطبيق محدد ZTNA",
                "تطبيق واحد بسياسة هوية وجهاز",
                "تعقيد نشر لكل تطبيق",
              ],
              cellsEn: [
                "Per-app ZTNA",
                "One app under identity and device policy",
                "Deployment complexity per app",
              ],
            },
            {
              cellsAr: [
                "بوابة ويب بهوية وسياق",
                "تطبيقات ويب حساسة محددة",
                "لا تغطي بروتوكولات قديمة",
              ],
              cellsEn: [
                "Web gateway with identity and context",
                "Specific sensitive web apps",
                "Does not cover legacy protocols",
              ],
            },
            {
              cellsAr: [
                "شبكة داخلية موثوقة بلا تحقق",
                "كل شيء لمن بالداخل",
                "نموذج منتهٍ أمنيًا",
              ],
              cellsEn: [
                "Trusted internal network, no verification",
                "Everything to insiders",
                "Security model is finished",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شراء منتج ثقة معدومة واعتبار المهمة انتهت",
          en: "Pitfall: buying a zero trust product and calling it done",
        },
        body: {
          ar: "نموذج وهوية وسياسات وقياس، لا صندوق يركب وينسى.",
          en: "A model with identity, policies, and measurement, not an install-and-forget box.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقق عند الدخول فقط لساعات طويلة",
          en: "Pitfall: verifying only at sign-in for long hours",
        },
        body: {
          ar: "خطر يتغير أثناء جلسة؛ إشارات مستمرة وإلغاء سريع.",
          en: "Risk changes mid-session; continuous signals and fast revocation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: VPN واسع لكل موظف لكل شيء",
          en: "Pitfall: broad VPN for every employee to everything",
        },
        body: {
          ar: "دخول شبكة كاملة يناقض أقل امتياز؛ وصول تطبيق محدد للحساس.",
          en: "Whole-network entry contradicts least privilege; per-app access for sensitive.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خارطة انتقال",
          en: "Exercise 1: migration roadmap",
        },
        prompt: {
          ar: "صمم خارطة ثقة معدومة هوية لشركة متوسطة بأربع مراحل ومقياس لكل.",
          en: "Design an identity zero trust roadmap for a mid-size company in four phases with a metric each.",
        },
        requirements: {
          ar: [
            "جرد أولًا",
            "MFA مقاومة تصيد",
            "وصول تطبيق حساس",
            "تحقق مستمر",
            "مقاييس",
          ],
          en: [
            "Inventory first",
            "phishing-resistant MFA",
            "sensitive per-app access",
            "continuous verification",
            "metrics",
          ],
        },
        hint: {
          ar: "ابدأ بحسابات وتطبيقات أعلى خطر.",
          en: "Start with highest-risk accounts and apps.",
        },
        solution: {
          language: "text",
          code: "phase1 inventory+MFA, phase2 conditional access,\nphase3 ZTNA payroll, phase4 CAE revocation <5m",
          explanation: {
            ar: "مراحل مقاسة خير من شعار شامل غامض.",
            en: "Measured phases beat a vague total slogan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سيناريو افتراض اختراق",
          en: "Exercise 2: assume-breach scenario",
        },
        prompt: {
          ar: "حلل سرقة جلسة مدير: ما يصل وأي تقسيم وكشف يحدانه وإجراء إلغاء.",
          en: "Analyze a stolen admin session: what is reachable, which segmentation and detection bound it, and revocation action.",
        },
        requirements: {
          ar: ["أصول قابلة وصول", "حركة جانبية ممنوعة", "كشف وإلغاء بزمن"],
          en: [
            "Reachable assets",
            "blocked lateral movement",
            "detection and timed revocation",
          ],
        },
        hint: {
          ar: "افترض السرقة ناجحة وصمم ما بعدها.",
          en: "Assume theft succeeded and design what follows.",
        },
        solution: {
          language: "text",
          code: "stolen session: payroll read only, payment step-up fails,\nCAE revoke 3m, alert SOC, no network-wide access",
          explanation: {
            ar: "تصميم ما بعد الاختراق جوهر النموذج.",
            en: "Designing post-breach is the model's core.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا ثقة بموقع شبكي",
      "تحقق صريح وأقل امتياز وافتراض اختراق",
      "هوية محيط ووصول تطبيق محدد",
      "تحقق مستمر يلغي بإشارة خطر خلال دقائق",
      "انتقال مرحلي مقاس يبدأ بهوية قوية",
    ],
    takeawaysEn: [
      "No trust by network location",
      "explicit verification, least privilege, assume breach",
      "identity perimeter with per-app access",
      "continuous verification revoking on risk within minutes",
      "measured phased migration starting with strong identity",
    ],
    glossary: [
      {
        term: "Zero Trust",
        termAr: "الثقة المعدومة",
        definition: {
          ar: "نموذج لا يمنح ثقة بموقع ويتحقق صراحة لكل وصول.",
          en: "Model granting no location trust and verifying explicitly per access.",
        },
      },
      {
        term: "ZTNA",
        termAr: "وصول شبكي بثقة معدومة",
        definition: {
          ar: "وصول هوية موثقة لتطبيق محدد بسياسة لا شبكة كاملة.",
          en: "Verified identity access to a specific app by policy, not whole network.",
        },
      },
      {
        term: "Continuous Access Evaluation",
        termAr: "تقييم وصول مستمر",
        definition: {
          ar: "إشارات خطر تنقل لتطبيقات فتلغي أو تقيد جلسات سريعًا.",
          en: "Risk signals carried to apps to revoke or restrict sessions fast.",
        },
      },
      {
        term: "Lateral Movement",
        termAr: "الحركة الجانبية",
        definition: {
          ar: "تنقل مهاجم من نظام مخترق لأنظمة أخرى داخل شبكة.",
          en: "Attacker moving from a compromised system to others inside a network.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "verify: user passkey + device compliant + location usual + risk low\naccess: payroll-app only (ZTNA), least privilege read+approve-stepup\nsignal: device noncompliant -> session restricted, step-up required\nsignal: account risk high -> sessions revoked in minutes (CAE)",
    quiz: [
      {
        questionAr: "مبدأ ثقة معدومة الأول عمليًا:",
        questionEn: "First practical zero trust principle:",
        optionsAr: [
          "تحقق صراحة بكل إشارة متاحة لكل وصول",
          "ثق بالداخلي",
          "VPN للجميع",
          "كلمة أطول فقط",
        ],
        optionsEn: [
          "Verify explicitly with every signal per access",
          "Trust insiders",
          "VPN for all",
          "longer password only",
        ],
        answer: 0,
        explanationAr: "الموقع لا يمنح ثقة أبدًا.",
        explanationEn: "Location never grants trust.",
      },
      {
        questionAr: "VPN واسع يناقض أقل امتياز لأنه:",
        questionEn: "Broad VPN contradicts least privilege because:",
        optionsAr: [
          "بطيء",
          "يدخل جهازًا لشبكة كاملة لا تطبيقًا محددًا",
          "بلا تشفير دائمًا",
          "يحتاج كلمة مرور",
        ],
        optionsEn: [
          "Slow",
          "It admits a device to a whole network, not a specific app",
          "never encrypted",
          "needs password",
        ],
        answer: 1,
        explanationAr: "وصول محدد يضيق سطح الحركة الجانبية.",
        explanationEn: "Per-app access narrows lateral movement surface.",
      },
      {
        questionAr: "تحقق مستمر يضيف على دخول قوي:",
        questionEn: "Continuous verification adds to strong sign-in:",
        optionsAr: [
          "كلمة أطول",
          "جلسة أطول",
          "إلغاء أو تقييد جلسة عند إشارة خطر أثناء عمل",
          "إلغاء سياسات",
        ],
        optionsEn: [
          "Longer password",
          "longer session",
          "Revoking or restricting sessions on mid-work risk signals",
          "removing policies",
        ],
        answer: 2,
        explanationAr: "الخطر يتغير بعد الدخول.",
        explanationEn: "Risk changes after sign-in.",
      },
      {
        questionAr: "افتراض اختراق يعني تصميم:",
        questionEn: "Assume breach means designing:",
        optionsAr: [
          "منعًا مطلقًا مضمونًا",
          "نسخًا احتياطيًا فقط",
          "ثقة داخلية",
          "تقسيمًا وكشفًا يحدان أثر سرقة ناجحة",
        ],
        optionsEn: [
          "Guaranteed absolute prevention",
          "backup only",
          "internal trust",
          "Segmentation and detection bounding a successful theft",
        ],
        answer: 3,
        explanationAr: "حادثة محدودة لا مملكة مفتوحة.",
        explanationEn: "Bounded incident, not open kingdom.",
      },
    ],
  },
  {
    slug: "iam-machine-identity-service-accounts-secrets",
    titleAr:
      "هوية الآلات وحسابات الخدمة والأسرار (Machine Identity, Service Accounts & Secrets): بلا كلمات مرور طويلة العمر",
    titleEn:
      "Machine identity, service accounts, and secrets: no long-lived passwords",
    summaryAr:
      "هويات خدمات وأعباء عمل: حسابات خدمة ومدارة، رموز قصيرة واتحاد عبء عمل OIDC، خزنة أسرار وتدوير ومسح تسرب، شهادات mTLS وهوية SPIFFE، وإلغاء مفاتيح ثابتة في شيفرة.",
    summaryEn:
      "Service and workload identities: service and managed accounts, short tokens and OIDC workload federation, secrets vault, rotation and leak scanning, mTLS certificates and SPIFFE identity, and eliminating static keys in code.",
    duration: "85 دقيقة",
    source: "https://spiffe.io/docs/latest/spiffe-about/overview/",
    prerequisitesAr: ["متطلب سابق: دروس OAuth وPAM وAD وEntra ID"],
    prerequisitesEn: ["Prerequisite: OAuth, PAM, and AD/Entra ID lessons"],
    objectivesAr: [
      "جرد هويات آلات وأسرارها ومالكيها",
      "استبدال مفاتيح ثابتة برموز قصيرة واتحاد عبء عمل",
      "إدارة أسرار بخزنة وتدوير ومسح تسرب",
      "شرح mTLS وهوية عبء عمل معيارية",
      "إلغاء سر مسرب بسرعة بلا كسر خدمة",
    ],
    objectivesEn: [
      "Inventory machine identities, secrets, and owners",
      "replace static keys with short tokens and workload federation",
      "manage secrets with vault, rotation, and leak scanning",
      "explain mTLS and standardized workload identity",
      "revoke a leaked secret fast without breaking service",
    ],
    explanationAr: [
      "الآلات هويات كالبشر: خدمة تقرأ قاعدة، خط نشر يرفع إصدارًا، حساس يرسل بيانات. حساب خدمة (Service Account) هوية تطبيق بصلاحيات وسجل ومالك. حساب بلا مالك وكلمة لا تتغير منذ سنوات وصلاحيات مدير قنبلة تشغيلية وأمنية معًا.",
      "الاتجاه الحديث رموز قصيرة العمر بلا سر ثابت: عبء عمل يثبت هويته لمنصته فيحصل رمز OIDC قصير يبادله بوصول سحابي ضيق، اتحاد عبء عمل (Workload Identity Federation) يلغي مفاتيح سحابة مخزنة في خطوط نشر. كل رمز دقائق ونطاق مهمة واحدة.",
      "أسرار لا بد منها تدار بخزنة: توليد عشوائي، تسليم عند تشغيل لا بناء صورة، تدوير آلي بتداخل، وصول مقيد بسياسة وهوية طالب، وسجل كل قراءة. سر في شيفرة أو صورة حاوية أو سجل بناء تسرب بانتظار اكتشاف؛ مسح أسرار في مستودعات وخطوط يمنع وينبه، والإلغاء عند تسرب فوري لا تجميل لاحق.",
      "شهادات mTLS تصادق خدمتين متبادلًا بهوية تشفيرية قصيرة تدور آليًا، ومعايير مثل SPIFFE تسمي هويات أعباء عمل بصيغة موحدة عبر منصات. هوية آلة قوية قصيرة مدارة هي مقابل passkey للبشر: لا سر طويل يعاد استخدامه.",
    ],
    explanationEn: [
      "Machines are identities like humans: a service reading a database, a pipeline deploying a release, a sensor sending data. A service account is an application identity with permissions, logs, and an owner. An ownerless account with an unchanged years-old password and admin rights is an operational and security bomb together.",
      "The modern direction is short-lived tokens with no static secret: a workload proves identity to its platform and receives a short OIDC token exchanged for narrow cloud access; workload identity federation eliminates cloud keys stored in pipelines. Each token minutes long, one task scope.",
      "Unavoidable secrets live in a vault: random generation, delivery at runtime not image build, automated overlapping rotation, policy-restricted access by requester identity, and logging every read. A secret in code, container image, or build log is a leak awaiting discovery; secret scanning in repositories and pipelines prevents and alerts, and revocation on leak is immediate, not later cleanup.",
      "mTLS certificates mutually authenticate two services with short automatically rotated cryptographic identity, and standards like SPIFFE name workload identities uniformly across platforms. Strong short managed machine identity is the passkey equivalent for machines: no long reusable secret.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — خط نشر ينشر دون مفتاح سحابة مخزن",
          en: "Start here: easy scenario — a pipeline deploys without a stored cloud key",
        },
        paragraphs: {
          ar: [
            "(1) يبدأ خط نشر مختبر لبناء إصدار، فيطلب من منصة الاستضافة رمز هوية OIDC قصيرًا يثبت مستودعًا وفرعًا وبيئة.",
            "(2) يقدم الرمز لمزوّد سحابة بسياسة اتحاد تثق بهذا المستودع والفرع فقط، فيبادله برمز وصول عشر دقائق.",
            "(3) ينشر الخط لحاوية تخزين إصدارات بنطاق كتابة هذا المشروع وحده، لا إدارة سحابة كاملة.",
            "(4) ينتهي الرمز بانتهاء المهمة؛ لا مفتاح ثابت في إعدادات خط ولا شيفرة يسرق لاحقًا.",
            "(5) سجل سحابة يربط النشر بمستودع وفرع والتزام شيفرة محدد، محاسبة آلة كاملة.",
          ],
          en: [
            "(1) A lab pipeline starts a release build and requests a short OIDC identity token from its hosting platform proving repository, branch, and environment.",
            "(2) It presents the token to a cloud provider whose federation policy trusts only this repository and branch, exchanging it for ten-minute access.",
            "(3) The pipeline deploys to a release storage bucket with write scope for this project only, not full cloud administration.",
            "(4) The token expires with the task; no static key sits in pipeline settings or code to steal later.",
            "(5) Cloud logs tie the deployment to a specific repository, branch, and commit—complete machine accounting.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# GitHub Actions to cloud via OIDC federation (sketch)\npermissions:\n  id-token: write\n  contents: read\nsteps:\n  - uses: actions/checkout@v4\n  - name: Exchange OIDC token for short cloud access\n    uses: cloud-provider/auth-action@v2\n    with:\n      role-to-assume: arn:aws:iam::111122223333:role/lab-deploy\n      role-session-name: lab-pipeline",
          explanation: {
            ar: "خط نشر يطلب رمز هوية قصيرًا ويبادله بدور سحابي ضيق بلا مفتاح مخزن.",
            en: "Pipeline requesting a short identity token and exchanging it for a narrow cloud role, no stored key.",
          },
          expectedOutput:
            "OIDC token exchanged · 10m access · deploy scope only",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "تسرب سر واستجابة بلا هلع",
          en: "Secret leak response without panic",
        },
        paragraphs: {
          ar: [
            "عند اكتشاف سر في مستودع: ألغه أو دوره أولًا، ثم ابحث تاريخ استخدام شاذ، ثم نظف تاريخ شيفرة وامنع تكرار بمسح وخطافات. حذف سطر من شيفرة دون إلغاء سر لا يفعل شيئًا؛ السر بقي في تاريخ ونسخ. الترتيب إلغاء ثم تحقيق ثم تنظيف.",
            "جرد أسرار دوري بماسحات مستودعات وصور وسجلات وملفات إعداد، ومالك لكل سر وتاريخ تدوير. سر بلا مالك يلغى بموعد معلن؛ صمت مالك لا يعني بقاء أبديًا.",
          ],
          en: [
            "On finding a secret in a repository: revoke or rotate first, then hunt anomalous use history, then clean code history and prevent recurrence with scanning and hooks. Deleting a code line without revoking does nothing; the secret remains in history and copies. Order is revoke, investigate, clean.",
            "Periodic secret inventory with scanners across repositories, images, logs, and config files, an owner and rotation date per secret. An ownerless secret is revoked on an announced date; owner silence does not mean eternal life.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: هوية آلة بحسب سياق",
            en: "Decision table: machine identity by context",
          },
          headers: {
            ar: ["الحالة", "الهوية", "لماذا"],
            en: ["Situation", "Identity", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خط نشر لسحابة",
                "اتحاد OIDC ورمز قصير",
                "لا مفتاح ثابت يسرق",
              ],
              cellsEn: [
                "Pipeline to cloud",
                "OIDC federation, short token",
                "No static key to steal",
              ],
            },
            {
              cellsAr: [
                "خدمة لخدمة داخلية",
                "mTLS بشهادات قصيرة مدارة",
                "مصادقة متبادلة تشفيرية",
              ],
              cellsEn: [
                "Internal service to service",
                "mTLS with short managed certificates",
                "Mutual cryptographic authentication",
              ],
            },
            {
              cellsAr: [
                "تطبيق قديم بمفتاح API",
                "خزنة وتدوير ونطاق ضيق",
                "تقليل ضرر حتى ترحيل",
              ],
              cellsEn: [
                "Legacy app with API key",
                "Vault, rotation, narrow scope",
                "Damage reduction until migration",
              ],
            },
            {
              cellsAr: [
                "حساب خدمة ويندوز",
                "حساب مدار gMSA",
                "كلمة طويلة تدور تلقائيًا",
              ],
              cellsEn: [
                "Windows service account",
                "Managed gMSA",
                "Long auto-rotating password",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح سحابة ثابت في خط نشر",
          en: "Pitfall: static cloud key in a pipeline",
        },
        body: {
          ar: "يسرق ويعيش سنوات؛ اتحاد OIDC ورمز دقائق بديله.",
          en: "Stolen and lives for years; OIDC federation with minute tokens replaces it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف سر مسرب من شيفرة دون إلغائه",
          en: "Pitfall: deleting leaked secret from code without revoking",
        },
        body: {
          ar: "التاريخ والنسخ يحتفظان به؛ إلغاء أولًا دائمًا.",
          en: "History and copies retain it; revoke first always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب خدمة مدير عام بلا مالك",
          en: "Pitfall: ownerless global-admin service account",
        },
        body: {
          ar: "اختراق أو عطل بلا مسؤول؛ مالك ونطاق ضيق ومراجعة.",
          en: "Compromise or outage with no accountable owner; owner, narrow scope, review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جرد أسرار مختبر",
          en: "Exercise 1: lab secret inventory",
        },
        prompt: {
          ar: "بماسح أسرار على مستودع تجريبي اجرد أسرارًا ومالكين وخطة إلغاء ثابت.",
          en: "With a secret scanner on a test repository, inventory secrets, owners, and static-key removal plan.",
        },
        requirements: {
          ar: ["نتائج ماسح موثقة", "مالك لكل سر", "خطة اتحاد أو خزنة"],
          en: [
            "Scanner results documented",
            "owner per secret",
            "federation or vault plan",
          ],
        },
        hint: {
          ar: "لا تمسح مستودعات عمل حقيقية بلا تصريح.",
          en: "Never scan real work repositories without authorization.",
        },
        solution: {
          language: "bash",
          code: "gitleaks detect --source ./lab-repo --redact\n# review findings, assign owners, revoke first",
          explanation: {
            ar: "المسح يكشف ما نسيه الجرد اليدوي.",
            en: "Scanning reveals what manual inventory forgot.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: صمم اتحاد خط نشر",
          en: "Exercise 2: design pipeline federation",
        },
        prompt: {
          ar: "صمم سياسة ثقة OIDC لخط نشر بمستودع وفرع وبيئة ودور ضيق ومدة رمز.",
          en: "Design OIDC trust policy for a pipeline by repository, branch, environment, narrow role, and token duration.",
        },
        requirements: {
          ar: ["شروط ثقة دقيقة", "دور أضيق", "مدة دقائق", "سجل محاسبة"],
          en: [
            "Exact trust conditions",
            "narrowest role",
            "minute duration",
            "accounting log",
          ],
        },
        hint: {
          ar: "ثقة بمستودع وحده واسعة؛ قيد فرع وبيئة.",
          en: "Trusting a repository alone is broad; constrain branch and environment.",
        },
        solution: {
          language: "text",
          code: "trust repo=lab/app branch=main env=prod\nrole deploy-releases-only, session 10m",
          explanation: {
            ar: "شروط دقيقة تجعل رمزًا مسروقًا ضيق الأثر والزمن.",
            en: "Exact conditions make a stolen token narrow in impact and time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "آلات هويات بمالك ونطاق وسجل",
      "رموز قصيرة واتحاد عبء عمل بدل مفاتيح ثابتة",
      "أسرار بخزنة وتدوير ومسح",
      "تسرب يلغى أولًا ثم يحقق وينظف",
      "mTLS وهوية معيارية لخدمات",
    ],
    takeawaysEn: [
      "Machines are identities with owner, scope, and logs",
      "short tokens and workload federation instead of static keys",
      "secrets in vault with rotation and scanning",
      "leaks revoked first, then investigated and cleaned",
      "mTLS and standardized identity for services",
    ],
    glossary: [
      {
        term: "Workload Identity Federation",
        termAr: "اتحاد هوية عبء العمل",
        definition: {
          ar: "تبادل رمز هوية منصة قصير بوصول سحابي ضيق بلا مفتاح ثابت.",
          en: "Exchanging a short platform identity token for narrow cloud access, no static key.",
        },
      },
      {
        term: "mTLS",
        termAr: "TLS المتبادل",
        definition: {
          ar: "مصادقة تشفيرية متبادلة بشهادات بين خدمتين.",
          en: "Mutual cryptographic authentication with certificates between two services.",
        },
      },
      {
        term: "Secret Scanning",
        termAr: "مسح الأسرار",
        definition: {
          ar: "كشف مفاتيح وكلمات مسربة في شيفرة وصور وسجلات آليًا.",
          en: "Automatically detecting leaked keys and passwords in code, images, and logs.",
        },
      },
      {
        term: "SPIFFE",
        termAr: "إطار هوية عبء عمل",
        definition: {
          ar: "معيار تسمية وإصدار هويات أعباء عمل عبر منصات.",
          en: "Standard naming and issuing workload identities across platforms.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# GitHub Actions to cloud via OIDC federation (sketch)\npermissions:\n  id-token: write\n  contents: read\nsteps:\n  - uses: actions/checkout@v4\n  - name: Exchange OIDC token for short cloud access\n    uses: cloud-provider/auth-action@v2\n    with:\n      role-to-assume: arn:aws:iam::111122223333:role/lab-deploy\n      role-session-name: lab-pipeline",
    quiz: [
      {
        questionAr: "بديل مفتاح سحابة ثابت في خط نشر:",
        questionEn: "Replacement for a static cloud key in a pipeline:",
        optionsAr: [
          "اتحاد OIDC برمز قصير ودور ضيق",
          "مفتاح أطول",
          "إخفاء المفتاح بترميز",
          "مشاركته بفريقين",
        ],
        optionsEn: [
          "OIDC federation with short token and narrow role",
          "Longer key",
          "encoding the key",
          "sharing across teams",
        ],
        answer: 0,
        explanationAr: "لا سر طويل يعيش ليسرق.",
        explanationEn: "No long-lived secret exists to steal.",
      },
      {
        questionAr: "أول إجراء عند سر في مستودع:",
        questionEn: "First action for a secret in a repository:",
        optionsAr: [
          "حذف السطر",
          "إلغاؤه أو تدويره فورًا",
          "إعادة تسمية ملف",
          "انتظار مراجعة",
        ],
        optionsEn: [
          "Delete the line",
          "Revoke or rotate it immediately",
          "rename file",
          "wait for review",
        ],
        answer: 1,
        explanationAr: "التاريخ يحتفظ بالسر حتى يلغى.",
        explanationEn: "History retains the secret until revoked.",
      },
      {
        questionAr: "حساب خدمة سليم يحمل:",
        questionEn: "A sound service account has:",
        optionsAr: [
          "صلاحية مدير عام",
          "كلمة بشرية قديمة",
          "مالكًا ونطاقًا ضيقًا وتدويرًا ومراجعة",
          "بلا سجل",
        ],
        optionsEn: [
          "Global admin",
          "old human password",
          "Owner, narrow scope, rotation, and review",
          "no logs",
        ],
        answer: 2,
        explanationAr: "هوية آلة تحكم كالبشر وأشد.",
        explanationEn: "Machine identity is governed like humans, stricter.",
      },
      {
        questionAr: "mTLS يصادق:",
        questionEn: "mTLS authenticates:",
        optionsAr: [
          "مستخدمًا ببصمة",
          "موقعًا بشعار",
          "شبكة بموقعها",
          "خدمتين متبادلًا بشهادات قصيرة مدارة",
        ],
        optionsEn: [
          "User by fingerprint",
          "site by logo",
          "network by location",
          "Two services mutually with short managed certificates",
        ],
        answer: 3,
        explanationAr: "هوية تشفيرية لكل طرف.",
        explanationEn: "Cryptographic identity for each side.",
      },
    ],
  },
  {
    slug: "iam-capstone-design-company-iam",
    titleAr:
      "المشروع الختامي: تصميم IAM لشركة كاملة (Capstone: Company IAM Design) بسلّم تقييم 100 نقطة",
    titleEn:
      "Capstone: designing IAM for a whole company, with a 100-point rubric",
    summaryAr:
      "مشروع ختامي تجمع فيه الكورس: شركة 300 موظف هجينة بسحابة وتطبيقات وعملاء وخدمات، معمارية هوية ومصادقة واتحاد وحوكمة وPAM وثقة معدومة وخطة انتقال ومقاييس، بسلّم تقييم صارم.",
    summaryEn:
      "Capstone assembling the course: a 300-employee hybrid company with cloud, apps, customers, and services; identity architecture, authentication, federation, governance, PAM, zero trust, migration plan, and metrics, under a strict rubric.",
    duration: "85 دقيقة",
    source: "https://www.nist.gov/identity-access-management",
    prerequisitesAr: [
      "متطلب سابق: كل دروس الكورس",
      "مشروع تصميم لا تنفيذ على أنظمة حقيقية",
    ],
    prerequisitesEn: [
      "Prerequisite: all course lessons",
      "a design project, never execution on real systems",
    ],
    objectivesAr: [
      "رسم معمارية هوية شركة هجينة بمصادر حقيقة وتدفقات",
      "اختيار مصادقة واتحاد لكل جمهور وتطبيق",
      "تصميم حوكمة دورة حياة ومراجعات وPAM",
      "خطة ثقة معدومة وانتقال مرحلي بمقاييس",
      "دفاع عن مقايضات أمام سلّم تقييم صارم",
    ],
    objectivesEn: [
      "Draw hybrid company identity architecture with sources of truth and flows",
      "choose authentication and federation per audience and app",
      "design lifecycle governance, reviews, and PAM",
      "plan zero trust and phased migration with metrics",
      "defend trade-offs against a strict rubric",
    ],
    explanationAr: [
      "السيناريو: شركة 300 موظف، مقر وفروع وعمل عن بعد، AD محلي قديم، بريد وتطبيقات سحابية، تطبيق عملاء، خطوط نشر وخدمات، ومقاولون موسميون. مطلوب تصميم IAM كامل قابل للتنفيذ مرحليًا دون إيقاف عمل، بميزانية واقعية وفريق هوية صغير.",
      "تسليمات: خريطة هويات ومصادر حقيقة، معمارية مزوّد واتحاد OIDC وSAML وLDAP وKerberos بمواضعها، مصادقة passkey وMFA متدرجة، تفويض RBAC وABAC وReBAC بمواضعه، وصول مشروط وثقة معدومة، PAM وكسر زجاج، حوكمة منضم ومنتقل ومغادر ومراجعات وفصل مهام، هوية آلات وأسرار، وخطة انتقال ومقاييس ومخاطر.",
      "سلّم 100: معمارية ومصادر حقيقة 15، مصادقة واتحاد 20، تفويض ووصول مشروط 15، حوكمة ودورة حياة ومراجعات 15، PAM وهوية آلات وأسرار 15، ثقة معدومة وانتقال ومقاييس 10، وضوح دفاع عن مقايضات وتوثيق 10. نجاح 60 ولا صفر في محور، وإتقان 85. تصميم بلا إلغاء مغادر أو كسر زجاج أو مالكين يسقط مهما جمال رسومه.",
      "دافع عن مقايضاتك: لماذا SAML لهذا التطبيق وOIDC لذاك، أين passkey إلزامية وأين TOTP انتقالية، ما أول ثلاث مراحل بأعلى خفض خطر، وما الذي أجلته ولماذا. مهندس هوية يبرر قرارًا بسياق ومخاطر وكلفة، لا يسرد أدوات.",
    ],
    explanationEn: [
      "Scenario: a 300-employee company, headquarters, branches, remote work, legacy on-premises AD, cloud mail and apps, a customer app, pipelines and services, and seasonal contractors. Design complete IAM implementable in phases without stopping work, on a realistic budget with a small identity team.",
      "Deliverables: identity and source-of-truth map; provider and federation architecture placing OIDC, SAML, LDAP, and Kerberos; tiered passkey and MFA authentication; RBAC, ABAC, and ReBAC placement; conditional access and zero trust; PAM and break-glass; joiner, mover, leaver governance with reviews and separation of duties; machine identity and secrets; migration plan, metrics, and risks.",
      "Rubric 100: architecture and sources of truth 15, authentication and federation 20, authorization and conditional access 15, governance, lifecycle, and reviews 15, PAM, machine identity, and secrets 15, zero trust, migration, and metrics 10, clear trade-off defense and documentation 10. Pass 60 with no zero axis; mastery 85. A design without leaver revocation, break-glass, or owners fails however beautiful its diagrams.",
      "Defend trade-offs: why SAML for this app and OIDC for that, where passkeys are mandatory and TOTP transitional, which first three phases cut risk most, and what you deferred and why. An identity engineer justifies decisions by context, risk, and cost—not by listing tools.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — أول صفحة تصميم قبل التفاصيل",
          en: "Start here: easy scenario — the first design page before details",
        },
        paragraphs: {
          ar: [
            "(1) ارسم مصادر حقيقة: HR للموظفين، تسجيل عملاء للعملاء، جرد أصول للخدمات، وكل سهم مزامنة باتجاهه.",
            "(2) ضع مزوّد هوية مركزيًا يتصل به كل تطبيق بـOIDC أو SAML، وAD قديمًا يغذي المزوّد لا التطبيقات مباشرة إلا مؤقتًا.",
            "(3) حدد جمهورًا ومصادقته: مديرون passkey مربوطة، موظفون passkey أو دفع بمطابقة، عملاء passkey اختيارية وTOTP.",
            "(4) اكتب ثلاث مراحل انتقال بأعلى خفض خطر ومقياس نجاح لكل، قبل أي شراء أداة.",
            "(5) اختم بصفحة مخاطر ومقايضات وكسر زجاج وإلغاء مغادر بزمن مستهدف؛ هذه صفحة يقرأها مدير ويفهم قراره.",
          ],
          en: [
            "(1) Draw sources of truth: HR for employees, customer registration for customers, asset inventory for services, every sync arrow with direction.",
            "(2) Place a central identity provider every app connects to via OIDC or SAML, with legacy AD feeding the provider, not apps directly except temporarily.",
            "(3) Define audiences and authentication: admins bound passkeys, staff passkey or number-matching push, customers optional passkey and TOTP.",
            "(4) Write three migration phases with highest risk reduction and a success metric each, before buying any tool.",
            "(5) Close with a page of risks, trade-offs, break-glass, and leaver revocation target time; a page an executive reads and understands the decision.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "sources: HR -> IdP -> apps (OIDC/SAML); AD -> sync -> IdP (legacy)\nadmins: bound passkey + PIM JIT + PAM recorded\nstaff: passkey/push-match + conditional access managed device\ncustomers: passkey optional + TOTP, fraud signals\nmachines: OIDC federation short tokens, vault secrets\nleaver SLA 4h · break-glass alerted+tested · reviews quarterly",
          explanation: {
            ar: "هيكل تصميم ختامي في أسطر: مصادر ومزوّد وجمهور وآلات وحوكمة.",
            en: "Capstone design skeleton in lines: sources, provider, audiences, machines, governance.",
          },
          expectedOutput:
            "architecture skeleton complete · rubric axes all addressed",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء تصميم ختامي تسقط مشاريع جميلة",
          en: "Capstone design errors that sink beautiful projects",
        },
        paragraphs: {
          ar: [
            "تصميم أدوات بلا عملية: منصة PAM وحوكمة بلا مالكين وموافقات ومراجعات تنتج أتمتة فوضى. وتصميم مثالي بلا انتقال: استبدال كل شيء دفعة واحدة يقفل شركة. وتصميم بلا مقاييس: لا تعرف إن تحسن أمن أو تدهورت تجربة. كل محور بمالك ومقياس ومرحلة.",
            "راجع تصميمك بأسئلة مهاجم ومدقق وموظف جديد ومغادر ومدير طوارئ: أين أسرق جلسة، أين دليل قرار، كم ينتظر منضم، متى يموت وصول مغادر، كيف تدخل عند عطل مزوّد. إجابات محددة بأزمنة ومالكين هي الفرق بين عرض وتصميم.",
          ],
          en: [
            "Tool design without process: PAM and governance platforms without owners, approvals, and reviews automate chaos. Perfect design without migration: replacing everything at once locks out the company. Design without metrics: you cannot tell whether security improved or experience degraded. Every axis needs an owner, metric, and phase.",
            "Review your design with attacker, auditor, new joiner, leaver, and emergency manager questions: where do I steal a session, where is decision evidence, how long does a joiner wait, when does leaver access die, how do you enter during provider outage. Specific answers with times and owners separate a presentation from a design.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: سلّم تقييم المشروع الختامي",
            en: "Decision table: capstone rubric",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل إتقان"],
            en: ["Axis", "Points", "Mastery evidence"],
          },
          rows: [
            {
              cellsAr: [
                "معمارية ومصادر حقيقة",
                "15",
                "خريطة تدفقات ومالكون وحدود ثقة",
              ],
              cellsEn: [
                "Architecture and sources of truth",
                "15",
                "Flow map, owners, trust boundaries",
              ],
            },
            {
              cellsAr: [
                "مصادقة واتحاد",
                "20",
                "passkey متدرجة وOIDC وSAML بمواضع مبررة",
              ],
              cellsEn: [
                "Authentication and federation",
                "20",
                "Tiered passkeys, justified OIDC and SAML placement",
              ],
            },
            {
              cellsAr: [
                "تفويض ووصول مشروط",
                "15",
                "نماذج بمواضع وسياسات سياق وتقرير قبل فرض",
              ],
              cellsEn: [
                "Authorization and conditional access",
                "15",
                "Model placement, context policies, report before enforce",
              ],
            },
            {
              cellsAr: [
                "حوكمة ودورة حياة ومراجعات",
                "15",
                "مغادر بزمن ومراجعات خطر وفصل مهام",
              ],
              cellsEn: [
                "Governance, lifecycle, reviews",
                "15",
                "Timed leaver, risk reviews, separation of duties",
              ],
            },
            {
              cellsAr: [
                "PAM وآلات وأسرار وثقة معدومة وانتقال وتوثيق",
                "35",
                "امتياز مؤقت ورموز قصيرة ومراحل مقاسة ودفاع مقايضات",
              ],
              cellsEn: [
                "PAM, machines, secrets, zero trust, migration, documentation",
                "35",
                "Temporary privilege, short tokens, measured phases, trade-off defense",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة أدوات بلا مالكين وعملية",
          en: "Pitfall: tool list without owners and process",
        },
        body: {
          ar: "أتمتة فوضى أسرع؛ كل محور بمالك وموافقة ومقياس.",
          en: "Faster automated chaos; every axis with owner, approval, metric.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استبدال شامل دفعة واحدة",
          en: "Pitfall: big-bang total replacement",
        },
        body: {
          ar: "يقفل شركة ويقتل قبولًا؛ مراحل بأعلى خفض خطر أولًا.",
          en: "Locks out the company and kills acceptance; highest risk-reduction phases first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان كسر زجاج ومغادر",
          en: "Pitfall: forgetting break-glass and leaver",
        },
        body: {
          ar: "عطل مزوّد أو موظف سابق يهزم تصميمًا جميلًا؛ طوارئ وإلغاء بزمن إلزاميان.",
          en: "Provider outage or former employee defeats a beautiful design; emergency access and timed revocation mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نفذ المشروع الختامي",
          en: "Exercise 1: execute the capstone",
        },
        prompt: {
          ar: "أنتج تصميم IAM كاملًا للسيناريو بتسليمات الدرس وسلّمه مرتبًا بمحاور السلّم.",
          en: "Produce a complete IAM design for the scenario with the lesson deliverables, organized by rubric axes.",
        },
        requirements: {
          ar: [
            "خريطة معمارية",
            "مصادقة واتحاد",
            "تفويض وسياسات",
            "حوكمة وPAM وآلات",
            "انتقال ومقاييس ومقايضات",
          ],
          en: [
            "Architecture map",
            "authentication and federation",
            "authorization and policies",
            "governance, PAM, machines",
            "migration, metrics, trade-offs",
          ],
        },
        hint: {
          ar: "ابدأ بمصادر حقيقة وجمهور قبل أدوات.",
          en: "Start with sources of truth and audiences before tools.",
        },
        solution: {
          language: "text",
          code: "design doc: architecture, auth, authz, governance,\nPAM/machines, zero-trust migration, metrics, risks",
          explanation: {
            ar: "تنظيم بمحاور سلّم يسهل تقييمًا عادلًا ودفاعًا واضحًا.",
            en: "Rubric-axis organization enables fair grading and clear defense.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قيّم نفسك بصرامة",
          en: "Exercise 2: grade yourself strictly",
        },
        prompt: {
          ar: "قيّم تصميمك بسلّم 100 مع دليل لكل نقطة وثلاثة تحسينات قبل تسليم نهائي.",
          en: "Grade your design on the 100 rubric with evidence per point and three improvements before final submission.",
        },
        requirements: {
          ar: ["درجة لكل محور بدليل", "لا صفر محور", "تحسينات مرتبة بأثر"],
          en: [
            "Score per axis with evidence",
            "no zero axis",
            "improvements ordered by impact",
          ],
        },
        hint: {
          ar: "كن مدققًا لا محامي تصميمك.",
          en: "Be an auditor, not your design's lawyer.",
        },
        solution: {
          language: "text",
          code: "architecture 13/15 evidence map, auth 17/20,\ngovernance 12/15 leaver SLA, improvements listed",
          explanation: {
            ar: "تقييم ذاتي صارم يرفع جودة قبل تقييم خارجي.",
            en: "Strict self-grading raises quality before external grading.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصميم يبدأ بمصادر حقيقة وجمهور لا أدوات",
      "اتحاد ومصادقة متدرجة بمواضع مبررة",
      "حوكمة وPAM وآلات بمالكين ومقاييس",
      "انتقال مرحلي بأعلى خفض خطر",
      "نجاح 60 بلا صفر محور وإتقان 85",
    ],
    takeawaysEn: [
      "Design starts with sources of truth and audiences, not tools",
      "tiered federation and authentication with justified placement",
      "governance, PAM, and machines with owners and metrics",
      "phased migration by highest risk reduction",
      "pass 60 with no zero axis, mastery 85",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع جامع يثبت إتقان كورس بتصميم متكامل مدافع عنه.",
          en: "Integrating project proving course mastery with a defended complete design.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلّم التقييم",
        definition: {
          ar: "محاور ونقاط وأدلة إتقان معلنة قبل التقييم.",
          en: "Axes, points, and mastery evidence declared before grading.",
        },
      },
      {
        term: "Trust Boundary",
        termAr: "حد الثقة",
        definition: {
          ar: "نقطة يتغير عندها مستوى ثقة وتفحص هوية وسياق.",
          en: "Point where trust level changes and identity and context are checked.",
        },
      },
      {
        term: "Trade-Off",
        termAr: "المقايضة",
        definition: {
          ar: "قرار يوازن أمنًا وكلفة وتجربة بوعي موثق.",
          en: "Decision consciously balancing security, cost, and experience, documented.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "sources: HR -> IdP -> apps (OIDC/SAML); AD -> sync -> IdP (legacy)\nadmins: bound passkey + PIM JIT + PAM recorded\nstaff: passkey/push-match + conditional access managed device\ncustomers: passkey optional + TOTP, fraud signals\nmachines: OIDC federation short tokens, vault secrets\nleaver SLA 4h · break-glass alerted+tested · reviews quarterly",
    quiz: [
      {
        questionAr: "تصميم بلا إلغاء مغادر بزمن محدد:",
        questionEn: "Design without timed leaver revocation:",
        optionsAr: [
          "ناقص جوهريًا مهما جمال رسومه",
          "مقبول لشركة صغيرة",
          "يعوضه MFA",
          "يؤجل بلا خطة",
        ],
        optionsEn: [
          "Fundamentally incomplete however beautiful its diagrams",
          "Acceptable for small company",
          "MFA compensates",
          "defer without plan",
        ],
        answer: 0,
        explanationAr: "باب موظف سابق يهزم كل ضابط آخر.",
        explanationEn: "A former-employee door defeats every other control.",
      },
      {
        questionAr: "أول مراحل انتقال IAM تختار بـ:",
        questionEn: "First IAM migration phases are chosen by:",
        optionsAr: [
          "أرخص أداة",
          "أعلى خفض خطر قابل للقياس",
          "أجمل واجهة",
          "كل شيء دفعة",
        ],
        optionsEn: [
          "Cheapest tool",
          "Highest measurable risk reduction",
          "prettiest UI",
          "everything at once",
        ],
        answer: 1,
        explanationAr: "مراحل مقاسة تحمي عملًا وأمنًا معًا.",
        explanationEn: "Measured phases protect work and security together.",
      },
      {
        questionAr: "مديرون في تصميم سليم يحصلون:",
        questionEn: "Admins in a sound design get:",
        optionsAr: [
          "SMS وامتيازًا دائمًا",
          "حسابًا مشتركًا",
          "passkey مربوطة وامتيازًا مؤقتًا موثقًا",
          "بلا مراجعة",
        ],
        optionsEn: [
          "SMS and permanent privilege",
          "shared account",
          "Bound passkeys and documented temporary privilege",
          "no review",
        ],
        answer: 2,
        explanationAr: "أعلى خطر أعلى قوة وأقصر نافذة.",
        explanationEn: "Highest risk, strongest factor, shortest window.",
      },
      {
        questionAr: "نجاح ختامي وإتقانه:",
        questionEn: "Capstone pass and mastery:",
        optionsAr: [
          "50 بأي محور",
          "100 فقط",
          "إتمام قراءة",
          "60 بلا صفر محور وإتقان 85",
        ],
        optionsEn: [
          "50 with any axis",
          "only 100",
          "finishing reading",
          "60 with no zero axis, mastery 85",
        ],
        answer: 3,
        explanationAr: "سلّم معلن قبل تقييم عادل.",
        explanationEn: "Declared rubric before fair grading.",
      },
    ],
  },
];
