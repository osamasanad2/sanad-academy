import type { CourseLesson } from "@/data/course-types";

export const azureUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "azure-storage-accounts-blob-files",
    titleAr:
      "حسابات التخزين وBlob وFiles: تخزين كائنات وملفات بتكرار ودورة حياة (Storage Accounts, Blob & Files)",
    titleEn:
      "Storage accounts, Blob, and Files: object and file storage with redundancy and lifecycle",
    summaryAr:
      "تخزين Azure الأساسي: حساب تخزين (Storage Account) وحاويات Blob (Blob Containers) وفئات وصول ساخنة وباردة وأرشيفية (Hot/Cool/Archive)، وتكرار (Redundancy) من LRS إلى GZRS، وروابط SAS وإصدارات (Versioning) وحذف ناعم (Soft Delete) ودورة حياة (Lifecycle)، وAzure Files لملفات SMB وNFS مشتركة.",
    summaryEn:
      "Core Azure storage: Storage Accounts, Blob Containers, Hot, Cool, and Archive access tiers, redundancy from LRS to GZRS, SAS links, Versioning, Soft Delete, Lifecycle, and Azure Files for shared SMB and NFS.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-overview",
    prerequisitesAr: [
      "إكمال وحدة الأساس والهوية والحوكمة والحوسبة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the foundations, identity, governance, and compute unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "اختيار نوع حساب تخزين وفئة وصول (Access Tier) بحسب نمط الاستخدام.",
      "اختيار تكرار (Redundancy) LRS وZRS وGRS وGZRS بحسب خطر الفشل.",
      "حماية Blob بهوية مُدارة وSAS قصير وحذف ناعم وإصدارات.",
      "أتمتة دورة حياة (Lifecycle) لنقل البارد للأرشيف وحذف المنتهي.",
      "التمييز بين Blob وFiles وQueue وTable وData Lake.",
    ],
    objectivesEn: [
      "Choose storage account type and access tier by usage pattern.",
      "Choose LRS, ZRS, GRS, GZRS redundancy by failure risk.",
      "Protect Blob with managed identity, short SAS, soft delete, versioning.",
      "Automate lifecycle moving cold data to archive and deleting expired.",
      "Distinguish Blob, Files, Queue, Table, and Data Lake.",
    ],
    explanationAr: [
      "حساب التخزين (Storage Account) حدود أسماء وفوترة وتكرار لخدمات تخزين: Blob للكائنات كصور ونسخ وملفات تطبيق، وFiles لأسهم ملفات SMB وNFS تصلها آلات كقرص شبكة، وQueue لرسائل بسيطة، وTable لبيانات NoSQL مفتاح وقيمة، وData Lake Gen2 لتحليلات بمساحة أسماء هرمية. حساب واحد لكل غرض وبيئة أوضح صلاحيات وكلفة من حساب عملاق لكل شيء.",
      "كائنات Blob أنواع: كتلية (Block Blobs) لملفات عامة تُرفع كتلا، وإلحاقية (Append) لسجلات تُضاف، وصفحية (Page) لأقراص آلات. فئات الوصول مقايضة سعر تخزين مقابل سعر وصول: ساخنة (Hot) لمتكرر، وباردة (Cool) لنادر بثلاثين يومًا، وباردة جدًا وأرشيفية (Archive) لأرشيف طويل باسترجاع بطيء ساعات. نقل كائن بين الفئات بدورة حياة تلقائية بحسب عمره وآخر وصول إليه.",
      "التكرار (Redundancy) درجات حماية من فشل: محلي (LRS) ثلاث نسخ في مركز بيانات، ومنطقي (ZRS) عبر مناطق توافر، وجغرافي (GRS) نسخ لمنطقة مقترنة، وجغرافي منطقي (GZRS) يجمعهما، ونسخ قراءة للثانوية (RA-GRS) يتيح قراءة عند عطل أساسية. التكرار يحمي من عطل عتاد لا من حذف أو تشفير فدية أو خطأ تطبيق ينسخ نفسه للثانوية، فهو ليس نسخًا احتياطيًا.",
      "الوصول الآمن يبدأ بإغلاق العام: حاويات خاصة افتراضيًا، وهوية مُدارة بصلاحيات بيانات (Storage Blob Data Reader/Contributor) للتطبيقات، وتوقيع وصول مشترك (Shared Access Signature - SAS) برابط قصير العمر محدود الصلاحيات والحاوية وعنوان IP لمشاركة مؤقتة، ومفاتيح حساب (Account Keys) كلمة سر شاملة تُخفى وتُدور وتُعطل عند الإمكان. إصدارات (Versioning) وحذف ناعم (Soft Delete) وقفل عدم قابلية تغيير (Immutable Storage) تحمي من حذف وعبث.",
    ],
    explanationEn: [
      "A Storage Account is the naming, billing, and redundancy boundary for storage services: Blob for objects like images, backups, and app files; Files for SMB and NFS shares VMs mount as network drives; Queue for simple messages; Table for key-value NoSQL; Data Lake Gen2 for analytics with hierarchical namespace. One account per purpose and environment beats one giant account for everything in permissions and cost.",
      "Blob types: Block Blobs for general files uploaded in blocks, Append for logs, Page for VM disks. Access tiers trade storage price against access price: Hot for frequent, Cool for infrequent thirty days, Cold and Archive for long archive with hours-slow retrieval. Lifecycle rules move objects between tiers automatically by age and last access.",
      "Redundancy grades failure protection: LRS three copies in one facility, ZRS across Availability Zones, GRS replication to the paired Region, GZRS combining both, RA-GRS allowing reads from secondary during primary outage. Redundancy protects from hardware failure, not deletion, ransomware encryption, or app bugs replicating to secondary; it is not backup.",
      "Secure access starts closed: private containers by default, managed identity with data roles for apps, a Shared Access Signature (SAS) as a short-lived link limited by permission, container, and IP for temporary sharing, and account keys as master passwords hidden, rotated, and disabled where possible. Versioning, soft delete, and immutable storage protect against deletion and tampering.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم حسابات وحاويات وفئات (Account Design)",
          en: "Designing accounts, containers, and tiers",
        },
        paragraphs: {
          ar: [
            "افصل حسابات الإنتاج والتطوير والنسخ الاحتياطي، وحاويات بحسب حساسية البيانات ومالكها حتى تكون صلاحيات RBAC ودورة الحياة دقيقة. صور منتجات تُقرأ يوميًا ساخنة، وفواتير سنة باردة، وأرشيف قانوني سبع سنوات أرشيفي باسترجاع مخطط. اسم الحساب عالمي فريد وصغير الحروف، واتفاقية تسمية بالبيئة والغرض تمنع فوضى حسابات مجهولة المالك. راقب سعة وطلبات وكلفة خروج بيانات (Egress) فهي مفاجأة فواتير التخزين.",
          ],
          en: [
            "Separate production, development, and backup accounts, and containers by data sensitivity and owner so RBAC and lifecycle stay precise. Daily-read product images are Hot, year-old invoices Cool, seven-year legal archive Archive with planned retrieval. Account names are globally unique lowercase; naming by environment and purpose prevents ownerless account sprawl. Watch capacity, transactions, and egress cost, the storage bill surprise.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az storage account create -g rg-shop-prod -n stshopprod01 -l uaenorth \\\n  --sku Standard_ZRS --kind StorageV2 --allow-blob-public-access false\naz storage container create --account-name stshopprod01 -n product-images --auth-mode login",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: حسابات التخزين وBlob وFiles: تخزين كائنات وملفات بتكرار ودورة حياة.",
            en: "A runnable, reviewable practical example for: Storage accounts, Blob, and Files: object and file storage with redundancy and lifecycle.",
          },
          expectedOutput: "stshopprod01  Succeeded",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "عطّل الوصول العام على مستوى الحساب، لا تعتمد على إعداد كل حاوية وحدها.",
            en: "Disable public access at account level; do not rely on each container setting alone.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي تخزين وأي تكرار؟ (Decision Guide)",
            en: "Decision: which storage and redundancy?",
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
                "Blob ساخن ZRS",
                "صور وملفات تطبيق متكررة إنتاجية",
                "كلفة أعلى من LRS",
              ],
              cellsEn: [
                "Hot Blob ZRS",
                "Frequent production images and app files",
                "Higher cost than LRS",
              ],
            },
            {
              cellsAr: [
                "Blob أرشيفي GRS",
                "أرشيف قانوني طويل نادر الاسترجاع",
                "استرجاع ساعات وكلفة خروج",
              ],
              cellsEn: [
                "Archive Blob GRS",
                "Long legal archive, rare retrieval",
                "Hours retrieval and egress cost",
              ],
            },
            {
              cellsAr: [
                "Azure Files",
                "أسهم SMB/NFS لآلات وتطبيقات قديمة",
                "أغلى من Blob لملف بسيط",
              ],
              cellsEn: [
                "Azure Files",
                "SMB/NFS shares for VMs and legacy apps",
                "Pricier than Blob for simple files",
              ],
            },
            {
              cellsAr: [
                "Data Lake Gen2",
                "تحليلات وبيانات ضخمة هرمية",
                "تعقيد صلاحيات ومسارات",
              ],
              cellsEn: [
                "Data Lake Gen2",
                "Analytics and hierarchical big data",
                "Permission and path complexity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "SAS وهوية ومفاتيح (SAS, Identity & Keys)",
          en: "SAS, identity, and keys",
        },
        paragraphs: {
          ar: [
            "رابط SAS تفويض موقع بصلاحيات ومدة وعنوان مصدر، يُولد لتطبيق أو مستخدم لمشاركة ملف واحد ساعات لا مفتاح حساب أبدًا. SAS تفويض مستخدم (User Delegation SAS) مرتبط بهوية Entra فيُلغى بإلغائها، أأمن من SAS بمفتاح حساب. عطّل مصادقة المفتاح المشترك (Shared Key) حيث تدعم الخدمة هوية فقط، ودور المفاتيح المتبقية بجدولة، وراقب سجلات وصول التخزين لقراءات شاذة الحجم أو المصدر.",
          ],
          en: [
            "A SAS link is signed delegation with permissions, duration, and source IP, generated for one file for hours, never an account key. User delegation SAS ties to Entra identity and revokes with it, safer than account-key SAS. Disable shared-key authorization where identity-only is supported, rotate remaining keys on schedule, and monitor storage access logs for anomalous volume or source reads.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az storage account update -g rg-shop-prod -n stshopprod01 \\\n  --allow-shared-key-access false\naz role assignment create --assignee $APP_PID \\\n  --role "Storage Blob Data Contributor" --scope $CONTAINER_ID',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: حسابات التخزين وBlob وFiles: تخزين كائنات وملفات بتكرار ودورة حياة.",
            en: "A runnable, reviewable practical example for: Storage accounts, Blob, and Files: object and file storage with redundancy and lifecycle.",
          },
          expectedOutput: "allowSharedKeyAccess  false",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "مفتاح حساب تخزين مسرب يفتح كل حاوياته؛ عامله ككلمة سر مالك اشتراك.",
            en: "A leaked storage account key opens every container; treat it like a subscription owner password.",
          },
        },
      },
      {
        title: {
          ar: "دورة حياة وإصدارات وحماية حذف (Lifecycle & Protection)",
          en: "Lifecycle, versioning, and deletion protection",
        },
        paragraphs: {
          ar: [
            "قاعدة دورة حياة نموذجية: نقل Blob بعد 30 يومًا بلا وصول لبارد، وبعد 180 لأرشيف، وحذف إصدارات قديمة بعد 90، وحذف ناعم يحتفظ بمحذوف 14 يومًا للاسترداد. فعّل إصدارات لحاويات مهمة حتى لا يمحو كتابة فوق ملف تاريخه، وقفل عدم تغيير بزمن احتفاظ لأرشيف قانوني يمنع حتى المسؤول من الحذف قبل الأجل. اختبر استرداد كائن محذوف وإصدار سابق فعليًا، فحماية لم تُختبر وعد لا قدرة.",
          ],
          en: [
            "A typical lifecycle rule: move Blob after 30 days without access to Cool, after 180 to Archive, delete old versions after 90, soft delete retaining deleted items 14 days for recovery. Enable versioning on important containers so overwrites keep history, and immutable time-based retention for legal archive preventing even admins deleting early. Actually test restoring a deleted object and prior version; untested protection is a promise, not capability.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az storage account blob-service-properties update -g rg-shop-prod \\\n  -n stshopprod01 --enable-versioning true --enable-delete-retention true \\\n  --delete-retention-days 14\naz storage account management-policy show -g rg-shop-prod -n stshopprod01",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: حسابات التخزين وBlob وFiles: تخزين كائنات وملفات بتكرار ودورة حياة.",
            en: "A runnable, reviewable practical example for: Storage accounts, Blob, and Files: object and file storage with redundancy and lifecycle.",
          },
          expectedOutput: "versioning  true",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "أرشيف بلا خطة استرجاع ووقت وكلفة مقبولة مقبرة بيانات لا أرشيف.",
            en: "Archive without a retrieval plan, time, and accepted cost is a data graveyard, not an archive.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حاوية عامة لملفات حساسة",
          en: "Mistake: public container for sensitive files",
        },
        body: {
          ar: "رابط واحد متوقع أو مفهرس يسرّب الكل؛ خاص افتراضيًا وSAS قصير للمشاركة.",
          en: "One guessed or indexed link leaks all; private by default, short SAS to share.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار التكرار الجغرافي نسخًا احتياطيًا",
          en: "Mistake: treating geo-redundancy as backup",
        },
        body: {
          ar: "الحذف والفساد ينسخان للثانوية؛ إصدارات وحذف ناعم ونسخ مستقلة لازمة.",
          en: "Deletion and corruption replicate to secondary; versioning, soft delete, independent backup needed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء ساخن للأبد",
          en: "Mistake: everything Hot forever",
        },
        body: {
          ar: "تدفع سعر وصول متكرر لبيانات نائمة؛ دورة حياة تنقل البارد تلقائيًا.",
          en: "You pay frequent-access price for sleeping data; lifecycle moves cold automatically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم تخزين متجر (Design Store Storage)",
          en: "Exercise: design store storage",
        },
        prompt: {
          ar: "صور منتجات وفواتير وأرشيف قانوني وملفات فريق مشتركة: اختر خدمة وفئة وتكرارًا وصلاحيات لكل.",
          en: "Product images, invoices, legal archive, shared team files: choose service, tier, redundancy, permissions for each.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nImages   -> Blob Hot ZRS, app managed identity, CDN front\nInvoices -> Blob Cool GRS, versioning + soft delete 30d\nLegal    -> Blob Archive GRS, immutable retention 7y\nTeam     -> Azure Files SMB, Entra Kerberos, snapshots\nEOF",
          explanation: {
            ar: "تخزين بحسب نمط وصول وخطر لا بحسب عادة.",
            en: "Storage by access pattern and risk, not habit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شارك ملفًا بأمان ساعة (Share a File Safely)",
          en: "Exercise: share a file safely for an hour",
        },
        prompt: {
          ar: "عميل يحتاج تقريرًا واحدًا ساعة: ولّد SAS قراءة فقط محدودًا واشرح لماذا لا ترسل مفتاح حساب.",
          en: "A client needs one report for an hour: generate read-only limited SAS and explain why not an account key.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "az storage blob generate-sas --account-name stshopprod01 \\\n  -c reports -n q1.pdf --permissions r --expiry $EXPIRY_UTC \\\n  --auth-mode login --as-user --full-uri",
          explanation: {
            ar: "مشاركة مؤقتة محدودة قابلة للإلغاء بهوية.",
            en: "Temporary limited sharing revocable by identity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حساب التخزين حدود أسماء وفوترة وتكرار وصلاحيات.",
      "فئة الوصول مقايضة سعر تخزين مقابل سعر وصول.",
      "التكرار يحمي من عطل عتاد لا من حذف وفساد.",
      "هوية مُدارة وSAS قصير بدل مفاتيح حساب شاملة.",
      "دورة حياة وإصدارات وحذف ناعم حماية وكلفة معًا.",
    ],
    takeawaysEn: [
      "Storage account bounds naming, billing, redundancy, permissions.",
      "Access tier trades storage price against access price.",
      "Redundancy protects hardware failure, not deletion and corruption.",
      "Managed identity and short SAS instead of master account keys.",
      "Lifecycle, versioning, soft delete give protection and cost control.",
    ],
    glossary: [
      {
        term: "حساب تخزين (Storage Account)",
        definition: {
          ar: "حدود أسماء وفوترة وتكرار لخدمات تخزين Azure.",
          en: "Naming, billing, redundancy boundary for Azure storage services.",
        },
      },
      {
        term: "كائنات تخزين (Blob)",
        definition: {
          ar: "تخزين كائنات لملفات وصور ونسخ بأحجام كبيرة.",
          en: "Object storage for files, images, backups at large scale.",
        },
      },
      {
        term: "فئة وصول (Access Tier)",
        definition: {
          ar: "ساخنة وباردة وأرشيفية بحسب تكرار الوصول وسعره.",
          en: "Hot, Cool, Archive by access frequency and price.",
        },
      },
      {
        term: "تكرار (Redundancy)",
        definition: {
          ar: "نسخ بيانات عبر مراكز أو مناطق أو منطقة مقترنة.",
          en: "Copying data across facilities, zones, or paired Region.",
        },
      },
      {
        term: "توقيع وصول مشترك (SAS)",
        definition: {
          ar: "رابط تفويض موقع محدود صلاحيات ومدة ومصدر.",
          en: "Signed delegation link limited by permission, duration, source.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: storage at a glance\naz storage account list -g rg-shop-prod --output table\naz storage container list --account-name stshopprod01 --auth-mode login --output table",
    quiz: [
      {
        questionAr:
          "صور منتجات إنتاجية تُقرأ يوميًا ويجب أن تنجو من عطل مركز بيانات كامل. اختيار التخزين؟",
        questionEn:
          "Production product images read daily must survive a whole data-center failure. Storage choice?",
        optionsAr: [
          "Blob أرشيفي LRS",
          "قرص آلة واحدة",
          "حاوية عامة ساخنة",
          "Blob ساخن بتكرار منطقي ZRS أو جغرافي منطقي GZRS",
        ],
        optionsEn: [
          "Archive Blob LRS",
          "One VM disk",
          "Public Hot container",
          "Hot Blob with ZRS or GZRS redundancy",
        ],
        answer: 3,
        explanationAr: "الساخن للوصول المتكرر والمنطقي ينجو من عطل مركز.",
        explanationEn:
          "Hot fits frequent access; zone redundancy survives facility failure.",
      },
      {
        questionAr:
          "حذف موظف ملفات مهمة ونسخ الحذف جغرافيًا فورًا. ما الحماية الغائبة؟",
        questionEn:
          "An employee deleted important files and deletion replicated geographically instantly. Missing protection?",
        optionsAr: [
          "تكرار جغرافي أقوى فقط",
          "إصدارات وحذف ناعم ونسخ احتياطي مستقل، فالتكرار ليس نسخًا احتياطيًا",
          "فئة ساخنة بدل باردة",
          "اسم حساب أطول",
        ],
        optionsEn: [
          "Only stronger geo-redundancy",
          "Versioning, soft delete, independent backup; redundancy is not backup",
          "Hot instead of Cool tier",
          "Longer account name",
        ],
        answer: 1,
        explanationAr: "التكرار ينسخ الحذف والفساد كما ينسخ البيانات.",
        explanationEn:
          "Redundancy replicates deletion and corruption as faithfully as data.",
      },
      {
        questionAr: "عميل خارجي يحتاج ملفًا واحدًا ساعة واحدة. مشاركة آمنة؟",
        questionEn:
          "An external client needs one file for one hour. Safe sharing?",
        optionsAr: [
          "SAS قراءة فقط قصير العمر محدود الملف والمصدر",
          "مفتاح حساب التخزين",
          "جعل الحاوية عامة دائمًا",
          "كلمة مرور مسؤول",
        ],
        optionsEn: [
          "Short-lived read-only SAS limited to file and source",
          "Storage account key",
          "Make container permanently public",
          "Admin password",
        ],
        answer: 0,
        explanationAr: "SAS تفويض ضيق مؤقت، والمفتاح سيطرة شاملة دائمة.",
        explanationEn:
          "SAS is narrow temporary delegation; a key is permanent total control.",
      },
      {
        questionAr:
          "فواتير سبع سنوات نادرًا تُقرأ ويقبل استرجاعها ساعات. فئة الوصول؟",
        questionEn:
          "Seven-year invoices rarely read, hours retrieval acceptable. Access tier?",
        optionsAr: [
          "ساخنة (Hot) للأبد",
          "قرص SSD ممتاز",
          "أرشيفية (Archive) بدورة حياة وقفل احتفاظ",
          "ذاكرة تخزين مؤقت فقط",
        ],
        optionsEn: [
          "Hot forever",
          "Premium SSD disk",
          "Archive with lifecycle and retention lock",
          "Cache only",
        ],
        answer: 2,
        explanationAr: "الأرشيف أرخص تخزينًا مقابل استرجاع بطيء مخطط.",
        explanationEn:
          "Archive is cheapest storage for slow planned retrieval.",
      },
    ],
  },
  {
    slug: "azure-managed-disks-backup-recovery",
    titleAr:
      "الأقراص المُدارة والنسخ الاحتياطي والاسترداد: حماية بيانات بلا مفاجآت (Managed Disks, Backup & Recovery)",
    titleEn:
      "Managed disks, backup, and recovery: data protection without surprises",
    summaryAr:
      "أقراص مُدارة (Managed Disks) بأنواع HDD وSSD وممتازة، ولقطات (Snapshots) وصور، ونسخ احتياطي Azure (Azure Backup) وخزائن خدمات الاسترداد (Recovery Services Vaults)، واسترداد موقع (Site Recovery) ونسخ معزول وحذف ناعم، بأهداف زمن استرداد (RTO) ونقطة استرداد (RPO) مختبرة.",
    summaryEn:
      "Managed Disks in HDD, SSD, and Premium, Snapshots and images, Azure Backup and Recovery Services Vaults, Site Recovery, isolated copies and soft delete, with tested RTO and RPO goals.",
    duration: "60 دقيقة",
    source: "https://learn.microsoft.com/en-us/azure/backup/backup-overview",
    prerequisitesAr: [
      "إكمال وحدة الأساس والهوية والحوكمة والحوسبة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the foundations, identity, governance, and compute unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "اختيار قرص مُدار (Managed Disk) بحسب IOPS وزمن استجابة وكلفة.",
      "التمييز بين لقطة (Snapshot) ونسخة احتياطية (Backup) وتكرار.",
      "ضبط سياسة نسخ احتياطي باحتفاظ يومي وأسبوعي وشهري وسنوي.",
      "تعريف RTO وRPO واختبار استرداد فعلي دوريًا.",
      "حماية النسخ من فدية بحذف ناعم وعدم قابلية تغيير ونسخ معزول.",
    ],
    objectivesEn: [
      "Choose a managed disk by IOPS, latency, and cost.",
      "Distinguish snapshot, backup, and redundancy.",
      "Set backup policy with daily, weekly, monthly, yearly retention.",
      "Define RTO and RPO and test real recovery periodically.",
      "Protect backups from ransomware with soft delete, immutability, isolation.",
    ],
    explanationAr: [
      "القرص المُدار (Managed Disk) وحدة تخزين كتلية لآلة افتراضية يديرها Azure بتكرار داخلي: HDD قياسي لأرشيف وحمل خفيف، وSSD قياسي لخوادم ويب، وSSD ممتاز (Premium) لقواعد بيانات حساسة لزمن الاستجابة، وUltra لأداء قصوى قابل للضبط. الأداء يُقاس بعمليات إدخال وإخراج في الثانية (IOPS) وإنتاجية (Throughput) ويرتبط غالبًا بحجم القرص، فقرص صغير ممتاز قد يختنق بسقف IOPS لا بسعة.",
      "اللقطة (Snapshot) نسخة نقطة زمنية من قرص للنسخ والاستنساخ السريع، والنسخة الاحتياطية (Backup) سياسة مجدولة باحتفاظ واسترداد ملفات أو آلة كاملة من خزنة منفصلة، والتكرار نسخ فوري يحمي عطل عتاد. خلط الثلاثة خطر: لقطة في الاشتراك نفسه تموت مع حذفه أو فدية تصلها، وتكرار ينسخ فسادًا، ونسخة بلا اختبار استرداد أمل. قاعدة 3-2-1: ثلاث نسخ على وسيطين وواحدة خارج الموقع أو معزولة.",
      "نسخ Azure الاحتياطي (Azure Backup) يحمي آلات وملفات وقواعد SQL وSAP وأسهم ملفات بسياسات احتفاظ متدرجة: يومي قصير وأسبوعي وشهري وسنوي طويل للأرشيف القانوني، في خزنة خدمات استرداد (Recovery Services Vault) أو خزنة نسخ احتياطي (Backup Vault) بتكرار محلي أو جغرافي واسترداد عبر المناطق. استرداد على مستوى ملف يوفر وقتًا عندما يفسد ملف واحد لا آلة كاملة.",
      "استرداد موقع Azure (Azure Site Recovery) ينسخ آلات باستمرار لمنطقة ثانوية ويشغلها عند كارثة بخطة استرداد مرتبة: قاعدة ثم تطبيق ثم واجهة، مع اختبار فشل معزول بلا قطع إنتاج. هدف زمن الاسترداد (RTO) كم تبقى الخدمة واقفة، وهدف نقطة الاسترداد (RPO) كم بيانات تفقد، وهما قرارا عمل بكلفة: RPO دقائق وRTO دقائق أغلى بكثير من ساعات، ويُشتريان بوعي لا بشعار صفر فقد.",
    ],
    explanationEn: [
      "A Managed Disk is Azure-managed block storage for a VM with internal redundancy: Standard HDD for archive and light load, Standard SSD for web servers, Premium SSD for latency-sensitive databases, Ultra for tunable extreme performance. Performance is IOPS and throughput, often tied to disk size, so a small Premium disk can choke on IOPS ceiling, not capacity.",
      "A Snapshot is a point-in-time disk copy for quick cloning, Backup is a scheduled policy with retention restoring files or whole VMs from a separate vault, and redundancy is instant copying against hardware failure. Confusing them is dangerous: a snapshot in the same subscription dies with its deletion or reachable ransomware, redundancy replicates corruption, untested backup is hope. The 3-2-1 rule: three copies, two media, one offsite or isolated.",
      "Azure Backup protects VMs, files, SQL and SAP databases, and file shares with tiered retention: short daily, weekly, monthly, long yearly for legal archive, in a Recovery Services Vault or Backup Vault with local or geo redundancy and cross-Region restore. File-level recovery saves time when one file corrupts, not a whole VM.",
      "Azure Site Recovery continuously replicates VMs to a secondary Region and starts them in disaster with an ordered recovery plan: database, app, front, with isolated test failover without cutting production. RTO is how long service stays down, RPO how much data is lost; both are business decisions with cost: minutes RPO and RTO cost far more than hours, bought consciously, not by zero-loss slogan.",
    ],
    sections: [
      {
        title: {
          ar: "أقراص ولقطات بلا فوضى (Disks & Snapshots)",
          en: "Disks and snapshots without sprawl",
        },
        paragraphs: {
          ar: [
            "سمِّ الأقراص بآلتها وغرضها، واحذف أقراصًا يتيمة بعد حذف آلاتها بمراجعة دورية فهي فاتورة صامتة. لقطة قبل ترقية خطرة شبكة أمان سريعة، لكنها ليست احتفاظًا طويلًا؛ انقل ما يلزم لنسخ احتياطي أو صورة معرض. تشفير أقراص بمفاتيح مدارة منصة افتراضيًا ومفاتيح عميل (Customer-Managed Keys) لمتطلبات صارمة، مع نسخ احتياطي لمفاتيح خزنة المفاتيح نفسها حتى لا يصبح التشفير قفلًا بلا مفتاح.",
          ],
          en: [
            "Name disks by VM and purpose, and delete orphaned disks after VM deletion in periodic review; they are a silent bill. A snapshot before a risky upgrade is a quick safety net, not long retention; move what matters to backup or gallery image. Disk encryption uses platform-managed keys by default and customer-managed keys for strict needs, with Key Vault keys themselves backed up so encryption never becomes a lock without a key.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az disk list -g rg-shop-prod --query "[].{name:name,size:diskSizeGB,state:diskState}" --output table\naz snapshot create -g rg-shop-prod -n snap-web-before-upgrade --source disk-web-os',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الأقراص المُدارة والنسخ الاحتياطي والاسترداد: حماية بيانات بلا مفاجآت.",
            en: "A runnable, reviewable practical example for: Managed disks, backup, and recovery: data protection without surprises.",
          },
          expectedOutput: "snap-web-before-upgrade  Succeeded",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "لقطة قبل تغيير خطر أرخص من ليلة استرداد بلا نقطة عودة.",
            en: "A snapshot before a risky change is cheaper than a recovery night with no return point.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي حماية بيانات؟ (Decision Guide)",
            en: "Decision: which data protection?",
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
                "لقطة قرص",
                "عودة سريعة قبل ترقية أو استنساخ",
                "ليست احتفاظًا طويلًا ولا معزولة",
              ],
              cellsEn: [
                "Disk snapshot",
                "Quick return before upgrade or clone",
                "Not long retention or isolation",
              ],
            },
            {
              cellsAr: [
                "نسخ احتياطي بخزنة",
                "احتفاظ متدرج واسترداد ملف أو آلة",
                "استرداد أبطأ من فشل فوري",
              ],
              cellsEn: [
                "Vault backup",
                "Tiered retention, file or VM restore",
                "Slower than instant failover",
              ],
            },
            {
              cellsAr: [
                "استرداد موقع ASR",
                "تشغيل منطقة ثانوية عند كارثة",
                "كلفة نسخ وتشغيل واختبار",
              ],
              cellsEn: [
                "Site Recovery",
                "Start secondary Region in disaster",
                "Replication, run, test cost",
              ],
            },
            {
              cellsAr: [
                "نسخ معزول غير قابل تغيير",
                "نجاة من فدية وحذف بصلاحيات مسروقة",
                "تعقيد وصول واسترداد",
              ],
              cellsEn: [
                "Isolated immutable copy",
                "Survive ransomware and stolen-permission deletion",
                "Access and restore complexity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سياسات احتفاظ واسترداد مختبر (Retention & Tested Restore)",
          en: "Retention and tested restore",
        },
        paragraphs: {
          ar: [
            "صمم احتفاظًا من أسئلة عمل: كم يومًا نكتشف فيه فسادًا صامتًا؟ كم سنة يطلب القانون؟ نسخ يومية 30 وأسبوعية 12 وشهريات سنة وسنويات سبع نمط شائع يكلف تخزينًا يجب حسابه. اختبر استرداد ملف وآلة وقاعدة كل ربع في شبكة معزولة وقس الزمن الفعلي، وسجل نتيجة الاختبار كدليل امتثال. استرداد يفشل بسبب صلاحية أو مفتاح تشفير أو شبكة يُكتشف في تمرين لا في كارثة.",
          ],
          en: [
            "Design retention from business questions: how many days to discover silent corruption, how many years law requires. Daily 30, weekly 12, monthly a year, yearly seven is a common pattern whose storage cost must be calculated. Test restoring a file, VM, and database quarterly in an isolated network, measure actual time, record results as compliance evidence. Recovery failing on permission, encryption key, or network is discovered in drill, not disaster.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az backup vault list -g rg-shop-prod --output table\naz backup job list -g rg-shop-prod --vault-name rsv-shop-prod --output table\naz backup restore restore-disks --help | head -20",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الأقراص المُدارة والنسخ الاحتياطي والاسترداد: حماية بيانات بلا مفاجآت.",
            en: "A runnable, reviewable practical example for: Managed disks, backup, and recovery: data protection without surprises.",
          },
          expectedOutput: "rsv-shop-prod  Succeeded",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "نسخة احتياطية لم تُسترد قط فرضية، لا حماية.",
            en: "A backup never restored is a hypothesis, not protection.",
          },
        },
      },
      {
        title: {
          ar: "فدية ونسخ معزول وحذف ناعم (Ransomware & Isolated Backup)",
          en: "Ransomware and isolated backup",
        },
        paragraphs: {
          ar: [
            "مهاجم فدية حديث يحذف النسخ الاحتياطية أولًا بصلاحيات مسروقة ثم يشفر الإنتاج. دفاعات Azure: حذف ناعم للنسخ يحتفظ بمحذوف أيامًا للاسترداد، وعدم قابلية تغيير خزنة (Vault Immutability) تمنع تقصير احتفاظ أو حذفًا، وصلاحيات متعددة المستخدمين (Multi-User Authorization) بموافقة ثانية، ونسخ لاشتراك أو منطقة معزولة بهويات منفصلة لا تصلها صلاحيات الإنتاج اليومية. افترض اختراق هوية إنتاج وابنِ نسخًا تنجو منها.",
          ],
          en: [
            "Modern ransomware deletes backups first with stolen permissions, then encrypts production. Azure defenses: backup soft delete retaining deleted data days for recovery, vault immutability preventing retention shortening or deletion, multi-user authorization requiring second approval, and copies to an isolated subscription or Region with separate identities daily production permissions cannot reach. Assume production identity compromise and build backups that survive it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az backup vault backup-properties show -g rg-shop-prod -n rsv-shop-prod\naz backup protection list -g rg-shop-prod --vault-name rsv-shop-prod --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الأقراص المُدارة والنسخ الاحتياطي والاسترداد: حماية بيانات بلا مفاجآت.",
            en: "A runnable, reviewable practical example for: Managed disks, backup, and recovery: data protection without surprises.",
          },
          expectedOutput: "softDelete  Enabled",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "نسخ تصلها صلاحيات الإنتاج اليومية تموت مع أول حساب مخترق.",
            en: "Backups reachable by daily production permissions die with the first compromised account.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطات فقط بلا نسخ احتياطي",
          en: "Mistake: snapshots only, no backup",
        },
        body: {
          ar: "تموت مع اشتراك أو فدية وبلا احتفاظ متدرج؛ خزنة وسياسة واختبار لازم.",
          en: "They die with subscription or ransomware, no tiered retention; vault, policy, test required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ بلا اختبار استرداد",
          en: "Mistake: backups without restore tests",
        },
        body: {
          ar: "تكتشف صلاحية أو مفتاحًا مفقودًا في الكارثة؛ تمرين ربعي موثق.",
          en: "You discover missing permission or key in disaster; quarterly documented drill.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ تصلها صلاحيات إنتاج يومية",
          en: "Mistake: backups reachable by daily production permissions",
        },
        body: {
          ar: "فدية بحساب مخترق تحذف النسخ ثم تشفر؛ عزل وعدم تغيير وحذف ناعم.",
          en: "Ransomware with a compromised account deletes backups then encrypts; isolation, immutability, soft delete.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم حماية قاعدة متجر (Design Database Protection)",
          en: "Exercise: design store database protection",
        },
        prompt: {
          ar: "قاعدة RPO ساعة وRTO أربع ساعات واحتفاظ قانوني سبع سنوات: اختر نسخًا ولقطات واستردادًا واختبارات.",
          en: "A database with one-hour RPO, four-hour RTO, seven-year legal retention: choose backup, snapshots, recovery, tests.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nAzure Backup: daily 30, weekly 12, monthly 12, yearly 7 (GRS vault)\nLog backups hourly for RPO 1h; snapshot before schema migration\nQuarterly isolated restore drill, measure RTO, record evidence\nImmutable vault + soft delete 14d + separate backup subscription\nEOF",
          explanation: {
            ar: "حماية بأهداف عمل مقاسة لا بشعارات.",
            en: "Protection by measured business goals, not slogans.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استرد ملفًا وآلة في تمرين (Restore Drill)",
          en: "Exercise: restore a file and VM in a drill",
        },
        prompt: {
          ar: "في بيئة تجربة: استرد ملفًا واحدًا ثم آلة كاملة لشبكة معزولة وقس الزمن وقارنه بهدف RTO.",
          en: "In sandbox: restore one file then a whole VM to an isolated network, measure time against RTO.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "az backup job list -g rg-sandbox --vault-name rsv-sandbox --output table\n# restore via portal/CLI to isolated VNet, time each step, verify app health\ncurl -i http://$RESTORED_VM_PRIVATE_IP/healthz",
          explanation: {
            ar: "تمرين استرداد بزمن فعلي ودليل موثق.",
            en: "A restore drill with actual time and documented evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اللقطة عودة سريعة، والنسخ الاحتياطي احتفاظ واسترداد، والتكرار ضد عطل عتاد.",
      "RTO زمن وقوف وRPO فقد بيانات، وكلاهما بكلفة.",
      "قاعدة 3-2-1 ونسخ معزول تنجو من فدية.",
      "حذف ناعم وعدم قابلية تغيير يحميان النسخ نفسها.",
      "استرداد مختبر دوريًا وحده حماية حقيقية.",
    ],
    takeawaysEn: [
      "Snapshot is quick return, backup is retention and restore, redundancy is hardware failure.",
      "RTO is downtime, RPO is data loss, both cost money.",
      "3-2-1 and isolated copies survive ransomware.",
      "Soft delete and immutability protect the backups themselves.",
      "Only periodically tested recovery is real protection.",
    ],
    glossary: [
      {
        term: "قرص مُدار (Managed Disk)",
        definition: {
          ar: "تخزين كتلي لآلة افتراضية يديره Azure بتكرار داخلي.",
          en: "Azure-managed block storage for a VM with internal redundancy.",
        },
      },
      {
        term: "لقطة (Snapshot)",
        definition: {
          ar: "نسخة نقطة زمنية من قرص لاستنساخ أو عودة سريعة.",
          en: "Point-in-time disk copy for cloning or quick return.",
        },
      },
      {
        term: "خزنة استرداد (Recovery Services Vault)",
        definition: {
          ar: "حاوية سياسات ونسخ احتياطية واسترداد موقع.",
          en: "Container for backup policies, backups, and site recovery.",
        },
      },
      {
        term: "هدف زمن الاسترداد (RTO)",
        definition: {
          ar: "هدف زمن الاسترداد: أقصى وقوف مقبول للخدمة.",
          en: "Recovery time objective: maximum acceptable service downtime.",
        },
      },
      {
        term: "هدف نقطة الاسترداد (RPO)",
        definition: {
          ar: "هدف نقطة الاسترداد: أقصى فقد بيانات مقبول زمنيًا.",
          en: "Recovery point objective: maximum acceptable data loss in time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: disks and backup at a glance\naz disk list -g rg-shop-prod --output table\naz backup vault list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "ترقية قاعدة خطرة غدًا وتريد عودة سريعة إن فشلت، مع احتفاظ قانوني منفصل. الأداة الفورية؟",
        questionEn:
          "A risky database upgrade tomorrow needs quick return if it fails, with separate legal retention. Immediate tool?",
        optionsAr: [
          "تكرار جغرافي فقط",
          "لقطة قرص قبل الترقية إضافة لنسخ احتياطي مجدول",
          "حذف النسخ القديمة",
          "قرص أكبر فقط",
        ],
        optionsEn: [
          "Geo-redundancy only",
          "Disk snapshot before upgrade plus scheduled backup",
          "Delete old backups",
          "Only a bigger disk",
        ],
        answer: 1,
        explanationAr: "اللقطة عودة سريعة، والنسخ المجدول احتفاظ طويل.",
        explanationEn:
          "Snapshot is quick return; scheduled backup is long retention.",
      },
      {
        questionAr:
          "فدية بحساب إنتاج مخترق حذفت نسخًا في الاشتراك نفسه ثم شفرت البيانات. الدفاع الناقص؟",
        questionEn:
          "Ransomware with a compromised production account deleted backups in the same subscription then encrypted data. Missing defense?",
        optionsAr: [
          "نسخ معزول غير قابل تغيير بحذف ناعم وهويات منفصلة",
          "نسخ أكثر في المكان نفسه",
          "كلمة مرور أطول فقط",
          "لقطات يومية أكثر",
        ],
        optionsEn: [
          "Isolated immutable backups with soft delete and separate identities",
          "More backups in the same place",
          "Only a longer password",
          "More daily snapshots",
        ],
        answer: 0,
        explanationAr: "النسخ يجب أن تنجو من اختراق هوية الإنتاج نفسها.",
        explanationEn:
          "Backups must survive compromise of the production identity itself.",
      },
      {
        questionAr:
          "عمل يقبل فقد ساعة بيانات ووقوف أربع ساعات كحد أقصى. هذان الرقمان هما؟",
        questionEn:
          "Business accepts one hour data loss and four hours downtime maximum. These numbers are?",
        optionsAr: [
          "RTO ساعة وRPO أربع ساعات",
          "SLA وSLO فقط",
          "RPO ساعة وRTO أربع ساعات",
          "IOPS وإنتاجية",
        ],
        optionsEn: [
          "RTO one hour and RPO four hours",
          "Only SLA and SLO",
          "RPO one hour and RTO four hours",
          "IOPS and throughput",
        ],
        answer: 2,
        explanationAr: "RPO فقد بيانات زمنيًا وRTO زمن وقوف حتى الاسترداد.",
        explanationEn:
          "RPO is data loss in time; RTO is downtime until recovery.",
      },
      {
        questionAr:
          "نسخ احتياطية ناجحة يوميًا منذ سنة ولم تُسترد قط. الحكم المهني؟",
        questionEn:
          "Backups succeed daily for a year and were never restored. Professional judgment?",
        optionsAr: [
          "حماية كاملة مضمونة",
          "احذف النسخ القديمة كلها",
          "زد الاحتفاظ فقط",
          "حماية غير مثبتة؛ اختبر استرداد ملف وآلة وقاعدة دوريًا وقس الزمن",
        ],
        optionsEn: [
          "Guaranteed complete protection",
          "Delete all old backups",
          "Only increase retention",
          "Unproven protection; test file, VM, database restore periodically and measure time",
        ],
        answer: 3,
        explanationAr:
          "نجاح النسخ لا يثبت نجاح الاسترداد بصلاحياته ومفاتيحه وشبكته.",
        explanationEn:
          "Backup success does not prove restore success with its permissions, keys, network.",
      },
    ],
  },
  {
    slug: "azure-virtual-network-subnets-nsg",
    titleAr:
      "الشبكات الافتراضية والشبكات الفرعية ومجموعات أمن الشبكة (Virtual Networks, Subnets & NSGs)",
    titleEn: "Virtual networks, subnets, and network security groups",
    summaryAr:
      "شبكة Azure الخاصة: شبكة افتراضية (Virtual Network - VNet) وعنونة CIDR وشبكات فرعية (Subnets) وجداول توجيه (Route Tables)، ومجموعات أمن شبكة (Network Security Groups - NSG) ومجموعات أمن تطبيق (ASG)، وتناظر شبكات (VNet Peering) وDNS خاص، بتصميم طبقات ويب وتطبيق وبيانات معزولة.",
    summaryEn:
      "Azure private networking: Virtual Networks with CIDR addressing, Subnets, Route Tables, Network Security Groups and Application Security Groups, VNet Peering, and private DNS, designing isolated web, app, and data tiers.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview",
    prerequisitesAr: [
      "إكمال وحدة الأساس والهوية والحوكمة والحوسبة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the foundations, identity, governance, and compute unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "تخطيط عنونة CIDR لشبكة افتراضية بلا تعارض مع محلي ومستقبلي.",
      "تقسيم شبكات فرعية (Subnets) لطبقات ويب وتطبيق وبيانات وإدارة.",
      "كتابة قواعد NSG بأقل وصول وترتيب أولوية صحيح.",
      "ربط شبكات بتناظر (Peering) وفهم عدم تعديه (Non-transitive).",
      "استخدام DNS خاص وجداول توجيه (UDR) عبر جدار ناري مركزي.",
    ],
    objectivesEn: [
      "Plan VNet CIDR addressing without on-premises or future conflict.",
      "Split subnets for web, app, data, and management tiers.",
      "Write NSG rules with least access and correct priority order.",
      "Connect VNets with peering and understand non-transitivity.",
      "Use private DNS and route tables through a central firewall.",
    ],
    explanationAr: [
      "الشبكة الافتراضية (Virtual Network - VNet) شبكتك الخاصة المعزولة داخل منطقة Azure بمساحة عناوين CIDR تختارها، كـ10.20.0.0/16، تقسمها شبكات فرعية (Subnets) لطبقات: واجهة ويب وتطبيق وبيانات وإدارة وبوابات. موارد الشبكة تتواصل بعناوين خاصة افتراضيًا، والخروج للإنترنت والوصول العام قرارات صريحة لا افتراض. تخطيط العناوين مبكرًا يمنع تعارضًا مع شبكة محلية أو تناظر مستقبلي يستحيل إصلاحه بلا إعادة بناء.",
      "مجموعة أمن الشبكة (Network Security Group - NSG) جدار ناري عديم الحالة؟ بل ذو حالة (Stateful) بقواعد سماح ورفض مرتبة بأولوية على شبكة فرعية أو واجهة شبكة آلة، بخمسة عناصر: مصدر ووجهة ومنفذ وبروتوكول واتجاه. مجموعات أمن التطبيق (Application Security Groups - ASG) تسمي آلات بدورها كخوادم ويب فتكتب قاعدة للدور لا لعناوين تتغير. الافتراضي يسمح داخل الشبكة ويرفض وارد إنترنت، وتصميمك يضيق أكثر بطبقات.",
      "جداول التوجيه (Route Tables) ومسارات معرفة من المستخدم (User-Defined Routes - UDR) تجبر حركة شبكة فرعية عبر جدار ناري Azure (Azure Firewall) أو جهاز افتراضي للفحص، بدل خروج مباشر للإنترنت. تناظر الشبكات (VNet Peering) يصل شبكتين بعناوين خاصة عبر عمود Azure الفقري بسرعة عالية، لكنه غير متعدٍ (Non-transitive): تناظر أ مع ب وب مع ج لا يصل أ بج، فتحتاج محورًا ومتحدثين (Hub-and-Spoke) بجدار وتوجيه مركزي.",
      "DNS في Azure طبقات: Azure DNS العام لأسماء إنترنت، ومناطق DNS خاصة (Private DNS Zones) لأسماء موارد خاصة داخل شبكات مرتبطة، فتصل التطبيقات لقاعدة بعنوان خاص باسم ثابت. سجلات DNS خاطئة أو منطقة خاصة غير مرتبطة بشبكة التطبيق أشهر أعطال الاتصال الخاص. صمم شبكة بطبقات: واجهة تستقبل HTTPS، وتطبيق لا يصله إلا الواجهة، وبيانات لا يصلها إلا التطبيق، وإدارة عبر Bastion فقط.",
    ],
    explanationEn: [
      "A Virtual Network (VNet) is your isolated private network in an Azure Region with a CIDR space you choose, such as 10.20.0.0/16, split into subnets for web, app, data, management, and gateways. Resources communicate by private addresses by default; internet egress and public access are explicit decisions. Early address planning prevents conflict with on-premises or future peering that cannot be fixed without rebuild.",
      "A Network Security Group (NSG) is a stateful firewall with allow and deny rules ordered by priority on a subnet or VM network interface, by source, destination, port, protocol, direction. Application Security Groups (ASG) label VMs by role such as web servers, so rules target roles, not changing addresses. Defaults allow intra-VNet and deny inbound internet; your design narrows further by tiers.",
      "Route Tables with user-defined routes force subnet traffic through Azure Firewall or a virtual appliance for inspection instead of direct internet egress. VNet Peering connects two VNets privately over the Azure backbone at high speed, but it is non-transitive: A peered to B and B to C does not connect A to C, so you need hub-and-spoke with central firewall and routing.",
      "Azure DNS is layered: public Azure DNS for internet names, Private DNS Zones for private resource names inside linked VNets, so apps reach a database privately by stable name. Wrong DNS records or a private zone not linked to the app VNet are the classic private-connectivity failures. Design tiered networking: front receives HTTPS, app reachable only from front, data only from app, management via Bastion only.",
    ],
    sections: [
      {
        title: {
          ar: "تخطيط عنونة وطبقات (Addressing & Tiers)",
          en: "Addressing and tiers",
        },
        paragraphs: {
          ar: [
            "احجز مساحة واسعة منظمة: 10.20.0.0/16 لبيئة إنتاج منطقة، وشبكات فرعية /24 لطبقات و/27 لبوابات وباستيون، واترك فراغًا لنمو وخدمات تحتاج شبكات مخصصة كـApplication Gateway وAKS وDatabricks. وثّق مخطط عناوين مركزيًا لكل بيئة ومنطقة ومحلي حتى لا تتعارض مساحات عند ربط VPN أو تناظر. شبكة فرعية صغيرة جدًا تخنق توسع مجموعة مقياس، وكبيرة جدًا تهدر وتخلط طبقات يجب فصلها بقواعد NSG.",
          ],
          en: [
            "Reserve organized wide space: 10.20.0.0/16 for a production Region environment, /24 subnets for tiers, /27 for gateways and Bastion, leaving room for growth and services needing dedicated subnets such as Application Gateway, AKS, Databricks. Document a central address plan for every environment, Region, and on-premises so VPN or peering never conflicts. Too-small subnets choke scale-set growth; too-large waste and mix tiers NSG should separate.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az network vnet create -g rg-shop-prod -n vnet-shop-prod -l uaenorth \\\n  --address-prefixes 10.20.0.0/16 --subnet-name snet-web --subnet-prefixes 10.20.1.0/24\naz network vnet subnet create -g rg-shop-prod --vnet-name vnet-shop-prod \\\n  -n snet-data --address-prefixes 10.20.3.0/24",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الشبكات الافتراضية والشبكات الفرعية ومجموعات أمن الشبكة.",
            en: "A runnable, reviewable practical example for: Virtual networks, subnets, and network security groups.",
          },
          expectedOutput: "vnet-shop-prod  Succeeded",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "مساحات عناوين متعارضة لا تتناظر ولا تتصل بـVPN؛ خطط قبل أول شبكة.",
            en: "Overlapping address spaces cannot peer or VPN-connect; plan before the first VNet.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي فصل شبكي؟ (Decision Guide)",
            en: "Decision: which network separation?",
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
                "شبكات فرعية وNSG",
                "طبقات تطبيق واحد في شبكة واحدة",
                "لا تعزل اشتراكات وفرقًا",
              ],
              cellsEn: [
                "Subnets and NSG",
                "Tiers of one app in one VNet",
                "Does not isolate subscriptions and teams",
              ],
            },
            {
              cellsAr: [
                "تناظر شبكات",
                "صل شبكتين بعناوين خاصة سريعة",
                "غير متعدٍ ولا فحص مركزي",
              ],
              cellsEn: [
                "VNet peering",
                "Connect two VNets privately and fast",
                "Non-transitive, no central inspection",
              ],
            },
            {
              cellsAr: [
                "محور ومتحدثون وجدار",
                "حوكمة وفحص وخروج مركزي لبيئات كثيرة",
                "تعقيد توجيه وكلفة جدار",
              ],
              cellsEn: [
                "Hub-spoke with firewall",
                "Governance, inspection, central egress for many environments",
                "Routing complexity and firewall cost",
              ],
            },
            {
              cellsAr: [
                "شبكة منفصلة بلا ربط",
                "عزل صارم لبيئة حساسة أو تجربة",
                "لا وصول مشترك لخدمات مركزية",
              ],
              cellsEn: [
                "Separate unconnected VNet",
                "Strict isolation for sensitive or sandbox",
                "No shared central services access",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قواعد NSG بطبقات وأدوار (Tiered NSG Rules)",
          en: "Tiered NSG rules by role",
        },
        paragraphs: {
          ar: [
            "قواعد نموذجية: إنترنت إلى واجهة ويب 443 فقط، واجهة إلى تطبيق 8080، تطبيق إلى بيانات 1433، إدارة إلى كل شيء عبر Bastion فقط، ورفض صريح لباقي وارد. استخدم ASG لأدوار آلات حتى لا تطارد عناوين عند توسع مجموعة مقياس. راجع قواعد فعالة (Effective Security Rules) على واجهة آلة عند تشخيص، وسجلات تدفق NSG (Flow Logs) ومراقب شبكة (Network Watcher) لمعرفة ما حُظر ولماذا بدل تخمين.",
          ],
          en: [
            "Typical rules: internet to web front 443 only, front to app 8080, app to data 1433, management to everything via Bastion only, explicit deny for other inbound. Use ASGs for VM roles so you do not chase addresses when a scale set grows. Check effective security rules on a VM interface when diagnosing, and NSG flow logs with Network Watcher to learn what was blocked and why instead of guessing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az network nsg rule create -g rg-shop-prod --nsg-name nsg-data -n allow-app-sql \\\n  --priority 100 --access Allow --protocol Tcp --direction Inbound \\\n  --source-address-prefixes 10.20.2.0/24 --destination-port-ranges 1433\naz network watcher test-connectivity --help | head -5",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الشبكات الافتراضية والشبكات الفرعية ومجموعات أمن الشبكة.",
            en: "A runnable, reviewable practical example for: Virtual networks, subnets, and network security groups.",
          },
          expectedOutput: "allow-app-sql  Succeeded",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "قاعدة سماح من أي مصدر لأي منفذ تلغي تصميم الطبقات كله بسطر واحد.",
            en: "An allow-any-source-any-port rule cancels the whole tier design in one line.",
          },
        },
      },
      {
        title: {
          ar: "محور ومتحدثون وتوجيه مركزي (Hub-and-Spoke)",
          en: "Hub-and-spoke and central routing",
        },
        paragraphs: {
          ar: [
            "معمارية شبكات مؤسسية: شبكة محور (Hub) فيها جدار ناري وبوابة VPN وباستيون وDNS، وشبكات متحدثة (Spokes) لكل تطبيق أو بيئة متناظرة مع المحور، وجداول توجيه تجبر حركة المتحدثين عبر جدار المحور للفحص والخروج الموحد. عزل المتحدثين عن بعضهم افتراضيًا يمنع انتشار اختراق أفقيًا. بوابة عبور افتراضية (Virtual WAN) تدير هذا النمط عالميًا لشبكات وفروع كثيرة بأتمتة توجيه.",
          ],
          en: [
            "Enterprise network architecture: a hub VNet with firewall, VPN gateway, Bastion, DNS, and spoke VNets per app or environment peered to the hub, route tables forcing spoke traffic through hub firewall for inspection and unified egress. Spokes isolated from each other by default prevent lateral breach spread. Virtual WAN manages this pattern globally for many VNets and branches with routing automation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az network vnet peering create -g rg-network -n hub-to-shop \\\n  --vnet-name vnet-hub --remote-vnet vnet-shop-prod --allow-vnet-access\naz network route-table route list -g rg-shop-prod --route-table-name rt-shop --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الشبكات الافتراضية والشبكات الفرعية ومجموعات أمن الشبكة.",
            en: "A runnable, reviewable practical example for: Virtual networks, subnets, and network security groups.",
          },
          expectedOutput: "hub-to-shop  Connected",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "التناظر وحده لا يفحص حركة ولا يوجه عبر محور؛ جداول التوجيه تكمل التصميم.",
            en: "Peering alone inspects nothing and routes via no hub; route tables complete the design.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مساحة عناوين متعارضة مع محلي",
          en: "Mistake: address space overlapping on-premises",
        },
        body: {
          ar: "يستحيل VPN وتناظر بلا إعادة عنونة مؤلمة؛ مخطط مركزي قبل البناء.",
          en: "VPN and peering become impossible without painful re-addressing; central plan before building.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: NSG سماح واسع لأي مصدر",
          en: "Mistake: broad NSG allow from any source",
        },
        body: {
          ar: "يلغي طبقات العزل ويعرض بيانات وإدارة؛ أضيق مصدر ومنفذ ودور.",
          en: "It cancels tier isolation and exposes data and management; narrowest source, port, role.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض تعدي التناظر",
          en: "Mistake: assuming peering transitivity",
        },
        body: {
          ar: "أ لا تصل ج عبر ب تلقائيًا؛ محور وتوجيه أو تناظر مباشر لازم.",
          en: "A does not reach C via B automatically; hub routing or direct peering required.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم شبكة متجر ثلاث طبقات (Three-Tier Network)",
          en: "Exercise: design a three-tier store network",
        },
        prompt: {
          ar: "عنونة وشبكات فرعية وقواعد NSG لواجهة وتطبيق وبيانات وباستيون، مع خروج عبر جدار مركزي.",
          en: "Addressing, subnets, NSG rules for front, app, data, Bastion, with egress via central firewall.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nVNet 10.20.0.0/16: web /24, app /24, data /24, bastion /27\nNSG: internet->web:443, web->app:8080, app->data:1433, bastion->all:22/3389\nUDR: app/data egress 0.0.0.0/0 -> Azure Firewall in hub\nEOF",
          explanation: {
            ar: "شبكة طبقات بأقل وصول وخروج مفحوص.",
            en: "Tiered network with least access and inspected egress.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص اتصالًا خاصًا مقطوعًا (Diagnose Private Connectivity)",
          en: "Exercise: diagnose broken private connectivity",
        },
        prompt: {
          ar: "تطبيق لا يصل لقاعدة خاصة: رتب فحص DNS خاص وNSG وتوجيه وتناظر وفحص صحة منفذ.",
          en: "An app cannot reach a private database: order checks of private DNS, NSG, routing, peering, port health.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "nslookup sql-shop.database.windows.net\naz network watcher test-connectivity --source-resource $APP_VM \\\n  --dest-address 10.20.3.10 --dest-port 1433\naz network nic list-effective-nsg --ids $NIC_ID --output table",
          explanation: {
            ar: "تشخيص شبكي من الاسم إلى القاعدة إلى المسار.",
            en: "Network diagnosis from name to rule to path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشبكة الافتراضية حدود عزل خاصة بعنونة مخططة.",
      "الشبكات الفرعية وNSG تفصل طبقات بأقل وصول.",
      "التناظر سريع خاص لكنه غير متعدٍ.",
      "محور ومتحدثون وجدار مركزي نمط مؤسسي ناضج.",
      "DNS خاص وتوجيه صريح نصف أعطال الاتصال الخاص.",
    ],
    takeawaysEn: [
      "A VNet is a private isolation boundary with planned addressing.",
      "Subnets and NSGs separate tiers with least access.",
      "Peering is fast and private but non-transitive.",
      "Hub-and-spoke with central firewall is the mature enterprise pattern.",
      "Private DNS and explicit routing are half of private-connectivity failures.",
    ],
    glossary: [
      {
        term: "شبكة افتراضية (Virtual Network)",
        definition: {
          ar: "شبكة خاصة معزولة داخل منطقة Azure بمساحة CIDR.",
          en: "Isolated private network in an Azure Region with CIDR space.",
        },
      },
      {
        term: "شبكة فرعية (Subnet)",
        definition: {
          ar: "قسم من شبكة افتراضية لطبقة أو خدمة بقواعدها.",
          en: "Section of a VNet for a tier or service with its rules.",
        },
      },
      {
        term: "مجموعة أمن الشبكة (NSG)",
        definition: {
          ar: "مجموعة أمن شبكة بقواعد سماح ورفض ذات حالة وأولوية.",
          en: "Network security group with stateful prioritized allow and deny rules.",
        },
      },
      {
        term: "تناظر (VNet Peering)",
        definition: {
          ar: "ربط شبكتين بعناوين خاصة عبر عمود Azure الفقري.",
          en: "Connecting two VNets privately over the Azure backbone.",
        },
      },
      {
        term: "جدول توجيه (Route Table)",
        definition: {
          ar: "مسارات معرفة تجبر حركة عبر جدار أو جهاز فحص.",
          en: "Defined routes forcing traffic through a firewall or inspection appliance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: virtual network at a glance\naz network vnet list -g rg-shop-prod --output table\naz network nsg list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "قاعدة بيانات يجب ألا يصلها إلا طبقة التطبيق على منفذها، لا الإنترنت ولا الواجهة. الأداة؟",
        questionEn:
          "A database must be reachable only from the app tier on its port, not internet or front. Tool?",
        optionsAr: [
          "شبكة فرعية بيانات مع NSG تسمح بمصدر شبكة التطبيق ومنفذ القاعدة فقط",
          "عنوان عام للقاعدة بكلمة مرور",
          "قاعدة سماح أي مصدر",
          "تناظر مع كل الشبكات",
        ],
        optionsEn: [
          "Data subnet with NSG allowing only app subnet source and database port",
          "Public database address with password",
          "Allow-any-source rule",
          "Peering with every VNet",
        ],
        answer: 0,
        explanationAr: "NSG بطبقات ومصدر ومنفذ ضيقين هو أقل وصول شبكي.",
        explanationEn:
          "Tiered NSG with narrow source and port is network least access.",
      },
      {
        questionAr: "شبكة أ متناظرة مع ب، وب مع ج، وتطبيق أ لا يصل ج. التفسير؟",
        questionEn:
          "VNet A peers B, B peers C, and app in A cannot reach C. Explanation?",
        optionsAr: [
          "DNS عام معطل حتمًا",
          "التناظر غير متعدٍ؛ يلزم محور وتوجيه أو تناظر مباشر",
          "NSG تمنع كل شيء دائمًا",
          "المناطق مختلفة دائمًا",
        ],
        optionsEn: [
          "Public DNS certainly broken",
          "Peering is non-transitive; hub routing or direct peering required",
          "NSG always blocks everything",
          "Regions always differ",
        ],
        answer: 1,
        explanationAr: "التناظر يصل زوجًا فقط ولا يمرر حركة لشبكة ثالثة.",
        explanationEn:
          "Peering connects a pair only and forwards nothing to a third VNet.",
      },
      {
        questionAr:
          "شركة تخطط VPN لمقرها وشبكات بيئات كثيرة. أول قرار شبكي لا يؤجل؟",
        questionEn:
          "A company plans VPN to headquarters and many environment VNets. First non-deferrable network decision?",
        optionsAr: [
          "لون مخطط الشبكة",
          "اسم أول آلة",
          "مخطط عنونة CIDR مركزي بلا تعارض محلي أو بين البيئات",
          "حجم قرص التطبيق",
        ],
        optionsEn: [
          "Network diagram color",
          "First VM name",
          "Central CIDR address plan with no on-premises or environment overlap",
          "App disk size",
        ],
        answer: 2,
        explanationAr: "تعارض العناوين يمنع الربط ويفرض إعادة بناء مؤلمة.",
        explanationEn:
          "Address overlap prevents connection and forces painful rebuild.",
      },
      {
        questionAr:
          "خروج تطبيقات للإنترنت يجب فحصه مركزيًا لا مباشرة من كل شبكة فرعية. الآلية؟",
        questionEn:
          "App internet egress must be centrally inspected, not direct from each subnet. Mechanism?",
        optionsAr: [
          "عناوين عامة لكل آلة",
          "NSG سماح واسع",
          "DNS عام فقط",
          "جداول توجيه UDR تجبر الخروج عبر جدار ناري في شبكة محور",
        ],
        optionsEn: [
          "Public IPs on every VM",
          "Broad NSG allow",
          "Public DNS only",
          "UDR route tables forcing egress through a hub firewall",
        ],
        answer: 3,
        explanationAr: "التوجيه المعرف يغير مسار الخروج إلى نقطة فحص مركزية.",
        explanationEn:
          "User-defined routing changes egress path to a central inspection point.",
      },
    ],
  },
];
