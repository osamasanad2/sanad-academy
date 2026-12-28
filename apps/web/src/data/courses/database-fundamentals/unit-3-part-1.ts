import type { CourseLesson } from "@/data/course-types";

export const databaseUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "database-security-access-control",
    titleAr:
      "أمن قواعد البيانات (Database Security): صلاحيات (Privileges) وأمن صفوف (Row-Level Security) وتشفير وتدقيق",
    titleEn:
      "Database security: privileges, row-level security, encryption, and audit",
    summaryAr:
      "حماية بيانات عيادة حساسة بطبقات: مصادقة وأقل امتياز وأدوار، منح وسحب، أمن على مستوى الصف، معاملات مربوطة ضد الحقن، تشفير أثناء النقل والسكون، أسرار خارج الشيفرة، وتدقيق لا يعبث به المهاجم.",
    summaryEn:
      "Protecting sensitive clinic data in layers: authentication, least privilege and roles, grant and revoke, row-level security, bound parameters against injection, encryption in transit and at rest, secrets outside code, and tamper-resistant audit.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html",
    prerequisitesAr: [
      "قيود وعروض ومحفزات تدقيق.",
      "فكرة معاملات مربوطة ضد الحقن.",
    ],
    prerequisitesEn: [
      "Constraints, views, and audit triggers.",
      "Bound parameters against injection.",
    ],
    objectivesAr: [
      "تصميم أدوار بأقل امتياز لعيادة متعددة الوظائف.",
      "منح وسحب صلاحيات جداول وعروض بدقة.",
      "تطبيق أمن صفوف يفصل بيانات كل فرع أو طبيب.",
      "منع حقن SQL بمعاملات مربوطة بلا استثناء.",
      "حماية نقل وسكون وأسرار وتدقيق بطبقات.",
    ],
    objectivesEn: [
      "Design least-privilege roles for a multi-function clinic.",
      "Grant and revoke table and view privileges precisely.",
      "Apply row-level security separating each branch or doctor data.",
      "Prevent SQL injection with bound parameters without exception.",
      "Protect transit, rest, secrets, and audit in layers.",
    ],
    explanationAr: [
      "أقل امتياز (Least Privilege) مبدأ حاكم: حساب تطبيق يحجز ويقرأ مواعيده فقط، وتقارير تقرأ عروضًا مجمعة، وترحيلات مخطط بحساب منفصل مؤقت. اختراق أي طبقة يجد أبوابًا مغلقة لا قاعدة مفتوحة. أدوار (Roles) تجمع صلاحيات وظيفة وتمنح لمستخدمين وخدمات.",
      "أمن مستوى الصف (Row-Level Security) سياسات داخل القاعدة تصفي الصفوف بحسب هوية الجلسة: طبيب يرى مرضاه وفرع يرى مواعيده، حتى لو نسي استعلام التطبيق شرط التصفية. دفاع عميق حقيقي لا تجميل واجهة، ويختبر بحسابين مختلفين دائمًا.",
      "حقن SQL يدمج مدخل مستخدم في نص الاستعلام فيغير معناه؛ معاملات مربوطة (Parameterized Queries) ترسل القيم بيانات منفصلة فلا تصبح شيفرة أبدًا. لا هروب يدوي ولا قوائم سوداء، وفرز أعمدة بقائمة سماح صريحة لأن الأسماء لا تربط كقيم.",
      "تشفير أثناء النقل (TLS) يمنع تنصت الشبكة، وأثناء السكون (Encryption at Rest) يحمي أقراص ونسخًا مسروقة، وأسرار في مدير أسرار لا شيفرة ولا مستودع، وتدقيق (Audit) يسجل وصولًا حساسًا في مكان لا يعدله حساب التطبيق. طبقات مستقلة لا يغني بعضها عن بعض.",
    ],
    explanationEn: [
      "Least privilege is the governing principle: an app account books and reads its appointments only, reports read aggregated views, schema migrations use a separate temporary account. Breaching any layer finds closed doors, not an open database. Roles bundle job privileges granted to users and services.",
      "Row-level security policies inside the database filter rows by session identity: a doctor sees their patients, a branch its appointments, even if an app query forgets the filter condition. Real defense in depth, not interface decoration, always tested with two different accounts.",
      "SQL injection merges user input into query text changing its meaning; parameterized queries send values as separate data so they never become code. No manual escaping or blacklists, and column sorting via explicit allowlist because names cannot bind as values.",
      "Encryption in transit (TLS) prevents network eavesdropping; at rest protects stolen disks and backups; secrets live in a secret manager, not code or repository; audit records sensitive access somewhere the app account cannot modify. Independent layers, none substituting another.",
    ],
    sections: [
      {
        title: {
          ar: "أدوار عيادة بأقل امتياز",
          en: "Clinic roles with least privilege",
        },
        paragraphs: {
          ar: [
            "استقبال يحجز ويقرأ عرض اليوم، طبيب يقرأ مرضاه ويكتب ملاحظاته، محاسب يقرأ فواتير، تقارير عروض مجمعة فقط، ومدير مخطط للترحيلات وحده. لا حساب يومي يملك حذف جداول.",
            "راجع الصلاحيات دوريًا واسحب ما لم يعد لازمًا؛ امتياز متراكم من مشاريع منتهية باب خلفي صامت.",
          ],
          en: [
            "Reception books and reads today's view; doctor reads their patients and writes notes; accountant reads invoices; reports aggregated views only; schema admin for migrations alone. No daily account can drop tables.",
            "Review privileges periodically and revoke what is no longer needed; privilege accumulated from finished projects is a silent back door.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- PostgreSQL shape\nCREATE ROLE reception; CREATE ROLE doctor; CREATE ROLE reports;\nGRANT SELECT, INSERT, UPDATE ON appointments TO reception;\nGRANT SELECT ON reception_today TO reception;\nGRANT SELECT ON monthly_revenue_view TO reports;\nREVOKE ALL ON patients FROM reports;",
          explanation: {
            ar: "أدوار بصلاحيات ضيقة وعروض مجمعة للتقارير.",
            en: "Roles with narrow privileges and aggregated views for reports.",
          },
          expectedOutput: "Each role sees only its job's data.",
        },
        table: {
          title: {
            ar: "قرار: طبقة أمن لأي تهديد؟",
            en: "Decision: security layer for which threat?",
          },
          headers: {
            ar: ["التهديد", "الطبقة", "المبدأ"],
            en: ["Threat", "Layer", "Principle"],
          },
          rows: [
            {
              cellsAr: [
                "حساب مخترق واسع الصلاحية",
                "أقل امتياز وأدوار",
                "أبواب مغلقة أمام المخترق",
              ],
              cellsEn: [
                "Breached over-privileged account",
                "Least privilege and roles",
                "Closed doors before intruder",
              ],
            },
            {
              cellsAr: [
                "استعلام نسي تصفية فرع",
                "أمن صفوف",
                "سياسة قاعدة لا ذاكرة مطور",
              ],
              cellsEn: [
                "Query forgot branch filter",
                "Row-level security",
                "Database policy, not developer memory",
              ],
            },
            {
              cellsAr: [
                "مدخل مستخدم خبيث",
                "معاملات مربوطة",
                "بيانات لا تصبح شيفرة",
              ],
              cellsEn: [
                "Malicious user input",
                "Bound parameters",
                "Data never becomes code",
              ],
            },
            {
              cellsAr: [
                "قرص أو نسخة مسروقة",
                "تشفير سكون ومفاتيح منفصلة",
                "مسروق غير مقروء",
              ],
              cellsEn: [
                "Stolen disk or backup",
                "At-rest encryption, separate keys",
                "Stolen but unreadable",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: حساب تطبيق بصلاحية مالك",
            en: "Warning: app account with owner privileges",
          },
          body: {
            ar: "أشهر خطأ أمني: التطبيق يتصل كمالك قاعدة فيحذف ويعدل كل شيء عند أول حقن أو خطأ؛ حساب ضيق منفصل دائمًا.",
            en: "Commonest security mistake: app connects as database owner, dropping and altering everything at first injection or bug; always a separate narrow account.",
          },
        },
      },
      {
        title: {
          ar: "أمن صفوف يفصل الفروع",
          en: "Row-level security separating branches",
        },
        paragraphs: {
          ar: [
            "سياسة على المواعيد: فرع الجلسة الحالي يساوي فرع الصف. استعلام بلا شرط فرع يعيد فرعك فقط تلقائيًا، واستعلام خبيث بفرع آخر يعيد صفرًا. اختبر بحسابي فرعين وبحساب بلا فرع.",
            "مالك الجدول قد يتجاوز السياسات في بعض المحركات؛ حسابات التطبيق لا تملك الجداول أصلًا، وفعّل فرض السياسات على المالك حيث يدعم المحرك.",
          ],
          en: [
            "Policy on appointments: current session branch equals row branch. A query without branch condition returns only your branch automatically; a malicious other-branch query returns zero. Test with two branch accounts and a branchless account.",
            "Table owner may bypass policies in some engines; app accounts must not own tables at all, and force policies on owner where the engine supports it.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- PostgreSQL shape\nALTER TABLE appointments ENABLE ROW LEVEL SECURITY;\nCREATE POLICY branch_isolation ON appointments\n  USING (branch_id = current_setting('app.branch_id')::int);",
          explanation: {
            ar: "سياسة فرع تصفي كل استعلام تلقائيًا.",
            en: "Branch policy filtering every query automatically.",
          },
          expectedOutput: "Other branches' rows are invisible.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الأمن بحسابين",
            en: "Tip: test security with two accounts",
          },
          body: {
            ar: "كل سياسة صلاحية تختبر بمن يجب أن يرى ومن يجب ألا يرى، لا بقراءة السياسة فقط.",
            en: "Every access policy is tested by who must see and who must not, not by reading the policy alone.",
          },
        },
      },
      {
        title: {
          ar: "حقن وأسرار وتدقيق",
          en: "Injection, secrets, and audit",
        },
        paragraphs: {
          ar: [
            "كل مدخل خارجي معامل مربوط في بحث وتصفية وتحديث، وأسماء أعمدة فرز من قائمة سماح ثابتة في الشيفرة. كلمات مرور قاعدة في مدير أسرار تدور دوريًا ولا تظهر في مستودع أو سجل.",
            "تدقيق وصول لملاحظات طبية وتصدير جماعي ينذر عند شذوذ: حساب تقارير يصدر مليون صف فجرًا حدث أمني لا تقرير عادي.",
          ],
          en: [
            "Every external input is a bound parameter in search, filter, and update; sort column names come from a fixed code allowlist. Database passwords live in a secret manager, rotate periodically, and never appear in repository or logs.",
            "Auditing clinical-note access and bulk export alarms on anomaly: a reports account exporting a million rows at dawn is a security event, not a normal report.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            '-- Safe shape in any language: value bound separately\nSELECT id, full_name FROM patients WHERE email = $1;\n-- Dangerous shape (never):\n-- "SELECT ... WHERE email = \'" + user_input + "\'"',
          explanation: {
            ar: "معامل مربوط يفصل البيانات عن شيفرة الاستعلام.",
            en: "Bound parameter separating data from query code.",
          },
          expectedOutput: "Injection text stays inert data.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: سر في مستودع شيفرة",
            en: "Warning: secret in code repository",
          },
          body: {
            ar: "كلمة مرور ملتزمة في Git تبقى في التاريخ حتى بعد حذفها؛ دوّرها فورًا وانقلها لمدير أسرار.",
            en: "A password committed to Git remains in history after deletion; rotate immediately and move to a secret manager.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: تطبيق يتصل كمالك أو مدير",
          en: "Mistake: app connects as owner or admin",
        },
        body: {
          ar: "أول حقن أو خطأ يملك القاعدة كلها؛ حساب ضيق بأقل امتياز دائمًا.",
          en: "First injection or bug owns the whole database; narrow least-privilege account always.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تصفية فرع في التطبيق فقط",
          en: "Mistake: branch filtering in app only",
        },
        body: {
          ar: "استعلام منسي واحد يسرب فرعًا آخر؛ أمن صفوف في القاعدة دفاع عميق.",
          en: "One forgotten query leaks another branch; row-level security is defense in depth.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: دمج مدخل في نص استعلام",
          en: "Mistake: merging input into query text",
        },
        body: {
          ar: "حقن كلاسيكي مهما بدا المدخل بريئًا؛ معاملات مربوطة بلا استثناء.",
          en: "Classic injection however innocent input looks; bound parameters without exception.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم أدوار مستشفى",
          en: "Exercise: design hospital roles",
        },
        prompt: {
          ar: "صمم أدوار: استقبال وطبيب ومحاسب وتقارير وترحيلات، بصلاحيات جداول وعروض لكل دور وما يحرم منه صراحة.",
          en: "Design roles: reception, doctor, accountant, reports, migrations, with table/view privileges per role and explicit denials.",
        },
        requirements: {
          ar: ["لا دور يومي بصلاحية حذف جدول."],
          en: ["No daily role with table-drop privilege."],
        },
        hint: {
          ar: "ابدأ بما يحتاجه العمل لا بما يسهل المنح.",
          en: "Start from job need, not granting convenience.",
        },
        solution: {
          language: "text",
          code: "reception: SELECT/INSERT/UPDATE appointments, SELECT reception_today; no notes.\ndoctor: SELECT own patients (RLS), INSERT notes; no invoices.\naccountant: SELECT invoices/lines; no clinical notes.\nreports: SELECT aggregated views only. migrations: DDL, temporary, audited.",
          explanation: {
            ar: "كل دور يرى عمله فقط ويحرم صراحة من غيره.",
            en: "Each role sees only its work, explicitly denied the rest.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبر سياسة فرع",
          en: "Exercise: test a branch policy",
        },
        prompt: {
          ar: "اكتب خطة اختبار أمن صفوف فروع: حسابا فرعين وحساب بلا فرع واستعلام خبيث ومحاولة إدخال لفرع آخر.",
          en: "Write a branch row-security test plan: two branch accounts, branchless account, malicious query, and insert attempt into another branch.",
        },
        requirements: {
          ar: ["اختبار قراءة وكتابة معًا."],
          en: ["Test read and write together."],
        },
        hint: {
          ar: "السياسة يجب أن تحرس الإدخال أيضًا لا القراءة فقط.",
          en: "Policy must guard inserts too, not only reads.",
        },
        solution: {
          language: "text",
          code: "Branch A session: sees only A rows; query branch B returns 0.\nBranch B session: mirror. No-branch session: sees 0 / error.\nInsert row with branch_id=B from A session: rejected by WITH CHECK.",
          explanation: {
            ar: "قراءة وكتابة وغياب هوية كلها مختبرة.",
            en: "Read, write, and missing identity all tested.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أقل امتياز وأدوار ضيقة أساس كل أمن قاعدة.",
      "أمن صفوف دفاع عميق ضد نسيان تصفية تطبيق.",
      "معاملات مربوطة بلا استثناء ضد الحقن.",
      "تشفير نقل وسكون وأسرار خارج الشيفرة طبقات مستقلة.",
      "تدقيق وصول حساس وإنذار شذوذ يكملان الصورة.",
    ],
    takeawaysEn: [
      "Least privilege and narrow roles underlie all database security.",
      "Row-level security is defense in depth against forgotten app filters.",
      "Bound parameters without exception against injection.",
      "Transit and rest encryption and secrets outside code are independent layers.",
      "Sensitive-access audit and anomaly alarm complete the picture.",
    ],
    glossary: [
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز: صلاحيات بقدر العمل فقط.",
          en: "Privileges only as much as the job needs.",
        },
      },
      {
        term: "Row-level security",
        definition: {
          ar: "أمن صفوف: سياسات تصفي بحسب هوية جلسة.",
          en: "Policies filtering by session identity.",
        },
      },
      {
        term: "Parameterized query",
        definition: {
          ar: "استعلام معاملات مربوطة تفصل بيانات عن شيفرة.",
          en: "Query separating data from code via parameters.",
        },
      },
      {
        term: "Encryption at rest",
        definition: {
          ar: "تشفير سكون يحمي أقراصًا ونسخًا مسروقة.",
          en: "Protects stolen disks and backups.",
        },
      },
      {
        term: "Audit log",
        definition: {
          ar: "سجل تدقيق وصول وتغيير حساس.",
          en: "Record of sensitive access and change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: safe query shape\nCREATE TABLE patients (\n  id INTEGER PRIMARY KEY, full_name TEXT NOT NULL, email TEXT NOT NULL UNIQUE);\nINSERT INTO patients VALUES (1,'Lina Haddad','lina@example.com');\n-- Application binds the email value separately; it never becomes SQL code:\nSELECT id, full_name FROM patients WHERE email = 'lina@example.com';",
    quiz: [
      {
        questionAr: "تطبيق يتصل كمالك قاعدة. الخطر الجوهري؟",
        questionEn: "App connects as database owner. Core danger?",
        optionsAr: [
          "بطء فقط",
          "لا خطر",
          "أول حقن أو خطأ يملك حذف وتعديل كل شيء",
          "نسخ أكبر",
        ],
        optionsEn: [
          "Slowness only",
          "No danger",
          "First injection or bug can drop and alter everything",
          "Larger backups",
        ],
        answer: 2,
        explanationAr: "أقل امتياز يغلق الأبواب أمام مخترق أو خطأ.",
        explanationEn: "Least privilege closes doors before intruder or bug.",
      },
      {
        questionAr: "استعلام نسي شرط فرع فسرّب بيانات فرع آخر. الدفاع العميق؟",
        questionEn:
          "Query forgot branch condition leaking another branch. Defense in depth?",
        optionsAr: [
          "تذكير مطورين فقط",
          "إخفاء زر واجهة",
          "فهرس فرع",
          "أمن صفوف بسياسة قاعدة بحسب جلسة",
        ],
        optionsEn: [
          "Remind developers only",
          "Hide UI button",
          "Branch index",
          "Row-level security policy by session",
        ],
        answer: 3,
        explanationAr: "سياسة القاعدة تصفي حتى لو نسي التطبيق.",
        explanationEn: "Database policy filters even if the app forgets.",
      },
      {
        questionAr: "مدخل مستخدم دُمج نصيًا في استعلام بحث. الثغرة والعلاج؟",
        questionEn:
          "User input merged textually into search query. Flaw and cure?",
        optionsAr: [
          "حقن SQL؛ معاملات مربوطة بلا استثناء",
          "بطء؛ فهرس",
          "تكرار؛ تطبيع",
          "لا ثغرة",
        ],
        optionsEn: [
          "SQL injection; bound parameters without exception",
          "Slowness; index",
          "Duplication; normalization",
          "No flaw",
        ],
        answer: 0,
        explanationAr: "البيانات المنفصلة لا تصبح شيفرة أبدًا.",
        explanationEn: "Separated data never becomes code.",
      },
      {
        questionAr: "قرص نسخة احتياطية سُرق. الطبقة الحاسمة؟",
        questionEn: "Backup disk stolen. Decisive layer?",
        optionsAr: [
          "تشفير نقل فقط",
          "تشفير سكون بمفاتيح منفصلة عن النسخة",
          "أدوار ضيقة فقط",
          "تدقيق فقط",
        ],
        optionsEn: [
          "Transit encryption only",
          "At-rest encryption with keys separate from backup",
          "Narrow roles only",
          "Audit only",
        ],
        answer: 1,
        explanationAr: "مسروق مشفر بمفتاح غير مسروق غير مقروء.",
        explanationEn: "Stolen encrypted data with unstolen key is unreadable.",
      },
    ],
  },
  {
    slug: "distributed-databases-replication-sharding-cap",
    titleAr:
      "قواعد البيانات الموزعة (Distributed Databases): نسخ متماثل (Replication) وتجزئة (Sharding) ونظرية CAP واتساق (Consistency)",
    titleEn:
      "Distributed databases: replication, sharding, CAP, and consistency",
    summaryAr:
      "حين لا تكفي آلة واحدة: نسخ للقراءة والتوافر، تجزئة للكتابة والحجم، تقسيم شبكي يفرض اختيار CAP، اتساق قوي ونهائي ونصاب قراءة وكتابة، وكلفة موزعة لا تدفع إلا بحاجة مثبتة.",
    summaryEn:
      "When one machine is not enough: replication for reads and availability, sharding for writes and volume, network partitions forcing CAP choices, strong and eventual consistency, read/write quorums, and distributed cost paid only on proven need.",
    duration: "70 دقيقة",
    source: "https://www.postgresql.org/docs/current/high-availability.html",
    prerequisitesAr: ["معاملات وعزل واسترجاع على آلة واحدة."],
    prerequisitesEn: ["Transactions, isolation, and recovery on one machine."],
    objectivesAr: [
      "مقارنة نسخ قائد-تابع ومتعدد القادة ومقايضاتهما.",
      "تصميم مفتاح تجزئة متوازن بلا نقاط ساخنة.",
      "شرح CAP عند تقسيم شبكي واختيار اتساق أو توافر.",
      "حساب نصاب قراءة وكتابة لاتساق قوي.",
      "تقرير متى لا توزع أصلًا.",
    ],
    objectivesEn: [
      "Compare leader-follower and multi-leader replication trade-offs.",
      "Design a balanced shard key without hot spots.",
      "Explain CAP under partition and consistency versus availability choice.",
      "Compute read/write quorums for strong consistency.",
      "Decide when not to distribute at all.",
    ],
    explanationAr: [
      "النسخ المتماثل (Replication) نسخ البيانات لآلات عدة: قائد (Leader) يكتب وتابعون (Followers) يقرأون وينوبون عند عطل، بثمن تأخر نسخ (Replication Lag) قد يقرأ قديمًا لحظات. متعدد القادة يكتب في أماكن عدة بثمن تعارضات تحتاج حسمًا.",
      "التجزئة (Sharding) تقسيم البيانات بمفتاح على آلات: مرضى بحسب فرع أو تجزئة معرف. مفتاح سيئ يصنع نقطة ساخنة (Hot Spot) فرع ضخم يخنق آلة وبقية خاملة، واستعلام عبر أجزاء يصبح تجميعًا موزعًا مكلفًا.",
      "نظرية CAP: عند تقسيم شبكي (Partition) لا تستطيع ضمان اتساق قوي (Consistency) وتوافر كامل (Availability) معًا؛ اختر رفض كتابة لحفظ الاتساق أو قبولها باتساق نهائي (Eventual Consistency) يتصالح لاحقًا. بلا تقسيم تستطيع الاثنين غالبًا؛ التقسيم هو لحظة الحقيقة.",
      "النصاب (Quorum): نسخ N، كتابة تنجح عند W وقراءة عند R، وإن كان R+W أكبر من N تقاطعتا حتمًا في نسخة حديثة فاتساق قوي. توزيع كلفة تعقيد هائلة: لا توزع لأن الرسم جميل، بل لأن آلة واحدة مثبتة العجز قياسًا.",
    ],
    explanationEn: [
      "Replication copies data to several machines: a leader writes, followers read and take over on failure, at the price of replication lag possibly reading stale data briefly. Multi-leader writes in several places at the price of conflicts needing resolution.",
      "Sharding partitions data by key across machines: patients by branch or ID hash. A bad key creates a hot spot—a huge branch choking one machine while others idle—and cross-shard queries become expensive distributed aggregation.",
      "CAP theorem: under a network partition you cannot guarantee both strong consistency and full availability; choose rejecting writes to preserve consistency or accepting them with eventual consistency reconciling later. Without partition you can usually have both; partition is the moment of truth.",
      "Quorum: N replicas, write succeeds at W, read at R; if R+W exceeds N they necessarily intersect at a fresh replica, giving strong consistency. Distribution is huge complexity cost: do not distribute because the diagram is pretty, but because one machine is measurably insufficient.",
    ],
    sections: [
      {
        title: {
          ar: "قائد وتابعون لعيادة فروع",
          en: "Leader and followers for a branch clinic",
        },
        paragraphs: {
          ar: [
            "قائد يكتب الحجوزات وتابعون يقرأون تقارير وينوبون عند عطل القائد. قراءة «حجزي الذي أتممته للتو» من تابع متأخر قد لا تراه، فوجّه قراءة ما بعد كتابة للقائد أو انتظر تأكيد نسخ.",
            "ترقية تابع لقائد عند عطل تحتاج منع قائدين معًا (Split-Brain) بانتخاب ونصاب، وإلا كتب كلٌّ تاريخًا مختلفًا يتصادم لاحقًا.",
          ],
          en: [
            "A leader writes bookings; followers read reports and take over on leader failure. Reading 'the booking I just made' from a lagging follower may miss it, so route read-after-write to the leader or await replication confirmation.",
            "Promoting a follower on failure must prevent two leaders at once (split-brain) via election and quorum, else each writes a different history colliding later.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Writes -> Leader -> WAL stream -> Follower A (reports)\n                              -> Follower B (standby, failover)\nRead-after-write -> Leader (or wait for follower catch-up)",
          explanation: {
            ar: "قائد للكتابة وتابعون للقراءة والنيابة.",
            en: "Leader for writes, followers for reads and takeover.",
          },
          expectedOutput: "Lag-aware routing prevents stale reads.",
        },
        table: {
          title: {
            ar: "قرار: توزيع لأي حاجة؟",
            en: "Decision: distribution for which need?",
          },
          headers: {
            ar: ["الحاجة", "الآلية", "الثمن"],
            en: ["Need", "Mechanism", "Price"],
          },
          rows: [
            {
              cellsAr: [
                "قراءة كثيفة وتوافر",
                "نسخ قائد-تابع",
                "تأخر نسخ وقراءة قديمة",
              ],
              cellsEn: [
                "Heavy reads and availability",
                "Leader-follower replication",
                "Lag and stale reads",
              ],
            },
            {
              cellsAr: [
                "كتابة وحجم فوق آلة",
                "تجزئة بمفتاح متوازن",
                "استعلامات عبر أجزاء معقدة",
              ],
              cellsEn: [
                "Writes and volume beyond one machine",
                "Sharding by balanced key",
                "Complex cross-shard queries",
              ],
            },
            {
              cellsAr: [
                "فروع قارات تكتب محليًا",
                "متعدد قادة باتساق نهائي",
                "تعارضات وحسمها",
              ],
              cellsEn: [
                "Continental branches writing locally",
                "Multi-leader eventual",
                "Conflicts and resolution",
              ],
            },
            {
              cellsAr: [
                "آلة واحدة تكفي قياسًا",
                "لا توزيع",
                "بساطة واتساق قوي مجانًا",
              ],
              cellsEn: [
                "One machine measurably suffices",
                "No distribution",
                "Simplicity and strong consistency free",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: توزيع قبل الحاجة",
            en: "Warning: distributing before need",
          },
          body: {
            ar: "تعقيد موزع يلتهم فريقًا صغيرًا؛ آلة واحدة قوية ونسخ احتياطي جيد يخدمان أغلب المنتجات سنوات.",
            en: "Distributed complexity devours a small team; one strong machine and good backup serve most products for years.",
          },
        },
      },
      {
        title: {
          ar: "مفتاح تجزئة بلا نقطة ساخنة",
          en: "Shard key without hot spots",
        },
        paragraphs: {
          ar: [
            "تجزئة بحسب فرع تجعل فرع العاصمة الضخم نقطة ساخنة، وبحسب تاريخ تجعل اليوم الحالي ساخنًا دائمًا. تجزئة معرف مريض توزع بانتظام لكن استعلام فرع يزور كل الأجزاء.",
            "مفتاح التجزئة قرار يصعب عكسه؛ اختره من أنماط استعلام وكتابة مقاسة وتوزيع بيانات حقيقي لا متخيل.",
          ],
          en: [
            "Sharding by branch makes the huge capital branch a hot spot; by date makes today always hot. Hashing patient ID distributes evenly but a branch query visits every shard.",
            "Shard key is a hard-to-reverse decision; choose it from measured query and write patterns and real data distribution, not imagined.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import hashlib\ndef shard_of(patient_id, shard_count=8):\n    digest = hashlib.sha256(str(patient_id).encode()).digest()\n    return int.from_bytes(digest[:4], 'big') % shard_count\nprint([shard_of(i) for i in (1, 2, 3, 100, 999)])",
          explanation: {
            ar: "تجزئة معرف توزع المرضى بانتظام على الأجزاء.",
            en: "ID hashing distributing patients evenly across shards.",
          },
          expectedOutput: "Even spread, no branch hot spot.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قس التوزيع قبل اختيار المفتاح",
            en: "Tip: measure distribution before choosing key",
          },
          body: {
            ar: "رسم توزيع بيانات حقيقي يكشف نقاطًا ساخنة لا تراها التخمينات.",
            en: "A real data-distribution plot reveals hot spots guesses miss.",
          },
        },
      },
      {
        title: {
          ar: "CAP ونصاب بلا شعارات",
          en: "CAP and quorum without slogans",
        },
        paragraphs: {
          ar: [
            "تقسيم شبكي بين فرعين: حجز وقت طبيب مشترك إما يرفض أحد الفرعين حفظًا لاتساق أو يقبلان معًا ويتصالحان بإلغاء لاحق مؤلم. طبيعة العمل تقرر: مال وحجز صارم اتساق، وسلة تسوق وتفضيلات توافر.",
            "نصاب N=3 وW=2 وR=2 يتقاطع حتمًا في حديث، ويتحمل عطل نسخة واحدة قراءة وكتابة. أرقام صغيرة بحساب واضح خير من شعارات اتساق غامضة.",
          ],
          en: [
            "Network partition between branches: booking a shared doctor slot either one branch rejects preserving consistency or both accept reconciling later with painful cancellation. Business nature decides: money and strict booking consistency; carts and preferences availability.",
            "Quorum N=3, W=2, R=2 necessarily intersects at a fresh copy and tolerates one replica failure for reads and writes. Small numbers with clear arithmetic beat vague consistency slogans.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "N=3 replicas, W=2 write quorum, R=2 read quorum\nR + W = 4 > N = 3  => read and write sets always intersect\n=> at least one read replica holds the latest committed write.",
          explanation: {
            ar: "حساب نصاب يضمن تقاطع قراءة وكتابة حديثة.",
            en: "Quorum arithmetic guaranteeing fresh read-write intersection.",
          },
          expectedOutput: "Strong consistency with one failure tolerated.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اتساق نهائي ليس فوضى",
            en: "Note: eventual consistency is not chaos",
          },
          body: {
            ar: "يعني تقاربًا مضمونًا عند توقف الكتابة وقواعد حسم تعارض معلنة، لا اختلافًا أبديًا صامتًا.",
            en: "It means guaranteed convergence when writes stop with declared conflict rules, not silent eternal divergence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة ما بعد كتابة من تابع متأخر",
          en: "Mistake: read-after-write from lagging follower",
        },
        body: {
          ar: "مستخدم لا يرى حجزه فيعيد الحجز؛ وجّه للقائد أو انتظر لحاق التابع.",
          en: "User cannot see booking and rebooks; route to leader or await follower catch-up.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح تجزئة يصنع نقطة ساخنة",
          en: "Mistake: shard key creating hot spot",
        },
        body: {
          ar: "فرع ضخم أو تاريخ اليوم يخنق آلة؛ قس التوزيع واختر مفتاحًا متوازنًا.",
          en: "Huge branch or today's date chokes a machine; measure distribution, choose balanced key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توزيع بلا حاجة مقاسة",
          en: "Mistake: distribution without measured need",
        },
        body: {
          ar: "تعقيد CAP وتعقيد تشغيل مقابل رسم جميل؛ آلة واحدة أولًا حتى تثبت عجزها.",
          en: "CAP and operational complexity for a pretty diagram; one machine first until proven insufficient.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب نصابًا",
          en: "Exercise: compute a quorum",
        },
        prompt: {
          ar: "نسخ N=5 تريد تحمل عطل نسختين قراءة وكتابة باتساق قوي. اختر W وR وحقق الشرط وعلل.",
          en: "N=5 replicas, tolerate two failures for reads and writes with strong consistency. Choose W and R, verify condition, justify.",
        },
        requirements: {
          ar: ["إظهار R+W أكبر من N."],
          en: ["Show R+W greater than N."],
        },
        hint: {
          ar: "تحمل عطلين يعني نصاب ثلاثة.",
          en: "Tolerating two failures means quorum of three.",
        },
        solution: {
          language: "text",
          code: "W=3, R=3: R+W=6 > N=5 => intersection guaranteed.\nAny 3 of 5 available suffice for read and write,\nso two failures tolerated with strong consistency.",
          explanation: {
            ar: "نصاب أغلبية يتحمل أقلية عاطلة.",
            en: "Majority quorum tolerates minority failure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر CAP لسيناريوهين",
          en: "Exercise: choose CAP for two scenarios",
        },
        prompt: {
          ar: "تقسيم شبكي: (أ) حجز غرفة عمليات واحدة، (ب) إعجاب منشورات عيادة توعوية. اختر اتساقًا أو توافرًا لكل وعلل بكلفة خطأ.",
          en: "Network partition: (a) booking one operating room, (b) liking clinic awareness posts. Choose consistency or availability per case justifying by error cost.",
        },
        requirements: {
          ar: ["كلفة تعارض لاحق في كل حالة."],
          en: ["Later conflict cost in each case."],
        },
        hint: {
          ar: "غرفة واحدة لا تتضاعف؛ إعجاب يتقارب.",
          en: "One room cannot duplicate; likes converge.",
        },
        solution: {
          language: "text",
          code: "a) Consistency: reject one side; double-booked operating room is dangerous.\nb) Availability: accept likes both sides, merge counts later; error cost trivial.",
          explanation: {
            ar: "كلفة الخطأ تقرر جانب CAP.",
            en: "Error cost decides the CAP side.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نسخ للقراءة والتوافر بثمن تأخر وقراءة قديمة محتملة.",
      "تجزئة للكتابة والحجم بمفتاح متوازن بلا نقاط ساخنة.",
      "تقسيم شبكي يفرض اتساقًا أو توافرًا لا كليهما بقوة.",
      "نصاب R+W أكبر من N يضمن تقاطعًا حديثًا.",
      "لا توزيع إلا بحاجة مقاسة تثبت عجز آلة واحدة.",
    ],
    takeawaysEn: [
      "Replication for reads and availability at lag and possible stale-read cost.",
      "Sharding for writes and volume with balanced key, no hot spots.",
      "Partition forces consistency or availability, not both strongly.",
      "Quorum R+W greater than N guarantees fresh intersection.",
      "No distribution without measured need proving one machine insufficient.",
    ],
    glossary: [
      {
        term: "Replication",
        definition: {
          ar: "نسخ متماثل لبيانات على آلات عدة.",
          en: "Copying data across several machines.",
        },
      },
      {
        term: "Sharding",
        definition: {
          ar: "تجزئة بيانات بمفتاح على آلات.",
          en: "Partitioning data by key across machines.",
        },
      },
      {
        term: "CAP theorem",
        definition: {
          ar: "عند تقسيم: اتساق قوي أو توافر كامل.",
          en: "Under partition: strong consistency or full availability.",
        },
      },
      {
        term: "Eventual consistency",
        definition: {
          ar: "اتساق نهائي يتقارب عند توقف كتابة.",
          en: "Converges when writes stop.",
        },
      },
      {
        term: "Quorum",
        definition: {
          ar: "نصاب قراءة وكتابة يتقاطع في حديث.",
          en: "Read/write quorum intersecting at fresh copy.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: shard key idea\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, branch_id INTEGER NOT NULL,\n  starts_at TEXT NOT NULL, status TEXT NOT NULL);\nCREATE INDEX idx_appt_branch_time ON appointments (branch_id, starts_at);\nINSERT INTO appointments VALUES (501,1,7,1,'2027-01-10 09:00','confirmed');\nSELECT branch_id, COUNT(*) FROM appointments GROUP BY branch_id;",
    quiz: [
      {
        questionAr: "مستخدم لا يرى حجزه فور إتمامه من تابع. السبب والعلاج؟",
        questionEn:
          "User cannot see booking immediately from follower. Cause and cure?",
        optionsAr: [
          "قيد فريد",
          "تطبيع ناقص",
          "فهرس مفقود حتمًا",
          "تأخر نسخ؛ قراءة ما بعد كتابة من قائد أو انتظار لحاق",
        ],
        optionsEn: [
          "Unique constraint",
          "Incomplete normalization",
          "Certainly missing index",
          "Replication lag; read-after-write from leader or await catch-up",
        ],
        answer: 3,
        explanationAr: "التابع لم يصله السجل بعد لحظة القراءة.",
        explanationEn: "Follower had not received the log yet at read moment.",
      },
      {
        questionAr: "تجزئة بحسب تاريخ تجعل جزء اليوم يخنق دائمًا. المشكلة؟",
        questionEn:
          "Sharding by date makes today's shard always choke. Problem?",
        optionsAr: [
          "نقطة ساخنة من مفتاح غير متوازن",
          "اتساق نهائي",
          "جمود",
          "انتفاخ",
        ],
        optionsEn: [
          "Hot spot from unbalanced key",
          "Eventual consistency",
          "Deadlock",
          "Bloat",
        ],
        answer: 0,
        explanationAr: "كل كتابة اليوم تذهب لآلة واحدة.",
        explanationEn: "All today's writes go to one machine.",
      },
      {
        questionAr: "N=3 وW=2 وR=2 اتساق قوي لأن؟",
        questionEn: "N=3, W=2, R=2 is strongly consistent because?",
        optionsAr: [
          "ثلاث نسخ دائمًا قوية",
          "R+W أكبر من N فيتقاطعان في نسخة حديثة حتمًا",
          "لا تقسيم ممكن",
          "قراءة أسرع",
        ],
        optionsEn: [
          "Three replicas are always strong",
          "R+W exceeds N so they necessarily intersect at a fresh replica",
          "Partition impossible",
          "Reads are faster",
        ],
        answer: 1,
        explanationAr: "تقاطع مجموعتين أغلبيتين مضمون حسابيًا.",
        explanationEn:
          "Intersection of two majority sets is arithmetically guaranteed.",
      },
      {
        questionAr: "تقسيم شبكي وحجز غرفة عمليات واحدة. اختيار CAP؟",
        questionEn: "Partition and booking one operating room. CAP choice?",
        optionsAr: [
          "توافر: قبول الطرفين دائمًا",
          "لا اختيار لازم",
          "اتساق: رفض طرف حفظًا من حجز مزدوج خطير",
          "تجزئة أسرع",
        ],
        optionsEn: [
          "Availability: always accept both",
          "No choice needed",
          "Consistency: reject one side preventing dangerous double booking",
          "Faster sharding",
        ],
        answer: 2,
        explanationAr: "كلفة تعارض لاحق هنا سلامة لا إزعاج.",
        explanationEn: "Later conflict cost here is safety, not inconvenience.",
      },
    ],
  },
  {
    slug: "nosql-data-modeling-patterns",
    titleAr:
      "نمذجة NoSQL (NoSQL Data Modeling): تصميم بحسب الاستعلام (Query-Driven Design) وتضمين وإشارة",
    titleEn:
      "NoSQL data modeling: query-driven design, embedding, and referencing",
    summaryAr:
      "نمذجة مستندية ومفتاح-قيمة ورسمية تبدأ من أسئلة التطبيق لا من كيانات مجردة: تضمين ما يقرأ معًا، إشارة لما يتشارك ويتحدث، تكرار محسوب بخطة اتساق، وحدود حجم وثيقة ونمو غير محدود.",
    summaryEn:
      "Document, key-value, and graph modeling starting from application questions, not abstract entities: embed what is read together, reference what is shared and updated, calculated duplication with a consistency plan, and document size and unbounded-growth limits.",
    duration: "65 دقيقة",
    source: "https://www.mongodb.com/docs/manual/data-modeling/",
    prerequisitesAr: ["خريطة نماذج البيانات وتطبيع علائقي."],
    prerequisitesEn: ["Data-model map and relational normalization."],
    objectivesAr: [
      "بدء نمذجة NoSQL من قائمة استعلامات التطبيق.",
      "قرار تضمين أو إشارة بحجم ونمو وتحديث مشترك.",
      "تصميم مفتاح وصول لاستعلامات مفتاح-قيمة.",
      "نمذجة علاقات رسمية لأسئلة مسارات.",
      "توثيق تكرار محسوب وخطة اتساقه.",
    ],
    objectivesEn: [
      "Start NoSQL modeling from the application's query list.",
      "Decide embed or reference by size, growth, and shared update.",
      "Design access keys for key-value queries.",
      "Model graph relations for path questions.",
      "Document calculated duplication and its consistency plan.",
    ],
    explanationAr: [
      "نمذجة NoSQL بحسب الاستعلام (Query-Driven Design): اكتب أسئلة التطبيق وتكرارها وحداثتها أولًا، ثم صمم وثائق ومفاتيح تجيبها بوصول واحد غالبًا. عكس علائقي يبدأ كيانات مطبعة ثم يربط بحرية؛ هنا الحرية أضيق والسرعة للأسئلة المعروفة أعلى.",
      "تضمين (Embedding) ما يقرأ معًا ويملكه أب واحد ولا ينمو بلا حد: بنود وصفة داخلها. إشارة (Referencing) لما يتشاركه كثيرون ويتحدث مستقلًا: طبيب في مواعيد كثيرة. وثيقة تنمو بلا حد كمواعيد مريض داخل وثيقته قنبلة حجم وتحديث.",
      "مفتاح-قيمة يصمم مفتاح وصول مركبًا بحسب سؤال: جلسة برقمها، ومواعيد طبيب بيوم بمفتاح طبيب وتاريخ. سؤال جديد بلا مفتاحه مسح مؤلم أو فهرس ثانوي أو نسخة بيانات بشكل آخر، وكلها كلفة معلنة.",
      "رسمي يجعل علاقة مواطنًا أول بخصائصها: إحالة طبيب لطبيب بتاريخ وسبب، ومسار إحالة عبر وسطاء سؤال طبيعي. تكرار محسوب كاسم مريض في وثيقة موعد مقبول بخطة تحديث أو قبول قدم محدود موثق.",
    ],
    explanationEn: [
      "NoSQL query-driven design: write application questions, frequency, and freshness first, then design documents and keys answering them in usually one access. Inverse of relational starting from normalized entities joining freely; here freedom is narrower, speed for known questions higher.",
      "Embed what is read together, owned by one parent, and bounded in growth: prescription items inside it. Reference what many share and updates independently: a doctor in many appointments. An unboundedly growing document like patient appointments inside the patient is a size and update bomb.",
      "Key-value designs composite access keys by question: session by ID, doctor appointments by day via doctor-date key. A new question without its key means painful scan, secondary index, or another data copy—all declared costs.",
      "Graph makes relationships first-class with properties: doctor referral to doctor with date and reason; referral path via intermediaries is a natural question. Calculated duplication like patient name in appointment document is acceptable with an update plan or documented bounded staleness.",
    ],
    sections: [
      {
        title: {
          ar: "وثيقة موعد: تضمين وإشارة معًا",
          en: "Appointment document: embedding and referencing together",
        },
        paragraphs: {
          ar: [
            "موعد يضم بنود خدمة صغيرة محدودة، ويشير لمريض وطبيب بمعرفين مع اسمين مكررين لعرض سريع وقدم مقبول. كل قرار موثق بسبب قراءة أو تحديث.",
            "تغيير اسم طبيب يحدث وثائق مواعيده المستقبلية فقط أو يقبل اسمًا قديمًا في ماضية تاريخية؛ خطة اتساق مكتوبة لا أمل صامت.",
          ],
          en: [
            "An appointment embeds small bounded service items and references patient and doctor by IDs with duplicated names for fast display and accepted staleness. Every decision documented by read or update reason.",
            "Renaming a doctor updates future appointment documents only, or accepts old name in historical past ones; a written consistency plan, not silent hope.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "_id": 501, "patient_id": 1, "patient_name": "Lina Haddad",\n  "doctor_id": 7, "doctor_name": "Dr. Sara Nabil",\n  "starts_at": "2027-01-10T09:00", "status": "confirmed",\n  "services": [{"name": "ECG", "price": 40}, {"name": "Consult", "price": 60}]\n}',
          explanation: {
            ar: "بنود مضمنة محدودة وأسماء مكررة محسوبة وإشارات هوية.",
            en: "Bounded embedded items, calculated duplicated names, identity references.",
          },
          expectedOutput: "One fetch renders the appointment.",
        },
        table: {
          title: {
            ar: "قرار: تضمين أم إشارة؟",
            en: "Decision: embed or reference?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Case", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "بنود وصفة محدودة تقرأ معها",
                "تضمين",
                "ملكية واحدة ونمو محدود",
              ],
              cellsEn: [
                "Bounded prescription items read with it",
                "Embed",
                "Single owner, bounded growth",
              ],
            },
            {
              cellsAr: [
                "طبيب في مواعيد كثيرة يتحدث",
                "إشارة",
                "مشترك ومستقل التحديث",
              ],
              cellsEn: [
                "Doctor in many appointments, updates",
                "Reference",
                "Shared, independently updated",
              ],
            },
            {
              cellsAr: [
                "مواعيد مريض عبر سنوات",
                "إشارة منفصلة",
                "نمو غير محدود",
              ],
              cellsEn: [
                "Patient appointments over years",
                "Separate reference",
                "Unbounded growth",
              ],
            },
            {
              cellsAr: [
                "اسم عرض سريع قدمه مقبول",
                "تكرار محسوب",
                "قراءة واحدة بخطة اتساق",
              ],
              cellsEn: [
                "Fast display name, staleness accepted",
                "Calculated duplication",
                "One read with consistency plan",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وثيقة تنمو بلا حد",
            en: "Warning: unboundedly growing document",
          },
          body: {
            ar: "مصفوفة مواعيد أو تعليقات داخل وثيقة أب تكبر حتى حد حجم وتخنق تحديثًا؛ افصلها مرجعيًا مبكرًا.",
            en: "An appointments or comments array inside a parent document grows to size limits choking updates; separate by reference early.",
          },
        },
      },
      {
        title: {
          ar: "مفاتيح وصول لأسئلة معروفة",
          en: "Access keys for known questions",
        },
        paragraphs: {
          ar: [
            "قائمة أسئلة: مواعيد طبيب بيوم، جلسة برقمها، قائمة انتظار تخصص. مفاتيح مركبة مصممة لكل سؤال تجيب بوصول مباشر، وسؤال إداري جديد قد يحتاج فهرسًا ثانويًا أو تصديرًا تحليليًا لا مسح إنتاج.",
            "تصميم بحسب استعلام يضحي بمرونة أسئلة مستقبلية مجهولة؛ وثق الأسئلة المدعومة وكلفة إضافة سؤال جديد قبل الالتزام بالنموذج.",
          ],
          en: [
            "Question list: doctor appointments by day, session by ID, specialty waitlist. Composite keys designed per question answer directly; a new admin question may need a secondary index or analytical export, not a production scan.",
            "Query-driven design sacrifices unknown future-question flexibility; document supported questions and cost of adding a new one before committing to the model.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Keys:\n  session:{session_id}                 -> session data, TTL 1h\n  doctor_day:{doctor_id}:{date}        -> appointment ids list\n  waitlist:{specialty_id}              -> ordered pending ids\nNew question without a key = new index/copy, declared cost.",
          explanation: {
            ar: "مفاتيح مركبة مصممة من قائمة أسئلة التطبيق.",
            en: "Composite keys designed from the application question list.",
          },
          expectedOutput: "Known questions answer in one access.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب الأسئلة قبل الوثائق",
            en: "Tip: write questions before documents",
          },
          body: {
            ar: "قائمة استعلامات بتكرار وحداثة هي مواصفة نمذجة NoSQL الأولى؛ بلا قائمة تخمين.",
            en: "A query list with frequency and freshness is the first NoSQL modeling specification; without it, guessing.",
          },
        },
      },
      {
        title: {
          ar: "رسم إحالات أطباء",
          en: "Doctor referral graph",
        },
        paragraphs: {
          ar: [
            "عقد أطباء وتخصصات ومرضى وعلاقات إحالة وعلاج بخصائص تاريخ وسبب. سؤال «اختصاصي يصلنا عبر وسيطين عالج حالات مشابهة» عبور علاقات طبيعي يصعب ربطه علائقيًا متكررًا.",
            "رسمي لا يلغي علائقيًا للفواتير والقيود؛ تعدد نماذج بحدود واضحة ومزامنة موثقة بينها.",
          ],
          en: [
            "Doctor, specialty, and patient nodes with referral and treatment edges carrying date and reason properties. 'A specialist reachable via two intermediaries who treated similar cases' is natural edge traversal, hard as repeated relational joins.",
            "Graph does not abolish relational for invoices and constraints; multiple models with clear boundaries and documented synchronization.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "(DrSara)-[:REFERS_TO {reason:'cardiac', date:'2027-01-10'}]->(DrOmar)\n(DrOmar)-[:SPECIALIZES_IN]->(Cardiology)\nPath query: specialists within 2 referral hops of DrSara",
          explanation: {
            ar: "علاقة إحالة بخصائصها مواطن أول في الرسم.",
            en: "Referral edge with properties as first-class graph citizen.",
          },
          expectedOutput: "Two-hop specialists in one traversal.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نموذج لكل سؤال غالب",
            en: "Note: a model per dominant question",
          },
          body: {
            ar: "فواتير علائقية وإحالات رسمية وجلسات مفتاح-قيمة في منتج واحد قرار ناضج بكلفة مزامنة معلنة.",
            en: "Relational invoices, graph referrals, key-value sessions in one product is a mature decision with declared sync cost.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نمذجة مستندية كجداول علائقية حرفيًا",
          en: "Mistake: modeling documents as literal relational tables",
        },
        body: {
          ar: "وثائق صغيرة مترابطة بلا تضمين تخسر سرعة النموذج وتدفع كلفته؛ صمم بحسب استعلام.",
          en: "Small linked documents without embedding lose model speed and pay its cost; design by query.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصفوفة غير محدودة داخل وثيقة",
          en: "Mistake: unbounded array inside a document",
        },
        body: {
          ar: "نمو سنوات يصطدم بحد حجم ويخنق تحديثًا؛ افصل مرجعيًا من البداية.",
          en: "Years of growth hit size limits choking updates; separate by reference from the start.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكرار بلا خطة اتساق",
          en: "Mistake: duplication without consistency plan",
        },
        body: {
          ar: "أسماء مكررة تتضارب صامتًا؛ وثق تحديثًا أو قدمًا مقبولًا وحدوده.",
          en: "Duplicated names silently conflict; document update or accepted staleness and its bounds.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نمذج وثيقة وصفة",
          en: "Exercise: model a prescription document",
        },
        prompt: {
          ar: "صمم وثيقة وصفة: بنود أدوية وجرعات، إشارة مريض وطبيب، أسماء عرض، وحالة. برر تضمينًا وإشارة وتكرارًا.",
          en: "Design a prescription document: drug items and dosages, patient and doctor references, display names, status. Justify embedding, referencing, duplication.",
        },
        requirements: {
          ar: ["حد نمو البنود مذكور."],
          en: ["Item growth bound stated."],
        },
        hint: {
          ar: "بنود محدودة مملوكة للوصفة؛ أشخاص مشتركون.",
          en: "Bounded items owned by prescription; people shared.",
        },
        solution: {
          language: "json",
          code: '{\n  "_id": 77, "patient_id": 1, "patient_name": "Lina Haddad",\n  "doctor_id": 7, "doctor_name": "Dr. Sara Nabil",\n  "status": "issued",\n  "items": [{"drug": "Aspirin", "dosage": "100mg daily"}]\n}',
          explanation: {
            ar: "بنود مضمنة محدودة وأشخاص مرجعيون بأسماء عرض محسوبة.",
            en: "Bounded embedded items, referenced people with calculated display names.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مفاتيح أسئلة عيادة",
          en: "Exercise: clinic question keys",
        },
        prompt: {
          ar: "أسئلة: جلسة برقمها، مواعيد طبيب بيوم، انتظار تخصص، آخر موعد لمريض. صمم مفتاح وصول لكل واذكر سؤالًا لا تدعمه مفاتيحك.",
          en: "Questions: session by ID, doctor appointments by day, specialty waitlist, patient's latest appointment. Design an access key each and name a question your keys do not support.",
        },
        requirements: {
          ar: ["سؤال غير مدعوم وكلفة دعمه."],
          en: ["Unsupported question and its support cost."],
        },
        hint: {
          ar: "مفتاح مركب بترتيب سؤالك.",
          en: "Composite key in your question's order.",
        },
        solution: {
          language: "text",
          code: "session:{id}; doctor_day:{doctor}:{date}; waitlist:{specialty};\npatient_latest:{patient} -> appointment id (updated on booking).\nUnsupported: revenue by specialty/month -> analytical export or new copy.",
          explanation: {
            ar: "كل سؤال معروف بمفتاحه وكلفة جديد معلنة.",
            en: "Each known question keyed; new-question cost declared.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نمذجة NoSQL تبدأ أسئلة تطبيق لا كيانات مجردة.",
      "ضمّن محدودًا مملوكًا يقرأ معًا وأشر لمشترك مستقل.",
      "وثيقة غير محدودة النمو قنبلة حجم وتحديث.",
      "مفاتيح وصول مصممة لأسئلة معروفة بكلفة جديد معلنة.",
      "تكرار محسوب مقبول بخطة اتساق موثقة فقط.",
    ],
    takeawaysEn: [
      "NoSQL modeling starts from app questions, not abstract entities.",
      "Embed bounded owned read-together; reference shared independent.",
      "Unbounded-growth document is a size and update bomb.",
      "Access keys designed for known questions with declared new-question cost.",
      "Calculated duplication acceptable only with documented consistency plan.",
    ],
    glossary: [
      {
        term: "Query-driven design",
        definition: {
          ar: "تصميم بحسب استعلامات التطبيق المعروفة.",
          en: "Designing by known application queries.",
        },
      },
      {
        term: "Embedding",
        definition: {
          ar: "تضمين كيان فرعي داخل وثيقة أب.",
          en: "Nesting a sub-entity inside a parent document.",
        },
      },
      {
        term: "Referencing",
        definition: {
          ar: "إشارة بمعرف لكيان مستقل مشترك.",
          en: "ID reference to a shared independent entity.",
        },
      },
      {
        term: "Access key",
        definition: {
          ar: "مفتاح وصول مصمم لسؤال محدد.",
          en: "Key designed for a specific question.",
        },
      },
      {
        term: "Calculated duplication",
        definition: {
          ar: "تكرار محسوب بخطة اتساق موثقة.",
          en: "Duplication with documented consistency plan.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: document shape in SQL terms\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL);\nINSERT INTO appointments VALUES (501,1,7,'2027-01-10 09:00','confirmed');\nSELECT id, patient_id, doctor_id, starts_at, status FROM appointments WHERE id=501;",
    quiz: [
      {
        questionAr: "بنود وصفة محدودة تقرأ دائمًا معها وتملكها. قرار نمذجة؟",
        questionEn:
          "Bounded prescription items always read with and owned by it. Modeling decision?",
        optionsAr: [
          "تضمين داخل وثيقة الوصفة",
          "جدول منفصل دائمًا",
          "حذف البنود",
          "مفتاح تجزئة",
        ],
        optionsEn: [
          "Embed inside prescription document",
          "Always separate table",
          "Delete items",
          "Hash key",
        ],
        answer: 0,
        explanationAr: "ملكية واحدة ونمو محدود وقراءة معًا تعريف التضمين.",
        explanationEn:
          "Single ownership, bounded growth, read together defines embedding.",
      },
      {
        questionAr: "مواعيد مريض عبر سنوات داخل وثيقته مصفوفة. الخطر؟",
        questionEn:
          "Patient appointments over years as array inside document. Danger?",
        optionsAr: [
          "قراءة أسرع دائمًا",
          "نمو غير محدود يصطدم بحجم ويخنق تحديثًا",
          "اتساق أقوى",
          "لا خطر",
        ],
        optionsEn: [
          "Always faster reads",
          "Unbounded growth hits size limits choking updates",
          "Stronger consistency",
          "No danger",
        ],
        answer: 1,
        explanationAr: "افصل مرجعيًا ما ينمو بلا حد.",
        explanationEn: "Separate by reference what grows unboundedly.",
      },
      {
        questionAr: "سؤال إداري جديد بلا مفتاح وصول في مفتاح-قيمة. النتيجة؟",
        questionEn:
          "New admin question without access key in key-value. Result?",
        optionsAr: [
          "جواب فوري مجانًا",
          "حذف بيانات",
          "مسح مؤلم أو فهرس أو نسخة جديدة بكلفة معلنة",
          "اتساق قوي تلقائي",
        ],
        optionsEn: [
          "Instant free answer",
          "Data deletion",
          "Painful scan, index, or new copy at declared cost",
          "Automatic strong consistency",
        ],
        answer: 2,
        explanationAr: "تصميم بحسب استعلام يضحي بمرونة مجهول.",
        explanationEn:
          "Query-driven design sacrifices unknown-question flexibility.",
      },
      {
        questionAr: "اسم طبيب مكرر في وثائق مواعيد بلا خطة تحديث. الحكم؟",
        questionEn:
          "Doctor name duplicated in appointment documents with no update plan. Verdict?",
        optionsAr: [
          "تطبيع مثالي",
          "أمن صفوف",
          "نصاب",
          "تكرار غير محسوب سيتضارب صامتًا",
        ],
        optionsEn: [
          "Perfect normalization",
          "Row security",
          "Quorum",
          "Uncalculated duplication will silently conflict",
        ],
        answer: 3,
        explanationAr: "تكرار مقبول بخطة اتساق موثقة فقط.",
        explanationEn:
          "Duplication acceptable only with documented consistency plan.",
      },
    ],
  },
  {
    slug: "oltp-olap-warehousing-star-schema",
    titleAr:
      "المعالجة التحليلية (OLAP) ومستودعات البيانات (Data Warehouses): مخطط نجمي (Star Schema) وETL",
    titleEn: "OLAP and data warehouses: star schema and ETL",
    summaryAr:
      "قاعدة تشغيل للحجوزات اليومية ومستودع تحليل لأسئلة سنوات: OLTP صفوف ومعاملات قصيرة، OLAP تجميعات ضخمة بأبعاد ومقاييس، مخطط نجمي وثلجي، خطوط ETL وELT وجودة بيانات، ولماذا لا تحلّل على قاعدة الإنتاج مباشرة.",
    summaryEn:
      "An operational database for daily bookings and a warehouse for years of questions: OLTP rows and short transactions, OLAP huge aggregations with dimensions and measures, star and snowflake schemas, ETL and ELT pipelines and data quality, and why not to analyze directly on production.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl-partitioning.html",
    prerequisitesAr: ["مخطط عيادة مطبع واستعلامات تجميع."],
    prerequisitesEn: ["Normalized clinic schema and aggregation queries."],
    objectivesAr: [
      "مقارنة OLTP وOLAP بحمل وأسئلة وتصميم.",
      "بناء مخطط نجمي بحقائق وأبعاد لعيادة.",
      "تمييز مخطط نجمي وثلجي ومقايضة تكرار وربط.",
      "وصف خط ETL أو ELT بجودة وتتبع نسب.",
      "حماية إنتاج من تحليل ثقيل بعزل ونسخ.",
    ],
    objectivesEn: [
      "Compare OLTP and OLAP by workload, questions, and design.",
      "Build a star schema with facts and dimensions for a clinic.",
      "Distinguish star and snowflake and duplication-join trade-off.",
      "Describe ETL or ELT pipeline with quality and lineage.",
      "Protect production from heavy analysis by isolation and copies.",
    ],
    explanationAr: [
      "OLTP معالجة معاملات فورية: صفوف قليلة لكل طلب، كتابة وقراءة قصيرة، تصميم مطبع وقيود صارمة. OLAP معالجة تحليلية: ملايين صفوف تجمع عبر سنوات وأبعاد، قراءة غالبة وتصميم يضحي بتطبيع لسرعة تجميع. حملان متعاكسان في قاعدة واحدة يتصارعان على ذاكرة ومعالج.",
      "مخطط نجمي (Star Schema): جدول حقائق (Fact Table) مركزي بمقاييس رقمية كإيراد ومدة انتظار ومفاتيح أبعاد، حوله جداول أبعاد (Dimensions) تاريخ وطبيب وتخصص وفرع بصفات وصفية مكررة عمدًا لربط واحد بسيط. مخطط ثلجي يطبع الأبعاد فيوفر حجمًا ويعقد ربطًا.",
      "خطوط نقل: ETL استخراج وتحويل ثم تحميل، وELT تحميل خام ثم تحويل داخل مستودع قوي. جودة بيانات بفحوص عدد ومجاميع ورفض فاسد لمنطقة عزل، ونسب (Lineage) يتتبع كل رقم لمصدره وتحويله حتى يثق به قرار.",
      "تحليل ثقيل على إنتاج يطرد صفحات ساخنة ويحجب حجوزات؛ نسخة قراءة أو مستودع منفصل يعزل الحمل ويقبل حداثة مجدولة. تخزين عمودي (Columnar Storage) يقرأ أعمدة مقاييس فقط فيضغط ويجمع بسرعة هائلة.",
    ],
    explanationEn: [
      "OLTP is immediate transaction processing: few rows per request, short reads and writes, normalized design and strict constraints. OLAP is analytical processing: millions of rows aggregated across years and dimensions, read-dominant, design sacrificing normalization for aggregation speed. Opposite workloads in one database fight over memory and CPU.",
      "Star schema: a central fact table with numeric measures like revenue and wait duration plus dimension keys, surrounded by dimension tables—date, doctor, specialty, branch—with deliberately duplicated descriptive attributes for one simple join. Snowflake normalizes dimensions saving size and complicating joins.",
      "Pipelines: ETL extracts, transforms, then loads; ELT loads raw then transforms inside a powerful warehouse. Data quality via count and sum checks rejecting corrupt rows to quarantine, and lineage tracing every number to source and transformation so decisions trust it.",
      "Heavy analysis on production evicts hot pages and blocks bookings; a read replica or separate warehouse isolates load accepting scheduled freshness. Columnar storage reads only measure columns, compressing and aggregating at huge speed.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط نجمي لإيراد عيادة",
          en: "Star schema for clinic revenue",
        },
        paragraphs: {
          ar: [
            "حقائق مواعيد: مقاييس إيراد ومدة انتظار وعدد، ومفاتيح تاريخ وطبيب وتخصص وفرع. سؤال إيراد تخصص شهريًا ربط حقائق ببعدي تاريخ وتخصص وتجميع، بلا سلسلة ربط تشغيلية طويلة.",
            "بعد تاريخ غني بصفات شهر وربع وسنة وعطلة يجعل أسئلة زمنية أعمدة جاهزة لا دوال متكررة على كل صف.",
          ],
          en: [
            "Appointment facts: revenue, wait duration, count measures, and date, doctor, specialty, branch keys. Monthly specialty revenue joins facts to date and specialty dimensions and aggregates, without long operational join chains.",
            "A rich date dimension with month, quarter, year, and holiday attributes makes time questions ready columns, not repeated functions per row.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE fact_appointments (\n  date_key INTEGER NOT NULL, doctor_key INTEGER NOT NULL,\n  specialty_key INTEGER NOT NULL, branch_key INTEGER NOT NULL,\n  revenue REAL NOT NULL, wait_minutes INTEGER NOT NULL, visit_count INTEGER NOT NULL);\nCREATE TABLE dim_date (\n  date_key INTEGER PRIMARY KEY, day TEXT NOT NULL,\n  month INTEGER NOT NULL, quarter INTEGER NOT NULL, year INTEGER NOT NULL);",
          explanation: {
            ar: "حقائق بمقاييس ومفاتيح وبعد تاريخ غني.",
            en: "Facts with measures and keys plus rich date dimension.",
          },
          expectedOutput: "Monthly revenue by specialty in one aggregation.",
        },
        table: {
          title: {
            ar: "قرار: OLTP أم OLAP؟",
            en: "Decision: OLTP or OLAP?",
          },
          headers: {
            ar: ["السؤال", "النظام", "التصميم"],
            en: ["Question", "System", "Design"],
          },
          rows: [
            {
              cellsAr: [
                "حجز موعد الآن بلا تعارض",
                "OLTP إنتاج",
                "مطبع وقيود ومعاملات",
              ],
              cellsEn: [
                "Book appointment now without conflict",
                "OLTP production",
                "Normalized, constraints, transactions",
              ],
            },
            {
              cellsAr: [
                "إيراد تخصص عبر ثلاث سنوات شهريًا",
                "OLAP مستودع",
                "نجمي وعمودي وتجميع",
              ],
              cellsEn: [
                "Specialty revenue monthly over three years",
                "OLAP warehouse",
                "Star, columnar, aggregation",
              ],
            },
            {
              cellsAr: [
                "مواعيد اليوم للاستقبال",
                "OLTP أو نسخة قراءة",
                "فهرس يوم وحداثة فورية",
              ],
              cellsEn: [
                "Today's appointments for reception",
                "OLTP or read replica",
                "Day index, instant freshness",
              ],
            },
            {
              cellsAr: [
                "اتجاه انتظار فروع ربع سنوي",
                "OLAP مستودع",
                "حقائق وأبعاد فرع وتاريخ",
              ],
              cellsEn: [
                "Branch wait trend quarterly",
                "OLAP warehouse",
                "Facts with branch and date dimensions",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحليل ثقيل على إنتاج",
            en: "Warning: heavy analysis on production",
          },
          body: {
            ar: "مسح سنوات في ذروة حجوزات يطرد ذاكرة ساخنة ويبطئ مرضى حقيقيين؛ اعزل تحليلًا بنسخة أو مستودع.",
            en: "Scanning years at booking peak evicts hot memory slowing real patients; isolate analysis in replica or warehouse.",
          },
        },
      },
      {
        title: {
          ar: "ETL وجودة ونسب",
          en: "ETL, quality, and lineage",
        },
        paragraphs: {
          ar: [
            "استخراج ليلي من عيادة، تحويل أسماء تخصصات موحدة وعملات وتواريخ، فحوص مجاميع تقارن مصدرًا بمستودع، وفاسد يعزل بتقرير لا يبتلع صامتًا. رقم بلا نسب لا يبنى عليه قرار مالي.",
            "أبعاد متغيرة ببطء: طبيب انتقل تخصصًا، هل يعاد تصنيف ماضيه أم يحفظ كما كان وقت الموعد؟ قرار تاريخي صريح في تصميم البعد.",
          ],
          en: [
            "Nightly extract from clinic, transform unified specialty names, currencies, and dates; sum checks compare source to warehouse; corrupt rows quarantine with a report, never silently swallowed. A number without lineage builds no financial decision.",
            "Slowly changing dimensions: a doctor changed specialty—reclassify their past or preserve as it was at appointment time? An explicit historical decision in dimension design.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Extract (clinic OLTP, nightly) -> Transform (unify names, dates, currency)\n-> Quality checks (counts, sums, rejects quarantined)\n-> Load star schema -> Lineage recorded per batch",
          explanation: {
            ar: "خط نقل بفحوص جودة ونسب موثق لكل دفعة.",
            en: "Pipeline with quality checks and lineage per batch.",
          },
          expectedOutput: "Trusted numbers traceable to source.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مجاميع مصدر ومستودع تتطابق",
            en: "Tip: source and warehouse sums must match",
          },
          body: {
            ar: "فحص تطابق يومي يكشف فقد نقل قبل أن يكشفه مدير في اجتماع.",
            en: "Daily reconciliation check reveals pipeline loss before a manager reveals it in a meeting.",
          },
        },
      },
      {
        title: {
          ar: "عمودي وتقسيم وحداثة مجدولة",
          en: "Columnar, partitioning, scheduled freshness",
        },
        paragraphs: {
          ar: [
            "تخزين عمودي يقرأ عمود إيراد ومفاتيح أبعاد فقط من ملايين حقائق، ويضغط قيمًا متكررة بقوة. تقسيم حقائق بشهر يجعل استعلام ربع يلمس أجزاءه فقط ويحذف أرشيفًا قديمًا رخيصًا.",
            "حداثة مستودع ليلية مقبولة لقرارات شهرية وغير مقبولة لغرفة عمليات لحظية؛ طابق حداثة مع قرار لا مع طموح تقني.",
          ],
          en: [
            "Columnar storage reads only revenue column and dimension keys from millions of facts, compressing repeated values strongly. Partitioning facts by month makes a quarter query touch only its parts and old archive drop cheaply.",
            "Nightly warehouse freshness suits monthly decisions, not a live operating room; match freshness to decision, not technical ambition.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT d.year, d.month, s.name AS specialty, SUM(f.revenue) AS revenue\nFROM fact_appointments f\nJOIN dim_date d ON d.date_key = f.date_key\nJOIN dim_specialty s ON s.specialty_key = f.specialty_key\nGROUP BY d.year, d.month, s.name\nORDER BY d.year, d.month, revenue DESC;",
          explanation: {
            ar: "إيراد شهري بتخصص من مخطط نجمي بربطين بسيطين.",
            en: "Monthly specialty revenue from star schema with two simple joins.",
          },
          expectedOutput: "Aggregated trend ready for decisions.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تكرار بعد مقصود",
            en: "Note: dimension duplication is deliberate",
          },
          body: {
            ar: "اسم تخصص مكرر في بعد نجمي يبسط ربطًا تحليليًا؛ تطبيع OLTP لا يحكم OLAP.",
            en: "Specialty name duplicated in a star dimension simplifies analytical joins; OLTP normalization does not govern OLAP.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقارير سنوات على قاعدة إنتاج",
          en: "Mistake: years of reports on production database",
        },
        body: {
          ar: "حمل تحليلي يخنق حجوزات حية؛ نسخة قراءة أو مستودع معزول.",
          en: "Analytical load chokes live bookings; isolated replica or warehouse.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خط نقل بلا فحوص جودة",
          en: "Mistake: pipeline without quality checks",
        },
        body: {
          ar: "أرقام ناقصة صامتة توجه قرارات خاطئة؛ مجاميع وعزل فاسد ونسب.",
          en: "Silently incomplete numbers guide wrong decisions; sums, quarantine, lineage.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بعد متغير بلا قرار تاريخي",
          en: "Mistake: changing dimension without historical decision",
        },
        body: {
          ar: "نقل طبيب تخصصًا يعيد كتابة ماضي تقارير؛ قرر حفظ تاريخ أو إعادة تصنيف صراحة.",
          en: "Doctor specialty move rewrites report past; explicitly decide preserve history or reclassify.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم نجمي مبيعات متجر",
          en: "Exercise: design store sales star",
        },
        prompt: {
          ar: "صمم حقائق مبيعات وأبعاد تاريخ ومنتج وفرع وعميل بمقاييس وصفات، وسؤالين تحليليين يجيبهما التصميم بربط بسيط.",
          en: "Design sales facts and date, product, branch, customer dimensions with measures and attributes, plus two analytical questions answered by simple joins.",
        },
        requirements: {
          ar: ["مقياس قابل للجمع وآخر متوسط بحذر."],
          en: ["One additive measure and one careful average."],
        },
        hint: {
          ar: "حقائق أرقام وأبعاد وصف سياق.",
          en: "Facts are numbers, dimensions descriptive context.",
        },
        solution: {
          language: "text",
          code: "fact_sales(date_key, product_key, branch_key, customer_key,\n  revenue, quantity, discount)  -- additive measures\n\ndim_date(day, month, quarter, year), dim_product(name, category, brand),\ndim_branch(city, region), dim_customer(segment, city)\nQ1 revenue by category/month. Q2 quantity by region/quarter.",
          explanation: {
            ar: "نجمي يجيب تجميعات بربط حقائق بأبعاد.",
            en: "Star answering aggregations by fact-dimension joins.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحوص جودة خط نقل",
          en: "Exercise: pipeline quality checks",
        },
        prompt: {
          ar: "اقترح أربعة فحوص لخط نقل مواعيد ليلي: عدد ومجاميع ورفض ونسب، وما يحدث عند فشل كل فحص.",
          en: "Propose four checks for nightly appointments pipeline: count, sums, rejects, lineage, and what happens on each failure.",
        },
        requirements: {
          ar: ["إجراء فشل صريح لا صمت."],
          en: ["Explicit failure action, not silence."],
        },
        hint: {
          ar: "قارن مصدرًا بمستودع قبل نشر أرقام.",
          en: "Compare source to warehouse before publishing numbers.",
        },
        solution: {
          language: "text",
          code: "1) Row count source vs loaded: mismatch -> hold batch, alarm.\n2) Revenue sum reconcile: diff -> quarantine batch, no publish.\n3) Invalid status rows -> reject table with reason report.\n4) Lineage batch id + source timestamp stored; missing -> block.",
          explanation: {
            ar: "فحص يوقف نشرًا خاطئًا خير من رقم كاذب سريع.",
            en: "A check stopping wrong publication beats a fast false number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OLTP معاملات قصيرة مطبعة وOLAP تجميعات ضخمة بأبعاد.",
      "نجمي حقائق مقاييس حولها أبعاد وصفية مكررة عمدًا.",
      "خط نقل بجودة ونسب يجعل رقمًا جديرًا بقرار.",
      "عمودي وتقسيم يسرعان تجميعًا بقراءة أعمدة لازمة فقط.",
      "اعزل تحليلًا ثقيلًا عن إنتاج حجوزات حية.",
    ],
    takeawaysEn: [
      "OLTP short normalized transactions; OLAP huge dimensional aggregations.",
      "Star facts with measures surrounded by deliberately duplicated descriptive dimensions.",
      "Pipeline with quality and lineage makes numbers decision-worthy.",
      "Columnar and partitioning speed aggregation reading only needed columns.",
      "Isolate heavy analysis from live booking production.",
    ],
    glossary: [
      {
        term: "OLTP",
        definition: {
          ar: "معالجة معاملات فورية قصيرة مطبعة.",
          en: "Immediate short normalized transaction processing.",
        },
      },
      {
        term: "OLAP",
        definition: {
          ar: "معالجة تحليلية تجميعية ضخمة بأبعاد.",
          en: "Huge dimensional analytical aggregation.",
        },
      },
      {
        term: "Fact table",
        definition: {
          ar: "جدول حقائق بمقاييس ومفاتيح أبعاد.",
          en: "Measures with dimension keys.",
        },
      },
      {
        term: "Star schema",
        definition: {
          ar: "مخطط نجمي حقائق حولها أبعاد.",
          en: "Facts surrounded by dimensions.",
        },
      },
      {
        term: "Lineage",
        definition: {
          ar: "نسب يتتبع رقمًا لمصدره وتحويله.",
          en: "Tracing a number to source and transformation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: star aggregation shape\nCREATE TABLE dim_specialty (specialty_key INTEGER PRIMARY KEY, name TEXT NOT NULL);\nCREATE TABLE fact_appointments (\n  specialty_key INTEGER NOT NULL, revenue REAL NOT NULL, visit_count INTEGER NOT NULL);\nINSERT INTO dim_specialty VALUES (1,'Cardiology');\nINSERT INTO fact_appointments VALUES (1, 120.0, 2), (1, 60.0, 1);\nSELECT s.name, SUM(f.revenue) AS revenue, SUM(f.visit_count) AS visits\nFROM fact_appointments f JOIN dim_specialty s ON s.specialty_key=f.specialty_key\nGROUP BY s.name;",
    quiz: [
      {
        questionAr: "إيراد تخصص شهريًا عبر ثلاث سنوات. النظام والتصميم؟",
        questionEn:
          "Monthly specialty revenue over three years. System and design?",
        optionsAr: [
          "OLTP إنتاج بمسح ذروة",
          "OLAP مستودع بمخطط نجمي وعمودي",
          "مفتاح-قيمة جلسات",
          "رسم إحالات",
        ],
        optionsEn: [
          "OLTP production peak scan",
          "OLAP warehouse with star and columnar",
          "Session key-value",
          "Referral graph",
        ],
        answer: 1,
        explanationAr: "تجميع ضخم بأبعاد هو ملعب مستودع تحليلي.",
        explanationEn:
          "Huge dimensional aggregation is analytical warehouse territory.",
      },
      {
        questionAr: "اسم تخصص مكرر في بعد نجمي. الحكم؟",
        questionEn: "Specialty name duplicated in star dimension. Verdict?",
        optionsAr: [
          "مخالفة تطبيع يجب إصلاحها دائمًا",
          "شذوذ حذف",
          "تكرار مقصود يبسط ربطًا تحليليًا",
          "حقن",
        ],
        optionsEn: [
          "Normalization violation always to fix",
          "Deletion anomaly",
          "Deliberate duplication simplifying analytical joins",
          "Injection",
        ],
        answer: 2,
        explanationAr: "قواعد OLTP لا تحكم تصميم OLAP.",
        explanationEn: "OLTP rules do not govern OLAP design.",
      },
      {
        questionAr: "أرقام مستودع ناقصة صامتة وجهت قرارًا. الغائب؟",
        questionEn:
          "Silently incomplete warehouse numbers guided a decision. Missing?",
        optionsAr: [
          "فهرس إضافي",
          "عزل تسلسلي",
          "تجزئة",
          "فحوص جودة ومجاميع ونسب قبل نشر",
        ],
        optionsEn: [
          "Extra index",
          "Serializable isolation",
          "Sharding",
          "Quality checks, reconciliation, lineage before publishing",
        ],
        answer: 3,
        explanationAr: "رقم بلا فحص ونسب لا يبنى عليه قرار.",
        explanationEn: "Number without checks and lineage builds no decision.",
      },
      {
        questionAr: "تحليل سنوات يبطئ حجوزات ذروة. العلاج البنيوي؟",
        questionEn: "Years analysis slows peak bookings. Structural cure?",
        optionsAr: [
          "عزل بنسخة قراءة أو مستودع منفصل",
          "فهارس أكثر على إنتاج فقط",
          "معاملات أطول",
          "حذف قيود",
        ],
        optionsEn: [
          "Isolate in read replica or separate warehouse",
          "More production indexes only",
          "Longer transactions",
          "Drop constraints",
        ],
        answer: 0,
        explanationAr: "حملان متعاكسان يحتاجان عزلًا لا تمنيًا.",
        explanationEn: "Opposite workloads need isolation, not wishes.",
      },
    ],
  },
];
