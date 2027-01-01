import type { CourseLesson } from "@/data/course-types";

export const webSecurityUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "sql-injection-prevention",
    titleAr:
      "حقن SQL ووقايته (SQL Injection Prevention): استعلامات مُعامَلة وأقل امتياز لقاعدة البيانات",
    titleEn:
      "SQL injection and its prevention: parameterized queries and least-privilege databases",
    summaryAr:
      "حقن SQL من أقدم ثغرات الويب وأخطرها: مدخل مستخدم يدمج في نص استعلام فيتحول من بيانات إلى منطق SQL يغير معنى الاستعلام. الوقاية حاسمة ومعروفة منذ عقود: استعلامات مُعامَلة تفصل الكود عن البيانات فصلًا بنيويًا، مع ORM آمن، وقوائم سماح لما لا يُعامَل كأسماء الأعمدة والترتيب، وحساب قاعدة بيانات بأقل امتياز يحصر أثر أي خطأ. ندرس الآلية دفاعيًا لنغلقها لا لاستغلالها.",
    summaryEn:
      "SQL injection is among the oldest and most dangerous web flaws: user input concatenated into query text turns from data into SQL logic that changes the query's meaning. Prevention is decisive and decades-known: parameterized queries structurally separating code from data, safe ORM use, allowlists for what cannot be parameterized like column names and sort order, and a least-privilege database account containing any mistake. We study the mechanism defensively to close it, not exploit it.",
    duration: "90 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
    prerequisitesAr: [
      "أساسيات SQL: SELECT وWHERE وبارامترات.",
      "درس التحقق والترميز: قوائم السماح وحدود الثقة.",
      "أمثلة على قاعدة بيانات افتراضية ومختبرك فقط؛ لا تجريب على أنظمة غيرك أبدًا.",
    ],
    prerequisitesEn: [
      "SQL basics: SELECT, WHERE, and parameters.",
      "Validation and encoding lesson: allowlists and trust boundaries.",
      "Examples on fictional databases and your lab only; never experiment on others' systems.",
    ],
    objectivesAr: [
      "شرح آلية الحقن: كيف يغير دمج النص معنى الاستعلام.",
      "كتابة استعلامات مُعامَلة في كود خادمي وORM دون دمج نصي.",
      "معالجة ما لا يُعامَل — أعمدة وترتيب واتجاه — بقوائم سماح.",
      "تطبيق أقل امتياز لحساب قاعدة البيانات وفصل حسابات القراءة والكتابة.",
      "اكتشاف أنماط الحقن في مراجعة كود واختبارات آلية.",
    ],
    objectivesEn: [
      "Explain injection mechanics: how string concatenation changes query meaning.",
      "Write parameterized queries in server code and ORM without concatenation.",
      "Handle non-parameterizable parts—columns, sorting, direction—with allowlists.",
      "Apply least privilege to database accounts, separating read and write accounts.",
      "Detect injection patterns in code review and automated tests.",
    ],
    explanationAr: [
      "الآلية ببساطة: تطبيق يبني استعلامًا بدمج مدخل المستخدم في نص SQL، فيستطيع مدخل مصمم بعلامات اقتباس ومنطق شرطي أن يغير بنية الاستعلام: شرط كان يجب أن يطابق مستخدمًا واحدًا يصبح صحيحًا دائمًا، أو استعلام بحث يتحول لقراءة جداول أخرى. جوهر العيب خلط قناتين: الكود والبيانات في سلسلة واحدة يفسرها محرك SQL كلها كأوامر. كل وقاية حقيقية تعيد فصل القناتين.",
      "الاستعلام المُعامَل (Parameterized Query / Prepared Statement) يرسل بنية الاستعلام ثابتة أولًا مع أماكن مخصصة للبيانات، ثم ترسل البيانات منفصلة فلا يعاد تفسيرها كـSQL مهما احتوت من اقتباسات. هذا هو الضابط الأساسي في كل لغة وإطار: placeholders في PDO وpsycopg وJDBC، ووسائط ORM الافتراضية. الهروب اليدوي من الاقتباسات بديل هش ينسى ترميزًا أو حالة؛ لا تستخدمه حيث توجد المعاملة، وهي موجودة دائمًا تقريبًا.",
      "ما لا يمكن معاملته: أسماء الجداول والأعمدة واتجاه الترتيب وكلمات SQL البنيوية لا تقبل placeholders. حلها قوائم سماح صريحة: خريطة من خيارات واجهة معروفة إلى أعمدة ثابتة في الكود، واتجاه من قيمتين فقط. وحذر خاص من الاستعلامات الديناميكية في التقارير والبحث المتقدم حيث تتسلل الدمجات النصية بحجة المرونة؛ كل دمج يجب أن يمر بقائمة سماح موثقة ومراجعة.",
      "طبقات حصر إضافية: حساب قاعدة بيانات التطبيق بأقل امتياز — لا صلاحيات حذف جداول ولا قراءة جداول خارج حاجته، وحساب قراءة فقط للتقارير، وفصل حسابات البيئات. رسائل خطأ عامة لا تكشف بنية الاستعلام. تسجيل ومراقبة أخطاء SQL والاستعلامات الشاذة الحجم. واختبارات آلية ومراجعة كود تبحث عن أنماط الدمج النصي في الاستعلامات كقاعدة فريق لا تتسامح.",
    ],
    explanationEn: [
      "The mechanism simply: an app builds a query by concatenating user input into SQL text, so input crafted with quotes and conditional logic can change the query's structure: a condition meant to match one user becomes always true, or a search query turns into reading other tables. The flaw's essence is mixing two channels, code and data, in one string the SQL engine interprets entirely as commands. Every real prevention re-separates the channels.",
      "A parameterized query (prepared statement) sends the fixed query structure first with placeholders for data, then sends data separately so it is never re-interpreted as SQL whatever quotes it contains. This is the primary control in every language and framework: placeholders in PDO, psycopg, JDBC, and default ORM arguments. Manual quote escaping is a fragile alternative that forgets an encoding or case; never use it where parameterization exists, which is nearly everywhere.",
      "What cannot be parameterized: table and column names, sort direction, structural SQL keywords accept no placeholders. Their solution is explicit allowlists: a map from known UI options to fixed columns in code, direction from two values only. Special caution with dynamic queries in reports and advanced search where concatenation sneaks in claiming flexibility; every concatenation must pass a documented allowlist and review.",
      "Additional containment layers: the app's database account at least privilege—no table-drop rights, no reading tables beyond its need, a read-only account for reports, separate accounts per environment. Generic errors revealing no query structure. Logging and monitoring SQL errors and abnormally large queries. Automated tests and code review hunting string-concatenation patterns in queries as a zero-tolerance team rule.",
    ],
    sections: [
      {
        title: {
          ar: "من الدمج الخطر إلى المعاملة الآمنة",
          en: "From dangerous concatenation to safe parameterization",
        },
        paragraphs: {
          ar: [
            "قارن شكلين لاستعلام دخول: دمج نصي يجعل المدخل جزءًا من منطق الشرط، ومعاملة تجعل المدخل قيمة تقارن فقط. الفرق سطر واحد في الكود وفارق كامل في الأمان؛ لهذا مراجعة الكود تبحث عن الدمج في أي استعلام كإنذار أحمر فوري.",
            "ORM لا يعفي تلقائيًا: استعلامات ORM الخام بدمج نصي تعيد الثغرة، بينما واجهاته المعتادة تعامل القيم بأمان. اعرف أين يبني إطارك SQL وأين تتدخل أنت.",
          ],
          en: [
            "Compare two login-query shapes: concatenation making input part of condition logic, and parameterization making input merely a compared value. One line of code difference, a complete security difference; hence code review treats concatenation in any query as an instant red flag.",
            "An ORM does not automatically absolve: raw ORM queries with concatenation restore the flaw, while its usual APIs parameterize values safely. Know where your framework builds SQL and where you intervene.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nimport sqlite3\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE users (id INTEGER, email TEXT, status TEXT)\")\nconn.execute(\"INSERT INTO users VALUES (1, 'sara@example.com', 'active')\")\ncursor = conn.cursor()\nemail_from_user = \"sara@example.com' OR '1'='1\"\n# آمن: استعلام مُعامَل - بيانات أبدًا تصبح منطق SQL\ncursor.execute(\n    \"SELECT id, email FROM users WHERE email = ? AND status = ?\",\n    (email_from_user, \"active\"),\n)\n# نمط خطير لرفضه في مراجعة (أبدًا تكتب هذا):\n# query = \"SELECT ... WHERE email = '\" + email + \"'\"\nprint(\"rows for injected email:\", len(cursor.fetchall()))",
          explanation: {
            ar: "placeholders تفصل بنية الاستعلام عن قيم البيانات فصلًا بنيويًا.",
            en: "Placeholders structurally separate query structure from data values.",
          },
          expectedOutput:
            "rows for injected email: 0",
        },
        table: {
          title: {
            ar: "قرار: جزء الاستعلام وضابطه الصحيح",
            en: "Decision: query part and its correct control",
          },
          headers: {
            ar: ["الجزء", "الضابط", "مثال"],
            en: ["Part", "Control", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "قيم مقارنة وإدخال",
                "معاملة placeholders",
                "WHERE email = %s",
              ],
              cellsEn: [
                "Compared/inserted values",
                "Parameterized placeholders",
                "WHERE email = %s",
              ],
            },
            {
              cellsAr: [
                "عمود ترتيب",
                "قائمة سماح خريطة ثابتة",
                "مفتاح name ← full_name",
              ],
              cellsEn: [
                "Sort column",
                "Fixed-map allowlist",
                "key name → full_name",
              ],
            },
            {
              cellsAr: [
                "اتجاه ترتيب",
                "قيمتان فقط ASC/DESC",
                "خارجها افتراضي أو رفض",
              ],
              cellsEn: [
                "Sort direction",
                "ASC/DESC only",
                "Otherwise default or reject",
              ],
            },
            {
              cellsAr: [
                "صلاحيات الحساب",
                "أقل امتياز وفصل حسابات",
                "قراءة فقط للتقارير",
              ],
              cellsEn: [
                "Account rights",
                "Least privilege, split accounts",
                "Read-only for reporting",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الهروب اليدوي ليس بديلًا عن المعاملة",
            en: "Warning: manual escaping is no substitute for parameterization",
          },
          body: {
            ar: "حالة ترميز واحدة منسية تعيد الثغرة؛ المعاملة تفصل القناتين بنيويًا لا بعناية بشرية.",
            en: "One forgotten encoding case restores the flaw; parameterization separates channels structurally, not by human care.",
          },
        },
      },
      {
        title: {
          ar: "الترتيب والأعمدة الديناميكية بقوائم سماح",
          en: "Dynamic sorting and columns via allowlists",
        },
        paragraphs: {
          ar: [
            "واجهة تسمح بترتيب النتائج بالاسم أو التاريخ أو السعر: خريطة ثابتة من مفتاح الواجهة إلى عمود حقيقي، واتجاه من ASC وDESC فقط، وأي قيمة خارج الخريطة تعود للافتراضي أو ترفض. لا يصل نص المستخدم إلى SQL أبدًا، بل مفتاح يختار من قائمة كتبتها أنت.",
            "النمط نفسه لأسماء جداول التقارير وفلاتر البحث المتقدم: خيارات معدودة في الكود، لا نص حر في بنية الاستعلام.",
          ],
          en: [
            "A UI allowing sorting by name, date, or price: a fixed map from UI key to real column, direction from ASC and DESC only, any value outside the map falling back to default or rejected. User text never reaches SQL, only a key selecting from a list you wrote.",
            "The same pattern for report table names and advanced-search filters: enumerated options in code, never free text in query structure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nimport sqlite3\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE users (id INTEGER, full_name TEXT, created_at TEXT, price_cents INTEGER)\")\nconn.execute(\"INSERT INTO users VALUES (1, 'Sara', '2026-12-01', 500)\")\ncursor = conn.cursor()\nuser_sort_key, user_direction = \"date; DROP TABLE users\", \"desc\"\n# قائمة سماح لما لا يمكن تعميله\nSORT_COLUMNS = {\"name\": \"full_name\", \"date\": \"created_at\", \"price\": \"price_cents\"}\nDIRECTIONS = {\"asc\": \"ASC\", \"desc\": \"DESC\"}\ncolumn = SORT_COLUMNS.get(user_sort_key, \"created_at\")\ndirection = DIRECTIONS.get(user_direction, \"DESC\")\nquery = f\"SELECT id, full_name FROM users ORDER BY {column} {direction} LIMIT ?\"\ncursor.execute(query, (50,))  # values still parameterized\nprint(query)\nprint(cursor.fetchall())",
          explanation: {
            ar: "المستخدم يختار مفتاحًا، والكود وحده يكتب بنية SQL.",
            en: "The user picks a key; only code writes SQL structure.",
          },
          expectedOutput: "SELECT id, full_name FROM users ORDER BY created_at DESC LIMIT ?\n[(1, 'Sara')]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: f-string هنا آمنة لأن أجزاءها من قوائمك لا من المستخدم",
            en: "Note: the f-string here is safe because its parts come from your lists, not the user",
          },
          body: {
            ar: "المعيار مصدر كل جزء: ثابت في الكود أو من قائمة سماح، والقيم دائمًا مُعامَلة.",
            en: "The criterion is each part's source: constant in code or allowlisted, values always parameterized.",
          },
        },
      },
      {
        title: {
          ar: "أقل امتياز لقاعدة البيانات وحصر الأثر",
          en: "Database least privilege and impact containment",
        },
        paragraphs: {
          ar: [
            "حساب تطبيق بصلاحيات كاملة على كل الجداول يحوّل أي ثغرة صغيرة إلى كارثة شاملة. حساب بأقل امتياز: قراءة وكتابة جداول حاجته فقط، بلا حذف بنية، بلا صلاحيات إدارية، وكلمات مرور قوية من مدير أسرار، وشبكة مقيدة لا تصل قاعدة البيانات من الإنترنت مباشرة أبدًا.",
            "حساب تقارير قراءة فقط، وحساب ترحيلات منفصل يعمل وقت النشر فقط، ونسخ احتياطية مختبرة. إذا اخترق التطبيق يومًا، وجد المهاجم غرفة مقفلة لا المبنى كله.",
          ],
          en: [
            "An app account with full rights on all tables turns any small flaw into total disaster. Least-privilege account: read/write only its needed tables, no schema drops, no admin rights, strong passwords from a secrets manager, and network restrictions so the database is never directly internet-reachable.",
            "A read-only reporting account, a separate migrations account active only at deploy time, and tested backups. If the app is ever breached, the attacker finds a locked room, not the whole building.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Least-privilege app account sketch (adapt to your database)\nCREATE USER app_user WITH PASSWORD 'from-secrets-manager';\nGRANT SELECT, INSERT, UPDATE ON orders, customers TO app_user;\n-- No DROP, no superuser, no access to payroll or audit tables.\n-- Reporting gets its own read-only account:\nGRANT SELECT ON orders TO report_user;",
          explanation: {
            ar: "صلاحيات على قدر الحاجة تحصر أثر أي ثغرة.",
            en: "Need-sized permissions contain any flaw's impact.",
          },
          expectedOutput: "GRANT SELECT, INSERT, UPDATE ON orders, customers",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابحث في كودك عن دمج الاستعلامات دوريًا",
            en: "Tip: grep your codebase for query concatenation regularly",
          },
          body: {
            ar: "قاعدة CI بسيطة ترفض أنماط بناء SQL بالنصوص قبل أن تصل للإنتاج.",
            en: "A simple CI rule rejecting string-built SQL patterns before production.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: «نهرّب الاقتباسات بأنفسنا»",
          en: "Mistake: 'we escape quotes ourselves'",
        },
        body: {
          ar: "هروب يدوي ينسى ترميزًا أو سياقًا؛ المعاملة هي الضابط المعياري.",
          en: "Manual escaping forgets an encoding or context; parameterization is the standard control.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ORM يعني أمانًا تلقائيًا",
          en: "Mistake: ORM means automatic safety",
        },
        body: {
          ar: "استعلام خام مدمج داخل ORM يعيد الحقن كاملًا؛ راجع مواضع SQL الخام.",
          en: "A concatenated raw query inside an ORM restores injection fully; review raw-SQL spots.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حساب قاعدة بيانات بصلاحيات مدير",
          en: "Mistake: database account with admin rights",
        },
        body: {
          ar: "ثغرة واحدة تصبح حذف جداول وتسريب كل شيء؛ أقل امتياز دائمًا.",
          en: "One flaw becomes dropped tables and total leak; least privilege always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أعد كتابة بحث منتجات آمنًا",
          en: "Exercise: rewrite product search safely",
        },
        prompt: {
          ar: "بحث بفئة وسعر أقصى وترتيب يختاره المستخدم. اكتبه بمعاملة للقيم وقائمة سماح للترتيب وحساب أقل امتياز مقترح.",
          en: "Search by category, max price, and user-chosen sort. Write it with parameterized values, allowlisted sorting, and a proposed least-privilege account.",
        },
        requirements: {
          ar: [
            "قيم مُعامَلة وترتيب من خريطة ثابتة.",
            "حد نتائج ورفض مدخلات مشوهة.",
          ],
          en: [
            "Parameterized values, sorting from a fixed map.",
            "Result limit and malformed-input rejection.",
          ],
        },
        hint: {
          ar: "السعر قيمة تُعامَل، والترتيب مفتاح يختار من قائمتك.",
          en: "Price is a parameterized value; sort is a key choosing from your list.",
        },
        solution: {
          language: "python",
          code: 'SORT={"price":"price_cents","new":"created_at"}\ncol=SORT.get(sort_key,"created_at")\ncur.execute(f"SELECT id,name,price_cents FROM products "\n            f"WHERE category=%s AND price_cents<=%s ORDER BY {col} LIMIT %s",\n            (category, max_price_cents, 50))',
          explanation: {
            ar: "فصل كامل: قيم مُعامَلة وبنية من قوائم الكود.",
            en: "Full separation: parameterized values, structure from code lists.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة كود تبحث عن الحقن",
          en: "Exercise: code review hunting injection",
        },
        prompt: {
          ar: "اكتب قاعدة مراجعة لفريقك: أنماط مرفوضة، وأسئلة لكل استعلام ديناميكي، واختبار يثبت أن مدخلًا عدائي الشكل يعامل كبيانات.",
          en: "Write a team review rule: rejected patterns, questions for every dynamic query, and a test proving hostile-shaped input is treated as data.",
        },
        requirements: {
          ar: [
            "ثلاثة أنماط مرفوضة صريحة.",
            "اختبار على قاعدة مختبر ببيانات افتراضية.",
          ],
          en: [
            "Three explicit rejected patterns.",
            "A test on a lab database with fictional data.",
          ],
        },
        hint: {
          ar: "ابحث عن + وf-string وformat داخل بناء استعلامات.",
          en: "Hunt for +, f-strings, and format inside query building.",
        },
        solution: {
          language: "bash",
          code: "# بوابة grep CI: علّم SQL مبني سلسلة لمراجعة بشرية\ngrep -rnE 'execute\\(.*(\\+|f\"|\\.format)' src/ && echo 'REVIEW: possible concatenation' || echo 'clean'\n# Lab test: hostile-shaped email must match zero rows, not error or all rows",
          explanation: {
            ar: "بوابة آلية رخيصة تصيد النمط قبل الإنتاج.",
            en: "A cheap automated gate catches the pattern before production.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحقن خلط كود وبيانات؛ المعاملة تفصلهما بنيويًا.",
      "ما لا يُعامَل يُقيد بقائمة سماح ثابتة في الكود.",
      "الهروب اليدوي بديل هش لا تستخدمه.",
      "أقل امتياز لقاعدة البيانات يحصر أثر أي خطأ.",
      "راجع وابحث آليًا عن دمج الاستعلامات بلا تسامح.",
    ],
    takeawaysEn: [
      "Injection mixes code and data; parameterization separates them structurally.",
      "What cannot be parameterized is constrained by fixed code allowlists.",
      "Manual escaping is a fragile substitute; do not use it.",
      "Database least privilege contains any mistake's impact.",
      "Review and grep for query concatenation with zero tolerance.",
    ],
    glossary: [
      {
        term: "حقن SQL (SQL injection)",
        definition: {
          ar: "حقن SQL: مدخل يغير منطق الاستعلام.",
          en: "Input altering query logic.",
        },
      },
      {
        term: "الاستعلام المُعامَل (Parameterized query)",
        definition: {
          ar: "استعلام مُعامَل يفصل البنية عن القيم.",
          en: "Query separating structure from values.",
        },
      },
      {
        term: "البيان المحضّر (Prepared statement)",
        definition: {
          ar: "بيان محضر بplaceholders للبيانات.",
          en: "Statement with placeholders for data.",
        },
      },
      {
        term: "ربط الكائنات بالجداول (ORM)",
        definition: {
          ar: "ربط كائنات بجداول بواجهة برمجية.",
          en: "Object-relational mapping API over tables.",
        },
      },
      {
        term: "أقل امتياز (Least privilege)",
        definition: {
          ar: "أقل امتياز لازم للمهمة فقط.",
          en: "Only the privilege the task requires.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مُعامَل بروح: قيم مربوطة، أبدًا ملصقة\nquery='SELECT id FROM users WHERE email=%s'\nparams=('sara@example.com',)\nprint(query, params)",
    quiz: [
      {
        questionAr: "استعلام دخول يدمج البريد المدخل في نص SQL. العيب الجوهري؟",
        questionEn:
          "A login query concatenates the entered email into SQL text. Core flaw?",
        optionsAr: [
          "خلط الكود بالبيانات فيفسر المدخل كمنطق SQL",
          "بطء الاستعلام",
          "غياب فهرس",
          "طول البريد",
        ],
        optionsEn: [
          "Mixing code with data so input is interpreted as SQL logic",
          "Query slowness",
          "Missing index",
          "Email length",
        ],
        answer: 0,
        explanationAr: "الفصل البنيوي بالمعاملة هو العلاج.",
        explanationEn:
          "Structural separation via parameterization is the cure.",
      },
      {
        questionAr:
          "ترتيب نتائج يختاره المستخدم من الاسم أو التاريخ. التنفيذ الآمن؟",
        questionEn:
          "User-chosen result sorting by name or date. Safe implementation?",
        optionsAr: [
          "دمج نص الاختيار في ORDER BY",
          "خريطة ثابتة من مفتاح إلى عمود في الكود",
          "هروب اقتباسات الاختيار",
          "حذف الترتيب",
        ],
        optionsEn: [
          "Concatenate the choice into ORDER BY",
          "Fixed map from key to column in code",
          "Escape the choice's quotes",
          "Remove sorting",
        ],
        answer: 1,
        explanationAr: "الأعمدة لا تُعامَل؛ قوائم السماح حلها.",
        explanationEn:
          "Columns cannot be parameterized; allowlists solve them.",
      },
      {
        questionAr: "تطبيق يعمل بحساب قاعدة بيانات مدير كامل. الخطر المضاعف؟",
        questionEn:
          "An app runs with a full database admin account. Multiplied risk?",
        optionsAr: [
          "لا خطر",
          "الاستعلامات أسرع فقط",
          "أي ثغرة تصبح حذفًا وتسريبًا شاملًا",
          "النسخ أصعب",
        ],
        optionsEn: [
          "No risk",
          "Queries only faster",
          "Any flaw becomes total deletion and leak",
          "Backups harder",
        ],
        answer: 2,
        explanationAr: "أقل الامتياز يحصر الأثر في غرفة لا مبنى.",
        explanationEn:
          "Least privilege contains impact to a room, not the building.",
      },
      {
        questionAr: "ORM مستخدم لكن استعلامًا خامًا واحدًا يدمج مدخل بحث. الحكم؟",
        questionEn:
          "An ORM is used but one raw query concatenates search input. Verdict?",
        optionsAr: [
          "آمن بفضل ORM",
          "آمن إن كان البحث داخليًا",
          "يحتاج فهرسًا فقط",
          "الثغرة قائمة في ذلك المسار كاملة",
        ],
        optionsEn: [
          "Safe thanks to the ORM",
          "Safe if search is internal",
          "Only needs an index",
          "The flaw stands fully on that path",
        ],
        answer: 3,
        explanationAr: "الأمان لكل مسار استعلام لا لاسم الأداة.",
        explanationEn: "Safety is per query path, not per tool name.",
      },
    ],
  },
  {
    slug: "xss-prevention",
    titleAr:
      "XSS ووقايته (XSS Prevention): ترميز سياقي وتعقيم وCSP كطبقة أخيرة",
    titleEn:
      "XSS and its prevention: contextual encoding, sanitization, and CSP as a last layer",
    summaryAr:
      "XSS زرع سكربت في صفحة يثق بها متصفح الضحية فيعمل بأصل موقعك: يقرأ الصفحة ويتصرف باسم المستخدم. أنواعه مخزن ومنعكس وقائم على DOM، ووقايته الأساسية ترميز مخرجات بحسب السياق وقوالب مرمزة تلقائيًا، وتعقيم صارم عند HTML الغني، وTrusted Types وCSP كطبقات تخفيف لا بدائل عن الترميز. ندرسه دفاعيًا بأمثلة شكلية آمنة في مختبرك.",
    summaryEn:
      "XSS plants script in a page the victim's browser trusts, running with your site's origin: reading the page and acting as the user. Its types are stored, reflected, and DOM-based; core prevention is contextual output encoding and auto-escaping templates, strict sanitization for rich HTML, and Trusted Types plus CSP as mitigation layers, not encoding substitutes. We study it defensively with safe-shaped examples in your lab.",
    duration: "85 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
    prerequisitesAr: [
      "درس التحقق والترميز: سياقات HTML وخاصية ورابط وJS.",
      "سياسة نفس الأصل ولماذا يعمل السكربت المزروع بصلاحيات أصل موقعك.",
      "تجارب شكلية في مختبرك المعزول فقط وببيانات افتراضية.",
    ],
    prerequisitesEn: [
      "Validation and encoding lesson: HTML, attribute, URL, JS contexts.",
      "Same-origin policy and why planted script runs with your origin's privileges.",
      "Shape-only experiments in your isolated lab with fictional data.",
    ],
    objectivesAr: [
      "التمييز بين XSS مخزن ومنعكس وDOM ومصدر كل منها ومساره.",
      "تطبيق ترميز سياقي وقوالب مرمزة تلقائيًا دون تجاوزات خطرة.",
      "تعقيم HTML غني بمكتبة معروفة وقائمة وسوم وصفات صارمة.",
      "استخدام CSP وTrusted Types وHttpOnly كطبقات تخفيف مدروسة.",
      "مراجعة كود بحثًا عن مصارف DOM خطرة مثل innerHTML.",
    ],
    objectivesEn: [
      "Distinguish stored, reflected, and DOM XSS, each source and path.",
      "Apply contextual encoding and auto-escaping templates without dangerous bypasses.",
      "Sanitize rich HTML with a known library and strict tag/attribute allowlist.",
      "Use CSP, Trusted Types, and HttpOnly as deliberate mitigation layers.",
      "Review code hunting dangerous DOM sinks like innerHTML.",
    ],
    explanationAr: [
      "XSS ينجح حين تصل بيانات غير موثوقة إلى صفحة HTML دون ترميز سياقي فيفسرها المتصفح ككود لا كنص. السكربت المزروع يعمل بأصل موقعك: يقرأ محتوى الصفحة، ويرسل طلبات باسم المستخدم المسجل، ويعدل ما يراه. كوكي HttpOnly يمنع سرقة الكوكي نفسه لكنه لا يمنع السكربت من التصرف داخل الجلسة؛ لهذا XSS خطير حتى مع كوكيز محصنة.",
      "الأنواع ثلاثة: مخزن (Stored) يحفظ في قاعدة البيانات ويعرض لاحقًا لضحايا كثيرين كتعليق خبيث الشكل يراه مدير؛ منعكس (Reflected) يعود فورًا في رد على طلب مصمم كبحث يعرض مصطلحك دون ترميز؛ وDOM يحدث كليًا في المتصفح حين يأخذ سكربت الصفحة مصدرًا غير موثوق كجزء من الرابط ويضعه في مصرف خطر كـinnerHTML. الوقاية واحدة الجوهر: بيانات غير موثوقة لا تصبح كودًا أبدًا.",
      "الضابط الأساسي ترميز مخرجات بحسب السياق بقوالب مرمزة تلقائيًا في إطارك، وtextContent بدل innerHTML للنصوص، وفحص مخططات الروابط، وتسليم بيانات JavaScript كJSON مرمز. عند HTML غني حقيقي — مقالات منسقة بوسوم محدودة — عقّم بمكتبة معروفة محدثة (مثل DOMPurify في المتصفح) بقائمة وسوم وصفات صارمة، واختبر الناتج، وتذكّر أن التعقيم على الخادم وعند العرض أأمن من الثقة بما خزن.",
      "طبقات تخفيف تكمل ولا تستبدل: CSP صارمة بلا unsafe-inline تمنع تنفيذ سكربتات مزروعة كثيرة وتبلغ عن المحاولات؛ Trusted Types تجبر مصارف DOM على قبول قيم معقمة موقعة النوع؛ HttpOnly يحمي الكوكي؛ وSameSite يحد بعض الإرسال. لكن CSP فوق ترميز غائب سباق ترقيع؛ ابدأ بالترميز الصحيح في كل سياق ثم أضف الطبقات لتقليل أثر أي سهو.",
    ],
    explanationEn: [
      "XSS succeeds when untrusted data reaches an HTML page without contextual encoding and the browser interprets it as code, not text. Planted script runs with your site's origin: reading page content, sending requests as the logged-in user, altering what they see. HttpOnly cookies prevent stealing the cookie itself but not script acting inside the session; hence XSS stays dangerous even with hardened cookies.",
      "Three types: stored, saved in the database and later shown to many victims like a hostile-shaped comment an admin views; reflected, returned immediately in a response to a crafted request like search echoing your term unencoded; and DOM, happening entirely in the browser when page script takes an untrusted source like part of the URL and puts it into a dangerous sink like innerHTML. Prevention shares one essence: untrusted data never becomes code.",
      "The core control is contextual output encoding via your framework's auto-escaping templates, textContent instead of innerHTML for text, URL scheme checks, and delivering JavaScript data as encoded JSON. For genuinely rich HTML—formatted articles with limited tags—sanitize with a known updated library (like DOMPurify in the browser) with strict tag/attribute allowlists, test the output, and remember sanitizing on the server and at display beats trusting what was stored.",
      "Mitigation layers complement, never replace: a strict CSP without unsafe-inline blocks many planted scripts and reports attempts; Trusted Types force DOM sinks to accept type-signed sanitized values; HttpOnly protects the cookie; SameSite limits some sending. But CSP over missing encoding is a patching race; start with correct encoding in every context, then add layers to shrink any oversight's impact.",
    ],
    sections: [
      {
        title: {
          ar: "مصادر ومصارف: خريطة DOM XSS الدفاعية",
          en: "Sources and sinks: a defensive DOM XSS map",
        },
        paragraphs: {
          ar: [
            "في كود المتصفح، مصادر غير موثوقة: location.hash وsearch، وpostMessage من أصول أخرى، وبيانات API تعرض كما هي. مصارف خطرة: innerHTML وdocument.write وeval وإسناد href دون فحص. أي مسار من مصدر لمصرف دون ترميز أو تعقيم ثغرة تنتظر شكلها المناسب.",
            "البدائل الآمنة جاهزة: textContent للنص، وإنشاء عناصر بDOM API، وفحص مخطط الروابط، والتحقق من أصل رسائل postMessage قبل أي استخدام.",
          ],
          en: [
            "In browser code, untrusted sources: location.hash and search, postMessage from other origins, API data displayed as-is. Dangerous sinks: innerHTML, document.write, eval, href assignment without checks. Any path from source to sink without encoding or sanitization is a flaw awaiting its right shape.",
            "Safe alternatives are ready: textContent for text, building elements with DOM APIs, URL scheme checks, and verifying postMessage origin before any use.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nconst location = { search: \"?q=<script>alert(1)</script>\" };\nconst resultTitle = { textContent: \"\" };\nconst statusEl = { textContent: \"\" };\nconst window = { addEventListener() {} };\n// أنماط DOM آمنة\nconst term = new URLSearchParams(location.search).get('q') ?? '';\nresultTitle.textContent = `Results for: ${term}`; // نص، أبدًا HTML\n// postMessage: تحقق أصل قبل ثقة بيانات\nwindow.addEventListener('message', (e) => {\n  if (e.origin !== 'https://trusted.example.com') return;\n  statusEl.textContent = String(e.data?.status ?? '');\n});\nconsole.log(resultTitle.textContent);",
          explanation: {
            ar: "مصدر غير موثوق ينتهي نصًا آمنًا لا كودًا.",
            en: "Untrusted source ends as safe text, not code.",
          },
          expectedOutput: "Results for: <script>alert(1)</script>",
        },
        table: {
          title: {
            ar: "قرار: نوع XSS وضابطه الأساسي وطبقته",
            en: "Decision: XSS type, core control, and layer",
          },
          headers: {
            ar: ["النوع", "المسار", "الضابط الأساسي"],
            en: ["Type", "Path", "Core control"],
          },
          rows: [
            {
              cellsAr: [
                "مخزن",
                "قاعدة بيانات ثم عرض لآخرين",
                "ترميز عرض + تعقيم غني صارم",
              ],
              cellsEn: [
                "Stored",
                "Database then shown to others",
                "Display encoding + strict rich sanitization",
              ],
            },
            {
              cellsAr: [
                "منعكس",
                "طلب مصمم يعود في الرد فورًا",
                "ترميز سياقي لكل انعكاس",
              ],
              cellsEn: [
                "Reflected",
                "Crafted request echoed in response",
                "Contextual encoding of every reflection",
              ],
            },
            {
              cellsAr: [
                "DOM",
                "مصدر متصفح إلى مصرف خطر",
                "textContent ومصارف آمنة وTrusted Types",
              ],
              cellsEn: [
                "DOM",
                "Browser source to dangerous sink",
                "textContent, safe sinks, Trusted Types",
              ],
            },
            {
              cellsAr: [
                "كل الأنواع",
                "سهو في أي مسار",
                "CSP صارمة وHttpOnly تخفيفًا",
              ],
              cellsEn: [
                "All types",
                "Oversight on any path",
                "Strict CSP and HttpOnly as mitigation",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إطارك الحديث يرمّز افتراضيًا حتى تتجاوزه",
            en: "Note: your modern framework escapes by default until you bypass it",
          },
          body: {
            ar: "dangerouslySetInnerHTML وv-html وraw أعلام حمراء في المراجعة تتطلب تعقيمًا مبررًا موثقًا.",
            en: "dangerouslySetInnerHTML, v-html, and raw are review red flags requiring justified documented sanitization.",
          },
        },
      },
      {
        title: {
          ar: "HTML غني بتعقيم صارم واختبار ناتج",
          en: "Rich HTML with strict sanitization and output testing",
        },
        paragraphs: {
          ar: [
            "مقالات وتعليقات منسقة تحتاج وسومًا كفقرات وروابط وقوائم دون سكربتات ومعالجات أحداث وروابط بمخططات خبيثة. مكتبة تعقيم معروفة بقائمة سماح صريحة تحذف كل ما عداها، وتفرض rel آمنًا على الروابط الخارجية، وتحدّث باستمرار لأن تجاوزات التعقيم تكتشف وتُرقع.",
            "عقّم عند الحفظ وعند العرض إن أمكن، واختبر الناتج بمدخلات عدائية الشكل في مختبرك: وسوم سكربت ومعالجات وروابط مشبوهة يجب أن تختفي أو تتحول نصًا.",
          ],
          en: [
            "Formatted articles and comments need tags like paragraphs, links, and lists without scripts, event handlers, or malicious-scheme links. A known sanitizer with an explicit allowlist removes everything else, forces safe rel on external links, and updates continuously because sanitizer bypasses are found and patched.",
            "Sanitize at save and at display where possible, and test output with hostile-shaped inputs in your lab: script tags, handlers, and suspicious links must vanish or become text.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// نص غني: منقٍ مدقق + قائمة سماح صارمة (رسم مفاهيمي)\nimport DOMPurify from 'dompurify';\nconst clean = DOMPurify.sanitize(userHtml, {\n  ALLOWED_TAGS: ['p','b','i','em','strong','a','ul','li','code'],\n  ALLOWED_ATTR: ['href'], // لا معالجات حدث، أبدًا\n});\narticleEl.innerHTML = clean; // only sanitized output reaches the sink",
          explanation: {
            ar: "المصرف الخطر لا يقبل إلا ناتج تعقيم صارم مختبر.",
            en: "The dangerous sink accepts only strict tested sanitizer output.",
          },
          expectedOutput: "clean HTML with allowed tags only",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعقيم بتعابير منتظمة منزلي الصنع سيفشل",
            en: "Warning: homemade regex sanitization will fail",
          },
          body: {
            ar: "HTML لغة معقدة بترميزات وحالات حدية؛ مكتبة معروفة محدثة وحدها تصلح.",
            en: "HTML is a complex language of encodings and edge cases; only a known updated library suffices.",
          },
        },
      },
      {
        title: {
          ar: "CSP وTrusted Types كشبكة أمان أخيرة",
          en: "CSP and Trusted Types as a final safety net",
        },
        paragraphs: {
          ar: [
            "CSP بلا unsafe-inline وبلا unsafe-eval، وبمصادر سكربت محددة أو nonce لكل رد، تمنع تنفيذ أغلب السكربتات المزروعة حتى لو تسلل واحد، وتقاريرها تنبهك لمحاولات. ابدأ بوضع Report-Only لاكتشاف كسر شرعي ثم فعّل الفرض.",
            "Trusted Types في المتصفحات الداعمة تجعل innerHTML يقبل قيمًا من سياسة تعقيم معلنة فقط، فيتحول سهو مطور إلى خطأ صريح بدل ثغرة صامتة. طبقات فوق ترميز صحيح لا بدائل عنه.",
          ],
          en: [
            "CSP without unsafe-inline and unsafe-eval, with specific script sources or per-response nonces, blocks most planted scripts even if one slips through, and its reports alert you to attempts. Start in Report-Only to find legitimate breakage, then enforce.",
            "Trusted Types in supporting browsers make innerHTML accept only values from a declared sanitization policy, turning a developer oversight into an explicit error instead of a silent flaw. Layers over correct encoding, not substitutes.",
          ],
        },
        code: {
          language: "http",
          snippet:
            "# رسم CSP صارم (اضبط لتطبيقك، اختبر في Report-Only أولًا)\nContent-Security-Policy: default-src 'self'; script-src 'self' 'nonce-RANDOM_PER_RESPONSE'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; report-uri /csp-report",
          explanation: {
            ar: "سياسة صارمة تمنع السكربت المزروع وتبلغ عن المحاولة.",
            en: "A strict policy blocks planted script and reports the attempt.",
          },
          expectedOutput: "script-src 'self' 'nonce-...'",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب تقارير CSP كإنذار مبكر",
            en: "Tip: monitor CSP reports as early warning",
          },
          body: {
            ar: "تقرير انتهاك مفاجئ قد يعني محاولة زرع أو كسر نشر؛ كلاهما يستحق نظرًا سريعًا.",
            en: "A sudden violation report may mean a planting attempt or a broken deploy; both deserve a quick look.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حظر كلمة script فقط",
          en: "Mistake: blocking only the word script",
        },
        body: {
          ar: "معالجات أحداث وروابط ووسوم أخرى تنفذ دون كلمة script؛ ترميز سياقي هو الحل.",
          en: "Event handlers, links, and other tags execute without the word script; contextual encoding is the fix.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CSP بديلًا عن الترميز",
          en: "Mistake: CSP as an encoding substitute",
        },
        body: {
          ar: "سياسة مرنة أو سهو واحد يعيد التنفيذ؛ الترميز أولًا وCSP شبكة أخيرة.",
          en: "A lax policy or one oversight restores execution; encoding first, CSP last net.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: innerHTML ببيانات API «موثوقة»",
          en: "Mistake: innerHTML with 'trusted' API data",
        },
        body: {
          ar: "بيانات API قد تحمل زرع مستخدم آخر؛ كل مصدر خارج سيطرتك غير موثوق عند المصرف.",
          en: "API data may carry another user's plant; every source outside your control is untrusted at the sink.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أصلح صفحة بحث منعكسة الشكل",
          en: "Exercise: fix a reflected-shaped search page",
        },
        prompt: {
          ar: "صفحة تعرض مصطلح البحث بـinnerHTML وروابط نتائج بلا فحص مخطط. أعد كتابتها آمنة واختبر بمصطلحات عدائية الشكل في مختبرك.",
          en: "A page shows the search term via innerHTML and result links without scheme checks. Rewrite safely and test with hostile-shaped terms in your lab.",
        },
        requirements: {
          ar: [
            "المصطلح نص آمن والروابط مخططات مسموحة.",
            "اختبارات شكلية موثقة الناتج.",
          ],
          en: [
            "Term as safe text, links with allowed schemes.",
            "Documented shape tests with output.",
          ],
        },
        hint: {
          ar: "textContent للمصطلح وفحص URL للروابط كما في الدرس.",
          en: "textContent for the term, URL checks for links, as in the lesson.",
        },
        solution: {
          language: "javascript",
          code: "titleEl.textContent = `Results for ${term}`;\nfor (const r of results) {\n  const a = document.createElement('a');\n  const u = new URL(r.url, location.origin);\n  if (['https:','http:'].includes(u.protocol)) a.href = u.href;\n  a.textContent = r.title; listEl.append(a);\n}",
          explanation: {
            ar: "بناء DOM آمن يجعل البيانات نصًا وروابط مقيدة.",
            en: "Safe DOM building makes data text and links constrained.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة تعقيم لتعليقات منسقة",
          en: "Exercise: sanitization policy for formatted comments",
        },
        prompt: {
          ar: "حدد وسومًا وصفات مسموحة لتعليقات منسقة، وسياسة روابط خارجية، وخطة تحديث مكتبة التعقيم واختبار تجاوزات شكلية.",
          en: "Define allowed tags and attributes for formatted comments, external-link policy, sanitizer update plan, and shape-bypass tests.",
        },
        requirements: {
          ar: ["قائمة سماح صريحة مبررة بندًا بندًا.", "خطة تحديث واختبار دوري."],
          en: [
            "Explicit allowlist justified item by item.",
            "Update and periodic testing plan.",
          ],
        },
        hint: {
          ar: "كل وسم مسموح حاجة منتج حقيقية؛ ما لا حاجة له محذوف.",
          en: "Every allowed tag is a real product need; unneeded is removed.",
        },
        solution: {
          language: "javascript",
          code: "const policy={ALLOWED_TAGS:['p','b','i','a','ul','li','code','blockquote'],\n ALLOWED_ATTR:['href']};\n// External links: force rel='noopener noreferrer nofollow'\n// Update sanitizer monthly; regression-test hostile shapes in lab",
          explanation: {
            ar: "سياسة ضيقة محدثة مختبرة أأمن من تعقيم واسع منسي.",
            en: "A narrow, updated, tested policy beats wide forgotten sanitization.",
          },
        },
      },
    ],
    takeawaysAr: [
      "XSS بيانات تصبح كودًا بأصل موقعك؛ امنع التحول بالترميز.",
      "مخزن ومنعكس وDOM مسارات لجوهر واحد.",
      "قوالب مرمزة وtextContent وتعقيم صارم للغني.",
      "CSP وTrusted Types وHttpOnly طبقات تخفيف لا بدائل.",
      "كل تجاوز ترميز في المراجعة علم أحمر مبرر أو مرفوض.",
    ],
    takeawaysEn: [
      "XSS is data becoming code at your origin; prevent the transformation by encoding.",
      "Stored, reflected, and DOM are paths to one essence.",
      "Auto-escaping templates, textContent, strict sanitization for rich text.",
      "CSP, Trusted Types, HttpOnly are mitigation layers, not substitutes.",
      "Every escaping bypass in review is justified or rejected.",
    ],
    glossary: [
      {
        term: "البرمجة عبر المواقع (XSS)",
        definition: {
          ar: "برمجة عابرة للمواقع: سكربت مزروع يعمل بأصل موقعك.",
          en: "Planted script running at your site's origin.",
        },
      },
      {
        term: "البرمجة عبر المواقع المخزنة (Stored XSS)",
        definition: {
          ar: "XSS مخزن يعرض لاحقًا لضحايا آخرين.",
          en: "Stored and later shown to other victims.",
        },
      },
      {
        term: "مصرف DOM الخطر (DOM sink)",
        definition: {
          ar: "مصرف DOM خطر كـinnerHTML إن وصله غير موثوق.",
          en: "Dangerous DOM endpoint like innerHTML if untrusted data reaches it.",
        },
      },
      {
        term: "مكتبة تعقيم HTML (DOMPurify)",
        definition: {
          ar: "مكتبة تعقيم HTML معروفة للمتصفح.",
          en: "Well-known browser HTML sanitizer library.",
        },
      },
      {
        term: "الأنواع الموثوقة (Trusted Types)",
        definition: {
          ar: "أنواع موثوقة تجبر المصارف على قيم معقمة معلنة.",
          en: "Forces sinks to accept declared sanitized values.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// آمن ببناء\nconst el=document.createElement('p');\nel.textContent=userText; // دائمًا نص، أبدًا كود\nconsole.log('rendered as text');",
    quiz: [
      {
        questionAr:
          "تعليق محفوظ يعرض لمدير فينفذ سكربتًا بأصل الموقع. النوع والضابط؟",
        questionEn:
          "A saved comment shown to an admin executes script at the site origin. Type and control?",
        optionsAr: [
          "منعكس وحد معدل",
          "مخزن وترميز عرض أو تعقيم صارم",
          "DOM وحذف الكوكيز",
          "CSRF ورمز نموذج",
        ],
        optionsEn: [
          "Reflected and rate limiting",
          "Stored, with display encoding or strict sanitization",
          "DOM and deleting cookies",
          "CSRF and form token",
        ],
        answer: 1,
        explanationAr: "المخزن يعيش في البيانات ويصيب من يعرض له لاحقًا.",
        explanationEn: "Stored lives in data and hits whoever views it later.",
      },
      {
        questionAr: "كوكي HttpOnly موجود وXSS قائم. هل الجلسة آمنة تمامًا؟",
        questionEn:
          "HttpOnly cookie exists and XSS is present. Is the session fully safe?",
        optionsAr: [
          "نعم تمامًا",
          "نعم مع HTTPS",
          "الكوكي يحذف السكربت",
          "لا؛ السكربت يتصرف داخل الجلسة وإن لم يقرأ الكوكي",
        ],
        optionsEn: [
          "Yes, fully",
          "Yes with HTTPS",
          "Cookie deletes script",
          "No; script acts inside the session though it cannot read the cookie",
        ],
        answer: 3,
        explanationAr: "HttpOnly يحمي الكوكي لا أفعال الجلسة.",
        explanationEn: "HttpOnly protects the cookie, not session actions.",
      },
      {
        questionAr: "حظر كلمة script في التعليقات مع بقاء innerHTML. الحكم؟",
        questionEn:
          "Blocking the word script in comments while keeping innerHTML. Verdict?",
        optionsAr: [
          "قائمة حظر هشة؛ معالجات ووسوم أخرى تنفذ",
          "كافٍ",
          "كافٍ مع CSP مرنة",
          "يحتاج حد طول فقط",
        ],
        optionsEn: [
          "Fragile blocklist; handlers and other tags execute",
          "Sufficient",
          "Sufficient with lax CSP",
          "Only needs length limit",
        ],
        answer: 0,
        explanationAr: "الترميز السياقي أو التعقيم الصارم هو الضابط.",
        explanationEn:
          "Contextual encoding or strict sanitization is the control.",
      },
      {
        questionAr:
          "CSP صارمة مطبقة لكن ترميز المخرجات غائب في مسار. الموقف الصحيح؟",
        questionEn:
          "Strict CSP applied but output encoding missing on one path. Correct stance?",
        optionsAr: [
          "انتهى الخطر",
          "احذف CSP",
          "CSP شبكة أخيرة؛ أصلح الترميز في المسار نفسه",
          "زد unsafe-inline",
        ],
        optionsEn: [
          "Risk over",
          "Remove CSP",
          "CSP is a last net; fix encoding on the path itself",
          "Add unsafe-inline",
        ],
        answer: 2,
        explanationAr: "الطبقات تخفف أثر السهو ولا تلغي إصلاح جذره.",
        explanationEn:
          "Layers shrink oversight impact, never cancel root fixes.",
      },
    ],
  },
  {
    slug: "csrf-clickjacking-defense",
    titleAr:
      "CSRF وخطف النقر ووقايتهما (CSRF & Clickjacking Defense): رموز وSameSite وفحص أصل وإطارات",
    titleEn:
      "CSRF and clickjacking defense: tokens, SameSite, origin checks, and framing controls",
    summaryAr:
      "CSRF يستغل إرسال المتصفح الكوكيز تلقائيًا: موقع غريب يجعل متصفحك يرسل طلبًا مغيّرًا للحالة إلى موقع أنت مسجل فيه فينفذ بصلاحياتك. وخطف النقر يخفي موقعك في إطار شفاف ليخدع نقراتك. الوقاية منظومة: رمز CSRF لكل نموذج أو جلسة، SameSite، فحص Origin وReferer، طلبات GET بلا آثار جانبية، تأكيد وإعادة مصادقة للأفعال الحساسة، وframe-ancestors ضد التأطير.",
    summaryEn:
      "CSRF exploits the browser sending cookies automatically: a foreign site makes your browser send a state-changing request to a site where you are logged in, executing with your privileges. Clickjacking hides your site in a transparent frame to hijack your clicks. Defense is a system: CSRF tokens per form or session, SameSite, Origin and Referer checks, side-effect-free GETs, confirmation and re-authentication for sensitive actions, and frame-ancestors against framing.",
    duration: "90 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html",
    prerequisitesAr: [
      "درس HTTP والكوكيز: SameSite وسياسة نفس الأصل وفجوة الإرسال والقراءة.",
      "نماذج HTML وطرق GET وPOST وآثارها الجانبية.",
      "أمثلة على تطبيقك ومختبرك فقط.",
    ],
    prerequisitesEn: [
      "HTTP and cookies lesson: SameSite, same-origin policy, send/read gap.",
      "HTML forms, GET and POST methods, and side effects.",
      "Examples on your app and lab only.",
    ],
    objectivesAr: [
      "شرح آلية CSRF ولماذا لا تمنعها سياسة نفس الأصل وحدها.",
      "تطبيق رموز CSRF متزامنة مرتبطة بالجلسة والتحقق منها على الخادم.",
      "دمج SameSite وفحص Origin كطبقات مع الرمز لا بدائل منفردة.",
      "تصميم GET آمن بلا آثار جانبية وتأكيد أفعال حساسة بإعادة مصادقة.",
      "منع خطف النقر بـframe-ancestors وX-Frame-Options بوعي بحدودهما.",
    ],
    objectivesEn: [
      "Explain CSRF mechanics and why same-origin policy alone does not stop it.",
      "Implement synchronizer CSRF tokens bound to the session, verified on the server.",
      "Combine SameSite and Origin checks as layers with tokens, not solo substitutes.",
      "Design safe side-effect-free GETs and confirm sensitive actions with re-authentication.",
      "Prevent clickjacking with frame-ancestors and X-Frame-Options, aware of limits.",
    ],
    explanationAr: [
      "الآلية: أنت مسجل في مصرفك، ثم تزور صفحة غريبة فيها نموذج مخفي يرسل تلقائيًا طلب تحويل إلى مصرفك. متصفحك يرفق كوكي جلسة المصرف لأن الطلب موجه لنطاقه، فيصل الطلب مصادقًا كأنه منك. سياسة نفس الأصل تمنع الصفحة الغريبة من قراءة رد المصرف، لكن التحويل نُفذ قبل أي قراءة. CSRF هجوم على الثقة التلقائية بالكوكيز في طلبات مغيرة للحالة.",
      "الضابط الأساسي رمز CSRF (Synchronizer Token): قيمة عشوائية سرية مرتبطة بجلسة المستخدم توضع في كل نموذج مغيّر للحالة أو ترويسة طلب، ويتحقق الخادم منها قبل التنفيذ. الصفحة الغريبة لا تستطيع قراءة الرمز من صفحاتك بفضل نفس الأصل، فلا تستطيع تزوير طلب يحمله. أطر الويب الحديثة توفره جاهزًا؛ فعّله في كل مسار مغيّر للحالة ولا تستثنِ API يعتمد كوكيز بحجة أنه API.",
      "طبقات تعزز الرمز: SameSite=Lax أو Strict على كوكي الجلسة يحد الإرسال العابر للمواقع؛ فحص ترويسة Origin (وReferer احتياطيًا) على الطلبات المغيرة يرفض أصولًا غريبة؛ وتصميم GET آمن بلا آثار جانبية أبدًا — لا حذف ولا تحويل برابط GET، لأن Lax يسمح بكوكي التنقل العلوي. أفعال حساسة كتغيير البريد أو كلمة المرور أو تحويل كبير تطلب تأكيدًا وإعادة إدخال كلمة المرور أو MFA، فحتى طلب مزور ناجح الشكل يقف عند خطوة لا يملكها المهاجم.",
      "خطف النقر (Clickjacking) وجه آخر لاستغلال المتصفح: موقع غريب يؤطر موقعك بشفافية فوق أزرار وهمية، فنقرتك على «العب» تنقر فعليًا «حوّل» في صفحتك المؤطرة وأنت مسجل. الوقاية ترويسات تأطير: Content-Security-Policy frame-ancestors 'none' أو قائمة أصول مسموحة، وX-Frame-Options DENY أو SAMEORIGIN للمتصفحات القديمة. إن كان التأطير ميزة منتج كتضمين مشغل، قيده بأصول شركاء محددة لا بفتح عام.",
    ],
    explanationEn: [
      "The mechanism: you are logged into your bank, then visit a foreign page with a hidden form auto-submitting a transfer request to your bank. Your browser attaches the bank session cookie because the request targets its domain, so it arrives authenticated as you. Same-origin policy stops the foreign page reading the bank's response, but the transfer executed before any reading. CSRF attacks automatic cookie trust on state-changing requests.",
      "The core control is the synchronizer CSRF token: a secret random value bound to the user session, placed in every state-changing form or request header, verified by the server before execution. The foreign page cannot read the token from your pages thanks to same-origin policy, so it cannot forge a request carrying it. Modern frameworks provide it ready-made; enable it on every state-changing path and never exempt a cookie-based API claiming it is an API.",
      "Layers reinforcing the token: SameSite=Lax or Strict on the session cookie limits cross-site sending; Origin header checks (Referer as fallback) on state-changing requests reject foreign origins; and safe GET design with no side effects ever—no deletion or transfer via GET link, because Lax allows top-level navigation cookies. Sensitive actions like email or password change or large transfers require confirmation and password re-entry or MFA, so even a well-formed forged request stops at a step the attacker cannot pass.",
      "Clickjacking is another face of browser exploitation: a foreign site frames your site transparently over decoy buttons, so your click on 'Play' actually clicks 'Transfer' in your framed page while logged in. Prevention is framing headers: Content-Security-Policy frame-ancestors 'none' or an allowed-origin list, and X-Frame-Options DENY or SAMEORIGIN for older browsers. If framing is a product feature like an embeddable player, restrict it to specific partner origins, never open it generally.",
    ],
    sections: [
      {
        title: {
          ar: "رمز CSRF في نموذج وترويسة API",
          en: "CSRF tokens in forms and API headers",
        },
        paragraphs: {
          ar: [
            "نموذج تقليدي: حقل مخفي برمز الجلسة يتحقق منه الخادم بمقارنة ثابتة الزمن قبل أي تغيير حالة، ويدوّر الرمز عند تسجيل الدخول وتغير الصلاحيات. API بكوكيز: رمز يقرأه سكربت أصلك من كوكي أو صفحة ويرسله ترويسة مخصصة؛ الطلب العابر البسيط لا يستطيع إضافة ترويسة مخصصة دون Preflight يفشل لغياب إذن CORS.",
            "API برموز Bearer في ترويسة Authorization لا يرسلها المتصفح تلقائيًا فلا CSRF كلاسيكي عليه، لكنه ينتقل لخطر سرقة الرمز بـXSS؛ اختيار آلية المصادقة مقايضة واعية تعود في درس الجلسات.",
          ],
          en: [
            "Traditional form: a hidden field with the session token, verified server-side with constant-time comparison before any state change, rotated at login and privilege change. Cookie-based API: a token your origin's script reads from a cookie or page and sends as a custom header; a simple cross-origin request cannot add custom headers without a preflight that fails absent CORS permission.",
            "A Bearer-token API in the Authorization header is not sent automatically by the browser, so no classic CSRF, but risk shifts to token theft via XSS; auth mechanism choice is a conscious tradeoff revisited in the sessions lesson.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!-- State-changing form with synchronizer token -->\n<form method="post" action="/settings/email">\n  <input type="hidden" name="csrf_token" value="{{ session_csrf_token }}">\n  <label>New email <input name="email" type="email" required></label>\n  <button type="submit">Change email</button>\n</form>\n<!-- Server: verify token matches session before any change -->',
          explanation: {
            ar: "رمز سري لا تقرؤه الصفحات الغريبة يحرس كل تغيير حالة.",
            en: "A secret token foreign pages cannot read guards every state change.",
          },
          expectedOutput: "csrf_token verified server-side",
        },
        table: {
          title: {
            ar: "قرار: تهديد المتصفح وضابطه الأساسي وطبقته",
            en: "Decision: browser threat, core control, and layer",
          },
          headers: {
            ar: ["التهديد", "الضابط الأساسي", "طبقة معززة"],
            en: ["Threat", "Core control", "Reinforcing layer"],
          },
          rows: [
            {
              cellsAr: [
                "CSRF نموذج تقليدي",
                "رمز متزامن مرتبط بالجلسة",
                "SameSite وفحص Origin",
              ],
              cellsEn: [
                "Classic form CSRF",
                "Session-bound synchronizer token",
                "SameSite and Origin check",
              ],
            },
            {
              cellsAr: [
                "CSRF على API بكوكيز",
                "رمز في ترويسة مخصصة",
                "CORS مقيد وفحص Origin",
              ],
              cellsEn: [
                "Cookie API CSRF",
                "Token in custom header",
                "Restricted CORS and Origin check",
              ],
            },
            {
              cellsAr: [
                "فعل حساس مزور",
                "تأكيد وإعادة مصادقة",
                "رمز CSRF وحد معدل وتسجيل",
              ],
              cellsEn: [
                "Forged sensitive action",
                "Confirmation and re-authentication",
                "CSRF token, rate limit, logging",
              ],
            },
            {
              cellsAr: [
                "خطف نقر بتأطير",
                "frame-ancestors 'none'",
                "X-Frame-Options DENY",
              ],
              cellsEn: [
                "Clickjacking by framing",
                "frame-ancestors 'none'",
                "X-Frame-Options DENY",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إطارك يوفر الرمز جاهزًا غالبًا؛ مهمتك تفعيله بلا استثناءات",
            en: "Note: your framework usually provides tokens ready-made; your job is enabling without exceptions",
          },
          body: {
            ar: "مسار واحد مستثنى مغيّر للحالة يكفي المهاجم؛ جرد المسارات واختبر غياب الرمز.",
            en: "One exempt state-changing path suffices for an attacker; inventory paths and test missing-token rejection.",
          },
        },
      },
      {
        title: {
          ar: "فحص Origin وGET آمن وتأكيد حساس",
          en: "Origin checks, safe GET, and sensitive confirmation",
        },
        paragraphs: {
          ar: [
            "على كل طلب مغيّر للحالة، قارن Origin بأصولك المسموحة وارفض الغريب أو الغائب حيث تتوقع حضوره في المتصفحات الحديثة. واجعل GET للقراءة فقط بلا استثناء تاريخي: روابط حذف وتفعيل وإلغاء اشتراك مغيرة للحالة تحول إلى POST مؤكد أو روابط موقعة قصيرة العمر لغرض واحد.",
            "أفعال لا رجعة فيها أو مالية تطلب خطوة تأكيد تعرض ملخص الفعل وإعادة مصادقة؛ التأكيد وحده بلا رمز لا يكفي لأن الطلب المزور قد يستهدف خطوة التأكيد نفسها إن صممت بلا حماية.",
          ],
          en: [
            "On every state-changing request, compare Origin to your allowed origins and reject foreign or unexpectedly absent values in modern browsers. Make GET read-only with no historical exceptions: delete, activate, and unsubscribe state-changing links become confirmed POSTs or short-lived single-purpose signed links.",
            "Irreversible or financial actions require a confirmation step showing an action summary plus re-authentication; confirmation alone without a token is insufficient because a forged request may target the confirmation step itself if unprotected.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from types import SimpleNamespace\n# طبقة فحص أصل لطلبات مغيرة حالة\nALLOWED_ORIGINS = {\"https://app.example.com\"}\ndef check_origin(request):\n    if request.method in (\"POST\", \"PUT\", \"PATCH\", \"DELETE\"):\n        origin = request.headers.get(\"Origin\")\n        if origin not in ALLOWED_ORIGINS:\n            raise PermissionError(\"cross-origin state change rejected\")\n    # GET handlers must never change state\ntry:\n    check_origin(SimpleNamespace(method=\"POST\", headers={\"Origin\": \"https://evil.example\"}))\nexcept PermissionError as e:\n    print(e)\ncheck_origin(SimpleNamespace(method=\"POST\", headers={\"Origin\": \"https://app.example.com\"}))\nprint(\"allowed origin passed\")",
          explanation: {
            ar: "طبقة فحص أصل فوق الرمز وSameSite لا بديلًا عنهما.",
            en: "An Origin-check layer over token and SameSite, not a replacement.",
          },
          expectedOutput: "cross-origin state change rejected\nallowed origin passed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف برابط GET يهزم SameSite=Lax",
            en: "Warning: deletion via GET link defeats SameSite=Lax",
          },
          body: {
            ar: "التنقل العلوي يرسل الكوكي مع Lax؛ رابط حذف واحد في صفحة غريبة أو بريد ينفذ.",
            en: "Top-level navigation sends the cookie under Lax; one delete link on a foreign page or email executes.",
          },
        },
      },
      {
        title: {
          ar: "منع التأطير الخادع بترويسات صريحة",
          en: "Blocking deceptive framing with explicit headers",
        },
        paragraphs: {
          ar: [
            "الافتراضي الآمن لصفحات التطبيق: frame-ancestors 'none' في CSP وX-Frame-Options: DENY احتياطيًا. صفحات تحتاج تأطيرًا ذاتيًا كمعاينة داخلية: 'self' وSAMEORIGIN. تضمين شركاء: قائمة أصول محددة تراجع دوريًا وتحذف المنتهي منها.",
            "اختبر بتأطير صفحتك من أصل آخر في مختبرك وتأكد أن المتصفح يرفض العرض، ولا تعتمد سكربتات كسر إطار قديمة تتجاوز بسهولة.",
          ],
          en: [
            "Safe default for app pages: frame-ancestors 'none' in CSP with X-Frame-Options: DENY as fallback. Pages needing self-framing like internal preview: 'self' and SAMEORIGIN. Partner embeds: a specific origin list reviewed periodically, expired entries removed.",
            "Test by framing your page from another origin in your lab and confirming the browser refuses display; do not rely on old frame-busting scripts, easily bypassed.",
          ],
        },
        code: {
          language: "http",
          snippet:
            "# ترويسات مضادة نقر مختطف لصفحات تطبيق\nContent-Security-Policy: frame-ancestors 'none'\nX-Frame-Options: DENY\n# صفحة تضمين شريك بدلًا:\n# Content-Security-Policy: frame-ancestors https://partner.example.com",
          explanation: {
            ar: "ترويستا تأطير صريحتان تغلقان خطف النقر افتراضيًا.",
            en: "Two explicit framing headers close clickjacking by default.",
          },
          expectedOutput: "frame-ancestors 'none'",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راجع صفحات التأطير المسموح كقائمة شركاء",
            en: "Tip: review frame-allowed pages like a partner list",
          },
          body: {
            ar: "كل أصل مسموح بتأطيرك ثقة ممنوحة؛ وثق سببها ومالكها وتاريخ مراجعتها.",
            en: "Every origin allowed to frame you is granted trust; document its reason, owner, and review date.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتماد على SameSite وحده",
          en: "Mistake: relying on SameSite alone",
        },
        body: {
          ar: "نطاق فرعي مخترق وGET مغيّر للحالة يتجاوزانه؛ الرمز وفحص الأصل طبقات واجبة.",
          en: "A compromised subdomain and state-changing GET bypass it; token and Origin checks are required layers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استثناء API الكوكيز من الرمز",
          en: "Mistake: exempting cookie APIs from tokens",
        },
        body: {
          ar: "المتصفح يرسل الكوكي للـAPI كما للنموذج؛ كل تغيير حالة يحتاج حماية.",
          en: "The browser sends cookies to APIs as to forms; every state change needs protection.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تأكيد بلا رمز ولا إعادة مصادقة",
          en: "Mistake: confirmation without token or re-authentication",
        },
        body: {
          ar: "طلب مزور يستهدف خطوة التأكيد نفسها؛ احمِ الخطوة واطلب سرًا لا يملكه المهاجم.",
          en: "A forged request targets the confirmation step itself; protect the step and demand a secret the attacker lacks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حماية تغيير بريد وبريد تأكيد",
          en: "Exercise: protect email change and confirmation",
        },
        prompt: {
          ar: "صمم حماية تغيير بريد الحساب: رمز CSRF وSameSite وفحص Origin وإعادة مصادقة وإشعار للبريد القديم ورابط تأكيد موقع قصير العمر.",
          en: "Design account email-change protection: CSRF token, SameSite, Origin check, re-authentication, old-email notification, and a short-lived signed confirmation link.",
        },
        requirements: {
          ar: [
            "كل طبقة وموضعها في التدفق.",
            "ما يحدث عند غياب الرمز أو غرابة الأصل.",
          ],
          en: [
            "Each layer and its place in the flow.",
            "What happens with missing token or foreign origin.",
          ],
        },
        hint: {
          ar: "تغيير البريد مفتاح استعادة الحساب؛ عامله كفعل مالي الحساسية.",
          en: "Email change is the account-recovery key; treat it as financially sensitive.",
        },
        solution: {
          language: "bash",
          code: "cat > email-change-defense.txt <<'EOF'\nPOST /settings/email: CSRF token + Origin allowlist + SameSite=Lax cookie\nRequire current password or MFA before accepting\nNotify old email immediately; confirm via signed 30-min link to new email\nAudit log: user, old/new domain only, IP, result\nEOF\ncat email-change-defense.txt",
          explanation: {
            ar: "طبقات متكاملة تحرس مفتاح الاستعادة.",
            en: "Integrated layers guarding the recovery key.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جرد مسارات مغيرة للحالة واختبارها",
          en: "Exercise: inventory and test state-changing paths",
        },
        prompt: {
          ar: "على تطبيقك أو مختبرك، عدّد مسارات POST وPUT وDELETE وGET المغيرة للحالة، وتحقق أن كلًا منها يرفض غياب الرمز والأصل الغريب.",
          en: "On your app or lab, enumerate POST, PUT, DELETE, and state-changing GET paths, verifying each rejects missing tokens and foreign origins.",
        },
        requirements: {
          ar: [
            "قائمة مسارات بحالة حماية كل منها.",
            "اختبار رفض موثق لمسارين على الأقل.",
          ],
          en: [
            "A path list with each protection status.",
            "Documented rejection tests for at least two paths.",
          ],
        },
        hint: {
          ar: "ابحث في الكود عن مسارات حذف وتفعيل وتحويل أولًا.",
          en: "Search code for delete, activate, and transfer paths first.",
        },
        solution: {
          language: "bash",
          code: "# في مختبرك: طلب مغير حالة بلا رمز يجب يُرفض\ncurl -s -o /dev/null -w '%{http_code}\\n' -X POST https://lab.example/settings/email \\\n  -H 'Origin: https://foreign.example' --cookie 'session=LABSESSION'\n# Expect 403; then repeat with valid token+origin in browser session: expect success path",
          explanation: {
            ar: "اختبار رفض صريح يثبت الحماية لا يفترضها.",
            en: "An explicit rejection test proves protection instead of assuming it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CSRF استغلال ثقة الكوكيز التلقائية في تغيير الحالة.",
      "الرمز المتزامن ضابط أساسي وSameSite والأصل طبقات.",
      "GET للقراءة فقط أبدًا بلا آثار جانبية.",
      "الأفعال الحساسة تأكيد وإعادة مصادقة وإشعار.",
      "frame-ancestors يغلق خطف النقر افتراضيًا.",
    ],
    takeawaysEn: [
      "CSRF exploits automatic cookie trust on state change.",
      "Synchronizer token is core; SameSite and Origin are layers.",
      "GET is read-only, never with side effects.",
      "Sensitive actions get confirmation, re-authentication, notification.",
      "frame-ancestors closes clickjacking by default.",
    ],
    glossary: [
      {
        term: "تزوير الطلب عبر المواقع (CSRF)",
        definition: {
          ar: "تزوير طلب عابر للمواقع بصلاحيات جلسة الضحية.",
          en: "Forged cross-site request with the victim's session privileges.",
        },
      },
      {
        term: "الرمز المتزامن (Synchronizer token)",
        definition: {
          ar: "رمز CSRF سري مرتبط بالجلسة يتحقق منه الخادم.",
          en: "Secret session-bound CSRF token verified server-side.",
        },
      },
      {
        term: "خطف النقر (Clickjacking)",
        definition: {
          ar: "خطف نقر بتأطير شفاف خادع.",
          en: "Deceptive transparent framing hijacking clicks.",
        },
      },
      {
        term: "توجيه أسلاف الإطار (frame-ancestors)",
        definition: {
          ar: "توجيه CSP يحدد من يؤطر صفحتك.",
          en: "CSP directive controlling who may frame your page.",
        },
      },
      {
        term: "الطريقة الآمنة (Safe method)",
        definition: {
          ar: "طريقة آمنة كGET بلا آثار جانبية.",
          en: "Safe method like GET without side effects.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# طبقات دفاع CSRF\nlayers=['token','SameSite','Origin check','safe GET','re-auth sensitive']\nprint(' + '.join(layers))",
    quiz: [
      {
        questionAr:
          "صفحة غريبة ترسل نموذج تحويل لمصرفك وأنت مسجل فينفذ رغم عجزها عن قراءة الرد. التفسير؟",
        questionEn:
          "A foreign page submits a transfer form to your bank while logged in and it executes though it cannot read the response. Explanation?",
        optionsAr: [
          "XSS في المصرف",
          "CORS سمح بالقراءة",
          "CSRF: الكوكي أُرسل تلقائيًا ونفس الأصل يمنع القراءة لا التنفيذ",
          "المصرف بلا TLS",
        ],
        optionsEn: [
          "XSS at the bank",
          "CORS allowed reading",
          "CSRF: cookie sent automatically; same-origin blocks reading, not execution",
          "Bank lacks TLS",
        ],
        answer: 2,
        explanationAr: "التنفيذ يسبق القراءة في CSRF.",
        explanationEn: "Execution precedes reading in CSRF.",
      },
      {
        questionAr: "لماذا يعجز المهاجم عن تزوير طلب برمز CSRF صحيح؟",
        questionEn:
          "Why cannot the attacker forge a request with a correct CSRF token?",
        optionsAr: [
          "لا يستطيع قراءة الرمز من صفحاتك بفضل نفس الأصل",
          "الرمز طويل فقط",
          "الرمز في الرابط",
          "المتصفح يحذف الرموز",
        ],
        optionsEn: [
          "Cannot read the token from your pages thanks to same-origin policy",
          "Token is merely long",
          "Token is in the URL",
          "Browser deletes tokens",
        ],
        answer: 0,
        explanationAr: "سرية الرمز محمية بحاجز القراءة العابرة للأصول.",
        explanationEn:
          "Token secrecy is protected by the cross-origin reading barrier.",
      },
      {
        questionAr: "رابط GET يحذف حسابًا وSameSite=Lax مطبق. الحكم؟",
        questionEn:
          "A GET link deletes an account with SameSite=Lax applied. Verdict?",
        optionsAr: [
          "آمن بفضل Lax",
          "آمن إن كان الرابط طويلًا",
          "يحتاج لون تحذير فقط",
          "خطر: التنقل العلوي يرسل الكوكي وGET يجب ألا يغير حالة",
        ],
        optionsEn: [
          "Safe thanks to Lax",
          "Safe if the link is long",
          "Only needs a warning color",
          "Dangerous: top-level navigation sends the cookie; GET must not change state",
        ],
        answer: 3,
        explanationAr: "GET آمن بلا آثار جانبية قاعدة لا استثناء لها.",
        explanationEn: "Side-effect-free GET is a rule without exceptions.",
      },
      {
        questionAr: "موقعك يؤطر شفافًا فوق أزرار وهمية. الضابط الأساسي؟",
        questionEn:
          "Your site is framed transparently over decoy buttons. Core control?",
        optionsAr: [
          "رمز CSRF",
          "frame-ancestors 'none' مع X-Frame-Options",
          "حد معدل دخول",
          "ترميز مخرجات",
        ],
        optionsEn: [
          "CSRF token",
          "frame-ancestors 'none' with X-Frame-Options",
          "Login rate limiting",
          "Output encoding",
        ],
        answer: 1,
        explanationAr: "خطف النقر يعالج بترويسات تأطير صريحة.",
        explanationEn: "Clickjacking is handled by explicit framing headers.",
      },
    ],
  },
];
