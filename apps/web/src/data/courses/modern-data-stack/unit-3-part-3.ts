import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit3Part3Lessons: CourseLesson[] = [
  {
    slug: "cost-governance-security-privacy",
    titleAr:
      "حوكمة الكلفة والأمن والخصوصية (Cost, Security & Privacy Governance)",
    titleEn: "Cost, Security, and Privacy Governance",
    summaryAr:
      "منظومة تنجح تقنيًا قد تفشل فاتورة أو تسريبًا. تتعلم حوكمة كلفة مستودع وإدخال وتفعيل بميزانيات وتنبيهات وملكية، وأمنًا بأقل صلاحية وتشفير وسجل تدقيق، وخصوصية بتصنيف بيانات وحذف واحتفاظ، دون قتل سرعة فريقك.",
    summaryEn:
      "A technically successful stack can fail by bill or leak. You learn warehouse, ingestion, and activation cost governance with budgets, alerts, and ownership; security via least privilege, encryption, and audit logs; and privacy via data classification, deletion, and retention — without killing team speed.",
    duration: "80 دقيقة",
    source:
      "https://docs.snowflake.com/en/user-guide/security-access-control-overview",
    prerequisitesAr: [
      "منظومة كاملة: إدخال ومستودع وdbt وBI وتفعيل.",
      "مفاهيم صلاحيات وبيانات حساسة من دروس سابقة.",
    ],
    prerequisitesEn: [
      "Complete stack: ingestion, warehouse, dbt, BI, activation.",
      "Permission and sensitive-data concepts from prior lessons.",
    ],
    objectivesAr: [
      "رسم خريطة كلف منظومة ومالك وميزانية وتنبيه لكل طبقة.",
      "تطبيق أقل صلاحية وأدوار وسجل تدقيق على بيانات ولوحات.",
      "تصنيف بيانات حساسية وربط كل صنف بمعالجة واحتفاظ وحذف.",
      "تنفيذ طلب حذف عميل عبر خام وأسواق وجماهير تفعيل.",
      "موازنة حوكمة وسرعة بضوابط آلية لا موافقات يدوية خانقة.",
    ],
    objectivesEn: [
      "Map stack costs with owner, budget, and alert per layer.",
      "Apply least privilege, roles, and audit logs to data and dashboards.",
      "Classify data sensitivity and bind each class to handling, retention, deletion.",
      "Execute a customer deletion request across raw, marts, and activation audiences.",
      "Balance governance and speed with automated controls, not choking manual approvals.",
    ],
    explanationAr: [
      "كلفة منظومة بيانات ليست فاتورة مستودع فقط: إدخال بصفوف نشطة أو حجم، مستودع بحوسبة ومسح وتخزين، تحويل ببناء نماذج متكرر، BI باستعلامات لوحات، تفعيل بمزامنات وجهات، وتنسيق ومراقبة ببنية وخدمات. حوكمة كلفة ناضجة خريطة بمالك وميزانية وتنبيه انحراف لكل طبقة، ووسم (Tagging) موارد واستعلامات بفريق ومشروع ليعرف من أنفق ولماذا، ومراجعة شهرية لأغلى استعلامات وجداول ولوحات مهجورة. أسعار أدوات SaaS ونماذجها تتغير؛ تعلم نموذج محاسبة كل طبقة وتحقق رسميًا عند تقدير، ولا تبنِ ميزانية على رقم سمعته في كورس. أخطر كلفة صامتة استعلام أو لوحة أو مزامنة تعمل بتردد لا يحتاجه قرار.",
      "أمن بيانات أقل صلاحية ممكنة (Least Privilege) بأدوار وظيفية لا حسابات فردية متناثرة: موصل قراءة فقط لمصدره، dbt كتابة في مخططات نماذجه فقط، BI قراءة أسواق معتمدة لا خام حساس، تفعيل كتابة وجهته المحددة فقط. تشفير أثناء نقل وتخزين أساس لا ميزة، وأسرار في مدير أسرار لا كود أو ملفات، وسجل تدقيق (Audit Log) يجيب من قرأ أو صدّر أو غيّر صلاحية متى. إخفاء أعمدة حساسة (Masking) وأمن صفوف (Row-Level Security) عند حاجة مدينة أو عميل محددة. أمن يعتمد ذاكرة أفراد وحسن نية ينكسر عند أول ضغط تسليم؛ ضوابط آلية ومراجعة صلاحيات دورية نظام.",
      "خصوصية تصنيف قبل معالجة: بيانات عامة وداخلية وسرية وشخصية حساسة، لكل صنف قواعد جمع واحتفاظ (Retention) وحذف ومشاركة. طلب حذف عميل اختبار منظومة كامل: خام وأسواق ولقطات وجماهير تفعيل ونسخ احتياطية ولوحات مصدرة يجب أن تعرف أين يعيش العميل بنسب وكتالوج لتنفذ حذفًا أو إخفاء هوية وفق قانون وسياسة شركتك ومتطلبات بلدك — استشر مختصًا قانونيًا لحالتك، فهذا الدرس هندسة لا استشارة قانونية. احتفاظ بلا سبب أبدي سطح تسريب وكلفة؛ احذف أو أرشف بجدول معلن. حوكمة جيدة تسرع فريقًا بمسارات آمنة واضحة، وحوكمة خانقة بموافقات يدوية لكل استعلام تدفع فريقًا لظلال بيانات أخطر.",
      "قاعدة عملية للبدء الآن مهما صغر فريقك: جدول واحد فيه كل طبقة ومالكها وميزانيتها الشهرية وتنبيه انحرافها، وقائمة أدوار بصلاحياتها، وتصنيف لأهم عشرة جداول حساسية واحتفاظًا، وتمرين حذف عميل تجريبي من أول المنظومة لآخرها. أربعة أصول خفيفة تكشف فجوات حقيقية قبل حادث فاتورة أو تسريب، وتتحول مراجعتها الشهرية إلى عادة حوكمة حية لا مشروع امتثال سنوي مرعب.",
      "تذكر أن الحوكمة ليست قسمًا يظهر عند الأزمة بل عادات صغيرة داخل كل طبقة: وسم استعلام بفريقه، مراجعة صلاحية عند انتقال موظف، حذف لوحة مهجورة، وإعلان تغيير تعريف مقياس. كل عادة رخيصة اليوم تمنع تحقيقًا غاليًا غدًا، وكل ضابط آلي يحرر انتباه بشر لقرارات لا تستطيع آلة اتخاذها.",
    ],
    explanationEn: [
      "Stack cost is not only a warehouse bill: ingestion by active rows or volume, warehouse by compute/scan/storage, transformation by repeated model builds, BI by dashboard queries, activation by destination syncs, orchestration/monitoring by infrastructure and services. Mature cost governance is a map with owner, budget, and deviation alert per layer, tagging resources and queries by team and project so who spent why is known, and monthly review of costliest queries, tables, and abandoned dashboards. SaaS prices and models change; learn each layer's billing model and verify officially when estimating, never budgeting on a number heard in a course. The most dangerous silent cost is a query, dashboard, or sync running at a cadence no decision needs.",
      "Data security is least privilege by job roles, not scattered individual accounts: connector read-only to its source, dbt writing only its model schemas, BI reading certified marts not sensitive raw, activation writing only its specific destination. Encryption in transit and at rest is baseline, not a feature; secrets in a secret manager, not code or files; audit logs answering who read, exported, or changed permissions when. Column masking and row-level security where city or customer scoping is needed. Security depending on individual memory and goodwill breaks at first delivery pressure; automated controls and periodic permission review are a system.",
      "Privacy is classification before processing: public, internal, confidential, and sensitive personal data, each class with collection, retention, deletion, and sharing rules. A customer deletion request tests the whole stack: raw, marts, snapshots, activation audiences, backups, and exported dashboards must know where the customer lives via lineage and catalog to execute deletion or anonymization per your company's law and policy and country requirements — consult a legal specialist for your case; this lesson is engineering, not legal advice. Purposeless eternal retention is leak surface and cost; delete or archive on a declared schedule. Good governance speeds teams with clear safe paths; choking governance with manual approval per query pushes teams to more dangerous shadow data.",
      "A practical starting rule however small your team: one table with every layer, its owner, monthly budget, and deviation alert; a role list with permissions; classification of your ten most important tables by sensitivity and retention; and a trial customer-deletion drill from stack start to end. Four light assets reveal real gaps before a bill or leak incident, and their monthly review becomes a living governance habit, not a terrifying annual compliance project.",
      "Remember governance is not a department appearing at crisis but small habits inside every layer: tagging a query with its team, reviewing permissions when an employee moves, deleting an abandoned dashboard, announcing a metric-definition change. Each cheap habit today prevents an expensive investigation tomorrow, and each automated control frees human attention for decisions machines cannot make.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — خريطة كلفة وصلاحية في صفحة واحدة",
          en: "From zero: an easy example first — a cost and permission map on one page",
        },
        paragraphs: {
          ar: [
            "مثال سهل: جدول حوكمة صغير لمتجر نور بطبقة ومالك وميزانية شهرية مفاهيمية وتنبيه انحراف وصلاحية أساسية. الأرقام توضيحية نسبية لا أسعار سوق؛ قيمتها بنية مساءلة: كل طبقة يعرف مالكها وحدها ومن ينبه عند تجاوزه. املأ أرقامك من فواتيرك ونماذج محاسبة رسمية وقت تقديرك.",
            "لاحظ صلاحية كل طبقة بجانب كلفتها في الجدول نفسه: حوكمة مال وأمن وخصوصية وجهات لقرار واحد، لا ثلاثة اجتماعات منفصلة تكتشف تعارضها بعد حادث.",
          ],
          en: [
            "Easy example: a miniature governance table for Noor with layer, owner, conceptual monthly budget, deviation alert, and core permission. Numbers are illustrative relatives, not market prices; value is accountability structure: each layer knows owner, limit, and who is alerted on breach. Fill your numbers from your bills and official billing models at estimation time.",
            "Note each layer's permission beside its cost in the same table: money, security, and privacy governance are facets of one decision, not three separate meetings discovering conflicts after an incident.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# خريطة حوكمة نور الصغيرة (أرقام توضيحية نسبية)\n# layer        owner           budget  alert      permission\n# ingestion    data-eng        100     +30% dev   source read-only\n# warehouse    data-eng        300     +30% dev   dbt write marts only\n# bi           analytics       100     +30% dev   read certified marts\n# activation   marketing-ops   100     +30% dev   write CRM segment only",
          explanation: {
            ar: "أربع طبقات بمالك وحد وتنبيه وصلاحية أقل امتياز. جدول كهذا يراجع شهريًا فيكشف انحراف كلفة أو صلاحية واسعة قبل حادث.",
            en: "Four layers with owner, limit, alert, and least-privilege permission. Reviewed monthly, such a table reveals cost drift or broad permission before an incident.",
          },
          expectedOutput:
            "governance map: 4 layers owner budget alert permission",
        },
      },
      {
        title: {
          ar: "تصنيف بيانات وحذف عميل عبر منظومة",
          en: "Data classification and customer deletion across the stack",
        },
        paragraphs: {
          ar: [
            "صنف جداولك قبل حمايتها: كتالوج منتجات داخلي، طلبات سرية تجارية، بريد وعنوان عميل شخصي حساس، بيانات دفع شديدة حساسية لا تدخل مستودعًا أصلًا بإخفاء قبل تحميل كما قررنا. لكل صنف احتفاظ وحذف ومشاركة وتشفير وإخفاء. تصنيف بلا معالجة مختلفة لكل صنف ملصقات زخرفية؛ قيمة التصنيف قرارات تتبعه آليًا وبشريًا.",
            "طلب حذف عميل يمشي بنسبك: خام طلبات وعملاء، تنظيف وأسواق ولقطات، جماهير تفعيل ووجهات CRM وبريد، نسخ وتصديرات. نفذ حذفًا أو إخفاء هوية وفق سياسة وقانون مختص، ووثق ما حذف وما احتفظ به لالتزام قانوني وسببه، واختبر بعميل تجريبي قبل طلب حقيقي عاجل. الجدول التالي أصناف ومعالجتها العملية.",
          ],
          en: [
            "Classify tables before protecting them: product catalogue internal, orders commercially confidential, customer email/address sensitive personal, payment data highly sensitive never entering the warehouse via pre-load masking as decided. Each class gets retention, deletion, sharing, encryption, and masking. Classification without different handling per class is decorative labelling; its value is decisions following it automatically and humanly.",
            "A customer deletion request walks your lineage: raw orders/customers, staging, marts, snapshots, activation audiences and CRM/email destinations, backups and exports. Execute deletion or anonymization per specialist-guided policy and law, document what was deleted and what retained for legal obligation and why, and drill with a test customer before an urgent real request. The table lists classes and practical handling.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: تصنيف بيانات ومعالجته",
            en: "Decision table: Data classification and handling",
          },
          headers: {
            ar: ["الصنف", "مثال نور", "المعالجة"],
            en: ["Class", "Noor example", "Handling"],
          },
          rows: [
            {
              cellsAr: [
                "داخلي",
                "كتالوج منتجات وأسعار قائمة",
                "صلاحيات فريق واحتفاظ تشغيلي",
              ],
              cellsEn: [
                "Internal",
                "Product catalogue, list prices",
                "Team permissions, operational retention",
              ],
            },
            {
              cellsAr: [
                "سري تجاري",
                "طلبات وإيراد وهوامش",
                "أدوار محدودة وتدقيق ومراجعة صلاحيات",
              ],
              cellsEn: [
                "Commercially confidential",
                "Orders, revenue, margins",
                "Limited roles, audit, permission review",
              ],
            },
            {
              cellsAr: [
                "شخصي حساس",
                "بريد وعنوان ومدينة عميل",
                "إخفاء وحذف عند طلب واحتفاظ محدود",
              ],
              cellsEn: [
                "Sensitive personal",
                "Customer email, address, city",
                "Masking, deletion on request, limited retention",
              ],
            },
            {
              cellsAr: [
                "شديد الحساسية",
                "أرقام بطاقات دفع كاملة",
                "لا يدخل مستودعًا؛ إخفاء قبل تحميل",
              ],
              cellsEn: [
                "Highly sensitive",
                "Full payment card numbers",
                "Never enters warehouse; mask pre-load",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ضوابط آلية تحرر سرعة لا تخنقها",
          en: "Automated controls freeing speed, not choking it",
        },
        paragraphs: {
          ar: [
            "حوكمة ناضجة أتمتة: تنبيه ميزانية عند انحراف، فحص صلاحية واسعة دوري، اختبار عقد وخصوصية في بناء ليلي، وسم استعلام بفريق، وحذف احتفاظ مجدول. بشر يراجعون استثناءات وقرارات حساسية لا كل استعلام روتيني. فريق ينتظر موافقة يدوية لكل لوحة سيبني ظلال جداول شخصية أخطر من لوحة محوكمة سريعة؛ مسار آمن سهل هو أفضل ضابط أمني عمليًا.",
            "فحص حوكمة بسيط على بيانات نور: عملاء بلا بريد أو مدينة مفقودة أصفار في مثالنا، وطلبات بلا عميل معروف صفر باختبار علاقات. جودة وخصوصية وأمن تتقاطع في فحوص واحدة أحيانًا؛ صممها معًا بمالكين واضحين لا جزر امتثال منفصلة.",
          ],
          en: [
            "Mature governance is automation: budget-deviation alerts, periodic broad-permission checks, contract/privacy tests in nightly build, query tagging by team, scheduled retention deletion. Humans review exceptions and sensitivity decisions, not every routine query. A team awaiting manual approval per dashboard will build personal spreadsheet shadows more dangerous than a fast governed dashboard; an easy safe path is practically the best security control.",
            "A simple governance check on Noor data: customers missing email or city are zero in our example, orders with unknown customer zero by relationships test. Quality, privacy, and security intersect in single checks sometimes; design them together with clear owners, not separate compliance islands.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- فحص اكتمال بيانات عميل شخصية (محاكاة sqlite3)\nSELECT SUM(email IS NULL) AS missing_email,\n       SUM(city IS NULL) AS missing_city,\n       COUNT(*) AS customers\nFROM raw_customers;",
          explanation: {
            ar: "ثلاثة عملاء بلا بريد أو مدينة مفقودة في مثالنا. اكتمال بيانات شخصية جودة وخصوصية معًا: مفقود يفسد تفعيلًا ويعقد حذفًا وموافقة.",
            en: "Three customers with no missing email or city in our example. Personal-data completeness is quality and privacy together: missing values corrupt activation and complicate deletion and consent.",
          },
          expectedOutput:
            "missing_email | missing_city | customers\n0             | 0            | 3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: احتفاظ أبدي سطح تسريب وكلفة",
            en: "Warning: eternal retention is leak surface and cost",
          },
          body: {
            ar: "بيانات لا سبب احتفاظ بها تحذف أو تؤرشف بجدول معلن. كل صف قديم حساس مخاطرة وفاتورة بلا قيمة قرار مقابلة.",
            en: "Data with no retention reason is deleted or archived on a declared schedule. Every old sensitive row is risk and bill with no corresponding decision value.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلفة بلا مالك ولا تنبيه انحراف",
          en: "Mistake: cost with no owner or deviation alert",
        },
        body: {
          ar: "فاتورة صادمة آخر شهر بلا مساءلة. خريطة طبقات وميزانيات ووسم ومراجعة شهرية.",
          en: "Shocking end-of-month bill with no accountability. Layer map, budgets, tagging, monthly review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صلاحيات واسعة بحسابات فردية",
          en: "Mistake: broad permissions via individual accounts",
        },
        body: {
          ar: "تسريب وعبث بلا تدقيق واضح. أدوار أقل امتياز ومراجعة دورية وسجل تدقيق.",
          en: "Leak and tampering without clear audit. Least-privilege roles, periodic review, audit log.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حوكمة يدوية خانقة لكل استعلام",
          en: "Mistake: choking manual governance per query",
        },
        body: {
          ar: "فريق يبني ظلال بيانات أخطر. ضوابط آلية ومسار آمن سهل واستثناءات بشرية.",
          en: "Team builds more dangerous data shadows. Automated controls, easy safe path, human exceptions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة حوكمة منظومة",
          en: "Exercise: stack governance map",
        },
        prompt: {
          ar: "ارسم خريطة طبقات منظومة بمالك وميزانية مفاهيمية وتنبيه انحراف وصلاحية أقل امتياز لكل طبقة.",
          en: "Map stack layers with owner, conceptual budget, deviation alert, least-privilege permission per layer.",
        },
        requirements: {
          ar: [
            "أربع طبقات على الأقل بمالكين مسمين.",
            "صلاحية كل طبقة محددة بنطاقها.",
          ],
          en: [
            "At least four layers with named owners.",
            "Each layer's permission scoped specifically.",
          ],
        },
        hint: {
          ar: "مال وصلاحية في جدول واحد يراجع شهريًا.",
          en: "Money and permission in one monthly-reviewed table.",
        },
        solution: {
          language: "bash",
          code: "cat > governance-map.txt <<'EOF'\ningestion data-eng budget+alert source-read-only\nwarehouse data-eng budget+alert dbt-write-marts-only\nbi analytics budget+alert read-certified-marts\nactivation marketing-ops budget+alert write-crm-segment-only\nreview monthly: costliest queries, abandoned dashboards, permissions\nEOF\ncat governance-map.txt",
          explanation: {
            ar: "خريطة مساءلة واحدة تكشف انحراف كلفة وصلاحية قبل حادث.",
            en: "One accountability map reveals cost and permission drift before an incident.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تمرين حذف عميل تجريبي",
          en: "Exercise: test-customer deletion drill",
        },
        prompt: {
          ar: "اكتب خطوات حذف عميل تجريبي عبر خام وأسواق ولقطات وجماهير ونسخ، مع توثيق احتفاظ قانوني إن وجد.",
          en: "Write test-customer deletion steps across raw, marts, snapshots, audiences, backups, documenting any legal retention.",
        },
        requirements: {
          ar: [
            "مسار نسب كامل بلا طبقة منسية.",
            "توثيق حذف واحتفاظ وسبب قانوني.",
          ],
          en: [
            "Complete lineage path, no forgotten layer.",
            "Deletion/retention documented with legal reason.",
          ],
        },
        hint: {
          ar: "امشِ بنسب عميل من مصدر إلى وجهة تفعيل.",
          en: "Walk customer lineage from source to activation destination.",
        },
        solution: {
          language: "bash",
          code: "cat > deletion-drill.txt <<'EOF'\nlocate via lineage/catalog: raw, staging, marts, snapshots\ndelete/anonymize per policy+legal guidance, incl audiences/CRM\nbackups/exports: schedule expiry, document legal retention if any\nverify: searches return no test customer; log drill result\nEOF\ncat deletion-drill.txt",
          explanation: {
            ar: "تمرين قبل طلب حقيقي يكشف طبقات منسية بلا ضغط قانوني عاجل.",
            en: "A drill before a real request reveals forgotten layers without urgent legal pressure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كلفة منظومة طبقات بمالك وميزانية وتنبيه ومراجعة شهرية.",
      "أقل صلاحية بأدوار وتشفير وأسرار مدارة وسجل تدقيق.",
      "تصنيف حساسية يقود احتفاظًا وحذفًا ومشاركة وإخفاء.",
      "حذف عميل يمشي بنسب عبر خام وأسواق وجماهير ونسخ.",
      "ضوابط آلية ومسار آمن سهل يحرران سرعة لا يخنقانها.",
    ],
    takeawaysEn: [
      "Stack cost is layers with owner, budget, alert, monthly review.",
      "Least privilege by roles, encryption, managed secrets, audit log.",
      "Sensitivity classification drives retention, deletion, sharing, masking.",
      "Customer deletion walks lineage across raw, marts, audiences, backups.",
      "Automated controls and an easy safe path free speed, not choke it.",
    ],
    glossary: [
      {
        term: "حوكمة الكلفة (Cost Governance)",
        definition: {
          ar: "مالك وميزانية وتنبيه ومراجعة لكل طبقة منظومة.",
          en: "Owner, budget, alert, and review per stack layer.",
        },
      },
      {
        term: "أقل صلاحية (Least Privilege)",
        definition: {
          ar: "منح أضيق وصول يكفي مهمة دور وظيفي فقط.",
          en: "Granting narrowest access sufficient for a job role's task.",
        },
      },
      {
        term: "سجل التدقيق (Audit Log)",
        definition: {
          ar: "تسجيل من قرأ أو صدّر أو غيّر صلاحية ومتى.",
          en: "Recording who read, exported, or changed permission and when.",
        },
      },
      {
        term: "تصنيف البيانات (Data Classification)",
        definition: {
          ar: "أصناف حساسية تقود معالجة واحتفاظًا وحذفًا ومشاركة.",
          en: "Sensitivity classes driving handling, retention, deletion, sharing.",
        },
      },
      {
        term: "الاحتفاظ (Retention)",
        definition: {
          ar: "مدة حفظ بيانات قبل حذف أو أرشفة بجدول معلن.",
          en: "How long data is kept before declared deletion or archiving.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# حوكمة نور: layers owner budget alert permission\n# classification retention deletion audit monthly review",
    quiz: [
      {
        questionAr: "فاتورة مستودع صادمة بلا معرفة من أنفق ولماذا. غياب ماذا؟",
        questionEn:
          "Shocking warehouse bill with no idea who spent why. Missing what?",
        optionsAr: [
          "وسم وميزانيات وتنبيه انحراف ومراجعة شهرية",
          "ألوان فاتورة أجمل تجعل الصدمة المالية أخف نفسيًا على الإدارة العليا",
          "حذف كل لوحات الشركة نهائيًا حتى لا يستعلم أحد عن أي بيانات أبدًا",
          "مستودع أكبر يخفي كلفة الاستعلامات الحالية داخل سعة أوسع بلا مساءلة",
        ],
        optionsEn: [
          "Tagging, budgets, deviation alerts, monthly review",
          "Prettier invoice colours making financial shock psychologically lighter",
          "Deleting all company dashboards so nobody ever queries data again",
          "A bigger warehouse hiding current query cost inside wider capacity unaccountably",
        ],
        answer: 0,
        explanationAr:
          "كلفة بلا مالك ووسم وتنبيه تنحرف صامتًا حتى فاتورة صادمة.",
        explanationEn:
          "Cost without owner, tagging, and alerts drifts silently to a shocking bill.",
      },
      {
        questionAr:
          "موصل إدخال بصلاحية كتابة وحذف في قاعدة إنتاج. المبدأ المنتهك؟",
        questionEn:
          "Ingestion connector with write/delete permission in production database. Violated principle?",
        optionsAr: [
          "جمال تسمية حسابات خدمة في واجهة إدارة قواعد بيانات الشركة",
          "أقل صلاحية ممكنة لدوره القرائي فقط",
          "سرعة مزامنة قصوى تتطلب دائمًا صلاحيات حذف كاملة في كل مصدر",
          "تنوع ألوان تنبيهات أمنية يجب أن يغطي كل طبقات المنظومة بالتساوي",
        ],
        optionsEn: [
          "Beauty of service-account naming in the database admin interface",
          "Least privilege for its read-only role",
          "Maximum sync speed always requiring full delete permission in every source",
          "Security alert colour diversity covering all stack layers equally",
        ],
        answer: 1,
        explanationAr:
          "موصل مخترق أو مخطئ بصلاحية واسعة كارثة؛ قراءة فقط تحتوي ضررًا.",
        explanationEn:
          "A compromised or erring connector with broad permission is disaster; read-only contains damage.",
      },
      {
        questionAr: "طلب حذف عميل وجد نسخًا في جماهير تفعيل منسية. الدرس؟",
        questionEn:
          "Customer deletion request found copies in forgotten activation audiences. Lesson?",
        optionsAr: [
          "جماهير تفعيل خارج خصوصية لأنها في أدوات تسويق لا مستودع بيانات",
          "حذف خام فقط يكفي دائمًا مهما بقيت نسخ في وجهات تشغيلية حية",
          "حذف يمشي بنسب كامل ويمرّن بعميل تجريبي",
          "إلغاء تفعيل عكسي نهائيًا هو الحل الوحيد لأي طلب حذف مستقبلي",
        ],
        optionsEn: [
          "Activation audiences are outside privacy because they live in marketing tools",
          "Deleting raw alone always suffices however many live destination copies remain",
          "Deletion walks full lineage and is drilled with a test customer",
          "Cancelling reverse ETL forever is the only solution to any future deletion request",
        ],
        answer: 2,
        explanationAr:
          "عميل يعيش عبر منظومة كاملة؛ نسب وتمرين يكشفان طبقات منسية.",
        explanationEn:
          "A customer lives across the whole stack; lineage and drills reveal forgotten layers.",
      },
      {
        questionAr:
          "حوكمة يدوية توافق على كل استعلام فبنى فريق جداول ظل شخصية. المفارقة؟",
        questionEn:
          "Manual governance approves every query, so the team built personal shadow tables. Paradox?",
        optionsAr: [
          "فريق يحتاج موافقات يدوية أطول وأبطأ حتى يستسلم تمامًا عن البيانات",
          "جداول ظل شخصية أكثر أمنًا دائمًا من أسواق محوكمة مختبرة موثقة",
          "حوكمة ناجحة تمامًا لأن لا استعلام رسمي يمر دون انتظار طويل مؤلم",
          "خنق مسار آمن دفع لظلال أخطر؛ أتمتة ومسار سهل",
        ],
        optionsEn: [
          "Team needs longer slower manual approvals until it surrenders on data entirely",
          "Personal shadow tables are always safer than governed tested documented marts",
          "Governance fully succeeds because no official query passes without long painful waiting",
          "Choking the safe path pushed to more dangerous shadows; automate, easy path",
        ],
        answer: 3,
        explanationAr:
          "مسار آمن سهل بضوابط آلية أفضل أمنيًا من بوابة خانقة تُتجاوز.",
        explanationEn:
          "An easy safe path with automated controls is more secure than a choking gate that gets bypassed.",
      },
    ],
  },
  {
    slug: "analytics-engineering-git-ci-workflows",
    titleAr:
      "سير عمل مهندس التحليلات: Git ومراجعة كود وCI (Git, Code Review & CI)",
    titleEn: "Analytics Engineering Workflow: Git, Code Review, and CI",
    summaryAr:
      "نماذج dbt كود إنتاج يغير أرقام شركة. تتعلم سير عمل Git بفروع وطلبات دمج (Pull Requests)، ومراجعة كود تحليلي بمعايير حبة واختبارات وتعريف، وتكاملًا مستمرًا CI يبني ويختبر في بيئة معزولة قبل دمج، ونشرًا آمنًا بتراجع.",
    summaryEn:
      "dbt models are production code changing company numbers. You learn Git workflow with branches and pull requests, analytical code review by grain/test/definition criteria, continuous integration building and testing in isolation before merge, and safe deployment with rollback.",
    duration: "80 دقيقة",
    source: "https://docs.getdbt.com/docs/collaborate/git/git-workflow",
    prerequisitesAr: [
      "مشروع dbt بطبقات واختبارات وتوثيق وتنسيق.",
      "فكرة Git أساسية: مستودع وفرع ودمج.",
    ],
    prerequisitesEn: [
      "dbt project with layers, tests, docs, orchestration.",
      "Basic Git idea: repository, branch, merge.",
    ],
    objectivesAr: [
      "تنفيذ تغيير نموذج بفرع وطلب دمج ووصف أثر أرقام.",
      "مراجعة كود تحليلي بقائمة حبة واختبارات وتعريف وكلفة.",
      "تصميم CI يبني ويختبر نماذج متأثرة في مخطط معزول.",
      "نشر تغيير مقياس بإعلان وإصدار وملء رجعي وتراجع.",
      "تمييز بيئات تطوير واختبار وإنتاج وصلاحيات كل منها.",
    ],
    objectivesEn: [
      "Implement a model change via branch and pull request with number-impact description.",
      "Review analytical code by grain, tests, definition, and cost checklist.",
      "Design CI building/testing affected models in an isolated schema.",
      "Deploy a metric change with announcement, version, backfill, rollback.",
      "Distinguish dev, test, and production environments and their permissions.",
    ],
    explanationAr: [
      "مهندس تحليلات يكتب كود إنتاج: تغيير سطر منطق إيراد يغير أرقام إدارة وجماهير تفعيل وربما قرارات مال. سير عمل Git يحمي هذا الكود: فرع (Branch) لكل تغيير، طلب دمج (Pull Request) يصف مشكلة وحلًا وأثر أرقام واختبارات، مراجعة زميل (Code Review)، دمج إلى رئيسي بعد فحوص، ونشر مجدول من رئيسي فقط. تعديل نموذج إنتاج مباشرة في واجهة أداة بلا فرع ومراجعة وسجل مقامرة بأرقام شركة. Git هنا ليس حفظ ملفات؛ إنه ذاكرة قرارات تعريف ومنطق تستطيع تدقيقها والتراجع عنها.",
      "مراجعة كود تحليلي قائمة خاصة: حبة نموذج معلنة ومفتاح مختبَر؟ تعريف مقياس وفلاتر ضمنية موثقة؟ اختبارات عامة ومفردة وتطابق كافية؟ ربط بمفاتيح وحبة آمن من انفجار؟ كلفة استعلام ومسح مقبولة؟ أثر تاريخي وملء رجعي عند تغيير منطق؟ توثيق ومالك وحداثة محدثة؟ مراجع يقرأ فرق أرقام قبل وبعد على عينة أو بيئة اختبار لا كودًا فقط. موافقة سريعة مجاملة على تغيير مقياس خيانة ثقة؛ مراجعة قاسية بلا تعليل تعطل تعلمًا. معايير مكتوبة تجعل مراجعة عادلة قابلة تعليم.",
      "تكامل مستمر (Continuous Integration, CI) يشغّل آليًا عند كل طلب دمج: فحص صيغة ونمط، بناء نماذج متأثرة واعتمادياتها في مخطط معزول (Isolated Schema) لا يمس إنتاجًا، اختبارات dbt، ومقارنة أرقام مفاتيح قبل وبعد إن أمكن. فشل CI يمنع دمجًا حتى إصلاح؛ نجاحه لا يلغي مراجعة بشرية لتعريف وأثر. بيئات منفصلة: تطوير ببيانات عينة أو نسخة آمنة، اختبار CI معزول، إنتاج بصلاحيات نشر مقيدة وجدولة منسق. نشر تغيير مقياس يعلن مستهلكين ويصدّر تعريفًا ويملأ تاريخًا عند حاجة ويحتفظ بتراجع فرع أو إعادة بناء من خام. سرعة آمنة نظام لا بطولة فردية.",
      "ابدأ صغيرًا إن كان فريقك جديدًا على هذا الانضباط: مستودع واحد لنماذج dbt، فرع وطلب دمج لكل تغيير مقياس، قائمة مراجعة من سبعة بنود في قالب طلب، وCI يبني ويختبر المتأثر فقط. أربعة أصول خفيفة تحول تغييرات أرقام من مغامرات فردية إلى هندسة فريق قابلة تدقيق، وتكبر معك إلى بيئات وصلاحيات ونشر متقدم دون إعادة اختراع عادات.",
      "تذكر أن ثقافة مراجعة تحدد قيمة أدواتها: مراجع يشكر كاتبًا على اختبار تطابق كشف خطأ، وكاتب يصف أثر أرقام بصدق حتى إن كان محرجًا، وفريق يوثق قرار تعريف متنازع بدل إعادة نزاعه كل ربع. Git وCI يحفظان هذه الثقافة في سجل لا ينسى؛ بلا ثقة بشرية تتحول بوابات آلية إلى مسرح امتثال يتجاوزه الجميع ذهنيًا.",
    ],
    explanationEn: [
      "An analytics engineer writes production code: changing one revenue-logic line changes executive numbers, activation audiences, and possibly money decisions. Git workflow protects this code: a branch per change, a pull request describing problem, solution, number impact, and tests, peer code review, merge to main after checks, and scheduled deployment from main only. Editing a production model directly in a tool interface with no branch, review, or history is gambling with company numbers. Git here is not file storage; it is decision memory for definitions and logic you can audit and roll back.",
      "Analytical code review has its own checklist: declared model grain and tested key? Metric definition and implicit filters documented? Sufficient generic, singular, and reconciliation tests? Join keys and grain safe from explosion? Acceptable query cost and scanning? Historical impact and backfill on logic change? Docs, owner, and freshness updated? A reviewer reads before/after number differences on a sample or test environment, not code only. Fast courtesy approval on a metric change betrays trust; harsh unexplained review blocks learning. Written criteria make review fair and teachable.",
      "Continuous integration runs automatically on every pull request: format/lint checks, building affected models and dependencies in an isolated schema not touching production, dbt tests, and key-number before/after comparison where possible. CI failure blocks merge until fixed; CI success does not cancel human review of definition and impact. Separate environments: development with sample or safe-copy data, isolated CI testing, production with restricted deploy permissions and orchestrator scheduling. Deploying a metric change announces consumers, versions the definition, backfills history when needed, and keeps rollback via branch or rebuild from raw. Safe speed is a system, not individual heroism.",
      "Start small if your team is new to this discipline: one repository for dbt models, branch and pull request per metric change, a seven-item review checklist in the pull-request template, and CI building/testing only affected models. Four light assets turn number changes from individual adventures into auditable team engineering, growing with you into environments, permissions, and advanced deployment without reinventing habits.",
      "Remember review culture determines tool value: a reviewer thanking an author for a reconciliation test that caught an error, an author honestly describing number impact even when embarrassing, a team documenting a disputed definition decision instead of re-disputing it quarterly. Git and CI preserve this culture in unforgotten history; without human trust, automated gates become compliance theatre everyone mentally bypasses.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — طلب دمج يغير تعريف إيراد بأمان",
          en: "From zero: an easy example first — a pull request safely changing revenue definition",
        },
        paragraphs: {
          ar: [
            "مثال سهل: فرع يصلح شمول مسترد خطأً في fct_orders. طلب دمج يصف مشكلة وحلًا وأثر أرقام يناير من 12500 إلى 11800 واختبارات وملءًا رجعيًا وإعلان مستهلكين. مراجع يرى كودًا وفرق أرقام واختبارات خضراء فيوافق بثقة موثقة لا مجاملة.",
            "لاحظ وصف أثر أرقام عدديًا قبل دمج: تغيير بلا أثر مقاس مجهول مخاطرة. إن لم تستطع قياس أثر تغيير مقياس على عينة أو تاريخ، فأنت لا تفهم تغييرك بما يكفي لنشره.",
          ],
          en: [
            "Easy example: a branch fixing wrongful refund inclusion in fct_orders. The pull request describes problem, solution, January number impact from 12500 to 11800, tests, backfill, and consumer announcement. A reviewer sees code, number difference, and green tests, approving with documented confidence, not courtesy.",
            "Note numeric impact described before merge: a change with unmeasured impact is unknown risk. If you cannot measure a metric change's effect on a sample or history, you do not understand your change enough to deploy it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# طلب دمج تغيير منطق إيراد (قالب وصف توضيحي)\n# problem: refunds included in fct_orders revenue\n# fix: completed-only filter + singular test\n# impact: Jan revenue 12500 -> 11800, backfill Jan planned\n# tests: dbt build affected PASS, reconciliation PASS\n# announce: dashboard consumers notified before deploy",
          explanation: {
            ar: "وصف طلب بخمسة عناصر: مشكلة وحل وأثر رقمي واختبارات وإعلان. مراجعة بهذا السياق قرار هندسي لا تخمين نية كاتب.",
            en: "Pull-request description with five elements: problem, fix, numeric impact, tests, announcement. Review with this context is an engineering decision, not guessing author intent.",
          },
          expectedOutput: "PR: problem fix impact tests announce",
        },
      },
      {
        title: {
          ar: "CI يبني متأثرًا في عزل قبل دمج",
          en: "CI builds affected models in isolation before merge",
        },
        paragraphs: {
          ar: [
            "CI عند طلب دمج يحدد نماذج متأثرة واعتمادياتها من رسم dbt فيبنيها ويختبرها في مخطط مؤقت معزول ببيانات آمنة، دون لمس إنتاج أو بناء مشروع كامل مكلف كل مرة. فشل اختبار أو بناء يمنع دمجًا برسالة صفوف مخالفة. نجاح CI ومراجعة بشرية معًا بوابة؛ آلة تتحقق صحة تنفيذ وبشر يحكم تعريفًا وأثرًا وقرارًا.",
            "بيئات بصلاحيات متمايزة: تطوير لا يكتب إنتاجًا، CI مخطط مؤقت يحذف، نشر إنتاج من فرع رئيسي بجدولة منسق وحساب خدمة مقيد. خلط بيئات يجعل تجربة محلل حادث لوحة إدارة؛ عزل بيئات أرخص من اعتذار أرقام.",
          ],
          en: [
            "CI on a pull request identifies affected models and dependencies from the dbt graph, building and testing them in a temporary isolated schema with safe data, without touching production or expensively building the whole project each time. Test or build failure blocks merge with violating-row messages. CI success plus human review together are the gate; machines verify execution correctness, humans judge definition, impact, and decision.",
            "Environments with distinct permissions: development cannot write production, CI temporary schema is deleted, production deployment from main branch via orchestrator schedule and restricted service account. Mixing environments turns an analyst experiment into an executive dashboard incident; environment isolation is cheaper than number apologies.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: قائمة مراجعة كود تحليلي",
            en: "Decision table: Analytical code review checklist",
          },
          headers: {
            ar: ["بند مراجعة", "سؤال مراجع", "دليل قبول"],
            en: ["Review item", "Reviewer question", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "حبة ومفتاح",
                "صف واحد يمثل ماذا؟ مفتاح مختبَر؟",
                "وصف حبة واختبار فريد غير فارغ",
              ],
              cellsEn: [
                "Grain and key",
                "What is one row? Key tested?",
                "Grain description, unique/not-null tests",
              ],
            },
            {
              cellsAr: [
                "تعريف مقياس",
                "فلاتر ضمنية ومالك موثقان؟",
                "وصف تعريف وإعلان تغيير إن وجد",
              ],
              cellsEn: [
                "Metric definition",
                "Implicit filters and owner documented?",
                "Definition description, change announcement if any",
              ],
            },
            {
              cellsAr: [
                "اختبارات وتطابق",
                "ما يكذب رقمًا يمسك آليًا؟",
                "عامة ومفردة وتطابق خضراء في CI",
              ],
              cellsEn: [
                "Tests and reconciliation",
                "What falsifies numbers is caught automatically?",
                "Generic, singular, reconciliation green in CI",
              ],
            },
            {
              cellsAr: [
                "أثر تاريخي وكلفة",
                "ملء رجعي ومسح مقبولان؟",
                "أثر رقمي قبل/بعد وخطة ملء وكلفة",
              ],
              cellsEn: [
                "Historical impact and cost",
                "Backfill and scanning acceptable?",
                "Before/after numeric impact, backfill and cost plan",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نشر وتراجع بلا بطولة",
          en: "Deployment and rollback without heroism",
        },
        paragraphs: {
          ar: [
            "بعد دمج ينشر منسق ليلي من رئيسي، ويراقب حداثة واختبارات وأرقام مفاتيح، ويعلن مستهلكين تغيير تعريف وأثره. إن انكسر رقم فتراجع بإعادة فرع سابق أو إصلاح أمامي موثق وملء رجعي، مع إعلان تصحيح لا صمت. سجل Git يبين أي تغيير سبب أي رقم متى وبموافقة من؛ تدقيق بهذا الوضوح يحول حادثًا إلى تعلم لا تحقيق لوم.",
            "فحص قبول تغييرك على بيانات نور: إيراد مكتمل 400 ثابت قبل وبعد إصلاح لا يمس تعريفًا صحيحًا، واختبارات خضراء وإعادة بناء مستقرة. تغيير يغير رقمًا معروفًا دون تفسير مقاس في وصف طلب لا يدمج مهما بدا كوده أنيقًا.",
          ],
          en: [
            "After merge, the nightly orchestrator deploys from main, monitors freshness, tests, and key numbers, and announces definition change and impact to consumers. If a number breaks, rollback by reverting the prior branch or documented forward fix with backfill, announcing correction not silence. Git history shows which change caused which number when and approved by whom; audit clarity like this turns an incident into learning, not a blame investigation.",
            "Acceptance-check your change on Noor data: completed revenue 400 stable before and after a fix not touching correct definition, green tests, stable rebuild. A change altering a known number without measured explanation in the pull-request description does not merge however elegant its code looks.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# CI طلب دمج توضيحي الشكل\n# lint: PASS  build affected (fct_orders+downstream): PASS\n# tests: unique/accepted/relationships/singular PASS\n# isolated schema: ci_pr_42 (deleted after run)\n# merge gate: CI green + human review approved",
          explanation: {
            ar: "بناء متأثر معزول واختبارات خضراء ومراجعة بشرية معًا بوابة دمج. لا عنصر وحده يكفي لثقة أرقام إنتاج.",
            en: "Isolated affected build, green tests, and human review together gate merging. No single element suffices for production-number trust.",
          },
          expectedOutput: "CI PASS + review approved -> merge allowed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: تغيير مقياس بلا أثر مقاس لا يدمج",
            en: "Rule: a metric change with unmeasured impact does not merge",
          },
          body: {
            ar: "قس فرق أرقام قبل وبعد على عينة أو تاريخ واكتبه في طلب دمج. أثر مجهول مخاطرة مجهولة لا سرعة مهنية.",
            en: "Measure before/after number difference on a sample or history and write it in the pull request. Unknown impact is unknown risk, not professional speed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل نموذج إنتاج مباشرة بلا فرع",
          en: "Mistake: editing production model directly, no branch",
        },
        body: {
          ar: "لا مراجعة ولا سجل ولا تراجع. فرع وطلب وCI ونشر من رئيسي فقط.",
          en: "No review, history, or rollback. Branch, pull request, CI, deploy from main only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة مجاملة بلا أثر أرقام",
          en: "Mistake: courtesy review with no number impact",
        },
        body: {
          ar: "تعريف يتغير صامتًا بموافقة سريعة. قائمة مراجعة وفرق قبل/بعد إلزاميان.",
          en: "Definition changes silently with fast approval. Checklist and before/after difference mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CI يبني في إنتاج أو بلا عزل",
          en: "Mistake: CI building in production or without isolation",
        },
        body: {
          ar: "تجربة طلب دمج تلوث أرقام إدارة. مخطط معزول مؤقت وصلاحيات مقيدة.",
          en: "Pull-request experiment pollutes executive numbers. Temporary isolated schema, restricted permissions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب وصف طلب دمج مقياس",
          en: "Exercise: write a metric pull-request description",
        },
        prompt: {
          ar: "اكتب وصف طلب يغير تعريف متوسط قيمة طلب: مشكلة وحل وأثر رقمي واختبارات وملء وإعلان.",
          en: "Write a pull-request description changing AOV definition: problem, fix, numeric impact, tests, backfill, announcement.",
        },
        requirements: {
          ar: [
            "خمسة عناصر وصف كاملة بأثر عددي.",
            "خطة ملء وإعلان مستهلكين مذكورة.",
          ],
          en: [
            "Five complete description elements with numeric impact.",
            "Backfill plan and consumer announcement stated.",
          ],
        },
        hint: {
          ar: "قس أثرًا على بيانات نور: متوسط 133.33 قبل وبعد تعريفك.",
          en: "Measure impact on Noor data: AOV 133.33 before/after your definition.",
        },
        solution: {
          language: "bash",
          code: "cat > pr-description.txt <<'EOF'\nproblem: AOV included pending orders in denominator\nfix: completed orders only, derived revenue/orders metrics\nimpact: Noor AOV 88.00 -> 133.33 on example data\ntests: singular AOV reconciliation + dbt build affected PASS\nbackfill: recompute history; announce dashboard consumers\nEOF\ncat pr-description.txt",
          explanation: {
            ar: "وصف بأثر عددي يجعل مراجعة قرارًا لا مجاملة اجتماعية.",
            en: "Numeric-impact description makes review a decision, not social courtesy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم CI نماذج متأثرة",
          en: "Exercise: design affected-model CI",
        },
        prompt: {
          ar: "صمم CI طلب دمج: فحص نمط وبناء متأثر معزول واختبارات وبوابة دمج وصلاحيات بيئات.",
          en: "Design pull-request CI: lint, isolated affected build, tests, merge gate, environment permissions.",
        },
        requirements: {
          ar: [
            "عزل مخطط وصلاحيات بيئات صريحة.",
            "بوابة CI أخضر ومراجعة بشرية معًا.",
          ],
          en: [
            "Schema isolation and environment permissions explicit.",
            "Gate is CI green plus human review together.",
          ],
        },
        hint: {
          ar: "آلة تتحقق تنفيذًا وبشر يحكم تعريفًا وأثرًا.",
          en: "Machines verify execution; humans judge definition and impact.",
        },
        solution: {
          language: "bash",
          code: "cat > ci-design.txt <<'EOF'\non PR: lint + build affected+downstream in ci_pr schema\ntests: generic singular reconciliation; fail blocks merge\nenvironments: dev no prod write, CI temp schema deleted\ndeploy: main only via orchestrator, restricted service account\ngate: CI green AND human review approved\nEOF\ncat ci-design.txt",
          explanation: {
            ar: "CI معزول ببوابة مزدوجة سرعة آمنة لا بطولة فردية.",
            en: "Isolated CI with dual gate is safe speed, not individual heroism.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نماذج dbt كود إنتاج بفرع وطلب دمج ومراجعة ونشر رئيسي.",
      "مراجعة تحليلية حبة وتعريف واختبارات وأثر وكلفة وتوثيق.",
      "CI يبني متأثرًا معزولًا ويختبر قبل دمج لا في إنتاج.",
      "تغيير مقياس بأثر مقاس وإصدار وملء وإعلان وتراجع.",
      "بيئات وصلاحيات منفصلة تمنع تجربة من حادث إدارة.",
    ],
    takeawaysEn: [
      "dbt models are production code: branch, pull request, review, main deployment.",
      "Analytical review covers grain, definition, tests, impact, cost, docs.",
      "CI builds affected models isolated and tests before merge, not in production.",
      "Metric change with measured impact, version, backfill, announcement, rollback.",
      "Separate environments/permissions prevent experiments becoming executive incidents.",
    ],
    glossary: [
      {
        term: "طلب الدمج (Pull Request)",
        definition: {
          ar: "اقتراح تغيير بوصف وأثر واختبارات ومراجعة قبل دمج.",
          en: "Change proposal with description, impact, tests, review before merge.",
        },
      },
      {
        term: "مراجعة الكود (Code Review)",
        definition: {
          ar: "فحص زميل منطقًا وتعريفًا وأثرًا بقائمة معايير مكتوبة.",
          en: "Peer checking logic, definition, impact by written criteria checklist.",
        },
      },
      {
        term: "التكامل المستمر (CI)",
        definition: {
          ar: "بناء واختبار آلي عند طلب دمج قبل قبوله.",
          en: "Automated build and test on pull request before acceptance.",
        },
      },
      {
        term: "المخطط المعزول (Isolated Schema)",
        definition: {
          ar: "مساحة مؤقتة لبناء CI لا تمس إنتاجًا وتحذف بعده.",
          en: "Temporary CI build space not touching production, deleted after.",
        },
      },
      {
        term: "التراجع (Rollback)",
        definition: {
          ar: "إعادة إصدار سابق أو إصلاح موثق عند كسر نشر.",
          en: "Reverting to prior version or documented fix on deployment break.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# PR metric change: problem fix impact tests announce\n# CI isolated affected build PASS + review -> merge",
    quiz: [
      {
        questionAr:
          "تعديل منطق إيراد مباشرة في إنتاج بلا فرع أو مراجعة. الخطر؟",
        questionEn:
          "Editing revenue logic directly in production with no branch or review. Danger?",
        optionsAr: [
          "لا سجل ولا اختبار ولا تراجع لأرقام شركة",
          "سرعة مهنية قصوى يجب تعميمها على كل تغييرات مقاييس مستقبلية دائمًا",
          "ألوان محرر إنتاج أجمل من محرر فروع تطوير في كل أدوات حديثة",
          "المستودع يرفض تقنيًا أي تعديل مباشر في كل بيئة بلا استثناء يذكر",
        ],
        optionsEn: [
          "No history, testing, or rollback for company numbers",
          "Maximum professional speed to generalize to all future metric changes always",
          "Production editor colours are prettier than development branch editors in all tools",
          "Warehouse technically rejects direct edits in every environment without exception",
        ],
        answer: 0,
        explanationAr:
          "كود إنتاج يحتاج ذاكرة قرار وفحصًا وتراجعًا لا بطولة فردية.",
        explanationEn:
          "Production code needs decision memory, checks, and rollback, not individual heroism.",
      },
      {
        questionAr: "طلب دمج مقياس بلا أثر أرقام مقاس. قرار مراجع؟",
        questionEn:
          "Metric pull request with no measured number impact. Reviewer decision?",
        optionsAr: [
          "موافقة مجاملة سريعة لأن الكود يبدو أنيقًا وقصيرًا في الفرق الظاهر",
          "لا دمج حتى قياس قبل/بعد وكتابته",
          "رفض نهائي بلا تعليل حتى لا يقترح أحد تغيير مقياس مستقبلًا أبدًا",
          "دمج ونشر ثم قياس أثر بعد شكاوى مستهلكين إن ظهرت لاحقًا فقط",
        ],
        optionsEn: [
          "Fast courtesy approval because code looks elegant and short in the diff",
          "No merge until before/after is measured and written",
          "Permanent unexplained rejection so nobody proposes metric changes again",
          "Merge and deploy, measuring impact only after consumer complaints appear",
        ],
        answer: 1,
        explanationAr: "أثر مجهول مخاطرة مجهولة؛ قياس قبل دمج شرط ثقة.",
        explanationEn:
          "Unknown impact is unknown risk; pre-merge measurement is a trust condition.",
      },
      {
        questionAr: "CI يبني نماذج طلب دمج في مخطط إنتاج. الإصلاح؟",
        questionEn:
          "CI builds pull-request models in the production schema. Fix?",
        optionsAr: [
          "بناء أسرع في إنتاج حتى تظهر نتائج تجربة على لوحات إدارة فورًا",
          "إلغاء CI نهائيًا والاكتفاء بمراجعة بشرية مجاملة سريعة لكل تغيير",
          "مخطط معزول مؤقت بصلاحيات مقيدة يحذف بعده",
          "منح CI صلاحيات أوسع حتى لا يفشل بناء أبدًا لأي سبب أمني مقيد",
        ],
        optionsEn: [
          "Faster production building so experiment results appear on executive dashboards",
          "Cancelling CI entirely, relying on fast courtesy human review per change",
          "Temporary isolated schema with restricted permissions, deleted after",
          "Granting CI broader permissions so builds never fail for security restrictions",
        ],
        answer: 2,
        explanationAr: "عزل بيئات يمنع تجربة من تلوث أرقام إنتاج وثقة إدارة.",
        explanationEn:
          "Environment isolation prevents experiments polluting production numbers and executive trust.",
      },
      {
        questionAr: "CI أخضر لكن تعريف مقياس متنازع أعماليًا. بوابة دمج؟",
        questionEn:
          "CI green but metric definition is business-disputed. Merge gate?",
        optionsAr: [
          "دمج فورًا لأن آلة خضراء تحسم كل نزاع تعريف أعمال تلقائيًا دائمًا",
          "حذف اختبارات CI حتى لا تعود خضراء وتحرج فريقًا في نزاع تعريف",
          "نشر تعريفين متنازعين معًا وترك كل لوحة تختار ما يعجبها بصريًا",
          "انتظار مراجعة بشرية وحسم تعريف ومالك",
        ],
        optionsEn: [
          "Merge immediately because a green machine settles every business definition dispute",
          "Deleting CI tests so they stop going green and embarrassing definition disputes",
          "Deploying both disputed definitions and letting each dashboard choose visually",
          "Wait for human review and definition/owner resolution",
        ],
        answer: 3,
        explanationAr:
          "آلة تتحقق تنفيذًا وبشر يحكم تعريفًا وقرارًا؛ بوابة مزدوجة.",
        explanationEn:
          "Machines verify execution, humans judge definition and decision; dual gate.",
      },
    ],
  },
];
