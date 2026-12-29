import type { CourseLesson } from "@/data/course-types";

export const cloudSecurityUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "cloud-data-protection-encryption",
    titleAr:
      "حماية البيانات والتشفير (Data Protection & Encryption): تصنيف ومفاتيح وتخزين لا يتسرب",
    titleEn:
      "Data protection and encryption: classification, keys, and storage that does not leak",
    summaryAr:
      "البيانات هي الغنيمة النهائية لكل اختراق سحابي. درس حماية البيانات: تصنيف (Classification) يقرر مستوى الحماية، تشفير أثناء النقل والسكون (In Transit / At Rest) بمفاتيح مُدارة (KMS) وتشفير مغلف (Envelope Encryption)، منع التخزين العام، روابط موقعة مؤقتة (Presigned URLs)، ومنع فقدان البيانات (DLP) ونسخ احتياطي لا يموت مع الحادث.",
    summaryEn:
      "Data is the final prize of every cloud breach. This lesson covers data protection: classification deciding protection level, encryption in transit and at rest with managed keys (KMS) and envelope encryption, blocking public storage, temporary presigned URLs, data-loss prevention (DLP), and backups that survive the incident.",
    duration: "70 دقيقة",
    source:
      "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html",
    prerequisitesAr: [
      "الدروس السابقة: هوية وحسابات وشبكة؛ هنا نحمي ما تسعى إليه الهجمات أصلًا: البيانات.",
      "أخلاقية: اعمل على بياناتك ومختبرك؛ لا تفتح تخزينًا لا تملكه بدعوى الفحص.",
    ],
    prerequisitesEn: [
      "Previous lessons: identity, accounts, network; here we protect what attacks ultimately seek: data.",
      "Ethics: work on your data and lab; never open storage you do not own claiming to inspect.",
    ],
    objectivesAr: [
      "تصنيف البيانات لمستويات تقرر التشفير والوصول والاحتفاظ.",
      "شرح التشفير المغلف ودور خدمة إدارة المفاتيح KMS وتدوير المفاتيح.",
      "إغلاق التخزين العام بنيويًا ومشاركة ملفات بروابط موقعة قصيرة العمر.",
      "تطبيق منع فقدان بيانات DLP يكشف الأسرار والبيانات الحساسة في التخزين.",
      "تصميم نسخ احتياطي مشفر معزول مجرب الاستعادة ضد الحذف والفدية.",
    ],
    objectivesEn: [
      "Classify data into levels deciding encryption, access, and retention.",
      "Explain envelope encryption, the KMS role, and key rotation.",
      "Close public storage structurally and share files via short-lived presigned URLs.",
      "Apply DLP that discovers secrets and sensitive data in storage.",
      "Design encrypted, isolated, restore-tested backups against deletion and ransomware.",
    ],
    explanationAr: [
      "لا تحمى كل البيانات بالدرجة نفسها لأنها ليست بالخطورة نفسها. التصنيف (Classification) يقسمها: عامة (موقع تسويقي)، داخلية (وثائق فريق)، سرية (بيانات عملاء)، شديدة الحساسية (دفع وصحة وهويات). كل مستوى يفرض تشفيرًا ووصولًا واحتفاظًا ومراقبة مختلفة. بلا تصنيف إما تفرط في حماية التافه وتهمل الخطير، أو تعامل الخطير كتافه حتى التسريب.",
      "التشفير أثناء السكون (At Rest) يحمي الأقراص والنسخ من سرقة الوسائط والوصول غير المصرح للتخزين الخام، والتشفير أثناء النقل (In Transit) بـTLS يحمي البيانات على الأسلاك. التشفير المغلف (Envelope Encryption) يشفّر البيانات بمفتاح بيانات (Data Key) سريع، ويشفّر مفتاح البيانات نفسه بمفتاح رئيسي في خدمة إدارة مفاتيح (KMS: AWS KMS أو Azure Key Vault أو Cloud KMS) لا يغادرها أبدًا، مع تدوير دوري وسجل استخدام لكل عملية فك.",
      "أشهر تسريب سحابي تاريخيًا: حاوية تخزين عامة. العلاج بنيوي لا انتباهي: حظر وصول عام على مستوى الحساب والمنظمة (Block Public Access)، سياسات حاويات ترفض العمومية، وفحص وضعية ينبّه فورًا. والمشاركة المشروعة لملف خاص تكون برابط موقع مؤقت (Presigned URL) ينتهي بدقائق ولعملية واحدة، لا بجعل الحاوية عامة للأبد.",
      "منع فقدان البيانات (DLP) يمسح التخزين بحثًا عن أسرار وأرقام بطاقات وهويات تسللت لأماكن خاطئة، فينبّه أو يعزل قبل أن يجدها مهاجم. والنسخ الاحتياطي جزء من حماية البيانات لا رفاهية تشغيل: نسخ مشفرة في حساب منفصل، قفل احتفاظ (Retention Lock) يمنع حذفها حتى بصلاحيات مسروقة، واستعادة مجربة دوريًا لأن نسخة لم تُستعد يومًا أمل لا خطة.",
    ],
    explanationEn: [
      "Not all data deserves equal protection because it is not equally dangerous. Classification divides it: public (marketing site), internal (team docs), confidential (customer data), highly sensitive (payment, health, identities). Each level imposes different encryption, access, retention, and monitoring. Without classification you either over-protect trivia and neglect the dangerous, or treat the dangerous as trivia until the leak.",
      "Encryption at rest protects disks and copies from media theft and raw-storage access; encryption in transit with TLS protects data on wires. Envelope encryption encrypts data with a fast data key, then encrypts that data key with a master key inside a key management service (KMS: AWS KMS, Azure Key Vault, or Cloud KMS) that never leaves it, with periodic rotation and a usage log for every decrypt.",
      "The most famous cloud leak in history: a public storage bucket. The cure is structural, not attentional: block public access at account and organization level, bucket policies refusing public access, and posture scanning alerting instantly. Legitimate sharing of a private file uses a presigned URL expiring in minutes for one operation, not making the bucket public forever.",
      "Data-loss prevention (DLP) scans storage for secrets, card numbers, and identities that slipped into wrong places, alerting or quarantining before an attacker finds them. Backup is part of data protection, not operational luxury: encrypted copies in a separate account, retention lock preventing deletion even with stolen rights, and periodically tested restores—because a backup never restored is hope, not a plan.",
    ],
    sections: [
      {
        title: {
          ar: "التصنيف أولًا: حماية على قدر الخطورة",
          en: "Classification first: protection proportional to danger",
        },
        paragraphs: {
          ar: [
            "ابدأ بجرد: أين تعيش بيانات العملاء فعلًا؟ قواعد وتخزين ونسخ وسجلات وبيئات اختبار منسية. صنّف كل مخزن ووسمه بمستواه ومالكه. مخزن بلا تصنيف يعامل كسري حتى يثبت العكس، لأن المجهول في الأمن يُفترض خطرًا لا بريئًا.",
            "لكل مستوى قواعد مكتوبة: السرية تُشفّر بمفتاح مخصص وتصلها أدوار مسماة وتُراقب كل قراءة جماعية؛ العامة تنشر عبر CDN بلا بيانات شخصية. القواعد المكتوبة تتحول لحواجز وفحوص آلية، وإلا بقي التصنيف ملصقًا تجميليًا.",
          ],
          en: [
            "Start with inventory: where does customer data actually live? Databases, storage, copies, logs, forgotten test environments. Classify and tag each store with level and owner. An unclassified store is treated as confidential until proven otherwise, because in security the unknown is assumed dangerous, not innocent.",
            "Each level gets written rules: confidential data encrypted with a dedicated key, reached by named roles, with bulk reads monitored; public data served via CDN with no personal data. Written rules become guardrails and automated checks, or classification stays a cosmetic sticker.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تصنيف بيانات -> ضوابط مطلوبة\nlevels = {\n    "public":       ["CDN ok", "no personal data"],\n    "internal":     ["SSO access", "encrypt at rest"],\n    "confidential": ["dedicated KMS key", "named roles",\n                     "bulk-read alerts"],\n    "restricted":   ["HSM-backed key", "approval access",\n                     "DLP scanning", "retention lock"],\n}\nfor level, controls in levels.items():\n    print(level, "->", ", ".join(controls))',
          explanation: {
            ar: "كل مستوى تصنيف يقابله ضوابط مكتوبة قابلة للأتمتة.",
            en: "Each classification level maps to written, automatable controls.",
          },
          expectedOutput:
            "public -> CDN ok, no personal data\ninternal -> SSO access, encrypt at rest\nconfidential -> dedicated KMS key, named roles, bulk-read alerts\nrestricted -> HSM-backed key, approval access, DLP scanning, retention lock",
        },
        table: {
          title: {
            ar: "قرار: أي حماية لأي بيانات؟",
            en: "Decision: which protection for which data?",
          },
          headers: {
            ar: ["المستوى", "أمثلة", "ضوابط إلزامية"],
            en: ["Level", "Examples", "Mandatory controls"],
          },
          rows: [
            {
              cellsAr: [
                "عامة",
                "صور موقع وتوثيق",
                "CDN، بلا بيانات شخصية، سلامة نشر",
              ],
              cellsEn: [
                "Public",
                "Site images, docs",
                "CDN, no personal data, publish integrity",
              ],
            },
            {
              cellsAr: [
                "داخلية",
                "وثائق فريق وخطط",
                "SSO، تشفير سكون، وصول بالدور",
              ],
              cellsEn: [
                "Internal",
                "Team docs, plans",
                "SSO, encryption at rest, role access",
              ],
            },
            {
              cellsAr: [
                "سرية",
                "بيانات عملاء وطلبات",
                "مفتاح KMS مخصص، أدوار مسماة، تنبيه قراءة جماعية",
              ],
              cellsEn: [
                "Confidential",
                "Customer data, orders",
                "Dedicated KMS key, named roles, bulk-read alerts",
              ],
            },
            {
              cellsAr: [
                "شديدة الحساسية",
                "دفع وصحة وهويات",
                "مفتاح HSM، وصول بموافقة، DLP، قفل احتفاظ",
              ],
              cellsEn: [
                "Restricted",
                "Payment, health, identities",
                "HSM key, approval access, DLP, retention lock",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بيانات اختبار من إنتاج حقيقي بيانات سرية",
            en: "Note: test data copied from real production is confidential data",
          },
          body: {
            ar: "انسخ البنية وولّد بيانات وهمية؛ نسخة إنتاج في بيئة فضفاضة تسريب مؤجل.",
            en: "Copy structure and generate fake data; a production copy in a loose environment is a delayed leak.",
          },
        },
      },
      {
        title: {
          ar: "التشفير المغلف ومفاتيح لا تغادر KMS",
          en: "Envelope encryption and keys that never leave KMS",
        },
        paragraphs: {
          ar: [
            "رحلة التشفير المغلف: تطلب خدمتك مفتاح بيانات من KMS، تشفّر الملف محليًا به، ثم تخزن الملف ومفتاح البيانات المشفر معًا وتمحو النصي من الذاكرة. فك التشفير يعكس الرحلة بطلب KMS يتحقق من هوية الطالب وسياسة المفتاح ويسجل العملية. سرقة الملف وحده بلا صلاحية KMS تعطي مهاجمًا بايتات لا معنى لها.",
            "سياسات المفاتيح ضيقة كسياسات الهوية: دور التطبيق يفك تشفير مفتاح بياناته فقط، ومسؤول المفاتيح لا يقرأ البيانات، وتدوير المفتاح الرئيسي دوري آلي. وفصل واجبات: من يدير المفتاح لا يملك البيانات، ومن يملك البيانات لا يعطّل المفتاح. تعطيل مفتاح أو حذفه بلا حاجز قد يدمر بياناتك بنفسك أسرع من أي مهاجم، فاحمِ الحذف بمهلة وتنبيه وموافقة مزدوجة.",
          ],
          en: [
            "The envelope journey: your service requests a data key from KMS, encrypts the file locally with it, stores file plus encrypted data key together, and wipes the plaintext key from memory. Decryption reverses the journey via a KMS call verifying caller identity and key policy and logging the operation. Stealing the file alone without KMS rights gives an attacker meaningless bytes.",
            "Key policies are as narrow as identity policies: the app role decrypts only its data key, the key admin cannot read data, and master-key rotation is periodic and automatic. Separate duties: who manages the key does not own data; who owns data cannot disable the key. Disabling or deleting a key without guardrails can destroy your data by your own hand faster than any attacker, so protect deletion with delay, alerting, and dual approval.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# افحص وضع مفتاحك (مثال AWS KMS، قراءة فقط)\naws kms list-keys --query 'Keys[].KeyId'\naws kms get-key-rotation-status --key-id alias/app-prod\n# Expect: rotation enabled, key policy names app role only",
          explanation: {
            ar: "تدوير مفعّل وسياسة مفتاح ضيقة علامتا نضج تشفير.",
            en: "Rotation enabled and a narrow key policy are encryption maturity signs.",
          },
          expectedOutput: '"KeyRotationEnabled": true',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: شفّر كل شيء افتراضيًا بحاجز منظمة",
            en: "Tip: encrypt everything by default via org guardrail",
          },
          body: {
            ar: "حاجز يرفض تخزينًا أو قاعدة بلا تشفير يلغي قرارًا بشريًا متكررًا قابلًا للنسيان.",
            en: "A guardrail refusing unencrypted storage or databases removes a repeated forgettable human decision.",
          },
        },
      },
      {
        title: {
          ar: "تخزين لا يتسرب: عمومية محظورة وروابط مؤقتة وDLP",
          en: "Storage that does not leak: public blocked, temporary links, DLP",
        },
        paragraphs: {
          ar: [
            "ثلاث طبقات ضد تسريب التخزين: حظر عمومية بنيوي على مستوى الحساب، سياسة حاوية تسمي الأدوار المسموحة وتشترط تشفير نقل، وفحص وضعية وDLP ينبّه عن عمومية أو أسرار متسللة. طبقة واحدة قد تُنسى في حاوية جديدة؛ ثلاث طبقات من أنواع مختلفة لا تسقط معًا عادة.",
            "روابط موقعة مؤقتة تشارك ملفًا خاصًا بأمان: توقيع بصلاحية هوية، عملية واحدة (قراءة هذا الكائن)، انتهاء بدقائق. رابط مسرّب ضرره ملف واحد لدقائق لا حاوية كاملة للأبد. وسجّل توليد الروابط لبيانات سرية وراقب أنماط التنزيل الجماعي الشاذة.",
          ],
          en: [
            "Three layers against storage leaks: structural public-access block at account level, a bucket policy naming allowed roles and requiring encrypted transport, and posture plus DLP scanning alerting on public access or slipped secrets. One layer may be forgotten on a new bucket; three layers of different kinds rarely fall together.",
            "Presigned URLs share a private file safely: signed by an identity's rights, one operation (read this object), expiry in minutes. A leaked link harms one file for minutes, not a whole bucket forever. Log link generation for confidential data and watch anomalous bulk-download patterns.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# انضباط URL موقّع مسبقًا: كائن واحد، دقائق، عملية واحدة\nshare = {\n    "bucket": "customer-docs-prod",\n    "key": "invoices/2026-12.pdf",\n    "operation": "GET",\n    "expires_seconds": 600,\n}\nassert share["expires_seconds"] <= 900, "link lives too long"\nprint("share ok:", share["key"], "for", share["expires_seconds"], "s")',
          explanation: {
            ar: "رابط مؤقت ضيق بديل آمن عن جعل الحاوية عامة.",
            en: "A narrow temporary link is the safe alternative to a public bucket.",
          },
          expectedOutput: "share ok: invoices/2026-12.pdf for 600 s",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تشفير بلا ضبط وصول لا يمنع التسريب",
            en: "Warning: encryption without access control does not stop leaks",
          },
          body: {
            ar: "هوية مخترقة بصلاحية قراءة تفك التشفير شرعيًا عبر المنصة؛ التشفير والهوية طبقتان متكاملتان.",
            en: "A compromised identity with read rights decrypts legitimately through the platform; encryption and identity are complementary layers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حاوية عامة «لتجربة سريعة»",
          en: "Mistake: public bucket 'for a quick test'",
        },
        body: {
          ar: "المسح الآلي يجدها قبل أن تنتهي التجربة؛ حظر العمومية البنيوي يمنع النسيان.",
          en: "Automated scanning finds it before the test ends; structural public block prevents forgetting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفاتيح تشفير داخل الكود أو بجانب البيانات",
          en: "Mistake: encryption keys in code or beside the data",
        },
        body: {
          ar: "مفتاح مع البيانات المشفرة قفل ومفتاحه معلق عليه؛ KMS يفصل المفتاح عن البيانات والهوية.",
          en: "A key with its encrypted data is a lock with the key hanging on it; KMS separates key from data and identity.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نسخ احتياطي في الحساب نفسه بلا قفل",
          en: "Mistake: backups in the same account without lock",
        },
        body: {
          ar: "هوية مخترقة تحذف الإنتاج والنسخ معًا؛ عزل وقفل احتفاظ واستعادة مجربة هي الحماية.",
          en: "A compromised identity deletes production and backups together; isolation, retention lock, and tested restore are the protection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصنيف مخازن شركة صغيرة",
          en: "Exercise: classify a small company's stores",
        },
        prompt: {
          ar: "مخازن: صور موقع، فواتير عملاء، سجلات تطبيق، نسخ قاعدة بيانات، ملفات رواتب. صنّف كلًا واذكر ضابطين إلزاميين.",
          en: "Stores: site images, customer invoices, app logs, database backups, payroll files. Classify each with two mandatory controls.",
        },
        requirements: {
          ar: [
            "مستوى ومالك لكل مخزن.",
            "ضابطا تشفير ووصول على الأقل للسري فأعلى.",
          ],
          en: [
            "A level and owner per store.",
            "At least encryption and access controls for confidential and above.",
          ],
        },
        hint: {
          ar: "السجلات قد تحمل بيانات سرية متسللة؛ صنّفها بحذر.",
          en: "Logs may carry slipped confidential data; classify cautiously.",
        },
        solution: {
          language: "python",
          code: 'stores = {\n    "site-images": ("public", ["CDN", "no personal data"]),\n    "invoices": ("confidential", ["KMS key", "named roles"]),\n    "app-logs": ("internal", ["SSO", "secret scrubbing"]),\n    "db-backups": ("confidential", ["isolated account",\n                                     "retention lock"]),\n    "payroll": ("restricted", ["approval access", "DLP"]),\n}\nfor name, (level, controls) in stores.items():\n    print(name, level, controls)',
          explanation: {
            ar: "تصنيف بمالك وضوابط يحوّل الحماية من نية إلى قواعد.",
            en: "Classification with owners and controls turns protection from intent into rules.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مشاركة ملف خاص بأمان",
          en: "Exercise: share a private file safely",
        },
        prompt: {
          ar: "عميل يحتاج تنزيل فاتورته PDF من تخزين خاص. صمّم المشاركة دون عمومية، مع انتهاء وسجل وحد تنزيل.",
          en: "A customer needs to download their invoice PDF from private storage. Design sharing without public access, with expiry, logging, and download limits.",
        },
        requirements: {
          ar: [
            "رابط موقع لعملية وكائن واحدين وانتهاء دقائق.",
            "سجل توليد وتنبيه تنزيل جماعي.",
          ],
          en: [
            "Presigned link for one operation and object, expiring in minutes.",
            "Generation logging and bulk-download alerting.",
          ],
        },
        hint: {
          ar: "اسأل: لو تسرب الرابط، ما أقصى ضرر وكم يدوم؟",
          en: "Ask: if the link leaks, what is the maximum harm and how long does it last?",
        },
        solution: {
          language: "bash",
          code: "cat > share-design.txt <<'EOF'\nPrivate bucket, public access blocked at account level\nApp verifies customer owns invoice, then presigns GET\n  for that single object, 10-minute expiry\nLog: who generated, which object, when\nAlert: >50 presigns/hour per identity = investigate\nEOF\ncat share-design.txt",
          explanation: {
            ar: "ضرر تسريب الرابط ملف واحد لدقائق، موثق ومنبّه.",
            en: "A leaked link harms one file for minutes, logged and alerted.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صنّف أولًا: حماية على قدر خطورة البيانات لا درجة واحدة للكل.",
      "تشفير مغلف بمفاتيح KMS لا تغادر خدمتها، مع تدوير وسجل استخدام.",
      "عمومية التخزين محظورة بنيويًا؛ المشاركة بروابط موقعة مؤقتة ضيقة.",
      "DLP يكشف الأسرار المتسللة قبل أن يجدها مهاجم.",
      "نسخ معزولة مقفلة الاحتفاظ ومجربة الاستعادة ضد حذف وفدية.",
    ],
    takeawaysEn: [
      "Classify first: protection proportional to data danger, not one degree for all.",
      "Envelope encryption with KMS keys that never leave the service, plus rotation and usage logs.",
      "Public storage blocked structurally; sharing via narrow temporary presigned URLs.",
      "DLP discovers slipped secrets before an attacker finds them.",
      "Isolated, retention-locked, restore-tested backups against deletion and ransomware.",
    ],
    glossary: [
      {
        term: "تصنيف البيانات (Data Classification)",
        definition: {
          ar: "مستويات خطورة تقرر التشفير والوصول والاحتفاظ.",
          en: "Danger levels deciding encryption, access, and retention.",
        },
      },
      {
        term: "التشفير المغلف (Envelope Encryption)",
        definition: {
          ar: "تشفير بيانات بمفتاح بيانات يشفّره مفتاح رئيسي في KMS.",
          en: "Encrypting data with a data key that a KMS master key encrypts.",
        },
      },
      {
        term: "خدمة إدارة المفاتيح (KMS)",
        definition: {
          ar: "خدمة تحفظ المفاتيح الرئيسية وتدير استخدامها وتدويرها وسجلها.",
          en: "A service holding master keys and managing their use, rotation, and logging.",
        },
      },
      {
        term: "الرابط الموقع المؤقت (Presigned URL)",
        definition: {
          ar: "رابط مشاركة ضيق لعملية وكائن ينتهي بدقائق.",
          en: "A narrow sharing link for one operation and object expiring in minutes.",
        },
      },
      {
        term: "منع فقدان البيانات (DLP)",
        definition: {
          ar: "مسح التخزين عن أسرار وبيانات حساسة في أماكن خاطئة.",
          en: "Scanning storage for secrets and sensitive data in wrong places.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# افحص وضع مفتاحك (مثال AWS KMS، قراءة فقط)\naws kms list-keys --query 'Keys[].KeyId'\naws kms get-key-rotation-status --key-id alias/app-prod\n# Expect: rotation enabled, key policy names app role only",
    quiz: [
      {
        questionAr:
          "ملف مشفر بمفتاح بيانات، ومفتاح البيانات مشفر بمفتاح رئيسي في KMS. سرق مهاجم الملف وحده. النتيجة؟",
        questionEn:
          "A file is encrypted with a data key, and the data key is encrypted by a KMS master key. An attacker steals only the file. Result?",
        optionsAr: [
          "بايتات لا معنى لها؛ فك التشفير يحتاج صلاحية KMS موثقة ومسجلة",
          "يقرأ الملف لأن التشفير شكلي",
          "يفك المفتاح الرئيسي من الملف",
          "يحتاج اسم الحاوية فقط",
        ],
        optionsEn: [
          "Meaningless bytes; decryption needs verified, logged KMS rights",
          "Reads the file because encryption is cosmetic",
          "Extracts the master key from the file",
          "Needs only the bucket name",
        ],
        answer: 0,
        explanationAr:
          "التشفير المغلف يفصل البيانات عن مفتاحها الرئيسي المحمي.",
        explanationEn:
          "Envelope encryption separates data from its protected master key.",
      },
      {
        questionAr: "عميل يحتاج تنزيل فاتورته من تخزين خاص. الحل الآمن؟",
        questionEn:
          "A customer needs to download their invoice from private storage. Safe solution?",
        optionsAr: [
          "جعل الحاوية عامة مؤقتًا",
          "رابط موقع لقراءة كائن واحد ينتهي بدقائق بعد تحقق الملكية",
          "إرسال مفاتيح التخزين للعميل",
          "نسخ الفاتورة لموقع عام دائم",
        ],
        optionsEn: [
          "Make the bucket temporarily public",
          "A presigned read link for one object expiring in minutes after ownership verification",
          "Send the customer storage keys",
          "Copy the invoice to a permanent public site",
        ],
        answer: 1,
        explanationAr: "رابط ضيق مؤقت يحصر ضرر التسريب في ملف ودقائق.",
        explanationEn:
          "A narrow temporary link confines leak harm to one file and minutes.",
      },
      {
        questionAr:
          "هوية مخترقة بصلاحية قراءة بيانات سرية مشفرة في السكون. هل يمنعها التشفير؟",
        questionEn:
          "A compromised identity has read rights to confidential data encrypted at rest. Does encryption stop it?",
        optionsAr: [
          "نعم دائمًا",
          "نعم إن كان المفتاح طويلًا",
          "لا؛ المنصة تفك التشفير شرعيًا لصاحب الصلاحية، فالهوية والتشفير طبقتان متكاملتان",
          "نعم إن أخفي اسم الحاوية",
        ],
        optionsEn: [
          "Yes, always",
          "Yes if the key is long",
          "No; the platform legitimately decrypts for the authorized identity—identity and encryption are complementary layers",
          "Yes if the bucket name is hidden",
        ],
        answer: 2,
        explanationAr: "التشفير يحمي من سرقة الوسائط لا من صلاحية مسروقة.",
        explanationEn:
          "Encryption protects against media theft, not stolen permissions.",
      },
      {
        questionAr:
          "نسخ احتياطية مشفرة في حساب الإنتاج نفسه بلا قفل احتفاظ. الخطر الأكبر؟",
        questionEn:
          "Encrypted backups in the production account itself without retention lock. Biggest risk?",
        optionsAr: [
          "بطء النسخ",
          "كلفة تخزين أعلى",
          "صعوبة تسمية النسخ",
          "هوية مخترقة تحذف الإنتاج والنسخ معًا فتنهار الاستعادة",
        ],
        optionsEn: [
          "Slow backups",
          "Higher storage cost",
          "Difficulty naming backups",
          "A compromised identity deletes production and backups together, collapsing recovery",
        ],
        answer: 3,
        explanationAr: "عزل وقفل واستعادة مجربة تجعل النسخ خطة لا أملًا.",
        explanationEn:
          "Isolation, lock, and tested restore make backups a plan, not hope.",
      },
    ],
  },
  {
    slug: "cloud-secrets-workload-identity",
    titleAr:
      "الأسرار وهوية عبء العمل (Secrets & Workload Identity): لا مفاتيح في الكود أبدًا",
    titleEn: "Secrets and workload identity: no keys in code, ever",
    summaryAr:
      "أشهر باب اختراق سحابي مفتاح منسي في مستودع. درس إدارة الأسرار (Secrets Management): خزائن أسرار (Secret Vaults) وتدوير آلي (Rotation)، هوية عبء عمل (Workload Identity) واتحاد OIDC لخطوط النشر باعتماديات دقائق العمر، مسح أسرار في الكود (Secret Scanning)، وخطة طوارئ عند تسريب سر: إلغاء فوري ثم تحقيق.",
    summaryEn:
      "The most famous cloud intrusion door is a forgotten key in a repo. This lesson covers secrets management: secret vaults and automatic rotation, workload identity and OIDC federation for pipelines with minutes-lived credentials, secret scanning in code, and a leak emergency plan: revoke immediately, then investigate.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html",
    prerequisitesAr: [
      "دروس الهوية والبيانات: أدوار باعتماديات مؤقتة وتشفير بمفاتيح مُدارة.",
      "أخلاقية: أسرارك ومستودعاتك وحساباتك فقط في كل تمرين ومسح.",
    ],
    prerequisitesEn: [
      "Identity and data lessons: roles with temporary credentials, encryption with managed keys.",
      "Ethics: only your secrets, repos, and accounts in every exercise and scan.",
    ],
    objectivesAr: [
      "تخزين الأسرار في خزنة مُدارة بوصول بالهوية وتدوير آلي وسجل استخدام.",
      "استبدال مفاتيح خطوط النشر باتحاد OIDC باعتماديات قصيرة لكل تشغيل.",
      "مسح الكود والمستودعات عن أسرار متسللة قبل الدمج وبعده.",
      "تمييز السر الحقيقي عن الإعداد العادي ومتى لا يحتاج سر أصلًا بفضل الهوية.",
      "تنفيذ خطة تسريب: إلغاء فوري وتدوير وتحقيق في سجل الاستخدام.",
    ],
    objectivesEn: [
      "Store secrets in a managed vault with identity-based access, automatic rotation, and usage logs.",
      "Replace pipeline keys with OIDC federation issuing short credentials per run.",
      "Scan code and repos for slipped secrets before and after merge.",
      "Distinguish real secrets from ordinary config and when identity removes the secret entirely.",
      "Execute a leak plan: immediate revocation, rotation, and usage-log investigation.",
    ],
    explanationAr: [
      "السر (Secret) قيمة تمنح وصولًا: كلمة مرور قاعدة، مفتاح API، رمز توقيع. مكانه الصحيح خزنة أسرار مُدارة (AWS Secrets Manager أو Azure Key Vault أو Google Secret Manager أو HashiCorp Vault): تشفير بمفاتيح KMS، وصول بهوية عبء العمل فقط، سجل لكل قراءة، وتدوير آلي (Rotation) يبدّل القيمة دوريًا دون توقف. سر في متغير بيئة منسي أو ملف إعداد في مستودع قنبلة بصاعق زمني مجهول.",
      "أفضل سر هو الذي لا يوجد: هوية عبء العمل (Workload Identity) تجعل الخادم والدالة والحاوية تثبت هويتها للمنصة فتحصل اعتماديات مؤقتة دون أي قيمة مكتوبة. وخطوط النشر تتصل بالسحابة باتحاد OIDC: يقدم خط النشر رمز هوية قصيرًا من مزوّده، تتحقق السحابة من المستودع والفرع والبيئة، وتصدر اعتماديات دقائق بصلاحية النشر فقط. لا مفتاح طويلًا في أسرار المستودع يسرّب ويعمل للأبد.",
      "مسح الأسرار (Secret Scanning) طبقة كشف لا غنى عنها: فحص قبل الدمج (Pre-commit) وفحص مستودع مستمر يبحث أنماط مفاتيح ورموز، وحظر دفع (Push Protection) يرفض إدخال سر معروف الشكل أصلًا. لكن المسح وحده لا يكفي: سر وصل مستودعًا عامًا يُعتبر مخترقًا فورًا حتى لو حذفته بعد دقيقة، لأن الروبوتات تنسخ أسرع منك.",
      "عند تسريب سر ترتيب الخطوات حياة أو موت: أولًا إلغاء أو تعطيل السر فورًا، ثانيًا تدوير بديل نظيف، ثالثًا تحقيق في سجل استخدام السر منذ إنشائه: من استخدمه ومن أين وماذا لمس. حذف السر من الكود دون إلغائه تجميل لمسرح جريمة ما زالت مفتوحة. وثّق الخطة واختبرها بتمرين تسريب وهمي قبل أن تحتاجها حقيقيًا.",
    ],
    explanationEn: [
      "A secret is a value granting access: a database password, API key, signing token. Its right home is a managed secret vault (AWS Secrets Manager, Azure Key Vault, Google Secret Manager, or HashiCorp Vault): KMS encryption, access by workload identity only, a log of every read, and automatic rotation changing the value periodically without downtime. A secret in a forgotten environment variable or a config file in a repo is a bomb with an unknown timer.",
      "The best secret is the one that does not exist: workload identity lets servers, functions, and containers prove identity to the platform and receive temporary credentials with no written value. Pipelines connect to the cloud via OIDC federation: the pipeline presents a short identity token from its provider, the cloud verifies repo, branch, and environment, and issues minutes-lived deploy-only credentials. No long key in repo secrets to leak and work forever.",
      "Secret scanning is an indispensable detection layer: pre-commit checks and continuous repo scanning hunting key and token patterns, with push protection refusing known-shaped secrets entry entirely. But scanning alone is insufficient: a secret reaching a public repo is compromised instantly even if deleted a minute later, because bots copy faster than you.",
      "When a secret leaks, step order is life or death: first revoke or disable it immediately, second rotate a clean replacement, third investigate its usage log since creation: who used it, from where, touching what. Deleting the secret from code without revoking it is decorating a crime scene still open. Document the plan and test it with a fake-leak drill before needing it for real.",
    ],
    sections: [
      {
        title: {
          ar: "خزنة الأسرار: وصول بالهوية وتدوير وسجل",
          en: "The secret vault: identity access, rotation, and logging",
        },
        paragraphs: {
          ar: [
            "تصميم خزنة سليم: كل سر بمالك وبيئة وصلاحية قراءة لدور عبء عمل واحد، تدوير آلي مجدول، وتنبيه عند قراءة من هوية أو شبكة غير معتادة. أسرار الإنتاج لا تقرأها بيئات التطوير، وأسرار كل خدمة منفصلة حتى لا يفتح تسريب واحد كل الأبواب.",
            "التدوير الآلي يحتاج تصميم تطبيق يتحمله: قراءة السر عند الحاجة أو تحديث دوري، وقبول قيمتين أثناء الانتقال. تطبيق يقرأ سرًا مرة عند الإقلاع ويحتفظ به للأبد يجعل التدوير كسرًا للإنتاج، فيتوقف التدوير ويموت الضابط. صمّم للتدوير من أول يوم.",
          ],
          en: [
            "Sound vault design: each secret with owner, environment, and read rights for one workload role; scheduled automatic rotation; alerting on reads from unusual identities or networks. Production secrets are unreadable by development environments, and each service's secrets are separate so one leak does not open every door.",
            "Automatic rotation needs an app designed to tolerate it: reading the secret when needed or refreshing periodically, accepting two values during transition. An app reading a secret once at boot and keeping it forever makes rotation break production, so rotation stops and the control dies. Design for rotation from day one.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# اقرأ سرًا بهوية عبء عمل (مثال AWS)\naws secretsmanager get-secret-value \\\n  --secret-id prod/app/db --query SecretString --output text \\\n  | python3 -c 'import json,sys; d=json.load(sys.stdin); print(sorted(d.keys()))'\n# Print keys only in logs, never values",
          explanation: {
            ar: "قراءة سر بهوية الدور مع عدم طباعة قيمته في السجلات أبدًا.",
            en: "Reading a secret via role identity, never printing its value in logs.",
          },
          expectedOutput: "['host', 'password', 'username']",
        },
        table: {
          title: {
            ar: "قرار: سر في خزنة أم هوية بلا سر؟",
            en: "Decision: vault secret or identity without secret?",
          },
          headers: {
            ar: ["الحاجة", "الحل الأفضل", "ما نتجنبه"],
            en: ["Need", "Best solution", "Avoid"],
          },
          rows: [
            {
              cellsAr: [
                "وصول خادم لخدمة سحابية",
                "هوية عبء عمل بدور مؤقت",
                "مفتاح وصول في متغيرات بيئة",
              ],
              cellsEn: [
                "Server to cloud service",
                "Workload identity role, temporary",
                "Access key in environment variables",
              ],
            },
            {
              cellsAr: [
                "نشر CI/CD للسحابة",
                "اتحاد OIDC لكل تشغيل",
                "مفتاح طويل في أسرار المستودع",
              ],
              cellsEn: [
                "CI/CD deploy to cloud",
                "OIDC federation per run",
                "Long key in repo secrets",
              ],
            },
            {
              cellsAr: [
                "كلمة مرور قاعدة خارجية",
                "خزنة أسرار بتدوير آلي",
                "ملف إعداد داخل المستودع",
              ],
              cellsEn: [
                "External database password",
                "Secret vault with auto-rotation",
                "Config file inside the repo",
              ],
            },
            {
              cellsAr: [
                "مفتاح API لشريك",
                "خزنة بوصول دور واحد وسجل قراءة",
                "مشاركته في محادثة فريق",
              ],
              cellsEn: [
                "Partner API key",
                "Vault, one role reads, logged",
                "Sharing it in team chat",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: السر في السجل سر مسرّب",
            en: "Note: a secret in a log is a leaked secret",
          },
          body: {
            ar: "سجلات التطبيق تُنسخ وتُشارك وتُحتفظ طويلًا؛ احجب الأسرار والرموز قبل الكتابة.",
            en: "App logs get copied, shared, and retained long; redact secrets and tokens before writing.",
          },
        },
      },
      {
        title: {
          ar: "OIDC لخطوط النشر: اعتماديات دقائق بلا مفاتيح مخزنة",
          en: "OIDC for pipelines: minutes-lived credentials, no stored keys",
        },
        paragraphs: {
          ar: [
            "اتحاد OIDC يربط خط النشر بالسحابة بثقة مشروطة: مزوّد الخط (GitHub Actions أو GitLab CI مثلًا) يوقّع رمزًا يقول «هذا تشغيل من مستودع كذا فرع main بيئة إنتاج»، وسحابتك تتحقق من التوقيع والشروط وتصدر دور نشر باعتماديات تنتهي بانتهاء التشغيل. شرط فرع وبيئة ضيق يمنع فرع تجريبي من ارتداء دور إنتاج.",
            "صلاحية دور النشر ضيقة كأي هوية: نشر خدمة واحدة في حساب واحد، لا إدارة منظمة. وكل تشغيل موثق في سجل التدقيق بهوية المستودع والالتزام (Commit). مقارنة بمفتاح طويل في أسرار المستودع: لا شيء يُسرق ليعمل غدًا من جهاز مهاجم.",
          ],
          en: [
            "OIDC federation binds the pipeline to the cloud with conditional trust: the pipeline provider (GitHub Actions or GitLab CI, for example) signs a token saying 'this run is from repo X, branch main, production environment', and your cloud verifies signature and conditions, issuing a deploy role whose credentials expire with the run. Narrow branch and environment conditions stop an experimental branch wearing the production role.",
            "The deploy role's rights are narrow like any identity: deploy one service in one account, not manage the organization. Every run is documented in the audit log with repo and commit identity. Versus a long key in repo secrets: nothing to steal and use tomorrow from an attacker's machine.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# GitHub Actions -> سحابة عبر OIDC (مفاهيمي)\npermissions:\n  id-token: write   # اطلب رمز OIDC قصيرًا\n  contents: read\nsteps:\n  - uses: aws-actions/configure-aws-credentials@v4\n    with:\n      role-to-assume: arn:aws:iam::123456789012:role/deploy-app-prod\n      aws-region: eu-west-1\n  # No stored access key anywhere in repo secrets",
          explanation: {
            ar: "اتحاد OIDC يصدر اعتماديات تشغيل واحد بلا مفتاح مخزن.",
            en: "OIDC federation issues one run's credentials with no stored key.",
          },
          expectedOutput: "Credentials valid for this run only (minutes)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اشترط الفرع والبيئة في ثقة OIDC",
            en: "Tip: condition OIDC trust on branch and environment",
          },
          body: {
            ar: "ثقة بأي فرع من المستودع تجعل كل مساهم محتملًا ناشر إنتاج؛ ضيّق الشرط لفرع وبيئة مسميين.",
            en: "Trusting any branch makes every contributor a potential production deployer; narrow conditions to named branch and environment.",
          },
        },
      },
      {
        title: {
          ar: "مسح الأسرار وخطة التسريب: إلغاء قبل تحقيق",
          en: "Secret scanning and the leak plan: revoke before investigating",
        },
        paragraphs: {
          ar: [
            "طبقات مسح متكاملة: فحص محلي قبل الالتزام، حظر دفع يرفض أسرارًا معروفة الشكل، مسح مستودع تاريخي يكشف أسرارًا قديمة في سجل الالتزامات، ومسح صور حاويات وملفات إعداد. كل اكتشاف يعامل كتسريب حقيقي: إلغاء وتدوير وتحقيق، لا حذف سطر واعتذار.",
            "تمرين تسريب وهمي ربع سنوي يختبر الخطة: سر تجريبي يُزرع، يقاس زمن اكتشافه وإلغائه وتدويره، وتُصلح الثغرات في الإجراء. فريق لم يتدرب سيتردد عند التسريب الحقيقي بين الحذف والإلغاء، والتردد دقائق يستغلها مسح آلي لا ينام.",
          ],
          en: [
            "Complementary scanning layers: local pre-commit checks, push protection refusing known-shaped secrets, historical repo scanning exposing old secrets in commit history, and container-image and config scanning. Every discovery is treated as a real leak: revoke, rotate, investigate—not delete a line and apologize.",
            "A quarterly fake-leak drill tests the plan: a test secret is planted, detection/revocation/rotation time measured, procedure gaps fixed. An undrilled team will hesitate between deleting and revoking during a real leak, and hesitation is minutes exploited by scanning that never sleeps.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ترتيب استجابة تسرب: أبطل ودوّر وحقّق\nsteps = [\n    "1 REVOKE leaked secret immediately",\n    "2 ROTATE clean replacement into vault",\n    "3 INVESTIGATE usage log since creation",\n    "4 PURGE from code/history after revocation",\n    "5 DRILL lessons into procedure",\n]\nfor s in steps:\n    print(s)',
          explanation: {
            ar: "ترتيب الاستجابة يحسم الضرر: الإلغاء أولًا دائمًا.",
            en: "Response order decides damage: revocation first, always.",
          },
          expectedOutput: "1 REVOKE leaked secret immediately\n2 ROTATE clean replacement into vault\n3 INVESTIGATE usage log since creation\n4 PURGE from code/history after revocation\n5 DRILL lessons into procedure",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف السر من الكود لا يلغيه",
            en: "Warning: deleting a secret from code does not revoke it",
          },
          body: {
            ar: "النسخ المنسوخة تعمل حتى تُلغى عند مصدرها؛ الإلغاء عند المزوّد هو الإغلاق الحقيقي.",
            en: "Copied copies work until revoked at the source; revocation at the provider is the real closure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في مستودع خاص «آمن»",
          en: "Mistake: secrets in a 'safe' private repo",
        },
        body: {
          ar: "المستودع الخاص يُنسخ ويُسرّب حسابه ويتغير وضعه؛ السر مكانه خزنة لا كود مهما كانت الخصوصية.",
          en: "Private repos get copied, accounts leak, visibility changes; secrets belong in a vault, not code, whatever the privacy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر واحد مشترك لكل الخدمات والبيئات",
          en: "Mistake: one shared secret for all services and environments",
        },
        body: {
          ar: "تسريب واحد يفتح كل شيء ويستحيل تدويره دون كسر الجميع؛ افصل لكل خدمة وبيئة.",
          en: "One leak opens everything and rotation breaks everyone; separate per service and environment.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حذف سر مسرّب دون إلغائه",
          en: "Mistake: deleting a leaked secret without revoking it",
        },
        body: {
          ar: "النسخ المسروقة تعمل حتى الإلغاء عند المصدر؛ احذف بعد أن تلغي لا قبل.",
          en: "Stolen copies work until source revocation; delete after revoking, not before.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إزالة مفاتيح خط نشر",
          en: "Exercise: remove pipeline keys",
        },
        prompt: {
          ar: "خط نشر يستخدم مفتاحًا طويلًا بصلاحيات واسعة في أسرار المستودع. صمّم انتقاله إلى OIDC بدور ضيق وشروط فرع وبيئة.",
          en: "A pipeline uses a long, broadly privileged key in repo secrets. Design its move to OIDC with a narrow role and branch/environment conditions.",
        },
        requirements: {
          ar: [
            "شروط ثقة تسمي مستودعًا وفرعًا وبيئة.",
            "خطوة إلغاء المفتاح القديم بعد تحقق التشغيل.",
          ],
          en: [
            "Trust conditions naming repo, branch, and environment.",
            "Revoking the old key after verifying runs.",
          ],
        },
        hint: {
          ar: "شغّل الاثنين متوازيين أسبوعًا وراقب السجل قبل إلغاء القديم.",
          en: "Run both in parallel for a week and watch logs before revoking the old.",
        },
        solution: {
          language: "bash",
          code: "cat > oidc-plan.txt <<'EOF'\nTrust: OIDC provider, repo=org/app, branch=main, env=prod\nRole: deploy-app-prod (one service, one account)\nPipeline: id-token permission, assume role per run\nVerify: 7d of runs via OIDC in audit log\nThen: disable old key, watch 7d, delete\nEOF\ncat oidc-plan.txt",
          explanation: {
            ar: "انتقال آمن بتحقق من السجلات قبل إلغاء المفتاح القديم.",
            en: "Safe migration verified via logs before revoking the old key.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استجابة تسريب سر في مستودع عام",
          en: "Exercise: public-repo secret leak response",
        },
        prompt: {
          ar: "مسح آلي اكتشف مفتاح قاعدة إنتاج في مستودع عام منذ 40 دقيقة. رتّب خطوات الساعة الأولى.",
          en: "Automated scanning found a production database key in a public repo for 40 minutes. Order the first hour's steps.",
        },
        requirements: {
          ar: [
            "إلغاء فوري قبل أي حذف أو تحقيق مطول.",
            "تحقيق سجل استخدام منذ إنشاء السر لا منذ اكتشافه.",
          ],
          en: [
            "Immediate revocation before any deletion or long investigation.",
            "Usage-log investigation since secret creation, not discovery.",
          ],
        },
        hint: {
          ar: "40 دقيقة في العلن تعني افتراض الاستغلال حتى يثبت العكس.",
          en: "40 public minutes means assume exploitation until proven otherwise.",
        },
        solution: {
          language: "python",
          code: 'hour_one = [\n    "revoke key at provider NOW",\n    "rotate clean secret into vault, redeploy",\n    "query usage log: who/where/what since creation",\n    "check data access + new identities created",\n    "purge repo history, enable push protection",\n    "notify stakeholders with facts",\n]\nfor i, step in enumerate(hour_one, 1):\n    print(i, step)',
          explanation: {
            ar: "إلغاء وتدوير وتحقيق بترتيب يحسم الضرر.",
            en: "Revoke, rotate, investigate—in the order that decides damage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أفضل سر لا يوجد: هوية عبء عمل وOIDC باعتماديات مؤقتة.",
      "ما بقي سرًا يعيش في خزنة بتدوير آلي وسجل قراءة ووصول بالهوية.",
      "مسح أسرار وحظر دفع طبقات كشف، لا بديل عن إلغاء عند التسريب.",
      "عند التسريب: إلغاء فوري، تدوير، تحقيق سجل، ثم تطهير كود.",
      "سر لكل خدمة وبيئة؛ المشترك الشامل كارثة تدوير وتسريب معًا.",
    ],
    takeawaysEn: [
      "The best secret does not exist: workload identity and OIDC with temporary credentials.",
      "Remaining secrets live in a vault with auto-rotation, read logging, and identity access.",
      "Secret scanning and push protection are detection layers, not substitutes for revocation on leak.",
      "On leak: immediate revocation, rotation, log investigation, then code purge.",
      "A secret per service and environment; one shared secret is a rotation and leak disaster together.",
    ],
    glossary: [
      {
        term: "خزنة الأسرار (Secret Vault)",
        definition: {
          ar: "مخزن مُدار مشفر بوصول بالهوية وتدوير وسجل قراءة.",
          en: "A managed encrypted store with identity access, rotation, and read logging.",
        },
      },
      {
        term: "تدوير الأسرار (Secret Rotation)",
        definition: {
          ar: "تبديل قيمة السر دوريًا آليًا دون توقف خدمة.",
          en: "Periodically changing a secret value automatically without downtime.",
        },
      },
      {
        term: "اتحاد OIDC (OIDC Federation)",
        definition: {
          ar: "ثقة مشروطة تصدر اعتماديات قصيرة لخط نشر بلا مفتاح مخزن.",
          en: "Conditional trust issuing short credentials to a pipeline with no stored key.",
        },
      },
      {
        term: "مسح الأسرار (Secret Scanning)",
        definition: {
          ar: "بحث آلي في الكود والمستودعات عن مفاتيح ورموز متسللة.",
          en: "Automated hunting in code and repos for slipped keys and tokens.",
        },
      },
      {
        term: "حظر الدفع (Push Protection)",
        definition: {
          ar: "رفض إدخال سر معروف الشكل إلى المستودع أصلًا.",
          en: "Refusing known-shaped secrets entry into the repo at all.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# GitHub Actions -> سحابة عبر OIDC (مفاهيمي)\npermissions:\n  id-token: write   # اطلب رمز OIDC قصيرًا\n  contents: read\nsteps:\n  - uses: aws-actions/configure-aws-credentials@v4\n    with:\n      role-to-assume: arn:aws:iam::123456789012:role/deploy-app-prod\n      aws-region: eu-west-1\n  # No stored access key anywhere in repo secrets",
    quiz: [
      {
        questionAr:
          "مفتاح قاعدة إنتاج ظهر في مستودع عام منذ 40 دقيقة وحذفه المطور من الكود. الخطوة الصحيحة الآن؟",
        questionEn:
          "A production database key appeared in a public repo 40 minutes ago and the developer deleted it from code. Correct step now?",
        optionsAr: [
          "الاكتفاء بالحذف لأنه اختفى",
          "إلغاء المفتاح عند المصدر فورًا وتدوير بديل وتحقيق سجل الاستخدام؛ الحذف وحده لا يكفي",
          "تغيير اسم المستودع",
          "انتظار مراجعة أسبوعية",
        ],
        optionsEn: [
          "Deletion suffices since it vanished",
          "Revoke the key at the source immediately, rotate a replacement, and investigate usage logs; deletion alone is insufficient",
          "Rename the repository",
          "Wait for the weekly review",
        ],
        answer: 1,
        explanationAr: "النسخ المسروقة تعمل حتى الإلغاء عند المصدر.",
        explanationEn: "Stolen copies work until source revocation.",
      },
      {
        questionAr:
          "خط نشر يحتاج نشر خدمة واحدة في حساب إنتاج. التصميم الأفضل؟",
        questionEn:
          "A pipeline needs to deploy one service to a production account. Best design?",
        optionsAr: [
          "مفتاح مسؤول طويل في أسرار المستودع",
          "مشاركة مفاتيح مهندس مع الخط",
          "اتحاد OIDC بشروط مستودع وفرع وبيئة ودور نشر ضيق باعتماديات دقائق",
          "كلمة مرور حساب مكتوبة في سكربت النشر",
        ],
        optionsEn: [
          "A long admin key in repo secrets",
          "Sharing an engineer's keys with the pipeline",
          "OIDC federation conditioned on repo, branch, and environment with a narrow deploy role and minutes-lived credentials",
          "Account password written in the deploy script",
        ],
        answer: 2,
        explanationAr: "لا مفتاح مخزن يعني لا شيء يُسرق ليعمل غدًا.",
        explanationEn: "No stored key means nothing to steal and use tomorrow.",
      },
      {
        questionAr:
          "سر في خزنة يقرأه دور خدمة واحدة ويُدوّر آليًا، لكن التطبيق يقرأه عند الإقلاع فقط. المشكلة؟",
        questionEn:
          "A vault secret read by one service role rotates automatically, but the app reads it only at boot. The problem?",
        optionsAr: [
          "لا مشكلة إطلاقًا",
          "الخزنة بطيئة حتمًا",
          "التدوير ممنوع للأسرار",
          "التدوير سيكسر التطبيق فيتوقف التدوير ويموت الضابط؛ صمّم تحديثًا دوريًا",
        ],
        optionsEn: [
          "No problem at all",
          "The vault is necessarily slow",
          "Rotation is forbidden for secrets",
          "Rotation will break the app, so rotation stops and the control dies; design periodic refresh",
        ],
        answer: 3,
        explanationAr: "التدوير ضابط يحتاج تطبيقًا مصممًا لتحمله.",
        explanationEn:
          "Rotation is a control needing an app designed to tolerate it.",
      },
      {
        questionAr: "أي مما يلي ليس سرًا يحتاج خزنة غالبًا؟",
        questionEn: "Which of these is usually not a secret needing a vault?",
        optionsAr: [
          "اسم منطقة النشر واسم الحاوية العامة للإعدادات العادية",
          "كلمة مرور قاعدة بيانات",
          "مفتاح API لشريك دفع",
          "رمز توقيع جلسات",
        ],
        optionsEn: [
          "Deployment region name and public bucket name as ordinary configuration",
          "A database password",
          "A payment partner API key",
          "A session signing token",
        ],
        answer: 0,
        explanationAr:
          "الإعداد العادي في الكود؛ ما يمنح وصولًا في الخزنة أو تلغيه الهوية.",
        explanationEn:
          "Ordinary config lives in code; what grants access lives in a vault or is eliminated by identity.",
      },
    ],
  },
  {
    slug: "cloud-logging-audit-inventory",
    titleAr:
      "التسجيل والتدقيق والجرد (Logging, Audit & Inventory): عيون لا تنام في السحابة",
    titleEn:
      "Logging, audit, and inventory: eyes that never sleep in the cloud",
    summaryAr:
      "ما لا يُسجّل لا يُكشف ولا يُحقق. درس عيون السحابة: سجل تدقيق واجهات التحكم (CloudTrail/Activity Log/Audit Logs)، سجلات شبكة وتطبيق، تجميع مركزي في حساب أمني محمي من المحو، جرد موارد مستمر (Asset Inventory) يكشف المنسي، وتنبيهات على الأفعال الحساسة تصل بدقائق لا بشكوى عميل.",
    summaryEn:
      "What is not logged cannot be detected or investigated. This lesson covers cloud eyes: control-plane audit logs (CloudTrail, Activity Log, Audit Logs), network and application logs, central aggregation in a tamper-protected security account, continuous asset inventory exposing the forgotten, and alerts on sensitive actions arriving in minutes, not via customer complaint.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
    prerequisitesAr: [
      "دروس الحسابات والحواجز: سجلات في حساب أمني منفصل وحاجز يمنع إيقافها.",
      "أخلاقية: سجلات حساباتك ومختبرك فقط؛ لا تتجسس على بيانات غيرك.",
    ],
    prerequisitesEn: [
      "Accounts and guardrails lessons: logs in a separate security account, guardrail preventing their disabling.",
      "Ethics: only your accounts' and lab's logs; never spy on others' data.",
    ],
    objectivesAr: [
      "تفعيل سجل تدقيق شامل لكل الحسابات والمناطق وتجميعه مركزيًا محميًا.",
      "التمييز بين سجلات تحكم وشبكة وتطبيق وما يجيب عنه كل نوع.",
      "بناء جرد موارد مستمر يكشف المنسي وغير الموسوم والمكشوف.",
      "كتابة تنبيهات أفعال حساسة: إيقاف سجل، صلاحيات مسؤول، حذف نسخ.",
      "حماية السجلات نفسها من المحو والتعديل بقفل احتفاظ وصلاحيات ضيقة.",
    ],
    objectivesEn: [
      "Enable comprehensive audit logging across all accounts and regions, aggregated centrally and protected.",
      "Distinguish control-plane, network, and application logs and what each answers.",
      "Build continuous asset inventory exposing forgotten, untagged, and exposed resources.",
      "Write sensitive-action alerts: log disabling, admin grants, backup deletion.",
      "Protect logs themselves from erasure and tampering with retention lock and narrow rights.",
    ],
    explanationAr: [
      "سجل تدقيق واجهات التحكم (Control Plane Audit Log) — CloudTrail في AWS وActivity Log في Azure وAudit Logs في Google Cloud — يوثق كل طلب إدارة: من أنشأ خادمًا، من وسّع صلاحية، من حذف نسخة، من أين ومتى وبأي نتيجة. هذا السجل شاهد التحقيق الأول في أي حادث سحابي، وتفعيله الشامل لكل الحسابات والمناطق شرط قبل أي عبء إنتاجي.",
      "ثلاثة أنواع سجلات تجيب أسئلة مختلفة: سجل التحكم «من غيّر الإعداد؟»، سجل تدفق الشبكة (Flow Logs) «من اتصل بمن؟»، وسجل التطبيق «ماذا فعل المستخدم داخل الخدمة؟». حادث كامل يحتاج الثلاثة مرتبطة بزمن موحد وهويات واضحة. وسجلات نظيفة من الأسرار وكلمات المرور حتى لا تتحول العيون إلى تسريب.",
      "التجميع المركزي في حساب أمني منفصل بقفل احتفاظ (Retention Lock) وصلاحيات قراءة ضيقة يجعل السجلات أدلة لا يستطيع مخترق حساب إنتاج محوها. احتفاظ ساخن للبحث السريع وأرشيف بارد رخيص لمدد الامتثال، وسلامة موثقة (Log Integrity) تكشف أي عبث. سجل يعيش بجانب ما يراقبه ويموت معه ليس شاهدًا بل ضحية ثانية.",
      "الجرد المستمر (Asset Inventory) قائمة حية بكل مورد: نوعه وحسابه ومالكه ووسومه وتعرضه وعمره. يكشف خادم اختبار منسيًا منذ سنة، وحاوية بلا مالك، وقاعدة مكشوفة في منطقة لا تراقبها. لا تستطيع حماية ما لا تعرف وجوده، والمهاجم يعرف مواردك المنسية بالمسح قبل أن تعرفها أنت بالجرد.",
    ],
    explanationEn: [
      "The control-plane audit log—CloudTrail in AWS, Activity Log in Azure, Audit Logs in Google Cloud—records every management request: who created a server, widened a permission, deleted a backup, from where, when, with what result. This log is the first investigation witness in any cloud incident, and enabling it across all accounts and regions is a precondition before any production workload.",
      "Three log types answer different questions: control log 'who changed configuration?', network flow logs 'who connected to whom?', application log 'what did the user do inside the service?'. A complete incident needs all three correlated by unified time and clear identities. And logs scrubbed of secrets and passwords so the eyes do not become a leak.",
      "Central aggregation in a separate security account with retention lock and narrow read rights makes logs evidence a production intruder cannot erase. Hot retention for fast search, cheap cold archive for compliance durations, and verified log integrity exposing tampering. A log living beside what it watches and dying with it is not a witness but a second victim.",
      "Continuous asset inventory is a live list of every resource: type, account, owner, tags, exposure, age. It exposes a test server forgotten for a year, an ownerless bucket, an exposed database in a region you do not watch. You cannot protect what you do not know exists, and attackers learn your forgotten resources by scanning before you learn them by inventory.",
    ],
    sections: [
      {
        title: {
          ar: "سجل تدقيق شامل: كل حساب وكل منطقة",
          en: "Comprehensive audit log: every account, every region",
        },
        paragraphs: {
          ar: [
            "أخطاء تفعيل شائعة: سجل في منطقة واحدة وموارد في أخرى، حسابات جديدة بلا سجل، أحداث قراءة فقط دون كتابة أو العكس. التفعيل الصحيح على مستوى المنظمة يغطي الحسابات الحالية والمستقبلية والمناطق كلها، وحاجز وقائي يمنع إيقافه أو تعديل وجهته.",
            "أحداث البيانات (Data Events) مثل قراءة كائنات تخزين حساسة تُفعّل انتقائيًا للمخازن السرية: حجمها ضخم وكلفتها حقيقية، لكنها تجيب «ما البيانات التي لُمست؟» عند الحادث. وازِن بين كلفة التسجيل وكلفة العمى عند التحقيق.",
          ],
          en: [
            "Common enablement mistakes: logging in one region with resources in another, new accounts without logging, read events only or write only. Correct organization-level enablement covers current and future accounts and all regions, with a preventive guardrail blocking disabling or redirecting it.",
            "Data events such as reading sensitive storage objects are enabled selectively for confidential stores: volume is huge and cost real, but they answer 'what data was touched?' during an incident. Balance logging cost against blindness cost during investigation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحقق تغطية تسجيل تدقيق في منظمتك (مثال AWS)\naws cloudtrail describe-trails \\\n  --query 'trailList[].{Name:Name,MultiRegion:IsMultiRegionTrail,Org:IsOrganizationTrail}'\n# Expect: multi-region true, organization true",
          explanation: {
            ar: "سجل منظمة متعدد المناطق يغطي الحسابات الجديدة تلقائيًا.",
            en: "An organization multi-region trail covers new accounts automatically.",
          },
          expectedOutput:
            '[{"Name": "org-trail", "MultiRegion": true, "Org": true}]',
        },
        table: {
          title: {
            ar: "قرار: أي سجل يجيب أي سؤال؟",
            en: "Decision: which log answers which question?",
          },
          headers: {
            ar: ["السجل", "يجيب عن", "أمثلة أدوات"],
            en: ["Log", "Answers", "Example tools"],
          },
          rows: [
            {
              cellsAr: [
                "سجل تدقيق التحكم",
                "من غيّر إعدادًا أو صلاحية ومتى؟",
                "CloudTrail / Activity Log / Audit Logs",
              ],
              cellsEn: [
                "Control-plane audit log",
                "Who changed config or permissions, when?",
                "CloudTrail / Activity Log / Audit Logs",
              ],
            },
            {
              cellsAr: [
                "سجل تدفق الشبكة",
                "من اتصل بمن وبأي منفذ؟",
                "VPC Flow Logs / NSG Flow Logs",
              ],
              cellsEn: [
                "Network flow logs",
                "Who connected to whom on which port?",
                "VPC Flow Logs / NSG Flow Logs",
              ],
            },
            {
              cellsAr: [
                "سجل التطبيق",
                "ماذا فعل المستخدم داخل الخدمة؟",
                "سجلات تطبيق مركزية منظمة",
              ],
              cellsEn: [
                "Application log",
                "What did the user do inside the service?",
                "Central structured app logs",
              ],
            },
            {
              cellsAr: [
                "سجل أحداث البيانات",
                "ما الكائنات السرية التي لُمست؟",
                "Data events لمخازن سرية",
              ],
              cellsEn: [
                "Data-event log",
                "Which confidential objects were touched?",
                "Data events for confidential stores",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حساب بلا سجل منطقة عمياء",
            en: "Note: an account without logging is a blind zone",
          },
          body: {
            ar: "حساب مختبر بلا سجل قد يكون ممر مهاجم لحسابات أهم؛ السجل للجميع بلا استثناء.",
            en: "An unlogged sandbox may be an attacker corridor to more important accounts; logging for everyone, no exceptions.",
          },
        },
      },
      {
        title: {
          ar: "جرد مستمر: اعرف مواردك قبل مهاجمك",
          en: "Continuous inventory: know your resources before your attacker",
        },
        paragraphs: {
          ar: [
            "جرد آلي يجمع من كل الحسابات والمناطق: خوادم وحاويات وقواعد وهويات ومفاتيح وشهادات تنتهي قريبًا. تقارير أسبوعية: بلا مالك، مكشوف للإنترنت، خامل منذ 90 يومًا، شهادة تنتهي خلال شهر. كل بند مهمة إصلاح بمالك وموعد، لا تقرير يُقرأ ويُنسى.",
            "اربط الجرد بالوسوم والفوترة: مورد بلا وسم مالك يُعزل أو يُحذف بعد مهلة، ومورد خامل مكلف يُطفأ. الجرد عندها أداة أمن وكلفة معًا، ويمنع تراكم «المؤقت» الذي يصبح سطح هجوم دائمًا.",
          ],
          en: [
            "Automated inventory gathers from all accounts and regions: servers, buckets, databases, identities, keys, soon-expiring certificates. Weekly reports: ownerless, internet-exposed, idle 90 days, certificate expiring within a month. Each item is a repair task with owner and date, not a report read and forgotten.",
            "Tie inventory to tags and billing: an untagged-owner resource gets quarantined or deleted after a grace period; an expensive idle resource shuts down. Inventory becomes a security and cost tool together, preventing 'temporary' accumulation becoming permanent attack surface.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نتائج جرد من تصدير مورد\nresources = [\n    ("vm-test-2025", "", 400, False),\n    ("db-prod", "data-team", 0, False),\n    ("bucket-old", "", 200, True),\n]\nfor name, owner, idle, public in resources:\n    flags = []\n    if not owner: flags.append("NO-OWNER")\n    if idle > 90: flags.append(f"IDLE {idle}d")\n    if public: flags.append("PUBLIC")\n    print(name, flags or "ok")',
          explanation: {
            ar: "جرد يكشف منسيًا ومكشوفًا وبلا مالك في نظرة واحدة.",
            en: "Inventory exposing forgotten, exposed, and ownerless in one view.",
          },
          expectedOutput: "vm-test-2025 ['NO-OWNER', 'IDLE 400d']\ndb-prod ok\nbucket-old ['NO-OWNER', 'IDLE 200d', 'PUBLIC']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: شهادات ومفاتيح تنتهي في الجرد أيضًا",
            en: "Tip: expiring certificates and keys belong in inventory too",
          },
          body: {
            ar: "شهادة منتهية توقف خدمة، ومفتاح قديم لا ينتهي يهددها؛ الجرد يراقب الاثنين.",
            en: "An expired certificate stops a service; an old key that never expires threatens it; inventory watches both.",
          },
        },
      },
      {
        title: {
          ar: "تنبيهات حساسة وحماية السجلات نفسها",
          en: "Sensitive alerts and protecting the logs themselves",
        },
        paragraphs: {
          ar: [
            "تنبيهات تستحق إيقاظ إنسان: إيقاف أو تعديل سجل، منح صلاحيات مسؤول، إنشاء مفتاح وصول، حذف نسخ احتياطية أو تعطيل مفتاح تشفير، دخول جذر، وتغيير سياسات حواجز. كل تنبيه بسياق: من وأين وماذا وروابط تحقيق، وقناة وصول مجربة. تنبيه بلا سياق أو لقناة مهجورة ضجيج متنكر كأمن.",
            "حماية السجلات: قفل احتفاظ يمنع الحذف المبكر حتى للمسؤولين، صلاحيات قراءة لفريق أمن ومدققين فقط، وسلامة موثقة بتوقيع أو تجزئة دورية. اختبر استرجاع سجل قديم والبحث فيه زمنيًا؛ سجل لا يُبحث فيه عند الحادث أرشيف ميت.",
          ],
          en: [
            "Alerts worth waking a human: disabling or modifying logs, granting admin rights, creating access keys, deleting backups or disabling encryption keys, root sign-in, and guardrail policy changes. Each alert with context—who, where, what, investigation links—and a tested delivery channel. An alert without context or to an abandoned channel is noise disguised as security.",
            "Log protection: retention lock preventing early deletion even by admins, read rights for security team and auditors only, and integrity verified by signing or periodic hashing. Test retrieving and searching an old log; a log unsearchable during an incident is a dead archive.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قواعد تنبيه إجراء حساس على أحداث تدقيق\nalert_on = {\n    "StopLogging", "DeleteTrail", "AttachUserPolicy",\n    "CreateAccessKey", "DeleteBackup", "DisableKey",\n    "ConsoleLogin:root",\n}\nevents = ["GetObject", "CreateAccessKey", "DescribeInstances"]\nfor e in events:\n    print(e, "ALERT" if e in alert_on else "log only")',
          explanation: {
            ar: "أفعال حساسة تنبّه فورًا وبقية الأحداث تُسجل للتحقيق.",
            en: "Sensitive actions alert instantly; other events log for investigation.",
          },
          expectedOutput: "GetObject log only\nCreateAccessKey ALERT\nDescribeInstances log only",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تنبيهات كثيرة بلا ضبط تقتل التنبيه",
            en: "Warning: un-tuned alert floods kill alerting",
          },
          body: {
            ar: "مئات التنبيهات اليومية التافهة تدرب الفريق على التجاهل؛ اضبط العتبات وراجع أسبوعيًا.",
            en: "Hundreds of daily trivial alerts train the team to ignore; tune thresholds and review weekly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجل في حساب الإنتاج نفسه قابل للمحو",
          en: "Mistake: logs in the production account, erasable",
        },
        body: {
          ar: "مخترق الإنتاج يمحو دليله؛ حساب أمني منفصل بقفل احتفاظ يحفظ الشاهد.",
          en: "A production intruder erases their evidence; a separate security account with retention lock preserves the witness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسجيل بلا تنبيه ولا مراجعة",
          en: "Mistake: logging without alerting or review",
        },
        body: {
          ar: "سجلات لا يقرأها أحد حتى شكوى عميل أرشيف لا عيون؛ تنبيهات حساسة ومراجعة دورية.",
          en: "Logs nobody reads until a customer complains are archives, not eyes; sensitive alerts and periodic review.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار وكلمات مرور في السجلات",
          en: "Mistake: secrets and passwords in logs",
        },
        body: {
          ar: "السجل يُنسخ ويُحتفظ طويلًا؛ احجب الحساس قبل الكتابة وراقب التسرب بمسح DLP.",
          en: "Logs get copied and retained long; redact sensitive data before writing and scan with DLP.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة تسجيل منظمة صغيرة",
          en: "Exercise: logging plan for a small organization",
        },
        prompt: {
          ar: "منظمة بخمسة حسابات ومنطقتين. صمّم تسجيل تدقيق وشبكة وتطبيق مع تجميع واحتفاظ وتنبيهات.",
          en: "An organization with five accounts and two regions. Design audit, network, and app logging with aggregation, retention, and alerts.",
        },
        requirements: {
          ar: [
            "تغطية كل الحسابات والمناطق وحسابات مستقبلية.",
            "احتفاظ ساخن وبارد وقفل حذف.",
          ],
          en: [
            "Coverage of all accounts, regions, and future accounts.",
            "Hot and cold retention with deletion lock.",
          ],
        },
        hint: {
          ar: "ابدأ بسجل منظمة واحد يرثه كل حساب جديد تلقائيًا.",
          en: "Start with one organization trail every new account inherits automatically.",
        },
        solution: {
          language: "bash",
          code: "cat > logging-plan.txt <<'EOF'\nOrg audit trail: all accounts+regions -> security account\nFlow logs: prod VPCs -> central storage, 90d hot\nApp logs: structured, secret-scrubbed, 30d hot, 1y cold\nRetention lock on log archive; read = security+auditors\nAlerts: stop-logging, admin grant, root login, key create\nEOF\ncat logging-plan.txt",
          explanation: {
            ar: "خطة تغطي الحاضر والمستقبل وتحمي الأدلة من المحو.",
            en: "A plan covering present and future, protecting evidence from erasure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير جرد ومهام إصلاح",
          en: "Exercise: inventory report and repair tasks",
        },
        prompt: {
          ar: "جرد أظهر: خادم اختبار خامل سنة بلا مالك، حاوية عامة قديمة، شهادة تنتهي بعد 10 أيام، مفتاح وصول خامل 200 يوم. رتّب مهام الإصلاح بالمخاطر.",
          en: "Inventory shows: a year-idle ownerless test server, an old public bucket, a certificate expiring in 10 days, a 200-day idle access key. Order repair tasks by risk.",
        },
        requirements: {
          ar: ["ترتيب مبرر بخطر التسريب والانقطاع.", "مالك وموعد لكل مهمة."],
          en: [
            "Ordering justified by leak and outage risk.",
            "Owner and date per task.",
          ],
        },
        hint: {
          ar: "المكشوف للإنترنت أولًا، ثم ما يمنح وصولًا، ثم ما يوقف خدمة.",
          en: "Internet-exposed first, then what grants access, then what stops a service.",
        },
        solution: {
          language: "python",
          code: 'tasks = [\n    (1, "bucket-old public", "close public access today"),\n    (2, "idle access key 200d", "disable, watch, delete"),\n    (3, "cert expires 10d", "renew + automate renewal"),\n    (4, "idle test server 1y", "snapshot if needed, delete"),\n]\nfor prio, item, action in tasks:\n    print(prio, item, "->", action)',
          explanation: {
            ar: "ترتيب بالمخاطر يحول الجرد من تقرير إلى إصلاح.",
            en: "Risk ordering turns inventory from report into repair.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجل تدقيق منظمة شامل لكل حساب ومنطقة شرط قبل إنتاج.",
      "سجلات تحكم وشبكة وتطبيق تجيب أسئلة تحقيق مختلفة وتتكامل.",
      "تجميع في حساب أمني بقفل احتفاظ يجعل السجلات أدلة لا ضحايا.",
      "جرد مستمر يكشف المنسي والمكشوف وبلا مالك قبل مهاجمك.",
      "تنبيهات حساسة بسياق وقناة مجربة، مضبوطة ضد إغراق التجاهل.",
    ],
    takeawaysEn: [
      "Comprehensive organization audit logging for every account and region is a pre-production requirement.",
      "Control, network, and application logs answer different investigation questions and complement each other.",
      "Aggregation in a security account with retention lock makes logs evidence, not victims.",
      "Continuous inventory exposes forgotten, exposed, and ownerless before your attacker does.",
      "Sensitive alerts with context and a tested channel, tuned against ignore-flooding.",
    ],
    glossary: [
      {
        term: "سجل التدقيق (Audit Log)",
        definition: {
          ar: "توثيق كل طلب إدارة: من وماذا ومتى ومن أين ونتيجته.",
          en: "Recording every management request: who, what, when, from where, result.",
        },
      },
      {
        term: "سجل تدفق الشبكة (Flow Logs)",
        definition: {
          ar: "توثيق اتصالات الشبكة بمصدر ووجهة ومنفذ ونتيجة.",
          en: "Recording network connections by source, destination, port, and result.",
        },
      },
      {
        term: "جرد الموارد (Asset Inventory)",
        definition: {
          ar: "قائمة حية بكل مورد ومالكه وتعرضه وعمره.",
          en: "A live list of every resource with owner, exposure, and age.",
        },
      },
      {
        term: "قفل الاحتفاظ (Retention Lock)",
        definition: {
          ar: "منع حذف السجلات أو النسخ قبل مدة محددة حتى للمسؤولين.",
          en: "Preventing log or backup deletion before a set duration, even by admins.",
        },
      },
      {
        term: "سلامة السجلات (Log Integrity)",
        definition: {
          ar: "إثبات أن السجلات لم تُعبث بتوقيع أو تجزئة قابلة للتحقق.",
          en: "Proving logs were not tampered via verifiable signing or hashing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# نتائج جرد من تصدير مورد\nresources = [\n    ("vm-test-2025", "", 400, False),\n    ("db-prod", "data-team", 0, False),\n    ("bucket-old", "", 200, True),\n]\nfor name, owner, idle, public in resources:\n    flags = []\n    if not owner: flags.append("NO-OWNER")\n    if idle > 90: flags.append(f"IDLE {idle}d")\n    if public: flags.append("PUBLIC")\n    print(name, flags or "ok")',
    quiz: [
      {
        questionAr:
          "سجل تدقيق في حساب إنتاج يستطيع مسؤولو الإنتاج حذفه. الخلل البنيوي؟",
        questionEn:
          "An audit log in the production account deletable by production admins. Structural flaw?",
        optionsAr: [
          "السجل بطيء",
          "السجل مكلف",
          "المخترق يمحو دليله؛ التجميع في حساب أمني منفصل بقفل احتفاظ هو الشاهد السليم",
          "اسم السجل طويل",
        ],
        optionsEn: [
          "The log is slow",
          "The log is expensive",
          "The intruder erases evidence; aggregation in a separate security account with retention lock is the intact witness",
          "The log name is long",
        ],
        answer: 2,
        explanationAr: "افصل الأدلة عن مسرح الحادث دائمًا.",
        explanationEn: "Always separate evidence from the incident scene.",
      },
      {
        questionAr:
          "سؤال تحقيق: «ما الكائنات السرية التي قرأتها الهوية المخترقة؟» أي سجل يجيب؟",
        questionEn:
          "Investigation question: 'Which confidential objects did the compromised identity read?' Which log answers?",
        optionsAr: [
          "سجل تدفق الشبكة وحده",
          "فاتورة الشهر",
          "سجل أخطاء المتصفح",
          "أحداث بيانات مفعّلة على المخازن السرية مرتبطة بسجل التدقيق",
        ],
        optionsEn: [
          "Network flow logs alone",
          "The monthly bill",
          "Browser error log",
          "Data events enabled on confidential stores, correlated with the audit log",
        ],
        answer: 3,
        explanationAr: "أحداث البيانات تجيب ما لُمس؛ سجل التحكم يجيب من غيّر.",
        explanationEn:
          "Data events answer what was touched; control logs answer who changed.",
      },
      {
        questionAr:
          "جرد أظهر خادم اختبار مكشوفًا خاملًا سنة بلا مالك. لماذا هو خطر أمني لا مجرد هدر؟",
        questionEn:
          "Inventory shows an exposed test server idle a year with no owner. Why a security risk, not just waste?",
        optionsAr: [
          "غير محدّث وغير مراقب ومكشوف للمسح؛ باب دخول منسي قد يقود لما هو أهم",
          "يستهلك كهرباء فقط",
          "اسمه قديم",
          "لا خطر ما دام اختبارًا",
        ],
        optionsEn: [
          "Unpatched, unmonitored, and scan-exposed; a forgotten entry door that may lead to more important things",
          "It only consumes electricity",
          "Its name is old",
          "No risk while it is a test server",
        ],
        answer: 0,
        explanationAr: "المنسي المكشوف سطح هجوم يعرفه المهاجم قبلك.",
        explanationEn:
          "Forgotten and exposed is attack surface your attacker knows before you.",
      },
      {
        questionAr:
          "تنبيهات أمنية 400 يوميًا أغلبها تافه والفريق يتجاهلها. الإصلاح؟",
        questionEn:
          "400 daily security alerts, mostly trivial, and the team ignores them. The fix?",
        optionsAr: [
          "إيقاف كل التنبيهات",
          "ضبط قواعد وعتبات على الأفعال الحساسة بسياق، ومراجعة أسبوعية للضجيج",
          "مضاعفة التنبيهات لتأكيد الأهمية",
          "إرسالها لقناة مهجورة",
        ],
        optionsEn: [
          "Disable all alerts",
          "Tune rules and thresholds on sensitive actions with context, and review noise weekly",
          "Double alerts to stress importance",
          "Send them to an abandoned channel",
        ],
        answer: 1,
        explanationAr: "إغراق التنبيه يدرب التجاهل ويقتل قيمة التنبيه الحقيقي.",
        explanationEn:
          "Alert flooding trains ignoring and kills the real alert's value.",
      },
    ],
  },
];
