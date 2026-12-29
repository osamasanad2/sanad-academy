import type { CourseLesson } from "@/data/course-types";

export const awsUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "aws-security-services-kms-secrets",
    titleAr:
      "خدمات أمن AWS: تشفير KMS وأسرار وكشف تهديدات (AWS Security Services: KMS, Secrets & Threat Detection)",
    titleEn:
      "AWS security services: KMS encryption, Secrets Manager, and threat detection",
    summaryAr:
      "دفاع بطبقات بأدوات AWS: إدارة مفاتيح KMS بسياسات وتدوير، ومدير أسرار Secrets Manager بتدوير تلقائي، وجدار WAF وحماية DDoS بـShield، وكشف تهديدات GuardDuty، ومركز أمن Security Hub بتجميع نتائج ومعايير، ومفتش Inspector لثغرات، حتى تبني أمنا مراقبا قابلا تدقيق لا إعدادات منسية.",
    summaryEn:
      "Defense in depth with AWS tools: KMS key management with policies and rotation, Secrets Manager with automatic rotation, WAF and Shield DDoS protection, GuardDuty threat detection, Security Hub aggregating findings and standards, and Inspector for vulnerabilities—building monitored auditable security, not forgotten settings.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html",
    prerequisitesAr: [
      "إتمام دروس IAM وVPC وS3.",
      "فهم تشفير متماثل ومفاتيح أساسيا.",
    ],
    prerequisitesEn: [
      "Completed IAM, VPC, S3 lessons.",
      "Basic symmetric encryption and keys understanding.",
    ],
    objectivesAr: [
      "شرح تشفير مغلف بمفاتيح KMS وسياسات مفاتيح.",
      "إدارة أسرار وتدويرها تلقائيا بـSecrets Manager.",
      "حماية تطبيقات ويب بـWAF وShield من هجمات وDDoS.",
      "كشف تهديدات وثغرات بـGuardDuty وInspector.",
      "تجميع وضع أمني ومعايير بـSecurity Hub ونتائج قابلة معالجة.",
    ],
    objectivesEn: [
      "Explain envelope encryption with KMS keys and key policies.",
      "Manage and auto-rotate secrets with Secrets Manager.",
      "Protect web apps with WAF and Shield from attacks/DDoS.",
      "Detect threats/vulnerabilities with GuardDuty and Inspector.",
      "Aggregate security posture/standards with Security Hub actionable findings.",
    ],
    explanationAr: [
      "KMS إدارة مفاتيح تشفير مُدارة: مفتاح رئيسي لا يغادر خدمة أبدا، يولد مفاتيح بيانات (Data Keys) تشفر بياناتك فعليا ثم تشفر هي بالمفتاح الرئيسي — تشفير مغلف (Envelope Encryption) يجمع سرعة محلية وتحكم مركزي. سياسة مفتاح (Key Policy) تحدد من يستخدم ويدير، وتدوير تلقائي سنوي، وسجل CloudTrail لكل استخدام مفتاح يفضح إساءة.",
      "Secrets Manager خزنة أسرار — كلمات مرور قواعد ومفاتيح API — مشفرة بـKMS، تسترجع برمجيا بهوية IAM عند تشغيل لا تخبز بشيفرة، وتدوّر تلقائيا بجدولة تغير كلمة مرور قاعدة وتحدث خزنة دون توقف تطبيق. سر لا يدور سر يعيش للأبد بعد تسريب صامت؛ تدوير يجعل مسربا منتهيا قريبا.",
      "WAF جدار تطبيقات ويب بقواعد مُدارة ضد حقن وXSS وبوتات ومعدل طلبات وحظر جغرافي عند CloudFront أو موازن، وShield حماية DDoS قياسية تلقائية ومتقدمة بفريق استجابة وضمان كلفة هجوم. حافة محمية توقف هجوما قبل أصل، لكنها لا تصلح شيفرة ثغرة؛ دفاع بطبقات لا طبقة سحرية.",
      "GuardDuty كشف تهديدات ذكي يحلل سجلات CloudTrail وتدفق شبكة وDNS فينبه لتعدين عملات ومفاتيح مسربة واتصال بخوادم قيادة، وInspector يفحص خوادم وحاويات لثغرات معروفة، وSecurity Hub يجمع نتائج كل أدوات ومعايير امتثال كـCIS في درجة وضع أمني ومهام معالجة. كشف بلا معالجة منبه ضجيج؛ كل نتيجة مالك ومهلة.",
    ],
    explanationEn: [
      "KMS is managed encryption-key service: a master key never leaves the service, generating data keys that actually encrypt your data and are themselves encrypted by the master—envelope encryption combining local speed with central control. Key policy defines who uses/manages, automatic yearly rotation, and CloudTrail log of every key use exposing abuse.",
      "Secrets Manager is a vault for secrets—database passwords, API keys—encrypted with KMS, retrieved programmatically by IAM identity at runtime, never baked in code, and auto-rotated on schedule changing the database password and updating the vault without app downtime. An unrotated secret lives forever after silent leak; rotation makes a leaked one soon expire.",
      "WAF is a web application firewall with managed rules against injection, XSS, bots, request rate, and geo-blocking at CloudFront or balancer; Shield is automatic standard DDoS protection plus advanced with response team and attack-cost protection. A protected edge stops attacks before origin but does not fix vulnerable code; defense in depth, not a magic layer.",
      "GuardDuty is intelligent threat detection analyzing CloudTrail, network flow, and DNS logs, alerting on coin mining, leaked keys, and command-server contact; Inspector scans servers/containers for known vulnerabilities; Security Hub aggregates all tool findings and compliance standards like CIS into a security posture score and remediation tasks. Detection without remediation is noise alarm; every finding needs owner and deadline.",
    ],
    sections: [
      {
        title: {
          ar: "تشفير مغلف وسياسة مفتاح (Envelope Encryption)",
          en: "Envelope encryption and key policy",
        },
        paragraphs: {
          ar: [
            "تطبيق يطلب مفتاح بيانات من KMS فيشفر ملفا محليا بسرعة ويخزن مفتاح بيانات مشفرا بجانبه؛ فك يحتاج إذن KMS فتتحكم سياسة وسجل بكل فك. فصل مفاتيح بحسب بيئة وبيانات حساسة يحد نطاق انفجار اختراق أو حذف مفتاح كارثي يحتاج حماية حذف وموافقات.",
            "حذف مفتاح KMS يجعل بياناته غير قابلة فك للأبد؛ فترة انتظار وإنذار وموافقة متعددة قبل أي حذف.",
          ],
          en: [
            "An app requests a data key from KMS, encrypts a file locally at speed, stores the encrypted data key beside it; decryption needs KMS permission, so policy and logging control every decrypt. Separating keys by environment and sensitive data limits blast radius; catastrophic key deletion needs deletion protection and approvals.",
            "Deleting a KMS key makes its data undecryptable forever; waiting period, alarm, and multi-approval before any deletion.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws kms list-keys --query "Keys[].KeyId"\naws kms describe-key --key-id alias/sanad-prod-data \\\n  --query "KeyMetadata.{State:KeyState,Rotation:KeyRotationStatus}"',
          explanation: {
            ar: "عرض مفاتيح KMS وحالة تدوير مفتاح إنتاج.",
            en: "Show KMS keys and production key rotation status.",
          },
          expectedOutput: "Enabled, rotation on",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: حذف مفتاح فقدان بيانات نهائي",
            en: "Security: key deletion is final data loss",
          },
          body: {
            ar: "احم حذف مفاتيح بسياسات وإنذارات وفترة انتظار طويلة ومراجعة بشرية.",
            en: "Protect key deletion with policies, alarms, long waiting period, human review.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي أداة أمن لأي خطر؟ (Decision Guide)",
            en: "Decision: which security tool for which risk?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "KMS",
                "تشفير بيانات بمفاتيح متحكم ومدقق",
                "سياسة مفتاح خاطئة تقفل بيانات",
              ],
              cellsEn: [
                "KMS",
                "Encrypt data with controlled audited keys",
                "Wrong key policy locks data",
              ],
            },
            {
              cellsAr: [
                "Secrets Manager",
                "أسرار تدور تلقائيا وتسترجع بهوية",
                "كلفة سر وتدوير يحتاج اختبارا",
              ],
              cellsEn: [
                "Secrets Manager",
                "Auto-rotating secrets retrieved by identity",
                "Per-secret cost, rotation needs testing",
              ],
            },
            {
              cellsAr: [
                "WAF + Shield",
                "هجمات ويب وDDoS عند حافة",
                "لا يصلح شيفرة ثغرة خلفها",
              ],
              cellsEn: [
                "WAF + Shield",
                "Web attacks and DDoS at edge",
                "Does not fix vulnerable code behind it",
              ],
            },
            {
              cellsAr: [
                "GuardDuty + Security Hub",
                "كشف تهديد وتجميع وضع أمني",
                "نتائج بلا معالجة ضجيج منبه",
              ],
              cellsEn: [
                "GuardDuty + Security Hub",
                "Threat detection and posture aggregation",
                "Findings without remediation are alarm noise",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أسرار تدور تلقائيا (Auto-Rotating Secrets)",
          en: "Auto-rotating secrets",
        },
        paragraphs: {
          ar: [
            "كلمة مرور قاعدة في Secrets Manager تدور كل ثلاثين يوما: دالة تدوير تنشئ كلمة جديدة وتختبرها وتحدث قاعدة وخزنة، وتطبيق يسترجع أحدث نسخة عند اتصال. تسريب قديم ينتهي بتدوير تال، ولا مطور يعرف كلمة إنتاج أصلا.",
            "اختبر تدويرا في تطوير أولا؛ تدوير فاشل قد يقفل تطبيقا عن قاعدته.",
          ],
          en: [
            "A database password in Secrets Manager rotates every thirty days: a rotation function creates a new password, tests it, updates database and vault; the app retrieves the latest version on connect. An old leak expires at next rotation, and no developer ever knows the production password.",
            "Test rotation in dev first; failed rotation can lock an app out of its database.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws secretsmanager list-secrets \\\n  --query "SecretList[].{Name:Name,Rotation:RotationEnabled}"',
          explanation: {
            ar: "عرض أسرار وحالة تدويرها التلقائي.",
            en: "Show secrets and auto-rotation status.",
          },
          expectedOutput: "prod/db-password Rotation true",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لا يعرف بشر كلمة إنتاج",
            en: "Tip: no human knows the production password",
          },
          body: {
            ar: "خزنة وتدوير وهوية تطبيق تلغي معرفة بشرية وانتشار أسرار بمحادثات.",
            en: "Vault, rotation, and app identity eliminate human knowledge and secret spread in chats.",
          },
        },
      },
      {
        title: {
          ar: "كشف يتحول لمعالجة (Detection to Remediation)",
          en: "Detection becomes remediation",
        },
        paragraphs: {
          ar: [
            "GuardDuty ينبه لمفتاح يستخدم من بلد غريب، وSecurity Hub يجمعه مع حاوية عامة وثغرة حرجة في قائمة أولويات، وEventBridge يطلق استجابة آلية: عزل خادم، تعطيل مفتاح، إشعار مناوب. زمن كشف واستجابة مقاسان هدفا أمنيا لا عدد أدوات مشتراة.",
            "اضبط عتبات إنذار تمنع إرهاق تنبيهات؛ منبه يصرخ دائما منبه يتجاهل دائما.",
          ],
          en: [
            "GuardDuty alerts on a key used from a strange country; Security Hub aggregates it with a public bucket and critical vulnerability into a priority list; EventBridge triggers automated response: isolate server, disable key, notify on-call. Measured detection/response time is the security goal, not number of tools bought.",
            "Tune alarm thresholds preventing alert fatigue; an always-screaming alarm is always ignored.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws guardduty list-detectors --query "DetectorIds"\naws securityhub get-findings --max-results 5 \\\n  --query "Findings[].{Title:Title,Severity:Severity.Label}"',
          explanation: {
            ar: "عرض كاشف تهديدات وأحدث نتائج مركز أمن.",
            en: "Show threat detector and latest Security Hub findings.",
          },
          expectedOutput: "Detector active, findings listed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كشف بلا مالك ومهلة ضجيج",
            en: "Warning: detection without owner/deadline is noise",
          },
          body: {
            ar: "كل نتيجة أمنية مهمة بمالك ومهلة وتصعيد، وإلا تراكمت حتى حادث.",
            en: "Every security finding is a task with owner, deadline, escalation, or it accumulates until incident.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في شيفرة ومتغيرات مكشوفة",
          en: "Mistake: secrets in code and exposed variables",
        },
        body: {
          ar: "تسريب مستودع أو سجل يكشفها للأبد؛ خزنة وتدوير واسترجاع بهوية.",
          en: "Repository/log leak exposes them forever; vault, rotation, identity retrieval.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف مفتاح KMS بلا حماية",
          en: "Mistake: deleting KMS key without protection",
        },
        body: {
          ar: "بيانات مشفرة به تصبح ضجيجا نهائيا؛ فترة انتظار وموافقات وإنذار.",
          en: "Data encrypted with it becomes final noise; waiting period, approvals, alarm.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أدوات كشف بلا معالجة ومالك",
          en: "Mistake: detection tools without remediation/owner",
        },
        body: {
          ar: "نتائج تتراكم حتى حادث يثبت أنها كانت معروفة؛ مهام ومهلات وتصعيد.",
          en: "Findings accumulate until an incident proves they were known; tasks, deadlines, escalation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم حماية بيانات حساسة (Exercise: protect sensitive data)",
          en: "Exercise: design sensitive-data protection",
        },
        prompt: {
          ar: "بيانات عملاء مشفرة بأسرار مدورة ووصول مدقق وكشف تهديد: صمم مفاتيح وخزنة وسياسات وإنذارات.",
          en: "Customer data encrypted with rotating secrets, audited access, threat detection: design keys, vault, policies, alarms.",
        },
        requirements: {
          ar: ["فصل مفاتيح بيئة وحساسية.", "تدوير أسرار مجرب."],
          en: [
            "Separate keys by environment/sensitivity.",
            "Tested secret rotation.",
          ],
        },
        hint: {
          ar: "كل فك تشفير إذن مسجل وكل سر منتهي قريبا بتدوير.",
          en: "Every decrypt is a logged permission; every secret soon expires by rotation.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nKMS key per env/sensitivity, key policy least privilege, rotation on, deletion alarm\nSecrets Manager DB/API secrets, 30d rotation tested in dev\nGuardDuty + Security Hub findings -> owned tasks; WAF/Shield at edge\nCloudTrail alarm on key disable/delete and secret bulk read\nEOF",
          explanation: {
            ar: "تصميم حماية بيانات بتشفير وأسرار وكشف.",
            en: "Data protection design with encryption, secrets, detection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استجابة مفتاح مسرب (Exercise: leaked key response)",
          en: "Exercise: leaked key response",
        },
        prompt: {
          ar: "GuardDuty ينبه مفتاحا يستخدم من بلد غريب لتعدين: صمم احتواء وتحقيقا واستردادا ومنع تكرار بترتيب زمني.",
          en: "GuardDuty alerts a key used from a strange country for mining: design containment, investigation, recovery, prevention in time order.",
        },
        requirements: {
          ar: [
            "احتواء فوري قبل تحقيق مطول.",
            "منع تكرار بهوية مؤقتة وكشف أسرار.",
          ],
          en: [
            "Immediate containment before long investigation.",
            "Prevent recurrence with temporary identity and secret scanning.",
          ],
        },
        hint: {
          ar: "عطل مفتاحا أولا ثم حقق؛ تعدين جار يفوتر كل دقيقة.",
          en: "Disable the key first, then investigate; ongoing mining bills every minute.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nContain: deactivate key, isolate mining resources, snapshot evidence\nInvestigate: CloudTrail source/actions, scope of access, data touched\nRecover: rotate all related secrets, rebuild compromised resources\nPrevent: OIDC/roles only, secret scanning in CI, GuardDuty alarm to on-call\nEOF",
          explanation: {
            ar: "استجابة مفتاح مسرب باحتواء وتحقيق ومنع.",
            en: "Leaked-key response with containment, investigation, prevention.",
          },
        },
      },
    ],
    takeawaysAr: [
      "KMS تشفير مغلف بمفتاح لا يغادر خدمة وسياسة وسجل.",
      "أسرار تدور تلقائيا وتسترجع بهوية لا تخبز بشيفرة.",
      "WAF وShield حافة تحمي ولا تصلح شيفرة ثغرة.",
      "GuardDuty يكشف وSecurity Hub يجمع والمعالجة بمالك.",
      "حذف مفتاح فقدان بيانات؛ احمه بموافقات وإنذار.",
    ],
    takeawaysEn: [
      "KMS is envelope encryption with a key never leaving the service, policy and log.",
      "Secrets auto-rotate and retrieve by identity, never baked in code.",
      "WAF/Shield protect the edge; they do not fix vulnerable code.",
      "GuardDuty detects, Security Hub aggregates, remediation has owners.",
      "Key deletion is data loss; protect with approvals and alarms.",
    ],
    glossary: [
      {
        term: "تشفير مغلف (Envelope Encryption)",
        definition: {
          ar: "مفتاح بيانات يشفر محتوى ومفتاح رئيسي يشفر مفتاح بيانات.",
          en: "Data key encrypts content; master key encrypts the data key.",
        },
      },
      {
        term: "سياسة مفتاح (Key Policy)",
        definition: {
          ar: "تحدد من يستخدم ويدير مفتاح KMS وشروط ذلك.",
          en: "Defines who uses/manages a KMS key and under what conditions.",
        },
      },
      {
        term: "تدوير سر (Secret Rotation)",
        definition: {
          ar: "تغيير كلمة مرور أو مفتاح دوريا تلقائيا بلا توقف.",
          en: "Periodically auto-changing a password/key without downtime.",
        },
      },
      {
        term: "كشف تهديدات (GuardDuty)",
        definition: {
          ar: "تحليل سجلات لتنبيه سلوك خبيث ومفاتيح مسربة وتعدين.",
          en: "Log analysis alerting malicious behavior, leaked keys, mining.",
        },
      },
      {
        term: "مركز أمن (Security Hub)",
        definition: {
          ar: "تجميع نتائج أمن ومعايير امتثال في وضع قابل معالجة.",
          en: "Aggregating security findings/compliance into actionable posture.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: security posture inspection\naws kms list-keys\naws secretsmanager list-secrets --query "SecretList[].Name"\naws guardduty list-detectors',
    quiz: [
      {
        questionAr:
          "ملف مشفر بمفتاح بيانات ومفتاح بيانات مشفر بمفتاح KMS رئيسي. النمط؟",
        questionEn:
          "A file encrypted by a data key, data key encrypted by a KMS master key. Pattern?",
        optionsAr: [
          "تشفير بلا مفتاح",
          "ضغط ملف فقط",
          "تشفير مغلف يجمع سرعة محلية وتحكم مركزي وسجل فك",
          "نسخ احتياطي",
        ],
        optionsEn: [
          "Encryption without a key",
          "File compression only",
          "Envelope encryption combining local speed, central control, decrypt logging",
          "Backup",
        ],
        answer: 2,
        explanationAr: "مفتاح بيانات للمحتوى ورئيسي لمفتاح بيانات هو التغليف.",
        explanationEn: "Data key for content, master for data key is envelope.",
      },
      {
        questionAr:
          "كلمة مرور قاعدة يعرفها كل مطورين ولا تغير منذ سنوات. إصلاح؟",
        questionEn:
          "Database password known by all developers, unchanged for years. Fix?",
        optionsAr: [
          "كلمة أطول يعرفها الجميع",
          "إرسالها بمحادثة مشفرة",
          "تغيير سنوي يدويا بلا اختبار",
          "Secrets Manager بتدوير تلقائي واسترجاع بهوية تطبيق فقط",
        ],
        optionsEn: [
          "Longer password everyone knows",
          "Send it in encrypted chat",
          "Manual yearly change untested",
          "Secrets Manager with auto-rotation, retrieved only by app identity",
        ],
        answer: 3,
        explanationAr: "خزنة وتدوير تلغي معرفة بشرية وعمر سر طويلا.",
        explanationEn:
          "Vault and rotation eliminate human knowledge and long secret life.",
      },
      {
        questionAr:
          "GuardDuty ينبه تعدين عملات بمفتاح مسرب جار الآن. أول إجراء؟",
        questionEn:
          "GuardDuty alerts ongoing coin mining with a leaked key now. First action?",
        optionsAr: [
          "احتواء فوري بتعطيل مفتاح وعزل موارد تعدين ثم تحقيق",
          "اجتماع أسبوع قادم",
          "مراقبة تعدين شهرا",
          "حذف سجلات",
        ],
        optionsEn: [
          "Immediate containment disabling key and isolating mining resources, then investigate",
          "Meeting next week",
          "Watch mining for a month",
          "Delete logs",
        ],
        answer: 0,
        explanationAr: "احتواء يوقف نزيف كلفة وضرر قبل تحقيق مطول.",
        explanationEn:
          "Containment stops cost/damage bleeding before long investigation.",
      },
      {
        questionAr: "نتائج Security Hub تتراكم بلا مالك حتى حادث. خلل عملية؟",
        questionEn:
          "Security Hub findings accumulate ownerless until an incident. Process flaw?",
        optionsAr: [
          "أدوات كشف كثيرة جدا دائما",
          "كشف بلا مهام معالجة ومهلات وتصعيد ضجيج لا أمن",
          "درجة وضع أمني مرتفعة",
          "سجلات كثيرة",
        ],
        optionsEn: [
          "Always too many detection tools",
          "Detection without remediation tasks, deadlines, escalation is noise, not security",
          "High posture score",
          "Too many logs",
        ],
        answer: 1,
        explanationAr: "قيمة كشف في معالجة موقوتة بمالك مسؤول.",
        explanationEn:
          "Detection value is timely remediation by an accountable owner.",
      },
    ],
  },
  {
    slug: "cloudwatch-cloudtrail-observability",
    titleAr:
      "مراقبة وتدقيق: CloudWatch وCloudTrail وX-Ray وConfig (Observability & Audit)",
    titleEn:
      "Observability and audit: CloudWatch, CloudTrail, X-Ray, and Config",
    summaryAr:
      "رؤية نظامك وتشخيصه وتدقيقه: مقاييس وسجلات وإنذارات CloudWatch ولوحات، وسجل تدقيق CloudTrail لكل نداء API، وتتبع موزع X-Ray عبر خدمات، وقواعد Config لامتثال تهيئة وانحراف، وأهداف مستوى خدمة SLO وميزانية خطأ، حتى تكتشف عطلا قبل عميل وتجيب من فعل ماذا ومتى.",
    summaryEn:
      "Seeing, diagnosing, and auditing your system: CloudWatch metrics, logs, alarms, and dashboards; CloudTrail audit log of every API call; X-Ray distributed tracing across services; Config rules for configuration compliance and drift; and SLOs/error budgets—detecting failure before customers and answering who did what, when.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
    prerequisitesAr: [
      "إتمام دروس تطبيق وموازنة وقاعدة بيانات.",
      "فهم سجلات ومقاييس وHTTP أخطاء أساسيا.",
    ],
    prerequisitesEn: [
      "Completed app, balancing, database lessons.",
      "Basic logs, metrics, HTTP errors understanding.",
    ],
    objectivesAr: [
      "تمييز مقاييس وسجلات وتتبعات كأعمدة مراقبة ثلاث.",
      "بناء إنذارات قابلة تصرف بلوحات وهدف مستوى خدمة.",
      "تدقيق نداءات API بـCloudTrail وتحقيق حادث.",
      "تتبع طلب موزع بـX-Ray لتحديد عنق زجاجة خدمة.",
      "فرض امتثال تهيئة بقواعد Config ومعالجة آلية.",
    ],
    objectivesEn: [
      "Distinguish metrics, logs, traces as three observability pillars.",
      "Build actionable alarms with dashboards and SLOs.",
      "Audit API calls with CloudTrail and investigate an incident.",
      "Trace a distributed request with X-Ray to find a service bottleneck.",
      "Enforce configuration compliance with Config rules and auto-remediation.",
    ],
    explanationAr: [
      "مراقبة (Observability) قدرة فهم داخل نظام من مخرجاته بثلاثة أعمدة: مقاييس (Metrics) أرقام زمنية كمعالج وأخطاء وزمن استجابة، وسجلات (Logs) أحداث نصية منظمة بسياق طلب، وتتبعات (Traces) رحلة طلب عبر خدمات بزمن كل خطوة. مقياس ينبه أن مشكلة، وسجل وتتبع يفسران أين ولماذا.",
      "CloudWatch يجمع مقاييس وسجلات AWS وتطبيقك، وإنذارات (Alarms) عند تجاوز عتبة تطلق إشعارا أو توسعا أو تراجع نشر، ولوحات (Dashboards) تعرض صحة نظام بصفحة واحدة. إنذار جيد قابل تصرف بمالك وإجراء، وعتبة مبنية على أثر مستخدم كأخطاء 5xx وزمن p99 لا معالج وحده.",
      "CloudTrail سجل تدقيق كل نداء API في حسابك: من بهوية ما فعل ماذا على أي مورد متى ومن أي عنوان، يخزن بحاوية محمية متعددة مناطق وحساب سجلات منفصل. تحقيق حادث يبدأ منه، وإنذار على أفعال خطرة كإيقاف تسجيل أو فتح منفذ أو حذف مفتاح يكشف هجوما مبكرا. بدونه أعمى عن فاعل.",
      "X-Ray تتبع موزع يرسم خريطة خدمات وزمن كل قفزة طلب فيكشف قاعدة بطيئة خلف API سريع. Config يسجل تاريخ تهيئة موارد ويقيم قواعد امتثال — حاويات مشفرة، منافذ مغلقة، وسوم موجودة — وينبه انحرافا أو يعالجه آليا. هدف مستوى خدمة (SLO) كتوافر 99.9% وميزانية خطأ (Error Budget) تحكم سرعة إصدار بموثوقية مقاسة.",
    ],
    explanationEn: [
      "Observability is understanding a system from its outputs via three pillars: metrics are time-series numbers like CPU, errors, latency; logs are structured text events with request context; traces are a request journey across services with each step's time. A metric alerts that there is a problem; logs and traces explain where and why.",
      "CloudWatch collects AWS and app metrics/logs; alarms on threshold breach trigger notification, scaling, or deployment rollback; dashboards show system health on one page. A good alarm is actionable with owner and procedure, threshold based on user impact like 5xx errors and p99 latency, not CPU alone.",
      "CloudTrail audits every API call in your account: who with what identity did what on which resource, when, from which address, stored in a protected bucket across Regions in a separate log account. Incident investigation starts there; alarms on dangerous actions like disabling logging, opening ports, or deleting keys reveal attacks early. Without it you are blind to the actor.",
      "X-Ray distributed tracing maps services and each request hop's time, revealing a slow database behind a fast API. Config records resource configuration history and evaluates compliance rules—buckets encrypted, ports closed, tags present—alerting drift or auto-remediating. An SLO like 99.9% availability and an error budget govern release speed by measured reliability.",
    ],
    sections: [
      {
        title: {
          ar: "إنذارات على أثر مستخدم (User-Impact Alarms)",
          en: "Alarms on user impact",
        },
        paragraphs: {
          ar: [
            "إنذار معالج 80% قد لا يهم مستخدما، وأخطاء 5xx فوق 1% وزمن p99 فوق ثانيتين يعنيان ألما حقيقيا. ابن إنذارات بطبقات: أثر مستخدم عاجل مناوب، وتدهور مبكر مهمة فريق، وسعة مستقبلية تخطيط. كل إنذار رابط دليل تشغيل (Runbook) بخطوات فحص وإصلاح.",
            "إنذار بلا إجراء معروف احذفه أو حسنه؛ ضجيج إنذارات يقتل استجابة حقيقية.",
          ],
          en: [
            "CPU 80% alarm may not matter to users; 5xx errors above 1% and p99 latency above two seconds mean real pain. Layer alarms: user impact pages on-call, early degradation is a team task, future capacity is planning. Every alarm links a runbook with check/fix steps.",
            "Delete or improve an alarm with no known action; alarm noise kills real response.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws cloudwatch describe-alarms --state-value ALARM \\\n  --query "MetricAlarms[].{Name:AlarmName,Metric:MetricName,State:StateValue}"',
          explanation: {
            ar: "عرض إنذارات في حالة إطلاق حاليا.",
            en: "Show alarms currently firing.",
          },
          expectedOutput: "[]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سجلات منظمة بمعرف طلب",
            en: "Tip: structured logs with request ID",
          },
          body: {
            ar: "سجل JSON بمعرف طلب ومستخدم وخدمة يجعل بحث حادث دقائق لا ساعات.",
            en: "JSON logs with request/user/service IDs make incident search minutes, not hours.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي إشارة لأي سؤال؟ (Decision Guide)",
            en: "Decision: which signal for which question?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "مقاييس CloudWatch",
                "هل نظام سليم ومتى تدهور؟",
                "لا تفسر سبب جذري وحدها",
              ],
              cellsEn: [
                "CloudWatch metrics",
                "Is system healthy, when did it degrade?",
                "Do not explain root cause alone",
              ],
            },
            {
              cellsAr: [
                "سجلات منظمة",
                "ماذا حدث لطلب أو خطأ محدد؟",
                "حجم وكلفة احتفاظ يحتاج ضبطا",
              ],
              cellsEn: [
                "Structured logs",
                "What happened to a specific request/error?",
                "Volume/retention cost needs tuning",
              ],
            },
            {
              cellsAr: [
                "تتبع X-Ray",
                "أي خدمة أبطأت طلبا موزعا؟",
                "عينات تتبع قد تفوت نادرا",
              ],
              cellsEn: [
                "X-Ray tracing",
                "Which service slowed a distributed request?",
                "Trace sampling may miss rare cases",
              ],
            },
            {
              cellsAr: [
                "CloudTrail وConfig",
                "من فعل ماذا وهل تهيئة ممتثلة؟",
                "لا يقيسان أداء تطبيق مباشرة",
              ],
              cellsEn: [
                "CloudTrail and Config",
                "Who did what, is config compliant?",
                "Do not directly measure app performance",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تحقيق حادث بـCloudTrail (Incident Investigation)",
          en: "Incident investigation with CloudTrail",
        },
        paragraphs: {
          ar: [
            "حاوية أصبحت عامة فجرا: CloudTrail يجيب أي هوية غيرت سياسة ومتى ومن أي عنوان وبأي أداة، وإن كانت سرقة مفتاح أو خطأ موظف أو أتمتة. سجلات بحساب منفصل محمي لا يستطيع مهاجم حساب إنتاج محو أثره.",
            "فعل CloudTrail لكل مناطق وحسابات منظميا من يوم أول؛ حادث بلا سجل تحقيق تخمين.",
          ],
          en: [
            "A bucket became public at dawn: CloudTrail answers which identity changed policy, when, from which address, with what tool—stolen key, employee error, or automation. Logs in a separate protected account mean a production attacker cannot erase their trace.",
            "Enable CloudTrail for all Regions/accounts organizationally from day one; an incident without logs is guesswork.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws cloudtrail lookup-events \\\n  --lookup-attributes AttributeKey=EventName,AttributeValue=PutBucketPolicy \\\n  --max-results 5 --query "Events[].{Time:EventTime,User:Username,Event:EventName}"',
          explanation: {
            ar: "بحث أحداث تغيير سياسة حاوية في سجل تدقيق.",
            en: "Search bucket-policy change events in audit log.",
          },
          expectedOutput: "PutBucketPolicy by deploy-role",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سجلات تدقيق بحساب منفصل",
            en: "Security: audit logs in a separate account",
          },
          body: {
            ar: "مهاجم إنتاج لا يجب أن يملك محو دليل هجومه.",
            en: "A production attacker must not own erasing evidence of their attack.",
          },
        },
      },
      {
        title: {
          ar: "امتثال تهيئة مستمر بـConfig (Continuous Compliance)",
          en: "Continuous configuration compliance",
        },
        paragraphs: {
          ar: [
            "قواعد Config تقيم كل مورد باستمرار: حاوية بلا تشفير، خادم بمنفذ مفتوح، قاعدة بلا نسخ، مورد بلا وسم مالك، فتظهر نتائج عدم امتثال بمالك ومعالجة آلية أحيانا كإغلاق منفذ أو تفعيل تشفير. امتثال حالة مستمرة لا تدقيق سنوي مفاجئ.",
            "ابدأ بقواعد قليلة عالية قيمة وعالج نتائجها قبل إضافة مئة قاعدة ضجيج.",
          ],
          en: [
            "Config rules continuously evaluate every resource: unencrypted bucket, server with open port, database without backups, resource without owner tag—showing noncompliance findings with owners and sometimes auto-remediation like closing a port or enabling encryption. Compliance is a continuous state, not a surprise annual audit.",
            "Start with few high-value rules and remediate findings before adding a hundred noisy rules.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws configservice describe-compliance-by-config-rule \\\n  --query "ComplianceByConfigRules[].{Rule:ConfigRuleName,Compliance:Compliance.ComplianceType}"',
          explanation: {
            ar: "عرض امتثال قواعد تهيئة Config.",
            en: "Show Config rule compliance.",
          },
          expectedOutput: "encrypted-volumes COMPLIANT",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مقياس ينبه وتتبع يفسر",
            en: "Note: metric alerts, trace explains",
          },
          body: {
            ar: "لا تحقق بإنذار وحده؛ سجل وتتبع يحددان خدمة وسبب جذري.",
            en: "Do not investigate by alarm alone; logs/traces pinpoint service and root cause.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنذارات ضجيج بلا إجراء ومالك",
          en: "Mistake: noisy alarms without action/owner",
        },
        body: {
          ar: "مناوب يتجاهل كل شيء فيفوت حادثا حقيقيا؛ إنذار قابل تصرف أو حذف.",
          en: "On-call ignores everything and misses a real incident; actionable alarm or delete.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CloudTrail غير مفعل أو سجلاته بحساب إنتاج",
          en: "Mistake: CloudTrail off or logs in production account",
        },
        body: {
          ar: "حادث بلا فاعل ومهاجم يمحو أثره؛ تفعيل منظمي وحساب سجلات منفصل.",
          en: "Incident without actor; attacker erases trace; org-wide enablement, separate log account.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات نص حر بلا معرف طلب",
          en: "Mistake: free-text logs without request ID",
        },
        body: {
          ar: "بحث حادث ساعات بين خدمات؛ JSON منظم بمعرف يربط رحلة طلب.",
          en: "Incident search takes hours across services; structured JSON with ID links request journey.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم مراقبة API إنتاجي (Exercise: production API observability)",
          en: "Exercise: design production API observability",
        },
        prompt: {
          ar: "مقاييس وإنذارات أثر مستخدم وسجلات منظمة وتتبع ولوحة ودليل تشغيل لإنذار أخطاء: صمم كل طبقة.",
          en: "User-impact metrics/alarms, structured logs, tracing, dashboard, and runbook for an error alarm: design every layer.",
        },
        requirements: {
          ar: ["إنذار أخطاء وزمن بمالك وإجراء.", "معرف طلب يربط سجل وتتبع."],
          en: [
            "Error/latency alarm with owner/action.",
            "Request ID linking log and trace.",
          ],
        },
        hint: {
          ar: "انبه بألم مستخدم وفسّر بسجل وتتبع.",
          en: "Alert on user pain; explain with log and trace.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nMetrics: 5xx rate, p99 latency, saturation; alarms page on-call with runbook link\nLogs: JSON request_id/user/service; X-Ray tracing sampled + errors always\nDashboard: SLO 99.9%, error budget burn, deploy markers\nEOF",
          explanation: {
            ar: "مراقبة API بإنذار أثر وتفسير سريع.",
            en: "API observability with impact alarm and fast explanation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حقق تغييرا خطيرا (Exercise: investigate dangerous change)",
          en: "Exercise: investigate a dangerous change",
        },
        prompt: {
          ar: "منفذ SSH فتح فجرا في إنتاج: صمم تحقيق CloudTrail واحتواء وامتثال Config ومنع تكرار.",
          en: "SSH port opened at dawn in production: design CloudTrail investigation, containment, Config compliance, recurrence prevention.",
        },
        requirements: {
          ar: [
            "فاعل ووقت ومصدر من سجل تدقيق.",
            "قاعدة امتثال تمنع أو تعالج تكرارا.",
          ],
          en: [
            "Actor/time/source from audit log.",
            "Compliance rule preventing/remediating recurrence.",
          ],
        },
        hint: {
          ar: "احتوِ خطرا وحقق بفاعل ثم امنع بتهيئة وصلاحية.",
          en: "Contain danger, investigate actor, then prevent via config and permission.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nContain: close port, check access logs for exploitation\nInvestigate: CloudTrail AuthorizeSecurityGroupIngress actor/source/tool\nPrevent: Config rule restricted-ssh + auto-remediate, SCP/IAM deny manual SG change in prod\nEOF",
          explanation: {
            ar: "تحقيق تغيير خطير باحتواء ومنع تكرار.",
            en: "Dangerous-change investigation with containment and prevention.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مقاييس تنبه وسجلات وتتبعات تفسران سببا.",
      "إنذار أثر مستخدم بمالك ودليل تشغيل أو احذفه.",
      "CloudTrail يجيب من فعل ماذا ومتى وأين.",
      "X-Ray يكشف خدمة بطيئة خلف طلب موزع.",
      "Config امتثال تهيئة مستمر لا تدقيق سنوي.",
    ],
    takeawaysEn: [
      "Metrics alert; logs and traces explain cause.",
      "User-impact alarm with owner/runbook, or delete it.",
      "CloudTrail answers who did what, when, where.",
      "X-Ray reveals the slow service behind a distributed request.",
      "Config is continuous configuration compliance, not annual audit.",
    ],
    glossary: [
      {
        term: "مقياس (Metric)",
        definition: {
          ar: "رقم زمني يقيس صحة أو أداء نظام كأخطاء وزمن.",
          en: "Time-series number measuring system health/performance like errors/latency.",
        },
      },
      {
        term: "سجل تدقيق (CloudTrail)",
        definition: {
          ar: "تسجيل كل نداء API بهوية وفعل ومورد ووقت ومصدر.",
          en: "Recording every API call with identity, action, resource, time, source.",
        },
      },
      {
        term: "تتبع موزع (Distributed Tracing)",
        definition: {
          ar: "رحلة طلب عبر خدمات بزمن كل خطوة لتحديد بطء.",
          en: "Request journey across services with each step's time to pinpoint slowness.",
        },
      },
      {
        term: "هدف مستوى خدمة (SLO)",
        definition: {
          ar: "هدف موثوقية مقاس كتوافر أو زمن استجابة لفترة.",
          en: "Measured reliability target like availability or latency over a period.",
        },
      },
      {
        term: "ميزانية خطأ (Error Budget)",
        definition: {
          ar: "هامش فشل مسموح قبل إبطاء إصدارات لحماية موثوقية.",
          en: "Allowed failure margin before slowing releases to protect reliability.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# AWS CLI: observability inspection\naws cloudwatch describe-alarms --state-value ALARM\naws cloudtrail lookup-events --max-results 5",
    quiz: [
      {
        questionAr: "أخطاء API ارتفعت فجأة بعد نشر. أول إشارات تشخيص مرتبة؟",
        questionEn:
          "API errors suddenly rose after deployment. First diagnostic signals in order?",
        optionsAr: [
          "تخمين خادم أكبر",
          "حذف سجلات",
          "انتظار شكاوى",
          "مقياس أخطاء ينبه، سجلات منظمة بمعرف طلب وتتبع يحددان خدمة وسبب",
        ],
        optionsEn: [
          "Guess a bigger server",
          "Delete logs",
          "Wait for complaints",
          "Error metric alerts; structured logs with request ID and trace pinpoint service/cause",
        ],
        answer: 3,
        explanationAr: "مقياس يكشف وسجل وتتبع يفسران.",
        explanationEn: "Metric reveals; log and trace explain.",
      },
      {
        questionAr: "من فتح منفذ SSH في إنتاج فجرا؟ مصدر إجابة موثوق؟",
        questionEn:
          "Who opened SSH port in production at dawn? Reliable answer source?",
        optionsAr: [
          "CloudTrail بهوية وفعل ومورد ووقت وعنوان مصدر",
          "ذاكرة فريق",
          "مقياس معالج",
          "اسم خادم",
        ],
        optionsEn: [
          "CloudTrail with identity, action, resource, time, source address",
          "Team memory",
          "CPU metric",
          "Server name",
        ],
        answer: 0,
        explanationAr: "سجل تدقيق API مصمم لسؤال من فعل ماذا.",
        explanationEn: "API audit log is designed for who-did-what.",
      },
      {
        questionAr:
          "طلب موزع بطيء وكل خدمة تدعي سلامتها. أداة تحديد عنق زجاجة؟",
        questionEn:
          "Distributed request is slow; every service claims health. Bottleneck tool?",
        optionsAr: [
          "فاتورة شهرية",
          "تتبع X-Ray بزمن كل قفزة خدمة في رحلة طلب",
          "وسوم موارد",
          "شهادة TLS",
        ],
        optionsEn: [
          "Monthly bill",
          "X-Ray tracing with each service hop's time in request journey",
          "Resource tags",
          "TLS certificate",
        ],
        answer: 1,
        explanationAr: "تتبع يرسم رحلة طلب ويقيس كل خطوة.",
        explanationEn: "Tracing maps request journey and measures each step.",
      },
      {
        questionAr:
          "حاويات غير مشفرة تظهر باستمرار رغم سياسة فريق. آلية مستمرة؟",
        questionEn:
          "Unencrypted buckets keep appearing despite team policy. Continuous mechanism?",
        optionsAr: [
          "تذكير سنوي",
          "اجتماع بلا متابعة",
          "قاعدة Config تقيم وتبلغ أو تعالج آليا كل مورد مخالف",
          "إخفاء حاويات",
        ],
        optionsEn: [
          "Yearly reminder",
          "Meeting without follow-up",
          "Config rule evaluating and reporting/auto-remediating every noncompliant resource",
          "Hide buckets",
        ],
        answer: 2,
        explanationAr: "امتثال مستمر آلي يتفوق على نية بشرية متقطعة.",
        explanationEn:
          "Continuous automated compliance beats intermittent human intention.",
      },
    ],
  },
  {
    slug: "reliability-backup-disaster-recovery",
    titleAr:
      "موثوقية ونسخ احتياطي واسترداد كوارث (Reliability, Backup & Disaster Recovery)",
    titleEn: "Reliability, backup, and disaster recovery",
    summaryAr:
      "تصميم ينجو من أعطال: توافر متعدد مناطق، ونسخ احتياطي مركزي AWS Backup بقبو معزول، وهدفا زمن ونقطة استرداد RTO/RPO، واستراتيجيات استرداد كوارث من نسخ احتياطي لنشط/نشط متعدد مناطق، واختبار فوضى وتمارين استرداد، وتدهور رشيق وحدود معدل، حتى يكون فشل مكون حدثا عاديا لا نهاية خدمة.",
    summaryEn:
      "Design that survives failures: multi-AZ availability, central AWS Backup with isolated vault, RTO/RPO objectives, disaster-recovery strategies from backup-restore to active/active multi-Region, chaos testing and recovery drills, graceful degradation and rate limits—so component failure is routine, not service end.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html",
    prerequisitesAr: [
      "إتمام دروس موازنة وتوسع وقواعد ونسخ تخزين.",
      "فهم مناطق توافر ومناطق عالمية.",
    ],
    prerequisitesEn: [
      "Completed balancing, scaling, database, storage backup lessons.",
      "Understanding AZs and Regions.",
    ],
    objectivesAr: [
      "تعريف RTO وRPO وربطهما بكلفة استراتيجية استرداد.",
      "مقارنة استراتيجيات استرداد من نسخ لنشط/نشط.",
      "بناء نسخ مركزي معزول مجرب استرداد بـAWS Backup.",
      "تصميم تدهور رشيق وحدود تحمي خدمة عند جزئي فشل.",
      "تنفيذ تمرين استرداد وفوضى مضبوطة بقياس نتائج.",
    ],
    objectivesEn: [
      "Define RTO/RPO and tie them to recovery strategy cost.",
      "Compare recovery strategies from backup to active/active.",
      "Build isolated central backup with tested restore via AWS Backup.",
      "Design graceful degradation and limits protecting service under partial failure.",
      "Run recovery drill and controlled chaos with measured results.",
    ],
    explanationAr: [
      "موثوقية (Reliability) قدرة نظام على أداء وظيفته عند أعطال متوقعة: خادم يموت، منطقة توافر تسقط، تبعية تبطأ، ذروة تضرب. تصميم موثوق يفترض فشل كل مكون ويعوضه تلقائيا — أسطول متعدد مناطق، قاعدة Multi-AZ، طابور يمتص، كاش يخفف — بدل أمل ألا يفشل شيء. فشل مكون حدث عادي مختبر لا مفاجأة.",
      "هدفا استرداد يحكمان قرارا: زمن استرداد RTO أقصى توقف مقبول، ونقطة استرداد RPO أقصى فقد بيانات مقبول زمنيا. RTO ساعة وRPO خمس دقائق يعني نسخا متكررا وبنية احتياطية دافئة، وRTO يوم وRPO يوم يعني نسخا يوميا واستردادا باردا رخيصا. أرقام بلا كلفة أمنيات؛ كل دقيقة تحسين تشترى ببنية ونسخ وتشغيل.",
      "استراتيجيات استرداد كوارث طيف كلفة وسرعة: نسخ واسترداد (Backup & Restore) أرخص وأبطأ، وإضاءة تجريبية (Pilot Light) نواة بيانات حية وبنية تطلق عند كارثة، واحتياطي دافئ (Warm Standby) نسخة مصغرة عاملة تتوسع، ونشط/نشط متعدد مناطق (Active/Active) حركة بمناطق معا بأسرع استرداد وأعلى تعقيد وكلفة واتساق بيانات.",
      "نسخ احتياطي مركزي AWS Backup بسياسات وقبو (Vault) بحساب ومنطقة معزولين وقفل امتثال يمنع حذفا حتى من مدير، ونسخ عبر مناطق. تدهور رشيق (Graceful Degradation) يقدم وظيفة أساسية عند فشل ثانوية — متجر يبيع بلا توصيات — وحدود معدل وقواطع دائرة (Circuit Breakers) تمنع فشل تبعية من إسقاط كل شيء بانتظار متراكم.",
    ],
    explanationEn: [
      "Reliability is a system's ability to perform under expected failures: server dies, AZ falls, dependency slows, peak hits. Reliable design assumes every component fails and auto-compensates—multi-AZ fleet, Multi-AZ database, absorbing queue, relieving cache—instead of hoping nothing fails. Component failure is a tested routine event, not a surprise.",
      "Two recovery objectives govern decisions: RTO is maximum acceptable downtime; RPO is maximum acceptable data loss in time. RTO one hour/RPO five minutes means frequent replication and warm standby infrastructure; RTO a day/RPO a day means daily backup and cheap cold restore. Numbers without cost are wishes; every minute of improvement is bought with infrastructure, replication, and operations.",
      "Disaster-recovery strategies form a cost/speed spectrum: backup & restore cheapest/slowest; pilot light with live data core and infrastructure launched on disaster; warm standby a scaled-down working copy that expands; active/active multi-Region serving traffic together with fastest recovery and highest complexity, cost, and data-consistency challenge.",
      "Central AWS Backup with policies and a vault in isolated account/Region, compliance lock preventing deletion even by admin, and cross-Region copies. Graceful degradation serves core function when secondary fails—a store sells without recommendations—and rate limits/circuit breakers prevent a dependency failure from dropping everything via accumulated waiting.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار استراتيجية بحسب RTO/RPO (Strategy by Objectives)",
          en: "Strategy by RTO/RPO objectives",
        },
        paragraphs: {
          ar: [
            "مدونة شخصية تقبل توقف يوم وفقد يوم بنسخ رخيص، ومتجر دفع يخسر مالا كل دقيقة يحتاج احتياطيا دافئا أو نشطا متعدد مناطق ونسخ بيانات شبه لحظي. قرار استرداد قرار عمل بكلفة توقف مقاسة، لا تفضيل مهندس لأقصى تقنية.",
            "وثق RTO/RPO موقعة من عمل واختبر تحقيقها؛ هدف غير مختبر ادعاء تسويقي.",
          ],
          en: [
            "A personal blog accepts a day downtime/loss with cheap backup; a payment store losing money every minute needs warm standby or active multi-Region with near-real-time data replication. Recovery decision is a business decision with measured downtime cost, not an engineer preference for maximum technology.",
            "Document business-signed RTO/RPO and test achieving them; an untested target is a marketing claim.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws backup list-backup-vaults \\\n  --query "BackupVaultList[].{Name:BackupVaultName,Locked:Locked}"',
          explanation: {
            ar: "عرض أقبية نسخ احتياطي وحالة قفلها.",
            en: "Show backup vaults and lock status.",
          },
          expectedOutput: "prod-vault Locked true",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كلفة توقف تقرر استراتيجية",
            en: "Tip: downtime cost decides strategy",
          },
          body: {
            ar: "احسب خسارة ساعة توقف وفقد بيانات قبل شراء نشط/نشط أو الاكتفاء بنسخ.",
            en: "Calculate an hour's downtime/data-loss cost before buying active/active or settling for backup.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي استراتيجية استرداد لهدفك؟ (Decision Guide)",
            en: "Decision: which recovery strategy for your objective?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "نسخ واسترداد",
                "RTO/RPO ساعات ليوم وكلفة دنيا",
                "استرداد بطيء وخطوات كثيرة",
              ],
              cellsEn: [
                "Backup & restore",
                "RTO/RPO hours-to-day, minimum cost",
                "Slow recovery, many steps",
              ],
            },
            {
              cellsAr: [
                "إضاءة تجريبية Pilot Light",
                "بيانات حية وبنية تطلق عند كارثة",
                "إطلاق وتوسع يحتاج تمرينا",
              ],
              cellsEn: [
                "Pilot light",
                "Live data, infrastructure launches on disaster",
                "Launch/scale needs drilling",
              ],
            },
            {
              cellsAr: [
                "احتياطي دافئ Warm Standby",
                "نسخة مصغرة عاملة تتوسع سريعا",
                "كلفة تشغيل دائمة جزئية",
              ],
              cellsEn: [
                "Warm standby",
                "Scaled-down working copy expands fast",
                "Partial permanent running cost",
              ],
            },
            {
              cellsAr: [
                "نشط/نشط متعدد مناطق",
                "استرداد شبه فوري وحركة عالمية",
                "أعلى تعقيد اتساق بيانات وكلفة",
              ],
              cellsEn: [
                "Active/active multi-Region",
                "Near-instant recovery, global traffic",
                "Highest data-consistency complexity and cost",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تمرين استرداد يثبت خطة (Recovery Drill Proves Plan)",
          en: "Recovery drill proves the plan",
        },
        paragraphs: {
          ar: [
            "تمرين ربع سنوي يسترد نسخا لبيئة معزولة ويشغل تطبيقا ويتحقق بيانات ويقيس زمنا فعليا ضد RTO، ويسجل فجوات مهام بمالكين. خطة استرداد لم تُتمرن وثيقة أمل؛ أول تمرين يكشف أسرارا مفقودة وصلاحيات وخطوات منسية بأمان.",
            "تمرن بساعة توقيت ومراقب مستقل؛ زمن حقيقي لا تقدير متفائل.",
          ],
          en: [
            "A quarterly drill restores backups to an isolated environment, runs the app, verifies data, measures actual time against RTO, and records gaps as owned tasks. An undrilled recovery plan is a hope document; the first drill safely reveals missing secrets, permissions, and forgotten steps.",
            "Drill with a stopwatch and independent observer; real time, not optimistic estimate.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws backup list-recovery-points-by-backup-vault \\\n  --backup-vault-name prod-vault --max-results 5 \\\n  --query "RecoveryPoints[].{Resource:ResourceArn,Created:CreationDate}"',
          explanation: {
            ar: "عرض أحدث نقاط استرداد في قبو نسخ.",
            en: "Show latest recovery points in backup vault.",
          },
          expectedOutput: "Recovery points listed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسخ بلا استرداد مجرب",
            en: "Warning: backup without tested restore",
          },
          body: {
            ar: "فساد نسخة يكتشف يوم كارثة إن لم تسترد دوريا بتحقق بيانات.",
            en: "Backup corruption is discovered on disaster day if not periodically restored with data verification.",
          },
        },
      },
      {
        title: {
          ar: "فوضى مضبوطة وتدهور رشيق (Chaos & Graceful Degradation)",
          en: "Controlled chaos and graceful degradation",
        },
        paragraphs: {
          ar: [
            "هندسة فوضى (Chaos Engineering) حقن فشل مضبوط — إيقاف خادم، تأخير تبعية، إسقاط منطقة في تمرين — بفرضية ومراقبة وإيقاف فوري، لتكتشف ضعفا بموعدك لا بموعد كارثة. تدهور رشيق يبقي أساسيا عاملا: توصيات تسقط فيبيع متجر، وبحث يبطأ فيقدم كتالوجا مخزنا.",
            "ابدأ فوضى صغيرة ببيئة تطوير وفرضية واضحة؛ فوضى بلا فرضية تخريب لا علم.",
          ],
          en: [
            "Chaos engineering injects controlled failure—stop a server, delay a dependency, drop an AZ in a drill—with hypothesis, monitoring, and instant stop, discovering weakness on your schedule, not disaster's. Graceful degradation keeps core working: recommendations fall, store still sells; search slows, cached catalog serves.",
            "Start small chaos in dev with a clear hypothesis; chaos without hypothesis is sabotage, not science.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws fis list-experiment-templates \\\n  --query "experimentTemplates[].{Id:id,Description:description}"',
          explanation: {
            ar: "عرض قوالب تجارب حقن فشل مضبوطة.",
            en: "Show controlled fault-injection experiment templates.",
          },
          expectedOutput: "[]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قاطع دائرة يمنع انهيار متسلسل",
            en: "Note: circuit breaker prevents cascading collapse",
          },
          body: {
            ar: "تبعية بطيئة تنتظرها خيوط متراكمة تسقط خدمة سليمة؛ اقطع سريعا ورد بديلا.",
            en: "A slow dependency waited on by accumulating threads drops a healthy service; cut fast and serve fallback.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ في نفس حساب ومنطقة إنتاج فقط",
          en: "Mistake: backups only in production account/Region",
        },
        body: {
          ar: "اختراق أو كارثة يأخذ أصلا ونسخة معا؛ قبو معزول عبر منطقة وحساب.",
          en: "Compromise/disaster takes original and copy together; isolated vault across Region/account.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: RTO/RPO أمنيات بلا اختبار وكلفة",
          en: "Mistake: RTO/RPO wishes without test/cost",
        },
        body: {
          ar: "هدف دقيقة ببنية نسخ يومي كذب تشغيلي؛ قس تمرينا وادفع كلفة هدفك.",
          en: "A one-minute target with daily-backup infrastructure is operational fiction; measure drills, pay your target's cost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فشل ثانوي يسقط أساسيا",
          en: "Mistake: secondary failure drops core",
        },
        body: {
          ar: "توصيات ساقطة تمنع شراء؛ تدهور رشيق وقواطع دائرة يعزلان فشلا.",
          en: "Fallen recommendations block purchase; graceful degradation and circuit breakers isolate failure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر استردادا لثلاثة أنظمة (Exercise: choose recovery)",
          en: "Exercise: choose recovery for three systems",
        },
        prompt: {
          ar: "مدونة، ومتجر دفع، ومنصة بنكية: حدد RTO/RPO واستراتيجية وكلفة مبررة بكلفة توقف لكل نظام.",
          en: "Blog, payment store, banking platform: define RTO/RPO, strategy, and cost justified by downtime cost for each.",
        },
        requirements: {
          ar: [
            "أهداف رقمية موقعة بكلفة توقف.",
            "استراتيجية متناسبة لا قصوى دائما.",
          ],
          en: [
            "Numeric objectives justified by downtime cost.",
            "Proportionate strategy, not always maximum.",
          ],
        },
        hint: {
          ar: "موثوقية تشترى بكلفة؛ اشتر ما يحتاجه عملك فعلا.",
          en: "Reliability is bought at a cost; buy what your business truly needs.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nBlog: RTO 24h RPO 24h, backup & restore, cheap\nPayment store: RTO 1h RPO 5min, warm standby + replicated data\nBanking: RTO minutes RPO near-zero, active/active multi-Region, high cost justified\nEOF",
          explanation: {
            ar: "استراتيجيات استرداد متناسبة مع كلفة توقف.",
            en: "Recovery strategies proportionate to downtime cost.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تمرين استرداد ربع سنوي (Exercise: quarterly drill plan)",
          en: "Exercise: quarterly recovery drill plan",
        },
        prompt: {
          ar: "صمم تمرينا يسترد قاعدة وتطبيقا لبيئة معزولة بقياس زمن وتحقق بيانات وفجوات مهام ومعيار نجاح.",
          en: "Design a drill restoring database/app to isolated environment with timing, data verification, gap tasks, success criteria.",
        },
        requirements: {
          ar: ["زمن فعلي مقاس ضد RTO.", "تحقق سلامة بيانات محدد."],
          en: [
            "Actual time measured against RTO.",
            "Specific data-integrity verification.",
          ],
        },
        hint: {
          ar: "تمرين ناجح يكشف فجوات بأمان قبل كارثة حقيقية.",
          en: "A successful drill safely reveals gaps before a real disaster.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nRestore latest recovery point to isolated account; deploy app from IaC template\nSmoke test orders, checksum sample data, measure elapsed vs RTO\nRecord gaps as owned tasks; repeat quarterly, rotate drill lead\nEOF",
          explanation: {
            ar: "خطة تمرين استرداد مقاسة ومتحقق بياناتها.",
            en: "Measured recovery drill plan with verified data.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فشل مكون متوقع يعوض تلقائيا لا مفاجأة مرعبة.",
      "RTO زمن توقف وRPO فقد بيانات يحكمان كلفة استراتيجية.",
      "نسخ معزول مقفل مجرب استرداد ضمان حقيقي.",
      "تدهور رشيق يبقي أساسيا عند فشل ثانوي.",
      "تمرين استرداد وفوضى مضبوطة يثبتان خطة لا وثيقة.",
    ],
    takeawaysEn: [
      "Expected component failure auto-compensates, not a terrifying surprise.",
      "RTO downtime and RPO data loss govern strategy cost.",
      "Isolated locked restore-tested backup is the real guarantee.",
      "Graceful degradation keeps core alive when secondary fails.",
      "Recovery drills and controlled chaos prove a plan, not a document.",
    ],
    glossary: [
      {
        term: "هدف زمن استرداد (RTO)",
        definition: {
          ar: "أقصى توقف مقبول لعودة خدمة بعد كارثة.",
          en: "Maximum acceptable downtime to restore service after disaster.",
        },
      },
      {
        term: "هدف نقطة استرداد (RPO)",
        definition: {
          ar: "أقصى فقد بيانات مقبول مقاسا بزمن قبل كارثة.",
          en: "Maximum acceptable data loss measured in time before disaster.",
        },
      },
      {
        term: "احتياطي دافئ (Warm Standby)",
        definition: {
          ar: "نسخة مصغرة عاملة بمنطقة احتياطية تتوسع عند كارثة.",
          en: "Scaled-down working copy in backup Region expanding on disaster.",
        },
      },
      {
        term: "تدهور رشيق (Graceful Degradation)",
        definition: {
          ar: "تقديم وظيفة أساسية عند فشل ثانوية بدل سقوط كامل.",
          en: "Serving core function when secondary fails instead of total collapse.",
        },
      },
      {
        term: "قاطع دائرة (Circuit Breaker)",
        definition: {
          ar: "إيقاف نداءات تبعية فاشلة سريعا ورد بديل يمنع انهيارا متسلسلا.",
          en: "Fast-stopping calls to a failing dependency with fallback, preventing cascade.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: backup and recovery inspection\naws backup list-backup-vaults\naws backup list-backup-plans --query "BackupPlansList[].BackupPlanName"',
    quiz: [
      {
        questionAr:
          "متجر يقبل توقف ساعة وفقد خمس دقائق بيانات كحد أقصى. هدفا واستراتيجية؟",
        questionEn:
          "Store accepts max one hour downtime and five minutes data loss. Objectives and strategy?",
        optionsAr: [
          "RTO ساعة وRPO خمس دقائق باحتياطي دافئ ونسخ بيانات متكرر",
          "نسخ أسبوعي بارد",
          "بلا نسخ احتياطي",
          "RTO يوم بلا كلفة",
        ],
        optionsEn: [
          "RTO one hour, RPO five minutes with warm standby and frequent data replication",
          "Weekly cold backup",
          "No backup",
          "One-day RTO at no cost",
        ],
        answer: 0,
        explanationAr: "أهداف ضيقة تشترى ببنية دافئة ونسخ متكرر.",
        explanationEn:
          "Tight objectives are bought with warm infrastructure and frequent replication.",
      },
      {
        questionAr: "خدمة توصيات سقطت فتوقف شراء متجر كاملا. خلل تصميم؟",
        questionEn:
          "Recommendations service fell and store purchase fully stopped. Design flaw?",
        optionsAr: [
          "توصيات سريعة أكثر من اللازم",
          "غياب تدهور رشيق وقاطع دائرة يعزل فشل ثانوي عن أساسي",
          "كاش كبير",
          "مناطق كثيرة",
        ],
        optionsEn: [
          "Recommendations too fast",
          "Missing graceful degradation/circuit breaker isolating secondary failure from core",
          "Large cache",
          "Many AZs",
        ],
        answer: 1,
        explanationAr: "ثانوي ساقط يجب ألا يقتل وظيفة أساسية.",
        explanationEn: "A fallen secondary must not kill core function.",
      },
      {
        questionAr:
          "خطة استرداد موثقة لم تُتمرن قط ونسخ لم تسترد. قيمتها الحقيقية؟",
        questionEn:
          "Documented recovery plan never drilled, backups never restored. Its real value?",
        optionsAr: [
          "ضمان كامل",
          "امتثال كاف دائما",
          "افتراض غير مثبت؛ تمرين مقاس وتحقق بيانات يثبتان خطة",
          "لا حاجة اختبار",
        ],
        optionsEn: [
          "Full guarantee",
          "Always sufficient compliance",
          "Unproven assumption; measured drill and data verification prove a plan",
          "No testing needed",
        ],
        answer: 2,
        explanationAr: "استرداد مجرب وحده يفرق خطة عن أمل.",
        explanationEn: "Tested restore alone separates plan from hope.",
      },
      {
        questionAr:
          "مدونة شخصية بكلفة توقف شبه معدومة وميزانية ضيقة. استراتيجية متناسبة؟",
        questionEn:
          "Personal blog with near-zero downtime cost and tight budget. Proportionate strategy?",
        optionsAr: [
          "نشط/نشط متعدد مناطق مكلف",
          "احتياطي دافئ دائم",
          "بلا أي نسخة",
          "نسخ واسترداد بارد رخيص بـRTO/RPO يوم تقريبا",
        ],
        optionsEn: [
          "Costly active/active multi-Region",
          "Permanent warm standby",
          "No backup at all",
          "Cheap cold backup & restore with roughly one-day RTO/RPO",
        ],
        answer: 3,
        explanationAr: "موثوقية متناسبة مع كلفة توقف عملك.",
        explanationEn: "Reliability proportionate to your downtime cost.",
      },
    ],
  },
];
