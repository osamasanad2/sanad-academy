import type { CourseLesson } from "@/data/course-types";

export const postgresqlUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "postgres-architecture-psql-setup",
    titleAr:
      "معمارية PostgreSQL وpsql: عنقود (Cluster) وقاعدة (Database) ومخطط (Schema) وأول قاعدة متجر",
    titleEn:
      "PostgreSQL architecture and psql: cluster, database, schema, and your first store database",
    summaryAr:
      "مدخل كورس PostgreSQL في مجال قواعد البيانات بعد أساسيات SQL. نظام علائقي كائني (Object-Relational DBMS) بخادم وعميل: تفهم العنقود والقاعدة والمخطط والدور، تشغّل خادمًا محليًا أو بحاوية، وتتقن psql لبناء قاعدة متجر ترافقك طوال الكورس.",
    summaryEn:
      "Entry to the PostgreSQL course in the databases domain, after SQL Fundamentals. An object-relational DBMS with server and client: you learn cluster, database, schema, and role, run a local or container server, and master psql to build a store database accompanying you throughout.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/tutorial-start.html",
    prerequisitesAr: [
      "متطلب سابق: أساسيات SQL — SELECT وJOIN وGROUP BY والمفاتيح والقيود.",
      "موضع الكورس: مجال قواعد البيانات بعد SQL وقبل MongoDB وتحليل البيانات.",
    ],
    prerequisitesEn: [
      "Prerequisite: SQL Fundamentals—SELECT, JOIN, GROUP BY, keys, constraints.",
      "Course placement: databases domain after SQL, before MongoDB and data analysis.",
    ],
    objectivesAr: [
      "شرح معمارية العميل والخادم والعنقود والقاعدة والمخطط والدور.",
      "تشغيل PostgreSQL محليًا أو بحاوية Docker والاتصال به بأمان.",
      "استخدام psql: أوامر الشريط المائل والمتغيرات وملفات السكربت.",
      "إنشاء قاعدة متجر وجداولها الأولى واستعلامها.",
      "التمييز بين PostgreSQL وSQLite وMySQL ومتى تختار كلًا منها.",
    ],
    objectivesEn: [
      "Explain client-server architecture, cluster, database, schema, and role.",
      "Run PostgreSQL locally or in Docker and connect safely.",
      "Use psql: backslash commands, variables, and script files.",
      "Create a store database, its first tables, and query them.",
      "Distinguish PostgreSQL, SQLite, and MySQL and when to choose each.",
    ],
    explanationAr: [
      "العنقود (Cluster) نسخة خادم واحدة تدير عدة قواعد بيانات (Databases)، وكل قاعدة تحتوي مخططات (Schemas) هي مساحات أسماء للجداول والدوال، والدور (Role) هوية الدخول والصلاحيات. الاتصال يكون بقاعدة واحدة محددة، فلا تستعلم عبر قاعدتين في استعلام واحد كما تفعل عبر مخططين.",
      "كل اتصال عميل يحصل على عملية خادم خلفية (Backend Process) خاصة به، وهذا يفسر لماذا آلاف الاتصالات الخاملة تستهلك ذاكرة ولماذا سنحتاج مجمّع اتصالات (Connection Pooler) في درس التوسع. الخادم يستمع على المنفذ 5432 افتراضيًا ويخزن في مجلد بيانات يديره وحده.",
      "psql عميل سطر الأوامر الرسمي: SQL ينتهي بفاصلة منقوطة، وأوامر الشريط المائل ‎\\dt‎ و‎\\d orders‎ و‎\\l‎ و‎\\du‎ تعرض الجداول والتعريفات والقواعد والأدوار. إتقانه مهارة تشغيلية؛ عند الحوادث ستعمل من الطرفية لا من واجهة رسومية.",
      "لماذا PostgreSQL؟ أنواع غنية (JSONB ومصفوفات ونطاقات)، فهارس متقدمة، معاملات صارمة، أمن صفّي، وامتدادات (Extensions) تحوله لمنصة بيانات. SQLite ممتاز مضمّنًا وMySQL شائع في الويب، لكن PostgreSQL الخيار المهني الافتراضي لصحة البيانات وقابلية النمو معًا.",
    ],
    explanationEn: [
      "A cluster is one server instance managing several databases; each database holds schemas—namespaces for tables and functions—and a role is the login and permission identity. A connection targets one database, so you cannot query across two databases in one statement as you can across two schemas.",
      "Each client connection gets its own backend process, explaining why thousands of idle connections eat memory and why we will need a connection pooler in the scaling lesson. The server listens on port 5432 by default and stores data in a directory it alone manages.",
      "psql is the official command-line client: SQL ends with a semicolon, and backslash commands \\dt, \\d orders, \\l, and \\du list tables, definitions, databases, and roles. Mastering it is an operations skill; during incidents you work from a terminal, not a GUI.",
      "Why PostgreSQL? Rich types (JSONB, arrays, ranges), advanced indexes, strict transactions, row security, and extensions turning it into a data platform. SQLite is excellent embedded and MySQL common on the web, but PostgreSQL is the professional default for correctness and growth together.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما PostgreSQL؟",
            "en": "From zero, no background 1: what is PostgreSQL?"
          },
          "paragraphs": {
            "ar": [
              "قاعدة بيانات قوية مجانية تستخدمها شركات كبرى، نتعلمها من أول جدول.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات PostgreSQL خطوة بخطوة",
            "en": "From zero 2: set up PostgreSQL tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت PostgreSQL من postgresql.org أو جرّب نسخة تدريبية، وتحقق بـ psql --version.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في PostgreSQL",
            "en": "From zero 3: your first practical success in PostgreSQL"
          },
          "paragraphs": {
            "ar": [
              "أنشئ قاعدة وجدولًا صغيرًا وأدخل صفًا واسترجعه؛ دورة كاملة من أول مرة.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: SQL الأساسي ثم الجداول والاستعلامات ثم الفهارس والمعاملات ومعالجة الأخطاء ثم الإدارة المتقدمة. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "تشغيل الخادم والاتصال الأول",
          en: "Running the server and first connection",
        },
        paragraphs: {
          ar: [
            "أسرع بداية آمنة حاوية Docker بصورة رسمية وإصدار مثبت وكلمة مرور من متغير بيئة وحجم (Volume) دائم، أو تثبيت رسمي محلي. في الحالتين تتصل بـpsql أو سلسلة اتصال (Connection String).",
            "سلسلة الاتصال تجمع المضيف والمنفذ والقاعدة والمستخدم. لا تضع كلمة المرور في مستودع أبدًا؛ متغير بيئة أو ملف ‎.pgpass‎ مقيد الصلاحيات.",
          ],
          en: [
            "The fastest safe start is Docker with the official image, pinned version, password from an environment variable, and a persistent volume—or an official local install. Either way you connect with psql or a connection string.",
            "A connection string bundles host, port, database, and user. Never put the password in a repository; use an environment variable or a permission-restricted .pgpass file.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'docker run --name sanad-pg -e POSTGRES_PASSWORD="$PGPASSWORD" \\\n  -p 127.0.0.1:5432:5432 -v sanad-pg-data:/var/lib/postgresql/data \\\n  -d postgres:17\npsql "postgresql://postgres@127.0.0.1:5432/postgres" -c "SELECT version();"',
          explanation: {
            ar: "حاوية مثبتة الإصدار ومنفذ محلي وحجم دائم ثم تحقق من الإصدار.",
            en: "Pinned container, localhost port, persistent volume, then version check.",
          },
          expectedOutput: "PostgreSQL 17.x on x86_64-pc-linux-gnu",
        },
        table: {
          title: {
            ar: "قرار: قاعدة أم مخطط أم عنقود؟",
            en: "Decision: database, schema, or cluster?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فصل التطبيق عن التقارير مع ربط",
                "مخططان في قاعدة",
                "ربط حر عبر المخططات",
              ],
              cellsEn: [
                "Separate app from reports with joins",
                "Two schemas in one database",
                "Free joins across schemas",
              ],
            },
            {
              cellsAr: [
                "عزل عميلين بلا ثقة متبادلة",
                "قاعدتان أو أمن صفّي",
                "حدود صلاحيات ونسخ مستقلة",
              ],
              cellsEn: [
                "Isolate mutually distrusting clients",
                "Two databases or row security",
                "Independent permission/backup boundaries",
              ],
            },
            {
              cellsAr: [
                "تطوير واختبار وإنتاج",
                "عناقيد منفصلة",
                "إصدار وموارد وحوادث مستقلة",
              ],
              cellsEn: [
                "Dev, test, production",
                "Separate clusters",
                "Independent versions, resources, incidents",
              ],
            },
            {
              cellsAr: [
                "تطبيق هاتف بلا خادم",
                "SQLite لا PostgreSQL",
                "ملف مضمّن بلا إدارة خادم",
              ],
              cellsEn: [
                "Phone app with no server",
                "SQLite, not PostgreSQL",
                "Embedded file, no server admin",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: اربط المنفذ محليًا",
            en: "Security: bind the port locally",
          },
          body: {
            ar: "نشر 5432 على كل الواجهات بكلمة ضعيفة دعوة للمسح الآلي؛ اربطه بـ127.0.0.1 في التطوير وفعّل TLS وجدار الحماية في الإنتاج.",
            en: "Publishing 5432 on all interfaces with a weak password invites automated scanning; bind 127.0.0.1 in development and enable TLS and a firewall in production.",
          },
        },
      },
      {
        title: {
          ar: "بناء قاعدة المتجر بـpsql",
          en: "Building the store database with psql",
        },
        paragraphs: {
          ar: [
            "ننشئ قاعدة store ومخطط app وجداول العملاء والمنتجات والطلبات وبنودها بمفاتيح هوية (Identity) وقيود. هذه القاعدة تتطور كل درس: أنواع وفهارس وأدوار ونسخ وتقسيم.",
            "اكتب DDL في ملف ‎.sql‎ وشغّله بـ‎psql -f‎ مع ‎ON_ERROR_STOP=1‎ ليتوقف عند أول خطأ بدل نصف مخطط. عادة الترحيلات (Migrations) من اليوم الأول.",
          ],
          en: [
            "We create the store database, app schema, and customers, products, orders, and items tables with identity keys and constraints. This database evolves every lesson: types, indexes, roles, backup, partitioning.",
            "Write DDL in a .sql file and run psql -f with ON_ERROR_STOP=1 to stop at the first error instead of half a schema. The migrations habit from day one.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE DATABASE store;\n\\c store\nCREATE SCHEMA app;\nCREATE TABLE app.customers (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  email text NOT NULL UNIQUE,\n  full_name text NOT NULL,\n  created_at timestamptz NOT NULL DEFAULT now()\n);\nINSERT INTO app.customers (email, full_name)\nVALUES ('sara@example.com', 'Sara Ahmed') RETURNING id;",
          explanation: {
            ar: "قاعدة ومخطط وجدول بهوية وقيم افتراضية وRETURNING.",
            en: "Database, schema, and table with identity, defaults, and RETURNING.",
          },
          expectedOutput: " id\n----\n  1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ‎\\x auto‎ و‎\\timing‎",
            en: "Tip: \\x auto and \\timing",
          },
          body: {
            ar: "فعّل العرض الموسع التلقائي وتوقيت الاستعلامات في ‎.psqlrc‎ لترى الزمن مع كل استعلام.",
            en: "Enable automatic expanded display and query timing in .psqlrc to see duration with every query.",
          },
        },
      },
      {
        title: {
          ar: "فحص القاعدة كالمشغّل",
          en: "Inspecting the database like an operator",
        },
        paragraphs: {
          ar: [
            "المشغّل يبدأ بأسئلة: ما القواعد والجداول وأحجامها؟ من متصل الآن؟ كتالوجات النظام (System Catalogs) وطرق ‎pg_stat_*‎ تجيب، وأوامر psql اختصارات لها.",
            "‎pg_stat_activity‎ يعرض كل جلسة وحالتها واستعلامها؛ ستعود إليه في القفل والمراقبة. قراءته الآن تختصر نصف التشخيص لاحقًا.",
          ],
          en: [
            "An operator starts with questions: which databases, tables, and sizes? Who is connected now? System catalogs and pg_stat_* views answer, and psql commands are shortcuts.",
            "pg_stat_activity shows every session, state, and query; you return to it in locking and monitoring. Reading it now halves later diagnosis.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "\\l\n\\dt app.*\nSELECT datname, pg_size_pretty(pg_database_size(datname)) AS size\nFROM pg_database ORDER BY pg_database_size(datname) DESC;\nSELECT pid, usename, state, wait_event_type\nFROM pg_stat_activity WHERE datname = 'store';",
          explanation: {
            ar: "قواعد وجداول وأحجام وجلسات من الكتالوجات.",
            en: "Databases, tables, sizes, and sessions from the catalogs.",
          },
          expectedOutput: " store | 8192 kB",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: postgres وtemplate1",
            en: "Note: postgres and template1",
          },
          body: {
            ar: "قاعدة postgres للإدارة وtemplate1 قالب القواعد الجديدة؛ لا بيانات تطبيق فيهما.",
            en: "The postgres database is for administration and template1 templates new databases; no app data in either.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: العمل كمستخدم postgres الخارق دائمًا",
          en: "Mistake: always working as postgres superuser",
        },
        body: {
          ar: "الخارق يتجاوز كل الصلاحيات والأمن الصفّي؛ أنشئ أدوار تطبيق محدودة من البداية.",
          en: "The superuser bypasses all permissions and row security; create limited app roles from the start.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حاوية بلا حجم دائم",
          en: "Mistake: container with no persistent volume",
        },
        body: {
          ar: "حذف الحاوية يمسح قاعدتك؛ الحجم شرط لا رفاهية.",
          en: "Removing the container erases your database; a volume is a requirement.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: كلمة المرور في الشيفرة أو Git",
          en: "Mistake: password in code or Git",
        },
        body: {
          ar: "الأسرار في البيئة أو مدير أسرار؛ ما دخل Git مسرب وبدّله.",
          en: "Secrets in environment or secret manager; whatever entered Git is leaked—rotate it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شغّل واتصل وافحص",
          en: "Exercise: run, connect, inspect",
        },
        prompt: {
          ar: "شغّل PostgreSQL 17 واتصل بـpsql واعرض الإصدار والقواعد والأدوار والجلسات.",
          en: "Run PostgreSQL 17, connect with psql, and show version, databases, roles, and sessions.",
        },
        requirements: {
          ar: ["منفذ محلي وكلمة مرور من البيئة.", "حفظ الفحص في inspect.sql."],
          en: [
            "Local port, password from environment.",
            "Save inspection in inspect.sql.",
          ],
        },
        hint: {
          ar: "ابدأ بـSELECT version(); ثم الشريط المائل.",
          en: "Start with SELECT version(); then backslash commands.",
        },
        solution: {
          language: "sql",
          code: "SELECT version();\n\\l\n\\du\nSELECT pid, usename, datname, state FROM pg_stat_activity;",
          explanation: {
            ar: "إصدار وقواعد وأدوار وجلسات في جلسة واحدة.",
            en: "Version, databases, roles, and sessions in one session.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مخطط متجر من ملف",
          en: "Exercise: store schema from a file",
        },
        prompt: {
          ar: "اكتب schema.sql بمخطط app وجدولي products وorders بقيود وشغّله بـON_ERROR_STOP واعرض تعريف orders.",
          en: "Write schema.sql with app schema and products/orders tables with constraints, run with ON_ERROR_STOP, show orders definition.",
        },
        requirements: {
          ar: [
            "هوية ومفتاح خارجي وCHECK سعر.",
            "إعادة تشغيل آمنة أو فشل واضح.",
          ],
          en: [
            "Identity, foreign key, price CHECK.",
            "Safe rerun or clear failure.",
          ],
        },
        hint: {
          ar: "IF NOT EXISTS و‎\\d app.orders‎.",
          en: "IF NOT EXISTS and \\d app.orders.",
        },
        solution: {
          language: "sql",
          code: "CREATE SCHEMA IF NOT EXISTS app;\nCREATE TABLE IF NOT EXISTS app.products (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  name text NOT NULL,\n  price numeric(12,2) NOT NULL CHECK (price >= 0)\n);\n-- psql -v ON_ERROR_STOP=1 -f schema.sql",
          explanation: {
            ar: "ملف مخطط قابل لإعادة التشغيل ويتوقف عند الخطأ.",
            en: "Safely re-runnable schema file stopping on error.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العنقود خادم والقاعدة وحدة اتصال والمخطط مساحة أسماء والدور هوية.",
      "كل اتصال عملية خلفية؛ الاتصالات مورد يُدار.",
      "psql أداة التشغيل الأولى: شريط مائل وملفات ومتغيرات.",
      "أسرار في البيئة ومنفذ محلي وحجم دائم.",
      "PostgreSQL صحة ونمو: أنواع وفهارس وأمن وامتدادات.",
    ],
    takeawaysEn: [
      "Cluster is server, database connection unit, schema namespace, role identity.",
      "Every connection is a backend process; connections are managed.",
      "psql is the first operations tool: backslash, files, variables.",
      "Secrets in environment, local port, persistent volume.",
      "PostgreSQL is correctness and growth: types, indexes, security, extensions.",
    ],
    glossary: [
      {
        term: "Cluster",
        definition: {
          ar: "عنقود: خادم يدير قواعد عدة.",
          en: "Server managing several databases.",
        },
      },
      {
        term: "Schema",
        definition: {
          ar: "مخطط: مساحة أسماء داخل قاعدة.",
          en: "Namespace inside a database.",
        },
      },
      {
        term: "Role",
        definition: {
          ar: "دور: هوية دخول وصلاحيات.",
          en: "Login and permission identity.",
        },
      },
      {
        term: "Backend process",
        definition: {
          ar: "عملية خلفية تخدم اتصالًا واحدًا.",
          en: "Process serving one connection.",
        },
      },
      {
        term: "Connection string",
        definition: {
          ar: "سلسلة تجمع مضيفًا وقاعدة ومستخدمًا.",
          en: "String bundling host, database, user.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: first store database\nCREATE SCHEMA IF NOT EXISTS app;\nCREATE TABLE IF NOT EXISTS app.customers (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  email text NOT NULL UNIQUE,\n  full_name text NOT NULL,\n  created_at timestamptz NOT NULL DEFAULT now()\n);\nINSERT INTO app.customers (email, full_name)\nVALUES ('sara@example.com', 'Sara Ahmed')\nON CONFLICT (email) DO NOTHING\nRETURNING id, email;",
    quiz: [
      {
        questionAr:
          "تريد ربط جداول تطبيق وتقارير في استعلام واحد مع فصل تنظيمي. الأنسب؟",
        questionEn:
          "Join app and report tables in one query with organizational separation. Best fit?",
        optionsAr: [
          "مخططان في قاعدة واحدة",
          "قاعدتان منفصلتان",
          "عنقودان منفصلان",
          "جدول واحد عملاق",
        ],
        optionsEn: [
          "Two schemas in one database",
          "Two separate databases",
          "Two separate clusters",
          "One giant table",
        ],
        answer: 0,
        explanationAr:
          "المخططات تُربط بحرية داخل قاعدة؛ القواعد لا تُربط في استعلام واحد.",
        explanationEn:
          "Schemas join freely inside a database; databases do not join in one statement.",
      },
      {
        questionAr: "3000 اتصال خامل يستهلك الذاكرة. السبب المعماري؟",
        questionEn: "3000 idle connections eat memory. Architectural cause?",
        optionsAr: [
          "الفهارس كبيرة",
          "كل اتصال عملية خلفية بذاكرتها",
          "JSONB بطيء",
          "المخططات كثيرة",
        ],
        optionsEn: [
          "Indexes are large",
          "Each connection is a backend process with its own memory",
          "JSONB is slow",
          "Too many schemas",
        ],
        answer: 1,
        explanationAr: "عملية لكل اتصال تجعل التجميع ضرورة عند التوسع.",
        explanationEn:
          "Process-per-connection makes pooling necessary at scale.",
      },
      {
        questionAr: "ملف مخطط نجح نصفه وفشل الباقي بصمت. الإصلاح؟",
        questionEn: "A schema file half succeeded, rest failed silently. Fix?",
        optionsAr: [
          "حذف القاعدة",
          "تشغيله مرتين",
          "ON_ERROR_STOP=1 مع معاملة",
          "تجاهل الأخطاء",
        ],
        optionsEn: [
          "Drop the database",
          "Run it twice",
          "ON_ERROR_STOP=1 with a transaction",
          "Ignore errors",
        ],
        answer: 2,
        explanationAr: "التوقف عند أول خطأ والمعاملة يجعلان الترحيل ذريًا.",
        explanationEn: "Stop-on-error plus transaction makes migration atomic.",
      },
      {
        questionAr: "كلمة مرور إنتاج في Git. أول إجراء؟",
        questionEn: "Production password in Git. First action?",
        optionsAr: [
          "حذف السطر فقط",
          "إخفاء المستودع",
          "تجاهلها إن كان خاصًا",
          "تدويرها فورًا ثم تنظيف التاريخ",
        ],
        optionsEn: [
          "Delete the line only",
          "Hide the repository",
          "Ignore if private",
          "Rotate immediately, then clean history",
        ],
        answer: 3,
        explanationAr: "ما دخل Git مسرب حتى لو حُذف؛ التدوير أولًا.",
        explanationEn:
          "Whatever entered Git is leaked even if deleted; rotate first.",
      },
    ],
  },
  {
    slug: "data-types-identity-sequences",
    titleAr:
      "أنواع البيانات (Data Types) والهوية (Identity) والتسلسلات (Sequences): مال ووقت وUUID بلا أخطاء",
    titleEn:
      "Data types, identity, and sequences: money, time, and UUID without mistakes",
    summaryAr:
      "النوع قرار صحة قبل تخزين: numeric للمال لا float، وtimestamptz للحظات، وtext بلا حدود مصطنعة، وهوية مولّدة أو UUID للمفاتيح، وأعمدة مولّدة ونطاقات تحقق. أعمدة متجر صحيحة من أول مرة.",
    summaryEn:
      "Type is a correctness decision before storage: numeric for money not float, timestamptz for instants, text without artificial limits, generated identity or UUID keys, generated columns, and validation domains. Store columns right the first time.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/datatype.html",
    prerequisitesAr: [
      "الدرس السابق: قاعدة المتجر ومخطط app وpsql.",
      "أساسيات SQL: أنواع SQLite المرنة وCHECK.",
    ],
    prerequisitesEn: [
      "Previous lesson: store database, app schema, psql.",
      "SQL Fundamentals: SQLite flexible types and CHECK.",
    ],
    objectivesAr: [
      "اختيار أنواع عددية ونصية ومنطقية صحيحة.",
      "التمييز بين timestamp وtimestamptz وتخزين UTC.",
      "استخدام الهوية والتسلسلات وفهم فجواتها.",
      "مقارنة bigint وUUID كمفتاح بمعايير عملية.",
      "أعمدة مولّدة ونطاقات تفرض قواعد العمل.",
    ],
    objectivesEn: [
      "Choose correct numeric, text, and boolean types.",
      "Distinguish timestamp from timestamptz and store UTC.",
      "Use identity and sequences and understand gaps.",
      "Compare bigint and UUID keys practically.",
      "Generated columns and domains enforcing business rules.",
    ],
    explanationAr: [
      "PostgreSQL صارم الأنواع: numeric(12,2) يرفض نصًا وكسورًا زائدة، بخلاف مرونة SQLite. الخطأ عند الإدخال أرخص من تقرير مالي خاطئ بعد سنة. للمال numeric دائمًا لأن float ثنائي تقريبي يجعل 0.1+0.2 لا يساوي 0.3 تمامًا.",
      "timestamptz لحظة مطلقة تُعرض بمنطقة الجلسة، وtimestamp بلا منطقة تاريخ وساعة جدارية. لحظات الأحداث timestamptz تُعرض بمنطقة المستخدم، وتواريخ العمل الصرفة date. الخلط مصدر كلاسيكي لأخطاء التوقيت الصيفي.",
      "الهوية GENERATED ALWAYS AS IDENTITY من تسلسل (Sequence) داخلي لا يتراجع مع إلغاء معاملة، فالفجوات طبيعية ولا تعني فقدانًا. لا منطق عمل على تتابع بلا فجوات إلا بآلية مكلفة، ولا max(id)+1 تحت التزامن أبدًا.",
      "UUID عالمي بلا تنسيق ويخفي النمو، لكنه 16 بايت وعشوائيته تفتت B-tree عند إدخال كثيف؛ bigint صغير صديق للفهرس ويكشف الترتيب. UUIDv7 مرتب زمنيًا حل وسط حديث. اختر بوعي ووثّق القرار.",
    ],
    explanationEn: [
      "PostgreSQL is strictly typed: numeric(12,2) rejects text and excess fractional digits, unlike SQLite flexibility. An insert-time error is cheaper than a wrong financial report a year later. Money is always numeric because binary float makes 0.1+0.2 not exactly 0.3.",
      "timestamptz is an absolute instant displayed in the session zone; plain timestamp is wall-clock date/time. Event instants are timestamptz shown in the user's zone; pure business dates are date. Confusing them is a classic daylight-saving bug.",
      "GENERATED ALWAYS AS IDENTITY uses an internal sequence that does not roll back with aborted transactions, so gaps are normal, not loss. Never build logic on gapless numbering without a costly mechanism, and never max(id)+1 under concurrency.",
      "UUID is global, coordination-free, and hides growth, but 16 bytes and randomness fragment B-tree under heavy inserts; bigint is small and index-friendly but reveals order. Time-ordered UUIDv7 is a modern middle ground. Choose deliberately and document.",
    ],
    sections: [
      {
        title: { ar: "أنواع المتجر الصحيحة", en: "Correct store types" },
        paragraphs: {
          ar: [
            "سعر numeric وكمية integer وعلم boolean وبريد text مقيد وتوقيت timestamptz. لا varchar(255) موروثًا: text وvarchar بلا طول متماثلان أداءً، والحد قيد CHECK مقصود إن لزم.",
            "عمود مولّد يحسب من صفّه ويُخزن: إجمالي البند = الكمية × السعر، فلا إجمالي متناقض من التطبيق. ما يُشتق حتميًا لا يُدخل يدويًا.",
          ],
          en: [
            "Price numeric, quantity integer, flag boolean, constrained text email, timestamptz times. No inherited varchar(255): text and unbounded varchar perform identically; any limit is a deliberate CHECK.",
            "A generated column computes from its row and stores: line total = quantity × price, so no contradictory app total. Deterministically derivable values are never entered manually.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE app.order_items (\n  order_id bigint NOT NULL REFERENCES app.orders(id),\n  product_id bigint NOT NULL REFERENCES app.products(id),\n  quantity integer NOT NULL CHECK (quantity > 0),\n  unit_price numeric(12,2) NOT NULL CHECK (unit_price >= 0),\n  line_total numeric(14,2) GENERATED ALWAYS AS (quantity * unit_price) STORED,\n  PRIMARY KEY (order_id, product_id)\n);",
          explanation: {
            ar: "أنواع دقيقة وعمود مولّد يمنع التناقض.",
            en: "Precise types and a generated column preventing contradiction.",
          },
          expectedOutput: "CREATE TABLE",
        },
        table: {
          title: {
            ar: "قرار: أي نوع لهذه الحقيقة؟",
            en: "Decision: which type for this fact?",
          },
          headers: {
            ar: ["الحقيقة", "النوع", "لماذا"],
            en: ["Fact", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: ["سعر وإجمالي فاتورة", "numeric(14,2)", "عشري دقيق"],
              cellsEn: [
                "Price and invoice total",
                "numeric(14,2)",
                "Exact decimal",
              ],
            },
            {
              cellsAr: ["لحظة إنشاء طلب", "timestamptz", "مطلقة تُعرض محليًا"],
              cellsEn: [
                "Order creation instant",
                "timestamptz",
                "Absolute, local display",
              ],
            },
            {
              cellsAr: ["يوم ميلاد أو استحقاق", "date", "لا ساعة ولا منطقة"],
              cellsEn: ["Birthdate or due date", "date", "No hour, no zone"],
            },
            {
              cellsAr: [
                "مفتاح داخلي كثيف الإدخال",
                "bigint identity",
                "صغير صديق للفهرس",
              ],
              cellsEn: [
                "High-insert internal key",
                "bigint identity",
                "Small, index-friendly",
              ],
            },
            {
              cellsAr: [
                "معرّف عام عبر أنظمة",
                "uuid يفضل v7",
                "بلا تنسيق ومرتب",
              ],
              cellsEn: [
                "Public cross-system id",
                "uuid, prefer v7",
                "Coordination-free, ordered",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تحذير: float للمال", en: "Warning: float for money" },
          body: {
            ar: "real وdouble تقريبيان؛ سنت يضيع يصبح فروقًا محاسبية. المال numeric بدقة معلنة.",
            en: "real and double are approximate; a lost cent becomes accounting differences. Money is numeric with declared precision.",
          },
        },
      },
      {
        title: { ar: "الوقت بلا ندم", en: "Time without regret" },
        paragraphs: {
          ar: [
            "خزّن اللحظة timestamptz واعرضها بـAT TIME ZONE بمنطقة المستخدم؛ الخادم والتطبيق UTC والعرض وحده محلي. يوم تسليم مخطط بلا ساعة قد يكون date.",
            "now() لحظة بدء المعاملة ثابتة داخلها وclock_timestamp() لحظة الجدار. الفرق يهم في مدد معاملات طويلة وتدقيق دقيق.",
          ],
          en: [
            "Store timestamptz and render with AT TIME ZONE in the user's zone; server and app speak UTC, only display is local. A planned delivery day without an hour can be date.",
            "now() is transaction-start, constant inside it; clock_timestamp() is wall moment. The difference matters in long-transaction durations and precise audit.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT now() AS utc_now,\n       now() AT TIME ZONE 'Africa/Cairo' AS cairo_now;\nSET TIME ZONE 'Africa/Cairo';\nSELECT created_at FROM app.customers ORDER BY id LIMIT 3;",
          explanation: {
            ar: "لحظة واحدة بمنطقتين دون تغيير التخزين.",
            en: "One instant in two zones without changing storage.",
          },
          expectedOutput: "cairo_now = utc_now + 2 or 3 hours by season",
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: interval زمني", en: "Tip: interval arithmetic" },
          body: {
            ar: "created_at + interval '7 days' أوضح من حساب ثوانٍ ويحترم الأشهر والكبيسة.",
            en: "created_at + interval '7 days' is clearer than second arithmetic and respects months and leap years.",
          },
        },
      },
      {
        title: { ar: "نطاقات تعيد استخدام القواعد", en: "Domains reuse rules" },
        paragraphs: {
          ar: [
            "النطاق (Domain) نوع مشتق بقيد: بريد بصيغة أو مبلغ غير سالب. تعرّفه مرة وتستخدمه في كل جدول ويتغير في مكان واحد؛ توثيق منفذ لا تعليق ميت.",
            "enum صارم لكن إضافة قيمة ترحيل وحذفها صعب؛ كثيرون يفضلون جدول بحث أو text مع CHECK. enum لحالات مستقرة حقًا فقط.",
          ],
          en: [
            "A domain is a derived type with a constraint: formatted email or non-negative amount. Define once, use everywhere, change in one place; executable documentation, not a dead comment.",
            "Enum is strict but adding a value is a migration and removal is hard; many prefer a lookup table or text with CHECK. Enum only for truly stable states.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE DOMAIN app.money AS numeric(14,2) CHECK (VALUE >= 0);\nCREATE DOMAIN app.email AS text\n  CHECK (VALUE ~ '^[^@[:space:]]+@[^@[:space:]]+\\.[^@[:space:]]+$');\nALTER TABLE app.products ALTER COLUMN price TYPE app.money;",
          explanation: {
            ar: "قواعد مال وبريد مرة واحدة في كل مكان.",
            en: "Money and email rules once, enforced everywhere.",
          },
          expectedOutput: "CREATE DOMAIN",
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: فجوات طبيعية", en: "Note: natural gaps" },
          body: {
            ar: "معاملة ملغاة تستهلك رقمًا ولا تعيده؛ الفجوة ليست فقدانًا ولا تُسد يدويًا.",
            en: "An aborted transaction consumes a number; a gap is not loss and is never patched manually.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: timestamp للحظات",
          en: "Mistake: plain timestamp for instants",
        },
        body: {
          ar: "قراءات تختلف بمنطقة كل خادم وتضيع الحقيقة؛ timestamptz دائمًا.",
          en: "Readings differ by server zone and truth is lost; timestamptz always.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ: max(id)+1", en: "Mistake: max(id)+1" },
        body: {
          ar: "معاملتان تقرآن القيمة نفسها وتصطدمان؛ التسلسل لهذا.",
          en: "Two transactions read the same value and collide; sequences exist for this.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ: كل شيء text", en: "Mistake: everything as text" },
        body: {
          ar: "أرقام وتواريخ نصية تمنع حسابًا وفرزًا وتحققًا؛ النوع نصف التحقق.",
          en: "Text numbers/dates block arithmetic, sorting, validation; type is half the validation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أصلح أنواع جدول",
          en: "Exercise: fix table types",
        },
        prompt: {
          ar: "مدفوعات فيها amount float وpaid_at timestamp وstatus varchar(255). رحّل لأنواع صحيحة مع قيد حالة.",
          en: "Payments has amount float, paid_at timestamp, status varchar(255). Migrate to correct types with a status constraint.",
        },
        requirements: {
          ar: ["numeric وtimestamptz.", "CHECK حالات معروفة."],
          en: ["numeric and timestamptz.", "CHECK known statuses."],
        },
        hint: {
          ar: "ALTER COLUMN TYPE ... USING ...",
          en: "ALTER COLUMN TYPE ... USING ...",
        },
        solution: {
          language: "sql",
          code: "ALTER TABLE app.payments\n  ALTER COLUMN amount TYPE numeric(14,2) USING amount::numeric(14,2),\n  ALTER COLUMN paid_at TYPE timestamptz USING paid_at AT TIME ZONE 'UTC',\n  ADD CONSTRAINT payments_status_check\n    CHECK (status IN ('pending','paid','refunded','failed'));",
          explanation: {
            ar: "تحويل صريح بافتراض موثق أن القديم UTC.",
            en: "Explicit conversion documenting old times were UTC.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هوية وUUID معًا",
          en: "Exercise: identity and UUID together",
        },
        prompt: {
          ar: "طلبات بمفتاح داخلي bigint هوية ومعرّف عام uuid فريد، ومتى يعرض كل منهما.",
          en: "Orders with internal bigint identity and unique public uuid; when is each exposed?",
        },
        requirements: {
          ar: ["فرادة على uuid.", "لا كشف داخلي في روابط عامة."],
          en: ["Unique uuid.", "No internal key in public URLs."],
        },
        hint: {
          ar: "gen_random_uuid() مدمجة.",
          en: "gen_random_uuid() is built in.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE app.orders (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  public_id uuid NOT NULL DEFAULT gen_random_uuid() UNIQUE,\n  customer_id bigint NOT NULL REFERENCES app.customers(id),\n  status text NOT NULL DEFAULT 'pending'\n    CHECK (status IN ('pending','paid','shipped','cancelled')),\n  total numeric(14,2) NOT NULL DEFAULT 0 CHECK (total >= 0),\n  created_at timestamptz NOT NULL DEFAULT now()\n);",
          explanation: {
            ar: "داخلي للربط والفهارس وعام غير قابل للتخمين للروابط.",
            en: "Internal for joins/indexes, unguessable public for URLs.",
          },
        },
      },
    ],
    takeawaysAr: [
      "numeric للمال وtimestamptz للحظات وdate للصرفة.",
      "text بلا حدود مصطنعة وقيود مقصودة.",
      "هوية وتسلسلات بفجوات طبيعية آمنة تزامنًا.",
      "bigint صديق فهرس وUUID عالمي وv7 وسط مرتب.",
      "مولّدة ونطاقات تنفذ قواعد داخل القاعدة.",
    ],
    takeawaysEn: [
      "numeric money, timestamptz instants, date for pure dates.",
      "text without artificial limits; deliberate constraints.",
      "Identity/sequences with natural gaps, concurrency-safe.",
      "bigint index-friendly, UUID global, v7 ordered middle.",
      "Generated columns and domains enforce rules in-database.",
    ],
    glossary: [
      {
        term: "Identity column",
        definition: {
          ar: "هوية مولّدة من تسلسل داخلي.",
          en: "Generated from an internal sequence.",
        },
      },
      {
        term: "Sequence",
        definition: {
          ar: "تسلسل آمن تزامنًا بفجوات محتملة.",
          en: "Concurrency-safe sequence with possible gaps.",
        },
      },
      {
        term: "timestamptz",
        definition: {
          ar: "لحظة مطلقة بعرض منطقة الجلسة.",
          en: "Absolute instant, session-zone display.",
        },
      },
      {
        term: "Domain",
        definition: {
          ar: "نوع مشتق بقيد قابل لإعادة الاستخدام.",
          en: "Derived type with reusable constraint.",
        },
      },
      {
        term: "Generated column",
        definition: {
          ar: "محسوب من صفّه ومخزن.",
          en: "Computed from its row and stored.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: types and identity\nCREATE TABLE IF NOT EXISTS app.products (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  public_id uuid NOT NULL DEFAULT gen_random_uuid() UNIQUE,\n  name text NOT NULL UNIQUE,\n  price numeric(12,2) NOT NULL CHECK (price >= 0),\n  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),\n  created_at timestamptz NOT NULL DEFAULT now()\n);\nINSERT INTO app.products (name, price, stock)\nVALUES ('PostgreSQL in Practice', 49.90, 40)\nRETURNING id, public_id, price;",
    quiz: [
      {
        questionAr: "سعر يُجمع في فواتير محاسبية. النوع؟",
        questionEn: "Price summed into accounting invoices. Type?",
        optionsAr: ["numeric(14,2)", "real", "double precision", "text"],
        optionsEn: ["numeric(14,2)", "real", "double precision", "text"],
        answer: 0,
        explanationAr: "numeric دقيق وfloat تقريبي يصنع فروق سنتات.",
        explanationEn:
          "numeric exact; float approximate creates cent differences.",
      },
      {
        questionAr: "طلب أُنشئ بالقاهرة ويُعرض بالرياض بلحظته. التخزين؟",
        questionEn:
          "Order created in Cairo shown in Riyadh at true instant. Storage?",
        optionsAr: [
          "timestamp بلا منطقة",
          "timestamptz",
          "text محلي",
          "date فقط",
        ],
        optionsEn: [
          "plain timestamp",
          "timestamptz",
          "local text",
          "date only",
        ],
        answer: 1,
        explanationAr: "timestamptz مطلقة تُعرض بمنطقة القارئ.",
        explanationEn: "timestamptz absolute, rendered in reader zone.",
      },
      {
        questionAr: "فجوات أرقام بعد معاملات ملغاة. تفسيرك؟",
        questionEn: "Number gaps after aborted transactions. Interpretation?",
        optionsAr: [
          "فقدان مؤكد",
          "فهرس تالف",
          "تسلسل طبيعي لا يتراجع",
          "سد يدوي",
        ],
        optionsEn: [
          "Certain loss",
          "Corrupt index",
          "Normal sequence, no rollback",
          "Patch manually",
        ],
        answer: 2,
        explanationAr: "التسلسلات لا تتراجع لتبقى سريعة تزامنًا.",
        explanationEn:
          "Sequences do not roll back to stay fast under concurrency.",
      },
      {
        questionAr: "إجمالي بند = كمية × سعر دائمًا. التنفيذ؟",
        questionEn: "Line total always quantity × price. Implementation?",
        optionsAr: [
          "كل تطبيق يحسب",
          "إدخال يدوي ومراجعة",
          "عرض فقط دائمًا",
          "عمود مولّد مخزن",
        ],
        optionsEn: [
          "Each app computes",
          "Manual entry and review",
          "Display only always",
          "Stored generated column",
        ],
        answer: 3,
        explanationAr: "المولّد يجعل التناقض مستحيلًا في القاعدة.",
        explanationEn: "Generated makes contradiction impossible in-database.",
      },
    ],
  },
  {
    slug: "ddl-constraints-schemas-migrations",
    titleAr:
      "DDL والقيود (Constraints) والمخططات (Schemas) والترحيلات (Migrations): مخطط يتطور بلا توقف",
    titleEn:
      "DDL, constraints, schemas, and migrations: a schema that evolves without downtime",
    summaryAr:
      "القيود آخر دفاع عن صحة البيانات: مفاتيح وفرادة مع NULL وCHECK ومفاتيح خارجية بسلوك حذف مقصود وقيود إقصاء (Exclusion). ثم ترحيلات توسع وانكماش (Expand-Contract) وفهارس متزامنة لا تقفل الإنتاج.",
    summaryEn:
      "Constraints are the last defense of data correctness: keys, uniqueness with NULL, CHECK, foreign keys with deliberate delete behavior, and exclusion constraints. Then expand-contract migrations and concurrent indexes that do not lock production.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl.html",
    prerequisitesAr: [
      "الدروس السابقة: أنواع وهوية وجداول متجر.",
      "أساسيات SQL: DDL وتطبيع وتصميم مخطط.",
    ],
    prerequisitesEn: [
      "Previous lessons: types, identity, store tables.",
      "SQL Fundamentals: DDL, normalization, schema design.",
    ],
    objectivesAr: [
      "فرض قواعد بقيود مفاتيح وفرادة وCHECK وإقصاء.",
      "اختيار سلوك حذف مفتاح خارجي لكل علاقة.",
      "تنظيم مخططات ومسار بحث بأمان.",
      "ترحيلات توسع وانكماش متوافقة مع إصدارين.",
      "فهارس متزامنة وتعديلات بلا قفل طويل.",
    ],
    objectivesEn: [
      "Enforce rules with key, unique, CHECK, exclusion constraints.",
      "Choose foreign-key delete behavior per relation.",
      "Organize schemas and search_path safely.",
      "Expand-contract migrations compatible with two releases.",
      "Concurrent indexes and changes without long locks.",
    ],
    explanationAr: [
      "كل قاعدة يمكن فرضها في القاعدة تُفرض فيها، لأن التطبيقات تتعدد والسكربتات تخطئ. أساسي هوية وفريد يمنع تكرارًا وCHECK مستحيلًا وخارجي يتيمًا. تحقق التطبيق تجربة لطيفة وقيد القاعدة حقيقة.",
      "سلوك الحذف قرار منتج: RESTRICT يمنع حذف عميل له طلبات وCASCADE يحذف بنودًا مع طلبها وSET NULL يفصل اختيارية. اختر لكل علاقة ووثّق؛ تسلسل غير مقصود يمسح تاريخًا محاسبيًا بصمت.",
      "فرادة NULL مفاجأة: NULL لا يساوي NULL فيسمح فريد بفراغات كثيرة، وUNIQUE NULLS NOT DISTINCT يعتبرها متساوية. قيد الإقصاء يعمم الفرادة فيمنع حجزين متداخلين للغرفة نفسها بـGiST.",
      "ترحيل آمن توسع ثم انكماش: عمود قابل للفراغ، تطبيق يكتب الاثنين، تعبئة دفعات، ثم NOT NULL وحذف قديم لاحقًا. كل خطوة متوافقة سابقًا، وفهرس جدول حي CONCURRENTLY.",
    ],
    explanationEn: [
      "Every rule enforceable in the database is enforced there, because apps multiply and scripts err. Primary key identity, unique anti-duplication, CHECK anti-impossible, foreign key anti-orphan. App validation is kind UX; database constraint is truth.",
      "Delete behavior is a product decision: RESTRICT blocks deleting a customer with orders, CASCADE deletes items with their order, SET NULL detaches optional relations. Choose per relation and document; unintended cascade silently erases accounting history.",
      "NULL uniqueness surprises: NULL never equals NULL so unique allows many empties; UNIQUE NULLS NOT DISTINCT treats them equal. Exclusion generalizes uniqueness, preventing overlapping bookings for one room via GiST.",
      "Safe migration is expand then contract: nullable column, app writing both, batch backfill, then NOT NULL and drop old later. Every step backward compatible, and live-table indexes CONCURRENTLY.",
    ],
    sections: [
      {
        title: {
          ar: "قيود تحكي قواعد العمل",
          en: "Constraints telling business rules",
        },
        paragraphs: {
          ar: [
            "حجز لا يتداخل وبريد لا يتكرر وخصم لا يتجاوز إجماليًا: قيود لا كود تطبيق. قراءة DDL تشرح المنتج.",
            "قيود مؤجلة DEFERRABLE تُفحص نهاية المعاملة لتبادل فريد أو إدخال دائري؛ بقصد لا افتراضيًا لأن خطأ متأخرًا أصعب.",
          ],
          en: [
            "Non-overlapping booking, non-repeating email, discount not exceeding total: constraints, not app code. Reading DDL explains the product.",
            "DEFERRABLE constraints check at transaction end for unique swaps or circular inserts; deliberately, not by default, as late errors are harder.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE app.bookings (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  room_id bigint NOT NULL,\n  during tstzrange NOT NULL,\n  EXCLUDE USING gist (room_id WITH =, during WITH &&)\n);\nALTER TABLE app.customers\n  ADD CONSTRAINT customers_email_unique UNIQUE NULLS NOT DISTINCT (email);",
          explanation: {
            ar: "إقصاء يمنع تداخل حجز وفرادة تعتبر الفراغ قيمة.",
            en: "Exclusion prevents booking overlap; uniqueness treats empty as value.",
          },
          expectedOutput: "CREATE TABLE",
        },
        table: {
          title: {
            ar: "قرار: سلوك حذف مفتاح خارجي",
            en: "Decision: foreign-key delete behavior",
          },
          headers: {
            ar: ["العلاقة", "السلوك", "لماذا"],
            en: ["Relation", "Behavior", "Why"],
          },
          rows: [
            {
              cellsAr: ["بنود مع طلبها", "CASCADE", "لا معنى لبند دون طلب"],
              cellsEn: [
                "Items with order",
                "CASCADE",
                "Item meaningless without order",
              ],
            },
            {
              cellsAr: [
                "عميل بطلبات تاريخية",
                "RESTRICT",
                "تاريخ محاسبي لا يُمسح",
              ],
              cellsEn: [
                "Customer with history",
                "RESTRICT",
                "Accounting history not erased",
              ],
            },
            {
              cellsAr: ["مدير اختياري", "SET NULL", "موظف يبقى مؤقتًا"],
              cellsEn: [
                "Optional manager",
                "SET NULL",
                "Employee remains temporarily",
              ],
            },
            {
              cellsAr: [
                "منتج بطلبات سابقة",
                "RESTRICT وأرشفة",
                "إيقاف بيع لا حذف تاريخ",
              ],
              cellsEn: [
                "Product in past orders",
                "RESTRICT and archive",
                "Stop selling, keep history",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: سمِّ قيودك", en: "Tip: name constraints" },
          body: {
            ar: "أسماء وصفية تجعل أخطاء وترحيلات مقروءة؛ مولدة رقمية تعيق تشغيلًا.",
            en: "Descriptive names make errors and migrations readable; generated numeric names hinder operations.",
          },
        },
      },
      {
        title: {
          ar: "مخططات ومسار بحث آمن",
          en: "Schemas and safe search_path",
        },
        paragraphs: {
          ar: [
            "مخطط لكل مجال: app وreporting وextensions. مسار البحث يحل أسماء غير مؤهلة؛ في حساس أهّل أو ثبّت حتى لا يخطف مخطط خبيث كائنًا.",
            "public مشترك تاريخيًا وصلاحياته أأمن حديثًا؛ لا تعتمد افتراضيات قديمة وراجع إنشاء فيه.",
          ],
          en: [
            "Schema per domain: app, reporting, extensions. search_path resolves unqualified names; in sensitive code qualify or pin so a malicious schema cannot hijack objects.",
            "public is historically shared with safer modern permissions; do not rely on old defaults and review CREATE on it.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE SCHEMA IF NOT EXISTS reporting;\nSET search_path = app, public;\nSHOW search_path;\nSELECT schemaname, tablename FROM pg_tables\nWHERE schemaname IN ('app','reporting') ORDER BY 1,2;",
          explanation: {
            ar: "مخطط تقارير ومسار معلن وفحص جداول.",
            en: "Reporting schema, declared path, table inspection.",
          },
          expectedOutput: "search_path = app, public",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: خطف مسار بحث",
            en: "Security: search_path hijacking",
          },
          body: {
            ar: "SECURITY DEFINER بمسار غير مثبت قد ينفذ كائنات مهاجم بصلاحيات مالك؛ ثبّته داخلها.",
            en: "SECURITY DEFINER with unpinned path may execute attacker objects as owner; pin it inside.",
          },
        },
      },
      {
        title: {
          ar: "ترحيل توسع وانكماش عملي",
          en: "Practical expand-contract",
        },
        paragraphs: {
          ar: [
            "تقسيم full_name بلا توقف: أعمدة، كتابة مزدوجة، تعبئة دفعات، قيد NOT VALID ثم تصديق، حذف قديم بعد استقرار.",
            "قيد على ضخم يقفل ويفحص الكل؛ NOT VALID ثم VALIDATE بقفل أخف. فهرس CONCURRENTLY بلا منع كتابة ولا داخل معاملة.",
          ],
          en: [
            "Split full_name without downtime: columns, dual-write, batch backfill, NOT VALID constraint then validate, drop old after stabilization.",
            "A constraint on a huge table locks and scans all; NOT VALID then VALIDATE with lighter lock. CONCURRENTLY index without blocking writes and not in a transaction.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "ALTER TABLE app.customers ADD COLUMN first_name text;\nUPDATE app.customers SET first_name = split_part(full_name, ' ', 1)\nWHERE id BETWEEN 1 AND 10000 AND first_name IS NULL;\nALTER TABLE app.customers ADD CONSTRAINT customers_first_name_nn\n  CHECK (first_name IS NOT NULL) NOT VALID;\nALTER TABLE app.customers VALIDATE CONSTRAINT customers_first_name_nn;\nCREATE INDEX CONCURRENTLY customers_email_idx ON app.customers (email);",
          explanation: {
            ar: "توسع وتعبئة وتصديق وفهرس متزامن بلا قفل طويل.",
            en: "Expand, backfill, validate, concurrent index, no long lock.",
          },
          expectedOutput: "CREATE INDEX",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قفل ALTER طويل",
            en: "Warning: long ALTER lock",
          },
          body: {
            ar: "تعديل نوع ضخم يعيد كتابة ويقفل؛ جرّب على نسخة بحجم إنتاج وقس قفلًا.",
            en: "Altering a huge type rewrites and locks; rehearse on production-size copy and measure lock.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيود تطبيق فقط",
          en: "Mistake: app-only constraints",
        },
        body: {
          ar: "سكربت أو خدمة تتجاوزها؛ القاعدة ترفض مستحيلًا بنفسها.",
          en: "A script or service bypasses them; database rejects impossible itself.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CASCADE في كل مكان",
          en: "Mistake: CASCADE everywhere",
        },
        body: {
          ar: "حذف يمسح شجرة تاريخ؛ تسلسل لملكية حقيقية فقط.",
          en: "One delete erases a history tree; cascade only true ownership.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترحيل كاسر بخطوة",
          en: "Mistake: breaking one-step migration",
        },
        body: {
          ar: "إعادة تسمية يستخدمها إصدار حالي توقفه؛ توسع وانكماش إصدارين.",
          en: "Renaming what current release uses stops it; expand-contract two releases.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قيود حجز وخصم",
          en: "Exercise: booking and discount constraints",
        },
        prompt: {
          ar: "DDL حجوزات يمنع تداخلًا وطلبات يمنع خصمًا فوق إجمالي.",
          en: "Bookings DDL preventing overlap and orders preventing discount above total.",
        },
        requirements: {
          ar: ["إقصاء GiST وCHECK.", "أسماء وصفية."],
          en: ["GiST exclusion and CHECK.", "Descriptive names."],
        },
        hint: { ar: "tstzrange مع &&.", en: "tstzrange with &&." },
        solution: {
          language: "sql",
          code: "CREATE TABLE app.bookings (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  room_id bigint NOT NULL, during tstzrange NOT NULL,\n  CONSTRAINT bookings_no_overlap\n    EXCLUDE USING gist (room_id WITH =, during WITH &&)\n);\nALTER TABLE app.orders ADD CONSTRAINT orders_discount_sane\n  CHECK (discount >= 0 AND discount <= total);",
          explanation: {
            ar: "تداخل وخصم مستحيل مرفوضان في القاعدة.",
            en: "Overlap and impossible discount rejected in-database.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترحيل بلا توقف",
          en: "Exercise: zero-downtime migration",
        },
        prompt: {
          ar: "إضافة phone إلزامي موثق لملايين عملاء بلا قفل طويل على إصدارين.",
          en: "Add mandatory verified phone to millions of customers, no long lock, two releases.",
        },
        requirements: {
          ar: ["قابل فراغ ثم دفعات ثم قيد.", "فهرس متزامن إن لزم."],
          en: ["Nullable, batches, constraint.", "Concurrent index if needed."],
        },
        hint: { ar: "NOT VALID ثم VALIDATE.", en: "NOT VALID then VALIDATE." },
        solution: {
          language: "sql",
          code: "-- Release 1: expand\nALTER TABLE app.customers ADD COLUMN phone text;\n-- dual-write + batch backfill by id range\n-- Release 2: contract\nALTER TABLE app.customers ADD CONSTRAINT customers_phone_nn\n  CHECK (phone IS NOT NULL) NOT VALID;\nALTER TABLE app.customers VALIDATE CONSTRAINT customers_phone_nn;\nALTER TABLE app.customers ALTER COLUMN phone SET NOT NULL;",
          explanation: {
            ar: "متوافق سابقًا بلا قفل فحص طويل.",
            en: "Backward compatible, no long scan lock.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قيود قاعدة حقيقة وتحقق تطبيق تجربة.",
      "حذف قرار منتج وتسلسل لملكية فقط.",
      "NULLS NOT DISTINCT وإقصاء قواعد أبعد من فرادة.",
      "مخططات تنظيم ومسار بحث أمن يثبّت.",
      "توسع وانكماش وCONCURRENTLY وNOT VALID بلا توقف.",
    ],
    takeawaysEn: [
      "Database constraints truth, app validation UX.",
      "Delete is product decision; cascade ownership only.",
      "NULLS NOT DISTINCT and exclusion go beyond uniqueness.",
      "Schemas organize; search_path security to pin.",
      "Expand-contract, CONCURRENTLY, NOT VALID: zero downtime.",
    ],
    glossary: [
      {
        term: "Exclusion constraint",
        definition: {
          ar: "يمنع تعارضًا كتداخل حجز.",
          en: "Prevents conflicts like booking overlap.",
        },
      },
      {
        term: "Expand-contract",
        definition: {
          ar: "ترحيل متوافق إصدارين.",
          en: "Two-release compatible migration.",
        },
      },
      {
        term: "search_path",
        definition: { ar: "حل أسماء مخططات.", en: "Schema name resolution." },
      },
      {
        term: "NOT VALID",
        definition: {
          ar: "قيد لا يفحص قديمًا حتى تصديق.",
          en: "Constraint not scanning old until validation.",
        },
      },
      {
        term: "Concurrent index",
        definition: {
          ar: "يبنى دون منع كتابة.",
          en: "Built without blocking writes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: constraints and safe migration\nCREATE TABLE IF NOT EXISTS app.bookings (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  room_id bigint NOT NULL, during tstzrange NOT NULL,\n  CONSTRAINT bookings_no_overlap\n    EXCLUDE USING gist (room_id WITH =, during WITH &&)\n);\nCREATE INDEX CONCURRENTLY IF NOT EXISTS customers_created_idx\n  ON app.customers (created_at DESC);",
    quiz: [
      {
        questionAr: "حجزان متداخلان لغرفة يُرفض ثانيهما في القاعدة. الأداة؟",
        questionEn:
          "Overlapping room bookings, second rejected in-database. Tool?",
        optionsAr: [
          "إقصاء GiST على نطاق",
          "UNIQUE room_id",
          "CHECK بسيط",
          "B-tree",
        ],
        optionsEn: [
          "GiST exclusion on range",
          "UNIQUE room_id",
          "Simple CHECK",
          "B-tree",
        ],
        answer: 0,
        explanationAr: "إقصاء يعمم فرادة لتداخل زمني.",
        explanationEn: "Exclusion generalizes uniqueness to time overlap.",
      },
      {
        questionAr: "حذف عميل مسح طلباته التاريخية. السبب؟",
        questionEn: "Deleting customer erased historical orders. Cause?",
        optionsAr: [
          "فهرس مفقود",
          "CASCADE غير مقصود",
          "معاملة طويلة",
          "مسار بحث",
        ],
        optionsEn: [
          "Missing index",
          "Unintended CASCADE",
          "Long transaction",
          "search_path",
        ],
        answer: 1,
        explanationAr: "تسلسل يمسح تابعين؛ تاريخ يحتاج تقييدًا وأرشفة.",
        explanationEn:
          "Cascade deletes dependents; history needs restrict/archive.",
      },
      {
        questionAr: "فهرس جديد على حي بكتابة مستمرة. الآمن؟",
        questionEn: "New index on live table with writes. Safe way?",
        optionsAr: ["داخل معاملة", "إيقاف ساعة", "CONCURRENTLY", "حذف بيانات"],
        optionsEn: [
          "In transaction",
          "Stop an hour",
          "CONCURRENTLY",
          "Delete data",
        ],
        answer: 2,
        explanationAr: "متزامن لا يمنع كتابة ولا داخل معاملة.",
        explanationEn: "Concurrent does not block writes, not in transaction.",
      },
      {
        questionAr: "عمود يصبح إلزاميًا على ضخم بلا توقف. الترتيب؟",
        questionEn:
          "Column becomes mandatory on huge table, no downtime. Order?",
        optionsAr: [
          "NOT NULL فورًا",
          "حذف وإعادة بناء",
          "إلزامي مباشرة",
          "فراغ، دفعات، NOT VALID، تصديق",
        ],
        optionsEn: [
          "NOT NULL now",
          "Drop and rebuild",
          "Mandatory directly",
          "Nullable, batches, NOT VALID, validate",
        ],
        answer: 3,
        explanationAr: "توسع وانكماش بتصديق خفيف نمط إنتاج آمن.",
        explanationEn:
          "Expand-contract with light validation is safe production pattern.",
      },
    ],
  },
  {
    slug: "querying-postgres-essentials",
    titleAr:
      "استعلامات PostgreSQL المميزة (Distinctive Querying): ILIKE وDISTINCT ON وRETURNING وUPSERT وLATERAL",
    titleEn:
      "Distinctive PostgreSQL querying: ILIKE, DISTINCT ON, RETURNING, UPSERT, and LATERAL",
    summaryAr:
      "فوق SQL القياسية أدوات يومية: بحث غير حساس للحالة، أحدث صف لكل مجموعة، إرجاع معدّل، إدخال أو تحديث ذري، ربط جانبي، وسلاسل تقويم. تختصر كود تطبيق إلى استعلام صحيح تحت التزامن.",
    summaryEn:
      "Beyond standard SQL, daily tools: case-insensitive search, latest row per group, returning modified rows, atomic insert-or-update, lateral joins, and calendar series. They collapse app code into one query correct under concurrency.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/queries.html",
    prerequisitesAr: [
      "أساسيات SQL: ربط وتجميع ونوافذ وفرعيات.",
      "دروس سابقة: جداول متجر وقيود.",
    ],
    prerequisitesEn: [
      "SQL Fundamentals: joins, aggregation, windows, subqueries.",
      "Previous lessons: store tables and constraints.",
    ],
    objectivesAr: [
      "ILIKE بفهارس مناسبة وحدودها.",
      "أحدث صف لكل مجموعة بـDISTINCT ON ونوافذ.",
      "RETURNING في إدخال وتعديل وحذف.",
      "UPSERT ذري بـON CONFLICT وشرط تحديث.",
      "LATERAL وgenerate_series وتقويم بلا فجوات.",
    ],
    objectivesEn: [
      "ILIKE with suitable indexes and limits.",
      "Latest row per group with DISTINCT ON and windows.",
      "RETURNING in insert, update, delete.",
      "Atomic UPSERT with ON CONFLICT and update condition.",
      "LATERAL, generate_series, gapless calendars.",
    ],
    explanationAr: [
      "ILIKE نمطي غير حساس للحالة، مريح لكن بلا فهرس خاص مسح كامل كبير؛ trigram يسرّعه لاحقًا. مطابقة دقيقة غير حساسة بـcitext أو فهرس lower(email) واستعلام مطابق. اختر آلية وفهرسها معًا.",
      "DISTINCT ON (customer_id) بترتيب عميل ثم أحدثية يعطي آخر طلب لكل عميل بمرور واحد، اصطلاح PostgreSQL. بديل قياسي row_number. الأول أقصر وأسرع غالبًا والثاني أوضح قياسيًا؛ اعرف الاثنين.",
      "RETURNING يعيد متأثرًا من INSERT وUPDATE وDELETE فتلتقط معرفًا وافتراضيات ومحذوفًا لأرشفة بلا استعلام سباقي. UPSERT بـON CONFLICT ذري تحت تزامن بدل فحص ثم إدخال يتصادم.",
      "LATERAL فرعي في FROM يشير لأعمدة سابقة فيجلب أحدث ثلاثة لكل عميل بفهرس. generate_series سلاسل أرقام وتواريخ لتقارير بلا أيام مفقودة بربط تقويم أيسر وملء أصفار.",
    ],
    explanationEn: [
      "ILIKE is case-insensitive pattern search, convenient but a full scan on big tables without a special index; trigram speeds it later. Exact insensitive matching via citext or lower(email) index with matching query. Choose mechanism and index together.",
      "DISTINCT ON (customer_id) ordered by customer then recency gives latest order per customer in one pass, a PostgreSQL idiom. Standard alternative row_number. First shorter/faster often, second clearer standardly; know both.",
      "RETURNING yields affected rows from INSERT/UPDATE/DELETE, capturing ids, defaults, deleted rows without a racy second query. UPSERT with ON CONFLICT is atomic under concurrency instead of colliding check-then-insert.",
      "LATERAL lets a FROM subquery reference earlier columns, fetching latest three per customer via index. generate_series makes number/date series for reports with no missing days via left-joined calendar and zero fill.",
    ],
    sections: [
      {
        title: { ar: "أحدث صف لكل مجموعة", en: "Latest row per group" },
        paragraphs: {
          ar: [
            "آخر طلب لكل عميل فخ: MAX(created_at) لا يعطي بقية أعمدة صفه. DISTINCT ON بترتيب مجموعة ثم أحدثية يحلها.",
            "كاسر تعادل حتمي كمعرف وإلا اختار محرك أي متعادل. حتمية شرط تقارير قابلة إعادة إنتاج.",
          ],
          en: [
            "Latest order per customer trap: MAX(created_at) does not give its row's other columns. DISTINCT ON with group-then-recency ordering solves it.",
            "Deterministic tiebreaker like id or engine picks any tied row. Determinism is required for reproducible reports.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT DISTINCT ON (o.customer_id)\n  o.customer_id, o.id AS order_id, o.status, o.created_at\nFROM app.orders o\nORDER BY o.customer_id, o.created_at DESC, o.id DESC;",
          explanation: {
            ar: "أحدث طلب لكل عميل وكاسر تعادل.",
            en: "Latest order per customer with tiebreaker.",
          },
          expectedOutput: "customer_id | order_id | status",
        },
        table: {
          title: {
            ar: "قرار: أي أداة لهذا السؤال؟",
            en: "Decision: which tool?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "لماذا"],
            en: ["Question", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أحدث طلب لكل عميل",
                "DISTINCT ON",
                "مرور بترتيب مجموعة",
              ],
              cellsEn: [
                "Latest order per customer",
                "DISTINCT ON",
                "One pass, group order",
              ],
            },
            {
              cellsAr: ["أدخل أو حدّث مخزونًا", "ON CONFLICT", "ذري تزامنًا"],
              cellsEn: [
                "Insert or update inventory",
                "ON CONFLICT",
                "Atomic under concurrency",
              ],
            },
            {
              cellsAr: ["معرف مدخل فورًا", "RETURNING", "بلا سباقي ثانٍ"],
              cellsEn: [
                "Inserted id immediately",
                "RETURNING",
                "No racy second query",
              ],
            },
            {
              cellsAr: [
                "أيام صفرية بتقرير",
                "generate_series أيسر",
                "تقويم يملأ فجوات",
              ],
              cellsEn: [
                "Zero days in report",
                "generate_series left join",
                "Calendar fills gaps",
              ],
            },
            {
              cellsAr: ["أحدث 3 لكل عميل", "LATERAL وLIMIT", "فهرس لكل مجموعة"],
              cellsEn: [
                "Latest 3 per customer",
                "LATERAL + LIMIT",
                "Index per group",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترتيب DISTINCT ON",
            en: "Warning: DISTINCT ON ordering",
          },
          body: {
            ar: "ORDER BY يبدأ بتعبيرات DISTINCT ON نفسها وإلا خطأ أو غير مقصود.",
            en: "ORDER BY must start with DISTINCT ON expressions or error/unintended.",
          },
        },
      },
      {
        title: {
          ar: "UPSERT وRETURNING ذريًا",
          en: "Atomic UPSERT and RETURNING",
        },
        paragraphs: {
          ar: [
            "مخزون أو إعدادات أو استيراد متكرر: ON CONFLICT على فريد يقرر تحديثًا وEXCLUDED مقترح. WHERE تحديث يمنع أقدم فوق أحدث.",
            "DO NOTHING مع RETURNING يعيد صفًا عند إدخال فعلي فقط فيعرف تطبيق أنشأ أم وجد؛ نمط آمن متكرر Idempotent.",
          ],
          en: [
            "Inventory, settings, repeated import: ON CONFLICT on unique decides update, EXCLUDED is proposed. Update WHERE prevents older overwriting newer.",
            "DO NOTHING with RETURNING yields a row only on actual insert, so app knows created vs found; an idempotent pattern.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "INSERT INTO app.products (name, price, stock)\nVALUES ('PostgreSQL in Practice', 49.90, 40)\nON CONFLICT (name) DO UPDATE\n  SET price = EXCLUDED.price,\n      stock = app.products.stock + EXCLUDED.stock\nRETURNING id, name, stock;",
          explanation: {
            ar: "إدخال أو تحديث ذري يعيد نهائيًا.",
            en: "Atomic insert-or-update returning final row.",
          },
          expectedOutput: "id | PostgreSQL in Practice | 80",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: هدف تعارض صريح",
            en: "Tip: explicit conflict target",
          },
          body: {
            ar: "حدد قيدًا مقصودًا؛ تعارض آخر يفشل بصوت لا يُبتلع.",
            en: "Name intended constraint; other conflict fails loudly, not swallowed.",
          },
        },
      },
      {
        title: {
          ar: "تقويم بلا فجوات وLATERAL",
          en: "Gapless calendar and LATERAL",
        },
        paragraphs: {
          ar: [
            "مبيعات يومية تعرض صفرية؛ توليد أيام وربط أيسر يملأ فجوات. غياب صف معلومة لا فراغ عرض.",
            "LATERAL بحد لكل مجموعة وفهرس (customer_id, created_at DESC) يجلب أحدث بسرعة؛ ربط معتمد صف فانتبه كلفة مجموعات كثيرة.",
          ],
          en: [
            "Daily sales must show zero days; generated days left-joined fill gaps. Missing row is information, not display emptiness.",
            "LATERAL per-group LIMIT with (customer_id, created_at DESC) index fetches latest fast; row-dependent join, watch many-group cost.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT d::date AS day, COALESCE(SUM(o.total), 0) AS revenue\nFROM generate_series(date '2026-12-01', date '2026-12-31', interval '1 day') d\nLEFT JOIN app.orders o\n  ON o.created_at >= d AND o.created_at < d + interval '1 day'\nGROUP BY d ORDER BY d;",
          explanation: {
            ar: "تقويم مولّد يملأ صفرية مبيعات.",
            en: "Generated calendar fills zero-sales days.",
          },
          expectedOutput: "2026-12-01 | 0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حدود نصف مفتوحة",
            en: "Note: half-open ranges",
          },
          body: {
            ar: ">= بداية و< تالٍ أصح من BETWEEN على timestamptz ويستخدم فهرسًا.",
            en: ">= start and < next is more correct than BETWEEN on timestamptz and uses index.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ: فحص ثم إدخال", en: "Mistake: check-then-insert" },
        body: {
          ar: "بينهما تدخل أخرى وتصطدم؛ ON CONFLICT ذري.",
          en: "Another slips between and collides; ON CONFLICT atomic.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ILIKE بلا فهرس بملايين",
          en: "Mistake: ILIKE no index on millions",
        },
        body: {
          ar: "نمط % قائد لا B-tree؛ trigram أو بحث كامل.",
          en: "Leading % cannot B-tree; trigram or full-text.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: MAX بأعمدة غير مجمعة",
          en: "Mistake: MAX with non-aggregated columns",
        },
        body: {
          ar: "أحدث وقت لا يحدد بقية صفه؛ DISTINCT ON أو نافذة.",
          en: "Latest time does not identify row; DISTINCT ON or window.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أحدث حالة لكل منتج",
          en: "Exercise: latest status per product",
        },
        prompt: {
          ar: "أحدث تغيير سعر لكل منتج من price_history بكاسر تعادل ونسخة نافذة.",
          en: "Latest price change per product from price_history with tiebreaker and window version.",
        },
        requirements: {
          ar: ["DISTINCT ON ثم row_number.", "حتمية تعادل وقت."],
          en: ["DISTINCT ON then row_number.", "Deterministic time ties."],
        },
        hint: {
          ar: "ORDER BY product_id, changed_at DESC, id DESC",
          en: "ORDER BY product_id, changed_at DESC, id DESC",
        },
        solution: {
          language: "sql",
          code: "SELECT DISTINCT ON (product_id) product_id, price, changed_at\nFROM app.price_history\nORDER BY product_id, changed_at DESC, id DESC;",
          explanation: {
            ar: "أحدث لكل منتج بمرور وترتيب حتمي.",
            en: "Latest per product, one pass, deterministic.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استيراد آمن متكرر",
          en: "Exercise: safe repeated import",
        },
        prompt: {
          ar: "منتجات قد يعاد استيرادها: جديد يُدخل وسعر يحدث إن تغير ومعرفات تعود.",
          en: "Products may reimport: insert new, update price if changed, return ids.",
        },
        requirements: {
          ar: ["ON CONFLICT اسم فريد.", "شرط يمنع كتابة بلا تغيير."],
          en: ["ON CONFLICT unique name.", "Condition prevents no-op writes."],
        },
        hint: {
          ar: "IS DISTINCT FROM EXCLUDED.price",
          en: "IS DISTINCT FROM EXCLUDED.price",
        },
        solution: {
          language: "sql",
          code: "INSERT INTO app.products (name, price, stock) VALUES\n  ('SQL in Practice', 35.00, 10),\n  ('PostgreSQL in Practice', 49.90, 40)\nON CONFLICT (name) DO UPDATE SET price = EXCLUDED.price\nWHERE app.products.price IS DISTINCT FROM EXCLUDED.price\nRETURNING id, name;",
          explanation: {
            ar: "إعادة آمنة وتكتب تغييرًا حقيقيًا فقط.",
            en: "Safe rerun writing only real changes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DISTINCT ON أحدث لكل مجموعة بكاسر تعادل.",
      "RETURNING متأثر بلا سباقي ثانٍ.",
      "UPSERT ذري آمن تزامنًا وإعادة.",
      "generate_series تقاويم وLATERAL أحدث N.",
      "ILIKE يحتاج trigram بكبير.",
    ],
    takeawaysEn: [
      "DISTINCT ON latest per group with tiebreaker.",
      "RETURNING affected without racy second query.",
      "UPSERT atomic, safe concurrency and reruns.",
      "generate_series calendars, LATERAL latest-N.",
      "ILIKE needs trigram on large tables.",
    ],
    glossary: [
      {
        term: "DISTINCT ON",
        definition: {
          ar: "أول صف لكل مجموعة بترتيب.",
          en: "First row per group by order.",
        },
      },
      {
        term: "UPSERT",
        definition: {
          ar: "إدخال أو تحديث تعارض ذريًا.",
          en: "Atomic insert-or-update on conflict.",
        },
      },
      {
        term: "RETURNING",
        definition: {
          ar: "إرجاع متأثر بتعديل.",
          en: "Returning rows affected by modification.",
        },
      },
      {
        term: "LATERAL",
        definition: {
          ar: "ربط يعتمد أعمدة سابقة.",
          en: "Join depending on earlier columns.",
        },
      },
      {
        term: "EXCLUDED",
        definition: {
          ar: "مقترح في تعارض UPSERT.",
          en: "Proposed values in UPSERT conflict.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: distinctive querying\nSELECT DISTINCT ON (o.customer_id)\n  o.customer_id, o.id AS latest_order, o.status, o.created_at\nFROM app.orders o\nORDER BY o.customer_id, o.created_at DESC, o.id DESC;\nINSERT INTO app.products (name, price, stock)\nVALUES ('PostgreSQL in Practice', 49.90, 40)\nON CONFLICT (name) DO UPDATE SET stock = app.products.stock + EXCLUDED.stock\nRETURNING id, stock;",
    quiz: [
      {
        questionAr: "معاملتان تستوردان منتجًا نفسه معًا. الذري؟",
        questionEn: "Two transactions import same product. Atomic solution?",
        optionsAr: [
          "ON CONFLICT DO UPDATE",
          "فحص ثم إدخال",
          "قفل جدول دائمًا",
          "تجاهل خطأ",
        ],
        optionsEn: [
          "ON CONFLICT DO UPDATE",
          "Check then insert",
          "Always lock table",
          "Ignore error",
        ],
        answer: 0,
        explanationAr: "UPSERT يحسم تعارضًا ذريًا تزامنًا.",
        explanationEn: "UPSERT resolves conflict atomically under concurrency.",
      },
      {
        questionAr: "أحدث طلب لكل عميل بكل أعمدته. الأقصر؟",
        questionEn: "Latest order per customer all columns. Shortest?",
        optionsAr: [
          "MAX فقط",
          "DISTINCT ON بترتيب",
          "GROUP BY وحده",
          "حذف قديم",
        ],
        optionsEn: [
          "MAX only",
          "DISTINCT ON with order",
          "GROUP BY alone",
          "Delete old",
        ],
        answer: 1,
        explanationAr: "DISTINCT ON أول لكل مجموعة بأحدثية.",
        explanationEn: "DISTINCT ON first per group by recency.",
      },
      {
        questionAr: "تقرير يومي يخفي صفرية. الإصلاح؟",
        questionEn: "Daily report hides zero days. Fix?",
        optionsAr: [
          "حذف أصفار",
          "ORDER BY فقط",
          "generate_series أيسر",
          "تجميع شهري",
        ],
        optionsEn: [
          "Delete zeros",
          "ORDER BY only",
          "generate_series left join",
          "Monthly grouping",
        ],
        answer: 2,
        explanationAr: "تقويم يضمن صفًا يوميًا وCOALESCE صفرًا.",
        explanationEn: "Calendar guarantees daily row, COALESCE zero.",
      },
      {
        questionAr: "ILIKE '%phone%' بطيء بملايين. سبب وحل؟",
        questionEn: "ILIKE '%phone%' slow on millions. Cause/fix?",
        optionsAr: [
          "B-tree يكفي",
          "حذف بحث",
          "ذاكرة فقط",
          "% قائد لا B-tree؛ trigram",
        ],
        optionsEn: [
          "B-tree suffices",
          "Remove search",
          "Memory only",
          "Leading % no B-tree; trigram",
        ],
        answer: 3,
        explanationAr: "جزئي يحتاج trigram أو بحثًا كاملًا.",
        explanationEn: "Substring needs trigram or full-text.",
      },
    ],
  },
];
