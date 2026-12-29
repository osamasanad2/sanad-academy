import type { CourseLesson } from "@/data/course-types";

export const cloudUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "cloud-security-shared-responsibility",
    titleAr:
      "أمن السحابة والمسؤولية المشتركة (Cloud Security): تشفير وأسرار ووضعية آمنة",
    titleEn:
      "Cloud security and shared responsibility: encryption, secrets, and secure posture",
    summaryAr:
      "أمن السحابة مسؤولية مشتركة: المزود يؤمّن «السحابة نفسها» عتادًا وافتراضية ومراكز، وأنت تؤمّن «ما في السحابة» بيانات وصلاحيات وإعدادات وتطبيقات. نبني دفاعًا بطبقات: هوية بأقل امتياز وMFA، تشفير عند راحة ونقل بمفاتيح KMS، مدير أسرار وتدوير، شبكة خاصة، فحص وضعية (CSPM) يكشف إعدادات خطرة، وسجلات تدقيق وتنبيه، ونسخ محمية من فدية.",
    summaryEn:
      "Cloud security is a shared responsibility: the provider secures 'the cloud itself'—hardware, virtualization, centers—and you secure 'what is in the cloud'—data, permissions, settings, applications. We build layered defense: least-privilege identity with MFA, encryption at rest and in transit with KMS keys, secrets manager and rotation, private networking, posture scanning (CSPM) revealing dangerous settings, audit logs and alerts, and ransomware-protected backups.",
    duration: "65 دقيقة",
    source: "https://aws.amazon.com/compliance/shared-responsibility-model/",
    prerequisitesAr: [
      "دروس سابقة: IAM وشبكات وتخزين ومراقبة.",
      "فكرة تشفير ومفتاح وكلمة مرور أساسية.",
      "لا حساب مطلوب؛ قوائم تدقيق وسياسات أمثلة.",
    ],
    prerequisitesEn: [
      "Previous lessons: IAM, networking, storage, observability.",
      "Basic idea of encryption, keys, and passwords.",
      "No account needed; checklists and policies are examples.",
    ],
    objectivesAr: [
      "رسم حدود مسؤولية مشتركة بحسب نموذج خدمة IaaS وPaaS وSaaS.",
      "تطبيق تشفير راحة ونقل بمفاتيح مدارة وتدوير وصلاحيات مفاتيح.",
      "حفظ أسرار في مدير أسرار بتدوير ووصول مؤقت مدقق.",
      "فحص وضعية أمنية يكشف تخزينًا عامًا ومنافذ مفتوحة وصلاحيات واسعة.",
      "حماية نسخ من فدية بقفل وفصل حساب واختبار استعادة.",
    ],
    objectivesEn: [
      "Draw shared-responsibility boundaries by IaaS, PaaS, and SaaS model.",
      "Apply encryption at rest and in transit with managed keys, rotation, and key permissions.",
      "Store secrets in a secrets manager with rotation and audited temporary access.",
      "Scan security posture revealing public storage, open ports, and broad permissions.",
      "Protect backups from ransomware with locks, account separation, and restore tests.",
    ],
    explanationAr: [
      "نموذج المسؤولية المشتركة (Shared Responsibility Model) خط فاصل يتحرك بنموذج الخدمة: في IaaS المزود يؤمّن عتادًا ومشرفًا افتراضيًا ومركزًا، وأنت نظام تشغيل وتحديثات وشبكة وبيانات. في PaaS يصعد خط المزود لبيئة تشغيل، ويبقى كودك وبياناتك وصلاحياتك. في SaaS يدير المزود تطبيقًا، وتبقى بياناتك ومستخدموك وإعدادات مشاركتك. لا نموذج يعفيك من بياناتك وهوياتك أبدًا.",
      "التشفير عند الراحة (Encryption at Rest) يحمي بيانات مخزنة من سرقة قرص أو نسخة، بمفاتيح تديرها خدمة KMS بصلاحيات وتدوير وسجل استخدام؛ تشفير عند النقل (Encryption in Transit) بـTLS يحميها عبر شبكة من تنصت وعبث. تشفير بلا إدارة مفاتيح منضبطة مسرح: من يستطيع فك التشفير؟ أي خدمة؟ وهل سجل استخدام المفتاح ينبه عند شذوذ؟ فصل صلاحية بيانات عن صلاحية مفتاحها طبقة حماية إضافية.",
      "الأسرار — كلمات مرور قواعد ومفاتيح API ورموز — تسكن مدير أسرار (Secrets Manager) بتشفير وصلاحيات وتدوير آلي وسجل وصول، وتحقن وقت تشغيل لهوية خدمة مؤقتة. سر في كود أو صورة أو متغير بيئة مكشوف في سجل بناء تسريب ينتظر اكتشافه. تدوير دوري يقلص نافذة سر مسرب، وإلغاء فوري عند مغادرة شخص أو اشتباه اختراق إجراء مكتوب مجرب.",
      "إدارة وضعية أمن سحابي (CSPM) تفحص إعدادات حساباتك باستمرار مقابل قواعد: تخزين عام، منفذ إدارة مفتوح للعالم، حساب بلا MFA، تشفير معطل، صلاحية مدير واسعة، سجلات تدقيق متوقفة. قيمة الفحص في إصلاح مرتب خطورة ومالك ومهلة، لا تقرير مئات ملاحظات يغرق فريقًا. حواجز تنظيمية تمنع إنشاء إعداد خطر أصلًا أقوى من اكتشافه بعد وقوعه.",
    ],
    explanationEn: [
      "The shared responsibility model is a dividing line moving by service model: in IaaS the provider secures hardware, hypervisor, and center; you secure OS, patching, network, and data. In PaaS the provider line rises to the runtime; your code, data, and permissions remain. In SaaS the provider runs the app; your data, users, and sharing settings remain. No model ever exempts you from your data and identities.",
      "Encryption at rest protects stored data from disk or copy theft, with keys managed by a KMS service with permissions, rotation, and usage logs; encryption in transit via TLS protects it across networks from eavesdropping and tampering. Encryption without disciplined key management is theater: who can decrypt, which service, and does key-usage logging alert on anomaly? Separating data permission from its key permission is an extra protective layer.",
      "Secrets—database passwords, API keys, tokens—live in a secrets manager with encryption, permissions, automatic rotation, and access logs, injected at runtime to a temporary service identity. A secret in code, an image, or an environment variable exposed in a build log is a leak awaiting discovery. Periodic rotation shrinks a leaked secret's window; immediate revocation on departure or suspected compromise is a written, rehearsed procedure.",
      "Cloud security posture management (CSPM) continuously scans account settings against rules: public storage, management port open to the world, account without MFA, encryption disabled, broad admin permission, audit logging stopped. Scanning value lies in remediation ranked by severity with owner and deadline, not a report of hundreds of findings drowning a team. Organizational guardrails preventing dangerous settings at creation are stronger than discovering them after.",
    ],
    sections: [
      {
        title: {
          ar: "دفاع بطبقات لحساب سحابي صغير",
          en: "Layered defense for a small cloud account",
        },
        paragraphs: {
          ar: [
            "هوية: SSO وMFA وأدوار أقل امتياز وجذري مقفل. شبكة: خاصة وقاعدة بلا عام ومنافذ ضيقة. بيانات: تشفير راحة ونقل وإصدارات وقفل نسخ. أسرار: مدير وتدوير وبلا كود. كشف: سجلات تدقيق وتنبيه تغييرات حساسة وفحص وضعية أسبوعي. استعادة: نسخ حساب منفصل واختبار دوري. سقوط طبقة واحدة لا يعني سقوط كل شيء.",
            "رتب إصلاحات بخطورة واستغلال فعلي: تخزين عام ببيانات حساسة ومنفذ إدارة عالمي ومفتاح مدير مسرب طوارئ اليوم؛ تحسينات توثيق ووسوم جدول أسبوعي. أمن بلا ترتيب أولويات ضجيج مرهق.",
          ],
          en: [
            "Identity: SSO, MFA, least-privilege roles, locked root. Network: private, database never public, narrow ports. Data: encryption at rest/in transit, versioning, backup locks. Secrets: manager, rotation, never code. Detection: audit logs, sensitive-change alerts, weekly posture scan. Recovery: separate-account backups, periodic tests. One layer falling does not mean everything falls.",
            "Rank fixes by severity and real exploitability: public storage with sensitive data, global management port, and leaked admin key are today's emergencies; documentation and tagging improvements are weekly schedule. Security without prioritization is exhausting noise.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Posture audit checklist (console/CLI review)\ncat > posture.txt <<'EOF'\n[ ] root MFA on, no root keys, daily SSO only\n[ ] no public buckets, public access blocked account-wide\n[ ] no 0.0.0.0/0 on 22/3389/database ports\n[ ] encryption at rest + TLS everywhere\n[ ] audit logs on, alert on sensitive changes\n[ ] backups locked, separate account, restore tested\nEOF\ncat posture.txt",
          explanation: {
            ar: "قائمة فحص وضعية عملية لحساب سحابي صغير.",
            en: "Practical posture checklist for a small cloud account.",
          },
          expectedOutput: "[ ] root MFA on, no root keys",
        },
        table: {
          title: {
            ar: "قرار: من المسؤول؟",
            en: "Decision: who is responsible?",
          },
          headers: {
            ar: ["العنصر", "IaaS", "SaaS"],
            en: ["Item", "IaaS", "SaaS"],
          },
          rows: [
            {
              cellsAr: ["عتاد ومركز بيانات", "المزود", "المزود"],
              cellsEn: ["Hardware and data center", "Provider", "Provider"],
            },
            {
              cellsAr: ["تحديث نظام تشغيل خادم", "أنت", "المزود"],
              cellsEn: ["Server OS patching", "You", "Provider"],
            },
            {
              cellsAr: ["بياناتك وصلاحيات مستخدميك", "أنت", "أنت"],
              cellsEn: ["Your data and user permissions", "You", "You"],
            },
            {
              cellsAr: ["إعداد مشاركة ملفات عامة", "أنت", "أنت"],
              cellsEn: ["Public file-sharing setting", "You", "You"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شهادات مزود لا تعني إعدادك آمنًا",
            en: "Note: provider certifications do not mean your settings are safe",
          },
          body: {
            ar: "مركز معتمد ISO لا يمنعك من فتح تخزينك للعالم؛ امتثالك إعداداتك وعملياتك فوق بنية معتمدة.",
            en: "An ISO-certified center does not stop you opening your storage to the world; your compliance is your settings and processes atop certified infrastructure.",
          },
        },
      },
      {
        title: {
          ar: "مفاتيح KMS وصلاحية فك تشفير",
          en: "KMS keys and decrypt permission",
        },
        paragraphs: {
          ar: [
            "بيانات مشفرة ومفتاحها بيد كل من يصل بيانات لا حماية إضافية تقريبًا. فصل: خدمة تطبيق تستطيع فك تشفير حاويتها فقط، ومدير مفاتيح منفصل يدور ويراجع، وسجل استخدام ينبه عند فك جماعي شاذ قد يعني تسريبًا جاريًا. حذف مفتاح يجعل بياناته غير قابلة استعادة؛ حماية حذف وتأجيل ومراجعة قبل أي إتلاف مفاتيح.",
            "تشفير عميل بمفاتيحك الخاصة خيار امتثال صارم بكلفة تشغيل ومسؤولية فقدان مفتاح. اختره لقيد حقيقي لا شعار، ووثق استعادة مفاتيح كجزء خطة كوارث.",
          ],
          en: [
            "Encrypted data whose key is held by everyone reaching the data adds almost no protection. Separate: an app service can decrypt only its bucket, a distinct key manager rotates and reviews, and usage logs alert on anomalous mass decryption possibly meaning ongoing leakage. Deleting a key makes its data unrecoverable; deletion protection, delay, and review precede any key destruction.",
            "Client-side encryption with your own keys is a strict-compliance option with operational cost and key-loss responsibility. Choose it for a real constraint, not a slogan, and document key recovery in the disaster plan.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Statement": [{\n    "Effect": "Allow",\n    "Principal": {"AWS": "arn:aws:iam::111122223333:role/store-app"},\n    "Action": ["kms:Decrypt"],\n    "Resource": "*",\n    "Condition": {"StringEquals": {"kms:ViaService": "s3.eu-west-1.amazonaws.com"}}\n  }]\n}',
          explanation: {
            ar: "سياسة مفتاح تسمح فك تشفير لدور تطبيق عبر خدمة محددة فقط.",
            en: "Key policy allowing decrypt only to an app role via a specific service.",
          },
          expectedOutput: "Allow kms:Decrypt for store-app via S3 only",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تنبيه تغييرات حساسة فورًا",
            en: "Tip: alert sensitive changes immediately",
          },
          body: {
            ar: "إنشاء مفتاح، فتح تخزين عام، إيقاف سجلات، منح مدير: أحداث تنبيه فوري لا تقرير شهري.",
            en: "Key creation, opening public storage, stopping logs, granting admin: instant-alert events, not monthly reports.",
          },
        },
      },
      {
        title: {
          ar: "فدية ونسخ لا تُحذف",
          en: "Ransomware and undeletable backups",
        },
        paragraphs: {
          ar: [
            "مهاجم فدية حديث يبحث نسخًا احتياطية ليحذفها أو يشفرها قبل مطالبة. نسخ بقفل كائنات مدة احتفاظ، في حساب منفصل بصلاحيات لا يملكها إنتاج، ونسخة غير متصلة أو معزولة للحرج، تجعل استعادة ممكنة دون دفع. اختبار استعادة كامل دوريًا يثبت أن نسخًا تعمل تحت ضغط حادث لا على ورق.",
            "خطة استجابة مكتوبة: عزل حسابات مخترقة، حفظ أدلة، تواصل قانوني وعملاء بحسب التزامات، واستعادة من نقطة نظيفة موثقة قبل اختراق. قرار دفع فدية قانوني وأخلاقي معقد لا يتخذ مرتجلًا أثناء ذعر.",
          ],
          en: [
            "A modern ransomware attacker seeks backups to delete or encrypt before demanding. Backups with object-lock retention, in a separate account whose permissions production does not hold, plus an offline or isolated copy for the critical, make recovery possible without paying. Periodic full restore testing proves backups work under incident pressure, not on paper.",
            "A written response plan: isolate compromised accounts, preserve evidence, legal and customer communication per obligations, and restore from a verified clean point before compromise. Paying ransom is a complex legal and ethical decision not improvised in panic.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Ransomware-resilient backup design\ncat > backup-defense.txt <<'EOF'\nprod account: app + DB, no backup-delete rights\nbackup account: object lock 35 days, MFA delete\nweekly restore test into isolated account, timed\nalert: backup job failure or lock policy change\nEOF\ncat backup-defense.txt",
          explanation: {
            ar: "تصميم نسخ تقاوم حذف فدية بفصل حساب وقفل واختبار.",
            en: "Backup design resisting ransomware deletion via account separation, lock, and testing.",
          },
          expectedOutput: "prod account: app + DB, no backup-delete rights",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: إيقاف سجلات تدقيق يخفي كل شيء",
            en: "Warning: stopping audit logs hides everything",
          },
          body: {
            ar: "مهاجم يوقف تسجيلًا أولًا ليتحرك صامتًا؛ حماية سجلات بسياسة منع وتنبيه فوري على أي محاولة.",
            en: "An attacker stops logging first to move silently; protect logs with deny policy and instant alert on any attempt.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: المزود مسؤول عن أمن بياناتي كله",
          en: "Mistake: provider is responsible for all my data security",
        },
        body: {
          ar: "بيانات وصلاحيات وإعدادات مسؤوليتك في كل نموذج خدمة.",
          en: "Data, permissions, and settings are yours in every service model.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشفير وحده يكفي بلا صلاحيات مفاتيح",
          en: "Mistake: encryption alone suffices without key permissions",
        },
        body: {
          ar: "من يملك فك تشفير يملك بيانات؛ فصل ومراقبة استخدام مفتاح.",
          en: "Whoever can decrypt owns the data; separate and monitor key use.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ في حساب إنتاج نفسه بلا قفل",
          en: "Mistake: backups in production account without lock",
        },
        body: {
          ar: "فدية بحساب مخترق تحذف أصلًا ونسخة؛ فصل وقفل واختبار.",
          en: "Ransomware with a compromised account deletes original and copy; separate, lock, test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق وضعية حساب",
          en: "Exercise: audit an account posture",
        },
        prompt: {
          ar: "حساب فيه تخزين عام، منفذ 22 عالمي، جذري بلا MFA، نسخ بلا قفل، سجلات تدقيق متوقفة. رتب إصلاحات بخطورة ومالك ومهلة.",
          en: "An account has public storage, global port 22, root without MFA, unlocked backups, stopped audit logs. Rank fixes by severity, owner, and deadline.",
        },
        requirements: {
          ar: ["طوارئ فورية أولًا ثم إصلاحات مجدولة بمالكين."],
          en: [
            "Immediate emergencies first, then scheduled fixes with owners.",
          ],
        },
        hint: {
          ar: "استغلال فعلي سهل وبيانات حساسة يتصدران ترتيبًا.",
          en: "Easy real exploitation and sensitive data top the ranking.",
        },
        solution: {
          language: "bash",
          code: "cat > remediation.txt <<'EOF'\nTODAY: close public storage, restrict 22, root MFA\nTODAY: re-enable audit logs + alerts\nWEEK: backup lock + separate account + restore test\nWEEK: posture scan recurring, owners assigned\nEOF\ncat remediation.txt",
          explanation: {
            ar: "ترتيب خطورة يحول تقريرًا مرعبًا لخطة منفذة.",
            en: "Severity ranking turns a scary report into an executed plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حدود مسؤولية SaaS",
          en: "Exercise: SaaS responsibility boundaries",
        },
        prompt: {
          ar: "شركة تستخدم SaaS بريد وملفات ومشاركة عامة خاطئة سربت عقدًا. من المسؤول عن ماذا: عتاد، تحديث تطبيق، إعداد مشاركة، صلاحيات مستخدمين؟",
          en: "A company uses email/file SaaS and wrong public sharing leaked a contract. Who is responsible for what: hardware, app patching, sharing setting, user permissions?",
        },
        requirements: {
          ar: ["تمييز مسؤولية مزود بنية وتطبيق عن عميل بيانات وإعدادات."],
          en: [
            "Distinguish provider infrastructure/app from customer data/settings.",
          ],
        },
        hint: {
          ar: "بياناتك وإعداداتك تبقى لك حتى في SaaS كامل.",
          en: "Your data and settings remain yours even in full SaaS.",
        },
        solution: {
          language: "bash",
          code: "cat > saas-responsibility.txt <<'EOF'\nprovider: hardware, app patching, service availability\ncustomer: sharing settings, user permissions, data classification\nleak cause: customer setting -> fix policy + training + alerts\nEOF\ncat saas-responsibility.txt",
          explanation: {
            ar: "حدود واضحة تمنع لوم مزود عن إعداد عميل.",
            en: "Clear boundaries prevent blaming provider for a customer setting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مزود يؤمّن سحابة نفسها وأنت ما فيها بيانات وصلاحيات وإعدادات.",
      "تشفير راحة ونقل بمفاتيح KMS منفصلة الصلاحية ومراقبة الاستخدام.",
      "أسرار بمدير وتدوير ووصول مؤقت لا كود ولا صور.",
      "فحص وضعية وحواجز تمنع إعدادات خطرة قبل استغلالها.",
      "نسخ مقفلة بحساب منفصل واختبار استعادة ضد فدية.",
    ],
    takeawaysEn: [
      "Provider secures the cloud itself; you secure what is in it: data, permissions, settings.",
      "Encryption at rest/in transit with KMS keys, separated permission, monitored use.",
      "Secrets in a manager with rotation and temporary access, never code or images.",
      "Posture scanning and guardrails prevent dangerous settings before exploitation.",
      "Locked backups in a separate account with restore tests against ransomware.",
    ],
    glossary: [
      {
        term: "المسؤولية المشتركة (Shared Responsibility)",
        definition: {
          ar: "تقاسم أمن بين مزود بنية وعميل بيانات وإعدادات.",
          en: "Security split between infrastructure provider and customer data/settings.",
        },
      },
      {
        term: "خدمة إدارة المفاتيح (KMS)",
        definition: {
          ar: "إنشاء مفاتيح تشفير وتدويرها وصلاحياتها وسجلها.",
          en: "Creating, rotating, permissioning, and logging encryption keys.",
        },
      },
      {
        term: "مدير الأسرار (Secrets Manager)",
        definition: {
          ar: "حفظ أسرار مشفرة بتدوير ووصول مدقق.",
          en: "Storing encrypted secrets with rotation and audited access.",
        },
      },
      {
        term: "فحص الوضعية (CSPM)",
        definition: {
          ar: "فحص إعدادات سحابية خطرة باستمرار مقابل قواعد.",
          en: "Continuously scanning cloud settings against security rules.",
        },
      },
      {
        term: "سجل التدقيق (Audit Log)",
        definition: {
          ar: "تسجيل من فعل ماذا ومتى على موارد وصلاحيات.",
          en: "Recording who did what and when on resources and permissions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Layered defense checklist\nlayers=['identity MFA','private network','encryption','secrets manager','audit alerts','locked backups']\nfor l in layers: print('[x]',l)",
    quiz: [
      {
        questionAr: "تخزين عام سرب بيانات رغم شهادات مزود. المسؤولية؟",
        questionEn:
          "Public storage leaked data despite provider certifications. Responsibility?",
        optionsAr: [
          "إعداد عميل ضمن مسؤوليته المشتركة لا عطل بنية مزود",
          "مزود وحده دائمًا",
          "لا أحد",
          "مستخدمون فقط",
        ],
        optionsEn: [
          "Customer setting within shared responsibility, not provider infrastructure failure",
          "Provider alone always",
          "Nobody",
          "Users only",
        ],
        answer: 0,
        explanationAr: "بيانات وإعدادات مشاركة مسؤولية عميل في كل نموذج.",
        explanationEn:
          "Data and sharing settings are customer responsibility in every model.",
      },
      {
        questionAr: "بيانات مشفرة وكل خدمة تستطيع فك تشفيرها. الخلل؟",
        questionEn: "Encrypted data every service can decrypt. The flaw?",
        optionsAr: [
          "تشفير قوي زيادة",
          "صلاحية مفتاح واسعة تلغي قيمة تشفير",
          "غياب موازن",
          "منطقة بعيدة",
        ],
        optionsEn: [
          "Encryption too strong",
          "Broad key permission negates encryption value",
          "Missing balancer",
          "Distant region",
        ],
        answer: 1,
        explanationAr: "فصل صلاحية مفتاح ومراقبة استخدامه طبقة حماية.",
        explanationEn:
          "Separating key permission and monitoring use is a protective layer.",
      },
      {
        questionAr: "نسخ احتياطية في حساب إنتاج بلا قفل أثناء فدية. الخطر؟",
        questionEn:
          "Backups in production account without lock during ransomware. Danger?",
        optionsAr: [
          "نسخ أسرع",
          "تكلفة أقل دائمًا",
          "مهاجم يحذف أصلًا ونسخة معًا فلا استعادة",
          "لا خطر",
        ],
        optionsEn: [
          "Faster backups",
          "Always lower cost",
          "Attacker deletes original and copy together, no recovery",
          "No danger",
        ],
        answer: 2,
        explanationAr: "فصل حساب وقفل كائنات يحميان نسخًا من حذف.",
        explanationEn:
          "Account separation and object lock protect backups from deletion.",
      },
      {
        questionAr: "أي حدث يستحق تنبيهًا فوريًا؟",
        questionEn: "Which event deserves an instant alert?",
        optionsAr: [
          "قراءة صفحة منتج",
          "تسجيل دخول ناجح معتاد",
          "نسخ احتياطي ناجح",
          "إيقاف سجلات تدقيق أو منح صلاحية مدير",
        ],
        optionsEn: [
          "Reading a product page",
          "Usual successful login",
          "Successful backup",
          "Stopping audit logs or granting admin permission",
        ],
        answer: 3,
        explanationAr: "تغييرات حساسة قد تخفي هجومًا أو توسع صلاحية.",
        explanationEn:
          "Sensitive changes may hide an attack or expand privilege.",
      },
    ],
  },
  {
    slug: "cloud-cost-management",
    titleAr:
      "إدارة تكلفة السحابة (Cloud Cost Management): تسعير وميزانيات وFinOps بلا مفاجآت",
    titleEn:
      "Cloud cost management: pricing, budgets, and FinOps without surprises",
    summaryAr:
      "فاتورة سحابة ليست قدرًا؛ هي نتيجة قرارات حجم وتشغيل وتخزين ونقل. نفهم نماذج تسعير: عند الطلب (On-Demand)، حجوزات والتزامات (Reserved/Savings Plans)، فائض رخيص قابل مقاطعة (Spot)، وكلفة نقل بيانات وخروج. نبني ميزانيات وتنبيهات ووسوم نسبة تكلفة، وضبط حجم وإيقاف خامل، وممارسة FinOps تربط مهندسين بكلفة قراراتهم دون خنق سرعة منتج.",
    summaryEn:
      "A cloud bill is not fate; it is the result of sizing, runtime, storage, and transfer decisions. We learn pricing models: on-demand, reservations and commitments (Reserved/Savings Plans), cheap interruptible spare capacity (Spot), and data transfer/egress cost. We build budgets, alerts, and cost-allocation tags, right-sizing and idle shutdown, and FinOps practice connecting engineers to their decisions' cost without choking product speed.",
    duration: "60 دقيقة",
    source: "https://aws.amazon.com/aws-cost-management/",
    prerequisitesAr: [
      "دروس سابقة: حوسبة وتخزين ومرونة وضبط حجم.",
      "حساب نسب وشهري بسيط.",
      "لا حساب مطلوب؛ أرقام تسعير توضيحية لا عروض حية.",
    ],
    prerequisitesEn: [
      "Previous lessons: compute, storage, elasticity, right-sizing.",
      "Simple percentage and monthly arithmetic.",
      "No account needed; pricing numbers are illustrative, not live offers.",
    ],
    objectivesAr: [
      "شرح تسعير عند طلب وحجز وفائض Spot وحالات كل نموذج.",
      "حساب كلفة عبء بساعات وحجم وتخزين ونقل بيانات.",
      "ضبط ميزانية وتنبيهات ووسوم نسبة تكلفة لفريق وبيئة.",
      "خفض هدر خامل ومفرط حجم وتخزين حار وبيئات منسية.",
      "ممارسة FinOps تربط كلفة بقيمة منتج ومؤشر وحدة.",
    ],
    objectivesEn: [
      "Explain on-demand, reserved, and Spot pricing and each model's cases.",
      "Compute workload cost by hours, size, storage, and data transfer.",
      "Set budgets, alerts, and cost-allocation tags by team and environment.",
      "Cut idle, oversized, hot-storage, and forgotten-environment waste.",
      "Practice FinOps tying cost to product value and unit metric.",
    ],
    explanationAr: [
      "عند الطلب (On-Demand) سعر كامل بلا التزام مرونة قصوى لتجربة وذروة غير متوقعة. حجوزات والتزامات (Reserved Instances / Savings Plans) خصم كبير مقابل التزام سنة أو ثلاث بحجم أو إنفاق ثابت؛ تناسب قاعدة حمل مستقرة لا ذروتها. فائض (Spot) سعة احتياطية رخيصة جدًا قد تُسحب بإشعار قصير؛ يناسب مهام قابلة مقاطعة وإعادة كمعالجة دفعات واختبارات، لا قاعدة إنتاج وحيدة.",
      "كلفة عبء ليست سعر خادم وحده: ساعات تشغيل، تخزين وطلباته واسترجاعه، نقل بيانات خارج (Egress) غالبًا أغلى من دخولها، موازنات وعناوين ونسخ وخدمات مدارة ودعم. مورد خامل يعمل شهرًا أو لقطة تخزين منسية أو بيئة تجربة لا تنطفئ هدر صامت يتراكم. فاتورة مفصلة بأبعاد خدمة وحساب ووسم تكشف أين يذهب مال قبل نقاش خفض أعمى.",
      "ميزانية بتنبيهات عند 50 و80 و100 بالمئة وتوقع نهاية شهر تحول مفاجأة لإنذار مبكر. وسوم (Tags) مالك وفريق وبيئة ومشروع على كل مورد تنسب كلفة لمسؤولها؛ مورد بلا وسم يرفض إنشاءه بحاجز تنظيمي. حدود إنفاق بيئات تجربة وإيقاف آلي خارج ساعات عمل وموارد بعمر انتهاء تمنع نسيانًا بشريًا من أن يصبح بند فاتورة دائمًا.",
      "FinOps ممارسة تجمع هندسة ومالية ومنتجًا حول قيمة كلفة: كلفة لكل طلب أو مستخدم نشط أو طلب شراء (Unit Cost) أصدق من فاتورة إجمالية تنمو مع نمو إيراد. فريق يرى كلفة ميزته أسبوعيًا يضبط حجمًا ويحذف هدرًا بلا أوامر مركزية خانقة. هدف ليس أرخص فاتورة مطلقًا بل أفضل قيمة لكل دولار مع موثوقية وسرعة متفق عليهما.",
    ],
    explanationEn: [
      "On-demand is full price with no commitment, maximum flexibility for experiments and unpredictable peaks. Reservations and commitments (Reserved Instances / Savings Plans) give large discounts for one- or three-year commitment to size or spend; they fit the stable load base, not its peak. Spot is very cheap spare capacity that can be reclaimed on short notice; it fits interruptible, restartable work like batch processing and tests, not a sole production database.",
      "Workload cost is not server price alone: runtime hours, storage with its requests and retrieval, outbound data transfer (egress) often costlier than inbound, balancers, addresses, snapshots, managed services, and support. An idle resource running a month, a forgotten storage snapshot, or a never-off experiment environment is silent accumulating waste. An itemized bill by service, account, and tag reveals where money goes before blind cutting debates.",
      "A budget alerting at 50, 80, and 100 percent with month-end forecast turns surprise into early warning. Tags for owner, team, environment, and project on every resource attribute cost to its responsible party; an untagged resource is refused creation by an organizational guardrail. Experiment spending caps, automatic off-hours shutdown, and expiring resources prevent human forgetfulness becoming a permanent bill line.",
      "FinOps is a practice uniting engineering, finance, and product around cost value: cost per request, active user, or order (unit cost) is truer than a total bill growing with revenue growth. A team seeing its feature cost weekly right-sizes and deletes waste without choking central orders. The goal is not the absolutely cheapest bill but best value per dollar at agreed reliability and speed.",
    ],
    sections: [
      {
        title: {
          ar: "قاعدة حمل وذروة بنماذج تسعير مختلطة",
          en: "Load base and peak with mixed pricing models",
        },
        paragraphs: {
          ar: [
            "تطبيق يحتاج 4 خوادم دائمًا و12 في ذروة أسبوعية: التزام خصم للأربعة القاعدة، عند طلب أو توسع للذروة، ومهام دفعات ليلية على Spot قابلة إعادة. خلط نماذج بحسب استقرار كل شريحة حمل يخفض كلفة دون مخاطرة توفر. التزام بذروة كاملة سنة كاملة شراء خمول بسعر مخفض ما زال هدرًا.",
            "قبل التزام طويل قس حملًا أساسيًا أسابيع واتجاه نمو وخطة تغيير معمارية؛ التزام بحجم ستستبدله قريبًا بخدمة مدارة قيد مالي. مرونة التزام إنفاق عام أخف من حجم مثيل محدد غالبًا.",
          ],
          en: [
            "An app needing 4 servers always and 12 at weekly peak: commitment discount for the 4 base, on-demand or scaling for peak, and nightly batch jobs on restartable Spot. Mixing models by each load slice's stability cuts cost without availability risk. Committing to the full peak for a year is buying idleness at a discount—still waste.",
            "Before a long commitment, measure base load for weeks, growth trend, and architecture change plans; committing to a size you will soon replace with a managed service is a financial constraint. Spend-commitment flexibility is usually lighter than a specific instance size.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Mixed pricing sketch: base committed, peak on-demand, batch spot\nbase=4*730*0.06      # committed $/h illustrative\npeak=8*40*0.10       # extra servers, peak hours/month\nbatch=2*100*0.03     # spot batch hours\nprint('monthly $',round(base+peak+batch,2))\nprint('all on-demand peak-sized $',round(12*730*0.10,2))",
          explanation: {
            ar: "خلط تسعير بحسب استقرار شريحة حمل يخفض فاتورة.",
            en: "Mixing pricing by load-slice stability lowers the bill.",
          },
          expectedOutput: "monthly $ 213.2\nall on-demand peak-sized $ 876.0",
        },
        table: {
          title: {
            ar: "قرار: نموذج تسعير لكل شريحة",
            en: "Decision: pricing model per slice",
          },
          headers: {
            ar: ["شريحة حمل", "النموذج", "التعليل"],
            en: ["Load slice", "Model", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "قاعدة ثابتة سنة",
                "حجز/التزام خصم",
                "استقرار يستحق خصم التزام",
              ],
              cellsEn: [
                "Stable base for a year",
                "Reserved/commitment discount",
                "Stability earns commitment discount",
              ],
            },
            {
              cellsAr: [
                "ذروة تخفيضات قصيرة",
                "عند طلب وتوسع",
                "مرونة بلا التزام خمول",
              ],
              cellsEn: [
                "Short sales peak",
                "On-demand and scaling",
                "Flexibility without idle commitment",
              ],
            },
            {
              cellsAr: [
                "معالجة دفعات قابلة إعادة",
                "Spot فائض",
                "مقاطعة مقبولة بسعر أدنى",
              ],
              cellsEn: [
                "Restartable batch processing",
                "Spot spare",
                "Interruption acceptable at lowest price",
              ],
            },
            {
              cellsAr: [
                "تجربة أسبوع مجهولة",
                "عند طلب بميزانية وحد",
                "تعلم سريع بسقف إنفاق",
              ],
              cellsEn: [
                "Unknown one-week experiment",
                "On-demand with budget cap",
                "Fast learning with spending ceiling",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نقل بيانات خارج قد يفوق حوسبة",
            en: "Note: outbound transfer can exceed compute",
          },
          body: {
            ar: "تقديم محتوى ضخم لعالم بلا CDN أو نسخ بيانات بين مناطق بلا حساب قد يجعل Egress بندًا أول؛ صمم قرب مستخدم وخزن مؤقتًا.",
            en: "Serving huge content globally without a CDN or copying data between regions uncalculated can make egress the top line; design near users and cache.",
          },
        },
      },
      {
        title: {
          ar: "هدر صامت: خامل ومنسي ومفرط",
          en: "Silent waste: idle, forgotten, oversized",
        },
        paragraphs: {
          ar: [
            "جرد شهري: موارد استخدامها قريب صفر، لقطات قديمة، عناوين غير مرتبطة، بيئات تجربة تعمل ليلًا وعطلات، تخزين حار لبيانات باردة، مثيلات ذروتها عُشر سعتها. كل بند مالك وقرار: احذف، صغّر، أرشف، جدوِل إيقافًا، أو وثّق سبب بقاء. هدر بلا مالك يبقى للأبد.",
            "أتمتة إيقاف بيئات غير إنتاج خارج عمل وحذف موارد منتهية وسم توفر بلا اعتماد ذاكرة بشر. استثناءات موثقة بمهلة لا فتحات دائمة تنسى.",
          ],
          en: [
            "Monthly inventory: near-zero-use resources, old snapshots, unattached addresses, experiment environments running nights and weekends, hot storage for cold data, instances peaking at a tenth of capacity. Each item gets an owner and decision: delete, shrink, archive, schedule off, or document why it stays. Ownerless waste stays forever.",
            "Automating non-production off-hours shutdown and deleting expired-tagged resources saves without relying on human memory. Documented exceptions with deadlines, not permanent forgotten openings.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Waste finder sketch from utilization report\nresources=[('dev-server',3,60),('old-snapshot',0,25),('app-oversized',12,240),('prod-db',68,300)]\nfor name,util,cost in resources:\n    if util<15: print(name,'util',util,'% cost $',cost,'-> review/delete/shrink')",
          explanation: {
            ar: "تقرير استخدام يكشف مرشحي هدر بقرار مالك.",
            en: "Utilization report revealing waste candidates for owner decision.",
          },
          expectedOutput: "dev-server util 3 % cost $ 60 -> review/delete/shrink\nold-snapshot util 0 % cost $ 25 -> review/delete/shrink\napp-oversized util 12 % cost $ 240 -> review/delete/shrink",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تنبيه توقع لا تنبيه ماضٍ فقط",
            en: "Tip: forecast alerts, not only past alerts",
          },
          body: {
            ar: "تنبيه عند تجاوز ميزانية بعد وقوعه متأخر؛ توقع نهاية شهر بمعدل حالي ينذر قبل اكتمال ضرر.",
            en: "Alerting after budget exceeded is late; month-end forecast at current rate warns before damage completes.",
          },
        },
      },
      {
        title: {
          ar: "كلفة وحدة وقيمة منتج",
          en: "Unit cost and product value",
        },
        paragraphs: {
          ar: [
            "فاتورة نمت 30% وإيراد نما 80% وكلفة طلب شراء انخفضت: صحة مالية لا مشكلة. فاتورة ثابتة ومستخدمون يتناقصون وكلفة مستخدم تصعد: مشكلة قيمة رغم ثبات رقم. اربط كلفة سحابة بمؤشر عمل: طلب، مستخدم نشط، معاملة، فيصبح قرار هندسي بلغة منتج ومالية مشتركة.",
            "راجع كلفة ميزة قبل بنائها بتقدير حجم وطلبات ونقل، وبعد إطلاقها بقياس فعلي؛ فرق كبير درس تصميم للميزة التالية. لا مفاجآت فاتورة في فريق يقيس قبل وبعد.",
          ],
          en: [
            "A bill up 30% with revenue up 80% and cost per order down is financial health, not a problem. A flat bill with shrinking users and rising cost per user is a value problem despite a stable number. Tie cloud cost to a business metric—request, active user, transaction—so engineering decisions speak a shared product-finance language.",
            "Review a feature's cost before building with size, request, and transfer estimates, and after launch with actual measurement; a large gap is a design lesson for the next feature. No bill surprises in a team measuring before and after.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Unit cost trend\nfor month,bill,orders in [('Jan',1000,10000),('Feb',1300,18000)]:\n    print(month,'bill $',bill,'cost/order $',round(bill/orders,3))",
          explanation: {
            ar: "كلفة وحدة تكشف صحة نمو رغم صعود فاتورة إجمالية.",
            en: "Unit cost reveals growth health despite rising total bill.",
          },
          expectedOutput: "Jan bill $ 1000 cost/order $ 0.1\nFeb bill $ 1300 cost/order $ 0.072",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خفض كلفة يكسر موثوقية",
            en: "Warning: cost cutting that breaks reliability",
          },
          body: {
            ar: "حذف نسخة توفر أو تصغير قاعدة لاختناق يوفر دولارات ويخسر عملاء؛ كل خفض يقاس أثره على SLO قبل تنفيذه.",
            en: "Deleting an availability copy or shrinking a database to choking saves dollars and loses customers; measure every cut's SLO impact before executing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: التزام طويل بذروة حمل",
          en: "Mistake: long commitment at peak load",
        },
        body: {
          ar: "خصم على خمول ما زال هدرًا؛ التزم بقاعدة مستقرة فقط.",
          en: "Discount on idleness is still waste; commit only to stable base.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Spot لقاعدة إنتاج وحيدة",
          en: "Mistake: Spot for a sole production database",
        },
        body: {
          ar: "مقاطعة مفاجئة تسقط قلب تطبيق؛ Spot لقابل إعادة فقط.",
          en: "Sudden interruption drops the app's heart; Spot only for restartable work.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ميزانية بلا وسوم ومالكين",
          en: "Mistake: budget without tags and owners",
        },
        body: {
          ar: "رقم إجمالي لا يصلح قرارًا؛ نسبة كلفة لفريق وبيئة ومشروع.",
          en: "A total number cannot drive decisions; attribute cost to team, environment, project.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر تسعيرًا لشرائح حمل",
          en: "Exercise: choose pricing for load slices",
        },
        prompt: {
          ar: "قاعدة 3 خوادم ثابتة سنة، ذروة 10 خوادم يومين شهريًا، تحويل فيديو ليلي قابل إعادة. اختر نموذجًا لكل واحسب تقريبيًا بأسعار توضيحية تختارها وتصرح بها.",
          en: "Base of 3 stable servers for a year, peak of 10 servers two days monthly, restartable nightly video transcoding. Choose a model for each and compute approximately with illustrative prices you state.",
        },
        requirements: {
          ar: ["خلط نماذج بحسب استقرار ومقاطعة وحساب معلن افتراضات."],
          en: [
            "Mixed models by stability/interruption with stated-assumption calculation.",
          ],
        },
        hint: {
          ar: "ثابت يلتزم، ذروة مرنة، قابل إعادة فائض.",
          en: "Stable commits, peak flexes, restartable takes spare.",
        },
        solution: {
          language: "python",
          code: "base=3*730*0.06; peak=7*48*0.10; spot=2*200*0.03\nprint('base',round(base,2),'peak',round(peak,2),'spot',round(spot,2))\nprint('total $',round(base+peak+spot,2))",
          explanation: {
            ar: "خلط تسعير يطابق طبيعة كل شريحة حمل.",
            en: "Mixed pricing matches each load slice's nature.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة خفض هدر شهرية",
          en: "Exercise: monthly waste-reduction plan",
        },
        prompt: {
          ar: "فاتورة فيها بيئة تجربة تعمل 24/7، لقطات عمرها سنة، تخزين حار لسجلات قديمة، مثيل ذروته 10%. خطة إجراءات بمالك ووفورات تقديرية وأثر موثوقية.",
          en: "A bill contains a 24/7 experiment environment, year-old snapshots, hot storage for old logs, and an instance peaking at 10%. Plan actions with owner, estimated savings, and reliability impact.",
        },
        requirements: {
          ar: ["أربعة إجراءات بمالك ووفورات وفحص أثر SLO."],
          en: ["Four actions with owner, savings, and SLO impact check."],
        },
        hint: {
          ar: "احذف وجدوِل وأرشف وصغّر دون لمس توفر إنتاج.",
          en: "Delete, schedule, archive, and shrink without touching production availability.",
        },
        solution: {
          language: "bash",
          code: "cat > waste-plan.txt <<'EOF'\ndev env: auto-off nights/weekends (owner: platform)\nsnapshots >90d: delete after retention check\nold logs: lifecycle to archive tier\noversized instance: shrink one size, watch p95\nverify SLO unchanged after each change\nEOF\ncat waste-plan.txt",
          explanation: {
            ar: "خفض هدر منظم لا يضحي بموثوقية.",
            en: "Organized waste cutting without sacrificing reliability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عند طلب مرونة، التزام خصم قاعدة مستقرة، Spot قابل إعادة.",
      "كلفة كلية تشمل نقلًا وتخزينًا وخدمات لا خادمًا وحده.",
      "ميزانية وتنبيه توقع ووسوم مالك تحول مفاجأة لإنذار مبكر.",
      "هدر خامل ومنسي ومفرط يراجع شهريًا بمالك وقرار.",
      "FinOps كلفة وحدة وقيمة منتج لا أرخص فاتورة مطلقًا.",
    ],
    takeawaysEn: [
      "On-demand flexibility, commitment discount for stable base, Spot for restartable.",
      "Total cost includes transfer, storage, and services—not server alone.",
      "Budget, forecast alerts, and owner tags turn surprise into early warning.",
      "Idle, forgotten, and oversized waste reviewed monthly with owner and decision.",
      "FinOps is unit cost and product value, not absolutely cheapest bill.",
    ],
    glossary: [
      {
        term: "عند الطلب (On-Demand)",
        definition: {
          ar: "تسعير كامل بلا التزام ومرونة قصوى.",
          en: "Full pricing, no commitment, maximum flexibility.",
        },
      },
      {
        term: "التزام خصم (Savings Plan)",
        definition: {
          ar: "خصم مقابل التزام إنفاق أو حجم لمدة محددة.",
          en: "Discount for committed spend or size over a term.",
        },
      },
      {
        term: "الفائض (Spot Capacity)",
        definition: {
          ar: "سعة احتياطية رخيصة قابلة سحب بإشعار قصير.",
          en: "Cheap spare capacity reclaimable on short notice.",
        },
      },
      {
        term: "كلفة الخروج (Egress Cost)",
        definition: {
          ar: "سعر نقل بيانات خارج سحابة أو منطقة.",
          en: "Price of transferring data out of cloud or region.",
        },
      },
      {
        term: "كلفة الوحدة (Unit Cost)",
        definition: {
          ar: "كلفة سحابة لكل طلب أو مستخدم أو معاملة.",
          en: "Cloud cost per request, user, or transaction.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Mixed pricing total\nprint(round(4*730*0.06 + 8*40*0.10 + 2*100*0.03,2))",
    quiz: [
      {
        questionAr: "حمل قاعدة ثابت سنة كاملة. نموذج تسعير أنسب؟",
        questionEn: "Stable base load for a full year. Best pricing model?",
        optionsAr: [
          "Spot قابل مقاطعة",
          "حجز أو التزام خصم (Reserved/Savings Plan)",
          "عند طلب دائمًا بلا مراجعة",
          "شراء عتاد ذروة",
        ],
        optionsEn: [
          "Interruptible Spot",
          "Reservation or commitment discount",
          "On-demand forever unreviewed",
          "Buy peak hardware",
        ],
        answer: 1,
        explanationAr: "استقرار طويل يستحق خصم التزام.",
        explanationEn: "Long stability earns commitment discount.",
      },
      {
        questionAr: "معالجة دفعات ليلية تقبل إعادة عند مقاطعة. النموذج؟",
        questionEn:
          "Nightly batch processing accepting restart on interruption. Model?",
        optionsAr: [
          "التزام ثلاث سنوات",
          "قاعدة إنتاج وحيدة",
          "Spot بسعة فائضة رخيصة",
          "أرشيف تخزين",
        ],
        optionsEn: [
          "Three-year commitment",
          "Sole production database",
          "Spot cheap spare capacity",
          "Storage archive",
        ],
        answer: 2,
        explanationAr: "قابلية مقاطعة تشتري أدنى سعر.",
        explanationEn: "Interruptibility buys the lowest price.",
      },
      {
        questionAr: "بيئة تجربة منسية تعمل شهرًا بفاتورة صامتة. الوقاية؟",
        questionEn:
          "Forgotten experiment environment runs a month with silent bill. Prevention?",
        optionsAr: [
          "إلغاء مراقبة كلفة",
          "حساب أكبر",
          "إخفاء فاتورة",
          "ميزانية وتنبيه ووسم مالك وإيقاف أو انتهاء آلي",
        ],
        optionsEn: [
          "Cancel cost monitoring",
          "Bigger account",
          "Hide the bill",
          "Budget, alert, owner tag, automatic shutdown or expiry",
        ],
        answer: 3,
        explanationAr: "حوكمة آلية تمنع نسيانًا بشريًا من فوترة دائمة.",
        explanationEn:
          "Automatic governance prevents human forgetfulness billing permanently.",
      },
      {
        questionAr: "فاتورة صعدت وكلفة طلب شراء انخفضت وإيراد صعد أكثر. الحكم؟",
        questionEn:
          "Bill rose, cost per order fell, revenue rose more. Verdict?",
        optionsAr: [
          "نمو صحي بكلفة وحدة متحسنة لا مشكلة خفض عاجلة",
          "كارثة كلفة حتمًا",
          "إيقاف منتج",
          "حذف نسخ توفر",
        ],
        optionsEn: [
          "Healthy growth with improving unit cost, not an urgent cutting problem",
          "Certain cost disaster",
          "Stop the product",
          "Delete availability copies",
        ],
        answer: 0,
        explanationAr: "كلفة وحدة وقيمة أصدق من فاتورة إجمالية وحدها.",
        explanationEn: "Unit cost and value are truer than total bill alone.",
      },
    ],
  },
  {
    slug: "backup-dr-migration",
    titleAr:
      "النسخ والتعافي والهجرة (Backup, DR & Migration): نجاة من كارثة وانتقال بلا انقطاع",
    titleEn:
      "Backup, disaster recovery, and migration: surviving disaster and moving without outage",
    summaryAr:
      "كارثة سحابية قد تكون حذفًا خاطئًا أو فدية أو سقوط منطقة أو إغلاق حساب. نعرّف هدف زمن استعادة RTO وهدف نقطة استعادة RPO، واستراتيجيات تعافٍ من نسخ احتياطي إلى موقع دافئ إلى نشط-نشط، وقاعدة نسخ 3-2-1، واختبار استعادة دوري. ثم هجرة أنظمة للسحابة باستراتيجيات 6R: إعادة استضافة أو منصة أو معمارية أو شراء أو إيقاف أو إبقاء، بخطة قطع وتراجع.",
    summaryEn:
      "A cloud disaster can be accidental deletion, ransomware, region loss, or account closure. We define recovery time objective (RTO) and recovery point objective (RPO), recovery strategies from backup to warm standby to active-active, the 3-2-1 backup rule, and periodic restore testing. Then migrating systems to cloud with the 6R strategies—rehost, replatform, refactor, repurchase, retire, retain—with cutover and rollback plans.",
    duration: "65 دقيقة",
    source: "https://aws.amazon.com/disaster-recovery/",
    prerequisitesAr: [
      "دروس سابقة: تخزين ونسخ ومناطق وتكلفة.",
      "فكرة نسخة احتياطية واستعادة أساسية.",
      "لا حساب مطلوب؛ خطط وحسابات أهداف توضيحية.",
    ],
    prerequisitesEn: [
      "Previous lessons: storage, replication, regions, cost.",
      "Basic backup and restore idea.",
      "No account needed; plans and objective calculations are illustrative.",
    ],
    objectivesAr: [
      "تعريف RTO وRPO وربطهما بقرار عمل وكلفة تعافٍ.",
      "اختيار استراتيجية تعافٍ: نسخ، إضاءة تجريبية، دافئ، نشط-نشط.",
      "تطبيق قاعدة 3-2-1 واختبار استعادة كامل مقاس زمن.",
      "تصنيف أنظمة هجرة باستراتيجيات 6R وأولوية موجات.",
      "خطة قطع هجرة بتراجع وفحص بيانات وتواصل مستخدمين.",
    ],
    objectivesEn: [
      "Define RTO and RPO and tie them to business decision and recovery cost.",
      "Choose recovery strategy: backup, pilot light, warm standby, active-active.",
      "Apply the 3-2-1 rule and full timed restore testing.",
      "Classify migration systems by 6R strategies and wave priority.",
      "Plan migration cutover with rollback, data verification, and user communication.",
    ],
    explanationAr: [
      "هدف زمن الاستعادة (Recovery Time Objective — RTO) أقصى زمن توقف مقبول بعد كارثة: ساعة أو يوم أو دقائق. هدف نقطة الاستعادة (Recovery Point Objective — RPO) أقصى فقدان بيانات مقبول بزمن: نسخة كل ساعة تعني فقدان ساعة عمل أسوأ حال. الهدفان قرار عمل بكلفة: RTO دقائق وRPO صفر يتطلبان نسخًا متزامنًا وبنية مكررة غالية؛ نسخ يومية رخيصة تعني يوم فقدان وتوقف أطول.",
      "استراتيجيات تعافٍ متدرجة كلفة وسرعة: نسخ احتياطي واستعادة عند كارثة أرخص وأبطأ؛ إضاءة تجريبية (Pilot Light) نواة بيانات منسوخة وخدمات تطلق عند حادث؛ موقع دافئ (Warm Standby) نسخة مصغرة عاملة تتوسع عند تحويل؛ نشط-نشط (Active-Active) منطقتان تخدم حركة معًا وتتحمل سقوط إحداهما فورًا بأعلى كلفة وتعقيد اتساق بيانات. اختر بكلفة ساعة توقف حقيقية لا خوف مجرد.",
      "قاعدة 3-2-1: ثلاث نسخ بيانات، على وسيطين مختلفين، واحدة خارج موقع أو حساب منفصل؛ حديثًا نسخة غير قابلة حذف أو غير متصلة ضد فدية. نسخ آلية مجدولة باحتفاظ متدرج يومي وأسبوعي وشهري تحمي من حذف اكتشف متأخرًا. اختبار استعادة كامل في بيئة معزولة دوريًا يقيس زمنًا فعليًا ويكشف نسخًا فاسدة أو صلاحيات ناقصة أو خطوات منسية قبل كارثة حقيقية.",
      "هجرة للسحابة استراتيجيات 6R لكل نظام: إعادة استضافة (Rehost) نقل كما هو بسرعة؛ إعادة منصة (Replatform) تحسينات مدارة خفيفة كقاعدة مدارة؛ إعادة معمارية (Refactor) بناء سحابي أصيل بكلفة ووقت؛ إعادة شراء (Repurchase) استبدال بـSaaS؛ إيقاف (Retire) نظام لا يحتاجه أحد؛ إبقاء (Retain) محليًا لقيد أو توقيت. موجات هجرة تبدأ منخفض مخاطرة لتتعلم، وحرج لاحقًا بخبرة متراكمة.",
    ],
    explanationEn: [
      "Recovery time objective (RTO) is maximum acceptable downtime after disaster: an hour, a day, or minutes. Recovery point objective (RPO) is maximum acceptable data loss in time: hourly backups mean losing an hour of work worst case. Both are business decisions with cost: minutes RTO and zero RPO require synchronous replication and expensive duplicated infrastructure; cheap daily backups mean a day of loss and longer downtime.",
      "Recovery strategies grade by cost and speed: backup and restore on disaster is cheapest and slowest; pilot light keeps a replicated data core with services launched on incident; warm standby is a scaled-down running copy expanding on failover; active-active serves traffic from two regions together surviving one's loss instantly at highest cost and data-consistency complexity. Choose by real cost of an hour's downtime, not abstract fear.",
      "The 3-2-1 rule: three data copies, on two different media, one offsite or in a separate account; modernly, an undeletable or offline copy against ransomware. Scheduled automatic backups with tiered daily, weekly, monthly retention protect against late-discovered deletion. Periodic full restore testing in an isolated environment measures real time and reveals corrupt backups, missing permissions, or forgotten steps before a real disaster.",
      "Cloud migration has 6R strategies per system: rehost as-is quickly; replatform with light managed improvements like a managed database; refactor cloud-native at cost and time; repurchase replacing with SaaS; retire a system nobody needs; retain on-premises for constraint or timing. Migration waves start low-risk to learn, critical later with accumulated experience.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار تعافٍ بكلفة ساعة توقف",
          en: "Choosing recovery by cost of a downtime hour",
        },
        paragraphs: {
          ar: [
            "متجر يخسر 5000 دولار بساعة توقف ذروة ويقبل فقدان دقائق طلبات: موقع دافئ أو نشط-نشط ونسخ شبه متزامن يبرر كلفته. موقع محتوى داخلي توقفه يوم مزعج لا كارثي: نسخ واستعادة تكفي. اسأل عملًا: كم تكلف ساعة؟ كم بيانات فقدان مقبول؟ ثم اشتر استراتيجية تطابق إجابة لا أقصى تقنية متاحة.",
            "وثق أهدافًا لكل نظام لا هدفًا واحدًا لكل شركة؛ دفع وطلبات أشد من تقارير وأرشيف. تعافٍ موحد أقصى لكل شيء إسراف، وموحد أدنى لكل شيء مخاطرة بحرج.",
          ],
          en: [
            "A store losing $5,000 per peak downtime hour and accepting minutes of order loss justifies warm standby or active-active with near-synchronous replication. An internal content site whose day outage is annoying, not catastrophic, suffices with backup and restore. Ask the business: what does an hour cost, how much data loss is acceptable? Then buy the strategy matching the answer, not the maximum available technology.",
            "Document objectives per system, not one target for the whole company; payments and orders are stricter than reports and archives. Uniform maximum recovery for everything is waste; uniform minimum is risk to the critical.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Recovery strategy cost vs downtime risk sketch\nstrategies=[('backup-restore',100,24),('pilot-light',400,4),('warm-standby',1200,0.5),('active-active',4000,0.05)]\nhour_cost=5000\nfor name,monthly,rto_h in strategies:\n    print(name,'monthly $',monthly,'worst downtime loss $',int(rto_h*hour_cost))",
          explanation: {
            ar: "مقارنة كلفة استراتيجية بخسارة توقف متوقعة.",
            en: "Comparing strategy cost with expected downtime loss.",
          },
          expectedOutput:
            "backup-restore monthly $ 100 worst downtime loss $ 120000\npilot-light monthly $ 400 worst downtime loss $ 20000\nwarm-standby monthly $ 1200 worst downtime loss $ 2500\nactive-active monthly $ 4000 worst downtime loss $ 250",
        },
        table: {
          title: {
            ar: "قرار: استراتيجية تعافٍ",
            en: "Decision: recovery strategy",
          },
          headers: {
            ar: ["النظام", "الاستراتيجية", "التعليل"],
            en: ["System", "Strategy", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "دفع وطلبات ذروة",
                "نشط-نشط أو دافئ سريع",
                "ساعة توقف أغلى من بنية مكررة",
              ],
              cellsEn: [
                "Peak payments and orders",
                "Active-active or fast warm",
                "Downtime hour costlier than duplicated infra",
              ],
            },
            {
              cellsAr: [
                "موقع محتوى داخلي",
                "نسخ واستعادة",
                "توقف يوم مقبول بكلفة أدنى",
              ],
              cellsEn: [
                "Internal content site",
                "Backup and restore",
                "Day outage acceptable at lowest cost",
              ],
            },
            {
              cellsAr: [
                "تطبيق مهم متوسط",
                "إضاءة تجريبية أو دافئ مصغر",
                "توازن سرعة وكلفة تشغيل",
              ],
              cellsEn: [
                "Medium-important app",
                "Pilot light or scaled warm",
                "Balance of speed and running cost",
              ],
            },
            {
              cellsAr: [
                "أرشيف امتثال",
                "نسخ مقفلة منطقة ثانية",
                "احتفاظ وسلامة قبل سرعة",
              ],
              cellsEn: [
                "Compliance archive",
                "Locked backups, second region",
                "Retention and integrity before speed",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نسخ داخل منطقة واحدة لا تنجو سقوطها",
            en: "Note: backups inside one region do not survive its loss",
          },
          body: {
            ar: "كارثة منطقة أو حساب تحتاج نسخة منطقة أو حساب منفصل؛ تكرار AZ يحمي مركزًا لا إقليمًا كاملًا.",
            en: "A region or account disaster needs a copy in a separate region or account; AZ redundancy protects a center, not a whole territory.",
          },
        },
      },
      {
        title: {
          ar: "هجرة بموجات 6R وخطة قطع",
          en: "Migration in 6R waves with cutover plan",
        },
        paragraphs: {
          ar: [
            "جرد أنظمة واعتماديات وبيانات وحساسية، صنف كلًا بـ6R، ورتب موجات: تجريبي منخفض مخاطرة يبني مهارات وأدوات، ثم أنظمة متوسطة، ثم حرجة مترابطة أخيرًا. نقل بيانات ضخمة قد يحتاج نسخًا تدريجيًا ومزامنة حتى لحظة قطع قصيرة بدل توقف أيام. اختبار أداء وأمن في سحابة قبل قطع فعلي بمستخدمين تجريبيين.",
            "خطة قطع مكتوبة: زمن، مسؤولون، خطوات، فحوص بيانات وعدد سجلات ومجاميع، تواصل مستخدمين، ومعايير تراجع صريحة وآخر لحظة تراجع آمنة. هجرة بلا تراجع مجرب مقامرة بعمل قائم.",
          ],
          en: [
            "Inventory systems, dependencies, data, and sensitivity; classify each by 6R; order waves: low-risk pilot building skills and tools, then medium systems, then critical interdependent last. Huge data transfer may need gradual copying and sync until a short cutover moment instead of days of downtime. Performance and security testing in cloud before real cutover with pilot users.",
            "A written cutover plan: time, owners, steps, data checks with record counts and checksums, user communication, explicit rollback criteria and last safe rollback moment. Migration without rehearsed rollback gambles a running business.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Migration wave plan sketch\ncat > migration.txt <<'EOF'\nwave 1 pilot: internal wiki -> repurchase SaaS\nwave 2: store web -> rehost, DB -> replatform managed\nwave 3: payments -> refactor gradually, strict tests\nretain: factory control local (latency), retire: old reports\ncutover: sync data, freeze writes 30m, verify counts, rollback ready\nEOF\ncat migration.txt",
          explanation: {
            ar: "خطة موجات هجرة بتصنيف 6R وقطع وتراجع.",
            en: "Migration wave plan with 6R classification, cutover, and rollback.",
          },
          expectedOutput: "wave 1 pilot: internal wiki -> repurchase SaaS",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اهجر لتتعلم ثم حسّن",
            en: "Tip: migrate to learn, then improve",
          },
          body: {
            ar: "إعادة استضافة سريعة تخرج من مركز بيانات مهدد، ثم إعادة منصة ومعمارية تدريجيًا ببيانات استخدام حقيقية؛ كمال معماري قبل أي نقل قد يؤجل سنوات.",
            en: "Fast rehost exits a threatened data center, then replatform and refactor gradually with real usage data; architectural perfection before any move can delay years.",
          },
        },
      },
      {
        title: {
          ar: "اختبار استعادة يقيس حقيقة لا وعدًا",
          en: "Restore testing measures truth, not promises",
        },
        paragraphs: {
          ar: [
            "تمرين استعادة دوري: اختر نسخة، استعد في حساب معزول، شغل تطبيقًا، تحقق سجلات وطلبات عينة، قس زمنًا من إعلان لكامل خدمة، ووثق فجوات. تمرين مفاجئ جزئيًا يكشف اعتمادًا على شخص أو صلاحية أو سر منسي. نتيجة تمرين تحدث RTO واقعيًا أو تحسن أتمتة حتى يطابق وعد عمل.",
            "احتفاظ متدرج يحمي من فساد صامت اكتشف بعد أسابيع: نسخة أمس قد تحمل فسادًا، ونسخة شهر مضى نظيفة. حذف نسخ قديمة بسياسة قانون وكلفة لا حماس توفير أعمى.",
          ],
          en: [
            "Periodic restore exercise: pick a backup, restore into an isolated account, run the app, verify records and sample orders, measure time from declaration to full service, document gaps. A partly surprise exercise reveals dependence on a person, permission, or forgotten secret. Exercise results update realistic RTO or improve automation until it matches the business promise.",
            "Tiered retention protects against silent corruption discovered weeks later: yesterday's backup may carry corruption, last month's is clean. Delete old backups by legal and cost policy, not blind saving enthusiasm.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Restore drill record\ncat > drill.txt <<'EOF'\nbackup date: 2026-12-27 02:00\nrestore target: isolated account\napp checks: login, sample order, payment sandbox\nmeasured RTO: 47 min (target 60)  RPO: 55 min (target 60)\ngaps: one secret missing -> added to runbook\nEOF\ncat drill.txt",
          explanation: {
            ar: "سجل تمرين استعادة بزمن مقاس وفجوات وإصلاح.",
            en: "Restore drill record with measured time, gaps, and fix.",
          },
          expectedOutput: "measured RTO: 47 min (target 60)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هجرة بلا جرد اعتماديات",
            en: "Warning: migration without dependency inventory",
          },
          body: {
            ar: "نظام يبدو مستقلًا يعتمد خدمة محلية منسية فينكسر عند قطع؛ خريطة اعتماديات وحركة شبكية قبل موجات.",
            en: "A seemingly independent system depends on a forgotten local service and breaks at cutover; dependency and network-traffic map before waves.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ احتياطي بلا اختبار استعادة",
          en: "Mistake: backup without restore testing",
        },
        body: {
          ar: "فساد أو صلاحية ناقصة يكتشف يوم كارثة؛ تمرين دوري مقاس.",
          en: "Corruption or missing permission discovered on disaster day; periodic timed exercise.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: RTO صفر لكل الأنظمة",
          en: "Mistake: zero RTO for every system",
        },
        body: {
          ar: "كلفة نشط-نشط لأرشيف إسراف؛ أهداف بحسب كلفة توقف نظام.",
          en: "Active-active cost for an archive is waste; objectives by system downtime cost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة معمارية كل شيء قبل هجرة",
          en: "Mistake: refactoring everything before migrating",
        },
        body: {
          ar: "تأجيل سنوات ومخاطرة كبيرة؛ موجات تبدأ بسيطًا وتتعلم.",
          en: "Years of delay and large risk; waves start simple and learn.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حدد RTO وRPO لثلاثة أنظمة",
          en: "Exercise: set RTO and RPO for three systems",
        },
        prompt: {
          ar: "دفع متجر، موقع محتوى، أرشيف فواتير امتثال. حدد RTO وRPO واستراتيجية تعافٍ لكل معللًا بكلفة توقف وفقدان.",
          en: "Store payments, content site, compliance invoice archive. Set RTO, RPO, and recovery strategy for each, justified by downtime and loss cost.",
        },
        requirements: {
          ar: ["أهداف مختلفة بحسب حرجية لا رقم موحد."],
          en: ["Different objectives by criticality, not one uniform number."],
        },
        hint: {
          ar: "ساعة توقف وفقدان بيانات لكل نظام يقودان استراتيجية.",
          en: "Downtime hour and data loss per system drive strategy.",
        },
        solution: {
          language: "bash",
          code: "cat > objectives.txt <<'EOF'\npayments: RTO 15m RPO 1m -> warm/active, near-sync\ncontent:  RTO 24h RPO 24h -> backup-restore\narchive:  RTO 72h RPO 0 locked -> locked copies region 2\nEOF\ncat objectives.txt",
          explanation: {
            ar: "أهداف متدرجة توازن كلفة تعافٍ وقيمة نظام.",
            en: "Graded objectives balance recovery cost and system value.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنف هجرة 6R",
          en: "Exercise: classify 6R migration",
        },
        prompt: {
          ar: "ويكي داخلي، متجر ويب، قاعدة قديمة، تقارير لا يستخدمها أحد، تحكم مصنع فوري، بريد شركة. صنف كلًا باستراتيجية 6R وعلل.",
          en: "Internal wiki, web store, legacy database, reports nobody uses, instant factory control, company email. Classify each with a 6R strategy and justify.",
        },
        requirements: {
          ar: ["ستة تصنيفات معللة بمخاطرة وقيد وقيمة."],
          en: ["Six classifications justified by risk, constraint, and value."],
        },
        hint: {
          ar: "شراء جاهز، استضافة، منصة، إيقاف، إبقاء خيارات لا هجرة واحدة.",
          en: "Repurchase, rehost, replatform, retire, retain are options, not one migration.",
        },
        solution: {
          language: "bash",
          code: "cat > 6r.txt <<'EOF'\nwiki -> repurchase SaaS\nstore web -> rehost then refactor gradually\nlegacy DB -> replatform managed\nunused reports -> retire\nfactory control -> retain local\nemail -> repurchase SaaS\nEOF\ncat 6r.txt",
          explanation: {
            ar: "تصنيف 6R يمنع نقل كل شيء بالأسلوب نفسه.",
            en: "6R classification prevents moving everything the same way.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RTO زمن توقف مقبول وRPO فقدان بيانات مقبول بقرار عمل.",
      "استراتيجيات تعافٍ تتدرج كلفة وسرعة من نسخ لنشط-نشط.",
      "3-2-1 وقفل وفصل حساب واختبار استعادة حماية نسخ حقيقية.",
      "هجرة 6R بموجات منخفضة مخاطرة أولًا وحرجة بخبرة لاحقًا.",
      "قطع مكتوب بفحص بيانات ومعايير تراجع مجربة.",
    ],
    takeawaysEn: [
      "RTO is acceptable downtime, RPO acceptable data loss, by business decision.",
      "Recovery strategies grade cost and speed from backup to active-active.",
      "3-2-1, locks, account separation, and restore tests are real backup protection.",
      "6R migration in waves: low-risk first, critical later with experience.",
      "Written cutover with data checks and rehearsed rollback criteria.",
    ],
    glossary: [
      {
        term: "هدف زمن الاستعادة (RTO)",
        definition: {
          ar: "أقصى زمن توقف مقبول بعد كارثة.",
          en: "Maximum acceptable downtime after disaster.",
        },
      },
      {
        term: "هدف نقطة الاستعادة (RPO)",
        definition: {
          ar: "أقصى فقدان بيانات مقبول مقاسًا بزمن.",
          en: "Maximum acceptable data loss measured in time.",
        },
      },
      {
        term: "موقع دافئ (Warm Standby)",
        definition: {
          ar: "نسخة مصغرة عاملة تتوسع عند تحويل كارثة.",
          en: "Scaled-down running copy expanding on disaster failover.",
        },
      },
      {
        term: "إضاءة تجريبية (Pilot Light)",
        definition: {
          ar: "نواة بيانات منسوخة وخدمات تطلق عند حادث.",
          en: "Replicated data core with services launched on incident.",
        },
      },
      {
        term: "إعادة الاستضافة (Rehost)",
        definition: {
          ar: "نقل نظام كما هو للسحابة بسرعة دون تغيير.",
          en: "Moving a system as-is to cloud quickly without change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Downtime loss by RTO hours at $5000/h\nfor h in [24,4,0.5]: print(h,'h -> $',int(h*5000))",
    quiz: [
      {
        questionAr: "نسخ كل ساعة تعني أسوأ فقدان بيانات؟",
        questionEn: "Hourly backups mean worst-case data loss of?",
        optionsAr: [
          "صفر فقدان دائمًا",
          "يوم كامل",
          "نحو ساعة عمل (RPO ساعة)",
          "شهر",
        ],
        optionsEn: [
          "Zero loss always",
          "A full day",
          "About one hour of work (RPO one hour)",
          "A month",
        ],
        answer: 2,
        explanationAr: "RPO يطابق فاصل نسخ أو نسخ متزامن.",
        explanationEn: "RPO matches backup interval or replication sync.",
      },
      {
        questionAr:
          "موقع داخلي توقفه يوم مقبول وكلفة تعافٍ دنيا مطلوبة. الاستراتيجية؟",
        questionEn:
          "Internal site, day outage acceptable, minimum recovery cost required. Strategy?",
        optionsAr: [
          "نشط-نشط منطقتين",
          "موقع دافئ ضخم",
          "بلا نسخ",
          "نسخ احتياطي واستعادة عند كارثة",
        ],
        optionsEn: [
          "Active-active two regions",
          "Huge warm standby",
          "No backups",
          "Backup and restore on disaster",
        ],
        answer: 3,
        explanationAr: "أهداف متواضعة تشتري استراتيجية رخيصة كافية.",
        explanationEn: "Modest objectives buy a cheap sufficient strategy.",
      },
      {
        questionAr: "نظام لا يستخدمه أحد في خطة هجرة. تصنيف 6R؟",
        questionEn:
          "A system nobody uses in a migration plan. 6R classification?",
        optionsAr: [
          "إيقاف (Retire) بدل دفع نقل وتشغيل",
          "إعادة معمارية كاملة",
          "نشط-نشط",
          "إبقاء أبدي",
        ],
        optionsEn: [
          "Retire instead of paying to move and run it",
          "Full refactor",
          "Active-active",
          "Retain forever",
        ],
        answer: 0,
        explanationAr: "أرخص هجرة نظام يلغى بأمان.",
        explanationEn: "The cheapest migration is a system safely retired.",
      },
      {
        questionAr: "نسخ لم تُختبر استعادتها قط ووقعت كارثة. الدرس؟",
        questionEn:
          "Backups never restore-tested and disaster struck. The lesson?",
        optionsAr: [
          "نسخ أكثر بلا اختبار يكفي",
          "نسخة غير مختبرة أمل؛ تمرين استعادة دوري مقاس واجب",
          "إلغاء نسخ",
          "لوم مزود فقط",
        ],
        optionsEn: [
          "More untested backups suffice",
          "An untested backup is hope; periodic timed restore exercise is mandatory",
          "Cancel backups",
          "Blame provider only",
        ],
        answer: 1,
        explanationAr: "اختبار يكشف فسادًا وصلاحيات وفجوات قبل كارثة.",
        explanationEn:
          "Testing reveals corruption, permissions, and gaps before disaster.",
      },
    ],
  },
];
