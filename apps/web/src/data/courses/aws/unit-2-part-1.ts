import type { CourseLesson } from "@/data/course-types";

export const awsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "s3-object-storage",
    titleAr: "تخزين الكائنات S3: حاويات وسياسات ودورة حياة (S3 Object Storage)",
    titleEn: "S3 object storage: buckets, policies, and lifecycle",
    summaryAr:
      "تخزين الكائنات (Object Storage) الأكثر استخداما في AWS: حاويات (Buckets) وكائنات (Objects) بمفاتيح، وفئات تخزين (Storage Classes) من قياسية لأرشيف جليدي، وإصدارات (Versioning) وحماية حذف، وسياسات حاوية وحظر وصول عام (Block Public Access)، وتشفير، ودورة حياة (Lifecycle) تنقل وترشف وتحذف تلقائيا، واستضافة مواقع ثابتة وروابط موقعة (Presigned URLs).",
    summaryEn:
      "AWS's most-used object storage: buckets and keyed objects, storage classes from standard to deep archive, versioning and delete protection, bucket policies and Block Public Access, encryption, lifecycle rules that transition/archive/delete automatically, static website hosting, and presigned URLs.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
    prerequisitesAr: [
      "إتمام وحدة الأساس والهوية والحوسبة.",
      "فهم ملفات وروابط HTTP وصلاحيات IAM.",
    ],
    prerequisitesEn: [
      "Completed unit 1.",
      "Understanding files, HTTP URLs, and IAM permissions.",
    ],
    objectivesAr: [
      "شرح نموذج الكائنات والمفاتيح واختلافه عن قرص وملفات.",
      "اختيار فئة تخزين بحسب تكرار الوصول وزمن الاسترجاع.",
      "تأمين حاوية بسياسة وحظر وصول عام وتشفير افتراضي.",
      "تفعيل إصدارات وحماية من حذف وع ransomware.",
      "تصميم دورة حياة وروابط موقعة لوصول مؤقت آمن.",
    ],
    objectivesEn: [
      "Explain objects/keys vs disks/files.",
      "Choose a storage class by access frequency and retrieval time.",
      "Secure a bucket with policy, Block Public Access, and default encryption.",
      "Enable versioning and protection from deletion/ransomware.",
      "Design lifecycle rules and presigned URLs for safe temporary access.",
    ],
    explanationAr: [
      "S3 تخزين كائنات (Object Storage): حاوية (Bucket) باسم فريد عالميا تضم كائنات (Objects) كل منها ملف ببياناته الوصفية ومفتاح (Key) يشبه مسارا. لا مجلدات حقيقية بل بادئات مفاتيح، ولا تعديل جزئي بل استبدال كائن كامل. متانة مصممة لأحد عشر تسعة (99.999999999%) بتكرار عبر مناطق توافر، فهو أساس نسخ وبحيرات بيانات ومواقع ثابتة.",
      "فئات التخزين (Storage Classes) مقايضة سعر ووصول: قياسية (Standard) لوصول متكرر، وذكاء طبقي (Intelligent-Tiering) ينقل تلقائيا بحسب الاستخدام، وغير متكرر (Standard-IA) لوصول نادر باسترجاع فوري ورسم استرجاع، وجليدية (Glacier) أرشيف رخيص باسترجاع دقائق لساعات، وعميقة (Deep Archive) أرخصها لسنوات امتثال. اختيار الفئة الخاطئة إما هدر أو انتظار مؤلم.",
      "أمن الحاوية طبقات: حظر وصول عام (Block Public Access) مفتاح أمان عام يمنع العلنية العرضية، وسياسة حاوية (Bucket Policy) تمنح أو تمنع بشروط كتشفير إلزامي أو شبكة مصدر، وتشفير افتراضي (SSE-S3 أو SSE-KMS) لكل كائن، وسجلات وصول تراقب من لمس ماذا. القاعدة: خاصة افتراضيا، والعلنية قرار موثق لمحتوى عام فعلا.",
      "الإصدارات (Versioning) تحفظ كل نسخة كائن عند استبدال أو حذف، فيصبح الحذف علامة إخفاء قابلة للتراجع وبرنامج الفدية يشفّر نسخا جديدة تبقى القديمة سليمة. دورة الحياة (Lifecycle) قواعد زمنية: انقل للغير متكرر بعد 30 يوما، وللأرشيف بعد 90، واحذف الإصدارات القديمة بعد سنة، فتدير الكلفة والامتثال تلقائيا.",
    ],
    explanationEn: [
      "S3 is object storage: a globally uniquely named bucket holds objects, each a file with metadata and a key resembling a path. No real folders, only key prefixes; no partial edits, whole-object replacement. Durability is designed for eleven nines (99.999999999%) via replication across AZs, making it the foundation for backups, data lakes, and static sites.",
      "Storage classes trade price vs access: Standard for frequent access, Intelligent-Tiering auto-moving by usage, Standard-IA for rare access with instant retrieval and retrieval fees, Glacier cheap archive with minutes-to-hours retrieval, Deep Archive cheapest for years of compliance. Wrong class means waste or painful waiting.",
      "Bucket security is layered: Block Public Access is a master safety switch preventing accidental public exposure, bucket policy grants/denies with conditions like mandatory encryption or source network, default encryption (SSE-S3 or SSE-KMS) covers every object, and access logs watch who touched what. The rule: private by default; public is a documented decision for truly public content.",
      "Versioning keeps every object version on overwrite or delete, making deletion a reversible hide marker and ransomware encrypt new versions while old ones stay clean. Lifecycle rules act over time: move to infrequent access after 30 days, archive after 90, delete old versions after a year, managing cost and compliance automatically.",
    ],
    sections: [
      {
        title: {
          ar: "حاوية آمنة من الإنشاء (Secure Bucket from Birth)",
          en: "A secure bucket from birth",
        },
        paragraphs: {
          ar: [
            "أنشئ الحاوية بحظر وصول عام مفعل وتشفير افتراضي وإصدارات ووسوم، وسياسة ترفض أي طلب غير مشفر النقل (HTTPS) أو بلا تشفير تخزين. هذه الافتراضيات الصارمة تجعل الخطأ العرضي صعبا والاستثناء واعيا موثقا.",
            "راجع حاوياتك بـAccess Analyzer دوريا؛ حاوية عامة واحدة منسية تكفي لتسريب يتصدر الأخبار.",
          ],
          en: [
            "Create the bucket with Block Public Access on, default encryption, versioning, and tags, plus a policy denying non-TLS requests or unencrypted storage. Strict defaults make accidental exposure hard and exceptions conscious and documented.",
            "Review buckets with Access Analyzer periodically; one forgotten public bucket is enough for a headline leak.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws s3api put-public-access-block --bucket sanad-reports \\\n  --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true\naws s3api put-bucket-versioning --bucket sanad-reports \\\n  --versioning-configuration Status=Enabled",
          explanation: {
            ar: "حظر الوصول العام وتفعيل الإصدارات لحاوية تقارير.",
            en: "Block public access and enable versioning on a reports bucket.",
          },
          expectedOutput: "Public access blocked, versioning enabled",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: خاصة افتراضيا دائما",
            en: "Security: private by default, always",
          },
          body: {
            ar: "العلنية استثناء لمحتوى عام مقصود، لا وسيلة سريعة لمشاركة ملف خاص.",
            en: "Public is an exception for intended public content, not a quick way to share a private file.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي فئة تخزين لبياناتك؟ (Decision Guide)",
            en: "Decision: which storage class for your data?",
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
                "قياسية Standard",
                "وصول متكرر وأداء فوري",
                "أعلى سعر تخزين",
              ],
              cellsEn: [
                "Standard",
                "Frequent access, instant performance",
                "Highest storage price",
              ],
            },
            {
              cellsAr: [
                "ذكاء طبقي Intelligent-Tiering",
                "نمط وصول غير متوقع",
                "رسوم مراقبة صغيرة للكائنات الكبيرة",
              ],
              cellsEn: [
                "Intelligent-Tiering",
                "Unpredictable access pattern",
                "Small monitoring fee for large objects",
              ],
            },
            {
              cellsAr: [
                "غير متكرر IA",
                "نسخ احتياطي يُقرأ نادرا",
                "رسوم استرجاع وحد أدنى مدة",
              ],
              cellsEn: [
                "Infrequent Access",
                "Rarely read backups",
                "Retrieval fees and minimum duration",
              ],
            },
            {
              cellsAr: [
                "أرشيف Glacier/Deep",
                "امتثال سنوات بلا وصول",
                "استرجاع دقائق لساعات",
              ],
              cellsEn: [
                "Glacier/Deep Archive",
                "Years of compliance, no access",
                "Minutes-to-hours retrieval",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "روابط موقعة لوصول مؤقت (Presigned URLs)",
          en: "Presigned URLs for temporary access",
        },
        paragraphs: {
          ar: [
            "مستخدم يحتاج تنزيل فاتورته أو رفع صورة: رابط موقّع (Presigned URL) يمنح فعلا واحدا على كائن واحد لمدة دقائق بتوقيع هويتك، دون جعل الحاوية عامة ودون حسابات للمستخدمين. انتهت المدة انتهى الوصول، وكل رابط قابل للإلغاء بتغيير المفاتيح أو السياسة عند الطوارئ.",
            "قصّر المدة لأدنى حاجة وقيّد الفعل والمفتاح؛ رابط طويل العمر واسع الفعل مفتاح مقنع يتنقل بلا رقابة.",
          ],
          en: [
            "A user needs to download their invoice or upload a photo: a presigned URL grants one action on one object for minutes, signed by your identity, without making the bucket public or creating user accounts. Time expires, access ends, and links are revocable via key/policy change in emergencies.",
            "Shorten duration to the minimum and scope action and key; a long-lived broad link is a disguised key wandering uncontrolled.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws s3 presign s3://sanad-reports/invoices/2026-12.pdf --expires-in 600",
          explanation: {
            ar: "رابط تنزيل موقّع لعشر دقائق لفاتورة محددة.",
            en: "A ten-minute presigned download link for a specific invoice.",
          },
          expectedOutput: "https://sanad-reports.s3...X-Amz-Expires=600",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الرفع المباشر من المتصفح",
            en: "Tip: direct browser upload",
          },
          body: {
            ar: "روابط رفع موقعة تنقل الملفات من متصفح المستخدم لـS3 مباشرة فتخفف خادمك تماما.",
            en: "Presigned upload URLs move files from user browser straight to S3, fully offloading your server.",
          },
        },
      },
      {
        title: {
          ar: "دورة حياة تدير الكلفة (Lifecycle Manages Cost)",
          en: "Lifecycle manages cost",
        },
        paragraphs: {
          ar: [
            "سجلات ونسخ تتراكم بصمت حتى تصبح فاتورة: قاعدة دورة حياة تنقل الكائنات لفئات أرخص مع تقدم عمرها وتحذف ما انتهت قيمته القانونية، وتنهي رفعات متعددة الأجزاء (Multipart Uploads) مهجورة تدفع ثمن أجزائها. راجع توزيع فئاتك في Storage Lens لترى أين يختبئ الهدر.",
            "قبل حذف تلقائي تأكد من متطلبات امتثال واحتفاظ قانوني؛ الأرشفة الرخيصة أأمن من حذف لا يُتراجع عنه.",
          ],
          en: [
            "Logs and backups accumulate silently into a bill: lifecycle rules move objects to cheaper classes as they age, delete what lost legal value, and abort abandoned multipart uploads you still pay for. Review class distribution in Storage Lens to see where waste hides.",
            "Before automatic deletion confirm compliance and legal-hold requirements; cheap archiving is safer than irreversible deletion.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Rules": [{\n    "ID": "archive-logs", "Status": "Enabled",\n    "Filter": {"Prefix": "logs/"},\n    "Transitions": [\n      {"Days": 30, "StorageClass": "STANDARD_IA"},\n      {"Days": 90, "StorageClass": "GLACIER"}\n    ],\n    "Expiration": {"Days": 730}\n  }]\n}',
          explanation: {
            ar: "قاعدة دورة حياة ترشف السجلات وتحذفها بعد سنتين.",
            en: "Lifecycle rule archiving logs and expiring them after two years.",
          },
          expectedOutput: "Rule archive-logs enabled",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاسترجاع من الأرشيف له كلفة ووقت",
            en: "Note: archive retrieval costs time and money",
          },
          body: {
            ar: "احسب رسوم الاسترجاع وزمنه قبل أرشفة ما قد تحتاجه عاجلا.",
            en: "Count retrieval fees and time before archiving what you might need urgently.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حاوية عامة لمشاركة سريعة",
          en: "Mistake: public bucket for quick sharing",
        },
        body: {
          ar: "العالم كله يقرأ ما ظننته مشاركة مؤقتة؛ رابط موقّع قصير هو الحل.",
          en: "The whole world reads what you thought was temporary sharing; a short presigned URL is the answer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا إصدارات ثم حذف أو فدية",
          en: "Mistake: no versioning, then deletion or ransomware",
        },
        body: {
          ar: "استبدال أو حذف بلا نسخ سابقة فقدان نهائي؛ الإصدارات شبكة أمان رخيصة.",
          en: "Overwrite or delete without prior versions is final loss; versioning is a cheap safety net.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء في الفئة القياسية للأبد",
          en: "Mistake: everything in Standard forever",
        },
        body: {
          ar: "سجلات قديمة بسعر الوصول المتكرر هدر صامت؛ دورة حياة ترشف تلقائيا.",
          en: "Old logs at frequent-access price are silent waste; lifecycle archives automatically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم حاوية نسخ احتياطي آمنة (Exercise: secure backup bucket)",
          en: "Exercise: design a secure backup bucket",
        },
        prompt: {
          ar: "صمم حاوية نسخ قاعدة بيانات: فئة، إصدارات، قفل كائنات (Object Lock)، دورة حياة، وسياسة وصول، مع مبرر لكل قرار.",
          en: "Design a database-backup bucket: class, versioning, Object Lock, lifecycle, and access policy, justifying each decision.",
        },
        requirements: {
          ar: ["حماية من حذف وفدية.", "دورة حياة بأعمار محددة."],
          en: [
            "Deletion and ransomware protection.",
            "Lifecycle with defined ages.",
          ],
        },
        hint: {
          ar: "النسخة التي يستطيع المهاجم حذفها ليست نسخة احتياطية.",
          en: "A backup an attacker can delete is not a backup.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nBucket: private, Block Public Access, SSE-KMS, versioning + Object Lock (compliance 35d)\nLifecycle: 0-30d Standard, 30-90d IA, 90d+ Glacier, expire versions 400d\nAccess: backup role writes only; restore role separate with MFA; no delete permission\nEOF",
          explanation: {
            ar: "تصميم حاوية نسخ محصنة ضد الحذف والفدية.",
            en: "Backup bucket design hardened against deletion and ransomware.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب فئة لسجلات سنة (Exercise: class for a year of logs)",
          en: "Exercise: storage class for a year of logs",
        },
        prompt: {
          ar: "سجلات 2TB تُقرأ يوميا أسبوعا ثم نادرا وامتثال سنتين: صمم انتقالات دورة حياة وبررها بزمن استرجاع مقبول.",
          en: "2TB logs read daily for a week, then rarely, with two-year compliance: design lifecycle transitions justified by acceptable retrieval time.",
        },
        requirements: {
          ar: ["انتقالات بأعمار وفئات.", "تبرير استرجاع وكلفة."],
          en: [
            "Transitions with ages and classes.",
            "Retrieval and cost justification.",
          ],
        },
        hint: {
          ar: "طابق الفئة مع منحنى وصول البيانات عبر عمرها.",
          en: "Match class to the data access curve over its life.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\n0-7d Standard (daily reads), 8-90d Standard-IA (rare, instant)\n91-730d Glacier Flexible (audit only, hours OK), expire day 731\nAbort incomplete multipart uploads after 7 days\nEOF",
          explanation: {
            ar: "انتقالات تتبع منحنى وصول السجلات.",
            en: "Transitions following the log access curve.",
          },
        },
      },
    ],
    takeawaysAr: [
      "S3 كائنات بمفاتيح ومتانة أحد عشر تسعة.",
      "فئة التخزين مقايضة سعر ووصول واسترجاع.",
      "خاصة افتراضيا وحظر وصول عام وتشفير دائما.",
      "إصدارات وقفل كائنات ضد حذف وفدية.",
      "رابط موقّع وصول مؤقت بلا علنية.",
    ],
    takeawaysEn: [
      "S3 is keyed objects with eleven-nines durability.",
      "Storage class trades price, access, and retrieval.",
      "Private by default, Block Public Access, encryption always.",
      "Versioning and Object Lock against deletion and ransomware.",
      "Presigned URLs give temporary access without public exposure.",
    ],
    glossary: [
      {
        term: "حاوية (Bucket)",
        definition: {
          ar: "وعاء كائنات باسم فريد عالميا داخل منطقة.",
          en: "A globally uniquely named container of objects in a Region.",
        },
      },
      {
        term: "كائن (Object)",
        definition: {
          ar: "ملف ببيانات وصفية ومفتاح داخل حاوية.",
          en: "A file with metadata and a key inside a bucket.",
        },
      },
      {
        term: "فئة تخزين (Storage Class)",
        definition: {
          ar: "مستوى سعر ووصول واسترجاع لكائنات S3.",
          en: "A price/access/retrieval tier for S3 objects.",
        },
      },
      {
        term: "إصدارات (Versioning)",
        definition: {
          ar: "حفظ كل نسخة كائن عند استبدال أو حذف.",
          en: "Keeping every object version on overwrite or delete.",
        },
      },
      {
        term: "رابط موقّع (Presigned URL)",
        definition: {
          ar: "رابط مؤقت يمنح فعلا محددا على كائن محدد.",
          en: "A temporary link granting a specific action on a specific object.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# AWS CLI: secure bucket basics\naws s3api put-bucket-versioning --bucket sanad-reports --versioning-configuration Status=Enabled\naws s3 presign s3://sanad-reports/invoices/2026-12.pdf --expires-in 600",
    quiz: [
      {
        questionAr:
          "مستخدم يحتاج تنزيل فاتورته من حاوية خاصة دون حساب AWS. الحل؟",
        questionEn:
          "A user must download their invoice from a private bucket without an AWS account. Solution?",
        optionsAr: [
          "جعل الحاوية عامة",
          "إرسال مفاتيح IAM له",
          "رابط موقّع قصير العمر لذلك الكائن فقط",
          "نسخ الفاتورة لخادم عام",
        ],
        optionsEn: [
          "Make the bucket public",
          "Send them IAM keys",
          "A short-lived presigned URL for that object only",
          "Copy invoice to a public server",
        ],
        answer: 2,
        explanationAr: "الرابط الموقّع وصول مؤقت مقيد بلا علنية ولا حسابات.",
        explanationEn:
          "Presigned URL is scoped temporary access with no public exposure or accounts.",
      },
      {
        questionAr:
          "نسخ احتياطية تُقرأ عند كارثة فقط وامتثال سبع سنوات. الفئة الأنسب لأقدمها؟",
        questionEn:
          "Backups read only on disaster with seven-year compliance. Best class for the oldest?",
        optionsAr: [
          "قياسية Standard للأبد",
          "ذاكرة خادم مؤقتة",
          "قرص محلي بمكتب",
          "أرشيف عميق Deep Archive بأرخص سعر واسترجاع بطيء مقبول",
        ],
        optionsEn: [
          "Standard forever",
          "Server temporary memory",
          "Local office disk",
          "Deep Archive, cheapest price with acceptable slow retrieval",
        ],
        answer: 3,
        explanationAr: "وصول شبه معدوم وامتثال طويل يعني أرشيفا عميقا.",
        explanationEn:
          "Near-zero access with long compliance means deep archive.",
      },
      {
        questionAr:
          "موظف حذف كائنات مهمة بالخطأ وحاوية بإصدارات مفعلة. النتيجة؟",
        questionEn:
          "An employee accidentally deleted important objects in a versioned bucket. Result?",
        optionsAr: [
          "علامات حذف تخفيها والنسخ السابقة قابلة للاسترداد",
          "فقدان نهائي فوري",
          "الحاوية تُغلق تلقائيا",
          "AWS تعيدها من تلقاء نفسها بلا إجراء",
        ],
        optionsEn: [
          "Delete markers hide them; prior versions are recoverable",
          "Immediate final loss",
          "Bucket auto-closes",
          "AWS restores them with no action",
        ],
        answer: 0,
        explanationAr: "الإصدارات تجعل الحذف قابلا للتراجع.",
        explanationEn: "Versioning makes deletion reversible.",
      },
      {
        questionAr: "حاوية تقارير سرية اكتُشفت عامة. أول إجراء احتواء؟",
        questionEn:
          "A confidential reports bucket is found public. First containment action?",
        optionsAr: [
          "حذف الحاوية بكل بياناتها",
          "تفعيل حظر الوصول العام فورا ثم مراجعة سجلات الوصول",
          "تغيير اسم الحاوية فقط",
          "انتظار نهاية الشهر",
        ],
        optionsEn: [
          "Delete the bucket with all data",
          "Enable Block Public Access immediately, then review access logs",
          "Only rename the bucket",
          "Wait until month end",
        ],
        answer: 1,
        explanationAr: "احتوِ العلنية أولا ثم حقق في مدى الوصول.",
        explanationEn:
          "Contain exposure first, then investigate access extent.",
      },
    ],
  },
  {
    slug: "ebs-efs-backup-storage",
    titleAr: "تخزين الكتل والملفات والنسخ الاحتياطي (EBS, EFS & Backup)",
    titleEn: "Block and file storage and backup: EBS, EFS, and AWS Backup",
    summaryAr:
      "بقية عائلة التخزين: أقراص كتل EBS الملحقة بالخوادم بأنواع SSD وHDD ولقطات (Snapshots)، ونظام ملفات مشترك EFS عبر مناطق توافر، وFSx لأحمال متخصصة، وتخزين مؤقت محلي (Instance Store) سريع زائل، واستراتيجية نسخ احتياطي 3-2-1 بـAWS Backup واختبار استرداد فعلي، حتى تختار التخزين الصحيح لكل نمط وصول.",
    summaryEn:
      "The rest of the storage family: EBS block volumes attached to instances with SSD/HDD types and snapshots, shared EFS file system across AZs, FSx for specialized workloads, fast ephemeral instance store, and a 3-2-1 backup strategy with AWS Backup and real restore testing—choosing right storage for each access pattern.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AmazonEBS.html",
    prerequisitesAr: [
      "إتمام درس S3 وتخزين الكائنات.",
      "فهم خوادم EC2 وأقراص أنظمة التشغيل.",
    ],
    prerequisitesEn: [
      "Completed the S3 lesson.",
      "Understanding EC2 instances and OS disks.",
    ],
    objectivesAr: [
      "التمييز بين تخزين كتل وملفات وكائنات بأنماط وصولها.",
      "اختيار نوع EBS بحسب IOPS وإنتاجية وكلفة.",
      "شرح لقطات EBS التدريجية واستردادها عبر مناطق.",
      "استخدام EFS لملفات مشتركة عبر أسطول خوادم.",
      "بناء نسخ 3-2-1 مجرب الاسترداد بـAWS Backup.",
    ],
    objectivesEn: [
      "Distinguish block, file, and object storage by access patterns.",
      "Choose EBS type by IOPS, throughput, and cost.",
      "Explain incremental EBS snapshots and cross-Region restore.",
      "Use EFS for files shared across a server fleet.",
      "Build tested-restore 3-2-1 backup with AWS Backup.",
    ],
    explanationAr: [
      "ثلاثة أنماط تخزين: كتل (Block) قرص خام لخادم واحد كقرص نظام وقاعدة بيانات، وملفات (File) نظام ملفات مشترك يركبه كثيرون عبر شبكة، وكائنات (Object) ملفات كاملة عبر HTTP كـS3. اختيار النمط يتبع كيف يصل تطبيقك للبيانات: عشوائي صغير متكرر يعني كتلا، ومشترك بين خوادم يعني ملفات، وكبير كامل يعني كائنات.",
      "EBS أقراص شبكية ملحقة بخادم داخل منطقة توافره، بأنواع: gp3 SSD عام متوازن يضبط IOPS وإنتاجية مستقلا، وio2 SSD لأداء قواعد حرجة بزمن استجابة ثابت، وst1 HDD لإنتاجية متسلسلة كبيرة كسجلات وبحيرات، وsc1 أرخص أرشيف بارد. القرص يعيش مستقلا عن الخادم فينجو من إيقافه وينقل لبديله.",
      "لقطة EBS (Snapshot) نسخة تدريجية (Incremental) في S3 لا تحفظ إلا الكتل المتغيرة، فتكون سريعة ورخيصة، وتُنسخ عبر مناطق لاسترداد كوارث، ويُبنى منها قرص جديد أو صورة AMI. لقطة غير مجربة الاسترداد أمل لا نسخة؛ اختبر الاسترداد دوريا بزمن مقاس.",
      "EFS نظام ملفات NFS مرن يكبر ويصغر تلقائيا ويركبه أسطول عبر مناطق توافر معا، مثالي لمحتوى مشترك وأدلة منزلية ورفعات تطبيق، بفئات قياسية وأرشيفية ودورة حياة. FSx يقدم أنظمة متخصصة: Windows بـSMB وLustre للحوسبة عالية الأداء وNetApp وOpenZFS. والتخزين المحلي (Instance Store) أقراص فيزيائية بالخادم فائقة السرعة تزول بإيقافه، لذاكرة مؤقتة وبيانات قابلة لإعادة البناء فقط.",
    ],
    explanationEn: [
      "Three storage patterns: block is a raw disk for one server like OS/database disks; file is a shared filesystem many mount over network; object is whole files over HTTP like S3. Pattern choice follows how your app accesses data: small random frequent means block, shared across servers means file, large whole means object.",
      "EBS is network disks attached to an instance in its AZ, in types: gp3 balanced SSD with independently tunable IOPS/throughput, io2 SSD for critical databases with consistent latency, st1 HDD for large sequential throughput like logs/lakes, sc1 cheapest cold archive. The volume lives independently of the instance, surviving stops and moving to replacements.",
      "An EBS snapshot is an incremental copy in S3 storing only changed blocks, making it fast and cheap; it copies across Regions for disaster recovery and builds new volumes or AMIs. An untested snapshot is hope, not backup; test restores periodically with measured time.",
      "EFS is an elastic NFS filesystem auto-growing/shrinking, mounted by a fleet across AZs together—ideal for shared content, home directories, and app uploads—with standard/archive classes and lifecycle. FSx offers specialized systems: Windows SMB, Lustre for HPC, NetApp, OpenZFS. Instance store is physical disks in the host, extremely fast but vanishing on stop, for caches and rebuildable data only.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار قرص لقاعدة بيانات (Choosing a Database Volume)",
          en: "Choosing a database volume",
        },
        paragraphs: {
          ar: [
            "قاعدة معاملات تحتاج IOPS عالية وزمن استجابة ثابتا: gp3 مضبوط بسخاء بداية، وio2 حين يكون ثبات الأداء حرجا. راقب طول طابور القرص وزمن الانتظار؛ قرص مشبع يظهر تطبيقا بطيئا رغم معالج خامل، ورفع IOPS أرخص من تكبير خادم كامل.",
            "شفر أقراص EBS افتراضيا بمفاتيح KMS؛ قرص غير مشفر لقطاته ونسخه غير مشفرة معه.",
          ],
          en: [
            "A transactional database needs high IOPS and consistent latency: generously tuned gp3 first, io2 when performance consistency is critical. Watch disk queue length and wait time; a saturated disk looks like a slow app despite idle CPU, and raising IOPS is cheaper than enlarging the whole server.",
            "Encrypt EBS volumes by default with KMS keys; an unencrypted volume's snapshots and copies are unencrypted with it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws ec2 create-volume --availability-zone eu-west-1a \\\n  --size 100 --volume-type gp3 --iops 6000 --throughput 250 \\\n  --encrypted",
          explanation: {
            ar: "إنشاء قرص gp3 مشفر بأداء مضبوط لقاعدة بيانات.",
            en: "Create an encrypted gp3 volume with tuned performance for a database.",
          },
          expectedOutput: "vol-0123456789abcdef0 creating",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: gp3 يضبط الأداء مستقلا عن الحجم",
            en: "Tip: gp3 tunes performance independent of size",
          },
          body: {
            ar: "لا تشتر غيغابايتات لا تحتاجها لرفع IOPS كما كان في أجيال أقدم.",
            en: "Do not buy unneeded gigabytes to raise IOPS as in older generations.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي تخزين لأي نمط وصول؟ (Decision Guide)",
            en: "Decision: which storage for which access pattern?",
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
                "EBS gp3/io2",
                "قرص خادم وقاعدة معاملات",
                "مرتبط بمنطقة توافر واحدة",
              ],
              cellsEn: [
                "EBS gp3/io2",
                "Server disk, transactional database",
                "Bound to one AZ",
              ],
            },
            {
              cellsAr: [
                "EFS",
                "ملفات مشتركة عبر أسطول ومناطق",
                "كلفة أعلى من S3 للضخم الخامل",
              ],
              cellsEn: [
                "EFS",
                "Shared files across fleet/AZs",
                "Costlier than S3 for huge idle data",
              ],
            },
            {
              cellsAr: [
                "S3",
                "كائنات كاملة ونسخ وأرشيف",
                "لا تعديل جزئي ولا تركيب كقرص",
              ],
              cellsEn: [
                "S3",
                "Whole objects, backups, archive",
                "No partial edit or disk mount",
              ],
            },
            {
              cellsAr: [
                "Instance Store",
                "ذاكرة مؤقتة فائقة السرعة قابلة للفقد",
                "يزول بإيقاف الخادم نهائيا",
              ],
              cellsEn: [
                "Instance Store",
                "Ultra-fast disposable cache",
                "Vanishes permanently on stop",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ملفات مشتركة لأسطول (Shared Files for a Fleet)",
          en: "Shared files for a fleet",
        },
        paragraphs: {
          ar: [
            "أسطول ويب يرفع المستخدمون إليه صورا: قرص محلي لكل خادم يعني صورة على خادم لا يراها آخر. EFS يركب على كل الخوادم عبر المناطق فيرى الجميع نفس الملفات، أو S3 بروابط موقعة إن كانت كائنات كاملة. الاختيار بينهما نمط وصول: تعديلات جزئية وملفات صغيرة كثيرة تميل لـEFS، وكائنات كبيرة كاملة تميل لـS3.",
            "احم EFS بمجموعات أمن وسياسات وصول ونقاط وصول (Access Points) بهويات مقيدة، وشفره نقلا وتخزينا.",
          ],
          en: [
            "A web fleet receiving user photo uploads: a local disk per server means a photo on one is invisible to others. EFS mounts on all servers across AZs so everyone sees the same files, or S3 with presigned URLs for whole objects. Choice is access pattern: partial edits and many small files lean EFS; large whole objects lean S3.",
            "Protect EFS with security groups, access policies, and access points with scoped identities; encrypt in transit and at rest.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws efs describe-file-systems \\\n  --query "FileSystems[].{Id:FileSystemId,Size:SizeInBytes.Value,Encrypted:Encrypted}"',
          explanation: {
            ar: "عرض أنظمة ملفات EFS وأحجامها وتشفيرها.",
            en: "Show EFS file systems, sizes, and encryption.",
          },
          expectedOutput: "fs-0123456789abcdef0 encrypted true",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: EFS مرن لكنه ليس الأرخص",
            en: "Note: EFS is elastic but not cheapest",
          },
          body: {
            ar: "بيانات ضخمة نادرا ما تُلمس مكانها S3 بأرشيفه، لا نظام ملفات حي.",
            en: "Huge rarely touched data belongs in S3 archive, not a live filesystem.",
          },
        },
      },
      {
        title: {
          ar: "نسخ 3-2-1 مجرب الاسترداد (Tested 3-2-1 Backup)",
          en: "Tested 3-2-1 backup",
        },
        paragraphs: {
          ar: [
            "قاعدة 3-2-1: ثلاث نسخ على وسيطين مختلفين وواحدة خارج الموقع. في AWS: بيانات حية، لقطات ونسخ AWS Backup مجدولة بسياسات احتفاظ، ونسخة عبر منطقة أو حساب نسخ منفصل لا يصله مهاجم الإنتاج. AWS Backup يوحد جدولة وحماية EBS وRDS وEFS وDynamoDB من مكان واحد بقبو (Vault) وقفل امتثال.",
            "اختبار الاسترداد ربع سنوي بزمن مقاس وبيانات متحقق منها؛ نسخة لم تُسترد قط افتراض لا ضمان.",
          ],
          en: [
            "The 3-2-1 rule: three copies, two media, one offsite. In AWS: live data, scheduled snapshots/AWS Backup with retention policies, and a copy in another Region or separate backup account unreachable by a production attacker. AWS Backup unifies scheduling/protection for EBS, RDS, EFS, and DynamoDB from one place with a vault and compliance lock.",
            "Quarterly restore tests with measured time and verified data; a never-restored backup is an assumption, not a guarantee.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws backup list-backup-plans \\\n  --query "BackupPlansList[].{Name:BackupPlanName,Id:BackupPlanId}"',
          explanation: {
            ar: "عرض خطط النسخ الاحتياطي المركزية.",
            en: "Show central backup plans.",
          },
          expectedOutput: "daily-prod-plan",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسخ في نفس الحساب والمنطقة فقط",
            en: "Warning: backups only in same account/Region",
          },
          body: {
            ar: "اختراق حساب أو كارثة منطقة يأخذ الأصل والنسخة معا؛ اعزل نسخة بحساب ومنطقة.",
            en: "Account compromise or Region disaster takes original and copy together; isolate a copy by account and Region.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات مهمة على تخزين محلي مؤقت",
          en: "Mistake: important data on instance store",
        },
        body: {
          ar: "إيقاف خادم يمحوها نهائيا؛ المحلي لذاكرة مؤقتة قابلة لإعادة البناء فقط.",
          en: "Stopping the instance erases it forever; local is for rebuildable cache only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطات بلا اختبار استرداد",
          en: "Mistake: snapshots without restore tests",
        },
        body: {
          ar: "تكتشف فساد النسخة يوم الكارثة؛ استرد دوريا وقس الزمن وتحقق البيانات.",
          en: "You discover backup corruption on disaster day; restore periodically, measure time, verify data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملفات مشتركة على أقراص محلية لأسطول",
          en: "Mistake: shared files on fleet-local disks",
        },
        body: {
          ar: "كل خادم يرى جزيرة ملفات مختلفة؛ EFS أو S3 يوحدان الرؤية.",
          en: "Each server sees a different file island; EFS or S3 unify the view.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة تخزين تطبيق ثلاثي الطبقات (Exercise: three-tier storage plan)",
          en: "Exercise: storage plan for a three-tier app",
        },
        prompt: {
          ar: "تطبيق ويب برفعات مستخدمين وقاعدة معاملات وسجلات ضخمة: اختر تخزين كل طبقة ونسخها الاحتياطي وبرر.",
          en: "Web app with user uploads, transactional database, and huge logs: choose each tier's storage and backup, with justification.",
        },
        requirements: {
          ar: ["ثلاث طبقات بأنماط وصول مبررة.", "نسخ معزول مجرب الاسترداد."],
          en: [
            "Three tiers with justified access patterns.",
            "Isolated tested-restore backup.",
          ],
        },
        hint: {
          ar: "طابق النمط مع الوصول: كتل لقاعدة، كائنات لرفعات وسجلات.",
          en: "Match pattern to access: block for DB, object for uploads/logs.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nDB: RDS on io2/gp3, automated backups + cross-Region copy\nUploads: S3 private + presigned URLs, versioning on\nLogs: S3 lifecycle to Glacier; app servers stateless on ASG\nBackup vault in separate account, quarterly restore drill\nEOF",
          explanation: {
            ar: "خطة تخزين ثلاثية الطبقات بنسخ معزول.",
            en: "Three-tier storage plan with isolated backup.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تمرين استرداد موقوت (Exercise: timed restore drill)",
          en: "Exercise: timed restore drill",
        },
        prompt: {
          ar: "صمم تمرين استرداد من لقطة لبيئة معزولة: خطوات وقياس زمن وتحقق بيانات ومعيار نجاح.",
          en: "Design a restore drill from snapshot to isolated environment: steps, timing, data verification, success criteria.",
        },
        requirements: {
          ar: ["زمن استرداد مقاس ومستهدف.", "تحقق سلامة بيانات محدد."],
          en: [
            "Measured and targeted restore time.",
            "Specific data-integrity verification.",
          ],
        },
        hint: {
          ar: "الاسترداد الناجح بيانات صحيحة في زمن معروف، لا مجرد قرص ظهر.",
          en: "Successful restore is correct data in known time, not just a disk appearing.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\n1) Copy snapshot to drill account/Region, create volume, attach to isolated instance\n2) Start app, run smoke queries, checksum sample tables\n3) Record elapsed time vs RTO target; file gaps as tasks\nEOF",
          explanation: {
            ar: "تمرين استرداد بقياس وتحقق ومعيار نجاح.",
            en: "Restore drill with measurement, verification, success criteria.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نمط الوصول يختار كتلا أو ملفات أو كائنات.",
      "EBS قرص مستقل يعيش بعد خادمه ويلقط تدريجيا.",
      "EFS ملفات مشتركة مرنة عبر أسطول ومناطق.",
      "تخزين محلي سريع زائل للذاكرة المؤقتة فقط.",
      "نسخ 3-2-1 معزول ومجرب الاسترداد هو الضمان الحقيقي.",
    ],
    takeawaysEn: [
      "Access pattern chooses block, file, or object.",
      "EBS is an independent disk outliving its instance, snapshotted incrementally.",
      "EFS is elastic shared files across fleet and AZs.",
      "Instance store is fast and ephemeral, for cache only.",
      "Isolated, restore-tested 3-2-1 backup is the real guarantee.",
    ],
    glossary: [
      {
        term: "تخزين كتل (Block Storage)",
        definition: {
          ar: "قرص خام بوصول عشوائي لخادم واحد كـEBS.",
          en: "A raw random-access disk for one server, like EBS.",
        },
      },
      {
        term: "لقطة (Snapshot)",
        definition: {
          ar: "نسخة تدريجية من قرص EBS تحفظ في S3.",
          en: "An incremental EBS volume copy stored in S3.",
        },
      },
      {
        term: "نظام ملفات مرن (EFS)",
        definition: {
          ar: "ملفات NFS مشتركة تكبر تلقائيا عبر مناطق توافر.",
          en: "Shared NFS files auto-growing across AZs.",
        },
      },
      {
        term: "تخزين محلي مؤقت (Instance Store)",
        definition: {
          ar: "أقراص فيزيائية بالخادم سريعة تزول بإيقافه.",
          en: "Physical host disks, fast, vanishing on stop.",
        },
      },
      {
        term: "هدف زمن استرداد (RTO)",
        definition: {
          ar: "أقصى زمن مقبول لعودة الخدمة بعد كارثة.",
          en: "Maximum acceptable time to restore service after disaster.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# AWS CLI: EBS volume and snapshot\naws ec2 create-volume --availability-zone eu-west-1a --size 100 --volume-type gp3 --encrypted\naws ec2 create-snapshot --volume-id vol-0123456789abcdef0",
    quiz: [
      {
        questionAr:
          "قاعدة معاملات تحتاج قرصا بزمن استجابة ثابت وIOPS عالية. الاختيار؟",
        questionEn:
          "A transactional database needs consistent latency and high IOPS. Choice?",
        optionsAr: [
          "S3 كائنات",
          "تخزين محلي مؤقت",
          "أرشيف جليدي",
          "EBS من نوع io2 أو gp3 مضبوط الأداء",
        ],
        optionsEn: [
          "S3 objects",
          "Instance store",
          "Glacier archive",
          "EBS io2 or performance-tuned gp3",
        ],
        answer: 3,
        explanationAr: "وصول كتل عشوائي ثابت يعني EBS أدائي.",
        explanationEn: "Consistent random block access means performance EBS.",
      },
      {
        questionAr:
          "أسطول خوادم يجب أن يرى نفس ملفات الرفع المعدلة جزئيا. الحل؟",
        questionEn:
          "A fleet must see the same partially edited upload files. Solution?",
        optionsAr: [
          "EFS مركب على كل الخوادم عبر المناطق",
          "قرص محلي لكل خادم",
          "نسخ يدوي ليلي بين الخوادم",
          "ذاكرة كل خادم فقط",
        ],
        optionsEn: [
          "EFS mounted on all servers across AZs",
          "Local disk per server",
          "Nightly manual copy between servers",
          "Each server's RAM only",
        ],
        answer: 0,
        explanationAr: "ملفات مشتركة معدلة تعني نظام ملفات مشتركا.",
        explanationEn: "Shared edited files mean a shared filesystem.",
      },
      {
        questionAr:
          "بيانات ذاكرة مؤقتة قابلة لإعادة البناء وتحتاج أقصى سرعة محلية. مكانها؟",
        questionEn:
          "Rebuildable cache data needing maximum local speed. Its place?",
        optionsAr: [
          "أرشيف عميق",
          "تخزين محلي مؤقت Instance Store",
          "لقطات EBS",
          "حاوية عامة",
        ],
        optionsEn: [
          "Deep Archive",
          "Instance store",
          "EBS snapshots",
          "Public bucket",
        ],
        answer: 1,
        explanationAr: "سرعة قصوى وفقد مقبول يعني تخزينا محليا مؤقتا.",
        explanationEn:
          "Maximum speed with acceptable loss means instance store.",
      },
      {
        questionAr: "نسخ احتياطية في نفس حساب ومنطقة الإنتاج فقط. الخطر؟",
        questionEn:
          "Backups only in the production account and Region. The risk?",
        optionsAr: [
          "النسخ أسرع أكثر من اللازم",
          "لا خطر إطلاقا",
          "اختراق أو كارثة يأخذ الأصل والنسخة معا",
          "كلفة تخزين أقل",
        ],
        optionsEn: [
          "Backups too fast",
          "No risk at all",
          "Compromise or disaster takes original and copy together",
          "Lower storage cost",
        ],
        answer: 2,
        explanationAr: "العزل بحساب ومنطقة شرط نسخة تنجو من كارثة أصلها.",
        explanationEn:
          "Account/Region isolation lets a copy survive its original's disaster.",
      },
    ],
  },
  {
    slug: "vpc-networking-foundations",
    titleAr:
      "الشبكة الافتراضية VPC: شبكات فرعية وتوجيه وجدران (VPC Networking Foundations)",
    titleEn: "VPC networking: subnets, routing, and firewalls",
    summaryAr:
      "شبكتك الخاصة داخل AWS: سحابة افتراضية خاصة (VPC) بعناوين CIDR، وشبكات فرعية عامة وخاصة (Public/Private Subnets) عبر مناطق توافر، وجداول توجيه (Route Tables) وبوابة إنترنت (Internet Gateway) وبوابة NAT، ومجموعات أمن (Security Groups) وقوائم تحكم شبكية (Network ACLs)، حتى تبني شبكة إنتاجية معزولة الطبقات بوعي.",
    summaryEn:
      "Your private network inside AWS: a VPC with CIDR addressing, public/private subnets across AZs, route tables, Internet Gateway and NAT Gateway, security groups and network ACLs—building a production network with isolated tiers consciously.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
    prerequisitesAr: [
      "أساسيات شبكات: IP وCIDR وبوابة افتراضية.",
      "إتمام دروس EC2 ومجموعات الأمن.",
    ],
    prerequisitesEn: [
      "Networking basics: IP, CIDR, default gateway.",
      "Completed EC2 and security group lessons.",
    ],
    objectivesAr: [
      "تخطيط عناوين CIDR لشبكة VPC وشبكات فرعية بلا تداخل.",
      "التمييز بين شبكة فرعية عامة وخاصة بجدول توجيهها.",
      "شرح بوابة إنترنت وبوابة NAT واتجاهات حركة كل منهما.",
      "التمييز بين مجموعات أمن وقوائم ACL بحالة الاتصال والنطاق.",
      "تصميم شبكة ثلاثية الطبقات عبر منطقتي توافر.",
    ],
    objectivesEn: [
      "Plan CIDR addressing for a VPC and subnets without overlap.",
      "Distinguish public vs private subnet by its route table.",
      "Explain Internet Gateway vs NAT Gateway traffic directions.",
      "Distinguish security groups vs ACLs by statefulness and scope.",
      "Design a three-tier network across two AZs.",
    ],
    explanationAr: [
      "VPC شبكة افتراضية معزولة داخل منطقة، بعناوين خاصة تختارها بصيغة CIDR مثل 10.0.0.0/16 تعطي 65536 عنوانا. داخلها شبكات فرعية (Subnets) كل منها في منطقة توافر واحدة، تقسم الشبكة طبقات: عامة للموازنات، وخاصة للتطبيقات، وخاصة أعمق لقواعد البيانات. تخطيط العناوين من اليوم الأول يمنع تداخلا مؤلما عند ربط شبكات لاحقا.",
      "العام والخاص ليسا صفة سحرية بل جدول توجيه (Route Table): شبكة فرعية عامة جدولها يوجه 0.0.0.0/0 لبوابة إنترنت (Internet Gateway) فتصلها الإنترنت وتصلها، وخاصة جدولها بلا بوابة إنترنت فلا دخول مباشر، وتخرج للإنترنت عبر بوابة NAT في شبكة عامة لتنزيل تحديثات دون أن تُرى. من يقرأ جداول التوجيه يفهم الشبكة كلها.",
      "جداران بمستويين: مجموعة الأمن (Security Group) حول المورد، سماح فقط ومتتبعة حالة (Stateful) فالرد على طلب مسموح يمر تلقائيا، وتشير لمجموعات أخرى كمصدر فتبني طبقات: قاعدة تقبل 5432 من مجموعة تطبيق فقط. قائمة التحكم الشبكية (Network ACL) حول الشبكة الفرعية، سماح ومنع وعديمة حالة (Stateless) فتحتاج قواعد رد صريحة، وتفيد حاجزا خشنًا إضافيا.",
      "شبكة إنتاجية نموذجية: موازن عام في شبكتين عامتين، تطبيق خاص في شبكتين خاصتين، قاعدة في شبكتين معزولتين بلا خروج إنترنت، بوابة NAT لكل منطقة توافر حتى لا تصبح نقطة فشل، ونقاط نهاية VPC (VPC Endpoints) لخدمات AWS دون عبور إنترنت. العزل طبقات، وكل طبقة تقبل من التي فوقها فقط.",
    ],
    explanationEn: [
      "A VPC is an isolated virtual network in a Region with private addresses you choose in CIDR form, e.g. 10.0.0.0/16 giving 65,536 addresses. Inside, subnets each live in one AZ, dividing the network into tiers: public for balancers, private for apps, deeper private for databases. Address planning from day one prevents painful overlap when connecting networks later.",
      "Public and private are not magic properties but route tables: a public subnet routes 0.0.0.0/0 to an Internet Gateway so the internet reaches it and it reaches out; a private subnet has no internet gateway route, so no direct inbound, and exits via a NAT Gateway in a public subnet for updates without being seen. Whoever reads route tables understands the whole network.",
      "Two firewall levels: security groups wrap the resource, allow-only and stateful so replies to allowed requests pass automatically, and can reference other groups as sources to build tiers: a database accepts 5432 only from the app group. Network ACLs wrap the subnet, allow and deny, stateless needing explicit reply rules, useful as an extra coarse guardrail.",
      "A typical production network: public balancer in two public subnets, private app in two private subnets, database in two isolated subnets with no internet egress, a NAT Gateway per AZ so it is not a failure point, and VPC Endpoints to AWS services without crossing the internet. Isolation is layered; each tier accepts only from the one above.",
    ],
    sections: [
      {
        title: {
          ar: "تخطيط عناوين بلا ندم (CIDR Planning Without Regret)",
          en: "CIDR planning without regret",
        },
        paragraphs: {
          ar: [
            "اختر /16 لشبكة إنتاج تمنح مجالا واسعا، وقسمها /24 لكل شبكة فرعية طبقة ومنطقة: عامة أ وب، خاصة أ وب، بيانات أ وب، واترك فجوات لنمو مستقبلي. تجنب عناوين تتداخل مع شبكة مكتبك أو شبكات ستربطها لاحقا؛ إعادة عنونة شبكة حية مشروع مؤلم.",
            "وثق خطة العناوين في مستودع البنية ككود؛ عنوان بلا توثيق يصبح لغزا يخاف الجميع لمسه.",
          ],
          en: [
            "Choose a /16 for production giving wide room, split /24 per tier/AZ subnet: public A/B, private A/B, data A/B, leaving gaps for future growth. Avoid addresses overlapping your office network or networks you will connect later; re-addressing a live network is a painful project.",
            "Document the address plan in your infrastructure-as-code repository; an undocumented address becomes a mystery everyone fears touching.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws ec2 create-vpc --cidr-block 10.0.0.0/16 \\\n  --tag-specifications 'ResourceType=vpc,Tags=[{Key=Name,Value=sanad-prod}]'\naws ec2 create-subnet --vpc-id vpc-0123456789abcdef0 \\\n  --cidr-block 10.0.1.0/24 --availability-zone eu-west-1a",
          explanation: {
            ar: "إنشاء VPC وشبكة فرعية أولى بعناوين مخططة.",
            en: "Create a VPC and first subnet with planned addressing.",
          },
          expectedOutput: "vpc-0123456789abcdef0 available",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اترك فجوات نمو",
            en: "Tip: leave growth gaps",
          },
          body: {
            ar: "عناوين متلاصقة بلا فراغ تخنق إضافة طبقات ومناطق لاحقا.",
            en: "Tightly packed addresses with no gaps choke adding tiers and AZs later.",
          },
        },
        table: {
          title: {
            ar: "قرار: أين تضع كل طبقة؟ (Decision Guide)",
            en: "Decision: where does each tier live?",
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
                "شبكة عامة",
                "موازنات حمل وبوابات NAT فقط",
                "مكشوفة للإنترنت بجدولها",
              ],
              cellsEn: [
                "Public subnet",
                "Load balancers and NAT gateways only",
                "Internet-exposed by its route table",
              ],
            },
            {
              cellsAr: [
                "شبكة خاصة",
                "خوادم تطبيق تخرج عبر NAT",
                "لا دخول مباشر من إنترنت",
              ],
              cellsEn: [
                "Private subnet",
                "App servers exiting via NAT",
                "No direct internet inbound",
              ],
            },
            {
              cellsAr: [
                "شبكة معزولة",
                "قواعد بيانات بلا خروج إنترنت",
                "تحديثات عبر وكلاء داخليين",
              ],
              cellsEn: [
                "Isolated subnet",
                "Databases with no internet egress",
                "Updates via internal proxies",
              ],
            },
            {
              cellsAr: [
                "نقطة نهاية VPC",
                "وصول S3/DynamoDB دون إنترنت",
                "كلفة نقطة نهاية لبعض الخدمات",
              ],
              cellsEn: [
                "VPC Endpoint",
                "Reach S3/DynamoDB without internet",
                "Endpoint cost for some services",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توجيه يصنع العام والخاص (Routing Makes Public/Private)",
          en: "Routing makes public and private",
        },
        paragraphs: {
          ar: [
            "شبكة فرعية بلا مسار لبوابة إنترنت خاصة مهما سميتها، وبمسار إليها عامة مهما ظننتها محمية. راجع جداول التوجيه عند أي لغز وصول: خادم خاص لا ينزل تحديثات يعني مسار NAT مفقود أو بوابة NAT في منطقة أخرى سقطت، وقاعدة بيانات تصلها الإنترنت تعني مسارا خاطئا خطيرا.",
            "بوابة NAT لكل منطقة توافر في الإنتاج؛ واحدة مشتركة توفر مالا وتصنع نقطة فشل عابرة للمناطق.",
          ],
          en: [
            "A subnet without an internet-gateway route is private whatever you named it; with one it is public however protected you thought it. Review route tables at any access mystery: a private server not downloading updates means a missing NAT route or a fallen NAT in another AZ; a database reachable from the internet means a dangerous wrong route.",
            "A NAT Gateway per AZ in production; one shared saves money and creates a cross-AZ failure point.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ec2 describe-route-tables \\\n  --filters Name=vpc-id,Values=vpc-0123456789abcdef0 \\\n  --query "RouteTables[].{Id:RouteTableId,Routes:Routes[].DestinationCidrBlock}"',
          explanation: {
            ar: "عرض جداول توجيه الشبكة ووجهاتها.",
            en: "Show the VPC route tables and destinations.",
          },
          expectedOutput: "0.0.0.0/0 -> igw / nat",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اسم خاص لا يحمي",
            en: "Warning: a private name does not protect",
          },
          body: {
            ar: "الحماية في جدول التوجيه ومجموعات الأمن، لا في اسم الشبكة الفرعية.",
            en: "Protection lives in route tables and security groups, not the subnet name.",
          },
        },
      },
      {
        title: {
          ar: "طبقات تقبل من فوقها فقط (Tiers Accept Only From Above)",
          en: "Tiers accept only from above",
        },
        paragraphs: {
          ar: [
            "سلسلة مجموعات أمن: موازن يقبل 443 من العالم، تطبيق يقبل 8080 من مجموعة موازن فقط، قاعدة تقبل 5432 من مجموعة تطبيق فقط. مهاجم اخترق الموازن لا يرى القاعدة مباشرة، وكل طبقة تضيق ما بعدها. الإشارة لمجموعات بدل عناوين تجعل القواعد تتبع الأسطول المتوسع تلقائيا.",
            "راجع قواعد 0.0.0.0/0 دوريا؛ كل واحدة يجب أن تبرر وجودها كتابة أو تُحذف.",
          ],
          en: [
            "A security-group chain: balancer accepts 443 from the world, app accepts 8080 only from the balancer group, database accepts 5432 only from the app group. An attacker compromising the balancer cannot see the database directly; each tier narrows the next. Referencing groups instead of addresses makes rules follow the scaling fleet automatically.",
            "Review 0.0.0.0/0 rules periodically; each must justify itself in writing or be deleted.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ec2 describe-security-groups \\\n  --filters Name=vpc-id,Values=vpc-0123456789abcdef0 \\\n  --query "SecurityGroups[].{Name:GroupName,Ingress:IpPermissions[].FromPort}"',
          explanation: {
            ar: "عرض مجموعات أمن الشبكة ومنافذ دخولها.",
            en: "Show VPC security groups and ingress ports.",
          },
          expectedOutput: "alb-sg 443, app-sg 8080, db-sg 5432",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سلسلة مجموعات لا عناوين واسعة",
            en: "Security: group chains, not broad addresses",
          },
          body: {
            ar: "قاعدة تقبل من مجموعة الطبقة فوقها فقط أقوى من نطاق عناوين واسع.",
            en: "Accepting only from the tier-above group beats a broad address range.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة بيانات في شبكة عامة",
          en: "Mistake: database in a public subnet",
        },
        body: {
          ar: "مسار إنترنت مباشر لقاعدة بيانات دعوة اختراق؛ اعزلها بلا خروج.",
          en: "A direct internet route to a database invites breach; isolate it with no egress.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة NAT واحدة لكل المناطق",
          en: "Mistake: one NAT Gateway for all AZs",
        },
        body: {
          ar: "سقوط منطقتها يقطع خروج كل الشبكات الخاصة؛ NAT لكل منطقة في الإنتاج.",
          en: "Its AZ falling cuts egress for all private subnets; NAT per AZ in production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عناوين متداخلة مع شبكة المكتب",
          en: "Mistake: addresses overlapping the office network",
        },
        body: {
          ar: "ربط VPN لاحقا يصبح مستحيلا بلا إعادة عنونة مؤلمة؛ خطط من البداية.",
          en: "Later VPN connection becomes impossible without painful re-addressing; plan from the start.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم شبكة ثلاثية الطبقات (Exercise: three-tier network)",
          en: "Exercise: design a three-tier network",
        },
        prompt: {
          ar: "ارسم VPC بـ/16 وست شبكات فرعية عبر منطقتين لموازن وتطبيق وقاعدة، مع جداول توجيه وسلسلة مجموعات أمن.",
          en: "Draw a /16 VPC with six subnets across two AZs for balancer, app, and database, with route tables and a security-group chain.",
        },
        requirements: {
          ar: ["عناوين CIDR بلا تداخل وفجوات نمو.", "قاعدة بلا مسار إنترنت."],
          en: [
            "Non-overlapping CIDRs with growth gaps.",
            "Database with no internet route.",
          ],
        },
        hint: {
          ar: "العام للموازن فقط، والقاعدة أعمق طبقة معزولة.",
          en: "Public for balancer only; database deepest isolated tier.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nVPC 10.0.0.0/16\nPublic  10.0.1.0/24 (AZ-a), 10.0.2.0/24 (AZ-b) -> IGW, ALB + NAT each\nPrivate 10.0.11.0/24, 10.0.12.0/24 -> NAT per AZ, app ASG\nData    10.0.21.0/24, 10.0.22.0/24 -> no internet route, RDS\nSG chain: world-443->alb, alb-8080->app, app-5432->db\nEOF",
          explanation: {
            ar: "شبكة ثلاثية الطبقات معزولة عبر منطقتين.",
            en: "Three-tier isolated network across two AZs.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص خادما خاصا لا يحدث (Exercise: private server cannot update)",
          en: "Exercise: diagnose a private server that cannot update",
        },
        prompt: {
          ar: "خادم خاص يفشل تنزيل تحديثات بينما جاره في منطقة أخرى ينجح: اذكر فحوص توجيه وNAT ومجموعات أمن مرتبة.",
          en: "A private server fails downloading updates while its neighbor in another AZ succeeds: list ordered route, NAT, and security-group checks.",
        },
        requirements: {
          ar: ["فحوص مرتبة من التوجيه للخارج.", "سبب جذري مرجح لكل فحص."],
          en: [
            "Checks ordered from routing outward.",
            "Likely root cause per check.",
          ],
        },
        hint: {
          ar: "اقرأ جدول توجيه شبكته الفرعية أولا دائما.",
          en: "Always read its subnet route table first.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\n1) Route table: 0.0.0.0/0 -> NAT in same AZ? missing/wrong target\n2) NAT gateway state available + Elastic IP attached?\n3) SG egress allows 443; NACL allows ephemeral return ports\n4) DNS resolution inside VPC enabled?\nEOF",
          explanation: {
            ar: "تشخيص منهجي لخروج شبكة خاصة.",
            en: "Methodical private-egress diagnosis.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VPC شبكة معزولة بعناوين تخططها بلا تداخل.",
      "جدول التوجيه يصنع العام والخاص لا الاسم.",
      "NAT خروج بلا دخول، وبوابة إنترنت اتجاهان.",
      "مجموعات أمن متتبعة حالة وتشير لبعضها طبقات.",
      "قاعدة بيانات أعمق طبقة بلا مسار إنترنت.",
    ],
    takeawaysEn: [
      "A VPC is an isolated network with non-overlapping planned addressing.",
      "Route tables make public/private, not names.",
      "NAT is egress without inbound; internet gateway is both ways.",
      "Security groups are stateful and reference each other in tiers.",
      "The database is the deepest tier with no internet route.",
    ],
    glossary: [
      {
        term: "سحابة افتراضية خاصة (VPC)",
        definition: {
          ar: "شبكة افتراضية معزولة داخل منطقة AWS بعناوين تختارها.",
          en: "An isolated virtual network in an AWS Region with your addressing.",
        },
      },
      {
        term: "شبكة فرعية (Subnet)",
        definition: {
          ar: "قسم من VPC في منطقة توافر واحدة لطبقة موارد.",
          en: "A VPC slice in one AZ for a resource tier.",
        },
      },
      {
        term: "جدول توجيه (Route Table)",
        definition: {
          ar: "قواعد وجهات حركة شبكة فرعية وبواباتها.",
          en: "Rules for a subnet's traffic destinations and gateways.",
        },
      },
      {
        term: "بوابة NAT (NAT Gateway)",
        definition: {
          ar: "خروج شبكات خاصة للإنترنت دون دخول مباشر إليها.",
          en: "Private-subnet internet egress without direct inbound.",
        },
      },
      {
        term: "قائمة تحكم شبكية (Network ACL)",
        definition: {
          ar: "جدار عديم حالة حول شبكة فرعية بسماح ومنع.",
          en: "A stateless allow/deny firewall around a subnet.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: inspect VPC routing\naws ec2 describe-vpcs --query "Vpcs[].{Id:VpcId,Cidr:CidrBlock}"\naws ec2 describe-route-tables --query "RouteTables[].Routes[].DestinationCidrBlock"',
    quiz: [
      {
        questionAr:
          "شبكة فرعية اسمها private لكن جدولها يوجه 0.0.0.0/0 لبوابة إنترنت وخوادمها بعناوين عامة. حقيقتها؟",
        questionEn:
          "A subnet named private routes 0.0.0.0/0 to an internet gateway and its servers have public IPs. Its reality?",
        optionsAr: [
          "عامة فعليا؛ جدول التوجيه يصنع الحقيقة لا الاسم",
          "خاصة لأن اسمها كذلك",
          "معزولة تماما",
          "محمية بمجموعة أمن وحدها عن كل خطر",
        ],
        optionsEn: [
          "Effectively public; the route table makes reality, not the name",
          "Private because of its name",
          "Fully isolated",
          "Protected by security group alone from all risk",
        ],
        answer: 0,
        explanationAr: "العام والخاص صفة توجيه قبل أي تسمية.",
        explanationEn:
          "Public/private is a routing property before any naming.",
      },
      {
        questionAr:
          "قاعدة بيانات تقبل 5432 من مجموعة أمن التطبيق فقط. ميزة الإشارة لمجموعة؟",
        questionEn:
          "A database accepts 5432 only from the app security group. Benefit of group referencing?",
        optionsAr: [
          "تشفير تلقائي للبيانات",
          "القاعدة تتبع أسطول التطبيق المتوسع تلقائيا بلا عناوين ثابتة",
          "نسخ احتياطي مجاني",
          "إلغاء الحاجة لكلمة مرور",
        ],
        optionsEn: [
          "Automatic data encryption",
          "The rule follows the scaling app fleet automatically without fixed addresses",
          "Free backups",
          "No password needed",
        ],
        answer: 1,
        explanationAr: "المجموعات هوية طبقة تتحرك مع الأسطول.",
        explanationEn: "Groups are tier identity moving with the fleet.",
      },
      {
        questionAr:
          "خوادم خاصة في منطقتين تخرج عبر بوابة NAT واحدة سقطت منطقتها. الأثر؟",
        questionEn:
          "Private servers in two AZs exit via one NAT whose AZ fell. Impact?",
        optionsAr: [
          "لا أثر إطلاقا",
          "تتحول الشبكات لعامة",
          "ينقطع خروج المنطقتين معا؛ NAT لكل منطقة في الإنتاج",
          "تتضاعف السرعة",
        ],
        optionsEn: [
          "No impact at all",
          "Subnets become public",
          "Egress cuts for both AZs; NAT per AZ in production",
          "Speed doubles",
        ],
        answer: 2,
        explanationAr: "بوابة مشتركة نقطة فشل عابرة للمناطق.",
        explanationEn: "A shared gateway is a cross-AZ failure point.",
      },
      {
        questionAr: "فرق مجموعة أمن وقائمة ACL الجوهري؟",
        questionEn: "Essential difference between security group and NACL?",
        optionsAr: [
          "لا فرق بينهما",
          "القائمة أسرع دائما",
          "المجموعة للفوترة فقط",
          "المجموعة حول مورد متتبعة حالة سماح فقط، والقائمة حول شبكة فرعية عديمة حالة بسماح ومنع",
        ],
        optionsEn: [
          "No difference",
          "ACL always faster",
          "Group is for billing only",
          "Group wraps a resource, stateful, allow-only; ACL wraps a subnet, stateless, allow and deny",
        ],
        answer: 3,
        explanationAr: "النطاق والحالة والمنع تميز الجدارين.",
        explanationEn:
          "Scope, statefulness, and deny distinguish the two firewalls.",
      },
    ],
  },
];
