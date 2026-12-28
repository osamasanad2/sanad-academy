import type { CourseLesson } from "@/data/course-types";

export const postgresqlUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "roles-privileges-row-security",
    titleAr:
      "الأدوار (Roles) والصلاحيات (Privileges) والأمن الصفّي (Row-Level Security): تعدد مستأجرين آمن",
    titleEn: "Roles, privileges, and row-level security: safe multi-tenancy",
    summaryAr:
      "أقل امتياز عمليًا: أدوار دخول ومجموعات ومالك منفصل وصلاحيات جداول وتسلسلات وافتراضيات، وسياسات RLS مستأجر بمتغير جلسة واختبار حسابين. تطبيق لا يرى بيانات غيره حتى بخطأ استعلام.",
    summaryEn:
      "Least privilege practically: login/group roles, separate owner, table/sequence/default privileges, and tenant RLS policies with session variable and two-account testing. The app cannot see another tenant's data even with a query bug.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html",
    prerequisitesAr: [
      "مخططات ومسار بحث وSECURITY DEFINER.",
      "أمن ويب: تفويض وIDOR إن توفر.",
    ],
    prerequisitesEn: [
      "Schemas, search_path, SECURITY DEFINER.",
      "Web security: authorization and IDOR if available.",
    ],
    objectivesAr: [
      "أدوار دخول ومجموعة ومالك وعضوية.",
      "صلاحيات جداول وتسلسلات ودوال وافتراضيات.",
      "سياسات RLS USING وWITH CHECK مستأجر.",
      "متغير جلسة مستأجر وفهرس سياسة أداء.",
      "اختبار حسابين وتجاوز مالك وBYPASSRLS.",
    ],
    objectivesEn: [
      "Login/group/owner roles and membership.",
      "Table/sequence/function/default privileges.",
      "Tenant RLS USING and WITH CHECK policies.",
      "Tenant session variable and policy index performance.",
      "Two-account testing, owner bypass, BYPASSRLS.",
    ],
    explanationAr: [
      "دور بلا LOGIN مجموعة صلاحيات، وبدخول هوية اتصال، ومالك كائنات منفصل عن دور تطبيق يومي. تطبيق يقرأ ويكتب جداول محددة لا يملكها ولا يعدل مخططًا، فاختراق تطبيق لا يصبح حذف قاعدة.",
      "صلاحيات دقيقة SELECT وINSERT وUPDATE وDELETE وUSAGE تسلسلات ومخطط وتنفيذ دوال، وافتراضيات ALTER DEFAULT PRIVILEGES لكائنات مستقبلية مالك. PUBLIC واسع افتراضيًا بعض أماكن يجب سحبه ومراجعته.",
      "RLS سياسة صفوف: USING يصفي قراءة وتعديلًا وحذفًا مرئيًا، وWITH CHECK يمنع كتابة صف مستأجر آخر. تفعيل وفرض FORCE على مالك أيضًا إن لزم، وسياسة بمتغير جلسة app.tenant_id يضبطه تطبيق بعد مصادقة بمعاملة.",
      "سياسة بلا فهرس tenant_id تصفي بمسح، ومتغير جلسة يُقيّم كل صف إن صياغة سيئة؛ فهرس مستأجر وبداية واستعلام SELECT متغير مرة يحسن. اختبار حسابين إلزامي: كل عملية مستأجر أ ضد ب قراءة وكتابة وحذف.",
    ],
    explanationEn: [
      "Role without LOGIN is permission group; with login is connection identity; object owner separate from daily app role. App reads/writes specific tables it does not own and cannot alter schema, so app compromise does not become database deletion.",
      "Fine privileges SELECT/INSERT/UPDATE/DELETE, sequence/schema USAGE, function execute, and ALTER DEFAULT PRIVILEGES for future owner objects. PUBLIC is broad by default in places and must be revoked/reviewed.",
      "RLS row policy: USING filters visible read/update/delete, WITH CHECK prevents writing another tenant row. Enable and FORCE for owner too if needed; policy uses app.tenant_id session variable app sets after authentication per transaction.",
      "Policy without tenant_id index filters by scan; session variable evaluated per row if phrased badly; tenant-leading index and SELECT-wrapped variable improve. Two-account testing mandatory: every tenant A operation against B read/write/delete.",
    ],
    sections: [
      {
        title: {
          ar: "أدوار مالك وتطبيق وقراءة",
          en: "Owner, app, and read roles",
        },
        paragraphs: {
          ar: [
            "مالك ترحيلات يملك كائنات، تطبيق DML محدود، تقارير قراءة جداول محددة. كلمات مرور واتصال أدوار دخول فقط ومجموعات بلا دخول.",
            "سحب CREATE مخطط عام وصلاحيات PUBLIC ومراجعة دورية بكتالوجات منح.",
          ],
          en: [
            "Migration owner owns objects, app limited DML, reports read specific tables. Passwords/connection only login roles, groups no login.",
            "Revoke public schema CREATE and PUBLIC privileges, periodic grant catalog review.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE ROLE app_owner NOLOGIN;\nCREATE ROLE app_role LOGIN;\nCREATE ROLE reporting_role LOGIN;\nGRANT USAGE ON SCHEMA app TO app_role, reporting_role;\nGRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA app TO app_role;\nGRANT SELECT ON app.orders, app.products TO reporting_role;\nGRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA app TO app_role;\nALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA app\n  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_role;",
          explanation: {
            ar: "فصل مالك وتطبيق وتقارير وافتراضيات مستقبل.",
            en: "Separate owner/app/reports and future defaults.",
          },
          expectedOutput: "GRANT",
        },
        table: {
          title: {
            ar: "قرار: دور وصلاحية لهذه الحاجة؟",
            en: "Decision: role/privilege for this need?",
          },
          headers: {
            ar: ["الحاجة", "الدور", "الحد"],
            en: ["Need", "Role", "Boundary"],
          },
          rows: [
            {
              cellsAr: [
                "ترحيلات مخطط",
                "مالك NOLOGIN أو نشر",
                "يملك كائنات لا تشغيل يومي",
              ],
              cellsEn: [
                "Schema migrations",
                "Owner/deploy",
                "Owns objects, not daily runtime",
              ],
            },
            {
              cellsAr: ["تطبيق ويب", "app_role دخول", "DML جداول محددة RLS"],
              cellsEn: ["Web app", "app_role login", "Specific-table DML, RLS"],
            },
            {
              cellsAr: [
                "تقارير تحليل",
                "reporting قراءة",
                "SELECT محدد بلا كتابة",
              ],
              cellsEn: [
                "Analytics reports",
                "reporting read",
                "Specific SELECT no write",
              ],
            },
            {
              cellsAr: ["تدقيق أمني", "مدقق قراءة سجل", "لا تعديل تدقيق"],
              cellsEn: [
                "Security audit",
                "Auditor log read",
                "No audit modification",
              ],
            },
            {
              cellsAr: [
                "إدارة طارئة",
                "إداري BYPASSRLS مدقق",
                "استثناء ضيق مسجل",
              ],
              cellsEn: [
                "Emergency admin",
                "Audited BYPASSRLS admin",
                "Narrow logged exception",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا تطبيق مالكًا",
            en: "Security: app is not owner",
          },
          body: {
            ar: "مالك يتجاوز RLS افتراضيًا ويعدل مخططًا؛ تطبيق محدود منفصل دائمًا.",
            en: "Owner bypasses RLS by default and alters schema; separate limited app always.",
          },
        },
      },
      {
        title: { ar: "سياسة مستأجر RLS", en: "Tenant RLS policy" },
        paragraphs: {
          ar: [
            "طلبات tenant_id إلزامي مفهرس أولًا وسياسة مساواة متغير جلسة قراءة وكتابة. تطبيق يضبط متغيرًا محلي معاملة بعد مصادقة ولا يثق مدخل عميل مباشر.",
            "FORCE ROW LEVEL SECURITY يخضع مالكًا أيضًا؛ أدوار إدارية BYPASSRLS استثناء مدقق ضيق لا تطبيق.",
          ],
          en: [
            "Orders mandatory tenant_id indexed first, policy equals session variable read/write. App sets transaction-local variable after authentication, never trusts direct client input.",
            "FORCE ROW LEVEL SECURITY subjects owner too; BYPASSRLS admin roles narrow audited exception, not app.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "ALTER TABLE app.orders ADD COLUMN tenant_id bigint NOT NULL DEFAULT 1;\nCREATE INDEX CONCURRENTLY orders_tenant_created_idx\n  ON app.orders (tenant_id, created_at DESC);\nALTER TABLE app.orders ENABLE ROW LEVEL SECURITY;\nALTER TABLE app.orders FORCE ROW LEVEL SECURITY;\nCREATE POLICY orders_tenant_isolation ON app.orders\n  USING (tenant_id = current_setting('app.tenant_id')::bigint)\n  WITH CHECK (tenant_id = current_setting('app.tenant_id')::bigint);\nBEGIN;\nSELECT set_config('app.tenant_id', '42', true);\nSELECT id, total FROM app.orders ORDER BY created_at DESC LIMIT 20;\nCOMMIT;",
          explanation: {
            ar: "عزل مستأجر سياسة وفهرس ومتغير معاملة.",
            en: "Tenant isolation policy/index/transaction variable.",
          },
          expectedOutput: "orders of tenant 42 only",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: متغير غير مضبوط",
            en: "Warning: unset variable",
          },
          body: {
            ar: "current_setting بلا قيمة يخطئ أو يفرغ بحسب صياغة؛ اضبط كل معاملة واختبر غيابه فشلًا آمنًا.",
            en: "Unset current_setting errors or empties by phrasing; set every transaction and test safe failure.",
          },
        },
      },
      {
        title: {
          ar: "اختبار حسابين وأداء سياسة",
          en: "Two-account and policy performance testing",
        },
        paragraphs: {
          ar: [
            "مستأجر أ يقرأ ويعدل ويحذف ويدخل بمعرف ب؛ كلها صفر أو رفض. مالك وتقارير وإداري يختبرون حدود مقصودة موثقة.",
            "EXPLAIN سياسة يظهر شرط مستأجر وفهرسًا؛ تحويل متغير SELECT مرة يمنع تقييم صف متكرر ببعض صياغات.",
          ],
          en: [
            "Tenant A reads/updates/deletes/inserts with B id; all zero or rejected. Owner/reports/admin tested against documented intended boundaries.",
            "Policy EXPLAIN shows tenant predicate/index; SELECT-wrapping variable prevents repeated row evaluation in some phrasings.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN;\nSELECT set_config('app.tenant_id', '1', true);\nSELECT COUNT(*) FROM app.orders WHERE tenant_id = 2; -- expect 0\nUPDATE app.orders SET total = 0 WHERE tenant_id = 2; -- expect 0 rows\nROLLBACK;\nEXPLAIN (ANALYZE, BUFFERS) SELECT id FROM app.orders\nWHERE created_at >= now() - interval '7 days';",
          explanation: {
            ar: "عزل حسابين وخطة سياسة مفهرسة.",
            en: "Two-account isolation and indexed policy plan.",
          },
          expectedOutput: "count 0; UPDATE 0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سياسة بسيطة مفهرسة",
            en: "Tip: simple indexed policy",
          },
          body: {
            ar: "مساواة tenant_id فهرس بداية أسرع سياسات؛ تعقيد فرعي كل صف كلفة.",
            en: "tenant_id equality leading index fastest policy; per-row subquery complexity costs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطبيق مالك وخارق",
          en: "Mistake: app owner/superuser",
        },
        body: {
          ar: "تجاوز RLS وحذف مخطط اختراقًا؛ أقل امتياز منفصل.",
          en: "Bypasses RLS and drops schema on compromise; separate least privilege.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: USING بلا WITH CHECK",
          en: "Mistake: USING without WITH CHECK",
        },
        body: {
          ar: "قراءة معزولة وكتابة مستأجر آخر ممكنة؛ الاثنان سياسة.",
          en: "Isolated read but write other tenant possible; both policy clauses.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متغير مستأجر من عميل",
          en: "Mistake: tenant variable from client",
        },
        body: {
          ar: "مهاجم يبدل معرفًا ويرى غيره؛ مصادقة خادم تضبطه.",
          en: "Attacker swaps id sees others; server authentication sets it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أدوار أقل امتياز",
          en: "Exercise: least-privilege roles",
        },
        prompt: {
          ar: "مالك وتطبيق وتقارير وصلاحيات وافتراضيات وسحب PUBLIC واختبار حذف مرفوض تطبيقًا.",
          en: "Owner/app/reports privileges/defaults, revoke PUBLIC, test app drop rejected.",
        },
        requirements: {
          ar: ["تسلسلات USAGE تطبيق.", "تقارير SELECT فقط."],
          en: ["App sequence USAGE.", "Reports SELECT only."],
        },
        hint: {
          ar: "ALTER DEFAULT PRIVILEGES مالك.",
          en: "ALTER DEFAULT PRIVILEGES owner.",
        },
        solution: {
          language: "sql",
          code: "GRANT USAGE ON SCHEMA app TO app_role, reporting_role;\nGRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA app TO app_role;\nGRANT SELECT ON app.orders TO reporting_role;\nREVOKE CREATE ON SCHEMA public FROM PUBLIC;",
          explanation: {
            ar: "حدود أدوار واضحة مستقبل افتراضيات.",
            en: "Clear role boundaries future defaults.",
          },
        },
      },
      {
        title: { ar: "تمرين: RLS حسابين", en: "Exercise: two-account RLS" },
        prompt: {
          ar: "سياسة طلبات مستأجر واختبار أ ضد ب قراءة وكتابة وحذف وإدخال وخطة فهرس.",
          en: "Tenant orders policy, A vs B read/write/delete/insert test, index plan.",
        },
        requirements: {
          ar: ["USING وWITH CHECK وFORCE.", "متغير معاملة محلي."],
          en: ["USING, WITH CHECK, FORCE.", "Transaction-local variable."],
        },
        hint: {
          ar: "set_config(..., true) محلي معاملة.",
          en: "set_config(..., true) transaction-local.",
        },
        solution: {
          language: "sql",
          code: "CREATE POLICY orders_tenant_isolation ON app.orders\n  USING (tenant_id = current_setting('app.tenant_id')::bigint)\n  WITH CHECK (tenant_id = current_setting('app.tenant_id')::bigint);\nALTER TABLE app.orders FORCE ROW LEVEL SECURITY;",
          explanation: {
            ar: "عزل قراءة وكتابة مالك أيضًا.",
            en: "Read/write isolation owner too.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مالك منفصل تطبيق محدود تقارير قراءة.",
      "صلاحيات دقيقة افتراضيات وسحب PUBLIC.",
      "RLS USING وWITH CHECK مستأجر مفهرس.",
      "متغير مصادقة خادم معاملة محلي.",
      "حسابان اختبار وBYPASSRLS استثناء مدقق.",
    ],
    takeawaysEn: [
      "Separate owner, limited app, read reports.",
      "Fine privileges, defaults, revoke PUBLIC.",
      "RLS USING/WITH CHECK indexed tenant.",
      "Server-auth transaction-local variable.",
      "Two-account test, BYPASSRLS audited exception.",
    ],
    glossary: [
      {
        term: "Role",
        definition: {
          ar: "دور دخول أو مجموعة صلاحيات.",
          en: "Login or permission group.",
        },
      },
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز لازم فقط.",
          en: "Only necessary privilege.",
        },
      },
      {
        term: "RLS",
        definition: {
          ar: "أمن صفّي سياسات صفوف.",
          en: "Row-level security policies.",
        },
      },
      {
        term: "BYPASSRLS",
        definition: {
          ar: "تجاوز أمن صفّي إداري.",
          en: "Admin row-security bypass.",
        },
      },
      {
        term: "Default privileges",
        definition: {
          ar: "صلاحيات كائنات مستقبلية مالك.",
          en: "Future owner-object privileges.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: tenant RLS\nBEGIN;\nSELECT set_config('app.tenant_id', '42', true);\nSELECT id, total, created_at FROM app.orders\nORDER BY created_at DESC LIMIT 20;\nCOMMIT;",
    quiz: [
      {
        questionAr: "تطبيق مالك جداول وRLS مفعلة بلا FORCE. خطر؟",
        questionEn: "App owns tables, RLS enabled no FORCE. Risk?",
        optionsAr: ["مالك يتجاوز سياسة افتراضيًا", "لا خطر", "بطء فقط", "فهرس"],
        optionsEn: [
          "Owner bypasses policy by default",
          "No risk",
          "Slowness only",
          "Index",
        ],
        answer: 0,
        explanationAr: "فصل مالك أو FORCE وتطبيق محدود.",
        explanationEn: "Separate owner or FORCE, limited app.",
      },
      {
        questionAr: "سياسة USING فقط وإدخال tenant آخر. نتيجة؟",
        questionEn: "USING only, insert other tenant. Result?",
        optionsAr: [
          "مرفوض دائمًا",
          "قد ينجح بلا WITH CHECK",
          "قراءة فقط تتأثر",
          "حذف",
        ],
        optionsEn: [
          "Always rejected",
          "May succeed without WITH CHECK",
          "Read only affected",
          "Delete",
        ],
        answer: 1,
        explanationAr: "WITH CHECK يمنع كتابة مستأجر آخر.",
        explanationEn: "WITH CHECK prevents writing other tenant.",
      },
      {
        questionAr: "متغير مستأجر من جسم طلب عميل. حكم؟",
        questionEn: "Tenant variable from client request body. Verdict?",
        optionsAr: [
          "مريح صحيح",
          "فهرس يحمي",
          "مهاجم يبدله؛ مصادقة خادم تضبط",
          "RLS تلغي",
        ],
        optionsEn: [
          "Convenient correct",
          "Index protects",
          "Attacker swaps; server auth sets",
          "RLS cancels",
        ],
        answer: 2,
        explanationAr: "هوية مستأجر مصدر مصادقة موثوق.",
        explanationEn: "Tenant identity trusted authentication source.",
      },
      {
        questionAr: "سياسة tenant بلا فهرس جدول ضخم. أثر؟",
        questionEn: "Tenant policy no index huge table. Effect?",
        optionsAr: ["أسرع", "لا أثر", "حذف", "تصفية مسح بطيئة؛ فهرس بداية"],
        optionsEn: [
          "Faster",
          "No effect",
          "Delete",
          "Slow scan filter; leading index",
        ],
        answer: 3,
        explanationAr: "شرط سياسة يحتاج فهرسًا كاستعلام.",
        explanationEn: "Policy predicate needs index like query.",
      },
    ],
  },
  {
    slug: "security-hardening-connections",
    titleAr:
      "تحصين الاتصالات (Connection Hardening): pg_hba وTLS وSCRAM وأسرار وحقن SQL",
    titleEn:
      "Connection hardening: pg_hba, TLS, SCRAM, secrets, and SQL injection",
    summaryAr:
      "دفاع طبقي قاعدة إنتاج: مصادقة pg_hba مضيف ومستخدم وقاعدة، TLS شهادات وتحقق، SCRAM كلمات، أسرار مدير وروابط، معاملات مربوطة ضد حقن، وتدقيق اتصال وتغيير. اختراق تطبيق لا يصبح قاعدة مفتوحة.",
    summaryEn:
      "Layered production database defense: pg_hba host/user/database authentication, TLS certificates/verification, SCRAM passwords, secret-manager credentials, bound parameters against injection, and connection/change auditing. App compromise does not become an open database.",
    duration: "60 دقيقة",
    source:
      "https://www.postgresql.org/docs/current/client-authentication.html",
    prerequisitesAr: [
      "أدوار وصلاحيات وRLS درس سابق.",
      "أمن ويب حقن SQL ومصادقة إن توفر.",
    ],
    prerequisitesEn: [
      "Roles, privileges, RLS previous lesson.",
      "Web security SQL injection/auth if available.",
    ],
    objectivesAr: [
      "pg_hba ترتيب قواعد مضيف مستخدم قاعدة طريقة.",
      "TLS تشفير وتحقق شهادة مضيف.",
      "SCRAM وشهادات عميل وأسرار تدوير.",
      "معاملات مربوطة وصلاحيات ضد حقن.",
      "تدقيق اتصال وDDL وتغيير صلاحيات.",
    ],
    objectivesEn: [
      "pg_hba rule order host/user/database/method.",
      "TLS encryption and host certificate verification.",
      "SCRAM, client certificates, secret rotation.",
      "Bound parameters and privileges against injection.",
      "Connection, DDL, privilege-change auditing.",
    ],
    explanationAr: [
      "pg_hba.conf قواعد مرتبة أول مطابقة تقرر: نوع اتصال محلي أو مضيف وSSL وقاعدة ومستخدم وعنوان وطريقة. trust بلا كلمة خطر إنتاج، وmd5 قديم، وscram-sha-256 حديث. قاعدة واسعة مبكرة تلغي ضيقة لاحقة فترتيب أمن.",
      "TLS يشفر نقلًا ويتحقق هوية خادم بشهادة وسلسلة واسم مضيف verify-full؛ sslmode=require وحده قد يقبل شهادة أي خادم وسيط. شهادات عميل مصادقة قوية خدمات، وتجديد وانتهاء مراقب.",
      "أسرار مدير أسرار أو بيئة نشر محقونة قصيرة عمر وتدوير دوري وطارئ، لا مستودع أو صورة أو سجل. حساب تطبيق لكل خدمة وبيئة يحد اختراقًا وتدويرًا مستقلًا.",
      "حقن SQL يمنع بمعاملات مربوطة مكتبة عميل لا لصق نص، وصلاحيات أقل امتياز تحد أثرًا، وRLS عزلًا. قوائم سماح معرفات ترتيب وجداول لا معاملات قيم لأن معرفات لا تربط.",
    ],
    explanationEn: [
      "pg_hba.conf ordered rules first match decides: local/host/SSL connection, database, user, address, method. trust no-password production danger, md5 old, scram-sha-256 modern. Broad early rule nullifies narrow later, so order is security.",
      "TLS encrypts transport and verifies server identity certificate/chain/hostname verify-full; sslmode=require alone may accept any intermediary certificate. Client certificates strong service authentication; renewal/expiry monitored.",
      "Secrets in secret manager or injected deployment environment, short-lived, periodic/emergency rotation, never repository/image/log. App account per service/environment bounds compromise and independent rotation.",
      "SQL injection prevented by client-library bound parameters, not text gluing; least privilege bounds impact, RLS isolates. Allowlist sort/table identifiers because identifiers cannot bind as values.",
    ],
    sections: [
      {
        title: { ar: "pg_hba ضيق مرتب", en: "Narrow ordered pg_hba" },
        paragraphs: {
          ar: [
            "اتصال تطبيق من شبكة خاصة لقاعدة store بدور app_role وSCRAM وSSL فقط، ورفض باقٍ أخير. محلي إداري peer أو شهادة بحسب نظام.",
            "إعادة تحميل pg_hba بعد تعديل واختبار اتصال مسموح ومرفوض، ونسخ إعدادات بإصدارات لا يدوي مجهول.",
          ],
          en: [
            "App connection private network to store as app_role SCRAM SSL only, reject rest last. Local admin peer/certificate by system.",
            "Reload pg_hba after edit, test allowed/rejected connections, version configuration not unknown manual.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# TYPE  DATABASE  USER      ADDRESS        METHOD\nhostssl store     app_role  10.0.0.0/24    scram-sha-256\nhostssl store     reporting 10.0.1.0/24    scram-sha-256\nlocal   all       postgres                 peer\nhost    all       all       0.0.0.0/0      reject",
          explanation: {
            ar: "مسموح ضيق SSL ورفض عام أخير.",
            en: "Narrow SSL allow, general reject last.",
          },
          expectedOutput: "pg_hba.conf rules in order",
        },
        table: {
          title: {
            ar: "قرار: طبقة دفاع لهذا الخطر؟",
            en: "Decision: defense layer for this threat?",
          },
          headers: {
            ar: ["الخطر", "الطبقة", "الضبط"],
            en: ["Threat", "Layer", "Control"],
          },
          rows: [
            {
              cellsAr: [
                "اتصال شبكة غريب",
                "pg_hba وجدار",
                "مضيف وقاعدة ودور ورفض",
              ],
              cellsEn: [
                "Strange network connection",
                "pg_hba/firewall",
                "Host/database/role/reject",
              ],
            },
            {
              cellsAr: [
                "تنصت أو وسيط",
                "TLS verify-full",
                "CA واسم مضيف شهادة",
              ],
              cellsEn: [
                "Eavesdrop/intermediary",
                "TLS verify-full",
                "CA/certificate hostname",
              ],
            },
            {
              cellsAr: [
                "كلمة مسربة مستودع",
                "مدير أسرار تدوير",
                "عمر قصير حساب خدمة",
              ],
              cellsEn: [
                "Leaked repo password",
                "Secret manager rotation",
                "Short-lived service account",
              ],
            },
            {
              cellsAr: [
                "حقن مدخل مستخدم",
                "معاملات مربوطة",
                "قائمة سماح معرفات",
              ],
              cellsEn: [
                "User-input injection",
                "Bound parameters",
                "Identifier allowlist",
              ],
            },
            {
              cellsAr: [
                "اختراق تطبيق واسع",
                "أقل امتياز وRLS",
                "دور محدود عزل مستأجر",
              ],
              cellsEn: [
                "Broad app compromise",
                "Least privilege/RLS",
                "Limited role tenant isolation",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: trust إنتاج ممنوع",
            en: "Security: no production trust",
          },
          body: {
            ar: "trust يقبل أي اتصال بلا كلمة ضمن قاعدة؛ تطوير معزول مؤقت فقط بوعي.",
            en: "trust accepts any connection no password within rule; isolated temporary dev only deliberately.",
          },
        },
      },
      {
        title: {
          ar: "TLS verify-full وشهادات",
          en: "TLS verify-full and certificates",
        },
        paragraphs: {
          ar: [
            "عميل يتحقق سلسلة CA واسم مضيف شهادة خادم، وخادم يطلب شهادة عميل خدمة حساسة. انتهاء شهادة عطل مجدول بمراقبة وتجديد آلي.",
            "مفاتيح خاصة صلاحيات مقيدة مالك خدمة قاعدة ونسخ مشفر، لا مستودع.",
          ],
          en: [
            "Client verifies CA chain and server certificate hostname; server requests client certificate for sensitive service. Certificate expiry is scheduled outage with monitoring/automated renewal.",
            "Private keys restricted permissions database service owner, encrypted backup, never repository.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'psql "host=db.internal dbname=store user=app_role sslmode=verify-full sslrootcert=/etc/ssl/ca.pem" -c "SELECT ssl, version FROM pg_stat_ssl WHERE pid = pg_backend_pid();"',
          explanation: {
            ar: "اتصال متحقق شهادة وفحص SSL جلسة.",
            en: "Verified-certificate connection and session SSL check.",
          },
          expectedOutput: "ssl = true",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: require لا تحقق هوية",
            en: "Warning: require does not verify identity",
          },
          body: {
            ar: "تشفير بلا تحقق مضيف يقبل وسيطًا بشهادة أخرى؛ verify-full إنتاج.",
            en: "Encryption without host verification accepts intermediary other certificate; verify-full production.",
          },
        },
      },
      {
        title: { ar: "حقن وتدقيق تغيير", en: "Injection and change auditing" },
        paragraphs: {
          ar: [
            "استعلام بريد معامل مربوط مكتبة، وترتيب من قائمة سماح معرفات ثابتة. دور تطبيق لا DDL ولا قراءة جداول حساسة بلا حاجة.",
            "تسجيل اتصال وانقطاع وDDL وصلاحيات وبيانات بطيئة بلا أسرار أو قيم حساسة، ومراجعة تنبيه تغيير دور خارق.",
          ],
          en: [
            "Email query library-bound parameter, sorting from fixed identifier allowlist. App role no DDL or sensitive-table reads without need.",
            "Log connection/disconnection, DDL, privileges, slow statements without secrets/sensitive values; alert superuser-role changes.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- application driver binds $1; never glue user text into SQL\nSELECT id, email FROM app.customers WHERE email = $1;\nALTER SYSTEM SET log_connections = 'on';\nALTER SYSTEM SET log_disconnections = 'on';\nSELECT pg_reload_conf();",
          explanation: {
            ar: "معامل مربوط وتدقيق اتصال بلا أسرار.",
            en: "Bound parameter and connection audit without secrets.",
          },
          expectedOutput: "pg_reload_conf = true",
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: امتداد تدقيق", en: "Tip: audit extension" },
          body: {
            ar: "pgAudit تدقيق جلسة وكائن مفصل عند امتثال، بكلفة وحجم سجل مضبوطين.",
            en: "pgAudit detailed session/object audit for compliance, tuned cost/log volume.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: 0.0.0.0 trust أو md5 واسع",
          en: "Mistake: broad 0.0.0.0 trust/md5",
        },
        body: {
          ar: "قاعدة مفتوحة مسح وكلمات ضعيفة؛ ضيق SSL SCRAM ورفض.",
          en: "Open database scanning/weak passwords; narrow SSL SCRAM reject.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ: لصق SQL مدخلًا", en: "Mistake: gluing SQL input" },
        body: {
          ar: "حقن يقرأ ويعدل بصلاحيات تطبيق؛ معاملات مربوطة دائمًا.",
          en: "Injection reads/modifies app privileges; bound parameters always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر صورة أو سجل",
          en: "Mistake: secret in image/log",
        },
        body: {
          ar: "نسخ تنتشر ولا تدور؛ مدير أسرار حقن وتدوير.",
          en: "Copies spread and do not rotate; secret-manager injection/rotation.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: pg_hba إنتاج", en: "Exercise: production pg_hba" },
        prompt: {
          ar: "قواعد تطبيق وتقارير شبكات خاصة SSL SCRAM وإداري محلي ورفض عام واختبار مسموح مرفوض.",
          en: "App/report private-network SSL SCRAM, local admin, general reject, allowed/rejected tests.",
        },
        requirements: {
          ar: ["ترتيب ضيق قبل رفض.", "لا trust إنتاج."],
          en: ["Narrow before reject.", "No production trust."],
        },
        hint: {
          ar: "hostssl قاعدة دور عنوان طريقة.",
          en: "hostssl database role address method.",
        },
        solution: {
          language: "sql",
          code: "hostssl store app_role 10.0.0.0/24 scram-sha-256\nhostssl store reporting 10.0.1.0/24 scram-sha-256\nlocal all postgres peer\nhost all all 0.0.0.0/0 reject",
          explanation: {
            ar: "أول مطابقة ضيقة ورفض أخير.",
            en: "First narrow match, reject last.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح حقن وترتيب",
          en: "Exercise: fix injection and sorting",
        },
        prompt: {
          ar: "استعلام بحث وترتيب ملصق مدخلًا يصلح معاملات مربوطة وقائمة سماح أعمدة واتجاه.",
          en: "Glued search/sort query fixed bound parameters and column/direction allowlist.",
        },
        requirements: {
          ar: ["قيمة $1 مربوطة.", "معرفات ثابتة مختارة كودًا."],
          en: ["Value bound $1.", "Fixed identifiers chosen in code."],
        },
        hint: {
          ar: "لا معامل لاسم عمود؛ خريطة سماح.",
          en: "No parameter for column name; allowlist map.",
        },
        solution: {
          language: "sql",
          code: "-- allowed sort keys in code: created_at, total, status\nSELECT id, total, created_at FROM app.orders\nWHERE customer_id = $1\nORDER BY created_at DESC LIMIT 20;",
          explanation: {
            ar: "قيمة مربوطة وترتيب ثابت آمن.",
            en: "Bound value, fixed safe sorting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "pg_hba أول مطابقة ضيق SSL SCRAM رفض أخير.",
      "TLS verify-full هوية لا تشفير فقط.",
      "أسرار مدير عمر قصير تدوير حساب خدمة.",
      "معاملات مربوطة حقن وقائمة معرفات.",
      "أقل امتياز وRLS وتدقيق طبقات دفاع.",
    ],
    takeawaysEn: [
      "pg_hba first-match narrow SSL SCRAM reject last.",
      "TLS verify-full identity, not encryption only.",
      "Secret manager short-lived rotation service account.",
      "Bound parameters injection, identifier allowlist.",
      "Least privilege, RLS, audit defense layers.",
    ],
    glossary: [
      {
        term: "pg_hba.conf",
        definition: {
          ar: "مصادقة مضيف قاعدة مستخدم طريقة.",
          en: "Host/database/user/method authentication.",
        },
      },
      {
        term: "SCRAM",
        definition: {
          ar: "مصادقة كلمة حديثة تحدي استجابة.",
          en: "Modern challenge-response password auth.",
        },
      },
      {
        term: "verify-full",
        definition: {
          ar: "TLS تحقق CA واسم مضيف.",
          en: "TLS CA/hostname verification.",
        },
      },
      {
        term: "Bound parameter",
        definition: {
          ar: "معامل مربوط قيمة لا نص SQL.",
          en: "Value parameter, not SQL text.",
        },
      },
      {
        term: "pgAudit",
        definition: {
          ar: "امتداد تدقيق جلسة وكائن.",
          en: "Session/object audit extension.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: hardened connection check\nSELECT usename, datname, client_addr, ssl, version\nFROM pg_stat_activity a\nLEFT JOIN pg_stat_ssl s ON s.pid = a.pid\nWHERE a.pid = pg_backend_pid();\nSELECT id, email FROM app.customers WHERE email = $1;",
    quiz: [
      {
        questionAr: "قاعدة واسعة trust قبل ضيقة SCRAM. نتيجة؟",
        questionEn: "Broad trust before narrow SCRAM. Result?",
        optionsAr: [
          "أول مطابقة واسعة تلغي ضيقة",
          "ضيقة تفوز",
          "ترتيب لا يهم",
          "TLS يصلح",
        ],
        optionsEn: [
          "First broad match nullifies narrow",
          "Narrow wins",
          "Order irrelevant",
          "TLS fixes",
        ],
        answer: 0,
        explanationAr: "pg_hba أول مطابقة تقرر.",
        explanationEn: "pg_hba first match decides.",
      },
      {
        questionAr: "sslmode=require شهادة وسيط أخرى. خطر؟",
        questionEn: "sslmode=require other intermediary certificate. Risk?",
        optionsAr: [
          "لا تشفير",
          "هوية غير متحقق وسيط مقبول",
          "كلمة مكشوفة دائمًا",
          "RLS تلغي",
        ],
        optionsEn: [
          "No encryption",
          "Identity unverified intermediary accepted",
          "Password always exposed",
          "RLS cancels",
        ],
        answer: 1,
        explanationAr: "verify-full CA واسم مضيف.",
        explanationEn: "verify-full CA/hostname.",
      },
      {
        questionAr: "ترتيب عمود من مستخدم معامل $1. صحيح؟",
        questionEn: "Sort column from user as $1. Correct?",
        optionsAr: [
          "نعم مربوط",
          "لصق آمن",
          "معرف لا يربط؛ قائمة سماح ثابتة",
          "حذف ترتيب",
        ],
        optionsEn: [
          "Yes bound",
          "Gluing safe",
          "Identifier cannot bind; fixed allowlist",
          "Remove sort",
        ],
        answer: 2,
        explanationAr: "قيم تربط ومعرفات سماح كود.",
        explanationEn: "Values bind, identifiers code allowlist.",
      },
      {
        questionAr: "سر قاعدة بصورة حاوية منشورة. إجراء؟",
        questionEn: "Database secret in published container image. Action?",
        optionsAr: [
          "حذف صورة فقط",
          "تجاهل خاص",
          "إخفاء وسم",
          "تدوير سر فورًا وإزالة وبناء حقن مدير",
        ],
        optionsEn: [
          "Delete image only",
          "Ignore private",
          "Hide tag",
          "Rotate secret now, remove, manager injection",
        ],
        answer: 3,
        explanationAr: "منشور مسرب تدوير أولًا.",
        explanationEn: "Published leaked, rotate first.",
      },
    ],
  },
  {
    slug: "backup-restore-point-in-time-recovery",
    titleAr:
      "النسخ الاحتياطي (Backup) والاستعادة (Restore) وPITR: أهداف RPO وRTO وتمارين استعادة مجربة",
    titleEn:
      "Backup, restore, and PITR: RPO/RTO goals and tested recovery drills",
    summaryAr:
      "نسخة لا تُستعاد وهم: pg_dump منطقي وpg_restore متوازٍ، نسخة أساسية فيزيائية وأرشفة WAL واستعادة لحظة زمنية، تشفير واحتفاظ وخارج موقع، وتمارين زمن استعادة مقاس. تحمي متجرًا من حذف وفساد وفقد خادم.",
    summaryEn:
      "An unrestored backup is illusion: logical pg_dump and parallel pg_restore, physical base backup, WAL archiving and point-in-time recovery, encryption/retention/offsite, and measured restore drills. Protect a store from deletion, corruption, and server loss.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/backup.html",
    prerequisitesAr: ["تشغيل وأدوار وأمن اتصال.", "معاملات وWAL تمهيد MVCC."],
    prerequisitesEn: [
      "Operations, roles, connection security.",
      "Transactions and WAL from MVCC introduction.",
    ],
    objectivesAr: [
      "RPO وRTO قرار منتج ونسخ يناسبهما.",
      "pg_dump صيغ وpg_restore متوازٍ وانتقائي.",
      "نسخة أساسية وأرشفة WAL وPITR لحظة.",
      "تشفير واحتفاظ وخارج موقع وصلاحيات نسخ.",
      "تمرين استعادة زمن وتحقق بيانات دوري.",
    ],
    objectivesEn: [
      "RPO/RTO product decision and fitting backup.",
      "pg_dump formats and parallel/selective pg_restore.",
      "Base backup, WAL archiving, PITR moment.",
      "Encryption, retention, offsite, backup privileges.",
      "Restore drill timing and periodic data verification.",
    ],
    explanationAr: [
      "RPO أقصى فقد بيانات زمنيًا مقبول وRTO أقصى زمن عودة خدمة؛ نسخ يومي RPO يوم وPITR دقائق. قرار كلفة ومخاطر منتج يسبق أداة، ونسخة على خادم نفسه لا تحمي فقد خادم أو فدية.",
      "pg_dump منطقي SQL أو أرشيف مخصص مرن استعادة انتقائية ومتوازية وترقية إصدار، لكنه لقطة قاعدة لا عنقود كامل أدوار وإعدادات، وبطيء ضخمًا. pg_dumpall أدوار ومساحات أو إدارة منفصلة موثقة.",
      "فيزيائي نسخة أساسية ملفات عنقود وأرشفة WAL مستمرة تعيد تشغيل تغييرات حتى لحظة قبل حذف كارثي PITR. أرشيف فاشل يملأ قرص WAL ويوقف خدمة؛ مراقبة أرشفة ومساحة وتنبيه شرط.",
      "تشفير نسخ وأرشيف ومفاتيح منفصلة واحتفاظ أجيال وخارج موقع وصلاحية حذف محدودة ضد فدية. تمرين استعادة بيئة معزولة زمن وفحص صفوف وقيود وتطبيق؛ نسخة ناجحة إنشاء لا تعني قابلة استعادة.",
    ],
    explanationEn: [
      "RPO maximum acceptable data-loss time, RTO maximum service-return time; daily backup RPO a day, PITR minutes. Product cost/risk decision precedes tool; backup on same server does not protect server loss/ransomware.",
      "Logical pg_dump SQL/custom archive flexible selective/parallel restore and version upgrade, but database snapshot not full cluster roles/settings, slow huge. pg_dumpall roles/tablespaces or separate documented management.",
      "Physical base backup cluster files plus continuous WAL archiving replays changes to moment before catastrophic deletion PITR. Failed archiving fills WAL disk and stops service; archive/space monitoring and alerting required.",
      "Encrypt backups/archive, separate keys, generational retention, offsite, limited delete privilege against ransomware. Restore drill isolated environment timing and row/constraint/app checks; successful creation does not mean restorable.",
    ],
    sections: [
      {
        title: {
          ar: "منطقي مخصص واستعادة متوازية",
          en: "Custom logical and parallel restore",
        },
        paragraphs: {
          ar: [
            "صيغة مخصصة مضغوطة قائمة محتويات وانتقاء جداول وتوازي استعادة. نسخ متسق لقطة معاملة دون قفل كتابة طويل، لكن زمن وحجم ضخم.",
            "استعادة قاعدة جديدة وفحص قبل تبديل تطبيق؛ لا فوق إنتاج وحيد بلا تراجع.",
          ],
          en: [
            "Custom compressed format contents list, table selection, parallel restore. Consistent transaction snapshot without long write lock, but huge time/size.",
            "Restore to new database and verify before app switch; never over sole production without rollback.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'pg_dump --format=custom --compress=9 --file=store-2026-12-28.dump \\\n  "host=db.internal dbname=store user=backup_role"\npg_restore --list store-2026-12-28.dump | head\ncreatedb store_restore_test\npg_restore --dbname=store_restore_test --jobs=4 --exit-on-error store-2026-12-28.dump',
          explanation: {
            ar: "نسخ مخصص وقائمة واستعادة متوازية اختبار.",
            en: "Custom dump, list, parallel test restore.",
          },
          expectedOutput: "pg_restore completed without errors",
        },
        table: {
          title: {
            ar: "قرار: نسخ بحسب RPO وRTO",
            en: "Decision: backup by RPO/RTO",
          },
          headers: {
            ar: ["الهدف", "الآلية", "المقايضة"],
            en: ["Goal", "Mechanism", "Tradeoff"],
          },
          rows: [
            {
              cellsAr: [
                "نقل وانتقاء وترقية",
                "pg_dump مخصص",
                "بطيء ضخم لا عنقود",
              ],
              cellsEn: [
                "Move/select/upgrade",
                "Custom pg_dump",
                "Slow huge, not cluster",
              ],
            },
            {
              cellsAr: [
                "فقد دقائق لحظة كارثة",
                "أساسية وWAL PITR",
                "تشغيل أرشيف مراقبة",
              ],
              cellsEn: [
                "Minutes loss disaster moment",
                "Base/WAL PITR",
                "Archive operations monitoring",
              ],
            },
            {
              cellsAr: [
                "عودة سريعة خادم فقد",
                "نسخة جاهزة أو نسخ متماثل",
                "كلفة بنية واتساق",
              ],
              cellsEn: [
                "Fast return server loss",
                "Standby/replication",
                "Infrastructure/consistency cost",
              ],
            },
            {
              cellsAr: [
                "فدية حذف نسخ",
                "خارج موقع غير قابل حذف",
                "احتفاظ ومفاتيح منفصلة",
              ],
              cellsEn: [
                "Ransomware backup deletion",
                "Immutable offsite",
                "Retention/separate keys",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: دور نسخ محدود", en: "Tip: limited backup role" },
          body: {
            ar: "pg_read_all_data أو صلاحيات قراءة محددة لا خارق يومي نسخ.",
            en: "pg_read_all_data or specific read privileges, not daily superuser backup.",
          },
        },
      },
      {
        title: { ar: "أساسية وWAL وPITR", en: "Base backup, WAL, PITR" },
        paragraphs: {
          ar: [
            "pg_basebackup نسخة عنقود متسقة بث WAL أو أرشيف، واستعادة ملفات وإعداد استرداد هدف زمني أو معاملة أو نقطة مسماة ثم ترقية.",
            "نقطة استعادة مسماة قبل ترحيل خطر تتيح هدفًا دقيقًا، لكن PITR يفقد ما بعد هدف قصدًا ويحتاج قرار عمل.",
          ],
          en: [
            "pg_basebackup consistent cluster with WAL streaming/archive; restore files and recovery target time/transaction/named point then promote.",
            "Named restore point before risky migration gives precise target, but PITR intentionally loses after target and needs business decision.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "pg_basebackup --host=db.internal --username=backup_role \\\n  --pgdata=/backups/base-2026-12-28 --format=tar --gzip --wal-method=stream\n# recovery configuration on restored copy:\n# restore_command = 'cp /archive/%f %p'\n# recovery_target_time = '2026-12-28 03:59:00+02'\n# recovery_target_action = 'promote'",
          explanation: {
            ar: "أساسية بث WAL وهدف زمني قبل كارثة.",
            en: "Base WAL stream and pre-disaster time target.",
          },
          expectedOutput: "base backup completed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أرشفة فاشلة قرص",
            en: "Warning: failed archiving disk",
          },
          body: {
            ar: "WAL لا يحذف قبل أرشفة فيمتلئ قرص ويتوقف خادم؛ تنبيه فشل ومساحة.",
            en: "WAL not deleted before archiving, disk fills server stops; failure/space alerts.",
          },
        },
      },
      {
        title: { ar: "تمرين استعادة مقاس", en: "Measured restore drill" },
        paragraphs: {
          ar: [
            "جدول شهري بيئة معزولة: زمن نسخة لخدمة وفحص عدد طلبات وإجمالي وقيود وتسجيل تطبيق وRLS. فشل تمرين اكتشاف رخيص قبل كارثة.",
            "احتفاظ يومي أسبوعي شهري وخارج موقع مشفر وحذف مقيد، واختبار مفتاح تشفير استعادة لا نسخة فقط.",
          ],
          en: [
            "Monthly isolated drill: backup-to-service time, order count/total, constraints, app login, RLS checks. Drill failure is cheap discovery before disaster.",
            "Daily/weekly/monthly retention, encrypted offsite, restricted delete, test encryption key recovery not backup only.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "psql store_restore_test -v ON_ERROR_STOP=1 <<'SQL'\nSELECT COUNT(*) AS orders, COALESCE(SUM(total),0) AS revenue FROM app.orders;\nSELECT COUNT(*) AS orphan_items FROM app.order_items oi\nLEFT JOIN app.orders o ON o.id = oi.order_id WHERE o.id IS NULL;\nSQL",
          explanation: {
            ar: "فحص أعداد وإجمالي ويتامى بعد استعادة.",
            en: "Count/total/orphan checks after restore.",
          },
          expectedOutput: "orphan_items = 0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نسخة إعدادات وأدوار",
            en: "Note: settings and roles backup",
          },
          body: {
            ar: "قاعدة وحدها لا تعيد أدوارًا وشهادات وإعدادات وجدولة؛ وثّق وانسخ بنية تشغيل.",
            en: "Database alone does not restore roles/certificates/settings/schedules; document/backup operations structure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخة على خادم نفسه فقط",
          en: "Mistake: backup only same server",
        },
        body: {
          ar: "فقد أو فدية يأخذ أصل ونسخة؛ خارج موقع مشفر.",
          en: "Loss/ransomware takes original/backup; encrypted offsite.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نجاح إنشاء بلا استعادة",
          en: "Mistake: creation success no restore",
        },
        body: {
          ar: "فساد ومفتاح وصلاحيات تكتشف كارثة؛ تمرين دوري مقاس.",
          en: "Corruption/key/permissions discovered disaster; measured periodic drill.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرشفة WAL بلا مراقبة",
          en: "Mistake: WAL archiving unmonitored",
        },
        body: {
          ar: "فشل يملأ قرصًا ويوقف خدمة؛ تنبيه ومساحة.",
          en: "Failure fills disk stops service; alert/space.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منطقي واستعادة اختبار",
          en: "Exercise: logical test restore",
        },
        prompt: {
          ar: "نسخة مخصصة قاعدة متجر واستعادة جديدة متوازية وفحص أعداد وقيود وزمن.",
          en: "Custom store backup, parallel new restore, count/constraint/time checks.",
        },
        requirements: {
          ar: ["exit-on-error.", "لا فوق إنتاج."],
          en: ["exit-on-error.", "Not over production."],
        },
        hint: {
          ar: "pg_dump -Fc وpg_restore -j.",
          en: "pg_dump -Fc and pg_restore -j.",
        },
        solution: {
          language: "sql",
          code: "pg_dump --format=custom --file=store.dump store\ncreatedb store_restore_test\npg_restore --dbname=store_restore_test --jobs=4 --exit-on-error store.dump",
          explanation: {
            ar: "استعادة اختبار متوازية أخطاء صريحة.",
            en: "Parallel test restore explicit errors.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة PITR حذف",
          en: "Exercise: PITR deletion plan",
        },
        prompt: {
          ar: "حذف طلبات 04:00 خطة أساسية وأرشيف وهدف 03:59 وفحص وتبديل وتراجع.",
          en: "Orders deleted 04:00 plan base/archive, 03:59 target, verify/switch/rollback.",
        },
        requirements: {
          ar: ["RPO وRTO معلنان.", "فقد بعد هدف قرار موثق."],
          en: ["Declared RPO/RTO.", "Post-target loss documented decision."],
        },
        hint: {
          ar: "recovery_target_time قبل حذف.",
          en: "recovery_target_time before deletion.",
        },
        solution: {
          language: "sql",
          code: "# restore base backup to isolated host\n# restore_command copies archived WAL\n# recovery_target_time = '2026-12-28 03:59:00+02'\n# verify counts, then promote and switch app connection",
          explanation: {
            ar: "لحظة قبل كارثة فحص قبل تبديل.",
            en: "Pre-disaster moment verify before switch.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RPO وRTO قرار يسبق أداة نسخ.",
      "منطقي مرن انتقائي وأساسية WAL لحظة PITR.",
      "أرشفة مراقبة قرص فشل خطر خدمة.",
      "مشفر خارج موقع احتفاظ حذف مقيد.",
      "تمرين استعادة مقاس فحص تطبيق دوري.",
    ],
    takeawaysEn: [
      "RPO/RTO decision precedes backup tool.",
      "Logical flexible selective; base/WAL PITR moment.",
      "Archive monitored; failure disk service risk.",
      "Encrypted offsite retention restricted delete.",
      "Measured restore drill app checks periodic.",
    ],
    glossary: [
      {
        term: "RPO",
        definition: {
          ar: "أقصى فقد بيانات زمني مقبول.",
          en: "Maximum acceptable data-loss time.",
        },
      },
      {
        term: "RTO",
        definition: {
          ar: "أقصى زمن عودة خدمة.",
          en: "Maximum service-return time.",
        },
      },
      {
        term: "WAL",
        definition: {
          ar: "سجل كتابة مسبقة تغييرات.",
          en: "Write-ahead log changes.",
        },
      },
      {
        term: "PITR",
        definition: {
          ar: "استعادة لحظة زمنية هدف.",
          en: "Point-in-time recovery target.",
        },
      },
      {
        term: "Base backup",
        definition: {
          ar: "نسخة فيزيائية أساسية عنقود.",
          en: "Physical cluster base backup.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: restore verification\nSELECT COUNT(*) AS orders, COALESCE(SUM(total), 0) AS revenue\nFROM app.orders;\nSELECT COUNT(*) AS orphan_items\nFROM app.order_items oi\nLEFT JOIN app.orders o ON o.id = oi.order_id\nWHERE o.id IS NULL;",
    quiz: [
      {
        questionAr: "فقد مقبول خمس دقائق وعودة ساعة. آلية؟",
        questionEn: "Acceptable loss five minutes, return one hour. Mechanism?",
        optionsAr: [
          "أساسية وWAL PITR وتمرين",
          "يومي منطقي فقط",
          "نسخة خادم نفسه",
          "لا نسخ",
        ],
        optionsEn: [
          "Base/WAL PITR and drill",
          "Daily logical only",
          "Same-server backup",
          "No backup",
        ],
        answer: 0,
        explanationAr: "PITR لحظة دقائق واستعادة مقاسة RTO.",
        explanationEn: "PITR minutes moment, measured restore RTO.",
      },
      {
        questionAr: "نسخ ينجح ليلًا ولم تستعد أبدًا. حكم؟",
        questionEn: "Backup succeeds nightly never restored. Verdict?",
        optionsAr: [
          "مضمون",
          "وهم حتى تمرين استعادة فحص",
          "أسرع",
          "مشفر تلقائيًا",
        ],
        optionsEn: [
          "Guaranteed",
          "Illusion until restore drill checks",
          "Faster",
          "Automatically encrypted",
        ],
        answer: 1,
        explanationAr: "قابلية استعادة تثبت تمرينًا فقط.",
        explanationEn: "Restorability proven only by drill.",
      },
      {
        questionAr: "أرشفة WAL فاشلة أيام. خطر؟",
        questionEn: "WAL archiving failing days. Risk?",
        optionsAr: ["لا شيء", "أداء أسرع", "قرص يمتلئ خادم يتوقف", "RLS"],
        optionsEn: [
          "Nothing",
          "Faster performance",
          "Disk fills server stops",
          "RLS",
        ],
        answer: 2,
        explanationAr: "WAL محتجَز حتى أرشفة ناجحة.",
        explanationEn: "WAL retained until successful archiving.",
      },
      {
        questionAr: "جدول واحد من نسخة وترقية إصدار. أداة؟",
        questionEn: "One table from backup and version upgrade. Tool?",
        optionsAr: [
          "فيزيائية فقط",
          "BRIN",
          "NOTIFY",
          "pg_dump مخصص pg_restore انتقائي",
        ],
        optionsEn: [
          "Physical only",
          "BRIN",
          "NOTIFY",
          "Custom pg_dump selective pg_restore",
        ],
        answer: 3,
        explanationAr: "منطقي مرن انتقاء وترقية.",
        explanationEn: "Logical flexible selection/upgrade.",
      },
    ],
  },
  {
    slug: "replication-high-availability",
    titleAr:
      "النسخ المتماثل (Replication) والتوفر العالي (High Availability): بث فيزيائي ومنطقي وتجاوز فشل",
    titleEn:
      "Replication and high availability: physical/logical streaming and failover",
    summaryAr:
      "توفر بلا وهم صفر فقد: بث فيزيائي نسخة جاهزة وتزامن اختياري وتأخر وفتحات، منطقي جداول وترقية، تجاوز فشل تلقائي إجماع ومنع انقسام دماغ، وقراءات نسخ باتساق متأخر. تصميم متجر يتحمل فقد خادم.",
    summaryEn:
      "Availability without zero-loss illusion: physical streaming standby, optional synchrony, lag and slots, logical tables/upgrades, automated failover consensus and split-brain prevention, replica reads with eventual consistency. Store design surviving server loss.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/high-availability.html",
    prerequisitesAr: [
      "نسخ وWAL وPITR درس سابق.",
      "أدوار وأمن اتصال ومراقبة أساسية.",
    ],
    prerequisitesEn: [
      "Backup, WAL, PITR previous lesson.",
      "Roles, connection security, basic monitoring.",
    ],
    objectivesAr: [
      "بث فيزيائي نسخة جاهزة قراءة فقط.",
      "تزامن وتأخر وفتحات نسخ مخاطر قرص.",
      "منطقي نشر واشتراك جداول وترقية.",
      "تجاوز فشل إجماع ومنع انقسام دماغ.",
      "قراءات نسخة اتساق وتوجيه تطبيق.",
    ],
    objectivesEn: [
      "Physical streaming read-only standby.",
      "Synchrony, lag, replication slots disk risks.",
      "Logical publication/subscription tables/upgrades.",
      "Failover consensus and split-brain prevention.",
      "Replica reads consistency and app routing.",
    ],
    explanationAr: [
      "فيزيائي يبث WAL من أساسي لنسخة جاهزة مطابقة عنقود، قراءة فقط ساخنة، وتجاوز بترقية نسخة. غير متزامن سريع قد يفقد معاملات أخيرة عند فقد أساسي، ومتزامن ينتظر تأكيد نسخة فيقل فقد ويزيد زمن كتابة واعتماد توفر.",
      "فتحة نسخ (Replication Slot) تحتفظ WAL حتى نسخة تستهلكه فلا فجوة، لكن نسخة ميتة تملأ قرص أساسي. مراقبة تأخر بايت وزمن وفتحات ومساحة وتنبيه وإسقاط مدروس نسخة مهجورة.",
      "منطقي ينشر جداول مختارة ويشترك هدف قابل كتابة وترقية إصدار وتحويل بيانات، بقيود مفاتيح أساسية تحديث وحذف وDDL لا ينسخ تلقائيًا. مناسب ترحيل وتكامل لا نسخة عنقود مطابقة.",
      "تجاوز تلقائي يحتاج إجماعًا وشهودًا وعزل أساسي قديم Fencing حتى لا كاتبان انقسام دماغ، وأدوات Patroni وetcd نمط شائع. اختبار تجاوز فعلي زمن وفقد وتطبيق إعادة اتصال؛ مخطط لم يختبر أمل.",
    ],
    explanationEn: [
      "Physical streams WAL primary to identical cluster standby, hot read-only, failover by promoting standby. Asynchronous fast may lose last transactions on primary loss; synchronous waits standby confirmation reducing loss, increasing write latency/availability dependency.",
      "Replication slot retains WAL until standby consumes it, no gap, but dead standby fills primary disk. Monitor lag bytes/time, slots, space, alert and deliberately drop abandoned standby.",
      "Logical publishes selected tables, subscribing writable target, version upgrades/data transformation, with primary-key update/delete constraints and DDL not auto-replicated. Fits migration/integration, not identical cluster standby.",
      "Automated failover needs consensus, witness, fencing old primary so no two writers split-brain; Patroni/etcd common pattern. Test actual failover time/loss/app reconnect; untested diagram is hope.",
    ],
    sections: [
      {
        title: { ar: "جاهزة فيزيائية وتأخر", en: "Physical standby and lag" },
        paragraphs: {
          ar: [
            "نسخة أساسية بث مستمر وفتحة واتصال نسخ دور محدود SSL. قراءات تقارير عليها تخفف أساسيًا باتساق متأخر معلن.",
            "تأخر زمني وبيانات pg_stat_replication ومساحة فتحة تنبيه قبل قرص أو فقد RPO.",
          ],
          en: [
            "Base backup continuous streaming, slot, limited replication role SSL connection. Report reads on it relieve primary with declared eventual consistency.",
            "Time/data lag pg_stat_replication and slot space alert before disk/RPO breach.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT application_name, state, sync_state,\n       pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn)) AS replay_lag_bytes,\n       replay_lag\nFROM pg_stat_replication;\nSELECT slot_name, active,\n       pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn)) AS retained_wal\nFROM pg_replication_slots;",
          explanation: {
            ar: "تأخر نسخة وWAL محتجَز فتحات.",
            en: "Standby lag and slot-retained WAL.",
          },
          expectedOutput: "streaming | async | replay_lag",
        },
        table: {
          title: {
            ar: "قرار: نسخ لهذا الهدف؟",
            en: "Decision: replication for this goal?",
          },
          headers: {
            ar: ["الهدف", "النوع", "المقايضة"],
            en: ["Goal", "Type", "Tradeoff"],
          },
          rows: [
            {
              cellsAr: ["جاهزة تجاوز عنقود", "فيزيائي بث", "مطابق قراءة فقط"],
              cellsEn: [
                "Cluster failover standby",
                "Physical streaming",
                "Identical read-only",
              ],
            },
            {
              cellsAr: [
                "ترقية وجداول مختارة",
                "منطقي نشر اشتراك",
                "DDL يدوي مفاتيح",
              ],
              cellsEn: [
                "Upgrade selected tables",
                "Logical pub/sub",
                "Manual DDL keys",
              ],
            },
            {
              cellsAr: [
                "فقد شبه صفر كتابة",
                "فيزيائي متزامن نصاب",
                "زمن وتوفر اعتماد",
              ],
              cellsEn: [
                "Near-zero write loss",
                "Synchronous quorum physical",
                "Latency/availability dependency",
              ],
            },
            {
              cellsAr: [
                "تقارير تخفيف أساسي",
                "قراءة نسخة متأخرة",
                "اتساق غير لحظي",
              ],
              cellsEn: [
                "Relieve primary reports",
                "Lagged replica reads",
                "Non-live consistency",
              ],
            },
            {
              cellsAr: [
                "كارثة منطقة",
                "نسخة منطقة أخرى ونسخ",
                "تأخر وكلفة شبكة",
              ],
              cellsEn: [
                "Region disaster",
                "Cross-region replica/backup",
                "Lag/network cost",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تحذير: فتحة ميتة قرص", en: "Warning: dead slot disk" },
          body: {
            ar: "نسخة متوقفة وفتحة نشطة احتفاظ WAL حتى امتلاء أساسي؛ تنبيه وإسقاط مدروس.",
            en: "Stopped standby active slot retains WAL until primary fills; alert deliberate drop.",
          },
        },
      },
      {
        title: { ar: "منطقي ترحيل جداول", en: "Logical table migration" },
        paragraphs: {
          ar: [
            "نشر طلبات ومنتجات اشتراك هدف إصدار أحدث، مزامنة أولى ثم تغييرات، DDL منسق يدويًا وقيود مفاتيح. قطع ترحيل قصير تحقق عد وإجمالي.",
            "تسلسلات وهوية لا تنسخ قيمًا تلقائيًا منطقيًا؛ ضبط بعد قطع حتى لا تصادم مفاتيح.",
          ],
          en: [
            "Publish orders/products, subscribe newer-version target, initial sync then changes, coordinated manual DDL and key constraints. Short migration cutover verify count/total.",
            "Sequences/identity values not auto-replicated logically; set after cutover to avoid key collisions.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE PUBLICATION store_pub FOR TABLE app.orders, app.products;\n-- on target:\n-- CREATE SUBSCRIPTION store_sub CONNECTION 'host=primary dbname=store user=repl_role'\n--   PUBLICATION store_pub;",
          explanation: {
            ar: "نشر جداول مختارة اشتراك هدف ترحيل.",
            en: "Publish selected tables target subscription migration.",
          },
          expectedOutput: "CREATE PUBLICATION",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: DDL لا ينسخ منطقيًا",
            en: "Note: logical DDL not replicated",
          },
          body: {
            ar: "تغيير مخطط ينسق مصدرًا وهدفًا ترتيبًا متوافقًا قبل بيانات.",
            en: "Schema change coordinated source/target compatible order before data.",
          },
        },
      },
      {
        title: { ar: "تجاوز فشل مختبر", en: "Tested failover" },
        paragraphs: {
          ar: [
            "كشف فشل أساسي إجماع وترقية أحدث نسخة وعزل قديم وتوجيه تطبيق اسم خدمة أو مجمع، ونسخة جديدة من قديم بعد عودة. زمن وفقد مقاسان تمرين دوري.",
            "متزامن نسخة واحدة قد يوقف كتابة عند فقدها؛ نصاب متزامن متعدد وسياسة توفر مقابل فقد قرار منتج.",
          ],
          en: [
            "Detect primary failure consensus, promote newest standby, fence old, route app service name/pooler, rebuild old as standby on return. Time/loss measured periodic drill.",
            "Single synchronous standby may stop writes when lost; multi-standby quorum and availability-vs-loss policy product decision.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT pg_is_in_recovery() AS is_standby,\n       pg_last_wal_receive_lsn(), pg_last_wal_replay_lsn(),\n       pg_last_xact_replay_timestamp();",
          explanation: {
            ar: "حالة نسخة وآخر إعادة وتوقيت تأخر.",
            en: "Standby state, last replay, lag timestamp.",
          },
          expectedOutput: "is_standby = true",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: دور نسخ محدود",
            en: "Security: limited replication role",
          },
          body: {
            ar: "REPLICATION صلاحية قوية اتصال SSL شبكة خاصة وأسرار مدير وتدوير.",
            en: "REPLICATION powerful privilege, SSL private network, secret manager rotation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: غير متزامن صفر فقد وهم",
          en: "Mistake: async zero-loss illusion",
        },
        body: {
          ar: "أساسي يفقد أخيرة لم تصل نسخة؛ RPO معلن وتزامن قرار.",
          en: "Primary loses last not reached standby; declared RPO/synchrony decision.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاوز بلا عزل قديم",
          en: "Mistake: failover without fencing old",
        },
        body: {
          ar: "كاتبان انقسام دماغ بيانات متباعدة؛ إجماع وعزل.",
          en: "Two writers split-brain divergent data; consensus/fencing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة نسخة قرار لحظي",
          en: "Mistake: replica read live decision",
        },
        body: {
          ar: "تأخر يرى مخزونًا قديمًا بيع زائد؛ أساسي لحظي.",
          en: "Lag sees old stock oversell; primary for live.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مراقبة تأخر وفتحة",
          en: "Exercise: lag and slot monitoring",
        },
        prompt: {
          ar: "استعلام تأخر نسخ وWAL فتحات وعتبات تنبيه وإجراء نسخة ميتة.",
          en: "Replication lag/slot WAL query, alert thresholds, dead standby action.",
        },
        requirements: {
          ar: ["بايت وزمن تأخر.", "مساحة محتجزة."],
          en: ["Lag bytes/time.", "Retained space."],
        },
        hint: {
          ar: "pg_stat_replication وslots.",
          en: "pg_stat_replication and slots.",
        },
        solution: {
          language: "sql",
          code: "SELECT application_name, state, sync_state, replay_lag\nFROM pg_stat_replication;\nSELECT slot_name, active FROM pg_replication_slots;",
          explanation: {
            ar: "تأخر وفتحات مراقبة تنبيه مبكر.",
            en: "Lag/slots early-alert monitoring.",
          },
        },
      },
      {
        title: { ar: "تمرين: تجاوز مختبر", en: "Exercise: failover drill" },
        prompt: {
          ar: "خطة إيقاف أساسي تمرين وترقية وعزل وتوجيه تطبيق وقياس زمن وفقد وعودة نسخة.",
          en: "Drill stop primary, promote, fence, route app, measure time/loss, return standby.",
        },
        requirements: {
          ar: ["إجماع وعزل قديم.", "RPO وRTO مقاسان."],
          en: ["Consensus/fence old.", "Measured RPO/RTO."],
        },
        hint: {
          ar: "اسم خدمة لا عنوان خادم تطبيق.",
          en: "Service name not server address in app.",
        },
        solution: {
          language: "sql",
          code: "SELECT pg_is_in_recovery(), pg_last_xact_replay_timestamp();\n-- promote newest standby, fence old primary, switch service endpoint,\n-- verify app writes, rebuild old primary as standby",
          explanation: {
            ar: "تجاوز مقاس لا مخطط أمل.",
            en: "Measured failover, not hope diagram.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فيزيائي جاهزة مطابقة وتجاوز ترقية.",
      "غير متزامن فقد أخيرة ومتزامن زمن توفر.",
      "فتحات احتفاظ WAL مراقبة قرص.",
      "منطقي جداول ترقية DDL يدوي مفاتيح.",
      "إجماع عزل اختبار تجاوز انقسام دماغ منع.",
    ],
    takeawaysEn: [
      "Physical identical standby failover promotion.",
      "Async last loss, synchronous latency/availability.",
      "Slots retain WAL disk monitoring.",
      "Logical tables upgrade manual DDL keys.",
      "Consensus/fencing/tested failover split-brain prevention.",
    ],
    glossary: [
      {
        term: "Standby",
        definition: {
          ar: "نسخة جاهزة قراءة بث WAL.",
          en: "Read standby WAL streaming.",
        },
      },
      {
        term: "Replication slot",
        definition: {
          ar: "فتحة احتفاظ WAL نسخة.",
          en: "Standby WAL retention slot.",
        },
      },
      {
        term: "Synchronous commit",
        definition: {
          ar: "التزام انتظار تأكيد نسخة.",
          en: "Commit waits standby confirmation.",
        },
      },
      {
        term: "Logical replication",
        definition: {
          ar: "نشر اشتراك جداول تغييرات.",
          en: "Table publication/subscription changes.",
        },
      },
      {
        term: "Split-brain",
        definition: {
          ar: "انقسام كاتبين أساسيين متباعدين.",
          en: "Two divergent primary writers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: replication health\nSELECT application_name, state, sync_state, replay_lag\nFROM pg_stat_replication;\nSELECT slot_name, active,\n       pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn)) AS retained_wal\nFROM pg_replication_slots;",
    quiz: [
      {
        questionAr: "غير متزامن أساسي احترق فجأة. فقد محتمل؟",
        questionEn: "Async primary suddenly burns. Possible loss?",
        optionsAr: [
          "معاملات أخيرة لم تصل نسخة",
          "لا شيء مضمون",
          "كل قاعدة",
          "فهارس فقط",
        ],
        optionsEn: [
          "Last transactions not reached standby",
          "Nothing guaranteed",
          "Whole database",
          "Indexes only",
        ],
        answer: 0,
        explanationAr: "RPO غير متزامن تأخر نسخ.",
        explanationEn: "Async RPO replication lag.",
      },
      {
        questionAr: "فتحة نسخة ميتة أساسي قرص يمتلئ. سبب؟",
        questionEn: "Dead standby slot primary disk fills. Cause?",
        optionsAr: ["بحث نصي", "احتفاظ WAL حتى استهلاك", "RLS", "تجميع"],
        optionsEn: [
          "Full-text",
          "WAL retained until consumed",
          "RLS",
          "Aggregation",
        ],
        answer: 1,
        explanationAr: "فتحة تمنع حذف WAL لازم نسخة.",
        explanationEn: "Slot prevents deleting WAL standby needs.",
      },
      {
        questionAr: "ترقية إصدار جداول مختارة هدف كاتب. نوع؟",
        questionEn: "Version upgrade selected tables writable target. Type?",
        optionsAr: ["فيزيائي فقط", "BRIN", "منطقي نشر اشتراك", "NOTIFY"],
        optionsEn: ["Physical only", "BRIN", "Logical pub/sub", "NOTIFY"],
        answer: 2,
        explanationAr: "منطقي جداول وهدف كاتب ترقية.",
        explanationEn: "Logical tables writable target upgrade.",
      },
      {
        questionAr: "تجاوز تلقائي بلا عزل قديم عاد شبكة. خطر؟",
        questionEn: "Auto failover no fence old returns network. Risk?",
        optionsAr: ["أسرع", "نسخ منطقي", "لا قراءة", "كاتبان انقسام دماغ"],
        optionsEn: [
          "Faster",
          "Logical replication",
          "No reads",
          "Two writers split-brain",
        ],
        answer: 3,
        explanationAr: "إجماع وعزل أساسي قديم شرط.",
        explanationEn: "Consensus/fence old primary required.",
      },
    ],
  },
];
